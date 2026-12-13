import type { WordEntry } from '../types';

/** HSK2_U2_WORDS is the vocabulary of HSK 2 unit 2 (study & exams). */
export const HSK2_U2_WORDS = {
  考试: { hanzi: '考试', pinyin: 'kǎoshì', level: 2, gloss: { en: 'exam; to take an exam', id: 'ujian' } },
  考: { hanzi: '考', pinyin: 'kǎo', level: 2, gloss: { en: 'to test; to sit (an exam)', id: 'menguji; mengikuti ujian' } },
  准备: { hanzi: '准备', pinyin: 'zhǔnbèi', level: 2, gloss: { en: 'to prepare', id: 'mempersiapkan' } },
  题: { hanzi: '题', pinyin: 'tí', level: 2, gloss: { en: 'question (in a test); exercise', id: 'soal' } },
  笔: { hanzi: '笔', pinyin: 'bǐ', level: 2, gloss: { en: 'pen; pencil', id: 'pena; pensil' } },
  词: { hanzi: '词', pinyin: 'cí', level: 2, gloss: { en: 'word', id: 'kata' } },
  意思: { hanzi: '意思', pinyin: 'yìsi', level: 2, gloss: { en: 'meaning', id: 'arti' } },
  懂: { hanzi: '懂', pinyin: 'dǒng', level: 2, gloss: { en: 'to understand', id: 'mengerti' } },
  错: { hanzi: '错', pinyin: 'cuò', level: 2, gloss: { en: 'wrong; mistaken', id: 'salah' } },
  本子: { hanzi: '本子', pinyin: 'běnzi', level: 2, gloss: { en: 'notebook', id: 'buku tulis' } },
  别: { hanzi: '别', pinyin: 'bié', level: 2, gloss: { en: "don't", id: 'jangan' } },
  忘: { hanzi: '忘', pinyin: 'wàng', level: 2, gloss: { en: 'to forget', id: 'lupa' } },
  记得: { hanzi: '记得', pinyin: 'jìde', level: 2, gloss: { en: 'to remember', id: 'ingat' } },
  书包: { hanzi: '书包', pinyin: 'shūbāo', level: 2, gloss: { en: 'school bag', id: 'tas sekolah' } },
  高中: { hanzi: '高中', pinyin: 'gāozhōng', level: 2, gloss: { en: 'senior high school', id: 'SMA' } },
  教: { hanzi: '教', pinyin: 'jiāo', level: 2, gloss: { en: 'to teach', id: 'mengajar' } },
  有意思: { hanzi: '有意思', pinyin: 'yǒu yìsi', level: 2, gloss: { en: 'interesting; fun', id: 'menarik' } },
  没意思: { hanzi: '没意思', pinyin: 'méi yìsi', level: 2, gloss: { en: 'boring', id: 'membosankan' } },
} as const satisfies Record<string, WordEntry>;
