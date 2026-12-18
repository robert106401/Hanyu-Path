import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** GUIDE is Rina's holiday travel guide, the unit's main reading text. */
const GUIDE: Passage = {
  title: { en: 'A holiday guide: out of the city', id: 'Panduan liburan: keluar kota' },
  lines: [
    {
      sentence: say(
        ['国庆', '节', '放假', '七', '天', '，', '很', '多', '人', '趁', '这个', '机会', '出游', '。'],
        'The National Day holiday lasts seven days, and many people use it to travel.',
        'Libur Hari Nasional tujuh hari, banyak orang memanfaatkannya untuk bepergian.',
      ),
    },
    {
      sentence: say(
        [
          '如果',
          '你',
          '不',
          '想',
          '去',
          '拥挤',
          '的',
          '景点',
          '，',
          '可以',
          '去',
          '北京',
          '周边',
          '的',
          '郊外',
          '走',
          '走',
          '。',
        ],
        'If you don’t want crowded sights, try the countryside around Beijing.',
        'Kalau tidak mau ke tempat wisata yang penuh sesak, cobalah pinggiran kota di sekitar Beijing.',
      ),
    },
    {
      sentence: say(
        [
          '出发',
          '以前',
          '，',
          '先',
          '在',
          '手机',
          '上',
          '查询',
          '路况',
          '和',
          '天气',
          '，',
          '以便',
          '安排',
          '好',
          '路线',
          '。',
        ],
        'Before setting off, check traffic and weather on your phone so you can plan the route.',
        'Sebelum berangkat, cek kondisi jalan dan cuaca di ponsel agar bisa mengatur rute.',
      ),
    },
    {
      sentence: say(
        [
          '放假',
          '第',
          '一',
          '天',
          '是',
          '出行',
          '高峰',
          '，',
          '路上',
          '常常',
          '堵车',
          '，',
          '所以',
          '要么',
          '早上',
          '六',
          '点',
          '以前',
          '出发',
          '，',
          '要么',
          '等到',
          '第',
          '二',
          '天',
          '。',
        ],
        'The first day is peak travel time with lots of jams, so either leave before six or wait a day.',
        'Hari pertama libur adalah puncak perjalanan dan sering macet, jadi berangkatlah sebelum jam enam atau tunggu hari kedua.',
      ),
    },
    {
      sentence: say(
        [
          '坐',
          '客车',
          '的话',
          '，',
          '路程',
          '大约',
          '两',
          '个',
          '小时',
          '，',
          '容易',
          '晕车',
          '的',
          '人',
          '记得',
          '带',
          '药',
          '。',
        ],
        'By coach it takes about two hours; if you get carsick, bring medicine.',
        'Naik bus sekitar dua jam; yang mudah mabuk kendaraan, bawalah obat.',
      ),
    },
    {
      sentence: say(
        ['到', '了', '以后', '，', '可以', '租', '一', '辆', '自行车', '，', '全程', '大约', '二', '十', '公里', '。'],
        'Once there, you can rent a bike; the whole route is about twenty kilometres.',
        'Setibanya di sana, sewa sepeda; seluruh rutenya sekitar dua puluh kilometer.',
      ),
    },
    {
      sentence: say(
        [
          '路上',
          '要',
          '注意',
          '机动车',
          '，',
          '拐弯',
          '的',
          '时候',
          '要',
          '慢',
          '一点儿',
          '，',
          '别',
          '忘',
          '了',
          '刹车',
          '。',
        ],
        'Watch out for motor traffic, slow down at bends and remember to brake.',
        'Di jalan waspadai kendaraan bermotor, pelan-pelan di tikungan dan jangan lupa mengerem.',
      ),
    },
    {
      sentence: say(
        ['野外', '的', '路', '不', '太', '好', '走', '，', '千万', '不要', '一', '个人', '去', '冒险', '。'],
        'Paths in the wild are rough, so never take risks alone.',
        'Jalan di alam bebas tidak mudah, jangan sekali-kali bertualang sendirian.',
      ),
    },
    {
      sentence: say(
        [
          '携带',
          '的',
          '东西',
          '不要',
          '太',
          '多',
          '，',
          '洗漱',
          '用品',
          '，',
          '水',
          '和',
          '吃',
          '的',
          '就',
          '够',
          '了',
          '。',
        ],
        'Don’t carry too much: toiletries, water and some food are enough.',
        'Jangan membawa terlalu banyak: perlengkapan mandi, air dan makanan sudah cukup.',
      ),
    },
    {
      sentence: say(
        ['回来', '的', '那', '天', '最好', '早', '一点儿', '出发', '，', '以免', '晚上', '路上', '太', '堵', '。'],
        'On the way back, leave early so you don’t hit evening jams.',
        'Hari pulang sebaiknya berangkat lebih awal agar tidak terjebak macet malam.',
      ),
    },
    {
      sentence: say(
        [
          '走',
          '累',
          '了',
          '就',
          '休息',
          '一下',
          '，',
          '旅途',
          '中',
          '太',
          '疲劳',
          '，',
          '就',
          '没有',
          '意思',
          '了',
          '。',
        ],
        'Rest when you’re tired; a trip is no fun if you’re worn out.',
        'Kalau lelah, istirahatlah; perjalanan tidak seru kalau kelelahan.',
      ),
    },
    {
      sentence: say(
        ['希望', '大家', '都', '能', '有', '一', '个', '轻松', '愉快', '的', '旅程', '！'],
        'I hope everyone has a relaxed and happy trip!',
        'Semoga semua punya perjalanan yang santai dan menyenangkan!',
      ),
    },
  ],
};

