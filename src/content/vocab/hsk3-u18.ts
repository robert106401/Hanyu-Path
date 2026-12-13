import type { WordEntry } from '../types';

/** HSK3_U18_WORDS is the vocabulary of HSK 3 unit 18 (the zoo and the Great Wall); every word is 2025 level 3 except the place name 长城. */
export const HSK3_U18_WORDS = {
  周末: { hanzi: '周末', pinyin: 'zhōumò', level: 3, gloss: { en: 'weekend', id: 'akhir pekan' } },
  一块儿: { hanzi: '一块儿', pinyin: 'yíkuàir', level: 3, gloss: { en: 'together', id: 'bersama-sama' } },
  动物: { hanzi: '动物', pinyin: 'dòngwù', level: 3, gloss: { en: 'animal', id: 'binatang' } },
  动物园: { hanzi: '动物园', pinyin: 'dòngwùyuán', level: 3, gloss: { en: 'zoo', id: 'kebun binatang' } },
  园: { hanzi: '园', pinyin: 'yuán', level: 3, gloss: { en: 'garden; (animal) enclosure', id: 'taman; kandang (di kebun binatang)' } },
  大熊猫: { hanzi: '大熊猫', pinyin: 'dàxióngmāo', level: 3, gloss: { en: 'giant panda', id: 'panda raksasa' } },
  马: { hanzi: '马', pinyin: 'mǎ', level: 3, gloss: { en: 'horse', id: 'kuda' } },
  牛: { hanzi: '牛', pinyin: 'niú', level: 3, gloss: { en: 'cow; ox', id: 'sapi' } },
  羊: { hanzi: '羊', pinyin: 'yáng', level: 3, gloss: { en: 'sheep; goat', id: 'domba; kambing' } },
  养: { hanzi: '养', pinyin: 'yǎng', level: 3, gloss: { en: 'to raise; to keep (animals)', id: 'memelihara' } },
  好多: { hanzi: '好多', pinyin: 'hǎoduō', level: 3, gloss: { en: 'lots of; a great many', id: 'banyak sekali' } },
  公园: { hanzi: '公园', pinyin: 'gōngyuán', level: 3, gloss: { en: 'park', id: 'taman' } },
  船: { hanzi: '船', pinyin: 'chuán', level: 3, gloss: { en: 'boat', id: 'perahu; kapal' } },
  冰激凌: { hanzi: '冰激凌', pinyin: 'bīngjīlíng', level: 3, gloss: { en: 'ice cream', id: 'es krim' } },
  到处: { hanzi: '到处', pinyin: 'dàochù', level: 3, gloss: { en: 'everywhere', id: 'di mana-mana' } },
  地_di: { hanzi: '地', pinyin: 'dì', level: 3, gloss: { en: 'ground; floor', id: 'tanah; lantai' } },
  长城: { hanzi: '长城', pinyin: 'Chángchéng', level: 3, proper: true, gloss: { en: 'the Great Wall', id: 'Tembok Besar' } },
  山: { hanzi: '山', pinyin: 'shān', level: 3, gloss: { en: 'mountain; hill', id: 'gunung; bukit' } },
  爬: { hanzi: '爬', pinyin: 'pá', level: 3, gloss: { en: 'to climb', id: 'mendaki; memanjat' } },
  害怕: { hanzi: '害怕', pinyin: 'hàipà', level: 3, gloss: { en: 'to be scared', id: 'merasa takut' } },
  怕: { hanzi: '怕', pinyin: 'pà', level: 3, gloss: { en: 'to be afraid of; to fear', id: 'takut akan' } },
  拍照: { hanzi: '拍照', pinyin: 'pāizhào', level: 3, gloss: { en: 'to take a picture', id: 'mengambil foto' } },
} as const satisfies Record<string, WordEntry>;
