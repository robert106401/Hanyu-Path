import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** ARTICLE is the text "Healthy habits for office workers". */
const ARTICLE: Passage = {
  title: { en: 'Healthy habits for office workers', id: 'Kebiasaan sehat untuk pekerja kantor' },
  lines: [
    {
      sentence: say(
        ['很', '多', '年轻', '人', '工作', '忙碌', '，', '时常', '熬夜', '，', '饮食', '也', '不', '太', '健康', '。'],
        'Many young people are busy at work, often stay up late and eat poorly.',
        'Banyak anak muda sibuk bekerja, sering begadang, dan pola makannya kurang sehat.',
      ),
    },
    {
      sentence: say(
        ['他们', '通常', '觉得', '自己', '年轻', '，', '身体', '没有', '问题', '。'],
        'They usually think they are young and their bodies are fine.',
        'Mereka biasanya merasa masih muda dan tubuhnya baik-baik saja.',
      ),
    },
    {
      sentence: say(
        [
          '其实',
          '，',
          '长',
          '时间',
          '没',
          '日',
          '没',
          '夜',
          '地',
          '工作',
          '，',
          '对',
          '身体',
          '的',
          '影响',
          '相当',
          '大',
          '。',
        ],
        'In fact, working day and night for a long time is very bad for the body.',
        'Sebenarnya, bekerja siang malam dalam waktu lama sangat merugikan tubuh.',
      ),
    },
    {
      sentence: say(
        [
          '睡',
          '得',
          '太',
          '少',
          '，',
          '人',
          '的',
          '脸色',
          '会',
          '变',
          '差',
          '，',
          '也',
          '比较',
          '容易',
          '得_get',
          '流感',
          '。',
        ],
        'With too little sleep your complexion gets worse and you catch flu more easily.',
        'Kurang tidur membuat wajah pucat dan lebih mudah terkena flu.',
      ),
    },
    {
      sentence: say(
        ['那么', '，', '怎样', '才', '能', '保持', '健康', '呢', '？'],
        'So how can we stay healthy?',
        'Lalu, bagaimana cara menjaga kesehatan?',
      ),
    },
    {
      sentence: say(
        [
          '第',
          '一',
          '，',
          '要',
          '有',
          '充足',
          '的',
          '睡觉',
          '时间',
          '，',
          '晚上',
          '最好',
          '十',
          '一',
          '点',
          '以前',
          '上',
          '床',
          '。',
        ],
        'First, get enough sleep; ideally go to bed before eleven.',
        'Pertama, tidur yang cukup; sebaiknya naik ke tempat tidur sebelum pukul sebelas.',
      ),
    },
    {
      sentence: say(
        [
          '第',
          '二',
          '，',
          '饮食',
          '要',
          '有',
          '营养',
          '，',
          '多',
          '吃',
          '水果',
          '，',
          '少',
          '喝',
          '甜',
          '的',
          '饮料',
          '。',
        ],
        'Second, eat nutritiously: more fruit, fewer sweet drinks.',
        'Kedua, makan bergizi: lebih banyak buah, kurangi minuman manis.',
      ),
    },
    {
      sentence: say(
        [
          '第',
          '三',
          '，',
          '每',
          '个',
          '星期',
          '抽',
          '时间',
          '运动',
          '三',
          '次',
          '，',
          '户外',
          '运动',
          '效果',
          '格外',
          '好',
          '。',
        ],
        'Third, find time to exercise three times a week; outdoor exercise works especially well.',
        'Ketiga, luangkan waktu berolahraga tiga kali seminggu; olahraga di luar ruangan sangat baik.',
      ),
    },
    {
      sentence: say(
        ['运动', '不要', '太', '累', '，', '否则', '容易', '受伤', '。'],
        "Don't wear yourself out exercising, or you may get hurt.",
        'Jangan berolahraga sampai terlalu lelah, nanti mudah cedera.',
      ),
    },
    {
      sentence: say(
        ['第', '四', '，', '要', '定期', '检查', '身体', '，', '这样', '可以', '预防', '疾病', '。'],
        'Fourth, have regular check-ups so you can prevent illness.',
        'Keempat, periksa kesehatan secara rutin agar bisa mencegah penyakit.',
      ),
    },
    {
      sentence: say(
        ['如果', '身体', '不', '舒服', '，', '不要', '觉得', '不要紧', '，', '应该', '尽快', '去', '医院', '。'],
        "If you feel unwell, don't think it doesn't matter; go to hospital soon.",
        'Jika merasa tidak enak badan, jangan anggap remeh; segera ke rumah sakit.',
      ),
    },
    {
      sentence: say(
        ['健康', '是', '一切', '的', '基础', '，', '希望', '大家', '都', '能', '养成', '好', '习惯', '。'],
        'Health is the basis of everything; I hope everyone can form good habits.',
        'Kesehatan adalah dasar dari segalanya; semoga semua bisa membentuk kebiasaan baik.',
      ),
    },
  ],
};

/** CLINIC is the text "At the clinic". */
const CLINIC: Passage = {
  title: { en: 'At the clinic', id: 'Di klinik' },
  lines: [
    {
      speaker: Character.Staff,
      sentence: say(
        ['你好', '，', '请问', '你', '是', '来', '看', '门诊', '的', '吗', '？'],
        'Hello, are you here for the outpatient clinic?',
        'Halo, Anda mau berobat jalan?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['是', '的', '，', '我', '已经', '在', '网上', '预约', '了', '，', '九', '点', '半', '。'],
        "Yes, I've booked online for half past nine.",
        'Ya, saya sudah membuat janji online, jam setengah sepuluh.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['好', '的', '，', '请', '先', '在', '这里', '挂号', '。', '你', '哪里', '不', '舒服', '？'],
        "OK, please register here first. What's wrong?",
        'Baik, silakan daftar di sini dulu. Apa keluhannya?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '的', '胃', '疼', '了', '两', '天', '了', '，', '晚上', '也', '睡', '不', '好', '。'],
        "My stomach has hurt for two days, and I can't sleep well at night.",
        'Perut saya sakit sudah dua hari, malam juga tidak bisa tidur nyenyak.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['最近', '饮食', '怎么样', '？', '有', '没有', '经常', '熬夜', '？'],
        'How has your diet been? Have you been staying up late?',
        'Bagaimana pola makan Anda akhir-akhir ini? Sering begadang?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['工作', '很', '忙', '，', '我', '时常', '不', '吃', '早饭', '，', '还', '喝', '很', '多', '咖啡', '。'],
        "Work's busy. I often skip breakfast and drink a lot of coffee.",
        'Pekerjaan sibuk. Saya sering tidak sarapan dan banyak minum kopi.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['你', '对', '什么', '药物', '过敏', '吗', '？'],
        'Are you allergic to any medicine?',
        'Apakah Anda alergi obat tertentu?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['没有', '。', '医生', '，', '病情', '严重', '吗', '？'],
        'No. Doctor, is it serious?',
        'Tidak. Dok, apakah parah?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        [
          '别',
          '担心',
          '，',
          '不要紧',
          '。',
          '医生',
          '诊断',
          '以后',
          '会',
          '给',
          '你',
          '开',
          '药',
          '，',
          '按时',
          '吃',
          '很',
          '快',
          '就',
          '会',
          '好转',
          '。',
        ],
        "Don't worry, it's not serious. After the diagnosis the doctor will prescribe medicine; take it on time and you'll soon get better.",
        'Jangan khawatir, tidak apa-apa. Setelah diagnosis, dokter akan memberi resep; minum tepat waktu dan Anda akan segera membaik.',
      ),
    },
  ],
};

