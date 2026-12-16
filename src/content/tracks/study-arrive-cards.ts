import {
  Character,
  ExerciseKind as K,
  MaterialKind,
  OverhearSetting,
  type Material,
  type Sentence,
  type Token,
  type Unit,
} from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** TICKET is the queue slip from the bank branch on campus (made up for the course). */
const TICKET: Material = {
  kind: MaterialKind.Notice,
  title: say(['银行'], 'Bank', 'Bank'),
  rows: [
    { words: say(['你', '的', '号'], 'Your number', 'Nomor antrean'), side: '027' },
    { words: say(['前面', '还', '有', '六', '个', '人'], 'Six people ahead of you', 'Enam orang di depanmu'), side: '6' },
    { words: say(['留学生', '办', '卡', '请', '带', '护照'], 'International students: bring your passport to open a card', 'Mahasiswa internasional: bawa paspor untuk buka kartu') },
  ],
};

/** PLANS is the price board at the phone stand set up on campus in the first week (prices only illustrate). */
const PLANS: Material = {
  kind: MaterialKind.Notice,
  title: say(['手机', '卡'], 'SIM cards', 'Kartu SIM'),
  rows: [
    { words: say(['学生', '卡', '每', '个', '月'], 'Student plan, per month', 'Paket pelajar, per bulan'), side: '¥29' },
    { words: say(['一般', '的', '卡', '每', '个', '月'], 'Standard plan, per month', 'Paket biasa, per bulan'), side: '¥59' },
    { words: say(['办', '卡', '要', '实名', '，', '带', '护照'], 'Real-name registration: bring your passport', 'Wajib atas nama asli: bawa paspor') },
  ],
};

/**
 * STUDY_ARRIVE_CARDS is station 2, unit 5 of the study line. In the first week Rizky opens a bank
 * account at the campus branch with his passport and student card, then buys a student SIM card,
 * which in China is registered to the buyer's real name, while Lin Xiao warns him never to hand his
 * passport to strangers. 开户 and 营业员 are HSK 5–6, so the course says 办卡 and 工作人员.
 * Scene word: 实名. All text is original; prices only illustrate.
 */
