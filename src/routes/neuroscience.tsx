import { createFileRoute } from '@tanstack/react-router'
import { ReferencePage } from '@/components/ReferencePage'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/neuroscience')({
  // Title and description repeat the front matter of content/pages/neuroscience.md.
  head: () => pageHead({ title: 'Computational Neuroscience', description: 'The Laminar Neural Mass Model (LaNMM) and neurotwins: linking circuit-level mechanisms to EEG/MEG biomarkers across health, disease, and altered consciousness.', path: '/neuroscience/' }),
  component: () => <ReferencePage slug="neuroscience" />,
})
