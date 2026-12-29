# Current State — giulioruffini.com

_Last updated: 2026-12-26_

Personal website for Giulio Ruffini. Rebuilt from a Netlify-generated TanStack Start
scaffold into a static, content-driven site with the "K&AI" color theme.

## Stack

| Layer | Tech |
|-------|------|
| Framework | TanStack Start + TanStack Router v1 |
| UI | React 19, Radix UI primitives |
| Styling | Tailwind CSS v4 + CSS variables |
| Content | @content-collections (type-safe markdown) |
| Build | Vite 7, static prerender (SSG, no server) |
| Deploy | GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`) |

## Routes

| Path | Source | Notes |
|------|--------|-------|
| `/` | `routes/index.tsx` | Hero with starfield, News list, recent writing |
| `/kt` | `routes/kt.tsx` → `content/pages/kt.md` + `content/publications.json` | Kolmogorov Theory: a reading path (Start here), the talk for the Symposium on the Platonic Space (Watch), the links to the Daisyworld pages (Interactive), then the papers, newest first |
| `/neuroscience` | `routes/neuroscience.tsx` → `content/pages/neuroscience.md` + `content/publications.json` | LaNMM / computational neuroscience, then its publication list by year |
| `/stimulation` | `routes/stimulation.tsx` → `content/pages/stimulation.md` + `content/publications.json` | All Publications by year, with a search box and filters by year and topic |
| `/blog` | `routes/blog/index.tsx` | Writing: hosted essays + external sections (BCOM, Neuroelectrics, Math Corner, Substack) |
| `/blog/$slug` | `routes/blog/$slug.tsx` | Local post detail; external posts link out |
| `/art` | `routes/art.tsx` → `content/poems/` | Poems with images and a sticky index |
| `/resume` | `routes/resume.tsx` | CV: jobs + education + bio |
| `/contact` | `routes/contact.tsx` | `mailto:` link, no backend |

`ReferencePage` renders `pages` markdown via `marked`, with the page's publication list put in
place of the line `<!-- publications -->`; `SiteNav` is the responsive nav;
`Starfield` is the hero canvas.

## Content

- **Source of truth:** this repository (since 2026-11-26). The essays (`public/blogs/`), the Math Corner notes (`public/math/`) and the reference pages moved here from `giulioruffini.github.io`, whose old addresses now forward to the same pages.
- **Blog:** entries are content-collection records whose `externalUrl` points at the standalone
  page in `public/blogs/` or at an external post (BCOM, Neuroelectrics, Substack).
- **Publication list:** `content/publications.json`, one record per paper, is the source of the lists of `/kt`, `/neuroscience` and All Publications since 2026-12-20 (README.md, "Publication list"); the build checks its form first.
- **Weekly update:** a cloud scheduled task (Mondays 08:07 Madrid) adds new papers from Calliope, Paper Fox, OpenAlex and bioRxiv and publishes them; procedure in `site-update/README.md`, merged by `.github/workflows/site-update-merge.yml` (set up 2026-12-18).
- **Daisyworld demo:** `public/gaia/`, eight standalone pages linked from `/kt` and News, including the Alice and Bob room game and its matched memory experiment. The simulator page has four tabs since December 27: a Read me, Daisyworld, and the tool and evolution games of Alice and Bob; a copy of `docs/` in the WP0202 working folder (README.md gives the command that refreshes it).
- **Titles, link previews, sitemap, fonts:** each route sets its own title and description (`src/lib/seo.ts`); the standalone pages get links back to the site and preview tags at build time (`scripts/add-site-links.mjs`); `sitemap.xml` and `robots.txt` exist; Cormorant Garamond and DM Sans are served from `public/fonts/` (all since 2026-12-20; README.md, section "Titles, sharing, search and fonts").
- **Poems:** 37 published, curated through `poems-to-publish.csv`.
- **Social preview:** `public/og.jpg` (1200×630) with Open Graph and Twitter meta in `__root.tsx`.

## Theme — "K&AI"

Defined in `src/styles.css :root`: deep blue-black background (`--ink`), ultramarine primary
accent (`--champagne` #4473fb, legacy name), chartreuse secondary (`--lime`), Cormorant Garamond +
DM Sans. `.prose-article` styles the rendered markdown. Giulio chose the ultramarine on 2026-12-17
from a sheet of violet and five blues; the earlier violet values are kept in a comment above the
palette. Hard-coded `rgba()` borders and glows in `src/components` and `src/routes` repeat the
accent and ink values, so a palette change must update them too.

## Build / run

```bash
npm install
npm run dev      # port 5173, exposed for k.local on the LAN
npm run build    # dist/client/ holds the complete static site
```

## Deploy and domain

- Every push to `main` builds and publishes `dist/client/` to GitHub Pages.
- Custom domain `www.giulioruffini.com` (`public/CNAME`); the bare domain resolves to GitHub Pages
  and redirects to `www`. One certificate covers both names (approved 2026-10-05 after GitHub
  support ticket #4823649 restarted a stalled issuance); HTTPS enforced.
- DNS is at Netlify DNS (nameservers `dns#.p06.nsone.net`) because the domain was registered
  through Netlify on 2026-06-20; the registration cannot change nameservers. The zone holds the
  GitHub Pages A and AAAA records and the `www` CNAME. Records saved during the June usage block
  never reached the nameservers; they were deleted and recreated through the REST API on
  2026-10-04, after which the apex resolved. The Netlify CLI's `api` subcommand returns 422 for
  these records; use `curl` against `api.netlify.com` or the dashboard.
- Visit counter: GoatCounter since 2026-11-26 (dashboard giulioruffini.goatcounter.com),
  injected into every built page by `scripts/add-goatcounter.mjs`; client-side navigations are
  counted in `src/router.tsx`. Details in README.md, section "Visit counter".
- History: the site started on Netlify (SSR). A Netlify usage block (`usage_exceeded`) took it
  down in June 2026; the build was converted to static and moved to GitHub Pages.
