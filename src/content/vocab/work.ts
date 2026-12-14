import type { WordEntry } from '../types';

/**
 * WORK_WORDS is the vocabulary the work line's first floor (units 2–7) adds: scene words the
 * 2025 syllabus lists nowhere, not even as a compound of listed words at levels 1–6 (the checker
 * proves it), and the names of Dewi's colleagues and visitors. Everything else in those units
 * is HSK 1–3 vocabulary the HSK line already teaches.
 */
export const WORK_WORDS = {
  张经理: { hanzi: '张经理', pinyin: 'Zhāng jīnglǐ', level: 3, proper: true, gloss: { en: 'Manager Zhang', id: 'Manajer Zhang' } },
  小陈: { hanzi: '小陈', pinyin: 'Xiǎo Chén', level: 3, proper: true, gloss: { en: 'Xiao Chen (colleague)', id: 'Xiao Chen (rekan kerja)' } },
  林总: { hanzi: '林总', pinyin: 'Lín zǒng', level: 3, proper: true, gloss: { en: 'Mr Lin (company head)', id: 'Pak Lin (direktur)' } },
  报表: { hanzi: '报表', pinyin: 'bàobiǎo', level: 3, scene: true, gloss: { en: 'report (figures)', id: 'laporan (angka)' } },
  日程: { hanzi: '日程', pinyin: 'rìchéng', level: 3, scene: true, gloss: { en: 'schedule; agenda', id: 'jadwal; agenda' } },
  投影仪: { hanzi: '投影仪', pinyin: 'tóuyǐngyí', level: 3, scene: true, gloss: { en: 'projector', id: 'proyektor' } },
  白板: { hanzi: '白板', pinyin: 'báibǎn', level: 3, scene: true, gloss: { en: 'whiteboard', id: 'papan tulis putih' } },
  礼拜: { hanzi: '礼拜', pinyin: 'lǐbài', level: 3, scene: true, gloss: { en: 'to pray (Muslim prayer)', id: 'salat; sembahyang' } },
  斋月: { hanzi: '斋月', pinyin: 'zhāiyuè', level: 3, scene: true, gloss: { en: 'Ramadan', id: 'bulan puasa; Ramadan' } },
  开斋节: { hanzi: '开斋节', pinyin: 'Kāizhāi Jié', level: 3, scene: true, gloss: { en: 'Eid al-Fitr', id: 'Idulfitri; Lebaran' } },
  微信群: { hanzi: '微信群', pinyin: 'wēixìnqún', level: 3, scene: true, gloss: { en: 'WeChat group', id: 'grup WeChat' } },
  敬: { hanzi: '敬', pinyin: 'jìng', level: 3, scene: true, gloss: { en: 'to toast (respectfully)', id: 'bersulang (dengan hormat)' } },
  展厅: { hanzi: '展厅', pinyin: 'zhǎntīng', level: 3, scene: true, gloss: { en: 'showroom', id: 'ruang pamer' } },
} as const satisfies Record<string, WordEntry>;
