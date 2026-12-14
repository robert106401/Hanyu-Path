import { Character, ExerciseKind as K, MaterialKind, OverhearSetting, type ChatLine, type Material, type Sentence, type Token, type Unit } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({
  tokens,
  gloss: { en, id },
});
const they = (sentence: Sentence): ChatLine => ({ mine: false, sentence });
const me = (sentence: Sentence): ChatLine => ({ mine: true, sentence });

/** REPAIR_FORM is the made-up repair request the learner sends from the building's app. */
const REPAIR_FORM: Material = {
  kind: MaterialKind.Screen,
  title: say(['报修'], 'Repair request', 'Permintaan perbaikan'),
  rows: [
    { words: say(['房间', '号'], 'Flat number', 'Nomor unit'), side: '1203' },
    {
      words: say(['洗澡', '的', '时候', '没有', '热', '水'], 'No hot water in the shower', 'Tidak ada air panas saat mandi'),
      side: '!',
    },
    {
      words: say(['明天', '下午', '两', '点', '到', '四', '点'], 'Tomorrow, 2 to 4 pm', 'Besok, pukul 14.00–16.00'),
      side: '14–16',
    },
    {
      words: say(['来', '以前', '，', '请', '先', '打电话'], 'Please call before you come', 'Mohon telepon dulu sebelum datang'),
      side: '☎',
    },
  ],
};

// The phone call in lesson 3, line by line, so later turns can show what was said before.
const HELLO = say(['你好', '！', '这里', '是', '报修', '电话', '，', '请问', '有', '什么', '事', '？'], 'Hello, repair line. How can I help?', 'Halo, layanan perbaikan. Ada yang bisa dibantu?');
const NO_HOT = say(['你好', '，', '我', '家', '洗澡', '的', '时候', '没有', '热', '水', '。'], "Hello, there's no hot water in my shower.", 'Halo, di rumah saya tidak ada air panas waktu mandi.');
const SINCE = say(['从', '什么', '时候', '开始', '的', '？'], 'Since when?', 'Sejak kapan?');
const LAST_NIGHT = say(['昨天', '晚上', '开始', '的', '。'], 'Since last night.', 'Sejak tadi malam.');
const WHICH_FLAT = say(['好', '，', '您', '住', '几', '号', '楼', '？', '房间', '号', '是', '多少', '？'], 'OK. Which building, and what is your flat number?', 'Baik. Gedung nomor berapa, nomor unitnya berapa?');
const FLAT = say(['八', '号', '楼', '，', '一', '二', '零', '三', '。'], 'Building 8, flat 1203.', 'Gedung 8, unit 1203.');
const WHEN = say(
  ['明天', '下午', '我们', '找', '人', '去', '看', '一下', '，', '您', '什么', '时候', '方便', '？'],
  "Tomorrow afternoon we'll send someone to take a look. When suits you?",
  'Besok sore kami kirim orang untuk mengecek. Kapan Anda bisa?',
);
const TWO_TO_FOUR = say(['两', '点', '到', '四', '点', '我', '在', '家', '。'], "I'm home from two to four.", 'Saya di rumah dari jam dua sampai jam empat.');
const COME_IN = say(['请', '进', '，', '在', '洗手间', '。'], "Come in, it's in the bathroom.", 'Silakan masuk, di kamar mandi.');

/**
 * LIFE_STAY_REPAIR is the life line's repair scene in a rented flat: reporting a broken water
 * heater on the building's repair line, agreeing a time, letting the worker in and checking the
 * fix before they leave. HSK 3 words (检查, 洗澡, 方便, 灯) plus one scene word the 2025 syllabus
 * does not list: 报修. 修 and 师傅 are HSK 4, so the unit asks someone to "come and look".
 */
