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
  /**
   * scene marks a word the 2025 syllabus does not list but a real-life scene cannot do without
   * (清真 halal, 助理 assistant). Only the life and work lines may teach scene words, at most
   * SCENE_WORDS_PER_UNIT per unit; they never count toward HSK progress. level is the level of the unit that teaches it.
   */
  scene?: true;
};

/** SCENE_WORDS_PER_UNIT caps how many scene words one life or work unit may teach (Hui, 2026-12-13). */
export const SCENE_WORDS_PER_UNIT = 6;

/** Punct lists the punctuation tokens allowed inside a sentence. */
export const Punct = ['，', '。', '？', '！'] as const;
export type Punct = (typeof Punct)[number];

/** Token is one segment of a sentence: a known word or punctuation. */
export type Token = WordId | Punct;

/** Character lists the recurring story characters who speak in exercises. */
export const Character = {
  Rina: 'rina',
  Wang: 'wang',
  Li: 'li',
  /** Waiter is the restaurant server of the life line's eating scenes. */
  Waiter: 'waiter',
  /** Manager is Dewi's Chinese manager on the work line. */
  Manager: 'manager',
  /** Colleague is Dewi's Chinese colleague on the work line. */
  Colleague: 'colleague',
  /** Staff is a front-line worker on the life line: station staff, a hotel receptionist, a pharmacist, a cashier. */
  Staff: 'staff',
  /** Friend is a Chinese friend the learner makes on the life line. */
  Friend: 'friend',
} as const;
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
  Chat: 'chat',
  Spot: 'spot',
  Overhear: 'overhear',
  Culture: 'culture',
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
    }
  | {
      /** Chat is one turn of a role-play: earlier lines stay on screen, and a wrong reply shows how the other person reacts. */
      kind: typeof ExerciseKind.Chat;
      speaker: Character;
      history: readonly ChatLine[];
      prompt: Sentence;
      options: readonly ChatOption[];
      answer: number;
    }
  | {
      /** Spot asks the learner to find the answer on a piece of real-life material such as a menu or a sign. */
      kind: typeof ExerciseKind.Spot;
      material: Material;
      question: Sentence;
      answer: number;
    }
  | {
      /** Overhear plays a voice message or announcement without its text and asks what it said, in the learner's language. */
      kind: typeof ExerciseKind.Overhear;
      setting: OverhearSetting;
      speaker: Character;
      audio: Sentence;
      question: Gloss;
      options: readonly Gloss[];
      answer: number;
    }
  | { kind: typeof ExerciseKind.Culture; card: CultureCard };

/** ChatLine is one earlier line of a role-play; mine marks the learner's own lines. */
export type ChatLine = { mine: boolean; sentence: Sentence };

/** ChatOption is a reply the learner may pick; reaction is what the other person says back when it is the wrong one. */
export type ChatOption = { reply: Sentence; reaction?: Sentence };

/** OverhearSetting is where a listening clip comes from, which decides how it is drawn. */
export const OverhearSetting = { VoiceMessage: 'voice_message', Announcement: 'announcement' } as const;
export type OverhearSetting = (typeof OverhearSetting)[keyof typeof OverhearSetting];

/** MaterialRow is one line of a menu or sign: the words, plus a price or tag drawn beside them. */
export type MaterialRow = { words: Sentence; side?: string; tag?: MaterialTag };

/** MaterialTag is a badge drawn on a material row. */
export const MaterialTag = { Halal: 'halal', Pork: 'pork' } as const;
export type MaterialTag = (typeof MaterialTag)[keyof typeof MaterialTag];

/** MaterialKind decides how a piece of material is drawn. */
export const MaterialKind = {
  Menu: 'menu',
  /** Directory is a dark wayfinding sign: a building directory or a metro station sign. */
  Directory: 'directory',
  /** Notice is a printed paper notice or label, such as a hotel info card or a medicine box. */
  Notice: 'notice',
  /** Screen is a phone screen, such as a chat profile or a payment page. */
  Screen: 'screen',
} as const;
export type MaterialKind = (typeof MaterialKind)[keyof typeof MaterialKind];

/** Material is a drawn piece of real-life text, made up for the course (never copied from a real business). */
export type Material = { kind: MaterialKind; title: Sentence; rows: readonly MaterialRow[] };

/** CultureCard is a short note on how things are done, shown once in a lesson. */
export type CultureCard = { title: Gloss; body: Gloss; example?: Sentence };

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
  /** goal is the can-do line of a life or work unit: what the learner can do once it is finished. */
  goal?: Gloss;
};
