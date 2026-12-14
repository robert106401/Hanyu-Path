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

/** TICKET is a made-up high-speed train ticket bought with a passport. */
const TICKET: Material = {
  kind: MaterialKind.Notice,
  title: say(['高铁', '票'], 'High-speed train ticket', 'Tiket kereta cepat'),
  rows: [
    { words: say(['去', '北京', '南', '站'], 'To Beijing South', 'Ke Beijing Selatan'), side: 'G102' },
    { words: say(['出发', '时间'], 'Departs', 'Berangkat'), side: '08:30' },
    { words: say(['五', '号', '车'], 'Car 5', 'Gerbong 5'), side: '05' },
    { words: say(['十', '二', '号'], 'Seat 12F', 'Kursi 12F'), side: '12F' },
    { words: say(['检票口'], 'Ticket gate', 'Gerbang tiket'), side: 'A6' },
    { words: say(['护照'], 'Passport', 'Paspor'), side: 'E•••••321' },
  ],
};

/** BOARD is the made-up departures board above a station's waiting hall. */
const BOARD: Material = {
  kind: MaterialKind.Directory,
  title: say(['候车室'], 'Waiting hall', 'Ruang tunggu'),
  rows: [
    { words: say(['八', '点', '半', '，', '北京', '南', '站'], '08:30 to Beijing South, gate A6', '08.30 ke Beijing Selatan, gerbang A6'), side: 'A6' },
    { words: say(['九', '点', '，', '北京', '南', '站', '，', '晚点'], '09:00 to Beijing South, delayed', '09.00 ke Beijing Selatan, terlambat'), side: '晚点' },
    { words: say(['九', '点', '半', '，', '机场'], '09:30 to the Airport, gate B2', '09.30 ke Bandara, gerbang B2'), side: 'B2' },
  ],
};

const GATE_OPEN = say(
  ['八', '点', '半', '去', '北京', '的', '高铁', '，', '现在', '在', '六', '号', '检票口', '检票', '。'],
  'The 8:30 high-speed train to Beijing is now boarding at gate 6.',
  'Kereta cepat pukul 08.30 ke Beijing sekarang mulai pemeriksaan tiket di gerbang 6.',
);
const DELAY = say(
  ['对不起', '，', '九', '点', '去', '北京', '的', '高铁', '晚点', '了', '，', '请', '在', '候车室', '等', '一下', '。'],
  'We apologise: the 9:00 train to Beijing is delayed. Please wait in the waiting hall.',
  'Mohon maaf, kereta pukul 09.00 ke Beijing terlambat. Silakan menunggu di ruang tunggu.',
);

// The ticket-window role-play in lesson 3, line by line, so later turns can show what was said before.
const NEXT = say(['你好', '，', '你', '去', '哪儿', '？'], 'Hello, where to?', 'Halo, mau ke mana?');
const ONE_TICKET = say(
  ['我', '要', '一', '张', '去', '北京', '的', '高铁', '票', '。'],
  "I'd like one high-speed ticket to Beijing.",
  'Saya mau satu tiket kereta cepat ke Beijing.',
);
const WHICH_TIME = say(['几', '点', '的', '？', '八', '点', '半', '的', '还', '有', '。'], 'What time? There are still seats on the 8:30.', 'Jam berapa? Yang 08.30 masih ada.');
const THAT_ONE = say(['好', '，', '就', '要', '八', '点', '半', '的', '。'], "Good, I'll take the 8:30.", 'Oke, saya ambil yang 08.30.');
const PASSPORT = say(['请', '给', '我', '你', '的', '护照', '。'], 'Your passport, please.', 'Paspornya, silakan.');
const HERE_IT_IS = say(['给', '你', '。', '多少', '钱', '？'], 'Here you are. How much is it?', 'Ini. Berapa harganya?');
const PRICE = say(
  ['两', '百', '三', '十', '块', '。', '五', '号', '车', '，', '十', '二', '号', '。'],
  '230 yuan. Car 5, seat 12.',
  '230 yuan. Gerbong 5, kursi 12.',
);

/**
 * LIFE_GO_TRAIN is the life line's high-speed train scene: buying a ticket with a passport at the
 * window, reading the ticket and the departures board, catching the boarding and delay announcements
 * and finding your car and seat. HSK 3 words (高铁, 检票, 护照, 出发 and 晚点 are all level 3) plus one
 * scene word (候车室). The learner plays themself.
 */
