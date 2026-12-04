export interface LaunchOffer {
  id: string;
  badge: string;
  title: string;
  description: string;
  condition: string;
  enabled: boolean;
}

export const VEXONBIT_CONFIG = {
  brandName: 'vexonbit',
  legalName: 'Vexonbit Technologies',
  websiteUrl: 'https://vexonbit.in',
  founderName: 'Founder & Lead Developer',
  city: 'Nagercoil',
  district: 'Kanyakumari District',
  state: 'Tamil Nadu',
  country: 'India',
  locationShort: 'Nagercoil, Tamil Nadu',
  locationFull: 'Nagercoil, Kanyakumari District, Tamil Nadu, India',
  serviceArea: 'Nagercoil, Kanyakumari, Tirunelveli, Tuticorin, Madurai & across Tamil Nadu',
  phoneDisplay: '+91 87543 94955',
  phoneRaw: '+918754394955',
  whatsappNumber: '918754394955',
  email: 'vexonbit@gmail.com',
  emailDelivery: {
    emailjsServiceId: '',
    emailjsTemplateId: '',
    emailjsPublicKey: '',
    web3formsAccessKey: '71e2bcac-05da-4426-a962-2ab5b77ef38f',
    formSubmitAjaxUrl: 'https://formsubmit.co/ajax/vexonbit@gmail.com'
  },
  businessHours: 'Mon – Sat · 9:30 AM – 7:00 PM IST',
  offers: [
    {
      id: 'free-consultation',
      badge: 'No Obligation',
      title: 'Free Business Consultation',
      description:
        'A 1-on-1 discussion with our developer to understand your current workflow, bottlenecks, and the right software roadmap.',
      condition: 'Available for local businesses in Nagercoil & Tamil Nadu. One session per business.',
      enabled: true
    },
    {
      id: 'free-demo',
      badge: 'Interactive Walkthrough',
      title: 'Free Software Demo',
      description:
        'Live guided walkthrough of sample Billing/POS, Inventory, CRM, and ERP modules tailored to your industry.',
      condition: 'Scheduled by appointment (online or in-person within Nagercoil limits).',
      enabled: true
    },
    {
      id: 'free-web-preview',
      badge: 'Qualified Enquiries',
      title: 'Free Initial Website Design Preview',
      description:
        'Receive a custom homepage concept preview tailored to your brand before committing to full development.',
      condition:
        'Applicable for qualified business website or e-commerce enquiries with confirmed project requirements.',
      enabled: true
    },
    {
      id: 'free-training',
      badge: 'Eligible Projects',
      title: 'Free Basic Staff Training',
      description:
        'Hands-on onboarding session so your billing operators, store staff, or managers can use the software confidently from day one.',
      condition: 'Included for eligible custom Billing, CRM, or ERP implementations upon project handover.',
      enabled: true
    },
    {
      id: 'support-30-days',
      badge: 'Eligible Projects',
      title: '30-Day Basic Support',
      description:
        'Post-launch bug fixes, minor workflow adjustments, and usage assistance for the first 30 days after deployment.',
      condition:
        'Covers basic functional support and bug fixes for eligible delivered projects; new feature requests quoted separately.',
      enabled: true
    },
    {
      id: 'first-5-clients',
      badge: 'Limited Launch Benefit',
      title: 'Exclusive Launch Benefits for First 5 Clients',
      description:
        'Priority founder-led development attention, extended onboarding support, and preferred engagement terms for our first 5 launch partners.',
      condition: 'Strictly limited to the first 5 confirmed project engagements. Subject to scope mutual agreement.',
      enabled: true
    }
  ] as LaunchOffer[]
};

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message || 'Hello Vexonbit, I would like to enquire about custom software or website solutions.'
  );
  return `https://wa.me/${VEXONBIT_CONFIG.whatsappNumber}?text=${text}`;
}
