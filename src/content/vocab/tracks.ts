import type { WordEntry } from '../types';

/**
 * TRACK_WORDS is the vocabulary the life and work lines add to the course. Most entries are
 * syllabus compounds the HSK units never needed (牛肉 = 牛 + 肉, both listed); entries marked
 * scene are words the 2025 syllabus does not list at all but the scene cannot do without.
 */
export const TRACK_WORDS = {
  牛肉: { hanzi: '牛肉', pinyin: 'niúròu', level: 3, gloss: { en: 'beef', id: 'daging sapi' } },
  鸡肉: { hanzi: '鸡肉', pinyin: 'jīròu', level: 3, gloss: { en: 'chicken (meat)', id: 'daging ayam' } },
  羊肉: { hanzi: '羊肉', pinyin: 'yángròu', level: 3, gloss: { en: 'mutton; lamb', id: 'daging kambing' } },
  清真: { hanzi: '清真', pinyin: 'qīngzhēn', level: 3, scene: true, gloss: { en: 'halal', id: 'halal' } },
  猪肉: { hanzi: '猪肉', pinyin: 'zhūròu', level: 3, scene: true, gloss: { en: 'pork', id: 'daging babi' } },
  穆斯林: { hanzi: '穆斯林', pinyin: 'mùsīlín', level: 3, scene: true, gloss: { en: 'Muslim', id: 'Muslim' } },
  服务员: { hanzi: '服务员', pinyin: 'fúwùyuán', level: 3, gloss: { en: 'waiter; waitress', id: 'pelayan' } },
  助理: { hanzi: '助理', pinyin: 'zhùlǐ', level: 3, scene: true, gloss: { en: 'assistant (job)', id: 'asisten' } },
  黛薇: { hanzi: '黛薇', pinyin: 'Dàiwēi', level: 3, proper: true, gloss: { en: 'Dewi (name)', id: 'Dewi (nama)' } },
} as const satisfies Record<string, WordEntry>;
