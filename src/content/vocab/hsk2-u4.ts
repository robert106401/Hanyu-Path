import type { WordEntry } from '../types';

/** HSK2_U4_WORDS is the vocabulary of HSK 2 unit 4 (rooms & positions); every word is HSK 2 in the 2025 syllabus. */
export const HSK2_U4_WORDS = {
  床: { hanzi: '床', pinyin: 'chuáng', level: 2, gloss: { en: 'bed', id: 'tempat tidur' } },
  门: { hanzi: '门', pinyin: 'mén', level: 2, gloss: { en: 'door', id: 'pintu' } },
  打开: { hanzi: '打开', pinyin: 'dǎkāi', level: 2, gloss: { en: 'to open', id: 'membuka' } },
  着: {
    hanzi: '着',
    pinyin: 'zhe',
    level: 2,
    gloss: { en: '(ongoing state or action)', id: '(keadaan atau kegiatan yang berlangsung)' },
  },
  面: { hanzi: '面', pinyin: 'miàn', level: 2, gloss: { en: 'side (after a position word)', id: 'sisi (setelah kata posisi)' } },
  前面: { hanzi: '前面', pinyin: 'qiánmiàn', level: 2, gloss: { en: 'in front', id: 'di depan' } },
  后面: { hanzi: '后面', pinyin: 'hòumiàn', level: 2, gloss: { en: 'behind', id: 'di belakang' } },
  里面: { hanzi: '里面', pinyin: 'lǐmiàn', level: 2, gloss: { en: 'inside', id: 'di dalam' } },
  外面: { hanzi: '外面', pinyin: 'wàimiàn', level: 2, gloss: { en: 'outside', id: 'di luar' } },
  上面: { hanzi: '上面', pinyin: 'shàngmiàn', level: 2, gloss: { en: 'on top; above', id: 'di atas' } },
  下面: { hanzi: '下面', pinyin: 'xiàmiàn', level: 2, gloss: { en: 'under; below', id: 'di bawah' } },
  旁边: { hanzi: '旁边', pinyin: 'pángbiān', level: 2, gloss: { en: 'beside; next to', id: 'di samping' } },
  门口: { hanzi: '门口', pinyin: 'ménkǒu', level: 2, gloss: { en: 'doorway; entrance', id: 'depan pintu' } },
  左: { hanzi: '左', pinyin: 'zuǒ', level: 2, gloss: { en: 'left', id: 'kiri' } },
  右: { hanzi: '右', pinyin: 'yòu', level: 2, gloss: { en: 'right', id: 'kanan' } },
  左边: { hanzi: '左边', pinyin: 'zuǒbiān', level: 2, gloss: { en: 'left side', id: 'sebelah kiri' } },
  右边: { hanzi: '右边', pinyin: 'yòubiān', level: 2, gloss: { en: 'right side', id: 'sebelah kanan' } },
  拿: { hanzi: '拿', pinyin: 'ná', level: 2, gloss: { en: 'to take; to hold', id: 'mengambil; memegang' } },
} as const satisfies Record<string, WordEntry>;
