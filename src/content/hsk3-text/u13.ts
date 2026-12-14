import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'Music, drawing and games', id: 'Musik, menggambar, dan gim' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '星期', '六', '你', '喜欢', '做', '什么', '？'],
        'Rina, what do you like doing on Saturdays?',
        'Rina, hari Sabtu kamu suka ngapain?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '喜欢', '一边', '听', '音乐', '一边', '画', '画', '。'],
        'I like listening to music while I draw.',
        'Aku suka menggambar sambil mendengarkan musik.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['你', '对', '什么', '音乐', '感兴趣', '？'],
        'What kind of music are you interested in?',
        'Kamu tertarik musik apa?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['中国', '音乐', '和', '印度尼西亚', '音乐', '，', '我', '都', '很', '喜爱', '。'],
        'I love both Chinese and Indonesian music.',
        'Musik Tiongkok dan Indonesia, aku suka dua-duanya.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['我', '除了', '听', '音乐', '以外', '，', '还', '喜欢', '玩', '游戏', '。'],
        'Apart from listening to music, I also like playing games.',
        'Selain mendengarkan musik, aku juga suka main gim.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['游戏', '？', '我', '觉得', '游戏', '的', '声音', '太', '难听', '了', '！'],
        'Games? I think game sounds are awful!',
        'Gim? Menurutku suara gim jelek sekali!',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['我', '玩', '游戏', '的', '时候', '用', '耳机', '，', '你', '听', '不', '见', '。'],
        "I use earphones when I play, so you can't hear it.",
        'Aku pakai earphone waktu main, jadi kamu tidak dengar.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['那', '下', '个', '星期', '六', '，', '我们', '一起', '去', '看', '画家', '的', '画', '吧', '！'],
        "Then next Saturday, let's go and see a painter's pictures together!",
        'Kalau begitu Sabtu depan, ayo kita lihat lukisan pelukis bersama!',
      ),
    },
  ],
};

/**
 * HSK3_U13_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U13_TEXT: Lesson = {
  id: 'hsk3-u13-text',
  title: { en: 'Reading & writing: what do you do for fun?', id: 'Baca & tulis: apa hobimu?' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['丽娜', '喜欢', '一边', '听', '音乐', '一边', '做', '什么', '？'],
          'What does Rina like doing while listening to music?',
          'Rina suka melakukan apa sambil mendengarkan musik?',
        ),
        options: [
          say(['画', '画'], 'Drawing', 'Menggambar'),
          say(['玩', '游戏'], 'Playing games', 'Main gim'),
          say(['唱', '歌'], 'Singing', 'Bernyanyi'),
          say(['看', '书'], 'Reading', 'Membaca buku'),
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
          ['丽娜', '觉得', '游戏', '的', '声音', '怎么样', '？'],
          'What does Rina think of game sounds?',
          'Menurut Rina, suara gim bagaimana?',
        ),
        options: [
          say(['很', '难听'], 'Awful', 'Jelek sekali'),
          say(['很', '好听'], 'Lovely', 'Enak didengar'),
          say(['很', '有意思'], 'Interesting', 'Menarik'),
          say(['一点儿', '也', '不', '大'], 'Not loud at all', 'Sama sekali tidak keras'),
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
          ['除了', '听', '音乐', '以外', '，', '李明', '还', '喜欢', '做', '什么', '？'],
          'Apart from music, what else does Li Ming like?',
          'Selain musik, Li Ming suka apa lagi?',
        ),
        options: [
          say(['玩', '游戏'], 'Playing games', 'Main gim'),
          say(['画', '画'], 'Drawing', 'Menggambar'),
          say(['看', '画家', '的', '画'], 'Looking at paintings', 'Melihat lukisan'),
          say(['唱', '歌'], 'Singing', 'Bernyanyi'),
        ],
        answer: 0,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Cloze,
      lines: [
        say(
          ['我', '喜欢', '一边', '听', '音乐', '一边', '画', '画', '。'],
          'I like drawing while listening to music.',
          'Aku suka menggambar sambil mendengarkan musik.',
        ),
        say(
          ['他', '对', '中国', '音乐', '很', '感兴趣', '。'],
          "He's very interested in Chinese music.",
          'Dia sangat tertarik pada musik Tiongkok.',
        ),
        say(
          ['除了', '游戏', '以外', '，', '他', '还', '喜欢', '音乐', '。'],
          'Apart from games, he also likes music.',
          'Selain gim, dia juga suka musik.',
        ),
      ],
      gaps: [
        { line: 0, index: 2, options: ['一边', '除了', '比如', '面前'] },
        { line: 0, index: 5, options: ['一边', '以外', '除了', '比如'] },
        { line: 1, index: 5, options: ['感兴趣', '兴趣', '声音', '名人'] },
        { line: 2, index: 2, options: ['以外', '一边', '比如', '面前'] },
      ],
    },
    {
      kind: K.Compose,
      word: '一边',
      model: say(
        ['我', '喜欢', '一边', '吃', '饭', '一边', '听', '音乐', '。'],
        'I like listening to music while I eat.',
        'Aku suka mendengarkan musik sambil makan.',
      ),
      minChars: 8,
    },
  ],
};
