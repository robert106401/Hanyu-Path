import type { WordEntry } from '../types';

/**
 * HSK5_U13_WORDS are the level-5 words of HSK 5 unit 13 (School and skills).
 * Levels follow the 2025 syllabus as listed in data/hsk-levels-2025.json.
 */
export const HSK5_U13_WORDS = {
  语文: { hanzi: '语文', pinyin: 'yǔwén', level: 5, gloss: { en: 'Chinese (school subject); language and literature', id: 'pelajaran bahasa dan sastra' } },
  学科: { hanzi: '学科', pinyin: 'xuékē', level: 5, gloss: { en: 'academic subject; discipline', id: 'bidang ilmu; mata pelajaran' } },
  学分: { hanzi: '学分', pinyin: 'xuéfēn', level: 5, gloss: { en: 'course credit', id: 'SKS; kredit kuliah' } },
  系: { hanzi: '系', pinyin: 'xì', level: 5, gloss: { en: 'department (of a university)', id: 'jurusan; departemen' } },
  所: { hanzi: '所', pinyin: 'suǒ', level: 5, gloss: { en: '(measure word for schools, hospitals)', id: '(kata penggolong untuk sekolah, rumah sakit)' } },
  录取: { hanzi: '录取', pinyin: 'lùqǔ', level: 5, gloss: { en: 'to admit (to a school)', id: 'menerima (masuk sekolah)' } },
  报到: { hanzi: '报到', pinyin: 'bàodào', level: 5, gloss: { en: 'to report for duty; to register on arrival', id: 'melapor; mendaftar ulang' } },
  升: { hanzi: '升', pinyin: 'shēng', level: 5, gloss: { en: 'to rise; to go up (to a higher school)', id: 'naik; melanjutkan (ke jenjang lebih tinggi)' } },
  综合: { hanzi: '综合', pinyin: 'zōnghé', level: 5, gloss: { en: 'comprehensive; to combine', id: 'menyeluruh; memadukan' } },
  实践: { hanzi: '实践', pinyin: 'shíjiàn', level: 5, gloss: { en: 'practice; to put into practice', id: 'praktik; mempraktikkan' } },
  实习: { hanzi: '实习', pinyin: 'shíxí', level: 5, gloss: { en: 'to do an internship', id: 'magang' } },
  动手: { hanzi: '动手', pinyin: 'dòngshǒu', level: 5, gloss: { en: 'to get to work with one\'s hands', id: 'turun tangan; mengerjakan sendiri' } },
  指导: { hanzi: '指导', pinyin: 'zhǐdǎo', level: 5, gloss: { en: 'to guide; guidance', id: 'membimbing; bimbingan' } },
  工程师: { hanzi: '工程师', pinyin: 'gōngchéngshī', level: 5, gloss: { en: 'engineer', id: 'insinyur' } },
  飞行员: { hanzi: '飞行员', pinyin: 'fēixíngyuán', level: 5, gloss: { en: 'pilot', id: 'pilot' } },
  短期: { hanzi: '短期', pinyin: 'duǎnqī', level: 5, gloss: { en: 'short-term', id: 'jangka pendek' } },
  特殊: { hanzi: '特殊', pinyin: 'tèshū', level: 5, gloss: { en: 'special; particular', id: 'khusus; istimewa' } },
  就业: { hanzi: '就业', pinyin: 'jiùyè', level: 5, gloss: { en: 'to get a job; employment', id: 'mendapat pekerjaan; lapangan kerja' } },
  失业: { hanzi: '失业', pinyin: 'shīyè', level: 5, gloss: { en: 'to lose one\'s job; unemployment', id: 'menganggur; pengangguran' } },
  公务员: { hanzi: '公务员', pinyin: 'gōngwùyuán', level: 5, gloss: { en: 'civil servant', id: 'pegawai negeri' } },
  机构: { hanzi: '机构', pinyin: 'jīgòu', level: 5, gloss: { en: 'organization; institution', id: 'lembaga; instansi' } },
  设立: { hanzi: '设立', pinyin: 'shèlì', level: 5, gloss: { en: 'to set up; to establish', id: 'mendirikan; membentuk' } },
  面向: { hanzi: '面向', pinyin: 'miànxiàng', level: 5, gloss: { en: 'to be aimed at; to face', id: 'ditujukan kepada; menghadap' } },
  主任: { hanzi: '主任', pinyin: 'zhǔrèn', level: 5, gloss: { en: 'director; head (of a department)', id: 'kepala; ketua' } },
  咨询: { hanzi: '咨询', pinyin: 'zīxún', level: 5, gloss: { en: 'to consult; consultation', id: 'berkonsultasi; konsultasi' } },
  提交: { hanzi: '提交', pinyin: 'tíjiāo', level: 5, gloss: { en: 'to submit; to hand in', id: 'menyerahkan; mengumpulkan' } },
  填: { hanzi: '填', pinyin: 'tián', level: 5, gloss: { en: 'to fill in', id: 'mengisi' } },
  修改: { hanzi: '修改', pinyin: 'xiūgǎi', level: 5, gloss: { en: 'to revise; to amend', id: 'merevisi; mengubah' } },
  补充: { hanzi: '补充', pinyin: 'bǔchōng', level: 5, gloss: { en: 'to add; to supplement', id: 'menambahkan; melengkapi' } },
  不足: { hanzi: '不足', pinyin: 'bùzú', level: 5, gloss: { en: 'insufficient; shortcoming', id: 'kurang; kekurangan' } },
  充分: { hanzi: '充分', pinyin: 'chōngfèn', level: 5, gloss: { en: 'full; ample', id: 'penuh; cukup' } },
  个别: { hanzi: '个别', pinyin: 'gèbié', level: 5, gloss: { en: 'individual; a few', id: 'perorangan; sebagian kecil' } },
  义务: { hanzi: '义务', pinyin: 'yìwù', level: 5, gloss: { en: 'duty; obligation; voluntary (unpaid)', id: 'kewajiban; sukarela' } },
} satisfies Record<string, WordEntry>;
