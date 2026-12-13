import type { WordEntry } from '../types';

/** HSK1_U10_WORDS is the vocabulary of HSK 1 unit 10 (shopping). */
export const HSK1_U10_WORDS = {
  商店: { hanzi: '商店', pinyin: 'shāngdiàn', level: 1, gloss: { en: 'shop', id: 'toko' } },
  商场: { hanzi: '商场', pinyin: 'shāngchǎng', level: 1, gloss: { en: 'shopping mall', id: 'mal; pusat perbelanjaan' } },
  贵: { hanzi: '贵', pinyin: 'guì', level: 1, gloss: { en: 'expensive', id: 'mahal' } },
  少: { hanzi: '少', pinyin: 'shǎo', level: 1, gloss: { en: 'few; little', id: 'sedikit' } },
  还有: { hanzi: '还有', pinyin: 'hái yǒu', level: 1, gloss: { en: 'still have; also', id: 'masih ada; juga' } },
  百: { hanzi: '百', pinyin: 'bǎi', level: 1, gloss: { en: 'hundred', id: 'ratus' } },
  零: { hanzi: '零', pinyin: 'líng', level: 1, gloss: { en: 'zero', id: 'nol' } },
  元: { hanzi: '元', pinyin: 'yuán', level: 1, gloss: { en: 'yuan (written)', id: 'yuan (tulisan)' } },
  毛: { hanzi: '毛', pinyin: 'máo', level: 1, gloss: { en: 'ten fen (0.1 yuan)', id: '10 sen (0,1 yuan)' } },
  还是: { hanzi: '还是', pinyin: 'háishi', level: 1, gloss: { en: 'or (in questions)', id: 'atau (dalam pertanyaan)' } },
  别的: { hanzi: '别的', pinyin: 'bié de', level: 1, gloss: { en: 'other; something else', id: 'yang lain' } },
  试: { hanzi: '试', pinyin: 'shì', level: 1, gloss: { en: 'to try', id: 'mencoba' } },
  一点儿: { hanzi: '一点儿', pinyin: 'yìdiǎnr', level: 1, gloss: { en: 'a little', id: 'sedikit' } },
  一些: { hanzi: '一些', pinyin: 'yìxiē', level: 1, gloss: { en: 'some', id: 'beberapa' } },
  包: { hanzi: '包', pinyin: 'bāo', level: 1, gloss: { en: 'bag', id: 'tas' } },
  钱包: { hanzi: '钱包', pinyin: 'qiánbāo', level: 1, gloss: { en: 'wallet', id: 'dompet' } },
  给: { hanzi: '给', pinyin: 'gěi', level: 1, gloss: { en: 'to give; for', id: 'memberi; untuk' } },
  送: { hanzi: '送', pinyin: 'sòng', level: 1, gloss: { en: 'to give (as a gift)', id: 'memberi (hadiah)' } },
} as const satisfies Record<string, WordEntry>;
