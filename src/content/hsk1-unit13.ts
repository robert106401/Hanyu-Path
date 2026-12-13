import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT13 teaches school and campus words, the difference between 知道
 * and 认识, remembering and forgetting, and 要 + verb for plans. Story: Li Ming
 * shows Rina the library and classroom buildings on campus while they get
 * ready for an exam. 了 is not taught until unit 18, so forgetting is
 * practised as 不记得 and 不要忘记 rather than 忘了. All text is original.
 */
export const HSK1_UNIT13: Unit = {
  id: 'hsk1-u13',
  level: 1,
  title: { en: 'Campus life', id: 'Kehidupan kampus' },
  scene: {
    en: 'Talk about schools and campus buildings, what you know and remember, and your exam plans',
    id: 'Membicarakan sekolah dan gedung kampus, hal yang kamu tahu dan ingat, serta rencana ujian',
  },
  emblem: '大学',
  lessons: [
    {
      id: 'hsk1-u13-l1',
      title: { en: 'Schools', id: 'Sekolah' },
      teaches: ['大学', '大学生', '小学', '小学生', '中学', '中学生'],
      exercises: [
        {
          kind: K.NewWord,
          word: '大学',
          example: say(
            ['李明', '在', '雅加达', '的', '大学', '。'],
            'Li Ming is at a university in Jakarta.',
            'Li Ming kuliah di sebuah universitas di Jakarta.',
          ),
        },
        {
          kind: K.NewWord,
          word: '大学生',
          example: say(['丽娜', '是', '大学生', '。'], 'Rina is a university student.', 'Rina seorang mahasiswa.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'School + 生 = student', id: 'Sekolah + 生 = pelajarnya' },
            pattern: '小学 · 中学 · 大学 + 生',
            rule: {
              en: '学 means study, so schools end in 学: 小学 (primary), 中学 (secondary), 大学 (university). Add 生 to name the student who goes there: 大学生 is a university student. 学生 on its own means any student.',
              id: '学 berarti belajar, jadi nama sekolah berakhir dengan 学: 小学 (SD), 中学 (sekolah menengah), 大学 (universitas). Tambahkan 生 untuk menyebut pelajarnya: 大学生 adalah mahasiswa. 学生 saja berarti pelajar secara umum.',
            },
            examples: [
              say(
                ['丽娜', '是', '大学生', '，', '不', '是', '中学生', '。'],
                'Rina is a university student, not a secondary school student.',
                'Rina mahasiswa, bukan siswa sekolah menengah.',
              ),
              say(
                ['她', '的', '弟弟', '是', '小学生', '。'],
                'Her younger brother is a primary school pupil.',
                'Adik laki-lakinya murid SD.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '小学',
          example: say(
            ['丽娜', '的', '弟弟', '在', '小学', '上课', '。'],
            "Rina's younger brother goes to primary school.",
            'Adik laki-laki Rina bersekolah di SD.',
          ),
        },
        { kind: K.NewWord, word: '小学生' },
        { kind: K.Listen, word: '小学', options: ['小学', '大学', '学校'] },
        { kind: K.NewWord, word: '中学' },
        {
          kind: K.NewWord,
          word: '中学生',
          example: say(
            ['他', '是', '中学生', '，', '今年', '十', '四', '岁', '。'],
            'He is a secondary school student. He is 14 this year.',
            'Dia siswa sekolah menengah. Tahun ini umurnya 14 tahun.',
          ),
        },
        { kind: K.ChooseMeaning, word: '中学', options: ['中学', '小学', '大学'] },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '的', '弟弟', '是', '小学生', '。'],
            "Rina's younger brother is a primary school pupil.",
            'Adik laki-laki Rina murid SD.',
          ),
          distractors: ['大学', '有'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '是', '大学生', '吗', '？'], 'Are you a university student?', 'Apakah kamu mahasiswa?'),
          options: [
            say(['是', '，', '我', '是', '大学生', '。'], 'Yes, I am a university student.', 'Ya, saya mahasiswa.'),
            say(['我', '在', '饭店', '。'], 'I am at the restaurant.', 'Saya di restoran.'),
            say(['我', '有', '一', '个', '弟弟', '。'], 'I have a younger brother.', 'Saya punya satu adik laki-laki.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '大学', options: ['dàxué', 'dàxuě', 'dāxué'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '是', '大学生', '，', '你', '呢', '？'],
            'I am a university student. And you?',
            'Saya mahasiswa. Kamu?',
          ),
        },
        { kind: K.Write, word: '大学', char: '学' },
        { kind: K.Match, words: ['大学生', '小学', '小学生', '中学', '中学生'] },
      ],
    },
    {
      id: 'hsk1-u13-l2',
      title: { en: 'On campus', id: 'Di kampus' },
      teaches: ['图书馆', '读书', '教学楼', '学院', '书店'],
      exercises: [
        {
          kind: K.NewWord,
          word: '图书馆',
          example: say(['图书馆', '在', '哪儿', '？'], 'Where is the library?', 'Perpustakaan di mana?'),
        },
        {
          kind: K.NewWord,
          word: '读书',
          example: say(['李明', '喜欢', '读书', '。'], 'Li Ming likes reading.', 'Li Ming suka membaca buku.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Go somewhere to do something', id: 'Pergi ke suatu tempat untuk melakukan sesuatu' },
            pattern: 'who + 去 + place + verb',
            rule: {
              en: 'Say where you go first, then what you do there: 去图书馆读书 is "go to the library to read". The words follow the order of the actions: first go, then do. A time word still goes before 去.',
              id: 'Sebutkan dulu tempat yang dituju, lalu kegiatannya: 去图书馆读书 berarti "pergi ke perpustakaan untuk membaca". Urutan kata mengikuti urutan kegiatan: pergi dulu, lalu melakukan. Kata waktu tetap diletakkan sebelum 去.',
            },
            examples: [
              say(
                ['我', '去', '图书馆', '读书', '。'],
                'I am going to the library to read.',
                'Saya pergi ke perpustakaan untuk membaca.',
              ),
              say(
                ['李明', '下午', '去', '饭店', '吃', '米饭', '。'],
                'Li Ming is going to a restaurant this afternoon to eat rice.',
                'Sore ini Li Ming pergi ke restoran untuk makan nasi.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '下午', '去', '图书馆', '读书', '。'],
            "I'm going to the library to read this afternoon.",
            'Sore ini saya pergi ke perpustakaan untuk membaca.',
          ),
          distractors: ['吃', '个'],
        },
        {
          kind: K.NewWord,
          word: '教学楼',
          example: say(
            ['我', '在', '教学楼', '上课', '。'],
            'I have classes in the classroom building.',
            'Saya kuliah di gedung kuliah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '学院',
          example: say(
            ['老师', '在', '学院', '工作', '。'],
            'The teacher works at the college.',
            'Guru itu bekerja di fakultas.',
          ),
        },
        { kind: K.Listen, word: '教学楼', options: ['教学楼', '图书馆', '小学生'] },
        {
          kind: K.NewWord,
          word: '书店',
          example: say(['我', '想', '去', '书店', '。'], 'I want to go to the bookshop.', 'Saya ingin pergi ke toko buku.'),
        },
        { kind: K.ChooseHanzi, word: '书店', options: ['书店', '饭店', '学院'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '去', '哪儿', '？'], 'Where are you going?', 'Kamu mau ke mana?'),
          options: [
            say(['我', '是', '大学生', '。'], 'I am a university student.', 'Saya mahasiswa.'),
            say(['我', '去', '图书馆', '读书', '。'], "I'm going to the library to read.", 'Saya ke perpustakaan untuk membaca.'),
            say(['图书馆', '很', '大', '。'], 'The library is big.', 'Perpustakaannya besar.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '在', '学院', '工作', '。'],
            'The teacher works at the college.',
            'Guru itu bekerja di fakultas.',
          ),
          distractors: ['是', '吃'],
        },
        { kind: K.Tone, word: '图书馆', options: ['túshūguǎn', 'tǔshūguǎn', 'túshùguǎn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '去', '图书馆', '读书', '，', '你', '去', '吗', '？'],
            "I'm going to the library to read. Are you going?",
            'Saya ke perpustakaan untuk membaca. Kamu ikut?',
          ),
        },
        { kind: K.Write, word: '读书', char: '书' },
        { kind: K.Match, words: ['学院', '教学楼', '图书馆', '书店', '读书'] },
      ],
    },
    {
      id: 'hsk1-u13-l3',
      title: { en: 'Know a person, know a fact', id: 'Kenal orang, tahu fakta' },
      teaches: ['知道', '教', '说话', '知识'],
      exercises: [
        {
          kind: K.NewWord,
          word: '知道',
          example: say(
            ['我', '知道', '图书馆', '在', '哪儿', '。'],
            'I know where the library is.',
            'Saya tahu perpustakaan di mana.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '认识 or 知道?', id: '认识 atau 知道?' },
            pattern: '认识 + person · 知道 + fact',
            rule: {
              en: '认识 is knowing a person because you have met them. 知道 is knowing a fact: a name, where something is, what someone does. You 认识 your teacher, and you 知道 your teacher\'s name. Indonesian works the same way: 认识 is "kenal", 知道 is "tahu".',
              id: '认识 berarti kenal dengan seseorang karena pernah bertemu. 知道 berarti tahu suatu fakta: nama, letak sesuatu, pekerjaan seseorang. Kamu 认识 (kenal) gurumu, dan kamu 知道 (tahu) nama gurumu. Sama seperti "kenal" dan "tahu" dalam bahasa Indonesia.',
            },
            examples: [
              say(
                ['我', '认识', '李明', '，', '他', '是', '我', '的', '朋友', '。'],
                'I know Li Ming. He is my friend.',
                'Saya kenal Li Ming. Dia teman saya.',
              ),
              say(['我', '知道', '他', '的', '名字', '。'], 'I know his name.', 'Saya tahu namanya.'),
              say(
                ['你', '知道', '书店', '在', '哪儿', '吗', '？'],
                'Do you know where the bookshop is?',
                'Kamu tahu toko buku di mana?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['你', '知道', '他', '的', '名字', '吗', '？'], 'Do you know his name?', 'Kamu tahu namanya?'),
          distractors: ['认识', '叫'],
        },
        {
          kind: K.NewWord,
          word: '教',
          example: say(
            ['老师', '在', '大学', '教', '学生', '。'],
            'The teacher teaches students at the university.',
            'Guru itu mengajar mahasiswa di universitas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '说话',
          example: say(['李明', '很', '喜欢', '说话', '。'], 'Li Ming really likes to talk.', 'Li Ming sangat suka berbicara.'),
        },
        { kind: K.Listen, word: '说话', options: ['说话', '知道', '学校'] },
        {
          kind: K.NewWord,
          word: '知识',
          example: say(
            ['老师', '很', '有', '知识', '。'],
            'The teacher is very knowledgeable.',
            'Guru itu sangat berpengetahuan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '知识', options: ['知识', '知道', '学院'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '认识', '李明', '吗', '？'], 'Do you know Li Ming?', 'Kamu kenal Li Ming?'),
          options: [
            say(['我', '知道', '图书馆', '。'], 'I know the library.', 'Saya tahu perpustakaan.'),
            say(['认识', '，', '他', '是', '我', '的', '朋友', '。'], 'Yes, he is my friend.', 'Kenal, dia teman saya.'),
            say(['他', '喜欢', '读书', '。'], 'He likes reading.', 'Dia suka membaca buku.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '知道', '书店', '在', '哪儿', '吗', '？'],
            'Do you know where the bookshop is?',
            'Kamu tahu toko buku di mana?',
          ),
          options: [
            say(['我', '不', '认识', '。'], "I don't know (them).", 'Saya tidak kenal.'),
            say(['我', '是', '大学生', '。'], 'I am a university student.', 'Saya mahasiswa.'),
            say(['我', '不', '知道', '。'], "I don't know.", 'Saya tidak tahu.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '在', '大学', '教', '学生', '。'],
            'The teacher teaches students at the university.',
            'Guru itu mengajar mahasiswa di universitas.',
          ),
          distractors: ['知道', '做'],
        },
        { kind: K.Tone, word: '知道', options: ['zhīdào', 'zhídào', 'zhīdǎo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '认识', '他', '，', '也', '知道', '他', '的', '名字', '。'],
            'I know him, and I know his name too.',
            'Saya kenal dia, dan saya juga tahu namanya.',
          ),
        },
        { kind: K.Write, word: '知道', char: '知' },
        { kind: K.Match, words: ['知道', '教', '说话', '知识', '认识'] },
      ],
    },
    {
      id: 'hsk1-u13-l4',
      title: { en: 'Remember & forget', id: 'Ingat & lupa' },
      teaches: ['记得', '记', '记住', '忘记', '忘'],
      exercises: [
        {
          kind: K.NewWord,
          word: '记得',
          example: say(['你', '记得', '我', '吗', '？'], 'Do you remember me?', 'Kamu ingat saya?'),
        },
        { kind: K.NewWord, word: '记' },
        {
          kind: K.NewWord,
          word: '记住',
          example: say(
            ['我', '想', '记住', '他', '的', '名字', '。'],
            'I want to remember his name.',
            'Saya ingin mengingat namanya baik-baik.',
          ),
        },
        { kind: K.NewWord, word: '忘记' },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Remember, keep in mind, forget', id: 'Ingat, hafalkan, lupa' },
            pattern: '记得 · 记住 · 不要 + 忘记',
            rule: {
              en: '记得 is "remember" as a state: 我记得 / 我不记得. 记住 adds 住 (to hold) to 记: you fix something in your memory, so use it for things to keep: 记住他的名字. 忘记 or just 忘 means forget. 不要 before a verb tells someone not to do it: 不要忘记!',
              id: '记得 berarti "ingat" sebagai keadaan: 我记得 / 我不记得. 记住 menambahkan 住 (menahan) pada 记: kamu menyimpan sesuatu di ingatan, jadi dipakai untuk hal yang harus diingat: 记住他的名字. 忘记 atau 忘 saja berarti lupa. 不要 sebelum kata kerja berarti "jangan": 不要忘记!',
            },
            examples: [
              say(['我', '不', '记得', '他', '的', '名字', '。'], "I don't remember his name.", 'Saya tidak ingat namanya.'),
              say(
                ['我', '想', '记住', '老师', '的', '名字', '。'],
                "I want to keep the teacher's name in mind.",
                'Saya ingin mengingat nama guru itu baik-baik.',
              ),
              say(['不', '要', '忘记', '我', '的', '名字', '！'], "Don't forget my name!", 'Jangan lupa nama saya!'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '忘',
          example: say(
            ['明天', '是', '李明', '的', '生日', '，', '不', '要', '忘', '！'],
            "Tomorrow is Li Ming's birthday. Don't forget!",
            'Besok ulang tahun Li Ming. Jangan lupa!',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '想', '记住', '你', '的', '名字', '。'],
            'I want to remember your name.',
            'Saya ingin mengingat namamu baik-baik.',
          ),
          distractors: ['认识', '没有'],
        },
        { kind: K.Listen, word: '记住', options: ['记住', '记得', '知道'] },
        { kind: K.ChooseMeaning, word: '忘记', options: ['忘记', '记得', '知道'] },
        { kind: K.ChooseHanzi, word: '记', options: ['记', '教', '要'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '记得', '我', '的', '名字', '吗', '？'], 'Do you remember my name?', 'Kamu ingat nama saya?'),
          options: [
            say(['我', '知道', '图书馆', '。'], 'I know the library.', 'Saya tahu perpustakaan.'),
            say(['我', '喜欢', '读书', '。'], 'I like reading.', 'Saya suka membaca buku.'),
            say(['记得', '，', '你', '叫', '李明', '。'], "Yes, you're called Li Ming.", 'Ingat, namamu Li Ming.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['不', '要', '忘记', '我', '的', '名字', '！'], "Don't forget my name!", 'Jangan lupa nama saya!'),
          distractors: ['没有', '记得'],
        },
        { kind: K.Tone, word: '忘', options: ['wāng', 'wáng', 'wàng'] },
        {
          kind: K.Speak,
          sentence: say(['你', '记得', '我', '的', '名字', '吗', '？'], 'Do you remember my name?', 'Kamu ingat nama saya?'),
        },
        { kind: K.Write, word: '记', char: '记' },
        { kind: K.Match, words: ['记', '记得', '记住', '忘', '知道'] },
      ],
    },
    {
      id: 'hsk1-u13-l5',
      title: { en: 'Exam time', id: 'Waktu ujian' },
      teaches: ['考试', '考', '准备'],
      exercises: [
        {
          kind: K.NewWord,
          word: '考试',
          example: say(['明天', '有', '考试', '。'], 'There is an exam tomorrow.', 'Besok ada ujian.'),
        },
        {
          kind: K.NewWord,
          word: '考',
          example: say(['明天', '考', '什么', '？'], "What's on the test tomorrow?", 'Besok ujian apa?'),
        },
        {
          kind: K.NewWord,
          word: '准备',
          example: say(['丽娜', '准备', '考试', '。'], 'Rina is preparing for the exam.', 'Rina bersiap untuk ujian.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '要 + verb: what is going to happen', id: '要 + kata kerja: yang akan terjadi' },
            pattern: 'time + who + 要 + verb',
            rule: {
              en: 'You know 要 as "want" or "I\'ll have". Before a verb it can also say what is going to happen or what you plan to do: 明天要考试 means there is going to be an exam tomorrow. Put the time word at the front or right after the person.',
              id: 'Kamu sudah tahu 要 berarti "mau" atau "pesan". Sebelum kata kerja, 要 juga bisa menyatakan hal yang akan terjadi atau rencana: 明天要考试 berarti besok akan ada ujian. Letakkan kata waktu di depan atau tepat setelah orangnya.',
            },
            examples: [
              say(['明天', '我', '要', '考试', '。'], "I'm going to have an exam tomorrow.", 'Besok saya akan ujian.'),
              say(
                ['李明', '下午', '要', '去', '图书馆', '。'],
                'Li Ming is going to the library this afternoon.',
                'Sore ini Li Ming akan pergi ke perpustakaan.',
              ),
              say(
                ['你', '星期天', '要', '做', '什么', '？'],
                'What are you going to do on Sunday?',
                'Hari Minggu kamu mau melakukan apa?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '明天', '要', '考试', '。'], "I'm going to have an exam tomorrow.", 'Besok saya akan ujian.'),
          distractors: ['昨天', '个'],
        },
        { kind: K.Listen, word: '考试', options: ['考试', '知识', '小学'] },
        { kind: K.ChooseMeaning, word: '准备', options: ['准备', '考试', '读书'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '下午', '要', '做', '什么', '？'],
            'What are you going to do this afternoon?',
            'Sore ini kamu mau melakukan apa?',
          ),
          options: [
            say(
              ['我', '要', '去', '图书馆', '准备', '考试', '。'],
              "I'm going to the library to prepare for the exam.",
              'Saya akan ke perpustakaan untuk bersiap ujian.',
            ),
            say(['我', '是', '大学生', '。'], 'I am a university student.', 'Saya mahasiswa.'),
            say(['图书馆', '在', '哪儿', '？'], 'Where is the library?', 'Perpustakaan di mana?'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['不', '要', '忘记', '明天', '的', '考试', '！'],
            "Don't forget tomorrow's exam!",
            'Jangan lupa ujian besok!',
          ),
          distractors: ['没有', '记住'],
        },
        { kind: K.Tone, word: '考', options: ['kāo', 'kǎo', 'kào'] },
        {
          kind: K.Speak,
          sentence: say(
            ['明天', '要', '考试', '，', '我', '去', '图书馆', '准备', '。'],
            "There's an exam tomorrow, so I'm going to the library to prepare.",
            'Besok ada ujian, jadi saya ke perpustakaan untuk bersiap.',
          ),
        },
        { kind: K.Write, word: '考', char: '考' },
        { kind: K.Match, words: ['考', '考试', '准备', '读书', '图书馆'] },
      ],
    },
    {
      id: 'hsk1-u13-review',
      title: { en: 'Campus review', id: 'Ulasan kampus' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '图书馆', options: ['图书馆', '书店', '教学楼'] },
        {
          kind: K.Build,
          sentence: say(
            ['你', '知道', '教学楼', '在', '哪儿', '吗', '？'],
            'Do you know where the classroom building is?',
            'Kamu tahu gedung kuliah di mana?',
          ),
          distractors: ['认识', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '明天', '要', '做', '什么', '？'],
            'What are you going to do tomorrow?',
            'Besok kamu mau melakukan apa?',
          ),
          options: [
            say(['我', '不', '认识', '他', '。'], "I don't know him.", 'Saya tidak kenal dia.'),
            say(['我', '明天', '要', '考试', '。'], "I'm going to have an exam tomorrow.", 'Besok saya akan ujian.'),
            say(['我', '是', '小学生', '。'], 'I am a primary school pupil.', 'Saya murid SD.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseMeaning, word: '记住', options: ['记住', '忘记', '准备'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '不', '记得', '他', '的', '名字', '。'],
            "I don't remember his name.",
            'Saya tidak ingat namanya.',
          ),
          distractors: ['认识', '忘'],
        },
        { kind: K.Tone, word: '记得', options: ['jìde', 'jīde', 'jíde'] },
        { kind: K.ChooseHanzi, word: '教学楼', options: ['教学楼', '图书馆', '学院'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '弟弟', '是', '大学生', '吗', '？'],
            'Is your younger brother a university student?',
            'Apakah adikmu mahasiswa?',
          ),
          options: [
            say(
              ['不', '是', '，', '他', '是', '中学生', '。'],
              'No, he is a secondary school student.',
              'Bukan, dia siswa sekolah menengah.',
            ),
            say(['他', '在', '饭店', '工作', '。'], 'He works at a restaurant.', 'Dia bekerja di restoran.'),
            say(['我', '知道', '他', '。'], 'I know about him.', 'Saya tahu dia.'),
          ],
          answer: 0,
        },
        { kind: K.Listen, word: '知识', options: ['知识', '考试', '说话'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '是', '大学生', '，', '我', '喜欢', '读书', '。'],
            'I am a university student, and I like reading.',
            'Saya mahasiswa, dan saya suka membaca buku.',
          ),
        },
        { kind: K.Write, word: '忘记', char: '忘' },
        { kind: K.Match, words: ['大学', '小学生', '教', '知识', '忘记'] },
      ],
    },
  ],
};
