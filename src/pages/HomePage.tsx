import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { MODULES } from '../data/modules';
import { ModuleIllustration } from '../components/illustrations/ModuleIllustrations';
import { HowItWorksCaricature } from '../components/illustrations/HowItWorksCaricature';
import { HeroManScene } from '../components/illustrations/HeroManScene';
import {
  MarketStripIcon,
  type MarketBrandKey,
} from '../components/illustrations/MarketStripIcons';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface HomePageProps {
  m1Passed: number;
  m1Total: number;
  m1Pct: number;
  m2Passed: number;
  m2Total: number;
  m2Pct: number;
}

const MARKET_CONCEPTS_STRIP: Array<{ key: MarketBrandKey; label: string }> = [
  { key: 'sebi', label: 'SEBI' },
  { key: 'nse', label: 'NSE' },
  { key: 'bse', label: 'BSE' },
  { key: 'nifty', label: 'NIFTY 50' },
  { key: 'sensex', label: 'SENSEX' },
  { key: 'cdsl', label: 'CDSL' },
  { key: 'nsdl', label: 'NSDL' },
  { key: 't1', label: 'T+1 SETTLEMENT' },
  { key: 'ipo', label: 'IPO · OFS · FPO' },
  { key: 'rbi', label: 'RBI' },
  { key: 'mf', label: 'MUTUAL FUNDS' },
];

