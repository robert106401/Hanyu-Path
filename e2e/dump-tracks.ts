import { LINES, TRACK_UNITS } from '../src/content/lines';
import { sentenceText } from '../src/content/sentence';
import type { Exercise } from '../src/content/types';
import { getWord, type WordId } from '../src/content/words';

// Prints how to solve every life and work lesson, for e2e/tracks.mjs: `npx tsx e2e/dump-tracks.ts work- > steps-tracks.json`.
const tiles = (tokens: readonly string[]) =>
  tokens.filter((t) => !'，。？！'.includes(t)).map((t) => `${getWord(t as WordId).pinyin}\n${getWord(t as WordId).hanzi}`);
function step(e: Exercise) {
  switch (e.kind) {
    case 'new_word': case 'grammar': case 'culture': return { kind: 'next' };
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
    case 'write': return { kind: 'unsupported' };
  }
}
const prefix = process.argv[2] ?? '';
// section is the district or floor tab that lists the unit, which the player taps when the unit is not on screen.
const sectionOf = (id: string) =>
  LINES.flatMap((l) => l.sections).find((s) => s.stops.some((st) => st.id === id))?.name.en;
const units = TRACK_UNITS.filter((u) => u.id.startsWith(prefix)).map((u) => ({
  id: u.id,
  section: sectionOf(u.id),
  title: u.title.en,
  lessons: u.lessons.map((l) => ({ title: l.title.en, steps: l.exercises.map((e) => ({ ex: e.kind, ...step(e) })) })),
}));
console.log(JSON.stringify(units));
