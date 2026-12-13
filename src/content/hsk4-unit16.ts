import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT16 brings the friends back to Beijing for the new term: a night of
 * Peking opera, a moving play, pop singers and Rina's piano lessons. It uses
 * 2025 levels 1–3, the level-4 words planned for units 1–15 and this unit's
 * words. Grammar: 〔四级 298〕rhetorical questions with question words. All text is original.
 */
export const HSK4_UNIT16: Unit = {
  id: 'hsk4-u16',
  level: 4,
  title: { en: 'Peking opera and shows', id: 'Opera Peking dan pertunjukan' },
  scene: {
    en: 'Back in Beijing the friends see Peking opera and a play at the theatre, and Rina starts piano lessons',
    id: 'Kembali di Beijing mereka menonton opera Peking dan drama di teater, dan Rina mulai belajar piano',
  },
  emblem: '京剧',
  lessons: [
    {
      id: 'hsk4-u16-l1',
      title: { en: 'A night at the opera', id: 'Malam di opera' },
      teaches: ['京剧', '剧院', '演出', '演员', '演'],
      exercises: [
        {
          kind: K.NewWord,
          word: '京剧',
          example: say(
            ['这', '是', '我', '第', '一', '次', '看', '京剧', '。'],
            'This is my first time watching Peking opera.',
            'Ini pertama kali saya menonton opera Peking.',
          ),
        },
        {
          kind: K.NewWord,
          word: '剧院',
          example: say(
            ['晚上', '我们', '去', '剧院', '看', '京剧', '。'],
            'In the evening we go to the theatre to see Peking opera.',
            'Malam ini kami ke teater menonton opera Peking.',
          ),
        },
        {
          kind: K.NewWord,
          word: '演出',
          example: say(
            ['今天', '晚上', '有', '京剧', '演出', '。'],
            'There is a Peking opera show tonight.',
            'Malam ini ada pertunjukan opera Peking.',
          ),
        },
        { kind: K.Listen, word: '剧院', options: ['剧院', '医院', '句子'] },
        {
          kind: K.NewWord,
          word: '演员',
          example: say(
            ['京剧', '演员', '的', '衣服', '很', '漂亮', '。'],
            'Peking opera actors wear beautiful costumes.',
            'Kostum pemain opera Peking sangat indah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '演',
          example: say(['他', '演', '得', '非常', '好', '。'], 'He acts really well.', 'Dia berakting sangat bagus.'),
        },
        { kind: K.ChooseMeaning, word: '演员', options: ['演员', '演出', '剧院'] },
        {
          kind: K.Build,
          sentence: say(
            ['晚上', '我们', '去', '剧院', '看', '京剧', '。'],
            'In the evening we go to the theatre to see Peking opera.',
            'Malam ini kami ke teater menonton opera Peking.',
          ),
          distractors: ['演员', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['星期', '六', '晚上', '你', '想', '做', '什么', '？'],
            'What do you want to do on Saturday evening?',
            'Sabtu malam kamu mau ngapain?',
          ),
          options: [
            say(
              ['我', '想', '去', '剧院', '看', '京剧', '。'],
              'I want to go and see Peking opera at the theatre.',
              'Saya mau ke teater menonton opera Peking.',
            ),
            say(['京剧', '演员', '很', '忙', '。'], 'Peking opera actors are busy.', 'Pemain opera Peking sibuk.'),
            say(['我', '昨天', '去', '了', '。'], 'I went yesterday.', 'Saya pergi kemarin.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '京剧', options: ['jīngjù', 'jīngjú', 'jǐngjù'] },
        {
          kind: K.Speak,
          sentence: say(
            ['今天', '晚上', '有', '京剧', '演出', '。'],
            'There is a Peking opera show tonight.',
            'Malam ini ada pertunjukan opera Peking.',
          ),
        },
        { kind: K.Write, word: '演', char: '演' },
        { kind: K.Match, words: ['京剧', '剧院', '演出', '演员', '演'] },
      ],
    },
    {
      id: 'hsk4-u16-l2',
      title: { en: 'Front-row seats', id: 'Kursi barisan depan' },
      teaches: ['话剧', '观众', '观看', '精彩', '排'],
      exercises: [
        {
          kind: K.NewWord,
          word: '话剧',
          example: say(
            ['话剧', '里', '的', '演员', '说话', '，', '不', '唱', '歌', '。'],
            'In a play the actors speak; they don’t sing.',
            'Dalam drama para pemain berbicara, tidak menyanyi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '排',
          example: say(
            ['我们', '的', '座位', '在', '第', '三', '排', '。'],
            'Our seats are in the third row.',
            'Tempat duduk kami di baris ketiga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '观众',
          example: say(
            ['剧院', '里', '有', '很', '多', '观众', '。'],
            'There is a big audience in the theatre.',
            'Di teater ada banyak penonton.',
          ),
        },
        { kind: K.ChooseHanzi, word: '观众', options: ['观众', '话剧', '排'] },
        {
          kind: K.NewWord,
          word: '观看',
          example: say(
            ['欢迎', '大家', '来', '观看', '演出', '。'],
            'Welcome, everyone, to the show.',
            'Selamat datang menonton pertunjukan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '精彩',
          example: say(
            ['今天', '的', '演出', '非常', '精彩', '。'],
            'Today’s show was brilliant.',
            'Pertunjukan hari ini sangat seru.',
          ),
        },
        { kind: K.Listen, word: '精彩', options: ['精彩', '经常', '京剧'] },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '的', '座位', '在', '第', '三', '排', '。'],
            'Our seats are in the third row.',
            'Tempat duduk kami di baris ketiga.',
          ),
          distractors: ['观众', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['昨天', '的', '话剧', '怎么样', '？'], 'How was yesterday’s play?', 'Drama kemarin bagaimana?'),
          options: [
            say(['我', '坐', '在', '第', '五', '排', '。'], 'I sat in the fifth row.', 'Saya duduk di baris kelima.'),
            say(
              ['太', '精彩', '了', '，', '观众', '都', '很', '喜欢', '。'],
              'Brilliant! The whole audience loved it.',
              'Seru sekali, semua penonton suka.',
            ),
            say(
              ['剧院', '在', '学校', '旁边', '。'],
              'The theatre is next to the school.',
              'Teaternya di sebelah sekolah.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '观众', options: ['guānzhòng', 'guǎnzhòng', 'guānzhōng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['今天', '的', '演出', '非常', '精彩', '。'],
            'Today’s show was brilliant.',
            'Pertunjukan hari ini sangat seru.',
          ),
        },
        { kind: K.Write, word: '观看', char: '观' },
        { kind: K.Match, words: ['话剧', '观众', '观看', '精彩', '排'] },
      ],
    },
    {
      id: 'hsk4-u16-l3',
      title: { en: 'Singers and songs', id: 'Penyanyi dan lagu' },
      teaches: ['歌手', '歌声', '演唱', '流行', '听众'],
      exercises: [
        {
          kind: K.NewWord,
          word: '歌手',
          example: say(
            ['她', '是', '一', '位', '有名', '的', '歌手', '。'],
            'She is a famous singer.',
            'Dia penyanyi terkenal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '歌声',
          example: say(
            ['她', '的', '歌声', '很', '好听', '。'],
            'Her singing voice is lovely.',
            'Suara nyanyiannya merdu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '演唱',
          example: say(
            ['很', '多', '歌手', '来', '这里', '演唱', '。'],
            'Many singers come here to perform.',
            'Banyak penyanyi datang ke sini untuk tampil menyanyi.',
          ),
        },
        { kind: K.ChooseMeaning, word: '歌声', options: ['歌声', '歌手', '听众'] },
        {
          kind: K.NewWord,
          word: '流行',
          example: say(
            ['这些', '歌', '现在', '很', '流行', '。'],
            'These songs are very popular now.',
            'Lagu-lagu ini sekarang sangat populer.',
          ),
        },
        {
          kind: K.NewWord,
          word: '听众',
          example: say(
            ['听众', '都', '很', '喜欢', '她', '的', '歌声', '。'],
            'The listeners all love her voice.',
            'Para pendengar suka suaranya.',
          ),
        },
        { kind: K.Listen, word: '流行', options: ['流行', '旅行', '六'] },
        {
          kind: K.Build,
          sentence: say(
            ['她', '是', '一', '位', '有名', '的', '歌手', '。'],
            'She is a famous singer.',
            'Dia penyanyi terkenal.',
          ),
          distractors: ['歌声', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '喜欢', '听', '什么', '歌', '？'],
            'What kind of songs do you like?',
            'Kamu suka dengar lagu apa?',
          ),
          options: [
            say(['我', '不', '会', '唱', '歌', '。'], 'I can’t sing.', 'Saya tidak bisa menyanyi.'),
            say(['她', '是', '我', '的', '老师', '。'], 'She is my teacher.', 'Dia guru saya.'),
            say(
              ['我', '喜欢', '中国', '的', '流行', '歌', '。'],
              'I like Chinese pop songs.',
              'Saya suka lagu pop Tiongkok.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '歌手', options: ['gēshǒu', 'géshǒu', 'gēshōu'] },
        {
          kind: K.Speak,
          sentence: say(
            ['她', '的', '歌声', '很', '好听', '。'],
            'Her singing voice is lovely.',
            'Suara nyanyiannya merdu.',
          ),
        },
        { kind: K.Write, word: '歌手', char: '歌' },
        { kind: K.Match, words: ['歌手', '歌声', '演唱', '流行', '听众'] },
      ],
    },
    {
      id: 'hsk4-u16-l4',
      title: { en: 'Rina’s piano lessons', id: 'Les piano Rina' },
      teaches: ['钢琴', '琴', '弹', '艺术', '功夫'],
      exercises: [
        {
          kind: K.NewWord,
          word: '钢琴',
          example: say(['丽娜', '在', '学', '钢琴', '。'], 'Rina is learning the piano.', 'Rina sedang belajar piano.'),
        },
        {
          kind: K.NewWord,
          word: '弹',
          example: say(['你', '会', '弹', '钢琴', '吗', '？'], 'Can you play the piano?', 'Kamu bisa main piano?'),
        },
        {
          kind: K.NewWord,
          word: '琴',
          example: say(
            ['她', '每', '天', '练', '一', '个', '小时', '琴', '。'],
            'She practises the piano for an hour every day.',
            'Dia berlatih piano satu jam setiap hari.',
          ),
        },
        { kind: K.Listen, word: '弹', options: ['弹', '太', '他'] },
        {
          kind: K.NewWord,
          word: '艺术',
          example: say(
            ['京剧', '是', '中国', '的', '一', '种', '艺术', '。'],
            'Peking opera is a Chinese art form.',
            'Opera Peking adalah salah satu seni Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '功夫',
          example: say(
            ['京剧', '演员', '都', '会', '一点儿', '功夫', '。'],
            'Peking opera actors all know some kung fu.',
            'Pemain opera Peking semuanya bisa sedikit kungfu.',
          ),
        },
        { kind: K.ChooseHanzi, word: '艺术', options: ['艺术', '功夫', '钢琴'] },
        {
          kind: K.Build,
          sentence: say(
            ['京剧', '是', '中国', '的', '一', '种', '艺术', '。'],
            'Peking opera is a Chinese art form.',
            'Opera Peking adalah salah satu seni Tiongkok.',
          ),
          distractors: ['个', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '会', '弹', '钢琴', '吗', '？'], 'Can you play the piano?', 'Kamu bisa main piano?'),
          options: [
            say(
              ['会', '一点儿', '，', '我', '小时候', '学', '过_guo', '。'],
              'A little. I learned as a child.',
              'Bisa sedikit, saya belajar waktu kecil.',
            ),
            say(['我', '喜欢', '看', '话剧', '。'], 'I like watching plays.', 'Saya suka menonton drama.'),
            say(['钢琴', '很', '贵', '。'], 'Pianos are expensive.', 'Piano itu mahal.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '钢琴', options: ['gāngqín', 'gǎngqín', 'gāngqīn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['丽娜', '在', '学', '钢琴', '。'],
            'Rina is learning the piano.',
            'Rina sedang belajar piano.',
          ),
        },
        { kind: K.Write, word: '琴', char: '琴' },
        { kind: K.Match, words: ['钢琴', '琴', '弹', '艺术', '功夫'] },
      ],
    },
    {
      id: 'hsk4-u16-l5',
      title: { en: 'Who wouldn’t love it?', id: 'Siapa yang tidak suka?' },
      teaches: ['兴奋', '激动', '感人', '播放', '收听'],
      exercises: [
        {
          kind: K.NewWord,
          word: '兴奋',
          example: say(
            ['明天', '去', '看', '演出', '，', '大家', '都', '很', '兴奋', '。'],
            'We’re seeing a show tomorrow and everyone is excited.',
            'Besok mau nonton pertunjukan, semua sangat bersemangat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '激动',
          example: say(
            ['见', '到', '那', '位', '歌手', '，', '她', '非常', '激动', '。'],
            'She was thrilled to meet that singer.',
            'Dia sangat terharu bertemu penyanyi itu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '感人',
          example: say(
            ['这', '个', '话剧', '很', '感人', '，', '我', '哭', '了', '。'],
            'The play was so moving that I cried.',
            'Drama ini sangat mengharukan, saya menangis.',
          ),
        },
        { kind: K.ChooseMeaning, word: '感人', options: ['感人', '兴奋', '激动'] },
        {
          kind: K.NewWord,
          word: '播放',
          example: say(
            ['电视', '上', '正在', '播放', '京剧', '。'],
            'Peking opera is on TV right now.',
            'Di TV sedang ditayangkan opera Peking.',
          ),
        },
        {
          kind: K.NewWord,
          word: '收听',
          example: say(
            ['我', '每', '天', '早上', '收听', '中文', '广播', '。'],
            'I listen to a Chinese radio show every morning.',
            'Setiap pagi saya mendengarkan siaran bahasa Mandarin.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 298〕 Rhetorical questions with 谁 / 怎么 / 哪儿',
              id: '〔四级 298〕 Pertanyaan retoris dengan 谁 / 怎么 / 哪儿',
            },
            pattern: '谁不…？ ／ 怎么会…呢？ ／ 哪儿有…啊？',
            rule: {
              en: 'A question word can make a question that needs no answer and means the opposite: 谁不认识她？ "who doesn’t know her?" = everyone knows her. 我怎么会不喜欢呢？ = of course I like it. 我哪儿有时间啊？ = I have no time at all.',
              id: 'Kata tanya bisa membuat pertanyaan yang tidak perlu dijawab dan artinya kebalikannya: 谁不认识她？ "siapa yang tidak kenal dia?" = semua kenal dia. 我怎么会不喜欢呢？ = tentu saya suka. 我哪儿有时间啊？ = saya sama sekali tidak punya waktu.',
            },
            examples: [
              say(
                ['这么', '有名', '的', '歌手', '，', '谁', '不', '认识', '她', '？'],
                'Such a famous singer, who doesn’t know her?',
                'Penyanyi seterkenal itu, siapa yang tidak kenal dia?',
              ),
              say(
                ['演出', '这么', '精彩', '，', '我', '怎么', '会', '不', '喜欢', '呢', '？'],
                'The show was so good, how could I not like it?',
                'Pertunjukannya seseru itu, mana mungkin saya tidak suka?',
              ),
              say(
                ['每', '天', '都', '要', '练', '琴', '，', '我', '哪儿', '有', '时间', '玩', '啊', '？'],
                'I have to practise the piano every day. Where would I find time to play?',
                'Setiap hari harus latihan piano, mana ada waktu untuk main?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这么', '精彩', '的', '演出', '，', '谁', '不', '喜欢', '？'],
            'Such a great show, who wouldn’t like it?',
            'Pertunjukan seseru ini, siapa yang tidak suka?',
          ),
          distractors: ['吗', '感人'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '认识', '这', '位', '歌手', '吗', '？'],
            'Do you know this singer?',
            'Kamu kenal penyanyi ini?',
          ),
          options: [
            say(
              ['我', '每', '天', '收听', '广播', '。'],
              'I listen to the radio every day.',
              'Saya mendengarkan radio setiap hari.',
            ),
            say(
              ['她', '这么', '有名', '，', '谁', '不', '认识', '她', '？'],
              'She’s so famous, who doesn’t know her?',
              'Dia seterkenal itu, siapa yang tidak kenal dia?',
            ),
            say(
              ['电视', '上', '正在', '播放', '京剧', '。'],
              'Peking opera is on TV.',
              'Di TV sedang ada opera Peking.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '兴奋', options: ['xīngfèn', 'xìngfèn', 'xīngfēn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '个', '话剧', '很', '感人', '，', '我', '哭', '了', '。'],
            'The play was so moving that I cried.',
            'Drama ini sangat mengharukan, saya menangis.',
          ),
        },
        { kind: K.Write, word: '感人', char: '感' },
        { kind: K.Match, words: ['兴奋', '激动', '感人', '播放', '收听'] },
      ],
    },
    {
      id: 'hsk4-u16-review',
      title: { en: 'Review: the best show of the year', id: 'Ulasan: pertunjukan terbaik tahun ini' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '京剧', options: ['京剧', '话剧', '剧院'] },
        { kind: K.Listen, word: '演出', options: ['演出', '演员', '出来'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '上',
              '个',
              '星期',
              '六',
              '，',
              '我们',
              '去',
              '剧院',
              '看',
              '了',
              '京剧',
              '。',
              '演员',
              '演',
              '得',
              '非常',
              '好',
              '，',
              '观众',
              '都',
              '很',
              '激动',
              '。',
              '最后',
              '大家',
              '都',
              '站',
              '起来',
              '了',
              '。',
              '这',
              '是',
              '我',
              '看',
              '过_guo',
              '的',
              '最',
              '精彩',
              '的',
              '演出',
              '。',
              '观众',
              '觉得',
              '演出',
              '怎么样',
              '？',
            ],
            'Last Saturday we saw Peking opera at the theatre. The actors were wonderful and the audience was thrilled. At the end everyone stood up. It was the best show I have ever seen. What did the audience think of the show?',
            'Sabtu lalu kami menonton opera Peking di teater. Para pemain berakting sangat bagus, penonton sangat terharu. Di akhir semua orang berdiri. Ini pertunjukan paling seru yang pernah saya tonton. Bagaimana pendapat penonton tentang pertunjukan itu?',
          ),
          options: [
            say(['没有', '意思', '。'], 'Boring.', 'Membosankan.'),
            say(['他们', '没有', '去', '。'], 'They didn’t go.', 'Mereka tidak pergi.'),
            say(['非常', '精彩', '。'], 'Brilliant.', 'Sangat seru.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '这么', '有名', '，', '谁', '不', '认识', '她', '？'],
            'She’s so famous, who doesn’t know her?',
            'Dia seterkenal itu, siapa yang tidak kenal dia?',
          ),
          distractors: ['吗', '歌手'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['明天', '一起', '去', '看', '话剧', '吧', '？'],
            'Shall we go and see a play tomorrow?',
            'Besok kita nonton drama yuk?',
          ),
          options: [
            say(
              ['好', '啊', '，', '我', '很', '兴奋', '！'],
              'Sure, I’m so excited!',
              'Boleh, saya bersemangat sekali!',
            ),
            say(
              ['她', '弹', '钢琴', '弹', '得', '很', '好', '。'],
              'She plays the piano well.',
              'Dia main piano dengan baik.',
            ),
            say(['这', '个', '歌', '很', '流行', '。'], 'This song is popular.', 'Lagu ini populer.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '精彩', options: ['jīngcǎi', 'jìngcǎi', 'jīngcái'] },
        {
          kind: K.Speak,
          sentence: say(
            ['演出', '这么', '精彩', '，', '我', '怎么', '会', '不', '喜欢', '呢', '？'],
            'The show was so good, how could I not like it?',
            'Pertunjukannya seseru itu, mana mungkin saya tidak suka?',
          ),
        },
        { kind: K.Write, word: '京剧', char: '剧' },
        { kind: K.Match, words: ['演唱', '观看', '琴', '播放', '排'] },
      ],
    },
  ],
};
