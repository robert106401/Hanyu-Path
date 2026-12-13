import type { WordEntry } from '../types';

/** HSK3_U6_WORDS is the vocabulary of HSK 3 unit 6 (moving house); every word is 2025 level 3. */
export const HSK3_U6_WORDS = {
  搬家: { hanzi: '搬家', pinyin: 'bān jiā', level: 3, gloss: { en: 'to move house', id: 'pindah rumah' } },
  搬: { hanzi: '搬', pinyin: 'bān', level: 3, gloss: { en: 'to move; to carry (something heavy)', id: 'memindahkan; mengangkat' } },
  房子: { hanzi: '房子', pinyin: 'fángzi', level: 3, gloss: { en: 'house; flat', id: 'rumah' } },
  小区: { hanzi: '小区', pinyin: 'xiǎoqū', level: 3, gloss: { en: 'housing estate', id: 'kompleks perumahan' } },
  附近: { hanzi: '附近', pinyin: 'fùjìn', level: 3, gloss: { en: 'nearby', id: 'dekat; sekitar' } },
  方便: { hanzi: '方便', pinyin: 'fāngbiàn', level: 3, gloss: { en: 'convenient', id: 'praktis; mudah' } },
  层: { hanzi: '层', pinyin: 'céng', level: 3, gloss: { en: 'floor; storey', id: 'lantai; tingkat' } },
  电梯: { hanzi: '电梯', pinyin: 'diàntī', level: 3, gloss: { en: 'lift; elevator', id: 'lift' } },
  楼梯: { hanzi: '楼梯', pinyin: 'lóutī', level: 3, gloss: { en: 'stairs', id: 'tangga' } },
  室: { hanzi: '室', pinyin: 'shì', level: 3, gloss: { en: 'room (三室: three bedrooms)', id: 'ruang (三室: tiga kamar)' } },
  卫生间: { hanzi: '卫生间', pinyin: 'wèishēngjiān', level: 3, gloss: { en: 'bathroom; toilet', id: 'kamar mandi; toilet' } },
  屋子: { hanzi: '屋子', pinyin: 'wūzi', level: 3, gloss: { en: 'room (in a home)', id: 'kamar; ruangan' } },
  沙发: { hanzi: '沙发', pinyin: 'shāfā', level: 3, gloss: { en: 'sofa', id: 'sofa' } },
  冰箱: { hanzi: '冰箱', pinyin: 'bīngxiāng', level: 3, gloss: { en: 'fridge', id: 'kulkas' } },
  空调: { hanzi: '空调', pinyin: 'kōngtiáo', level: 3, gloss: { en: 'air conditioner', id: 'AC; pendingin ruangan' } },
  灯: { hanzi: '灯', pinyin: 'dēng', level: 3, gloss: { en: 'lamp; light', id: 'lampu' } },
  电: { hanzi: '电', pinyin: 'diàn', level: 3, gloss: { en: 'electricity; power', id: 'listrik' } },
  关: { hanzi: '关', pinyin: 'guān', level: 3, gloss: { en: 'to close; to switch off', id: 'menutup; mematikan' } },
  邻居: { hanzi: '邻居', pinyin: 'línjū', level: 3, gloss: { en: 'neighbour', id: 'tetangga' } },
  阿姨: { hanzi: '阿姨', pinyin: 'āyí', level: 3, gloss: { en: 'auntie (polite for an older woman)', id: 'bibi; tante' } },
  做客: { hanzi: '做客', pinyin: 'zuò kè', level: 3, gloss: { en: 'to visit as a guest', id: 'bertamu' } },
  安静: { hanzi: '安静', pinyin: 'ānjìng', level: 3, gloss: { en: 'quiet', id: 'tenang; sepi' } },
  环境: { hanzi: '环境', pinyin: 'huánjìng', level: 3, gloss: { en: 'surroundings; environment', id: 'lingkungan' } },
  子: { hanzi: '子', pinyin: 'zi', level: 3, gloss: { en: '(ending of things: 桌子, 房子)', id: '(akhiran benda: 桌子, 房子)' } },
} as const satisfies Record<string, WordEntry>;
