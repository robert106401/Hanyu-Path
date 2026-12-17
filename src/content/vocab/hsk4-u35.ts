import type { WordEntry } from '../types';

/** HSK4_U35_WORDS is the vocabulary of HSK 4 unit 35 (success and dreams); every word is 2025 level 4. */
export const HSK4_U35_WORDS = {
  梦想: { hanzi: '梦想', pinyin: 'mèngxiǎng', level: 4, gloss: { en: 'dream (wish for the future)', id: 'impian; cita-cita' } },
  理想: { hanzi: '理想', pinyin: 'lǐxiǎng', level: 4, gloss: { en: 'ideal; aspiration', id: 'cita-cita; ideal' } },
  目标: { hanzi: '目标', pinyin: 'mùbiāo', level: 4, gloss: { en: 'goal; target', id: 'tujuan; sasaran' } },
  将来: { hanzi: '将来', pinyin: 'jiānglái', level: 4, gloss: { en: 'the future; in the future', id: 'masa depan; kelak' } },
  今后: { hanzi: '今后', pinyin: 'jīnhòu', level: 4, gloss: { en: 'from now on', id: 'mulai sekarang; ke depannya' } },
  达到: { hanzi: '达到', pinyin: 'dádào', level: 4, gloss: { en: 'to reach; to achieve', id: 'mencapai' } },
  目的: { hanzi: '目的', pinyin: 'mùdì', level: 4, gloss: { en: 'purpose; aim', id: 'maksud; tujuan' } },
  最终: { hanzi: '最终', pinyin: 'zuìzhōng', level: 4, gloss: { en: 'finally; in the end', id: 'akhirnya; pada akhirnya' } },
  眼前: {
    hanzi: '眼前',
    pinyin: 'yǎnqián',
    level: 4,
    gloss: { en: 'before one’s eyes; at present', id: 'di depan mata; saat ini' },
  },
  加强: { hanzi: '加强', pinyin: 'jiāqiáng', level: 4, gloss: { en: 'to strengthen', id: 'memperkuat' } },
  减轻: { hanzi: '减轻', pinyin: 'jiǎnqīng', level: 4, gloss: { en: 'to lighten; to ease', id: 'meringankan; mengurangi' } },
  降低: { hanzi: '降低', pinyin: 'jiàngdī', level: 4, gloss: { en: 'to lower; to reduce', id: 'menurunkan' } },
  减: { hanzi: '减', pinyin: 'jiǎn', level: 4, gloss: { en: 'to subtract; to cut down', id: 'mengurangi; dikurangi' } },
  值得: { hanzi: '值得', pinyin: 'zhídé', level: 4, gloss: { en: 'to be worth (doing)', id: 'layak; patut' } },
  值: { hanzi: '值', pinyin: 'zhí', level: 4, gloss: { en: 'to be worth (a price)', id: 'bernilai; seharga' } },
  人生: { hanzi: '人生', pinyin: 'rénshēng', level: 4, gloss: { en: 'life (one’s whole life)', id: 'hidup; kehidupan' } },
  骄傲: { hanzi: '骄傲', pinyin: "jiāo'ào", level: 4, gloss: { en: 'proud; arrogant', id: 'bangga; sombong' } },
} as const satisfies Record<string, WordEntry>;
