import type { Metadata } from 'next';
import { OffersGrid } from '@/components/OffersGrid';

export const metadata: Metadata = {
  title: 'Launch Offers — Exclusive Benefits for Local Businesses | Vexonbit Nagercoil',
  description:
    "Explore Vexonbit's 6 transparent launch offers including Free Consultation, Free Software Demo, Free Website Design Preview, Free Staff Training, 30-Day Support and First 5 Clients benefits.",
  alternates: { canonical: 'https://vexonbit.in/offers' },
  openGraph: {
    title: 'Launch Offers — Exclusive Benefits for Local Businesses | Vexonbit',
    description:
      "Explore Vexonbit's transparent launch offers including Free Consultation, Free Software Demo, and Free Website Design Preview.",
    url: 'https://vexonbit.in/offers'
  }
};

export default function OffersPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="container subpage-hero-inner">
          <span className="section-tag">Launch Offers · Nagercoil &amp; Tamil Nadu</span>
          <h1 className="subpage-title">Transparent launch offers built to help you start risk-free</h1>
          <p className="subpage-subtitle">
            Claim any eligible launch offer below. Clear eligibility terms, direct consultation with our developer, and
            zero hidden commitments.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '12px' }}>
        <div className="container">
          <OffersGrid />

          <div className="info-panel" style={{ marginTop: '32px' }}>
            <h3>Offer Eligibility &amp; Terms</h3>
            <p>
              All launch offers are configurable and subject to project qualification and scope discussion during our
              initial consultation. Free Initial Website Design Preview applies to confirmed website/e-commerce
              enquiries; Free Basic Staff Training and 30-Day Basic Support apply to eligible delivered projects.
              Exclusive Launch Benefits are reserved for our first 5 confirmed partner projects.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
