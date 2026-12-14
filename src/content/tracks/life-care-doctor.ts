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

/** HOSPITAL_SIGN is the made-up floor guide by the lifts of a city hospital. */
const HOSPITAL_SIGN: Material = {
  kind: MaterialKind.Directory,
  title: say(['医院'], 'Hospital', 'Rumah sakit'),
  rows: [
    { words: say(['拿', '号'], 'Get a number', 'Ambil nomor antrean'), side: '1F' },
    { words: say(['缴费'], 'Payment', 'Pembayaran'), side: '1F' },
    { words: say(['药房'], 'Pharmacy', 'Apotek'), side: '1F' },
    { words: say(['看', '病'], 'Doctors', 'Ruang periksa'), side: '2F' },
    { words: say(['化验'], 'Lab tests', 'Laboratorium'), side: '3F' },
  ],
};

/** DOCTOR_NOTE is the made-up slip the doctor hands over at the end of the visit. */
const DOCTOR_NOTE: Material = {
  kind: MaterialKind.Notice,
  title: say(['回', '家', '以后'], 'At home', 'Di rumah'),
  rows: [
    { words: say(['药', '，', '一', '天', '三', '次', '，', '饭', '后', '吃'], 'Medicine: three times a day, after meals', 'Obat: tiga kali sehari, sesudah makan'), side: '1' },
    { words: say(['多', '喝', '水', '，', '多', '休息'], 'Drink plenty of water and rest', 'Banyak minum dan istirahat'), side: '2' },
    { words: say(['别', '吃', '冰', '的', '东西'], 'No cold or iced food', 'Jangan makan yang dingin'), side: '3' },
    { words: say(['三', '天', '以后', '不', '好', '，', '再', '来'], 'Not better in three days? Come back', 'Belum membaik dalam tiga hari? Datang lagi'), side: '4' },
  ],
};

// The consultation in lesson 3, line by line, so later turns can show what was said before.
const SIT_DOWN = say(['请', '坐', '。', '你', '哪儿', '不', '舒服', '？'], "Please sit down. What's bothering you?", 'Silakan duduk. Apa keluhannya?');
const FEVER = say(
  ['我', '发烧', '，', '头', '疼', '，', '嗓子', '也', '疼', '。'],
  'I have a fever and a headache, and my throat hurts too.',
  'Saya demam, sakit kepala, dan tenggorokan juga sakit.',
);
const SINCE_WHEN = say(['什么', '时候', '开始', '的', '？'], 'When did it start?', 'Sejak kapan?');
const THREE_DAYS = say(['三', '天', '了', '，', '晚上', '睡', '不', '好', '。'], "Three days ago. I can't sleep well at night.", 'Sudah tiga hari, malam tidak bisa tidur nyenyak.');
const TEST_FIRST = say(
  ['你', '先', '去', '三', '楼', '化验', '一下', '，', '一', '个', '小时', '以后', '回来', '。'],
  'First go to the third floor for a lab test, and come back in an hour.',
  'Pertama tes laboratorium dulu di lantai tiga, satu jam lagi kembali ke sini.',
);
const OK_THIRD = say(['好', '的', '，', '三', '楼', '化验', '。'], 'OK, lab test on the third floor.', 'Baik, tes laboratorium di lantai tiga.');
const JUST_A_COLD = say(
  ['化验', '没有', '问题', '，', '是', '感冒', '。', '我', '给', '你', '开', '一些', '药', '。'],
  "The test is fine; it's a cold. I'll give you some medicine.",
  'Hasil tesnya baik, ini flu. Saya resepkan obat.',
);
const WHERE_PAY = say(['谢谢', '医生', '！', '在', '哪儿', '缴费', '？'], 'Thank you, doctor! Where do I pay?', 'Terima kasih, Dok! Bayarnya di mana?');

/**
 * LIFE_CARE_DOCTOR is the life line's hospital scene: finding your way round a hospital, telling the
 * doctor your symptoms, following instructions, paying and collecting medicine. HSK 3 words plus three
 * scene words (缴费, 化验, 药房) the 2025 syllabus does not list.
 */
