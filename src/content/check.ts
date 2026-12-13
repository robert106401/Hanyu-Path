import { ExerciseKind as K, Punct, type Exercise, type Sentence, type Token, type Unit } from './types';
import { STROKES } from './strokes';
import { getWord, type WordId } from './words';

/** ContentIssue describes one problem found in a unit, located by lesson and exercise. */
export type ContentIssue = { lesson: string; exercise: number; message: string };

const isPunct = (t: Token): t is Punct => (Punct as readonly string[]).includes(t);

const sentenceWords = (s: Sentence): WordId[] => s.tokens.filter((t): t is WordId => !isPunct(t));

/** wordsUsed lists every vocabulary item an exercise shows to the learner. */
export function wordsUsed(ex: Exercise): WordId[] {
  switch (ex.kind) {
    case K.NewWord:
      return [ex.word, ...(ex.example ? sentenceWords(ex.example) : [])];
    case K.Grammar:
      return ex.card.examples.flatMap(sentenceWords);
    case K.ChooseMeaning:
    case K.ChooseHanzi:
    case K.Listen:
      return [ex.word, ...ex.options];
    case K.Tone:
    case K.Write:
      return [ex.word];
    case K.Build:
      return [...sentenceWords(ex.sentence), ...ex.distractors];
    case K.Speak:
      return sentenceWords(ex.sentence);
    case K.Match:
      return [...ex.words];
    case K.Respond:
      return [ex.prompt, ...ex.options].flatMap(sentenceWords);
    case K.Chat:
      return [
        ...ex.history.map((l) => l.sentence),
        ex.prompt,
        ...ex.options.flatMap((o) => (o.reaction ? [o.reply, o.reaction] : [o.reply])),
      ].flatMap(sentenceWords);
    case K.Spot:
      return [ex.material.title, ex.question, ...ex.material.rows.map((r) => r.words)].flatMap(sentenceWords);
    case K.Overhear:
      return sentenceWords(ex.audio);
    case K.Culture:
      return ex.card.example ? sentenceWords(ex.card.example) : [];
  }
}

function shapeIssues(ex: Exercise): string[] {
  switch (ex.kind) {
    case K.ChooseMeaning:
    case K.ChooseHanzi:
    case K.Listen: {
      const issues: string[] = [];
      if (!ex.options.includes(ex.word)) issues.push(`options do not include the answer ${ex.word}`);
      if (new Set(ex.options).size !== ex.options.length) issues.push('duplicate options');
      const sounds = ex.options.map((o) => getWord(o).pinyin);
      if (ex.kind === K.Listen && new Set(sounds).size !== sounds.length) issues.push('listening options sound the same');
      const glosses = ex.options.map((o) => getWord(o).gloss.en);
      if (ex.kind === K.ChooseMeaning && new Set(glosses).size !== glosses.length) issues.push('options share an English gloss');
      return issues;
    }
    case K.Tone: {
      const hits = ex.options.filter((o) => o === getWord(ex.word).pinyin).length;
      return hits === 1 ? [] : [`tone options must contain ${getWord(ex.word).pinyin} exactly once`];
    }
    case K.Build: {
      const used = new Set<Token>(ex.sentence.tokens);
      return ex.distractors.filter((d) => used.has(d)).map((d) => `distractor ${d} also appears in the sentence`);
    }
    case K.Match: {
      if (ex.words.length < 3 || ex.words.length > 5) return ['match needs 3–5 words'];
      if (new Set(ex.words.map((w) => getWord(w).gloss.en)).size !== ex.words.length) return ['match words share an English gloss'];
      return new Set(ex.words).size === ex.words.length ? [] : ['duplicate match words'];
    }
    case K.Respond:
    case K.Overhear:
      return ex.answer >= 0 && ex.answer < ex.options.length ? [] : ['answer index out of range'];
    case K.Chat: {
      const issues = ex.answer >= 0 && ex.answer < ex.options.length ? [] : ['answer index out of range'];
      if (ex.options[ex.answer]?.reaction) issues.push('the right reply must not carry a reaction');
      ex.options.forEach((o, i) => {
        if (i !== ex.answer && !o.reaction) issues.push(`wrong reply ${i} has no reaction`);
      });
      return issues;
    }
    case K.Spot:
      return ex.answer >= 0 && ex.answer < ex.material.rows.length ? [] : ['answer row out of range'];
    case K.Write: {
      if (!getWord(ex.word).hanzi.includes(ex.char)) return [`${ex.char} is not part of ${ex.word}`];
      return STROKES[ex.char] ? [] : [`no stroke data for ${ex.char}; run scripts/gen-strokes.ts`];
    }
    case K.NewWord:
    case K.Grammar:
    case K.Speak:
    case K.Culture:
      return [];
  }
}

/**
 * checkUnit enforces the content rules agreed for the course: no word above
 * the unit's HSK level (proper nouns exempt), every word taught before it is
 * tested, every taught word practised, and every exercise well-formed.
 * Pass the same `known` set through consecutive units so later units may
 * reuse earlier vocabulary. It runs before any AI-drafted content is published.
 */
export function checkUnit(unit: Unit, known: Set<WordId> = new Set()): ContentIssue[] {
  const issues: ContentIssue[] = [];

  for (const lesson of unit.lessons) {
    lesson.teaches.forEach((w) => known.add(w));
    const practised = new Set<WordId>();

    lesson.exercises.forEach((ex, i) => {
      const at = (message: string) => issues.push({ lesson: lesson.id, exercise: i, message });
      for (const id of wordsUsed(ex)) {
        practised.add(id);
        const w = getWord(id);
        if (!w.proper && w.level > unit.level) at(`${id} is HSK ${w.level}, above unit level ${unit.level}`);
        if (!known.has(id)) at(`${id} is used before it is taught`);
      }
      shapeIssues(ex).forEach(at);
    });

    for (const id of lesson.teaches) {
      if (!practised.has(id)) issues.push({ lesson: lesson.id, exercise: -1, message: `${id} is taught but never practised` });
    }
  }
  return issues;
}
