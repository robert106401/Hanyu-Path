import type { WordEntry } from '../types';

/** HSK4_U17_WORDS is the vocabulary of HSK 4 unit 17 (Mid-Autumn & festivals); every word is 2025 level 4. */
export const HSK4_U17_WORDS = {
  月饼: { hanzi: '月饼', pinyin: 'yuèbing', level: 4, gloss: { en: 'mooncake', id: 'kue bulan' } },
  庆祝: { hanzi: '庆祝', pinyin: 'qìngzhù', level: 4, gloss: { en: 'to celebrate', id: 'merayakan' } },
  亮: { hanzi: '亮', pinyin: 'liàng', level: 4, gloss: { en: 'bright', id: 'terang' } },
  挂: { hanzi: '挂', pinyin: 'guà', level: 4, gloss: { en: 'to hang (up)', id: 'menggantung' } },
  猜: { hanzi: '猜', pinyin: 'cāi', level: 4, gloss: { en: 'to guess', id: 'menebak' } },
  敲: { hanzi: '敲', pinyin: 'qiāo', level: 4, gloss: { en: 'to knock', id: 'mengetuk' } },
  亲戚: { hanzi: '亲戚', pinyin: 'qīnqi', level: 4, gloss: { en: 'relative (family)', id: 'kerabat; saudara' } },
  老家: { hanzi: '老家', pinyin: 'lǎojiā', level: 4, gloss: { en: 'family home (where the family comes from)', id: 'rumah asal keluarga' } },
  孙子: { hanzi: '孙子', pinyin: 'sūnzi', level: 4, gloss: { en: 'grandson', id: 'cucu laki-laki' } },
  孙女: { hanzi: '孙女', pinyin: 'sūnnǚ', level: 4, gloss: { en: 'granddaughter', id: 'cucu perempuan' } },
  兄弟: { hanzi: '兄弟', pinyin: 'xiōngdì', level: 4, gloss: { en: 'brothers', id: 'saudara laki-laki' } },
  家乡: { hanzi: '家乡', pinyin: 'jiāxiāng', level: 4, gloss: { en: 'hometown; home region', id: 'kampung halaman' } },
  民族: { hanzi: '民族', pinyin: 'mínzú', level: 4, gloss: { en: 'ethnic group', id: 'suku bangsa' } },
  节假日: { hanzi: '节假日', pinyin: 'jiéjiàrì', level: 4, gloss: { en: 'public holidays and festivals', id: 'hari libur dan hari raya' } },
  假日: { hanzi: '假日', pinyin: 'jiàrì', level: 4, gloss: { en: 'day off; holiday', id: 'hari libur' } },
  红包: { hanzi: '红包', pinyin: 'hóngbāo', level: 4, gloss: { en: 'red envelope (gift money)', id: 'angpau' } },
  年底: { hanzi: '年底', pinyin: 'niándǐ', level: 4, gloss: { en: 'end of the year', id: 'akhir tahun' } },
  月份: { hanzi: '月份', pinyin: 'yuèfèn', level: 4, gloss: { en: 'month (of the year)', id: 'bulan (dalam setahun)' } },
  末: { hanzi: '末', pinyin: 'mò', level: 4, gloss: { en: 'end (of a period)', id: 'akhir (suatu masa)' } },
  到来: { hanzi: '到来', pinyin: 'dàolái', level: 4, gloss: { en: 'to arrive; arrival', id: 'tiba; kedatangan' } },
} as const satisfies Record<string, WordEntry>;
