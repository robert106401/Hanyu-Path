import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'Long time no see', id: 'Lama tidak bertemu' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        [
          '丽娜',
          '，',
          '好久',
          '不见',
          '！',
          '你',
          '来',
          '北京',
          '两',
          '个',
          '星期',
          '了',
          '，',
          '生活',
          '习惯',
          '吗',
          '？',
        ],
        "Rina, long time no see! You've been in Beijing two weeks now. Are you used to life here?",
        'Rina, lama tidak bertemu! Kamu sudah dua minggu di Beijing. Sudah terbiasa?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '开始',
          '的',
          '时候',
          '不',
          '太',
          '习惯',
          '，',
          '现在',
          '好',
          '一点儿',
          '了',
          '。',
          '其实',
          '这儿',
          '的',
          '生活',
          '一点儿',
          '也',
          '不',
          '难',
          '。',
        ],
        "Not really at first, but it's a bit better now. Actually, life here isn't hard at all.",
        'Awalnya kurang terbiasa, sekarang sudah agak lebih baik. Sebenarnya hidup di sini sama sekali tidak sulit.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['你们', '校园', '里', '留学生', '多', '吗', '？'],
        'Are there many international students on your campus?',
        'Di kampusmu banyak mahasiswa asing?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['很', '多', '！', '我们', '学校', '的', '留学生', '，', '我', '已经', '认识', '了', '十', '几', '个', '。'],
        'Lots! I already know a dozen or so of the international students at my school.',
        'Banyak! Aku sudah kenal belasan mahasiswa asing di kampusku.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['那', '你', '常', '跟', '他们', '聊天儿', '吗', '？'],
        'So do you often chat with them?',
        'Jadi kamu sering mengobrol dengan mereka?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['常', '聊', '。', '大家', '都', '对', '我', '很', '好', '。'],
        'Yes, often. Everyone is very nice to me.',
        'Sering. Semua orang baik padaku.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['咱们', '星期', '六', '一起', '吃', '饭', '吧', '，', '我', '请客', '！'],
        "Let's have a meal together on Saturday. My treat!",
        'Hari Sabtu kita makan bersama, ya. Aku yang traktir!',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '啊', '！', '只是', '我', '星期', '六', '上午', '有', '课', '，', '咱们', '下午', '见面', '吧', '。'],
        "Great! It's just that I have class on Saturday morning, so let's meet in the afternoon.",
        'Oke! Hanya saja Sabtu pagi aku ada kuliah, kita ketemu sore saja.',
      ),
    },
  ],
};

/**
 * HSK3_U17_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U17_TEXT: Lesson = {
  id: 'hsk3-u17-text',
  title: { en: 'Reading & writing: settling in', id: 'Baca & tulis: mulai betah' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['丽娜', '来', '北京', '多', '长', '时间', '了', '？'],
          'How long has Rina been in Beijing?',
          'Sudah berapa lama Rina di Beijing?',
        ),
        options: [
          say(['两', '天'], 'Two days', 'Dua hari'),
          say(['两', '个', '星期'], 'Two weeks', 'Dua minggu'),
          say(['两', '个', '月'], 'Two months', 'Dua bulan'),
          say(['两', '年'], 'Two years', 'Dua tahun'),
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
          ['丽娜', '现在', '觉得', '北京', '的', '生活', '怎么样', '？'],
          'How does Rina find life in Beijing now?',
          'Bagaimana pendapat Rina tentang hidup di Beijing sekarang?',
        ),
        options: [
          say(['好', '一点儿', '了'], 'A bit better now', 'Sudah agak lebih baik'),
          say(['一点儿', '也', '不', '习惯'], "She isn't used to it at all", 'Sama sekali belum terbiasa'),
          say(['不', '怎么样'], 'Not much good', 'Tidak begitu bagus'),
          say(['没有', '人', '对', '她', '好'], 'Nobody is nice to her', 'Tidak ada yang baik padanya'),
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
          ['他们', '打算', '什么', '时候', '见面', '？'],
          'When are they planning to meet?',
          'Kapan mereka berencana bertemu?',
        ),
        options: [
          say(['今天', '晚上'], 'This evening', 'Malam ini'),
          say(['星期', '六', '上午'], 'Saturday morning', 'Sabtu pagi'),
          say(['星期', '六', '下午'], 'Saturday afternoon', 'Sabtu sore'),
          say(['星期天', '上午'], 'Sunday morning', 'Minggu pagi'),
        ],
        answer: 2,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Cloze,
      lines: [
        say(
          ['丽娜', '和', '李明', '好久', '不见', '了', '。'],
          "Rina and Li Ming haven't seen each other for a long time.",
          'Rina dan Li Ming sudah lama tidak bertemu.',
        ),
        say(
          ['开始', '的', '时候', '，', '丽娜', '不', '太', '习惯', '北京', '的', '生活', '。'],
          "At first Rina wasn't quite used to life in Beijing.",
          'Awalnya Rina kurang terbiasa dengan hidup di Beijing.',
        ),
        say(
          ['大家', '觉得', '留学', '生活', '很', '难', '，', '其实', '不', '是', '这样', '。'],
          "People think studying abroad is hard, but actually it isn't.",
          'Orang mengira kuliah di luar negeri itu sulit, sebenarnya tidak begitu.',
        ),
      ],
      gaps: [
        { line: 0, index: 3, options: ['好久', '不久', '马上', '刚刚'] },
        { line: 1, index: 7, options: ['习惯', '生活', '校园', '别人'] },
        { line: 2, index: 7, options: ['其实', '其他', '别人', '咱们'] },
      ],
    },
    {
      kind: K.Compose,
      word: '习惯',
      model: say(
        ['我', '已经', '习惯', '了', '北京', '的', '生活', '。'],
        "I've already got used to life in Beijing.",
        'Aku sudah terbiasa dengan hidup di Beijing.',
      ),
      minChars: 8,
    },
  ],
};
