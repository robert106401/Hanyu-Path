import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT14 teaches phone calls, meeting up and seeing a doctor with 2025
 * HSK 1 words only. Grammar: 喂 (27), 在 + place + verb (21, 33), 再 (18) and
 * 还 (19, 61).
 * Story: Li Ming is ill; he phones Rina, and she goes with him to the
 * hospital. All text is original.
 */
export const HSK1_UNIT14: Unit = {
  id: 'hsk1-u14',
  level: 1,
  title: { en: 'Calls, plans & health', id: 'Telepon, janji & kesehatan' },
  scene: {
    en: 'Answer the phone, arrange where to meet and say you are ill',
    id: 'Menjawab telepon, menentukan tempat bertemu, dan mengatakan sedang sakit',
  },
  goal: {
    en: 'I can answer the phone, arrange where to meet and say I am ill.',
    id: 'Saya bisa menjawab telepon, membuat janji tempat bertemu, dan mengatakan bahwa saya sakit.',
  },
  emblem: '喂',
  lessons: [
    {
      id: 'hsk1-u14-l1',
      title: { en: 'Hello?', id: 'Halo?' },
      teaches: ['电话', '打电话', '喂', '这儿', '那儿'],
      exercises: [
        {
          kind: K.NewWord,
          word: '电话',
          example: say(['这', '是', '我', '家', '的', '电话', '。'], 'This is my home phone.', 'Ini telepon rumah saya.'),
        },
        {
          kind: K.NewWord,
          word: '打电话',
          example: say(['丽娜', '想', '打电话', '。'], 'Rina wants to make a call.', 'Rina ingin menelepon.'),
        },
        { kind: K.NewWord, word: '喂', example: say(['喂', '，', '你好', '！'], 'Hello?', 'Halo?') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 27〕 喂 on the phone', id: '〔一级 27〕 喂 di telepon' },
            pattern: '喂，+ greeting or question',
            rule: {
              en: '喂 (wèi) is what you say when you answer or start a phone call, like "Hello?". Put it first, then a comma. Face to face, say 你好 instead.',
              id: '喂 (wèi) diucapkan saat menjawab atau memulai telepon, seperti "Halo?". Letakkan di depan, lalu koma. Saat bertatap muka, ucapkan 你好.',
            },
            examples: [
              say(['喂', '，', '你好', '！'], 'Hello?', 'Halo?'),
              say(['喂', '，', '你', '是', '李明', '吗', '？'], 'Hello, is that Li Ming?', 'Halo, ini Li Ming?'),
              say(['喂', '，', '你', '在', '哪儿', '？'], 'Hello, where are you?', 'Halo, kamu di mana?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['喂', '，', '你', '是', '李明', '吗', '？'], 'Hello, is that Li Ming?', 'Halo, ini Li Ming?'),
          distractors: ['呢', '什么'],
        },
        { kind: K.Listen, word: '喂', options: ['喂', '好', '我'] },
        { kind: K.NewWord, word: '这儿', example: say(['我', '在', '这儿', '。'], "I'm here.", 'Saya di sini.') },
        { kind: K.NewWord, word: '那儿', example: say(['你', '在', '那儿', '吗', '？'], 'Are you there?', 'Kamu di sana?') },
        { kind: K.ChooseMeaning, word: '那儿', options: ['那儿', '这儿', '哪儿'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['喂', '，', '你', '在', '哪儿', '？'], 'Hello, where are you?', 'Halo, kamu di mana?'),
          options: [
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['我', '在', '家', '。'], "I'm at home.", 'Saya di rumah.'),
            say(['我', '喜欢', '打电话', '。'], 'I like making phone calls.', 'Saya suka menelepon.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['丽娜', '在', '那儿', '吗', '？'], 'Is Rina there?', 'Apakah Rina di sana?'),
          distractors: ['哪儿', '是'],
        },
        { kind: K.Tone, word: '电话', options: ['diānhuà', 'diánhuà', 'diànhuà'] },
        {
          kind: K.Speak,
          sentence: say(
            ['喂', '，', '你好', '！', '你', '是', '李明', '吗', '？'],
            'Hello? Is that Li Ming?',
            'Halo? Ini Li Ming?',
          ),
        },
        { kind: K.Write, word: '电话', char: '话' },
        { kind: K.Match, words: ['喂', '电话', '打电话', '这儿', '那儿'] },
      ],
    },
    {
      id: 'hsk1-u14-l2',
      title: { en: 'Where shall we meet?', id: 'Ketemu di mana?' },
      teaches: ['哪里', '这里', '那里', '见', '回'],
      exercises: [
        { kind: K.NewWord, word: '哪里', example: say(['你', '在', '哪里', '？'], 'Where are you?', 'Kamu di mana?') },
        { kind: K.NewWord, word: '这里', example: say(['我', '在', '这里', '。'], "I'm here.", 'Saya di sini.') },
        {
          kind: K.NewWord,
          word: '那里',
          example: say(['饭店', '在', '那里', '。'], 'The restaurant is there.', 'Restorannya di sana.'),
        },
        { kind: K.ChooseHanzi, word: '这里', options: ['这里', '那里', '哪里'] },
        { kind: K.NewWord, word: '见', example: say(['明天', '见', '！'], 'See you tomorrow!', 'Sampai jumpa besok!') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 21、33〕 在 + place + action', id: '〔一级 21、33〕 在 + tempat + kegiatan' },
            pattern: 'who + 在 + place + verb',
            rule: {
              en: 'To say where something happens, put 在 + place before the verb: 在家喝茶 is "drink tea at home". The place comes first and the action last, the opposite of English.',
              id: 'Untuk menyebut tempat suatu kegiatan, letakkan 在 + tempat sebelum kata kerja: 在家喝茶 artinya "minum teh di rumah". Tempat disebut dulu, kegiatannya di akhir.',
            },
            examples: [
              say(['丽娜', '在', '家', '喝', '茶', '。'], 'Rina drinks tea at home.', 'Rina minum teh di rumah.'),
              say(['明天', '在', '学校', '见', '！'], 'See you at school tomorrow!', 'Sampai jumpa di sekolah besok!'),
              say(['你', '在', '哪里', '工作', '？'], 'Where do you work?', 'Kamu bekerja di mana?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['明天', '在', '学校', '见', '！'], 'See you at school tomorrow!', 'Sampai jumpa di sekolah besok!'),
          distractors: ['是', '有'],
        },
        { kind: K.NewWord, word: '回', example: say(['我', '回', '家', '。'], "I'm going home.", 'Saya pulang.') },
        { kind: K.Listen, word: '回', options: ['回', '喝', '火车'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['明天', '在', '哪里', '见', '？'], 'Where shall we meet tomorrow?', 'Besok ketemu di mana?'),
          options: [
            say(['在', '饭店', '见', '。'], "Let's meet at the restaurant.", 'Ketemu di restoran.'),
            say(['明天', '见', '！'], 'See you tomorrow!', 'Sampai jumpa besok!'),
            say(['我', '回', '家', '。'], "I'm going home.", 'Saya pulang.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['丽娜', '在', '家', '喝', '茶', '。'], 'Rina drinks tea at home.', 'Rina minum teh di rumah.'),
          distractors: ['有', '是'],
        },
        { kind: K.Tone, word: '回', options: ['huī', 'huí', 'huì'] },
        {
          kind: K.Speak,
          sentence: say(['明天', '在', '学校', '见', '！'], 'See you at school tomorrow!', 'Sampai jumpa di sekolah besok!'),
        },
        { kind: K.Write, word: '见', char: '见' },
        { kind: K.Match, words: ['哪里', '这里', '那里', '见', '回'] },
      ],
    },
    {
      id: 'hsk1-u14-l3',
      title: { en: 'Not feeling well', id: 'Kurang enak badan' },
      teaches: ['觉得', '病', '生病', '没事', '事'],
      exercises: [
        { kind: K.NewWord, word: '觉得', example: say(['我', '觉得', '很', '好', '。'], 'I feel fine.', 'Saya merasa baik.') },
        {
          kind: K.NewWord,
          word: '病',
          example: say(['这', '是', '什么', '病', '？'], 'What illness is this?', 'Ini penyakit apa?'),
        },
        {
          kind: K.NewWord,
          word: '生病',
          example: say(
            ['李明', '生病', '了', '，', '今天', '不', '来', '学校', '。'],
            "Li Ming is ill, so he isn't coming to school today.",
            'Li Ming sakit, jadi hari ini tidak datang ke sekolah.',
          ),
        },
        { kind: K.Listen, word: '病', options: ['病', '杯', '边'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['李明', '今天', '来', '学校', '吗', '？'],
            'Is Li Ming coming to school today?',
            'Apakah Li Ming datang ke sekolah hari ini?',
          ),
          options: [
            say(['他', '是', '中国', '人', '。'], 'He is Chinese.', 'Dia orang Tiongkok.'),
            say(['他', '喜欢', '喝', '茶', '。'], 'He likes drinking tea.', 'Dia suka minum teh.'),
            say(
              ['他', '生病', '了', '，', '今天', '不', '来', '。'],
              "He's ill, so he isn't coming today.",
              'Dia sakit, jadi hari ini tidak datang.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.NewWord,
          word: '没事',
          example: say(['没事', '，', '我', '很', '好', '。'], "It's nothing, I'm fine.", 'Tidak apa-apa, saya baik.'),
        },
        { kind: K.NewWord, word: '事', example: say(['你', '有', '什么', '事', '？'], "What's up?", 'Ada apa?') },
        { kind: K.ChooseMeaning, word: '没事', options: ['没事', '生病', '觉得'] },
        {
          kind: K.Build,
          sentence: say(['你', '有', '什么', '事', '？'], "What's up?", 'Ada apa?'),
          distractors: ['哪儿', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['喂', '，', '你', '有', '什么', '事', '？'], "Hello, what's up?", 'Halo, ada apa?'),
          options: [
            say(
              ['我', '生病', '了', '，', '明天', '不', '来', '学校', '。'],
              "I'm ill, so I won't come to school tomorrow.",
              'Saya sakit, jadi besok tidak datang ke sekolah.',
            ),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['我', '喜欢', '水果', '。'], 'I like fruit.', 'Saya suka buah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '觉得', '很', '好', '。'], 'I feel fine.', 'Saya merasa baik.'),
          distractors: ['是', '在'],
        },
        { kind: K.Tone, word: '病', options: ['bīng', 'bíng', 'bìng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['没事', '，', '我', '觉得', '很', '好', '。'],
            "It's nothing, I feel fine.",
            'Tidak apa-apa, saya merasa baik.',
          ),
        },
        { kind: K.Write, word: '病', char: '病' },
        { kind: K.Match, words: ['觉得', '病', '生病', '没事', '事'] },
      ],
    },
    {
      id: 'hsk1-u14-l4',
      title: { en: 'At the hospital', id: 'Di rumah sakit' },
      teaches: ['医院', '看病', '再', '还'],
      exercises: [
        {
          kind: K.NewWord,
          word: '医院',
          example: say(['妈妈', '在', '医院', '工作', '。'], 'Mum works at a hospital.', 'Ibu bekerja di rumah sakit.'),
        },
        {
          kind: K.NewWord,
          word: '看病',
          example: say(
            ['李明', '去', '医院', '看病', '。'],
            'Li Ming goes to the hospital to see a doctor.',
            'Li Ming pergi ke rumah sakit untuk berobat.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(['妈妈', '在', '医院', '工作', '。'], 'Mum works at a hospital.', 'Ibu bekerja di rumah sakit.'),
          distractors: ['是', '有'],
        },
        { kind: K.Listen, word: '医院', options: ['医院', '医生', '一'] },
        { kind: K.NewWord, word: '再', example: say(['明天', '再', '来', '。'], 'Come again tomorrow.', 'Datang lagi besok.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 18〕 再 + verb: again', id: '〔一级 18〕 再 + kata kerja: lagi' },
            pattern: '(time) + 再 + verb',
            rule: {
              en: '再 before a verb means "again" or "one more", for something that has not happened yet: 明天再来 is "come again tomorrow". It is the same 再 as in 再见, "see you again".',
              id: '再 sebelum kata kerja berarti "lagi", untuk hal yang belum terjadi: 明天再来 artinya "datang lagi besok". Ini 再 yang sama dengan 再见, "sampai jumpa lagi".',
            },
            examples: [
              say(['明天', '再', '来', '。'], 'Come again tomorrow.', 'Datang lagi besok.'),
              say(['我', '明天', '再', '打电话', '。'], "I'll call again tomorrow.", 'Saya akan menelepon lagi besok.'),
              say(
                ['我', '想', '再', '喝', '一', '杯', '水', '。'],
                "I'd like another glass of water.",
                'Saya ingin minum segelas air lagi.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '明天', '再', '打电话', '。'], "I'll call again tomorrow.", 'Saya akan menelepon lagi besok.'),
          distractors: ['在', '有'],
        },
        { kind: K.ChooseHanzi, word: '再', options: ['再', '在', '还'] },
        {
          kind: K.NewWord,
          word: '还',
          example: say(
            ['我', '想', '喝', '水', '，', '还', '想', '吃', '水果', '。'],
            "I'd like some water, and I'd also like some fruit.",
            'Saya ingin minum air, juga ingin makan buah.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 19〕 还 + verb: also, as well', id: '〔一级 19〕 还 + kata kerja: juga, lagi' },
            pattern: 'who + 还 + verb',
            rule: {
              en: '还 before a verb adds one more thing the same person does or wants: 我还要一杯茶 is "I\'d also like a cup of tea". Ask 还 + 想/要 + 什么 for "what else?".',
              id: '还 sebelum kata kerja menambahkan satu hal lagi yang dilakukan atau diinginkan orang yang sama: 我还要一杯茶 artinya "saya juga mau secangkir teh". Tanyakan 还 + 想/要 + 什么 untuk "apa lagi?".',
            },
            examples: [
              say(['我', '还', '要', '一', '杯', '茶', '。'], "I'd also like a cup of tea.", 'Saya juga mau secangkir teh.'),
              say(['你', '还', '想', '吃', '什么', '？'], 'What else would you like to eat?', 'Kamu masih ingin makan apa lagi?'),
            ],
          },
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '还', '想', '吃', '什么', '？'],
            'What else would you like to eat?',
            'Kamu masih ingin makan apa lagi?',
          ),
          options: [
            say(['我', '在', '医院', '。'], "I'm at the hospital.", 'Saya di rumah sakit.'),
            say(['我', '还', '想', '吃', '水果', '。'], "I'd also like some fruit.", 'Saya juga ingin makan buah.'),
            say(['我', '明天', '再', '来', '。'], "I'll come again tomorrow.", 'Saya datang lagi besok.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['李明', '在', '哪里', '？'], 'Where is Li Ming?', 'Li Ming di mana?'),
          options: [
            say(
              ['他', '在', '医院', '看病', '。'],
              "He's seeing a doctor at the hospital.",
              'Dia sedang berobat di rumah sakit.',
            ),
            say(['他', '是', '中国', '人', '。'], 'He is Chinese.', 'Dia orang Tiongkok.'),
            say(['他', '觉得', '很', '好', '。'], 'He feels fine.', 'Dia merasa baik.'),
          ],
          answer: 0,
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 61〕 A，还 B: and also', id: '〔一级 61〕 A，还 B: dan juga' },
            pattern: 'first thing，还 + second thing',
            rule: {
              en: 'Join two things about the same person or thing: say the first, add a comma, then 还 + the second. The person is said only once: 我想喝水，还想吃水果.',
              id: 'Gabungkan dua hal tentang orang atau benda yang sama: sebutkan yang pertama, beri koma, lalu 还 + yang kedua. Orangnya cukup disebut sekali: 我想喝水，还想吃水果.',
            },
            examples: [
              say(
                ['我', '想', '喝', '水', '，', '还', '想', '吃', '水果', '。'],
                "I'd like some water, and I'd also like some fruit.",
                'Saya ingin minum air, juga ingin makan buah.',
              ),
              say(
                ['丽娜', '有', '一', '个', '姐姐', '，', '还', '有', '一', '个', '弟弟', '。'],
                'Rina has an older sister, and also a younger brother.',
                'Rina punya seorang kakak perempuan, juga seorang adik laki-laki.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '有', '一', '个', '姐姐', '，', '还', '有', '一', '个', '弟弟', '。'],
            'Rina has an older sister, and also a younger brother.',
            'Rina punya seorang kakak perempuan, juga seorang adik laki-laki.',
          ),
          distractors: ['都', '是'],
        },
        { kind: K.Tone, word: '再', options: ['zāi', 'zái', 'zài'] },
        {
          kind: K.Speak,
          sentence: say(
            ['李明', '在', '医院', '看病', '，', '明天', '再', '来', '学校', '。'],
            'Li Ming is seeing a doctor at the hospital. He will come to school again tomorrow.',
            'Li Ming berobat di rumah sakit, besok datang lagi ke sekolah.',
          ),
        },
        { kind: K.Write, word: '再', char: '再' },
        { kind: K.Match, words: ['医院', '看病', '再', '还', '生病'] },
      ],
    },
    {
      id: 'hsk1-u14-review',
      title: { en: 'Calls & health review', id: 'Ulasan telepon & kesehatan' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '电话', options: ['电话', '见', '喂'] },
        {
          kind: K.Build,
          sentence: say(['喂', '，', '你', '在', '哪里', '？'], 'Hello, where are you?', 'Halo, kamu di mana?'),
          distractors: ['什么', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['喂', '，', '你', '有', '什么', '事', '？'], "Hello, what's up?", 'Halo, ada apa?'),
          options: [
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(
              ['我', '想', '去', '医院', '看病', '。'],
              'I want to go to the hospital to see a doctor.',
              'Saya ingin pergi ke rumah sakit untuk berobat.',
            ),
            say(['再见', '！'], 'Goodbye!', 'Sampai jumpa!'),
          ],
          answer: 1,
        },
        { kind: K.ChooseMeaning, word: '回', options: ['回', '来', '见'] },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '去', '医院', '看病', '。'],
            'Li Ming goes to the hospital to see a doctor.',
            'Li Ming pergi ke rumah sakit untuk berobat.',
          ),
          distractors: ['是', '有'],
        },
        { kind: K.ChooseHanzi, word: '那儿', options: ['那儿', '这儿', '哪儿'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['明天', '在', '哪里', '见', '？'], 'Where shall we meet tomorrow?', 'Besok ketemu di mana?'),
          options: [
            say(['我', '回', '家', '。'], "I'm going home.", 'Saya pulang.'),
            say(['没事', '。'], "It's nothing.", 'Tidak apa-apa.'),
            say(['在', '医院', '见', '。'], "Let's meet at the hospital.", 'Ketemu di rumah sakit.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '觉得', options: ['juēde', 'juéde', 'juěde'] },
        {
          kind: K.Build,
          sentence: say(['明天', '再', '来', '这里', '。'], 'Come here again tomorrow.', 'Besok datang ke sini lagi.'),
          distractors: ['在', '那'],
        },
        { kind: K.Listen, word: '还', options: ['还', '回', '喝'] },
        {
          kind: K.Speak,
          sentence: say(
            ['喂', '，', '我', '生病', '了', '，', '明天', '不', '来', '学校', '。'],
            "Hello, I'm ill, so I won't come to school tomorrow.",
            'Halo, saya sakit, jadi besok tidak datang ke sekolah.',
          ),
        },
        { kind: K.Write, word: '医院', char: '医' },
        { kind: K.Match, words: ['打电话', '见', '回', '医院', '看病'] },
      ],
    },
  ],
};
