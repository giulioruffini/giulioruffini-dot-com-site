import { allPages } from 'content-collections'

const SITE = 'https://www.giulioruffini.com'
const NAME = 'Giulio Ruffini'

// Title, description and canonical address of one page, for a route's `head`.
// A route's tags replace the root route's tags of the same name or property
// (src/routes/__root.tsx holds the defaults, including the share image).
// `path` is the address as GitHub Pages serves it, with its trailing slash.
export function pageHead({ title, description, path }: { title?: string; description: string; path: string }) {
  const full = title ? `${title} · ${NAME}` : NAME
  const url = SITE + path
  return {
    meta: [
      { title: full },
      { name: 'description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:title', content: full },
      { property: 'og:description', content: description },
      { name: 'twitter:title', content: full },
      { name: 'twitter:description', content: description },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}

// The same for a reference page, from the title and subtitle in content/pages/<slug>.md.
export function referenceHead(slug: string) {
  const page = allPages.find((p) => p._meta.path === slug)
  return pageHead({ title: page?.title, description: page?.subtitle ?? '', path: `/${slug}/` })
}
