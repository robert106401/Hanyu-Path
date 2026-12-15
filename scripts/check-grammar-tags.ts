/**
 * check-grammar-tags reports how well the weak-spot tags cover the HSK course: grammar cards that cite
 * no syllabus number, syllabus points taught, how many graded HSK exercises carry a grammar tag, and
 * cards whose pattern never matched an exercise. Run with `npm run check:tags`; it fails only on a
 * graded exercise with no question-type tag or a card without a syllabus number.
 */
import { COURSE } from '../src/content/course';
import { cardPoints, grammarPointsOf, lessonsOfPoint, patternKeys, sentencesOf, tagsOf } from '../src/content/grammarTags';
import { exerciseKey, skillOf } from '../src/content/lookup';
import { ExerciseKind as K } from '../src/content/types';

let graded = 0;
let withGrammar = 0;
let withSentence = 0;
const untyped: string[] = [];
const uncited: string[] = [];
const perLevel = new Map<number, { graded: number; tagged: number }>();

for (const unit of COURSE) {
  for (const lesson of unit.lessons) {
    lesson.exercises.forEach((ex, i) => {
      const key = exerciseKey(lesson.id, i);
      if (ex.kind === K.Grammar) {
        if (cardPoints(ex.card).length === 0) uncited.push(`${key} ${ex.card.title.en}`);
        return;
      }
      if (!skillOf(ex)) return;
      graded++;
      if (sentencesOf(ex).length > 0) withSentence++;
      const level = perLevel.get(unit.level) ?? { graded: 0, tagged: 0 };
      level.graded++;
      if (!tagsOf(key).some((t) => t.startsWith('t:'))) untyped.push(key);
      if (grammarPointsOf(key).length > 0) {
        withGrammar++;
        level.tagged++;
      }
      perLevel.set(unit.level, level);
    });
  }
}

// A card is "silent" when no exercise after it carries any of its points.
const taughtPoints = new Set(COURSE.flatMap((u) => u.lessons.flatMap((l) => l.exercises.flatMap((e) => (e.kind === K.Grammar ? cardPoints(e.card) : [])))));
const practised = new Set<number>();
for (const unit of COURSE) for (const l of unit.lessons) l.exercises.forEach((_, i) => grammarPointsOf(exerciseKey(l.id, i)).forEach((p) => practised.add(p)));
const silent = [...taughtPoints].filter((p) => !practised.has(p)).sort((a, b) => a - b);

const pct = (a: number, b: number) => `${((a / Math.max(b, 1)) * 100).toFixed(1)}%`;
console.log(`graded HSK exercises: ${graded}; with sentences: ${withSentence}; with a grammar tag: ${withGrammar} (${pct(withGrammar, withSentence)} of those with sentences)`);
for (const [level, n] of [...perLevel].sort((a, b) => a[0] - b[0])) console.log(`  HSK ${level}: ${n.tagged}/${n.graded} (${pct(n.tagged, n.graded)})`);
console.log(`syllabus points taught by a card: ${taughtPoints.size}; practised by at least one tagged exercise: ${practised.size}`);
if (silent.length > 0) {
  console.log(`points taught but never tagged (${silent.length}):`);
  for (const p of silent) {
    const lesson = lessonsOfPoint(p)[0];
    const card = COURSE.flatMap((u) => u.lessons).find((l) => l.id === lesson)?.exercises.find((e) => e.kind === K.Grammar && cardPoints(e.card).includes(p));
    const pattern = card?.kind === K.Grammar ? card.card.pattern : '';
    console.log(`  ${p} ${lesson} ${pattern} ${JSON.stringify(patternKeys(pattern))}`);
  }
}
if (uncited.length > 0) console.log(`cards citing no syllabus number (${uncited.length}):\n  ${uncited.join('\n  ')}`);
if (untyped.length > 0) console.log(`graded exercises with no question type (${untyped.length}): ${untyped.slice(0, 10).join(', ')}`);
if (untyped.length > 0 || uncited.length > 0) process.exit(1);
