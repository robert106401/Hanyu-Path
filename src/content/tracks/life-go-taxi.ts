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

/** RIDE is the made-up screen of a ride-hailing app once a driver has taken the order. */
const RIDE: Material = {
  kind: MaterialKind.Screen,
  title: say(['打车'], 'Ride', 'Naik mobil'),
  rows: [
    { words: say(['白色', '的', '车'], 'White car', 'Mobil putih'), side: 'A·3K586' },
    { words: say(['尾号'], 'Plate ends in', 'Nomor belakang'), side: '586' },
    { words: say(['还', '有', '三', '分钟', '到'], 'Arrives in 3 minutes', 'Tiba 3 menit lagi'), side: '3 min' },
    { words: say(['在', '门口', '上', '车'], 'Get in at the entrance', 'Naik di depan pintu'), side: '📍' },
    { words: say(['电话'], 'Call the driver', 'Telepon sopir'), side: '尾号 2061' },
  ],
};

const ARRIVED = say(
  ['你好', '，', '我', '到', '了', '，', '在', '门口', '。', '白色', '的', '车', '，', '尾号', '五', '八', '六', '。'],
  "Hi, I'm here, at the entrance. A white car, plate ending 586.",
  'Halo, saya sudah sampai, di depan pintu. Mobil putih, nomor belakang 586.',
);
const LATE = say(
  ['对不起', '，', '路上', '车', '太', '多', '了', '，', '我', '晚', '五', '分钟', '到', '。'],
  "Sorry, there's a lot of traffic. I'll be five minutes late.",
  'Maaf, jalannya ramai sekali. Saya terlambat lima menit.',
);

// The phone call in lesson 3, line by line, so later turns can show what was said before.
const WHERE_ARE_YOU = say(['喂', '，', '你好', '！', '你', '在', '哪儿', '？'], 'Hello! Where are you?', 'Halo! Kamu di mana?');
const AT_DOOR = say(
  ['我', '在', '门口', '。', '你', '的', '车', '是', '什么', '颜色', '的', '？'],
  "I'm at the entrance. What colour is your car?",
  'Saya di depan pintu. Mobilmu warna apa?',
);
const WHITE = say(['白色', '的', '，', '尾号', '五', '八', '六', '。'], 'White, plate ending 586.', 'Putih, nomor belakang 586.');
const SEE_YOU = say(['好', '，', '我', '看', '到', '你', '了', '！'], 'OK, I can see you!', 'Oke, saya sudah lihat!');
const GET_IN = say(['请', '上', '车', '。', '去', '火车', '站', '，', '对', '吗', '？'], 'Please get in. To the railway station, right?', 'Silakan naik. Ke stasiun kereta, ya?');

// The ride in lesson 3: the driver checks the navigation and the learner chooses where to get out.
const NEARLY_THERE = say(
  ['导航', '说', '还', '有', '五', '分钟', '。', '你', '在', '哪儿', '下', '车', '？'],
  'The navigation says five more minutes. Where would you like to get out?',
  'Navigasi bilang lima menit lagi. Mau turun di mana?',
);
const STOP_HERE = say(['前面', '那', '个', '门口', '就', '可以', '。'], 'That entrance just ahead is fine.', 'Pintu di depan itu saja.');

/**
 * LIFE_GO_TAXI is the life line's ride-hailing scene: reading the driver's details in the app,
 * finding the car by its colour and the last digits of its plate, a short phone call, telling the
 * driver where to get out and paying in the app. HSK 2 words (打车 is level 2) plus two scene words
 * (尾号, 导航). The learner plays themself.
 */
