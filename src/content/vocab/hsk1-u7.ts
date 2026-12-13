import type { WordEntry } from '../types';

/** HSK1_U7_WORDS is the vocabulary of HSK 1 unit 7: rooms, everyday things, pets and place words. */
export const HSK1_U7_WORDS = {
  房间: { hanzi: '房间', pinyin: 'fángjiān', level: 1, gloss: { en: 'room', id: 'kamar; ruangan' } },
  桌子: { hanzi: '桌子', pinyin: 'zhuōzi', level: 1, gloss: { en: 'table; desk', id: 'meja' } },
  椅子: { hanzi: '椅子', pinyin: 'yǐzi', level: 1, gloss: { en: 'chair', id: 'kursi' } },
  上: { hanzi: '上', pinyin: 'shàng', level: 1, gloss: { en: 'on; on top of', id: 'di atas' } },
  下: { hanzi: '下', pinyin: 'xià', level: 1, gloss: { en: 'under; below', id: 'di bawah' } },
  里: { hanzi: '里', pinyin: 'lǐ', level: 1, gloss: { en: 'in; inside', id: 'di dalam' } },

  书: { hanzi: '书', pinyin: 'shū', level: 1, gloss: { en: 'book', id: 'buku' } },
  本: { hanzi: '本', pinyin: 'běn', level: 1, gloss: { en: '(measure word for books)', id: '(kata penggolong buku)' } },
  电脑: { hanzi: '电脑', pinyin: 'diànnǎo', level: 1, gloss: { en: 'computer', id: 'komputer' } },
  东西: { hanzi: '东西', pinyin: 'dōngxi', level: 1, gloss: { en: 'thing; stuff', id: 'barang' } },
  手机: { hanzi: '手机', pinyin: 'shǒujī', level: 1, gloss: { en: 'mobile phone', id: 'ponsel' } },

  这个: { hanzi: '这个', pinyin: 'zhège', level: 1, gloss: { en: 'this (one)', id: 'yang ini' } },
  那个: { hanzi: '那个', pinyin: 'nàge', level: 1, gloss: { en: 'that (one)', id: 'yang itu' } },
  哪个: { hanzi: '哪个', pinyin: 'nǎge', level: 1, gloss: { en: 'which (one)', id: 'yang mana' } },
  电视: { hanzi: '电视', pinyin: 'diànshì', level: 1, gloss: { en: 'TV; television', id: 'televisi' } },
  开: { hanzi: '开', pinyin: 'kāi', level: 1, gloss: { en: 'to turn on; to open', id: 'menyalakan; membuka' } },

  猫: { hanzi: '猫', pinyin: 'māo', level: 1, gloss: { en: 'cat', id: 'kucing' } },
  狗: { hanzi: '狗', pinyin: 'gǒu', level: 1, gloss: { en: 'dog', id: 'anjing' } },
  只: { hanzi: '只', pinyin: 'zhī', level: 1, gloss: { en: '(measure word for animals)', id: '(kata penggolong hewan)' } },
  它: { hanzi: '它', pinyin: 'tā', level: 1, gloss: { en: 'it (animal or thing)', id: 'ia (hewan atau benda)' } },
  它们: { hanzi: '它们', pinyin: 'tāmen', level: 1, gloss: { en: 'they (animals or things)', id: 'mereka (hewan atau benda)' } },

  找: { hanzi: '找', pinyin: 'zhǎo', level: 1, gloss: { en: 'to look for', id: 'mencari' } },
  外边: { hanzi: '外边', pinyin: 'wàibian', level: 1, gloss: { en: 'outside', id: 'di luar' } },
  书店: { hanzi: '书店', pinyin: 'shūdiàn', level: 1, gloss: { en: 'bookstore', id: 'toko buku' } },
  读书: { hanzi: '读书', pinyin: 'dú shū', level: 1, gloss: { en: 'to read (books)', id: 'membaca buku' } },
} as const satisfies Record<string, WordEntry>;
