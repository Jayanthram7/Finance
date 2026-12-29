import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Lock,
  RotateCcw,
  Trophy,
  X,
} from 'lucide-react';
import type { OptionKey, QuizQuestionItem } from '../types/cms';

export interface ShuffledOption {
  originalKey: OptionKey;
  text: string;
  displayLetter: 'A' | 'B' | 'C' | 'D';
}

export interface ShuffledQuestion {
  id: string;
  question: string;
  options: ShuffledOption[];
  correctOriginalKey: OptionKey;
  explanation: string;
}

const DISPLAY_LETTERS: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildShuffledQuiz(questions: QuizQuestionItem[]): ShuffledQuestion[] {
  return questions.map((q) => {
    const rawOptions: Array<{ originalKey: OptionKey; text: string }> = [
      { originalKey: 'A', text: q.optionA },
      { originalKey: 'B', text: q.optionB },
      { originalKey: 'C', text: q.optionC },
      { originalKey: 'D', text: q.optionD },
    ];
    const shuffled = shuffleArray(rawOptions).map((opt, idx) => ({
      ...opt,
      displayLetter: DISPLAY_LETTERS[idx],
    }));
    return {
      id: q.id,
      question: q.question,
      options: shuffled,
      correctOriginalKey: q.correctOption,
      explanation: q.explanation,
    };
  });
}

export interface QuizEngineProps {
  chapterSlug: string;
  chapterTitle: string;
  questions: QuizQuestionItem[];
  passMark?: number;
  previousBestScore?: number;
  previouslyPassed?: boolean;
  nextChapterLabel?: string;
  onComplete: (score: number, passed: boolean) => void;
  onContinueNext: () => void;
  onBackToChapter?: () => void;
}

/**
 * Portable React QuizEngine component (Framer Code Component ready).
 * Handles Fisher-Yates option shuffling per attempt, immediate feedback,
 * keyboard navigation (1-4 / A-D to answer, Enter to advance), pass gating,
 * and live ARIA announcements.
 */
