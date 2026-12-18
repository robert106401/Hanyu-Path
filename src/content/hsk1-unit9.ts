import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT9 teaches talking about the weather and clothes with level-1
 * grammar only: subjectless weather sentences, degree adverbs, exclamations
 * with 真 and the measure word 件. Story: Rina and Li Ming compare the
 * weather in Jakarta and Beijing, then Rina buys a pretty new top. All text
 * is original.
 */
export const HSK1_UNIT9: Unit = {
  id: 'hsk1-u9',
  level: 1,
  title: { en: 'Weather & clothes', id: 'Cuaca & pakaian' },
  scene: {
    en: 'Talk about the weather in Jakarta and Beijing and buy something new to wear',
    id: 'Membicarakan cuaca di Jakarta dan Beijing, lalu membeli baju baru',
  },
  goal: {
    en: 'I can talk about the weather and buy something new to wear.',
    id: 'Saya bisa membicarakan cuaca dan membeli pakaian baru.',
  },
  emblem: '天气',
  lessons: [
    {
      id: 'hsk1-u9-l1',
      title: { en: 'Hot or cold?', id: 'Panas atau dingin?' },
      teaches: ['天气', '热', '冷', '雨', '下雨'],
      exercises: [
        {
          kind: K.NewWord,
          word: '天气',
          example: say(['今天', '天气', '很', '好', '。'], 'The weather is nice today.', 'Cuaca hari ini bagus.'),
        },
        { kind: K.NewWord, word: '热', example: say(['雅加达', '很', '热', '。'], 'Jakarta is hot.', 'Jakarta panas.') },
        {
          kind: K.NewWord,
          word: '冷',
          example: say(
            ['十', '二', '月', '，', '中国', '很', '冷', '。'],
            'In December it is cold in China.',
            'Pada bulan Desember, Tiongkok dingin.',
          ),
        },
        { kind: K.Listen, word: '冷', options: ['冷', '热', '几'] },
        { kind: K.NewWord, word: '雨', example: say(['雨', '很', '大', '。'], 'The rain is heavy.', 'Hujannya deras.') },
        {
          kind: K.NewWord,
          word: '下雨',
          example: say(['雅加达', '今天', '下雨', '。'], 'It is raining in Jakarta today.', 'Hari ini di Jakarta hujan.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 45〕 Sentences with no subject', id: '〔一级 45〕 Kalimat tanpa subjek' },
            pattern: '(time) + 下雨 · 谢谢！',
            rule: {
              en: 'Some Chinese sentences have no subject at all. Weather is the classic case: nobody does the raining, so you just say 下雨, with a time word in front if you like. Never add a word for "it". Set phrases such as 谢谢！ and 对不起！ work the same way.',
              id: 'Beberapa kalimat bahasa Mandarin tidak punya subjek. Cuaca adalah contoh utamanya: tidak ada yang "melakukan" hujan, jadi cukup katakan 下雨, boleh dengan kata waktu di depannya. Jangan tambahkan kata untuk "itu". Ungkapan seperti 谢谢！ dan 对不起！ juga begitu.',
            },
            examples: [
              say(['下雨', '。'], 'It is raining.', 'Hujan.'),
              say(['明天', '下雨', '吗', '？'], 'Will it rain tomorrow?', 'Apakah besok hujan?'),
              say(['谢谢', '！'], 'Thank you!', 'Terima kasih!'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['今天', '天气', '很', '热', '。'], 'The weather is hot today.', 'Cuaca hari ini panas.'),
          distractors: ['是', '吗'],
        },
        { kind: K.ChooseMeaning, word: '天气', options: ['天气', '名字', '朋友'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['今天', '下雨', '吗', '？'], 'Is it raining today?', 'Apakah hari ini hujan?'),
          options: [
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(
              ['今天', '不', '下雨', '，', '天气', '很', '好', '。'],
              'It is not raining today. The weather is nice.',
              'Hari ini tidak hujan. Cuacanya bagus.',
            ),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['明天', '下雨', '吗', '？'], 'Will it rain tomorrow?', 'Apakah besok hujan?'),
          distractors: ['呢', '什么'],
        },
        { kind: K.Tone, word: '冷', options: ['lēng', 'léng', 'lěng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['今天', '很', '热', '，', '明天', '下雨', '。'],
            'It is hot today, and tomorrow it will rain.',
            'Hari ini panas, besok hujan.',
          ),
        },
        { kind: K.Write, word: '雨', char: '雨' },
        { kind: K.Match, words: ['天气', '热', '冷', '下雨', '茶'] },
      ],
    },
    {
      id: 'hsk1-u9-l2',
      title: { en: 'Jakarta and Beijing', id: 'Jakarta dan Beijing' },
      teaches: ['北京', '雪', '去年', '明年', '天', '白天'],
      exercises: [
        {
          kind: K.NewWord,
          word: '北京',
          example: say(['李明', '是', '北京', '人', '。'], 'Li Ming is from Beijing.', 'Li Ming orang Beijing.'),
        },
        {
          kind: K.NewWord,
          word: '雪',
          example: say(['北京', '的', '雪', '很', '大', '。'], 'Beijing gets heavy snow.', 'Salju di Beijing lebat.'),
        },
        {
          kind: K.NewWord,
          word: '去年',
          example: say(
            ['去年', '十', '二', '月', '，', '北京', '很', '冷', '。'],
            'Last December it was cold in Beijing.',
            'Desember tahun lalu, Beijing dingin.',
          ),
        },
        { kind: K.Listen, word: '雪', options: ['雪', '谢谢', '水'] },
        {
          kind: K.NewWord,
          word: '明年',
          example: say(
            ['明年', '丽娜', '想', '去', '北京', '。'],
            'Rina wants to go to Beijing next year.',
            'Tahun depan Rina ingin pergi ke Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '天',
          example: say(['一', '个', '星期', '有', '七', '天', '。'], 'A week has seven days.', 'Satu minggu ada tujuh hari.'),
        },
        {
          kind: K.NewWord,
          word: '白天',
          example: say(['雅加达', '白天', '很', '热', '。'], 'Jakarta is hot in the daytime.', 'Jakarta panas pada siang hari.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['明年', '丽娜', '想', '去', '北京', '。'],
            'Rina wants to go to Beijing next year.',
            'Tahun depan Rina ingin pergi ke Beijing.',
          ),
          distractors: ['去年', '哪儿'],
        },
        { kind: K.ChooseMeaning, word: '白天', options: ['白天', '今天', '明天'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['十', '二', '月', '，', '雅加达', '冷', '吗', '？'],
            'Is Jakarta cold in December?',
            'Apakah Jakarta dingin pada bulan Desember?',
          ),
          options: [
            say(
              ['不', '冷', '，', '雅加达', '十', '二', '月', '很', '热', '。'],
              'Not cold. Jakarta is hot in December.',
              'Tidak dingin. Jakarta panas pada bulan Desember.',
            ),
            say(['我', '想', '去', '北京', '。'], 'I want to go to Beijing.', 'Saya ingin pergi ke Beijing.'),
            say(['十', '二', '月', '二', '十', '号', '。'], 'December 20th.', 'Tanggal 20 Desember.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '明年', '想', '去', '哪儿', '？'],
            'Where do you want to go next year?',
            'Tahun depan kamu ingin pergi ke mana?',
          ),
          options: [
            say(['北京', '很', '冷', '。'], 'Beijing is cold.', 'Beijing dingin.'),
            say(
              ['我', '明年', '想', '去', '北京', '。'],
              'Next year I want to go to Beijing.',
              'Tahun depan saya ingin pergi ke Beijing.',
            ),
            say(['我', '今年', '十', '九', '岁', '。'], 'I am 19 this year.', 'Tahun ini saya 19 tahun.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['去年', '十', '二', '月', '，', '北京', '很', '冷', '。'],
            'Last December it was cold in Beijing.',
            'Desember tahun lalu, Beijing dingin.',
          ),
          distractors: ['明年', '是'],
        },
        { kind: K.Tone, word: '雪', options: ['xuē', 'xué', 'xuě'] },
        {
          kind: K.Speak,
          sentence: say(['北京', '的', '雪', '很', '大', '。'], 'Beijing gets heavy snow.', 'Salju di Beijing lebat.'),
        },
        { kind: K.Write, word: '天', char: '天' },
        { kind: K.Match, words: ['雪', '天', '白天', '去年', '明年'] },
      ],
    },
    {
      id: 'hsk1-u9-l3',
      title: { en: 'So cold!', id: 'Dingin sekali!' },
      teaches: ['怎么样', '非常', '有点儿', '真'],
      exercises: [
        {
          kind: K.NewWord,
          word: '怎么样',
          example: say(['今天', '天气', '怎么样', '？'], 'How is the weather today?', 'Bagaimana cuaca hari ini?'),
        },
        {
          kind: K.NewWord,
          word: '非常',
          example: say(
            ['雅加达', '白天', '非常', '热', '。'],
            'Jakarta is extremely hot in the daytime.',
            'Jakarta sangat panas pada siang hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '有点儿',
          example: say(['今天', '有点儿', '冷', '。'], 'It is a bit cold today.', 'Hari ini agak dingin.'),
        },
        {
          kind: K.NewWord,
          word: '真',
          example: say(['北京', '真', '冷', '！'], 'Beijing is so cold!', 'Beijing dingin sekali!'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 15〕 很, 非常, 真, 有点儿', id: '〔一级 15〕 很, 非常, 真, 有点儿' },
            pattern: '很 / 非常 / 真 / 有点儿 + adjective',
            rule: {
              en: 'These words go straight before the adjective. 非常 is stronger than 很. 有点儿 means "a bit" and is used for things you do not like: 有点儿冷 is fine, but do not say 有点儿好. 真 is for exclamations (next card).',
              id: 'Kata-kata ini diletakkan langsung sebelum kata sifat. 非常 lebih kuat daripada 很. 有点儿 berarti "agak" dan dipakai untuk hal yang kurang disukai: 有点儿冷 benar, tetapi jangan katakan 有点儿好. 真 dipakai untuk seruan (kartu berikutnya).',
            },
            examples: [
              say(['今天', '有点儿', '热', '。'], 'It is a bit hot today.', 'Hari ini agak panas.'),
              say(
                ['去年', '十', '二', '月', '，', '北京', '非常', '冷', '。'],
                'Last December it was extremely cold in Beijing.',
                'Desember tahun lalu, Beijing sangat dingin.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 51〕 Exclamations with 真', id: '〔一级 51〕 Seruan dengan 真' },
            pattern: '真 + adjective！',
            rule: {
              en: 'To exclaim "so …!", put 真 before the adjective and end with ！. Use it when you feel something strongly right now, not for neutral facts: 今天真热！',
              id: 'Untuk berseru "… sekali!", letakkan 真 sebelum kata sifat dan akhiri dengan ！. Pakai saat kamu merasakannya sekarang, bukan untuk fakta biasa: 今天真热！',
            },
            examples: [
              say(['今天', '真', '热', '！'], 'It is so hot today!', 'Hari ini panas sekali!'),
              say(['天气', '真', '好', '！'], 'What lovely weather!', 'Cuacanya bagus sekali!'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['今天', '有点儿', '冷', '。'], 'It is a bit cold today.', 'Hari ini agak dingin.'),
          distractors: ['是', '吗'],
        },
        { kind: K.ChooseMeaning, word: '有点儿', options: ['有点儿', '非常', '真'] },
        { kind: K.Listen, word: '真', options: ['真', '冷', '是'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['北京', '的', '天气', '怎么样', '？'],
            'What is the weather like in Beijing?',
            'Bagaimana cuaca di Beijing?',
          ),
          options: [
            say(['我', '想', '喝', '茶', '。'], 'I would like some tea.', 'Saya ingin minum teh.'),
            say(['北京', '在', '中国', '。'], 'Beijing is in China.', 'Beijing ada di Tiongkok.'),
            say(
              ['非常', '冷', '，', '雪', '很', '大', '。'],
              'Extremely cold, with heavy snow.',
              'Sangat dingin, saljunya lebat.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['今天', '天气', '怎么样', '？'], 'How is the weather today?', 'Bagaimana cuaca hari ini?'),
          options: [
            say(['有点儿', '热', '。'], 'A bit hot.', 'Agak panas.'),
            say(['我', '很', '好', '，', '谢谢', '。'], 'I am fine, thanks.', 'Saya baik, terima kasih.'),
            say(['今天', '星期', '三', '。'], 'Today is Wednesday.', 'Hari ini hari Rabu.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['天气', '真', '好', '！'], 'What lovely weather!', 'Cuacanya bagus sekali!'),
          distractors: ['有点儿', '吗'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['雅加达', '白天', '非常', '热', '。'],
            'Jakarta is extremely hot in the daytime.',
            'Jakarta sangat panas pada siang hari.',
          ),
          distractors: ['是', '吗'],
        },
        { kind: K.Tone, word: '真', options: ['zhēn', 'zhén', 'zhěn'] },
        {
          kind: K.Speak,
          sentence: say(['今天', '天气', '怎么样', '？'], 'How is the weather today?', 'Bagaimana cuaca hari ini?'),
        },
        { kind: K.Write, word: '真', char: '真' },
        { kind: K.Match, words: ['非常', '真', '有点儿', '怎么样', '天气'] },
      ],
    },
    {
      id: 'hsk1-u9-l4',
      title: { en: 'A pretty new top', id: 'Baju baru yang cantik' },
      teaches: ['衣服', '件', '新', '穿', '好看', '漂亮'],
      exercises: [
        {
          kind: K.NewWord,
          word: '衣服',
          example: say(['丽娜', '想', '买', '衣服', '。'], 'Rina wants to buy some clothes.', 'Rina ingin membeli baju.'),
        },
        { kind: K.NewWord, word: '件', example: say(['一', '件', '衣服'], 'a piece of clothing', 'sepotong baju') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 12〕 The measure word 件', id: '〔一级 12〕 Kata bantu bilangan 件' },
            pattern: 'number / 这 / 那 / 几 + 件 + 衣服',
            rule: {
              en: 'Tops and coats are counted with 件, not 个. Put 件 after a number or after 这 and 那; ask how many with 几件. Remember 两 for two: 两件衣服.',
              id: 'Baju atasan dan mantel dihitung dengan 件, bukan 个. Letakkan 件 setelah angka atau setelah 这 dan 那; tanyakan jumlahnya dengan 几件. Ingat 两 untuk dua: 两件衣服.',
            },
            examples: [
              say(['我', '要', '一', '件', '衣服', '。'], "I'd like one top.", 'Saya mau satu baju.'),
              say(['这', '件', '衣服', '多少', '钱', '？'], 'How much is this top?', 'Baju ini berapa harganya?'),
              say(['你', '有', '几', '件', '新', '衣服', '？'], 'How many new tops do you have?', 'Kamu punya berapa baju baru?'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '新',
          example: say(['这', '是', '丽娜', '的', '新', '衣服', '。'], "These are Rina's new clothes.", 'Ini baju baru Rina.'),
        },
        { kind: K.Listen, word: '新', options: ['新', '钱', '想'] },
        {
          kind: K.NewWord,
          word: '穿',
          example: say(
            ['北京', '很', '冷', '，', '李明', '穿', '两', '件', '衣服', '。'],
            'Beijing is cold, so Li Ming wears two layers.',
            'Beijing dingin, Li Ming memakai dua lapis baju.',
          ),
        },
        {
          kind: K.NewWord,
          word: '好看',
          example: say(['你', '的', '衣服', '很', '好看', '。'], 'Your clothes look nice.', 'Bajumu bagus.'),
        },
        {
          kind: K.NewWord,
          word: '漂亮',
          example: say(['这', '件', '衣服', '真', '漂亮', '！'], 'This top is so pretty!', 'Baju ini cantik sekali!'),
        },
        {
          kind: K.Build,
          sentence: say(['这', '件', '衣服', '多少', '钱', '？'], 'How much is this top?', 'Baju ini berapa harganya?'),
          distractors: ['个', '几'],
        },
        { kind: K.ChooseHanzi, word: '穿', options: ['穿', '买', '吃'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这', '件', '衣服', '怎么样', '？'], 'What do you think of this top?', 'Bagaimana baju ini?'),
          options: [
            say(['非常', '漂亮', '！'], 'Really pretty!', 'Cantik sekali!'),
            say(['我', '有点儿', '冷', '。'], 'I am a bit cold.', 'Saya agak kedinginan.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '想', '买', '几', '件', '衣服', '？'],
            'How many tops do you want to buy?',
            'Kamu ingin membeli berapa baju?',
          ),
          options: [
            say(['我', '想', '买', '两', '杯', '。'], 'I want to buy two cups.', 'Saya ingin membeli dua gelas.'),
            say(['我', '想', '买', '两', '件', '。'], 'I want to buy two.', 'Saya ingin membeli dua.'),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '的', '新', '衣服', '很', '好看', '。'],
            "Rina's new clothes look nice.",
            'Baju baru Rina bagus.',
          ),
          distractors: ['个', '是'],
        },
        { kind: K.Tone, word: '件', options: ['jiān', 'jián', 'jiàn'] },
        {
          kind: K.Speak,
          sentence: say(['这', '件', '衣服', '真', '漂亮', '！'], 'This top is so pretty!', 'Baju ini cantik sekali!'),
        },
        { kind: K.Write, word: '衣服', char: '衣' },
        { kind: K.Match, words: ['衣服', '件', '穿', '新', '漂亮'] },
      ],
    },
    {
      id: 'hsk1-u9-review',
      title: { en: 'Weather review', id: 'Ulasan cuaca' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '热', options: ['热', '茶', '二'] },
        {
          kind: K.Build,
          sentence: say(
            ['去年', '十', '二', '月', '，', '北京', '非常', '冷', '。'],
            'Last December it was extremely cold in Beijing.',
            'Desember tahun lalu, Beijing sangat dingin.',
          ),
          distractors: ['明年', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['今天', '冷', '吗', '？'], 'Is it cold today?', 'Apakah hari ini dingin?'),
          options: [
            say(['今天', '星期', '五', '。'], 'Today is Friday.', 'Hari ini hari Jumat.'),
            say(['不', '冷', '，', '有点儿', '热', '。'], 'Not cold. A bit hot.', 'Tidak dingin. Agak panas.'),
            say(['我', '要', '一', '杯', '水', '。'], "I'll have a glass of water.", 'Saya pesan segelas air.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseHanzi, word: '衣服', options: ['衣服', '天气', '白天'] },
        {
          kind: K.Build,
          sentence: say(
            ['北京', '很', '冷', '，', '李明', '穿', '两', '件', '衣服', '。'],
            'Beijing is cold, so Li Ming wears two layers.',
            'Beijing dingin, Li Ming memakai dua lapis baju.',
          ),
          distractors: ['二', '个'],
        },
        { kind: K.Tone, word: '热', options: ['rē', 'ré', 'rè'] },
        { kind: K.ChooseMeaning, word: '穿', options: ['穿', '买', '住'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '今天', '穿', '什么', '衣服', '？'],
            'What are you wearing today?',
            'Hari ini kamu memakai baju apa?',
          ),
          options: [
            say(['我', '穿', '新', '衣服', '。'], 'I am wearing new clothes.', 'Saya memakai baju baru.'),
            say(['今天', '下雨', '。'], 'It is raining today.', 'Hari ini hujan.'),
            say(['我', '很', '高兴', '。'], 'I am happy.', 'Saya senang.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['明天', '下雨', '，', '天气', '有点儿', '冷', '。'],
            'Tomorrow it will rain and be a bit cold.',
            'Besok hujan, cuacanya agak dingin.',
          ),
          distractors: ['是', '吗'],
        },
        { kind: K.Listen, word: '怎么样', options: ['怎么样', '多少', '什么'] },
        { kind: K.ChooseMeaning, word: '雪', options: ['雪', '雨', '天'] },
        {
          kind: K.Speak,
          sentence: say(
            ['十', '二', '月', '，', '雅加达', '很', '热', '，', '北京', '很', '冷', '。'],
            'In December, Jakarta is hot and Beijing is cold.',
            'Pada bulan Desember, Jakarta panas dan Beijing dingin.',
          ),
        },
        { kind: K.Write, word: '冷', char: '冷' },
        { kind: K.Match, words: ['天气', '雪', '穿', '漂亮', '非常'] },
      ],
    },
  ],
};
