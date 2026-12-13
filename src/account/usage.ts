/**
 * usage.ts (native) remembers nothing: the app always connects to Firebase at start-up, since the
 * Android and iOS builds ship to markets where Google services are reachable.
 */

/** accountUsedBefore says whether Firebase should load at start-up; always true on native. */
export const accountUsedBefore = (): boolean => true;

/** rememberAccountUse marks this device as one that uses accounts; nothing to do on native. */
export const rememberAccountUse = (): void => undefined;

/** forgetAccountUse clears that mark after signing out; nothing to do on native. */
export const forgetAccountUse = (): void => undefined;

/** GOOGLE_SIGN_IN says whether this build offers Google sign-in before Firebase has loaded. */
export const GOOGLE_SIGN_IN = false;
