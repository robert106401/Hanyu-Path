import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT20 is a class discussion on how Chinese and Indonesian parents
 * bring up children: strict or relaxed, good and bad sides, honesty and
 * respect. It uses 2025 levels 1–3, level-4 words of earlier HSK 4 units
 * (父母、家长 unit 19, 想法 unit 18, 讨论 unit 2) and this unit's level-4 words.
 * Grammar: 〔四级 261〕对于、与, 〔四级 278〕在……方面 and 〔四级 291〕让/叫你X你就X.
 * All text is original.
 */
export const HSK4_UNIT20: Unit = {
  id: 'hsk4-u20',
  level: 4,
  title: { en: 'Views on education', id: 'Pandangan tentang pendidikan' },
  scene: {
    en: 'Strict or relaxed? The class compares how parents in China and Indonesia bring up children',
    id: 'Tegas atau santai? Kelas membandingkan cara orang tua di Tiongkok dan Indonesia mendidik anak',
  },
  emblem: '教育',
  lessons: [
    {
      id: 'hsk4-u20-l1',
      title: { en: 'Strict parents', id: 'Orang tua yang tegas' },
      teaches: ['教育', '严格', '允许', '规定', '耐心', '态度'],
      exercises: [
        {
          kind: K.NewWord,
          word: '教育',
          example: say(
            ['每', '个', '家庭', '教育', '孩子', '的', '方法', '都', '不', '一样', '。'],
            'Every family brings up its children differently.',
            'Setiap keluarga punya cara yang berbeda dalam mendidik anak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '严格',
          example: say(['李明', '的', '父母', '对', '他', '很', '严格', '。'], "Li Ming's parents are very strict with him.", 'Orang tua Li Ming sangat tegas padanya.'),
        },
        { kind: K.ChooseMeaning, word: '严格', options: ['严格', '耐心', '态度'] },
        {
          kind: K.NewWord,
          word: '允许',
          example: say(
            ['他们', '不', '允许', '他', '晚上', '十', '点', '以后', '回', '家', '。'],
            "They don't allow him to come home after ten at night.",
            'Mereka tidak mengizinkan dia pulang setelah jam sepuluh malam.',
          ),
        },
        {
          kind: K.NewWord,
          word: '规定',
          example: say(['学校', '规定', '上课', '不', '能', '用', '手机', '。'], 'The school rule is no phones in class.', 'Sekolah menetapkan tidak boleh memakai HP saat pelajaran.'),
        },
        { kind: K.Listen, word: '规定', options: ['规定', '一定', '决定'] },
        {
          kind: K.NewWord,
          word: '耐心',
          example: say(['王', '老师', '对', '学生', '很', '有', '耐心', '。'], 'Teacher Wang is very patient with students.', 'Guru Wang sangat sabar terhadap murid.'),
        },
        {
          kind: K.NewWord,
          word: '态度',
          example: say(['丽娜', '学习', '的', '态度', '很', '认真', '。'], 'Rina has a serious attitude to study.', 'Sikap belajar Rina sangat serius.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 291〕 让/叫你X你就X: just do as you are told', id: '〔四级 291〕 让/叫你X你就X: lakukan saja sesuai yang disuruh' },
            pattern: '让/叫 + 你 + X，你就 + X',
            rule: {
              en: 'Repeat the same action after 你就 to say "if you are told to do X, just do X". Parents and teachers use it to cut an argument short; it can sound firm or kind, like "just take it, don’t be polite".',
              id: 'Ulangi tindakan yang sama setelah 你就 untuk mengatakan "kalau disuruh X, lakukan saja X". Orang tua dan guru memakainya untuk mengakhiri perdebatan; bisa terdengar tegas atau ramah, seperti "ambil saja, jangan sungkan".',
            },
            examples: [
              say(
                ['老师', '让', '你', '多', '练', '，', '你', '就', '多', '练', '。'],
                'If the teacher tells you to practise more, just practise more.',
                'Kalau guru menyuruhmu lebih banyak berlatih, ya berlatihlah.',
              ),
              say(
                ['妈妈', '叫', '你', '早', '点', '睡', '，', '你', '就', '早', '点', '睡', '。'],
                'If Mum tells you to go to bed early, just go to bed early.',
                'Kalau Ibu menyuruhmu tidur lebih awal, ya tidurlah lebih awal.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['李明', '的', '父母', '对', '他', '很', '严格', '。'], "Li Ming's parents are very strict with him.", 'Orang tua Li Ming sangat tegas padanya.'),
          distractors: ['允许', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '父母', '对', '你', '严格', '吗', '？'], 'Are your parents strict with you?', 'Apakah orang tuamu tegas padamu?'),
          options: [
            say(['王', '老师', '很', '有', '耐心', '。'], 'Teacher Wang is very patient.', 'Guru Wang sangat sabar.'),
            say(
              ['很', '严格', '，', '他们', '不', '允许', '我', '每', '天', '玩', '游戏', '。'],
              "Very strict. They don't allow me to play games every day.",
              'Sangat tegas, mereka tidak mengizinkan saya main game setiap hari.',
            ),
            say(['学校', '在', '北京', '。'], 'The school is in Beijing.', 'Sekolahnya di Beijing.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '允许', options: ['yǔnxǔ', 'yúnxǔ', 'yǔnxū'] },
        {
          kind: K.Speak,
          sentence: say(['王', '老师', '对', '学生', '很', '有', '耐心', '。'], 'Teacher Wang is very patient with students.', 'Guru Wang sangat sabar terhadap murid.'),
        },
        { kind: K.Write, word: '教育', char: '育' },
        { kind: K.Match, words: ['教育', '严格', '允许', '规定', '态度'] },
      ],
    },
    {
      id: 'hsk4-u20-l2',
      title: { en: 'Strengths and weaknesses', id: 'Kelebihan dan kekurangan' },
      teaches: ['好处', '坏处', '优点', '缺点', '性格', '方面'],
      exercises: [
        {
          kind: K.NewWord,
          word: '好处',
          example: say(['多', '看', '中文', '书', '有', '很', '多', '好处', '。'], 'Reading lots of Chinese books has many benefits.', 'Banyak membaca buku bahasa Mandarin ada banyak manfaatnya.'),
        },
        {
          kind: K.NewWord,
          word: '坏处',
          example: say(['每', '天', '玩', '手机', '太', '久', '有', '坏处', '。'], 'Being on your phone too long every day is bad for you.', 'Main HP terlalu lama setiap hari ada dampak buruknya.'),
        },
        { kind: K.ChooseMeaning, word: '坏处', options: ['坏处', '好处', '缺点'] },
        {
          kind: K.NewWord,
          word: '优点',
          example: say(['丽娜', '的', '优点', '是', '热情', '。'], "Rina's strong point is her warmth.", 'Kelebihan Rina adalah keramahannya.'),
        },
        {
          kind: K.NewWord,
          word: '缺点',
          example: say(
            ['李明', '的', '缺点', '是', '有时', '太', '着急', '。'],
            "Li Ming's weak point is that he is sometimes too impatient.",
            'Kekurangan Li Ming adalah kadang terlalu terburu-buru.',
          ),
        },
        { kind: K.ChooseMeaning, word: '优点', options: ['优点', '缺点', '性格'] },
        {
          kind: K.NewWord,
          word: '性格',
          example: say(['他们', '俩', '的', '性格', '很', '不', '一样', '。'], 'The two of them have very different personalities.', 'Kepribadian mereka berdua sangat berbeda.'),
        },
        {
          kind: K.NewWord,
          word: '方面',
          example: say(['在', '学习', '方面', '，', '丽娜', '很', '努力', '。'], 'When it comes to studying, Rina works very hard.', 'Dalam hal belajar, Rina sangat rajin.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 278〕 在……方面: in terms of …', id: '〔四级 278〕 在……方面: dalam hal …' },
            pattern: '在 + topic + 方面，……',
            rule: {
              en: 'Put a topic between 在 and 方面 at the start of a sentence to say which side of something you are talking about: 在生活方面 "as for daily life".',
              id: 'Letakkan topik di antara 在 dan 方面 di awal kalimat untuk menyebut sisi mana yang dibicarakan: 在生活方面 "dalam hal kehidupan sehari-hari".',
            },
            examples: [
              say(
                ['在', '生活', '方面', '，', '她', '还', '不', '太', '习惯', '北京', '的', '冬天', '。'],
                "As for daily life, she still isn't used to Beijing winters.",
                'Dalam hal kehidupan, dia masih belum terbiasa dengan musim dingin Beijing.',
              ),
              say(
                ['在', '教育', '孩子', '方面', '，', '王', '老师', '很', '有', '办法', '。'],
                'When it comes to bringing up children, Teacher Wang knows what to do.',
                'Dalam hal mendidik anak, Guru Wang punya banyak cara.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['在', '学习', '方面', '，', '她', '很', '努力', '。'], 'When it comes to studying, she works hard.', 'Dalam hal belajar, dia sangat rajin.'),
          distractors: ['吗', '好处'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '觉得', '你', '有', '什么', '优点', '？'], 'What do you think your strong points are?', 'Menurutmu apa kelebihanmu?'),
          options: [
            say(['我', '很', '有', '耐心', '，', '也', '很', '热情', '。'], "I'm patient, and I'm friendly too.", 'Saya sabar dan juga ramah.'),
            say(['玩', '手机', '有', '坏处', '。'], 'Phones are bad for you.', 'Main HP ada dampak buruknya.'),
            say(['他', '的', '性格', '不', '好', '。'], 'He has a bad personality.', 'Kepribadiannya tidak baik.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '性格', options: ['xìnggé', 'xīnggé', 'xìnggě'] },
        {
          kind: K.Speak,
          sentence: say(['多', '看', '中文', '书', '有', '很', '多', '好处', '。'], 'Reading lots of Chinese books has many benefits.', 'Banyak membaca buku bahasa Mandarin ada banyak manfaatnya.'),
        },
        { kind: K.Write, word: '优点', char: '优' },
        { kind: K.Match, words: ['好处', '坏处', '优点', '缺点', '方面'] },
      ],
    },
    {
      id: 'hsk4-u20-l3',
      title: { en: 'Honest and polite', id: 'Jujur dan sopan' },
      teaches: ['诚实', '勇敢', '礼貌', '尊重', '责任', '理解'],
      exercises: [
        {
          kind: K.NewWord,
          word: '诚实',
          example: say(['父母', '教育', '孩子', '要', '诚实', '。'], 'Parents teach their children to be honest.', 'Orang tua mengajari anak agar jujur.'),
        },
        {
          kind: K.NewWord,
          word: '勇敢',
          example: say(['她', '很', '勇敢', '，', '一', '个', '人', '去', '国', '外', '留学', '。'], 'She is brave: she went abroad to study on her own.', 'Dia berani, pergi kuliah ke luar negeri sendirian.'),
        },
        { kind: K.ChooseMeaning, word: '勇敢', options: ['勇敢', '诚实', '礼貌'] },
        {
          kind: K.NewWord,
          word: '礼貌',
          example: say(['见', '到', '老师', '要', '有', '礼貌', '。'], 'Be polite when you meet a teacher.', 'Bersikaplah sopan saat bertemu guru.'),
        },
        {
          kind: K.NewWord,
          word: '尊重',
          example: say(['我们', '应该', '尊重', '别人', '的', '想法', '。'], "We should respect other people's ideas.", 'Kita seharusnya menghormati pendapat orang lain.'),
        },
        { kind: K.Listen, word: '尊重', options: ['尊重', '准备', '中文'] },
        {
          kind: K.NewWord,
          word: '责任',
          example: say(['照顾', '弟弟', '是', '姐姐', '的', '责任', '。'], 'Looking after her little brother is the big sister’s job.', 'Merawat adik adalah tanggung jawab kakak.'),
        },
        {
          kind: K.NewWord,
          word: '理解',
          example: say(['我', '理解', '你', '的', '想法', '。'], 'I understand how you feel about it.', 'Saya memahami pendapatmu.'),
        },
        {
          kind: K.Build,
          sentence: say(['我们', '应该', '尊重', '别人', '。'], 'We should respect other people.', 'Kita seharusnya menghormati orang lain.'),
          distractors: ['责任', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '觉得', '孩子', '最', '应该', '学', '什么', '？'], 'What do you think children most need to learn?', 'Menurutmu anak paling perlu belajar apa?'),
          options: [
            say(['他', '一', '个', '人', '去', '了', '。'], 'He went on his own.', 'Dia pergi sendirian.'),
            say(['我', '理解', '你', '。'], 'I understand you.', 'Saya memahamimu.'),
            say(
              ['我', '觉得', '最', '应该', '学', '诚实', '和', '尊重', '别人', '。'],
              'I think the most important things are honesty and respecting others.',
              'Menurut saya yang paling perlu dipelajari adalah kejujuran dan menghormati orang lain.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '礼貌', options: ['lǐmào', 'límào', 'lǐmāo'] },
        {
          kind: K.Speak,
          sentence: say(['我们', '应该', '尊重', '别人', '的', '想法', '。'], "We should respect other people's ideas.", 'Kita seharusnya menghormati pendapat orang lain.'),
        },
        { kind: K.Write, word: '责任', char: '责' },
        { kind: K.Match, words: ['诚实', '勇敢', '礼貌', '尊重', '理解'] },
      ],
    },
    {
      id: 'hsk4-u20-l4',
      title: { en: 'Sharing different views', id: 'Bertukar pandangan berbeda' },
      teaches: ['看法', '意见', '交流', '反对', '相反'],
      exercises: [
        {
          kind: K.NewWord,
          word: '看法',
          example: say(['你', '对', '这', '个', '问题', '有', '什么', '看法', '？'], 'What is your view on this question?', 'Apa pandanganmu tentang masalah ini?'),
        },
        {
          kind: K.NewWord,
          word: '意见',
          example: say(['老师', '问', '大家', '的', '意见', '。'], 'The teacher asks for everyone’s suggestions.', 'Guru menanyakan saran semua orang.'),
        },
        { kind: K.ChooseMeaning, word: '看法', options: ['看法', '交流', '反对'] },
        {
          kind: K.NewWord,
          word: '交流',
          example: say(['同学', '们', '用', '中文', '交流', '。'], 'The classmates talk with each other in Chinese.', 'Teman-teman sekelas berkomunikasi dengan bahasa Mandarin.'),
        },
        {
          kind: K.NewWord,
          word: '反对',
          example: say(['李明', '的', '爸爸', '反对', '他', '玩', '游戏', '。'], "Li Ming's dad is against him playing games.", 'Ayah Li Ming tidak setuju dia main game.'),
        },
        { kind: K.Listen, word: '反对', options: ['反对', '饭店', '方便'] },
        {
          kind: K.NewWord,
          word: '相反',
          example: say(
            ['丽娜', '觉得', '应该', '严格', '，', '李明', '的', '看法', '和', '她', '相反', '。'],
            "Rina thinks parents should be strict; Li Ming's view is the opposite of hers.",
            'Rina merasa harus tegas; pandangan Li Ming berlawanan dengannya.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(['同学', '们', '用', '中文', '交流', '。'], 'The classmates talk with each other in Chinese.', 'Teman-teman sekelas berkomunikasi dengan bahasa Mandarin.'),
          distractors: ['吗', '反对'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['孩子', '每', '天', '玩', '游戏', '，', '你', '反对', '吗', '？'], 'Are you against children playing games every day?', 'Kamu tidak setuju anak-anak main game setiap hari?'),
          options: [
            say(['他', '的', '意见', '很', '好', '。'], 'His suggestion is good.', 'Sarannya bagus.'),
            say(['我', '反对', '，', '每', '天', '玩', '有', '坏处', '。'], "I'm against it. Playing every day is bad for them.", 'Saya tidak setuju, main setiap hari ada dampak buruknya.'),
            say(['我们', '用', '中文', '交流', '。'], 'We talk in Chinese.', 'Kami berkomunikasi dengan bahasa Mandarin.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '交流', options: ['jiāoliú', 'jiàoliú', 'jiāoliǔ'] },
        {
          kind: K.Speak,
          sentence: say(['你', '对', '这', '个', '问题', '有', '什么', '看法', '？'], 'What is your view on this question?', 'Apa pandanganmu tentang masalah ini?'),
        },
        { kind: K.Write, word: '交流', char: '交' },
        { kind: K.Match, words: ['看法', '意见', '交流', '反对', '相反'] },
      ],
    },
    {
      id: 'hsk4-u20-l5',
      title: { en: 'Same or different?', id: 'Sama atau berbeda?' },
      teaches: ['对于', '与', '同样', '相同', '脾气'],
      exercises: [
        {
          kind: K.NewWord,
          word: '对于',
          example: say(['对于', '这', '个', '问题', '，', '大家', '的', '看法', '不同', '。'], 'People have different views on this question.', 'Mengenai masalah ini, pandangan semua orang berbeda.'),
        },
        {
          kind: K.NewWord,
          word: '与',
          example: say(['我', '想', '与', '你', '交流', '一下', '。'], "I'd like to talk it over with you.", 'Saya ingin berdiskusi sebentar dengan Anda.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 261〕 对于 / 与: regarding, with', id: '〔四级 261〕 对于 / 与: mengenai, dengan' },
            pattern: '对于 + topic，……  /  A + 与 + B + verb',
            rule: {
              en: '对于 introduces the topic you are giving a view on: 对于这个问题 "regarding this question". 与 means "with" and is the formal, written partner of 跟 and 和: 与你交流 "talk with you".',
              id: '对于 memperkenalkan topik yang dibahas: 对于这个问题 "mengenai masalah ini". 与 berarti "dengan" dan merupakan versi formal dari 跟 dan 和: 与你交流 "berdiskusi dengan Anda".',
            },
            examples: [
              say(
                ['对于', '学习', '好', '的', '学生', '，', '学校', '会', '给', '奖', '。'],
                'The school gives awards to students who do well.',
                'Sekolah memberi penghargaan kepada murid yang berprestasi.',
              ),
              say(
                ['老师', '与', '家长', '一起', '讨论', '这', '个', '问题', '。'],
                'The teacher and the parents discuss the problem together.',
                'Guru berdiskusi bersama orang tua murid tentang masalah ini.',
              ),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '对于', options: ['对于', '相同', '同样'] },
        {
          kind: K.NewWord,
          word: '同样',
          example: say(
            ['中国', '家长', '很', '关心', '孩子', '的', '学习', '，', '印度尼西亚', '家长', '同样', '关心', '。'],
            "Chinese parents care a lot about their children's studies, and Indonesian parents care just as much.",
            'Orang tua di Tiongkok sangat peduli pada pelajaran anak, orang tua di Indonesia juga sama pedulinya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '相同',
          example: say(['我们', '俩', '的', '看法', '相同', '。'], 'The two of us see it the same way.', 'Pandangan kami berdua sama.'),
        },
        { kind: K.Listen, word: '相同', options: ['相同', '相信', '香蕉'] },
        {
          kind: K.NewWord,
          word: '脾气',
          example: say(['他', '脾气', '很', '好', '，', '很', '少', '生气', '。'], 'He is good-tempered and rarely gets angry.', 'Wataknya baik, jarang marah.'),
        },
        {
          kind: K.Build,
          sentence: say(['我们', '俩', '的', '看法', '相同', '。'], 'The two of us see it the same way.', 'Pandangan kami berdua sama.'),
          distractors: ['吗', '与'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['对于', '孩子', '玩', '手机', '，', '你', '有', '什么', '看法', '？'],
            'What do you think about children using phones?',
            'Apa pendapatmu tentang anak-anak main HP?',
          ),
          options: [
            say(['我', '的', '脾气', '很', '好', '。'], "I'm good-tempered.", 'Watak saya baik.'),
            say(['我', '想', '与', '你', '交流', '。'], "I'd like to talk with you.", 'Saya ingin berbicara dengan Anda.'),
            say(
              ['可以', '玩', '，', '可是', '不', '能', '玩', '太', '久', '。'],
              "They can use them, but not for too long.",
              'Boleh, tapi tidak boleh terlalu lama.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '脾气', options: ['píqi', 'pīqi', 'píqì'] },
        {
          kind: K.Speak,
          sentence: say(['对于', '这', '个', '问题', '，', '大家', '的', '看法', '不同', '。'], 'People have different views on this question.', 'Mengenai masalah ini, pandangan semua orang berbeda.'),
        },
        { kind: K.Write, word: '同样', char: '同' },
        { kind: K.Match, words: ['对于', '与', '同样', '相同', '脾气'] },
      ],
    },
    {
      id: 'hsk4-u20-review',
      title: { en: 'Review: a class debate', id: 'Ulasan: debat di kelas' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '教育', options: ['教育', '态度', '性格'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '今天', '上课', '的', '时候', '，', '同学', '们', '讨论', '了', '教育', '孩子', '的', '问题', '。',
              '丽娜', '觉得', '父母', '应该', '严格', '一点儿', '。',
              '李明', '的', '看法', '和', '她', '相反', '，', '他', '觉得', '父母', '应该', '多', '理解', '孩子', '。',
              '老师', '说', '，', '两', '个', '看法', '都', '有', '好处', '。',
              '李明', '的', '看法', '是', '什么', '？',
            ],
            "In class today the students discussed how to bring up children. Rina thinks parents should be a bit strict. Li Ming's view is the opposite: he thinks parents should try harder to understand their children. The teacher said both views have benefits. What is Li Ming's view?",
            'Hari ini di kelas, para murid berdiskusi tentang cara mendidik anak. Rina merasa orang tua harus agak tegas. Pandangan Li Ming sebaliknya: dia merasa orang tua harus lebih memahami anak. Guru bilang kedua pandangan itu ada manfaatnya. Apa pandangan Li Ming?',
          ),
          options: [
            say(['父母', '应该', '严格', '一点儿', '。'], 'Parents should be a bit strict.', 'Orang tua harus agak tegas.'),
            say(['父母', '应该', '多', '理解', '孩子', '。'], 'Parents should try harder to understand their children.', 'Orang tua harus lebih memahami anak.'),
            say(['孩子', '不', '能', '玩', '手机', '。'], "Children can't use phones.", 'Anak-anak tidak boleh main HP.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我', '不', '想', '练', '了', '，', '太', '累', '了', '！'], "I don't want to practise any more. I'm too tired!", 'Saya tidak mau latihan lagi, capek sekali!'),
          options: [
            say(['我', '反对', '。'], "I'm against it.", 'Saya tidak setuju.'),
            say(['老师', '很', '有', '礼貌', '。'], 'The teacher is very polite.', 'Gurunya sangat sopan.'),
            say(
              ['老师', '让', '你', '多', '练', '，', '你', '就', '多', '练', '吧', '。'],
              'The teacher told you to practise more, so just practise more.',
              'Guru menyuruhmu lebih banyak berlatih, ya berlatihlah.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['在', '生活', '方面', '，', '他', '很', '有', '责任', '。'], 'In daily life he is very responsible.', 'Dalam hal kehidupan sehari-hari, dia sangat bertanggung jawab.'),
          distractors: ['吗', '对于'],
        },
        { kind: K.Listen, word: '诚实', options: ['诚实', '城市', '成绩'] },
        { kind: K.Tone, word: '耐心', options: ['nàixīn', 'nàixìn', 'náixīn'] },
        {
          kind: K.Speak,
          sentence: say(['父母', '教育', '孩子', '要', '诚实', '，', '要', '有', '礼貌', '。'], 'Parents teach children to be honest and polite.', 'Orang tua mengajari anak agar jujur dan sopan.'),
        },
        { kind: K.Write, word: '态度', char: '态' },
        { kind: K.Match, words: ['责任', '缺点', '意见', '尊重', '严格'] },
      ],
    },
  ],
};
