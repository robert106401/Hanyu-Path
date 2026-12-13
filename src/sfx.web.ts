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
  // A brass-like call and a held major chord for a finished unit.
  fanfare: [
    [392, 0, 0.12],
    [523, 0.1, 0.12],
    [659, 0.2, 0.12],
    [784, 0.3, 0.2],
    [659, 0.48, 0.1],
    [784, 0.56, 0.9],
    [1047, 0.56, 0.9],
    [523, 0.56, 0.9],
  ],
  // A longer, grander rise for finishing a whole HSK level.
  triumph: [
    [262, 0, 0.18],
    [330, 0.14, 0.18],
    [392, 0.28, 0.18],
    [523, 0.42, 0.24],
    [392, 0.66, 0.12],
    [523, 0.78, 0.12],
    [659, 0.9, 0.12],
    [784, 1.02, 1.3],
    [1047, 1.02, 1.3],
    [1319, 1.02, 1.3],
    [523, 1.02, 1.3],
  ],
  // Bright sparkles for a new badge.
  badge: [
    [1319, 0, 0.1],
    [1568, 0.07, 0.1],
    [2093, 0.14, 0.1],
    [1568, 0.21, 0.1],
    [2093, 0.28, 0.5],
  ],
  // A quick upward whoosh for the streak flame.
  streak: [
    [440, 0, 0.08],
    [554, 0.05, 0.08],
    [659, 0.1, 0.08],
    [880, 0.15, 0.08],
    [1109, 0.2, 0.08],
    [1319, 0.25, 0.45],
  ],
};

/** WAVE gives each effect its timbre: soft sine chimes, a reedy triangle for brass and for errors. */
const WAVE: Record<Effect, OscillatorType> = {
  correct: 'sine',
  wrong: 'triangle',
  complete: 'sine',
  fanfare: 'triangle',
  triumph: 'triangle',
  badge: 'sine',
  streak: 'sine',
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
      osc.type = WAVE[effect];
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + start);
      gain.gain.exponentialRampToValueAtTime(WAVE[effect] === 'triangle' ? 0.14 : 0.18, now + start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + len);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + len + 0.05);
    }
  } catch {
    // Audio is a nicety; a blocked AudioContext must never break a lesson.
  }
}
