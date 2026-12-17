import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'kycProbe | Alternate data and compliance workflows',
  description: 'Explore kycProbe individual and business signals, verification capabilities, workflow controls, market coverage and developer resources.',
  path: '/products/kycprobe',
  keywords: ['kycProbe', 'alternate data', 'KYC', 'KYB', 'compliance workflows', 'verification APIs'],
})

const destinations = [
  { title: 'Individual and business signals', copy: 'Start with the types of identity, company and risk data that can inform a check.', href: 'https://kycprobe.com/signals/', label: 'Explore signals' },
  { title: 'Market coverage', copy: 'Check the availability and limits of each signal for the jurisdictions in your workflow.', href: 'https://kycprobe.com/coverage/', label: 'Check coverage' },
  { title: 'Review workflows', copy: 'See how checks, exceptions and accountable human decisions connect.', href: 'https://kycprobe.com/workflows/', label: 'Explore workflows' },
  { title: 'Developer resources', copy: 'Review the documented API contracts before planning an integration.', href: 'https://kycprobe.com/developers/api-reference/', label: 'Read API reference' },
]

export default function KycProbeProductPage() {
  return <main className="rehaul-page">
    <section className="border-b border-border bg-grid px-5 pb-20 pt-36 sm:px-6 md:pt-44">
      <div className="mx-auto max-w-6xl">
        <Link href="/products" className="text-sm text-primary">← All AI7 products</Link>
        <p className="mt-12 font-mono text-xs uppercase tracking-[.18em] text-primary">AI7 portfolio · Data and workflows</p>
        <Image src="/brands/kycprobe-logo-2026-dark.png" alt="kycProbe" width={2076} height={757} className="mt-8 h-32 w-auto max-w-full object-contain object-left sm:h-40" priority />
        <h1 className="mt-5 max-w-4xl font-serif text-5xl font-medium leading-tight tracking-[-.05em] sm:text-6xl">Alternate data for clearer compliance decisions.</h1>
        <p className="mt-8 max-w-3xl text-lg leading-8 text-muted-foreground">kycProbe brings individual and business signals into verification and compliance workflows. It is used by teams building their own customer journeys and by trust providers strengthening the solutions they already deliver.</p>
        <div className="mt-9 flex flex-wrap gap-4"><a href="https://kycprobe.com/signals/" target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-white">Explore signals ↗</a><a href="https://kycprobe.com/demo/" target="_blank" rel="noopener noreferrer" className="rounded-full border border-border px-6 py-3 text-sm font-medium">Discuss a use case ↗</a></div>
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6">
      <h2 className="max-w-3xl font-serif text-4xl font-medium tracking-[-.04em]">From a signal to a reviewed outcome.</h2>
      <p className="mt-5 max-w-3xl leading-7 text-muted-foreground">An extracted field, registry result or screening match is evidence. Teams still need to check its source, decide whether it applies to the right person or business, and route exceptions to an authorised reviewer. Available checks and coverage depend on the signal and market.</p>
      <div className="mt-12 grid gap-5 sm:grid-cols-2">{destinations.map((item) => <article key={item.href} className="rounded-2xl border border-border bg-card p-7"><h3 className="text-xl font-semibold">{item.title}</h3><p className="mt-3 min-h-16 text-sm leading-6 text-muted-foreground">{item.copy}</p><a className="mt-5 inline-block text-sm font-medium text-primary underline underline-offset-4" href={item.href} target="_blank" rel="noopener noreferrer">{item.label} ↗</a></article>)}</div>
    </section>
    <section className="border-t border-border bg-card"><div className="mx-auto max-w-6xl px-5 py-16 sm:px-6"><h2 className="font-serif text-3xl font-medium">How the portfolio fits together</h2><p className="mt-5 max-w-3xl leading-7 text-muted-foreground">kycProbe provides verification signals and workflows. <Link href="/products/vendoreye" className="font-medium text-primary underline underline-offset-4">Vendoreye</Link> applies verification to procurement, while <a href="https://taed.dev/" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">taed.dev</a> provides document intelligence through kycProbe.</p></div></section>
  </main>
}
