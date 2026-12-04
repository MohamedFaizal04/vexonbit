'use client';

import { useState } from 'react';
import Link from 'next/link';
import { buildWhatsAppUrl } from '@/config/site-config';
import { useQuoteModal } from '@/components/QuoteModalContext';

type IndustryKey =
  | 'supermarkets'
  | 'retail'
  | 'jewellery'
  | 'bakeries'
  | 'restaurants'
  | 'textile'
  | 'travel'
  | 'salons'
  | 'construction'
  | 'wholesale';

interface IndustryInfo {
  label: string;
  category: string;
  title: string;
  desc: string;
  modules: string[];
  features: string[];
}

const INDUSTRIES: Record<IndustryKey, IndustryInfo> = {
  supermarkets: {
    label: 'Supermarkets',
    category: 'Fast-Moving Retail',
    title: 'Supermarket Billing, Barcode & Expiry Inventory Suite',
    desc: 'Handle high-volume checkout queues smoothly with barcode scanning, multi-counter POS sync, batch/expiry tracking, and instant GST summaries.',
    modules: ['Multi-Counter POS', 'Barcode & Weighing Scale', 'Batch & Expiry Alerts', 'Supplier Purchase ERP'],
    features: [
      'High-speed barcode checkout with thermal receipt printing',
      'Automated low-stock & near-expiry product alerts',
      'Daily cashier shift reconciliation & GST reports',
      'Optional online grocery ordering website linked to store stock'
    ]
  },
  retail: {
    label: 'Retail Stores',
    category: 'Local Shops & Showrooms',
    title: 'Smart Retail POS, Inventory & Customer Loyalty Platform',
    desc: 'Built for electronics, footwear, gift shops, pharmacies, and general retail stores needing effortless billing, stock tracking, and repeat-customer CRM.',
    modules: ['GST Billing POS', 'Barcode Label Print', 'Customer Credit Ledger', 'Business Website'],
    features: [
      'Quick item search, discount rules & split UPI/card billing',
      'Real-time stock count across store shelves and backroom',
      'Customer purchase history and credit due reminders',
      'Mobile-friendly store website with WhatsApp enquiry'
    ]
  },
  jewellery: {
    label: 'Jewellery Shops',
    category: 'Gold, Silver & Diamond Retail',
    title: 'Jewellery Billing, Weight Tracking & Chit Scheme Software',
    desc: 'Manage daily gold/silver rate updates, gross/net weight calculations, making charges, hallmark HUID tags, and monthly savings schemes accurately.',
    modules: ['Weight & Rate Billing', 'HUID & Tag Inventory', 'Chit / Savings Scheme', 'Luxury Catalogue Site'],
    features: [
      'Automatic calculation for gold weight, wastage & making charges',
      'Old gold exchange and itemized GST invoice formatting',
      'Customer gold savings scheme tracking with due alerts',
      'Elegant online jewellery showcase website for local buyers'
    ]
  },
  bakeries: {
    label: 'Bakeries',
    category: 'Bakeries & Sweet Stalls',
    title: 'Bakery Counter POS, Custom Cake Orders & Shelf-Life Tracking',
    desc: 'Speed up counter billing during peak evenings while tracking custom cake bookings, ingredient batches, and fresh daily stock cleanly.',
    modules: ['Touch Counter POS', 'Custom Cake Bookings', 'Ingredient Stock Control', 'Online Order Page'],
    features: [
      'Fast touch-friendly billing with instant thermal KOT/receipts',
      'Custom cake order calendar with delivery time & advance paid',
      'Raw material usage tracking for flour, cream & packaging',
      'WhatsApp-enabled cake & snacks pre-order website'
    ]
  },
  restaurants: {
    label: 'Restaurants',
    category: 'Dining, Cafes & Cloud Kitchens',
    title: 'Restaurant POS, Table Management & KOT Sync System',
    desc: 'Coordinate dine-in tables, takeaway counters, and kitchen order tickets (KOT) seamlessly with recipe-level stock control and daily profit views.',
    modules: ['Table & Dine-In POS', 'Kitchen Order Tickets (KOT)', 'Menu QR Website', 'Daily Expense Tracker'],
    features: [
      'Instant KOT routing to kitchen stations with order status',
      'Split billing, parcel charges & GST-compliant restaurant receipts',
      'QR digital menu website for contactless ordering & enquiries',
      'Daily sales, ingredient purchase, and staff shift summaries'
    ]
  },
  textile: {
    label: 'Textile Shops',
    category: 'Garments, Sarees & Boutiques',
    title: 'Textile & Apparel Variant Inventory, Barcode & Billing Software',
    desc: 'Organize thousands of designs by size, color, fabric, and brand with custom barcode tag printing, exchange handling, and festive offer billing.',
    modules: ['Size/Color SKU Matrix', 'Barcode Tag Printing', 'Exchange & Credit Notes', 'Online Lookbook Store'],
    features: [
      'Track sarees, readymades & fabrics by design, size & color',
      'Print custom garment barcode stickers directly from software',
      'Smooth exchange bills, combo discounts & festival sales reports',
      'E-commerce or WhatsApp catalogue website for boutique collections'
    ]
  },
  travel: {
    label: 'Travel Agencies',
    category: 'Tours, Cab Operators & Agencies',
    title: 'Travel Agency Booking CRM, Itinerary Builder & Website',
    desc: 'Capture tour and cab enquiries online, send branded itineraries & quotes, track driver/vehicle schedules, and manage customer payments in one place.',
    modules: ['Tour & Cab Booking CRM', 'Quotation & Invoice PDF', 'Fleet & Driver Schedule', 'SEO Travel Website'],
    features: [
      'Lead management for Kanyakumari, Rameshwaram & TN tour packages',
      'Instant PDF itineraries, booking vouchers & balance reminders',
      'Vehicle assignment, driver batta & trip expense logs',
      'High-ranking travel website with package enquiry forms'
    ]
  },
  salons: {
    label: 'Salons',
    category: 'Salons, Spas & Grooming Studios',
    title: 'Salon Appointment Booking, Billing & Client CRM Software',
    desc: 'Eliminate register confusion with digital appointment calendars, stylist commission tracking, service package billing, and automated client reminders.',
    modules: ['Appointment Calendar', 'Service & Package POS', 'Stylist Commission', 'Online Booking Website'],
    features: [
      'Easy slot scheduling with WhatsApp appointment confirmations',
      'Track memberships, bridal packages & retail product sales',
      'Staff attendance & service-wise commission calculation',
      'Modern salon portfolio & direct booking website'
    ]
  },
  construction: {
    label: 'Construction Companies',
    category: 'Builders, Contractors & Materials',
    title: 'Construction Project ERP, Site Material & Labour Tracking',
    desc: 'Keep tight control over multi-site budgets, material procurement, contractor bills, labour attendance, and client stage-wise payment milestones.',
    modules: ['Site Material ERP', 'Labour & Contractor Logs', 'Stage Billing & Quotes', 'Builder Portfolio Site'],
    features: [
      'Track cement, steel, sand & vendor deliveries per project site',
      'Monitor labour attendance, advances & subcontractor payouts',
      'Generate professional estimates and milestone client invoices',
      'Trust-building builder website showcasing completed & ongoing work'
    ]
  },
  wholesale: {
    label: 'Wholesale Businesses',
    category: 'Distributors & Bulk Traders',
    title: 'Wholesale ERP, Party-Wise Pricing & Credit Ledger System',
    desc: 'Manage bulk orders, custom dealer price lists, godown transfers, GST e-invoicing readiness, and pending party receivables effortlessly.',
    modules: ['Dealer Price Lists', 'Godown Inventory ERP', 'Credit & Due Alerts', 'B2B Enquiry Portal'],
    features: [
      'Assign custom wholesale rates per distributor or retailer group',
      'Track party-wise outstanding credit with payment reminders',
      'Multi-godown stock transfers, dispatch slips & GST summaries',
      'B2B product catalogue website for Tamil Nadu trade buyers'
    ]
  }
};

