import React from 'react';

/**
 * Hero isometric editorial cartoon desk scene inspired by Exhibit 99:
 * Thick uniform #0B1628 ink strokes, crisp flat fills, Indian stock market props
 * (chunky ₹ stamp block, IPO folder + magnifying glass, NSE ledger, BSE clipboard,
 * BUY tag, SIP sticky note with rising line, coffee mug, pencil, sparkles).
 */
export const HeroIsometric: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 780 420"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Isometric illustration of Indian stock market learning desk with rupee stamp, IPO folder, NSE and BSE documents, magnifying glass, BUY tag, and SIP notes"
  >
    {/* === Subtle floating 4-point sparkles === */}
    <path
      d="M148 82L152 94L164 98L152 102L148 114L144 102L132 98L144 94L148 82Z"
      fill="#DDD6FE"
      stroke="#0B1628"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M524 148L527.5 157.5L537 161L527.5 164.5L524 174L520.5 164.5L511 161L520.5 157.5L524 148Z"
      fill="#FDE047"
      stroke="#0B1628"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M358 34L361 42L369 45L361 48L358 56L355 48L347 45L355 42L358 34Z"
      fill="#A7F3D0"
      stroke="#0B1628"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />

    {/* === BSE Clipboard (top-right, floating slightly) === */}
    <g transform="translate(556, 70) rotate(5)">
      {/* Base shadow layer */}
      <polygon
        points="20,42 106,6 150,58 64,98"
        fill="#0B1628"
        opacity="0.92"
      />
      {/* Paper sheet */}
      <polygon
        points="16,38 102,2 146,54 60,94"
        fill="#FFFFFF"
        stroke="#0B1628"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Clip */}
      <polygon
        points="48,17 70,8 78,18 56,27"
        fill="#94A3B8"
        stroke="#0B1628"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Label BSE */}
      <text
        x="72"
        y="46"
        transform="rotate(-23 72 46)"
        fill="#0B1628"
        fontFamily="Geist, sans-serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="1"
      >
        BSE
      </text>
      {/* Ruled lines */}
      <line x1="48" y1="62" x2="112" y2="35" stroke="#0B1628" strokeWidth="2" strokeLinecap="round" />
      <line x1="56" y1="72" x2="120" y2="45" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      <line x1="65" y1="81" x2="115" y2="60" stroke="#0B8A5E" strokeWidth="2.2" strokeLinecap="round" />
    </g>

    {/* === Centerpiece Chunky Isometric ₹ Stamp Block === */}
    <g transform="translate(300, 36)">
      {/* Thick navy base plate */}
      <path
        d="M16 202 L124 260 C134 265 148 265 158 259 L232 215 C242 209 242 197 232 191 L126 135 L16 184 Z"
        fill="#0B1628"
      />
      {/* Soft top edge of base plate */}
      <path
        d="M16 190 L124 248 C134 253 148 253 158 247 L232 203 C242 197 242 185 232 179 L126 123 C116 118 102 118 92 124 L18 168 C8 174 8 185 16 190 Z"
        fill="#E2E8F0"
        stroke="#0B1628"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Label MOD-01 on base */}
      <text
        x="170"
        y="222"
        transform="rotate(-30 170 222)"
        fill="#475569"
        fontFamily="Geist Mono, monospace"
        fontWeight="600"
        fontSize="11"
        letterSpacing="0.8"
      >
        MOD-01
      </text>

      {/* Main chunky body front-left face */}
      <path
        d="M40 70 L132 118 L132 212 C132 219 124 223 118 219 L46 180 C41 177 40 172 40 166 Z"
        fill="#FFFFFF"
        stroke="#0B1628"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Yellow stripe wrapping front-left face */}
      <path
        d="M40 132 L132 180 L132 198 L40 150 Z"
        fill="#FDE047"
        stroke="#0B1628"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Main chunky body right face */}
      <path
        d="M132 118 L208 74 L208 168 C208 174 204 179 199 182 L132 219 Z"
        fill="#E6F6EF"
        stroke="#0B1628"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Yellow accent dash wrapping slightly on right face */}
      <path
        d="M132 180 L156 167 L156 185 L132 198 Z"
        fill="#FDE047"
        stroke="#0B1628"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Small cute dot eyes on right face! */}
      <circle cx="164" cy="144" r="3.4" fill="#0B1628" />
      <circle cx="182" cy="134" r="3.4" fill="#0B1628" />
      <path
        d="M169 149 Q175 152 180 144"
        stroke="#0B1628"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Top white rim */}
      <path
        d="M44 64 L112 24 C122 18 136 18 146 24 L204 58 C212 63 212 73 204 78 L136 118 C126 124 112 124 102 118 L44 84 C36 79 36 69 44 64 Z"
        fill="#FFFFFF"
        stroke="#0B1628"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Confident green inset cap on top */}
      <path
        d="M64 64 L114 35 C121 31 131 31 138 35 L184 62 C190 65 190 73 184 76 L134 105 C127 109 117 109 110 105 L64 78 C58 75 58 67 64 64 Z"
        fill="#0B8A5E"
        stroke="#0B1628"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Crisp highlight line on top cap */}
      <path
        d="M78 65 L118 42"
        stroke="#A7F3D0"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Bold ₹ symbol printed cleanly on front-left face */}
      <text
        x="0"
        y="0"
        textAnchor="middle"
        transform="translate(86, 158) skewY(27)"
        fill="#0B1628"
        fontFamily="Geist, sans-serif"
        fontWeight="700"
        fontSize="66"
      >
        ₹
      </text>
    </g>

    {/* === Lavender NSE Document Stack (right) === */}
    <g transform="translate(494, 210)">
      {/* Stack depth */}
      <polygon
        points="0,68 118,16 218,86 100,144"
        fill="#0B1628"
      />
      <polygon
        points="0,58 118,6 218,76 100,134"
        fill="#C4B5FD"
        stroke="#0B1628"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <polygon
        points="0,48 118,-4 218,66 100,124"
        fill="#DDD6FE"
        stroke="#0B1628"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Folder tab */}
      <polygon
        points="92,8 128,-8 148,6 112,22"
        fill="#C4B5FD"
        stroke="#0B1628"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <text
        x="52"
        y="68"
        transform="rotate(-24 52 68)"
        fill="#0B1628"
        fontFamily="Geist, sans-serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="1"
      >
        NSE
      </text>
      <line x1="68" y1="88" x2="152" y2="51" stroke="#0B1628" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="80" y1="98" x2="164" y2="61" stroke="#0B1628" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      <line x1="92" y1="108" x2="152" y2="81" stroke="#0B1628" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
    </g>

    {/* === Orange IPO Folder + Magnifying Glass (bottom center-left) === */}
    <g transform="translate(174, 210)">
      {/* Folder base shadow */}
      <polygon
        points="14,76 128,16 250,94 136,158"
        fill="#0B1628"
      />
      {/* Orange folder */}
      <polygon
        points="14,66 128,6 250,84 136,148"
        fill="#FB923C"
        stroke="#0B1628"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Top tab */}
      <polygon
        points="100,21 136,2 162,18 126,37"
        fill="#FDBA74"
        stroke="#0B1628"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <text
        x="68"
        y="68"
        transform="rotate(-27 68 68)"
        fill="#0B1628"
        fontFamily="Geist, sans-serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="1.2"
      >
        IPO
      </text>
      <line x1="80" y1="88" x2="156" y2="48" stroke="#0B1628" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="93" y1="98" x2="169" y2="58" stroke="#0B1628" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Magnifying glass resting diagonally on IPO folder */}
      <g transform="translate(112, 48)">
        <line
          x1="78"
          y1="44"
          x2="122"
          y2="72"
          stroke="#0B1628"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <line
          x1="78"
          y1="44"
          x2="122"
          y2="72"
          stroke="#334155"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <ellipse
          cx="46"
          cy="28"
          rx="36"
          ry="24"
          fill="#E0F2FE"
          fillOpacity="0.88"
          stroke="#0B1628"
          strokeWidth="5.5"
        />
        <ellipse
          cx="46"
          cy="28"
          rx="29"
          ry="18"
          fill="none"
          stroke="#64748B"
          strokeWidth="1.5"
        />
        <path
          d="M28 20 Q42 12 58 17"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
    </g>

    {/* === Mint BUY Price Tag (lower right) === */}
    <g transform="translate(462, 294)">
      <polygon points="0,34 62,2 108,36 46,72" fill="#0B1628" />
      <polygon
        points="0,28 62,-4 108,30 46,66"
        fill="#6EE7B7"
        stroke="#0B1628"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="84" cy="30" r="6" fill="#FFFFFF" stroke="#0B1628" strokeWidth="2.2" />
      <text
        x="24"
        y="40"
        transform="rotate(-28 24 40)"
        fill="#0B1628"
        fontFamily="Geist Mono, monospace"
        fontWeight="700"
        fontSize="16"
        letterSpacing="1.5"
      >
        BUY
      </text>
    </g>

    {/* === Yellow SIP Sticky Note with Tiny Chart === */}
    <g transform="translate(360, 314)">
      <polygon points="0,32 62,2 118,40 56,74" fill="#0B1628" />
      <polygon
        points="0,26 62,-4 118,34 56,68"
        fill="#FDE047"
        stroke="#0B1628"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <text
        x="24"
        y="36"
        transform="rotate(-26 24 36)"
        fill="#0B1628"
        fontFamily="Geist, sans-serif"
        fontWeight="700"
        fontSize="17"
        letterSpacing="1"
      >
        SIP
      </text>
      <polyline
        points="42,50 62,40 72,44 96,26"
        stroke="#0B8A5E"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>

    {/* === White NIFTY Note Card (left bottom) === */}
    <g transform="translate(72, 294)">
      <polygon points="0,56 76,20 144,64 68,104" fill="#0B1628" />
      <polygon
        points="0,48 76,12 144,56 68,96"
        fill="#FFFFFF"
        stroke="#0B1628"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <text
        x="34"
        y="65"
        transform="rotate(-25 34 65)"
        fill="#0B1628"
        fontFamily="Geist Mono, monospace"
        fontWeight="700"
        fontSize="12"
        letterSpacing="0.5"
      >
        NIFTY 50
      </text>
      <line x1="58" y1="74" x2="108" y2="50" stroke="#0B8A5E" strokeWidth="2.4" strokeLinecap="round" />
    </g>

    {/* === Charming Blue Coffee Mug === */}
    <g transform="translate(242, 306)">
      {/* Mug handle */}
      <path
        d="M52 24 C66 24 68 46 52 46"
        stroke="#0B1628"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      {/* Mug body */}
      <path
        d="M8 18 L8 54 C8 66 52 66 52 54 L52 18 Z"
        fill="#3B82F6"
        stroke="#0B1628"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Rim */}
      <ellipse
        cx="30"
        cy="18"
        rx="22"
        ry="10"
        fill="#93C5FD"
        stroke="#0B1628"
        strokeWidth="2.4"
      />
      {/* Coffee inside */}
      <ellipse cx="30" cy="19" rx="16" ry="6.5" fill="#451A03" />
    </g>

    {/* === Yellow Pencil === */}
    <g transform="translate(306, 366) rotate(24)">
      <rect x="0" y="0" width="16" height="12" rx="3" fill="#F9A8D4" stroke="#0B1628" strokeWidth="2" />
      <rect x="14" y="0" width="8" height="12" fill="#CBD5E1" stroke="#0B1628" strokeWidth="2" />
      <rect x="22" y="0" width="76" height="12" fill="#FDE047" stroke="#0B1628" strokeWidth="2" />
      <line x1="22" y1="6" x2="98" y2="6" stroke="#EAB308" strokeWidth="1.8" />
      <polygon points="98,0 116,6 98,12" fill="#FED7AA" stroke="#0B1628" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="109,3.7 116,6 109,8.3" fill="#0B1628" />
    </g>
  </svg>
);
