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

const OFFICE = say(['雅加达', '办公室'], 'Jakarta office', 'Kantor Jakarta');

/** WEEKLY is Dewi's weekly report for Manager Zhang: what is done, what is half done, and one problem. */
const WEEKLY: Material = {
  kind: MaterialKind.Notice,
  title: say(['黛薇', '的', '周报'], "Dewi's weekly report", 'Laporan mingguan Dewi'),
  rows: [
    { words: say(['三', '月', '的', '报表'], "March's figures", 'Laporan angka bulan Maret'), side: '✓' },
    { words: say(['联系', '顾客'], 'Contact customers', 'Menghubungi pelanggan'), side: '8/10' },
    { words: say(['下', '周', '会议', '的', '材料'], "Papers for next week's meeting", 'Bahan rapat minggu depan'), side: '…' },
    { words: say(['还', '没有', '回复', '的', '顾客'], 'Customers who have not replied yet', 'Pelanggan yang belum membalas'), side: '2' },
  ],
};

const HOW_IS_IT = say(
  ['黛薇', '，', '上', '次', '的', '任务', '做', '得', '怎么样', '了', '？'],
  'Dewi, how are the tasks from last time going?',
  'Dewi, bagaimana tugas yang kemarin?',
);
const RESULT = say(
  ['报表', '已经', '完成', '了', '。', '十', '个', '顾客', '，', '我', '联系', '了', '八', '个', '。'],
  "The figures are done. Of the ten customers, I've contacted eight.",
  'Laporan angkanya sudah selesai. Dari sepuluh pelanggan, sudah saya hubungi delapan.',
);
const THE_OTHER_TWO = say(
  ['那', '另外', '两', '个', '呢', '？'],
  'And the other two?',
  'Lalu dua lainnya?',
);
const PROBLEM = say(
  ['他们', '一直', '没有', '回复', '邮件', '，', '我', '下午', '给', '他们', '打', '电话', '。'],
  "They still haven't answered my emails. I'll phone them this afternoon.",
  'Mereka belum juga membalas email. Sore ini saya telepon mereka.',
);
const WHEN_DONE = say(
  ['好', '。', '会议', '的', '材料', '什么', '时候', '能', '准备', '好', '？'],
  'Good. When will the meeting papers be ready?',
  'Baik. Bahan rapatnya kapan bisa siap?',
);
const FRIDAY = say(
  ['星期', '五', '以前', '一定', '完成', '，', '做', '好', '了', '我', '马上', '发', '给', '您', '。'],
  "They'll definitely be done before Friday. I'll send them to you as soon as they're ready.",
  'Pasti selesai sebelum Jumat. Begitu siap, langsung saya kirim ke Bapak.',
);

/**
 * WORK_3F_REPORT is floor 3, unit 1 of the work line. Dewi is now on the permanent staff as
 * Manager Zhang's assistant. On Friday she writes her weekly report and talks him through it:
 * results first, with numbers, then the problem and what she will do about it, then a deadline.
 * Scene words: 周报, 截图. All text is original.
 */
