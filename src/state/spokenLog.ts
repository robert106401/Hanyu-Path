import { useSyncExternalStore } from 'react';

/** SpokenAttempt is one read-aloud attempt at a sentence: its score and the day it was said. */
export type SpokenAttempt = { score: number; day: string };

/**
 * SpokenTry is the latest attempt at a sentence, plus the latest one from an earlier day, so
 * Talk can pick today's sentences from how things stood this morning and keep them all day.
 */
export type SpokenTry = SpokenAttempt & { before?: SpokenAttempt };

/** SpokenLog maps a sentence's plain Chinese text to the latest attempt at reading it aloud. */
export type SpokenLog = Readonly<Record<string, SpokenTry>>;

const KEY = 'mandarinlines.spokenLog';

const readLog = (): SpokenLog => {
  try {
    return JSON.parse(globalThis.localStorage?.getItem(KEY) ?? '{}') as SpokenLog;
  } catch {
    return {};
  }
};

let log = readLog();
const listeners = new Set<() => void>();

/**
 * recordSpoken keeps the latest read-aloud score for a sentence, from a lesson or from Talk's
 * practice, so Talk can pick what to practise next (Hui 12-18, K1). It is kept on this device.
 */
export function recordSpoken(text: string, score: number, day: string): void {
  const last = log[text];
  const before = last && last.day !== day ? { score: last.score, day: last.day } : last?.before;
  log = { ...log, [text]: { score, day, before } };
  try {
    globalThis.localStorage?.setItem(KEY, JSON.stringify(log));
  } catch {
    // Private modes may block storage; the score then lasts for this visit only.
  }
  listeners.forEach((notify) => notify());
}

/** useSpokenLog returns every sentence's latest read-aloud attempt, and updates when one is recorded. */
export function useSpokenLog(): SpokenLog {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => log,
  );
}
