import { getWord, WORDS, type WordId } from '../content/words';
import { PartKind, type Board, type ExamPaper, type Heard, type Line, type Part, type Section, type Talk } from './types';

/** Voice is who reads a spoken line; dialogue turns marked 男/女 get a male or female voice. */
export const Voice = { Man: 'man', Woman: 'woman' } as const;
export type Voice = (typeof Voice)[keyof typeof Voice];

/** Turn is one spoken turn of a talk. */
export type Turn = { voice: Voice; line: Line; marked: boolean };

/** BLANK marks the gap of a fill-in item; WRITE_MARK prefixes a word the learner writes. */
export const BLANK = '（）';
export const WRITE_MARK = '_';

/** PUNCT lists the punctuation a mock-exam line may contain; A：/B： name the speakers of a written dialogue. */
export const PUNCT = ['，', '。', '？', '！', '：', '、', '；', '“', '”', '《', '》', '……', '——', 'A：', 'B：'] as const;

/** TURN separates the turns of a written dialogue (A：… | B：…), printed on separate lines. */
export const TURN = '|';

/** Glyph is one displayed unit of a line: a word with pinyin, punctuation, or a gap. */
export type Glyph =
  | { kind: 'word'; hanzi: string; pinyin: string }
  | { kind: 'punct'; text: string }
  | { kind: 'gap'; pinyin?: string }
  | { kind: 'break' };

const isWord = (token: string): token is WordId => token in WORDS;

/** tokensOf splits a stored line into its tokens. */
export const tokensOf = (line: Line): string[] => line.split(' ').filter((t) => t.length > 0);

/** wordOfToken strips the write mark so the token names its word. */
export const wordOfToken = (token: string): string => (token.startsWith(WRITE_MARK) ? token.slice(1) : token);

/**
 * glyphsOf turns a line into display units. Pinyin comes from the word list and is then printed
 * the way the official paper prints it: 不 and 一 with their changed tones (bú tài, yì běn,
 * yí ge) and the first word of each sentence capitalised (Wǒ hěn xǐhuan…).
 */
export function glyphsOf(line: Line, showWrittenPinyin = true): Glyph[] {
  const tokens = tokensOf(line);
  const ids = tokens.map(wordOfToken);
  const isSentence = tokens.some((t) => SENTENCE_END.includes(t));
  let opens = isSentence;
  return tokens.map((token, i): Glyph => {
    if (token === BLANK) {
      opens = false;
      return { kind: 'gap' };
    }
    if (token === TURN) {
      opens = isSentence;
      return { kind: 'break' };
    }
    if ((PUNCT as readonly string[]).includes(token)) {
      if (SENTENCE_END.includes(token)) opens = true;
      return { kind: 'punct', text: token };
    }
    const id = ids[i];
    if (!isWord(id)) return { kind: 'punct', text: id };
    const word = getWord(id);
    const pinyin = capitalised(spokenPinyin(id, word.pinyin, ids[i - 1], ids[i + 1]), opens);
    opens = false;
    if (token.startsWith(WRITE_MARK)) return { kind: 'gap', pinyin: showWrittenPinyin ? pinyin : undefined };
    return { kind: 'word', hanzi: word.hanzi, pinyin };
  });
}

/** YI_KEEPS lists the words that keep 一 as yī when they come before it: ordinals, weekdays and numbers (第一, 星期一, 十一). */
const YI_KEEPS = new Set(['第', '星期', '十', '二', '三', '四', '五', '六', '七', '八', '九', '零']);

/** YI_COUNTS lists the words after which 一 is a number in a time or date (一点 one o'clock, 一号, 一月) and keeps yī. */
const YI_COUNTS = new Set(['点', '号', '月', '日']);

/** MARKED maps each tone-marked vowel to its tone. */
const MARKED: Record<string, number> = Object.fromEntries(
  ['āēīōūǖ', 'áéíóúǘ', 'ǎěǐǒǔǚ', 'àèìòùǜ'].flatMap((vowels, t) => [...vowels].map((v) => [v, t + 1])),
);

/** firstTone is the tone of a word's first syllable, 0 when it is unmarked (neutral). */
const firstTone = (pinyin: string): number => MARKED[[...pinyin.toLowerCase()].find((c) => c in MARKED) ?? ''] ?? 0;

/**
 * spokenPinyin applies the tone changes of 不 and 一 that printed pinyin shows: 不 is bú before
 * a fourth tone; 一 is yí before a fourth tone and yì before the others, unless it is a number
 * read on its own (第一, 星期一, 十一, 一点 as a time) or nothing follows it.
 */
function spokenPinyin(id: WordId, pinyin: string, prev?: string, next?: string): string {
  const tone = next && isWord(next) ? firstTone(getWord(next).pinyin) : 0;
  if (id === '不') return tone === 4 ? 'bú' : pinyin;
  if (id !== '一' || tone === 0 || (prev && YI_KEEPS.has(prev)) || YI_COUNTS.has(next ?? '')) return pinyin;
  return tone === 4 ? 'yí' : 'yì';
}

