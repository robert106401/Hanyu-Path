/** SoundEffect names the short feedback sounds. */
export const SoundEffect = { Correct: 'correct', Wrong: 'wrong', Complete: 'complete' } as const;
export type SoundEffect = (typeof SoundEffect)[keyof typeof SoundEffect];
