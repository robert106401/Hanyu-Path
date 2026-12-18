import { EventName, Practice, type AnalyticsEvent } from './events';

/**
 * screens.ts names the screen each event puts the learner on, for screen_time. A key has up to
 * three dot-separated levels — area, part, detail, e.g. "review.grammar.point" — so the dashboard
 * can rank areas, then open one to see its parts, then the details (docs/analytics.md, "Modules").
 */

/** Area is the first level of a screen key: the app's big sections. */
export const Area = {
  Learn: 'learn',
  Review: 'review',
  Exams: 'exams',
  Talk: 'talk',
  Explore: 'explore',
  Me: 'me',
  Start: 'start',
} as const;
export type Area = (typeof Area)[keyof typeof Area];

/** REVIEW_TABS are the home tabs that sit together under Review in the bottom bar. */
const REVIEW_TABS: readonly string[] = ['words', 'grammar', 'videos', 'mistakes'];

/** FIRST_RUN_SCREENS are the screens a new learner passes before the course. */
const FIRST_RUN_SCREENS: readonly string[] = ['firstRun', 'placement', 'landing'];

/** PRACTICE_PLACE is where each kind of practice is started from. */
const PRACTICE_PLACE: Record<Practice, string> = {
  [Practice.Mistakes]: `${Area.Review}.mistakes.practice`,
  [Practice.Weak]: `${Area.Review}.mistakes.weak`,
  [Practice.Grammar]: `${Area.Review}.grammar.practice`,
  [Practice.Words]: `${Area.Review}.words.practice`,
  [Practice.Speak]: `${Area.Talk}.speak`,
};

/** lineOfLesson is the line a lesson id belongs to: "hsk3-u2-l1" is on the HSK line, "life-eat-l1" on the life line. */
export const lineOfLesson = (lesson: string): string => {
  const course = lesson.split('-')[0];
  return /^hsk\d$/.test(course) ? 'hsk' : course;
};

/** screenOfView is the key of a screen opened by a view event, given the line shown on Learn. */
function screenOfView(item: string, line: string): string {
  if (item === Area.Learn) return `${Area.Learn}.${line}`;
  if (REVIEW_TABS.includes(item)) return `${Area.Review}.${item}`;
  if (FIRST_RUN_SCREENS.includes(item)) return `${Area.Start}.${item}`;
  if (item === 'check.report') return `${Area.Explore}.study.check`;
  return item;
}

/** screenOf is the screen an event moves the learner to, or null when it does not change the screen. */
export function screenOf(event: AnalyticsEvent, line: string): string | null {
  switch (event.name) {
    case EventName.View:
      return screenOfView(event.item, line);
    case EventName.LessonStart:
      return `${Area.Learn}.${lineOfLesson(event.item)}.lesson`;
    case EventName.PracticeStart:
      return PRACTICE_PLACE[event.item];
    case EventName.ExamStart:
      return `${Area.Exams}.paper`;
    case EventName.TestStart:
      return event.item === 'placement' ? `${Area.Start}.test` : `${Area.Learn}.hsk.test`;
    case EventName.CheckStart:
      return `${Area.Explore}.study.check`;
    case EventName.GrammarOpen:
      return `${Area.Review}.grammar.point`;
    default:
      return null;
  }
}
