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

/** PHONE_LIST is the office phone list taped beside Dewi's desk phone. */
const PHONE_LIST: Material = {
  kind: MaterialKind.Directory,
  title: say(['公司', '电话'], 'Office phone list', 'Daftar telepon kantor'),
  rows: [
    { words: say(['张经理'], 'Manager Zhang', 'Manajer Zhang'), side: '806' },
    { words: say(['办公室'], 'Main office', 'Kantor utama'), side: '801' },
    { words: say(['工厂'], 'Factory', 'Pabrik'), side: '812' },
    { words: say(['小陈'], 'Xiao Chen', 'Xiao Chen'), side: '803' },
  ],
};

const HELLO = say(
  ['喂', '，', '您', '好', '！', '我', '是', '张经理', '的', '助理', '黛薇', '。'],
  "Hello! This is Dewi, Manager Zhang's assistant.",
  'Halo, selamat siang! Saya Dewi, asisten Manajer Zhang.',
);
const FIND_ZHANG = say(
  ['你', '好', '，', '我', '找', '张经理', '，', '他', '在', '吗', '？'],
  "Hello, I'm looking for Manager Zhang. Is he there?",
  'Halo, saya mencari Manajer Zhang. Beliau ada?',
);
const IN_MEETING = say(
  ['他', '正在', '开会', '。', '您', '可以', '留下', '电话', '吗', '？', '开', '完', '会_meeting', '我', '请', '他', '给', '您', '打', '回去', '。'],
  "He's in a meeting. Could you leave your number? When it's over I'll ask him to call you back.",
  'Beliau sedang rapat. Boleh tinggalkan nomor telepon? Setelah rapat saya minta beliau menelepon balik.',
);
const NUMBER = say(
  ['好', '，', '我', '姓', '王', '，', '电话', '是', '八', '六', '九', '二', '五', '零', '三', '。'],
  'OK. My name is Wang, my number is 8692503.',
  'Baik. Nama saya Wang, nomornya 8692503.',
);
const READ_BACK = say(
  ['王', '先生', '，', '八', '六', '九', '二', '五', '零', '三', '，', '对', '吗', '？'],
  'Mr Wang, 8692503, is that right?',
  'Pak Wang, 8692503, betul?',
);

/**
 * WORK_3F_PHONE is floor 3, unit 2 of the work line. Dewi answers the office phone: she gives her
 * name and role, takes a message for Manager Zhang while he is in a meeting, reads the number
 * back, copes with a bad line and a wrong number, and returns a call to the factory.
 * Scene word: 分机. All text is original.
 */
