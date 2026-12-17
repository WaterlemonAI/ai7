import type { Metadata } from 'next'
import AI7Home from './preview/ai7global/page'
import { pageMetadata } from '@/lib/seo'

const title = 'AI7 | AI products for compliance and trust'
export const metadata: Metadata = {
  ...pageMetadata({
    title,
    description: 'AI7 builds AI-led compliance and fintech solutions for enterprises and trust providers, including Vendoreye and KYCProbe.',
    path: '/',
    keywords: ['AI7', 'compliance AI', 'fintech UAE', 'KYCProbe', 'Vendoreye', 'trust solutions'],
  }),
  title: { absolute: title },
}

export default function HomePage() {
  return <AI7Home />
}
