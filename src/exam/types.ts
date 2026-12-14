import type { WordId } from '../content/words';

/**
 * Line is one written or spoken line of a mock exam, stored as space-separated
 * word ids and punctuation (`我 很 喜欢 这 本 书 。`) so pinyin comes from the
 * word list and `npm run check:exams` can level-check every word. In a blank
 * line, `（）` marks the gap of a fill-in item and `_茶` marks a word the
 * learner writes from its pinyin.
 */
export type Line = string;

/**
 * Talk is what one listening item says: either one narrator line, or a
 * dialogue written `男：… | 女：…` so each turn is read in its own voice.
 */
export type Talk = string;

/** ExamLevel lists the HSK levels that have mock exams. */
export type ExamLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** PartKind names every question type of the new HSK levels 1–2 papers. */
export const PartKind = {
  /** Hear a phrase or sentence, pick one of three pictures. */
  ListenPicture: 'listen_picture',
  /** Hear a question, pick one of three written replies. */
  ListenReply: 'listen_reply',
  /** Hear a dialogue, pick its picture from a shared A–F board. */
  ListenMatch: 'listen_match',
  /** Hear a sentence or dialogue and a question, pick one of three written answers. */
  ListenQuestion: 'listen_question',
  /** Read a sentence, pick its picture from a shared A–F board. */
  ReadMatchPicture: 'read_match_picture',
  /** Read a sentence, pick its reply from a shared A–F board. */
  ReadMatchReply: 'read_match_reply',
  /** Fill the gap with a word from a shared A–F board. */
  FillBlank: 'fill_blank',
  /** Read a sentence and a ★ question, pick one of three answers. */
  ReadQuestion: 'read_question',
  /** Complete a character by picking its missing component from a shared A–F board. */
  Component: 'component',
  /** Write the character whose pinyin is shown above the gap. */
  WriteHanzi: 'write_hanzi',
  /** Hear a passage, then answer one or more questions on it. */
  ListenPassage: 'listen_passage',
  /** Read a passage, then answer one or more ★ questions on it. */
  ReadPassage: 'read_passage',
  /** Look at a picture and write a sentence with the given word. */
  WriteSentence: 'write_sentence',
  /** Fill each gap of a passage with one of its sentence options (四级阅读第三部分). */
  Cloze: 'cloze',
  /** Write a short essay of at least the given number of characters (四级写作第二部分、五六级写作). */
  WriteEssay: 'write_essay',
  /** Fill each gap of a passage, every gap with its own four options: words or a sentence (五级、六级阅读第一部分). */
  ClozePick: 'cloze_pick',
  /** Put five lettered paragraphs in their story order (五级阅读第二部分). */
  Order: 'order',
} as const;
export type PartKind = (typeof PartKind)[keyof typeof PartKind];

/** SectionKind names the three sections of an HSK paper. */
export const SectionKind = { Listening: 'listening', Reading: 'reading', Writing: 'writing' } as const;
export type SectionKind = (typeof SectionKind)[keyof typeof SectionKind];

/** Pick is a multiple-choice question (three or four options, per the spec) answered with the right option's index. */
type Pick<Prompt, Option> = { prompt: Prompt; options: readonly Option[]; answer: number };

/** Later is an example the paper prints in the middle of a part, before item `before` (三级 16–20 题、四级 8–14 题). */
type Later<T> = { before: number; example: T };

/** Ask is one question on a passage: its 问/★ line, options and answer. */
export type Ask = { ask: Line; options: readonly Line[]; answer: number };

/** Passage is a heard or read text followed by its questions; a one-question passage is an ordinary item. */
export type Passage<Body> = { body: Body; asks: readonly Ask[] };

/** Prompted is a picture-and-word sentence task with its reference answer (参考答案). */
export type Prompted = { word: WordId; picture: WordId; reference: Line };

/**
 * Gapped is a passage with numbered （） gaps and a shared list of sentence
 * options; `answers[i]` is the option that fills gap i. Every option is used
 * once, except the spec's distractors (六级阅读二：五空六句).
 */
export type Gapped = { body: Line; options: readonly Line[]; answers: readonly number[] };

/**
 * Essay is a writing task: its topic, the least number of characters, and a
 * model answer (参考答案). `pictures` are the panels of a picture story
 * (五级写作一：根据四张图写故事), shown in order above the topic.
 */
