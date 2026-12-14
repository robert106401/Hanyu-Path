import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'Four seasons in Beijing', id: 'Empat musim di Beijing' },
  lines: [
    {
      speaker: Character.Rina,
      sentence: say(
        ['李明', '，', '北京', '的', '天气', '怎么样', '？'],
        "Li Ming, what's the weather like in Beijing?",
        'Li Ming, bagaimana cuaca di Beijing?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['北京', '一', '年', '有', '四', '个', '季节', '，', '每', '个', '季节', '都', '不', '一样', '。'],
        'Beijing has four seasons a year, and each one is different.',
        'Beijing punya empat musim dalam setahun, dan setiap musim berbeda.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['春天', '的', '时候', '，', '花园', '里', '开花', '了', '，', '很', '漂亮', '。'],
        "In spring the flowers in the gardens come out; it's beautiful.",
        'Di musim semi, bunga-bunga di taman bermekaran, indah sekali.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['夏天', '很', '热', '，', '常常', '下雨', '。'],
        'Summer is hot and it often rains.',
        'Musim panas itu panas dan sering hujan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['秋天', '最', '凉快', '，', '我', '最', '喜欢', '秋天', '。'],
        'Autumn is the coolest. Autumn is my favourite.',
        'Musim gugur paling sejuk. Aku paling suka musim gugur.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['冬天', '呢', '？', '冷', '不', '冷', '？'],
        'What about winter? Is it cold?',
        'Musim dingin bagaimana? Dingin tidak?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['冬天', '很', '冷', '，', '常常', '刮', '风', '，', '河', '上', '都', '是', '冰', '。'],
        'Winter is very cold and windy, and the rivers are covered in ice.',
        'Musim dingin sangat dingin, sering berangin, dan sungainya penuh es.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['如果', '你', '冬天', '去', '北京', '，', '就', '得_dei', '穿', '大衣', '。'],
        "If you go to Beijing in winter, you'll have to wear a coat.",
        'Kalau kamu ke Beijing di musim dingin, kamu harus pakai mantel.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['看来', '我', '得_dei', '买', '一', '件', '大衣', '了', '！'],
        "Looks like I'll have to buy a coat!",
        'Sepertinya aku harus beli mantel!',
      ),
    },
  ],
};

/**
 * HSK3_U10_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U10_TEXT: Lesson = {
  id: 'hsk3-u10-text',
  title: { en: 'Reading & writing: Beijing all year round', id: 'Baca & tulis: Beijing sepanjang tahun' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['李明', '最', '喜欢', '哪个', '季节', '？'],
          'Which season does Li Ming like best?',
          'Li Ming paling suka musim apa?',
        ),
        options: [
          say(['春天'], 'Spring', 'Musim semi'),
          say(['夏天'], 'Summer', 'Musim panas'),
          say(['秋天'], 'Autumn', 'Musim gugur'),
          say(['冬天'], 'Winter', 'Musim dingin'),
        ],
        answer: 2,
      },
    },
    { kind: K.Study, passage: PASSAGE },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['北京', '的', '冬天', '怎么样', '？'],
          'What is winter like in Beijing?',
          'Bagaimana musim dingin di Beijing?',
        ),
        options: [
          say(['很', '冷', '，', '常常', '刮', '风'], 'Very cold and often windy', 'Sangat dingin dan sering berangin'),
          say(['最', '凉快'], 'The coolest season', 'Musim paling sejuk'),
          say(['很', '热', '，', '常常', '下雨'], 'Hot, with lots of rain', 'Panas dan sering hujan'),
          say(['花园', '里', '开花', '了'], 'The flowers come out in the gardens', 'Bunga bermekaran di taman'),
        ],
        answer: 0,
      },
      part: { index: 1, of: 2 },
    },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['丽娜', '为什么', '想', '买', '大衣', '？'],
          'Why does Rina want to buy a coat?',
          'Kenapa Rina ingin membeli mantel?',
        ),
        options: [
          say(
            ['如果', '冬天', '去', '北京', '，', '就', '得_dei', '穿', '大衣'],
            "She'll need one if she goes to Beijing in winter",
            'Kalau ke Beijing di musim dingin, dia perlu mantel',
          ),
          say(['雅加达', '的', '冬天', '很', '冷'], 'Winters in Jakarta are cold', 'Musim dingin di Jakarta dingin'),
          say(['她', '的', '大衣', '旧', '了'], 'Her coat is old', 'Mantelnya sudah usang'),
          say(['李明', '想', '买', '一', '件', '大衣'], 'Li Ming wants to buy a coat', 'Li Ming ingin membeli mantel'),
        ],
        answer: 0,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Cloze,
      lines: [
        say(
          ['北京', '一', '年', '有', '四', '个', '季节', '。'],
          'Beijing has four seasons a year.',
          'Beijing punya empat musim dalam setahun.',
        ),
        say(
          ['如果', '明天', '下雨', '，', '我们', '就', '不', '去', '了', '。'],
          "If it rains tomorrow, we won't go.",
          'Kalau besok hujan, kita tidak jadi pergi.',
        ),
        say(
          ['秋天', '天气', '很', '凉快', '，', '我', '最', '喜欢', '秋天', '。'],
          'The weather in autumn is cool; autumn is my favourite.',
          'Cuaca musim gugur sejuk; aku paling suka musim gugur.',
        ),
      ],
      gaps: [
        { line: 0, index: 6, options: ['季节', '太阳', '花园', '月亮'] },
        { line: 1, index: 0, options: ['如果', '开花', '的话', '变成'] },
        { line: 2, index: 3, options: ['凉快', '冰', '草地', '伞'] },
      ],
    },
    {
      kind: K.Compose,
      word: '如果',
      model: say(
        ['如果', '明天', '下雨', '，', '我', '就', '不', '出去', '了', '。'],
        "If it rains tomorrow, I won't go out.",
        'Kalau besok hujan, aku tidak akan keluar.',
      ),
      minChars: 8,
    },
  ],
};
