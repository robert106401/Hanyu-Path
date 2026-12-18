import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U16_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U16_TEXT: Passage = {
  title: { en: 'My first Peking opera', id: 'Opera Peking pertamaku' },
  lines: [
    { sentence: say(['从', '云南', '回', '到', '北京', '以后', '，', '刘', '老师', '请', '我们', '去', '剧院', '看', '京剧', '。'], 'After we got back to Beijing from Yunnan, Teacher Liu took us to the theatre to see Peking opera.', 'Setelah kembali dari Yunnan ke Beijing, Guru Liu mengajak kami ke teater menonton opera Peking.') },
    { sentence: say(['以前', '我', '只_zhi', '在', '电视', '上', '看', '过_guo', '，', '这', '是', '我', '第', '一', '次', '在', '剧院', '观看', '京剧', '演出', '。'], 'I\'d only seen it on TV before; this was my first time watching a live performance in a theatre.', 'Dulu aku hanya pernah melihatnya di TV; ini pertama kalinya aku menonton pertunjukan opera Peking di teater.') },
    { sentence: say(['我们', '的', '座位', '在', '第', '三', '排', '，', '离', '演员', '很', '近', '。'], 'Our seats were in the third row, very close to the actors.', 'Kursi kami di baris ketiga, sangat dekat dengan para pemain.') },
    { sentence: say(['演员', '的', '衣服', '非常', '漂亮', '，', '颜色', '非常', '多', '，', '好看', '极', '了', '。'], 'The actors\' costumes were beautiful, in so many colours, absolutely gorgeous.', 'Kostum para pemain sangat indah, warnanya banyak sekali, cantik sekali.') },
    { sentence: say(['虽然', '我', '听', '不', '太', '懂', '他们', '唱', '的', '是', '什么', '，', '可是', '我', '觉得', '很', '精彩', '。'], 'Although I couldn\'t really understand what they were singing, I thought it was wonderful.', 'Meskipun aku kurang mengerti apa yang mereka nyanyikan, aku merasa pertunjukannya luar biasa.') },
    { sentence: say(['刘', '老师', '说', '，', '唱', '京剧', '要', '从小', '练习', '，', '这', '是', '真', '功夫', '。'], 'Teacher Liu said you have to practise Peking opera from childhood; it\'s real skill.', 'Guru Liu bilang menyanyi opera Peking harus berlatih sejak kecil; itu keterampilan sejati.') },
    { sentence: say(['演出', '结束', '的', '时候', '，', '观众', '都', '站_stand', '起来', '了', '，', '我', '也', '非常', '激动', '。'], 'When the show ended, the audience all stood up, and I was very moved too.', 'Saat pertunjukan selesai, semua penonton berdiri, aku juga sangat terharu.') },
    { sentence: say(['回', '家', '的', '路上', '，', '我', '一直', '在', '想', '，', '这么', '美', '的', '艺术', '，', '谁', '会', '不', '喜欢', '呢', '？'], 'On the way home I kept thinking: who wouldn\'t love such beautiful art?', 'Di jalan pulang aku terus berpikir: seni seindah ini, siapa yang tidak suka?') },
    { sentence: say(['这个', '学期', '我', '开始', '学', '钢琴', '了', '，', '每', '个', '星期', '上', '两', '次', '课', '。'], 'This term I\'ve started piano lessons, twice a week.', 'Semester ini aku mulai belajar piano, dua kali seminggu.') },
    { sentence: say(['我', '希望', '以后', '能', '弹', '中国', '的', '流行', '歌', '，', '给', '朋友', '们', '听', '。'], 'I hope one day I can play Chinese pop songs for my friends.', 'Aku berharap nanti bisa memainkan lagu-lagu pop Tiongkok untuk teman-teman.') },
  ],
};

