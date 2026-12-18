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
export const Punct = ['，', '、', '。', '？', '！'] as const;
export type Punct = (typeof Punct)[number];

/** Token is one segment of a sentence: a known word or punctuation. */
export type Token = WordId | Punct;

/** Character lists the recurring story characters who speak in exercises. */
export const Character = {
  Rina: 'rina',
  Wang: 'wang',
  /** Liu is 刘老师, Rina's Chinese teacher in Beijing (HSK 4); 王老师 stays in Jakarta. */
  Liu: 'liu',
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
  /** Client is the visiting Chinese client Dewi looks after at the end of the work line's first floor. */
  Client: 'client',
  /** Recruiter is 周经理, who runs hiring at Dewi's company on the work line's second floor. */
  Recruiter: 'recruiter',
  /** Engineer is Wang Gong, the Chinese engineer at the factory on the work line's third floor. */
  Engineer: 'engineer',
  /** Customer is a car owner who calls with a complaint on the work line's third floor. */
  Customer: 'customer',
  /** Teammate is Budi, Dewi's Indonesian colleague on the work line's third floor. */
  Teammate: 'teammate',
  /** Ayu is Rizky's classmate on the study line, from Medan, heading for an economics degree. */
  Ayu: 'ayu',
  /** Advisor is Ms Zhou, the admissions and international-student teacher of the study line's university. */
  Advisor: 'advisor',
  /** Roommate is Nurlan, Rizky's roommate from Kazakhstan on the study line. */
  Roommate: 'roommate',
  /** Professor is Professor Liu, Rizky's major-class teacher on the study line and later his supervisor. */
  Professor: 'professor',
  /** Landlord is the owner who shows the learner a flat to rent on the life line. */
  Landlord: 'landlord',
  /** Neighbour is the learner's next-door neighbour in their building on the life line. */
  Neighbour: 'neighbour',
  /** Adi is Dewi's university friend, a technician at the company's Sulawesi factory (work line, industrial-park pack). */
  Adi: 'adi',
  /** Foreman is 刘师傅, the Chinese shift foreman at the Sulawesi factory (work line, industrial-park pack). */
  Foreman: 'foreman',
  /** Putu is a Balinese hotel and gift-shop worker who serves Chinese visitors (work line, hotel & retail pack). */
  Putu: 'putu',
  /** Tourist is a visitor from China in Bali (work line, hotel & retail pack). */
  Tourist: 'tourist',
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
  ListenPassage: 'listen_passage',
  ReadPassage: 'read_passage',
  Study: 'study',
  Cloze: 'cloze',
  Insert: 'insert',
  Order: 'order',
  Contrast: 'contrast',
  Collocate: 'collocate',
  Compose: 'compose',
  Essay: 'essay',
  Retell: 'retell',
  Chat: 'chat',
  Spot: 'spot',
  Overhear: 'overhear',
  Culture: 'culture',
  GroupReply: 'group_reply',
} as const;

/** Line is one sentence of a passage; dialogue lines name their speaker, narration has none. */
export type Line = { speaker?: Character; sentence: Sentence };

/**
 * Passage is a dialogue or a short text (HSK 3 up). Every line stays
 * pre-segmented, so the checker sees each word and readers can tap any word
 * for its pinyin and meaning.
 */
export type Passage = { title?: Gloss; lines: readonly Line[] };

/** Question is one multiple-choice question about a passage. */
export type Question = { prompt: Sentence; options: readonly Sentence[]; answer: number };

/**
 * Part numbers a question within a set that shares one passage ("question 2 of 4"),
 * so each question is graded, missed and reviewed on its own.
 */
export type Part = { index: number; of: number };

/** Gap blanks out one word of a cloze text: the token at `index` of line `line` is the answer. */
export type Gap = { line: number; index: number; options: readonly WordId[] };

/**
 * Exercise is a discriminated union over every exercise type. Each variant
 * carries exactly the data its screen needs; answers are part of the data
 * so grading never depends on UI state.
 */
export type Exercise =
  | { kind: typeof ExerciseKind.NewWord; word: WordId; example?: Sentence; collocations?: readonly Sentence[] }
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
  | { kind: typeof ExerciseKind.ListenPassage; passage: Passage; question: Question; part?: Part }
  | { kind: typeof ExerciseKind.ReadPassage; passage: Passage; question: Question; part?: Part }
  | { kind: typeof ExerciseKind.Study; passage: Passage }
  | { kind: typeof ExerciseKind.Cloze; lines: readonly Sentence[]; gaps: readonly Gap[] }
  | {
      kind: typeof ExerciseKind.Insert;
      lines: readonly Sentence[];
      removed: readonly number[];
      extra: readonly Sentence[];
    }
  | { kind: typeof ExerciseKind.Order; items: readonly Sentence[]; hint?: Gloss }
  | { kind: typeof ExerciseKind.Contrast; words: readonly [WordId, WordId]; note: Gloss; sentence: Sentence }
  | { kind: typeof ExerciseKind.Collocate; pairs: readonly (readonly [WordId, WordId])[] }
  | { kind: typeof ExerciseKind.Compose; word: WordId; model: Sentence; minChars: number }
  | {
      kind: typeof ExerciseKind.Essay;
      prompt: Gloss;
      minChars: number;
      targets: readonly WordId[];
      checklist: readonly Gloss[];
      model: readonly Sentence[];
    }
  | { kind: typeof ExerciseKind.Retell; passage: Passage; keywords: readonly WordId[] }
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
  | { kind: typeof ExerciseKind.Culture; card: CultureCard }
  | {
      /** GroupReply shows a work group chat and asks the learner to build a fitting reply from word tiles. */
      kind: typeof ExerciseKind.GroupReply;
      group: Sentence;
      messages: readonly GroupMessage[];
      reply: Sentence;
      distractors: readonly WordId[];
    };

/** GroupMessage is one message in a work group chat, from one of the story characters. */
export type GroupMessage = { from: Character; sentence: Sentence };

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
  /** goal is the can-do line of a unit (HSK and branch lines): what the learner can do once it is finished. */
  goal?: Gloss;
};
