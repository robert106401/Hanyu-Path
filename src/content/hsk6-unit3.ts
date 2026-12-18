import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** MEETING is Rina's first talk with her supervisor, the unit's main reading text. */
const MEETING: Passage = {
  title: { en: 'A talk with my supervisor', id: 'Bicara dengan dosen pembimbing' },
  lines: [
    {
      sentence: say(
        [
          '开学',
          '第',
          '三',
          '个',
          '星期',
          '，',
          '丽娜',
          '第',
          '一',
          '次',
          '去',
          '办公室',
          '见',
          '她',
          '的',
          '导师',
          '。',
        ],
        'In the third week of term, Rina went to see her supervisor in the office for the first time.',
        'Pada minggu ketiga kuliah, Rina pertama kali menemui dosen pembimbingnya di kantor.',
      ),
    },
    {
      sentence: say(
        ['导师', '问', '她', '，', '你', '的', '论文', '课题', '想', '好', '了', '吗', '？'],
        'The supervisor asked her: have you decided on your thesis topic?',
        'Dosen pembimbing bertanya: sudah kamu tentukan topik tesismu?',
      ),
    },
    {
      sentence: say(
        [
          '丽娜',
          '说',
          '，',
          '想',
          '好',
          '了',
          '，',
          '我',
          '想',
          '研究',
          '中国',
          '和',
          '印度尼西亚',
          '的',
          '年轻',
          '人',
          '看',
          '新闻',
          '的',
          '习惯',
          '有',
          '什么',
          '不同',
          '。',
        ],
        'Rina said: yes, I want to study how young people in China and Indonesia differ in the way they read news.',
        'Rina berkata: sudah, aku ingin meneliti perbedaan kebiasaan anak muda Tiongkok dan Indonesia membaca berita.',
      ),
    },
    {
      sentence: say(
        ['导师', '说', '，', '这个', '题目', '太', '大', '了', '，', '两', '年', '时间', '写', '不', '完', '。'],
        'The supervisor said: that topic is too big, you can’t finish it in two years.',
        'Dosen pembimbing berkata: topik itu terlalu besar, dua tahun tidak akan selesai.',
      ),
    },
    {
      sentence: say(
        ['我', '一再', '提醒', '学生', '，', '论文', '的', '题目', '要', '小', '而', '具体', '。'],
        'I keep reminding students that a thesis topic should be small and specific.',
        'Aku berulang kali mengingatkan mahasiswa bahwa topik tesis harus kecil dan spesifik.',
      ),
    },
    {
      sentence: say(
        [
          '丽娜',
          '想',
          '了',
          '想',
          '说',
          '，',
          '那',
          '我',
          '只_zhi',
          '研究',
          '雅加达',
          '的',
          '大学生',
          '用',
          '手机',
          '看',
          '新闻',
          '的',
          '习惯',
          '，',
          '可以',
          '吗',
          '？',
        ],
        'Rina thought for a moment: then I’ll only study how university students in Jakarta read news on their phones. Is that all right?',
        'Rina berpikir sejenak: kalau begitu aku hanya meneliti kebiasaan mahasiswa Jakarta membaca berita lewat ponsel, boleh?',
      ),
    },
    {
      sentence: say(
        [
          '导师',
          '说',
          '，',
          '这个',
          '思路',
          '好多',
          '了',
          '，',
          '下',
          '一',
          '步',
          '你',
          '要',
          '先',
          '搜集',
          '相关',
          '的',
          '文献',
          '。',
        ],
        'The supervisor said: that’s a much better line of thought. Next, gather the relevant literature.',
        'Dosen pembimbing berkata: alur pikir ini jauh lebih baik. Langkah berikutnya, kumpulkan literatur yang relevan.',
      ),
    },
    {
      sentence: say(
        [
          '到',
          '这个',
          '月',
          '底',
          '为止',
          '，',
          '你',
          '先',
          '读',
          '二',
          '十',
          '篇',
          '文献',
          '，',
          '把',
          '要点',
          '记',
          '下来',
          '。',
        ],
        'By the end of this month, read twenty sources and note down the main points.',
        'Sampai akhir bulan ini, baca dulu dua puluh sumber dan catat poin utamanya.',
      ),
    },
    {
      sentence: say(
        [
          '丽娜',
          '问',
          '，',
          '老师',
          '，',
          '我',
          '还',
          '有',
          '一',
          '个',
          '疑惑',
          '，',
          '别人',
          '的',
          '观点',
          '可以',
          '直接',
          '用',
          '吗',
          '？',
        ],
        'Rina asked: I still have one doubt. Can I use other people’s ideas directly?',
        'Rina bertanya: Pak, aku masih ragu satu hal, bolehkah pendapat orang lain langsung dipakai?',
      ),
    },
    {
      sentence: say(
        [
          '导师',
          '说',
          '，',
          '可以',
          '用',
          '，',
          '但是',
          '要',
          '写',
          '清楚',
          '来源',
          '，',
          '千万',
          '不',
          '能',
          '抄',
          '。',
        ],
        'The supervisor said: you can, but write the source clearly. Never copy.',
        'Dosen pembimbing berkata: boleh, tapi tulis sumbernya dengan jelas, jangan sekali-kali menjiplak.',
      ),
    },
    {
      sentence: say(
        [
          '每',
          '两',
          '个',
          '星期',
          '，',
          '你',
          '要',
          '把',
          '论文',
          '的',
          '进度',
          '告诉',
          '我',
          '，',
          '不要',
          '拖延',
          '。',
        ],
        'Tell me how the thesis is going every two weeks, and don’t put things off.',
        'Setiap dua minggu, beri tahu aku kemajuan tesismu, jangan menunda-nunda.',
      ),
    },
    {
      sentence: say(
        ['丽娜', '说', '，', '谢谢', '老师', '，', '我', '会', '再三', '检查', '，', '按时', '完成', '。'],
        'Rina said: thank you, I’ll check everything carefully and finish on time.',
        'Rina berkata: terima kasih, aku akan memeriksa berkali-kali dan selesai tepat waktu.',
      ),
    },
  ],
};

