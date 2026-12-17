import { useSyncExternalStore } from 'react';
import type { LineId } from '../content/lines';
import type { HskLevel, Locale } from '../content/types';
import type { Progress } from '../state/progress';
import { FIREBASE_CONFIG } from './config';
import { accountUsedBefore, forgetAccountUse, GOOGLE_SIGN_IN, rememberAccountUse } from './usage';
import { usageData } from '../analytics/usageData';
import { EventName } from '../analytics/events';

/** AccountStatus says whether accounts exist at all and, if so, whether someone is signed in. */
export const AccountStatus = { Off: 'off', Loading: 'loading', Guest: 'guest', SignedIn: 'signedIn' } as const;
export type AccountStatus = (typeof AccountStatus)[keyof typeof AccountStatus];

/** SyncState tracks whether the signed-in learner's progress matches the copy in the cloud. */
export const SyncState = { Syncing: 'syncing', Synced: 'synced', Offline: 'offline' } as const;
export type SyncState = (typeof SyncState)[keyof typeof SyncState];

/**
 * AccountUser is what the app shows about the signed-in learner. inviteCode goes into the links
 * they share, so friends who join through them can be listed on the learner's Me page.
 */
export type AccountUser = { name: string | null; email: string | null; inviteCode: string };

/**
 * Friend is someone who started learning through the learner's invite link. A friend who hid
 * their progress is still counted but shows nothing else.
 */
export type Friend =
  | { shown: true; initial: string; line: LineId; level: HskLevel; streak: number; lastDay: string }
  | { shown: false };

/** Account is the learner's sign-in state; only a signed-in learner has a user and a sync state. */
export type Account =
  | { status: typeof AccountStatus.Off }
  | { status: typeof AccountStatus.Loading }
  | { status: typeof AccountStatus.Guest }
  | { status: typeof AccountStatus.SignedIn; user: AccountUser; sync: SyncState };

/**
 * AccountSnapshot is the account plus progress the app should adopt. Each time sign-in merges cloud
 * progress or sign-out clears it, revision goes up so the screen knows to take the new progress.
 */
export type AccountSnapshot = { account: Account; revision: number; progress: Progress | null };

/** AuthError names every sign-in failure the app explains to the learner. */
export const AuthError = {
  InvalidEmail: 'invalidEmail',
  WrongPassword: 'wrongPassword',
  WeakPassword: 'weakPassword',
  EmailInUse: 'emailInUse',
  TooManyTries: 'tooManyTries',
  Network: 'network',
  Cancelled: 'cancelled',
  SignInAgain: 'signInAgain',
  Unknown: 'unknown',
} as const;
export type AuthError = (typeof AuthError)[keyof typeof AuthError];

/** AuthResult is the outcome of an account action; failures carry a reason the screen can explain. */
export type AuthResult = { ok: true } | { ok: false; error: AuthError };

/**
 * AccountService signs learners up and in, and keeps their progress in the cloud so it survives
 * a new phone or browser. Guests can learn without it; signing in merges their guest progress.
 */
export interface AccountService {
  subscribe(listener: () => void): () => void;
  snapshot(): AccountSnapshot;
  /** googleAvailable is false where Google sign-in is not wired up yet (native builds). */
  readonly googleAvailable: boolean;
  signUp(email: string, password: string): Promise<AuthResult>;
  signIn(email: string, password: string): Promise<AuthResult>;
  signInWithGoogle(): Promise<AuthResult>;
  sendPasswordReset(email: string): Promise<AuthResult>;
  /** signOut leaves this device with a fresh start, so the next person on a shared device does not see it. */
  signOut(locale: Locale): Promise<void>;
  /** deleteAccount removes the account and its cloud progress, as app stores require. */
  deleteAccount(locale: Locale): Promise<AuthResult>;
  /** push uploads progress shortly after it changes; it is ignored for guests and before the first merge. */
  push(progress: Progress): void;
  /** friends lists who joined through the signed-in learner's invite link; it rejects when offline. */
  friends(): Promise<readonly Friend[]>;
  /**
   * prefetch downloads the sign-in code without starting it (no request to Google), so that a later
   * tap on "Continue with Google" opens its popup straight away instead of being blocked as too slow.
   */
  prefetch(): void;
}

/** NO_ACCOUNTS stands in until the Firebase project is configured: everyone learns as a guest. */
const NO_ACCOUNTS: AccountService = {
  subscribe: () => () => undefined,
  snapshot: () => OFF,
  googleAvailable: false,
  signUp: async () => ({ ok: false, error: AuthError.Unknown }),
  signIn: async () => ({ ok: false, error: AuthError.Unknown }),
  signInWithGoogle: async () => ({ ok: false, error: AuthError.Unknown }),
  sendPasswordReset: async () => ({ ok: false, error: AuthError.Unknown }),
  signOut: async () => undefined,
  deleteAccount: async () => ({ ok: false, error: AuthError.Unknown }),
  push: () => undefined,
  friends: async () => [],
  prefetch: () => undefined,
};
const OFF: AccountSnapshot = { account: { status: AccountStatus.Off }, revision: 0, progress: null };

