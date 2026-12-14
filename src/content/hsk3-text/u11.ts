import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'By bike across town', id: 'Bersepeda keliling kota' },
  lines: [
    {
      speaker: Character.Rina,
      sentence: say(
        ['李明', '，', '我们', '骑', '自行车', '去', '吧', '，', '大概', '要', '十', '五', '分钟', '。'],
        "Li Ming, let's go by bike. It takes about fifteen minutes.",
        'Li Ming, ayo naik sepeda. Kira-kira lima belas menit.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['好', '啊', '。', '你', '看', '地图', '了', '吗', '？', '我们', '向', '哪个', '方向', '走', '？'],
        'Sure. Have you looked at the map? Which way do we go?',
        'Oke. Kamu sudah lihat peta? Kita ke arah mana?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '从',
          '学校',
          '出发',
          '，',
          '先',
          '向',
          '东',
          '走',
          '，',
          '到',
          '第',
          '二',
          '个',
          '路口',
          '再',
          '向',
          '南',
          '。',
        ],
        'We set off from school, go east first, then turn south at the second crossing.',
        'Berangkat dari kampus, ke timur dulu, lalu di perempatan kedua belok ke selatan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['那个', '路口', '有', '红绿灯', '吗', '？'],
        'Are there traffic lights at that crossing?',
        'Di perempatan itu ada lampu lalu lintas?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['有', '。', '过', '马路', '的', '时候', '要', '小心', '。'],
        'Yes. Be careful when you cross the road.',
        'Ada. Hati-hati waktu menyeberang jalan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['路边', '有', '很', '多', '汽车', '，', '我们', '骑', '慢', '一点儿', '。'],
        "There are lots of cars by the road. Let's ride a bit slower.",
        'Banyak mobil di pinggir jalan. Kita naik pelan-pelan saja.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '。', '经过', '一', '个', '大', '超市', '，', '就', '到', '了', '。'],
        "OK. Once we pass a big supermarket, we're there.",
        'Oke. Lewat sebuah supermarket besar, kita sudah sampai.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(['太', '好', '了', '，', '我们', '出发', '吧', '！'], "Great, let's go!", 'Bagus, ayo berangkat!'),
    },
  ],
};

/**
 * HSK3_U11_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U11_TEXT: Lesson = {
  id: 'hsk3-u11-text',
  title: { en: 'Reading & writing: which way to go', id: 'Baca & tulis: lewat mana' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(['他们', '怎么', '去', '？'], 'How are they going?', 'Mereka pergi naik apa?'),
        options: [
          say(['骑', '自行车'], 'By bike', 'Naik sepeda'),
          say(['坐', '汽车'], 'By car', 'Naik mobil'),
          say(['走路'], 'On foot', 'Jalan kaki'),
          say(['坐', '地铁'], 'By metro', 'Naik kereta bawah tanah'),
        ],
        answer: 0,
      },
    },
    { kind: K.Study, passage: PASSAGE },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['到', '了', '第', '二', '个', '路口', '，', '他们', '向', '哪儿', '走', '？'],
          'Which way do they go at the second crossing?',
          'Di perempatan kedua mereka ke arah mana?',
        ),
        options: [
          say(['向', '南'], 'South', 'Ke selatan'),
          say(['向', '东'], 'East', 'Ke timur'),
          say(['向', '北'], 'North', 'Ke utara'),
          say(['向', '西'], 'West', 'Ke barat'),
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
          ['从', '学校', '到', '那儿', '大概', '要', '多', '长', '时间', '？'],
          'About how long does it take from school?',
          'Dari kampus ke sana kira-kira berapa lama?',
        ),
        options: [
          say(['五', '分钟'], 'Five minutes', 'Lima menit'),
          say(['十', '五', '分钟'], 'Fifteen minutes', 'Lima belas menit'),
          say(['五', '十', '分钟'], 'Fifty minutes', 'Lima puluh menit'),
          say(['一', '个', '小时'], 'An hour', 'Satu jam'),
        ],
        answer: 1,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Cloze,
      lines: [
        say(['我们', '骑', '自行车', '去', '吧', '。'], "Let's go by bike.", 'Ayo kita naik sepeda.'),
        say(
          ['从', '学校', '出发', '，', '先', '向', '东', '走', '。'],
          'Set off from school and go east first.',
          'Berangkat dari kampus, ke timur dulu.',
        ),
        say(
          ['过', '马路', '的', '时候', '，', '要', '看', '红绿灯', '。'],
          'When you cross the road, look at the traffic lights.',
          'Waktu menyeberang jalan, lihat lampu lalu lintasnya.',
        ),
      ],
      gaps: [
        { line: 0, index: 1, options: ['骑', '坐', '开', '走'] },
        { line: 1, index: 2, options: ['出发', '经过', '中间', '大概'] },
        { line: 2, index: 1, options: ['马路', '方向', '地点', '司机'] },
      ],
    },
    {
      kind: K.Compose,
      word: '大概',
      model: say(
        ['从', '我', '家', '到', '学校', '大概', '要', '十', '分钟', '。'],
        'It takes about ten minutes from my home to school.',
        'Dari rumahku ke kampus kira-kira sepuluh menit.',
      ),
      minChars: 8,
    },
  ],
};
