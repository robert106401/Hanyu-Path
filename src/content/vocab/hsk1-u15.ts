import type { WordEntry } from '../types';

/** HSK1_U15_WORDS is the vocabulary of HSK 1 unit 15: people, schools and work (2025 syllabus, level 1 only). */
export const HSK1_U15_WORDS = {
  谁: { hanzi: '谁', pinyin: 'shéi', level: 1, gloss: { en: 'who', id: 'siapa' } },
  我们: { hanzi: '我们', pinyin: 'wǒmen', level: 1, gloss: { en: 'we; us', id: 'kami; kita' } },
  你们: { hanzi: '你们', pinyin: 'nǐmen', level: 1, gloss: { en: 'you (plural)', id: 'kalian' } },
  他们: { hanzi: '他们', pinyin: 'tāmen', level: 1, gloss: { en: 'they (men or mixed)', id: 'mereka (laki-laki/campuran)' } },
  她们: { hanzi: '她们', pinyin: 'tāmen', level: 1, gloss: { en: 'they (women)', id: 'mereka (perempuan)' } },

  家人: { hanzi: '家人', pinyin: 'jiārén', level: 1, gloss: { en: 'family members', id: 'anggota keluarga' } },
  孩子: { hanzi: '孩子', pinyin: 'háizi', level: 1, gloss: { en: 'child; children', id: 'anak' } },
  儿子: { hanzi: '儿子', pinyin: 'érzi', level: 1, gloss: { en: 'son', id: 'putra' } },
  女儿: { hanzi: '女儿', pinyin: "nǚ'ér", level: 1, gloss: { en: 'daughter', id: 'putri' } },
  男: { hanzi: '男', pinyin: 'nán', level: 1, gloss: { en: 'male', id: 'laki-laki' } },
  女: { hanzi: '女', pinyin: 'nǚ', level: 1, gloss: { en: 'female', id: 'perempuan' } },

  小学: { hanzi: '小学', pinyin: 'xiǎoxué', level: 1, gloss: { en: 'primary school', id: 'sekolah dasar (SD)' } },
  小学生: { hanzi: '小学生', pinyin: 'xiǎoxuéshēng', level: 1, gloss: { en: 'primary school pupil', id: 'murid SD' } },
  中学: { hanzi: '中学', pinyin: 'zhōngxué', level: 1, gloss: { en: 'secondary school', id: 'sekolah menengah' } },
  中学生: {
    hanzi: '中学生',
    pinyin: 'zhōngxuéshēng',
    level: 1,
    gloss: { en: 'secondary school student', id: 'siswa sekolah menengah' },
  },
  大学: { hanzi: '大学', pinyin: 'dàxué', level: 1, gloss: { en: 'university', id: 'universitas' } },
  大学生: { hanzi: '大学生', pinyin: 'dàxuéshēng', level: 1, gloss: { en: 'university student', id: 'mahasiswa' } },

  公司: { hanzi: '公司', pinyin: 'gōngsī', level: 1, gloss: { en: 'company', id: 'perusahaan' } },
  国: { hanzi: '国', pinyin: 'guó', level: 1, gloss: { en: 'country', id: 'negara' } },
  哪: { hanzi: '哪', pinyin: 'nǎ', level: 1, gloss: { en: 'which', id: 'mana' } },
  先生: { hanzi: '先生', pinyin: 'xiānsheng', level: 1, gloss: { en: 'Mr.; sir', id: 'Bapak; Tuan' } },
  女士: { hanzi: '女士', pinyin: 'nǚshì', level: 1, gloss: { en: 'Ms.; madam', id: 'Ibu (sapaan sopan)' } },

  小朋友: {
    hanzi: '小朋友',
    pinyin: 'xiǎopéngyǒu',
    level: 1,
    gloss: { en: 'kid (friendly way to say)', id: 'adik kecil (sapaan anak)' },
  },
  男朋友: { hanzi: '男朋友', pinyin: 'nán péngyou', level: 1, gloss: { en: 'boyfriend', id: 'pacar (laki-laki)' } },
  女朋友: { hanzi: '女朋友', pinyin: 'nǚ péngyou', level: 1, gloss: { en: 'girlfriend', id: 'pacar (perempuan)' } },

  这些: { hanzi: '这些', pinyin: 'zhèxiē', level: 1, gloss: { en: 'these', id: 'ini (lebih dari satu)' } },
  那些: { hanzi: '那些', pinyin: 'nàxiē', level: 1, gloss: { en: 'those', id: 'itu (lebih dari satu)' } },
  哪些: { hanzi: '哪些', pinyin: 'nǎxiē', level: 1, gloss: { en: 'which ones', id: 'yang mana saja' } },
  些: { hanzi: '些', pinyin: 'xiē', level: 1, gloss: { en: 'some; a few', id: 'beberapa' } },
  有的: { hanzi: '有的', pinyin: 'yǒude', level: 1, gloss: { en: 'some (of them)', id: 'sebagian' } },
  有些: { hanzi: '有些', pinyin: 'yǒuxiē', level: 1, gloss: { en: 'some; certain', id: 'ada yang; beberapa' } },
} as const satisfies Record<string, WordEntry>;
