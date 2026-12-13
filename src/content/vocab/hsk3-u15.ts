import type { WordEntry } from '../types';

/** HSK3_U15_WORDS is the vocabulary of HSK 3 unit 15 (the big decision); every word is 2025 level 3. */
export const HSK3_U15_WORDS = {
  留学: { hanzi: '留学', pinyin: 'liúxué', level: 3, gloss: { en: 'to study abroad', id: 'kuliah di luar negeri' } },
  机会: { hanzi: '机会', pinyin: 'jīhuì', level: 3, gloss: { en: 'chance; opportunity', id: 'kesempatan' } },
  重要: { hanzi: '重要', pinyin: 'zhòngyào', level: 3, gloss: { en: 'important', id: 'penting' } },
  决定: { hanzi: '决定', pinyin: 'juédìng', level: 3, gloss: { en: 'to decide; decision', id: 'memutuskan; keputusan' } },
  打算: { hanzi: '打算', pinyin: 'dǎsuàn', level: 3, gloss: { en: 'to plan; plan', id: 'berencana; rencana' } },
  担心: { hanzi: '担心', pinyin: 'dānxīn', level: 3, gloss: { en: 'to worry', id: 'khawatir' } },
  放心: { hanzi: '放心', pinyin: 'fàngxīn', level: 3, gloss: { en: 'to be at ease; not worry', id: 'tenang; tidak khawatir' } },
  同意: { hanzi: '同意', pinyin: 'tóngyì', level: 3, gloss: { en: 'to agree', id: 'setuju' } },
  愿意: { hanzi: '愿意', pinyin: 'yuànyì', level: 3, gloss: { en: 'to be willing', id: 'bersedia; mau' } },
  相信: { hanzi: '相信', pinyin: 'xiāngxìn', level: 3, gloss: { en: 'to believe; to trust', id: 'percaya' } },
  当然: { hanzi: '当然', pinyin: 'dāngrán', level: 3, gloss: { en: 'of course', id: 'tentu saja' } },
  放假: { hanzi: '放假', pinyin: 'fàngjià', level: 3, gloss: { en: 'to have a holiday', id: 'libur' } },
  假期: { hanzi: '假期', pinyin: 'jiàqī', level: 3, gloss: { en: 'holiday; vacation', id: 'masa liburan' } },
  以前: { hanzi: '以前', pinyin: 'yǐqián', level: 3, gloss: { en: 'before; in the past', id: 'sebelum; dulu' } },
  以后: { hanzi: '以后', pinyin: 'yǐhòu', level: 3, gloss: { en: 'after; in the future', id: 'sesudah; nanti' } },
  前年: { hanzi: '前年', pinyin: 'qiánnián', level: 3, gloss: { en: 'the year before last', id: 'dua tahun lalu' } },
  后天: { hanzi: '后天', pinyin: 'hòutiān', level: 3, gloss: { en: 'the day after tomorrow', id: 'lusa' } },
  后年: { hanzi: '后年', pinyin: 'hòunián', level: 3, gloss: { en: 'the year after next', id: 'dua tahun lagi' } },
  起: { hanzi: '起', pinyin: 'qǐ', level: 3, gloss: { en: '(from …) on', id: '(mulai …)' } },
  护照: { hanzi: '护照', pinyin: 'hùzhào', level: 3, gloss: { en: 'passport', id: 'paspor' } },
  箱子: { hanzi: '箱子', pinyin: 'xiāngzi', level: 3, gloss: { en: 'suitcase; box', id: 'koper; kotak' } },
  行李: { hanzi: '行李', pinyin: 'xíngli', level: 3, gloss: { en: 'luggage', id: 'bagasi; barang bawaan' } },
  带: { hanzi: '带', pinyin: 'dài', level: 3, gloss: { en: 'to bring; to take along', id: 'membawa' } },
} as const satisfies Record<string, WordEntry>;
