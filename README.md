# giulioruffini.com

Personal website of Giulio Ruffini: Kolmogorov Theory, computational neuroscience, brain stimulation, writing, and poems. Live at <https://www.giulioruffini.com>.

## Stack

- TanStack Start and TanStack Router, React 19, Tailwind CSS v4
- `@content-collections` for typed markdown content
- Vite 7, built as a fully static site: every route is prerendered to HTML
- GitHub Pages, deployed by `.github/workflows/deploy.yml` on every push to `main`

## Running locally

```bash
npm install
npm run dev      # http://localhost:5173, also reachable on the LAN as k.local:5173
npm run build    # static site in dist/client/: checks the publication list, builds, adds the visit counter, the links of the standalone pages and the sitemap, and checks the files of public/
```

## Content

| Path | Purpose |
|------|---------|
| `content/publications.json` | The publication list: one record per paper, from which the lists of `/kt`, `/neuroscience` and All Publications are written (section "Publication list" below) |
| `content/pages/{kt,neuroscience,stimulation}.md` | Reference pages: each page's own text (originally `kt.md`, `lanmm.md`, `tES.md` of `giulioruffini.github.io`). The line `<!-- publications -->` marks the place of the page's list |
| `content/blog/` | Writing. Each entry links to its standalone HTML page in `public/blogs/` or to an external post |
| `public/blogs/`, `public/math/` | The standalone essay pages and the Math Corner notes, served as they are |
| `public/gaia/` | The Daisyworld demo linked from the Kolmogorov Theory page: eight standalone pages, including [the Alice and Bob game](public/gaia/alice-and-bob.html). It is a copy of `docs/` in the WP0202 working folder, where the pages are edited; refresh it with `rsync -a --delete --exclude netlify.toml --exclude README.md <WP0202>/docs/ public/gaia/` |
| `public/Giulio_Ruffini_CV.pdf` | The short CV offered on the CV page: the web variant of the biosketch in the private `cvs` repository (`make web` in `biosketch/`), which prints no email address |
| `content/poems/` | Art section, curated through `poems-to-publish.csv` |
| `content/jobs/`, `content/education/` | CV entries |
| `src/routes/index.tsx` | Homepage, including the News list |
| `site-update/` | Weekly update of the publication lists: procedure (`README.md`), record of what earlier runs saw (`seen.json`), run log |

This repository is the only source of the public site. Until 2026-11-26 the essays, the Math Corner notes and the reference pages lived on `giulioruffini.github.io` and every edit was made in both repositories; that site now forwards each of those old addresses to the same page here and keeps only the collaboration pages, the paper and slide files, and the papers chat page.

## Publication list

`content/publications.json` holds one record per paper: title, address, venue, further links, summary, the pages that list it (`kt`, `neuroscience`, `publications`), and its topics. `site-update/README.md` describes each field and the rules for adding and changing a record; the type is in `src/lib/publications.ts`.

- **How the pages use it.** `src/lib/publications.ts` writes the Markdown of each page's list from the records, and `src/components/ReferencePage.tsx` puts it in place of the line `<!-- publications -->` before the page goes through `marked`. `/kt` shows a heading and a paragraph per paper; `/neuroscience` and All Publications show a section per year. Within a year the order is the order of the file.
- **Search and filters.** All Publications has a search box, a year menu and topic buttons (`src/components/PublicationFilter.tsx`). The list is in the page's HTML in full; the component hides the items that do not match, so the page reads the same without scripts.
- **Check.** `scripts/check-publications.mjs` runs first in the build and stops it when a record is malformed: an unknown field, a repeated `id` or `link`, a year out of order, a topic that does not exist, an email address.
- **History.** Each of the three pages used to hold its own list, 407 entries in all, and a paper could be entered three times. In December 2026 the lists were merged into 288 records by script and each built page was compared with the page as it was. Removed: 9 fragments of reference lists that had been listed as papers and 7 second copies of listed papers. Added: 6 addresses for entries that had none, the year of 9 entries filed under "Unknown", and 4 papers on All Publications that only `/kt` or `/neuroscience` listed. `site-update/log.md` gives the detail.

## The Alice and Bob game

The [room game](public/gaia/alice-and-bob.html) uses the Gaia fonts and shared stylesheet, with the simulator engine in the HTML and the interactive plots and experiment in `public/gaia/assets/room-*`. The simulator page carries the same game and an evolution game as tabs, with a Read me. Edit the pages in WP0202 first and refresh the copies here. The standalone game and its memory experiment work without a server. The site build supplies canonical addresses, navigation back to the main site, and analytics.

## Interactive essays

