import React from 'react';
import type { ModuleItem } from '../../types/cms';

/**
 * Isometric module card illustrations echoing Reference Image 2:
 * - Module 1 (active featured): Bold confident green background + chunky white ₹ cube
 *   surrounded by a diamond ring of cute pastel mini-cubes with dot eyes!
 * - Coming soon modules: Clean white background with crisp isometric ink objects.
 */
const MiniCube: React.FC<{
  x: number;
  y: number;
  top: string;
  left: string;
  right: string;
}> = ({ x, y, top, left, right }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Top diamond */}
    <polygon
      points="20,0 40,11 20,22 0,11"
      fill={top}
      stroke="#0B1628"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Left face */}
    <polygon
      points="0,11 20,22 20,42 0,31"
      fill={left}
      stroke="#0B1628"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Right face */}
    <polygon
      points="20,22 40,11 40,31 20,42"
      fill={right}
      stroke="#0B1628"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Adorable dot eyes */}
    <circle cx="8" cy="24" r="1.9" fill="#0B1628" />
    <circle cx="14" cy="27" r="1.9" fill="#0B1628" />
  </g>
);

export const Module1Art: React.FC = () => (
  <svg
    viewBox="0 0 380 270"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain' }}
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
  >
    <rect width="380" height="270" fill="#2563EB" />
    {/* Subtle grid dots inside green field */}
    <g opacity="0.18">
      <circle cx="38" cy="34" r="2" fill="#FFFFFF" />
      <circle cx="342" cy="40" r="2" fill="#FFFFFF" />
      <circle cx="32" cy="236" r="2" fill="#FFFFFF" />
      <circle cx="346" cy="230" r="2" fill="#FFFFFF" />
    </g>

    {/* Back row cute mini-cubes */}
    <MiniCube x={170} y={24} top="#C4B5FD" left="#EDE9FE" right="#DDD6FE" />
    <MiniCube x={122} y={50} top="#FDBA74" left="#FFEDD5" right="#FED7AA" />
    <MiniCube x={218} y={50} top="#93C5FD" left="#EFF6FF" right="#DBEAFE" />
    <MiniCube x={74} y={76} top="#FDE047" left="#FEFCE8" right="#FEF08A" />
    <MiniCube x={266} y={76} top="#86EFAC" left="#F0FDF4" right="#BBF7D0" />

    {/* Side mini-cubes */}
    <MiniCube x={74} y={134} top="#C4B5FD" left="#F5F3FF" right="#DDD6FE" />
    <MiniCube x={266} y={134} top="#FDE047" left="#FEFCE8" right="#FEF08A" />

    {/* Centerpiece chunky white ₹ cube */}
    <g transform="translate(132, 72)">
      {/* Base shadow */}
      <polygon points="58,128 116,96 116,104 58,136 0,104 0,96" fill="#1E3A8A" />
      {/* Top soft sky cap */}
      <polygon
        points="58,0 116,32 58,64 0,32"
        fill="#BFDBFE"
        stroke="#0B1628"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Left white face */}
      <polygon
        points="0,32 58,64 58,128 0,96"
        fill="#FFFFFF"
        stroke="#0B1628"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Yellow stripe */}
      <polygon
        points="0,68 58,100 58,116 0,84"
        fill="#FDE047"
        stroke="#0B1628"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Right off-white face */}
      <polygon
        points="58,64 116,32 116,96 58,128"
        fill="#EFF6FF"
        stroke="#0B1628"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <text
        x="0"
        y="0"
        textAnchor="middle"
        fill="#0B1628"
        fontFamily="Geist, sans-serif"
        fontWeight="700"
        fontSize="44"
        transform="translate(29, 92) skewY(28)"
      >
        ₹
      </text>
      {/* Cute subtle badge dot eyes on right face */}
      <circle cx="80" cy="82" r="3.2" fill="#0B1628" />
      <circle cx="96" cy="73" r="3.2" fill="#0B1628" />
    </g>

    {/* Front row cute mini-cubes */}
    <MiniCube x={122} y={178} top="#6EE7B7" left="#ECFDF5" right="#A7F3D0" />
    <MiniCube x={218} y={178} top="#FDBA74" left="#FFF7ED" right="#FED7AA" />
    <MiniCube x={170} y={204} top="#93C5FD" left="#EFF6FF" right="#DBEAFE" />
  </svg>
);

