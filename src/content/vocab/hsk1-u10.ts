import type { WordEntry } from '../types';

/** HSK1_U10_WORDS is the vocabulary of HSK 1 unit 10 (shopping); every word is 2025 level 1. */
export const HSK1_U10_WORDS = {
  商店: { hanzi: '商店', pinyin: 'shāngdiàn', level: 1, gloss: { en: 'shop', id: 'toko' } },
  超市: { hanzi: '超市', pinyin: 'chāoshì', level: 1, gloss: { en: 'supermarket', id: 'supermarket' } },
  店: { hanzi: '店', pinyin: 'diàn', level: 1, gloss: { en: 'shop; store', id: 'toko' } },
  卖: { hanzi: '卖', pinyin: 'mài', level: 1, gloss: { en: 'to sell', id: 'menjual' } },
  多: { hanzi: '多', pinyin: 'duō', level: 1, gloss: { en: 'many; much', id: 'banyak' } },
  贵: { hanzi: '贵', pinyin: 'guì', level: 1, gloss: { en: 'expensive', id: 'mahal' } },
  便宜: { hanzi: '便宜', pinyin: 'piányi', level: 1, gloss: { en: 'cheap', id: 'murah' } },
  少: { hanzi: '少', pinyin: 'shǎo', level: 1, gloss: { en: 'few; little', id: 'sedikit' } },
  一点儿: { hanzi: '一点儿', pinyin: 'yìdiǎnr', level: 1, gloss: { en: 'a little', id: 'sedikit' } },
  百: { hanzi: '百', pinyin: 'bǎi', level: 1, gloss: { en: 'hundred', id: 'ratus' } },
  千: { hanzi: '千', pinyin: 'qiān', level: 1, gloss: { en: 'thousand', id: 'ribu' } },
  零: { hanzi: '零', pinyin: 'líng', level: 1, gloss: { en: 'zero', id: 'nol' } },
  元: { hanzi: '元', pinyin: 'yuán', level: 1, gloss: { en: 'yuan (written)', id: 'yuan (tulisan)' } },
  一半: { hanzi: '一半', pinyin: 'yíbàn', level: 1, gloss: { en: 'half', id: 'setengah' } },
  给: { hanzi: '给', pinyin: 'gěi', level: 1, gloss: { en: 'to give', id: 'memberi' } },
  一些: { hanzi: '一些', pinyin: 'yìxiē', level: 1, gloss: { en: 'some', id: 'beberapa' } },
} as const satisfies Record<string, WordEntry>;
