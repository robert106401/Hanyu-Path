import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U1_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U1_TEXT: Passage = {
  title: { en: 'Rina\'s diary', id: 'Buku harian Rina' },
  lines: [
    { sentence: say(['寒假', '结束', '了', '，', '我', '又', '回', '到', '了', '北京', '。'], 'Winter break is over and I am back in Beijing.', 'Libur musim dingin sudah selesai, aku kembali lagi ke Beijing.') },
    { sentence: say(['上', '个', '学期', '，', '我', '的', '中文', '说', '得', '不', '太', '好', '，', '上课', '的', '时候', '常常', '不', '想', '说话', '。'], 'Last term I didn\'t speak Chinese very well, and I often didn\'t want to speak in class.', 'Semester lalu bahasa Mandarinku kurang lancar, dan di kelas aku sering tidak mau bicara.') },
    { sentence: say(['这个', '学期', '，', '我', '想', '重新', '做', '一', '个', '学习', '计划', '。'], 'This term I want to make a new study plan.', 'Semester ini aku ingin membuat rencana belajar yang baru.') },
    { sentence: say(['首先', '，', '我', '要', '养成', '每', '天', '写', '日记', '的', '习惯', '。'], 'First, I want to get into the habit of writing a diary every day.', 'Pertama, aku mau membiasakan diri menulis buku harian setiap hari.') },
    { sentence: say(['其次', '，', '我', '要', '多', '和', '中国', '朋友', '聊', '天', '，', '积累', '更', '多', '的', '中文', '知识', '。'], 'Second, I want to chat more with Chinese friends and build up more knowledge of Chinese.', 'Kedua, aku mau lebih sering mengobrol dengan teman Tiongkok dan menambah pengetahuan bahasa Mandarin.') },
    { sentence: say(['李明', '说', '，', '学', '语言', '要', '先', '打', '好', '基础', '。'], 'Li Ming says that to learn a language you first need a solid foundation.', 'Li Ming bilang, belajar bahasa harus membangun dasar yang kuat dulu.') },
    { sentence: say(['他', '还', '给', '我', '举例', '说', '了', '他', '自己', '的', '做法', '。'], 'He also used his own method as an example.', 'Dia juga memberi contoh dari caranya sendiri.') },
    { sentence: say(['他', '学', '外语', '的', '时候', '，', '每', '天', '早上', '读', '半', '个', '小时', '，', '一', '年', '以后', '就', '说', '得', '很', '流利', '了', '。'], 'When he learned a foreign language, he read aloud for half an hour every morning, and a year later he spoke fluently.', 'Waktu dia belajar bahasa asing, dia membaca setengah jam setiap pagi, dan setahun kemudian dia sudah lancar.') },
    { sentence: say(['我', '觉得', '这个', '做法', '很', '好', '，', '我', '也', '要', '试', '一', '试', '。'], 'I think this method is very good, and I want to try it too.', 'Menurutku cara ini bagus, aku juga mau mencobanya.') },
    { sentence: say(['现在', '我', '对', '自己', '很', '有', '信心', '，', '我', '再', '也', '不', '怕', '说', '中文', '了', '。'], 'Now I am confident in myself, and I\'m not afraid of speaking Chinese any more.', 'Sekarang aku percaya diri, aku tidak takut lagi berbicara bahasa Mandarin.') },
  ],
};

