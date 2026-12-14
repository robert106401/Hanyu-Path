import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'Get well soon', id: 'Cepat sembuh' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '你', '今天', '怎么', '没有', '来', '上课', '？'],
        "Rina, why didn't you come to class today?",
        'Rina, kenapa hari ini kamu tidak masuk kelas?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '感冒', '了', '，', '前天', '晚上', '开始', '发烧', '。'],
        "I've got a cold. I started running a fever the night before last.",
        'Aku masuk angin. Sejak kemarin lusa malam aku mulai demam.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['你', '去', '医院', '检查', '了', '吗', '？'],
        'Did you go to the hospital for a check-up?',
        'Kamu sudah periksa ke rumah sakit?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '妈妈', '是', '医生', '，', '她', '给', '我', '检查', '了', '。'],
        'My mum is a doctor; she checked me.',
        'Ibuku dokter, dia sudah memeriksaku.',
      ),
    },
    { speaker: Character.Li, sentence: say(['她', '怎么', '说', '？'], 'What did she say?', 'Dia bilang apa?') },
    {
      speaker: Character.Rina,
      sentence: say(
        ['她', '说', '我', '得_dei', '多', '喝', '水', '，', '多', '休息', '，', '最好', '别', '出去', '。'],
        'She said I have to drink lots of water, rest a lot, and better not go out.',
        'Katanya aku harus banyak minum air, banyak istirahat, sebaiknya jangan keluar.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['最近', '很', '多', '同学', '都', '感冒', '了', '，', '你', '要', '注意', '身体', '。'],
        'Lots of classmates have caught colds lately. Take care of yourself.',
        'Akhir-akhir ini banyak teman yang masuk angin. Jaga kesehatanmu.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '的', '。', '我', '吃', '了', '药', '就', '睡觉', '。'],
        "OK. I'll go to sleep as soon as I've taken my medicine.",
        'Baik. Habis minum obat aku langsung tidur.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['明天', '我', '给', '你', '打电话', '，', '告诉', '你', '今天', '学', '了', '什么', '。'],
        "Tomorrow I'll call you and tell you what we learned today.",
        'Besok aku telepon kamu dan cerita apa yang kami pelajari hari ini.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(['太', '好', '了', '，', '谢谢', '你', '！'], 'Great, thank you!', 'Bagus sekali, terima kasih!'),
    },
  ],
};

/**
 * HSK3_U9_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U9_TEXT: Lesson = {
  id: 'hsk3-u9-text',
  title: { en: 'Reading & writing: a call from Li Ming', id: 'Baca & tulis: telepon dari Li Ming' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(['丽娜', '怎么', '了', '？'], "What's wrong with Rina?", 'Rina kenapa?'),
        options: [
          say(['感冒', '了', '，', '还', '发烧'], 'She has a cold and a fever', 'Masuk angin dan demam'),
          say(['腿', '很', '疼'], 'Her leg hurts', 'Kakinya sakit'),
          say(['牙', '疼', '得', '很'], 'Her tooth hurts badly', 'Giginya sakit sekali'),
          say(['住院', '了'], "She's in hospital", 'Dirawat di rumah sakit'),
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
          ['妈妈', '说', '丽娜', '应该', '怎么', '做', '？'],
          'What did Mum say Rina should do?',
          'Kata Ibu, Rina harus bagaimana?',
        ),
        options: [
          say(['多', '喝', '水', '，', '多', '休息'], 'Drink lots of water and rest', 'Banyak minum air dan istirahat'),
          say(['去', '医院', '检查'], 'Go to hospital for a check-up', 'Periksa ke rumah sakit'),
          say(['明天', '去', '上课'], 'Go to class tomorrow', 'Besok masuk kelas'),
          say(['多', '出去', '运动'], 'Go out and exercise more', 'Lebih banyak keluar dan berolahraga'),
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
            ['最近', '很', '多', '同学', '感冒', '了'],
            'Many classmates have had colds lately',
            'Akhir-akhir ini banyak teman masuk angin',
          ),
          say(['丽娜', '今天', '去', '上课', '了'], 'Rina went to class today', 'Rina masuk kelas hari ini'),
          say(['李明', '也', '发烧', '了'], 'Li Ming has a fever too', 'Li Ming juga demam'),
          say(['丽娜', '不', '想', '吃', '药'], "Rina doesn't want to take medicine", 'Rina tidak mau minum obat'),
        ],
        answer: 0,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Order,
      items: [
        say(
          ['前天', '晚上', '，', '丽娜', '开始', '发烧', '。'],
          'The night before last, Rina started running a fever.',
          'Kemarin lusa malam, Rina mulai demam.',
        ),
        say(
          ['第', '二', '天', '，', '妈妈', '给', '她', '检查', '了', '身体', '。'],
          'The next day, Mum gave her a check-up.',
          'Keesokan harinya, Ibu memeriksa badannya.',
        ),
        say(
          ['妈妈', '说', '她', '得_dei', '多', '休息', '，', '多', '喝', '水', '。'],
          'Mum said she had to rest and drink lots of water.',
          'Ibu bilang dia harus banyak istirahat dan minum air.',
        ),
        say(
          ['今天', '她', '没有', '去', '上课', '，', '李明', '给', '她', '打', '了', '电话', '。'],
          'Today she missed class, and Li Ming phoned her.',
          'Hari ini dia tidak masuk kelas, dan Li Ming meneleponnya.',
        ),
      ],
      hint: { en: 'Put the story in order.', id: 'Urutkan ceritanya.' },
    },
    {
      kind: K.Compose,
      word: '应该',
      model: say(
        ['感冒', '的', '时候', '，', '你', '应该', '多', '喝', '水', '。'],
        'When you have a cold, you should drink lots of water.',
        'Kalau masuk angin, kamu harus banyak minum air.',
      ),
      minChars: 8,
    },
  ],
};