export const TechnicalArt: React.FC = () => (
  <svg viewBox="0 0 280 185" fill="none" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
    <rect width="280" height="185" fill="#FBFBF8" />
    {/* Isometric retro desktop monitor + green candlestick chart */}
    <g transform="translate(66, 20)">
      {/* Keyboard base */}
      <polygon points="8,118 82,82 146,120 72,156" fill="#E7E0CE" stroke="#0B1628" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="8,118 72,156 72,164 8,126" fill="#CFC6B0" stroke="#0B1628" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="72,156 146,120 146,128 72,164" fill="#B8AF99" stroke="#0B1628" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Mini key rows */}
      <line x1="28" y1="118" x2="78" y2="94" stroke="#0B1628" strokeWidth="2" strokeDasharray="6 4" />
      <line x1="40" y1="126" x2="90" y2="102" stroke="#0B1628" strokeWidth="2" strokeDasharray="6 4" />
      <line x1="52" y1="134" x2="102" y2="110" stroke="#0B1628" strokeWidth="2" strokeDasharray="6 4" />
      {/* Monitor body */}
      <polygon points="48,14 114,48 114,104 48,70" fill="#F5EFE0" stroke="#0B1628" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="48,14 96,-6 156,24 114,48" fill="#FFFDF6" stroke="#0B1628" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="114,48 156,24 156,82 114,104" fill="#DDD4BE" stroke="#0B1628" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Dark navy screen */}
      <polygon points="56,28 106,53 106,92 56,67" fill="#0B1628" stroke="#0B1628" strokeWidth="2" strokeLinejoin="round" />
      {/* Bright green trend curve inside screen */}
      <polyline points="62,62 72,56 80,66 90,54 100,59" stroke="#22C58B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="100" cy="59" r="2.8" fill="#FDE047" />
    </g>
  </svg>
);

export const FundamentalArt: React.FC = () => (
  <svg viewBox="0 0 280 185" fill="none" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
    <rect width="280" height="185" fill="#FBFBF8" />
    <g transform="translate(56, 22)">
      {/* Isometric ledger/server tower */}
      <polygon points="94,16 146,-6 184,18 132,40" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="94,16 132,40 132,126 94,102" fill="#E2E8F0" stroke="#0B1628" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="132,40 184,18 184,104 132,126" fill="#CBD5E1" stroke="#0B1628" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Slots */}
      <line x1="102" y1="36" x2="124" y2="50" stroke="#0B1628" strokeWidth="2.2" />
      <line x1="102" y1="54" x2="124" y2="68" stroke="#0B1628" strokeWidth="2.2" />
      <line x1="102" y1="72" x2="124" y2="86" stroke="#0B1628" strokeWidth="2.2" />
      {/* Floating bar-chart report card */}
      <rect x="24" y="68" width="76" height="58" rx="4" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2.4" />
      <rect x="34" y="98" width="10" height="18" fill="#0B8A5E" stroke="#0B1628" strokeWidth="1.6" />
      <rect x="49" y="88" width="10" height="28" fill="#FDE047" stroke="#0B1628" strokeWidth="1.6" />
      <rect x="64" y="80" width="10" height="36" fill="#0B8A5E" stroke="#0B1628" strokeWidth="1.6" />
      <rect x="79" y="92" width="10" height="24" fill="#93C5FD" stroke="#0B1628" strokeWidth="1.6" />
      {/* Magnifier hovering above left */}
      <circle cx="48" cy="40" r="19" fill="#E6F6EF" stroke="#0B1628" strokeWidth="2.4" />
      <line x1="62" y1="53" x2="76" y2="66" stroke="#0B1628" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M40 34 Q48 28 56 34" stroke="#0B8A5E" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </g>
  </svg>
);

export const FuturesArt: React.FC = () => (
  <svg viewBox="0 0 280 185" fill="none" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
    <rect width="280" height="185" fill="#FBFBF8" />
    <g transform="translate(68, 28)">
      {/* Isometric contract cube + calendar header */}
      <polygon points="0,48 72,14 144,48 72,82" fill="#FED7AA" stroke="#0B1628" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="0,48 72,82 72,126 0,92" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2.4" strokeLinejoin="round" />
      <polygon points="72,82 144,48 144,92 72,126" fill="#E2E8F0" stroke="#0B1628" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Ribbon */}
      <text x="72" y="54" textAnchor="middle" fill="#0B1628" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="15">
        FUT · 30D
      </text>
      {/* Calendar rings */}
      <circle cx="46" cy="24" r="5" fill="#0B8A5E" stroke="#0B1628" strokeWidth="2" />
      <circle cx="98" cy="24" r="5" fill="#0B8A5E" stroke="#0B1628" strokeWidth="2" />
      {/* Forward arrow */}
      <path d="M22 84 L54 99 M44 89 L55 100 L42 104" stroke="#0B8A5E" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

