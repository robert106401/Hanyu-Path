import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT10 teaches shopping with 2025 level-1 words and grammar only:
 * shops, cheap and expensive, hundreds and thousands, and giving. Story:
 * Rina shops at the supermarket with Li Ming. All text is original.
 */
export const HSK1_UNIT10: Unit = {
  id: 'hsk1-u10',
  level: 1,
  title: { en: 'Shopping', id: 'Belanja' },
  scene: {
    en: 'Go to the shops, ask if it is cheap, count big numbers and give money',
    id: 'Pergi ke toko, bertanya murah atau tidak, menghitung angka besar, dan memberi uang',
  },
  goal: {
    en: 'I can shop, ask if something is cheap, understand big numbers and pay.',
    id: 'Saya bisa berbelanja, bertanya apakah barang murah, memahami angka besar, dan membayar.',
  },
  emblem: '超市',
  lessons: [
    {
      id: 'hsk1-u10-l1',
      title: { en: 'At the supermarket', id: 'Di supermarket' },
      teaches: ['商店', '超市', '店', '卖', '多'],
      exercises: [
        {
          kind: K.NewWord,
          word: '商店',
          example: say(
            ['我', '去', '商店', '买', '水果', '。'],
            'I am going to the shop to buy fruit.',
            'Saya pergi ke toko untuk membeli buah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '超市',
          example: say(['超市', '很', '大', '。'], 'The supermarket is big.', 'Supermarketnya besar.'),
        },
        { kind: K.Listen, word: '超市', options: ['超市', '商店', '学校'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔一级 56〕 Go somewhere to do something',
              id: '〔一级 56〕 Pergi ke suatu tempat untuk melakukan sesuatu',
            },
            pattern: '去 + place + verb',
            rule: {
              en: 'Say where you go first, then what you do there. No word for "to" or "in order to" is needed: 去超市买茶 is "go to the supermarket to buy tea".',
              id: 'Sebutkan tempatnya dulu, lalu kegiatannya. Tidak perlu kata "untuk": 去超市买茶 berarti "pergi ke supermarket untuk membeli teh".',
            },
            examples: [
              say(
                ['我', '去', '超市', '买', '茶', '。'],
                'I am going to the supermarket to buy tea.',
                'Saya pergi ke supermarket untuk membeli teh.',
              ),
              say(
                ['他', '去', '饭店', '吃', '米饭', '。'],
                'He goes to the restaurant to eat rice.',
                'Dia pergi ke restoran untuk makan nasi.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '想', '去', '超市', '买', '水', '。'],
            'I want to go to the supermarket to buy water.',
            'Saya ingin pergi ke supermarket untuk membeli air.',
          ),
          distractors: ['在', '的'],
        },
        {
          kind: K.NewWord,
          word: '卖',
          example: say(['超市', '卖', '水果', '。'], 'The supermarket sells fruit.', 'Supermarket menjual buah.'),
        },
        {
          kind: K.NewWord,
          word: '店',
          example: say(['这', '个', '店', '卖', '茶', '。'], 'This shop sells tea.', 'Toko ini menjual teh.'),
        },
        { kind: K.ChooseMeaning, word: '卖', options: ['卖', '买', '要'] },
        {
          kind: K.NewWord,
          word: '多',
          example: say(
            ['超市', '人', '很', '多', '。'],
            'There are lots of people at the supermarket.',
            'Di supermarket orangnya banyak.',
          ),
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这', '个', '店', '卖', '什么', '？'], 'What does this shop sell?', 'Toko ini menjual apa?'),
          options: [
            say(['这', '个', '店', '卖', '水果', '。'], 'This shop sells fruit.', 'Toko ini menjual buah.'),
            say(['我', '去', '超市', '。'], 'I am going to the supermarket.', 'Saya pergi ke supermarket.'),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '卖', options: ['māi', 'mǎi', 'mài'] },
        {
          kind: K.Speak,
          sentence: say(['超市', '卖', '水果', '。'], 'The supermarket sells fruit.', 'Supermarket menjual buah.'),
        },
        { kind: K.Write, word: '卖', char: '卖' },
        { kind: K.Match, words: ['商店', '超市', '店', '卖', '多'] },
      ],
    },
    {
      id: 'hsk1-u10-l2',
      title: { en: 'Cheap or expensive?', id: 'Murah atau mahal?' },
      teaches: ['贵', '便宜', '少', '一点儿'],
      exercises: [
        {
          kind: K.NewWord,
          word: '贵',
          example: say(['这', '个', '很', '贵', '。'], 'This one is expensive.', 'Yang ini mahal.'),
        },
        {
          kind: K.NewWord,
          word: '便宜',
          example: say(
            ['超市', '的', '水果', '很', '便宜', '。'],
            'The fruit at the supermarket is cheap.',
            'Buah di supermarket murah.',
          ),
        },
        { kind: K.ChooseMeaning, word: '便宜', options: ['便宜', '贵', '多'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 49〕 Asking with "A not A"', id: '〔一级 49〕 Bertanya dengan pola "A tidak A"' },
            pattern: 'adjective/verb + 不 + adjective/verb ？',
            rule: {
              en: 'Say the word, then 不, then the word again, and you have a yes/no question: 贵不贵？ means "Is it expensive?". Do not add 吗 to this kind of question.',
              id: 'Ucapkan kata itu, lalu 不, lalu kata itu lagi, maka jadilah pertanyaan ya/tidak: 贵不贵？ berarti "Mahal tidak?". Jangan tambahkan 吗 pada pertanyaan seperti ini.',
            },
            examples: [
              say(['水果', '贵', '不', '贵', '？'], 'Is the fruit expensive?', 'Buahnya mahal tidak?'),
              say(
                ['你', '去', '不', '去', '超市', '？'],
                'Are you going to the supermarket?',
                'Kamu pergi ke supermarket tidak?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['这', '个', '贵', '不', '贵', '？'], 'Is this one expensive?', 'Yang ini mahal tidak?'),
          distractors: ['吗', '很'],
        },
        {
          kind: K.NewWord,
          word: '少',
          example: say(
            ['超市', '人', '很', '少', '。'],
            'There are few people at the supermarket.',
            'Di supermarket orangnya sedikit.',
          ),
        },
        {
          kind: K.NewWord,
          word: '一点儿',
          example: say(['我', '喝', '一点儿', '水', '。'], "I'll drink a little water.", 'Saya minum sedikit air.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 40〕 多 / 少 before a verb', id: '〔一级 40〕 多 / 少 sebelum kata kerja' },
            pattern: '多 / 少 + verb + 一点儿',
            rule: {
              en: '多 and 少 can go before a verb to say "more" or "less": 多吃一点儿 is "eat a bit more", 少买一点儿 is "buy a bit less".',
              id: '多 dan 少 bisa diletakkan sebelum kata kerja untuk berarti "lebih banyak" atau "lebih sedikit": 多吃一点儿 berarti "makan lebih banyak sedikit", 少买一点儿 berarti "beli lebih sedikit".',
            },
            examples: [
              say(['你', '多', '吃', '一点儿', '。'], 'Eat a bit more.', 'Makanlah lebih banyak sedikit.'),
              say(['我', '少', '买', '一点儿', '。'], 'I will buy a bit less.', 'Saya beli lebih sedikit.'),
            ],
          },
        },
        { kind: K.Listen, word: '少', options: ['少', '多', '贵'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['超市', '的', '茶', '贵', '不', '贵', '？'],
            'Is the tea at the supermarket expensive?',
            'Teh di supermarket mahal tidak?',
          ),
          options: [
            say(['不', '贵', '，', '很', '便宜', '。'], "No, it's cheap.", 'Tidak mahal, murah.'),
            say(['我', '要', '一', '杯', '茶', '。'], "I'll have a cup of tea.", 'Saya pesan secangkir teh.'),
            say(['超市', '很', '大', '。'], 'The supermarket is big.', 'Supermarketnya besar.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['你', '多', '吃', '一点儿', '。'], 'Eat a bit more.', 'Makanlah lebih banyak sedikit.'),
          distractors: ['少', '很'],
        },
        { kind: K.Tone, word: '贵', options: ['guī', 'guǐ', 'guì'] },
        { kind: K.Speak, sentence: say(['这', '个', '贵', '不', '贵', '？'], 'Is this one expensive?', 'Yang ini mahal tidak?') },
        { kind: K.Write, word: '少', char: '少' },
        { kind: K.Match, words: ['贵', '便宜', '少', '一点儿', '多'] },
      ],
    },
    {
      id: 'hsk1-u10-l3',
      title: { en: 'Big numbers', id: 'Angka besar' },
      teaches: ['百', '千', '零', '元', '一半'],
      exercises: [
        { kind: K.NewWord, word: '百', example: say(['一', '百'], '100', '100') },
        { kind: K.NewWord, word: '千', example: say(['两', '千'], '2,000', '2.000') },
        { kind: K.NewWord, word: '零', example: say(['一', '百', '零', '五'], '105', '105') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 11〕 Hundreds, thousands and 零', id: '〔一级 11〕 Ratusan, ribuan, dan 零' },
            pattern: '三千五百 · 三百零五',
            rule: {
              en: 'Hundreds and thousands work like tens: number + 百, number + 千. When a place in the middle is empty, say 零 to fill the gap: 305 is 三百零五. Two hundred and two thousand usually use 两.',
              id: 'Ratusan dan ribuan seperti puluhan: angka + 百, angka + 千. Jika ada tempat kosong di tengah, ucapkan 零: 305 adalah 三百零五. Dua ratus dan dua ribu biasanya memakai 两.',
            },
            examples: [
              say(['三', '千', '五', '百'], '3,500', '3.500'),
              say(['三', '百', '零', '五'], '305', '305'),
              say(['两', '百', '六', '十'], '260', '260'),
            ],
          },
        },
        { kind: K.Build, sentence: say(['两', '百', '零', '八'], '208', '208'), distractors: ['十', '二'] },
        { kind: K.Build, sentence: say(['一', '千', '五', '百'], '1,500', '1.500'), distractors: ['零', '个'] },
        { kind: K.NewWord, word: '元', example: say(['五', '十', '元'], '50 yuan (written)', '50 yuan (tulisan)') },
        { kind: K.NewWord, word: '一半', example: say(['我', '吃', '一半', '。'], "I'll eat half.", 'Saya makan setengahnya.') },
        { kind: K.Listen, word: '千', options: ['千', '钱', '七'] },
        { kind: K.ChooseMeaning, word: '一半', options: ['一半', '一点儿', '多'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这', '个', '多少', '钱', '？'], 'How much is this?', 'Ini berapa harganya?'),
          options: [
            say(['三', '百', '五', '十', '元', '。'], '350 yuan.', '350 yuan.'),
            say(['我', '要', '这', '个', '。'], "I'll take this one.", 'Saya mau yang ini.'),
            say(['我', '没有', '钱', '。'], "I don't have money.", 'Saya tidak punya uang.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '百', options: ['bāi', 'bái', 'bǎi'] },
        { kind: K.Speak, sentence: say(['一', '百', '零', '五', '块', '。'], '105 yuan.', '105 yuan.') },
        { kind: K.Write, word: '千', char: '千' },
        { kind: K.Match, words: ['百', '千', '零', '元', '一半'] },
      ],
    },
    {
      id: 'hsk1-u10-l4',
      title: { en: 'Give me some', id: 'Beri aku sedikit' },
      teaches: ['给', '一些'],
      exercises: [
        {
          kind: K.NewWord,
          word: '给',
          example: say(
            ['妈妈', '给', '我', '一', '百', '块', '钱', '。'],
            'Mum gives me 100 yuan.',
            'Ibu memberi saya 100 yuan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '一些',
          example: say(
            ['我', '想', '买', '一些', '水果', '。'],
            'I want to buy some fruit.',
            'Saya ingin membeli beberapa buah.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔一级 58〕 Giving: person first, then the thing',
              id: '〔一级 58〕 Memberi: orangnya dulu, lalu bendanya',
            },
            pattern: '给 + person + thing',
            rule: {
              en: 'After 给, name the person who receives, then the thing: 给我一些水 is "give me some water". There is no word for "to" between them.',
              id: 'Setelah 给, sebutkan orang yang menerima, lalu bendanya: 给我一些水 berarti "beri saya sedikit air". Tidak ada kata "kepada" di antaranya.',
            },
            examples: [
              say(
                ['老师', '给', '我', '一', '杯', '茶', '。'],
                'The teacher gives me a cup of tea.',
                'Guru memberi saya secangkir teh.',
              ),
              say(['你', '给', '我', '一些', '水果', '。'], 'Give me some fruit.', 'Beri saya beberapa buah.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['妈妈', '给', '我', '一些', '钱', '。'], 'Mum gives me some money.', 'Ibu memberi saya sejumlah uang.'),
          distractors: ['的', '个'],
        },
        { kind: K.Listen, word: '一些', options: ['一些', '一半', '一点儿'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '要', '什么', '？'], 'What would you like?', 'Kamu mau apa?'),
          options: [
            say(['给', '我', '一', '杯', '水', '。'], 'Give me a glass of water.', 'Beri saya segelas air.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['超市', '很', '大', '。'], 'The supermarket is big.', 'Supermarketnya besar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '给', options: ['gēi', 'géi', 'gěi'] },
        {
          kind: K.Speak,
          sentence: say(['你', '给', '我', '一些', '水果', '。'], 'Give me some fruit.', 'Beri saya beberapa buah.'),
        },
        { kind: K.Write, word: '给', char: '给' },
        { kind: K.Match, words: ['给', '一些', '一半', '元', '卖'] },
      ],
    },
    {
      id: 'hsk1-u10-review',
      title: { en: 'Shopping review', id: 'Ulasan belanja' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '商店', options: ['商店', '饭店', '超市'] },
        {
          kind: K.Build,
          sentence: say(['三', '千', '零', '九', '十', '元'], '3,090 yuan', '3.090 yuan'),
          distractors: ['百', '个'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['超市', '的', '水果', '便宜', '不', '便宜', '？'],
            'Is the fruit at the supermarket cheap?',
            'Buah di supermarket murah tidak?',
          ),
          options: [
            say(['很', '便宜', '。'], 'Very cheap.', 'Sangat murah.'),
            say(['我', '去', '超市', '。'], 'I am going to the supermarket.', 'Saya pergi ke supermarket.'),
            say(['我', '要', '一半', '。'], "I'll take half.", 'Saya mau setengahnya.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '少', options: ['少', '小', '多'] },
        {
          kind: K.Build,
          sentence: say(
            ['这', '个', '店', '卖', '不', '卖', '茶', '？'],
            'Does this shop sell tea?',
            'Toko ini menjual teh tidak?',
          ),
          distractors: ['吗', '买'],
        },
        { kind: K.Tone, word: '零', options: ['līng', 'líng', 'lìng'] },
        { kind: K.ChooseHanzi, word: '便宜', options: ['便宜', '贵', '一点儿'] },
        { kind: K.Listen, word: '贵', options: ['贵', '给', '块'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '去', '超市', '买', '一些', '水果', '。'],
            'I am going to the supermarket to buy some fruit.',
            'Saya pergi ke supermarket untuk membeli beberapa buah.',
          ),
        },
        { kind: K.Write, word: '商店', char: '店' },
        { kind: K.Match, words: ['超市', '百', '便宜', '给', '多'] },
      ],
    },
  ],
};
