import { ALL_UNITS } from './lines';
import { sentencePinyin, sentenceText } from './sentence';
import { ExerciseKind as K, type Exercise, type Gloss, type HskLevel, type Lesson, type Sentence } from './types';
import { getWord, type WordId } from './words';

/** Answer is the correct answer of an exercise in a form the UI can show and read aloud. */
export type Answer = { hanzi: string; pinyin: string; meaning: Gloss };

/** SessionItem is one exercise in a practice session, tagged with a stable key for the mistake book. */
export type SessionItem = { key: string; exercise: Exercise };

/** exerciseKey identifies an exercise by its lesson and position; it stays stable while content is unchanged. */
export const exerciseKey = (lessonId: string, index: number): string => `${lessonId}#${index}`;

/** lessonItems turns a lesson into session items. */
export const lessonItems = (lesson: Lesson): SessionItem[] =>
  lesson.exercises.map((exercise, i) => ({ key: exerciseKey(lesson.id, i), exercise }));

const UNIT_LEVEL_OF_LESSON = new Map(ALL_UNITS.flatMap((u) => u.lessons.map((l) => [l.id, u.level] as const)));

/** levelOfItem is the HSK level of the unit an exercise key comes from, HSK or life/work/study line alike; 1 when unknown. */
export const levelOfItem = (key: string): HskLevel => UNIT_LEVEL_OF_LESSON.get(key.split('#')[0]) ?? 1;

/** findItem looks an exercise key up in the course; it returns null when content has since changed. */
export function findItem(key: string): { lesson: Lesson; item: SessionItem } | null {
  const [lessonId, index] = key.split('#');
  const lesson = ALL_UNITS.flatMap((u) => u.lessons).find((l) => l.id === lessonId);
  const exercise = lesson?.exercises[Number(index)];
  if (!lesson || !exercise) return null;
  return { lesson, item: { key, exercise } };
}

const fromWord = (id: WordId): Answer => {
  const w = getWord(id);
  return { hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.gloss };
};

const fromSentence = (s: Sentence): Answer => ({ hanzi: sentenceText(s), pinyin: sentencePinyin(s), meaning: s.gloss });

/** answerOf derives the correct answer straight from the exercise data; teaching cards and matching have none. */
export function answerOf(ex: Exercise): Answer | null {
  switch (ex.kind) {
    case K.ChooseMeaning:
    case K.ChooseHanzi:
    case K.Listen:
    case K.Tone:
    case K.Write:
      return fromWord(ex.word);
    case K.Build:
    case K.Speak:
      return fromSentence(ex.sentence);
    case K.Respond:
      return fromSentence(ex.options[ex.answer]);
    case K.ListenPassage:
    case K.ReadPassage:
      return fromSentence(ex.question.options[ex.question.answer]);
    case K.Contrast:
      return fromSentence(ex.sentence);
    case K.Compose:
      return fromSentence(ex.model);
    case K.Chat:
      return fromSentence(ex.options[ex.answer].reply);
    case K.Spot:
      return fromSentence(ex.material.rows[ex.answer].words);
    case K.Overhear:
      return fromSentence(ex.audio);
    case K.GroupReply:
      return fromSentence(ex.reply);
    case K.NewWord:
    case K.Grammar:
    case K.Match:
    case K.Culture:
    case K.Study:
    case K.Cloze:
    case K.Insert:
    case K.Order:
    case K.Collocate:
    case K.Essay:
    case K.Retell:
      return null;
  }
}

/** Skill groups exercise types for labels in the mistake book. */
export const Skill = {
  Meaning: 'skillMeaning',
  Listening: 'skillListening',
  Tones: 'skillTones',
  Sentences: 'skillSentences',
  Dialogue: 'skillDialogue',
  Writing: 'skillWriting',
  Speaking: 'skillSpeaking',
  Reading: 'skillReading',
  Words: 'skillWords',
} as const;
export type Skill = (typeof Skill)[keyof typeof Skill];

/** skillOf names the skill an exercise trains, or null for exercises that cannot be missed. */
export function skillOf(ex: Exercise): Skill | null {
  switch (ex.kind) {
    case K.ChooseMeaning:
    case K.ChooseHanzi:
      return Skill.Meaning;
    case K.Listen:
      return Skill.Listening;
    case K.Tone:
      return Skill.Tones;
    case K.Build:
    case K.GroupReply:
      return Skill.Sentences;
    case K.Respond:
    case K.Chat:
      return Skill.Dialogue;
    case K.Spot:
      return Skill.Meaning;
    case K.Overhear:
      return Skill.Listening;
    case K.Write:
      return Skill.Writing;
    case K.Speak:
      return Skill.Speaking;
    case K.ListenPassage:
      return Skill.Listening;
    case K.ReadPassage:
    case K.Cloze:
    case K.Insert:
    case K.Order:
      return Skill.Reading;
    case K.Contrast:
      return Skill.Words;
    case K.Compose:
      return Skill.Writing;
    case K.NewWord:
    case K.Grammar:
    case K.Match:
    case K.Study:
    case K.Collocate:
    case K.Essay:
    case K.Retell:
    case K.Culture:
      return null;
  }
}
