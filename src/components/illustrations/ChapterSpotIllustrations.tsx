import React from 'react';
import type { ChapterArtKey } from '../../types/cms';
import {
  Chapter3IntermediariesArt,
  Chapter4Ipo1Art,
  Chapter5Ipo2Art,
  Chapter6MarketsArt,
  Chapter7IndexArt,
  Chapter8JargonsArt,
} from './ChapterSpotMoreA';
import {
  Chapter9TerminalArt,
  Chapter10SettlementArt,
  Chapter11ActionsArt,
  Chapter12EventsArt,
  Chapter13StartArt,
} from './ChapterSpotMoreB';
import {
  M2Ch1OwningStockArt,
  M2Ch2TypesStocksArt,
  M2Ch3FundamentalsArt,
  M2Ch4HowMfWorksArt,
  M2Ch5TypesMfArt,
} from './Module2SpotArtA';
import {
  M2Ch6IndexVsActiveArt,
  M2Ch7SipArt,
  M2Ch8MfVsGoldArt,
  M2Ch9TaxesCostsArt,
  M2Ch10PortfolioArt,
} from './Module2SpotArtB';

export const Chapter1InvestingArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    <line x1="36" y1="160" x2="424" y2="160" stroke="#0F172A" strokeWidth="2" strokeDasharray="6 6" opacity="0.22" />
    <g transform="translate(86, 26)">
      <polygon points="8,108 72,82 128,112 64,138" fill="#E7E0CE" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="20" y="16" width="110" height="82" rx="8" fill="#F5EFE0" stroke="#0F172A" strokeWidth="2.4" />
      <rect x="32" y="28" width="86" height="58" rx="4" fill="#0F172A" />
      <line x1="40" y1="68" x2="110" y2="68" stroke="#334155" strokeWidth="1" />
      <line x1="40" y1="50" x2="110" y2="50" stroke="#334155" strokeWidth="1" />
      <path d="M40 76 Q66 74 82 60 T110 36" stroke="#22C58B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <circle cx="110" cy="36" r="4" fill="#FDE047" />
    </g>
    <g transform="translate(262, 118)">
      <ellipse cx="22" cy="34" rx="22" ry="9" fill="#EAB308" stroke="#0F172A" strokeWidth="2" />
      <rect x="0" y="20" width="44" height="14" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
      <ellipse cx="22" cy="20" rx="22" ry="9" fill="#FEF08A" stroke="#0F172A" strokeWidth="2" />
    </g>
    <g transform="translate(314, 96)">
      <ellipse cx="22" cy="56" rx="22" ry="9" fill="#EAB308" stroke="#0F172A" strokeWidth="2" />
      <rect x="0" y="40" width="44" height="16" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
      <rect x="0" y="24" width="44" height="16" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
      <ellipse cx="22" cy="24" rx="22" ry="9" fill="#FEF08A" stroke="#0F172A" strokeWidth="2" />
    </g>
    <g transform="translate(366, 68)">
      <ellipse cx="22" cy="84" rx="22" ry="9" fill="#EAB308" stroke="#0F172A" strokeWidth="2" />
      <rect x="0" y="66" width="44" height="18" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
      <rect x="0" y="48" width="44" height="18" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
      <rect x="0" y="30" width="44" height="18" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
      <ellipse cx="22" cy="30" rx="22" ry="9" fill="#FEF08A" stroke="#0F172A" strokeWidth="2" />
      <text x="22" y="34" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="11">₹</text>
      <path d="M22 26 V2" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M22 10 C8 10 4 -4 18 -4 C21 -4 22 4 22 10Z" fill="#0B8A5E" stroke="#0F172A" strokeWidth="2" />
      <path d="M22 4 C34 4 40 -10 26 -10 C22 -10 22 -2 22 4Z" fill="#22C58B" stroke="#0F172A" strokeWidth="2" />
    </g>
  </svg>
);

