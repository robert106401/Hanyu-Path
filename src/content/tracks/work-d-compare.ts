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

/** PRICES is the price board by the two cars on the showroom floor (jt = juta, million rupiah). */
const PRICES: Material = {
  kind: MaterialKind.Notice,
  title: say(['车型', '和', '价格'], 'Models and prices', 'Model dan harga'),
  rows: [
    { words: say(['五', '座', '，', '四', '百', '公里'], 'Five seats, 400 km', 'Lima kursi, 400 km'), side: 'Rp 290 jt' },
    { words: say(['七', '座', '，', '五', '百', '公里'], 'Seven seats, 500 km', 'Tujuh kursi, 500 km'), side: 'Rp 370 jt' },
    { words: say(['七', '座', '打折'], 'Seven-seater discount', 'Diskon tujuh kursi'), side: '− Rp 20 jt' },
    { words: say(['快充', '三', '十', '分钟'], 'Fast charge, 30 minutes', 'Pengisian cepat, 30 menit'), side: '80%' },
  ],
};

const WHATS_DIFFERENT = say(
  ['五', '座', '的', '和', '七', '座', '的', '，', '有', '什么', '不', '一样', '？'],
  "What's the difference between the five-seater and the seven-seater?",
  'Apa bedanya yang lima kursi dan yang tujuh kursi?',
);
const DIFFERENCE = say(
  ['七', '座', '的', '大', '一些', '，', '续航', '五', '百', '公里', '，', '后备箱', '也', '大', '。'],
  'The seven-seater is bigger, with a 500 km range and a bigger boot too.',
  'Yang tujuh kursi lebih besar, jarak tempuhnya 500 km, bagasinya juga besar.',
);
const HOW_MUCH_CHEAPER = say(
  ['五', '个', '座位', '的', '便宜', '多少', '？'],
  'How much cheaper is the five-seater?',
  'Yang lima kursi lebih murah berapa?',
);
const HONEST = say(
  ['便宜', '八', '千', '万', '印尼盾', '。', '不过', '您', '家', '六', '口', '人', '，', '五', '座', '的', '坐', '不', '下', '。'],
  "It's eighty million rupiah cheaper. But with six of you, the five-seater won't fit everyone.",
  'Lebih murah delapan puluh juta rupiah. Tapi keluarga Bapak enam orang, yang lima kursi tidak muat.',
);
const DISCOUNT_ASK = say(['能', '打折', '吗', '？'], 'Can you give a discount?', 'Bisa diskon?');
const DISCOUNT = say(
  ['这', '个', '月', '七', '个', '座位', '的', '打折', '，', '便宜', '两', '千', '万', '。', '还', '可以', '分', '三', '年', '付', '。'],
  'This month the seven-seater is on discount, twenty million off. You can also pay over three years.',
  'Bulan ini yang tujuh kursi diskon, lebih murah dua puluh juta. Bisa juga dicicil tiga tahun.',
);
const FAST_CHARGE_ASK = say(
  ['快充', '要', '多', '长', '时间', '？'],
  'How long does fast charging take?',
  'Pengisian cepat butuh berapa lama?',
);
const FAST_CHARGE = say(
  ['大概', '三', '十', '分钟', '能', '到', '百', '分', '之', '八', '十', '，', '在', '家', '里', '用', '充电桩', '要', '一', '个', '晚上', '。'],
  'About thirty minutes to reach eighty percent; on a home charging station it takes a night.',
  'Sekitar tiga puluh menit sampai delapan puluh persen; dengan stasiun pengisian di rumah butuh semalam.',
);

/**
 * WORK_D_COMPARE is unit 2 of the work line's role pack D. Mr Gao and his wife come back to
 * compare the five-seater and the seven-seater: range, seats, boot, colour and price in rupiah.
 * Budi gives straight numbers, names the cheaper car's catch, explains the discount and paying
 * over three years, and does not oversell. Scene words: 后备箱, 快充. All text is original.
 */