/** GROUP is the text "The fitness group". */
const GROUP: Passage = {
  title: { en: 'The fitness group', id: 'Kelompok kebugaran' },
  lines: [
    {
      sentence: say(
        [
          '丽娜',
          '的',
          '同事',
          '们',
          '时常',
          '加班',
          '，',
          '很',
          '多',
          '人',
          '都',
          '没',
          '日',
          '没',
          '夜',
          '地',
          '工作',
          '。',
        ],
        "Rina's colleagues often work overtime, many of them day and night.",
        'Rekan-rekan Rina sering lembur, banyak yang bekerja siang malam.',
      ),
    },
    {
      sentence: say(
        ['有', '一', '位', '同事', '突然', '胃', '疼', '，', '被', '送', '到', '了', '急诊', '。'],
        'One colleague suddenly had stomach pain and was taken to the emergency room.',
        'Seorang rekan tiba-tiba sakit perut dan dibawa ke UGD.',
      ),
    },
    {
      sentence: say(
        ['大家', '这', '才', '明白', '，', '健康', '比', '工作', '还', '重要', '。'],
        'Only then did everyone realise health matters more than work.',
        'Baru saat itu semua sadar kesehatan lebih penting daripada pekerjaan.',
      ),
    },
    {
      sentence: say(
        [
          '丽娜',
          '找',
          '了',
          '几',
          '个',
          '同事',
          '，',
          '一起',
          '参加',
          '健身',
          '小组',
          '，',
          '每',
          '个',
          '星期',
          '定期',
          '运动',
          '。',
        ],
        'Rina got some colleagues to join a fitness group, and they exercise regularly each week.',
        'Rina mengajak beberapa rekan ikut kelompok kebugaran, dan mereka berolahraga rutin setiap minggu.',
      ),
    },
    {
      sentence: say(
        ['两', '个', '月', '以后', '，', '大家', '的', '脸色', '都', '好多', '了', '。'],
        'Two months later, everyone looked much healthier.',
        'Dua bulan kemudian, wajah semua orang tampak jauh lebih segar.',
      ),
    },
  ],
};

/**
 * HSK5_UNIT5 is about healthy living: staying up late, diet, exercise and seeing
 * a doctor. Rina's colleagues start a fitness group. The main text is a
 * popular-science article; it uses 2025 levels 1–4, HSK 5 units 1–4 and this
 * unit's level-5 words only.
 * Grammar: 〔五级 344〕 过于、相当、较、格外、极其, 〔五级 346〕 通常、时常、老是 and 〔五级 362〕 没A没B. All text is original.
 */
