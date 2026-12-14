import {
  ExerciseKind as K,
  Punct,
  type Exercise,
  type Passage,
  type Question,
  type Sentence,
  type Token,
  type Unit,
} from './types';
import { STROKES } from './strokes';
import { getWord, type WordId } from './words';

/** ContentIssue describes one problem found in a unit, located by lesson and exercise. */
export type ContentIssue = { lesson: string; exercise: number; message: string };

const isPunct = (t: Token): t is Punct => (Punct as readonly string[]).includes(t);

const sentenceWords = (s: Sentence): WordId[] => s.tokens.filter((t): t is WordId => !isPunct(t));
const passageWords = (p: Passage): WordId[] => p.lines.flatMap((l) => sentenceWords(l.sentence));
const questionWords = (q: Question): WordId[] => [q.prompt, ...q.options].flatMap(sentenceWords);

/** wordsUsed lists every vocabulary item an exercise shows to the learner. */
export function wordsUsed(ex: Exercise): WordId[] {
  switch (ex.kind) {
    case K.NewWord:
      return [ex.word, ...[ex.example, ...(ex.collocations ?? [])].flatMap((s) => (s ? sentenceWords(s) : []))];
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
    case K.ListenPassage:
    case K.ReadPassage:
      return [...passageWords(ex.passage), ...questionWords(ex.question)];
    case K.Study:
      return passageWords(ex.passage);
    case K.Cloze:
      return [...ex.lines.flatMap(sentenceWords), ...ex.gaps.flatMap((g) => g.options)];
    case K.Insert:
      return [...ex.lines, ...ex.extra].flatMap(sentenceWords);
    case K.Order:
      return ex.items.flatMap(sentenceWords);
    case K.Contrast:
      return [...ex.words, ...sentenceWords(ex.sentence)];
    case K.Collocate:
      return ex.pairs.flat();
    case K.Compose:
      return [ex.word, ...sentenceWords(ex.model)];
    case K.Essay:
      return [...ex.targets, ...ex.model.flatMap(sentenceWords)];
    case K.Retell:
      return [...passageWords(ex.passage), ...ex.keywords];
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
    case K.GroupReply:
      return [ex.group, ...ex.messages.map((m) => m.sentence), ex.reply].flatMap(sentenceWords).concat(ex.distractors);
  }
}

/** textLength counts the hanzi a learner reads, so passages and models can be held to a length. */
export const textLength = (sentences: readonly Sentence[]): number =>
  sentences.flatMap(sentenceWords).reduce((n, id) => n + getWord(id).hanzi.length, 0);

function questionIssues(q: Question): string[] {
  const issues: string[] = [];
  if (q.answer < 0 || q.answer >= q.options.length) issues.push('answer index out of range');
  const texts = q.options.map((o) => o.tokens.join(''));
  if (new Set(texts).size !== texts.length) issues.push('duplicate question options');
  return issues;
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
      if (ex.kind === K.Listen && new Set(sounds).size !== sounds.length)
        issues.push('listening options sound the same');
      const glosses = ex.options.map((o) => getWord(o).gloss.en);
      if (ex.kind === K.ChooseMeaning && new Set(glosses).size !== glosses.length)
        issues.push('options share an English gloss');
      return issues;
    }
    case K.Tone: {
      const hits = ex.options.filter((o) => o === getWord(ex.word).pinyin).length;
      return hits === 1 ? [] : [`tone options must contain ${getWord(ex.word).pinyin} exactly once`];
    }
    case K.Build:
    case K.GroupReply: {
      const used = new Set<Token>((ex.kind === K.Build ? ex.sentence : ex.reply).tokens);
      return ex.distractors.filter((d) => used.has(d)).map((d) => `distractor ${d} also appears in the sentence`);
    }
    case K.Match: {
      if (ex.words.length < 3 || ex.words.length > 5) return ['match needs 3–5 words'];
      if (new Set(ex.words.map((w) => getWord(w).gloss.en)).size !== ex.words.length)
        return ['match words share an English gloss'];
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
    case K.ListenPassage:
    case K.ReadPassage:
      return [...(ex.passage.lines.length === 0 ? ['empty passage'] : []), ...questionIssues(ex.question)];
    case K.Study:
      return ex.passage.lines.length < 3 ? ['a study text needs at least 3 lines'] : [];
    case K.Cloze: {
      const issues: string[] = [];
      for (const g of ex.gaps) {
        const answer = ex.lines[g.line]?.tokens[g.index];
        if (!answer || isPunct(answer)) issues.push(`gap ${g.line}:${g.index} does not point at a word`);
        else if (!g.options.includes(answer)) issues.push(`gap options do not include the answer ${answer}`);
        if (new Set(g.options).size !== g.options.length) issues.push('duplicate gap options');
      }
      return issues;
    }
    case K.Insert: {
      if (ex.removed.length < 2) return ['insert needs at least 2 removed lines'];
      return ex.removed.every((i) => i >= 0 && i < ex.lines.length) ? [] : ['removed line out of range'];
    }
    case K.Order:
      return ex.items.length >= 3 && ex.items.length <= 6 ? [] : ['order needs 3–6 items'];
    case K.Contrast: {
      const hits = ex.words.filter((w) => ex.sentence.tokens.includes(w)).length;
      return hits === 1 ? [] : ['the contrast sentence must contain exactly one of the two words'];
    }
    case K.Collocate: {
      const all = ex.pairs.flat();
      if (ex.pairs.length < 3 || ex.pairs.length > 5) return ['collocate needs 3–5 pairs'];
      return new Set(all).size === all.length ? [] : ['a word appears in two collocation pairs'];
    }
    case K.Compose:
      return ex.model.tokens.includes(ex.word) ? [] : [`the model sentence does not use ${ex.word}`];
    case K.Essay: {
      const issues: string[] = [];
      if (textLength(ex.model) < ex.minChars) issues.push(`model essay is shorter than ${ex.minChars} characters`);
      for (const w of ex.targets)
        if (!ex.model.some((s) => s.tokens.includes(w))) issues.push(`model essay does not use ${w}`);
      return issues;
    }
    case K.Retell:
      return ex.keywords
        .filter((w) => !passageWords(ex.passage).includes(w))
        .map((w) => `keyword ${w} is not in the passage`);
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
      if (!practised.has(id))
        issues.push({ lesson: lesson.id, exercise: -1, message: `${id} is taught but never practised` });
    }
  }
  return issues;
}
