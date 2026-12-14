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
