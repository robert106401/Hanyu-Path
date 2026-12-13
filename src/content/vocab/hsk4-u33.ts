import type { WordEntry } from '../types';

/** HSK4_U33_WORDS is the vocabulary of HSK 4 unit 33 (pressure and setbacks at work); every word is 2025 level 4. */
export const HSK4_U33_WORDS = {
  压力: {
    hanzi: '压力',
    pinyin: 'yālì',
    level: 4,
    gloss: { en: 'pressure; stress', id: 'tekanan; stres' },
  },
  压: {
    hanzi: '压',
    pinyin: 'yā',
    level: 4,
    gloss: { en: 'to press; to weigh down', id: 'menekan; membebani' },
  },
  受不了: {
    hanzi: '受不了',
    pinyin: 'shòu bu liǎo',
    level: 4,
    gloss: { en: "can't stand; can't bear", id: 'tidak tahan' },
  },
  气: {
    hanzi: '气',
    pinyin: 'qì',
    level: 4,
    gloss: {
      en: 'air; breath; anger; to make angry',
      id: 'udara; napas; marah; membuat marah',
    },
  },
  不得不: {
    hanzi: '不得不',
    pinyin: 'bùdébù',
    level: 4,
    gloss: { en: 'have no choice but to', id: 'terpaksa; mau tidak mau' },
  },
  困难: {
    hanzi: '困难',
    pinyin: 'kùnnan',
    level: 4,
    gloss: { en: 'difficulty; difficult', id: 'kesulitan; sulit' },
  },
  复杂: {
    hanzi: '复杂',
    pinyin: 'fùzá',
    level: 4,
    gloss: { en: 'complicated', id: 'rumit' },
  },
  面对: {
    hanzi: '面对',
    pinyin: 'miànduì',
    level: 4,
    gloss: { en: 'to face; to confront', id: 'menghadapi' },
  },
  放弃: {
    hanzi: '放弃',
    pinyin: 'fàngqì',
    level: 4,
    gloss: { en: 'to give up', id: 'menyerah; melepaskan' },
  },
  即使: {
    hanzi: '即使',
    pinyin: 'jíshǐ',
    level: 4,
    gloss: { en: 'even if', id: 'walaupun; sekalipun' },
  },
  失败: {
    hanzi: '失败',
    pinyin: 'shībài',
    level: 4,
    gloss: { en: 'to fail; failure', id: 'gagal; kegagalan' },
  },
  失去: {
    hanzi: '失去',
    pinyin: 'shīqù',
    level: 4,
    gloss: { en: 'to lose', id: 'kehilangan' },
  },
  积极: {
    hanzi: '积极',
    pinyin: 'jījí',
    level: 4,
    gloss: { en: 'positive; active; eager', id: 'positif; aktif; bersemangat' },
  },
  不断: {
    hanzi: '不断',
    pinyin: 'búduàn',
    level: 4,
    gloss: { en: 'continuously; constantly', id: 'terus-menerus' },
  },
  千万: {
    hanzi: '千万',
    pinyin: 'qiānwàn',
    level: 4,
    gloss: {
      en: 'by all means; be sure to (often: 千万别 "never ever")',
      id: 'jangan sampai; harus (sering: 千万别 "jangan sekali-kali")',
    },
  },
  到底: {
    hanzi: '到底',
    pinyin: 'dàodǐ',
    level: 4,
    gloss: {
      en: 'after all; on earth (in questions)',
      id: 'sebenarnya (dalam pertanyaan)',
    },
  },
  究竟: {
    hanzi: '究竟',
    pinyin: 'jiūjìng',
    level: 4,
    gloss: {
      en: 'actually; exactly (in questions, formal)',
      id: 'sebenarnya (dalam pertanyaan, formal)',
    },
  },
  无论: {
    hanzi: '无论',
    pinyin: 'wúlùn',
    level: 4,
    gloss: { en: 'no matter (what/how)', id: 'tidak peduli; bagaimanapun' },
  },
  不论: {
    hanzi: '不论',
    pinyin: 'búlùn',
    level: 4,
    gloss: {
      en: 'no matter (what/how), same as 无论',
      id: 'tidak peduli, sama dengan 无论',
    },
  },
} as const satisfies Record<string, WordEntry>;
