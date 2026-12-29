import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Check,
  Lock,
  Printer,
} from 'lucide-react';
import { MODULE_1_CHAPTERS, MODULE_2_CHAPTERS } from '../data/chapters';
import { InvestoLogoMark } from '../components/illustrations/InvestoLogoMark';
import type { ChapterItem, ProgressMap } from '../types/cms';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const RECIPIENT_KEY = 'money_journey_cert_name_v1';

interface CertificatePageProps {
  progress: ProgressMap;
}

export const CertificatePage: React.FC<CertificatePageProps> = ({
  progress,
}) => {
  const [recipientName, setRecipientName] = useState(() => {
    if (typeof window === 'undefined') return '';
    try {
      return window.localStorage.getItem(RECIPIENT_KEY) ?? '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleNameChange = (value: string) => {
    setRecipientName(value);
    try {
      window.localStorage.setItem(RECIPIENT_KEY, value);
    } catch {
      // Ignore storage errors
    }
  };

  const allChapters: ChapterItem[] = [
    ...MODULE_1_CHAPTERS,
    ...MODULE_2_CHAPTERS,
  ];
  const totalQuizzes = allChapters.length;
  const passedChapters = allChapters.filter((ch) =>
    Boolean(progress[ch.slug]?.passed)
  );
  const remainingChapters = allChapters.filter(
    (ch) => !progress[ch.slug]?.passed
  );

  const passedCount = passedChapters.length;
  const quizzesLeft = totalQuizzes - passedCount;
  const percentage = Math.round((passedCount / totalQuizzes) * 100);
  const isUnlocked = quizzesLeft === 0;

  const m1Passed = MODULE_1_CHAPTERS.filter((ch) =>
    Boolean(progress[ch.slug]?.passed)
  ).length;
  const m2Passed = MODULE_2_CHAPTERS.filter((ch) =>
    Boolean(progress[ch.slug]?.passed)
  ).length;

  const nextQuiz = remainingChapters[0];
  const displayName = recipientName.trim() || 'Your Name Here';
  const todayFormatted = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="cert-page">
      <div className="hero-grid-bg hero-grid-soft" aria-hidden="true" />
      <div className="container cert-inner">
        {/* Header & Overall Progress */}
        <motion.div
          className="cert-header"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <p className="mono-label section-kicker">CERTIFICATE OF COMPLETION</p>
          <h1 className="cert-title">
            {isUnlocked ? (
              <>
                Congratulations — your{' '}
                <span className="accent-line">certificate is unlocked!</span>
              </>
            ) : (
              <>
                {quizzesLeft} {quizzesLeft === 1 ? 'quiz' : 'quizzes'} left to{' '}
                <span className="accent-line">earn your certificate</span>
              </>
            )}
          </h1>
          <p className="cert-lead">
            Pass every chapter quiz (score 4 out of 5 or higher) across Module 1
            and Module 2 to unlock your official Money Journey certificate.
          </p>

          <div className="overview-progress-card cert-progress-card">
            <div className="overview-progress-top">
              <div>
                <span className="mono-micro">OVERALL QUIZ PROGRESS</span>
                <div className="overview-progress-numbers">
                  <strong>{percentage}%</strong>
                  <span className="overview-progress-count">
                    {passedCount} of {totalQuizzes} quizzes passed ·{' '}
                    {quizzesLeft} left
                  </span>
                </div>
              </div>

              {nextQuiz ? (
                <Link
                  to={`/chapters/${nextQuiz.slug}/quiz`}
                  className="btn-primary-modern"
                >
                  Take Next Quiz (
                  {nextQuiz.moduleId === 'module-1' ? 'M1' : 'M2'} Ch{' '}
                  {nextQuiz.number})
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ) : (
                <button
                  type="button"
                  className="btn-primary-modern"
                  onClick={() => window.print()}
                >
                  <Printer size={16} aria-hidden="true" />
                  Print / Save PDF
                </button>
              )}
            </div>

            <div
              className="overall-progress-track"
              role="progressbar"
              aria-valuenow={percentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Certificate completion progress"
            >
              <div
                className="overall-progress-fill"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <div className="cert-module-pills">
              <Link to="/module-1" className="cert-mod-pill">
                <span className="mono-micro">MODULE 1</span>
                <strong>
                  {m1Passed} / {MODULE_1_CHAPTERS.length} passed
                </strong>
                <span className="cert-mod-left mono-micro">
                  {MODULE_1_CHAPTERS.length - m1Passed} left
                </span>
              </Link>
              <Link to="/module-2" className="cert-mod-pill">
                <span className="mono-micro">MODULE 2</span>
                <strong>
                  {m2Passed} / {MODULE_2_CHAPTERS.length} passed
                </strong>
                <span className="cert-mod-left mono-micro">
                  {MODULE_2_CHAPTERS.length - m2Passed} left
                </span>
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="cert-main-grid">
          {/* Left: Certificate Preview */}
          <motion.section
            className="cert-preview-col"
            aria-label="Certificate preview"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
          >
            <div className="cert-name-bar">
              <label htmlFor="cert-recipient-name">
                Name on certificate
              </label>
              <input
                id="cert-recipient-name"
                type="text"
                placeholder="Enter your full name"
                value={recipientName}
                onChange={(e) => handleNameChange(e.target.value)}
              />
            </div>

            <div
              className={`cert-paper ${isUnlocked ? 'is-unlocked' : 'is-locked'}`}
            >
              <div className="cert-paper-border">
                <div className="cert-paper-top">
                  <div className="cert-paper-brand">
                    <InvestoLogoMark size={30} />
                    <span>Money Journey</span>
                  </div>
                  <span className="cert-paper-badge mono-micro">
                    {isUnlocked ? 'VERIFIED' : `${quizzesLeft} QUIZZES LEFT`}
                  </span>
                </div>

                <p className="cert-paper-kicker mono-micro">
                  CERTIFICATE OF COMPLETION
                </p>
                <p className="cert-paper-sub">This certifies that</p>
                <h2 className="cert-paper-name">{displayName}</h2>
                <p className="cert-paper-body">
                  has successfully completed all{' '}
                  <strong>{totalQuizzes} chapters and quizzes</strong> across{' '}
                  <em>Module 1: Introduction to Stock Markets</em> and{' '}
                  <em>Module 2: Stocks and Mutual Funds</em>.
                </p>

                <div className="cert-paper-footer">
                  <div>
                    <span className="mono-micro">ISSUED ON</span>
                    <strong>{isUnlocked ? todayFormatted : 'Pending completion'}</strong>
                  </div>
                  <div className="cert-seal" aria-hidden="true">
                    {isUnlocked ? <Award size={26} /> : <Lock size={22} />}
                  </div>
                  <div>
                    <span className="mono-micro">SCORE REQUIREMENT</span>
                    <strong>4 / 5 per chapter</strong>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Right: Quizzes Left Checklist */}
          <motion.section
            className="cert-list-col"
            aria-label="Quizzes remaining checklist"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT }}
          >
            <div className="cert-list-card">
              <div className="cert-list-head">
                <h2>
                  {isUnlocked
                    ? 'All quizzes completed'
                    : `Quizzes left (${quizzesLeft})`}
                </h2>
                <span className="mono-micro">
                  {passedCount}/{totalQuizzes} done
                </span>
              </div>

              {remainingChapters.length > 0 && (
                <ul className="cert-quiz-list" data-lenis-prevent>
                  {remainingChapters.map((ch) => {
                    const modNum = ch.moduleId === 'module-1' ? 1 : 2;
                    const best = progress[ch.slug]?.bestScore;
                    return (
                      <li key={ch.id}>
                        <Link
                          to={`/chapters/${ch.slug}/quiz`}
                          className="cert-quiz-item"
                        >
                          <span className="cert-quiz-tag mono-micro">
                            M{modNum} · CH {String(ch.number).padStart(2, '0')}
                          </span>
                          <span className="cert-quiz-name">{ch.title}</span>
                          <span className="cert-quiz-cta mono-micro">
                            {best !== undefined ? `Best ${best}/5 · ` : ''}
                            Take quiz →
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}

              {passedChapters.length > 0 && (
                <div className="cert-passed-block">
                  <p className="mono-micro cert-passed-title">
                    COMPLETED ({passedChapters.length})
                  </p>
                  <ul className="cert-passed-list" data-lenis-prevent>
                    {passedChapters.map((ch) => {
                      const modNum = ch.moduleId === 'module-1' ? 1 : 2;
                      return (
                        <li key={ch.id} className="cert-passed-item">
                          <Check size={14} strokeWidth={3} aria-hidden="true" />
                          <span>
                            M{modNum} Ch {ch.number}: {ch.title}
                          </span>
                          <span className="mono-micro">
                            {progress[ch.slug]?.bestScore ?? 4}/5
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
};