/** STATION is Li Ming racing to catch the train with Rina, the unit's listening dialogue. */
const STATION: Passage = {
  title: { en: 'Racing to the station', id: 'Berpacu ke stasiun' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '你', '到', '车站', '了', '吗', '？'],
        'Rina, are you at the station?',
        'Rina, kamu sudah di stasiun?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '我',
          '早',
          '就',
          '到',
          '了',
          '，',
          '你',
          '呢',
          '？',
          '火车',
          '八',
          '点',
          '开',
          '，',
          '别',
          '误',
          '了',
          '车',
          '。',
        ],
        'I got here ages ago. You? The train leaves at eight; don’t miss it.',
        'Aku sudah lama sampai. Kamu? Keretanya jam delapan, jangan sampai ketinggalan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['现在', '是', '上班', '高峰', '，', '路上', '特别', '堵', '，', '我', '恐怕', '要', '晚', '一点儿', '。'],
        'It’s rush hour and the roads are jammed. I may be a bit late.',
        'Sekarang jam sibuk, jalannya macet sekali. Aku mungkin agak terlambat.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['那', '你', '要么', '换', '地铁', '，', '要么', '下', '车', '走', '过来', '，', '这样', '快', '一点儿', '。'],
        'Then either switch to the metro or get out and walk; it’ll be quicker.',
        'Kalau begitu, ganti kereta bawah tanah atau turun dan jalan kaki, lebih cepat.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['好', '主意', '，', '我', '坐', '地铁', '，', '中间', '要', '倒', '一', '次', '车', '。'],
        'Good idea. I’ll take the metro; I need to change once.',
        'Ide bagus. Aku naik kereta bawah tanah, perlu ganti sekali.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['别', '太', '匆忙', '，', '注意', '安全', '。'],
        'Don’t rush too much. Be careful.',
        'Jangan terlalu tergesa-gesa, hati-hati.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '我',
          '到',
          '了',
          '！',
          '还',
          '好',
          '没有',
          '耽误',
          '。',
          '地铁',
          '里',
          '人',
          '塞',
          '得',
          '满',
          '满',
          '的',
          '。',
        ],
        'I’m here! Lucky I wasn’t held up. The metro was packed solid.',
        'Aku sampai! Untung tidak terlambat. Kereta bawah tanahnya penuh sesak.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '快',
          '走',
          '吧',
          '，',
          '那边',
          '已经',
          '开始',
          '检票',
          '了',
          '，',
          '记得',
          '出示',
          '你',
          '的',
          '车',
          '票',
          '。',
        ],
        'Let’s go, they’ve started checking tickets. Have yours ready to show.',
        'Ayo cepat, di sana sudah mulai pemeriksaan tiket. Jangan lupa tunjukkan tiketmu.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['好', '，', '上', '车', '以后', '我', '得_dei', '好好', '休息', '一下', '。'],
        'OK. Once we’re on, I need a good rest.',
        'Oke. Setelah naik aku perlu istirahat baik-baik.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['抵达', '以后', '，', '我们', '先', '去', '找', '住', '的', '地方', '。'],
        'When we arrive, let’s find our place to stay first.',
        'Setibanya nanti, kita cari tempat menginap dulu.',
      ),
    },
  ],
};

/** LATE is the short story learners retell aloud. */
const LATE: Passage = {
  title: { en: 'Almost late', id: 'Hampir terlambat' },
  lines: [
    {
      sentence: say(
        ['李明', '和', '丽娜', '要', '坐', '八', '点', '的', '火车', '去', '旅行', '。'],
        'Li Ming and Rina are taking the eight o’clock train for a trip.',
        'Li Ming dan Rina akan naik kereta jam delapan untuk berlibur.',
      ),
    },
    {
      sentence: say(
        ['早上', '是', '上班', '高峰', '，', '李明', '在', '路上', '被', '堵', '住', '了', '。'],
        'It was the morning rush hour, and Li Ming got stuck in traffic.',
        'Pagi itu jam sibuk, dan Li Ming terjebak macet.',
      ),
    },
    {
      sentence: say(
        [
          '他',
          '怕',
          '误',
          '了',
          '车',
          '，',
          '就',
          '下',
          '车',
          '改',
          '坐',
          '地铁',
          '，',
          '中间',
          '还',
          '要',
          '倒车',
          '。',
        ],
        'Afraid of missing the train, he got out and took the metro, changing once.',
        'Takut ketinggalan kereta, dia turun dan naik kereta bawah tanah, ganti sekali.',
      ),
    },
    {
      sentence: say(
        ['他', '很', '匆忙', '地_di', '跑', '到', '了', '车站', '。'],
        'He ran to the station in a rush.',
        'Dia berlari tergesa-gesa ke stasiun.',
      ),
    },
    {
      sentence: say(
        ['还', '好', '没有', '耽误', '，', '两', '个人', '一起', '上', '了', '火车', '。'],
        'Luckily there was no delay, and the two of them got on the train together.',
        'Untung tidak terlambat, dan mereka berdua naik kereta bersama.',
      ),
    },
  ],
};

/**
 * HSK6_UNIT7 is a travel-guide unit: Rina writes a holiday guide to the
 * countryside around Beijing, and Li Ming nearly misses their train. It uses
 * 2025 levels 1–5, HSK 6 unit 1 and this unit's level-6 words only.
 * Grammar: 〔六级 453〕 要么……，要么…… and 〔六级 459〕 ……，以便……. All text is original.
 */