export const HomePage: React.FC<HomePageProps> = ({
  m1Passed,
  m1Total,
  m1Pct,
  m2Passed,
  m2Total,
  m2Pct,
}) => {
  const activeModules = MODULES.filter((m) => m.status === 'active');
  const comingSoonModules = MODULES.filter((m) => m.status === 'coming-soon');
  const totalChapters = m1Total + m2Total;

  // Framer Motion scroll-linked parallax choreography for the full-screen hero
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(heroProgress, [0, 1], [0, 88]);
  const photoScale = useTransform(heroProgress, [0, 1], [1, 1.07]);
  const copyY = useTransform(heroProgress, [0, 1], [0, -40]);
  const copyOpacity = useTransform(heroProgress, [0, 0.85], [1, 0.2]);
  const widgetsY = useTransform(heroProgress, [0, 1], [0, -64]);

  // Global spring-smoothed top scroll progress line
  const { scrollYProgress: pageProgress } = useScroll();
  const smoothScaleX = useSpring(pageProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="home-page">
      {/* Subtle Framer Motion spring-damped scroll progress bar */}
      <div className="home-scroll-progress" aria-hidden="true">
        <motion.div
          className="home-scroll-progress-fill"
          style={{ scaleX: smoothScaleX }}
        />
      </div>

      {/* ==================== ACCELVIA-INSPIRED EDITORIAL HERO ==================== */}
      <section ref={heroRef} className="ac-hero">
        {/* Warm editorial scene with the thoughtful man on the sofa + parallax & scrim */}
        <div className="ac-hero-bg" aria-hidden="true">
          <motion.div
            className="ac-hero-scene-wrap"
            style={{ y: photoY, scale: photoScale }}
          >
            <HeroManScene />
          </motion.div>
          <div className="ac-hero-beams" />
          <div className="ac-hero-scrim" />
        </div>

        <div className="container ac-hero-inner">
          <div className="ac-hero-grid">
            {/* Left Copy Column */}
            <motion.div
              className="ac-hero-copy"
              style={{ y: copyY, opacity: copyOpacity }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
            >
              <span className="ac-eyebrow-pill">
                <span className="ac-eyebrow-dot" aria-hidden="true">
                  <Sparkles size={12} strokeWidth={2.5} />
                </span>
                <span>STOCK MARKETS &amp; MUTUAL FUNDS EDUCATION</span>
              </span>

              <h1 className="ac-hero-title">
                <span className="ac-title-white">Make Your Money</span>
                <span className="ac-title-lime">Work Smarter.</span>
              </h1>

              <p className="ac-hero-sub">
                The real journey to financial freedom begins the moment your money
                starts working for you.
              </p>

              <div className="ac-hero-ctas">
                <Link to="/book-appointment" className="ac-pill-white">
                  <span>Book a Free Consultation</span>
                  <span className="ac-pill-circle is-blue" aria-hidden="true">
                    <ArrowUpRight size={15} strokeWidth={2.4} />
                  </span>
                </Link>

                <Link to="/services" className="ac-pill-dark">
                  <span>Explore Our Services</span>
                  <span className="ac-pill-circle is-lime" aria-hidden="true">
                    <ArrowRight size={15} strokeWidth={2.4} />
                  </span>
                </Link>
              </div>
            </motion.div>

            {/* Right Floating Glass Stat Card + Bottom Note Pill */}
            <motion.div
              className="ac-hero-widgets"
              style={{ y: widgetsY }}
            >
              <motion.div
                className="ac-stat-card"
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.58, delay: 0.14, ease: EASE_OUT }}
              >
                <div className="ac-avatars" aria-hidden="true">
                  <span className="ac-avatar is-a">AS</span>
                  <span className="ac-avatar is-b">MP</span>
                  <span className="ac-avatar is-c">RK</span>
                </div>

                <div className="ac-rating-row">
                  <span className="ac-stars" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={13} fill="#2563eb" stroke="#2563eb" />
                    ))}
                  </span>
                  <span className="ac-rating-text">100% free &amp; beginner-first</span>
                </div>

                <div className="ac-metric-row">
                  <strong className="ac-metric-num">{totalChapters}+</strong>
                  <span className="ac-metric-label">
                    chapters &amp; quizzes across Modules 1 &amp; 2
                  </span>
                </div>
              </motion.div>

              <motion.div
                className="ac-note-pill"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
              >
                <span className="ac-note-icon" aria-hidden="true">
                  <ShieldCheck size={17} strokeWidth={2.4} />
                </span>
                <span>
                  Practical investing clarity built for Indian beginners.
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== MOVING BRANDS / INSTITUTIONS MARQUEE ==================== */}
      <section className="rp-strip" aria-label="Indian market institutions and concepts covered">
        <div className="rp-marquee">
          <div className="rp-marquee-track">
            {[...MARKET_CONCEPTS_STRIP, ...MARKET_CONCEPTS_STRIP].map((item, idx) => (
              <span
                key={`${item.key}-${idx}`}
                className="rp-strip-item"
                aria-hidden={idx >= MARKET_CONCEPTS_STRIP.length}
              >
                <MarketStripIcon iconKey={item.key} />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== MODULE ROADMAP (2 Active Left + 3 Compact Right) ==================== */}
      <section id="roadmap" className="section roadmap-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.52, ease: EASE_OUT }}
          >
            <p className="mono-label section-kicker">CURRICULUM ROADMAP</p>
            <h2 className="section-heading">
              Built to take you step by step
              <span className="accent-line">from basics to mastery</span>
            </h2>
            <p className="section-lead">
              Start with Module 1 or dive straight into Module 2 on Stocks &amp; Mutual Funds.
              Three advanced modules are on the roadmap ahead.
            </p>
          </motion.div>

          <div className="roadmap-combined-grid">
            <div className="active-modules-grid">
              {activeModules.map((mod, idx) => {
                const isM1 = mod.id === 'module-1';
                const passed = isM1 ? m1Passed : m2Passed;
                const total = isM1 ? m1Total : m2Total;
                const pct = isM1 ? m1Pct : m2Pct;

                return (
                  <motion.article
                    key={mod.id}
                    className="module-card is-featured"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_OUT }}
                  >
                    <div className="module-card-art is-featured-art">
                      <ModuleIllustration artKey={mod.illustrationKey} />
                    </div>
                    <div className="module-card-body">
                      <div className="module-card-meta">
                        <span className="mono-micro">{mod.kicker}</span>
                        <span className="status-badge badge-active">
                          <CheckCircle2 size={12} aria-hidden="true" />
                          Active · {total} chapters
                        </span>
                      </div>
                      <h3 className="module-card-title is-featured-title">
                        {mod.title}
                      </h3>
                      <p className="module-card-desc">{mod.summary}</p>

                      <div className="featured-progress-box">
                        <div className="sidebar-progress-meta">
                          <span className="mono-micro">Your Module {mod.number} progress</span>
                          <span className="mono-micro sidebar-pct">{pct}%</span>
                        </div>
                        <div className="mini-progress-track">
                          <div
                            className="mini-progress-fill"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="mono-micro featured-count-note">
                          {passed} of {total} chapter quizzes passed
                        </span>
                      </div>

                      <Link to={mod.route ?? '/module-1'} className="btn-primary-modern btn-full">
                        Explore all {total} chapters
                        <ArrowRight size={17} aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <div className="roadmap-soon-row">
              {comingSoonModules.map((mod, idx) => (
                <motion.article
                  key={mod.id}
                  className="module-card is-soon"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.48, delay: idx * 0.05, ease: EASE_OUT }}
                >
                  <div className="module-card-art">
                    <ModuleIllustration artKey={mod.illustrationKey} />
                  </div>
                  <div className="module-card-body">
                    <div className="module-card-meta">
                      <span className="mono-micro">{mod.kicker}</span>
                      <span className="status-badge badge-soon">
                        <Clock size={12} aria-hidden="true" />
                        Coming soon
                      </span>
                    </div>
                    <h3 className="module-card-title">{mod.title}</h3>
                    <p className="module-card-desc">{mod.summary}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== HOW IT WORKS ==================== */}
      <section id="how-it-works" className="section how-section">
        <div className="container how-inner">
          <motion.div
            className="how-copy"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.52, ease: EASE_OUT }}
          >
            <p className="mono-label section-kicker">HOW IT WORKS</p>
            <h2 className="how-heading">
              No hype, no jargon overload — just a clear path to{' '}
              <span className="how-heading-muted">understanding markets.</span>
            </h2>

            <ol className="how-steps">
              <li className="how-step">
                <span className="how-step-num mono-micro">01</span>
                <div>
                  <h3>Read a chapter</h3>
                  <p>
                    Short, crisp ~680px reading columns with definitions,
                    everyday Indian examples, and key takeaways.
                  </p>
                </div>
              </li>
              <li className="how-step">
                <span className="how-step-num mono-micro">02</span>
                <div>
                  <h3>Take the quiz</h3>
                  <p>
                    Five focused multiple-choice questions per chapter with
                    instant explanations and shuffled options every try.
                  </p>
                </div>
              </li>
              <li className="how-step">
                <span className="how-step-num mono-micro">03</span>
                <div>
                  <h3>Move on</h3>
                  <p>
                    Score 4 out of 5 to pass, save progress automatically in your
                    browser, and unlock the next chapter.
                  </p>
                </div>
              </li>
            </ol>

            <div className="how-cta-row">
              <Link to="/chapters/01-the-need-to-invest" className="btn-primary-modern">
                Read Chapter 1
                <BookOpen size={16} aria-hidden="true" />
              </Link>
              <Link to="/services" className="btn-outline">
                Explore Services
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="how-art-wrap"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.58, delay: 0.08, ease: EASE_OUT }}
          >
            <div className="how-art-plate">
              <HowItWorksCaricature className="how-art-svg" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
