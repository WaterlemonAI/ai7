import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { SmoothScroll } from '@/components/smooth-scroll'
import { NewsletterPopup } from '@/components/newsletter-popup'
import { SchedulerModal } from '@/components/scheduler'
import { linkedInUrl, siteUrl } from '@/lib/site'
import { defaultDescription } from '@/lib/seo'
import './globals.css'

const googleAnalyticsId = 'G-9PWLKTW3XB'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-sans',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ai7global — Products and partnerships for trust',
    template: '%s | ai7global',
  },
  description: defaultDescription,
  keywords: [
    'ai7global',
    'AI research lab',
    'enterprise AI',
    'agentic AI products',
    'Dubai AI',
    'UAE AI',
    'supplier intelligence',
    'customer operations AI',
    'enterprise AI solutions',
    'rolefield.ai',
  ],
  generator: 'Next.js',
  applicationName: 'ai7global',
  creator: 'ai7global',
  publisher: 'AI7',
  category: 'technology',
  referrer: 'origin-when-cross-origin',
  robots: process.env.NEXT_PUBLIC_DEPLOY_ENV === 'staging'
    ? { index: false, follow: false, nocache: true }
    : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: {
    title: 'ai7global — Products and partnerships for trust',
    description: defaultDescription,
    url: siteUrl,
    siteName: 'ai7global',
    locale: 'en_AE',
    type: 'website',
  },
  icons: {
    icon: [{ url: '/ai7global-icon.svg', type: 'image/svg+xml' }],
    shortcut: '/ai7global-icon.svg',
    apple: '/ai7global-icon.png',
  },
  manifest: '/manifest.webmanifest',
  alternates: { canonical: '/' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#294f8f',
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'AI7',
    legalName: 'AI7 Technologies DWC-LLC',
    url: siteUrl,
    logo: { '@type': 'ImageObject', url: `${siteUrl}/ai7global-icon.png`, width: 64, height: 64 },
    sameAs: [linkedInUrl],
    address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
    contactPoint: { '@type': 'ContactPoint', email: 'contact@ai7global.com', contactType: 'business inquiries', areaServed: 'AE', availableLanguage: ['English', 'Arabic'] },
  }
  const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: siteUrl, name: 'ai7global', description: defaultDescription, publisher: { '@id': `${siteUrl}/#organization` }, inLanguage: 'en' }

  return (
    <html
      lang="en"
      className={`${inter.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="AI7 LLM index" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="AI7 full LLM context" />
      </head>
      <body className="font-sans antialiased">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${googleAnalyticsId}');`}
        </Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, '\\u003c') }} />
        <SmoothScroll>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </SmoothScroll>
        <NewsletterPopup />
        <SchedulerModal />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
