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

const GROUP = say(['酒店', '的', '微信群'], 'Hotel staff group', 'Grup staf hotel');

/** PRICES is the price board in the hotel's gift shop. */
const PRICES: Material = {
  kind: MaterialKind.Menu,
  title: say(['酒店', '礼物', '店'], 'Hotel gift shop', 'Toko oleh-oleh hotel'),
  rows: [
    { words: say(['巴厘岛', '咖啡', '，', '一', '袋'], 'Bali coffee, one bag', 'Kopi Bali, satu bungkus'), side: 'Rp 150.000' },
    { words: say(['蜡染', '衬衫'], 'Batik shirt', 'Kemeja batik'), side: 'Rp 450.000' },
    { words: say(['银饰', '，', '用', '手', '做', '的'], 'Silver jewellery, handmade', 'Perhiasan perak, buatan tangan'), side: 'Rp 800.000' },
    { words: say(['买', '两', '件', '，', '打折'], 'Buy two, get a discount', 'Beli dua, dapat diskon'), side: '−10%' },
  ],
};

/** PAY is the payment screen on the shop's till. */
const PAY: Material = {
  kind: MaterialKind.Screen,
  title: say(['怎么', '付', '钱'], 'How to pay', 'Cara membayar'),
  rows: [
    { words: say(['扫', '收款码', '，', '可以', '用', '微信'], 'Scan the shop QR code, WeChat accepted', 'Pindai kode QR toko, bisa pakai WeChat'), side: 'QR' },
    { words: say(['刷', '银行卡'], 'Pay by bank card', 'Bayar dengan kartu bank'), side: 'VISA' },
    { words: say(['现金', '，', '只_zhi', '收', '印尼盾'], 'Cash, rupiah only', 'Tunai, hanya rupiah'), side: 'Rp' },
  ],
};

const WHAT_IS = say(
  ['这', '是', '什么', '？', '很', '漂亮', '。'],
  'What is this? It’s lovely.',
  'Ini apa? Cantik sekali.',
);
const BATIK = say(
  ['这', '是', '蜡染', '，', '是', '巴厘岛', '人', '用', '手', '做', '的', '，', '每', '一', '件', '都', '不', '一样', '。'],
  'This is batik. It is made by hand by Balinese people, and every piece is different.',
  'Ini batik, dibuat dengan tangan oleh orang Bali, setiap helainya berbeda.',
);
const IN_YUAN = say(
  ['四', '十', '五', '万', '印尼盾', '是', '多少', '块', '钱', '？'],
  'How much is 450,000 rupiah in yuan?',
  '450.000 rupiah itu berapa yuan?',
);
const ABOUT = say(
  ['差不多', '两', '百', '块', '。'],
  'About two hundred yuan.',
  'Sekitar dua ratus yuan.',
);
const CHEAPER = say(
  ['能', '便宜', '一点儿', '吗', '？'],
  'Can you make it a bit cheaper?',
  'Bisa lebih murah sedikit?',
);
const NO_BARGAIN = say(
  ['对不起', '，', '我们', '这儿', '不', '讲价', '。', '不过', '买', '两', '件', '可以', '打折', '。'],
  "Sorry, we don't bargain here. But if you buy two, there's a discount.",
  'Maaf, di sini tidak bisa tawar. Tapi kalau beli dua, ada diskon.',
);
const WECHAT_Q = say(
  ['可以', '用', '微信', '付', '吗', '？'],
  'Can I pay with WeChat?',
  'Bisa bayar pakai WeChat?',
);
const WECHAT_A = say(
  ['可以', '，', '请', '扫', '这', '个', '收款码', '。'],
  'Yes, please scan this QR code.',
  'Bisa, silakan pindai kode QR ini.',
);

/**
 * WORK_C_SHOP is the third unit of the work line's role pack C. On a shift in the hotel's gift
 * shop, Putu explains batik, silver jewellery and Bali coffee, turns rupiah into a rough yuan
 * figure, says politely that the shop does not bargain but buying two gets a discount, takes
 * WeChat by QR code and packs the coffee for the flight.
 * Scene words: 蜡染, 银饰, 讲价. All text is original.
 */
