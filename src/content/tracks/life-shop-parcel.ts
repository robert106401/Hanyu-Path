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

/** ORDER is the made-up summary screen a courier app shows once the parcel has been weighed. */
const ORDER: Material = {
  kind: MaterialKind.Screen,
  title: say(['国际', '快递'], 'International parcel', 'Paket internasional'),
  rows: [
    { words: say(['从', '北京', '寄', '到', '雅加达'], 'From Beijing to Jakarta', 'Dari Beijing ke Jakarta') },
    { words: say(['里面', '是', '衣服', '和', '杯子'], 'Contents: clothes and cups', 'Isi: pakaian dan cangkir') },
    { words: say(['重'], 'Weight', 'Berat'), side: '3.0 kg' },
    { words: say(['快递费'], 'Courier fee', 'Ongkos kirim'), side: '¥280' },
    { words: say(['大概', '七', '天', '到'], 'Arrives in about seven days', 'Tiba sekitar tujuh hari'), side: '12-21' },
    { words: say(['快递', '号码'], 'Tracking number', 'Nomor resi'), side: 'ML 8805 2314' },
  ],
};

/** TRACKING is the made-up delivery-status page of the same parcel, newest step at the bottom. */
const TRACKING: Material = {
  kind: MaterialKind.Screen,
  title: say(['物流'], 'Delivery status', 'Status pengiriman'),
  rows: [
    { words: say(['快递站', '已经', '收', '到', '你', '的', '快递'], 'The courier point has your parcel', 'Agen sudah menerima paketmu'), side: '12-14' },
    { words: say(['快递', '已经', '到', '北京', '机场'], 'At Beijing airport', 'Sudah di bandara Beijing'), side: '12-15' },
    { words: say(['快递', '已经', '到', '雅加达'], 'Arrived in Jakarta', 'Sudah tiba di Jakarta'), side: '12-19' },
    { words: say(['正在', '送', '快递', '，', '请', '注意', '电话'], 'Out for delivery; keep your phone on', 'Sedang diantar; perhatikan telepon'), side: '12-20' },
  ],
};

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const SEND = say(['你好', '，', '寄', '快递', '吗', '？'], 'Hello, sending a parcel?', 'Halo, mau kirim paket?');
const TO_JAKARTA = say(
  ['对', '，', '我', '想', '寄', '到', '印度尼西亚', '雅加达', '。'],
  "Yes, I'd like to send it to Jakarta, Indonesia.",
  'Iya, saya mau kirim ke Jakarta, Indonesia.',
);
const WHAT_INSIDE = say(['里面', '是', '什么', '东西', '？', '我', '要', '检查', '一下', '。'], "What's inside? I need to check it.", 'Isinya apa? Saya perlu memeriksanya.');
const FRAGILE = say(
  ['几', '件', '衣服', '和', '两', '个', '杯子', '。', '杯子', '易碎', '，', '请', '小心', '一点儿', '。'],
  'A few clothes and two cups. The cups are fragile; please be careful.',
  'Beberapa pakaian dan dua cangkir. Cangkirnya mudah pecah, tolong hati-hati.',
);
const PASSPORT = say(
  ['好', '，', '我', '给', '你', '包', '好', '。', '寄', '国际', '快递', '要', '看', '一下', '护照', '。'],
  "OK, I'll wrap it up for you. For an international parcel I need to see your passport.",
  'Baik, saya bungkuskan. Untuk paket internasional saya perlu lihat paspor.',
);
const HERE = say(['好', '的', '，', '给', '你', '。'], "Sure, here you are.", 'Baik, ini.');
const PRICE = say(
  ['三', '公斤', '，', '快递费', '两', '百', '八', '十', '块', '，', '大概', '七', '天', '到', '。'],
  'Three kilos: the fee is 280 yuan, and it takes about seven days.',
  'Tiga kilo, ongkosnya 280 yuan, sampai sekitar tujuh hari.',
);
const SCAN = say(['好', '，', '我', '扫码', '吧', '。'], "OK, I'll pay by scanning.", 'Oke, saya bayar dengan pindai.');
const NUMBER = say(
  ['这', '是', '快递', '号码', '，', '你', '可以', '在', '手机', '上', '查', '物流', '。'],
  "Here's the tracking number; you can check the delivery status on your phone.",
  'Ini nomor resinya, kamu bisa cek status pengiriman di ponsel.',
);

