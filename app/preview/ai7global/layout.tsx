import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ai7global | Products and partnerships for trust',
  description: 'Explore KYCProbe verification APIs, Vendoreye procurement SaaS and ai7global partnerships for trust solution providers.',
  robots: { index: false, follow: false },
}

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return children
}
