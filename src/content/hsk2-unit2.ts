import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT2 is about studying for a test: getting ready, asking what words
 * mean, saying what you understood or got wrong, reminding friends not to
 * forget things, and talking about how you study. Story: the teacher
 * announces an exam; Rina and Li Ming revise, and Li Ming talks about his
 * high school in China. Uses only 2025 HSK level-1 words plus the level-2
 * words assigned to this unit; grammar points are numbered as in the
 * syllabus. All text is original.
 */
export const HSK2_UNIT2: Unit = {
  id: 'hsk2-u2',
  level: 2,
  title: { en: 'Study & exams', id: 'Belajar & ujian' },
  scene: {
    en: 'Get ready for a test, ask what words mean and talk about how you study',
    id: 'Bersiap untuk ujian, menanyakan arti kata, dan bercerita tentang cara belajar',
  },
  goal: {
    en: 'I can ask what a word means, talk about how I study and get ready for a test.',
    id: 'Saya bisa menanyakan arti kata, bercerita tentang cara saya belajar, dan bersiap untuk ujian.',
  },
  emblem: '考试',
  lessons: [
    {
      id: 'hsk2-u2-l1',
      title: { en: 'The exam is coming', id: 'Ujian sudah dekat' },
      teaches: ['考试', '准备', '考', '题', '笔'],
      exercises: [
        {
          kind: K.NewWord,
          word: '考试',
          example: say(['明天', '有', '考试', '。'], 'There is an exam tomorrow.', 'Besok ada ujian.'),
        },
        {
          kind: K.NewWord,
          word: '准备',
          example: say(
            ['丽娜', '在', '准备', '考试', '。'],
            'Rina is preparing for the exam.',
            'Rina sedang mempersiapkan ujian.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 113〕 要……了: about to happen', id: '〔二级 113〕 要……了: akan segera terjadi' },
            pattern: '要 + verb + 了',
            rule: {
              en: 'Put 要 before the verb and 了 at the end to say something is about to happen: 要考试了 "the exam is coming up".',
              id: 'Letakkan 要 sebelum kata kerja dan 了 di akhir untuk mengatakan sesuatu akan segera terjadi: 要考试了 "ujian sudah dekat".',
            },
            examples: [
              say(['下', '星期', '要', '考试', '了', '。'], 'The exam is next week.', 'Minggu depan sudah ujian.'),
              say(
                ['要', '上课', '了', '，', '我们', '去', '学校', '吧', '。'],
                'Class is about to start; let’s go to school.',
                'Pelajaran akan segera mulai, ayo ke sekolah.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '考试', options: ['考试', '老师', '开车'] },
        {
          kind: K.NewWord,
          word: '考',
          example: say(['明天', '考', '汉字', '。'], 'Tomorrow’s test is on characters.', 'Besok ujian hanzi.'),
        },
        {
          kind: K.NewWord,
          word: '题',
          example: say(['这', '个', '题', '我', '会', '做', '。'], 'I can do this question.', 'Soal ini bisa saya kerjakan.'),
        },
        {
          kind: K.NewWord,
          word: '笔',
          example: say(['我', '没有', '笔', '。'], 'I don’t have a pen.', 'Saya tidak punya pena.'),
        },
        { kind: K.ChooseMeaning, word: '笔', options: ['笔', '题', '书'] },
        {
          kind: K.Build,
          sentence: say(
            ['下', '星期', '要', '考试', '了', '，', '我们', '准备', '一下', '吧', '。'],
            'The exam is next week; let’s get ready.',
            'Minggu depan ujian, ayo kita bersiap.',
          ),
          distractors: ['题', '笔'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['明天', '考', '什么', '？'], 'What is the test on tomorrow?', 'Besok ujian apa?'),
          options: [
            say(['我', '没有', '笔', '。'], 'I don’t have a pen.', 'Saya tidak punya pena.'),
            say(['明天', '考', '汉字', '。'], 'Characters.', 'Ujian hanzi.'),
            say(['我', '喜欢', '考试', '。'], 'I like exams.', 'Saya suka ujian.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '考', options: ['kāo', 'kǎo', 'kào'] },
        {
          kind: K.Speak,
          sentence: say(
            ['要', '考试', '了', '，', '我', '在', '准备', '。'],
            'The exam is coming, and I am preparing.',
            'Ujian sudah dekat, saya sedang bersiap.',
          ),
        },
        { kind: K.Write, word: '考', char: '考' },
        { kind: K.Match, words: ['考试', '考', '准备', '题', '笔'] },
      ],
    },
    {
      id: 'hsk2-u2-l2',
      title: { en: 'What does this word mean?', id: 'Apa arti kata ini?' },
      teaches: ['词', '意思', '懂', '错', '本子'],
      exercises: [
        {
          kind: K.NewWord,
          word: '词',
          example: say(
            ['这', '个', '词', '我', '不', '会', '读', '。'],
            'I can’t read this word.',
            'Saya tidak bisa membaca kata ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '意思',
          example: say(['这', '个', '词', '是', '什么', '意思', '？'], 'What does this word mean?', 'Apa arti kata ini?'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '，', '这', '个', '词', '是', '什么', '意思', '？'],
            'Teacher, what does this word mean?',
            'Guru, apa arti kata ini?',
          ),
          distractors: ['懂', '错'],
        },
        {
          kind: K.NewWord,
          word: '懂',
          example: say(
            ['你', '懂', '我', '的', '意思', '吗', '？'],
            'Do you understand what I mean?',
            'Kamu mengerti maksud saya?',
          ),
        },
        {
          kind: K.NewWord,
          word: '错',
          example: say(['这', '个', '字', '写', '错', '了', '。'], 'This character is written wrong.', 'Hanzi ini salah tulis.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔二级 118〕 Verb + result: 听懂, 写错, 学会',
              id: '〔二级 118〕 Kata kerja + hasil: 听懂, 写错, 学会',
            },
            pattern: 'verb + 懂 / 错 / 会',
            rule: {
              en: 'Add the result straight after the verb: 听懂 "hear and understand", 写错 "write wrongly", 学会 "learn until you can". Add 了 when it has happened.',
              id: 'Tambahkan hasilnya langsung setelah kata kerja: 听懂 "mendengar dan mengerti", 写错 "salah menulis", 学会 "belajar sampai bisa". Pakai 了 jika sudah terjadi.',
            },
            examples: [
              say(
                ['你', '听', '懂', '了', '吗', '？'],
                'Did you understand (what you heard)?',
                'Kamu sudah mengerti (yang didengar)?',
              ),
              say(
                ['这', '个', '字', '我', '写', '错', '了', '。'],
                'I wrote this character wrong.',
                'Saya salah menulis hanzi ini.',
              ),
              say(
                ['这', '些', '汉字', '我', '学', '会', '了', '。'],
                'I have learned these characters.',
                'Hanzi-hanzi ini sudah saya kuasai.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '懂', options: ['懂', '读', '多'] },
        {
          kind: K.NewWord,
          word: '本子',
          example: say(
            ['请', '写', '在', '本子', '上', '。'],
            'Please write it in your notebook.',
            'Silakan tulis di buku tulis.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 73〕 Doubled verbs: "have a quick …"', id: '〔二级 73〕 Kata kerja berulang: "coba …"' },
            pattern: '看看 · 说一说 · 想想',
            rule: {
              en: 'Say a verb twice, or put 一 between the two, to make it short and relaxed: 看看 "take a look", 说一说 "say a little". It makes requests sound softer.',
              id: 'Ulangi kata kerja, atau sisipkan 一 di tengahnya, agar terdengar singkat dan santai: 看看 "coba lihat", 说一说 "coba ceritakan". Permintaan jadi terdengar lebih halus.',
            },
            examples: [
              say(['你', '看', '看', '这', '个', '题', '。'], 'Take a look at this question.', 'Coba lihat soal ini.'),
              say(
                ['大家', '说', '一', '说', '这', '个', '词', '。'],
                'Everyone, say this word.',
                'Semuanya, coba ucapkan kata ini.',
              ),
            ],
          },
        },
        { kind: K.ChooseHanzi, word: '错', options: ['错', '对', '词'] },
        {
          kind: K.Build,
          sentence: say(
            ['这', '个', '字', '我', '写', '错', '了', '。'],
            'I wrote this character wrong.',
            'Saya salah menulis hanzi ini.',
          ),
          distractors: ['对', '会'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['老师', '说', '的', '你', '听', '懂', '了', '吗', '？'],
            'Did you understand what the teacher said?',
            'Kamu mengerti kata-kata guru?',
          ),
          options: [
            say(['听', '懂', '了', '，', '谢谢', '。'], 'Yes, I understood, thanks.', 'Sudah mengerti, terima kasih.'),
            say(['这', '是', '我', '的', '本子', '。'], 'This is my notebook.', 'Ini buku tulis saya.'),
            say(['我', '没有', '笔', '。'], 'I don’t have a pen.', 'Saya tidak punya pena.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '错', options: ['cuō', 'cuó', 'cuò'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '个', '词', '是', '什么', '意思', '？', '我', '想', '想', '。'],
            'What does this word mean? Let me think.',
            'Apa arti kata ini? Saya pikir dulu.',
          ),
        },
        { kind: K.Write, word: '本子', char: '子' },
        { kind: K.Match, words: ['词', '意思', '懂', '错', '本子'] },
      ],
    },
    {
      id: 'hsk2-u2-l3',
      title: { en: 'Don’t forget!', id: 'Jangan lupa!' },
      teaches: ['别', '忘', '记得', '书包'],
      exercises: [
        {
          kind: K.NewWord,
          word: '别',
          example: say(
            ['上课', '了', '，', '别', '说话', '。'],
            'Class has started; no talking.',
            'Pelajaran sudah mulai, jangan bicara.',
          ),
        },
        {
          kind: K.NewWord,
          word: '忘',
          example: say(['别', '忘', '了', '你', '的', '笔', '。'], 'Don’t forget your pen.', 'Jangan lupa penamu.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 88、127〕 别: "don’t"', id: '〔二级 88、127〕 别: "jangan"' },
            pattern: '别 + verb',
            rule: {
              en: '别 before a verb tells someone not to do it. It is friendlier than 不要. 别忘了 "don’t forget" is a very common reminder.',
              id: '别 sebelum kata kerja melarang seseorang melakukannya. Lebih akrab daripada 不要. 别忘了 "jangan lupa" sangat sering dipakai untuk mengingatkan.',
            },
            examples: [
              say(['别', '看', '手机', '了', '！'], 'Stop looking at your phone!', 'Jangan lihat ponsel lagi!'),
              say(
                ['下午', '要', '考试', '了', '，', '别', '忘', '了', '。'],
                'There is a test this afternoon; don’t forget.',
                'Sore ini ada ujian, jangan lupa.',
              ),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '忘', options: ['忘', '别', '懂'] },
        {
          kind: K.NewWord,
          word: '记得',
          example: say(['你', '记得', '这', '个', '字', '吗', '？'], 'Do you remember this character?', 'Kamu ingat hanzi ini?'),
        },
        {
          kind: K.NewWord,
          word: '书包',
          example: say(['我', '的', '书包', '在', '哪儿', '？'], 'Where is my school bag?', 'Di mana tas sekolah saya?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 103〕 呢 and 吧 at the end', id: '〔二级 103〕 呢 dan 吧 di akhir kalimat' },
            pattern: '……呢？ · ……吧？',
            rule: {
              en: '呢 at the end of a question with 哪儿, 什么 or 怎么 makes it sound softer and more curious. 吧 at the end turns a guess into a question: "…, right?"',
              id: '呢 di akhir pertanyaan dengan 哪儿, 什么, atau 怎么 membuatnya lebih halus dan penasaran. 吧 di akhir mengubah dugaan menjadi pertanyaan: "…, kan?"',
            },
            examples: [
              say(['我', '的', '书包', '在', '哪儿', '呢', '？'], 'Now where is my school bag?', 'Tas sekolah saya di mana, ya?'),
              say(['这', '是', '你', '的', '笔', '吧', '？'], 'This is your pen, right?', 'Ini penamu, kan?'),
            ],
          },
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这', '是', '你', '的', '书包', '吧', '？'], 'This is your school bag, right?', 'Ini tas sekolahmu, kan?'),
          options: [
            say(['别', '说话', '。'], 'Don’t talk.', 'Jangan bicara.'),
            say(['我', '记得', '。'], 'I remember.', 'Saya ingat.'),
            say(['是', '我', '的', '，', '谢谢', '！'], 'Yes, it’s mine. Thanks!', 'Ya, punya saya. Terima kasih!'),
          ],
          answer: 2,
        },
        { kind: K.Listen, word: '记得', options: ['记得', '觉得', '知道'] },
        {
          kind: K.Build,
          sentence: say(
            ['别', '忘', '了', '你', '的', '书包', '！'],
            'Don’t forget your school bag!',
            'Jangan lupa tas sekolahmu!',
          ),
          distractors: ['记得', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '记得', '老师', '的', '电话', '吗', '？'],
            'Do you remember the teacher’s phone number?',
            'Kamu ingat nomor telepon guru?',
          ),
          options: [
            say(
              ['记得', '，', '我', '写', '在', '本子', '上', '了', '。'],
              'Yes, I wrote it in my notebook.',
              'Ingat, saya sudah menulisnya di buku tulis.',
            ),
            say(['别', '看', '手机', '。'], 'Don’t look at your phone.', 'Jangan lihat ponsel.'),
            say(['我', '的', '书包', '很', '大', '。'], 'My school bag is big.', 'Tas sekolah saya besar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '忘', options: ['wāng', 'wáng', 'wàng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['别', '忘', '了', '你', '的', '笔', '和', '本子', '。'],
            'Don’t forget your pen and notebook.',
            'Jangan lupa pena dan buku tulismu.',
          ),
        },
        { kind: K.Write, word: '书包', char: '书' },
        { kind: K.Match, words: ['别', '忘', '记得', '书包', '考试'] },
      ],
    },
    {
      id: 'hsk2-u2-l4',
      title: { en: 'Li Ming’s high school', id: 'SMA Li Ming' },
      teaches: ['高中', '教', '有意思', '没意思'],
      exercises: [
        {
          kind: K.NewWord,
          word: '高中',
          example: say(
            ['李明', '的', '高中', '在', '中国', '。'],
            'Li Ming’s high school is in China.',
            'SMA Li Ming ada di Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '教',
          example: say(['老师', '教', '我们', '汉字', '。'], 'The teacher teaches us characters.', 'Guru mengajari kami hanzi.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 58〕 教 + person + what', id: '〔一级 58〕 教 + orang + apa' },
            pattern: '教 + 我们 + 汉字',
            rule: {
              en: 'Like 给, 教 can take two objects: first the person, then what is taught. 教 can also come before another verb: 教我们写字 "teach us to write".',
              id: 'Seperti 给, 教 bisa memakai dua objek: orangnya dulu, lalu yang diajarkan. 教 juga bisa diikuti kata kerja: 教我们写字 "mengajari kami menulis".',
            },
            examples: [
              say(
                ['李明', '教', '丽娜', '中文', '。'],
                'Li Ming teaches Rina Chinese.',
                'Li Ming mengajari Rina bahasa Mandarin.',
              ),
              say(
                ['老师', '教', '我们', '写', '汉字', '。'],
                'The teacher teaches us to write characters.',
                'Guru mengajari kami menulis hanzi.',
              ),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '高中', options: ['高中', '中学', '大学'] },
        {
          kind: K.NewWord,
          word: '有意思',
          example: say(
            ['中文', '课', '很', '有意思', '。'],
            'Chinese class is interesting.',
            'Pelajaran bahasa Mandarin menarik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '没意思',
          example: say(['这', '个', '电影', '没意思', '。'], 'This film is boring.', 'Film ini membosankan.'),
        },
        { kind: K.Listen, word: '有意思', options: ['有意思', '没意思', '意思'] },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '说', '，', '他', '的', '高中', '很', '有意思', '。'],
            'Li Ming says his high school was fun.',
            'Li Ming bilang SMA-nya menyenangkan.',
          ),
          distractors: ['没意思', '教'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '怎么', '准备', '考试', '？'],
            'How do you prepare for exams?',
            'Bagaimana kamu bersiap untuk ujian?',
          ),
          options: [
            say(['我', '的', '高中', '很', '大', '。'], 'My high school is big.', 'SMA saya besar.'),
            say(
              ['我', '看', '看', '本子', '，', '写', '一', '写', '汉字', '。'],
              'I look over my notebook and write some characters.',
              'Saya melihat-lihat buku tulis dan menulis hanzi.',
            ),
            say(['考试', '没意思', '。'], 'Exams are boring.', 'Ujian membosankan.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '觉得', '中文', '课', '有意思', '吗', '？'],
            'Do you find Chinese class interesting?',
            'Menurutmu pelajaran bahasa Mandarin menarik?',
          ),
          options: [
            say(
              ['很', '有意思', '，', '我', '很', '喜欢', '。'],
              'Very interesting. I really like it.',
              'Sangat menarik, saya sangat suka.',
            ),
            say(['我', '没有', '书包', '。'], 'I don’t have a school bag.', 'Saya tidak punya tas sekolah.'),
            say(['老师', '教', '汉字', '。'], 'The teacher teaches characters.', 'Guru mengajar hanzi.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '教', '我们', '写', '汉字', '。'],
            'The teacher teaches us to write characters.',
            'Guru mengajari kami menulis hanzi.',
          ),
          distractors: ['考', '题'],
        },
        { kind: K.Tone, word: '教', options: ['jiāo', 'jiáo', 'jiào'] },
        {
          kind: K.Speak,
          sentence: say(
            ['李明', '的', '高中', '在', '中国', '，', '他', '觉得', '很', '有意思', '。'],
            'Li Ming’s high school is in China; he thinks it was fun.',
            'SMA Li Ming di Tiongkok; menurutnya menyenangkan.',
          ),
        },
        { kind: K.Write, word: '高中', char: '中' },
        { kind: K.Match, words: ['高中', '教', '有意思', '没意思', '准备'] },
      ],
    },
    {
      id: 'hsk2-u2-review',
      title: { en: 'Study & exams review', id: 'Ulasan belajar & ujian' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '考试', options: ['考试', '题', '词'] },
        {
          kind: K.Build,
          sentence: say(
            ['下', '星期', '要', '考试', '了', '，', '别', '忘', '了', '！'],
            'The exam is next week. Don’t forget!',
            'Minggu depan ujian. Jangan lupa!',
          ),
          distractors: ['记得', '吧'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['这', '个', '题', '你', '会', '做', '吗', '？'],
            'Can you do this question?',
            'Kamu bisa mengerjakan soal ini?',
          ),
          options: [
            say(['我', '有', '笔', '。'], 'I have a pen.', 'Saya punya pena.'),
            say(['我', '写', '在', '本子', '上', '。'], 'I write in my notebook.', 'Saya menulis di buku tulis.'),
            say(['会', '，', '我', '会', '做', '。'], 'Yes, I can.', 'Bisa, saya bisa mengerjakannya.'),
          ],
          answer: 2,
        },
        { kind: K.ChooseHanzi, word: '意思', options: ['意思', '有意思', '没意思'] },
        {
          kind: K.Build,
          sentence: say(
            ['你', '看', '看', '，', '这', '个', '字', '我', '写', '错', '了', '吗', '？'],
            'Take a look: did I write this character wrong?',
            'Coba lihat, apakah saya salah menulis hanzi ini?',
          ),
          distractors: ['懂', '对'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '的', '书包', '呢', '？'], 'Where is your school bag?', 'Tas sekolahmu mana?'),
          options: [
            say(['我', '忘', '了', '，', '在', '家', '里', '。'], 'I forgot it; it’s at home.', 'Saya lupa, ada di rumah.'),
            say(['我', '很', '喜欢', '考试', '。'], 'I really like exams.', 'Saya sangat suka ujian.'),
            say(['这', '个', '词', '是', '什么', '意思', '？'], 'What does this word mean?', 'Apa arti kata ini?'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '题', options: ['tī', 'tí', 'tǐ'] },
        { kind: K.ChooseMeaning, word: '记得', options: ['记得', '忘', '懂'] },
        { kind: K.Listen, word: '笔', options: ['笔', '本', '杯'] },
        {
          kind: K.Speak,
          sentence: say(
            ['老师', '教', '我们', '的', '词', '，', '我', '都', '记得', '。'],
            'I remember all the words the teacher taught us.',
            'Saya ingat semua kata yang diajarkan guru.',
          ),
        },
        { kind: K.Write, word: '有意思', char: '有' },
        { kind: K.Match, words: ['题', '词', '本子', '书包', '笔'] },
      ],
    },
  ],
};
