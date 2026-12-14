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

/** TASKS is the sticky note Manager Zhang leaves on Dewi's desk on her second morning, written note-style. */
const TASKS: Material = {
  kind: MaterialKind.Notice,
  title: say(['今天', '的', '工作'], "Today's work", 'Pekerjaan hari ini'),
  rows: [
    { words: say(['检查', '报表'], 'Check the report', 'Periksa laporan'), side: '11:00' },
    { words: say(['给', '客人', '发', '邮件'], 'Email the visitor', 'Kirim email ke tamu'), side: '15:00' },
    { words: say(['准备', '明天', '的', '日程'], "Prepare tomorrow's schedule", 'Siapkan jadwal besok'), side: '17:00' },
    { words: say(['名单', '给', '小陈'], 'Guest list to Xiao Chen', 'Daftar nama untuk Xiao Chen') },
  ],
};

const CHECK_THIS = say(
  ['黛薇', '，', '你', '帮', '我', '检查', '一下', '这个', '报表', '。'],
  'Dewi, could you check this report for me?',
  'Dewi, tolong periksa laporan ini, ya.',
);
const BY_WHEN = say(['好', '的', '，', '几', '点', '以前', '要', '？'], 'Sure. By what time do you need it?', 'Baik. Paling lambat jam berapa, Pak?');
const BEFORE_ELEVEN = say(['十', '一', '点', '以前', '给', '我', '。'], 'Give it to me before eleven.', 'Berikan ke saya sebelum jam sebelas.');
const REPEAT_BACK = say(['好', '的', '，', '十', '一', '点', '以前', '给', '您', '。'], "OK, you'll have it before eleven.", 'Baik, sebelum jam sebelas saya berikan ke Bapak.');
const HOW_IS_IT = say(['报表', '怎么样', '了', '？'], "How's the report going?", 'Bagaimana laporannya?');
const TWO_ERRORS = say(
  ['检查', '好', '了', '，', '有', '两', '个', '地方', '不', '对', '。'],
  "It's checked. Two places are wrong.",
  'Sudah saya periksa. Ada dua bagian yang salah.',
);

/**
 * WORK_1F_TASKS is floor 1, unit 2 of the work line. On her second morning Manager Zhang hands
 * Dewi a sticky note of tasks. She learns to say yes the way a Chinese manager hears it: ask by
 * when, repeat the deadline back, and report when it is done. Dewi studied accounting, so the
 * report is where she shines. Scene words: 报表, 日程; names: 张经理, 小陈. All text is original.
 */
