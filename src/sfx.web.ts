export { SoundEffect } from './sfx.shared';
import type { SoundEffect as Effect } from './sfx.shared';

/** NOTES lists each effect as [frequency Hz, start s, length s] tones. */
const NOTES: Record<Effect, readonly (readonly [number, number, number])[]> = {
  correct: [
    [784, 0, 0.12],
    [1175, 0.09, 0.22],
  ],
  wrong: [
    [220, 0, 0.16],
    [185, 0.12, 0.24],
  ],
  complete: [
    [523, 0, 0.14],
    [659, 0.12, 0.14],
    [784, 0.24, 0.14],
    [1047, 0.36, 0.4],
  ],
};

let ctx: AudioContext | null = null;

/** playSound synthesises a short chime with Web Audio, so the web build needs no audio files. */
export function playSound(effect: Effect): void {
  try {
    ctx ??= new AudioContext();
    const now = ctx.currentTime;
    for (const [freq, start, len] of NOTES[effect]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = effect === 'wrong' ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + start);
      gain.gain.exponentialRampToValueAtTime(0.18, now + start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + len);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + len + 0.05);
    }
  } catch {
    // Audio is a nicety; a blocked AudioContext must never break a lesson.
  }
}
