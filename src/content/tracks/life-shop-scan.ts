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

/** PAY_HOME is the made-up home screen of a phone payment app. */
const PAY_HOME: Material = {
  kind: MaterialKind.Screen,
  title: say(['支付'], 'Pay', 'Bayar'),
  rows: [
    { words: say(['付款码'], 'Payment code', 'Kode bayar') },
    { words: say(['扫', '一', '扫'], 'Scan', 'Pindai') },
    { words: say(['余额'], 'Balance', 'Saldo'), side: '¥12.50' },
    { words: say(['银行卡'], 'Bank card', 'Kartu bank'), side: '•• 8836' },
  ],
};

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const TOTAL = say(
  ['一共', '三', '十', '六', '块', '。', '现金', '还是', '扫码', '？'],
  'Thirty-six yuan altogether. Cash or scan?',
  'Totalnya tiga puluh enam yuan. Tunai atau pindai?',
);
const SCAN = say(['扫码', '。', '我', '扫', '你', '吧', '？'], "Scan. Shall I scan your code?", 'Pindai. Saya yang pindai kode Anda, ya?');
const CODE_HERE = say(['好', '，', '收款码', '在', '这儿', '。'], "Sure, the shop's code is here.", 'Baik, kode QR toko ada di sini.');
const PAID = say(['好', '，', '付', '好', '了', '，', '你', '看', '一下', '。'], "OK, I've paid. Please have a look.", 'Oke, sudah saya bayar. Silakan dicek.');
const NOT_RECEIVED = say(['对不起', '，', '我', '这儿', '没有', '收到', '。'], "Sorry, it hasn't come through on my side.", 'Maaf, di sini belum masuk.');
const SAYS_SUCCESS = say(
  ['我', '的', '手机', '上', '写', '着', '支付', '成功', '。'],
  "My phone says the payment was successful.",
  'Di ponsel saya tertulis pembayaran berhasil.',
);
const GOT_IT = say(
  ['好', '，', '收到', '了', '，', '刚才', '信号', '不', '好', '。', '谢谢', '！'],
  "Ah, it's come through. The signal was bad just now. Thanks!",
  'Oh, sudah masuk, tadi sinyalnya jelek. Terima kasih!',
);

/**
 * LIFE_SHOP_SCAN is the life line's paying scene: choosing between showing your payment code
 * and scanning the shop's, reading a payment app and sorting out a payment that seems to fail.
 * HSK 4 words (扫码, 支付 and 信号 are all level 4) plus three scene words (付款码, 收款码, 余额).
 */
