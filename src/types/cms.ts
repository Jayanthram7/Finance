/**
 * CMS-equivalent TypeScript schemas for Investo.
 * Mirrors the exact requested Framer CMS collections:
 *   - Modules (scalable roadmap)
 *   - Chapters (number, title, summary, body, keyTakeaways, readingTime, quizSlug)
 *   - QuizQuestions (chapterRef, question, optionA..D, correctOption, explanation)
 */

export type ModuleStatus = 'active' | 'coming-soon';

export interface ModuleItem {
  id: string;
  number: number;
  slug: string;
  kicker: string;
  title: string;
  shortTitle: string;
  summary: string;
  status: ModuleStatus;
  chapterCount: number | null;
  illustrationKey:
    | 'module-1'
    | 'module-2'
    | 'technical'
    | 'fundamental'
    | 'futures'
    | 'options';
  route?: string;
}

export type ChapterArtKey =
  | 'chapter-1'
  | 'chapter-2'
  | 'chapter-3'
  | 'chapter-4'
  | 'chapter-5'
  | 'chapter-6'
  | 'chapter-7'
  | 'chapter-8'
  | 'chapter-9'
  | 'chapter-10'
  | 'chapter-11'
  | 'chapter-12'
  | 'chapter-13'
  | 'm2-1'
  | 'm2-2'
  | 'm2-3'
  | 'm2-4'
  | 'm2-5'
  | 'm2-6'
  | 'm2-7'
  | 'm2-8'
  | 'm2-9'
  | 'm2-10';

export type RichTextBlock =
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'callout'; variant: 'definition' | 'example' | 'note'; title: string; body: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { type: 'illustration'; key: ChapterArtKey; caption: string };

export interface ChapterItem {
  id: string;
  slug: string;
  moduleId: string;
  number: number;
  title: string;
  summary: string;
  readingTime: string; // e.g. "7 min read"
  quizSlug: string;
  isPlaceholderContent: boolean; // True for chapters 3-14 until real text is pasted in
  body: RichTextBlock[];
  keyTakeaways: string[];
}

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface QuizQuestionItem {
  id: string;
  chapterSlug: string;
  chapterNumber: number;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOption: OptionKey;
  explanation: string;
  isSamplePlaceholder?: boolean;
}

export interface ChapterProgress {
  passed: boolean;
  bestScore: number; // 0..5
  attempts: number;
  lastAttemptAt: string;
}

export type ProgressMap = Record<string, ChapterProgress>; // keyed by chapter slug
