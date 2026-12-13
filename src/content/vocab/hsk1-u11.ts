import type { WordEntry } from '../types';

/** HSK1_U11_WORDS is the vocabulary of HSK 1 unit 11 (meals together). */
export const HSK1_U11_WORDS = {
  饿: { hanzi: '饿', pinyin: 'è', level: 1, gloss: { en: 'hungry', id: 'lapar' } },
  渴: { hanzi: '渴', pinyin: 'kě', level: 1, gloss: { en: 'thirsty', id: 'haus' } },
  饭: { hanzi: '饭', pinyin: 'fàn', level: 1, gloss: { en: 'meal; food', id: 'makanan; nasi' } },
  吃饭: { hanzi: '吃饭', pinyin: 'chī fàn', level: 1, gloss: { en: 'to have a meal', id: 'makan' } },
  吧: { hanzi: '吧', pinyin: 'ba', level: 1, gloss: { en: "let's …; … OK? (suggestion)", id: 'ayo …; …, ya? (usul)' } },
  面包: { hanzi: '面包', pinyin: 'miànbāo', level: 1, gloss: { en: 'bread', id: 'roti' } },

  一起: { hanzi: '一起', pinyin: 'yìqǐ', level: 1, gloss: { en: 'together', id: 'bersama' } },
  请问: { hanzi: '请问', pinyin: 'qǐngwèn', level: 1, gloss: { en: 'excuse me, may I ask …', id: 'permisi, numpang tanya …' } },
  请: { hanzi: '请', pinyin: 'qǐng', level: 1, gloss: { en: 'please (invite)', id: 'silakan' } },
  请进: { hanzi: '请进', pinyin: 'qǐng jìn', level: 1, gloss: { en: 'please come in', id: 'silakan masuk' } },
  请坐: { hanzi: '请坐', pinyin: 'qǐng zuò', level: 1, gloss: { en: 'please have a seat', id: 'silakan duduk' } },
  坐下: { hanzi: '坐下', pinyin: 'zuò xià', level: 1, gloss: { en: 'to sit down', id: 'duduk' } },

  好吃: { hanzi: '好吃', pinyin: 'hǎochī', level: 1, gloss: { en: 'tasty; delicious', id: 'enak' } },
  面条儿: { hanzi: '面条儿', pinyin: 'miàntiáor', level: 1, gloss: { en: 'noodles', id: 'mi' } },
  鸡蛋: { hanzi: '鸡蛋', pinyin: 'jīdàn', level: 1, gloss: { en: 'egg', id: 'telur' } },
  肉: { hanzi: '肉', pinyin: 'ròu', level: 1, gloss: { en: 'meat', id: 'daging' } },
  包子: { hanzi: '包子', pinyin: 'bāozi', level: 1, gloss: { en: 'steamed bun', id: 'bakpao' } },

  帮: { hanzi: '帮', pinyin: 'bāng', level: 1, gloss: { en: 'to help (someone)', id: 'membantu (seseorang)' } },
  帮忙: { hanzi: '帮忙', pinyin: 'bāng máng', level: 1, gloss: { en: 'to help out; to lend a hand', id: 'membantu; menolong' } },
  一下儿: { hanzi: '一下儿', pinyin: 'yíxiàr', level: 1, gloss: { en: 'a bit; for a moment', id: 'sebentar; sedikit' } },
  杯子: { hanzi: '杯子', pinyin: 'bēizi', level: 1, gloss: { en: 'cup; glass', id: 'cangkir; gelas' } },
  牛奶: { hanzi: '牛奶', pinyin: 'niúnǎi', level: 1, gloss: { en: 'milk', id: 'susu' } },
} as const satisfies Record<string, WordEntry>;
