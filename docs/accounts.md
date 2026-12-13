# Accounts and cloud sync

Learners can play as guests. Signing up (email + password, or Google on the web) saves their
progress to Firebase so it follows them to a new phone or browser.

- `src/account/account.ts` — the `AccountService` interface, sign-in state store (`useAccount`), and a
  deferred loader so the Firebase SDK (~250 KB gzip) is fetched only after the first screen.
- `src/account/firebaseAccounts.ts` — the Firebase implementation (Auth + Firestore `users/{uid}`).
- `src/account/platform(.web).ts` — auth persistence and Google sign-in per platform.
- `src/account/config.ts` — `FIREBASE_CONFIG`. While it is `null`, the Me tab is hidden.
- `src/screens/AccountScreen.tsx` — the Me tab (sign up / sign in / reset, profile, sign out, delete).
- `firestore.rules` — each learner can only read and write their own document.

Sync rules: signing in merges this device with the cloud copy (`mergeProgress`: union of lessons,
mistakes and words, highest XP, joined streaks). Changes upload 3 s after they happen. Signing out
clears the device so the next person on a shared phone starts fresh.

## Try it locally without the real project

```bash
npx firebase-tools emulators:start --project demo-hanyu --only auth,firestore   # needs Java
EXPO_PUBLIC_FIREBASE_EMULATOR=127.0.0.1 npx expo start --web
```

## Later

- Native Google sign-in needs a development build with `@react-native-google-signin/google-signin`.
- Sign in with Apple (required by the App Store when Google sign-in is offered) needs an Apple
  Developer account; Firebase supports it, add it as another `AccountService` method.
