import { useMemo, useRef } from 'react'
import { marked } from 'marked'
import { allPages } from 'content-collections'
import publicationData from '../../content/publications.json'
import { PublicationFilter } from '@/components/PublicationFilter'
import { MARKER, entriesOf, listMarkdown, withPublications, type Publication } from '@/lib/publications'

// One record per paper; the three pages take their lists from it (src/lib/publications.ts).
const publications = publicationData as Publication[]

export function ReferencePage({ slug }: { slug: string }) {
  const page = allPages.find((p) => p._meta.path === slug)
  const listRef = useRef<HTMLDivElement>(null)

  // All Publications is written in two parts, the page's own text and the list, so that the
  // search box and the filters can stand between them. The other pages are one piece.
  const filterable = slug === 'stimulation' && !!page?.content.includes(MARKER)
  const entries = useMemo(() => (filterable ? entriesOf(publications, 'publications') : []), [filterable])
  const parts = useMemo(() => {
    if (!page) return null
    if (!filterable) return { html: marked(withPublications(page.content, publications, slug)) as string }
    const [before, after = ''] = page.content.split(MARKER)
    return {
      html: marked(before) as string,
      list: marked(listMarkdown(entries)) as string,
      after: after.trim() ? (marked(after) as string) : '',
    }
  }, [page, filterable, entries, slug])

  if (!page || !parts) {
    return (
      <div className="min-h-screen pt-32 px-8 text-center" style={{ color: 'var(--paper)' }}>
        <p className="font-display text-3xl font-light">Page not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-8">
      <div className="max-w-3xl mx-auto">
        {page.label && <p className="section-label mb-4">{page.label}</p>}
        <h1
          className="font-display mb-4"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 300, color: 'var(--paper)', lineHeight: 1 }}
        >
          {page.title}
        </h1>
        <div className="gold-line w-20 mb-6" />
        {page.subtitle && (
          <p
            className="text-lg leading-relaxed mb-12"
            style={{ color: 'var(--ash)', fontWeight: 300, maxWidth: '42rem' }}
          >
            {page.subtitle}
          </p>
        )}
        {parts.list === undefined ? (
          <div
            className="prose-article"
            style={{ color: 'var(--ash)', lineHeight: '1.8', fontSize: '1.0625rem' }}
            dangerouslySetInnerHTML={{ __html: parts.html }}
          />
        ) : (
          <div className="prose-article" style={{ color: 'var(--ash)', lineHeight: '1.8', fontSize: '1.0625rem' }}>
            <div dangerouslySetInnerHTML={{ __html: parts.html }} />
            <PublicationFilter entries={entries} listRef={listRef} />
            <div ref={listRef} dangerouslySetInnerHTML={{ __html: parts.list }} />
            {parts.after && <div dangerouslySetInnerHTML={{ __html: parts.after }} />}
          </div>
        )}

        {page.image && (
          <figure className="mt-16">
            <div className="overflow-hidden" style={{ border: '1px solid rgba(68,115,251,0.25)' }}>
              {/* Black and white on a white ground, dimmed a little so that it does not glare on the dark page. */}
              <img
                src={page.image}
                alt={page.imageCaption || page.title}
                loading="lazy"
                decoding="async"
                className="block w-full"
                style={{ filter: 'grayscale(1) brightness(0.9) contrast(1.02)' }}
              />
            </div>
            {page.imageCaption && (
              <figcaption className="mt-4 text-sm italic" style={{ color: 'var(--smoke)', lineHeight: 1.7 }}>
                {page.imageCaption}
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </div>
  )
}
