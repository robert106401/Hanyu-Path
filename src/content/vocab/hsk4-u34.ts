import type { WordEntry } from '../types';

/** HSK4_U34_WORDS is the vocabulary of HSK 4 unit 34 (visas and customer service); every word is 2025 level 4. */
export const HSK4_U34_WORDS = {
  签证: { hanzi: '签证', pinyin: 'qiānzhèng', level: 4, gloss: { en: 'visa', id: 'visa' } },
  使馆: { hanzi: '使馆', pinyin: 'shǐguǎn', level: 4, gloss: { en: 'embassy', id: 'kedutaan' } },
  证件: { hanzi: '证件', pinyin: 'zhèngjiàn', level: 4, gloss: { en: 'ID papers; documents', id: 'dokumen identitas' } },
  由于: { hanzi: '由于', pinyin: 'yóuyú', level: 4, gloss: { en: 'because of; due to', id: 'karena; disebabkan oleh' } },
  原因: { hanzi: '原因', pinyin: 'yuányīn', level: 4, gloss: { en: 'reason; cause', id: 'alasan; sebab' } },
  身份证: { hanzi: '身份证', pinyin: 'shēnfènzhèng', level: 4, gloss: { en: 'ID card', id: 'kartu identitas; KTP' } },
  证: {
    hanzi: '证',
    pinyin: 'zhèng',
    level: 4,
    gloss: { en: 'card; certificate (学生证 student card)', id: 'kartu; sertifikat (学生证 kartu pelajar)' },
  },
  国籍: { hanzi: '国籍', pinyin: 'guójí', level: 4, gloss: { en: 'nationality', id: 'kewarganegaraan' } },
  因此: { hanzi: '因此', pinyin: 'yīncǐ', level: 4, gloss: { en: 'therefore; so', id: 'oleh karena itu' } },
  修: { hanzi: '修', pinyin: 'xiū', level: 4, gloss: { en: 'to fix; to repair', id: 'memperbaiki' } },
  修理: {
    hanzi: '修理',
    pinyin: 'xiūlǐ',
    level: 4,
    gloss: { en: 'to repair (more formal than 修)', id: 'memperbaiki; mereparasi' },
  },
  不便: {
    hanzi: '不便',
    pinyin: 'búbiàn',
    level: 4,
    gloss: { en: 'inconvenience; inconvenient', id: 'ketidaknyamanan; merepotkan' },
  },
  解释: { hanzi: '解释', pinyin: 'jiěshì', level: 4, gloss: { en: 'to explain', id: 'menjelaskan' } },
  保证: { hanzi: '保证', pinyin: 'bǎozhèng', level: 4, gloss: { en: 'to guarantee; to promise', id: 'menjamin; berjanji' } },
  加上: { hanzi: '加上', pinyin: 'jiāshàng', level: 4, gloss: { en: 'plus; on top of that', id: 'ditambah; lagi pula' } },
} as const satisfies Record<string, WordEntry>;
