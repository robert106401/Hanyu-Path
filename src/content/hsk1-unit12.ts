import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT12 teaches classroom Chinese: studying a language, ordinal
 * numbers for lessons and pages, reading and writing, asking and answering,
 * and saying whether something is hard. Story: a lesson in Teacher Wang's
 * Chinese class with Rina and Li Ming. All text is original.
 */
export const HSK1_UNIT12: Unit = {
  id: 'hsk1-u12',
  level: 1,
  title: { en: 'In class', id: 'Di kelas' },
  scene: {
    en: 'Talk about your Chinese class: lessons and pages, reading, writing, asking and answering',
    id: 'Membicarakan kelas bahasa Mandarin: pelajaran dan halaman, membaca, menulis, bertanya dan menjawab',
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
          kind: K.Grammar,
          card: {
            title: { en: 'Learning a language: 学 / 学习 + language', id: 'Belajar bahasa: 学 / 学习 + bahasa' },
            pattern: 'who + 学 / 学习 + 汉语 / 中文',
            rule: {
              en: 'The action comes first, then what you learn: 学汉语. 学 is short and everyday; 学习 sounds a little more serious and can stand alone (我在学校学习). 汉语 and 中文 both mean Chinese: 汉语 is the name used in class and on the HSK, 中文 is common in daily life and for the written language.',
              id: 'Kata kerja di depan, lalu yang dipelajari: 学汉语. 学 singkat dan sehari-hari; 学习 terdengar lebih serius dan bisa berdiri sendiri (我在学校学习). 汉语 dan 中文 sama-sama berarti bahasa Mandarin: 汉语 dipakai di kelas dan di HSK, 中文 umum dalam kehidupan sehari-hari dan untuk bahasa tulis.',
            },
            examples: [
              say(['丽娜', '学习', '汉语', '。'], 'Rina studies Chinese.', 'Rina belajar bahasa Mandarin.'),
              say(['我', '喜欢', '学', '中文', '。'], 'I like learning Chinese.', 'Saya suka belajar bahasa Mandarin.'),
              say(['你', '学', '什么', '？'], 'What are you learning?', 'Kamu belajar apa?'),
            ],
          },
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
      title: { en: 'Lesson 2, page 10', id: 'Pelajaran 2, halaman 10' },
      teaches: ['课', '第', '第二', '页', '课本'],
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
        { kind: K.NewWord, word: '第二', example: say(['第二', '课'], 'Lesson 2', 'Pelajaran 2') },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Ordinal numbers: 第 + number', id: 'Bilangan urutan: 第 + angka' },
            pattern: '第 + number + 课 / 页 / 个 …',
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
        { kind: K.NewWord, word: '页', example: say(['第', '十', '页'], 'page 10', 'halaman 10') },
        {
          kind: K.Build,
          sentence: say(['今天', '学', '第', '五', '课', '。'], 'Today we study Lesson 5.', 'Hari ini kita belajar Pelajaran 5.'),
          distractors: ['个', '页'],
        },
        {
          kind: K.NewWord,
          word: '课本',
          example: say(
            ['这', '是', '我', '的', '中文', '课本', '。'],
            'This is my Chinese textbook.',
            'Ini buku pelajaran bahasa Mandarin saya.',
          ),
        },
        { kind: K.Listen, word: '课本', options: ['课本', '上课', '饭店'] },
        { kind: K.ChooseHanzi, word: '页', options: ['页', '号', '月'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['今天', '学', '第', '几', '课', '？'],
            'Which lesson are we studying today?',
            'Hari ini belajar pelajaran ke berapa?',
          ),
          options: [
            say(['今天', '学', '第二', '课', '。'], 'Today we study Lesson 2.', 'Hari ini belajar Pelajaran 2.'),
            say(['今天', '星期', '二', '。'], 'Today is Tuesday.', 'Hari ini hari Selasa.'),
            say(['我', '有', '课本', '。'], 'I have a textbook.', 'Saya punya buku pelajaran.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '的', '课本', '在', '哪儿', '？'], 'Where is my textbook?', 'Di mana buku pelajaran saya?'),
          distractors: ['第', '几'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['第', '几', '页', '？'], 'Which page?', 'Halaman berapa?'),
          options: [
            say(['八', '点', '。'], "Eight o'clock.", 'Pukul delapan.'),
            say(['第', '八', '页', '。'], 'Page 8.', 'Halaman 8.'),
            say(['八', '个', '。'], 'Eight of them.', 'Delapan buah.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '页', options: ['yē', 'yé', 'yè'] },
        {
          kind: K.Speak,
          sentence: say(['今天', '学', '第二', '课', '。'], 'Today we study Lesson 2.', 'Hari ini kita belajar Pelajaran 2.'),
        },
        { kind: K.Write, word: '页', char: '页' },
        { kind: K.Match, words: ['课', '第', '第二', '页', '课本'] },
      ],
    },
    {
      id: 'hsk1-u12-l3',
      title: { en: 'Read & write', id: 'Membaca & menulis' },
      teaches: ['课文', '读', '字', '汉字', '写'],
      exercises: [
        {
          kind: K.NewWord,
          word: '课文',
          example: say(['第', '一', '课', '的', '课文'], 'the text of Lesson 1', 'teks Pelajaran 1'),
        },
        {
          kind: K.NewWord,
          word: '读',
          example: say(['丽娜', '读', '课文', '。'], 'Rina reads the text aloud.', 'Rina membaca teks.'),
        },
        { kind: K.NewWord, word: '字', example: say(['这', '个', '字'], 'this character', 'huruf ini') },
        { kind: K.Listen, word: '字', options: ['字', '四', '十'] },
        {
          kind: K.NewWord,
          word: '汉字',
          example: say(['丽娜', '喜欢', '汉字', '。'], 'Rina likes Chinese characters.', 'Rina suka aksara Han.'),
        },
        {
          kind: K.NewWord,
          word: '写',
          example: say(['李明', '写', '汉字', '。'], 'Li Ming writes Chinese characters.', 'Li Ming menulis aksara Han.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Action + thing: 读课文, 写汉字', id: 'Kegiatan + benda: 读课文, 写汉字' },
            pattern: '读 / 写 + thing · 读 / 写 + 什么？',
            rule: {
              en: 'Say the action, then the thing: 读课文 (read the text), 写汉字 (write characters). To ask how a character is read, point at it and say 这个字读什么？ The answer is its sound.',
              id: 'Sebutkan kegiatannya, lalu bendanya: 读课文 (membaca teks), 写汉字 (menulis aksara). Untuk menanyakan cara membaca sebuah huruf, tunjuk hurufnya dan katakan 这个字读什么？ Jawabannya adalah bunyinya.',
            },
            examples: [
              say(['丽娜', '读', '课文', '。'], 'Rina reads the text aloud.', 'Rina membaca teks.'),
              say(['你', '写', '什么', '？'], 'What are you writing?', 'Kamu menulis apa?'),
              say(['这', '个', '字', '读', '什么', '？'], 'How do you read this character?', 'Huruf ini dibaca apa?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['这', '个', '字', '读', '什么', '？'], 'How do you read this character?', 'Huruf ini dibaca apa?'),
          distractors: ['是', '哪儿'],
        },
        { kind: K.ChooseMeaning, word: '读', options: ['读', '写', '学'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '写', '什么', '？'], 'What are you writing?', 'Kamu menulis apa?'),
          options: [
            say(['我', '读', '课文', '。'], "I'm reading the text.", 'Saya membaca teks.'),
            say(['我', '学', '第', '三', '课', '。'], "I'm studying Lesson 3.", 'Saya belajar Pelajaran 3.'),
            say(['我', '写', '汉字', '。'], "I'm writing Chinese characters.", 'Saya menulis aksara Han.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '想', '写', '汉字', '。'],
            'I want to write Chinese characters.',
            'Saya ingin menulis aksara Han.',
          ),
          distractors: ['读', '个'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '读', '第', '几', '课', '的', '课文', '？'],
            "Which lesson's text are you reading?",
            'Kamu membaca teks pelajaran ke berapa?',
          ),
          options: [
            say(['四', '点', '。'], "Four o'clock.", 'Pukul empat.'),
            say(['第', '四', '课', '。'], 'Lesson 4.', 'Pelajaran 4.'),
            say(['四', '块', '。'], '4 yuan.', '4 yuan.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '写', options: ['xiē', 'xié', 'xiě'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '喜欢', '写', '汉字', '。'],
            'I like writing Chinese characters.',
            'Saya suka menulis aksara Han.',
          ),
        },
        { kind: K.Write, word: '字', char: '字' },
        { kind: K.Match, words: ['课文', '读', '字', '汉字', '写'] },
      ],
    },
    {
      id: 'hsk1-u12-l4',
      title: { en: 'Ask & answer', id: 'Bertanya & menjawab' },
      teaches: ['说', '听', '问', '回答', '听写'],
      exercises: [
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
        { kind: K.Listen, word: '听', options: ['听', '星期', '今天'] },
        {
          kind: K.NewWord,
          word: '问',
          example: say(['丽娜', '问', '老师', '。'], 'Rina asks the teacher.', 'Rina bertanya kepada guru.'),
        },
        {
          kind: K.NewWord,
          word: '回答',
          example: say(
            ['老师', '问', '，', '丽娜', '回答', '。'],
            'The teacher asks and Rina answers.',
            'Guru bertanya, Rina menjawab.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Who you ask, what you speak', id: 'Bertanya kepada siapa, berbicara bahasa apa' },
            pattern: '问 + person · 说 + language · 听 + person + 说',
            rule: {
              en: 'The person you ask comes straight after 问, with no word for "to": 问老师. A language comes straight after 说: 说汉语. To listen to someone talking, say 听 + person + 说.',
              id: 'Orang yang ditanya langsung diletakkan setelah 问, tanpa kata "kepada": 问老师. Nama bahasa langsung setelah 说: 说汉语. Untuk mendengarkan seseorang berbicara, katakan 听 + orang + 说.',
            },
            examples: [
              say(['我', '想', '问', '老师', '。'], 'I want to ask the teacher.', 'Saya ingin bertanya kepada guru.'),
              say(['李明', '说', '汉语', '。'], 'Li Ming speaks Chinese.', 'Li Ming berbicara bahasa Mandarin.'),
              say(['丽娜', '听', '老师', '说', '。'], 'Rina listens to the teacher.', 'Rina mendengarkan guru.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '问', '，', '丽娜', '回答', '。'],
            'The teacher asks and Rina answers.',
            'Guru bertanya, Rina menjawab.',
          ),
          distractors: ['说', '的'],
        },
        {
          kind: K.NewWord,
          word: '听写',
          example: say(['明天', '有', '听写', '。'], 'There is a dictation tomorrow.', 'Besok ada dikte.'),
        },
        { kind: K.ChooseHanzi, word: '问', options: ['问', '回答', '说'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['明天', '有', '听写', '吗', '？'], 'Is there a dictation tomorrow?', 'Apakah besok ada dikte?'),
          options: [
            say(['我', '听', '老师', '说', '。'], 'I listen to the teacher.', 'Saya mendengarkan guru.'),
            say(['我', '想', '问', '老师', '。'], 'I want to ask the teacher.', 'Saya ingin bertanya kepada guru.'),
            say(
              ['有', '，', '明天', '上午', '有', '听写', '。'],
              "Yes, there's a dictation tomorrow morning.",
              'Ada, besok pagi ada dikte.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Listen, word: '听写', options: ['听写', '汉字', '学习'] },
        {
          kind: K.Build,
          sentence: say(['我', '想', '问', '老师', '。'], 'I want to ask the teacher.', 'Saya ingin bertanya kepada guru.'),
          distractors: ['回答', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '想', '问', '什么', '？'], 'What would you like to ask?', 'Kamu ingin bertanya apa?'),
          options: [
            say(['我', '想', '回答', '。'], 'I want to answer.', 'Saya ingin menjawab.'),
            say(['这', '个', '字', '读', '什么', '？'], 'How do you read this character?', 'Huruf ini dibaca apa?'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '说', options: ['shuō', 'shuó', 'shuǒ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['老师', '，', '我', '想', '问', '这', '个', '字', '。'],
            "Teacher, I'd like to ask about this character.",
            'Guru, saya ingin bertanya tentang huruf ini.',
          ),
        },
        { kind: K.Write, word: '问', char: '问' },
        { kind: K.Match, words: ['说', '听', '问', '回答', '听写'] },
      ],
    },
    {
      id: 'hsk1-u12-l5',
      title: { en: 'Is it hard?', id: 'Sulit tidak?' },
      teaches: ['难', '明白', '认真', '班', '下课'],
      exercises: [
        {
          kind: K.NewWord,
          word: '难',
          example: say(['汉字', '很', '难', '。'], 'Chinese characters are hard.', 'Aksara Han sulit.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Hard or not: 很难 / 不难 / 难吗？', id: 'Sulit atau tidak: 很难 / 不难 / 难吗？' },
            pattern: 'thing + 很难 · thing + 不难 · thing + 难吗？',
            rule: {
              en: 'Describing words like 难 follow the thing directly, with no 是. In a plain statement add 很 (很难); its "very" meaning is weak. Say 不难 for "not hard", and add 吗 to ask.',
              id: 'Kata sifat seperti 难 langsung mengikuti bendanya, tanpa 是. Dalam kalimat biasa tambahkan 很 (很难); arti "sangat"-nya lemah. Katakan 不难 untuk "tidak sulit", dan tambahkan 吗 untuk bertanya.',
            },
            examples: [
              say(['汉字', '很', '难', '。'], 'Chinese characters are hard.', 'Aksara Han sulit.'),
              say(['汉语', '不', '难', '。'], "Chinese isn't hard.", 'Bahasa Mandarin tidak sulit.'),
              say(['第二', '课', '难', '吗', '？'], 'Is Lesson 2 hard?', 'Apakah Pelajaran 2 sulit?'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '明白',
          example: say(['你', '明白', '吗', '？'], 'Do you understand?', 'Apakah kamu mengerti?'),
        },
        {
          kind: K.NewWord,
          word: '认真',
          example: say(['丽娜', '很', '认真', '。'], 'Rina is very hard-working.', 'Rina sangat tekun.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['汉字', '不', '难', '，', '我', '很', '喜欢', '。'],
            "Chinese characters aren't hard. I really like them.",
            'Aksara Han tidak sulit, saya sangat suka.',
          ),
          distractors: ['是', '没有'],
        },
        { kind: K.Listen, word: '难', options: ['难', '那', '哪儿'] },
        {
          kind: K.NewWord,
          word: '班',
          example: say(
            ['这', '个', '班', '有', '十', '个', '学生', '。'],
            'This class has ten students.',
            'Kelas ini punya sepuluh murid.',
          ),
        },
        {
          kind: K.NewWord,
          word: '下课',
          example: say(['十', '二', '点', '下课', '。'], "Class ends at twelve o'clock.", 'Pelajaran selesai pukul dua belas.'),
        },
        { kind: K.ChooseMeaning, word: '明白', options: ['明白', '认识', '回答'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '明白', '吗', '？'], 'Do you understand?', 'Apakah kamu mengerti?'),
          options: [
            say(['我', '不', '认识', '。'], "I don't know him.", 'Saya tidak kenal.'),
            say(['我', '很', '认真', '。'], "I'm very hard-working.", 'Saya sangat tekun.'),
            say(
              ['我', '明白', '，', '谢谢', '老师', '。'],
              'I understand. Thank you, teacher.',
              'Saya mengerti. Terima kasih, Guru.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '和', '李明', '是', '一', '个', '班', '的', '同学', '。'],
            'Rina and Li Ming are in the same class.',
            'Rina dan Li Ming teman satu kelas.',
          ),
          distractors: ['第', '有'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['汉字', '难', '吗', '？'], 'Are Chinese characters hard?', 'Apakah aksara Han sulit?'),
          options: [
            say(
              ['不', '难', '，', '我', '很', '喜欢', '写', '汉字', '。'],
              'Not hard. I love writing them.',
              'Tidak sulit, saya suka sekali menulis aksara Han.',
            ),
            say(['我', '在', '三', '班', '。'], "I'm in Class 3.", 'Saya di kelas 3.'),
            say(['十', '一', '点', '下课', '。'], 'Class ends at eleven.', 'Pelajaran selesai pukul sebelas.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['下午', '四', '点', '下课', '。'],
            'Class ends at four in the afternoon.',
            'Pelajaran selesai pukul empat sore.',
          ),
          distractors: ['号', '岁'],
        },
        { kind: K.Tone, word: '难', options: ['nān', 'nán', 'nǎn'] },
        {
          kind: K.Speak,
          sentence: say(['老师', '，', '我', '不', '明白', '。'], "Teacher, I don't understand.", 'Guru, saya tidak mengerti.'),
        },
        { kind: K.Write, word: '难', char: '难' },
        { kind: K.Match, words: ['难', '明白', '认真', '班', '下课'] },
      ],
    },
    {
      id: 'hsk1-u12-review',
      title: { en: 'Class review', id: 'Ulasan kelas' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '课文', options: ['课文', '课本', '汉语'] },
        {
          kind: K.Build,
          sentence: say(
            ['今天', '读', '第', '十', '课', '的', '课文', '。'],
            'Today we read the text of Lesson 10.',
            'Hari ini kita membaca teks Pelajaran 10.',
          ),
          distractors: ['页', '个'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['第', '五', '课', '难', '吗', '？'], 'Is Lesson 5 hard?', 'Apakah Pelajaran 5 sulit?'),
          options: [
            say(['第', '五', '页', '。'], 'Page 5.', 'Halaman 5.'),
            say(['不', '难', '，', '我', '明白', '。'], "It isn't hard. I understand it.", 'Tidak sulit, saya mengerti.'),
            say(['我', '在', '五', '班', '。'], "I'm in Class 5.", 'Saya di kelas 5.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseHanzi, word: '写', options: ['写', '学', '听'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '同学', '都', '很', '认真', '。'],
            'My classmates are all hard-working.',
            'Teman-teman sekelas saya semuanya tekun.',
          ),
          distractors: ['是', '有'],
        },
        { kind: K.Tone, word: '读', options: ['dū', 'dú', 'dǔ'] },
        { kind: K.Listen, word: '汉语', options: ['汉语', '汉字', '中文'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['今天', '有', '听写', '吗', '？'], 'Is there a dictation today?', 'Apakah hari ini ada dikte?'),
          options: [
            say(['有', '，', '下午', '有', '。'], 'Yes, in the afternoon.', 'Ada, sore nanti.'),
            say(['我', '写', '汉字', '。'], "I'm writing characters.", 'Saya menulis aksara Han.'),
            say(['我', '不', '明白', '。'], "I don't understand.", 'Saya tidak mengerti.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '回答', options: ['回答', '问', '听写'] },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '，', '这', '个', '字', '读', '什么', '？'],
            'Teacher, how do you read this character?',
            'Guru, huruf ini dibaca apa?',
          ),
          distractors: ['哪儿', '几'],
        },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '在', '学校', '学习', '汉语', '，', '汉语', '不', '难', '。'],
            "I study Chinese at school. Chinese isn't hard.",
            'Saya belajar bahasa Mandarin di sekolah. Bahasa Mandarin tidak sulit.',
          ),
        },
        { kind: K.Write, word: '写', char: '写' },
        { kind: K.Match, words: ['课文', '回答', '页', '同学', '认真'] },
      ],
    },
  ],
};
