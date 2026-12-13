import type { WordEntry } from '../types';

/** HSK1_U9_WORDS is the vocabulary of HSK 1 unit 9: weather and clothes (2025 syllabus, level 1 only). */
export const HSK1_U9_WORDS = {
  天气: { hanzi: '天气', pinyin: 'tiānqì', level: 1, gloss: { en: 'weather', id: 'cuaca' } },
  热: { hanzi: '热', pinyin: 'rè', level: 1, gloss: { en: 'hot', id: 'panas' } },
  冷: { hanzi: '冷', pinyin: 'lěng', level: 1, gloss: { en: 'cold', id: 'dingin' } },
  雨: { hanzi: '雨', pinyin: 'yǔ', level: 1, gloss: { en: 'rain', id: 'hujan' } },
  下雨: { hanzi: '下雨', pinyin: 'xià yǔ', level: 1, gloss: { en: 'to rain', id: 'turun hujan' } },

  北京: { hanzi: '北京', pinyin: 'Běijīng', level: 1, proper: true, gloss: { en: 'Beijing', id: 'Beijing' } },
  雪: { hanzi: '雪', pinyin: 'xuě', level: 1, gloss: { en: 'snow', id: 'salju' } },
  去年: { hanzi: '去年', pinyin: 'qùnián', level: 1, gloss: { en: 'last year', id: 'tahun lalu' } },
  明年: { hanzi: '明年', pinyin: 'míngnián', level: 1, gloss: { en: 'next year', id: 'tahun depan' } },
  天: { hanzi: '天', pinyin: 'tiān', level: 1, gloss: { en: 'day; sky', id: 'hari; langit' } },
  白天: { hanzi: '白天', pinyin: 'báitiān', level: 1, gloss: { en: 'daytime', id: 'siang hari' } },

  怎么样: { hanzi: '怎么样', pinyin: 'zěnmeyàng', level: 1, gloss: { en: 'how is it?', id: 'bagaimana?' } },
  非常: { hanzi: '非常', pinyin: 'fēicháng', level: 1, gloss: { en: 'extremely', id: 'sangat; amat' } },
  有点儿: { hanzi: '有点儿', pinyin: 'yǒudiǎnr', level: 1, gloss: { en: 'a bit (too)', id: 'agak' } },
  真: { hanzi: '真', pinyin: 'zhēn', level: 1, gloss: { en: 'so (exclaiming)', id: 'sungguh' } },

  衣服: { hanzi: '衣服', pinyin: 'yīfu', level: 1, gloss: { en: 'clothes', id: 'pakaian; baju' } },
  件: {
    hanzi: '件',
    pinyin: 'jiàn',
    level: 1,
    gloss: { en: '(measure word for clothes)', id: '(kata bantu bilangan untuk baju)' },
  },
  新: { hanzi: '新', pinyin: 'xīn', level: 1, gloss: { en: 'new', id: 'baru' } },
  穿: { hanzi: '穿', pinyin: 'chuān', level: 1, gloss: { en: 'to wear; put on', id: 'memakai' } },
  好看: { hanzi: '好看', pinyin: 'hǎokàn', level: 1, gloss: { en: 'good-looking; nice', id: 'bagus' } },
  漂亮: { hanzi: '漂亮', pinyin: 'piàoliang', level: 1, gloss: { en: 'beautiful; pretty', id: 'cantik; indah' } },
} as const satisfies Record<string, WordEntry>;