/** capitalised upper-cases the first letter when the word opens a sentence. */
const capitalised = (pinyin: string, opens: boolean): string => (opens ? pinyin.charAt(0).toUpperCase() + pinyin.slice(1) : pinyin);

/** textOf joins a line into plain Chinese, as it is read aloud. */
export const textOf = (line: Line): string =>
  tokensOf(line)
    .map((t) => {
      const id = wordOfToken(t);
      return isWord(id) ? getWord(id).hanzi : t === BLANK || t === TURN ? '' : t;
    })
    .join('');

/** turnsOf splits a talk into turns; unmarked narration is read by the woman's voice. */
export function turnsOf(talk: Talk): Turn[] {
  return talk.split('|').map((raw) => {
    const part = raw.trim();
    if (part.startsWith('男：')) return { voice: Voice.Man, line: part.slice(2).trim(), marked: true };
    if (part.startsWith('女：')) return { voice: Voice.Woman, line: part.slice(2).trim(), marked: true };
    return { voice: Voice.Woman, line: part, marked: false };
  });
}

/** writtenAnswer is the hanzi a write-hanzi line expects. */
export function writtenAnswer(line: Line): string {
  const token = tokensOf(line).find((t) => t.startsWith(WRITE_MARK)) ?? '';
  const id = wordOfToken(token);
  return isWord(id) ? getWord(id).hanzi : '';
}

/** Expected is how a question is graded. A written sentence is checked loosely, see isCorrect. */
export type Expected =
  | { kind: 'choice'; index: number }
  | { kind: 'text'; text: string }
  | { kind: 'sentence'; word: string; reference: string }
  | { kind: 'essay'; minChars: number; reference: string };

/** EXAMPLE and LATER_EXAMPLE are the item indexes of a part's first and mid-part 示例. */
export const EXAMPLE = -1;
export const LATER_EXAMPLE = -2;

/** Question is one numbered question (or an unnumbered example) located in its paper. */
export type Question = {
  /** Paper-wide number from 1, or 0 for an example. */
  no: number;
  section: number;
  part: number;
  /** Index into the part's items or the board's items; EXAMPLE or LATER_EXAMPLE for examples. */
  item: number;
  board?: number;
  /** Index of the question within a passage. */
  sub?: number;
  expected: Expected;
};

const choice = (index: number): Expected => ({ kind: 'choice', index });

/** Slot is one example or item of a part that is not built on boards. */
type Slot<T> = { item: number; value: T };

/** slotsOf orders a part's items with its examples where the paper prints them. */
function slotsOf<T>(part: { example?: T; later?: { before: number; example: T }; items: readonly T[] }): Slot<T>[] {
  const items = part.items.map((value, item) => ({ item, value }));
  const later = part.later ? [{ item: LATER_EXAMPLE, value: part.later.example }] : [];
  const at = part.later?.before ?? items.length;
  return [...(part.example ? [{ item: EXAMPLE, value: part.example }] : []), ...items.slice(0, at), ...later, ...items.slice(at)];
}

/** partQuestions lists a part's examples (no 0) and questions in paper order, numbering from `first`. */
export function partQuestions(part: Part, section: number, index: number, first: number): Question[] {
  let next = first;
  const make = (item: number, expected: Expected, extra: { board?: number; sub?: number } = {}): Question => ({
    section,
    part: index,
    item,
    ...extra,
    expected,
    no: item < 0 ? 0 : next++,
  });
  switch (part.kind) {
    case PartKind.ListenMatch:
    case PartKind.ReadMatchPicture:
    case PartKind.ReadMatchReply:
    case PartKind.FillBlank:
    case PartKind.Component: {
      const boards: readonly Board<unknown, unknown>[] = part.boards;
      return boards.flatMap((board, b) => [
        ...(board.example ? [make(EXAMPLE, choice(board.example.answer), { board: b })] : []),
        ...board.items.map((it, i) => make(i, choice(it.answer), { board: b })),
      ]);
    }
    case PartKind.WriteHanzi:
      return slotsOf(part).map((s) => make(s.item, { kind: 'text', text: writtenAnswer(s.value) }));
    case PartKind.WriteSentence:
      return slotsOf(part).map((s) =>
        make(s.item, { kind: 'sentence', word: getWord(s.value.word).hanzi, reference: textOf(s.value.reference) }),
      );
    case PartKind.Cloze:
      return part.items.flatMap((text, item) => text.answers.map((a, sub) => make(item, choice(a), { sub })));
    case PartKind.ClozePick:
      return part.items.flatMap((text, item) => text.gaps.map((g, sub) => make(item, choice(g.answer), { sub })));
    case PartKind.Order:
      return part.items.flatMap((story, item) => story.order.map((a, sub) => make(item, choice(a), { sub })));
    case PartKind.WriteEssay:
      return part.items.map((e, i) => make(i, { kind: 'essay', minChars: e.minChars, reference: textOf(e.reference) }));
    case PartKind.ListenPassage:
    case PartKind.ReadPassage: {
      const slots: Slot<{ asks: readonly { answer: number }[] }>[] = slotsOf<{ asks: readonly { answer: number }[] }>(part);
      return slots.flatMap((s) => s.value.asks.map((a, sub) => make(s.item, choice(a.answer), { sub })));
    }
    default: {
      const slots: Slot<{ answer: number }>[] = slotsOf<{ answer: number }>(part);
      return slots.map((s) => make(s.item, choice(s.value.answer)));
    }
  }
}