export const HSK6_UNIT7: Unit = {
  id: 'hsk6-u7',
  level: 6,
  title: { en: 'A travel guide', id: 'Panduan perjalanan' },
  scene: {
    en: 'Rina writes a holiday guide to the countryside around Beijing',
    id: 'Rina menulis panduan liburan ke pinggiran Beijing',
  },
  goal: {
    en: 'I can write a simple travel guide: getting there, driving, rules and what to pack.',
    id: 'Saya bisa menulis panduan wisata sederhana: cara ke sana, menyetir, aturan, dan barang bawaan.',
  },
  emblem: '旅程',
  lessons: [
    {
      id: 'hsk6-u7-l1',
      title: { en: 'Getting away', id: 'Pergi berlibur' },
      teaches: ['出游', '观光', '旅程', '旅途', '路程', '全程', '周边', '郊外', '野外', '冒险', '预定', '查询', '趁'],
      exercises: [
        {
          kind: K.NewWord,
          word: '出游',
          example: say(
            ['放假', '的', '时候', '，', '很', '多', '家庭', '选择', '出游', '。'],
            'In the holidays many families travel.',
            'Saat libur, banyak keluarga memilih bepergian.',
          ),
        },
        {
          kind: K.NewWord,
          word: '观光',
          example: say(
            ['每', '年', '有', '很', '多', '游客', '来', '北京', '观光', '。'],
            'Many tourists come to Beijing to sightsee every year.',
            'Setiap tahun banyak wisatawan datang ke Beijing untuk bertamasya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '旅程',
          example: say(
            ['这', '次', '旅程', '一共', '五', '天', '。'],
            'This trip lasts five days in all.',
            'Perjalanan ini total lima hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '旅途',
          example: say(
            ['旅途', '中', '她', '认识', '了', '很', '多', '新', '朋友', '。'],
            'On the road she made many new friends.',
            'Di perjalanan dia berkenalan dengan banyak teman baru.',
          ),
        },
        { kind: K.ChooseMeaning, word: '旅途', options: ['旅途', '路程', '观光'] },
        {
          kind: K.NewWord,
          word: '路程',
          example: say(
            ['从', '这儿', '到', '郊外', '，', '路程', '不', '算', '远', '。'],
            'It isn’t far from here to the countryside.',
            'Dari sini ke pinggiran kota, jaraknya tidak jauh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '全程',
          example: say(
            ['这', '条', '路', '全程', '有', '三', '十', '公里', '。'],
            'This road is thirty kilometres from end to end.',
            'Jalan ini panjangnya tiga puluh kilometer.',
          ),
        },
        { kind: K.Listen, word: '全程', options: ['全程', '城市', '全部'] },
        {
          kind: K.NewWord,
          word: '周边',
          example: say(
            ['北京', '周边', '有', '很', '多', '好', '玩', '的', '地方', '。'],
            'There are lots of fun places around Beijing.',
            'Di sekitar Beijing banyak tempat seru.',
          ),
          collocations: [say(['周边', '城市'], 'nearby cities', 'kota-kota sekitar')],
        },
        {
          kind: K.NewWord,
          word: '郊外',
          example: say(
            ['周末', '我们', '去', '郊外', '骑', '自行车', '。'],
            'At the weekend we go cycling in the countryside.',
            'Akhir pekan kami bersepeda di pinggiran kota.',
          ),
        },
        {
          kind: K.NewWord,
          word: '野外',
          example: say(
            ['在', '野外', '要', '注意', '安全', '。'],
            'Be careful out in the wild.',
            'Di alam bebas harus berhati-hati.',
          ),
        },
        { kind: K.ChooseMeaning, word: '郊外', options: ['郊外', '野外', '周边'] },
        {
          kind: K.NewWord,
          word: '冒险',
          example: say(
            ['天气', '不', '好', '的', '时候', '去', '爬', '山', '，', '太', '冒险', '了', '。'],
            'Climbing a mountain in bad weather is too risky.',
            'Mendaki gunung saat cuaca buruk terlalu berisiko.',
          ),
        },
        {
          kind: K.NewWord,
          word: '预定',
          example: say(
            ['假期', '的', '票', '要', '提前', '预定', '。'],
            'Holiday tickets need to be booked in advance.',
            'Tiket liburan harus dipesan lebih awal.',
          ),
          collocations: [say(['预定', '房间'], 'book a room', 'memesan kamar')],
        },
        {
          kind: K.NewWord,
          word: '查询',
          example: say(
            ['你', '可以', '在', '手机', '上', '查询', '火车', '的', '时间', '。'],
            'You can look up train times on your phone.',
            'Kamu bisa mencari jadwal kereta di ponsel.',
          ),
        },
        { kind: K.Listen, word: '查询', options: ['查询', '参加', '茶叶'] },
        {
          kind: K.NewWord,
          word: '趁',
          example: say(
            ['我们', '趁', '天气', '好', '，', '去', '郊外', '走', '走', '吧', '。'],
            'Let’s make the most of the good weather and go to the countryside.',
            'Mumpung cuaca bagus, ayo jalan-jalan ke pinggiran kota.',
          ),
        },
        {
          kind: K.Collocate,
          pairs: [
            ['预定', '房间'],
            ['查询', '时间'],
            ['周边', '城市'],
            ['去', '观光'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '趁', '放假', '去', '周边', '出游', '。'],
            'We’ll use the holiday to travel nearby.',
            'Kami memanfaatkan libur untuk bepergian ke sekitar.',
          ),
          distractors: ['野外', '全程'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['出发', '以前', '最好', '先', '预定', '房间', '。'],
            'It’s best to book a room before you go.',
            'Sebaiknya pesan kamar sebelum berangkat.',
          ),
          distractors: ['冒险', '旅途'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['国庆', '节', '你', '打算', '去', '哪儿', '出游', '？'],
            'Where are you going for National Day?',
            'Hari Nasional kamu mau bepergian ke mana?',
          ),
          options: [
            say(
              ['我', '打算', '去', '郊外', '，', '人', '少', '一点儿', '。'],
              'The countryside; fewer people.',
              'Ke pinggiran kota, orangnya lebih sedikit.',
            ),
            say(['我', '昨天', '去', '过_guo', '银行', '。'], 'I went to the bank yesterday.', 'Kemarin aku ke bank.'),
            say(['全程', '三', '十', '公里', '。'], 'Thirty kilometres in all.', 'Seluruhnya tiga puluh kilometer.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['出游', '观光', '旅程', '趁'] },
      ],
    },
    {
      id: 'hsk6-u7-l2',
      title: { en: 'Getting there', id: 'Menuju ke sana' },
      teaches: ['客车', '轮船', '渡', '摩托车', '机动车', '高峰', '拥挤', '路况', '塞', '拖', '耽误', '误', '匆忙'],
      exercises: [
        {
          kind: K.NewWord,
          word: '客车',
          example: say(
            ['从', '北京', '到', '那儿', '可以', '坐', '客车', '。'],
            'You can take a coach there from Beijing.',
            'Dari Beijing ke sana bisa naik bus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '轮船',
          example: say(
            ['我们', '坐', '轮船', '去', '河', '对面', '的', '城市', '。'],
            'We took a ferry to the city across the river.',
            'Kami naik kapal ke kota di seberang sungai.',
          ),
        },
        {
          kind: K.NewWord,
          word: '渡',
          example: say(
            ['他们', '坐', '船', '渡', '过', '了', '这', '条', '河', '。'],
            'They crossed the river by boat.',
            'Mereka menyeberangi sungai ini dengan perahu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '摩托车',
          example: say(
            ['在', '雅加达', '，', '很', '多', '人', '骑', '摩托车', '上班', '。'],
            'In Jakarta, many people ride motorbikes to work.',
            'Di Jakarta, banyak orang naik sepeda motor ke kantor.',
          ),
        },
        {
          kind: K.NewWord,
          word: '机动车',
          example: say(
            ['这', '条', '路', '不许', '机动车', '开', '进去', '。'],
            'Motor vehicles aren’t allowed on this road.',
            'Kendaraan bermotor tidak boleh masuk jalan ini.',
          ),
        },
        { kind: K.ChooseMeaning, word: '机动车', options: ['机动车', '摩托车', '客车'] },
        {
          kind: K.NewWord,
          word: '高峰',
          example: say(
            ['早上', '八', '点', '是', '上班', '高峰', '。'],
            'Eight in the morning is rush hour.',
            'Jam delapan pagi adalah jam sibuk.',
          ),
          collocations: [say(['上班', '高峰'], 'morning rush hour', 'jam sibuk berangkat kerja')],
        },
        {
          kind: K.NewWord,
          word: '拥挤',
          example: say(
            ['放假', '的', '时候', '，', '景点', '非常', '拥挤', '。'],
            'In the holidays the sights are very crowded.',
            'Saat libur, tempat wisata sangat penuh sesak.',
          ),
        },
        { kind: K.Listen, word: '拥挤', options: ['拥挤', '永远', '影响'] },
        {
          kind: K.NewWord,
          word: '路况',
          example: say(
            ['出发', '以前', '先', '看', '看', '路况', '。'],
            'Check the traffic before you set off.',
            'Cek kondisi jalan sebelum berangkat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '塞',
          example: say(
            ['他', '把', '衣服', '都', '塞', '进', '了', '箱子', '里', '。'],
            'He stuffed all his clothes into the suitcase.',
            'Dia menjejalkan semua bajunya ke dalam koper.',
          ),
        },
        {
          kind: K.NewWord,
          word: '拖',
          example: say(
            ['这', '件', '事', '不', '能', '再', '拖', '了', '。'],
            'This can’t be put off any longer.',
            'Urusan ini tidak boleh ditunda-tunda lagi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '耽误',
          example: say(
            ['路上', '堵车', '，', '耽误', '了', '一', '个', '小时', '。'],
            'The traffic jam held us up for an hour.',
            'Macet di jalan membuat kami tertunda satu jam.',
          ),
          collocations: [say(['耽误', '时间'], 'waste time; cause a delay', 'membuang waktu')],
        },
        {
          kind: K.NewWord,
          word: '误',
          example: say(
            ['快', '走', '吧', '，', '别', '误', '了', '火车', '。'],
            'Let’s hurry, or we’ll miss the train.',
            'Ayo cepat, jangan sampai ketinggalan kereta.',
          ),
        },
        {
          kind: K.NewWord,
          word: '匆忙',
          example: say(
            ['他', '走', '得', '太', '匆忙', '，', '忘', '了', '带', '手机', '。'],
            'He left in such a rush that he forgot his phone.',
            'Dia pergi terlalu tergesa-gesa sampai lupa membawa ponsel.',
          ),
        },
        { kind: K.Listen, word: '匆忙', options: ['匆忙', '帮忙', '从来'] },
        {
          kind: K.Contrast,
          words: ['耽误', '误'],
          note: {
            en: '耽误 means to hold up or waste time (耽误时间, 耽误工作). 误 means to miss something that has a fixed time (误了火车, 误了飞机).',
            id: '耽误 berarti menghambat atau membuang waktu (耽误时间, 耽误工作). 误 berarti ketinggalan sesuatu yang berjadwal (误了火车, 误了飞机).',
          },
          sentence: say(
            ['别', '担心', '，', '我', '不', '会', '误', '了', '飞机', '。'],
            'Don’t worry, I won’t miss the plane.',
            'Jangan khawatir, aku tidak akan ketinggalan pesawat.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['上班', '高峰', '的', '时候', '，', '地铁', '特别', '拥挤', '。'],
            'At rush hour the metro is especially crowded.',
            'Saat jam sibuk, kereta bawah tanah sangat penuh sesak.',
          ),
          distractors: ['路况', '渡'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['路上', '堵车', '，', '耽误', '了', '很', '多', '时间', '。'],
            'The traffic jam cost us a lot of time.',
            'Macet di jalan membuang banyak waktu.',
          ),
          distractors: ['塞', '拖'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['现在', '出发', '，', '会', '不', '会', '遇到', '高峰', '？'],
            'If we leave now, will we hit rush hour?',
            'Kalau berangkat sekarang, apakah akan kena jam sibuk?',
          ),
          options: [
            say(['我', '喜欢', '坐', '轮船', '。'], 'I like ferries.', 'Aku suka naik kapal.'),
            say(
              ['我', '先', '查', '一下', '路况', '。'],
              'Let me check the traffic first.',
              'Aku cek kondisi jalan dulu.',
            ),
            say(['摩托车', '很', '便宜', '。'], 'Motorbikes are cheap.', 'Sepeda motor murah.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['轮船', '渡', '高峰', '匆忙'] },
      ],
    },
    {
      id: 'hsk6-u7-l3',
      title: { en: 'Behind the wheel', id: 'Di balik kemudi' },
      teaches: ['倒车', '拐', '拐弯', '穿过', '踩', '刹车', '招手', '回头', '晕车', '疲劳', '间隔', '凌晨', '抵达'],
      exercises: [
        {
          kind: K.NewWord,
          word: '倒车',
          example: say(
            ['去', '机场', '要', '在', '这', '一', '站', '倒车', '。'],
            'Change here for the airport.',
            'Ke bandara harus ganti di stasiun ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '拐',
          example: say(
            ['到', '了', '路口', '往', '左', '拐', '。'],
            'Turn left at the junction.',
            'Belok kiri di persimpangan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '拐弯',
          example: say(
            ['拐弯', '的', '时候', '要', '开', '慢', '一点儿', '。'],
            'Drive slowly round bends.',
            'Pelan-pelan saat berbelok.',
          ),
        },
        { kind: K.ChooseMeaning, word: '倒车', options: ['倒车', '拐弯', '刹车'] },
        {
          kind: K.NewWord,
          word: '穿过',
          example: say(
            ['穿过', '这', '条', '马路', '就是', '车站', '。'],
            'The station is just across this road.',
            'Stasiun ada di seberang jalan ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '踩',
          example: say(
            ['对不起', '，', '我', '踩', '到', '你', '的', '脚', '了', '。'],
            'Sorry, I stepped on your foot.',
            'Maaf, aku menginjak kakimu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '刹车',
          example: say(
            ['前面', '有', '人', '，', '司机', '赶紧', '刹车', '。'],
            'Someone was in front, and the driver quickly braked.',
            'Ada orang di depan, sopir segera mengerem.',
          ),
          collocations: [say(['踩', '刹车'], 'step on the brake', 'menginjak rem')],
        },
        { kind: K.Listen, word: '刹车', options: ['刹车', '汽车', '火车'] },
        {
          kind: K.NewWord,
          word: '招手',
          example: say(
            ['她', '在', '路边', '招手', '叫', '出租车', '。'],
            'She waved for a taxi at the roadside.',
            'Dia melambai memanggil taksi di pinggir jalan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '回头',
          example: say(
            ['听', '到', '有', '人', '叫', '我', '，', '我', '回头', '看', '了', '看', '。'],
            'Hearing someone call me, I turned round to look.',
            'Mendengar ada yang memanggilku, aku menoleh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '晕车',
          example: say(
            ['我', '坐', '客车', '容易', '晕车', '。'],
            'I get carsick easily on coaches.',
            'Aku mudah mabuk saat naik bus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '疲劳',
          example: say(
            ['开', '了', '五', '个', '小时', '的', '车', '，', '他', '觉得', '很', '疲劳', '。'],
            'After driving five hours, he felt worn out.',
            'Setelah menyetir lima jam, dia merasa sangat lelah.',
          ),
        },
        { kind: K.Listen, word: '疲劳', options: ['疲劳', '皮鞋', '漂亮'] },
        {
          kind: K.NewWord,
          word: '间隔',
          example: say(
            ['这', '趟', '车', '每', '次', '间隔', '十', '分钟', '。'],
            'This service runs every ten minutes.',
            'Kendaraan ini datang setiap sepuluh menit.',
          ),
        },
        {
          kind: K.NewWord,
          word: '凌晨',
          example: say(
            ['飞机', '凌晨', '三', '点', '到', '。'],
            'The plane lands at three in the morning.',
            'Pesawat tiba jam tiga dini hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '抵达',
          example: say(
            ['火车', '下午', '五', '点', '抵达', '北京', '。'],
            'The train arrives in Beijing at five pm.',
            'Kereta tiba di Beijing jam lima sore.',
          ),
        },
        {
          kind: K.Collocate,
          pairs: [
            ['踩', '刹车'],
            ['看', '路况'],
            ['穿过', '马路'],
            ['抵达', '北京'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['穿过', '马路', '以后', '往', '右', '拐', '。'],
            'Cross the road, then turn right.',
            'Setelah menyeberang jalan, belok kanan.',
          ),
          distractors: ['招手', '凌晨'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['坐', '了', '一', '夜', '的', '车', '，', '大家', '都', '很', '疲劳', '。'],
            'After a night on the road, everyone was worn out.',
            'Setelah semalaman di perjalanan, semua orang sangat lelah.',
          ),
          distractors: ['晕车', '间隔'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '怎么', '了', '？', '脸色', '不', '太', '好', '。'],
            'What’s wrong? You look pale.',
            'Kenapa? Wajahmu pucat.',
          ),
          options: [
            say(['我', '凌晨', '三', '点', '抵达', '。'], 'I arrive at three am.', 'Aku tiba jam tiga dini hari.'),
            say(['我们', '往', '左', '拐', '吧', '。'], 'Let’s turn left.', 'Ayo belok kiri.'),
            say(
              ['我', '有点儿', '晕车', '，', '想', '休息', '一下', '。'],
              'I’m a bit carsick and want a rest.',
              'Aku agak mabuk kendaraan, mau istirahat sebentar.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['拐', '踩', '招手', '回头'] },
      ],
    },
    {
      id: 'hsk6-u7-l4',
      title: { en: 'Rules and packing', id: 'Aturan dan barang bawaan' },
      teaches: ['携带', '托运', '限', '出示', '出境', '洗漱', '当天', '恰好', '急切', '以免', '以便', '要么'],
      exercises: [
        {
          kind: K.NewWord,
          word: '携带',
          example: say(
            ['请', '不要', '携带', '太', '多', '的', '行李', '。'],
            'Please don’t carry too much luggage.',
            'Mohon jangan membawa terlalu banyak barang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '托运',
          example: say(
            ['大', '的', '箱子', '要', '去', '那边', '托运', '。'],
            'Big suitcases must be checked in over there.',
            'Koper besar harus dimasukkan ke bagasi di sana.',
          ),
          collocations: [say(['托运', '行李'], 'check in luggage', 'memasukkan bagasi')],
        },
        {
          kind: K.NewWord,
          word: '限',
          example: say(
            ['每', '个人', '的', '行李', '限', '二', '十', '公斤', '。'],
            'Each person’s luggage is limited to twenty kilograms.',
            'Bagasi setiap orang dibatasi dua puluh kilogram.',
          ),
        },
        { kind: K.ChooseMeaning, word: '托运', options: ['托运', '携带', '出示'] },
        {
          kind: K.NewWord,
          word: '出示',
          example: say(
            ['上', '车', '以前', '请', '出示', '车', '票', '。'],
            'Please show your ticket before boarding.',
            'Mohon tunjukkan tiket sebelum naik.',
          ),
          collocations: [say(['出示', '护照'], 'show one’s passport', 'menunjukkan paspor')],
        },
        {
          kind: K.NewWord,
          word: '出境',
          example: say(
            ['出境', '的', '时候', '要', '带', '好', '护照', '。'],
            'Bring your passport when leaving the country.',
            'Bawa paspor saat keluar negeri.',
          ),
        },
        { kind: K.Listen, word: '出境', options: ['出境', '出现', '出租'] },
        {
          kind: K.NewWord,
          word: '洗漱',
          example: say(
            ['早上', '起床', '以后', '，', '她', '先', '去', '洗漱', '。'],
            'After getting up, she washes first.',
            'Setelah bangun, dia cuci muka dan gosok gigi dulu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '当天',
          example: say(
            ['票', '只能', '当天', '用', '。'],
            'The ticket is only valid on the day.',
            'Tiket hanya berlaku hari itu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '恰好',
          example: say(
            ['我', '到', '车站', '的', '时候', '，', '车', '恰好', '来', '了', '。'],
            'Just as I got to the stop, the bus came.',
            'Saat aku sampai di halte, kebetulan busnya datang.',
          ),
        },
        { kind: K.Listen, word: '恰好', options: ['恰好', '只好', '正好'] },
        {
          kind: K.NewWord,
          word: '急切',
          example: say(
            ['她', '急切', '地_di', '想', '知道', '考试', '的', '结果', '。'],
            'She was eager to know the exam results.',
            'Dia tidak sabar ingin tahu hasil ujian.',
          ),
        },
        {
          kind: K.NewWord,
          word: '以免',
          example: say(
            ['早', '一点儿', '出发', '，', '以免', '路上', '堵车', '。'],
            'Leave early to avoid the traffic.',
            'Berangkatlah lebih awal agar tidak terjebak macet.',
          ),
        },
        {
          kind: K.NewWord,
          word: '以便',
          example: say(
            ['请', '留下', '你', '的', '电话', '，', '以便', '我们', '联系', '你', '。'],
            'Please leave your number so we can contact you.',
            'Mohon tinggalkan nomor teleponmu agar kami bisa menghubungimu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '要么',
          example: say(
            ['我们', '要么', '坐', '火车', '，', '要么', '坐', '客车', '。'],
            'We’ll either take the train or the coach.',
            'Kita naik kereta atau naik bus.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['以便', '以免'],
          note: {
            en: '以便 introduces a goal you want to make easier (以便联系). 以免 introduces something bad you want to avoid (以免迟到). Both start the second clause.',
            id: '以便 memperkenalkan tujuan yang ingin dimudahkan (以便联系). 以免 memperkenalkan hal buruk yang ingin dihindari (以免迟到). Keduanya di awal klausa kedua.',
          },
          sentence: say(
            ['出门', '带', '上', '雨', '伞', '，', '以免', '下雨', '。'],
            'Take an umbrella in case it rains.',
            'Bawa payung agar tidak kehujanan.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '在', '这里', '出示', '你', '的', '护照', '。'],
            'Please show your passport here.',
            'Mohon tunjukkan paspormu di sini.',
          ),
          distractors: ['托运', '当天'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['早', '一点儿', '出发', '，', '以免', '误', '了', '飞机', '。'],
            'Leave early so you don’t miss the plane.',
            'Berangkat lebih awal agar tidak ketinggalan pesawat.',
          ),
          distractors: ['以便', '恰好'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['这个', '大', '箱子', '可以', '带', '上', '飞机', '吗', '？'],
            'Can I take this big suitcase on the plane?',
            'Apakah koper besar ini boleh dibawa ke pesawat?',
          ),
          options: [
            say(
              ['不行', '，', '太', '大', '了', '，', '要', '去', '托运', '。'],
              'No, it’s too big; you need to check it in.',
              'Tidak bisa, terlalu besar, harus masuk bagasi.',
            ),
            say(
              ['我', '早上', '已经', '洗漱', '了', '。'],
              'I’ve already washed this morning.',
              'Aku sudah cuci muka tadi pagi.',
            ),
            say(['飞机', '恰好', '来', '了', '。'], 'The plane just came.', 'Pesawatnya kebetulan datang.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['携带', '限', '急切', '洗漱'] },
      ],
    },
    {
      id: 'hsk6-u7-l5',
      title: { en: 'Reading: a holiday guide', id: 'Membaca: panduan liburan' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: GUIDE },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔六级 453〕 要么……，要么……: either… or…', id: '〔六级 453〕 要么……，要么……: atau… atau…' },
            pattern: '要么 + A，要么 + B',
            rule: {
              en: '要么……，要么…… gives two choices, and you must pick one of them. It is more spoken and more decided than 或者.',
              id: '要么……，要么…… memberi dua pilihan, dan harus memilih salah satu. Lebih lisan dan lebih tegas daripada 或者.',
            },
            examples: [
              say(
                [
                  '放假',
                  '第',
                  '一',
                  '天',
                  '是',
                  '出行',
                  '高峰',
                  '，',
                  '路上',
                  '常常',
                  '堵车',
                  '，',
                  '所以',
                  '要么',
                  '早上',
                  '六',
                  '点',
                  '以前',
                  '出发',
                  '，',
                  '要么',
                  '等到',
                  '第',
                  '二',
                  '天',
                  '。',
                ],
                'The first day is peak travel time, so either leave before six or wait a day.',
                'Hari pertama libur adalah puncak perjalanan, jadi berangkatlah sebelum jam enam atau tunggu hari kedua.',
              ),
              say(
                ['我们', '要么', '坐', '火车', '，', '要么', '坐', '客车', '。'],
                'We’ll either take the train or the coach.',
                'Kita naik kereta atau naik bus.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔六级 459〕 ……，以便……: so that', id: '〔六级 459〕 ……，以便……: supaya, agar' },
            pattern: '做某事，以便 + 目的',
            rule: {
              en: '以便 starts the second clause and says what the first action makes easier or possible. It is formal, common in instructions and notices.',
              id: '以便 berada di awal klausa kedua dan menyatakan apa yang dimudahkan oleh tindakan pertama. Formal, sering di petunjuk dan pengumuman.',
            },
            examples: [
              say(
                [
                  '出发',
                  '以前',
                  '，',
                  '先',
                  '在',
                  '手机',
                  '上',
                  '查询',
                  '路况',
                  '和',
                  '天气',
                  '，',
                  '以便',
                  '安排',
                  '好',
                  '路线',
                  '。',
                ],
                'Before setting off, check traffic and weather so you can plan the route.',
                'Sebelum berangkat, cek kondisi jalan dan cuaca agar bisa mengatur rute.',
              ),
              say(
                ['请', '留下', '你', '的', '电话', '，', '以便', '我们', '联系', '你', '。'],
                'Please leave your number so we can contact you.',
                'Mohon tinggalkan nomor teleponmu agar kami bisa menghubungimu.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: GUIDE,
          question: {
            prompt: say(
              ['作者', '建议', '出发', '以前', '做', '什么', '？'],
              'What does the writer suggest doing before setting off?',
              'Apa saran penulis sebelum berangkat?',
            ),
            options: [
              say(['预定', '很', '贵', '的', '房间'], 'Book an expensive room', 'Memesan kamar mahal'),
              say(['查询', '路况', '和', '天气'], 'Check traffic and weather', 'Mengecek kondisi jalan dan cuaca'),
              say(['买', '一', '辆', '自行车'], 'Buy a bike', 'Membeli sepeda'),
              say(['去', '景点', '排队'], 'Queue at the sights', 'Mengantre di tempat wisata'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: GUIDE,
          question: {
            prompt: say(
              ['放假', '第', '一', '天', '为什么', '要', '早', '出发', '？'],
              'Why leave early on the first day?',
              'Mengapa harus berangkat pagi pada hari pertama?',
            ),
            options: [
              say(
                ['景点', '只_zhi', '开', '半天'],
                'The sights only open half a day',
                'Tempat wisata hanya buka setengah hari',
              ),
              say(['客车', '凌晨', '出发'], 'The coach leaves before dawn', 'Bus berangkat dini hari'),
              say(
                ['那', '天', '是', '出行', '高峰', '，', '常常', '堵车'],
                'It’s peak travel time with lots of jams',
                'Hari itu puncak perjalanan dan sering macet',
              ),
              say(['天气', '会', '变', '冷'], 'It will get cold', 'Cuaca akan dingin'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: GUIDE,
          question: {
            prompt: say(
              ['在', '野外', '，', '作者', '提醒', '大家', '什么', '？'],
              'What does the writer warn about in the wild?',
              'Apa peringatan penulis tentang alam bebas?',
            ),
            options: [
              say(['不要', '一', '个人', '去', '冒险'], 'Don’t take risks alone', 'Jangan bertualang sendirian'),
              say(['多', '带', '一些', '行李'], 'Bring more luggage', 'Bawa lebih banyak barang'),
              say(['骑', '摩托车', '更', '快'], 'Motorbikes are faster', 'Sepeda motor lebih cepat'),
              say(['晚上', '再', '回来'], 'Come back at night', 'Pulang malam saja'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: GUIDE,
          question: {
            prompt: say(
              ['根据', '这', '篇', '文章', '，', '下面', '哪个', '是', '对', '的', '？'],
              'According to this guide, which is true?',
              'Menurut panduan ini, mana yang benar?',
            ),
            options: [
              say(['坐', '客车', '要', '五', '个', '小时'], 'The coach takes five hours', 'Naik bus lima jam'),
              say(
                ['骑', '自行车', '全程', '大约', '二', '十', '公里'],
                'The bike route is about twenty kilometres',
                'Rute sepeda sekitar dua puluh kilometer',
              ),
              say(
                ['回来', '那', '天', '最好', '晚上', '出发'],
                'Leave in the evening on the way back',
                'Hari pulang sebaiknya berangkat malam',
              ),
              say(
                ['携带', '的', '东西', '越', '多', '越', '好'],
                'The more you carry the better',
                'Makin banyak barang makin baik',
              ),
            ],
            answer: 1,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['国庆', '节', '很', '多', '人', '趁', '放假', '出游', '，', '景点', '非常', '拥挤', '。'],
              'Over National Day many people travel and the sights are packed.',
              'Saat Hari Nasional banyak orang bepergian dan tempat wisata penuh sesak.',
            ),
            say(
              ['回来', '那', '天', '最好', '早', '一点儿', '出发', '，', '以免', '路上', '堵车', '。'],
              'On the way back, leave early to avoid jams.',
              'Hari pulang sebaiknya berangkat lebih awal agar tidak macet.',
            ),
          ],
          gaps: [
            { line: 0, index: 5, options: ['趁', '拖', '误', '限'] },
            { line: 0, index: 11, options: ['拥挤', '疲劳', '匆忙', '急切'] },
            { line: 1, index: 8, options: ['以免', '以便', '要么', '恰好'] },
            { line: 1, index: 10, options: ['堵车', '晕车', '倒车', '刹车'] },
          ],
        },
      ],
    },
    {
      id: 'hsk6-u7-l6',
      title: { en: 'Listening: racing to the station', id: 'Mendengar: berpacu ke stasiun' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: STATION,
          question: {
            prompt: say(
              ['李明', '为什么', '可能', '会', '晚', '？'],
              'Why might Li Ming be late?',
              'Mengapa Li Ming mungkin terlambat?',
            ),
            options: [
              say(['他', '起床', '太', '晚', '了'], 'He got up too late', 'Dia bangun kesiangan'),
              say(['他', '忘', '了', '带', '车', '票'], 'He forgot his ticket', 'Dia lupa membawa tiket'),
              say(['上班', '高峰', '路上', '很', '堵'], 'Rush-hour traffic is bad', 'Jam sibuk jalannya macet'),
              say(['他', '晕车', '了'], 'He got carsick', 'Dia mabuk kendaraan'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: STATION,
          question: {
            prompt: say(
              ['丽娜', '给', '了', '李明', '什么', '建议', '？'],
              'What does Rina suggest?',
              'Apa saran Rina?',
            ),
            options: [
              say(
                ['要么', '换', '地铁', '，', '要么', '下', '车', '走', '过来'],
                'Switch to the metro or walk',
                'Ganti kereta bawah tanah atau jalan kaki',
              ),
              say(['坐', '下', '一', '趟', '火车'], 'Take the next train', 'Naik kereta berikutnya'),
              say(['打电话', '给', '司机'], 'Call the driver', 'Menelepon sopir'),
              say(['不', '去', '旅行', '了'], 'Cancel the trip', 'Batal berlibur'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: STATION,
          question: {
            prompt: say(
              ['他们', '抵达', '以后', '先', '做', '什么', '？'],
              'What will they do first when they arrive?',
              'Apa yang mereka lakukan pertama setibanya?',
            ),
            options: [
              say(['去', '吃', '饭'], 'Eat', 'Makan'),
              say(['去', '爬', '山'], 'Go hiking', 'Mendaki gunung'),
              say(['买', '回来', '的', '票'], 'Buy return tickets', 'Membeli tiket pulang'),
              say(['找', '住', '的', '地方'], 'Find a place to stay', 'Mencari tempat menginap'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['丽娜', '早', '就', '到', '了', '车站', '。'],
              'Rina got to the station early.',
              'Rina sudah lama tiba di stasiun.',
            ),
            say(
              ['李明', '在', '路上', '遇到', '了', '上班', '高峰', '。'],
              'Li Ming hit rush hour on the way.',
              'Li Ming terjebak jam sibuk di jalan.',
            ),
            say(
              ['丽娜', '让', '他', '换', '地铁', '。'],
              'Rina told him to switch to the metro.',
              'Rina menyuruhnya ganti kereta bawah tanah.',
            ),
            say(
              ['李明', '坐', '地铁', '，', '中间', '倒', '了', '一', '次', '车', '。'],
              'Li Ming took the metro and changed once.',
              'Li Ming naik kereta bawah tanah dan ganti sekali.',
            ),
            say(
              ['两', '个人', '出示', '车', '票', '，', '上', '了', '火车', '。'],
              'They showed their tickets and boarded.',
              'Mereka menunjukkan tiket dan naik kereta.',
            ),
          ],
          hint: { en: 'Put the morning in order.', id: 'Urutkan kejadian pagi itu.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['快', '走', '吧', '，', '别', '误', '了', '火车', '。'],
            'Let’s hurry, or we’ll miss the train.',
            'Ayo cepat, jangan sampai ketinggalan kereta.',
          ),
        },
      ],
    },
    {
      id: 'hsk6-u7-l7',
      title: { en: 'Writing: my travel guide', id: 'Menulis: panduan perjalananku' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['周末', '去', '郊外', '，', '是', '一', '个', '不错', '的', '选择', '。'],
              'Going to the countryside at the weekend is a good choice.',
              'Ke pinggiran kota di akhir pekan adalah pilihan bagus.',
            ),
            say(
              ['出发', '以前', '，', '最好', '查询', '一下', '天气', '。'],
              'Before going, check the weather.',
              'Sebelum berangkat, cek cuaca dulu.',
            ),
            say(
              ['如果', '下雨', '，', '野外', '的', '路', '会', '很', '难', '走', '。'],
              'If it rains, paths in the wild get hard to walk.',
              'Kalau hujan, jalan di alam bebas sulit dilalui.',
            ),
            say(
              ['坐', '客车', '大约', '一', '个', '小时', '就', '能', '到', '。'],
              'The coach takes about an hour.',
              'Naik bus sekitar satu jam sudah sampai.',
            ),
            say(
              ['容易', '晕车', '的', '人', '要', '提前', '吃', '药', '。'],
              'People who get carsick should take medicine in advance.',
              'Yang mudah mabuk kendaraan harus minum obat lebih dulu.',
            ),
            say(
              ['回来', '的', '时候', '早', '一点儿', '出发', '，', '以免', '堵车', '。'],
              'Come back early to avoid jams.',
              'Pulanglah lebih awal agar tidak macet.',
            ),
          ],
          removed: [2, 4],
          extra: [
            say(
              ['我', '的', '手机', '是', '去年', '买', '的', '。'],
              'I bought my phone last year.',
              'Ponselku dibeli tahun lalu.',
            ),
          ],
        },
        { kind: K.Retell, passage: LATE, keywords: ['高峰', '误', '倒车', '匆忙', '耽误'] },
        {
          kind: K.Compose,
          word: '趁',
          model: say(
            ['我们', '趁', '年轻', '多', '去', '看', '看', '世界', '吧', '。'],
            'Let’s see more of the world while we’re young.',
            'Mumpung masih muda, ayo lebih banyak melihat dunia.',
          ),
          minChars: 10,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write a short travel guide to a place you know: how to get there, what to bring, and what to watch out for. Write at least 150 characters.',
            id: 'Tulis panduan perjalanan singkat ke tempat yang kamu kenal: cara ke sana, apa yang dibawa, dan apa yang perlu diwaspadai. Tulis minimal 150 karakter.',
          },
          minChars: 150,
          targets: ['路程', '携带', '以免'],
          checklist: [
            { en: 'I said where to go and how to get there.', id: 'Aku menyebutkan tujuan dan cara ke sana.' },
            { en: 'I said what to bring.', id: 'Aku menyebutkan apa yang perlu dibawa.' },
            { en: 'I used 要么……，要么…… or 以便.', id: 'Aku memakai 要么……，要么…… atau 以便.' },
            { en: 'I gave one safety tip with 以免.', id: 'Aku memberi satu tips keamanan dengan 以免.' },
          ],
          model: [
            say(
              [
                '如果',
                '你',
                '来',
                '雅加达',
                '，',
                '我',
                '建议',
                '你',
                '坐',
                '船',
                '去',
                '海',
                '边',
                '玩',
                '一',
                '天',
                '。',
              ],
              'If you come to Jakarta, I suggest a day trip to the coast by boat.',
              'Kalau kamu ke Jakarta, aku sarankan naik kapal dan main ke pantai sehari.',
            ),
            say(
              ['从', '雅加达', '去', '那儿', '要', '坐', '轮船', '，', '路程', '大约', '两', '个', '小时', '。'],
              'From Jakarta you take a boat; it’s about two hours.',
              'Dari Jakarta ke sana naik kapal, sekitar dua jam.',
            ),
            say(
              ['船', '票', '最好', '提前', '预定', '，', '以便', '安排', '好', '时间', '。'],
              'Book boat tickets early so you can plan your time.',
              'Tiket kapal sebaiknya dipesan lebih awal agar waktunya teratur.',
            ),
            say(
              [
                '坐',
                '船',
                '容易',
                '不',
                '舒服',
                '的',
                '人',
                '，',
                '要么',
                '提前',
                '吃',
                '药',
                '，',
                '要么',
                '坐',
                '在',
                '船',
                '的',
                '中间',
                '。',
              ],
              'If you get seasick, either take medicine first or sit in the middle of the boat.',
              'Yang mudah mabuk laut, minum obat dulu atau duduk di tengah kapal.',
            ),
            say(
              ['那儿', '很', '热', '，', '要', '携带', '足够', '的', '水', '和', '帽子', '。'],
              'It’s hot there, so bring enough water and a hat.',
              'Di sana panas, bawalah cukup air dan topi.',
            ),
            say(
              [
                '在',
                '海',
                '里',
                '游泳',
                '的',
                '时候',
                '，',
                '不要',
                '去',
                '太',
                '远',
                '的',
                '地方',
                '，',
                '以免',
                '发生',
                '危险',
                '。',
              ],
              'Don’t swim too far out, so nothing dangerous happens.',
              'Saat berenang di laut, jangan terlalu jauh agar tidak terjadi bahaya.',
            ),
            say(
              [
                '海',
                '边',
                '的',
                '风景',
                '很',
                '美',
                '，',
                '可是',
                '太阳',
                '很',
                '大',
                '，',
                '最好',
                '每',
                '间隔',
                '一',
                '个',
                '小时',
                '休息',
                '一下',
                '。',
              ],
              'The coast is beautiful, but the sun is strong, so rest every hour or so.',
              'Pemandangan pantai indah, tapi mataharinya terik, sebaiknya istirahat setiap satu jam.',
            ),
            say(
              ['回来', '的', '船', '当天', '下午', '四', '点', '开', '，', '千万', '别', '误', '了', '船', '。'],
              'The return boat leaves at four that afternoon; don’t miss it.',
              'Kapal pulang berangkat jam empat sore hari itu, jangan sampai ketinggalan.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk6-u7-l8',
      title: { en: 'Review: a travel guide', id: 'Ulasan: panduan perjalanan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '拥挤', options: ['拥挤', '疲劳', '匆忙'] },
        { kind: K.Listen, word: '抵达', options: ['抵达', '地图', '到达'] },
        {
          kind: K.Collocate,
          pairs: [
            ['托运', '行李'],
            ['出示', '护照'],
            ['上班', '高峰'],
            ['耽误', '时间'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['以便', '以免'],
          note: {
            en: '以便 introduces a goal you want to make easier (以便联系). 以免 introduces something bad you want to avoid (以免迟到). Both start the second clause.',
            id: '以便 memperkenalkan tujuan yang ingin dimudahkan (以便联系). 以免 memperkenalkan hal buruk yang ingin dihindari (以免迟到). Keduanya di awal klausa kedua.',
          },
          sentence: say(
            ['请', '写', '下', '你', '的', '地址', '，', '以便', '我们', '寄', '东西', '给', '你', '。'],
            'Write down your address so we can post things to you.',
            'Tulis alamatmu agar kami bisa mengirim barang.',
          ),
        },
        {
          kind: K.Compose,
          word: '要么',
          model: say(
            ['周末', '我', '要么', '在', '家', '看', '书', '，', '要么', '去', '公园', '跑步', '。'],
            'At weekends I either read at home or run in the park.',
            'Akhir pekan aku membaca di rumah atau lari di taman.',
          ),
          minChars: 10,
        },
        {
          kind: K.Build,
          sentence: say(
            ['飞机', '凌晨', '两', '点', '抵达', '北京', '。'],
            'The plane arrives in Beijing at two am.',
            'Pesawat tiba di Beijing jam dua dini hari.',
          ),
          distractors: ['间隔', '回头'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['从', '这儿', '去', '车站', '怎么', '走', '？'],
            'How do I get to the station from here?',
            'Bagaimana ke stasiun dari sini?',
          ),
          options: [
            say(['我', '已经', '洗漱', '好', '了', '。'], 'I’ve washed already.', 'Aku sudah cuci muka.'),
            say(
              ['穿过', '这', '条', '马路', '，', '然后', '往', '左', '拐', '。'],
              'Cross this road, then turn left.',
              'Seberangi jalan ini, lalu belok kiri.',
            ),
            say(['我', '不', '喜欢', '冒险', '。'], 'I don’t like taking risks.', 'Aku tidak suka mengambil risiko.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['客车', '路况', '凌晨', '出境'] },
        { kind: K.Listen, word: '周边', options: ['周边', '周末', '旁边'] },
        { kind: K.Match, words: ['野外', '塞', '拖', '恰好'] },
      ],
    },
  ],
};
