// Writes dist/client/sitemap.xml: one entry for every HTML page of the built site, the
// prerendered routes and the standalone pages (essays, Math Corner, Daisyworld demo) alike.
// Runs after `vite build` (see the build script in package.json); public/robots.txt points
// search engines at the file. A folder's index.html is listed under the folder's address.

import { readdir, writeFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'

const ROOT = 'dist/client'
const SITE = 'https://www.giulioruffini.com'

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) yield* htmlFiles(path)
    else if (entry.name.endsWith('.html')) yield path
  }
}

const paths = []
for await (const file of htmlFiles(ROOT)) {
  const path = '/' + relative(ROOT, file).split(sep).join('/')
  paths.push(path.replace(/(^|\/)index\.html$/, '$1'))
}
// The home page first, then the app's routes, then the standalone pages, each group in order.
const depth = (p) => (p === '/' ? 0 : /\.html$/.test(p) || p.split('/').length > 3 ? 2 : 1)
paths.sort((a, b) => depth(a) - depth(b) || a.localeCompare(b))

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  paths.map((p) => `  <url><loc>${SITE}${encodeURI(p)}</loc></url>\n`).join('') +
  '</urlset>\n'
await writeFile(join(ROOT, 'sitemap.xml'), xml)
console.log(`sitemap: ${paths.length} page(s) listed in ${ROOT}/sitemap.xml`)
