import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({
  tokens,
  gloss: { en, id },
});

/** HSK4_U13_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U13_TEXT: Passage = {
  title: { en: 'Nearly missing the plane', id: 'Hampir ketinggalan pesawat' },
  lines: [
    { sentence: say(['出发', '那', '天', '，', '我们', '的', '航班', '是', '早上', '九', '点', '的', '。'], 'On the day we left, our flight was at nine in the morning.', 'Pada hari keberangkatan, penerbangan kami jam sembilan pagi.') },
    { sentence: say(['可是', '去', '机场', '的', '路上', '堵车', '了', '，', '我们', '到', '的', '时候', '已经', '八', '点', '了', '。'], 'But there was a traffic jam on the way to the airport, and by the time we arrived it was already eight.', 'Tapi di jalan ke bandara macet, waktu kami tiba sudah jam delapan.') },
    { sentence: say(['机场', '大厅', '里', '的', '旅客', '非常', '多', '，', '到处', '都', '是', '人', '。'], 'The airport hall was packed with passengers; there were people everywhere.', 'Aula bandara penuh penumpang, di mana-mana orang.') },
    { sentence: say(['安检', '的', '时候', '，', '李明', '的', '背包', '超过', '了', '七', '千克', '，', '所以', '他', '拿', '出来', '了', '几', '本', '书', '。'], 'At security Li Ming\'s backpack was over seven kilos, so he took out a few books.', 'Di pemeriksaan keamanan tas Li Ming lebih dari tujuh kilogram, jadi dia mengeluarkan beberapa buku.') },
    { sentence: say(['这', '时候', '，', '广播', '说', '我们', '的', '航班', '开始', '登机', '了', '。'], 'Just then the announcement said our flight had started boarding.', 'Saat itu pengumuman bilang penerbangan kami mulai naik pesawat.') },
    { sentence: say(['李明', '说', '，', '赶快', '走', '吧', '，', '否则', '就', '来不及', '了', '！'], 'Li Ming said, hurry up, or we won\'t make it!', 'Li Ming bilang, cepat, kalau tidak kita tidak akan sempat!') },
    { sentence: say(['我们', '一', '路', '跑', '到', '登机', '口', '，', '差', '一点儿', '就', '错过', '了', '。'], 'We ran all the way to the gate and very nearly missed it.', 'Kami berlari sampai ke gerbang dan hampir saja ketinggalan.') },
    { sentence: say(['上', '了', '飞机', '，', '找', '到', '座位', '，', '我们', '才', '放松', '下来', '。'], 'Only after boarding and finding our seats did we relax.', 'Setelah naik pesawat dan menemukan kursi, kami baru bisa santai.') },
    { sentence: say(['飞机', '准时', '起飞', '了', '，', '中间', '还', '要', '转机', '一', '次', '。'], 'The plane took off on time, and we had to change planes once on the way.', 'Pesawat lepas landas tepat waktu, dan di tengah jalan kami harus transit sekali.') },
    { sentence: say(['下', '次', '坐', '飞机', '，', '我', '一定', '要', '提前', '三', '个', '小时', '到', '机场', '。'], 'Next time I fly, I\'ll definitely get to the airport three hours early.', 'Lain kali naik pesawat, aku pasti akan tiba di bandara tiga jam lebih awal.') },
  ],
};

/** HSK4_U13_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U13_TALK: Passage = {
  title: { en: 'At the gate', id: 'Di gerbang' },
  lines: [
    { speaker: Character.Rina, sentence: say(['李明', '，', '我们', '还', '来得及', '吗', '？'], 'Li Ming, are we still in time?', 'Li Ming, kita masih sempat?') },
    { speaker: Character.Li, sentence: say(['来得及', '，', '还', '有', '二', '十', '分钟', '，', '不过', '要', '快', '一点儿', '。'], 'Yes, there are twenty minutes left, but we need to be quick.', 'Sempat, masih ada dua puluh menit, tapi harus cepat.') },
    { speaker: Character.Rina, sentence: say(['登机', '口', '在', '哪儿', '？'], 'Where\'s the gate?', 'Di mana gerbangnya?') },
    { speaker: Character.Li, sentence: say(['往', '前', '走', '，', '在', '出口', '旁边', '，', '二', '十', '号', '。'], 'Go straight on. It\'s next to the exit, number twenty.', 'Jalan lurus, di sebelah pintu keluar, nomor dua puluh.') },
    { speaker: Character.Rina, sentence: say(['我', '的', '背包', '太', '重', '了', '，', '走', '不', '快', '。'], 'My backpack is too heavy; I can\'t walk fast.', 'Tasku terlalu berat, aku tidak bisa jalan cepat.') },
    { speaker: Character.Li, sentence: say(['给', '我', '吧', '，', '我', '帮', '你', '拿', '。'], 'Give it to me. I\'ll carry it for you.', 'Sini, aku bawakan.') },
    { speaker: Character.Rina, sentence: say(['太', '好', '了', '，', '正好', '赶上', '！'], 'Great, we made it just in time!', 'Bagus, pas sekali sempat!') },
  ],
};

/**
 * HSK4_UNIT13 sends Rina and her friends to the airport for their summer trip:
 * check-in, security, a rush to the gate and a landing. It uses 2025 levels
 * 1–3 plus this unit's level-4 words only. Grammar: 〔四级 272〕来得及/来不及
 * and 〔四级 325〕……，否则……. All text is original.
 */
