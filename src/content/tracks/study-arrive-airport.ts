import {
  Character,
  ExerciseKind as K,
  MaterialKind,
  OverhearSetting,
  type Material,
  type Sentence,
  type Token,
  type Unit,
} from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** EXITS is the arrivals hall sign at Hangzhou airport, simplified for the course. */
const EXITS: Material = {
  kind: MaterialKind.Directory,
  title: say(['出口'], 'Exit', 'Pintu keluar'),
  rows: [
    { words: say(['出租车'], 'Taxis', 'Taksi'), side: 'A →' },
    { words: say(['地铁'], 'Metro', 'MRT'), side: 'B →' },
    { words: say(['接机'], 'Meeting point', 'Titik jemput'), side: 'C →' },
  ],
};

/** PLACARD is the welcome board the university's student helpers hold up (made up for the course). */
const PLACARD: Material = {
  kind: MaterialKind.Notice,
  title: say(['海川大学'], 'Haichuan University', 'Universitas Haichuan'),
  rows: [
    { words: say(['欢迎', '新', '同学'], 'Welcome, new students', 'Selamat datang, mahasiswa baru') },
    { words: say(['接机', '时间', '上午', '九', '点', '到', '晚上', '九', '点'], 'Pick-up from 9 am to 9 pm', 'Penjemputan jam 9 pagi sampai 9 malam'), side: '9:00–21:00' },
    { words: say(['学校', '的', '车', '每', '个', '小时', '走', '一', '次'], 'The university bus leaves every hour', 'Bus kampus berangkat tiap jam'), side: '1h' },
  ],
};

/**
 * STUDY_ARRIVE_AIRPORT is station 2, unit 1 of the study line. Rizky lands in Hangzhou, follows the
 * signs to the meeting point, finds Lin Xiao, a second-year student holding the university's
 * welcome board, and rides the university bus while his roommate Nurlan waits at the south gate.
 * Scene words: 接机, 行李箱, 学姐, 室友; names: 林晓, 努尔兰 (the roommate and his name come first
 * here, since this unit comes before the halal-canteen unit). All text is original.
 */
