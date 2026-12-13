import type { WordEntry } from '../types';

/** HSK1_U19_WORDS is the vocabulary of HSK 1 unit 19 (city & work): countries, directions, buildings and working life. */
export const HSK1_U19_WORDS = {
  北京: { hanzi: '北京', pinyin: 'Běijīng', level: 1, gloss: { en: 'Beijing', id: 'Beijing' } },
  国: { hanzi: '国', pinyin: 'guó', level: 1, gloss: { en: 'country', id: 'negara' } },
  国家: { hanzi: '国家', pinyin: 'guójiā', level: 1, gloss: { en: 'country; nation', id: 'negara; bangsa' } },
  外: { hanzi: '外', pinyin: 'wài', level: 1, gloss: { en: 'outside; foreign', id: 'luar; asing' } },
  外国: { hanzi: '外国', pinyin: 'wàiguó', level: 1, gloss: { en: 'foreign country', id: 'negara asing' } },
  国外: { hanzi: '国外', pinyin: 'guówài', level: 1, gloss: { en: 'abroad', id: 'luar negeri' } },

  东边: { hanzi: '东边', pinyin: 'dōngbian', level: 1, gloss: { en: 'east (side)', id: 'sebelah timur' } },
  西边: { hanzi: '西边', pinyin: 'xībian', level: 1, gloss: { en: 'west (side)', id: 'sebelah barat' } },
  南边: { hanzi: '南边', pinyin: 'nánbian', level: 1, gloss: { en: 'south (side)', id: 'sebelah selatan' } },
  北边: { hanzi: '北边', pinyin: 'běibian', level: 1, gloss: { en: 'north (side)', id: 'sebelah utara' } },
  这边: { hanzi: '这边', pinyin: 'zhèbian', level: 1, gloss: { en: 'over here', id: 'sebelah sini' } },
  那边: { hanzi: '那边', pinyin: 'nàbian', level: 1, gloss: { en: 'over there', id: 'sebelah sana' } },

  高: { hanzi: '高', pinyin: 'gāo', level: 1, gloss: { en: 'tall; high', id: 'tinggi' } },
  楼: { hanzi: '楼', pinyin: 'lóu', level: 1, gloss: { en: 'building (with floors)', id: 'gedung bertingkat' } },
  楼上: { hanzi: '楼上', pinyin: 'lóushàng', level: 1, gloss: { en: 'upstairs', id: 'lantai atas' } },
  楼下: { hanzi: '楼下', pinyin: 'lóuxià', level: 1, gloss: { en: 'downstairs', id: 'lantai bawah' } },
  山: { hanzi: '山', pinyin: 'shān', level: 1, gloss: { en: 'mountain', id: 'gunung' } },
  树: { hanzi: '树', pinyin: 'shù', level: 1, gloss: { en: 'tree', id: 'pohon' } },

  工人: { hanzi: '工人', pinyin: 'gōngrén', level: 1, gloss: { en: 'worker', id: 'pekerja; buruh' } },
  开会: { hanzi: '开会', pinyin: 'kāi huì', level: 1, gloss: { en: 'to have a meeting', id: 'rapat' } },
  上网: { hanzi: '上网', pinyin: 'shàng wǎng', level: 1, gloss: { en: 'to go online', id: 'berinternet' } },
  网上: { hanzi: '网上', pinyin: 'wǎngshàng', level: 1, gloss: { en: 'online; on the internet', id: 'di internet' } },
  网友: { hanzi: '网友', pinyin: 'wǎngyǒu', level: 1, gloss: { en: 'online friend', id: 'teman dunia maya' } },
  花: { hanzi: '花', pinyin: 'huā', level: 1, gloss: { en: 'flower', id: 'bunga' } },

  有名: { hanzi: '有名', pinyin: 'yǒumíng', level: 1, gloss: { en: 'famous', id: 'terkenal' } },
  重要: { hanzi: '重要', pinyin: 'zhòngyào', level: 1, gloss: { en: 'important', id: 'penting' } },
  有用: { hanzi: '有用', pinyin: 'yǒuyòng', level: 1, gloss: { en: 'useful', id: 'berguna' } },
  用: { hanzi: '用', pinyin: 'yòng', level: 1, gloss: { en: 'to use; with', id: 'memakai; dengan' } },
  外语: { hanzi: '外语', pinyin: 'wàiyǔ', level: 1, gloss: { en: 'foreign language', id: 'bahasa asing' } },
} as const satisfies Record<string, WordEntry>;
