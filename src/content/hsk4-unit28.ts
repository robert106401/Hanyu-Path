import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** U28_TEXT is the short text of the unit's reading & writing lesson. */
const U28_TEXT: Passage = {
  title: { en: 'Rina\'s interview', id: 'Wawancara Rina' },
  lines: [
    { sentence: say(['三', '天', '以后', '，', '公司', '给', '丽娜', '打电话', '，', '请', '她', '星期', '一', '上午', '去', '面试', '。'], 'Three days later the company phoned Rina and invited her to an interview on Monday morning.', 'Tiga hari kemudian perusahaan menelepon Rina dan mengundangnya wawancara Senin pagi.') },
    { sentence: say(['面试', '以前', '，', '丽娜', '十分', '紧张', '，', '晚上', '都', '没有', '睡', '好', '。'], 'Before the interview Rina was extremely nervous and didn\'t sleep well.', 'Sebelum wawancara Rina sangat gugup dan tidurnya tidak nyenyak.') },
    { sentence: say(['李明', '说', '，', '有', '什么', '好', '紧张', '的', '，', '你', '的', '中文', '这么', '好', '。'], 'Li Ming said: what\'s there to be nervous about? Your Chinese is so good.', 'Li Ming bilang, apa yang perlu digugupkan? Bahasa Mandarinmu sangat bagus.') },
    { sentence: say(['星期', '一', '她', '准时', '到', '了', '公司', '，', '经理', '请', '她', '坐', '下来', '慢', '慢', '谈', '。'], 'On Monday she arrived on time, and the manager asked her to sit down and talk at ease.', 'Senin dia tiba tepat waktu, dan manajer mempersilakannya duduk dan berbicara santai.') },
    { sentence: say(['经理', '先', '问', '她', '为什么', '想', '来', '这', '家', '公司', '工作', '。'], 'First the manager asked why she wanted to work at this company.', 'Pertama manajer bertanya kenapa dia ingin bekerja di perusahaan itu.') },
    { sentence: say(['丽娜', '说', '，', '她', '想', '真正', '了解', '中国', '公司', '，', '以后', '能', '帮', '两', '个', '国家', '的', '人', '做', '事', '。'], 'Rina said she wanted to really understand Chinese companies and later help people of both countries get things done.', 'Rina bilang dia ingin benar-benar memahami perusahaan Tiongkok dan nanti membantu orang dari dua negara.') },
    { sentence: say(['经理', '又', '问', '她', '是否', '能够', '每', '个', '星期', '工作', '三', '天', '。'], 'The manager also asked whether she could work three days a week.', 'Manajer juga bertanya apakah dia bisa bekerja tiga hari seminggu.') },
    { sentence: say(['丽娜', '仔细', '想', '了', '想', '，', '说', '周末', '和', '星期', '五', '肯定', '没有', '问题', '。'], 'Rina thought carefully and said Fridays and weekends were definitely no problem.', 'Rina berpikir sebentar dan bilang Jumat dan akhir pekan pasti tidak masalah.') },
    { sentence: say(['最后', '，', '经理', '让', '她', '翻译', '了', '一', '篇', '短', '文章', '，', '她', '翻译', '得', '又', '快', '又', '准', '。'], 'Finally the manager had her translate a short article, and she did it fast and accurately.', 'Terakhir manajer memintanya menerjemahkan artikel pendek, dan dia menerjemahkannya cepat dan tepat.') },
    { sentence: say(['经理', '对', '她', '的', '表现', '十分', '满意', '，', '说', '估计', '下', '个', '星期', '就', '能', '给', '她', '回答', '。'], 'The manager was very pleased with her and said they would probably give her an answer next week.', 'Manajer sangat puas dengan penampilannya dan bilang mungkin minggu depan sudah bisa memberi jawaban.') },
  ],
};

