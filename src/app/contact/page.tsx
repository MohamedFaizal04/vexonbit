import type { Metadata } from 'next';
import { VEXONBIT_CONFIG, buildWhatsAppUrl } from '@/config/site-config';
import { ContactFormClient } from '@/components/ContactFormClient';

export const metadata: Metadata = {
  title: 'Contact & Get a Custom Quote — Vexonbit Nagercoil, Tamil Nadu',
  description:
    'Book a free business consultation or request a custom quote for Billing/POS, CRM, ERP, or Website development from Vexonbit in Nagercoil, Tamil Nadu.',
  alternates: { canonical: 'https://vexonbit.in/contact' },
  openGraph: {
    title: 'Contact & Get a Custom Quote — Vexonbit Nagercoil',
    description:
      'Book a free business consultation or request a custom quote for Billing/POS, CRM, ERP, or Website development from Vexonbit.',
    url: 'https://vexonbit.in/contact'
  }
};

export default function ContactPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="container subpage-hero-inner">
          <span className="section-tag">Nagercoil, Kanyakumari · Tamil Nadu</span>
          <h1 className="subpage-title">Book a Free Consultation or Get a Custom Quote</h1>
          <p className="subpage-subtitle">
            Reach out in Tamil or English via form, WhatsApp, or direct call. We respond promptly with practical next
            steps tailored to your business.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '12px' }}>
        <div className="container two-col-grid">
          <ContactFormClient />

          <div className="info-panel">
            <span className="section-tag">Direct Contact</span>
            <h3>Talk directly with Vexonbit Nagercoil</h3>
            <p>
              Prefer a quick phone call or WhatsApp voice note? Reach out directly using our configured contact channels
              below.
            </p>

            <div className="contact-item-list">
              <div className="contact-item-row">
                <span className="why-icon" style={{ marginBottom: 0 }} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 21C12 21 5 14.8 5 9.8C5 6.1 8.1 3 12 3C15.9 3 19 6.1 19 9.8C19 14.8 12 21 12 21Z" stroke="currentColor" strokeWidth="1.9" />
                    <circle cx="12" cy="9.8" r="2.6" stroke="currentColor" strokeWidth="1.9" />
                  </svg>
                </span>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>Base Location</strong>
                  <span style={{ fontSize: '0.86rem', color: 'var(--slate-600)' }}>{VEXONBIT_CONFIG.locationFull}</span>
                </div>
              </div>

              <div className="contact-item-row">
                <span className="why-icon" style={{ marginBottom: 0 }} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.68 14.91 16.08 14.82 16.43 14.94C17.55 15.31 18.76 15.51 20 15.51C20.55 15.51 21 15.96 21 16.51V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>Call / WhatsApp</strong>
                  <a
                    href={`tel:${VEXONBIT_CONFIG.phoneRaw}`}
                    style={{ fontSize: '0.88rem', color: 'var(--cyan-600)', fontWeight: 700 }}
                  >
                    {VEXONBIT_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="contact-item-row">
                <span className="why-icon" style={{ marginBottom: 0 }} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
                    <path d="M4 7L12 13L20 7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>Email</strong>
                  <a
                    href={`mailto:${VEXONBIT_CONFIG.email}`}
                    style={{ fontSize: '0.88rem', color: 'var(--cyan-600)', fontWeight: 700 }}
                  >
                    {VEXONBIT_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="contact-item-row">
                <span className="why-icon" style={{ marginBottom: 0 }} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.9" />
                    <path d="M12 7.5V12L15 14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>Business Hours</strong>
                  <span style={{ fontSize: '0.86rem', color: 'var(--slate-600)' }}>
                    {VEXONBIT_CONFIG.businessHours}
                  </span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '22px', flexWrap: 'wrap' }}>
              <a
                href={buildWhatsAppUrl("Hello Vexonbit, I'd like to schedule a free consultation.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                Chat on WhatsApp
              </a>
              <a href={`tel:${VEXONBIT_CONFIG.phoneRaw}`} className="btn btn-outline">
                Click to Call
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
