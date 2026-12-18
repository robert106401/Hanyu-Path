import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** INTERVIEW is the text "An interview with a doctor about stress". */
const INTERVIEW: Passage = {
  title: { en: 'An interview with a doctor about stress', id: 'Wawancara dengan dokter tentang stres' },
  lines: [
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '医生',
          '，',
          '很',
          '多',
          '年轻',
          '人',
          '换',
          '了',
          '城市',
          '和',
          '工作',
          '以后',
          '，',
          '常常',
          '失眠',
          '，',
          '这',
          '是',
          '为什么',
          '？',
        ],
        'Doctor, many young people often sleep badly after changing city and job. Why is that?',
        'Dokter, banyak anak muda sering susah tidur setelah pindah kota dan pekerjaan. Mengapa begitu?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        [
          '在',
          '陌生',
          '的',
          '环境',
          '里',
          '，',
          '人',
          '要',
          '承受',
          '很',
          '大',
          '的',
          '心理',
          '压力',
          '，',
          '情绪',
          '也',
          '会',
          '变',
          '得',
          '敏感',
          '。',
        ],
        'In an unfamiliar place people are under a lot of mental pressure, and their moods become sensitive.',
        'Di lingkungan yang asing, orang menanggung tekanan mental yang besar, dan perasaannya jadi sensitif.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '我',
          '自己',
          '也',
          '是',
          '这样',
          '，',
          '半夜',
          '醒',
          '来',
          '，',
          '睡',
          '也',
          '不',
          '是',
          '，',
          '起',
          '也',
          '不',
          '是',
          '。',
        ],
        "It's the same for me. I wake up in the night and can neither sleep nor get up.",
        'Aku juga begitu. Tengah malam terbangun, mau tidur tidak bisa, mau bangun juga tidak.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        [
          '这',
          '种',
          '情况',
          '很',
          '常见',
          '。',
          '如果',
          '长期',
          '缺乏',
          '睡眠',
          '，',
          '白天',
          '就',
          '会',
          '显得',
          '没有',
          '精神',
          '。',
        ],
        'That is very common. If you lack sleep for a long time, you look tired during the day.',
        'Itu sangat umum. Kalau lama kurang tidur, siang hari akan terlihat tidak bersemangat.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['有的', '人', '觉得', '失眠', '是', '小', '问题', '，', '似乎', '不用', '管', '。'],
        'Some people think sleeplessness is a small problem that needs no attention.',
        'Ada yang menganggap susah tidur masalah kecil yang tidak perlu diurus.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        [
          '这',
          '种',
          '想法',
          '不',
          '对',
          '。',
          '很',
          '多',
          '人',
          '忽视',
          '了',
          '心理',
          '健康',
          '，',
          '问题',
          '反而',
          '越',
          '来',
          '越',
          '严重',
          '。',
        ],
        'That idea is wrong. Many people neglect their mental health, and the problem only gets worse.',
        'Pemikiran itu keliru. Banyak orang mengabaikan kesehatan mental, dan masalahnya malah makin parah.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['那', '我们', '应该', '如何', '缓解', '压力', '呢', '？'],
        'So how should we relieve stress?',
        'Lalu bagaimana cara kita meredakan stres?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        [
          '首先',
          '要',
          '调整',
          '心态',
          '，',
          '遇到',
          '问题',
          '的',
          '时候',
          '，',
          '多',
          '想',
          '想',
          '好',
          '的',
          '方面',
          '。',
        ],
        'First, adjust your mindset. When you meet a problem, think more about the good side.',
        'Pertama, sesuaikan sikap mental. Saat menghadapi masalah, pikirkan sisi baiknya.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['其次', '，', '不要', '过度', '工作', '，', '每', '天', '给', '自己', '留', '一点儿', '时间', '运动', '。'],
        'Second, do not overwork, and leave yourself a little time to exercise every day.',
        'Kedua, jangan bekerja berlebihan, dan sisihkan sedikit waktu untuk berolahraga setiap hari.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['如果', '情绪', '不', '好', '，', '可以', '跟', '别人', '说', '吗', '？'],
        'If you are in a bad mood, can you talk to others?',
        'Kalau suasana hati buruk, boleh cerita ke orang lain?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        [
          '当然',
          '。',
          '痛苦',
          '的',
          '时候',
          '不要',
          '独自',
          '忍',
          '着',
          '，',
          '跟',
          '家人',
          '朋友',
          '聊',
          '一',
          '聊',
          '，',
          '会',
          '好',
          '很',
          '多',
          '。',
        ],
        "Of course. Don't keep the pain to yourself; talk to family and friends and you'll feel much better.",
        'Tentu. Saat sedih jangan dipendam sendiri; mengobrollah dengan keluarga dan teman, rasanya akan jauh lebih baik.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '谢谢',
          '您',
          '！',
          '希望',
          '大家',
          '都',
          '能',
          '克服',
          '困难',
          '，',
          '照顾',
          '好',
          '自身',
          '的',
          '健康',
          '。',
        ],
        'Thank you! I hope everyone can overcome their difficulties and look after their own health.',
        'Terima kasih! Semoga semua bisa mengatasi kesulitan dan menjaga kesehatan diri sendiri.',
      ),
    },
  ],
};

/** CALL is the text "A worried friend". */
const CALL: Passage = {
  title: { en: 'A worried friend', id: 'Teman yang khawatir' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '你', '的', '表情', '怎么', '这么', '累', '？', '昨天', '晚上', '又', '失眠', '了', '？'],
        'Rina, why do you look so tired? Did you sleep badly again last night?',
        'Rina, kenapa wajahmu kelihatan lelah sekali? Semalam susah tidur lagi?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '是',
          '啊',
          '，',
          '我',
          '整整',
          '一',
          '个',
          '晚上',
          '都',
          '没有',
          '睡',
          '好',
          '，',
          '半夜',
          '两',
          '点',
          '还',
          '醒',
          '着',
          '。',
        ],
        "Yes, I didn't sleep well all night. I was still awake at two.",
        'Iya, semalaman aku tidak tidur nyenyak. Jam dua pagi masih terjaga.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['是', '不', '是', '工作', '压力', '太', '大', '了', '？'],
        'Is the pressure at work too much?',
        'Apakah tekanan kerjanya terlalu berat?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['新', '工作', '的', '任务', '很', '多', '，', '我', '对', '自己', '的', '要求', '也', '过于', '严格', '。'],
        'The new job has a lot of tasks, and I am too strict with myself.',
        'Tugas di pekerjaan baru banyak, dan aku juga terlalu keras pada diriku sendiri.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['你', '别', '什么', '事', '都', '独自', '承受', '，', '有', '问题', '可以', '跟', '同事', '说', '。'],
        "Don't carry everything alone. If there's a problem, tell your colleagues.",
        'Jangan menanggung semuanya sendirian. Kalau ada masalah, ceritakan ke rekan kerja.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '知道', '。', '有', '时候', '我', '想', '跟', '他们', '说', '，', '可是', '又', '不好意思', '。'],
        'I know. Sometimes I want to tell them, but I feel shy.',
        'Aku tahu. Kadang aku ingin cerita, tapi malu.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '我',
          '觉得',
          '你',
          '应该',
          '调整',
          '一下',
          '，',
          '每',
          '天',
          '晚上',
          '跑',
          '跑步',
          '，',
          '可以',
          '缓解',
          '压力',
          '。',
        ],
        'I think you should make some changes. Go for a run every evening; it relieves stress.',
        'Menurutku kamu perlu menyesuaikan diri. Larilah setiap malam, itu bisa meredakan stres.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '主意', '！', '我', '明天', '就', '开始', '。'],
        "Good idea! I'll start tomorrow.",
        'Ide bagus! Besok aku mulai.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['别', '着急', '，', '慢', '慢', '来', '，', '我', '相信', '你', '能', '克服', '。'],
        "Don't rush, take it slowly. I believe you can get through it.",
        'Jangan terburu-buru, pelan-pelan saja. Aku yakin kamu bisa mengatasinya.',
      ),
    },
  ],
};

