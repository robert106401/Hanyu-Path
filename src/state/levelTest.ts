import { exerciseKey, type SessionItem } from '../content/lookup';
import { firstStageOfLevel, PLACEABLE_STAGES, STAGES } from '../content/stages';
import { ExerciseKind as K, type Exercise, type HskLevel, type Unit } from '../content/types';
import type { WordId } from '../content/words';

/**
 * Placement and jump tests draw their questions from the course itself, so they test exactly
 * what the skipped lessons teach. Only exercises that grade themselves and need no microphone
 * or handwriting are used: word questions check vocabulary, sentence questions check grammar.
 */
const WORD_KINDS: readonly Exercise['kind'][] = [K.ChooseMeaning, K.ChooseHanzi, K.Listen];
const SENTENCE_KINDS: readonly Exercise['kind'][] = [K.Build, K.Respond, K.Cloze, K.ReadPassage];

/** PLACEMENT_BATCH is how many questions the placement test asks per stage; PLACEMENT_PASS of them must be right. */
export const PLACEMENT_BATCH = 5;
export const PLACEMENT_PASS = 4;
/** JUMP_SIZE is a jump test's length over one stage; spanning several stages it grows to one question per unit, up to JUMP_MAX. */
export const JUMP_SIZE = 20;
export const JUMP_MAX = 30;
/** PASS_SHARE is the share of right answers a jump test, or one stage of it, needs. */
export const PASS_SHARE = 0.8;

/** TestQuestion is one test item: the exercise and the stage it checks. */
export type TestQuestion = SessionItem & { stage: number };

/** Rng returns a number in [0, 1); tests pass a seeded one. */
export type Rng = () => number;

const pickOne = <T,>(items: readonly T[], rng: Rng): T | undefined => items[Math.floor(rng() * items.length)];

/** wantsSentence spreads sentence questions through a test: two in every five (slots 1 and 3). */
const wantsSentence = (slot: number) => slot % 5 === 1 || slot % 5 === 3;

/** questionFrom picks one exercise of the wanted kind from a unit, falling back to the other kind. */
function questionFrom(unit: Unit, stage: number, sentence: boolean, used: ReadonlySet<string>, rng: Rng): TestQuestion | null {
  const all = unit.lessons.flatMap((l) => l.exercises.map((exercise, i) => ({ key: exerciseKey(l.id, i), exercise, stage })));
  const fresh = all.filter((q) => !used.has(q.key));
  const of = (kinds: readonly Exercise['kind'][]) => fresh.filter((q) => kinds.includes(q.exercise.kind));
  const [first, second] = sentence ? [SENTENCE_KINDS, WORD_KINDS] : [WORD_KINDS, SENTENCE_KINDS];
  return pickOne(of(first), rng) ?? pickOne(of(second), rng) ?? null;
}

/** questionsFor fills the given number of slots from the units, spreading them evenly so every unit is asked about when there is room. */
function questionsFor(units: readonly Unit[], stageOf: (u: Unit) => number, count: number, rng: Rng): TestQuestion[] {
  const used = new Set<string>();
  const out: TestQuestion[] = [];
  for (let slot = 0; slot < count; slot++) {
    const unit = units[Math.floor((slot * units.length) / count)];
    const q = questionFrom(unit, stageOf(unit), wantsSentence(slot), used, rng);
    if (!q) continue;
    used.add(q.key);
    out.push(q);
  }
  return out;
}

const stageOfUnit = (u: Unit) => STAGES.findIndex((s) => s.units.includes(u));

/** placementBatch draws the questions for one stage of the placement test, each from a different unit where possible. */
export function placementBatch(stage: number, rng: Rng = Math.random): TestQuestion[] {
  const units = [...STAGES[stage].units].sort(() => rng() - 0.5).slice(0, PLACEMENT_BATCH);
  const slots = Array.from({ length: PLACEMENT_BATCH }, (_, i) => units[i % units.length]);
  return questionsFor(slots, () => stage, PLACEMENT_BATCH, rng);
}

