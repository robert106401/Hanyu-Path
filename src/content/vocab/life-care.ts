import type { WordEntry } from '../types';

/**
 * LIFE_CARE_WORDS are the scene words of the life line's Health district beyond the pharmacy:
 * seeing a doctor, allergies and first aid, and reading a medicine label. The 2025 syllabus does
 * not list them at all; none counts toward HSK progress.
 */
export const LIFE_CARE_WORDS = {
  // See a doctor (HSK 3)
  缴费: { hanzi: '缴费', pinyin: 'jiǎofèi', level: 3, scene: true, gloss: { en: 'to pay (a bill or fee)', id: 'membayar (biaya)' } },
  化验: { hanzi: '化验', pinyin: 'huàyàn', level: 3, scene: true, gloss: { en: 'lab test; to have a lab test', id: 'tes laboratorium' } },
  药房: { hanzi: '药房', pinyin: 'yàofáng', level: 3, scene: true, gloss: { en: '(hospital) pharmacy', id: 'apotek (rumah sakit)' } },
  // Allergies and first aid (HSK 4)
  虾: { hanzi: '虾', pinyin: 'xiā', level: 4, scene: true, gloss: { en: 'shrimp; prawn', id: 'udang' } },
  创可贴: { hanzi: '创可贴', pinyin: 'chuāngkětiē', level: 4, scene: true, gloss: { en: 'plaster; adhesive bandage', id: 'plester luka' } },
  药箱: { hanzi: '药箱', pinyin: 'yàoxiāng', level: 4, scene: true, gloss: { en: 'first-aid kit; medicine box', id: 'kotak P3K; kotak obat' } },
  // Read a medicine box (HSK 4)
  胶囊: { hanzi: '胶囊', pinyin: 'jiāonáng', level: 4, scene: true, gloss: { en: 'capsule', id: 'kapsul' } },
  温水: { hanzi: '温水', pinyin: 'wēnshuǐ', level: 4, scene: true, gloss: { en: 'warm water', id: 'air hangat' } },
  孕妇: { hanzi: '孕妇', pinyin: 'yùnfù', level: 4, scene: true, gloss: { en: 'pregnant woman', id: 'ibu hamil' } },
  // Ordinary compounds of listed words: used in the units, never taught (not scene words).
  有效期: { hanzi: '有效期', pinyin: 'yǒuxiàoqī', level: 4, gloss: { en: 'use by; expiry date', id: 'masa berlaku; tanggal kedaluwarsa' } },
} as const satisfies Record<string, WordEntry>;
