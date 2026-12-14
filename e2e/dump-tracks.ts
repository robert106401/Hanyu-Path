import { TRACK_UNITS } from '../src/content/lines';
import { sentenceText } from '../src/content/sentence';
import type { Exercise } from '../src/content/types';
import { getWord, type WordId } from '../src/content/words';

// Prints how to solve every life and work lesson, for e2e/tracks.mjs: `npx tsx e2e/dump-tracks.ts work- > steps-tracks.json`.
const tiles = (tokens: readonly string[]) =>
  tokens.filter((t) => !'，。？！'.includes(t)).map((t) => `${getWord(t as WordId).pinyin}\n${getWord(t as WordId).hanzi}`);
function step(e: Exercise) {
  switch (e.kind) {
    case 'new_word': case 'grammar': case 'culture': case 'study': return { kind: 'next' };
    case 'choose_meaning': return { kind: 'pick', label: getWord(e.word).gloss.en };
    case 'choose_hanzi': case 'listen': return { kind: 'pick', label: getWord(e.word).hanzi };
    case 'tone': return { kind: 'pick', label: getWord(e.word).pinyin };
    case 'respond': return { kind: 'pick', label: sentenceText(e.options[e.answer]) };
    case 'chat': return { kind: 'pick', label: sentenceText(e.options[e.answer].reply) };
    case 'spot': return { kind: 'pick', label: sentenceText(e.material.rows[e.answer].words) };
    case 'overhear': return { kind: 'pick', label: e.options[e.answer].en };
    case 'build': return { kind: 'build', tiles: tiles(e.sentence.tokens) };
    case 'group_reply': return { kind: 'build', tiles: tiles(e.reply.tokens) };
    case 'speak': return { kind: 'skipSpeak' };
    case 'match': return { kind: 'match', pairs: e.words.map((w) => [getWord(w).hanzi, getWord(w).gloss.en]) };
    case 'order': return { kind: 'order', items: e.items.map(sentenceText) };
    // CSCA prep units reuse the HSK reading kinds; taps (cloze, insert) play like order: tap each, then Check.
    case 'read_passage': case 'listen_passage': return { kind: 'pick', label: sentenceText(e.question.options[e.question.answer]) };
    case 'contrast': return { kind: 'pick', label: getWord(e.sentence.tokens.find((t) => e.words.includes(t as WordId)) as WordId).hanzi };
    case 'cloze': return { kind: 'order', items: e.gaps.map((g) => getWord(e.lines[g.line].tokens[g.index] as WordId).hanzi) };
    case 'insert': return { kind: 'order', items: e.removed.map((i) => sentenceText(e.lines[i])) };
    case 'write': return { kind: 'unsupported' };
  }
}
const prefix = process.argv[2] ?? '';
const units = TRACK_UNITS.filter((u) => u.id.startsWith(prefix)).map((u) => ({
  id: u.id,
  title: u.title.en,
  lessons: u.lessons.map((l) => ({ title: l.title.en, steps: l.exercises.map((e) => ({ ex: e.kind, ...step(e) })) })),
}));
console.log(JSON.stringify(units));
