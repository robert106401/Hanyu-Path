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

/** SIGNS is a made-up wayfinding sign in an arrivals hall. */
const SIGNS: Material = {
  kind: MaterialKind.Directory,
  title: say(['欢迎', '来', '到', '中国'], 'Welcome to China', 'Selamat datang di Tiongkok'),
  rows: [
    { words: say(['边检'], 'Border control', 'Imigrasi'), side: '↑' },
    { words: say(['行李'], 'Baggage claim', 'Pengambilan bagasi'), side: '→' },
    { words: say(['出口'], 'Exit', 'Pintu keluar'), side: '←' },
    { words: say(['地铁'], 'Metro', 'MRT'), side: 'B1' },
    { words: say(['出租车'], 'Taxis', 'Taksi'), side: '1F' },
  ],
};

/** BELTS is a made-up baggage screen: which carousel each arriving flight uses. */
const BELTS: Material = {
  kind: MaterialKind.Screen,
  title: say(['行李', '转盘'], 'Baggage carousels', 'Ban berjalan bagasi'),
  rows: [
    { words: say(['从', '雅加达', '来', '的', '航班'], 'Flight from Jakarta', 'Penerbangan dari Jakarta'), side: '6' },
    { words: say(['从', '北京', '来', '的', '航班'], 'Flight from Beijing', 'Penerbangan dari Beijing'), side: '2' },
    { words: say(['已经', '降落', '，', '行李', '马上', '出来'], 'Landed, bags coming soon', 'Sudah mendarat, bagasi segera keluar'), side: '⏱' },
  ],
};

const BELT_SIX = say(
  ['从', '雅加达', '来', '的', '乘客', '请', '注意', '，', '你们', '的', '行李', '在', '六', '号', '转盘', '。'],
  'Passengers from Jakarta, please note: your bags are on carousel 6.',
  'Perhatian penumpang dari Jakarta: bagasi Anda ada di ban berjalan nomor 6.',
);
const BAG_FOUND = say(
  ['你好', '，', '你', '的', '箱子', '找', '到', '了', '，', '明天', '上午', '送', '到', '你', '的', '酒店', '。'],
  "Hello, we've found your suitcase. We'll deliver it to your hotel tomorrow morning.",
  'Halo, kopermu sudah ditemukan. Besok pagi kami antar ke hotelmu.',
);

// The immigration role-play in lesson 2, line by line, so later turns can show what was said before.
const PASSPORT = say(['你好', '，', '请', '给', '我', '你', '的', '护照', '。'], 'Hello, your passport, please.', 'Halo, paspornya, silakan.');
const HERE = say(['给', '你', '。'], 'Here you are.', 'Ini.');
const WHY_COME = say(['你', '来', '中国', '做', '什么', '？'], 'What brings you to China?', 'Ke Tiongkok untuk apa?');
const TRAVEL = say(['我', '来', '旅游', '。'], "I'm here on holiday.", 'Saya datang untuk liburan.');
const HOW_LONG = say(['你', '打算', '在', '中国', '住', '多', '长', '时间', '？'], 'How long do you plan to stay in China?', 'Berencana tinggal berapa lama di Tiongkok?');
const TWO_WEEKS = say(['两', '个', '星期', '，', '我', '住', '在', '酒店', '。'], "Two weeks. I'm staying at a hotel.", 'Dua minggu. Saya menginap di hotel.');
const FINGERS = say(['好', '。', '请', '按', '一下', '指纹', '，', '然后', '看', '这儿', '。'], 'OK. Please scan your fingerprints, then look here.', 'Baik. Silakan pindai sidik jari, lalu lihat ke sini.');

// The lost-luggage role-play in lesson 3.
const HELP = say(['你好', '，', '有', '什么', '事', '？'], 'Hello, how can I help?', 'Halo, ada yang bisa dibantu?');
const NOT_OUT = say(['我', '的', '行李', '没有', '出来', '。'], "My luggage hasn't come out.", 'Bagasi saya tidak keluar.');
const WHICH_FLIGHT = say(['你', '坐', '的', '是', '哪个', '航班', '？'], 'Which flight were you on?', 'Kamu naik penerbangan yang mana?');
const FROM_JAKARTA = say(['从', '雅加达', '来', '的', '，', '六', '号', '转盘', '。'], 'The one from Jakarta, carousel 6.', 'Yang dari Jakarta, ban berjalan nomor 6.');
const WHAT_LIKE = say(['你', '的', '箱子', '是', '什么', '样子', '的', '？'], 'What does your suitcase look like?', 'Kopermu seperti apa?');
const BIG_BLACK = say(['黑色', '的', '，', '很', '大', '，', '上面', '有', '我', '的', '名字', '。'], "It's black and big, with my name on it.", 'Hitam, besar, ada nama saya di atasnya.');
const LEAVE_INFO = say(
  ['好', '，', '请', '写', '一下', '你', '的', '电话', '和', '酒店', '地址', '，', '找', '到', '了', '我们', '联系', '你', '。'],
  "OK, please write down your phone number and hotel address. We'll contact you when we find it.",
  'Baik, tolong tulis nomor telepon dan alamat hotelmu. Kalau sudah ketemu, kami hubungi kamu.',
);

