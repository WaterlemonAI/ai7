import { formatBrand } from '@/lib/brand-text'
import Link from 'next/link'
import { Globe2 } from 'lucide-react'
import { linkedInUrl, products } from '@/lib/site'

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'Vision', href: '/vision' },
      { label: 'Enterprise AI', href: '/enterprise-ai' },
      { label: 'Technology', href: '/technology' },
      { label: 'AI7Lab', href: '/ai7lab' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Products',
    links: [
      { label: 'KYCProbe', href: 'https://kycprobe.com' },
      ...products.map((p) => ({ label: p.name, href: p.slug === 'taed' ? '/technology/taed' : `/products/${p.slug}` })),
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Insights', href: '/insights' },
      { label: 'Partnerships', href: '/partners' },
      { label: 'Announcements', href: '/announcements' },
      { label: 'Careers', href: '/careers' },
      { label: 'LinkedIn', href: linkedInUrl },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111] text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="sm:col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 text-[22px] font-bold tracking-[-.045em] text-white" aria-label="ai7global home">
              <span className="grid h-[36px] w-[36px] place-items-center rounded-full bg-white text-[#111]"><Globe2 className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" /></span>
              <span>ai7global</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#aaa]">
              Products and partnerships for trust, built in Dubai.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-medium text-white">{formatBrand(col.title)}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#aaa] transition-colors hover:text-white"
                    >
                      {formatBrand(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-sm text-[#aaa] sm:flex-row sm:items-center">
          <div>
            <p>© {formatBrand(new Date().getFullYear())} ai7global. All rights reserved.</p>
            <p className="mt-2 text-xs text-[#888]">
              AI7LAB Tech Innovation Limited, DIFC, Dubai, UAE
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <a href={linkedInUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
              LinkedIn
            </a>
            <a href="mailto:contact@ai7lab.net" className="break-all transition-colors hover:text-white">
              contact@ai7lab.net
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
