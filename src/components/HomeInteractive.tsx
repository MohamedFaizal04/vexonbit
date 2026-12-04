'use client';

import React, { useEffect, useState } from 'react';
import { VEXONBIT_CONFIG, buildWhatsAppUrl } from '@/config/site-config';
import { useQuoteModal } from '@/components/QuoteModalContext';

type MetricTab = 'crm' | 'erp' | 'web';

const SALES_DATA: Record<
  MetricTab,
  { amount: string; delta: string; line: string; area: string }
> = {
  crm: {
    amount: '2.4K Leads',
    delta: '+34%',
    line: 'M2 58 C24 44, 46 34, 68 38 C90 42, 108 46, 130 34 C152 22, 166 28, 186 30 C206 32, 224 22, 258 10',
    area: 'M2 58 C24 44, 46 34, 68 38 C90 42, 108 46, 130 34 C152 22, 166 28, 186 30 C206 32, 224 22, 258 10 L258 64 L2 64 Z'
  },
  erp: {
    amount: '99.4% Sync',
    delta: '+28%',
    line: 'M2 54 C28 50, 50 40, 76 34 C102 28, 120 38, 144 26 C168 14, 192 22, 214 16 C234 11, 246 8, 258 6',
    area: 'M2 54 C28 50, 50 40, 76 34 C102 28, 120 38, 144 26 C168 14, 192 22, 214 16 C234 11, 246 8, 258 6 L258 64 L2 64 Z'
  },
  web: {
    amount: '180K Visits',
    delta: '+46%',
    line: 'M2 60 C30 56, 56 46, 84 42 C112 38, 134 28, 162 22 C190 16, 214 14, 258 4',
    area: 'M2 60 C30 56, 56 46, 84 42 C112 38, 134 28, 162 22 C190 16, 214 14, 258 4 L258 64 L2 64 Z'
  }
};

