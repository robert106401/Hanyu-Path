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

/** ROOM_CARD is the made-up info card a receptionist hands over with the key card. */
const ROOM_CARD: Material = {
  kind: MaterialKind.Notice,
  title: say(['欢迎', '您', '！'], 'Welcome!', 'Selamat datang!'),
  rows: [
    { words: say(['早饭', '，', '七', '点', '到', '九', '点', '半'], 'Breakfast: 7:00 to 9:30', 'Sarapan: 07.00 sampai 09.30'), side: '2F' },
    { words: say(['十', '二', '点', '以前', '退房'], 'Check out before 12:00', 'Check-out sebelum pukul 12.00'), side: '12:00' },
    { words: say(['押金', '，', '两', '百', '块'], 'Deposit: 200 yuan', 'Uang jaminan: 200 yuan'), side: '¥200' },
    { words: say(['有', '问题', '，', '请', '打', '电话'], 'Any problem? Please call', 'Ada masalah? Silakan telepon'), side: '8000' },
  ],
};

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const WELCOME = say(['您', '好', '！', '欢迎', '！'], 'Hello! Welcome!', 'Halo! Selamat datang!');
const TWO_NIGHTS = say(['你好', '，', '我', '要', '住', '两', '个', '晚上', '。'], "Hello, I'd like to stay two nights.", 'Halo, saya mau menginap dua malam.');
const PASSPORT = say(['好', '。', '请', '给', '我', '您', '的', '护照', '。'], 'Sure. Your passport, please.', 'Baik. Boleh minta paspor Anda?');
const HERE = say(['给', '你', '。'], 'Here you are.', 'Ini.');
const DEPOSIT = say(
  ['押金', '两', '百', '块', '，', '退房', '的', '时候', '给', '您', '。'],
  'The deposit is 200 yuan; you get it back when you check out.',
  'Uang jaminannya 200 yuan, dikembalikan saat check-out.',
);
const BY_PHONE = say(['好', '。', '可以', '用', '手机', '吗', '？'], 'OK. Can I pay by phone?', 'Oke. Boleh pakai ponsel?');
const KEY = say(
  ['可以', '。', '这', '是', '您', '的', '房卡', '，', '房间', '在', '八', '楼', '。'],
  "Yes. Here's your key card; your room is on the eighth floor.",
  'Boleh. Ini kartu kamar Anda, kamarnya di lantai delapan.',
);
const BREAKFAST = say(['谢谢', '！', '早饭', '几', '点', '？'], 'Thank you! What time is breakfast?', 'Terima kasih! Sarapan jam berapa?');

/**
 * LIFE_STAY_HOTEL is the life line's hotel scene: checking in with a passport, paying the
 * deposit, reading the room card and calling the front desk when something breaks. HSK 3
 * words plus three scene words (房卡, 押金, 退房) the 2025 syllabus does not list.
 */