export const WORK_3F_REPORT: Unit = {
  id: 'work-3f-report',
  level: 4,
  title: { en: 'Report on your work', id: 'Melaporkan pekerjaan' },
  scene: {
    en: "Friday: Dewi writes her weekly report and talks her manager through it, results first",
    id: 'Hari Jumat: Dewi menulis laporan mingguan dan menjelaskannya kepada manajer, hasil lebih dulu',
  },
  goal: {
    en: 'I can tell my manager how far my work has got, with results, numbers and a time, and raise problems early.',
    id: 'Saya bisa memberi tahu manajer sejauh mana pekerjaan saya, dengan hasil, angka dan waktu, dan menyampaikan masalah lebih awal.',
  },
  emblem: '报',
  lessons: [
    {
      id: 'work-3f-report-l1',
      title: { en: 'The weekly report', id: 'Laporan mingguan' },
      teaches: ['周报', '截图'],
      exercises: [
        {
          kind: K.NewWord,
          word: '周报',
          example: say(['每', '个', '星期', '五', '下班', '以前', '，', '我', '要', '写', '周报', '。'], 'Every Friday before I leave, I write a weekly report.', 'Setiap Jumat sebelum pulang, saya menulis laporan mingguan.'),
        },
        {
          kind: K.NewWord,
          word: '截图',
          example: say(['我', '把', '报表', '的', '截图', '发', '给', '张经理', '了', '。'], 'I sent Manager Zhang a screenshot of the figures.', 'Saya sudah mengirim tangkapan layar laporan angka ke Manajer Zhang.'),
        },
        { kind: K.ChooseMeaning, word: '周报', options: ['周报', '报表', '日程'] },
        { kind: K.Listen, word: '截图', options: ['截图', '周报', '白板'] },
        { kind: K.Match, words: ['周报', '截图', '任务', '完成', '顾客'] },
        {
          kind: K.Build,
          sentence: say(['我', '下午', '把', '周报', '发', '给', '您', '。'], "I'll send you the weekly report this afternoon.", 'Sore ini saya kirim laporan mingguan ke Bapak.'),
          distractors: ['截图', '会议'],
        },
      ],
    },
    {
      id: 'work-3f-report-l2',
      title: { en: 'Read the weekly report', id: 'Baca laporan mingguan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: WEEKLY,
          question: say(['哪', '个', '任务', '已经', '完成', '了', '？'], 'Which task is already done?', 'Tugas mana yang sudah selesai?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: WEEKLY,
          question: say(['黛薇', '遇到', '了', '什么', '问题', '？'], 'What problem has Dewi run into?', 'Masalah apa yang dihadapi Dewi?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['黛薇', '，', '周报', '我', '看', '了', '。', '写', '得', '很', '清楚', '，', '下', '次', '把', '报表', '的', '截图', '也', '发', '给', '我', '。'],
            "Dewi, I've read the weekly report. It's very clear. Next time send me a screenshot of the figures too.",
            'Dewi, laporan mingguannya sudah saya baca. Jelas sekali. Lain kali kirim juga tangkapan layar laporan angkanya.',
          ),
          question: { en: 'What does the manager want next time?', id: 'Apa yang diminta manajer untuk lain kali?' },
          options: [
            { en: 'A screenshot of the figures as well', id: 'Tangkapan layar laporan angka juga' },
            { en: 'A shorter weekly report', id: 'Laporan mingguan yang lebih pendek' },
            { en: 'The report on Monday instead of Friday', id: 'Laporannya hari Senin, bukan Jumat' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: WEEKLY,
          question: say(['黛薇', '联系', '了', '几', '个', '顾客', '？'], 'How many customers has Dewi contacted?', 'Dewi sudah menghubungi berapa pelanggan?'),
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'What a Chinese manager wants from a report', id: 'Laporan yang diharapkan atasan Tionghoa' },
            body: {
              en: 'Lead with the result, then the problem, then what you will do about it, with numbers and a time: 完成了八个，还有两个，星期五以前做完. 差不多 or 还可以 tells your manager nothing. Bad news is better early than late, and you do not wait to be asked: when a task is done, say so (做好了，您看一下).',
              id: 'Mulailah dengan hasil, lalu masalah, lalu apa yang akan kamu lakukan, dengan angka dan waktu: 完成了八个，还有两个，星期五以前做完. 差不多 atau 还可以 tidak memberi informasi apa pun. Kabar buruk lebih baik disampaikan cepat, dan jangan menunggu ditanya: begitu tugas selesai, sampaikan (做好了，您看一下).',
            },
            example: say(['报表', '已经', '完成', '了', '，', '您', '看', '一下', '。'], 'The figures are done. Please have a look.', 'Laporan angkanya sudah selesai, silakan Bapak lihat.'),
          },
        },
      ],
    },
    {
      id: 'work-3f-report-l3',
      title: { en: 'Results first', id: 'Hasil lebih dulu' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: HOW_IS_IT,
          options: [
            { reply: RESULT },
            {
              reply: say(['差不多', '吧', '。'], 'More or less.', 'Kurang lebih, Pak.'),
              reaction: say(['差不多', '是', '多少', '？', '你', '说', '清楚', '一点儿', '。'], 'How much is "more or less"? Be a bit clearer.', '"Kurang lebih" itu berapa? Tolong lebih jelas.'),
            },
            {
              reply: say(['还', '可以', '，', '您', '别', '担心', '。'], "It's OK, don't worry.", 'Lumayan, Bapak jangan khawatir.'),
              reaction: say(['我', '不', '担心', '，', '我', '想', '知道', '结果', '。'], "I'm not worried. I want to know the result.", 'Saya tidak khawatir, saya ingin tahu hasilnya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(HOW_IS_IT), me(RESULT)],
          prompt: THE_OTHER_TWO,
          options: [
            { reply: PROBLEM },
            {
              reply: say(['他们', '不', '回复', '，', '我', '也', '没有', '办法', '。'], "They don't reply, there's nothing I can do.", 'Mereka tidak membalas, saya juga tidak bisa apa-apa.'),
              reaction: say(['别', '这么', '说', '，', '你', '可以', '给', '他们', '打', '电话', '。'], "Don't say that. You can phone them.", 'Jangan bilang begitu, kamu bisa menelepon mereka.'),
            },
            {
              reply: say(['我', '忘', '了', '。'], 'I forgot.', 'Saya lupa.'),
              reaction: say(['忘', '了', '？', '这', '两', '个', '顾客', '很', '重要', '。'], 'Forgot? These two customers are important.', 'Lupa? Dua pelanggan ini penting.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(THE_OTHER_TWO), me(PROBLEM)],
          prompt: WHEN_DONE,
          options: [
            { reply: FRIDAY },
            {
              reply: say(['我', '不', '知道', '，', '可能', '下', '个', '月', '吧', '。'], "I don't know. Maybe next month.", 'Saya tidak tahu, mungkin bulan depan.'),
              reaction: say(['下', '个', '月', '？', '会议', '是', '下', '个', '星期', '一', '！'], 'Next month? The meeting is next Monday!', 'Bulan depan? Rapatnya Senin depan!'),
            },
            {
              reply: say(['您', '什么', '时候', '要', '都', '可以', '。'], 'Whenever you need them.', 'Kapan pun Bapak perlu, bisa.'),
              reaction: say(['那', '你', '自己', '觉得', '什么', '时候', '能', '完成', '？'], 'Then when do you think you can finish?', 'Kalau begitu, menurutmu kapan bisa selesai?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Manager,
          prompt: say(['如果', '有', '困难', '，', '早', '一点儿', '告诉', '我', '。'], 'If you run into difficulties, tell me early.', 'Kalau ada kesulitan, beri tahu saya lebih awal.'),
          options: [
            say(['好', '的', '，', '有', '问题', '我', '马上', '告诉', '您', '。'], "Sure, if there's a problem I'll tell you straight away.", 'Baik, kalau ada masalah langsung saya sampaikan.'),
            say(['我', '没有', '困难', '，', '我', '什么', '都', '会', '。'], "I have no difficulties. I can do everything.", 'Saya tidak ada kesulitan, saya bisa semuanya.'),
            say(['周报', '在', '我', '的', '电脑', '里', '。'], 'The weekly report is on my computer.', 'Laporan mingguannya ada di komputer saya.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: RESULT },
      ],
    },
    {
      id: 'work-3f-report-l4',
      title: { en: 'Challenge: Friday report', id: 'Tantangan: laporan hari Jumat' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            {
              from: Character.Manager,
              sentence: say(['大家', '星期', '五', '下班', '以前', '把', '周报', '发', '给', '我', '。'], 'Everyone, send me your weekly report before you leave on Friday.', 'Semuanya, kirim laporan mingguan ke saya sebelum pulang hari Jumat.'),
            },
          ],
          reply: say(['收到', '，', '我', '下午', '就', '发', '。'], "Got it, I'll send it this afternoon.", 'Siap, sore ini saya kirim.'),
          distractors: ['明天', '截图'],
        },
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            {
              from: Character.Manager,
              sentence: say(['黛薇', '，', '报表', '有', '截图', '吗', '？'], 'Dewi, do you have a screenshot of the figures?', 'Dewi, ada tangkapan layar laporan angkanya?'),
            },
          ],
          reply: say(['有', '，', '我', '马上', '发', '给', '您', '。'], "Yes, I'll send it to you right away.", 'Ada, segera saya kirim ke Bapak.'),
          distractors: ['没有', '周报'],
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['给', '顾客', '打', '电话', '了', '吗', '？', '结果', '怎么样', '？'], 'Did you phone the customers? How did it go?', 'Sudah telepon pelanggannya? Bagaimana hasilnya?'),
          options: [
            { reply: say(['打', '了', '。', '一', '个', '下', '周', '来', '公司', '，', '另外', '一', '个', '还', '在', '考虑', '。'], 'I did. One is coming to the office next week; the other is still thinking it over.', 'Sudah. Satu akan datang ke kantor minggu depan, yang satu lagi masih mempertimbangkan.') },
            {
              reply: say(['电话', '很', '贵', '。'], 'Phone calls are expensive.', 'Telepon itu mahal.'),
              reaction: say(['公司', '的', '电话', '不', '要', '钱', '。', '结果', '呢', '？'], "The office phone is free. So what happened?", 'Telepon kantor gratis. Lalu hasilnya?'),
            },
            {
              reply: say(['我', '明天', '再', '告诉', '您', '。'], "I'll tell you tomorrow.", 'Besok saya kabari Bapak.'),
              reaction: say(['你', '已经', '打', '了', '，', '现在', '就', '可以', '说', '。'], "You've already called. You can tell me now.", 'Kamu sudah telepon, sekarang pun bisa cerita.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['有', '两', '个', '顾客', '还', '没有', '回复', '。'], "Two customers still haven't replied.", 'Ada dua pelanggan yang belum membalas.'),
          distractors: ['已经', '周报'],
        },
        { kind: K.Speak, sentence: FRIDAY },
      ],
    },
  ],
};
