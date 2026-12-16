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

/** RATING is Dewi's year-end performance sheet, filled in by Manager Zhang. */
const RATING: Material = {
  kind: MaterialKind.Notice,
  title: say(['黛薇', '的', '绩效'], "Dewi's performance rating", 'Penilaian kinerja Dewi'),
  rows: [
    { words: say(['报表', '准确'], 'Accurate figures', 'Laporan angka akurat'), side: '★★★★★' },
    { words: say(['联系', '顾客'], 'Customer contact', 'Hubungan pelanggan'), side: '★★★★' },
    { words: say(['中文', '交流'], 'Communication in Chinese', 'Komunikasi bahasa Mandarin'), side: '★★★★★' },
    { words: say(['时间', '管理', '还', '需要', '提高'], 'To improve: time management', 'Perlu ditingkatkan: manajemen waktu'), side: '★★★' },
  ],
};

const HOW_WAS_YEAR = say(
  ['黛薇', '，', '这', '一', '年', '你', '觉得', '自己', '做', '得', '怎么样', '？'],
  'Dewi, how do you think you did this year?',
  'Dewi, menurutmu bagaimana kinerjamu tahun ini?',
);
const RESULTS = say(
  ['我', '觉得', '提高', '了', '很', '多', '。', '每', '个', '月', '的', '报表', '都', '按时', '完成', '了', '，', '还', '联系', '了', '五', '十', '多', '个', '新', '顾客', '。'],
  "I think I've improved a lot. Every month's figures were done on time, and I contacted over fifty new customers.",
  'Saya rasa banyak peningkatan. Laporan angka tiap bulan selesai tepat waktu, dan saya menghubungi lebih dari lima puluh pelanggan baru.',
);
const WEAKNESS_Q = say(
  ['不', '错', '。', '那', '你', '觉得', '哪', '方面', '还', '需要', '提高', '？'],
  'Not bad. And where do you think you still need to improve?',
  'Bagus. Lalu menurutmu bagian mana yang masih perlu ditingkatkan?',
);
const WEAKNESS = say(
  ['时间', '管理', '。', '事情', '多', '的', '时候', '，', '我', '有', '时候', '会', '忘', '了', '先', '做', '哪', '个', '。', '明年', '我', '每', '天', '早上', '先', '写', '一', '个', '计划', '。'],
  "Time management. When there's a lot on, I sometimes lose track of what to do first. Next year I'll write a plan first thing every morning.",
  'Manajemen waktu. Kalau pekerjaannya banyak, kadang saya lupa mana yang harus dikerjakan dulu. Tahun depan setiap pagi saya akan menulis rencana dulu.',
);
const GOAL_Q = say(
  ['好', '。', '明年', '你', '有', '什么', '目标', '？'],
  'Good. What are your goals for next year?',
  'Bagus. Apa targetmu tahun depan?',
);
const GOAL = say(
  ['我', '想', '多', '负责', '一些', '顾客', '的', '工作', '，', '也', '想', '提高', '我', '的', '中文', '水平', '。'],
  "I'd like to take on more of the customer work, and I want to raise my level of Chinese.",
  'Saya ingin lebih banyak menangani urusan pelanggan, dan ingin meningkatkan bahasa Mandarin saya.',
);

/**
 * WORK_3F_REVIEW is floor 3, unit 9 of the work line. At the end of the year Manager Zhang sits
 * down with Dewi for her review. She reads her performance sheet and answers in the shape Chinese
 * managers expect: results with numbers, one honest weakness with a fix, next year's goals, and
 * thanks to the people who helped. Scene word: 绩效. All text is original.
 */
