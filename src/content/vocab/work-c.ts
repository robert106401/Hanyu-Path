import type { WordEntry } from '../types';

/**
 * WORK_C_WORDS is the vocabulary the work line's role pack C, 旅游酒店与零售 (Hotel & retail, Bali), adds: scene words the
 * 2025 syllabus lists nowhere at levels 1–6, not even as a compound of listed words, and the names
 * of the people and places met there. Everything else is HSK 1–4 vocabulary.
 */
export const WORK_C_WORDS = {
  普图: { hanzi: '普图', pinyin: 'Pǔtú', level: 4, proper: true, gloss: { en: 'Putu (hotel worker)', id: 'Putu (pegawai hotel)' } },
  巴厘岛: { hanzi: '巴厘岛', pinyin: 'Bālídǎo', level: 4, proper: true, gloss: { en: 'Bali', id: 'Bali' } },
  海神庙: { hanzi: '海神庙', pinyin: 'Hǎishénmiào', level: 4, proper: true, gloss: { en: 'Tanah Lot (sea temple)', id: 'Tanah Lot (pura laut)' } },
  海景房: { hanzi: '海景房', pinyin: 'hǎijǐngfáng', level: 4, scene: true, gloss: { en: 'sea-view room', id: 'kamar pemandangan laut' } },
  泳池: { hanzi: '泳池', pinyin: 'yǒngchí', level: 4, scene: true, gloss: { en: 'swimming pool', id: 'kolam renang' } },
  寺庙: { hanzi: '寺庙', pinyin: 'sìmiào', level: 4, scene: true, gloss: { en: 'temple', id: 'pura; kuil' } },
  纱笼: { hanzi: '纱笼', pinyin: 'shālóng', level: 4, scene: true, gloss: { en: 'sarong', id: 'sarung; kamen' } },
  蜡染: { hanzi: '蜡染', pinyin: 'làrǎn', level: 4, scene: true, gloss: { en: 'batik', id: 'batik' } },
  银饰: { hanzi: '银饰', pinyin: 'yínshì', level: 4, scene: true, gloss: { en: 'silver jewellery', id: 'perhiasan perak' } },
  讲价: { hanzi: '讲价', pinyin: 'jiǎngjià', level: 4, scene: true, gloss: { en: 'to bargain', id: 'menawar harga' } },
  客房部: { hanzi: '客房部', pinyin: 'kèfángbù', level: 4, scene: true, gloss: { en: 'housekeeping (department)', id: 'bagian tata graha' } },
} as const satisfies Record<string, WordEntry>;
