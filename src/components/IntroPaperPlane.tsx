import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const LINE_1 = ['Your', 'journey', 'to', 'build'];
const LINE_2 = [
  { text: 'Generational', accent: true },
  { text: 'wealth', accent: true },
  { text: 'begins', accent: false },
  { text: 'here.', accent: false },
];

export type IntroStage = 'fly-in' | 'open' | 'fold-fly' | 'done';

interface IntroPaperPlaneProps {
  onStageChange?: (stage: IntroStage) => void;
  onLogoColorize?: () => void;
}

/**
 * Opening origami paper-rocket animation:
 * 1. Swoops in from bottom-left to center
 * 2. Unfolds into a large lined paper sheet (while navbar glides in smoothly)
 * 3. Reveals "Your journey to build generational wealth begins here." word by word
 * 4. Folds back into a paper plane, flies clearly over the navbar onto the black MM logo,
 *    and fades into it while the logo transitions smoothly from black to blue.
 */
export const IntroPaperPlane: React.FC<IntroPaperPlaneProps> = ({
  onStageChange,
  onLogoColorize,
}) => {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<IntroStage>(() =>
    prefersReduced ? 'done' : 'fly-in'
  );
  const [logoDelta, setLogoDelta] = useState<{ x: number; y: number }>({
    x: -420,
    y: -310,
  });

  const onStageChangeRef = useRef(onStageChange);
  const onLogoColorizeRef = useRef(onLogoColorize);
  onStageChangeRef.current = onStageChange;
  onLogoColorizeRef.current = onLogoColorize;

  useEffect(() => {
    onStageChangeRef.current?.(stage);
  }, [stage]);

  useEffect(() => {
    if (prefersReduced) {
      setStage('done');
      return;
    }

    const openTimer = window.setTimeout(() => setStage('open'), 1100);

    const foldTimer = window.setTimeout(() => {
      // Measure exact position of the navbar MM logo so the plane lands right on it
      const logoEl = document.querySelector('[data-brand-logo]');
      if (logoEl) {
        const rect = logoEl.getBoundingClientRect();
        const targetX = rect.left + rect.width / 2 - window.innerWidth / 2;
        const targetY = rect.top + rect.height / 2 - window.innerHeight / 2;
        setLogoDelta({ x: targetX, y: targetY });
      }
      setStage('fold-fly');
    }, 4550);

    const pulseTimer = window.setTimeout(() => {
      onLogoColorizeRef.current?.();
      const logoEl = document.querySelector('[data-brand-logo]') as HTMLElement | null;
      logoEl?.classList.add('is-logo-landed');
      window.setTimeout(() => logoEl?.classList.remove('is-logo-landed'), 700);
    }, 5450);

    const doneTimer = window.setTimeout(() => {
      setStage('done');
    }, 5850);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(foldTimer);
      window.clearTimeout(pulseTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReduced]);

  if (stage === 'done') return null;

  return (
    <AnimatePresence>
      <>
        <motion.div
          className="intro-overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === 'fold-fly' ? [1, 1, 0] : 1 }}
          transition={
            stage === 'fold-fly'
              ? { duration: 1.4, times: [0, 0.72, 1], ease: [0.25, 0.1, 0.25, 1] }
              : { duration: 0.25 }
          }
          aria-live="polite"
          aria-label="Welcome animation: Your journey to build generational wealth begins here."
        >
          <div className="intro-ambient-glow" aria-hidden="true" />

          {/* Stage 2 & 3: Unfolded Paper Sheet with Word-by-Word Reveal */}
          {stage === 'open' && (
            <motion.div
              className="intro-sheet-card"
              initial={{ scaleX: 0.25, scaleY: 0.3, opacity: 0, rotate: -6 }}
              animate={{ scaleX: 1, scaleY: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.48, ease: EASE_OUT }}
            >
              <div className="intro-sheet-fold" aria-hidden="true" />
              <div
                className="intro-words-stack"
                aria-label="Your journey to build generational wealth begins here."
              >
                <p className="intro-words">
                  {LINE_1.map((word, idx) => (
                    <motion.span
                      key={`${word}-${idx}`}
                      className="intro-word"
                      initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{
                        duration: 0.36,
                        delay: 0.34 + idx * 0.22,
                        ease: EASE_OUT,
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </p>
                <p className="intro-words">
                  {LINE_2.map((word, idx) => (
                    <motion.span
                      key={`${word.text}-${idx}`}
                      className={`intro-word ${word.accent ? 'is-accent' : ''}`}
                      initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{
                        duration: 0.36,
                        delay: 0.34 + (LINE_1.length + idx) * 0.22,
                        ease: EASE_OUT,
                      }}
                    >
                      {word.text}
                    </motion.span>
                  ))}
                </p>
              </div>
            </motion.div>
          )}

        </motion.div>

        {/* Dedicated top-most plane layer (z-index: 145) so flight flows smoothly over the navbar */}
        {(stage === 'fly-in' || stage === 'fold-fly') && (
          <div className="intro-plane-layer" aria-hidden="true">
            <motion.div
              key={stage}
              className="intro-plane-wrap"
              initial={
                stage === 'fly-in'
                  ? { x: '-48vw', y: '34vh', rotate: -24, scale: 0.65, opacity: 0 }
                  : { x: 0, y: 0, rotate: -14, scale: 1.1, opacity: 1 }
              }
              animate={
                stage === 'fly-in'
                  ? {
                      x: ['-48vw', '-18vw', '-3vw', 0],
                      y: ['34vh', '10vh', '-4vh', 0],
                      rotate: [-24, -14, -4, 0],
                      scale: [0.65, 0.96, 1.05, 1],
                      opacity: [0, 1, 1, 1],
                    }
                  : {
                      x: [0, logoDelta.x * 0.36, logoDelta.x * 0.74, logoDelta.x],
                      y: [0, logoDelta.y * 0.22 - 42, logoDelta.y * 0.62 - 20, logoDelta.y],
                      rotate: [-14, -26, -34, -40],
                      scale: [1.1, 0.92, 0.62, 0.3],
                      opacity: [1, 1, 1, 0],
                    }
              }
              transition={{
                duration: stage === 'fly-in' ? 1.2 : 1.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <svg
                width="124"
                height="124"
                viewBox="0 0 120 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 102 Q26 88 38 78"
                  stroke="var(--accent)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                  opacity="0.55"
                />
                <path
                  d="M16 56 L104 20 L62 72 L16 56 Z"
                  fill="#FFFFFF"
                  stroke="#0F172A"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M62 72 L104 20 L52 64 L62 72 Z"
                  fill="#2563EB"
                  stroke="#0F172A"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M62 72 L104 20 L84 96 L62 72 Z"
                  fill="#EFF6FF"
                  stroke="#0F172A"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M52 64 L62 72 L56 88 L52 64 Z"
                  fill="#93C5FD"
                  stroke="#0F172A"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </div>
        )}
      </>
    </AnimatePresence>
  );
};
