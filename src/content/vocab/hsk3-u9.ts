import type { WordEntry } from '../types';

/** HSK3_U9_WORDS is the vocabulary of HSK 3 unit 9 (seeing a doctor); every word is 2025 HSK level 3, and 得_dei is the level-3 reading děi of 得. */
export const HSK3_U9_WORDS = {
  感冒: { hanzi: '感冒', pinyin: 'gǎnmào', level: 3, gloss: { en: 'to catch a cold; a cold', id: 'masuk angin; flu' } },
  发烧: { hanzi: '发烧', pinyin: 'fāshāo', level: 3, gloss: { en: 'to have a fever', id: 'demam' } },
  最近: { hanzi: '最近', pinyin: 'zuìjìn', level: 3, gloss: { en: 'recently; lately', id: 'akhir-akhir ini' } },
  前天: { hanzi: '前天', pinyin: 'qiántiān', level: 3, gloss: { en: 'the day before yesterday', id: 'kemarin lusa' } },
  刚才: { hanzi: '刚才', pinyin: 'gāngcái', level: 3, gloss: { en: 'just now', id: 'barusan' } },
  检查: { hanzi: '检查', pinyin: 'jiǎnchá', level: 3, gloss: { en: 'to examine; to check', id: 'memeriksa' } },
  病人: { hanzi: '病人', pinyin: 'bìngrén', level: 3, gloss: { en: 'patient; sick person', id: 'pasien; orang sakit' } },
  腿: { hanzi: '腿', pinyin: 'tuǐ', level: 3, gloss: { en: 'leg', id: 'kaki (tungkai)' } },
  牙: { hanzi: '牙', pinyin: 'yá', level: 3, gloss: { en: 'tooth', id: 'gigi' } },
  常见: { hanzi: '常见', pinyin: 'chángjiàn', level: 3, gloss: { en: 'common; often seen', id: 'umum; sering terjadi' } },
  需要: { hanzi: '需要', pinyin: 'xūyào', level: 3, gloss: { en: 'to need', id: 'perlu; membutuhkan' } },
  应该: { hanzi: '应该', pinyin: 'yīnggāi', level: 3, gloss: { en: 'should; ought to', id: 'seharusnya' } },
  得_dei: { hanzi: '得', pinyin: 'děi', level: 3, gloss: { en: 'must; to have to', id: 'harus' } },
  该: { hanzi: '该', pinyin: 'gāi', level: 3, gloss: { en: "should; it's time to", id: 'sudah waktunya; seharusnya' } },
  最好: { hanzi: '最好', pinyin: 'zuìhǎo', level: 3, gloss: { en: 'had better', id: 'sebaiknya' } },
  住院: { hanzi: '住院', pinyin: 'zhùyuàn', level: 3, gloss: { en: 'to be in hospital', id: 'dirawat di rumah sakit' } },
  出院: { hanzi: '出院', pinyin: 'chūyuàn', level: 3, gloss: { en: 'to leave hospital', id: 'keluar dari rumah sakit' } },
  只能: { hanzi: '只能', pinyin: 'zhǐnéng', level: 3, gloss: { en: 'can only', id: 'hanya bisa' } },
  不行: { hanzi: '不行', pinyin: 'bùxíng', level: 3, gloss: { en: 'no way; not allowed', id: 'tidak boleh' } },
  差不多: { hanzi: '差不多', pinyin: 'chàbuduō', level: 3, gloss: { en: 'almost; about the same', id: 'hampir; kurang lebih' } },
  健康: { hanzi: '健康', pinyin: 'jiànkāng', level: 3, gloss: { en: 'healthy; health', id: 'sehat; kesehatan' } },
  注意: { hanzi: '注意', pinyin: 'zhùyì', level: 3, gloss: { en: 'to pay attention to', id: 'memperhatikan' } },
  小心: { hanzi: '小心', pinyin: 'xiǎoxīn', level: 3, gloss: { en: 'careful; be careful', id: 'hati-hati' } },
  安全: { hanzi: '安全', pinyin: 'ānquán', level: 3, gloss: { en: 'safe; safety', id: 'aman; keselamatan' } },
} as const satisfies Record<string, WordEntry>;
