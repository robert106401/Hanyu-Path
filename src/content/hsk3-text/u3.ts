import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'Grades are out', id: 'Nilai sudah keluar' },
  lines: [
    {
      speaker: Character.Rina,
      sentence: say(
        ['成绩', '出来', '了', '，', '我', '的', '数学', '有点儿', '差', '。'],
        'The grades are out. My maths is a bit weak.',
        'Nilai sudah keluar. Matematikaku agak jelek.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['只要', '你', '努力', '，', '成绩', '就', '会', '越', '来', '越', '好', '。'],
        'As long as you work hard, your grades will get better and better.',
        'Asal kamu rajin, nilaimu akan makin bagus.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['你', '的', '外语', '水平', '为什么', '提高', '得', '那么', '快', '？'],
        'Why has your foreign language (Indonesian) improved so fast?',
        'Kenapa bahasa asingmu (bahasa Indonesia) cepat sekali meningkat?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['我', '的', '方法', '很', '简单', '，', '每', '天', '复习', '，', '多', '说', '多', '用', '。'],
        'My method is simple: review every day, and speak and use it a lot.',
        'Caraku sederhana: mengulang setiap hari, banyak bicara dan banyak memakai.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['学', '外语', '，', '只有', '多', '练习', '，', '才', '能', '学', '好', '。'],
        'With a foreign language, only lots of practice makes you good.',
        'Belajar bahasa asing, hanya dengan banyak latihan baru bisa bagus.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '，', '我', '明天', '就', '去', '图书馆', '复习', '数学', '。'],
        "OK, I'll go to the library tomorrow to review maths.",
        'Oke, besok aku langsung ke perpustakaan untuk mengulang matematika.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['你', '弟弟', '上', '初中', '了', '，', '他', '今天', '又', '迟到', '了', '？'],
        'Your little brother is in junior high now. Was he late again today?',
        'Adikmu sudah SMP. Hari ini dia terlambat lagi?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['对', '，', '妈妈', '说', '他', '必须', '早', '一点儿', '起床', '。'],
        'Yes. Mum says he must get up a bit earlier.',
        'Iya. Ibu bilang dia harus bangun lebih pagi.',
      ),
    },
  ],
};

/**
 * HSK3_U3_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U3_TEXT: Lesson = {
  id: 'hsk3-u3-text',
  title: { en: 'Reading & writing: how to learn a language', id: 'Baca & tulis: cara belajar bahasa' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['丽娜', '哪个', '成绩', '有点儿', '差', '？'],
          "Which of Rina's grades is a bit weak?",
          'Nilai Rina yang mana yang agak jelek?',
        ),
        options: [
          say(['中文'], 'Chinese', 'Bahasa Mandarin'),
          say(['数学'], 'Maths', 'Matematika'),
          say(['外语'], 'Foreign languages', 'Bahasa asing'),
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
          ['李明', '学', '外语', '的', '方法', '是', '什么', '？'],
          "What is Li Ming's way of learning a foreign language?",
          'Bagaimana cara Li Ming belajar bahasa asing?',
        ),
        options: [
          say(
            ['每', '天', '复习', '，', '多', '说', '多', '用'],
            'Review every day, speak and use it a lot',
            'Mengulang setiap hari, banyak bicara dan memakai',
          ),
          say(['每', '天', '去', '图书馆'], 'Go to the library every day', 'Pergi ke perpustakaan setiap hari'),
          say(['只_zhi', '看', '书', '，', '不', '说话'], 'Only read, never speak', 'Hanya membaca, tidak berbicara'),
          say(['晚上', '很', '晚', '睡觉'], 'Go to bed very late', 'Tidur larut malam'),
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
            ['丽娜', '的', '数学', '成绩', '很', '好'],
            "Rina's maths grade is very good",
            'Nilai matematika Rina sangat bagus',
          ),
          say(
            ['李明', '的', '外语', '水平', '不', '高'],
            "Li Ming's foreign language isn't very good",
            'Bahasa asing Li Ming tidak bagus',
          ),
          say(
            ['丽娜', '的', '弟弟', '今天', '迟到', '了'],
            "Rina's brother was late today",
            'Adik Rina terlambat hari ini',
          ),
          say(['丽娜', '的', '弟弟', '上', '大学', '了'], "Rina's brother is at university", 'Adik Rina sudah kuliah'),
        ],
        answer: 2,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Cloze,
      lines: [
        say(
          ['只要', '你', '努力', '，', '成绩', '就', '会', '越', '来', '越', '好', '。'],
          'As long as you work hard, your grades will keep getting better.',
          'Asal kamu rajin, nilaimu akan makin bagus.',
        ),
        say(
          ['只有', '多', '练习', '，', '才', '能', '学', '好', '外语', '。'],
          'Only lots of practice lets you learn a foreign language well.',
          'Hanya dengan banyak latihan kamu bisa menguasai bahasa asing.',
        ),
        say(
          ['弟弟', '又', '迟到', '了', '，', '他', '必须', '早', '一点儿', '起床', '。'],
          'My brother was late again; he must get up earlier.',
          'Adikku terlambat lagi; dia harus bangun lebih pagi.',
        ),
      ],
      gaps: [
        { line: 0, index: 0, options: ['只要', '只有', '越', '必须'] },
        { line: 1, index: 0, options: ['只有', '只要', '一定', '常用'] },
        { line: 2, index: 6, options: ['必须', '容易', '简单', '有用'] },
      ],
    },
  ],
};
