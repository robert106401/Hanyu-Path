import type { WordEntry } from '../types';

/**
 * HSK6_U20_WORDS are the level-6 words of HSK 6 unit 20 (energy).
 * Levels follow the 2025 syllabus as listed in data/hsk-levels-2025.json.
 */
export const HSK6_U20_WORDS = {
  备用: { hanzi: '备用', pinyin: 'bèiyòng', level: 6, gloss: { en: 'spare; standby', id: 'cadangan' } },
  持久: { hanzi: '持久', pinyin: 'chíjiǔ', level: 6, gloss: { en: 'lasting', id: 'tahan lama' } },
  储存: { hanzi: '储存', pinyin: 'chǔcún', level: 6, gloss: { en: 'to store', id: 'menyimpan' } },
  电力: { hanzi: '电力', pinyin: 'diànlì', level: 6, gloss: { en: 'electric power', id: 'tenaga listrik' } },
  电源: { hanzi: '电源', pinyin: 'diànyuán', level: 6, gloss: { en: 'power supply', id: 'sumber listrik' } },
  动力: { hanzi: '动力', pinyin: 'dònglì', level: 6, gloss: { en: 'power; motive force', id: 'tenaga penggerak' } },
  短缺: { hanzi: '短缺', pinyin: 'duǎnquē', level: 6, gloss: { en: 'shortage', id: 'kekurangan' } },
  发电: { hanzi: '发电', pinyin: 'fādiàn', level: 6, gloss: { en: 'to generate electricity', id: 'membangkitkan listrik' } },
  发光: { hanzi: '发光', pinyin: 'fāguāng', level: 6, gloss: { en: 'to give off light', id: 'memancarkan cahaya' } },
  风力: { hanzi: '风力', pinyin: 'fēnglì', level: 6, gloss: { en: 'wind power', id: 'tenaga angin' } },
  供给: { hanzi: '供给', pinyin: 'gōngjǐ', level: 6, gloss: { en: 'to supply; supply', id: 'memasok; pasokan' } },
  供应: { hanzi: '供应', pinyin: 'gōngyìng', level: 6, gloss: { en: 'to supply', id: 'menyediakan; memasok' } },
  节能: { hanzi: '节能', pinyin: 'jiénéng', level: 6, gloss: { en: 'energy-saving', id: 'hemat energi' } },
  煤: { hanzi: '煤', pinyin: 'méi', level: 6, gloss: { en: 'coal', id: 'batu bara' } },
  能量: { hanzi: '能量', pinyin: 'néngliàng', level: 6, gloss: { en: 'energy', id: 'energi' } },
  能源: { hanzi: '能源', pinyin: 'néngyuán', level: 6, gloss: { en: 'energy source', id: 'sumber energi' } },
  燃料: { hanzi: '燃料', pinyin: 'ránliào', level: 6, gloss: { en: 'fuel', id: 'bahan bakar' } },
  石油: { hanzi: '石油', pinyin: 'shíyóu', level: 6, gloss: { en: 'oil; petroleum', id: 'minyak bumi' } },
  输送: { hanzi: '输送', pinyin: 'shūsòng', level: 6, gloss: { en: 'to convey; to transmit', id: 'menyalurkan' } },
  太阳能: { hanzi: '太阳能', pinyin: 'tàiyángnéng', level: 6, gloss: { en: 'solar energy', id: 'energi surya' } },
  天然气: { hanzi: '天然气', pinyin: 'tiānránqì', level: 6, gloss: { en: 'natural gas', id: 'gas alam' } },
  消耗: { hanzi: '消耗', pinyin: 'xiāohào', level: 6, gloss: { en: 'to consume; consumption', id: 'mengonsumsi; konsumsi' } },
  新能源: { hanzi: '新能源', pinyin: 'xīnnéngyuán', level: 6, gloss: { en: 'new energy', id: 'energi baru' } },
  转换: { hanzi: '转换', pinyin: 'zhuǎnhuàn', level: 6, gloss: { en: 'to convert', id: 'mengubah' } },
} as const satisfies Record<string, WordEntry>;
