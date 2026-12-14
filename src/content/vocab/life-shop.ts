import type { WordEntry } from '../types';

/**
 * LIFE_SHOP_WORDS are the scene words of the life line's shopping district (store, return,
 * parcel): words the 2025 syllabus does not list at all, not even as a compound of listed words,
 * that these tasks cannot do without. Each one's level is the level of the scene that teaches it, and none of
 * them counts toward HSK progress.
 */
export const LIFE_SHOP_WORDS = {
  // At the convenience store (HSK 1)
  瓶: { hanzi: '瓶', pinyin: 'píng', level: 1, scene: true, gloss: { en: '(measure word) bottle of', id: '(kata bantu bilangan) botol' } },
  // Return something (HSK 3)
  尺码: { hanzi: '尺码', pinyin: 'chǐmǎ', level: 3, scene: true, gloss: { en: 'size (of clothes or shoes)', id: 'ukuran (baju atau sepatu)' } },
  标签: { hanzi: '标签', pinyin: 'biāoqiān', level: 3, scene: true, gloss: { en: 'tag; label', id: 'label; tag' } },
  // Send a parcel (HSK 4)
  易碎: { hanzi: '易碎', pinyin: 'yìsuì', level: 4, scene: true, gloss: { en: 'fragile', id: 'mudah pecah' } },
  物流: { hanzi: '物流', pinyin: 'wùliú', level: 4, scene: true, gloss: { en: 'delivery status; logistics', id: 'status pengiriman' } },
} as const satisfies Record<string, WordEntry>;

/**
 * LIFE_SHOP_COMPOUNDS are everyday compounds the district needs that the syllabus does not list
 * as words but that split into listed words (小票 = 小 + 票). They are ordinary words at the level
 * of their hardest part, so they are used freely and never taught as scene words.
 */
export const LIFE_SHOP_COMPOUNDS = {
  小票: { hanzi: '小票', pinyin: 'xiǎopiào', level: 2, gloss: { en: 'receipt (from a shop)', id: 'struk belanja' } },
  快递费: { hanzi: '快递费', pinyin: 'kuàidìfèi', level: 4, gloss: { en: 'courier fee; postage', id: 'ongkos kirim' } },
  快递站: { hanzi: '快递站', pinyin: 'kuàidìzhàn', level: 4, gloss: { en: 'courier point', id: 'agen ekspedisi' } },
} as const satisfies Record<string, WordEntry>;
