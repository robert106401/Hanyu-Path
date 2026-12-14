import type { WordEntry } from '../types';

/**
 * HSK5_U20_WORDS are the level-5 words of HSK 5 unit 20 (Brands and stories).
 * Levels follow the 2025 syllabus as listed in data/hsk-levels-2025.json.
 * 凭 is a unit-17 word, defined here too so this unit can use it for grammar 354 before unit 17 merges.
 */
export const HSK5_U20_WORDS = {
  品牌: { hanzi: '品牌', pinyin: 'pǐnpái', level: 5, gloss: { en: 'brand', id: 'merek' } },
  名牌: { hanzi: '名牌', pinyin: 'míngpái', level: 5, gloss: { en: 'famous brand', id: 'merek terkenal' } },
  知名: { hanzi: '知名', pinyin: 'zhīmíng', level: 5, gloss: { en: 'well-known', id: 'ternama' } },
  形象: { hanzi: '形象', pinyin: 'xíngxiàng', level: 5, gloss: { en: 'image', id: 'citra' } },
  标志: { hanzi: '标志', pinyin: 'biāozhì', level: 5, gloss: { en: 'logo; sign', id: 'logo; lambang' } },
  名称: { hanzi: '名称', pinyin: 'míngchēng', level: 5, gloss: { en: 'name (of a thing or organisation)', id: 'nama (benda atau lembaga)' } },
  设计: { hanzi: '设计', pinyin: 'shèjì', level: 5, gloss: { en: 'to design; design', id: 'merancang; desain' } },
  包装: { hanzi: '包装', pinyin: 'bāozhuāng', level: 5, gloss: { en: 'packaging; to package', id: 'kemasan; mengemas' } },
  宣传: { hanzi: '宣传', pinyin: 'xuānchuán', level: 5, gloss: { en: 'to publicise; publicity', id: 'mempromosikan; promosi' } },
  推广: { hanzi: '推广', pinyin: 'tuīguǎng', level: 5, gloss: { en: 'to promote; to popularise', id: 'memasarkan; menyebarluaskan' } },
  推荐: { hanzi: '推荐', pinyin: 'tuījiàn', level: 5, gloss: { en: 'to recommend', id: 'merekomendasikan' } },
  媒体: { hanzi: '媒体', pinyin: 'méitǐ', level: 5, gloss: { en: 'media', id: 'media' } },
  促销: { hanzi: '促销', pinyin: 'cùxiāo', level: 5, gloss: { en: 'sales promotion', id: 'promosi penjualan' } },
  手段: { hanzi: '手段', pinyin: 'shǒuduàn', level: 5, gloss: { en: 'means; method', id: 'cara; sarana' } },
  针对: { hanzi: '针对', pinyin: 'zhēnduì', level: 5, gloss: { en: 'to be aimed at; targeting', id: 'ditujukan pada; menyasar' } },
  贴: { hanzi: '贴', pinyin: 'tiē', level: 5, gloss: { en: 'to stick; to paste', id: 'menempel' } },
  销售: { hanzi: '销售', pinyin: 'xiāoshòu', level: 5, gloss: { en: 'to sell; sales', id: 'menjual; penjualan' } },
  销量: { hanzi: '销量', pinyin: 'xiāoliàng', level: 5, gloss: { en: 'sales volume', id: 'jumlah penjualan' } },
  商家: { hanzi: '商家', pinyin: 'shāngjiā', level: 5, gloss: { en: 'merchant; seller', id: 'pedagang; penjual' } },
  消费者: { hanzi: '消费者', pinyin: 'xiāofèizhě', level: 5, gloss: { en: 'consumer', id: 'konsumen' } },
  大众: { hanzi: '大众', pinyin: 'dàzhòng', level: 5, gloss: { en: 'the general public', id: 'masyarakat umum' } },
  季度: { hanzi: '季度', pinyin: 'jìdù', level: 5, gloss: { en: 'quarter (of a year)', id: 'kuartal' } },
  年初: { hanzi: '年初', pinyin: 'niánchū', level: 5, gloss: { en: 'beginning of the year', id: 'awal tahun' } },
  今日: { hanzi: '今日', pinyin: 'jīnrì', level: 5, gloss: { en: 'today (formal)', id: 'hari ini (formal)' } },
  品质: { hanzi: '品质', pinyin: 'pǐnzhì', level: 5, gloss: { en: 'quality', id: 'kualitas' } },
  优质: { hanzi: '优质', pinyin: 'yōuzhì', level: 5, gloss: { en: 'high-quality', id: 'bermutu tinggi' } },
  信用: { hanzi: '信用', pinyin: 'xìnyòng', level: 5, gloss: { en: 'credit; trustworthiness', id: 'kepercayaan; kredit' } },
  商业: { hanzi: '商业', pinyin: 'shāngyè', level: 5, gloss: { en: 'commerce; business', id: 'perdagangan; bisnis' } },
  服装: { hanzi: '服装', pinyin: 'fúzhuāng', level: 5, gloss: { en: 'clothing; garments', id: 'pakaian; busana' } },
  日历: { hanzi: '日历', pinyin: 'rìlì', level: 5, gloss: { en: 'calendar', id: 'kalender' } },
  式: { hanzi: '式', pinyin: 'shì', level: 5, gloss: { en: 'style; type', id: 'gaya; model' } },
  凭: { hanzi: '凭', pinyin: 'píng', level: 5, gloss: { en: 'to rely on; by virtue of', id: 'mengandalkan; berkat' } },
} satisfies Record<string, WordEntry>;
