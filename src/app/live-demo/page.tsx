import type { Metadata } from 'next';
import { QuoteButton } from '@/components/QuoteModalContext';
import { LiveDemoWorkspace } from '@/components/LiveDemoWorkspace';

export const metadata: Metadata = {
  title: 'Live Demo — Interactive Billing, Inventory, CRM & ERP Previews | Vexonbit',
  description:
    "Try interactive sample previews of Vexonbit's Billing/POS, Inventory, CRM, and ERP software built for Nagercoil and Tamil Nadu businesses.",
  alternates: { canonical: 'https://vexonbit.in/live-demo' },
  openGraph: {
    title: 'Live Demo — Interactive Billing, Inventory, CRM & ERP Previews | Vexonbit',
    description: "Try interactive sample previews of Vexonbit's Billing/POS, Inventory, CRM, and ERP software.",
    url: 'https://vexonbit.in/live-demo'
  }
};

export default function LiveDemoPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="container subpage-hero-inner">
          <span className="section-tag">Interactive Software Previews</span>
          <h1 className="subpage-title">Experience our Billing, Inventory, CRM &amp; ERP demos live</h1>
          <p className="subpage-subtitle">
            Test working interactive previews right inside your browser, or request a free guided walkthrough tailored
            to your business in Nagercoil &amp; Tamil Nadu.
          </p>
          <div style={{ marginBottom: '20px' }}>
            <span className="sample-banner">
              Note: All products, figures, and customer entries below are illustrative Sample Data for demo purposes.
            </span>
          </div>
          <div className="subpage-actions">
            <a href="#demoSandbox" className="btn btn-dark btn-hero">
              Try Demo Below
            </a>
            <QuoteButton className="btn btn-outline btn-hero" subject="Request Free Guided Software Demo">
              Request Guided Demo
            </QuoteButton>
          </div>
        </div>
      </section>

      <section className="section" id="demoSandbox" style={{ paddingTop: '12px' }}>
        <div className="container">
          <LiveDemoWorkspace />
        </div>
      </section>
    </>
  );
}
