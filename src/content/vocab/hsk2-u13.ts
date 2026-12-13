import type { WordEntry } from '../types';

/** HSK2_U13_WORDS is the vocabulary of HSK 2 unit 13 (Rina's birthday party); every word is 2025 level 2. */
export const HSK2_U13_WORDS = {
  生日: { hanzi: '生日', pinyin: 'shēngrì', level: 2, gloss: { en: 'birthday', id: 'ulang tahun' } },
  告诉: { hanzi: '告诉', pinyin: 'gàosu', level: 2, gloss: { en: 'to tell', id: 'memberi tahu' } },
  手表: { hanzi: '手表', pinyin: 'shǒubiǎo', level: 2, gloss: { en: 'wristwatch', id: 'jam tangan' } },
  快乐: { hanzi: '快乐', pinyin: 'kuàilè', level: 2, gloss: { en: 'happy', id: 'bahagia; selamat' } },
  笑: { hanzi: '笑', pinyin: 'xiào', level: 2, gloss: { en: 'to laugh; to smile', id: 'tertawa; tersenyum' } },
  不好意思: { hanzi: '不好意思', pinyin: 'bù hǎoyìsi', level: 2, gloss: { en: 'sorry; excuse me', id: 'maaf; permisi' } },
} as const satisfies Record<string, WordEntry>;
