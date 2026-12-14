import type { WordEntry } from '../types';

/**
 * EXAM_NAMES are the place, festival and family names the HSK 5–6 mock papers use. Real HSK
 * texts name people and places freely; the syllabus lists none of them, so they are entered
 * here as proper nouns (the checker lets proper nouns through but keeps every other word to
 * the paper's level). Keep the list short: a paper should not need a name to be understood.
 */
export const EXAM_NAMES = {
  上海: { hanzi: '上海', pinyin: 'Shànghǎi', level: 5, proper: true, gloss: { en: 'Shanghai', id: 'Shanghai' } },
  广州: { hanzi: '广州', pinyin: 'Guǎngzhōu', level: 5, proper: true, gloss: { en: 'Guangzhou', id: 'Guangzhou' } },
  成都: { hanzi: '成都', pinyin: 'Chéngdū', level: 5, proper: true, gloss: { en: 'Chengdu', id: 'Chengdu' } },
  西安: { hanzi: '西安', pinyin: "Xī'ān", level: 5, proper: true, gloss: { en: "Xi'an", id: "Xi'an" } },
  深圳: { hanzi: '深圳', pinyin: 'Shēnzhèn', level: 5, proper: true, gloss: { en: 'Shenzhen', id: 'Shenzhen' } },
  长江: { hanzi: '长江', pinyin: 'Cháng Jiāng', level: 5, proper: true, gloss: { en: 'the Yangtze River', id: 'Sungai Yangtze' } },
  黄河: { hanzi: '黄河', pinyin: 'Huáng Hé', level: 5, proper: true, gloss: { en: 'the Yellow River', id: 'Sungai Kuning' } },
  春节: { hanzi: '春节', pinyin: 'Chūn Jié', level: 5, proper: true, gloss: { en: 'Spring Festival', id: 'Tahun Baru Imlek' } },
  刘: { hanzi: '刘', pinyin: 'Liú', level: 5, proper: true, gloss: { en: 'Liu (surname)', id: 'Liu (marga)' } },
  陈: { hanzi: '陈', pinyin: 'Chén', level: 5, proper: true, gloss: { en: 'Chen (surname)', id: 'Chen (marga)' } },
  赵: { hanzi: '赵', pinyin: 'Zhào', level: 5, proper: true, gloss: { en: 'Zhao (surname)', id: 'Zhao (marga)' } },
} as const satisfies Record<string, WordEntry>;
