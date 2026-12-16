import { useSyncExternalStore } from 'react';

/**
 * Intro names each one-time explanation the app shows the first time something appears: a main
 * tab's intro card, or the tip on the first neutral-tone dot. Once closed it stays closed on this device.
 */
export const Intro = {
  Learn: 'learn',
  Review: 'review',
  Exams: 'exams',
  Explore: 'explore',
  NeutralTone: 'neutral_tone',
} as const;
export type Intro = (typeof Intro)[keyof typeof Intro];

const KEY = 'mandarinlines.introsSeen';

const readSeen = (): ReadonlySet<string> => {
  try {
    return new Set(JSON.parse(globalThis.localStorage?.getItem(KEY) ?? '[]') as string[]);
  } catch {
    return new Set();
  }
};

let seen = readSeen();
const listeners = new Set<() => void>();

const save = (next: ReadonlySet<string>) => {
  seen = next;
  try {
    if (next.size) globalThis.localStorage?.setItem(KEY, JSON.stringify([...next]));
    else globalThis.localStorage?.removeItem(KEY);
  } catch {
    // Private modes may block storage; the intro then stays closed for this visit only.
  }
  listeners.forEach((notify) => notify());
};

/** markIntroSeen closes an intro for good on this device. */
export function markIntroSeen(intro: Intro): void {
  if (!seen.has(intro)) save(new Set([...seen, intro]));
}

/** showIntrosAgain forgets which intros were closed, so each shows once more (a testing tool on Me). */
export function showIntrosAgain(): void {
  save(new Set());
}

/** useIntroSeen tells whether an intro was already closed, and updates when it is. */
export function useIntroSeen(intro: Intro): boolean {
  const all = useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => seen,
  );
  return all.has(intro);
}