/** SLEEP is the text "Rina\". */
const SLEEP: Passage = {
  title: { en: "Rina's sleepless nights", id: 'Malam-malam tanpa tidur Rina' },
  lines: [
    {
      sentence: say(
        ['丽娜', '回', '到', '雅加达', '以后', '，', '开始', '了', '新', '的', '工作', '。'],
        'After returning to Jakarta, Rina started her new job.',
        'Setelah kembali ke Jakarta, Rina memulai pekerjaan barunya.',
      ),
    },
    {
      sentence: say(
        ['工作', '很', '忙碌', '，', '她', '常常', '失眠', '。'],
        'Work was busy, and she often could not sleep.',
        'Pekerjaannya sibuk, dan dia sering susah tidur.',
      ),
    },
    {
      sentence: say(
        ['长期', '缺乏', '睡眠', '，', '让', '她', '的', '情绪', '变', '得', '很', '糟糕', '。'],
        'A long lack of sleep put her in a terrible mood.',
        'Lama kurang tidur membuat suasana hatinya sangat buruk.',
      ),
    },
    {
      sentence: say(
        ['后来', '她', '意识', '到', '了', '问题', '，', '开始', '调整', '自己', '的', '生活', '。'],
        'Later she realised the problem and began to change her routine.',
        'Kemudian dia menyadari masalahnya dan mulai mengatur ulang hidupnya.',
      ),
    },
    {
      sentence: say(
        ['现在', '她', '每', '天', '运动', '，', '睡眠', '也', '好多', '了', '。'],
        'Now she exercises every day and sleeps much better.',
        'Sekarang dia berolahraga setiap hari dan tidurnya jauh lebih baik.',
      ),
    },
  ],
};

/**
 * HSK5_UNIT4 deals with stress and mental health: after changing city and job,
 * Rina sleeps badly and interviews a doctor about how to cope. The main text is
 * the interview; it uses 2025 levels 1–4, HSK 5 units 1–3 and this unit's
 * level-5 words only.
 * Grammar: 〔五级 349〕 似乎、仿佛 and 〔五级 370〕 X也不是，Y也不是. All text is original.
 */
