import type { WordEntry } from '../types';

/**
 * HSK3_U19_WORDS is the vocabulary of HSK 3 unit 19 (Mid-Autumn & Chinese food).
 * Every word is 2025 level 3; 盘 is the borrowed measure word of 三级语法点 161,
 * and 中秋节 is a proper noun from the syllabus list of proper names.
 */
export const HSK3_U19_WORDS = {
  筷子: { hanzi: '筷子', pinyin: 'kuàizi', level: 3, gloss: { en: 'chopsticks', id: 'sumpit' } },
  勺子: { hanzi: '勺子', pinyin: 'sháozi', level: 3, gloss: { en: 'spoon', id: 'sendok' } },
  碗: { hanzi: '碗', pinyin: 'wǎn', level: 3, gloss: { en: 'bowl; a bowl of', id: 'mangkuk; semangkuk' } },
  盘子: { hanzi: '盘子', pinyin: 'pánzi', level: 3, gloss: { en: 'plate; dish', id: 'piring' } },
  盘: { hanzi: '盘', pinyin: 'pán', level: 3, gloss: { en: 'a plate of (measure word)', id: 'sepiring (kata penggolong)' } },
  中秋节: {
    hanzi: '中秋节',
    pinyin: 'Zhōngqiū Jié',
    level: 3,
    proper: true,
    gloss: { en: 'Mid-Autumn Festival', id: 'Festival Pertengahan Musim Gugur' },
  },
  节日: { hanzi: '节日', pinyin: 'jiérì', level: 3, gloss: { en: 'festival; holiday', id: 'hari raya; hari besar' } },
  过节: { hanzi: '过节', pinyin: 'guòjié', level: 3, gloss: { en: 'to celebrate a festival', id: 'merayakan hari raya' } },
  酒: { hanzi: '酒', pinyin: 'jiǔ', level: 3, gloss: { en: 'alcohol; liquor', id: 'minuman keras; arak' } },
  啤酒: { hanzi: '啤酒', pinyin: 'píjiǔ', level: 3, gloss: { en: 'beer', id: 'bir' } },
  种: { hanzi: '种', pinyin: 'zhǒng', level: 3, gloss: { en: 'kind; type (measure word)', id: 'jenis; macam (kata penggolong)' } },
  东北: { hanzi: '东北', pinyin: 'dōngběi', level: 3, gloss: { en: 'northeast', id: 'timur laut' } },
  西北: { hanzi: '西北', pinyin: 'xīběi', level: 3, gloss: { en: 'northwest', id: 'barat laut' } },
  东南: { hanzi: '东南', pinyin: 'dōngnán', level: 3, gloss: { en: 'southeast', id: 'tenggara' } },
  西南: { hanzi: '西南', pinyin: 'xīnán', level: 3, gloss: { en: 'southwest', id: 'barat daya' } },
  不同: { hanzi: '不同', pinyin: 'bùtóng', level: 3, gloss: { en: 'different', id: 'berbeda' } },
  东方: { hanzi: '东方', pinyin: 'dōngfāng', level: 3, gloss: { en: 'the East; eastern', id: 'Timur; dunia Timur' } },
  西方: { hanzi: '西方', pinyin: 'xīfāng', level: 3, gloss: { en: 'the West; western', id: 'Barat; dunia Barat' } },
  文化: { hanzi: '文化', pinyin: 'wénhuà', level: 3, gloss: { en: 'culture', id: 'budaya' } },
  历史: { hanzi: '历史', pinyin: 'lìshǐ', level: 3, gloss: { en: 'history', id: 'sejarah' } },
  了解: { hanzi: '了解', pinyin: 'liǎojiě', level: 3, gloss: { en: 'to understand; to get to know', id: 'memahami; mengenal' } },
  中: { hanzi: '中', pinyin: 'zhōng', level: 3, gloss: { en: 'in; among; middle', id: 'di dalam; di antara; tengah' } },
} as const satisfies Record<string, WordEntry>;
