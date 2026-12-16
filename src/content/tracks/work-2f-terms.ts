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

/** TERMS is the sheet Ms Zhou slides across the table: hours, days off, overtime, leave, prayer room. */
const TERMS: Material = {
  kind: MaterialKind.Notice,
  title: say(['工作', '时间', '和', '假期'], 'Hours and leave', 'Jam kerja dan cuti'),
  rows: [
    { words: say(['每', '天', '上班', '八', '个', '小时'], 'Eight hours a day', 'Delapan jam sehari'), side: '8:30–17:30' },
    { words: say(['双休', '，', '星期', '六', '和', '星期日', '休息'], 'Two days off: Saturday and Sunday', 'Libur dua hari: Sabtu dan Minggu') },
    { words: say(['加班', '有', '加班', '费'], 'Overtime is paid', 'Lembur dibayar') },
    { words: say(['一', '年', '有', '十', '二', '天', '假'], 'Twelve days of leave a year', 'Cuti dua belas hari setahun'), side: '12' },
    { words: say(['公司', '有', '礼拜', '的', '地方'], 'There is a prayer room', 'Ada musala'), side: '3F' },
  ],
};

const HOW_MUCH = say(['你', '希望', '月薪', '是', '多少', '？'], 'What monthly salary are you hoping for?', 'Berapa gaji bulanan yang kamu harapkan?');
const RANGE = say(
  ['广告', '上', '写', '的', '是', '八', '百', '万', '到', '一', '千', '二', '百', '万', '，', '我', '是', '应届生', '，', '一', '千', '万', '左右', '就', '可以', '。'],
  "The ad says eight to twelve million. As a new graduate, around ten million would be fine.",
  'Di iklan tertulis delapan sampai dua belas juta. Sebagai fresh graduate, sekitar sepuluh juta sudah cukup.',
);
const OFFER = say(
  ['好', '，', '我们', '给', '你', '一', '千', '万', '。', '以后', '看', '你', '的', '工作', '，', '可能', '会', '提高', '。'],
  "All right, we'll offer ten million. Later, depending on your work, it may go up.",
  'Baik, kami beri sepuluh juta. Nanti, tergantung kinerjamu, bisa naik.',
);
const OVERTIME = say(['我们', '有', '时候', '要', '加班', '，', '你', '可以', '吗', '？'], 'We sometimes have to work overtime. Is that all right?', 'Kadang kami harus lembur. Kamu bisa?');
const WILLING = say(
  ['可以', '。', '如果', '工作', '需要', '，', '我', '愿意', '加班', '。', '请问', '有', '加班', '费', '吗', '？'],
  'Yes. If the work needs it, I am willing. May I ask if overtime is paid?',
  'Bisa. Kalau pekerjaan membutuhkan, saya bersedia lembur. Boleh saya tanya, apakah lembur dibayar?',
);
const PRAY = say(['你', '中午', '要', '礼拜', '，', '对', '吗', '？', '要', '多', '长', '时间', '？'], 'You pray at midday, right? How long does it take?', 'Kamu salat siang, kan? Berapa lama?');
const TEN_MINUTES = say(
  ['对', '，', '差不多', '十', '分钟', '。', '星期', '五', '中午', '要', '一', '个', '小时', '左右', '。'],
  "Yes, about ten minutes. On Friday at midday it's about an hour.",
  'Ya, sekitar sepuluh menit. Jumat siang sekitar satu jam.',
);

/**
 * WORK_2F_TERMS is floor 2, unit 6 of the work line. Ms Zhou talks terms: Dewi names a salary
 * anchored on the ad's range, accepts ten million rupiah a month, reads the hours sheet (two
 * days off, paid overtime, twelve days' leave, a prayer room), agrees to overtime while asking
 * about overtime pay, and explains her prayer times as she learned to on floor 1.
 * Scene words: 月薪, 双休. All text is original.
 */
