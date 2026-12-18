import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT10 teaches going in and out, up and down, coming back and going
 * back: the direction words built on 来 (toward the speaker) and 去 (away).
 * Story: on Sunday Rina, Li Ming and Rina's brother go on a day trip, buy
 * tickets, go in, climb up and come home. Grammar: 二级 104, 109, 119–121.
 * All text is original.
 */
export const HSK2_UNIT10: Unit = {
  id: 'hsk2-u10',
  level: 2,
  title: { en: 'A day out', id: 'Jalan-jalan' },
  scene: {
    en: 'Buy tickets, go in and out, up and down, and say how the trip was',
    id: 'Membeli tiket, masuk dan keluar, naik dan turun, dan bercerita tentang perjalanan',
  },
  goal: {
    en: 'I can buy tickets for a day out, say coming in and going out, up and down, and say how the trip was.',
    id: 'Saya bisa membeli tiket untuk jalan-jalan, menyebutkan masuk-keluar dan naik-turun, dan menceritakan perjalanannya.',
  },
  emblem: '旅游',
  lessons: [
    {
      id: 'hsk2-u10-l1',
      title: { en: "Let's travel", id: 'Ayo berwisata' },
      teaches: ['旅游', '票', '门票', '进去', '出去'],
      exercises: [
        {
          kind: K.NewWord,
          word: '旅游',
          example: say(
            ['星期天', '我们', '去', '旅游', '。'],
            "We're going on a trip on Sunday.",
            'Hari Minggu kami pergi berwisata.',
          ),
        },
        { kind: K.NewWord, word: '票', example: say(['我', '买', '票', '。'], "I'll buy the tickets.", 'Saya membeli tiket.') },
        {
          kind: K.NewWord,
          word: '门票',
          example: say(['门票', '多少', '钱', '？'], 'How much is the admission ticket?', 'Tiket masuk berapa harganya?'),
        },
        { kind: K.ChooseMeaning, word: '门票', options: ['门票', '票', '旅游'] },
        {
          kind: K.NewWord,
          word: '进去',
          example: say(['我们', '进去', '吧', '。'], "Let's go in.", 'Ayo kita masuk.'),
        },
        {
          kind: K.NewWord,
          word: '出去',
          example: say(['李明', '出去', '了', '。'], 'Li Ming has gone out.', 'Li Ming sudah keluar.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 119〕verb + 去: moving away', id: '〔二级 119〕kata kerja + 去: bergerak menjauh' },
            pattern: '进 / 出 + 去',
            rule: {
              en: '去 after a movement verb means the person moves away from where the speaker is. If I am outside, you 进去 (go in); if I am inside, you 出去 (go out).',
              id: '去 setelah kata kerja gerak berarti orang itu bergerak menjauhi pembicara. Kalau saya di luar, kamu 进去 (masuk); kalau saya di dalam, kamu 出去 (keluar).',
            },
            examples: [
              say(['我们', '进去', '吧', '。'], "Let's go in.", 'Ayo kita masuk.'),
              say(['李明', '出去', '了', '。'], 'Li Ming has gone out.', 'Li Ming sudah keluar.'),
            ],
          },
        },
        { kind: K.Listen, word: '出去', options: ['出去', '进去', '旅游'] },
        {
          kind: K.Build,
          sentence: say(
            ['你', '想', '去', '哪儿', '旅游', '？'],
            'Where would you like to travel?',
            'Kamu ingin berwisata ke mana?',
          ),
          distractors: ['票', '出去'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['星期天', '你', '想', '去', '哪儿', '旅游', '？'],
            'Where would you like to go on Sunday?',
            'Hari Minggu kamu ingin berwisata ke mana?',
          ),
          options: [
            say(['我', '想', '去', '中国', '旅游', '。'], "I'd like to travel to China.", 'Saya ingin berwisata ke Tiongkok.'),
            say(['门票', '多少', '钱', '？'], 'How much is a ticket?', 'Tiket masuk berapa harganya?'),
            say(['我们', '进去', '吧', '。'], "Let's go in.", 'Ayo kita masuk.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '票', options: ['票', '门票', '出去'] },
        { kind: K.Tone, word: '票', options: ['piāo', 'piáo', 'piào'] },
        {
          kind: K.Speak,
          sentence: say(['门票', '多少', '钱', '？'], 'How much is the admission ticket?', 'Tiket masuk berapa harganya?'),
        },
        { kind: K.Write, word: '进去', char: '去' },
        { kind: K.Match, words: ['旅游', '票', '门票', '进去', '出去'] },
      ],
    },
    {
      id: 'hsk2-u10-l2',
      title: { en: 'Come in!', id: 'Silakan masuk!' },
      teaches: ['进', '出', '进来', '出来', '回来'],
      exercises: [
        { kind: K.NewWord, word: '进', example: say(['请', '进', '！'], 'Come in, please!', 'Silakan masuk!') },
        { kind: K.NewWord, word: '出' },
        { kind: K.ChooseMeaning, word: '出', options: ['出', '进', '票'] },
        { kind: K.NewWord, word: '进来', example: say(['你', '进来', '吧', '。'], 'Come on in.', 'Masuklah.') },
        {
          kind: K.NewWord,
          word: '出来',
          example: say(['李明', '，', '你', '出来', '吧', '！'], 'Li Ming, come on out!', 'Li Ming, keluarlah!'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 119〕verb + 来 / 去', id: '〔二级 119〕kata kerja + 来 / 去' },
            pattern: '进 / 出 / 回 + 来 or 去',
            rule: {
              en: '来 means toward the speaker, 去 means away. Inside the house I say 你进来吧 (come in); outside I say 你出来吧 (come out).',
              id: '来 berarti mendekati pembicara, 去 berarti menjauh. Di dalam rumah saya bilang 你进来吧 (masuklah); di luar saya bilang 你出来吧 (keluarlah).',
            },
            examples: [
              say(['你', '进来', '吧', '。'], 'Come on in.', 'Masuklah.'),
              say(['我们', '进去', '吧', '。'], "Let's go in.", 'Ayo kita masuk.'),
            ],
          },
        },
        { kind: K.NewWord, word: '回来', example: say(['爸爸', '回来', '了', '。'], 'Dad is back.', 'Ayah sudah pulang.') },
        { kind: K.Listen, word: '进来', options: ['进来', '出来', '回来'] },
        {
          kind: K.Build,
          sentence: say(['你', '什么', '时候', '回来', '？'], 'When are you coming back?', 'Kapan kamu kembali?'),
          distractors: ['进', '票'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '什么', '时候', '回来', '？'], 'When are you coming back?', 'Kapan kamu kembali?'),
          options: [
            say(['我', '下午', '回来', '。'], "I'll be back in the afternoon.", 'Saya kembali sore hari.'),
            say(['请', '进', '！'], 'Come in, please!', 'Silakan masuk!'),
            say(['我', '想', '去', '旅游', '。'], 'I want to travel.', 'Saya ingin berwisata.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '出来', options: ['出来', '进来', '出去'] },
        { kind: K.Tone, word: '进', options: ['jīn', 'jín', 'jìn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['爸爸', '回来', '了', '，', '我们', '出去', '吧', '！'],
            "Dad's back, let's go out!",
            'Ayah sudah pulang, ayo kita keluar!',
          ),
        },
        { kind: K.Write, word: '进来', char: '来' },
        { kind: K.Match, words: ['进', '出', '进来', '出来', '回来'] },
      ],
    },
    {
      id: 'hsk2-u10-l3',
      title: { en: 'Up and down', id: 'Naik dan turun' },
      teaches: ['上去', '上来', '下来', '下去', '回去'],
      exercises: [
        { kind: K.NewWord, word: '上去', example: say(['我们', '上去', '吧', '。'], "Let's go up.", 'Ayo kita naik.') },
        {
          kind: K.NewWord,
          word: '上来',
          example: say(['丽娜', '，', '你', '上来', '吧', '！'], 'Rina, come on up!', 'Rina, naiklah ke sini!'),
        },
        {
          kind: K.NewWord,
          word: '下来',
          example: say(['弟弟', '，', '你', '下来', '！'], 'Come down, little brother!', 'Adik, turun ke sini!'),
        },
        { kind: K.NewWord, word: '下去', example: say(['你们', '下去', '吧', '。'], 'You can go down now.', 'Kalian turunlah.') },
        { kind: K.ChooseMeaning, word: '下来', options: ['下来', '上来', '下去'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 120、121〕verb + 下来 / 回来 …', id: '〔二级 120、121〕kata kerja + 下来 / 回来 …' },
            pattern: 'verb + 上/下/进/出/回 + 来/去',
            rule: {
              en: 'Put a direction word like 下来 or 回来 after an action verb to show which way the action goes: 坐下来 (sit down), 买回来 (buy and bring back).',
              id: 'Letakkan kata arah seperti 下来 atau 回来 setelah kata kerja untuk menunjukkan arahnya: 坐下来 (duduk), 买回来 (membeli dan membawa pulang).',
            },
            examples: [
              say(['弟弟', '坐', '下来', '了', '。'], 'My little brother sat down.', 'Adik sudah duduk.'),
              say(
                ['妈妈', '买', '回来', '很', '多', '水果', '。'],
                'Mum bought lots of fruit and brought it home.',
                'Ibu membeli banyak buah dan membawanya pulang.',
              ),
            ],
          },
        },
        { kind: K.NewWord, word: '回去', example: say(['我们', '回去', '吧', '。'], "Let's go back.", 'Ayo kita pulang.') },
        { kind: K.Listen, word: '下去', options: ['下去', '上去', '回去'] },
        {
          kind: K.Build,
          sentence: say(['弟弟', '坐', '下来', '了', '。'], 'My little brother sat down.', 'Adik sudah duduk.'),
          distractors: ['票', '旅游'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你们', '上来', '吗', '？'], 'Are you coming up?', 'Kalian mau naik ke sini?'),
          options: [
            say(['好', '，', '我们', '上去', '。'], "OK, we're coming up.", 'Baik, kami naik.'),
            say(['门票', '多少', '钱', '？'], 'How much is a ticket?', 'Tiket masuk berapa harganya?'),
            say(['我', '回来', '了', '。'], "I'm back.", 'Saya sudah kembali.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '回去', options: ['回去', '回来', '上去'] },
        { kind: K.Tone, word: '上去', options: ['shāngqù', 'shàngqù', 'shǎngqù'] },
        {
          kind: K.Speak,
          sentence: say(
            ['天气', '很', '热', '，', '我们', '回去', '吧', '。'],
            "It's very hot, let's go back.",
            'Cuacanya panas sekali, ayo kita pulang.',
          ),
        },
        { kind: K.Write, word: '上去', char: '上' },
        { kind: K.Match, words: ['上来', '上去', '下来', '下去', '回去'] },
      ],
    },
    {
      id: 'hsk2-u10-l4',
      title: { en: 'Come over!', id: 'Ke sini!' },
      teaches: ['过来', '过去', '起来'],
      exercises: [
        {
          kind: K.NewWord,
          word: '过来',
          example: say(['李明', '，', '你', '过来', '！'], 'Li Ming, come over here!', 'Li Ming, ke sini!'),
        },
        {
          kind: K.NewWord,
          word: '过去',
          example: say(
            ['妈妈', '在', '那儿', '，', '我', '过去', '。'],
            "Mum's over there, I'll go over.",
            'Ibu ada di sana, saya ke sana.',
          ),
        },
        {
          kind: K.NewWord,
          word: '起来',
          example: say(['弟弟', '，', '起来', '吧', '！'], 'Get up, little brother!', 'Adik, bangunlah!'),
        },
        { kind: K.Listen, word: '起来', options: ['起来', '过来', '下来'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 104、109〕verb + direction: one phrase', id: '〔二级 104、109〕kata kerja + arah: satu frasa' },
            pattern: '唱起来 · 开过来',
            rule: {
              en: 'A verb and its direction word form one phrase: 唱起来 is "start singing", 开过来 is "drive over here". Put 了 after the whole phrase.',
              id: 'Kata kerja dan kata arahnya membentuk satu frasa: 唱起来 berarti "mulai bernyanyi", 开过来 berarti "menyetir ke sini". Letakkan 了 setelah seluruh frasa.',
            },
            examples: [
              say(['大家', '唱', '起来', '了', '。'], 'Everyone started singing.', 'Semua orang mulai bernyanyi.'),
              say(['他', '开', '过来', '了', '。'], 'He drove over here.', 'Dia menyetir ke sini.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['大家', '唱', '起来', '了', '。'], 'Everyone started singing.', 'Semua orang mulai bernyanyi.'),
          distractors: ['票', '进'],
        },
        { kind: K.ChooseHanzi, word: '过去', options: ['过去', '过来', '起来'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['今天', '的', '旅游', '怎么样', '？'], 'How was the trip today?', 'Bagaimana wisata hari ini?'),
          options: [
            say(['很', '好玩儿', '，', '我', '很', '高兴', '。'], 'Great fun, I was really happy.', 'Seru sekali, saya senang.'),
            say(['我', '买', '票', '。'], "I'll buy the tickets.", 'Saya membeli tiket.'),
            say(['他', '开', '过来', '了', '。'], 'He drove over here.', 'Dia menyetir ke sini.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '早上', '几', '点', '起来', '？'],
            'What time do you get up in the morning?',
            'Jam berapa kamu bangun pagi?',
          ),
          options: [
            say(['我', '七', '点', '起来', '。'], 'I get up at seven.', 'Saya bangun jam tujuh.'),
            say(['我们', '进去', '吧', '。'], "Let's go in.", 'Ayo kita masuk.'),
            say(['我', '买', '门票', '。'], "I'll buy the tickets.", 'Saya membeli tiket masuk.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '起来', options: ['qīlái', 'qílái', 'qǐlái'] },
        {
          kind: K.Speak,
          sentence: say(
            ['妈妈', '在', '那儿', '，', '我们', '过去', '吧', '。'],
            "Mum's over there, let's go over.",
            'Ibu ada di sana, ayo kita ke sana.',
          ),
        },
        { kind: K.Write, word: '下来', char: '下' },
        { kind: K.Match, words: ['过来', '过去', '起来', '进来', '出去'] },
      ],
    },
    {
      id: 'hsk2-u10-l5',
      title: { en: 'Review: our trip', id: 'Ulasan: perjalanan kami' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '旅游', options: ['旅游', '门票', '回去'] },
        {
          kind: K.Build,
          sentence: say(['你', '什么', '时候', '回去', '？'], 'When are you going back?', 'Kapan kamu pulang?'),
          distractors: ['票', '出'],
        },
        { kind: K.Listen, word: '门票', options: ['门票', '旅游', '下来'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['门票', '多少', '钱', '？'], 'How much is the admission ticket?', 'Tiket masuk berapa harganya?'),
          options: [
            say(['五', '十', '块', '钱', '。'], '50 yuan.', '50 yuan.'),
            say(['我们', '进去', '吧', '。'], "Let's go in.", 'Ayo kita masuk.'),
            say(['我', '回来', '了', '。'], "I'm back.", 'Saya sudah kembali.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['星期天', '你', '想', '做', '什么', '？'],
            'What would you like to do on Sunday?',
            'Hari Minggu kamu ingin melakukan apa?',
          ),
          options: [
            say(['我', '想', '出去', '玩', '。'], "I'd like to go out and have fun.", 'Saya ingin keluar bermain.'),
            say(['弟弟', '坐', '下来', '了', '。'], 'My little brother sat down.', 'Adik sudah duduk.'),
            say(['门票', '。'], 'Admission tickets.', 'Tiket masuk.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['妈妈', '买', '回来', '很', '多', '水果', '。'],
            'Mum bought lots of fruit and brought it home.',
            'Ibu membeli banyak buah dan membawanya pulang.',
          ),
          distractors: ['票', '进'],
        },
        { kind: K.ChooseHanzi, word: '下去', options: ['下去', '上来', '出来'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '回去', '吧', '，', '今天', '很', '好玩儿', '！'],
            "Let's go back. Today was great fun!",
            'Ayo kita pulang, hari ini seru sekali!',
          ),
        },
        { kind: K.Write, word: '过来', char: '过' },
        { kind: K.Match, words: ['旅游', '门票', '上去', '下来', '过来'] },
      ],
    },
  ],
};