/** U28_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U28_TALK: Passage = {
  title: { en: 'Before the interview', id: 'Sebelum wawancara' },
  lines: [
    { speaker: Character.Rina, sentence: say(['李明', '，', '明天', '就', '要', '面试', '了', '，', '我', '实在', '太', '紧张', '了', '。'], 'Li Ming, the interview is tomorrow. I\'m really too nervous.', 'Li Ming, besok wawancara. Aku benar-benar gugup.') },
    { speaker: Character.Li, sentence: say(['有', '什么', '好', '紧张', '的', '？', '你', '准备', '得', '很', '好', '。'], 'What\'s there to be nervous about? You\'re well prepared.', 'Apa yang perlu digugupkan? Persiapanmu bagus.') },
    { speaker: Character.Rina, sentence: say(['我', '怕', '自己', '太', '粗心', '，', '回答', '错', '了', '。'], 'I\'m afraid I\'ll be careless and answer wrong.', 'Aku takut ceroboh dan salah menjawab.') },
    { speaker: Character.Li, sentence: say(['回答', '以前', '稍微', '想', '一', '想', '，', '说', '慢', '一点儿', '就', '好', '了', '。'], 'Think a little before you answer and speak a bit slower; that\'s all.', 'Pikirkan sedikit sebelum menjawab dan bicara lebih pelan, itu saja.') },
    { speaker: Character.Rina, sentence: say(['要是', '经理', '问', '我', '能否', '马上', '开始', '工作', '，', '我', '怎么', '说', '？'], 'If the manager asks whether I can start right away, what do I say?', 'Kalau manajer bertanya apakah aku bisa langsung mulai bekerja, aku jawab apa?') },
    { speaker: Character.Li, sentence: say(['你', '就', '说', '可以', '，', '下', '个', '星期', '就', '能', '开始', '。'], 'Just say yes, you can start next week.', 'Bilang saja bisa, minggu depan sudah bisa mulai.') },
  ],
};
/**
 * HSK4_UNIT28 is the interview unit: Rina goes to her interview at the Chinese
 * company, calms her nerves, answers carefully and the manager is very
 * pleased. It uses 2025 level 1–3 words, level-4 words the plan gives units
 * 1–27, and this unit's level-4 words.
 * Grammar: 〔四级 285〕（没）有什么（好）X的, 〔四级 335〕unmarked compressed
 * sentences. Syllabus task: 面试问答. All text is original.
 */
