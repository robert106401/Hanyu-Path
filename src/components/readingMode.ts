import { createContext, useContext } from 'react';
import type { HskLevel, Locale } from '../content/types';

/**
 * PinyinMode is how much pinyin a screen shows. Pinyin is a crutch that is
 * taken away level by level: always on for HSK 1–2, only over the current
 * level's words in HSK 3 passages, and hidden from HSK 4 up, where tapping a
 * word or line reveals it. Off is for tests from HSK 3 up: no pinyin and nothing to tap, as in the real exam.
 */
export const PinyinMode = { Always: 'always', NewOnly: 'new_only', Tap: 'tap', Off: 'off' } as const;
export type PinyinMode = (typeof PinyinMode)[keyof typeof PinyinMode];

/** pinyinModeFor is the default pinyin mode of an HSK level. */
export const pinyinModeFor = (level: HskLevel): PinyinMode => {
  if (level <= 2) return PinyinMode.Always;
  if (level === 3) return PinyinMode.NewOnly;
  return PinyinMode.Tap;
};

/**
 * ReadingSettings is what every reading surface needs to know about the lesson it sits in.
 * test marks a placement or jump test, where prompts drop the hints a lesson gives: the
 * character beside the prompt, the play button on a word to read, and the word pictures.
 * locale is the learner's interface language, for explanations a line opens by itself (the
 * neutral-tone sheet); screens without it fall back to English.
 */
export type ReadingSettings = { level: HskLevel; pinyin: PinyinMode; test?: boolean; locale?: Locale };

/** testReadingFor is how a test at a level reads: pinyin for HSK 1–2, as on the HSK 1–2 papers, and none from HSK 3. */
export const testReadingFor = (level: HskLevel): ReadingSettings => ({
  level,
  pinyin: level <= 2 ? PinyinMode.Always : PinyinMode.Off,
  test: true,
});

const ReadingContext = createContext<ReadingSettings>({ level: 1, pinyin: PinyinMode.Always });

/** ReadingProvider sets the level and pinyin mode for the exercise below it. */
export const ReadingProvider = ReadingContext.Provider;

/** useReading reads the current level and pinyin mode. */
export const useReading = (): ReadingSettings => useContext(ReadingContext);
