import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U17_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U17_TEXT: Passage = {
  title: { en: 'The fifteenth night', id: 'Malam tanggal lima belas' },
  lines: [
    { sentence: say(['八', '月', '十', '五', '那', '天', '，', '李明', '邀请', '我', '去', '他', '的', '老家', '过节', '。'], 'On the fifteenth day of the eighth month, Li Ming invited me to his family home for the festival.', 'Pada tanggal lima belas bulan delapan, Li Ming mengundangku ke kampung halamannya untuk merayakan hari raya.') },
    { sentence: say(['他', '的', '老家', '在', '北京', '附近', '的', '一', '个', '小', '城市', '，', '坐', '车', '两', '个', '多', '小时', '就', '到', '了', '。'], 'His family home is in a small town near Beijing, just over two hours away by car.', 'Kampungnya di kota kecil dekat Beijing, sekitar dua jam lebih naik kendaraan.') },
    { sentence: say(['我们', '敲', '门', '的', '时候', '，', '李明', '的', '奶奶', '马上', '就', '开', '了', '门', '。'], 'When we knocked, Li Ming\'s grandma opened the door at once.', 'Saat kami mengetuk pintu, nenek Li Ming langsung membukanya.') },
    { sentence: say(['那', '天', '来', '了', '很', '多', '亲戚', '，', '家', '里', '有', '老', '有', '小', '，', '非常', '热闹', '。'], 'Lots of relatives came that day, old and young, and the house was very lively.', 'Hari itu banyak kerabat datang, tua dan muda, rumah sangat ramai.') },
    { sentence: say(['晚上', '，', '大家', '坐', '在', '院子', '里', '，', '一边', '吃', '月饼', '，', '一边', '看', '月亮', '。'], 'In the evening everyone sat in the yard, eating mooncakes and watching the moon.', 'Malam harinya semua duduk di halaman, makan kue bulan sambil melihat bulan.') },
    { sentence: say(['那', '天', '的', '月亮', '又', '大', '又', '亮', '，', '好像', '就', '挂', '在', '树', '上', '。'], 'The moon that night was big and bright, as if hanging in the tree.', 'Bulan malam itu besar dan terang, seolah tergantung di pohon.') },
    { sentence: say(['奶奶', '让', '孙子', '孙女', '们', '猜', '月饼', '里', '有', '什么', '，', '猜', '对', '的', '人', '可以', '得到', '一', '个', '小', '礼物', '。'], 'Grandma had the grandchildren guess what was inside the mooncakes; whoever guessed right got a little present.', 'Nenek menyuruh para cucu menebak isi kue bulan; yang benar dapat hadiah kecil.') },
    { sentence: say(['我', '猜', '对', '了', '两', '次', '，', '大家', '都', '说', '我', '真', '棒', '。'], 'I guessed right twice, and everyone said I was brilliant.', 'Aku menebak benar dua kali, semua bilang aku hebat.') },
    { sentence: say(['这', '让', '我', '想', '起', '了', '家乡', '，', '在', '印度尼西亚', '，', '节日', '的', '时候', '家人', '也', '会', '聚', '在', '一起', '庆祝', '。'], 'It reminded me of home: in Indonesia, families also get together to celebrate at festivals.', 'Ini mengingatkanku pada kampung halaman; di Indonesia keluarga juga berkumpul merayakan hari raya.') },
    { sentence: say(['虽然', '离', '家', '很', '远', '，', '可是', '那', '天', '晚上', '我', '一点儿', '也', '不', '想', '家', '。'], 'Although I\'m far from home, that night I wasn\'t homesick at all.', 'Meskipun jauh dari rumah, malam itu aku sama sekali tidak rindu rumah.') },
  ],
};

