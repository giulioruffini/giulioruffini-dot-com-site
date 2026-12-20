// The publication lists of /kt, /neuroscience and /stimulation (All Publications) are written
// from one file, content/publications.json, which holds one record per paper. The pages in
// content/pages/ keep their own prose and mark the place of the list with the line
//
//   <!-- publications -->
//
// ReferencePage replaces that line with the Markdown that the functions below write, and the
// result goes through `marked` like the rest of the page. The file's order is the order of the
// lists: within a year the first record is shown first, so a new record goes at the top of its
// year. README.md ("Publication list") describes the fields; scripts/check-publications.mjs
// checks the file at every build.
//
// Keep this module free of imports: the build check and the tests load it without the app.

export type PublicationPage = 'kt' | 'neuroscience' | 'publications'

export type PublicationLink = { label: string; url: string }

export type Publication = {
  /** Unique and stable: the year and the first words of the title. */
  id: string
  /** The year section of the lists; 'Unknown' for the few papers whose year is not established. */
  year: number | 'Unknown'
  title: string
  /** The address behind the title: the journal DOI when there is one, else the preprint or Zenodo DOI. */
  link?: string
  /** What follows the title in parentheses: journal, volume, pages, month; or version and byline. */
  venue?: string
  /** Further links shown after the venue: preprint, code, essay. */
  links?: PublicationLink[]
  /** The summary shown under the title on /neuroscience and All Publications. */
  summary?: string
  /** The pages that list the paper. */
  pages: PublicationPage[]
  /** Topics for the filter of All Publications; see TOPICS. */
  topics?: string[]
  /** What /kt shows differently: any of title, link, venue, links, summary. */
  kt?: Partial<Pick<Publication, 'title' | 'link' | 'venue' | 'links' | 'summary'>>
}

/** The topics of the filter of All Publications, in the order of the buttons. */
export const TOPICS = [
  'Kolmogorov Theory',
  'Computational neuroscience',
  'Brain stimulation',
  'EEG and biomarkers',
  'Physics and remote sensing',
  'Other',
] as const

export const MARKER = '<!-- publications -->'

const tail = (venue?: string, links?: PublicationLink[]) =>
  (venue ? ` (${venue})` : '') + (links ?? []).map((l) => ` · [${l.label}](${l.url})`).join('')

const titled = (title: string, link?: string) => (link ? `[${title}](${link})` : title)

const yearRank = (year: Publication['year']) => (typeof year === 'number' ? -year : 1)

/** The records that a page lists, newest year first; inside a year, in the order of the file. */
export function entriesOf(records: Publication[], page: PublicationPage): Publication[] {
  return records
    .map((record, index) => ({ record, index }))
    .filter(({ record }) => record.pages.includes(page))
    .sort((a, b) => yearRank(a.record.year) - yearRank(b.record.year) || a.index - b.index)
    .map(({ record }) => record)
}

/** /kt: one heading per paper, "## 2026 – [Title](link) (venue) · [Code](url)", and its summary. */
export function ktMarkdown(entries: Publication[]): string {
  return entries
    .map((r) => {
      const k = { ...r, ...r.kt }
      return `## ${r.year} – ${titled(k.title, k.link)}${tail(k.venue, k.links)}\n\n${k.summary ?? ''}\n`
    })
    .join('\n')
}

/** /neuroscience and All Publications: a section per year, an item per paper. */
export function listMarkdown(entries: Publication[]): string {
  const out: string[] = []
  let year: Publication['year'] | undefined
  for (const r of entries) {
    if (r.year !== year) {
      year = r.year
      out.push(`#### ${year}\n`)
    }
    const first = `- **${titled(r.title, r.link)}**${tail(r.venue, r.links)}`
    out.push(r.summary ? `${first}  \n  **Abstract summary:** ${r.summary}\n` : `${first}\n`)
  }
  return out.join('\n')
}

/** The Markdown of a page's list. */
export function publicationsMarkdown(records: Publication[], slug: string): string {
  if (slug === 'kt') return ktMarkdown(entriesOf(records, 'kt'))
  if (slug === 'neuroscience') return listMarkdown(entriesOf(records, 'neuroscience'))
  if (slug === 'stimulation') return listMarkdown(entriesOf(records, 'publications'))
  return ''
}

/** A page's Markdown with the marker replaced by its list. */
export function withPublications(content: string, records: Publication[], slug: string): string {
  return content.includes(MARKER) ? content.replace(MARKER, () => publicationsMarkdown(records, slug)) : content
}
