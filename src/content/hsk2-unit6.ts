import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT6 teaches colours and shopping: naming colours, the measure
 * word 条, "the most", choosing with 还是, big numbers with 万 and comparing
 * prices. Story: Rina and her older sister shop at a Jakarta mall and buy a
 * pair of trousers for their younger brother; prices are in rupiah, so 万
 * comes up naturally. Uses only 2025 HSK level 1 words plus level 2 words
 * from units 5 and 6, and grammar points 80, 81, 82, 84, 90, 110, 126, 128,
 * 132, 138 and 146–148. All text is original.
 */
export const HSK2_UNIT6: Unit = {
  id: 'hsk2-u6',
  level: 2,
  title: { en: 'Colours & shopping', id: 'Warna & belanja' },
  scene: {
    en: 'Choose colours, compare prices and buy a present at the mall',
    id: 'Memilih warna, membandingkan harga, dan membeli hadiah di mal',
  },
  goal: {
    en: 'I can choose colours, compare prices and buy a present.',
    id: 'Saya bisa memilih warna, membandingkan harga, dan membeli hadiah.',
  },
  emblem: '颜色',
  lessons: [
    {
      id: 'hsk2-u6-l1',
      title: { en: 'Colours at the mall', id: 'Warna di mal' },
      teaches: ['商场', '颜色', '红色', '白色', '黑色', '绿色'],
      exercises: [
        {
          kind: K.NewWord,
          word: '商场',
          example: say(
            ['丽娜', '和', '姐姐', '去', '商场', '。'],
            'Rina and her older sister go to the mall.',
            'Rina dan kakaknya pergi ke mal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '颜色',
          example: say(['你', '喜欢', '什么', '颜色', '？'], 'What colour do you like?', 'Kamu suka warna apa?'),
        },
        { kind: K.Listen, word: '商场', options: ['商场', '商店', '颜色'] },
        { kind: K.NewWord, word: '红色', example: say(['我', '喜欢', '红色', '。'], 'I like red.', 'Saya suka merah.') },
        {
          kind: K.NewWord,
          word: '白色',
          example: say(['这', '个', '杯子', '是', '白色', '的', '。'], 'This cup is white.', 'Cangkir ini putih.'),
        },
        {
          kind: K.NewWord,
          word: '黑色',
          example: say(['李明', '的', '手机', '是', '黑色', '的', '。'], 'Li Ming’s phone is black.', 'Ponsel Li Ming hitam.'),
        },
        {
          kind: K.NewWord,
          word: '绿色',
          example: say(['姐姐', '喜欢', '绿色', '。'], 'Rina’s older sister likes green.', 'Kakak Rina suka hijau.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 128〕是 … 的 describes a thing', id: '〔二级 128〕是 … 的 menjelaskan benda' },
            pattern: 'thing + 是 + colour / adjective + 的',
            rule: {
              en: 'To say what something is like, put 是 … 的 around the description: 这个杯子是白色的 (this cup is a white one).',
              id: 'Untuk menjelaskan sifat suatu benda, letakkan 是 … 的 di sekitar keterangannya: 这个杯子是白色的 (cangkir ini yang putih).',
            },
            examples: [
              say(['这', '个', '杯子', '是', '白色', '的', '。'], 'This cup is white.', 'Cangkir ini putih.'),
              say(['那', '件', '衣服', '是', '新', '的', '。'], 'That piece of clothing is new.', 'Baju itu baru.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '绿色', options: ['绿色', '红色', '黑色'] },
        {
          kind: K.Build,
          sentence: say(['李明', '的', '手机', '是', '黑色', '的', '。'], 'Li Ming’s phone is black.', 'Ponsel Li Ming hitam.'),
          distractors: ['很', '白色'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '喜欢', '什么', '颜色', '？'], 'What colour do you like?', 'Kamu suka warna apa?'),
          options: [
            say(['我', '喜欢', '红色', '。'], 'I like red.', 'Saya suka merah.'),
            say(['这', '是', '商场', '。'], 'This is the mall.', 'Ini mal.'),
            say(['颜色', '很', '好', '。'], 'The colour is good.', 'Warnanya bagus.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '黑色', options: ['hēisè', 'héisè', 'hèisè'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '喜欢', '红色', '，', '姐姐', '喜欢', '绿色', '。'],
            'I like red; my older sister likes green.',
            'Saya suka merah; kakak saya suka hijau.',
          ),
        },
        { kind: K.Write, word: '白色', char: '白' },
        { kind: K.Match, words: ['商场', '颜色', '红色', '白色', '黑色'] },
      ],
    },
    {
      id: 'hsk2-u6-l2',
      title: { en: 'A pair of trousers', id: 'Sebuah celana panjang' },
      teaches: ['裤子', '条', '最', '不错'],
      exercises: [
        {
          kind: K.NewWord,
          word: '裤子',
          example: say(
            ['这', '是', '弟弟', '的', '裤子', '。'],
            'These are my younger brother’s trousers.',
            'Ini celana adik laki-laki.',
          ),
        },
        { kind: K.NewWord, word: '条', example: say(['一', '条', '裤子'], 'a pair of trousers', 'sebuah celana panjang') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 81〕条 for long things', id: '〔二级 81〕条 untuk benda panjang' },
            pattern: 'number / 这 / 那 + 条 + noun',
            rule: {
              en: '条 is the measure word for long, narrow things such as trousers. Use it where you would otherwise say 个: 一条裤子, 这条裤子.',
              id: '条 adalah kata penggolong untuk benda panjang dan sempit seperti celana panjang. Pakai sebagai ganti 个: 一条裤子, 这条裤子.',
            },
            examples: [
              say(
                ['我', '想', '买', '两', '条', '裤子', '。'],
                'I want to buy two pairs of trousers.',
                'Saya ingin membeli dua celana panjang.',
              ),
              say(['这', '条', '裤子', '很', '漂亮', '。'], 'These trousers are very nice.', 'Celana ini sangat bagus.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '想', '买', '一', '条', '裤子', '。'],
            'I want to buy a pair of trousers.',
            'Saya ingin membeli sebuah celana panjang.',
          ),
          distractors: ['个', '件'],
        },
        {
          kind: K.NewWord,
          word: '最',
          example: say(['我', '最', '喜欢', '红色', '。'], 'I like red best.', 'Saya paling suka merah.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 84〕最 means "the most"', id: '〔二级 84〕最 berarti "paling"' },
            pattern: '最 + adjective / 最 + 喜欢',
            rule: {
              en: 'Put 最 right before an adjective or a verb like 喜欢 to say "the most" or "-est": 最贵 (most expensive), 最喜欢 (like best).',
              id: 'Letakkan 最 tepat sebelum kata sifat atau kata kerja seperti 喜欢 untuk mengatakan "paling": 最贵 (paling mahal), 最喜欢 (paling suka).',
            },
            examples: [
              say(['这', '条', '裤子', '最', '贵', '。'], 'These trousers are the most expensive.', 'Celana ini paling mahal.'),
              say(['丽娜', '最', '喜欢', '绿色', '。'], 'Rina likes green best.', 'Rina paling suka hijau.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '不错',
          example: say(['这', '条', '裤子', '不错', '！'], 'These trousers are pretty good!', 'Celana ini lumayan bagus!'),
        },
        { kind: K.ChooseMeaning, word: '不错', options: ['不错', '最', '条'] },
        { kind: K.Listen, word: '裤子', options: ['裤子', '不错', '颜色'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '条', '白色', '的', '裤子', '怎么样', '？'],
            'How about these white trousers?',
            'Bagaimana celana putih ini?',
          ),
          options: [
            say(['不错', '，', '很', '好看', '。'], 'Not bad, they look nice.', 'Lumayan, bagus dilihat.'),
            say(['我', '有', '一', '条', '裤子', '。'], 'I have a pair of trousers.', 'Saya punya sebuah celana panjang.'),
            say(['白色', '是', '颜色', '。'], 'White is a colour.', 'Putih itu warna.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '三', '条', '裤子', '，', '黑色', '的', '最', '贵', '。'],
            'Of these three pairs, the black ones are the most expensive.',
            'Dari tiga celana ini, yang hitam paling mahal.',
          ),
          distractors: ['比', '很'],
        },
        { kind: K.Tone, word: '最', options: ['zuī', 'zuí', 'zuì'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '条', '裤子', '不错', '，', '我', '最', '喜欢', '绿色', '的', '。'],
            'These trousers are nice; I like the green ones best.',
            'Celana ini lumayan; saya paling suka yang hijau.',
          ),
        },
        { kind: K.Write, word: '裤子', char: '子' },
        { kind: K.Match, words: ['裤子', '条', '最', '不错', '绿色'] },
      ],
    },
    {
      id: 'hsk2-u6-l3',
      title: { en: 'Red or green?', id: 'Merah atau hijau?' },
      teaches: ['还是', '包'],
      exercises: [
        {
          kind: K.NewWord,
          word: '还是',
          example: say(
            ['你', '要', '红色', '的', '还是', '绿色', '的', '？'],
            'Do you want the red one or the green one?',
            'Kamu mau yang merah atau yang hijau?',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 126、138〕A 还是 B? asks for a choice', id: '〔二级 126、138〕A 还是 B? menanyakan pilihan' },
            pattern: '(是) A，还是 B ？',
            rule: {
              en: '还是 joins two choices in a question, so the question needs no 吗. You can start the first choice with 是. Answer by saying the one you pick.',
              id: '还是 menghubungkan dua pilihan dalam pertanyaan, jadi tidak perlu 吗. Pilihan pertama boleh diawali 是. Jawab dengan menyebut pilihanmu.',
            },
            examples: [
              say(
                ['你', '要', '红色', '的', '还是', '绿色', '的', '？'],
                'Do you want the red one or the green one?',
                'Kamu mau yang merah atau yang hijau?',
              ),
              say(
                ['你', '是', '喜欢', '白色', '的', '，', '还是', '喜欢', '黑色', '的', '？'],
                'Do you like the white one, or the black one?',
                'Kamu suka yang putih, atau yang hitam?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '要', '红色', '的', '还是', '白色', '的', '？'],
            'Do you want the red one or the white one?',
            'Kamu mau yang merah atau yang putih?',
          ),
          distractors: ['吗', '呢'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喝', '茶', '还是', '喝', '水', '？'], 'Will you drink tea or water?', 'Kamu minum teh atau air?'),
          options: [
            say(['我', '喝', '茶', '。'], 'I’ll have tea.', 'Saya minum teh.'),
            say(['是', '，', '我', '喝', '。'], 'Yes, I will.', 'Ya, saya minum.'),
            say(['我', '不', '是', '。'], 'I am not.', 'Saya bukan.'),
          ],
          answer: 0,
        },
        {
          kind: K.NewWord,
          word: '包',
          example: say(['姐姐', '的', '包', '是', '黑色', '的', '。'], 'My older sister’s bag is black.', 'Tas kakak hitam.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 82〕包 as a measure: "a bag of"', id: '〔二级 82〕包 sebagai penggolong: "sekantong"' },
            pattern: 'number + 包 + noun',
            rule: {
              en: '包 is a bag, and it can also count things by the bagful, just like 杯 counts by the cup: 一包衣服 (a bag of clothes).',
              id: '包 berarti tas, dan juga bisa menghitung benda per kantong, seperti 杯 menghitung per cangkir: 一包衣服 (sekantong baju).',
            },
            examples: [
              say(['一', '包', '衣服'], 'a bag of clothes', 'sekantong baju'),
              say(
                ['姐姐', '买', '了', '一', '包', '东西', '。'],
                'My older sister bought a bag of things.',
                'Kakak membeli sekantong barang.',
              ),
            ],
          },
        },
        { kind: K.ChooseHanzi, word: '包', options: ['包', '条', '最'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 90〕还是 … 吧: "had better"', id: '〔二级 90〕还是 … 吧: "lebih baik"' },
            pattern: '还是 + verb … + 吧',
            rule: {
              en: 'Before a verb, 还是 gives advice after thinking it over: "it is better to …". It often ends with 吧.',
              id: 'Sebelum kata kerja, 还是 memberi saran setelah menimbang: "lebih baik …". Sering diakhiri 吧.',
            },
            examples: [
              say(
                ['这', '条', '太', '贵', '了', '，', '还是', '买', '那', '条', '吧', '。'],
                'This pair is too expensive; better buy that one.',
                'Yang ini terlalu mahal; lebih baik beli yang itu.',
              ),
              say(
                ['黑色', '的', '不', '好看', '，', '还是', '要', '白色', '的', '吧', '。'],
                'The black one doesn’t look nice; better take the white one.',
                'Yang hitam kurang bagus; lebih baik ambil yang putih.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '还是', options: ['还是', '还', '颜色'] },
        {
          kind: K.Build,
          sentence: say(
            ['这', '个', '包', '太', '贵', '了', '，', '还是', '买', '那', '个', '吧', '。'],
            'This bag is too expensive; better buy that one.',
            'Tas ini terlalu mahal; lebih baik beli yang itu.',
          ),
          distractors: ['吗', '最'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '要', '黑色', '的', '包', '还是', '白色', '的', '包', '？'],
            'Do you want the black bag or the white bag?',
            'Kamu mau tas hitam atau tas putih?',
          ),
          options: [
            say(['我', '要', '白色', '的', '。'], 'I want the white one.', 'Saya mau yang putih.'),
            say(['我', '要', '包', '吗', '？'], 'Do I want a bag?', 'Apakah saya mau tas?'),
            say(['是', '，', '我', '要', '。'], 'Yes, I want it.', 'Ya, saya mau.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '包', options: ['bāo', 'báo', 'bào'] },
        {
          kind: K.Speak,
          sentence: say(
            ['你', '要', '红色', '的', '还是', '绿色', '的', '？'],
            'Do you want the red one or the green one?',
            'Kamu mau yang merah atau yang hijau?',
          ),
        },
        { kind: K.Write, word: '还是', char: '还' },
        { kind: K.Match, words: ['还是', '包', '条', '颜色', '商场'] },
      ],
    },
    {
      id: 'hsk2-u6-l4',
      title: { en: 'A present for my brother', id: 'Hadiah untuk adikku' },
      teaches: ['万', '送'],
      exercises: [
        { kind: K.NewWord, word: '万', example: say(['一', '万'], '10,000', '10.000') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 80、147〕万 and "… 多"', id: '〔二级 80、147〕万 dan "… 多"' },
            pattern: '二十万 = 200,000 · 二十多万 = 200,000-plus',
            rule: {
              en: 'Chinese counts big numbers in ten-thousands: 万. 二十万 is 200,000, so Rp200.000 is 二十万. Put 多 after a round number to mean "more than": 二十多万.',
              id: 'Bahasa Mandarin menghitung angka besar per sepuluh ribu: 万. 二十万 adalah 200.000, jadi Rp200.000 adalah 二十万. Letakkan 多 setelah angka bulat untuk berarti "lebih dari": 二十多万.',
            },
            examples: [
              say(['两', '万', '三', '千'], '23,000', '23.000'),
              say(['二', '十', '万'], '200,000', '200.000'),
              say(['二', '十', '多', '万'], 'more than 200,000', 'lebih dari 200.000'),
            ],
          },
        },
        { kind: K.Build, sentence: say(['三', '十', '五', '万'], '350,000', '350.000'), distractors: ['千', '百'] },
        {
          kind: K.NewWord,
          word: '送',
          example: say(
            ['我', '想', '送', '弟弟', '一', '条', '裤子', '。'],
            'I want to give my younger brother a pair of trousers.',
            'Saya ingin memberi adik sebuah celana panjang.',
          ),
        },
        { kind: K.ChooseMeaning, word: '送', options: ['送', '买', '卖'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 132〕A 比 B + adjective + how much', id: '〔二级 132〕A 比 B + kata sifat + selisihnya' },
            pattern: 'A + 比 + B + adjective + amount',
            rule: {
              en: 'Add the difference after the adjective: 贵五万 (50,000 more expensive), 便宜一点儿 (a little cheaper). As always with 比, no 很.',
              id: 'Tambahkan selisihnya setelah kata sifat: 贵五万 (lebih mahal 50.000), 便宜一点儿 (sedikit lebih murah). Seperti biasa dengan 比, tanpa 很.',
            },
            examples: [
              say(
                ['这', '条', '比', '那', '条', '贵', '五', '万', '。'],
                'This pair costs 50,000 more than that one.',
                'Yang ini lebih mahal 50.000 daripada yang itu.',
              ),
              say(
                ['白色', '的', '比', '黑色', '的', '便宜', '一点儿', '。'],
                'The white one is a little cheaper than the black one.',
                'Yang putih sedikit lebih murah daripada yang hitam.',
              ),
            ],
          },
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这', '条', '裤子', '多少', '钱', '？'], 'How much are these trousers?', 'Celana ini berapa harganya?'),
          options: [
            say(['二', '十', '多', '万', '。'], 'Just over 200,000.', 'Dua ratus ribuan lebih.'),
            say(['我', '送', '弟弟', '。'], 'I give it to my younger brother.', 'Saya beri ke adik.'),
            say(['裤子', '是', '黑色', '的', '。'], 'The trousers are black.', 'Celananya hitam.'),
          ],
          answer: 0,
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 146、148〕Rough numbers: 几 and "… 多"', id: '〔二级 146、148〕Angka kira-kira: 几 dan "… 多"' },
            pattern: '几十万 · 一年多',
            rule: {
              en: '几 in a statement means "a few", so 几十万 is "a few hundred thousand". After a measure word, 多 means "and a bit": 一年多 is "a year and a bit".',
              id: '几 dalam kalimat berita berarti "beberapa", jadi 几十万 adalah "beberapa ratus ribu". Setelah kata penggolong, 多 berarti "lebih sedikit": 一年多 adalah "setahun lebih".',
            },
            examples: [
              say(
                ['这', '个', '包', '几', '十', '万', '。'],
                'This bag costs a few hundred thousand.',
                'Tas ini harganya beberapa ratus ribu.',
              ),
              say(
                ['我', '学', '中文', '一', '年', '多', '了', '。'],
                'I have been learning Chinese for a year and a bit.',
                'Saya sudah belajar bahasa Mandarin setahun lebih.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '万', options: ['万', '块', '百'] },
        {
          kind: K.Build,
          sentence: say(
            ['绿色', '的', '比', '红色', '的', '贵', '三', '万', '。'],
            'The green one costs 30,000 more than the red one.',
            'Yang hijau lebih mahal 30.000 daripada yang merah.',
          ),
          distractors: ['最', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '送', '弟弟', '什么', '？'],
            'What are you giving your younger brother?',
            'Kamu memberi adikmu apa?',
          ),
          options: [
            say(
              ['我', '送', '他', '一', '条', '绿色', '的', '裤子', '。'],
              'I’m giving him a pair of green trousers.',
              'Saya memberinya sebuah celana hijau.',
            ),
            say(['我', '弟弟', '很', '好', '。'], 'My younger brother is fine.', 'Adik saya baik.'),
            say(['他', '在', '商场', '。'], 'He is at the mall.', 'Dia di mal.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '送', options: ['sōng', 'sóng', 'sòng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '想', '送', '弟弟', '一', '条', '裤子', '。'],
            'I want to give my younger brother a pair of trousers.',
            'Saya ingin memberi adik sebuah celana panjang.',
          ),
        },
        { kind: K.Write, word: '不错', char: '不' },
        { kind: K.Match, words: ['万', '送', '包', '还是', '最'] },
      ],
    },
    {
      id: 'hsk2-u6-review',
      title: { en: 'Colours & shopping review', id: 'Ulasan warna & belanja' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '颜色', options: ['颜色', '商场', '红色'] },
        { kind: K.ChooseHanzi, word: '白色', options: ['白色', '黑色', '绿色'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 110〕Describing with adjective phrases', id: '〔二级 110〕Menjelaskan dengan frasa kata sifat' },
            pattern: '很 / 非常 / 太 … 了 + adjective · adjective + 一点儿',
            rule: {
              en: 'An adjective rarely stands alone: add a degree word before it (非常不错, 太贵了) or 一点儿 after it (便宜一点儿) to describe things in a shop.',
              id: 'Kata sifat jarang berdiri sendiri: tambahkan kata derajat di depannya (非常不错, 太贵了) atau 一点儿 di belakangnya (便宜一点儿) untuk menjelaskan barang di toko.',
            },
            examples: [
              say(['这', '条', '裤子', '非常', '不错', '。'], 'These trousers are really nice.', 'Celana ini sangat bagus.'),
              say(
                ['有', '便宜', '一点儿', '的', '吗', '？'],
                'Is there a slightly cheaper one?',
                'Ada yang sedikit lebih murah?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '条', '裤子', '非常', '不错', '。'],
            'These trousers are really nice.',
            'Celana ini sangat bagus.',
          ),
          distractors: ['最', '地'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '喜欢', '红色', '的', '还是', '黑色', '的', '？'],
            'Do you like the red one or the black one?',
            'Kamu suka yang merah atau yang hitam?',
          ),
          options: [
            say(['我', '喜欢', '黑色', '的', '。'], 'I like the black one.', 'Saya suka yang hitam.'),
            say(['是', '，', '我', '喜欢', '。'], 'Yes, I like it.', 'Ya, saya suka.'),
            say(['红色', '是', '颜色', '。'], 'Red is a colour.', 'Merah itu warna.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '个', '包', '比', '那', '个', '包', '贵', '两', '万', '。'],
            'This bag costs 20,000 more than that bag.',
            'Tas ini lebih mahal 20.000 daripada tas itu.',
          ),
          distractors: ['最', '很'],
        },
        { kind: K.Tone, word: '绿色', options: ['lǘsè', 'lǚsè', 'lǜsè'] },
        { kind: K.ChooseMeaning, word: '万', options: ['万', '千', '百'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '最', '喜欢', '什么', '颜色', '？'], 'What colour do you like best?', 'Kamu paling suka warna apa?'),
          options: [
            say(['我', '最', '喜欢', '绿色', '。'], 'I like green best.', 'Saya paling suka hijau.'),
            say(['我', '有', '颜色', '。'], 'I have colour.', 'Saya punya warna.'),
            say(['绿色', '的', '裤子', '。'], 'Green trousers.', 'Celana hijau.'),
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: say(
            ['白色', '的', '比', '黑色', '的', '便宜', '一点儿', '。'],
            'The white one is a little cheaper than the black one.',
            'Yang putih sedikit lebih murah daripada yang hitam.',
          ),
        },
        { kind: K.Write, word: '还是', char: '是' },
        { kind: K.Match, words: ['商场', '裤子', '条', '不错', '送'] },
      ],
    },
  ],
};