export const Chapter2RegulatorsArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    <line x1="36" y1="160" x2="424" y2="160" stroke="#0F172A" strokeWidth="2" strokeDasharray="6 6" opacity="0.22" />
    <g transform="translate(88, 72)">
      <rect x="4" y="6" width="84" height="80" rx="6" fill="#0F172A" />
      <rect x="0" y="0" width="84" height="80" rx="6" fill="#FB923C" stroke="#0F172A" strokeWidth="2.4" />
      <rect x="14" y="18" width="56" height="12" rx="3" fill="#FFF7ED" stroke="#0F172A" strokeWidth="1.8" />
      <line x1="16" y1="46" x2="66" y2="46" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="16" y1="58" x2="54" y2="58" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
    </g>
    <g transform="translate(186, 28)">
      <path d="M44 6 L84 20 V68 C84 102 64 124 44 134 C24 124 4 102 4 68 V20 L44 6Z" fill="#0F172A" transform="translate(4, 4)" />
      <path d="M44 6 L84 20 V68 C84 102 64 124 44 134 C24 124 4 102 4 68 V20 L44 6Z" fill="#2563EB" stroke="#0F172A" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M44 20 L70 30 V66 C70 90 57 107 44 115 C31 107 18 90 18 66 V30 L44 20Z" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
      <path d="M32 68 L41 78 L59 56" stroke="#0B8A5E" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <g transform="translate(298, 44)">
      <rect x="34" y="104" width="38" height="12" rx="3" fill="#0F172A" />
      <rect x="50" y="18" width="6" height="88" fill="#0F172A" />
      <line x1="10" y1="30" x2="96" y2="30" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="53" cy="18" r="6" fill="#FDE047" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="14" y1="30" x2="4" y2="66" stroke="#0F172A" strokeWidth="1.8" />
      <line x1="14" y1="30" x2="24" y2="66" stroke="#0F172A" strokeWidth="1.8" />
      <path d="M0 66 Q14 82 28 66 Z" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
      <line x1="92" y1="30" x2="82" y2="66" stroke="#0F172A" strokeWidth="1.8" />
      <line x1="92" y1="30" x2="102" y2="66" stroke="#0F172A" strokeWidth="1.8" />
      <path d="M78 66 Q92 82 106 66 Z" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
    </g>
  </svg>
);

const ART_MAP: Record<ChapterArtKey, React.FC> = {
  'chapter-1': Chapter1InvestingArt,
  'chapter-2': Chapter2RegulatorsArt,
  'chapter-3': Chapter3IntermediariesArt,
  'chapter-4': Chapter4Ipo1Art,
  'chapter-5': Chapter5Ipo2Art,
  'chapter-6': Chapter6MarketsArt,
  'chapter-7': Chapter7IndexArt,
  'chapter-8': Chapter8JargonsArt,
  'chapter-9': Chapter9TerminalArt,
  'chapter-10': Chapter10SettlementArt,
  'chapter-11': Chapter11ActionsArt,
  'chapter-12': Chapter12EventsArt,
  'chapter-13': Chapter13StartArt,
  'm2-1': M2Ch1OwningStockArt,
  'm2-2': M2Ch2TypesStocksArt,
  'm2-3': M2Ch3FundamentalsArt,
  'm2-4': M2Ch4HowMfWorksArt,
  'm2-5': M2Ch5TypesMfArt,
  'm2-6': M2Ch6IndexVsActiveArt,
  'm2-7': M2Ch7SipArt,
  'm2-8': M2Ch8MfVsGoldArt,
  'm2-9': M2Ch9TaxesCostsArt,
  'm2-10': M2Ch10PortfolioArt,
};

export const ChapterSpotIllustration: React.FC<{
  artKey: ChapterArtKey;
  caption: string;
}> = ({ artKey, caption }) => {
  const Art = ART_MAP[artKey];
  return (
    <figure className="chapter-spot-figure">
      <div className="chapter-spot-plate">
        <Art />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
};
