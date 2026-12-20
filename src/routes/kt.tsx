import { createFileRoute } from '@tanstack/react-router'
import { ReferencePage } from '@/components/ReferencePage'
import { referenceHead } from '@/lib/seo'

export const Route = createFileRoute('/kt')({
  head: () => referenceHead('kt'),
  component: () => <ReferencePage slug="kt" />,
})
