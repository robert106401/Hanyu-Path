import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT30 is Rina's first team meeting at Haitian: the team talks over a
 * new task for an Indonesian customer, decides who does what and sums up.
 * Uses 2025 level 1–3 words, level-4 words of units 1–29 and this unit's words.
 * Grammar: 〔四级 259〕将、由2 and 叫、让 (passive). All text is original.
 */
export const HSK4_UNIT30: Unit = {
  id: 'hsk4-u30',
  level: 4,
  title: { en: 'Meetings & planning', id: 'Rapat dan rencana kerja' },
  scene: {
    en: 'The team meets to talk over a new task: what matters most, who is responsible, and a summary at the end',
    id: 'Tim rapat membahas tugas baru: apa yang paling penting, siapa yang bertanggung jawab, dan ringkasan di akhir',
  },
  emblem: '开会',
  lessons: [
    {
      id: 'hsk4-u30-l1',
      title: { en: 'Talking it over', id: 'Berunding bersama' },
      teaches: ['商量', '建议', '提', '提出', '提到'],
      exercises: [
        {
          kind: K.NewWord,
          word: '商量',
          example: say(
            ['我们', '开会', '商量', '一下', '新', '任务', '。'],
            "Let's hold a meeting to talk over the new task.",
            'Mari kita rapat untuk membicarakan tugas baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '建议',
          example: say(
            ['经理', '建议', '大家', '先', '看', '一下', '计划', '。'],
            'The manager suggests everyone looks at the plan first.',
            'Manajer menyarankan semua orang melihat rencananya dulu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '商量', options: ['商量', '提醒', '参观'] },
        {
          kind: K.NewWord,
          word: '提',
          example: say(
            ['你', '有', '什么', '意见', '，', '可以', '提', '。'],
            'If you have any comments, you can raise them.',
            'Kalau ada pendapat, kamu boleh menyampaikannya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '提出',
          example: say(
            ['丽娜', '提出', '了', '一', '个', '好', '办法', '。'],
            'Rina put forward a good idea.',
            'Rina mengajukan sebuah cara yang bagus.',
          ),
        },
        { kind: K.Listen, word: '提出', options: ['提出', '提到', '指出'] },
        {
          kind: K.NewWord,
          word: '提到',
          example: say(
            ['经理', '在', '会议', '上', '提到', '了', '印度尼西亚', '。'],
            'The manager mentioned Indonesia in the meeting.',
            'Manajer menyebut Indonesia dalam rapat.',
          ),
        },
        { kind: K.ChooseHanzi, word: '建议', options: ['建议', '会议', '意见'] },
        {
          kind: K.Build,
          sentence: say(
            ['大家', '一起', '商量', '一下', '吧', '。'],
            "Let's all talk it over together.",
            'Mari kita bicarakan bersama.',
          ),
          distractors: ['提', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '个', '任务', '怎么', '做', '比较', '好', '？'],
            "What's the best way to do this task?",
            'Bagaimana sebaiknya tugas ini dikerjakan?',
          ),
          options: [
            say(['我', '提到', '了', '。'], 'I mentioned it.', 'Saya sudah menyebutnya.'),
            say(
              ['我', '建议', '我们', '开会', '商量', '一下', '。'],
              'I suggest we hold a meeting and talk it over.',
              'Saya sarankan kita rapat dan membicarakannya.',
            ),
            say(['会议', '结束', '了', '。'], 'The meeting is over.', 'Rapatnya sudah selesai.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '建议', options: ['jiànyì', 'jiānyì', 'jiànyí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['丽娜', '在', '会议', '上', '提出', '了', '一', '个', '建议', '。'],
            'Rina made a suggestion in the meeting.',
            'Rina mengajukan sebuah saran dalam rapat.',
          ),
        },
        { kind: K.Write, word: '提', char: '提' },
        { kind: K.Match, words: ['商量', '建议', '提', '提出', '提到'] },
      ],
    },
    {
      id: 'hsk4-u30-l2',
      title: { en: 'What matters most', id: 'Yang paling penting' },
      teaches: ['项', '重点', '关键', '重视', '进行'],
      exercises: [
        {
          kind: K.NewWord,
          word: '项',
          example: say(
            ['这', '项', '任务', '很', '重要', '。'],
            'This task is very important.',
            'Tugas ini sangat penting.',
          ),
        },
        {
          kind: K.NewWord,
          word: '重点',
          example: say(
            ['今天', '会议', '的', '重点', '是', '价格', '。'],
            "The key point of today's meeting is the price.",
            'Pokok rapat hari ini adalah harga.',
          ),
        },
        { kind: K.Listen, word: '重点', options: ['重点', '重要', '中间'] },
        {
          kind: K.NewWord,
          word: '关键',
          example: say(
            ['关键', '是', '要', '按时', '完成', '。'],
            'The key thing is to finish on time.',
            'Kuncinya adalah selesai tepat waktu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '重视',
          example: say(
            ['我们', '公司', '很', '重视', '商品', '的', '质量', '。'],
            'Our company puts great importance on product quality.',
            'Perusahaan kami sangat mementingkan kualitas barang.',
          ),
        },
        { kind: K.ChooseMeaning, word: '重视', options: ['重视', '熟悉', '负责'] },
        {
          kind: K.NewWord,
          word: '进行',
          example: say(
            ['会议', '进行', '了', '两', '个', '小时', '。'],
            'The meeting went on for two hours.',
            'Rapat berlangsung selama dua jam.',
          ),
        },
        { kind: K.ChooseHanzi, word: '关键', options: ['关键', '关系', '关心'] },
        {
          kind: K.Build,
          sentence: say(
            ['这', '项', '任务', '的', '重点', '是', '质量', '。'],
            'The key point of this task is quality.',
            'Pokok tugas ini adalah kualitas.',
          ),
          distractors: ['关键', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你们', '今天', '开会', '的', '重点', '是', '什么', '？'],
            "What was the key point of your meeting today?",
            'Apa pokok rapat kalian hari ini?',
          ),
          options: [
            say(['会议', '进行', '了', '两', '个', '小时', '。'], 'The meeting went on for two hours.', 'Rapat berlangsung dua jam.'),
            say(
              ['重点', '是', '商品', '的', '价格', '和', '质量', '。'],
              'The key points were the price and quality of the goods.',
              'Pokoknya harga dan kualitas barang.',
            ),
            say(['我', '很', '重视', '你', '。'], 'I value you a lot.', 'Saya sangat menghargaimu.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '重视', options: ['zhòngshì', 'zhōngshì', 'zhòngshí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['关键', '是', '要', '按时', '完成', '。'],
            'The key thing is to finish on time.',
            'Kuncinya adalah selesai tepat waktu.',
          ),
        },
        { kind: K.Write, word: '项', char: '项' },
        { kind: K.Match, words: ['项', '重点', '关键', '重视', '进行'] },
      ],
    },
    {
      id: 'hsk4-u30-l3',
      title: { en: 'Who will do it?', id: 'Siapa yang mengerjakan?' },
      teaches: ['由', '共同', '同时', '过程', '总结'],
      exercises: [
        {
          kind: K.NewWord,
          word: '由',
          example: say(
            ['这', '项', '任务', '由', '丽娜', '负责', '。'],
            'Rina is responsible for this task.',
            'Tugas ini menjadi tanggung jawab Rina.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 259〕 将 / 由: object and doer', id: '〔四级 259〕 将 / 由: objek dan pelaku' },
            pattern: '将 + object + verb ｜ 由 + person + verb',
            rule: {
              en: '将 works like 把 in formal speech: it brings the object before the verb, 将文件发给经理 "send the file to the manager". 由 names who does or decides something: 由你决定 "it is up to you". Both are common in meetings and notices.',
              id: '将 berfungsi seperti 把 dalam bahasa resmi: objek diletakkan sebelum kata kerja, 将文件发给经理 "kirim berkas ke manajer". 由 menyebut siapa yang melakukan atau memutuskan: 由你决定 "terserah kamu". Keduanya sering dipakai dalam rapat dan pengumuman.',
            },
            examples: [
              say(
                ['请', '将', '文件', '发', '给', '经理', '。'],
                'Please send the file to the manager.',
                'Tolong kirim berkasnya ke manajer.',
              ),
              say(
                ['怎么', '做', '由', '你们', '组', '决定', '。'],
                'How to do it is up to your team.',
                'Cara mengerjakannya diputuskan oleh tim kalian.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '共同',
          example: say(
            ['这', '是', '我们', '共同', '的', '任务', '。'],
            'This is our shared task.',
            'Ini tugas kita bersama.',
          ),
        },
        {
          kind: K.NewWord,
          word: '同时',
          example: say(
            ['丽娜', '要', '同时', '做', '两', '项', '工作', '。'],
            'Rina has to do two jobs at the same time.',
            'Rina harus mengerjakan dua pekerjaan sekaligus.',
          ),
        },
        { kind: K.ChooseMeaning, word: '同时', options: ['同时', '共同', '按时'] },
        {
          kind: K.NewWord,
          word: '过程',
          example: say(
            ['在', '工作', '过程', '中', '，', '她', '学', '到', '了', '很', '多', '。'],
            'In the course of the work, she learned a lot.',
            'Dalam proses bekerja, dia belajar banyak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '总结',
          example: say(
            ['会议', '最后', '，', '经理', '总结', '了', '一下', '。'],
            'At the end of the meeting, the manager summed up.',
            'Di akhir rapat, manajer membuat ringkasan.',
          ),
        },
        { kind: K.Listen, word: '总结', options: ['总结', '总是', '结束'] },
        {
          kind: K.Build,
          sentence: say(
            ['这', '项', '任务', '由', '我们', '组', '负责', '。'],
            'Our team is responsible for this task.',
            'Tugas ini tanggung jawab tim kami.',
          ),
          distractors: ['将', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '件', '事', '谁', '来', '决定', '？'],
            'Who will decide this?',
            'Siapa yang akan memutuskan hal ini?',
          ),
          options: [
            say(['由', '经理', '决定', '。'], 'The manager will decide.', 'Manajer yang memutuskan.'),
            say(['我', '同时', '做', '两', '件', '事', '。'], 'I do two things at once.', 'Saya mengerjakan dua hal sekaligus.'),
            say(['过程', '很', '长', '。'], 'The process is long.', 'Prosesnya panjang.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '过程', options: ['guòchéng', 'guōchéng', 'guòchěng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['请', '将', '文件', '发', '给', '经理', '。'],
            'Please send the file to the manager.',
            'Tolong kirim berkasnya ke manajer.',
          ),
        },
        { kind: K.Write, word: '由', char: '由' },
        { kind: K.Match, words: ['由', '共同', '同时', '过程', '总结'] },
      ],
    },
    {
      id: 'hsk4-u30-l4',
      title: { en: 'One more thing', id: 'Satu hal lagi' },
      teaches: ['此外', '另外', '另', '而', '并'],
      exercises: [
        {
          kind: K.NewWord,
          word: '此外',
          example: say(
            ['价格', '很', '重要', '，', '此外', '，', '还', '要', '注意', '质量', '。'],
            'Price is important; besides that, we must pay attention to quality.',
            'Harga itu penting; selain itu, kita juga harus memperhatikan kualitas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '另外',
          example: say(
            ['另外', '，', '下', '周', '还', '有', '一', '个', '会议', '。'],
            "In addition, there's another meeting next week.",
            'Selain itu, minggu depan masih ada satu rapat.',
          ),
        },
        { kind: K.ChooseMeaning, word: '另外', options: ['另外', '以外', '其他'] },
        {
          kind: K.NewWord,
          word: '另',
          example: say(
            ['这', '个', '问题', '我们', '另', '找', '时间', '商量', '。'],
            "We'll find another time to discuss this problem.",
            'Masalah ini kita bicarakan di lain waktu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '而',
          example: say(
            ['新', '同事', '热情', '而', '认真', '。'],
            'The new colleague is warm and conscientious.',
            'Rekan baru itu ramah dan tekun.',
          ),
        },
        { kind: K.Listen, word: '而', options: ['而', '二', '儿子'] },
        {
          kind: K.NewWord,
          word: '并',
          example: say(
            ['经理', '同意', '并', '支持', '丽娜', '的', '建议', '。'],
            "The manager agrees with and supports Rina's suggestion.",
            'Manajer setuju dan mendukung saran Rina.',
          ),
        },
        { kind: K.ChooseHanzi, word: '此外', options: ['此外', '另外', '以外'] },
        {
          kind: K.Build,
          sentence: say(
            ['另外', '，', '我们', '还', '要', '总结', '一下', '。'],
            'In addition, we still need to sum up.',
            'Selain itu, kita masih perlu membuat ringkasan.',
          ),
          distractors: ['而', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['还', '有', '别的', '事', '吗', '？'],
            'Is there anything else?',
            'Masih ada hal lain?',
          ),
          options: [
            say(['新', '同事', '热情', '而', '认真', '。'], 'The new colleague is warm and conscientious.', 'Rekan baru itu ramah dan tekun.'),
            say(['此外', '。'], 'Besides.', 'Selain itu.'),
            say(
              ['另外', '，', '明天', '的', '会议', '改', '到', '下午', '了', '。'],
              "In addition, tomorrow's meeting has moved to the afternoon.",
              'Selain itu, rapat besok dipindah ke sore hari.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '另外', options: ['lìngwài', 'língwài', 'lìngwǎi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['经理', '同意', '并', '支持', '丽娜', '的', '建议', '。'],
            "The manager agrees with and supports Rina's suggestion.",
            'Manajer setuju dan mendukung saran Rina.',
          ),
        },
        { kind: K.Write, word: '另外', char: '另' },
        { kind: K.Match, words: ['此外', '另外', '另', '而', '并'] },
      ],
    },
    {
      id: 'hsk4-u30-l5',
      title: { en: 'Who took my file?', id: 'Siapa yang mengambil berkasku?' },
      teaches: [],
      exercises: [
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 259〕 叫 / 让: passive in speech', id: '〔四级 259〕 叫 / 让: kalimat pasif lisan' },
            pattern: 'thing + 叫 / 让 + person + verb + 了',
            rule: {
              en: 'In everyday speech 叫 and 让 can work like 被: the thing comes first, then 叫 / 让 and the person who did it. 文件叫同事拿走了 "the file was taken by a colleague". Unlike 被, the person after 叫 / 让 cannot be left out, and the sentence usually ends with a result and 了.',
              id: 'Dalam percakapan sehari-hari 叫 dan 让 bisa berfungsi seperti 被: bendanya di depan, lalu 叫 / 让 dan orang yang melakukannya. 文件叫同事拿走了 "berkasnya diambil oleh rekan". Berbeda dengan 被, orang setelah 叫 / 让 tidak boleh dihilangkan, dan kalimat biasanya diakhiri hasil dan 了.',
            },
            examples: [
              say(
                ['我', '的', '文件', '叫', '同事', '拿', '走', '了', '。'],
                'My file was taken by a colleague.',
                'Berkas saya diambil oleh rekan.',
              ),
              say(
                ['会议', '的', '时间', '让', '经理', '改', '了', '。'],
                'The meeting time was changed by the manager.',
                'Jam rapat diubah oleh manajer.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '文件', '叫', '同事', '拿', '走', '了', '。'],
            'My file was taken by a colleague.',
            'Berkas saya diambil oleh rekan.',
          ),
          distractors: ['将', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['我', '放', '在', '桌子', '上', '的', '文件', '呢', '？'],
            'Where is the file I put on the desk?',
            'Mana berkas yang saya taruh di meja?',
          ),
          options: [
            say(['我', '建议', '开会', '。'], 'I suggest a meeting.', 'Saya sarankan rapat.'),
            say(
              ['不好意思', '，', '叫', '我', '拿', '走', '了', '。'],
              'Sorry, I took it.',
              'Maaf, saya yang mengambilnya.',
            ),
            say(['重点', '是', '价格', '。'], 'The key point is the price.', 'Pokoknya harga.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseMeaning, word: '总结', options: ['总结', '商量', '进行'] },
        {
          kind: K.Speak,
          sentence: say(
            ['会议', '的', '时间', '让', '经理', '改', '了', '。'],
            'The meeting time was changed by the manager.',
            'Jam rapat diubah oleh manajer.',
          ),
        },
        { kind: K.Write, word: '重点', char: '重' },
        { kind: K.Match, words: ['重点', '建议', '同时', '另外', '由'] },
      ],
    },
    {
      id: 'hsk4-u30-review',
      title: { en: 'Review: the team meeting', id: 'Ulasan: rapat tim' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '商量', options: ['商量', '重视', '过程'] },
        { kind: K.Listen, word: '共同', options: ['共同', '同时', '关键'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '今天', '上午', '，', '丽娜', '的', '组', '开', '了', '一', '个', '会', '。',
              '大家', '商量', '了', '一', '项', '新', '任务', '。',
              '经理', '说', '，', '这', '项', '任务', '的', '重点', '是', '质量', '。',
              '丽娜', '提出', '了', '一', '个', '建议', '，', '经理', '同意', '了', '。',
              '这', '项', '任务', '的', '重点', '是', '什么', '？',
            ],
            "This morning Rina's team held a meeting. Everyone talked over a new task. The manager said the key point of the task is quality. Rina made a suggestion and the manager agreed. What is the key point of this task?",
            'Pagi ini tim Rina mengadakan rapat. Semua membicarakan sebuah tugas baru. Manajer berkata pokok tugas ini adalah kualitas. Rina mengajukan saran dan manajer setuju. Apa pokok tugas ini?',
          ),
          options: [
            say(['是', '价格', '。'], "It's the price.", 'Harganya.'),
            say(['是', '时间', '。'], "It's the time.", 'Waktunya.'),
            say(['是', '质量', '。'], "It's the quality.", 'Kualitasnya.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['会议', '最后', '，', '由', '经理', '进行', '总结', '。'],
            'At the end of the meeting, the manager gives a summary.',
            'Di akhir rapat, manajer yang membuat ringkasan.',
          ),
          distractors: ['另', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '在', '会议', '上', '提', '意见', '了', '吗', '？'],
            'Did you raise any comments in the meeting?',
            'Apakah kamu menyampaikan pendapat dalam rapat?',
          ),
          options: [
            say(
              ['提', '了', '，', '我', '还', '提出', '了', '一', '个', '建议', '。'],
              'Yes, and I even made a suggestion.',
              'Ya, saya bahkan mengajukan sebuah saran.',
            ),
            say(['文件', '叫', '同事', '拿', '走', '了', '。'], 'A colleague took the file.', 'Berkasnya diambil rekan.'),
            say(['这', '是', '共同', '的', '。'], "It's shared.", 'Ini milik bersama.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '关键', options: ['guānjiàn', 'guànjiàn', 'guānjiān'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '是', '我们', '共同', '的', '任务', '，', '关键', '是', '按时', '完成', '。'],
            'This is our shared task; the key is to finish it on time.',
            'Ini tugas kita bersama; kuncinya selesai tepat waktu.',
          ),
        },
        { kind: K.Write, word: '总结', char: '总' },
        { kind: K.Match, words: ['商量', '提到', '项', '过程', '此外'] },
      ],
    },
  ],
};
