# Hanyu Path (prototype)

Duolingo-style Chinese course for overseas learners, aligned to the HSK 3.0 syllabus.
One Expo (React Native + TypeScript) codebase for web, Android and iOS.

## Run

```bash
npm install
npx expo start --web           # dev server
npm run check:content          # HSK level + teach-before-use checks
npx tsc --noEmit               # typecheck
npm run build:preview          # dist/single.html, a self-contained web preview
```

## Layout

- `src/content/` — course data (`hsk1-unit1.ts`), word list with HSK levels (`words.ts`), types, and the content checker (`check.ts`).
- `src/state/` — saved progress (`progress.ts`) and the lesson-attempt reducer (`session.ts`).
- `src/exercises/` — exercise screens; `ChoiceExercise` powers every pick-one type.
- `src/screens/` — learning path and lesson screens.

Content is original; *New Concept Chinese* is used only as a structural reference.
All text is AI-drafted and awaits review by a teaching researcher.

## Deploy (Cloudflare Pages)

Pages project `hanyu-path` (https://hanyu-path.pages.dev) builds `main` on every push: build command `npx expo export -p web` (same as `npm run build:web`), output directory `dist`, Node from `.node-version`. `public/_headers` is copied into `dist` and sets the microphone permission and long caching for hashed bundles.

## More

- `npm run build:preview` writes `dist/single.html`; add `--offline` to `scripts/build-single-html.mjs` for a file with no external requests.
- `npx tsx scripts/gen-strokes.ts` regenerates stroke-order data after adding words (data: hanzi-writer-data, Arphic Public License, see `licenses/`).
- `e2e/` holds Puppeteer scripts that play every lesson at several screen sizes. They expect the preview at `/home/claude/hanyu-preview.html` and `puppeteer-core`; adjust paths before running elsewhere.
- Spaced review uses `ts-fsrs` (`src/state/srs.ts`); progress is stored on the device only.
- Target market: Indonesia (Android first). UI languages: English and Indonesian.