/**
 * DeferredAccounts loads Firebase only when it is needed: at start-up if this device has signed in
 * before, otherwise on the first account action. Guests on the web therefore never contact Google,
 * which keeps the app usable where Google is blocked. If Firebase cannot load, accounts stay off.
 */
/** counted records a successful sign-in or sign-up as a usage event and passes the result on. */
function counted(method: string, created: boolean, result: AuthResult): AuthResult {
  if (result.ok) usageData.track({ name: EventName.SignIn, item: method, props: { created } });
  return result;
}

class DeferredAccounts implements AccountService {
  private real: AccountService | null = null;
  private state: AccountSnapshot;
  private listeners = new Set<() => void>();
  private ready: Promise<AccountService> | null = null;

  constructor(
    private load: () => Promise<AccountService>,
    private code: () => Promise<unknown>,
  ) {
    const used = accountUsedBefore();
    this.state = { account: { status: used ? AccountStatus.Loading : AccountStatus.Guest }, revision: 0, progress: null };
    if (used) void this.start();
  }

  private start(): Promise<AccountService> {
    if (this.ready) return this.ready;
    rememberAccountUse();
    this.ready = this.load().catch(() => NO_ACCOUNTS);
    void this.ready.then((real) => {
      this.real = real;
      real.subscribe(() => this.emit());
      this.emit();
    });
    return this.ready;
  }

  private emit() {
    const next = this.real?.snapshot() ?? this.state;
    // A guest's first sign-in attempt must keep the form on screen (with its error, if any) while Firebase starts up.
    const restoring = this.state.account.status === AccountStatus.Loading;
    const masked = next.account.status === AccountStatus.Loading && !restoring;
    this.state = masked ? { ...next, account: { status: AccountStatus.Guest } } : next;
    this.listeners.forEach((l) => l());
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  snapshot = () => this.state;
  get googleAvailable() {
    return this.real?.googleAvailable ?? GOOGLE_SIGN_IN;
  }
  signUp = async (email: string, password: string) => counted('email', true, await (await this.start()).signUp(email, password));
  signIn = async (email: string, password: string) => counted('email', false, await (await this.start()).signIn(email, password));
  signInWithGoogle = async () => counted('google', false, await (await this.start()).signInWithGoogle());
  sendPasswordReset = async (email: string) => (await this.start()).sendPasswordReset(email);
  signOut = async (locale: Locale) => {
    await (await this.start()).signOut(locale);
    forgetAccountUse();
  };
  deleteAccount = async (locale: Locale) => {
    const result = await (await this.start()).deleteAccount(locale);
    if (result.ok) forgetAccountUse();
    return result;
  };
  push = (progress: Progress) => this.real?.push(progress);
  friends = async () => (this.real ? this.real.friends() : []);
  prefetch = () => void this.code().catch(() => undefined);
}

/**
 * EMULATOR is the host of the local Firebase emulators (`firebase emulators:start --only auth,firestore`),
 * set with EXPO_PUBLIC_FIREBASE_EMULATOR=127.0.0.1 to try accounts without touching the real project.
 */
const EMULATOR = process.env.EXPO_PUBLIC_FIREBASE_EMULATOR;

function connect(): AccountService {
  const config = EMULATOR ? { apiKey: 'demo-key', projectId: 'demo-hanyu', authDomain: 'localhost' } : FIREBASE_CONFIG;
  if (!config) return NO_ACCOUNTS;
  const code = () => import('./firebaseAccounts');
  return new DeferredAccounts(async () => (await code()).createFirebaseAccounts(config, EMULATOR), code);
}

/** accounts is the app-wide account service, created once at start-up. */
export const accounts: AccountService = connect();

/** useAccount re-renders whenever the learner signs in or out, or their cloud sync state changes. */
export const useAccount = (): AccountSnapshot => useSyncExternalStore(accounts.subscribe, accounts.snapshot);

/**
 * continueWithEmail signs in or signs up with one form, so the learner never has to say which.
 * It tries to sign in first; if that email and password do not match an account, it tries to
 * create one. Creating fails with "email in use" only when the account exists, which means the
 * password was wrong (or the account signs in with Google), so that is reported as a wrong password.
 * Firebase hides which emails have accounts, so asking first is not possible.
 */
export async function continueWithEmail(email: string, password: string): Promise<AuthResult> {
  const signedIn = await accounts.signIn(email, password);
  if (signedIn.ok || signedIn.error !== AuthError.WrongPassword) return signedIn;
  const created = await accounts.signUp(email, password);
  if (!created.ok && created.error === AuthError.EmailInUse) return { ok: false, error: AuthError.WrongPassword };
  return created;
}