export const LIFE_GO_TRAIN: Unit = {
  id: 'life-go-train',
  level: 3,
  title: { en: 'Take the high-speed train', id: 'Naik kereta cepat' },
  scene: {
    en: 'At the station: buy a ticket with your passport, find your gate and catch the announcements',
    id: 'Di stasiun: beli tiket dengan paspor, temukan gerbangmu, dan pahami pengumuman',
  },
  goal: {
    en: 'I can buy a train ticket, read it, and get to the right gate, car and seat.',
    id: 'Saya bisa membeli tiket kereta, membacanya, dan menuju gerbang, gerbong, serta kursi yang benar.',
  },
  emblem: '铁',
  lessons: [
    {
      id: 'life-go-train-l1',
      title: { en: 'Station words', id: 'Kata-kata stasiun' },
      teaches: ['候车室'],
      exercises: [
        {
          kind: K.NewWord,
          word: '高铁',
          example: say(['坐', '高铁', '去', '北京', '很', '快', '。'], 'The high-speed train to Beijing is fast.', 'Naik kereta cepat ke Beijing itu cepat.'),
        },
        {
          kind: K.NewWord,
          word: '检票',
          example: say(['八', '点', '开始', '检票', '。'], 'Boarding starts at eight.', 'Pemeriksaan tiket mulai pukul delapan.'),
        },
        {
          kind: K.NewWord,
          word: '候车室',
          example: say(['候车室', '在', '二', '楼', '。'], 'The waiting hall is on the second floor.', 'Ruang tunggu ada di lantai dua.'),
        },
        { kind: K.ChooseMeaning, word: '候车室', options: ['候车室', '检票', '高铁'] },
        { kind: K.Listen, word: '晚点', options: ['晚点', '出发', '检票'] },
        { kind: K.Match, words: ['高铁', '检票', '候车室', '护照', '晚点'] },
        { kind: K.ChooseHanzi, word: '候车室', options: ['候车室', '护照', '出发'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Your passport is your ticket', id: 'Paspormu adalah tiketmu' },
            body: {
              en: 'Train tickets in China are tied to your ID. Foreigners buy them with a passport, at the window or in the official app, and often there is no paper ticket at all: the passport is checked at the station entrance and at the gate. Arrive early: there is a security check, the stations are big, and the gate (检票口) usually closes a few minutes before departure.',
              id: 'Tiket kereta di Tiongkok terikat pada identitas. Orang asing membelinya dengan paspor, di loket atau di aplikasi resmi, dan sering tidak ada tiket kertas sama sekali: paspor diperiksa di pintu masuk stasiun dan di gerbang. Datanglah lebih awal: ada pemeriksaan keamanan, stasiunnya besar, dan gerbang (检票口) biasanya ditutup beberapa menit sebelum berangkat.',
            },
            example: say(['我', '用', '护照', '买', '票', '。'], 'I buy the ticket with my passport.', 'Saya beli tiket dengan paspor.'),
          },
        },
      ],
    },
    {
      id: 'life-go-train-l2',
      title: { en: 'Read the ticket', id: 'Membaca tiket' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: TICKET,
          question: say(['高铁', '几', '点', '出发', '？'], 'What time does the train leave?', 'Keretanya berangkat jam berapa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: TICKET,
          question: say(['我', '坐', '几', '号', '车', '？'], 'Which car am I in?', 'Saya di gerbong berapa?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: TICKET,
          question: say(['我', '在', '哪儿', '检票', '？'], 'Where do I go through the ticket gate?', 'Di mana saya masuk gerbang tiket?'),
          answer: 4,
        },
        {
          kind: K.Spot,
          material: BOARD,
          question: say(['哪', '次', '高铁', '晚点', '了', '？'], 'Which train is delayed?', 'Kereta mana yang terlambat?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: GATE_OPEN,
          question: { en: 'What does the announcement say?', id: 'Apa isi pengumumannya?' },
          options: [
            { en: 'The 8:30 to Beijing is boarding at gate 6.', id: 'Kereta 08.30 ke Beijing mulai naik di gerbang 6.' },
            { en: 'The 8:30 to Beijing is delayed.', id: 'Kereta 08.30 ke Beijing terlambat.' },
            { en: 'Tickets to Beijing are sold out.', id: 'Tiket ke Beijing sudah habis.' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '在', '六', '号', '检票口', '检票', '。'], 'I board at gate 6.', 'Saya masuk di gerbang tiket 6.'),
          distractors: ['候车室', '晚点'],
        },
      ],
    },
    {
      id: 'life-go-train-l3',
      title: { en: 'At the ticket window', id: 'Di loket tiket' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: NEXT,
          options: [
            { reply: ONE_TICKET },
            { reply: say(['我', '是', '印度尼西亚', '人', '。'], "I'm Indonesian.", 'Saya orang Indonesia.'), reaction: say(['好', '的', '。', '你', '要', '去', '哪儿', '？'], 'OK. And where are you going?', 'Baik. Mau ke mana?') },
            { reply: say(['候车室', '在', '哪儿', '？'], 'Where is the waiting hall?', 'Ruang tunggu di mana?'), reaction: say(['在', '二', '楼', '。', '你', '要', '买', '票', '吗', '？'], 'On the second floor. Do you want a ticket?', 'Di lantai dua. Mau beli tiket?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(NEXT), me(ONE_TICKET)],
          prompt: WHICH_TIME,
          options: [
            { reply: say(['我', '坐', '了', '两', '个', '小时', '。'], 'I sat for two hours.', 'Saya sudah duduk dua jam.'), reaction: say(['你', '要', '几', '点', '的', '票', '？'], 'What time do you want?', 'Mau tiket jam berapa?') },
            { reply: THAT_ONE },
            { reply: say(['北京', '很', '大', '。'], 'Beijing is big.', 'Beijing itu besar.'), reaction: say(['对', '。', '你', '要', '几', '点', '的', '？'], 'Yes. What time would you like?', 'Iya. Mau yang jam berapa?') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(WHICH_TIME), me(THAT_ONE)],
          prompt: PASSPORT,
          options: [
            { reply: say(['我', '没有', '时间', '。'], "I don't have time.", 'Saya tidak punya waktu.'), reaction: say(['没有', '护照', '不', '能', '买', '票', '。'], "You can't buy a ticket without a passport.", 'Tanpa paspor tidak bisa beli tiket.') },
            { reply: say(['我', '有', '手机', '。'], 'I have a phone.', 'Saya punya ponsel.'), reaction: say(['要', '护照', '，', '外国', '人', '用', '护照', '买', '票', '。'], 'I need your passport. Foreigners buy tickets with a passport.', 'Perlu paspor. Orang asing beli tiket pakai paspor.') },
            { reply: HERE_IT_IS },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(PASSPORT), me(HERE_IT_IS)],
          prompt: PRICE,
          options: [
            { reply: say(['好', '，', '在', '几', '号', '检票口', '检票', '？'], 'OK. Which gate do I board at?', 'Oke. Saya masuk di gerbang nomor berapa?') },
            { reply: say(['我', '要', '十', '二', '个', '。'], "I'd like twelve.", 'Saya mau dua belas.'), reaction: say(['不', '是', '十', '二', '个', '，', '是', '十', '二', '号', '。'], 'Not twelve tickets: seat number 12.', 'Bukan dua belas tiket, tapi kursi nomor 12.') },
            { reply: say(['太', '快', '了', '。'], "That's too fast.", 'Terlalu cepat.'), reaction: say(['两', '百', '三', '十', '块', '，', '五', '号', '车', '。'], '230 yuan, car 5.', '230 yuan, gerbong 5.') },
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: ONE_TICKET,
        },
      ],
    },
    {
      id: 'life-go-train-l4',
      title: { en: 'Challenge: a delay', id: 'Tantangan: kereta terlambat' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: DELAY,
          question: { en: 'What should passengers on the 9:00 train do?', id: 'Apa yang harus dilakukan penumpang kereta 09.00?' },
          options: [
            { en: 'Wait in the waiting hall: the train is delayed.', id: 'Menunggu di ruang tunggu: keretanya terlambat.' },
            { en: 'Go to gate 6 now.', id: 'Segera ke gerbang 6.' },
            { en: 'Change to the airport train.', id: 'Pindah ke kereta bandara.' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: BOARD,
          question: say(['去', '机场', '的', '高铁', '在', '哪儿', '检票', '？'], 'Where does the airport train board?', 'Kereta ke bandara masuk di gerbang mana?'),
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你好', '，', '请', '给', '我', '看', '一下', '你', '的', '护照', '。'], 'Hello, may I see your passport, please?', 'Halo, boleh lihat paspornya?'),
          options: [
            { reply: say(['给', '你', '。', '我', '是', '五', '号', '车', '，', '对', '吗', '？'], 'Here you are. I’m in car 5, right?', 'Ini. Saya di gerbong 5, ya?') },
            { reply: say(['我', '去', '候车室', '。'], "I'm going to the waiting hall.", 'Saya ke ruang tunggu.'), reaction: say(['先', '给', '我', '看', '一下', '护照', '。'], 'First let me see your passport.', 'Tunjukkan paspornya dulu.') },
            { reply: say(['高铁', '晚点', '了', '。'], 'The train is late.', 'Keretanya terlambat.'), reaction: say(['八', '点', '半', '的', '没有', '晚点', '。', '护照', '呢', '？'], "The 8:30 isn't late. Your passport?", 'Yang 08.30 tidak terlambat. Paspornya?') },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['对', '，', '五', '号', '车', '在', '前面', '，', '你', '往', '前', '走', '。'], "Yes, car 5 is ahead. Walk forward.", 'Iya, gerbong 5 di depan. Jalan terus ke depan.'),
          options: [
            say(['好', '，', '谢谢', '！'], 'OK, thanks!', 'Oke, terima kasih!'),
            say(['我', '不', '要', '票', '。'], "I don't want a ticket.", 'Saya tidak mau tiket.'),
            say(['候车室', '在', '二', '楼', '。'], 'The waiting hall is on the second floor.', 'Ruang tunggu di lantai dua.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['九', '点', '的', '高铁', '晚点', '了', '。'], 'The 9:00 train is delayed.', 'Kereta jam 09.00 terlambat.'),
          distractors: ['护照', '候车室'],
        },
        {
          kind: K.Speak,
          sentence: say(['我', '要', '一', '张', '去', '北京', '的', '高铁', '票', '。'], "I'd like one high-speed ticket to Beijing.", 'Saya mau satu tiket kereta cepat ke Beijing.'),
        },
      ],
    },
  ],
};
