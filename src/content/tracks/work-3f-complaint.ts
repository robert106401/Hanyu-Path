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

/** CARD is the warranty card that comes with every car the company sells. */
const CARD: Material = {
  kind: MaterialKind.Notice,
  title: say(['电动车', '质保', '卡'], 'Electric car warranty card', 'Kartu garansi mobil listrik'),
  rows: [
    { words: say(['质保', '三', '年'], 'Three-year warranty', 'Garansi tiga tahun'), side: '3' },
    { words: say(['十', '万', '公里', '以内'], 'Up to 100,000 km', 'Sampai 100.000 km'), side: '100.000 km' },
    { words: say(['质保', '以内', '免费', '修理'], 'Free repairs under warranty', 'Perbaikan gratis selama garansi') },
    { words: say(['售后', '电话'], 'After-sales hotline', 'Telepon layanan purnajual'), side: '1500-818' },
  ],
};

const ANGRY = say(
  ['我', '上', '个', '月', '刚', '买', '的', '车', '，', '今天', '又', '开', '不', '了', '了', '！', '你们', '的', '车', '是', '怎么', '做', '的', '？'],
  "I only bought this car last month and today it won't go again! How do you people make your cars?",
  'Mobil ini baru saya beli bulan lalu, hari ini mogok lagi! Bagaimana sih kalian membuat mobil?',
);
const SORRY = say(
  ['真', '对不起', '，', '让', '您', '着急', '了', '。', '您', '别', '担心', '，', '能', '说', '一下', '是', '什么', '情况', '吗', '？'],
  "I'm so sorry this has worried you. Please don't worry, could you tell me what's happening?",
  'Mohon maaf sekali sudah membuat Bapak cemas. Jangan khawatir, bisa ceritakan bagaimana kejadiannya?',
);
const WHAT_HAPPENED = say(
  ['早上', '电', '是', '满', '的', '，', '可是', '车', '一直', '不', '动', '，', '上', '个', '星期', '也', '是', '这样', '。'],
  "This morning it was fully charged, but the car just won't move. Last week it was the same.",
  'Pagi ini baterainya penuh, tapi mobilnya tidak mau jalan. Minggu lalu juga begitu.',
);
const PLAN = say(
  ['您', '的', '车', '还', '在', '质保', '以内', '，', '修理', '是', '免费', '的', '。', '明天', '上午', '十', '点', '，', '售后', '的', '师傅', '上门', '帮', '您', '看', '，', '可以', '吗', '？'],
  "Your car is still under warranty, so the repair is free. Tomorrow at ten an after-sales technician can come to you. Is that OK?",
  'Mobil Bapak masih dalam garansi, jadi perbaikannya gratis. Besok jam sepuluh teknisi purnajual datang ke tempat Bapak, bisa?',
);
const NOT_AGAIN = say(
  ['好', '吧', '。', '可是', '如果', '修', '好', '了', '以后', '又', '坏', '了', '呢', '？'],
  'All right. But what if it breaks again after it is fixed?',
  'Baiklah. Tapi kalau setelah diperbaiki rusak lagi bagaimana?',
);
const PROMISE = say(
  ['如果', '还', '有', '问题', '，', '我们', '给', '您', '换', '一', '辆', '车', '。', '修', '好', '以后', '我', '再', '给', '您', '打', '电话', '。'],
  "If there's still a problem, we'll swap the car for you. After the repair I'll call you again.",
  'Kalau masih bermasalah, kami ganti mobilnya. Setelah diperbaiki saya telepon Bapak lagi.',
);

/**
 * WORK_3F_COMPLAINT is floor 3, unit 7 of the work line. An angry customer calls: his new car will
 * not move. Dewi apologises first, gets the facts, checks the warranty, books a home visit with a
 * time, promises what happens if it fails again, and calls back once it is fixed.
 * Scene words: 售后, 质保. All text is original.
 */
