import type { WordEntry } from '../types';

/**
 * LIFE_STAY_WORDS are the scene words of the life line's "stay" district beyond the hotel:
 * fixing things at home, renting a flat and living with neighbours. The 2025 syllabus does not
 * list at all, and none counts toward HSK progress.
 */
export const LIFE_STAY_WORDS = {
  // Get something fixed (HSK 3)
  报修: {
    hanzi: '报修',
    pinyin: 'bàoxiū',
    level: 3,
    scene: true,
    gloss: {
      en: 'to report something for repair',
      id: 'melapor untuk perbaikan',
    },
  },
  // Rent a flat (HSK 4)
  看房: {
    hanzi: '看房',
    pinyin: 'kànfáng',
    level: 4,
    scene: true,
    gloss: { en: 'to view a flat', id: 'melihat-lihat rumah sewaan' },
  },
  押一付三: {
    hanzi: '押一付三',
    pinyin: 'yā yī fù sān',
    level: 4,
    scene: true,
    gloss: {
      en: "one month's deposit, three months' rent up front",
      id: 'jaminan satu bulan, bayar sewa tiga bulan di muka',
    },
  },
} as const satisfies Record<string, WordEntry>;
