import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT11 teaches polite requests with 请, suggestions with 吧, asking
 * permission with 可以, softening with 一下, and everyday food. Story: Teacher
 * Wang and Li Ming come to Rina's home for a meal. All words and grammar are
 * HSK 3.0 (2025) level 1. All text is original.
 */
export const HSK1_UNIT11: Unit = {
  id: 'hsk1-u11',
  level: 1,
  title: { en: 'Meals together', id: 'Makan bersama' },
  scene: {
    en: 'Welcome a guest, offer food and drink, ask if you may, and talk about what tastes good',
    id: 'Menyambut tamu, menawarkan makanan dan minuman, minta izin, dan membicarakan makanan yang enak',
  },
  goal: {
    en: 'I can welcome a guest, offer food and drink, ask if I may do something and say what tastes good.',
    id: 'Saya bisa menyambut tamu, menawarkan makanan dan minuman, meminta izin, dan mengatakan apa yang enak.',
  },
  emblem: '饺子',
  lessons: [
    {
      id: 'hsk1-u11-l1',
      title: { en: 'Please have some tea', id: 'Silakan minum teh' },
      teaches: ['请问', '请', '吧', '杯子'],
      exercises: [
        {
          kind: K.NewWord,
          word: '请问',
          example: say(
            ['请问', '，', '这', '是', '丽娜', '家', '吗', '？'],
            "Excuse me, is this Rina's home?",
            'Permisi, apakah ini rumah Rina?',
          ),
        },
        { kind: K.NewWord, word: '请', example: say(['请', '喝', '茶', '。'], 'Please have some tea.', 'Silakan minum teh.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 50〕请 + verb: polite requests', id: '〔一级 50〕请 + kata kerja: permintaan sopan' },
            pattern: '请 + verb (+ thing)',
            rule: {
              en: 'A request or invitation can leave out the subject and start with the verb. Put 请 in front to make it polite: 请喝茶, "please have some tea". 请问 means "excuse me, may I ask" and starts a question.',
              id: 'Permintaan atau ajakan boleh tanpa subjek dan langsung dimulai dengan kata kerja. Letakkan 请 di depannya agar sopan: 请喝茶, "silakan minum teh". 请问 berarti "permisi, numpang tanya" dan dipakai di awal pertanyaan.',
            },
            examples: [
              say(['请', '喝', '茶', '。'], 'Please have some tea.', 'Silakan minum teh.'),
              say(['老师', '，', '请', '吃', '水果', '。'], 'Teacher, please have some fruit.', 'Guru, silakan makan buah.'),
            ],
          },
        },
        { kind: K.Listen, word: '请问', options: ['请问', '请', '钱'] },
        { kind: K.NewWord, word: '吧', example: say(['喝', '茶', '吧', '！'], "Let's have some tea!", 'Ayo minum teh!') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 26〕吧: making a suggestion', id: '〔一级 26〕吧: memberi usul' },
            pattern: '(you) + verb + 吧',
            rule: {
              en: 'Put 吧 at the end of a sentence to suggest something in a friendly way, like "let\'s …" or "why don\'t you …". It is softer than an order. You can leave out 你 when it is clear who you mean.',
              id: 'Letakkan 吧 di akhir kalimat untuk memberi usul dengan ramah, seperti "ayo …" atau "…, ya". Lebih halus daripada perintah. 你 boleh dihilangkan kalau sudah jelas siapa yang dimaksud.',
            },
            examples: [
              say(['你', '喝', '水', '吧', '。'], 'Have some water.', 'Minumlah air.'),
              say(['去', '饭店', '吧', '！'], "Let's go to the restaurant!", 'Ayo ke restoran!'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '杯子',
          example: say(['这', '是', '我', '的', '杯子', '。'], 'This is my cup.', 'Ini cangkir saya.'),
        },
        { kind: K.ChooseMeaning, word: '请问', options: ['请问', '谢谢', '再见'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['请问', '，', '这', '是', '丽娜', '家', '吗', '？'],
            "Excuse me, is this Rina's home?",
            'Permisi, apakah ini rumah Rina?',
          ),
          options: [
            say(['她', '是', '医生', '。'], 'She is a doctor.', 'Dia dokter.'),
            say(['我', '不', '喝', '茶', '。'], "I don't drink tea.", 'Saya tidak minum teh.'),
            say(['是', '，', '老师', '好', '！'], 'Yes! Hello, teacher!', 'Ya! Halo, Guru!'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['老师', '，', '请', '喝', '茶', '。'], 'Teacher, please have some tea.', 'Guru, silakan minum teh.'),
          distractors: ['吧', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['请', '喝', '茶', '。'], 'Please have some tea.', 'Silakan minum teh.'),
          options: [
            say(['谢谢', '！'], 'Thank you!', 'Terima kasih!'),
            say(['没关系', '。'], "It's OK.", 'Tidak apa-apa.'),
            say(['再见', '！'], 'Goodbye!', 'Sampai jumpa!'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['杯子', '在', '哪儿', '？'], 'Where are the cups?', 'Cangkirnya di mana?'),
          distractors: ['吧', '杯'],
        },
        { kind: K.ChooseHanzi, word: '杯子', options: ['杯子', '杯', '学校'] },
        {
          kind: K.Build,
          sentence: say(['你', '喝', '水', '吧', '。'], 'Have some water.', 'Minumlah air.'),
          distractors: ['吗', '请问'],
        },
        { kind: K.Tone, word: '请', options: ['qīng', 'qíng', 'qǐng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['请问', '，', '这', '是', '丽娜', '家', '吗', '？'],
            "Excuse me, is this Rina's home?",
            'Permisi, apakah ini rumah Rina?',
          ),
        },
        { kind: K.Write, word: '请', char: '请' },
        { kind: K.Match, words: ['请问', '请', '吧', '杯子', '茶'] },
      ],
    },
    {
      id: 'hsk1-u11-l2',
      title: { en: "Mum's cooking", id: 'Masakan Ibu' },
      teaches: ['饭', '做饭', '饺子', '包子', '好吃'],
      exercises: [
        { kind: K.NewWord, word: '饭', example: say(['我', '想', '吃', '饭', '。'], 'I want to eat.', 'Saya ingin makan.') },
        { kind: K.NewWord, word: '做饭', example: say(['妈妈', '做饭', '。'], 'Mum cooks.', 'Ibu memasak.') },
        { kind: K.ChooseHanzi, word: '饭', options: ['饭', '米饭', '饭店'] },
        {
          kind: K.NewWord,
          word: '饺子',
          example: say(['我', '喜欢', '吃', '饺子', '。'], 'I like eating dumplings.', 'Saya suka makan pangsit.'),
        },
        {
          kind: K.NewWord,
          word: '包子',
          example: say(['妈妈', '做', '包子', '。'], 'Mum makes steamed buns.', 'Ibu membuat bakpao.'),
        },
        { kind: K.Listen, word: '饺子', options: ['饺子', '包子', '杯子'] },
        {
          kind: K.NewWord,
          word: '好吃',
          example: say(['饺子', '很', '好吃', '。'], 'The dumplings are delicious.', 'Pangsitnya enak sekali.'),
        },
        {
          kind: K.Build,
          sentence: say(['包子', '很', '好吃', '！'], 'The steamed buns are delicious!', 'Bakpaonya enak sekali!'),
          distractors: ['吧', '喝'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '是', '印度尼西亚', '菜', '，', '好吃', '吗', '？'],
            'This is Indonesian food. Is it good?',
            'Ini masakan Indonesia. Enak?',
          ),
          options: [
            say(['我', '是', '中国', '人', '。'], 'I am Chinese.', 'Saya orang Tiongkok.'),
            say(['很', '好吃', '！'], "It's delicious!", 'Enak sekali!'),
            say(['我', '不', '喝', '茶', '。'], "I don't drink tea.", 'Saya tidak minum teh.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['你', '喜欢', '吃', '饺子', '吗', '？'], 'Do you like dumplings?', 'Kamu suka makan pangsit?'),
          distractors: ['包子', '吧'],
        },
        { kind: K.ChooseMeaning, word: '做饭', options: ['做饭', '吃', '喝'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喜欢', '吃', '什么', '？'], 'What do you like to eat?', 'Kamu suka makan apa?'),
          options: [
            say(['妈妈', '做饭', '。'], 'Mum cooks.', 'Ibu memasak.'),
            say(['包子', '五', '块', '钱', '。'], 'The buns are 5 yuan.', 'Bakpaonya 5 yuan.'),
            say(
              ['我', '喜欢', '吃', '包子', '和', '饺子', '。'],
              'I like steamed buns and dumplings.',
              'Saya suka makan bakpao dan pangsit.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '饺子', options: ['jiāozi', 'jiáozi', 'jiǎozi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['饺子', '和', '包子', '都', '很', '好吃', '。'],
            'Dumplings and steamed buns are both delicious.',
            'Pangsit dan bakpao sama-sama enak.',
          ),
        },
        { kind: K.Write, word: '饭', char: '饭' },
        { kind: K.Match, words: ['饭', '做饭', '饺子', '包子', '好吃'] },
      ],
    },
    {
      id: 'hsk1-u11-l3',
      title: { en: 'May I?', id: 'Boleh?' },
      teaches: ['苹果', '可以', '面条儿', '一下'],
      exercises: [
        {
          kind: K.NewWord,
          word: '苹果',
          example: say(['我', '想', '吃', '苹果', '。'], "I'd like an apple.", 'Saya ingin makan apel.'),
        },
        { kind: K.Listen, word: '苹果', options: ['苹果', '水果', '朋友'] },
        {
          kind: K.NewWord,
          word: '可以',
          example: say(['我', '可以', '喝', '茶', '吗', '？'], 'May I have some tea?', 'Boleh saya minum teh?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 6〕可以: asking and giving permission', id: '〔一级 6〕可以: minta dan memberi izin' },
            pattern: '可以 + verb · 我可以…吗？',
            rule: {
              en: '可以 before a verb means "can, may". Ask for permission with 我可以…吗？ Answer 可以 for yes and 不可以 for no.',
              id: '可以 sebelum kata kerja berarti "boleh, bisa". Minta izin dengan 我可以…吗？ Jawab 可以 untuk ya dan 不可以 untuk tidak.',
            },
            examples: [
              say(['我', '可以', '吃', '一', '个', '苹果', '吗', '？'], 'May I have an apple?', 'Boleh saya makan sebuah apel?'),
              say(['可以', '，', '请', '吃', '。'], 'Of course, help yourself.', 'Boleh, silakan.'),
              say(['不', '可以', '。'], 'No, you may not.', 'Tidak boleh.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '面条儿',
          example: say(['我', '喜欢', '吃', '面条儿', '。'], 'I like eating noodles.', 'Saya suka makan mi.'),
        },
        {
          kind: K.NewWord,
          word: '一下',
          example: say(
            ['请问', '一下', '，', '饭店', '在', '哪儿', '？'],
            'Excuse me, where is the restaurant?',
            'Permisi, restorannya di mana?',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 41〕Verb + 一下: just for a moment', id: '〔一级 41〕Kata kerja + 一下: sebentar saja' },
            pattern: 'verb + 一下',
            rule: {
              en: '一下 after a verb makes the action short and light, so it sounds softer and more polite: 请问一下 is "may I just ask". 认识一下 is a friendly way to introduce yourself.',
              id: '一下 setelah kata kerja membuat tindakan terasa singkat dan ringan, sehingga terdengar lebih halus dan sopan: 请问一下 berarti "numpang tanya sebentar". 认识一下 dipakai untuk berkenalan dengan ramah.',
            },
            examples: [
              say(
                ['请问', '一下', '，', '饭店', '在', '哪儿', '？'],
                'Excuse me, where is the restaurant?',
                'Permisi, restorannya di mana?',
              ),
              say(
                ['认识', '一下', '，', '我', '叫', '李明', '。'],
                "Let me introduce myself: I'm Li Ming.",
                'Kenalkan, nama saya Li Ming.',
              ),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '可以', options: ['可以', '想', '要'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '可以', '吃', '一', '个', '苹果', '吗', '？'],
            'May I have an apple?',
            'Boleh saya makan sebuah apel?',
          ),
          distractors: ['吧', '杯'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我', '可以', '喝', '茶', '吗', '？'], 'May I have some tea?', 'Boleh saya minum teh?'),
          options: [
            say(['可以', '，', '请', '喝', '。'], 'Of course, please do.', 'Boleh, silakan.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['苹果', '很', '好吃', '。'], 'Apples are tasty.', 'Apel enak.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['认识', '一下', '，', '我', '叫', '丽娜', '。'],
            "Let me introduce myself: I'm Rina.",
            'Kenalkan, nama saya Rina.',
          ),
          distractors: ['吧', '可以'],
        },
        { kind: K.ChooseHanzi, word: '面条儿', options: ['面条儿', '米饭', '苹果'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '想', '吃', '面条儿', '吗', '？'], 'Would you like some noodles?', 'Kamu mau makan mi?'),
          options: [
            say(['我', '叫', '丽娜', '。'], 'My name is Rina.', 'Nama saya Rina.'),
            say(['想', '，', '我', '很', '喜欢', '面条儿', '。'], 'Yes, I love noodles.', 'Mau, saya suka sekali mi.'),
            say(['我', '有', '一', '个', '苹果', '。'], 'I have an apple.', 'Saya punya sebuah apel.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '可以', options: ['kēyǐ', 'kéyǐ', 'kěyǐ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['请问', '一下', '，', '我', '可以', '吃', '苹果', '吗', '？'],
            'Excuse me, may I have an apple?',
            'Permisi, boleh saya makan apel?',
          ),
        },
        { kind: K.Write, word: '可以', char: '可' },
        { kind: K.Match, words: ['可以', '苹果', '面条儿', '一下', '水果'] },
      ],
    },
    {
      id: 'hsk1-u11-l4',
      title: { en: 'Breakfast', id: 'Sarapan' },
      teaches: ['面包', '鸡蛋', '牛奶'],
      exercises: [
        {
          kind: K.NewWord,
          word: '面包',
          example: say(
            ['我', '有', '面包', '，', '你', '吃', '吧', '。'],
            'I have some bread. Have some.',
            'Saya punya roti. Makanlah.',
          ),
        },
        { kind: K.NewWord, word: '鸡蛋', example: say(['妈妈', '买', '鸡蛋', '。'], 'Mum buys eggs.', 'Ibu membeli telur.') },
        {
          kind: K.NewWord,
          word: '牛奶',
          example: say(
            ['弟弟', '喜欢', '喝', '牛奶', '。'],
            'My younger brother likes milk.',
            'Adik laki-laki saya suka minum susu.',
          ),
        },
        { kind: K.Listen, word: '面包', options: ['面包', '米饭', '现在'] },
        { kind: K.ChooseMeaning, word: '鸡蛋', options: ['鸡蛋', '牛奶', '面包'] },
        {
          kind: K.Build,
          sentence: say(['我', '要', '一', '杯', '牛奶', '。'], "I'll have a glass of milk.", 'Saya pesan segelas susu.'),
          distractors: ['个', '杯子'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '想', '喝', '什么', '？'], 'What would you like to drink?', 'Kamu ingin minum apa?'),
          options: [
            say(['我', '想', '吃', '面包', '。'], "I'd like some bread.", 'Saya ingin makan roti.'),
            say(['我', '想', '喝', '牛奶', '。'], "I'd like some milk.", 'Saya ingin minum susu.'),
            say(['鸡蛋', '很', '好吃', '。'], 'Eggs are tasty.', 'Telur enak.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '吃', '面包', '和', '鸡蛋', '。'],
            'Please have some bread and eggs.',
            'Silakan makan roti dan telur.',
          ),
          distractors: ['吧', '个'],
        },
        { kind: K.ChooseHanzi, word: '牛奶', options: ['牛奶', '米饭', '茶'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['面包', '多少', '钱', '？'], 'How much is the bread?', 'Rotinya berapa harganya?'),
          options: [
            say(['五', '块', '钱', '。'], '5 yuan.', '5 yuan.'),
            say(['我', '要', '面包', '。'], "I'll have bread.", 'Saya pesan roti.'),
            say(['很', '好吃', '。'], "It's delicious.", 'Enak sekali.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '牛奶', options: ['niūnǎi', 'niúnǎi', 'niǔnǎi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '吃', '面包', '和', '鸡蛋', '，', '喝', '牛奶', '。'],
            'I eat bread and eggs and drink milk.',
            'Saya makan roti dan telur, minum susu.',
          ),
        },
        { kind: K.Write, word: '面包', char: '面' },
        { kind: K.Match, words: ['面包', '鸡蛋', '牛奶', '杯子', '饺子'] },
      ],
    },
    {
      id: 'hsk1-u11-review',
      title: { en: 'Meals review', id: 'Ulasan makan bersama' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '包子', options: ['包子', '杯子', '饺子'] },
        {
          kind: K.Build,
          sentence: say(['请', '吃', '饺子', '。'], 'Please have some dumplings.', 'Silakan makan pangsit.'),
          distractors: ['吗', '一下'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['我', '可以', '吃', '一', '个', '包子', '吗', '？'],
            'May I have a steamed bun?',
            'Boleh saya makan sebuah bakpao?',
          ),
          options: [
            say(['我', '喝', '牛奶', '。'], 'I drink milk.', 'Saya minum susu.'),
            say(['我', '是', '老师', '。'], 'I am a teacher.', 'Saya guru.'),
            say(['可以', '，', '请', '吃', '。'], 'Of course, help yourself.', 'Boleh, silakan.'),
          ],
          answer: 2,
        },
        { kind: K.ChooseMeaning, word: '吧', options: ['吧', '吗', '呢'] },
        {
          kind: K.Build,
          sentence: say(['吃', '饭', '吧', '！'], "Let's eat!", 'Ayo makan!'),
          distractors: ['吗', '请问'],
        },
        { kind: K.Tone, word: '苹果', options: ['pīngguǒ', 'píngguǒ', 'pǐngguǒ'] },
        { kind: K.ChooseHanzi, word: '做饭', options: ['做饭', '米饭', '饭店'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '想', '喝', '牛奶', '吗', '？'], 'Would you like some milk?', 'Kamu mau minum susu?'),
          options: [
            say(
              ['我', '不', '喝', '牛奶', '，', '我', '喝', '茶', '。'],
              "I don't drink milk. I'll have tea.",
              'Saya tidak minum susu, saya minum teh.',
            ),
            say(['我', '叫', '李明', '。'], 'My name is Li Ming.', 'Nama saya Li Ming.'),
            say(['面包', '很', '好吃', '。'], 'The bread is tasty.', 'Rotinya enak.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['饺子', '和', '包子', '都', '很', '好吃', '。'],
            'Dumplings and steamed buns are both delicious.',
            'Pangsit dan bakpao sama-sama enak.',
          ),
          distractors: ['吧', '杯子'],
        },
        { kind: K.Listen, word: '鸡蛋', options: ['鸡蛋', '几', '好吃'] },
        {
          kind: K.Speak,
          sentence: say(['我', '可以', '吃', '饺子', '吗', '？'], 'May I have some dumplings?', 'Boleh saya makan pangsit?'),
        },
        { kind: K.Write, word: '包子', char: '包' },
        { kind: K.Match, words: ['请问', '饭', '可以', '苹果', '鸡蛋'] },
      ],
    },
  ],
};