export const HSK4_UNIT28: Unit = {
  id: 'hsk4-u28',
  level: 4,
  title: { en: 'The interview', id: 'Wawancara kerja' },
  scene: {
    en: 'Rina goes to her job interview, stays calm, answers carefully and the manager is very pleased',
    id: 'Rina pergi wawancara kerja, tetap tenang, menjawab dengan cermat dan manajernya sangat puas',
  },
  goal: {
    en: 'I can answer questions in a job interview calmly and carefully.',
    id: 'Saya bisa menjawab pertanyaan wawancara kerja dengan tenang dan teliti.',
  },
  emblem: '面试',
  lessons: [
    {
      id: 'hsk4-u28-l1',
      title: { en: 'Interview day', id: 'Hari wawancara' },
      teaches: ['面试', '对方', '谈', '准', '估计'],
      exercises: [
        {
          kind: K.NewWord,
          word: '面试',
          example: say(
            ['明天', '丽娜', '要', '去', '面试', '。'],
            'Rina has an interview tomorrow.',
            'Besok Rina akan wawancara kerja.',
          ),
        },
        { kind: K.ChooseMeaning, word: '面试', options: ['面试', '考试', '面条儿'] },
        {
          kind: K.NewWord,
          word: '对方',
          example: say(
            ['面试', '的', '时候', '要', '看', '着', '对方', '。'],
            'Look at the other person during an interview.',
            'Saat wawancara, tataplah lawan bicara.',
          ),
        },
        { kind: K.Listen, word: '对方', options: ['对方', '地方', '东方'] },
        {
          kind: K.NewWord,
          word: '谈',
          example: say(
            ['经理', '想', '和', '你', '谈', '一', '谈', '。'],
            'The manager would like to have a talk with you.',
            'Manajer ingin berbicara denganmu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '准',
          example: say(['我', '的', '手表', '很', '准', '。'], 'My watch keeps good time.', 'Jam tangan saya sangat tepat.'),
        },
        {
          kind: K.NewWord,
          word: '估计',
          example: say(
            ['我', '估计', '面试', '要', '一', '个', '小时', '。'],
            'I reckon the interview will take an hour.',
            'Saya perkirakan wawancaranya sekitar satu jam.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['明天', '丽娜', '要', '去', '面试', '。'],
            'Rina has an interview tomorrow.',
            'Besok Rina akan wawancara kerja.',
          ),
          distractors: ['对方', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['面试', '要', '多', '长', '时间', '？'], 'How long will the interview take?', 'Wawancaranya berapa lama?'),
          options: [
            say(['我', '的', '手表', '很', '准', '。'], 'My watch keeps good time.', 'Jam tangan saya sangat tepat.'),
            say(['我', '估计', '要', '一', '个', '小时', '。'], 'I reckon about an hour.', 'Saya perkirakan sekitar satu jam.'),
            say(
              ['经理', '想', '和', '你', '谈', '一', '谈', '。'],
              'The manager would like a talk with you.',
              'Manajer ingin berbicara denganmu.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '估计', options: ['gūjì', 'gùjì', 'gūjí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['面试', '的', '时候', '要', '看', '着', '对方', '。'],
            'Look at the other person during an interview.',
            'Saat wawancara, tataplah lawan bicara.',
          ),
        },
        { kind: K.Write, word: '谈', char: '谈' },
        { kind: K.Match, words: ['面试', '对方', '谈', '准', '估计'] },
      ],
    },
    {
      id: 'hsk4-u28-l2',
      title: { en: 'Careful or careless?', id: 'Cermat atau ceroboh?' },
      teaches: ['仔细', '细心', '粗心', '真正'],
      exercises: [
        {
          kind: K.NewWord,
          word: '仔细',
          example: say(
            ['请', '你', '仔细', '看', '一下', '这', '个', '问题', '。'],
            'Please look at this question carefully.',
            'Tolong lihat pertanyaan ini dengan teliti.',
          ),
        },
        { kind: K.Listen, word: '仔细', options: ['仔细', '自己', '只是'] },
        {
          kind: K.NewWord,
          word: '细心',
          example: say(
            ['丽娜', '做', '事', '很', '细心', '。'],
            'Rina is careful in what she does.',
            'Rina cermat dalam bekerja.',
          ),
        },
        {
          kind: K.NewWord,
          word: '粗心',
          example: say(
            ['我', '太', '粗心', '了', '，', '写', '错', '了', '一', '个', '字', '。'],
            'I was too careless and wrote a character wrong.',
            'Saya terlalu ceroboh, salah menulis satu karakter.',
          ),
        },
        { kind: K.ChooseMeaning, word: '粗心', options: ['粗心', '细心', '开心'] },
        {
          kind: K.NewWord,
          word: '真正',
          example: say(['他', '是', '我', '真正', '的', '朋友', '。'], 'He is a true friend of mine.', 'Ia sahabat sejati saya.'),
        },
        {
          kind: K.Build,
          sentence: say(['请', '你', '仔细', '看', '一下', '。'], 'Please have a careful look.', 'Tolong lihat dengan teliti.'),
          distractors: ['粗心', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['你', '做', '事', '细心', '吗', '？'],
            'Are you careful in your work?',
            'Apakah kamu cermat dalam bekerja?',
          ),
          options: [
            say(['他', '是', '我', '真正', '的', '朋友', '。'], 'He is a true friend of mine.', 'Ia sahabat sejati saya.'),
            say(['我', '的', '手表', '很', '准', '。'], 'My watch keeps good time.', 'Jam tangan saya sangat tepat.'),
            say(
              ['很', '细心', '，', '我', '每', '次', '都', '会', '仔细', '看', '一', '遍', '。'],
              'Yes, I always check everything carefully.',
              'Cermat, saya selalu memeriksa dengan teliti.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '细心', options: ['xìxīn', 'xīxīn', 'xìxín'] },
        {
          kind: K.Speak,
          sentence: say(
            ['丽娜', '做', '事', '很', '细心', '。'],
            'Rina is careful in what she does.',
            'Rina cermat dalam bekerja.',
          ),
        },
        { kind: K.Write, word: '细心', char: '细' },
        { kind: K.Match, words: ['仔细', '细心', '粗心', '真正'] },
      ],
    },
    {
      id: 'hsk4-u28-l3',
      title: { en: 'Nothing to be nervous about', id: 'Tidak perlu gugup' },
      teaches: ['肯定', '确实', '实在', '完全'],
      exercises: [
        {
          kind: K.NewWord,
          word: '肯定',
          example: say(
            ['你', '准备', '得', '这么', '好', '，', '肯定', '没有', '问题', '。'],
            "You've prepared so well, it will definitely be fine.",
            'Persiapanmu sebaik ini, pasti tidak ada masalah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '确实',
          example: say(
            ['这', '个', '问题', '确实', '很', '难', '。'],
            'This question really is hard.',
            'Pertanyaan ini memang sulit.',
          ),
        },
        { kind: K.Listen, word: '确实', options: ['确实', '其实', '实在'] },
        {
          kind: K.NewWord,
          word: '实在',
          example: say(
            ['我', '实在', '太', '紧张', '了', '。'],
            "I'm really far too nervous.",
            'Saya benar-benar terlalu gugup.',
          ),
        },
        {
          kind: K.NewWord,
          word: '完全',
          example: say(['我', '完全', '听', '懂', '了', '。'], 'I understood it completely.', 'Saya sepenuhnya mengerti.'),
        },
        { kind: K.ChooseMeaning, word: '完全', options: ['完全', '安全', '完成'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 285〕 （没）有什么（好）X的: there is nothing to X about',
              id: '〔四级 285〕 （没）有什么（好）X的: tidak ada yang perlu di-X',
            },
            pattern: '有什么（好）+ X + 的？ · 没（有）什么（好）+ X + 的',
            rule: {
              en: 'Use this to tell someone there is no reason to feel or do X. As a question, 有什么好紧张的？ means "what is there to be nervous about?", that is, "don\'t be nervous". As a statement, 没有什么好担心的 means "there is nothing to worry about".',
              id: 'Dipakai untuk mengatakan tidak ada alasan untuk merasa atau melakukan X. Sebagai pertanyaan, 有什么好紧张的？ berarti "apa yang perlu digugupkan?", yaitu "jangan gugup". Sebagai pernyataan, 没有什么好担心的 berarti "tidak ada yang perlu dikhawatirkan".',
            },
            examples: [
              say(['有', '什么', '好', '紧张', '的', '？'], 'What is there to be nervous about?', 'Apa yang perlu digugupkan?'),
              say(
                ['准备', '好', '了', '，', '没有', '什么', '好', '担心', '的', '。'],
                "You're ready; there's nothing to worry about.",
                'Sudah siap, tidak ada yang perlu dikhawatirkan.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['有', '什么', '好', '紧张', '的', '？'],
            'What is there to be nervous about?',
            'Apa yang perlu digugupkan?',
          ),
          distractors: ['确实', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['明天', '面试', '，', '我', '实在', '太', '紧张', '了', '。'],
            "The interview is tomorrow and I'm really far too nervous.",
            'Besok wawancara, saya benar-benar terlalu gugup.',
          ),
          options: [
            say(
              ['你', '准备', '得', '这么', '好', '，', '有', '什么', '好', '紧张', '的', '？'],
              "You've prepared so well; what is there to be nervous about?",
              'Persiapanmu sebaik ini, apa yang perlu digugupkan?',
            ),
            say(['我', '完全', '听', '懂', '了', '。'], 'I understood it completely.', 'Saya sepenuhnya mengerti.'),
            say(['这', '个', '问题', '确实', '很', '难', '。'], 'This question really is hard.', 'Pertanyaan ini memang sulit.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '肯定', options: ['kěndìng', 'kēndìng', 'kěndǐng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['你', '准备', '得', '这么', '好', '，', '肯定', '没有', '问题', '。'],
            "You've prepared so well, it will definitely be fine.",
            'Persiapanmu sebaik ini, pasti tidak ada masalah.',
          ),
        },
        { kind: K.Write, word: '肯定', char: '肯' },
        { kind: K.Match, words: ['肯定', '确实', '实在', '完全'] },
      ],
    },
    {
      id: 'hsk4-u28-l4',
      title: { en: 'Just a moment, please', id: 'Mohon tunggu sebentar' },
      teaches: ['十分', '稍', '稍微', '更加'],
      exercises: [
        {
          kind: K.NewWord,
          word: '十分',
          example: say(
            ['经理', '对', '丽娜', '十分', '满意', '。'],
            'The manager is very pleased with Rina.',
            'Manajer sangat puas dengan Rina.',
          ),
        },
        { kind: K.Listen, word: '十分', options: ['十分', '时候', '事情'] },
        {
          kind: K.NewWord,
          word: '稍',
          example: say(['请', '稍', '等', '一下', '。'], 'Please wait a moment.', 'Mohon tunggu sebentar.'),
        },
        {
          kind: K.NewWord,
          word: '稍微',
          example: say(
            ['你', '能', '说', '得', '稍微', '慢', '一点儿', '吗', '？'],
            'Could you speak a little more slowly?',
            'Bisakah kamu bicara sedikit lebih pelan?',
          ),
        },
        { kind: K.ChooseMeaning, word: '稍微', options: ['稍微', '非常', '一起'] },
        {
          kind: K.NewWord,
          word: '更加',
          example: say(
            ['面试', '以后', '，', '丽娜', '更加', '有', '自信', '了', '。'],
            'After the interview Rina felt even more confident.',
            'Setelah wawancara, Rina makin percaya diri.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['经理', '对', '丽娜', '十分', '满意', '。'],
            'The manager is very pleased with Rina.',
            'Manajer sangat puas dengan Rina.',
          ),
          distractors: ['稍', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['请', '稍', '等', '一下', '，', '经理', '马上', '来', '。'],
            'Please wait a moment; the manager will be right here.',
            'Mohon tunggu sebentar, manajer segera datang.',
          ),
          options: [
            say(['我', '太', '粗心', '了', '。'], 'I was too careless.', 'Saya terlalu ceroboh.'),
            say(['好', '的', '，', '我', '在', '这儿', '等', '。'], "OK, I'll wait here.", 'Baik, saya tunggu di sini.'),
            say(['他', '是', '我', '真正', '的', '朋友', '。'], 'He is a true friend of mine.', 'Ia sahabat sejati saya.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '更加', options: ['gèngjiā', 'gēngjiā', 'gèngjiá'] },
        {
          kind: K.Speak,
          sentence: say(
            ['你', '能', '说', '得', '稍微', '慢', '一点儿', '吗', '？'],
            'Could you speak a little more slowly?',
            'Bisakah kamu bicara sedikit lebih pelan?',
          ),
        },
        { kind: K.Write, word: '稍微', char: '稍' },
        { kind: K.Match, words: ['十分', '稍', '稍微', '更加'] },
      ],
    },
    {
      id: 'hsk4-u28-l5',
      title: { en: 'Yes or no?', id: 'Ya atau tidak?' },
      teaches: ['是否', '能否', '答应', '拒绝'],
      exercises: [
        {
          kind: K.NewWord,
          word: '是否',
          example: say(
            ['经理', '问', '丽娜', '是否', '能够', '周末', '工作', '。'],
            'The manager asked Rina whether she could work at weekends.',
            'Manajer bertanya apakah Rina bisa bekerja di akhir pekan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '能否',
          example: say(
            ['我', '不', '知道', '能否', '通过', '面试', '。'],
            "I don't know whether I can pass the interview.",
            'Saya tidak tahu apakah bisa lolos wawancara.',
          ),
        },
        {
          kind: K.NewWord,
          word: '答应',
          example: say(
            ['经理', '答应', '了', '丽娜', '的', '要求', '。'],
            "The manager agreed to Rina's request.",
            'Manajer menyetujui permintaan Rina.',
          ),
        },
        { kind: K.Listen, word: '答应', options: ['答应', '打算', '大家'] },
        {
          kind: K.NewWord,
          word: '拒绝',
          example: say(
            ['他', '拒绝', '了', '那', '家', '公司', '。'],
            'He turned that company down.',
            'Ia menolak perusahaan itu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '拒绝', options: ['拒绝', '答应', '休息'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 335〕 Compressed sentences without linking words',
              id: '〔四级 335〕 Kalimat padat tanpa kata penghubung',
            },
            pattern: 'A + B (no 如果 / 就 / 但是 between)',
            rule: {
              en: 'In speech two short clauses are often put side by side with no linking word; the meaning (if, so, but) comes from context: 你累了你先休息吧 "if you are tired, rest first". Keep both parts short.',
              id: 'Dalam percakapan dua klausa pendek sering diletakkan berdampingan tanpa kata penghubung; artinya (jika, jadi, tetapi) dipahami dari konteks: 你累了你先休息吧 "kalau kamu capek, istirahat dulu". Kedua bagian dibuat pendek.',
            },
            examples: [
              say(
                ['你', '累', '了', '你', '先', '休息', '吧', '。'],
                "If you're tired, rest first.",
                'Kalau capek, istirahat dulu.',
              ),
              say(
                ['你', '不', '懂', '你', '问', '老师', '。'],
                "If you don't understand, ask the teacher.",
                'Kalau tidak mengerti, tanya guru.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '累', '了', '你', '先', '休息', '吧', '。'],
            "If you're tired, rest first.",
            'Kalau capek, istirahat dulu.',
          ),
          distractors: ['是否', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['你', '是否', '能够', '周末', '工作', '？'],
            'Are you able to work at weekends?',
            'Apakah kamu bisa bekerja di akhir pekan?',
          ),
          options: [
            say(
              ['能够', '，', '周末', '我', '有', '时间', '。'],
              "Yes, I'm free at weekends.",
              'Bisa, akhir pekan saya ada waktu.',
            ),
            say(['他', '拒绝', '了', '那', '家', '公司', '。'], 'He turned that company down.', 'Ia menolak perusahaan itu.'),
            say(['请', '稍', '等', '一下', '。'], 'Please wait a moment.', 'Mohon tunggu sebentar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '拒绝', options: ['jùjué', 'jūjué', 'jùjuě'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '不', '知道', '能否', '通过', '面试', '。'],
            "I don't know whether I can pass the interview.",
            'Saya tidak tahu apakah bisa lolos wawancara.',
          ),
        },
        { kind: K.Write, word: '拒绝', char: '拒' },
        { kind: K.Match, words: ['是否', '能否', '答应', '拒绝'] },
      ],
    },
    {
      id: 'hsk4-u28-text',
      title: { en: 'Reading & writing: the interview', id: 'Membaca & menulis: wawancara kerja' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U28_TEXT },
        { kind: K.ReadPassage, passage: U28_TEXT, question: { prompt: say(['面试', '以前', '，', '丽娜', '怎么样', '？'], 'How was Rina before the interview?', 'Bagaimana Rina sebelum wawancara?'), options: [say(['十分', '紧张', '，', '没有', '睡', '好'], 'Extremely nervous and slept badly', 'Sangat gugup dan tidur tidak nyenyak'),
          say(['一点儿', '都', '不', '紧张'], 'Not nervous at all', 'Sama sekali tidak gugup'),
          say(['生病', '了'], 'She was ill', 'Dia sakit'),
          say(['很', '晚', '才', '到', '公司'], 'She arrived late', 'Dia datang terlambat')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U28_TEXT, question: { prompt: say(['丽娜', '为什么', '想', '来', '这', '家', '公司', '？'], 'Why does Rina want to join this company?', 'Kenapa Rina ingin bekerja di perusahaan ini?'), options: [say(['工资', '很', '高'], 'The pay is high', 'Gajinya tinggi'),
          say(['公司', '离', '学校', '很', '近'], 'It\'s close to school', 'Dekat dari kampus'),
          say(['想', '真正', '了解', '中国', '公司'], 'She wants to really understand Chinese companies', 'Dia ingin benar-benar memahami perusahaan Tiongkok'),
          say(['李明', '在', '这里', '工作'], 'Li Ming works there', 'Li Ming bekerja di sana')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U28_TEXT, question: { prompt: say(['经理', '觉得', '丽娜', '的', '表现', '怎么样', '？'], 'What did the manager think of Rina?', 'Apa pendapat manajer tentang Rina?'), options: [say(['太', '粗心', '了'], 'Too careless', 'Terlalu ceroboh'),
          say(['一般'], 'So-so', 'Biasa saja'),
          say(['翻译', '得', '不', '准'], 'Her translation wasn\'t accurate', 'Terjemahannya tidak tepat'),
          say(['十分', '满意'], 'Very pleased', 'Sangat puas')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U28_TALK, question: { prompt: say(['丽娜', '怕', '什么', '？'], 'What is Rina afraid of?', 'Rina takut apa?'), options: [say(['找', '不', '到', '公司'], 'Not finding the company', 'Tidak menemukan kantornya'),
          say(['太', '粗心', '，', '回答', '错', '了'], 'Being careless and answering wrong', 'Ceroboh dan salah menjawab'),
          say(['经理', '不', '喜欢', '她'], 'The manager not liking her', 'Manajer tidak menyukainya'),
          say(['工资', '太', '少'], 'The pay being too low', 'Gajinya terlalu kecil')], answer: 1 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U28_TALK, question: { prompt: say(['李明', '让', '丽娜', '怎么', '做', '？'], 'What does Li Ming tell Rina to do?', 'Apa saran Li Ming kepada Rina?'), options: [say(['不要', '去', '面试'], 'Not to go', 'Tidak usah datang'),
          say(['说', '得', '快', '一点儿'], 'Speak faster', 'Bicara lebih cepat'),
          say(['回答', '以前', '稍微', '想', '一', '想', '，', '说', '慢', '一点儿'], 'Think a little first and speak slower', 'Pikir sedikit dulu dan bicara lebih pelan'),
          say(['请', '经理', '再', '问', '一', '次'], 'Ask the manager to repeat', 'Minta manajer mengulang')], answer: 2 }, part: { index: 2, of: 2 } },
        { kind: K.Order, items: [say(['公司', '请', '丽娜', '去', '面试', '。'], 'The company invited Rina to an interview.', 'Perusahaan mengundang Rina wawancara.'),
          say(['她', '准时', '到', '了', '公司', '。'], 'She arrived on time.', 'Dia tiba tepat waktu.'),
          say(['经理', '问', '她', '为什么', '想', '来', '这', '家', '公司', '。'], 'The manager asked why she wanted to join.', 'Manajer bertanya kenapa dia ingin bergabung.'),
          say(['经理', '让', '她', '翻译', '了', '一', '篇', '短', '文章', '。'], 'The manager had her translate a short article.', 'Manajer memintanya menerjemahkan artikel pendek.'),
          say(['经理', '说', '估计', '下', '个', '星期', '给', '她', '回答', '。'], 'The manager said they\'d probably answer next week.', 'Manajer bilang mungkin minggu depan memberi jawaban.')], hint: { en: 'Put Rina\'s interview in order.', id: 'Urutkan wawancara Rina.' } },
        { kind: K.Compose, word: '稍微', model: say(['这', '件', '衣服', '稍微', '有点儿', '大', '，', '有', '小', '一点儿', '的', '吗', '？'], 'This is a bit big. Do you have a smaller one?', 'Baju ini agak besar. Ada yang lebih kecil?'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write about an interview, exam or other important conversation: how did you prepare, what were you asked, and how did it go? Write at least 80 characters.', id: 'Tulis tentang wawancara, ujian, atau percakapan penting: bagaimana persiapanmu, apa yang ditanyakan, dan bagaimana hasilnya? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['面试', '仔细', '肯定'], checklist: [{ en: 'I said how I felt before it.', id: 'Aku menyebutkan perasaanku sebelumnya.' }, { en: 'I said one question and my answer.', id: 'Aku menyebutkan satu pertanyaan dan jawabanku.' }, { en: 'I said how it ended.', id: 'Aku menyebutkan hasilnya.' }], model: [say(['去年', '我', '去', '一', '家', '饭馆', '面试', '，', '面试', '以前', '我', '十分', '紧张', '。'], 'Last year I had an interview at a restaurant, and I was extremely nervous beforehand.', 'Tahun lalu aku wawancara di sebuah restoran, dan sebelumnya aku sangat gugup.'),
          say(['我', '仔细', '准备', '了', '自己', '的', '材料', '，', '还', '练习', '了', '怎么', '回答', '问题', '。'], 'I carefully prepared my papers and practised answering questions.', 'Aku menyiapkan berkas dengan teliti dan berlatih menjawab pertanyaan.'),
          say(['经理', '问', '我', '能否', '在', '周末', '工作', '，', '我', '说', '肯定', '没有', '问题', '。'], 'The manager asked if I could work weekends, and I said definitely.', 'Manajer bertanya apakah aku bisa bekerja akhir pekan, dan aku bilang pasti bisa.'),
          say(['他', '还', '问', '我', '为什么', '想', '来', '这里', '，', '我', '说', '我', '喜欢', '跟', '客人', '聊', '天', '。'], 'He also asked why I wanted to work there; I said I like chatting with customers.', 'Dia juga bertanya kenapa aku ingin bekerja di sana; aku bilang aku suka mengobrol dengan tamu.'),
          say(['第', '二', '天', '，', '经理', '就', '给', '我', '打电话', '，', '说', '我', '可以', '去', '上班', '了', '。'], 'The next day the manager phoned to say I could start work.', 'Keesokan harinya manajer menelepon dan bilang aku sudah bisa mulai bekerja.')] },
      ],
    },
    {
      id: 'hsk4-u28-l6',
      title: { en: 'Review: questions and answers', id: 'Ulasan: tanya jawab' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '面试', options: ['面试', '对方', '估计'] },
        { kind: K.Listen, word: '稍微', options: ['稍微', '十分', '是否'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '丽娜',
              '今天',
              '去',
              '面试',
              '了',
              '。',
              '她',
              '开始',
              '有',
              '一点儿',
              '紧张',
              '，',
              '后来',
              '就',
              '不',
              '紧张',
              '了',
              '。',
              '她',
              '仔细',
              '回答',
              '了',
              '经理',
              '的',
              '问题',
              '，',
              '经理',
              '对',
              '她',
              '十分',
              '满意',
              '。',
              '经理',
              '估计',
              '下',
              '个',
              '星期',
              '会',
              '联系',
              '她',
              '。',
              '经理',
              '觉得',
              '丽娜',
              '怎么样',
              '？',
            ],
            "Rina went to her interview today. At first she was a little nervous, but then she calmed down. She answered the manager's questions carefully, and the manager was very pleased with her. The manager expects to contact her next week. What does the manager think of Rina?",
            'Hari ini Rina pergi wawancara. Awalnya ia sedikit gugup, lalu tidak gugup lagi. Ia menjawab pertanyaan manajer dengan teliti, dan manajer sangat puas dengannya. Manajer memperkirakan akan menghubunginya minggu depan. Bagaimana pendapat manajer tentang Rina?',
          ),
          options: [
            say(['她', '太', '粗心', '了', '。'], 'She was too careless.', 'Ia terlalu ceroboh.'),
            say(['十分', '满意', '。'], 'Very pleased.', 'Sangat puas.'),
            say(['不', '太', '满意', '。'], 'Not very pleased.', 'Kurang puas.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['你', '为什么', '想', '来', '我们', '公司', '打工', '？'],
            'Why do you want to work part-time at our company?',
            'Mengapa kamu ingin kerja sambilan di perusahaan kami?',
          ),
          options: [
            say(['请', '稍', '等', '一下', '。'], 'Please wait a moment.', 'Mohon tunggu sebentar.'),
            say(
              [
                '我',
                '对',
                '这',
                '个',
                '工作',
                '十分',
                '感兴趣',
                '，',
                '并且',
                '我',
                '能够',
                '用',
                '中文',
                '和',
                '人',
                '交流',
                '。',
              ],
              "I'm very interested in this job, and I can communicate in Chinese.",
              'Saya sangat tertarik dengan pekerjaan ini, dan saya mampu berkomunikasi dalam bahasa Mandarin.',
            ),
            say(['我', '拒绝', '了', '。'], 'I refused.', 'Saya menolak.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['经理', '答应', '了', '丽娜', '的', '要求', '。'],
            "The manager agreed to Rina's request.",
            'Manajer menyetujui permintaan Rina.',
          ),
          distractors: ['拒绝', '确实'],
        },
        { kind: K.Tone, word: '仔细', options: ['zǐxì', 'zìxì', 'zǐxí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['有', '什么', '好', '紧张', '的', '？'],
            'What is there to be nervous about?',
            'Apa yang perlu digugupkan?',
          ),
        },
        { kind: K.Write, word: '估计', char: '估' },
        { kind: K.Match, words: ['面试', '细心', '肯定', '更加', '答应'] },
      ],
    },
  ],
};
