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

const OFFICE = say(['雅加达', '办公室'], 'Jakarta office', 'Kantor Jakarta');

/** QUOTE is Manager Zhang's quote sheet for the Indonesian dealer, which Dewi keeps in front of her while she interprets. */
const QUOTE: Material = {
  kind: MaterialKind.Notice,
  title: say(['张经理', '的', '报价'], "Manager Zhang's quote", 'Penawaran harga Manajer Zhang'),
  rows: [
    { words: say(['一共', '两', '百', '辆', '车'], '200 cars in all', 'Total 200 mobil'), side: '200' },
    { words: say(['四', '月', '三', '十', '号', '以前', '交', '车'], 'Delivery before 30 April', 'Diserahkan sebelum 30 April'), side: '4/30' },
    { words: say(['买', '两', '百', '辆', '，', '每', '辆', '便宜', '一点儿'], 'Buy 200 and each car is a little cheaper', 'Beli 200, tiap mobil sedikit lebih murah'), side: '−3%' },
    { words: say(['先', '付', '一', '部分', '钱'], 'Part of the money paid first', 'Sebagian uang dibayar di muka'), side: '30%' },
  ],
};

const TOO_LONG = say(
  ['你', '跟', '他们', '说', '，', '我们', '的', '车', '质量', '很', '好', '，', '价格', '也', '不', '贵', '，', '四', '月', '可以', '交', '车', '，', '买', '得', '多', '还', '可以', '便宜', '一点儿', '。'],
  'Tell them our cars are well made, the price is fair, we can deliver in April, and buying more makes it cheaper.',
  'Bilang ke mereka, mobil kita kualitasnya bagus, harganya tidak mahal, April bisa diserahkan, dan beli banyak bisa lebih murah.',
);
const ONE_BY_ONE = say(
  ['张经理', '，', '不好意思', '，', '您', '能', '一', '句', '一', '句', '说', '吗', '？', '我', '怕', '翻译', '错', '。'],
  "Sorry, Manager Zhang, could you say it one sentence at a time? I'm afraid of getting it wrong.",
  'Maaf, Manajer Zhang, bisa satu kalimat satu kalimat? Saya takut salah menerjemahkan.',
);
const HOW_MANY = say(
  ['他们', '说', '的', '是', '两', '百', '辆', '还是', '两', '千', '辆', '？'],
  'Did they say two hundred cars or two thousand?',
  'Mereka bilang dua ratus mobil atau dua ribu?',
);
const ASK_THEM = say(
  ['我', '没有', '听', '清楚', '，', '我', '再', '问', '一下', '他们', '。'],
  "I didn't catch it clearly. I'll ask them again.",
  'Saya kurang dengar jelas, saya tanyakan lagi ke mereka.',
);
const ONLY_THEIR_WORDS = say(
  ['我', '现在', '只', '翻译', '他们', '的', '原话', '，', '我', '的', '看法', '会议', '结束', '以后', '再', '告诉', '您', '。'],
  "Right now I only translate their exact words. I'll tell you my view after the meeting.",
  'Sekarang saya hanya menerjemahkan kata-kata asli mereka. Pendapat saya saya sampaikan setelah rapat.',
);

/**
 * WORK_A_INTERPRET is unit 4, the challenge, of the work line's role pack A (Office & interpreting).
 * Manager Zhang meets an Indonesian car dealer about 200 cars and Dewi interprets both ways:
 * Chinese to Indonesian (pick the faithful rendering), Indonesian to Chinese (build it from tiles).
 * She keeps numbers and dates exact, asks when unsure, and keeps her own opinion out of the room.
 * The dealer stays off stage: his words reach the learner in Indonesian (and English).
 * Scene words: 原话, 报价. All text is original.
 */
