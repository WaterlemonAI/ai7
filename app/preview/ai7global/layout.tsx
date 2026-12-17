import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI7 | Products and partnerships for trust',
  description: 'Explore KYCProbe verification APIs, Vendoreye procurement SaaS and AI7 partnerships for trust solution providers.',
  robots: { index: false, follow: false },
}

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return children
}
