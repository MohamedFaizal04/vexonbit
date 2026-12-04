'use client';

import React, { useState } from 'react';
import { buildWhatsAppUrl } from '@/config/site-config';

type ContactMode = 'quote' | 'consultation';

const SERVICE_OPTIONS = [
  'Billing / POS Software',
  'Custom CRM',
  'ERP System',
  'Website Development',
  'E-Commerce Platform',
  'Business Automation & Cloud'
];

export function ContactFormClient() {
  const [mode, setMode] = useState<ContactMode>('quote');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [successUrl, setSuccessUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanCity = city.trim();
    const cleanNotes = notes.trim();

    if (cleanName.length < 2 || cleanPhone.length < 7 || cleanCity.length < 2) {
      setError('Please enter your name, valid phone/WhatsApp number, and city.');
      setSuccessUrl('');
      return;
    }

    setError('');
    const modeLabel = mode === 'consultation' ? 'Free Business Consultation' : 'Custom Quote Request';
    const msg = [
      `Hello Vexonbit (${modeLabel}):`,
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `City: ${cleanCity}`,
      `Solution: ${service}`,
      cleanNotes ? `Details: ${cleanNotes}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(msg);
    setSuccessUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    setName('');
    setPhone('');
    setCity('');
    setNotes('');
  };

  return (
    <div className="info-panel">
      <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }} role="tablist" aria-label="Enquiry type">
        <button
          type="button"
          className={`industry-pill${mode === 'quote' ? ' active' : ''}`}
          role="tab"
          aria-selected={mode === 'quote'}
          onClick={() => setMode('quote')}
        >
          Get a Custom Quote
        </button>
        <button
          type="button"
          className={`industry-pill${mode === 'consultation' ? ' active' : ''}`}
          role="tab"
          aria-selected={mode === 'consultation'}
          onClick={() => setMode('consultation')}
        >
          Free Consultation
        </button>
      </div>

      <h3>{mode === 'consultation' ? 'Book a Free Business Consultation' : 'Request a Custom Quote'}</h3>
      <p>
        {mode === 'consultation'
          ? 'Schedule a 1-on-1 discussion (in-person in Nagercoil or online across Tamil Nadu).'
          : "Tell us about your Billing/POS, CRM, ERP, or Website needs and we'll prepare a tailored proposal."}
      </p>

      <form className="demo-form" noValidate onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="cName">Full Name *</label>
          <input
            type="text"
            id="cName"
            placeholder="e.g. Rajesh Kannan"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="cPhone">Phone / WhatsApp Number *</label>
          <input
            type="tel"
            id="cPhone"
            placeholder="e.g. +91 87543 94955"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="cCity">City / District *</label>
          <input
            type="text"
            id="cCity"
            placeholder="e.g. Nagercoil, Kanyakumari"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="cService">Required Solution</label>
          <select id="cService" value={service} onChange={(e) => setService(e.target.value)}>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="cNotes">Project Details / Questions</label>
          <input
            type="text"
            id="cNotes"
            placeholder="Briefly describe your shop, number of counters, or website goals"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {error && <div className="form-error">{error}</div>}

        <button type="submit" className="btn btn-dark btn-full">
          Send Enquiry via WhatsApp →
        </button>

        {successUrl && (
          <div className="form-feedback">
            Enquiry validated! Opening WhatsApp...{' '}
            <a
              href={successUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline', color: '#065f46' }}
            >
              Click here if WhatsApp didn&apos;t open.
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
