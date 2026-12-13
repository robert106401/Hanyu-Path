import type { WordEntry } from '../types';

/** HSK1_U8_WORDS is the vocabulary of HSK 1 unit 8, a day in Rina's life. */
export const HSK1_U8_WORDS = {
  早上: { hanzi: '早上', pinyin: 'zǎoshang', level: 1, gloss: { en: 'early morning', id: 'pagi hari' } },
  起床: { hanzi: '起床', pinyin: 'qǐ chuáng', level: 1, gloss: { en: 'to get up (out of bed)', id: 'bangun tidur' } },
  起: { hanzi: '起', pinyin: 'qǐ', level: 1, gloss: { en: 'to get up (short for 起床)', id: 'bangun' } },
  起来: { hanzi: '起来', pinyin: 'qǐlai', level: 1, gloss: { en: 'to get up; to rise', id: 'bangun; berdiri' } },
  早: { hanzi: '早', pinyin: 'zǎo', level: 1, gloss: { en: 'early; good morning!', id: 'pagi-pagi; selamat pagi!' } },
  早饭: { hanzi: '早饭', pinyin: 'zǎofàn', level: 1, gloss: { en: 'breakfast', id: 'sarapan' } },

  上学: { hanzi: '上学', pinyin: 'shàng xué', level: 1, gloss: { en: 'to go to school', id: 'berangkat sekolah' } },
  放学: { hanzi: '放学', pinyin: 'fàng xué', level: 1, gloss: { en: 'to finish school for the day', id: 'pulang sekolah' } },
  上班: { hanzi: '上班', pinyin: 'shàng bān', level: 1, gloss: { en: 'to go to work', id: 'berangkat kerja' } },
  下班: { hanzi: '下班', pinyin: 'xià bān', level: 1, gloss: { en: 'to finish work', id: 'pulang kerja' } },
  时候: { hanzi: '时候', pinyin: 'shíhou', level: 1, gloss: { en: '(point in) time; when', id: 'waktu; saat' } },
  差: { hanzi: '差', pinyin: 'chà', level: 1, gloss: { en: 'to (before the hour); short of', id: 'kurang (waktu)' } },

  中午: { hanzi: '中午', pinyin: 'zhōngwǔ', level: 1, gloss: { en: 'noon; midday', id: 'tengah hari' } },
  午饭: { hanzi: '午饭', pinyin: 'wǔfàn', level: 1, gloss: { en: 'lunch', id: 'makan siang' } },
  休息: { hanzi: '休息', pinyin: 'xiūxi', level: 1, gloss: { en: 'to rest; to have a break', id: 'istirahat' } },
  一会儿: { hanzi: '一会儿', pinyin: 'yíhuìr', level: 1, gloss: { en: 'a little while', id: 'sebentar' } },
  睡: { hanzi: '睡', pinyin: 'shuì', level: 1, gloss: { en: 'to sleep', id: 'tidur' } },
  小时: { hanzi: '小时', pinyin: 'xiǎoshí', level: 1, gloss: { en: 'hour', id: 'jam (lamanya)' } },

  忙: { hanzi: '忙', pinyin: 'máng', level: 1, gloss: { en: 'busy', id: 'sibuk' } },
  累: { hanzi: '累', pinyin: 'lèi', level: 1, gloss: { en: 'tired', id: 'lelah' } },
  太: { hanzi: '太', pinyin: 'tài', level: 1, gloss: { en: 'too; so (very)', id: 'terlalu; sangat' } },
  了: {
    hanzi: '了',
    pinyin: 'le',
    level: 1,
    gloss: { en: '(particle: change; completion)', id: '(partikel: perubahan; selesai)' },
  },
  时间: { hanzi: '时间', pinyin: 'shíjiān', level: 1, gloss: { en: '(free) time', id: 'waktu' } },

  晚上: { hanzi: '晚上', pinyin: 'wǎnshang', level: 1, gloss: { en: 'evening; night', id: 'malam hari' } },
  晚饭: { hanzi: '晚饭', pinyin: 'wǎnfàn', level: 1, gloss: { en: 'dinner', id: 'makan malam' } },
  晚: { hanzi: '晚', pinyin: 'wǎn', level: 1, gloss: { en: 'late', id: 'larut; terlambat' } },
  洗: { hanzi: '洗', pinyin: 'xǐ', level: 1, gloss: { en: 'to wash', id: 'mencuci' } },
  洗手间: { hanzi: '洗手间', pinyin: 'xǐshǒujiān', level: 1, gloss: { en: 'restroom; toilet', id: 'toilet; kamar kecil' } },
  睡觉: { hanzi: '睡觉', pinyin: 'shuì jiào', level: 1, gloss: { en: 'to sleep; to go to bed', id: 'tidur' } },
} as const satisfies Record<string, WordEntry>;
