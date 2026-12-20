// Checks content/publications.json, the one list behind /kt, /neuroscience and All Publications.
//
// Runs first in `npm run build` (see package.json), so that a mistake in the list stops the
// build with a message that names the record, before anything is published. It checks the
// form of each record, not its facts. The fields are described in README.md ("Publication
// list") and typed in src/lib/publications.ts.

import { readFile } from 'node:fs/promises'

const FILE = process.argv[2] ?? 'content/publications.json' // another file can be named, for tests
const PAGES = ['kt', 'neuroscience', 'publications']
const KEYS = ['id', 'year', 'title', 'link', 'venue', 'links', 'summary', 'pages', 'topics', 'kt']
const KT_KEYS = ['title', 'link', 'venue', 'links', 'summary']

const errors = []
const fail = (where, message) => errors.push(`${where}: ${message}`)

// The topics are defined once, in src/lib/publications.ts.
const source = await readFile('src/lib/publications.ts', 'utf8')
const block = source.match(/export const TOPICS = \[([\s\S]*?)\] as const/)
const TOPICS = block ? [...block[1].matchAll(/'([^']+)'/g)].map((m) => m[1]) : []
if (TOPICS.length === 0) fail('src/lib/publications.ts', 'the list TOPICS was not found')

let records = []
try {
  records = JSON.parse(await readFile(FILE, 'utf8'))
} catch (e) {
  fail(FILE, `not valid JSON (${e.message})`)
}
if (!Array.isArray(records)) fail(FILE, 'must be a list of records')

const isText = (v) => typeof v === 'string' && v.trim() !== '' && v === v.trim()
const isAddress = (v) => isText(v) && /^(https?:\/\/|\/)\S+$/.test(v)
const hasEmail = (v) => /[\w.+-]+@[\w-]+\.[\w.-]+/.test(JSON.stringify(v))

function checkLinks(where, links) {
  if (!Array.isArray(links) || links.length === 0) return fail(where, '"links" must be a list with at least one link, or be left out')
  for (const l of links) {
    if (!l || typeof l !== 'object' || !isText(l.label) || !isAddress(l.url) || Object.keys(l).length !== 2) {
      fail(where, `each of "links" needs a "label" and a "url" (an address), and nothing else: ${JSON.stringify(l)}`)
    }
  }
}

const ids = new Map()
const links = new Map()
const thisYear = new Date().getFullYear()
let previous = Infinity
for (const [i, r] of (Array.isArray(records) ? records : []).entries()) {
  const where = `record ${i + 1}${r && isText(r.id) ? ` (${r.id})` : ''}`
  if (!r || typeof r !== 'object' || Array.isArray(r)) {
    fail(where, 'must be an object')
    continue
  }
  for (const key of Object.keys(r)) if (!KEYS.includes(key)) fail(where, `unknown field "${key}"`)

  if (!isText(r.id) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.id)) fail(where, '"id" must be lower-case words joined by hyphens')
  else if (ids.has(r.id)) fail(where, `"id" is also that of record ${ids.get(r.id)}`)
  else ids.set(r.id, i + 1)

  const year = r.year === 'Unknown' ? -Infinity : r.year
  if (r.year !== 'Unknown' && !(Number.isInteger(r.year) && r.year >= 1980 && r.year <= thisYear + 1)) {
    fail(where, `"year" must be a year (a number) or "Unknown": ${JSON.stringify(r.year)}`)
  } else {
    if (year > previous) fail(where, `the records must stay grouped by year, newest first: ${r.year} comes after an earlier year`)
    previous = year
  }

  if (!isText(r.title)) fail(where, '"title" is missing or has spaces around it')
  if ('link' in r) {
    if (!isAddress(r.link)) fail(where, `"link" must be an address: ${JSON.stringify(r.link)}`)
    else if (links.has(r.link)) fail(where, `"link" is also that of record ${links.get(r.link)}: one record per paper`)
    else links.set(r.link, i + 1)
  }
  for (const key of ['venue', 'summary']) if (key in r && !isText(r[key])) fail(where, `"${key}" must be text without spaces around it, or be left out`)
  if ('venue' in r && /^\(.*\)$/.test(r.venue)) fail(where, '"venue" is written without the surrounding parentheses')
  if ('summary' in r && /^\*\*Abstract summary/.test(r.summary)) fail(where, '"summary" is written without the words "Abstract summary:"')
  if ('links' in r) checkLinks(where, r.links)

  if (!Array.isArray(r.pages) || r.pages.length === 0 || r.pages.some((p) => !PAGES.includes(p)) || new Set(r.pages).size !== r.pages.length) {
    fail(where, `"pages" must name one or more of ${PAGES.join(', ')}`)
  } else {
    if (r.pages.includes('publications')) {
      if (!Array.isArray(r.topics) || r.topics.length === 0) fail(where, 'a record on All Publications needs "topics"')
    }
    if ('kt' in r && !r.pages.includes('kt')) fail(where, '"kt" is given but the record is not on the page kt')
    if (r.pages.includes('kt') && !isText(r.kt?.summary ?? r.summary)) fail(where, 'a record on /kt needs a summary')
    if (r.pages.includes('kt') && r.year === 'Unknown') fail(where, 'a record on /kt needs a year')
  }
  if ('topics' in r) {
    if (!Array.isArray(r.topics) || r.topics.some((t) => !TOPICS.includes(t)) || new Set(r.topics).size !== r.topics.length) {
      fail(where, `"topics" must be taken from: ${TOPICS.join('; ')}`)
    }
  }
  if ('kt' in r) {
    if (!r.kt || typeof r.kt !== 'object' || Array.isArray(r.kt) || Object.keys(r.kt).length === 0) fail(where, '"kt" must hold at least one field, or be left out')
    else {
      for (const key of Object.keys(r.kt)) if (!KT_KEYS.includes(key)) fail(where, `unknown field "kt.${key}"`)
      for (const key of ['title', 'venue', 'summary']) if (key in r.kt && !isText(r.kt[key])) fail(where, `"kt.${key}" must be text`)
      if ('link' in r.kt && !isAddress(r.kt.link)) fail(where, '"kt.link" must be an address')
      // An empty list is allowed here: it says that /kt shows none of the record's further links.
      if ('links' in r.kt && !(Array.isArray(r.kt.links) && r.kt.links.length === 0)) checkLinks(where, r.kt.links)
    }
  }
  // The repository is public.
  if (hasEmail(r)) fail(where, 'contains an email address; the repository is public')
}

if (errors.length > 0) {
  console.error(`publications: ${errors.length} problem(s) in ${FILE}`)
  for (const e of errors) console.error(`  ${e}`)
  process.exit(1)
}
const on = (page) => records.filter((r) => r.pages.includes(page)).length
console.log(`publications: ${records.length} record(s); /kt ${on('kt')}, /neuroscience ${on('neuroscience')}, All Publications ${on('publications')}`)
