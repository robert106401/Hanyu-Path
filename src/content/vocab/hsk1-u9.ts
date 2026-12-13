import type { WordEntry } from '../types';

/** HSK1_U9_WORDS is the vocabulary of HSK 1 unit 9: weather, clothes and comparing. */
export const HSK1_U9_WORDS = {
  天气: { hanzi: '天气', pinyin: 'tiānqì', level: 1, gloss: { en: 'weather', id: 'cuaca' } },
  热: { hanzi: '热', pinyin: 'rè', level: 1, gloss: { en: 'hot', id: 'panas' } },
  冷: { hanzi: '冷', pinyin: 'lěng', level: 1, gloss: { en: 'cold', id: 'dingin' } },
  雨: { hanzi: '雨', pinyin: 'yǔ', level: 1, gloss: { en: 'rain', id: 'hujan' } },
  下雨: { hanzi: '下雨', pinyin: 'xià yǔ', level: 1, gloss: { en: 'to rain', id: 'turun hujan' } },

  风: { hanzi: '风', pinyin: 'fēng', level: 1, gloss: { en: 'wind', id: 'angin' } },
  天: { hanzi: '天', pinyin: 'tiān', level: 1, gloss: { en: 'day; sky', id: 'hari; langit' } },
  白天: { hanzi: '白天', pinyin: 'báitiān', level: 1, gloss: { en: 'daytime', id: 'siang hari' } },
  比: { hanzi: '比', pinyin: 'bǐ', level: 1, gloss: { en: 'than; compared with', id: 'dibanding; daripada' } },

  衣服: { hanzi: '衣服', pinyin: 'yīfu', level: 1, gloss: { en: 'clothes', id: 'pakaian; baju' } },
  白: { hanzi: '白', pinyin: 'bái', level: 1, gloss: { en: 'white', id: 'putih' } },
  新: { hanzi: '新', pinyin: 'xīn', level: 1, gloss: { en: 'new', id: 'baru' } },
  穿: { hanzi: '穿', pinyin: 'chuān', level: 1, gloss: { en: 'to wear; put on', id: 'memakai' } },
  好看: { hanzi: '好看', pinyin: 'hǎokàn', level: 1, gloss: { en: 'good-looking; nice', id: 'bagus; cantik' } },
  最: { hanzi: '最', pinyin: 'zuì', level: 1, gloss: { en: 'most; -est', id: 'paling' } },

  一样: { hanzi: '一样', pinyin: 'yíyàng', level: 1, gloss: { en: 'the same', id: 'sama' } },
  非常: { hanzi: '非常', pinyin: 'fēicháng', level: 1, gloss: { en: 'extremely', id: 'sangat; amat' } },
  真: { hanzi: '真', pinyin: 'zhēn', level: 1, gloss: { en: 'so; truly (exclaiming)', id: 'sungguh' } },
  真的: { hanzi: '真的', pinyin: 'zhēn de', level: 1, gloss: { en: 'really', id: 'benar-benar; beneran' } },
} as const satisfies Record<string, WordEntry>;
