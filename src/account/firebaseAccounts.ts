import { initializeApp, type FirebaseOptions } from 'firebase/app';
import {
  connectAuthEmulator,
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type Auth,
  type User,
} from 'firebase/auth';
import { connectFirestoreEmulator, deleteDoc, doc, getDoc, getFirestore, serverTimestamp, setDoc, type Firestore } from 'firebase/firestore';
import type { Locale } from '../content/types';
import {
  freshProgress,
  loadProgress,
  mergeProgress,
  parseProgress,
  saveProgress,
  type Progress,
} from '../state/progress';
import {
  AccountStatus,
  AuthError,
  SyncState,
  type Account,
  type AccountService,
  type AccountSnapshot,
  type AccountUser,
  type AuthResult,
} from './account';
import { createAuth, googleSignIn } from './platform';

/** PUSH_DELAY_MS batches quick successive changes, such as several mistakes in a row, into one cloud write. */
const PUSH_DELAY_MS = 3000;

const ERRORS: Record<string, AuthError> = {
  'auth/invalid-email': AuthError.InvalidEmail,
  'auth/missing-email': AuthError.InvalidEmail,
  'auth/invalid-credential': AuthError.WrongPassword,
  'auth/wrong-password': AuthError.WrongPassword,
  'auth/user-not-found': AuthError.WrongPassword,
  'auth/missing-password': AuthError.WeakPassword,
  'auth/weak-password': AuthError.WeakPassword,
  'auth/password-does-not-meet-requirements': AuthError.WeakPassword,
  'auth/email-already-in-use': AuthError.EmailInUse,
  'auth/too-many-requests': AuthError.TooManyTries,
  'auth/network-request-failed': AuthError.Network,
  'auth/popup-closed-by-user': AuthError.Cancelled,
  'auth/cancelled-popup-request': AuthError.Cancelled,
  'auth/user-cancelled': AuthError.Cancelled,
  'auth/requires-recent-login': AuthError.SignInAgain,
};

async function attempt(action: () => Promise<unknown>): Promise<AuthResult> {
  try {
    await action();
    return { ok: true };
  } catch (e) {
    const code = (e as { code?: string }).code ?? '';
    return { ok: false, error: ERRORS[code] ?? AuthError.Unknown };
  }
}

const userOf = (u: User): AccountUser => ({ name: u.displayName, email: u.email });

class FirebaseAccounts implements AccountService {
  private state: AccountSnapshot = { account: { status: AccountStatus.Loading }, revision: 0, progress: null };
  private listeners = new Set<() => void>();
  private pending: ReturnType<typeof setTimeout> | null = null;
  /** mergedUid is the account whose cloud progress this device has merged; uploads before that would overwrite it. */
  private mergedUid: string | null = null;
  readonly googleAvailable = googleSignIn !== null;

  constructor(
    private auth: Auth,
    private db: Firestore,
  ) {
    onAuthStateChanged(auth, (u) => {
      if (!u) {
        this.set({ ...this.state, account: { status: AccountStatus.Guest } });
        return;
      }
      void this.pull(u);
    });
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  snapshot = () => this.state;

  prefetch = () => undefined;

  private set(next: AccountSnapshot) {
    this.state = next;
    this.listeners.forEach((l) => l());
  }

  private withSync(sync: SyncState): Account {
    const account = this.state.account;
    return account.status === AccountStatus.SignedIn ? { ...account, sync } : account;
  }

  private ref = (uid: string) => doc(this.db, 'users', uid);

  /** pull merges this device's progress with the account's cloud copy and saves the result to both. */
  private async pull(u: User) {
    this.set({ ...this.state, account: { status: AccountStatus.SignedIn, user: userOf(u), sync: SyncState.Syncing } });
    try {
      const saved = await getDoc(this.ref(u.uid));
      const device = await loadProgress();
      const raw = saved.get('progress');
      const merged = typeof raw === 'string' ? mergeProgress(device, parseProgress(raw)) : device;
      saveProgress(merged);
      await this.write(u.uid, merged);
      this.mergedUid = u.uid;
      this.set({ account: this.withSync(SyncState.Synced), revision: this.state.revision + 1, progress: merged });
    } catch {
      this.set({ ...this.state, account: this.withSync(SyncState.Offline) });
    }
  }

  private write = (uid: string, p: Progress) =>
    setDoc(this.ref(uid), { progress: JSON.stringify(p), updatedAt: serverTimestamp() });

  push(progress: Progress) {
    const u = this.auth.currentUser;
    if (!u || this.state.account.status !== AccountStatus.SignedIn) return;
    if (this.mergedUid !== u.uid) {
      if (this.state.account.sync === SyncState.Offline) void this.pull(u);
      return;
    }
    const uid = u.uid;
    if (this.pending) clearTimeout(this.pending);
    this.pending = setTimeout(() => {
      this.pending = null;
      this.write(uid, progress).then(
        () => this.set({ ...this.state, account: this.withSync(SyncState.Synced) }),
        () => this.set({ ...this.state, account: this.withSync(SyncState.Offline) }),
      );
    }, PUSH_DELAY_MS);
  }

  signUp = (email: string, password: string) =>
    attempt(() => createUserWithEmailAndPassword(this.auth, email.trim(), password));

  signIn = (email: string, password: string) =>
    attempt(() => signInWithEmailAndPassword(this.auth, email.trim(), password));

  signInWithGoogle = () => attempt(() => (googleSignIn ? googleSignIn(this.auth) : Promise.reject(new Error('unsupported'))));

  /** sendPasswordReset reports success for unknown emails too, so the form does not reveal who has an account. */
  sendPasswordReset = async (email: string): Promise<AuthResult> => {
    const result = await attempt(() => sendPasswordResetEmail(this.auth, email.trim()));
    return !result.ok && result.error === AuthError.WrongPassword ? { ok: true } : result;
  };

  private clearDevice(locale: Locale) {
    this.mergedUid = null;
    if (this.pending) clearTimeout(this.pending);
    this.pending = null;
    const fresh = freshProgress(locale);
    saveProgress(fresh);
    this.set({ account: { status: AccountStatus.Guest }, revision: this.state.revision + 1, progress: fresh });
  }

  async signOut(locale: Locale) {
    await signOut(this.auth);
    this.clearDevice(locale);
  }

  async deleteAccount(locale: Locale) {
    const u = this.auth.currentUser;
    if (!u) return { ok: true } as const;
    const result = await attempt(async () => {
      await deleteDoc(this.ref(u.uid));
      await deleteUser(u);
    });
    if (result.ok) this.clearDevice(locale);
    return result;
  }
}

/** createFirebaseAccounts connects to the Firebase project, or to local emulators when an emulator host is given. */
export function createFirebaseAccounts(config: FirebaseOptions, emulator: string | undefined): AccountService {
  const app = initializeApp(config);
  const auth = createAuth(app);
  const db = getFirestore(app);
  if (emulator) {
    connectAuthEmulator(auth, `http://${emulator}:9099`, { disableWarnings: true });
    connectFirestoreEmulator(db, emulator, 8080);
  }
  return new FirebaseAccounts(auth, db);
}

