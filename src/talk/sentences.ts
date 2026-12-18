import { COURSE } from '../content/course';
import { exerciseKey, type SessionItem } from '../content/lookup';
import { LINES, LineId } from '../content/lines';
import { PASS_SCORE } from '../content/pronunciation';
import { sentenceText } from '../content/sentence';
import { TOPICS, topicUnits, type Topic } from '../content/topics';
import { ExerciseKind, type Lesson, type Sentence, type Unit } from '../content/types';
import type { SpokenAttempt, SpokenLog } from '../state/spokenLog';

/** SpokenLine is one read-aloud sentence from a lesson the learner has finished. */
export type SpokenLine = { key: string; text: string; sentence: Sentence; unit: Unit; line: LineId };

/** SpokenStatus is how a sentence was last read aloud: well, not yet well, or never. */
export const SpokenStatus = { Good: 'good', Again: 'again', New: 'new' } as const;
export type SpokenStatus = (typeof SpokenStatus)[keyof typeof SpokenStatus];

/** TODAY_COUNT is how many sentences Talk offers each day: about two minutes of speaking. */
export const TODAY_COUNT = 5;

/** GROUP_MAX caps one unit's or scene's practice round, so a long scene stays a short round. */
const GROUP_MAX = 10;

type LessonHome = { lesson: Lesson; unit: Unit; line: LineId };

const LESSON_HOME: ReadonlyMap<string, LessonHome> = new Map([
  ...COURSE.flatMap((unit) => unit.lessons.map((lesson) => [lesson.id, { lesson, unit, line: LineId.Hsk }] as const)),
  ...LINES.flatMap((line) =>
    line.sections.flatMap((s) =>
      s.stops.flatMap((st) => st.unit?.lessons.map((lesson) => [lesson.id, { lesson, unit: st.unit as Unit, line: line.id }] as const) ?? []),
    ),
  ),
]);

/**
 * spokenLines gathers the read-aloud sentences of every finished lesson, in the order the
 * lessons were finished, each sentence once. They are what Talk's speaking practice draws on.
 */
export function spokenLines(completed: readonly string[]): readonly SpokenLine[] {
  const seen = new Set<string>();
  return completed.flatMap((id) => {
    const home = LESSON_HOME.get(id);
    if (!home) return [];
    return home.lesson.exercises.flatMap((ex, i) => {
      if (ex.kind !== ExerciseKind.Speak) return [];
      const text = sentenceText(ex.sentence);
      if (seen.has(text)) return [];
      seen.add(text);
      return [{ key: exerciseKey(home.lesson.id, i), text, sentence: ex.sentence, unit: home.unit, line: home.line }];
    });
  });
}

/** statusOf is how a sentence was last read aloud, today's tries included. */
export function statusOf(line: SpokenLine, log: SpokenLog): SpokenStatus {
  const last = log[line.text];
  if (!last) return SpokenStatus.New;
  return last.score >= PASS_SCORE ? SpokenStatus.Good : SpokenStatus.Again;
}

/** saidToday tells whether the learner read a sentence aloud today. */
export const saidToday = (line: SpokenLine, log: SpokenLog, today: string): boolean => log[line.text]?.day === today;

/** morningOf is a sentence's latest attempt from before today, so today's tries do not reshuffle the day's set. */
function morningOf(line: SpokenLine, log: SpokenLog, today: string): SpokenAttempt | undefined {
  const last = log[line.text];
  return last?.day === today ? last.before : last;
}

/** byNeed orders sentences weakest first: not said well, then never said, then said well longest ago. */
function byNeed(lines: readonly SpokenLine[], attemptOf: (l: SpokenLine) => SpokenAttempt | undefined): SpokenLine[] {
  const rank = (a: SpokenAttempt | undefined) => (!a ? 1 : a.score < PASS_SCORE ? 0 : 2);
  return lines
    .map((l, i) => ({ l, i, a: attemptOf(l) }))
    .sort((x, y) => rank(x.a) - rank(y.a) || (x.a?.day ?? '').localeCompare(y.a?.day ?? '') || x.i - y.i)
    .map(({ l }) => l);
}

/**
 * pickToday chooses the day's sentences: those not yet said well come first, then the ones
 * said longest ago, and one slot goes to a new sentence from the latest finished lesson.
 * It judges by how things stood before today, so the set stays the same all day.
 */
export function pickToday(lines: readonly SpokenLine[], log: SpokenLog, today: string): readonly SpokenLine[] {
  const latest = lines.at(-1);
  const fresh = lines.filter((l) => l.unit === latest?.unit && !morningOf(l, log, today)).at(-1);
  const rest = byNeed(
    lines.filter((l) => l !== fresh),
    (l) => morningOf(l, log, today),
  );
  return fresh ? [...rest.slice(0, TODAY_COUNT - 1), fresh] : rest.slice(0, TODAY_COUNT);
}

/** SpokenGroup is a set of sentences practised together: one unit's, or one scene's. */
export type SpokenGroup = { id: string; lines: readonly SpokenLine[] };

/** UnitGroup is one unit's sentences, with the unit and its line for the row's heading. */
export type UnitGroup = SpokenGroup & { unit: Unit; line: LineId };

/** byUnit groups sentences by unit, HSK units in course order first, then each branch line's. */
export function byUnit(lines: readonly SpokenLine[]): readonly UnitGroup[] {
  const groups = new Map<Unit, UnitGroup>();
  for (const l of lines) {
    const g = groups.get(l.unit);
    groups.set(l.unit, { id: l.unit.id, unit: l.unit, line: l.line, lines: [...(g?.lines ?? []), l] });
  }
  const order = [...COURSE, ...LINES.flatMap((line) => line.sections.flatMap((s) => s.stops.flatMap((st) => st.unit ?? [])))];
  return order.flatMap((u) => groups.get(u) ?? []);
}

/** SceneGroup is one life topic's sentences, from the same topics the Words page sorts by. */
export type SceneGroup = SpokenGroup & { topic: Topic };

/** byScene groups sentences by life topic (eat, travel, shopping…), skipping topics with none yet. */
export function byScene(lines: readonly SpokenLine[]): readonly SceneGroup[] {
  return TOPICS.flatMap((topic) => {
    const units = new Set(topicUnits(topic.id).map((t) => t.unit));
    const mine = lines.filter((l) => units.has(l.unit));
    return mine.length ? [{ id: topic.id, topic, lines: mine }] : [];
  });
}

/** groupRound is a practice round for a group: its weakest sentences first, at most GROUP_MAX. */
export const groupRound = (group: SpokenGroup, log: SpokenLog): readonly SpokenLine[] =>
  byNeed(group.lines, (l) => log[l.text]).slice(0, GROUP_MAX);

/** speakItems turns sentences into a practice session of read-aloud questions. */
export const speakItems = (lines: readonly SpokenLine[]): readonly SessionItem[] =>
  lines.map((l) => ({ key: l.key, exercise: { kind: ExerciseKind.Speak, sentence: l.sentence } }));
