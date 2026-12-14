import { createContext, useContext } from 'react';
import type { HskLevel } from '../content/types';

/**
 * PinyinMode is how much pinyin a screen shows. Pinyin is a crutch that is
 * taken away level by level: always on for HSK 1–2, only over the current
 * level's words in HSK 3 passages, and hidden from HSK 4 up, where tapping a
 * word or line reveals it.
 */
export const PinyinMode = { Always: 'always', NewOnly: 'new_only', Tap: 'tap' } as const;
export type PinyinMode = (typeof PinyinMode)[keyof typeof PinyinMode];

/** pinyinModeFor is the default pinyin mode of an HSK level. */
export const pinyinModeFor = (level: HskLevel): PinyinMode => {
  if (level <= 2) return PinyinMode.Always;
  if (level === 3) return PinyinMode.NewOnly;
  return PinyinMode.Tap;
};

/** ReadingSettings is what every reading surface needs to know about the lesson it sits in. */
export type ReadingSettings = { level: HskLevel; pinyin: PinyinMode };

const ReadingContext = createContext<ReadingSettings>({ level: 1, pinyin: PinyinMode.Always });

/** ReadingProvider sets the level and pinyin mode for the exercise below it. */
export const ReadingProvider = ReadingContext.Provider;

/** useReading reads the current level and pinyin mode. */
export const useReading = (): ReadingSettings => useContext(ReadingContext);
