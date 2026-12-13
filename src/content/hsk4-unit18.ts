import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT18 is about friendship and love: a romantic film, then a
 * misunderstanding between Li Ming and Rina that ends with an apology and a
 * stronger friendship (they stay good friends, never a couple). It uses 2025
 * levels 1–3 and this unit's level-4 words only. Grammar: 〔四级 254〕故意、
 * 互相、相互 and 〔四级 297〕难道……吗？. All text is original.
 */
export const HSK4_UNIT18: Unit = {
  id: 'hsk4-u18',
  level: 4,
  title: { en: 'Friendship & love', id: 'Persahabatan & cinta' },
  scene: {
    en: 'A romantic film, a misunderstanding, and two friends who make up',
    id: 'Film romantis, salah paham, dan dua sahabat yang berbaikan',
  },
  emblem: '友情',
  lessons: [
    {
      id: 'hsk4-u18-l1',
      title: { en: 'A romantic film', id: 'Film romantis' },
      teaches: ['爱情', '浪漫', '约会', '幸福', '一生', '永远'],
      exercises: [
        {
          kind: K.NewWord,
          word: '爱情',
          example: say(['这', '个', '电影', '讲', '的', '是', '爱情', '。'], 'This film is about love.', 'Film ini tentang cinta.'),
        },
        {
          kind: K.NewWord,
          word: '浪漫',
          example: say(['电影', '里', '的', '故事', '很', '浪漫', '。'], 'The story in the film is very romantic.', 'Cerita di film itu sangat romantis.'),
        },
        { kind: K.ChooseMeaning, word: '浪漫', options: ['浪漫', '爱情', '永远'] },
        {
          kind: K.NewWord,
          word: '约会',
          example: say(
            ['他们', '第', '一', '次', '约会', '是', '在', '公园', '。'],
            'Their first date was in a park.',
            'Kencan pertama mereka di taman.',
          ),
        },
        { kind: K.Listen, word: '约会', options: ['约会', '一会儿', '机会'] },
        {
          kind: K.NewWord,
          word: '幸福',
          example: say(
            ['最后', '他们', '结婚', '了', '，', '过', '得', '很', '幸福', '。'],
            'In the end they got married and lived happily.',
            'Akhirnya mereka menikah dan hidup bahagia.',
          ),
        },
        {
          kind: K.NewWord,
          word: '一生',
          example: say(['他', '一生', '只', '爱', '她', '一', '个', '人', '。'], 'All his life he loved only her.', 'Seumur hidup dia hanya mencintai dia seorang.'),
        },
        {
          kind: K.NewWord,
          word: '永远',
          example: say(['我们', '永远', '是', '好', '朋友', '。'], 'We will always be good friends.', 'Kita akan selamanya bersahabat.'),
        },
        { kind: K.ChooseMeaning, word: '幸福', options: ['幸福', '一生', '约会'] },
        {
          kind: K.Build,
          sentence: say(['我们', '永远', '是', '好', '朋友', '。'], 'We will always be good friends.', 'Kita akan selamanya bersahabat.'),
          distractors: ['吗', '呢'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '个', '电影', '怎么样', '？'], 'How was the film?', 'Bagaimana filmnya?'),
          options: [
            say(['很', '浪漫', '，', '我', '很', '喜欢', '。'], 'Very romantic. I loved it.', 'Romantis sekali, saya suka.'),
            say(['他们', '在', '公园', '。'], "They're in the park.", 'Mereka di taman.'),
            say(['我', '一生', '都', '在', '北京', '。'], "I've been in Beijing all my life.", 'Seumur hidup saya di Beijing.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '永远', options: ['yǒngyuǎn', 'yóngyuǎn', 'yǒngyuán'] },
        {
          kind: K.Speak,
          sentence: say(
            ['最后', '他们', '结婚', '了', '，', '过', '得', '很', '幸福', '。'],
            'In the end they got married and lived happily.',
            'Akhirnya mereka menikah dan hidup bahagia.',
          ),
        },
        { kind: K.Write, word: '永远', char: '永' },
        { kind: K.Match, words: ['爱情', '浪漫', '约会', '幸福', '永远'] },
      ],
    },
    {
      id: 'hsk4-u18-l2',
      title: { en: 'Feelings and moods', id: 'Perasaan dan suasana hati' },
      teaches: ['友情', '感情', '心', '内心', '心情', '爱心'],
      exercises: [
        {
          kind: K.NewWord,
          word: '友情',
          example: say(['丽娜', '觉得', '友情', '很', '重要', '。'], 'Rina thinks friendship is very important.', 'Rina merasa persahabatan itu sangat penting.'),
        },
        {
          kind: K.NewWord,
          word: '感情',
          example: say(
            ['他们', '两', '个', '人', '的', '感情', '很', '好', '。'],
            'The two of them are very close.',
            'Hubungan mereka berdua sangat dekat.',
          ),
        },
        { kind: K.ChooseMeaning, word: '友情', options: ['友情', '爱情', '心情'] },
        {
          kind: K.NewWord,
          word: '心',
          example: say(['她', '的', '心', '很', '好', '，', '常常', '帮助', '别人', '。'], 'She has a kind heart and often helps others.', 'Hatinya baik, dia sering membantu orang lain.'),
        },
        {
          kind: K.NewWord,
          word: '内心',
          example: say(
            ['他', '内心', '很', '难过', '，', '可是', '没有', '说', '。'],
            'Deep inside he was upset, but he said nothing.',
            'Di lubuk hatinya dia sedih, tapi dia tidak bilang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '心情',
          example: say(
            ['今天', '天气', '很', '好', '，', '我', '的', '心情', '也', '很', '好', '。'],
            "The weather is great today, and so is my mood.",
            'Hari ini cuacanya bagus, suasana hati saya juga bagus.',
          ),
        },
        { kind: K.Listen, word: '心情', options: ['心情', '新年', '信'] },
        {
          kind: K.NewWord,
          word: '爱心',
          example: say(['王', '老师', '是', '一', '个', '有', '爱心', '的', '人', '。'], 'Teacher Wang is a caring person.', 'Guru Wang adalah orang yang penuh kasih sayang.'),
        },
        {
          kind: K.Build,
          sentence: say(['我', '今天', '心情', '很', '好', '。'], "I'm in a good mood today.", 'Hari ini suasana hati saya bagus.'),
          distractors: ['吗', '了'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '今天', '心情', '怎么样', '？'], "How's your mood today?", 'Bagaimana suasana hatimu hari ini?'),
          options: [
            say(['他', '是', '一', '个', '有', '爱心', '的', '人', '。'], 'He is a caring person.', 'Dia orang yang penuh kasih sayang.'),
            say(['不', '太', '好', '，', '我', '有点儿', '累', '。'], "Not great. I'm a bit tired.", 'Kurang bagus, saya agak capek.'),
            say(['友情', '很', '重要', '。'], 'Friendship is important.', 'Persahabatan itu penting.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '内心', options: ['nèixīn', 'něixīn', 'nèixìn'] },
        {
          kind: K.Speak,
          sentence: say(['丽娜', '觉得', '友情', '很', '重要', '。'], 'Rina thinks friendship is very important.', 'Rina merasa persahabatan itu sangat penting.'),
        },
        { kind: K.Write, word: '心', char: '心' },
        { kind: K.Match, words: ['友情', '感情', '心', '内心', '爱心'] },
      ],
    },
    {
      id: 'hsk4-u18-l3',
      title: { en: 'A misunderstanding', id: 'Sebuah salah paham' },
      teaches: ['误会', '伤心', '难道', '故意', '羡慕'],
      exercises: [
        {
          kind: K.NewWord,
          word: '误会',
          example: say(
            ['丽娜', '没有', '去', '李明', '的', '生日', '晚会', '，', '李明', '误会', '她', '了', '。'],
            "Rina didn't go to Li Ming's birthday party, and Li Ming misunderstood her.",
            'Rina tidak datang ke pesta ulang tahun Li Ming, dan Li Ming salah paham padanya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '伤心',
          example: say(['李明', '很', '伤心', '。'], 'Li Ming is very hurt.', 'Li Ming sangat sedih.'),
        },
        { kind: K.ChooseMeaning, word: '伤心', options: ['伤心', '心情', '误会'] },
        {
          kind: K.NewWord,
          word: '难道',
          example: say(['难道', '你', '忘', '了', '吗', '？'], "Don't tell me you forgot?", 'Masa kamu lupa?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 297〕 难道……吗？: surely not …?', id: '〔四级 297〕 难道……吗？: masa …?' },
            pattern: '难道 + statement + 吗？',
            rule: {
              en: 'A 难道……吗 question does not want an answer; it shows surprise or protest. 难道你忘了吗？ means "Surely you didn’t forget?" A positive question means "no", a negative one means "yes".',
              id: 'Pertanyaan 难道……吗 tidak meminta jawaban; ini menunjukkan heran atau protes. 难道你忘了吗？ artinya "Masa kamu lupa?" Pertanyaan positif berarti "tidak", pertanyaan negatif berarti "ya".',
            },
            examples: [
              say(['难道', '你', '生气', '了', '吗', '？'], "Don't tell me you're angry?", 'Masa kamu marah?'),
              say(
                ['我们', '是', '好', '朋友', '，', '难道', '我', '会', '忘', '了', '你', '的', '生日', '吗', '？'],
                "We're good friends. How could I forget your birthday?",
                'Kita sahabat. Masa saya bisa lupa ulang tahunmu?',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '故意',
          example: say(['对不起', '，', '我', '不', '是', '故意', '的', '。'], "Sorry, I didn't do it on purpose.", 'Maaf, saya tidak sengaja.'),
        },
        { kind: K.Listen, word: '故意', options: ['故意', '故事', '公园'] },
        {
          kind: K.NewWord,
          word: '羡慕',
          example: say(
            ['我', '很', '羡慕', '你', '有', '这么', '好', '的', '朋友', '。'],
            'I envy you for having such a good friend.',
            'Saya iri kamu punya teman sebaik ini.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(['难道', '你', '生气', '了', '吗', '？'], "Don't tell me you're angry?", 'Masa kamu marah?'),
          distractors: ['呢', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '为什么', '没有', '来', '？', '难道', '你', '忘', '了', '吗', '？'], "Why didn't you come? Surely you didn't forget?", 'Kenapa kamu tidak datang? Masa kamu lupa?'),
          options: [
            say(['我', '很', '羡慕', '你', '。'], 'I envy you.', 'Saya iri padamu.'),
            say(['电影', '很', '浪漫', '。'], 'The film was romantic.', 'Filmnya romantis.'),
            say(
              ['我', '不', '是', '故意', '的', '，', '那', '天', '我', '病', '了', '。'],
              "It wasn't on purpose. I was ill that day.",
              'Saya tidak sengaja, hari itu saya sakit.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '羡慕', options: ['xiànmù', 'xiānmù', 'xiànmú'] },
        {
          kind: K.Speak,
          sentence: say(['对不起', '，', '我', '不', '是', '故意', '的', '。'], "Sorry, I didn't do it on purpose.", 'Maaf, saya tidak sengaja.'),
        },
        { kind: K.Write, word: '伤心', char: '伤' },
        { kind: K.Match, words: ['误会', '伤心', '难道', '故意', '羡慕'] },
      ],
    },
    {
      id: 'hsk4-u18-l4',
      title: { en: 'Saying sorry', id: 'Meminta maaf' },
      teaches: ['道歉', '抱歉', '原谅', '抱', '陪'],
      exercises: [
        {
          kind: K.NewWord,
          word: '道歉',
          example: say(['丽娜', '给', '李明', '打', '电话', '道歉', '。'], 'Rina called Li Ming to apologise.', 'Rina menelepon Li Ming untuk meminta maaf.'),
        },
        {
          kind: K.NewWord,
          word: '抱歉',
          example: say(['真', '抱歉', '，', '那', '天', '我', '病', '了', '。'], "I'm really sorry. I was ill that day.", 'Mohon maaf sekali, hari itu saya sakit.'),
        },
        { kind: K.ChooseMeaning, word: '道歉', options: ['道歉', '原谅', '陪'] },
        {
          kind: K.NewWord,
          word: '原谅',
          example: say(['李明', '原谅', '了', '丽娜', '。'], 'Li Ming forgave Rina.', 'Li Ming memaafkan Rina.'),
        },
        { kind: K.Listen, word: '原谅', options: ['原谅', '愿意', '月亮'] },
        {
          kind: K.NewWord,
          word: '抱',
          example: say(['丽娜', '抱', '着', '一', '个', '大', '蛋糕', '来', '了', '。'], 'Rina arrived holding a big cake in her arms.', 'Rina datang sambil memeluk sebuah kue besar.'),
        },
        {
          kind: K.NewWord,
          word: '陪',
          example: say(['以后', '我', '陪', '你', '过', '生日', '。'], "From now on I'll spend your birthday with you.", 'Mulai sekarang aku akan menemanimu merayakan ulang tahun.'),
        },
        { kind: K.ChooseMeaning, word: '抱', options: ['抱', '陪', '抱歉'] },
        {
          kind: K.Build,
          sentence: say(['你', '能', '原谅', '我', '吗', '？'], 'Can you forgive me?', 'Bisakah kamu memaafkan saya?'),
          distractors: ['呢', '了'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['真', '抱歉', '，', '你', '能', '原谅', '我', '吗', '？'], "I'm really sorry. Can you forgive me?", 'Mohon maaf sekali. Bisakah kamu memaafkan saya?'),
          options: [
            say(['没关系', '，', '我们', '还是', '好', '朋友', '。'], "It's fine. We're still good friends.", 'Tidak apa-apa, kita tetap sahabat.'),
            say(['我', '抱', '着', '一', '个', '蛋糕', '。'], "I'm holding a cake.", 'Saya memeluk sebuah kue.'),
            say(['我', '不', '想', '吃', '。'], "I don't want to eat.", 'Saya tidak mau makan.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '道歉', options: ['dàoqiàn', 'dàoqián', 'dǎoqiàn'] },
        {
          kind: K.Speak,
          sentence: say(['真', '抱歉', '，', '那', '天', '我', '病', '了', '。'], "I'm really sorry. I was ill that day.", 'Mohon maaf sekali, hari itu saya sakit.'),
        },
        { kind: K.Write, word: '陪', char: '陪' },
        { kind: K.Match, words: ['道歉', '抱歉', '原谅', '抱', '陪'] },
      ],
    },
    {
      id: 'hsk4-u18-l5',
      title: { en: 'Friends help each other', id: 'Teman saling membantu' },
      teaches: ['支持', '鼓励', '互相', '相互', '想法'],
      exercises: [
        {
          kind: K.NewWord,
          word: '支持',
          example: say(
            ['家人', '都', '支持', '丽娜', '来', '中国', '留学', '。'],
            "Rina's whole family supports her studying in China.",
            'Seluruh keluarga mendukung Rina kuliah di Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '鼓励',
          example: say(
            ['王', '老师', '常常', '鼓励', '我们', '多', '说', '中文', '。'],
            'Teacher Wang often encourages us to speak more Chinese.',
            'Guru Wang sering menyemangati kami untuk lebih banyak berbicara bahasa Mandarin.',
          ),
        },
        { kind: K.ChooseMeaning, word: '鼓励', options: ['鼓励', '支持', '想法'] },
        {
          kind: K.NewWord,
          word: '互相',
          example: say(['好', '朋友', '应该', '互相', '帮助', '。'], 'Good friends should help each other.', 'Sahabat seharusnya saling membantu.'),
        },
        {
          kind: K.NewWord,
          word: '相互',
          example: say(
            ['不同', '国家', '的', '人', '应该', '相互', '了解', '。'],
            'People from different countries should understand one another.',
            'Orang dari negara yang berbeda seharusnya saling memahami.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 254〕 故意 / 互相 / 相互', id: '〔四级 254〕 故意 / 互相 / 相互' },
            pattern: '故意 / 互相 / 相互 + verb',
            rule: {
              en: 'These adverbs go before the verb and say how it is done. 故意 = on purpose (我不是故意的 "I didn’t mean it"). 互相 and 相互 = each other; 互相 is everyday, 相互 sounds more formal, as in writing about countries.',
              id: 'Kata keterangan ini diletakkan sebelum kata kerja dan menjelaskan caranya. 故意 = sengaja (我不是故意的 "saya tidak sengaja"). 互相 dan 相互 = saling; 互相 dipakai sehari-hari, 相互 lebih formal, misalnya dalam tulisan tentang negara.',
            },
            examples: [
              say(
                ['我们', '互相', '学习', '，', '好', '吗', '？'],
                "Let's learn from each other, OK?",
                'Kita saling belajar, ya?',
              ),
              say(
                ['他', '故意', '大', '声', '说', '，', '让', '大家', '都', '能', '听见', '。'],
                'He spoke loudly on purpose so everyone could hear.',
                'Dia sengaja berbicara keras supaya semua orang bisa mendengar.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '想法',
          example: say(['说', '说', '你', '的', '想法', '吧', '。'], 'Tell us what you think.', 'Ceritakan pendapatmu.'),
        },
        { kind: K.Listen, word: '想法', options: ['想法', '办法', '方法'] },
        {
          kind: K.Build,
          sentence: say(['好', '朋友', '应该', '互相', '帮助', '。'], 'Good friends should help each other.', 'Sahabat seharusnya saling membantu.'),
          distractors: ['吗', '故意'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '觉得', '什么', '是', '好', '朋友', '？'], 'What do you think makes a good friend?', 'Menurutmu, sahabat yang baik itu seperti apa?'),
          options: [
            say(['我', '想', '去', '中国', '。'], 'I want to go to China.', 'Saya ingin ke Tiongkok.'),
            say(
              ['好', '朋友', '会', '互相', '支持', '，', '互相', '鼓励', '。'],
              'Good friends support and encourage each other.',
              'Sahabat yang baik saling mendukung dan saling menyemangati.',
            ),
            say(['我', '没有', '想法', '。'], 'I have no idea.', 'Saya tidak punya gagasan.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '支持', options: ['zhīchí', 'zhíchí', 'zhīchì'] },
        {
          kind: K.Speak,
          sentence: say(
            ['王', '老师', '常常', '鼓励', '我们', '多', '说', '中文', '。'],
            'Teacher Wang often encourages us to speak more Chinese.',
            'Guru Wang sering menyemangati kami untuk lebih banyak berbicara bahasa Mandarin.',
          ),
        },
        { kind: K.Write, word: '支持', char: '支' },
        { kind: K.Match, words: ['支持', '鼓励', '互相', '相互', '想法'] },
      ],
    },
    {
      id: 'hsk4-u18-review',
      title: { en: 'Review: friends again', id: 'Ulasan: berteman lagi' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '误会', options: ['误会', '约会', '原谅'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '上', '个', '星期', '是', '李明', '的', '生日', '，', '可是', '丽娜', '病', '了', '，', '没有', '去', '晚会', '。',
              '李明', '误会', '了', '，', '心情', '很', '不', '好', '。',
              '第', '二', '天', '，', '丽娜', '抱', '着', '一', '个', '蛋糕', '去', '道歉', '。',
              '李明', '笑', '了', '，', '他们', '的', '友情', '更', '好', '了', '。',
              '李明', '为什么', '心情', '不', '好', '？',
            ],
            "Last week was Li Ming's birthday, but Rina was ill and missed the party. Li Ming misunderstood and was in a bad mood. The next day Rina took a cake to apologise. Li Ming smiled, and their friendship grew even stronger. Why was Li Ming in a bad mood?",
            'Minggu lalu ulang tahun Li Ming, tapi Rina sakit dan tidak datang ke pesta. Li Ming salah paham dan suasana hatinya buruk. Keesokan harinya Rina membawa kue untuk meminta maaf. Li Ming tersenyum, dan persahabatan mereka jadi lebih baik. Kenapa suasana hati Li Ming buruk?',
          ),
          options: [
            say(['因为', '他', '病', '了', '。'], 'Because he was ill.', 'Karena dia sakit.'),
            say(['因为', '他', '误会', '丽娜', '了', '。'], 'Because he misunderstood Rina.', 'Karena dia salah paham pada Rina.'),
            say(['因为', '蛋糕', '不', '好吃', '。'], "Because the cake wasn't good.", 'Karena kuenya tidak enak.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我', '想', '去', '中国', '留学', '，', '你', '支持', '我', '吗', '？'], 'I want to study in China. Do you support me?', 'Saya ingin kuliah di Tiongkok. Kamu mendukung saya?'),
          options: [
            say(['当然', '支持', '！', '我', '永远', '支持', '你', '。'], 'Of course! I will always support you.', 'Tentu saja! Aku akan selalu mendukungmu.'),
            say(['我', '不', '是', '故意', '的', '。'], "I didn't mean it.", 'Saya tidak sengaja.'),
            say(['真', '抱歉', '。'], "I'm really sorry.", 'Mohon maaf sekali.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['李明', '原谅', '了', '丽娜', '。'], 'Li Ming forgave Rina.', 'Li Ming memaafkan Rina.'),
          distractors: ['吗', '道歉'],
        },
        { kind: K.Listen, word: '幸福', options: ['幸福', '心', '鼓励'] },
        { kind: K.Tone, word: '浪漫', options: ['làngmàn', 'lángmàn', 'làngmán'] },
        {
          kind: K.Speak,
          sentence: say(['好', '朋友', '会', '互相', '支持', '。'], 'Good friends support each other.', 'Sahabat yang baik saling mendukung.'),
        },
        { kind: K.Write, word: '幸福', char: '福' },
        { kind: K.Match, words: ['爱情', '友情', '羡慕', '陪', '相互'] },
      ],
    },
  ],
};
