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

/** SIGN is the wayfinding board in the hotel lobby. */
const SIGN: Material = {
  kind: MaterialKind.Directory,
  title: say(['酒店', '服务'], 'Hotel services', 'Layanan hotel'),
  rows: [
    { words: say(['泳池'], 'Swimming pool', 'Kolam renang'), side: '1F · 7:00–21:00' },
    { words: say(['健身房'], 'Gym', 'Pusat kebugaran'), side: '2F · 24h' },
    { words: say(['早餐', '餐厅'], 'Breakfast restaurant', 'Restoran sarapan'), side: '1F · 6:30–10:30' },
    { words: say(['去', '机场', '的', '车'], 'Airport car', 'Mobil ke bandara'), side: '6:00–22:00' },
  ],
};

/** SIGHTS is the card of nearby sights the front desk hands out. */
const SIGHTS: Material = {
  kind: MaterialKind.Notice,
  title: say(['附近', '的', '景点'], 'Sights nearby', 'Tempat wisata terdekat'),
  rows: [
    { words: say(['海神庙', '，', '看', '太阳', '下', '山'], 'Tanah Lot, watch the sunset', 'Tanah Lot, melihat matahari terbenam'), side: '20 km · 40 min' },
    { words: say(['海', '边', '，', '可以', '游泳'], 'The beach, good for swimming', 'Pantai, bisa berenang'), side: '300 m' },
    { words: say(['市场', '，', '买', '礼物'], 'The market, for gifts', 'Pasar, untuk oleh-oleh'), side: '2 km' },
    { words: say(['进', '寺庙', '要', '穿', '纱笼'], 'Wear a sarong to enter a temple', 'Masuk pura wajib memakai sarung'), side: '!' },
  ],
};

const POOL_Q = say(
  ['请问', '泳池', '在', '哪儿', '？', '几', '点', '关', '门', '？'],
  'Excuse me, where is the pool? What time does it close?',
  'Permisi, kolam renangnya di mana? Tutup jam berapa?',
);
const POOL_A = say(
  ['泳池', '在', '一', '楼', '，', '从', '这儿', '一直', '往', '前', '走', '就', '到', '了', '，', '晚上', '九', '点', '关', '门', '。'],
  "The pool is on the ground floor, straight ahead from here. It closes at nine in the evening.",
  'Kolam renangnya di lantai satu, lurus saja dari sini. Tutup jam sembilan malam.',
);
const FUN_Q = say(
  ['附近', '有', '什么', '好玩儿', '的', '地方', '？'],
  'Is there anywhere fun nearby?',
  'Ada tempat yang seru di dekat sini?',
);
const FUN_A = say(
  ['我', '建议', '您', '去', '海神庙', '，', '下午', '去', '可以', '看', '太阳', '下', '山', '，', '特别', '美', '。'],
  "I'd suggest Tanah Lot. Go in the afternoon and you can watch the sunset; it's really beautiful.",
  'Saya sarankan ke Tanah Lot. Kalau sore, bisa melihat matahari terbenam, indah sekali.',
);
const HOW_FAR = say(
  ['离', '这儿', '多', '远', '？', '要', '多', '长', '时间', '？'],
  'How far is it from here? How long does it take?',
  'Seberapa jauh dari sini? Berapa lama?',
);
const FAR_A = say(
  ['二', '十', '公里', '左右', '，', '开车', '四', '十', '分钟', '。', '下午', '常常', '堵车', '，', '最好', '三', '点', '出发', '。'],
  "About twenty kilometres, forty minutes by car. There's often traffic in the afternoon, so it's best to leave at three.",
  'Sekitar dua puluh kilometer, empat puluh menit naik mobil. Sore hari sering macet, sebaiknya berangkat jam tiga.',
);
const SARONG = say(
  ['进', '寺庙', '要', '穿', '纱笼', '，', '门口', '可以', '借', '。'],
  'You need to wear a sarong to enter the temple. You can borrow one at the gate.',
  'Masuk pura harus memakai sarung, bisa pinjam di pintu masuk.',
);

/**
 * WORK_C_HOTEL is the second unit of the work line's role pack C. Putu shows Chinese guests round
 * the hotel (pool, gym, breakfast, the airport car), recommends Tanah Lot for the sunset, answers
 * "how far, how long" in minutes with the afternoon traffic in mind, and explains the temple sarong.
 * Scene words: 泳池, 寺庙, 纱笼; name: 海神庙. All text is original.
 */
