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

/** NOTES is the customer card Budi fills in while he talks to Mr Gao and his wife. */
const NOTES: Material = {
  kind: MaterialKind.Notice,
  title: say(['高先生', '的', '信息'], 'Customer notes: Mr Gao', 'Catatan pelanggan: Pak Gao'),
  rows: [
    { words: say(['家', '里', '人'], 'People in the family', 'Anggota keluarga'), side: '6' },
    { words: say(['每', '天', '开'], 'Driven each day', 'Jarak per hari'), side: '60 km' },
    { words: say(['预算'], 'Budget', 'Anggaran'), side: 'Rp 400 jt' },
    { words: say(['电话'], 'Phone', 'Telepon'), side: '0812 5560' },
  ],
};

const JUST_LOOKING = say(
  ['你', '好', '，', '我们', '就是', '来', '看', '一下', '。'],
  "Hello, we're just having a look.",
  'Halo, kami cuma mau lihat-lihat.',
);
const LOOK_AROUND = say(
  ['好', '的', '，', '您', '随便', '看', '。', '有', '问题', '叫', '我', '，', '我', '就', '在', '那边', '。'],
  "Of course, have a look around. Call me if you have any questions; I'm just over there.",
  'Baik, silakan lihat-lihat. Kalau ada pertanyaan panggil saya, saya ada di sebelah sana.',
);
const SEVEN_SEATS = say(
  ['你们', '这儿', '有', '七', '个', '座位', '的', '车', '吗', '？'],
  'Do you have a car with seven seats?',
  'Di sini ada mobil tujuh kursi?',
);
const ASK_NEEDS = say(
  ['有', '的', '。', '请问', '您', '家', '里', '几', '口', '人', '？', '每', '天', '大概', '开', '多少', '公里', '？'],
  'We do. May I ask how many people are in your family, and roughly how far you drive each day?',
  'Ada. Boleh tahu keluarga Bapak berapa orang? Setiap hari kira-kira menyetir berapa kilometer?',
);
const SIX_OF_US = say(
  ['我们', '家', '六', '口', '人', '，', '每', '天', '开', '六', '十', '公里', '左右', '。'],
  'There are six of us, and we drive about sixty kilometres a day.',
  'Keluarga kami enam orang, sehari menyetir sekitar enam puluh kilometer.',
);
const ASK_BUDGET = say(
  ['好', '的', '。', '那', '您', '的', '预算', '大概', '是', '多少', '？'],
  'I see. And roughly what is your budget?',
  'Baik. Lalu anggaran Bapak kira-kira berapa?',
);
const BROCHURE = say(
  ['有', '，', '这', '是', '我们', '的', '车型', '资料', '。', '有', '问题', '就', '给', '我', '发', '微信', '。'],
  "Yes, here's our model brochure. If you have any questions, just send me a WeChat message.",
  'Ada, ini brosur model kami. Kalau ada pertanyaan, kirim WeChat saja ke saya.',
);

/**
 * WORK_D_WELCOME is unit 1 of the work line's role pack D. Budi has moved to the company's new
 * electric-car showroom in Jakarta as a salesman; the learner plays him. A Chinese couple walks in:
 * he lets them look in peace, then asks about family size, daily distance and budget, offers water
 * and hands over a brochure. Scene words: 车型, 预算. All text is original.
 */
