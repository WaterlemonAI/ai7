import type { Metadata } from 'next'
import { RehaulHomePage } from '@/components/rehaul/home-page'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Agentic AI Products Built for Real Work',
  description: 'AI7 builds and scales agentic AI products for real operational work.',
  path: '/ai7',
})

export default function AI7Page() {
  return <RehaulHomePage />
}