export const HSK5_UNIT5: Unit = {
  id: 'hsk5-u5',
  level: 5,
  title: { en: 'Healthy living', id: 'Hidup sehat' },
  scene: {
    en: 'Rina and her colleagues stop staying up late and start a fitness group',
    id: 'Rina dan rekan-rekannya berhenti begadang dan membentuk kelompok kebugaran',
  },
  goal: {
    en: 'I can talk about healthy habits and exercise, and describe symptoms and treatment.',
    id: 'Saya bisa membicarakan kebiasaan sehat dan olahraga, serta menjelaskan gejala dan pengobatan.',
  },
  emblem: '健康',
  lessons: [
    {
      id: 'hsk5-u5-l1',
      title: { en: 'Late nights and good habits', id: 'Begadang dan kebiasaan baik' },
      teaches: ['熬夜', '闹钟', '从不', '通常', '时常', '保持', '饮食', '营养', '充足', '减肥', '身材', '脸色'],
      exercises: [
        {
          kind: K.NewWord,
          word: '熬夜',
          example: say(
            ['为了', '完成', '任务', '，', '她', '昨天', '熬夜', '了', '。'],
            'She stayed up late yesterday to finish the task.',
            'Dia begadang kemarin untuk menyelesaikan tugas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '闹钟',
          example: say(
            ['她', '每', '天', '早上', '六', '点', '的', '闹钟', '一', '响', '就', '起床', '。'],
            "She gets up as soon as her six o'clock alarm rings.",
            'Dia bangun begitu jam weker pukul enam berbunyi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '从不',
          example: say(
            ['李明', '从不', '熬夜', '。'],
            'Li Ming never stays up late.',
            'Li Ming tidak pernah begadang.',
          ),
        },
        { kind: K.ChooseMeaning, word: '熬夜', options: ['熬夜', '加班', '睡觉'] },
        {
          kind: K.NewWord,
          word: '通常',
          example: say(
            ['她', '通常', '七', '点', '吃', '早饭', '。'],
            'She usually has breakfast at seven.',
            'Dia biasanya sarapan jam tujuh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '时常',
          example: say(
            ['工作', '忙', '的', '时候', '，', '她', '时常', '忘', '了', '吃', '午饭', '。'],
            'When work is busy she often forgets lunch.',
            'Saat pekerjaan sibuk, dia sering lupa makan siang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '保持',
          example: say(
            ['每', '天', '运动', '可以', '保持', '身体', '健康', '。'],
            'Exercising every day keeps you healthy.',
            'Berolahraga setiap hari bisa menjaga kesehatan.',
          ),
          collocations: [say(['保持', '健康'], 'stay healthy', 'menjaga kesehatan')],
        },
        { kind: K.Listen, word: '通常', options: ['同意', '通知', '通常'] },
        {
          kind: K.NewWord,
          word: '饮食',
          example: say(
            ['健康', '的', '饮食', '非常', '重要', '。'],
            'A healthy diet is very important.',
            'Pola makan sehat sangat penting.',
          ),
        },
        {
          kind: K.NewWord,
          word: '营养',
          example: say(
            ['早饭', '要', '吃', '得', '有', '营养', '。'],
            'Breakfast should be nutritious.',
            'Sarapan harus bergizi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '充足',
          example: say(
            ['每', '天', '要', '有', '充足', '的', '睡觉', '时间', '。'],
            'You need enough sleep every day.',
            'Setiap hari harus cukup tidur.',
          ),
        },
        {
          kind: K.NewWord,
          word: '减肥',
          example: say(
            ['她', '想', '减肥', '，', '所以', '每', '天', '跑步', '。'],
            'She wants to lose weight, so she runs every day.',
            'Dia ingin menurunkan berat badan, jadi dia lari setiap hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '身材',
          example: say(
            ['经常', '运动', '的', '人', '身材', '都', '很', '好', '。'],
            'People who exercise often are in good shape.',
            'Orang yang sering berolahraga bentuk tubuhnya bagus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '脸色',
          example: say(
            ['你', '的', '脸色', '不', '太', '好', '，', '是', '不', '是', '熬夜', '了', '？'],
            "You don't look well. Did you stay up late?",
            'Wajahmu kurang segar, apa kamu begadang?',
          ),
        },
        { kind: K.ChooseMeaning, word: '营养', options: ['饮食', '身材', '营养'] },
        { kind: K.Listen, word: '脸色', options: ['脸色', '联系', '练习'] },
        {
          kind: K.Contrast,
          words: ['通常', '经常'],
          note: {
            en: '经常 says something happens often. 通常 says what is normal or usual in general, often with a time or condition: 我通常七点起床 "I normally get up at seven".',
            id: '经常 menyatakan sesuatu sering terjadi. 通常 menyatakan hal yang biasa atau umum, sering dengan waktu atau kondisi: 我通常七点起床 "Biasanya aku bangun jam tujuh".',
          },
          sentence: say(
            ['周末', '她', '通常', '在', '家', '休息', '。'],
            'At weekends she usually rests at home.',
            'Akhir pekan dia biasanya beristirahat di rumah.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['熬夜', '对', '身体', '不', '好', '，', '你', '要', '保持', '健康', '。'],
            'Staying up late is bad for you; you should stay healthy.',
            'Begadang tidak baik untuk tubuh; kamu harus menjaga kesehatan.',
          ),
          distractors: ['减肥', '时常'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '的', '早饭', '通常', '很', '有', '营养', '。'],
            'Her breakfast is usually very nutritious.',
            'Sarapannya biasanya sangat bergizi.',
          ),
          distractors: ['充足', '从不'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '昨天', '又', '熬夜', '了', '吧', '？'],
            'You stayed up late again yesterday, right?',
            'Kemarin kamu begadang lagi, ya?',
          ),
          options: [
            say(
              ['不', '，', '闹钟', '在', '桌子', '上', '。'],
              'No, the alarm clock is on the table.',
              'Tidak, jam wekernya di meja.',
            ),
            say(
              ['是', '啊', '，', '所以', '今天', '脸色', '不', '太', '好', '。'],
              "Yes, that's why I don't look great today.",
              'Iya, makanya hari ini wajahku kurang segar.',
            ),
            say(['是', '啊', '，', '我', '喜欢', '吃', '水果', '。'], 'Yes, I like fruit.', 'Iya, aku suka buah.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['闹钟', '从不', '充足', '减肥'] },
      ],
    },
    {
      id: 'hsk5-u5-l2',
      title: { en: 'Making time to exercise', id: 'Meluangkan waktu berolahraga' },
      teaches: ['户外', '休闲', '池', '抽', '定期', '保', '避免', '预防', '格外', '相当', '较', '极其'],
      exercises: [
        {
          kind: K.NewWord,
          word: '户外',
          example: say(
            ['周末', '她', '喜欢', '做', '户外', '运动', '。'],
            'At weekends she likes outdoor exercise.',
            'Akhir pekan dia suka berolahraga di luar ruangan.',
          ),
          collocations: [say(['户外', '运动'], 'outdoor exercise', 'olahraga luar ruangan')],
        },
        {
          kind: K.NewWord,
          word: '休闲',
          example: say(
            ['下班', '以后', '是', '她', '的', '休闲', '时间', '。'],
            'After work is her leisure time.',
            'Setelah kerja adalah waktu santainya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '池',
          example: say(
            ['公寓', '楼', '下', '有', '一', '个', '游泳', '池', '。'],
            'There is a swimming pool below the flats.',
            'Di bawah gedung apartemen ada kolam renang.',
          ),
        },
        { kind: K.ChooseMeaning, word: '户外', options: ['附近', '户外', '休闲'] },
        {
          kind: K.NewWord,
          word: '抽',
          example: say(
            ['工作', '再', '忙', '，', '也', '要', '抽', '时间', '运动', '。'],
            'However busy you are, make time to exercise.',
            'Sesibuk apa pun, luangkan waktu untuk berolahraga.',
          ),
          collocations: [say(['抽', '时间'], 'make time', 'meluangkan waktu')],
        },
        {
          kind: K.NewWord,
          word: '定期',
          example: say(
            ['她', '每', '个', '星期', '定期', '去', '游泳', '。'],
            'She goes swimming regularly every week.',
            'Dia rutin berenang setiap minggu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '保',
          example: say(
            ['每', '天', '运动', '，', '保', '你', '身体', '健康', '。'],
            'Exercise every day and I promise you will be healthy.',
            'Berolahraga setiap hari, dijamin tubuhmu sehat.',
          ),
        },
        { kind: K.Listen, word: '定期', options: ['电梯', '地铁', '定期'] },
        {
          kind: K.NewWord,
          word: '避免',
          example: say(
            ['运动', '前', '要', '准备', '好', '，', '避免', '受伤', '。'],
            'Warm up before exercising to avoid injury.',
            'Bersiaplah sebelum berolahraga untuk menghindari cedera.',
          ),
        },
        {
          kind: K.NewWord,
          word: '预防',
          example: say(
            ['多', '运动', '可以', '预防', '很', '多', '问题', '。'],
            'Exercising more can prevent many problems.',
            'Banyak berolahraga bisa mencegah banyak masalah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '格外',
          example: say(
            ['下', '过_guo', '雨', '以后', '，', '空气', '格外', '新鲜', '。'],
            'After the rain the air is especially fresh.',
            'Setelah hujan, udaranya sangat segar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '相当',
          example: say(
            ['这个', '游泳', '池', '相当', '大', '。'],
            'This swimming pool is quite big.',
            'Kolam renang ini cukup besar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '较',
          example: say(
            ['早上', '运动', '的', '人', '较', '多', '。'],
            'Relatively more people exercise in the morning.',
            'Orang yang berolahraga di pagi hari relatif lebih banyak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '极其',
          example: say(
            ['睡眠', '对', '健康', '极其', '重要', '。'],
            'Sleep is extremely important for health.',
            'Tidur sangat penting bagi kesehatan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '避免', options: ['选择', '避免', '预防'] },
        { kind: K.Listen, word: '极其', options: ['极其', '奇怪', '季节'] },
        {
          kind: K.Collocate,
          pairs: [
            ['抽', '时间'],
            ['避免', '受伤'],
            ['户外', '运动'],
            ['空气', '新鲜'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['周末', '我们', '抽', '时间', '去', '户外', '运动', '吧', '。'],
            "Let's make time for outdoor exercise at the weekend.",
            'Akhir pekan ayo luangkan waktu berolahraga di luar.',
          ),
          distractors: ['定期', '休闲'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这个', '游泳', '池', '的', '水', '格外', '干净', '。'],
            "This pool's water is especially clean.",
            'Air kolam renang ini sangat bersih.',
          ),
          distractors: ['相当', '保'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '一般', '什么', '时候', '运动', '？'],
            'When do you usually exercise?',
            'Kamu biasanya olahraga kapan?',
          ),
          options: [
            say(['游泳', '池', '在', '北京', '。'], 'The pool is in Beijing.', 'Kolam renangnya di Beijing.'),
            say(
              ['每', '个', '星期', '定期', '去', '游泳', '两', '次', '。'],
              'I go swimming twice a week regularly.',
              'Aku rutin berenang dua kali seminggu.',
            ),
            say(['我', '喜欢', '吃', '面包', '。'], 'I like bread.', 'Aku suka roti.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['保', '预防', '较', '极其'] },
      ],
    },
    {
      id: 'hsk5-u5-l3',
      title: { en: 'Seeing a doctor', id: 'Berobat ke dokter' },
      teaches: ['挂号', '预约', '门诊', '急诊', '诊断', '病情', '疾病', '流感', '着凉', '过敏', '胃', '嘴巴'],
      exercises: [
        {
          kind: K.NewWord,
          word: '挂号',
          example: say(
            ['看病', '以前', '要', '先', '挂号', '。'],
            'You must register before seeing the doctor.',
            'Sebelum berobat harus mendaftar dulu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '预约',
          example: say(
            ['她', '在', '网上', '预约', '了', '医生', '。'],
            'She booked a doctor online.',
            'Dia membuat janji dengan dokter secara online.',
          ),
        },
        {
          kind: K.NewWord,
          word: '门诊',
          example: say(
            ['医院', '的', '门诊', '早上', '八', '点', '开', '门', '。'],
            'The outpatient clinic opens at eight in the morning.',
            'Poliklinik rumah sakit buka jam delapan pagi.',
          ),
        },
        { kind: K.ChooseMeaning, word: '预约', options: ['预约', '挂号', '参加'] },
        {
          kind: K.NewWord,
          word: '急诊',
          example: say(
            ['晚上', '不', '舒服', '，', '只能', '去', '急诊', '。'],
            'If you feel ill at night, you can only go to emergency.',
            'Kalau sakit malam hari, hanya bisa ke UGD.',
          ),
        },
        {
          kind: K.NewWord,
          word: '诊断',
          example: say(
            ['医生', '的', '诊断', '是', '胃', '有', '问题', '。'],
            "The doctor's diagnosis is a stomach problem.",
            'Diagnosis dokter adalah masalah lambung.',
          ),
        },
        {
          kind: K.NewWord,
          word: '病情',
          example: say(
            ['她', '的', '病情', '不', '太', '严重', '。'],
            'Her illness is not very serious.',
            'Kondisi penyakitnya tidak terlalu parah.',
          ),
        },
        { kind: K.Listen, word: '急诊', options: ['记者', '机场', '急诊'] },
        {
          kind: K.NewWord,
          word: '疾病',
          example: say(
            ['很', '多', '疾病', '是', '可以', '预防', '的', '。'],
            'Many diseases can be prevented.',
            'Banyak penyakit bisa dicegah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '流感',
          example: say(
            ['最近', '得_get', '流感', '的', '人', '很', '多', '。'],
            'Many people have caught flu lately.',
            'Akhir-akhir ini banyak orang terkena flu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '着凉',
          example: say(
            ['晚上', '空调', '开', '得', '太', '低', '，', '她', '着凉', '了', '。'],
            'The air conditioner was too cold at night, and she caught a chill.',
            'AC malam terlalu dingin, dia masuk angin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '过敏',
          example: say(
            ['她', '对', '海', '里', '的', '鱼', '过敏', '。'],
            'She is allergic to sea fish.',
            'Dia alergi ikan laut.',
          ),
        },
        {
          kind: K.NewWord,
          word: '胃',
          example: say(
            ['不', '吃', '早饭', '对', '胃', '不', '好', '。'],
            'Skipping breakfast is bad for your stomach.',
            'Tidak sarapan tidak baik untuk lambung.',
          ),
        },
        {
          kind: K.NewWord,
          word: '嘴巴',
          example: say(
            ['医生', '让', '她', '把', '嘴巴', '张', '开', '。'],
            'The doctor asked her to open her mouth.',
            'Dokter memintanya membuka mulut.',
          ),
        },
        { kind: K.ChooseMeaning, word: '流感', options: ['过敏', '流感', '着凉'] },
        { kind: K.Listen, word: '胃', options: ['胃', '会', '美'] },
        {
          kind: K.Contrast,
          words: ['门诊', '急诊'],
          note: {
            en: '门诊 is the normal outpatient clinic: you register and see a doctor during the day. 急诊 is the emergency department for sudden, serious problems, open day and night.',
            id: '门诊 adalah poliklinik biasa: daftar lalu bertemu dokter di siang hari. 急诊 adalah unit gawat darurat untuk masalah mendadak dan serius, buka siang malam.',
          },
          sentence: say(
            ['半夜', '胃', '疼', '得', '厉害', '，', '她', '去', '了', '急诊', '。'],
            'Her stomach hurt badly in the middle of the night, so she went to emergency.',
            'Tengah malam perutnya sakit sekali, dia pergi ke UGD.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '要', '先', '挂号', '，', '然后', '去', '门诊', '。'],
            'Register first, then go to the clinic.',
            'Daftar dulu, lalu ke poliklinik.',
          ),
          distractors: ['预约', '诊断'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['医生', '说', '她', '的', '病情', '不', '严重', '。'],
            "The doctor said her illness isn't serious.",
            'Dokter bilang kondisinya tidak parah.',
          ),
          distractors: ['疾病', '流感'],
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(
            ['你', '对', '什么', '药', '过敏', '吗', '？'],
            'Are you allergic to any medicine?',
            'Apakah Anda alergi obat tertentu?',
          ),
          options: [
            say(
              ['不', '过敏', '，', '什么', '药', '都', '可以', '吃', '。'],
              'No, I can take any medicine.',
              'Tidak, obat apa pun bisa.',
            ),
            say(['我', '住', '在', '二', '单元', '。'], 'I live in Entrance 2.', 'Saya tinggal di unit 2.'),
            say(
              ['我', '已经', '吃', '过_guo', '午饭', '了', '。'],
              "I've already had lunch.",
              'Saya sudah makan siang.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['挂号', '疾病', '胃', '嘴巴'] },
      ],
    },
    {
      id: 'hsk5-u5-l4',
      title: { en: 'Treatment and recovery', id: 'Pengobatan dan pemulihan' },
      teaches: ['治', '治疗', '手术', '抢救', '病房', '药品', '药物', '疼痛', '手指', '好转', '恢复', '不要紧'],
      exercises: [
        {
          kind: K.NewWord,
          word: '治',
          example: say(
            ['这', '种', '药', '能', '治', '胃', '疼', '。'],
            'This medicine can treat stomach pain.',
            'Obat ini bisa mengobati sakit perut.',
          ),
        },
        {
          kind: K.NewWord,
          word: '治疗',
          example: say(
            ['经过', '治疗', '，', '她', '的', '病', '好', '了', '。'],
            'After treatment she got well.',
            'Setelah pengobatan, dia sembuh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '手术',
          example: say(
            ['医生', '给', '他', '做', '了', '一', '个', '小', '手术', '。'],
            'The doctor did a small operation on him.',
            'Dokter melakukan operasi kecil padanya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '手术', options: ['检查', '手术', '治疗'] },
        {
          kind: K.NewWord,
          word: '抢救',
          example: say(
            ['医生', '们', '正在', '抢救', '病人', '。'],
            'The doctors are giving the patient emergency treatment.',
            'Para dokter sedang menyelamatkan pasien.',
          ),
        },
        {
          kind: K.NewWord,
          word: '病房',
          example: say(['病房', '里', '很', '安静', '。'], 'The ward is very quiet.', 'Bangsal itu sangat tenang.'),
        },
        {
          kind: K.NewWord,
          word: '药品',
          example: say(
            ['药品', '要', '放', '在', '孩子', '拿', '不', '到', '的', '地方', '。'],
            "Keep medicines where children can't reach them.",
            'Simpan obat-obatan di tempat yang tidak terjangkau anak.',
          ),
        },
        { kind: K.Listen, word: '病房', options: ['病房', '冰箱', '平常'] },
        {
          kind: K.NewWord,
          word: '药物',
          example: say(
            ['有的', '人', '对', '这', '种', '药物', '过敏', '。'],
            'Some people are allergic to this medication.',
            'Sebagian orang alergi terhadap obat ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '疼痛',
          example: say(
            ['吃', '了', '药', '以后', '，', '疼痛', '好多', '了', '。'],
            'After the medicine, the pain is much better.',
            'Setelah minum obat, rasa sakitnya jauh berkurang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '手指',
          example: say(
            ['她', '做饭', '的', '时候', '手指', '受伤', '了', '。'],
            'She hurt her finger while cooking.',
            'Dia melukai jarinya saat memasak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '好转',
          example: say(
            ['经过', '治疗', '，', '病情', '渐渐', '好转', '了', '。'],
            'After treatment, the illness gradually got better.',
            'Setelah pengobatan, kondisinya perlahan membaik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '恢复',
          example: say(
            ['手术', '以后', '要', '好好', '休息', '，', '才', '能', '恢复', '。'],
            'After an operation you must rest well to recover.',
            'Setelah operasi harus istirahat baik-baik supaya pulih.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不要紧',
          example: say(
            ['只是', '着凉', '了', '，', '不要紧', '。'],
            "It's just a chill, nothing serious.",
            'Hanya masuk angin, tidak apa-apa.',
          ),
        },
        { kind: K.ChooseMeaning, word: '好转', options: ['恢复', '发展', '好转'] },
        { kind: K.Listen, word: '恢复', options: ['回复', '会议', '恢复'] },
        {
          kind: K.Contrast,
          words: ['好转', '恢复'],
          note: {
            en: '好转 means a situation or illness starts to get better. 恢复 means getting back to the normal state you had before: 恢复健康 "recover your health".',
            id: '好转 berarti keadaan atau penyakit mulai membaik. 恢复 berarti kembali ke keadaan normal seperti sebelumnya: 恢复健康 "pulih".',
          },
          sentence: say(
            ['休息', '了', '一', '个', '月', '，', '她', '已经', '恢复', '健康', '了', '。'],
            "After a month's rest she has fully recovered.",
            'Setelah istirahat sebulan, dia sudah pulih.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['经过', '治疗', '，', '他', '的', '病情', '好转', '了', '。'],
            'After treatment his illness improved.',
            'Setelah pengobatan, kondisinya membaik.',
          ),
          distractors: ['手术', '恢复'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['医生', '正在', '病房', '里', '抢救', '病人', '。'],
            'The doctors are saving a patient in the ward.',
            'Dokter sedang menyelamatkan pasien di bangsal.',
          ),
          distractors: ['药物', '治'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['听说', '你', '病', '了', '，', '现在', '怎么样', '？'],
            'I heard you were ill. How are you now?',
            'Kudengar kamu sakit, sekarang bagaimana?',
          ),
          options: [
            say(
              ['不要紧', '，', '已经', '好转', '了', '。'],
              "Nothing serious, I'm already better.",
              'Tidak apa-apa, sudah membaik.',
            ),
            say(
              ['我', '明天', '去', '超市', '。'],
              "I'm going to the supermarket tomorrow.",
              'Besok aku ke supermarket.',
            ),
            say(['医生', '很', '年轻', '。'], 'The doctor is young.', 'Dokternya masih muda.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['药品', '疼痛', '手指', '不要紧'] },
      ],
    },
    {
      id: 'hsk5-u5-l5',
      title: { en: 'Reading: healthy habits', id: 'Membaca: kebiasaan sehat' },
      teaches: ['没'],
      exercises: [
        { kind: K.Study, passage: ARTICLE },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 344〕 Degree adverbs: 相当, 较, 格外, 极其',
              id: '〔五级 344〕 Kata keterangan derajat: 相当, 较, 格外, 极其',
            },
            pattern: '相当 / 较 / 格外 / 极其 + 形容词',
            rule: {
              en: 'These adverbs go before an adjective and say how much: 相当 "quite, fairly", 较 "relatively" (formal, like 比较), 格外 "especially, unusually", 极其 "extremely" (formal).',
              id: 'Kata keterangan ini diletakkan sebelum kata sifat dan menunjukkan derajat: 相当 "cukup", 较 "relatif" (formal, seperti 比较), 格外 "sangat, luar biasa", 极其 "amat sangat" (formal).',
            },
            examples: [
              say(
                ['熬夜', '对', '身体', '的', '影响', '相当', '大', '。'],
                'Staying up late is quite bad for you.',
                'Begadang cukup merugikan tubuh.',
              ),
              say(
                ['户外', '运动', '的', '效果', '格外', '好', '。'],
                'Outdoor exercise works especially well.',
                'Olahraga di luar ruangan hasilnya sangat baik.',
              ),
              say(
                ['睡眠', '对', '健康', '极其', '重要', '。'],
                'Sleep is extremely important for health.',
                'Tidur amat sangat penting bagi kesehatan.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 346〕 通常, 时常, 老是: usually, often, always',
              id: '〔五级 346〕 通常, 时常, 老是: biasanya, sering, selalu',
            },
            pattern: '主语 + 通常 / 时常 / 老是 + 动词',
            rule: {
              en: '通常 "usually" tells what is normal. 时常 "often" is a bit formal. 老是 "always, keep on" is spoken and often complains about something.',
              id: '通常 "biasanya" menyatakan hal yang normal. 时常 "sering" agak formal. 老是 "selalu, terus-terusan" lisan dan sering bernada mengeluh.',
            },
            examples: [
              say(
                ['他们', '通常', '觉得', '自己', '年轻', '，', '身体', '没有', '问题', '。'],
                'They usually think they are young and fine.',
                'Mereka biasanya merasa masih muda dan sehat.',
              ),
              say(
                ['很', '多', '年轻', '人', '时常', '熬夜', '。'],
                'Many young people often stay up late.',
                'Banyak anak muda sering begadang.',
              ),
              say(
                ['你', '老是', '不', '吃', '早饭', '，', '胃', '怎么', '会', '好', '？'],
                'You keep skipping breakfast; how can your stomach be OK?',
                'Kamu selalu tidak sarapan, bagaimana lambungmu bisa baik?',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔五级 362〕 没A没B: without A or B', id: '〔五级 362〕 没A没B: tanpa A dan B' },
            pattern: '没 + A + 没 + B（+ 地 + 动词）',
            rule: {
              en: '没A没B puts 没 before two related one-syllable words to mean "without A or B", often "with no limit": 没日没夜 "day and night, non-stop", 没大没小 "with no respect for age".',
              id: '没A没B meletakkan 没 di depan dua kata bersuku satu yang berkaitan, berarti "tanpa A dan B", sering "tanpa batas": 没日没夜 "siang malam, tanpa henti", 没大没小 "tidak sopan pada yang lebih tua".',
            },
            examples: [
              say(
                [
                  '长',
                  '时间',
                  '没',
                  '日',
                  '没',
                  '夜',
                  '地',
                  '工作',
                  '，',
                  '对',
                  '身体',
                  '的',
                  '影响',
                  '相当',
                  '大',
                  '。',
                ],
                'Working day and night for a long time is very bad for you.',
                'Bekerja siang malam dalam waktu lama sangat merugikan tubuh.',
              ),
              say(
                ['这个', '孩子', '说话', '没', '大', '没', '小', '。'],
                'This child talks without respect for his elders.',
                'Anak ini bicara tidak sopan kepada yang lebih tua.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: ARTICLE,
          question: {
            prompt: say(
              ['很', '多', '年轻', '人', '通常', '觉得', '什么', '？'],
              'What do many young people usually think?',
              'Apa yang biasanya dipikirkan banyak anak muda?',
            ),
            options: [
              say(['运动', '很', '重要'], 'Exercise is important', 'Olahraga itu penting'),
              say(
                ['自己', '年轻', '，', '身体', '没有', '问题'],
                "They're young and their bodies are fine",
                'Mereka muda dan tubuhnya baik-baik saja',
              ),
              say(['工作', '太', '少'], "They don't have enough work", 'Pekerjaannya terlalu sedikit'),
              say(['应该', '多', '睡觉'], 'They should sleep more', 'Harus lebih banyak tidur'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: ARTICLE,
          question: {
            prompt: say(
              ['睡', '得', '太', '少', '会', '怎么样', '？'],
              'What happens if you sleep too little?',
              'Apa yang terjadi kalau kurang tidur?',
            ),
            options: [
              say(['工作', '更', '高效'], 'You work more efficiently', 'Kerja lebih efisien'),
              say(['饮食', '更', '有', '营养'], 'Your diet becomes more nutritious', 'Makan lebih bergizi'),
              say(
                ['脸色', '变', '差', '，', '容易', '得_get', '流感'],
                'You look worse and catch flu easily',
                'Wajah pucat dan mudah terkena flu',
              ),
              say(['身材', '变', '好'], 'Your figure improves', 'Bentuk tubuh membaik'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: ARTICLE,
          question: {
            prompt: say(
              ['文章', '说', '运动', '要', '注意', '什么', '？'],
              'What does the article say to watch out for when exercising?',
              'Apa yang perlu diperhatikan saat berolahraga menurut artikel?',
            ),
            options: [
              say(['不要', '去', '户外'], "Don't go outdoors", 'Jangan ke luar ruangan'),
              say(['不要', '太', '累'], "Don't overdo it", 'Jangan terlalu lelah'),
              say(
                ['每', '天', '都', '要', '去', '游泳', '池'],
                'Go to the pool every day',
                'Setiap hari harus ke kolam renang',
              ),
              say(['只_zhi', '在', '晚上', '运动'], 'Only exercise at night', 'Hanya berolahraga malam hari'),
            ],
            answer: 1,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: ARTICLE,
          question: {
            prompt: say(
              ['根据', '文章', '，', '下面', '哪个', '是', '对', '的', '？'],
              'According to the article, which is true?',
              'Menurut artikel, mana yang benar?',
            ),
            options: [
              say(
                ['不', '舒服', '的', '时候', '不用', '去', '医院'],
                "You needn't go to hospital when unwell",
                'Tidak perlu ke rumah sakit saat sakit',
              ),
              say(
                ['最好', '十', '二', '点', '以后', '睡觉'],
                'Best to sleep after twelve',
                'Sebaiknya tidur setelah pukul dua belas',
              ),
              say(['要', '多', '喝', '甜', '的', '饮料'], 'Drink more sweet drinks', 'Banyak minum minuman manis'),
              say(
                ['定期', '检查', '身体', '可以', '预防', '疾病'],
                'Regular check-ups can prevent disease',
                'Pemeriksaan rutin bisa mencegah penyakit',
              ),
            ],
            answer: 3,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              [
                '很',
                '多',
                '人',
                '工作',
                '忙碌',
                '，',
                '时常',
                '熬夜',
                '，',
                '这',
                '对',
                '身体',
                '的',
                '影响',
                '相当',
                '大',
                '。',
              ],
              'Many people are busy and often stay up late, which is quite bad for you.',
              'Banyak orang sibuk bekerja dan sering begadang, ini cukup merugikan tubuh.',
            ),
            say(
              ['我们', '要', '保持', '充足', '的', '睡觉', '时间', '，', '还', '要', '定期', '运动', '。'],
              'We should get enough sleep and exercise regularly.',
              'Kita harus cukup tidur dan berolahraga rutin.',
            ),
          ],
          gaps: [
            { line: 0, index: 6, options: ['格外', '时常', '从不', '通常'] },
            { line: 0, index: 14, options: ['极其', '格外', '较', '相当'] },
            { line: 1, index: 3, options: ['休闲', '户外', '充足', '营养'] },
            { line: 1, index: 10, options: ['定期', '临时', '固定', '预约'] },
          ],
        },
      ],
    },
    {
      id: 'hsk5-u5-l6',
      title: { en: 'Listening: a stomach ache', id: 'Mendengar: sakit perut' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: CLINIC,
          question: {
            prompt: say(
              ['丽娜', '是', '怎么', '预约', '的', '？'],
              'How did Rina make her appointment?',
              'Bagaimana Rina membuat janji?',
            ),
            options: [
              say(['在', '网上', '预约', '的'], 'Online', 'Secara online'),
              say(['打电话', '预约', '的'], 'By phone', 'Lewat telepon'),
              say(['同事', '替', '她', '预约', '的'], 'A colleague booked for her', 'Rekannya yang membuatkan'),
              say(['她', '没有', '预约'], "She didn't book", 'Dia tidak membuat janji'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: CLINIC,
          question: {
            prompt: say(['丽娜', '哪里', '不', '舒服', '？'], "What's wrong with Rina?", 'Apa keluhan Rina?'),
            options: [
              say(['胃', '疼'], 'Stomach ache', 'Sakit perut'),
              say(['手指', '疼'], 'A sore finger', 'Jari sakit'),
              say(['得_get', '了', '流感'], 'She has flu', 'Terkena flu'),
              say(['对', '药物', '过敏'], "She's allergic to medicine", 'Alergi obat'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: CLINIC,
          question: {
            prompt: say(
              ['丽娜', '的', '胃', '为什么', '会', '疼', '？'],
              "Why does Rina's stomach hurt?",
              'Mengapa perut Rina sakit?',
            ),
            options: [
              say(['吃', '了', '太', '多', '水果'], 'She ate too much fruit', 'Makan terlalu banyak buah'),
              say(['运动', '太', '多', '了'], 'She exercised too much', 'Terlalu banyak olahraga'),
              say(['晚上', '着凉', '了'], 'She caught a chill at night', 'Masuk angin di malam hari'),
              say(
                ['时常', '不', '吃', '早饭', '，', '喝', '很', '多', '咖啡'],
                'She often skips breakfast and drinks a lot of coffee',
                'Sering tidak sarapan dan banyak minum kopi',
              ),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['丽娜', '的', '胃', '疼', '了', '两', '天', '。'],
              "Rina's stomach hurt for two days.",
              'Perut Rina sakit selama dua hari.',
            ),
            say(
              ['她', '在', '网上', '预约', '了', '门诊', '。'],
              'She booked the clinic online.',
              'Dia membuat janji poliklinik secara online.',
            ),
            say(
              ['到', '了', '医院', '，', '她', '先', '挂号', '。'],
              'At the hospital she registered first.',
              'Di rumah sakit, dia mendaftar dulu.',
            ),
            say(
              ['医生', '诊断', '以后', '给', '她', '开', '了', '药', '。'],
              'After the diagnosis the doctor prescribed medicine.',
              'Setelah diagnosis, dokter memberinya resep.',
            ),
            say(
              ['她', '按时', '吃', '药', '，', '病情', '很', '快', '好转', '了', '。'],
              'She took the medicine on time and soon got better.',
              'Dia minum obat tepat waktu dan cepat membaik.',
            ),
          ],
          hint: { en: "Put Rina's visit to the clinic in order.", id: 'Urutkan kunjungan Rina ke klinik.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '已经', '在', '网上', '预约', '了', '，', '九', '点', '半', '。'],
            "I've booked online for half past nine.",
            'Saya sudah membuat janji online, jam setengah sepuluh.',
          ),
        },
      ],
    },
    {
      id: 'hsk5-u5-l7',
      title: { en: 'Writing: my healthy life', id: 'Menulis: hidup sehatku' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['丽娜', '以前', '时常', '熬夜', '，', '也', '不', '吃', '早饭', '。'],
              'Rina used to stay up late often and skip breakfast.',
              'Dulu Rina sering begadang dan tidak sarapan.',
            ),
            say(
              ['有', '一', '天', '，', '她', '的', '胃', '疼', '得', '厉害', '。'],
              'One day her stomach hurt badly.',
              'Suatu hari perutnya sakit sekali.',
            ),
            say(
              ['她', '去', '医院', '挂', '了', '号', '，', '医生', '给', '她', '开', '了', '药', '。'],
              'She registered at the hospital, and the doctor gave her medicine.',
              'Dia mendaftar di rumah sakit, dan dokter memberinya obat.',
            ),
            say(
              ['医生', '说', '，', '吃', '饭', '要', '按时', '，', '工作', '不要', '太', '忙碌', '。'],
              'The doctor said to eat on time and not work too hard.',
              'Dokter bilang makan harus tepat waktu dan jangan terlalu sibuk.',
            ),
            say(
              ['从', '那', '以后', '，', '她', '每', '天', '按时', '吃', '饭', '，', '还', '定期', '运动', '。'],
              'Since then she eats on time and exercises regularly.',
              'Sejak itu dia makan tepat waktu dan berolahraga rutin.',
            ),
            say(
              ['现在', '她', '的', '身体', '恢复', '得', '很', '好', '。'],
              'Now she has recovered well.',
              'Sekarang tubuhnya sudah pulih dengan baik.',
            ),
          ],
          removed: [2, 4],
          extra: [
            say(
              ['雅加达', '有', '很', '多', '好吃', '的', '饭店', '。'],
              'Jakarta has many good restaurants.',
              'Jakarta punya banyak restoran enak.',
            ),
          ],
        },
        { kind: K.Retell, passage: GROUP, keywords: ['时常', '急诊', '健康', '定期', '脸色'] },
        {
          kind: K.Compose,
          word: '保持',
          model: say(
            ['我', '每', '天', '跑步', '，', '保持', '身体', '健康', '。'],
            'I run every day to stay healthy.',
            'Aku lari setiap hari untuk menjaga kesehatan.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Describe your daily habits: sleep, food and exercise. What is healthy and what do you want to change? Write at least 100 characters.',
            id: 'Gambarkan kebiasaan harianmu: tidur, makan, dan olahraga. Mana yang sehat dan apa yang ingin kamu ubah? Tulis minimal 100 karakter.',
          },
          minChars: 100,
          targets: ['饮食', '通常', '保持'],
          checklist: [
            { en: 'I described my sleep.', id: 'Aku menggambarkan pola tidurku.' },
            { en: 'I described my diet (饮食).', id: 'Aku menggambarkan pola makanku (饮食).' },
            {
              en: 'I said how often I exercise (通常, 时常, 定期).',
              id: 'Aku menyebutkan seberapa sering aku berolahraga (通常, 时常, 定期).',
            },
            { en: 'I said one habit I want to change.', id: 'Aku menyebutkan satu kebiasaan yang ingin kuubah.' },
          ],
          model: [
            say(
              [
                '我',
                '的',
                '工作',
                '相当',
                '忙碌',
                '，',
                '以前',
                '我',
                '时常',
                '熬夜',
                '，',
                '早上',
                '也',
                '不',
                '吃',
                '早饭',
                '。',
              ],
              'My job is quite busy. I used to stay up late often and skip breakfast.',
              'Pekerjaanku cukup sibuk. Dulu aku sering begadang dan tidak sarapan.',
            ),
            say(
              ['那', '时候', '我', '的', '脸色', '很', '差', '，', '还', '经常', '着凉', '。'],
              'Back then I looked pale and often caught chills.',
              'Saat itu wajahku pucat dan sering masuk angin.',
            ),
            say(
              [
                '现在',
                '我',
                '通常',
                '十',
                '一',
                '点',
                '以前',
                '睡觉',
                '，',
                '每',
                '天',
                '都',
                '有',
                '充足',
                '的',
                '睡觉',
                '时间',
                '。',
              ],
              'Now I usually sleep before eleven and get enough sleep every day.',
              'Sekarang aku biasanya tidur sebelum pukul sebelas dan cukup tidur setiap hari.',
            ),
            say(
              ['我', '的', '饮食', '也', '改变', '了', '，', '多', '吃', '水果', '，', '少', '喝', '咖啡', '。'],
              'My diet has changed too: more fruit, less coffee.',
              'Pola makanku juga berubah: lebih banyak buah, kurangi kopi.',
            ),
            say(
              [
                '每',
                '个',
                '星期',
                '我',
                '定期',
                '去',
                '游泳',
                '两',
                '次',
                '，',
                '周末',
                '还',
                '去',
                '户外',
                '跑步',
                '。',
              ],
              'I swim twice a week and run outdoors at weekends.',
              'Aku rutin berenang dua kali seminggu dan lari di luar saat akhir pekan.',
            ),
            say(
              [
                '不过',
                '，',
                '我',
                '还是',
                '老是',
                '在',
                '电脑',
                '前',
                '坐',
                '太',
                '久',
                '，',
                '这个',
                '习惯',
                '我',
                '想',
                '改',
                '。',
              ],
              'But I still keep sitting at the computer too long; I want to change that.',
              'Tapi aku masih sering duduk terlalu lama di depan komputer; kebiasaan ini ingin kuubah.',
            ),
            say(
              ['我', '希望', '能', '一直', '保持', '健康', '。'],
              'I hope I can stay healthy.',
              'Aku berharap bisa selalu sehat.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk5-u5-l8',
      title: { en: 'Review: healthy living', id: 'Ulasan: hidup sehat' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '诊断', options: ['治疗', '手术', '诊断'] },
        { kind: K.Listen, word: '营养', options: ['饮料', '营养', '眼睛'] },
        {
          kind: K.Collocate,
          pairs: [
            ['保持', '健康'],
            ['预防', '疾病'],
            ['抽', '时间'],
            ['病情', '好转'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['通常', '经常'],
          note: {
            en: '经常 says something happens often. 通常 says what is normal or usual in general, often with a time or condition: 我通常七点起床 "I normally get up at seven".',
            id: '经常 menyatakan sesuatu sering terjadi. 通常 menyatakan hal yang biasa atau umum, sering dengan waktu atau kondisi: 我通常七点起床 "Biasanya aku bangun jam tujuh".',
          },
          sentence: say(
            ['他', '经常', '去', '那', '家', '饭店', '吃', '饭', '。'],
            'He often eats at that restaurant.',
            'Dia sering makan di restoran itu.',
          ),
        },
        {
          kind: K.Compose,
          word: '避免',
          model: say(
            ['为了', '避免', '着凉', '，', '晚上', '空调', '不要', '开', '得', '太', '低', '。'],
            "To avoid a chill, don't set the air conditioner too cold at night.",
            'Supaya tidak masuk angin, malam jangan setel AC terlalu dingin.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['长', '时间', '熬夜', '对', '身体', '的', '影响', '极其', '严重', '。'],
            'Staying up late for a long time does extremely serious harm to the body.',
            'Begadang dalam waktu lama berdampak sangat serius bagi tubuh.',
          ),
          distractors: ['格外', '较'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['医生', '，', '我', '需要', '做', '手术', '吗', '？'],
            'Doctor, do I need an operation?',
            'Dok, apakah saya perlu operasi?',
          ),
          options: [
            say(
              ['不', '需要', '，', '吃', '药', '就', '可以', '了', '。'],
              'No, medicine is enough.',
              'Tidak perlu, minum obat saja cukup.',
            ),
            say(['病房', '在', '三', '楼', '。'], 'The ward is on the third floor.', 'Bangsalnya di lantai tiga.'),
            say(
              ['我', '今天', '没有', '时间', '挂号', '。'],
              'I have no time to register today.',
              'Saya tidak sempat mendaftar hari ini.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['熬夜', '减肥', '急诊', '抢救'] },
        { kind: K.Listen, word: '药物', options: ['药物', '要求', '有趣'] },
        { kind: K.Match, words: ['身材', '休闲', '药品', '恢复'] },
      ],
    },
  ],
};
