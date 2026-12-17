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

/** RULES is the made-up returns notice taped beside the till of a clothes and shoe shop. */
const RULES: Material = {
  kind: MaterialKind.Notice,
  title: say(['本', '店', '换', '东西', '的', '要求'], 'Exchanges and refunds', 'Aturan tukar dan pengembalian uang'),
  rows: [
    { words: say(['买', '了', '七', '天', '以后', '，', '不', '能', '换', '，', '也', '不', '能', '还_huan', '钱', '。'], 'No exchanges or refunds after seven days.', 'Setelah tujuh hari tidak bisa ditukar atau dikembalikan.') },
    { words: say(['衣服', '和', '鞋', '可以', '换', '尺码', '。'], 'Clothes and shoes can be changed for another size.', 'Pakaian dan sepatu bisa ditukar ukurannya.') },
    { words: say(['吃', '的', '东西', '不', '能', '换', '，', '也', '不', '能', '还_huan', '钱', '。'], 'No exchanges or refunds on food.', 'Makanan tidak bisa ditukar atau dikembalikan.') },
    { words: say(['钱', '三', '天', '以后', '还_huan', '到', '手机', '或者', '银行卡', '上', '。'], 'Refunds reach your phone or bank card in three days.', 'Uang kembali ke ponsel atau kartu bank setelah tiga hari.') },
    { words: say(['请', '带', '好', '小票', '，', '标签', '要', '在', '衣服', '上', '。'], 'Bring your receipt and keep the tags on.', 'Bawa struk dan jangan lepas labelnya.') },
  ],
};

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const HELP = say(['你好', '，', '需要', '帮忙', '吗', '？'], 'Hello, can I help you?', 'Halo, ada yang bisa dibantu?');
const TOO_SMALL = say(
  ['你好', '，', '我', '昨天', '在', '这儿', '买', '了', '这', '双', '鞋', '，', '有点儿', '小', '。'],
  'Hi, I bought these shoes here yesterday, and they are a bit small.',
  'Halo, saya beli sepatu ini di sini kemarin, agak kecil.',
);
const NO_BIGGER = say(
  ['对不起', '，', '这', '个', '颜色', '没有', '大', '一', '号', '的', '了', '。', '白色', '的', '有', '，', '你', '想', '试', '一下', '吗', '？'],
  "Sorry, there's no bigger size in this colour. We have white; would you like to try them?",
  'Maaf, warna ini tidak ada ukuran yang lebih besar. Yang putih ada, mau dicoba?',
);
const RETURN_IT = say(
  ['我', '不', '太', '喜欢', '白色', '。', '我', '不', '要', '了', '，', '可以', '还_huan', '我', '钱', '吗', '？'],
  "I don't really like white. Could I return them and get my money back?",
  'Saya kurang suka putih. Saya tidak jadi, bisa uangnya dikembalikan?',
);
const HOW_PAID = say(['可以', '。', '你', '有', '小票', '吗', '？'], 'Sure. Do you have the receipt?', 'Boleh. Ada struknya?');
const BY_PHONE = say(['有', '，', '这', '是', '小票', '。', '我', '是', '用', '手机', '买', '的', '。'], "Yes, here's the receipt. I paid by phone.", 'Ada, ini struknya. Saya bayar pakai ponsel.');
const REFUND_DONE = say(
  ['好', '了', '。', '钱', '三', '天', '以后', '还_huan', '到', '你', '的', '手机', '上', '。'],
  'Done. The money will go back to your phone in three days.',
  'Sudah. Uangnya akan masuk ke ponselmu tiga hari lagi.',
);

/**
 * LIFE_SHOP_RETURN is the shopping district's return scene: reading a shop's return rules,
 * asking to change shoes for a bigger size and, when there is none, asking for a refund.
 * Graded HSK 3 by 换, 还 huán, 合适, 双 and 或者; two scene words, 尺码 and 标签. 退 (and so 退货,
 * 退款) is HSK 5, so getting money back is said with 还钱; 小票 (小 + 票) is an ordinary compound.
 */