/**
 * LIFE_SHOP_PARCEL is the shopping district's last scene: sending a parcel home from a courier
 * point, saying what is inside, showing a passport, paying and following the delivery status.
 * HSK 4 by 快递, 寄, 重, 国际 and 检查; two scene words (易碎, 物流). 包裹, 运费 and 单号 are left
 * out because the syllabus places them (or their parts) at HSK 5; 快递费 and 快递站 are ordinary
 * compounds of HSK 4 words.
 */
export const LIFE_SHOP_PARCEL: Unit = {
  id: 'life-shop-parcel',
  level: 4,
  title: { en: 'Send a parcel', id: 'Mengirim paket' },
  scene: {
    en: 'At a courier point: send a parcel home, say what is inside, pay and track it',
    id: 'Di agen ekspedisi: mengirim paket ke rumah, menyebut isinya, membayar, dan melacaknya',
  },
  goal: {
    en: 'I can send a parcel abroad, explain what is inside and follow its delivery status.',
    id: 'Saya bisa mengirim paket ke luar negeri, menjelaskan isinya, dan memantau status pengirimannya.',
  },
  emblem: '寄',
  lessons: [
    {
      id: 'life-shop-parcel-l1',
      title: { en: 'Fragile, handle with care', id: 'Mudah pecah, hati-hati' },
      teaches: ['易碎', '物流'],
      exercises: [
        {
          kind: K.NewWord,
          word: '易碎',
          example: say(['里面', '有', '杯子', '，', '易碎', '，', '请', '小心', '一点儿', '。'], 'There are cups inside, fragile. Please be careful.', 'Di dalamnya ada cangkir, mudah pecah. Tolong hati-hati.'),
        },
        {
          kind: K.NewWord,
          word: '物流',
          example: say(['你', '可以', '在', '手机', '上', '查', '物流', '。'], 'You can check the delivery status on your phone.', 'Kamu bisa cek status pengiriman di ponsel.'),
        },
        { kind: K.ChooseMeaning, word: '物流', options: ['物流', '易碎', '快递费'] },
        { kind: K.Listen, word: '易碎', options: ['易碎', '物流', '地址'] },
        { kind: K.Match, words: ['快递', '地址', '易碎', '物流', '护照'] },
        { kind: K.ChooseHanzi, word: '物流', options: ['物流', '易碎', '余额'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Sending a parcel in China', id: 'Mengirim paket di Tiongkok' },
            body: {
              en: 'Courier points (快递站) are in every neighbourhood and on most campuses. By law you must show ID to send anything, so foreigners bring their passport, and staff will open and check the contents before sealing the box. Food, liquids and batteries often cannot go abroad. You get a tracking number and can follow every step on your phone. Incoming parcels usually wait at the courier point or in a locker, and you collect them with a pickup code.',
              id: 'Agen ekspedisi (快递站) ada di setiap lingkungan dan di kebanyakan kampus. Menurut aturan kamu harus menunjukkan identitas untuk mengirim apa pun, jadi orang asing membawa paspor, dan petugas akan membuka serta memeriksa isinya sebelum menutup kotak. Makanan, cairan, dan baterai sering tidak bisa dikirim ke luar negeri. Kamu mendapat nomor resi dan bisa memantau setiap tahap di ponsel. Paket yang datang biasanya menunggu di agen atau loker, dan kamu mengambilnya dengan kode pengambilan.',
            },
            example: say(['寄', '国际', '快递', '要', '看', '一下', '护照', '。'], 'For an international parcel I need to see your passport.', 'Untuk paket internasional perlu lihat paspor.'),
          },
        },
      ],
    },
    {
      id: 'life-shop-parcel-l2',
      title: { en: 'Read the courier app', id: 'Membaca aplikasi ekspedisi' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: ORDER,
          question: say(['这', '个', '快递', '有', '多', '重', '？'], 'How heavy is this parcel?', 'Paket ini berapa berat?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: ORDER,
          question: say(['寄', '这', '个', '快递', '要', '多少', '钱', '？'], 'How much does it cost to send?', 'Berapa ongkos kirimnya?'),
          answer: 3,
        },
        {
          kind: K.Build,
          sentence: say(['我', '想', '查', '一下', '我', '的', '快递', '到', '哪儿', '了', '。'], "I'd like to check where my parcel is.", 'Saya mau cek paket saya sudah sampai mana.'),
          distractors: ['寄', '易碎'],
        },
        {
          kind: K.Spot,
          material: ORDER,
          question: say(['在', '手机', '上', '查', '物流', '，', '要', '用', '什么', '？'], 'What do I need to check the delivery status on my phone?', 'Untuk cek status pengiriman di ponsel, perlu apa?'),
          answer: 5,
        },
        {
          kind: K.Spot,
          material: TRACKING,
          question: say(['快递', '什么', '时候', '到', '了', '雅加达', '？'], 'When did the parcel reach Jakarta?', 'Kapan paketnya tiba di Jakarta?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: TRACKING,
          question: say(['现在', '我', '应该', '注意', '什么', '？'], 'What should I watch out for now?', 'Sekarang saya harus memperhatikan apa?'),
          answer: 3,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['你', '要', '寄', '到', '哪儿', '？'], 'Where are you sending it?', 'Mau dikirim ke mana?'),
          options: [
            say(['寄', '到', '印度尼西亚', '雅加达', '。'], 'To Jakarta, Indonesia.', 'Ke Jakarta, Indonesia.'),
            say(['里面', '是', '衣服', '。'], 'Clothes are inside.', 'Isinya pakaian.'),
            say(['大概', '三', '公斤', '。'], 'About three kilos.', 'Sekitar tiga kilo.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-shop-parcel-l3',
      title: { en: 'At the courier point', id: 'Di agen ekspedisi' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: SEND,
          options: [
            { reply: say(['我', '来', '取', '快递', '。'], "I'm here to pick up a parcel.", 'Saya mau ambil paket.'), reaction: say(['取', '快递', '在', '那', '边', '。', '你', '不', '是', '寄', '吗', '？'], 'Pickups are over there. Aren\'t you sending?', 'Ambil paket di sebelah sana. Kamu bukan mau kirim?') },
            { reply: TO_JAKARTA },
            { reply: say(['我', '没有', '护照', '。'], "I don't have a passport.", 'Saya tidak punya paspor.'), reaction: say(['寄', '快递', '要', '护照', '，', '你', '先', '回去', '拿', '吧', '。'], 'You need your passport to send it; go back and get it first.', 'Kirim paket perlu paspor, ambil dulu sana.') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(SEND), me(TO_JAKARTA)],
          prompt: WHAT_INSIDE,
          options: [
            { reply: say(['不', '用', '检查', '，', '没有', '问题', '。'], "No need to check, it's fine.", 'Tidak perlu diperiksa, tidak ada masalah.'), reaction: say(['对不起', '，', '寄', '快递', '都', '要', '检查', '。'], 'Sorry, every parcel has to be checked.', 'Maaf, semua paket harus diperiksa.') },
            { reply: say(['三', '公斤', '。'], 'Three kilos.', 'Tiga kilo.'), reaction: say(['我', '是', '问', '里面', '有', '什么', '。'], "I'm asking what's inside.", 'Saya tanya isinya apa.') },
            { reply: FRAGILE },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(WHAT_INSIDE), me(FRAGILE)],
          prompt: PASSPORT,
          options: [
            { reply: HERE },
            { reply: say(['我', '的', '地址', '是', '雅加达', '。'], 'My address is Jakarta.', 'Alamat saya Jakarta.'), reaction: say(['地址', '一会儿', '写', '，', '先', '给', '我', '看', '一下', '护照', '。'], "We'll do the address later; passport first.", 'Alamat nanti, paspor dulu.') },
            { reply: say(['杯子', '不', '易碎', '。'], "The cups aren't fragile.", 'Cangkirnya tidak mudah pecah.'), reaction: say(['你', '刚才', '说', '杯子', '易碎', '啊', '。'], 'You just said the cups were fragile.', 'Tadi kamu bilang cangkirnya mudah pecah.') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(PASSPORT), me(HERE)],
          prompt: PRICE,
          options: [
            { reply: say(['七', '天', '太', '重', '了', '。'], 'Seven days is too heavy.', 'Tujuh hari terlalu berat.'), reaction: say(['什么', '？', '你', '要', '寄', '吗', '？'], 'Sorry? Do you want to send it?', 'Apa? Jadi kirim?') },
            { reply: SCAN },
            { reply: say(['我', '要', '三', '个', '杯子', '。'], "I'd like three cups.", 'Saya mau tiga cangkir.'), reaction: say(['我们', '这儿', '不', '卖', '杯子', '。'], "We don't sell cups here.", 'Kami tidak jual cangkir.') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(PRICE), me(SCAN)],
          prompt: NUMBER,
          options: [
            { reply: say(['好', '的', '，', '谢谢', '！'], 'Great, thanks!', 'Baik, terima kasih!') },
            { reply: say(['我', '的', '手机', '没有', '信号', '。'], 'My phone has no signal.', 'Ponsel saya tidak ada sinyal.'), reaction: say(['没关系', '，', '号码', '在', '这', '张', '纸', '上', '。'], "That's fine, the number is on this slip.", 'Tidak apa-apa, nomornya ada di kertas ini.') },
            { reply: say(['我', '想', '再', '寄', '一', '次', '。'], "I'd like to send it again.", 'Saya mau kirim lagi.'), reaction: say(['你', '已经', '寄', '好', '了', '，', '不', '用', '再', '寄', '。'], "It's already sent; no need to send it again.", 'Sudah terkirim, tidak perlu kirim lagi.') },
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: FRAGILE,
        },
      ],
    },
    {
      id: 'life-shop-parcel-l4',
      title: { en: 'Challenge: where is my parcel?', id: 'Tantangan: paketku di mana?' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['你好', '，', '吃', '的', '东西', '不', '能', '寄', '到', '印度尼西亚', '，', '请', '你', '来', '快递站', '拿', '回去', '。'],
            "Hello, food can't be sent to Indonesia. Please come to the courier point and take it back.",
            'Halo, makanan tidak bisa dikirim ke Indonesia. Silakan datang ke agen dan ambil kembali.',
          ),
          question: { en: 'What is the problem?', id: 'Apa masalahnya?' },
          options: [
            { en: 'Food cannot be sent; collect it from the courier point.', id: 'Makanan tidak bisa dikirim; ambil di agen.' },
            { en: 'The parcel is too heavy.', id: 'Paketnya terlalu berat.' },
            { en: 'The address is missing.', id: 'Alamatnya tidak ada.' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['你', '的', '快递', '到', '了', '，', '在', '楼', '下', '的', '快递站', '，', '晚上', '八', '点', '以前', '去', '取', '吧', '。'],
            'Your parcel has arrived. It\'s at the courier point downstairs; pick it up before 8 pm.',
            'Paketmu sudah datang, di agen bawah. Ambil sebelum jam delapan malam.',
          ),
          question: { en: 'What should you do?', id: 'Apa yang harus kamu lakukan?' },
          options: [
            { en: 'Collect the parcel downstairs before 8 pm.', id: 'Ambil paket di bawah sebelum jam 8 malam.' },
            { en: 'Wait at home; it is delivered at 8 pm.', id: 'Tunggu di rumah; diantar jam 8 malam.' },
            { en: 'Send the parcel again tomorrow.', id: 'Kirim ulang paketnya besok.' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: TRACKING,
          question: say(['快递站', '是', '哪', '天', '收', '到', '快递', '的', '？'], 'On which day did the courier point take the parcel?', 'Hari apa agen menerima paketnya?'),
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你', '的', '地址', '写', '得', '不', '清楚', '，', '能', '再', '说', '一下', '吗', '？'], "Your address isn't written clearly. Could you say it again?", 'Alamatmu tidak jelas tulisannya. Bisa diulang?'),
          options: [
            { reply: say(['雅加达', '，', '电话', '号码', '也', '在', '上面', '。'], 'Jakarta, and the phone number is on it too.', 'Jakarta, nomor teleponnya juga ada di situ.') },
            { reply: say(['里面', '有', '易碎', '的', '东西', '。'], "There's something fragile inside.", 'Di dalamnya ada barang mudah pecah.'), reaction: say(['我', '知道', '，', '我', '是', '问', '地址', '。'], "I know; I'm asking about the address.", 'Saya tahu, saya tanya alamatnya.') },
            { reply: say(['快递费', '太', '贵', '了', '。'], 'The fee is too expensive.', 'Ongkosnya terlalu mahal.'), reaction: say(['先', '说', '一下', '地址', '吧', '。'], 'Tell me the address first.', 'Sebutkan alamatnya dulu.') },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['这', '个', '快递', '易碎', '，', '请', '小心', '一点儿', '。'], 'This parcel is fragile; please be careful.', 'Paket ini mudah pecah, tolong hati-hati.'),
          distractors: ['物流', '重'],
        },
        {
          kind: K.Speak,
          sentence: say(['我', '想', '寄', '一', '个', '快递', '到', '印度尼西亚', '。'], "I'd like to send a parcel to Indonesia.", 'Saya mau kirim paket ke Indonesia.'),
        },
      ],
    },
  ],
};
