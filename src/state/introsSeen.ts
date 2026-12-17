import { useEffect, useSyncExternalStore } from 'react';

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

/** TAB_INTROS are the main tabs' intro cards, which share one slot per visit (docs/design-system.md, G10). */
const TAB_INTROS: readonly Intro[] = [Intro.Learn, Intro.Review, Intro.Exams, Intro.Explore];

/** tabIntroClosed is the tab intro the learner closed since the app was opened; the other tabs' cards wait for the next visit. */
let tabIntroClosed: Intro | null = null;

/** markIntroSeen closes an intro for good on this device. */
export function markIntroSeen(intro: Intro): void {
  if (seen.has(intro)) return;
  if (TAB_INTROS.includes(intro)) tabIntroClosed = intro;
  save(new Set([...seen, intro]));
}

/** showIntrosAgain forgets which intros were closed, so each shows once more (a testing tool on Me). */
export function showIntrosAgain(): void {
  tabIntroClosed = null;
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

/**
 * useTabIntroDue tells whether a main tab's intro card should show now: it was never closed, and no other
 * tab's card was closed since the app was opened, so a new learner meets one card per visit instead of four.
 */
export function useTabIntroDue(intro: Intro): boolean {
  const closed = useIntroSeen(intro);
  return !closed && tabIntroClosed === null;
}

/** owners holds, per intro, the one place on screen that shows it, so a screen never shows the same tip twice. */
const owners = new Map<Intro, string>();

/**
 * useIntroOwner lets several places that could show the same one-time tip (every line with a
 * neutral-tone dot) agree that only the first one mounted shows it. It returns whether `id` owns
 * the tip; the claim is released when that place unmounts or stops wanting it.
 */
export function useIntroOwner(intro: Intro, id: string, wants: boolean): boolean {
  // Claiming is a side effect on a shared store, so it runs after mount rather than during render.
  useEffect(() => {
    if (!wants || owners.has(intro)) return;
    owners.set(intro, id);
    listeners.forEach((notify) => notify());
    return () => {
      if (owners.get(intro) !== id) return;
      owners.delete(intro);
      listeners.forEach((notify) => notify());
    };
  }, [intro, id, wants]);
  const owner = useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => owners.get(intro),
  );
  return owner === id;
}
