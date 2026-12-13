import type { WordEntry } from './types';
import { HSK1_ALL_WORDS } from './vocab/hsk1-all';
import { HSK1_CORE_WORDS } from './vocab/hsk1-core';
import { HSK1_U6_WORDS } from './vocab/hsk1-u6';
import { HSK1_U10_WORDS } from './vocab/hsk1-u10';
import { HSK2_U5_WORDS } from './vocab/hsk2-u5';
import { HSK2_U6_WORDS } from './vocab/hsk2-u6';
import { HSK2_U7_WORDS } from './vocab/hsk2-u7';
import { HSK2_U8_WORDS } from './vocab/hsk2-u8';

/**
 * WORDS is the vocabulary used by the prototype, keyed by the word itself.
 * Levels follow the HSK 3.0 syllabus (2025); a teaching researcher should
 * confirm each tag against the official word list before release.
 */
export const WORDS = {
  ...HSK1_ALL_WORDS,
  ...HSK1_CORE_WORDS,
  ...HSK1_U6_WORDS,
  ...HSK1_U10_WORDS,
  ...HSK2_U5_WORDS,
  ...HSK2_U6_WORDS,
  ...HSK2_U7_WORDS,
  ...HSK2_U8_WORDS,
} as const satisfies Record<string, WordEntry>;

/** WordId is any key of the vocabulary list, checked at compile time. */
export type WordId = keyof typeof WORDS;

/** getWord returns a word entry widened to the shared WordEntry shape. */
export const getWord = (id: WordId): WordEntry => WORDS[id];
