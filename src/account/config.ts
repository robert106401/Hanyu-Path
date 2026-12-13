import type { FirebaseOptions } from 'firebase/app';

/**
 * FIREBASE_CONFIG is the public web config of the Hanyu Path Firebase project (Project settings → Your apps).
 * These values identify the project and are safe to ship; access is guarded by firestore.rules.
 * Set it to null to switch accounts off and hide the Me tab.
 */
export const FIREBASE_CONFIG: FirebaseOptions | null = {
  apiKey: 'AIzaSyBSLwZUgqMTqLi-E8xDajjfgGK6rAwplrI',
  authDomain: 'hanyu-path.firebaseapp.com',
  projectId: 'hanyu-path',
  storageBucket: 'hanyu-path.firebasestorage.app',
  messagingSenderId: '1081495992672',
  appId: '1:1081495992672:web:a201a96ded7af8688c0605',
};