/** HSK4_U16_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U16_TALK: Passage = {
  title: { en: 'On the radio', id: 'Di radio' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '快', '听', '，', '广播', '里', '在', '播放', '你', '喜欢', '的', '那个', '歌手', '的', '歌', '！'], 'Rina, listen! The radio is playing that singer you like!', 'Rina, cepat dengar, radio sedang memutar lagu penyanyi kesukaanmu!') },
    { speaker: Character.Rina, sentence: say(['真', '的', '吗', '？', '她', '的', '歌声', '太', '好听', '了', '。'], 'Really? Her voice is so beautiful.', 'Benarkah? Suaranya merdu sekali.') },
    { speaker: Character.Li, sentence: say(['下', '个', '月', '她', '在', '北京', '有', '演唱', '会', '，', '你', '想', '去', '吗', '？'], 'She\'s giving a concert in Beijing next month. Do you want to go?', 'Bulan depan dia konser di Beijing, kamu mau pergi?') },
    { speaker: Character.Rina, sentence: say(['当然', '想', '去', '！', '票', '贵', '不', '贵', '？'], 'Of course! Are the tickets expensive?', 'Tentu mau! Tiketnya mahal tidak?') },
    { speaker: Character.Li, sentence: say(['不', '便宜', '，', '不过', '我', '已经', '买', '了', '两', '张', '。'], 'Not cheap, but I\'ve already bought two.', 'Tidak murah, tapi aku sudah beli dua.') },
    { speaker: Character.Rina, sentence: say(['太', '好', '了', '！', '我', '太', '兴奋', '了', '，', '怎么', '能', '不', '去', '呢', '？'], 'Fantastic! I\'m so excited. How could I not go?', 'Bagus sekali! Aku sangat senang, bagaimana mungkin tidak pergi?') },
    { speaker: Character.Li, sentence: say(['那', '我们', '一起', '去', '吧', '。'], 'Then let\'s go together.', 'Kalau begitu kita pergi bersama.') },
  ],
};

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
  goal: {
    en: 'I can talk about a night at the theatre and say what I think of a show.',
    id: 'Saya bisa bercerita tentang menonton pertunjukan dan menyampaikan pendapat saya tentangnya.',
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
      id: 'hsk4-u16-text',
      title: { en: 'Reading & writing: a night of Peking opera', id: 'Membaca & menulis: malam opera Peking' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U16_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U16_TEXT,
          question: {
            prompt: say(['丽娜', '以前', '在', '哪儿', '看', '过_guo', '京剧', '？'], 'Where had Rina seen Peking opera before?', 'Di mana Rina pernah menonton opera Peking sebelumnya?'),
            options: [
              say(['在', '剧院'], 'At a theatre', 'Di teater'),
              say(['在', '电视', '上'], 'On TV', 'Di TV'),
              say(['在', '学校'], 'At school', 'Di sekolah'),
              say(['在', '刘', '老师', '家'], 'At Teacher Liu\'s home', 'Di rumah Guru Liu'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U16_TEXT,
          question: {
            prompt: say(['刘', '老师', '说', '唱', '京剧', '要', '怎么样', '？'], 'What did Teacher Liu say about singing Peking opera?', 'Apa kata Guru Liu tentang menyanyi opera Peking?'),
            options: [
              say(['要', '从小', '练习'], 'You must practise from childhood', 'Harus berlatih sejak kecil'),
              say(['很', '容易', '学'], 'It\'s easy to learn', 'Mudah dipelajari'),
              say(['要', '会', '弹', '钢琴'], 'You must be able to play piano', 'Harus bisa main piano'),
              say(['衣服', '要', '漂亮'], 'The costumes must be pretty', 'Kostumnya harus cantik'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U16_TEXT,
          question: {
            prompt: say(['丽娜', '这个', '学期', '开始', '学', '什么', '？'], 'What did Rina start learning this term?', 'Apa yang mulai dipelajari Rina semester ini?'),
            options: [
              say(['唱', '京剧'], 'Peking opera singing', 'Menyanyi opera Peking'),
              say(['跳舞'], 'Dancing', 'Menari'),
              say(['钢琴'], 'Piano', 'Piano'),
              say(['画', '画'], 'Painting', 'Melukis'),
            ],
            answer: 2,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U16_TALK,
          question: {
            prompt: say(['广播', '里', '在', '播放', '什么', '？'], 'What is the radio playing?', 'Radio sedang memutar apa?'),
            options: [
              say(['京剧'], 'Peking opera', 'Opera Peking'),
              say(['丽娜', '喜欢', '的', '歌手', '的', '歌'], 'A song by the singer Rina likes', 'Lagu penyanyi kesukaan Rina'),
              say(['新闻'], 'The news', 'Berita'),
              say(['钢琴', '课'], 'A piano lesson', 'Pelajaran piano'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U16_TALK,
          question: {
            prompt: say(['李明', '买', '了', '几', '张', '票', '？'], 'How many tickets did Li Ming buy?', 'Li Ming membeli berapa tiket?'),
            options: [
              say(['一', '张'], 'One', 'Satu'),
              say(['两', '张'], 'Two', 'Dua'),
              say(['三', '张'], 'Three', 'Tiga'),
              say(['没有', '买'], 'None', 'Tidak membeli'),
            ],
            answer: 1,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Order,
          items: [
            say(['刘', '老师', '请', '他们', '去', '剧院', '看', '京剧', '。'], 'Teacher Liu took them to see Peking opera.', 'Guru Liu mengajak mereka menonton opera Peking.'),
            say(['他们', '坐', '在', '第', '三', '排', '，', '离', '演员', '很', '近', '。'], 'They sat in the third row, close to the actors.', 'Mereka duduk di baris ketiga, dekat para pemain.'),
            say(['演出', '非常', '精彩', '。'], 'The performance was wonderful.', 'Pertunjukannya luar biasa.'),
            say(['演出', '结束', '的', '时候', '，', '观众', '都', '站_stand', '起来', '了', '。'], 'When it ended, the audience all stood up.', 'Saat selesai, semua penonton berdiri.'),
          ],
          hint: { en: 'Put Rina\'s night at the opera in order.', id: 'Urutkan malam Rina di opera.' },
        },
        {
          kind: K.Compose,
          word: '精彩',
          model: say(['昨天', '的', '足球', '比赛', '非常', '精彩', '。'], 'Yesterday\'s football match was fantastic.', 'Pertandingan sepak bola kemarin sangat seru.'),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: { en: 'Write about a show, concert or film that moved you. What was it, and why did you like it? Write at least 80 characters.', id: 'Tulis tentang pertunjukan, konser, atau film yang membuatmu terkesan. Apa itu, dan mengapa kamu menyukainya? Tulis minimal 80 karakter.' },
          minChars: 80,
          targets: ['演出', '精彩', '激动'],
          checklist: [
            { en: 'I said what I saw, when and with whom.', id: 'Aku menyebutkan apa yang kulihat, kapan, dan dengan siapa.' },
            { en: 'I described one moment I remember.', id: 'Aku menggambarkan satu momen yang kuingat.' },
            { en: 'I explained why I liked it.', id: 'Aku menjelaskan mengapa aku menyukainya.' },
            { en: 'I used a rhetorical question (谁会不……呢？ / 怎么能不……呢？).', id: 'Aku memakai pertanyaan retoris (谁会不……呢？ / 怎么能不……呢？).' },
          ],
          model: [
            say(['去年', '，', '我', '和', '妈妈', '一起', '去', '看', '了', '一', '场', '音乐', '演出', '。'], 'Last year Mum and I went to a music show together.', 'Tahun lalu aku dan ibu menonton sebuah pertunjukan musik.'),
            say(['那', '天', '剧院', '里', '的', '观众', '特别', '多', '，', '大家', '都', '很', '兴奋', '。'], 'The theatre was packed that day, and everyone was excited.', 'Hari itu penonton di teater sangat banyak, semua bersemangat.'),
            say(['歌手', '唱', '了', '很', '多', '流行', '歌', '，', '都', '很', '好听', '。'], 'The singer sang lots of pop songs, and they were all lovely.', 'Penyanyinya menyanyikan banyak lagu pop, semuanya enak didengar.'),
            say(['最后', '的', '歌', '是', '唱', '给', '妈妈', '们', '的', '，', '我', '听', '了', '非常', '激动', '。'], 'The last song was for mothers, and it moved me deeply.', 'Lagu terakhir untuk para ibu, aku sangat terharu mendengarnya.'),
            say(['我', '看', '到', '妈妈', '也', '哭', '了', '，', '就', '拉', '着', '她', '的', '手', '。'], 'I saw Mum was crying too, so I held her hand.', 'Aku melihat ibu juga menangis, jadi aku menggenggam tangannya.'),
            say(['这么', '精彩', '的', '演出', '，', '谁', '会', '不', '喜欢', '呢', '？'], 'Who wouldn\'t love such a wonderful show?', 'Pertunjukan sebagus ini, siapa yang tidak suka?'),
          ],
        },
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
