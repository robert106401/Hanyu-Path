import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'After the exam', id: 'Sesudah ujian' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['考试', '结束', '了', '，', '我', '饿', '极', '了', '！'],
        "The exam's over and I'm starving!",
        'Ujian sudah selesai, aku lapar sekali!',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '也', '饿', '了', '。', '我们', '点', '外卖', '吧', '，', '你', '先', '看', '一下', '菜单', '。'],
        "Me too. Let's order takeaway. Have a look at the menu first.",
        'Aku juga lapar. Ayo pesan makanan. Kamu lihat menunya dulu.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['今天', '我', '请客', '！', '你', '想', '吃', '鸡', '还是', '面', '条', '？'],
        "It's my treat today! Do you want chicken or noodles?",
        'Hari ini aku yang traktir! Kamu mau ayam atau mi?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '吃', '鸡', '。', '我', '还', '想', '喝', '饮料', '或者', '矿泉水', '。'],
        "I'll have chicken. I'd also like a soft drink or mineral water.",
        'Aku makan ayam. Aku juga mau minuman atau air mineral.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['好', '，', '我', '先', '点', '菜', '，', '然后', '点', '饮料', '。'],
        "OK. I'll order the food first, then the drinks.",
        'Oke, aku pesan makanan dulu, lalu minumannya.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '做', '了', '一', '个', '蛋糕', '，', '你', '尝', '一下', '。'],
        'I made a cake. Have a taste.',
        'Aku membuat kue. Coba rasakan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['特别', '好吃', '！', '可是', '有点儿', '甜', '。'],
        "It's really good! But a bit sweet.",
        'Enak sekali! Tapi agak manis.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '放', '了', '很', '多', '糖', '。', '吃', '完', '了', '还', '有', '新鲜', '的', '西瓜', '。'],
        "I put in lots of sugar. After that there's fresh watermelon too.",
        'Aku pakai banyak gula. Sesudah itu masih ada semangka segar.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['太', '好', '了', '，', '今天', '吃', '得', '特别', '饱', '！'],
        "Great, I'm really full today!",
        'Asyik, hari ini aku kenyang sekali!',
      ),
    },
  ],
};

/**
 * HSK3_U7_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U7_TEXT: Lesson = {
  id: 'hsk3-u7-text',
  title: { en: "Reading & writing: Li Ming's treat", id: 'Baca & tulis: traktiran Li Ming' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(['今天', '谁', '请客', '？'], 'Who is paying today?', 'Siapa yang traktir hari ini?'),
        options: [
          say(['丽娜'], 'Rina', 'Rina'),
          say(['李明'], 'Li Ming', 'Li Ming'),
          say(['王', '老师'], 'Teacher Wang', 'Guru Wang'),
          say(['丽娜', '的', '姐姐'], "Rina's sister", 'Kakak Rina'),
        ],
        answer: 1,
      },
    },
    { kind: K.Study, passage: PASSAGE },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(['丽娜', '想', '喝', '什么', '？'], 'What does Rina want to drink?', 'Rina mau minum apa?'),
        options: [
          say(['饮料', '或者', '矿泉水'], 'A soft drink or mineral water', 'Minuman atau air mineral'),
          say(['茶'], 'Tea', 'Teh'),
          say(['牛奶'], 'Milk', 'Susu'),
          say(['咖啡'], 'Coffee', 'Kopi'),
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
          ['李明', '觉得', '蛋糕', '怎么样', '？'],
          'What does Li Ming think of the cake?',
          'Menurut Li Ming kuenya bagaimana?',
        ),
        options: [
          say(['不', '好吃'], "It's not good", 'Tidak enak'),
          say(['很', '好吃', '，', '有点儿', '甜'], 'Very good, a bit sweet', 'Enak sekali, agak manis'),
          say(['不', '太', '新鲜'], 'Not very fresh', 'Kurang segar'),
          say(['太', '小', '了'], 'Too small', 'Terlalu kecil'),
        ],
        answer: 1,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Order,
      items: [
        say(
          ['考试', '结束', '了', '，', '李明', '和', '丽娜', '都', '饿', '了', '。'],
          'After the exam, Li Ming and Rina were both hungry.',
          'Sesudah ujian, Li Ming dan Rina lapar.',
        ),
        say(['他们', '先', '看', '了', '菜单', '。'], 'First they looked at the menu.', 'Mereka melihat menu dulu.'),
        say(
          ['然后', '李明', '点', '了', '外卖', '。'],
          'Then Li Ming ordered takeaway.',
          'Lalu Li Ming memesan makanan.',
        ),
        say(
          ['吃', '完', '饭', '，', '李明', '尝', '了', '丽娜', '的', '蛋糕', '。'],
          "After the meal Li Ming tasted Rina's cake.",
          'Sesudah makan, Li Ming mencicipi kue Rina.',
        ),
        say(
          ['最后', '他们', '吃', '了', '西瓜', '。'],
          'Last, they ate watermelon.',
          'Terakhir mereka makan semangka.',
        ),
      ],
      hint: { en: 'Put what they did in order.', id: 'Urutkan apa yang mereka lakukan.' },
    },
    {
      kind: K.Compose,
      word: '先',
      model: say(
        ['我们', '先', '吃', '饭', '，', '然后', '去', '看', '电影', '。'],
        "Let's eat first and then go to see a film.",
        'Kita makan dulu, lalu nonton film.',
      ),
      minChars: 8,
    },
  ],
};