export const WORK_2F_TERMS: Unit = {
  id: 'work-2f-terms',
  level: 4,
  title: { en: 'Talk about pay and hours', id: 'Bicara gaji dan jam kerja' },
  scene: {
    en: 'Ms Zhou asks what salary Dewi wants and goes through hours, overtime, leave and prayer times',
    id: 'Bu Zhou bertanya gaji yang diinginkan Dewi dan membahas jam kerja, lembur, cuti, dan waktu salat',
  },
  goal: {
    en: 'I can name a fair salary politely, ask about overtime and leave, and explain my prayer times.',
    id: 'Saya bisa menyebut gaji yang wajar dengan sopan, bertanya soal lembur dan cuti, dan menjelaskan waktu salat saya.',
  },
  emblem: '薪',
  lessons: [
    {
      id: 'work-2f-terms-l1',
      title: { en: 'Pay and days off', id: 'Gaji dan hari libur' },
      teaches: ['月薪', '双休'],
      exercises: [
        {
          kind: K.NewWord,
          word: '月薪',
          example: say(['这', '个', '工作', '的', '月薪', '是', '一', '千', '万', '印尼盾', '。'], 'This job pays ten million rupiah a month.', 'Gaji bulanan pekerjaan ini sepuluh juta rupiah.'),
        },
        {
          kind: K.NewWord,
          word: '双休',
          example: say(['我们', '公司', '是', '双休', '，', '周末', '不', '用', '上班', '。'], 'Our company gives two days off; no work at weekends.', 'Perusahaan kami libur dua hari; akhir pekan tidak masuk kerja.'),
        },
        { kind: K.ChooseMeaning, word: '双休', options: ['双休', '加班', '周末'] },
        { kind: K.Listen, word: '月薪', options: ['月薪', '工资', '双休'] },
        {
          kind: K.Spot,
          material: TERMS,
          question: say(['星期', '六', '要', '上班', '吗', '？'], 'Do you work on Saturdays?', 'Apakah hari Sabtu masuk kerja?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: TERMS,
          question: say(['一', '年', '有', '多少', '天', '假', '？'], 'How many days of leave are there a year?', 'Setahun ada berapa hari cuti?'),
          answer: 3,
        },
      ],
    },
    {
      id: 'work-2f-terms-l2',
      title: { en: 'Name your salary', id: 'Sebutkan gajimu' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [],
          prompt: HOW_MUCH,
          options: [
            { reply: RANGE },
            {
              reply: say(['越', '多', '越', '好', '。'], 'The more the better.', 'Makin banyak makin baik.'),
              reaction: say(['大家', '都', '这么', '想', '，', '你', '说', '一', '个', '数字', '吧', '。'], 'Everyone thinks that. Give me a number.', 'Semua orang berpikir begitu. Sebutkan satu angka.'),
            },
            {
              reply: say(['您', '给', '多少', '都', '可以', '。'], 'Whatever you give me is fine.', 'Berapa pun yang Ibu beri, boleh.'),
              reaction: say(['你', '应该', '知道', '自己', '想', '要', '多少', '。'], 'You should know what you want.', 'Kamu seharusnya tahu berapa yang kamu mau.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [they(HOW_MUCH), me(RANGE)],
          prompt: OFFER,
          options: [
            { reply: say(['好', '的', '，', '谢谢', '您', '！', '我', '会', '努力', '工作', '的', '。'], "All right, thank you! I'll work hard.", 'Baik, terima kasih! Saya akan bekerja keras.') },
            {
              reply: say(['太', '少', '了', '，', '我', '要', '两', '千', '万', '。'], "That's too little. I want twenty million.", 'Terlalu sedikit, saya mau dua puluh juta.'),
              reaction: say(['广告', '上', '最', '多', '是', '一', '千', '二', '百', '万', '。'], 'The ad says twelve million at most.', 'Di iklan paling tinggi dua belas juta.'),
            },
            {
              reply: say(['什么', '时候', '提高', '？', '下', '个', '月', '吗', '？'], 'When does it go up? Next month?', 'Kapan naiknya? Bulan depan?'),
              reaction: say(['你', '还', '没有', '开始', '工作', '呢', '。'], "You haven't even started yet.", 'Kamu bahkan belum mulai bekerja.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Talking pay with a Chinese company in Indonesia', id: 'Membicarakan gaji dengan perusahaan Tiongkok di Indonesia' },
            body: {
              en: 'Let the interviewer raise pay first. When asked, anchor on facts: the range in the ad, your level (应届生) and a number, ideally around the middle (一千万左右). "Anything is fine" sounds unprepared, and a figure far above the ad ends the talk. Ask about overtime pay (加班费), days off (双休) and leave in a matter-of-fact way. Indonesian labour rules apply to Chinese companies there too, such as the THR religious holiday allowance and BPJS insurance, so you can ask HR how they handle them. Get the final figures in writing.',
              id: 'Biarkan pewawancara yang lebih dulu membahas gaji. Saat ditanya, berpeganglah pada fakta: rentang di iklan, posisimu (应届生), dan satu angka, idealnya sekitar tengah (一千万左右). "Berapa saja boleh" terdengar tidak siap, dan angka jauh di atas iklan menghentikan pembicaraan. Tanyakan uang lembur (加班费), hari libur (双休), dan cuti dengan wajar. Aturan ketenagakerjaan Indonesia juga berlaku bagi perusahaan Tiongkok di sana, seperti THR dan BPJS, jadi kamu bisa bertanya kepada HR bagaimana mereka mengaturnya. Minta angka akhirnya secara tertulis.',
            },
            example: say(['一', '千', '万', '左右', '就', '可以', '。'], 'Around ten million would be fine.', 'Sekitar sepuluh juta sudah cukup.'),
          },
        },
        { kind: K.Speak, sentence: RANGE },
      ],
    },
    {
      id: 'work-2f-terms-l3',
      title: { en: 'Hours, overtime and prayer', id: 'Jam kerja, lembur, dan salat' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [],
          prompt: OVERTIME,
          options: [
            { reply: WILLING },
            {
              reply: say(['我', '不', '加班', '，', '下班', '以后', '我', '很', '忙', '。'], "I don't do overtime. I'm busy after work.", 'Saya tidak lembur, sesudah jam kerja saya sibuk.'),
              reaction: say(['不', '是', '每', '天', '，', '只_zhi', '是', '有', '时候', '。'], "It's not every day, only sometimes.", 'Bukan setiap hari, hanya kadang-kadang.'),
            },
            {
              reply: say(['没有', '问题', '，', '我', '每', '天', '加班', '到', '十', '二', '点', '！'], "No problem, I'll stay till midnight every day!", 'Tidak masalah, saya lembur sampai jam dua belas malam setiap hari!'),
              reaction: say(['不', '用', '那么', '多', '，', '身体', '也', '很', '重要', '。'], 'No need for that much. Your health matters too.', 'Tidak perlu sebanyak itu. Kesehatan juga penting.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: TERMS,
          question: say(['加班', '有', '钱', '吗', '？'], 'Is overtime paid?', 'Apakah lembur dibayar?'),
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [],
          prompt: PRAY,
          options: [
            { reply: TEN_MINUTES },
            {
              reply: say(['这', '个', '不', '能', '告诉', '您', '。'], "I can't tell you that.", 'Itu tidak bisa saya beri tahu.'),
              reaction: say(['我', '是', '想', '帮', '你', '安排', '时间', '。'], "I'm only trying to help arrange your time.", 'Saya hanya ingin membantu mengatur waktumu.'),
            },
            {
              reply: say(['我', '想', '礼拜', '多', '长', '时间', '就', '多', '长', '时间', '。'], 'As long as I like.', 'Selama yang saya mau.'),
              reaction: say(['大概', '要', '多', '长', '时间', '，', '你', '告诉', '我', '吧', '。'], 'Just tell me roughly how long.', 'Beri tahu saja kira-kira berapa lama.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Recruiter,
          audio: say(
            ['礼拜', '的', '地方', '在', '三', '楼', '，', '星期', '五', '中午', '你', '可以', '早', '一点儿', '去', '。'],
            'The prayer room is on the third floor. On Friday at midday you can go a little earlier.',
            'Musala ada di lantai tiga. Jumat siang kamu boleh pergi sedikit lebih awal.',
          ),
          question: { en: 'What does Ms Zhou say about prayer?', id: 'Apa kata Bu Zhou soal salat?' },
          options: [
            { en: 'The prayer room is on 3F and Dewi can leave a bit early on Fridays', id: 'Musala di lantai 3 dan Dewi boleh pergi sedikit lebih awal hari Jumat' },
            { en: 'There is no prayer room, so Dewi should pray at home', id: 'Tidak ada musala, jadi Dewi sebaiknya salat di rumah' },
            { en: 'Dewi must make up Friday prayer time after work', id: 'Dewi harus mengganti waktu salat Jumat sesudah jam kerja' },
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'work-2f-terms-l4',
      title: { en: 'Challenge: agree the terms', id: 'Tantangan: sepakati syaratnya' },
      teaches: [],
      exercises: [
        {
          kind: K.Respond,
          speaker: Character.Recruiter,
          prompt: say(['我们', '是', '双休', '，', '一', '年', '有', '十', '二', '天', '假', '，', '你', '还', '有', '什么', '问题', '吗', '？'], 'We give two days off a week and twelve days of leave a year. Any other questions?', 'Kami libur dua hari seminggu dan cuti dua belas hari setahun. Ada pertanyaan lain?'),
          options: [
            say(['没有', '了', '，', '都', '很', '清楚', '，', '谢谢', '您', '。'], "No, it's all clear. Thank you.", 'Tidak ada, semuanya jelas. Terima kasih.'),
            say(['十', '二', '天', '太', '少', '了', '，', '我', '要', '三', '十', '天', '。'], "Twelve days is too few. I want thirty.", 'Dua belas hari terlalu sedikit, saya mau tiga puluh hari.'),
            say(['双休', '是', '什么', '意思', '？', '我', '忘', '了', '。'], 'What does 双休 mean? I forgot.', 'Apa arti 双休? Saya lupa.'),
          ],
          answer: 0,
        },
        { kind: K.Build, sentence: say(['我', '愿意', '加班', '。', '请问', '有', '加班', '费', '吗', '？'], 'I am willing to work overtime. Is it paid?', 'Saya bersedia lembur. Apakah lembur dibayar?'), distractors: ['不', '双休'] },
        {
          kind: K.Spot,
          material: TERMS,
          question: say(['每', '天', '上班', '多', '长', '时间', '？'], 'How long is the working day?', 'Berapa lama jam kerja sehari?'),
          answer: 0,
        },
        { kind: K.Match, words: ['月薪', '双休', '加班', '印尼盾', '礼拜'] },
        { kind: K.Speak, sentence: TEN_MINUTES },
      ],
    },
  ],
};
