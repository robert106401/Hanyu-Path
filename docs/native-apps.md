# iPhone and Android apps

The phone apps and the website are **one codebase on one branch (main)**. There is no separate app branch or repository.

## Rules

- Features and screens follow the website. A change that lands on main ships to both.
- Platform differences live only in paired platform files: `name.web.ts(x)` for the website and `name.ts(x)` for the phone apps. Screens import `name` and never branch on the platform themselves.
- Every web file needs a phone twin with the same exports. `npm run check:platform` checks this.
- Before merging, `npm run check:native` must pass: it runs the twin check and bundles the iOS and Android apps.

## What the phone apps do differently

| Area | Website | Phone apps |
| --- | --- | --- |
| Look | Themes switch through CSS variables (`src/look.web.ts`, `src/appearance/store.web.ts`) | Fixed Standard look, the website's default (`src/look.ts`, `src/appearance/store.ts`); no theme picker yet |
| Fonts | Nunito / Noto Sans SC stacks | System font; PingFang SC for hanzi on iPhone |
| Read aloud | Web Speech (`src/audio.web.ts`) | expo-speech, with the audio session set to play under the silent switch (`src/audio.ts`) |
| Sound effects | Synthesised with Web Audio | The same chimes rendered to `assets/sfx/*.wav` by `npm run gen:sfx` (re-run after changing `NOTES` in `src/sfx.shared.ts`) |
| Video | `<video>` element | expo-video, streamed from mandarinlines.com |
| Share cards | Canvas-drawn PNG | Caption and link through the system share sheet (cards not drawn yet) |
| Speaking exercises | Browser speech recognition | Skipped until a development build adds recognition |
| Google sign-in | Firebase popup | Not yet (needs a development build); email sign-in works |

## Trying the app

The app runs in **Expo Go** (App Store / Google Play), which supports SDK 58, the SDK this project uses. Every native module the app uses ships inside Expo Go.

- On a Mac on the same Wi-Fi: `npx expo start`, then scan the QR code with the phone's camera (iPhone) or the Expo Go app (Android).
- Without a computer running: publish an EAS Update (`npx eas-cli@latest update`) from an Expo account; Expo Go can open updates of projects owned by the signed-in account or its organisation.
