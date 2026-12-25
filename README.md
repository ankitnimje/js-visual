# JS Visual
Independent interactive companion to Namaste JavaScript. MVP includes one complete lesson, original explanations, memory simulator, thread comparison, flashcards, quiz, completion and bookmark state. State is stored in the current browser; no account or database.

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
Lesson content lives in `content/episode-01.mdx`. Interactive components are in `components/interactive.tsx`. The button follows the shadcn/ui source-owned component pattern; `components.json` enables adding further components. Add lesson routes and unique storage keys when expanding beyond this MVP. Simulations are deterministic teaching examples, not a general JavaScript interpreter. The course video is embedded from YouTube; playback requires internet and may be subject to embedding restrictions. All explanations are original companion material, not a transcript. No official affiliation implied.
