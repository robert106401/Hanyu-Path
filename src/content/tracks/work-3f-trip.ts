import {
  Character,
  ExerciseKind as K,
  MaterialKind,
  OverhearSetting,
  type ChatLine,
  type Material,
  type Sentence,
  type Token,
  type Unit,
} from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });
const they = (sentence: Sentence): ChatLine => ({ mine: false, sentence });
const me = (sentence: Sentence): ChatLine => ({ mine: true, sentence });

/** PLAN is the trip plan Dewi sends Manager Zhang before they fly to Sulawesi. */
const PLAN: Material = {
  kind: MaterialKind.Notice,
  title: say(['出差', '日程'], 'Business trip plan', 'Jadwal perjalanan dinas'),
  rows: [
    { words: say(['星期', '一', '雅加达', '到', '苏拉威西'], 'Monday: Jakarta to Sulawesi', 'Senin: Jakarta ke Sulawesi'), side: '7:30' },
    { words: say(['星期', '二', '参观', '工厂'], 'Tuesday: visit the plant', 'Selasa: kunjungan pabrik'), side: '9:00' },
    { words: say(['星期', '三', '开会', '，', '谈', '镍', '的', '价格'], 'Wednesday: meeting on the nickel price', 'Rabu: rapat soal harga nikel'), side: '10:00' },
    { words: say(['星期', '四', '回', '雅加达'], 'Thursday: back to Jakarta', 'Kamis: kembali ke Jakarta'), side: '15:00' },
  ],
};

const TICKETS = say(
  ['张经理', '，', '机票', '订', '好', '了', '，', '星期', '一', '早上', '七', '点', '半', '的', '航班', '。'],
  "Manager Zhang, the tickets are booked: the 7:30 flight on Monday morning.",
  'Manajer Zhang, tiketnya sudah dipesan: penerbangan Senin pagi jam 07.30.',
);
const HOTEL_Q = say(
  ['好', '。', '宾馆', '呢', '？', '离', '工厂', '远', '不', '远', '？'],
  'Good. And the hotel? Is it far from the plant?',
  'Bagus. Hotelnya? Jauh tidak dari pabrik?',
);
const HOTEL = say(
  ['不', '远', '，', '开车', '十', '分钟', '。', '宾馆', '的', '餐厅', '有', '中餐', '。'],
  "Not far, ten minutes by car. The hotel restaurant does Chinese food.",
  'Tidak jauh, sepuluh menit naik mobil. Restoran hotelnya ada masakan Tionghoa.',
);
const TIME_Q = say(
  ['苏拉威西', '和', '雅加达', '的', '时间', '一样', '吗', '？'],
  'Is Sulawesi on the same time as Jakarta?',
  'Waktu Sulawesi sama dengan Jakarta?',
);
const ONE_HOUR = say(
  ['不', '一样', '，', '苏拉威西', '比', '雅加达', '早', '一', '个', '小时', '。'],
  "No, Sulawesi is one hour ahead of Jakarta.",
  'Tidak sama, Sulawesi satu jam lebih awal dari Jakarta.',
);

/**
 * WORK_3F_TRIP is floor 3, unit 4 of the work line. Dewi books and runs her first business trip:
 * flying with Manager Zhang to Sulawesi, where much of Indonesia's nickel is mined, to visit a
 * supplier. She confirms tickets and hotel, catches a delay announcement at the airport, tells the
 * hosts, and keeps the time difference straight. Scene word: 镍; name: 苏拉威西. All text is original.
 */