export const LIFE_STAY_REPAIR: Unit = {
  id: 'life-stay-repair',
  level: 3,
  title: { en: 'Get something fixed', id: 'Minta perbaikan' },
  scene: {
    en: 'In your rented flat: report no hot water, agree a time, and check the repair',
    id: 'Di apartemen sewaan: melaporkan air panas mati, mengatur waktu, dan mengecek hasil perbaikan',
  },
  goal: {
    en: 'I can report something broken at home, say when I am free, and check that it works again.',
    id: 'Saya bisa melaporkan barang rusak di rumah, menyebut kapan saya ada waktu, dan mengecek apakah sudah berfungsi lagi.',
  },
  emblem: '住',
  lessons: [
    {
      id: 'life-stay-repair-l1',
      title: { en: 'Repair words', id: 'Kata-kata perbaikan' },
      teaches: ['报修'],
      exercises: [
        {
          kind: K.NewWord,
          word: '报修',
          example: say(['我', '要', '报修', '，', '我', '家', '没有', '热', '水', '了', '。'], "I'd like to report a repair: we have no hot water.", 'Saya mau lapor perbaikan, di rumah tidak ada air panas.'),
        },
        {
          kind: K.NewWord,
          word: '洗澡',
          example: say(['洗澡', '的', '时候', '没有', '热', '水', '。'], "There's no hot water when I shower.", 'Tidak ada air panas waktu mandi.'),
        },
        {
          kind: K.NewWord,
          word: '坏',
          example: say(['洗手间', '的', '灯', '坏', '了', '。'], 'The bathroom light is broken.', 'Lampu kamar mandi rusak.'),
        },
        {
          kind: K.ChooseMeaning,
          word: '报修',
          options: ['报修', '洗澡', '检查'],
        },
        {
          kind: K.NewWord,
          word: '检查',
          example: say(['请', '您', '再', '检查', '一下', '。'], 'Please check it once more.', 'Tolong dicek sekali lagi.'),
        },
        { kind: K.Listen, word: '报修', options: ['报修', '洗澡', '检查'] },
        { kind: K.Match, words: ['报修', '坏', '洗澡', '检查', '灯'] },
        {
          kind: K.ChooseHanzi,
          word: '检查',
          options: ['检查', '报修', '洗澡'],
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Who fixes things?', id: 'Siapa yang memperbaiki?' },
            body: {
              en: "In most Chinese housing estates you report a repair (报修) through the building's app, a hotline or the management office downstairs, and a worker usually comes the same day or the next. If you rent, ask your landlord first who pays. Before the worker comes, take a photo or a short video of the problem; before they leave, try it yourself and check that it really works.",
              id: 'Di kebanyakan kompleks perumahan di Tiongkok, kamu melapor perbaikan (报修) lewat aplikasi gedung, nomor layanan, atau kantor pengelola di bawah, dan teknisi biasanya datang hari itu juga atau besoknya. Kalau menyewa, tanyakan dulu ke pemilik siapa yang membayar. Sebelum teknisi datang, foto atau rekam masalahnya; sebelum dia pergi, coba sendiri dan pastikan benar-benar sudah berfungsi.',
            },
            example: say(['来', '以前', '，', '请', '先', '打电话', '。'], 'Please call before you come.', 'Mohon telepon dulu sebelum datang.'),
          },
        },
      ],
    },
    {
      id: 'life-stay-repair-l2',
      title: {
        en: 'Fill in the repair request',
        id: 'Mengisi permintaan perbaikan',
      },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: REPAIR_FORM,
          question: say(['家', '里', '有', '什么', '问题', '？'], "What's wrong at home?", 'Ada masalah apa di rumah?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: REPAIR_FORM,
          question: say(['他们', '什么', '时候', '来', '？'], 'When are they coming?', 'Kapan mereka datang?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['洗澡', '的', '时候', '没有', '热', '水', '。'], "There's no hot water when I shower.", 'Tidak ada air panas waktu mandi.'),
          distractors: ['灯', '空调'],
        },
        {
          kind: K.Spot,
          material: REPAIR_FORM,
          question: say(['来', '以前', '要', '做', '什么', '？'], 'What should they do before coming?', 'Apa yang harus dilakukan sebelum datang?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: REPAIR_FORM,
          question: say(['你', '住', '在', '哪个', '房间', '？'], 'Which flat do you live in?', 'Kamu tinggal di unit mana?'),
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['您', '什么', '时候', '方便', '？'], 'When suits you?', 'Kapan Anda bisa?'),
          options: [
            say(['明天', '下午', '我', '在', '家', '。'], "I'm home tomorrow afternoon.", 'Besok sore saya di rumah.'),
            say(['没有', '热', '水', '。'], 'There is no hot water.', 'Tidak ada air panas.'),
            say(['洗手间', '在', '那儿', '。'], 'The bathroom is over there.', 'Kamar mandinya di sana.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-stay-repair-l3',
      title: { en: 'Call the repair line', id: 'Menelepon layanan perbaikan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: HELLO,
          options: [
            {
              reply: say(['你好', '，', '我', '想', '洗澡', '。'], 'Hello, I want to take a shower.', 'Halo, saya mau mandi.'),
              reaction: say(['好', '的', '，', '您', '家', '有', '什么', '问题', '吗', '？'], 'OK. Is something wrong at your home?', 'Baik. Ada masalah di rumah Anda?'),
            },
            { reply: NO_HOT },
            {
              reply: say(['你好', '，', '我', '要', '住', '两', '个', '晚上', '。'], "Hello, I'd like to stay two nights.", 'Halo, saya mau menginap dua malam.'),
              reaction: say(['这里', '不', '是', '酒店', '，', '是', '报修', '电话', '。'], 'This is not a hotel; it is the repair line.', 'Ini bukan hotel, ini layanan perbaikan.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(HELLO), me(NO_HOT)],
          prompt: SINCE,
          options: [
            { reply: LAST_NIGHT },
            {
              reply: say(['明天', '下午', '。'], 'Tomorrow afternoon.', 'Besok sore.'),
              reaction: say(['我', '问', '的', '是', '，', '从', '什么', '时候', '开始', '没有', '热', '水', '？'], 'I mean: since when has there been no hot water?', 'Maksud saya, sejak kapan tidak ada air panas?'),
            },
            {
              reply: say(['十', '分钟', '。'], 'Ten minutes.', 'Sepuluh menit.'),
              reaction: say(['十', '分钟', '以前', '开始', '的', '吗', '？'], 'It started ten minutes ago?', 'Mulainya sepuluh menit yang lalu?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [me(NO_HOT), they(SINCE), me(LAST_NIGHT)],
          prompt: WHICH_FLAT,
          options: [
            {
              reply: say(['我', '住', '在', '中国', '。'], 'I live in China.', 'Saya tinggal di Tiongkok.'),
              reaction: say(['我', '知道', '，', '您', '的', '房间', '号', '是', '多少', '？'], 'I know. What is your flat number?', 'Saya tahu. Nomor unit Anda berapa?'),
            },
            {
              reply: say(['我', '的', '电话', '是', '这个', '。'], 'This is my phone number.', 'Ini nomor telepon saya.'),
              reaction: say(['好', '，', '房间', '号', '呢', '？'], 'OK, and the flat number?', 'Baik, nomor unitnya?'),
            },
            { reply: FLAT },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(WHICH_FLAT), me(FLAT)],
          prompt: WHEN,
          options: [
            {
              reply: say(['昨天', '晚上', '。'], 'Last night.', 'Tadi malam.'),
              reaction: say(['不', '是', '昨天', '，', '是', '明天', '下午', '几', '点', '？'], 'Not yesterday: what time tomorrow afternoon?', 'Bukan kemarin, besok sore jam berapa?'),
            },
            { reply: TWO_TO_FOUR },
            {
              reply: say(['我', '不', '方便', '洗澡', '。'], "It's not convenient for me to shower.", 'Saya tidak bisa mandi.'),
              reaction: say(['我', '知道', '，', '所以', '明天', '去', '看', '。', '您', '几', '点', '在', '家', '？'], "I know, so we'll come tomorrow. What time are you home?", 'Saya tahu, makanya besok kami datang. Anda di rumah jam berapa?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Speak,
          sentence: NO_HOT,
        },
      ],
    },
    {
      id: 'life-stay-repair-l4',
      title: {
        en: 'Challenge: the worker comes',
        id: 'Tantangan: teknisi datang',
      },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['你好', '，', '我', '是', '来', '看', '热', '水', '的', '，', '已经', '到', '楼', '下', '了', '，', '十', '分钟', '以后', '到', '您', '家', '。'],
            "Hi, I'm here about the hot water. I'm downstairs and will be at your door in ten minutes.",
            'Halo, saya yang mau mengecek air panas. Saya sudah di bawah, sepuluh menit lagi sampai di rumah Anda.',
          ),
          question: {
            en: 'What does the worker say?',
            id: 'Apa kata teknisinya?',
          },
          options: [
            {
              en: "They're downstairs and will be up in ten minutes.",
              id: 'Dia sudah di bawah, sepuluh menit lagi naik.',
            },
            {
              en: "They can't come today.",
              id: 'Dia tidak bisa datang hari ini.',
            },
            {
              en: 'You should go downstairs to meet them now.',
              id: 'Kamu harus turun menemuinya sekarang.',
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你好', '！', '是', '哪儿', '没有', '热', '水', '？'], 'Hello! Where is there no hot water?', 'Halo! Di mana yang tidak ada air panas?'),
          options: [
            { reply: COME_IN },
            {
              reply: say(['昨天', '晚上', '。'], 'Last night.', 'Tadi malam.'),
              reaction: say(['好', '，', '那', '是', '在', '哪个', '房间', '？'], 'OK, and which room is it in?', 'Baik, di ruangan mana?'),
            },
            {
              reply: say(['不用', '了', '，', '谢谢', '。'], 'No need, thanks.', 'Tidak usah, terima kasih.'),
              reaction: say(['是', '您', '报修', '的', '，', '对', '吗', '？', '我', '先', '看', '一下', '。'], 'You reported it, right? Let me take a look first.', 'Anda yang lapor, kan? Saya cek dulu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [me(COME_IN)],
          prompt: say(['好', '了', '，', '现在', '有', '热', '水', '了', '，', '您', '试', '试', '。'], "Done. There's hot water now; give it a try.", 'Sudah. Sekarang ada air panas, silakan dicoba.'),
          options: [
            {
              reply: say(['不客气', '。'], "You're welcome.", 'Sama-sama.'),
              reaction: say(['您', '先', '试', '一下', '热', '水', '吧', '。'], 'Try the hot water first.', 'Coba dulu air panasnya.'),
            },
            {
              reply: say(['明天', '下午', '两', '点', '。'], 'Two tomorrow afternoon.', 'Besok jam dua siang.'),
              reaction: say(['不用', '等', '明天', '，', '现在', '就', '可以', '试', '。'], 'No need to wait until tomorrow; you can try it now.', 'Tidak perlu tunggu besok, sekarang sudah bisa dicoba.'),
            },
            {
              reply: say(
                ['有', '热', '水', '了', '，', '谢谢', '！', '还', '有', '，', '洗手间', '的', '灯', '也', '坏', '了', '。'],
                "It's hot now, thanks! Also, the bathroom light is broken.",
                'Sudah ada air panas, terima kasih! Satu lagi, lampu kamar mandinya juga rusak.',
              ),
            },
          ],
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['灯', '今天', '不', '能', '换', '了', '，', '明天', '上午', '我', '再', '来', '，', '来', '以前', '给', '您', '打电话', '。'],
            "I can't change the light today. I'll come back tomorrow morning and call you before I come.",
            'Lampunya tidak bisa diganti hari ini. Besok pagi saya datang lagi, dan menelepon Anda sebelum datang.',
          ),
          question: {
            en: 'What happens with the light?',
            id: 'Bagaimana dengan lampunya?',
          },
          options: [
            {
              en: 'The worker comes back tomorrow morning and calls first.',
              id: 'Teknisi datang lagi besok pagi dan menelepon dulu.',
            },
            { en: "It's already fixed.", id: 'Sudah diperbaiki.' },
            {
              en: 'You have to report it again in the app.',
              id: 'Kamu harus lapor lagi lewat aplikasi.',
            },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['洗手间', '的', '灯', '坏', '了', '，', '请', '您', '明天', '再', '来', '看', '一下', '。'],
            'The bathroom light is broken; please come back and look at it tomorrow.',
            'Lampu kamar mandi rusak, tolong besok datang lagi untuk mengecek.',
          ),
          distractors: ['报修', '热'],
        },
        {
          kind: K.Speak,
          sentence: say(['你好', '，', '我', '要', '报修', '，', '洗手间', '的', '灯', '坏', '了', '。'], "Hello, I'd like to report a repair: the bathroom light is broken.", 'Halo, saya mau lapor perbaikan, lampu kamar mandinya rusak.'),
        },
      ],
    },
  ],
};
