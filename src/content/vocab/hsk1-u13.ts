import type { WordEntry } from '../types';

/** HSK1_U13_WORDS is the vocabulary of HSK 1 unit 13 (hobbies), all HSK 1 in the 2025 syllabus. */
export const HSK1_U13_WORDS = {
  唱: { hanzi: '唱', pinyin: 'chàng', level: 1, gloss: { en: 'to sing', id: 'menyanyi' } },
  歌: { hanzi: '歌', pinyin: 'gē', level: 1, gloss: { en: 'song', id: 'lagu' } },
  好听: { hanzi: '好听', pinyin: 'hǎotīng', level: 1, gloss: { en: 'nice to listen to', id: 'enak didengar' } },
  爱: { hanzi: '爱', pinyin: 'ài', level: 1, gloss: { en: 'to love', id: 'cinta; sangat suka' } },

  看: { hanzi: '看', pinyin: 'kàn', level: 1, gloss: { en: 'to watch; to look', id: 'menonton; melihat' } },
  电影: { hanzi: '电影', pinyin: 'diànyǐng', level: 1, gloss: { en: 'film; movie', id: 'film' } },
  电影院: { hanzi: '电影院', pinyin: 'diànyǐngyuàn', level: 1, gloss: { en: 'cinema', id: 'bioskop' } },
  好玩儿: { hanzi: '好玩儿', pinyin: 'hǎowánr', level: 1, gloss: { en: 'fun', id: 'seru; menyenangkan' } },

  会: { hanzi: '会', pinyin: 'huì', level: 1, gloss: { en: 'can (know how to)', id: 'bisa (tahu caranya)' } },
  玩: { hanzi: '玩', pinyin: 'wán', level: 1, gloss: { en: 'to play; to have fun', id: 'bermain' } },

  能: { hanzi: '能', pinyin: 'néng', level: 1, gloss: { en: 'can (be able to)', id: 'bisa (mampu; boleh)' } },
  看见: { hanzi: '看见', pinyin: 'kànjiàn', level: 1, gloss: { en: 'to see', id: 'melihat (terlihat)' } },
  听见: { hanzi: '听见', pinyin: 'tīngjiàn', level: 1, gloss: { en: 'to hear', id: 'mendengar (terdengar)' } },
} as const satisfies Record<string, WordEntry>;
