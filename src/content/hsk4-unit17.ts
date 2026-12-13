import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT17 is Mid-Autumn in Rina's second year in Beijing: lanterns and
 * mooncakes at Li Ming's family home, then festivals back in Indonesia and
 * year-end greetings. It uses 2025 levels 1–3 and this unit's level-4 words only.
 * Grammar: 〔四级 271〕有A有B and 〔四级 320〕不是……，就是……. All text is original.
 */
export const HSK4_UNIT17: Unit = {
  id: 'hsk4-u17',
  level: 4,
  title: { en: 'Mid-Autumn & festivals', id: 'Festival Kue Bulan & hari raya' },
  scene: {
    en: 'Mooncakes and lanterns at Li Ming’s family home, and festivals back in Indonesia',
    id: 'Kue bulan dan lampion di rumah keluarga Li Ming, dan hari raya di Indonesia',
  },
  emblem: '月饼',
  lessons: [
    {
      id: 'hsk4-u17-l1',
      title: { en: 'Mooncakes under a bright moon', id: 'Kue bulan di bawah bulan terang' },
      teaches: ['月饼', '庆祝', '亮', '挂', '猜'],
      exercises: [
        {
          kind: K.NewWord,
          word: '月饼',
          example: say(
            ['八', '月', '十', '五', '，', '大家', '一起', '吃', '月饼', '。'],
            'On the 15th day of the eighth month, everyone eats mooncakes together.',
            'Pada tanggal 15 bulan kedelapan, semua orang makan kue bulan bersama.',
          ),
        },
        { kind: K.ChooseMeaning, word: '月饼', options: ['月饼', '面包', '米饭'] },
        {
          kind: K.NewWord,
          word: '庆祝',
          example: say(
            ['我们', '一起', '庆祝', '节日', '吧', '。'],
            "Let's celebrate the festival together.",
            'Ayo kita rayakan hari raya bersama.',
          ),
        },
        { kind: K.Listen, word: '庆祝', options: ['庆祝', '请客', '清楚'] },
        {
          kind: K.NewWord,
          word: '亮',
          example: say(
            ['今天', '晚上', '的', '月亮', '很', '亮', '。'],
            'The moon is very bright tonight.',
            'Bulan malam ini sangat terang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '挂',
          example: say(
            ['李明', '把', '灯', '挂', '在', '门口', '。'],
            'Li Ming hangs the lantern by the door.',
            'Li Ming menggantung lampu di depan pintu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '挂', options: ['挂', '亮', '庆祝'] },
        {
          kind: K.NewWord,
          word: '猜',
          example: say(['你', '猜', '，', '这', '是', '什么', '？'], 'Guess what this is.', 'Coba tebak, ini apa?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 271〕 有A有B: lively and full', id: '〔四级 271〕 有A有B: ramai dan lengkap' },
            pattern: '有 + A + 有 + B',
            rule: {
              en: 'Put 有 before two related one-syllable words to paint a full, lively picture: 有说有笑 "chatting and laughing", 有吃有喝 "plenty to eat and drink". It often comes before 地 and a verb.',
              id: 'Letakkan 有 di depan dua kata satu suku kata yang berhubungan untuk menggambarkan suasana yang lengkap dan ramai: 有说有笑 "mengobrol dan tertawa", 有吃有喝 "banyak makanan dan minuman". Sering diikuti 地 dan kata kerja.',
            },
            examples: [
              say(
                ['大家', '有', '说', '有', '笑', '地', '吃', '月饼', '。'],
                'Everyone eats mooncakes, chatting and laughing.',
                'Semua orang makan kue bulan sambil mengobrol dan tertawa.',
              ),
              say(
                ['桌子', '上', '有', '吃', '有', '喝', '，', '大家', '都', '很', '高兴', '。'],
                'There is plenty to eat and drink on the table, and everyone is happy.',
                'Di meja ada banyak makanan dan minuman, semua orang senang.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '一起', '庆祝', '节日', '吧', '。'],
            "Let's celebrate the festival together.",
            'Ayo kita rayakan hari raya bersama.',
          ),
          distractors: ['吗', '得'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '猜', '，', '月饼', '里', '有', '什么', '？'], "Guess what's inside the mooncake.", 'Coba tebak, di dalam kue bulan ada apa?'),
          options: [
            say(['我', '猜', '是', '水果', '。'], "I guess it's fruit.", 'Saya tebak isinya buah.'),
            say(['我', '把', '灯', '挂', '在', '门口', '了', '。'], 'I hung the lantern by the door.', 'Saya sudah menggantung lampu di depan pintu.'),
            say(['我', '不', '想', '去', '。'], "I don't want to go.", 'Saya tidak mau pergi.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['晚会', '上', '大家', '怎么样', '？'],
            'How was everyone at the party?',
            'Bagaimana semua orang di pesta?',
          ),
          options: [
            say(['月亮', '在', '天', '上', '。'], 'The moon is in the sky.', 'Bulan ada di langit.'),
            say(['大家', '有', '说', '有', '笑', '，', '很', '开心', '。'], 'Everyone chatted and laughed; they were very happy.', 'Semua orang mengobrol dan tertawa, sangat senang.'),
            say(['我', '猜', '不', '到', '。'], "I can't guess.", 'Saya tidak bisa menebak.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '庆祝', options: ['qìngzhù', 'qīngzhù', 'qìngzhú'] },
        {
          kind: K.Speak,
          sentence: say(
            ['今天', '晚上', '的', '月亮', '特别', '亮', '。'],
            'The moon is especially bright tonight.',
            'Bulan malam ini terang sekali.',
          ),
        },
        { kind: K.Write, word: '猜', char: '猜' },
        { kind: K.Match, words: ['月饼', '庆祝', '亮', '挂', '猜'] },
      ],
    },
    {
      id: 'hsk4-u17-l2',
      title: { en: 'Knocking at Grandma’s door', id: 'Mengetuk pintu rumah Nenek' },
      teaches: ['老家', '敲', '孙子', '孙女', '亲戚'],
      exercises: [
        {
          kind: K.NewWord,
          word: '老家',
          example: say(
            ['李明', '的', '爷爷', '奶奶', '住', '在', '老家', '。'],
            "Li Ming's grandparents live in the family home.",
            'Kakek dan nenek Li Ming tinggal di rumah asal keluarga.',
          ),
        },
        { kind: K.ChooseMeaning, word: '老家', options: ['老家', '老师', '学校'] },
        {
          kind: K.NewWord,
          word: '敲',
          example: say(['丽娜', '敲', '了', '敲', '门', '。'], 'Rina knocked on the door.', 'Rina mengetuk pintu.'),
        },
        {
          kind: K.NewWord,
          word: '孙子',
          example: say(
            ['李明', '是', '爷爷', '奶奶', '的', '孙子', '。'],
            "Li Ming is his grandparents' grandson.",
            'Li Ming adalah cucu laki-laki kakek dan neneknya.',
          ),
        },
        { kind: K.Listen, word: '孙子', options: ['孙子', '孙女', '儿子'] },
        {
          kind: K.NewWord,
          word: '孙女',
          example: say(
            ['奶奶', '很', '喜欢', '丽娜', '，', '就', '像', '喜欢', '自己', '的', '孙女', '一样', '。'],
            'Grandma likes Rina just as she likes her own granddaughter.',
            'Nenek menyukai Rina seperti menyukai cucu perempuannya sendiri.',
          ),
        },
        { kind: K.ChooseMeaning, word: '孙女', options: ['孙女', '孙子', '女儿'] },
        {
          kind: K.NewWord,
          word: '亲戚',
          example: say(
            ['八', '月', '十', '五', '那', '天', '，', '很', '多', '亲戚', '都', '来', '了', '。'],
            'On the 15th of the eighth month, lots of relatives came.',
            'Pada tanggal 15 bulan kedelapan, banyak kerabat datang.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(['有', '人', '在', '敲', '门', '。'], 'Someone is knocking at the door.', 'Ada orang yang mengetuk pintu.'),
          distractors: ['们', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '家', '的', '亲戚', '多', '吗', '？'], 'Does your family have many relatives?', 'Apakah keluargamu punya banyak kerabat?'),
          options: [
            say(['有', '人', '在', '敲', '门', '。'], 'Someone is knocking at the door.', 'Ada orang yang mengetuk pintu.'),
            say(['是', '我', '的', '孙女', '。'], "She's my granddaughter.", 'Dia cucu perempuan saya.'),
            say(['很', '多', '，', '过年', '的', '时候', '家', '里', '人', '特别', '多', '。'], 'Lots. At New Year our home is full of people.', 'Banyak. Saat tahun baru rumah kami penuh orang.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '亲戚', options: ['qīnqi', 'qīnqī', 'qǐnqi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['李明', '的', '爷爷', '奶奶', '住', '在', '老家', '。'],
            "Li Ming's grandparents live in the family home.",
            'Kakek dan nenek Li Ming tinggal di rumah asal keluarga.',
          ),
        },
        { kind: K.Write, word: '孙子', char: '孙' },
        { kind: K.Match, words: ['老家', '敲', '孙子', '孙女', '亲戚'] },
      ],
    },
    {
      id: 'hsk4-u17-l3',
      title: { en: 'Holidays in Rina’s hometown', id: 'Hari libur di kampung halaman Rina' },
      teaches: ['民族', '家乡', '节假日', '假日', '兄弟'],
      exercises: [
        {
          kind: K.NewWord,
          word: '民族',
          example: say(
            ['印度尼西亚', '有', '很', '多', '民族', '。'],
            'Indonesia has many ethnic groups.',
            'Indonesia punya banyak suku bangsa.',
          ),
        },
        { kind: K.Listen, word: '民族', options: ['民族', '名字', '米饭'] },
        {
          kind: K.NewWord,
          word: '家乡',
          example: say(['丽娜', '的', '家乡', '是', '雅加达', '。'], "Rina's hometown is Jakarta.", 'Kampung halaman Rina adalah Jakarta.'),
        },
        { kind: K.ChooseMeaning, word: '家乡', options: ['家乡', '民族', '老家'] },
        {
          kind: K.NewWord,
          word: '节假日',
          example: say(
            ['印度尼西亚', '的', '节假日', '很', '多', '。'],
            'Indonesia has a lot of public holidays.',
            'Indonesia punya banyak hari libur nasional.',
          ),
        },
        {
          kind: K.NewWord,
          word: '假日',
          example: say(
            ['假日', '的', '时候', '，', '公园', '里', '人', '很', '多', '。'],
            'On days off, the park is full of people.',
            'Saat hari libur, taman penuh orang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '兄弟',
          example: say(
            ['李明', '的', '爸爸', '有', '三', '个', '兄弟', '。'],
            "Li Ming's dad has three brothers.",
            'Ayah Li Ming punya tiga saudara laki-laki.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 320〕 不是……，就是……: if not A, then B', id: '〔四级 320〕 不是……，就是……: kalau tidak A, ya B' },
            pattern: '不是 + A，就是 + B',
            rule: {
              en: 'Use 不是 A，就是 B to say it is always one of two things: "either A or B". It often describes habits: on holidays he is either at home or out with friends.',
              id: 'Pakai 不是 A，就是 B untuk mengatakan selalu salah satu dari dua hal: "kalau tidak A, ya B". Sering dipakai untuk kebiasaan: saat libur dia kalau tidak di rumah, ya pergi dengan teman.',
            },
            examples: [
              say(
                ['节假日', '李明', '不', '是', '回', '老家', '，', '就', '是', '去', '旅游', '。'],
                'On holidays Li Ming either goes back to the family home or goes travelling.',
                'Saat hari libur, Li Ming kalau tidak pulang ke rumah keluarga, ya pergi berwisata.',
              ),
              say(
                ['这', '几', '天', '不', '是', '刮', '风', '，', '就', '是', '下雨', '。'],
                "These last few days it's been either windy or rainy.",
                'Beberapa hari ini kalau tidak berangin, ya hujan.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['假日', '我', '常常', '和', '兄弟', '去', '公园', '。'],
            'On days off I often go to the park with my brothers.',
            'Saat hari libur saya sering pergi ke taman dengan saudara laki-laki saya.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '的', '家乡', '有', '什么', '节日', '？'],
            'What festivals are there in your hometown?',
            'Ada hari raya apa di kampung halamanmu?',
          ),
          options: [
            say(['我', '有', '两', '个', '兄弟', '。'], 'I have two brothers.', 'Saya punya dua saudara laki-laki.'),
            say(
              ['我们', '那儿', '民族', '很', '多', '，', '节日', '也', '很', '多', '。'],
              'There are many ethnic groups where I come from, so there are many festivals too.',
              'Di tempat kami ada banyak suku bangsa, jadi hari rayanya juga banyak.',
            ),
            say(['假日', '公园', '里', '人', '很', '多', '。'], 'The park is crowded on days off.', 'Taman ramai saat hari libur.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '民族', options: ['mínzú', 'mìnzú', 'mínzǔ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['印度尼西亚', '有', '很', '多', '民族', '，', '节假日', '也', '很', '多', '。'],
            'Indonesia has many ethnic groups and many public holidays.',
            'Indonesia punya banyak suku bangsa dan banyak hari libur.',
          ),
        },
        { kind: K.Write, word: '民族', char: '民' },
        { kind: K.Match, words: ['民族', '家乡', '节假日', '假日', '兄弟'] },
      ],
    },
    {
      id: 'hsk4-u17-l4',
      title: { en: 'Red envelopes at year-end', id: 'Angpau di akhir tahun' },
      teaches: ['月份', '末', '年底', '红包', '到来'],
      exercises: [
        {
          kind: K.NewWord,
          word: '月份',
          example: say(['一', '年', '有', '十', '二', '个', '月份', '。'], 'A year has twelve months.', 'Satu tahun ada dua belas bulan.'),
        },
        {
          kind: K.NewWord,
          word: '末',
          example: say(
            ['这', '个', '月', '末', '我们', '要', '考试', '。'],
            'We have an exam at the end of this month.',
            'Akhir bulan ini kami ada ujian.',
          ),
        },
        { kind: K.ChooseMeaning, word: '末', options: ['末', '月份', '到来'] },
        {
          kind: K.NewWord,
          word: '年底',
          example: say(['年底', '李明', '要', '回', '老家', '。'], 'Li Ming is going back to the family home at the end of the year.', 'Li Ming akan pulang ke rumah keluarga di akhir tahun.'),
        },
        {
          kind: K.NewWord,
          word: '红包',
          example: say(
            ['过年', '的', '时候', '，', '爷爷', '给', '孙子', '孙女', '红包', '。'],
            'At New Year, Grandpa gives red envelopes to his grandchildren.',
            'Saat tahun baru, Kakek memberi angpau kepada cucu-cucunya.',
          ),
        },
        { kind: K.Listen, word: '红包', options: ['红包', '面包', '书包'] },
        {
          kind: K.NewWord,
          word: '到来',
          example: say(['新年', '快要', '到来', '了', '。'], 'The New Year is about to arrive.', 'Tahun baru akan segera tiba.'),
        },
        { kind: K.ChooseMeaning, word: '年底', options: ['年底', '月份', '红包'] },
        {
          kind: K.Build,
          sentence: say(
            ['年底', '爷爷', '给', '我', '一', '个', '红包', '。'],
            'At the end of the year Grandpa gave me a red envelope.',
            'Di akhir tahun Kakek memberi saya angpau.',
          ),
          distractors: ['吗', '们'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['新年', '快要', '到来', '了', '，', '你', '想', '对', '王', '老师', '说', '什么', '？'],
            'New Year is nearly here. What would you like to say to Teacher Wang?',
            'Tahun baru hampir tiba. Kamu ingin bilang apa kepada Guru Wang?',
          ),
          options: [
            say(['一', '年', '有', '十', '二', '个', '月份', '。'], 'A year has twelve months.', 'Satu tahun ada dua belas bulan.'),
            say(['我', '年底', '回', '家', '。'], "I'm going home at the end of the year.", 'Saya pulang di akhir tahun.'),
            say(
              ['新年', '快乐', '！', '希望', '您', '身体', '健康', '！'],
              'Happy New Year! I hope you stay healthy!',
              'Selamat tahun baru! Semoga Anda sehat selalu!',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '到来', options: ['dàolái', 'dāolái', 'dàolǎi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['新年', '快要', '到来', '了', '，', '大家', '都', '很', '开心', '。'],
            'New Year is almost here, and everyone is happy.',
            'Tahun baru hampir tiba, semua orang senang.',
          ),
        },
        { kind: K.Write, word: '年底', char: '底' },
        { kind: K.Match, words: ['月份', '末', '年底', '红包', '到来'] },
      ],
    },
    {
      id: 'hsk4-u17-review',
      title: { en: 'Review: Mid-Autumn night', id: 'Ulasan: malam kue bulan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '月饼', options: ['月饼', '红包', '亲戚'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '八', '月', '十', '五', '那', '天', '，', '李明', '带', '丽娜', '回', '老家', '。',
              '爷爷', '奶奶', '在', '门口', '挂', '了', '灯', '。',
              '亲戚', '们', '都', '来', '了', '，', '大家', '有', '说', '有', '笑', '地', '吃', '月饼', '。',
              '晚上', '的', '月亮', '特别', '亮', '。',
              '丽娜', '那', '天', '去', '了', '哪儿', '？',
            ],
            "On the 15th of the eighth month, Li Ming took Rina back to his family home. His grandparents hung lanterns by the door. All the relatives came, and everyone ate mooncakes, chatting and laughing. The moon was especially bright that night. Where did Rina go that day?",
            'Pada tanggal 15 bulan kedelapan, Li Ming mengajak Rina ke rumah keluarganya. Kakek dan nenek menggantung lampu di depan pintu. Semua kerabat datang, dan semua orang makan kue bulan sambil mengobrol dan tertawa. Malam itu bulan terang sekali. Ke mana Rina pergi hari itu?',
          ),
          options: [
            say(['她', '回', '雅加达', '了', '。'], 'She went back to Jakarta.', 'Dia pulang ke Jakarta.'),
            say(['她', '去', '了', '李明', '的', '老家', '。'], "She went to Li Ming's family home.", 'Dia pergi ke rumah keluarga Li Ming.'),
            say(['她', '在', '学校', '考试', '。'], 'She had an exam at school.', 'Dia ujian di sekolah.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['节假日', '你', '常常', '做', '什么', '？'], 'What do you usually do on holidays?', 'Apa yang biasanya kamu lakukan saat hari libur?'),
          options: [
            say(['今天', '是', '年底', '。'], "It's the end of the year today.", 'Hari ini akhir tahun.'),
            say(['我', '有', '三', '个', '兄弟', '。'], 'I have three brothers.', 'Saya punya tiga saudara laki-laki.'),
            say(
              ['我', '不', '是', '在', '家', '休息', '，', '就', '是', '去', '看', '朋友', '。'],
              'I either rest at home or go to see friends.',
              'Saya kalau tidak istirahat di rumah, ya pergi menemui teman.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['奶奶', '把', '红包', '给', '了', '孙女', '。'],
            'Grandma gave the red envelope to her granddaughter.',
            'Nenek memberikan angpau kepada cucu perempuannya.',
          ),
          distractors: ['吗', '呢'],
        },
        { kind: K.Listen, word: '猜', options: ['猜', '菜', '才'] },
        { kind: K.Tone, word: '家乡', options: ['jiāxiāng', 'jiāxiàng', 'jiǎxiāng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['八', '月', '十', '五', '，', '大家', '有', '说', '有', '笑', '地', '吃', '月饼', '。'],
            'On the 15th of the eighth month, everyone eats mooncakes, chatting and laughing.',
            'Pada tanggal 15 bulan kedelapan, semua orang makan kue bulan sambil mengobrol dan tertawa.',
          ),
        },
        { kind: K.Write, word: '月饼', char: '饼' },
        { kind: K.Match, words: ['亲戚', '家乡', '红包', '到来', '敲'] },
      ],
    },
  ],
};
