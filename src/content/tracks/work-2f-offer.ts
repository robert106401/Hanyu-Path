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

/** OFFICE is the Jakarta office's work group from floor 1, where the team welcomes Dewi. */
const OFFICE = say(['雅加达', '办公室'], 'Jakarta office', 'Kantor Jakarta');
const manager = (sentence: Sentence) => ({ from: Character.Manager, sentence });
const colleague = (sentence: Sentence) => ({ from: Character.Colleague, sentence });

/** OFFER_MAIL is the formal offer Ms Zhou emails after the call. */
const OFFER_MAIL: Material = {
  kind: MaterialKind.Screen,
  title: say(['正式', '通知'], 'Formal offer', 'Pemberitahuan resmi'),
  rows: [
    { words: say(['工作', '经理', '助理'], "Job: manager's assistant", 'Posisi: asisten manajer') },
    { words: say(['月薪', '一', '千', '万', '印尼盾'], 'Monthly salary: 10 million rupiah', 'Gaji bulanan: 10 juta rupiah'), side: 'Rp 10 jt' },
    { words: say(['入职', '时间', '一', '月', '五', '号'], 'Start date: 5 January', 'Tanggal mulai kerja: 5 Januari'), side: '05/01' },
    { words: say(['入职', '以前', '去', '医院', '体检'], 'Medical check-up before you start', 'Cek kesehatan sebelum mulai kerja') },
    { words: say(['带', '身份证', '和', '毕业', '证'], 'Bring your ID card and degree certificate', 'Bawa KTP dan ijazah') },
    { words: say(['请', '三', '天', '以内', '回复'], 'Please reply within three days', 'Mohon balas dalam tiga hari') },
  ],
};

const GOOD_NEWS = say(
  ['黛薇', '，', '祝贺', '你', '！', '我们', '决定', '请', '你', '来', '做', '经理', '助理', '。'],
  "Dewi, congratulations! We've decided to offer you the manager's assistant job.",
  'Dewi, selamat! Kami memutuskan menerimamu sebagai asisten manajer.',
);
const GREAT = say(['太', '好', '了', '！', '谢谢', '周经理', '，', '我', '会', '努力', '的', '！'], "Wonderful! Thank you, Ms Zhou. I'll work hard!", 'Luar biasa! Terima kasih, Bu Zhou. Saya akan bekerja keras!');
const OTHER = say(
  ['黛薇', '你', '好', '，', '你', '上', '个', '月', '给', '我们', '发', '过_guo', '材料', '，', '我们', '想', '请', '你', '来', '面试', '。'],
  'Hello Dewi. You sent us your papers last month, and we would like to invite you for an interview.',
  'Halo Dewi. Bulan lalu kamu mengirim berkas ke kami, dan kami ingin mengundangmu wawancara.',
);
const DECLINE = say(
  ['谢谢', '您', '，', '不过', '我', '已经', '决定', '去', '别的', '公司', '了', '。'],
  "Thank you, but I've already decided to join another company.",
  'Terima kasih, tetapi saya sudah memutuskan bergabung dengan perusahaan lain.',
);
const ACCEPT = say(
  ['周经理', '您', '好', '，', '我', '接受', '这', '个', '工作', '，', '一', '月', '五', '号', '准时', '入职', '。'],
  'Dear Ms Zhou, I accept the position and will start on 5 January as planned.',
  'Yth. Bu Zhou, saya menerima posisi ini dan akan mulai bekerja tepat pada 5 Januari.',
);
const BADGE = say(
  ['黛薇', '，', '这', '是', '你', '的', '工牌', '，', '欢迎', '你', '正式', '加入', '我们', '！'],
  'Dewi, here is your staff badge. Welcome to the team, officially!',
  'Dewi, ini kartu karyawanmu. Selamat bergabung secara resmi!',
);
const THANK_ZHANG = say(['谢谢', '张经理', '！', '以后', '请', '您', '多', '帮助', '我', '。'], "Thank you, Manager Zhang! Please keep guiding me.", 'Terima kasih, Manajer Zhang! Mohon terus bimbing saya.');

/**
 * WORK_2F_OFFER is floor 2, unit 8 of the work line, closing the job hunt. Ms Zhou phones with
 * the offer and emails the terms; Dewi turns down another company politely, accepts in writing
 * within the deadline, prepares the papers and check-up, and on 5 January receives her staff
 * badge and the team's welcome, which opens floor 3. Scene words: 入职, 工牌. All text is original.
 */
