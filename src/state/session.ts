import type { SessionItem } from '../content/lookup';

/** MAX_HEARTS is how many mistakes a learner may make in one session. */
export const MAX_HEARTS = 5;

/** SessionPhase is where the learner is inside a session; feedback carries the result of the last answer. */
export type SessionPhase =
  | { kind: 'answering' }
  | { kind: 'feedback'; correct: boolean }
  | { kind: 'finished' }
  | { kind: 'failed' };

/** Session is the state of one practice attempt. Wrong answers are re-queued at the end. */
export type Session = {
  queue: readonly SessionItem[];
  position: number;
  hearts: number;
  graded: number;
  combo: number;
  /** bestCombo is the longest run of correct answers in this attempt. */
  bestCombo: number;
  wrong: number;
  missed: readonly string[];
  phase: SessionPhase;
};

/** SessionAction lists every transition of a practice attempt. */
export type SessionAction =
  | { type: 'graded'; correct: boolean }
  | { type: 'advanced' }
  | { type: 'restarted'; items: readonly SessionItem[] };

/** startSession builds a fresh attempt over the given items. */
export const startSession = (items: readonly SessionItem[]): Session => ({
  queue: items,
  position: 0,
  hearts: MAX_HEARTS,
  graded: 0,
  combo: 0,
  bestCombo: 0,
  wrong: 0,
  missed: [],
  phase: { kind: 'answering' },
});

/** sessionReducer moves a practice attempt forward one step. */
export function sessionReducer(s: Session, action: SessionAction): Session {
  switch (action.type) {
    case 'restarted':
      return startSession(action.items);
    case 'graded': {
      if (s.phase.kind !== 'answering') return s;
      const phase: SessionPhase = { kind: 'feedback', correct: action.correct };
      if (action.correct) {
        const combo = s.combo + 1;
        return { ...s, graded: s.graded + 1, combo, bestCombo: Math.max(s.bestCombo, combo), phase };
      }
      const item = s.queue[s.position];
      return {
        ...s,
        queue: [...s.queue, item],
        hearts: s.hearts - 1,
        graded: s.graded + 1,
        combo: 0,
        wrong: s.wrong + 1,
        missed: s.missed.includes(item.key) ? s.missed : [...s.missed, item.key],
        phase,
      };
    }
    case 'advanced': {
      if (s.hearts <= 0) return { ...s, phase: { kind: 'failed' } };
      const position = s.position + 1;
      if (position >= s.queue.length) return { ...s, position, phase: { kind: 'finished' } };
      return { ...s, position, phase: { kind: 'answering' } };
    }
  }
}

/** sessionAccuracy is the share of graded answers that were right, 0–100. */
export const sessionAccuracy = (s: Session): number =>
  s.graded === 0 ? 100 : Math.round(((s.graded - s.wrong) / s.graded) * 100);

/** sessionXp rewards finishing plus a bonus for a clean run. */
export const sessionXp = (s: Session): number => 10 + (s.missed.length === 0 ? 5 : 0);

/** sessionStars rates an attempt from one to three stars by accuracy. */
export const sessionStars = (s: Session): 1 | 2 | 3 => {
  const acc = sessionAccuracy(s);
  if (acc === 100) return 3;
  return acc >= 80 ? 2 : 1;
};
