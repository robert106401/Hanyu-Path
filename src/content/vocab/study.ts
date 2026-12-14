import type { WordEntry } from '../types';

/**
 * STUDY_WORDS is the vocabulary the study-in-China line adds: the names of its people and its
 * made-up university, and scene words the 2025 syllabus lists nowhere, not even as a compound of
 * listed words at levels 1–6 (the checker proves it). Everything else in those units is HSK 1–4
 * vocabulary the HSK line already teaches.
 */
export const STUDY_WORDS = {
  里兹基: { hanzi: '里兹基', pinyin: 'Lǐzījī', level: 4, proper: true, gloss: { en: 'Rizky (name)', id: 'Rizky (nama)' } },
  阿玉: { hanzi: '阿玉', pinyin: 'Ā Yù', level: 4, proper: true, gloss: { en: 'Ayu (name)', id: 'Ayu (nama)' } },
  周老师: { hanzi: '周老师', pinyin: 'Zhōu lǎoshī', level: 4, proper: true, gloss: { en: 'Ms Zhou (admissions teacher)', id: 'Bu Zhou (guru bagian penerimaan)' } },
  海川大学: { hanzi: '海川大学', pinyin: 'Hǎichuān Dàxué', level: 4, proper: true, gloss: { en: 'Haichuan University (made up)', id: 'Universitas Haichuan (rekaan)' } },
  杭州: { hanzi: '杭州', pinyin: 'Hángzhōu', level: 4, proper: true, gloss: { en: 'Hangzhou (city)', id: 'Hangzhou (kota)' } },
  努尔兰: { hanzi: '努尔兰', pinyin: 'Nǔ’ěrlán', level: 4, proper: true, gloss: { en: 'Nurlan (name)', id: 'Nurlan (nama)' } },
  室友: { hanzi: '室友', pinyin: 'shìyǒu', level: 4, scene: true, gloss: { en: 'roommate', id: 'teman sekamar' } },
  清真寺: { hanzi: '清真寺', pinyin: 'qīngzhēnsì', level: 4, scene: true, gloss: { en: 'mosque', id: 'masjid' } },
  主麻: { hanzi: '主麻', pinyin: 'zhǔmá', level: 4, scene: true, gloss: { en: 'Friday prayer (Jumu’ah)', id: 'salat Jumat' } },
  开斋: { hanzi: '开斋', pinyin: 'kāizhāi', level: 4, scene: true, gloss: { en: 'to break the fast (iftar)', id: 'berbuka puasa' } },
} as const satisfies Record<string, WordEntry>;
