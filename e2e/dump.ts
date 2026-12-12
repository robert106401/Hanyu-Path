import { COURSE } from '../hanyu/src/content/course';
import { sentenceText } from '../hanyu/src/content/sentence';
import { STROKES } from '../hanyu/src/content/strokes';
import { getWord } from '../hanyu/src/content/words';
const steps = COURSE[0].lessons.map((l) => ({ title: l.title.en, steps: l.exercises.map((e) => {
  switch (e.kind) {
    case 'new_word': case 'grammar': return { kind: 'next' };
    case 'choose_meaning': return { kind: 'pick', label: getWord(e.word).gloss.en };
    case 'choose_hanzi': return { kind: 'pick', label: getWord(e.word).hanzi };
    case 'listen': return { kind: 'pick', label: getWord(e.word).hanzi };
    case 'tone': return { kind: 'pick', label: getWord(e.word).pinyin };
    case 'respond': return { kind: 'pick', label: sentenceText(e.options[e.answer]) };
    case 'build': return { kind: 'build', tiles: e.sentence.tokens.filter((t) => !'，。？！'.includes(t)).map((t) => getWord(t as never).pinyin + '\n' + getWord(t as never).hanzi) };
    case 'write': return { kind: 'write', medians: STROKES[e.char].medians };
    case 'match': return { kind: 'match', pairs: e.words.map((w) => [getWord(w).hanzi, getWord(w).gloss.en]) };
  }
}) }));
console.log(JSON.stringify(steps));
