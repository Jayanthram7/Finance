import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Target,
} from 'lucide-react';
import { HeroGraphCard } from '../components/HeroAnimatedCard';
import { HeroIsometric } from '../components/illustrations/HeroIsometric';
import { GoldSealBadge } from '../components/illustrations/GoldSealBadge';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface ServicesPageProps {
  m1Passed: number;
  m1Total: number;
  m2Passed: number;
  m2Total: number;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  m1Passed,
  m1Total,
  m2Passed,
  m2Total,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  const totalPassed = m1Passed + m2Passed;
  const totalChapters = m1Total + m2Total;

  const slides = [
    {
      id: 'module-2',
      accentLine: 'Stocks & Mutual Funds:',
      navyLine: 'P/E, SIPs & Gold returns',
      tags: 'P/E, P/B, Book & Face Value  |  YoY Growth  |  MF vs Gold',
      tagline: '10 clear chapters in Module 2.',
      primaryLabel: 'Start Module 2',
      primaryTo: '/module-2',
      secondaryLabel: 'Read Fundamentals',
      secondaryTo: '/chapters/m2-03-essential-stock-fundamentals',
      slabTop: 'NEW',
      slabLine1: 'MODULE 2',
      slabLine2: '10 CHAPTERS',
      slabSub: 'STOCKS & MUTUAL FUNDS',
      badgeLines: ['NEW', 'MODULE', 'TWO'],
      badgeRing: 'STOCKS & MFS',
      visual: 'isometric' as const,
    },
    {
      id: 'invest-journey',
      accentLine: 'From first rupee to',
      navyLine: 'confident investor',
      tags: '23 Chapters  |  Interactive Quizzes  |  Free Forever',
      tagline: 'you’ll learn Everything.',
      primaryLabel: m1Passed > 0 ? 'Continue Module 1' : 'Start Module 1',
      primaryTo: '/module-1',
      secondaryLabel: 'Explore Module 2',
      secondaryTo: '/module-2',
      slabTop: 'ZERO',
      slabLine1: 'COST TO',
      slabLine2: 'LEARN',
      slabSub: '23 FREE LESSONS',
      badgeLines: ['FREE', 'FOREVER'],
      badgeRing: 'ZERO COST',
      visual: 'graph' as const,
    },
    {
      id: 'quizzes',
      accentLine: 'Read calm chapters,',
      navyLine: 'prove what you know',
      tags: '5 MCQs / Chapter  |  Instant Feedback  |  4/5 to Pass',
      tagline: 'Progress saves automatically.',
      primaryLabel: 'Try Chapter 1 Quiz',
      primaryTo: '/chapters/01-the-need-to-invest/quiz',
      secondaryLabel: 'View Syllabus',
      secondaryTo: '/module-1',
      slabTop: '5 QUIZ',
      slabLine1: 'QUESTIONS',
      slabLine2: 'PER CHAPTER',
      slabSub: 'NO SIGN-UP NEEDED',
      badgeLines: ['NO', 'SIGN-UP', 'NEEDED'],
      badgeRing: 'SAVE PROGRESS',
      visual: 'quiz-preview' as const,
    },
  ];

  const activeSlide = slides[slideIndex];
  const goPrev = () => setSlideIndex((i) => (i - 1 + slides.length) % slides.length);
  const goNext = () => setSlideIndex((i) => (i + 1) % slides.length);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Auto-advance the 3 slides every 6.5s (pauses on hover & respects reduced motion)
  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((i) => (i + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused, slideIndex, slides.length]);

  return (
    <div className="services-page">
      {/* ==================== 3-SLIDE INTERACTIVE SHOWCASE ==================== */}
      <section
        className="rp-hero"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="rp-hero-glow" aria-hidden="true" />

        <button
          type="button"
          className="rp-arrow rp-arrow-left"
          onClick={goPrev}
          aria-label="Previous highlight"
        >
          <ChevronLeft size={19} />
        </button>
        <button
          type="button"
          className="rp-arrow rp-arrow-right"
          onClick={goNext}
          aria-label="Next highlight"
        >
          <ChevronRight size={19} />
        </button>

        <div className="container rp-hero-inner">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              className="rp-hero-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.36, ease: EASE_OUT }}
            >
              <div className="rp-hero-copy">
                <p className="mono-label section-kicker" style={{ marginBottom: 12 }}>
                  OUR SERVICES
                </p>
                <h1 className="rp-hero-title">
                  <span className="rp-title-accent">{activeSlide.accentLine}</span>
                  <span className="rp-title-navy">{activeSlide.navyLine}</span>
                </h1>

                <p className="rp-hero-tags">{activeSlide.tags}</p>
                <p className="rp-hero-tagline">{activeSlide.tagline}</p>

                <div className="rp-hero-ctas">
                  <Link to={activeSlide.primaryTo} className="btn-primary-modern">
                    {activeSlide.primaryLabel}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link to={activeSlide.secondaryTo} className="btn-text-modern">
                    {activeSlide.secondaryLabel}
                  </Link>
                </div>

                {totalPassed > 0 && (
                  <div className="rp-progress-inline">
                    <span className="status-badge badge-passed">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                      {totalPassed} of {totalChapters} quizzes passed
                    </span>
                  </div>
                )}
              </div>

              <div className="rp-hero-stage">
                <div className="rp-slash-backdrop" aria-hidden="true">
                  <div className="rp-slash-copy">
                    <span className="rp-slash-big">
                      {activeSlide.slabTop}
                      <sup className="rp-slash-star">*</sup>
                    </span>
                    <span className="rp-slash-line">{activeSlide.slabLine1}</span>
                    <span className="rp-slash-line">{activeSlide.slabLine2}</span>
                    <span className="rp-slash-sub">{activeSlide.slabSub}</span>
                  </div>
                </div>

                <div className="rp-visual-foreground">
                  {activeSlide.visual === 'graph' && <HeroGraphCard />}
                  {activeSlide.visual === 'isometric' && (
                    <div className="hero-visual-card hero-visual-art">
                      <HeroIsometric className="hero-art-svg" />
                    </div>
                  )}
                  {activeSlide.visual === 'quiz-preview' && (
                    <div className="hero-visual-card hero-quiz-preview">
                      <span className="mono-micro">CHAPTER 1 · QUESTION 2 OF 5</span>
                      <p className="hero-quiz-q">
                        If your FD returns 7% and inflation is 6%, what is your real return?
                      </p>
                      <div className="hero-quiz-opts">
                        <div className="hero-quiz-opt is-picked">
                          <span>A</span>
                          <span>1% (roughly)</span>
                          <Check size={14} strokeWidth={3} />
                        </div>
                        <div className="hero-quiz-opt">
                          <span>B</span>
                          <span>13%</span>
                        </div>
                        <div className="hero-quiz-opt">
                          <span>C</span>
                          <span>7%</span>
                        </div>
                      </div>
                      <p className="hero-quiz-exp">
                        Real return subtracts inflation from nominal return.
                      </p>
                    </div>
                  )}

                  <div className="rp-seal-badge" aria-hidden="true">
                    <GoldSealBadge
                      lines={activeSlide.badgeLines}
                      ringText={activeSlide.badgeRing}
                      size={118}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="rp-slide-dots" role="tablist" aria-label="Services highlights">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={slideIndex === idx}
                aria-label={`Show slide ${idx + 1}: ${s.navyLine}`}
                className={`rp-dot ${slideIndex === idx ? 'is-active' : ''}`}
                onClick={() => setSlideIndex(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== WHAT WE OFFER ==================== */}
      <section className="section services-pillars-section">
        <div className="container">
          <p className="mono-label section-kicker">WHAT YOU GET</p>
          <h2 className="section-heading">
            Everything you need to start
            <span className="accent-line">investing calmly &amp; clearly</span>
          </h2>

          <div className="services-pillars-grid">
            <article className="service-pillar-card">
              <div className="service-pillar-icon" aria-hidden="true">
                <BookOpen size={20} />
              </div>
              <h3>Structured Modules</h3>
              <p>
                23 beginner-first chapters across Stock Markets, Fundamentals (P/E,
                P/B, Book &amp; Face Value, YoY growth), Mutual Funds, and Gold.
              </p>
              <Link to="/module-1" className="btn-text-modern">
                Browse Modules →
              </Link>
            </article>

            <article className="service-pillar-card">
              <div className="service-pillar-icon" aria-hidden="true">
                <Target size={20} />
              </div>
              <h3>Interactive Quizzes &amp; Certificate</h3>
              <p>
                5 shuffled multiple-choice questions per chapter with instant
                explanations, browser progress tracking, and a printable certificate.
              </p>
              <Link to="/certificate" className="btn-text-modern">
                View Certificate →
              </Link>
            </article>

            <article className="service-pillar-card">
              <div className="service-pillar-icon" aria-hidden="true">
                <Calendar size={20} />
              </div>
              <h3>1-on-1 Personalized Sessions</h3>
              <p>
                Book a calm 20-minute appointment to discuss your goals, risk
                comfort, and exact learning roadmap without any sales pressure.
              </p>
              <Link to="/book-appointment" className="btn-text-modern">
                Book Appointment →
              </Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
