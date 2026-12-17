import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'A Saturday at the mall', id: 'Hari Sabtu di mal' },
  lines: [
    {
      sentence: say(
        ['星期', '六', '，', '我', '和', '姐姐', '去', '商场', '买', '衣服', '。'],
        'On Saturday my sister and I went to the mall to buy clothes.',
        'Hari Sabtu aku dan kakak pergi ke mal membeli baju.',
      ),
    },
    {
      sentence: say(
        ['姐姐', '想', '买', '一', '条', '裙子', '，', '她', '试', '了', '三', '条', '。'],
        'My sister wanted a skirt, and she tried on three.',
        'Kakak ingin membeli rok, dia mencoba tiga.',
      ),
    },
    {
      sentence: say(
        ['红色', '的', '那', '条', '挺', '好看', '的', '，', '可是', '有点儿', '短', '。'],
        'The red one looked quite nice, but it was a bit short.',
        'Yang merah cukup bagus, tapi agak pendek.',
      ),
    },
    {
      sentence: say(
        ['白色', '的', '比', '红色', '的', '长', '一点儿', '，', '大小', '也', '合适', '。'],
        'The white one was a little longer than the red one, and the size was right too.',
        'Yang putih sedikit lebih panjang dari yang merah, ukurannya juga pas.',
      ),
    },
    {
      sentence: say(
        ['姐姐', '很', '满意', '，', '就', '选', '了', '白色', '的', '。'],
        'My sister was very happy with it and chose the white one.',
        'Kakak sangat puas dan memilih yang putih.',
      ),
    },
    {
      sentence: say(
        ['我', '的', '鞋', '旧', '了', '，', '我', '也', '买', '了', '一', '双', '新', '鞋', '。'],
        'My shoes were old, so I bought a new pair too.',
        'Sepatuku sudah usang, jadi aku juga membeli sepasang sepatu baru.',
      ),
    },
    {
      sentence: say(
        ['我们', '一共', '花', '了', '四', '百', '块', '钱', '。'],
        'We spent four hundred in total.',
        'Kami menghabiskan empat ratus semuanya.',
      ),
    },
    {
      sentence: say(
        ['回', '家', '的', '时候', '，', '我们', '都', '很', '高兴', '。'],
        'On the way home we were both very happy.',
        'Waktu pulang, kami berdua senang sekali.',
      ),
    },
  ],
};

/**
 * HSK3_U8_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U8_TEXT: Lesson = {
  id: 'hsk3-u8-text',
  title: { en: 'Reading & writing: shopping with my sister', id: 'Baca & tulis: belanja dengan kakak' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(['姐姐', '买', '了', '什么', '？'], 'What did the sister buy?', 'Kakak membeli apa?'),
        options: [
          say(['一', '条', '白色', '的', '裙子'], 'A white skirt', 'Rok putih'),
          say(['一', '条', '红色', '的', '裙子'], 'A red skirt', 'Rok merah'),
          say(['一', '双', '新', '鞋'], 'A pair of new shoes', 'Sepasang sepatu baru'),
          say(['一', '件', '大衣'], 'A coat', 'Mantel'),
        ],
        answer: 0,
      },
    },
    { kind: K.Study, passage: PASSAGE },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(['红色', '的', '裙子', '怎么样', '？'], 'What was the red skirt like?', 'Bagaimana rok merahnya?'),
        options: [
          say(['太', '长', '了'], 'Too long', 'Terlalu panjang'),
          say(
            ['挺', '好看', '的', '，', '可是', '有点儿', '短'],
            'Quite nice, but a bit short',
            'Cukup bagus, tapi agak pendek',
          ),
          say(['一点儿', '也', '不', '好看'], 'Not nice at all', 'Sama sekali tidak bagus'),
          say(['比', '白色', '的', '贵'], 'Dearer than the white one', 'Lebih mahal dari yang putih'),
        ],
        answer: 1,
      },
      part: { index: 1, of: 2 },
    },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(['下面', '哪个', '是', '对', '的', '？'], 'Which of these is true?', 'Mana yang benar?'),
        options: [
          say(
            ['姐姐', '只_zhi', '试', '了', '一', '条', '裙子'],
            'The sister tried on only one skirt',
            'Kakak hanya mencoba satu rok',
          ),
          say(['丽娜', '买', '了', '一', '双', '鞋'], 'Rina bought a pair of shoes', 'Rina membeli sepasang sepatu'),
          say(
            ['她们', '一共', '花', '了', '三', '百', '块', '钱'],
            'They spent three hundred in total',
            'Mereka menghabiskan tiga ratus semuanya',
          ),
          say(
            ['白色', '的', '裙子', '比', '红色', '的', '短'],
            'The white skirt is shorter than the red one',
            'Rok putih lebih pendek dari yang merah',
          ),
        ],
        answer: 1,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Cloze,
      lines: [
        say(
          ['这', '条', '裙子', '不', '大', '不', '小', '，', '很', '合适', '。'],
          'This skirt is neither big nor small; it fits well.',
          'Rok ini tidak besar dan tidak kecil, pas sekali.',
        ),
        say(
          ['白色', '的', '比', '红色', '的', '更', '好看', '，', '我', '的', '鞋', '也', '旧', '了', '。'],
          'The white one looks even nicer than the red one, and my shoes are old too.',
          'Yang putih lebih bagus dari yang merah, dan sepatuku juga sudah usang.',
        ),
        say(
          ['我们', '一共', '花', '了', '四', '百', '块', '钱', '。'],
          'We spent four hundred in total.',
          'Kami menghabiskan empat ratus semuanya.',
        ),
      ],
      gaps: [
        { line: 0, index: 9, options: ['合适', '满意', '选择', '一共'] },
        { line: 1, index: 5, options: ['更', '很', '太', '挺'] },
        { line: 1, index: 12, options: ['旧', '一共', '别的', '一样'] },
        { line: 2, index: 1, options: ['一共', '一样', '比较', '别的'] },
      ],
    },
    {
      kind: K.Compose,
      word: '合适',
      model: say(
        ['这', '双', '鞋', '大小', '很', '合适', '，', '我', '很', '满意', '。'],
        "These shoes are just the right size; I'm very happy with them.",
        'Sepatu ini ukurannya pas, aku sangat puas.',
      ),
      minChars: 8,
    },
  ],
};
