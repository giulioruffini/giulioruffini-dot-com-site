import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { TOPICS, type Publication } from '@/lib/publications'

// Search box and filters of All Publications.
//
// The list itself is the HTML that `marked` writes from the records (ReferencePage), so that it
// reads the same with and without this component. The component finds the list items in that
// HTML, ties the i-th item to the i-th record, and hides the items that do not match. A year
// section with no item left is hidden with its heading. If the items and the records do not
// match one to one, the controls stay disabled and the whole list stays visible.

const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

export function PublicationFilter({
  entries,
  listRef,
}: {
  entries: Publication[]
  listRef: RefObject<HTMLDivElement | null>
}) {
  const [query, setQuery] = useState('')
  const [year, setYear] = useState('')
  const [topic, setTopic] = useState('')
  const [ready, setReady] = useState(false)
  const [shown, setShown] = useState(entries.length)
  const items = useRef<{ li: HTMLElement; text: string }[]>([])
  const sections = useRef<{ heading: HTMLElement; list: HTMLElement }[]>([])

  const years = useMemo(() => [...new Set(entries.map((e) => String(e.year)))], [entries])
  const topics = useMemo(() => TOPICS.filter((t) => entries.some((e) => e.topics?.includes(t))), [entries])

  useEffect(() => {
    const root = listRef.current
    if (!root) return
    const headings = [...root.querySelectorAll<HTMLElement>(':scope > h4')]
    const lists = [...root.querySelectorAll<HTMLElement>(':scope > ul')]
    const lis = lists.flatMap((ul) => [...ul.querySelectorAll<HTMLElement>(':scope > li')])
    if (headings.length !== lists.length || lis.length !== entries.length) {
      console.warn('Publication filter: the list does not match the records; the filter is off.')
      return
    }
    items.current = lis.map((li) => ({ li, text: fold(li.textContent ?? '') }))
    sections.current = headings.map((heading, i) => ({ heading, list: lists[i] }))
    setReady(true)
  }, [entries, listRef])

  useEffect(() => {
    if (!ready) return
    const words = fold(query).split(/\s+/).filter(Boolean)
    let count = 0
    items.current.forEach(({ li, text }, i) => {
      const e = entries[i]
      const match =
        (!year || String(e.year) === year) &&
        (!topic || (e.topics ?? []).includes(topic)) &&
        words.every((w) => text.includes(w))
      li.hidden = !match
      if (match) count++
    })
    for (const { heading, list } of sections.current) {
      const empty = ![...list.children].some((li) => !(li as HTMLElement).hidden)
      heading.hidden = empty
      list.hidden = empty
    }
    setShown(count)
  }, [ready, query, year, topic, entries])

  const filtered = query.trim() !== '' || year !== '' || topic !== ''
  const clear = () => {
    setQuery('')
    setYear('')
    setTopic('')
  }

  return (
    <div className="pub-filter" role="search" aria-label="Filter the publications">
      <div className="pub-filter-row">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search titles, journals and summaries"
          aria-label="Search titles, journals and summaries"
          disabled={!ready}
        />
        <select value={year} onChange={(e) => setYear(e.target.value)} aria-label="Year" disabled={!ready}>
          <option value="">All years</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y === 'Unknown' ? 'Year unknown' : y}
            </option>
          ))}
        </select>
      </div>
      <div className="pub-filter-row" role="group" aria-label="Topic">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            className="pub-chip"
            aria-pressed={topic === t}
            onClick={() => setTopic(topic === t ? '' : t)}
            disabled={!ready}
          >
            {t}
          </button>
        ))}
      </div>
      <p className="pub-count" aria-live="polite">
        {shown === 0
          ? 'No publication matches.'
          : filtered
            ? `${shown} of ${entries.length} publications`
            : `${entries.length} publications`}
        {filtered && (
          <button type="button" className="pub-clear" onClick={clear}>
            Clear
          </button>
        )}
      </p>
    </div>
  )
}
