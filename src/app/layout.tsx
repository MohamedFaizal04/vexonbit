import type { Metadata } from 'next';
import '@/styles/styles.css';
import '@/styles/pages.css';
import { SiteShell } from '@/components/SiteShell';

export const metadata: Metadata = {
  metadataBase: new URL('https://vexonbit.in'),
  title: {
    default: 'Vexonbit — Custom Billing, CRM, ERP & Website Development in Nagercoil, Tamil Nadu',
    template: '%s'
  },
  description:
    'Vexonbit is a modern software and web engineering company in Nagercoil, Tamil Nadu building custom Billing/POS, CRM, ERP, e-commerce, and business websites for local businesses.',
  keywords: [
    'software development company Nagercoil',
    'billing software Nagercoil',
    'POS software Tamil Nadu',
    'CRM ERP development Kanyakumari',
    'website development Nagercoil',
    'Vexonbit'
  ],
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }]
  },
  openGraph: {
    type: 'website',
    siteName: 'Vexonbit',
    title: 'Vexonbit — Custom Billing, CRM, ERP & Website Development in Nagercoil',
    description:
      'Custom Billing/POS, CRM, ERP, e-commerce, and business websites built for businesses in Nagercoil and across Tamil Nadu.',
    url: 'https://vexonbit.in/'
  },
  twitter: {
    card: 'summary',
    title: 'Vexonbit — Custom Billing, CRM, ERP & Website Development',
    description:
      'Custom Billing/POS, CRM, ERP, e-commerce, and business websites built for businesses in Nagercoil and across Tamil Nadu.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
