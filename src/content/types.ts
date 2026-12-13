import type { WordId } from './words';

/** Locale lists the interface languages shipped in phase 1. */
export const Locale = { En: 'en', Id: 'id' } as const;
export type Locale = (typeof Locale)[keyof typeof Locale];

/** Gloss holds one piece of learner-facing text in every interface language. */
export type Gloss = Record<Locale, string>;

/** HskLevel is a band of the HSK 3.0 nine-level syllabus. */
export type HskLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

/**
 * WordEntry is one vocabulary item, tagged with its HSK 3.0 level so the
 * content checker can flag anything above the level a lesson targets.
 * Proper nouns (names, countries) are exempt from the level check.
 */
export type WordEntry = {
  hanzi: string;
  pinyin: string;
  gloss: Gloss;
  level: HskLevel;
  proper?: true;
};

/** Punct lists the punctuation tokens allowed inside a sentence. */
export const Punct = ['，', '。', '？', '！'] as const;
export type Punct = (typeof Punct)[number];

/** Token is one segment of a sentence: a known word or punctuation. */
export type Token = WordId | Punct;

/** Character lists the recurring story characters who speak in exercises. */
export const Character = { Rina: 'rina', Wang: 'wang', Li: 'li' } as const;
export type Character = (typeof Character)[keyof typeof Character];

/**
 * Sentence is stored pre-segmented so pinyin can be derived from the word
 * list and every token can be checked against the syllabus.
 */
export type Sentence = {
  tokens: readonly Token[];
  gloss: Gloss;
};

/** ExerciseKind names every interactive exercise type. */
export const ExerciseKind = {
  NewWord: 'new_word',
  Grammar: 'grammar',
  ChooseMeaning: 'choose_meaning',
  ChooseHanzi: 'choose_hanzi',
  Listen: 'listen',
  Tone: 'tone',
  Build: 'build',
  Match: 'match',
  Respond: 'respond',
  Write: 'write',
  Speak: 'speak',
} as const;

/**
 * Exercise is a discriminated union over every exercise type. Each variant
 * carries exactly the data its screen needs; answers are part of the data
 * so grading never depends on UI state.
 */
export type Exercise =
  | { kind: typeof ExerciseKind.NewWord; word: WordId; example?: Sentence }
  | { kind: typeof ExerciseKind.Grammar; card: GrammarCard }
  | { kind: typeof ExerciseKind.ChooseMeaning; word: WordId; options: readonly WordId[] }
  | { kind: typeof ExerciseKind.ChooseHanzi; word: WordId; options: readonly WordId[] }
  | { kind: typeof ExerciseKind.Listen; word: WordId; options: readonly WordId[] }
  | { kind: typeof ExerciseKind.Tone; word: WordId; options: readonly string[] }
  | { kind: typeof ExerciseKind.Build; sentence: Sentence; distractors: readonly WordId[] }
  | { kind: typeof ExerciseKind.Match; words: readonly WordId[] }
  | { kind: typeof ExerciseKind.Write; word: WordId; char: string }
  | { kind: typeof ExerciseKind.Speak; sentence: Sentence }
  | {
      kind: typeof ExerciseKind.Respond;
      speaker: Character;
      prompt: Sentence;
      options: readonly Sentence[];
      answer: number;
    };

/** GrammarCard explains one grammar point with a rule and example sentences. */
export type GrammarCard = {
  title: Gloss;
  pattern: string;
  rule: Gloss;
  examples: readonly Sentence[];
};

/** Lesson is one 3–5 minute session on the learning path. */
export type Lesson = {
  id: string;
  title: Gloss;
  /** Words first taught in this lesson; the checker enforces teach-before-use. */
  teaches: readonly WordId[];
  exercises: readonly Exercise[];
};

/** Unit groups lessons around one real-life scene. */
export type Unit = {
  id: string;
  level: HskLevel;
  title: Gloss;
  scene: Gloss;
  /** Large decorative hanzi shown on the unit banner. */
  emblem: string;
  lessons: readonly Lesson[];
};
