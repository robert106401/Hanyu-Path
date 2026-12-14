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

/** SHOWROOM is the showroom staff's WeChat group. */
const SHOWROOM = say(['展厅', '微信群'], 'Showroom group', 'Grup ruang pamer');

/** ORDER is the test-drive and order slip Budi prepares for Mr Gao (jt = juta, million rupiah). */
const ORDER: Material = {
  kind: MaterialKind.Notice,
  title: say(['高先生', '试驾', '和', '订', '车'], "Mr Gao's test drive and order", 'Uji kemudi dan pemesanan Pak Gao'),
  rows: [
    { words: say(['星期', '六', '试驾'], 'Test drive on Saturday', 'Uji kemudi hari Sabtu'), side: '10:00' },
    { words: say(['请', '带', '证件'], 'Please bring ID', 'Harap bawa identitas'), side: 'KTP · SIM' },
    { words: say(['定金'], 'Deposit', 'Uang muka'), side: 'Rp 10 jt' },
    { words: say(['交', '车'], 'Delivery', 'Serah terima'), side: '15.08' },
  ],
};

const CAN_I_DRIVE = say(
  ['我', '想', '试驾', '一下', '，', '现在', '可以', '吗', '？'],
  "I'd like to take it for a test drive. Can I now?",
  'Saya mau uji kemudi. Sekarang bisa?',
);
const ID_FIRST = say(
  ['可以', '。', '试驾', '以前', '，', '我', '要', '看', '一下', '您', '的', '证件', '。'],
  'Sure. Before the test drive, I need to see your ID and licence.',
  'Bisa. Sebelum uji kemudi, saya perlu lihat identitas dan SIM Bapak.',
);
const NAV_ASK = say(
  ['开', '起来', '很', '安静', '。', '导航', '能', '用', '中文', '吗', '？'],
  "It's very quiet to drive. Can the satnav use Chinese?",
  'Tenang sekali dikendarai. Navigasinya bisa pakai bahasa Mandarin?',
);
const NAV = say(
  ['能', '，', '导航', '有', '中文', '，', '也', '有', '英文', '。', '前面', '右', '转', '。'],
  'Yes, the satnav has Chinese and English. Turn right just ahead.',
  'Bisa, navigasinya ada bahasa Mandarin dan Inggris. Di depan belok kanan.',
);
const THINK_IT_OVER = say(
  ['车', '不错', '，', '可是', '我们', '还', '要', '再', '考虑', '一下', '。'],
  "It's a good car, but we still need to think it over.",
  'Mobilnya bagus, tapi kami masih perlu pikir-pikir dulu.',
);
const NO_PRESSURE = say(
  ['好', '的', '，', '您', '和', '家', '人', '商量', '一下', '。', '有', '问题', '就', '给', '我', '发', '微信', '。'],
  'Of course, talk it over with your family. Message me on WeChat with any questions.',
  'Baik, silakan berunding dengan keluarga. Kalau ada pertanyaan, kirim WeChat ke saya.',
);
const WE_DECIDED = say(
  ['我们', '买', '七', '座', '的', '。', '什么', '时候', '交', '车', '？'],
  "We'll take the seven-seater. When is delivery?",
  'Kami ambil yang tujuh kursi. Kapan serah terimanya?',
);
const DELIVERY = say(
  ['下', '个', '月', '十', '五', '号', '交', '车', '，', '今天', '先', '交', '一', '千', '万', '定金', '。'],
  'Delivery is on the 15th of next month; today you pay a ten-million deposit first.',
  'Serah terima tanggal 15 bulan depan; hari ini bayar uang muka sepuluh juta dulu.',
);
const HOW_TO_PAY = say(
  ['剩', '下', '的', '钱', '能', '分', '几', '年', '付', '吗', '？'],
  'Can we pay the rest over a few years?',
  'Sisanya bisa dicicil beberapa tahun?',
);
const PAY_PLAN = say(
  ['可以', '，', '交', '车', '的', '时候', '先', '付', '一', '部分', '，', '剩', '下', '的', '分', '三', '年', '付', '。'],
  'Yes. On delivery you pay part of it, and the rest is spread over three years.',
  'Bisa. Saat serah terima bayar sebagian dulu, sisanya dicicil tiga tahun.',
);

