import React from 'react';

/**
 * Wide editorial scene mirroring the Accelvia hero composition:
 * warm golden window light on the left, bright tall minimalist window behind right,
 * sleek dark charcoal sofa, and a thoughtful man in a hoodie resting his chin on
 * his hand looking down at his silver laptop.
 */
export const HeroManScene: React.FC = () => (
  <svg
    className="ac-hero-scene-svg"
    viewBox="0 0 1440 760"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="acWallGrad" x1="0%" y1="0%" x2="100%" y2="85%">
        <stop offset="0%" stopColor="#3B2B1B" />
        <stop offset="32%" stopColor="#7A5B3A" />
        <stop offset="56%" stopColor="#C8C4BE" />
        <stop offset="82%" stopColor="#F1F5F9" />
        <stop offset="100%" stopColor="#CBD5E1" />
      </linearGradient>
      <radialGradient id="acAmberGlow" cx="28%" cy="22%" r="48%">
        <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.65" />
        <stop offset="45%" stopColor="#B45309" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#1E1B18" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="acWindowLight" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
        <stop offset="65%" stopColor="#E2E8F0" stopOpacity="0.86" />
        <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.6" />
      </linearGradient>
      <linearGradient id="acSofaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#333A48" />
        <stop offset="55%" stopColor="#1B2230" />
        <stop offset="100%" stopColor="#0D121C" />
      </linearGradient>
      <linearGradient id="acHoodieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#64748B" />
        <stop offset="48%" stopColor="#3D4657" />
        <stop offset="100%" stopColor="#1C2230" />
      </linearGradient>
      <linearGradient id="acSkinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F6D0B1" />
        <stop offset="65%" stopColor="#DCA47E" />
        <stop offset="100%" stopColor="#B07A57" />
      </linearGradient>
      <linearGradient id="acHairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7C5A3C" />
        <stop offset="100%" stopColor="#2D1E14" />
      </linearGradient>
      <linearGradient id="acLaptopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#94A3B8" />
        <stop offset="55%" stopColor="#E2E8F0" />
        <stop offset="100%" stopColor="#64748B" />
      </linearGradient>
      <filter id="acSoftBlur" x="-15%" y="-15%" width="130%" height="130%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
    </defs>

    {/* Base room wall */}
    <rect width="1440" height="760" fill="url(#acWallGrad)" />

    {/* Warm amber curtain glow on left */}
    <rect x="260" y="-20" width="230" height="520" fill="#B45309" opacity="0.52" filter="url(#acSoftBlur)" />
    <rect width="1440" height="760" fill="url(#acAmberGlow)" />

    {/* Bright minimalist tall window behind sofa */}
    <rect x="520" y="0" width="760" height="440" fill="url(#acWindowLight)" />
    {/* Soft window frame mullions */}
    <rect x="650" y="0" width="22" height="440" fill="#8B5E3C" opacity="0.65" />
    <rect x="960" y="0" width="18" height="440" fill="#94A3B8" opacity="0.45" />
    <rect x="520" y="295" width="760" height="18" fill="#64748B" opacity="0.35" />

    {/* Dark modern sofa back & cushions */}
    <path
      d="M520 420 Q720 398 1180 412 L1320 426 L1320 760 L480 760 L492 465 Z"
      fill="url(#acSofaGrad)"
    />
    {/* Sofa right armrest / foreground depth */}
    <path
      d="M785 462 Q940 448 1140 468 Q1168 472 1172 510 L1182 760 L772 760 Z"
      fill="#111621"
      opacity="0.96"
    />
    {/* Left sofa backrest highlight */}
    <path
      d="M518 424 Q680 404 940 416 L942 460 L514 470 Z"
      fill="#475569"
      opacity="0.35"
    />

    {/* Thoughtful Man in Charcoal Hoodie sitting right-of-center */}
    <g transform="translate(560, 224)">
      {/* Legs / dark pants */}
      <path
        d="M210 290 C268 278 345 276 382 308 C412 334 416 420 418 536 L264 536 C262 460 250 385 210 342 Z"
        fill="#0F1521"
      />

      {/* Silver Laptop in front on lap / table */}
      <g transform="translate(36, 286)">
        <polygon points="0,34 156,28 190,48 20,56" fill="url(#acLaptopGrad)" />
        <polygon points="0,34 20,56 18,62 0,40" fill="#475569" />
        {/* Laptop subtle screen glow */}
        <polygon points="20,52 178,44 156,30 8,36" fill="#CBD5E1" opacity="0.5" />
        <ellipse cx="90" cy="40" rx="58" ry="10" fill="#FFFFFF" opacity="0.4" />
      </g>

      {/* Back left arm reaching gently toward laptop */}
      <path
        d="M222 146 C176 196 142 238 118 286 L154 298 C184 252 214 222 256 184 Z"
        fill="#2E3646"
      />
      {/* Hand resting on laptop */}
      <ellipse cx="118" cy="296" rx="22" ry="11" transform="rotate(-10 118 296)" fill="url(#acSkinGrad)" />

      {/* Hoodie torso */}
      <path
        d="M228 118 C272 96 346 112 372 174 C394 228 386 286 356 322 L198 318 C198 250 202 162 228 118 Z"
        fill="url(#acHoodieGrad)"
      />
      {/* Hoodie collar fold & subtle light rim */}
      <path
        d="M228 118 C264 102 314 106 344 134 C310 156 268 158 236 148 Z"
        fill="#475569"
      />
      {/* Hoodie shoulder daylight highlight */}
      <path
        d="M234 118 C258 106 286 106 312 114"
        stroke="#CBD5E1"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Right forearm bent up supporting chin */}
      <path
        d="M312 166 C296 226 244 268 202 276 C188 278 182 262 192 250 L234 198 L258 152 Z"
        fill="#333C4D"
      />
      {/* Forearm upward to chin */}
      <path
        d="M214 254 L234 156 L262 164 L240 264 Z"
        fill="#434E63"
      />

      {/* Neck */}
      <path
        d="M218 106 L252 104 L256 142 L214 140 Z"
        fill="url(#acSkinGrad)"
      />

      {/* Thoughtful Head (profile facing left toward laptop) */}
      <g transform="translate(178, 34)">
        {/* Face profile */}
        <path
          d="M26 22 C44 6 82 10 92 40 C98 62 90 92 70 100 C54 106 34 104 26 92 C20 82 16 74 12 68 C9 62 16 56 18 52 C14 44 16 30 26 22 Z"
          fill="url(#acSkinGrad)"
        />
        {/* Nose & soft eyebrow shadow */}
        <path d="M18 56 L10 66 L18 70" fill="#D59A73" />
        <path d="M22 48 Q30 46 36 50" stroke="#4A3222" strokeWidth="3" strokeLinecap="round" />
        {/* Focused eye looking down at laptop */}
        <circle cx="28" cy="56" r="2.6" fill="#1E1B18" />
        {/* Ear */}
        <ellipse cx="68" cy="60" rx="8" ry="12" fill="#D99E76" />
        {/* Styled short brown hair */}
        <path
          d="M20 34 C18 10 56 -4 88 14 C104 24 104 54 90 66 C86 48 80 34 62 34 C46 34 32 30 20 34 Z"
          fill="url(#acHairGrad)"
        />
        {/* Light beard / stubble jaw */}
        <path
          d="M18 76 C22 92 38 102 58 98 C50 92 36 86 18 76 Z"
          fill="#6B4F3A"
          opacity="0.35"
        />
      </g>

      {/* Hand resting under chin */}
      <ellipse cx="212" cy="144" rx="18" ry="12" transform="rotate(-18 212 144)" fill="url(#acSkinGrad)" />
    </g>

    {/* Subtle architectural diagonal blue light beam on far right */}
    <polygon
      points="980,0 1160,0 1320,760 1120,760"
      fill="#3B82F6"
      opacity="0.06"
    />
  </svg>
);