export const WORK_2F_OFFER: Unit = {
  id: 'work-2f-offer',
  level: 4,
  title: { en: 'Get the offer', id: 'Menerima tawaran' },
  scene: {
    en: 'The offer arrives: accept it in writing, turn another company down politely, and start on 5 January',
    id: 'Tawaran datang: terima secara tertulis, tolak perusahaan lain dengan sopan, dan mulai bekerja 5 Januari',
  },
  goal: {
    en: 'I can read a Chinese job offer, accept or decline politely, and prepare for my first day.',
    id: 'Saya bisa membaca tawaran kerja berbahasa Mandarin, menerima atau menolak dengan sopan, dan bersiap untuk hari pertama.',
  },
  emblem: '职',
  lessons: [
    {
      id: 'work-2f-offer-l1',
      title: { en: 'The good news', id: 'Kabar baik' },
      teaches: ['入职'],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [],
          prompt: GOOD_NEWS,
          options: [
            { reply: GREAT },
            {
              reply: say(['真', '的', '吗', '？', '我', '不', '相信', '。'], "Really? I don't believe it.", 'Sungguh? Saya tidak percaya.'),
              reaction: say(['是', '真', '的', '，', '正式', '通知', '我', '马上', '发', '给', '你', '。'], "It's true. I'll email you the formal offer right away.", 'Sungguh, pemberitahuan resminya segera saya kirim.'),
            },
            {
              reply: say(['好', '，', '我', '考虑', '一下', '。'], "OK, I'll think about it.", 'Baik, saya pikirkan dulu.'),
              reaction: say(['你', '不', '是', '很', '想', '来', '吗', '？', '三', '天', '以内', '回复', '我', '吧', '。'], "Didn't you really want this? Reply within three days.", 'Bukankah kamu sangat ingin? Balas saya dalam tiga hari, ya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.NewWord,
          word: '入职',
          example: say(['我', '一', '月', '五', '号', '入职', '，', '那', '天', '是', '星期', '二', '。'], 'I start on 5 January, which is a Tuesday.', 'Saya mulai kerja 5 Januari, hari Selasa.'),
        },
        { kind: K.ChooseMeaning, word: '入职', options: ['入职', '跳槽', '复试'] },
        { kind: K.Listen, word: '入职', options: ['入职', '月薪', '印尼文'] },
        {
          kind: K.Spot,
          material: OFFER_MAIL,
          question: say(['黛薇', '哪', '天', '入职', '？'], 'When does Dewi start?', 'Kapan Dewi mulai bekerja?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: OFFER_MAIL,
          question: say(['几', '天', '以内', '要', '回复', '？'], 'How many days does she have to reply?', 'Dalam berapa hari harus dibalas?'),
          answer: 5,
        },
      ],
    },
    {
      id: 'work-2f-offer-l2',
      title: { en: 'Another offer', id: 'Tawaran lain' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: OTHER,
          options: [
            { reply: DECLINE },
            {
              reply: say(['我', '不', '去', '，', '你们', '太', '慢', '了', '。'], "No. You're too slow.", 'Tidak mau. Kalian terlalu lambat.'),
              reaction: say(['不好意思', '，', '让', '你', '等', '了', '很', '长', '时间', '。'], 'Sorry to have kept you waiting so long.', 'Maaf sudah membuatmu menunggu lama.'),
            },
            {
              reply: say(['你们', '的', '月薪', '是', '多少', '？', '比', '一', '千', '万', '高', '吗', '？'], "What's your salary? More than ten million?", 'Gaji kalian berapa? Lebih dari sepuluh juta?'),
              reaction: say(['你', '已经', '有', '别的', '工作', '了', '吗', '？'], 'Do you already have another offer?', 'Kamu sudah dapat pekerjaan lain?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(OTHER), me(DECLINE)],
          prompt: say(['没关系', '，', '祝', '你', '工作', '顺利', '！'], 'No problem. Good luck with your work!', 'Tidak apa-apa. Semoga lancar pekerjaanmu!'),
          options: [
            { reply: say(['谢谢', '您', '，', '也', '谢谢', '你们', '给', '我', '这', '个', '机会', '。'], 'Thank you, and thank you for the opportunity.', 'Terima kasih, juga terima kasih atas kesempatannya.') },
            {
              reply: say(['好', '，', '再见', '。'], 'OK, bye.', 'Oke, dah.'),
              reaction: say(['好', '，', '再见', '。'], 'All right. Goodbye.', 'Baik. Sampai jumpa.'),
            },
            {
              reply: say(['以后', '我', '可能', '会', '跳槽', '去', '你们', '那儿', '。'], "Maybe I'll job-hop to you later.", 'Mungkin nanti saya pindah ke tempat kalian.'),
              reaction: say(['你', '还', '是', '先', '好好', '工作', '吧', '。'], 'Maybe focus on your new job first.', 'Sebaiknya fokus dulu pada pekerjaan barumu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Accepting and declining offers', id: 'Menerima dan menolak tawaran' },
            body: {
              en: 'A phone call is usually followed by a written offer (正式通知) with the job, pay, start date and a reply deadline. Reply in writing within that time, even if you already said yes on the phone, and repeat the key facts (the job and the start date). If you turn another company down, thank them, say you have decided, and keep it short; there is no need to name the other company or the salary. Chinese managers remember polite refusals, and the industry is small. In Indonesia, starting a job usually also means a medical check-up, your KTP, NPWP tax number and BPJS registration.',
              id: 'Telepon biasanya diikuti tawaran tertulis (正式通知) berisi posisi, gaji, tanggal mulai, dan batas waktu membalas. Balas secara tertulis dalam waktu itu, meskipun sudah setuju lewat telepon, dan ulangi fakta pentingnya (posisi dan tanggal mulai). Kalau menolak perusahaan lain, ucapkan terima kasih, katakan kamu sudah memutuskan, dan buat singkat; tidak perlu menyebut perusahaan lain atau gajinya. Manajer Tiongkok ingat penolakan yang sopan, dan dunia industri itu sempit. Di Indonesia, mulai kerja biasanya juga berarti cek kesehatan, KTP, NPWP, dan pendaftaran BPJS.',
            },
            example: say(['谢谢', '您', '，', '不过', '我', '已经', '决定', '去', '别的', '公司', '了', '。'], "Thank you, but I've already decided to join another company.", 'Terima kasih, tetapi saya sudah memutuskan bergabung dengan perusahaan lain.'),
          },
        },
        { kind: K.Speak, sentence: DECLINE },
      ],
    },
    {
      id: 'work-2f-offer-l3',
      title: { en: 'Reply and get ready', id: 'Balas dan bersiap' },
      teaches: [],
      exercises: [
        { kind: K.Build, sentence: say(['我', '一', '月', '五', '号', '准时', '入职', '。'], 'I will start on 5 January as planned.', 'Saya akan mulai bekerja tepat pada 5 Januari.'), distractors: ['拒绝', '六'] },
        {
          kind: K.Spot,
          material: OFFER_MAIL,
          question: say(['入职', '以前', '要', '做', '什么', '？'], 'What must she do before starting?', 'Apa yang harus dilakukan sebelum mulai kerja?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Recruiter,
          audio: say(
            ['你', '的', '邮件', '我', '收到', '了', '。', '入职', '那', '天', '早上', '八', '点', '半', '到', '三', '楼', '找', '我', '。'],
            "I've got your email. On your first day, come and find me on the third floor at half past eight.",
            'Emailmu sudah saya terima. Di hari pertama, temui saya di lantai tiga jam setengah sembilan pagi.',
          ),
          question: { en: 'Where and when should Dewi go on her first day?', id: 'Ke mana dan jam berapa Dewi harus datang di hari pertama?' },
          options: [
            { en: 'To Ms Zhou on the third floor at 8:30', id: 'Ke Bu Zhou di lantai tiga jam 8.30' },
            { en: "To Manager Zhang's office at 9:00", id: 'Ke kantor Manajer Zhang jam 9.00' },
            { en: 'To the hospital for a check-up at 8:30', id: 'Ke rumah sakit untuk cek kesehatan jam 8.30' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: OFFER_MAIL,
          question: say(['入职', '的', '时候', '要', '带', '什么', '？'], 'What must she bring when she starts?', 'Apa yang harus dibawa saat mulai kerja?'),
          answer: 4,
        },
        { kind: K.Speak, sentence: ACCEPT },
      ],
    },
    {
      id: 'work-2f-offer-l4',
      title: { en: 'Challenge: day one, for real', id: 'Tantangan: hari pertama, sungguhan' },
      teaches: ['工牌'],
      exercises: [
        {
          kind: K.NewWord,
          word: '工牌',
          example: say(['上班', '的', '时候', '要', '戴', '工牌', '。'], 'Wear your staff badge at work.', 'Saat bekerja harus memakai kartu karyawan.'),
        },
        { kind: K.ChooseMeaning, word: '工牌', options: ['工牌', '身份证', '头巾'] },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: BADGE,
          options: [
            { reply: THANK_ZHANG },
            {
              reply: say(['工牌', '上', '的', '照片', '不', '好看', '。'], "The photo on the badge doesn't look good.", 'Foto di kartunya tidak bagus.'),
              reaction: say(['没关系', '，', '大家', '的', '照片', '都', '不', '好看', '。'], "Don't worry, nobody's photo looks good.", 'Tenang, foto semua orang juga tidak bagus.'),
            },
            {
              reply: say(['我', '以前', '的', '工牌', '呢', '？'], 'Where is my old badge?', 'Kartu saya yang lama mana?'),
              reaction: say(['以前', '你', '只_zhi', '工作', '一', '个', '月', '，', '没有', '工牌', '。'], 'Before, you were only here for a month, so you had no badge.', 'Dulu kamu cuma sebulan di sini, jadi tidak punya kartu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            manager(say(['欢迎', '黛薇', '今天', '正式', '入职', '！'], 'Welcome to Dewi, who officially joins us today!', 'Selamat datang Dewi, yang hari ini resmi bergabung!')),
            colleague(say(['欢迎', '欢迎', '！', '中午', '一起', '吃', '饭', '！'], 'Welcome! Lunch together at noon!', 'Selamat datang! Siang nanti makan bersama!')),
          ],
          reply: say(['谢谢', '大家', '，', '我', '会', '努力', '的', '！'], "Thank you, everyone. I'll do my best!", 'Terima kasih semuanya, saya akan berusaha!'),
          distractors: ['入职', '工牌'],
        },
        { kind: K.Match, words: ['入职', '工牌', '复试', '月薪', '应届生'] },
        { kind: K.Speak, sentence: THANK_ZHANG },
      ],
    },
  ],
};