const INDUSTRY_KEYS = Object.keys(INDUSTRIES) as IndustryKey[];

export function IndustriesInteractive() {
  const [selected, setSelected] = useState<IndustryKey>('supermarkets');
  const { openQuoteModal } = useQuoteModal();
  const data = INDUSTRIES[selected];

  return (
    <>
      <div className="industry-pills" role="tablist" aria-label="Select industry">
        {INDUSTRY_KEYS.map((key) => {
          const active = selected === key;
          return (
            <button
              key={key}
              type="button"
              className={`industry-pill${active ? ' active' : ''}`}
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(key)}
            >
              {INDUSTRIES[key].label}
            </button>
          );
        })}
      </div>

      <div className="industry-showcase">
        <div>
          <span className="offer-badge">{data.category}</span>
          <h2
            style={{
              fontSize: 'clamp(1.5rem, 2.8vw, 2.15rem)',
              fontWeight: 800,
              color: 'var(--navy-950)',
              marginBottom: '12px',
              letterSpacing: '-0.03em'
            }}
          >
            {data.title}
          </h2>
          <p style={{ color: '#2b3d59', fontSize: '0.98rem', marginBottom: '16px' }}>{data.desc}</p>
          <div className="industry-tags-row">
            {data.modules.map((mod) => (
              <span key={mod} className="industry-mod-tag">
                {mod}
              </span>
            ))}
          </div>
          <div className="service-card-actions">
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => openQuoteModal({ subject: `Custom Quote: ${data.label} Software` })}
            >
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
            </button>
            <Link href="/build-software" className="btn btn-outline">
              Customize Your Modules
            </Link>
          </div>
        </div>

        <div className="industry-detail-box">
          <h3 style={{ fontSize: '1.08rem', fontWeight: 800, marginBottom: '14px', color: 'var(--navy-900)' }}>
            Recommended Solutions Included
          </h3>
          <ul className="feature-list" style={{ marginBottom: '20px' }}>
            {data.features.map((feat) => (
              <li key={feat}>{feat}</li>
            ))}
          </ul>
          <a
            href={buildWhatsAppUrl(
              `Hello Vexonbit, I need a custom software/website quote for my ${data.label} business.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-cyan btn-full"
          >
            Discuss This Solution on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
