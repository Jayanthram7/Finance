import type { ChapterItem } from '../types/cms';
import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { MODULE_2_PART_1 } from './module2Part1';
import { MODULE_2_PART_2 } from './module2Part2';

export const MODULE_1_CHAPTERS: ChapterItem[] = [
  ...CHAPTERS_PART_1,
  ...CHAPTERS_PART_2,
];

export const MODULE_2_CHAPTERS: ChapterItem[] = [
  ...MODULE_2_PART_1,
  ...MODULE_2_PART_2,
];

/** Backwards-compatible default export referencing Module 1 chapters. */
export const CHAPTERS: ChapterItem[] = MODULE_1_CHAPTERS;

export const ALL_CHAPTERS: ChapterItem[] = [
  ...MODULE_1_CHAPTERS,
  ...MODULE_2_CHAPTERS,
];

export function getChaptersByModule(moduleId: string): ChapterItem[] {
  return ALL_CHAPTERS.filter((c) => c.moduleId === moduleId);
}

export function getChapterBySlug(slug: string): ChapterItem | undefined {
  return ALL_CHAPTERS.find((c) => c.slug === slug);
}

export function getNextChapter(
  current: ChapterItem | number
): ChapterItem | undefined {
  if (typeof current === 'number') {
    return MODULE_1_CHAPTERS.find((c) => c.number === current + 1);
  }
  const siblings = getChaptersByModule(current.moduleId);
  return siblings.find((c) => c.number === current.number + 1);
}

export function getPrevChapter(
  current: ChapterItem | number
): ChapterItem | undefined {
  if (typeof current === 'number') {
    return MODULE_1_CHAPTERS.find((c) => c.number === current - 1);
  }
  const siblings = getChaptersByModule(current.moduleId);
  return siblings.find((c) => c.number === current.number - 1);
}
