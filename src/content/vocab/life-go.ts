import type { WordEntry } from '../types';

/**
 * LIFE_GO_WORDS are the scene words of the life line's "Go" district beyond the metro: taking a
 * ride-hailing car, the high-speed train and arriving at the airport. The 2025 syllabus lists none
 * of them, and each one's level is the level of the scene that teaches it.
 */
export const LIFE_GO_WORDS = {
  // Take a taxi (HSK 2)
  尾号: { hanzi: '尾号', pinyin: 'wěihào', level: 2, scene: true, gloss: { en: 'last digits (of a number plate or phone number)', id: 'nomor belakang (pelat atau telepon)' } },
  导航: { hanzi: '导航', pinyin: 'dǎoháng', level: 2, scene: true, gloss: { en: 'navigation (app); to navigate', id: 'navigasi' } },
  // Take the high-speed train (HSK 3)
  候车室: { hanzi: '候车室', pinyin: 'hòuchēshì', level: 3, scene: true, gloss: { en: 'waiting hall (at a station)', id: 'ruang tunggu (di stasiun)' } },
  // Arrive at the airport (HSK 4)
  边检: { hanzi: '边检', pinyin: 'biānjiǎn', level: 4, scene: true, gloss: { en: 'border control; immigration', id: 'pemeriksaan imigrasi' } },
  指纹: { hanzi: '指纹', pinyin: 'zhǐwén', level: 4, scene: true, gloss: { en: 'fingerprint', id: 'sidik jari' } },
  // Ordinary compounds of listed words, read as one word in these scenes; never taught.
  检票口: { hanzi: '检票口', pinyin: 'jiǎnpiàokǒu', level: 3, gloss: { en: 'ticket gate', id: 'gerbang tiket' } },
  转盘: { hanzi: '转盘', pinyin: 'zhuànpán', level: 4, gloss: { en: 'baggage carousel', id: 'ban berjalan bagasi' } },
} as const satisfies Record<string, WordEntry>;