export const WORK_C_HOTEL: Unit = {
  id: 'work-c-hotel',
  level: 4,
  title: { en: 'Show guests the hotel', id: 'Memperkenalkan hotel' },
  scene: {
    en: 'Putu tells Chinese guests about the pool, breakfast and the airport car, and suggests a temple for the sunset',
    id: 'Putu menjelaskan kolam renang, sarapan dan mobil bandara kepada tamu Tiongkok, dan menyarankan pura untuk melihat matahari terbenam',
  },
  goal: {
    en: 'I can show guests the hotel, recommend a nearby sight, say how far it is and how long it takes, and explain what to wear at a temple.',
    id: 'Saya bisa memperkenalkan hotel kepada tamu, menyarankan tempat wisata terdekat, menjelaskan jarak dan lama perjalanan, dan pakaian untuk masuk pura.',
  },
  emblem: '游',
  lessons: [
    {
      id: 'work-c-hotel-l1',
      title: { en: 'Pool, temple and sarong', id: 'Kolam, pura dan sarung' },
      teaches: ['泳池', '寺庙', '纱笼', '海神庙'],
      exercises: [
        {
          kind: K.NewWord,
          word: '泳池',
          example: say(['泳池', '早上', '七', '点', '开', '门', '，', '晚上', '九', '点', '关', '门', '。'], 'The pool opens at seven in the morning and closes at nine at night.', 'Kolam renang buka jam tujuh pagi dan tutup jam sembilan malam.'),
        },
        {
          kind: K.NewWord,
          word: '寺庙',
          example: say(['巴厘岛', '有', '很', '多', '寺庙', '。'], 'Bali has a great many temples.', 'Bali punya banyak sekali pura.'),
        },
        {
          kind: K.NewWord,
          word: '纱笼',
          example: SARONG,
        },
        {
          kind: K.NewWord,
          word: '海神庙',
          example: say(['海神庙', '在', '海', '边', '，', '是', '看', '太阳', '下', '山', '最', '好', '的', '地方', '。'], 'Tanah Lot is by the sea, the best place to watch the sunset.', 'Tanah Lot ada di tepi laut, tempat terbaik melihat matahari terbenam.'),
        },
        { kind: K.ChooseMeaning, word: '纱笼', options: ['纱笼', '短裤', '衬衫'] },
        { kind: K.Listen, word: '泳池', options: ['泳池', '寺庙', '海神庙'] },
        { kind: K.Match, words: ['泳池', '寺庙', '纱笼', '海神庙', '健身房'] },
        {
          kind: K.Build,
          sentence: say(['进', '寺庙', '要', '穿', '纱笼', '。'], 'You must wear a sarong to enter a temple.', 'Masuk pura harus memakai sarung.'),
          distractors: ['泳池', '短裤'],
        },
      ],
    },
    {
      id: 'work-c-hotel-l2',
      title: { en: 'Signs and sights', id: 'Papan petunjuk dan tempat wisata' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: SIGN,
          question: say(['客人', '晚上', '十', '一', '点', '还', '想', '运动', '，', '可以', '去', '哪儿', '？'], 'A guest still wants to exercise at eleven at night. Where can he go?', 'Tamu masih ingin berolahraga jam sebelas malam. Bisa ke mana?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: SIGHTS,
          question: say(['客人', '想', '看', '太阳', '下', '山', '，', '去', '哪儿', '？'], 'A guest wants to watch the sunset. Where should she go?', 'Tamu ingin melihat matahari terbenam. Ke mana?'),
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Tourist,
          audio: say(
            ['你', '好', '，', '我', '是', '五', '一', '八', '的', '客人', '。', '我们', '明天', '下午', '想', '去', '海神庙', '，', '能', '帮', '我们', '叫', '一', '辆', '车', '吗', '？', '一共', '四', '个', '人', '。'],
            "Hello, I'm the guest in 518. We'd like to go to Tanah Lot tomorrow afternoon. Could you get us a car? There are four of us.",
            'Halo, saya tamu kamar 518. Besok sore kami mau ke Tanah Lot, bisa tolong pesankan mobil? Kami berempat.',
          ),
          question: { en: 'What does the guest in 518 want?', id: 'Apa yang diinginkan tamu kamar 518?' },
          options: [
            { en: 'A car for four to Tanah Lot tomorrow afternoon', id: 'Mobil untuk empat orang ke Tanah Lot besok sore' },
            { en: 'Four tickets for Tanah Lot this evening', id: 'Empat tiket ke Tanah Lot malam ini' },
            { en: 'A car to the airport tomorrow morning', id: 'Mobil ke bandara besok pagi' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: SIGHTS,
          question: say(['客人', '想', '穿', '短裤', '去', '寺庙', '，', '看', '哪', '一', '行', '？'], 'A guest wants to visit a temple in shorts. Which line should you show her?', 'Tamu ingin ke pura memakai celana pendek. Tunjukkan baris mana?'),
          answer: 3,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Temple manners, in minutes not kilometres', id: 'Tata krama pura, dalam menit bukan kilometer' },
            body: {
              en: 'Balinese temples ask visitors to wear a sarong and sash (most big temples lend them at the gate), not to step on the small offerings on the ground, and not to climb shrines for photos; say it as a kind tip, not a rule (最好…). Many Chinese guests travel with a guide on a tight plan, so when they ask 多远, answer in time by car (开车四十分钟) and warn them about the afternoon traffic (下午常常堵车). Sunset spots like Tanah Lot fill up: suggest leaving early.',
              id: 'Pura di Bali meminta pengunjung memakai sarung dan selendang (pura besar biasanya meminjamkannya di pintu masuk), tidak menginjak canang di tanah, dan tidak memanjat bangunan suci untuk berfoto; sampaikan sebagai saran ramah, bukan aturan (最好…). Banyak tamu Tionghoa bepergian dengan pemandu dan jadwal padat, jadi saat mereka bertanya 多远, jawab dengan waktu tempuh (开车四十分钟) dan ingatkan soal macet sore hari (下午常常堵车). Tempat melihat matahari terbenam seperti Tanah Lot cepat ramai: sarankan berangkat lebih awal.',
            },
            example: say(['最好', '三', '点', '出发', '，', '下午', '常常', '堵车', '。'], "Best to leave at three; there's often traffic in the afternoon.", 'Sebaiknya berangkat jam tiga, sore sering macet.'),
          },
        },
      ],
    },
    {
      id: 'work-c-hotel-l3',
      title: { en: 'How far, how long', id: 'Seberapa jauh, berapa lama' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [],
          prompt: POOL_Q,
          options: [
            { reply: POOL_A },
            {
              reply: say(['泳池', '很', '大', '，', '您', '自己', '找', '一下', '吧', '。'], "The pool is big, have a look for it yourself.", 'Kolamnya besar, silakan cari sendiri.'),
              reaction: say(['我', '是', '问', '在', '哪儿', '，', '你', '告诉', '我', '就', '行', '了', '。'], "I'm asking where it is. Just tell me.", 'Saya tanya di mana, kasih tahu saja.'),
            },
            {
              reply: say(['现在', '太', '晚', '了', '，', '明天', '再', '去', '吧', '。'], "It's too late now, go tomorrow.", 'Sekarang sudah terlalu malam, besok saja.'),
              reaction: say(['现在', '才', '下午', '四', '点', '啊', '！'], "It's only four in the afternoon!", 'Sekarang baru jam empat sore!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [],
          prompt: FUN_Q,
          options: [
            { reply: FUN_A },
            {
              reply: say(['我', '不', '知道', '，', '您', '上网', '看', '一下', '吧', '。'], "I don't know. Look it up online.", 'Saya tidak tahu, cari saja di internet.'),
              reaction: say(['你', '是', '巴厘岛', '人', '，', '你', '最', '清楚', '啊', '。'], "You're from Bali, you know best.", 'Kamu orang Bali, kamu yang paling tahu.'),
            },
            {
              reply: say(['都', '不', '好玩儿', '，', '您', '在', '酒店', '休息', '吧', '。'], "Nothing's fun. Just rest at the hotel.", 'Tidak ada yang seru, istirahat saja di hotel.'),
              reaction: say(['我们', '来', '巴厘岛', '不', '是', '为了', '睡觉', '的', '！'], "We didn't come to Bali to sleep!", 'Kami ke Bali bukan untuk tidur!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [they(FUN_Q), me(FUN_A)],
          prompt: HOW_FAR,
          options: [
            { reply: FAR_A },
            {
              reply: say(['不', '远', '，', '走路', '就', '能', '到', '。'], "Not far, you can walk there.", 'Tidak jauh, jalan kaki saja sampai.'),
              reaction: say(['真', '的', '吗', '？', '地图', '上', '有', '二', '十', '公里', '啊', '。'], 'Really? The map says twenty kilometres.', 'Masa? Di peta dua puluh kilometer.'),
            },
            {
              reply: say(['很', '远', '，', '您', '别', '去', '了', '。'], "It's far, don't bother going.", 'Jauh, tidak usah pergi.'),
              reaction: say(['可是', '我们', '就是', '为了', '海神庙', '来', '的', '。'], 'But Tanah Lot is the reason we came.', 'Tapi kami datang justru untuk Tanah Lot.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [they(HOW_FAR), me(FAR_A)],
          prompt: say(['我', '穿', '短裤', '可以', '进', '寺庙', '吗', '？'], 'Can I go into the temple in shorts?', 'Boleh masuk pura pakai celana pendek?'),
          options: [
            { reply: SARONG },
            {
              reply: say(['可以', '，', '穿', '什么', '都', '行', '。'], 'Sure, wear whatever you like.', 'Boleh, pakai apa saja.'),
              reaction: say(['可是', '我', '朋友', '说', '要', '穿', '纱笼', '，', '是', '不', '是', '？'], 'But my friend said you need a sarong, right?', 'Tapi teman saya bilang harus pakai sarung, kan?'),
            },
            {
              reply: say(['不', '行', '，', '您', '不', '能', '去', '。'], "No, you can't go.", 'Tidak boleh, Anda tidak bisa ke sana.'),
              reaction: say(['为什么', '不', '能', '去', '？', '那', '我', '该', '穿', '什么', '？'], "Why can't I go? Then what should I wear?", 'Kenapa tidak boleh? Lalu saya harus pakai apa?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Tourist,
          prompt: say(['明天', '早上', '我们', '去', '机场', '，', '酒店', '有', '车', '吗', '？'], "We're going to the airport tomorrow morning. Does the hotel have a car?", 'Besok pagi kami ke bandara. Hotel punya mobil?'),
          options: [
            say(['有', '，', '酒店', '的', '车', '免费', '送', '您', '去', '机场', '，', '您', '几', '点', '的', '飞机', '？'], 'Yes, the hotel car takes you to the airport for free. What time is your flight?', 'Ada, mobil hotel mengantar ke bandara gratis. Pesawat Bapak jam berapa?'),
            say(['您', '走路', '去', '机场', '吧', '。'], 'Walk to the airport.', 'Jalan kaki saja ke bandara.'),
            say(['泳池', '在', '一', '楼', '。'], 'The pool is on the ground floor.', 'Kolam renang di lantai satu.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: FAR_A },
      ],
    },
    {
      id: 'work-c-hotel-l4',
      title: { en: 'Challenge: plan a guest’s day', id: 'Tantangan: atur hari tamu' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: GROUP,
          messages: [
            {
              from: Character.Staff,
              sentence: say(['明天', '早上', '六', '点', '去', '机场', '的', '车', '还', '有', '座位', '吗', '？'], 'Are there still seats on the six o’clock airport car tomorrow?', 'Mobil bandara jam enam besok pagi masih ada kursi?'),
            },
          ],
          reply: say(['还', '有', '三', '个', '。'], 'Three left.', 'Masih ada tiga.'),
          distractors: ['没有', '泳池'],
        },
        {
          kind: K.Spot,
          material: SIGN,
          question: say(['客人', '要', '去', '机场', '，', '看', '哪', '一', '行', '？'], 'A guest needs to get to the airport. Which line tells you?', 'Tamu perlu ke bandara. Lihat baris mana?'),
          answer: 3,
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [],
          prompt: say(['从', '海神庙', '回来', '，', '晚上', '还', '能', '游泳', '吗', '？'], 'When we get back from Tanah Lot, can we still swim in the evening?', 'Setelah pulang dari Tanah Lot, malamnya masih bisa berenang?'),
          options: [
            { reply: say(['泳池', '九', '点', '关', '门', '，', '您', '八', '点', '以前', '回来', '就', '可以', '。'], 'The pool closes at nine; if you are back before eight, you can.', 'Kolam tutup jam sembilan, kalau kembali sebelum jam delapan masih bisa.') },
            {
              reply: say(['泳池', '一直', '开', '着', '。'], 'The pool is always open.', 'Kolamnya selalu buka.'),
              reaction: say(['真', '的', '？', '可是', '牌子', '上', '写', '的', '是', '九', '点', '关', '门', '。'], 'Really? The sign says it closes at nine.', 'Masa? Di papan tertulis tutup jam sembilan.'),
            },
            {
              reply: say(['您', '去', '海', '边', '游泳', '吧', '，', '晚上', '没有', '人', '。'], 'Swim in the sea, there is nobody there at night.', 'Berenang di laut saja, malam tidak ada orang.'),
              reaction: say(['晚上', '去', '海', '里', '游泳', '？', '那', '太', '不', '安全', '了', '！'], 'Swim in the sea at night? That’s not safe at all!', 'Berenang di laut malam-malam? Itu sangat tidak aman!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['开车', '四', '十', '分钟', '，', '最好', '三', '点', '出发', '。'], "Forty minutes by car; best to leave at three.", 'Empat puluh menit naik mobil, sebaiknya berangkat jam tiga.'),
          distractors: ['走路', '公里'],
        },
        { kind: K.Speak, sentence: SARONG },
      ],
    },
  ],
};