export const LIFE_GO_TAXI: Unit = {
  id: 'life-go-taxi',
  level: 2,
  title: { en: 'Take a taxi', id: 'Naik taksi' },
  scene: {
    en: 'Hailing a car in the app: find your driver, take the call and get out at the right door',
    id: 'Memesan mobil lewat aplikasi: temukan sopirmu, angkat teleponnya, dan turun di pintu yang tepat',
  },
  goal: {
    en: 'I can find my car, talk to the driver on the phone and say where to stop.',
    id: 'Saya bisa menemukan mobil pesanan, bicara dengan sopir di telepon, dan bilang di mana berhenti.',
  },
  emblem: '车',
  lessons: [
    {
      id: 'life-go-taxi-l1',
      title: { en: 'Ride words', id: 'Kata-kata naik mobil' },
      teaches: ['尾号', '导航'],
      exercises: [
        {
          kind: K.NewWord,
          word: '打车',
          example: say(['我们', '打车', '去', '吧', '。'], "Let's take a taxi.", 'Kita naik taksi saja.'),
        },
        {
          kind: K.NewWord,
          word: '尾号',
          example: say(['车', '的', '尾号', '是', '五', '八', '六', '。'], "The car's plate ends in 586.", 'Nomor belakang mobilnya 586.'),
        },
        { kind: K.ChooseMeaning, word: '尾号', options: ['尾号', '颜色', '门口'] },
        {
          kind: K.NewWord,
          word: '导航',
          example: say(['我', '看', '一下', '导航', '。'], "Let me check the navigation.", 'Saya lihat navigasinya dulu.'),
        },
        { kind: K.Listen, word: '导航', options: ['导航', '尾号', '打车'] },
        { kind: K.Match, words: ['打车', '尾号', '导航', '门口', '白色'] },
        { kind: K.ChooseHanzi, word: '尾号', options: ['尾号', '导航', '电话'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Check the plate before you get in', id: 'Cek pelat sebelum naik' },
            body: {
              en: 'In Chinese cities most people hail a car in an app rather than on the street. The app shows the car colour, the plate and a masked phone number. Drivers often call to find you, and the quickest check is the last digits of the plate: 尾号五八六 "ending 586". Sit in the back, and you usually pay in the app when you arrive, not in cash.',
              id: 'Di kota-kota Tiongkok kebanyakan orang memesan mobil lewat aplikasi, bukan di pinggir jalan. Aplikasi menunjukkan warna mobil, pelat, dan nomor telepon tersamar. Sopir sering menelepon untuk mencarimu, dan cara cek tercepat adalah nomor belakang pelat: 尾号五八六 "berakhiran 586". Duduk di belakang; biasanya kamu membayar lewat aplikasi saat tiba, bukan tunai.',
            },
            example: say(['你', '的', '车', '是', '什么', '颜色', '的', '？'], 'What colour is your car?', 'Mobilmu warna apa?'),
          },
        },
      ],
    },
    {
      id: 'life-go-taxi-l2',
      title: { en: 'Read the app', id: 'Membaca aplikasi' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: RIDE,
          question: say(['车', '是', '什么', '颜色', '的', '？'], 'What colour is the car?', 'Mobilnya warna apa?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: RIDE,
          question: say(['车', '的', '尾号', '是', '多少', '？'], 'What are the last digits of the plate?', 'Berapa nomor belakang pelatnya?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: RIDE,
          question: say(['车', '几', '分钟', '到', '？'], 'In how many minutes does the car arrive?', 'Mobilnya tiba berapa menit lagi?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: ARRIVED,
          question: { en: 'Where is the driver waiting?', id: 'Sopir menunggu di mana?' },
          options: [
            { en: 'At the entrance, in a white car ending 586', id: 'Di depan pintu, mobil putih berakhiran 586' },
            { en: 'At the railway station, in a black car', id: 'Di stasiun kereta, mobil hitam' },
            { en: 'The driver is still five minutes away', id: 'Dia masih lima menit lagi' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['车', '的', '尾号', '是', '五', '八', '六', '。'], "The car's plate ends in 586.", 'Nomor belakang mobilnya 586.'),
          distractors: ['导航', '门口'],
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['你', '在', '哪儿', '上', '车', '？'], 'Where will you get in?', 'Kamu naik di mana?'),
          options: [
            say(['我', '在', '门口', '等', '你', '。'], "I'll wait for you at the entrance.", 'Saya tunggu kamu di depan pintu.'),
            say(['我', '要', '一', '个', '白色', '的', '。'], "I'd like a white one.", 'Saya mau yang putih.'),
            say(['我', '坐', '了', '五', '分钟', '。'], 'I sat for five minutes.', 'Saya sudah duduk lima menit.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-go-taxi-l3',
      title: { en: 'Call with the driver', id: 'Telepon dengan sopir' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: WHERE_ARE_YOU,
          options: [
            { reply: say(['我', '是', '学生', '。'], "I'm a student.", 'Saya pelajar.'), reaction: say(['好', '，', '你', '在', '哪儿', '？'], 'OK, but where are you?', 'Oke, tapi kamu di mana?') },
            { reply: say(['我', '去', '火车', '站', '。'], "I'm going to the railway station.", 'Saya ke stasiun kereta.'), reaction: say(['我', '知道', '。', '你', '现在', '在', '哪儿', '？'], 'I know. Where are you now?', 'Saya tahu. Sekarang kamu di mana?') },
            { reply: AT_DOOR },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(WHERE_ARE_YOU), me(AT_DOOR)],
          prompt: WHITE,
          options: [
            { reply: SEE_YOU },
            { reply: say(['我', '的', '手机', '是', '白色', '的', '。'], 'My phone is white.', 'Ponsel saya putih.'), reaction: say(['我', '是', '说', '我', '的', '车', '。'], 'I meant my car.', 'Maksud saya mobil saya.') },
            { reply: say(['对不起', '，', '我', '不', '去', '了', '。'], "Sorry, I'm not going any more.", 'Maaf, saya tidak jadi pergi.'), reaction: say(['你', '不', '去', '了', '？', '我', '已经', '到', '了', '。'], "You're not going? I'm already here.", 'Tidak jadi? Saya sudah sampai.') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(WHITE), me(SEE_YOU)],
          prompt: GET_IN,
          options: [
            { reply: say(['不', '是', '，', '去', '机场', '。'], 'No, to the airport.', 'Bukan, ke bandara.'), reaction: say(['你', '的', '手机', '上', '是', '火车', '站', '。'], 'Your app says the railway station.', 'Di aplikasimu tertulis stasiun kereta.') },
            { reply: say(['对', '，', '谢谢', '。'], 'Yes, thanks.', 'Iya, terima kasih.') },
            { reply: say(['我', '在', '门口', '。'], "I'm at the entrance.", 'Saya di depan pintu.'), reaction: say(['我', '知道', '，', '请', '上', '车', '吧', '。'], 'I know, please get in.', 'Saya tahu, silakan naik.') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(GET_IN)],
          prompt: NEARLY_THERE,
          options: [
            { reply: say(['我', '不', '知道', '火车', '站', '。'], "I don't know the railway station.", 'Saya tidak tahu stasiun kereta.'), reaction: say(['没关系', '，', '我', '看', '导航', '。'], "No problem, I'm following the navigation.", 'Tidak apa-apa, saya ikut navigasi.') },
            { reply: say(['五', '分钟', '太', '长', '了', '。'], 'Five minutes is too long.', 'Lima menit terlalu lama.'), reaction: say(['路上', '车', '多', '，', '很', '快', '就', '到', '了', '。'], "There's traffic, but we'll be there soon.", 'Jalannya ramai, tapi sebentar lagi sampai.') },
            { reply: STOP_HERE },
          ],
          answer: 2,
        },
        {
          kind: K.Speak,
          sentence: AT_DOOR,
        },
      ],
    },
    {
      id: 'life-go-taxi-l4',
      title: { en: 'Challenge: a late driver', id: 'Tantangan: sopir terlambat' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: LATE,
          question: { en: 'What is the driver telling you?', id: 'Apa yang dikatakan sopir?' },
          options: [
            { en: "The driver will be five minutes late because of traffic.", id: 'Dia terlambat lima menit karena jalan ramai.' },
            { en: 'The driver is already at the entrance.', id: 'Dia sudah di depan pintu.' },
            { en: 'The driver cannot take you to the station.', id: 'Dia tidak bisa mengantarmu ke stasiun.' },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: LATE,
          options: [
            say(['没关系', '，', '我', '在', '门口', '等', '你', '。'], "No problem, I'll wait at the entrance.", 'Tidak apa-apa, saya tunggu di depan pintu.'),
            say(['我', '的', '车', '是', '白色', '的', '。'], 'My car is white.', 'Mobil saya putih.'),
            say(['我', '已经', '到', '火车', '站', '了', '。'], "I'm already at the railway station.", 'Saya sudah sampai di stasiun kereta.'),
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: RIDE,
          question: say(['我', '在', '哪儿', '上', '车', '？'],'Where do I get in?', 'Saya naik di mana?'),
          answer: 3,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['到', '了', '。', '是', '这', '个', '门口', '吗', '？'], "Here we are. Is it this entrance?", 'Sudah sampai. Pintu yang ini?'),
          options: [
            { reply: say(['是', '，', '就', '在', '这儿', '下', '车', '吧', '。', '钱', '在', '手机', '上', '给', '，', '可以', '吗', '？'], "Yes, I'll get out here. Can I pay on my phone?", 'Iya, saya turun di sini saja. Bayarnya lewat ponsel, boleh?') },
            { reply: say(['我', '在', '门口', '等', '你', '。'], "I'll wait for you at the entrance.", 'Saya tunggu kamu di depan pintu.'), reaction: say(['你', '已经', '在', '车', '上', '了', '！'], "You're already in the car!", 'Kamu sudah di dalam mobil!') },
            { reply: say(['车', '是', '白色', '的', '。'], 'The car is white.', 'Mobilnya putih.'), reaction: say(['对', '，', '你', '在', '这儿', '下', '车', '吗', '？'], 'Yes. Are you getting out here?', 'Iya. Kamu turun di sini?') },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['就', '在', '这儿', '下', '车', '吧', '。'], "I'll get out right here.", 'Saya turun di sini saja.'),
          distractors: ['尾号', '导航'],
        },
        {
          kind: K.Speak,
          sentence: say(['你', '的', '车', '是', '什么', '颜色', '的', '？'], 'What colour is your car?', 'Mobilmu warna apa?'),
        },
      ],
    },
  ],
};
