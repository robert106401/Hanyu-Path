import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { CSCA_PAPERS } from '../exam/csca/papers';
import { EXAM_PAPERS } from '../exam/papers';
import { UPER_CLASSES } from '../partners/uperClasses';

/**
 * NewsTab names each bottom-bar tab that can light a "something new" dot: Explore when a partner
 * class is added, Exams when a mock paper is added. The dot has no number; it goes out once the
 * learner opens the tab (docs/design-system.md, bottom bar).
 */
export const NewsTab = { Explore: 'explore', Exams: 'exams' } as const;
export type NewsTab = (typeof NewsTab)[keyof typeof NewsTab];

/** CATALOGUE lists what each tab offers now, by stable id; an id not seen before is news. */
const CATALOGUE: Record<NewsTab, readonly string[]> = {
  explore: UPER_CLASSES.map((c) => c.path),
  exams: [...EXAM_PAPERS.map((p) => p.id), ...CSCA_PAPERS.map((p) => p.id)],
};

/** SEEN_KEY remembers, on this device, the ids each tab offered the last time it was opened. */
const SEEN_KEY = 'mandarinlines.tabsSeen';

type Seen = Record<NewsTab, readonly string[]>;

/** seen is null until storage loads, so no dot flashes before we know what was seen. */
let seen: Seen | null = null;
const listeners = new Set<() => void>();

const save = (next: Seen) => {
  seen = next;
  AsyncStorage.setItem(SEEN_KEY, JSON.stringify(next)).catch(() => undefined);
  listeners.forEach((notify) => notify());
};

// A device with no record counts everything as seen: a first visit has nothing "new" to point at.
AsyncStorage.getItem(SEEN_KEY)
  .then((raw) => {
    const stored = raw ? (JSON.parse(raw) as Partial<Seen>) : null;
    save({ explore: stored?.explore ?? CATALOGUE.explore, exams: stored?.exams ?? CATALOGUE.exams });
  })
  .catch(() => save(CATALOGUE));

const hasNews = (tab: NewsTab): boolean => {
  if (!seen) return false;
  const known = new Set(seen[tab]);
  return CATALOGUE[tab].some((id) => !known.has(id));
};

/** markTabSeen puts a tab's dot out, recording what it offers now. */
export function markTabSeen(tab: NewsTab): void {
  if (seen && hasNews(tab)) save({ ...seen, [tab]: CATALOGUE[tab] });
}

/** useTabNews tells which tabs have something new since they were last opened. */
export function useTabNews(): Record<NewsTab, boolean> {
  const snapshot = useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => seen,
  );
  return { explore: snapshot !== null && hasNews(NewsTab.Explore), exams: snapshot !== null && hasNews(NewsTab.Exams) };
}
