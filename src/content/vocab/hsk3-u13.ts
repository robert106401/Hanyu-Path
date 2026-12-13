import type { WordEntry } from '../types';

/** HSK3_U13_WORDS is the vocabulary of HSK 3 unit 13 (hobbies & music); every word is 2025 level 3. */
export const HSK3_U13_WORDS = {
  兴趣: { hanzi: '兴趣', pinyin: 'xìngqù', level: 3, gloss: { en: 'interest', id: 'minat' } },
  感兴趣: { hanzi: '感兴趣', pinyin: 'gǎn xìngqù', level: 3, gloss: { en: 'to be interested', id: 'tertarik' } },
  音乐: { hanzi: '音乐', pinyin: 'yīnyuè', level: 3, gloss: { en: 'music', id: 'musik' } },
  耳机: { hanzi: '耳机', pinyin: 'ěrjī', level: 3, gloss: { en: 'headphones', id: 'earphone; headset' } },
  一边: { hanzi: '一边', pinyin: 'yìbiān', level: 3, gloss: { en: 'while (doing two things)', id: 'sambil' } },
  段: {
    hanzi: '段',
    pinyin: 'duàn',
    level: 3,
    gloss: { en: '(measure word: a piece, a section)', id: '(kata bantu bilangan: sepotong, sebagian)' },
  },
  画家: { hanzi: '画家', pinyin: 'huàjiā', level: 3, gloss: { en: 'painter (artist)', id: 'pelukis' } },
  名人: { hanzi: '名人', pinyin: 'míngrén', level: 3, gloss: { en: 'famous person', id: 'orang terkenal' } },
  喜爱: { hanzi: '喜爱', pinyin: "xǐ'ài", level: 3, gloss: { en: 'to love; to be fond of', id: 'menyukai; menggemari' } },
  受: { hanzi: '受', pinyin: 'shòu', level: 3, gloss: { en: 'to receive; to be (liked, etc.)', id: 'menerima; mendapat' } },
  身边: { hanzi: '身边', pinyin: 'shēnbiān', level: 3, gloss: { en: "by one's side", id: 'di sisi; di sekitar' } },
  面前: { hanzi: '面前', pinyin: 'miànqián', level: 3, gloss: { en: 'in front of (someone)', id: 'di hadapan' } },
  声音: { hanzi: '声音', pinyin: 'shēngyīn', level: 3, gloss: { en: 'sound; voice', id: 'suara' } },
  声: {
    hanzi: '声',
    pinyin: 'shēng',
    level: 3,
    gloss: { en: '(measure word for sounds)', id: '(kata bantu bilangan untuk suara)' },
  },
  难听: { hanzi: '难听', pinyin: 'nántīng', level: 3, gloss: { en: 'unpleasant to hear', id: 'tidak enak didengar' } },
  开心: { hanzi: '开心', pinyin: 'kāixīn', level: 3, gloss: { en: 'happy; cheerful', id: 'senang; gembira' } },
  游戏: { hanzi: '游戏', pinyin: 'yóuxì', level: 3, gloss: { en: 'game', id: 'permainan; game' } },
  除了: { hanzi: '除了', pinyin: 'chúle', level: 3, gloss: { en: 'besides; except', id: 'selain' } },
  以外: { hanzi: '以外', pinyin: 'yǐwài', level: 3, gloss: { en: 'apart from; other than', id: 'selain (itu)' } },
  比如: { hanzi: '比如', pinyin: 'bǐrú', level: 3, gloss: { en: 'for example', id: 'misalnya' } },
  半天: {
    hanzi: '半天',
    pinyin: 'bàntiān',
    level: 3,
    gloss: { en: 'a long time; half a day', id: 'lama sekali; setengah hari' },
  },
} as const satisfies Record<string, WordEntry>;
