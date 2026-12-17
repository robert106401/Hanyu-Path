import type { Progress, ProgressAction } from '../state/progress';
import { currentLevel } from '../state/course';
import { EventName, StartMode, type AnalyticsEvent, type Learner } from './events';

/** learnerOf is the context sent with every event, read from saved progress. */
export const learnerOf = (p: Progress, signedIn: boolean): Learner => ({
  lang: p.locale,
  line: p.line,
  level: currentLevel(p),
  signedIn,
  streak: p.streak.days,
  goals: [...p.goals].sort().join('+'),
});

/**
 * eventOfAction is the usage event a change to progress stands for, or null for changes that are
 * counted elsewhere (lessons and practice report their own results) or not at all (each answer).
 */
export function eventOfAction(action: ProgressAction): AnalyticsEvent | null {
  switch (action.type) {
    case 'goalsChosen':
      return { name: EventName.GoalsChosen, item: action.line, props: { goals: action.goals } };
    case 'startChosen':
      return { name: EventName.StartSet, item: StartMode.Beginner, value: 0 };
    case 'levelChosen':
      return { name: EventName.StartSet, item: StartMode.Self, value: action.units.length };
    case 'examFinished':
      return { name: EventName.ExamDone, item: action.paperId, value: action.attempt.total, props: { max: action.attempt.max } };
    case 'scholarshipChecked':
      return { name: EventName.CheckDone };
    case 'shared':
      return { name: EventName.Share };
    case 'talkWaitlistJoined':
      return { name: EventName.TalkWaitlist };
    case 'lineChanged':
      return { name: EventName.LineChange, item: action.line };
    case 'localeChanged':
      return { name: EventName.LocaleChange, item: action.locale };
    default:
      return null;
  }
}
