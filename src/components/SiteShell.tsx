'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { VEXONBIT_CONFIG, buildWhatsAppUrl } from '@/config/site-config';
import { BrandLogo } from '@/components/BrandLogo';
import { QuoteModalProvider, useQuoteModal } from '@/components/QuoteModalContext';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/industries', label: 'Industries' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' }
];

function ArrowRightIcon() {
  return (
    <svg className="icon-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openQuoteModal } = useQuoteModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleOpenDemo = () => {
    setMobileOpen(false);
    openQuoteModal({ subject: 'Get a Custom Quote' });
  };

  return (
    <>
      {isHome ? (
        <div className="hero-backdrop" aria-hidden="true">
          <div className="aurora-blob aurora-bottom-left" />
          <div className="aurora-blob aurora-bottom-right" />
          <div className="aurora-blob aurora-top-tint" />
          <div className="hero-grid-sheen" />
        </div>
      ) : (
        <div className="subpage-backdrop" aria-hidden="true">
          <div className="aurora-blob aurora-top-tint" />
          <div className="hero-grid-sheen" />
        </div>
      )}

      {/* Floating Pill Navigation */}
      <header className={`nav-wrapper${scrolled ? ' scrolled' : ''}`} id="top">
        <nav className="navbar" aria-label="Main navigation">
          <BrandLogo variant="header" href="/" />

          <ul className="nav-links" id="navLinks">
            {NAV_ITEMS.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link href={item.href} className={`nav-link${active ? ' active' : ''}`}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="nav-actions">
            <button type="button" className="btn btn-dark btn-nav" onClick={handleOpenDemo}>
              <span>Book a Demo</span>
              <ArrowRightIcon />
            </button>

            <button
              type="button"
              className={`mobile-menu-btn${mobileOpen ? ' open' : ''}`}
              id="mobileMenuBtn"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        <div className={`mobile-drawer${mobileOpen ? ' open' : ''}`} id="mobileDrawer" aria-hidden={!mobileOpen}>
          {NAV_ITEMS.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`mobile-link${active ? ' active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <button type="button" className="btn btn-dark mobile-cta" onClick={handleOpenDemo}>
            <span>Book a Demo</span>
            <ArrowRightIcon />
          </button>
        </div>
      </header>

      <main>{children}</main>

      {/* Shared Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <BrandLogo variant="footer" href="/" />
            <p>
              Modern software &amp; web engineering partner in Nagercoil, Tamil Nadu building custom Billing/POS, CRM,
              ERP, websites, and business automation.
            </p>
          </div>

          <div className="footer-col">
            <h4>Solutions</h4>
            <Link href="/services">All Services</Link>
            <Link href="/industries">Industries Served</Link>
            <Link href="/live-demo">Live Software Demo</Link>
            <Link href="/build-software">Build Your Own Software</Link>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <Link href="/about">About Vexonbit</Link>
            <Link href="/portfolio">Portfolio &amp; Demos</Link>
            <Link href="/offers">Launch Offers</Link>
            <Link href="/contact">Contact &amp; Custom Quote</Link>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <a href={`mailto:${VEXONBIT_CONFIG.email}`}>{VEXONBIT_CONFIG.email}</a>
            <a href={`tel:${VEXONBIT_CONFIG.phoneRaw}`}>{VEXONBIT_CONFIG.phoneDisplay}</a>
            <span>{VEXONBIT_CONFIG.locationFull}</span>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>&copy; 2026 Vexonbit Technologies · Nagercoil, Tamil Nadu. All rights reserved.</p>
          <div className="footer-legal">
            <Link href="/offers">Launch Offer Terms</Link>
            <Link href="/contact">Get a Custom Quote</Link>
          </div>
        </div>
      </footer>

      {/* Floating Side WhatsApp & Call Dock */}
      <div className="floating-contact-dock" aria-label="Quick contact options">
        <a
          href={buildWhatsAppUrl(
            'Hello Vexonbit, I would like to enquire about Billing, CRM, ERP or Website solutions.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="float-btn float-whatsapp"
          aria-label="Chat on WhatsApp"
        >
          <span className="float-tooltip">Chat on WhatsApp</span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12.04 2C6.54 2 2.08 6.46 2.08 11.96C2.08 13.72 2.54 15.43 3.41 16.95L2 22.1L7.28 20.72C8.74 21.52 10.37 21.94 12.04 21.94C17.54 21.94 22 17.48 22 11.98C22 9.32 20.96 6.81 19.08 4.92C17.2 3.04 14.7 2 12.04 2ZM17.85 16.06C17.61 16.74 16.43 17.36 15.86 17.44C15.35 17.52 14.7 17.55 13.99 17.32C13.56 17.18 13 16.99 12.29 16.68C9.3 15.39 7.35 12.37 7.2 12.17C7.05 11.97 5.99 10.56 5.99 9.1C5.99 7.64 6.75 6.92 7.02 6.62C7.29 6.32 7.62 6.25 7.82 6.25C8.02 6.25 8.22 6.25 8.39 6.26C8.57 6.27 8.82 6.19 9.06 6.77C9.31 7.37 9.91 8.83 9.98 8.98C10.05 9.13 10.1 9.3 10 9.5C9.9 9.7 9.85 9.82 9.7 10C9.55 10.17 9.39 10.39 9.26 10.52C9.11 10.67 8.96 10.83 9.13 11.12C9.3 11.42 9.9 12.39 10.78 13.17C11.91 14.18 12.87 14.49 13.17 14.64C13.47 14.79 13.64 14.76 13.81 14.56C13.98 14.36 14.56 13.69 14.76 13.39C14.96 13.09 15.16 13.14 15.43 13.24C15.7 13.34 17.15 14.05 17.45 14.2C17.75 14.35 17.95 14.42 18.02 14.55C18.09 14.68 18.09 15.38 17.85 16.06Z"
              fill="#ffffff"
            />
          </svg>
        </a>

        <a href={`tel:${VEXONBIT_CONFIG.phoneRaw}`} className="float-btn float-call" aria-label="Call vexonbit">
          <span className="float-tooltip">Call Us Now</span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.68 14.91 16.08 14.82 16.43 14.94C17.55 15.31 18.76 15.51 20 15.51C20.55 15.51 21 15.96 21 16.51V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z"
              fill="#ffffff"
            />
          </svg>
        </a>
      </div>
    </>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <QuoteModalProvider>
      <SiteChrome>{children}</SiteChrome>
    </QuoteModalProvider>
  );
}