export const WORK_D_COMPARE: Unit = {
  id: 'work-d-compare',
  level: 4,
  title: { en: 'Compare models and prices', id: 'Membandingkan model dan harga' },
  scene: {
    en: 'The Gaos come back to compare two models: Budi gives honest numbers, the discount and a way to pay monthly',
    id: 'Keluarga Gao datang lagi membandingkan dua model: Budi memberi angka yang jujur, diskon dan cara bayar bulanan',
  },
  goal: {
    en: 'I can compare two models by range, seats and price, say honestly what the cheaper one lacks, and explain discounts and paying in instalments.',
    id: 'Saya bisa membandingkan dua model dari jarak tempuh, kursi dan harga, jujur menyebut kekurangan yang lebih murah, dan menjelaskan diskon serta cicilan.',
  },
  emblem: '比',
  lessons: [
    {
      id: 'work-d-compare-l1',
      title: { en: 'Boot and fast charging', id: 'Bagasi dan pengisian cepat' },
      teaches: ['后备箱', '快充'],
      exercises: [
        {
          kind: K.NewWord,
          word: '后备箱',
          example: say(['这', '辆', '车', '的', '后备箱', '很', '大', '，', '能', '放', '很', '多', '行李', '。'], 'This car has a big boot; it holds a lot of luggage.', 'Bagasi mobil ini besar, muat banyak barang.'),
        },
        {
          kind: K.NewWord,
          word: '快充',
          example: say(['用', '快充', '，', '半', '个', '小时', '就', '够', '了', '。'], 'With fast charging, half an hour is enough.', 'Dengan pengisian cepat, setengah jam sudah cukup.'),
        },
        { kind: K.ChooseMeaning, word: '后备箱', options: ['后备箱', '冰箱', '座位'] },
        { kind: K.Listen, word: '快充', options: ['快充', '续航', '车型'] },
        { kind: K.Match, words: ['后备箱', '快充', '印尼盾', '打折', '续航'] },
        {
          kind: K.Build,
          sentence: say(['这', '个', '月', '七', '个', '座位', '的', '打折', '。'], 'This month the seven-seater is on discount.', 'Bulan ini yang tujuh kursi diskon.'),
          distractors: ['五', '快充'],
        },
      ],
    },
    {
      id: 'work-d-compare-l2',
      title: { en: 'Read the showroom price board', id: 'Papan harga' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PRICES,
          question: say(['哪', '个', '车型', '的', '续航', '更', '长', '？'], 'Which model has the longer range?', 'Model mana yang jarak tempuhnya lebih jauh?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: PRICES,
          question: say(['这', '个', '月', '哪', '个', '车型', '便宜', '了', '？'], 'Which model is cheaper this month?', 'Model mana yang lebih murah bulan ini?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Colleague,
          audio: say(
            ['布迪', '，', '七', '个', '座位', '的', '车', '这', '个', '月', '打折', '，', '便宜', '两', '千', '万', '印尼盾', '，', '到', '三', '十', '号', '。'],
            'Budi, the seven-seater is on discount this month, twenty million rupiah off, until the 30th.',
            'Budi, mobil tujuh kursi diskon bulan ini, lebih murah dua puluh juta rupiah, sampai tanggal 30.',
          ),
          question: { en: 'How much is the discount on the seven-seater?', id: 'Diskon mobil tujuh kursi berapa?' },
          options: [
            { en: 'Twenty million rupiah', id: 'Dua puluh juta rupiah' },
            { en: 'Two million rupiah', id: 'Dua juta rupiah' },
            { en: 'Thirty million rupiah', id: 'Tiga puluh juta rupiah' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: PRICES,
          question: say(['用', '快充', '要', '多', '长', '时间', '？'], 'How long does fast charging take?', 'Pengisian cepat butuh berapa lama?'),
          answer: 3,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Straight numbers, honest catches', id: 'Angka lugas, kekurangan jujur' },
            body: {
              en: 'Chinese customers usually ask the price early and directly (多少钱？能便宜吗？); that is normal, not rude. Answer with real numbers and any discount on the table. Name the cheaper car’s catch yourself (五个座位的坐不下) before the customer finds it: it builds trust. If they quote a cheaper shop online, do not attack the other brand; talk about what you can promise, such as local after-sales and the warranty.',
              id: 'Pelanggan Tionghoa biasanya menanyakan harga sejak awal dan secara langsung (多少钱？能便宜吗？); itu wajar, bukan tidak sopan. Jawab dengan angka nyata dan diskon yang ada. Sebutkan sendiri kekurangan mobil yang lebih murah (五个座位的坐不下) sebelum pelanggan menemukannya: itu membangun kepercayaan. Kalau mereka menyebut toko daring yang lebih murah, jangan menjelekkan merek lain; bicarakan apa yang bisa Anda janjikan, seperti layanan purnajual lokal dan garansi.',
            },
            example: say(['五', '个', '座位', '的', '便宜', '，', '不过', '坐', '不', '下', '。'], "The five-seater is cheaper, but it won't fit everyone.", 'Yang lima kursi lebih murah, tapi tidak muat.'),
          },
        },
      ],
    },
    {
      id: 'work-d-compare-l3',
      title: { en: 'Cheaper, but…', id: 'Lebih murah, tapi…' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: WHATS_DIFFERENT,
          options: [
            { reply: DIFFERENCE },
            {
              reply: say(['都', '一样', '，', '买', '哪', '个', '都', '行', '。'], "They're the same, either is fine.", 'Sama saja, beli yang mana pun boleh.'),
              reaction: say(['都', '一样', '？', '那', '价格', '为什么', '不', '一样', '？'], 'The same? Then why are the prices different?', 'Sama? Lalu kenapa harganya beda?'),
            },
            {
              reply: say(['七', '个', '座位', '的', '什么', '都', '好', '。'], 'The seven-seater is better in every way.', 'Yang tujuh kursi bagus dalam segala hal.'),
              reaction: say(['什么', '都', '好', '？', '它', '就', '没有', '缺点', '吗', '？'], 'Better in every way? Does it have no downsides at all?', 'Bagus semua? Memangnya tidak ada kekurangannya?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: HOW_MUCH_CHEAPER,
          options: [
            { reply: HONEST },
            {
              reply: say(['我', '也', '不', '知道', '，', '您', '自己', '看', '吧', '。'], "I don't know either, have a look yourself.", 'Saya juga tidak tahu, lihat sendiri saja.'),
              reaction: say(['你', '是', '卖', '车', '的', '，', '怎么', '不', '知道', '？'], "You sell cars. How can you not know?", 'Kamu penjual mobil, kok tidak tahu?'),
            },
            {
              reply: say(['不', '便宜', '，', '七', '个', '座位', '的', '更', '好', '。'], "It's not cheap. The seven-seater is better.", 'Tidak murah, yang tujuh kursi lebih bagus.'),
              reaction: say(['我', '问', '的', '是', '价格', '。'], 'I asked about the price.', 'Yang saya tanyakan harganya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: DISCOUNT_ASK,
          options: [
            { reply: DISCOUNT },
            {
              reply: say(['您', '今天', '买', '，', '我', '再', '送', '您', '一', '辆', '小', '车', '！'], "Buy today and I'll throw in a small car!", 'Beli hari ini, saya kasih satu mobil kecil lagi!'),
              reaction: say(['这', '不', '可能', '吧', '？', '别', '开玩笑', '了', '。'], "That can't be true. Stop joking.", 'Tidak mungkin, kan? Jangan bercanda.'),
            },
            {
              reply: say(['不', '能', '，', '一', '分', '钱', '也', '不', '能', '少', '。'], 'No, not a cent less.', 'Tidak bisa, satu sen pun tidak bisa kurang.'),
              reaction: say(['那', '我', '去', '别的', '店', '看', '一下', '。'], "Then I'll go and look at another shop.", 'Kalau begitu saya lihat ke toko lain.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Customer,
          prompt: say(['我', '在', '网上', '看', '到', '，', '别的', '店', '更', '便宜', '。'], 'I saw online that another shop is cheaper.', 'Saya lihat di internet, toko lain lebih murah.'),
          options: [
            say(['可能', '是', '。', '不过', '我们', '的', '售后', '就', '在', '雅加达', '，', '质保', '三', '年', '。'], "That may be so. But our after-sales is right here in Jakarta, with a three-year warranty.", 'Mungkin saja. Tapi layanan purnajual kami ada di Jakarta, garansinya tiga tahun.'),
            say(['网上', '说', '的', '都', '是', '假', '的', '。'], "Everything online is fake.", 'Yang di internet semuanya palsu.'),
            say(['那', '您', '去', '别的', '店', '吧', '。'], 'Then go to the other shop.', 'Kalau begitu ke toko lain saja.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: HONEST },
      ],
    },
    {
      id: 'work-d-compare-l4',
      title: { en: 'Challenge: no tall stories', id: 'Tantangan: jangan membual' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: FAST_CHARGE_ASK,
          options: [
            { reply: FAST_CHARGE },
            {
              reply: say(['五', '分钟', '就', '满', '了', '！'], "Five minutes and it's full!", 'Lima menit langsung penuh!'),
              reaction: say(['五', '分钟', '？', '我', '在', '网上', '查', '过_guo', '，', '不', '是', '这样', '。'], "Five minutes? I've looked it up online, that's not right.", 'Lima menit? Saya sudah cek di internet, bukan begitu.'),
            },
            {
              reply: say(['电动车', '不', '用', '快充', '。'], "Electric cars don't need fast charging.", 'Mobil listrik tidak perlu pengisian cepat.'),
              reaction: say(['那', '你们', '的', '价格', '表', '上', '为什么', '写', '了', '？'], 'Then why is it on your price board?', 'Lalu kenapa ditulis di papan harga kalian?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: say(['我', '爱人', '喜欢', '白色', '的', '，', '现在', '有', '吗', '？'], 'My wife likes the white one. Do you have it now?', 'Istri saya suka yang putih. Sekarang ada?'),
          options: [
            { reply: say(['白色', '的', '要', '等', '两', '个', '星期', '，', '黑色', '的', '这', '个', '星期', '就', '有', '。'], 'The white one is a two-week wait; the black one is available this week.', 'Yang putih harus menunggu dua minggu, yang hitam minggu ini sudah ada.') },
            {
              reply: say(['有', '有', '有', '，', '什么', '颜色', '都', '有', '！'], 'Yes, yes, every colour!', 'Ada, ada, semua warna ada!'),
              reaction: say(['真', '的', '吗', '？', '展厅', '里', '只_zhi', '有', '黑色', '的', '啊', '。'], "Really? There's only a black one in the showroom.", 'Masa? Di ruang pamer cuma ada yang hitam.'),
            },
            {
              reply: say(['白色', '不', '好', '看', '，', '买', '黑色', '的', '吧', '。'], "White doesn't look good, buy the black.", 'Putih tidak bagus, beli yang hitam saja.'),
              reaction: say(['是', '我', '爱人', '开', '，', '她', '喜欢', '就', '好', '。'], "My wife's the one driving it; what matters is that she likes it.", 'Istri saya yang menyetir, yang penting dia suka.'),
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
              sentence: say(['大家', '注意', '，', '七', '个', '座位', '的', '车', '打折', '到', '三', '十', '号', '。'], 'Note, everyone: the seven-seater discount runs until the 30th.', 'Perhatian semua: diskon mobil tujuh kursi sampai tanggal 30.'),
            },
          ],
          reply: say(['收到', '，', '我', '告诉', '顾客', '。'], "Got it, I'll tell my customers.", 'Siap, saya kabari pelanggan.'),
          distractors: ['快充', '买'],
        },
        {
          kind: K.Spot,
          material: PRICES,
          question: say(['五', '个', '座位', '的', '车', '多少', '钱', '？'], 'How much is the five-seater?', 'Mobil lima kursi berapa harganya?'),
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['还', '可以', '分', '三', '年', '付', '。'], 'You can also pay over three years.', 'Bisa juga dicicil tiga tahun.'),
          distractors: ['打折', '月'],
        },
        { kind: K.Speak, sentence: DISCOUNT },
      ],
    },
  ],
};
