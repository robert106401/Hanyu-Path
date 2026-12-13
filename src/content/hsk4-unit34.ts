import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT34 is HSK 4 unit 34: Rina helps a colleague get an Indonesian visa at the
 * embassy and handles a customer's problem at the company. It uses 2025 level 1–3
 * words, level-4 words of earlier units and this unit's level-4 words only.
 * Grammar: 〔四级 260〕由于1, 〔四级 331〕（由于）……，因此……, 〔四级 289〕还X呢 and
 * 〔四级 265〕 connectives (由于2、因此、加上). All text is original.
 */
export const HSK4_UNIT34: Unit = {
  id: 'hsk4-u34',
  level: 4,
  title: { en: 'Visas and customer service', id: 'Visa dan layanan pelanggan' },
  scene: {
    en: 'Rina goes to the embassy for a colleague’s visa and explains a problem to a customer',
    id: 'Rina ke kedutaan untuk visa rekan kerjanya dan menjelaskan masalah kepada pelanggan',
  },
  emblem: '签证',
  lessons: [
    {
      id: 'hsk4-u34-l1',
      title: { en: 'At the embassy', id: 'Di kedutaan' },
      teaches: ['签证', '使馆', '证件', '由于', '原因'],
      exercises: [
        {
          kind: K.NewWord,
          word: '签证',
          example: say(
            ['同事', '下', '个', '月', '去', '雅加达', '，', '要', '先', '办', '签证', '。'],
            'A colleague is going to Jakarta next month and has to get a visa first.',
            'Rekan kerja akan ke Jakarta bulan depan, jadi harus mengurus visa dulu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '使馆',
          example: say(
            ['丽娜', '和', '同事', '一起', '去', '印度尼西亚', '使馆', '。'],
            'Rina goes to the Indonesian embassy with her colleague.',
            'Rina pergi ke Kedutaan Indonesia bersama rekan kerjanya.',
          ),
        },
        { kind: K.Listen, word: '使馆', options: ['使馆', '时间', '饭馆'] },
        {
          kind: K.NewWord,
          word: '证件',
          example: say(
            ['去', '使馆', '办', '签证', '，', '要', '带', '好', '证件', '。'],
            'To get a visa at the embassy, bring your documents.',
            'Untuk mengurus visa di kedutaan, bawalah dokumen identitas.',
          ),
        },
        { kind: K.ChooseMeaning, word: '证件', options: ['证件', '签证', '使馆'] },
        {
          kind: K.NewWord,
          word: '由于',
          example: say(
            ['由于', '下雨', '，', '路上', '车', '很', '多', '。'],
            'Because of the rain, there are lots of cars on the road.',
            'Karena hujan, di jalan banyak mobil.',
          ),
        },
        {
          kind: K.NewWord,
          word: '原因',
          example: say(
            ['你', '知道', '他', '没有', '来', '的', '原因', '吗', '？'],
            'Do you know why he did not come?',
            'Kamu tahu alasan ia tidak datang?',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 260〕 由于: because of', id: '〔四级 260〕 由于: karena / disebabkan oleh' },
            pattern: '由于 + reason（的原因），result',
            rule: {
              en: '由于 puts the reason first, often as 由于……的原因 "because of …". It sounds more formal than 因为 and is common in notices and at work: 由于天气的原因，飞机晚了 "The plane was late because of the weather."',
              id: '由于 meletakkan alasan di depan, sering dalam bentuk 由于……的原因 "karena …". Lebih formal daripada 因为 dan sering dipakai dalam pengumuman dan pekerjaan: 由于天气的原因，飞机晚了 "Pesawat terlambat karena cuaca."',
            },
            examples: [
              say(
                ['由于', '工作', '的', '原因', '，', '她', '常常', '去', '雅加达', '。'],
                'Because of her job, she often goes to Jakarta.',
                'Karena pekerjaan, ia sering ke Jakarta.',
              ),
              say(
                ['由于', '天气', '的', '原因', '，', '飞机', '晚', '了', '两', '个', '小时', '。'],
                'Because of the weather, the plane was two hours late.',
                'Karena cuaca, pesawat terlambat dua jam.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['由于', '下雨', '，', '我们', '没有', '去', '。'],
            "Because of the rain, we didn't go.",
            'Karena hujan, kami tidak pergi.',
          ),
          distractors: ['因为', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '今天', '为什么', '去', '使馆', '？'],
            'Why did you go to the embassy today?',
            'Kenapa hari ini kamu ke kedutaan?',
          ),
          options: [
            say(['我', '喜欢', '吃', '米饭', '。'], 'I like eating rice.', 'Saya suka makan nasi.'),
            say(
              ['我', '和', '同事', '去', '办', '签证', '。'],
              'I went with a colleague to get a visa.',
              'Saya bersama rekan kerja mengurus visa.',
            ),
            say(['今天', '是', '星期', '三', '。'], 'Today is Wednesday.', 'Hari ini hari Rabu.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '签证', options: ['qiānzhèng', 'qiánzhèng', 'qiānzhēng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['由于', '工作', '的', '原因', '，', '我', '要', '去', '使馆', '办', '签证', '。'],
            'Because of work, I need to go to the embassy for a visa.',
            'Karena pekerjaan, saya harus ke kedutaan untuk mengurus visa.',
          ),
        },
        { kind: K.Write, word: '签证', char: '签' },
        { kind: K.Match, words: ['签证', '使馆', '证件', '由于', '原因'] },
      ],
    },
    {
      id: 'hsk4-u34-l2',
      title: { en: 'IDs and nationality', id: 'Identitas dan kewarganegaraan' },
      teaches: ['身份证', '证', '国籍', '因此'],
      exercises: [
        {
          kind: K.NewWord,
          word: '身份证',
          example: say(
            ['在', '中国', '坐', '火车', '要', '带', '身份证', '。'],
            'In China you need your ID card to take the train.',
            'Di Tiongkok naik kereta harus membawa kartu identitas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '证',
          example: say(['这', '是', '我', '的', '学生', '证', '。'], 'This is my student card.', 'Ini kartu pelajar saya.'),
        },
        { kind: K.ChooseHanzi, word: '身份证', options: ['身份证', '证件', '签证'] },
        {
          kind: K.NewWord,
          word: '国籍',
          example: say(
            ['丽娜', '的', '国籍', '是', '印度尼西亚', '。'],
            "Rina's nationality is Indonesian.",
            'Kewarganegaraan Rina adalah Indonesia.',
          ),
        },
        { kind: K.ChooseMeaning, word: '国籍', options: ['国籍', '身份证', '原因'] },
        {
          kind: K.NewWord,
          word: '因此',
          example: say(
            ['他', '没有', '带', '护照', '，', '因此', '不', '能', '办', '签证', '。'],
            "He didn't bring his passport, so he couldn't apply for the visa.",
            'Ia tidak membawa paspor, oleh karena itu tidak bisa mengurus visa.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 331〕 （由于）……，因此……: so, therefore',
              id: '〔四级 331〕 （由于）……，因此……: oleh karena itu',
            },
            pattern: '（由于）+ reason，因此 + result',
            rule: {
              en: 'Put the reason first and the result after 因此 "therefore". 由于 at the start is optional. 因此 is more formal than 所以 and often appears in writing and at work.',
              id: 'Letakkan alasan di depan dan hasil setelah 因此 "oleh karena itu". 由于 di awal boleh dipakai atau tidak. 因此 lebih formal daripada 所以 dan sering muncul dalam tulisan dan pekerjaan.',
            },
            examples: [
              say(
                ['由于', '您', '没有', '带', '护照', '，', '因此', '不', '能', '办', '签证', '。'],
                "As you haven't brought your passport, you can't apply for the visa.",
                'Karena Anda tidak membawa paspor, Anda tidak bisa mengurus visa.',
              ),
              say(
                ['我', '很', '喜欢', '中国', '文化', '，', '因此', '来', '北京', '学习', '中文', '。'],
                'I really like Chinese culture, so I came to Beijing to study Chinese.',
                'Saya sangat suka budaya Tiongkok, oleh karena itu saya datang ke Beijing belajar bahasa Mandarin.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['由于', '他', '没有', '带', '证件', '，', '因此', '不', '能', '进去', '。'],
            "Because he didn't bring his ID, he can't go in.",
            'Karena ia tidak membawa dokumen identitas, ia tidak bisa masuk.',
          ),
          distractors: ['所以', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['请问', '，', '您', '的', '国籍', '是', '？'],
            'Excuse me, what is your nationality?',
            'Permisi, kewarganegaraan Anda apa?',
          ),
          options: [
            say(['我', '的', '身份证', '在', '家', '里', '。'], 'My ID card is at home.', 'Kartu identitas saya ada di rumah.'),
            say(['我', '是', '坐', '火车', '来', '的', '。'], 'I came by train.', 'Saya datang naik kereta.'),
            say(
              ['我', '的', '国籍', '是', '印度尼西亚', '。'],
              'My nationality is Indonesian.',
              'Kewarganegaraan saya Indonesia.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '国籍', options: ['guójí', 'guōjí', 'guójì'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '没有', '带', '证件', '，', '因此', '不', '能', '进去', '。'],
            "I didn't bring my ID, so I can't go in.",
            'Saya tidak membawa dokumen identitas, oleh karena itu tidak bisa masuk.',
          ),
        },
        { kind: K.Write, word: '证', char: '证' },
        { kind: K.Match, words: ['身份证', '证', '国籍', '因此'] },
      ],
    },
    {
      id: 'hsk4-u34-l3',
      title: { en: 'Something is broken', id: 'Ada yang rusak' },
      teaches: ['修', '修理', '不便'],
      exercises: [
        {
          kind: K.NewWord,
          word: '修',
          example: say(
            ['电脑', '坏', '了', '，', '谁', '会', '修', '？'],
            'The computer is broken. Who can fix it?',
            'Komputernya rusak, siapa yang bisa memperbaiki?',
          ),
        },
        {
          kind: K.NewWord,
          word: '修理',
          example: say(
            ['他们', '明天', '来', '修理', '空调', '。'],
            "They're coming tomorrow to repair the air conditioner.",
            'Besok mereka datang memperbaiki AC.',
          ),
        },
        { kind: K.Listen, word: '修理', options: ['修理', '休息', '学习'] },
        {
          kind: K.NewWord,
          word: '不便',
          example: say(
            ['电梯', '坏', '了', '，', '给', '大家', '带', '来', '了', '不便', '。'],
            'The lift broke down and caused everyone inconvenience.',
            'Liftnya rusak dan merepotkan semua orang.',
          ),
        },
        { kind: K.ChooseMeaning, word: '不便', options: ['不便', '修理', '原因'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 289〕 还X呢: and you call yourself X!', id: '〔四级 289〕 还X呢: katanya X!' },
            pattern: '还 + noun (+ 呢)，complaint',
            rule: {
              en: 'Put 还 before a noun and 呢 after it to say someone or something does not live up to its name: 还大公司呢，服务这么差 "Call yourselves a big company? The service is this bad!" It is a strong, unhappy way of speaking.',
              id: 'Letakkan 还 sebelum kata benda dan 呢 sesudahnya untuk mengatakan seseorang atau sesuatu tidak sesuai namanya: 还大公司呢，服务这么差 "Katanya perusahaan besar, layanannya seburuk ini!" Ini cara bicara yang keras dan tidak senang.',
            },
            examples: [
              say(
                ['还', '大', '公司', '呢', '，', '电脑', '坏', '了', '三', '天', '都', '没有', '人', '修', '。'],
                'Call this a big company? The computer has been broken for three days and nobody has fixed it.',
                'Katanya perusahaan besar, komputer rusak tiga hari tidak ada yang memperbaiki.',
              ),
              say(
                ['还', '经理', '呢', '，', '这个', '问题', '都', '不', '知道', '。'],
                "And he calls himself a manager — he doesn't even know this.",
                'Katanya manajer, masalah ini saja tidak tahu.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['还', '大', '公司', '呢', '，', '服务', '这么', '差', '。'],
            'Call this a big company? The service is so bad.',
            'Katanya perusahaan besar, layanannya seburuk ini.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我', '的', '电脑', '坏', '了', '。'], 'My computer is broken.', 'Komputer saya rusak.'),
          options: [
            say(
              ['别', '着急', '，', '我', '帮', '你', '找', '人', '修理', '。'],
              "Don't worry, I'll find someone to repair it for you.",
              'Jangan cemas, saya carikan orang untuk memperbaikinya.',
            ),
            say(['我', '的', '国籍', '是', '中国', '。'], 'My nationality is Chinese.', 'Kewarganegaraan saya Tiongkok.'),
            say(['我', '明天', '去', '使馆', '。'], "I'm going to the embassy tomorrow.", 'Besok saya ke kedutaan.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '修理', options: ['xiūlǐ', 'xiúlǐ', 'xiūlí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['电脑', '坏', '了', '，', '给', '您', '带', '来', '了', '不便', '。'],
            'The computer broke down and caused you inconvenience.',
            'Komputernya rusak dan merepotkan Anda.',
          ),
        },
        { kind: K.Write, word: '修', char: '修' },
        { kind: K.Match, words: ['修', '修理', '不便', '证件', '国籍'] },
      ],
    },
    {
      id: 'hsk4-u34-l4',
      title: { en: 'Explaining to a customer', id: 'Menjelaskan kepada pelanggan' },
      teaches: ['解释', '保证', '加上'],
      exercises: [
        {
          kind: K.NewWord,
          word: '解释',
          example: say(
            ['丽娜', '给', '顾客', '解释', '了', '原因', '。'],
            'Rina explained the reason to the customer.',
            'Rina menjelaskan alasannya kepada pelanggan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '保证',
          example: say(
            ['我', '保证', '明天', '给', '您', '修', '好', '。'],
            'I promise to have it fixed for you tomorrow.',
            'Saya jamin besok sudah diperbaiki untuk Anda.',
          ),
        },
        { kind: K.ChooseHanzi, word: '保证', options: ['保证', '解释', '加上'] },
        {
          kind: K.NewWord,
          word: '加上',
          example: say(
            ['今天', '下雨', '，', '加上', '路上', '车', '多', '，', '他', '来', '晚', '了', '。'],
            'It rained today, and on top of that the roads were busy, so he was late.',
            'Hari ini hujan, ditambah jalanan ramai, jadi ia terlambat.',
          ),
        },
        { kind: K.Listen, word: '解释', options: ['解释', '介绍', '节日'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 265〕 Linking words: 由于、因此、加上', id: '〔四级 265〕 Kata penghubung: 由于、因此、加上' },
            pattern: '由于 A，B；A，因此 B；A，加上 B，C',
            rule: {
              en: 'These words link clauses in more formal speech. 由于 gives the reason; 因此 gives the result; 加上 adds one more reason ("on top of that") before the result.',
              id: 'Kata-kata ini menghubungkan klausa dalam bahasa yang lebih formal. 由于 memberi alasan; 因此 memberi hasil; 加上 menambah satu alasan lagi ("ditambah lagi") sebelum hasil.',
            },
            examples: [
              say(
                ['由于', '去', '晚', '了', '，', '我们', '没有', '买', '到', '票', '。'],
                "Because we went late, we didn't get tickets.",
                'Karena datang terlambat, kami tidak dapat tiket.',
              ),
              say(
                ['工作', '很', '忙', '，', '加上', '要', '学', '中文', '，', '她', '每', '天', '都', '很', '累', '。'],
                'Work is busy, and on top of that she studies Chinese, so she is tired every day.',
                'Pekerjaan sibuk, ditambah harus belajar bahasa Mandarin, setiap hari ia lelah.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '保证', '下', '次', '不', '会', '这样', '了', '。'],
            "I promise it won't happen again.",
            'Saya janji lain kali tidak akan begini lagi.',
          ),
          distractors: ['吗', '因此'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你们', '的', '服务', '太', '差', '了', '！'],
            'Your service is terrible!',
            'Layanan kalian buruk sekali!',
          ),
          options: [
            say(
              ['对不起', '，', '我', '给', '您', '解释', '一下', '原因', '。'],
              "I'm sorry. Let me explain the reason to you.",
              'Maaf, saya jelaskan alasannya kepada Anda.',
            ),
            say(['我', '的', '学生', '证', '在', '这儿', '。'], 'My student card is here.', 'Kartu pelajar saya di sini.'),
            say(['谢谢', '，', '我', '很', '满意', '。'], "Thank you, I'm very satisfied.", 'Terima kasih, saya sangat puas.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '保证', options: ['bǎozhèng', 'bàozhèng', 'bǎozhēng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['对不起', '，', '我', '给', '您', '解释', '一下', '原因', '。'],
            "I'm sorry. Let me explain the reason to you.",
            'Maaf, saya jelaskan alasannya kepada Anda.',
          ),
        },
        { kind: K.Write, word: '解释', char: '解' },
        { kind: K.Match, words: ['解释', '保证', '加上', '修理', '不便'] },
      ],
    },
    {
      id: 'hsk4-u34-review',
      title: { en: 'Review: sorting it out', id: 'Ulasan: menyelesaikan masalah' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '签证', options: ['签证', '身份证', '使馆'] },
        { kind: K.ChooseHanzi, word: '原因', options: ['原因', '由于', '因此'] },
        { kind: K.Listen, word: '保证', options: ['保证', '报纸', '包子'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '上',
              '个',
              '星期',
              '，',
              '一',
              '位',
              '顾客',
              '打电话',
              '说',
              '，',
              '公司',
              '送',
              '的',
              '东西',
              '坏',
              '了',
              '。',
              '丽娜',
              '先',
              '向',
              '他',
              '道歉',
              '，',
              '然后',
              '解释',
              '了',
              '原因',
              '。',
              '由于',
              '天气',
              '不',
              '好',
              '，',
              '加上',
              '路',
              '很',
              '远',
              '，',
              '东西',
              '在',
              '路上',
              '坏',
              '了',
              '。',
              '她',
              '保证',
              '马上',
              '给',
              '他',
              '换',
              '新',
              '的',
              '，',
              '顾客',
              '很',
              '满意',
              '。',
              '东西',
              '为什么',
              '坏',
              '了',
              '？',
            ],
            'Last week a customer phoned to say the goods the company sent were broken. Rina first apologised to him and then explained the reason: because the weather was bad and the road was long, the goods broke on the way. She promised to replace them with new ones right away, and the customer was satisfied. Why did the goods break?',
            'Minggu lalu seorang pelanggan menelepon dan berkata barang yang dikirim perusahaan rusak. Rina pertama meminta maaf, lalu menjelaskan alasannya: karena cuaca buruk dan perjalanannya jauh, barangnya rusak di jalan. Ia berjanji segera menggantinya dengan yang baru, dan pelanggan merasa puas. Kenapa barangnya rusak?',
          ),
          options: [
            say(
              ['由于', '丽娜', '没有', '带', '证件', '。'],
              "Because Rina didn't bring her ID.",
              'Karena Rina tidak membawa dokumen identitas.',
            ),
            say(
              ['由于', '天气', '不', '好', '，', '加上', '路', '很', '远', '。'],
              'Because the weather was bad and the road was long.',
              'Karena cuaca buruk dan perjalanannya jauh.',
            ),
            say(['由于', '顾客', '不', '满意', '。'], "Because the customer wasn't satisfied.", 'Karena pelanggan tidak puas.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['由于', '电脑', '坏', '了', '，', '因此', '今天', '不', '能', '办', '。'],
            "Because the computer is broken, it can't be done today.",
            'Karena komputernya rusak, oleh karena itu hari ini tidak bisa diurus.',
          ),
          distractors: ['所以', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['去', '使馆', '办', '签证', '要', '带', '什么', '？'],
            'What do you need to bring to the embassy for a visa?',
            'Apa yang harus dibawa ke kedutaan untuk mengurus visa?',
          ),
          options: [
            say(['要', '带', '护照', '和', '照片', '。'], 'Your passport and photos.', 'Paspor dan foto.'),
            say(
              ['我', '保证', '明天', '修', '好', '。'],
              "I promise it'll be fixed tomorrow.",
              'Saya jamin besok sudah diperbaiki.',
            ),
            say(['由于', '下雨', '。'], 'Because of the rain.', 'Karena hujan.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '解释', options: ['jiěshì', 'jiēshì', 'jiěshí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['给', '您', '带', '来', '了', '不便', '，', '真', '对不起', '。'],
            "We're really sorry for the inconvenience.",
            'Mohon maaf sekali atas ketidaknyamanannya.',
          ),
        },
        { kind: K.Write, word: '原因', char: '因' },
        { kind: K.Match, words: ['签证', '身份证', '解释', '保证', '原因'] },
      ],
    },
  ],
};
