import type { WordEntry } from '../types';

/** HSK4_U36_WORDS is the vocabulary of HSK 4 unit 36 (choosing a career); every word is 2025 level 4. */
export const HSK4_U36_WORDS = {
  职业: { hanzi: '职业', pinyin: 'zhíyè', level: 4, gloss: { en: 'occupation; career', id: 'profesi; pekerjaan' } },
  律师: { hanzi: '律师', pinyin: 'lǜshī', level: 4, gloss: { en: 'lawyer', id: 'pengacara' } },
  法律: { hanzi: '法律', pinyin: 'fǎlǜ', level: 4, gloss: { en: 'law', id: 'hukum' } },
  尤其: { hanzi: '尤其', pinyin: 'yóuqí', level: 4, gloss: { en: 'especially', id: 'terutama' } },
  能力: { hanzi: '能力', pinyin: 'nénglì', level: 4, gloss: { en: 'ability', id: 'kemampuan' } },
  适合: { hanzi: '适合', pinyin: 'shìhé', level: 4, gloss: { en: 'to suit; to be right for', id: 'cocok; sesuai' } },
  特点: { hanzi: '特点', pinyin: 'tèdiǎn', level: 4, gloss: { en: 'characteristic; feature', id: 'ciri khas; keistimewaan' } },
  区别: { hanzi: '区别', pinyin: 'qūbié', level: 4, gloss: { en: 'difference; to tell apart', id: 'perbedaan; membedakan' } },
  生意: { hanzi: '生意', pinyin: 'shēngyi', level: 4, gloss: { en: 'business; trade', id: 'bisnis; dagang' } },
  赚: { hanzi: '赚', pinyin: 'zhuàn', level: 4, gloss: { en: 'to earn (money)', id: 'menghasilkan (uang); untung' } },
  经济: { hanzi: '经济', pinyin: 'jīngjì', level: 4, gloss: { en: 'economy', id: 'ekonomi' } },
  亚洲: { hanzi: '亚洲', pinyin: 'Yàzhōu', level: 4, gloss: { en: 'Asia', id: 'Asia' } },
  增长: { hanzi: '增长', pinyin: 'zēngzhǎng', level: 4, gloss: { en: 'to grow; growth', id: 'tumbuh; pertumbuhan' } },
  法: { hanzi: '法', pinyin: 'fǎ', level: 4, gloss: { en: 'law; method', id: 'hukum; cara' } },
} as const satisfies Record<string, WordEntry>;
