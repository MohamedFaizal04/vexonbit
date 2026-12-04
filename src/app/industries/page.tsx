import type { Metadata } from 'next';
import { IndustriesInteractive } from '@/components/IndustriesInteractive';

export const metadata: Metadata = {
  title: 'Industries — Software Solutions for Nagercoil & Tamil Nadu Businesses | Vexonbit',
  description:
    'Tailored Billing, Inventory, CRM, ERP and Website solutions for supermarkets, retail, jewellery, bakeries, restaurants, textiles, travel, salons, construction and wholesale businesses.',
  alternates: { canonical: 'https://vexonbit.in/industries' },
  openGraph: {
    title: 'Industries — Software Solutions for Tamil Nadu Businesses | Vexonbit',
    description:
      'Tailored Billing, Inventory, CRM, ERP and Website solutions for supermarkets, retail, jewellery, restaurants, textiles, travel, salons, and wholesale.',
    url: 'https://vexonbit.in/industries'
  }
};

export default function IndustriesPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="container subpage-hero-inner">
          <span className="section-tag">10 Industries · Tailored Software Blueprints</span>
          <h1 className="subpage-title">Select your industry to explore tailored software solutions</h1>
          <p className="subpage-subtitle">
            Every local business works differently. Pick your industry below to see the exact Billing, Inventory, CRM,
            ERP, and Website modules Vexonbit builds for your sector.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '12px' }}>
        <div className="container">
          <IndustriesInteractive />
        </div>
      </section>
    </>
  );
}
