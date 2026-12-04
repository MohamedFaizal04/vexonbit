import type { Metadata } from 'next';
import { BuildSoftwareWizard } from '@/components/BuildSoftwareWizard';

export const metadata: Metadata = {
  title: 'Build Your Own Software — Custom Requirement Builder | Vexonbit Nagercoil',
  description:
    'Configure your custom Billing, Inventory, GST Invoicing, Barcode, CRM, ERP, or Website requirements step by step and send directly on WhatsApp.',
  alternates: { canonical: 'https://vexonbit.in/build-software' },
  openGraph: {
    title: 'Build Your Own Software — Vexonbit Requirement Builder',
    description:
      'Configure your custom Billing, Inventory, GST Invoicing, CRM, ERP, or Website requirements step by step.',
    url: 'https://vexonbit.in/build-software'
  }
};

export default function BuildSoftwarePage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="container subpage-hero-inner">
          <span className="section-tag">Custom Requirement Builder</span>
          <h1 className="subpage-title">Build Your Own Software</h1>
          <p className="subpage-subtitle">
            Select your business type, required software, and features in 4 quick steps — we&apos;ll send your custom
            requirement summary straight to WhatsApp for a tailored quote.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '8px' }}>
        <div className="container">
          <BuildSoftwareWizard />
        </div>
      </section>
    </>
  );
}
