import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Vexonbit — Custom Software & Web Engineering in Nagercoil, Tamil Nadu',
  description:
    'Learn about Vexonbit, a dedicated software and web engineering company based in Nagercoil, Tamil Nadu focused on custom Billing/POS, CRM, ERP, and Website development.',
  alternates: { canonical: 'https://vexonbit.in/about' },
  openGraph: {
    title: 'About Vexonbit — Software & Web Engineering in Nagercoil',
    description:
      'Learn about Vexonbit, a dedicated software and web engineering company based in Nagercoil, Tamil Nadu.',
    url: 'https://vexonbit.in/about'
  }
};

export default function AboutPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="container subpage-hero-inner">
          <span className="section-tag">Next-Gen Software Partner · Nagercoil</span>
          <h1 className="subpage-title">Honest software engineering rooted in Nagercoil, built for Tamil Nadu</h1>
          <p className="subpage-subtitle">
            Vexonbit is a dedicated software engineering partner helping local shops, distributors, and growing
            companies modernize with practical, custom-built technology.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '12px' }}>
        <div className="container two-col-grid">
          <article className="info-panel">
            <span className="section-tag">Company Overview</span>
            <h3>Practical software without big-agency overhead</h3>
            <p>
              Founded in <strong>Nagercoil, Kanyakumari District, Tamil Nadu</strong>, Vexonbit was started with a
              simple observation: many growing local businesses either struggle with outdated billing tools, rely on
              error-prone notebooks, or get sold expensive generic software that doesn&apos;t match how their shop
              actually works.
            </p>
            <p>
              We bridge that gap by crafting clean, fast, custom Billing/POS, CRM, ERP, e-commerce, and business
              websites designed specifically around your team&apos;s daily habits.
            </p>
          </article>

          <article className="info-panel">
            <span className="section-tag">Founder Introduction</span>
            <h3>Direct, founder-led development from day one</h3>
            <p>
              When you partner with Vexonbit, you don&apos;t get handed off to layers of account managers. You work
              directly with our founder and lead software developer — from initial workflow discovery in Tamil or
              English, through UI design, coding, testing, and staff onboarding.
            </p>
            <p>
              As a focused, founder-led technology company, our reputation is built one successful rollout at a time —
              which means every single project gets our complete personal attention.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <div className="why-grid">
            <article className="why-card">
              <span className="offer-badge">Our Mission</span>
              <h3>Make tailored software accessible</h3>
              <p>
                Empower supermarkets, retailers, traders, and service businesses across Nagercoil and Tamil Nadu with
                intuitive digital tools that save time and bring clarity to daily operations.
              </p>
            </article>
            <article className="why-card">
              <span className="offer-badge">Our Vision</span>
              <h3>A trusted regional technology partner</h3>
              <p>
                Grow into South Tamil Nadu&apos;s most dependable custom software studio — known for honest
                communication, clean engineering, and long-term business relationships.
              </p>
            </article>
            <article className="why-card">
              <span className="offer-badge">Local Developer Support</span>
              <h3>On-ground in Nagercoil &amp; across TN</h3>
              <p>
                Need an in-person discussion in Nagercoil or Kanyakumari District? We can meet at your business.
                Operating elsewhere in Tamil Nadu? We provide responsive video, phone, and WhatsApp support.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Core Values</span>
            <h2 className="section-title">Principles we stand by on every project</h2>
          </div>
          <div className="why-grid">
            <article className="why-card">
              <h3>Transparency First</h3>
              <p>
                Clear project scope, honest timelines, and transparent milestone terms — never fake metrics or hidden
                charges.
              </p>
            </article>
            <article className="why-card">
              <h3>Usability for Real Staff</h3>
              <p>
                We design clean, clutter-free screens so cashiers, store managers, and business owners learn the
                software quickly.
              </p>
            </article>
            <article className="why-card">
              <h3>Built to Scale</h3>
              <p>
                Start with a single billing counter or website today and add CRM, inventory, or multi-branch ERP
                whenever you expand.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Development Process</span>
            <h2 className="section-title">Discussion → Design → Development → Testing → Launch → Support</h2>
            <p className="section-desc">
              Structured, step-by-step execution so you always know what&apos;s being built next.
            </p>
          </div>
          <div className="process-grid">
            <article className="process-step">
              <span className="process-num">01</span>
              <h3>Discussion</h3>
              <p>Understand your business workflow, staff needs, and software goals in Tamil or English.</p>
            </article>
            <article className="process-step">
              <span className="process-num">02</span>
              <h3>Design</h3>
              <p>Share clean UI previews so you can visualize and approve screens before full development.</p>
            </article>
            <article className="process-step">
              <span className="process-num">03</span>
              <h3>Development</h3>
              <p>Engineer reliable, responsive Billing, CRM, ERP, or Web modules with milestone walkthroughs.</p>
            </article>
            <article className="process-step">
              <span className="process-num">04</span>
              <h3>Testing</h3>
              <p>Thoroughly test tax calculations, workflows, mobile views, and edge cases before launch.</p>
            </article>
            <article className="process-step">
              <span className="process-num">05</span>
              <h3>Launch</h3>
              <p>Deploy cleanly to your devices or cloud domain along with basic staff training for eligible projects.</p>
            </article>
            <article className="process-step">
              <span className="process-num">06</span>
              <h3>Support</h3>
              <p>Provide post-launch basic support and direct developer contact for smooth everyday operation.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
