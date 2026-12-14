import type { WordEntry } from '../types';

/**
 * LIFE_EAT_WORDS are the words of the eat district's later scenes (milk tea, food delivery).
 * Scene words (scene: true) are ones the 2025 syllabus does not list at all (HSK 5–6 words such as
 * 珍珠 and 订单 are taught by HSK 6 units, so they cannot be scene words here);
 * the rest are ordinary compounds of listed words, kept here so sentences can show them whole.
 */
export const LIFE_EAT_WORDS = {
  // Milk tea, less sugar (HSK 3)
  椰果: { hanzi: '椰果', pinyin: 'yēguǒ', level: 3, scene: true, gloss: { en: 'coconut jelly (nata de coco)', id: 'nata de coco' } },
  布丁: { hanzi: '布丁', pinyin: 'bùdīng', level: 3, scene: true, gloss: { en: 'pudding', id: 'puding' } },
  // Order a delivery (HSK 4)
  备注: { hanzi: '备注', pinyin: 'bèizhù', level: 4, scene: true, gloss: { en: 'note (on an order)', id: 'catatan (pada pesanan)' } },
  微辣: { hanzi: '微辣', pinyin: 'wēilà', level: 4, scene: true, gloss: { en: 'mildly spicy', id: 'sedikit pedas' } },
  餐具: { hanzi: '餐具', pinyin: 'cānjù', level: 4, scene: true, gloss: { en: 'cutlery (chopsticks, spoon)', id: 'alat makan (sumpit, sendok)' } },
  香菜: { hanzi: '香菜', pinyin: 'xiāngcài', level: 4, gloss: { en: 'coriander; cilantro', id: 'daun ketumbar' } },
  骑手: { hanzi: '骑手', pinyin: 'qíshǒu', level: 3, gloss: { en: 'delivery rider', id: 'kurir (pengantar makanan)' } },
} as const satisfies Record<string, WordEntry>;