export const HSK4_UNIT13: Unit = {
  id: 'hsk4-u13',
  level: 4,
  title: { en: 'Setting off', id: 'Berangkat' },
  scene: {
    en: 'Off to the airport for the summer trip: security, a rush to the gate and a flight that almost leaves without them',
    id: 'Ke bandara untuk liburan musim panas: pemeriksaan keamanan, buru-buru ke gerbang, dan pesawat yang hampir berangkat tanpa mereka',
  },
  goal: {
    en: 'I can get through an airport: check-in, security, the gate and changing planes.',
    id: 'Saya bisa melewati bandara: check-in, pemeriksaan keamanan, gerbang, dan transit.',
  },
  emblem: '登机',
  lessons: [
    {
      id: 'hsk4-u13-l1',
      title: { en: 'In the departure hall', id: 'Di aula keberangkatan' },
      teaches: ['航班', '旅客', '大厅', '广播', '登机', '入口'],
      exercises: [
        {
          kind: K.NewWord,
          word: '航班',
          example: say(
            ['我们', '的', '航班', '是', '上午', '十', '点', '的', '。'],
            'Our flight is at ten in the morning.',
            'Penerbangan kami jam sepuluh pagi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '旅客',
          example: say(
            ['放假', '了', '，', '机场', '里', '有', '很', '多', '旅客', '。'],
            'The holidays have started, and the airport is full of travellers.',
            'Sudah libur, di bandara ada banyak penumpang.',
          ),
        },
        { kind: K.Listen, word: '旅客', options: ['旅客', '旅游', '客人'] },
        {
          kind: K.NewWord,
          word: '大厅',
          example: say(
            ['大家', '在', '大厅', '里', '等', '李明', '。'],
            'Everyone waits for Li Ming in the hall.',
            'Semua menunggu Li Ming di aula.',
          ),
        },
        {
          kind: K.NewWord,
          word: '广播',
          example: say(
            ['请', '大家', '注意', '听', '广播', '。'],
            'Everyone, please listen to the announcement.',
            'Semua, harap dengarkan pengumuman.',
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: '广播',
          options: ['广播', '大厅', '航班'],
        },
        {
          kind: K.NewWord,
          word: '登机',
          example: say(['现在', '可以', '登机', '了', '。'], 'You can board now.', 'Sekarang sudah bisa naik pesawat.'),
        },
        {
          kind: K.NewWord,
          word: '入口',
          example: say(
            ['请', '从', '这个', '入口', '进去', '。'],
            'Please go in through this entrance.',
            'Silakan masuk lewat pintu masuk ini.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['旅客', '在', '大厅', '里', '听', '广播', '。'],
            'The passengers listen to the announcement in the hall.',
            'Para penumpang mendengarkan pengumuman di aula.',
          ),
          distractors: ['吗', '入口'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['广播', '说', '什么', '？'], 'What did the announcement say?', 'Pengumumannya bilang apa?'),
          options: [
            say(['我', '喜欢', '听', '音乐', '。'], 'I like listening to music.', 'Saya suka mendengarkan musik.'),
            say(
              ['我们', '的', '航班', '现在', '开始', '登机', '了', '。'],
              'Our flight has started boarding.',
              'Penerbangan kami sudah mulai boarding.',
            ),
            say(['大厅', '很', '大', '。'], 'The hall is big.', 'Aulanya besar.'),
          ],
          answer: 1,
        },
        {
          kind: K.Tone,
          word: '航班',
          options: ['hángbān', 'hángbán', 'hāngbān'],
        },
        {
          kind: K.Speak,
          sentence: say(
            ['请', '大家', '注意', '听', '广播', '。'],
            'Everyone, please listen to the announcement.',
            'Semua, harap dengarkan pengumuman.',
          ),
        },
        { kind: K.Write, word: '入口', char: '入' },
        { kind: K.Match, words: ['航班', '旅客', '大厅', '登机', '入口'] },
      ],
    },
    {
      id: 'hsk4-u13-l2',
      title: { en: 'Through security', id: 'Melewati pemeriksaan keamanan' },
      teaches: ['安检', '背包', '重', '千克', '克', '超过'],
      exercises: [
        {
          kind: K.NewWord,
          word: '安检',
          example: say(
            ['登机', '以前', '要', '先', '安检', '。'],
            'You go through security before boarding.',
            'Sebelum naik pesawat harus pemeriksaan keamanan dulu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '背包',
          example: say(
            ['我', '的', '背包', '里', '有', '电脑', '和', '书', '。'],
            'My backpack has a computer and books in it.',
            'Di ransel saya ada komputer dan buku.',
          ),
        },
        {
          kind: K.ChooseHanzi,
          word: '背包',
          options: ['背包', '书包', '安检'],
        },
        {
          kind: K.NewWord,
          word: '重',
          example: say(
            ['你', '的', '箱子', '太', '重', '了', '！'],
            'Your suitcase is too heavy!',
            'Kopermu terlalu berat!',
          ),
        },
        {
          kind: K.NewWord,
          word: '千克',
          example: say(
            ['这个', '箱子', '有', '二', '十', '千克', '。'],
            'This suitcase weighs twenty kilograms.',
            'Koper ini beratnya dua puluh kilogram.',
          ),
        },
        {
          kind: K.NewWord,
          word: '克',
          example: say(
            ['这个', '面包', '只有', '一', '百', '克', '。'],
            'This bread weighs only a hundred grams.',
            'Roti ini hanya seratus gram.',
          ),
        },
        { kind: K.Listen, word: '克', options: ['克', '可', '客人'] },
        {
          kind: K.NewWord,
          word: '超过',
          example: say(
            ['行李', '不', '能', '超过', '二', '十', '千克', '。'],
            'Luggage cannot be more than twenty kilograms.',
            'Bagasi tidak boleh lebih dari dua puluh kilogram.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '箱子', '没有', '超过', '二', '十', '千克', '。'],
            'My suitcase is not over twenty kilograms.',
            'Koper saya tidak lebih dari dua puluh kilogram.',
          ),
          distractors: ['克', '重'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '的', '背包', '重', '不', '重', '？'],
            'Is your backpack heavy?',
            'Ranselmu berat atau tidak?',
          ),
          options: [
            say(
              ['不', '重', '，', '只有', '五', '千克', '。'],
              'Not heavy, only five kilograms.',
              'Tidak berat, hanya lima kilogram.',
            ),
            say(
              ['我', '已经', '安检', '了', '。'],
              'I have already been through security.',
              'Saya sudah melewati pemeriksaan.',
            ),
            say(
              ['我', '的', '航班', '是', '十', '点', '的', '。'],
              'My flight is at ten.',
              'Penerbangan saya jam sepuluh.',
            ),
          ],
          answer: 0,
        },
        {
          kind: K.Tone,
          word: '超过',
          options: ['chāoguò', 'cháoguò', 'chāoguǒ'],
        },
        {
          kind: K.Speak,
          sentence: say(
            ['登机', '以前', '要', '先', '安检', '。'],
            'You go through security before boarding.',
            'Sebelum naik pesawat harus pemeriksaan keamanan dulu.',
          ),
        },
        { kind: K.Write, word: '重', char: '重' },
        { kind: K.Match, words: ['安检', '背包', '千克', '克', '超过'] },
      ],
    },
    {
      id: 'hsk4-u13-l3',
      title: { en: 'Is there still time?', id: 'Masih sempat?' },
      teaches: ['赶', '赶紧', '赶快', '来得及', '来不及', '否则'],
      exercises: [
        {
          kind: K.NewWord,
          word: '赶',
          example: say(
            ['我们', '要', '赶', '十', '点', '的', '飞机', '。'],
            'We have to catch the ten o’clock plane.',
            'Kami harus mengejar pesawat jam sepuluh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '来得及',
          example: say(
            ['还', '有', '二', '十', '分钟', '，', '来得及', '。'],
            'There are still twenty minutes. We can make it.',
            'Masih ada dua puluh menit, masih sempat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '来不及',
          example: say(
            ['太', '晚', '了', '，', '来不及', '吃', '早饭', '了', '。'],
            "It's too late; there's no time for breakfast.",
            'Sudah terlalu siang, tidak sempat sarapan.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 272〕 来得及 / 来不及',
              id: '〔四级 272〕 来得及 / 来不及',
            },
            pattern: '(还) 来得及 (+ verb) ／ 来不及 (+ verb) (了)',
            rule: {
              en: '来得及 means there is still enough time; 来不及 means it is too late. Both can stand alone or come before a verb: 来不及吃早饭 "no time to eat breakfast". Ask with 来得及吗？',
              id: '来得及 berarti waktunya masih cukup; 来不及 berarti sudah terlambat. Keduanya bisa berdiri sendiri atau di depan kata kerja: 来不及吃早饭 "tidak sempat sarapan". Bertanya dengan 来得及吗？',
            },
            examples: [
              say(
                ['还', '有', '半', '个', '小时', '，', '来得及', '吗', '？'],
                'There is still half an hour. Can we make it?',
                'Masih ada setengah jam, sempat tidak?',
              ),
              say(
                ['飞机', '马上', '就', '要', '起飞', '了', '，', '来不及', '了', '。'],
                'The plane is about to take off. It’s too late.',
                'Pesawat segera lepas landas, sudah tidak sempat.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '赶紧',
          example: say(
            ['飞机', '要', '起飞', '了', '，', '赶紧', '走', '吧', '！'],
            'The plane is about to leave. Hurry up!',
            'Pesawat mau berangkat, cepat-cepat jalan!',
          ),
        },
        {
          kind: K.NewWord,
          word: '赶快',
          example: say(
            ['广播', '说', '要', '登机', '了', '，', '我们', '赶快', '去', '吧', '。'],
            'The announcement says boarding is starting. Let’s go quickly.',
            'Pengumuman bilang mau boarding, ayo segera pergi.',
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: '赶快',
          options: ['赶快', '来得及', '来不及'],
        },
        {
          kind: K.NewWord,
          word: '否则',
          example: say(
            ['快', '走', '吧', '，', '否则', '就', '来不及', '了', '。'],
            'Let’s go now, otherwise it will be too late.',
            'Ayo cepat jalan, kalau tidak nanti tidak sempat.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 325〕 ……，否则……: otherwise',
              id: '〔四级 325〕 ……，否则……: kalau tidak',
            },
            pattern: 'what to do, 否则 + what happens if you don’t',
            rule: {
              en: 'Say what someone should do first, then 否则 and the bad result if they do not: 带上护照，否则不能登机 "bring your passport, otherwise you can’t board". 否则 starts the second half of the sentence.',
              id: 'Sebutkan dulu apa yang harus dilakukan, lalu 否则 dan akibat buruknya kalau tidak: 带上护照，否则不能登机 "bawa paspor, kalau tidak tidak bisa naik pesawat". 否则 membuka bagian kedua kalimat.',
            },
            examples: [
              say(
                ['我们', '要', '早', '一点儿', '出发', '，', '否则', '会', '迟到', '。'],
                'We should set off a bit earlier, otherwise we’ll be late.',
                'Kita harus berangkat lebih awal, kalau tidak akan terlambat.',
              ),
              say(
                ['带', '上', '护照', '，', '否则', '不', '能', '登机', '。'],
                'Take your passport, otherwise you can’t board.',
                'Bawa paspor, kalau tidak tidak bisa naik pesawat.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['快', '走', '吧', '，', '否则', '就', '来不及', '了', '。'],
            'Let’s go now, otherwise it will be too late.',
            'Ayo cepat jalan, kalau tidak nanti tidak sempat.',
          ),
          distractors: ['来得及', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['还', '有', '十', '分钟', '就', '要', '登机', '了', '！'],
            'Boarding starts in ten minutes!',
            'Sepuluh menit lagi boarding!',
          ),
          options: [
            say(['我', '的', '背包', '不', '重', '。'], 'My backpack isn’t heavy.', 'Ransel saya tidak berat.'),
            say(['那', '我们', '赶快', '走', '吧', '！'], 'Then let’s go quickly!', 'Kalau begitu ayo segera jalan!'),
            say(['我', '喜欢', '看', '电影', '。'], 'I like watching films.', 'Saya suka menonton film.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['我们', '先', '去', '吃', '饭', '，', '来得及', '吗', '？'],
            'Shall we eat first? Do we have time?',
            'Kita makan dulu, sempat tidak?',
          ),
          options: [
            say(
              ['来不及', '了', '，', '飞机', '马上', '就', '要', '起飞', '了', '。'],
              'No time, the plane is about to take off.',
              'Tidak sempat, pesawat segera lepas landas.',
            ),
            say(['我', '已经', '到', '家', '了', '。'], 'I’m already home.', 'Saya sudah sampai rumah.'),
            say(
              ['这个', '箱子', '二', '十', '千克', '。'],
              'This suitcase is twenty kilograms.',
              'Koper ini dua puluh kilogram.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '赶紧', options: ['gǎnjǐn', 'gānjǐn', 'gǎnjìn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['飞机', '要', '起飞', '了', '，', '赶紧', '走', '吧', '！'],
            'The plane is about to leave. Hurry up!',
            'Pesawat mau berangkat, cepat-cepat jalan!',
          ),
        },
        { kind: K.Write, word: '赶', char: '赶' },
        { kind: K.Match, words: ['赶', '赶紧', '来得及', '来不及', '否则'] },
      ],
    },
    {
      id: 'hsk4-u13-l4',
      title: { en: 'Don’t miss the plane', id: 'Jangan ketinggalan pesawat' },
      teaches: ['错过', '赶上', '准时', '按时', '迟', '秒'],
      exercises: [
        {
          kind: K.NewWord,
          word: '错过',
          example: say(
            ['快', '一点儿', '，', '别', '错过', '航班', '！'],
            'Be quick, don’t miss the flight!',
            'Cepat sedikit, jangan ketinggalan pesawat!',
          ),
        },
        {
          kind: K.NewWord,
          word: '赶上',
          example: say(
            ['我们', '赶上', '了', '那', '个', '航班', '。'],
            'We caught that flight.',
            'Kami sempat naik penerbangan itu.',
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: '错过',
          options: ['错过', '赶上', '准时'],
        },
        {
          kind: K.NewWord,
          word: '准时',
          example: say(
            ['今天', '飞机', '准时', '起飞', '了', '。'],
            'Today the plane took off on time.',
            'Hari ini pesawat lepas landas tepat waktu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '按时',
          example: say(
            ['请', '大家', '按时', '登机', '。'],
            'Everyone, please board at the set time.',
            'Semua, harap naik pesawat sesuai waktu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '迟',
          example: say(
            ['他', '来', '迟', '了', '，', '没有', '赶上', '飞机', '。'],
            'He came too late and missed the plane.',
            'Dia datang terlambat dan tidak sempat naik pesawat.',
          ),
        },
        { kind: K.Listen, word: '迟', options: ['迟', '吃', '十'] },
        {
          kind: K.NewWord,
          word: '秒',
          example: say(
            ['一', '分钟', '有', '六', '十', '秒', '。'],
            'A minute has sixty seconds.',
            'Satu menit ada enam puluh detik.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '按时', '赶上', '了', '航班', '。'],
            'We caught the flight in time.',
            'Kami sempat naik pesawat sesuai waktu.',
          ),
          distractors: ['错过', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['今天', '的', '飞机', '会', '晚点', '吗', '？'],
            'Will today’s plane be delayed?',
            'Apakah pesawat hari ini akan terlambat?',
          ),
          options: [
            say(['我', '有', '一', '个', '背包', '。'], 'I have a backpack.', 'Saya punya satu ransel.'),
            say(
              ['不', '会', '，', '广播', '说', '准时', '起飞', '。'],
              'No, the announcement says it leaves on time.',
              'Tidak, pengumuman bilang berangkat tepat waktu.',
            ),
            say(
              ['一', '分钟', '有', '六', '十', '秒', '。'],
              'A minute has sixty seconds.',
              'Satu menit ada enam puluh detik.',
            ),
          ],
          answer: 1,
        },
        {
          kind: K.Tone,
          word: '准时',
          options: ['zhǔnshí', 'zhūnshí', 'zhǔnshì'],
        },
        {
          kind: K.Speak,
          sentence: say(
            ['快', '一点儿', '，', '别', '错过', '航班', '！'],
            'Be quick, don’t miss the flight!',
            'Cepat sedikit, jangan ketinggalan pesawat!',
          ),
        },
        { kind: K.Write, word: '秒', char: '秒' },
        { kind: K.Match, words: ['错过', '赶上', '准时', '按时', '秒'] },
      ],
    },
    {
      id: 'hsk4-u13-l5',
      title: { en: 'Landing and changing planes', id: 'Mendarat dan transit' },
      teaches: ['座位', '转机', '降落', '出口', '正好', '重_chong2'],
      exercises: [
        {
          kind: K.NewWord,
          word: '座位',
          example: say(
            ['我', '的', '座位', '在', '李明', '旁边', '。'],
            'My seat is next to Li Ming.',
            'Tempat duduk saya di sebelah Li Ming.',
          ),
        },
        {
          kind: K.NewWord,
          word: '转机',
          example: say(
            ['这个', '航班', '要', '转机', '一', '次', '。'],
            'This flight has one change of planes.',
            'Penerbangan ini harus transit satu kali.',
          ),
        },
        {
          kind: K.NewWord,
          word: '降落',
          example: say(
            ['飞机', '下午', '三', '点', '降落', '。'],
            'The plane lands at three in the afternoon.',
            'Pesawat mendarat jam tiga sore.',
          ),
        },
        {
          kind: K.ChooseHanzi,
          word: '降落',
          options: ['降落', '转机', '座位'],
        },
        {
          kind: K.NewWord,
          word: '出口',
          example: say(
            ['下', '飞机', '以后', '，', '从', '出口', '出去', '。'],
            'After getting off the plane, go out through the exit.',
            'Setelah turun dari pesawat, keluar lewat pintu keluar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '正好',
          example: say(
            ['我们', '到', '的', '时候', '，', '正好', '开始', '登机', '。'],
            'Boarding started just as we arrived.',
            'Pas kami sampai, boarding dimulai.',
          ),
        },
        {
          kind: K.NewWord,
          word: '重_chong2',
          example: say(
            ['名字', '写', '错', '了', '，', '要', '重_chong2', '写', '。'],
            'The name is written wrong; it has to be written again.',
            'Namanya salah tulis, harus ditulis ulang.',
          ),
        },
        { kind: K.Listen, word: '出口', options: ['出口', '入口', '出来'] },
        {
          kind: K.Build,
          sentence: say(
            ['飞机', '准时', '降落', '了', '。'],
            'The plane landed on time.',
            'Pesawat mendarat tepat waktu.',
          ),
          distractors: ['转机', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我们', '要', '转机', '吗', '？'], 'Do we have to change planes?', 'Apakah kita harus transit?'),
          options: [
            say(['我', '的', '座位', '很', '舒服', '。'], 'My seat is comfortable.', 'Tempat duduk saya nyaman.'),
            say(['出口', '在', '那边', '。'], 'The exit is over there.', 'Pintu keluar di sebelah sana.'),
            say(
              ['不', '用', '，', '飞机', '一直', '飞', '到', '那儿', '。'],
              'No, the plane goes straight there.',
              'Tidak, pesawatnya langsung sampai.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Tone,
          word: '降落',
          options: ['jiàngluò', 'jiāngluò', 'jiàngluō'],
        },
        {
          kind: K.Speak,
          sentence: say(
            ['下', '飞机', '以后', '，', '从', '出口', '出去', '。'],
            'After getting off the plane, go out through the exit.',
            'Setelah turun dari pesawat, keluar lewat pintu keluar.',
          ),
        },
        { kind: K.Write, word: '座位', char: '座' },
        { kind: K.Match, words: ['座位', '转机', '降落', '出口', '正好'] },
      ],
    },
    {
      id: 'hsk4-u13-text',
      title: { en: 'Reading & writing: just in time', id: 'Membaca & menulis: tepat waktu' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U13_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U13_TEXT,
          question: {
            prompt: say(['他们', '到', '机场', '的', '时候', '几', '点', '了', '？'], 'What time was it when they got to the airport?', 'Jam berapa mereka tiba di bandara?'),
            options: [
              say(['七', '点'], 'Seven', 'Jam tujuh'),
              say(['八', '点'], 'Eight', 'Jam delapan'),
              say(['九', '点'], 'Nine', 'Jam sembilan'),
              say(['十', '点'], 'Ten', 'Jam sepuluh'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U13_TEXT,
          question: {
            prompt: say(['安检', '的', '时候', '发生', '了', '什么', '？'], 'What happened at security?', 'Apa yang terjadi di pemeriksaan keamanan?'),
            options: [
              say(['丽娜', '的', '背包', '太', '重', '了'], 'Rina\'s backpack was too heavy', 'Tas Rina terlalu berat'),
              say(['李明', '忘', '了', '带', '书'], 'Li Ming forgot his books', 'Li Ming lupa membawa buku'),
              say(['李明', '的', '背包', '超过', '了', '七', '千克'], 'Li Ming\'s backpack was over seven kilos', 'Tas Li Ming lebih dari tujuh kilogram'),
              say(['广播', '说', '航班', '推迟', '了'], 'The announcement said the flight was delayed', 'Pengumuman bilang penerbangan ditunda'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U13_TEXT,
          question: {
            prompt: say(['下', '次', '坐', '飞机', '，', '丽娜', '要', '怎么', '做', '？'], 'What will Rina do next time she flies?', 'Apa yang akan dilakukan Rina lain kali naik pesawat?'),
            options: [
              say(['提前', '三', '个', '小时', '到', '机场'], 'Get to the airport three hours early', 'Tiba di bandara tiga jam lebih awal'),
              say(['不', '带', '背包'], 'Not take a backpack', 'Tidak membawa tas'),
              say(['坐', '地铁', '去', '机场'], 'Take the subway to the airport', 'Naik kereta ke bandara'),
              say(['不', '转机'], 'Not change planes', 'Tidak transit'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U13_TALK,
          question: {
            prompt: say(['登机', '口', '在', '哪儿', '？'], 'Where is the gate?', 'Di mana gerbangnya?'),
            options: [
              say(['在', '入口', '旁边'], 'Next to the entrance', 'Di sebelah pintu masuk'),
              say(['在', '出口', '旁边'], 'Next to the exit', 'Di sebelah pintu keluar'),
              say(['在', '大厅', '里'], 'In the hall', 'Di aula'),
              say(['在', '安检', '前面'], 'Before security', 'Sebelum pemeriksaan keamanan'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U13_TALK,
          question: {
            prompt: say(['李明', '帮', '丽娜', '做', '了', '什么', '？'], 'How did Li Ming help Rina?', 'Apa yang dibantu Li Ming untuk Rina?'),
            options: [
              say(['帮', '她', '找', '座位'], 'Found her seat', 'Mencarikan kursinya'),
              say(['帮', '她', '买', '票'], 'Bought her ticket', 'Membelikan tiketnya'),
              say(['帮', '她', '听', '广播'], 'Listened to the announcement', 'Mendengarkan pengumuman'),
              say(['帮', '她', '拿', '背包'], 'Carried her backpack', 'Membawakan tasnya'),
            ],
            answer: 3,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Insert,
          lines: [
            say(['出发', '那', '天', '，', '路上', '堵车', '了', '。'], 'On the day they left, there was a traffic jam.', 'Pada hari keberangkatan, jalanan macet.'),
            say(['他们', '到', '机场', '的', '时候', '已经', '八', '点', '了', '。'], 'When they reached the airport it was already eight.', 'Waktu mereka tiba di bandara sudah jam delapan.'),
            say(['安检', '的', '时候', '，', '李明', '拿', '出来', '几', '本', '书', '。'], 'At security Li Ming took out a few books.', 'Di pemeriksaan keamanan Li Ming mengeluarkan beberapa buku.'),
            say(['这', '时候', '，', '航班', '开始', '登机', '了', '。'], 'Just then the flight started boarding.', 'Saat itu penerbangan mulai naik pesawat.'),
            say(['他们', '一', '路', '跑', '到', '登机', '口', '。'], 'They ran all the way to the gate.', 'Mereka berlari sampai ke gerbang.'),
            say(['最后', '，', '他们', '正好', '赶上', '了', '飞机', '。'], 'In the end they caught the plane just in time.', 'Akhirnya mereka pas sekali sempat naik pesawat.'),
          ],
          removed: [2,5],
          extra: [
            say(['他们', '提前', '一', '个', '月', '订', '好', '了', '旅馆', '。'], 'They had booked the hotel a month ahead.', 'Mereka sudah memesan hotel sebulan sebelumnya.'),
          ],
        },
        {
          kind: K.Compose,
          word: '否则',
          model: say(['快', '一点儿', '走', '吧', '，', '否则', '就', '要', '迟到', '了', '。'], 'Let\'s hurry, or we\'ll be late.', 'Ayo cepat, kalau tidak kita akan terlambat.'),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: { en: 'Write about a time you were nearly late or almost missed something. What happened, and what did you learn? Write at least 80 characters.', id: 'Tulis tentang saat kamu hampir terlambat atau ketinggalan sesuatu. Apa yang terjadi, dan apa pelajarannya? Tulis minimal 80 karakter.' },
          minChars: 80,
          targets: ['来不及', '赶紧', '准时'],
          checklist: [
            { en: 'I said when and where it happened.', id: 'Aku menyebutkan kapan dan di mana kejadiannya.' },
            { en: 'I explained why I was nearly late.', id: 'Aku menjelaskan mengapa aku hampir terlambat.' },
            { en: 'I said how it ended and what I learned.', id: 'Aku menyebutkan akhirnya dan pelajarannya.' },
            { en: 'I used 来得及 / 来不及 or 否则 at least once.', id: 'Aku memakai 来得及 / 来不及 atau 否则 minimal sekali.' },
          ],
          model: [
            say(['上', '个', '月', '有', '一', '次', '考试', '，', '早上', '八', '点', '开始', '。'], 'Last month I had an exam that started at eight in the morning.', 'Bulan lalu aku ada ujian yang mulai jam delapan pagi.'),
            say(['那', '天', '我', '起', '晚', '了', '，', '醒', '来', '的', '时候', '已经', '七', '点', '半', '了', '。'], 'That day I overslept; when I woke up it was already half past seven.', 'Hari itu aku bangun kesiangan; waktu bangun sudah jam setengah delapan.'),
            say(['我', '想', '，', '这', '下', '来不及', '了', '！'], 'I thought: now I\'ll never make it!', 'Aku berpikir: sekarang tidak akan sempat!'),
            say(['我', '赶紧', '穿', '好', '衣服', '，', '没有', '吃', '早饭', '就', '跑', '出', '了', '门', '。'], 'I quickly got dressed and ran out without breakfast.', 'Aku buru-buru berpakaian dan lari keluar tanpa sarapan.'),
            say(['还', '好', '学校', '不', '远', '，', '我', '七', '点', '五', '十', '分', '到', '了', '教室', '，', '正好', '赶上', '考试', '。'], 'Luckily school isn\'t far; I reached the classroom at 7:50, just in time for the exam.', 'Untung sekolah tidak jauh; aku tiba di kelas jam 7.50, pas untuk ujian.'),
            say(['从', '那', '天', '以后', '，', '我', '每', '天', '晚上', '都', '早', '一点儿', '睡觉', '，', '早上', '准时', '起床', '。'], 'Since that day I go to bed earlier every night and get up on time in the morning.', 'Sejak hari itu aku tidur lebih awal setiap malam dan bangun tepat waktu.'),
          ],
        },
      ],
    },
    {
      id: 'hsk4-u13-review',
      title: { en: 'Review: just in time', id: 'Ulasan: tepat pada waktunya' },
      teaches: [],
      exercises: [
        {
          kind: K.ChooseHanzi,
          word: '航班',
          options: ['航班', '旅客', '广播'],
        },
        {
          kind: K.Listen,
          word: '来不及',
          options: ['来不及', '来得及', '超过'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '我们',
              '的',
              '航班',
              '是',
              '上午',
              '十',
              '点',
              '的',
              '。',
              '我们',
              '九',
              '点',
              '才',
              '到',
              '机场',
              '，',
              '安检',
              '的',
              '人',
              '很',
              '多',
              '。',
              '我们',
              '赶紧',
              '跑',
              '到',
              '入口',
              '，',
              '正好',
              '赶上',
              '登机',
              '。',
              '我们',
              '赶上',
              '飞机',
              '了',
              '吗',
              '？',
            ],
            'Our flight was at ten. We only got to the airport at nine, and the security line was long. We ran to the gate and got there just as boarding began. Did we catch the plane?',
            'Penerbangan kami jam sepuluh. Kami baru sampai bandara jam sembilan, antrean pemeriksaan panjang. Kami cepat-cepat lari ke pintu masuk dan pas sempat boarding. Apakah kami sempat naik pesawat?',
          ),
          options: [
            say(['没有', '，', '你们', '错过', '了', '。'], 'No, you missed it.', 'Tidak, kalian ketinggalan.'),
            say(
              ['赶上', '了', '，', '正好', '来得及', '。'],
              'Yes, you made it just in time.',
              'Sempat, pas masih keburu.',
            ),
            say(['飞机', '晚点', '了', '。'], 'The plane was delayed.', 'Pesawatnya terlambat.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['带', '上', '护照', '，', '否则', '不', '能', '登机', '。'],
            'Take your passport, otherwise you can’t board.',
            'Bawa paspor, kalau tidak tidak bisa naik pesawat.',
          ),
          distractors: ['出口', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '的', '箱子', '超过', '二', '十', '千克', '了', '吗', '？'],
            'Is your suitcase over twenty kilograms?',
            'Apakah kopermu lebih dari dua puluh kilogram?',
          ),
          options: [
            say(
              ['没有', '，', '只有', '十', '八', '千克', '。'],
              'No, only eighteen kilograms.',
              'Tidak, hanya delapan belas kilogram.',
            ),
            say(['飞机', '三', '点', '降落', '。'], 'The plane lands at three.', 'Pesawat mendarat jam tiga.'),
            say(['我', '的', '座位', '在', '这儿', '。'], 'My seat is here.', 'Tempat duduk saya di sini.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '错过', options: ['cuòguò', 'cuōguò', 'cuòguǒ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['还', '有', '二', '十', '分钟', '，', '来得及', '。'],
            'There are still twenty minutes. We can make it.',
            'Masih ada dua puluh menit, masih sempat.',
          ),
        },
        { kind: K.Write, word: '航班', char: '航' },
        { kind: K.Match, words: ['赶快', '迟', '重_chong2', '重', '广播'] },
      ],
    },
  ],
};
