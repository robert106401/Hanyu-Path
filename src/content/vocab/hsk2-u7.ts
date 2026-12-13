import type { WordEntry } from '../types';

/** HSK2_U7_WORDS is the vocabulary of HSK 2 unit 7 (eating out); every word is 2025 HSK level 2. */
export const HSK2_U7_WORDS = {
  饭馆: { hanzi: '饭馆', pinyin: 'fànguǎn', level: 2, gloss: { en: 'restaurant', id: 'rumah makan' } },
  一起: { hanzi: '一起', pinyin: 'yìqǐ', level: 2, gloss: { en: 'together', id: 'bersama' } },
  鱼: { hanzi: '鱼', pinyin: 'yú', level: 2, gloss: { en: 'fish', id: 'ikan' } },
  肉: { hanzi: '肉', pinyin: 'ròu', level: 2, gloss: { en: 'meat', id: 'daging' } },
  啊: { hanzi: '啊', pinyin: 'a', level: 2, gloss: { en: '(exclamation particle)', id: '(partikel seruan)' } },
  咖啡: { hanzi: '咖啡', pinyin: 'kāfēi', level: 2, gloss: { en: 'coffee', id: 'kopi' } },
  奶茶: { hanzi: '奶茶', pinyin: 'nǎichá', level: 2, gloss: { en: 'milk tea', id: 'teh susu' } },
  红茶: { hanzi: '红茶', pinyin: 'hóngchá', level: 2, gloss: { en: 'black tea', id: 'teh hitam' } },
  绿茶: { hanzi: '绿茶', pinyin: 'lǜchá', level: 2, gloss: { en: 'green tea', id: 'teh hijau' } },
  完: { hanzi: '完', pinyin: 'wán', level: 2, gloss: { en: 'to finish; (be) done', id: 'selesai; habis' } },
  每: { hanzi: '每', pinyin: 'měi', level: 2, gloss: { en: 'every; each', id: 'setiap' } },
  洗: { hanzi: '洗', pinyin: 'xǐ', level: 2, gloss: { en: 'to wash', id: 'mencuci' } },
  洗手间: { hanzi: '洗手间', pinyin: 'xǐshǒujiān', level: 2, gloss: { en: 'restroom; toilet', id: 'toilet; kamar kecil' } },
} as const satisfies Record<string, WordEntry>;
