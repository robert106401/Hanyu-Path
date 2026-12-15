export { SoundEffect } from './sfx.shared';
import { NOTES, peakGain, WAVE, type SoundEffect as Effect } from './sfx.shared';

let ctx: AudioContext | null = null;

/** playSound synthesises a short chime with Web Audio, so the web build needs no audio files. */
export function playSound(effect: Effect): void {
  try {
    ctx ??= new AudioContext();
    const now = ctx.currentTime;
    for (const [freq, start, len] of NOTES[effect]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = WAVE[effect];
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + start);
      gain.gain.exponentialRampToValueAtTime(peakGain(WAVE[effect]), now + start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + len);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + len + 0.05);
    }
  } catch {
    // Audio is a nicety; a blocked AudioContext must never break a lesson.
  }
}
