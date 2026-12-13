import type { WordEntry } from '../types';

/** HSK2_U9_WORDS is the vocabulary of HSK 2 unit 9 (family stories). */
export const HSK2_U9_WORDS = {
  丈夫: { hanzi: '丈夫', pinyin: 'zhàngfu', level: 2, gloss: { en: 'husband', id: 'suami' } },
  妻子: { hanzi: '妻子', pinyin: 'qīzi', level: 2, gloss: { en: 'wife', id: 'istri' } },
  跟: { hanzi: '跟', pinyin: 'gēn', level: 2, gloss: { en: 'with; and', id: 'dengan; dan' } },
  事情: { hanzi: '事情', pinyin: 'shìqing', level: 2, gloss: { en: 'matter; thing', id: 'hal; urusan' } },
  小时候: { hanzi: '小时候', pinyin: 'xiǎo shíhou', level: 2, gloss: { en: 'in childhood', id: 'waktu kecil' } },
  从小: { hanzi: '从小', pinyin: 'cóngxiǎo', level: 2, gloss: { en: 'since childhood', id: 'sejak kecil' } },
  画: { hanzi: '画', pinyin: 'huà', level: 2, gloss: { en: 'to draw; picture', id: 'menggambar; gambar' } },
  鸟: { hanzi: '鸟', pinyin: 'niǎo', level: 2, gloss: { en: 'bird', id: 'burung' } },
  自己: { hanzi: '自己', pinyin: 'zìjǐ', level: 2, gloss: { en: 'oneself', id: 'sendiri' } },
  为什么: { hanzi: '为什么', pinyin: 'wèi shénme', level: 2, gloss: { en: 'why', id: 'mengapa' } },
  让: { hanzi: '让', pinyin: 'ràng', level: 2, gloss: { en: 'to let; to ask (sb to do)', id: 'menyuruh; membiarkan' } },
  等: { hanzi: '等', pinyin: 'děng', level: 2, gloss: { en: 'to wait', id: 'menunggu' } },
  帮: { hanzi: '帮', pinyin: 'bāng', level: 2, gloss: { en: 'to help', id: 'membantu' } },
  帮忙: { hanzi: '帮忙', pinyin: 'bāng máng', level: 2, gloss: { en: 'to help out; to do a favour', id: 'membantu; menolong' } },
} as const satisfies Record<string, WordEntry>;
