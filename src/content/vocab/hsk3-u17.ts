import type { WordEntry } from '../types';

/** HSK3_U17_WORDS is the vocabulary of HSK 3 unit 17 (life as an international student); every word is 2025 level 3. */
export const HSK3_U17_WORDS = {
  校园: { hanzi: '校园', pinyin: 'xiàoyuán', level: 3, gloss: { en: 'campus', id: 'kampus' } },
  留学生: { hanzi: '留学生', pinyin: 'liúxuéshēng', level: 3, gloss: { en: 'international student', id: 'mahasiswa asing' } },
  咱们: { hanzi: '咱们', pinyin: 'zánmen', level: 3, gloss: { en: 'we; us (you and I)', id: 'kita' } },
  别人: { hanzi: '别人', pinyin: 'biérén', level: 3, gloss: { en: 'other people', id: 'orang lain' } },
  其他: { hanzi: '其他', pinyin: 'qítā', level: 3, gloss: { en: 'other; the rest', id: 'yang lain; lainnya' } },
  生活: { hanzi: '生活', pinyin: 'shēnghuó', level: 3, gloss: { en: 'life; to live', id: 'kehidupan; hidup' } },
  习惯: { hanzi: '习惯', pinyin: 'xíguàn', level: 3, gloss: { en: 'to be used to; habit', id: 'terbiasa; kebiasaan' } },
  感到: { hanzi: '感到', pinyin: 'gǎndào', level: 3, gloss: { en: 'to feel', id: 'merasa' } },
  其实: { hanzi: '其实', pinyin: 'qíshí', level: 3, gloss: { en: 'actually; in fact', id: 'sebenarnya' } },
  常: { hanzi: '常', pinyin: 'cháng', level: 3, gloss: { en: 'often', id: 'sering' } },
  久: { hanzi: '久', pinyin: 'jiǔ', level: 3, gloss: { en: 'long (of time)', id: 'lama' } },
  好久: { hanzi: '好久', pinyin: 'hǎojiǔ', level: 3, gloss: { en: 'a long time', id: 'lama sekali' } },
  见面: { hanzi: '见面', pinyin: 'jiànmiàn', level: 3, gloss: { en: 'to meet (each other)', id: 'bertemu' } },
  遇见: { hanzi: '遇见', pinyin: 'yùjiàn', level: 3, gloss: { en: 'to run into', id: 'bertemu tanpa sengaja' } },
  分开: { hanzi: '分开', pinyin: 'fēnkāi', level: 3, gloss: { en: 'to part; to separate', id: 'berpisah; memisahkan' } },
  聊: { hanzi: '聊', pinyin: 'liáo', level: 3, gloss: { en: 'to chat (about)', id: 'mengobrolkan' } },
  聊天儿: { hanzi: '聊天儿', pinyin: 'liáotiānr', level: 3, gloss: { en: 'to have a chat', id: 'mengobrol' } },
  认为: { hanzi: '认为', pinyin: 'rènwéi', level: 3, gloss: { en: 'to think; to believe', id: 'berpendapat' } },
  只是: { hanzi: '只是', pinyin: 'zhǐshì', level: 3, gloss: { en: 'only; it is just that', id: 'hanya; hanya saja' } },
} as const satisfies Record<string, WordEntry>;