/** LIBRARY is Li Ming finding Rina in the library late, the unit's listening dialogue. */
const LIBRARY: Passage = {
  title: { en: 'Late in the library', id: 'Malam di perpustakaan' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '这么', '晚', '了', '，', '你', '怎么', '还', '在', '图书馆', '？'],
        'Rina, it’s so late. Why are you still in the library?',
        'Rina, sudah malam begini, kenapa kamu masih di perpustakaan?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '在', '搜集', '文献', '，', '导师', '让', '我', '月', '底', '以前', '读', '二', '十', '篇', '。'],
        'I’m gathering sources. My supervisor wants me to read twenty by the end of the month.',
        'Aku mengumpulkan literatur. Dosen pembimbing memintaku membaca dua puluh sebelum akhir bulan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['这么', '多', '！', '你', '读', '得', '完', '吗', '？'],
        'That many! Can you finish them?',
        'Banyak sekali! Kamu bisa selesai?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '读',
          '得',
          '完',
          '。',
          '我',
          '每',
          '天',
          '读',
          '两',
          '篇',
          '，',
          '把',
          '要点',
          '粘贴',
          '到',
          '一',
          '个',
          '文档',
          '里',
          '。',
        ],
        'Yes. I read two a day and paste the main points into one document.',
        'Bisa. Setiap hari aku baca dua dan menempel poin utamanya ke satu dokumen.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['这个', '办法', '不错', '。', '论文', '的', '目录', '写', '好', '了', '吗', '？'],
        'Good idea. Have you written the table of contents?',
        'Cara yang bagus. Daftar isi tesisnya sudah ditulis?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['写', '好', '了', '，', '一共', '五', '章', '，', '第', '三', '章', '要', '用', '很', '多', '图表', '。'],
        'Yes, five chapters in all. Chapter three needs a lot of charts.',
        'Sudah, total lima bab. Bab tiga perlu banyak grafik.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['那', '你', '可', '要', '抓紧', '时间', '，', '千万', '不要', '拖延', '。'],
        'Then you’d better hurry, and don’t put it off.',
        'Kalau begitu kamu harus bergegas, jangan menunda-nunda.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '我',
          '知道',
          '，',
          '导师',
          '再三',
          '说',
          '，',
          '每',
          '两',
          '个',
          '星期',
          '要',
          '检查',
          '一',
          '次',
          '进度',
          '。',
        ],
        'I know. My supervisor said over and over that progress will be checked every two weeks.',
        'Aku tahu. Dosen pembimbing berkali-kali bilang kemajuannya akan diperiksa setiap dua minggu.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['有', '什么', '疑惑', '就', '去', '问', '导师', '，', '别', '自己', '着急', '。'],
        'If you have any doubts, ask your supervisor. Don’t worry on your own.',
        'Kalau ada yang membingungkan, tanya saja dosen pembimbing, jangan cemas sendiri.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '好',
          '的',
          '。',
          '这',
          '本',
          '书',
          '有',
          '上下',
          '两',
          '卷',
          '，',
          '我',
          '先',
          '把',
          '上',
          '卷',
          '看',
          '完',
          '。',
        ],
        'OK. This book has two volumes; I’ll finish the first one first.',
        'Oke. Buku ini ada dua jilid, aku selesaikan jilid pertama dulu.',
      ),
    },
  ],
};

/** TOPIC is the short story learners retell aloud. */
const TOPIC: Passage = {
  title: { en: 'A smaller topic', id: 'Topik yang lebih kecil' },
  lines: [
    {
      sentence: say(
        ['丽娜', '第', '一', '次', '去', '见', '她', '的', '导师', '。'],
        'Rina went to see her supervisor for the first time.',
        'Rina pertama kali menemui dosen pembimbingnya.',
      ),
    },
    {
      sentence: say(
        ['她', '的', '课题', '太', '大', '了', '，', '导师', '让', '她', '把', '题目', '改', '小', '一点儿', '。'],
        'Her topic was too big, so the supervisor told her to make it smaller.',
        'Topiknya terlalu besar, jadi dosen pembimbing memintanya memperkecil judulnya.',
      ),
    },
    {
      sentence: say(
        ['后来', '她', '决定', '只_zhi', '研究', '雅加达', '大学生', '看', '新闻', '的', '习惯', '。'],
        'Later she decided to study only how Jakarta students read news.',
        'Kemudian dia memutuskan hanya meneliti kebiasaan mahasiswa Jakarta membaca berita.',
      ),
    },
    {
      sentence: say(
        ['她', '每', '天', '在', '图书馆', '读', '文献', '，', '把', '要点', '记', '下来', '。'],
        'Every day she reads sources in the library and notes the main points.',
        'Setiap hari dia membaca literatur di perpustakaan dan mencatat poin utamanya.',
      ),
    },
    {
      sentence: say(
        ['每', '两', '个', '星期', '，', '她', '都', '要', '告诉', '导师', '论文', '的', '进度', '。'],
        'Every two weeks she tells her supervisor how the thesis is going.',
        'Setiap dua minggu dia memberi tahu dosen pembimbing kemajuan tesisnya.',
      ),
    },
  ],
};

/**
 * HSK6_UNIT3 is Rina's first meeting with her supervisor: the thesis topic
 * must be small and specific. It follows the HSK 5 sample's eight-lesson
 * pattern and uses 2025 levels 1–5 plus HSK 6 unit 1 and this unit's words only.
 * Grammar: 〔六级 418〕 一再、再三 and 〔六级 438〕 到……为止. All text is original.
 */
