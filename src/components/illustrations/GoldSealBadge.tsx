import React from 'react';

interface GoldSealBadgeProps {
  lines: string[];
  ringText: string;
  size?: number;
}

/**
 * 8-point metallic gold starburst seal badge with circular repeating textPath
 * and bold tilted center copy.
 */
export const GoldSealBadge: React.FC<GoldSealBadgeProps> = ({
  lines,
  ringText,
  size = 112,
}) => {
  const safeId = ringText.replace(/[^a-z0-9]/gi, '').toLowerCase() || 'seal';
  const ringId = `gold-seal-ring-${safeId}`;
  const gradId = `gold-seal-grad-${safeId}`;
  const repeatRing = `${ringText}  //  ${ringText}  //  ${ringText}  //  `;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="gold-seal-svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#FFF3B0" />
          <stop offset="42%" stopColor="#E6BD47" />
          <stop offset="78%" stopColor="#C99722" />
          <stop offset="100%" stopColor="#A97912" />
        </radialGradient>
        <path
          id={ringId}
          d="M 70,70 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
        />
      </defs>

      {/* 8-point starburst formed by two overlapping squares (0° and 45°) */}
      <g>
        <rect
          x="22"
          y="22"
          width="96"
          height="96"
          fill={`url(#${gradId})`}
        />
        <rect
          x="22"
          y="22"
          width="96"
          height="96"
          transform="rotate(45 70 70)"
          fill={`url(#${gradId})`}
        />
      </g>

      {/* Circular repeating outer micro-text ring */}
      <text
        fill="#3A2108"
        fontFamily="Geist Mono, monospace"
        fontSize="6.6"
        fontWeight="600"
        letterSpacing="0.9"
      >
        <textPath href={`#${ringId}`} startOffset="0%">
          {repeatRing}
        </textPath>
      </text>

      {/* Bold slightly tilted center text stack */}
      <g transform="rotate(-10 70 70)">
        {lines.map((line, idx) => {
          const total = lines.length;
          const lineGap = total === 3 ? 13 : 15;
          const startY = 70 - ((total - 1) * lineGap) / 2 + 5;
          return (
            <text
              key={`${line}-${idx}`}
              x="70"
              y={startY + idx * lineGap}
              textAnchor="middle"
              fill="#2B1605"
              fontFamily="Geist, sans-serif"
              fontSize={total === 3 ? 12.5 : 14}
              fontWeight="800"
              letterSpacing="-0.3"
            >
              {line}
            </text>
          );
        })}
      </g>
    </svg>
  );
};
