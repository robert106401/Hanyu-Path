# Mandarin Lines — instructions for coding agents

Mandarin Lines is a Duolingo-style Chinese course (HSK 1–6 plus life, work and study tracks) for overseas learners. One Expo (React Native + TypeScript) codebase builds the website (mandarinlines.com) and the iPhone and Android apps.

**Read `docs/contributing.md` before starting any task.** It is the full team workflow (in Chinese). The short version:

## Git workflow (must follow)

Several developers work in this repository at the same time: Hui, Codex on Hui's Mac, and Claude sessions in the cloud.

1. Start every task from the latest main: `git checkout main && git pull origin main`.
2. Create one new branch per task: `git checkout -b codex/<topic>` (lowercase, hyphens). Branches named `claude/...` belong to Claude sessions: never check them out to edit or push to them.
3. Never commit on main, never push to main, never merge a pull request. Hui or the coordinator merges in batches and bumps the version number; do not edit `src/release/notes.ts` or the version in `app.json` / `package.json`.
4. Commit in small steps with a one-line message; stage only the files you changed (no `git add -A`).
5. Push your branch the same day (`git push -u origin codex/<topic>`), even unfinished work. When the task is done and the checks pass, open a pull request into main describing what changed, why, which checks ran, with before/after screenshots for any visual change.
6. When main moves on: `git fetch origin && git merge origin/main` on a branch you already pushed (no force-push); `git rebase origin/main` only for a branch never pushed. For conflicts in generated files, take main's version and regenerate (`npm run art:sync`, `npx tsx scripts/gen-strokes.ts`).

## Checks before every push

```bash
npx tsc --noEmit          # must be clean
npm run check:content     # must be clean
```

Also run the area checks your change touches (`check:design` for any screen change, `check:grammar`, `check:exams`, `check:placement`, `check:share`, `check:platform` / `check:native`, `check:usage`, `check:uper-feed`, `npx tsx scripts/audit-syllabus.ts`); see `docs/contributing.md` §3. Never report a task as done with a failing check.

## Scope

- Change only the files your task needs. Do not reformat, reorder or rename other code; do not run prettier or lint fixers over the repository.
- Do not add or upgrade dependencies unless the task asks for it; then use `npx expo install <package>` and explain why in the PR.
- Never commit secrets, `.env*` files, service-account keys, Apple certificates, `node_modules/`, `dist/` or `.expo/`.

## One codebase for web and phones

- Website, iPhone and Android all ship from main. Screens follow the website.
- Platform differences live only in paired files: `name.web.ts(x)` for the website and `name.ts(x)` for the phone apps, with the same exports. Screens import `name` and never branch on `Platform.OS`.
- There is no Expo Router: navigation is plain React state in `App.tsx`, screens are in `src/screens/`, exercises in `src/exercises/`, course data in `src/content/`.

## Content rules (hard)

- Use only the **2025 HSK syllabus** (`data/hsk-levels-2025.json`, `data/hsk-grammar-2025.md`). HSK units have zero words or grammar above their level, HSK N uses only levels 1–N, and units never re-teach each other's words. Never use the 2021 lists.
- Life, work and study track units may teach at most 6 marked "scene words" per unit: only words the 2025 syllabus lists at no level 1–6 and that cannot be split into listed words. Everything else stays within the unit's level.
- Chinese shown in the interface also stays within the learner's level. All content is original.
- The full content rules are in `docs/content-rules/`. Read the plan for the area you touch first: `docs/hsk*-plan.md`, `docs/hsk5-6-writing-guide.md`, `docs/story-bible.md`, `docs/work-*-plan.md`, `docs/study-plan*.md`.

## Word pictures (images)

Word pictures can be image files instead of the SVG scenes. Follow `docs/art-guide.md`: put 400×300 WebP files (≤ 23 KB) named as in `docs/art-list.csv` into `assets/art/words/`, then run `npm run art:sync` and `npm run check:content`. Never edit `data/art-ids.json`, `src/art/wordImages.web.ts` (web, bundled) or `src/art/wordImages.ts` (phone apps, loaded from mandarinlines.com because an OTA update holds at most 1,000 files) by hand.

## Rules (read before any change)

All project rules start at `docs/RULES.md` (in Chinese). They come in two parts:

- **Design rules** — `docs/design-system.md`: how screens look and behave. When to use a bottom sheet (`src/components/Sheet.tsx`) or a full-screen page (`src/components/NavButton.tsx`), the motion rules (`src/components/motion.ts`: no springs or bounces), and the visual rules Hui has set.
- **Content rules** — `docs/content-rules/`: what is taught and how it is written. The 2025 HSK syllabus with no out-of-level words, grammar, lesson and exercise structure, scene words on the life/work/study lines, plus the linked guides for tests, mock exams, word pictures and the story bible.

Every PR that changes screens, components, theme, UI copy or icons goes through the design review gate (`docs/design-review.md`): run `npm run check:design` before pushing (it checks only the lines your branch adds; errors must be fixed). The PR shows a failing `design-review` check until the design review thread has reviewed it and added the label `design-review-passed`; never add that label yourself.

Before changing the grammar book, grammar cards or their examples, read `docs/content-rules/grammar.md` and run `npm run check:grammar` (must report 0 issues).

**Content review gate:** any PR that changes learning content (`src/content/`, `src/exam/`, `src/grammar/`, `src/partners/`, `data/`, `assets/art/words/`, content docs) is blocked by the `content-review` check until the content review thread has reviewed its latest commit and added the label `content-review-passed`. Every new push removes the label. Never merge while that check is red, and never add the label yourself. See `docs/content-rules/review.md`.

**Usage data:** the app records anonymous usage events for the admin dashboard at /admin (`docs/analytics.md`). A new entry point or action worth measuring gets an event in the same change, and links that leave the app open with `openOutbound`, never `Linking.openURL`. A new screen gets a key in `src/analytics/screens.ts` (and a Chinese name in `public/admin/admin.js` `SCREEN`) so its time is counted; a screen reached without an event calls `usageData.enterScreen`. Run `npm run check:usage` after touching `functions/api/events.ts` or `server/`, and `node e2e/usage-events.mjs` against `e2e/serve-usage.ts` after changing what the app sends.

**UPER data:** Explore's classes and study library come from UPER Education's data sheet through `src/partners/uperFeed.ts` (`docs/uper-data.md`). Change column rules in that doc and the guide sent to UPER together, and run `npm run check:uper-feed`.

Hui's standing rule: whenever a change or a problem Hui raises about a page is not covered by these rules, add the new rule to the right file in the same change. When Hui sets a new rule, add it the same day.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. Before writing code that touches an Expo, EAS or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt and follow its links; never answer from memory.

```bash
npx expo install <package>  # instead of npm/yarn add: resolves SDK-compatible versions
npx expo start --web        # dev server for the website
npx expo start              # dev server for Expo Go on a phone
npx expo-doctor             # diagnose dependency and config issues
```

- `ios/` and `android/` are generated (Continuous Native Generation). Never create, edit or commit them; configure native behaviour in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. A library with native code needs a development build, so ask before adding one.
