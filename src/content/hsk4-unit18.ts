import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U18_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U18_TEXT: Passage = {
  title: { en: 'A misunderstanding', id: 'Salah paham' },
  lines: [
    { sentence: say(['上', '个', '月', '是', '李明', '的', '生日', '，', '他', '邀请', '了', '很', '多', '朋友', '去', '他', '家', '参加', '晚会', '。'], 'Last month was Li Ming\'s birthday, and he invited lots of friends to a party at his place.', 'Bulan lalu ulang tahun Li Ming, dia mengundang banyak teman ke pesta di rumahnya.') },
    { sentence: say(['可是', '那', '天', '我', '突然', '发烧', '了', '，', '躺', '在', '床', '上', '起', '不', '来', '，', '手机', '也', '没有', '电', '了', '。'], 'But that day I suddenly had a fever and couldn\'t get out of bed, and my phone was out of battery.', 'Tapi hari itu aku tiba-tiba demam, tidak bisa bangun dari tempat tidur, dan baterai ponselku habis.') },
    { sentence: say(['李明', '等', '了', '我', '很', '久', '，', '给', '我', '打电话', '也', '打', '不', '通', '。'], 'Li Ming waited for me for ages and couldn\'t get through on the phone.', 'Li Ming menungguku lama dan teleponnya tidak tersambung.') },
    { sentence: say(['第', '二', '天', '，', '他', '见', '到', '我', '的', '时候', '很', '不', '高兴', '，', '说话', '也', '很', '少', '。'], 'The next day, when he saw me, he was unhappy and hardly spoke.', 'Esok harinya waktu bertemu aku, dia tidak senang dan jarang bicara.') },
    { sentence: say(['我', '心里', '很', '难过', '，', '难道', '他', '觉得', '我', '是', '故意', '不', '去', '的', '吗', '？'], 'I felt awful. Surely he didn\'t think I\'d stayed away on purpose?', 'Aku sedih sekali. Masa dia mengira aku sengaja tidak datang?') },
    { sentence: say(['我', '想', '了', '一', '个', '晚上', '，', '决定', '向', '他', '道歉', '，', '把', '事情', '说', '清楚', '。'], 'I thought about it all night and decided to apologise and explain.', 'Aku berpikir semalaman dan memutuskan minta maaf serta menjelaskan semuanya.') },
    { sentence: say(['第', '三', '天', '，', '我', '买', '了', '一', '个', '大', '蛋糕', '，', '抱', '着', '它', '去', '找', '李明', '。'], 'On the third day I bought a big cake and carried it over to Li Ming.', 'Hari ketiga aku membeli kue besar dan membawanya kepada Li Ming.') },
    { sentence: say(['我', '说', '，', '真', '抱歉', '，', '那', '天', '我', '病', '了', '，', '不', '是', '故意', '的', '。'], 'I said, I\'m so sorry, I was ill that day; it wasn\'t on purpose.', 'Aku bilang, maaf sekali, hari itu aku sakit, bukan sengaja.') },
    { sentence: say(['李明', '听', '了', '以后', '笑', '了', '，', '说', '是', '他', '误会', '了', '，', '也', '向', '我', '道歉', '。'], 'When Li Ming heard this he laughed, said he\'d misunderstood, and apologised to me too.', 'Setelah mendengar itu Li Ming tertawa, bilang dia salah paham, dan juga minta maaf.') },
    { sentence: say(['我', '觉得', '，', '好', '朋友', '就', '应该', '互相', '支持', '，', '互相', '原谅', '。'], 'I think good friends should support and forgive each other.', 'Menurutku sahabat harus saling mendukung dan saling memaafkan.') },
  ],
};

