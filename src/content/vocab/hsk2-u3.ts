import type { WordEntry } from '../types';

/** HSK2_U3_WORDS is the vocabulary of HSK 2 unit 3 (getting around); every word is HSK 2 in the 2025 syllabus. */
export const HSK2_U3_WORDS = {
  出门: { hanzi: '出门', pinyin: 'chū mén', level: 2, gloss: { en: 'to go out; to leave home', id: 'keluar rumah' } },
  走: { hanzi: '走', pinyin: 'zǒu', level: 2, gloss: { en: 'to walk; to go', id: 'berjalan; pergi' } },
  走路: { hanzi: '走路', pinyin: 'zǒu lù', level: 2, gloss: { en: 'to walk; on foot', id: 'berjalan kaki' } },
  远: { hanzi: '远', pinyin: 'yuǎn', level: 2, gloss: { en: 'far', id: 'jauh' } },
  近: { hanzi: '近', pinyin: 'jìn', level: 2, gloss: { en: 'near; close', id: 'dekat' } },
  离: { hanzi: '离', pinyin: 'lí', level: 2, gloss: { en: 'away from (distance)', id: 'dari (jarak)' } },
  地铁: { hanzi: '地铁', pinyin: 'dìtiě', level: 2, gloss: { en: 'subway; metro', id: 'kereta bawah tanah; MRT' } },
  公交车: { hanzi: '公交车', pinyin: 'gōngjiāochē', level: 2, gloss: { en: 'city bus', id: 'bus kota' } },
  车站: { hanzi: '车站', pinyin: 'chēzhàn', level: 2, gloss: { en: 'station; bus stop', id: 'stasiun; halte' } },
  站: { hanzi: '站', pinyin: 'zhàn', level: 2, gloss: { en: 'station; stop', id: 'stasiun; halte' } },
  打车: { hanzi: '打车', pinyin: 'dǎ chē', level: 2, gloss: { en: 'to take a taxi', id: 'naik taksi' } },
  路: { hanzi: '路', pinyin: 'lù', level: 2, gloss: { en: 'road; way', id: 'jalan' } },
  往: { hanzi: '往', pinyin: 'wǎng', level: 2, gloss: { en: 'towards', id: 'ke arah' } },
  从: { hanzi: '从', pinyin: 'cóng', level: 2, gloss: { en: 'from', id: 'dari' } },
  机场: { hanzi: '机场', pinyin: 'jīchǎng', level: 2, gloss: { en: 'airport', id: 'bandara' } },
  路上: { hanzi: '路上', pinyin: 'lù shang', level: 2, gloss: { en: 'on the way; on the road', id: 'di jalan' } },
} as const satisfies Record<string, WordEntry>;
