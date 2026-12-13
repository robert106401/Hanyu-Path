import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT12: before the summer holiday Rina and her friends plan a trip —
 * picking a destination in China, booking a hotel, reading about sights and
 * changing plans when it rains. It uses 2025 level 1–3 words, level-4 words
 * planned for HSK 4 units 1–11 and this unit's level-4 words. Grammar:
 * 〔四级 315〕……，于是…… and 〔四级 323〕……，不过……. All text is original.
 */
export const HSK4_UNIT12: Unit = {
  id: 'hsk4-u12',
  level: 4,
  title: { en: 'Planning a summer trip', id: 'Merencanakan liburan musim panas' },
  scene: {
    en: 'Before the summer holiday everyone plans a trip: where to go, booking a hotel, finding a guide and making a timetable',
    id: 'Sebelum libur musim panas semua merencanakan perjalanan: ke mana, memesan penginapan, mencari pemandu, dan membuat jadwal',
  },
  emblem: '旅',
  lessons: [
    {
      id: 'hsk4-u12-l1',
      title: { en: 'Summer holiday plans', id: 'Rencana libur musim panas' },
      teaches: ['暑假', '旅行', '度假', '游玩', '目的地', '首都'],
      exercises: [
        {
          kind: K.NewWord,
          word: '暑假',
          example: say(['暑假', '快', '到', '了', '。'], 'The summer holiday is almost here.', 'Libur musim panas hampir tiba.'),
        },
        {
          kind: K.NewWord,
          word: '旅行',
          example: say(
            ['暑假', '我们', '想', '去', '旅行', '。'],
            'We want to go travelling in the summer holiday.',
            'Libur musim panas kami ingin bepergian.',
          ),
        },
        { kind: K.Listen, word: '旅行', options: ['旅行', '旅游', '行'] },
        {
          kind: K.NewWord,
          word: '度假',
          example: say(
            ['李明', '家', '每', '年', '都', '去', '海', '边', '度假', '。'],
            "Li Ming's family goes to the seaside on holiday every year.",
            'Keluarga Li Ming setiap tahun berlibur ke tepi laut.',
          ),
        },
        {
          kind: K.NewWord,
          word: '游玩',
          example: say(
            ['我们', '在', '那儿', '游玩', '了', '三', '天', '。'],
            'We spent three days having fun there.',
            'Kami jalan-jalan di sana selama tiga hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '目的地',
          example: say(
            ['我们', '还', '没有', '想', '好', '目的地', '。'],
            "We haven't decided on a destination yet.",
            'Kami belum memutuskan tujuannya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '目的地', options: ['目的地', '首都', '暑假'] },
        {
          kind: K.NewWord,
          word: '首都',
          example: say(
            ['雅加达', '是', '印度尼西亚', '的', '首都', '。'],
            'Jakarta is the capital of Indonesia.',
            'Jakarta adalah ibu kota Indonesia.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['暑假', '我们', '想', '去', '旅行', '。'],
            'We want to go travelling in the summer holiday.',
            'Libur musim panas kami ingin bepergian.',
          ),
          distractors: ['吗', '把'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['暑假', '你', '想', '去', '哪儿', '游玩', '？'],
            'Where do you want to go in the summer holiday?',
            'Libur musim panas kamu ingin jalan-jalan ke mana?',
          ),
          options: [
            say(
              ['我', '想', '去', '南方', '看', '看', '。'],
              "I'd like to see the south.",
              'Saya ingin melihat-lihat ke selatan.',
            ),
            say(['雅加达', '是', '首都', '。'], 'Jakarta is the capital.', 'Jakarta itu ibu kota.'),
            say(['我', '不', '喜欢', '喝', '茶', '。'], "I don't like tea.", 'Saya tidak suka teh.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '暑假', options: ['shǔjià', 'shūjià', 'shǔjiā'] },
        {
          kind: K.Speak,
          sentence: say(
            ['雅加达', '是', '印度尼西亚', '的', '首都', '。'],
            'Jakarta is the capital of Indonesia.',
            'Jakarta adalah ibu kota Indonesia.',
          ),
        },
        { kind: K.Write, word: '旅行', char: '旅' },
        { kind: K.Match, words: ['暑假', '旅行', '度假', '游玩', '首都'] },
      ],
    },
    {
      id: 'hsk4-u12-l2',
      title: { en: 'North, south, east or west?', id: 'Utara, selatan, timur, atau barat?' },
      teaches: ['北部', '南部', '东部', '西部', '定', '于是'],
      exercises: [
        {
          kind: K.NewWord,
          word: '北部',
          example: say(
            ['北京', '在', '中国', '的', '北部', '。'],
            'Beijing is in the north of China.',
            'Beijing ada di bagian utara Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '南部',
          example: say(
            ['中国', '南部', '的', '夏天', '很', '热', '。'],
            'Summer in southern China is very hot.',
            'Musim panas di Tiongkok bagian selatan sangat panas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '东部',
          example: say(
            ['中国', '东部', '有', '很', '多', '大', '城市', '。'],
            'Eastern China has many big cities.',
            'Tiongkok bagian timur punya banyak kota besar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '西部',
          example: say(
            ['中国', '西部', '有', '很', '多', '山', '。'],
            'Western China has many mountains.',
            'Tiongkok bagian barat punya banyak gunung.',
          ),
        },
        { kind: K.ChooseMeaning, word: '西部', options: ['西部', '东部', '南部'] },
        {
          kind: K.NewWord,
          word: '定',
          example: say(
            ['我们', '定', '好', '了', '目的地', '。'],
            "We've settled on a destination.",
            'Kami sudah menetapkan tujuan.',
          ),
        },
        { kind: K.Listen, word: '定', options: ['定', '听', '等'] },
        {
          kind: K.NewWord,
          word: '于是',
          example: say(
            ['大家', '都', '想', '看', '海', '，', '于是', '我们', '定', '了', '去', '南部', '。'],
            'Everyone wanted to see the sea, so we decided on the south.',
            'Semua ingin melihat laut, maka kami memutuskan ke selatan.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 315〕 ……，于是……: so; and then', id: '〔四级 315〕 ……，于是……: maka; lalu' },
            pattern: 'event 1，于是 + event 2',
            rule: {
              en: '于是 links two things that happened: the second happened because of the first. It tells a story about the past, so do not use it for commands or plans you are only thinking about.',
              id: '于是 menghubungkan dua kejadian: yang kedua terjadi karena yang pertama. Dipakai untuk bercerita tentang hal yang sudah terjadi, jadi jangan dipakai untuk perintah atau rencana yang belum terjadi.',
            },
            examples: [
              say(
                ['大家', '都', '想', '看', '海', '，', '于是', '我们', '去', '了', '南部', '。'],
                'Everyone wanted to see the sea, so we went south.',
                'Semua ingin melihat laut, maka kami pergi ke selatan.',
              ),
              say(
                ['天气', '很', '热', '，', '于是', '我们', '去', '游泳', '了', '。'],
                'It was hot, so we went swimming.',
                'Cuacanya panas, lalu kami pergi berenang.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '没有', '去', '过', '西部', '，', '于是', '他', '想', '去', '看', '看', '。'],
            'Li Ming had never been to the west, so he wanted to go and see it.',
            'Li Ming belum pernah ke barat, maka ia ingin melihatnya.',
          ),
          distractors: ['吗', '把'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你们', '为什么', '去', '南部', '？'], 'Why are you going south?', 'Kenapa kalian ke selatan?'),
          options: [
            say(['北京', '在', '北部', '。'], 'Beijing is in the north.', 'Beijing ada di utara.'),
            say(['我', '去', '过', '西部', '。'], "I've been to the west.", 'Saya pernah ke barat.'),
            say(
              ['大家', '都', '想', '看', '海', '，', '于是', '就', '定', '了', '南部', '。'],
              'Everyone wanted to see the sea, so we picked the south.',
              'Semua ingin melihat laut, maka kami pilih selatan.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '于是', options: ['yúshì', 'yùshì', 'yúshí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['中国', '西部', '有', '很', '多', '山', '。'],
            'Western China has many mountains.',
            'Tiongkok bagian barat punya banyak gunung.',
          ),
        },
        { kind: K.Write, word: '北部', char: '部' },
        { kind: K.Match, words: ['北部', '南部', '东部', '西部', '定'] },
      ],
    },
    {
      id: 'hsk4-u12-l3',
      title: { en: 'Booking a place to stay', id: 'Memesan penginapan' },
      teaches: ['旅馆', '订', '提前', '入住', '日期', '填写'],
      exercises: [
        {
          kind: K.NewWord,
          word: '旅馆',
          example: say(
            ['这', '家', '旅馆', '很', '干净', '，', '也', '不', '贵', '。'],
            'This hotel is clean and not expensive.',
            'Penginapan ini bersih dan tidak mahal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '订',
          example: say(
            ['我', '在', '网上', '订', '了', '一', '个', '房间', '。'],
            'I booked a room online.',
            'Saya memesan satu kamar lewat internet.',
          ),
        },
        { kind: K.Listen, word: '旅馆', options: ['旅馆', '旅行', '饭馆'] },
        {
          kind: K.NewWord,
          word: '提前',
          example: say(
            ['暑假', '人', '多', '，', '要', '提前', '订', '旅馆', '。'],
            'There are lots of people in summer, so book a hotel in advance.',
            'Musim libur ramai, jadi pesan penginapan lebih awal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '入住',
          example: say(
            ['我们', '七', '月', '十', '号', '入住', '。'],
            'We check in on 10 July.',
            'Kami check-in tanggal 10 Juli.',
          ),
        },
        { kind: K.ChooseMeaning, word: '入住', options: ['入住', '订', '填写'] },
        {
          kind: K.NewWord,
          word: '日期',
          example: say(
            ['入住', '日期', '是', '七', '月', '十', '号', '。'],
            'The check-in date is 10 July.',
            'Tanggal check-in 10 Juli.',
          ),
        },
        {
          kind: K.NewWord,
          word: '填写',
          example: say(
            ['请', '填写', '你', '的', '名字', '和', '电话', '。'],
            'Please fill in your name and phone number.',
            'Silakan isi nama dan nomor telepon Anda.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '要', '提前', '订', '旅馆', '。'],
            'We need to book a hotel in advance.',
            'Kami harus memesan penginapan lebih awal.',
          ),
          distractors: ['吗', '于是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你们', '哪', '天', '入住', '？'], 'Which day are you checking in?', 'Kalian check-in hari apa?'),
          options: [
            say(['旅馆', '很', '干净', '。'], 'The hotel is clean.', 'Penginapannya bersih.'),
            say(
              ['七', '月', '十', '号', '入住', '，', '住', '三', '天', '。'],
              'On 10 July, for three days.',
              'Tanggal 10 Juli, menginap tiga hari.',
            ),
            say(['我', '在', '网上', '订', '。'], 'I book online.', 'Saya pesan lewat internet.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '日期', options: ['rìqī', 'rìqí', 'rīqī'] },
        {
          kind: K.Speak,
          sentence: say(
            ['请', '填写', '入住', '日期', '。'],
            'Please fill in the check-in date.',
            'Silakan isi tanggal check-in.',
          ),
        },
        { kind: K.Write, word: '订', char: '订' },
        { kind: K.Match, words: ['旅馆', '订', '提前', '入住', '日期'] },
      ],
    },
    {
      id: 'hsk4-u12-l4',
      title: { en: 'Guides and sights', id: 'Pemandu dan tempat wisata' },
      teaches: ['景点', '景区', '导游', '资料', '详细', '不过'],
      exercises: [
        {
          kind: K.NewWord,
          word: '景点',
          example: say(
            ['北京', '有', '很', '多', '有名', '的', '景点', '。'],
            'Beijing has lots of famous sights.',
            'Beijing punya banyak tempat wisata terkenal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '景区',
          example: say(
            ['这', '个', '景区', '很', '大', '，', '要', '走', '一', '天', '。'],
            'This scenic area is huge; it takes a day to walk round.',
            'Kawasan wisata ini luas, perlu seharian untuk berkeliling.',
          ),
        },
        { kind: K.Listen, word: '景点', options: ['景点', '经常', '一点儿'] },
        {
          kind: K.NewWord,
          word: '导游',
          example: say(
            ['导游', '给', '我们', '介绍', '这', '个', '景区', '。'],
            'The guide tells us about this scenic area.',
            'Pemandu menjelaskan kawasan wisata ini kepada kami.',
          ),
        },
        {
          kind: K.NewWord,
          word: '资料',
          example: say(
            ['丽娜', '在', '网上', '查', '了', '很', '多', '资料', '。'],
            'Rina looked up lots of information online.',
            'Rina mencari banyak informasi di internet.',
          ),
        },
        { kind: K.ChooseMeaning, word: '资料', options: ['资料', '景点', '导游'] },
        {
          kind: K.NewWord,
          word: '详细',
          example: say(
            ['这', '本', '书', '介绍', '得', '很', '详细', '。'],
            'This book explains things in great detail.',
            'Buku ini menjelaskan dengan sangat terperinci.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不过',
          example: say(
            ['景区', '很', '漂亮', '，', '不过', '人', '太', '多', '了', '。'],
            'The scenic area is beautiful, but there are too many people.',
            'Kawasan wisatanya indah, tapi orangnya terlalu banyak.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 323〕 ……，不过……: but; however', id: '〔四级 323〕 ……，不过……: tetapi; namun' },
            pattern: 'statement，不过 + other side',
            rule: {
              en: '不过 starts the second half of a sentence and adds a "but". It is softer than 但是: the first half is still true, 不过 just adds a small point on the other side.',
              id: '不过 mengawali bagian kedua kalimat dan menambahkan "tetapi". Lebih lembut daripada 但是: bagian pertama tetap benar, 不过 hanya menambahkan hal kecil yang berlawanan.',
            },
            examples: [
              say(
                ['这', '个', '旅馆', '很', '干净', '，', '不过', '有点儿', '贵', '。'],
                'This hotel is clean, but a bit expensive.',
                'Penginapan ini bersih, tapi agak mahal.',
              ),
              say(
                ['景区', '很', '漂亮', '，', '不过', '人', '太', '多', '了', '。'],
                'The scenic area is beautiful, but there are too many people.',
                'Kawasan wisatanya indah, tapi orangnya terlalu banyak.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '个', '景点', '很', '有名', '，', '不过', '有点儿', '远', '。'],
            'This sight is famous, but a bit far away.',
            'Tempat wisata ini terkenal, tapi agak jauh.',
          ),
          distractors: ['于是', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['那', '个', '景区', '怎么样', '？'], 'What was that scenic area like?', 'Bagaimana kawasan wisata itu?'),
          options: [
            say(['我', '查', '了', '资料', '。'], 'I looked up some information.', 'Saya sudah mencari informasi.'),
            say(
              ['很', '漂亮', '，', '不过', '人', '太', '多', '了', '。'],
              'Beautiful, but too crowded.',
              'Indah, tapi terlalu ramai.',
            ),
            say(['导游', '说', '汉语', '。'], 'The guide speaks Chinese.', 'Pemandunya berbahasa Mandarin.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '导游', options: ['dǎoyóu', 'dàoyóu', 'dǎoyòu'] },
        {
          kind: K.Speak,
          sentence: say(
            ['导游', '给', '我们', '介绍', '了', '这', '个', '景区', '。'],
            'The guide told us about this scenic area.',
            'Pemandu menjelaskan kawasan wisata ini kepada kami.',
          ),
        },
        { kind: K.Write, word: '导游', char: '导' },
        { kind: K.Match, words: ['景点', '景区', '导游', '资料', '详细'] },
      ],
    },
    {
      id: 'hsk4-u12-l5',
      title: { en: 'A change of plans', id: 'Rencana berubah' },
      teaches: ['时间表', '推迟', '取消', '申请', '材料'],
      exercises: [
        {
          kind: K.NewWord,
          word: '时间表',
          example: say(
            ['这', '是', '我们', '的', '旅行', '时间表', '。'],
            'This is our travel timetable.',
            'Ini jadwal perjalanan kami.',
          ),
        },
        {
          kind: K.NewWord,
          word: '推迟',
          example: say(
            ['下雨', '了', '，', '我们', '推迟', '一', '天', '出发', '。'],
            "It's raining, so we'll set off a day later.",
            'Hujan, jadi kami menunda keberangkatan sehari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '取消',
          example: say(
            ['李明', '有', '事', '，', '取消', '了', '旅行', '。'],
            'Li Ming had something on and cancelled his trip.',
            'Li Ming ada urusan dan membatalkan perjalanannya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '取消', options: ['取消', '推迟', '申请'] },
        {
          kind: K.NewWord,
          word: '申请',
          example: say(
            ['学校', '的', '暑假', '旅行', '要', '提前', '申请', '。'],
            "You have to apply early for the school's summer trip.",
            'Perjalanan liburan kampus harus didaftarkan lebih awal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '材料',
          example: say(
            ['申请', '要', '准备', '什么', '材料', '？'],
            'What documents do I need for the application?',
            'Berkas apa yang perlu disiapkan untuk pendaftaran?',
          ),
        },
        { kind: K.Listen, word: '材料', options: ['材料', '菜', '资料'] },
        {
          kind: K.Build,
          sentence: say(
            ['下雨', '了', '，', '于是', '我们', '推迟', '了', '一', '天', '。'],
            'It rained, so we put it off by a day.',
            'Hujan, maka kami menundanya sehari.',
          ),
          distractors: ['不过', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['明天', '下', '大', '雨', '，', '怎么办', '？'],
            "It's going to pour tomorrow. What shall we do?",
            'Besok hujan deras, bagaimana?',
          ),
          options: [
            say(['这', '是', '时间表', '。'], 'This is the timetable.', 'Ini jadwalnya.'),
            say(['我', '要', '申请', '。'], 'I want to apply.', 'Saya mau mendaftar.'),
            say(
              ['我们', '把', '旅行', '推迟', '一', '天', '吧', '。'],
              "Let's put the trip off by a day.",
              'Kita tunda perjalanannya sehari saja.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '推迟', options: ['tuīchí', 'tuíchí', 'tuīchǐ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '是', '我们', '的', '旅行', '时间表', '。'],
            'This is our travel timetable.',
            'Ini jadwal perjalanan kami.',
          ),
        },
        { kind: K.Write, word: '申请', char: '申' },
        { kind: K.Match, words: ['时间表', '推迟', '取消', '申请', '材料'] },
      ],
    },
    {
      id: 'hsk4-u12-review',
      title: { en: 'Review: our trip plan', id: 'Ulasan: rencana perjalanan kami' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '景区', options: ['景区', '景点', '首都'] },
        { kind: K.Listen, word: '游玩', options: ['游玩', '游泳', '好玩儿'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '暑假',
              '我们',
              '想',
              '去',
              '南部',
              '旅行',
              '。',
              '李明',
              '查',
              '了',
              '很',
              '多',
              '资料',
              '，',
              '于是',
              '我们',
              '定',
              '了',
              '目的地',
              '。',
              '我们',
              '七',
              '月',
              '十',
              '号',
              '出发',
              '，',
              '已经',
              '提前',
              '订',
              '了',
              '旅馆',
              '。',
              '不过',
              '，',
              '我们',
              '还',
              '没有',
              '找',
              '导游',
              '。',
              '他们',
              '还',
              '没有',
              '做',
              '什么',
              '？',
            ],
            "We want to travel south in the summer holiday. Li Ming looked up lots of information, so we settled on a destination. We set off on 10 July and have already booked a hotel. But we haven't found a guide yet. What haven't they done yet?",
            'Libur musim panas kami ingin ke selatan. Li Ming mencari banyak informasi, maka kami menetapkan tujuan. Kami berangkat 10 Juli dan sudah memesan penginapan. Tapi kami belum mencari pemandu. Apa yang belum mereka lakukan?',
          ),
          options: [
            say(['还', '没有', '订', '旅馆', '。'], "They haven't booked a hotel.", 'Belum memesan penginapan.'),
            say(['还', '没有', '找', '导游', '。'], "They haven't found a guide.", 'Belum mencari pemandu.'),
            say(['还', '没有', '定', '目的地', '。'], "They haven't picked a destination.", 'Belum menetapkan tujuan.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '提前', '填写', '申请', '材料', '。'],
            'Please fill in the application documents in advance.',
            'Silakan isi berkas pendaftaran lebih awal.',
          ),
          distractors: ['于是', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你们', '的', '旅行', '时间表', '定', '了', '吗', '？'],
            'Is your trip timetable settled?',
            'Jadwal perjalanan kalian sudah ditetapkan?',
          ),
          options: [
            say(
              ['定', '了', '，', '我', '写', '得', '很', '详细', '。'],
              'Yes, and I wrote it out in detail.',
              'Sudah, saya menulisnya dengan terperinci.',
            ),
            say(['首都', '是', '雅加达', '。'], 'The capital is Jakarta.', 'Ibu kotanya Jakarta.'),
            say(['景区', '很', '大', '。'], 'The scenic area is big.', 'Kawasan wisatanya luas.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '填写', options: ['tiánxiě', 'tiānxiě', 'tiánxiē'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '定', '了', '去', '东部', '旅行', '。'],
            "We've decided to travel east.",
            'Kami memutuskan bepergian ke timur.',
          ),
        },
        { kind: K.Write, word: '景区', char: '景' },
        { kind: K.Match, words: ['度假', '目的地', '填写', '取消', '北部'] },
      ],
    },
  ],
};