export const WORK_D_WELCOME: Unit = {
  id: 'work-d-welcome',
  level: 4,
  title: { en: 'Welcome a customer', id: 'Menyambut pelanggan' },
  scene: {
    en: 'Budi now sells cars in the Jakarta showroom: a Chinese couple walks in and he finds out what they need',
    id: 'Budi kini menjual mobil di ruang pamer Jakarta: sepasang suami istri Tionghoa masuk dan ia mencari tahu kebutuhan mereka',
  },
  goal: {
    en: 'I can welcome customers without hovering, ask about family size, daily distance and budget, and hand over a brochure.',
    id: 'Saya bisa menyambut pelanggan tanpa membuntuti, menanyakan jumlah keluarga, jarak harian dan anggaran, lalu memberikan brosur.',
  },
  emblem: '迎',
  lessons: [
    {
      id: 'work-d-welcome-l1',
      title: { en: 'Showroom words', id: 'Kata-kata ruang pamer' },
      teaches: ['高先生', '车型', '预算'],
      exercises: [
        {
          kind: K.NewWord,
          word: '车型',
          example: say(['我们', '展厅', '有', '两', '个', '车型', '。'], 'Our showroom has two models.', 'Ruang pamer kami punya dua model.'),
        },
        {
          kind: K.NewWord,
          word: '预算',
          example: say(['您', '的', '预算', '大概', '是', '多少', '？'], 'Roughly what is your budget?', 'Anggaran Bapak kira-kira berapa?'),
        },
        {
          kind: K.NewWord,
          word: '高先生',
          example: say(['高先生', '和', '他', '爱人', '来', '展厅', '看', '车', '。'], 'Mr Gao and his wife come to the showroom to look at cars.', 'Pak Gao dan istrinya datang ke ruang pamer melihat mobil.'),
        },
        { kind: K.ChooseMeaning, word: '预算', options: ['预算', '价格', '打算'] },
        { kind: K.Listen, word: '车型', options: ['车型', '展厅', '预算'] },
        { kind: K.Match, words: ['车型', '预算', '展厅', '顾客', '座位'] },
        {
          kind: K.Build,
          sentence: say(['您', '的', '预算', '大概', '是', '多少', '？'], 'Roughly what is your budget?', 'Anggaran Bapak kira-kira berapa?'),
          distractors: ['车型', '几'],
        },
      ],
    },
    {
      id: 'work-d-welcome-l2',
      title: { en: 'The customer card', id: 'Kartu pelanggan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: NOTES,
          question: say(['高先生', '家', '里', '有', '几', '口', '人', '？'], "How many people are in Mr Gao's family?", 'Keluarga Pak Gao berapa orang?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: NOTES,
          question: say(['他', '想', '花', '多少', '钱', '买', '车', '？'], 'How much does he want to spend on a car?', 'Dia mau menghabiskan berapa untuk mobil?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['布迪', '，', '明天', '上午', '有', '两', '位', '中国', '顾客', '来', '看', '车', '，', '他们', '家', '人', '多', '，', '想', '看', '七', '个', '座位', '的', '。'],
            "Budi, two Chinese customers are coming to look at cars tomorrow morning. It's a big family, so they want to see the seven-seater.",
            'Budi, besok pagi ada dua pelanggan Tionghoa datang melihat mobil. Keluarga mereka besar, jadi mau lihat yang tujuh kursi.',
          ),
          question: { en: 'What kind of car do the customers want to see?', id: 'Pelanggan ingin melihat mobil seperti apa?' },
          options: [
            { en: 'A seven-seater', id: 'Mobil tujuh kursi' },
            { en: 'The cheapest model', id: 'Model paling murah' },
            { en: 'A two-seater', id: 'Mobil dua kursi' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: NOTES,
          question: say(['以后', '怎么', '联系', '高先生', '？'], 'How will you contact Mr Gao later?', 'Nanti bagaimana menghubungi Pak Gao?'),
          answer: 3,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'They have done their homework', id: 'Mereka sudah riset dulu' },
            body: {
              en: 'Many Chinese buyers walk in having already compared models, prices and reviews online, often on Chinese apps. Being followed round the floor feels like pressure: greet them, say where you will be, and let them look. Offer a seat and a glass of water in the Jakarta heat. When they come to you, ask about their needs (people, daily distance, budget) before you praise any car.',
              id: 'Banyak pembeli Tionghoa datang setelah membandingkan model, harga dan ulasan secara daring, sering lewat aplikasi Tiongkok. Dibuntuti di ruang pamer terasa seperti ditekan: sapa mereka, katakan di mana Anda berada, dan biarkan mereka melihat. Tawarkan kursi dan segelas air di panasnya Jakarta. Saat mereka mendatangi Anda, tanyakan kebutuhannya (jumlah orang, jarak harian, anggaran) sebelum memuji mobil apa pun.',
            },
            example: say(['您', '随便', '看', '，', '有', '问题', '叫', '我', '。'], 'Have a look around, and call me if you have questions.', 'Silakan lihat-lihat, panggil saya kalau ada pertanyaan.'),
          },
        },
      ],
    },
    {
      id: 'work-d-welcome-l3',
      title: { en: 'Ask what they need', id: 'Tanyakan kebutuhannya' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: JUST_LOOKING,
          options: [
            { reply: LOOK_AROUND },
            {
              reply: say(['这', '辆', '车', '最', '好', '，', '您', '买', '这', '辆', '吧', '！'], 'This car is the best, buy this one!', 'Mobil ini paling bagus, beli yang ini saja!'),
              reaction: say(['我们', '刚', '进来', '，', '你', '别', '着急', '。'], "We've only just walked in. Don't rush us.", 'Kami baru masuk, jangan buru-buru.'),
            },
            {
              reply: say(['我', '跟', '着', '您', '，', '每', '辆', '车', '都', '给', '您', '介绍', '。'], "I'll stay with you and explain every car.", 'Saya temani Bapak dan jelaskan setiap mobil.'),
              reaction: say(['不', '用', '了', '，', '我们', '想', '自己', '先', '看', '一下', '。'], "No need, we'd like to look on our own first.", 'Tidak usah, kami mau lihat sendiri dulu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: SEVEN_SEATS,
          options: [
            { reply: ASK_NEEDS },
            {
              reply: say(['有', '，', '很', '便宜', '！'], "Yes, and it's cheap!", 'Ada, murah sekali!'),
              reaction: say(['我', '还', '没有', '问', '价格', '呢', '。'], "I haven't asked about the price yet.", 'Saya belum tanya harga.'),
            },
            {
              reply: say(['七', '个', '座位', '的', '车', '太', '大', '了', '，', '不', '好', '开', '。'], "Seven-seaters are too big, they're hard to drive.", 'Mobil tujuh kursi terlalu besar, susah dikendarai.'),
              reaction: say(['可是', '我们', '家', '人', '多', '啊', '。'], 'But there are a lot of us.', 'Tapi keluarga kami banyak orangnya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: SIX_OF_US,
          options: [
            { reply: ASK_BUDGET },
            {
              reply: say(['您', '有', '多少', '钱', '？'], 'How much money do you have?', 'Bapak punya uang berapa?'),
              reaction: say(['你', '这么', '问', '，', '有点儿', '不', '客气', '。'], "That's a bit rude, asking like that.", 'Kalau tanya begitu, agak kurang sopan.'),
            },
            {
              reply: say(['那', '您', '买', '两', '辆', '车', '吧', '。'], 'Then buy two cars.', 'Kalau begitu beli dua mobil saja.'),
              reaction: say(['两', '辆', '？', '你', '在', '开玩笑', '吧', '。'], "Two? You're joking.", 'Dua? Kamu bercanda, kan.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Customer,
          prompt: say(['今天', '外面', '真', '热', '啊', '。'], "It's really hot outside today.", 'Hari ini di luar panas sekali.'),
          options: [
            say(['是', '啊', '，', '您', '先', '坐', '一下', '，', '我', '给', '您', '拿', '两', '杯', '水', '。'], "It is. Please have a seat, I'll bring you two glasses of water.", 'Iya, silakan duduk dulu, saya ambilkan dua gelas air.'),
            say(['雅加达', '每', '天', '都', '这么', '热', '。'], "Jakarta's this hot every day.", 'Jakarta setiap hari memang sepanas ini.'),
            say(['您', '的', '预算', '是', '多少', '？'], 'What is your budget?', 'Anggaran Bapak berapa?'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: ASK_NEEDS },
      ],
    },
    {
      id: 'work-d-welcome-l4',
      title: { en: 'Challenge: the brochure', id: 'Tantangan: brosur' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: say(['今天', '我们', '先', '不', '买', '。', '你们', '有', '车型', '资料', '吗', '？'], "We won't buy today. Do you have a brochure of the models?", 'Hari ini kami belum beli. Ada brosur modelnya?'),
          options: [
            { reply: BROCHURE },
            {
              reply: say(['资料', '在', '网上', '，', '您', '今天', '就', '买', '吧', '。'], "The brochure is online. Why not buy today?", 'Brosurnya ada di internet, beli hari ini saja.'),
              reaction: say(['今天', '不', '买', '，', '我们', '要', '回', '家', '商量', '一下', '。'], "Not today. We need to talk it over at home.", 'Hari ini tidak, kami mau berunding di rumah.'),
            },
            {
              reply: say(['您', '不', '买', '就', '别', '拿', '资料', '了', '。'], "If you're not buying, don't take a brochure.", 'Kalau tidak beli, jangan ambil brosur.'),
              reaction: say(['你', '这', '是', '什么', '态度', '？'], 'What kind of attitude is that?', 'Sikap apa ini?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: say(['这', '个', '价格', '有点儿', '高', '，', '有', '便宜', '一点儿', '的', '车型', '吗', '？'], 'This price is a bit high. Is there a cheaper model?', 'Harga ini agak tinggi. Ada model yang lebih murah?'),
          options: [
            { reply: say(['有', '，', '五', '个', '座位', '的', '便宜', '一些', '，', '不过', '您', '家', '六', '口', '人', '，', '可能', '坐', '不', '下', '。'], 'Yes, the five-seater is cheaper, but with six of you it may not fit everyone.', 'Ada, yang lima kursi lebih murah, tapi keluarga Bapak enam orang, mungkin tidak muat.') },
            {
              reply: say(['便宜', '的', '车', '不', '好', '，', '您', '别', '看', '了', '。'], "Cheap cars are no good. Don't bother looking.", 'Mobil murah tidak bagus, tidak usah dilihat.'),
              reaction: say(['好', '不', '好', '，', '我们', '自己', '会', '比较', '。'], "We'll compare for ourselves whether it's good.", 'Bagus atau tidak, kami bisa membandingkan sendiri.'),
            },
            {
              reply: say(['您', '再', '多', '花', '一点儿', '钱', '吧', '。'], 'Just spend a little more.', 'Tambah sedikit lagi saja uangnya.'),
              reaction: say(['钱', '是', '我', '的', '，', '你', '说', '得', '太', '容易', '了', '。'], "It's my money. You make it sound too easy.", 'Uangnya uang saya, kamu bicara terlalu gampang.'),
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
              sentence: say(['布迪', '，', '上午', '的', '顾客', '想', '看', '什么', '车', '？'], 'Budi, what car did this morning’s customers want to see?', 'Budi, pelanggan tadi pagi mau lihat mobil apa?'),
            },
          ],
          reply: say(['七', '个', '座位', '的', '车', '。'], 'A seven-seater.', 'Mobil tujuh kursi.'),
          distractors: ['五', '预算'],
        },
        {
          kind: K.Spot,
          material: NOTES,
          question: say(['高先生', '每', '天', '开', '多少', '公里', '？'], 'How far does Mr Gao drive each day?', 'Pak Gao setiap hari menyetir berapa kilometer?'),
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['有', '问题', '就', '给', '我', '发', '微信', '。'], 'If you have questions, just message me on WeChat.', 'Kalau ada pertanyaan, kirim WeChat saja ke saya.'),
          distractors: ['预算', '电话'],
        },
        { kind: K.Speak, sentence: LOOK_AROUND },
      ],
    },
  ],
};
