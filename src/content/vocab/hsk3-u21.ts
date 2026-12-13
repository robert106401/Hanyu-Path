import type { WordEntry } from '../types';

/** HSK3_U21_WORDS is the vocabulary of HSK 3 unit 21 (New Year party and HSK 3 review); every word is 2025 level 3. */
export const HSK3_U21_WORDS = {
  新年: { hanzi: '新年', pinyin: 'xīnnián', level: 3, gloss: { en: 'New Year', id: 'Tahun Baru' } },
  晚会: { hanzi: '晚会', pinyin: 'wǎnhuì', level: 3, gloss: { en: 'evening party; gala', id: 'pesta malam; malam hiburan' } },
  欢迎: { hanzi: '欢迎', pinyin: 'huānyíng', level: 3, gloss: { en: 'to welcome', id: 'menyambut; selamat datang' } },
  热情: { hanzi: '热情', pinyin: 'rèqíng', level: 3, gloss: { en: 'warm; friendly', id: 'ramah; hangat' } },
  表演: { hanzi: '表演', pinyin: 'biǎoyǎn', level: 3, gloss: { en: 'to perform; performance', id: 'tampil; pertunjukan' } },
  节目: { hanzi: '节目', pinyin: 'jiémù', level: 3, gloss: { en: 'programme; act (on stage)', id: 'acara; nomor pertunjukan' } },
  故事: { hanzi: '故事', pinyin: 'gùshi', level: 3, gloss: { en: 'story', id: 'cerita' } },
  讲: { hanzi: '讲', pinyin: 'jiǎng', level: 3, gloss: { en: 'to tell; to explain', id: 'menceritakan; menjelaskan' } },
  礼物: { hanzi: '礼物', pinyin: 'lǐwù', level: 3, gloss: { en: 'gift; present', id: 'hadiah' } },
  为: { hanzi: '为', pinyin: 'wèi', level: 3, gloss: { en: 'for (someone)', id: 'untuk (seseorang)' } },
} as const satisfies Record<string, WordEntry>;
