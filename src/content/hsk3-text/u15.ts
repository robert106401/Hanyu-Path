import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'A phone call to Beijing', id: 'Telepon ke Beijing' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '你', '真', '的', '要', '来', '北京', '留学', '吗', '？'],
        'Rina, are you really coming to Beijing to study?',
        'Rina, kamu benar-benar mau kuliah di Beijing?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['是', '的', '，', '我', '已经', '决定', '了', '。', '这个', '机会', '是', '很', '重要', '的', '。'],
        "Yes, I've decided. This chance really is important.",
        'Ya, aku sudah memutuskan. Kesempatan ini memang penting.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(['你', '爸爸', '妈妈', '同意', '吗', '？'], 'Do your mum and dad agree?', 'Ayah dan ibumu setuju?'),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['妈妈', '开始', '有点儿', '担心', '，', '现在', '她', '也', '同意', '了', '。'],
        'Mum was a bit worried at first, but now she agrees too.',
        'Awalnya Ibu agak khawatir, sekarang dia juga setuju.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['太', '好', '了', '！', '你', '打算', '什么', '时候', '来', '？'],
        'Great! When are you planning to come?',
        'Bagus! Kamu berencana datang kapan?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '八',
          '月',
          '放假',
          '以后',
          '就',
          '去',
          '。',
          '从',
          '今天',
          '起',
          '，',
          '我',
          '要',
          '准备',
          '护照',
          '和',
          '行李',
          '。',
        ],
        "Right after the August holiday starts. From today I'm getting my passport and luggage ready.",
        'Begitu liburan Agustus mulai. Mulai hari ini aku menyiapkan paspor dan barang bawaan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['放心', '吧', '，', '到', '了', '北京', '，', '我', '带', '你', '去', '玩', '。'],
        "Don't worry. When you get to Beijing, I'll show you around.",
        'Tenang saja, sampai di Beijing aku ajak kamu jalan-jalan.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['谢谢', '你', '！', '我', '相信', '这', '一', '年', '会', '很', '有意思', '。'],
        "Thank you! I'm sure this year will be really interesting.",
        'Terima kasih! Aku yakin tahun ini akan sangat menarik.',
      ),
    },
  ],
};

/**
 * HSK3_U15_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U15_TEXT: Lesson = {
  id: 'hsk3-u15-text',
  title: { en: "Reading & writing: Rina's big decision", id: 'Baca & tulis: keputusan besar Rina' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['丽娜', '打算', '什么', '时候', '去', '北京', '？'],
          'When is Rina planning to go to Beijing?',
          'Rina berencana pergi ke Beijing kapan?',
        ),
        options: [
          say(['放假', '以前'], 'Before the holiday', 'Sebelum liburan'),
          say(['八', '月', '放假', '以后'], 'After the August holiday starts', 'Sesudah liburan Agustus mulai'),
          say(['后年'], 'The year after next', 'Dua tahun lagi'),
          say(['后天'], 'The day after tomorrow', 'Lusa'),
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
          ['丽娜', '的', '妈妈', '开始', '的', '时候', '怎么样', '？'],
          "How did Rina's mum feel at first?",
          'Bagaimana perasaan ibu Rina pada awalnya?',
        ),
        options: [
          say(['有点儿', '担心'], 'A bit worried', 'Agak khawatir'),
          say(['非常', '高兴'], 'Very happy', 'Sangat senang'),
          say(
            ['不', '让', '丽娜', '学', '中文'],
            "She wouldn't let Rina learn Chinese",
            'Tidak mengizinkan Rina belajar bahasa Mandarin',
          ),
          say(['想', '跟', '丽娜', '一起', '去'], 'She wanted to go with Rina', 'Ingin pergi bersama Rina'),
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
          say(['李明', '现在', '在', '北京'], 'Li Ming is in Beijing now', 'Li Ming sekarang di Beijing'),
          say(['丽娜', '还', '没有', '决定'], "Rina hasn't decided yet", 'Rina belum memutuskan'),
          say(
            ['丽娜', '的', '爸爸', '妈妈', '不', '同意'],
            "Rina's parents don't agree",
            'Orang tua Rina tidak setuju',
          ),
          say(['李明', '要', '去', '雅加达'], 'Li Ming is going to Jakarta', 'Li Ming mau ke Jakarta'),
        ],
        answer: 0,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Order,
      items: [
        say(
          ['丽娜', '有', '了', '一', '个', '去', '北京', '留学', '的', '机会', '。'],
          'Rina got a chance to study in Beijing.',
          'Rina mendapat kesempatan kuliah di Beijing.',
        ),
        say(
          ['她', '想', '了', '几', '天', '，', '最后', '决定', '去', '。'],
          'She thought for a few days and finally decided to go.',
          'Dia berpikir beberapa hari, akhirnya memutuskan pergi.',
        ),
        say(['爸爸', '妈妈', '也', '同意', '了', '。'], 'Her parents agreed too.', 'Lalu orang tuanya juga setuju.'),
        say(
          ['从', '那', '天', '起', '，', '她', '开始', '准备', '护照', '和', '行李', '。'],
          'From that day she started getting her passport and luggage ready.',
          'Sejak hari itu dia mulai menyiapkan paspor dan barang bawaan.',
        ),
        say(
          ['八', '月', '放假', '以后', '，', '她', '就', '要', '去', '北京', '了', '。'],
          'After the August holiday starts, she will go to Beijing.',
          'Sesudah liburan Agustus mulai, dia akan berangkat ke Beijing.',
        ),
      ],
      hint: { en: "Put Rina's story in order.", id: 'Urutkan cerita Rina.' },
    },
    {
      kind: K.Compose,
      word: '打算',
      model: say(
        ['我', '打算', '后年', '去', '中国', '留学', '。'],
        'I plan to study in China the year after next.',
        'Aku berencana kuliah di Tiongkok dua tahun lagi.',
      ),
      minChars: 8,
    },
  ],
};
