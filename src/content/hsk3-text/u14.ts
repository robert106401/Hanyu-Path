import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'The missing phone', id: 'Ponsel yang hilang' },
  lines: [
    {
      sentence: say(
        ['今天', '上午', '，', '丽娜', '突然', '发现', '她', '的', '手机', '不见', '了', '。'],
        'This morning Rina suddenly found that her phone was gone.',
        'Pagi ini Rina tiba-tiba sadar ponselnya tidak ada.',
      ),
    },
    {
      sentence: say(
        ['她', '很', '着急', '，', '以为', '手机', '丢', '了', '。'],
        'She was very worried and thought she had lost it.',
        'Dia sangat cemas dan mengira ponselnya hilang.',
      ),
    },
    {
      sentence: say(
        ['她', '在', '教室', '里', '看', '了', '半天', '，', '哪儿', '都', '没有', '。'],
        "She looked around the classroom for ages, but it wasn't anywhere.",
        'Dia mencari di kelas lama sekali, tapi tidak ada di mana pun.',
      ),
    },
    {
      sentence: say(
        ['同学', '们', '都', '来', '帮助', '她', '，', '可是', '一点儿', '办法', '也', '没有', '。'],
        'Her classmates all came to help, but nobody had any idea.',
        'Teman-teman datang membantu, tapi tidak ada yang punya cara.',
      ),
    },
    {
      sentence: say(
        ['中午', '，', '李明', '来', '找', '她', '。'],
        'At noon, Li Ming came to find her.',
        'Siang hari, Li Ming datang mencarinya.',
      ),
    },
    {
      sentence: say(
        ['李明', '说', '，', '早上', '丽娜', '把', '手机', '借', '给', '了', '他', '。'],
        'Li Ming said Rina had lent him her phone that morning.',
        'Li Ming bilang tadi pagi Rina meminjamkan ponselnya kepadanya.',
      ),
    },
    {
      sentence: say(
        ['丽娜', '觉得', '很', '奇怪', '，', '后', '来', '才', '知道', '是', '她', '忘记', '了', '。'],
        'Rina thought it was strange, then realised she had simply forgotten.',
        'Rina merasa aneh, lalu baru sadar dia yang lupa.',
      ),
    },
    {
      sentence: say(
        ['李明', '把', '手机', '还_huan', '给', '了', '她', '，', '她', '心里', '不', '着急', '了', '。'],
        'Li Ming gave the phone back to her, and she stopped worrying.',
        'Li Ming mengembalikan ponselnya, dan dia tidak cemas lagi.',
      ),
    },
  ],
};

/**
 * HSK3_U14_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U14_TEXT: Lesson = {
  id: 'hsk3-u14-text',
  title: { en: "Reading & writing: where's my phone?", id: 'Baca & tulis: di mana ponselku?' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['丽娜', '的', '手机', '怎么', '了', '？'],
          "What happened to Rina's phone?",
          'Ponsel Rina kenapa?',
        ),
        options: [
          say(['她', '借', '给', '了', '李明'], 'She had lent it to Li Ming', 'Dia meminjamkannya ke Li Ming'),
          say(['被', '人', '拿', '去', '了'], 'Someone took it', 'Diambil orang'),
          say(['丢', '在', '家', '里', '了'], 'She left it at home', 'Tertinggal di rumah'),
          say(['坏', '了'], 'It broke', 'Rusak'),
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
          ['发现', '手机', '不见', '了', '，', '丽娜', '心里', '怎么样', '？'],
          'How did Rina feel when her phone was gone?',
          'Bagaimana perasaan Rina saat ponselnya tidak ada?',
        ),
        options: [
          say(['很', '着急'], 'Very worried', 'Sangat cemas'),
          say(['很', '开心'], 'Very happy', 'Sangat senang'),
          say(['一点儿', '也', '不', '急'], 'Not worried at all', 'Sama sekali tidak cemas'),
          say(['很', '难听'], 'Unpleasant to hear', 'Tidak enak didengar'),
        ],
        answer: 0,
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
            ['同学', '们', '都', '来', '帮助', '她'],
            'Her classmates all came to help her',
            'Teman-teman semua datang membantunya',
          ),
          say(['手机', '在', '教室', '里'], 'The phone was in the classroom', 'Ponselnya ada di kelas'),
          say(['李明', '丢', '了', '手机'], 'Li Ming lost the phone', 'Li Ming menghilangkan ponselnya'),
          say(['丽娜', '没有', '忘记', '这', '件', '事'], "Rina hadn't forgotten", 'Rina tidak lupa'),
        ],
        answer: 0,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Order,
      items: [
        say(
          ['上午', '，', '丽娜', '发现', '手机', '不见', '了', '。'],
          'In the morning, Rina found her phone was gone.',
          'Pagi hari, Rina sadar ponselnya tidak ada.',
        ),
        say(
          ['她', '在', '教室', '里', '看', '了', '半天', '，', '哪儿', '都', '没有', '。'],
          "She looked around the classroom for ages; it wasn't anywhere.",
          'Dia mencari di kelas lama sekali; tidak ada di mana pun.',
        ),
        say(
          ['中午', '，', '李明', '来', '找', '她', '。'],
          'At noon, Li Ming came to find her.',
          'Siang hari, Li Ming datang mencarinya.',
        ),
        say(
          ['李明', '把', '手机', '还_huan', '给', '了', '她', '。'],
          'Li Ming gave the phone back to her.',
          'Li Ming mengembalikan ponselnya kepadanya.',
        ),
      ],
      hint: { en: 'Put the story in order.', id: 'Urutkan ceritanya.' },
    },
    {
      kind: K.Compose,
      word: '着急',
      model: say(
        ['手机', '不见', '了', '，', '我', '心里', '很', '着急', '。'],
        "My phone is gone, and I'm really worried.",
        'Ponselku hilang, aku sangat cemas.',
      ),
      minChars: 8,
    },
  ],
};
