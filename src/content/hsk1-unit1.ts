import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT1 is the first unit of the life track: greeting people and
 * introducing yourself. Story: Rina from Indonesia meets her teacher,
 * Teacher Wang, and a classmate, Li Ming. All text is original.
 */
export const HSK1_UNIT1: Unit = {
  id: 'hsk1-u1',
  level: 1,
  title: { en: 'Hello!', id: 'Halo!' },
  scene: {
    en: 'First day of Chinese class: greet people and introduce yourself',
    id: 'Hari pertama kelas bahasa Mandarin: menyapa dan memperkenalkan diri',
  },
  goal: {
    en: 'I can say hello, thank someone, say sorry and tell people my name.',
    id: 'Saya bisa menyapa, berterima kasih, minta maaf, dan menyebutkan nama saya.',
  },
  emblem: '你好',
  lessons: [
    {
      id: 'hsk1-u1-l1',
      title: { en: 'Say hello', id: 'Menyapa' },
      teaches: ['你好', '您', '好', '老师', '再见'],
      exercises: [
        { kind: K.NewWord, word: '你好', example: say(['你好', '！'], 'Hello!', 'Halo!') },
        { kind: K.NewWord, word: '老师', example: say(['老师', '好', '！'], 'Hello, teacher!', 'Halo, Guru!') },
        { kind: K.ChooseMeaning, word: '你好', options: ['再见', '你好', '老师'] },
        { kind: K.NewWord, word: '您', example: say(['您', '好', '！'], 'Hello! (polite)', 'Halo! (sopan)') },
        { kind: K.Listen, word: '老师', options: ['你好', '老师', '您'] },
        { kind: K.NewWord, word: '再见', example: say(['老师', '再见', '！'], 'Goodbye, teacher!', 'Sampai jumpa, Guru!') },
        { kind: K.ChooseHanzi, word: '再见', options: ['你好', '再见', '老师'] },
        { kind: K.Tone, word: '老师', options: ['lǎoshī', 'láoshì', 'lǎoshí'] },
        { kind: K.Build, sentence: say(['老师', '好', '！'], 'Hello, teacher!', 'Halo, Guru!'), distractors: ['再见'] },
        { kind: K.Speak, sentence: say(['老师', '好', '！'], 'Hello, teacher!', 'Halo, Guru!') },
        { kind: K.Write, word: '好', char: '好' },
        { kind: K.Match, words: ['你好', '您', '老师', '再见'] },
      ],
    },
    {
      id: 'hsk1-u1-l2',
      title: { en: 'Thanks & sorry', id: 'Terima kasih & maaf' },
      teaches: ['谢谢', '不客气', '对不起', '没关系'],
      exercises: [
        { kind: K.NewWord, word: '谢谢', example: say(['谢谢', '老师', '！'], 'Thank you, teacher!', 'Terima kasih, Guru!') },
        { kind: K.NewWord, word: '不客气' },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['谢谢', '！'], 'Thank you!', 'Terima kasih!'),
          options: [say(['再见', '！'], 'Goodbye!', 'Sampai jumpa!'), say(['不客气', '！'], "You're welcome!", 'Sama-sama!')],
          answer: 1,
        },
        { kind: K.Tone, word: '谢谢', options: ['xiéxié', 'xièxie', 'xiěxiě'] },
        { kind: K.NewWord, word: '对不起' },
        { kind: K.NewWord, word: '没关系' },
        { kind: K.Listen, word: '没关系', options: ['对不起', '没关系', '不客气'] },
        { kind: K.ChooseMeaning, word: '对不起', options: ['对不起', '谢谢', '没关系'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['对不起', '！'], 'Sorry!', 'Maaf!'),
          options: [
            say(['没关系', '。'], "It's OK.", 'Tidak apa-apa.'),
            say(['谢谢', '。'], 'Thank you.', 'Terima kasih.'),
            say(['你好', '。'], 'Hello.', 'Halo.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['谢谢', '老师', '！'], 'Thank you, teacher!', 'Terima kasih, Guru!') },
        { kind: K.Write, word: '不客气', char: '不' },
        { kind: K.Match, words: ['谢谢', '不客气', '对不起', '没关系', '再见'] },
      ],
    },
    {
      id: 'hsk1-u1-l3',
      title: { en: "What's your name?", id: 'Siapa namamu?' },
      teaches: ['我', '你', '叫', '什么', '名字', '是', '吗', '呢', '丽娜', '李明'],
      exercises: [
        { kind: K.NewWord, word: '我', example: say(['我', '叫', '丽娜', '。'], 'My name is Rina.', 'Nama saya Rina.') },
        { kind: K.NewWord, word: '你' },
        { kind: K.NewWord, word: '名字', example: say(['你', '叫', '什么', '名字', '？'], "What's your name?", 'Siapa namamu?') },
        { kind: K.ChooseMeaning, word: '什么', options: ['名字', '什么', '我'] },
        {
          kind: K.Build,
          sentence: say(['你', '叫', '什么', '名字', '？'], "What's your name?", 'Siapa namamu?'),
          distractors: ['再见'],
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 26、47〕 Is it…? Add 吗', id: '〔一级 26、47〕 Apakah…? Tambahkan 吗' },
            pattern: 'A 是 B + 吗？',
            rule: {
              en: 'Chinese verbs never change form. To ask a yes/no question, just put 吗 at the end of a statement. To bounce a question back ("and you?"), use 呢.',
              id: 'Kata kerja bahasa Mandarin tidak pernah berubah. Untuk pertanyaan ya/tidak, cukup tambahkan 吗 di akhir kalimat. Untuk bertanya balik ("kalau kamu?"), gunakan 呢.',
            },
            examples: [
              say(['我', '是', '老师', '。'], 'I am a teacher.', 'Saya guru.'),
              say(['你', '是', '老师', '吗', '？'], 'Are you a teacher?', 'Apakah kamu guru?'),
              say(['我', '叫', '李明', '，', '你', '呢', '？'], "I'm Li Ming. And you?", 'Saya Li Ming. Kalau kamu?'),
            ],
          },
        },
        { kind: K.ChooseHanzi, word: '是', options: ['是', '叫', '吗'] },
        {
          kind: K.Build,
          sentence: say(['你', '是', '老师', '吗', '？'], 'Are you a teacher?', 'Apakah kamu guru?'),
          distractors: ['呢', '什么'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '叫', '什么', '名字', '？'], "What's your name?", 'Siapa namamu?'),
          options: [
            say(['我', '叫', '丽娜', '。'], 'My name is Rina.', 'Nama saya Rina.'),
            say(['没关系', '。'], "It's OK.", 'Tidak apa-apa.'),
            say(['我', '是', '老师', '。'], 'I am a teacher.', 'Saya guru.'),
          ],
          answer: 0,
        },
        { kind: K.Listen, word: '名字', options: ['名字', '什么', '老师'] },
        { kind: K.Speak, sentence: say(['我', '叫', '丽娜', '。'], 'My name is Rina.', 'Nama saya Rina.') },
        { kind: K.Write, word: '叫', char: '叫' },
        { kind: K.Match, words: ['我', '你', '叫', '什么', '名字'] },
      ],
    },
    {
      id: 'hsk1-u1-l4',
      title: { en: 'Nice to meet you', id: 'Senang berkenalan' },
      teaches: ['学生', '人', '中国', '印度尼西亚', '不', '也', '很', '高兴', '认识'],
      exercises: [
        { kind: K.NewWord, word: '学生', example: say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.') },
        {
          kind: K.NewWord,
          word: '人',
          example: say(['我', '是', '印度尼西亚', '人', '。'], 'I am Indonesian.', 'Saya orang Indonesia.'),
        },
        { kind: K.NewWord, word: '中国' },
        { kind: K.Tone, word: '中国', options: ['Zhòngguō', 'Zhōngguó', 'Zhōngguǒ'] },
        {
          kind: K.NewWord,
          word: '不',
          example: say(['我', '不', '是', '老师', '。'], 'I am not a teacher.', 'Saya bukan guru.'),
        },
        {
          kind: K.NewWord,
          word: '也',
          example: say(['我', '也', '是', '学生', '。'], 'I am a student too.', 'Saya juga pelajar.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 19、20〕 不 and 也 go before the verb', id: '〔一级 19、20〕 不 dan 也 di depan kata kerja' },
            pattern: 'A + 也 / 不 + 是 + B',
            rule: {
              en: '不 (not) and 也 (also) always sit right before the verb, never at the end of the sentence. Together: 也不是 = "is not … either".',
              id: '不 (tidak) dan 也 (juga) selalu diletakkan tepat sebelum kata kerja, bukan di akhir kalimat. Gabungan: 也不是 = "juga bukan".',
            },
            examples: [
              say(['我', '不', '是', '中国', '人', '。'], 'I am not Chinese.', 'Saya bukan orang Tiongkok.'),
              say(['李明', '也', '是', '学生', '。'], 'Li Ming is a student too.', 'Li Ming juga pelajar.'),
              say(['我', '也', '不', '是', '老师', '。'], "I'm not a teacher either.", 'Saya juga bukan guru.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '不', '是', '中国', '人', '。'], 'I am not Chinese.', 'Saya bukan orang Tiongkok.'),
          distractors: ['也', '吗'],
        },
        { kind: K.NewWord, word: '高兴' },
        {
          kind: K.NewWord,
          word: '认识',
          example: say(['认识', '你', '很', '高兴', '！'], 'Nice to meet you!', 'Senang berkenalan denganmu!'),
        },
        {
          kind: K.Build,
          sentence: say(['认识', '你', '很', '高兴', '！'], 'Nice to meet you!', 'Senang berkenalan denganmu!'),
          distractors: ['不'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '是', '中国', '人', '吗', '？'], 'Are you Chinese?', 'Apakah kamu orang Tiongkok?'),
          options: [
            say(['我', '叫', '丽娜', '。'], 'My name is Rina.', 'Nama saya Rina.'),
            say(
              ['我', '不', '是', '中国', '人', '，', '我', '是', '印度尼西亚', '人', '。'],
              "I'm not Chinese, I'm Indonesian.",
              'Saya bukan orang Tiongkok, saya orang Indonesia.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Speak, sentence: say(['认识', '你', '很', '高兴', '！'], 'Nice to meet you!', 'Senang berkenalan denganmu!') },
        { kind: K.Write, word: '人', char: '人' },
        { kind: K.Match, words: ['学生', '人', '不', '也', '高兴'] },
      ],
    },
    {
      id: 'hsk1-u1-review',
      title: { en: 'Unit review', id: 'Ulasan unit' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '谢谢', options: ['再见', '谢谢', '学生'] },
        { kind: K.ChooseMeaning, word: '认识', options: ['认识', '名字', '高兴'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['认识', '你', '很', '高兴', '！'], 'Nice to meet you!', 'Senang berkenalan denganmu!'),
          options: [
            say(['我', '也', '很', '高兴', '！'], "I'm glad too!", 'Saya juga senang!'),
            say(['对不起', '！'], 'Sorry!', 'Maaf!'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '学生', options: ['老师', '学生', '中国'] },
        {
          kind: K.Build,
          sentence: say(['李明', '也', '是', '学生', '。'], 'Li Ming is a student too.', 'Li Ming juga pelajar.'),
          distractors: ['不', '呢'],
        },
        { kind: K.Tone, word: '再见', options: ['zàijiàn', 'zāijiān', 'zǎijiǎn'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我', '叫', '李明', '，', '你', '呢', '？'], "I'm Li Ming. And you?", 'Saya Li Ming. Kalau kamu?'),
          options: [
            say(['我', '也', '是', '学生', '。'], 'I am a student too.', 'Saya juga pelajar.'),
            say(['我', '叫', '丽娜', '。'], 'My name is Rina.', 'Nama saya Rina.'),
            say(['没关系', '。'], "It's OK.", 'Tidak apa-apa.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['你', '是', '印度尼西亚', '人', '吗', '？'], 'Are you Indonesian?', 'Apakah kamu orang Indonesia?'),
          distractors: ['呢'],
        },
        { kind: K.Listen, word: '对不起', options: ['不客气', '没关系', '对不起'] },
        { kind: K.Speak, sentence: say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.') },
        { kind: K.Write, word: '我', char: '我' },
        { kind: K.Match, words: ['你好', '再见', '谢谢', '老师', '中国'] },
      ],
    },
  ],
};
