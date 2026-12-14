import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'New faces in our class', id: 'Wajah baru di kelas kami' },
  lines: [
    {
      speaker: Character.Rina,
      sentence: say(
        ['李明', '，', '新', '学期', '我们', '班', '有', '两', '个', '新', '同学', '。'],
        'Li Ming, our class has two new classmates this term.',
        'Li Ming, semester ini kelas kami punya dua teman baru.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(['他们', '来自', '哪儿', '？'], 'Where are they from?', 'Mereka dari mana?'),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['他们', '都', '来自', '中国', '，', '一', '个', '是', '男生', '，', '一', '个', '是', '女生', '。'],
        "They're both from China. One is a boy and one is a girl.",
        'Mereka berdua dari Tiongkok. Satu cowok dan satu cewek.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(['他们', '长_zhang', '得', '怎么样', '？'], 'What do they look like?', 'Mereka seperti apa?'),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['男生', '又', '高', '又', '瘦', '，', '头发', '不', '长', '。'],
        "The boy is tall and thin, and his hair isn't long.",
        'Cowoknya tinggi dan kurus, rambutnya tidak panjang.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['女生', '有点儿', '矮', '，', '眼睛', '很', '大', '，', '很', '可爱', '。'],
        "The girl is a bit short, with big eyes. She's very cute.",
        'Ceweknya agak pendek, matanya besar, lucu sekali.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['那个', '男生', '长_zhang', '得', '像', '我', '吗', '？'],
        'Does the boy look like me?',
        'Apakah cowok itu mirip aku?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['有', '一点儿', '像', '！', '他', '也', '很', '聪明', '，', '老师', '的', '问题', '他', '都', '会', '。'],
        "A little! He's clever too. He knows the answer to every question the teacher asks.",
        'Sedikit mirip! Dia juga pintar, semua pertanyaan guru bisa dia jawab.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['下课', '了', '，', '我们', '一起', '去', '认识', '他们', '吧', '。'],
        "Class is over. Let's go and meet them together.",
        'Kelas sudah selesai. Ayo kita kenalan dengan mereka.',
      ),
    },
  ],
};

/**
 * HSK3_U1_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U1_TEXT: Lesson = {
  id: 'hsk3-u1-text',
  title: { en: 'Reading & writing: two new classmates', id: 'Baca & tulis: dua teman sekelas baru' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['新', '同学', '来自', '哪儿', '？'],
          'Where are the new classmates from?',
          'Teman baru itu dari mana?',
        ),
        options: [
          say(['来自', '中国'], 'From China', 'Dari Tiongkok'),
          say(['来自', '印度尼西亚'], 'From Indonesia', 'Dari Indonesia'),
          say(
            ['一', '个', '来自', '中国', '，', '一', '个', '来自', '印度尼西亚'],
            'One from China, one from Indonesia',
            'Satu dari Tiongkok, satu dari Indonesia',
          ),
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
          ['那个', '女生', '长_zhang', '得', '怎么样', '？'],
          'What does the girl look like?',
          'Cewek itu seperti apa?',
        ),
        options: [
          say(['又', '高', '又', '瘦'], 'Tall and thin', 'Tinggi dan kurus'),
          say(['有点儿', '矮', '，', '眼睛', '很', '大'], 'A bit short, with big eyes', 'Agak pendek, matanya besar'),
          say(['头发', '不', '长'], "Her hair isn't long", 'Rambutnya tidak panjang'),
          say(['很', '胖'], 'Quite plump', 'Agak gemuk'),
        ],
        answer: 1,
      },
      part: { index: 1, of: 2 },
    },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['下面', '哪个', '是', '对', '的', '？'],
          'Which of these is true?',
          'Menurut dialog, mana yang benar?',
        ),
        options: [
          say(
            ['两', '个', '新', '同学', '都', '是', '女生'],
            'Both new classmates are girls',
            'Dua teman baru itu cewek semua',
          ),
          say(
            ['男生', '长_zhang', '得', '有', '一点儿', '像', '李明'],
            'The boy looks a little like Li Ming',
            'Cowok itu agak mirip Li Ming',
          ),
          say(
            ['李明', '不', '想', '认识', '新', '同学'],
            "Li Ming doesn't want to meet them",
            'Li Ming tidak mau kenalan',
          ),
          say(['男生', '有点儿', '矮'], 'The boy is a bit short', 'Cowok itu agak pendek'),
        ],
        answer: 1,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Cloze,
      lines: [
        say(
          ['新', '学期', '我们', '班', '有', '两', '个', '新', '同学', '，', '他们', '都', '来自', '中国', '。'],
          'Two new classmates joined our class this term; both are from China.',
          'Semester ini ada dua teman baru di kelas kami; mereka dari Tiongkok.',
        ),
        say(
          ['男生', '又', '高', '又', '瘦', '，', '女生', '眼睛', '很', '大', '，', '很', '可爱', '。'],
          'The boy is tall and thin; the girl has big eyes and is cute.',
          'Cowoknya tinggi dan kurus; ceweknya bermata besar dan lucu.',
        ),
        say(
          ['那个', '男生', '长_zhang', '得', '有', '一点儿', '像', '李明', '。'],
          'The boy looks a little like Li Ming.',
          'Cowok itu agak mirip Li Ming.',
        ),
      ],
      gaps: [
        { line: 0, index: 12, options: ['来自', '出生', '认得', '像'] },
        { line: 1, index: 1, options: ['又', '也', '很', '还'] },
        { line: 1, index: 12, options: ['可爱', '年级', '耳朵', '学期'] },
        { line: 2, index: 6, options: ['像', '来自', '认得', '出生'] },
      ],
    },
  ],
};