export const WORK_3F_COMPLAINT: Unit = {
  id: 'work-3f-complaint',
  level: 4,
  title: { en: 'Handle a complaint', id: 'Menangani keluhan' },
  scene: {
    en: 'An angry customer calls about his new car: Dewi apologises, finds out what happened and arranges a repair',
    id: 'Pelanggan yang marah menelepon soal mobil barunya: Dewi minta maaf, mencari tahu kejadiannya dan mengatur perbaikan',
  },
  goal: {
    en: 'I can deal with an angry customer: apologise, find out what happened, offer a clear fix with a time, and follow up.',
    id: 'Saya bisa menghadapi pelanggan yang marah: minta maaf, mencari tahu kejadiannya, menawarkan solusi dengan waktu yang jelas, dan menindaklanjuti.',
  },
  emblem: '解',
  lessons: [
    {
      id: 'work-3f-complaint-l1',
      title: { en: 'Warranty and after-sales', id: 'Garansi dan purnajual' },
      teaches: ['售后', '质保'],
      exercises: [
        {
          kind: K.NewWord,
          word: '质保',
          example: say(['我们', '的', '电动车', '质保', '三', '年', '。'], 'Our electric cars have a three-year warranty.', 'Mobil listrik kami bergaransi tiga tahun.'),
        },
        {
          kind: K.NewWord,
          word: '售后',
          example: say(['车', '有', '问题', '，', '可以', '打', '售后', '电话', '。'], 'If the car has a problem, you can call after-sales.', 'Kalau mobilnya bermasalah, bisa telepon layanan purnajual.'),
        },
        { kind: K.ChooseMeaning, word: '质保', options: ['质保', '质量', '保护'] },
        { kind: K.Listen, word: '售后', options: ['售后', '以后', '最后'] },
        { kind: K.Match, words: ['售后', '质保', '修理', '免费', '道歉'] },
        {
          kind: K.Build,
          sentence: say(['质保', '以内', '修理', '是', '免费', '的', '。'], 'Repairs are free under warranty.', 'Perbaikan selama garansi gratis.'),
          distractors: ['售后', '贵'],
        },
      ],
    },
    {
      id: 'work-3f-complaint-l2',
      title: { en: 'Read the warranty card', id: 'Baca kartu garansi' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: CARD,
          question: say(['质保', '几', '年', '？'], 'How many years is the warranty?', 'Garansinya berapa tahun?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: CARD,
          question: say(['车', '坏', '了', '，', '可以', '打', '哪', '个', '电话', '？'], 'The car has broken down. Which number can you call?', 'Mobilnya rusak. Nomor mana yang bisa ditelepon?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Customer,
          audio: say(
            ['你', '好', '，', '我', '的', '车', '开', '了', '两', '万', '公里', '，', '最近', '空调', '不', '冷', '了', '，', '请', '给', '我', '回', '个', '电话', '。'],
            "Hello, my car has done 20,000 km and lately the air conditioning isn't cold any more. Please call me back.",
            'Halo, mobil saya sudah jalan 20.000 km, akhir-akhir ini AC-nya tidak dingin lagi. Tolong telepon saya balik.',
          ),
          question: { en: "What's wrong with the car?", id: 'Mobilnya kenapa?' },
          options: [
            { en: "The air conditioning isn't cold any more", id: 'AC-nya tidak dingin lagi' },
            { en: "It won't start", id: 'Tidak bisa dinyalakan' },
            { en: 'It has done 200,000 km', id: 'Sudah jalan 200.000 km' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: CARD,
          question: say(['这', '辆', '车', '开', '了', '两', '万', '公里', '，', '还', '在', '质保', '以内', '吗', '？', '看', '哪', '一', '行', '？'], 'This car has done 20,000 km. Is it still under warranty? Which line tells you?', 'Mobil ini sudah 20.000 km. Masih bergaransi? Lihat baris mana?'),
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Feelings first, then the facts', id: 'Perasaan dulu, baru fakta' },
            body: {
              en: 'An angry customer first needs to feel heard: apologise for the trouble (真对不起，让您着急了) before you ask anything, and never argue about whose fault it is. Then get the facts, offer a concrete fix with a time (明天上午十点), and say what happens if it fails again. The step Chinese customers notice most is the follow-up call once it is fixed.',
              id: 'Pelanggan yang marah perlu merasa didengar dulu: minta maaf atas ketidaknyamanannya (真对不起，让您着急了) sebelum bertanya apa pun, dan jangan berdebat soal siapa yang salah. Lalu cari faktanya, tawarkan solusi nyata dengan waktu (明天上午十点), dan jelaskan apa yang terjadi kalau rusak lagi. Langkah yang paling diperhatikan pelanggan Tionghoa adalah telepon tindak lanjut setelah selesai diperbaiki.',
            },
            example: say(['真', '对不起', '，', '您', '先', '别', '着急', '。'], "I'm really sorry. Please don't worry.", 'Mohon maaf sekali. Jangan khawatir dulu.'),
          },
        },
      ],
    },
    {
      id: 'work-3f-complaint-l3',
      title: { en: 'Calm the caller', id: 'Menenangkan penelepon' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: ANGRY,
          options: [
            { reply: SORRY },
            {
              reply: say(['这', '不', '是', '我', '的', '问题', '。'], 'This is not my problem.', 'Ini bukan masalah saya.'),
              reaction: say(['你', '是', '这', '个', '公司', '的', '人', '，', '怎么', '不', '是', '你', '的', '问题', '？'], "You work for this company. How is it not your problem?", 'Kamu orang perusahaan ini, bagaimana bukan masalahmu?'),
            },
            {
              reply: say(['您', '是', '不', '是', '不', '会', '开', '？'], "Maybe you don't know how to drive it?", 'Jangan-jangan Bapak tidak bisa menyetirnya?'),
              reaction: say(['你', '说', '什么', '？', '我', '开', '了', '二', '十', '年', '车', '了', '！'], "What did you say? I've been driving for twenty years!", 'Apa katamu? Saya sudah menyetir dua puluh tahun!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [they(ANGRY), me(SORRY)],
          prompt: WHAT_HAPPENED,
          options: [
            { reply: PLAN },
            {
              reply: say(['那', '您', '再', '买', '一', '辆', '新', '的', '吧', '。'], 'Then buy a new one.', 'Kalau begitu beli yang baru saja.'),
              reaction: say(['我', '才', '买', '了', '一', '个', '月', '！', '你', '这', '是', '什么', '态度', '？'], "I bought it only a month ago! What kind of attitude is that?", 'Saya baru beli sebulan! Sikap apa ini?'),
            },
            {
              reply: say(['我', '不', '知道', '，', '您', '自己', '去', '修', '吧', '。'], "I don't know. Go and get it fixed yourself.", 'Saya tidak tahu, Bapak perbaiki sendiri saja.'),
              reaction: say(['我', '要', '找', '你们', '经理', '！'], 'I want to speak to your manager!', 'Saya mau bicara dengan manajer kalian!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [they(WHAT_HAPPENED), me(PLAN)],
          prompt: NOT_AGAIN,
          options: [
            { reply: PROMISE },
            {
              reply: say(['不', '会', '的', '，', '我们', '的', '车', '从来', '不', '坏', '。'], "It won't. Our cars never break down.", 'Tidak akan, mobil kami tidak pernah rusak.'),
              reaction: say(['从来', '不', '坏', '？', '那', '我', '的', '车', '是', '怎么', '了', '？'], "Never break down? Then what's wrong with mine?", 'Tidak pernah rusak? Lalu mobil saya kenapa?'),
            },
            {
              reply: say(['那', '就', '再', '打', '电话', '吧', '。'], 'Then just call again.', 'Ya telepon lagi saja.'),
              reaction: say(['又', '打', '电话', '？', '我', '没有', '那么', '多', '时间', '。'], 'Call again? I do not have that much time.', 'Telepon lagi? Saya tidak punya waktu sebanyak itu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Customer,
          prompt: say(['好', '，', '那', '明天', '上午', '十', '点', '，', '我', '在', '家', '等', '。'], "OK then, tomorrow at ten. I'll wait at home.", 'Oke, besok jam sepuluh, saya tunggu di rumah.'),
          options: [
            say(['好', '的', '，', '谢谢', '您', '的', '理解', '。', '师傅', '到', '以前', '会', '给', '您', '打', '电话', '。'], "Thank you for understanding. The technician will call you before he arrives.", 'Baik, terima kasih atas pengertiannya. Teknisi akan menelepon sebelum datang.'),
            say(['您', '别', '再', '打', '电话', '了', '。'], "Please don't call again.", 'Bapak jangan telepon lagi ya.'),
            say(['质保', '三', '年', '。'], 'The warranty is three years.', 'Garansinya tiga tahun.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: SORRY },
      ],
    },
    {
      id: 'work-3f-complaint-l4',
      title: { en: 'Challenge: the follow-up call', id: 'Tantangan: telepon tindak lanjut' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: say(['喂', '，', '哪', '位', '？'], 'Hello, who is this?', 'Halo, dengan siapa?'),
          options: [
            { reply: say(['您', '好', '，', '我', '是', '售后', '的', '黛薇', '。', '昨天', '师傅', '修', '了', '您', '的', '车', '，', '现在', '开', '得', '怎么样', '？'], "Hello, this is Dewi from after-sales. The technician fixed your car yesterday. How is it driving now?", 'Halo, saya Dewi dari layanan purnajual. Kemarin teknisi memperbaiki mobil Bapak, sekarang bagaimana?') },
            {
              reply: say(['您', '的', '车', '修', '好', '了', '，', '再见', '。'], 'Your car is fixed. Goodbye.', 'Mobil Bapak sudah diperbaiki. Sampai jumpa.'),
              reaction: say(['等', '一下', '，', '你', '是', '谁', '啊', '？'], 'Wait, who are you?', 'Tunggu, kamu siapa?'),
            },
            {
              reply: say(['您', '还', '生气', '吗', '？'], 'Are you still angry?', 'Bapak masih marah?'),
              reaction: say(['你', '是', '谁', '？', '先', '说', '你', '是', '哪', '个', '公司', '的', '。'], 'Who are you? First say which company you are from.', 'Kamu siapa? Sebutkan dulu dari perusahaan mana.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: say(['现在', '没有', '问题', '了', '，', '师傅', '很', '认真', '。', '谢谢', '你', '还', '打', '电话', '问', '。'], 'No problems now. The technician was very thorough. Thanks for calling to check.', 'Sekarang tidak masalah, teknisinya teliti sekali. Terima kasih sudah menelepon menanyakan.'),
          options: [
            { reply: say(['不', '客气', '。', '以后', '有', '问题', '，', '您', '可以', '直接', '打', '售后', '电话', '。'], "You're welcome. If anything comes up, you can call after-sales directly.", 'Sama-sama. Kalau nanti ada masalah, Bapak bisa langsung telepon purnajual.') },
            {
              reply: say(['那', '您', '再', '买', '一', '辆', '吧', '。'], 'Then buy another one.', 'Kalau begitu beli satu lagi.'),
              reaction: say(['一', '辆', '就', '够', '了', '，', '谢谢', '。'], 'One is enough, thanks.', 'Satu sudah cukup, terima kasih.'),
            },
            {
              reply: say(['是', '的', '，', '是', '您', '自己', '的', '问题', '。'], 'Yes, it was your own fault.', 'Ya, itu salah Bapak sendiri.'),
              reaction: say(['你', '怎么', '这么', '说话', '？'], 'How can you talk like that?', 'Kok bicaranya begitu?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: CARD,
          question: say(['质保', '以内', '修理', '要', '钱', '吗', '？', '看', '哪', '一', '行', '？'], 'Do repairs cost money under warranty? Which line tells you?', 'Perbaikan selama garansi bayar tidak? Lihat baris mana?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['真', '对不起', '，', '让', '您', '着急', '了', '。'], "I'm really sorry you've had this worry.", 'Mohon maaf sudah membuat Bapak cemas.'),
          distractors: ['质保', '免费'],
        },
        { kind: K.Speak, sentence: PROMISE },
      ],
    },
  ],
};