export const OptionsArt: React.FC = () => (
  <svg viewBox="0 0 280 185" fill="none" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
    <rect width="280" height="185" fill="#FBFBF8" />
    <g transform="translate(52, 26)">
      {/* Payoff card */}
      <rect x="20" y="14" width="136" height="106" rx="8" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2.4" />
      {/* Axis line */}
      <line x1="34" y1="84" x2="142" y2="84" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
      {/* Hockey-stick call payoff */}
      <polyline points="36,92 84,92 134,34" stroke="#0B8A5E" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Strike point dot */}
      <circle cx="84" cy="92" r="5.5" fill="#FDE047" stroke="#0B1628" strokeWidth="2.2" />
      {/* Floating tag */}
      <rect x="98" y="8" width="60" height="24" rx="4" fill="#DDD6FE" stroke="#0B1628" strokeWidth="2" />
      <text x="128" y="24" textAnchor="middle" fill="#0B1628" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="11">
        CALL
      </text>
      <rect x="10" y="96" width="54" height="24" rx="4" fill="#E6F6EF" stroke="#0B1628" strokeWidth="2" />
      <text x="37" y="112" textAnchor="middle" fill="#0B1628" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="11">
        PUT
      </text>
    </g>
  </svg>
);

export const Module2Art: React.FC = () => (
  <svg
    viewBox="0 0 380 270"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain' }}
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
  >
    <rect width="380" height="270" fill="#1D4ED8" />
    {/* Soft decorative geometric dots */}
    <circle cx="44" cy="40" r="3" fill="#93C5FD" opacity="0.5" />
    <circle cx="336" cy="46" r="3" fill="#FDE047" opacity="0.6" />
    <circle cx="48" cy="226" r="2.5" fill="#A7F3D0" opacity="0.6" />
    {/* Mutual fund pooled pie card */}
    <g transform="translate(52, 56)">
      <rect x="4" y="5" width="136" height="156" rx="14" fill="#0F172A" />
      <rect width="136" height="156" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
      <circle cx="68" cy="64" r="38" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2.4" />
      <path d="M68 64 L68 26 A38 38 0 0 1 102 80 Z" fill="#2563EB" stroke="#0F172A" strokeWidth="2" />
      <path d="M68 64 L102 80 A38 38 0 0 1 42 92 Z" fill="#0B8A5E" stroke="#0F172A" strokeWidth="2" />
      <path d="M68 64 L42 92 A38 38 0 0 1 68 26 Z" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
      <circle cx="68" cy="64" r="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <text x="68" y="128" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="13">MUTUAL</text>
      <text x="68" y="144" textAnchor="middle" fill="#2563EB" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">FUNDS</text>
    </g>
    {/* Stock fundamentals bar card */}
    <g transform="translate(206, 44)">
      <rect x="4" y="5" width="128" height="174" rx="14" fill="#0F172A" />
      <rect width="128" height="174" rx="14" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.8" />
      <rect x="16" y="18" width="96" height="24" rx="6" fill="#0B8A5E" stroke="#0F172A" strokeWidth="2" />
      <text x="64" y="34" textAnchor="middle" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="10">P/E · P/B</text>
      <rect x="20" y="96" width="18" height="36" rx="3" fill="#93C5FD" stroke="#0F172A" strokeWidth="2" />
      <rect x="48" y="76" width="18" height="56" rx="3" fill="#FDE047" stroke="#0F172A" strokeWidth="2" />
      <rect x="76" y="58" width="18" height="74" rx="3" fill="#0B8A5E" stroke="#0F172A" strokeWidth="2" />
      <text x="64" y="156" textAnchor="middle" fill="#0F172A" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="13">STOCKS</text>
    </g>
  </svg>
);

export const ModuleIllustration: React.FC<{ artKey: ModuleItem['illustrationKey'] }> = ({
  artKey,
}) => {
  switch (artKey) {
    case 'module-1':
      return <Module1Art />;
    case 'module-2':
      return <Module2Art />;
    case 'technical':
      return <TechnicalArt />;
    case 'fundamental':
      return <FundamentalArt />;
    case 'futures':
      return <FuturesArt />;
    case 'options':
      return <OptionsArt />;
  }
};
