import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import type { Locale } from '../content/types';
import type { Progress } from '../state/progress';
import { FIREBASE_CONFIG } from './config';

/** AccountStatus says whether accounts exist at all and, if so, whether someone is signed in. */
export const AccountStatus = { Off: 'off', Loading: 'loading', Guest: 'guest', SignedIn: 'signedIn' } as const;
export type AccountStatus = (typeof AccountStatus)[keyof typeof AccountStatus];

/** SyncState tracks whether the signed-in learner's progress matches the copy in the cloud. */
export const SyncState = { Syncing: 'syncing', Synced: 'synced', Offline: 'offline' } as const;
export type SyncState = (typeof SyncState)[keyof typeof SyncState];

/** AccountUser is what the app shows about the signed-in learner. */
export type AccountUser = { name: string | null; email: string | null };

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
  /** prepare loads the sign-in machinery ahead of use, e.g. when the account screen opens. */
  prepare(): void;
  /** push uploads progress shortly after it changes; it is ignored for guests and before the first merge. */
  push(progress: Progress): void;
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
  prepare: () => undefined,
};
const OFF: AccountSnapshot = { account: { status: AccountStatus.Off }, revision: 0, progress: null };

/** SESSION_KEY marks a device where someone is signed in, so Firebase loads at start-up only for them. */
const SESSION_KEY = 'hanyu.account.signedIn';

/**
 * DeferredAccounts keeps Firebase and Google off the network for guests, so the app opens fast
 * everywhere, including where Google is blocked. Firebase loads only on a device that has a
 * signed-in learner, or once a guest opens the account screen. If it cannot load (offline
 * single-file build, blocked network), the learner simply stays a guest.
 */
class DeferredAccounts implements AccountService {
  private real: AccountService | null = null;
  private loading: Promise<AccountService> | null = null;
  private hadSession = false;
  private state: AccountSnapshot = { account: { status: AccountStatus.Guest }, revision: 0, progress: null };
  private listeners = new Set<() => void>();

  constructor(private load: () => Promise<AccountService>) {
    AsyncStorage.getItem(SESSION_KEY).then(
      (flag) => {
        if (flag !== '1') return;
        this.hadSession = true;
        this.set({ ...this.state, account: { status: AccountStatus.Loading } });
        this.prepare();
      },
      () => undefined,
    );
  }

  prepare = () => void this.ready();

  private ready(): Promise<AccountService> {
    this.loading ??= this.load()
      .catch(() => NO_ACCOUNTS)
      .then((real) => {
        this.real = real;
        real.subscribe(() => this.sync());
        this.sync();
        return real;
      });
    return this.loading;
  }

  /** sync mirrors the real service; a guest never sees its start-up "loading" state, which would hide the form. */
  private sync() {
    if (!this.real) return;
    const next = this.real.snapshot();
    const status = next.account.status;
    if (status === AccountStatus.SignedIn && !this.hadSession) {
      this.hadSession = true;
      AsyncStorage.setItem(SESSION_KEY, '1').catch(() => undefined);
    }
    if ((status === AccountStatus.Guest || status === AccountStatus.Off) && this.hadSession) {
      this.hadSession = false;
      AsyncStorage.removeItem(SESSION_KEY).catch(() => undefined);
    }
    const masked = status === AccountStatus.Loading && !this.hadSession;
    this.set(masked ? { ...next, account: { status: AccountStatus.Guest } } : next);
  }

  private set(next: AccountSnapshot) {
    this.state = next;
    this.listeners.forEach((l) => l());
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  snapshot = () => this.state;
  get googleAvailable() {
    return this.real?.googleAvailable ?? Platform.OS === 'web';
  }
  signUp = async (email: string, password: string) => (await this.ready()).signUp(email, password);
  signIn = async (email: string, password: string) => (await this.ready()).signIn(email, password);
  signInWithGoogle = async () => (await this.ready()).signInWithGoogle();
  sendPasswordReset = async (email: string) => (await this.ready()).sendPasswordReset(email);
  signOut = async (locale: Locale) => (await this.ready()).signOut(locale);
  deleteAccount = async (locale: Locale) => (await this.ready()).deleteAccount(locale);
  push = (progress: Progress) => this.real?.push(progress);
}

/**
 * EMULATOR is the host of the local Firebase emulators (`firebase emulators:start --only auth,firestore`),
 * set with EXPO_PUBLIC_FIREBASE_EMULATOR=127.0.0.1 to try accounts without touching the real project.
 */
const EMULATOR = process.env.EXPO_PUBLIC_FIREBASE_EMULATOR;

function connect(): AccountService {
  const config = EMULATOR ? { apiKey: 'demo-key', projectId: 'demo-hanyu', authDomain: 'localhost' } : FIREBASE_CONFIG;
  if (!config) return NO_ACCOUNTS;
  return new DeferredAccounts(async () => (await import('./firebaseAccounts')).createFirebaseAccounts(config, EMULATOR));
}

/** accounts is the app-wide account service, created once at start-up. */
export const accounts: AccountService = connect();

/** useAccount re-renders whenever the learner signs in or out, or their cloud sync state changes. */
export const useAccount = (): AccountSnapshot => useSyncExternalStore(accounts.subscribe, accounts.snapshot);
