import type { WordEntry } from '../types';

/**
 * HSK3_U20_WORDS is the vocabulary of HSK 3 unit 20 (news & modern life).
 * Every word is 2025 level 3; 过去 guòqù is the level-3 noun sense of 过去,
 * and 来说 comes in with 三级语法点 190 and 194 (一般来说、对……来说).
 */
export const HSK3_U20_WORDS = {
  新闻: { hanzi: '新闻', pinyin: 'xīnwén', level: 3, gloss: { en: 'news', id: 'berita' } },
  报纸: { hanzi: '报纸', pinyin: 'bàozhǐ', level: 3, gloss: { en: 'newspaper', id: 'koran' } },
  网站: { hanzi: '网站', pinyin: 'wǎngzhàn', level: 3, gloss: { en: 'website', id: 'situs web' } },
  电子书: { hanzi: '电子书', pinyin: 'diànzǐshū', level: 3, gloss: { en: 'e-book', id: 'buku elektronik' } },
  关注: { hanzi: '关注', pinyin: 'guānzhù', level: 3, gloss: { en: 'to follow (news); to pay attention to', id: 'mengikuti (berita); memperhatikan' } },
  关于: { hanzi: '关于', pinyin: 'guānyú', level: 3, gloss: { en: 'about; on (a topic)', id: 'tentang; mengenai' } },
  有关: { hanzi: '有关', pinyin: 'yǒuguān', level: 3, gloss: { en: 'related to; to do with', id: 'berkaitan dengan' } },
  主要: { hanzi: '主要', pinyin: 'zhǔyào', level: 3, gloss: { en: 'main; mainly', id: 'utama; terutama' } },
  受到: { hanzi: '受到', pinyin: 'shòudào', level: 3, gloss: { en: 'to receive; to be given', id: 'mendapat; menerima' } },
  影响: { hanzi: '影响', pinyin: 'yǐngxiǎng', level: 3, gloss: { en: 'to affect; influence', id: 'memengaruhi; pengaruh' } },
  银行: { hanzi: '银行', pinyin: 'yínháng', level: 3, gloss: { en: 'bank', id: 'bank' } },
  银行卡: { hanzi: '银行卡', pinyin: 'yínhángkǎ', level: 3, gloss: { en: 'bank card', id: 'kartu bank' } },
  信用卡: { hanzi: '信用卡', pinyin: 'xìnyòngkǎ', level: 3, gloss: { en: 'credit card', id: 'kartu kredit' } },
  卡: { hanzi: '卡', pinyin: 'kǎ', level: 3, gloss: { en: 'card', id: 'kartu' } },
  一般: { hanzi: '一般', pinyin: 'yìbān', level: 3, gloss: { en: 'usually; ordinary', id: 'biasanya; biasa' } },
  来说: { hanzi: '来说', pinyin: 'láishuō', level: 3, gloss: { en: '(一般来说, 对……来说) speaking; for', id: '(一般来说, 对……来说) pada umumnya; bagi' } },
  高铁: { hanzi: '高铁', pinyin: 'gāotiě', level: 3, gloss: { en: 'high-speed train', id: 'kereta cepat' } },
  根据: { hanzi: '根据', pinyin: 'gēnjù', level: 3, gloss: { en: 'according to', id: 'menurut; berdasarkan' } },
  几乎: { hanzi: '几乎', pinyin: 'jīhū', level: 3, gloss: { en: 'almost', id: 'hampir' } },
  国家: { hanzi: '国家', pinyin: 'guójiā', level: 3, gloss: { en: 'country; nation', id: 'negara' } },
  世界: { hanzi: '世界', pinyin: 'shìjiè', level: 3, gloss: { en: 'world', id: 'dunia' } },
  过去_past: { hanzi: '过去', pinyin: 'guòqù', level: 3, gloss: { en: 'the past; in the past', id: 'masa lalu; dulu' } },
  变化: { hanzi: '变化', pinyin: 'biànhuà', level: 3, gloss: { en: 'change', id: 'perubahan' } },
  发展: { hanzi: '发展', pinyin: 'fāzhǎn', level: 3, gloss: { en: 'to develop; development', id: 'berkembang; perkembangan' } },
} as const satisfies Record<string, WordEntry>;