export const WORK_3F_TRIP: Unit = {
  id: 'work-3f-trip',
  level: 4,
  title: { en: 'Business trip to Sulawesi', id: 'Dinas ke Sulawesi' },
  scene: {
    en: 'Dewi plans a trip to a nickel supplier in Sulawesi with her manager, and handles a delayed flight',
    id: 'Dewi merencanakan perjalanan ke pemasok nikel di Sulawesi bersama manajernya, dan mengatasi penerbangan yang tertunda',
  },
  goal: {
    en: 'I can read a trip plan and airport announcements, arrange flights and a hotel, and confirm the plan with my manager.',
    id: 'Saya bisa membaca jadwal perjalanan dan pengumuman bandara, mengatur penerbangan dan hotel, dan memastikan rencananya dengan manajer.',
  },
  emblem: '差',
  lessons: [
    {
      id: 'work-3f-trip-l1',
      title: { en: 'Where and why', id: 'Ke mana dan untuk apa' },
      teaches: ['苏拉威西', '镍'],
      exercises: [
        {
          kind: K.NewWord,
          word: '苏拉威西',
          example: say(['下', '个', '星期', '我', '和', '张经理', '去', '苏拉威西', '出差', '。'], "Next week Manager Zhang and I are going to Sulawesi on business.", 'Minggu depan saya dan Manajer Zhang dinas ke Sulawesi.'),
        },
        {
          kind: K.NewWord,
          word: '镍',
          example: say(['做', '电动车', '要', '用', '很', '多', '镍', '。'], 'Making electric cars takes a lot of nickel.', 'Membuat mobil listrik butuh banyak nikel.'),
        },
        { kind: K.ChooseMeaning, word: '镍', options: ['镍', '材料', '质量'] },
        { kind: K.Listen, word: '镍', options: ['镍', '你', '年'] },
        { kind: K.Match, words: ['苏拉威西', '镍', '出差', '航班', '宾馆'] },
        {
          kind: K.Build,
          sentence: say(['我们', '去', '苏拉威西', '看', '镍', '的', '工厂', '。'], "We're going to Sulawesi to see the nickel plant.", 'Kami ke Sulawesi untuk melihat pabrik nikel.'),
          distractors: ['航班', '雅加达'],
        },
      ],
    },
    {
      id: 'work-3f-trip-l2',
      title: { en: 'The trip plan', id: 'Jadwal perjalanan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PLAN,
          question: say(['哪', '天', '谈', '镍', '的', '价格', '？'], 'Which day is the nickel price discussed?', 'Hari apa membahas harga nikel?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: PLAN,
          question: say(['他们', '什么', '时候', '回', '雅加达', '？'], 'When do they go back to Jakarta?', 'Kapan mereka kembali ke Jakarta?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['各位', '旅客', '，', '飞', '往', '苏拉威西', '的', '航班', '推迟', '一', '个', '小时', '起飞', '，', '请', '在', '大厅', '休息', '。'],
            'Attention passengers: the flight to Sulawesi will take off one hour late. Please wait in the hall.',
            'Para penumpang, penerbangan ke Sulawesi ditunda satu jam. Silakan menunggu di ruang tunggu.',
          ),
          question: { en: 'What has happened to the flight?', id: 'Apa yang terjadi dengan penerbangannya?' },
          options: [
            { en: "It's taking off an hour late", id: 'Berangkat terlambat satu jam' },
            { en: "It's been cancelled", id: 'Dibatalkan' },
            { en: "It's boarding now at another gate", id: 'Sedang boarding di gerbang lain' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['飞', '往', '苏拉威西', '的', '旅客', '请', '注意', '，', '现在', '开始', '登机', '，', '请', '准备', '好', '登机', '牌', '。'],
            'Passengers for Sulawesi, please note: boarding starts now. Please have your boarding passes ready.',
            'Penumpang tujuan Sulawesi, perhatian: boarding dimulai sekarang. Siapkan boarding pass Anda.',
          ),
          question: { en: 'What should passengers do now?', id: 'Apa yang harus dilakukan penumpang sekarang?' },
          options: [
            { en: 'Get their boarding passes ready and board', id: 'Menyiapkan boarding pass dan naik pesawat' },
            { en: 'Go back through security', id: 'Kembali melewati pemeriksaan keamanan' },
            { en: 'Collect their luggage', id: 'Mengambil bagasi' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Business trips with Chinese colleagues', id: 'Perjalanan dinas bersama rekan Tionghoa' },
            body: {
              en: 'Send the plan to your manager and to the hosts before you go: flights, hotel, who meets whom. Chinese colleagues care a lot about food and lodging on a trip, so check the hotel has food they like (and halal food for you). Indonesia has three time zones: Sulawesi is one hour ahead of Jakarta, so always say whose time a meeting is in. If a flight is late, tell the hosts at once.',
              id: 'Kirim jadwal ke manajer dan tuan rumah sebelum berangkat: penerbangan, hotel, siapa bertemu siapa. Rekan Tionghoa sangat memperhatikan makan dan tempat menginap saat dinas, jadi pastikan hotel punya makanan yang mereka suka (dan makanan halal untukmu). Indonesia punya tiga zona waktu: Sulawesi satu jam lebih awal dari Jakarta, jadi selalu sebutkan waktu mana yang dipakai. Kalau penerbangan terlambat, segera kabari tuan rumah.',
            },
            example: say(['会议', '是', '苏拉威西', '时间', '十', '点', '。'], 'The meeting is at ten, Sulawesi time.', 'Rapatnya jam sepuluh waktu Sulawesi.'),
          },
        },
      ],
    },
    {
      id: 'work-3f-trip-l3',
      title: { en: 'Confirm the plan', id: 'Memastikan rencana' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [me(TICKETS)],
          prompt: HOTEL_Q,
          options: [
            { reply: HOTEL },
            {
              reply: say(['宾馆', '我', '还', '没有', '看', '，', '到', '了', '再', '找', '吧', '。'], "I haven't looked at hotels yet. We'll find one when we get there.", 'Hotelnya belum saya cari, nanti saja sesampainya di sana.'),
              reaction: say(['到', '了', '再', '找', '？', '出差', '要', '提前', '订', '好', '。'], 'Find one when we get there? On a business trip you book ahead.', 'Cari sesampainya? Kalau dinas harus pesan lebih dulu.'),
            },
            {
              reply: say(['很', '远', '，', '可是', '很', '便宜', '。'], "Very far, but very cheap.", 'Jauh sekali, tapi murah sekali.'),
              reaction: say(['太', '远', '了', '不', '方便', '，', '换', '一', '个', '近', '一点儿', '的', '。'], "Too far isn't convenient. Change it for a closer one.", 'Terlalu jauh tidak praktis, ganti yang lebih dekat.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(HOTEL_Q), me(HOTEL)],
          prompt: TIME_Q,
          options: [
            { reply: ONE_HOUR },
            {
              reply: say(['一样', '，', '都', '是', '印度尼西亚', '。'], "The same, it's all Indonesia.", 'Sama, kan sama-sama Indonesia.'),
              reaction: say(['是', '吗', '？', '我', '记', '得', '印度尼西亚', '有', '三', '个', '时间', '。'], "Really? I remember Indonesia has three time zones.", 'Masa? Saya ingat Indonesia punya tiga zona waktu.'),
            },
            {
              reply: say(['苏拉威西', '比', '雅加达', '晚', '五', '个', '小时', '。'], 'Sulawesi is five hours behind Jakarta.', 'Sulawesi lima jam lebih lambat dari Jakarta.'),
              reaction: say(['五', '个', '小时', '？', '那', '不', '是', '到', '了', '别的', '国家', '吗', '？'], "Five hours? Wouldn't that be another country?", 'Lima jam? Itu sudah negara lain, kan?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['航班', '推迟', '了', '，', '我们', '要', '晚', '到', '一', '个', '小时', '。', '怎么', '办', '？'], "The flight's delayed, we'll be an hour late. What do we do?", 'Penerbangannya ditunda, kita terlambat satu jam. Bagaimana?'),
          options: [
            { reply: say(['我', '马上', '告诉', '那边', '的', '公司', '，', '请', '他们', '晚', '一', '个', '小时', '来', '接', '我们', '。'], "I'll tell the company there right away and ask them to pick us up an hour later.", 'Segera saya kabari perusahaan di sana, minta mereka menjemput satu jam lebih lambat.') },
            {
              reply: say(['没关系', '，', '我们', '不', '去', '了', '。'], "Never mind, let's not go.", 'Tidak apa-apa, kita tidak usah pergi.'),
              reaction: say(['不', '去', '？', '星期', '三', '还', '要', '开会', '呢', '！'], "Not go? We have a meeting on Wednesday!", 'Tidak pergi? Hari Rabu masih ada rapat!'),
            },
            {
              reply: say(['我们', '不', '用', '告诉', '他们', '，', '他们', '会', '等', '的', '。'], "No need to tell them, they'll wait.", 'Tidak perlu dikabari, mereka pasti menunggu.'),
              reaction: say(['让', '他们', '等', '一', '个', '小时', '，', '不', '太', '好', '吧', '。'], "Leaving them waiting an hour isn't very nice.", 'Membiarkan mereka menunggu sejam kurang baik.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['您', '好', '，', '请', '给', '我', '看', '一下', '您', '的', '护照', '和', '机票', '。'], 'Hello, may I see your passport and ticket, please?', 'Halo, boleh saya lihat paspor dan tiket Anda?'),
          options: [
            say(['好', '的', '，', '给', '您', '。', '我们', '有', '两', '个', '人', '。'], "Here you are. There are two of us.", 'Baik, silakan. Kami berdua.'),
            say(['我', '不', '想', '给', '你', '看', '。'], "I don't want to show you.", 'Saya tidak mau memperlihatkannya.'),
            say(['苏拉威西', '比', '雅加达', '早', '一', '个', '小时', '。'], 'Sulawesi is an hour ahead of Jakarta.', 'Sulawesi satu jam lebih awal dari Jakarta.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: ONE_HOUR },
      ],
    },
    {
      id: 'work-3f-trip-l4',
      title: { en: 'Challenge: on the road', id: 'Tantangan: dalam perjalanan' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: say(['苏拉威西', '出差'], 'Sulawesi trip', 'Dinas Sulawesi'),
          messages: [
            {
              from: Character.Manager,
              sentence: say(['黛薇', '，', '把', '出差', '日程', '发', '到', '微信群', '里', '。'], 'Dewi, post the trip plan in the group.', 'Dewi, kirim jadwal dinas ke grup.'),
            },
          ],
          reply: say(['好', '的', '，', '日程', '马上', '发', '。'], "Sure, I'll post the plan right away.", 'Baik, jadwalnya segera saya kirim.'),
          distractors: ['镍', '航班'],
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['明天', '参观', '工厂', '，', '要', '准备', '什么', '？'], "We visit the plant tomorrow. What do we need to prepare?", 'Besok kunjungan pabrik. Apa yang perlu disiapkan?'),
          options: [
            { reply: say(['我', '准备', '了', '我们', '公司', '的', '介绍', '，', '还', '有', '上', '个', '月', '镍', '的', '价格', '。'], "I've prepared our company introduction and last month's nickel prices.", 'Saya sudah siapkan profil perusahaan kita dan harga nikel bulan lalu.') },
            {
              reply: say(['不', '用', '准备', '，', '看', '一下', '就', '行', '了', '。'], "Nothing. We'll just have a look.", 'Tidak perlu siap-siap, lihat-lihat saja.'),
              reaction: say(['不', '准备', '，', '星期', '三', '怎么', '谈', '价格', '？'], "If we don't prepare, how do we talk price on Wednesday?", 'Kalau tidak siap, Rabu bagaimana membahas harga?'),
            },
            {
              reply: say(['我', '想', '去', '买', '东西', '。'], 'I want to go shopping.', 'Saya mau belanja.'),
              reaction: say(['我们', '是', '来', '出差', '的', '，', '不', '是', '来', '旅游', '的', '。'], "We're here on business, not on holiday.", 'Kita ke sini untuk dinas, bukan liburan.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: PLAN,
          question: say(['星期', '一', '的', '航班', '几', '点', '？'], "What time is Monday's flight?", 'Penerbangan hari Senin jam berapa?'),
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['航班', '推迟', '了', '，', '我们', '晚', '一', '个', '小时', '到', '。'], "The flight's delayed. We'll arrive an hour late.", 'Penerbangannya ditunda, kami tiba satu jam terlambat.'),
          distractors: ['早', '镍'],
        },
        { kind: K.Speak, sentence: TICKETS },
      ],
    },
  ],
};
