import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT10 teaches shopping: shops and prices, hundreds and small
 * change, choosing between things and buying gifts. Story: Rina shops at a
 * mall for her younger brother's present, with Li Ming's help. All text is
 * original.
 */
export const HSK1_UNIT10: Unit = {
  id: 'hsk1-u10',
  level: 1,
  title: { en: 'Shopping', id: 'Belanja' },
  scene: {
    en: 'Ask prices, count money and choose a present at the mall',
    id: 'Menanyakan harga, menghitung uang, dan memilih hadiah di mal',
  },
  emblem: '商场',
  lessons: [
    {
      id: 'hsk1-u10-l1',
      title: { en: 'At the shop', id: 'Di toko' },
      teaches: ['商店', '商场', '贵', '少', '还有'],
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
        { kind: K.NewWord, word: '商场', example: say(['商场', '很', '大', '。'], 'The mall is big.', 'Malnya besar.') },
        { kind: K.Listen, word: '商场', options: ['商店', '商场', '学校'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Going somewhere to do something', id: 'Pergi ke suatu tempat untuk melakukan sesuatu' },
            pattern: '去 + place + verb',
            rule: {
              en: 'Say where you go first, then what you do there. No word for "to" or "in order to" is needed: 去商店买茶 is "go to the shop to buy tea".',
              id: 'Sebutkan tempatnya dulu, lalu kegiatannya. Tidak perlu kata "untuk": 去商店买茶 berarti "pergi ke toko untuk membeli teh".',
            },
            examples: [
              say(
                ['我', '去', '商场', '买', '茶', '。'],
                'I am going to the mall to buy tea.',
                'Saya pergi ke mal untuk membeli teh.',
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
            ['我', '想', '去', '商场', '买', '茶', '。'],
            'I want to go to the mall to buy tea.',
            'Saya ingin pergi ke mal untuk membeli teh.',
          ),
          distractors: ['在', '的'],
        },
        {
          kind: K.NewWord,
          word: '贵',
          example: say(['这', '个', '很', '贵', '。'], 'This one is expensive.', 'Yang ini mahal.'),
        },
        {
          kind: K.NewWord,
          word: '少',
          example: say(['商场', '人', '很', '少', '。'], 'There are few people at the mall.', 'Di mal orangnya sedikit.'),
        },
        { kind: K.ChooseMeaning, word: '贵', options: ['贵', '少', '大'] },
        {
          kind: K.NewWord,
          word: '还有',
          example: say(['你', '还有', '茶', '吗', '？'], 'Do you still have tea?', 'Masih ada teh?'),
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '还有', '水果', '吗', '？'], 'Do you still have fruit?', 'Masih ada buah?'),
          options: [
            say(['有', '，', '水果', '五', '块', '钱', '。'], 'Yes, the fruit is 5 yuan.', 'Ada, buahnya 5 yuan.'),
            say(['我', '去', '商场', '。'], 'I am going to the mall.', 'Saya pergi ke mal.'),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '贵', options: ['guī', 'guǐ', 'guì'] },
        { kind: K.Speak, sentence: say(['这', '个', '很', '贵', '。'], 'This one is expensive.', 'Yang ini mahal.') },
        { kind: K.Write, word: '少', char: '少' },
        { kind: K.Match, words: ['商店', '商场', '贵', '少', '还有'] },
      ],
    },
    {
      id: 'hsk1-u10-l2',
      title: { en: 'Counting money', id: 'Menghitung uang' },
      teaches: ['百', '零', '元', '毛'],
      exercises: [
        { kind: K.NewWord, word: '百', example: say(['一', '百'], '100', '100') },
        { kind: K.NewWord, word: '零', example: say(['一', '百', '零', '五'], '105', '105') },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Hundreds, and 零 for a gap', id: 'Ratusan, dan 零 untuk tempat kosong' },
            pattern: '三百 · 三百五十 · 三百零五',
            rule: {
              en: 'Hundreds work like tens: number + 百. When the tens place is empty, say 零 to fill the gap: 305 is 三百零五. Two hundred is usually 两百.',
              id: 'Ratusan seperti puluhan: angka + 百. Jika puluhannya kosong, ucapkan 零 untuk mengisinya: 305 adalah 三百零五. Dua ratus biasanya 两百.',
            },
            examples: [
              say(['三', '百'], '300', '300'),
              say(['三', '百', '五', '十'], '350', '350'),
              say(['三', '百', '零', '五'], '305', '305'),
            ],
          },
        },
        { kind: K.Build, sentence: say(['两', '百', '零', '八'], '208', '208'), distractors: ['十', '二'] },
        { kind: K.Build, sentence: say(['五', '百', '六', '十'], '560', '560'), distractors: ['零', '个'] },
        { kind: K.NewWord, word: '元', example: say(['十', '元'], '10 yuan', '10 yuan') },
        { kind: K.NewWord, word: '毛', example: say(['五', '毛'], '0.5 yuan', '0,5 yuan') },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Yuan, kuai and mao', id: 'Yuan, kuai, dan mao' },
            pattern: '元 = 块 · 1 元 = 10 毛',
            rule: {
              en: 'Prices are written with 元 but usually spoken with 块. A tenth of a yuan is 毛. 八块五毛 is 8.50; people often drop the last 毛: 八块五.',
              id: 'Harga ditulis dengan 元 tetapi biasanya diucapkan dengan 块. Sepersepuluh yuan disebut 毛. 八块五毛 adalah 8,50; orang sering menghilangkan 毛 terakhir: 八块五.',
            },
            examples: [
              say(['二', '十', '元'], '20 yuan (written)', '20 yuan (tulisan)'),
              say(['二', '十', '块'], '20 yuan (spoken)', '20 yuan (lisan)'),
              say(['八', '块', '五', '毛'], '8.50 yuan', '8,50 yuan'),
            ],
          },
        },
        { kind: K.Listen, word: '毛', options: ['毛', '百', '零'] },
        { kind: K.ChooseMeaning, word: '零', options: ['零', '百', '十'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['一', '杯', '茶', '多少', '钱', '？'], 'How much is a cup of tea?', 'Secangkir teh berapa harganya?'),
          options: [
            say(['六', '块', '五', '毛', '。'], '6.50 yuan.', '6,50 yuan.'),
            say(['我', '要', '一', '杯', '茶', '。'], "I'll have a cup of tea.", 'Saya pesan secangkir teh.'),
            say(['我', '没有', '茶', '。'], "I don't have tea.", 'Saya tidak punya teh.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['水果', '十', '二', '块', '五', '毛', '。'], 'The fruit is 12.50 yuan.', 'Buahnya 12,50 yuan.'),
          distractors: ['百', '杯'],
        },
        { kind: K.Tone, word: '百', options: ['bāi', 'bái', 'bǎi'] },
        { kind: K.Speak, sentence: say(['一', '百', '零', '五', '块', '。'], '105 yuan.', '105 yuan.') },
        { kind: K.Write, word: '百', char: '百' },
        { kind: K.Match, words: ['百', '零', '元', '毛', '块'] },
      ],
    },
    {
      id: 'hsk1-u10-l3',
      title: { en: 'This one or that one?', id: 'Yang ini atau yang itu?' },
      teaches: ['包', '还是', '试', '别的'],
      exercises: [
        { kind: K.NewWord, word: '包', example: say(['这', '个', '包', '很', '大', '。'], 'This bag is big.', 'Tas ini besar.') },
        {
          kind: K.NewWord,
          word: '还是',
          example: say(
            ['你', '要', '这', '个', '还是', '那', '个', '？'],
            'Do you want this one or that one?',
            'Kamu mau yang ini atau yang itu?',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '还是 asks "A or B?"', id: '还是 menanyakan "A atau B?"' },
            pattern: 'A + 还是 + B ？',
            rule: {
              en: '还是 offers a choice in a question, so the sentence needs no 吗. Answer by repeating the one you choose.',
              id: '还是 memberi pilihan dalam pertanyaan, jadi kalimatnya tidak perlu 吗. Jawab dengan mengulang pilihanmu.',
            },
            examples: [
              say(['你', '喝', '茶', '还是', '喝', '水', '？'], 'Will you drink tea or water?', 'Kamu minum teh atau air?'),
              say(
                ['你', '要', '大', '的', '还是', '小', '的', '？'],
                'Do you want the big one or the small one?',
                'Kamu mau yang besar atau yang kecil?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '要', '大', '的', '还是', '小', '的', '？'],
            'Do you want the big one or the small one?',
            'Kamu mau yang besar atau yang kecil?',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喝', '茶', '还是', '喝', '水', '？'], 'Will you drink tea or water?', 'Kamu minum teh atau air?'),
          options: [
            say(['是', '，', '我', '喝', '。'], 'Yes, I will.', 'Ya, saya minum.'),
            say(['我', '喝', '茶', '。'], "I'll have tea.", 'Saya minum teh.'),
            say(['我', '不', '喝', '。'], "I won't drink.", 'Saya tidak minum.'),
          ],
          answer: 1,
        },
        {
          kind: K.NewWord,
          word: '试',
          example: say(
            ['我', '想', '试', '这', '个', '包', '。'],
            'I would like to try this bag.',
            'Saya ingin mencoba tas ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '别的',
          example: say(['你', '还有', '别的', '吗', '？'], 'Do you have any others?', 'Masih ada yang lain?'),
        },
        { kind: K.Listen, word: '试', options: ['试', '四', '吃'] },
        { kind: K.ChooseMeaning, word: '别的', options: ['别的', '还有', '还是'] },
        {
          kind: K.Build,
          sentence: say(
            ['这', '个', '包', '很', '贵', '，', '你', '还有', '别的', '吗', '？'],
            'This bag is expensive. Do you have any others?',
            'Tas ini mahal. Masih ada yang lain?',
          ),
          distractors: ['还是', '那'],
        },
        { kind: K.Tone, word: '试', options: ['shī', 'shí', 'shì'] },
        {
          kind: K.Speak,
          sentence: say(
            ['你', '要', '这', '个', '还是', '那', '个', '？'],
            'Do you want this one or that one?',
            'Kamu mau yang ini atau yang itu?',
          ),
        },
        { kind: K.Write, word: '包', char: '包' },
        { kind: K.Match, words: ['包', '还是', '试', '别的', '贵'] },
      ],
    },
    {
      id: 'hsk1-u10-l4',
      title: { en: 'A present for my brother', id: 'Hadiah untuk adikku' },
      teaches: ['钱包', '给', '送', '一点儿', '一些'],
      exercises: [
        {
          kind: K.NewWord,
          word: '钱包',
          example: say(['我', '的', '钱包', '很', '小', '。'], 'My wallet is small.', 'Dompet saya kecil.'),
        },
        {
          kind: K.NewWord,
          word: '给',
          example: say(['妈妈', '给', '我', '十', '块', '钱', '。'], 'Mum gives me 10 yuan.', 'Ibu memberi saya 10 yuan.'),
        },
        {
          kind: K.NewWord,
          word: '送',
          example: say(
            ['我', '送', '弟弟', '一', '个', '包', '。'],
            'I give my younger brother a bag as a present.',
            'Saya memberi adik laki-laki saya sebuah tas sebagai hadiah.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Giving: person first, then the thing', id: 'Memberi: orangnya dulu, lalu bendanya' },
            pattern: '给 / 送 + person + thing',
            rule: {
              en: 'After 给 (give) or 送 (give as a present), name the person, then the thing. 给 before another verb means "for": 我给弟弟买包 is "I buy a bag for my brother".',
              id: 'Setelah 给 (memberi) atau 送 (memberi hadiah), sebutkan orangnya, lalu bendanya. 给 sebelum kata kerja lain berarti "untuk": 我给弟弟买包 berarti "saya membeli tas untuk adik".',
            },
            examples: [
              say(
                ['我', '送', '妈妈', '一', '个', '钱包', '。'],
                'I give mum a wallet as a present.',
                'Saya memberi ibu sebuah dompet sebagai hadiah.',
              ),
              say(
                ['我', '给', '弟弟', '买', '一', '个', '包', '。'],
                'I buy a bag for my younger brother.',
                'Saya membeli sebuah tas untuk adik laki-laki saya.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '送', '妈妈', '一', '个', '钱包', '。'],
            'I give mum a wallet as a present.',
            'Saya memberi ibu sebuah dompet sebagai hadiah.',
          ),
          distractors: ['给', '的'],
        },
        { kind: K.ChooseHanzi, word: '送', options: ['送', '给', '买'] },
        {
          kind: K.NewWord,
          word: '一点儿',
          example: say(['我', '喝', '一点儿', '水', '。'], "I'll drink a little water.", 'Saya minum sedikit air.'),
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
        { kind: K.Listen, word: '一些', options: ['一些', '一点儿', '钱包'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '给', '弟弟', '买', '什么', '？'],
            'What are you buying for your younger brother?',
            'Kamu membeli apa untuk adikmu?',
          ),
          options: [
            say(
              ['我', '给', '他', '买', '一', '个', '钱包', '。'],
              "I'm buying him a wallet.",
              'Saya membelikan dia sebuah dompet.',
            ),
            say(['我', '弟弟', '八', '岁', '。'], 'My younger brother is eight.', 'Adik laki-laki saya berumur delapan tahun.'),
            say(['钱包', '在', '商场', '。'], 'The wallet is at the mall.', 'Dompetnya di mal.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '给', '弟弟', '买', '一', '个', '包', '。'],
            'I buy a bag for my younger brother.',
            'Saya membeli sebuah tas untuk adik laki-laki saya.',
          ),
          distractors: ['送', '还是'],
        },
        { kind: K.Tone, word: '给', options: ['gēi', 'géi', 'gěi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '送', '弟弟', '一', '个', '钱包', '。'],
            'I give my younger brother a wallet as a present.',
            'Saya memberi adik laki-laki saya sebuah dompet sebagai hadiah.',
          ),
        },
        { kind: K.Write, word: '给', char: '给' },
        { kind: K.Match, words: ['钱包', '给', '送', '一点儿', '一些'] },
      ],
    },
    {
      id: 'hsk1-u10-review',
      title: { en: 'Shopping review', id: 'Ulasan belanja' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '商店', options: ['商店', '饭店', '商场'] },
        { kind: K.Build, sentence: say(['三', '百', '零', '九', '元'], '309 yuan', '309 yuan'), distractors: ['十', '毛'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这', '个', '钱包', '多少', '钱', '？'], 'How much is this wallet?', 'Dompet ini berapa harganya?'),
          options: [
            say(['我', '有', '一', '个', '钱包', '。'], 'I have a wallet.', 'Saya punya sebuah dompet.'),
            say(['一', '百', '二', '十', '块', '。'], '120 yuan.', '120 yuan.'),
            say(['我', '想', '试', '。'], 'I want to try.', 'Saya ingin mencoba.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseMeaning, word: '少', options: ['少', '小', '贵'] },
        {
          kind: K.Build,
          sentence: say(['你', '要', '茶', '还是', '水', '？'], 'Would you like tea or water?', 'Kamu mau teh atau air?'),
          distractors: ['吗', '和'],
        },
        { kind: K.Tone, word: '零', options: ['līng', 'líng', 'lìng'] },
        { kind: K.ChooseHanzi, word: '还有', options: ['还有', '还是', '没有'] },
        {
          kind: K.Build,
          sentence: say(['妈妈', '给', '我', '一些', '钱', '。'], 'Mum gives me some money.', 'Ibu memberi saya sejumlah uang.'),
          distractors: ['送', '个'],
        },
        { kind: K.Listen, word: '贵', options: ['贵', '给', '块'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '个', '包', '很', '贵', '，', '你', '还有', '别的', '吗', '？'],
            'This bag is expensive. Do you have any others?',
            'Tas ini mahal. Masih ada yang lain?',
          ),
        },
        { kind: K.Write, word: '商店', char: '店' },
        { kind: K.Match, words: ['商场', '百', '还是', '钱包', '送'] },
      ],
    },
  ],
};
