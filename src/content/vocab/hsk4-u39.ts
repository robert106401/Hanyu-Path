import type { WordEntry } from '../types';

/** HSK4_U39_WORDS is the vocabulary of HSK 4 unit 39 (farewell); every word is 2025 level 4. */
export const HSK4_U39_WORDS = {
  留: { hanzi: '留', pinyin: 'liú', level: 4, gloss: { en: 'to stay; to keep', id: 'tinggal; menahan' } },
  留下: { hanzi: '留下', pinyin: 'liúxia', level: 4, gloss: { en: 'to leave behind; to stay on', id: 'meninggalkan (kesan); tetap tinggal' } },
  再说: { hanzi: '再说', pinyin: 'zàishuō', level: 4, gloss: { en: 'talk about it later; besides', id: 'bicarakan nanti; lagi pula' } },
  感谢: { hanzi: '感谢', pinyin: 'gǎnxiè', level: 4, gloss: { en: 'to thank; gratitude', id: 'berterima kasih' } },
  友谊: { hanzi: '友谊', pinyin: 'yǒuyì', level: 4, gloss: { en: 'friendship', id: 'persahabatan' } },
  一切: { hanzi: '一切', pinyin: 'yíqiè', level: 4, gloss: { en: 'everything; all', id: 'segala; semuanya' } },
  祝: { hanzi: '祝', pinyin: 'zhù', level: 4, gloss: { en: 'to wish (someone well)', id: 'mendoakan; mengucapkan selamat' } },
  祝贺: { hanzi: '祝贺', pinyin: 'zhùhè', level: 4, gloss: { en: 'to congratulate', id: 'mengucapkan selamat' } },
  愉快: { hanzi: '愉快', pinyin: 'yúkuài', level: 4, gloss: { en: 'pleasant; happy', id: 'menyenangkan; gembira' } },
  美好: { hanzi: '美好', pinyin: 'měihǎo', level: 4, gloss: { en: 'wonderful; beautiful', id: 'indah' } },
  难忘: { hanzi: '难忘', pinyin: 'nánwàng', level: 4, gloss: { en: 'unforgettable', id: 'tak terlupakan' } },
  晚安: { hanzi: '晚安', pinyin: "wǎn'ān", level: 4, gloss: { en: 'good night', id: 'selamat malam (tidur)' } },
} as const satisfies Record<string, WordEntry>;
