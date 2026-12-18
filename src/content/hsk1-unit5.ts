import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT5 teaches eating and drinking, likes and wishes, ordering at a
 * restaurant and asking prices. Story: Rina and Li Ming have lunch together
 * after class. All text is original.
 */
export const HSK1_UNIT5: Unit = {
  id: 'hsk1-u5',
  level: 1,
  title: { en: 'Food & drink', id: 'Makanan & minuman' },
  scene: {
    en: 'Say what you eat and like, order at a restaurant and ask how much it costs',
    id: 'Menyebut makanan kesukaan, memesan di restoran, dan menanyakan harga',
  },
  goal: {
    en: 'I can say what I like to eat and drink, order in a restaurant and ask how much it costs.',
    id: 'Saya bisa menyebutkan makanan dan minuman kesukaan, memesan di restoran, dan menanyakan harga.',
  },
  emblem: '好吃',
  lessons: [
    {
      id: 'hsk1-u5-l1',
      title: { en: 'Eat & drink', id: 'Makan & minum' },
      teaches: ['吃', '喝', '水', '茶', '米饭'],
      exercises: [
        { kind: K.NewWord, word: '吃' },
        { kind: K.NewWord, word: '米饭', example: say(['我', '吃', '米饭', '。'], 'I eat rice.', 'Saya makan nasi.') },
        { kind: K.NewWord, word: '喝' },
        { kind: K.NewWord, word: '水', example: say(['我', '喝', '水', '。'], 'I drink water.', 'Saya minum air.') },
        { kind: K.Listen, word: '喝', options: ['吃', '喝', '去'] },
        { kind: K.NewWord, word: '茶', example: say(['妈妈', '喝', '茶', '。'], 'Mum drinks tea.', 'Ibu minum teh.') },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔一级 30、38〕 Verb, then what you eat or drink',
              id: '〔一级 30、38〕 Kata kerja, lalu makanan atau minumannya',
            },
            pattern: 'who + 吃/喝 + food or drink',
            rule: {
              en: 'Chinese verbs never change form: 吃 is eat, eats and ate. The food or drink comes right after the verb. To ask what, put 什么 in the same place.',
              id: 'Kata kerja bahasa Mandarin tidak pernah berubah bentuk. Makanan atau minuman diletakkan tepat setelah kata kerja. Untuk bertanya "apa", letakkan 什么 di posisi yang sama.',
            },
            examples: [
              say(['他', '吃', '米饭', '。'], 'He eats rice.', 'Dia makan nasi.'),
              say(['你', '喝', '什么', '？'], 'What will you drink?', 'Kamu minum apa?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['你', '喝', '什么', '？'], 'What will you drink?', 'Kamu minum apa?'),
          distractors: ['吃', '哪儿'],
        },
        { kind: K.ChooseMeaning, word: '茶', options: ['水', '茶', '米饭'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喝', '什么', '？'], 'What will you drink?', 'Kamu minum apa?'),
          options: [
            say(['我', '吃', '米饭', '。'], 'I eat rice.', 'Saya makan nasi.'),
            say(['我', '喝', '茶', '。'], "I'll drink tea.", 'Saya minum teh.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '水', options: ['shuī', 'shuí', 'shuǐ'] },
        {
          kind: K.Speak,
          sentence: say(['我', '喝', '水', '，', '你', '呢', '？'], "I'll drink water. And you?", 'Saya minum air. Kamu?'),
        },
        { kind: K.Write, word: '水', char: '水' },
        { kind: K.Match, words: ['吃', '喝', '水', '茶', '米饭'] },
      ],
    },
    {
      id: 'hsk1-u5-l2',
      title: { en: 'What do you like?', id: 'Kamu suka apa?' },
      teaches: ['喜欢', '菜', '水果', '想'],
      exercises: [
        { kind: K.NewWord, word: '喜欢', example: say(['我', '喜欢', '茶', '。'], 'I like tea.', 'Saya suka teh.') },
        {
          kind: K.NewWord,
          word: '菜',
          example: say(['我', '喜欢', '中国', '菜', '。'], 'I like Chinese food.', 'Saya suka masakan Tiongkok.'),
        },
        { kind: K.NewWord, word: '水果' },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔一级 38、42〕 喜欢 takes things and actions',
              id: '〔一级 38、42〕 喜欢 bisa diikuti benda atau kegiatan',
            },
            pattern: '喜欢 + noun · 喜欢 + verb',
            rule: {
              en: 'Put what you like straight after 喜欢. It can be a thing (喜欢茶) or an action (喜欢喝茶). Say 不喜欢 for "don\'t like".',
              id: 'Letakkan yang kamu sukai langsung setelah 喜欢. Bisa berupa benda (喜欢茶) atau kegiatan (喜欢喝茶). Katakan 不喜欢 untuk "tidak suka".',
            },
            examples: [
              say(['我', '喜欢', '水果', '。'], 'I like fruit.', 'Saya suka buah.'),
              say(['她', '喜欢', '喝', '茶', '。'], 'She likes drinking tea.', 'Dia suka minum teh.'),
              say(['我', '不', '喜欢', '吃', '米饭', '。'], "I don't like eating rice.", 'Saya tidak suka makan nasi.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '喜欢', '吃', '中国', '菜', '。'],
            'I like eating Chinese food.',
            'Saya suka makan masakan Tiongkok.',
          ),
          distractors: ['是', '喝'],
        },
        { kind: K.Listen, word: '水果', options: ['水果', '朋友', '米饭'] },
        {
          kind: K.NewWord,
          word: '想',
          example: say(['我', '想', '喝', '水', '。'], 'I want to drink some water.', 'Saya ingin minum air.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔一级 5〕 想 + verb: what you would like to do',
              id: '〔一级 5〕 想 + kata kerja: yang ingin kamu lakukan',
            },
            pattern: 'who + 想 + verb + thing',
            rule: {
              en: '想 before a verb means "would like to". It is softer than 要 and very common when you talk about food: 我想吃水果.',
              id: '想 sebelum kata kerja berarti "ingin". Lebih halus daripada 要 dan sering dipakai saat membicarakan makanan: 我想吃水果.',
            },
            examples: [
              say(['我', '想', '吃', '水果', '。'], 'I would like to eat some fruit.', 'Saya ingin makan buah.'),
              say(['你', '想', '喝', '什么', '？'], 'What would you like to drink?', 'Kamu ingin minum apa?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['你', '想', '吃', '什么', '？'], 'What would you like to eat?', 'Kamu ingin makan apa?'),
          distractors: ['喝', '哪儿'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '喜欢', '中国', '菜', '吗', '？'],
            'Do you like Chinese food?',
            'Apakah kamu suka masakan Tiongkok?',
          ),
          options: [
            say(['我', '很', '喜欢', '。'], 'I like it a lot.', 'Saya sangat suka.'),
            say(['我', '是', '中国', '人', '。'], 'I am Chinese.', 'Saya orang Tiongkok.'),
            say(['我', '想', '喝', '水', '。'], 'I want to drink water.', 'Saya ingin minum air.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '想', options: ['xiāng', 'xiáng', 'xiǎng'] },
        {
          kind: K.Speak,
          sentence: say(['我', '很', '喜欢', '吃', '水果', '。'], 'I really like eating fruit.', 'Saya sangat suka makan buah.'),
        },
        { kind: K.Write, word: '想', char: '想' },
        { kind: K.Match, words: ['喜欢', '菜', '水果', '想', '茶'] },
      ],
    },
    {
      id: 'hsk1-u5-l3',
      title: { en: 'At the restaurant', id: 'Di restoran' },
      teaches: ['饭店', '要', '杯'],
      exercises: [
        {
          kind: K.NewWord,
          word: '饭店',
          example: say(['我', '去', '饭店', '。'], 'I am going to the restaurant.', 'Saya pergi ke restoran.'),
        },
        { kind: K.NewWord, word: '要', example: say(['我', '要', '米饭', '。'], "I'll have rice.", 'Saya pesan nasi.') },
        { kind: K.NewWord, word: '杯', example: say(['一', '杯', '茶'], 'a cup of tea', 'secangkir teh') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 5、13〕 Ordering: 要 + number + 杯', id: '〔一级 5、13〕 Memesan: 要 + angka + 杯' },
            pattern: '我要 + number + 杯 + drink',
            rule: {
              en: '要 is how you order: "I\'ll have". Drinks are counted with 杯 instead of 个. Remember 两 for two: 两杯茶.',
              id: '要 dipakai untuk memesan: "saya pesan". Minuman dihitung dengan 杯, bukan 个. Ingat 两 untuk dua: 两杯茶.',
            },
            examples: [
              say(['我', '要', '一', '杯', '水', '。'], "I'll have a glass of water.", 'Saya pesan segelas air.'),
              say(['我', '要', '两', '杯', '茶', '。'], "I'll have two cups of tea.", 'Saya pesan dua cangkir teh.'),
            ],
          },
        },
        { kind: K.ChooseHanzi, word: '杯', options: ['个', '杯', '口'] },
        {
          kind: K.Build,
          sentence: say(['我', '要', '两', '杯', '茶', '。'], "I'll have two cups of tea.", 'Saya pesan dua cangkir teh.'),
          distractors: ['二', '个'],
        },
        { kind: K.Listen, word: '饭店', options: ['饭店', '米饭', '现在'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '要', '什么', '？'], 'What would you like?', 'Kamu mau pesan apa?'),
          options: [
            say(
              ['我', '要', '一', '杯', '水', '和', '米饭', '。'],
              "I'll have a glass of water and rice.",
              'Saya pesan segelas air dan nasi.',
            ),
            say(['我', '在', '饭店', '。'], 'I am at the restaurant.', 'Saya di restoran.'),
            say(['我', '有', '一', '个', '弟弟', '。'], 'I have a younger brother.', 'Saya punya satu adik laki-laki.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '要', '几', '杯', '水', '？'],
            'How many glasses of water would you like?',
            'Kamu mau berapa gelas air?',
          ),
          distractors: ['个', '口'],
        },
        { kind: K.Tone, word: '要', options: ['yāo', 'yáo', 'yào'] },
        {
          kind: K.Speak,
          sentence: say(['我', '要', '一', '杯', '茶', '。'], "I'll have a cup of tea.", 'Saya pesan secangkir teh.'),
        },
        { kind: K.Write, word: '杯', char: '杯' },
        { kind: K.Match, words: ['饭店', '要', '杯', '喝', '吃'] },
      ],
    },
    {
      id: 'hsk1-u5-l4',
      title: { en: 'How much is it?', id: 'Berapa harganya?' },
      teaches: ['买', '多少', '钱', '块'],
      exercises: [
        {
          kind: K.NewWord,
          word: '买',
          example: say(['我', '想', '买', '水果', '。'], 'I want to buy some fruit.', 'Saya ingin membeli buah.'),
        },
        { kind: K.NewWord, word: '钱' },
        { kind: K.NewWord, word: '多少', example: say(['多少', '钱', '？'], 'How much is it?', 'Berapa harganya?') },
        { kind: K.NewWord, word: '块', example: say(['十', '块', '钱'], '10 yuan', '10 yuan') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 8、67〕 Asking and giving prices', id: '〔一级 8、67〕 Menanyakan dan menyebut harga' },
            pattern: '… 多少钱？ → number + 块（钱）',
            rule: {
              en: 'Ask 多少钱？ after the thing you want. Answer with a number and 块, the everyday word for yuan; 钱 at the end is optional. Use 几 only for small numbers you expect to be under ten.',
              id: 'Tanyakan 多少钱？ setelah benda yang kamu inginkan. Jawab dengan angka dan 块, sebutan sehari-hari untuk yuan; 钱 di akhir boleh dihilangkan. Pakai 几 hanya untuk jumlah kecil di bawah sepuluh.',
            },
            examples: [
              say(['水果', '多少', '钱', '？'], 'How much is the fruit?', 'Buahnya berapa harganya?'),
              say(['五', '块', '钱', '。'], '5 yuan.', '5 yuan.'),
              say(['一', '杯', '茶', '八', '块', '。'], 'A cup of tea is 8 yuan.', 'Secangkir teh 8 yuan.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['水果', '多少', '钱', '？'], 'How much is the fruit?', 'Buahnya berapa harganya?'),
          distractors: ['几', '块'],
        },
        { kind: K.Listen, word: '块', options: ['块', '杯', '菜'] },
        { kind: K.ChooseMeaning, word: '多少', options: ['多少', '多大', '几'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['一', '杯', '茶', '多少', '钱', '？'], 'How much is a cup of tea?', 'Secangkir teh berapa harganya?'),
          options: [
            say(['我', '要', '一', '杯', '茶', '。'], "I'll have a cup of tea.", 'Saya pesan secangkir teh.'),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(['十', '二', '块', '钱', '。'], '12 yuan.', '12 yuan.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['米饭', '两', '块', '钱', '。'], 'The rice is 2 yuan.', 'Nasinya 2 yuan.'),
          distractors: ['二', '杯'],
        },
        { kind: K.Tone, word: '买', options: ['māi', 'mái', 'mǎi'] },
        { kind: K.Speak, sentence: say(['水果', '多少', '钱', '？'], 'How much is the fruit?', 'Buahnya berapa harganya?') },
        { kind: K.Write, word: '买', char: '买' },
        { kind: K.Match, words: ['买', '多少', '钱', '块', '水果'] },
      ],
    },
    {
      id: 'hsk1-u5-review',
      title: { en: 'Food review', id: 'Ulasan makanan' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '茶', options: ['茶', '菜', '吃'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '想', '喝', '一', '杯', '水', '。'],
            'I would like a glass of water.',
            'Saya ingin minum segelas air.',
          ),
          distractors: ['个', '吃'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '想', '吃', '什么', '？'], 'What would you like to eat?', 'Kamu ingin makan apa?'),
          options: [
            say(
              ['我', '想', '吃', '米饭', '和', '菜', '。'],
              'I would like rice and a dish.',
              'Saya ingin makan nasi dan sayur.',
            ),
            say(['我', '想', '去', '学校', '。'], 'I want to go to school.', 'Saya ingin pergi ke sekolah.'),
            say(['五', '块', '钱', '。'], '5 yuan.', '5 yuan.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '买', options: ['买', '要', '吃'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '妈妈', '不', '喜欢', '喝', '茶', '。'],
            "My mum doesn't like drinking tea.",
            'Ibu saya tidak suka minum teh.',
          ),
          distractors: ['没有', '吃'],
        },
        { kind: K.Tone, word: '茶', options: ['chā', 'chá', 'chà'] },
        { kind: K.ChooseHanzi, word: '饭店', options: ['米饭', '饭店', '学校'] },
        {
          kind: K.Build,
          sentence: say(
            ['两', '杯', '茶', '多少', '钱', '？'],
            'How much are two cups of tea?',
            'Dua cangkir teh berapa harganya?',
          ),
          distractors: ['二', '几'],
        },
        { kind: K.Listen, word: '钱', options: ['钱', '茶', '去'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '要', '米饭', '和', '一', '杯', '水', '。'],
            "I'll have rice and a glass of water.",
            'Saya pesan nasi dan segelas air.',
          ),
        },
        { kind: K.Write, word: '吃', char: '吃' },
        { kind: K.Match, words: ['喝', '喜欢', '杯', '钱', '菜'] },
      ],
    },
  ],
};
