import type { WordEntry } from '../types';

/**
 * HSK5_U15_WORDS are the level-5 words of HSK 5 unit 15 (The art of translation).
 * Levels follow the 2025 syllabus as listed in data/hsk-levels-2025.json.
 * 里头 is assigned to HSK 5 unit 2; it is defined here too (not taught) because this unit’s grammar point 340 needs it.
 */
export const HSK5_U15_WORDS = {
  拼音: { hanzi: '拼音', pinyin: 'pīnyīn', level: 5, gloss: { en: 'pinyin (romanization)', id: 'pinyin' } },
  字母: { hanzi: '字母', pinyin: 'zìmǔ', level: 5, gloss: { en: 'letter (of an alphabet)', id: 'huruf' } },
  读音: { hanzi: '读音', pinyin: 'dúyīn', level: 5, gloss: { en: 'pronunciation (of a character)', id: 'lafal; cara baca' } },
  发音: { hanzi: '发音', pinyin: 'fāyīn', level: 5, gloss: { en: 'to pronounce; pronunciation', id: 'melafalkan; pelafalan' } },
  念: { hanzi: '念', pinyin: 'niàn', level: 5, gloss: { en: 'to read aloud', id: 'membaca keras-keras' } },
  拼: { hanzi: '拼', pinyin: 'pīn', level: 5, gloss: { en: 'to spell; to piece together', id: 'mengeja; merangkai' } },
  录音: { hanzi: '录音', pinyin: 'lùyīn', level: 5, gloss: { en: 'to record (sound); recording', id: 'merekam; rekaman' } },
  认: { hanzi: '认', pinyin: 'rèn', level: 5, gloss: { en: 'to recognize; to identify', id: 'mengenali' } },
  词汇: { hanzi: '词汇', pinyin: 'cíhuì', level: 5, gloss: { en: 'vocabulary', id: 'kosakata' } },
  用法: { hanzi: '用法', pinyin: 'yòngfǎ', level: 5, gloss: { en: 'usage', id: 'cara pemakaian' } },
  运用: { hanzi: '运用', pinyin: 'yùnyòng', level: 5, gloss: { en: 'to use; to apply', id: 'menggunakan; menerapkan' } },
  掌握: { hanzi: '掌握', pinyin: 'zhǎngwò', level: 5, gloss: { en: 'to master; to grasp', id: 'menguasai' } },
  教材: { hanzi: '教材', pinyin: 'jiàocái', level: 5, gloss: { en: 'teaching materials; textbook', id: 'bahan ajar; buku pelajaran' } },
  排列: { hanzi: '排列', pinyin: 'páiliè', level: 5, gloss: { en: 'to arrange; order', id: 'menyusun; urutan' } },
  相似: { hanzi: '相似', pinyin: 'xiāngsì', level: 5, gloss: { en: 'similar', id: 'mirip' } },
  疑问: { hanzi: '疑问', pinyin: 'yíwèn', level: 5, gloss: { en: 'doubt; question', id: 'keraguan; pertanyaan' } },
  比喻: { hanzi: '比喻', pinyin: 'bǐyù', level: 5, gloss: { en: 'metaphor; to compare figuratively', id: 'kiasan; mengibaratkan' } },
  形容: { hanzi: '形容', pinyin: 'xíngróng', level: 5, gloss: { en: 'to describe (with adjectives)', id: 'melukiskan; menggambarkan sifat' } },
  描述: { hanzi: '描述', pinyin: 'miáoshù', level: 5, gloss: { en: 'to describe (in detail)', id: 'menguraikan; mendeskripsikan' } },
  表达: { hanzi: '表达', pinyin: 'biǎodá', level: 5, gloss: { en: 'to express', id: 'mengungkapkan' } },
  语气: { hanzi: '语气', pinyin: 'yǔqì', level: 5, gloss: { en: 'tone (of voice)', id: 'nada bicara' } },
  情景: { hanzi: '情景', pinyin: 'qíngjǐng', level: 5, gloss: { en: 'scene; situation', id: 'situasi; adegan' } },
  当作: { hanzi: '当作', pinyin: 'dàngzuò', level: 5, gloss: { en: 'to treat as; to regard as', id: 'menganggap sebagai' } },
  称: { hanzi: '称', pinyin: 'chēng', level: 5, gloss: { en: 'to call; to name', id: 'menyebut; menamakan' } },
  逻辑: { hanzi: '逻辑', pinyin: 'luójí', level: 5, gloss: { en: 'logic', id: 'logika' } },
  思维: { hanzi: '思维', pinyin: 'sīwéi', level: 5, gloss: { en: 'thinking; way of thinking', id: 'cara berpikir' } },
  讲究: { hanzi: '讲究', pinyin: 'jiǎngjiu', level: 5, gloss: { en: 'to be particular about; to pay attention to', id: 'memperhatikan dengan cermat; mementingkan' } },
  在于: { hanzi: '在于', pinyin: 'zàiyú', level: 5, gloss: { en: 'to lie in; to depend on', id: 'terletak pada; tergantung pada' } },
  翻: { hanzi: '翻', pinyin: 'fān', level: 5, gloss: { en: 'to turn over; to translate', id: 'membalik; menerjemahkan' } },
  以: { hanzi: '以', pinyin: 'yǐ', level: 5, gloss: { en: 'with; by means of', id: 'dengan; menggunakan' } },
  里头: { hanzi: '里头', pinyin: 'lǐtou', level: 5, gloss: { en: 'inside', id: 'di dalam' } },
} satisfies Record<string, WordEntry>;
