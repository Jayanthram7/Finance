import React from 'react';

/** Spot illustrations for Module 2 Chapters 6–10. */

export const M2Ch6IndexVsActiveArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    <g transform="translate(52, 34)">
      <rect x="4" y="4" width="164" height="122" rx="12" fill="#0F172A" />
      <rect width="164" height="122" rx="12" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.4" />
      <text x="82" y="34" textAnchor="middle" fill="#1D4ED8" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">PASSIVE</text>
      <text x="82" y="60" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="18">INDEX / ETF</text>
      <rect x="28" y="78" width="108" height="26" rx="13" fill="#0B8A5E" />
      <text x="82" y="95" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">Fee: ~0.1%–0.3%</text>
    </g>
    <text x="234" y="100" textAnchor="middle" fill="#64748B" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="14">VS</text>
    <g transform="translate(254, 34)">
      <rect x="4" y="4" width="154" height="122" rx="12" fill="#0F172A" />
      <rect width="154" height="122" rx="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
      <text x="77" y="34" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">FUND MANAGER</text>
      <text x="77" y="60" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="18">ACTIVE</text>
      <rect x="24" y="78" width="106" height="26" rx="13" fill="#FDE047" stroke="#0F172A" strokeWidth="1.6" />
      <text x="77" y="95" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">Fee: ~0.7%–2%</text>
    </g>
  </svg>
);

export const M2Ch7SipArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    <line x1="40" y1="154" x2="420" y2="154" stroke="#0F172A" strokeWidth="2.2" />
    {[
      { x: 56, h: 36, label: 'M1', c: '#93C5FD' },
      { x: 118, h: 52, label: 'M2', c: '#60A5FA' },
      { x: 180, h: 68, label: 'M3', c: '#3B82F6' },
      { x: 242, h: 86, label: 'M4', c: '#2563EB' },
      { x: 304, h: 108, label: 'M5', c: '#0B8A5E' },
    ].map((b) => (
      <g key={b.label}>
        <rect x={b.x} y={154 - b.h} width="44" height={b.h} rx="6" fill={b.c} stroke="#0F172A" strokeWidth="2.2" />
        <text x={b.x + 22} y="172" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontSize="9">{b.label}</text>
      </g>
    ))}
    <rect x="358" y="34" width="70" height="30" rx="15" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
    <text x="393" y="53" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">SIP ↗</text>
  </svg>
);

export const M2Ch8MfVsGoldArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    <line x1="48" y1="146" x2="412" y2="146" stroke="#0F172A" strokeWidth="2.2" />
    {/* FD */}
    <rect x="68" y="96" width="78" height="50" rx="8" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2.2" />
    <text x="107" y="124" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="13">FD</text>
    <text x="107" y="88" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">~6%–7%</text>
    {/* Gold */}
    <rect x="190" y="70" width="80" height="76" rx="8" fill="#FDE047" stroke="#0F172A" strokeWidth="2.2" />
    <text x="230" y="112" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="14">GOLD</text>
    <text x="230" y="62" textAnchor="middle" fill="#92400E" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">~8%–10%</text>
    {/* Equity MF */}
    <rect x="312" y="38" width="84" height="108" rx="8" fill="#2563EB" stroke="#0F172A" strokeWidth="2.4" />
    <text x="354" y="88" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="13">EQUITY</text>
    <text x="354" y="106" textAnchor="middle" fill="#DBEAFE" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="12">MF</text>
    <text x="354" y="30" textAnchor="middle" fill="#1D4ED8" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">~11%–13%</text>
    <text x="230" y="172" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontSize="9">Illustrative long-term CAGR ranges (not guaranteed)</text>
  </svg>
);

export const M2Ch9TaxesCostsArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    <g transform="translate(88, 28)">
      <rect x="4" y="4" width="284" height="134" rx="12" fill="#0F172A" />
      <rect width="284" height="134" rx="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
      <rect width="284" height="32" rx="12" fill="#2563EB" stroke="#0F172A" strokeWidth="2.4" />
      <text x="18" y="20" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">WHAT TO CHECK BEFORE SELLING</text>
      <text x="22" y="60" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="13">1. Holding Period</text>
      <text x="176" y="60" fill="#2563EB" fontFamily="Geist Mono, monospace" fontSize="10">STCG vs LTCG</text>
      <line x1="22" y1="74" x2="262" y2="74" stroke="#E2E8F0" strokeWidth="1.5" />
      <text x="22" y="96" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="13">2. Expense Ratio</text>
      <text x="176" y="96" fill="#086E4A" fontFamily="Geist Mono, monospace" fontSize="10">Direct &lt; Regular</text>
      <line x1="22" y1="110" x2="262" y2="110" stroke="#E2E8F0" strokeWidth="1.5" />
      <text x="22" y="126" fill="#64748B" fontFamily="Geist Mono, monospace" fontSize="9">3. Exit Load (usually 1% if sold &lt; 1 year)</text>
    </g>
  </svg>
);

export const M2Ch10PortfolioArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    {/* Donut allocation chart */}
    <g transform="translate(138, 95)">
      <circle cx="0" cy="0" r="56" fill="none" stroke="#2563EB" strokeWidth="26" strokeDasharray="211 352" transform="rotate(-90)" />
      <circle cx="0" cy="0" r="56" fill="none" stroke="#0B8A5E" strokeWidth="26" strokeDasharray="88 352" strokeDashoffset="-211" transform="rotate(-90)" />
      <circle cx="0" cy="0" r="56" fill="none" stroke="#FDE047" strokeWidth="26" strokeDasharray="53 352" strokeDashoffset="-299" transform="rotate(-90)" />
      <text x="0" y="5" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="12">MIX</text>
    </g>
    {/* Legend */}
    <g transform="translate(242, 48)">
      <rect x="0" y="0" width="16" height="16" rx="4" fill="#2563EB" stroke="#0F172A" strokeWidth="1.6" />
      <text x="26" y="13" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="13">60% Equity / MF</text>
      <rect x="0" y="34" width="16" height="16" rx="4" fill="#0B8A5E" stroke="#0F172A" strokeWidth="1.6" />
      <text x="26" y="47" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="13">25% Debt / FD</text>
      <rect x="0" y="68" width="16" height="16" rx="4" fill="#FDE047" stroke="#0F172A" strokeWidth="1.6" />
      <text x="26" y="81" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="13">15% Gold</text>
    </g>
  </svg>
);
