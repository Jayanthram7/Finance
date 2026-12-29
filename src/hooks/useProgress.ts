import { useCallback, useEffect, useState } from 'react';
import type { ChapterProgress, ProgressMap } from '../types/cms';

const STORAGE_KEY = 'investo_progress_v1';
const STORAGE_EVENT = 'investo-progress-updated';

export function readProgress(): ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as ProgressMap) : {};
  } catch {
    return {};
  }
}

export function saveQuizAttempt(
  chapterSlug: string,
  score: number,
  passMark = 4
): ProgressMap {
  const current = readProgress();
  const prev: ChapterProgress | undefined = current[chapterSlug];
  const passedNow = score >= passMark;

  const updated: ProgressMap = {
    ...current,
    [chapterSlug]: {
      passed: Boolean(prev?.passed || passedNow),
      bestScore: Math.max(prev?.bestScore ?? 0, score),
      attempts: (prev?.attempts ?? 0) + 1,
      lastAttemptAt: new Date().toISOString(),
    },
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: updated }));
  } catch {
    // Ignore storage quota errors gracefully
  }

  return updated;
}

export function clearAllProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: {} }));
  } catch {
    // Ignore
  }
}

export function useProgress(totalChapters = 13) {
  const [progress, setProgress] = useState<ProgressMap>(() => readProgress());

  useEffect(() => {
    const handleSync = (event: Event) => {
      const custom = event as CustomEvent<ProgressMap>;
      setProgress(custom.detail ?? readProgress());
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setProgress(readProgress());
      }
    };
    window.addEventListener(STORAGE_EVENT, handleSync);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(STORAGE_EVENT, handleSync);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const recordQuiz = useCallback(
    (chapterSlug: string, score: number, passMark = 4) => {
      const next = saveQuizAttempt(chapterSlug, score, passMark);
      setProgress(next);
      return next;
    },
    []
  );

  const resetProgress = useCallback(() => {
    clearAllProgress();
    setProgress({});
  }, []);

  const passedCount = Object.values(progress).filter((p) => p.passed).length;
  const percentage =
    totalChapters > 0 ? Math.round((passedCount / totalChapters) * 100) : 0;

  return {
    progress,
    passedCount,
    percentage,
    recordQuiz,
    resetProgress,
  };
}
