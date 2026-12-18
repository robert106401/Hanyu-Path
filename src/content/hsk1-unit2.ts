import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT2 teaches numbers 1–99, asking and giving ages, and counting
 * family members. Story: Rina and Li Ming talk about their ages and
 * siblings. All text is original.
 */
export const HSK1_UNIT2: Unit = {
  id: 'hsk1-u2',
  level: 1,
  title: { en: 'Numbers & age', id: 'Angka & usia' },
  scene: {
    en: 'Count to 99, say how old you are and talk about brothers and sisters',
    id: 'Berhitung sampai 99, menyebut umur, dan bercerita tentang saudara',
  },
  goal: {
    en: 'I can count to 99, say how old I am and talk about my brothers and sisters.',
    id: 'Saya bisa berhitung sampai 99, menyebutkan umur saya, dan bercerita tentang saudara saya.',
  },
  emblem: '几岁',
  lessons: [
    {
      id: 'hsk1-u2-l1',
      title: { en: 'One to five', id: 'Satu sampai lima' },
      teaches: ['一', '二', '三', '四', '五'],
      exercises: [
        { kind: K.NewWord, word: '一' },
        { kind: K.NewWord, word: '二' },
        { kind: K.NewWord, word: '三' },
        { kind: K.Listen, word: '二', options: ['一', '二', '三'] },
        { kind: K.NewWord, word: '四' },
        { kind: K.NewWord, word: '五' },
        { kind: K.ChooseHanzi, word: '四', options: ['三', '四', '五'] },
        { kind: K.Tone, word: '五', options: ['wū', 'wǔ', 'wù'] },
        { kind: K.ChooseMeaning, word: '三', options: ['二', '三', '五'] },
        { kind: K.Listen, word: '四', options: ['四', '一', '五'] },
        { kind: K.Speak, sentence: say(['一', '二', '三', '四', '五'], '1, 2, 3, 4, 5', '1, 2, 3, 4, 5') },
        { kind: K.Write, word: '三', char: '三' },
        { kind: K.Match, words: ['一', '二', '三', '四', '五'] },
      ],
    },
    {
      id: 'hsk1-u2-l2',
      title: { en: 'Six to ninety-nine', id: 'Enam sampai sembilan puluh sembilan' },
      teaches: ['六', '七', '八', '九', '十'],
      exercises: [
        { kind: K.NewWord, word: '六' },
        { kind: K.NewWord, word: '七' },
        { kind: K.NewWord, word: '八' },
        { kind: K.Listen, word: '七', options: ['六', '七', '八'] },
        { kind: K.NewWord, word: '九' },
        { kind: K.NewWord, word: '十' },
        { kind: K.Tone, word: '九', options: ['jiū', 'jiǔ', 'jiù'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 11〕 Bigger numbers are simple maths', id: '〔一级 11〕 Angka besar itu matematika sederhana' },
            pattern: '十一 = 10 + 1 · 二十 = 2 × 10',
            rule: {
              en: 'After 十 (10), just say ten plus the unit: 十一 is 11. For tens, say the number before 十: 二十 is 20. Combine both for the rest: 二十五 is 25.',
              id: 'Setelah 十 (10), sebut sepuluh lalu satuannya: 十一 adalah 11. Untuk puluhan, sebut angkanya sebelum 十: 二十 adalah 20. Gabungkan keduanya: 二十五 adalah 25.',
            },
            examples: [say(['十', '一'], '11', '11'), say(['二', '十'], '20', '20'), say(['九', '十', '九'], '99', '99')],
          },
        },
        { kind: K.Build, sentence: say(['十', '二'], '12', '12'), distractors: ['三', '七'] },
        { kind: K.Build, sentence: say(['三', '十', '五'], '35', '35'), distractors: ['八', '二'] },
        { kind: K.ChooseHanzi, word: '八', options: ['六', '八', '九'] },
        { kind: K.Build, sentence: say(['六', '十', '八'], '68', '68'), distractors: ['九', '四'] },
        { kind: K.Speak, sentence: say(['六', '七', '八', '九', '十'], '6, 7, 8, 9, 10', '6, 7, 8, 9, 10') },
        { kind: K.Write, word: '十', char: '十' },
        { kind: K.Match, words: ['六', '七', '八', '九', '十'] },
      ],
    },
    {
      id: 'hsk1-u2-l3',
      title: { en: 'How old are you?', id: 'Berapa umurmu?' },
      teaches: ['几', '岁', '今年', '多大', '他', '她'],
      exercises: [
        {
          kind: K.NewWord,
          word: '岁',
          example: say(['我', '二', '十', '岁', '。'], 'I am 20 years old.', 'Saya berumur 20 tahun.'),
        },
        { kind: K.NewWord, word: '今年' },
        {
          kind: K.NewWord,
          word: '多大',
          example: say(['你', '今年', '多大', '？'], 'How old are you this year?', 'Berapa umurmu tahun ini?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 14、44〕 Ages need no 是', id: '〔一级 14、44〕 Umur tidak perlu 是' },
            pattern: 'A + 今年 + number + 岁',
            rule: {
              en: 'To give an age, put the number and 岁 straight after the person. Do not add 是. Ask adults 你今年多大？ and small children 你几岁？',
              id: 'Untuk menyebut umur, letakkan angka dan 岁 langsung setelah orangnya. Jangan tambahkan 是. Tanyakan 你今年多大？ kepada orang dewasa dan 你几岁？ kepada anak kecil.',
            },
            examples: [
              say(['我', '今年', '二', '十', '岁', '。'], 'I am 20 this year.', 'Tahun ini saya berumur 20 tahun.'),
              say(['你', '今年', '多大', '？'], 'How old are you this year?', 'Berapa umurmu tahun ini?'),
              say(['你', '几', '岁', '？'], 'How old are you? (to a child)', 'Umurmu berapa? (kepada anak kecil)'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['你', '今年', '多大', '？'], 'How old are you this year?', 'Berapa umurmu tahun ini?'),
          distractors: ['是', '几'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '今年', '多大', '？'], 'How old are you this year?', 'Berapa umurmu tahun ini?'),
          options: [
            say(['我', '今年', '十', '九', '岁', '。'], 'I am 19 this year.', 'Tahun ini saya berumur 19 tahun.'),
            say(['我', '叫', '丽娜', '。'], 'My name is Rina.', 'Nama saya Rina.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 0,
        },
        {
          kind: K.NewWord,
          word: '几',
          example: say(['你', '几', '岁', '？'], 'How old are you? (to a child)', 'Umurmu berapa?'),
        },
        { kind: K.NewWord, word: '他', example: say(['他', '是', '李明', '。'], 'He is Li Ming.', 'Dia Li Ming.') },
        {
          kind: K.NewWord,
          word: '她',
          example: say(['她', '八', '岁', '。'], 'She is eight years old.', 'Dia berumur delapan tahun.'),
        },
        { kind: K.ChooseHanzi, word: '她', options: ['他', '她', '你'] },
        {
          kind: K.Build,
          sentence: say(['他', '今年', '二', '十', '二', '岁', '。'], 'He is 22 this year.', 'Tahun ini dia berumur 22 tahun.'),
          distractors: ['是', '几'],
        },
        { kind: K.Tone, word: '岁', options: ['suī', 'suí', 'suì'] },
        {
          kind: K.Speak,
          sentence: say(['我', '今年', '二', '十', '岁', '。'], 'I am 20 this year.', 'Tahun ini saya berumur 20 tahun.'),
        },
        { kind: K.Write, word: '几', char: '几' },
        { kind: K.Match, words: ['几', '岁', '今年', '多大', '他'] },
      ],
    },
    {
      id: 'hsk1-u2-l4',
      title: { en: 'Brothers & sisters', id: 'Kakak & adik' },
      teaches: ['有', '没有', '个', '两', '哥哥', '妹妹'],
      exercises: [
        {
          kind: K.NewWord,
          word: '哥哥',
          example: say(['他', '是', '我', '哥哥', '。'], 'He is my older brother.', 'Dia kakak laki-laki saya.'),
        },
        {
          kind: K.NewWord,
          word: '妹妹',
          example: say(['她', '是', '我', '妹妹', '。'], 'She is my younger sister.', 'Dia adik perempuan saya.'),
        },
        { kind: K.Listen, word: '妹妹', options: ['哥哥', '妹妹', '名字'] },
        { kind: K.NewWord, word: '有' },
        {
          kind: K.NewWord,
          word: '个',
          example: say(['我', '有', '一', '个', '妹妹', '。'], 'I have one younger sister.', 'Saya punya satu adik perempuan.'),
        },
        {
          kind: K.Build,
          sentence: say(['我', '有', '一', '个', '妹妹', '。'], 'I have one younger sister.', 'Saya punya satu adik perempuan.'),
          distractors: ['是', '岁'],
        },
        {
          kind: K.NewWord,
          word: '两',
          example: say(['我', '有', '两', '个', '哥哥', '。'], 'I have two older brothers.', 'Saya punya dua kakak laki-laki.'),
        },
        {
          kind: K.NewWord,
          word: '没有',
          example: say(['我', '没有', '哥哥', '。'], 'I have no older brother.', 'Saya tidak punya kakak laki-laki.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 12、32〕 Counting people: number + 个', id: '〔一级 12、32〕 Menghitung orang: angka + 个' },
            pattern: '有 + number + 个 + noun',
            rule: {
              en: 'Chinese puts a measure word between a number and a noun; 个 is the most common one. Before a measure word, "two" is 两, not 二. To say you do not have something, use 没有 (never 不有).',
              id: 'Bahasa Mandarin memakai kata satuan di antara angka dan kata benda; 个 yang paling umum. Sebelum kata satuan, "dua" adalah 两, bukan 二. Untuk mengatakan tidak punya, gunakan 没有 (bukan 不有).',
            },
            examples: [
              say(['我', '有', '两', '个', '哥哥', '。'], 'I have two older brothers.', 'Saya punya dua kakak laki-laki.'),
              say(['他', '有', '三', '个', '妹妹', '。'], 'He has three younger sisters.', 'Dia punya tiga adik perempuan.'),
              say(['我', '没有', '妹妹', '。'], 'I have no younger sister.', 'Saya tidak punya adik perempuan.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '两', options: ['两', '个', '有'] },
        {
          kind: K.Build,
          sentence: say(['他', '有', '两', '个', '哥哥', '。'], 'He has two older brothers.', 'Dia punya dua kakak laki-laki.'),
          distractors: ['二', '没有'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '有', '哥哥', '吗', '？'], 'Do you have an older brother?', 'Apakah kamu punya kakak laki-laki?'),
          options: [
            say(
              ['我', '没有', '哥哥', '，', '我', '有', '一', '个', '妹妹', '。'],
              'No, but I have a younger sister.',
              'Tidak, tapi saya punya satu adik perempuan.',
            ),
            say(['我', '今年', '二', '十', '岁', '。'], 'I am 20 this year.', 'Tahun ini saya berumur 20 tahun.'),
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: say(['我', '有', '两', '个', '哥哥', '。'], 'I have two older brothers.', 'Saya punya dua kakak laki-laki.'),
        },
        { kind: K.Write, word: '个', char: '个' },
        { kind: K.Match, words: ['有', '没有', '两', '哥哥', '妹妹'] },
      ],
    },
    {
      id: 'hsk1-u2-review',
      title: { en: 'Numbers review', id: 'Ulasan angka' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '九', options: ['六', '九', '七'] },
        { kind: K.Build, sentence: say(['四', '十', '七'], '47', '47'), distractors: ['一', '九'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '妹妹', '今年', '多大', '？'],
            'How old is your younger sister this year?',
            'Berapa umur adik perempuanmu tahun ini?',
          ),
          options: [
            say(['她', '今年', '十', '六', '岁', '。'], 'She is 16 this year.', 'Tahun ini dia berumur 16 tahun.'),
            say(['她', '是', '学生', '。'], 'She is a student.', 'Dia pelajar.'),
            say(['我', '有', '一', '个', '妹妹', '。'], 'I have one younger sister.', 'Saya punya satu adik perempuan.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '没有', options: ['有', '没有', '不'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '哥哥', '今年', '三', '十', '岁', '。'],
            'My older brother is 30 this year.',
            'Tahun ini kakak laki-laki saya berumur 30 tahun.',
          ),
          distractors: ['是', '个'],
        },
        { kind: K.Tone, word: '两', options: ['liáng', 'liǎng', 'liàng'] },
        { kind: K.ChooseHanzi, word: '今年', options: ['今年', '名字', '多大'] },
        {
          kind: K.Build,
          sentence: say(
            ['你', '有', '几', '个', '哥哥', '？'],
            'How many older brothers do you have?',
            'Kamu punya berapa kakak laki-laki?',
          ),
          distractors: ['岁', '多大'],
        },
        { kind: K.Speak, sentence: say(['你', '今年', '多大', '？'], 'How old are you this year?', 'Berapa umurmu tahun ini?') },
        { kind: K.Write, word: '五', char: '五' },
        { kind: K.Match, words: ['三', '八', '岁', '个', '她'] },
      ],
    },
  ],
};
