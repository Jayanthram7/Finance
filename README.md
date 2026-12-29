# Investo — From first rupee to confident investor

A calm, neo-editorial multi-page learning website teaching investing and the Indian stock market. Version 1 ships **Module 1: Introduction to Stock Markets** (14 chapters + interactive quizzes), with a scalable roadmap ready for Technical Analysis, Fundamental Analysis, Futures, and Options.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Where to paste your content

- **Modules Roadmap:** [`src/data/modules.ts`](src/data/modules.ts)
- **Chapters CMS Collection (14 chapters):** [`src/data/chapters.ts`](src/data/chapters.ts)
  - Chapters 1 and 2 contain full authored beginner content with Indian numbering (`Rs.`, `lakh`, `crore`).
  - Chapters 3–14 are structured placeholders ready for pasting your final lesson text, definition/example callouts, tables, and key takeaways.
- **Quiz Questions CMS Collection (5 MCQs per chapter):** [`src/data/quizQuestions.ts`](src/data/quizQuestions.ts)
  - Chapters 1 and 2 have tailored questions; Chapters 3–14 have baseline starter questions marked `isSamplePlaceholder: true`.

## Portable Quiz Component (Framer-ready)

[`src/components/QuizEngine.tsx`](src/components/QuizEngine.tsx) is a self-contained React quiz engine featuring:
- One question at a time with progress bar (`1 of 5` → `5 of 5`)
- Fisher-Yates option shuffling on every attempt / retry
- Immediate correct/incorrect feedback with one-line explanation
- Pass mark of **4 out of 5** (`Continue to next chapter` unlocked only on pass)
- Keyboard navigation (`A`–`D` or `1`–`4` to select, `Enter` to advance) and visible focus states
- Progress persisted in `localStorage` (`investo_progress_v1`) via [`src/hooks/useProgress.ts`](src/hooks/useProgress.ts)

## Custom Illustrations

Bespoke crisp vector artwork inspired by neo-editorial isometric fintech art and monochrome ink caricature strips lives in `src/components/illustrations/`:
- `HeroIsometric.tsx` — Isometric Indian market desk (`₹` stamp block, `IPO` folder, `NSE`, `BSE`, `BUY`, `SIP`, mug, pencil, sparkles)
- `ModuleIllustrations.tsx` — Featured green Module 1 cube cluster + coming-soon module spot art
- `HowItWorksCaricature.tsx` — Monochrome black-ink investor caricature climbing 4 stepped pedestals
- `ChapterSpotIllustrations.tsx` — Spot illustrations for Chapters 1 and 2
