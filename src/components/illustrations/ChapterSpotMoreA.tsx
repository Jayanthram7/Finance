import React from 'react';

/** Spot illustrations for Chapters 3–8 in matching crisp fintech editorial ink style. */

export const Chapter3IntermediariesArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    {/* Connecting dotted pipeline */}
    <path d="M84 98 H376" stroke="#2563EB" strokeWidth="3" strokeDasharray="7 6" />
    {/* Node 1: Bank */}
    <g transform="translate(36, 56)">
      <rect x="3" y="4" width="68" height="72" rx="10" fill="#0F172A" />
      <rect width="68" height="72" rx="10" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.4" />
      <polygon points="34,15 54,28 14,28" fill="#2563EB" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
      <rect x="19" y="31" width="7" height="18" fill="#93C5FD" stroke="#0F172A" strokeWidth="1.6" />
      <rect x="30.5" y="31" width="7" height="18" fill="#93C5FD" stroke="#0F172A" strokeWidth="1.6" />
      <rect x="42" y="31" width="7" height="18" fill="#93C5FD" stroke="#0F172A" strokeWidth="1.6" />
      <text x="34" y="63" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9">BANK</text>
    </g>
    {/* Node 2: Broker App */}
    <g transform="translate(132, 48)">
      <rect x="3" y="4" width="62" height="88" rx="10" fill="#0F172A" />
      <rect width="62" height="88" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
      <rect x="8" y="12" width="46" height="54" rx="5" fill="#2563EB" stroke="#0F172A" strokeWidth="2" />
      <polyline points="14,50 26,38 34,44 48,24" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <text x="31" y="80" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="8.5">BROKER</text>
    </g>
    {/* Node 3: Exchange */}
    <g transform="translate(222, 56)">
      <rect x="3" y="4" width="76" height="72" rx="10" fill="#0F172A" />
      <rect width="76" height="72" rx="10" fill="#FDE047" stroke="#0F172A" strokeWidth="2.4" />
      <text x="38" y="36" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="14">NSE</text>
      <text x="38" y="52" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="12">/ BSE</text>
      <text x="38" y="65" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="600" fontSize="7.5">MATCH</text>
    </g>
    {/* Node 4: Demat Vault */}
    <g transform="translate(328, 52)">
      <rect x="3" y="4" width="90" height="80" rx="10" fill="#0F172A" />
      <rect width="90" height="80" rx="10" fill="#E9F7F1" stroke="#0F172A" strokeWidth="2.4" />
      <circle cx="45" cy="34" r="16" fill="#0B8A5E" stroke="#0F172A" strokeWidth="2.2" />
      <path d="M38 34 L43 39 L53 29" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="45" y="65" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="8.5">CDSL / NSDL</text>
    </g>
    <text x="230" y="168" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontSize="9.5">
      Bank → Broker → Exchange → Demat Locker
    </text>
  </svg>
);

export const Chapter4Ipo1Art: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    <line x1="40" y1="158" x2="420" y2="158" stroke="#0F172A" strokeWidth="2.2" />
    {/* Rising Funding Staircase */}
    <rect x="52" y="122" width="66" height="36" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2.2" />
    <text x="85" y="144" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9">SEED</text>
    <text x="85" y="114" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontSize="8.5">Rs. 20L</text>

    <rect x="138" y="96" width="68" height="62" fill="#93C5FD" stroke="#0F172A" strokeWidth="2.2" />
    <text x="172" y="131" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9">ANGEL</text>
    <text x="172" y="88" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontSize="8.5">Rs. 1Cr</text>

    <rect x="226" y="68" width="70" height="90" fill="#60A5FA" stroke="#0F172A" strokeWidth="2.2" />
    <text x="261" y="118" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">VC / PE</text>
    <text x="261" y="60" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontSize="8.5">Rs. 40Cr</text>

    <rect x="316" y="32" width="90" height="126" fill="#2563EB" stroke="#0F172A" strokeWidth="2.4" />
    <text x="361" y="94" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="18">IPO</text>
    <text x="361" y="114" textAnchor="middle" fill="#DBEAFE" fontFamily="Geist Mono, monospace" fontWeight="600" fontSize="8.5">PUBLIC</text>
    <rect x="328" y="12" width="66" height="18" rx="9" fill="#FDE047" stroke="#0F172A" strokeWidth="1.8" />
    <text x="361" y="24" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="8">Rs. 500Cr</text>

    {/* Sparkle accent */}
    <path d="M294 26L297 34L305 37L297 40L294 48L291 40L283 37L291 34Z" fill="#FDE047" stroke="#0F172A" strokeWidth="1.6" />
  </svg>
);

