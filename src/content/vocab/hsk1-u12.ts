import type { WordEntry } from '../types';

/** HSK1_U12_WORDS is the vocabulary of HSK 1 unit 12 (in class), all on the 2025 HSK 3.0 level-1 list. */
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

  读: { hanzi: '读', pinyin: 'dú', level: 1, gloss: { en: 'to read (aloud)', id: 'membaca' } },
  字: { hanzi: '字', pinyin: 'zì', level: 1, gloss: { en: 'character; word', id: 'huruf; aksara' } },
  汉字: { hanzi: '汉字', pinyin: 'Hànzì', level: 1, gloss: { en: 'Chinese character', id: 'aksara Han' } },
  写: { hanzi: '写', pinyin: 'xiě', level: 1, gloss: { en: 'to write', id: 'menulis' } },

  说: { hanzi: '说', pinyin: 'shuō', level: 1, gloss: { en: 'to speak; to say', id: 'berbicara; berkata' } },
  听: { hanzi: '听', pinyin: 'tīng', level: 1, gloss: { en: 'to listen', id: 'mendengar' } },
  问: { hanzi: '问', pinyin: 'wèn', level: 1, gloss: { en: 'to ask', id: 'bertanya' } },
  不要: { hanzi: '不要', pinyin: 'bú yào', level: 1, gloss: { en: "don't", id: 'jangan' } },
  说话: { hanzi: '说话', pinyin: 'shuō huà', level: 1, gloss: { en: 'to talk', id: 'berbicara; mengobrol' } },
  大家: { hanzi: '大家', pinyin: 'dàjiā', level: 1, gloss: { en: 'everyone', id: 'semua orang' } },
  问题: { hanzi: '问题', pinyin: 'wèntí', level: 1, gloss: { en: 'question', id: 'pertanyaan' } },
  知道: { hanzi: '知道', pinyin: 'zhīdào', level: 1, gloss: { en: 'to know (a fact)', id: 'tahu' } },
  对: { hanzi: '对', pinyin: 'duì', level: 1, gloss: { en: 'right, correct; to (someone)', id: 'benar; kepada (seseorang)' } },

  下课: { hanzi: '下课', pinyin: 'xià kè', level: 1, gloss: { en: 'class is over', id: 'pelajaran selesai' } },
} as const satisfies Record<string, WordEntry>;