export const STUDY_ARRIVE_CARDS: Unit = {
  id: 'study-arrive-cards',
  level: 4,
  title: { en: 'Bank card and SIM card', id: 'Kartu bank dan kartu SIM' },
  scene: {
    en: 'Rizky opens a bank card and buys a student SIM card with his passport',
    id: 'Rizky membuka kartu bank dan membeli kartu SIM pelajar dengan paspornya',
  },
  goal: {
    en: 'I can open a bank card and get a phone number in China, say which documents I have and compare simple phone plans.',
    id: 'Saya bisa membuka kartu bank dan mendapat nomor telepon di Tiongkok, menyebut dokumen yang saya bawa, dan membandingkan paket telepon sederhana.',
  },
  emblem: '卡',
  lessons: [
    {
      id: 'study-arrive-cards-l1',
      title: { en: 'Cards for a new life', id: 'Kartu untuk hidup baru' },
      teaches: ['实名'],
      exercises: [
        {
          kind: K.NewWord,
          word: '实名',
          example: say(['在', '中国', '，', '手机', '卡', '要', '实名', '。'], 'In China a SIM card has to be registered in your real name.', 'Di Tiongkok, kartu SIM harus atas nama asli.'),
        },
        {
          kind: K.NewWord,
          word: '银行卡',
          example: say(['我', '想', '办', '一', '张', '银行卡', '。'], "I'd like to open a bank card.", 'Saya mau membuat kartu bank.'),
        },
        {
          kind: K.NewWord,
          word: '证件',
          example: say(['办', '卡', '要', '带', '什么', '证件', '？'], 'Which ID do I need to open a card?', 'Untuk membuat kartu perlu dokumen apa?'),
        },
        {
          kind: K.NewWord,
          word: '号码',
          example: say(['这', '是', '我', '的', '新', '手机', '号码', '。'], 'This is my new phone number.', 'Ini nomor ponsel baru saya.'),
        },
        { kind: K.Match, words: ['实名', '银行卡', '证件', '号码', '护照'] },
        { kind: K.ChooseMeaning, word: '实名', options: ['实名', '名字', '号码'] },
        { kind: K.Listen, word: '证件', options: ['证件', '邮件', '条件'] },
        {
          kind: K.Build,
          sentence: say(['办', '手机', '卡', '要', '带', '护照', '。'], 'You need your passport to get a SIM card.', 'Untuk kartu SIM perlu membawa paspor.'),
          distractors: ['实名', '银行卡'],
        },
      ],
    },
    {
      id: 'study-arrive-cards-l2',
      title: { en: 'Slips and price boards', id: 'Nomor antrean dan papan harga' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: TICKET,
          question: say(['前面', '还', '有', '几', '个', '人', '？'], 'How many people are ahead of you?', 'Masih berapa orang di depan?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: PLANS,
          question: say(['哪个', '卡', '比较', '便宜', '？'], 'Which plan is cheaper?', 'Paket mana yang lebih murah?'),
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['请', '二', '十', '七', '号', '到', '三', '号', '窗', '。'],
            'Number 27, please go to counter 3.',
            'Nomor 27, silakan ke loket 3.',
          ),
          question: { en: 'Where should number 27 go?', id: 'Nomor 27 harus ke mana?' },
          options: [
            { en: 'Counter 2', id: 'Loket 2' },
            { en: 'Counter 3', id: 'Loket 3' },
            { en: 'Counter 7', id: 'Loket 7' },
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['里兹基', '，', '办', '卡', '的', '时候', '，', '护照', '只_zhi', '给', '银行', '的', '工作', '人员', '，', '别', '给', '不', '认识', '的', '人', '。'],
            "Rizky, when you get your cards, only give your passport to the bank staff, never to people you don't know.",
            'Rizky, waktu membuat kartu, paspor hanya diberikan ke petugas bank, jangan ke orang yang tidak dikenal.',
          ),
          question: { en: 'What does Lin Xiao warn Rizky about?', id: 'Lin Xiao mengingatkan Rizky soal apa?' },
          options: [
            { en: 'The bank closes early', id: 'Bank tutup lebih awal' },
            { en: 'Student cards are expensive', id: 'Kartu pelajar mahal' },
            { en: 'Giving his passport to strangers', id: 'Memberikan paspor ke orang asing' },
          ],
          answer: 2,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Bank cards, SIM cards and your real name', id: 'Kartu bank, kartu SIM, dan nama asli' },
            body: {
              en: 'In China a SIM card and a bank account are registered to your real identity (实名), so for both you show your passport, and banks often also ask for your student card or admission notice. In the first weeks of term, banks and phone companies often set up stands on campus with student plans. A Chinese number and bank card make it much easier to use mobile payment apps and receive verification codes. Only hand your passport to staff at a counter, and never lend your card or number to someone else. What is needed differs by bank and company.',
              id: 'Di Tiongkok, kartu SIM dan rekening bank terdaftar atas identitas asli (实名), jadi untuk keduanya kamu menunjukkan paspor, dan bank sering juga meminta kartu mahasiswa atau surat penerimaan. Di minggu-minggu awal semester, bank dan operator telepon sering membuka stan di kampus dengan paket pelajar. Nomor dan kartu bank Tiongkok memudahkan pemakaian aplikasi pembayaran dan menerima kode verifikasi. Serahkan paspor hanya ke petugas di loket, dan jangan pernah meminjamkan kartu atau nomormu ke orang lain. Persyaratan berbeda di tiap bank dan operator.',
            },
            example: say(['办', '卡', '要', '护照', '和', '学生', '证', '吗', '？'], 'Do I need my passport and student card to open a card?', 'Untuk membuat kartu perlu paspor dan kartu mahasiswa?'),
          },
        },
      ],
    },
    {
      id: 'study-arrive-cards-l3',
      title: { en: 'At the bank', id: 'Di bank' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你', '好', '，', '请问', '办', '什么', '？'], 'Hello, what can I do for you?', 'Halo, mau mengurus apa?'),
          options: [
            {
              reply: say(['我', '要', '换', '钱', '，', '然后', '买', '手机', '。'], "I want to change money and then buy a phone.", 'Saya mau tukar uang lalu beli ponsel.'),
              reaction: say(['买', '手机', '不', '在', '我们', '这儿', '。', '你', '要', '办', '卡', '吗', '？'], "We don't sell phones here. Do you want to open a card?", 'Di sini tidak jual ponsel. Mau buat kartu?'),
            },
            {
              reply: say(['我', '的', '号', '是', '二', '十', '七', '号', '。'], 'My number is 27.', 'Nomor saya 27.'),
              reaction: say(['好', '的', '，', '请', '坐', '。', '你', '要', '办', '什么', '？'], 'OK, have a seat. What would you like to do?', 'Baik, silakan duduk. Mau mengurus apa?'),
            },
            { reply: say(['我', '是', '留学生', '，', '想', '办', '一', '张', '银行卡', '。'], "I'm an international student. I'd like to open a bank card.", 'Saya mahasiswa internasional, mau membuat kartu bank.') },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['好', '的', '。', '请', '给', '我', '你', '的', '护照', '和', '学生', '证', '。'], 'Sure. Your passport and student card, please.', 'Baik. Tolong paspor dan kartu mahasiswanya.'),
          options: [
            { reply: say(['给', '您', '。', '我', '还', '没有', '中国', '的', '手机', '号码', '，', '可以', '吗', '？'], "Here you are. I don't have a Chinese phone number yet, is that OK?", 'Ini. Saya belum punya nomor Tiongkok, tidak apa-apa?') },
            {
              reply: say(['学生', '证', '在', '房间', '里', '。'], 'My student card is in my room.', 'Kartu mahasiswa saya di kamar.'),
              reaction: say(['没有', '学生', '证', '今天', '办', '不', '了', '，', '你', '明天', '再', '来', '吧', '。'], "Without your student card we can't do it today. Come back tomorrow.", 'Tanpa kartu mahasiswa hari ini tidak bisa, besok datang lagi ya.'),
            },
            {
              reply: say(['可以', '用', '我', '朋友', '的', '护照', '吗', '？'], "Can I use my friend's passport?", 'Boleh pakai paspor teman saya?'),
              reaction: say(['不', '行', '，', '办', '卡', '一定', '要', '用', '你', '自己', '的', '护照', '。'], 'No, you must use your own passport.', 'Tidak bisa, harus pakai paspor sendiri.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['要', '有', '手机', '号码', '。', '你', '先', '去', '办', '手机', '卡', '，', '再', '来', '找', '我', '。'], 'You need a phone number. Get a SIM card first, then come back to me.', 'Harus ada nomor ponsel. Buat kartu SIM dulu, lalu kembali ke saya.'),
          options: [
            say(['我', '的', '手机', '是', '新', '的', '。'], 'My phone is new.', 'Ponsel saya baru.'),
            say(['好', '的', '，', '那', '我', '先', '去', '办', '手机', '卡', '，', '一会儿', '回来', '。'], "OK, I'll get a SIM card first and come back shortly.", 'Baik, saya buat kartu SIM dulu, sebentar lagi kembali.'),
            say(['我', '不', '要', '银行卡', '了', '。'], "I don't want a bank card any more.", 'Saya tidak jadi buat kartu bank.'),
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['同学', '，', '办', '手机', '卡', '吗', '？', '学生', '卡', '每', '个', '月', '二', '十', '九', '元', '。'], 'Want a SIM card? The student plan is 29 yuan a month.', 'Mau kartu SIM? Paket pelajar 29 yuan sebulan.'),
          options: [
            {
              reply: say(['不', '要', '，', '太', '贵', '了', '，', '五', '十', '九', '的', '比较', '便宜', '。'], "No, too expensive. The 59 one is cheaper.", 'Tidak, kemahalan. Yang 59 lebih murah.'),
              reaction: say(['五', '十', '九', '的', '更', '贵', '啊', '！', '学生', '卡', '最', '便宜', '。'], "The 59 one costs more! The student plan is the cheapest.", 'Yang 59 justru lebih mahal! Paket pelajar paling murah.'),
            },
            { reply: say(['好', '，', '我', '要', '学生', '卡', '。', '要', '带', '什么', '证件', '？'], "OK, I'll take the student plan. Which ID do you need?", 'Oke, saya ambil paket pelajar. Perlu dokumen apa?') },
            {
              reply: say(['我', '有', '银行卡', '。'], 'I have a bank card.', 'Saya punya kartu bank.'),
              reaction: say(['这', '是', '手机', '卡', '，', '不', '是', '银行卡', '。', '你', '要', '不', '要', '？'], "This is a SIM card, not a bank card. Do you want one?", 'Ini kartu SIM, bukan kartu bank. Mau atau tidak?'),
            },
          ],
          answer: 1,
        },
        { kind: K.Speak, sentence: say(['我', '是', '留学生', '，', '想', '办', '一', '张', '银行卡', '。'], "I'm an international student. I'd like to open a bank card.", 'Saya mahasiswa internasional, mau membuat kartu bank.') },
      ],
    },
    {
      id: 'study-arrive-cards-l4',
      title: { en: 'Challenge: a number and a card', id: 'Tantangan: nomor dan kartu' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PLANS,
          question: say(['办', '手机', '卡', '为什么', '要', '带', '护照', '？'], 'Why do you need your passport for a SIM card?', 'Kenapa perlu paspor untuk kartu SIM?'),
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['手机', '卡', '要', '实名', '，', '请', '给', '我', '看', '一下', '护照', '。'], "SIM cards are registered to your real name. May I see your passport?", 'Kartu SIM harus atas nama asli. Boleh lihat paspornya?'),
          options: [
            {
              reply: say(['我', '可以', '用', '我', '室友', '的', '名字', '吗', '？'], "Can I use my roommate's name?", 'Boleh pakai nama teman sekamar saya?'),
              reaction: say(['不', '行', '，', '实名', '就是', '要', '用', '你', '自己', '的', '名字', '。'], "No. Real-name means it has to be in your own name.", 'Tidak bisa. Atas nama asli artinya harus namamu sendiri.'),
            },
            { reply: say(['好', '的', '，', '这', '是', '我', '的', '护照', '。'], 'Sure, here is my passport.', 'Baik, ini paspor saya.') },
            {
              reply: say(['护照', '在', '银行', '。'], 'My passport is at the bank.', 'Paspor saya di bank.'),
              reaction: say(['在', '银行', '？', '你', '把', '护照', '给', '谁', '了', '？'], 'At the bank? Who did you give your passport to?', 'Di bank? Paspornya kamu berikan ke siapa?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['手机', '卡', '和', '银行卡', '都', '办', '好', '了', '吗', '？'], 'Have you got both your SIM card and bank card?', 'Kartu SIM dan kartu bank sudah beres?'),
          options: [
            say(['都', '办', '好', '了', '！', '这', '是', '我', '的', '新', '号码', '，', '我们', '加', '个', '微信', '吧', '。'], "Both done! Here's my new number. Let's add each other on WeChat.", 'Sudah semua! Ini nomor baru saya, kita tambah WeChat yuk.'),
            say(['我', '明天', '去', '体检', '。'], "I'm going for the health check tomorrow.", 'Besok saya cek kesehatan.'),
            say(['银行', '在', '学校', '里', '。'], 'The bank is on campus.', 'Banknya di dalam kampus.'),
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            ['里兹基', '，', '银行', '下午', '四', '点', '半', '关', '门', '，', '你', '快', '一点儿', '回来', '办', '卡', '。'],
            'Rizky, the bank closes at half past four. Hurry back to open your card.',
            'Rizky, bank tutup jam setengah lima sore. Cepat kembali untuk buat kartu.',
          ),
          question: { en: 'What time does the bank close?', id: 'Bank tutup jam berapa?' },
          options: [
            { en: 'At 4:30 pm', id: 'Jam 16.30' },
            { en: 'At 4:00 pm', id: 'Jam 16.00' },
            { en: 'At 5:30 pm', id: 'Jam 17.30' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['护照', '只_zhi', '给', '银行', '的', '工作', '人员', '。'], 'Only give your passport to the bank staff.', 'Paspor hanya diberikan ke petugas bank.'),
          distractors: ['实名', '号码'],
        },
        { kind: K.Speak, sentence: say(['请问', '，', '办', '手机', '卡', '要', '带', '什么', '证件', '？'], 'Excuse me, which ID do I need to get a SIM card?', 'Permisi, untuk kartu SIM perlu dokumen apa?') },
      ],
    },
  ],
};