export const Chapter5Ipo2Art: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    {/* DRHP Book left */}
    <g transform="translate(66, 40)">
      <rect x="4" y="4" width="88" height="114" rx="6" fill="#0F172A" />
      <rect width="88" height="114" rx="6" fill="#FB923C" stroke="#0F172A" strokeWidth="2.4" />
      <rect x="12" y="18" width="64" height="22" rx="4" fill="#FFF7ED" stroke="#0F172A" strokeWidth="1.8" />
      <text x="44" y="33" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="11">DRHP</text>
      <line x1="14" y1="58" x2="72" y2="58" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="14" y1="72" x2="62" y2="72" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="14" y1="86" x2="54" y2="86" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
    </g>
    {/* Arrow */}
    <path d="M168 96 H198 M190 88 L199 96 L190 104" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    {/* IPO Bid Ticket center */}
    <g transform="translate(212, 34)">
      <rect x="4" y="4" width="112" height="122" rx="8" fill="#0F172A" />
      <rect width="112" height="122" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
      <rect x="0" y="0" width="112" height="28" rx="8" fill="#2563EB" stroke="#0F172A" strokeWidth="2.4" />
      <text x="56" y="18" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">ASBA BID</text>
      <text x="14" y="50" fill="#64748B" fontFamily="Geist Mono, monospace" fontSize="8">PRICE BAND</text>
      <text x="14" y="66" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="13">Rs. 475–500</text>
      <rect x="14" y="80" width="84" height="26" rx="5" fill="#E9F7F1" stroke="#0B8A5E" strokeWidth="1.8" />
      <text x="56" y="97" textAnchor="middle" fill="#086E4A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">CUT-OFF ✓</text>
    </g>
    {/* Bell / Listing badge right */}
    <g transform="translate(348, 56)">
      <circle cx="30" cy="36" r="30" fill="#FDE047" stroke="#0F172A" strokeWidth="2.4" />
      <path d="M22 44 H38 L35 28 C35 22 25 22 25 28 Z" fill="#0F172A" />
      <circle cx="30" cy="48" r="3.5" fill="#0F172A" />
      <text x="30" y="84" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9">LISTING!</text>
    </g>
  </svg>
);

