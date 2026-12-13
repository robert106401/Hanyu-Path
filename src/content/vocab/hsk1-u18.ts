import type { WordEntry } from '../types';

/** HSK1_U18_WORDS is the vocabulary of HSK 1 unit 18 (time and events). */
export const HSK1_U18_WORDS = {
  年: { hanzi: '年', pinyin: 'nián', level: 1, gloss: { en: 'year', id: 'tahun' } },
  去年: { hanzi: '去年', pinyin: 'qùnián', level: 1, gloss: { en: 'last year', id: 'tahun lalu' } },
  明年: { hanzi: '明年', pinyin: 'míngnián', level: 1, gloss: { en: 'next year', id: 'tahun depan' } },
  了: { hanzi: '了', pinyin: 'le', level: 1, gloss: { en: '(action done)', id: '(tindakan sudah terjadi)' } },
  没: { hanzi: '没', pinyin: 'méi', level: 1, gloss: { en: "didn't; haven't", id: 'tidak; belum' } },

  新年: { hanzi: '新年', pinyin: 'xīnnián', level: 1, gloss: { en: 'New Year', id: 'Tahun Baru' } },
  半年: { hanzi: '半年', pinyin: 'bàn nián', level: 1, gloss: { en: 'half a year', id: 'setengah tahun' } },
  前天: { hanzi: '前天', pinyin: 'qiántiān', level: 1, gloss: { en: 'the day before yesterday', id: 'kemarin lusa' } },
  后天: { hanzi: '后天', pinyin: 'hòutiān', level: 1, gloss: { en: 'the day after tomorrow', id: 'lusa' } },
  一半: { hanzi: '一半', pinyin: 'yíbàn', level: 1, gloss: { en: 'half (of it)', id: 'setengahnya' } },

  过: { hanzi: '过', pinyin: 'guo', level: 1, gloss: { en: '(have ever done)', id: '(pernah)' } },
  次: { hanzi: '次', pinyin: 'cì', level: 1, gloss: { en: 'time (how many times)', id: 'kali' } },
  上次: { hanzi: '上次', pinyin: 'shàng cì', level: 1, gloss: { en: 'last time', id: 'terakhir kali; waktu itu' } },
  下次: { hanzi: '下次', pinyin: 'xià cì', level: 1, gloss: { en: 'next time', id: 'lain kali' } },
  半天: { hanzi: '半天', pinyin: 'bàntiān', level: 1, gloss: { en: 'half a day; ages', id: 'setengah hari; lama sekali' } },

  正在: { hanzi: '正在', pinyin: 'zhèngzài', level: 1, gloss: { en: 'in the middle of (doing)', id: 'sedang' } },
  正: { hanzi: '正', pinyin: 'zhèng', level: 1, gloss: { en: 'just; right now', id: 'sedang; tepat' } },
  着: { hanzi: '着', pinyin: 'zhe', level: 1, gloss: { en: '(action going on)', id: '(tindakan berlangsung)' } },
  一边: { hanzi: '一边', pinyin: 'yìbiān', level: 1, gloss: { en: 'while (doing two things)', id: 'sambil' } },
  星期日: { hanzi: '星期日', pinyin: 'xīngqīrì', level: 1, gloss: { en: 'Sunday (written)', id: 'hari Minggu (tulisan)' } },

  先: { hanzi: '先', pinyin: 'xiān', level: 1, gloss: { en: 'first', id: 'dulu; pertama' } },
  就: { hanzi: '就', pinyin: 'jiù', level: 1, gloss: { en: 'right away; then', id: 'langsung; segera' } },
  最后: { hanzi: '最后', pinyin: 'zuìhòu', level: 1, gloss: { en: 'finally; in the end', id: 'akhirnya; terakhir' } },
  日: { hanzi: '日', pinyin: 'rì', level: 1, gloss: { en: 'day of the month (written)', id: 'tanggal (tulisan)' } },
  日期: { hanzi: '日期', pinyin: 'rìqī', level: 1, gloss: { en: 'date', id: 'tanggal' } },
} as const satisfies Record<string, WordEntry>;