export const LIFE_STAY_HOTEL: Unit = {
  id: 'life-stay-hotel',
  level: 3,
  title: { en: 'Check in at a hotel', id: 'Check-in di hotel' },
  scene: {
    en: 'At a hotel front desk: check in, pay the deposit and report a broken air conditioner',
    id: 'Di resepsionis hotel: check-in, membayar uang jaminan, dan melaporkan AC rusak',
  },
  goal: {
    en: 'I can check in, understand the deposit and the room card, and report a problem.',
    id: 'Saya bisa check-in, memahami uang jaminan dan kartu info kamar, serta melaporkan masalah.',
  },
  emblem: '住',
  lessons: [
    {
      id: 'life-stay-hotel-l1',
      title: { en: 'Hotel words', id: 'Kata-kata hotel' },
      teaches: ['房卡', '押金', '退房'],
      exercises: [
        {
          kind: K.NewWord,
          word: '护照',
          example: say(['请', '给', '我', '您', '的', '护照', '。'], 'Your passport, please.', 'Boleh minta paspor Anda?'),
        },
        {
          kind: K.NewWord,
          word: '房卡',
          example: say(['这', '是', '您', '的', '房卡', '。'], "Here's your key card.", 'Ini kartu kamar Anda.'),
        },
        {
          kind: K.NewWord,
          word: '押金',
          example: say(['押金', '两', '百', '块', '。'], 'The deposit is 200 yuan.', 'Uang jaminannya 200 yuan.'),
        },
        { kind: K.ChooseMeaning, word: '押金', options: ['押金', '房卡', '护照'] },
        {
          kind: K.NewWord,
          word: '退房',
          example: say(['我', '明天', '退房', '。'], "I'm checking out tomorrow.", 'Saya check-out besok.'),
        },
        { kind: K.Listen, word: '房卡', options: ['房卡', '退房', '押金'] },
        { kind: K.Match, words: ['房卡', '押金', '退房', '护照', '电梯'] },
        { kind: K.ChooseHanzi, word: '退房', options: ['退房', '房卡', '押金'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Passport and deposit', id: 'Paspor dan uang jaminan' },
            body: {
              en: 'Hotels in China must register every foreign guest, so the front desk will scan your passport; have it ready. Most hotels also take a deposit (押金) by phone payment or card and return it when you check out. Check-out time is usually noon. If you book online, make sure the hotel says it accepts foreign guests.',
              id: 'Hotel di Tiongkok wajib mendaftarkan setiap tamu asing, jadi resepsionis akan memindai paspor; siapkan paspormu. Kebanyakan hotel juga meminta uang jaminan (押金) lewat ponsel atau kartu, dan mengembalikannya saat check-out. Waktu check-out biasanya pukul 12 siang. Kalau memesan online, pastikan hotelnya menerima tamu asing.',
            },
            example: say(['押金', '退房', '的', '时候', '给', '您', '。'], 'You get the deposit back when you check out.', 'Uang jaminan dikembalikan saat check-out.'),
          },
        },
      ],
    },
    {
      id: 'life-stay-hotel-l2',
      title: { en: 'Read the room card', id: 'Membaca kartu info kamar' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: ROOM_CARD,
          question: say(['早饭', '在', '几', '楼', '？'], 'Which floor is breakfast on?', 'Sarapan di lantai berapa?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: ROOM_CARD,
          question: say(['几', '点', '以前', '要', '退房', '？'], 'By what time must you check out?', 'Harus check-out sebelum jam berapa?'),
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['我', '要', '住', '两', '个', '晚上', '。'], "I'd like to stay two nights.", 'Saya mau menginap dua malam.'),
          distractors: ['退房', '早饭'],
        },
        {
          kind: K.Spot,
          material: ROOM_CARD,
          question: say(
            ['房间', '的', '空调', '坏', '了', '，', '我', '应该', '怎么办', '？'],
            "The room's air conditioner is broken. What should I do?",
            'AC di kamar rusak. Saya harus bagaimana?',
          ),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: ROOM_CARD,
          question: say(['押金', '是', '多少', '钱', '？'], 'How much is the deposit?', 'Berapa uang jaminannya?'),
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['您', '住', '几', '个', '晚上', '？'], 'How many nights are you staying?', 'Anda menginap berapa malam?'),
          options: [
            say(['两', '个', '晚上', '。'], 'Two nights.', 'Dua malam.'),
            say(['八', '楼', '。'], 'The eighth floor.', 'Lantai delapan.'),
            say(['早上', '七', '点', '。'], 'Seven in the morning.', 'Jam tujuh pagi.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-stay-hotel-l3',
      title: { en: 'At the front desk', id: 'Di resepsionis' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: WELCOME,
          options: [
            { reply: TWO_NIGHTS },
            { reply: say(['你好', '，', '买单', '！'], 'Hello, the bill please!', 'Halo, minta bon!'), reaction: say(['您', '要', '住', '我们', '酒店', '吗', '？'], 'Would you like to stay at our hotel?', 'Anda mau menginap di hotel kami?') },
            { reply: say(['我', '没有', '房间', '。'], "I don't have a room.", 'Saya tidak punya kamar.'), reaction: say(['好', '，', '您', '要', '住', '几', '个', '晚上', '？'], 'Sure. How many nights would you like?', 'Baik. Mau menginap berapa malam?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(WELCOME), me(TWO_NIGHTS)],
          prompt: PASSPORT,
          options: [
            { reply: say(['我', '没有', '钱', '。'], "I don't have money.", 'Saya tidak punya uang.'), reaction: say(['不', '是', '钱', '，', '是', '护照', '。'], 'Not money: your passport.', 'Bukan uang, tapi paspor.') },
            { reply: HERE },
            { reply: say(['我', '叫', '护照', '。'], 'My name is Passport.', 'Nama saya Paspor.'), reaction: say(['对不起', '，', '请', '给', '我', '您', '的', '护照', '。'], 'Sorry, your passport, please.', 'Maaf, boleh minta paspor Anda?') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(PASSPORT), me(HERE)],
          prompt: DEPOSIT,
          options: [
            { reply: say(['我', '不', '要', '退房', '。'], "I don't want to check out.", 'Saya tidak mau check-out.'), reaction: say(['不', '是', '现在', '，', '是', '退房', '的', '时候', '。'], 'Not now: when you check out.', 'Bukan sekarang, tapi saat check-out.') },
            { reply: say(['两', '个', '晚上', '。'], 'Two nights.', 'Dua malam.'), reaction: say(['对', '，', '押金', '是', '两', '百', '块', '。'], 'Yes, and the deposit is 200 yuan.', 'Ya, uang jaminannya 200 yuan.') },
            { reply: BY_PHONE },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(DEPOSIT), me(BY_PHONE)],
          prompt: KEY,
          options: [
            { reply: BREAKFAST },
            { reply: say(['我', '要', '去', '八', '楼', '吃', '饭', '。'], "I'm going to eat on the eighth floor.", 'Saya mau makan di lantai delapan.'), reaction: say(['八', '楼', '是', '您', '的', '房间', '，', '早饭', '在', '二', '楼', '。'], 'The eighth floor is your room; breakfast is on the second floor.', 'Lantai delapan itu kamar Anda, sarapan di lantai dua.') },
            { reply: say(['这', '不', '是', '我', '的', '。'], "This isn't mine.", 'Ini bukan punya saya.'), reaction: say(['这', '是', '您', '的', '房卡', '，', '八', '楼', '。'], 'This is your key card, eighth floor.', 'Ini kartu kamar Anda, lantai delapan.') },
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: TWO_NIGHTS,
        },
      ],
    },
    {
      id: 'life-stay-hotel-l4',
      title: { en: 'Challenge: the air con is broken', id: 'Tantangan: AC-nya rusak' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['您', '好', '，', '您', '的', '房间', '打扫', '好', '了', '，', '现在', '可以', '进去', '了', '。'],
            'Hello, your room has been cleaned; you can go in now.',
            'Halo, kamar Anda sudah dibersihkan, sekarang sudah bisa masuk.',
          ),
          question: { en: 'What does the front desk tell you?', id: 'Apa kata resepsionis?' },
          options: [
            { en: 'Your room is ready.', id: 'Kamarmu sudah siap.' },
            { en: 'Breakfast is over.', id: 'Sarapan sudah selesai.' },
            { en: 'You must check out now.', id: 'Kamu harus check-out sekarang.' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['您', '好', '！', '请问', '有', '什么', '事', '？'], 'Hello! How can I help you?', 'Halo! Ada yang bisa dibantu?'),
          options: [
            { reply: say(['你好', '，', '我', '的', '房间', '空调', '坏', '了', '。'], 'Hello, the air conditioner in my room is broken.', 'Halo, AC di kamar saya rusak.') },
            { reply: say(['你好', '，', '我', '要', '住', '两', '个', '晚上', '。'], "Hello, I'd like to stay two nights.", 'Halo, saya mau menginap dua malam.'), reaction: say(['您', '已经', '住', '在', '这儿', '了', '，', '有', '什么', '问题', '吗', '？'], "You're already staying here. Is something wrong?", 'Anda sudah menginap di sini. Ada masalah?') },
            { reply: say(['早饭', '很', '好吃', '。'], 'Breakfast is delicious.', 'Sarapannya enak.'), reaction: say(['谢谢', '！', '还', '有', '什么', '事', '吗', '？'], 'Thank you! Anything else?', 'Terima kasih! Ada lagi?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [me(say(['你好', '，', '我', '的', '房间', '空调', '坏', '了', '。'], 'Hello, the air conditioner in my room is broken.', 'Halo, AC di kamar saya rusak.'))],
          prompt: say(['对不起', '！', '您', '的', '房间', '是', '多少', '号', '？'], "Sorry about that! What's your room number?", 'Mohon maaf! Nomor kamar Anda berapa?'),
          options: [
            { reply: say(['八', '楼', '。'], 'The eighth floor.', 'Lantai delapan.'), reaction: say(['八', '楼', '的', '多少', '号', '？'], 'Which number on the eighth floor?', 'Nomor berapa di lantai delapan?') },
            { reply: say(['八', '零', '八', '。'], 'Eight-oh-eight.', 'Delapan-nol-delapan.') },
            { reply: say(['两', '百', '块', '。'], '200 yuan.', '200 yuan.'), reaction: say(['不', '是', '押金', '，', '是', '房间', '号', '。'], 'Not the deposit: the room number.', 'Bukan uang jaminan, tapi nomor kamar.') },
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['好', '，', '我们', '马上', '找', '人', '去', '看', '一下', '。', '您', '也', '可以', '换', '一', '个', '房间', '。'],
            "OK, we'll send someone to look right away. You can also change rooms.",
            'Baik, kami segera kirim orang untuk mengecek. Anda juga bisa pindah kamar.',
          ),
          question: { en: 'What does the front desk offer?', id: 'Apa yang ditawarkan resepsionis?' },
          options: [
            { en: 'Someone will come now, or you can change rooms.', id: 'Akan ada yang datang sekarang, atau kamu bisa pindah kamar.' },
            { en: 'You get your deposit back now.', id: 'Uang jaminanmu dikembalikan sekarang.' },
            { en: 'Breakfast is free tomorrow.', id: 'Sarapan besok gratis.' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '的', '房间', '空调', '坏', '了', '。'], 'The air conditioner in my room is broken.', 'AC di kamar saya rusak.'),
          distractors: ['押金', '退房'],
        },
        {
          kind: K.Speak,
          sentence: say(['你好', '，', '我', '的', '房间', '空调', '坏', '了', '。'], 'Hello, the air conditioner in my room is broken.', 'Halo, AC di kamar saya rusak.'),
        },
      ],
    },
  ],
};