export const Chapter6MarketsArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    {/* Buyer card */}
    <g transform="translate(46, 54)">
      <rect x="3" y="4" width="110" height="84" rx="10" fill="#0F172A" />
      <rect width="110" height="84" rx="10" fill="#E9F7F1" stroke="#0F172A" strokeWidth="2.4" />
      <text x="55" y="28" textAnchor="middle" fill="#086E4A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">BUYERS</text>
      <text x="55" y="54" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="18">BID</text>
      <text x="55" y="72" textAnchor="middle" fill="#405066" fontFamily="Geist Mono, monospace" fontSize="9">Rs. 999.50</text>
    </g>
    {/* Center exchange hub */}
    <g transform="translate(190, 42)">
      <rect x="3" y="4" width="80" height="106" rx="12" fill="#0F172A" />
      <rect width="80" height="106" rx="12" fill="#2563EB" stroke="#0F172A" strokeWidth="2.4" />
      <text x="40" y="34" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="14">NSE</text>
      <text x="40" y="52" textAnchor="middle" fill="#DBEAFE" fontFamily="Geist Mono, monospace" fontSize="9">⇄</text>
      <text x="40" y="70" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="14">BSE</text>
      <text x="40" y="92" textAnchor="middle" fill="#FDE047" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="7.5">9:15–3:30</text>
    </g>
    {/* Seller card */}
    <g transform="translate(304, 54)">
      <rect x="3" y="4" width="110" height="84" rx="10" fill="#0F172A" />
      <rect width="110" height="84" rx="10" fill="#FEF1EF" stroke="#0F172A" strokeWidth="2.4" />
      <text x="55" y="28" textAnchor="middle" fill="#9E291D" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">SELLERS</text>
      <text x="55" y="54" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="18">ASK</text>
      <text x="55" y="72" textAnchor="middle" fill="#405066" fontFamily="Geist Mono, monospace" fontSize="9">Rs. 1,000.00</text>
    </g>
    <path d="M162 96 H184 M276 96 H298" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const Chapter7IndexArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    {/* Nifty 50 Basket Card */}
    <g transform="translate(48, 36)">
      <rect x="4" y="4" width="186" height="118" rx="10" fill="#0F172A" />
      <rect width="186" height="118" rx="10" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.4" />
      <text x="18" y="28" fill="#1D4ED8" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">NSE BENCHMARK</text>
      <text x="18" y="56" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="24">NIFTY 50</text>
      {/* Weight bars */}
      <rect x="18" y="74" width="120" height="10" rx="5" fill="#2563EB" stroke="#0F172A" strokeWidth="1.4" />
      <rect x="18" y="92" width="84" height="10" rx="5" fill="#60A5FA" stroke="#0F172A" strokeWidth="1.4" />
    </g>
    {/* Sensex Card */}
    <g transform="translate(262, 50)">
      <rect x="4" y="4" width="146" height="104" rx="10" fill="#0F172A" />
      <rect width="146" height="104" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
      <text x="16" y="26" fill="#64748B" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">BSE 30</text>
      <text x="16" y="52" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="20">SENSEX</text>
      <polyline points="18,86 42,76 64,80 94,64 128,58" stroke="#0B8A5E" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
    {/* Thermometer badge */}
    <circle cx="242" cy="40" r="16" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
    <text x="242" y="45" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="14">°</text>
  </svg>
);

export const Chapter8JargonsArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    {/* Tilted sticky tags representing jargon pocket decoder */}
    <g transform="translate(46, 36) rotate(-5)">
      <rect x="3" y="4" width="112" height="48" rx="8" fill="#0F172A" />
      <rect width="112" height="48" rx="8" fill="#E9F7F1" stroke="#0F172A" strokeWidth="2.2" />
      <text x="56" y="30" textAnchor="middle" fill="#086E4A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="15">BULL ↗</text>
    </g>
    <g transform="translate(178, 28) rotate(4)">
      <rect x="3" y="4" width="116" height="48" rx="8" fill="#0F172A" />
      <rect width="116" height="48" rx="8" fill="#FEF1EF" stroke="#0F172A" strokeWidth="2.2" />
      <text x="58" y="30" textAnchor="middle" fill="#9E291D" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="15">BEAR ↘</text>
    </g>
    <g transform="translate(314, 42) rotate(-3)">
      <rect x="3" y="4" width="102" height="48" rx="8" fill="#0F172A" />
      <rect width="102" height="48" rx="8" fill="#FDE047" stroke="#0F172A" strokeWidth="2.2" />
      <text x="51" y="30" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="14">OHLC</text>
    </g>
    <g transform="translate(86, 108) rotate(3)">
      <rect x="3" y="4" width="124" height="46" rx="8" fill="#0F172A" />
      <rect width="124" height="46" rx="8" fill="#2563EB" stroke="#0F172A" strokeWidth="2.2" />
      <text x="62" y="29" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="12">MARKET CAP</text>
    </g>
    <g transform="translate(242, 106) rotate(-4)">
      <rect x="3" y="4" width="136" height="46" rx="8" fill="#0F172A" />
      <rect width="136" height="46" rx="8" fill="#DDD6FE" stroke="#0F172A" strokeWidth="2.2" />
      <text x="68" y="29" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="11.5">BID / ASK</text>
    </g>
  </svg>
);
