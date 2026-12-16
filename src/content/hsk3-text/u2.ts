import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'A Chinese class', id: 'Pelajaran bahasa Mandarin' },
  lines: [
    {
      speaker: Character.Wang,
      sentence: say(
        ['同学', '们', '，', '今天', '我们', '学习', '第', '十', '二', '课', '的', '课文', '。'],
        "Class, today we're studying the text of lesson 12.",
        'Anak-anak, hari ini kita belajar teks pelajaran dua belas.',
      ),
    },
    {
      speaker: Character.Wang,
      sentence: say(
        ['我', '读', '一', '遍', '，', '你们', '听', '一下', '。'],
        "I'll read it once; you listen.",
        'Saya bacakan sekali, kalian dengarkan.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['老师', '，', '黑板', '上', '的', '字', '我', '看', '不', '清楚', '。'],
        "Teacher, I can't see the words on the blackboard clearly.",
        'Pak Guru, saya tidak bisa melihat tulisan di papan tulis dengan jelas.',
      ),
    },
    {
      speaker: Character.Wang,
      sentence: say(
        ['好', '，', '我', '再', '写', '一', '遍', '，', '写', '大', '一点儿', '。'],
        "OK, I'll write it again, a bit bigger.",
        'Baik, saya tulis sekali lagi, lebih besar.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['老师', '，', '这个', '句子', '是', '什么', '意思', '？', '我', '听', '不', '懂', '。'],
        "Teacher, what does this sentence mean? I don't understand it.",
        'Pak Guru, kalimat ini artinya apa? Saya tidak mengerti.',
      ),
    },
    {
      speaker: Character.Wang,
      sentence: say(
        ['你们', '查', '一下', '词典', '，', '再', '记', '在', '笔记本', '上', '。'],
        'Look it up in the dictionary and write it down in your notebooks.',
        'Cari di kamus, lalu catat di buku catatan.',
      ),
    },
    {
      speaker: Character.Wang,
      sentence: say(
        ['现在', '我们', '一', '句', '一', '句', '地', '读', '课文', '。'],
        "Now let's read the text sentence by sentence.",
        'Sekarang kita baca teksnya kalimat demi kalimat.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '明白', '了', '！', '今天', '的', '作业', '是', '练习', '三', '，', '对', '吗', '？'],
        "I get it now! Today's homework is exercise 3, right?",
        'Saya mengerti! PR hari ini latihan tiga, betul?',
      ),
    },
    {
      speaker: Character.Wang,
      sentence: say(
        ['对', '，', '作业', '不', '多', '，', '明天', '给', '我', '。'],
        "Yes. There isn't much homework; give it to me tomorrow.",
        'Betul. PR-nya tidak banyak, berikan kepada saya besok.',
      ),
    },
  ],
};

/**
 * HSK3_U2_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U2_TEXT: Lesson = {
  id: 'hsk3-u2-text',
  title: { en: "Reading & writing: in Teacher Wang's class", id: 'Baca & tulis: di kelas Guru Wang' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['丽娜', '看', '不', '清楚', '什么', '？'],
          "What can't Rina see clearly?",
          'Apa yang tidak bisa dilihat Rina dengan jelas?',
        ),
        options: [
          say(['课本', '上', '的', '字'], 'The words in the textbook', 'Tulisan di buku pelajaran'),
          say(['黑板', '上', '的', '字'], 'The words on the blackboard', 'Tulisan di papan tulis'),
          say(['笔记本', '上', '的', '字'], 'The words in her notebook', 'Tulisan di buku catatan'),
          say(['词典', '上', '的', '字'], 'The words in the dictionary', 'Tulisan di kamus'),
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
          ['李明', '听', '不', '懂', '句子', '，', '老师', '让', '大家', '做', '什么', '？'],
          "Li Ming doesn't understand a sentence. What does the teacher tell everyone to do?",
          'Li Ming tidak mengerti satu kalimat. Guru menyuruh semua orang melakukan apa?',
        ),
        options: [
          say(['再', '读', '三', '遍', '课文'], 'Read the text three more times', 'Membaca teksnya tiga kali lagi'),
          say(
            ['查', '词典', '，', '记', '在', '笔记本', '上'],
            'Look it up and write it in their notebooks',
            'Mencari di kamus dan mencatat di buku catatan',
          ),
          say(['写', '在', '黑板', '上'], 'Write it on the blackboard', 'Menulis di papan tulis'),
          say(['明天', '再', '学习'], 'Study it tomorrow', 'Belajar lagi besok'),
        ],
        answer: 1,
      },
      part: { index: 1, of: 2 },
    },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(['今天', '的', '作业', '是', '什么', '？'], "What is today's homework?", 'PR hari ini apa?'),
        options: [
          say(['练习', '二'], 'Exercise 2', 'Latihan dua'),
          say(['写', '课文'], 'Write out the text', 'Menulis teks'),
          say(['练习', '三'], 'Exercise 3', 'Latihan tiga'),
          say(['查', '十', '二', '个', '词'], 'Look up twelve words', 'Mencari dua belas kata'),
        ],
        answer: 2,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Cloze,
      lines: [
        say(
          ['黑板', '上', '的', '字', '太', '小', '了', '，', '我', '看', '不', '清楚', '。'],
          "The words on the board are too small; I can't see them clearly.",
          'Tulisan di papan terlalu kecil; saya tidak bisa melihatnya dengan jelas.',
        ),
        say(
          ['王', '老师', '读', '了', '一', '遍', '课文', '，', '我们', '都', '在', '听', '。'],
          'Teacher Wang read the text once, and we listened.',
          'Guru Wang membacakan teksnya sekali, dan kami mendengarkan.',
        ),
        say(
          ['这个', '词', '是', '什么', '意思', '？', '我们', '查', '一下', '词典', '吧', '。'],
          "What does this word mean? Let's look it up in the dictionary.",
          'Kata ini artinya apa? Ayo kita cari di kamus.',
        ),
      ],
      gaps: [
        { line: 0, index: 11, options: ['清楚', '明白', '回答', '记'] },
        { line: 1, index: 5, options: ['遍', '纸', '铅笔', '黑板'] },
        { line: 2, index: 7, options: ['查', '记', '回答', '练习'] },
      ],
    },
  ],
};
