/** SoundEffect names the short feedback and celebration sounds. */
export const SoundEffect = {
  Correct: 'correct',
  Wrong: 'wrong',
  Complete: 'complete',
  Fanfare: 'fanfare',
  Triumph: 'triumph',
  Badge: 'badge',
  Streak: 'streak',
} as const;
export type SoundEffect = (typeof SoundEffect)[keyof typeof SoundEffect];
