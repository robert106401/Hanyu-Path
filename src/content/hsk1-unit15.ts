import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT15 teaches words for people, family, schools and work, with the
 * level-1 grammar points 小—, —们 / personal pronouns and 这些 / 那些 / 有的 /
 * 有些. Story: Rina shows her friends who is who: who is at primary school,
 * secondary school or university, and who works at a company. All text is
 * original.
 */
export const HSK1_UNIT15: Unit = {
  id: 'hsk1-u15',
  level: 1,
  title: { en: 'People, schools & work', id: 'Orang, sekolah & pekerjaan' },
  scene: {
    en: 'Ask who someone is, say which school they go to or where they work, and talk about groups of people',
    id: 'Menanyakan siapa seseorang, sekolah atau tempat kerjanya, dan membicarakan sekelompok orang',
  },
  goal: {
    en: 'I can ask who someone is and say which school they go to or where they work.',
    id: 'Saya bisa menanyakan siapa seseorang dan menyebutkan sekolah atau tempat kerjanya.',
  },
  emblem: '谁',
  lessons: [
    {
      id: 'hsk1-u15-l1',
      title: { en: 'Who is that?', id: 'Itu siapa?' },
      teaches: ['谁', '我们', '你们', '他们', '她们'],
      exercises: [
        { kind: K.NewWord, word: '谁', example: say(['他', '是', '谁', '？'], 'Who is he?', 'Dia siapa?') },
        { kind: K.NewWord, word: '我们', example: say(['我们', '是', '学生', '。'], 'We are students.', 'Kami pelajar.') },
        { kind: K.NewWord, word: '你们', example: say(['你们', '好', '！'], 'Hello, everyone!', 'Halo, semuanya!') },
        { kind: K.Listen, word: '谁', options: ['谁', '水', '岁'] },
        {
          kind: K.NewWord,
          word: '他们',
          example: say(['他们', '是', '丽娜', '的', '朋友', '。'], 'They are friends of Rina.', 'Mereka teman Rina.'),
        },
        {
          kind: K.NewWord,
          word: '她们',
          example: say(['她们', '都', '是', '学生', '。'], 'They are all students.', 'Mereka semua pelajar.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 2、9〕 —们 and personal pronouns', id: '〔一级 2、9〕 —们 dan kata ganti orang' },
            pattern: '我 / 你 / 他 / 她 + 们',
            rule: {
              en: 'Add 们 to 我, 你, 他 or 她 to talk about more than one person: 我们 we, 你们 you all, 他们 they. 他们 is for men or a mixed group and 她们 only for women; both sound the same. 您 is the polite "you" for one person. Do not add 们 after a number: 两个学生, not 两个学生们.',
              id: 'Tambahkan 们 pada 我, 你, 他 atau 她 untuk lebih dari satu orang: 我们 kami/kita, 你们 kalian, 他们 mereka. 他们 untuk laki-laki atau kelompok campuran, 她们 hanya untuk perempuan; bunyinya sama. 您 adalah "Anda" yang sopan untuk satu orang. Jangan tambahkan 们 setelah angka: 两个学生, bukan 两个学生们.',
            },
            examples: [
              say(['我们', '是', '朋友', '。'], 'We are friends.', 'Kami berteman.'),
              say(['他们', '都', '在', '学校', '。'], 'They are all at school.', 'Mereka semua di sekolah.'),
              say(['你们', '是', '中国', '人', '吗', '？'], 'Are you (all) Chinese?', 'Apakah kalian orang Tiongkok?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['他们', '是', '谁', '？'], 'Who are they?', 'Mereka siapa?'),
          distractors: ['吗', '什么'],
        },
        { kind: K.ChooseMeaning, word: '我们', options: ['我们', '你们', '他们'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['她', '是', '谁', '？'], 'Who is she?', 'Dia siapa?'),
          options: [
            say(['她', '今年', '十', '九', '岁', '。'], 'She is 19 this year.', 'Tahun ini dia 19 tahun.'),
            say(['她', '是', '我', '的', '老师', '。'], 'She is my teacher.', 'Dia guru saya.'),
            say(['她', '在', '学校', '。'], 'She is at school.', 'Dia di sekolah.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['谁', '是', '你们', '的', '老师', '？'], 'Who is your teacher?', 'Siapa guru kalian?'),
          distractors: ['吗', '哪儿'],
        },
        { kind: K.Tone, word: '谁', options: ['shēi', 'shéi', 'shěi'] },
        { kind: K.Speak, sentence: say(['我们', '都', '是', '学生', '。'], 'We are all students.', 'Kami semua pelajar.') },
        { kind: K.Write, word: '谁', char: '谁' },
        { kind: K.Match, words: ['谁', '我们', '你们', '她们', '老师'] },
      ],
    },
    {
      id: 'hsk1-u15-l2',
      title: { en: "Rina's family", id: 'Keluarga Rina' },
      teaches: ['家人', '孩子', '儿子', '女儿', '男', '女'],
      exercises: [
        {
          kind: K.NewWord,
          word: '家人',
          example: say(['这', '是', '丽娜', '的', '家人', '。'], "This is Rina's family.", 'Ini keluarga Rina.'),
        },
        {
          kind: K.NewWord,
          word: '孩子',
          example: say(
            ['丽娜', '的', '爸爸', '妈妈', '有', '三', '个', '孩子', '。'],
            "Rina's parents have three children.",
            'Orang tua Rina punya tiga anak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '儿子',
          example: say(
            ['丽娜', '的', '爸爸', '妈妈', '有', '一', '个', '儿子', '。'],
            "Rina's parents have one son.",
            'Orang tua Rina punya satu putra.',
          ),
        },
        {
          kind: K.NewWord,
          word: '女儿',
          example: say(
            ['丽娜', '的', '爸爸', '妈妈', '有', '两', '个', '女儿', '。'],
            "Rina's parents have two daughters.",
            'Orang tua Rina punya dua putri.',
          ),
        },
        { kind: K.Listen, word: '女儿', options: ['女儿', '儿子', '二'] },
        {
          kind: K.NewWord,
          word: '男',
          example: say(['他', '是', '男', '老师', '。'], 'He is a male teacher.', 'Dia guru laki-laki.'),
        },
        {
          kind: K.NewWord,
          word: '女',
          example: say(['妈妈', '是', '女', '医生', '。'], 'Mum is a female doctor.', 'Ibu dokter perempuan.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['爸爸', '妈妈', '有', '一', '个', '儿子', '和', '两', '个', '女儿', '。'],
            'Mum and Dad have one son and two daughters.',
            'Ayah dan ibu punya satu putra dan dua putri.',
          ),
          distractors: ['二', '口'],
        },
        { kind: K.ChooseMeaning, word: '孩子', options: ['孩子', '学生', '朋友'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '有', '孩子', '吗', '？'], 'Do you have children?', 'Apakah kamu punya anak?'),
          options: [
            say(['没有', '，', '我', '是', '学生', '。'], 'No, I am a student.', 'Tidak, saya pelajar.'),
            say(['我', '叫', '丽娜', '。'], 'My name is Rina.', 'Nama saya Rina.'),
            say(['我', '想', '吃', '米饭', '。'], 'I would like to eat rice.', 'Saya ingin makan nasi.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '是', '谁', '？'], 'Who is this?', 'Ini siapa?'),
          options: [
            say(['这', '是', '我', '的', '茶', '。'], 'This is my tea.', 'Ini teh saya.'),
            say(
              ['这', '是', '我', '姐姐', '和', '她', '的', '儿子', '。'],
              'This is my older sister and her son.',
              'Ini kakak perempuan saya dan putranya.',
            ),
            say(['她', '很', '好', '。'], 'She is well.', 'Dia baik.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '的', '爸爸', '妈妈', '有', '三', '个', '孩子', '。'],
            "Rina's parents have three children.",
            'Orang tua Rina punya tiga anak.',
          ),
          distractors: ['口', '岁'],
        },
        { kind: K.Tone, word: '女', options: ['nǖ', 'nǘ', 'nǚ'] },
        { kind: K.Speak, sentence: say(['这', '是', '我', '的', '家人', '。'], 'This is my family.', 'Ini keluarga saya.') },
        { kind: K.Write, word: '男', char: '男' },
        { kind: K.Match, words: ['家人', '孩子', '儿子', '女儿', '男'] },
      ],
    },
    {
      id: 'hsk1-u15-l3',
      title: { en: 'Which school?', id: 'Sekolah mana?' },
      teaches: ['小学', '小学生', '中学', '中学生', '大学', '大学生'],
      exercises: [
        {
          kind: K.NewWord,
          word: '小学',
          example: say(
            ['这', '是', '弟弟', '的', '小学', '。'],
            "This is my younger brother's primary school.",
            'Ini SD adik laki-laki.',
          ),
        },
        {
          kind: K.NewWord,
          word: '小学生',
          example: say(
            ['丽娜', '的', '弟弟', '是', '小学生', '。'],
            "Rina's younger brother is a primary school pupil.",
            'Adik laki-laki Rina murid SD.',
          ),
        },
        {
          kind: K.NewWord,
          word: '中学',
          example: say(['这', '个', '中学', '很', '大', '。'], 'This secondary school is big.', 'Sekolah menengah ini besar.'),
        },
        {
          kind: K.NewWord,
          word: '中学生',
          example: say(
            ['她们', '都', '是', '中学生', '。'],
            'They are all secondary school students.',
            'Mereka semua siswa sekolah menengah.',
          ),
        },
        { kind: K.Listen, word: '中学', options: ['中学', '中国', '学校'] },
        {
          kind: K.NewWord,
          word: '大学',
          example: say(
            ['丽娜', '的', '大学', '在', '雅加达', '。'],
            "Rina's university is in Jakarta.",
            'Universitas Rina ada di Jakarta.',
          ),
        },
        {
          kind: K.NewWord,
          word: '大学生',
          example: say(['丽娜', '是', '大学生', '。'], 'Rina is a university student.', 'Rina mahasiswa.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '的', '弟弟', '是', '小学生', '。'],
            "Rina's younger brother is a primary school pupil.",
            'Adik laki-laki Rina murid SD.',
          ),
          distractors: ['中学生', '个'],
        },
        { kind: K.ChooseHanzi, word: '大学', options: ['大学', '小学', '中学'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '是', '大学生', '吗', '？'], 'Are you a university student?', 'Apakah kamu mahasiswa?'),
          options: [
            say(['是', '，', '我', '是', '大学生', '。'], 'Yes, I am a university student.', 'Ya, saya mahasiswa.'),
            say(['我', '在', '饭店', '。'], 'I am at the restaurant.', 'Saya di restoran.'),
            say(['我', '有', '一', '个', '弟弟', '。'], 'I have a younger brother.', 'Saya punya satu adik laki-laki.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '姐姐', '是', '中学生', '吗', '？'],
            'Is your older sister a secondary school student?',
            'Apakah kakak perempuanmu siswa sekolah menengah?',
          ),
          options: [
            say(['我', '是', '中国', '人', '。'], 'I am Chinese.', 'Saya orang Tiongkok.'),
            say(['她', '十', '九', '岁', '。'], 'She is 19.', 'Dia 19 tahun.'),
            say(['不', '是', '，', '她', '是', '医生', '。'], 'No, she is a doctor.', 'Bukan, dia dokter.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '和', '丽娜', '都', '是', '大学生', '。'],
            'Li Ming and Rina are both university students.',
            'Li Ming dan Rina sama-sama mahasiswa.',
          ),
          distractors: ['小学生', '也'],
        },
        { kind: K.Tone, word: '小学', options: ['xiǎoxué', 'xiāoxué', 'xiǎoxuě'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '是', '大学生', '，', '我', '弟弟', '是', '中学生', '。'],
            'I am a university student and my younger brother is a secondary school student.',
            'Saya mahasiswa, adik laki-laki saya siswa sekolah menengah.',
          ),
        },
        { kind: K.Write, word: '小学', char: '学' },
        { kind: K.Match, words: ['小学', '小学生', '中学', '中学生', '大学'] },
      ],
    },
    {
      id: 'hsk1-u15-l4',
      title: { en: 'Work and countries', id: 'Pekerjaan dan negara' },
      teaches: ['公司', '哪', '国', '先生', '女士'],
      exercises: [
        {
          kind: K.NewWord,
          word: '公司',
          example: say(['她', '在', '公司', '工作', '。'], 'She works at a company.', 'Dia bekerja di perusahaan.'),
        },
        {
          kind: K.NewWord,
          word: '哪',
          example: say(['你', '要', '哪', '个', '？'], 'Which one would you like?', 'Kamu mau yang mana?'),
        },
        {
          kind: K.NewWord,
          word: '国',
          example: say(['你', '是', '哪', '国', '人', '？'], 'Which country are you from?', 'Kamu orang mana?'),
        },
        { kind: K.NewWord, word: '先生', example: say(['先生', '，', '您', '好', '！'], 'Hello, sir!', 'Halo, Pak!') },
        {
          kind: K.NewWord,
          word: '女士',
          example: say(
            ['女士', '，', '您', '要', '喝', '什么', '？'],
            'What would you like to drink, madam?',
            'Ibu mau minum apa?',
          ),
        },
        { kind: K.Listen, word: '先生', options: ['先生', '学生', '医生'] },
        {
          kind: K.Build,
          sentence: say(['你', '是', '哪', '国', '人', '？'], 'Which country are you from?', 'Kamu orang mana?'),
          distractors: ['哪儿', '谁'],
        },
        { kind: K.ChooseMeaning, word: '女士', options: ['女士', '先生', '老师'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '是', '哪', '国', '人', '？'], 'Which country are you from?', 'Kamu orang mana?'),
          options: [
            say(['我', '是', '印度尼西亚', '人', '。'], 'I am Indonesian.', 'Saya orang Indonesia.'),
            say(['我', '在', '雅加达', '。'], 'I am in Jakarta.', 'Saya di Jakarta.'),
            say(['我', '十', '九', '岁', '。'], 'I am 19.', 'Saya 19 tahun.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '在', '哪儿', '工作', '？'], 'Where do you work?', 'Kamu bekerja di mana?'),
          options: [
            say(['我', '是', '中国', '人', '。'], 'I am Chinese.', 'Saya orang Tiongkok.'),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(['我', '在', '公司', '工作', '。'], 'I work at a company.', 'Saya bekerja di perusahaan.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['先生', '，', '您', '是', '哪', '国', '人', '？'],
            'Which country are you from, sir?',
            'Bapak orang mana?',
          ),
          distractors: ['哪儿', '吗'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '姐姐', '在', '公司', '工作', '。'],
            'My older sister works at a company.',
            'Kakak perempuan saya bekerja di perusahaan.',
          ),
          distractors: ['是', '哪'],
        },
        { kind: K.Tone, word: '国', options: ['guō', 'guó', 'guǒ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['女士', '，', '您', '要', '喝', '茶', '吗', '？'],
            'Would you like some tea, madam?',
            'Ibu mau minum teh?',
          ),
        },
        { kind: K.Write, word: '国', char: '国' },
        { kind: K.Match, words: ['公司', '国', '哪', '先生', '女士'] },
      ],
    },
    {
      id: 'hsk1-u15-l5',
      title: { en: 'Friends', id: 'Teman' },
      teaches: ['小朋友', '男朋友', '女朋友'],
      exercises: [
        {
          kind: K.NewWord,
          word: '小朋友',
          example: say(['小朋友', '，', '你', '几', '岁', '？'], 'How old are you, little one?', 'Adik kecil, umurmu berapa?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 1〕 The prefix 小—', id: '〔一级 1〕 Awalan 小—' },
            pattern: '小 + word',
            rule: {
              en: 'At the front of a word, 小 often means little or young: 小朋友 is a kid (and the friendly way adults talk to children), 小学 is primary school. Before a surname, 小 makes a friendly name for a younger friend or colleague.',
              id: 'Di depan kata, 小 sering berarti kecil atau muda: 小朋友 adalah anak kecil (dan sapaan ramah orang dewasa kepada anak-anak), 小学 adalah sekolah dasar. Di depan nama keluarga, 小 menjadi panggilan akrab untuk teman atau rekan yang lebih muda.',
            },
            examples: [
              say(['小朋友', '，', '你', '好', '！'], 'Hello, little one!', 'Halo, adik kecil!'),
              say(
                ['我', '弟弟', '是', '小学生', '。'],
                'My younger brother is a primary school pupil.',
                'Adik laki-laki saya murid SD.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '男朋友',
          example: say(['她', '有', '男朋友', '吗', '？'], 'Does she have a boyfriend?', 'Apakah dia punya pacar?'),
        },
        {
          kind: K.NewWord,
          word: '女朋友',
          example: say(['他', '没有', '女朋友', '。'], "He doesn't have a girlfriend.", 'Dia tidak punya pacar.'),
        },
        { kind: K.Listen, word: '小朋友', options: ['小朋友', '朋友', '小学'] },
        { kind: K.ChooseHanzi, word: '男朋友', options: ['男朋友', '女朋友', '小朋友'] },
        {
          kind: K.Build,
          sentence: say(
            ['小朋友', '，', '你', '叫', '什么', '名字', '？'],
            "What's your name, little one?",
            'Adik kecil, siapa namamu?',
          ),
          distractors: ['谁', '哪'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '有', '女朋友', '吗', '？'], 'Do you have a girlfriend?', 'Apakah kamu punya pacar?'),
          options: [
            say(['我', '的', '朋友', '是', '中国', '人', '。'], 'My friend is Chinese.', 'Teman saya orang Tiongkok.'),
            say(['没有', '，', '你', '呢', '？'], 'No. What about you?', 'Tidak. Kamu?'),
            say(['我', '在', '饭店', '。'], 'I am at the restaurant.', 'Saya di restoran.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['那', '个', '小朋友', '是', '谁', '？'], 'Who is that kid?', 'Anak kecil itu siapa?'),
          options: [
            say(['他', '是', '我', '弟弟', '。'], 'He is my younger brother.', 'Dia adik laki-laki saya.'),
            say(['她', '是', '我', '妈妈', '。'], 'She is my mum.', 'Dia ibu saya.'),
            say(['我', '要', '一', '杯', '茶', '。'], "I'll have a cup of tea.", 'Saya pesan secangkir teh.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '的', '男朋友', '是', '中国', '人', '。'],
            'Her boyfriend is Chinese.',
            'Pacarnya orang Tiongkok.',
          ),
          distractors: ['女朋友', '吗'],
        },
        { kind: K.Tone, word: '男', options: ['nān', 'nán', 'nǎn'] },
        {
          kind: K.Speak,
          sentence: say(['小朋友', '，', '你', '几', '岁', '？'], 'How old are you, little one?', 'Adik kecil, umurmu berapa?'),
        },
        { kind: K.Write, word: '男朋友', char: '友' },
        { kind: K.Match, words: ['小朋友', '男朋友', '女朋友', '先生', '孩子'] },
      ],
    },
    {
      id: 'hsk1-u15-l6',
      title: { en: 'These, those, some', id: 'Ini, itu, sebagian' },
      teaches: ['这些', '那些', '哪些', '些', '有的', '有些'],
      exercises: [
        {
          kind: K.NewWord,
          word: '这些',
          example: say(['这些', '是', '我', '的', '朋友', '。'], 'These are my friends.', 'Ini teman-teman saya.'),
        },
        {
          kind: K.NewWord,
          word: '那些',
          example: say(['那些', '人', '是', '谁', '？'], 'Who are those people?', 'Orang-orang itu siapa?'),
        },
        {
          kind: K.NewWord,
          word: '哪些',
          example: say(
            ['哪些', '人', '是', '你', '的', '朋友', '？'],
            'Which people are your friends?',
            'Yang mana saja temanmu?',
          ),
        },
        {
          kind: K.NewWord,
          word: '些',
          example: say(
            ['丽娜', '想', '买', '些', '水果', '。'],
            'Rina wants to buy some fruit.',
            'Rina ingin membeli beberapa buah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '有的',
          example: say(
            ['有的', '学生', '是', '中国', '人', '，', '有的', '是', '印度尼西亚', '人', '。'],
            'Some of the students are Chinese, and some are Indonesian.',
            'Sebagian pelajar orang Tiongkok, sebagian orang Indonesia.',
          ),
        },
        {
          kind: K.NewWord,
          word: '有些',
          example: say(
            ['有些', '人', '不', '喜欢', '喝', '茶', '。'],
            "Some people don't like drinking tea.",
            'Ada orang yang tidak suka minum teh.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 10〕 这些, 那些, 有的, 有些', id: '〔一级 10〕 这些, 那些, 有的, 有些' },
            pattern: '这些 / 那些 / 哪些 + noun · 有的…，有的…',
            rule: {
              en: '些 makes 这, 那 and 哪 plural: 这些人 these people. Do not add 个 after 些. 有的 picks out part of a group, and often comes twice to split it: 有的…，有的…. 有些 means "some" and goes before the noun: 有些人.',
              id: '些 membuat 这, 那 dan 哪 menjadi jamak: 这些人 orang-orang ini. Jangan tambahkan 个 setelah 些. 有的 menunjuk sebagian dari kelompok, dan sering dipakai dua kali untuk membaginya: 有的…，有的…. 有些 berarti "beberapa/ada yang" dan diletakkan sebelum kata benda: 有些人.',
            },
            examples: [
              say(['这些', '是', '我', '的', '家人', '。'], 'These are my family.', 'Ini keluarga saya.'),
              say(
                ['那些', '学生', '都', '是', '中国', '人', '。'],
                'Those students are all Chinese.',
                'Pelajar-pelajar itu semuanya orang Tiongkok.',
              ),
              say(
                ['有的', '人', '喜欢', '喝', '茶', '，', '有的', '人', '喜欢', '喝', '水', '。'],
                'Some people like tea, and some like water.',
                'Sebagian orang suka teh, sebagian suka air.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '有些', options: ['有些', '有的', '一些'] },
        {
          kind: K.Build,
          sentence: say(['那些', '人', '是', '谁', '？'], 'Who are those people?', 'Orang-orang itu siapa?'),
          distractors: ['这', '吗'],
        },
        { kind: K.ChooseMeaning, word: '有的', options: ['有的', '这些', '哪些'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['这些', '人', '是', '你', '的', '朋友', '吗', '？'],
            'Are these people your friends?',
            'Apakah orang-orang ini temanmu?',
          ),
          options: [
            say(['我', '十', '九', '岁', '。'], 'I am 19.', 'Saya 19 tahun.'),
            say(['那', '是', '茶', '。'], 'That is tea.', 'Itu teh.'),
            say(
              ['是', '，', '他们', '都', '是', '我', '的', '朋友', '。'],
              'Yes, they are all my friends.',
              'Ya, mereka semua teman saya.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喜欢', '哪些', '菜', '？'], 'Which dishes do you like?', 'Kamu suka masakan yang mana saja?'),
          options: [
            say(['我', '喜欢', '中国', '菜', '。'], 'I like Chinese food.', 'Saya suka masakan Tiongkok.'),
            say(['我', '不', '想', '去', '。'], "I don't want to go.", 'Saya tidak ingin pergi.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['有的', '人', '喜欢', '喝', '茶', '，', '有的', '人', '喜欢', '喝', '水', '。'],
            'Some people like tea, and some like water.',
            'Sebagian orang suka teh, sebagian suka air.',
          ),
          distractors: ['有些', '都'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['有些', '人', '住', '在', '学校', '。'],
            'Some people live at the school.',
            'Ada orang yang tinggal di sekolah.',
          ),
          distractors: ['个', '哪'],
        },
        { kind: K.Tone, word: '些', options: ['xiē', 'xié', 'xiè'] },
        {
          kind: K.Speak,
          sentence: say(['这些', '都', '是', '我', '的', '朋友', '。'], 'These are all my friends.', 'Ini semua teman saya.'),
        },
        { kind: K.Write, word: '些', char: '些' },
        { kind: K.Match, words: ['这些', '那些', '哪些', '有的', '有些'] },
      ],
    },
    {
      id: 'hsk1-u15-review',
      title: { en: 'People review', id: 'Ulasan orang-orang' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '公司', options: ['公司', '工作', '中国'] },
        {
          kind: K.Build,
          sentence: say(['我们', '都', '是', '大学生', '。'], 'We are all university students.', 'Kami semua mahasiswa.'),
          distractors: ['你们', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['那些', '小朋友', '是', '谁', '？'], 'Who are those kids?', 'Anak-anak itu siapa?'),
          options: [
            say(
              ['他们', '是', '我', '弟弟', '的', '朋友', '。'],
              "They are my younger brother's friends.",
              'Mereka teman adik laki-laki saya.',
            ),
            say(['她', '是', '我', '的', '老师', '。'], 'She is my teacher.', 'Dia guru saya.'),
            say(['我们', '在', '学校', '。'], 'We are at school.', 'Kami di sekolah.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '女士', options: ['女士', '先生', '女儿'] },
        {
          kind: K.Build,
          sentence: say(
            ['他们', '是', '中学生', '，', '她们', '是', '大学生', '。'],
            'They (the boys) are secondary school students, and they (the girls) are university students.',
            'Mereka (laki-laki) siswa sekolah menengah, mereka (perempuan) mahasiswa.',
          ),
          distractors: ['我们', '你们'],
        },
        { kind: K.Tone, word: '孩子', options: ['háizi', 'hǎizi', 'hàizi'] },
        { kind: K.ChooseMeaning, word: '中学生', options: ['中学生', '小学生', '大学生'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '家', '谁', '是', '医生', '？'],
            'Who in your family is a doctor?',
            'Siapa di keluargamu yang dokter?',
          ),
          options: [
            say(['我', '妈妈', '很', '好', '。'], 'My mum is well.', 'Ibu saya baik.'),
            say(['我', '妈妈', '是', '医生', '。'], 'My mum is a doctor.', 'Ibu saya dokter.'),
            say(['我', '家', '在', '雅加达', '。'], 'My home is in Jakarta.', 'Rumah saya di Jakarta.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['小朋友', '，', '你', '是', '哪', '国', '人', '？'],
            'Which country are you from, little one?',
            'Adik kecil, kamu orang mana?',
          ),
          distractors: ['哪儿', '谁'],
        },
        { kind: K.Listen, word: '你们', options: ['你们', '我们', '男'] },
        { kind: K.ChooseMeaning, word: '有些', options: ['有些', '那些', '这些'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这些', '是', '我', '的', '家人', '和', '朋友', '。'],
            'These are my family and friends.',
            'Ini keluarga dan teman-teman saya.',
          ),
        },
        { kind: K.Write, word: '我们', char: '们' },
        { kind: K.Match, words: ['谁', '家人', '公司', '大学生', '有的'] },
      ],
    },
  ],
};
