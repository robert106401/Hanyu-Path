import type { WordEntry } from '../types';

/** HSK1_U6_WORDS is the vocabulary of HSK 1 unit 6: vehicles, coming and going, and where things are. */
export const HSK1_U6_WORDS = {
  车: { hanzi: '车', pinyin: 'chē', level: 1, gloss: { en: 'vehicle; car', id: 'kendaraan; mobil' } },
  火车: { hanzi: '火车', pinyin: 'huǒchē', level: 1, gloss: { en: 'train', id: 'kereta api' } },
  飞机: { hanzi: '飞机', pinyin: 'fēijī', level: 1, gloss: { en: 'plane', id: 'pesawat' } },
  出租车: { hanzi: '出租车', pinyin: 'chūzūchē', level: 1, gloss: { en: 'taxi', id: 'taksi' } },

  坐: { hanzi: '坐', pinyin: 'zuò', level: 1, gloss: { en: 'to sit; to travel by', id: 'duduk; naik (kendaraan)' } },
  开车: { hanzi: '开车', pinyin: 'kāi chē', level: 1, gloss: { en: 'to drive', id: 'menyetir mobil' } },
  来: { hanzi: '来', pinyin: 'lái', level: 1, gloss: { en: 'to come', id: 'datang' } },
  到: { hanzi: '到', pinyin: 'dào', level: 1, gloss: { en: 'to arrive; to reach', id: 'tiba; sampai' } },

  怎么: { hanzi: '怎么', pinyin: 'zěnme', level: 1, gloss: { en: 'how', id: 'bagaimana' } },
  这边: { hanzi: '这边', pinyin: 'zhèbiān', level: 1, gloss: { en: 'this side; over here', id: 'sebelah sini' } },
  那边: { hanzi: '那边', pinyin: 'nàbiān', level: 1, gloss: { en: 'that side; over there', id: 'sebelah sana' } },

  前: { hanzi: '前', pinyin: 'qián', level: 1, gloss: { en: 'front', id: 'depan' } },
  后: { hanzi: '后', pinyin: 'hòu', level: 1, gloss: { en: 'back; behind', id: 'belakang' } },
  外: { hanzi: '外', pinyin: 'wài', level: 1, gloss: { en: 'outside', id: 'luar' } },
  边: { hanzi: '边', pinyin: 'biān', level: 1, gloss: { en: 'side', id: 'sisi; sebelah' } },
} as const satisfies Record<string, WordEntry>;
