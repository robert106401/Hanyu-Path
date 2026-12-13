import type { WordEntry } from '../types';

/**
 * HSK4_U7_WORDS adds the liǎo reading of 了 used in 吃得了 / 吃不了
 * (四级语法点 296, 动词 + 得/不 + 了). The character is a level-1 word, so the
 * reading carries level 1; the grammar point itself is taught in HSK 4 unit 7.
 */
export const HSK4_U7_WORDS = {
  了_liao: {
    hanzi: '了',
    pinyin: 'liǎo',
    level: 1,
    gloss: { en: '(after 得/不: can / cannot manage)', id: '(setelah 得/不: sanggup / tidak sanggup)' },
  },
} as const satisfies Record<string, WordEntry>;
