import React from 'react';

/** Spot illustrations for Module 2 Chapters 1–5. */

export const M2Ch1OwningStockArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    {/* Company pie with ownership slice highlighted */}
    <g transform="translate(110, 95)">
      <circle cx="0" cy="0" r="56" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2.6" />
      <path d="M0 0 L0 -56 A56 56 0 0 1 52 -20 Z" fill="#2563EB" stroke="#0F172A" strokeWidth="2.4" />
      <text x="0" y="76" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9">A REAL BUSINESS</text>
    </g>
    <path d="M180 95 H224 M214 86 L225 95 L214 104" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Share ownership card */}
    <g transform="translate(242, 42)">
      <rect x="4" y="4" width="166" height="106" rx="10" fill="#0F172A" />
      <rect width="166" height="106" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
      <text x="16" y="26" fill="#2563EB" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">1 EQUITY SHARE =</text>
      <text x="16" y="50" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="15">Part Ownership</text>
      <rect x="16" y="64" width="60" height="24" rx="5" fill="#E9F7F1" stroke="#0B8A5E" strokeWidth="1.6" />
      <text x="46" y="80" textAnchor="middle" fill="#086E4A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9">GROWTH</text>
      <rect x="84" y="64" width="66" height="24" rx="5" fill="#FDE047" stroke="#0F172A" strokeWidth="1.6" />
      <text x="117" y="80" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9">DIVIDEND</text>
    </g>
  </svg>
);

export const M2Ch2TypesStocksArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    <line x1="40" y1="158" x2="420" y2="158" stroke="#0F172A" strokeWidth="2.2" />
    {/* Large Cap */}
    <rect x="58" y="40" width="96" height="118" rx="8" fill="#2563EB" stroke="#0F172A" strokeWidth="2.4" />
    <text x="106" y="88" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="15">LARGE</text>
    <text x="106" y="108" textAnchor="middle" fill="#DBEAFE" fontFamily="Geist Mono, monospace" fontSize="9">Top 100</text>
    <text x="106" y="128" textAnchor="middle" fill="#FDE047" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="8.5">STEADY</text>
    {/* Mid Cap */}
    <rect x="182" y="70" width="96" height="88" rx="8" fill="#60A5FA" stroke="#0F172A" strokeWidth="2.4" />
    <text x="230" y="108" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="15">MID</text>
    <text x="230" y="126" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontSize="9">101–250</text>
    <text x="230" y="144" textAnchor="middle" fill="#EFF6FF" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="8.5">BALANCED</text>
    {/* Small Cap */}
    <rect x="306" y="96" width="96" height="62" rx="8" fill="#FDE047" stroke="#0F172A" strokeWidth="2.4" />
    <text x="354" y="124" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="15">SMALL</text>
    <text x="354" y="142" textAnchor="middle" fill="#475569" fontFamily="Geist Mono, monospace" fontSize="9">Rank 251+</text>
    <text x="230" y="24" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">SEBI MARKET-CAP RANKINGS</text>
  </svg>
);

export const M2Ch3FundamentalsArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    {[
      { x: 34, y: 34, bg: '#2563EB', fg: '#FFFFFF', label: 'P/E', sub: 'Price ÷ EPS' },
      { x: 170, y: 34, bg: '#E9F7F1', fg: '#086E4A', label: 'P/B', sub: 'Price ÷ Book' },
      { x: 306, y: 34, bg: '#FDE047', fg: '#0F172A', label: 'YoY', sub: 'Growth %' },
      { x: 96, y: 108, bg: '#FFFFFF', fg: '#0F172A', label: 'BOOK', sub: 'Net Worth' },
      { x: 242, y: 108, bg: '#DDD6FE', fg: '#0F172A', label: 'FACE', sub: 'Nominal Rs.' },
    ].map((c) => (
      <g key={c.label} transform={`translate(${c.x}, ${c.y})`}>
        <rect x="3" y="4" width="120" height="58" rx="10" fill="#0F172A" />
        <rect width="120" height="58" rx="10" fill={c.bg} stroke="#0F172A" strokeWidth="2.2" />
        <text x="60" y="28" textAnchor="middle" fill={c.fg} fontFamily="Geist, sans-serif" fontWeight="700" fontSize="17">{c.label}</text>
        <text x="60" y="46" textAnchor="middle" fill={c.fg} fontFamily="Geist Mono, monospace" fontSize="9" opacity="0.88">{c.sub}</text>
      </g>
    ))}
  </svg>
);

export const M2Ch4HowMfWorksArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    {/* Pooled Investor Dots */}
    {[34, 72, 110].map((y, idx) => (
      <g key={y}>
        <circle cx="62" cy={y + 22} r="15" fill={idx === 1 ? '#FDE047' : '#DBEAFE'} stroke="#0F172A" strokeWidth="2" />
        <text x="62" y={y + 26} textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="11">₹</text>
        <path d={`M82 ${y + 22} L162 95`} stroke="#2563EB" strokeWidth="2.2" strokeDasharray="5 4" />
      </g>
    ))}
    {/* Central Mutual Fund Pool */}
    <g transform="translate(166, 44)">
      <rect x="4" y="4" width="120" height="102" rx="14" fill="#0F172A" />
      <rect width="120" height="102" rx="14" fill="#2563EB" stroke="#0F172A" strokeWidth="2.4" />
      <text x="60" y="42" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="15">MUTUAL</text>
      <text x="60" y="60" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="15">FUND POOL</text>
      <text x="60" y="84" textAnchor="middle" fill="#FDE047" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9">NAV PER UNIT</text>
    </g>
    <path d="M292 95 H328 M319 86 L330 95 L319 104" stroke="#0B8A5E" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Diversified Basket */}
    <g transform="translate(338, 42)">
      <rect x="4" y="4" width="84" height="106" rx="10" fill="#0F172A" />
      <rect width="84" height="106" rx="10" fill="#E9F7F1" stroke="#0F172A" strokeWidth="2.4" />
      <rect x="14" y="18" width="56" height="18" rx="4" fill="#2563EB" />
      <rect x="14" y="44" width="56" height="18" rx="4" fill="#0B8A5E" />
      <rect x="14" y="70" width="56" height="18" rx="4" fill="#FDE047" stroke="#0F172A" strokeWidth="1.4" />
    </g>
  </svg>
);

export const M2Ch5TypesMfArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    {[
      { x: 38, bg: '#2563EB', fg: '#FFFFFF', title: 'EQUITY', sub: 'Growth · 5Y+' },
      { x: 174, bg: '#E9F7F1', fg: '#086E4A', title: 'HYBRID', sub: 'Balanced Mix' },
      { x: 310, bg: '#FDE047', fg: '#0F172A', title: 'DEBT', sub: 'Steady · 0–3Y' },
    ].map((c) => (
      <g key={c.title} transform={`translate(${c.x}, 40)`}>
        <rect x="4" y="4" width="114" height="110" rx="12" fill="#0F172A" />
        <rect width="114" height="110" rx="12" fill={c.bg} stroke="#0F172A" strokeWidth="2.4" />
        <text x="57" y="54" textAnchor="middle" fill={c.fg} fontFamily="Geist, sans-serif" fontWeight="700" fontSize="17">{c.title}</text>
        <text x="57" y="78" textAnchor="middle" fill={c.fg} fontFamily="Geist Mono, monospace" fontWeight="600" fontSize="9.5" opacity="0.9">{c.sub}</text>
      </g>
    ))}
  </svg>
);
