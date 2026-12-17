import AsyncStorage from '@react-native-async-storage/async-storage';
import type { WordId } from '../content/words';

/** SEEN_KEY remembers, on this device, which words were already learned the last time the Words page was open. */
const SEEN_KEY = 'mandarinlines.wordsSeen';

/**
 * MAX_LIT caps how many words can light up on one visit. A bigger jump comes from a level test, a sign-in
 * or a testing template rather than lessons, and lighting a whole level at once would only be noise.
 */
const MAX_LIT = 30;

const NONE: ReadonlySet<WordId> = new Set();

/** seen is the saved set; null until it loads, and on a device that has never opened the Words page. */
let seen: ReadonlySet<string> | null = null;

AsyncStorage.getItem(SEEN_KEY)
  .then((raw) => {
    const ids: unknown = raw ? JSON.parse(raw) : null;
    if (seen === null && Array.isArray(ids)) seen = new Set(ids.filter((id): id is string => typeof id === 'string'));
  })
  .catch(() => undefined);

/**
 * newlyLearned picks the words learned since the Words page was last open, so their cards can light up once.
 * The first visit on a device has nothing to compare with, so nothing lights.
 */
export function newlyLearned(learned: ReadonlySet<WordId>): ReadonlySet<WordId> {
  if (seen === null) return NONE;
  const known = seen;
  const fresh = [...learned].filter((w) => !known.has(w));
  return fresh.length > MAX_LIT ? NONE : new Set(fresh);
}

/** markWordsSeen records the words learned now, so the next visit lights only what is new after this one. */
export function markWordsSeen(learned: ReadonlySet<WordId>): void {
  seen = new Set(learned);
  AsyncStorage.setItem(SEEN_KEY, JSON.stringify([...learned])).catch(() => undefined);
}
