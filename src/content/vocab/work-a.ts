import type { WordEntry } from '../types';

/**
 * WORK_A_WORDS is the vocabulary the work line's role pack A, 办公室与翻译 (Office & interpreting, Jakarta office), adds: scene words the
 * 2025 syllabus lists nowhere at levels 1–6, not even as a compound of listed words, and the names
 * of the people and places met there. Everything else is HSK 1–4 vocabulary.
 */
export const WORK_A_WORDS = {
  复印机: { hanzi: '复印机', pinyin: 'fùyìnjī', level: 4, scene: true, gloss: { en: 'photocopier', id: 'mesin fotokopi' } },
  草稿: { hanzi: '草稿', pinyin: 'cǎogǎo', level: 4, scene: true, gloss: { en: 'draft', id: 'draf' } },
  终稿: { hanzi: '终稿', pinyin: 'zhōnggǎo', level: 4, scene: true, gloss: { en: 'final version', id: 'versi final' } },
  纪要: { hanzi: '纪要', pinyin: 'jìyào', level: 4, scene: true, gloss: { en: 'minutes (of a meeting)', id: 'notulen' } },
  此致: { hanzi: '此致', pinyin: 'cǐzhì', level: 4, scene: true, gloss: { en: '(letter closing, line 1) with this', id: '(penutup surat, baris 1) demikian' } },
  敬礼: { hanzi: '敬礼', pinyin: 'jìnglǐ', level: 4, scene: true, gloss: { en: '(letter closing, line 2) regards', id: '(penutup surat, baris 2) hormat kami' } },
  原话: { hanzi: '原话', pinyin: 'yuánhuà', level: 4, scene: true, gloss: { en: "someone's exact words", id: 'kata-kata asli' } },
  报价: { hanzi: '报价', pinyin: 'bàojià', level: 4, scene: true, gloss: { en: 'price quote', id: 'penawaran harga' } },
} as const satisfies Record<string, WordEntry>;