/** jumpQuestionCount sizes a jump test: 20 questions, or one per unit (up to 30) when it spans more than one stage. */
export const jumpQuestionCount = (units: readonly Unit[]): number => {
  const stages = new Set(units.map(stageOfUnit)).size;
  return stages > 1 ? Math.min(JUMP_MAX, Math.max(JUMP_SIZE, units.length)) : JUMP_SIZE;
};

/** jumpQuestions draws a jump test over the units it would skip, in course order. */
export const jumpQuestions = (units: readonly Unit[], rng: Rng = Math.random): TestQuestion[] =>
  questionsFor(units, stageOfUnit, jumpQuestionCount(units), rng);

/** TestAnswer is one graded question. */
export type TestAnswer = { question: TestQuestion; correct: boolean };

/**
 * PlacementWalk is the adaptive part of the placement test: which stage is being tested and
 * what each tried stage gave. A stage passes with 4 of 5; a pass moves up one stage, and a
 * first failure steps down a level so a learner who over-rated themselves still gets placed.
 */
export type PlacementWalk = { stage: number; tried: Readonly<Record<number, boolean>> };

/** placementStart is where the placement test begins for a learner who says they know a given level. */
export const placementStart = (level: HskLevel): PlacementWalk => ({
  stage: Math.min(PLACEABLE_STAGES - 1, Math.max(0, firstStageOfLevel(level))),
  tried: {},
});

/** nextPlacementStage records one stage's batch and says which stage to test next, or null when placement is settled. */
export function walkPlacement(walk: PlacementWalk, rightInBatch: number): { walk: PlacementWalk; next: number | null } {
  const passed = rightInBatch >= PLACEMENT_PASS;
  const tried = { ...walk.tried, [walk.stage]: passed };
  const settled = { walk: { ...walk, tried }, next: null };
  const anyPassed = Object.values(tried).some(Boolean);
  if (passed) {
    const up = walk.stage + 1;
    if (up >= PLACEABLE_STAGES || up in tried) return settled;
    return { walk: { stage: up, tried }, next: up };
  }
  if (anyPassed) return settled;
  const level = STAGES[walk.stage].level;
  const levelStart = firstStageOfLevel(level);
  const down = walk.stage !== levelStart ? levelStart : STAGES.findIndex((s) => s.level === level - 1);
  if (down < 0 || down in tried) return settled;
  return { walk: { stage: down, tried }, next: down };
}

/**
 * placementResult is the stage the learner should start at: the first stage of the level just past
 * the highest stage they passed, or the very start. Placement is a rough check, so it starts a
 * learner at a whole level; a jump test can still skip stages within it.
 */
export function placementResult(walk: PlacementWalk): number {
  const passed = Object.entries(walk.tried)
    .filter(([, ok]) => ok)
    .map(([s]) => Number(s));
  if (passed.length === 0) return 0;
  const next = Math.max(...passed) + 1;
  const level = STAGES[next]?.level;
  return level === undefined ? next : firstStageOfLevel(level);
}

/** passMark is how many right answers out of a total reach the pass share. */
export const passMark = (total: number): number => Math.ceil(total * PASS_SHARE);

/**
 * jumpPartial finds how far a failed jump test still reaches: the leading stages whose own questions
 * reached the pass share. It returns the stage to start at, or null when not even the first stage passed.
 */
export function jumpPartial(answers: readonly TestAnswer[]): number | null {
  const stages = [...new Set(answers.map((a) => a.question.stage))].sort((a, b) => a - b);
  let reach: number | null = null;
  for (const stage of stages) {
    const mine = answers.filter((a) => a.question.stage === stage);
    if (mine.filter((a) => a.correct).length < passMark(mine.length)) break;
    reach = stage + 1;
  }
  return reach;
}

/** knownWords lists the words a learner answered right in word questions; they go straight into review as known. */
export const knownWords = (answers: readonly TestAnswer[]): WordId[] =>
  answers.flatMap((a) => {
    const ex = a.question.exercise;
    if (!a.correct) return [];
    return ex.kind === K.ChooseMeaning || ex.kind === K.ChooseHanzi || ex.kind === K.Listen ? [ex.word] : [];
  });
