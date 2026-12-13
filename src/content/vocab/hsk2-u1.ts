import type { WordEntry } from '../types';

/** HSK2_U1_WORDS is the vocabulary of HSK 2 unit 1 (new term & names). */
export const HSK2_U1_WORDS = {
  开学: {
    hanzi: '开学',
    pinyin: 'kāixué',
    level: 2,
    gloss: { en: 'term starts; to start school', id: 'mulai sekolah; awal semester' },
  },
  教室: { hanzi: '教室', pinyin: 'jiàoshì', level: 2, gloss: { en: 'classroom', id: 'ruang kelas' } },
  班: { hanzi: '班', pinyin: 'bān', level: 2, gloss: { en: 'class (group of students)', id: 'kelas (rombongan belajar)' } },
  间: { hanzi: '间', pinyin: 'jiān', level: 2, gloss: { en: '(measure word for rooms)', id: '(kata bilangan untuk ruangan)' } },
  位: {
    hanzi: '位',
    pinyin: 'wèi',
    level: 2,
    gloss: { en: '(polite measure word for people)', id: '(kata bilangan sopan untuk orang)' },
  },
  姓: { hanzi: '姓', pinyin: 'xìng', level: 2, gloss: { en: 'surname; to be surnamed', id: 'nama keluarga; bermarga' } },
  高: { hanzi: '高', pinyin: 'gāo', level: 2, gloss: { en: 'tall; high (also a surname)', id: 'tinggi (juga nama marga)' } },
  王: { hanzi: '王', pinyin: 'Wáng', level: 1, proper: true, gloss: { en: 'Wang (surname)', id: 'Wang (marga)' } },
  姓名: { hanzi: '姓名', pinyin: 'xìngmíng', level: 2, gloss: { en: 'full name (on forms)', id: 'nama lengkap (di formulir)' } },
  名: {
    hanzi: '名',
    pinyin: 'míng',
    level: 2,
    gloss: { en: '(measure word for students, members)', id: '(kata bilangan untuk siswa, anggota)' },
  },
  介绍: { hanzi: '介绍', pinyin: 'jièshào', level: 2, gloss: { en: 'to introduce', id: 'memperkenalkan' } },
  个子: { hanzi: '个子', pinyin: 'gèzi', level: 2, gloss: { en: 'height; build', id: 'tinggi badan; perawakan' } },
  长: { hanzi: '长', pinyin: 'cháng', level: 2, gloss: { en: 'long', id: 'panjang' } },
  眼睛: { hanzi: '眼睛', pinyin: 'yǎnjing', level: 2, gloss: { en: 'eye', id: 'mata' } },
  头: { hanzi: '头', pinyin: 'tóu', level: 2, gloss: { en: 'head', id: 'kepala' } },
  爷爷: { hanzi: '爷爷', pinyin: 'yéye', level: 2, gloss: { en: 'grandpa', id: 'kakek' } },
  奶奶: { hanzi: '奶奶', pinyin: 'nǎinai', level: 2, gloss: { en: 'grandma', id: 'nenek' } },
  男孩儿: { hanzi: '男孩儿', pinyin: 'nánháir', level: 2, gloss: { en: 'boy', id: 'anak laki-laki' } },
  女孩儿: { hanzi: '女孩儿', pinyin: 'nǚháir', level: 2, gloss: { en: 'girl', id: 'anak perempuan' } },
  小孩儿: { hanzi: '小孩儿', pinyin: 'xiǎoháir', level: 2, gloss: { en: 'child; kid', id: 'anak kecil' } },
} as const satisfies Record<string, WordEntry>;
