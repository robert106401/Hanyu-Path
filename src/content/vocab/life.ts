import type { WordEntry } from '../types';

/**
 * LIFE_WORDS are the scene words of the life line's first six scenes: words the 2025 syllabus
 * does not list but the task cannot do without. Each one's level is the level of the scene
 * that teaches it, and none of them counts toward HSK progress.
 */
export const LIFE_WORDS = {
  // Order from a menu (HSK 1)
  炒饭: { hanzi: '炒饭', pinyin: 'chǎofàn', level: 1, scene: true, gloss: { en: 'fried rice', id: 'nasi goreng' } },
  可乐: { hanzi: '可乐', pinyin: 'kělè', level: 1, scene: true, gloss: { en: 'cola', id: 'kola' } },
  买单: { hanzi: '买单', pinyin: 'mǎidān', level: 1, scene: true, gloss: { en: 'the bill, please; to pay the bill', id: 'minta bon; membayar tagihan' } },
  // Ride the metro (HSK 3)
  号线: { hanzi: '号线', pinyin: 'hàoxiàn', level: 3, scene: true, gloss: { en: '(metro) line No.', id: 'jalur (MRT) nomor' } },
  终点站: { hanzi: '终点站', pinyin: 'zhōngdiǎnzhàn', level: 3, scene: true, gloss: { en: 'last stop; terminus', id: 'stasiun terakhir' } },
  // Check in at a hotel (HSK 3)
  房卡: { hanzi: '房卡', pinyin: 'fángkǎ', level: 3, scene: true, gloss: { en: 'room key card', id: 'kartu kamar' } },
  押金: { hanzi: '押金', pinyin: 'yājīn', level: 3, scene: true, gloss: { en: 'deposit', id: 'uang jaminan' } },
  退房: { hanzi: '退房', pinyin: 'tuìfáng', level: 3, scene: true, gloss: { en: 'to check out (of a hotel)', id: 'check-out' } },
  // At the pharmacy (HSK 3)
  嗓子: { hanzi: '嗓子', pinyin: 'sǎngzi', level: 3, scene: true, gloss: { en: 'throat', id: 'tenggorokan' } },
  过敏: { hanzi: '过敏', pinyin: 'guòmǐn', level: 3, scene: true, gloss: { en: 'to be allergic; allergy', id: 'alergi' } },
  粒: { hanzi: '粒', pinyin: 'lì', level: 3, scene: true, gloss: { en: '(measure word for pills)', id: '(kata bantu bilangan untuk butir obat)' } },
  // Add a new friend (HSK 3)
  微信: { hanzi: '微信', pinyin: 'Wēixìn', level: 3, scene: true, gloss: { en: 'WeChat', id: 'WeChat' } },
  二维码: { hanzi: '二维码', pinyin: 'èrwéimǎ', level: 3, scene: true, gloss: { en: 'QR code', id: 'kode QR' } },
  语音: { hanzi: '语音', pinyin: 'yǔyīn', level: 3, scene: true, gloss: { en: 'voice message', id: 'pesan suara' } },
  // Pay by scanning (HSK 4)
  付款码: { hanzi: '付款码', pinyin: 'fùkuǎnmǎ', level: 4, scene: true, gloss: { en: 'payment code (you show it)', id: 'kode bayar (kamu tunjukkan)' } },
  收款码: { hanzi: '收款码', pinyin: 'shōukuǎnmǎ', level: 4, scene: true, gloss: { en: "shop's QR code (you scan it)", id: 'kode QR toko (kamu pindai)' } },
  余额: { hanzi: '余额', pinyin: 'yú’é', level: 4, scene: true, gloss: { en: 'balance (money left)', id: 'saldo' } },
} as const satisfies Record<string, WordEntry>;