export const WORK_C_SHOP: Unit = {
  id: 'work-c-shop',
  level: 4,
  title: { en: 'Sell in a gift shop', id: 'Berjualan di toko suvenir' },
  scene: {
    en: "Putu takes a shift in the hotel's gift shop and sells Bali coffee, batik and silver to Chinese guests",
    id: 'Putu bertugas di toko suvenir hotel dan menjual kopi Bali, batik dan perak kepada tamu Tiongkok',
  },
  goal: {
    en: 'I can present local products, give a price in rupiah and roughly in yuan, explain discounts and payment, and pack things for the flight.',
    id: 'Saya bisa memperkenalkan produk lokal, menyebut harga dalam rupiah dan kira-kira dalam yuan, menjelaskan diskon dan cara bayar, dan membungkus barang untuk penerbangan.',
  },
  emblem: '卖',
  lessons: [
    {
      id: 'work-c-shop-l1',
      title: { en: 'Batik, silver and bargaining', id: 'Batik, perak dan tawar-menawar' },
      teaches: ['蜡染', '银饰', '讲价'],
      exercises: [
        {
          kind: K.NewWord,
          word: '蜡染',
          example: say(['很', '多', '客人', '买', '蜡染', '衬衫', '送', '给', '家人', '。'], 'Many guests buy batik shirts as gifts for their family.', 'Banyak tamu membeli kemeja batik untuk keluarga.'),
        },
        {
          kind: K.NewWord,
          word: '银饰',
          example: say(['这', '些', '银饰', '是', '巴厘岛', '人', '用', '手', '做', '的', '。'], 'This silver jewellery is handmade by Balinese people.', 'Perhiasan perak ini dibuat dengan tangan oleh orang Bali.'),
        },
        {
          kind: K.NewWord,
          word: '讲价',
          example: say(['在', '市场', '可以', '讲价', '，', '在', '酒店', '的', '店', '里', '不', '能', '。'], 'You can bargain at the market, but not in the hotel shop.', 'Di pasar bisa menawar, di toko hotel tidak bisa.'),
        },
        { kind: K.ChooseMeaning, word: '银饰', options: ['银饰', '蜡染', '礼物'] },
        { kind: K.Listen, word: '讲价', options: ['讲价', '价格', '打折'] },
        { kind: K.Match, words: ['蜡染', '银饰', '讲价', '打折', '咖啡'] },
        {
          kind: K.Build,
          sentence: say(['我们', '这儿', '不', '讲价', '，', '买', '两', '件', '可以', '打折', '。'], "We don't bargain here; buy two and you get a discount.", 'Di sini tidak bisa tawar, beli dua dapat diskon.'),
          distractors: ['银饰', '贵'],
        },
      ],
    },
    {
      id: 'work-c-shop-l2',
      title: { en: 'Price tags and paying', id: 'Label harga dan pembayaran' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PRICES,
          question: say(['哪', '个', '最', '贵', '？'], 'Which is the most expensive?', 'Mana yang paling mahal?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: PAY,
          question: say(['客人', '想', '用', '微信', '付', '钱', '，', '看', '哪', '一', '行', '？'], 'A guest wants to pay with WeChat. Which line tells you?', 'Tamu ingin bayar pakai WeChat. Lihat baris mana?'),
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['普图', '，', '今天', '来', '了', '很', '多', '中国', '客人', '，', '咖啡', '只_zhi', '剩', '十', '袋', '了', '，', '我', '下午', '再', '拿', '二', '十', '袋', '过来', '。'],
            "Putu, lots of Chinese guests came in today and there are only ten bags of coffee left. I'll bring twenty more bags this afternoon.",
            'Putu, hari ini banyak tamu Tiongkok datang, kopi tinggal sepuluh bungkus. Sore ini saya bawa dua puluh bungkus lagi.',
          ),
          question: { en: 'What will the colleague do this afternoon?', id: 'Apa yang akan dilakukan rekan kerja sore ini?' },
          options: [
            { en: 'Bring twenty more bags of coffee', id: 'Membawa dua puluh bungkus kopi lagi' },
            { en: 'Sell the last ten bags of coffee', id: 'Menjual sepuluh bungkus kopi terakhir' },
            { en: 'Give the coffee a discount', id: 'Memberi diskon kopi' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: PRICES,
          question: say(['客人', '买', '两', '件', '衬衫', '，', '会', '便宜', '吗', '？', '看', '哪', '一', '行', '？'], 'A guest buys two shirts. Is it cheaper? Which line tells you?', 'Tamu membeli dua kemeja. Apakah lebih murah? Lihat baris mana?'),
          answer: 3,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'QR codes, yuan in your head, no haggling', id: 'Kode QR, yuan di kepala, tanpa tawar' },
            body: {
              en: 'Most Chinese visitors pay by phone (WeChat Pay or Alipay) and carry little cash, so show the QR code first. Keep a rough rate in your head: one million rupiah is a little over four hundred yuan, so 450,000 rupiah is about 200 yuan (差不多两百块). Guests who bargain at the market will try here too; a smiling "we don\'t bargain, but two pieces get a discount" keeps everyone\'s face. Many buy gifts for colleagues and family back home, so offer to wrap each one.',
              id: 'Kebanyakan turis Tiongkok membayar lewat ponsel (WeChat Pay atau Alipay) dan jarang membawa uang tunai, jadi tunjukkan kode QR lebih dulu. Ingat kurs kasar: satu juta rupiah sedikit di atas empat ratus yuan, jadi 450.000 rupiah sekitar 200 yuan (差不多两百块). Tamu yang biasa menawar di pasar akan mencoba di sini juga; jawaban sambil tersenyum "tidak bisa tawar, tapi beli dua dapat diskon" menjaga muka semua orang. Banyak yang membeli oleh-oleh untuk rekan kerja dan keluarga, jadi tawarkan untuk membungkus satu per satu.',
            },
            example: say(['四', '十', '五', '万', '印尼盾', '，', '差不多', '两', '百', '块', '。'], '450,000 rupiah is about 200 yuan.', '450.000 rupiah sekitar 200 yuan.'),
          },
        },
      ],
    },
    {
      id: 'work-c-shop-l3',
      title: { en: 'Make the sale', id: 'Menutup penjualan suvenir' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [],
          prompt: WHAT_IS,
          options: [
            { reply: BATIK },
            {
              reply: say(['我', '也', '不', '知道', '。'], "I don't know either.", 'Saya juga tidak tahu.'),
              reaction: say(['你', '在', '这儿', '工作', '，', '怎么', '不', '知道', '？'], 'You work here. How can you not know?', 'Kamu kerja di sini, kok tidak tahu?'),
            },
            {
              reply: say(['这', '个', '很', '贵', '，', '您', '买', '不', '起', '。'], "This one is expensive. You can't afford it.", 'Ini mahal, Anda tidak akan mampu beli.'),
              reaction: say(['你', '怎么', '知道', '我', '买', '不', '起', '？'], "How do you know I can't afford it?", 'Dari mana kamu tahu saya tidak mampu?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [they(WHAT_IS), me(BATIK)],
          prompt: IN_YUAN,
          options: [
            { reply: ABOUT },
            {
              reply: say(['四', '十', '五', '块', '。'], 'Forty-five yuan.', 'Empat puluh lima yuan.'),
              reaction: say(['这么', '便宜', '？', '不', '对', '吧', '。'], "That cheap? That can't be right.", 'Semurah itu? Tidak mungkin.'),
            },
            {
              reply: say(['您', '自己', '算', '吧', '。'], 'Work it out yourself.', 'Hitung sendiri saja.'),
              reaction: say(['我', '算', '不', '清楚', '，', '你', '能', '帮', '我', '一下', '吗', '？'], "I can't work it out. Could you help me?", 'Saya tidak bisa menghitungnya, bisa bantu?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [they(IN_YUAN), me(ABOUT)],
          prompt: CHEAPER,
          options: [
            { reply: NO_BARGAIN },
            {
              reply: say(['可以', '，', '一半', '吧', '。'], 'Sure, half price.', 'Boleh, setengah harga.'),
              reaction: say(['一半', '？', '那', '你们', '的', '价格', '是', '真', '的', '吗', '？'], 'Half? Then are your prices even real?', 'Setengah? Jadi harga kalian itu asli tidak?'),
            },
            {
              reply: say(['不', '行', '，', '不', '买', '就', '走', '吧', '。'], "No. If you're not buying, leave.", 'Tidak bisa, kalau tidak beli silakan pergi.'),
              reaction: say(['你', '这', '是', '什么', '态度', '？'], 'What kind of attitude is that?', 'Sikap apa itu?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [they(CHEAPER), me(NO_BARGAIN)],
          prompt: WECHAT_Q,
          options: [
            { reply: WECHAT_A },
            {
              reply: say(['只', '能', '用', '现金', '。'], 'Cash only.', 'Hanya tunai.'),
              reaction: say(['可是', '你们', '门口', '写', '着', '可以', '用', '微信', '啊', '。'], 'But the sign at your door says WeChat is fine.', 'Tapi di pintu kalian tertulis bisa pakai WeChat.'),
            },
            {
              reply: say(['微信', '是', '什么', '？'], 'What is WeChat?', 'WeChat itu apa?'),
              reaction: say(['你们', '店', '有', '很', '多', '中国', '客人', '，', '还', '不', '知道', '微信', '？'], "Your shop gets lots of Chinese guests and you don't know WeChat?", 'Toko kalian banyak tamu Tiongkok, masa tidak tahu WeChat?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Tourist,
          prompt: say(['咖啡', '可以', '带', '上', '飞机', '吗', '？'], 'Can I take the coffee on the plane?', 'Kopinya bisa dibawa naik pesawat?'),
          options: [
            say(['可以', '，', '我', '帮', '您', '包', '好', '，', '放', '在', '箱子', '里', '最', '安全', '。'], "Yes. I'll wrap it for you; it's safest in your suitcase.", 'Bisa, saya bungkuskan, paling aman ditaruh di koper.'),
            say(['咖啡', '很', '好', '喝', '。'], 'The coffee tastes great.', 'Kopinya enak.'),
            say(['您', '在', '飞机', '上', '喝', '完', '吧', '。'], 'Drink it all on the plane.', 'Habiskan saja di pesawat.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: NO_BARGAIN },
      ],
    },
    {
      id: 'work-c-shop-l4',
      title: { en: 'Challenge: a busy gift shop', id: 'Tantangan: toko suvenir yang ramai' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: GROUP,
          messages: [
            {
              from: Character.Staff,
              sentence: say(['普图', '，', '店', '里', '的', '咖啡', '还', '有', '吗', '？'], 'Putu, is there still coffee in the shop?', 'Putu, kopi di toko masih ada?'),
            },
          ],
          reply: say(['还', '有', '二', '十', '袋', '。'], 'Twenty bags left.', 'Masih ada dua puluh bungkus.'),
          distractors: ['没有', '银饰'],
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [],
          prompt: say(['这', '个', '银饰', '能', '不', '能', '送', '给', '我', '同事', '？', '她', '不', '喜欢', '太', '大', '的', '。'], 'Would this silver piece make a gift for my colleague? She doesn’t like big ones.', 'Perhiasan perak ini cocok untuk rekan kerja saya? Dia tidak suka yang terlalu besar.'),
          options: [
            { reply: say(['那', '您', '看', '一下', '这', '个', '小', '的', '，', '也', '是', '用', '手', '做', '的', '，', '我', '帮', '您', '包', '好', '。'], "Then have a look at this small one. It's handmade too, and I'll wrap it for you.", 'Kalau begitu lihat yang kecil ini, juga buatan tangan, nanti saya bungkuskan.') },
            {
              reply: say(['大', '的', '更', '贵', '，', '买', '大', '的', '吧', '。'], 'The big one costs more, buy the big one.', 'Yang besar lebih mahal, beli yang besar saja.'),
              reaction: say(['我', '说', '了', '她', '不', '喜欢', '大', '的', '。'], "I said she doesn't like big ones.", 'Saya sudah bilang dia tidak suka yang besar.'),
            },
            {
              reply: say(['我', '不', '认识', '您', '的', '同事', '。'], "I don't know your colleague.", 'Saya tidak kenal rekan kerja Anda.'),
              reaction: say(['我', '知道', '，', '我', '是', '想', '听', '你', '的', '建议', '。'], 'I know. I wanted your advice.', 'Saya tahu, saya cuma minta saranmu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: PAY,
          question: say(['客人', '只_zhi', '有', '中国', '的', '钱', '，', '哪', '个', '不', '能', '用', '？'], 'A guest only has Chinese money. Which way will not work?', 'Tamu hanya punya uang Tiongkok. Cara mana yang tidak bisa?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['我', '帮', '您', '包', '好', '，', '放', '在', '箱子', '里', '。'], "I'll wrap it for you; put it in your suitcase.", 'Saya bungkuskan, taruh di koper.'),
          distractors: ['现金', '讲价'],
        },
        { kind: K.Speak, sentence: WECHAT_A },
      ],
    },
  ],
};
