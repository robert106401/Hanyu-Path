/**
 * usage.web.ts keeps the web app free of Google requests for guests. Firebase talks to Google
 * servers, which mainland China blocks, so the browser only loads it once this device has started
 * signing in; guests never contact Google at all.
 */
const KEY = 'hanyu.accountUsed';

/** accountUsedBefore says whether this browser has signed in (or started to), so Firebase should load at start-up. */
export function accountUsedBefore(): boolean {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

/** rememberAccountUse marks this browser before any sign-in step, so a redirect sign-in can finish on return. */
export function rememberAccountUse(): void {
  try {
    localStorage.setItem(KEY, '1');
  } catch {
    // Storage can be off in private modes; the account still works for this visit.
  }
}

/** forgetAccountUse clears the mark after signing out, so the next visit stays Google-free. */
export function forgetAccountUse(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing stored, nothing to clear.
  }
}

/** GOOGLE_SIGN_IN says whether this build offers Google sign-in before Firebase has loaded. */
export const GOOGLE_SIGN_IN = true;
