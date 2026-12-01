import type { Metadata } from 'next'
import { RehaulHomePage } from '@/components/rehaul/home-page'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'AI7Lab | Agentic AI Products Built for Real Work',
  description: 'AI7Lab builds and scales agentic AI products for real operational work.',
  path: '/ai7lab',
})

export default function AI7LabPage() {
  return <RehaulHomePage />
}
