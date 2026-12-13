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

/** PUNCT lists the punctuation a mock-exam line may contain. */
export const PUNCT = ['，', '。', '？', '！', '：'] as const;

/** Glyph is one displayed unit of a line: a word with pinyin, punctuation, or a gap. */
export type Glyph =
  | { kind: 'word'; hanzi: string; pinyin: string }
  | { kind: 'punct'; text: string }
  | { kind: 'gap'; pinyin?: string };

const isWord = (token: string): token is WordId => token in WORDS;

/** tokensOf splits a stored line into its tokens. */
export const tokensOf = (line: Line): string[] => line.split(' ').filter((t) => t.length > 0);

/** wordOfToken strips the write mark so the token names its word. */
export const wordOfToken = (token: string): string => (token.startsWith(WRITE_MARK) ? token.slice(1) : token);

/** glyphsOf turns a line into display units; pinyin comes from the word list. */
export function glyphsOf(line: Line, showWrittenPinyin = true): Glyph[] {
  return tokensOf(line).map((token): Glyph => {
    if (token === BLANK) return { kind: 'gap' };
    if ((PUNCT as readonly string[]).includes(token)) return { kind: 'punct', text: token };
    const id = wordOfToken(token);
    if (!isWord(id)) return { kind: 'punct', text: id };
    const word = getWord(id);
    if (token.startsWith(WRITE_MARK)) return { kind: 'gap', pinyin: showWrittenPinyin ? word.pinyin : undefined };
    return { kind: 'word', hanzi: word.hanzi, pinyin: word.pinyin };
  });
}

/** textOf joins a line into plain Chinese, as it is read aloud. */
export const textOf = (line: Line): string =>
  tokensOf(line)
    .map((t) => {
      const id = wordOfToken(t);
      return isWord(id) ? getWord(id).hanzi : t === BLANK ? '' : t;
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

/** Expected is how a question is graded. */
export type Expected = { kind: 'choice'; index: number } | { kind: 'text'; text: string };

/** Question is one numbered question (or an unnumbered example) located in its paper. */
export type Question = {
  /** Paper-wide number from 1, or 0 for an example. */
  no: number;
  section: number;
  part: number;
  /** Index into the part's items or into the board's items. */
  item: number;
  board?: number;
  expected: Expected;
};

/** partQuestions lists a part's example (no 0) and questions in paper order, numbering from `first`. */
export function partQuestions(part: Part, section: number, index: number, first: number): Question[] {
  const at = { section, part: index };
  if ('boards' in part) {
    let no = first;
    return part.boards.flatMap((board, b) => [
      ...(board.example ? [{ ...at, no: 0, item: -1, board: b, expected: choice(board.example.answer) }] : []),
      ...board.items.map((it, i) => ({ ...at, no: no++, item: i, board: b, expected: choice(it.answer) })),
    ]);
  }
  if (part.kind === PartKind.WriteHanzi)
    return [
      { ...at, no: 0, item: -1, expected: { kind: 'text', text: writtenAnswer(part.example) } },
      ...part.items.map((line, i) => ({ ...at, no: first + i, item: i, expected: { kind: 'text', text: writtenAnswer(line) } as const })),
    ];
  return [
    { ...at, no: 0, item: -1, expected: choice(part.example.answer) },
    ...part.items.map((it, i) => ({ ...at, no: first + i, item: i, expected: choice(it.answer) })),
  ];
}

const choice = (index: number): Expected => ({ kind: 'choice', index });

/** partSize counts a part's numbered questions. */
export const partSize = (part: Part): number =>
  'boards' in part ? part.boards.reduce((n, b) => n + b.items.length, 0) : part.items.length;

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

/** isCorrect grades one response; written answers ignore surrounding spaces. */
export function isCorrect(expected: Expected, response: Response | undefined): boolean {
  if (response === undefined) return false;
  return expected.kind === 'choice' ? response === expected.index : String(response).trim() === expected.text;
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

/** heardOf finds the listening prompt of a question, or null for a reading or writing part. */
export function heardOf(part: Part, q: Question): Heard | null {
  switch (part.kind) {
    case PartKind.ListenMatch:
      return boardItem(part.boards, q).prompt;
    case PartKind.ListenPicture:
    case PartKind.ListenReply:
    case PartKind.ListenQuestion:
      return (q.item < 0 ? part.example : part.items[q.item]).prompt;
    default:
      return null;
  }
}

