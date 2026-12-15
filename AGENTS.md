# Mandarin Lines — instructions for coding agents

Mandarin Lines is a Duolingo-style Chinese course (HSK 1–6 plus life, work and study tracks) for overseas learners. One Expo (React Native + TypeScript) codebase builds the website (mandarinlines.com) and the iPhone and Android apps.

**Read `docs/contributing.md` before starting any task.** It is the full team workflow (in Chinese). The short version:

## Git workflow (must follow)

Several developers work in this repository at the same time: Hui, Codex on Hui's Mac, and Claude sessions in the cloud.

1. Start every task from the latest main: `git checkout main && git pull origin main`.
2. Create one new branch per task: `git checkout -b codex/<topic>` (lowercase, hyphens). Branches named `claude/...` belong to Claude sessions: never check them out to edit or push to them.
3. Never commit on main, never push to main, never merge a pull request. Hui or the coordinator merges in batches.
4. Commit in small steps with a one-line message; stage only the files you changed (no `git add -A`).
5. Push your branch the same day (`git push -u origin codex/<topic>`), even unfinished work. When the task is done and the checks pass, open a pull request into main describing what changed, why, which checks ran, with before/after screenshots for any visual change.
6. When main moves on: `git fetch origin && git merge origin/main` on a branch you already pushed (no force-push); `git rebase origin/main` only for a branch never pushed. For conflicts in generated files, take main's version and regenerate (`npm run art:sync`, `npx tsx scripts/gen-strokes.ts`).

## Checks before every push

```bash
npx tsc --noEmit          # must be clean
npm run check:content     # must be clean
```

Also run `check:exams`, `check:placement`, `check:share`, `check:platform` / `check:native` (once they exist in `package.json`) and `npx tsx scripts/audit-syllabus.ts` when your change touches those areas; see `docs/contributing.md` §3. Never report a task as done with a failing check.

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
- Read the plan for the area you touch first: `docs/hsk*-plan.md`, `docs/hsk5-6-writing-guide.md`, `docs/story-bible.md`, `docs/work-*-plan.md`, `docs/study-plan*.md`.

## Word pictures (images)

Word pictures can be image files instead of the SVG scenes. Follow `docs/art-guide.md`: put 640×480 WebP files (≤ 50 KB) named as in `docs/art-list.csv` into `assets/art/words/`, then run `npm run art:sync` and `npm run check:content`. Never edit `data/art-ids.json` or `src/art/wordImages.ts` by hand.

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
