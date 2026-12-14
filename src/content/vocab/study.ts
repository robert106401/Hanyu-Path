import type { WordEntry } from '../types';

/**
 * STUDY_WORDS is the vocabulary the study-in-China line adds: the names of its people and its
 * made-up university, and scene words the 2025 syllabus lists nowhere, not even as a compound of
 * listed words at levels 1–6 (the checker proves it). Everything else in those units is HSK 1–4
 * vocabulary the HSK line already teaches.
 */
export const STUDY_WORDS = {
  里兹基: { hanzi: '里兹基', pinyin: 'Lǐzījī', level: 4, proper: true, gloss: { en: 'Rizky (name)', id: 'Rizky (nama)' } },
  阿玉: { hanzi: '阿玉', pinyin: 'Ā Yù', level: 4, proper: true, gloss: { en: 'Ayu (name)', id: 'Ayu (nama)' } },
  周老师: { hanzi: '周老师', pinyin: 'Zhōu lǎoshī', level: 4, proper: true, gloss: { en: 'Ms Zhou (admissions teacher)', id: 'Bu Zhou (guru bagian penerimaan)' } },
  海川大学: { hanzi: '海川大学', pinyin: 'Hǎichuān Dàxué', level: 4, proper: true, gloss: { en: 'Haichuan University (made up)', id: 'Universitas Haichuan (rekaan)' } },
  杭州: { hanzi: '杭州', pinyin: 'Hángzhōu', level: 4, proper: true, gloss: { en: 'Hangzhou (city)', id: 'Hangzhou (kota)' } },
  努尔兰: { hanzi: '努尔兰', pinyin: 'Nǔ’ěrlán', level: 4, proper: true, gloss: { en: 'Nurlan (name)', id: 'Nurlan (nama)' } },
  室友: { hanzi: '室友', pinyin: 'shìyǒu', level: 4, scene: true, gloss: { en: 'roommate', id: 'teman sekamar' } },
  清真寺: { hanzi: '清真寺', pinyin: 'qīngzhēnsì', level: 4, scene: true, gloss: { en: 'mosque', id: 'masjid' } },
  主麻: { hanzi: '主麻', pinyin: 'zhǔmá', level: 4, scene: true, gloss: { en: 'Friday prayer (Jumu’ah)', id: 'salat Jumat' } },
  开斋: { hanzi: '开斋', pinyin: 'kāizhāi', level: 4, scene: true, gloss: { en: 'to break the fast (iftar)', id: 'berbuka puasa' } },
  林晓: { hanzi: '林晓', pinyin: 'Lín Xiǎo', level: 4, proper: true, gloss: { en: 'Lin Xiao (name)', id: 'Lin Xiao (nama)' } },
  接机: { hanzi: '接机', pinyin: 'jiējī', level: 4, scene: true, gloss: { en: 'to meet someone at the airport', id: 'menjemput di bandara' } },
  行李箱: { hanzi: '行李箱', pinyin: 'xínglixiāng', level: 4, scene: true, gloss: { en: 'suitcase', id: 'koper' } },
  学姐: { hanzi: '学姐', pinyin: 'xuéjiě', level: 4, scene: true, gloss: { en: 'female senior student', id: 'kakak tingkat (perempuan)' } },
  门禁: { hanzi: '门禁', pinyin: 'ménjìn', level: 4, scene: true, gloss: { en: 'door curfew; entry control', id: 'jam tutup pintu; akses masuk' } },
  洗衣房: { hanzi: '洗衣房', pinyin: 'xǐyīfáng', level: 4, scene: true, gloss: { en: 'laundry room', id: 'ruang cuci' } },
  居留证: { hanzi: '居留证', pinyin: 'jūliúzhèng', level: 4, scene: true, gloss: { en: 'residence permit', id: 'izin tinggal' } },
  验血: { hanzi: '验血', pinyin: 'yànxiě', level: 4, scene: true, gloss: { en: 'blood test', id: 'tes darah' } },
  空腹: { hanzi: '空腹', pinyin: 'kōngfù', level: 4, scene: true, gloss: { en: 'on an empty stomach', id: 'perut kosong; puasa sebelum tes' } },
  实名: { hanzi: '实名', pinyin: 'shímíng', level: 4, scene: true, gloss: { en: 'under your real name (ID-registered)', id: 'atas nama asli (terdaftar dengan identitas)' } },
  索书号: { hanzi: '索书号', pinyin: 'suǒshūhào', level: 4, scene: true, gloss: { en: 'call number (library)', id: 'nomor panggil (perpustakaan)' } },
  续借: { hanzi: '续借', pinyin: 'xùjiè', level: 4, scene: true, gloss: { en: 'to renew a loan', id: 'memperpanjang pinjaman' } },
  监考: { hanzi: '监考', pinyin: 'jiānkǎo', level: 4, scene: true, gloss: { en: 'exam invigilator; to invigilate', id: 'pengawas ujian; mengawasi ujian' } },
  作弊: { hanzi: '作弊', pinyin: 'zuòbì', level: 4, scene: true, gloss: { en: 'to cheat (in an exam)', id: 'menyontek; curang' } },
  刘教授: { hanzi: '刘教授', pinyin: 'Liú jiàoshòu', level: 4, proper: true, gloss: { en: 'Professor Liu', id: 'Profesor Liu' } },
  幻灯片: { hanzi: '幻灯片', pinyin: 'huàndēngpiàn', level: 4, scene: true, gloss: { en: 'slides (for a talk or class)', id: 'slide presentasi' } },
  护目镜: { hanzi: '护目镜', pinyin: 'hùmùjìng', level: 5, scene: true, gloss: { en: 'safety goggles', id: 'kacamata pelindung' } },
} as const satisfies Record<string, WordEntry>;