export const QuizEngine: React.FC<QuizEngineProps> = ({
  chapterSlug,
  chapterTitle,
  questions,
  passMark = 4,
  previousBestScore = 0,
  previouslyPassed = false,
  nextChapterLabel = 'Continue to next chapter',
  onComplete,
  onContinueNext,
  onBackToChapter,
}) => {
  const [attemptSeed, setAttemptSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedKey, setSelectedKey] = useState<OptionKey | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const nextBtnRef = useRef<HTMLButtonElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  const quizItems = useMemo(
    () => buildShuffledQuiz(questions),
    // Re-shuffle options cleanly whenever chapter changes or user retries
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [chapterSlug, questions, attemptSeed]
  );

  // Reset cleanly when switching chapter quiz routes
  useEffect(() => {
    setCurrentIndex(0);
    setSelectedKey(null);
    setScore(0);
    setFinished(false);
    setAttemptSeed((n) => n + 1);
  }, [chapterSlug]);

  const totalQuestions = quizItems.length;
  const activeQuestion = quizItems[currentIndex];
  const hasAnswered = selectedKey !== null;
  const isCorrect =
    hasAnswered &&
    activeQuestion &&
    selectedKey === activeQuestion.correctOriginalKey;
  const passed = score >= passMark;
  const effectiveBest = Math.max(previousBestScore, finished ? score : 0);
  const isUnlocked = passed || previouslyPassed;

  const handleSelect = useCallback(
    (originalKey: OptionKey) => {
      if (hasAnswered || finished || !activeQuestion) return;
      setSelectedKey(originalKey);
      if (originalKey === activeQuestion.correctOriginalKey) {
        setScore((s) => s + 1);
      }
      // Move focus smoothly to the Next button for effortless keyboard flow
      window.setTimeout(() => {
        nextBtnRef.current?.focus();
      }, 40);
    },
    [hasAnswered, finished, activeQuestion]
  );

  const handleNext = useCallback(() => {
    if (!hasAnswered) return;
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((i) => i + 1);
      setSelectedKey(null);
      window.setTimeout(() => {
        headingRef.current?.focus();
      }, 20);
    } else {
      setFinished(true);
      onComplete(score, score >= passMark);
      window.setTimeout(() => {
        headingRef.current?.focus();
      }, 20);
    }
  }, [hasAnswered, currentIndex, totalQuestions, score, passMark, onComplete]);

  const handleRetry = useCallback(() => {
    setCurrentIndex(0);
    setSelectedKey(null);
    setScore(0);
    setFinished(false);
    setAttemptSeed((s) => s + 1);
    window.setTimeout(() => {
      headingRef.current?.focus();
    }, 20);
  }, []);

  // Keyboard shortcuts: 1-4 or A-D to select option, Enter to continue
  useEffect(() => {
    if (finished || !activeQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (!hasAnswered) {
        const key = e.key.toUpperCase();
        let idx = -1;
        if (['1', '2', '3', '4'].includes(key)) idx = Number(key) - 1;
        else if (['A', 'B', 'C', 'D'].includes(key))
          idx = DISPLAY_LETTERS.indexOf(key as OptionKey);
        if (idx >= 0 && activeQuestion.options[idx]) {
          e.preventDefault();
          handleSelect(activeQuestion.options[idx].originalKey);
        }
      } else if (e.key === 'Enter' && target !== nextBtnRef.current) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, activeQuestion, hasAnswered, handleSelect, handleNext]);

  if (!questions.length) {
    return (
      <div className="quiz-card">
        <p className="quiz-question">No quiz questions found for this chapter yet.</p>
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((score / totalQuestions) * 100);
    return (
      <section className="quiz-card quiz-result-card" aria-label="Quiz results">
        <div
          className={`quiz-result-icon ${passed ? 'is-pass' : 'is-fail'}`}
          aria-hidden="true"
        >
          {passed ? <Trophy size={28} /> : <RotateCcw size={26} />}
        </div>

        <p className="mono-label">
          {passed ? 'QUIZ PASSED' : 'NOT QUITE YET'}
        </p>

        <h2 ref={headingRef} tabIndex={-1} className="quiz-result-heading">
          You scored {score} out of {totalQuestions}
        </h2>

        <p className="quiz-result-sub">
          {passed
            ? `Solid work on ${chapterTitle}. You crossed the ${passMark} out of ${totalQuestions} pass mark (${pct}%). Progress saved automatically.`
            : `You need at least ${passMark} out of ${totalQuestions} to unlock the next chapter. Review the feedback or skim the chapter, then retry with freshly shuffled options.`}
        </p>

        <div className="quiz-score-strip">
          <div className="quiz-score-stat">
            <span className="mono-micro">THIS ATTEMPT</span>
            <strong>
              {score} / {totalQuestions}
            </strong>
          </div>
          <div className="quiz-score-stat">
            <span className="mono-micro">BEST SCORE</span>
            <strong>
              {effectiveBest} / {totalQuestions}
            </strong>
          </div>
          <div className="quiz-score-stat">
            <span className="mono-micro">PASS MARK</span>
            <strong>
              {passMark} / {totalQuestions}
            </strong>
          </div>
        </div>

        <div className="quiz-result-actions">
          <button
            type="button"
            className="btn-outline"
            onClick={handleRetry}
          >
            <RotateCcw size={16} />
            Retry quiz
          </button>

          <button
            type="button"
            className="btn-split"
            disabled={!isUnlocked}
            onClick={onContinueNext}
            title={
              isUnlocked
                ? nextChapterLabel
                : `Score at least ${passMark} out of ${totalQuestions} to unlock`
            }
          >
            <span className="btn-split-label">{nextChapterLabel}</span>
            <span className="btn-split-arrow">
              {isUnlocked ? <ArrowRight size={17} /> : <Lock size={15} />}
            </span>
          </button>
        </div>

        {!isUnlocked && (
          <p className="quiz-gate-hint">
            <Lock size={13} aria-hidden="true" />
            &ldquo;Continue to next chapter&rdquo; unlocks once you score {passMark} or higher.
          </p>
        )}

        {onBackToChapter && (
          <button
            type="button"
            className="quiz-back-inline"
            onClick={onBackToChapter}
          >
            Review chapter notes again
          </button>
        )}
      </section>
    );
  }

  const progressPct = ((currentIndex + (hasAnswered ? 1 : 0)) / totalQuestions) * 100;

  return (
    <section className="quiz-card" aria-label={`Quiz for ${chapterTitle}`}>
      {/* Header progress indicator */}
      <div className="quiz-header">
        <div className="quiz-step-row">
          <span className="mono-label">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <span className="mono-micro quiz-pass-tag">
            Pass mark: {passMark}/{totalQuestions}
          </span>
        </div>
        <div
          className="quiz-progress-track"
          role="progressbar"
          aria-valuenow={currentIndex + (hasAnswered ? 1 : 0)}
          aria-valuemin={0}
          aria-valuemax={totalQuestions}
          aria-label="Quiz progress"
        >
          <div
            className="quiz-progress-fill"
            style={{ width: `${Math.max(8, progressPct)}%` }}
          />
        </div>
      </div>

      {/* Question prompt */}
      <h2 ref={headingRef} tabIndex={-1} className="quiz-question">
        {activeQuestion.question}
      </h2>

      {/* Options */}
      <div
        className="quiz-options"
        role="radiogroup"
        aria-label="Answer choices"
      >
        {activeQuestion.options.map((option) => {
          const isSelected = selectedKey === option.originalKey;
          const isThisCorrect =
            option.originalKey === activeQuestion.correctOriginalKey;

          let stateClass = '';
          if (hasAnswered) {
            if (isThisCorrect) stateClass = 'is-correct';
            else if (isSelected && !isThisCorrect) stateClass = 'is-incorrect';
            else stateClass = 'is-dimmed';
          }

          return (
            <button
              key={option.originalKey}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={hasAnswered}
              onClick={() => handleSelect(option.originalKey)}
              className={`quiz-option ${stateClass}`}
            >
              <span className="quiz-option-letter" aria-hidden="true">
                {option.displayLetter}
              </span>
              <span className="quiz-option-text">{option.text}</span>
              {hasAnswered && isThisCorrect && (
                <span className="quiz-option-icon is-correct" aria-label="Correct answer">
                  <Check size={17} strokeWidth={2.8} />
                </span>
              )}
              {hasAnswered && isSelected && !isThisCorrect && (
                <span className="quiz-option-icon is-incorrect" aria-label="Incorrect choice">
                  <X size={17} strokeWidth={2.8} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Instant Feedback & Explanation */}
      <div aria-live="polite" aria-atomic="true">
        {hasAnswered && (
          <div
            className={`quiz-feedback ${isCorrect ? 'is-correct' : 'is-incorrect'}`}
          >
            <div className="quiz-feedback-head">
              {isCorrect ? (
                <>
                  <Check size={17} strokeWidth={2.8} aria-hidden="true" />
                  <strong>Correct</strong>
                </>
              ) : (
                <>
                  <X size={17} strokeWidth={2.8} aria-hidden="true" />
                  <strong>Incorrect</strong>
                </>
              )}
            </div>
            <p className="quiz-feedback-text">{activeQuestion.explanation}</p>
          </div>
        )}
      </div>

      {/* Footer row */}
      <div className="quiz-footer">
        <span className="quiz-kbd-hint">
          {hasAnswered ? 'Press Enter to continue' : 'Tip: press A–D or 1–4'}
        </span>
        {hasAnswered && (
          <button
            ref={nextBtnRef}
            type="button"
            className="btn-split"
            onClick={handleNext}
          >
            <span className="btn-split-label">
              {currentIndex + 1 < totalQuestions ? 'Next' : 'See score'}
            </span>
            <span className="btn-split-arrow">
              <ArrowRight size={17} />
            </span>
          </button>
        )}
      </div>
    </section>
  );
};
