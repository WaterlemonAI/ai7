import Image from 'next/image'
import { AnimatedLogo } from '@/components/animated-logo'
import { NewsletterTrigger } from '@/components/newsletter-popup'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  Globe2,
  Menu,
  Server,
  ShieldCheck,
} from 'lucide-react'
import './preview.css'

const contactHref = 'mailto:contact@ai7global.com?subject=AI7%20enquiry'

export default function AI7Home() {
  return (
    <div id="ai7-preview" className="ag">
      <a className="ag-skip" href="#main">Skip to content</a>

      <header className="ag-header">
        <div className="ag-container ag-header-inner">
          <a className="ag-brand" href="#top" aria-label="AI7 home">
            <AnimatedLogo priority />
          </a>
          <nav className="ag-desktop-nav" aria-label="Main navigation">
            <a href="#platforms">Platforms</a>
            <a href="#partnerships">Partnerships</a>
            <a href="#enterprise">Enterprise</a>
            <a href="/insights">Insights</a>
          </nav>
          <a className="ag-header-cta" href="/contact/product">Talk to our team <ArrowUpRight size={15} aria-hidden="true" /></a>
          <details className="ag-mobile-menu">
            <summary aria-label="Open navigation"><Menu size={22} aria-hidden="true" /></summary>
            <nav aria-label="Mobile navigation">
              <a href="#platforms">Platforms</a>
              <a href="#partnerships">Partnerships</a>
              <a href="#enterprise">Enterprise</a>
              <a href="/insights">Insights</a>
              <a href="/contact/product">Talk to our team</a>
            </nav>
          </details>
        </div>
      </header>

      <div id="main">
        <section className="ag-hero" id="top" aria-labelledby="hero-title">
          <div className="ag-container ag-hero-grid">
            <div className="ag-hero-copy">
              <p className="ag-eyebrow"><span className="ag-dot" /> PRODUCTS &amp; PARTNERSHIPS FOR TRUST</p>
              <h1 id="hero-title">AI products that simplify global compliance and <em>trust.</em></h1>
              <p className="ag-hero-lead">You may know Vendoreye and KYCProbe. We build AI-led compliance and fintech solutions for enterprises and trust providers.</p>
              <div className="ag-actions">
                <a className="ag-button ag-button-primary" href="#platforms">Explore the platforms <ArrowRight size={17} aria-hidden="true" /></a>
                <a className="ag-button ag-button-secondary" href="#partnerships">Work with us <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="ag-hero-panel" aria-label="AI7 product portfolio">
              <div className="ag-hero-panel-top"><span>THE PORTFOLIO</span><span>01 / 02</span></div>
              <a className="ag-hero-product" href="#kycprobe">
                <div className="ag-hero-product-line"><span className="ag-product-kind">API PLATFORM</span><ArrowUpRight size={17} aria-hidden="true" /></div>
                <span className="ag-kyc-brand"><Image src="/brands/kycprobe-logo-dark.png" alt="KYCProbe" width={849} height={310} className="ag-logo ag-logo-kyc" priority /><span className="ag-kyc-brand-by">by AI7</span></span>
                <p><strong>100K</strong> checks monthly across its API platform.</p>
              </a>
              <a className="ag-hero-product" href="#vendoreye">
                <div className="ag-hero-product-line"><span className="ag-product-kind">SAAS PLATFORM</span><ArrowUpRight size={17} aria-hidden="true" /></div>
                <Image src="/logo-vendoreye.png" alt="Vendoreye" width={1500} height={500} className="ag-logo ag-logo-vendor" priority />
                <p><strong>134,000+</strong> businesses listed in its vendor network.</p>
              </a>
              <div className="ag-hero-panel-bottom"><span>Different delivery models.</span><span>Shared product discipline.</span></div>
            </div>
          </div>
        </section>

        <section className="ag-platforms ag-section" id="platforms" aria-labelledby="platforms-title">
          <div className="ag-container">
            <div className="ag-section-head">
              <p className="ag-eyebrow">OUR PLATFORMS</p>
              <h2 id="platforms-title">One portfolio, connected by verification.</h2>
              <p>KYCProbe provides verification. Vendoreye applies it to procurement. <a href="https://taed.dev" target="_blank" rel="noopener noreferrer">taed.dev</a> is available through KYCProbe.</p>
            </div>

            <div className="ag-platform-grid">
              <article className="ag-platform-card ag-kyc-card" id="kycprobe" aria-labelledby="kyc-title">
                <div className="ag-card-top"><span>01 / VERIFICATION INFRASTRUCTURE</span><span className="ag-type">API PLATFORM</span></div>
                <div className="ag-card-logo"><span className="ag-kyc-brand"><Image src="/brands/kycprobe-logo-dark.png" alt="KYCProbe" width={849} height={310} className="ag-logo ag-logo-kyc" /><span className="ag-kyc-brand-by">by AI7</span></span></div>
                <h3 id="kyc-title">Verification built into your product.</h3>
                <p className="ag-card-lead">KYCProbe is an API platform for onboarding, identity and business checks, financial crime screening, document intelligence and ongoing monitoring. Trust providers and regulated teams can compose the checks their own journeys require.</p>
                <div className="ag-metric-proof ag-kyc-proof"><strong>100K</strong><span>checks monthly<br />on KYCProbe</span><ArrowUpRight size={21} aria-hidden="true" /></div>
                <p className="ag-card-proof"><CheckCircle2 size={17} aria-hidden="true" /> In production within Vendoreye’s supplier verification journey.</p>
                <div className="ag-card-links">
                  <a className="ag-card-main-link" href="https://kycprobe.com" target="_blank" rel="noopener noreferrer">Explore KYCProbe <ArrowUpRight size={17} aria-hidden="true" /></a>
                  <a href="/contact/product">Speak to product team <ArrowUpRight size={15} aria-hidden="true" /></a>
                </div>
              </article>

              <article className="ag-platform-card ag-vendor-card" id="vendoreye" aria-labelledby="vendor-title">
                <div className="ag-card-top"><span>02 / PROCUREMENT NETWORK</span><span className="ag-type">SAAS PLATFORM</span></div>
                <div className="ag-card-logo"><Image src="/logo-vendoreye.png" alt="Vendoreye" width={1500} height={500} className="ag-logo ag-logo-vendor" /></div>
                <h3 id="vendor-title">A procurement platform with a network behind it.</h3>
                <p className="ag-card-lead">Vendoreye is a UAE-led procurement SaaS platform and live business network. Its public vendor directory and tender marketplace make it a destination for suppliers, while dedicated workspaces serve buyer teams.</p>
                <div className="ag-metric-proof ag-vendor-proof"><strong>134,000+</strong><span>listed vendors<br />on Vendoreye</span><ArrowUpRight size={21} aria-hidden="true" /></div>
                <p className="ag-card-proof"><CheckCircle2 size={17} aria-hidden="true" /> Public vendor discovery and tender opportunities are live on the platform.</p>
                <div className="ag-card-links">
                  <a className="ag-card-main-link" href="https://www.vendoreye.ae" target="_blank" rel="noopener noreferrer">Explore Vendoreye <ArrowUpRight size={17} aria-hidden="true" /></a>
                  <a href="/contact/product">Speak to product team <ArrowUpRight size={15} aria-hidden="true" /></a>
                </div>
              </article>
            </div>
            <p className="ag-source-note">Vendor network figure is rounded from Vendoreye’s published live count. It describes listed businesses, not paying customers.</p>
          </div>
        </section>

        <section className="ag-partnerships ag-section" id="partnerships" aria-labelledby="partnerships-title">
          <div className="ag-container ag-partnership-grid">
            <div>
              <p className="ag-eyebrow ag-eyebrow-light">BUILT WITH THE TRUST ECOSYSTEM</p>
              <h2 id="partnerships-title">Your solution already has a place in the market. We help it do more.</h2>
            </div>
            <div className="ag-partnership-copy">
              <p>AI7 works directly with trust solution providers to enhance their existing products. We connect verification APIs, regional document checks and reviewable evidence to the workflows their customers already use.</p>
              <div className="ag-partner-list">
                <span><b>01</b> Extend an existing trust product</span>
                <span><b>02</b> Add checks that fit the use case</span>
                <span><b>03</b> Keep decisions clear for reviewers</span>
              </div>
              <a href="/contact/partner" className="ag-button ag-button-light">Discuss a partnership <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="ag-enterprise ag-section" id="enterprise" aria-labelledby="enterprise-title">
          <div className="ag-container">
            <div className="ag-section-head ag-enterprise-head">
              <p className="ag-eyebrow">SELECTIVE ENTERPRISE WORK</p>
              <h2 id="enterprise-title">Engineering for regulated environments.</h2>
              <p>When a standard product is not the entire answer, our team helps organisations connect, modernise and deploy the surrounding systems.</p>
            </div>
            <div className="ag-capabilities">
              <article><span className="ag-cap-icon"><Server size={21} aria-hidden="true" /></span><h3>Sovereign AI</h3><p>Private model deployments scoped to an organisation’s infrastructure and data requirements.</p></article>
              <article><span className="ag-cap-icon"><Database size={21} aria-hidden="true" /></span><h3>Data migration</h3><p>Move regulated records and workflows from legacy systems into a modern operating environment.</p></article>
              <article><span className="ag-cap-icon"><Code2 size={21} aria-hidden="true" /></span><h3>Regulatory software</h3><p>Purpose-built systems for document review, evidence handling and controlled decisions.</p></article>
            </div>
            <a className="ag-enterprise-link" href="/contact/enterprise">Discuss an enterprise project <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </section>

        <section className="ag-principles ag-section" aria-labelledby="principles-title">
          <div className="ag-container ag-principles-grid">
            <div><p className="ag-eyebrow">HOW WE DESIGN FOR TRUST</p><h2 id="principles-title">Checks are useful when people can act on the evidence.</h2></div>
            <div className="ag-principle-list">
              <div><ShieldCheck size={22} aria-hidden="true" /><div><h3>Evidence before a score</h3><p>Show the documents, source links and context behind a result.</p></div></div>
              <div><CheckCircle2 size={22} aria-hidden="true" /><div><h3>Human decisions stay visible</h3><p>Route exceptions and approvals to the people authorised to make them.</p></div></div>
              <div><Globe2 size={22} aria-hidden="true" /><div><h3>Designed for regional reality</h3><p>Work with the licences, ownership records and languages teams encounter in practice.</p></div></div>
            </div>
          </div>
        </section>

        <section className="ag-seven" aria-labelledby="seven-title">
          <div className="ag-container ag-seven-inner">
            <div className="ag-seven-mark" aria-hidden="true">
              <span>7</span>
              <i /><i /><i /><i /><i /><i /><i />
            </div>
            <div className="ag-seven-copy">
              <p className="ag-eyebrow">THE NUMBER IN OUR NAME</p>
              <h2 id="seven-title">Seven starts at home.</h2>
              <p>We began in the UAE, a union of seven emirates. Seven also reflects the stages of building a product, the colours in a spectrum, the seas that connect markets and the days that keep us moving.</p>
            </div>
          </div>
        </section>

        <section className="ag-final" aria-labelledby="final-title">
          <div className="ag-container ag-final-inner">
            <div><p className="ag-eyebrow ag-eyebrow-light">LET’S TALK</p><h2 id="final-title">Start with the right team.</h2><p>Choose the conversation that matches your work.</p></div>
            <div className="ag-final-routes"><a className="ag-button ag-button-light" href="/contact/product">Buy a product <ArrowUpRight size={17} aria-hidden="true" /></a><a className="ag-button ag-button-light" href="/contact/partner">Become a partner <ArrowUpRight size={17} aria-hidden="true" /></a><a className="ag-button ag-button-light" href="/contact/enterprise">Enterprise enquiry <ArrowUpRight size={17} aria-hidden="true" /></a></div>
          </div>
        </section>
      </div>

      <footer className="ag-footer">
        <div className="ag-container ag-newsletter">
          <div><p className="ag-eyebrow ag-eyebrow-light">AI7 NEWSLETTER</p><h2>Useful updates, on your terms.</h2><p>Choose the product, compliance, and AI notes you want to receive.</p></div>
          <NewsletterTrigger className="ag-button ag-button-light">Subscribe to newsletter <ArrowUpRight size={17} aria-hidden="true" /></NewsletterTrigger>
        </div>
        <div className="ag-container ag-footer-main">
          <div><a className="ag-brand" href="#top" aria-label="AI7 home"><AnimatedLogo onDark /></a><p>Products and partnerships for trust.</p></div>
          <nav aria-label="Footer navigation"><a href="/products">All platforms</a><a href="/partners">Partnerships</a><a href="/enterprise-ai">Enterprise</a><a href="/technology">Technology</a><a href="/insights">Insights</a><a href="/vision">Company</a><a href="/ai7">AI7</a><a href={contactHref}>Contact</a></nav>
        </div>
        <div className="ag-container ag-footer-bottom"><span>© {new Date().getFullYear()} AI7</span><span>AI7 Technologies DWC-LLC, Dubai, UAE</span><a href="mailto:contact@ai7global.com">contact@ai7global.com</a></div>
      </footer>
    </div>
  )
}
