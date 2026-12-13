import type { WordEntry } from '../types';

/** HSK1_U12_WORDS is the vocabulary of HSK 1 unit 12 (in class): lessons, reading, writing and classroom talk. */
export const HSK1_U12_WORDS = {
  汉语: { hanzi: '汉语', pinyin: 'Hànyǔ', level: 1, gloss: { en: 'Chinese (language)', id: 'bahasa Mandarin' } },
  学: { hanzi: '学', pinyin: 'xué', level: 1, gloss: { en: 'to learn', id: 'belajar' } },
  中文: {
    hanzi: '中文',
    pinyin: 'Zhōngwén',
    level: 1,
    gloss: { en: 'Chinese (spoken and written)', id: 'bahasa Tionghoa (lisan dan tulisan)' },
  },
  学习: { hanzi: '学习', pinyin: 'xuéxí', level: 1, gloss: { en: 'to study', id: 'belajar; menuntut ilmu' } },
  同学: { hanzi: '同学', pinyin: 'tóngxué', level: 1, gloss: { en: 'classmate', id: 'teman sekelas' } },

  课: { hanzi: '课', pinyin: 'kè', level: 1, gloss: { en: 'class; lesson', id: 'pelajaran' } },
  第: { hanzi: '第', pinyin: 'dì', level: 1, gloss: { en: '(ordinal: No. …)', id: '(penanda urutan: ke-…)' } },
  第二: { hanzi: '第二', pinyin: 'dì èr', level: 1, gloss: { en: 'second', id: 'kedua' } },
  页: { hanzi: '页', pinyin: 'yè', level: 1, gloss: { en: 'page', id: 'halaman' } },
  课本: { hanzi: '课本', pinyin: 'kèběn', level: 1, gloss: { en: 'textbook', id: 'buku pelajaran' } },

  课文: { hanzi: '课文', pinyin: 'kèwén', level: 1, gloss: { en: 'text (of a lesson)', id: 'teks bacaan' } },
  读: { hanzi: '读', pinyin: 'dú', level: 1, gloss: { en: 'to read (aloud)', id: 'membaca' } },
  字: { hanzi: '字', pinyin: 'zì', level: 1, gloss: { en: 'character; word', id: 'huruf; aksara' } },
  汉字: { hanzi: '汉字', pinyin: 'Hànzì', level: 1, gloss: { en: 'Chinese character', id: 'aksara Han' } },
  写: { hanzi: '写', pinyin: 'xiě', level: 1, gloss: { en: 'to write', id: 'menulis' } },

  说: { hanzi: '说', pinyin: 'shuō', level: 1, gloss: { en: 'to speak; to say', id: 'berbicara; berkata' } },
  听: { hanzi: '听', pinyin: 'tīng', level: 1, gloss: { en: 'to listen', id: 'mendengar' } },
  问: { hanzi: '问', pinyin: 'wèn', level: 1, gloss: { en: 'to ask', id: 'bertanya' } },
  回答: { hanzi: '回答', pinyin: 'huídá', level: 1, gloss: { en: 'to answer', id: 'menjawab' } },
  听写: { hanzi: '听写', pinyin: 'tīngxiě', level: 1, gloss: { en: 'dictation', id: 'dikte' } },

  难: { hanzi: '难', pinyin: 'nán', level: 1, gloss: { en: 'difficult', id: 'sulit' } },
  明白: { hanzi: '明白', pinyin: 'míngbai', level: 1, gloss: { en: 'to understand', id: 'mengerti' } },
  认真: { hanzi: '认真', pinyin: 'rènzhēn', level: 1, gloss: { en: 'serious; hard-working', id: 'tekun; sungguh-sungguh' } },
  班: { hanzi: '班', pinyin: 'bān', level: 1, gloss: { en: 'class (group of students)', id: 'kelas (rombongan belajar)' } },
  下课: { hanzi: '下课', pinyin: 'xià kè', level: 1, gloss: { en: 'class is over', id: 'pelajaran selesai' } },
} as const satisfies Record<string, WordEntry>;