export const STUDY_ARRIVE_AIRPORT: Unit = {
  id: 'study-arrive-airport',
  level: 4,
  title: { en: 'Land in Hangzhou', id: 'Tiba di Hangzhou' },
  scene: {
    en: 'Rizky lands in Hangzhou, finds the student who meets new students and takes the university bus',
    id: 'Rizky tiba di Hangzhou, menemukan mahasiswa penjemput dan naik bus kampus',
  },
  goal: {
    en: 'I can find the people meeting me at a Chinese airport, say who I am and check how to get to my university.',
    id: 'Saya bisa menemukan penjemput di bandara Tiongkok, memperkenalkan diri, dan memastikan cara ke kampus.',
  },
  emblem: '接',
  lessons: [
    {
      id: 'study-arrive-airport-l1',
      title: { en: 'Someone to meet you', id: 'Ada yang menjemput' },
      teaches: ['接机', '行李箱', '学姐', '林晓'],
      exercises: [
        {
          kind: K.NewWord,
          word: '杭州',
          example: say(['海川大学', '在', '杭州', '。'], 'Haichuan University is in Hangzhou.', 'Universitas Haichuan ada di Hangzhou.'),
        },
        {
          kind: K.NewWord,
          word: '接机',
          example: say(['学校', '有', '同学', '来', '机场', '接机', '。'], 'Students from the university come to meet you at the airport.', 'Ada mahasiswa dari kampus yang menjemput di bandara.'),
        },
        {
          kind: K.NewWord,
          word: '行李箱',
          example: say(['我', '的', '行李箱', '很', '重', '。'], 'My suitcase is very heavy.', 'Koper saya berat sekali.'),
        },
        {
          kind: K.NewWord,
          word: '学姐',
          example: say(['她', '是', '大', '二', '的', '学姐', '。'], "She's a second-year student, older than me.", 'Dia kakak tingkat tahun kedua.'),
        },
        {
          kind: K.NewWord,
          word: '林晓',
          example: say(['林晓', '学姐', '来', '机场', '接', '我', '。'], 'Lin Xiao, a senior student, comes to meet me at the airport.', 'Kak Lin Xiao datang menjemput saya di bandara.'),
        },
        { kind: K.Match, words: ['接机', '行李箱', '学姐', '机场', '出口'] },
        { kind: K.ChooseMeaning, word: '行李箱', options: ['行李箱', '护照', '机场'] },
        { kind: K.Listen, word: '学姐', options: ['学姐', '学生', '同学'] },
        {
          kind: K.Build,
          sentence: say(['学姐', '在', '出口', '等', '我', '。'], 'The senior student is waiting for me at the exit.', 'Kakak tingkat menunggu saya di pintu keluar.'),
          distractors: ['行李箱', '杭州'],
        },
      ],
    },
    {
      id: 'study-arrive-airport-l2',
      title: { en: 'Follow the signs', id: 'Ikuti papan petunjuk' },
      teaches: ['室友', '努尔兰'],
      exercises: [
        {
          kind: K.NewWord,
          word: '室友',
          example: say(['我', '的', '室友', '在', '学校', '等', '我', '。'], 'My roommate is waiting for me at the university.', 'Teman sekamar saya menunggu saya di kampus.'),
        },
        {
          kind: K.NewWord,
          word: '努尔兰',
          example: say(['努尔兰', '是', '我', '的', '室友', '，', '他', '也', '是', '留学生', '。'], 'Nurlan is my roommate. He is an international student too.', 'Nurlan teman sekamar saya. Dia juga mahasiswa internasional.'),
        },
        {
          kind: K.Spot,
          material: EXITS,
          question: say(['学校', '的', '同学', '在', '哪儿', '接机', '？'], 'Where do the university students meet new arrivals?', 'Di mana mahasiswa kampus menjemput?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: PLACARD,
          question: say(['学校', '的', '车', '多', '长', '时间', '走', '一', '次', '？'], 'How often does the university bus leave?', 'Berapa lama sekali bus kampus berangkat?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Roommate,
          audio: say(
            ['里兹基', '，', '我', '是', '努尔兰', '。', '我', '在', '学校', '南', '门', '等', '你', '，', '到', '了', '给', '我', '打电话', '。'],
            "Rizky, it's Nurlan. I'm waiting for you at the university's south gate. Call me when you get here.",
            'Rizky, ini Nurlan. Aku menunggumu di gerbang selatan kampus. Telepon aku kalau sudah sampai.',
          ),
          question: { en: 'Where is Nurlan waiting?', id: 'Nurlan menunggu di mana?' },
          options: [
            { en: 'At the south gate of the university', id: 'Di gerbang selatan kampus' },
            { en: 'At exit C of the airport', id: 'Di pintu keluar C bandara' },
            { en: 'At the metro station', id: 'Di stasiun MRT' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['各位', '旅客', '，', '从', '雅加达', '来', '的', '航班', '已经', '到', '了', '，', '请', '到', '一', '号', '门', '拿', '行李', '。'],
            'Attention passengers: the flight from Jakarta has landed. Please collect your luggage at gate 1.',
            'Perhatian penumpang: pesawat dari Jakarta sudah mendarat. Silakan ambil bagasi di pintu 1.',
          ),
          question: { en: 'Where do passengers from Jakarta collect their luggage?', id: 'Di mana penumpang dari Jakarta mengambil bagasi?' },
          options: [
            { en: 'At gate 2', id: 'Di pintu 2' },
            { en: 'At gate 1', id: 'Di pintu 1' },
            { en: 'At exit B', id: 'Di pintu keluar B' },
          ],
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Being met at the airport', id: 'Dijemput di bandara' },
            body: {
              en: 'In the first days of term many Chinese universities send student helpers to the airport or the station, often with a board showing the university’s name, and run a free bus to campus. You usually sign up in advance: send your flight number and arrival time to the international office or the new-students’ WeChat group. Keep your phone charged, and if you cannot find anyone, wait at the exit you agreed on and call. Check your own university’s notice: times and places differ.',
              id: 'Pada hari-hari awal semester, banyak kampus di Tiongkok mengirim mahasiswa relawan ke bandara atau stasiun, sering membawa papan bertuliskan nama kampus, dan menyediakan bus gratis ke kampus. Biasanya kamu mendaftar dulu: kirim nomor penerbangan dan jam tiba ke kantor internasional atau grup WeChat mahasiswa baru. Pastikan baterai ponsel penuh; kalau tidak menemukan siapa pun, tunggu di pintu keluar yang disepakati lalu telepon. Cek pengumuman kampusmu sendiri: jam dan tempatnya berbeda-beda.',
            },
            example: say(['你', '好', '，', '我', '是', '海川大学', '的', '新', '同学', '。'], "Hi, I'm a new student at Haichuan University.", 'Halo, saya mahasiswa baru Universitas Haichuan.'),
          },
        },
      ],
    },
    {
      id: 'study-arrive-airport-l3',
      title: { en: 'Meet Lin Xiao', id: 'Bertemu Lin Xiao' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: say(['你', '好', '！', '你', '是', '海川大学', '的', '新', '同学', '吗', '？'], 'Hi! Are you a new student at Haichuan University?', 'Halo! Kamu mahasiswa baru Universitas Haichuan?'),
          options: [
            {
              reply: say(['不', '是', '，', '我', '是', '从', '印度尼西亚', '来', '的', '。'], "No, I'm from Indonesia.", 'Bukan, saya dari Indonesia.'),
              reaction: say(['从', '印度尼西亚', '来', '，', '也', '可以', '是', '新', '同学', '啊', '。', '你', '是', '海川大学', '的', '吗', '？'], "You can come from Indonesia and still be a new student! Are you at Haichuan University?", 'Dari Indonesia juga bisa jadi mahasiswa baru, kan! Kamu dari Universitas Haichuan?'),
            },
            { reply: say(['是', '的', '！', '我', '叫', '里兹基', '，', '从', '印度尼西亚', '来', '。'], "Yes! I'm Rizky, from Indonesia.", 'Ya! Nama saya Rizky, dari Indonesia.') },
            {
              reply: say(['我', '想', '坐', '出租车', '。'], 'I want to take a taxi.', 'Saya mau naik taksi.'),
              reaction: say(['不', '用', '坐', '出租车', '，', '学校', '有', '车', '。', '你', '是', '新', '同学', '吗', '？'], "No need for a taxi, the university has a bus. Are you a new student?", 'Tidak perlu taksi, kampus punya bus. Kamu mahasiswa baru?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [
            { mine: false, sentence: say(['你', '好', '！', '你', '是', '海川大学', '的', '新', '同学', '吗', '？'], 'Hi! Are you a new student at Haichuan University?', 'Halo! Kamu mahasiswa baru Universitas Haichuan?') },
            { mine: true, sentence: say(['是', '的', '！', '我', '叫', '里兹基', '，', '从', '印度尼西亚', '来', '。'], "Yes! I'm Rizky, from Indonesia.", 'Ya! Nama saya Rizky, dari Indonesia.') },
          ],
          prompt: say(['我', '是', '林晓', '，', '大', '二', '的', '。', '路上', '顺利', '吗', '？'], "I'm Lin Xiao, second year. Did you have a good trip?", 'Saya Lin Xiao, tahun kedua. Perjalananmu lancar?'),
          options: [
            {
              reply: say(['我', '是', '大', '二', '的', '。'], "I'm in second year.", 'Saya tahun kedua.'),
              reaction: say(['你', '也', '是', '大', '二', '？', '你', '不', '是', '新', '同学', '吗', '？'], "You're in second year too? Aren't you a new student?", 'Kamu juga tahun kedua? Bukannya kamu mahasiswa baru?'),
            },
            {
              reply: say(['不', '顺利', '，', '我', '不', '想', '来', '中国', '。'], "Not good. I don't want to come to China.", 'Tidak lancar. Saya tidak mau ke Tiongkok.'),
              reaction: say(['啊', '？', '别', '这么', '说', '，', '先', '休息', '一下', '吧', '。'], "What? Don't say that. Have a rest first.", 'Hah? Jangan bilang begitu. Istirahat dulu saja.'),
            },
            { reply: say(['很', '顺利', '，', '就是', '有点儿', '累', '。', '谢谢', '学姐', '来', '接机', '！'], "Fine, just a bit tired. Thanks for meeting me!", 'Lancar, cuma agak capek. Terima kasih sudah menjemput, Kak!') },
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['你', '的', '行李箱', '真', '大', '！', '我', '帮', '你', '推', '吧', '？'], 'Your suitcase is huge! Shall I push it for you?', 'Kopermu besar sekali! Saya bantu dorong, ya?'),
          options: [
            say(['我', '的', '护照', '在', '这儿', '。'], 'My passport is here.', 'Paspor saya di sini.'),
            say(['谢谢', '，', '不', '用', '了', '，', '我', '自己', '来', '。'], "Thanks, no need, I'll do it myself.", 'Terima kasih, tidak usah, saya sendiri saja.'),
            say(['我', '没有', '行李', '。'], "I don't have any luggage.", 'Saya tidak bawa bagasi.'),
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: say(['学校', '的', '车', '十', '分钟', '以后', '走', '，', '你', '要', '先', '给', '谁', '打电话', '吗', '？'], "The university bus leaves in ten minutes. Do you need to call anyone first?", 'Bus kampus berangkat sepuluh menit lagi. Kamu perlu menelepon seseorang dulu?'),
          options: [
            { reply: say(['我', '给', '室友', '打', '个', '电话', '，', '他', '在', '南', '门', '等', '我', '。'], "I'll call my roommate. He's waiting for me at the south gate.", 'Saya telepon teman sekamar, dia menunggu saya di gerbang selatan.') },
            {
              reply: say(['我', '要', '去', '买', '东西', '，', '一', '个', '小时', '以后', '回来', '。'], "I'm going shopping, I'll be back in an hour.", 'Saya mau belanja, satu jam lagi kembali.'),
              reaction: say(['一', '个', '小时', '？', '车', '马上', '就', '走', '了', '！'], 'An hour? The bus is leaving any minute!', 'Satu jam? Busnya sebentar lagi berangkat!'),
            },
            {
              reply: say(['杭州', '冬天', '冷', '吗', '？'], 'Is Hangzhou cold in winter?', 'Hangzhou dingin di musim dingin?'),
              reaction: say(['冬天', '有点儿', '冷', '。', '可是', '我', '是', '问', '你', '要', '不', '要', '打电话', '。'], "A bit cold in winter. But I was asking if you need to make a call.", 'Musim dingin agak dingin. Tapi saya tanya, kamu perlu menelepon tidak.'),
            },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['你', '好', '，', '我', '是', '海川大学', '的', '新', '同学', '，', '我', '叫', '里兹基', '。'], "Hi, I'm a new student at Haichuan University. My name is Rizky.", 'Halo, saya mahasiswa baru Universitas Haichuan. Nama saya Rizky.') },
      ],
    },
    {
      id: 'study-arrive-airport-l4',
      title: { en: 'Challenge: from the plane to campus', id: 'Tantangan: dari pesawat ke kampus' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PLACARD,
          question: say(['晚上', '十', '点', '到', '杭州', '，', '还', '有', '人', '接机', '吗', '？', '看', '哪儿', '？'], 'If you land at 10 pm, is anyone there to meet you? Where do you look?', 'Kalau tiba jam 10 malam, masih ada penjemput? Lihat di mana?'),
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Roommate,
          history: [],
          prompt: say(['喂', '，', '里兹基', '？', '你', '到', '哪儿', '了', '？'], 'Hello, Rizky? Where are you now?', 'Halo, Rizky? Kamu sudah sampai mana?'),
          options: [
            {
              reply: say(['我', '在', '雅加达', '。'], "I'm in Jakarta.", 'Saya di Jakarta.'),
              reaction: say(['雅加达', '？', '你', '不', '是', '已经', '到', '杭州', '了', '吗', '？'], "Jakarta? Haven't you landed in Hangzhou already?", 'Jakarta? Bukannya kamu sudah sampai di Hangzhou?'),
            },
            { reply: say(['我', '在', '学校', '的', '车', '上', '，', '还', '有', '半', '个', '小时', '就', '到', '。'], "I'm on the university bus. I'll be there in half an hour.", 'Saya di bus kampus, setengah jam lagi sampai.') },
            {
              reply: say(['你', '在', '哪儿', '？'], 'Where are you?', 'Kamu di mana?'),
              reaction: say(['我', '一直', '在', '南', '门', '等', '你', '啊', '。', '你', '呢', '？'], "I've been waiting at the south gate the whole time. What about you?", 'Aku dari tadi menunggu di gerbang selatan. Kamu sendiri?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['新', '同学', '们', '，', '车', '在', '出口', '左边', '，', '请', '带', '好', '护照', '和', '行李箱', '。'],
            'New students, the bus is to the left of the exit. Please have your passport and suitcase with you.',
            'Mahasiswa baru, busnya di sebelah kiri pintu keluar. Bawa paspor dan koper kalian.',
          ),
          question: { en: 'Where is the bus?', id: 'Busnya di mana?' },
          options: [
            { en: 'To the right of the exit', id: 'Di sebelah kanan pintu keluar' },
            { en: 'In front of the metro', id: 'Di depan MRT' },
            { en: 'To the left of the exit', id: 'Di sebelah kiri pintu keluar' },
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['到', '学校', '了', '！', '你', '的', '室友', '在', '哪儿', '？'], "We're here! Where's your roommate?", 'Sudah sampai di kampus! Teman sekamarmu di mana?'),
          options: [
            say(['他', '说', '在', '南', '门', '等', '我', '。'], "He said he'd wait for me at the south gate.", 'Katanya dia menunggu saya di gerbang selatan.'),
            say(['他', '也', '是', '留学生', '。'], "He's an international student too.", 'Dia juga mahasiswa internasional.'),
            say(['我', '的', '行李箱', '很', '重', '。'], 'My suitcase is very heavy.', 'Koper saya berat sekali.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['谢谢', '学姐', '来', '机场', '接', '我', '！'], 'Thank you for coming to the airport to meet me!', 'Terima kasih, Kak, sudah menjemput saya di bandara!'),
          distractors: ['行李箱', '出口'],
        },
        { kind: K.Speak, sentence: say(['请问', '，', '海川大学', '在', '哪儿', '接机', '？'], 'Excuse me, where does Haichuan University meet new students?', 'Permisi, di mana penjemputan Universitas Haichuan?') },
      ],
    },
  ],
};
