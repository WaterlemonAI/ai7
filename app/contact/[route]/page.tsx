import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { SchedulerTrigger } from '@/components/scheduler'
import { pageMetadata } from '@/lib/seo'

const routes = {
  product: {
    eyebrow: 'Product buyers',
    title: 'Find the right product for your workflow.',
    description: 'Discuss verification through KYCProbe or supplier and procurement work through Vendoreye. We will connect you with the relevant product team.',
    options: [
      { name: 'KYCProbe', interest: 'KYCProbe', description: 'Verification APIs for identity, business and document checks.', href: 'https://kycprobe.com', linkLabel: 'Explore KYCProbe' },
      { name: 'Vendoreye', interest: 'Vendoreye', description: 'A procurement SaaS platform with supplier verification built in.', href: 'https://www.vendoreye.ae', linkLabel: 'Explore Vendoreye' },
    ],
  },
  partner: {
    eyebrow: 'Partnerships',
    title: 'Build more trust into your solution.',
    description: 'We work directly with trust solution providers to add verification, regional checks and reviewable evidence to products their customers already use.',
    options: [{ name: 'Discuss a partnership', interest: 'Partnership', description: 'Tell us about your solution, customers and the capability you want to add.', href: '/partners', linkLabel: 'Explore partnerships' }],
  },
  enterprise: {
    eyebrow: 'Enterprise enquiries',
    title: 'Bring us your operating problem.',
    description: 'Explore AI-led compliance, data migration or sovereign AI with a team that understands regulated workflows.',
    options: [{ name: 'Discuss an enterprise project', interest: 'Enterprise AI', description: 'Share your current systems, constraints and the outcome that matters.', href: '/enterprise-ai', linkLabel: 'Explore enterprise work' }],
  },
} as const

type Route = keyof typeof routes

export function generateStaticParams() { return Object.keys(routes).map((route) => ({ route })) }

export async function generateMetadata({ params }: { params: Promise<{ route: string }> }): Promise<Metadata> {
  const { route } = await params
  if (!(route in routes)) return {}
  const content = routes[route as Route]
  return pageMetadata({ title: content.eyebrow, description: content.description, path: `/contact/${route}` })
}

export default async function EnquiryPage({ params }: { params: Promise<{ route: string }> }) {
  const { route } = await params
  if (!(route in routes)) notFound()
  const content = routes[route as Route]
  return <div className="min-h-screen bg-white text-[#294f8f]">
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#516983]">AI7 / {content.eyebrow}</p>
      <h1 className="mt-6 max-w-4xl text-5xl font-medium leading-[1.07] tracking-[-.06em] sm:text-7xl">{content.title}</h1>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-[#516983]">{content.description}</p>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {content.options.map((option) => <article key={option.name} className="flex flex-col rounded-3xl border border-[#dce5f1] p-7 sm:p-9">
          <h2 className="text-2xl font-medium tracking-[-.04em]">{option.name}</h2>
          <p className="mt-3 flex-1 leading-7 text-[#516983]">{option.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <SchedulerTrigger interest={option.interest} route={route as Route} className="rounded-full bg-[#294f8f] px-6 py-3 text-sm font-medium text-white hover:bg-[#1f3e72]">Book a conversation ↗</SchedulerTrigger>
            <Link href={option.href} className="inline-flex items-center gap-1 text-sm font-medium hover:underline" target={option.href.startsWith('https://') ? '_blank' : undefined} rel={option.href.startsWith('https://') ? 'noopener noreferrer' : undefined}>{option.linkLabel} <ArrowUpRight size={15} /></Link>
          </div>
        </article>)}
      </div>
      <p className="mt-8 text-sm text-[#516983]">Prefer email? Write to <a className="font-medium text-[#294f8f] underline" href={`mailto:contact@ai7global.com?subject=${encodeURIComponent(`AI7 ${content.eyebrow} enquiry`)}`}>contact@ai7global.com</a>.</p>
    </div>
  </div>
}
