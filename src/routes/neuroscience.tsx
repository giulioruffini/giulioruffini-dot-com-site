import { createFileRoute } from '@tanstack/react-router'
import { ReferencePage } from '@/components/ReferencePage'
import { referenceHead } from '@/lib/seo'

export const Route = createFileRoute('/neuroscience')({
  head: () => referenceHead('neuroscience'),
  component: () => <ReferencePage slug="neuroscience" />,
})
