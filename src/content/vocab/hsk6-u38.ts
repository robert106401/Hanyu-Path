import type { WordEntry } from '../types';

/**
 * HSK6_U38_WORDS are the 27 level-6 words of HSK 6 unit 38 (famous sites and traditional homes),
 * as data/hsk6-units-2025.json assigns them. Levels follow the 2025 syllabus
 * in data/hsk-levels-2025.json.
 */
export const HSK6_U38_WORDS = {
  遍地: { hanzi: '遍地', pinyin: 'biàndì', level: 6, gloss: { en: 'everywhere', id: 'di mana-mana' } },
  侧: { hanzi: '侧', pinyin: 'cè', level: 6, gloss: { en: 'side', id: 'sisi' } },
  处处: { hanzi: '处处', pinyin: 'chùchù', level: 6, gloss: { en: 'everywhere', id: 'di setiap tempat' } },
  钓鱼: { hanzi: '钓鱼', pinyin: 'diàoyú', level: 6, gloss: { en: 'to fish', id: 'memancing' } },
  顶: { hanzi: '顶', pinyin: 'dǐng', level: 6, gloss: { en: 'top; measure word for hats', id: 'puncak; kata satuan topi' } },
  对称: { hanzi: '对称', pinyin: 'duìchèn', level: 6, gloss: { en: 'symmetrical', id: 'simetris' } },
  风光: { hanzi: '风光', pinyin: 'fēngguāng', level: 6, gloss: { en: 'scenery', id: 'pemandangan' } },
  宫: { hanzi: '宫', pinyin: 'gōng', level: 6, gloss: { en: 'palace', id: 'istana' } },
  古迹: { hanzi: '古迹', pinyin: 'gǔjì', level: 6, gloss: { en: 'historic site', id: 'situs bersejarah' } },
  观赏: { hanzi: '观赏', pinyin: 'guānshǎng', level: 6, gloss: { en: 'to view and enjoy', id: 'menikmati (pemandangan)' } },
  坚固: { hanzi: '坚固', pinyin: 'jiāngù', level: 6, gloss: { en: 'sturdy; solid', id: 'kokoh' } },
  角落: { hanzi: '角落', pinyin: 'jiǎoluò', level: 6, gloss: { en: 'corner', id: 'sudut' } },
  景观: { hanzi: '景观', pinyin: 'jǐngguān', level: 6, gloss: { en: 'landscape', id: 'lanskap' } },
  美观: { hanzi: '美观', pinyin: 'měiguān', level: 6, gloss: { en: 'pleasing to the eye', id: 'indah dipandang' } },
  迷人: { hanzi: '迷人', pinyin: 'mírén', level: 6, gloss: { en: 'charming', id: 'memikat' } },
  民宿: { hanzi: '民宿', pinyin: 'mínsù', level: 6, gloss: { en: 'homestay; guesthouse', id: 'penginapan rumahan' } },
  名胜: { hanzi: '名胜', pinyin: 'míngshèng', level: 6, gloss: { en: 'famous scenic spot', id: 'tempat wisata terkenal' } },
  墙壁: { hanzi: '墙壁', pinyin: 'qiángbì', level: 6, gloss: { en: 'wall', id: 'dinding' } },
  山顶: { hanzi: '山顶', pinyin: 'shāndǐng', level: 6, gloss: { en: 'mountaintop', id: 'puncak gunung' } },
  山峰: { hanzi: '山峰', pinyin: 'shānfēng', level: 6, gloss: { en: 'mountain peak', id: 'puncak gunung' } },
  山坡: { hanzi: '山坡', pinyin: 'shānpō', level: 6, gloss: { en: 'hillside', id: 'lereng bukit' } },
  塔: { hanzi: '塔', pinyin: 'tǎ', level: 6, gloss: { en: 'tower; pagoda', id: 'menara; pagoda' } },
  闻名: { hanzi: '闻名', pinyin: 'wénmíng', level: 6, gloss: { en: 'famous; well-known', id: 'terkenal' } },
  游人: { hanzi: '游人', pinyin: 'yóurén', level: 6, gloss: { en: 'tourist; visitor', id: 'pengunjung; wisatawan' } },
  园林: { hanzi: '园林', pinyin: 'yuánlín', level: 6, gloss: { en: '(classical) garden', id: 'taman (klasik)' } },
  砖: { hanzi: '砖', pinyin: 'zhuān', level: 6, gloss: { en: 'brick', id: 'batu bata' } },
  走廊: { hanzi: '走廊', pinyin: 'zǒuláng', level: 6, gloss: { en: 'corridor; covered walkway', id: 'koridor; selasar' } },
} as const satisfies Record<string, WordEntry>;
