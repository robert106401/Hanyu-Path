import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT9 teaches talking about the weather, clothes, and comparing with
 * 比, 最 and 一样. Story: it rains in Jakarta, Rina and Li Ming compare the
 * weather in China and Indonesia and talk about Rina's new clothes. All text
 * is original.
 */
export const HSK1_UNIT9: Unit = {
  id: 'hsk1-u9',
  level: 1,
  title: { en: 'Weather & clothes', id: 'Cuaca & pakaian' },
  scene: {
    en: 'Talk about the weather, say what you wear, and compare two things',
    id: 'Membicarakan cuaca, pakaian yang dipakai, dan membandingkan dua hal',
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
            title: { en: 'Talking about the weather', id: 'Membicarakan cuaca' },
            pattern: '(天气) + 很 + adjective · 下雨',
            rule: {
              en: 'Describe the weather with 很 + an adjective, never with 是: say 天气很热, not 天气是热. 下雨 means "rain falls", so "it rains" is just 下雨, and you ask 下雨吗？',
              id: 'Gambarkan cuaca dengan 很 + kata sifat, bukan dengan 是: katakan 天气很热, bukan 天气是热. 下雨 berarti "hujan turun", jadi "hujan" cukup 下雨, dan tanyakan 下雨吗？',
            },
            examples: [
              say(['今天', '天气', '很', '热', '。'], 'The weather is hot today.', 'Cuaca hari ini panas.'),
              say(['明天', '下雨', '吗', '？'], 'Will it rain tomorrow?', 'Apakah besok hujan?'),
              say(['雅加达', '不', '冷', '。'], 'Jakarta is not cold.', 'Jakarta tidak dingin.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['今天', '天气', '很', '热', '。'], 'The weather is hot today.', 'Cuaca hari ini panas.'),
          distractors: ['是', '吗'],
        },
        { kind: K.ChooseMeaning, word: '天气', options: ['天气', '生日', '朋友'] },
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
      title: { en: 'Hotter than yesterday', id: 'Lebih panas daripada kemarin' },
      teaches: ['风', '天', '白天', '比'],
      exercises: [
        {
          kind: K.NewWord,
          word: '风',
          example: say(['今天', '风', '很', '大', '。'], 'It is very windy today.', 'Hari ini anginnya kencang.'),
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
        { kind: K.Listen, word: '风', options: ['风', '分', '冷'] },
        {
          kind: K.NewWord,
          word: '比',
          example: say(
            ['今天', '比', '昨天', '热', '。'],
            'Today is hotter than yesterday.',
            'Hari ini lebih panas daripada kemarin.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Comparing with 比', id: 'Membandingkan dengan 比' },
            pattern: 'A + 比 + B + adjective',
            rule: {
              en: 'To say A is more … than B, put 比 B between A and the adjective. The adjective never changes, and you must not add 很: say 今天比昨天热, not 今天比昨天很热.',
              id: 'Untuk mengatakan A lebih … daripada B, letakkan 比 B di antara A dan kata sifat. Kata sifatnya tidak berubah, dan jangan tambahkan 很: katakan 今天比昨天热, bukan 今天比昨天很热.',
            },
            examples: [
              say(
                ['今天', '比', '昨天', '冷', '。'],
                'Today is colder than yesterday.',
                'Hari ini lebih dingin daripada kemarin.',
              ),
              say(
                ['姐姐', '比', '丽娜', '大', '。'],
                'Her older sister is older than Rina.',
                'Kakaknya lebih tua daripada Rina.',
              ),
              say(
                ['十', '二', '月', '，', '中国', '比', '印度尼西亚', '冷', '。'],
                'In December, China is colder than Indonesia.',
                'Pada bulan Desember, Tiongkok lebih dingin daripada Indonesia.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['今天', '比', '昨天', '热', '。'],
            'Today is hotter than yesterday.',
            'Hari ini lebih panas daripada kemarin.',
          ),
          distractors: ['很', '是'],
        },
        { kind: K.ChooseMeaning, word: '白天', options: ['白天', '今天', '明天'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['今天', '比', '昨天', '冷', '吗', '？'],
            'Is today colder than yesterday?',
            'Apakah hari ini lebih dingin daripada kemarin?',
          ),
          options: [
            say(['今天', '星期', '三', '。'], 'Today is Wednesday.', 'Hari ini hari Rabu.'),
            say(['我', '喜欢', '吃', '水果', '。'], 'I like eating fruit.', 'Saya suka makan buah.'),
            say(
              ['不', '，', '今天', '比', '昨天', '热', '。'],
              'No, today is hotter than yesterday.',
              'Tidak, hari ini lebih panas daripada kemarin.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['十', '二', '月', '，', '中国', '比', '印度尼西亚', '冷', '。'],
            'In December, China is colder than Indonesia.',
            'Pada bulan Desember, Tiongkok lebih dingin daripada Indonesia.',
          ),
          distractors: ['很', '和'],
        },
        { kind: K.Tone, word: '比', options: ['bī', 'bí', 'bǐ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['今天', '的', '风', '比', '昨天', '大', '。'],
            'The wind is stronger today than yesterday.',
            'Angin hari ini lebih kencang daripada kemarin.',
          ),
        },
        { kind: K.Write, word: '天', char: '天' },
        { kind: K.Match, words: ['风', '天', '白天', '比', '热'] },
      ],
    },
    {
      id: 'hsk1-u9-l3',
      title: { en: 'New clothes', id: 'Baju baru' },
      teaches: ['衣服', '白', '新', '穿', '好看', '最'],
      exercises: [
        {
          kind: K.NewWord,
          word: '衣服',
          example: say(['丽娜', '想', '买', '衣服', '。'], 'Rina wants to buy some clothes.', 'Rina ingin membeli baju.'),
        },
        { kind: K.NewWord, word: '白', example: say(['白', '衣服'], 'white clothes', 'baju putih') },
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
            ['今天', '很', '热', '，', '丽娜', '穿', '白', '衣服', '。'],
            'It is hot today, so Rina wears white clothes.',
            'Hari ini panas, Rina memakai baju putih.',
          ),
        },
        {
          kind: K.NewWord,
          word: '好看',
          example: say(['你', '的', '衣服', '很', '好看', '。'], 'Your clothes look nice.', 'Bajumu bagus.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '的', '新', '衣服', '很', '好看', '。'],
            "Rina's new clothes look nice.",
            'Baju baru Rina bagus.',
          ),
          distractors: ['是', '白'],
        },
        { kind: K.ChooseHanzi, word: '穿', options: ['穿', '买', '吃'] },
        {
          kind: K.NewWord,
          word: '最',
          example: say(
            ['老师', '最', '喜欢', '喝', '茶', '。'],
            'The teacher likes drinking tea most of all.',
            'Guru paling suka minum teh.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '最: the most', id: '最: paling' },
            pattern: '最 + adjective · 最 + 喜欢',
            rule: {
              en: 'Put 最 straight before an adjective or 喜欢 to say "the most" or "-est". Like 很, it comes after the person or thing you talk about. No 比 is needed.',
              id: 'Letakkan 最 langsung sebelum kata sifat atau 喜欢 untuk mengatakan "paling". Seperti 很, letaknya setelah orang atau benda yang dibicarakan. Tidak perlu 比.',
            },
            examples: [
              say(
                ['在', '丽娜', '家', '，', '弟弟', '最', '小', '。'],
                "In Rina's family, her younger brother is the youngest.",
                'Di keluarga Rina, adiknya yang paling kecil.',
              ),
              say(['丽娜', '最', '喜欢', '白', '衣服', '。'], 'Rina likes white clothes best.', 'Rina paling suka baju putih.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '最', '喜欢', '白', '衣服', '。'], 'I like white clothes best.', 'Saya paling suka baju putih.'),
          distractors: ['很', '比'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '喜欢', '什么', '衣服', '？'], 'What clothes do you like?', 'Kamu suka baju apa?'),
          options: [
            say(['我', '最', '喜欢', '白', '衣服', '。'], 'I like white clothes best.', 'Saya paling suka baju putih.'),
            say(['今天', '很', '冷', '。'], 'It is cold today.', 'Hari ini dingin.'),
            say(['我', '在', '学校', '。'], 'I am at school.', 'Saya di sekolah.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '穿', options: ['chuān', 'chuán', 'chuǎn'] },
        {
          kind: K.Speak,
          sentence: say(['你', '的', '新', '衣服', '很', '好看', '。'], 'Your new clothes look nice.', 'Baju barumu bagus.'),
        },
        { kind: K.Write, word: '白', char: '白' },
        { kind: K.Match, words: ['衣服', '穿', '新', '白', '好看'] },
      ],
    },
    {
      id: 'hsk1-u9-l4',
      title: { en: 'The same, and so nice!', id: 'Sama, dan bagus sekali!' },
      teaches: ['一样', '非常', '真', '真的'],
      exercises: [
        {
          kind: K.NewWord,
          word: '一样',
          example: say(
            ['今天', '和', '昨天', '一样', '热', '。'],
            'Today is as hot as yesterday.',
            'Hari ini sama panasnya dengan kemarin.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'A 和 B 一样: the same', id: 'A 和 B 一样: sama' },
            pattern: 'A + 和 + B + 一样 (+ adjective)',
            rule: {
              en: 'Join the two things with 和 and put 一样 after them. Add an adjective to say in what way they are the same: 一样热, 一样大. 不一样 means "different".',
              id: 'Gabungkan dua hal dengan 和 lalu letakkan 一样 setelahnya. Tambahkan kata sifat untuk menyebut samanya dalam hal apa: 一样热, 一样大. 不一样 berarti "berbeda".',
            },
            examples: [
              say(
                ['你', '的', '衣服', '和', '我', '的', '一样', '。'],
                'Your clothes are the same as mine.',
                'Bajumu sama dengan bajuku.',
              ),
              say(
                ['今天', '和', '昨天', '一样', '热', '。'],
                'Today is as hot as yesterday.',
                'Hari ini sama panasnya dengan kemarin.',
              ),
              say(
                ['中国', '菜', '和', '印度尼西亚', '菜', '不', '一样', '。'],
                'Chinese food is different from Indonesian food.',
                'Masakan Tiongkok berbeda dengan masakan Indonesia.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '的', '衣服', '和', '我', '的', '一样', '。'],
            'Your clothes are the same as mine.',
            'Bajumu sama dengan bajuku.',
          ),
          distractors: ['比', '最'],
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
          word: '真',
          example: say(['今天', '真', '冷', '！'], 'It is so cold today!', 'Hari ini dingin sekali!'),
        },
        { kind: K.NewWord, word: '真的', example: say(['真的', '吗', '？'], 'Really?', 'Beneran?') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '非常, 真 and 真的: stronger than 很', id: '非常, 真 dan 真的: lebih kuat dari 很' },
            pattern: '非常 + adj · 真 + adj！ · 真的 + verb/adj',
            rule: {
              en: '非常 means "extremely" and fits any statement. 真 + adjective is an exclamation, "so …!", so it usually ends with ！. 真的 means "really, truly"; 真的吗？ asks "Really?". None of them go inside a 比 sentence.',
              id: '非常 berarti "sangat sekali" dan cocok untuk kalimat apa saja. 真 + kata sifat adalah seruan, "… sekali!", jadi biasanya diakhiri ！. 真的 berarti "benar-benar"; 真的吗？ bertanya "Beneran?". Ketiganya tidak dipakai dalam kalimat 比.',
            },
            examples: [
              say(['你', '的', '新', '衣服', '真', '好看', '！'], 'Your new clothes look so nice!', 'Baju barumu bagus sekali!'),
              say(['今天', '非常', '热', '。'], 'It is extremely hot today.', 'Hari ini sangat panas.'),
              say(['雅加达', '真的', '很', '热', '。'], 'Jakarta really is hot.', 'Jakarta benar-benar panas.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '一样', options: ['一样', '比', '最'] },
        { kind: K.Listen, word: '真', options: ['真', '穿', '冷'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['十', '二', '月', '，', '雅加达', '冷', '吗', '？'],
            'Is Jakarta cold in December?',
            'Apakah Jakarta dingin pada bulan Desember?',
          ),
          options: [
            say(['我', '想', '买', '衣服', '。'], 'I want to buy clothes.', 'Saya ingin membeli baju.'),
            say(['不', '冷', '，', '非常', '热', '。'], 'Not cold. It is extremely hot.', 'Tidak dingin. Sangat panas.'),
            say(['十', '二', '月', '二', '十', '号', '。'], 'December 20th.', 'Tanggal 20 Desember.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这', '是', '我', '的', '新', '衣服', '。'], 'These are my new clothes.', 'Ini baju baruku.'),
          options: [
            say(['真', '好看', '！'], 'So nice!', 'Bagus sekali!'),
            say(['我', '很', '冷', '。'], 'I am cold.', 'Saya kedinginan.'),
            say(['我', '是', '医生', '。'], 'I am a doctor.', 'Saya dokter.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '的', '新', '衣服', '真', '好看', '！'],
            'Your new clothes look so nice!',
            'Baju barumu bagus sekali!',
          ),
          distractors: ['比', '很'],
        },
        {
          kind: K.Build,
          sentence: say(['雅加达', '真的', '很', '热', '。'], 'Jakarta really is hot.', 'Jakarta benar-benar panas.'),
          distractors: ['一样', '比'],
        },
        { kind: K.Tone, word: '真', options: ['zhēn', 'zhén', 'zhěn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['今天', '和', '昨天', '一样', '热', '。'],
            'Today is as hot as yesterday.',
            'Hari ini sama panasnya dengan kemarin.',
          ),
        },
        { kind: K.Write, word: '真', char: '真' },
        { kind: K.Match, words: ['一样', '非常', '真的', '比', '最'] },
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
            ['雅加达', '今天', '比', '昨天', '冷', '。'],
            'Jakarta is colder today than yesterday.',
            'Hari ini Jakarta lebih dingin daripada kemarin.',
          ),
          distractors: ['很', '和'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['今天', '冷', '吗', '？'], 'Is it cold today?', 'Apakah hari ini dingin?'),
          options: [
            say(['今天', '星期', '五', '。'], 'Today is Friday.', 'Hari ini hari Jumat.'),
            say(
              ['不', '冷', '，', '今天', '和', '昨天', '一样', '热', '。'],
              'Not cold. Today is as hot as yesterday.',
              'Tidak dingin. Hari ini sama panasnya dengan kemarin.',
            ),
            say(['我', '要', '一', '杯', '水', '。'], "I'll have a glass of water.", 'Saya pesan segelas air.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseHanzi, word: '衣服', options: ['衣服', '天气', '白天'] },
        {
          kind: K.Build,
          sentence: say(
            ['在', '丽娜', '家', '，', '弟弟', '最', '小', '。'],
            "In Rina's family, her younger brother is the youngest.",
            'Di keluarga Rina, adiknya yang paling kecil.',
          ),
          distractors: ['比', '很'],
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
            say(['我', '穿', '白', '衣服', '。'], 'I am wearing white clothes.', 'Saya memakai baju putih.'),
            say(['今天', '下雨', '。'], 'It is raining today.', 'Hari ini hujan.'),
            say(['我', '很', '高兴', '。'], 'I am happy.', 'Saya senang.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['今天', '非常', '冷', '，', '我', '想', '穿', '新', '衣服', '。'],
            'It is extremely cold today. I want to wear my new clothes.',
            'Hari ini sangat dingin, saya ingin memakai baju baru.',
          ),
          distractors: ['比', '一样'],
        },
        { kind: K.Listen, word: '一样', options: ['一样', '医生', '衣服'] },
        { kind: K.ChooseMeaning, word: '风', options: ['风', '雨', '天'] },
        {
          kind: K.Speak,
          sentence: say(
            ['十', '二', '月', '，', '中国', '比', '印度尼西亚', '冷', '。'],
            'In December, China is colder than Indonesia.',
            'Pada bulan Desember, Tiongkok lebih dingin daripada Indonesia.',
          ),
        },
        { kind: K.Write, word: '冷', char: '冷' },
        { kind: K.Match, words: ['天气', '风', '穿', '一样', '非常'] },
      ],
    },
  ],
};