export const HSK6_UNIT3: Unit = {
  id: 'hsk6-u3',
  level: 6,
  title: { en: 'Thesis and supervisor', id: 'Tesis dan pembimbing' },
  scene: {
    en: 'Rina’s supervisor tells her to keep her thesis topic small',
    id: 'Dosen pembimbing meminta Rina mempersempit topik tesisnya',
  },
  goal: {
    en: 'I can talk with a supervisor about a thesis topic, reading and drafts.',
    id: 'Saya bisa berdiskusi dengan dosen pembimbing tentang topik tesis, bacaan, dan draf.',
  },
  emblem: '导师',
  lessons: [
    {
      id: 'hsk6-u3-l1',
      title: { en: 'Meeting my supervisor', id: 'Bertemu dosen pembimbing' },
      teaches: ['导师', '课题', '研讨', '探讨', '倾听', '传授', '疑惑'],
      exercises: [
        {
          kind: K.NewWord,
          word: '导师',
          example: say(
            ['每', '个', '研究生', '都', '有', '自己', '的', '导师', '。'],
            'Every postgraduate has their own supervisor.',
            'Setiap mahasiswa pascasarjana punya dosen pembimbing sendiri.',
          ),
          collocations: [say(['论文', '导师'], 'thesis supervisor', 'pembimbing tesis')],
        },
        {
          kind: K.NewWord,
          word: '课题',
          example: say(
            ['她', '的', '研究', '课题', '是', '年轻', '人', '看', '新闻', '的', '习惯', '。'],
            'Her research topic is young people’s news-reading habits.',
            'Topik penelitiannya adalah kebiasaan anak muda membaca berita.',
          ),
          collocations: [say(['研究', '课题'], 'research topic', 'topik penelitian')],
        },
        { kind: K.ChooseMeaning, word: '课题', options: ['课题', '问题', '考试'] },
        {
          kind: K.NewWord,
          word: '研讨',
          example: say(
            ['每', '个', '星期', '五', '下午', '，', '我们', '有', '一', '次', '研讨', '课', '。'],
            'Every Friday afternoon we have a seminar.',
            'Setiap Jumat sore kami ada kelas seminar.',
          ),
          collocations: [say(['研讨', '会_meeting'], 'seminar; symposium', 'seminar; simposium')],
        },
        { kind: K.Listen, word: '研讨', options: ['研讨', '讨论', '研究'] },
        {
          kind: K.NewWord,
          word: '探讨',
          example: say(
            ['大家', '在', '课', '上', '探讨', '了', '新闻', '和', '社会', '的', '关系', '。'],
            'In class we explored the link between news and society.',
            'Di kelas kami membahas hubungan berita dan masyarakat.',
          ),
          collocations: [say(['探讨', '问题'], 'explore a question', 'mengkaji masalah')],
        },
        {
          kind: K.NewWord,
          word: '倾听',
          example: say(
            ['好', '的', '老师', '会', '认真', '倾听', '学生', '的', '想法', '。'],
            'A good teacher listens carefully to students’ ideas.',
            'Guru yang baik mendengarkan gagasan murid dengan saksama.',
          ),
          collocations: [say(['认真', '倾听'], 'listen carefully', 'mendengarkan dengan saksama')],
        },
        { kind: K.Listen, word: '倾听', options: ['倾听', '清楚', '请客'] },
        {
          kind: K.NewWord,
          word: '传授',
          example: say(
            ['导师', '把', '研究', '方法', '传授', '给', '学生', '。'],
            'The supervisor passes research methods on to students.',
            'Dosen pembimbing mengajarkan metode penelitian kepada mahasiswa.',
          ),
          collocations: [say(['传授', '知识'], 'pass on knowledge', 'mengajarkan ilmu')],
        },
        {
          kind: K.NewWord,
          word: '疑惑',
          example: say(
            ['听', '完', '以后', '，', '她', '心里', '还', '有', '一些', '疑惑', '。'],
            'After listening, she still had some doubts.',
            'Setelah mendengarkan, dia masih punya beberapa keraguan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '疑惑', options: ['疑惑', '担心', '生气'] },
        {
          kind: K.Collocate,
          pairs: [
            ['研究', '课题'],
            ['传授', '知识'],
            ['认真', '倾听'],
            ['探讨', '问题'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['导师', '认真', '倾听', '了', '她', '的', '想法', '。'],
            'The supervisor listened carefully to her ideas.',
            'Dosen pembimbing mendengarkan gagasannya dengan saksama.',
          ),
          distractors: ['疑惑', '课题'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '在', '研讨', '课', '上', '探讨', '了', '这个', '问题', '。'],
            'We explored this question in the seminar.',
            'Kami membahas masalah ini di kelas seminar.',
          ),
          distractors: ['传授', '导师'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '的', '导师', '怎么样', '？'],
            'What’s your supervisor like?',
            'Bagaimana dosen pembimbingmu?',
          ),
          options: [
            say(['我', '喜欢', '喝', '茶', '。'], 'I like tea.', 'Aku suka minum teh.'),
            say(
              ['很', '好', '，', '常常', '把', '自己', '的', '经验', '传授', '给', '我们', '。'],
              'Great. They often pass on their experience to us.',
              'Baik sekali, sering membagikan pengalamannya kepada kami.',
            ),
            say(['在', '图书馆', '旁边', '。'], 'Next to the library.', 'Di sebelah perpustakaan.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['导师', '研讨', '传授', '疑惑'] },
      ],
    },
    {
      id: 'hsk6-u3-l2',
      title: { en: 'Reading the literature', id: 'Membaca literatur' },
      teaches: ['文献', '书籍', '卷', '章', '目录', '搜集', '要点'],
      exercises: [
        {
          kind: K.NewWord,
          word: '文献',
          example: say(
            ['写', '论文', '以前', '要', '读', '很', '多', '文献', '。'],
            'Before writing a thesis you have to read a lot of literature.',
            'Sebelum menulis tesis harus membaca banyak literatur.',
          ),
          collocations: [say(['相关', '文献'], 'relevant literature', 'literatur terkait')],
        },
        {
          kind: K.NewWord,
          word: '书籍',
          example: say(
            ['图书馆', '里', '有', '很', '多', '关于', '新闻', '的', '书籍', '。'],
            'The library has many books on journalism.',
            'Perpustakaan punya banyak buku tentang jurnalistik.',
          ),
        },
        { kind: K.ChooseMeaning, word: '书籍', options: ['书籍', '杂志', '报纸'] },
        {
          kind: K.NewWord,
          word: '卷',
          example: say(
            ['这', '本', '书', '分', '上下', '两', '卷', '。'],
            'This book comes in two volumes.',
            'Buku ini terbagi dua jilid.',
          ),
        },
        { kind: K.Listen, word: '卷', options: ['卷', '讲', '见'] },
        {
          kind: K.NewWord,
          word: '章',
          example: say(
            ['这', '本', '书', '的', '第', '三', '章', '写', '得', '最好', '。'],
            'Chapter three of this book is the best written.',
            'Bab tiga buku ini ditulis paling bagus.',
          ),
          collocations: [say(['第', '一', '章'], 'chapter one', 'bab satu')],
        },
        {
          kind: K.NewWord,
          word: '目录',
          example: say(
            ['先', '看', '目录', '，', '再', '找', '你', '需要', '的', '那', '一', '章', '。'],
            'Look at the contents first, then find the chapter you need.',
            'Lihat daftar isi dulu, lalu cari bab yang kamu perlukan.',
          ),
        },
        { kind: K.Listen, word: '目录', options: ['目录', '记录', '马路'] },
        {
          kind: K.NewWord,
          word: '搜集',
          example: say(
            ['她', '在', '图书馆', '搜集', '了', '很', '多', '资料', '。'],
            'She gathered a lot of material in the library.',
            'Dia mengumpulkan banyak bahan di perpustakaan.',
          ),
          collocations: [say(['搜集', '资料'], 'gather material', 'mengumpulkan bahan')],
        },
        {
          kind: K.NewWord,
          word: '要点',
          example: say(
            ['读', '完', '一', '章', '，', '她', '就', '把', '要点', '记', '下来', '。'],
            'After each chapter she notes down the main points.',
            'Setiap selesai satu bab, dia mencatat poin utamanya.',
          ),
          collocations: [say(['文章', '的', '要点'], 'main points of an article', 'poin utama artikel')],
        },
        { kind: K.ChooseMeaning, word: '要点', options: ['要点', '目录', '文献'] },
        {
          kind: K.Collocate,
          pairs: [
            ['搜集', '资料'],
            ['相关', '文献'],
            ['文章', '要点'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '把', '每', '一', '章', '的', '要点', '都', '记', '了', '下来', '。'],
            'She noted down the main points of every chapter.',
            'Dia mencatat poin utama setiap bab.',
          ),
          distractors: ['目录', '卷'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '在', '图书馆', '搜集', '了', '很', '多', '相关', '的', '文献', '。'],
            'I gathered a lot of relevant literature in the library.',
            'Aku mengumpulkan banyak literatur terkait di perpustakaan.',
          ),
          distractors: ['书籍', '章'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '本', '书', '一共', '有', '几', '卷', '？'],
            'How many volumes does this book have?',
            'Buku ini ada berapa jilid?',
          ),
          options: [
            say(
              ['两', '卷', '，', '上', '卷', '我', '已经', '看', '完', '了', '。'],
              'Two. I’ve finished the first.',
              'Dua, jilid pertama sudah kubaca.',
            ),
            say(['两', '点', '，', '我们', '走', '吧', '。'], 'Two o’clock. Let’s go.', 'Jam dua, ayo pergi.'),
            say(['很', '好吃', '，', '我', '很', '喜欢', '。'], 'It’s delicious, I love it.', 'Enak sekali, aku suka.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['文献', '书籍', '目录', '搜集'] },
      ],
    },
    {
      id: 'hsk6-u3-l3',
      title: { en: 'The first draft', id: 'Draf pertama' },
      teaches: ['思路', '编写', '稿子', '稿件', '图表', '文档', '附件'],
      exercises: [
        {
          kind: K.NewWord,
          word: '思路',
          example: say(
            ['跟', '导师', '谈', '完', '以后', '，', '她', '的', '思路', '清楚', '多', '了', '。'],
            'After talking with her supervisor, her thinking was much clearer.',
            'Setelah bicara dengan pembimbing, alur pikirnya jauh lebih jelas.',
          ),
          collocations: [say(['思路', '清楚'], 'clear line of thought', 'alur pikir jelas')],
        },
        {
          kind: K.NewWord,
          word: '编写',
          example: say(
            ['这', '本', '教材', '是', '几', '位', '老师', '一起', '编写', '的', '。'],
            'This textbook was written by several teachers together.',
            'Buku ajar ini disusun bersama oleh beberapa guru.',
          ),
          collocations: [say(['编写', '教材'], 'compile a textbook', 'menyusun buku ajar')],
        },
        { kind: K.ChooseMeaning, word: '编写', options: ['编写', '打印', '复习'] },
        {
          kind: K.NewWord,
          word: '稿子',
          example: say(
            ['她', '写', '完', '稿子', '，', '先', '给', '李明', '看', '。'],
            'When she finished the draft, she showed it to Li Ming first.',
            'Setelah selesai menulis draf, dia menunjukkannya dulu ke Li Ming.',
          ),
        },
        {
          kind: K.NewWord,
          word: '稿件',
          example: say(
            ['这', '家', '杂志', '每', '个', '月', '都', '收到', '很', '多', '稿件', '。'],
            'This magazine receives many manuscripts every month.',
            'Majalah ini menerima banyak naskah kiriman setiap bulan.',
          ),
        },
        { kind: K.Listen, word: '稿件', options: ['稿件', '高兴', '告诉'] },
        {
          kind: K.Contrast,
          words: ['稿子', '稿件'],
          note: {
            en: '稿子 is any draft you are writing or have written (everyday word). 稿件 is a finished piece sent to a magazine or editor, and sounds formal.',
            id: '稿子 adalah draf apa pun yang sedang atau sudah ditulis (kata sehari-hari). 稿件 adalah naskah jadi yang dikirim ke majalah atau redaksi, dan terdengar formal.',
          },
          sentence: say(
            ['我', '的', '稿子', '还', '没有', '写', '完', '。'],
            'I haven’t finished my draft yet.',
            'Drafku belum selesai.',
          ),
        },
        {
          kind: K.NewWord,
          word: '图表',
          example: say(
            ['用', '图表', '说明', '数据', '，', '读者', '更', '容易', '明白', '。'],
            'Showing data with charts makes it easier for readers to understand.',
            'Menjelaskan data dengan grafik membuat pembaca lebih mudah mengerti.',
          ),
        },
        {
          kind: K.NewWord,
          word: '文档',
          example: say(
            ['她', '把', '论文', '保存', '在', '一', '个', '新', '的', '文档', '里', '。'],
            'She saved her thesis in a new document.',
            'Dia menyimpan tesisnya di dokumen baru.',
          ),
          collocations: [say(['保存', '文档'], 'save a document', 'menyimpan dokumen')],
        },
        {
          kind: K.NewWord,
          word: '附件',
          example: say(
            ['我', '把', '稿子', '放', '在', '邮件', '的', '附件', '里', '了', '。'],
            'I’ve put the draft in the email attachment.',
            'Drafnya kutaruh di lampiran email.',
          ),
          collocations: [say(['邮件', '附件'], 'email attachment', 'lampiran email')],
        },
        { kind: K.Listen, word: '附件', options: ['附件', '附近', '复习'] },
        { kind: K.ChooseMeaning, word: '附件', options: ['附件', '文档', '图表'] },
        {
          kind: K.Collocate,
          pairs: [
            ['编写', '教材'],
            ['保存', '文档'],
            ['思路', '清楚'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '把', '文档', '放', '在', '附件', '里', '发', '给', '导师', '了', '。'],
            'I sent the document to my supervisor as an attachment.',
            'Aku mengirim dokumen itu ke pembimbing sebagai lampiran.',
          ),
          distractors: ['稿件', '图表'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '篇', '稿子', '的', '思路', '很', '清楚', '。'],
            'This draft’s line of thought is very clear.',
            'Alur pikir draf ini sangat jelas.',
          ),
          distractors: ['编写', '附件'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '的', '稿子', '写', '完', '了', '吗', '？'],
            'Have you finished your draft?',
            'Drafmu sudah selesai?',
          ),
          options: [
            say(['写', '完', '了', '，', '我', '吃', '饱', '了', '。'], 'Yes, I’m full.', 'Sudah, aku kenyang.'),
            say(['我', '没有', '去', '过_guo', '那儿', '。'], 'I’ve never been there.', 'Aku belum pernah ke sana.'),
            say(
              ['写', '完', '了', '，', '我', '已经', '用', '邮件', '发', '给', '导师', '了', '。'],
              'Yes, I’ve emailed it to my supervisor.',
              'Sudah, sudah kukirim ke pembimbing lewat email.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['思路', '稿件', '图表', '文档'] },
      ],
    },
    {
      id: 'hsk6-u3-l4',
      title: { en: 'Keeping to schedule', id: 'Menjaga jadwal' },
      teaches: ['修订', '进度', '拖延', '一再', '再三', '抄', '粘贴'],
      exercises: [
        {
          kind: K.NewWord,
          word: '修订',
          example: say(
            ['这', '本', '教材', '去年', '修订', '过_guo', '一', '次', '。'],
            'This textbook was revised once last year.',
            'Buku ajar ini direvisi sekali tahun lalu.',
          ),
          collocations: [say(['修订', '论文'], 'revise a thesis', 'merevisi tesis')],
        },
        {
          kind: K.NewWord,
          word: '进度',
          example: say(
            ['导师', '每', '两', '个', '星期', '检查', '一', '次', '论文', '的', '进度', '。'],
            'The supervisor checks the thesis progress every two weeks.',
            'Pembimbing memeriksa kemajuan tesis setiap dua minggu.',
          ),
          collocations: [say(['工作', '进度'], 'progress of work', 'kemajuan kerja')],
        },
        { kind: K.ChooseMeaning, word: '进度', options: ['进度', '计划', '结果'] },
        {
          kind: K.NewWord,
          word: '拖延',
          example: say(
            ['事情', '越', '拖延', '就', '越', '难', '做', '。'],
            'The longer you put things off, the harder they get.',
            'Makin ditunda, makin sulit dikerjakan.',
          ),
          collocations: [say(['拖延', '时间'], 'play for time', 'mengulur waktu')],
        },
        { kind: K.Listen, word: '拖延', options: ['拖延', '推迟', '图片'] },
        {
          kind: K.NewWord,
          word: '一再',
          example: say(
            ['导师', '一再', '提醒', '她', '，', '题目', '要', '小', '而', '具体', '。'],
            'Her supervisor reminded her again and again that the topic must be small and specific.',
            'Pembimbing berulang kali mengingatkannya bahwa topiknya harus kecil dan spesifik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '再三',
          example: say(
            ['她', '再三', '检查', '以后', '，', '才', '把', '论文', '交', '了', '。'],
            'Only after checking over and over did she hand in the thesis.',
            'Setelah memeriksa berkali-kali, barulah dia menyerahkan tesisnya.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['一再', '再三'],
          note: {
            en: 'Both mean “again and again”. 一再 stresses that something keeps happening (一再提醒, 一再推迟). 再三 stresses doing something carefully many times, and can also follow a verb: 考虑再三.',
            id: 'Keduanya berarti “berulang kali”. 一再 menekankan sesuatu terus terjadi (一再提醒, 一再推迟). 再三 menekankan melakukan sesuatu dengan saksama berkali-kali, dan bisa juga di belakang kata kerja: 考虑再三.',
          },
          sentence: say(
            ['比赛', '一再', '推迟', '，', '大家', '都', '很', '着急', '。'],
            'The match was postponed again and again, and everyone got anxious.',
            'Pertandingan ditunda berulang kali, semua orang cemas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '抄',
          example: say(
            ['写', '论文', '千万', '不', '能', '抄', '别人', '的', '文章', '。'],
            'Never copy other people’s articles in a thesis.',
            'Dalam tesis jangan sekali-kali menjiplak artikel orang lain.',
          ),
          collocations: [say(['抄', '作业'], 'copy homework', 'menyontek PR')],
        },
        {
          kind: K.NewWord,
          word: '粘贴',
          example: say(
            ['先', '复制', '，', '再', '粘贴', '到', '你', '的', '文档', '里', '。'],
            'Copy it first, then paste it into your document.',
            'Salin dulu, lalu tempel ke dokumenmu.',
          ),
          collocations: [say(['复制', '粘贴'], 'copy and paste', 'salin dan tempel')],
        },
        { kind: K.Listen, word: '粘贴', options: ['粘贴', '安排', '联系'] },
        {
          kind: K.Build,
          sentence: say(
            ['导师', '一再', '提醒', '我们', '不要', '拖延', '。'],
            'Our supervisor kept reminding us not to put things off.',
            'Pembimbing berulang kali mengingatkan kami agar tidak menunda-nunda.',
          ),
          distractors: ['修订', '抄'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '再三', '修订', '了', '这', '篇', '稿子', '。'],
            'She revised this draft over and over.',
            'Dia merevisi draf ini berkali-kali.',
          ),
          distractors: ['进度', '粘贴'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['论文', '的', '进度', '怎么样', '？'],
            'How is the thesis going?',
            'Bagaimana kemajuan tesismu?',
          ),
          options: [
            say(
              ['还', '可以', '，', '第', '一', '章', '已经', '写', '完', '了', '。'],
              'Not bad. Chapter one is done.',
              'Lumayan, bab satu sudah selesai.',
            ),
            say(['进度', '在', '桌子', '上', '。'], 'The progress is on the table.', 'Kemajuannya di atas meja.'),
            say(['我', '不', '喜欢', '吃', '米饭', '。'], 'I don’t like rice.', 'Aku tidak suka nasi.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['修订', '进度', '抄', '粘贴'] },
      ],
    },
    {
      id: 'hsk6-u3-l5',
      title: { en: 'Reading: a talk with my supervisor', id: 'Membaca: bicara dengan pembimbing' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: MEETING },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔六级 418〕 一再、再三: again and again', id: '〔六级 418〕 一再、再三: berulang kali' },
            pattern: '主语 + 一再 / 再三 + 动词',
            rule: {
              en: 'Both adverbs go before the verb and mean “again and again”. 一再 often goes with reminding, stressing or delaying (一再提醒, 一再强调, 一再推迟). 再三 often goes with careful actions (再三检查, 再三考虑) and can also follow a verb: 考虑再三.',
              id: 'Kedua kata keterangan ini di depan kata kerja dan berarti “berulang kali”. 一再 sering dipakai untuk mengingatkan, menekankan atau menunda (一再提醒, 一再强调, 一再推迟). 再三 sering untuk tindakan yang hati-hati (再三检查, 再三考虑) dan bisa juga di belakang kata kerja: 考虑再三.',
            },
            examples: [
              say(
                ['我', '一再', '提醒', '学生', '，', '论文', '的', '题目', '要', '小', '而', '具体', '。'],
                'I keep reminding students that a thesis topic should be small and specific.',
                'Aku berulang kali mengingatkan mahasiswa bahwa topik tesis harus kecil dan spesifik.',
              ),
              say(
                ['她', '再三', '检查', '以后', '，', '才', '把', '论文', '交', '了', '。'],
                'Only after checking over and over did she hand in the thesis.',
                'Setelah memeriksa berkali-kali, barulah dia menyerahkan tesisnya.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔六级 438〕 到……为止: up to; until', id: '〔六级 438〕 到……为止: sampai' },
            pattern: '到 + 时间 / 情况 + 为止，……',
            rule: {
              en: '到……为止 marks the end point of a time or of an action: up to then, or until something happens. 到目前为止 means “so far”.',
              id: '到……为止 menandai titik akhir waktu atau tindakan: sampai saat itu, atau sampai sesuatu terjadi. 到目前为止 berarti “sejauh ini”.',
            },
            examples: [
              say(
                ['到', '这个', '月', '底', '为止', '，', '你', '先', '读', '二', '十', '篇', '文献', '。'],
                'By the end of this month, read twenty sources first.',
                'Sampai akhir bulan ini, baca dulu dua puluh sumber.',
              ),
              say(
                [
                  '她',
                  '把',
                  '稿子',
                  '改',
                  '了',
                  '很',
                  '多',
                  '次',
                  '，',
                  '一直',
                  '改',
                  '到',
                  '导师',
                  '满意',
                  '为止',
                  '。',
                ],
                'She revised the draft many times, until her supervisor was satisfied.',
                'Dia merevisi drafnya berkali-kali, sampai pembimbingnya puas.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: MEETING,
          question: {
            prompt: say(
              ['导师', '觉得', '丽娜', '一', '开始', '的', '题目', '怎么样', '？'],
              'What did the supervisor think of Rina’s first topic?',
              'Apa pendapat pembimbing tentang topik awal Rina?',
            ),
            options: [
              say(['太', '小', '了'], 'Too small', 'Terlalu kecil'),
              say(['太', '大', '了'], 'Too big', 'Terlalu besar'),
              say(['很', '有意思'], 'Very interesting', 'Sangat menarik'),
              say(['太', '简单', '了'], 'Too easy', 'Terlalu mudah'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: MEETING,
          question: {
            prompt: say(
              ['丽娜', '后来', '决定', '研究', '什么', '？'],
              'What did Rina decide to study in the end?',
              'Apa yang akhirnya diputuskan Rina untuk diteliti?',
            ),
            options: [
              say(['中国', '的', '新闻', '历史'], 'The history of news in China', 'Sejarah berita di Tiongkok'),
              say(['北京', '大学生', '的', '手机'], 'Beijing students’ phones', 'Ponsel mahasiswa Beijing'),
              say(
                ['雅加达', '大学生', '用', '手机', '看', '新闻', '的', '习惯'],
                'How Jakarta students read news on their phones',
                'Kebiasaan mahasiswa Jakarta membaca berita lewat ponsel',
              ),
              say(
                ['印度尼西亚', '年轻', '人', '的', '工作'],
                'Young Indonesians’ jobs',
                'Pekerjaan anak muda Indonesia',
              ),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: MEETING,
          question: {
            prompt: say(
              ['到', '这个', '月', '底', '为止', '，', '丽娜', '要', '做', '什么', '？'],
              'What must Rina do by the end of this month?',
              'Apa yang harus dilakukan Rina sampai akhir bulan ini?',
            ),
            options: [
              say(['写', '完', '论文', '的', '第', '一', '章'], 'Finish chapter one', 'Menyelesaikan bab satu'),
              say(
                ['读', '二', '十', '篇', '文献', '，', '记', '下', '要点'],
                'Read twenty sources and note the main points',
                'Membaca dua puluh sumber dan mencatat poin utamanya',
              ),
              say(['去', '雅加达', '做', '调查'], 'Do a survey in Jakarta', 'Melakukan survei di Jakarta'),
              say(['换', '一', '个', '导师'], 'Change supervisors', 'Ganti pembimbing'),
            ],
            answer: 1,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: MEETING,
          question: {
            prompt: say(
              ['关于', '别人', '的', '观点', '，', '导师', '是', '怎么', '说', '的', '？'],
              'What did the supervisor say about other people’s ideas?',
              'Apa kata pembimbing tentang pendapat orang lain?',
            ),
            options: [
              say(
                ['可以', '用', '，', '但是', '要', '写', '清楚', '来源'],
                'They can be used, but cite the source clearly',
                'Boleh dipakai, tapi tulis sumbernya dengan jelas',
              ),
              say(['一点儿', '也', '不', '能', '用'], 'They can’t be used at all', 'Sama sekali tidak boleh'),
              say(['可以', '直接', '抄'], 'You can copy them directly', 'Boleh langsung dijiplak'),
              say(
                ['只能', '用', '中国', '人', '的', '观点'],
                'Only Chinese people’s ideas can be used',
                'Hanya pendapat orang Tiongkok yang boleh',
              ),
            ],
            answer: 0,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['导师', '一再', '提醒', '丽娜', '，', '论文', '的', '课题', '要', '小', '而', '具体', '。'],
              'Her supervisor kept reminding Rina that the thesis topic must be small and specific.',
              'Pembimbing berulang kali mengingatkan Rina bahwa topik tesis harus kecil dan spesifik.',
            ),
            say(
              ['她', '先', '搜集', '相关', '的', '文献', '，', '每', '两', '个', '星期', '告诉', '导师', '进度', '。'],
              'She gathers the relevant literature first and reports her progress every two weeks.',
              'Dia mengumpulkan literatur terkait dulu dan melaporkan kemajuannya setiap dua minggu.',
            ),
          ],
          gaps: [
            { line: 0, index: 1, options: ['一再', '已经', '曾经', '终于'] },
            { line: 0, index: 7, options: ['课题', '目录', '附件', '图表'] },
            { line: 1, index: 2, options: ['搜集', '粘贴', '倾听', '传授'] },
            { line: 1, index: 13, options: ['进度', '思路', '书籍', '疑惑'] },
          ],
        },
      ],
    },
    {
      id: 'hsk6-u3-l6',
      title: { en: 'Listening: late in the library', id: 'Mendengar: malam di perpustakaan' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: LIBRARY,
          question: {
            prompt: say(
              ['丽娜', '每', '天', '读', '几', '篇', '文献', '？'],
              'How many sources does Rina read a day?',
              'Berapa sumber yang dibaca Rina setiap hari?',
            ),
            options: [
              say(['一', '篇'], 'One', 'Satu'),
              say(['两', '篇'], 'Two', 'Dua'),
              say(['五', '篇'], 'Five', 'Lima'),
              say(['二', '十', '篇'], 'Twenty', 'Dua puluh'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: LIBRARY,
          question: {
            prompt: say(
              ['丽娜', '的', '论文', '一共', '有', '几', '章', '？'],
              'How many chapters does Rina’s thesis have?',
              'Tesis Rina ada berapa bab?',
            ),
            options: [
              say(['三', '章'], 'Three', 'Tiga'),
              say(['四', '章'], 'Four', 'Empat'),
              say(['五', '章'], 'Five', 'Lima'),
              say(['六', '章'], 'Six', 'Enam'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: LIBRARY,
          question: {
            prompt: say(
              ['导师', '多', '长', '时间', '检查', '一', '次', '进度', '？'],
              'How often does the supervisor check progress?',
              'Seberapa sering pembimbing memeriksa kemajuan?',
            ),
            options: [
              say(['每', '天'], 'Every day', 'Setiap hari'),
              say(['每', '个', '星期'], 'Every week', 'Setiap minggu'),
              say(['每', '个', '月'], 'Every month', 'Setiap bulan'),
              say(['每', '两', '个', '星期'], 'Every two weeks', 'Setiap dua minggu'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['丽娜', '第', '一', '次', '去', '办公室', '见', '导师', '。'],
              'Rina went to see her supervisor for the first time.',
              'Rina pertama kali menemui pembimbing di kantor.',
            ),
            say(
              ['导师', '说', '她', '的', '题目', '太', '大', '了', '。'],
              'The supervisor said her topic was too big.',
              'Pembimbing bilang topiknya terlalu besar.',
            ),
            say(
              ['她', '把', '课题', '改', '得', '小', '而', '具体', '。'],
              'She made her topic small and specific.',
              'Dia membuat topiknya kecil dan spesifik.',
            ),
            say(
              ['她', '在', '图书馆', '搜集', '相关', '的', '文献', '。'],
              'She gathered relevant literature in the library.',
              'Dia mengumpulkan literatur terkait di perpustakaan.',
            ),
            say(
              ['她', '写', '好', '了', '论文', '的', '目录', '。'],
              'She wrote the thesis table of contents.',
              'Dia menulis daftar isi tesis.',
            ),
          ],
          hint: { en: 'Put Rina’s first month in order.', id: 'Urutkan bulan pertama Rina.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['导师', '一再', '提醒', '我们', '不要', '拖延', '。'],
            'Our supervisor keeps reminding us not to put things off.',
            'Pembimbing berulang kali mengingatkan kami agar tidak menunda-nunda.',
          ),
        },
      ],
    },
    {
      id: 'hsk6-u3-l7',
      title: { en: 'Writing: how I plan a big task', id: 'Menulis: cara merencanakan tugas besar' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['丽娜', '开始', '写', '硕士', '论文', '了', '。'],
              'Rina has started her master’s thesis.',
              'Rina mulai menulis tesis magister.',
            ),
            say(
              ['她', '的', '第', '一', '个', '题目', '太', '大', '，', '导师', '让', '她', '改', '小', '一点儿', '。'],
              'Her first topic was too big, so her supervisor told her to narrow it.',
              'Topik pertamanya terlalu besar, jadi pembimbing memintanya mempersempit.',
            ),
            say(
              ['她', '决定', '只_zhi', '研究', '雅加达', '大学生', '看', '新闻', '的', '习惯', '。'],
              'She decided to study only how Jakarta students read news.',
              'Dia memutuskan hanya meneliti kebiasaan mahasiswa Jakarta membaca berita.',
            ),
            say(
              ['然后', '她', '去', '图书馆', '搜集', '了', '很', '多', '文献', '。'],
              'Then she gathered lots of literature in the library.',
              'Lalu dia mengumpulkan banyak literatur di perpustakaan.',
            ),
            say(
              ['读', '完', '一', '篇', '，', '她', '就', '把', '要点', '记', '下来', '。'],
              'After each source she notes down the main points.',
              'Setiap selesai satu sumber, dia mencatat poin utamanya.',
            ),
            say(
              ['现在', '她', '的', '思路', '越', '来', '越', '清楚', '了', '。'],
              'Now her thinking is getting clearer and clearer.',
              'Sekarang alur pikirnya makin jelas.',
            ),
          ],
          removed: [1, 4],
          extra: [
            say(
              ['图书馆', '旁边', '有', '一', '家', '很', '好吃', '的', '饭馆', '。'],
              'There’s a great restaurant next to the library.',
              'Di sebelah perpustakaan ada restoran yang enak.',
            ),
          ],
        },
        { kind: K.Retell, passage: TOPIC, keywords: ['导师', '课题', '文献', '要点', '进度'] },
        {
          kind: K.Compose,
          word: '一再',
          model: say(
            ['妈妈', '一再', '提醒', '我', '，', '出门', '要', '带', '护照', '。'],
            'Mum kept reminding me to take my passport when I go out.',
            'Ibu berulang kali mengingatkanku membawa paspor saat bepergian.',
          ),
          minChars: 10,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write about how you plan and finish a big piece of work (a thesis, a report, a project…): how do you choose the topic, gather material and keep to schedule? Write at least 150 characters.',
            id: 'Tulis tentang caramu merencanakan dan menyelesaikan pekerjaan besar (tesis, laporan, proyek…): bagaimana memilih topik, mengumpulkan bahan dan menjaga jadwal? Tulis minimal 150 karakter.',
          },
          minChars: 150,
          targets: ['思路', '进度', '拖延'],
          checklist: [
            { en: 'I said how I choose a topic.', id: 'Aku menjelaskan cara memilih topik.' },
            { en: 'I described how I gather material.', id: 'Aku menjelaskan cara mengumpulkan bahan.' },
            { en: 'I explained how I keep to schedule.', id: 'Aku menjelaskan cara menjaga jadwal.' },
            { en: 'I used 一再 or 再三, or 到……为止.', id: 'Aku memakai 一再 atau 再三, atau 到……为止.' },
          ],
          model: [
            say(
              [
                '上',
                '大学',
                '的',
                '时候',
                '，',
                '老师',
                '让',
                '我们',
                '写',
                '一',
                '篇',
                '很',
                '长',
                '的',
                '调查',
                '报告',
                '。',
              ],
              'At university, our teacher asked us to write a long survey report.',
              'Waktu kuliah, guru meminta kami menulis laporan survei yang panjang.',
            ),
            say(
              ['一', '开始', '，', '我', '的', '题目', '太', '大', '，', '思路', '也', '不', '清楚', '。'],
              'At first my topic was too big and my thinking unclear.',
              'Awalnya topikku terlalu besar dan alur pikirku tidak jelas.',
            ),
            say(
              ['老师', '一再', '提醒', '我', '，', '题目', '要', '小', '而', '具体', '。'],
              'The teacher kept reminding me that the topic must be small and specific.',
              'Guru berulang kali mengingatkanku bahwa topik harus kecil dan spesifik.',
            ),
            say(
              ['后来', '我', '只_zhi', '研究', '我们', '学校', '的', '学生', '怎么', '用', '手机', '学习', '。'],
              'Later I studied only how students at my school use their phones to learn.',
              'Kemudian aku hanya meneliti cara siswa di sekolahku belajar dengan ponsel.',
            ),
            say(
              [
                '我',
                '先',
                '去',
                '图书馆',
                '搜集',
                '资料',
                '，',
                '又',
                '找',
                '了',
                '三',
                '十',
                '个',
                '同学',
                '聊',
                '天',
                '。',
              ],
              'I first gathered material in the library and then chatted with thirty classmates.',
              'Aku mengumpulkan bahan di perpustakaan dulu, lalu mengobrol dengan tiga puluh teman.',
            ),
            say(
              [
                '为了',
                '不',
                '拖延',
                '，',
                '我',
                '给',
                '自己',
                '做',
                '了',
                '一',
                '个',
                '计划',
                '，',
                '每',
                '个',
                '星期',
                '检查',
                '一',
                '次',
                '进度',
                '。',
              ],
              'To avoid putting it off, I made myself a plan and checked my progress every week.',
              'Agar tidak menunda, aku membuat rencana dan memeriksa kemajuanku setiap minggu.',
            ),
            say(
              ['写', '完', '以后', '，', '我', '再三', '修订', '，', '一直', '改', '到', '自己', '满意', '为止', '。'],
              'When I had finished, I revised it again and again until I was satisfied.',
              'Setelah selesai, aku merevisinya berkali-kali sampai puas.',
            ),
            say(
              [
                '通过',
                '这',
                '次',
                '经验',
                '，',
                '我',
                '明白',
                '了',
                '做',
                '研究',
                '不',
                '能',
                '着急',
                '，',
                '要',
                '一',
                '步',
                '一',
                '步',
                '来',
                '。',
              ],
              'From this experience I learned that research can’t be rushed; you take it one step at a time.',
              'Dari pengalaman ini aku mengerti bahwa penelitian tidak bisa terburu-buru, harus selangkah demi selangkah.',
            ),
            say(
              ['最后', '，', '我', '的', '报告', '得到', '了', '老师', '的', '表扬', '。'],
              'In the end my report was praised by the teacher.',
              'Akhirnya laporanku dipuji guru.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk6-u3-l8',
      title: { en: 'Review: thesis and supervisor', id: 'Ulasan: tesis dan pembimbing' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '探讨', options: ['探讨', '倾听', '搜集'] },
        { kind: K.Listen, word: '思路', options: ['思路', '书籍', '马路'] },
        {
          kind: K.Collocate,
          pairs: [
            ['搜集', '资料'],
            ['修订', '论文'],
            ['传授', '经验'],
            ['邮件', '附件'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['一再', '再三'],
          note: {
            en: 'Both mean “again and again”. 一再 stresses that something keeps happening (一再提醒, 一再推迟). 再三 stresses doing something carefully many times, and can also follow a verb: 考虑再三.',
            id: 'Keduanya berarti “berulang kali”. 一再 menekankan sesuatu terus terjadi (一再提醒, 一再推迟). 再三 menekankan melakukan sesuatu dengan saksama berkali-kali, dan bisa juga di belakang kata kerja: 考虑再三.',
          },
          sentence: say(
            ['他', '考虑', '再三', '，', '还是', '决定', '读', '研究生', '。'],
            'After thinking it over and over, he still decided to do a master’s.',
            'Setelah berpikir berkali-kali, dia tetap memutuskan kuliah S2.',
          ),
        },
        {
          kind: K.Compose,
          word: '拖延',
          model: say(
            ['作业', '不要', '拖延', '，', '今天', '的', '事', '今天', '做', '。'],
            'Don’t put off homework; do today’s work today.',
            'Jangan menunda PR, kerjakan tugas hari ini hari ini juga.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['到', '目前', '为止', '，', '我', '已经', '读', '了', '十', '篇', '文献', '。'],
            'So far I’ve read ten sources.',
            'Sejauh ini aku sudah membaca sepuluh sumber.',
          ),
          distractors: ['目录', '稿件'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '张', '图表', '放', '在', '哪', '一', '章', '？'],
            'Which chapter does this chart go in?',
            'Grafik ini ditaruh di bab mana?',
          ),
          options: [
            say(['放', '在', '冰箱', '里', '。'], 'In the fridge.', 'Di dalam kulkas.'),
            say(
              ['第', '三', '章', '，', '那', '一', '章', '要', '说明', '数据', '。'],
              'Chapter three. That chapter explains the data.',
              'Bab tiga, bab itu menjelaskan data.',
            ),
            say(['三', '点', '半', '。'], 'Half past three.', 'Jam setengah empat.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['课题', '要点', '编写', '再三'] },
        { kind: K.Listen, word: '文献', options: ['文献', '危险', '文化'] },
        { kind: K.Match, words: ['卷', '章', '一再', '附件'] },
      ],
    },
  ],
};