export const LIFE_SHOP_RETURN: Unit = {
  id: 'life-shop-return',
  level: 3,
  title: { en: 'Return something', id: 'Mengembalikan barang' },
  scene: {
    en: 'At a shoe shop: read the return rules, ask for another size and get a refund',
    id: 'Di toko sepatu: membaca aturan pengembalian, meminta ukuran lain, dan mendapatkan uang kembali',
  },
  goal: {
    en: 'I can exchange something for another size or return it and ask when the refund arrives.',
    id: 'Saya bisa menukar barang dengan ukuran lain atau mengembalikannya dan bertanya kapan uangnya kembali.',
  },
  emblem: '换',
  lessons: [
    {
      id: 'life-shop-return-l1',
      title: { en: 'Return or exchange', id: 'Kembalikan atau tukar' },
      teaches: ['尺码', '标签'],
      exercises: [
        {
          kind: K.NewWord,
          word: '尺码',
          example: say(['你', '穿', '多', '大', '的', '尺码', '？'], 'What size do you wear?', 'Ukuranmu berapa?'),
        },
        {
          kind: K.NewWord,
          word: '标签',
          example: say(['标签', '还', '在', '衣服', '上', '，', '可以', '换', '吗', '？'], 'The tag is still on. Can I exchange it?', 'Labelnya masih ada. Bisa ditukar?'),
        },
        { kind: K.ChooseMeaning, word: '尺码', options: ['尺码', '标签', '小票'] },
        { kind: K.Listen, word: '标签', options: ['标签', '尺码', '小票'] },
        { kind: K.Match, words: ['尺码', '标签', '小票', '鞋', '颜色'] },
        { kind: K.ChooseHanzi, word: '标签', options: ['标签', '尺码', '押金'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Changing your mind', id: 'Berubah pikiran' },
            body: {
              en: 'Online shops in China must accept most returns within seven days without a reason. High-street shops make their own rules, so ask 可以换吗 before you pay, keep the receipt (小票), and read the notice by the till. Small shops often prefer an exchange (换) to a refund. Keep the tags (标签) on and the item unworn. A refund goes back the way you paid, usually to your phone payment app, and can take a few days.',
              id: 'Toko online di Tiongkok wajib menerima sebagian besar pengembalian dalam tujuh hari tanpa alasan. Toko biasa punya aturan sendiri, jadi tanyakan 可以换吗 sebelum membayar, simpan struknya (小票), dan baca pengumuman di dekat kasir. Toko kecil sering lebih suka menukar (换) daripada mengembalikan uang. Jangan lepas labelnya (标签) dan jangan dipakai dulu. Uang dikembalikan lewat cara bayarmu, biasanya ke aplikasi pembayaran di ponsel, dan bisa makan beberapa hari.',
            },
            example: say(['这', '双', '鞋', '可以', '换', '尺码', '吗', '？'], 'Can I change these shoes for another size?', 'Sepatu ini bisa ditukar ukurannya?'),
          },
        },
      ],
    },
    {
      id: 'life-shop-return-l2',
      title: { en: 'Read the return rules', id: 'Membaca aturan pengembalian' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: RULES,
          question: say(['我', '昨天', '买', '了', '一', '双', '鞋', '，', '有点儿', '小', '，', '可以', '换', '吗', '？'], 'I bought shoes yesterday and they are a bit small. Can I change them?', 'Kemarin saya beli sepatu, agak kecil. Bisa ditukar?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: RULES,
          question: say(['这', '件', '衣服', '是', '上', '个', '月', '买', '的', '，', '还', '能', '换', '吗', '？'], 'I bought this top last month. Can I still exchange it?', 'Baju ini saya beli bulan lalu. Masih bisa ditukar?'),
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['这', '双', '鞋', '有点儿', '小', '，', '我', '想', '换', '大', '一', '号', '的', '。'], "These shoes are a bit small; I'd like a size bigger.", 'Sepatu ini agak kecil, saya mau tukar satu ukuran lebih besar.'),
          distractors: ['标签'],
        },
        {
          kind: K.Spot,
          material: RULES,
          question: say(['我', '的', '钱', '什么', '时候', '能', '回来', '？'], 'When will my money come back?', 'Kapan uangnya kembali?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: RULES,
          question: say(['我', '的', '小票', '没有', '了', '，', '还', '能', '换', '吗', '？'], "I've lost my receipt. Can I still exchange it?", 'Struk saya hilang. Masih bisa ditukar?'),
          answer: 4,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['你', '穿', '多', '大', '的', '尺码', '？'], 'What size do you wear?', 'Ukuranmu berapa?'),
          options: [
            say(['四', '十', '二', '，', '谢谢', '。'], 'Forty-two, thanks.', 'Empat puluh dua, terima kasih.'),
            say(['我', '昨天', '退房', '了', '。'], 'I checked out yesterday.', 'Saya sudah check-out kemarin.'),
            say(['我', '不', '要', '小票', '。'], "I don't need the receipt.", 'Saya tidak perlu struk.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-shop-return-l3',
      title: { en: 'Too small', id: 'Terlalu kecil' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: HELP,
          options: [
            { reply: TOO_SMALL },
            { reply: say(['我', '想', '买', '一', '双', '鞋', '。'], "I'd like to buy some shoes.", 'Saya mau beli sepatu.'), reaction: say(['好', '的', '，', '你', '穿', '多', '大', '的', '？'], 'Sure, what size do you wear?', 'Baik, ukuranmu berapa?') },
            { reply: say(['不', '用', '，', '谢谢', '。'], 'No, thanks.', 'Tidak usah, terima kasih.'), reaction: say(['好', '的', '，', '有', '问题', '告诉', '我', '。'], 'OK, tell me if you need anything.', 'Baik, kalau ada apa-apa bilang saya.') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(HELP), me(TOO_SMALL)],
          prompt: NO_BIGGER,
          options: [
            { reply: say(['那', '我', '要', '小', '一', '号', '的', '。'], "Then I'll take a size smaller.", 'Kalau begitu saya ambil yang lebih kecil.'), reaction: say(['你', '不', '是', '说', '有点儿', '小', '吗', '？'], "Didn't you say they were a bit small?", 'Bukannya tadi kamu bilang agak kecil?') },
            { reply: RETURN_IT },
            { reply: say(['这', '双', '鞋', '很', '合适', '。'], 'These shoes fit well.', 'Sepatu ini pas.'), reaction: say(['合适', '？', '你', '刚才', '说', '有点儿', '小', '。'], 'They fit? You just said they were a bit small.', 'Pas? Tadi kamu bilang agak kecil.') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(NO_BIGGER), me(RETURN_IT)],
          prompt: HOW_PAID,
          options: [
            { reply: say(['我', '是', '昨天', '下午', '来', '的', '。'], 'I came yesterday afternoon.', 'Saya datang kemarin sore.'), reaction: say(['我', '是', '问', '你', '有', '没有', '小票', '。'], "I'm asking whether you have the receipt.", 'Saya tanya kamu punya struk atau tidak.') },
            { reply: BY_PHONE },
            { reply: say(['我', '想', '换', '白色', '的', '。'], "I'd like to change them for white.", 'Saya mau tukar yang putih.'), reaction: say(['你', '刚才', '说', '不', '喜欢', '白色', '。'], "You just said you don't like white.", 'Tadi kamu bilang tidak suka putih.') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(HOW_PAID), me(BY_PHONE)],
          prompt: REFUND_DONE,
          options: [
            { reply: say(['好', '的', '，', '谢谢', '！'], 'Great, thank you!', 'Baik, terima kasih!') },
            { reply: say(['三', '天', '以后', '我', '再', '来', '买', '。'], "I'll come back to buy in three days.", 'Tiga hari lagi saya datang beli.'), reaction: say(['你', '不', '用', '来', '，', '钱', '会', '到', '你', '的', '手机', '上', '。'], "No need to come back; the money will go to your phone.", 'Tidak perlu datang, uangnya masuk ke ponselmu.') },
            { reply: say(['我', '没有', '银行卡', '。'], "I don't have a bank card.", 'Saya tidak punya kartu bank.'), reaction: say(['没关系', '，', '钱', '还_huan', '到', '你', '的', '手机', '上', '。'], "That's fine, the money goes back to your phone.", 'Tidak apa-apa, uangnya kembali ke ponselmu.') },
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: RETURN_IT,
        },
      ],
    },
    {
      id: 'life-shop-return-l4',
      title: { en: 'Challenge: a faulty jacket', id: 'Tantangan: jaket yang rusak' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['那', '件', '衣服', '你', '穿', '了', '吗', '？', '没有', '穿', '的话', '，', '买', '了', '不', '到', '七', '天', '，', '可以', '拿', '回去', '换', '。'],
            "Have you worn that top? If not, and it's less than seven days since you bought it, you can take it back and change it.",
            'Baju itu sudah kamu pakai? Kalau belum, dan belum tujuh hari sejak dibeli, bisa dibawa kembali untuk ditukar.',
          ),
          question: { en: 'What does your friend say?', id: 'Apa kata temanmu?' },
          options: [
            { en: 'If it is unworn, you can exchange it within seven days.', id: 'Kalau belum dipakai, bisa ditukar dalam tujuh hari.' },
            { en: 'You can only get a refund, not an exchange.', id: 'Hanya bisa minta uang kembali, tidak bisa tukar.' },
            { en: 'The shop never takes things back.', id: 'Toko itu tidak pernah menerima barang kembali.' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['你好', '，', '你', '的', '钱', '我们', '已经', '还_huan', '给', '你', '了', '，', '三', '天', '以后', '到', '银行卡', '上', '。'],
            "Hello, we've sent your refund. It will reach your bank card in three days.",
            'Halo, uangmu sudah kami kembalikan. Tiga hari lagi masuk ke kartu bankmu.',
          ),
          question: { en: 'What did the shop tell you?', id: 'Apa kata toko?' },
          options: [
            { en: 'The refund is sent and reaches your bank card in three days.', id: 'Uang sudah dikirim dan masuk ke kartu bank tiga hari lagi.' },
            { en: 'You must come back in three days for the money.', id: 'Kamu harus datang lagi tiga hari kemudian untuk mengambil uang.' },
            { en: 'Your new shoes have arrived.', id: 'Sepatu barumu sudah datang.' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: RULES,
          question: say(['我', '想', '换', '一', '个', '面包', '。', '可以', '吗', '？'], 'I want to exchange a bread. Can I?', 'Saya mau menukar roti. Boleh?'),
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['这', '件', '衣服', '有', '什么', '问题', '？'], "What's wrong with this jacket?", 'Ada masalah apa dengan jaket ini?'),
          options: [
            { reply: say(['这儿', '坏', '了', '，', '我', '想', '换', '一', '件', '新', '的', '。'], "It's broken here; I'd like a new one.", 'Bagian ini rusak, saya mau tukar yang baru.') },
            { reply: say(['这', '件', '衣服', '很', '好看', '。'], 'This jacket looks great.', 'Jaket ini bagus.'), reaction: say(['那', '你', '为什么', '要', '换', '？'], 'Then why do you want to exchange it?', 'Lalu kenapa mau ditukar?') },
            { reply: say(['我', '是', '用', '手机', '买', '的', '。'], 'I paid by phone.', 'Saya bayar pakai ponsel.'), reaction: say(['好', '，', '可是', '衣服', '有', '什么', '问题', '？'], 'OK, but what is wrong with it?', 'Oke, tapi jaketnya kenapa?') },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['不', '能', '换', '的话', '，', '可以', '还_huan', '我', '钱', '吗', '？'], "If I can't exchange it, can I have my money back?", 'Kalau tidak bisa ditukar, bisa uangnya dikembalikan?'),
          distractors: ['尺码', '双'],
        },
        {
          kind: K.Speak,
          sentence: say(['这', '双', '鞋', '有点儿', '小', '，', '可以', '换', '大', '一', '号', '的', '吗', '？'], 'These shoes are a bit small. Could I get a size bigger?', 'Sepatu ini agak kecil. Bisa tukar satu ukuran lebih besar?'),
        },
      ],
    },
  ],
};
