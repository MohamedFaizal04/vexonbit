import type { Metadata } from 'next';
import Link from 'next/link';
import { buildWhatsAppUrl } from '@/config/site-config';
import { QuoteButton } from '@/components/QuoteModalContext';

export const metadata: Metadata = {
  title: 'Services — Billing/POS, CRM, ERP & Website Development | Vexonbit Nagercoil',
  description:
    'Explore custom Billing/POS software, CRM, ERP, Website Development, E-commerce, Business Automation, and Cloud Integrations by Vexonbit in Nagercoil, Tamil Nadu.',
  alternates: { canonical: 'https://vexonbit.in/services' },
  openGraph: {
    title: 'Services — Billing/POS, CRM, ERP & Website Development | Vexonbit',
    description:
      'Explore custom Billing/POS software, CRM, ERP, Website Development, E-commerce, Business Automation, and Cloud Integrations by Vexonbit in Nagercoil.',
    url: 'https://vexonbit.in/services'
  }
};

export default function ServicesPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="container subpage-hero-inner">
          <span className="section-tag">Software &amp; Web Services · Nagercoil &amp; Tamil Nadu</span>
          <h1 className="subpage-title">Custom software &amp; web services built around your operations</h1>
          <p className="subpage-subtitle">
            From fast GST Billing/POS counters and custom CRM/ERP platforms to high-converting websites and cloud
            automation — every solution is tailored to your exact business workflow.
          </p>
          <div className="subpage-actions">
            <Link href="/build-software" className="btn btn-dark btn-hero">
              <span>Build Your Own Software</span>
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
              Get a Custom Quote
            </QuoteButton>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '24px' }}>
        <div className="container">
          <div className="services-list-grid">
            {/* 1. Billing / POS */}
            <article className="service-detail-card" id="billing-pos">
              <div>
                <div className="feature-icon bento-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6 3.5H18C18.8 3.5 19.5 4.2 19.5 5V20.5L16.5 18.5L13.5 20.5L10.5 18.5L7.5 20.5L4.5 18.5V5C4.5 4.2 5.2 3.5 6 3.5Z"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinejoin="round"
                    />
                    <path d="M8.5 8.5H15.5M8.5 12H15.5M8.5 15.5H12.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                  </svg>
                </div>
                <h2>1. Billing &amp; POS Software</h2>
                <p className="service-summary">
                  Fast, reliable billing software engineered for retail counters, supermarkets, bakeries, restaurants,
                  and wholesale traders in Tamil Nadu.
                </p>
                <div className="service-cols">
                  <div>
                    <h4>Key Features</h4>
                    <ul>
                      <li>GST &amp; non-GST invoicing</li>
                      <li>Barcode scanning &amp; thermal print</li>
                      <li>UPI, cash &amp; split payments</li>
                      <li>Daily sales &amp; tax summaries</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Business Benefits</h4>
                    <ul>
                      <li>Faster billing during rush hours</li>
                      <li>Zero manual calculation errors</li>
                      <li>Easy GSTR filing preparation</li>
                      <li>Simple interface for any staff</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="service-card-actions">
                <QuoteButton
                  className="btn btn-dark"
                  subject="Custom Quote: Billing & POS Software"
                  service="Billing / POS Software"
                >
                  Get a Custom Quote
                </QuoteButton>
                <a
                  href={buildWhatsAppUrl('Hello Vexonbit, I need a custom quote for Billing & POS Software.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </article>

            {/* 2. Custom CRM */}
            <article className="service-detail-card" id="custom-crm">
              <div>
                <div className="feature-icon bento-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="9.5" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.9" />
                    <path d="M3.5 19.5C3.5 16.2 6.2 14 9.5 14C12.8 14 15.5 16.2 15.5 19.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                    <path d="M16.5 7.5C18.2 7.8 19.5 9.2 19.5 11M20.5 19.5C20.5 17.3 19.2 15.6 17.3 14.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                  </svg>
                </div>
                <h2>2. Custom CRM Systems</h2>
                <p className="service-summary">
                  Organize every customer enquiry, follow-up, quotation, and service history in one centralized system
                  built specifically for your sales team.
                </p>
                <div className="service-cols">
                  <div>
                    <h4>Key Features</h4>
                    <ul>
                      <li>Lead capture from web &amp; WhatsApp</li>
                      <li>Visual deal pipeline &amp; reminders</li>
                      <li>Customer history &amp; credit notes</li>
                      <li>Team task assignment &amp; logs</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Business Benefits</h4>
                    <ul>
                      <li>Never miss a customer follow-up</li>
                      <li>Clear visibility of active deals</li>
                      <li>Stronger repeat customer retention</li>
                      <li>Centralized data you fully own</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="service-card-actions">
                <QuoteButton
                  className="btn btn-dark"
                  subject="Custom Quote: Custom CRM System"
                  service="Custom CRM"
                >
                  Get a Custom Quote
                </QuoteButton>
                <a
                  href={buildWhatsAppUrl('Hello Vexonbit, I need a custom quote for a Custom CRM System.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </article>

            {/* 3. ERP Systems */}
            <article className="service-detail-card" id="erp-systems">
              <div>
                <div className="feature-icon bento-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 3.5L4 7.5L12 11.5L20 7.5L12 3.5Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
                    <path d="M4 12L12 16L20 12" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M4 16.5L12 20.5L20 16.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h2>3. ERP Platforms</h2>
                <p className="service-summary">
                  Bring inventory, purchase orders, vendor ledgers, employee attendance, payroll, and multi-branch
                  operations into one cohesive ERP workspace.
                </p>
                <div className="service-cols">
                  <div>
                    <h4>Key Features</h4>
                    <ul>
                      <li>Multi-branch stock &amp; godown sync</li>
                      <li>Purchase, supplier &amp; expense logs</li>
                      <li>Employee &amp; role access control</li>
                      <li>Custom P&amp;L and stock reports</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Business Benefits</h4>
                    <ul>
                      <li>Eliminate scattered Excel sheets</li>
                      <li>Prevent stockouts &amp; pilferage</li>
                      <li>Real-time owner oversight anywhere</li>
                      <li>Scales smoothly with new branches</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="service-card-actions">
                <QuoteButton
                  className="btn btn-dark"
                  subject="Custom Quote: ERP Platform"
                  service="ERP System"
                >
                  Get a Custom Quote
                </QuoteButton>
                <a
                  href={buildWhatsAppUrl('Hello Vexonbit, I need a custom quote for an ERP Platform.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </article>

            {/* 4. Website Development */}
            <article className="service-detail-card" id="website-dev">
              <div>
                <div className="feature-icon bento-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="4.5" width="18" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
                    <path d="M3 9H21" stroke="currentColor" strokeWidth="1.9" />
                    <circle cx="6.5" cy="6.8" r="0.9" fill="currentColor" />
                    <circle cx="9.5" cy="6.8" r="0.9" fill="currentColor" />
                  </svg>
                </div>
                <h2>4. Website Development</h2>
                <p className="service-summary">
                  Clean, fast, mobile-first business websites engineered to showcase your brand professionally and
                  generate genuine local enquiries on Google.
                </p>
                <div className="service-cols">
                  <div>
                    <h4>Key Features</h4>
                    <ul>
                      <li>Custom modern UI/UX design</li>
                      <li>Local SEO for Nagercoil &amp; TN</li>
                      <li>WhatsApp, call &amp; quote forms</li>
                      <li>Tamil / English bilingual support</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Business Benefits</h4>
                    <ul>
                      <li>Build instant credibility online</li>
                      <li>Rank better for local searches</li>
                      <li>Convert mobile visitors into leads</li>
                      <li>Free initial design preview*</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="service-card-actions">
                <QuoteButton
                  className="btn btn-dark"
                  subject="Custom Quote: Website Development"
                  service="Website Development"
                >
                  Get a Custom Quote
                </QuoteButton>
                <a
                  href={buildWhatsAppUrl('Hello Vexonbit, I need a custom quote for Website Development.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </article>

            {/* 5. E-Commerce */}
            <article className="service-detail-card" id="ecommerce">
              <div>
                <div className="feature-icon bento-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4.5 6H6.5L8.4 14.8C8.55 15.5 9.15 16 9.88 16H17.3C17.98 16 18.58 15.54 18.75 14.88L20 9.5H7.2"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="10" cy="19.2" r="1.35" fill="currentColor" />
                    <circle cx="17" cy="19.2" r="1.35" fill="currentColor" />
                  </svg>
                </div>
                <h2>5. E-Commerce Platforms</h2>
                <p className="service-summary">
                  Sell online 24/7 with custom product catalogues, UPI/card checkout, WhatsApp order notifications, and
                  direct inventory syncing.
                </p>
                <div className="service-cols">
                  <div>
                    <h4>Key Features</h4>
                    <ul>
                      <li>Category, variant &amp; stock control</li>
                      <li>Razorpay / UPI / COD checkout</li>
                      <li>Order tracking &amp; invoice PDFs</li>
                      <li>Admin dashboard for easy updates</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Business Benefits</h4>
                    <ul>
                      <li>Expand beyond walk-in footfall</li>
                      <li>Zero marketplace commission fees</li>
                      <li>Unified online &amp; store inventory</li>
                      <li>Smooth mobile shopping journey</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="service-card-actions">
                <QuoteButton
                  className="btn btn-dark"
                  subject="Custom Quote: E-Commerce Platform"
                  service="E-Commerce Platform"
                >
                  Get a Custom Quote
                </QuoteButton>
                <Link href="/build-software" className="btn btn-outline">
                  Customize Features
                </Link>
              </div>
            </article>

            {/* 6. Business Automation */}
            <article className="service-detail-card" id="automation">
              <div>
                <div className="feature-icon bento-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M13 4L6 13H12L11 20L18 11H12L13 4Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
                  </svg>
                </div>
                <h2>6. Business Automation</h2>
                <p className="service-summary">
                  Automate repetitive daily tasks like payment reminders, WhatsApp order alerts, daily owner report
                  summaries, and approval workflows.
                </p>
                <div className="service-cols">
                  <div>
                    <h4>Key Features</h4>
                    <ul>
                      <li>Automated WhatsApp &amp; email alerts</li>
                      <li>Scheduled daily sales summaries</li>
                      <li>Low-stock reorder notifications</li>
                      <li>Custom approval &amp; task triggers</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Business Benefits</h4>
                    <ul>
                      <li>Save hours of manual staff effort</li>
                      <li>Reduce human follow-up delays</li>
                      <li>Faster payment collection cycles</li>
                      <li>Consistent customer communication</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="service-card-actions">
                <QuoteButton
                  className="btn btn-dark"
                  subject="Custom Quote: Business Automation"
                  service="Business Automation & Cloud"
                >
                  Get a Custom Quote
                </QuoteButton>
              </div>
            </article>

            {/* 7. Cloud Integrations */}
            <article className="service-detail-card" id="cloud-integrations" style={{ gridColumn: '1 / -1' }}>
              <div>
                <div className="feature-icon bento-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7.5 18H17C19.2 18 21 16.3 21 14.2C21 12.3 19.6 10.8 17.8 10.5C17.2 7.4 14.5 5 11.2 5C7.6 5 4.7 7.8 4.6 11.4C3.1 12 2 13.4 2 15.1C2 16.7 3.3 18 4.9 18H7.5Z"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h2>7. Cloud Integrations &amp; API Connectivity</h2>
                <p className="service-summary">
                  Connect your website, billing software, CRM, ERP, payment gateways, and accounting tools cleanly in
                  the cloud so your data stays synced without duplicate data entry.
                </p>
                <div className="service-cols">
                  <div>
                    <h4>Key Features</h4>
                    <ul>
                      <li>Website-to-CRM lead webhooks</li>
                      <li>Payment gateway &amp; SMS/WhatsApp APIs</li>
                      <li>Secure cloud database &amp; backups</li>
                      <li>Multi-device access (Desktop &amp; Mobile)</li>
                    </ul>
                  </div>
                  <div>
                    <h4>Business Benefits</h4>
                    <ul>
                      <li>Access live business data anywhere</li>
                      <li>Zero manual re-typing between apps</li>
                      <li>Protected automated cloud backups</li>
                      <li>Ready for future tool integrations</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="service-card-actions">
                <QuoteButton
                  className="btn btn-dark"
                  subject="Custom Quote: Cloud Integrations"
                  service="Business Automation & Cloud"
                >
                  Get a Custom Quote
                </QuoteButton>
                <Link href="/offers" className="btn btn-outline">
                  Check Launch Offers
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section about-section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner-glow" aria-hidden="true" />
            <span className="section-tag tag-dark">Not Sure What You Need?</span>
            <h2>Configure your ideal software step by step</h2>
            <p>
              Use our interactive requirement builder to pick your business type and needed features, or book a free
              consultation with our Nagercoil developer.
            </p>
            <div className="cta-banner-actions">
              <Link href="/build-software" className="btn btn-cyan btn-hero">
                Build Your Own Software →
              </Link>
              <QuoteButton className="btn btn-ghost-light btn-hero" subject="Free Business Consultation">
                Book Free Consultation
              </QuoteButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
