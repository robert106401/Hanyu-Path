import type { WordEntry } from '../types';

/**
 * HSK4_U7_WORDS adds the liǎo reading of 了 used in 吃得了 / 吃不了
 * (四级语法点 296, 动词 + 得/不 + 了). The syllabus word list has 了 only as le
 * (一级); the liǎo reading comes from grammar point 296, so it carries level 4.
 */
export const HSK4_U7_WORDS = {
  了_liao: {
    hanzi: '了',
    pinyin: 'liǎo',
    level: 4,
    gloss: { en: '(after 得/不: can / cannot manage)', id: '(setelah 得/不: sanggup / tidak sanggup)' },
  },
} as const satisfies Record<string, WordEntry>;