export type Essay = { topic: Line; minChars: number; reference: Line; pictures?: readonly WordId[] };

/** Gap is one numbered gap of a ClozePick passage: its four options and the right one. */
export type Gap = { options: readonly Line[]; answer: number };

/** Blanks is a passage with numbered （） gaps, each answered from its own options. */
export type Blanks = { body: Line; gaps: readonly Gap[] };

/**
 * Shuffled is a story cut into lettered paragraphs (A–E) printed out of order;
 * `order[i]` is the paragraph that comes i-th, and each position is one question.
 */
export type Shuffled = { paragraphs: readonly Line[]; order: readonly number[] };

/** Matched is one question answered with the index of an option on its group's board. */
type Matched<Prompt> = { prompt: Prompt; answer: number };

/**
 * Board is a set of A–F (or A–E) options shared by several questions; the
 * example, when present, uses one option, and every other option is the
 * answer to exactly one question, as on the official paper.
 */
export type Board<Option, Prompt> = {
  options: readonly Option[];
  example?: Matched<Prompt>;
  items: readonly Matched<Prompt>[];
};

/** Heard is a listening prompt; `question` is read after the talk as 问：… */
export type Heard = { talk: Talk; question?: Line };

/** Read is a reading prompt with its ★ question or statement stem. */
export type Read = { text: Line; star: Line };

/** Piece asks for the missing component of one character of a word. */
export type Piece = {
  word: WordId;
  /** Pinyin of each character, printed above the boxes. */
  syllables: readonly string[];
  /** Index of the incomplete character within the word. */
  char: number;
  /** The component that is shown. */
  given: string;
  /** Which side of the character the shown component sits on. */
  side: 'left' | 'right';
};

/**
 * Part is one numbered part of a section. Each variant carries exactly the
 * data its question type needs. `example` is the unnumbered 示例 the paper
 * prints first; the spec says which parts have one.
 */
export type Part =
  | { kind: typeof PartKind.ListenPicture; example?: Pick<Heard, WordId>; items: readonly Pick<Heard, WordId>[] }
  | { kind: typeof PartKind.ListenReply; example?: Pick<Heard, Line>; items: readonly Pick<Heard, Line>[] }
  | { kind: typeof PartKind.ListenMatch; boards: readonly Board<WordId, Heard>[] }
  | {
      kind: typeof PartKind.ListenQuestion;
      example?: Pick<Heard, Line>;
      later?: Later<Pick<Heard, Line>>;
      items: readonly Pick<Heard, Line>[];
    }
  | { kind: typeof PartKind.ReadMatchPicture; boards: readonly Board<WordId, Line>[] }
  | { kind: typeof PartKind.ReadMatchReply; boards: readonly Board<Line, Line>[] }
  | { kind: typeof PartKind.FillBlank; boards: readonly Board<WordId, Line>[] }
  | { kind: typeof PartKind.ReadQuestion; example?: Pick<Read, Line>; items: readonly Pick<Read, Line>[] }
  | { kind: typeof PartKind.Component; boards: readonly Board<string, Piece>[] }
  | { kind: typeof PartKind.WriteHanzi; example?: Line; items: readonly Line[] }
  | {
      kind: typeof PartKind.ListenPassage;
      example?: Passage<Talk>;
      later?: Later<Passage<Talk>>;
      items: readonly Passage<Talk>[];
    }
  | { kind: typeof PartKind.ReadPassage; example?: Passage<Line>; items: readonly Passage<Line>[] }
  | { kind: typeof PartKind.WriteSentence; example?: Prompted; items: readonly Prompted[] }
  | { kind: typeof PartKind.Cloze; items: readonly Gapped[] }
  | { kind: typeof PartKind.WriteEssay; items: readonly Essay[] }
  | { kind: typeof PartKind.ClozePick; items: readonly Blanks[] }
  | { kind: typeof PartKind.Order; items: readonly Shuffled[] };

/** Section is one timed section of a paper. */
export type Section = { kind: SectionKind; parts: readonly Part[] };

/** ExamPaper is one complete mock paper. */
export type ExamPaper = {
  id: string;
  level: ExamLevel;
  /** Set number shown to learners, e.g. 1 for 第一套. */
  set: number;
  sections: readonly Section[];
};
