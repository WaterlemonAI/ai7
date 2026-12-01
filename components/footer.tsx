import { formatBrand } from '@/lib/brand-text'
import Link from 'next/link'
import { AnimatedLogo } from './animated-logo'
import { linkedInUrl, products } from '@/lib/site'
import { NewsletterTrigger } from './newsletter-popup'
import { SchedulerTrigger } from './scheduler'

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'Vision', href: '/vision' },
      { label: 'Enterprise AI', href: '/enterprise-ai' },
      { label: 'Technology', href: '/technology' },
      { label: 'AI7', href: '/ai7' },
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
    <footer className="border-t border-white/10 bg-[#294f8f] text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 py-12 sm:py-16">
        <div className="flex flex-col gap-6 border-b border-white/20 pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[.12em] text-[#dce7f5]">AI7 Newsletter</p>
            <h2 className="mt-2 text-2xl font-medium tracking-[-.04em] text-white">Useful updates, on your terms.</h2>
            <p className="mt-2 text-sm text-[#dce7f5]">Choose the product, compliance, and AI notes you want to receive.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <NewsletterTrigger className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-medium text-[#294f8f] transition-colors hover:bg-[#edf3fb]">Subscribe to newsletter</NewsletterTrigger>
            <SchedulerTrigger className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/50 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10">Book a meeting</SchedulerTrigger>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-8 pt-12 sm:grid-cols-2 sm:gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="sm:col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center" aria-label="AI7 home">
              <AnimatedLogo onDark />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#dce7f5]">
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
                      className="text-sm text-[#dce7f5] transition-colors hover:text-white"
                    >
                      {formatBrand(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-sm text-[#dce7f5] sm:flex-row sm:items-center">
          <div>
            <p>© {formatBrand(new Date().getFullYear())} AI7. All rights reserved.</p>
            <p className="mt-2 text-xs text-[#dce7f5]">
              AI7 Technologies DWC-LLC, Dubai, UAE
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <a href={linkedInUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
              LinkedIn
            </a>
            <a href="mailto:contact@ai7global.com" className="break-all transition-colors hover:text-white">
              contact@ai7global.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
