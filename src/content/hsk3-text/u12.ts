import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'Helping out in the holidays', id: 'Membantu di masa liburan' },
  lines: [
    {
      sentence: say(
        ['学校', '不', '上课', '的', '时候', '，', '丽娜', '在', '一', '家', '中国', '公司', '帮忙', '。'],
        'While school was out, Rina helped out at a Chinese company.',
        'Saat liburan, Rina membantu di sebuah perusahaan Tiongkok.',
      ),
    },
    {
      sentence: say(
        ['她', '的', '办公室', '在', '十', '二', '层', '，', '同事', '们', '对', '她', '都', '很', '好', '。'],
        'Her office was on the twelfth floor, and her colleagues were all kind to her.',
        'Kantornya di lantai dua belas, dan rekan-rekannya semua baik padanya.',
      ),
    },
    {
      sentence: say(
        ['每', '个', '工作日', '，', '她', '早上', '八', '点', '三', '刻', '到', '公司', '。'],
        'Every working day she got to the office at a quarter to nine.',
        'Setiap hari kerja, dia tiba di kantor pukul sembilan kurang seperempat.',
      ),
    },
    {
      sentence: say(
        ['她', '先', '打开', '电脑', '，', '看', '一下', '邮箱', '里', '的', '邮件', '。'],
        'First she turned on the computer and checked the emails in her inbox.',
        'Pertama dia menyalakan komputer dan melihat email di kotak masuknya.',
      ),
    },
    {
      sentence: say(
        ['九', '点', '，', '经理', '和', '大家', '一起', '开会', '。'],
        'At nine, the manager held a meeting with everyone.',
        'Pukul sembilan, manajer rapat bersama semua orang.',
      ),
    },
    {
      sentence: say(
        ['开会', '的', '时候', '，', '大家', '都', '要', '关机', '。'],
        'During the meeting everyone had to switch off their phones.',
        'Saat rapat, semua orang harus mematikan ponsel.',
      ),
    },
    {
      sentence: say(
        ['经理', '要求', '大家', '星期', '五', '完成', '工作', '。'],
        'The manager asked everyone to finish the work by Friday.',
        'Manajer meminta semua orang menyelesaikan pekerjaan hari Jumat.',
      ),
    },
    {
      sentence: say(
        ['下午', '五', '点', '，', '丽娜', '给', '经理', '发', '了', '一', '个', '邮件', '。'],
        'At five in the afternoon, Rina sent the manager an email.',
        'Pukul lima sore, Rina mengirim email kepada manajer.',
      ),
    },
    {
      sentence: say(
        ['她', '觉得', '在', '办公室', '工作', '很', '有意思', '。'],
        'She found working in an office really interesting.',
        'Dia merasa bekerja di kantor sangat menarik.',
      ),
    },
  ],
};

/**
 * HSK3_U12_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U12_TEXT: Lesson = {
  id: 'hsk3-u12-text',
  title: { en: 'Reading & writing: a day at the office', id: 'Baca & tulis: sehari di kantor' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['丽娜', '每', '天', '几', '点', '到', '公司', '？'],
          'What time does Rina get to the office every day?',
          'Rina tiba di kantor jam berapa setiap hari?',
        ),
        options: [
          say(['八', '点', '三', '刻'], 'A quarter to nine', 'Pukul sembilan kurang seperempat'),
          say(['八', '点', '一', '刻'], 'A quarter past eight', 'Pukul delapan lewat seperempat'),
          say(['九', '点'], "Nine o'clock", 'Pukul sembilan'),
          say(['五', '点'], "Five o'clock", 'Pukul lima'),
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
          ['开会', '的', '时候', '，', '大家', '要', '做', '什么', '？'],
          'What does everyone have to do during the meeting?',
          'Saat rapat, semua orang harus apa?',
        ),
        options: [
          say(['关机'], 'Switch off their phones', 'Mematikan ponsel'),
          say(['发', '邮件'], 'Send emails', 'Mengirim email'),
          say(['打开', '电脑'], 'Turn on the computer', 'Menyalakan komputer'),
          say(['休假'], 'Take time off', 'Mengambil cuti'),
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
            ['丽娜', '在', '一', '家', '中国', '公司', '帮忙'],
            'Rina helps out at a Chinese company',
            'Rina membantu di perusahaan Tiongkok',
          ),
          say(['丽娜', '是', '公司', '的', '经理'], 'Rina is the company manager', 'Rina manajer perusahaan itu'),
          say(['办公室', '在', '八', '层'], 'The office is on the eighth floor', 'Kantornya di lantai delapan'),
          say(
            ['经理', '要求', '大家', '星期', '一', '完成', '工作'],
            'The manager wants the work done by Monday',
            'Manajer meminta pekerjaan selesai hari Senin',
          ),
        ],
        answer: 0,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Order,
      items: [
        say(
          ['早上', '八', '点', '三', '刻', '，', '丽娜', '到', '了', '公司', '。'],
          'At a quarter to nine, Rina arrived at the office.',
          'Pukul sembilan kurang seperempat, Rina tiba di kantor.',
        ),
        say(
          ['她', '先', '打开', '电脑', '，', '看', '了', '一下', '邮件', '。'],
          'First she turned on the computer and checked her email.',
          'Pertama dia menyalakan komputer dan melihat email.',
        ),
        say(
          ['九', '点', '，', '她', '和', '同事', '们', '一起', '开会', '。'],
          'At nine she had a meeting with her colleagues.',
          'Pukul sembilan dia rapat bersama rekan-rekannya.',
        ),
        say(
          ['下午', '五', '点', '，', '她', '给', '经理', '发', '了', '邮件', '。'],
          'At five in the afternoon she emailed the manager.',
          'Pukul lima sore dia mengirim email kepada manajer.',
        ),
      ],
      hint: { en: "Put Rina's day in order.", id: 'Urutkan hari Rina.' },
    },
    {
      kind: K.Compose,
      word: '完成',
      model: say(
        ['我', '今天', '得_dei', '完成', '这些', '作业', '。'],
        'I have to finish this homework today.',
        'Hari ini aku harus menyelesaikan PR ini.',
      ),
      minChars: 8,
    },
  ],
};
