import React, { useEffect } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import {
  getChapterBySlug,
  getChaptersByModule,
  getNextChapter,
} from '../data/chapters';
import { getModuleById, MODULES } from '../data/modules';
import { getQuestionsByChapterSlug } from '../data/quizQuestions';
import { QuizEngine } from '../components/QuizEngine';
import type { ProgressMap } from '../types/cms';

interface QuizPageProps {
  progress: ProgressMap;
  onRecordQuiz: (chapterSlug: string, score: number, passMark?: number) => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({
  progress,
  onRecordQuiz,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  const chapter = slug ? getChapterBySlug(slug) : undefined;
  if (!chapter) {
    return <Navigate to="/module-1" replace />;
  }

  const moduleItem = getModuleById(chapter.moduleId) ?? MODULES[0];
  const moduleChapters = getChaptersByModule(chapter.moduleId);
  const questions = getQuestionsByChapterSlug(chapter.slug);
  const nextChapter = getNextChapter(chapter);
  const prevProgress = progress[chapter.slug];
  const hasPlaceholderQuestions = questions.some((q) => q.isSamplePlaceholder);
  const moduleRoute = moduleItem.route ?? '/module-1';

  return (
    <div className="quiz-page">
      <div className="hero-grid-bg hero-grid-soft" aria-hidden="true" />
      <div className="container quiz-page-inner">
        <div className="quiz-page-top">
          <Link
            to={`/chapters/${chapter.slug}`}
            className="back-link mono-micro"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Chapter {chapter.number}
          </Link>

          <span className="mono-label">
            Module {moduleItem.number} · Chapter {chapter.number} of{' '}
            {moduleChapters.length} · Quiz
          </span>

          <h1 className="quiz-page-title">{chapter.title}</h1>
          <p className="quiz-page-sub">
            Answer all 5 questions. Options reshuffle on every attempt — score
            4 out of 5 to pass and continue.
          </p>

          {hasPlaceholderQuestions && (
            <div className="quiz-placeholder-notice">
              <Info size={15} aria-hidden="true" />
              <span>
                Starter quiz questions — swap anytime in{' '}
                <code>src/data/quizQuestions.ts</code>.
              </span>
            </div>
          )}
        </div>

        <QuizEngine
          chapterSlug={chapter.slug}
          chapterTitle={chapter.title}
          questions={questions}
          passMark={4}
          previousBestScore={prevProgress?.bestScore ?? 0}
          previouslyPassed={Boolean(prevProgress?.passed)}
          nextChapterLabel={
            nextChapter
              ? `Continue to next chapter`
              : `Back to Module ${moduleItem.number} overview`
          }
          onComplete={(score) => onRecordQuiz(chapter.slug, score, 4)}
          onContinueNext={() => {
            if (nextChapter) {
              navigate(`/chapters/${nextChapter.slug}`);
            } else {
              navigate(moduleRoute);
            }
          }}
          onBackToChapter={() => navigate(`/chapters/${chapter.slug}`)}
        />
      </div>
    </div>
  );
};
