import type { WordEntry } from '../types';

/**
 * WORK_2F_WORDS is the vocabulary the work line's second floor (the job hunt, HSK 4) adds:
 * scene words the 2025 syllabus lists nowhere, not even as a compound of listed words at
 * levels 1–6 (the checker proves it), and the name of the recruiter. Everything else in those
 * units is HSK 1–4 vocabulary the HSK line already teaches.
 */
export const WORK_2F_WORDS = {
  周经理: { hanzi: '周经理', pinyin: 'Zhōu jīnglǐ', level: 4, proper: true, gloss: { en: 'Ms Zhou (recruiting manager)', id: 'Bu Zhou (manajer rekrutmen)' } },
  英文: { hanzi: '英文', pinyin: 'Yīngwén', level: 4, scene: true, gloss: { en: 'English (language)', id: 'bahasa Inggris' } },
  应届生: { hanzi: '应届生', pinyin: 'yìngjièshēng', level: 4, scene: true, gloss: { en: 'new graduate', id: 'lulusan baru; fresh graduate' } },
  印尼盾: { hanzi: '印尼盾', pinyin: 'Yìnní dùn', level: 4, scene: true, gloss: { en: 'rupiah (IDR)', id: 'rupiah' } },
  邮编: { hanzi: '邮编', pinyin: 'yóubiān', level: 4, scene: true, gloss: { en: 'postcode', id: 'kode pos' } },
  印尼文: { hanzi: '印尼文', pinyin: 'Yìnníwén', level: 4, scene: true, gloss: { en: 'Indonesian (language)', id: 'bahasa Indonesia' } },
  头巾: { hanzi: '头巾', pinyin: 'tóujīn', level: 4, scene: true, gloss: { en: 'headscarf; hijab', id: 'jilbab; hijab' } },
  跳槽: { hanzi: '跳槽', pinyin: 'tiàocáo', level: 4, scene: true, gloss: { en: 'to change jobs (job-hop)', id: 'pindah kerja (kutu loncat)' } },
  格式: { hanzi: '格式', pinyin: 'géshi', level: 4, scene: true, gloss: { en: 'format; layout', id: 'format' } },
  月薪: { hanzi: '月薪', pinyin: 'yuèxīn', level: 4, scene: true, gloss: { en: 'monthly salary', id: 'gaji bulanan' } },
  双休: { hanzi: '双休', pinyin: 'shuāngxiū', level: 4, scene: true, gloss: { en: 'two days off a week', id: 'libur dua hari seminggu' } },
  复试: { hanzi: '复试', pinyin: 'fùshì', level: 4, scene: true, gloss: { en: 'second-round interview', id: 'wawancara tahap kedua' } },
  入职: { hanzi: '入职', pinyin: 'rùzhí', level: 4, scene: true, gloss: { en: 'to start a new job', id: 'mulai bekerja (masuk kerja)' } },
  工牌: { hanzi: '工牌', pinyin: 'gōngpái', level: 4, scene: true, gloss: { en: 'staff badge', id: 'kartu identitas karyawan' } },
} as const satisfies Record<string, WordEntry>;
