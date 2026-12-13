import type { WordEntry } from '../types';

/**
 * HSK2_U11_WORDS is the vocabulary of HSK 2 unit 11 (time and experiences).
 * 过 has two readings in the syllabus, so the particle guo gets its own key.
 */
export const HSK2_U11_WORDS = {
  过年: { hanzi: '过年', pinyin: 'guò nián', level: 2, gloss: { en: 'to celebrate the New Year', id: 'merayakan Tahun Baru' } },
  过: { hanzi: '过', pinyin: 'guò', level: 2, gloss: { en: 'to spend (time); to celebrate', id: 'melewatkan; merayakan' } },
  时: { hanzi: '时', pinyin: 'shí', level: 2, gloss: { en: 'when; time', id: 'saat; waktu' } },
  周: { hanzi: '周', pinyin: 'zhōu', level: 2, gloss: { en: 'week', id: 'minggu (pekan)' } },
  开始: { hanzi: '开始', pinyin: 'kāishǐ', level: 2, gloss: { en: 'to begin; to start', id: 'mulai' } },
  过_guo: { hanzi: '过', pinyin: 'guo', level: 2, gloss: { en: '(particle: have done before)', id: '(partikel: pernah)' } },
  次: { hanzi: '次', pinyin: 'cì', level: 2, gloss: { en: 'time (occurrence)', id: 'kali' } },
  正: { hanzi: '正', pinyin: 'zhèng', level: 2, gloss: { en: 'right now (in the middle of)', id: 'sedang' } },
  就: { hanzi: '就', pinyin: 'jiù', level: 2, gloss: { en: 'then; right away; just', id: 'langsung; segera; justru' } },
  但是: { hanzi: '但是', pinyin: 'dànshì', level: 2, gloss: { en: 'but', id: 'tetapi' } },
  但: { hanzi: '但', pinyin: 'dàn', level: 2, gloss: { en: 'but (short form)', id: 'tapi (bentuk singkat)' } },
  虽然: { hanzi: '虽然', pinyin: 'suīrán', level: 2, gloss: { en: 'although', id: 'walaupun' } },
} as const satisfies Record<string, WordEntry>;
