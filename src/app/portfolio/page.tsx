import type { Metadata } from 'next';
import Link from 'next/link';
import { QuoteButton } from '@/components/QuoteModalContext';

export const metadata: Metadata = {
  title: 'Portfolio & Demo Projects — Software & Web Concepts | Vexonbit Nagercoil',
  description:
    "Explore Vexonbit's interactive demo projects and software blueprints for Billing/POS, Inventory, CRM, ERP, and Websites built in Nagercoil, Tamil Nadu.",
  alternates: { canonical: 'https://vexonbit.in/portfolio' },
  openGraph: {
    title: 'Portfolio & Demo Projects — Vexonbit',
    description:
      "Explore Vexonbit's interactive demo projects and software blueprints for Billing/POS, Inventory, CRM, ERP, and Websites.",
    url: 'https://vexonbit.in/portfolio'
  }
};

export default function PortfolioPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="container subpage-hero-inner">
          <span className="section-tag">Portfolio &amp; Demo Showcase</span>
          <h1 className="subpage-title">Transparent demo projects &amp; working software blueprints</h1>
          <p className="subpage-subtitle">
            At Vexonbit, we believe in complete transparency. Below are our working interactive software blueprints —
            ready to be tailored around your exact business workflow.
          </p>
          <span className="sample-banner">
            All projects below are clearly labelled as Demo Projects built to showcase our engineering quality.
          </span>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '20px' }}>
        <div className="container">
          <div className="portfolio-grid">
            {/* Demo Project 1 */}
            <article className="portfolio-card">
              <div className="portfolio-preview">
                <div className="portfolio-screen">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <strong style={{ fontSize: '0.86rem' }}>Retail GST POS — UI Preview</strong>
                    <span className="status-chip chip-info">Demo Project</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.78rem' }}>
                    <div style={{ background: '#f5fbff', border: '1px solid #e1eff9', borderRadius: '10px', padding: '10px' }}>
                      <strong>Barcode Cart</strong>
                      <br />
                      <span style={{ color: 'var(--slate-500)' }}>Instant item scan</span>
                    </div>
                    <div style={{ background: '#f5fbff', border: '1px solid #e1eff9', borderRadius: '10px', padding: '10px' }}>
                      <strong>CGST + SGST</strong>
                      <br />
                      <span style={{ color: 'var(--slate-500)' }}>Auto calculation</span>
                    </div>
                  </div>
                  <div
                    style={{
                      marginTop: '10px',
                      background: '#edf7fe',
                      borderRadius: '10px',
                      padding: '9px 12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.8rem'
                    }}
                  >
                    <span>Sample Bill Total</span>
                    <strong style={{ color: 'var(--cyan-600)' }}>₹630</strong>
                  </div>
                </div>
              </div>
              <div className="portfolio-body">
                <span className="sample-tag">Demo Project · Billing / POS</span>
                <h3>Tamil Nadu Retail &amp; Supermarket GST POS</h3>
                <p>
                  Interactive counter billing demo featuring quick-add product tiles, automatic CGST/SGST tax
                  breakdown, thermal receipt readiness, and clean daily sales summaries.
                </p>
                <div className="service-card-actions">
                  <Link href="/live-demo" className="btn btn-dark">
                    Preview Live Demo →
                  </Link>
                  <QuoteButton
                    className="btn btn-outline"
                    subject="Custom Quote based on Retail POS Demo"
                    service="Billing / POS Software"
                  >
                    Get a Custom Quote
                  </QuoteButton>
                </div>
              </div>
            </article>

            {/* Demo Project 2 */}
            <article className="portfolio-card">
              <div className="portfolio-preview">
                <div className="portfolio-screen">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <strong style={{ fontSize: '0.86rem' }}>Inventory &amp; Stock Control — UI Preview</strong>
                    <span className="status-chip chip-warn">Demo Project</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.78rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f5fbff', padding: '8px 10px', borderRadius: '8px' }}>
                      <span>Ponni Rice 25kg</span>
                      <span className="status-chip chip-ok">42 In Stock</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', background: '#fff9eb', padding: '8px 10px', borderRadius: '8px' }}>
                      <span>Gingelly Oil 1L</span>
                      <span className="status-chip chip-warn">4 Low Stock</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="portfolio-body">
                <span className="sample-tag">Demo Project · Inventory &amp; ERP</span>
                <h3>Multi-Branch Inventory &amp; Reorder Tracker</h3>
                <p>
                  Working inventory &amp; branch ERP concept with SKU filtering, automated low-stock alerts, one-click
                  restock logging, and branch-level sales visibility.
                </p>
                <div className="service-card-actions">
                  <Link href="/live-demo" className="btn btn-dark">
                    Preview Live Demo →
                  </Link>
                  <QuoteButton
                    className="btn btn-outline"
                    subject="Custom Quote based on Inventory ERP Demo"
                    service="ERP System"
                  >
                    Get a Custom Quote
                  </QuoteButton>
                </div>
              </div>
            </article>

            {/* Demo Project 3 */}
            <article className="portfolio-card">
              <div className="portfolio-preview">
                <div className="portfolio-screen">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <strong style={{ fontSize: '0.86rem' }}>Sales CRM Pipeline — UI Preview</strong>
                    <span className="status-chip chip-info">Demo Project</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '6px', fontSize: '0.72rem', textAlign: 'center' }}>
                    <div style={{ background: '#f5fbff', padding: '10px 6px', borderRadius: '10px', border: '1px solid #e1eff9' }}>
                      <strong>New</strong>
                      <br />
                      Enquiries
                    </div>
                    <div style={{ background: '#e5f7fd', padding: '10px 6px', borderRadius: '10px', border: '1px solid #b8e8fa' }}>
                      <strong>Quoted</strong>
                      <br />
                      Follow-ups
                    </div>
                    <div style={{ background: '#e6faef', padding: '10px 6px', borderRadius: '10px', border: '1px solid #b7eed0' }}>
                      <strong>Closed</strong>
                      <br />
                      Won Deals
                    </div>
                  </div>
                </div>
              </div>
              <div className="portfolio-body">
                <span className="sample-tag">Demo Project · Custom CRM</span>
                <h3>Lead Capture &amp; Deal Pipeline CRM</h3>
                <p>
                  Designed for travel agencies, builders, wholesalers, and service businesses to capture
                  website/WhatsApp leads, track deal stages, and never miss a follow-up.
                </p>
                <div className="service-card-actions">
                  <Link href="/live-demo" className="btn btn-dark">
                    Preview Live Demo →
                  </Link>
                  <QuoteButton
                    className="btn btn-outline"
                    subject="Custom Quote based on CRM Demo"
                    service="Custom CRM"
                  >
                    Get a Custom Quote
                  </QuoteButton>
                </div>
              </div>
            </article>

            {/* Actual Project 4 */}
            <article className="portfolio-card">
              <div className="portfolio-preview">
                <div className="portfolio-screen">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <strong style={{ fontSize: '0.86rem' }}>Vexonbit Corporate Platform — Live Site</strong>
                    <span className="status-chip chip-ok">Actual Project</span>
                  </div>
                  <div
                    style={{
                      background: 'linear-gradient(135deg,#0d1a33,#133663)',
                      color: '#fff',
                      borderRadius: '12px',
                      padding: '14px',
                      fontSize: '0.78rem'
                    }}
                  >
                    <strong style={{ color: '#5ff0ff' }}>vexonbit.in Platform</strong>
                    <p style={{ marginTop: '4px', color: '#cbd9ee' }}>
                      Next.js multi-page UI, interactive POS/ERP demos, requirement wizard &amp; local SEO.
                    </p>
                  </div>
                </div>
              </div>
              <div className="portfolio-body">
                <span className="sample-tag">Actual Project · Web Engineering</span>
                <h3>Vexonbit Multi-Page Business Platform</h3>
                <p>
                  Our own flagship website demonstrating our UI/UX craftsmanship, mobile-first responsiveness,
                  interactive software demos, and local SEO.
                </p>
                <div className="service-card-actions">
                  <Link href="/" className="btn btn-dark">
                    View Home Showcase →
                  </Link>
                  <QuoteButton
                    className="btn btn-outline"
                    subject="Custom Quote: Business Website like Vexonbit"
                    service="Website Development"
                  >
                    Get a Custom Quote
                  </QuoteButton>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section about-section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner-glow" aria-hidden="true" />
            <span className="section-tag tag-dark">Be Among Our First 5 Clients</span>
            <h2>Want your business featured here with launch partner benefits?</h2>
            <p>
              Qualified enquiries receive a Free Initial Website Design Preview or Free Software Demo — plus exclusive
              benefits for our first 5 confirmed launch clients in Tamil Nadu.
            </p>
            <div className="cta-banner-actions">
              <Link href="/offers" className="btn btn-cyan btn-hero">
                Explore Launch Offers →
              </Link>
              <QuoteButton className="btn btn-ghost-light btn-hero" subject="Launch Partner Custom Quote">
                Get a Custom Quote
              </QuoteButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
