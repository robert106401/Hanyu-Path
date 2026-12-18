import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** SPEECH is the text "Rina\". */
const SPEECH: Passage = {
  title: { en: "Rina's talk at her old university", id: 'Ceramah Rina di kampus lamanya' },
  lines: [
    {
      sentence: say(
        [
          '老师',
          '们',
          '，',
          '同学',
          '们',
          '，',
          '大家',
          '好',
          '！',
          '今天',
          '能',
          '回',
          '到',
          '这里',
          '，',
          '我',
          '非常',
          '高兴',
          '。',
        ],
        'Teachers and students, hello! I am very happy to be back here today.',
        'Bapak ibu guru dan teman-teman mahasiswa, halo! Saya sangat senang bisa kembali ke sini hari ini.',
      ),
    },
    {
      sentence: say(
        ['自从', '上', '大学', '开始', '学', '中文', '，', '到', '现在', '已经', '六', '年', '了', '。'],
        'It has been six years since I started learning Chinese at university.',
        'Sudah enam tahun sejak saya mulai belajar bahasa Mandarin di universitas.',
      ),
    },
    {
      sentence: say(
        ['初级', '阶段', '，', '我', '觉得', '汉字', '太', '难', '了', '，', '常常', '写', '了', '就', '忘', '。'],
        'At the beginning I found characters too hard and often forgot them as soon as I wrote them.',
        'Di tahap awal, saya merasa huruf Mandarin terlalu sulit dan sering lupa begitu selesai menulis.',
      ),
    },
    {
      sentence: say(
        ['王', '老师', '告诉', '我', '，', '记忆', '需要', '重复', '，', '每', '天', '都', '要', '反复', '练习', '。'],
        'Teacher Wang told me memory needs repetition and I had to practise again and again every day.',
        'Guru Wang bilang kepada saya, ingatan perlu pengulangan, dan setiap hari harus berlatih berulang-ulang.',
      ),
    },
    {
      sentence: say(
        [
          '我',
          '就',
          '每',
          '天',
          '早上',
          '专心',
          '读',
          '半',
          '个',
          '小时',
          '课文',
          '，',
          '晚上',
          '再',
          '写',
          '一',
          '遍',
          '。',
        ],
        'So every morning I read the text with full attention for half an hour, and wrote it out again at night.',
        'Jadi setiap pagi saya membaca teks dengan fokus selama setengah jam, lalu malamnya menulisnya lagi.',
      ),
    },
    {
      sentence: say(
        [
          '到',
          '了',
          '中级',
          '，',
          '题目',
          '的',
          '难度',
          '越',
          '来',
          '越',
          '大',
          '，',
          '我',
          '第',
          '一',
          '次',
          '考试',
          '没有',
          '及格',
          '。',
        ],
        'At intermediate level the questions got harder and harder, and I failed my first exam.',
        'Di tingkat menengah, soalnya makin sulit, dan ujian pertama saya tidak lulus.',
      ),
    },
    {
      sentence: say(
        [
          '我',
          '想',
          '来',
          '想',
          '去',
          '，',
          '决定',
          '去',
          '请教',
          '老师',
          '，',
          '虚心',
          '听',
          '老师',
          '的',
          '意见',
          '。',
        ],
        'After thinking it over and over, I decided to ask my teacher for advice and listen humbly.',
        'Setelah berpikir bolak-balik, saya memutuskan meminta nasihat guru dan mendengarkan sarannya dengan rendah hati.',
      ),
    },
    {
      sentence: say(
        ['老师', '说', '，', '我', '的', '问题', '不', '是', '不', '勤奋', '，', '而', '是', '方法', '不', '对', '。'],
        'My teacher said my problem was not a lack of effort but the wrong method.',
        'Guru bilang masalah saya bukan kurang rajin, melainkan caranya yang salah.',
      ),
    },
    {
      sentence: say(
        [
          '从',
          '那',
          '以后',
          '，',
          '我',
          '尝试',
          '先',
          '思考',
          '，',
          '再',
          '写作',
          '，',
          '写',
          '完',
          '以后',
          '自己',
          '改正',
          '错误',
          '。',
        ],
        'After that I tried thinking first, then writing, and correcting my own mistakes afterwards.',
        'Sejak itu saya mencoba berpikir dulu, baru menulis, lalu memperbaiki kesalahan sendiri.',
      ),
    },
    {
      sentence: say(
        [
          '到',
          '了',
          '高级',
          '，',
          '我',
          '已经',
          '能',
          '看',
          '懂',
          '中文',
          '新闻',
          '，',
          '或是',
          '用',
          '中文',
          '写',
          '文章',
          '了',
          '。',
        ],
        'By advanced level I could understand Chinese news or write articles in Chinese.',
        'Di tingkat lanjut, saya sudah bisa memahami berita berbahasa Mandarin atau menulis artikel dalam bahasa Mandarin.',
      ),
    },
    {
      sentence: say(
        [
          '学习',
          '的',
          '路',
          '很',
          '长',
          '，',
          '但是',
          '每',
          '一',
          '次',
          '进步',
          '都',
          '给',
          '我',
          '带',
          '来',
          '了',
          '很',
          '大',
          '的',
          '乐趣',
          '。',
        ],
        'The road of learning is long, but every step forward has brought me great joy.',
        'Jalan belajar itu panjang, tapi setiap kemajuan memberi saya kegembiraan besar.',
      ),
    },
    {
      sentence: say(
        [
          '我',
          '最',
          '大',
          '的',
          '体会',
          '是',
          '，',
          '只要',
          '方法',
          '对',
          '，',
          '时间',
          '足够',
          '，',
          '就',
          '一定',
          '能',
          '学',
          '好',
          '。',
        ],
        'My biggest lesson is that with the right method and enough time, you can definitely learn it well.',
        'Pelajaran terbesar saya: asal caranya benar dan waktunya cukup, pasti bisa belajar dengan baik.',
      ),
    },
    {
      sentence: say(
        ['希望', '大家', '也', '能', '找', '到', '学习', '的', '乐趣', '，', '谢谢', '大家', '！'],
        'I hope you can all find joy in learning too. Thank you!',
        'Semoga kalian juga bisa menemukan kegembiraan dalam belajar. Terima kasih!',
      ),
    },
  ],
};