/** HSK4_U18_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U18_TALK: Passage = {
  title: { en: 'A romantic film', id: 'Film romantis' },
  lines: [
    { speaker: Character.Rina, sentence: say(['李明', '，', '昨天', '的', '电影', '你', '觉得', '怎么样', '？'], 'Li Ming, what did you think of yesterday\'s film?', 'Li Ming, menurutmu film kemarin bagaimana?') },
    { speaker: Character.Li, sentence: say(['很', '浪漫', '，', '可是', '我', '觉得', '有点儿', '长', '。'], 'Very romantic, but I thought it was a bit long.', 'Sangat romantis, tapi menurutku agak panjang.') },
    { speaker: Character.Rina, sentence: say(['我', '很', '羡慕', '电影', '里', '的', '那', '两', '个', '人', '，', '他们', '一生', '都', '很', '幸福', '。'], 'I really envy the two people in the film; they were happy all their lives.', 'Aku iri pada dua orang di film itu; mereka bahagia seumur hidup.') },
    { speaker: Character.Li, sentence: say(['那', '只是', '电影', '，', '生活', '中', '没有', '那么', '简单', '。'], 'That\'s just a film. Real life isn\'t that simple.', 'Itu cuma film. Hidup nyata tidak sesederhana itu.') },
    { speaker: Character.Rina, sentence: say(['难道', '你', '不', '相信', '爱情', '吗', '？'], 'Surely you believe in love?', 'Masa kamu tidak percaya cinta?') },
    { speaker: Character.Li, sentence: say(['我', '相信', '，', '不过', '我', '觉得', '友情', '也', '一样', '重要', '。'], 'I do, but I think friendship is just as important.', 'Aku percaya, tapi menurutku persahabatan sama pentingnya.') },
    { speaker: Character.Rina, sentence: say(['你', '说', '得', '对', '，', '好', '朋友', '会', '永远', '支持', '你', '。'], 'You\'re right. Good friends will always support you.', 'Kamu benar, sahabat akan selalu mendukungmu.') },
  ],
};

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
  goal: {
    en: 'I can talk about feelings, explain a misunderstanding and say sorry to a friend.',
    id: 'Saya bisa membicarakan perasaan, menjelaskan salah paham, dan meminta maaf kepada teman.',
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
          example: say(['他', '一生', '只_zhi', '爱', '她', '一', '个', '人', '。'], 'All his life he loved only her.', 'Seumur hidup dia hanya mencintai dia seorang.'),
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
          example: say(['刘', '老师', '是', '一', '个', '有', '爱心', '的', '人', '。'], 'Teacher Liu is a caring person.', 'Guru Liu adalah orang yang penuh kasih sayang.'),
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
            ['刘', '老师', '常常', '鼓励', '我们', '多', '说', '中文', '。'],
            'Teacher Liu often encourages us to speak more Chinese.',
            'Guru Liu sering menyemangati kami untuk lebih banyak berbicara bahasa Mandarin.',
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
            ['刘', '老师', '常常', '鼓励', '我们', '多', '说', '中文', '。'],
            'Teacher Liu often encourages us to speak more Chinese.',
            'Guru Liu sering menyemangati kami untuk lebih banyak berbicara bahasa Mandarin.',
          ),
        },
        { kind: K.Write, word: '支持', char: '支' },
        { kind: K.Match, words: ['支持', '鼓励', '互相', '相互', '想法'] },
      ],
    },
    {
      id: 'hsk4-u18-text',
      title: { en: 'Reading & writing: friends again', id: 'Membaca & menulis: berteman lagi' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U18_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U18_TEXT,
          question: {
            prompt: say(['丽娜', '为什么', '没有', '去', '李明', '的', '生日', '晚会', '？'], 'Why didn\'t Rina go to Li Ming\'s birthday party?', 'Mengapa Rina tidak datang ke pesta ulang tahun Li Ming?'),
            options: [
              say(['她', '忘', '了'], 'She forgot', 'Dia lupa'),
              say(['她', '不', '想', '去'], 'She didn\'t want to go', 'Dia tidak mau datang'),
              say(['她', '发烧', '了'], 'She had a fever', 'Dia demam'),
              say(['她', '要', '考试'], 'She had an exam', 'Dia ada ujian'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U18_TEXT,
          question: {
            prompt: say(['丽娜', '是', '怎么', '向', '李明', '道歉', '的', '？'], 'How did Rina apologise to Li Ming?', 'Bagaimana Rina minta maaf kepada Li Ming?'),
            options: [
              say(['给', '他', '打电话'], 'She phoned him', 'Meneleponnya'),
              say(['买', '了', '一', '个', '大', '蛋糕', '去', '找', '他'], 'She took him a big cake', 'Membawakan kue besar untuknya'),
              say(['给', '他', '写', '了', '一', '封', '信'], 'She wrote him a letter', 'Menulis surat untuknya'),
              say(['请', '他', '吃', '饭'], 'She took him out for a meal', 'Mentraktirnya makan'),
            ],
            answer: 1,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U18_TEXT,
          question: {
            prompt: say(['最后', '李明', '怎么样', '？'], 'What did Li Ming do in the end?', 'Apa yang dilakukan Li Ming pada akhirnya?'),
            options: [
              say(['还', '在', '生气'], 'He was still angry', 'Masih marah'),
              say(['不', '想', '见', '丽娜'], 'He didn\'t want to see Rina', 'Tidak mau bertemu Rina'),
              say(['又', '开', '了', '一', '个', '晚会'], 'He threw another party', 'Mengadakan pesta lagi'),
              say(['说', '是', '他', '误会', '了'], 'He said he\'d misunderstood', 'Bilang dia salah paham'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U18_TALK,
          question: {
            prompt: say(['李明', '觉得', '那个', '电影', '怎么样', '？'], 'What did Li Ming think of the film?', 'Menurut Li Ming film itu bagaimana?'),
            options: [
              say(['很', '浪漫', '，', '可是', '有点儿', '长'], 'Romantic, but a bit long', 'Romantis, tapi agak panjang'),
              say(['很', '感人'], 'Very moving', 'Sangat mengharukan'),
              say(['没有', '意思'], 'Boring', 'Tidak menarik'),
              say(['太', '短', '了'], 'Too short', 'Terlalu pendek'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U18_TALK,
          question: {
            prompt: say(['李明', '觉得', '什么', '也', '一样', '重要', '？'], 'What does Li Ming think is just as important?', 'Menurut Li Ming apa yang sama pentingnya?'),
            options: [
              say(['爱情'], 'Love', 'Cinta'),
              say(['电影'], 'Films', 'Film'),
              say(['友情'], 'Friendship', 'Persahabatan'),
              say(['工作'], 'Work', 'Pekerjaan'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Order,
          items: [
            say(['李明', '邀请', '丽娜', '参加', '生日', '晚会', '。'], 'Li Ming invited Rina to his birthday party.', 'Li Ming mengundang Rina ke pesta ulang tahunnya.'),
            say(['丽娜', '发烧', '了', '，', '没有', '去', '。'], 'Rina had a fever and didn\'t go.', 'Rina demam dan tidak datang.'),
            say(['李明', '很', '不', '高兴', '。'], 'Li Ming was upset.', 'Li Ming tidak senang.'),
            say(['丽娜', '抱', '着', '蛋糕', '去', '向', '他', '道歉', '。'], 'Rina took a cake and went to apologise.', 'Rina membawa kue dan pergi minta maaf.'),
            say(['两', '个', '人', '又', '是', '好', '朋友', '了', '。'], 'The two were good friends again.', 'Mereka berdua berteman baik lagi.'),
          ],
          hint: { en: 'Put the story of the misunderstanding in order.', id: 'Urutkan cerita salah paham.' },
        },
        {
          kind: K.Compose,
          word: '原谅',
          model: say(['请', '你', '原谅', '我', '，', '我', '不', '是', '故意', '的', '。'], 'Please forgive me; I didn\'t mean it.', 'Tolong maafkan aku, aku tidak sengaja.'),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: { en: 'Write about a time you and a friend misunderstood each other. What happened, and how did you make up? Write at least 80 characters.', id: 'Tulis tentang saat kamu dan teman salah paham. Apa yang terjadi, dan bagaimana kalian berbaikan? Tulis minimal 80 karakter.' },
          minChars: 80,
          targets: ['误会', '道歉', '互相'],
          checklist: [
            { en: 'I said who my friend is and what happened.', id: 'Aku menyebutkan siapa temanku dan apa yang terjadi.' },
            { en: 'I described how we both felt.', id: 'Aku menggambarkan perasaan kami berdua.' },
            { en: 'I explained how we made up.', id: 'Aku menjelaskan bagaimana kami berbaikan.' },
            { en: 'I used 难道……吗？ or 故意 at least once.', id: 'Aku memakai 难道……吗？ atau 故意 minimal sekali.' },
          ],
          model: [
            say(['去年', '，', '我', '和', '我', '最好', '的', '朋友', '有', '过_guo', '一', '次', '误会', '。'], 'Last year my best friend and I had a misunderstanding.', 'Tahun lalu aku dan sahabatku pernah salah paham.'),
            say(['那', '天', '她', '生日', '，', '我', '忘', '了', '给', '她', '打电话', '。'], 'It was her birthday, and I forgot to phone her.', 'Hari itu ulang tahunnya, dan aku lupa meneleponnya.'),
            say(['她', '很', '伤心', '，', '一', '个', '星期', '都', '没有', '跟', '我', '说话', '。'], 'She was very hurt and didn\'t speak to me for a week.', 'Dia sangat sedih dan seminggu tidak bicara denganku.'),
            say(['我', '心里', '也', '很', '难过', '，', '难道', '我们', '的', '友情', '就', '这样', '结束', '了', '吗', '？'], 'I felt awful too. Was our friendship really going to end like this?', 'Aku juga sedih. Masa persahabatan kami berakhir begini?'),
            say(['后来', '，', '我', '给', '她', '写', '了', '一', '张', '卡', '片', '，', '向', '她', '道歉', '。'], 'Later I wrote her a card to apologise.', 'Kemudian aku menulis kartu untuk minta maaf.'),
            say(['她', '原谅', '了', '我', '，', '我们', '又', '像', '以前', '一样', '了', '。'], 'She forgave me, and we were back to how we used to be.', 'Dia memaafkanku, dan kami kembali seperti dulu.'),
            say(['我', '觉得', '好', '朋友', '要', '互相', '支持', '，', '有', '问题', '就', '应该', '说', '出来', '。'], 'I think good friends must support each other and talk about problems.', 'Menurutku sahabat harus saling mendukung dan membicarakan masalah.'),
          ],
        },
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
          speaker: Character.Liu,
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
