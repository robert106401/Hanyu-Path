import type { HskLevel, Unit } from '../content/types';
import {
  jumpQuestions,
  placementBatch,
  placementStart,
  walkPlacement,
  type PlacementWalk,
  type TestAnswer,
  type TestQuestion,
} from './levelTest';

/** TestSpec says which test to run: placement from a claimed level, or a jump over given units to a stage. */
export type TestSpec =
  | { kind: 'placement'; level: HskLevel }
  | { kind: 'jump'; target: number; units: readonly Unit[] };

/** TestMode carries what each kind of test needs while it runs: the adaptive walk, or the jump's target. */
type TestMode = { kind: 'placement'; walk: PlacementWalk } | { kind: 'jump'; target: number; units: readonly Unit[] };

/** TestPhase is where the learner is: answering, looking at the verdict, or done (results shown). */
export type TestPhase = { kind: 'answering' } | { kind: 'feedback'; correct: boolean; skipped: boolean } | { kind: 'done' };

/** TestRun is the state of one placement or jump test. Unlike a lesson, nothing is re-asked and there are no hearts. */
export type TestRun = {
  mode: TestMode;
  questions: readonly TestQuestion[];
  position: number;
  answers: readonly TestAnswer[];
  phase: TestPhase;
};

/** TestAction lists every step of a test: an answer (or "I don't know"), moving on, or stopping early. */
export type TestAction = { type: 'graded'; correct: boolean; skipped: boolean } | { type: 'advanced' } | { type: 'stopped' };

/** startTest draws the first questions for a test. */
export function startTest(spec: TestSpec): TestRun {
  const base = { position: 0, answers: [], phase: { kind: 'answering' } as const };
  if (spec.kind === 'jump') return { ...base, mode: spec, questions: jumpQuestions(spec.units) };
  const walk = placementStart(spec.level);
  return { ...base, mode: { kind: 'placement', walk }, questions: placementBatch(walk.stage) };
}

/** testReducer moves a test forward; a placement test draws the next stage's questions as each batch ends. */
export function testReducer(run: TestRun, action: TestAction): TestRun {
  switch (action.type) {
    case 'stopped':
      return closePlacement(run);
    case 'graded': {
      if (run.phase.kind !== 'answering') return run;
      const answer = { question: run.questions[run.position], correct: action.correct };
      return { ...run, answers: [...run.answers, answer], phase: { kind: 'feedback', correct: action.correct, skipped: action.skipped } };
    }
    case 'advanced': {
      const position = run.position + 1;
      if (position < run.questions.length) return { ...run, position, phase: { kind: 'answering' } };
      if (run.mode.kind === 'jump') return { ...run, phase: { kind: 'done' } };
      const step = walkPlacement(run.mode.walk, batchRight(run));
      if (step.next === null) return { ...run, mode: { kind: 'placement', walk: step.walk }, phase: { kind: 'done' } };
      return {
        ...run,
        mode: { kind: 'placement', walk: step.walk },
        questions: [...run.questions, ...placementBatch(step.next)],
        position,
        phase: { kind: 'answering' },
      };
    }
  }
}

/** batchRight counts right answers in the placement batch that just ended (the last answers given for the current stage). */
function batchRight(run: TestRun): number {
  if (run.mode.kind !== 'placement') return 0;
  const stage = run.mode.walk.stage;
  return run.answers.slice(-countTail(run.questions, stage)).filter((a) => a.correct).length;
}

/** countTail is how many questions at the end of the list belong to the given stage's latest batch. */
function countTail(questions: readonly TestQuestion[], stage: number): number {
  let n = 0;
  for (let i = questions.length - 1; i >= 0 && questions[i].stage === stage; i--) n++;
  return n;
}

/** closePlacement ends a test early: a placement test counts the unfinished stage as not passed; a jump test just ends. */
function closePlacement(run: TestRun): TestRun {
  if (run.mode.kind !== 'placement') return { ...run, phase: { kind: 'done' } };
  const answered = run.answers.length > run.questions.length - countTail(run.questions, run.mode.walk.stage);
  const walk = answered ? walkPlacement(run.mode.walk, 0).walk : run.mode.walk;
  return { ...run, mode: { kind: 'placement', walk }, phase: { kind: 'done' } };
}
