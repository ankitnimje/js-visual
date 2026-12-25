# JS Visual
Independent interactive companion to Namaste JavaScript Season 1. The app includes original notes for the intro, episodes 1–19, and the Diwali Q&A, with simulators, flashcards, quizzes, completion, and bookmarks. State is stored in the current browser; no account or database.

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
Lesson metadata lives in `lib/course.ts`. Flashcards and quizzes live in `lib/study.ts`. Lesson notes live in `content/*.mdx`. Interactive components are in `components/interactive.tsx` and `components/sims.tsx`. The button follows the shadcn/ui source-owned component pattern; `components.json` enables adding further components. Each lesson has unique storage keys. Simulations are deterministic teaching examples, not a general JavaScript interpreter. Course videos are embedded from YouTube; playback requires internet and may be subject to embedding restrictions. All explanations are original companion material, not a transcript. No official affiliation implied. Playlist celebration and life-update videos are omitted because they are not lesson chapters.
