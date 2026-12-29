import React from 'react';

/**
 * Geometric "MM" (Money Matters) logo mark in confident fintech blue (`var(--accent)`),
 * matching the stepped left block, flat-topped plateaus, rounded arch cutouts,
 * and slanted right legs of the reference mark.
 */
export const InvestoLogoMark: React.FC<{
  size?: number;
  isColored?: boolean;
  color?: string;
}> = ({ size = 28, isColored = true, color }) => {
  const width = Math.round(size * 1.48);
  const fill = color ?? (isColored ? 'var(--accent)' : 'var(--text-primary)');
  return (
    <svg
      width={width}
      height={size}
      viewBox="0 0 68 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 24H10C13.3 24 16 21.3 16 18V6H29.5L37.5 20.5C38.1 21.6 39.5 21.6 40 20.4V6H53.5L65 40H51.5L46 27.5C44.9 25 41 25.8 41 28.5V40H29.5L23.5 27.5C22.4 25.1 18.5 25.9 18.5 28.5V40H2V24Z"
        fill={fill}
        style={{ transition: 'fill 0.7s cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
    </svg>
  );
};

export const Sparkle: React.FC<{
  className?: string;
  size?: number;
  fill?: string;
  stroke?: string;
}> = ({ className, size = 20, fill = '#FDE047', stroke = '#0B1628' }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
      fill={fill}
      stroke={stroke}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);
