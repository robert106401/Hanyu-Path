import type { WordEntry } from '../types';

/** HSK3_U2_WORDS is the vocabulary of HSK 3 unit 2 (class & homework): 24 level-3 words and the sense 站 zhàn. */
export const HSK3_U2_WORDS = {
  课本: {
    hanzi: '课本',
    pinyin: 'kèběn',
    level: 3,
    gloss: { en: 'textbook', id: 'buku pelajaran' },
  },
  课文: {
    hanzi: '课文',
    pinyin: 'kèwén',
    level: 3,
    gloss: { en: 'text (of a lesson)', id: 'teks pelajaran' },
  },
  页: {
    hanzi: '页',
    pinyin: 'yè',
    level: 3,
    gloss: { en: 'page', id: 'halaman' },
  },
  节: {
    hanzi: '节',
    pinyin: 'jié',
    level: 3,
    gloss: {
      en: '(measure word for classes); festival',
      id: '(kata satuan jam pelajaran); hari raya',
    },
  },
  遍: {
    hanzi: '遍',
    pinyin: 'biàn',
    level: 3,
    gloss: {
      en: '(measure word: times, from start to end)',
      id: 'kali (dari awal sampai akhir)',
    },
  },
  句子: {
    hanzi: '句子',
    pinyin: 'jùzi',
    level: 3,
    gloss: { en: 'sentence', id: 'kalimat' },
  },
  句: {
    hanzi: '句',
    pinyin: 'jù',
    level: 3,
    gloss: { en: '(measure word for sentences)', id: '(kata satuan kalimat)' },
  },
  黑板: {
    hanzi: '黑板',
    pinyin: 'hēibǎn',
    level: 3,
    gloss: { en: 'blackboard', id: 'papan tulis' },
  },
  站_stand: {
    hanzi: '站',
    pinyin: 'zhàn',
    level: 3,
    gloss: { en: 'to stand', id: 'berdiri' },
  },
  回答: {
    hanzi: '回答',
    pinyin: 'huídá',
    level: 3,
    gloss: { en: 'to answer; answer', id: 'menjawab; jawaban' },
  },
  笔记: {
    hanzi: '笔记',
    pinyin: 'bǐjì',
    level: 3,
    gloss: { en: 'notes', id: 'catatan' },
  },
  笔记本: {
    hanzi: '笔记本',
    pinyin: 'bǐjìběn',
    level: 3,
    gloss: { en: 'notebook (for notes)', id: 'buku catatan' },
  },
  记: {
    hanzi: '记',
    pinyin: 'jì',
    level: 3,
    gloss: { en: 'to remember; to note down', id: 'mengingat; mencatat' },
  },
  铅笔: {
    hanzi: '铅笔',
    pinyin: 'qiānbǐ',
    level: 3,
    gloss: { en: 'pencil', id: 'pensil' },
  },
  清楚: {
    hanzi: '清楚',
    pinyin: 'qīngchu',
    level: 3,
    gloss: { en: 'clear', id: 'jelas' },
  },
  词典: {
    hanzi: '词典',
    pinyin: 'cídiǎn',
    level: 3,
    gloss: { en: 'dictionary', id: 'kamus' },
  },
  字典: {
    hanzi: '字典',
    pinyin: 'zìdiǎn',
    level: 3,
    gloss: { en: 'character dictionary', id: 'kamus huruf' },
  },
  查: {
    hanzi: '查',
    pinyin: 'chá',
    level: 3,
    gloss: { en: 'to check; to look up', id: 'memeriksa; mencari' },
  },
  怎样: {
    hanzi: '怎样',
    pinyin: 'zěnyàng',
    level: 3,
    gloss: { en: 'how', id: 'bagaimana' },
  },
  明白: {
    hanzi: '明白',
    pinyin: 'míngbai',
    level: 3,
    gloss: { en: 'to understand; clear', id: 'mengerti; jelas' },
  },
  作业: {
    hanzi: '作业',
    pinyin: 'zuòyè',
    level: 3,
    gloss: { en: 'homework', id: 'PR; tugas' },
  },
  练习: {
    hanzi: '练习',
    pinyin: 'liànxí',
    level: 3,
    gloss: { en: 'to practise; exercise', id: 'berlatih; latihan' },
  },
  难题: {
    hanzi: '难题',
    pinyin: 'nántí',
    level: 3,
    gloss: { en: 'difficult problem', id: 'soal sulit; masalah sulit' },
  },
  对话: {
    hanzi: '对话',
    pinyin: 'duìhuà',
    level: 3,
    gloss: { en: 'dialogue', id: 'percakapan; dialog' },
  },
  纸: {
    hanzi: '纸',
    pinyin: 'zhǐ',
    level: 3,
    gloss: { en: 'paper', id: 'kertas' },
  },
} as const satisfies Record<string, WordEntry>;
