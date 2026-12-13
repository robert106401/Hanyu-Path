import type { WordEntry } from '../types';

/** HSK2_U12_WORDS is the vocabulary of HSK 2 unit 12 (city & dreams); every word is 2025 level 2. */
export const HSK2_U12_WORDS = {
  楼: { hanzi: '楼', pinyin: 'lóu', level: 2, gloss: { en: 'building; floor', id: 'gedung; lantai' } },
  花: { hanzi: '花', pinyin: 'huā', level: 2, gloss: { en: 'flower; to spend', id: 'bunga; menghabiskan (uang, waktu)' } },
  这么: { hanzi: '这么', pinyin: 'zhème', level: 2, gloss: { en: 'so (this much); like this', id: 'begini; sangat (sebegini)' } },
  那么: { hanzi: '那么', pinyin: 'nàme', level: 2, gloss: { en: 'so (that much); like that', id: 'begitu; sangat (sebegitu)' } },
  上网: { hanzi: '上网', pinyin: 'shàngwǎng', level: 2, gloss: { en: 'to go online', id: 'berinternet; online' } },
  网上: { hanzi: '网上', pinyin: 'wǎngshang', level: 2, gloss: { en: 'online; on the internet', id: 'di internet' } },
  外国: { hanzi: '外国', pinyin: 'wàiguó', level: 2, gloss: { en: 'foreign country', id: 'negara asing; luar negeri' } },
  这样: { hanzi: '这样', pinyin: 'zhèyàng', level: 2, gloss: { en: 'like this; this way', id: 'seperti ini; begini' } },
  那样: { hanzi: '那样', pinyin: 'nàyàng', level: 2, gloss: { en: 'like that; that way', id: 'seperti itu; begitu' } },
  飞: { hanzi: '飞', pinyin: 'fēi', level: 2, gloss: { en: 'to fly', id: 'terbang' } },
  机票: { hanzi: '机票', pinyin: 'jīpiào', level: 2, gloss: { en: 'plane ticket', id: 'tiket pesawat' } },
  酒店: { hanzi: '酒店', pinyin: 'jiǔdiàn', level: 2, gloss: { en: 'hotel', id: 'hotel' } },
  动: { hanzi: '动', pinyin: 'dòng', level: 2, gloss: { en: 'to move', id: 'bergerak' } },
  希望: { hanzi: '希望', pinyin: 'xīwàng', level: 2, gloss: { en: 'to hope; hope', id: 'berharap; harapan' } },
  出国: { hanzi: '出国', pinyin: 'chūguó', level: 2, gloss: { en: 'to go abroad', id: 'pergi ke luar negeri' } },
} as const satisfies Record<string, WordEntry>;