export const LIFE_CARE_DOCTOR: Unit = {
  id: 'life-care-doctor',
  level: 3,
  title: { en: 'See a doctor', id: 'Ke dokter' },
  scene: {
    en: 'At a hospital: find the right floor, tell the doctor what is wrong, pay and pick up medicine',
    id: 'Di rumah sakit: menemukan lantai yang tepat, menjelaskan keluhan ke dokter, membayar, dan mengambil obat',
  },
  goal: {
    en: 'I can find my way round a hospital, describe my symptoms and follow what the doctor tells me.',
    id: 'Saya bisa menemukan jalan di rumah sakit, menjelaskan gejala, dan mengikuti petunjuk dokter.',
  },
  emblem: '医',
  lessons: [
    {
      id: 'life-care-doctor-l1',
      title: { en: 'Hospital words', id: 'Kata-kata rumah sakit' },
      teaches: ['缴费', '化验', '药房'],
      exercises: [
        {
          kind: K.NewWord,
          word: '缴费',
          example: say(['请', '先', '缴费', '。'], 'Please pay first.', 'Silakan bayar dulu.'),
        },
        { kind: K.ChooseMeaning, word: '缴费', options: ['缴费', '检查', '休息'] },
        {
          kind: K.NewWord,
          word: '化验',
          example: say(['你', '要', '去', '化验', '一下', '。'], 'You need to have a lab test.', 'Kamu perlu tes laboratorium.'),
        },
        {
          kind: K.NewWord,
          word: '药房',
          example: say(['药房', '在', '一', '楼', '。'], 'The pharmacy is on the first floor.', 'Apoteknya di lantai satu.'),
        },
        { kind: K.Listen, word: '化验', options: ['化验', '缴费', '药房'] },
        { kind: K.Match, words: ['缴费', '化验', '药房', '医生', '发烧'] },
        { kind: K.ChooseHanzi, word: '药房', options: ['药房', '缴费', '化验'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'How a Chinese hospital works', id: 'Cara kerja rumah sakit di Tiongkok' },
            body: {
              en: 'Most people go straight to a hospital rather than a family doctor. First you register and get a queue number (the sign says 挂号 guàhào); bring your passport. Many hospitals let you register on your phone. You wait for your number on a screen, see the doctor, pay at the 缴费 window, then collect medicine at the 药房. This unit is for language practice only: for real health problems, ask a doctor, and in an emergency call 120.',
              id: 'Kebanyakan orang langsung ke rumah sakit, bukan ke dokter keluarga. Pertama daftar dan ambil nomor antrean (papannya bertuliskan 挂号 guàhào); bawa paspor. Banyak rumah sakit bisa didaftar lewat ponsel. Tunggu nomormu muncul di layar, temui dokter, bayar di loket 缴费, lalu ambil obat di 药房. Unit ini hanya untuk latihan bahasa: untuk masalah kesehatan sungguhan, tanyakan dokter, dan dalam keadaan darurat telepon 120.',
            },
            example: say(['请问', '，', '在', '哪儿', '拿', '号', '？'], 'Excuse me, where do I get a number?', 'Permisi, ambil nomor antrean di mana?'),
          },
        },
      ],
    },
    {
      id: 'life-care-doctor-l2',
      title: { en: 'Find the right floor', id: 'Mencari lantai yang tepat' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: HOSPITAL_SIGN,
          question: say(['看', '病', '要', '去', '几', '楼', '？'], 'Which floor are the doctors on?', 'Ruang periksa di lantai berapa?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: HOSPITAL_SIGN,
          question: say(['医生', '让', '你', '去', '化验', '，', '你', '去', '几', '楼', '？'], 'The doctor sends you for a lab test. Which floor?', 'Dokter menyuruhmu tes laboratorium. Ke lantai berapa?'),
          answer: 4,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['你', '好', '，', '你', '带', '护照', '了', '吗', '？'], 'Hello, have you brought your passport?', 'Halo, kamu bawa paspor?'),
          options: [
            say(['带', '了', '，', '给', '你', '。'], "Yes, here you are.", 'Bawa, ini.'),
            say(['我', '头', '疼', '。'], 'I have a headache.', 'Saya sakit kepala.'),
            say(['药房', '在', '一', '楼', '。'], 'The pharmacy is on the first floor.', 'Apoteknya di lantai satu.'),
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['请', '二', '十', '七', '号', '到', '五', '号', '门', '看', '病', '。'],
            'Number 27, please go to door 5 to see the doctor.',
            'Nomor 27, silakan ke pintu 5 untuk diperiksa.',
          ),
          question: { en: 'Your number is 27. Where do you go?', id: 'Nomormu 27. Kamu ke mana?' },
          options: [
            { en: 'Door 5, to see the doctor', id: 'Pintu 5, untuk diperiksa' },
            { en: 'The payment window', id: 'Loket pembayaran' },
            { en: 'The third floor for a lab test', id: 'Lantai tiga untuk tes laboratorium' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['请问', '，', '药房', '在', '几', '楼', '？'], 'Excuse me, which floor is the pharmacy on?', 'Permisi, apotek di lantai berapa?'),
          distractors: ['化验', '缴费'],
        },
        {
          kind: K.Spot,
          material: HOSPITAL_SIGN,
          question: say(['你', '想', '缴费', '，', '应该', '看', '哪', '一', '个', '？'], 'You want to pay. Which line should you read?', 'Kamu mau membayar. Baris mana yang harus kamu baca?'),
          answer: 1,
        },
      ],
    },
    {
      id: 'life-care-doctor-l3',
      title: { en: 'Talk to the doctor', id: 'Bicara dengan dokter' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: SIT_DOWN,
          options: [
            { reply: say(['我', '要', '去', '药房', '。'], "I'm going to the pharmacy.", 'Saya mau ke apotek.'), reaction: say(['先', '看', '病', '，', '再', '去', '药房', '。', '你', '怎么', '了', '？'], "See the doctor first, then the pharmacy. What's wrong?", 'Periksa dulu, baru ke apotek. Kenapa?') },
            { reply: FEVER },
            { reply: say(['我', '很', '好', '。'], "I'm fine.", 'Saya baik-baik saja.'), reaction: say(['那', '你', '为什么', '来', '医院', '？'], 'Then why have you come to the hospital?', 'Lalu kenapa datang ke rumah sakit?') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(SIT_DOWN), me(FEVER)],
          prompt: SINCE_WHEN,
          options: [
            { reply: THREE_DAYS },
            { reply: say(['在', '二', '楼', '。'], 'On the second floor.', 'Di lantai dua.'), reaction: say(['我', '是', '问', '，', '你', '发烧', '几', '天', '了', '？'], "I'm asking how many days you've had a fever.", 'Maksud saya, sudah berapa hari demam?') },
            { reply: say(['一', '天', '三', '次', '。'], 'Three times a day.', 'Tiga kali sehari.'), reaction: say(['不', '是', '，', '是', '什么', '时候', '开始', '的', '？'], 'No, when did it start?', 'Bukan, mulai kapan?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(SINCE_WHEN), me(THREE_DAYS)],
          prompt: TEST_FIRST,
          options: [
            { reply: say(['我', '不', '想', '去', '。'], "I don't want to go.", 'Saya tidak mau.'), reaction: say(['化验', '一下', '，', '我', '才', '知道', '是', '什么', '病', '。'], "I need the test to know what it is.", 'Harus tes dulu supaya saya tahu sakit apa.') },
            { reply: say(['我', '在', '哪儿', '吃', '饭', '？'], 'Where can I eat?', 'Di mana saya bisa makan?'), reaction: say(['先', '去', '三', '楼', '化验', '。'], 'Go to the third floor for the test first.', 'Tes dulu di lantai tiga.') },
            { reply: OK_THIRD },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(TEST_FIRST), me(OK_THIRD)],
          prompt: JUST_A_COLD,
          options: [
            { reply: say(['我', '要', '一', '个', '房间', '。'], "I'd like a room.", 'Saya mau satu kamar.'), reaction: say(['这', '里', '是', '医院', '，', '不', '是', '宾馆', '。'], 'This is a hospital, not a hotel.', 'Ini rumah sakit, bukan hotel.') },
            { reply: WHERE_PAY },
            { reply: say(['我', '是', '感冒', '吗', '？', '我', '不', '相信', '。'], "A cold? I don't believe it.", 'Flu? Saya tidak percaya.'), reaction: say(['别', '担心', '，', '多', '休息', '就', '好', '了', '。'], "Don't worry, rest and you'll be fine.", 'Jangan khawatir, banyak istirahat nanti sembuh.') },
          ],
          answer: 1,
        },
        {
          kind: K.Speak,
          sentence: FEVER,
        },
      ],
    },
    {
      id: 'life-care-doctor-l4',
      title: { en: 'Challenge: pay and pick up', id: 'Tantangan: bayar dan ambil obat' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['缴费', '在', '一', '楼', '，', '电梯', '旁边', '。', '缴费', '以后', '去', '药房', '拿', '药', '。'],
            'Payment is on the first floor, next to the lifts. After paying, go to the pharmacy for your medicine.',
            'Pembayaran di lantai satu, di sebelah lift. Setelah bayar, ambil obat di apotek.',
          ),
          question: { en: 'What do you do after paying?', id: 'Setelah membayar, apa yang kamu lakukan?' },
          options: [
            { en: 'Collect the medicine at the pharmacy', id: 'Mengambil obat di apotek' },
            { en: 'Go back to the doctor on the second floor', id: 'Kembali ke dokter di lantai dua' },
            { en: 'Have another lab test', id: 'Tes laboratorium lagi' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['一共', '八', '十', '六', '块', '。', '你', '用', '手机', '吗', '？'], 'That is 86 yuan in total. Paying by phone?', 'Totalnya 86 yuan. Bayar pakai ponsel?'),
          options: [
            { reply: say(['对', '，', '用', '手机', '。'], 'Yes, by phone.', 'Ya, pakai ponsel.') },
            { reply: say(['我', '发烧', '三', '天', '了', '。'], "I've had a fever for three days.", 'Saya sudah demam tiga hari.'), reaction: say(['我', '知道', '，', '你', '怎么', '缴费', '？'], 'I know. How would you like to pay?', 'Saya tahu. Mau bayar pakai apa?') },
            { reply: say(['药房', '在', '哪儿', '？'], 'Where is the pharmacy?', 'Apoteknya di mana?'), reaction: say(['先', '缴费', '，', '再', '去', '药房', '。'], 'Pay first, then go to the pharmacy.', 'Bayar dulu, baru ke apotek.') },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: DOCTOR_NOTE,
          question: say(['药', '什么', '时候', '吃', '？'], 'When do you take the medicine?', 'Kapan obatnya diminum?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: DOCTOR_NOTE,
          question: say(['朋友', '请', '你', '喝', '冰', '可乐', '，', '你', '应该', '看', '哪', '一', '个', '？'], 'A friend offers you an iced drink. Which line should you read?', 'Teman menawarkan minuman dingin. Baris mana yang harus kamu baca?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: DOCTOR_NOTE,
          question: say(['三', '天', '以后', '还', '发烧', '，', '怎么', '办', '？'], 'Still feverish after three days. What should you do?', 'Masih demam setelah tiga hari. Harus bagaimana?'),
          answer: 3,
        },
        {
          kind: K.Build,
          sentence: say(['我', '发烧', '，', '头', '疼', '，', '嗓子', '也', '疼', '。'], 'I have a fever and a headache, and my throat hurts too.', 'Saya demam, sakit kepala, dan tenggorokan juga sakit.'),
          distractors: ['缴费', '药房'],
        },
        {
          kind: K.Speak,
          sentence: WHERE_PAY,
        },
      ],
    },
  ],
};
