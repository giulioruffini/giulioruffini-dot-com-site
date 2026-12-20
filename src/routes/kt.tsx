import { createFileRoute } from '@tanstack/react-router'
import { ReferencePage } from '@/components/ReferencePage'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/kt')({
  // Title and description repeat the front matter of content/pages/kt.md.
  head: () => pageHead({ title: 'Kolmogorov Theory', description: 'Papers on Kolmogorov Theory, an algorithmic-information account of cognition and consciousness, with abstract summaries.', path: '/kt/' }),
  component: () => <ReferencePage slug="kt" />,
})