export const WORK_3F_REVIEW: Unit = {
  id: 'work-3f-review',
  level: 4,
  title: { en: 'Year-end review', id: 'Evaluasi akhir tahun' },
  scene: {
    en: "Dewi's year-end review: results with numbers, one weakness and a fix, and next year's goals",
    id: 'Evaluasi akhir tahun Dewi: hasil dengan angka, satu kelemahan dan solusinya, dan target tahun depan',
  },
  goal: {
    en: "I can talk through my year in a review: results with numbers, what I still need to improve, and next year's goals, modestly but clearly.",
    id: 'Saya bisa menjelaskan kinerja setahun dalam evaluasi: hasil dengan angka, apa yang perlu ditingkatkan, dan target tahun depan, dengan rendah hati tapi jelas.',
  },
  emblem: '总',
  lessons: [
    {
      id: 'work-3f-review-l1',
      title: { en: 'The performance sheet', id: 'Lembar penilaian kinerja' },
      teaches: ['绩效'],
      exercises: [
        {
          kind: K.NewWord,
          word: '绩效',
          example: say(['年底', '经理', '会', '和', '每', '个', '人', '谈', '绩效', '。'], 'At the end of the year the manager talks to everyone about their performance.', 'Di akhir tahun manajer membahas kinerja dengan setiap orang.'),
        },
        { kind: K.ChooseMeaning, word: '绩效', options: ['绩效', '成绩', '奖金'] },
        { kind: K.Listen, word: '绩效', options: ['绩效', '学校', '机会'] },
        { kind: K.Match, words: ['绩效', '总结', '优点', '缺点', '目标'] },
        {
          kind: K.Build,
          sentence: say(['年底', '的', '奖金', '和', '绩效', '有', '关系', '。'], 'The year-end bonus depends on your performance.', 'Bonus akhir tahun berkaitan dengan kinerja.'),
          distractors: ['缺点', '目标'],
        },
      ],
    },
    {
      id: 'work-3f-review-l2',
      title: { en: 'Read the rating', id: 'Baca penilaiannya' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: RATING,
          question: say(['黛薇', '哪', '方面', '还', '需要', '提高', '？'], 'Where does Dewi still need to improve?', 'Di bagian mana Dewi masih perlu meningkat?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: RATING,
          question: say(['联系', '顾客', '得', '了', '几', '个', '星星', '？'], 'How many stars did customer contact get?', 'Hubungan pelanggan dapat berapa bintang?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['黛薇', '，', '明天', '下午', '两', '点', '我们', '谈', '一下', '你', '的', '绩效', '，', '你', '先', '写', '一', '个', '年底', '总结', '。'],
            "Dewi, we'll talk about your performance tomorrow at two. Write a year-end summary first.",
            'Dewi, besok jam dua kita bahas kinerjamu. Tulis dulu ringkasan akhir tahun.',
          ),
          question: { en: 'What should Dewi do before the talk?', id: 'Apa yang harus Dewi lakukan sebelum pertemuan?' },
          options: [
            { en: 'Write a year-end summary', id: 'Menulis ringkasan akhir tahun' },
            { en: 'Fill in a leave form', id: 'Mengisi formulir cuti' },
            { en: 'Book a meeting room for the team', id: 'Memesan ruang rapat untuk tim' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: RATING,
          question: say(['哪', '一', '项', '和', '中文', '有', '关系', '？'], 'Which item is about Chinese?', 'Item mana yang berkaitan dengan bahasa Mandarin?'),
          answer: 2,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'A Chinese-style year-end review', id: 'Evaluasi akhir tahun ala Tionghoa' },
            body: {
              en: 'Chinese managers expect three parts: results (with numbers), shortcomings (one or two, honest, each with a fix) and next year\'s plan. Modesty matters, so do not call yourself the best, but do not run yourself down either: the numbers speak for you. Thank your manager and the colleagues who helped. In many Chinese companies the year-end bonus is tied to the 绩效 rating.',
              id: 'Manajer Tionghoa mengharapkan tiga bagian: hasil (dengan angka), kekurangan (satu atau dua, jujur, masing-masing dengan solusi) dan rencana tahun depan. Kerendahan hati penting, jadi jangan menyebut dirimu yang terbaik, tapi jangan juga merendahkan diri: biarkan angka yang bicara. Ucapkan terima kasih kepada manajer dan rekan yang membantu. Di banyak perusahaan Tionghoa, bonus akhir tahun terkait dengan nilai 绩效.',
            },
            example: say(['谢谢', '您', '和', '同事', '们', '这', '一', '年', '的', '帮助', '。'], 'Thank you and the team for your help this year.', 'Terima kasih atas bantuan Bapak dan rekan-rekan tahun ini.'),
          },
        },
      ],
    },
    {
      id: 'work-3f-review-l3',
      title: { en: 'Results, gaps and goals', id: 'Hasil, kekurangan dan target' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: HOW_WAS_YEAR,
          options: [
            { reply: RESULTS },
            {
              reply: say(['我', '是', '办公室', '里', '做', '得', '最', '好', '的', '！'], "I'm the best in the office!", 'Saya yang paling bagus di kantor!'),
              reaction: say(['是', '吗', '？', '你', '能', '说', '说', '你', '做', '了', '什么', '吗', '？'], 'Really? Can you tell me what you did?', 'Masa? Bisa ceritakan apa saja yang kamu kerjakan?'),
            },
            {
              reply: say(['我', '做', '得', '很', '差', '，', '什么', '都', '不', '会', '。'], "I did badly. I can't do anything.", 'Kinerja saya buruk, saya tidak bisa apa-apa.'),
              reaction: say(['别', '这么', '说', '，', '你', '的', '报表', '一直', '很', '准确', '。'], "Don't say that. Your figures have always been accurate.", 'Jangan bilang begitu, laporanmu selalu akurat.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(HOW_WAS_YEAR), me(RESULTS)],
          prompt: WEAKNESS_Q,
          options: [
            { reply: WEAKNESS },
            {
              reply: say(['我', '没有', '缺点', '。'], "I don't have any weaknesses.", 'Saya tidak punya kekurangan.'),
              reaction: say(['每', '个', '人', '都', '有', '缺点', '，', '我', '也', '有', '。'], "Everyone has weaknesses. So do I.", 'Setiap orang punya kekurangan, saya juga.'),
            },
            {
              reply: say(['同事', '们', '不', '帮', '我', '，', '所以', '我', '做', '得', '慢', '。'], "My colleagues don't help me, so I'm slow.", 'Rekan-rekan tidak membantu saya, jadi saya lambat.'),
              reaction: say(['我', '问', '的', '是', '你', '自己', '，', '不', '是', '别人', '。'], "I'm asking about you, not other people.", 'Yang saya tanya dirimu, bukan orang lain.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(WEAKNESS_Q), me(WEAKNESS)],
          prompt: GOAL_Q,
          options: [
            { reply: GOAL },
            {
              reply: say(['我', '的', '目标', '是', '多', '拿', '奖金', '。'], 'My goal is a bigger bonus.', 'Target saya bonus lebih besar.'),
              reaction: say(['奖金', '要', '看', '绩效', '。', '工作', '上', '的', '目标', '呢', '？'], 'The bonus depends on performance. What about your work goals?', 'Bonus tergantung kinerja. Target kerjamu apa?'),
            },
            {
              reply: say(['没有', '目标', '，', '和', '今年', '一样', '就', '好', '。'], 'No goals. Same as this year is fine.', 'Tidak ada target, sama seperti tahun ini saja.'),
              reaction: say(['年轻', '人', '要', '有', '目标', '啊', '！'], 'Young people should have goals!', 'Anak muda harus punya target!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Manager,
          prompt: say(['你', '这', '一', '年', '表现', '很', '好', '，', '我', '很', '满意', '。'], "You did very well this year. I'm very pleased.", 'Kinerjamu tahun ini sangat bagus, saya puas sekali.'),
          options: [
            say(['谢谢', '张经理', '！', '也', '谢谢', '您', '和', '同事', '们', '的', '帮助', '。'], 'Thank you, Manager Zhang! And thank you and the team for your help.', 'Terima kasih, Manajer Zhang! Terima kasih juga atas bantuan Bapak dan rekan-rekan.'),
            say(['那', '奖金', '是', '多少', '？'], "So how much is the bonus?", 'Jadi bonusnya berapa?'),
            say(['我', '早', '就', '知道', '了', '。'], 'I knew that already.', 'Saya sudah tahu dari dulu.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: WEAKNESS },
      ],
    },
    {
      id: 'work-3f-review-l4',
      title: { en: 'Challenge: write your summary', id: 'Tantangan: tulis ringkasanmu' },
      teaches: [],
      exercises: [
        {
          kind: K.Order,
          items: [
            say(['这', '一', '年', '，', '我', '每', '个', '月', '的', '报表', '都', '按时', '完成', '了', '。'], 'This year I finished every month\'s figures on time.', 'Tahun ini laporan angka tiap bulan selesai tepat waktu.'),
            say(['我', '还', '联系', '了', '五', '十', '多', '个', '新', '顾客', '。'], 'I also contacted over fifty new customers.', 'Saya juga menghubungi lebih dari lima puluh pelanggan baru.'),
            say(['可是', '我', '的', '时间', '管理', '还', '需要', '提高', '。'], 'But my time management still needs work.', 'Tapi manajemen waktu saya masih perlu ditingkatkan.'),
            say(['明年', '我', '想', '多', '负责', '一些', '顾客', '的', '工作', '。'], "Next year I'd like to take on more of the customer work.", 'Tahun depan saya ingin lebih banyak menangani urusan pelanggan.'),
          ],
          hint: { en: 'Results, then a weakness, then next year', id: 'Hasil, lalu kekurangan, lalu tahun depan' },
        },
        {
          kind: K.GroupReply,
          group: say(['雅加达', '办公室'], 'Jakarta office', 'Kantor Jakarta'),
          messages: [
            {
              from: Character.Manager,
              sentence: say(['这', '一', '年', '大家', '辛苦', '了', '！', '星期', '五', '晚上', '公司', '请', '大家', '吃', '饭', '。'], "Thank you all for your hard work this year! Friday evening the company is taking everyone to dinner.", 'Terima kasih atas kerja keras semuanya tahun ini! Jumat malam perusahaan mentraktir makan malam.'),
            },
          ],
          reply: say(['谢谢', '张经理', '！', '大家', '辛苦', '了', '！'], 'Thank you, Manager Zhang! Well done, everyone!', 'Terima kasih, Manajer Zhang! Terima kasih semuanya!'),
          distractors: ['绩效', '奖金'],
        },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: say(['黛薇', '，', '听说', '你', '的', '绩效', '很', '好', '，', '你', '是', '怎么', '做', '到', '的', '？'], "Dewi, I hear your rating was great. How did you do it?", 'Dewi, katanya kinerjamu bagus sekali. Bagaimana caranya?'),
          options: [
            { reply: say(['哪里', '哪里', '，', '你', '也', '帮', '了', '我', '很', '多', '。', '我', '只_zhi', '是', '每', '天', '认真', '写', '计划', '。'], "Oh, not really, you helped me a lot too. I just write a plan carefully every day.", 'Ah, biasa saja, kamu juga banyak membantu saya. Saya cuma menulis rencana dengan serius setiap hari.') },
            {
              reply: say(['因为', '我', '比', '你', '聪明', '。'], "Because I'm smarter than you.", 'Karena saya lebih pintar darimu.'),
              reaction: say(['你', '怎么', '这么', '说话', '啊', '？'], 'How can you talk like that?', 'Kok bicaranya begitu?'),
            },
            {
              reply: say(['我', '不', '能', '告诉', '你', '。'], "I can't tell you.", 'Tidak bisa saya beri tahu.'),
              reaction: say(['这', '有', '什么', '不', '能', '说', '的', '？'], "What's there not to tell?", 'Apa yang tidak bisa diceritakan?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['明年', '我', '的', '目标', '是', '提高', '中文', '水平', '。'], 'My goal next year is to raise my level of Chinese.', 'Target saya tahun depan meningkatkan bahasa Mandarin.'),
          distractors: ['缺点', '绩效'],
        },
        { kind: K.Speak, sentence: RESULTS },
      ],
    },
  ],
};
