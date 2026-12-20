import { createFileRoute } from '@tanstack/react-router'
import { ReferencePage } from '@/components/ReferencePage'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/stimulation')({
  // Title and description repeat the front matter of content/pages/stimulation.md.
  head: () => pageHead({ title: 'Brain Stimulation', description: 'Publications on transcranial electrical stimulation (tDCS, tACS, tRNS), modeling, and clinical translation.', path: '/stimulation/' }),
  component: () => <ReferencePage slug="stimulation" />,
})
