import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

/** PaperStats is the anonymous tally of one paper across all learners: hand-ins and average total. */
export type PaperStats = { n: number; avg: number };

/** MIN_SHOWN is the fewest hand-ins worth showing; below it a count reads as an empty room. */
export const MIN_SHOWN = 50;

/** API is the stats endpoint: same origin on the web, the public site in native builds. */
const API = `${Platform.OS === 'web' ? '' : 'https://mandarinlines.com'}/api/exam-stats`;

/** online tells whether the endpoint is reachable at all; the offline single-file build opens from file://. */
const online = (): boolean => Platform.OS !== 'web' || (typeof location !== 'undefined' && location.protocol.startsWith('http'));

let stats: Readonly<Record<string, PaperStats>> = {};
let requested = false;
const listeners = new Set<() => void>();

function load(): void {
  if (requested || !online()) return;
  requested = true;
  fetch(API)
    .then((r) => (r.ok ? (r.json() as Promise<Record<string, PaperStats>>) : {}))
    .then((next) => {
      stats = next;
      listeners.forEach((l) => l());
    })
    .catch(() => {});
}

/**
 * useExamStats is every paper's tally, fetched once per visit when the exams screen first
 * asks; it stays empty offline or until the server answers, and the cards simply omit it.
 */
export function useExamStats(): Readonly<Record<string, PaperStats>> {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      load();
      return () => listeners.delete(notify);
    },
    () => stats,
  );
}

/** reportHandIn adds one anonymous hand-in to a paper's tally: only the paper id and total are sent. */
export function reportHandIn(paper: string, total: number): void {
  if (!online()) return;
  fetch(API, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ paper, total }),
  }).catch(() => {});
}
