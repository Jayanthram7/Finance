import React from 'react';

/** Spot illustrations for Chapters 9–14 in matching crisp fintech editorial ink style. */

export const Chapter9TerminalArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    <g transform="translate(86, 22)">
      <rect x="4" y="5" width="288" height="146" rx="12" fill="#0F172A" />
      <rect width="288" height="146" rx="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
      <rect x="0" y="0" width="288" height="32" rx="12" fill="#2563EB" stroke="#0F172A" strokeWidth="2.4" />
      <text x="16" y="20" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10.5">BUY ORDER TICKET</text>
      <rect x="18" y="48" width="76" height="32" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
      <text x="56" y="68" textAnchor="middle" fill="#1D4ED8" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10.5">CNC</text>
      <rect x="106" y="48" width="76" height="32" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.6" />
      <text x="144" y="68" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontWeight="600" fontSize="10.5">MIS</text>
      <rect x="194" y="48" width="76" height="32" rx="6" fill="#FDE047" stroke="#0F172A" strokeWidth="1.8" />
      <text x="232" y="68" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10.5">LIMIT</text>
      <rect x="18" y="96" width="160" height="32" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.6" />
      <text x="30" y="116" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="11">Price: Rs. 1,450</text>
      <rect x="190" y="96" width="80" height="32" rx="6" fill="#0B8A5E" stroke="#0F172A" strokeWidth="2" />
      <text x="230" y="116" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="11">BUY</text>
    </g>
  </svg>
);

export const Chapter10SettlementArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    <line x1="88" y1="95" x2="372" y2="95" stroke="#2563EB" strokeWidth="3.5" strokeDasharray="8 6" />
    {/* T Day */}
    <g transform="translate(56, 48)">
      <rect x="4" y="4" width="112" height="94" rx="12" fill="#0F172A" />
      <rect width="112" height="94" rx="12" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.4" />
      <text x="56" y="42" textAnchor="middle" fill="#2563EB" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="28">T</text>
      <text x="56" y="64" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">TRADE DAY</text>
      <text x="56" y="80" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontSize="8">Order matched</text>
    </g>
    {/* Arrow badge */}
    <circle cx="230" cy="95" r="22" fill="#FDE047" stroke="#0F172A" strokeWidth="2.2" />
    <text x="230" y="99" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="11">1D</text>
    {/* T+1 Day */}
    <g transform="translate(292, 48)">
      <rect x="4" y="4" width="112" height="94" rx="12" fill="#0F172A" />
      <rect width="112" height="94" rx="12" fill="#E9F7F1" stroke="#0F172A" strokeWidth="2.4" />
      <text x="56" y="42" textAnchor="middle" fill="#0B8A5E" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="26">T+1</text>
      <text x="56" y="64" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">SETTLED ✓</text>
      <text x="56" y="80" textAnchor="middle" fill="#086E4A" fontFamily="Geist Mono, monospace" fontSize="8">In your Demat</text>
    </g>
  </svg>
);

export const Chapter11ActionsArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    {/* Before Pizza */}
    <g transform="translate(88, 95)">
      <circle cx="0" cy="0" r="46" fill="#FDE047" stroke="#0F172A" strokeWidth="2.6" />
      <line x1="-46" y1="0" x2="46" y2="0" stroke="#0F172A" strokeWidth="2.2" />
      <text x="0" y="-12" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="13">1 Share</text>
      <text x="0" y="22" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="12">Rs. 1,000</text>
    </g>
    {/* Arrow */}
    <path d="M168 95 H216 M206 85 L218 95 L206 105" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="192" y="74" textAnchor="middle" fill="#1D4ED8" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">1:1 BONUS</text>
    {/* After Pizza (same total value!) */}
    <g transform="translate(298, 95)">
      <circle cx="0" cy="0" r="46" fill="#93C5FD" stroke="#0F172A" strokeWidth="2.6" />
      <line x1="-46" y1="0" x2="46" y2="0" stroke="#0F172A" strokeWidth="2.2" />
      <line x1="0" y1="-46" x2="0" y2="46" stroke="#0F172A" strokeWidth="2.2" />
      <text x="0" y="68" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">2 Shares × Rs. 500 = Rs. 1,000</text>
    </g>
    <text x="88" y="163" textAnchor="middle" fill="#64748B" fontFamily="Geist Mono, monospace" fontWeight="600" fontSize="9.5">Same total value</text>
    {/* Cash dividend coin */}
    <circle cx="394" cy="60" r="24" fill="#0B8A5E" stroke="#0F172A" strokeWidth="2.2" />
    <text x="394" y="66" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="18">₹</text>
    <text x="394" y="102" textAnchor="middle" fill="#086E4A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="8">DIVIDEND</text>
  </svg>
);

export const Chapter12EventsArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    {/* Calendar card */}
    <g transform="translate(56, 36)">
      <rect x="4" y="4" width="106" height="114" rx="10" fill="#0F172A" />
      <rect width="106" height="114" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
      <rect width="106" height="30" rx="10" fill="#2563EB" stroke="#0F172A" strokeWidth="2.4" />
      <text x="53" y="19" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">FEB 1</text>
      <text x="53" y="64" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="14">UNION</text>
      <text x="53" y="84" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="14">BUDGET</text>
    </g>
    {/* RBI Repo Rate Card */}
    <g transform="translate(184, 48)">
      <rect x="4" y="4" width="102" height="96" rx="10" fill="#0F172A" />
      <rect width="102" height="96" rx="10" fill="#FDE047" stroke="#0F172A" strokeWidth="2.4" />
      <text x="51" y="34" textAnchor="middle" fill="#0F172A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">RBI MPC</text>
      <text x="51" y="62" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="18">REPO %</text>
    </g>
    {/* Quarterly Earnings Card */}
    <g transform="translate(308, 36)">
      <rect x="4" y="4" width="102" height="114" rx="10" fill="#0F172A" />
      <rect width="102" height="114" rx="10" fill="#E9F7F1" stroke="#0F172A" strokeWidth="2.4" />
      <text x="51" y="30" textAnchor="middle" fill="#086E4A" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="9.5">Q1–Q4</text>
      <rect x="18" y="68" width="16" height="28" fill="#60A5FA" stroke="#0F172A" strokeWidth="1.6" />
      <rect x="43" y="54" width="16" height="42" fill="#2563EB" stroke="#0F172A" strokeWidth="1.6" />
      <rect x="68" y="42" width="16" height="54" fill="#0B8A5E" stroke="#0F172A" strokeWidth="1.6" />
    </g>
  </svg>
);

export const Chapter13StartArt: React.FC = () => (
  <svg viewBox="0 0 460 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
    <rect width="460" height="190" fill="#FBFBF8" />
    <g transform="translate(106, 20)">
      <rect x="4" y="5" width="248" height="150" rx="12" fill="#0F172A" />
      <rect width="248" height="150" rx="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
      <text x="22" y="28" fill="#2563EB" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">LAUNCH CHECKLIST</text>
      {[
        ['PAN + Aadhaar KYC', 48],
        ['SEBI-registered broker', 78],
        ['First calm Rs. 1,000 SIP', 108],
        ['Read contract note once', 132],
      ].map(([label, y]) => (
        <g key={String(label)} transform={`translate(22, ${Number(y) - 10})`}>
          <rect width="16" height="16" rx="4" fill="#E9F7F1" stroke="#0B8A5E" strokeWidth="2" />
          <path d="M4 8 L7 11 L12 5" stroke="#0B8A5E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="26" y="12" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="600" fontSize="12.5">{label}</text>
        </g>
      ))}
    </g>
  </svg>
);
