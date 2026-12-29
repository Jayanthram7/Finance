import React, { useEffect, useState } from 'react';
import { motion, animate, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function formatINR(value: number): string {
  return `Rs. ${Math.round(value).toLocaleString('en-IN')}`;
}

const RED_PATH = 'M 14 108 C 36 106, 48 118, 66 128 C 82 138, 96 144, 114 136';
const GREEN_PATH =
  'M 114 136 C 134 128, 146 108, 168 102 C 192 96, 206 110, 228 90 C 252 68, 274 74, 302 52 C 330 30, 356 28, 386 14';
const RED_AREA = `${RED_PATH} L 114 156 L 14 156 Z`;
const GREEN_AREA = `${GREEN_PATH} L 386 156 L 114 156 Z`;

/**
 * Clean floating compounding graph card styled for the Razorpay-inspired hero visual.
 * Starts dipping briefly in warm red, then climbs smoothly in confident emerald green.
 */
export const HeroGraphCard: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [isGrowing, setIsGrowing] = useState(() => Boolean(prefersReduced));
  const [displayValue, setDisplayValue] = useState(() =>
    prefersReduced ? 310585 : 100000
  );
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setIsGrowing(true);
      setDisplayValue(310585);
      return;
    }

    setIsGrowing(false);
    setDisplayValue(100000);

    const dipAnim = animate(100000, 86200, {
      duration: 1.12,
      ease: [0.35, 0, 0.25, 1],
      onUpdate: (latest) => setDisplayValue(latest),
    });

    const growTimer = window.setTimeout(() => setIsGrowing(true), 1100);
    let growAnim: ReturnType<typeof animate> | null = null;
    const growNumTimer = window.setTimeout(() => {
      growAnim = animate(86200, 310585, {
        duration: 3.45,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => setDisplayValue(latest),
      });
    }, 1100);

    return () => {
      dipAnim.stop();
      growAnim?.stop();
      window.clearTimeout(growTimer);
      window.clearTimeout(growNumTimer);
    };
  }, [prefersReduced, replayKey]);

  const pctChange = ((displayValue - 100000) / 100000) * 100;
  const formattedPct = `${pctChange >= 0 ? '+' : ''}${pctChange.toFixed(1)}%`;

  return (
    <div className="hero-visual-card" key={replayKey}>
      <div className="hero-graph-head">
        <div>
          <span className="mono-micro hero-graph-kicker">
            {isGrowing ? 'STAYING INVESTED · 10Y COMPOUNDING' : 'INITIAL DIP · SHORT TERM'}
          </span>
          <div
            className={`hero-graph-value ${
              displayValue < 100000 ? 'is-red' : 'is-green'
            }`}
          >
            {formatINR(displayValue)}
          </div>
        </div>
        <span
          className={`hero-graph-pill mono-micro ${
            displayValue < 100000 ? 'is-red' : 'is-green'
          }`}
        >
          {formattedPct}
        </span>
      </div>

      <div className="hero-graph-canvas">
        <svg
          viewBox="0 0 400 176"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="hero-graph-svg"
          role="img"
          aria-label="Illustrative compounding chart showing a short initial dip in red followed by long-term growth in green"
        >
          <line x1="14" y1="32" x2="386" y2="32" stroke="var(--border-hairline)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="14" y1="70" x2="386" y2="70" stroke="var(--border-hairline)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="14" y1="108" x2="386" y2="108" stroke="var(--border-subtle)" strokeWidth="1.2" strokeDasharray="5 4" />
          <line x1="14" y1="146" x2="386" y2="146" stroke="var(--border-hairline)" strokeWidth="1" />

          <text x="16" y="102" fill="var(--text-muted)" fontFamily="Geist Mono, monospace" fontSize="9.5">
            Rs. 1L start
          </text>

          <motion.path
            d={RED_AREA}
            fill="#C4392B"
            initial={{ opacity: prefersReduced ? 0.13 : 0 }}
            animate={{ opacity: 0.13 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          />
          <motion.path
            d={RED_PATH}
            stroke="#C4392B"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: prefersReduced ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.12, ease: [0.35, 0, 0.25, 1] }}
          />

          <motion.path
            d={GREEN_AREA}
            fill="var(--success)"
            initial={{ opacity: prefersReduced ? 0.16 : 0 }}
            animate={{ opacity: isGrowing ? 0.16 : 0 }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
          />
          <motion.path
            d={GREEN_PATH}
            stroke="var(--success)"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{
              pathLength: prefersReduced ? 1 : 0,
              opacity: prefersReduced ? 1 : 0,
            }}
            animate={{
              pathLength: isGrowing ? 1 : 0,
              opacity: isGrowing ? 1 : 0,
            }}
            transition={{
              pathLength: { duration: 3.45, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.12 },
            }}
          />

          <circle cx="14" cy="108" r="4" fill="#FFFFFF" stroke="#C4392B" strokeWidth="2.2" />
          <motion.circle
            cx="114"
            cy="136"
            r="4.5"
            fill="#C4392B"
            stroke="#FFFFFF"
            strokeWidth="2"
            initial={{ scale: prefersReduced ? 1 : 0, opacity: prefersReduced ? 1 : 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.05, duration: 0.25 }}
          />
          <motion.circle
            cx="386"
            cy="14"
            r="9"
            fill="var(--success)"
            initial={{ scale: prefersReduced ? 1 : 0, opacity: prefersReduced ? 0.22 : 0 }}
            animate={{ scale: [0, 1.35, 1], opacity: [0, 0.32, 0.22] }}
            transition={{ delay: 4.38, duration: 0.5, ease: 'easeOut' }}
          />
          <motion.circle
            cx="386"
            cy="14"
            r="5"
            fill="var(--success)"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            initial={{ scale: prefersReduced ? 1 : 0, opacity: prefersReduced ? 1 : 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 4.38, duration: 0.28, ease: EASE_OUT }}
          />

          <text x="14" y="168" fill="var(--text-muted)" fontFamily="Geist Mono, monospace" fontSize="9.5">Start</text>
          <text x="102" y="168" fill="var(--text-muted)" fontFamily="Geist Mono, monospace" fontSize="9.5">1Y</text>
          <text x="200" y="168" fill="var(--text-muted)" fontFamily="Geist Mono, monospace" fontSize="9.5">3Y</text>
          <text x="292" y="168" fill="var(--text-muted)" fontFamily="Geist Mono, monospace" fontSize="9.5">6Y</text>
          <text x="364" y="168" fill="var(--success-text)" fontFamily="Geist Mono, monospace" fontWeight="600" fontSize="9.5">10Y</text>
        </svg>
      </div>

      <div className="hero-graph-footer">
        <span className="mono-micro">Illustrative Rs. 1 lakh @ 12% p.a.</span>
        <button
          type="button"
          className="hero-replay-inline mono-micro"
          onClick={() => setReplayKey((k) => k + 1)}
          aria-label="Replay growth graph animation"
        >
          <RotateCcw size={12} aria-hidden="true" />
          Replay
        </button>
      </div>
    </div>
  );
};
