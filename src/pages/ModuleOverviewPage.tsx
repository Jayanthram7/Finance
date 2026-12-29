import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Clock, RotateCcw } from 'lucide-react';
import { getChaptersByModule } from '../data/chapters';
import { getModuleById, MODULES } from '../data/modules';
import { ModuleIllustration } from '../components/illustrations/ModuleIllustrations';
import type { ProgressMap } from '../types/cms';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface ModuleOverviewPageProps {
  moduleId?: string;
  progress: ProgressMap;
  onResetProgress: () => void;
}

type FilterMode = 'all' | 'not-started' | 'passed';

export const ModuleOverviewPage: React.FC<ModuleOverviewPageProps> = ({
  moduleId = 'module-1',
  progress,
  onResetProgress,
}) => {
  const moduleItem = getModuleById(moduleId) ?? MODULES[0];
  const moduleChapters = getChaptersByModule(moduleItem.id);
  const passedCount = moduleChapters.filter((ch) =>
    Boolean(progress[ch.slug]?.passed)
  ).length;
  const percentage =
    moduleChapters.length > 0
      ? Math.round((passedCount / moduleChapters.length) * 100)
      : 0;

  const [filter, setFilter] = useState<FilterMode>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const filteredChapters = useMemo(() => {
    if (filter === 'passed') {
      return moduleChapters.filter((ch) => Boolean(progress[ch.slug]?.passed));
    }
    if (filter === 'not-started') {
      return moduleChapters.filter((ch) => !progress[ch.slug]?.passed);
    }
    return moduleChapters;
  }, [filter, progress, moduleChapters]);

  const nextUnreadChapter =
    moduleChapters.find((ch) => !progress[ch.slug]?.passed) ?? moduleChapters[0];

  return (
    <div className="overview-page">
      <section className="overview-hero">
        <div className="hero-grid-bg hero-grid-soft" aria-hidden="true" />
        <div className="container overview-hero-inner">
          <div className="overview-hero-copy">
            <p className="mono-label section-kicker">
              MODULE {String(moduleItem.number).padStart(2, '0')} · {moduleChapters.length} CHAPTERS
            </p>
            <h1 className="overview-title">{moduleItem.title}</h1>
            <p className="overview-lead">{moduleItem.summary}</p>

            {/* Overall Module Progress Card */}
            <div className="overview-progress-card">
              <div className="overview-progress-top">
                <div>
                  <span className="mono-micro">
                    MODULE {moduleItem.number} PROGRESS
                  </span>
                  <div className="overview-progress-numbers">
                    <strong>{percentage}%</strong>
                    <span className="overview-progress-count">
                      {passedCount} of {moduleChapters.length} quizzes passed
                    </span>
                  </div>
                </div>
                {nextUnreadChapter && (
                  <Link
                    to={`/chapters/${nextUnreadChapter.slug}`}
                    className="btn-split"
                  >
                    <span className="btn-split-label">
                      {passedCount === 0
                        ? 'Start Chapter 1'
                        : passedCount === moduleChapters.length
                          ? 'Review Chapter 1'
                          : `Resume Ch ${nextUnreadChapter.number}`}
                    </span>
                    <span className="btn-split-arrow" aria-hidden="true">
                      <ArrowRight size={17} />
                    </span>
                  </Link>
                )}
              </div>

              <div
                className="overall-progress-track"
                role="progressbar"
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Overall Module ${moduleItem.number} progress`}
              >
                <div
                  className="overall-progress-fill"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              {passedCount > 0 && (
                <div className="overview-reset-row">
                  {!confirmReset ? (
                    <button
                      type="button"
                      className="text-link-btn mono-micro"
                      onClick={() => setConfirmReset(true)}
                    >
                      <RotateCcw size={12} aria-hidden="true" />
                      Reset saved progress
                    </button>
                  ) : (
                    <div className="reset-confirm-inline">
                      <span className="mono-micro">Clear all quiz progress?</span>
                      <button
                        type="button"
                        className="reset-confirm-yes mono-micro"
                        onClick={() => {
                          onResetProgress();
                          setConfirmReset(false);
                        }}
                      >
                        Yes, reset
                      </button>
                      <button
                        type="button"
                        className="text-link-btn mono-micro"
                        onClick={() => setConfirmReset(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="overview-hero-art" aria-hidden="true">
            <div className="overview-art-frame">
              <ModuleIllustration artKey={moduleItem.illustrationKey} />
            </div>
          </div>
        </div>
      </section>

      {/* Filter bar + Chapter Cards */}
      <section className="section overview-list-section">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-tabs" role="tablist" aria-label="Filter chapters">
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                className={`filter-tab ${filter === 'all' ? 'is-active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All ({moduleChapters.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'not-started'}
                className={`filter-tab ${filter === 'not-started' ? 'is-active' : ''}`}
                onClick={() => setFilter('not-started')}
              >
                Not started ({moduleChapters.length - passedCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'passed'}
                className={`filter-tab ${filter === 'passed' ? 'is-active' : ''}`}
                onClick={() => setFilter('passed')}
              >
                Quiz passed ({passedCount})
              </button>
            </div>
            <span className="mono-micro filter-note">
              All {moduleChapters.length} chapters ready to read · Self-paced with 5-question quizzes
            </span>
          </div>

          {filteredChapters.length === 0 ? (
            <div className="empty-filter-box">
              <p>No chapters match this filter yet.</p>
              <button
                type="button"
                className="btn-outline"
                onClick={() => setFilter('all')}
              >
                Show all {moduleChapters.length} chapters
              </button>
            </div>
          ) : (
            <div className="chapters-grid">
              {filteredChapters.map((ch, idx) => {
                const status = progress[ch.slug];
                const isPassed = Boolean(status?.passed);

                return (
                  <motion.article
                    key={ch.id}
                    className={`chapter-card ${isPassed ? 'is-passed' : ''}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.44,
                      delay: (idx % 3) * 0.05,
                      ease: EASE_OUT,
                    }}
                  >
                    <div className="chapter-card-top">
                      <span className="chapter-num-badge mono-micro">
                        CH {String(ch.number).padStart(2, '0')}
                      </span>
                      <span
                        className={`status-badge ${
                          isPassed ? 'badge-passed' : 'badge-neutral'
                        }`}
                      >
                        {isPassed ? (
                          <>
                            <Check size={12} strokeWidth={3} aria-hidden="true" />
                            Quiz passed
                          </>
                        ) : (
                          'Not started'
                        )}
                      </span>
                    </div>

                    <h2 className="chapter-card-title">
                      <Link to={`/chapters/${ch.slug}`}>{ch.title}</Link>
                    </h2>

                    <p className="chapter-card-summary">{ch.summary}</p>

                    <div className="chapter-card-footer">
                      <div className="chapter-card-meta mono-micro">
                        <span className="meta-inline">
                          <Clock size={13} aria-hidden="true" />
                          {ch.readingTime}
                        </span>
                        {status?.bestScore !== undefined && (
                          <span className="meta-best">
                            Best: {status.bestScore}/5
                          </span>
                        )}
                      </div>

                      <div className="chapter-card-actions">
                        <Link
                          to={`/chapters/${ch.slug}/quiz`}
                          className="card-quiz-link mono-micro"
                        >
                          Quiz
                        </Link>
                        <Link
                          to={`/chapters/${ch.slug}`}
                          className="card-read-link"
                          aria-label={`Read chapter ${ch.number}: ${ch.title}`}
                        >
                          Read
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
