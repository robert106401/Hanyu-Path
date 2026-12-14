import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'Dinner on Mid-Autumn Day', id: 'Makan malam di hari Pertengahan Musim Gugur' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['今天', '是', '中秋节', '，', '咱们', '一起', '吃', '饭', '吧', '！'],
        "It's Mid-Autumn Festival today. Let's eat together!",
        'Hari ini Festival Pertengahan Musim Gugur. Ayo kita makan bersama!',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '啊', '！', '中国', '人', '过', '中秋节', '的', '时候', '做', '什么', '？'],
        'Great! What do Chinese people do at Mid-Autumn?',
        'Oke! Orang Tiongkok melakukan apa saat Festival Pertengahan Musim Gugur?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '一',
          '家人',
          '在',
          '一起',
          '吃',
          '饭',
          '。',
          '过节',
          '的',
          '时候',
          '，',
          '大家',
          '都',
          '想',
          '在',
          '一起',
          '。',
        ],
        'The family eats together. At festivals, everyone wants to be together.',
        'Sekeluarga makan bersama. Saat hari raya, semua ingin berkumpul.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '用', '筷子', '用', '得', '不', '太', '好', '，', '可以', '用', '勺子', '吗', '？'],
        "I'm not very good with chopsticks. Can I use a spoon?",
        'Aku belum pandai pakai sumpit. Boleh pakai sendok?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['当然', '可以', '。', '来', '，', '先', '吃', '一', '碗', '米饭', '。'],
        'Of course. Here, have a bowl of rice first.',
        'Tentu boleh. Ayo, makan semangkuk nasi dulu.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['这', '盘', '菜', '真', '好吃', '，', '是', '哪儿', '的', '菜', '？'],
        'This dish is delicious. Where is it from?',
        'Masakan ini enak sekali. Masakan dari mana?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '这',
          '是',
          '东北',
          '菜',
          '。',
          '中国',
          '的',
          '东北',
          '和',
          '西南',
          '，',
          '吃',
          '的',
          '东西',
          '很',
          '不同',
          '。',
        ],
        "It's from the northeast. People in China's northeast and southwest eat very different food.",
        'Ini masakan timur laut. Makanan di timur laut dan barat daya Tiongkok sangat berbeda.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '想', '多', '了解', '中国', '的', '文化', '和', '历史', '。'],
        'I want to learn more about Chinese culture and history.',
        'Aku ingin lebih mengenal budaya dan sejarah Tiongkok.',
      ),
    },
  ],
};

/**
 * HSK3_U19_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U19_TEXT: Lesson = {
  id: 'hsk3-u19-text',
  title: { en: 'Reading & writing: a Mid-Autumn dinner', id: 'Baca & tulis: makan malam Pertengahan Musim Gugur' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['中国', '人', '过', '中秋节', '的', '时候', '常常', '做', '什么', '？'],
          'What do Chinese people usually do at Mid-Autumn?',
          'Apa yang biasanya dilakukan orang Tiongkok saat Festival Pertengahan Musim Gugur?',
        ),
        options: [
          say(['去', '动物园'], 'Go to the zoo', 'Pergi ke kebun binatang'),
          say(['一', '家人', '在', '一起', '吃', '饭'], 'The family eats together', 'Sekeluarga makan bersama'),
          say(['喝', '很', '多', '酒'], 'Drink a lot of alcohol', 'Minum banyak minuman keras'),
          say(['一', '个', '人', '在', '家'], 'Stay home alone', 'Di rumah sendirian'),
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
          ['丽娜', '为什么', '想', '用', '勺子', '？'],
          'Why does Rina want to use a spoon?',
          'Kenapa Rina ingin pakai sendok?',
        ),
        options: [
          say(
            ['她', '用', '筷子', '用', '得', '不', '太', '好'],
            "She isn't good with chopsticks",
            'Dia belum pandai pakai sumpit',
          ),
          say(['筷子', '太', '长', '了'], 'The chopsticks are too long', 'Sumpitnya terlalu panjang'),
          say(['她', '要', '喝', '啤酒'], 'She wants to drink beer', 'Dia mau minum bir'),
          say(['勺子', '很', '漂亮'], 'The spoon is pretty', 'Sendoknya bagus'),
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
          ['这', '盘', '菜', '是', '哪儿', '的', '菜', '？'],
          'Where is this dish from?',
          'Masakan ini dari mana?',
        ),
        options: [
          say(['西南'], 'The southwest', 'Barat daya'),
          say(['东北'], 'The northeast', 'Timur laut'),
          say(['西北'], 'The northwest', 'Barat laut'),
          say(['东南'], 'The southeast', 'Tenggara'),
        ],
        answer: 1,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Cloze,
      lines: [
        say(
          ['丽娜', '不', '会', '用', '筷子', '，', '就', '用', '勺子', '吃', '饭', '。'],
          "Rina can't use chopsticks, so she eats with a spoon.",
          'Rina tidak bisa pakai sumpit, jadi dia makan dengan sendok.',
        ),
        say(
          ['李明', '先', '给', '她', '一', '碗', '米饭', '。'],
          'Li Ming first gives her a bowl of rice.',
          'Li Ming memberinya semangkuk nasi dulu.',
        ),
        say(
          ['丽娜', '想', '多', '了解', '中国', '的', '文化', '。'],
          'Rina wants to learn more about Chinese culture.',
          'Rina ingin lebih mengenal budaya Tiongkok.',
        ),
      ],
      gaps: [
        { line: 0, index: 4, options: ['筷子', '啤酒', '节日', '历史'] },
        { line: 1, index: 5, options: ['碗', '种', '张', '双'] },
        { line: 2, index: 3, options: ['了解', '过节', '不同', '东方'] },
      ],
    },
    {
      kind: K.Compose,
      word: '了解',
      model: say(
        ['我', '想', '多', '了解', '中国', '的', '历史', '。'],
        'I want to learn more about Chinese history.',
        'Aku ingin lebih mengenal sejarah Tiongkok.',
      ),
      minChars: 8,
    },
  ],
};