/** HSK4_U1_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U1_TALK: Passage = {
  title: { en: 'Study tips', id: 'Tips belajar' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '的', '普通话', '比', '上', '个', '学期', '流利', '多', '了', '！'], 'Rina, your Mandarin is much more fluent than last term!', 'Rina, bahasa Mandarinmu jauh lebih lancar daripada semester lalu!') },
    { speaker: Character.Rina, sentence: say(['真', '的', '吗', '？', '寒假', '的', '时候', '，', '我', '每', '天', '都', '看', '中国', '电影', '。'], 'Really? During winter break I watched Chinese films every day.', 'Benarkah? Waktu libur musim dingin aku menonton film Tiongkok setiap hari.') },
    { speaker: Character.Li, sentence: say(['看', '电影', '是', '一', '个', '很', '好', '的', '学习', '方法', '。'], 'Watching films is a very good way to learn.', 'Menonton film adalah cara belajar yang bagus.') },
    { speaker: Character.Rina, sentence: say(['是', '啊', '，', '我', '还', '把', '电影', '里', '的', '好', '句子', '写', '在', '日记', '里', '。'], 'Yes, and I also write the good sentences from the films in my diary.', 'Iya, aku juga menulis kalimat bagus dari film di buku harianku.') },
    { speaker: Character.Li, sentence: say(['这样', '可以', '积累', '很', '多', '知识', '。', '你', '这个', '学期', '有', '什么', '计划', '？'], 'That way you can build up a lot of knowledge. What are your plans this term?', 'Dengan begitu kamu bisa mengumpulkan banyak pengetahuan. Apa rencanamu semester ini?') },
    { speaker: Character.Rina, sentence: say(['我', '想', '继续', '练习', '说', '中文', '，', '下', '个', '月', '参加', '学校', '的', '普通话', '比赛', '。'], 'I want to keep practising speaking Chinese and enter the school\'s Mandarin contest next month.', 'Aku mau terus berlatih berbicara bahasa Mandarin dan ikut lomba bahasa Mandarin sekolah bulan depan.') },
    { speaker: Character.Li, sentence: say(['太', '好', '了', '！', '你', '一定', '没有', '问题', '，', '加油', '！'], 'Great! You\'ll definitely be fine. Go for it!', 'Bagus sekali! Kamu pasti bisa. Semangat!') },
  ],
};

/**
 * HSK4_UNIT1 opens HSK 4: Rina's second term in Beijing (diary, plans, study methods), using 2025 level 1–3 words and this unit's level-4 words only. Grammar: 〔四级 281〕再也不/没…… and 〔四级 313〕首先……，其次……. All text is original.
 */
