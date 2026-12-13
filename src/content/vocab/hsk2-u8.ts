import type { WordEntry } from '../types';

/** HSK2_U8_WORDS is the vocabulary of HSK 2 unit 8 (weather & health); every word is 2025 HSK level 2. */
export const HSK2_U8_WORDS = {
  晴: { hanzi: '晴', pinyin: 'qíng', level: 2, gloss: { en: 'sunny; clear', id: 'cerah' } },
  阴: { hanzi: '阴', pinyin: 'yīn', level: 2, gloss: { en: 'cloudy; overcast', id: 'mendung' } },
  可能: { hanzi: '可能', pinyin: 'kěnéng', level: 2, gloss: { en: 'maybe; probably', id: 'mungkin' } },
  快要: { hanzi: '快要', pinyin: 'kuàiyào', level: 2, gloss: { en: 'about to; soon', id: 'hampir; sebentar lagi' } },
  已经: { hanzi: '已经', pinyin: 'yǐjīng', level: 2, gloss: { en: 'already', id: 'sudah' } },
  身体: { hanzi: '身体', pinyin: 'shēntǐ', level: 2, gloss: { en: 'body; health', id: 'badan; kesehatan' } },
  舒服: { hanzi: '舒服', pinyin: 'shūfu', level: 2, gloss: { en: 'comfortable; well', id: 'nyaman; enak badan' } },
  手: { hanzi: '手', pinyin: 'shǒu', level: 2, gloss: { en: 'hand', id: 'tangan' } },
  疼: { hanzi: '疼', pinyin: 'téng', level: 2, gloss: { en: 'to hurt; sore', id: 'sakit; nyeri' } },
  累: { hanzi: '累', pinyin: 'lèi', level: 2, gloss: { en: 'tired', id: 'lelah; capek' } },
  药: { hanzi: '药', pinyin: 'yào', level: 2, gloss: { en: 'medicine', id: 'obat' } },
  药店: { hanzi: '药店', pinyin: 'yàodiàn', level: 2, gloss: { en: 'pharmacy', id: 'apotek' } },
  因为: { hanzi: '因为', pinyin: 'yīnwèi', level: 2, gloss: { en: 'because', id: 'karena' } },
  所以: { hanzi: '所以', pinyin: 'suǒyǐ', level: 2, gloss: { en: 'so; therefore', id: 'jadi; maka' } },
  一会儿: { hanzi: '一会儿', pinyin: 'yíhuìr', level: 2, gloss: { en: 'a little while', id: 'sebentar' } },
  坏: { hanzi: '坏', pinyin: 'huài', level: 2, gloss: { en: 'bad; broken; gone off', id: 'rusak; busuk; buruk' } },
} as const satisfies Record<string, WordEntry>;
