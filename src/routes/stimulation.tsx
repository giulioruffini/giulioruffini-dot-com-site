import { createFileRoute } from '@tanstack/react-router'
import { ReferencePage } from '@/components/ReferencePage'
import { referenceHead } from '@/lib/seo'

export const Route = createFileRoute('/stimulation')({
  head: () => referenceHead('stimulation'),
  component: () => <ReferencePage slug="stimulation" />,
})
