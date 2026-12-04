'use client';

import { useState } from 'react';
import { buildWhatsAppUrl } from '@/config/site-config';

const BUSINESS_TYPES = [
  'Supermarket',
  'Retail Store',
  'Jewellery Shop',
  'Bakery',
  'Restaurant / Cafe',
  'Textile Shop',
  'Travel Agency',
  'Salon / Spa',
  'Construction Company',
  'Wholesale Business',
  'Service / Other Business'
];

const SOFTWARE_OPTIONS = [
  'Billing / POS Software',
  'Custom CRM',
  'ERP System',
  'Business Website',
  'E-Commerce Platform',
  'Business Automation',
  'Cloud Integrations'
];

const FEATURE_OPTIONS = [
  { value: 'Billing', label: 'Billing' },
  { value: 'Inventory', label: 'Inventory' },
  { value: 'GST Invoicing', label: 'GST Invoicing' },
  { value: 'Barcode Scanning', label: 'Barcode Scanning' },
  { value: 'Employee Management', label: 'Employee Management' },
  { value: 'CRM', label: 'CRM' },
  { value: 'Reports', label: 'Reports & Analytics' },
  { value: 'Multi-Branch', label: 'Multi-Branch Sync' }
];

const STEP_LABELS = ['1. Business Type', '2. Required Software', '3. Features', '4. Your Details'];

export function BuildSoftwareWizard() {
  const [step, setStep] = useState(1);
  const [bizType, setBizType] = useState('Supermarket');
  const [software, setSoftware] = useState<string[]>(['Billing / POS Software']);
  const [features, setFeatures] = useState<string[]>(['Billing', 'Inventory', 'GST Invoicing']);
  const [notes, setNotes] = useState('');
  const [name, setName] = useState('');
  const [shop, setShop] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [error, setError] = useState('');
  const [successUrl, setSuccessUrl] = useState('');

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const handleNext = () => {
    if (step === 2 && software.length === 0) {
      setError('Please select at least one software solution to continue.');
      return;
    }
    setError('');
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    setError('');
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    const cleanName = name.trim();
    const cleanShop = shop.trim();
    const cleanPhone = phone.trim();
    const cleanCity = city.trim();

    if (cleanName.length < 2 || cleanShop.length < 2 || cleanPhone.length < 7 || cleanCity.length < 2) {
      setError('Please complete your name, business name, phone/WhatsApp number, and city.');
      return;
    }

    setError('');
    const message = [
      'Hello Vexonbit, I built my custom software requirement:',
      `Name: ${cleanName}`,
      `Business: ${cleanShop} (${bizType})`,
      `City: ${cleanCity}`,
      `Phone: ${cleanPhone}`,
      `Required Software: ${software.join(', ')}`,
      `Features: ${features.length ? features.join(', ') : 'To be discussed'}`,
      notes.trim() ? `Notes: ${notes.trim()}` : '',
      'Please share a Custom Quote.'
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(message);
    setSuccessUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="wizard-shell">
      <div className="wizard-steps-bar">
        {STEP_LABELS.map((label, idx) => {
          const n = idx + 1;
          return (
            <div key={label} className={`wizard-step-pill${n === step ? ' active' : ''}${n < step ? ' done' : ''}`}>
              {label}
            </div>
          );
        })}
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="wizard-pane">
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Step 1: What type of business do you run?</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)', marginTop: '4px' }}>
            Choose the closest category so we recommend the right workflow.
          </p>
          <div className="wizard-options-grid">
            {BUSINESS_TYPES.map((type) => {
              const checked = bizType === type;
              return (
                <label key={type} className={`wizard-option${checked ? ' selected' : ''}`}>
                  <input
                    type="radio"
                    name="bizType"
                    value={type}
                    checked={checked}
                    onChange={() => setBizType(type)}
                  />{' '}
                  {type === 'Service / Other Business' ? 'Service / Other' : type}
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="wizard-pane">
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Step 2: Which software solutions do you need?</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)', marginTop: '4px' }}>
            Select one or more solutions.
          </p>
          <div className="wizard-options-grid">
            {SOFTWARE_OPTIONS.map((opt) => {
              const checked = software.includes(opt);
              return (
                <label key={opt} className={`wizard-option${checked ? ' selected' : ''}`}>
                  <input
                    type="checkbox"
                    name="software"
                    value={opt}
                    checked={checked}
                    onChange={() => toggleItem(software, opt, setSoftware)}
                  />{' '}
                  {opt}
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="wizard-pane">
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Step 3: Choose the features you want included</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)', marginTop: '4px' }}>
            Pick all modules relevant to your daily operations.
          </p>
          <div className="wizard-options-grid">
            {FEATURE_OPTIONS.map((opt) => {
              const checked = features.includes(opt.value);
              return (
                <label key={opt.value} className={`wizard-option${checked ? ' selected' : ''}`}>
                  <input
                    type="checkbox"
                    name="features"
                    value={opt.value}
                    checked={checked}
                    onChange={() => toggleItem(features, opt.value, setFeatures)}
                  />{' '}
                  {opt.label}
                </label>
              );
            })}
          </div>
          <div className="form-group">
            <label htmlFor="wizNotes">Additional Requirements (Optional)</label>
            <input
              type="text"
              id="wizNotes"
              placeholder="e.g. Thermal printer support, Tamil receipts, WhatsApp bills..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>
      )}

      {/* STEP 4 */}
      {step === 4 && (
        <div className="wizard-pane">
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '10px' }}>Step 4: Your Contact Details</h2>
          <div className="wizard-summary-box">
            <strong>Your Custom Software Summary (Custom Quote Enquiry):</strong>
            <br />• <strong>Business Type:</strong> {bizType}
            <br />• <strong>Required Software:</strong> {software.join(', ')}
            <br />• <strong>Selected Features:</strong> {features.length ? features.join(', ') : 'To be discussed'}
            {notes.trim() && (
              <>
                <br />• <strong>Notes:</strong> {notes.trim()}
              </>
            )}
          </div>
          <div className="two-col-grid" style={{ gap: '14px' }}>
            <div className="form-group">
              <label htmlFor="wizName">Your Name *</label>
              <input
                type="text"
                id="wizName"
                placeholder="e.g. Suresh Kumar"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="wizShop">Business / Shop Name *</label>
              <input
                type="text"
                id="wizShop"
                placeholder="e.g. Kumari Supermart"
                value={shop}
                onChange={(e) => setShop(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="wizPhone">Phone / WhatsApp Number *</label>
              <input
                type="tel"
                id="wizPhone"
                placeholder="e.g. +91 87543 94955"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="wizCity">City / Town *</label>
              <input
                type="text"
                id="wizCity"
                placeholder="e.g. Nagercoil, Tamil Nadu"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="form-error" style={{ marginTop: '10px' }}>
          {error}
        </div>
      )}

      {successUrl && (
        <div className="form-feedback">
          Your custom software specification is ready! Opening WhatsApp...{' '}
          <a
            href={successUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'underline', color: '#065f46' }}
          >
            Click here if WhatsApp didn&apos;t open automatically.
          </a>
        </div>
      )}

      <div className="wizard-nav">
        {step > 1 && (
          <button type="button" className="btn btn-outline" onClick={handlePrev}>
            ← Previous
          </button>
        )}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {step < 4 ? (
            <button type="button" className="btn btn-dark" onClick={handleNext}>
              Next Step →
            </button>
          ) : (
            <button type="button" className="btn btn-cyan" onClick={handleSubmit}>
              Send Enquiry on WhatsApp →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
