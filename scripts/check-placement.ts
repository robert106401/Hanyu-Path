/**
 * check-placement exercises the placement and jump-test rules against the real course:
 * stage splits, question picking, the adaptive walk and what a passed test skips.
 * Run with `npm run check:placement`.
 */
import assert from 'node:assert/strict';
import { COURSE } from '../src/content/course';
import { firstStageOfLevel, STAGES } from '../src/content/stages';
import { buildReview, reviewWord } from '../src/state/srs';
import { wordsToConfirm, currentLesson, currentStageIndex, LessonState, lessonState, levelPassed, unitsBeforeStage, unitsToSkip } from '../src/state/course';
import {
  jumpPartial,
  jumpQuestionCount,
  jumpQuestions,
  knownWords,
  placementBatch,
  placementResult,
  placementStart,
  walkPlacement,
  type TestAnswer,
} from '../src/state/levelTest';

let seed = 7;
const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// Every trunk unit sits in exactly one stage, in course order.
assert.deepEqual(STAGES.flatMap((s) => s.units), [...COURSE]);
assert.equal(STAGES.filter((s) => s.level === 3).length, 3);

// Each stage yields a full placement batch with two sentence questions.
for (let s = 0; s < STAGES.length; s++) {
  const batch = placementBatch(s, rng);
  assert.equal(batch.length, 5, `stage ${STAGES[s].id} batch`);
  assert.equal(new Set(batch.map((q) => q.key)).size, 5);
}

// A jump over HSK 2 stage 2 from scratch spans many stages: one question per unit, capped at 30.
const fresh = { completed: [] as string[], skipped: [] as string[] };
const hsk3 = firstStageOfLevel(3);
const toHsk3 = unitsToSkip(fresh, hsk3);
assert.equal(toHsk3.length, 28);
assert.equal(jumpQuestionCount(toHsk3), 28);
const qs = jumpQuestions(toHsk3, rng);
assert.equal(qs.length, 28);
assert.ok(new Set(qs.map((q) => q.key.split('-u')[0])).size >= 2);

// Placement: claims HSK 3, passes two stages, fails the third → starts at HSK 3 from its first unit.
let walk = placementStart(3);
let step = walkPlacement(walk, 5);
assert.equal(step.next, hsk3 + 1);
step = walkPlacement(step.walk, 4);
step = walkPlacement(step.walk, 2);
assert.equal(step.next, null);
assert.equal(placementResult(step.walk), hsk3);

// Placement: claims HSK 3, fails at once → steps down to HSK 2, passes both, settles at HSK 3 stage 1.
walk = placementStart(3);
step = walkPlacement(walk, 1);
assert.equal(step.next, firstStageOfLevel(2));
step = walkPlacement(step.walk, 5);
step = walkPlacement(step.walk, 4);
assert.equal(step.next, null);
assert.equal(placementResult(step.walk), hsk3);

// Placement never goes past the last fully written level: passing all of HSK 4 starts at HSK 5.
walk = placementStart(4);
for (let i = 0; i < 4; i++) step = walkPlacement(i === 0 ? walk : step.walk, 5);
assert.equal(step.next, null);
assert.equal(STAGES[placementResult(step.walk)]?.level, 5);

// Placement: knows nothing → no skipping.
step = walkPlacement(placementStart(1), 0);
assert.equal(step.next, null);
assert.equal(placementResult(step.walk), 0);

// After skipping to HSK 3, the current lesson is HSK 3's first and HSK 1–2 count as passed but not done.
const placed = { completed: [] as string[], skipped: unitsBeforeStage(hsk3).map((u) => u.id) };
const current = currentLesson(placed);
assert.equal(current?.id, STAGES[hsk3].units[0].lessons[0].id);
assert.equal(currentStageIndex(placed), hsk3);
assert.ok(levelPassed(placed, 1) && levelPassed(placed, 2) && !levelPassed(placed, 3));
assert.equal(lessonState(placed, COURSE[0].lessons[0], current), LessonState.Skipped);
assert.equal(lessonState(placed, STAGES[hsk3].units[0].lessons[1], current), LessonState.Locked);

// A failed jump still reaches the leading stages whose own questions passed.
const answers: TestAnswer[] = qs.map((question) => ({ question, correct: question.stage === 0 }));
assert.equal(jumpPartial(answers), 1);
assert.equal(jumpPartial(qs.map((question) => ({ question, correct: false }))), null);
assert.ok(knownWords(answers).length > 0);

// Words of skipped units wait to be confirmed: daily review adds up to ten after due words.
const toConfirm = wordsToConfirm({ ...placed, deck: {} });
assert.ok(toConfirm.length > 400);
const review = buildReview({}, new Date(), toConfirm);
assert.equal(review.length, 10);
const now = new Date();
const knownDeck = reviewWord({}, toConfirm[0], true, now);
const missedDeck = reviewWord({}, toConfirm[0], false, now);
assert.ok(new Date(knownDeck[toConfirm[0]].due) > new Date(missedDeck[toConfirm[0]].due));
assert.equal(wordsToConfirm({ ...placed, deck: knownDeck }).length, toConfirm.length - 1);

console.log(`placement checks passed · ${STAGES.length} stages`);
