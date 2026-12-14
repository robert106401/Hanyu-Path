import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'How Beijing has changed', id: 'Perubahan Beijing' },
  lines: [
    {
      sentence: say(
        ['丽娜', '每', '天', '早上', '都', '在', '网站', '上', '看', '新闻', '。'],
        'Every morning Rina reads the news on websites.',
        'Setiap pagi Rina membaca berita di situs internet.',
      ),
    },
    {
      sentence: say(
        ['根据', '新闻', '，', '北京', '这', '几', '年', '发展', '得', '非常', '快', '。'],
        'According to the news, Beijing has developed very fast in the last few years.',
        'Menurut berita, Beijing berkembang sangat cepat beberapa tahun ini.',
      ),
    },
    {
      sentence: say(
        ['现在', '坐', '高铁', '去', '外地', '很', '方便', '，', '几', '个', '小时', '就', '到', '了', '。'],
        "Now it's easy to take the high-speed train to other cities; you get there in a few hours.",
        'Sekarang naik kereta cepat ke kota lain sangat mudah, beberapa jam saja sudah sampai.',
      ),
    },
    {
      sentence: say(
        ['买', '东西', '的', '时候', '，', '大家', '几乎', '都', '用', '手机', '，', '很', '少', '用', '银行卡', '。'],
        'When shopping, almost everyone uses their phone and seldom uses a bank card.',
        'Saat belanja, hampir semua orang pakai ponsel dan jarang pakai kartu bank.',
      ),
    },
    {
      sentence: say(
        [
          '一般',
          '来说',
          '，',
          '年轻',
          '人',
          '都',
          '在',
          '网站',
          '上',
          '看',
          '新闻',
          '，',
          '不',
          '太',
          '看',
          '报纸',
          '。',
        ],
        'Generally speaking, young people read the news online and rarely read newspapers.',
        'Biasanya anak muda membaca berita di internet dan jarang membaca koran.',
      ),
    },
    {
      sentence: say(
        ['和', '过去_past', '比', '，', '北京', '的', '变化', '很', '大', '。'],
        'Compared with the past, Beijing has changed a lot.',
        'Dibandingkan dulu, Beijing banyak berubah.',
      ),
    },
    {
      sentence: say(
        ['对', '丽娜', '来说', '，', '这些', '变化', '都', '很', '有意思', '。'],
        'For Rina, all these changes are very interesting.',
        'Bagi Rina, semua perubahan ini sangat menarik.',
      ),
    },
  ],
};

/**
 * HSK3_U20_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U20_TEXT: Lesson = {
  id: 'hsk3-u20-text',
  title: { en: 'Reading & writing: a changing Beijing', id: 'Baca & tulis: Beijing yang berubah' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['现在', '去', '外地', '坐', '什么', '很', '方便', '？'],
          'What is it easy to take to other cities now?',
          'Sekarang naik apa yang mudah ke kota lain?',
        ),
        options: [
          say(['船'], 'A boat', 'Perahu'),
          say(['高铁'], 'The high-speed train', 'Kereta cepat'),
          say(['出租车'], 'A taxi', 'Taksi'),
          say(['自行车'], 'A bike', 'Sepeda'),
        ],
        answer: 1,
      },
    },
    { kind: K.Study, passage: PASSAGE },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['买', '东西', '的', '时候', '，', '大家', '几乎', '都', '用', '什么', '？'],
          'What does almost everyone use when shopping?',
          'Saat belanja, hampir semua orang pakai apa?',
        ),
        options: [
          say(['信用卡'], 'A credit card', 'Kartu kredit'),
          say(['手机'], 'Their phone', 'Ponsel'),
          say(['银行卡'], 'A bank card', 'Kartu bank'),
        ],
        answer: 1,
      },
      part: { index: 1, of: 2 },
    },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['一般', '来说', '，', '年轻', '人', '在', '哪儿', '看', '新闻', '？'],
          'Generally speaking, where do young people read the news?',
          'Biasanya anak muda membaca berita di mana?',
        ),
        options: [
          say(['在', '网站', '上'], 'On websites', 'Di situs internet'),
          say(['在', '报纸', '上'], 'In newspapers', 'Di koran'),
          say(['在', '电子书', '上'], 'In e-books', 'Di buku elektronik'),
          say(['在', '银行'], 'At the bank', 'Di bank'),
        ],
        answer: 0,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Order,
      items: [
        say(
          ['早上', '起床', '以后', '，', '丽娜', '先', '在', '网站', '上', '看', '新闻', '。'],
          'After getting up, Rina first reads the news online.',
          'Sesudah bangun, Rina membaca berita di internet dulu.',
        ),
        say(
          ['然后', '她', '坐', '高铁', '去', '外地', '看', '朋友', '。'],
          'Then she takes the high-speed train to visit a friend in another city.',
          'Lalu dia naik kereta cepat ke kota lain untuk menemui teman.',
        ),
        say(
          ['中午', '丽娜', '请', '朋友', '吃', '饭', '，', '用', '手机', '给', '了', '钱', '。'],
          'At noon Rina treats her friend to lunch and pays by phone.',
          'Siang hari Rina mentraktir temannya makan dan membayar dengan ponsel.',
        ),
        say(
          ['晚上', '她', '坐', '高铁', '回', '到', '北京', '。'],
          'In the evening she takes the high-speed train back to Beijing.',
          'Malam harinya dia naik kereta cepat kembali ke Beijing.',
        ),
      ],
      hint: { en: "Put Rina's day in order.", id: 'Urutkan hari Rina.' },
    },
    {
      kind: K.Compose,
      word: '变化',
      model: say(
        ['这', '几', '年', '北京', '的', '变化', '很', '大', '。'],
        'Beijing has changed a lot in the last few years.',
        'Beberapa tahun ini Beijing banyak berubah.',
      ),
      minChars: 8,
    },
  ],
};
