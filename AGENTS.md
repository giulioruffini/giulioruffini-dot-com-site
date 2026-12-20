# AGENTS.md

Personal website of Giulio Ruffini, live at <https://www.giulioruffini.com>. Read `README.md` and `current_state.md` before changing anything: they are kept current, and this file lists only what an agent must know first.

## What the site is

- TanStack Start and TanStack Router, React 19, Tailwind CSS 4, Vite 7. Every route is prerendered: `npm run build` writes a complete static site to `dist/client/`.
- GitHub Pages serves it. Every push to `main` builds and deploys (`.github/workflows/deploy.yml`), so a push is a publication.
- The repository is public. Never write an email address or other private detail into it.

## Where things are

| Path | Holds |
|------|-------|
| `src/routes/` | The pages: `/` (home, with the News list), `/kt`, `/neuroscience`, `/stimulation`, `/blog` (Writing), `/art`, `/resume`, `/contact` |
| `content/publications.json` | The publication list, one record per paper: the lists of `/kt`, `/neuroscience` and All Publications are written from it (`src/lib/publications.ts`) |
| `content/pages/` | The text of the three reference pages, rendered by `src/components/ReferencePage.tsx`; the line `<!-- publications -->` marks the place of a page's list |
| `content/blog/` | One entry per essay; `externalUrl` points at its standalone page |
| `public/blogs/`, `public/math/`, `public/gaia/` | Standalone pages served as they are: the essays, the Math Corner notes, the Daisyworld demo |
| `public/fonts/` | Cormorant Garamond and DM Sans, declared at the top of `src/styles.css` |
| `src/lib/seo.ts` | Title, description and canonical address of each page |
| `scripts/` | The check of the publication list that runs before `vite build`, the steps that run after it (visit counter, links and share tags of the standalone pages, sitemap, check of the files of `public/`) and the checker of the weekly update |
| `site-update/` | Procedure, state and log of the weekly update of the publication lists |

## Rules

- Run `git pull` first: a weekly cloud job commits to `main` (`site-update/README.md`).
- Run `npm run build` before every push. The build must pass; check the result in `dist/client/`.
- Add or change a paper in `content/publications.json` only; `site-update/README.md` describes the fields and the rules. Never write a list entry into `content/pages/*.md`.
- Do not change the design, the palette or the fonts unless Giulio asks. Colors are CSS variables in `src/styles.css`; some names are historical (`--champagne` is the ultramarine accent).
- Do not edit the pages in `public/blogs/`, `public/math/` or `public/gaia/` to add site navigation, counters or share tags. The build adds them to the built copies and leaves the sources as their authors wrote them.
- Link a standalone page by its file name (`/math/index.html`, `/gaia/index.html`), not by its folder: the prerender step fails on folder addresses.
- A page may link to a file of `public/` that is not HTML (the CV PDF). The prerender step would rewrite such a file as text; the `filter` in `vite.config.ts` and the check at the end of the build (`scripts/check-public-files.mjs`) prevent it. Keep both.
- Write in American English, in plain declarative prose without evaluative words.
- Keep `todo.md` current: open items first, one line each.
