import type { WordEntry } from '../types';

/**
 * HSK2_U6_WORDS is the vocabulary of HSK 2 unit 6 (colours & shopping).
 * Every word is 2025 HSK level 2; 商场, 还是, 包 and 送 were taught in the
 * old HSK 1 unit 10 and now belong here.
 */
export const HSK2_U6_WORDS = {
  商场: { hanzi: '商场', pinyin: 'shāngchǎng', level: 2, gloss: { en: 'shopping mall', id: 'mal; pusat perbelanjaan' } },
  颜色: { hanzi: '颜色', pinyin: 'yánsè', level: 2, gloss: { en: 'colour', id: 'warna' } },
  红色: { hanzi: '红色', pinyin: 'hóngsè', level: 2, gloss: { en: 'red', id: 'merah' } },
  白色: { hanzi: '白色', pinyin: 'báisè', level: 2, gloss: { en: 'white', id: 'putih' } },
  黑色: { hanzi: '黑色', pinyin: 'hēisè', level: 2, gloss: { en: 'black', id: 'hitam' } },
  绿色: { hanzi: '绿色', pinyin: 'lǜsè', level: 2, gloss: { en: 'green', id: 'hijau' } },
  裤子: { hanzi: '裤子', pinyin: 'kùzi', level: 2, gloss: { en: 'trousers', id: 'celana panjang' } },
  条: {
    hanzi: '条',
    pinyin: 'tiáo',
    level: 2,
    gloss: { en: '(measure word for long things)', id: '(kata penggolong benda panjang)' },
  },
  最: { hanzi: '最', pinyin: 'zuì', level: 2, gloss: { en: 'most; -est', id: 'paling' } },
  不错: { hanzi: '不错', pinyin: 'búcuò', level: 2, gloss: { en: 'pretty good; not bad', id: 'lumayan bagus' } },
  还是: {
    hanzi: '还是',
    pinyin: 'háishi',
    level: 2,
    gloss: { en: 'or (in questions); had better', id: 'atau (dalam pertanyaan); lebih baik' },
  },
  包: { hanzi: '包', pinyin: 'bāo', level: 2, gloss: { en: 'bag; a bag of', id: 'tas; sekantong' } },
  万: { hanzi: '万', pinyin: 'wàn', level: 2, gloss: { en: 'ten thousand', id: 'sepuluh ribu' } },
  送: { hanzi: '送', pinyin: 'sòng', level: 2, gloss: { en: 'to give (as a present)', id: 'memberi (hadiah)' } },
} as const satisfies Record<string, WordEntry>;