/** CHAT is the text "Talking with Teacher Wang". */
const CHAT: Passage = {
  title: { en: 'Talking with Teacher Wang', id: 'Berbincang dengan Guru Wang' },
  lines: [
    {
      speaker: Character.Wang,
      sentence: say(
        ['丽娜', '，', '你', '讲', '得', '太', '好', '了', '，', '同学', '们', '都', '很', '喜欢', '。'],
        'Rina, you spoke wonderfully. The students loved it.',
        'Rina, kamu bicara sangat bagus. Para mahasiswa sangat suka.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['谢谢', '王', '老师', '！', '其实', '上', '台', '以前', '我', '很', '紧张', '。'],
        'Thank you, Teacher Wang! Actually I was nervous before going on stage.',
        'Terima kasih, Guru Wang! Sebenarnya sebelum naik panggung saya gugup.',
      ),
    },
    {
      speaker: Character.Wang,
      sentence: say(
        [
          '看',
          '不',
          '出来',
          '。',
          '你',
          '还',
          '记得',
          '第',
          '一',
          '次',
          '考试',
          '没有',
          '及格',
          '的',
          '时候',
          '吗',
          '？',
        ],
        "It didn't show. Do you remember when you failed your first exam?",
        'Tidak kelihatan. Kamu masih ingat waktu pertama kali tidak lulus ujian?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['当然', '记得', '，', '那', '天', '我', '拿', '着', '试卷', '哭', '了', '很', '久', '。'],
        'Of course. That day I held the exam paper and cried for a long time.',
        'Tentu ingat, hari itu saya memegang kertas ujian dan menangis lama.',
      ),
    },
    {
      speaker: Character.Wang,
      sentence: say(
        ['后来', '你', '很', '虚心', '，', '每', '个', '星期', '都', '来', '请教', '问题', '。'],
        'Then you were very humble and came to ask questions every week.',
        'Kemudian kamu sangat rendah hati dan setiap minggu datang bertanya.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['是', '您', '让', '我', '明白', '，', '学习', '不', '能', '只是', '重复', '，', '还', '要', '思考', '。'],
        'You helped me understand that learning is not just repetition; you also need to think.',
        'Andalah yang membuat saya paham bahwa belajar bukan hanya mengulang, tapi juga berpikir.',
      ),
    },
    {
      speaker: Character.Wang,
      sentence: say(
        ['现在', '你', '在', '公司', '写', '文章', '，', '写作', '水平', '进步', '了', '很', '多', '吧', '？'],
        'Now you write articles at your company. Your writing must have improved a lot?',
        'Sekarang kamu menulis artikel di kantor. Kemampuan menulismu pasti banyak kemajuan?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '进步',
          '了',
          '一些',
          '，',
          '我',
          '经常',
          '参考',
          '中国',
          '的',
          '报纸',
          '，',
          '尽量',
          '多',
          '读',
          '多',
          '写',
          '。',
        ],
        'Some. I often look at Chinese newspapers for reference and try to read and write as much as possible.',
        'Ada sedikit kemajuan. Saya sering merujuk koran Tiongkok dan berusaha banyak membaca dan menulis.',
      ),
    },
    {
      speaker: Character.Wang,
      sentence: say(
        ['很', '好', '，', '有', '空', '常', '回来', '看', '看', '！'],
        'Very good. Come back and visit when you have time!',
        'Bagus sekali, kalau ada waktu sering-seringlah mampir!',
      ),
    },
  ],
};

/** EXAM is the text "My first failed exam". */
const EXAM: Passage = {
  title: { en: 'My first failed exam', id: 'Ujian pertamaku yang gagal' },
  lines: [
    {
      sentence: say(
        ['丽娜', '上', '中级', '的', '时候', '，', '第', '一', '次', '考试', '没有', '及格', '。'],
        'When Rina was at intermediate level, she failed her first exam.',
        'Saat Rina di tingkat menengah, ujian pertamanya tidak lulus.',
      ),
    },
    {
      sentence: say(
        ['她', '拿', '着', '试卷', '，', '难过', '了', '很', '久', '。'],
        'She held the exam paper and was upset for a long time.',
        'Dia memegang kertas ujian dan sedih lama sekali.',
      ),
    },
    {
      sentence: say(
        ['她', '虚心', '去', '请教', '王', '老师', '。'],
        'She humbly went to ask Teacher Wang for advice.',
        'Dengan rendah hati dia meminta nasihat Guru Wang.',
      ),
    },
    {
      sentence: say(
        ['王', '老师', '告诉', '她', '，', '学习', '不', '能', '只是', '重复', '，', '还', '要', '思考', '。'],
        'Teacher Wang told her learning is not just repetition; you also need to think.',
        'Guru Wang memberitahunya bahwa belajar bukan hanya mengulang, tapi juga berpikir.',
      ),
    },
    {
      sentence: say(
        ['下', '一', '次', '考试', '，', '她', '有', '了', '很', '大', '的', '进步', '。'],
        'In the next exam she made great progress.',
        'Di ujian berikutnya, dia mengalami kemajuan besar.',
      ),
    },
  ],
};

/**
 * HSK5_UNIT11 takes Rina back to her old university in Jakarta to talk about
 * how she learned Chinese: levels, study habits, a failed exam and what she
 * learned from it. The main text is her talk; it uses 2025 levels 1–4,
 * earlier HSK 5 units and this unit's level-5 words only.
 * Grammar: 〔五级 351〕 自从, 〔五级 360〕 A来A去 and 〔五级 379〕 X来X去，都是 / 就是……. All text is original.
 */
