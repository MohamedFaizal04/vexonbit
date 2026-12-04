'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { buildWhatsAppUrl } from '@/config/site-config';

export interface QuoteModalOptions {
  subject?: string;
  service?: string;
  tag?: string;
}

interface QuoteModalContextValue {
  openQuoteModal: (options?: QuoteModalOptions) => void;
  closeQuoteModal: () => void;
}

const QuoteModalContext = createContext<QuoteModalContextValue>({
  openQuoteModal: () => {},
  closeQuoteModal: () => {}
});

export function useQuoteModal() {
  return useContext(QuoteModalContext);
}

const SOLUTIONS = [
  'Billing / POS Software',
  'Custom CRM',
  'ERP System',
  'Website Development',
  'E-Commerce Platform',
  'Business Automation & Cloud'
];

export function QuoteModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [subject, setSubject] = useState('');
  const [tag, setTag] = useState('Custom Enquiry');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [city, setCity] = useState('');
  const [business, setBusiness] = useState(SOLUTIONS[0]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [successWaUrl, setSuccessWaUrl] = useState('#');

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const openQuoteModal = useCallback((options?: QuoteModalOptions) => {
    const nextSubject = options?.subject || '';
    setSubject(nextSubject);
    setTag(options?.tag || (nextSubject.startsWith('Claim Offer') ? 'Claim Offer' : 'Custom Enquiry'));
    if (options?.service) {
      const match = SOLUTIONS.find((s) => s.toLowerCase() === options.service?.toLowerCase());
      if (match) setBusiness(match);
    }
    setError('');
    setSubmitted(false);
    setIsOpen(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeQuoteModal();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeQuoteModal]);

  const directWaMsg = subject
    ? `Hello Vexonbit, I am interested in: ${subject}. Please share details.`
    : 'Hello Vexonbit, I would like to get a custom quote for my business.';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedCity = city.trim() || 'Tamil Nadu';
    const finalSubject = subject.trim() || 'Custom Quote Request';

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (trimmedContact.length < 7) {
      setError('Please enter a valid phone/WhatsApp number or email.');
      return;
    }

    setError('');

    const waText = [
      'Hello Vexonbit,',
      `Enquiry: ${finalSubject}`,
      `Name: ${trimmedName}`,
      `Contact: ${trimmedContact}`,
      `Location: ${trimmedCity}`,
      `Required Solution: ${business}`
    ].join('\n');

    setSuccessWaUrl(buildWhatsAppUrl(waText));
    setSuccessMsg(
      `Thank you, ${trimmedName}! Your ${business} enquiry for ${trimmedCity} is ready. Send it directly on WhatsApp for the fastest response from our Nagercoil team.`
    );
    setSubmitted(true);
    setName('');
    setContact('');
    setCity('');
  };

  return (
    <QuoteModalContext.Provider value={{ openQuoteModal, closeQuoteModal }}>
      {children}

      <div
        className={`modal-overlay${isOpen ? ' open' : ''}`}
        id="demoModal"
        aria-hidden={!isOpen}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demoModalTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeQuoteModal();
        }}
      >
        <div className="modal-card">
          <button
            type="button"
            className="modal-close"
            id="closeModalBtn"
            aria-label="Close modal"
            onClick={closeQuoteModal}
          >
            &times;
          </button>

          {!submitted ? (
            <div id="demoFormView">
              <span className="section-tag">{tag}</span>
              <h3 id="demoModalTitle">{subject || 'Get a Custom Quote'}</h3>
              <p className="modal-sub">
                Share your requirements for Billing/POS, CRM, ERP, Website, or E-commerce. No obligation.
              </p>

              <form id="demoForm" className="demo-form" noValidate onSubmit={handleSubmit}>
                <input type="hidden" id="demoSubject" name="subject" value={subject} />
                <div className="form-group">
                  <label htmlFor="demoName">Full Name *</label>
                  <input
                    type="text"
                    id="demoName"
                    name="name"
                    placeholder="e.g. Karthik Sundar"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="demoEmail">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    id="demoEmail"
                    name="contact"
                    placeholder="e.g. +91 87543 94955"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="demoCity">City / Town</label>
                  <input
                    type="text"
                    id="demoCity"
                    name="city"
                    placeholder="e.g. Nagercoil, Tamil Nadu"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="demoBusiness">Required Solution</label>
                  <select
                    id="demoBusiness"
                    name="business"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                  >
                    {SOLUTIONS.map((sol) => (
                      <option key={sol} value={sol}>
                        {sol}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <div id="demoFormError" className="form-error">
                    {error}
                  </div>
                )}

                <button type="submit" className="btn btn-dark btn-full">
                  {subject.startsWith('Claim Offer') ? 'Claim Offer & Request Quote' : 'Request Custom Quote'}
                </button>
                <a
                  id="demoWhatsAppBtn"
                  href={buildWhatsAppUrl(directWaMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-full"
                >
                  Or Send Directly on WhatsApp
                </a>
              </form>
            </div>
          ) : (
            <div id="demoSuccessView" className="demo-success">
              <div className="success-badge" aria-hidden="true">
                ✓
              </div>
              <h3>{subject.startsWith('Claim Offer') ? 'Offer Claim Ready!' : 'Enquiry Ready!'}</h3>
              <p id="demoSuccessMsg">{successMsg}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <a
                  id="demoSuccessWa"
                  href={successWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-cyan btn-full"
                >
                  Continue on WhatsApp →
                </a>
                <button type="button" className="btn btn-outline btn-full" id="doneModalBtn" onClick={closeQuoteModal}>
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </QuoteModalContext.Provider>
  );
}

interface QuoteButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  subject?: string;
  service?: string;
  tag?: string;
  children: React.ReactNode;
}

export function QuoteButton({ subject, service, tag, onClick, children, ...rest }: QuoteButtonProps) {
  const { openQuoteModal } = useQuoteModal();
  return (
    <button
      type="button"
      onClick={(e) => {
        onClick?.(e);
        openQuoteModal({ subject, service, tag });
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
