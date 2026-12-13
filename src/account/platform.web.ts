import type { FirebaseApp } from 'firebase/app';
import { GoogleAuthProvider, getAuth, signInWithPopup, signInWithRedirect, type Auth } from 'firebase/auth';

/** createAuth uses the browser's default persistence, so a signed-in learner stays signed in across visits. */
export const createAuth = (app: FirebaseApp): Auth => getAuth(app);

/** googleSignIn opens Google's account picker in a popup, falling back to a full-page redirect where popups are blocked. */
export async function googleSignIn(auth: Auth): Promise<void> {
  const provider = new GoogleAuthProvider();
  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    if ((e as { code?: string }).code !== 'auth/popup-blocked') throw e;
    await signInWithRedirect(auth, provider);
  }
}
