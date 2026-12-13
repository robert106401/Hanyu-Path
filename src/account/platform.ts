import AsyncStorage from '@react-native-async-storage/async-storage';
import type { FirebaseApp } from 'firebase/app';
import * as firebaseAuth from 'firebase/auth';

/** The react-native build of firebase/auth adds AsyncStorage persistence, which the web typings do not declare. */
const { getReactNativePersistence, initializeAuth } = firebaseAuth as typeof firebaseAuth & {
  getReactNativePersistence: (storage: typeof AsyncStorage) => firebaseAuth.Persistence;
};

/** createAuth keeps the session in AsyncStorage so the app remembers who is signed in. */
export const createAuth = (app: FirebaseApp): firebaseAuth.Auth =>
  initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });

/** googleSignIn is web-only for now; native Google sign-in needs a development build with Google Sign-In. */
export const googleSignIn: ((auth: firebaseAuth.Auth) => Promise<void>) | null = null;
