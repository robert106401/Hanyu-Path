import type { WordEntry } from '../types';

/**
 * HSK6_U1_WORDS are the 23 level-6 words of HSK 6 unit 1 (Rina gets her
 * master's offer from a Beijing university). Levels follow the 2025 syllabus
 * as listed in data/hsk-levels-2025.json.
 */
export const HSK6_U1_WORDS = {
  招生: { hanzi: '招生', pinyin: 'zhāoshēng', level: 6, gloss: { en: 'to enrol new students; admissions', id: 'menerima mahasiswa baru' } },
  招收: { hanzi: '招收', pinyin: 'zhāoshōu', level: 6, gloss: { en: 'to recruit; to take in', id: 'merekrut; menerima' } },
  名额: { hanzi: '名额', pinyin: 'míng’é', level: 6, gloss: { en: 'number of places; quota', id: 'jumlah tempat; kuota' } },
  截止: { hanzi: '截止', pinyin: 'jiézhǐ', level: 6, gloss: { en: 'to close (a deadline)', id: 'ditutup (batas waktu)' } },
  期限: { hanzi: '期限', pinyin: 'qīxiàn', level: 6, gloss: { en: 'time limit', id: 'batas waktu' } },
  延期: { hanzi: '延期', pinyin: 'yánqī', level: 6, gloss: { en: 'to postpone; to extend', id: 'menunda; memperpanjang' } },
  得知: { hanzi: '得知', pinyin: 'dézhī', level: 6, gloss: { en: 'to learn of; to find out', id: 'mengetahui; mendapat kabar' } },
  不料: { hanzi: '不料', pinyin: 'búliào', level: 6, gloss: { en: 'unexpectedly; to one’s surprise', id: 'tak disangka' } },
  答复: { hanzi: '答复', pinyin: 'dáfù', level: 6, gloss: { en: 'formal reply; to reply', id: 'jawaban resmi; menjawab' } },
  优异: { hanzi: '优异', pinyin: 'yōuyì', level: 6, gloss: { en: 'outstanding', id: 'sangat unggul' } },
  荣誉: { hanzi: '荣誉', pinyin: 'róngyù', level: 6, gloss: { en: 'honour', id: 'kehormatan' } },
  学位: { hanzi: '学位', pinyin: 'xuéwèi', level: 6, gloss: { en: 'academic degree', id: 'gelar akademik' } },
  上旬: { hanzi: '上旬', pinyin: 'shàngxún', level: 6, gloss: { en: 'first ten days of a month', id: 'sepuluh hari pertama bulan' } },
  中旬: { hanzi: '中旬', pinyin: 'zhōngxún', level: 6, gloss: { en: 'middle ten days of a month', id: 'pertengahan bulan' } },
  下旬: { hanzi: '下旬', pinyin: 'xiàxún', level: 6, gloss: { en: 'last ten days of a month', id: 'sepuluh hari terakhir bulan' } },
  事项: { hanzi: '事项', pinyin: 'shìxiàng', level: 6, gloss: { en: 'item; matter (in a list)', id: 'hal; butir' } },
  指定: { hanzi: '指定', pinyin: 'zhǐdìng', level: 6, gloss: { en: 'to designate; appointed', id: 'menunjuk; yang ditentukan' } },
  为止: { hanzi: '为止', pinyin: 'wéizhǐ', level: 6, gloss: { en: 'up to; until (到……为止)', id: 'sampai (到……为止)' } },
  就读: { hanzi: '就读', pinyin: 'jiùdú', level: 6, gloss: { en: 'to study at (a school)', id: 'bersekolah di; kuliah di' } },
  档案: { hanzi: '档案', pinyin: 'dàng’àn', level: 6, gloss: { en: 'personal file; records', id: 'berkas; arsip' } },
  简介: { hanzi: '简介', pinyin: 'jiǎnjiè', level: 6, gloss: { en: 'brief introduction', id: 'profil singkat' } },
  典礼: { hanzi: '典礼', pinyin: 'diǎnlǐ', level: 6, gloss: { en: 'ceremony (formal event)', id: 'upacara' } },
  仪式: { hanzi: '仪式', pinyin: 'yíshì', level: 6, gloss: { en: 'ritual; rite', id: 'ritual; tata upacara' } },
} as const satisfies Record<string, WordEntry>;