export const HSK5_UNIT11: Unit = {
  id: 'hsk5-u11',
  level: 5,
  title: { en: 'How I learned Chinese', id: 'Cara aku belajar bahasa Mandarin' },
  scene: {
    en: 'Rina gives a talk at her old university about learning Chinese',
    id: 'Rina memberi ceramah di kampus lamanya tentang belajar bahasa Mandarin',
  },
  goal: {
    en: 'I can talk about how I learn a language and what helps me improve.',
    id: 'Saya bisa membicarakan cara saya belajar bahasa dan apa yang membantu saya berkembang.',
  },
  emblem: '进步',
  lessons: [
    {
      id: 'hsk5-u11-l1',
      title: { en: 'From beginner to advanced', id: 'Dari pemula sampai mahir' },
      teaches: ['初', '初级', '中级', '高级', '级', '阶段', '难度', '进步'],
      exercises: [
        {
          kind: K.NewWord,
          word: '初',
          example: say(
            ['九', '月', '初', '，', '新', '学期', '开始', '了', '。'],
            'At the beginning of September the new term started.',
            'Awal September, semester baru dimulai.',
          ),
        },
        {
          kind: K.NewWord,
          word: '初级',
          example: say(
            ['她', '在', '大学', '学', '了', '一', '年', '初级', '中文', '。'],
            'She studied elementary Chinese for a year at university.',
            'Dia belajar bahasa Mandarin tingkat dasar setahun di universitas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '中级',
          example: say(
            ['中级', '的', '课文', '比', '初级', '长', '多', '了', '。'],
            'Intermediate texts are much longer than elementary ones.',
            'Teks tingkat menengah jauh lebih panjang daripada tingkat dasar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '高级',
          example: say(
            ['弟弟', '想', '上', '高级', '中文', '课', '。'],
            'My brother wants to take an advanced Chinese class.',
            'Adik ingin ikut kelas bahasa Mandarin tingkat lanjut.',
          ),
        },
        { kind: K.ChooseMeaning, word: '初级', options: ['中级', '高级', '初级'] },
        {
          kind: K.NewWord,
          word: '级',
          example: say(
            ['她', '已经', '考', '过_guo', '了', '五', '级', '。'],
            'She has already passed level five.',
            'Dia sudah lulus tingkat lima.',
          ),
        },
        {
          kind: K.NewWord,
          word: '阶段',
          example: say(
            ['每', '个', '学习', '阶段', '都', '有', '不同', '的', '问题', '。'],
            'Every stage of learning has different problems.',
            'Setiap tahap belajar punya masalah yang berbeda.',
          ),
        },
        { kind: K.Listen, word: '阶段', options: ['解决', '阶段', '介绍'] },
        {
          kind: K.NewWord,
          word: '难度',
          example: say(
            ['这', '次', '考试', '的', '难度', '很', '大', '。'],
            'This exam is very difficult.',
            'Tingkat kesulitan ujian ini sangat tinggi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '进步',
          example: say(
            ['她', '的', '中文', '进步', '得', '很', '快', '。'],
            'Her Chinese is improving fast.',
            'Bahasa Mandarinnya maju dengan cepat.',
          ),
          collocations: [say(['有', '进步'], 'make progress', 'ada kemajuan')],
        },
        { kind: K.Listen, word: '进步', options: ['散步', '进步', '经过'] },
        { kind: K.ChooseMeaning, word: '难度', options: ['阶段', '进步', '难度'] },
        {
          kind: K.Collocate,
          pairs: [
            ['初级', '阶段'],
            ['难度', '大'],
            ['有', '进步'],
            ['月', '初'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['中级', '课文', '的', '难度', '越', '来', '越', '大', '。'],
            'Intermediate texts are getting harder and harder.',
            'Teks tingkat menengah makin lama makin sulit.',
          ),
          distractors: ['初级', '级'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '每', '个', '阶段', '都', '有', '很', '大', '的', '进步', '。'],
            'She made great progress at every stage.',
            'Dia mengalami kemajuan besar di setiap tahap.',
          ),
          distractors: ['难度', '高级'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '现在', '学', '到', '哪', '一', '级', '了', '？'],
            'Which level have you reached now?',
            'Sekarang kamu sudah sampai tingkat berapa?',
          ),
          options: [
            say(['我', '现在', '在', '公司', '上班', '。'], "I'm at work now.", 'Sekarang saya sedang di kantor.'),
            say(
              ['我', '家', '有', '五', '口', '人', '。'],
              'There are five people in my family.',
              'Keluarga saya lima orang.',
            ),
            say(
              ['我', '现在', '在', '学', '中级', '。'],
              "I'm studying intermediate now.",
              'Sekarang saya belajar tingkat menengah.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['初', '级', '高级', '进步'] },
      ],
    },
    {
      id: 'hsk5-u11-l2',
      title: { en: 'Focus and effort', id: 'Fokus dan usaha' },
      teaches: ['专心', '集中', '勤奋', '虚心', '请教', '尽量', '足够', '尝试'],
      exercises: [
        {
          kind: K.NewWord,
          word: '专心',
          example: say(
            ['上课', '的', '时候', '要', '专心', '听', '。'],
            'Listen with full attention in class.',
            'Saat pelajaran harus mendengarkan dengan fokus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '集中',
          example: say(
            ['考试', '以前', '，', '学生', '们', '集中', '在', '教室', '里', '。'],
            'Before the exam the students gathered in the classroom.',
            'Sebelum ujian, para siswa berkumpul di ruang kelas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '勤奋',
          example: say(
            ['她', '是', '一', '个', '很', '勤奋', '的', '学生', '。'],
            'She is a very hard-working student.',
            'Dia mahasiswa yang sangat rajin.',
          ),
        },
        { kind: K.ChooseMeaning, word: '勤奋', options: ['虚心', '勤奋', '专心'] },
        {
          kind: K.NewWord,
          word: '虚心',
          example: say(
            ['我们', '要', '虚心', '听', '别人', '的', '意见', '。'],
            "We should listen humbly to others' opinions.",
            'Kita harus mendengarkan pendapat orang lain dengan rendah hati.',
          ),
        },
        {
          kind: K.NewWord,
          word: '请教',
          example: say(
            ['有', '不', '懂', '的', '问题', '，', '她', '就', '去', '请教', '老师', '。'],
            "When she doesn't understand something, she asks her teacher.",
            'Kalau ada yang tidak dimengerti, dia bertanya kepada guru.',
          ),
        },
        { kind: K.Listen, word: '请教', options: ['请教', '轻松', '清楚'] },
        {
          kind: K.NewWord,
          word: '尽量',
          example: say(
            ['我', '会', '尽量', '每', '天', '学', '一', '个', '小时', '。'],
            "I'll try my best to study an hour every day.",
            'Aku akan berusaha belajar satu jam setiap hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '足够',
          example: say(
            ['学', '好', '一', '门', '语言', '需要', '足够', '的', '时间', '。'],
            'Learning a language well takes enough time.',
            'Menguasai sebuah bahasa butuh waktu yang cukup.',
          ),
        },
        {
          kind: K.NewWord,
          word: '尝试',
          example: say(
            ['她', '尝试', '用', '中文', '写', '日记', '。'],
            'She tried keeping a diary in Chinese.',
            'Dia mencoba menulis buku harian dalam bahasa Mandarin.',
          ),
        },
        { kind: K.Listen, word: '尝试', options: ['长城', '尝试', '常常'] },
        {
          kind: K.Contrast,
          words: ['专心', '集中'],
          note: {
            en: '专心 describes a person: absorbed in one thing (专心学习). 集中 is a verb: to bring together, for example your attention (集中精力) or people and things in one place.',
            id: '专心 menggambarkan orang: fokus pada satu hal (专心学习). 集中 adalah kata kerja: memusatkan atau mengumpulkan, misalnya perhatian (集中精力) atau orang dan barang di satu tempat.',
          },
          sentence: say(
            ['他', '看', '书', '的', '时候', '非常', '专心', '。'],
            'He reads with great concentration.',
            'Dia membaca dengan sangat fokus.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['有', '问题', '要', '虚心', '请教', '老师', '。'],
            'When you have questions, humbly ask your teacher.',
            'Kalau ada masalah, bertanyalah kepada guru dengan rendah hati.',
          ),
          distractors: ['尽量', '勤奋'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '会', '尽量', '多', '尝试', '新', '的', '方法', '。'],
            "I'll try new methods as much as I can.",
            'Aku akan sebisa mungkin mencoba cara baru.',
          ),
          distractors: ['足够', '专心'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '每', '天', '学习', '多', '长', '时间', '？'],
            'How long do you study each day?',
            'Setiap hari kamu belajar berapa lama?',
          ),
          options: [
            say(
              ['我', '每', '天', '坐', '地铁', '上班', '。'],
              'I take the metro to work every day.',
              'Setiap hari aku naik MRT ke kantor.',
            ),
            say(['我', '很', '喜欢', '吃', '水果', '。'], 'I really like fruit.', 'Aku sangat suka buah.'),
            say(
              ['我', '尽量', '每', '天', '学', '一', '个', '小时', '。'],
              'I try to study an hour a day.',
              'Aku berusaha belajar satu jam sehari.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['集中', '虚心', '足够', '尝试'] },
      ],
    },
    {
      id: 'hsk5-u11-l3',
      title: { en: 'Practice makes perfect', id: 'Latihan membuat sempurna' },
      teaches: ['重复', '反复', '记忆', '改正', '参考', '写作', '概括', '思考'],
      exercises: [
        {
          kind: K.NewWord,
          word: '重复',
          example: say(
            ['老师', '让', '我们', '重复', '这个', '句子', '。'],
            'The teacher had us repeat this sentence.',
            'Guru menyuruh kami mengulang kalimat ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '反复',
          example: say(
            ['这个', '词', '她', '反复', '练习', '了', '很', '多', '次', '。'],
            'She practised this word again and again.',
            'Dia berlatih kata ini berulang-ulang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '记忆',
          example: say(
            ['每', '天', '复习', '可以', '帮助', '记忆', '。'],
            'Reviewing every day helps memory.',
            'Mengulang setiap hari bisa membantu ingatan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '记忆', options: ['记忆', '重复', '思考'] },
        {
          kind: K.NewWord,
          word: '改正',
          example: say(
            ['写', '完', '以后', '，', '她', '自己', '改正', '错误', '。'],
            'After writing, she corrects her own mistakes.',
            'Setelah menulis, dia memperbaiki kesalahannya sendiri.',
          ),
          collocations: [say(['改正', '错误'], 'correct mistakes', 'memperbaiki kesalahan')],
        },
        {
          kind: K.NewWord,
          word: '参考',
          example: say(
            ['写', '文章', '的', '时候', '，', '她', '常常', '参考', '中文', '报纸', '。'],
            'When writing articles she often consults Chinese newspapers.',
            'Saat menulis artikel, dia sering merujuk koran berbahasa Mandarin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '写作',
          example: say(
            ['她', '的', '写作', '水平', '越', '来', '越', '高', '。'],
            'Her writing is getting better and better.',
            'Kemampuan menulisnya makin lama makin baik.',
          ),
        },
        { kind: K.Listen, word: '写作', options: ['写作', '学校', '谢谢'] },
        {
          kind: K.NewWord,
          word: '概括',
          example: say(
            ['请', '用', '一', '句', '中文', '概括', '这', '篇', '文章', '。'],
            'Please sum up this article in one sentence.',
            'Tolong ringkas artikel ini dalam satu kalimat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '思考',
          example: say(
            ['学习', '的', '时候', '要', '多', '思考', '。'],
            'You should think a lot when you study.',
            'Saat belajar harus banyak berpikir.',
          ),
        },
        { kind: K.Listen, word: '思考', options: ['司机', '公司', '思考'] },
        {
          kind: K.Contrast,
          words: ['重复', '反复'],
          note: {
            en: '重复 means doing or saying the same thing again (重复一遍). 反复 stresses doing something many times, over and over, often before a verb (反复练习).',
            id: '重复 berarti melakukan atau mengucapkan hal yang sama lagi (重复一遍). 反复 menekankan melakukan sesuatu berkali-kali, sering diletakkan sebelum kata kerja (反复练习).',
          },
          sentence: say(
            ['请', '你', '再', '重复', '一', '遍', '。'],
            'Please repeat it once more.',
            'Tolong ulangi sekali lagi.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['写', '完', '以后', '要', '认真', '改正', '错误', '。'],
            'After writing you should carefully correct your mistakes.',
            'Setelah menulis harus memperbaiki kesalahan dengan serius.',
          ),
          distractors: ['参考', '概括'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这个', '句子', '她', '反复', '读', '了', '很', '多', '遍', '。'],
            'She read this sentence over and over.',
            'Dia membaca kalimat ini berulang-ulang.',
          ),
          distractors: ['重复', '记忆'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '能', '概括', '一下', '这', '篇', '课文', '吗', '？'],
            'Can you sum up this text?',
            'Bisakah kamu meringkas teks ini?',
          ),
          options: [
            say(
              ['可以', '，', '我', '明天', '去', '图书馆', '。'],
              "Yes, I'm going to the library tomorrow.",
              'Bisa, besok aku ke perpustakaan.',
            ),
            say(
              ['不行', '，', '我', '的', '手机', '坏', '了', '。'],
              'No, my phone is broken.',
              'Tidak bisa, ponselku rusak.',
            ),
            say(
              ['可以', '，', '这', '篇', '课文', '讲', '的', '是', '学习', '方法', '。'],
              "Yes, it's about study methods.",
              'Bisa, teks ini membahas cara belajar.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['改正', '参考', '写作', '思考'] },
      ],
    },
    {
      id: 'hsk5-u11-l4',
      title: { en: 'Exams and what they teach', id: 'Ujian dan pelajarannya' },
      teaches: ['试卷', '题目', '及格', '自从', '乐趣', '体会', '或是', '及'],
      exercises: [
        {
          kind: K.NewWord,
          word: '试卷',
          example: say(
            ['老师', '把', '试卷', '发', '给', '了', '大家', '。'],
            'The teacher handed out the exam papers.',
            'Guru membagikan kertas ujian kepada semua.',
          ),
        },
        {
          kind: K.NewWord,
          word: '题目',
          example: say(
            ['这', '道', '题目', '有点儿', '难', '。'],
            'This question is a bit hard.',
            'Soal ini agak sulit.',
          ),
        },
        {
          kind: K.NewWord,
          word: '及格',
          example: say(
            ['她', '第', '一', '次', '考试', '没有', '及格', '。'],
            'She failed her first exam.',
            'Ujian pertamanya tidak lulus.',
          ),
        },
        { kind: K.ChooseMeaning, word: '及格', options: ['题目', '试卷', '及格'] },
        {
          kind: K.NewWord,
          word: '自从',
          example: say(
            ['自从', '来', '到', '雅加达', '，', '她', '每', '天', '都', '很', '忙', '。'],
            'Since coming to Jakarta she has been busy every day.',
            'Sejak datang ke Jakarta, dia sibuk setiap hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '乐趣',
          example: say(
            ['她', '在', '学习', '中', '找', '到', '了', '很', '多', '乐趣', '。'],
            'She has found a lot of joy in studying.',
            'Dia menemukan banyak kegembiraan dalam belajar.',
          ),
        },
        { kind: K.Listen, word: '乐趣', options: ['去年', '热情', '乐趣'] },
        {
          kind: K.NewWord,
          word: '体会',
          example: say(
            ['这', '次', '失败', '让', '她', '体会', '到', '了', '方法', '的', '重要', '。'],
            'This failure taught her how important method is.',
            'Kegagalan ini membuatnya memahami pentingnya cara belajar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '或是',
          example: say(
            ['你', '可以', '写', '日记', '，', '或是', '写', '信', '。'],
            'You can write a diary or a letter.',
            'Kamu bisa menulis buku harian atau surat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '及',
          example: say(
            ['考试', '的', '时间', '及', '地点', '都', '在', '通知', '上', '。'],
            'The exam time and place are both on the notice.',
            'Waktu serta tempat ujian ada di pengumuman.',
          ),
        },
        { kind: K.Listen, word: '自从', options: ['自己', '最后', '自从'] },
        {
          kind: K.Contrast,
          words: ['或是', '还是'],
          note: {
            en: '还是 is used in questions that offer a choice (你喝茶还是咖啡？). 或是 (like 或者) is used in statements: "A or B, either is fine" (喝茶或是咖啡都可以).',
            id: '还是 dipakai dalam pertanyaan pilihan (你喝茶还是咖啡？). 或是 (seperti 或者) dipakai dalam pernyataan: "A atau B, mana saja boleh" (喝茶或是咖啡都可以).',
          },
          sentence: say(
            ['周末', '我', '常常', '看', '书', '或是', '听', '音乐', '。'],
            'At weekends I often read or listen to music.',
            'Akhir pekan aku sering membaca atau mendengarkan musik.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['自从', '开始', '学', '中文', '，', '她', '就', '很', '喜欢', '看', '中国', '电影', '。'],
            'Since she started learning Chinese, she has loved Chinese films.',
            'Sejak mulai belajar bahasa Mandarin, dia suka menonton film Tiongkok.',
          ),
          distractors: ['乐趣', '体会'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '张', '试卷', '的', '题目', '不', '太', '难', '。'],
            "The questions on this paper aren't too hard.",
            'Soal-soal di kertas ujian ini tidak terlalu sulit.',
          ),
          distractors: ['及格', '及'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '这', '次', '考试', '及格', '了', '吗', '？'],
            'Did you pass the exam this time?',
            'Ujian kali ini kamu lulus?',
          ),
          options: [
            say(['试卷', '是', '白色', '的', '。'], 'The exam paper is white.', 'Kertas ujiannya putih.'),
            say(
              ['及格', '了', '，', '比', '上', '次', '进步', '了', '很', '多', '。'],
              "Yes, I've improved a lot since last time.",
              'Lulus, jauh lebih maju dari sebelumnya.',
            ),
            say(
              ['及格', '了', '，', '我', '不', '喜欢', '喝', '咖啡', '。'],
              "Yes, I don't like coffee.",
              'Lulus, aku tidak suka kopi.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['试卷', '自从', '乐趣', '体会'] },
      ],
    },
    {
      id: 'hsk5-u11-l5',
      title: { en: 'Reading: a talk on learning Chinese', id: 'Membaca: ceramah tentang belajar bahasa Mandarin' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: SPEECH },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔五级 351〕 自从: since', id: '〔五级 351〕 自从: sejak' },
            pattern: '自从 + 时间 / 事情（+ 以后 / 以来），……',
            rule: {
              en: '自从 marks a point in the past from which something has been true until now. It only refers to the past. 以后 or 以来 often follows the time or event.',
              id: '自从 menandai suatu titik di masa lalu yang sejak itu sesuatu terus berlaku sampai sekarang. Hanya merujuk ke masa lalu. Sering diikuti 以后 atau 以来 setelah waktu atau peristiwa.',
            },
            examples: [
              say(
                ['自从', '上', '大学', '开始', '学', '中文', '，', '到', '现在', '已经', '六', '年', '了', '。'],
                'It has been six years since I started learning Chinese at university.',
                'Sudah enam tahun sejak saya mulai belajar bahasa Mandarin di universitas.',
              ),
              say(
                ['自从', '来', '到', '雅加达', '以后', '，', '她', '每', '天', '都', '很', '忙', '。'],
                'Since coming to Jakarta she has been busy every day.',
                'Sejak datang ke Jakarta, dia sibuk setiap hari.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔五级 360〕 A来A去: over and over', id: '〔五级 360〕 A来A去: bolak-balik' },
            pattern: '动词 + 来 + 动词 + 去',
            rule: {
              en: 'Repeating a verb with 来 and 去 means doing it over and over, back and forth: 想来想去 "think it over and over", 走来走去 "walk back and forth". It often comes before a result.',
              id: 'Mengulang kata kerja dengan 来 dan 去 berarti melakukannya berulang-ulang, bolak-balik: 想来想去 "berpikir bolak-balik", 走来走去 "mondar-mandir". Sering diikuti hasilnya.',
            },
            examples: [
              say(
                ['我', '想', '来', '想', '去', '，', '决定', '去', '请教', '老师', '。'],
                'After thinking it over and over, I decided to ask my teacher.',
                'Setelah berpikir bolak-balik, saya memutuskan bertanya kepada guru.',
              ),
              say(
                ['考试', '以前', '，', '她', '紧张', '得', '走', '来', '走', '去', '。'],
                'Before the exam she was so nervous she paced back and forth.',
                'Sebelum ujian, dia gugup sampai mondar-mandir.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 379〕 X来X去，都是 / 就是……: no matter how often…',
              id: '〔五级 379〕 X来X去，都是 / 就是……: berapa kali pun…',
            },
            pattern: '动词 + 来 + 动词 + 去，都是 / 就是 + ……',
            rule: {
              en: 'After A来A去, 都是 or 就是 says that however many times you do it, the result stays the same, often a little disappointing: 听来听去，都是一样的意见.',
              id: 'Setelah A来A去, 都是 atau 就是 menyatakan bahwa berapa kali pun dilakukan, hasilnya tetap sama, sering agak mengecewakan: 听来听去，都是一样的意见.',
            },
            examples: [
              say(
                ['我', '读', '来', '读', '去', '，', '就是', '不', '懂', '这个', '题目', '。'],
                'However many times I read it, I just could not understand this question.',
                'Berapa kali pun saya baca, tetap tidak mengerti soal ini.',
              ),
              say(
                ['他', '说', '来说', '去', '，', '都', '是', '那', '几', '句', '。'],
                'However much he talks, it is always the same few sentences.',
                'Berapa kali pun dia bicara, tetap kalimat yang itu-itu saja.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: SPEECH,
          question: {
            prompt: say(
              ['丽娜', '在', '初级', '阶段', '觉得', '什么', '最', '难', '？'],
              'What did Rina find hardest at elementary level?',
              'Apa yang paling sulit bagi Rina di tahap dasar?',
            ),
            options: [
              say(['说', '中文'], 'Speaking Chinese', 'Berbicara bahasa Mandarin'),
              say(['汉字'], 'Characters', 'Huruf Mandarin'),
              say(['听力'], 'Listening', 'Mendengar'),
              say(['写作'], 'Writing', 'Menulis'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: SPEECH,
          question: {
            prompt: say(
              ['丽娜', '第', '一', '次', '考试', '没有', '及格', '以后', '，', '做', '了', '什么', '？'],
              'What did Rina do after failing her first exam?',
              'Apa yang dilakukan Rina setelah ujian pertamanya tidak lulus?',
            ),
            options: [
              say(
                ['每', '天', '反复', '做', '试卷'],
                'Did exam papers again and again',
                'Setiap hari mengerjakan kertas ujian berulang-ulang',
              ),
              say(['去', '请教', '老师'], 'Asked her teacher for advice', 'Meminta nasihat guru'),
              say(['不', '学', '中文', '了'], 'Gave up Chinese', 'Berhenti belajar bahasa Mandarin'),
              say(['换', '了', '一', '个', '大学'], 'Changed universities', 'Pindah universitas'),
            ],
            answer: 1,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: SPEECH,
          question: {
            prompt: say(
              ['老师', '说', '丽娜', '的', '问题', '是', '什么', '？'],
              "What did the teacher say Rina's problem was?",
              'Menurut guru, apa masalah Rina?',
            ),
            options: [
              say(['不', '勤奋'], 'Not working hard', 'Tidak rajin'),
              say(['时间', '不够'], 'Not enough time', 'Waktunya tidak cukup'),
              say(['不', '专心'], 'Not concentrating', 'Tidak fokus'),
              say(['方法', '不', '对'], 'The wrong method', 'Caranya salah'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: SPEECH,
          question: {
            prompt: say(
              ['丽娜', '最', '大', '的', '体会', '是', '什么', '？'],
              "What is Rina's biggest lesson?",
              'Apa pelajaran terbesar Rina?',
            ),
            options: [
              say(['高级', '阶段', '最', '容易'], 'Advanced level is the easiest', 'Tingkat lanjut paling mudah'),
              say(['考试', '及格', '最', '重要'], 'Passing exams matters most', 'Lulus ujian paling penting'),
              say(
                ['方法', '对', '，', '时间', '足够', '，', '就', '能', '学', '好'],
                'With the right method and enough time, you can learn well',
                'Asal cara benar dan waktu cukup, pasti bisa',
              ),
              say(
                ['学', '中文', '不', '能', '有', '乐趣'],
                'Learning Chinese cannot be fun',
                'Belajar bahasa Mandarin tidak bisa menyenangkan',
              ),
            ],
            answer: 2,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['自从', '开始', '学', '中文', '，', '丽娜', '每', '天', '都', '反复', '练习', '。'],
              'Since she began learning Chinese, Rina has practised over and over every day.',
              'Sejak mulai belajar bahasa Mandarin, Rina berlatih berulang-ulang setiap hari.',
            ),
            say(
              ['她', '虚心', '请教', '老师', '，', '进步', '得', '很', '快', '。'],
              'She humbly asked her teacher for advice and made fast progress.',
              'Dia dengan rendah hati meminta nasihat guru dan maju dengan cepat.',
            ),
          ],
          gaps: [
            { line: 0, index: 0, options: ['或是', '及', '初', '自从'] },
            { line: 0, index: 9, options: ['专心', '反复', '尽量', '足够'] },
            { line: 1, index: 2, options: ['参考', '请教', '思考', '概括'] },
            { line: 1, index: 5, options: ['进步', '改正', '尝试', '重复'] },
          ],
        },
      ],
    },
    {
      id: 'hsk5-u11-l6',
      title: { en: 'Listening: back with Teacher Wang', id: 'Mendengar: bertemu lagi dengan Guru Wang' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: CHAT,
          question: {
            prompt: say(
              ['上', '台', '以前', '，', '丽娜', '怎么样', '？'],
              'How did Rina feel before going on stage?',
              'Bagaimana perasaan Rina sebelum naik panggung?',
            ),
            options: [
              say(['很', '累'], 'Very tired', 'Sangat lelah'),
              say(['很', '生气'], 'Very angry', 'Sangat marah'),
              say(['很', '紧张'], 'Very nervous', 'Sangat gugup'),
              say(['很', '高兴'], 'Very happy', 'Sangat senang'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: CHAT,
          question: {
            prompt: say(
              ['丽娜', '第', '一', '次', '考试', '没有', '及格', '的', '那', '天', '做', '了', '什么', '？'],
              'What did Rina do the day she failed her first exam?',
              'Apa yang dilakukan Rina pada hari ujian pertamanya tidak lulus?',
            ),
            options: [
              say(['给', '妈妈', '打电话'], 'Called her mum', 'Menelepon ibunya'),
              say(['跟', '同学', '去', '吃', '饭'], 'Went to eat with classmates', 'Makan bersama teman-teman'),
              say(
                ['拿', '着', '试卷', '哭', '了', '很', '久'],
                'Held the exam paper and cried for a long time',
                'Memegang kertas ujian dan menangis lama',
              ),
              say(['去', '请教', '王', '老师'], 'Went to ask Teacher Wang', 'Bertanya kepada Guru Wang'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: CHAT,
          question: {
            prompt: say(
              ['丽娜', '现在', '怎么', '提高', '写作', '水平', '？'],
              'How does Rina improve her writing now?',
              'Bagaimana Rina meningkatkan kemampuan menulisnya sekarang?',
            ),
            options: [
              say(
                ['参考', '中国', '的', '报纸', '，', '多', '读', '多', '写'],
                'Consults Chinese newspapers and reads and writes a lot',
                'Merujuk koran Tiongkok, banyak membaca dan menulis',
              ),
              say(
                ['每', '个', '星期', '上', '写作', '课'],
                'Takes a writing class every week',
                'Ikut kelas menulis setiap minggu',
              ),
              say(
                ['请', '王', '老师', '改', '文章'],
                'Asks Teacher Wang to correct her articles',
                'Meminta Guru Wang memperbaiki artikelnya',
              ),
              say(
                ['反复', '做', '试卷'],
                'Does exam papers again and again',
                'Mengerjakan kertas ujian berulang-ulang',
              ),
            ],
            answer: 0,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['丽娜', '上', '大学', '的', '时候', '开始', '学', '中文', '。'],
              'Rina started learning Chinese at university.',
              'Rina mulai belajar bahasa Mandarin saat kuliah.',
            ),
            say(
              ['初级', '阶段', '，', '她', '每', '天', '反复', '练习', '汉字', '。'],
              'At elementary level she practised characters over and over every day.',
              'Di tahap dasar, dia berlatih huruf Mandarin berulang-ulang setiap hari.',
            ),
            say(
              ['到', '了', '中级', '，', '她', '第', '一', '次', '考试', '没有', '及格', '。'],
              'At intermediate level she failed her first exam.',
              'Di tingkat menengah, ujian pertamanya tidak lulus.',
            ),
            say(
              ['她', '虚心', '请教', '老师', '，', '换', '了', '学习', '方法', '。'],
              'She humbly asked her teacher and changed her study method.',
              'Dia dengan rendah hati bertanya kepada guru dan mengganti cara belajar.',
            ),
            say(
              ['现在', '她', '能', '用', '中文', '写', '文章', '了', '。'],
              'Now she can write articles in Chinese.',
              'Sekarang dia bisa menulis artikel dalam bahasa Mandarin.',
            ),
          ],
          hint: { en: "Put Rina's learning story in order.", id: 'Urutkan kisah belajar Rina.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['学习', '不', '能', '只是', '重复', '，', '还', '要', '思考', '。'],
            'Learning is not just repetition; you also need to think.',
            'Belajar bukan hanya mengulang, tapi juga berpikir.',
          ),
        },
      ],
    },
    {
      id: 'hsk5-u11-l7',
      title: { en: 'Writing: my learning story', id: 'Menulis: kisah belajarku' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['刚', '开始', '学', '中文', '的', '时候', '，', '我', '觉得', '说', '中文', '特别', '难', '。'],
              'When I started learning Chinese, I found speaking especially hard.',
              'Saat mulai belajar bahasa Mandarin, aku merasa berbicara sangat sulit.',
            ),
            say(
              ['我', '说', '的', '中文', '，', '中国', '朋友', '常常', '听', '不', '懂', '。'],
              'My Chinese friends often could not understand my Chinese.',
              'Teman-teman Tiongkok sering tidak mengerti ucapanku.',
            ),
            say(
              ['后来', '，', '我', '每', '天', '听', '中文', '歌', '，', '反复', '跟', '着', '唱', '。'],
              'Later I listened to Chinese songs every day and sang along over and over.',
              'Kemudian aku mendengarkan lagu Mandarin setiap hari dan ikut bernyanyi berulang-ulang.',
            ),
            say(
              ['我', '还', '尽量', '找', '机会', '跟', '中国', '人', '聊', '天', '。'],
              'I also took every chance to chat with Chinese people.',
              'Aku juga sebisa mungkin mencari kesempatan mengobrol dengan orang Tiongkok.',
            ),
            say(
              ['半', '年', '以后', '，', '我', '说', '中文', '有', '了', '很', '大', '的', '进步', '。'],
              'Half a year later my spoken Chinese had improved a lot.',
              'Setengah tahun kemudian, kemampuan bicaraku sangat maju.',
            ),
            say(
              ['现在', '说', '中文', '已经', '是', '我', '的', '一', '个', '乐趣', '了', '。'],
              'Now speaking Chinese has become one of my joys.',
              'Sekarang berbicara bahasa Mandarin sudah menjadi salah satu kegembiraanku.',
            ),
          ],
          removed: [2, 4],
          extra: [
            say(
              ['雅加达', '的', '公寓', '租金', '越', '来', '越', '贵', '。'],
              'Flat rents in Jakarta are getting more and more expensive.',
              'Sewa apartemen di Jakarta makin lama makin mahal.',
            ),
          ],
        },
        { kind: K.Retell, passage: EXAM, keywords: ['及格', '试卷', '请教', '思考', '进步'] },
        {
          kind: K.Compose,
          word: '自从',
          model: say(
            ['自从', '学', '了', '中文', '，', '我', '交', '了', '很', '多', '中国', '朋友', '。'],
            'Since learning Chinese I have made many Chinese friends.',
            'Sejak belajar bahasa Mandarin, aku punya banyak teman Tiongkok.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write about how you learn Chinese: what was hard at the start, what methods help you, and what you have learned from it. Write at least 100 characters.',
            id: 'Tulis tentang caramu belajar bahasa Mandarin: apa yang sulit di awal, cara apa yang membantu, dan apa yang kamu pelajari darinya. Tulis minimal 100 karakter.',
          },
          minChars: 100,
          targets: ['自从', '反复', '体会'],
          checklist: [
            { en: 'I said when I started and what was hard.', id: 'Aku menyebutkan kapan mulai dan apa yang sulit.' },
            { en: 'I described at least two study methods.', id: 'Aku menjelaskan minimal dua cara belajar.' },
            { en: 'I said what progress I have made.', id: 'Aku menyebutkan kemajuan yang sudah kucapai.' },
            { en: 'I used A来A去 once.', id: 'Aku memakai A来A去 sekali.' },
          ],
          model: [
            say(
              [
                '自从',
                '去年',
                '开始',
                '学',
                '中文',
                '，',
                '我',
                '每',
                '天',
                '都',
                '会',
                '学习',
                '一',
                '个',
                '小时',
                '。',
              ],
              'Since I started learning Chinese last year, I study for an hour every day.',
              'Sejak mulai belajar bahasa Mandarin tahun lalu, aku belajar satu jam setiap hari.',
            ),
            say(
              ['初级', '阶段', '，', '我', '觉得', '汉字', '最', '难', '，', '常常', '记', '不', '住', '。'],
              'At elementary level I found characters hardest and often could not remember them.',
              'Di tahap dasar, aku merasa huruf Mandarin paling sulit dan sering tidak bisa mengingatnya.',
            ),
            say(
              ['我', '想', '来', '想', '去', '，', '决定', '每', '天', '早上', '反复', '写', '十', '个', '汉字', '。'],
              'After thinking it over, I decided to write ten characters over and over every morning.',
              'Setelah berpikir bolak-balik, aku memutuskan menulis sepuluh huruf berulang-ulang setiap pagi.',
            ),
            say(
              ['晚上', '我', '还', '会', '听', '中文', '歌', '，', '或是', '看', '中文', '电影', '。'],
              'In the evenings I also listen to Chinese songs or watch Chinese films.',
              'Malam hari aku juga mendengarkan lagu Mandarin atau menonton film Mandarin.',
            ),
            say(
              ['有', '不', '懂', '的', '问题', '，', '我', '就', '虚心', '请教', '老师', '和', '中国', '朋友', '。'],
              'When I do not understand something, I humbly ask my teacher and Chinese friends.',
              'Kalau ada yang tidak kumengerti, aku bertanya dengan rendah hati kepada guru dan teman Tiongkok.',
            ),
            say(
              ['现在', '我', '已经', '能', '用', '中文', '聊', '天', '了', '，', '进步', '很', '大', '。'],
              'Now I can already chat in Chinese; I have made great progress.',
              'Sekarang aku sudah bisa mengobrol dalam bahasa Mandarin, kemajuanku besar.',
            ),
            say(
              ['我', '的', '体会', '是', '，', '学习', '要', '勤奋', '，', '也', '要', '有', '好', '的', '方法', '。'],
              'What I have learned is that you need hard work and a good method.',
              'Pelajaran yang kudapat: belajar harus rajin dan juga harus punya cara yang baik.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk5-u11-l8',
      title: { en: 'Review: how I learned Chinese', id: 'Ulasan: cara aku belajar bahasa Mandarin' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '请教', options: ['请教', '尝试', '概括'] },
        { kind: K.Listen, word: '及格', options: ['机场', '及格', '季节'] },
        {
          kind: K.Collocate,
          pairs: [
            ['改正', '错误'],
            ['反复', '练习'],
            ['有', '乐趣'],
            ['虚心', '请教'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['重复', '反复'],
          note: {
            en: '重复 means doing or saying the same thing again (重复一遍). 反复 stresses doing something many times, over and over, often before a verb (反复练习).',
            id: '重复 berarti melakukan atau mengucapkan hal yang sama lagi (重复一遍). 反复 menekankan melakukan sesuatu berkali-kali, sering diletakkan sebelum kata kerja (反复练习).',
          },
          sentence: say(
            ['这个', '句子', '她', '反复', '读', '了', '十', '遍', '。'],
            'She read this sentence over and over, ten times.',
            'Dia membaca kalimat ini berulang-ulang sepuluh kali.',
          ),
        },
        {
          kind: K.Compose,
          word: '尽量',
          model: say(
            ['我', '会', '尽量', '每', '天', '说', '半', '个', '小时', '中文', '。'],
            "I'll try to speak Chinese for half an hour every day.",
            'Aku akan berusaha berbicara bahasa Mandarin setengah jam setiap hari.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '想', '来', '想', '去', '，', '还是', '决定', '去', '请教', '老师', '。'],
            'After thinking it over, she still decided to ask her teacher.',
            'Setelah berpikir bolak-balik, dia tetap memutuskan bertanya kepada guru.',
          ),
          distractors: ['自从', '尝试'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['王', '老师', '，', '这', '道', '题目', '我', '读', '来', '读', '去', '都', '不', '懂', '。'],
            "Teacher Wang, however many times I read this question, I don't get it.",
            'Guru Wang, berapa kali pun saya baca soal ini, tetap tidak mengerti.',
          ),
          options: [
            say(['我', '是', '你', '的', '老师', '。'], "I'm your teacher.", 'Saya gurumu.'),
            say(['试卷', '在', '桌子', '上', '。'], 'The paper is on the desk.', 'Kertas ujiannya di atas meja.'),
            say(
              ['别', '着急', '，', '我们', '一起', '看', '看', '。'],
              "Don't worry, let's look at it together.",
              'Jangan khawatir, mari kita lihat bersama.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['中级', '阶段', '记忆', '题目'] },
        { kind: K.Listen, word: '勤奋', options: ['亲人', '心情', '勤奋'] },
        { kind: K.Match, words: ['专心', '难度', '写作', '或是'] },
      ],
    },
  ],
};
