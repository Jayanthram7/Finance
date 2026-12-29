import type { ModuleItem } from '../types/cms';

/**
 * Scalable Modules collection.
 * Module 1 (13 chapters) and Module 2 (10 chapters) are active.
 * Future modules unlock cleanly by setting `status: 'active'`, `chapterCount`, and `route`.
 */
export const MODULES: ModuleItem[] = [
  {
    id: 'module-1',
    number: 1,
    slug: 'intro-to-stock-markets',
    kicker: 'MODULE 01 · FOUNDATION',
    title: 'Introduction to Stock Markets',
    shortTitle: 'Stock Markets 101',
    summary:
      'Start from scratch: why investing beats inflation, how SEBI regulates Indian markets, how IPOs work, clearing, settlement, and placing your first calm trade.',
    status: 'active',
    chapterCount: 13,
    illustrationKey: 'module-1',
    route: '/module-1',
  },
  {
    id: 'module-2',
    number: 2,
    slug: 'stocks-and-mutual-funds',
    kicker: 'MODULE 02 · INVESTING',
    title: 'Stocks and Mutual Funds',
    shortTitle: 'Stocks & Mutual Funds',
    summary:
      'Types of stocks & mutual funds, P/E, P/B, book value, face value, YoY growth, SIPs, index funds, typical returns vs gold, and building your first calm portfolio.',
    status: 'active',
    chapterCount: 10,
    illustrationKey: 'module-2',
    route: '/module-2',
  },
  {
    id: 'module-3',
    number: 3,
    slug: 'technical-analysis',
    kicker: 'MODULE 03 · CHARTS',
    title: 'Technical Analysis',
    shortTitle: 'Technical Analysis',
    summary:
      'Read candlesticks, support and resistance, trends, volumes, and disciplined risk-reward setups without chasing noise.',
    status: 'coming-soon',
    chapterCount: null,
    illustrationKey: 'technical',
  },
  {
    id: 'module-4',
    number: 4,
    slug: 'fundamental-analysis',
    kicker: 'MODULE 04 · BUSINESSES',
    title: 'Fundamental Analysis',
    shortTitle: 'Fundamental Analysis',
    summary:
      'Deep-dive into annual reports, P&L statements, balance sheets, cash flows, and valuation frameworks to judge real businesses.',
    status: 'coming-soon',
    chapterCount: null,
    illustrationKey: 'fundamental',
  },
  {
    id: 'module-5',
    number: 5,
    slug: 'futures-and-options',
    kicker: 'MODULE 05 · DERIVATIVES',
    title: 'Futures & Options',
    shortTitle: 'Futures & Options',
    summary:
      'Learn how equity and index futures, margins, calls, puts, payoff diagrams, option Greeks, and risk-defined strategies work.',
    status: 'coming-soon',
    chapterCount: null,
    illustrationKey: 'options',
  },
];

export const ACTIVE_MODULE = MODULES[0];
export const MODULE_2 = MODULES[1];

export function getModuleById(moduleId: string): ModuleItem | undefined {
  return MODULES.find((m) => m.id === moduleId);
}
