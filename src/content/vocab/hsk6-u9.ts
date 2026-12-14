import type { WordEntry } from '../types';

/**
 * HSK6_U9_WORDS are the 38 level-6 words of HSK 6 unit 9 (where young people
 * live and how old people are cared for). Levels follow the 2025 syllabus as
 * listed in data/hsk-levels-2025.json.
 */
export const HSK6_U9_WORDS = {
  住宅: { hanzi: '住宅', pinyin: 'zhùzhái', level: 6, gloss: { en: 'residence; housing', id: 'rumah tinggal; hunian' } },
  栋: { hanzi: '栋', pinyin: 'dòng', level: 6, gloss: { en: '(measure word for buildings)', id: '(kata satuan untuk gedung)' } },
  平方: { hanzi: '平方', pinyin: 'píngfāng', level: 6, gloss: { en: 'square (of a number); square metre (short)', id: 'kuadrat; meter persegi (singkatan)' } },
  平方米: { hanzi: '平方米', pinyin: 'píngfāngmǐ', level: 6, gloss: { en: 'square metre', id: 'meter persegi' } },
  房价: { hanzi: '房价', pinyin: 'fángjià', level: 6, gloss: { en: 'housing price', id: 'harga rumah' } },
  贷款: { hanzi: '贷款', pinyin: 'dàikuǎn', level: 6, gloss: { en: 'loan; to take out a loan', id: 'pinjaman; meminjam uang' } },
  浴室: { hanzi: '浴室', pinyin: 'yùshì', level: 6, gloss: { en: 'bathroom', id: 'kamar mandi' } },
  通风: { hanzi: '通风', pinyin: 'tōngfēng', level: 6, gloss: { en: 'to ventilate; airy', id: 'berventilasi; sirkulasi udara' } },
  暖气: { hanzi: '暖气', pinyin: 'nuǎnqì', level: 6, gloss: { en: 'central heating', id: 'pemanas ruangan' } },
  家居: { hanzi: '家居', pinyin: 'jiājū', level: 6, gloss: { en: 'home furnishings', id: 'perabot rumah' } },
  摆: { hanzi: '摆', pinyin: 'bǎi', level: 6, gloss: { en: 'to put; to arrange', id: 'menaruh; menata' } },
  摆放: { hanzi: '摆放', pinyin: 'bǎifàng', level: 6, gloss: { en: 'to lay out; to place neatly', id: 'meletakkan dengan rapi' } },
  保管: { hanzi: '保管', pinyin: 'bǎoguǎn', level: 6, gloss: { en: 'to keep safe; to look after', id: 'menyimpan; menjaga' } },
  枕头: { hanzi: '枕头', pinyin: 'zhěntou', level: 6, gloss: { en: 'pillow', id: 'bantal' } },
  看中: { hanzi: '看中', pinyin: 'kànzhòng', level: 6, gloss: { en: 'to take a fancy to', id: 'berkenan; menaksir' } },
  出入: { hanzi: '出入', pinyin: 'chūrù', level: 6, gloss: { en: 'to come in and go out', id: 'keluar masuk' } },
  发愁: { hanzi: '发愁', pinyin: 'fāchóu', level: 6, gloss: { en: 'to fret; to be at a loss', id: 'pusing; gundah' } },
  忍受: { hanzi: '忍受', pinyin: 'rěnshòu', level: 6, gloss: { en: 'to endure; to put up with', id: 'menahan; tahan' } },
  只得: { hanzi: '只得', pinyin: 'zhǐdé', level: 6, gloss: { en: 'to have no choice but to', id: 'terpaksa' } },
  一时: { hanzi: '一时', pinyin: 'yìshí', level: 6, gloss: { en: 'for a moment; at one moment', id: 'sesaat; sebentar' } },
  老太太: { hanzi: '老太太', pinyin: 'lǎotàitai', level: 6, gloss: { en: 'old lady', id: 'nenek; wanita tua' } },
  岁数: { hanzi: '岁数', pinyin: 'suìshu', level: 6, gloss: { en: 'age (of a person)', id: 'umur' } },
  衰老: { hanzi: '衰老', pinyin: 'shuāilǎo', level: 6, gloss: { en: 'to grow old and weak', id: 'menua; renta' } },
  长寿: { hanzi: '长寿', pinyin: 'chángshòu', level: 6, gloss: { en: 'long-lived; longevity', id: 'panjang umur' } },
  寿命: { hanzi: '寿命', pinyin: 'shòumìng', level: 6, gloss: { en: 'lifespan', id: 'usia hidup' } },
  轮椅: { hanzi: '轮椅', pinyin: 'lúnyǐ', level: 6, gloss: { en: 'wheelchair', id: 'kursi roda' } },
  粥: { hanzi: '粥', pinyin: 'zhōu', level: 6, gloss: { en: 'rice porridge', id: 'bubur' } },
  关怀: { hanzi: '关怀', pinyin: 'guānhuái', level: 6, gloss: { en: 'loving care; to show concern', id: 'kepedulian; memperhatikan' } },
  益处: { hanzi: '益处', pinyin: 'yìchù', level: 6, gloss: { en: 'benefit', id: 'manfaat' } },
  养老: { hanzi: '养老', pinyin: 'yǎnglǎo', level: 6, gloss: { en: 'care in old age; to live in retirement', id: 'masa tua; hidup di hari tua' } },
  养老院: { hanzi: '养老院', pinyin: 'yǎnglǎoyuàn', level: 6, gloss: { en: 'care home for the elderly', id: 'panti wreda' } },
  政策: { hanzi: '政策', pinyin: 'zhèngcè', level: 6, gloss: { en: 'policy', id: 'kebijakan' } },
  保障: { hanzi: '保障', pinyin: 'bǎozhàng', level: 6, gloss: { en: 'to safeguard; security', id: 'menjamin; jaminan' } },
  补贴: { hanzi: '补贴', pinyin: 'bǔtiē', level: 6, gloss: { en: 'subsidy; allowance', id: 'subsidi; tunjangan' } },
  健全: { hanzi: '健全', pinyin: 'jiànquán', level: 6, gloss: { en: 'sound; well-developed (system)', id: 'lengkap; mapan (sistem)' } },
  优先: { hanzi: '优先', pinyin: 'yōuxiān', level: 6, gloss: { en: 'to have priority; first', id: 'diutamakan; prioritas' } },
  终身: { hanzi: '终身', pinyin: 'zhōngshēn', level: 6, gloss: { en: 'lifelong', id: 'seumur hidup' } },
  也好: { hanzi: '也好', pinyin: 'yěhǎo', level: 6, gloss: { en: 'just as well; whether … or …', id: 'baguslah; entah … entah …' } },
} as const satisfies Record<string, WordEntry>;
