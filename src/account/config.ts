import type { FirebaseOptions } from 'firebase/app';

/**
 * FIREBASE_CONFIG is the public web config of the Hanyu Path Firebase project (Project settings → Your apps).
 * These values identify the project and are safe to ship; access is guarded by firestore.rules.
 * While it is null, accounts are switched off and the Me tab stays hidden.
 */
export const FIREBASE_CONFIG: FirebaseOptions | null = null;