/**
 * WORK_D_DEAL is unit 3 of the work line's role pack D. Mr Gao takes the seven-seater for a test
 * drive: Budi checks his ID first, explains the car on the road, gives the couple room when they
 * want to think it over, and then settles the delivery date, the deposit and paying the rest over
 * three years. Scene words: 定金, 导航. All text is original.
 */
export const WORK_D_DEAL: Unit = {
  id: 'work-d-deal',
  level: 4,
  title: { en: 'Test drive and close the sale', id: 'Uji kemudi dan menutup penjualan' },
  scene: {
    en: 'Mr Gao test-drives the seven-seater: Budi checks his ID, explains the car, waits while they decide and agrees delivery and payment',
    id: 'Pak Gao uji kemudi mobil tujuh kursi: Budi memeriksa identitasnya, menjelaskan mobilnya, menunggu mereka memutuskan, lalu menyepakati serah terima dan pembayaran',
  },
  goal: {
    en: 'I can book a test drive, check ID, explain features on the road, give a hesitant buyer room, and agree delivery, deposit and payment.',
    id: 'Saya bisa mengatur uji kemudi, memeriksa identitas, menjelaskan fitur di jalan, memberi ruang pada pembeli yang ragu, dan menyepakati serah terima, uang muka dan pembayaran.',
  },
  emblem: '成',
  lessons: [
    {
      id: 'work-d-deal-l1',
      title: { en: 'Deposit and satnav', id: 'Uang muka dan navigasi' },
      teaches: ['定金', '导航'],
      exercises: [
        {
          kind: K.NewWord,
          word: '定金',
          example: say(['先', '交', '定金', '，', '我们', '就', '给', '您', '留', '车', '。'], "Pay the deposit first and we'll hold the car for you.", 'Bayar uang muka dulu, kami simpankan mobilnya untuk Bapak.'),
        },
        {
          kind: K.NewWord,
          word: '导航',
          example: say(['车', '上', '的', '导航', '有', '中文', '。'], 'The satnav in the car has Chinese.', 'Navigasi di mobil ada bahasa Mandarin.'),
        },
        { kind: K.ChooseMeaning, word: '定金', options: ['定金', '价格', '预算'] },
        { kind: K.Listen, word: '导航', options: ['导航', '快充', '试驾'] },
        { kind: K.Match, words: ['定金', '导航', '试驾', '证件', '钥匙'] },
        {
          kind: K.Build,
          sentence: say(['今天', '先', '交', '一', '千', '万', '定金', '。'], 'Today you pay a ten-million deposit first.', 'Hari ini bayar uang muka sepuluh juta dulu.'),
          distractors: ['导航', '年'],
        },
      ],
    },
    {
      id: 'work-d-deal-l2',
      title: { en: 'The order slip', id: 'Lembar pemesanan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: ORDER,
          question: say(['试驾', '的', '时候', '要', '带', '什么', '？'], 'What do you need to bring to the test drive?', 'Saat uji kemudi harus membawa apa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: ORDER,
          question: say(['高先生', '什么', '时候', '能', '开', '新', '车', '回', '家', '？'], 'When can Mr Gao drive his new car home?', 'Kapan Pak Gao bisa membawa mobil barunya pulang?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['布迪', '，', '高先生', '星期', '六', '上午', '十', '点', '来', '试驾', '，', '你', '早', '一点儿', '来', '，', '把', '车', '准备', '好', '，', '电', '要', '满', '。'],
            "Budi, Mr Gao is coming for a test drive at ten on Saturday morning. Come in a bit early and get the car ready, fully charged.",
            'Budi, Pak Gao datang uji kemudi Sabtu jam sepuluh pagi. Datang lebih awal dan siapkan mobilnya, baterainya harus penuh.',
          ),
          question: { en: 'What does Manager Zhang ask Budi to do?', id: 'Manajer Zhang minta Budi melakukan apa?' },
          options: [
            { en: 'Come early and have the car ready and fully charged', id: 'Datang lebih awal, siapkan mobil dengan baterai penuh' },
            { en: 'Drive the car to Mr Gao’s home', id: 'Mengantar mobil ke rumah Pak Gao' },
            { en: 'Move the test drive to the afternoon', id: 'Memindahkan uji kemudi ke sore hari' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: ORDER,
          question: say(['订', '车', '的', '时候', '先', '要', '付', '多少', '钱', '？'], 'How much do you pay up front when you order?', 'Saat memesan harus bayar berapa dulu?'),
          answer: 2,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: '“We’ll think about it” is not a no', id: '“Kami pikir-pikir dulu” bukan berarti tidak' },
            body: {
              en: 'A car is a family decision, and Chinese couples often decide together, sometimes after asking parents or friends. 我们再考虑一下 usually means exactly that. Pushing (“the price goes up tomorrow”) makes people walk away. Give them room, add them on WeChat, and send one short, useful message the next day. When they say yes, be clear about three things: the delivery date, the deposit, and how the rest is paid; in Indonesia many buyers spread the cost over a few years.',
              id: 'Mobil adalah keputusan keluarga, dan pasangan Tionghoa sering memutuskan bersama, kadang setelah bertanya pada orang tua atau teman. 我们再考虑一下 biasanya memang berarti begitu. Mendesak (“besok harganya naik”) membuat orang pergi. Beri mereka ruang, tambahkan di WeChat, dan kirim satu pesan singkat yang berguna keesokan harinya. Saat mereka setuju, jelaskan tiga hal: tanggal serah terima, uang muka, dan cara membayar sisanya; di Indonesia banyak pembeli mencicil beberapa tahun.',
            },
            example: say(['您', '和', '家', '人', '商量', '一下', '，', '不', '着急', '。'], 'Talk it over with your family, there is no hurry.', 'Silakan berunding dengan keluarga, tidak perlu buru-buru.'),
          },
        },
      ],
    },
    {
      id: 'work-d-deal-l3',
      title: { en: 'Explain it on the drive', id: 'Menjelaskan sambil menyetir' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: CAN_I_DRIVE,
          options: [
            { reply: ID_FIRST },
            {
              reply: say(['可以', '，', '钥匙', '给', '您', '，', '您', '自己', '开', '吧', '。'], "Sure, here are the keys. Off you go on your own.", 'Bisa, ini kuncinya, silakan jalan sendiri.'),
              reaction: say(['不', '用', '看', '证件', '吗', '？', '你们', '也', '太', '随便', '了', '。'], "You don't need to see my licence? That's very casual of you.", 'Tidak perlu lihat SIM? Kalian sembarangan sekali.'),
            },
            {
              reply: say(['今天', '不', '行', '，', '您', '下', '个', '月', '再', '来', '吧', '。'], 'Not today, come back next month.', 'Hari ini tidak bisa, bulan depan datang lagi saja.'),
              reaction: say(['下', '个', '月', '？', '那', '我', '去', '别的', '店', '试驾', '。'], "Next month? Then I'll test-drive at another shop.", 'Bulan depan? Kalau begitu saya uji kemudi di toko lain.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: NAV_ASK,
          options: [
            { reply: NAV },
            {
              reply: say(['能', '，', '它', '什么', '都', '会', '，', '还', '能', '自己', '开', '。'], 'Yes, it can do anything, it even drives itself.', 'Bisa, ia bisa semuanya, bahkan menyetir sendiri.'),
              reaction: say(['自己', '开', '？', '资料', '上', '没有', '写', '这', '个', '。'], "Drives itself? That's not in the brochure.", 'Menyetir sendiri? Di brosur tidak ada itu.'),
            },
            {
              reply: say(['我', '不', '知道', '，', '您', '自己', '试', '一下', '吧', '。'], "I don't know, try it yourself.", 'Saya tidak tahu, coba sendiri saja.'),
              reaction: say(['我', '在', '开', '车', '，', '你', '帮', '我', '看', '一下', '啊', '。'], "I'm driving. You check it for me.", 'Saya sedang menyetir, tolong kamu yang lihat.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: THINK_IT_OVER,
          options: [
            { reply: NO_PRESSURE },
            {
              reply: say(['今天', '不', '买', '，', '明天', '价格', '就', '高', '了', '！'], "If you don't buy today, the price goes up tomorrow!", 'Kalau tidak beli hari ini, besok harganya naik!'),
              reaction: say(['你', '这么', '着急', '，', '我', '更', '不', '想', '买', '了', '。'], "The more you rush me, the less I want to buy.", 'Kamu terburu-buru begitu, saya jadi makin tidak mau beli.'),
            },
            {
              reply: say(['那', '您', '别', '浪费', '我', '的', '时间', '了', '。'], "Then don't waste my time.", 'Kalau begitu jangan buang waktu saya.'),
              reaction: say(['你', '怎么', '这么', '说话', '？'], 'How can you talk like that?', 'Kok bicaranya begitu?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Customer,
          prompt: WE_DECIDED,
          options: [
            DELIVERY,
            say(['我', '也', '不', '清楚', '，', '可能', '明年', '吧', '。'], "I'm not sure either, maybe next year.", 'Saya juga kurang tahu, mungkin tahun depan.'),
            say(['太', '好', '了', '，', '我', '的', '奖金', '有', '了', '！'], "Great, that's my bonus sorted!", 'Asyik, bonus saya aman!'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: NO_PRESSURE },
      ],
    },
    {
      id: 'work-d-deal-l4',
      title: { en: 'Challenge: close the deal', id: 'Tantangan: menutup kesepakatan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: HOW_TO_PAY,
          options: [
            { reply: PAY_PLAN },
            {
              reply: say(['不', '行', '，', '今天', '要', '一', '次', '付', '完', '。'], 'No, you have to pay it all today.', 'Tidak bisa, hari ini harus lunas.'),
              reaction: say(['价格', '表', '上', '不', '是', '写', '着', '可以', '分', '三', '年', '吗', '？'], "Doesn't the price board say you can pay over three years?", 'Bukankah di papan harga tertulis bisa dicicil tiga tahun?'),
            },
            {
              reply: say(['您', '想', '怎么', '付', '就', '怎么', '付', '。'], 'Pay however you like.', 'Bayar sesuka Bapak saja.'),
              reaction: say(['这么', '随便', '？', '你', '说', '清楚', '一点儿', '。'], 'That casual? Please explain it properly.', 'Sesantai itu? Tolong jelaskan dengan jelas.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: say(['交', '车', '那', '天', '，', '你', '能', '教', '我', '爱人', '用', '一下', '导航', '吗', '？'], 'On delivery day, could you show my wife how to use the satnav?', 'Saat serah terima, bisa ajari istri saya memakai navigasinya?'),
          options: [
            { reply: say(['当然', '可以', '。', '交', '车', '那', '天', '我', '给', '你们', '好好', '介绍', '一下', '。'], "Of course. On delivery day I'll take you both through it properly.", 'Tentu bisa. Saat serah terima saya jelaskan baik-baik ke Bapak dan Ibu.') },
            {
              reply: say(['导航', '很', '简单', '，', '不', '用', '教', '。'], "The satnav is simple, no need to teach her.", 'Navigasinya gampang, tidak perlu diajari.'),
              reaction: say(['对', '你', '简单', '，', '对', '她', '不', '一定', '。'], "Simple for you, maybe not for her.", 'Bagi kamu gampang, bagi dia belum tentu.'),
            },
            {
              reply: say(['那', '天', '我', '很', '忙', '，', '您', '看', '说明书', '吧', '。'], "I'll be busy that day. Read the manual.", 'Hari itu saya sibuk, baca buku petunjuk saja.'),
              reaction: say(['买', '了', '车', '你', '就', '不', '管', '了', '？'], 'Once we have bought it, you stop caring?', 'Begitu mobil dibeli, kamu tidak peduli lagi?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.GroupReply,
          group: SHOWROOM,
          messages: [
            {
              from: Character.Manager,
              sentence: say(['布迪', '，', '高先生', '的', '定金', '交', '了', '吗', '？'], "Budi, has Mr Gao paid the deposit?", 'Budi, Pak Gao sudah bayar uang muka?'),
            },
          ],
          reply: say(['交', '了', '，', '一', '千', '万', '。'], 'Yes, ten million.', 'Sudah, sepuluh juta.'),
          distractors: ['百', '导航'],
        },
        {
          kind: K.Spot,
          material: ORDER,
          question: say(['几', '点', '试驾', '？'], 'What time is the test drive?', 'Uji kemudinya jam berapa?'),
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['剩', '下', '的', '分', '三', '年', '付', '。'], 'The rest is paid over three years.', 'Sisanya dicicil tiga tahun.'),
          distractors: ['定金', '月'],
        },
        { kind: K.Speak, sentence: DELIVERY },
      ],
    },
  ],
};
