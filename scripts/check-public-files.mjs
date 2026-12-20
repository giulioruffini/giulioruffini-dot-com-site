// Checks that the build left the files of public/ as they are.
//
// Vite copies public/ into dist/client unchanged. The prerender step then follows the links
// it finds in the pages and writes whatever it fetches as text, so a binary file that a page
// links to (a PDF, say) would be overwritten by a damaged copy. The `filter` in
// vite.config.ts keeps the crawler to pages; this script is the proof. It compares every
// file of public/ that is not an HTML page with its copy in dist/client and fails the build
// if one differs or is missing. HTML pages are left out because the build adds the visit
// counter and the site links to them.
//
// Runs last in `npm run build` (see package.json).

import { createHash } from 'node:crypto'
import { readdir, readFile } from 'node:fs/promises'
import { join, relative } from 'node:path'

const SRC = 'public'
const OUT = 'dist/client'

async function* files(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) yield* files(path)
    else if (!/\.html?$/i.test(entry.name) && entry.name !== '.DS_Store') yield path
  }
}

const sha = (bytes) => createHash('sha256').update(bytes).digest('hex')

let checked = 0
const bad = []
for await (const file of files(SRC)) {
  const rel = relative(SRC, file)
  let built
  try {
    built = await readFile(join(OUT, rel))
  } catch {
    bad.push(`${rel}: missing from ${OUT}`)
    continue
  }
  if (sha(await readFile(file)) !== sha(built)) bad.push(`${rel}: the built copy differs from the source`)
  checked++
}

if (bad.length > 0) {
  console.error(`public files: ${bad.length} of ${checked + bad.filter((b) => b.includes('missing')).length} file(s) not intact in ${OUT}:`)
  for (const line of bad) console.error(`  ${line}`)
  process.exit(1)
}
console.log(`public files: ${checked} file(s) of ${SRC}/ are unchanged in ${OUT}`)
