import { useSyncExternalStore } from 'react';

/**
 * playbackKey names one speaker button's sound: the same text read at normal
 * and slow speed are separate buttons, so only the one tapped lights up.
 */
export function playbackKey(text: string, slow: boolean): string {
  return `${slow ? 'slow' : 'normal'}:${text}`;
}

let playing: string | null = null;
const listeners = new Set<() => void>();

function set(next: string | null): void {
  if (next === playing) return;
  playing = next;
  listeners.forEach((notify) => notify());
}

/** markPlaying records that the sound for key has started, replacing any other. */
export function markPlaying(key: string): void {
  set(key);
}

/** markStopped clears the playing state if key is still the sound being played. */
export function markStopped(key: string): void {
  if (playing === key) set(null);
}

/** markAllStopped clears the playing state whatever is playing, for stop and cancel. */
export function markAllStopped(): void {
  set(null);
}

/**
 * useIsPlaying tells a speaker button whether its own sound is playing, so it
 * can show that the tap worked even when the phone is too quiet to hear.
 */
export function useIsPlaying(key: string): boolean {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => playing === key,
  );
}

/** SYLLABLE_MS is roughly how long the voice takes per syllable (one hanzi) at normal and slow speed. */
export const SYLLABLE_MS = { normal: 230, slow: 520 } as const;

let beat = 0;

/**
 * beatSyllables ticks once per hanzi of text, spaced as the voice reads them, while key is still
 * the sound playing. Speaker buttons pulse their waves on each tick, so the waves follow the
 * reading rather than looping. Voices rarely report word boundaries for Chinese, so the ticks
 * are paced by the speaking rate, starting when the voice really starts.
 */
export function beatSyllables(key: string, text: string, ms: number): void {
  const syllables = Math.max(1, [...text].filter((c) => /\p{Script=Han}/u.test(c)).length);
  for (let i = 0; i < syllables; i++) {
    setTimeout(() => {
      if (playing !== key) return;
      beat += 1;
      listeners.forEach((notify) => notify());
    }, i * ms);
  }
}

/** useBeat returns a count that rises on each syllable of key's sound, or 0 when another sound or none plays. */
export function useBeat(key: string): number {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => (playing === key ? beat : 0),
  );
}