export const HSK4_UNIT1: Unit = {
  id: 'hsk4-u1',
  level: 4,
  title: { en: 'New semester, new habits', id: 'Semester baru, kebiasaan baru' },
  scene: {
    en: 'Back in Beijing after winter break, Rina writes a diary, makes a plan and swaps study tips with Li Ming',
    id: 'Kembali ke Beijing setelah libur musim dingin, Rina menulis buku harian, membuat rencana, dan bertukar tips belajar dengan Li Ming',
  },
  goal: {
    en: 'I can make a study plan for a new term, give examples and swap study tips.',
    id: 'Saya bisa membuat rencana belajar untuk semester baru, memberi contoh, dan bertukar tips belajar.',
  },
  emblem: '计划',
  lessons: [
    {
      id: 'hsk4-u1-l1',
      title: { en: 'Winter break is over', id: 'Libur musim dingin selesai' },
      teaches: ['刘', '寒假', '日记', '继续', '重新', '再次'],
      exercises: [
        {
          kind: K.NewWord,
          word: '刘',
          example: say(
            ['刘', '老师', '是', '丽娜', '在', '北京', '的', '中文', '老师', '。'],
            "Teacher Liu is Rina's Chinese teacher in Beijing.",
            'Pak Liu adalah guru bahasa Mandarin Rina di Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '寒假',
          example: say(
            ['寒假', '结束', '了', '，', '丽娜', '回', '北京', '了', '。'],
            'Winter break is over, and Rina is back in Beijing.',
            'Libur musim dingin sudah selesai, Rina sudah kembali ke Beijing.',
          ),
        },
        { kind: K.ChooseMeaning, word: '寒假', options: ['寒假', '周末', '生日'] },
        {
          kind: K.NewWord,
          word: '日记',
          example: say(
            ['丽娜', '每', '天', '晚上', '都', '写', '日记', '。'],
            'Rina writes in her diary every evening.',
            'Rina menulis buku harian setiap malam.',
          ),
        },
        { kind: K.Listen, word: '日记', options: ['日记', '认识', '一起'] },
        {
          kind: K.NewWord,
          word: '继续',
          example: say(
            ['寒假', '以后', '，', '我们', '继续', '学习', '中文', '。'],
            'After winter break, we continue studying Chinese.',
            'Setelah libur musim dingin, kami melanjutkan belajar bahasa Mandarin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '重新',
          example: say(
            ['这个', '字', '写', '错', '了', '，', '请', '你', '重新', '写', '。'],
            'This character is wrong; please write it again.',
            'Karakter ini salah, tolong tulis ulang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '再次',
          example: say(
            ['我们', '再次', '见面', '了', '，', '真', '高兴', '！'],
            'We meet again, how nice!',
            'Kita bertemu lagi, senang sekali!',
          ),
        },
        { kind: K.ChooseMeaning, word: '重新', options: ['重新', '继续', '已经'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 281〕 再也不 / 再也没: never again',
              id: '〔四级 281〕 再也不 / 再也没: tidak … lagi',
            },
            pattern: '再 + 也 + 不 / 没(有) + verb',
            rule: {
              en: '再也不 + verb means you will never do something again from now on: 我再也不迟到了 "I\'ll never be late again". 再也没 + verb looks back: since a time in the past, something has not happened again, often with 过: 我再也没见过他 "I never saw him again".',
              id: '再也不 + kata kerja berarti mulai sekarang tidak akan melakukan sesuatu lagi: 我再也不迟到了 "saya tidak akan terlambat lagi". 再也没 + kata kerja melihat ke belakang: sejak suatu waktu, hal itu tidak terjadi lagi, sering dengan 过: 我再也没见过他 "saya tidak pernah bertemu dia lagi".',
            },
            examples: [
              say(
                ['我', '再', '也', '不', '迟到', '了', '。'],
                "I'll never be late again.",
                'Saya tidak akan terlambat lagi.',
              ),
              say(
                ['他', '回', '国', '以后', '，', '我', '再', '也', '没有', '见', '过_guo', '他', '。'],
                'After he went back to his country, I never saw him again.',
                'Setelah dia pulang ke negaranya, saya tidak pernah bertemu dia lagi.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '再', '也', '不', '迟到', '了', '。'],
            "I'll never be late again.",
            'Saya tidak akan terlambat lagi.',
          ),
          distractors: ['很', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '寒假', '每', '天', '都', '写', '日记', '吗', '？'],
            'Did you write in your diary every day over winter break?',
            'Apakah kamu menulis buku harian setiap hari selama libur musim dingin?',
          ),
          options: [
            say(
              ['对', '，', '我', '每', '天', '都', '写', '。'],
              'Yes, I wrote every day.',
              'Ya, saya menulis setiap hari.',
            ),
            say(
              ['我', '再', '也', '不', '喝', '咖啡', '了', '。'],
              "I'll never drink coffee again.",
              'Saya tidak akan minum kopi lagi.',
            ),
            say(
              ['我', '有', '一', '个', '弟弟', '。'],
              'I have a younger brother.',
              'Saya punya seorang adik laki-laki.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '寒假', options: ['hánjià', 'hánjiǎ', 'hānjià'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '再', '也', '不', '迟到', '了', '。'],
            "I'll never be late again.",
            'Saya tidak akan terlambat lagi.',
          ),
        },
        { kind: K.Write, word: '日记', char: '记' },
        { kind: K.Match, words: ['寒假', '日记', '继续', '重新', '再次'] },
      ],
    },
    {
      id: 'hsk4-u1-l2',
      title: { en: 'Plans for the new term', id: 'Rencana semester baru' },
      teaches: ['计划', '将要', '将', '改变', '养成', '信心'],
      exercises: [
        {
          kind: K.NewWord,
          word: '计划',
          example: say(
            ['新', '学期', '，', '丽娜', '有', '一', '个', '学习', '计划', '。'],
            'For the new term, Rina has a study plan.',
            'Untuk semester baru, Rina punya rencana belajar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '将要',
          example: say(
            ['新', '学期', '将要', '开始', '了', '。'],
            'The new term is about to start.',
            'Semester baru akan segera dimulai.',
          ),
        },
        { kind: K.ChooseMeaning, word: '将要', options: ['将要', '已经', '正在'] },
        {
          kind: K.NewWord,
          word: '将',
          example: say(
            ['这个', '学期', '，', '她', '将', '每', '天', '学习', '两', '个', '小时', '。'],
            'This term, she will study two hours every day.',
            'Semester ini, dia akan belajar dua jam setiap hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '改变',
          example: say(
            ['她', '想', '改变', '自己', '的', '学习', '方法', '。'],
            'She wants to change her way of studying.',
            'Dia ingin mengubah cara belajarnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '养成',
          example: say(
            ['我', '要', '养成', '早', '睡', '早', '起', '的', '好', '习惯', '。'],
            'I want to get into the good habit of going to bed early and getting up early.',
            'Saya ingin membentuk kebiasaan baik tidur cepat dan bangun pagi.',
          ),
        },
        { kind: K.Listen, word: '养成', options: ['养成', '一样', '已经'] },
        {
          kind: K.NewWord,
          word: '信心',
          example: say(
            ['你', '要', '对', '自己', '有', '信心', '。'],
            'You should have confidence in yourself.',
            'Kamu harus percaya pada dirimu sendiri.',
          ),
        },
        { kind: K.ChooseMeaning, word: '信心', options: ['信心', '机会', '习惯'] },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '想', '改变', '自己', '的', '学习', '方法', '。'],
            'Rina wants to change her way of studying.',
            'Rina ingin mengubah cara belajarnya.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['新', '学期', '你', '有', '什么', '计划', '？'],
            'What are your plans for the new term?',
            'Apa rencanamu untuk semester baru?',
          ),
          options: [
            say(
              ['我', '要', '养成', '每', '天', '写', '日记', '的', '习惯', '。'],
              'I want to get into the habit of writing a diary every day.',
              'Saya ingin membiasakan diri menulis buku harian setiap hari.',
            ),
            say(['我', '的', '寒假', '很', '长', '。'], 'My winter break is long.', 'Libur musim dinginku panjang.'),
            say(
              ['我', '有', '两', '个', '哥哥', '。'],
              'I have two older brothers.',
              'Saya punya dua kakak laki-laki.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '计划', options: ['jìhuà', 'jīhuà', 'jìhuá'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '要', '养成', '早', '睡', '早', '起', '的', '好', '习惯', '。'],
            'I want to get into the good habit of going to bed early and getting up early.',
            'Saya ingin membentuk kebiasaan baik tidur cepat dan bangun pagi.',
          ),
        },
        { kind: K.Write, word: '计划', char: '计' },
        { kind: K.Match, words: ['计划', '将要', '将', '改变', '养成'] },
      ],
    },
    {
      id: 'hsk4-u1-l3',
      title: { en: 'First, second', id: 'Pertama, kedua' },
      teaches: ['首先', '其次', '积累', '基础', '基本', '基本上'],
      exercises: [
        {
          kind: K.NewWord,
          word: '首先',
          example: say(
            ['首先', '，', '我们', '来', '复习', '课文', '。'],
            "First, let's review the text.",
            'Pertama-tama, mari kita mengulang teks pelajaran.',
          ),
        },
        {
          kind: K.NewWord,
          word: '其次',
          example: say(
            ['学', '外语', '，', '首先', '要', '多', '听', '，', '其次', '要', '多', '说', '。'],
            'To learn a foreign language, first listen a lot, and second speak a lot.',
            'Untuk belajar bahasa asing, pertama banyak mendengar, kedua banyak berbicara.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 313〕 首先……，其次……: first…, second…',
              id: '〔四级 313〕 首先……，其次……: pertama…, kedua…',
            },
            pattern: '首先 + A ，其次 + B',
            rule: {
              en: 'Put 首先 before the first and most important point and 其次 before the next one. It sounds clear and organised, so it is good for explaining a plan or a way of studying: 首先要多听，其次要多说.',
              id: 'Letakkan 首先 sebelum hal pertama yang paling penting dan 其次 sebelum hal berikutnya. Kedengarannya jelas dan teratur, cocok untuk menjelaskan rencana atau cara belajar: 首先要多听，其次要多说.',
            },
            examples: [
              say(
                ['学', '汉字', '，', '首先', '要', '多', '写', '，', '其次', '要', '多', '看', '。'],
                'To learn characters, first write a lot, and second read a lot.',
                'Untuk belajar karakter Mandarin, pertama banyak menulis, kedua banyak membaca.',
              ),
              say(
                ['首先', '，', '上课', '要', '认真', '听', '，', '其次', '，', '下课', '要', '多', '练习', '。'],
                'First, listen carefully in class; second, practise a lot after class.',
                'Pertama, dengarkan baik-baik di kelas; kedua, banyak berlatih setelah kelas.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['首先', '要', '多', '听', '，', '其次', '要', '多', '说', '。'],
            'First listen a lot, and second speak a lot.',
            'Pertama banyak mendengar, kedua banyak berbicara.',
          ),
          distractors: ['吗', '了'],
        },
        {
          kind: K.NewWord,
          word: '积累',
          example: say(
            ['每', '天', '记', '五', '个', '新', '词', '，', '一', '个', '月', '就', '能', '积累', '很', '多', '。'],
            "Learn five new words a day and in a month you'll have built up a lot.",
            'Hafalkan lima kata baru setiap hari, dalam sebulan kamu sudah mengumpulkan banyak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '基础',
          example: say(
            ['学', '好', '汉语', '，', '基础', '很', '重要', '。'],
            'To learn Chinese well, the foundation matters a lot.',
            'Untuk belajar bahasa Mandarin dengan baik, dasarnya sangat penting.',
          ),
        },
        { kind: K.ChooseMeaning, word: '基础', options: ['基础', '方法', '习惯'] },
        {
          kind: K.NewWord,
          word: '基本',
          example: say(
            ['这些', '是', '最', '基本', '的', '汉字', '。'],
            'These are the most basic characters.',
            'Ini adalah karakter Mandarin yang paling dasar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '基本上',
          example: say(
            ['课文', '里', '的', '词', '，', '我', '基本上', '都', '懂', '了', '。'],
            'I basically understand all the words in the text now.',
            'Kata-kata di teks, pada dasarnya sudah saya pahami semua.',
          ),
        },
        { kind: K.Listen, word: '积累', options: ['积累', '机会', '几乎'] },
        { kind: K.ChooseHanzi, word: '基本', options: ['基本', '一般', '简单'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '怎么', '学', '汉字', '？'],
            'How do you learn characters?',
            'Bagaimana kamu belajar karakter Mandarin?',
          ),
          options: [
            say(
              ['首先', '多', '写', '，', '其次', '多', '看', '。'],
              'First I write a lot, then I read a lot.',
              'Pertama banyak menulis, kedua banyak membaca.',
            ),
            say(['汉字', '很', '漂亮', '。'], 'Characters are beautiful.', 'Karakter Mandarin indah.'),
            say(['我', '喜欢', '吃', '饺子', '。'], 'I like eating dumplings.', 'Saya suka makan pangsit.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '基础', options: ['jīchǔ', 'jíchǔ', 'jīchū'] },
        {
          kind: K.Speak,
          sentence: say(
            ['学', '外语', '，', '首先', '要', '多', '听', '，', '其次', '要', '多', '说', '。'],
            'To learn a foreign language, first listen a lot, and second speak a lot.',
            'Untuk belajar bahasa asing, pertama banyak mendengar, kedua banyak berbicara.',
          ),
        },
        { kind: K.Write, word: '基础', char: '基' },
        { kind: K.Match, words: ['首先', '其次', '积累', '基础', '基本上'] },
      ],
    },
    {
      id: 'hsk4-u1-l4',
      title: { en: 'Give me an example', id: 'Beri saya contoh' },
      teaches: ['例子', '举例', '例如', '知识', '做法'],
      exercises: [
        {
          kind: K.NewWord,
          word: '例子',
          example: say(
            ['老师', '给', '我们', '讲', '了', '一', '个', '例子', '。'],
            'The teacher gave us an example.',
            'Guru memberi kami sebuah contoh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '举例',
          example: say(
            ['老师', '上课', '的', '时候', '常常', '举例', '。'],
            'The teacher often gives examples in class.',
            'Guru sering memberi contoh saat mengajar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '例如',
          example: say(
            ['我', '喜欢', '中国', '菜', '，', '例如', '饺子', '和', '包子', '。'],
            'I like Chinese food, for example dumplings and steamed buns.',
            'Saya suka masakan Tiongkok, misalnya pangsit dan bakpao.',
          ),
        },
        { kind: K.ChooseMeaning, word: '例如', options: ['例如', '如果', '其实'] },
        {
          kind: K.NewWord,
          word: '知识',
          example: say(
            ['多', '读书', '能', '积累', '很', '多', '知识', '。'],
            'Reading a lot builds up a lot of knowledge.',
            'Banyak membaca bisa menambah banyak pengetahuan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '做法',
          example: say(
            ['这个', '菜', '的', '做法', '很', '简单', '。'],
            'This dish is easy to make.',
            'Cara membuat masakan ini sangat mudah.',
          ),
        },
        { kind: K.Listen, word: '做法', options: ['做法', '作业', '坐'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '喜欢', '中国', '菜', '，', '例如', '饺子', '。'],
            'I like Chinese food, for example dumplings.',
            'Saya suka masakan Tiongkok, misalnya pangsit.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '喜欢', '什么', '运动', '？'], 'What sports do you like?', 'Kamu suka olahraga apa?'),
          options: [
            say(
              ['我', '喜欢', '很', '多', '运动', '，', '例如', '游泳', '和', '跑步', '。'],
              'I like many sports, for example swimming and running.',
              'Saya suka banyak olahraga, misalnya berenang dan lari.',
            ),
            say(['我', '不', '喜欢', '下雨', '。'], "I don't like rain.", 'Saya tidak suka hujan.'),
            say(['例如', '，', '我', '是', '学生', '。'], "For example, I'm a student.", 'Misalnya, saya pelajar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '知识', options: ['zhīshi', 'zhíshi', 'zhīshǐ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['多', '读书', '能', '积累', '很', '多', '知识', '。'],
            'Reading a lot builds up a lot of knowledge.',
            'Banyak membaca bisa menambah banyak pengetahuan.',
          ),
        },
        { kind: K.Write, word: '例子', char: '例' },
        { kind: K.Match, words: ['例子', '举例', '例如', '知识', '做法'] },
      ],
    },
    {
      id: 'hsk4-u1-l5',
      title: { en: 'Fluent Mandarin', id: 'Mandarin yang lancar' },
      teaches: ['普通话', '流利', '自信', '加油'],
      exercises: [
        {
          kind: K.NewWord,
          word: '普通话',
          example: say(
            ['李明', '的', '普通话', '说', '得', '很', '好', '。'],
            'Li Ming speaks very good Mandarin.',
            'Bahasa Mandarin Li Ming sangat bagus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '流利',
          example: say(
            ['丽娜', '的', '中文', '说', '得', '越', '来', '越', '流利', '了', '。'],
            "Rina's Chinese is getting more and more fluent.",
            'Bahasa Mandarin Rina makin lama makin lancar.',
          ),
        },
        { kind: K.ChooseMeaning, word: '流利', options: ['流利', '清楚', '认真'] },
        {
          kind: K.NewWord,
          word: '自信',
          example: say(
            ['说', '中文', '的', '时候', '，', '丽娜', '越', '来', '越', '自信', '了', '。'],
            'Rina is getting more and more confident when she speaks Chinese.',
            'Saat berbicara bahasa Mandarin, Rina makin percaya diri.',
          ),
        },
        {
          kind: K.NewWord,
          word: '加油',
          example: say(
            ['明天', '考试', '，', '加油', '！'],
            'The exam is tomorrow, good luck!',
            'Besok ujian, semangat!',
          ),
        },
        { kind: K.Listen, word: '加油', options: ['加油', '家', '有'] },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '的', '普通话', '说', '得', '很', '流利', '。'],
            "Li Ming's Mandarin is very fluent.",
            'Bahasa Mandarin Li Ming sangat lancar.',
          ),
          distractors: ['吗', '了'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['明天', '我', '要', '参加', '中文', '比赛', '。'],
            "Tomorrow I'm taking part in a Chinese contest.",
            'Besok saya ikut lomba bahasa Mandarin.',
          ),
          options: [
            say(['加油', '！', '你', '一定', '行', '！'], 'Go for it! You can do it!', 'Semangat! Kamu pasti bisa!'),
            say(
              ['我', '再', '也', '不', '喝', '茶', '了', '。'],
              "I'll never drink tea again.",
              'Saya tidak akan minum teh lagi.',
            ),
            say(['你', '的', '日记', '呢', '？'], 'What about your diary?', 'Bagaimana dengan buku harianmu?'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['你', '是', '怎么', '学习', '中文', '的', '？'],
            'How do you study Chinese?',
            'Bagaimana caramu belajar bahasa Mandarin?',
          ),
          options: [
            say(
              ['首先', '每', '天', '积累', '新', '词', '，', '其次', '多', '说', '普通话', '。'],
              'First I build up new words every day, and second I speak a lot of Mandarin.',
              'Pertama, setiap hari mengumpulkan kata baru; kedua, banyak berbicara bahasa Mandarin.',
            ),
            say(['我', '是', '坐', '飞机', '来', '的', '。'], 'I came by plane.', 'Saya datang naik pesawat.'),
            say(
              ['我', '的', '计划', '是', '去', '旅游', '。'],
              'My plan is to go travelling.',
              'Rencana saya adalah pergi berwisata.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '流利', options: ['liúlì', 'liùlì', 'liúlí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '的', '普通话', '越', '来', '越', '流利', '了', '。'],
            'My Mandarin is getting more and more fluent.',
            'Bahasa Mandarin saya makin lama makin lancar.',
          ),
        },
        { kind: K.Write, word: '自信', char: '信' },
        { kind: K.Match, words: ['流利', '普通话', '自信', '加油', '信心'] },
      ],
    },
    {
      id: 'hsk4-u1-text',
      title: { en: 'Reading & writing: my new-term plan', id: 'Membaca & menulis: rencana semester baruku' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U1_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U1_TEXT,
          question: {
            prompt: say(['上', '个', '学期', '丽娜', '上课', '的', '时候', '怎么样', '？'], 'What was Rina like in class last term?', 'Bagaimana Rina di kelas semester lalu?'),
            options: [
              say(['每', '天', '都', '写', '日记'], 'She wrote a diary every day', 'Dia menulis buku harian setiap hari'),
              say(['常常', '不', '想', '说话'], 'She often didn\'t want to speak', 'Dia sering tidak mau bicara'),
              say(['说', '得', '很', '流利'], 'She spoke fluently', 'Dia bicara dengan lancar'),
              say(['常常', '和', '老师', '聊', '天'], 'She often chatted with the teacher', 'Dia sering mengobrol dengan guru'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U1_TEXT,
          question: {
            prompt: say(['丽娜', '的', '学习', '计划', '，', '首先', '要', '做', '什么', '？'], 'In Rina\'s study plan, what comes first?', 'Dalam rencana belajar Rina, apa yang pertama?'),
            options: [
              say(['每', '天', '写', '日记'], 'Write a diary every day', 'Menulis buku harian setiap hari'),
              say(['多', '和', '朋友', '聊', '天'], 'Chat more with friends', 'Lebih sering mengobrol dengan teman'),
              say(['每', '天', '早上', '读', '外语'], 'Read a foreign language every morning', 'Membaca bahasa asing setiap pagi'),
              say(['去', '中国', '朋友', '家'], 'Go to a Chinese friend\'s home', 'Pergi ke rumah teman Tiongkok'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U1_TEXT,
          question: {
            prompt: say(['李明', '的', '例子', '告诉', '我们', '什么', '？'], 'What does Li Ming\'s example show?', 'Apa yang ditunjukkan contoh Li Ming?'),
            options: [
              say(['外语', '比', '中文', '容易'], 'Foreign languages are easier than Chinese', 'Bahasa asing lebih mudah daripada bahasa Mandarin'),
              say(['早上', '不', '应该', '学习'], 'You shouldn\'t study in the morning', 'Tidak boleh belajar di pagi hari'),
              say(['每', '天', '坚持', '读', '，', '就', '能', '说', '得', '流利'], 'If you keep reading every day, you will speak fluently', 'Kalau terus membaca setiap hari, kamu akan bisa lancar'),
              say(['学', '语言', '不用', '打', '基础'], 'You don\'t need a foundation to learn a language', 'Belajar bahasa tidak perlu dasar'),
            ],
            answer: 2,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U1_TALK,
          question: {
            prompt: say(['寒假', '的', '时候', '丽娜', '每', '天', '做', '什么', '？'], 'What did Rina do every day during winter break?', 'Apa yang dilakukan Rina setiap hari waktu libur musim dingin?'),
            options: [
              say(['去', '学校', '上课'], 'Went to class at school', 'Pergi ke sekolah untuk kelas'),
              say(['看', '中国', '电影'], 'Watched Chinese films', 'Menonton film Tiongkok'),
              say(['参加', '比赛'], 'Took part in a contest', 'Ikut lomba'),
              say(['给', '李明', '打电话'], 'Phoned Li Ming', 'Menelepon Li Ming'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U1_TALK,
          question: {
            prompt: say(['丽娜', '下', '个', '月', '要', '做', '什么', '？'], 'What will Rina do next month?', 'Apa yang akan dilakukan Rina bulan depan?'),
            options: [
              say(['回', '雅加达'], 'Go back to Jakarta', 'Pulang ke Jakarta'),
              say(['换', '一', '个', '学校'], 'Change schools', 'Pindah sekolah'),
              say(['学习', '外语'], 'Study a foreign language', 'Belajar bahasa asing'),
              say(['参加', '普通话', '比赛'], 'Enter the Mandarin contest', 'Ikut lomba bahasa Mandarin'),
            ],
            answer: 3,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Order,
          items: [
            say(['寒假', '结束', '了', '，', '丽娜', '回', '到', '了', '北京', '。'], 'Winter break ended and Rina came back to Beijing.', 'Libur musim dingin selesai, Rina kembali ke Beijing.'),
            say(['她', '想', '重新', '做', '一', '个', '学习', '计划', '。'], 'She wanted to make a new study plan.', 'Dia ingin membuat rencana belajar baru.'),
            say(['首先', '，', '她', '要', '每', '天', '写', '日记', '。'], 'First, she will write a diary every day.', 'Pertama, dia akan menulis buku harian setiap hari.'),
            say(['其次', '，', '她', '要', '多', '和', '中国', '朋友', '聊', '天', '。'], 'Second, she will chat more with Chinese friends.', 'Kedua, dia akan lebih sering mengobrol dengan teman Tiongkok.'),
            say(['最后', '，', '她', '对', '自己', '有', '了', '信心', '。'], 'In the end, she became confident in herself.', 'Akhirnya, dia jadi percaya diri.'),
          ],
          hint: { en: 'Put Rina\'s new-term plan in order.', id: 'Urutkan rencana semester baru Rina.' },
        },
        {
          kind: K.Compose,
          word: '养成',
          model: say(['我', '想', '养成', '每', '天', '早上', '跑步', '的', '习惯', '。'], 'I want to get into the habit of running every morning.', 'Aku ingin membiasakan diri berlari setiap pagi.'),
          minChars: 8,
        },
      ],
    },
    {
      id: 'hsk4-u1-review',
      title: { en: 'Review: new term habits', id: 'Ulasan: kebiasaan semester baru' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '继续', options: ['继续', '记得', '机会'] },
        { kind: K.ChooseMeaning, word: '改变', options: ['改变', '欢迎', '相信'] },
        { kind: K.ChooseHanzi, word: '普通话', options: ['普通话', '汉语', '外语'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '再', '也', '没有', '见', '过_guo', '那么', '好', '的', '老师', '。'],
            "I've never met such a good teacher again.",
            'Saya tidak pernah lagi bertemu guru sebaik itu.',
          ),
          distractors: ['不', '吗'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['首先', '，', '每', '天', '写', '日记', '，', '其次', '，', '多', '读书', '。'],
            'First, write a diary every day; second, read a lot.',
            'Pertama, menulis buku harian setiap hari; kedua, banyak membaca.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            [
              '寒假',
              '结束',
              '了',
              '，',
              '丽娜',
              '回',
              '北京',
              '继续',
              '学习',
              '。',
              '新',
              '学期',
              '，',
              '她',
              '将',
              '每',
              '天',
              '写',
              '日记',
              '，',
              '还',
              '要',
              '多',
              '说',
              '普通话',
              '。',
              '她',
              '希望',
              '自己',
              '的',
              '中文',
              '越',
              '来',
              '越',
              '流利',
              '。',
              '丽娜',
              '每',
              '天',
              '要',
              '做',
              '什么',
              '？',
            ],
            'Winter break is over and Rina is back in Beijing to continue her studies. This term she will write a diary every day and speak more Mandarin. She hopes her Chinese will get more and more fluent. What will Rina do every day?',
            'Libur musim dingin selesai, Rina kembali ke Beijing untuk melanjutkan kuliah. Semester ini dia akan menulis buku harian setiap hari dan lebih banyak berbicara bahasa Mandarin. Dia berharap bahasa Mandarinnya makin lancar. Apa yang akan Rina lakukan setiap hari?',
          ),
          options: [
            say(['写', '日记', '。'], 'Write in her diary.', 'Menulis buku harian.'),
            say(['回', '雅加达', '。'], 'Go back to Jakarta.', 'Pulang ke Jakarta.'),
            say(['去', '公司', '上班', '。'], 'Go to work at a company.', 'Bekerja di perusahaan.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['我', '的', '普通话', '说', '得', '不', '好', '，', '怎么办', '？'],
            "My Mandarin isn't good. What should I do?",
            'Bahasa Mandarin saya kurang bagus, bagaimana ini?',
          ),
          options: [
            say(
              ['别', '着急', '，', '先', '积累', '基础', '，', '你', '一定', '能', '说', '得', '很', '流利', '。'],
              "Don't worry. Build up the basics first and you'll definitely become fluent.",
              'Jangan khawatir, bangun dasarnya dulu, kamu pasti bisa lancar.',
            ),
            say(['我', '再', '也', '不', '说', '了', '。'], "I'll never speak again.", 'Saya tidak akan bicara lagi.'),
            say(['你', '的', '例子', '很', '好', '。'], 'Your example is good.', 'Contohmu bagus.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['首先', '其次', '例子', '知识', '计划'] },
        {
          kind: K.Speak,
          sentence: say(
            ['加油', '！', '我们', '继续', '努力', '！'],
            "Come on! Let's keep working hard!",
            'Ayo! Kita terus berusaha!',
          ),
        },
      ],
    },
  ],
};
