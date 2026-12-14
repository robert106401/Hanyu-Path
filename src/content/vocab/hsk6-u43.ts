import type { WordEntry } from '../types';

/**
 * HSK6_U43_WORDS are the 23 level-6 words of HSK 6 unit 43 (ancient science and technology),
 * as data/hsk6-units-2025.json assigns them. Levels follow the 2025 syllabus
 * in data/hsk-levels-2025.json.
 */
export const HSK6_U43_WORDS = {
  测量: { hanzi: '测量', pinyin: 'cèliáng', level: 6, gloss: { en: 'to measure', id: 'mengukur' } },
  尺: { hanzi: '尺', pinyin: 'chǐ', level: 6, gloss: { en: 'chi (unit of length); ruler', id: 'chi (satuan panjang); penggaris' } },
  垂直: { hanzi: '垂直', pinyin: 'chuízhí', level: 6, gloss: { en: 'vertical; perpendicular', id: 'tegak lurus' } },
  寸: { hanzi: '寸', pinyin: 'cùn', level: 6, gloss: { en: 'cun (unit of length)', id: 'cun (satuan panjang)' } },
  工序: { hanzi: '工序', pinyin: 'gōngxù', level: 6, gloss: { en: 'working procedure; step', id: 'tahap kerja' } },
  构造: { hanzi: '构造', pinyin: 'gòuzào', level: 6, gloss: { en: 'structure', id: 'struktur' } },
  毫米: { hanzi: '毫米', pinyin: 'háomǐ', level: 6, gloss: { en: 'millimetre', id: 'milimeter' } },
  火柴: { hanzi: '火柴', pinyin: 'huǒchái', level: 6, gloss: { en: 'match (for fire)', id: 'korek api' } },
  机械: { hanzi: '机械', pinyin: 'jīxiè', level: 6, gloss: { en: 'machinery; mechanical', id: 'mesin; mekanis' } },
  尖: { hanzi: '尖', pinyin: 'jiān', level: 6, gloss: { en: 'pointed; sharp', id: 'runcing; tajam' } },
  坚硬: { hanzi: '坚硬', pinyin: 'jiānyìng', level: 6, gloss: { en: 'hard; solid', id: 'keras' } },
  金属: { hanzi: '金属', pinyin: 'jīnshǔ', level: 6, gloss: { en: 'metal', id: 'logam' } },
  精确: { hanzi: '精确', pinyin: 'jīngquè', level: 6, gloss: { en: 'precise', id: 'tepat; akurat' } },
  井: { hanzi: '井', pinyin: 'jǐng', level: 6, gloss: { en: 'well', id: 'sumur' } },
  轮子: { hanzi: '轮子', pinyin: 'lúnzi', level: 6, gloss: { en: 'wheel', id: 'roda' } },
  落后: { hanzi: '落后', pinyin: 'luòhòu', level: 6, gloss: { en: 'to fall behind; backward', id: 'tertinggal; terbelakang' } },
  巧妙: { hanzi: '巧妙', pinyin: 'qiǎomiào', level: 6, gloss: { en: 'ingenious', id: 'cerdik' } },
  天文: { hanzi: '天文', pinyin: 'tiānwén', level: 6, gloss: { en: 'astronomy', id: 'astronomi' } },
  仪器: { hanzi: '仪器', pinyin: 'yíqì', level: 6, gloss: { en: 'instrument', id: 'instrumen; alat ukur' } },
  印: { hanzi: '印', pinyin: 'yìn', level: 6, gloss: { en: 'to print; mark', id: 'mencetak; cap' } },
  针: { hanzi: '针', pinyin: 'zhēn', level: 6, gloss: { en: 'needle', id: 'jarum' } },
  转动: { hanzi: '转动', pinyin: 'zhuàndòng', level: 6, gloss: { en: 'to turn; to rotate', id: 'berputar; memutar' } },
  钻: { hanzi: '钻', pinyin: 'zuān', level: 6, gloss: { en: 'to drill; to bore', id: 'mengebor; melubangi' } },
} as const satisfies Record<string, WordEntry>;
