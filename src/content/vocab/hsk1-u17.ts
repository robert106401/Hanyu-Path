import type { WordEntry } from '../types';

/** HSK1_U17_WORDS is the vocabulary of HSK 1 unit 17: people, family and how to address them. */
export const HSK1_U17_WORDS = {
  谁: { hanzi: '谁', pinyin: 'shéi', level: 1, gloss: { en: 'who', id: 'siapa' } },
  我们: { hanzi: '我们', pinyin: 'wǒmen', level: 1, gloss: { en: 'we; us', id: 'kami; kita' } },
  你们: { hanzi: '你们', pinyin: 'nǐmen', level: 1, gloss: { en: 'you (plural)', id: 'kalian' } },
  他们: { hanzi: '他们', pinyin: 'tāmen', level: 1, gloss: { en: 'they (men or mixed)', id: 'mereka (laki-laki/campuran)' } },
  她们: { hanzi: '她们', pinyin: 'tāmen', level: 1, gloss: { en: 'they (women)', id: 'mereka (perempuan)' } },

  家人: { hanzi: '家人', pinyin: 'jiārén', level: 1, gloss: { en: 'family members', id: 'anggota keluarga' } },
  家里: { hanzi: '家里', pinyin: 'jiāli', level: 1, gloss: { en: 'at home; in the family', id: 'di rumah; dalam keluarga' } },
  爷爷: { hanzi: '爷爷', pinyin: 'yéye', level: 1, gloss: { en: "grandpa (dad's father)", id: 'kakek (dari ayah)' } },
  奶奶: { hanzi: '奶奶', pinyin: 'nǎinai', level: 1, gloss: { en: "grandma (dad's mother)", id: 'nenek (dari ayah)' } },
  儿子: { hanzi: '儿子', pinyin: 'érzi', level: 1, gloss: { en: 'son', id: 'putra' } },
  女儿: { hanzi: '女儿', pinyin: "nǚ'ér", level: 1, gloss: { en: 'daughter', id: 'putri' } },

  男: { hanzi: '男', pinyin: 'nán', level: 1, gloss: { en: 'male', id: 'laki-laki' } },
  女: { hanzi: '女', pinyin: 'nǚ', level: 1, gloss: { en: 'female', id: 'perempuan' } },
  孩子: { hanzi: '孩子', pinyin: 'háizi', level: 1, gloss: { en: 'child; children', id: 'anak' } },
  男孩儿: { hanzi: '男孩儿', pinyin: 'nánháir', level: 1, gloss: { en: 'boy', id: 'anak laki-laki' } },
  女孩儿: { hanzi: '女孩儿', pinyin: 'nǚháir', level: 1, gloss: { en: 'girl', id: 'anak perempuan' } },
  小孩儿: { hanzi: '小孩儿', pinyin: 'xiǎoháir', level: 1, gloss: { en: 'little kid', id: 'anak kecil' } },

  介绍: { hanzi: '介绍', pinyin: 'jièshào', level: 1, gloss: { en: 'to introduce', id: 'memperkenalkan' } },
  男生: { hanzi: '男生', pinyin: 'nánshēng', level: 1, gloss: { en: 'male student; guy', id: 'siswa laki-laki' } },
  女生: { hanzi: '女生', pinyin: 'nǚshēng', level: 1, gloss: { en: 'female student; girl', id: 'siswi' } },
  小朋友: {
    hanzi: '小朋友',
    pinyin: 'xiǎopéngyou',
    level: 1,
    gloss: { en: 'kid (friendly way to say)', id: 'adik kecil (sapaan anak)' },
  },
  老人: { hanzi: '老人', pinyin: 'lǎorén', level: 1, gloss: { en: 'elderly person', id: 'lansia' } },
  老: { hanzi: '老', pinyin: 'lǎo', level: 1, gloss: { en: 'old', id: 'tua' } },

  先生: { hanzi: '先生', pinyin: 'xiānsheng', level: 1, gloss: { en: 'Mr.; sir', id: 'Bapak; Tuan' } },
  小姐: { hanzi: '小姐', pinyin: 'xiǎojiě', level: 1, gloss: { en: 'Miss; Ms.', id: 'Nona' } },
  男人: { hanzi: '男人', pinyin: 'nánrén', level: 1, gloss: { en: 'man', id: 'pria' } },
  女人: { hanzi: '女人', pinyin: 'nǚrén', level: 1, gloss: { en: 'woman', id: 'wanita' } },
  男朋友: { hanzi: '男朋友', pinyin: 'nán péngyou', level: 1, gloss: { en: 'boyfriend', id: 'pacar (laki-laki)' } },
  女朋友: { hanzi: '女朋友', pinyin: 'nǚ péngyou', level: 1, gloss: { en: 'girlfriend', id: 'pacar (perempuan)' } },

  这些: { hanzi: '这些', pinyin: 'zhèxiē', level: 1, gloss: { en: 'these', id: 'ini (lebih dari satu)' } },
  那些: { hanzi: '那些', pinyin: 'nàxiē', level: 1, gloss: { en: 'those', id: 'itu (lebih dari satu)' } },
  哪: { hanzi: '哪', pinyin: 'nǎ', level: 1, gloss: { en: 'which', id: 'mana' } },
  哪些: { hanzi: '哪些', pinyin: 'nǎxiē', level: 1, gloss: { en: 'which ones', id: 'yang mana saja' } },
  别人: { hanzi: '别人', pinyin: 'biérén', level: 1, gloss: { en: 'other people', id: 'orang lain' } },
} as const satisfies Record<string, WordEntry>;
