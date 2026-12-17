This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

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

Hui's standing rule: whenever a change or a problem Hui raises about a page is not covered by these rules, add the new rule to the right file in the same change. When Hui sets a new rule, add it the same day.
