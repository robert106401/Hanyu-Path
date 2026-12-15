import type { MistakeEntry, Progress, ProgressAction } from './progress';

/**
 * Changes is what a finished session just changed that the screen it returns to can show moving once:
 * the lesson finished for the first time (the path moves on from its stop), the streak it started from
 * (the home streak turns over to the new count) and the mistakes it cleared (their rows fold away).
 * It rides on the route home, so it plays once and is gone with the next tab change.
 */
export type Changes = {
  arrived?: string;
  streakFrom: number;
  cleared: Readonly<Record<string, MistakeEntry>>;
};

/** changesBetween works out the Changes of an action from the progress before and after it. */
export function changesBetween(before: Progress, after: Progress, action: ProgressAction): Changes {
  // Only a lesson finished for the first time moves the learner along the path; a replay changes nothing there.
  const arrived = action.type === 'lessonFinished' && !before.completed.includes(action.lessonId) ? action.lessonId : undefined;
  const cleared = Object.fromEntries(Object.entries(before.mistakes).filter(([key]) => !(key in after.mistakes)));
  return { arrived, streakFrom: before.streak.days, cleared };
}
