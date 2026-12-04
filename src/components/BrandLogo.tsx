'use client';

import { useId } from 'react';
import Link from 'next/link';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  href?: string;
}

export function BrandLogo({ variant = 'header', href = '/' }: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const darkId = `vxDark-${uid}`;
  const cyanId = `vxCyan-${uid}`;

  return (
    <Link href={href} className="brand" aria-label="vexonbit Home">
      <span className="brand-mark" aria-hidden="true">
        {variant === 'header' ? (
          <svg viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id={darkId} x1="10" y1="6" x2="54" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#b8c4d4" />
                <stop offset="45%" stopColor="#4e5d73" />
                <stop offset="100%" stopColor="#14223b" />
              </linearGradient>
              <linearGradient id={cyanId} x1="8" y1="44" x2="54" y2="8" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#05a9d6" />
                <stop offset="55%" stopColor="#17d5f5" />
                <stop offset="100%" stopColor="#5ff0ff" />
              </linearGradient>
            </defs>
            <path
              d="M13 8 C23 17, 36 30, 52 45 C46 47, 40 46, 35 42 C25 32, 16 20, 11 10 Z"
              fill={`url(#${darkId})`}
            />
            <path
              d="M47 7 C38 11, 27 21, 16 33 C11 38, 12 43, 18 43 C23 43, 28 39, 34 34 C28 42, 19 49, 11 47 C4 45, 5 36, 12 29 C22 18, 35 8, 49 5 C53 4, 54 9, 49 14 C44 19, 37 25, 31 30 C37 23, 45 14, 47 7 Z"
              fill={`url(#${cyanId})`}
            />
          </svg>
        ) : (
          <svg viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M13 8 C23 17, 36 30, 52 45 C46 47, 40 46, 35 42 C25 32, 16 20, 11 10 Z"
              fill="#3a4c66"
            />
            <path
              d="M47 7 C38 11, 27 21, 16 33 C11 38, 12 43, 18 43 C23 43, 28 39, 34 34 C28 42, 19 49, 11 47 C4 45, 5 36, 12 29 C22 18, 35 8, 49 5 C53 4, 54 9, 49 14 C44 19, 37 25, 31 30 C37 23, 45 14, 47 7 Z"
              fill="#13cdf0"
            />
          </svg>
        )}
      </span>
      <span className="brand-divider" aria-hidden="true" />
      <span className="brand-wordmark">
        <span className="word-vexon">vexon</span>
        <span className="word-bit">bit</span>
      </span>
    </Link>
  );
}
