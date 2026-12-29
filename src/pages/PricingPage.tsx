import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ShieldCheck, Sparkles } from 'lucide-react';

type PlanId = 'monthly' | 'quarterly' | 'yearly';

interface PricingPlan {
  id: PlanId;
  name: string;
  badge?: string;
  price: string;
  cadence: string;
  subline: string;
  effectiveNote: string;
  description: React.ReactNode;
  ctaLabel: string;
  featured?: boolean;
  features: string[];
}

const PLANS: PricingPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: 'Rs. 89',
    cadence: '/ month',
    subline: 'Billed monthly',
    effectiveNote: 'Flexible month-to-month access',
    description:
      'For curious beginners who want to explore stock markets at their own comfortable pace.',
    ctaLabel: 'Choose Monthly',
    features: [
      'All 23 chapters across Modules 1 & 2',
      '115 interactive MCQs with explanations',
      'Automatic quiz progress tracking',
      'Indian examples in Rs., lakh & crore',
      'Light & dark reading modes',
      'Switch or pause anytime',
    ],
  },
  {
    id: 'quarterly',
    name: '3 Months',
    badge: 'MOST POPULAR',
    price: 'Rs. 199',
    cadence: '/ 3 months',
    subline: 'Rs. 66 / month equivalent',
    effectiveNote: 'Save Rs. 68 (25% off monthly)',
    description:
      'For committed learners ready to finish both modules, pass every quiz, and earn their certificate.',
    ctaLabel: 'Start 3-Month Plan',
    featured: true,
    features: [
      'Everything in Monthly, plus:',
      'Save Rs. 68 vs monthly billing',
      'Printable Certificate of Completion',
      'Early access to Technical Analysis',
      'P/E, P/B, Book Value & YoY cheat sheets',
      'SIP & mutual fund vs gold worksheets',
      'Weekly calm reading reminders',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    badge: 'BEST VALUE',
    price: 'Rs. 799',
    cadence: '/ year',
    subline: 'Rs. 67 / month equivalent',
    effectiveNote: 'Save Rs. 269 (25% off monthly)',
    description: (
      <>
        For long-term wealth builders who want the full roadmap plus free{' '}
        <mark className="pricing-desc-highlight">personal coaching and guidance</mark>.
      </>
    ),
    ctaLabel: 'Choose Yearly',
    features: [
      'Everything in 3 Months, plus:',
      'Free personal coaching appointments',
      'Save Rs. 269 vs monthly billing',
      'All upcoming Modules 3, 4 & 5 included',
      'Downloadable chapter PDF summaries',
      'Verified certificate record',
      'Priority Q&A support',
    ],
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const PricingPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('quarterly');
  const [chosenNotice, setChosenNotice] = useState<PricingPlan | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const activeSavingsText =
    selectedPlan === 'yearly'
      ? 'Save 25% + free personal coaching appointments'
      : selectedPlan === 'quarterly'
        ? 'Save 25% — Rs. 66/mo effective'
        : 'Flexible monthly billing — cancel anytime';

  const handleSelectPlan = (plan: PricingPlan) => {
    setSelectedPlan(plan.id);
    setChosenNotice(plan);
  };

  return (
    <div className="pricing-page">
      {/* ==================== EDITORIAL HERO ==================== */}
      <section className="pricing-hero">
        <div className="pricing-hero-bg" aria-hidden="true" />
        <div className="container pricing-hero-inner">
          <motion.h1
            className="pricing-headline"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <span className="pricing-headline-line">This is nothing in front of</span>
            <span className="pricing-headline-gradient">your potential portfolio</span>
          </motion.h1>

          <motion.p
            className="pricing-subline"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
          >
            Straightforward Indian rupee plans with no hidden fees or auto-surprise
            renewals. Pick the duration that fits your investing journey.
          </motion.p>

          <motion.div
            className="pricing-toggle-row"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT }}
          >
            <div className="pricing-toggle-pill" role="tablist" aria-label="Billing plans">
              {PLANS.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedPlan === plan.id}
                  className={`pricing-toggle-btn ${
                    selectedPlan === plan.id ? 'is-active' : ''
                  }`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.name}
                </button>
              ))}
            </div>
            <span className="pricing-savings-note">{activeSavingsText}</span>
          </motion.div>
        </div>
      </section>

      {/* ==================== PRICING CARDS ==================== */}
      <section className="pricing-cards-section">
        <div className="container">
          <div className="pricing-grid">
            {PLANS.map((plan, idx) => {
              const isHighlighted = plan.id === selectedPlan;
              return (
                <motion.article
                  key={plan.id}
                  className={`pricing-card ${plan.featured ? 'is-featured' : ''} ${
                    isHighlighted ? 'is-selected' : ''
                  }`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.08 * idx, ease: EASE_OUT }}
                >
                  <div className="pricing-card-head">
                    <div className="pricing-card-title-row">
                      <h2 className="pricing-plan-name">{plan.name}</h2>
                      {plan.badge && (
                        <span
                          className={`pricing-badge ${
                            plan.featured ? 'is-popular' : 'is-value'
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <div className="pricing-amount-row">
                      <span className="pricing-price">{plan.price}</span>
                      <span className="pricing-cadence">{plan.cadence}</span>
                    </div>
                    <p className="pricing-effective mono-micro">
                      {plan.effectiveNote}
                    </p>
                    <p className="pricing-description">{plan.description}</p>
                  </div>

                  <button
                    type="button"
                    className={`pricing-cta ${
                      isHighlighted || plan.featured ? 'is-primary' : 'is-secondary'
                    }`}
                    onClick={() => handleSelectPlan(plan)}
                  >
                    <span>{plan.ctaLabel}</span>
                    {(isHighlighted || plan.featured) && (
                      <ArrowRight size={16} aria-hidden="true" />
                    )}
                  </button>

                  <ul className="pricing-feature-list">
                    {plan.features.map((feat) => (
                      <li key={feat}>
                        <Check
                          size={16}
                          strokeWidth={2.5}
                          className="pricing-check"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>

          {chosenNotice && (
            <motion.div
              className="pricing-confirm-banner"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              role="status"
            >
              <div className="pricing-confirm-text">
                <Sparkles size={18} className="pricing-confirm-icon" aria-hidden="true" />
                <div>
                  <strong>
                    {chosenNotice.name} plan selected — {chosenNotice.price}{' '}
                    {chosenNotice.cadence}
                  </strong>
                  <p>
                    Book a quick onboarding call to activate your plan, or jump straight
                    into Module 1 right now.
                  </p>
                </div>
              </div>
              <div className="pricing-confirm-actions">
                <Link to="/book-appointment" className="btn-primary-modern">
                  Confirm via Appointment
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/module-1" className="btn-text-modern">
                  Preview Module 1 →
                </Link>
              </div>
            </motion.div>
          )}

          {/* ==================== TRUST FOOTER STRIP ==================== */}
          <div className="pricing-trust-strip">
            <div className="pricing-trust-item">
              <ShieldCheck size={18} className="pricing-trust-icon" aria-hidden="true" />
              <div>
                <h3>Transparent Rupee Pricing</h3>
                <p>Flat Rs. 89, Rs. 199, or Rs. 799 pricing with no hidden taxes or surprise upsells.</p>
              </div>
            </div>
            <div className="pricing-trust-item">
              <Check size={18} className="pricing-trust-icon" aria-hidden="true" />
              <div>
                <h3>Beginner-First Depth</h3>
                <p>Every concept is explained with relatable Indian examples—from FDs and SIPs to P/E and Gold.</p>
              </div>
            </div>
            <div className="pricing-trust-item">
              <Sparkles size={18} className="pricing-trust-icon" aria-hidden="true" />
              <div>
                <h3>Education Only</h3>
                <p>Money Journey teaches financial literacy and is not SEBI-registered investment advice.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
