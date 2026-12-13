import type { Recognizer } from './speech.shared';

export type { Listener, Recognizer } from './speech.shared';

/** getRecognizer returns null on native for now; the app builds will add on-device recognition. */
export function getRecognizer(): Recognizer | null {
  return null;
}
