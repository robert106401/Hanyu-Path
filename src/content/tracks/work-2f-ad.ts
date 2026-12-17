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

/** AD is the company's own job ad, pinned on the office notice board and posted online. */
const AD: Material = {
  kind: MaterialKind.Notice,
  title: say(['招聘', '经理', '助理'], "Hiring: manager's assistant", 'Lowongan: asisten manajer'),
  rows: [
    { words: say(['本科', '毕业', '，', '应届生', '也', '可以'], "Bachelor's degree; new graduates welcome", 'Lulusan S1; fresh graduate boleh'), side: 'S1' },
    { words: say(['会', '说', '中文', '和', '英文'], 'Speaks Chinese and English', 'Bisa bahasa Mandarin dan Inggris') },
    { words: say(['会', '用', '电脑', '做', '表格'], 'Can make tables on a computer', 'Bisa membuat tabel di komputer') },
    {
      words: say(['工资', '八', '百', '万', '到', '一', '千', '二', '百', '万', '印尼盾'], 'Pay: 8 to 12 million rupiah', 'Gaji: 8 sampai 12 juta rupiah'),
      side: 'Rp 8–12 jt',
    },
    { words: say(['十', '二', '月', '三', '十', '一', '号', '以前', '发', '邮件'], 'Email by 31 December', 'Kirim email sebelum 31 Desember'), side: '31/12' },
  ],
};

/** OTHER_AD is a second ad Dewi finds on her phone: a translator post that wants experience she does not have yet. */
const OTHER_AD: Material = {
  kind: MaterialKind.Screen,
  title: say(['招聘', '翻译'], 'Hiring: translator', 'Lowongan: penerjemah'),
  rows: [
    { words: say(['有', '两', '年', '以上', '工作', '经验'], 'Two or more years of work experience', 'Pengalaman kerja minimal dua tahun') },
    { words: say(['会', '说', '中文', '和', '英文'], 'Speaks Chinese and English', 'Bisa bahasa Mandarin dan Inggris') },
    { words: say(['常常', '出差'], 'Frequent business trips', 'Sering dinas ke luar kota') },
    { words: say(['工资', '一', '千', '五', '百', '万', '印尼盾'], 'Pay: 15 million rupiah', 'Gaji: 15 juta rupiah'), side: 'Rp 15 jt' },
  ],
};

const WANT_TO_APPLY = say(
  ['黛薇', '，', '公司', '要', '招聘', '一', '个', '经理', '助理', '，', '你', '想', '不', '想', '来', '应聘', '？'],
  "Dewi, the company is hiring a manager's assistant. Would you like to apply?",
  'Dewi, perusahaan sedang mencari asisten manajer. Kamu mau melamar?',
);
const YES_HOW = say(['想', '！', '我', '要', '怎么', '应聘', '？'], 'Yes! How do I apply?', 'Mau! Bagaimana cara melamarnya?');
const SEND_TO_ZHOU = say(
  ['按照', '公司', '的', '规定', '，', '你', '要', '把', '材料', '发', '给', '周经理', '，', '她', '负责', '招聘', '。'],
  'By company rules, you send your papers to Ms Zhou. She is in charge of hiring.',
  'Sesuai aturan perusahaan, kamu kirim berkasmu ke Bu Zhou. Dia yang mengurus rekrutmen.',
);
const TODAY = say(['好', '的', '，', '我', '今天', '就', '准备', '材料', '。'], "All right, I'll get my papers ready today.", 'Baik, hari ini juga saya siapkan berkasnya.');
const FIT = say(
  ['你', '看', '了', '广告', '吗', '？', '你', '觉得', '这', '个', '工作', '适合', '你', '吗', '？'],
  'Have you read the ad? Do you think the job suits you?',
  'Kamu sudah baca iklannya? Menurutmu pekerjaan ini cocok untukmu?',
);
const I_FIT = say(
  ['适合', '。', '我', '是', '应届生', '，', '会', '说', '中文', '和', '英文', '，', '也', '会', '做', '表格', '。'],
  "It does. I'm a new graduate, I speak Chinese and English, and I can make tables.",
  'Cocok. Saya fresh graduate, bisa bahasa Mandarin dan Inggris, dan bisa membuat tabel.',
);

