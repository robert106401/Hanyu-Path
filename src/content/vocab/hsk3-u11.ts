import type { WordEntry } from '../types';

/** HSK3_U11_WORDS is the vocabulary of HSK 3 unit 11 (by bike & asking the way); every word is 2025 HSK level 3. */
export const HSK3_U11_WORDS = {
  骑: { hanzi: '骑', pinyin: 'qí', level: 3, gloss: { en: 'to ride (a bike)', id: 'naik; mengendarai (sepeda)' } },
  自行车: { hanzi: '自行车', pinyin: 'zìxíngchē', level: 3, gloss: { en: 'bicycle', id: 'sepeda' } },
  辆: { hanzi: '辆', pinyin: 'liàng', level: 3, gloss: { en: '(measure word for vehicles)', id: '(kata bantu bilangan kendaraan)' } },
  汽车: { hanzi: '汽车', pinyin: 'qìchē', level: 3, gloss: { en: 'car', id: 'mobil' } },
  司机: { hanzi: '司机', pinyin: 'sījī', level: 3, gloss: { en: 'driver', id: 'sopir' } },
  出发: { hanzi: '出发', pinyin: 'chūfā', level: 3, gloss: { en: 'to set off', id: 'berangkat' } },
  地图: { hanzi: '地图', pinyin: 'dìtú', level: 3, gloss: { en: 'map', id: 'peta' } },
  东: { hanzi: '东', pinyin: 'dōng', level: 3, gloss: { en: 'east', id: 'timur' } },
  西: { hanzi: '西', pinyin: 'xī', level: 3, gloss: { en: 'west', id: 'barat' } },
  南: { hanzi: '南', pinyin: 'nán', level: 3, gloss: { en: 'south', id: 'selatan' } },
  北: { hanzi: '北', pinyin: 'běi', level: 3, gloss: { en: 'north', id: 'utara' } },
  方向: { hanzi: '方向', pinyin: 'fāngxiàng', level: 3, gloss: { en: 'direction', id: 'arah' } },
  街: { hanzi: '街', pinyin: 'jiē', level: 3, gloss: { en: 'street', id: 'jalan (di kota)' } },
  马路: { hanzi: '马路', pinyin: 'mǎlù', level: 3, gloss: { en: 'road (for traffic)', id: 'jalan raya' } },
  路口: { hanzi: '路口', pinyin: 'lùkǒu', level: 3, gloss: { en: 'crossroads; junction', id: 'persimpangan' } },
  红绿灯: { hanzi: '红绿灯', pinyin: 'hónglǜdēng', level: 3, gloss: { en: 'traffic lights', id: 'lampu lalu lintas' } },
  路边: { hanzi: '路边', pinyin: 'lùbiān', level: 3, gloss: { en: 'roadside', id: 'pinggir jalan' } },
  中间: { hanzi: '中间', pinyin: 'zhōngjiān', level: 3, gloss: { en: 'middle; between', id: 'tengah; di antara' } },
  向: { hanzi: '向', pinyin: 'xiàng', level: 3, gloss: { en: 'towards (a direction)', id: 'ke arah' } },
  经过: { hanzi: '经过', pinyin: 'jīngguò', level: 3, gloss: { en: 'to pass by; to go through', id: 'melewati' } },
  大概: { hanzi: '大概', pinyin: 'dàgài', level: 3, gloss: { en: 'probably; about', id: 'kira-kira; mungkin' } },
  地点: { hanzi: '地点', pinyin: 'dìdiǎn', level: 3, gloss: { en: 'place; meeting point', id: 'tempat; lokasi' } },
  北方: { hanzi: '北方', pinyin: 'běifāng', level: 3, gloss: { en: 'the north (region)', id: 'wilayah utara' } },
  南方: { hanzi: '南方', pinyin: 'nánfāng', level: 3, gloss: { en: 'the south (region)', id: 'wilayah selatan' } },
} as const satisfies Record<string, WordEntry>;