export function HeroShowcase() {
  const [period, setPeriod] = useState<MetricTab>('crm');
  const [barWidth, setBarWidth] = useState('0%');
  const current = SALES_DATA[period];

  useEffect(() => {
    const timer = window.setTimeout(() => setBarWidth('94%'), 180);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="hero-showcase">
      {/* Left Floating Card: Unified Growth Overview (CRM | ERP | Web) */}
      <article className="floating-card sales-card" aria-label="Unified growth overview across CRM, ERP, and Web">
        <div className="card-header">
          <span className="card-icon-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4.5 17.5H19.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
              <path
                d="M6 14L10 10L13.2 12.6L18 7"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M15 7H18V10" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h2 className="card-title">Growth Overview</h2>
        </div>

        <div className="sales-tabs" role="tablist" aria-label="Service metrics">
          {(['crm', 'erp', 'web'] as MetricTab[]).map((key) => (
            <button
              key={key}
              type="button"
              className={`sales-tab${period === key ? ' active' : ''}`}
              role="tab"
              aria-selected={period === key}
              onClick={() => setPeriod(key)}
            >
              {key === 'web' ? 'Web' : key.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="sales-metric-row">
          <span className="sales-amount" id="salesAmount">
            {current.amount}
          </span>
          <span className="sales-growth" id="salesGrowth">
            <svg viewBox="0 0 12 10" fill="none" aria-hidden="true">
              <path d="M6 1L11 9H1L6 1Z" fill="currentColor" />
            </svg>
            <span id="salesDelta">{current.delta}</span>
          </span>
        </div>

        <div className="sales-chart-wrap">
          <svg className="sales-sparkline" viewBox="0 0 260 64" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="sparkArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#19d4f5" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#19d4f5" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="sparkStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#10c5e8" />
                <stop offset="50%" stopColor="#1ce0ff" />
                <stop offset="100%" stopColor="#0ec2e6" />
              </linearGradient>
            </defs>
            <path id="sparkAreaPath" d={current.area} fill="url(#sparkArea)" />
            <path id="sparkLinePath" d={current.line} stroke="url(#sparkStroke)" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </div>
      </article>

      {/* Center iPhone Mockup */}
      <div className="phone-frame" aria-label="vexonbit mobile app preview">
        <div className="phone-bezel">
          <div className="phone-screen">
            <div className="phone-statusbar">
              <span className="phone-time">9:41</span>
              <div className="dynamic-island" aria-hidden="true">
                <span className="island-lens" />
              </div>
              <div className="phone-indicators" aria-hidden="true">
                <svg className="status-icon" viewBox="0 0 18 12" fill="currentColor">
                  <rect x="0.5" y="7.5" width="2.8" height="4" rx="0.8" />
                  <rect x="5" y="5.5" width="2.8" height="6" rx="0.8" />
                  <rect x="9.5" y="3" width="2.8" height="8.5" rx="0.8" />
                  <rect x="14" y="0.5" width="2.8" height="11" rx="0.8" />
                </svg>
                <svg className="status-icon" viewBox="0 0 16 12" fill="none">
                  <path d="M1.5 4.2C5.2 1.1 10.8 1.1 14.5 4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M4 7C6.3 5 9.7 5 12 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="8" cy="10" r="1.3" fill="currentColor" />
                </svg>
                <svg className="status-icon battery-icon" viewBox="0 0 25 12" fill="none">
                  <rect x="0.8" y="1" width="20.4" height="10" rx="2.8" stroke="currentColor" strokeWidth="1.3" />
                  <rect x="2.6" y="2.8" width="16.8" height="6.4" rx="1.4" fill="currentColor" />
                  <path d="M23 4.2V7.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            <div className="phone-app-stage">
              <div className="app-halo-ring">
                <div className="app-icon-tile">
                  <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <defs>
                      <linearGradient id="appVxSilver" x1="16" y1="16" x2="64" y2="66" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="55%" stopColor="#b9c9de" />
                        <stop offset="100%" stopColor="#5d728f" />
                      </linearGradient>
                      <linearGradient id="appVxCyan" x1="14" y1="62" x2="66" y2="16" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#05b8e3" />
                        <stop offset="55%" stopColor="#1ae1ff" />
                        <stop offset="100%" stopColor="#7ef6ff" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M20 19 C32 30, 46 44, 62 61 C55 63, 49 62, 43 56 C32 45, 23 32, 17 21 Z"
                      fill="url(#appVxSilver)"
                    />
                    <path
                      d="M58 17 C47 22, 35 33, 22 47 C17 53, 18 59, 25 59 C31 59, 37 54, 44 48 C37 58, 27 66, 17 64 C9 62, 10 51, 18 42 C30 29, 44 18, 60 15 C65 14, 66 20, 60 26 C54 32, 46 39, 39 45 C47 36, 55 25, 58 17 Z"
                      fill="url(#appVxCyan)"
                    />
                  </svg>
                </div>

                <div className="phone-cursor-tag" aria-hidden="true">
                  <svg className="phone-cursor-arrow" viewBox="0 0 14 14" fill="none">
                    <path d="M1.5 1.5L12.5 5.4L7.5 7.5L5.4 12.5L1.5 1.5Z" fill="#0cbfe8" />
                  </svg>
                  <span className="phone-cursor-pill">vexonbit</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Floating Card: Automation & Delivery */}
      <article className="floating-card inventory-card" aria-label="Unified automation rate across CRM, ERP, and Web">
        <div className="card-header">
          <span className="card-icon-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 5L4.5 9L12 13L19.5 9L12 5Z" stroke="#ffffff" strokeWidth="1.9" strokeLinejoin="round" />
              <path
                d="M4.5 13L12 17L19.5 13"
                stroke="#ffffff"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4.5 16.8L12 20.5L19.5 16.8"
                stroke="#ffffff"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.85"
              />
            </svg>
          </span>
          <h2 className="card-title">Automation</h2>
        </div>

        <div className="inventory-row">
          <span className="inventory-label">CRM · ERP · Web</span>
          <span className="inventory-percent" id="inventoryPercent">
            Sample UI
          </span>
        </div>

        <div
          className="progress-track progress-track-lg"
          role="progressbar"
          aria-valuenow={94}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Sample workflow automation preview"
        >
          <div className="progress-fill progress-fill-labeled" id="inventoryBar" style={{ width: barWidth }}>
            <span className="progress-bar-text">Sample</span>
          </div>
        </div>
      </article>
    </div>
  );
}

const APP_TAB_DATA: Record<
  MetricTab,
  {
    kpi1Label: string;
    kpi1Val: string;
    kpi2Label: string;
    kpi2Val: string;
    rows: Array<{ title: string; sub: string; val: string; tone: string }>;
  }
> = {
  crm: {
    kpi1Label: 'Leads',
    kpi1Val: '1,280',
    kpi2Label: 'Closed',
    kpi2Val: '342',
    rows: [
      { title: 'Enterprise Inquiry', sub: 'Web Form · Just now', val: 'Qualified', tone: 'is-positive' },
      { title: 'Proposal Opened', sub: 'Sales Pipeline · 8m ago', val: '+₹1,20,000', tone: 'is-positive' },
      { title: 'WhatsApp Follow-up', sub: 'Automation · 24m ago', val: 'Sent', tone: 'is-cyan' },
      { title: 'Retainer Closed', sub: 'CRM · 1h ago', val: '+₹85,000', tone: 'is-positive' }
    ]
  },
  erp: {
    kpi1Label: 'Orders',
    kpi1Val: '₹4,80,000',
    kpi2Label: 'Pending',
    kpi2Val: '₹42,500',
    rows: [
      { title: 'ERP Invoice Sync', sub: 'Billing · Just now', val: '+₹48,500', tone: 'is-positive' },
      { title: 'Vendor Settlement', sub: 'Accounts · 14m ago', val: '-₹18,200', tone: 'is-negative' },
      { title: 'Warehouse Restock', sub: 'Inventory · 1h ago', val: '+140 SKUs', tone: 'is-positive' },
      { title: 'GST Return Export', sub: 'Finance · 2h ago', val: 'Synced', tone: 'is-cyan' }
    ]
  },
  web: {
    kpi1Label: 'Traffic',
    kpi1Val: '84.2K',
    kpi2Label: 'Leads',
    kpi2Val: '2,190',
    rows: [
      { title: 'Storefront Order', sub: 'Web App · Just now', val: '+₹14,900', tone: 'is-positive' },
      { title: 'Demo Form Lead', sub: 'Landing Page · 5m ago', val: '→ CRM', tone: 'is-cyan' },
      { title: 'Core Web Vitals', sub: 'Cloud CDN · 30m ago', val: '99/100', tone: 'is-positive' },
      { title: 'SSL & Edge Cache', sub: 'Hosting · 1h ago', val: 'Active', tone: 'is-positive' }
    ]
  }
};

export function TiltedPhoneShowcase() {
  const [activeTab, setActiveTab] = useState<MetricTab>('erp');
  const { openQuoteModal } = useQuoteModal();
  const data = APP_TAB_DATA[activeTab];

  return (
    <section className="phone-showcase-section" aria-label="vexonbit mobile dashboard preview">
      <div className="container phone-showcase-stage">
        <div className="tilt-phone-scene">
          <div className="tilt-phone-body">
            <div className="tilt-phone-bezel">
              <div className="tilt-phone-screen">
                <div className="tilt-screen-glow" aria-hidden="true" />

                <div className="tilt-statusbar">
                  <span className="phone-time">9:41</span>
                  <div className="dynamic-island" aria-hidden="true">
                    <span className="island-lens" />
                  </div>
                  <div className="phone-indicators" aria-hidden="true">
                    <svg className="status-icon" viewBox="0 0 18 12" fill="currentColor">
                      <rect x="0.5" y="7.5" width="2.8" height="4" rx="0.8" />
                      <rect x="5" y="5.5" width="2.8" height="6" rx="0.8" />
                      <rect x="9.5" y="3" width="2.8" height="8.5" rx="0.8" />
                      <rect x="14" y="0.5" width="2.8" height="11" rx="0.8" />
                    </svg>
                    <svg className="status-icon" viewBox="0 0 16 12" fill="none">
                      <path d="M1.5 4.2C5.2 1.1 10.8 1.1 14.5 4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      <path d="M4 7C6.3 5 9.7 5 12 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      <circle cx="8" cy="10" r="1.3" fill="currentColor" />
                    </svg>
                    <svg className="status-icon battery-icon" viewBox="0 0 25 12" fill="none">
                      <rect x="0.8" y="1" width="20.4" height="10" rx="2.8" stroke="currentColor" strokeWidth="1.3" />
                      <rect x="2.6" y="2.8" width="16.8" height="6.4" rx="1.4" fill="currentColor" />
                      <path d="M23 4.2V7.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>

                <div className="tilt-app-sheet">
                  <div className="tilt-tabs" role="tablist" aria-label="Mobile app view">
                    {(['crm', 'erp', 'web'] as MetricTab[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        className={`tilt-tab${activeTab === key ? ' active' : ''}`}
                        role="tab"
                        aria-selected={activeTab === key}
                        onClick={() => setActiveTab(key)}
                      >
                        {key === 'web' ? 'Web' : key.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  <div className="tilt-kpi-grid">
                    <div className="tilt-kpi-card">
                      <div className="tilt-kpi-head">
                        <span className="tilt-kpi-icon" aria-hidden="true">
                          <svg viewBox="0 0 16 16" fill="none">
                            <circle cx="8" cy="8" r="5" stroke="#ffffff" strokeWidth="1.6" />
                            <path d="M8 5.5V8.5L10 9.8" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                          </svg>
                        </span>
                        <span className="tilt-kpi-label">{data.kpi1Label}</span>
                      </div>
                      <strong className="tilt-kpi-val">{data.kpi1Val}</strong>
                    </div>

                    <div className="tilt-kpi-card">
                      <div className="tilt-kpi-head">
                        <span className="tilt-kpi-icon" aria-hidden="true">
                          <svg viewBox="0 0 16 16" fill="none">
                            <path
                              d="M4.5 10.5L7.2 7.5L9.5 9.2L12 5.8"
                              stroke="#ffffff"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span className="tilt-kpi-label">{data.kpi2Label}</span>
                      </div>
                      <strong className="tilt-kpi-val">{data.kpi2Val}</strong>
                    </div>
                  </div>

                  <div className="tilt-feed-head">
                    <h4>Activity</h4>
                    <button
                      type="button"
                      className="tilt-view-all"
                      onClick={() => openQuoteModal({ subject: 'Get a Custom Quote' })}
                    >
                      View All
                    </button>
                  </div>

                  <div className="tilt-feed-list">
                    {data.rows.map((r) => (
                      <div key={r.title} className="tilt-feed-row">
                        <span className="tilt-row-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none">
                            <path d="M7 9.5L12 5.5L17 9.5L12 13.5L7 9.5Z" fill="#09b7e2" />
                            <path d="M7 14.5L12 10.5L17 14.5L12 18.5L7 14.5Z" fill="#1d4ed8" opacity="0.88" />
                          </svg>
                        </span>
                        <div className="tilt-row-info">
                          <strong>{r.title}</strong>
                          <span>{r.sub}</span>
                        </div>
                        <span className={`tilt-row-val ${r.tone}`}>{r.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeGetInTouchForm() {
  const [honey, setHoney] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [msg, setMsg] = useState('');
  const [sending, setSending] = useState(false);
  const [errorState, setErrorState] = useState<{
    message: string;
    mailtoUrl?: string;
    waUrl?: string;
  } | null>(null);
  const [successState, setSuccessState] = useState<{
    name: string;
    email: string;
    waUrl: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honey.trim()) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanMsg = msg.trim();

    if (cleanName.length < 2) {
      setErrorState({ message: 'Please enter your full name.' });
      setSuccessState(null);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorState({ message: 'Please enter a valid email address.' });
      setSuccessState(null);
      return;
    }

    setErrorState(null);
    setSuccessState(null);
    setSending(true);

    const delivery = VEXONBIT_CONFIG.emailDelivery;
    const targetEmail = VEXONBIT_CONFIG.email;
    const ejsService = delivery.emailjsServiceId.trim();
    const ejsTemplate = delivery.emailjsTemplateId.trim();
    const ejsKey = delivery.emailjsPublicKey.trim();
    const web3Key = delivery.web3formsAccessKey.trim();

    const waFallbackText = [
      'Hello Vexonbit (Website Enquiry):',
      `Full Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      cleanPhone ? `Phone: ${cleanPhone}` : '',
      cleanMsg ? `Message: ${cleanMsg}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    const waFallbackUrl = buildWhatsAppUrl(waFallbackText);

    try {
      let ok = false;

      if (ejsService && ejsTemplate && ejsKey) {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: ejsService,
            template_id: ejsTemplate,
            user_id: ejsKey,
            template_params: {
              from_name: cleanName,
              from_email: cleanEmail,
              reply_to: cleanEmail,
              phone: cleanPhone || 'Not provided',
              message: cleanMsg || 'General business enquiry from Vexonbit homepage',
              to_email: targetEmail
            }
          })
        });
        ok = res.ok;
      } else if (web3Key) {
        const formData = new FormData();
        formData.append('access_key', web3Key);
        formData.append('subject', `New Vexonbit Website Enquiry from ${cleanName}`);
        formData.append('from_name', 'Vexonbit Website');
        formData.append('replyto', cleanEmail);
        formData.append('name', cleanName);
        formData.append('email', cleanEmail);
        formData.append('phone', cleanPhone || 'Not provided');
        formData.append('message', cleanMsg || 'General business enquiry from Vexonbit homepage');
        formData.append('botcheck', '');

        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Web3Forms rejected the request');
        }
        ok = true;
      } else {
        const endpoint = delivery.formSubmitAjaxUrl || `https://formsubmit.co/ajax/${targetEmail}`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            _subject: `New Vexonbit Website Enquiry from ${cleanName}`,
            _replyto: cleanEmail,
            _template: 'table',
            _captcha: 'false',
            'Full Name': cleanName,
            Email: cleanEmail,
            Phone: cleanPhone || 'Not provided',
            Message: cleanMsg || 'General business enquiry from Vexonbit homepage',
            Source: 'Vexonbit Homepage — Get in Touch'
          })
        });
        const data = await res.json();
        ok = Boolean(res.ok && (data.success === 'true' || data.success === true));
      }

      if (ok) {
        setSuccessState({ name: cleanName, email: cleanEmail, waUrl: waFallbackUrl });
        setName('');
        setEmail('');
        setPhone('');
        setMsg('');
      } else {
        throw new Error('Delivery response indicated failure');
      }
    } catch (err) {
      const mailtoSubject = encodeURIComponent(`New Vexonbit Enquiry from ${cleanName}`);
      const mailtoBody = encodeURIComponent(
        `Full Name: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${cleanPhone || 'Not provided'}\n\nMessage:\n${cleanMsg || 'Please contact me.'}`
      );
      const reason = err instanceof Error && err.message ? ` (${err.message})` : '';
      setErrorState({
        message: `Could not send automatically${reason}.`,
        mailtoUrl: `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`,
        waUrl: waFallbackUrl
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <form id="homeContactForm" className="git-form" noValidate onSubmit={handleSubmit}>
      <input
        type="text"
        id="hcHoney"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        style={{ display: 'none' }}
        aria-hidden="true"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
      />

      <div className="git-field">
        <label htmlFor="hcName">Full Name*</label>
        <input
          type="text"
          id="hcName"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="git-row-2">
        <div className="git-field">
          <label htmlFor="hcEmail">Email*</label>
          <input
            type="email"
            id="hcEmail"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="git-field">
          <label htmlFor="hcPhone">Phone</label>
          <input
            type="tel"
            id="hcPhone"
            name="phone"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>

      <div className="git-field">
        <label htmlFor="hcMsg">Message</label>
        <textarea id="hcMsg" name="message" rows={2} value={msg} onChange={(e) => setMsg(e.target.value)} />
      </div>

      {errorState && (
        <div id="hcError" className="git-error">
          {errorState.message}
          {errorState.mailtoUrl && errorState.waUrl && (
            <>
              {' '}
              Send instantly via{' '}
              <a href={errorState.mailtoUrl} style={{ color: '#5ff0ff', textDecoration: 'underline' }}>
                Email App
              </a>{' '}
              or{' '}
              <a
                href={errorState.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#2ee66b', textDecoration: 'underline' }}
              >
                WhatsApp
              </a>
              .
            </>
          )}
        </div>
      )}

      <button type="submit" className="git-send-btn" disabled={sending}>
        {sending ? 'SENDING...' : 'SEND'}
      </button>

      {successState && (
        <div id="hcSuccess" className="git-success">
          Message sent successfully! Thank you, {successState.name} — our team will reply to{' '}
          <strong>{successState.email}</strong> shortly. Need an instant reply?{' '}
          <a href={successState.waUrl} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
          .
        </div>
      )}
    </form>
  );
}