export const WORK_A_INTERPRET: Unit = {
  id: 'work-a-interpret',
  level: 4,
  title: { en: 'Challenge: interpret a meeting', id: 'Tantangan: menerjemahkan rapat' },
  scene: {
    en: 'Dewi interprets a price meeting between her manager and an Indonesian car dealer',
    id: 'Dewi menerjemahkan rapat harga antara manajernya dan dealer mobil Indonesia',
  },
  goal: {
    en: "I can interpret a meeting between a Chinese manager and an Indonesian client: render each side's exact words, get numbers and dates right, ask when I'm unsure, and keep my own opinion out.",
    id: 'Saya bisa menerjemahkan rapat antara manajer Tionghoa dan klien Indonesia: menyampaikan kata-kata asli kedua pihak, tepat dalam angka dan tanggal, bertanya kalau ragu, dan tidak memasukkan pendapat sendiri.',
  },
  emblem: '译',
  lessons: [
    {
      id: 'work-a-interpret-l1',
      title: { en: 'Exact words, the quote', id: 'Kata asli, penawaran harga' },
      teaches: ['原话', '报价'],
      exercises: [
        {
          kind: K.NewWord,
          word: '原话',
          example: say(['做', '翻译', '要', '按', '原话', '翻译', '，', '不', '加', '自己', '的', '意见', '。'], 'An interpreter renders the exact words and adds no opinion of their own.', 'Penerjemah menyampaikan kata-kata aslinya, tanpa menambah pendapat sendiri.'),
        },
        {
          kind: K.NewWord,
          word: '报价',
          example: say(['张经理', '把', '报价', '发', '给', '对方', '了', '，', '下午', '一起', '谈', '。'], 'Manager Zhang has sent the other side the quote; they will discuss it this afternoon.', 'Manajer Zhang sudah mengirim penawaran harga ke pihak lain, sore ini dibahas bersama.'),
        },
        { kind: K.ChooseMeaning, word: '原话', options: ['原话', '报价', '翻译'] },
        { kind: K.Listen, word: '报价', options: ['报价', '原话', '价格'] },
        { kind: K.Match, words: ['原话', '报价', '翻译', '对方', '价格'] },
        {
          kind: K.Build,
          sentence: say(['我', '按', '原话', '翻译', '，', '不', '加', '意见', '。'], 'I translate the exact words and add no opinion.', 'Saya menerjemahkan sesuai kata aslinya, tanpa menambah pendapat.'),
          distractors: ['报价', '猜'],
        },
      ],
    },
    {
      id: 'work-a-interpret-l2',
      title: { en: 'Chinese into Indonesian', id: 'Mandarin ke bahasa Indonesia' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: QUOTE,
          question: say(['什么', '时候', '以前', '交', '车', '？'], 'By when are the cars delivered?', 'Mobilnya diserahkan paling lambat kapan?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['两', '百', '辆', '车', '，', '我们', '可以', '四', '月', '三', '十', '号', '以前', '交', '车', '。'],
            'Two hundred cars: we can deliver them before the thirtieth of April.',
            'Dua ratus mobil, kami bisa menyerahkannya sebelum tanggal tiga puluh April.',
          ),
          question: { en: 'Which rendering into Indonesian is faithful?', id: 'Terjemahan bahasa Indonesia mana yang setia?' },
          options: [
            { en: '"We can deliver 200 cars before 30 April."', id: '"Kami bisa menyerahkan 200 mobil sebelum 30 April."' },
            { en: '"We can deliver 200 cars before 13 April."', id: '"Kami bisa menyerahkan 200 mobil sebelum 13 April."' },
            { en: "\"We can deliver 200 cars before 30 April, and I think that's very fast.\"", id: '"Kami bisa menyerahkan 200 mobil sebelum 30 April, dan menurut saya itu cepat sekali."' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['价格', '我们', '可以', '便宜', '一点儿', '，', '但是', '要', '先', '付', '一', '部分', '钱', '。'],
            'We can bring the price down a little, but part of the money has to be paid first.',
            'Harganya bisa kami turunkan sedikit, tapi sebagian uang harus dibayar di muka.',
          ),
          question: { en: 'Which rendering into Indonesian is faithful?', id: 'Terjemahan bahasa Indonesia mana yang setia?' },
          options: [
            { en: '"The price can be a little lower, but part is paid up front."', id: '"Harganya bisa sedikit lebih murah, tapi sebagian dibayar di muka."' },
            { en: '"The price can be much lower, and you can pay later."', id: '"Harganya bisa jauh lebih murah, dan bayarnya nanti saja."' },
            { en: '"The price cannot come down at all."', id: '"Harganya tidak bisa turun sama sekali."' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: QUOTE,
          question: say(['对方', '要', '先', '做', '什么', '？'], 'What does the other side have to do first?', 'Apa yang harus dilakukan pihak lain lebih dulu?'),
          answer: 3,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Interpreting a business meeting', id: 'Menerjemahkan rapat bisnis' },
            body: {
              en: 'Sit where both sides can see you and keep a notepad for numbers and dates; read them back (四月三十号，对吗？). Speak in the first person, as the speaker did, and never slip in 我觉得. If a turn is too long, ask for it sentence by sentence. Numbers are the classic trap: Chinese counts in 万 (10,000), Indonesian in ribu and juta, so write the figure down before you say it. When a Chinese manager says 我们回去研究一下 it is often a polite no: translate it as said, and if the Indonesian side may miss the hint, tell your manager after the meeting, not during it.',
              id: 'Duduklah di tempat yang terlihat kedua pihak dan siapkan buku catatan untuk angka dan tanggal; ulangi untuk memastikan (四月三十号，对吗？). Gunakan orang pertama seperti pembicaranya, dan jangan menyelipkan 我觉得. Kalau giliran bicaranya terlalu panjang, minta kalimat demi kalimat. Angka adalah jebakan klasik: bahasa Mandarin menghitung dengan 万 (10.000), bahasa Indonesia dengan ribu dan juta, jadi tulis angkanya dulu sebelum mengucapkannya. Kalau manajer Tionghoa berkata 我们回去研究一下, itu sering berarti "tidak" yang sopan: terjemahkan apa adanya, dan kalau pihak Indonesia mungkin tidak menangkap maksudnya, sampaikan ke manajermu setelah rapat, bukan di tengah rapat.',
            },
            example: say(['四', '月', '三', '十', '号', '以前', '，', '对', '吗', '？'], 'Before the thirtieth of April, is that right?', 'Sebelum tanggal tiga puluh April, betul?'),
          },
        },
      ],
    },
    {
      id: 'work-a-interpret-l3',
      title: { en: 'Indonesian into Chinese', id: 'Bahasa Indonesia ke Mandarin' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: TOO_LONG,
          options: [
            { reply: ONE_BY_ONE },
            {
              reply: say(['好', '，', '我', '大概', '说', '一下', '意思', '。'], "OK, I'll give them the gist.", 'Oke, saya sampaikan intinya saja.'),
              reaction: say(['不', '要', '大概', '，', '每', '一', '句', '都', '要', '翻译', '准确', '。'], 'Not the gist: every sentence has to be accurate.', 'Jangan intinya saja, setiap kalimat harus diterjemahkan dengan tepat.'),
            },
            {
              reply: say(['他们', '听', '得', '懂', '中文', '，', '不', '用', '翻译', '。'], 'They understand Chinese; no need to translate.', 'Mereka paham bahasa Mandarin, tidak perlu diterjemahkan.'),
              reaction: say(['他们', '只', '会', '一点儿', '中文', '，', '你', '还是', '翻译', '吧', '。'], 'They only know a little Chinese. Translate, please.', 'Mereka cuma bisa sedikit bahasa Mandarin, tetap terjemahkan.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['四', '月', '三', '十', '号', '以前', '能', '交', '车', '吗', '？'], 'Interpret the dealer: "Can you deliver before 30 April?"', 'Terjemahkan ucapan dealer: "Bisa diserahkan sebelum 30 April?"'),
          distractors: ['五', '以后'],
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(TOO_LONG), me(ONE_BY_ONE)],
          prompt: HOW_MANY,
          options: [
            { reply: ASK_THEM },
            {
              reply: say(['应该', '是', '两', '千', '吧', '。'], 'Probably two thousand.', 'Mungkin dua ribu.'),
              reaction: say(['数字', '不', '能', '猜', '，', '你', '去', '问', '清楚', '。'], "You can't guess numbers. Go and check.", 'Angka tidak boleh ditebak, tanyakan sampai jelas.'),
            },
            {
              reply: say(['两', '百', '两', '千', '都', '差不多', '。'], "Two hundred, two thousand, it's all about the same.", 'Dua ratus atau dua ribu, sama saja.'),
              reaction: say(['两', '百', '和', '两', '千', '差', '十', '倍', '呢', '！'], "Two hundred and two thousand are ten times apart!", 'Dua ratus dan dua ribu itu beda sepuluh kali lipat!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['黛薇', '，', '你', '觉得', '他们', '真', '想', '买', '吗', '？'], 'Dewi, do you think they really want to buy?', 'Dewi, menurutmu mereka benar-benar mau beli?'),
          options: [
            { reply: ONLY_THEIR_WORDS },
            {
              reply: say(['我', '觉得', '他们', '不', '想', '买', '，', '价格', '太', '高', '了', '。'], "I don't think they want to; the price is too high.", 'Menurut saya mereka tidak mau beli, harganya terlalu tinggi.'),
              reaction: say(['这个', '等', '会议', '结束', '再', '说', '，', '你', '先', '翻译', '。'], "Save that for after the meeting. Translate first.", 'Itu nanti setelah rapat saja, kamu terjemahkan dulu.'),
            },
            {
              reply: say(['我', '去', '问', '他们', '是', '不', '是', '真', '想', '买', '。'], "I'll ask them whether they really want to buy.", 'Saya tanyakan ke mereka apa benar-benar mau beli.'),
              reaction: say(['别', '问', '！', '这样', '问', '太', '不', '客气', '了', '。'], "Don't! Asking that would be very rude.", 'Jangan! Bertanya begitu sangat tidak sopan.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Manager,
          prompt: say(['你', '跟', '他们', '说', '，', '这', '个', '报价', '我们', '回去', '研究', '一下', '。'], 'Tell them we will take this quote back and look into it.', 'Bilang ke mereka, penawaran ini akan kami pelajari dulu.'),
          options: [
            say(['好', '的', '，', '我', '按', '您', '的', '原话', '翻译', '。'], "Sure, I'll translate your exact words.", 'Baik, saya terjemahkan sesuai kata-kata Bapak.'),
            say(['我', '直接', '告诉', '他们', '这', '个', '报价', '不', '行', '吧', '。'], "I'll just tell them the quote is a no.", 'Saya bilang langsung saja ke mereka penawarannya tidak bisa.'),
            say(['报价', '在', '桌子', '上', '。'], 'The quote is on the table.', 'Penawarannya ada di meja.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: ASK_THEM },
      ],
    },
    {
      id: 'work-a-interpret-l4',
      title: { en: 'Challenge: the price meeting', id: 'Tantangan: rapat harga' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['五', '月', '十', '五', '号', '以前', '先', '付', '一', '部分', '钱', '，', '交', '车', '以后', '再', '付', '其他', '的', '。'],
            'Part of the money before the fifteenth of May; the rest after delivery.',
            'Sebagian uang dibayar sebelum tanggal lima belas Mei, sisanya setelah mobil diserahkan.',
          ),
          question: { en: 'Which rendering into Indonesian is faithful?', id: 'Terjemahan bahasa Indonesia mana yang setia?' },
          options: [
            { en: '"Part is paid before 15 May, the rest after delivery."', id: '"Sebagian dibayar sebelum 15 Mei, sisanya setelah mobil diserahkan."' },
            { en: '"Part is paid before 5 May, the rest after delivery."', id: '"Sebagian dibayar sebelum 5 Mei, sisanya setelah mobil diserahkan."' },
            { en: '"Everything is paid before 15 May."', id: '"Semua dibayar sebelum 15 Mei."' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['不', '便宜', '的话', '，', '我们', '只', '买', '一', '百', '辆', '。'], 'Interpret the dealer: "If it isn\'t cheaper, we will only buy 100 cars."', 'Terjemahkan ucapan dealer: "Kalau tidak lebih murah, kami hanya beli 100 mobil."'),
          distractors: ['两', '千'],
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['今天', '翻译', '得', '不错', '。', '他们', '最后', '说', '的', '交', '车', '日期', '是', '几', '号', '？'], 'Good interpreting today. What delivery date did they settle on in the end?', 'Terjemahanmu hari ini bagus. Tanggal penyerahan yang terakhir mereka sebut tanggal berapa?'),
          options: [
            { reply: say(['四', '月', '三', '十', '号', '。', '我', '写', '在', '纪要', '里', '了', '，', '下午', '发', '给', '您', '。'], "The thirtieth of April. It's in the minutes; I'll send them this afternoon.", 'Tanggal tiga puluh April. Sudah saya tulis di notulen, sore ini saya kirim ke Bapak.') },
            {
              reply: say(['大概', '是', '四', '月', '吧', '。'], 'Sometime in April, I think.', 'Kira-kira bulan April.'),
              reaction: say(['大概', '？', '日期', '一定', '要', '记', '准确', '。'], 'Roughly? Dates have to be noted exactly.', 'Kira-kira? Tanggal harus dicatat dengan tepat.'),
            },
            {
              reply: say(['我', '忘', '了', '，', '您', '还', '记得', '吗', '？'], 'I forgot. Do you remember?', 'Saya lupa, Bapak masih ingat?'),
              reaction: say(['你', '是', '翻译', '，', '数字', '和', '日期', '要', '记', '下来', '。'], "You're the interpreter: numbers and dates must be written down.", 'Kamu penerjemahnya, angka dan tanggal harus dicatat.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            {
              from: Character.Manager,
              sentence: say(['今天', '会议', '的', '纪要', '和', '报价', '谁', '发', '？'], "Who's sending today's minutes and the quote?", 'Siapa yang mengirim notulen rapat dan penawaran harga hari ini?'),
            },
          ],
          reply: say(['我', '下午', '发', '。'], "I'll send them this afternoon.", 'Saya kirim sore ini.'),
          distractors: ['明天', '原话'],
        },
        {
          kind: K.Spot,
          material: QUOTE,
          question: say(['买', '两', '百', '辆', '有', '什么', '好处', '？'], 'What do you get for buying 200?', 'Apa untungnya membeli 200 mobil?'),
          answer: 2,
        },
        { kind: K.Speak, sentence: ONLY_THEIR_WORDS },
      ],
    },
  ],
};
