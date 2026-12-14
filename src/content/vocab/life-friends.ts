import type { WordEntry } from '../types';

/**
 * LIFE_FRIENDS_WORDS are the scene words of the life line's Friends district (after 添加好友):
 * words the 2025 syllabus does not list at any level and that do not split into listed words.
 * Each one's level is the level of the unit that teaches it; none counts toward HSK progress.
 */
export const LIFE_FRIENDS_WORDS = {
  // Festival greetings (HSK 4)
  春节: { hanzi: '春节', pinyin: 'Chūn Jié', level: 4, scene: true, gloss: { en: 'Spring Festival; Chinese New Year', id: 'Imlek; Tahun Baru Tionghoa' } },
  春联: { hanzi: '春联', pinyin: 'chūnlián', level: 4, scene: true, gloss: { en: 'Spring Festival couplets (red paper scrolls by the door)', id: 'kuplet Imlek (gulungan kertas merah di pintu)' } },
  万事如意: { hanzi: '万事如意', pinyin: 'wànshì rúyì', level: 4, scene: true, gloss: { en: 'may everything go your way', id: 'semoga semua lancar' } },
  // Lost your phone (HSK 3)
  失物招领: { hanzi: '失物招领', pinyin: 'shīwù zhāolǐng', level: 3, scene: true, gloss: { en: 'lost and found', id: 'barang hilang dan temuan' } },
  手机壳: { hanzi: '手机壳', pinyin: 'shǒujīké', level: 3, scene: true, gloss: { en: 'phone case', id: 'casing ponsel' } },
} as const satisfies Record<string, WordEntry>;
