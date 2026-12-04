'use client';

import { VEXONBIT_CONFIG } from '@/config/site-config';
import { useQuoteModal } from '@/components/QuoteModalContext';

export function OffersGrid({ limit }: { limit?: number }) {
  const { openQuoteModal } = useQuoteModal();
  const activeOffers = VEXONBIT_CONFIG.offers.filter((o) => o.enabled);
  const list = typeof limit === 'number' ? activeOffers.slice(0, limit) : activeOffers;

  return (
    <div className="offers-grid">
      {list.map((offer) => (
        <article key={offer.id} className="offer-card">
          <div className="offer-top">
            <span className="offer-badge">{offer.badge}</span>
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
          </div>
          <div className="offer-bottom">
            <p className="offer-condition">
              <strong>Eligibility:</strong> {offer.condition}
            </p>
            <button
              type="button"
              className="btn btn-dark btn-full"
              onClick={() => openQuoteModal({ subject: `Claim Offer: ${offer.title}`, tag: 'Claim Offer' })}
            >
              <span>Claim Offer</span>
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
          </div>
        </article>
      ))}
    </div>
  );
}
