import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT31 sends Rina on her first business trip with the manager: packing,
 * taking a bullet train and changing trains, three days in the south.
 * Uses 2025 level 1–3 words, level-4 words of units 1–30 and this unit's words.
 * Grammar: 〔四级 249〕场、顿、趟, 〔四级 251〕共、全、光、仅、仅仅、至少,
 * 〔四级 263〕并2、而1、与2, 〔四级 287〕X也得X，不X也得X. All text is original.
 */
export const HSK4_UNIT31: Unit = {
  id: 'hsk4-u31',
  level: 4,
  title: { en: 'A business trip', id: 'Perjalanan dinas' },
  scene: {
    en: 'Rina goes on a three-day business trip with the manager: packing, the bullet train and a change of trains',
    id: 'Rina dinas tiga hari bersama manajer: berkemas, naik kereta cepat, dan ganti kereta',
  },
  emblem: '出差',
  lessons: [
    {
      id: 'hsk4-u31-l1',
      title: { en: 'Off on a trip', id: 'Mau dinas ke luar kota' },
      teaches: ['出差', '外出', '趟', '此次', '加班', '辛苦'],
      exercises: [
        {
          kind: K.NewWord,
          word: '出差',
          example: say(
            ['下', '周', '丽娜', '要', '跟', '经理', '出差', '。'],
            'Next week Rina is going on a business trip with the manager.',
            'Minggu depan Rina akan dinas bersama manajer.',
          ),
        },
        {
          kind: K.NewWord,
          word: '外出',
          example: say(
            ['经理', '外出', '了', '，', '下午', '回来', '。'],
            "The manager is out; he'll be back in the afternoon.",
            'Manajer sedang keluar, sore nanti kembali.',
          ),
        },
        { kind: K.ChooseMeaning, word: '出差', options: ['出差', '出发', '外出'] },
        {
          kind: K.NewWord,
          word: '趟',
          example: say(
            ['我们', '要', '去', '南方', '的', '工厂', '一', '趟', '。'],
            'We need to make a trip to the factory in the south.',
            'Kita perlu pergi sekali ke pabrik di selatan.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 249〕 场、顿、趟: counting actions', id: '〔四级 249〕 场、顿、趟: menghitung tindakan' },
            pattern: 'verb + number + 场 / 顿 / 趟 (+ thing)',
            rule: {
              en: 'These measure words count how many times an action happens. 趟 counts trips there and back: 去一趟 "make a trip". 顿 counts meals: 吃一顿饭 "have a meal". 场 counts games, shows and other events: 看一场比赛 "watch a match".',
              id: 'Kata satuan ini menghitung berapa kali tindakan terjadi. 趟 untuk perjalanan pergi-pulang: 去一趟 "pergi sekali". 顿 untuk makan: 吃一顿饭 "makan sekali". 场 untuk pertandingan, pertunjukan, dan acara: 看一场比赛 "menonton satu pertandingan".',
            },
            examples: [
              say(
                ['我', '明天', '要', '去', '一', '趟', '工厂', '。'],
                'Tomorrow I have to make a trip to the factory.',
                'Besok saya harus pergi ke pabrik.',
              ),
              say(
                ['出差', '回来', '，', '我们', '一起', '吃', '一', '顿', '饭', '吧', '。'],
                "When we're back from the trip, let's have a meal together.",
                'Setelah pulang dinas, ayo kita makan bersama.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '此次',
          example: say(
            ['此次', '出差', '的', '任务', '是', '参观', '工厂', '。'],
            'The task of this trip is to visit the factory.',
            'Tugas dinas kali ini adalah mengunjungi pabrik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '加班',
          example: say(
            ['出差', '以前', '，', '丽娜', '加班', '到', '晚上', '九', '点', '。'],
            'Before the trip, Rina worked overtime until nine in the evening.',
            'Sebelum dinas, Rina lembur sampai jam sembilan malam.',
          ),
        },
        { kind: K.Listen, word: '加班', options: ['加班', '上班', '加油'] },
        {
          kind: K.NewWord,
          word: '辛苦',
          example: say(
            ['你', '今天', '加班', '了', '，', '辛苦', '了', '！'],
            'You worked overtime today. Thanks for your hard work!',
            'Kamu lembur hari ini, terima kasih atas kerja kerasnya!',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['下', '周', '我', '要', '去', '南方', '出差', '一', '趟', '。'],
            'Next week I have to make a business trip to the south.',
            'Minggu depan saya harus dinas ke selatan.',
          ),
          distractors: ['顿', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '最近', '怎么', '这么', '忙', '？'],
            'Why have you been so busy lately?',
            'Kenapa akhir-akhir ini kamu sibuk sekali?',
          ),
          options: [
            say(
              ['下', '周', '要', '出差', '，', '这', '几', '天', '每', '天', '加班', '。'],
              "I'm going on a business trip next week, so I've been working overtime every day.",
              'Minggu depan saya dinas, jadi beberapa hari ini lembur terus.',
            ),
            say(['辛苦', '了', '！'], 'Thanks for your hard work!', 'Terima kasih atas kerja kerasnya!'),
            say(['经理', '外出', '了', '。'], 'The manager is out.', 'Manajer sedang keluar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '辛苦', options: ['xīnkǔ', 'xìnkǔ', 'xīnkū'] },
        {
          kind: K.Speak,
          sentence: say(
            ['你', '今天', '加班', '了', '，', '辛苦', '了', '！'],
            'You worked overtime today. Thanks for your hard work!',
            'Kamu lembur hari ini, terima kasih atas kerja kerasnya!',
          ),
        },
        { kind: K.Write, word: '出差', char: '差' },
        { kind: K.Match, words: ['出差', '外出', '趟', '加班', '辛苦'] },
      ],
    },
    {
      id: 'hsk4-u31-l2',
      title: { en: 'Packing a bag', id: 'Berkemas' },
      teaches: ['毛巾', '牙膏', '纸巾', '交', '至少', '以内'],
      exercises: [
        {
          kind: K.NewWord,
          word: '毛巾',
          example: say(
            ['丽娜', '带', '了', '两', '条', '毛巾', '。'],
            'Rina packed two towels.',
            'Rina membawa dua handuk.',
          ),
        },
        {
          kind: K.NewWord,
          word: '牙膏',
          example: say(
            ['别', '忘记', '了', '带', '牙刷', '和', '牙膏', '。'],
            "Don't forget your toothbrush and toothpaste.",
            'Jangan lupa bawa sikat gigi dan pasta gigi.',
          ),
        },
        { kind: K.ChooseHanzi, word: '牙膏', options: ['牙膏', '牙刷', '毛巾'] },
        {
          kind: K.NewWord,
          word: '纸巾',
          example: say(
            ['包', '里', '还', '有', '一', '包', '纸巾', '。'],
            "There's also a pack of tissues in the bag.",
            'Di dalam tas juga ada sebungkus tisu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '纸巾', options: ['纸巾', '毛巾', '纸'] },
        {
          kind: K.NewWord,
          word: '交',
          example: say(
            ['出差', '以前', '，', '她', '把', '文件', '交', '给', '了', '经理', '。'],
            'Before the trip, she handed the files to the manager.',
            'Sebelum dinas, dia menyerahkan berkas kepada manajer.',
          ),
        },
        {
          kind: K.NewWord,
          word: '至少',
          example: say(
            ['这', '次', '出差', '至少', '要', '三', '天', '。'],
            'This trip will take at least three days.',
            'Dinas kali ini setidaknya tiga hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '以内',
          example: say(
            ['行李', '要', '在', '二', '十', '公斤', '以内', '。'],
            'The luggage must be within twenty kilos.',
            'Bagasi harus di bawah dua puluh kilogram.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 287〕 X也得X，不X也得X: like it or not', id: '〔四级 287〕 X也得X，不X也得X: mau tidak mau' },
            pattern: 'X 也得 X，不 X 也得 X',
            rule: {
              en: 'Repeat the same verb twice to say there is no choice: whether you want to or not, it has to be done. 这趟你去也得去，不去也得去 "you have to go on this trip whether you like it or not". 得 here is děi "must".',
              id: 'Ulangi kata kerja yang sama dua kali untuk mengatakan tidak ada pilihan: mau atau tidak, harus dilakukan. 这趟你去也得去，不去也得去 "perjalanan ini harus kamu ikuti, mau tidak mau". 得 di sini dibaca děi "harus".',
            },
            examples: [
              say(
                ['这', '趟', '你', '去', '也', '得_dei', '去', '，', '不', '去', '也', '得_dei', '去', '。'],
                'You have to go on this trip whether you like it or not.',
                'Dinas ini harus kamu ikuti, mau tidak mau.',
              ),
              say(
                ['文件', '今天', '交', '也', '得_dei', '交', '，', '不', '交', '也', '得_dei', '交', '。'],
                'The files have to be handed in today, no matter what.',
                'Berkasnya harus diserahkan hari ini, mau tidak mau.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '次', '出差', '至少', '要', '三', '天', '。'],
            'This trip will take at least three days.',
            'Dinas kali ini setidaknya tiga hari.',
          ),
          distractors: ['以内', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['明天', '要', '交', '的', '文件', '太', '多', '了', '！'],
            'There are too many files to hand in tomorrow!',
            'Berkas yang harus diserahkan besok terlalu banyak!',
          ),
          options: [
            say(['我', '带', '了', '纸巾', '。'], 'I brought tissues.', 'Saya bawa tisu.'),
            say(
              ['没有', '办法', '，', '交', '也', '得_dei', '交', '，', '不', '交', '也', '得_dei', '交', '。'],
              "No choice: they have to be handed in, like it or not.",
              'Tidak ada pilihan, mau tidak mau harus diserahkan.',
            ),
            say(['行李', '在', '二', '十', '公斤', '以内', '。'], 'The luggage is within twenty kilos.', 'Bagasinya di bawah dua puluh kilogram.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '至少', options: ['zhìshǎo', 'zhíshǎo', 'zhìshāo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['别', '忘记', '了', '带', '毛巾', '，', '牙刷', '和', '牙膏', '。'],
            "Don't forget a towel, toothbrush and toothpaste.",
            'Jangan lupa bawa handuk, sikat gigi, dan pasta gigi.',
          ),
        },
        { kind: K.Write, word: '毛巾', char: '巾' },
        { kind: K.Match, words: ['毛巾', '牙膏', '纸巾', '交', '至少'] },
      ],
    },
    {
      id: 'hsk4-u31-l3',
      title: { en: 'On the bullet train', id: 'Di kereta cepat' },
      teaches: ['列', '换乘', '乘客', '售票员', '顺利', '顺便'],
      exercises: [
        {
          kind: K.NewWord,
          word: '列',
          example: say(
            ['这', '列', '动车', '八', '点', '出发', '。'],
            'This bullet train leaves at eight.',
            'Kereta cepat ini berangkat jam delapan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '换乘',
          example: say(
            ['我们', '要', '在', '下', '一', '站', '换乘', '。'],
            'We have to change trains at the next station.',
            'Kita harus ganti kereta di stasiun berikutnya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '换乘', options: ['换乘', '乘坐', '转机'] },
        {
          kind: K.NewWord,
          word: '乘客',
          example: say(
            ['车', '上', '的', '乘客', '很', '多', '。'],
            'There are lots of passengers on the train.',
            'Penumpang di kereta banyak sekali.',
          ),
        },
        {
          kind: K.NewWord,
          word: '售票员',
          example: say(
            ['售票员', '告诉', '丽娜', '在', '哪儿', '换乘', '。'],
            'The ticket seller told Rina where to change trains.',
            'Penjual tiket memberi tahu Rina di mana harus ganti kereta.',
          ),
        },
        { kind: K.Listen, word: '乘客', options: ['乘客', '客人', '顾客'] },
        {
          kind: K.NewWord,
          word: '顺利',
          example: say(
            ['一', '路', '都', '很', '顺利', '。'],
            'The whole journey went smoothly.',
            'Sepanjang perjalanan semuanya lancar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '顺便',
          example: say(
            ['去', '工厂', '的', '时候', '，', '我们', '顺便', '看', '了', '看', '顾客', '。'],
            'On the way to the factory, we also dropped in on a customer.',
            'Saat ke pabrik, kami sekalian menjenguk pelanggan.',
          ),
        },
        { kind: K.ChooseHanzi, word: '售票员', options: ['售票员', '运动员', '乘客'] },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '要', '在', '下', '一', '站', '换乘', '。'],
            'We have to change trains at the next station.',
            'Kita harus ganti kereta di stasiun berikutnya.',
          ),
          distractors: ['列', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这', '次', '出差', '顺利', '吗', '？'],
            'Did the business trip go smoothly?',
            'Apakah dinasnya lancar?',
          ),
          options: [
            say(['车', '上', '乘客', '很', '多', '。'], 'There are lots of passengers.', 'Penumpangnya banyak.'),
            say(['我', '是', '售票员', '。'], "I'm a ticket seller.", 'Saya penjual tiket.'),
            say(
              ['很', '顺利', '，', '我们', '还', '顺便', '看', '了', '顾客', '。'],
              'Very smoothly, and we dropped in on a customer as well.',
              'Lancar sekali, kami juga sekalian menjenguk pelanggan.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '顺利', options: ['shùnlì', 'shūnlì', 'shùnlí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '列', '动车', '八', '点', '出发', '，', '一', '路', '都', '很', '顺利', '。'],
            'This bullet train leaves at eight, and the whole journey goes smoothly.',
            'Kereta cepat ini berangkat jam delapan, dan perjalanannya lancar.',
          ),
        },
        { kind: K.Write, word: '顺利', char: '顺' },
        { kind: K.Match, words: ['列', '换乘', '乘客', '顺利', '顺便'] },
      ],
    },
    {
      id: 'hsk4-u31-l4',
      title: { en: 'Three days in all', id: 'Total tiga hari' },
      teaches: ['共', '仅', '仅仅', '光', '全', '全都'],
      exercises: [
        {
          kind: K.NewWord,
          word: '共',
          example: say(
            ['这', '次', '出差', '共', '三', '天', '。'],
            'This business trip is three days in all.',
            'Dinas kali ini total tiga hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '仅',
          example: say(
            ['从', '北京', '到', '工厂', '仅', '要', '四', '个', '小时', '。'],
            'From Beijing to the factory takes only four hours.',
            'Dari Beijing ke pabrik hanya empat jam.',
          ),
        },
        {
          kind: K.NewWord,
          word: '仅仅',
          example: say(
            ['她', '仅仅', '用', '了', '一', '天', '就', '完成', '了', '任务', '。'],
            'She finished the task in just one day.',
            'Dia menyelesaikan tugas itu hanya dalam satu hari.',
          ),
        },
        { kind: K.ChooseMeaning, word: '仅仅', options: ['仅仅', '至少', '全都'] },
        {
          kind: K.NewWord,
          word: '光',
          example: say(
            ['光', '车', '票', '就', '花', '了', '一', '千', '块', '。'],
            'The train tickets alone cost a thousand yuan.',
            'Tiket kereta saja sudah seribu yuan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '全',
          example: say(
            ['全', '组', '的', '人', '都', '来', '送', '他们', '。'],
            'The whole team came to see them off.',
            'Seluruh tim datang mengantar mereka.',
          ),
        },
        {
          kind: K.NewWord,
          word: '全都',
          example: say(
            ['要', '带', '的', '东西', '，', '丽娜', '全都', '准备', '好', '了', '。'],
            'Rina has got everything she needs to take ready.',
            'Semua barang yang perlu dibawa sudah disiapkan Rina.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 251〕 共、全、光、仅、仅仅、至少: how much, how many', id: '〔四级 251〕 共、全、光、仅、仅仅、至少: berapa banyak' },
            pattern: '共 / 仅 / 仅仅 / 至少 + number ｜ 全 + noun ｜ 光 + thing + 就……',
            rule: {
              en: '共 gives the total ("in all"); 仅 and 仅仅 stress that the amount is small ("only, just"); 至少 gives the lowest amount ("at least"). 全 means the whole group, often with 都. 光 picks out one part: 光车票就一千块 "the tickets alone are a thousand".',
              id: '共 menyatakan total ("seluruhnya"); 仅 dan 仅仅 menekankan jumlahnya sedikit ("hanya"); 至少 menyatakan jumlah paling sedikit ("setidaknya"). 全 berarti seluruh kelompok, sering dengan 都. 光 menyorot satu bagian: 光车票就一千块 "tiketnya saja seribu".',
            },
            examples: [
              say(
                ['我们', '共', '去', '了', '三', '个', '工厂', '。'],
                'We went to three factories in all.',
                'Kami pergi ke tiga pabrik seluruhnya.',
              ),
              say(
                ['全', '组', '的', '人', '仅仅', '用', '了', '两', '天', '。'],
                'The whole team took just two days.',
                'Seluruh tim hanya butuh dua hari.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '全都', options: ['全都', '首都', '全'] },
        {
          kind: K.Build,
          sentence: say(
            ['光', '车', '票', '就', '花', '了', '一', '千', '块', '。'],
            'The train tickets alone cost a thousand yuan.',
            'Tiket kereta saja sudah seribu yuan.',
          ),
          distractors: ['共', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '次', '出差', '一共', '几', '天', '？'],
            'How many days is this business trip altogether?',
            'Dinas kali ini total berapa hari?',
          ),
          options: [
            say(['共', '三', '天', '。'], 'Three days in all.', 'Total tiga hari.'),
            say(['全', '组', '都', '来', '了', '。'], 'The whole team came.', 'Seluruh tim datang.'),
            say(['光', '车', '票', '。'], 'Just the tickets.', 'Tiketnya saja.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '仅', options: ['jǐn', 'jīn', 'jìn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '次', '出差', '共', '三', '天', '，', '全', '组', '都', '很', '辛苦', '。'],
            'This trip is three days in all, and the whole team works hard.',
            'Dinas ini total tiga hari, dan seluruh tim bekerja keras.',
          ),
        },
        { kind: K.Write, word: '全都', char: '全' },
        { kind: K.Match, words: ['共', '仅', '仅仅', '光', '全都'] },
      ],
    },
    {
      id: 'hsk4-u31-l5',
      title: { en: 'Warm and friendly', id: 'Ramah dan bersahabat' },
      teaches: [],
      exercises: [
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 263〕 并、而、与: joining words', id: '〔四级 263〕 并、而、与: kata penghubung' },
            pattern: 'verb 并 verb ｜ adjective 而 adjective ｜ noun 与 noun',
            rule: {
              en: 'These are formal ways to say "and". 并 joins two actions done one after the other: 讨论并通过 "discussed and passed". 而 joins two adjectives: 热情而友好 "warm and friendly". 与 joins two nouns, like 和: 经理与丽娜 "the manager and Rina".',
              id: 'Ini cara resmi untuk mengatakan "dan". 并 menghubungkan dua tindakan berurutan: 讨论并通过 "dibahas dan disetujui". 而 menghubungkan dua kata sifat: 热情而友好 "ramah dan bersahabat". 与 menghubungkan dua kata benda, seperti 和: 经理与丽娜 "manajer dan Rina".',
            },
            examples: [
              say(
                ['工厂', '的', '工人', '热情', '而', '认真', '。'],
                'The factory workers are warm and conscientious.',
                'Para pekerja pabrik ramah dan tekun.',
              ),
              say(
                ['经理', '与', '丽娜', '参观', '并', '总结', '了', '工厂', '的', '情况', '。'],
                'The manager and Rina visited the factory and summed up how things are there.',
                'Manajer dan Rina mengunjungi pabrik dan merangkum keadaannya.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['工厂', '的', '工人', '热情', '而', '认真', '。'],
            'The factory workers are warm and conscientious.',
            'Para pekerja pabrik ramah dan tekun.',
          ),
          distractors: ['与', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['工厂', '的', '人', '怎么样', '？'],
            'What were the people at the factory like?',
            'Bagaimana orang-orang di pabrik?',
          ),
          options: [
            say(['共', '三', '天', '。'], 'Three days in all.', 'Total tiga hari.'),
            say(['他们', '热情', '而', '认真', '。'], 'They were warm and conscientious.', 'Mereka ramah dan tekun.'),
            say(['我', '要', '换乘', '。'], 'I have to change trains.', 'Saya harus ganti kereta.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseMeaning, word: '顺便', options: ['顺便', '顺利', '随便'] },
        {
          kind: K.Speak,
          sentence: say(
            ['经理', '与', '丽娜', '一起', '出差', '。'],
            'The manager and Rina go on a business trip together.',
            'Manajer dan Rina dinas bersama.',
          ),
        },
        { kind: K.Write, word: '以内', char: '以' },
        { kind: K.Match, words: ['以内', '此次', '售票员', '全', '纸巾'] },
      ],
    },
    {
      id: 'hsk4-u31-review',
      title: { en: 'Review: the business trip', id: 'Ulasan: perjalanan dinas' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '加班', options: ['加班', '出差', '换乘'] },
        { kind: K.Listen, word: '毛巾', options: ['毛巾', '纸巾', '牙膏'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '丽娜', '跟', '经理', '去', '南方', '出差', '了', '一', '趟', '。',
              '他们', '早上', '八', '点', '坐', '动车', '出发', '，', '中间', '换乘', '了', '一', '次', '。',
              '此次', '出差', '共', '三', '天', '，', '他们', '参观', '了', '两', '个', '工厂', '。',
              '一', '路', '都', '很', '顺利', '。',
              '他们', '出差', '了', '几', '天', '？',
            ],
            'Rina went on a business trip to the south with the manager. They left by bullet train at eight in the morning and changed trains once. The trip was three days in all, and they visited two factories. Everything went smoothly. How many days was the trip?',
            'Rina dinas ke selatan bersama manajer. Mereka berangkat naik kereta cepat jam delapan pagi dan ganti kereta sekali. Dinas kali ini total tiga hari, dan mereka mengunjungi dua pabrik. Semuanya lancar. Berapa hari dinasnya?',
          ),
          options: [
            say(['两', '天', '。'], 'Two days.', 'Dua hari.'),
            say(['三', '天', '。'], 'Three days.', 'Tiga hari.'),
            say(['八', '天', '。'], 'Eight days.', 'Delapan hari.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['此次', '出差', '至少', '要', '去', '两', '个', '工厂', '。'],
            'This trip has to cover at least two factories.',
            'Dinas kali ini setidaknya harus ke dua pabrik.',
          ),
          distractors: ['仅仅', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '能', '介绍', '一下', '你', '的', '出差', '安排', '吗', '？'],
            'Can you describe your trip plan?',
            'Bisa ceritakan rencana dinasmu?',
          ),
          options: [
            say(['辛苦', '了', '！'], 'Thanks for your hard work!', 'Terima kasih atas kerja kerasnya!'),
            say(
              ['我们', '星期', '一', '坐', '动车', '去', '，', '共', '三', '天', '，', '星期', '三', '回来', '。'],
              "We go by bullet train on Monday, three days in all, and come back on Wednesday.",
              'Kami berangkat naik kereta cepat hari Senin, total tiga hari, dan kembali hari Rabu.',
            ),
            say(['我', '带', '了', '纸巾', '。'], 'I brought tissues.', 'Saya bawa tisu.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '换乘', options: ['huànchéng', 'huānchéng', 'huànchěng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '趟', '你', '去', '也', '得_dei', '去', '，', '不', '去', '也', '得_dei', '去', '。'],
            'You have to go on this trip, like it or not.',
            'Perjalanan ini harus kamu ikuti, mau tidak mau.',
          ),
        },
        { kind: K.Write, word: '乘客', char: '乘' },
        { kind: K.Match, words: ['出差', '牙膏', '列', '仅', '全']},
      ],
    },
  ],
};
