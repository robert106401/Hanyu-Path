import type { WordEntry } from '../types';

/**
 * HSK6_U2_WORDS are the 25 level-6 words of HSK 6 unit 2 (Rina's first weeks
 * of master's classes). Levels follow the 2025 syllabus as listed in
 * data/hsk-levels-2025.json.
 */
export const HSK6_U2_WORDS = {
  开设: { hanzi: '开设', pinyin: 'kāishè', level: 6, gloss: { en: 'to offer (a course)', id: 'membuka (mata kuliah)' } },
  必修: { hanzi: '必修', pinyin: 'bìxiū', level: 6, gloss: { en: 'compulsory (course)', id: 'wajib (mata kuliah)' } },
  选修: { hanzi: '选修', pinyin: 'xuǎnxiū', level: 6, gloss: { en: 'to take as an elective', id: 'mengambil mata kuliah pilihan' } },
  科: { hanzi: '科', pinyin: 'kē', level: 6, gloss: { en: 'branch of study; subject', id: 'bidang studi; mata pelajaran' } },
  学会: { hanzi: '学会', pinyin: 'xuéhuì', level: 6, gloss: { en: 'to learn; to master', id: 'belajar bisa; menguasai' } },
  入门: { hanzi: '入门', pinyin: 'rùmén', level: 6, gloss: { en: 'to get started; introductory', id: 'mulai menguasai dasar; pengantar' } },
  体系: { hanzi: '体系', pinyin: 'tǐxì', level: 6, gloss: { en: 'system (of ideas or knowledge)', id: 'sistem (pengetahuan)' } },
  学问: { hanzi: '学问', pinyin: 'xuéwen', level: 6, gloss: { en: 'learning; scholarship', id: 'ilmu; pengetahuan' } },
  难点: { hanzi: '难点', pinyin: 'nándiǎn', level: 6, gloss: { en: 'difficult point', id: 'bagian yang sulit' } },
  巩固: { hanzi: '巩固', pinyin: 'gǒnggù', level: 6, gloss: { en: 'to consolidate', id: 'memantapkan' } },
  补: { hanzi: '补', pinyin: 'bǔ', level: 6, gloss: { en: 'to make up (for); to fill in', id: 'mengganti; melengkapi' } },
  纠正: { hanzi: '纠正', pinyin: 'jiūzhèng', level: 6, gloss: { en: 'to correct (a mistake)', id: 'membetulkan (kesalahan)' } },
  用功: { hanzi: '用功', pinyin: 'yònggōng', level: 6, gloss: { en: 'hard-working (at study)', id: 'rajin belajar' } },
  好学: { hanzi: '好学', pinyin: 'hàoxué', level: 6, gloss: { en: 'eager to learn', id: 'haus ilmu' } },
  下功夫: { hanzi: '下功夫', pinyin: 'xià gōngfu', level: 6, gloss: { en: 'to put in effort', id: 'berusaha keras' } },
  专注: { hanzi: '专注', pinyin: 'zhuānzhù', level: 6, gloss: { en: 'focused; to concentrate', id: 'fokus; berkonsentrasi' } },
  自律: { hanzi: '自律', pinyin: 'zìlǜ', level: 6, gloss: { en: 'self-discipline', id: 'disiplin diri' } },
  枯燥: { hanzi: '枯燥', pinyin: 'kūzào', level: 6, gloss: { en: 'dull; dry', id: 'membosankan; kering' } },
  激发: { hanzi: '激发', pinyin: 'jīfā', level: 6, gloss: { en: 'to arouse; to spark', id: 'membangkitkan' } },
  一同: { hanzi: '一同', pinyin: 'yìtóng', level: 6, gloss: { en: 'together (formal)', id: 'bersama-sama' } },
  大都: { hanzi: '大都', pinyin: 'dàdū', level: 6, gloss: { en: 'mostly; for the most part', id: 'sebagian besar' } },
  净: { hanzi: '净', pinyin: 'jìng', level: 6, gloss: { en: 'nothing but; only', id: 'melulu; semuanya hanya' } },
  天才: { hanzi: '天才', pinyin: 'tiāncái', level: 6, gloss: { en: 'genius', id: 'jenius' } },
  文具: { hanzi: '文具', pinyin: 'wénjù', level: 6, gloss: { en: 'stationery', id: 'alat tulis' } },
  学员: { hanzi: '学员', pinyin: 'xuéyuán', level: 6, gloss: { en: 'course member; trainee', id: 'peserta kursus' } },
} as const satisfies Record<string, WordEntry>;
