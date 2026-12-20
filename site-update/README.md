# Weekly update of the publication lists

A cloud scheduled task on Giulio's Claude account, "giulioruffini.com weekly update", runs every Monday at 08:07 Madrid time. It follows this file: it finds papers that the site does not list yet or lists in an outdated form, adds or corrects them, publishes the site and reports what it changed. A local session can run the same steps by hand. Giulio decided on 2026-12-18 that the job publishes directly and reports afterwards, and that uncertain cases are reported without being published.

## Sources

| Source | What it catches |
|--------|-----------------|
| Calliope, `list_papers(visibility="public", limit=500)` and `list_zenodo_dois()` | New public BCOM papers and essays with Giulio Ruffini among the authors, new versions, new titles, journal DOIs recorded on a paper |
| Paper Fox research tracker, sheet "Papers Tracker" (`Neuroelectrics_Research_Papers.xlsx`; the task's prompt gives its Drive file ID) | Journal papers and bioRxiv/medRxiv preprints with a Neuroelectrics affiliation or a Neuroelectrics product in the text; Paper Fox updates the file on weekdays |
| OpenAlex, works of author A5048003361 from the last 60 days | Co-authored papers from other groups, journal versions of preprints |
| bioRxiv/medRxiv API, `details/<server>/<doi>` | Journal versions of the preprints that the site lists as preprints (posted in the last three years) |

`scripts/site_update_check.py` compares the four sources with the site and with `seen.json`, the record of what earlier runs saw, and prints what is new or changed. An item enters `seen.json` only when a run finishes with `--update`, so a run that fails before the end loses nothing.

## Steps

1. Start from the current main on a new branch: `git fetch origin && git checkout -B claude/site-update-<YYYY-MM-DD> origin/main`.
2. Fetch the sources into files. The Calliope results are too large to read whole; save each one to a file (the tool result is written to disk when it exceeds the limit, otherwise write it yourself) and pass the paths to the script. Download the Paper Fox tracker with the Drive tool `download_file_content` and save the `.xlsx`.
3. Run `python3 scripts/site_update_check.py --calliope <file> --zenodo <file> --paperfox <file.xlsx> --openalex 60 --preprints`. If a network request fails, the report names its URL; fetch it with WebFetch or with the bioRxiv and PubMed tools instead. The cloud environment blocks api.openalex.org and api.biorxiv.org (first run, 2026-12-18): check each listed preprint with the bioRxiv tool `get_preprint`, and in place of OpenAlex search PubMed with `search_articles` for `Ruffini G[Author]` restricted to the last 60 days, then compare the DOIs with the site.
4. Decide each item by the rules below and edit the publication list, `content/publications.json` (next section), and the News list.
5. Run `npm ci` and `npm run build`; the build must pass. Its first step checks the form of the publication list and names the record at fault. Confirm each new entry in `dist/client/<route>/index.html` with Python or `grep -a` (BSD grep treats the prerendered HTML as binary and prints nothing).
6. Run the script again with `--update`.
7. Append the run to `log.md` and add one ticked line to `todo.md` that says what was added or changed; add an open line to `todo.md` for each pending item (see below).
8. Commit with a message whose first line begins `Weekly site update` and push the branch. The workflow `.github/workflows/site-update-merge.yml` builds the branch, fast-forwards `main` to it, starts the deploy and deletes the branch. It refuses a branch that is not based on the current `main`; in that case rebase on `origin/main`, build again and push again.
9. Wait about five minutes and confirm that the new entries are on https://www.giulioruffini.com.
10. Report (see below).

When nothing is new, make no commit and no push; report that the sources were checked and nothing changed.

## The publication list

`content/publications.json` holds one record per paper. The lists of /kt, /neuroscience and All Publications (on /stimulation) are written from it at build time (`src/lib/publications.ts`). The pages in `content/pages/` hold only their own prose and the line `<!-- publications -->`, which marks the place of the list; never write an entry into those pages. Until 2026-12-20 each page held its own list and a paper was entered up to three times.

A record:

```json
{
  "id": "2026-cross-frequency-coupling-neural-substrate-prediction",
  "year": 2026,
  "title": "Cross-Frequency Coupling as a Neural Substrate for Prediction Error Evaluation: A Laminar Neural Mass Modeling Approach",
  "link": "https://doi.org/10.1162/neco.a.1537",
  "venue": "Neural Computation 38, 1299–1343, July 2026",
  "links": [
    { "label": "bioRxiv", "url": "https://www.biorxiv.org/content/10.1101/2025.03.19.644090v3" }
  ],
  "summary": "Predictive coding frameworks suggest that neural computations rely on hierarchical error minimization, …",
  "pages": ["neuroscience", "publications"],
  "topics": ["Computational neuroscience"]
}
```

| Field | Holds |
|-------|-------|
| `id` | The year and the first words of the title, in lower case with hyphens. Unique. Keep it when the title or the year changes later |
| `year` | The year section of the lists (a number). `"Unknown"` only for the few old entries whose year is not established |
| `title`, `link` | The title and the address behind it: the journal DOI when there is one, otherwise the preprint or Zenodo concept DOI. Leave `link` out when there is no address |
| `venue` | The text shown in parentheses after the title, written without the parentheses: `Journal volume, article or pages, Month YYYY`. Preprints and Zenodo papers add the byline after a semicolon, for example `Zenodo, version 0.5.1, December 2026; Ruffini, Castaldo, Páscoa dos Santos, Mercadal`. Bylines give the surnames of the human authors; agent authors (Klaus, Kaiti) are not named |
| `links` | Further links shown after the venue, each with a `label` and a `url`: the preprint of a journal paper, code, an essay |
| `summary` | The summary. The lists show it after the words "Abstract summary:", which are not part of the field |
| `pages` | The pages that list the paper: `kt`, `neuroscience`, `publications` (All Publications); see the table below |
| `topics` | One or more topics for the filter of All Publications, taken from the list `TOPICS` in `src/lib/publications.ts`. Required for a record on `publications` |
| `kt` | Optional, for a record on `kt`: what /kt shows differently from the lists. Any of `title`, `link`, `venue`, `links`, `summary`. /kt shows one paragraph per paper, so a paper on /kt and on the lists has the short summary in `summary` and the paragraph in `kt.summary` |

Order. The records stay grouped by year, the newest year first. Within a year the pages show the records in the order of the file, so a new record goes at the top of its year, and a record whose year changes moves to the top of its new year.

On the pages a record of a list reads `**[Title](link)** (venue) · [label](url)` followed by its summary, and a record of /kt reads `2026 – [Title](link) (venue) · [label](url)` as a heading followed by its paragraph.

## What goes where

| Page | Value in `pages` | Holds |
|------|------------------|-------|
| /kt | `kt` | Kolmogorov Theory: algorithmic information, agents, consciousness, the philosophy papers. The two introductory paragraphs of the page (Start here, Interactive) are in `content/pages/kt.md` and the job leaves them as they are |
| /neuroscience, list "All Computational Neuroscience related Publications" | `neuroscience` | Neural mass and whole-brain models, EEG/MEG/SEEG analysis, epilepsy modeling, LaNMM |
| All Publications on /stimulation | `publications` | Every journal paper and every bioRxiv, medRxiv, arXiv or Preprints.org preprint with Giulio among the authors, and the Zenodo papers on stimulation or modeling; Zenodo-only Kolmogorov Theory papers stay on /kt alone |
| News | `src/routes/index.tsx`, the `news` array | A new paper, a retitled version, a journal publication; newest first, dated "Month YYYY" |

A computational-neuroscience or stimulation paper has `["neuroscience", "publications"]`; a Kolmogorov Theory journal paper or preprint has `["kt", "publications"]`; a Zenodo-only Kolmogorov Theory paper has `["kt"]`.

## Rules for each kind of item

- **New paper.** List it only if Giulio Ruffini is among the authors. Add one record at the top of its year, with the journal DOI as `link` when there is one, otherwise the preprint or Zenodo concept DOI. Add a News item.
- **New version of a listed paper.** Update the version number wherever the site states one (`venue`, `kt.venue`, News). If the title changed, change `title` (and `kt.title` if the record has one) and the News items, keep the `id`, and add a News item. If the abstract changed in substance, revise the summary.
- **Journal version of a listed preprint.** Make the journal DOI the `link`, move the preprint address into `links`, give the journal, volume, article or pages and the month in `venue`, set `year` to the publication year and move the record to the top of that year. Add a News item ("published in …").
- **Essays** (Calliope kind `blog`). Not published by the job: an essay page is built from its source in a local session. Report it and add an open line to `todo.md`.
- **Posters, conference abstracts, slides, errata and corrections.** Not listed. Record them in `log.md` as excluded.
- **A record that is no longer public** in Calliope. Report it; do not remove it from the site.
- **Unclear cases** (authorship, type, a possible duplicate of a listed record). Do not publish; report them.

Summaries are written from the paper's own abstract (Calliope `get_paper`, Crossref, the bioRxiv API, the publisher's page). They state what was done and what was found, with numbers where the abstract gives them, in American English, without evaluative words (novel, important, groundbreaking) and without first person. Never invent a detail. If no abstract can be read, list the paper without a summary and say so in the report.

## Limits

- Edit only `content/publications.json`, the `news` array in `src/routes/index.tsx`, `site-update/` and `todo.md`. Never change the design, the styles, the pages in `content/pages/`, other routes, `public/blogs/`, the poems or the CV.
- The repository is public. Never write an email address or other private detail into it; Calliope records carry author emails, which must not be copied. The build refuses a publication list that contains an email address.
- The job reads Calliope, Drive and the other sources and changes none of them.

## Report

The final message of the run says, in plain sentences: what was added or changed, with the page and the link of each item; what was excluded and why; what is pending for a local session; and anything that failed (a source that could not be read, a build or deploy failure). If the run changed nothing, it says which sources were checked.

## Local sessions

The job commits to `main`. Run `git pull` before editing the site in a local session.
