import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PRESENT is Li Ming giving Rina her present, a listening dialogue for the review. */
const PRESENT: Passage = {
  title: { en: 'A present', id: 'Hadiah' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '生日', '快乐', '！', '这', '是', '我', '给', '你', '的', '手表', '。'],
        'Happy birthday, Rina! This watch is for you.',
        'Selamat ulang tahun, Rina! Jam tangan ini untukmu.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['谢谢', '你', '！', '这个', '手表', '真', '漂亮', '。'],
        'Thank you! This watch is really pretty.',
        'Terima kasih! Jam tangan ini cantik sekali.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(['你', '喜欢', '就', '好', '。'], "I'm glad you like it.", 'Syukurlah kamu suka.'),
    },
  ],
};

/** TAXI is Teacher Wang arriving at the party, a listening dialogue for the review. */
const TAXI: Passage = {
  title: { en: 'Teacher Wang arrives', id: 'Guru Wang datang' },
  lines: [
    {
      speaker: Character.Rina,
      sentence: say(
        ['王', '老师', '，', '您', '是', '怎么', '来', '的', '？'],
        'Teacher Wang, how did you get here?',
        'Pak Wang, Bapak datang naik apa?',
      ),
    },
    {
      speaker: Character.Wang,
      sentence: say(['我', '是', '坐', '出租车', '来', '的', '。'], 'I came by taxi.', 'Saya naik taksi.'),
    },
    {
      speaker: Character.Rina,
      sentence: say(['您', '要', '喝', '茶', '吗', '？'], 'Would you like some tea?', 'Bapak mau minum teh?'),
    },
    {
      speaker: Character.Wang,
      sentence: say(['好', '，', '谢谢', '你', '。'], 'Yes, thank you.', 'Ya, terima kasih.'),
    },
  ],
};

/** WAITING is everyone waiting for Rina's sister, a listening dialogue for the review. */
const WAITING: Passage = {
  title: { en: 'Waiting for my sister', id: 'Menunggu kakak' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(['大家', '都', '来', '了', '吗', '？'], 'Is everyone here?', 'Semua sudah datang?'),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '姐姐', '还', '没有', '来', '，', '她', '说', '七', '点', '到', '。'],
        "My sister isn't here yet. She said she'd arrive at seven.",
        'Kakakku belum datang. Katanya dia sampai jam tujuh.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['现在', '六', '点', '半', '，', '我们', '等', '她', '一会儿', '吧', '。'],
        "It's half past six now. Let's wait for her a bit.",
        'Sekarang jam setengah tujuh. Ayo kita tunggu dia sebentar.',
      ),
    },
  ],
};

/**
 * HSK2_UNIT13 is the HSK 2 finale: Rina's birthday party on 17 August, using
 * 2025 level-1 words, unit 12 words and this unit's level-2 words only.
 * Grammar: 〔二级 113〕要……了, 〔二级 136〕请/叫 + someone + verb, and a review of
 * 〔二级 135〕是……的 and 〔二级 133〕. All text is original.
 */