[The Beat Between Two Currents](public/blogs/the-beat-between-two-currents-blog.html) is the standalone edition of BCOM Blog WP0289. Its figures, data and audio controls are embedded in the page. Audio starts on request. The print and script-free editions use fixed examples. Rebuild the page from the WP0289 source and copy the HTML, listing and sharing image together. The site build adds the visit counter.

## Titles, sharing, search and fonts

- **Page titles.** Each route sets its title, description and canonical address with `pageHead` in `src/lib/seo.ts`; the root route (`src/routes/__root.tsx`) holds the defaults and the share image. Until 2026-12-20 every page carried the home page's title and description.
- **Standalone pages.** `scripts/add-site-links.mjs` runs after `vite build` on the essays, the Math Corner notes and the Daisyworld demo. To each page that lacks them it adds a line of links to the home page, Kolmogorov Theory and Writing at its foot, and a description, a canonical address and the tags for link previews in its head (the description comes from the page's entry in `content/blog/`). The sources in `public/` are not changed, and what the script adds sits between the comments `<!-- site-links -->` and `<!-- /site-links -->`, so a copy made from the live page can drop it.
- **Sitemap.** `scripts/write-sitemap.mjs` lists every built page in `sitemap.xml`; `public/robots.txt` points to it.
- **Files of `public/`.** The prerender step follows the links of each page and writes what it fetches as text, which damages a binary file (on December 20, 2026 it rewrote the CV PDF that the CV page links to). The `filter` in `vite.config.ts` keeps it to pages, and `scripts/check-public-files.mjs` ends the build with an error if a file of `public/` other than an HTML page differs from its copy in `dist/client/`.
- **Fonts.** Cormorant Garamond (titles) and DM Sans (text) are served from `public/fonts/` under the SIL Open Font License, whose texts sit beside the files. They are declared at the top of `src/styles.css`, and the root route preloads the two files every page needs. Do not load fonts with an `@import url(...)` placed after the Tailwind import: the build drops such a line without failing, which is why the site showed Georgia and the system font from June until 2026-12-20.
- **Images.** The home image, the cartoon on `/kt` and the CV portrait are WebP files sized for their slots; the JPG originals stay in `public/` as sources.

## Weekly update

A cloud scheduled task checks Calliope, the Paper Fox research tracker, OpenAlex and the bioRxiv API every Monday morning, adds what the site is missing to the reference pages and the News list, and publishes the result. It pushes a branch under `claude/` whose commit message begins "Weekly site update"; `.github/workflows/site-update-merge.yml` builds it, fast-forwards `main` and starts the deploy. The procedure is `site-update/README.md`; `scripts/site_update_check.py` does the comparison. Pull before editing locally, since the job commits to `main`.

## Deployment and domain

GitHub Pages serves `dist/client/` under the custom domain `www.giulioruffini.com` (`public/CNAME`); the bare domain resolves to GitHub Pages and redirects to `www`. One certificate covers both names (approved 2026-10-05 after a GitHub support ticket) and HTTPS is enforced. The contact page is a `mailto:` link; there is no backend.

The domain was registered through Netlify in June 2026, so DNS lives at Netlify DNS and the nameservers cannot be changed. The zone holds the GitHub Pages A records (185.199.108.153 through 185.199.111.153), the matching AAAA records, and the `www` CNAME to `giulioruffini.github.io`. Netlify's own CLI rejects apex records; edit them through the REST API or the dashboard. Moving the registration elsewhere needs a Netlify support ticket for the authorization code.

## Visit counter

GoatCounter has counted page views since 2026-11-26; nothing recorded visits before that date. It sets no cookies and stores no personal data, so the site needs no consent banner. The dashboard is at <https://giulioruffini.goatcounter.com> (site code `giulioruffini`) and shows views per page, referrers, countries and devices.

The counter is added at build time. `scripts/add-goatcounter.mjs` runs after `vite build` and inserts the loader into every HTML file in `dist/client/`, the prerendered routes and the essay pages from `public/blogs/` alike, so a new page is counted without further work. Page sources, `npm run dev`, and any copy of a source page deposited elsewhere carry no counter. Navigations inside the app change the URL without loading a page; `src/router.tsx` counts them, with the previous page as referrer. Paths are recorded without the trailing slash that GitHub Pages adds (`/kt/` counts as `/kt`), and only the hosts `giulioruffini.com` and `www.giulioruffini.com` send anything, so local previews are not counted.

The pages that remain on `giulioruffini.github.io` (the papers chat page, and anything published there later through its Jekyll layout) report to the same dashboard with the host prefixed to the path, for example `giulioruffini.github.io/chat/`.

To exclude your own visits, open `https://www.giulioruffini.com/#toggle-goatcounter` once in each browser you use (opening it again re-enables counting), and do the same at `https://giulioruffini.github.io/#toggle-goatcounter`; the setting is stored per site and per browser.
