import type { WordEntry } from '../types';

/**
 * WORK_D_WORDS is the vocabulary the work line's role pack D, 门店销售 (Store sales, Jakarta EV showroom), adds: scene words the
 * 2025 syllabus lists nowhere at levels 1–6, not even as a compound of listed words, and the names
 * of the people and places met there. Everything else is HSK 1–4 vocabulary.
 */
export const WORK_D_WORDS = {
  高先生: { hanzi: '高先生', pinyin: 'Gāo xiānsheng', level: 4, proper: true, gloss: { en: 'Mr Gao (customer)', id: 'Pak Gao (pelanggan)' } },
  车型: { hanzi: '车型', pinyin: 'chēxíng', level: 4, scene: true, gloss: { en: 'car model', id: 'model mobil' } },
  预算: { hanzi: '预算', pinyin: 'yùsuàn', level: 4, scene: true, gloss: { en: 'budget', id: 'anggaran' } },
  后备箱: { hanzi: '后备箱', pinyin: 'hòubèixiāng', level: 4, scene: true, gloss: { en: 'boot (of a car)', id: 'bagasi mobil' } },
  快充: { hanzi: '快充', pinyin: 'kuàichōng', level: 4, scene: true, gloss: { en: 'fast charging', id: 'pengisian cepat' } },
  定金: { hanzi: '定金', pinyin: 'dìngjīn', level: 4, scene: true, gloss: { en: 'deposit', id: 'uang muka; DP' } },
  导航: { hanzi: '导航', pinyin: 'dǎoháng', level: 4, scene: true, gloss: { en: 'satnav; navigation', id: 'navigasi' } },
  划痕: { hanzi: '划痕', pinyin: 'huáhén', level: 4, scene: true, gloss: { en: 'scratch (on paint)', id: 'goresan' } },
  回访: { hanzi: '回访', pinyin: 'huífǎng', level: 4, scene: true, gloss: { en: 'follow-up call or visit', id: 'kunjungan atau telepon tindak lanjut' } },
} as const satisfies Record<string, WordEntry>;