export const HSK2_UNIT13: Unit = {
  id: 'hsk2-u13',
  level: 2,
  title: { en: "Rina's birthday party", id: 'Pesta ulang tahun Rina' },
  scene: {
    en: 'Everyone comes to Rina’s home for her birthday: a present, wishes and lots of laughing',
    id: 'Semua datang ke rumah Rina untuk ulang tahunnya: hadiah, ucapan, dan banyak tawa',
  },
  goal: {
    en: 'I can invite friends to a birthday party and give birthday wishes.',
    id: 'Saya bisa mengundang teman ke pesta ulang tahun dan mengucapkan selamat ulang tahun.',
  },
  emblem: '生日',
  lessons: [
    {
      id: 'hsk2-u13-l1',
      title: { en: 'The birthday is coming', id: 'Ulang tahun sudah dekat' },
      teaches: ['生日', '告诉', '手表'],
      exercises: [
        {
          kind: K.NewWord,
          word: '生日',
          example: say(
            ['今天', '是', '丽娜', '的', '生日', '。'],
            "Today is Rina's birthday.",
            'Hari ini ulang tahun Rina.',
          ),
        },
        {
          kind: K.NewWord,
          word: '告诉',
          example: say(
            ['请', '告诉', '我', '你', '的', '名字', '。'],
            'Please tell me your name.',
            'Tolong beri tahu saya namamu.',
          ),
        },
        { kind: K.Listen, word: '告诉', options: ['告诉', '高兴', '知道'] },
        {
          kind: K.NewWord,
          word: '手表',
          example: say(
            ['我', '给', '丽娜', '买', '了', '一', '个', '手表', '。'],
            'I bought Rina a watch.',
            'Saya membelikan Rina jam tangan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '手表', options: ['手表', '手机', '电脑'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 113〕 要……了: about to happen', id: '〔二级 113〕 要……了: akan segera terjadi' },
            pattern: '要 + verb + 了',
            rule: {
              en: 'Put 要 before the verb and 了 at the end to say something is about to happen: 生日要到了 "the birthday is coming soon". It is about the near future, so do not use it for things that already happened.',
              id: 'Letakkan 要 sebelum kata kerja dan 了 di akhir untuk mengatakan sesuatu akan segera terjadi: 生日要到了 "ulang tahunnya sudah dekat". Ini tentang waktu dekat, jadi jangan dipakai untuk hal yang sudah terjadi.',
            },
            examples: [
              say(
                ['丽娜', '的', '生日', '要', '到', '了', '。'],
                "Rina's birthday is coming soon.",
                'Ulang tahun Rina sudah dekat.',
              ),
              say(['要', '下雨', '了', '。'], "It's about to rain.", 'Sebentar lagi hujan.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '生日', '要', '到', '了', '。'],
            'My birthday is coming soon.',
            'Ulang tahun saya sudah dekat.',
          ),
          distractors: ['吗', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '的', '生日', '是', '几', '月', '几', '号', '？'],
            'When is your birthday?',
            'Ulang tahunmu tanggal berapa?',
          ),
          options: [
            say(['我', '要', '一', '个', '手表', '。'], 'I want a watch.', 'Saya mau jam tangan.'),
            say(
              ['我', '的', '生日', '是', '八', '月', '九', '号', '。'],
              'My birthday is on 9 August.',
              'Ulang tahun saya tanggal 9 Agustus.',
            ),
            say(['我', '很', '好', '。'], "I'm fine.", 'Saya baik.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '生日', options: ['shēngrì', 'shéngrì', 'shēngrí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['丽娜', '的', '生日', '要', '到', '了', '。'],
            "Rina's birthday is coming soon.",
            'Ulang tahun Rina sudah dekat.',
          ),
        },
        { kind: K.Write, word: '生日', char: '生' },
        { kind: K.Match, words: ['生日', '告诉', '手表'] },
      ],
    },
    {
      id: 'hsk2-u13-l2',
      title: { en: 'Happy birthday!', id: 'Selamat ulang tahun!' },
      teaches: ['快乐', '笑', '不好意思'],
      exercises: [
        {
          kind: K.NewWord,
          word: '快乐',
          example: say(['生日', '快乐', '！'], 'Happy birthday!', 'Selamat ulang tahun!'),
        },
        { kind: K.ChooseMeaning, word: '快乐', options: ['快乐', '漂亮', '便宜'] },
        {
          kind: K.NewWord,
          word: '笑',
          example: say(['大家', '都', '笑', '了', '。'], 'Everyone laughed.', 'Semua orang tertawa.'),
        },
        { kind: K.Listen, word: '笑', options: ['笑', '小', '叫'] },
        {
          kind: K.NewWord,
          word: '不好意思',
          example: say(['不好意思', '，', '我', '来', '晚', '了', '。'], "Sorry, I'm late.", 'Maaf, saya terlambat.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 136〕 请 / 叫 + someone + verb', id: '〔二级 136〕 请 / 叫 + seseorang + kata kerja' },
            pattern: 'A + 请 / 叫 + B + verb',
            rule: {
              en: 'The person after 请 or 叫 is the one who does the next action: 丽娜请大家来 "Rina invites everyone to come". 请 is polite (to invite, to ask kindly); 叫 is plain (to tell someone to do something).',
              id: 'Orang setelah 请 atau 叫 adalah yang melakukan tindakan berikutnya: 丽娜请大家来 "Rina mengundang semua orang datang". 请 sopan (mengundang, meminta dengan halus); 叫 biasa (menyuruh seseorang melakukan sesuatu).',
            },
            examples: [
              say(
                ['丽娜', '请', '大家', '来', '她', '家', '。'],
                'Rina invites everyone to her home.',
                'Rina mengundang semua orang ke rumahnya.',
              ),
              say(
                ['妈妈', '叫', '我', '回', '家', '吃', '饭', '。'],
                'Mum tells me to come home to eat.',
                'Ibu menyuruh saya pulang untuk makan.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '请', '我们', '去', '她', '家', '。'],
            'Rina invites us to her home.',
            'Rina mengundang kami ke rumahnya.',
          ),
          distractors: ['的', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['今天', '是', '我', '的', '生日', '！'], 'Today is my birthday!', 'Hari ini ulang tahun saya!'),
          options: [
            say(['生日', '快乐', '！'], 'Happy birthday!', 'Selamat ulang tahun!'),
            say(['不好意思', '。'], 'Sorry.', 'Maaf.'),
            say(['我', '是', '坐', '飞机', '来', '的', '。'], 'I came by plane.', 'Saya datang naik pesawat.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '怎么', '来', '晚', '了', '？'], 'Why are you late?', 'Kenapa kamu terlambat?'),
          options: [
            say(['生日', '快乐', '！'], 'Happy birthday!', 'Selamat ulang tahun!'),
            say(['我', '希望', '出国', '。'], 'I hope to go abroad.', 'Saya berharap ke luar negeri.'),
            say(
              ['不好意思', '，', '我', '今天', '很', '忙', '。'],
              "Sorry, I've been busy today.",
              'Maaf, hari ini saya sibuk.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '笑', options: ['xiāo', 'xiǎo', 'xiào'] },
        {
          kind: K.Speak,
          sentence: say(['不好意思', '，', '我', '来', '晚', '了', '。'], "Sorry, I'm late.", 'Maaf, saya terlambat.'),
        },
        { kind: K.Write, word: '笑', char: '笑' },
        { kind: K.Match, words: ['快乐', '笑', '不好意思', '生日', '手表'] },
      ],
    },
    {
      id: 'hsk2-u13-review',
      title: { en: 'Review: the party', id: 'Ulasan: pestanya' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '生日', options: ['生日', '手表', '快乐'] },
        { kind: K.Listen, word: '快乐', options: ['快乐', '开', '块'] },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '告诉', '我', '，', '他', '是', '坐', '飞机', '来', '的', '。'],
            'Li Ming told me he came by plane.',
            'Li Ming memberi tahu saya bahwa ia datang naik pesawat.',
          ),
          distractors: ['吗', '了'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['这', '个', '手表', '是', '在', '哪儿', '买', '的', '？'],
            'Where was this watch bought?',
            'Jam tangan ini dibeli di mana?',
          ),
          options: [
            say(['是', '我', '的', '生日', '。'], "It's my birthday.", 'Ini ulang tahun saya.'),
            say(['不好意思', '。'], 'Sorry.', 'Maaf.'),
            say(['是', '在', '网上', '买', '的', '。'], 'It was bought online.', 'Dibeli di internet.'),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '希望', '明年', '做', '什么', '？'],
            'What do you hope to do next year?',
            'Kamu berharap melakukan apa tahun depan?',
          ),
          options: [
            say(
              ['我', '希望', '明年', '出国', '学习', '。'],
              'I hope to study abroad next year.',
              'Saya berharap tahun depan belajar di luar negeri.',
            ),
            say(['大家', '都', '笑', '了', '。'], 'Everyone laughed.', 'Semua orang tertawa.'),
            say(['生日', '快乐', '！'], 'Happy birthday!', 'Selamat ulang tahun!'),
          ],
          answer: 0,
        },
        {
          kind: K.ListenPassage,
          passage: PRESENT,
          question: {
            prompt: say(
              ['李明', '送', '给', '丽娜', '什么', '？'],
              'What does Li Ming give Rina?',
              'Li Ming memberi Rina apa?',
            ),
            options: [
              say(['手表'], 'A watch', 'Jam tangan'),
              say(['手机'], 'A phone', 'Ponsel'),
              say(['衣服'], 'Clothes', 'Baju'),
              say(['书'], 'A book', 'Buku'),
            ],
            answer: 0,
          },
        },
        {
          kind: K.ListenPassage,
          passage: TAXI,
          question: {
            prompt: say(
              ['王', '老师', '是', '怎么', '来', '的', '？'],
              'How did Teacher Wang get there?',
              'Guru Wang datang naik apa?',
            ),
            options: [
              say(['坐', '飞机'], 'By plane', 'Naik pesawat'),
              say(['坐', '出租车'], 'By taxi', 'Naik taksi'),
              say(['开车'], 'He drove', 'Menyetir sendiri'),
              say(['走路'], 'On foot', 'Jalan kaki'),
            ],
            answer: 1,
          },
        },
        {
          kind: K.ListenPassage,
          passage: WAITING,
          question: {
            prompt: say(
              ['丽娜', '的', '姐姐', '几', '点', '到', '？'],
              "What time will Rina's sister arrive?",
              'Kakak Rina sampai jam berapa?',
            ),
            options: [
              say(['六', '点'], "Six o'clock", 'Jam enam'),
              say(['六', '点', '半'], 'Half past six', 'Jam setengah tujuh'),
              say(['七', '点'], "Seven o'clock", 'Jam tujuh'),
              say(['八', '点'], "Eight o'clock", 'Jam delapan'),
            ],
            answer: 2,
          },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['今天', '是', '丽娜', '的', '生日', '，', '大家', '都', '来', '了', '。'],
              "Today is Rina's birthday, and everyone has come.",
              'Hari ini ulang tahun Rina, dan semua sudah datang.',
            ),
            say(
              ['李明', '送', '给', '她', '一', '个', '手表', '，', '丽娜', '很', '高兴', '。'],
              'Li Ming gave her a watch, and Rina was very happy.',
              'Li Ming memberinya jam tangan, dan Rina sangat senang.',
            ),
          ],
          gaps: [
            { line: 0, index: 4, options: ['生日', '手表', '快乐', '告诉'] },
            { line: 1, index: 6, options: ['手表', '生日', '快乐', '告诉'] },
          ],
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['王', '老师', '是', '坐', '出租车', '来', '的', '。'],
              'Teacher Wang came by taxi.',
              'Guru Wang datang naik taksi.',
            ),
            say(
              ['我们', '要', '吃', '饭', '了', '，', '大家', '快', '来', '吧', '！'],
              "We're about to eat. Come quickly, everyone!",
              'Kita mau makan. Ayo cepat, semuanya!',
            ),
          ],
          gaps: [
            { line: 0, index: 6, options: ['的', '了', '吗', '呢'] },
            { line: 1, index: 4, options: ['了', '的', '吗', '呢'] },
          ],
        },
        { kind: K.Tone, word: '手表', options: ['shǒubiǎo', 'shōubiǎo', 'shǒubiāo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['生日', '快乐', '！', '大家', '都', '很', '高兴', '。'],
            'Happy birthday! Everyone is very happy.',
            'Selamat ulang tahun! Semua orang sangat senang.',
          ),
        },
        { kind: K.Write, word: '手表', char: '表' },
        { kind: K.Match, words: ['生日', '快乐', '笑', '告诉', '不好意思'] },
      ],
    },
  ],
};