/**
 * WORK_2F_AD is floor 2, unit 1 of the work line. Dewi's month as a temporary assistant is
 * over and Haixing Tech is hiring a manager's assistant for good. She reads the ad (degree,
 * languages, pay in rupiah, deadline), compares it with a translator post she is not ready for,
 * and learns she must apply through Ms Zhou like everyone else.
 * Scene words: 英文, 应届生, 印尼盾; name: 周经理. All text is original.
 */
export const WORK_2F_AD: Unit = {
  id: 'work-2f-ad',
  level: 4,
  title: { en: 'Read a job ad', id: 'Membaca lowongan' },
  scene: {
    en: "Haixing Tech is hiring a manager's assistant: read the ad and decide whether it is for you",
    id: 'Haixing Tech mencari asisten manajer: baca iklannya dan putuskan apakah cocok untukmu',
  },
  goal: {
    en: 'I can read a Chinese job ad (requirements, pay, deadline) and tell whether the job fits me.',
    id: 'Saya bisa membaca iklan lowongan berbahasa Mandarin (syarat, gaji, batas waktu) dan menilai apakah cocok untuk saya.',
  },
  emblem: '聘',
  lessons: [
    {
      id: 'work-2f-ad-l1',
      title: { en: 'The job ad', id: 'Iklan lowongan' },
      teaches: ['英文', '应届生', '印尼盾'],
      exercises: [
        {
          kind: K.NewWord,
          word: '应届生',
          example: say(['我', '今年', '大学', '毕业', '，', '是', '应届生', '。'], "I graduate from university this year, so I'm a new graduate.", 'Saya lulus kuliah tahun ini, jadi saya fresh graduate.'),
        },
        {
          kind: K.NewWord,
          word: '英文',
          example: say(['很', '多', '中国', '公司', '要求', '会', '说', '中文', '和', '英文', '。'], 'Many Chinese companies ask for Chinese and English.', 'Banyak perusahaan Tiongkok meminta bisa bahasa Mandarin dan Inggris.'),
        },
        {
          kind: K.NewWord,
          word: '印尼盾',
          example: say(['在', '雅加达', '，', '工资', '都', '是', '印尼盾', '。'], 'In Jakarta, salaries are all in rupiah.', 'Di Jakarta, gaji semuanya dalam rupiah.'),
        },
        { kind: K.ChooseMeaning, word: '应届生', options: ['应届生', '经理', '助理'] },
        { kind: K.Listen, word: '英文', options: ['英文', '中文', '印尼盾'] },
        {
          kind: K.Spot,
          material: AD,
          question: say(['应届生', '可以', '应聘', '吗', '？'], 'Can new graduates apply?', 'Apakah fresh graduate boleh melamar?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: AD,
          question: say(['工资', '是', '多少', '？'], 'How much is the pay?', 'Berapa gajinya?'),
          answer: 3,
        },
      ],
    },
    {
      id: 'work-2f-ad-l2',
      title: { en: 'How to apply', id: 'Cara melamar' },
      teaches: ['周经理'],
      exercises: [
        {
          kind: K.NewWord,
          word: '周经理',
          example: say(['周经理', '负责', '招聘', '，', '她', '的', '办公室', '在', '三', '楼', '。'], 'Ms Zhou is in charge of hiring. Her office is on the third floor.', 'Bu Zhou mengurus rekrutmen. Kantornya di lantai tiga.'),
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: WANT_TO_APPLY,
          options: [
            { reply: YES_HOW },
            {
              reply: say(['我', '已经', '是', '助理', '了', '。'], "I'm already an assistant.", 'Saya kan sudah jadi asisten.'),
              reaction: say(['你', '只_zhi', '在', '这儿', '工作', '一', '个', '月', '，', '这', '次', '是', '正式', '的', '。'], "You're only here for a month. This one is a proper job.", 'Kamu di sini cuma sebulan. Yang ini pekerjaan tetap.'),
            },
            {
              reply: say(['工资', '多少', '？'], "What's the pay?", 'Gajinya berapa?'),
              reaction: say(['广告', '上', '都', '写', '了', '，', '你', '先', '看', '看', '。'], "It's all in the ad. Have a look first.", 'Semua sudah ditulis di iklan. Lihat dulu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(WANT_TO_APPLY), me(YES_HOW)],
          prompt: SEND_TO_ZHOU,
          options: [
            { reply: TODAY },
            {
              reply: say(['您', '帮', '我', '发', '吧', '。'], 'Could you send them for me?', 'Bapak saja yang kirim, ya.'),
              reaction: say(['这', '个', '要', '你', '自己', '发', '，', '大家', '都', '一样', '。'], 'You have to send them yourself. Same for everyone.', 'Ini harus kamu kirim sendiri. Semua orang sama.'),
            },
            {
              reply: say(['我', '不', '想', '发', '材料', '。'], "I don't want to send papers.", 'Saya tidak mau kirim berkas.'),
              reaction: say(['不', '发', '材料', '，', '周经理', '怎么', '知道', '你', '想', '应聘', '？'], "If you don't, how will Ms Zhou know you want to apply?", 'Kalau tidak kirim, bagaimana Bu Zhou tahu kamu mau melamar?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: AD,
          question: say(['几', '号', '以前', '要', '发', '邮件', '？'], 'By what date must you send the email?', 'Paling lambat tanggal berapa harus kirim email?'),
          answer: 4,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Recruiter,
          audio: say(
            ['黛薇', '你', '好', '，', '我', '是', '周经理', '。', '材料', '发', '到', '我', '的', '邮箱', '就', '可以', '，', '别', '忘', '了', '写', '你', '的', '电话', '。'],
            "Hello Dewi, this is Ms Zhou. Just send your papers to my email, and don't forget to include your phone number.",
            'Halo Dewi, ini Bu Zhou. Kirim saja berkasmu ke email saya, dan jangan lupa tulis nomor teleponmu.',
          ),
          question: { en: 'What does Ms Zhou ask Dewi to do?', id: 'Apa yang diminta Bu Zhou?' },
          options: [
            { en: 'Email her papers and include her phone number', id: 'Mengirim berkas lewat email dan menulis nomor teleponnya' },
            { en: 'Bring her papers to the third floor', id: 'Membawa berkasnya ke lantai tiga' },
            { en: 'Phone her before sending anything', id: 'Meneleponnya sebelum mengirim apa pun' },
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'work-2f-ad-l3',
      title: { en: 'Is it for me?', id: 'Cocok untukku?' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: OTHER_AD,
          question: say(['这', '个', '工作', '的', '要求', '，', '黛薇', '哪个', '还', '没有', '？'], 'Which requirement of this job does Dewi not have yet?', 'Syarat apa dari pekerjaan ini yang belum dimiliki Dewi?'),
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: FIT,
          options: [
            { reply: I_FIT },
            {
              reply: say(['不', '适合', '，', '我', '不', '会', '说', '英文', '。'], "No, I can't speak English.", 'Tidak cocok, saya tidak bisa bahasa Inggris.'),
              reaction: say(['你', '的', '英文', '不', '是', '很', '好', '吗', '？', '上', '次', '客人', '都', '说', '你', '说', '得', '好', '。'], 'Isn\'t your English good? Our visitor said so last time.', 'Bukankah bahasa Inggrismu bagus? Tamu waktu itu bilang begitu.'),
            },
            {
              reply: say(['应届生', '是', '什么', '？'], "What's a new graduate?", 'Fresh graduate itu apa?'),
              reaction: say(['就', '是', '今年', '刚', '毕业', '的', '学生', '，', '像', '你', '一样', '。'], "Someone who's just graduated this year, like you.", 'Mahasiswa yang baru lulus tahun ini, seperti kamu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Colleague,
          audio: say(
            ['那', '个', '翻译', '的', '工作', '要', '两', '年', '经验', '，', '你', '还', '没有', '。', '先', '应聘', '我们', '公司', '吧', '！'],
            'That translator job wants two years of experience, which you don\'t have yet. Apply to our company first!',
            'Lowongan penerjemah itu minta pengalaman dua tahun, kamu belum punya. Lamar ke perusahaan kita dulu saja!',
          ),
          question: { en: 'What does Xiao Chen advise?', id: 'Apa saran Xiao Chen?' },
          options: [
            { en: 'Apply here first; the translator job needs two years of experience', id: 'Lamar di sini dulu; lowongan penerjemah butuh pengalaman dua tahun' },
            { en: 'Apply for the translator job because it pays more', id: 'Lamar lowongan penerjemah karena gajinya lebih besar' },
            { en: 'Wait two years before applying anywhere', id: 'Tunggu dua tahun sebelum melamar ke mana pun' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Reading a Chinese job ad', id: 'Membaca lowongan berbahasa Mandarin' },
            body: {
              en: 'Chinese companies in Indonesia often post ads in Chinese, English and Indonesian. Look for four things: the job (经理助理), the requirements (本科毕业, 会说中文和英文), the pay, and how and by when to apply. 应届生也可以 means new graduates are welcome. Many ads ask for an HSK certificate, often HSK 4 or above, so put your level on your application. Pay is usually a monthly range in rupiah; 面议 means "to be agreed at interview". You will also meet 简历 (CV), an HSK 5 word: Chinese firms often ask for a CV plus their own application form.',
              id: 'Perusahaan Tiongkok di Indonesia sering memasang iklan dalam bahasa Mandarin, Inggris, dan Indonesia. Cari empat hal: posisinya (经理助理), syaratnya (本科毕业, 会说中文和英文), gajinya, serta cara dan batas waktu melamar. 应届生也可以 artinya fresh graduate boleh melamar. Banyak iklan meminta sertifikat HSK, sering HSK 4 ke atas, jadi cantumkan levelmu. Gaji biasanya berupa rentang per bulan dalam rupiah; 面议 artinya "dibicarakan saat wawancara". Kamu juga akan bertemu 简历 (CV), kata HSK 5: perusahaan Tiongkok sering meminta CV ditambah formulir lamaran mereka sendiri.',
            },
            example: say(['本科', '毕业', '，', '应届生', '也', '可以', '。'], "Bachelor's degree; new graduates welcome.", 'Lulusan S1; fresh graduate boleh.'),
          },
        },
        { kind: K.Speak, sentence: I_FIT },
      ],
    },
    {
      id: 'work-2f-ad-l4',
      title: { en: 'Challenge: two job ads', id: 'Tantangan: dua lowongan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: AD,
          question: say(['要', '会', '说', '什么', '语言', '？'], 'Which languages must you speak?', 'Harus bisa bahasa apa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: OTHER_AD,
          question: say(['这', '个', '工作', '工资', '是', '多少', '？'], 'How much does this job pay?', 'Berapa gaji pekerjaan ini?'),
          answer: 3,
        },
        {
          kind: K.Respond,
          speaker: Character.Colleague,
          prompt: say(['翻译', '的', '工资', '比', '我们', '高', '，', '你', '为什么', '不', '去', '？'], 'The translator job pays more than ours. Why not go for it?', 'Gaji penerjemah lebih tinggi dari kita. Kenapa tidak melamar ke sana?'),
          options: [
            say(['我', '没有', '两', '年', '经验', '，', '而且', '我', '想', '在', '这儿', '多', '学习', '。'], "I don't have two years' experience, and I want to learn more here.", 'Saya belum punya pengalaman dua tahun, lagi pula saya ingin banyak belajar di sini.'),
            say(['我', '不', '喜欢', '钱', '。'], "I don't like money.", 'Saya tidak suka uang.'),
            say(['翻译', '在', '三', '楼', '。'], 'Translation is on the third floor.', 'Penerjemah ada di lantai tiga.'),
          ],
          answer: 0,
        },
        { kind: K.Build, sentence: say(['我', '想', '应聘', '经理', '助理', '。'], "I'd like to apply to be the manager's assistant.", 'Saya ingin melamar sebagai asisten manajer.'), distractors: ['翻译', '招聘'] },
        { kind: K.Match, words: ['英文', '应届生', '印尼盾', '工资', '经验'] },
        { kind: K.Speak, sentence: say(['周经理', '您', '好', '，', '我', '想', '应聘', '经理', '助理', '。'], "Hello Ms Zhou, I'd like to apply to be the manager's assistant.", 'Halo Bu Zhou, saya ingin melamar sebagai asisten manajer.') },
      ],
    },
  ],
};