export const LIFE_SHOP_SCAN: Unit = {
  id: 'life-shop-scan',
  level: 4,
  title: { en: 'Pay by scanning', id: 'Bayar dengan pindai' },
  scene: {
    en: 'At a shop counter: scan or be scanned, read the payment app and fix a payment that did not go through',
    id: 'Di kasir toko: memindai atau dipindai, membaca aplikasi pembayaran, dan mengatasi pembayaran yang gagal',
  },
  goal: {
    en: 'I can pay by phone, tell the two kinds of QR code apart and sort out a failed payment.',
    id: 'Saya bisa membayar dengan ponsel, membedakan dua jenis kode QR, dan mengatasi pembayaran yang gagal.',
  },
  emblem: '付',
  lessons: [
    {
      id: 'life-shop-scan-l1',
      title: { en: 'Two kinds of code', id: 'Dua jenis kode' },
      teaches: ['付款码', '收款码', '余额'],
      exercises: [
        {
          kind: K.NewWord,
          word: '扫码',
          example: say(['现金', '还是', '扫码', '？'], 'Cash or scan?', 'Tunai atau pindai?'),
        },
        {
          kind: K.NewWord,
          word: '付款码',
          example: say(['请', '打开', '你', '的', '付款码', '，', '我', '扫', '你', '。'], "Please open your payment code; I'll scan you.", 'Silakan buka kode bayarmu, saya yang pindai.'),
        },
        {
          kind: K.NewWord,
          word: '收款码',
          example: CODE_HERE,
        },
        { kind: K.ChooseMeaning, word: '收款码', options: ['收款码', '付款码', '余额'] },
        {
          kind: K.NewWord,
          word: '余额',
          example: say(['我', '的', '余额', '不', '够', '了', '。'], "My balance isn't enough.", 'Saldoku tidak cukup.'),
        },
        { kind: K.Listen, word: '付款码', options: ['付款码', '收款码', '余额'] },
        { kind: K.Match, words: ['付款码', '收款码', '余额', '现金', '支付'] },
        { kind: K.ChooseHanzi, word: '余额', options: ['余额', '付款码', '收款码'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Scan me or I scan you', id: 'Kamu pindai atau aku pindai' },
            body: {
              en: 'Most payments in China are made by phone. Either the shop scans your 付款码 (the code in your app), or you scan the shop\'s 收款码 (a printed code on the counter) and type the amount. Visitors can now link a foreign bank card to the main payment apps. Always wait for the "支付成功" screen before you leave. Shops are still required to accept cash, so carry a little.',
              id: 'Sebagian besar pembayaran di Tiongkok memakai ponsel. Toko memindai 付款码 milikmu (kode di aplikasi), atau kamu memindai 收款码 toko (kode cetak di kasir) lalu mengetik jumlahnya. Wisatawan kini bisa menautkan kartu bank luar negeri ke aplikasi pembayaran utama. Selalu tunggu layar "支付成功" sebelum pergi. Toko tetap wajib menerima uang tunai, jadi bawalah sedikit.',
            },
            example: SCAN,
          },
        },
      ],
    },
    {
      id: 'life-shop-scan-l2',
      title: { en: 'Read the payment app', id: 'Membaca aplikasi pembayaran' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PAY_HOME,
          question: say(['对方', '要', '扫', '我', '，', '我', '应该', '打开', '哪', '个', '？'], 'The cashier wants to scan me. Which should I open?', 'Kasir mau memindai saya. Yang mana harus saya buka?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: PAY_HOME,
          question: say(['我', '想', '扫', '店', '里', '的', '收款码', '，', '点', '哪', '个', '？'], "I want to scan the shop's code. What do I tap?", 'Saya mau memindai kode QR toko. Tekan yang mana?'),
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['我', '的', '余额', '不', '够', '了', '。'], "My balance isn't enough.", 'Saldoku tidak cukup.'),
          distractors: ['现金', '扫'],
        },
        {
          kind: K.Spot,
          material: PAY_HOME,
          question: say(['我', '的', '手机', '里', '还', '有', '多少', '钱', '？'], 'How much money is left in my app?', 'Berapa sisa uang di aplikasi saya?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: PAY_HOME,
          question: say(['余额', '不', '够', '，', '我', '还', '可以', '用', '什么', '？'], "My balance isn't enough. What else can I use?", 'Saldo tidak cukup. Apa lagi yang bisa saya pakai?'),
          answer: 3,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['现金', '还是', '扫码', '？'], 'Cash or scan?', 'Tunai atau pindai?'),
          options: [
            say(['扫码', '，', '我', '扫', '你', '吧', '。'], "Scan. I'll scan your code.", 'Pindai, saya yang pindai kode Anda.'),
            say(['我', '没有', '问题', '。'], "I don't have a problem.", 'Saya tidak ada masalah.'),
            say(['十', '二', '块', '五', '。'], 'Twelve fifty.', 'Dua belas lima puluh.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-shop-scan-l3',
      title: { en: 'At the counter', id: 'Di kasir' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: TOTAL,
          options: [
            { reply: SCAN },
            { reply: say(['我', '没有', '手机', '。'], "I don't have a phone.", 'Saya tidak punya ponsel.'), reaction: say(['那', '你', '用', '现金', '吧', '。'], 'Then pay with cash.', 'Kalau begitu pakai tunai saja.') },
            { reply: say(['太', '便宜', '了', '！'], "That's so cheap!", 'Murah sekali!'), reaction: say(['是', '啊', '。', '现金', '还是', '扫码', '？'], 'It is. Cash or scan?', 'Iya. Tunai atau pindai?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(TOTAL), me(SCAN)],
          prompt: CODE_HERE,
          options: [
            { reply: say(['我', '的', '余额', '是', '十', '二', '块', '。'], 'My balance is twelve yuan.', 'Saldo saya dua belas yuan.'), reaction: say(['余额', '不', '够', '，', '可以', '用', '银行卡', '。'], "If your balance isn't enough, you can use a bank card.", 'Kalau saldo tidak cukup, bisa pakai kartu bank.') },
            { reply: PAID },
            { reply: say(['这', '是', '我', '的', '护照', '。'], "Here's my passport.", 'Ini paspor saya.'), reaction: say(['不', '用', '护照', '，', '扫', '这', '个', '收款码', '就', '可以', '。'], 'No passport needed, just scan this code.', 'Tidak perlu paspor, cukup pindai kode ini.') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(CODE_HERE), me(PAID)],
          prompt: NOT_RECEIVED,
          options: [
            { reply: say(['那', '我', '再', '付', '一', '次', '。'], "Then I'll pay again.", 'Kalau begitu saya bayar lagi.'), reaction: say(['等', '一下', '，', '先', '看', '一下', '你', '的', '手机', '。'], 'Wait, check your phone first.', 'Tunggu, cek ponselmu dulu.') },
            { reply: say(['我', '不', '买', '了', '。'], "I won't buy it then.", 'Tidak jadi beli.'), reaction: say(['别', '着急', '，', '你', '看', '一下', '手机', '。'], "Don't worry, take a look at your phone.", 'Jangan buru-buru, coba lihat ponselmu.') },
            { reply: SAYS_SUCCESS },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(NOT_RECEIVED), me(SAYS_SUCCESS)],
          prompt: GOT_IT,
          options: [
            { reply: say(['没事', '，', '再见', '！'], 'No problem, bye!', 'Tidak apa-apa, sampai jumpa!') },
            { reply: say(['现金', '还是', '扫码', '？'], 'Cash or scan?', 'Tunai atau pindai?'), reaction: say(['你', '已经', '付', '好', '了', '，', '谢谢', '！'], "You've already paid, thanks!", 'Kamu sudah bayar, terima kasih!') },
            { reply: say(['我', '的', '信号', '很', '好', '。'], 'My signal is great.', 'Sinyal saya bagus.'), reaction: say(['是', '我', '这', '边', '的', '信号', '不', '好', '。'], 'It was the signal on my side.', 'Sinyal di sini yang jelek.') },
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: SAYS_SUCCESS,
        },
      ],
    },
    {
      id: 'life-shop-scan-l4',
      title: { en: 'Challenge: payment failed', id: 'Tantangan: pembayaran gagal' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['支付', '失败', '了', '，', '你', '的', '手机', '没有', '信号', '，', '请', '重新', '付', '一下', '。'],
            'The payment failed; your phone has no signal. Please pay again.',
            'Pembayaran gagal, ponselmu tidak ada sinyal. Silakan bayar ulang.',
          ),
          question: { en: 'What went wrong?', id: 'Apa masalahnya?' },
          options: [
            { en: 'No signal, so the payment failed; try again.', id: 'Tidak ada sinyal, jadi pembayaran gagal; coba lagi.' },
            { en: 'The shop only takes cash.', id: 'Toko hanya menerima tunai.' },
            { en: 'You paid twice.', id: 'Kamu membayar dua kali.' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['你', '的', '余额', '不', '够', '了', '，', '用', '银行卡', '付', '吧', '。', '也', '可以', '用', '现金', '。'],
            "Your balance isn't enough. Pay with your bank card, or use cash.",
            'Saldomu tidak cukup. Bayar pakai kartu bank saja, atau pakai tunai.',
          ),
          question: { en: 'What does your friend suggest?', id: 'Apa saran temanmu?' },
          options: [
            { en: 'Use the bank card, or cash', id: 'Pakai kartu bank, atau tunai' },
            { en: 'Ask the shop for a discount', id: 'Minta diskon ke toko' },
            { en: 'Come back tomorrow', id: 'Kembali besok' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: PAY_HOME,
          question: say(['朋友', '让', '我', '用', '银行卡', '付', '，', '我', '点', '哪', '个', '？'], 'My friend says to pay by bank card. What do I tap?', 'Temanku menyuruh bayar pakai kartu bank. Saya tekan yang mana?'),
          answer: 3,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['我', '扫', '你', '还是', '你', '扫', '我', '？'], 'Shall I scan you, or will you scan me?', 'Saya yang pindai atau Anda yang pindai?'),
          options: [
            { reply: say(['你', '扫', '我', '吧', '，', '这', '是', '我', '的', '付款码', '。'], "You scan me; here's my payment code.", 'Anda yang pindai saja, ini kode bayar saya.') },
            { reply: say(['我', '扫', '你', '吧', '，', '这', '是', '我', '的', '付款码', '。'], "I'll scan you; here's my payment code.", 'Saya yang pindai, ini kode bayar saya.'), reaction: say(['你', '扫', '我', '，', '要', '扫', '收款码', '，', '不', '是', '付款码', '。'], "To scan me, you scan the shop's code, not your payment code.", 'Kalau Anda yang pindai, pindai kode QR toko, bukan kode bayar.') },
            { reply: say(['我', '不', '知道', '怎么', '付', '。'], "I don't know how to pay.", 'Saya tidak tahu cara bayarnya.'), reaction: say(['你', '打开', '手机', '看', '一下', '付款码', '。'], 'Open your phone and look for the payment code.', 'Buka ponselmu dan cari kode bayar.') },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['支付', '失败', '了', '，', '我', '重新', '付', '一下', '。'], "The payment failed; I'll pay again.", 'Pembayaran gagal, saya bayar ulang.'),
          distractors: ['余额', '收款码'],
        },
        {
          kind: K.Speak,
          sentence: say(['你', '扫', '我', '吧', '，', '这', '是', '我', '的', '付款码', '。'], "You scan me; here's my payment code.", 'Anda yang pindai saja, ini kode bayar saya.'),
        },
      ],
    },
  ],
};
