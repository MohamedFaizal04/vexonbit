import type { Metadata } from 'next';
import Link from 'next/link';
import { VEXONBIT_CONFIG } from '@/config/site-config';
import { QuoteButton } from '@/components/QuoteModalContext';
import { FaqAccordion } from '@/components/FaqAccordion';
import {
  HeroShowcase,
  TiltedPhoneShowcase,
  HomeGetInTouchForm
} from '@/components/HomeInteractive';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://vexonbit.in/'
  }
};

const FAQ_ITEMS = [
  {
    question: 'Do you serve businesses only in Nagercoil or across Tamil Nadu?',
    answer:
      'We are based in Nagercoil, Kanyakumari District, offering in-person meetings locally and complete remote delivery & support for businesses across Tirunelveli, Tuticorin, Madurai, Coimbatore, Chennai, and all of Tamil Nadu.'
  },
  {
    question: 'How do I get a quote for my billing software, CRM, ERP, or website?',
    answer:
      'Every business has unique needs, so we provide tailored quotes instead of one-size-fits-all pricing. Use our "Get a Custom Quote" button or the "Build Your Own Software" tool to share your requirements for a clear custom proposal.'
  },
  {
    question: 'Can I discuss my requirements before starting a project?',
    answer:
      'Yes! We offer a Free Business Consultation (in-person in Nagercoil or online across Tamil Nadu) to understand your workflow and suggest the simplest, most effective solution for your shop or company.'
  },
  {
    question: 'Do you provide staff training and support after delivery?',
    answer:
      'Yes. Eligible projects include Free Basic Staff Training and 30-Day Basic Support as part of our Launch Offers, with ongoing support plans available upon request.'
  }
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Vexonbit Technologies',
  url: 'https://vexonbit.in',
  telephone: '+91-87543-94955',
  description:
    'Custom Billing/POS, CRM, ERP, Website Development, E-commerce, Business Automation and Cloud Integrations for businesses in Nagercoil and Tamil Nadu.',
  areaServed: ['Nagercoil', 'Kanyakumari District', 'Tirunelveli', 'Tamil Nadu'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Nagercoil',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN'
  },
  email: 'vexonbit@gmail.com'
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow-pill">
            <span className="eyebrow-icon" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none">
                <rect x="2.5" y="2.5" width="6" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.9" />
                <rect x="11.5" y="2.5" width="6" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.9" />
                <rect x="2.5" y="11.5" width="6" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.9" />
                <rect x="11.5" y="11.5" width="6" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.9" />
              </svg>
            </span>
            <span>CRM · ERP · Web Solutions</span>
          </div>

          <div className="hero-headline-stage">
            <div className="cursor-tag cursor-tag-left" aria-hidden="true">
              <span className="cursor-pill">CRM &amp; ERP</span>
              <svg className="cursor-arrow" viewBox="0 0 18 18" fill="none">
                <path d="M16 2L2 7.2L8.4 9.6L10.8 16L16 2Z" fill="url(#cursorGradL)" />
                <defs>
                  <linearGradient id="cursorGradL" x1="2" y1="16" x2="16" y2="2" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#09b5e0" />
                    <stop offset="1" stopColor="#2ee4ff" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <h1 className="hero-title">
              <span className="title-line-1">Scale Your Business</span>
              <span className="title-line-2">
                <span>Smarter with</span>{' '}
                <span className="brand-pill-badge">
                  <span className="pill-vexon">vexon</span>
                  <span className="pill-bit">bit</span>
                </span>
              </span>
            </h1>

            <div className="cursor-tag cursor-tag-right" aria-hidden="true">
              <svg className="cursor-arrow" viewBox="0 0 18 18" fill="none">
                <path d="M2 2L16 7.2L9.6 9.6L7.2 16L2 2Z" fill="url(#cursorGradR)" />
                <defs>
                  <linearGradient id="cursorGradR" x1="16" y1="16" x2="2" y2="2" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#09b5e0" />
                    <stop offset="1" stopColor="#2ee4ff" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="cursor-pill">Web Solutions</span>
            </div>
          </div>

          <p className="hero-subtitle">
            Custom Billing, CRM, ERP, and business websites — built in Nagercoil for growing businesses across Tamil
            Nadu.
          </p>

          <div className="hero-cta-group">
            <Link href="/services" className="btn btn-dark btn-hero">
              <span>Explore Services</span>
              <svg className="icon-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <QuoteButton className="btn btn-outline btn-hero" subject="Get a Custom Quote">
              <svg className="icon-calendar" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <rect x="3" y="4.2" width="14" height="12.8" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M3 8.2H17" stroke="currentColor" strokeWidth="1.5" />
                <path d="M6.8 2.5V5.2M13.2 2.5V5.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="7" cy="11.4" r="0.9" fill="currentColor" />
                <circle cx="10" cy="11.4" r="0.9" fill="currentColor" />
                <circle cx="13" cy="11.4" r="0.9" fill="currentColor" />
                <circle cx="7" cy="14.1" r="0.9" fill="currentColor" />
                <circle cx="10" cy="14.1" r="0.9" fill="currentColor" />
              </svg>
              <span>Get a Custom Quote</span>
            </QuoteButton>
          </div>
        </div>

        <HeroShowcase />
      </section>

      {/* TRUST & CAPABILITY STRIP */}
      <section className="metrics-strip" aria-label="Platform capabilities">
        <div className="container metrics-grid">
          <div className="metric-item">
            <span className="metric-value">3-in-1</span>
            <span className="metric-label">Billing · CRM · Web Suite</span>
          </div>
          <div className="metric-item">
            <span className="metric-value">Custom</span>
            <span className="metric-label">Tailored Business Software</span>
          </div>
          <div className="metric-item">
            <span className="metric-value">Nagercoil</span>
            <span className="metric-label">Local Developer Support</span>
          </div>
          <div className="metric-item">
            <span className="metric-value">Tamil Nadu</span>
            <span className="metric-label">Serving Growing Businesses</span>
          </div>
        </div>
      </section>

      {/* CORE SOLUTIONS BENTO SECTION */}
      <section className="section" id="products">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Core Solutions</span>
            <h2 className="section-title">Everything your digital business needs, built under one roof</h2>
            <p className="section-desc">
              From intelligent CRM pipelines and full-scale ERP automation to high-converting web platforms — seamlessly
              integrated for measurable growth.
            </p>
          </div>

          <div className="products-grid bento-grid">
            {/* CARD 1: Custom CRM Systems */}
            <article className="feature-card bento-card">
              <div className="bento-top">
                <div className="feature-icon bento-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="9.5" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.9" />
                    <path
                      d="M3.5 19.5C3.5 16.2 6.2 14 9.5 14C12.8 14 15.5 16.2 15.5 19.5"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M16.5 7.5C18.2 7.8 19.5 9.2 19.5 11C19.5 12.2 18.8 13.3 17.8 13.9M20.5 19.5C20.5 17.3 19.2 15.6 17.3 14.8"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3>Custom CRM Systems</h3>
                <p>
                  Capture leads automatically, track sales pipelines, automate WhatsApp &amp; email follow-ups, and close
                  deals faster with full team visibility.
                </p>
                <ul className="feature-list">
                  <li>Automated lead scoring &amp; pipeline stages</li>
                  <li>Client history, support tickets &amp; analytics</li>
                </ul>
              </div>

              <div className="bento-mockup">
                <div className="mockup-head">
                  <span className="mockup-mini-badge" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                      <circle cx="8" cy="7.5" r="2.6" stroke="#ffffff" strokeWidth="1.6" />
                      <path
                        d="M3.5 15.5C3.5 13 5.5 11.4 8 11.4C10.5 11.4 12.5 13 12.5 15.5"
                        stroke="#ffffff"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      <circle cx="14.2" cy="8.2" r="1.9" stroke="#ffffff" strokeWidth="1.5" />
                      <path d="M14.2 11.6C15.8 11.9 17 13.2 17 15" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="mockup-title">Lead Pipeline</span>
                </div>

                <div className="mockup-stat-row">
                  <div>
                    <div className="mockup-big-num">100%</div>
                    <div className="mockup-sub-label">Pipeline Visibility</div>
                  </div>
                  <div className="avatar-stack" aria-hidden="true">
                    <span className="avatar-dot av-1">AK</span>
                    <span className="avatar-dot av-2">PR</span>
                    <span className="avatar-dot av-3">VM</span>
                    <span className="avatar-dot av-4">SN</span>
                  </div>
                </div>

                <div className="mockup-bar-box">
                  <div className="mockup-bar-meta">
                    <span>Lead Qualification</span>
                    <strong>Auto-Scored</strong>
                  </div>
                  <div className="bento-track">
                    <div className="bento-fill" style={{ width: '78%' }} />
                  </div>
                </div>

                <div className="mockup-bar-box">
                  <div className="mockup-bar-meta">
                    <span>Follow-up Workflows</span>
                    <strong>Active</strong>
                  </div>
                  <div className="bento-track">
                    <div className="bento-fill bento-fill-soft" style={{ width: '92%' }} />
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 2: End-to-End ERP Platforms */}
            <article className="feature-card bento-card">
              <div className="bento-top">
                <div className="feature-icon bento-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 3.5L4 7.5L12 11.5L20 7.5L12 3.5Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
                    <path d="M4 12L12 16L20 12" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M4 16.5L12 20.5L20 16.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>End-to-End ERP Platforms</h3>
                <p>
                  Unify billing, inventory, procurement, HR, payroll, and multi-branch accounting into a single
                  real-time command center.
                </p>
                <ul className="feature-list">
                  <li>Live stock, GST invoicing &amp; finance sync</li>
                  <li>Role-based approvals &amp; audit trails</li>
                </ul>
              </div>

              <div className="bento-mockup bento-mockup-hub">
                <div className="hub-diagram" aria-hidden="true">
                  <svg className="hub-lines" viewBox="0 0 360 190" fill="none" preserveAspectRatio="none">
                    <path d="M62 32 H106 C122 32, 122 95, 146 95" stroke="#8ccce6" strokeWidth="1.7" strokeDasharray="4 4" />
                    <path d="M62 95 H146" stroke="#8ccce6" strokeWidth="1.7" strokeDasharray="4 4" />
                    <path d="M62 158 H106 C122 158, 122 95, 146 95" stroke="#8ccce6" strokeWidth="1.7" strokeDasharray="4 4" />
                    <path d="M298 32 H254 C238 32, 238 95, 214 95" stroke="#8ccce6" strokeWidth="1.7" strokeDasharray="4 4" />
                    <path d="M298 95 H214" stroke="#8ccce6" strokeWidth="1.7" strokeDasharray="4 4" />
                    <path d="M298 158 H254 C238 158, 238 95, 214 95" stroke="#8ccce6" strokeWidth="1.7" strokeDasharray="4 4" />
                  </svg>

                  <div className="hub-col">
                    <span className="hub-node" title="Accounting">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="M4 10H20M6 10V18M10 10V18M14 10V18M18 10V18M3 18H21M12 4L4 8V10H20V8L12 4Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="hub-node" title="Billing & POS">
                      <svg viewBox="0 0 24 24" fill="none">
                        <rect x="3.5" y="6" width="17" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
                        <path d="M3.5 10.5H20.5M7.5 14.5H11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </span>
                    <span className="hub-node" title="Inventory">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M12 5L5 8.5L12 12L19 8.5L12 5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                        <path d="M5 12.5L12 16L19 12.5M5 16L12 19.5L19 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </span>
                  </div>

                  <div className="hub-center">
                    <svg viewBox="0 0 64 52" fill="none">
                      <path d="M13 8 C23 17, 36 30, 52 45 C46 47, 40 46, 35 42 C25 32, 16 20, 11 10 Z" fill="#ffffff" />
                      <path
                        d="M47 7 C38 11, 27 21, 16 33 C11 38, 12 43, 18 43 C23 43, 28 39, 34 34 C28 42, 19 49, 11 47 C4 45, 5 36, 12 29 C22 18, 35 8, 49 5 C53 4, 54 9, 49 14 C44 19, 37 25, 31 30 C37 23, 45 14, 47 7 Z"
                        fill="#bdf8ff"
                      />
                    </svg>
                  </div>

                  <div className="hub-col">
                    <span className="hub-node" title="Analytics">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M6 17V13M12 17V8M18 17V11" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      </svg>
                    </span>
                    <span className="hub-node" title="Payroll & Finance">
                      <svg viewBox="0 0 24 24" fill="none">
                        <rect x="4" y="6.5" width="16" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
                        <circle cx="15.5" cy="12" r="1.4" fill="currentColor" />
                      </svg>
                    </span>
                    <span className="hub-node" title="Role Security">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path
                          d="M12 4L5.5 6.8V11.8C5.5 16 8.3 19.3 12 20.5C15.7 19.3 18.5 16 18.5 11.8V6.8L12 4Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <path d="M9.5 12.2L11.2 13.9L14.8 10.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="hub-footer-box">
                  <span>Modular ERP Architecture</span>
                  <strong>10+ Core Modules</strong>
                </div>
              </div>
            </article>

            {/* CARD 3: High-Converting Websites */}
            <article className="feature-card bento-card">
              <div className="bento-top">
                <div className="feature-icon bento-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="4.5" width="18" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
                    <path d="M3 9H21" stroke="currentColor" strokeWidth="1.9" />
                    <circle cx="6.5" cy="6.8" r="0.9" fill="currentColor" />
                    <circle cx="9.5" cy="6.8" r="0.9" fill="currentColor" />
                    <path d="M8.5 14L11 16L15.5 12" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>High-Converting Websites</h3>
                <p>
                  Modern corporate sites, custom web apps, and lightning-fast e-commerce storefronts engineered for SEO,
                  speed, and conversions.
                </p>
                <ul className="feature-list">
                  <li>Mobile-first UI/UX &amp; SEO architecture</li>
                  <li>Direct integration with your CRM &amp; ERP</li>
                </ul>
              </div>

              <div className="bento-mockup">
                <div className="mockup-head">
                  <span className="mockup-mini-badge" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="6.8" stroke="#ffffff" strokeWidth="1.6" />
                      <path
                        d="M3.6 10H16.4M10 3.2C11.9 5.2 12.8 7.5 12.8 10C12.8 12.5 11.9 14.8 10 16.8C8.1 14.8 7.2 12.5 7.2 10C7.2 7.5 8.1 5.2 10 3.2Z"
                        stroke="#ffffff"
                        strokeWidth="1.4"
                      />
                    </svg>
                  </span>
                  <span className="mockup-title">Web Performance</span>
                </div>

                <div className="mockup-stat-row">
                  <div>
                    <div className="mockup-big-num">
                      99<span className="num-unit">/100</span>
                    </div>
                    <div className="mockup-sub-label">Core Web Vitals</div>
                  </div>
                  <div className="web-badges">
                    <span className="web-pill">SEO Ready</span>
                    <span className="web-pill web-pill-live">0.4s Load</span>
                  </div>
                </div>

                <div className="mockup-bar-box">
                  <div className="mockup-bar-meta">
                    <span>Speed &amp; SEO Architecture</span>
                    <strong>99%</strong>
                  </div>
                  <div className="bento-track">
                    <div className="bento-fill" style={{ width: '96%' }} />
                  </div>
                </div>

                <div className="mockup-bar-box">
                  <div className="mockup-bar-meta">
                    <span>Mobile-First Responsive</span>
                    <strong>100%</strong>
                  </div>
                  <div className="bento-track">
                    <div className="bento-fill bento-fill-soft" style={{ width: '92%' }} />
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 4: Unified Cloud & Analytics */}
            <article className="feature-card bento-card">
              <div className="bento-top">
                <div className="feature-icon bento-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M4 18.5H20" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                    <path d="M6.5 14.5L10.2 10.5L13.8 12.8L18.5 6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="18.5" cy="6.5" r="2" fill="currentColor" />
                  </svg>
                </div>
                <h3>Unified Cloud &amp; Analytics</h3>
                <p>
                  Connect your website leads straight into your CRM and sync closed orders into your ERP — with
                  real-time executive dashboards everywhere.
                </p>
                <ul className="feature-list">
                  <li>Zero-friction API &amp; payment integrations</li>
                  <li>Dedicated cloud hosting &amp; local technical support</li>
                </ul>
              </div>

              <div className="bento-mockup bento-mockup-hub">
                <div className="hub-diagram" aria-hidden="true">
                  <svg className="hub-lines" viewBox="0 0 360 190" fill="none" preserveAspectRatio="none">
                    <path d="M62 32 H106 C122 32, 122 95, 146 95" stroke="#8ccce6" strokeWidth="1.7" strokeDasharray="4 4" />
                    <path d="M62 95 H146" stroke="#8ccce6" strokeWidth="1.7" strokeDasharray="4 4" />
                    <path d="M62 158 H106 C122 158, 122 95, 146 95" stroke="#8ccce6" strokeWidth="1.7" strokeDasharray="4 4" />
                    <path d="M298 32 H254 C238 32, 238 95, 214 95" stroke="#8ccce6" strokeWidth="1.7" strokeDasharray="4 4" />
                    <path d="M298 95 H214" stroke="#8ccce6" strokeWidth="1.7" strokeDasharray="4 4" />
                    <path d="M298 158 H254 C238 158, 238 95, 214 95" stroke="#8ccce6" strokeWidth="1.7" strokeDasharray="4 4" />
                  </svg>

                  <div className="hub-col">
                    <span className="hub-node" title="Website Leads">
                      <svg viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
                        <path
                          d="M4.5 12H19.5M12 4C14.2 6.2 15.2 9 15.2 12C15.2 15 14.2 17.8 12 20C9.8 17.8 8.8 15 8.8 12C8.8 9 9.8 6.2 12 4Z"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        />
                      </svg>
                    </span>
                    <span className="hub-node" title="Payment Gateways">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M13 4L6 13H12L11 20L18 11H12L13 4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="hub-node" title="API Webhooks">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M8.5 8.5L5 12L8.5 15.5M15.5 8.5L19 12L15.5 15.5M13.5 6.5L10.5 17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>

                  <div className="hub-center hub-center-navy">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M7.5 18H17C19.2 18 21 16.3 21 14.2C21 12.3 19.6 10.8 17.8 10.5C17.2 7.4 14.5 5 11.2 5C7.6 5 4.7 7.8 4.6 11.4C3.1 12 2 13.4 2 15.1C2 16.7 3.3 18 4.9 18H7.5Z"
                        stroke="#53eeff"
                        strokeWidth="1.9"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div className="hub-col">
                    <span className="hub-node" title="CRM Sync">
                      <svg viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="8.5" r="3" stroke="currentColor" strokeWidth="1.8" />
                        <path d="M6.5 18.5C6.5 15.5 9 13.5 12 13.5C15 13.5 17.5 15.5 17.5 18.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </span>
                    <span className="hub-node" title="ERP Orders">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M12 5L5 8.5L12 12L19 8.5L12 5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                        <path d="M5 13.5L12 17L19 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </span>
                    <span className="hub-node" title="Live Dashboards">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M5 17.5H19M7 14L10.5 10.5L13.5 13L17.5 8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="hub-footer-box">
                  <span>Cloud-Ready Architecture</span>
                  <strong>Unified APIs</strong>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* KEY FEATURES SECTION (2x2) */}
      <section className="section key-features-section" id="solutions">
        <div className="container key-features-container">
          <div className="kf-header">
            <div className="kf-pill">
              <span className="kf-pill-icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <rect x="2.5" y="2.5" width="6" height="6" rx="2" fill="currentColor" />
                  <rect x="11.5" y="2.5" width="6" height="6" rx="2" fill="currentColor" />
                  <rect x="2.5" y="11.5" width="6" height="6" rx="2" fill="currentColor" />
                  <rect x="11.5" y="11.5" width="6" height="6" rx="2" fill="currentColor" />
                </svg>
              </span>
              <span>Key Features</span>
            </div>

            <h2 className="kf-title">
              Scale your business with
              <br />
              <span className="kf-brand-accent">vexonbit</span>
            </h2>
          </div>

          <div className="kf-grid">
            <article className="kf-item">
              <div className="kf-icon-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7 9H17M17 9L14 6M17 9L14 12" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M17 15H7M7 15L10 12M7 15L10 18" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>Seamless CRM &amp; ERP Sync</h3>
              <p>Connect website leads, sales pipelines, billing, and inventory effortlessly in one unified cloud platform.</p>
            </article>

            <article className="kf-item">
              <div className="kf-icon-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="7" y="4" width="10" height="16" rx="2.2" fill="#ffffff" />
                  <circle cx="12" cy="16.8" r="1" fill="#09b7e2" />
                </svg>
              </div>
              <h3>Custom-Built Architecture</h3>
              <p>Every CRM workflow, ERP module, and business website is tailored to match your exact operational needs.</p>
            </article>

            <article className="kf-item">
              <div className="kf-icon-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M5.5 14V12.5C5.5 8.9 8.4 6 12 6C15.6 6 18.5 8.9 18.5 12.5V14" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                  <rect x="4" y="13" width="3.4" height="5.5" rx="1.6" fill="#ffffff" />
                  <rect x="16.6" y="13" width="3.4" height="5.5" rx="1.6" fill="#ffffff" />
                </svg>
              </div>
              <h3>Local Developer Support</h3>
              <p>Direct assistance from our Nagercoil development team for onboarding, staff training, and post-launch updates.</p>
            </article>

            <article className="kf-item">
              <div className="kf-icon-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="5" y="5" width="14" height="14" rx="3" fill="#ffffff" />
                  <path d="M9.5 14.5L14.5 9.5M14.5 9.5H11M14.5 9.5V13" stroke="#09b7e2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>Custom Analytics &amp; Reports</h3>
              <p>Monitor leads, revenue, inventory flow, and website conversions with tailored executive dashboards.</p>
            </article>
          </div>
        </div>
      </section>

      {/* 3D ANGLED MOBILE APP SHOWCASE */}
      <TiltedPhoneShowcase />

      {/* OUR WORKFLOW / ORBITAL ECOSYSTEM SECTION */}
      <section className="section workflow-section" id="workflow" aria-label="vexonbit unified workflow">
        <div className="container">
          <div className="workflow-surface">
            <div className="wf-header">
              <div className="kf-pill wf-pill">
                <span className="kf-pill-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="none">
                    <rect x="2.5" y="2.5" width="6" height="6" rx="2" fill="currentColor" />
                    <rect x="11.5" y="2.5" width="6" height="6" rx="2" fill="currentColor" />
                    <rect x="2.5" y="11.5" width="6" height="6" rx="2" fill="currentColor" />
                    <rect x="11.5" y="11.5" width="6" height="6" rx="2" fill="currentColor" />
                  </svg>
                </span>
                <span>Our workflow</span>
              </div>

              <h2 className="wf-title">
                Ready to transform your
                <br />
                business <span className="kf-brand-accent">operations?</span>
              </h2>

              <QuoteButton className="btn wf-cta-btn" subject="Get a Custom Quote">
                <span>Book a Demo</span>
              </QuoteButton>
            </div>

            <div className="wf-orbit-stage">
              <div className="wf-ring wf-ring-outer" aria-hidden="true" />
              <div className="wf-ring wf-ring-inner" aria-hidden="true" />

              <div className="wf-center-hub" aria-label="vexonbit unified hub">
                <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="wfVxSilver" x1="16" y1="16" x2="64" y2="66" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="55%" stopColor="#b9c9de" />
                      <stop offset="100%" stopColor="#5d728f" />
                    </linearGradient>
                    <linearGradient id="wfVxCyan" x1="14" y1="62" x2="66" y2="16" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#05b8e3" />
                      <stop offset="55%" stopColor="#1ae1ff" />
                      <stop offset="100%" stopColor="#7ef6ff" />
                    </linearGradient>
                  </defs>
                  <path d="M20 19 C32 30, 46 44, 62 61 C55 63, 49 62, 43 56 C32 45, 23 32, 17 21 Z" fill="url(#wfVxSilver)" />
                  <path
                    d="M58 17 C47 22, 35 33, 22 47 C17 53, 18 59, 25 59 C31 59, 37 54, 44 48 C37 58, 27 66, 17 64 C9 62, 10 51, 18 42 C30 29, 44 18, 60 15 C65 14, 66 20, 60 26 C54 32, 46 39, 39 45 C47 36, 55 25, 58 17 Z"
                    fill="url(#wfVxCyan)"
                  />
                </svg>
              </div>

              <span className="wf-node wf-node-tl" title="Custom Websites" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="7.5" stroke="#ffffff" strokeWidth="1.9" />
                  <path
                    d="M5 12H19M12 4.5C14 6.6 15 9.2 15 12C15 14.8 14 17.4 12 19.5C10 17.4 9 14.8 9 12C9 9.2 10 6.6 12 4.5Z"
                    stroke="#ffffff"
                    strokeWidth="1.6"
                  />
                </svg>
              </span>

              <span className="wf-node wf-node-r" title="ERP Modules" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 5L5.5 8.5L12 12L18.5 8.5L12 5Z" stroke="#ffffff" strokeWidth="1.9" strokeLinejoin="round" />
                  <path d="M5.5 12.5L12 16L18.5 12.5M5.5 16L12 19.5L18.5 16" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" />
                </svg>
              </span>

              <span className="wf-node wf-node-b" title="CRM Automation" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M13 4.5L6.5 13H12L11 19.5L17.5 11H12L13 4.5Z" fill="#ffffff" />
                </svg>
              </span>

              <div className="wf-cursor wf-cursor-left" aria-hidden="true">
                <span className="wf-cursor-pill">CRM &amp; ERP</span>
                <svg className="wf-cursor-arrow" viewBox="0 0 16 16" fill="none">
                  <path d="M14.5 1.5L1.5 6.4L7.4 8.6L9.6 14.5L14.5 1.5Z" fill="url(#wfCursorL)" />
                  <defs>
                    <linearGradient id="wfCursorL" x1="1.5" y1="14.5" x2="14.5" y2="1.5" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#07b2dd" />
                      <stop offset="1" stopColor="#2ee4ff" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="wf-cursor wf-cursor-right" aria-hidden="true">
                <svg className="wf-cursor-arrow" viewBox="0 0 16 16" fill="none">
                  <path d="M1.5 1.5L14.5 6.4L8.6 8.6L6.4 14.5L1.5 1.5Z" fill="url(#wfCursorR)" />
                  <defs>
                    <linearGradient id="wfCursorR" x1="14.5" y1="14.5" x2="1.5" y2="1.5" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#07b2dd" />
                      <stop offset="1" stopColor="#2ee4ff" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="wf-cursor-pill">Web Suite</span>
              </div>

              <div className="wf-card wf-card-tl">
                <div className="wf-card-head">
                  <span className="wf-mini-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                      <circle cx="8" cy="7.5" r="2.5" stroke="#ffffff" strokeWidth="1.6" />
                      <path d="M3.5 15.2C3.5 12.8 5.5 11.4 8 11.4C10.5 11.4 12.5 12.8 12.5 15.2" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
                      <circle cx="14.2" cy="8.2" r="1.8" stroke="#ffffff" strokeWidth="1.5" />
                    </svg>
                  </span>
                  <span className="wf-card-title">Lead Pipeline</span>
                </div>
                <div className="wf-tl-body">
                  <div>
                    <strong className="wf-tl-num">100%</strong>
                    <span className="wf-tl-sub">Tracked</span>
                  </div>
                  <div className="avatar-stack wf-avatars" aria-hidden="true">
                    <span className="avatar-dot av-1">AK</span>
                    <span className="avatar-dot av-2">PR</span>
                    <span className="avatar-dot av-3">VM</span>
                    <span className="avatar-dot av-4">SN</span>
                  </div>
                </div>
              </div>

              <div className="wf-card wf-card-tr">
                <div className="wf-card-head">
                  <span className="wf-mini-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                      <path d="M10 4L4 7.2L10 10.4L16 7.2L10 4Z" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
                      <path d="M4 11.2L10 14.4L16 11.2" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="wf-card-title">Automation</span>
                </div>
                <div className="wf-tr-row">
                  <span>CRM · ERP · Web</span>
                  <strong>Sample UI</strong>
                </div>
                <div className="progress-track wf-progress-track">
                  <div className="progress-fill progress-fill-labeled" style={{ width: '94%' }}>
                    <span className="progress-bar-text">94%</span>
                  </div>
                </div>
              </div>

              <div className="wf-card wf-card-bl">
                <div className="wf-card-head">
                  <span className="wf-mini-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                      <path d="M4.5 14H15.5M6 11L9 8L11.5 10L15 6" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="wf-card-title">Live Sync</span>
                </div>
                <div className="wf-mini-tabs" aria-hidden="true">
                  <span>CRM</span>
                  <span className="active">ERP</span>
                  <span>Web</span>
                </div>
                <div className="wf-bl-rows">
                  <div className="wf-bl-row">
                    <span className="wf-row-badge" aria-hidden="true">
                      <svg viewBox="0 0 20 20" fill="none">
                        <path d="M5.5 8L10 4.5L14.5 8L10 11.5L5.5 8Z" fill="#09b7e2" />
                        <path d="M5.5 12L10 8.5L14.5 12L10 15.5L5.5 12Z" fill="#1d4ed8" opacity="0.88" />
                      </svg>
                    </span>
                    <div className="wf-row-text">
                      <strong>Web Lead → CRM</strong>
                      <span>Auto-Routed</span>
                    </div>
                    <span className="wf-row-tag is-green">Synced</span>
                  </div>
                  <div className="wf-bl-row">
                    <span className="wf-row-badge" aria-hidden="true">
                      <svg viewBox="0 0 20 20" fill="none">
                        <path d="M5.5 8L10 4.5L14.5 8L10 11.5L5.5 8Z" fill="#09b7e2" />
                        <path d="M5.5 12L10 8.5L14.5 12L10 15.5L5.5 12Z" fill="#1d4ed8" opacity="0.88" />
                      </svg>
                    </span>
                    <div className="wf-row-text">
                      <strong>ERP Billing Flow</strong>
                      <span>Cloud Sync</span>
                    </div>
                    <span className="wf-row-tag is-cyan">Live</span>
                  </div>
                </div>
              </div>

              <div className="wf-card wf-card-br">
                <span className="wf-toast-check" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="none">
                    <path d="M5.5 10.2L8.6 13.2L14.8 7" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div className="wf-toast-text">
                  <strong>All Systems Connected</strong>
                  <span>CRM, ERP &amp; Web synced in real time</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE VEXONBIT */}
      <section className="section" id="why-vexonbit">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why Choose Vexonbit</span>
            <h2 className="section-title">Built locally in Nagercoil, engineered for modern businesses</h2>
            <p className="section-desc">
              Direct developer communication, tailored software without bloated features, and reliable local support
              across Tamil Nadu.
            </p>
          </div>

          <div className="why-grid">
            <article className="why-card">
              <span className="why-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 21C12 21 5 14.8 5 9.8C5 6.1 8.1 3 12 3C15.9 3 19 6.1 19 9.8C19 14.8 12 21 12 21Z" stroke="currentColor" strokeWidth="1.9" />
                  <circle cx="12" cy="9.8" r="2.6" stroke="currentColor" strokeWidth="1.9" />
                </svg>
              </span>
              <h3>Local Nagercoil Presence</h3>
              <p>Easy in-person consultations in Nagercoil &amp; Kanyakumari District, plus responsive remote support across Tamil Nadu.</p>
            </article>

            <article className="why-card">
              <span className="why-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M8 7L4 12L8 17M16 7L20 12L16 17M13.5 5L10.5 19" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3>Direct Developer Access</h3>
              <p>Speak directly with the engineer building your Billing, CRM, ERP, or Website — no middlemen or miscommunication.</p>
            </article>

            <article className="why-card">
              <span className="why-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3.5" y="4.5" width="17" height="15" rx="3" stroke="currentColor" strokeWidth="1.9" />
                  <path d="M8 10H16M8 14H13" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                </svg>
              </span>
              <h3>Tailored to Your Shop</h3>
              <p>Every workflow is customized to match Tamil Nadu GST billing rules, regional business habits, and your staff&apos;s comfort.</p>
            </article>
          </div>

          <div className="quick-pathway-grid">
            <Link href="/build-software" className="pathway-card">
              <span className="sample-tag">Custom Builder</span>
              <h4>Build Your Own Software</h4>
              <p>Select your business type, required software, and features in 4 quick steps and send your enquiry on WhatsApp.</p>
              <span className="pathway-link">Start Requirement Builder →</span>
            </Link>

            <Link href="/services" className="pathway-card">
              <span className="sample-tag">All Services</span>
              <h4>Explore Our Services</h4>
              <p>Billing/POS, Custom CRM, ERP, Website Development, E-Commerce, Business Automation, and Cloud Integrations.</p>
              <span className="pathway-link">View All Services →</span>
            </Link>

            <Link href="/industries" className="pathway-card">
              <span className="sample-tag">10 Industries</span>
              <h4>Solutions by Industry</h4>
              <p>Tailored software for supermarkets, retail, jewellery, bakeries, restaurants, textiles, travel, salons &amp; wholesale.</p>
              <span className="pathway-link">Browse Industries →</span>
            </Link>
          </div>

          <div className="offer-strip-option">
            <div className="offer-strip-left">
              <span className="offer-strip-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3L14.4 8.6L20.5 9.2L15.9 13.2L17.3 19.2L12 16L6.7 19.2L8.1 13.2L3.5 9.2L9.6 8.6L12 3Z"
                    stroke="#ffffff"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div className="offer-strip-copy">
                <div className="offer-strip-title-row">
                  <strong>Launch Offers</strong>
                  <span className="offer-strip-pill">First 5 Clients</span>
                </div>
                <p>Free Business Consultation, Software Demo, Initial Website Preview &amp; 30-Day Basic Support for eligible projects.</p>
              </div>
            </div>
            <Link href="/offers" className="btn btn-dark offer-strip-btn">
              <span>View Launch Offers</span>
              <svg className="icon-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 6-STEP DEVELOPMENT PROCESS */}
      <section className="section section-tinted" id="process">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">How We Work</span>
            <h2 className="section-title">Our 6-Step Development Process</h2>
            <p className="section-desc">A clear, transparent journey from your first consultation to launch and ongoing support.</p>
          </div>

          <div className="process-grid">
            <article className="process-step">
              <span className="process-num">01</span>
              <h3>Discussion</h3>
              <p>Understand your business model, daily pain points, and exact goals through a free local or online consultation.</p>
            </article>
            <article className="process-step">
              <span className="process-num">02</span>
              <h3>Design</h3>
              <p>Create clean wireframes and intuitive interfaces tailored so your staff can operate smoothly from day one.</p>
            </article>
            <article className="process-step">
              <span className="process-num">03</span>
              <h3>Development</h3>
              <p>Build reliable Billing, CRM, ERP, or Web modules with clean, maintainable code and milestone demos.</p>
            </article>
            <article className="process-step">
              <span className="process-num">04</span>
              <h3>Testing</h3>
              <p>Verify GST calculations, device responsiveness, speed, and real-world business scenarios before go-live.</p>
            </article>
            <article className="process-step">
              <span className="process-num">05</span>
              <h3>Launch</h3>
              <p>Deploy your software or website smoothly with guided setup and basic staff training for eligible projects.</p>
            </article>
            <article className="process-step">
              <span className="process-num">06</span>
              <h3>Support</h3>
              <p>Stay backed by direct Nagercoil developer assistance for bug fixes, updates, and future scaling.</p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="section" id="faq">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">FAQ</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-desc">Clear answers about our custom software, websites, support, and process.</p>
          </div>
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* ABOUT / FINAL CTA BANNER */}
      <section className="section about-section" id="about">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner-glow" aria-hidden="true" />
            <span className="section-tag tag-dark">Based in Nagercoil, Tamil Nadu</span>
            <h2>Ready to digitize and grow your business?</h2>
            <p>
              Talk directly with our developer team in Nagercoil for Billing, CRM, ERP, or Website solutions tailored
              around your exact workflow.
            </p>
            <div className="cta-banner-actions">
              <QuoteButton className="btn btn-cyan btn-hero" subject="Get a Custom Quote">
                <span>Get a Custom Quote</span>
                <svg className="icon-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </QuoteButton>
              <Link href="/build-software" className="btn btn-ghost-light btn-hero">
                Build Your Own Software
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GET IN TOUCH SECTION (Minimalist Dark Editorial Style) */}
      <section className="git-section" id="get-in-touch">
        <div className="container git-grid">
          <div className="git-left">
            <h2 className="git-heading">
              LET&rsquo;S
              <br />
              GET IN
              <br />
              TOUCH
            </h2>
            <a href={`mailto:${VEXONBIT_CONFIG.email}`} className="git-email-link">
              {VEXONBIT_CONFIG.email}
            </a>
            <div className="git-meta-row">
              <a href={`tel:${VEXONBIT_CONFIG.phoneRaw}`}>{VEXONBIT_CONFIG.phoneDisplay}</a>
              <span aria-hidden="true">&middot;</span>
              <span>{VEXONBIT_CONFIG.locationShort}</span>
            </div>
          </div>

          <HomeGetInTouchForm />
        </div>
      </section>
    </>
  );
}
