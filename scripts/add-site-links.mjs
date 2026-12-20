// Gives the standalone pages what the app's own pages get from their layout.
//
// The essays in blogs/, the Math Corner notes in math/ and the Daisyworld demo in gaia/ are
// served as their authors wrote them. Many of them had no way back to the site and showed no
// preview when their link was shared. For each such page this script adds, only where the page
// does not already have it:
//
//   1. a line of links to the home page, Kolmogorov Theory and Writing, at the foot of the page;
//   2. a description, a canonical address, and the tags that social networks read for a link
//      preview (og:*, twitter:card). The description is the summary of the page's entry in
//      content/blog/; the image is the site's share image.
//
// It runs after `vite build` on the files in dist/client (see the build script in package.json),
// so the sources in public/ are untouched and a copy deposited elsewhere (Calliope, Zenodo)
// carries none of this. What it adds sits between the comments <!-- site-links --> and
// <!-- /site-links -->.

import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const ROOT = 'dist/client'
const SITE = 'https://www.giulioruffini.com'
const FOLDERS = ['blogs', 'math', 'gaia']
const OPEN = '<!-- site-links -->'
const CLOSE = '<!-- /site-links -->'

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const unescapeHtml = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

// Summaries of the essays, keyed by the address of the page (the externalUrl of the entry).
async function summaries() {
  const byUrl = new Map()
  for (const name of await readdir('content/blog')) {
    if (!name.endsWith('.md')) continue
    const text = await readFile(join('content/blog', name), 'utf8')
    const field = (key) => {
      const m = text.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))
      if (!m) return ''
      const value = m[1].trim()
      if (/^".*"$/.test(value)) {
        try {
          return JSON.parse(value)
        } catch {
          return value.slice(1, -1)
        }
      }
      return value.replace(/^'|'$/g, '')
    }
    const url = field('externalUrl')
    if (url.startsWith('/')) byUrl.set(url, field('summary'))
  }
  return byUrl
}

const footer = `${OPEN}
<nav aria-label="giulioruffini.com" style="margin:1.5rem auto 0;padding:1rem 1rem 1.5rem;max-width:46rem;text-align:center;font-size:0.9rem;line-height:1.6">
<a href="/" style="color:inherit">Giulio Ruffini</a> &nbsp;·&nbsp; <a href="/kt/" style="color:inherit">Kolmogorov Theory</a> &nbsp;·&nbsp; <a href="/blog/" style="color:inherit">Writing</a>
</nav>
${CLOSE}
`

const has = (html, pattern) => pattern.test(html)

let footers = 0
let headed = 0
const summaryOf = await summaries()

for (const folder of FOLDERS) {
  let names
  try {
    names = await readdir(join(ROOT, folder))
  } catch {
    continue // the folder is not part of this build
  }
  for (const name of names.filter((n) => n.endsWith('.html')).sort()) {
    const file = join(ROOT, folder, name)
    let html = await readFile(file, 'utf8')
    if (html.includes(OPEN)) continue

    const path = `/${folder}/${name}`
    const url = SITE + (name === 'index.html' ? `/${folder}/` : path)
    const title = unescapeHtml((html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '').replace(/\s+/g, ' ').trim())
    const own = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]
    const description = own ? unescapeHtml(own) : (summaryOf.get(path) ?? '')

    // Head: each tag only if the page does not set it.
    const tags = []
    if (!own && description) tags.push(`<meta name="description" content="${escapeAttr(description)}">`)
    if (!has(html, /<link\s+rel="canonical"/i)) tags.push(`<link rel="canonical" href="${url}">`)
    const og = [
      ['og:type', 'article'],
      ['og:title', title],
      ['og:description', description],
      ['og:url', url],
      ['og:image', `${SITE}/og.jpg`],
    ]
    for (const [property, content] of og) {
      if (content && !has(html, new RegExp(`property="${property}"`, 'i'))) {
        tags.push(`<meta property="${property}" content="${escapeAttr(content)}">`)
      }
    }
    if (!has(html, /name="twitter:card"/i)) tags.push('<meta name="twitter:card" content="summary_large_image">')
    const headAt = html.search(/<\/head>/i)
    if (tags.length > 0 && headAt >= 0) {
      html = html.slice(0, headAt) + `${OPEN}\n${tags.join('\n')}\n${CLOSE}\n` + html.slice(headAt)
      headed++
    }

    // Foot: only on a page with no link to the home page. The line goes inside the page's own
    // footer when that footer closes the page, so that it takes the footer's colors; otherwise
    // it goes at the end of the body.
    const linksHome = has(html, /href="(\/|https:\/\/www\.giulioruffini\.com\/?)"/i)
    const bodyAt = html.search(/<\/body>/i)
    if (!linksHome && bodyAt >= 0) {
      const footerAt = html.lastIndexOf('</footer>', bodyAt)
      const closesPage = footerAt >= 0 && !/<(?!\/?script\b|!--)[a-z]/i.test(html.slice(footerAt + '</footer>'.length, bodyAt).replace(/<script\b[\s\S]*?<\/script>/gi, ''))
      const at = closesPage ? footerAt : bodyAt
      html = html.slice(0, at) + footer + html.slice(at)
      footers++
    }

    await writeFile(file, html)
  }
}
console.log(`site-links: link line added to ${footers} page(s), head tags to ${headed} page(s) in ${ROOT}`)
