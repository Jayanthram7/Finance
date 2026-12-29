import React from 'react';

export type MarketBrandKey =
  | 'sebi'
  | 'nse'
  | 'bse'
  | 'nifty'
  | 'sensex'
  | 'cdsl'
  | 'nsdl'
  | 't1'
  | 'ipo'
  | 'rbi'
  | 'mf';

/**
 * Crisp monochrome vector emblems paired with each Indian market institution /
 * concept in the moving marquee strip.
 */
export const MarketStripIcon: React.FC<{ iconKey: MarketBrandKey }> = ({
  iconKey,
}) => {
  switch (iconKey) {
    case 'sebi':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3L19 6V12C19 16.5 16 19.6 12 21C8 19.6 5 16.5 5 12V6L12 3Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M9 12.2L11.2 14.4L15.4 10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nse':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="4" stroke="currentColor" strokeWidth="1.9" />
          <path d="M7 14.5L10.2 11L13.2 13L17 8.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'bse':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 9.5L12 4L20 9.5H4Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M7 10V18M12 10V18M17 10V18M4 18.5H20" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'nifty':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="13" width="3.5" height="6.5" rx="1" fill="currentColor" />
          <rect x="10.25" y="9" width="3.5" height="10.5" rx="1" fill="currentColor" />
          <rect x="16.5" y="5" width="3.5" height="14.5" rx="1" fill="currentColor" />
        </svg>
      );
    case 'sensex':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.9" />
          <path d="M8.5 14.5L14.5 8.5M10.5 8.5H14.5V12.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'cdsl':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="5" y="10" width="14" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
          <path d="M8.5 10V7.5C8.5 5.5 10 4 12 4C14 4 15.5 5.5 15.5 7.5V10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'nsdl':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3.5L20 8V16L12 20.5L4 16V8L12 3.5Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.6" fill="currentColor" />
        </svg>
      );
    case 't1':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.9" />
          <path d="M12 7.5V12L15 14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'ipo':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6.5 16H17.5L16 10.5C16 7.8 14.3 6 12 6C9.7 6 8 7.8 8 10.5L6.5 16Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M10.2 18.5C10.6 19.3 11.2 19.7 12 19.7C12.8 19.7 13.4 19.3 13.8 18.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'rbi':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.9" />
          <path d="M9 8.5H14.5M9 11.5H14.5M10 8.5C12.2 8.5 13.5 9.6 13.5 11.3C13.5 13 12.2 14 10 14H9.5L14 17.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mf':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3.5A8.5 8.5 0 1 0 20.5 12H12V3.5Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M14.5 3.8A8.5 8.5 0 0 1 20.2 9.5H14.5V3.8Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        </svg>
      );
  }
};
