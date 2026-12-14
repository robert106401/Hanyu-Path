import { useSyncExternalStore } from 'react';

/**
 * AudioHelp is the help sheet's state. It opens at most once per visit: the first
 * time the device fails to read Chinese aloud, or when the learner asks for it.
 */
export const AudioHelp = { Hidden: 'hidden', Open: 'open', Dismissed: 'dismissed' } as const;
export type AudioHelp = (typeof AudioHelp)[keyof typeof AudioHelp];

let state: AudioHelp = AudioHelp.Hidden;
const listeners = new Set<() => void>();

function set(next: AudioHelp): void {
  state = next;
  listeners.forEach((notify) => notify());
}

/**
 * reportSilentSpeech is called by the speech code when a tap produced no sound
 * it can detect (no Mandarin voice, or the voice never started). It opens the
 * help sheet unless the learner has already closed it this visit.
 */
export function reportSilentSpeech(): void {
  if (state === AudioHelp.Hidden) set(AudioHelp.Open);
}

/** dismissAudioHelp closes the sheet for the rest of the visit. */
export function dismissAudioHelp(): void {
  set(AudioHelp.Dismissed);
}

/** useAudioHelp is the sheet's current state, re-rendering when it changes. */
export function useAudioHelp(): AudioHelp {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => state,
  );
}

/** openAudioHelp shows the sheet on request, even after it was closed earlier this visit. */
export function openAudioHelp(): void {
  set(AudioHelp.Open);
}

/** REPEAT_TAPS taps on the same sound within REPEAT_WINDOW_MS usually mean the learner heard nothing. */
const REPEAT_TAPS = 3;
const REPEAT_WINDOW_MS = 6000;

/** HINT_SHOWN_MS is how long the volume hint stays up; HINT_REST_MS keeps it from nagging. */
const HINT_SHOWN_MS = 5000;
const HINT_REST_MS = 45000;

let taps: { text: string; at: number[] } = { text: '', at: [] };
let hintVisible = false;
let hintShownAt = -Infinity;
let hintTimer: ReturnType<typeof setTimeout> | undefined;
const hintListeners = new Set<() => void>();

function setHint(next: boolean): void {
  hintVisible = next;
  hintListeners.forEach((notify) => notify());
}

/**
 * noteSpeakerTap counts taps on a sound. Tapping the same sound again and again
 * in a few seconds is the one sign we get of a muted phone, which no browser
 * reports, so it brings up a short hint to turn the volume up.
 */
export function noteSpeakerTap(text: string): void {
  const now = Date.now();
  const recent = taps.text === text ? taps.at.filter((t) => now - t < REPEAT_WINDOW_MS) : [];
  taps = { text, at: [...recent, now] };
  if (taps.at.length < REPEAT_TAPS || now - hintShownAt < HINT_REST_MS || state === AudioHelp.Open) return;
  taps = { text: '', at: [] };
  hintShownAt = now;
  setHint(true);
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => setHint(false), HINT_SHOWN_MS);
}

/** hideVolumeHint closes the hint early, when the learner taps it away or opens the sheet. */
export function hideVolumeHint(): void {
  clearTimeout(hintTimer);
  setHint(false);
}

/** useVolumeHint is whether the volume hint is showing, re-rendering when it changes. */
export function useVolumeHint(): boolean {
  return useSyncExternalStore(
    (notify) => {
      hintListeners.add(notify);
      return () => hintListeners.delete(notify);
    },
    () => hintVisible,
  );
}
