import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT12 teaches classroom Chinese: studying a language, ordinal
 * numbers for lessons, reading and writing characters, listening and
 * speaking, and asking questions. Story: a lesson in Teacher Wang's Chinese
 * class with Rina and Li Ming. Only 2025 HSK 1 words and grammar points
 * (〔一级 1、68〕第 + number, 〔一级 20〕不要 + verb, 〔一级 22〕对 + person + 说). All text is original.
 */
export const HSK1_UNIT12: Unit = {
  id: 'hsk1-u12',
  level: 1,
  title: { en: 'In class', id: 'Di kelas' },
  scene: {
    en: 'Talk about your Chinese class: lessons, reading and writing characters, listening, speaking and asking questions',
    id: 'Membicarakan kelas bahasa Mandarin: pelajaran, membaca dan menulis aksara, mendengar, berbicara, dan bertanya',
  },
  goal: {
    en: 'I can talk about my Chinese class and ask questions in class.',
    id: 'Saya bisa bercerita tentang kelas bahasa Mandarin saya dan bertanya di kelas.',
  },
  emblem: '汉字',
  lessons: [
    {
      id: 'hsk1-u12-l1',
      title: { en: 'Learning Chinese', id: 'Belajar bahasa Mandarin' },
      teaches: ['汉语', '学', '中文', '学习', '同学'],
      exercises: [
        { kind: K.NewWord, word: '汉语' },
        {
          kind: K.NewWord,
          word: '学',
          example: say(['我', '学', '汉语', '。'], 'I learn Chinese.', 'Saya belajar bahasa Mandarin.'),
        },
        {
          kind: K.NewWord,
          word: '中文',
          example: say(['她', '是', '中文', '老师', '。'], 'She is a Chinese teacher.', 'Dia guru bahasa Mandarin.'),
        },
        { kind: K.Listen, word: '学', options: ['学', '去', '叫'] },
        {
          kind: K.NewWord,
          word: '学习',
          example: say(['丽娜', '在', '学校', '学习', '。'], 'Rina studies at school.', 'Rina belajar di sekolah.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '在', '学校', '学习', '汉语', '。'],
            'I study Chinese at school.',
            'Saya belajar bahasa Mandarin di sekolah.',
          ),
          distractors: ['去', '吃'],
        },
        {
          kind: K.NewWord,
          word: '同学',
          example: say(['李明', '是', '丽娜', '的', '同学', '。'], "Li Ming is Rina's classmate.", 'Li Ming teman sekelas Rina.'),
        },
        { kind: K.ChooseMeaning, word: '同学', options: ['同学', '学生', '朋友'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '学', '什么', '？'], 'What are you learning?', 'Kamu belajar apa?'),
          options: [
            say(['我', '学', '中文', '。'], "I'm learning Chinese.", 'Saya belajar bahasa Mandarin.'),
            say(['我', '是', '同学', '。'], 'I am a classmate.', 'Saya teman sekelas.'),
            say(['我', '在', '学校', '。'], "I'm at school.", 'Saya di sekolah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '和', '李明', '是', '同学', '。'],
            'Rina and Li Ming are classmates.',
            'Rina dan Li Ming teman sekelas.',
          ),
          distractors: ['的', '有'],
        },
        { kind: K.Tone, word: '学', options: ['xuē', 'xué', 'xuě'] },
        {
          kind: K.Speak,
          sentence: say(['我', '喜欢', '学习', '中文', '。'], 'I like studying Chinese.', 'Saya suka belajar bahasa Mandarin.'),
        },
        { kind: K.Write, word: '中文', char: '文' },
        { kind: K.Match, words: ['学', '学习', '汉语', '同学', '学生'] },
      ],
    },
    {
      id: 'hsk1-u12-l2',
      title: { en: 'Lesson 1', id: 'Pelajaran 1' },
      teaches: ['课', '第', '字', '写', '下课'],
      exercises: [
        {
          kind: K.NewWord,
          word: '课',
          example: say(
            ['今天', '有', '中文', '课', '。'],
            'There is a Chinese class today.',
            'Hari ini ada pelajaran bahasa Mandarin.',
          ),
        },
        { kind: K.NewWord, word: '第', example: say(['第', '一', '课'], 'Lesson 1', 'Pelajaran 1') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 1、68〕Ordinal numbers: 第 + number', id: '〔一级 1、68〕Bilangan urutan: 第 + angka' },
            pattern: '第 + number + 课 / 个 …',
            rule: {
              en: 'Put 第 in front of a number to count in order: 第一 is first, 第二 is second. 三课 means three lessons, but 第三课 means Lesson 3. Ask "which one?" with 第几.',
              id: 'Letakkan 第 di depan angka untuk menyatakan urutan: 第一 artinya pertama, 第二 kedua. 三课 berarti tiga pelajaran, tetapi 第三课 berarti Pelajaran 3. Tanyakan "yang ke berapa?" dengan 第几.',
            },
            examples: [
              say(['今天', '学', '第', '三', '课', '。'], 'Today we study Lesson 3.', 'Hari ini kita belajar Pelajaran 3.'),
              say(
                ['第', '一', '个', '学生', '是', '李明', '。'],
                'The first student is Li Ming.',
                'Murid pertama adalah Li Ming.',
              ),
              say(
                ['今天', '学', '第', '几', '课', '？'],
                'Which lesson are we studying today?',
                'Hari ini belajar pelajaran ke berapa?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['今天', '学', '第', '五', '课', '。'], 'Today we study Lesson 5.', 'Hari ini kita belajar Pelajaran 5.'),
          distractors: ['个', '岁'],
        },
        { kind: K.NewWord, word: '字', example: say(['这', '个', '字'], 'this character', 'huruf ini') },
        { kind: K.Listen, word: '字', options: ['字', '四', '十'] },
        {
          kind: K.NewWord,
          word: '写',
          example: say(['李明', '写', '字', '。'], 'Li Ming writes characters.', 'Li Ming menulis huruf.'),
        },
        { kind: K.ChooseMeaning, word: '写', options: ['写', '学', '去'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['今天', '学', '第', '几', '课', '？'],
            'Which lesson are we studying today?',
            'Hari ini belajar pelajaran ke berapa?',
          ),
          options: [
            say(['今天', '星期', '二', '。'], 'Today is Tuesday.', 'Hari ini hari Selasa.'),
            say(['今天', '学', '第', '二', '课', '。'], 'Today we study Lesson 2.', 'Hari ini belajar Pelajaran 2.'),
            say(['我', '写', '字', '。'], "I'm writing characters.", 'Saya menulis huruf.'),
          ],
          answer: 1,
        },
        {
          kind: K.NewWord,
          word: '下课',
          example: say(['十', '二', '点', '下课', '。'], "Class ends at twelve o'clock.", 'Pelajaran selesai pukul dua belas.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '写', '第', '一', '个', '字', '。'],
            "I'll write the first character.",
            'Saya menulis huruf pertama.',
          ),
          distractors: ['课', '岁'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['几', '点', '下课', '？'], 'What time does class end?', 'Pelajaran selesai pukul berapa?'),
          options: [
            say(['第', '十', '一', '课', '。'], 'Lesson 11.', 'Pelajaran 11.'),
            say(['十', '一', '个', '。'], 'Eleven of them.', 'Sebelas buah.'),
            say(
              ['十', '一', '点', '半', '下课', '。'],
              'Class ends at half past eleven.',
              'Pelajaran selesai pukul setengah dua belas.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '写', options: ['xiē', 'xié', 'xiě'] },
        {
          kind: K.Speak,
          sentence: say(['今天', '学', '第', '二', '课', '。'], 'Today we study Lesson 2.', 'Hari ini kita belajar Pelajaran 2.'),
        },
        { kind: K.Write, word: '写', char: '写' },
        { kind: K.Match, words: ['课', '第', '字', '写', '下课'] },
      ],
    },
    {
      id: 'hsk1-u12-l3',
      title: { en: 'Read, listen & speak', id: 'Membaca, mendengar & berbicara' },
      teaches: ['汉字', '读', '说', '听', '说话', '不要'],
      exercises: [
        {
          kind: K.NewWord,
          word: '汉字',
          example: say(['丽娜', '喜欢', '汉字', '。'], 'Rina likes Chinese characters.', 'Rina suka aksara Han.'),
        },
        {
          kind: K.NewWord,
          word: '读',
          example: say(['丽娜', '读', '汉字', '。'], 'Rina reads the characters aloud.', 'Rina membaca aksara Han.'),
        },
        { kind: K.Listen, word: '汉字', options: ['汉字', '汉语', '现在'] },
        {
          kind: K.Build,
          sentence: say(['这', '个', '字', '读', '什么', '？'], 'How do you read this character?', 'Huruf ini dibaca apa?'),
          distractors: ['是', '哪儿'],
        },
        {
          kind: K.NewWord,
          word: '说',
          example: say(['李明', '说', '汉语', '。'], 'Li Ming speaks Chinese.', 'Li Ming berbicara bahasa Mandarin.'),
        },
        {
          kind: K.NewWord,
          word: '听',
          example: say(['丽娜', '听', '老师', '说', '。'], 'Rina listens to the teacher.', 'Rina mendengarkan guru.'),
        },
        {
          kind: K.NewWord,
          word: '说话',
          example: say(
            ['老师', '说话', '，', '丽娜', '听', '。'],
            'The teacher talks and Rina listens.',
            'Guru berbicara, Rina mendengarkan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不要',
          example: say(['上课', '不要', '说话', '。'], "Don't talk in class.", 'Jangan mengobrol saat pelajaran.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 20〕Telling someone not to: 不要 + verb', id: '〔一级 20〕Melarang: 不要 + kata kerja' },
            pattern: '（who +）不要 + verb',
            rule: {
              en: '不要 before a verb tells someone not to do it: "don\'t …". It is how teachers give classroom rules. Compare 不说话 (doesn\'t talk), which only describes.',
              id: '不要 sebelum kata kerja berarti melarang: "jangan …". Guru sering memakainya untuk aturan kelas. Bandingkan 不说话 (tidak berbicara), yang hanya menjelaskan.',
            },
            examples: [
              say(['上课', '不要', '说话', '。'], "Don't talk in class.", 'Jangan mengobrol saat pelajaran.'),
              say(['不要', '写', '这', '个', '字', '。'], "Don't write this character.", 'Jangan tulis huruf ini.'),
              say(['你', '不要', '去', '。'], "Don't go.", 'Kamu jangan pergi.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['上课', '不要', '说话', '。'], "Don't talk in class.", 'Jangan mengobrol saat pelajaran.'),
          distractors: ['没有', '是'],
        },
        { kind: K.ChooseMeaning, word: '读', options: ['读', '写', '学'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '写', '什么', '？'], 'What are you writing?', 'Kamu menulis apa?'),
          options: [
            say(['我', '听', '老师', '说', '。'], "I'm listening to the teacher.", 'Saya mendengarkan guru.'),
            say(['我', '学', '第', '三', '课', '。'], "I'm studying Lesson 3.", 'Saya belajar Pelajaran 3.'),
            say(['我', '写', '汉字', '。'], "I'm writing Chinese characters.", 'Saya menulis aksara Han.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '喜欢', '听', '老师', '说', '汉语', '。'],
            'I like listening to the teacher speak Chinese.',
            'Saya suka mendengarkan guru berbicara bahasa Mandarin.',
          ),
          distractors: ['说话', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '说', '汉语', '吗', '？'], 'Do you speak Chinese?', 'Apakah kamu berbicara bahasa Mandarin?'),
          options: [
            say(
              ['说', '，', '我', '在', '学校', '学习', '汉语', '。'],
              'Yes, I study Chinese at school.',
              'Ya, saya belajar bahasa Mandarin di sekolah.',
            ),
            say(['我', '喜欢', '茶', '。'], 'I like tea.', 'Saya suka teh.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '说', options: ['shuō', 'shuó', 'shuǒ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '喜欢', '写', '汉字', '。'],
            'I like writing Chinese characters.',
            'Saya suka menulis aksara Han.',
          ),
        },
        { kind: K.Write, word: '听', char: '听' },
        { kind: K.Match, words: ['读', '汉字', '说', '说话', '不要'] },
      ],
    },
    {
      id: 'hsk1-u12-l4',
      title: { en: 'Questions', id: 'Pertanyaan' },
      teaches: ['大家', '问', '问题', '对', '知道'],
      exercises: [
        { kind: K.NewWord, word: '大家', example: say(['大家', '好', '！'], 'Hello, everyone!', 'Halo, semuanya!') },
        {
          kind: K.NewWord,
          word: '问',
          example: say(['丽娜', '问', '老师', '。'], 'Rina asks the teacher.', 'Rina bertanya kepada guru.'),
        },
        {
          kind: K.NewWord,
          word: '问题',
          example: say(['丽娜', '有', '一', '个', '问题', '。'], 'Rina has a question.', 'Rina punya satu pertanyaan.'),
        },
        { kind: K.Listen, word: '问题', options: ['问题', '汉字', '星期'] },
        {
          kind: K.NewWord,
          word: '对',
          example: say(
            ['丽娜', '对', '老师', '说', '谢谢', '。'],
            'Rina says thank you to the teacher.',
            'Rina berkata terima kasih kepada guru.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔一级 22〕Who you talk to: 对 + person + 说',
              id: '〔一级 22〕Berbicara kepada siapa: 对 + orang + 说',
            },
            pattern: 'who + 对 + person + 说 + what',
            rule: {
              en: 'Put 对 and the person before 说 to show who you are speaking to. The words you say come after 说. On its own, 对 also means "right, correct".',
              id: 'Letakkan 对 dan orangnya sebelum 说 untuk menunjukkan kepada siapa kamu berbicara. Kata-kata yang diucapkan diletakkan setelah 说. Kalau berdiri sendiri, 对 juga berarti "benar".',
            },
            examples: [
              say(
                ['丽娜', '对', '老师', '说', '谢谢', '。'],
                'Rina says thank you to the teacher.',
                'Rina berkata terima kasih kepada guru.',
              ),
              say(
                ['老师', '对', '大家', '说', '汉语', '。'],
                'The teacher speaks Chinese to everyone.',
                'Guru berbicara bahasa Mandarin kepada semua orang.',
              ),
              say(
                ['我', '想', '对', '他', '说', '对不起', '。'],
                'I want to say sorry to him.',
                'Saya ingin minta maaf kepadanya.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '对', '老师', '说', '谢谢', '。'],
            'Rina says thank you to the teacher.',
            'Rina berkata terima kasih kepada guru.',
          ),
          distractors: ['和', '是'],
        },
        {
          kind: K.NewWord,
          word: '知道',
          example: say(['李明', '知道', '这', '个', '字', '。'], 'Li Ming knows this character.', 'Li Ming tahu huruf ini.'),
        },
        { kind: K.ChooseMeaning, word: '知道', options: ['知道', '认识', '喜欢'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '知道', '这', '个', '字', '吗', '？'], 'Do you know this character?', 'Apakah kamu tahu huruf ini?'),
          options: [
            say(['我', '有', '一', '个', '问题', '。'], 'I have a question.', 'Saya punya satu pertanyaan.'),
            say(['我', '知道', '。'], 'I know it.', 'Saya tahu.'),
            say(['我', '不', '认识', '他', '。'], "I don't know him.", 'Saya tidak kenal dia.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '是', '学生', '，', '对', '吗', '？'], "You're a student, right?", 'Kamu pelajar, kan?'),
          options: [
            say(['对', '，', '我', '是', '学生', '。'], "Right, I'm a student.", 'Benar, saya pelajar.'),
            say(['我', '知道', '。'], 'I know.', 'Saya tahu.'),
            say(['大家', '好', '！'], 'Hello, everyone!', 'Halo, semuanya!'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '，', '我', '有', '一', '个', '问题', '。'],
            'Teacher, I have a question.',
            'Guru, saya punya satu pertanyaan.',
          ),
          distractors: ['知道', '岁'],
        },
        { kind: K.Tone, word: '问', options: ['wēn', 'wén', 'wèn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['老师', '，', '我', '想', '问', '一', '个', '问题', '。'],
            "Teacher, I'd like to ask a question.",
            'Guru, saya ingin bertanya satu hal.',
          ),
        },
        { kind: K.Write, word: '问', char: '问' },
        { kind: K.Match, words: ['大家', '问', '问题', '对', '知道'] },
      ],
    },
    {
      id: 'hsk1-u12-review',
      title: { en: 'Class review', id: 'Ulasan kelas' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '说话', options: ['说话', '说', '下课'] },
        {
          kind: K.Build,
          sentence: say(
            ['大家', '都', '是', '丽娜', '的', '同学', '。'],
            "Everyone is Rina's classmate.",
            'Semua orang teman sekelas Rina.',
          ),
          distractors: ['个', '有'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['今天', '有', '中文', '课', '吗', '？'],
            'Is there a Chinese class today?',
            'Apakah hari ini ada pelajaran bahasa Mandarin?',
          ),
          options: [
            say(['我', '是', '中国', '人', '。'], 'I am Chinese.', 'Saya orang Tiongkok.'),
            say(['有', '，', '下午', '有', '。'], 'Yes, in the afternoon.', 'Ada, sore nanti.'),
            say(['我', '写', '汉字', '。'], "I'm writing characters.", 'Saya menulis aksara Han.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseHanzi, word: '写', options: ['写', '学', '听'] },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '对', '丽娜', '说', '汉语', '。'],
            'Li Ming speaks Chinese to Rina.',
            'Li Ming berbicara bahasa Mandarin kepada Rina.',
          ),
          distractors: ['和', '的'],
        },
        { kind: K.Tone, word: '读', options: ['dū', 'dú', 'dǔ'] },
        { kind: K.ChooseMeaning, word: '问题', options: ['问题', '汉字', '同学'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '有', '问题', '吗', '？'], 'Do you have any questions?', 'Apakah kamu punya pertanyaan?'),
          options: [
            say(['没有', '，', '谢谢', '老师', '。'], 'No, thank you, teacher.', 'Tidak ada, terima kasih, Guru.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['十', '二', '点', '下课', '。'], 'Class ends at twelve.', 'Pelajaran selesai pukul dua belas.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '，', '这', '个', '字', '读', '什么', '？'],
            'Teacher, how do you read this character?',
            'Guru, huruf ini dibaca apa?',
          ),
          distractors: ['哪儿', '几'],
        },
        { kind: K.Listen, word: '知道', options: ['知道', '星期', '今天'] },
        { kind: K.Listen, word: '不要', options: ['不要', '不客气', '没有'] },
        {
          kind: K.Speak,
          sentence: say(
            ['大家', '好', '，', '我', '在', '学校', '学习', '汉语', '。'],
            'Hello, everyone. I study Chinese at school.',
            'Halo, semuanya. Saya belajar bahasa Mandarin di sekolah.',
          ),
        },
        { kind: K.Write, word: '字', char: '字' },
        { kind: K.Match, words: ['说话', '问题', '第', '同学', '下课'] },
      ],
    },
  ],
};
