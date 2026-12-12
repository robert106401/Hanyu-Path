import type { WordEntry } from './types';

/**
 * WORDS is the vocabulary used by the prototype, keyed by the word itself.
 * Levels follow the HSK 3.0 syllabus (2025); a teaching researcher should
 * confirm each tag against the official word list before release.
 */
export const WORDS = {
  你好: { hanzi: '你好', pinyin: 'nǐ hǎo', level: 1, gloss: { en: 'hello', id: 'halo' } },
  您: { hanzi: '您', pinyin: 'nín', level: 1, gloss: { en: 'you (polite)', id: 'Anda (sopan)' } },
  好: { hanzi: '好', pinyin: 'hǎo', level: 1, gloss: { en: 'good; well', id: 'baik' } },
  老师: { hanzi: '老师', pinyin: 'lǎoshī', level: 1, gloss: { en: 'teacher', id: 'guru' } },
  再见: { hanzi: '再见', pinyin: 'zàijiàn', level: 1, gloss: { en: 'goodbye', id: 'sampai jumpa' } },

  谢谢: { hanzi: '谢谢', pinyin: 'xièxie', level: 1, gloss: { en: 'thank you', id: 'terima kasih' } },
  不客气: { hanzi: '不客气', pinyin: 'bú kèqi', level: 1, gloss: { en: "you're welcome", id: 'sama-sama' } },
  对不起: { hanzi: '对不起', pinyin: 'duìbuqǐ', level: 1, gloss: { en: 'sorry', id: 'maaf' } },
  没关系: { hanzi: '没关系', pinyin: 'méi guānxi', level: 1, gloss: { en: "it's OK", id: 'tidak apa-apa' } },

  我: { hanzi: '我', pinyin: 'wǒ', level: 1, gloss: { en: 'I; me', id: 'saya' } },
  你: { hanzi: '你', pinyin: 'nǐ', level: 1, gloss: { en: 'you', id: 'kamu' } },
  叫: { hanzi: '叫', pinyin: 'jiào', level: 1, gloss: { en: 'to be called', id: 'bernama' } },
  什么: { hanzi: '什么', pinyin: 'shénme', level: 1, gloss: { en: 'what', id: 'apa' } },
  名字: { hanzi: '名字', pinyin: 'míngzi', level: 1, gloss: { en: 'name', id: 'nama' } },
  是: { hanzi: '是', pinyin: 'shì', level: 1, gloss: { en: 'to be (am/is/are)', id: 'adalah' } },
  吗: { hanzi: '吗', pinyin: 'ma', level: 1, gloss: { en: '(yes/no question)', id: '(partikel tanya)' } },
  呢: { hanzi: '呢', pinyin: 'ne', level: 1, gloss: { en: 'and …? (follow-up)', id: 'bagaimana dengan …?' } },

  学生: { hanzi: '学生', pinyin: 'xuésheng', level: 1, gloss: { en: 'student', id: 'pelajar' } },
  人: { hanzi: '人', pinyin: 'rén', level: 1, gloss: { en: 'person', id: 'orang' } },
  中国: { hanzi: '中国', pinyin: 'Zhōngguó', level: 1, gloss: { en: 'China', id: 'Tiongkok' } },
  不: { hanzi: '不', pinyin: 'bù', level: 1, gloss: { en: 'not', id: 'tidak' } },
  也: { hanzi: '也', pinyin: 'yě', level: 1, gloss: { en: 'also; too', id: 'juga' } },
  很: { hanzi: '很', pinyin: 'hěn', level: 1, gloss: { en: 'very', id: 'sangat' } },
  高兴: { hanzi: '高兴', pinyin: 'gāoxìng', level: 1, gloss: { en: 'glad; happy', id: 'senang' } },
  认识: { hanzi: '认识', pinyin: 'rènshi', level: 1, gloss: { en: 'to get to know', id: 'kenal' } },

  印度尼西亚: {
    hanzi: '印度尼西亚',
    pinyin: 'Yìndùníxīyà',
    level: 1,
    proper: true,
    gloss: { en: 'Indonesia', id: 'Indonesia' },
  },
  丽娜: { hanzi: '丽娜', pinyin: 'Lìnà', level: 1, proper: true, gloss: { en: 'Rina (name)', id: 'Rina (nama)' } },
  李明: { hanzi: '李明', pinyin: 'Lǐ Míng', level: 1, proper: true, gloss: { en: 'Li Ming (name)', id: 'Li Ming (nama)' } },
} as const satisfies Record<string, WordEntry>;

/** WordId is any key of the vocabulary list, checked at compile time. */
export type WordId = keyof typeof WORDS;

/** getWord returns a word entry widened to the shared WordEntry shape. */
export const getWord = (id: WordId): WordEntry => WORDS[id];
