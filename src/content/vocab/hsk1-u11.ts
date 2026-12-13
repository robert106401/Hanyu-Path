import type { WordEntry } from '../types';

/** HSK1_U11_WORDS is the vocabulary of HSK 1 unit 11 (meals together), all HSK 3.0 (2025) level 1. */
export const HSK1_U11_WORDS = {
  请问: { hanzi: '请问', pinyin: 'qǐngwèn', level: 1, gloss: { en: 'excuse me, may I ask …', id: 'permisi, numpang tanya …' } },
  请: { hanzi: '请', pinyin: 'qǐng', level: 1, gloss: { en: 'please (invite)', id: 'silakan' } },
  吧: { hanzi: '吧', pinyin: 'ba', level: 1, gloss: { en: "let's …; … OK? (suggestion)", id: 'ayo …; …, ya? (usul)' } },
  杯子: { hanzi: '杯子', pinyin: 'bēizi', level: 1, gloss: { en: 'cup; glass', id: 'cangkir; gelas' } },

  饭: { hanzi: '饭', pinyin: 'fàn', level: 1, gloss: { en: 'meal; food', id: 'makanan; nasi' } },
  做饭: { hanzi: '做饭', pinyin: 'zuò fàn', level: 1, gloss: { en: 'to cook', id: 'memasak' } },
  饺子: { hanzi: '饺子', pinyin: 'jiǎozi', level: 1, gloss: { en: 'dumpling', id: 'pangsit; jiaozi' } },
  包子: { hanzi: '包子', pinyin: 'bāozi', level: 1, gloss: { en: 'steamed bun', id: 'bakpao' } },
  好吃: { hanzi: '好吃', pinyin: 'hǎochī', level: 1, gloss: { en: 'tasty; delicious', id: 'enak' } },

  可以: { hanzi: '可以', pinyin: 'kěyǐ', level: 1, gloss: { en: 'can; may', id: 'boleh; bisa' } },
  一下: { hanzi: '一下', pinyin: 'yíxià', level: 1, gloss: { en: 'a bit; for a moment', id: 'sebentar; sedikit' } },
  苹果: { hanzi: '苹果', pinyin: 'píngguǒ', level: 1, gloss: { en: 'apple', id: 'apel' } },
  面条儿: { hanzi: '面条儿', pinyin: 'miàntiáor', level: 1, gloss: { en: 'noodles', id: 'mi' } },

  面包: { hanzi: '面包', pinyin: 'miànbāo', level: 1, gloss: { en: 'bread', id: 'roti' } },
  鸡蛋: { hanzi: '鸡蛋', pinyin: 'jīdàn', level: 1, gloss: { en: 'egg', id: 'telur' } },
  牛奶: { hanzi: '牛奶', pinyin: 'niúnǎi', level: 1, gloss: { en: 'milk', id: 'susu' } },
} as const satisfies Record<string, WordEntry>;
