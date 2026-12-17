import { COURSE } from '../content/course';
import { ALL_UNITS } from '../content/lines';
import { STAGES } from '../content/stages';
import type { HskLevel, Lesson, Unit } from '../content/types';
import { getWord, type WordId } from '../content/words';
import type { Progress } from './progress';

/**
 * LessonState is where a trunk lesson stands for the learner: finished, tested out of,
 * the one to do next, or not reached yet. Tested-out lessons stay open to study.
 */
export const LessonState = { Done: 'done', Skipped: 'skipped', Current: 'current', Locked: 'locked' } as const;
export type LessonState = (typeof LessonState)[keyof typeof LessonState];

export type CourseProgress = Pick<Progress, 'completed' | 'skipped'>;

const TRUNK_LESSONS: readonly Lesson[] = COURSE.flatMap((u) => u.lessons);
const UNIT_OF_LESSON = new Map(COURSE.flatMap((u) => u.lessons.map((l) => [l.id, u] as const)));

const UNIT_OF_ANY_LESSON = new Map(ALL_UNITS.flatMap((u) => u.lessons.map((l) => [l.id, u] as const)));

/**
 * nextLessonAfter is the lesson to offer straight after finishing one, given progress that already
 * counts it: the next unfinished lesson of the same unit, or, at the end of an HSK unit, the learner's
 * current lesson on the path. A line unit ends at its last lesson, since the next stop is the learner's choice.
 */
export function nextLessonAfter(p: CourseProgress, lesson: Lesson): Lesson | null {
  const unit = UNIT_OF_ANY_LESSON.get(lesson.id);
  if (!unit) return null;
  const later = unit.lessons.slice(unit.lessons.findIndex((l) => l.id === lesson.id) + 1).find((l) => !p.completed.includes(l.id));
  if (later) return later;
  return UNIT_OF_LESSON.has(lesson.id) ? currentLesson(p) : null;
}

/** currentLesson finds the next lesson to study: the first one neither finished nor tested out of, or null at the end. */
export function currentLesson(p: CourseProgress): Lesson | null {
  return TRUNK_LESSONS.find((l) => !p.completed.includes(l.id) && !p.skipped.includes(UNIT_OF_LESSON.get(l.id)?.id ?? '')) ?? null;
}

/** currentLevel is the HSK level of the next lesson to study, or the last level once the course is done. */
export const currentLevel = (p: CourseProgress): HskLevel => {
  const id = currentLesson(p)?.id;
  return (id ? UNIT_OF_LESSON.get(id)?.level : undefined) ?? COURSE[COURSE.length - 1].level;
};

/** lessonState says where one trunk lesson stands, given the current lesson worked out once per render. */
export function lessonState(p: CourseProgress, lesson: Lesson, current: Lesson | null): LessonState {
  if (p.completed.includes(lesson.id)) return LessonState.Done;
  if (p.skipped.includes(UNIT_OF_LESSON.get(lesson.id)?.id ?? '')) return LessonState.Skipped;
  return lesson.id === current?.id ? LessonState.Current : LessonState.Locked;
}

/** unitFinished reports whether every lesson of a unit is finished; tested-out units do not count. */
export const unitFinished = (p: CourseProgress, unit: Unit): boolean => unit.lessons.every((l) => p.completed.includes(l.id));

/** unitPassed reports whether a unit is behind the learner: finished, or tested out of. */
export const unitPassed = (p: CourseProgress, unit: Unit): boolean => p.skipped.includes(unit.id) || unitFinished(p, unit);

/** levelPassed reports whether every unit of an HSK level is behind the learner, finished or tested out of. */
export const levelPassed = (p: CourseProgress, level: HskLevel): boolean =>
  COURSE.filter((u) => u.level === level).every((u) => unitPassed(p, u));

/**
 * passedLessons lists every lesson that is behind the learner: finished ones plus those of
 * tested-out units. Gates that ask "has the learner got past HSK 3?" read this list.
 */
export const passedLessons = (p: CourseProgress): readonly string[] => [
  ...p.completed,
  ...COURSE.filter((u) => p.skipped.includes(u.id)).flatMap((u) => u.lessons.map((l) => l.id)),
];

/** currentStageIndex is the stage holding the current lesson; past the end it is the stage count. */
export function currentStageIndex(p: CourseProgress): number {
  const unit = UNIT_OF_LESSON.get(currentLesson(p)?.id ?? '');
  return unit ? STAGES.findIndex((s) => s.units.includes(unit)) : STAGES.length;
}

/**
 * unitsToSkip lists the units a jump to the start of a stage would test the learner out of:
 * every unit from the current lesson's unit up to that stage, leaving out units already finished.
 */
export function unitsToSkip(p: CourseProgress, targetStage: number): Unit[] {
  const stop = STAGES[targetStage]?.units[0];
  const end = stop ? COURSE.indexOf(stop) : COURSE.length;
  return COURSE.slice(0, end).filter((u) => !unitPassed(p, u));
}

/** unitsBeforeStage lists every trunk unit before a stage, for a placement result that starts there. */
export function unitsBeforeStage(stage: number): Unit[] {
  const stop = STAGES[stage]?.units[0];
  return COURSE.slice(0, stop ? COURSE.indexOf(stop) : COURSE.length);
}

/**
 * wordsToConfirm lists, in course order, the words of tested-out units the learner has not shown
 * they know yet: not in review, and not taught by a lesson they have since finished.
 */
export function wordsToConfirm(p: Pick<Progress, 'completed' | 'skipped' | 'deck'>): WordId[] {
  const words = COURSE.filter((u) => p.skipped.includes(u.id))
    .flatMap((u) => u.lessons)
    .filter((l) => !p.completed.includes(l.id))
    .flatMap((l) => l.teaches)
    .filter((w) => !getWord(w).proper && !(w in p.deck));
  return [...new Set(words)];
}