/** HSK4_U17_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U17_TALK: Passage = {
  title: { en: 'Holidays at home', id: 'Hari libur di kampung' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你们', '印度尼西亚', '有', '什么', '节假日', '？'], 'Rina, what holidays do you have in Indonesia?', 'Rina, di Indonesia ada hari libur apa saja?') },
    { speaker: Character.Rina, sentence: say(['很', '多', '！', '我们', '是', '一', '个', '有', '很', '多', '民族', '的', '国家', '，', '节日', '也', '特别', '多', '。'], 'Lots! We\'re a country with many ethnic groups, so there are lots of festivals.', 'Banyak! Negara kami punya banyak suku, jadi hari rayanya juga banyak.') },
    { speaker: Character.Li, sentence: say(['你', '最', '喜欢', '哪个', '节日', '？'], 'Which festival do you like best?', 'Hari raya mana yang paling kamu suka?') },
    { speaker: Character.Rina, sentence: say(['我', '最', '喜欢', '一', '年', '里', '最', '大', '的', '那个', '节日', '，', '那', '时候', '大家', '不', '是', '去', '亲戚', '家', '，', '就', '是', '请', '亲戚', '来', '家', '里', '吃', '饭', '。'], 'I like the biggest festival of the year best. Then everyone either visits relatives or has relatives over for a meal.', 'Aku paling suka hari raya terbesar dalam setahun. Saat itu semua orang kalau tidak berkunjung ke kerabat, ya mengundang kerabat makan di rumah.') },
    { speaker: Character.Li, sentence: say(['听', '起来', '跟', '中国', '的', '新年', '很', '像', '。'], 'That sounds a lot like Chinese New Year.', 'Kedengarannya mirip Tahun Baru Imlek.') },
    { speaker: Character.Rina, sentence: say(['是', '啊', '，', '孩子', '们', '还', '能', '收到', '红包', '呢', '！'], 'Yes, and children get money envelopes too!', 'Iya, anak-anak juga dapat angpao!') },
    { speaker: Character.Li, sentence: say(['中国', '也', '是', '，', '年底', '的', '时候', '，', '孩子', '们', '最', '高兴', '了', '。'], 'Same in China. At the end of the year, kids are happiest.', 'Di Tiongkok juga, akhir tahun anak-anak paling senang.') },
  ],
};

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
  goal: {
    en: 'I can talk about Chinese festivals and compare them with festivals at home.',
    id: 'Saya bisa membicarakan hari raya Tiongkok dan membandingkannya dengan hari raya di negara saya.',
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
            ['新年', '快要', '到来', '了', '，', '你', '想', '对', '刘', '老师', '说', '什么', '？'],
            'New Year is nearly here. What would you like to say to Teacher Liu?',
            'Tahun baru hampir tiba. Kamu ingin bilang apa kepada Guru Liu?',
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
      id: 'hsk4-u17-text',
      title: { en: 'Reading & writing: a family festival', id: 'Membaca & menulis: perayaan keluarga' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U17_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U17_TEXT,
          question: {
            prompt: say(['李明', '的', '老家', '在', '哪儿', '？'], 'Where is Li Ming\'s family home?', 'Di mana kampung halaman Li Ming?'),
            options: [
              say(['在', '北京'], 'In Beijing', 'Di Beijing'),
              say(['在', '北京', '附近', '的', '小', '城市'], 'In a small town near Beijing', 'Di kota kecil dekat Beijing'),
              say(['在', '云南'], 'In Yunnan', 'Di Yunnan'),
              say(['在', '雅加达'], 'In Jakarta', 'Di Jakarta'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U17_TEXT,
          question: {
            prompt: say(['晚上', '大家', '在', '院子', '里', '做', '什么', '？'], 'What did everyone do in the yard in the evening?', 'Apa yang dilakukan semua di halaman malam itu?'),
            options: [
              say(['吃', '月饼', '，', '看', '月亮'], 'Ate mooncakes and watched the moon', 'Makan kue bulan dan melihat bulan'),
              say(['唱', '歌', '跳舞'], 'Sang and danced', 'Bernyanyi dan menari'),
              say(['给', '奶奶', '送', '礼物'], 'Gave Grandma presents', 'Memberi hadiah kepada nenek'),
              say(['打扫', '院子'], 'Cleaned the yard', 'Membersihkan halaman'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U17_TEXT,
          question: {
            prompt: say(['那', '天', '晚上', '丽娜', '觉得', '怎么样', '？'], 'How did Rina feel that night?', 'Bagaimana perasaan Rina malam itu?'),
            options: [
              say(['很', '想', '家'], 'Homesick', 'Rindu rumah'),
              say(['很', '累', '，', '想', '睡觉'], 'Tired and sleepy', 'Lelah dan mengantuk'),
              say(['一点儿', '也', '不', '想', '家'], 'Not homesick at all', 'Sama sekali tidak rindu rumah'),
              say(['有点儿', '生气'], 'A bit annoyed', 'Agak kesal'),
            ],
            answer: 2,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U17_TALK,
          question: {
            prompt: say(['丽娜', '最', '喜欢', '哪个', '节日', '？'], 'Which festival does Rina like best?', 'Hari raya mana yang paling disukai Rina?'),
            options: [
              say(['中国', '的', '新年'], 'Chinese New Year', 'Tahun Baru Imlek'),
              say(['一', '年', '里', '最', '大', '的', '节日'], 'The biggest festival of the year', 'Hari raya terbesar dalam setahun'),
              say(['她', '的', '生日'], 'Her birthday', 'Ulang tahunnya'),
              say(['八', '月', '十', '五'], 'The fifteenth of the eighth month', 'Tanggal lima belas bulan delapan'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U17_TALK,
          question: {
            prompt: say(['那个', '节日', '的', '时候', '孩子', '们', '能', '收到', '什么', '？'], 'What do children get at that festival?', 'Apa yang didapat anak-anak saat hari raya itu?'),
            options: [
              say(['月饼'], 'Mooncakes', 'Kue bulan'),
              say(['新', '衣服'], 'New clothes', 'Baju baru'),
              say(['红包'], 'Money envelopes', 'Angpao'),
              say(['书'], 'Books', 'Buku'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Insert,
          lines: [
            say(['李明', '邀请', '丽娜', '去', '他', '的', '老家', '过节', '。'], 'Li Ming invited Rina to his family home for the festival.', 'Li Ming mengundang Rina ke kampungnya untuk merayakan hari raya.'),
            say(['他们', '敲', '门', '的', '时候', '，', '奶奶', '马上', '就', '开', '了', '门', '。'], 'When they knocked, Grandma opened the door at once.', 'Saat mereka mengetuk, nenek langsung membuka pintu.'),
            say(['那', '天', '来', '了', '很', '多', '亲戚', '，', '非常', '热闹', '。'], 'Lots of relatives came, and it was very lively.', 'Banyak kerabat datang, sangat ramai.'),
            say(['晚上', '，', '大家', '一边', '吃', '月饼', '，', '一边', '看', '月亮', '。'], 'In the evening everyone ate mooncakes and watched the moon.', 'Malam harinya semua makan kue bulan sambil melihat bulan.'),
            say(['奶奶', '让', '孩子', '们', '猜', '月饼', '里', '有', '什么', '。'], 'Grandma had the children guess what was in the mooncakes.', 'Nenek menyuruh anak-anak menebak isi kue bulan.'),
          ],
          removed: [2,4],
          extra: [
            say(['丽娜', '这个', '学期', '开始', '学', '钢琴', '了', '。'], 'Rina started piano lessons this term.', 'Rina mulai belajar piano semester ini.'),
          ],
        },
        {
          kind: K.Compose,
          word: '庆祝',
          model: say(['我们', '一起', '吃', '饭', '，', '庆祝', '她', '的', '生日', '。'], 'We had a meal together to celebrate her birthday.', 'Kami makan bersama merayakan ulang tahunnya.'),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: { en: 'Describe a festival in your hometown: when it is, what people eat and do, and what you like about it. Write at least 80 characters.', id: 'Ceritakan hari raya di kampung halamanmu: kapan, apa yang dimakan dan dilakukan, dan apa yang kamu sukai. Tulis minimal 80 karakter.' },
          minChars: 80,
          targets: ['家乡', '庆祝', '亲戚'],
          checklist: [
            { en: 'I named the festival and said when it is.', id: 'Aku menyebutkan nama hari raya dan waktunya.' },
            { en: 'I described what people eat or do.', id: 'Aku menggambarkan apa yang dimakan atau dilakukan orang.' },
            { en: 'I said what I like most about it.', id: 'Aku menyebutkan apa yang paling kusukai.' },
            { en: 'I used 有A有B or 不是……，就是…… at least once.', id: 'Aku memakai 有A有B atau 不是……，就是…… minimal sekali.' },
          ],
          model: [
            say(['在', '我', '的', '家乡', '，', '最', '热闹', '的', '是', '一', '年', '里', '最', '大', '的', '那个', '节日', '。'], 'In my hometown, the liveliest time is the biggest festival of the year.', 'Di kampung halamanku, yang paling ramai adalah hari raya terbesar dalam setahun.'),
            say(['节日', '的', '前', '几', '天', '，', '妈妈', '就', '开始', '准备', '很', '多', '好吃', '的', '东西', '。'], 'A few days before, Mum starts preparing lots of good food.', 'Beberapa hari sebelumnya, ibu mulai menyiapkan banyak makanan enak.'),
            say(['那', '天', '早上', '，', '我们', '穿', '上', '新', '衣服', '，', '去', '看', '爷爷', '奶奶', '。'], 'That morning we put on new clothes and go to see our grandparents.', 'Pagi itu kami memakai baju baru dan mengunjungi kakek nenek.'),
            say(['下午', '，', '我们', '不', '是', '去', '亲戚', '家', '，', '就', '是', '请', '亲戚', '来', '家', '里', '。'], 'In the afternoon we either visit relatives or have relatives over.', 'Sore harinya kami kalau tidak ke rumah kerabat, ya mengundang kerabat ke rumah.'),
            say(['家', '里', '有', '说', '有', '笑', '，', '大家', '一起', '庆祝', '。'], 'The house is full of talk and laughter as everyone celebrates together.', 'Rumah penuh canda tawa, semua merayakan bersama.'),
            say(['我', '最', '喜欢', '这个', '节日', '，', '因为', '它', '让', '一', '家人', '聚', '在', '一起', '。'], 'I like this festival best because it brings the family together.', 'Aku paling suka hari raya ini karena mempersatukan keluarga.'),
          ],
        },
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
          speaker: Character.Liu,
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
