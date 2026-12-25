# JS Visual

JS Visual is an independent interactive study companion for **Namaste JavaScript Season 1**. It helps you learn how JavaScript actually runs: execution contexts, the call stack, hoisting, scope, closures, the event loop, and the array helpers used in everyday frontend code.

The original course is a free video series by Akshay Saini. This app does not replace those videos. Each lesson page can embed the original YouTube lesson, then walks you through original notes, diagrams, and small simulators so the ideas are easier to see and remember.

These pages are original companion material, not a transcript. There is no official affiliation with the instructor or the Namaste JavaScript series.

## What you can do

- Follow 21 chapters: the course intro, episodes 1–19, and the Diwali Q&A review.
- Watch the original lesson, then read notes written in original language.
- Predict an output before you run a simulator, then check your guess.
- Step through teaching models of execution, the call stack, hoisting, scope lookup, the event loop, timers, and `map` / `filter` / `reduce`.
- Review with flashcards, a one-question-at-a-time quiz, and interview questions. The number of cards and questions follows the chapter, so some lessons have a shorter set and denser lessons have more.
- Track progress with completion, bookmarks, continue-learning, search, and lesson filters.
- Switch light, dark, or system themes. Progress stays in the current browser; no account or database is required.

Playlist celebration and life-update videos are omitted because they are not lesson chapters.

## Run locally

Use Node.js 22 or a supported newer LTS.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Before publishing run `npm run typecheck` and `npm run build`. Commit the generated package-lock.json.

## Publish on Vercel

Create a GitHub repository, push this directory, import the repository in Vercel, select Next.js and deploy. No environment variables required. Use the latest patched compatible dependencies and review npm audit before deployment.

## Extend

Lesson metadata lives in `lib/course.ts`. Flashcards, quizzes, and interview questions live in `lib/study.ts`. Lesson notes live in `content/*.mdx`. Interactive components are in `components/interactive.tsx`, `components/sims.tsx`, and `components/learn.tsx`. The button follows the shadcn/ui source-owned component pattern; `components.json` enables adding further components. Each lesson has unique storage keys. Simulations are deterministic teaching examples, not a general JavaScript interpreter. Course videos are embedded from YouTube; playback requires internet and may be subject to embedding restrictions.
