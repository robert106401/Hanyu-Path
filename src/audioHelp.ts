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
