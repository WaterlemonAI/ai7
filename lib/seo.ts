import type { Metadata } from 'next'
import { canonicalBrandText } from './brand-text'

export const brandName = 'AI7'
export const defaultDescription =
  'AI7 builds AI-led compliance and fintech solutions for enterprises and trust providers, including Vendoreye and KYCProbe.'

export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string
  description: string
  path: `/${string}` | '/'
  keywords?: string[]
}): Metadata {
  title = canonicalBrandText(title)
  description = canonicalBrandText(description)
  keywords = keywords.map(canonicalBrandText)
  const socialTitle = title.startsWith(brandName) ? title : `${title} | ${brandName}`
  const socialImage = { url: '/opengraph-image', width: 1200, height: 630, alt: 'AI7 — products and partnerships for trust' }
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: brandName,
      locale: 'en_AE',
      type: 'website',
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: ['/opengraph-image'],
    },
  }
}