export const WORK_1F_TASKS: Unit = {
  id: 'work-1f-tasks',
  level: 3,
  title: { en: 'Take on a task', id: 'Menerima tugas' },
  scene: {
    en: 'Manager Zhang gives Dewi her first tasks: check a report, email a visitor, prepare a schedule',
    id: 'Manajer Zhang memberi Dewi tugas pertama: memeriksa laporan, mengirim email ke tamu, menyiapkan jadwal',
  },
  goal: {
    en: 'I can take a task from my manager, confirm the deadline and say when it is done.',
    id: 'Saya bisa menerima tugas dari atasan, memastikan tenggatnya, dan melapor kalau sudah selesai.',
  },
  emblem: '办',
  lessons: [
    {
      id: 'work-1f-tasks-l1',
      title: { en: 'Your manager and your desk', id: 'Atasan dan mejamu' },
      teaches: ['张经理', '小陈', '报表', '日程'],
      exercises: [
        {
          kind: K.NewWord,
          word: '张经理',
          example: say(['张经理', '是', '我', '的', '经理', '，', '他', '是', '中国', '人', '。'], 'Manager Zhang is my manager. He is Chinese.', 'Manajer Zhang atasan saya. Dia orang Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '小陈',
          example: say(['小陈', '是', '我', '的', '同事', '，', '他', '很', '热情', '。'], 'Xiao Chen is my colleague. He is very friendly.', 'Xiao Chen rekan kerja saya. Dia sangat ramah.'),
        },
        {
          kind: K.NewWord,
          word: '报表',
          example: say(['张经理', '让', '我', '检查', '这个', '报表', '。'], 'Manager Zhang asked me to check this report.', 'Manajer Zhang menyuruh saya memeriksa laporan ini.'),
        },
        {
          kind: K.NewWord,
          word: '日程',
          example: say(['明天', '的', '日程', '我', '已经', '发', '给', '大家', '了', '。'], "I've already sent tomorrow's schedule to everyone.", 'Jadwal besok sudah saya kirim ke semua orang.'),
        },
        { kind: K.ChooseMeaning, word: '报表', options: ['报表', '日程', '邮件'] },
        { kind: K.Match, words: ['报表', '日程', '邮件', '名单', '会议'] },
        { kind: K.Listen, word: '日程', options: ['日程', '报表', '小陈'] },
        {
          kind: K.Build,
          sentence: say(['我', '马上', '检查', '报表', '。'], "I'll check the report right away.", 'Saya segera periksa laporannya.'),
          distractors: ['日程', '邮件'],
        },
      ],
    },
    {
      id: 'work-1f-tasks-l2',
      title: { en: 'Read the task note', id: 'Baca catatan tugas' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: TASKS,
          question: say(['黛薇', '先', '做', '什么', '？'], 'What does Dewi do first?', 'Apa yang Dewi kerjakan dulu?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: TASKS,
          question: say(['几', '点', '以前', '要', '发', '邮件', '？'], 'By what time must the email go out?', 'Email harus dikirim sebelum jam berapa?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['黛薇', '，', '报表', '有点儿', '急', '，', '十', '一', '点', '以前', '给', '我', '，', '好', '吗', '？'],
            "Dewi, the report is a bit urgent. Can you get it to me before eleven?",
            'Dewi, laporannya agak mendesak. Tolong berikan ke saya sebelum jam sebelas, ya?',
          ),
          question: { en: 'When does the manager need the report?', id: 'Kapan manajer butuh laporannya?' },
          options: [
            { en: 'Before 11 am', id: 'Sebelum jam 11 pagi' },
            { en: 'Before 3 pm', id: 'Sebelum jam 3 sore' },
            { en: 'Tomorrow morning', id: 'Besok pagi' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: TASKS,
          question: say(['下班', '以前', '要', '准备', '什么', '？'], 'What must be ready before the end of the day?', 'Apa yang harus siap sebelum pulang kerja?'),
          answer: 2,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'A "yes" that a Chinese manager can trust', id: '"Ya" yang bisa dipegang atasan Tionghoa' },
            body: {
              en: 'To a Chinese manager, 好的 means "I will do it, on time". Before saying it, ask 几点以前要？ (by what time?) and repeat the deadline back. When you finish, say so without being asked: 张经理，报表检查好了。 Many managers judge a new assistant less on speed than on this habit of closing the loop.',
              id: 'Bagi atasan Tionghoa, 好的 berarti "akan saya kerjakan, tepat waktu". Sebelum mengucapkannya, tanyakan 几点以前要？ (paling lambat jam berapa?) lalu ulangi tenggatnya. Setelah selesai, laporkan tanpa ditanya: 张经理，报表检查好了。 Banyak atasan menilai asisten baru bukan dari cepatnya, tetapi dari kebiasaan melapor ini.',
            },
            example: say(['张经理', '，', '报表', '检查', '好', '了', '。'], "Manager Zhang, I've finished checking the report.", 'Pak Zhang, laporannya sudah selesai saya periksa.'),
          },
        },
      ],
    },
    {
      id: 'work-1f-tasks-l3',
      title: { en: 'Say yes the right way', id: 'Bilang ya dengan tepat' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: CHECK_THIS,
          options: [
            { reply: BY_WHEN },
            {
              reply: say(['我', '不', '会', '检查', '。'], "I don't know how to check it.", 'Saya tidak bisa memeriksanya.'),
              reaction: say(['你', '在', '大学', '学', '过_guo', '，', '你', '可以', '的', '。'], 'You studied this at university. You can do it.', 'Kamu sudah belajar ini di kampus. Kamu pasti bisa.'),
            },
            {
              reply: say(['我', '现在', '很', '忙', '。'], "I'm very busy right now.", 'Saya sedang sibuk sekali.'),
              reaction: say(['这个', '很', '重要', '，', '你', '先', '做', '这个', '。'], 'This is important. Do this first.', 'Ini penting. Kerjakan ini dulu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(CHECK_THIS), me(BY_WHEN)],
          prompt: BEFORE_ELEVEN,
          options: [
            { reply: REPEAT_BACK },
            {
              reply: say(['明天', '给', '您', '，', '行', '吗', '？'], 'Can I give it to you tomorrow?', 'Besok saya berikan, boleh?'),
              reaction: say(['不', '行', '，', '今天', '中午', '就', '要', '用', '。'], 'No, I need it at noon today.', 'Tidak bisa, siang ini sudah mau dipakai.'),
            },
            {
              reply: say(['十', '一', '点', '？', '我', '十', '一', '点', '吃', '饭', '。'], "Eleven? I have lunch at eleven.", 'Jam sebelas? Saya makan jam sebelas.'),
              reaction: say(['现在', '才', '九', '点', '，', '你', '有', '两', '个', '小时', '。'], "It's only nine now. You have two hours.", 'Sekarang baru jam sembilan. Kamu punya dua jam.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(BEFORE_ELEVEN), me(REPEAT_BACK)],
          prompt: HOW_IS_IT,
          options: [
            { reply: TWO_ERRORS },
            {
              reply: say(['我', '不', '知道', '。'], "I don't know.", 'Saya tidak tahu.'),
              reaction: say(['你', '还', '没有', '检查', '吗', '？'], "Haven't you checked it yet?", 'Belum kamu periksa?'),
            },
            {
              reply: say(['张经理', '，', '我', '要', '下班', '了', '。'], "Manager Zhang, I'm going home now.", 'Pak Zhang, saya mau pulang.'),
              reaction: say(['现在', '才', '十', '一', '点', '。', '先', '告诉', '我', '报表', '的', '问题', '。'], "It's only eleven. Tell me about the report first.", 'Sekarang baru jam sebelas. Ceritakan dulu masalah laporannya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: say(['黛薇', '，', '张经理', '让', '你', '做', '什么', '？'], 'Dewi, what did Manager Zhang ask you to do?', 'Dewi, Manajer Zhang menyuruhmu apa?'),
          options: [
            { reply: say(['检查', '报表', '，', '还', '要', '给', '客人', '发', '邮件', '。'], 'Check the report, and email a visitor too.', 'Memeriksa laporan, dan juga mengirim email ke tamu.') },
            {
              reply: say(['他', '让', '我', '回', '家', '。'], 'He told me to go home.', 'Dia menyuruh saya pulang.'),
              reaction: say(['真', '的', '吗', '？', '你', '是', '不', '是', '听', '错', '了', '？'], 'Really? Did you hear him wrong?', 'Masa? Kamu salah dengar, ya?'),
            },
            {
              reply: say(['我', '不', '认识', '张经理', '。'], "I don't know Manager Zhang.", 'Saya tidak kenal Manajer Zhang.'),
              reaction: say(['就', '是', '早上', '和', '你', '说话', '的', '那个', '经理', '啊', '。'], 'He is the manager who talked to you this morning.', 'Itu lho, manajer yang bicara denganmu tadi pagi.'),
            },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: REPEAT_BACK },
      ],
    },
    {
      id: 'work-1f-tasks-l4',
      title: { en: 'Challenge: a busy morning', id: 'Tantangan: pagi yang sibuk' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['黛薇', '，', '明天', '的', '日程', '下班', '以前', '发', '给', '大家', '，', '别', '忘', '了', '。'],
            "Dewi, send tomorrow's schedule to everyone before you leave. Don't forget.",
            'Dewi, kirim jadwal besok ke semua orang sebelum pulang. Jangan lupa.',
          ),
          question: { en: 'What must Dewi do before she leaves?', id: 'Apa yang harus Dewi lakukan sebelum pulang?' },
          options: [
            { en: "Send tomorrow's schedule to everyone", id: 'Mengirim jadwal besok ke semua orang' },
            { en: 'Check the report again', id: 'Memeriksa laporan lagi' },
            { en: 'Find a restaurant for the visitor', id: 'Mencari restoran untuk tamu' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['给', '客人', '的', '邮件', '发', '了', '吗', '？'], 'Has the email to the visitor gone out?', 'Email untuk tamu sudah dikirim?'),
          options: [
            { reply: say(['已经', '发', '了', '，', '客人', '也', '收到', '了', '。'], "It's sent, and the visitor has received it.", 'Sudah terkirim, tamunya juga sudah terima.') },
            {
              reply: say(['什么', '邮件', '？'], 'What email?', 'Email apa?'),
              reaction: say(['给', '客人', '的', '邮件', '，', '三', '点', '以前', '要', '发', '。'], 'The email to the visitor. It has to go out before three.', 'Email untuk tamu. Harus dikirim sebelum jam tiga.'),
            },
            {
              reply: say(['我', '明天', '发', '。'], "I'll send it tomorrow.", 'Besok saya kirim.'),
              reaction: say(['不', '行', '，', '客人', '今天', '要', '看', '。'], 'No, the visitor needs to read it today.', 'Tidak bisa, tamunya perlu membacanya hari ini.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Colleague,
          prompt: say(['你', '要', '帮忙', '吗', '？'], 'Do you need a hand?', 'Perlu dibantu?'),
          options: [
            say(['谢谢', '，', '我', '自己', '可以', '。'], 'Thanks, I can manage.', 'Terima kasih, saya bisa sendiri.'),
            say(['我', '不', '要', '帮', '你', '。'], "I don't want to help you.", 'Saya tidak mau membantumu.'),
            say(['我', '是', '新', '来', '的', '助理', '。'], "I'm the new assistant.", 'Saya asisten yang baru.'),
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: TASKS,
          question: say(['谁', '要', '名单', '？'], 'Who needs the guest list?', 'Siapa yang perlu daftar nama?'),
          answer: 3,
        },
        {
          kind: K.Build,
          sentence: TWO_ERRORS,
          distractors: ['日程', '邮件'],
        },
        { kind: K.Speak, sentence: say(['张经理', '，', '邮件', '已经', '发', '了', '。'], 'Manager Zhang, the email has gone out.', 'Pak Zhang, emailnya sudah terkirim.') },
      ],
    },
  ],
};
