import React from 'react';

/**
 * Monochrome editorial ink caricature illustration mirroring Reference Image 3:
 * Crisp black-ink line-art learners climbing 4 ascending stark stepped pedestals
 * with solid deep-navy side shadows, floating circular icon badges, and a
 * confident investor holding a ₹ progress sign at the top.
 */
export const HowItWorksCaricature: React.FC<{ className?: string }> = ({
  className,
}) => (
  <svg
    className={className}
    viewBox="0 0 560 440"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Editorial ink caricature of four learners climbing steps from reading a chapter, taking a quiz, tracking progress, to becoming a confident investor"
  >
    {/* === Floating circular icon badges above steps === */}
    {/* Badge 1: Open book */}
    <g transform="translate(154, 118)">
      <circle cx="24" cy="24" r="22" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" />
      <path d="M13 18C16 16 21 16 24 19V31C21 28 16 28 13 30V18Z" stroke="#0B1628" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M35 18C32 16 27 16 24 19V31C27 28 32 28 35 30V18Z" stroke="#0B1628" strokeWidth="1.8" strokeLinejoin="round" />
    </g>
    {/* Badge 2: Checkmark */}
    <g transform="translate(198, 86)">
      <circle cx="24" cy="24" r="22" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" />
      <path d="M14 24.5L21 31L35 17" stroke="#0B8A5E" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {/* Badge 3: Rising bars */}
    <g transform="translate(268, 48)">
      <circle cx="24" cy="24" r="22" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" />
      <rect x="14" y="25" width="5" height="9" fill="#0B1628" />
      <rect x="21.5" y="20" width="5" height="14" fill="#0B1628" />
      <rect x="29" y="14" width="5" height="20" fill="#0B8A5E" />
    </g>

    {/* === Character 1 (standing on step 1, reading a chapter book) === */}
    <g transform="translate(36, 214)">
      {/* Hair & head */}
      <circle cx="34" cy="20" r="10.5" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" />
      <path d="M24 17C24 9 43 7 44 17C38 14 30 14 24 17Z" fill="#0B1628" />
      <circle cx="31" cy="21" r="1.1" fill="#0B1628" />
      <circle cx="37" cy="21" r="1.1" fill="#0B1628" />
      <path d="M32 25Q34 27 37 25" stroke="#0B1628" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      {/* Torso jacket */}
      <path d="M20 34H48L52 84H16L20 34Z" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" strokeLinejoin="round" />
      <line x1="34" y1="34" x2="34" y2="84" stroke="#0B1628" strokeWidth="1.8" />
      {/* Open book held outward */}
      <path d="M52 50L78 44V68L52 74V50Z" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" strokeLinejoin="round" />
      <line x1="65" y1="47" x2="65" y2="71" stroke="#0B1628" strokeWidth="1.8" />
      {/* Legs */}
      <path d="M20 84L18 142H29L33 102L39 142H50L48 84Z" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" strokeLinejoin="round" />
      {/* Shoes */}
      <path d="M16 142H31V148C26 149 18 149 16 142Z" fill="#0B1628" />
      <path d="M37 142H52V148C47 149 39 149 37 142Z" fill="#0B1628" />
    </g>

    {/* === Character 2 (on step 2, taking the quiz with pencil & clipboard) === */}
    <g transform="translate(126, 166)">
      {/* Flowing dark hair silhouette */}
      <path d="M22 24C10 26 2 44 10 62C18 68 38 66 44 50C46 34 38 14 24 20Z" fill="#0B1628" />
      <circle cx="38" cy="22" r="10.5" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" />
      <path d="M28 19C30 9 47 9 48 19C42 16 33 16 28 19Z" fill="#0B1628" />
      {/* Shirt */}
      <path d="M26 36H52L58 84H22L26 36Z" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" strokeLinejoin="round" />
      {/* Dark trousers stepping up */}
      <path d="M22 84H56L62 146H49L40 102L26 146H12L22 84Z" fill="#0B1628" />
      {/* Clipboard held up */}
      <rect x="58" y="40" width="22" height="28" rx="2" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" />
      <path d="M62 49L65 52L70 47" stroke="#0B8A5E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="62" y1="58" x2="75" y2="58" stroke="#0B1628" strokeWidth="1.6" />
      <line x1="62" y1="63" x2="72" y2="63" stroke="#0B1628" strokeWidth="1.6" />
      {/* Shoes */}
      <rect x="10" y="144" width="17" height="6" rx="2" fill="#FFFFFF" stroke="#0B1628" strokeWidth="1.8" />
      <rect x="49" y="144" width="18" height="6" rx="2" fill="#FFFFFF" stroke="#0B1628" strokeWidth="1.8" />
    </g>

    {/* === Character 3 (on step 3, reviewing growth & stepping upward) === */}
    <g transform="translate(260, 122)">
      <circle cx="34" cy="21" r="10.5" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" />
      {/* Crisp cap/hair */}
      <path d="M24 18C24 8 44 8 44 18C38 15 30 15 24 18Z" fill="#0B1628" />
      <circle cx="36" cy="22" r="1.1" fill="#0B1628" />
      {/* Torso */}
      <path d="M20 35H48L54 88H14L20 35Z" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" strokeLinejoin="round" />
      {/* Arm gesturing to confident top step */}
      <path d="M48 44L72 28" stroke="#0B1628" strokeWidth="2.4" strokeLinecap="round" />
      {/* Dark pocket strap */}
      <path d="M28 35V62H44V35" stroke="#0B1628" strokeWidth="1.8" fill="none" />
      {/* Trousers */}
      <path d="M18 88H50L48 140H36L34 108L28 140H16L18 88Z" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" strokeLinejoin="round" />
      <rect x="14" y="138" width="16" height="6" rx="2" fill="#0B1628" />
      <rect x="35" y="138" width="17" height="6" rx="2" fill="#0B1628" />
    </g>

    {/* === Character 4 (top step, holding framed ₹ & 5-star badge!) === */}
    <g transform="translate(388, 36)">
      {/* Framed plaque held left */}
      <rect x="-44" y="-12" width="80" height="46" rx="4" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2.2" />
      <text x="-4" y="10" textAnchor="middle" fill="#0B1628" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="9.5" letterSpacing="0.3">
        MONEY JOURNEY
      </text>
      <text x="-4" y="26" textAnchor="middle" fill="#0B8A5E" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="13">
        ★ ★ ★ ★ ★
      </text>

      {/* Hair & head */}
      <path d="M48 10C40 12 36 28 42 36C48 30 58 28 66 36C72 28 68 12 58 10Z" fill="#0B1628" />
      <circle cx="54" cy="24" r="10.5" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" />
      <circle cx="51" cy="24" r="1.1" fill="#0B1628" />
      <circle cx="57" cy="24" r="1.1" fill="#0B1628" />
      {/* Black sweater top */}
      <path d="M38 38H70L76 80H32L38 38Z" fill="#0B1628" />
      {/* Reaching left arm holding plaque */}
      <path d="M38 46L18 32" stroke="#0B1628" strokeWidth="6" strokeLinecap="round" />
      {/* Right arm holding small ₹ card */}
      <rect x="68" y="54" width="24" height="30" rx="2" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" />
      <text x="80" y="75" textAnchor="middle" fill="#0B8A5E" fontFamily="Geist, sans-serif" fontWeight="700" fontSize="18">
        ₹
      </text>
      {/* Crisp wide-leg white trousers */}
      <path d="M36 80H72L78 158H58L54 114L48 158H28L36 80Z" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2" strokeLinejoin="round" />
      <rect x="26" y="156" width="22" height="6" rx="2" fill="#0B1628" />
      <rect x="57" y="156" width="22" height="6" rx="2" fill="#0B1628" />
    </g>

    {/* === Four Ascending Stepped Pedestals (solid ink side shadows) === */}
    {/* Step 1 */}
    <rect x="26" y="362" width="12" height="58" fill="#0B1628" />
    <rect x="38" y="362" width="76" height="58" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2.2" />
    <text x="76" y="396" textAnchor="middle" fill="#0B1628" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="13">01</text>

    {/* Step 2 */}
    <rect x="114" y="316" width="38" height="104" fill="#0B1628" />
    <rect x="152" y="316" width="90" height="104" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2.2" />
    <text x="197" y="372" textAnchor="middle" fill="#0B1628" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="14">02</text>

    {/* Step 3 */}
    <rect x="242" y="266" width="46" height="154" fill="#0B1628" />
    <rect x="288" y="266" width="90" height="154" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2.2" />
    <text x="333" y="346" textAnchor="middle" fill="#0B1628" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="15">03</text>

    {/* Step 4 */}
    <rect x="378" y="198" width="54" height="222" fill="#0B1628" />
    <rect x="432" y="198" width="102" height="222" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2.2" />
    <text x="483" y="312" textAnchor="middle" fill="#0B8A5E" fontFamily="Geist Mono, monospace" fontWeight="700" fontSize="18">₹</text>

    {/* Baseline ground line */}
    <line x1="16" y1="420" x2="546" y2="420" stroke="#0B1628" strokeWidth="2.4" />
  </svg>
);
