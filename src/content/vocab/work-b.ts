import type { WordEntry } from '../types';

/**
 * WORK_B_WORDS is the vocabulary the work line's role pack B, 工业园与工厂 (Industrial park, Sulawesi factory), adds: scene words the
 * 2025 syllabus lists nowhere at levels 1–6, not even as a compound of listed words, and the names
 * of the people and places met there. Everything else is HSK 1–4 vocabulary.
 */
export const WORK_B_WORDS = {
  阿迪: { hanzi: '阿迪', pinyin: 'Ādí', level: 4, proper: true, gloss: { en: 'Adi (technician)', id: 'Adi (teknisi)' } },
  刘师傅: { hanzi: '刘师傅', pinyin: 'Liú shīfu', level: 4, proper: true, gloss: { en: 'Master Liu (shift foreman)', id: 'Pak Liu (mandor sif)' } },
  护目镜: { hanzi: '护目镜', pinyin: 'hùmùjìng', level: 4, scene: true, gloss: { en: 'safety goggles', id: 'kacamata pelindung' } },
  劳保鞋: { hanzi: '劳保鞋', pinyin: 'láobǎoxié', level: 4, scene: true, gloss: { en: 'safety shoes', id: 'sepatu keselamatan' } },
  警报: { hanzi: '警报', pinyin: 'jǐngbào', level: 4, scene: true, gloss: { en: 'alarm (siren)', id: 'alarm; sirene' } },
  工单: { hanzi: '工单', pinyin: 'gōngdān', level: 4, scene: true, gloss: { en: 'work order', id: 'perintah kerja' } },
  巡检: { hanzi: '巡检', pinyin: 'xúnjiǎn', level: 4, scene: true, gloss: { en: 'inspection round', id: 'patroli inspeksi' } },
  机床: { hanzi: '机床', pinyin: 'jīchuáng', level: 4, scene: true, gloss: { en: 'machine tool', id: 'mesin perkakas' } },
  按钮: { hanzi: '按钮', pinyin: 'ànniǔ', level: 4, scene: true, gloss: { en: 'button', id: 'tombol' } },
  报修: { hanzi: '报修', pinyin: 'bàoxiū', level: 4, scene: true, gloss: { en: 'to report for repair', id: 'melapor untuk perbaikan' } },
  春节: { hanzi: '春节', pinyin: 'Chūn Jié', level: 4, scene: true, gloss: { en: 'Spring Festival (Chinese New Year)', id: 'Tahun Baru Imlek' } },
  沙爹: { hanzi: '沙爹', pinyin: 'shādiē', level: 4, scene: true, gloss: { en: 'satay', id: 'sate' } },
} as const satisfies Record<string, WordEntry>;
