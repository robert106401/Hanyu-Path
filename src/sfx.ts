import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import type { SoundEffect as Effect } from './sfx.shared';

export { SoundEffect } from './sfx.shared';

/** FILES are the effects rendered from sfx.shared.ts by scripts/gen-sfx.ts, the same chimes the web synthesises. */
const FILES: Record<Effect, number> = {
  correct: require('../assets/sfx/correct.wav'),
  wrong: require('../assets/sfx/wrong.wav'),
  complete: require('../assets/sfx/complete.wav'),
  fanfare: require('../assets/sfx/fanfare.wav'),
  triumph: require('../assets/sfx/triumph.wav'),
  badge: require('../assets/sfx/badge.wav'),
  streak: require('../assets/sfx/streak.wav'),
};

const players = new Map<Effect, AudioPlayer>();

/** playSound plays a short chime, loading each effect once and rewinding it on replay. */
export function playSound(effect: Effect): void {
  try {
    const player = players.get(effect) ?? createAudioPlayer(FILES[effect]);
    players.set(effect, player);
    void player.seekTo(0).then(() => player.play());
  } catch {
    // Sound is a nicety; a failed player must never break a lesson.
  }
}
