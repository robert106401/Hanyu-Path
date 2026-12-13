import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT17 teaches words for people (family, men and women, children, polite
 * titles), plural 们, asking 谁, introducing people and 这些/那些/哪些. Story:
 * before her birthday party, Rina introduces her family and friends. All text
 * is original.
 */
export const HSK1_UNIT17: Unit = {
  id: 'hsk1-u17',
  level: 1,
  title: { en: 'People', id: 'Orang-orang' },
  scene: {
    en: 'Ask who someone is, talk about family and friends, and introduce people',
    id: 'Menanyakan siapa seseorang, membicarakan keluarga dan teman, dan memperkenalkan orang',
  },
  emblem: '谁',
  lessons: [
    {
      id: 'hsk1-u17-l1',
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
            title: { en: '们: more than one person', id: '们: lebih dari satu orang' },
            pattern: '我 / 你 / 他 / 她 + 们',
            rule: {
              en: 'Add 们 to 我, 你, 他 or 她 to talk about more than one person. 他们 is for men or a mixed group, 她们 only for women; both sound the same. Do not add 们 after a number: 两个学生, not 两个学生们.',
              id: 'Tambahkan 们 pada 我, 你, 他 atau 她 untuk lebih dari satu orang. 他们 untuk laki-laki atau kelompok campuran, 她们 hanya untuk perempuan; bunyinya sama. Jangan tambahkan 们 setelah angka: 两个学生, bukan 两个学生们.',
            },
            examples: [
              say(['我们', '是', '朋友', '。'], 'We are friends.', 'Kami berteman.'),
              say(['他们', '都', '在', '学校', '。'], 'They are all at school.', 'Mereka semua di sekolah.'),
              say(['你们', '好', '！'], 'Hello, everyone!', 'Halo, semuanya!'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '谁: asking who', id: '谁: menanyakan siapa' },
            pattern: '… 是谁？ · 谁 + verb …？',
            rule: {
              en: 'Put 谁 exactly where the person in the answer will go, and do not add 吗. 她是谁？ → 她是我的老师。 Many speakers say shéi; shuí is also correct.',
              id: 'Letakkan 谁 tepat di posisi orang dalam jawaban, dan jangan tambahkan 吗. 她是谁？ → 她是我的老师。 Banyak orang mengucapkan shéi; shuí juga benar.',
            },
            examples: [
              say(['她', '是', '谁', '？'], 'Who is she?', 'Dia siapa?'),
              say(['谁', '是', '你', '的', '老师', '？'], 'Who is your teacher?', 'Siapa gurumu?'),
              say(['谁', '想', '喝', '茶', '？'], 'Who would like some tea?', 'Siapa yang ingin minum teh?'),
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
      id: 'hsk1-u17-l2',
      title: { en: "Rina's family", id: 'Keluarga Rina' },
      teaches: ['家人', '家里', '爷爷', '奶奶', '儿子', '女儿'],
      exercises: [
        {
          kind: K.NewWord,
          word: '家人',
          example: say(['这', '是', '丽娜', '的', '家人', '。'], "This is Rina's family.", 'Ini keluarga Rina.'),
        },
        {
          kind: K.NewWord,
          word: '家里',
          example: say(
            ['丽娜', '家里', '有', '五', '口', '人', '。'],
            "There are five people in Rina's family.",
            'Keluarga Rina ada lima orang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '爷爷',
          example: say(
            ['李明', '的', '爷爷', '今年', '八', '十', '岁', '。'],
            "Li Ming's grandpa is 80 this year.",
            'Kakek Li Ming tahun ini 80 tahun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '奶奶',
          example: say(['奶奶', '喜欢', '喝', '茶', '。'], 'Grandma likes drinking tea.', 'Nenek suka minum teh.'),
        },
        { kind: K.Listen, word: '奶奶', options: ['奶奶', '妈妈', '爷爷'] },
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
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '家里', '有', '五', '口', '人', '。'],
            "There are five people in Rina's family.",
            'Keluarga Rina ada lima orang.',
          ),
          distractors: ['个', '是'],
        },
        { kind: K.ChooseHanzi, word: '女儿', options: ['女儿', '儿子', '奶奶'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '家里', '有', '几', '口', '人', '？'],
            'How many people are there in your family?',
            'Keluargamu ada berapa orang?',
          ),
          options: [
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(['我', '在', '学校', '。'], 'I am at school.', 'Saya di sekolah.'),
            say(
              ['我', '家里', '有', '四', '口', '人', '。'],
              'There are four people in my family.',
              'Keluarga saya ada empat orang.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '是', '谁', '？'], 'Who is this?', 'Ini siapa?'),
          options: [
            say(['这', '是', '我', '奶奶', '。'], 'This is my grandma.', 'Ini nenek saya.'),
            say(['这', '是', '我', '的', '茶', '。'], 'This is my tea.', 'Ini teh saya.'),
            say(['她', '很', '好', '。'], 'She is well.', 'Dia baik.'),
          ],
          answer: 0,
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
        { kind: K.Tone, word: '爷爷', options: ['yēye', 'yéye', 'yěye'] },
        { kind: K.Speak, sentence: say(['这', '是', '我', '的', '家人', '。'], 'This is my family.', 'Ini keluarga saya.') },
        { kind: K.Write, word: '爷爷', char: '爷' },
        { kind: K.Match, words: ['家人', '爷爷', '奶奶', '儿子', '女儿'] },
      ],
    },
    {
      id: 'hsk1-u17-l3',
      title: { en: 'Boys and girls', id: 'Laki-laki dan perempuan' },
      teaches: ['男', '女', '孩子', '男孩儿', '女孩儿', '小孩儿'],
      exercises: [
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
        { kind: K.Listen, word: '男', options: ['男', '那', '哪儿'] },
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
          word: '男孩儿',
          example: say(
            ['那', '个', '男孩儿', '是', '丽娜', '的', '弟弟', '。'],
            "That boy is Rina's younger brother.",
            'Anak laki-laki itu adik Rina.',
          ),
        },
        {
          kind: K.NewWord,
          word: '女孩儿',
          example: say(
            ['这', '个', '女孩儿', '叫', '丽娜', '。'],
            'This girl is called Rina.',
            'Anak perempuan ini bernama Rina.',
          ),
        },
        {
          kind: K.NewWord,
          word: '小孩儿',
          example: say(['小孩儿', '喜欢', '吃', '水果', '。'], 'Little kids like eating fruit.', 'Anak kecil suka makan buah.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['那', '个', '男孩儿', '是', '丽娜', '的', '弟弟', '。'],
            "That boy is Rina's younger brother.",
            'Anak laki-laki itu adik Rina.',
          ),
          distractors: ['女孩儿', '哪儿'],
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
          prompt: say(['那', '个', '女孩儿', '是', '谁', '？'], 'Who is that girl?', 'Anak perempuan itu siapa?'),
          options: [
            say(['她', '在', '学校', '。'], 'She is at school.', 'Dia di sekolah.'),
            say(['她', '是', '我', '妹妹', '。'], 'She is my younger sister.', 'Dia adik perempuan saya.'),
            say(['他', '是', '我', '弟弟', '。'], 'He is my younger brother.', 'Dia adik laki-laki saya.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '女', options: ['nǖ', 'nǘ', 'nǚ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['丽娜', '家里', '有', '三', '个', '孩子', '。'],
            "There are three children in Rina's family.",
            'Di keluarga Rina ada tiga anak.',
          ),
        },
        { kind: K.Write, word: '男', char: '男' },
        { kind: K.Match, words: ['男', '女', '孩子', '男孩儿', '小孩儿'] },
      ],
    },
    {
      id: 'hsk1-u17-l4',
      title: { en: 'Let me introduce', id: 'Saya perkenalkan' },
      teaches: ['介绍', '男生', '女生', '小朋友', '老人', '老'],
      exercises: [
        {
          kind: K.NewWord,
          word: '介绍',
          example: say(
            ['丽娜', '介绍', '她', '的', '家人', '。'],
            'Rina introduces her family.',
            'Rina memperkenalkan keluarganya.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Introducing people with 介绍', id: 'Memperkenalkan orang dengan 介绍' },
            pattern: 'who + 介绍 + person · 这是 + person',
            rule: {
              en: 'The person you introduce comes straight after 介绍. Then present each one with 这是 + name or family word, and the others answer 你好 or 认识你很高兴.',
              id: 'Orang yang diperkenalkan langsung diletakkan setelah 介绍. Lalu sebutkan satu per satu dengan 这是 + nama atau sebutan keluarga, dan yang lain menjawab 你好 atau 认识你很高兴.',
            },
            examples: [
              say(
                ['丽娜', '介绍', '她', '的', '朋友', '。'],
                'Rina introduces her friends.',
                'Rina memperkenalkan teman-temannya.',
              ),
              say(
                ['我', '介绍', '我', '的', '朋友', '，', '他', '叫', '李明', '。'],
                'Let me introduce my friend. His name is Li Ming.',
                'Saya perkenalkan teman saya. Namanya Li Ming.',
              ),
            ],
          },
        },
        { kind: K.NewWord, word: '男生', example: say(['李明', '是', '男生', '。'], 'Li Ming is a guy.', 'Li Ming laki-laki.') },
        { kind: K.NewWord, word: '女生', example: say(['丽娜', '是', '女生', '。'], 'Rina is a girl.', 'Rina perempuan.') },
        { kind: K.Listen, word: '老', options: ['老', '好', '六'] },
        {
          kind: K.NewWord,
          word: '小朋友',
          example: say(['小朋友', '，', '你', '几', '岁', '？'], 'How old are you, little one?', 'Adik kecil, umurmu berapa?'),
        },
        {
          kind: K.NewWord,
          word: '老人',
          example: say(
            ['爷爷', '奶奶', '都', '是', '老人', '。'],
            'Grandpa and Grandma are both elderly.',
            'Kakek dan nenek sudah lansia.',
          ),
        },
        {
          kind: K.NewWord,
          word: '老',
          example: say(
            ['他', '不', '老', '，', '他', '五', '十', '岁', '。'],
            'He is not old. He is 50.',
            'Dia tidak tua. Dia 50 tahun.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '介绍', '她', '的', '家人', '。'],
            'Rina introduces her family.',
            'Rina memperkenalkan keluarganya.',
          ),
          distractors: ['谁', '哪儿'],
        },
        { kind: K.ChooseMeaning, word: '小朋友', options: ['小朋友', '老人', '老师'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '认识', '李明', '吗', '？'], 'Do you know Li Ming?', 'Apakah kamu kenal Li Ming?'),
          options: [
            say(['认识', '，', '他', '是', '我', '的', '朋友', '。'], 'Yes, he is my friend.', 'Kenal, dia teman saya.'),
            say(['认识', '，', '他', '是', '女生', '。'], 'Yes, he is a girl.', 'Kenal, dia perempuan.'),
            say(['我', '喜欢', '吃', '米饭', '。'], 'I like eating rice.', 'Saya suka makan nasi.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['爷爷', '奶奶', '都', '是', '老人', '。'],
            'Grandpa and Grandma are both elderly.',
            'Kakek dan nenek sudah lansia.',
          ),
          distractors: ['小', '很'],
        },
        { kind: K.Tone, word: '介绍', options: ['jièshào', 'jiēshāo', 'jièshǎo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '介绍', '我', '的', '朋友', '，', '他', '叫', '李明', '。'],
            'Let me introduce my friend. His name is Li Ming.',
            'Saya perkenalkan teman saya. Namanya Li Ming.',
          ),
        },
        { kind: K.Write, word: '老', char: '老' },
        { kind: K.Match, words: ['介绍', '男生', '女生', '小朋友', '老人'] },
      ],
    },
    {
      id: 'hsk1-u17-l5',
      title: { en: 'Mr. and Miss', id: 'Bapak dan Nona' },
      teaches: ['先生', '小姐', '男人', '女人', '男朋友', '女朋友'],
      exercises: [
        { kind: K.NewWord, word: '先生', example: say(['先生', '，', '您', '好', '！'], 'Hello, sir!', 'Halo, Pak!') },
        {
          kind: K.NewWord,
          word: '小姐',
          example: say(
            ['小姐', '，', '您', '要', '喝', '什么', '？'],
            'What would you like to drink, miss?',
            'Nona mau minum apa?',
          ),
        },
        { kind: K.Listen, word: '先生', options: ['先生', '学生', '医生'] },
        {
          kind: K.NewWord,
          word: '男人',
          example: say(['那', '个', '男人', '是', '医生', '。'], 'That man is a doctor.', 'Pria itu dokter.'),
        },
        {
          kind: K.NewWord,
          word: '女人',
          example: say(
            ['那', '个', '女人', '是', '丽娜', '的', '妈妈', '。'],
            "That woman is Rina's mum.",
            'Wanita itu ibu Rina.',
          ),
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
        {
          kind: K.Build,
          sentence: say(
            ['先生', '，', '您', '要', '喝', '什么', '？'],
            'What would you like to drink, sir?',
            'Bapak mau minum apa?',
          ),
          distractors: ['你们', '哪儿'],
        },
        { kind: K.ChooseHanzi, word: '小姐', options: ['小姐', '姐姐', '小朋友'] },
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
          prompt: say(['那', '个', '男人', '是', '谁', '？'], 'Who is that man?', 'Pria itu siapa?'),
          options: [
            say(['他', '是', '我', '爸爸', '。'], 'He is my dad.', 'Dia ayah saya.'),
            say(['她', '是', '我', '妈妈', '。'], 'She is my mum.', 'Dia ibu saya.'),
            say(['他', '在', '家', '。'], 'He is at home.', 'Dia di rumah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['那', '个', '女人', '是', '丽娜', '的', '妈妈', '。'],
            "That woman is Rina's mum.",
            'Wanita itu ibu Rina.',
          ),
          distractors: ['男人', '谁'],
        },
        { kind: K.Tone, word: '先生', options: ['xiānsheng', 'xiánsheng', 'xiǎnsheng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['小姐', '，', '您', '要', '喝', '茶', '吗', '？'],
            'Would you like some tea, miss?',
            'Nona mau minum teh?',
          ),
        },
        { kind: K.Write, word: '先生', char: '先' },
        { kind: K.Match, words: ['先生', '小姐', '男人', '女人', '男朋友'] },
      ],
    },
    {
      id: 'hsk1-u17-l6',
      title: { en: 'These and those', id: 'Yang ini dan yang itu' },
      teaches: ['这些', '那些', '哪', '哪些', '别人'],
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
          word: '哪',
          example: say(['你', '要', '哪', '个', '？'], 'Which one would you like?', 'Kamu mau yang mana?'),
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
          word: '别人',
          example: say(['这', '是', '别人', '的', '茶', '。'], "This is someone else's tea.", 'Ini teh orang lain.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '这些, 那些, 哪些: more than one', id: '这些, 那些, 哪些: lebih dari satu' },
            pattern: '这些 / 那些 / 哪些 + (noun)',
            rule: {
              en: 'Add 些 to 这, 那 or 哪 to point at more than one thing or person. Do not use 个 with 些: say 这些人, not 这些个人. For just one, use 个: 这个, 那个, 哪个.',
              id: 'Tambahkan 些 pada 这, 那 atau 哪 untuk menunjuk lebih dari satu benda atau orang. Jangan pakai 个 dengan 些: katakan 这些人, bukan 这些个人. Untuk satu saja, pakai 个: 这个, 那个, 哪个.',
            },
            examples: [
              say(['这些', '是', '我', '的', '家人', '。'], 'These are my family.', 'Ini keluarga saya.'),
              say(
                ['那些', '学生', '都', '是', '中国', '人', '。'],
                'Those students are all Chinese.',
                'Pelajar-pelajar itu semuanya orang Tiongkok.',
              ),
              say(['你', '喜欢', '哪些', '菜', '？'], 'Which dishes do you like?', 'Kamu suka masakan yang mana saja?'),
            ],
          },
        },
        { kind: K.Listen, word: '哪', options: ['哪', '那', '男'] },
        {
          kind: K.Build,
          sentence: say(['那些', '人', '是', '谁', '？'], 'Who are those people?', 'Orang-orang itu siapa?'),
          distractors: ['这', '吗'],
        },
        { kind: K.ChooseMeaning, word: '别人', options: ['别人', '家人', '老人'] },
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
          prompt: say(
            ['你', '想', '吃', '哪', '个', '菜', '？'],
            'Which dish would you like to eat?',
            'Kamu ingin makan masakan yang mana?',
          ),
          options: [
            say(['我', '想', '吃', '这', '个', '。'], 'I would like this one.', 'Saya ingin yang ini.'),
            say(['我', '不', '想', '去', '。'], "I don't want to go.", 'Saya tidak ingin pergi.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['你', '喜欢', '哪些', '菜', '？'], 'Which dishes do you like?', 'Kamu suka masakan yang mana saja?'),
          distractors: ['谁', '哪儿'],
        },
        { kind: K.Tone, word: '别人', options: ['biérén', 'biērén', 'bièrén'] },
        {
          kind: K.Speak,
          sentence: say(['这些', '都', '是', '我', '的', '朋友', '。'], 'These are all my friends.', 'Ini semua teman saya.'),
        },
        { kind: K.Write, word: '这些', char: '些' },
        { kind: K.Match, words: ['这些', '那些', '哪些', '哪', '别人'] },
      ],
    },
    {
      id: 'hsk1-u17-review',
      title: { en: 'People review', id: 'Ulasan orang-orang' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '女儿', options: ['女儿', '儿子', '二'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '介绍', '我', '的', '家人', '，', '这', '是', '我', '奶奶', '。'],
            'Let me introduce my family. This is my grandma.',
            'Saya perkenalkan keluarga saya. Ini nenek saya.',
          ),
          distractors: ['谁', '那些'],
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
        { kind: K.ChooseHanzi, word: '男朋友', options: ['男朋友', '女朋友', '小朋友'] },
        {
          kind: K.Build,
          sentence: say(
            ['他们', '都', '是', '男生', '，', '她们', '都', '是', '女生', '。'],
            'They are all guys, and they are all girls.',
            'Mereka semua laki-laki, dan mereka semua perempuan.',
          ),
          distractors: ['我们', '你们'],
        },
        { kind: K.Tone, word: '孩子', options: ['háizi', 'hǎizi', 'hàizi'] },
        { kind: K.ChooseMeaning, word: '老', options: ['老', '小', '大'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '家里', '谁', '是', '医生', '？'],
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
            ['小朋友', '，', '你', '叫', '什么', '名字', '？'],
            "What's your name, little one?",
            'Adik kecil, siapa namamu?',
          ),
          distractors: ['谁', '哪'],
        },
        { kind: K.Listen, word: '小姐', options: ['小姐', '小孩儿', '姐姐'] },
        { kind: K.ChooseMeaning, word: '女孩儿', options: ['女孩儿', '男孩儿', '女人'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这些', '是', '我', '的', '家人', '和', '朋友', '。'],
            'These are my family and friends.',
            'Ini keluarga dan teman-teman saya.',
          ),
        },
        { kind: K.Write, word: '我们', char: '们' },
        { kind: K.Match, words: ['谁', '家人', '孩子', '先生', '这些'] },
      ],
    },
  ],
};