/**
 * LIFE_GO_AIRPORT is the life line's arrival scene: answering the questions at border control,
 * reading the arrivals signs, finding the carousel, reporting a missing suitcase and finding the way
 * out. HSK 4 words (签证, 航班, 出口, 按 and 联系 are all level 4, so the planned HSK 3 moved up) plus two
 * scene words (边检, 指纹). The learner plays themself.
 */
export const LIFE_GO_AIRPORT: Unit = {
  id: 'life-go-airport',
  level: 4,
  title: { en: 'Arrive at the airport', id: 'Tiba di bandara' },
  scene: {
    en: 'Landing in China: answer the officer at border control, find your bags and the way out',
    id: 'Mendarat di Tiongkok: jawab petugas imigrasi, temukan bagasimu dan jalan keluar',
  },
  goal: {
    en: 'I can answer the border officer, find my carousel, report a lost bag and get out.',
    id: 'Saya bisa menjawab petugas imigrasi, menemukan ban bagasi, melaporkan koper hilang, dan keluar.',
  },
  emblem: '飞',
  lessons: [
    {
      id: 'life-go-airport-l1',
      title: { en: 'Arrival words', id: 'Kata-kata kedatangan' },
      teaches: ['边检', '指纹'],
      exercises: [
        {
          kind: K.NewWord,
          word: '边检',
          example: say(['下', '飞机', '以后', '先', '去', '边检', '。'], 'After you land, go to border control first.', 'Setelah turun pesawat, ke imigrasi dulu.'),
        },
        { kind: K.ChooseMeaning, word: '边检', options: ['边检', '出口', '航班'] },
        {
          kind: K.NewWord,
          word: '指纹',
          example: say(['请', '按', '一下', '指纹', '。'], 'Please scan your fingerprints.', 'Silakan pindai sidik jari.'),
        },
        { kind: K.Listen, word: '指纹', options: ['指纹', '边检', '签证'] },
        {
          kind: K.NewWord,
          word: '出口',
          example: say(['出口', '在', '左边', '。'], 'The exit is on the left.', 'Pintu keluar di sebelah kiri.'),
        },
        { kind: K.Match, words: ['边检', '指纹', '签证', '航班', '出口'] },
        { kind: K.ChooseHanzi, word: '指纹', options: ['指纹', '边检', '护照'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Border control, then bags', id: 'Imigrasi dulu, lalu bagasi' },
            body: {
              en: 'After landing, follow the signs to 边检 and join the line for foreigners (外国人). Officers usually ask why you came, how long you will stay and where. Many airports scan your fingerprints and take a photo, sometimes at a machine first. Short and clear answers work best. Have your hotel address ready on paper or on your phone.',
              id: 'Setelah mendarat, ikuti papan 边检 dan antre di jalur orang asing (外国人). Petugas biasanya bertanya tujuan datang, berapa lama, dan tinggal di mana. Banyak bandara memindai sidik jari dan memotret wajah, kadang lewat mesin dulu. Jawaban singkat dan jelas paling baik. Siapkan alamat hotel di kertas atau ponsel.',
            },
            example: say(['我', '来', '旅游', '，', '住', '两', '个', '星期', '。'], "I'm here on holiday, for two weeks.", 'Saya datang liburan, dua minggu.'),
          },
        },
      ],
    },
    {
      id: 'life-go-airport-l2',
      title: { en: 'At border control', id: 'Di imigrasi' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: SIGNS,
          question: say(['下', '飞机', '以后', '，', '先', '去', '哪儿', '？'], 'After you get off the plane, where do you go first?', 'Setelah turun pesawat, ke mana dulu?'),
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: PASSPORT,
          options: [
            { reply: say(['我', '没有', '签证', '。'], "I don't have a visa.", 'Saya tidak punya visa.'), reaction: say(['先', '给', '我', '看', '一下', '护照', '。'], 'First let me see your passport.', 'Tunjukkan paspornya dulu.') },
            { reply: HERE },
            { reply: say(['我', '的', '行李', '在', '哪儿', '？'], 'Where is my luggage?', 'Bagasi saya di mana?'), reaction: say(['行李', '在', '后面', '。', '请', '给', '我', '护照', '。'], 'The bags come after this. Your passport, please.', 'Bagasi nanti. Paspornya, silakan.') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(PASSPORT), me(HERE)],
          prompt: WHY_COME,
          options: [
            { reply: say(['我', '是', '坐', '飞机', '来', '的', '。'], 'I came by plane.', 'Saya datang naik pesawat.'), reaction: say(['我', '知道', '。', '你', '来', '旅游', '还是', '工作', '？'], 'I know. Are you here on holiday or for work?', 'Saya tahu. Datang untuk liburan atau kerja?') },
            { reply: TRAVEL },
            { reply: say(['两', '个', '星期', '。'], 'Two weeks.', 'Dua minggu.'), reaction: say(['我', '问', '你', '来', '做', '什么', '。'], 'I asked what you came for.', 'Saya tanya kamu datang untuk apa.') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(WHY_COME), me(TRAVEL)],
          prompt: HOW_LONG,
          options: [
            { reply: TWO_WEEKS },
            { reply: say(['我', '住', '在', '雅加达', '。'], 'I live in Jakarta.', 'Saya tinggal di Jakarta.'), reaction: say(['在', '中国', '住', '多', '长', '时间', '？'], 'How long in China?', 'Berapa lama di Tiongkok?') },
            { reply: say(['飞机', '飞', '了', '六', '个', '小时', '。'], 'The flight took six hours.', 'Penerbangannya enam jam.'), reaction: say(['不', '是', '飞机', '，', '是', '你', '在', '中国', '住', '多', '长', '时间', '。'], 'Not the flight: how long will you stay in China?', 'Bukan pesawatnya, tapi berapa lama kamu tinggal di Tiongkok.') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(HOW_LONG), me(TWO_WEEKS)],
          prompt: FINGERS,
          options: [
            { reply: say(['我', '不', '要', '照相', '。'], "I don't want a photo.", 'Saya tidak mau difoto.'), reaction: say(['这', '是', '边检', '，', '每', '个', '人', '都', '要', '。'], 'This is border control; everyone has to.', 'Ini imigrasi, semua orang harus.') },
            { reply: say(['在', '六', '号', '转盘', '。'], 'On carousel 6.', 'Di ban berjalan 6.'), reaction: say(['请', '先', '按', '指纹', '。'], 'Please do your fingerprints first.', 'Silakan pindai sidik jari dulu.') },
            { reply: say(['好', '的', '，', '是', '这样', '吗', '？'], 'Sure. Like this?', 'Baik. Begini?') },
          ],
          answer: 2,
        },
        {
          kind: K.Speak,
          sentence: TWO_WEEKS,
        },
      ],
    },
    {
      id: 'life-go-airport-l3',
      title: { en: 'My bag is missing', id: 'Koper saya hilang' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: BELTS,
          question: say(['从', '雅加达', '来', '的', '行李', '在', '几', '号', '转盘', '？'], 'Which carousel has the bags from Jakarta?', 'Bagasi dari Jakarta ada di ban berjalan nomor berapa?'),
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: BELT_SIX,
          question: { en: 'What does the announcement tell you?', id: 'Apa isi pengumumannya?' },
          options: [
            { en: 'Bags from Jakarta are on carousel 6.', id: 'Bagasi dari Jakarta di ban berjalan 6.' },
            { en: 'The flight from Jakarta is late.', id: 'Penerbangan dari Jakarta terlambat.' },
            { en: 'Go to border control first.', id: 'Ke imigrasi dulu.' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: HELP,
          options: [
            { reply: say(['我', '来', '旅游', '。'], "I'm here on holiday.", 'Saya datang liburan.'), reaction: say(['欢迎', '！', '有', '什么', '可以', '帮', '你', '的', '？'], 'Welcome! What can I do for you?', 'Selamat datang! Ada yang bisa saya bantu?') },
            { reply: NOT_OUT },
            { reply: say(['出口', '在', '左边', '。'], 'The exit is on the left.', 'Pintu keluar di kiri.'), reaction: say(['对', '。', '你', '有', '什么', '问题', '吗', '？'], 'Yes. Do you have a problem?', 'Iya. Ada masalah?') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(HELP), me(NOT_OUT)],
          prompt: WHICH_FLIGHT,
          options: [
            { reply: FROM_JAKARTA },
            { reply: say(['我', '的', '箱子', '很', '大', '。'], 'My suitcase is big.', 'Koper saya besar.'), reaction: say(['好', '，', '你', '坐', '的', '是', '哪个', '航班', '？'], 'OK, but which flight were you on?', 'Oke, tapi penerbangan yang mana?') },
            { reply: say(['我', '住', '在', '酒店', '。'], "I'm staying at a hotel.", 'Saya menginap di hotel.'), reaction: say(['先', '告诉', '我', '你', '的', '航班', '。'], 'First tell me your flight.', 'Sebutkan penerbanganmu dulu.') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(WHICH_FLIGHT), me(FROM_JAKARTA)],
          prompt: WHAT_LIKE,
          options: [
            { reply: say(['里面', '有', '衣服', '和', '书', '。'], 'There are clothes and books in it.', 'Isinya baju dan buku.'), reaction: say(['好', '。', '是', '什么', '颜色', '的', '？'], 'OK. What colour is it?', 'Oke. Warnanya apa?') },
            { reply: BIG_BLACK },
            { reply: say(['我', '很', '着急', '。'], "I'm worried.", 'Saya cemas.'), reaction: say(['别', '着急', '，', '箱子', '是', '什么', '样子', '的', '？'], "Don't worry. What does it look like?", 'Jangan cemas. Kopernya seperti apa?') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(WHAT_LIKE), me(BIG_BLACK)],
          prompt: LEAVE_INFO,
          options: [
            { reply: say(['我', '不', '知道', '地址', '。'], "I don't know the address.", 'Saya tidak tahu alamatnya.'), reaction: say(['你', '看', '一下', '手机', '，', '酒店', '的', '地址', '应该', '在', '上面', '。'], "Check your phone; the hotel address should be there.", 'Coba cek ponsel, alamat hotel mestinya ada di situ.') },
            { reply: say(['好', '，', '我', '马上', '写', '。', '谢谢', '你', '！'], "OK, I'll write it now. Thank you!", 'Oke, saya tulis sekarang. Terima kasih!') },
            { reply: say(['我', '要', '去', '边检', '。'], "I'm going to border control.", 'Saya mau ke imigrasi.'), reaction: say(['你', '已经', '过', '了', '边检', '。'], "You've already been through border control.", 'Kamu sudah lewat imigrasi.') },
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: NOT_OUT,
          distractors: ['指纹', '出口'],
        },
      ],
    },
    {
      id: 'life-go-airport-l4',
      title: { en: 'Challenge: the way out', id: 'Tantangan: jalan keluar' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: SIGNS,
          question: say(['我', '要', '坐', '地铁', '去', '酒店', '，', '往', '哪儿', '走', '？'], 'I want to take the metro to my hotel. Which way?', 'Saya mau naik MRT ke hotel. Lewat mana?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: SIGNS,
          question: say(['出口', '在', '哪', '边', '？'], 'Which way is the exit?', 'Pintu keluar di sebelah mana?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: BAG_FOUND,
          question: { en: 'What happens to your suitcase?', id: 'Bagaimana dengan kopermu?' },
          options: [
            { en: 'It was found and goes to your hotel tomorrow morning.', id: 'Sudah ketemu dan diantar ke hotelmu besok pagi.' },
            { en: 'It is still lost; call again tomorrow.', id: 'Masih hilang; telepon lagi besok.' },
            { en: 'Come back to the airport tonight to collect it.', id: 'Kembali ke bandara malam ini untuk mengambilnya.' },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['你', '有', '签证', '吗', '？'], 'Do you have a visa?', 'Kamu punya visa?'),
          options: [
            say(['有', '，', '在', '护照', '里', '。'], "Yes, it's in my passport.", 'Ada, di dalam paspor.'),
            say(['我', '住', '在', '酒店', '。'], "I'm staying at a hotel.", 'Saya menginap di hotel.'),
            say(['我', '的', '箱子', '是', '黑色', '的', '。'], 'My suitcase is black.', 'Koper saya hitam.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['请', '按', '一下', '指纹', '，', '然后', '看', '这儿', '。'], 'Please scan your fingerprints, then look here.', 'Silakan pindai sidik jari, lalu lihat ke sini.'),
          distractors: ['出口', '航班'],
        },
        {
          kind: K.Speak,
          sentence: say(['我', '的', '行李', '没有', '出来', '。'], "My luggage hasn't come out.", 'Bagasi saya tidak keluar.'),
        },
      ],
    },
  ],
};