export const HSK5_UNIT4: Unit = {
  id: 'hsk5-u4',
  level: 5,
  title: { en: 'Stress and wellbeing', id: 'Stres dan kesehatan mental' },
  scene: {
    en: 'A new city and a new job keep Rina awake; she learns how to handle stress',
    id: 'Kota dan pekerjaan baru membuat Rina susah tidur; dia belajar mengatasi stres',
  },
  goal: {
    en: 'I can talk about stress, moods and sleep, and suggest ways to cope.',
    id: 'Saya bisa membicarakan stres, suasana hati, dan tidur, serta menyarankan cara mengatasinya.',
  },
  emblem: '心态',
  lessons: [
    {
      id: 'hsk5-u4-l1',
      title: { en: 'Sleepless in Jakarta', id: 'Tak bisa tidur di Jakarta' },
      teaches: ['失眠', '睡眠', '半夜', '整整', '糟糕', '精力', '精神', '长期', '缺乏', '显得', '哎'],
      exercises: [
        {
          kind: K.NewWord,
          word: '失眠',
          example: say(
            ['换', '了', '工作', '以后', '，', '丽娜', '常常', '失眠', '。'],
            'Since changing jobs, Rina often cannot sleep.',
            'Sejak ganti pekerjaan, Rina sering susah tidur.',
          ),
        },
        {
          kind: K.NewWord,
          word: '睡眠',
          example: say(
            ['好', '的', '睡眠', '对', '身体', '很', '重要', '。'],
            'Good sleep is important for the body.',
            'Tidur yang baik penting bagi tubuh.',
          ),
          collocations: [say(['睡眠', '时间'], 'sleeping time', 'waktu tidur')],
        },
        {
          kind: K.NewWord,
          word: '半夜',
          example: say(
            ['她', '半夜', '两', '点', '还', '睡', '不', '着_zhao2', '。'],
            "At two in the morning she still can't fall asleep.",
            'Jam dua pagi dia masih belum bisa tidur.',
          ),
        },
        { kind: K.ChooseMeaning, word: '失眠', options: ['失眠', '睡觉', '休息'] },
        {
          kind: K.NewWord,
          word: '整整',
          example: say(
            ['她', '整整', '一', '个', '晚上', '没有', '睡觉', '。'],
            "She didn't sleep the whole night.",
            'Dia tidak tidur semalaman penuh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '糟糕',
          example: say(
            ['她', '最近', '的', '睡眠', '越', '来', '越', '糟糕', '。'],
            'Her sleep has been getting worse and worse lately.',
            'Tidurnya akhir-akhir ini makin buruk.',
          ),
        },
        {
          kind: K.NewWord,
          word: '精力',
          example: say(
            ['睡', '不', '好', '，', '白天', '就', '没有', '精力', '工作', '。'],
            "If you don't sleep well, you have no energy for work during the day.",
            'Kalau tidak tidur nyenyak, siang hari tidak punya tenaga untuk bekerja.',
          ),
        },
        {
          kind: K.NewWord,
          word: '精神',
          example: say(
            ['今天', '你', '看', '起来', '很', '有', '精神', '。'],
            'You look full of energy today.',
            'Hari ini kamu kelihatan sangat bersemangat.',
          ),
          collocations: [say(['有', '精神'], 'full of energy', 'bersemangat')],
        },
        { kind: K.Listen, word: '精神', options: ['精彩', '精神', '经济'] },
        {
          kind: K.NewWord,
          word: '长期',
          example: say(
            ['长期', '失眠', '对', '身体', '不', '好', '。'],
            'Long-term sleeplessness is bad for the body.',
            'Susah tidur dalam jangka panjang buruk bagi tubuh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '缺乏',
          example: say(
            ['她', '最近', '缺乏', '睡眠', '。'],
            'She has been short of sleep lately.',
            'Akhir-akhir ini dia kurang tidur.',
          ),
        },
        {
          kind: K.NewWord,
          word: '显得',
          example: say(
            ['她', '今天', '显得', '很', '累', '。'],
            'She looks very tired today.',
            'Hari ini dia tampak sangat lelah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '哎',
          example: say(
            ['哎', '，', '你', '怎么', '还', '不', '睡', '？'],
            "Hey, why aren't you asleep yet?",
            'Hei, kenapa kamu belum tidur?',
          ),
        },
        { kind: K.ChooseMeaning, word: '精力', options: ['经验', '精力', '能力'] },
        { kind: K.Listen, word: '整整', options: ['整整', '真正', '正在'] },
        {
          kind: K.Contrast,
          words: ['显得', '觉得'],
          note: {
            en: '觉得 tells what the speaker thinks or feels (我觉得很累). 显得 tells how someone or something looks to others (她显得很累 "she looks tired").',
            id: '觉得 menyatakan apa yang dipikirkan atau dirasakan pembicara (我觉得很累). 显得 menyatakan bagaimana seseorang atau sesuatu terlihat oleh orang lain (她显得很累 "dia tampak lelah").',
          },
          sentence: say(
            ['没有', '睡', '好', '，', '她', '显得', '没有', '精神', '。'],
            "She didn't sleep well and looks listless.",
            'Karena kurang tidur, dia tampak tidak bersemangat.',
          ),
        },
        {
          kind: K.Collocate,
          pairs: [
            ['缺乏', '睡眠'],
            ['长期', '失眠'],
            ['有', '精神'],
            ['感觉', '糟糕'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '最近', '经常', '失眠', '，', '白天', '没有', '精力', '。'],
            'Lately she often sleeps badly and has no energy in the day.',
            'Akhir-akhir ini dia sering susah tidur dan siang hari tidak bertenaga.',
          ),
          distractors: ['睡眠', '显得'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['长期', '缺乏', '睡眠', '对', '身体', '不', '好', '。'],
            'Lacking sleep for a long time is bad for the body.',
            'Lama kurang tidur buruk bagi tubuh.',
          ),
          distractors: ['整整', '半夜'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '昨天', '晚上', '睡', '得', '好', '吗', '？'],
            'Did you sleep well last night?',
            'Semalam tidurmu nyenyak?',
          ),
          options: [
            say(['好', '的', '，', '我', '喜欢', '喝', '茶', '。'], 'OK, I like tea.', 'Oke, aku suka teh.'),
            say(['我', '住', '在', '雅加达', '。'], 'I live in Jakarta.', 'Aku tinggal di Jakarta.'),
            say(
              ['不', '好', '，', '我', '半夜', '三', '点', '才', '睡', '着_zhao2', '。'],
              'No, I only fell asleep at three.',
              'Tidak, aku baru tertidur jam tiga pagi.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['半夜', '整整', '糟糕', '哎'] },
      ],
    },
    {
      id: 'hsk5-u4-l2',
      title: { en: 'Moods and minds', id: 'Suasana hati dan pikiran' },
      teaches: ['情绪', '心理', '心态', '痛苦', '敏感', '消极', '乐观', '坚强', '沉默', '表情', '低头', '唉'],
      exercises: [
        {
          kind: K.NewWord,
          word: '情绪',
          example: say(
            ['她', '最近', '情绪', '不', '太', '好', '。'],
            "She hasn't been in a good mood lately.",
            'Akhir-akhir ini suasana hatinya kurang baik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '心理',
          example: say(
            ['工作', '压力', '会', '影响', '心理', '健康', '。'],
            'Pressure at work can affect mental health.',
            'Tekanan kerja bisa memengaruhi kesehatan mental.',
          ),
          collocations: [say(['心理', '健康'], 'mental health', 'kesehatan mental')],
        },
        {
          kind: K.NewWord,
          word: '心态',
          example: say(
            ['遇到', '问题', '的', '时候', '，', '心态', '很', '重要', '。'],
            'When you meet problems, your mindset matters.',
            'Saat menghadapi masalah, sikap mental itu penting.',
          ),
        },
        { kind: K.ChooseMeaning, word: '心态', options: ['心态', '态度', '表情'] },
        {
          kind: K.NewWord,
          word: '痛苦',
          example: say(
            ['离开', '家人', '让', '他', '很', '痛苦', '。'],
            'Leaving his family is painful for him.',
            'Meninggalkan keluarga membuatnya sangat menderita.',
          ),
        },
        {
          kind: K.NewWord,
          word: '敏感',
          example: say(
            ['她', '对', '声音', '很', '敏感', '，', '有', '一点儿', '声音', '就', '睡', '不', '着_zhao2', '。'],
            "She's sensitive to noise; the slightest sound keeps her awake.",
            'Dia peka terhadap suara; sedikit suara saja membuatnya tidak bisa tidur.',
          ),
        },
        {
          kind: K.NewWord,
          word: '消极',
          example: say(
            ['他', '最近', '很', '消极', '，', '什么', '都', '不', '想', '做', '。'],
            "He's been very negative lately and doesn't want to do anything.",
            'Akhir-akhir ini dia sangat negatif dan tidak mau melakukan apa pun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '乐观',
          example: say(
            ['李明', '是', '一', '个', '很', '乐观', '的', '人', '。'],
            'Li Ming is a very optimistic person.',
            'Li Ming orang yang sangat optimis.',
          ),
        },
        { kind: K.ChooseMeaning, word: '乐观', options: ['乐观', '消极', '坚强'] },
        {
          kind: K.NewWord,
          word: '坚强',
          example: say(
            ['遇到', '困难', '，', '我们', '要', '坚强', '。'],
            'When we meet difficulties, we must be strong.',
            'Saat menghadapi kesulitan, kita harus tegar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '沉默',
          example: say(
            ['听', '了', '这个', '消息', '，', '她', '沉默', '了', '很', '久', '。'],
            'After hearing the news, she was silent for a long time.',
            'Setelah mendengar kabar itu, dia lama terdiam.',
          ),
        },
        {
          kind: K.NewWord,
          word: '表情',
          example: say(
            ['看', '他', '的', '表情', '，', '就', '知道', '他', '不', '高兴', '。'],
            "From his expression you can tell he isn't happy.",
            'Dari ekspresi wajahnya, kelihatan dia tidak senang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '低头',
          example: say(
            ['她', '低头', '看', '着', '手机', '，', '不', '说话', '。'],
            'She looks down at her phone and says nothing.',
            'Dia menunduk melihat ponsel dan tidak bicara.',
          ),
        },
        {
          kind: K.NewWord,
          word: '唉',
          example: say(
            ['唉', '，', '今天', '又', '要', '加班', '了', '。'],
            'Sigh, overtime again today.',
            'Aduh, hari ini lembur lagi.',
          ),
        },
        { kind: K.Listen, word: '心理', options: ['新闻', '心理', '信心'] },
        { kind: K.Listen, word: '表情', options: ['表情', '标准', '表演'] },
        {
          kind: K.Contrast,
          words: ['心理', '心里'],
          note: {
            en: '心里 means "in one\'s heart or mind" and tells where a feeling is (心里很难过). 心理 means "mental, psychological" and goes before nouns like 健康 or 压力 (心理压力).',
            id: '心里 berarti "di dalam hati" dan menunjukkan tempat perasaan (心里很难过). 心理 berarti "mental, psikologis" dan diletakkan sebelum kata benda seperti 健康 atau 压力 (心理压力).',
          },
          sentence: say(
            ['听', '到', '这个', '消息', '，', '她', '心里', '很', '难过', '。'],
            'Hearing the news, she felt very sad inside.',
            'Mendengar kabar itu, hatinya sangat sedih.',
          ),
        },
        {
          kind: K.Collocate,
          pairs: [
            ['心理', '健康'],
            ['乐观', '心态'],
            ['痛苦', '经历'],
            ['坚强', '性格'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '的', '情绪', '最近', '不', '太', '好', '。'],
            "Her mood hasn't been good lately.",
            'Suasana hatinya akhir-akhir ini kurang baik.',
          ),
          distractors: ['心态', '敏感'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['遇到', '困难', '的', '时候', '要', '坚强', '。'],
            'Be strong when you meet difficulties.',
            'Saat menghadapi kesulitan harus tegar.',
          ),
          distractors: ['沉默', '消极'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '看', '起来', '不', '太', '高兴', '，', '怎么', '了', '？'],
            "You don't look very happy. What's wrong?",
            'Kamu kelihatan kurang senang. Ada apa?',
          ),
          options: [
            say(['这', '是', '我', '的', '新', '手机', '。'], 'This is my new phone.', 'Ini ponsel baruku.'),
            say(
              ['我', '最近', '情绪', '不', '太', '好', '，', '总是', '睡', '不', '好', '。'],
              "I've been in a bad mood lately and keep sleeping badly.",
              'Akhir-akhir ini suasana hatiku buruk dan selalu tidak bisa tidur nyenyak.',
            ),
            say(
              ['我', '很', '高兴', '认识', '你', '。'],
              "I'm very glad to meet you.",
              'Senang sekali berkenalan denganmu.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['心理', '痛苦', '敏感', '唉'] },
      ],
    },
    {
      id: 'hsk5-u4-l3',
      title: { en: 'When stress builds up', id: 'Saat stres menumpuk' },
      teaches: ['承受', '刺激', '过度', '过于', '忽视', '伤害', '失恋', '独自', '忍', '简直', '反而'],
      exercises: [
        {
          kind: K.NewWord,
          word: '承受',
          example: say(
            ['她', '承受', '着', '很', '大', '的', '工作', '压力', '。'],
            'She is under a lot of pressure at work.',
            'Dia menanggung tekanan kerja yang besar.',
          ),
          collocations: [say(['承受', '压力'], 'bear pressure', 'menanggung tekanan')],
        },
        {
          kind: K.NewWord,
          word: '刺激',
          example: say(
            ['这个', '电影', '非常', '刺激', '。'],
            'This film is really exciting.',
            'Film ini sangat mendebarkan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '过度',
          example: say(
            ['过度', '工作', '对', '身体', '不', '好', '。'],
            'Overwork is bad for the body.',
            'Bekerja berlebihan buruk bagi tubuh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '过于',
          example: say(
            ['她', '对', '自己', '的', '要求', '过于', '严格', '。'],
            'She is overly strict with herself.',
            'Dia terlalu keras terhadap dirinya sendiri.',
          ),
        },
        { kind: K.Listen, word: '承受', options: ['城市', '成绩', '承受'] },
        {
          kind: K.NewWord,
          word: '忽视',
          example: say(
            ['很', '多', '人', '忽视', '了', '心理', '健康', '。'],
            'Many people neglect their mental health.',
            'Banyak orang mengabaikan kesehatan mental.',
          ),
        },
        {
          kind: K.NewWord,
          word: '伤害',
          example: say(
            ['长期', '失眠', '会', '伤害', '身体', '。'],
            'Long-term sleeplessness harms the body.',
            'Susah tidur jangka panjang bisa merusak tubuh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '失恋',
          example: say(
            ['他', '失恋', '了', '，', '心情', '很', '糟糕', '。'],
            'He has broken up with someone and feels terrible.',
            'Dia patah hati dan perasaannya sangat buruk.',
          ),
        },
        { kind: K.ChooseMeaning, word: '忽视', options: ['忽视', '注意', '忘记'] },
        {
          kind: K.NewWord,
          word: '独自',
          example: say(
            ['刚', '到', '北京', '的', '时候', '，', '她', '独自', '生活', '。'],
            'When she first got to Beijing, she lived on her own.',
            'Saat baru tiba di Beijing, dia hidup sendirian.',
          ),
        },
        {
          kind: K.NewWord,
          word: '忍',
          example: say(
            ['再', '忍', '一下', '，', '马上', '就', '好', '了', '。'],
            "Bear with it a little longer; it'll be over soon.",
            'Tahan sebentar lagi, sebentar lagi selesai.',
          ),
        },
        {
          kind: K.NewWord,
          word: '简直',
          example: say(
            ['这', '几', '天', '的', '工作', '简直', '太', '多', '了', '。'],
            'There has simply been too much work these days.',
            'Pekerjaan beberapa hari ini benar-benar terlalu banyak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '反而',
          example: say(
            ['吃', '了', '药', '，', '他', '的', '病', '不但', '没有', '好', '，', '反而', '更', '重', '了', '。'],
            'After taking the medicine he did not get better; on the contrary, he got worse.',
            'Setelah minum obat, sakitnya bukannya sembuh malah makin parah.',
          ),
        },
        { kind: K.ChooseMeaning, word: '独自', options: ['独自', '一起', '自己'] },
        { kind: K.Listen, word: '失恋', options: ['事情', '失恋', '时间'] },
        {
          kind: K.Contrast,
          words: ['过于', '过度'],
          note: {
            en: '过于 goes before an adjective and means "too, overly" (过于紧张). 过度 describes doing something too much and goes before a verb or noun (过度工作, 过度紧张 is also possible).',
            id: '过于 diletakkan sebelum kata sifat dan berarti "terlalu" (过于紧张). 过度 menggambarkan melakukan sesuatu berlebihan dan diletakkan sebelum kata kerja atau kata benda (过度工作).',
          },
          sentence: say(
            ['第', '一', '次', '发言', '的', '时候', '，', '她', '过于', '紧张', '了', '。'],
            'The first time she spoke up, she was too nervous.',
            'Saat pertama kali berbicara, dia terlalu gugup.',
          ),
        },
        {
          kind: K.Collocate,
          pairs: [
            ['承受', '压力'],
            ['忽视', '问题'],
            ['伤害', '身体'],
            ['过度', '工作'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['很', '多', '人', '忽视', '了', '自己', '的', '心理', '健康', '。'],
            'Many people neglect their own mental health.',
            'Banyak orang mengabaikan kesehatan mental mereka sendiri.',
          ),
          distractors: ['伤害', '独自'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['长期', '过度', '工作', '会', '伤害', '身体', '。'],
            'Overworking for a long time harms the body.',
            'Bekerja berlebihan dalam jangka panjang merusak tubuh.',
          ),
          distractors: ['忍', '简直'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '一', '个', '人', '在', '新', '城市', '工作', '，', '累', '不', '累', '？'],
            'Working alone in a new city, are you tired?',
            'Bekerja sendirian di kota baru, capek tidak?',
          ),
          options: [
            say(
              ['累', '，', '这个', '电影', '很', '刺激', '。'],
              'Yes, this film is exciting.',
              'Capek, film ini mendebarkan.',
            ),
            say(
              ['有', '时候', '很', '累', '，', '但是', '我', '能', '承受', '。'],
              'Sometimes very, but I can bear it.',
              'Kadang sangat capek, tapi aku bisa menanggungnya.',
            ),
            say(
              ['不', '累', '，', '我', '的', '公寓', '有', '阳台', '。'],
              'No, my flat has a balcony.',
              'Tidak, apartemenku ada balkonnya.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['刺激', '失恋', '忍', '简直'] },
      ],
    },
    {
      id: 'hsk5-u4-l4',
      title: { en: 'Ways to cope', id: 'Cara mengatasinya' },
      teaches: ['安慰', '缓解', '调整', '克服', '控制', '难以', '如何', '意识', '自身', '似乎', '仿佛'],
      exercises: [
        {
          kind: K.NewWord,
          word: '安慰',
          example: say(
            ['朋友', '失恋', '了', '，', '她', '去', '安慰', '他', '。'],
            'Her friend had a break-up, and she went to comfort him.',
            'Temannya patah hati, dan dia pergi menghiburnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '缓解',
          example: say(
            ['运动', '可以', '缓解', '压力', '。'],
            'Exercise can relieve stress.',
            'Olahraga bisa meredakan stres.',
          ),
          collocations: [say(['缓解', '压力'], 'relieve stress', 'meredakan stres')],
        },
        {
          kind: K.NewWord,
          word: '调整',
          example: say(
            ['她', '调整', '了', '自己', '睡觉', '的', '时间', '。'],
            'She adjusted her bedtime.',
            'Dia menyesuaikan jam tidurnya.',
          ),
          collocations: [say(['调整', '心态'], "adjust one's mindset", 'menyesuaikan sikap mental')],
        },
        { kind: K.ChooseMeaning, word: '安慰', options: ['帮助', '安慰', '鼓励'] },
        {
          kind: K.NewWord,
          word: '克服',
          example: say(
            ['她', '克服', '了', '很', '多', '困难', '。'],
            'She overcame many difficulties.',
            'Dia mengatasi banyak kesulitan.',
          ),
          collocations: [say(['克服', '困难'], 'overcome difficulties', 'mengatasi kesulitan')],
        },
        {
          kind: K.NewWord,
          word: '控制',
          example: say(
            ['生气', '的', '时候', '要', '控制', '自己', '的', '情绪', '。'],
            'When you are angry, control your emotions.',
            'Saat marah, kendalikan emosimu.',
          ),
          collocations: [say(['控制', '情绪'], 'control emotions', 'mengendalikan emosi')],
        },
        {
          kind: K.NewWord,
          word: '难以',
          example: say(
            ['这个', '消息', '让', '人', '难以', '相信', '。'],
            'This news is hard to believe.',
            'Kabar ini sulit dipercaya.',
          ),
        },
        { kind: K.Listen, word: '控制', options: ['空气', '公司', '控制'] },
        {
          kind: K.NewWord,
          word: '如何',
          example: say(
            ['如何', '缓解', '压力', '，', '是', '很', '多', '人', '关心', '的', '问题', '。'],
            'How to relieve stress is a question many people care about.',
            'Bagaimana meredakan stres adalah pertanyaan yang dipedulikan banyak orang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '意识',
          example: say(
            ['她', '意识', '到', '自己', '需要', '休息', '。'],
            'She realised she needed rest.',
            'Dia menyadari bahwa dia perlu istirahat.',
          ),
          collocations: [say(['意识', '到'], 'to realise', 'menyadari')],
        },
        {
          kind: K.NewWord,
          word: '自身',
          example: say(
            ['我们', '要', '多', '关心', '自身', '的', '健康', '。'],
            'We should care more about our own health.',
            'Kita harus lebih memperhatikan kesehatan diri sendiri.',
          ),
        },
        {
          kind: K.NewWord,
          word: '似乎',
          example: say(
            ['她', '似乎', '有点儿', '不', '开心', '。'],
            'She seems a little unhappy.',
            'Dia sepertinya agak tidak senang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '仿佛',
          example: say(
            ['回', '到', '故乡', '，', '她', '仿佛', '回', '到', '了', '小时候', '。'],
            'Back in her hometown, she felt as if she were a child again.',
            'Kembali ke kampung halaman, dia seolah-olah kembali ke masa kecil.',
          ),
        },
        { kind: K.ChooseMeaning, word: '如何', options: ['如何', '为什么', '什么'] },
        { kind: K.Listen, word: '意识', options: ['意思', '已经', '意识'] },
        {
          kind: K.Contrast,
          words: ['似乎', '好像'],
          note: {
            en: '似乎 and 好像 both mean "it seems". 似乎 is more formal and used mostly in writing. 好像 is everyday and can also mean "to be like": 好像……一样.',
            id: '似乎 dan 好像 sama-sama berarti "sepertinya". 似乎 lebih formal dan banyak dipakai dalam tulisan. 好像 dipakai sehari-hari dan juga bisa berarti "seperti": 好像……一样.',
          },
          sentence: say(
            ['他', '好像', '生病', '了', '，', '脸', '看', '起来', '很', '不', '好', '。'],
            "He seems to be ill; his face doesn't look good.",
            'Dia sepertinya sakit; wajahnya kelihatan pucat.',
          ),
        },
        {
          kind: K.Collocate,
          pairs: [
            ['缓解', '压力'],
            ['克服', '困难'],
            ['控制', '情绪'],
            ['调整', '心态'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['运动', '可以', '缓解', '工作', '的', '压力', '。'],
            'Exercise can relieve the pressure of work.',
            'Olahraga bisa meredakan tekanan kerja.',
          ),
          distractors: ['控制', '如何'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '意识', '到', '自己', '需要', '调整', '心态', '。'],
            'She realised she needed to adjust her mindset.',
            'Dia menyadari perlu menyesuaikan sikap mentalnya.',
          ),
          distractors: ['安慰', '似乎'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['工作', '压力', '大', '的', '时候', '，', '你', '如何', '缓解', '？'],
            'When work is stressful, how do you relieve it?',
            'Saat tekanan kerja berat, bagaimana kamu meredakannya?',
          ),
          options: [
            say(
              ['我', '会', '去', '跑步', '，', '或者', '跟', '朋友', '聊', '天', '。'],
              'I go running or chat with friends.',
              'Aku pergi lari atau mengobrol dengan teman.',
            ),
            say(['我', '昨天', '去', '了', '银行', '。'], 'I went to the bank yesterday.', 'Kemarin aku ke bank.'),
            say(['我', '的', '公司', '很', '大', '。'], 'My company is big.', 'Perusahaanku besar.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['难以', '自身', '仿佛', '意识'] },
      ],
    },
    {
      id: 'hsk5-u4-l5',
      title: { en: 'Reading: an interview on stress', id: 'Membaca: wawancara tentang stres' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: INTERVIEW },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 349〕 似乎, 仿佛: it seems, as if',
              id: '〔五级 349〕 似乎, 仿佛: sepertinya, seolah-olah',
            },
            pattern: '主语 + 似乎 / 仿佛 + 动词 / 形容词',
            rule: {
              en: '似乎 means "it seems" and makes a statement less certain; it is more formal than 好像. 仿佛 means "as if" and compares a situation with something it is not really: 她仿佛回到了小时候. Both go before the verb or adjective.',
              id: '似乎 berarti "sepertinya" dan membuat pernyataan kurang pasti; lebih formal daripada 好像. 仿佛 berarti "seolah-olah" dan membandingkan keadaan dengan sesuatu yang sebenarnya tidak terjadi: 她仿佛回到了小时候. Keduanya diletakkan sebelum kata kerja atau kata sifat.',
            },
            examples: [
              say(
                ['有的', '人', '觉得', '失眠', '是', '小', '问题', '，', '似乎', '不用', '管', '。'],
                'Some people think sleeplessness is a small problem that needs no attention.',
                'Ada yang menganggap susah tidur masalah kecil yang tidak perlu diurus.',
              ),
              say(
                ['她', '似乎', '有点儿', '不', '开心', '。'],
                'She seems a little unhappy.',
                'Dia sepertinya agak tidak senang.',
              ),
              say(
                ['回', '到', '故乡', '，', '她', '仿佛', '回', '到', '了', '小时候', '。'],
                'Back in her hometown, she felt as if she were a child again.',
                'Kembali ke kampung halaman, dia seolah-olah kembali ke masa kecil.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 370〕 X也不是，Y也不是: neither X nor Y feels right',
              id: '〔五级 370〕 X也不是，Y也不是: serba salah',
            },
            pattern: '动词1 + 也不是，动词2 + 也不是',
            rule: {
              en: 'Two opposite verbs, each followed by 也不是, describe being stuck: whatever you do feels wrong. It shows worry, nervousness or not knowing what to do.',
              id: 'Dua kata kerja yang berlawanan, masing-masing diikuti 也不是, menggambarkan keadaan serba salah: apa pun yang dilakukan terasa tidak benar. Pola ini menunjukkan rasa cemas, gugup, atau bingung.',
            },
            examples: [
              say(
                ['半夜', '醒', '来', '，', '我', '睡', '也', '不', '是', '，', '起', '也', '不', '是', '。'],
                'I wake up in the night and can neither sleep nor get up.',
                'Tengah malam terbangun, mau tidur tidak bisa, mau bangun juga tidak.',
              ),
              say(
                [
                  '第',
                  '一',
                  '次',
                  '发言',
                  '以前',
                  '，',
                  '她',
                  '紧张',
                  '得',
                  '坐',
                  '也',
                  '不',
                  '是',
                  '，',
                  '站_stand',
                  '也',
                  '不',
                  '是',
                  '。',
                ],
                'Before speaking for the first time, she was so nervous she could neither sit nor stand.',
                'Sebelum berbicara pertama kali, dia gugup sampai duduk salah, berdiri pun salah.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: INTERVIEW,
          question: {
            prompt: say(
              ['换', '了', '城市', '和', '工作', '以后', '，', '很', '多', '年轻', '人', '常常', '怎么样', '？'],
              'What often happens to young people after changing city and job?',
              'Apa yang sering dialami anak muda setelah pindah kota dan pekerjaan?',
            ),
            options: [
              say(['生病'], 'They fall ill', 'Jatuh sakit'),
              say(['吃', '得', '很', '多'], 'They eat a lot', 'Makan banyak'),
              say(['不', '想', '工作'], "They don't want to work", 'Tidak mau bekerja'),
              say(['失眠'], 'They sleep badly', 'Susah tidur'),
            ],
            answer: 3,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: INTERVIEW,
          question: {
            prompt: say(
              ['长期', '缺乏', '睡眠', '，', '白天', '会', '怎么样', '？'],
              'What happens in the day after a long lack of sleep?',
              'Apa yang terjadi di siang hari jika lama kurang tidur?',
            ),
            options: [
              say(['想', '多', '吃', '饭'], 'You want to eat more', 'Ingin makan lebih banyak'),
              say(['显得', '没有', '精神'], 'You look listless', 'Tampak tidak bersemangat'),
              say(['更', '有', '精力'], 'You have more energy', 'Lebih bertenaga'),
              say(['心情', '特别', '好'], 'You feel great', 'Perasaan sangat senang'),
            ],
            answer: 1,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: INTERVIEW,
          question: {
            prompt: say(
              ['医生', '觉得', '很', '多', '人', '忽视', '了', '什么', '？'],
              'What does the doctor think many people neglect?',
              'Menurut dokter, apa yang diabaikan banyak orang?',
            ),
            options: [
              say(['家人', '朋友'], 'Family and friends', 'Keluarga dan teman'),
              say(['吃', '饭', '时间'], 'Mealtimes', 'Waktu makan'),
              say(['心理', '健康'], 'Mental health', 'Kesehatan mental'),
              say(['工作', '任务'], 'Work tasks', 'Tugas kerja'),
            ],
            answer: 2,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: INTERVIEW,
          question: {
            prompt: say(
              ['下面', '哪个', '是', '医生', '的', '建议', '？'],
              "Which is the doctor's advice?",
              'Mana saran dokter?',
            ),
            options: [
              say(
                ['每', '天', '工作', '到', '半夜'],
                'Work until midnight every day',
                'Bekerja sampai tengah malam setiap hari',
              ),
              say(['不要', '跟', '朋友', '聊', '天'], "Don't chat with friends", 'Jangan mengobrol dengan teman'),
              say(['多', '喝', '咖啡'], 'Drink more coffee', 'Minum lebih banyak kopi'),
              say(
                ['痛苦', '的', '时候', '不要', '独自', '忍', '着'],
                "Don't bear your pain alone",
                'Jangan memendam penderitaan sendirian',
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
                '长期',
                '失眠',
                '会',
                '让',
                '人',
                '显得',
                '没有',
                '精神',
                '，',
                '情绪',
                '也',
                '会',
                '变',
                '得',
                '敏感',
                '。',
              ],
              'Long-term sleeplessness makes people look listless, and their moods become sensitive.',
              'Susah tidur jangka panjang membuat orang tampak tidak bersemangat, dan perasaannya jadi sensitif.',
            ),
            say(
              ['医生', '建议', '大家', '调整', '心态', '，', '不要', '过度', '工作', '。'],
              'The doctor advises everyone to adjust their mindset and not overwork.',
              'Dokter menyarankan semua orang menyesuaikan sikap mental dan tidak bekerja berlebihan.',
            ),
          ],
          gaps: [
            { line: 0, index: 5, options: ['觉得', '认为', '好像', '显得'] },
            { line: 0, index: 14, options: ['乐观', '坚强', '整齐', '敏感'] },
            { line: 1, index: 3, options: ['克服', '调整', '安慰', '控制'] },
            { line: 1, index: 7, options: ['过度', '过于', '简直', '反而'] },
          ],
        },
      ],
    },
    {
      id: 'hsk5-u4-l6',
      title: { en: 'Listening: a worried friend', id: 'Mendengar: teman yang khawatir' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: CALL,
          question: {
            prompt: say(
              ['丽娜', '昨天', '晚上', '怎么样', '？'],
              'How was Rina last night?',
              'Bagaimana Rina semalam?',
            ),
            options: [
              say(['跟', '同事', '吃', '饭'], 'She ate with colleagues', 'Makan bersama rekan kerja'),
              say(['没有', '睡', '好'], "She didn't sleep well", 'Tidak tidur nyenyak'),
              say(['加班', '到', '半夜'], 'She worked late until midnight', 'Lembur sampai tengah malam'),
              say(['去', '跑步', '了'], 'She went running', 'Pergi lari'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: CALL,
          question: {
            prompt: say(
              ['丽娜', '为什么', '压力', '很', '大', '？'],
              'Why is Rina under so much pressure?',
              'Mengapa Rina sangat tertekan?',
            ),
            options: [
              say(
                ['任务', '多', '，', '对', '自己', '要求', '过于', '严格'],
                'Lots of tasks, and she is too strict with herself',
                'Tugasnya banyak dan dia terlalu keras pada diri sendiri',
              ),
              say(['同事', '不', '热心'], 'Her colleagues are unhelpful', 'Rekan kerjanya tidak ramah'),
              say(['经理', '常常', '打断', '她'], 'The manager often interrupts her', 'Manajer sering memotongnya'),
              say(['她', '失恋', '了'], 'She has had a break-up', 'Dia patah hati'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: CALL,
          question: {
            prompt: say(
              ['李明', '建议', '丽娜', '做', '什么', '？'],
              'What does Li Ming suggest Rina do?',
              'Apa saran Li Ming untuk Rina?',
            ),
            options: [
              say(['回', '北京'], 'Go back to Beijing', 'Kembali ke Beijing'),
              say(['多', '喝', '咖啡'], 'Drink more coffee', 'Minum lebih banyak kopi'),
              say(['每', '天', '晚上', '跑', '跑步'], 'Go for a run every evening', 'Lari setiap malam'),
              say(['换', '一', '个', '工作'], 'Change jobs', 'Ganti pekerjaan'),
            ],
            answer: 2,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['丽娜', '换', '了', '城市', '和', '工作', '。'],
              'Rina changed city and job.',
              'Rina pindah kota dan pekerjaan.',
            ),
            say(['她', '开始', '常常', '失眠', '。'], 'She began to sleep badly.', 'Dia mulai sering susah tidur.'),
            say(
              ['白天', '她', '显得', '没有', '精神', '。'],
              'In the day she looked listless.',
              'Siang hari dia tampak tidak bersemangat.',
            ),
            say(
              ['李明', '劝', '她', '调整', '心态', '，', '多', '运动', '。'],
              'Li Ming urged her to adjust her mindset and exercise more.',
              'Li Ming membujuknya menyesuaikan sikap mental dan lebih banyak berolahraga.',
            ),
            say(
              ['后来', '她', '的', '睡眠', '渐渐', '好', '了', '。'],
              'Later her sleep gradually improved.',
              'Kemudian tidurnya perlahan membaik.',
            ),
          ],
          hint: { en: "Put Rina's story in order.", id: 'Urutkan cerita Rina.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['痛苦', '的', '时候', '，', '不要', '独自', '忍', '着', '。'],
            "When it hurts, don't bear it alone.",
            'Saat sedih, jangan dipendam sendirian.',
          ),
        },
      ],
    },
    {
      id: 'hsk5-u4-l7',
      title: { en: 'Writing: dealing with stress', id: 'Menulis: mengatasi stres' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['换', '了', '新', '工作', '以后', '，', '丽娜', '的', '压力', '很', '大', '。'],
              'After changing jobs, Rina was under a lot of pressure.',
              'Setelah ganti pekerjaan, Rina sangat tertekan.',
            ),
            say(
              ['她', '常常', '半夜', '醒', '来', '，', '睡', '也', '不', '是', '，', '起', '也', '不', '是', '。'],
              'She often woke in the night, unable to sleep or get up.',
              'Dia sering terbangun tengah malam, serba salah antara tidur dan bangun.',
            ),
            say(
              ['因为', '缺乏', '睡眠', '，', '她', '白天', '显得', '没有', '精神', '。'],
              'Because she lacked sleep, she looked listless during the day.',
              'Karena kurang tidur, siang hari dia tampak tidak bersemangat.',
            ),
            say(
              ['后来', '，', '她', '意识', '到', '自己', '需要', '调整', '心态', '。'],
              'Later she realised she needed to adjust her mindset.',
              'Kemudian dia menyadari perlu menyesuaikan sikap mentalnya.',
            ),
            say(
              ['她', '每', '天', '晚上', '去', '跑步', '，', '周末', '跟', '朋友', '聊', '天', '。'],
              'She went running every evening and chatted with friends at weekends.',
              'Dia lari setiap malam dan mengobrol dengan teman di akhir pekan.',
            ),
            say(
              ['渐渐', '地', '，', '她', '的', '睡眠', '好', '了', '，', '心态', '也', '乐观', '了', '。'],
              'Gradually her sleep got better and she became more optimistic.',
              'Perlahan tidurnya membaik dan sikapnya jadi lebih optimis.',
            ),
          ],
          removed: [1, 3],
          extra: [
            say(
              ['雅加达', '的', '夏天', '非常', '热', '。'],
              'Summer in Jakarta is very hot.',
              'Musim panas di Jakarta sangat panas.',
            ),
          ],
        },
        { kind: K.Retell, passage: SLEEP, keywords: ['失眠', '缺乏', '情绪', '意识', '调整'] },
        {
          kind: K.Compose,
          word: '缓解',
          model: say(
            ['听', '音乐', '可以', '帮', '我', '缓解', '压力', '。'],
            'Listening to music helps me relieve stress.',
            'Mendengarkan musik membantuku meredakan stres.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write about a time you were under a lot of stress: what caused it, how you felt, and how you dealt with it. Write at least 100 characters.',
            id: 'Tulis tentang saat kamu sangat tertekan: apa penyebabnya, bagaimana perasaanmu, dan bagaimana kamu mengatasinya. Tulis minimal 100 karakter.',
          },
          minChars: 100,
          targets: ['缓解', '调整', '情绪'],
          checklist: [
            {
              en: 'I said when it was and what caused the stress.',
              id: 'Aku menyebutkan kapan dan apa penyebab stresnya.',
            },
            { en: 'I described how I felt (情绪, 失眠…).', id: 'Aku menggambarkan perasaanku (情绪, 失眠…).' },
            { en: 'I explained what I did to cope.', id: 'Aku menjelaskan apa yang kulakukan untuk mengatasinya.' },
            {
              en: 'I used 似乎, 仿佛 or X也不是，Y也不是 once.',
              id: 'Aku memakai 似乎, 仿佛 atau X也不是，Y也不是 sekali.',
            },
          ],
          model: [
            say(
              ['上', '大学', '的', '时候', '，', '我', '曾经', '有', '一', '段', '时间', '压力', '特别', '大', '。'],
              'At university I once went through a very stressful time.',
              'Waktu kuliah, aku pernah mengalami masa yang sangat menekan.',
            ),
            say(
              [
                '那',
                '时候',
                '要',
                '准备',
                '考试',
                '，',
                '我',
                '常常',
                '失眠',
                '，',
                '半夜',
                '醒',
                '来',
                '，',
                '睡',
                '也',
                '不',
                '是',
                '，',
                '起',
                '也',
                '不',
                '是',
                '。',
              ],
              'I had exams to prepare for, often slept badly, and woke in the night unable to sleep or get up.',
              'Saat itu aku harus menyiapkan ujian, sering susah tidur, dan terbangun tengah malam dalam keadaan serba salah.',
            ),
            say(
              ['白天', '我', '显得', '没有', '精神', '，', '情绪', '也', '很', '消极', '。'],
              'In the day I looked listless and felt negative.',
              'Siang hari aku tampak tidak bersemangat dan perasaanku negatif.',
            ),
            say(
              [
                '后来',
                '，',
                '我',
                '意识',
                '到',
                '这样',
                '下去',
                '会',
                '伤害',
                '身体',
                '，',
                '就',
                '开始',
                '调整',
                '自己',
                '的',
                '生活',
                '。',
              ],
              'Then I realised that going on like this would harm my health, so I began to change my routine.',
              'Kemudian aku sadar kalau terus begini akan merusak tubuh, jadi aku mulai mengatur ulang hidupku.',
            ),
            say(
              [
                '我',
                '每',
                '天',
                '晚上',
                '去',
                '跑步',
                '，',
                '周末',
                '跟',
                '朋友',
                '聊',
                '天',
                '，',
                '心情',
                '渐渐',
                '好',
                '了',
                '起来',
                '。',
              ],
              'I went running every evening and chatted with friends at weekends, and my mood slowly improved.',
              'Aku lari setiap malam dan mengobrol dengan teman di akhir pekan, dan suasana hatiku perlahan membaik.',
            ),
            say(
              ['我', '发现', '，', '运动', '和', '聊', '天', '都', '能', '缓解', '压力', '。'],
              'I found that exercise and chatting both relieve stress.',
              'Aku menemukan bahwa olahraga dan mengobrol bisa meredakan stres.',
            ),
            say(
              ['现在', '遇到', '困难', '的', '时候', '，', '我', '会', '提醒', '自己', '要', '乐观', '一点儿', '。'],
              'Now when I meet difficulties, I remind myself to be a bit more optimistic.',
              'Sekarang saat menghadapi kesulitan, aku mengingatkan diri untuk lebih optimis.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk5-u4-l8',
      title: { en: 'Review: stress and wellbeing', id: 'Ulasan: stres dan kesehatan mental' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '情绪', options: ['表情', '情绪', '心理'] },
        { kind: K.Listen, word: '睡眠', options: ['随便', '睡眠', '水平'] },
        {
          kind: K.Collocate,
          pairs: [
            ['克服', '困难'],
            ['承受', '压力'],
            ['缺乏', '睡眠'],
            ['控制', '情绪'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['显得', '觉得'],
          note: {
            en: '觉得 tells what the speaker thinks or feels (我觉得很累). 显得 tells how someone or something looks to others (她显得很累 "she looks tired").',
            id: '觉得 menyatakan apa yang dipikirkan atau dirasakan pembicara (我觉得很累). 显得 menyatakan bagaimana seseorang atau sesuatu terlihat oleh orang lain (她显得很累 "dia tampak lelah").',
          },
          sentence: say(
            ['我', '觉得', '这个', '办法', '很', '好', '。'],
            'I think this method is good.',
            'Menurutku cara ini bagus.',
          ),
        },
        {
          kind: K.Compose,
          word: '乐观',
          model: say(
            ['遇到', '困难', '的', '时候', '，', '我们', '要', '乐观', '一点儿', '。'],
            'When we meet difficulties, we should be a bit optimistic.',
            'Saat menghadapi kesulitan, kita harus sedikit lebih optimis.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['朋友', '心情', '不', '好', '的', '时候', '，', '我', '会', '去', '安慰', '他', '。'],
            'When a friend is feeling down, I go and comfort him.',
            'Saat teman sedang sedih, aku pergi menghiburnya.',
          ),
          distractors: ['控制', '忍'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '最近', '似乎', '很', '累', '，', '怎么', '了', '？'],
            "You seem very tired lately. What's up?",
            'Akhir-akhir ini kamu sepertinya sangat lelah. Ada apa?',
          ),
          options: [
            say(['这个', '电影', '很', '刺激', '。'], 'This film is exciting.', 'Film ini mendebarkan.'),
            say(
              ['工作', '太', '多', '了', '，', '我', '常常', '失眠', '。'],
              'Too much work; I often sleep badly.',
              'Pekerjaannya terlalu banyak, aku sering susah tidur.',
            ),
            say(['我', '的', '书架', '很', '整齐', '。'], 'My bookshelf is tidy.', 'Rak bukuku rapi.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['精力', '长期', '坚强', '反而'] },
        { kind: K.Listen, word: '缓解', options: ['还是', '缓解', '环境'] },
        { kind: K.Match, words: ['沉默', '低头', '过于', '如何'] },
      ],
    },
  ],
};
