import type { WordEntry } from '../types';

/** HSK4_U38_WORDS is the vocabulary of HSK 4 unit 38 (looking back); every word is 2025 level 4. */
export const HSK4_U38_WORDS = {
  回忆: { hanzi: '回忆', pinyin: 'huíyì', level: 4, gloss: { en: 'to recall; memory', id: 'mengenang; kenangan' } },
  感觉: { hanzi: '感觉', pinyin: 'gǎnjué', level: 4, gloss: { en: 'to feel; feeling', id: 'merasa; perasaan' } },
  感受: { hanzi: '感受', pinyin: 'gǎnshòu', level: 4, gloss: { en: 'impression; experience (of feelings)', id: 'kesan; perasaan yang dialami' } },
  感: { hanzi: '感', pinyin: 'gǎn', level: 4, gloss: { en: 'to feel (感兴趣: be interested)', id: 'merasa (感兴趣: tertarik)' } },
  感动: { hanzi: '感动', pinyin: 'gǎndòng', level: 4, gloss: { en: 'moved; touched', id: 'terharu' } },
  从来: { hanzi: '从来', pinyin: 'cónglái', level: 4, gloss: { en: 'ever; (never) at all', id: 'pernah; (tidak) pernah sama sekali' } },
  本来: { hanzi: '本来', pinyin: 'běnlái', level: 4, gloss: { en: 'originally; at first', id: 'awalnya; semula' } },
  已: { hanzi: '已', pinyin: 'yǐ', level: 4, gloss: { en: 'already (written)', id: 'sudah (bahasa tulis)' } },
  仍: { hanzi: '仍', pinyin: 'réng', level: 4, gloss: { en: 'still (written)', id: 'tetap; masih (bahasa tulis)' } },
  仍然: { hanzi: '仍然', pinyin: 'réngrán', level: 4, gloss: { en: 'still; as before', id: 'tetap; masih' } },
  往往: { hanzi: '往往', pinyin: 'wǎngwǎng', level: 4, gloss: { en: 'usually; more often than not', id: 'biasanya; sering kali' } },
  偶尔: { hanzi: '偶尔', pinyin: "ǒu'ěr", level: 4, gloss: { en: 'now and then', id: 'kadang-kadang' } },
  老是: { hanzi: '老是', pinyin: 'lǎoshì', level: 4, gloss: { en: 'always (often a complaint)', id: 'selalu (sering mengeluh)' } },
  早晨: { hanzi: '早晨', pinyin: 'zǎochen', level: 4, gloss: { en: 'early morning', id: 'pagi hari' } },
  整: { hanzi: '整', pinyin: 'zhěng', level: 4, gloss: { en: 'whole; entire', id: 'seluruh; utuh' } },
  整个: { hanzi: '整个', pinyin: 'zhěnggè', level: 4, gloss: { en: 'the whole', id: 'sepanjang; seluruh' } },
  随着: { hanzi: '随着', pinyin: 'suízhe', level: 4, gloss: { en: 'along with; as', id: 'seiring dengan' } },
  当: { hanzi: '当', pinyin: 'dāng', level: 4, gloss: { en: 'when (当……的时候)', id: 'ketika (当……的时候)' } },
  等到: { hanzi: '等到', pinyin: 'děngdào', level: 4, gloss: { en: 'by the time; once', id: 'setelah; begitu' } },
  自: { hanzi: '自', pinyin: 'zì', level: 4, gloss: { en: 'from (written)', id: 'dari (bahasa tulis)' } },
  前后: { hanzi: '前后', pinyin: 'qiánhòu', level: 4, gloss: { en: 'around (a time)', id: 'sekitar (waktu)' } },
} as const satisfies Record<string, WordEntry>;
