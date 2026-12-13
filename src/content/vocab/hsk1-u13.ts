import type { WordEntry } from '../types';

/** HSK1_U13_WORDS is the vocabulary of HSK 1 unit 13 (campus life). */
export const HSK1_U13_WORDS = {
  大学: { hanzi: '大学', pinyin: 'dàxué', level: 1, gloss: { en: 'university', id: 'universitas' } },
  大学生: { hanzi: '大学生', pinyin: 'dàxuéshēng', level: 1, gloss: { en: 'university student', id: 'mahasiswa' } },
  中学: { hanzi: '中学', pinyin: 'zhōngxué', level: 1, gloss: { en: 'secondary school', id: 'sekolah menengah' } },
  中学生: {
    hanzi: '中学生',
    pinyin: 'zhōngxuéshēng',
    level: 1,
    gloss: { en: 'secondary school student', id: 'siswa sekolah menengah' },
  },
  小学: { hanzi: '小学', pinyin: 'xiǎoxué', level: 1, gloss: { en: 'primary school', id: 'sekolah dasar' } },
  小学生: { hanzi: '小学生', pinyin: 'xiǎoxuéshēng', level: 1, gloss: { en: 'primary school pupil', id: 'murid SD' } },

  学院: { hanzi: '学院', pinyin: 'xuéyuàn', level: 1, gloss: { en: 'college; faculty', id: 'fakultas; akademi' } },
  教学楼: { hanzi: '教学楼', pinyin: 'jiàoxuélóu', level: 1, gloss: { en: 'classroom building', id: 'gedung kuliah' } },
  图书馆: { hanzi: '图书馆', pinyin: 'túshūguǎn', level: 1, gloss: { en: 'library', id: 'perpustakaan' } },
  书店: { hanzi: '书店', pinyin: 'shūdiàn', level: 1, gloss: { en: 'bookshop', id: 'toko buku' } },
  读书: { hanzi: '读书', pinyin: 'dú shū', level: 1, gloss: { en: 'to read; to study', id: 'membaca buku; belajar' } },

  知道: { hanzi: '知道', pinyin: 'zhīdào', level: 1, gloss: { en: 'to know (a fact)', id: 'tahu' } },
  教: { hanzi: '教', pinyin: 'jiāo', level: 1, gloss: { en: 'to teach', id: 'mengajar' } },
  说话: { hanzi: '说话', pinyin: 'shuō huà', level: 1, gloss: { en: 'to talk; to speak', id: 'berbicara' } },
  知识: { hanzi: '知识', pinyin: 'zhīshi', level: 1, gloss: { en: 'knowledge', id: 'pengetahuan' } },

  记: { hanzi: '记', pinyin: 'jì', level: 1, gloss: { en: 'to remember; to note down', id: 'mengingat; mencatat' } },
  记得: { hanzi: '记得', pinyin: 'jìde', level: 1, gloss: { en: 'to remember', id: 'ingat' } },
  记住: {
    hanzi: '记住',
    pinyin: 'jìzhù',
    level: 1,
    gloss: { en: 'to memorise; to keep in mind', id: 'menghafal; mengingat baik-baik' },
  },
  忘: { hanzi: '忘', pinyin: 'wàng', level: 1, gloss: { en: 'to forget', id: 'lupa' } },
  忘记: { hanzi: '忘记', pinyin: 'wàngjì', level: 1, gloss: { en: 'to forget', id: 'melupakan' } },

  考: { hanzi: '考', pinyin: 'kǎo', level: 1, gloss: { en: 'to take a test (in)', id: 'ujian; menguji' } },
  考试: { hanzi: '考试', pinyin: 'kǎoshì', level: 1, gloss: { en: 'exam; to take an exam', id: 'ujian' } },
  准备: { hanzi: '准备', pinyin: 'zhǔnbèi', level: 1, gloss: { en: 'to prepare', id: 'menyiapkan; bersiap' } },
} as const satisfies Record<string, WordEntry>;