/** partSize counts a part's numbered questions. */
export const partSize = (part: Part): number => partQuestions(part, 0, 0, 1).filter((q) => q.no > 0).length;

/** paperQuestions lists every question and example of a paper in order. */
export function paperQuestions(paper: ExamPaper): Question[] {
  let next = 1;
  return paper.sections.flatMap((section, s) =>
    section.parts.flatMap((part, p) => {
      const qs = partQuestions(part, s, p, next);
      next += partSize(part);
      return qs;
    }),
  );
}

/** sectionRange gives the first and last question numbers of a section. */
export function sectionRange(paper: ExamPaper, section: number): [number, number] {
  const nos = paperQuestions(paper)
    .filter((q) => q.section === section && q.no > 0)
    .map((q) => q.no);
  return [Math.min(...nos), Math.max(...nos)];
}

/** Response is what the learner gave: an option index or written text. */
export type Response = number | string;

/** hanziCount counts the Chinese characters of a written answer, as an essay's length is counted (punctuation excluded). */
export const hanziCount = (text: string): number => [...text].filter((c) => /[\u3400-\u9fff]/.test(c)).length;

/** SENTENCE_END lists the marks a sentence ends with: a written answer must end with one, and the printed pinyin capitalises the word after one. */
const SENTENCE_END: readonly string[] = ['。', '？', '！'];

/**
 * isCorrect grades one response; written answers ignore surrounding spaces.
 * A written sentence cannot be marked exactly without a teacher, so it counts
 * when it uses the given word, is in Chinese characters, is at least the word
 * plus four characters long and ends with 。？or！. An essay counts when it
 * reaches its least number of Chinese characters. The report says so.
 */
export function isCorrect(expected: Expected, response: Response | undefined): boolean {
  if (response === undefined) return false;
  const text = String(response).trim();
  switch (expected.kind) {
    case 'choice':
      return response === expected.index;
    case 'text':
      return text === expected.text;
    case 'essay':
      return hanziCount(text) >= expected.minChars;
    case 'sentence': {
      const body = text.slice(0, -1);
      return (
        text.includes(expected.word) &&
        SENTENCE_END.includes(text.slice(-1)) &&
        body.length >= expected.word.length + 4 &&
        /^[\u3400-\u9fff，、：“”]+$/.test(body)
      );
    }
  }
}

/** SectionScore sums one section's results. */
export type SectionScore = { section: Section; correct: number; total: number };

/** scorePaper grades every numbered question and sums the results per section. */
export function scorePaper(paper: ExamPaper, responses: Readonly<Record<number, Response>>): SectionScore[] {
  const questions = paperQuestions(paper).filter((q) => q.no > 0);
  return paper.sections.map((section, s) => {
    const mine = questions.filter((q) => q.section === s);
    return { section, correct: mine.filter((q) => isCorrect(q.expected, responses[q.no])).length, total: mine.length };
  });
}

/** LETTERS labels options on boards and three-way picks. */
export const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

/** boardItem finds the example or question a board question points at. */
export function boardItem<O, P>(boards: readonly Board<O, P>[], q: Question): { prompt: P; answer: number } {
  const board = boards[q.board ?? 0];
  const it = q.item < 0 ? board.example : board.items[q.item];
  if (!it) throw new Error(`no board item ${q.board}/${q.item}`);
  return it;
}

/** itemOf finds the item (or example) a question of a non-board part points at. */
export function itemOf<T>(part: { example?: T; later?: { example: T }; items: readonly T[] }, q: Question): T {
  const it = q.item === EXAMPLE ? part.example : q.item === LATER_EXAMPLE ? part.later?.example : part.items[q.item];
  if (it === undefined) throw new Error(`no item ${q.item}`);
  return it;
}

/** heardOf finds the listening prompt of a question, or null for a reading or writing part. */
export function heardOf(part: Part, q: Question): Heard | null {
  switch (part.kind) {
    case PartKind.ListenMatch:
      return boardItem(part.boards, q).prompt;
    case PartKind.ListenPicture:
    case PartKind.ListenReply:
    case PartKind.ListenQuestion:
      return itemOf<{ prompt: Heard }>(part, q).prompt;
    case PartKind.ListenPassage:
      return { talk: itemOf(part, q).body };
    default:
      return null;
  }
}
