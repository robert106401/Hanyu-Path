// Usage: npx tsx e2e/unit-steps.ts <unit id> [lesson id,...] > /tmp/e2e/unit-steps.json
// Writes what e2e/unit.mjs needs to play a unit (or only the listed lessons) from start to end:
// every lesson before the first one played (to mark as done) and, per lesson, the right answer for each exercise.
import { COURSE } from '../src/content/course';
import { sentenceText } from '../src/content/sentence';
import type { Exercise } from '../src/content/types';
import { STROKES } from '../src/content/strokes';
import { getWord, type WordId } from '../src/content/words';

const [unitId, only] = process.argv.slice(2);
const unit = COURSE.find((u) => u.id === unitId);
if (!unit) throw new Error(`no unit ${unitId}`);
const lessons = only ? unit.lessons.filter((l) => only.split(',').includes(l.id)) : unit.lessons;
const all = COURSE.flatMap((u) => u.lessons.map((l) => l.id));
const before = all.slice(0, all.indexOf(lessons[0].id));
const hanzi = (w: string) => getWord(w as WordId).hanzi;
const words = (tokens: readonly string[]) => tokens.filter((t) => !'，。？！'.includes(t));

function step(e: Exercise): object {
  switch (e.kind) {
    case 'new_word':
    case 'grammar':
    case 'study':
    case 'culture':
      return { kind: 'next' };
    case 'choose_meaning':
      return { kind: 'pick', labels: [getWord(e.word).gloss.en] };
    case 'choose_hanzi':
    case 'listen':
      return { kind: 'pick', labels: [getWord(e.word).hanzi] };
    case 'tone':
      return { kind: 'pick', labels: [getWord(e.word).pinyin] };
    case 'respond':
      return { kind: 'pick', labels: [sentenceText(e.options[e.answer])] };
    case 'read_passage':
    case 'listen_passage':
      return { kind: 'pick', labels: [sentenceText(e.question.options[e.question.answer])] };
    case 'contrast':
      return { kind: 'pick', labels: [hanzi(e.sentence.tokens.find((t) => e.words.includes(t as WordId)) as string)] };
    case 'cloze':
      return { kind: 'taps', labels: e.gaps.map((g) => hanzi(e.lines[g.line].tokens[g.index] as string)) };
    case 'insert':
      return { kind: 'taps', labels: e.removed.map((i) => sentenceText(e.lines[i])) };
    case 'order':
      return { kind: 'taps', labels: e.items.map((s) => sentenceText(s)) };
    case 'collocate':
      return { kind: 'pairs', labels: e.pairs.flatMap((p) => [hanzi(p[0]), hanzi(p[1])]) };
    case 'build':
      return { kind: 'build', labels: words(e.sentence.tokens).map(hanzi) };
    case 'match':
      return { kind: 'pairs', labels: e.words.flatMap((w) => [getWord(w).hanzi, getWord(w).gloss.en]) };
    case 'compose':
      return { kind: 'type', text: sentenceText(e.model), button: 'Check' };
    case 'essay':
      return { kind: 'type', text: e.model.map(sentenceText).join(''), button: 'Submit' };
    case 'speak':
    case 'retell':
      return { kind: 'skipSpeak' };
    case 'write':
      return { kind: 'write', medians: STROKES[e.char].medians };
    default:
      // Kinds this script cannot answer yet (chat, spot, overhear): screenshot and stop the lesson.
      return { kind: 'unsupported' };
  }
}

console.log(JSON.stringify({ before, lessons: lessons.map((l) => ({ title: l.title.en, steps: l.exercises.map((e) => ({ ex: e.kind, ...step(e) })) })) }));
