import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  List,
} from 'lucide-react';
import {
  getChapterBySlug,
  getChaptersByModule,
  getNextChapter,
  getPrevChapter,
} from '../data/chapters';
import { getModuleById, MODULES } from '../data/modules';
import { ChapterSidebar } from '../components/ChapterSidebar';
import { RichTextRenderer } from '../components/RichTextRenderer';
import type { ProgressMap } from '../types/cms';

interface ChapterPageProps {
  progress: ProgressMap;
}

export const ChapterPage: React.FC<ChapterPageProps> = ({ progress }) => {
  const { slug } = useParams<{ slug: string }>();
  const chapter = slug ? getChapterBySlug(slug) : undefined;
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    setDrawerOpen(false);
  }, [slug]);

  if (!chapter) {
    return <Navigate to="/module-1" replace />;
  }

  const moduleItem = getModuleById(chapter.moduleId) ?? MODULES[0];
  const moduleChapters = getChaptersByModule(chapter.moduleId);
  const passedCount = moduleChapters.filter((ch) =>
    Boolean(progress[ch.slug]?.passed)
  ).length;
  const percentage =
    moduleChapters.length > 0
      ? Math.round((passedCount / moduleChapters.length) * 100)
      : 0;

  const prevChapter = getPrevChapter(chapter);
  const nextChapter = getNextChapter(chapter);
  const chapterProgress = progress[chapter.slug];
  const isPassed = Boolean(chapterProgress?.passed);
  const moduleRoute = moduleItem.route ?? '/module-1';

  return (
    <div className="chapter-page">
      <div className="reading-progress-bar" aria-hidden="true">
        <motion.div
          className="reading-progress-fill"
          style={{ scaleX: smoothScaleX }}
        />
      </div>

      <div className="mobile-chapter-toolbar">
        <button
          type="button"
          className="drawer-toggle-btn"
          onClick={() => setDrawerOpen(true)}
        >
          <List size={16} aria-hidden="true" />
          Chapters ({passedCount}/{moduleChapters.length})
        </button>
        <span className="mono-micro">
          Ch {chapter.number} of {moduleChapters.length}
        </span>
      </div>

      <div className="chapter-layout">
        <ChapterSidebar
          moduleItem={moduleItem}
          chapters={moduleChapters}
          activeSlug={chapter.slug}
          progress={progress}
          passedCount={passedCount}
          percentage={percentage}
          isMobileOpen={drawerOpen}
          onCloseMobile={() => setDrawerOpen(false)}
        />

        <main className="chapter-main">
          <article className="reading-column">
            <header className="chapter-header">
              <div className="chapter-kicker-row">
                <span className="mono-label">
                  Module {moduleItem.number} · Chapter {chapter.number} of{' '}
                  {moduleChapters.length}
                </span>
                <span className="meta-inline mono-micro">
                  <Clock size={13} aria-hidden="true" />
                  {chapter.readingTime}
                </span>
                {isPassed && (
                  <span className="status-badge badge-passed">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                    Quiz passed ({chapterProgress?.bestScore}/5)
                  </span>
                )}
              </div>

              <h1 className="chapter-title">{chapter.title}</h1>
              <p className="chapter-summary">{chapter.summary}</p>
            </header>

            <RichTextRenderer blocks={chapter.body} />

            <section className="takeaways-box" aria-labelledby="takeaways-heading">
              <div className="takeaways-header">
                <CheckCircle2 size={18} aria-hidden="true" />
                <h2 id="takeaways-heading">Key takeaways</h2>
              </div>
              <ul className="takeaways-list">
                {chapter.keyTakeaways.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </section>

            <div className="chapter-quiz-cta-card">
              <div>
                <span className="mono-micro">
                  MODULE {moduleItem.number} · CHAPTER {chapter.number} QUIZ · 5 QUESTIONS
                </span>
                <h3>Ready to lock this in?</h3>
                <p>
                  {isPassed
                    ? `You already passed with ${chapterProgress?.bestScore}/5. Retake anytime for a freshly shuffled run.`
                    : 'Score 4 out of 5 to mark this chapter complete and continue.'}
                </p>
              </div>
              <Link
                to={`/chapters/${chapter.slug}/quiz`}
                className="btn-split btn-split-lg"
              >
                <span className="btn-split-label">
                  {isPassed ? 'Retake the quiz' : 'Take the quiz'}
                </span>
                <span className="btn-split-arrow" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
              </Link>
            </div>

            <nav className="chapter-footer-nav" aria-label="Chapter pagination">
              {prevChapter ? (
                <Link
                  to={`/chapters/${prevChapter.slug}`}
                  className="pager-card pager-prev"
                >
                  <span className="pager-label mono-micro">
                    <ArrowLeft size={13} aria-hidden="true" />
                    Previous chapter
                  </span>
                  <span className="pager-title">
                    {prevChapter.number}. {prevChapter.title}
                  </span>
                </Link>
              ) : (
                <Link to={moduleRoute} className="pager-card pager-prev">
                  <span className="pager-label mono-micro">
                    <ArrowLeft size={13} aria-hidden="true" />
                    Back to overview
                  </span>
                  <span className="pager-title">
                    Module {moduleItem.number} Syllabus
                  </span>
                </Link>
              )}

              {nextChapter ? (
                <Link
                  to={`/chapters/${nextChapter.slug}`}
                  className="pager-card pager-next"
                >
                  <span className="pager-label mono-micro">
                    Next chapter
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                  <span className="pager-title">
                    {nextChapter.number}. {nextChapter.title}
                  </span>
                </Link>
              ) : (
                <Link to={moduleRoute} className="pager-card pager-next">
                  <span className="pager-label mono-micro">
                    Module {moduleItem.number} finished
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                  <span className="pager-title">
                    Module {moduleItem.number} Overview
                  </span>
                </Link>
              )}
            </nav>
          </article>
        </main>
      </div>
    </div>
  );
};
