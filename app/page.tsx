import type { Metadata } from 'next'
import Ai7GlobalPreview from './preview/ai7global/page'
import { pageMetadata } from '@/lib/seo'

const title = 'ai7global | AI products for compliance and trust'
export const metadata: Metadata = {
  ...pageMetadata({
    title,
    description: 'ai7global builds AI-led compliance and fintech solutions for enterprises and trust providers, including Vendoreye and KYCProbe.',
    path: '/',
    keywords: ['ai7global', 'compliance AI', 'fintech UAE', 'KYCProbe', 'Vendoreye', 'trust solutions'],
  }),
  title: { absolute: title },
}

export default function HomePage() {
  return <Ai7GlobalPreview />
}