export const WORK_3F_PHONE: Unit = {
  id: 'work-3f-phone',
  level: 4,
  title: { en: 'Work calls', id: 'Telepon kerja' },
  scene: {
    en: 'Dewi answers the office phone, takes a message for her manager and returns a call to the factory',
    id: 'Dewi mengangkat telepon kantor, mencatat pesan untuk manajernya dan menelepon balik ke pabrik',
  },
  goal: {
    en: 'I can answer and make work calls: give my name and company, take a message, and politely ask someone to repeat.',
    id: 'Saya bisa menerima dan melakukan telepon kerja: menyebut nama dan perusahaan, mencatat pesan, dan dengan sopan minta diulang.',
  },
  emblem: '话',
  lessons: [
    {
      id: 'work-3f-phone-l1',
      title: { en: 'The desk phone', id: 'Telepon meja' },
      teaches: ['分机', '王工'],
      exercises: [
        {
          kind: K.NewWord,
          word: '分机',
          example: say(['张经理', '的', '分机', '是', '八', '零', '六', '。'], "Manager Zhang's extension is 806.", 'Nomor ekstensi Manajer Zhang 806.'),
        },
        {
          kind: K.NewWord,
          word: '王工',
          example: say(['王工', '在', '工厂', '工作', '，', '他', '的', '分机', '是', '八', '一', '二', '。'], 'Wang Gong works at the factory; his extension is 812.', 'Wang Gong bekerja di pabrik; ekstensinya 812.'),
        },
        { kind: K.ChooseMeaning, word: '分机', options: ['分机', '号码', '信号'] },
        { kind: K.Listen, word: '分机', options: ['分机', '飞机', '手机'] },
        { kind: K.Match, words: ['分机', '号码', '信号', '留下', '挂'] },
        {
          kind: K.Build,
          sentence: say(['王工', '的', '分机', '是', '八', '一', '二', '。'], "Wang Gong's extension is 812.", 'Ekstensi Wang Gong 812.'),
          distractors: ['信号', '号码'],
        },
      ],
    },
    {
      id: 'work-3f-phone-l2',
      title: { en: 'Messages and numbers', id: 'Pesan dan nomor' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PHONE_LIST,
          question: say(['工厂', '的', '分机', '是', '多少', '？'], "What is the factory's extension?", 'Berapa nomor ekstensi pabrik?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Engineer,
          audio: say(
            ['黛薇', '你', '好', '，', '我', '是', '工厂', '的', '王工', '。', '做', '车', '的', '材料', '明天', '到', '不', '了', '，', '请', '你', '给', '我', '回', '个', '电话', '。'],
            "Hello Dewi, this is Wang Gong at the factory. The materials for the cars can't arrive tomorrow. Please call me back.",
            'Halo Dewi, saya Wang Gong dari pabrik. Bahan untuk mobil tidak bisa datang besok. Tolong telepon saya balik.',
          ),
          question: { en: 'What does Wang Gong want?', id: 'Apa yang diminta Wang Gong?' },
          options: [
            { en: "The materials won't arrive tomorrow; he wants her to call back", id: 'Bahannya tidak datang besok; dia minta ditelepon balik' },
            { en: 'The materials have arrived; he wants her to come and see', id: 'Bahannya sudah datang; dia minta Dewi datang melihat' },
            { en: 'He is coming to the office tomorrow for a meeting', id: 'Besok dia datang ke kantor untuk rapat' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: PHONE_LIST,
          question: say(['你', '想', '给', '王工', '回', '电话', '，', '应该', '打', '哪', '个', '分机', '？'], 'You want to call Wang Gong back. Which extension should you dial?', 'Kamu mau menelepon balik Wang Gong. Ekstensi mana yang harus ditekan?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['黛薇', '，', '我', '在', '机场', '，', '信号', '不', '好', '。', '下午', '有', '人', '找', '我', '，', '你', '先', '帮', '我', '记', '一下', '。'],
            "Dewi, I'm at the airport and the signal is bad. If anyone looks for me this afternoon, note it down for me first.",
            'Dewi, saya di bandara, sinyalnya jelek. Kalau sore ini ada yang mencari saya, tolong dicatat dulu.',
          ),
          question: { en: 'What should Dewi do this afternoon?', id: 'Apa yang harus Dewi lakukan sore ini?' },
          options: [
            { en: 'Take down messages for the manager', id: 'Mencatat pesan untuk manajer' },
            { en: 'Pick the manager up at the airport', id: 'Menjemput manajer di bandara' },
            { en: 'Buy the manager a new phone', id: 'Membelikan manajer ponsel baru' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Phone manners in a Chinese office', id: 'Etika telepon di kantor Tionghoa' },
            body: {
              en: 'Pick up with 喂，您好 and your name or role, so the caller knows they have the right person. Write down four things: who, which number, what about, and by when. Read the number back. Many Chinese colleagues send a quick WeChat first (现在方便吗？) before calling, and expect a missed call to be returned the same day.',
              id: 'Angkat dengan 喂，您好 lalu sebut nama atau jabatanmu, supaya penelepon tahu ia tersambung dengan orang yang tepat. Catat empat hal: siapa, nomor berapa, soal apa, dan sampai kapan. Ulangi nomornya. Banyak rekan Tionghoa mengirim WeChat dulu (现在方便吗？) sebelum menelepon, dan berharap panggilan tak terjawab dibalas di hari yang sama.',
            },
            example: say(['您', '好', '，', '现在', '方便', '打', '电话', '吗', '？'], 'Hello, is now a good time for a call?', 'Halo, sekarang bisa ditelepon?'),
          },
        },
      ],
    },
    {
      id: 'work-3f-phone-l3',
      title: { en: 'Take a message', id: 'Mencatat pesan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [me(HELLO)],
          prompt: FIND_ZHANG,
          options: [
            { reply: IN_MEETING },
            {
              reply: say(['他', '不', '在', '。'], "He's not here.", 'Beliau tidak ada.'),
              reaction: say(['那', '他', '什么', '时候', '回来', '？', '我', '有', '重要', '的', '事', '。'], "Then when will he be back? It's important.", 'Lalu kapan beliau kembali? Ada urusan penting.'),
            },
            {
              reply: say(['你', '是', '谁', '？'], 'Who are you?', 'Kamu siapa?'),
              reaction: say(['我', '是', '你们', '的', '顾客', '，', '你', '说话', '客气', '一点儿', '。'], "I'm one of your customers. Be a little more polite.", 'Saya pelanggan kalian. Bicaralah lebih sopan.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [they(FIND_ZHANG), me(IN_MEETING)],
          prompt: NUMBER,
          options: [
            { reply: READ_BACK },
            {
              reply: say(['好', '的', '，', '再见', '。'], 'OK, goodbye.', 'Baik, sampai jumpa.'),
              reaction: say(['等', '一下', '，', '你', '记', '下', '我', '的', '电话', '了', '吗', '？'], 'Wait, did you write my number down?', 'Tunggu, nomor saya sudah dicatat?'),
            },
            {
              reply: say(['太', '长', '了', '，', '我', '记', '不', '住', '。'], "That's too long, I can't remember it.", 'Terlalu panjang, saya tidak bisa ingat.'),
              reaction: say(['那', '你', '找', '一', '个', '笔', '，', '我', '再', '说', '一', '遍', '。'], "Then get a pen and I'll say it again.", 'Kalau begitu ambil pena, saya ulangi.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: say(['喂', '？', '喂', '？', '你', '能', '听', '到', '吗', '？'], 'Hello? Hello? Can you hear me?', 'Halo? Halo? Bisa dengar saya?'),
          options: [
            { reply: say(['对不起', '，', '信号', '不', '太', '好', '，', '您', '能', '再', '说', '一', '遍', '吗', '？'], "Sorry, the signal isn't great. Could you say that again?", 'Maaf, sinyalnya kurang bagus. Bisa diulang?') },
            {
              reply: say(['听', '不', '到', '，', '我', '挂', '了', '。'], "Can't hear you. I'm hanging up.", 'Tidak dengar, saya tutup ya.'),
              reaction: say(['别', '挂', '！', '我', '还', '没有', '说', '完', '呢', '。'], "Don't hang up! I haven't finished.", 'Jangan ditutup! Saya belum selesai bicara.'),
            },
            {
              reply: say(['你', '说话', '太', '快', '了', '！'], "You're talking too fast!", 'Kamu bicara terlalu cepat!'),
              reaction: say(['不', '是', '快', '，', '是', '信号', '不', '好', '吧', '？'], "It's not that I'm fast, the signal's bad, isn't it?", 'Bukan cepat, sinyalnya yang jelek, kan?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Customer,
          prompt: say(['你', '好', '，', '是', '小', '王', '吗', '？', '晚上', '一起', '吃', '饭', '吧', '！'], "Hi, is that Xiao Wang? Let's have dinner tonight!", 'Halo, ini Xiao Wang? Malam ini makan bareng yuk!'),
          options: [
            say(['对不起', '，', '您', '打', '错', '了', '。', '这', '是', '公司', '的', '电话', '。'], "Sorry, you've got the wrong number. This is an office line.", 'Maaf, Anda salah sambung. Ini telepon kantor.'),
            say(['好', '啊', '，', '几', '点', '？'], 'Sure, what time?', 'Boleh, jam berapa?'),
            say(['张经理', '在', '开会', '。'], 'Manager Zhang is in a meeting.', 'Manajer Zhang sedang rapat.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: HELLO },
      ],
    },
    {
      id: 'work-3f-phone-l4',
      title: { en: 'Challenge: call the factory back', id: 'Tantangan: telepon balik ke pabrik' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Engineer,
          history: [],
          prompt: say(['喂', '，', '工厂', '。', '哪', '位', '？'], 'Hello, factory here. Who is this?', 'Halo, pabrik di sini. Dengan siapa?'),
          options: [
            { reply: say(['王工', '您', '好', '，', '我', '是', '黛薇', '。', '您', '上午', '给', '我', '打', '过', '电话', '。'], 'Hello Wang Gong, this is Dewi. You called me this morning.', 'Halo Wang Gong, saya Dewi. Bapak tadi pagi menelepon saya.') },
            {
              reply: say(['你', '是', '王工', '吗', '？', '你', '找', '我', '干', '什么', '？'], 'Are you Wang Gong? What do you want with me?', 'Kamu Wang Gong? Ada perlu apa sama saya?'),
              reaction: say(['你', '是', '谁', '啊', '？', '先', '说', '你', '的', '名字', '。'], 'Who are you? Say your name first.', 'Kamu siapa? Sebutkan namamu dulu.'),
            },
            {
              reply: say(['我', '找', '张经理', '。'], "I'm looking for Manager Zhang.", 'Saya mencari Manajer Zhang.'),
              reaction: say(['张经理', '不', '在', '工厂', '，', '你', '打', '错', '分机', '了', '吧', '？'], "Manager Zhang isn't at the factory. Wrong extension, maybe?", 'Manajer Zhang tidak di pabrik. Salah ekstensi, mungkin?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Engineer,
          history: [],
          prompt: say(['材料', '星期', '四', '才', '能', '到', '。', '你', '告诉', '张经理', '，', '车', '可能', '要', '推迟', '两', '天', '。'], "The materials can't arrive until Thursday. Tell Manager Zhang the cars may be two days late.", 'Bahannya baru bisa datang Kamis. Sampaikan ke Manajer Zhang, mobilnya mungkin mundur dua hari.'),
          options: [
            { reply: say(['好', '的', '，', '星期', '四', '到', '，', '推迟', '两', '天', '。', '我', '马上', '告诉', '他', '。'], "Right: arriving Thursday, two days late. I'll tell him right away.", 'Baik: datang Kamis, mundur dua hari. Segera saya sampaikan.') },
            {
              reply: say(['没关系', '，', '推迟', '一', '个', '月', '也', '可以', '。'], "No problem, even a month late is fine.", 'Tidak apa-apa, mundur sebulan juga boleh.'),
              reaction: say(['你', '能', '决定', '吗', '？', '先', '问', '一下', '张经理', '吧', '。'], 'Can you decide that? Ask Manager Zhang first.', 'Kamu bisa memutuskan? Tanya Manajer Zhang dulu.'),
            },
            {
              reply: say(['为什么', '？', '你们', '工厂', '太', '慢', '了', '！'], 'Why? Your factory is too slow!', 'Kenapa? Pabrik kalian terlalu lambat!'),
              reaction: say(['不', '是', '工厂', '慢', '，', '是', '材料', '晚', '到', '了', '。'], "The factory isn't slow. The materials are late.", 'Bukan pabriknya lambat, bahannya yang terlambat.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: PHONE_LIST,
          question: say(['你', '要', '告诉', '张经理', '，', '应该', '打', '哪', '个', '分机', '？'], 'You need to tell Manager Zhang. Which extension should you call?', 'Kamu harus memberi tahu Manajer Zhang. Ekstensi mana yang harus ditelepon?'),
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['您', '能', '再', '说', '一', '遍', '吗', '？'], 'Could you say that again?', 'Bisa diulang sekali lagi?'),
          distractors: ['分机', '打'],
        },
        { kind: K.Speak, sentence: say(['他', '正在', '开会', '，', '开', '完', '会_meeting', '我', '请', '他', '给', '您', '打', '回去', '。'], "He's in a meeting. When it's over I'll ask him to call you back.", 'Beliau sedang rapat. Setelah rapat saya minta beliau menelepon balik.') },
      ],
    },
  ],
};
