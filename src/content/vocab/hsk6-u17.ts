import type { WordEntry } from '../types';

/**
 * HSK6_U17_WORDS are the level-6 words of HSK 6 unit 17 (geographic regions).
 * Levels follow the 2025 syllabus as listed in data/hsk-levels-2025.json.
 */
export const HSK6_U17_WORDS = {
  岸: { hanzi: '岸', pinyin: 'àn', level: 6, gloss: { en: 'bank; shore', id: 'tepi; pantai' } },
  北极: { hanzi: '北极', pinyin: 'běijí', level: 6, gloss: { en: 'the North Pole; Arctic', id: 'Kutub Utara' } },
  北美洲: { hanzi: '北美洲', pinyin: 'Běi Měizhōu', level: 6, gloss: { en: 'North America', id: 'Amerika Utara' } },
  草原: { hanzi: '草原', pinyin: 'cǎoyuán', level: 6, gloss: { en: 'grassland; steppe', id: 'padang rumput' } },
  常年: { hanzi: '常年', pinyin: 'chángnián', level: 6, gloss: { en: 'all year round', id: 'sepanjang tahun' } },
  城镇: { hanzi: '城镇', pinyin: 'chéngzhèn', level: 6, gloss: { en: 'cities and towns', id: 'kota-kota kecil' } },
  村庄: { hanzi: '村庄', pinyin: 'cūnzhuāng', level: 6, gloss: { en: 'village', id: 'desa' } },
  大洋洲: { hanzi: '大洋洲', pinyin: 'Dàyángzhōu', level: 6, gloss: { en: 'Oceania', id: 'Oseania' } },
  大致: { hanzi: '大致', pinyin: 'dàzhì', level: 6, gloss: { en: 'roughly; generally', id: 'kurang lebih; secara garis besar' } },
  岛: { hanzi: '岛', pinyin: 'dǎo', level: 6, gloss: { en: 'island', id: 'pulau' } },
  地形: { hanzi: '地形', pinyin: 'dìxíng', level: 6, gloss: { en: 'terrain', id: 'bentuk muka bumi' } },
  地域: { hanzi: '地域', pinyin: 'dìyù', level: 6, gloss: { en: 'region; area', id: 'wilayah' } },
  地质: { hanzi: '地质', pinyin: 'dìzhì', level: 6, gloss: { en: 'geology', id: 'geologi' } },
  都市: { hanzi: '都市', pinyin: 'dūshì', level: 6, gloss: { en: 'metropolis', id: 'kota besar' } },
  方位: { hanzi: '方位', pinyin: 'fāngwèi', level: 6, gloss: { en: 'direction and position', id: 'arah dan posisi' } },
  分散: { hanzi: '分散', pinyin: 'fēnsàn', level: 6, gloss: { en: 'scattered; to disperse', id: 'tersebar; menyebar' } },
  高原: { hanzi: '高原', pinyin: 'gāoyuán', level: 6, gloss: { en: 'plateau', id: 'dataran tinggi' } },
  广阔: { hanzi: '广阔', pinyin: 'guǎngkuò', level: 6, gloss: { en: 'vast; wide', id: 'luas' } },
  海岸: { hanzi: '海岸', pinyin: 'hǎi\'àn', level: 6, gloss: { en: 'coast', id: 'pesisir' } },
  海拔: { hanzi: '海拔', pinyin: 'hǎibá', level: 6, gloss: { en: 'altitude; height above sea level', id: 'ketinggian di atas permukaan laut' } },
  海域: { hanzi: '海域', pinyin: 'hǎiyù', level: 6, gloss: { en: 'sea area; waters', id: 'wilayah laut; perairan' } },
  划分: { hanzi: '划分', pinyin: 'huàfēn', level: 6, gloss: { en: 'to divide', id: 'membagi' } },
  两极: { hanzi: '两极', pinyin: 'liǎngjí', level: 6, gloss: { en: 'the two poles', id: 'kedua kutub' } },
  密: { hanzi: '密', pinyin: 'mì', level: 6, gloss: { en: 'dense; close', id: 'rapat; padat' } },
  密度: { hanzi: '密度', pinyin: 'mìdù', level: 6, gloss: { en: 'density', id: 'kepadatan' } },
  密集: { hanzi: '密集', pinyin: 'mìjí', level: 6, gloss: { en: 'densely packed', id: 'padat; rapat' } },
  南极洲: { hanzi: '南极洲', pinyin: 'Nánjízhōu', level: 6, gloss: { en: 'Antarctica', id: 'Antartika' } },
  南美洲: { hanzi: '南美洲', pinyin: 'Nán Měizhōu', level: 6, gloss: { en: 'South America', id: 'Amerika Selatan' } },
  坡: { hanzi: '坡', pinyin: 'pō', level: 6, gloss: { en: 'slope', id: 'lereng' } },
  相差: { hanzi: '相差', pinyin: 'xiāngchà', level: 6, gloss: { en: 'to differ by', id: 'berselisih; berbeda sebanyak' } },
  延伸: { hanzi: '延伸', pinyin: 'yánshēn', level: 6, gloss: { en: 'to extend; to stretch', id: 'membentang' } },
  沿海: { hanzi: '沿海', pinyin: 'yánhǎi', level: 6, gloss: { en: 'coastal', id: 'pesisir; sepanjang pantai' } },
  一带: { hanzi: '一带', pinyin: 'yídài', level: 6, gloss: { en: 'area; around', id: 'daerah sekitar' } },
  镇: { hanzi: '镇', pinyin: 'zhèn', level: 6, gloss: { en: 'town', id: 'kota kecil' } },
  州: { hanzi: '州', pinyin: 'zhōu', level: 6, gloss: { en: 'state; prefecture', id: 'negara bagian; prefektur' } },
} as const satisfies Record<string, WordEntry>;
