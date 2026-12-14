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

/** TEST_GROUP is the practice group chat Ms Zhou opens for the test's role-play task. */
const TEST_GROUP = say(['经理', '办公室'], "Manager's office", 'Kantor manajer');
const manager = (sentence: Sentence) => ({ from: Character.Manager, sentence });

/** PLAN is the draft visit schedule Dewi must check: the airport pick-up is on the wrong day. */
const PLAN: Material = {
  kind: MaterialKind.Notice,
  title: say(['客人', '下', '星期', '的', '日程'], "The visitor's schedule next week", 'Jadwal tamu minggu depan'),
  rows: [
    { words: say(['星期', '一', '准备', '会议', '室'], 'Monday: prepare the meeting room', 'Senin: menyiapkan ruang rapat'), side: '15:00' },
    { words: say(['星期', '二', '去', '机场', '接', '客人'], 'Tuesday: meet the visitor at the airport', 'Selasa: menjemput tamu di bandara'), side: '15:00' },
    { words: say(['星期', '四', '参观', '展厅'], 'Thursday: visit the showroom', 'Kamis: mengunjungi ruang pamer'), side: '10:00' },
    { words: say(['星期', '四', '一起', '吃', '晚饭'], 'Thursday: dinner together', 'Kamis: makan malam bersama'), side: '19:00' },
    { words: say(['星期', '五', '送', '客人', '去', '机场'], 'Friday: take the visitor to the airport', 'Jumat: mengantar tamu ke bandara'), side: '08:00' },
  ],
};

/** EMAIL is the short email Dewi writes in the test, laid out in the usual Chinese format. */
const EMAIL: Material = {
  kind: MaterialKind.Screen,
  title: say(['邮件'], 'Email', 'Email'),
  rows: [
    { words: say(['林总', '您', '好', '！'], 'Dear Mr Lin,', 'Yth. Pak Lin,') },
    {
      words: say(['您', '的', '飞机', '星期', '三', '下午', '三', '点', '到', '，', '我们', '去', '机场', '接', '您', '。'], 'Your flight lands at 3 p.m. on Wednesday; we will meet you at the airport.', 'Pesawat Bapak tiba Rabu jam 3 sore; kami akan menjemput di bandara.'),
    },
    { words: say(['有', '问题', '请', '给', '我', '打电话', '。'], 'If anything comes up, please phone me.', 'Jika ada pertanyaan, silakan telepon saya.') },
    { words: say(['经理', '助理', '黛薇'], "Dewi, manager's assistant", 'Dewi, asisten manajer'), side: '0812' },
  ],
};

const FOUND = say(['你', '发现', '什么', '问题', '了', '？'], 'What problem did you find?', 'Masalah apa yang kamu temukan?');
const WRONG_DAY = say(
  ['客人', '星期', '三', '才', '到', '，', '星期', '二', '不', '用', '去', '机场', '，', '要', '改', '到', '星期', '三', '。'],
  "The visitor doesn't arrive until Wednesday, so there's no airport trip on Tuesday. It should move to Wednesday.",
  'Tamunya baru tiba hari Rabu, jadi Selasa tidak perlu ke bandara. Harus dipindah ke Rabu.',
);

/**
 * WORK_2F_TEST is floor 2, unit 5 of the work line. After the first interview Ms Zhou gives
 * Dewi a thirty-minute test of real assistant work: spot the wrong day on a visit schedule,
 * write a short email in the proper format, and answer the manager in a role-play group chat.
 * Scene word: 格式. All text is original.
 */
export const WORK_2F_TEST: Unit = {
  id: 'work-2f-test',
  level: 4,
  title: { en: 'On-the-spot tasks', id: 'Tugas di tempat' },
  scene: {
    en: 'A thirty-minute test: check a schedule, write an email in the right format, answer the manager',
    id: 'Tes tiga puluh menit: memeriksa jadwal, menulis email dengan format yang benar, menjawab manajer',
  },
  goal: {
    en: 'I can do short assistant tasks in Chinese under time pressure: check a schedule, write a formatted email, reply to my manager.',
    id: 'Saya bisa mengerjakan tugas asisten singkat dalam bahasa Mandarin dengan waktu terbatas: memeriksa jadwal, menulis email berformat, membalas manajer.',
  },
  emblem: '试',
  lessons: [
    {
      id: 'work-2f-test-l1',
      title: { en: 'A short test', id: 'Tes singkat' },
      teaches: ['格式'],
      exercises: [
        {
          kind: K.NewWord,
          word: '格式',
          example: say(['写', '工作', '邮件', '要', '注意', '格式', '。'], 'When you write a work email, mind the format.', 'Saat menulis email kerja, perhatikan formatnya.'),
        },
        { kind: K.ChooseMeaning, word: '格式', options: ['格式', '邮件', '日程'] },
        { kind: K.Listen, word: '格式', options: ['格式', '经济', '跳槽'] },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Recruiter,
          audio: say(
            ['你', '有', '三', '十', '分钟', '。', '先', '检查', '这', '个', '日程', '，', '再', '写', '一', '个', '邮件', '，', '要', '注意', '格式', '。'],
            'You have thirty minutes. First check this schedule, then write an email. Mind the format.',
            'Waktumu tiga puluh menit. Periksa jadwal ini dulu, lalu tulis email. Perhatikan formatnya.',
          ),
          question: { en: 'What are the two tasks?', id: 'Apa dua tugasnya?' },
          options: [
            { en: 'Check a schedule, then write an email', id: 'Memeriksa jadwal, lalu menulis email' },
            { en: 'Translate a letter, then phone a client', id: 'Menerjemahkan surat, lalu menelepon klien' },
            { en: 'Write an email, then book a restaurant', id: 'Menulis email, lalu memesan restoran' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: EMAIL,
          question: say(['邮件', '最后', '写', '的', '是', '什么', '？'], 'What goes at the end of the email?', 'Apa yang ditulis di akhir email?'),
          answer: 3,
        },
      ],
    },
    {
      id: 'work-2f-test-l2',
      title: { en: 'Check the schedule', id: 'Periksa jadwalnya' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PLAN,
          question: say(['客人', '星期', '三', '下午', '才', '到', '，', '哪', '一', '行', '有', '问题', '？'], 'The visitor only arrives on Wednesday afternoon. Which line is wrong?', 'Tamu baru tiba Rabu sore. Baris mana yang salah?'),
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [],
          prompt: FOUND,
          options: [
            { reply: WRONG_DAY },
            {
              reply: say(['没有', '问题', '，', '都', '对', '。'], 'No problems. It all looks right.', 'Tidak ada masalah, semuanya benar.'),
              reaction: say(['你', '再', '看', '看', '，', '客人', '星期', '几', '到', '？'], 'Look again. What day does the visitor arrive?', 'Coba lihat lagi. Tamunya tiba hari apa?'),
            },
            {
              reply: say(['星期', '四', '的', '事', '太', '多', '了', '。'], 'There is too much on Thursday.', 'Hari Kamis terlalu banyak acara.'),
              reaction: say(['星期', '四', '没有', '问题', '，', '你', '看', '看', '前面', '。'], 'Thursday is fine. Look further up.', 'Kamis tidak masalah. Lihat bagian atas.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [they(FOUND), me(WRONG_DAY)],
          prompt: say(['很', '好', '。', '那', '星期', '三', '几', '点', '去', '机场', '比较', '好', '？'], 'Good. So what time on Wednesday should you go to the airport?', 'Bagus. Jadi hari Rabu sebaiknya ke bandara jam berapa?'),
          options: [
            { reply: say(['飞机', '三', '点', '到', '，', '路', '上', '要', '一', '个', '小时', '，', '一', '点', '半', '出发', '比较', '好', '。'], "The flight lands at three and the drive takes an hour, so leaving at half past one is best.", 'Pesawat tiba jam tiga, perjalanan satu jam, jadi sebaiknya berangkat jam setengah dua.') },
            {
              reply: say(['三', '点', '出发', '。'], 'Leave at three.', 'Berangkat jam tiga.'),
              reaction: say(['三', '点', '出发', '，', '客人', '要', '等', '一', '个', '小时', '啊', '。'], 'Leave at three and the visitor waits an hour.', 'Berangkat jam tiga, tamunya harus menunggu satu jam.'),
            },
            {
              reply: say(['早上', '八', '点', '出发', '。'], 'Leave at eight in the morning.', 'Berangkat jam delapan pagi.'),
              reaction: say(['太', '早', '了', '，', '你', '要', '在', '机场', '等', '一', '天', '吗', '？'], 'Too early. Will you wait at the airport all day?', 'Terlalu pagi. Kamu mau menunggu seharian di bandara?'),
            },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: WRONG_DAY },
      ],
    },
    {
      id: 'work-2f-test-l3',
      title: { en: 'Write the email', id: 'Tulis emailnya' },
      teaches: [],
      exercises: [
        {
          kind: K.Respond,
          speaker: Character.Recruiter,
          prompt: say(['给', '林总', '的', '邮件', '，', '第', '一', '行', '写', '什么', '？'], "In the email to Mr Lin, what goes on the first line?", 'Di email untuk Pak Lin, baris pertama ditulis apa?'),
          options: [
            say(['林总', '您', '好', '！'], 'Dear Mr Lin,', 'Yth. Pak Lin,'),
            say(['喂', '，', '林总', '！'], 'Hey, Mr Lin!', 'Halo, Pak Lin!'),
            say(['我', '是', '黛薇', '。'], "I'm Dewi.", 'Saya Dewi.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['您', '的', '飞机', '星期', '三', '下午', '三', '点', '到', '。'], 'Your flight lands at 3 p.m. on Wednesday.', 'Pesawat Bapak tiba Rabu jam 3 sore.'),
          distractors: ['二', '送'],
        },
        {
          kind: K.Spot,
          material: EMAIL,
          question: say(['邮件', '里', '哪', '一', '行', '说', '飞机', '几', '点', '到', '？'], 'Which line of the email says when the flight lands?', 'Baris email mana yang menyebut jam pesawat tiba?'),
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'The format of a Chinese work email', id: 'Format email kerja berbahasa Mandarin' },
            body: {
              en: 'Line 1: the person and a greeting, 林总您好！ (more formal: 尊敬的林总, HSK 5). Then the point in one or two short sentences: what, when, where. Then what the reader can do: 有问题请给我打电话. End with your title and name on their own line, plus a phone number; 祝好 or 谢谢 are common closings. Write the subject line so it says the whole message (林总星期三接机安排). Chinese managers read on their phones, so keep it short, and check names, dates and times twice: a wrong day costs more than a plain sentence.',
              id: 'Baris 1: nama orangnya dan salam, 林总您好！ (lebih resmi: 尊敬的林总, HSK 5). Lalu intinya dalam satu atau dua kalimat pendek: apa, kapan, di mana. Lalu apa yang bisa dilakukan pembaca: 有问题请给我打电话. Akhiri dengan jabatan dan namamu di baris tersendiri, ditambah nomor telepon; 祝好 atau 谢谢 adalah penutup yang umum. Tulis subjek yang merangkum seluruh pesan (林总星期三接机安排). Manajer Tiongkok membaca di ponsel, jadi buat singkat, dan periksa nama, tanggal, dan jam dua kali: salah hari lebih merugikan daripada kalimat yang sederhana.',
            },
            example: say(['有', '问题', '请', '给', '我', '打电话', '。'], 'If anything comes up, please phone me.', 'Jika ada pertanyaan, silakan telepon saya.'),
          },
        },
        { kind: K.Speak, sentence: say(['写', '工作', '邮件', '要', '注意', '格式', '。'], 'When you write a work email, mind the format.', 'Saat menulis email kerja, perhatikan formatnya.') },
      ],
    },
    {
      id: 'work-2f-test-l4',
      title: { en: 'Challenge: the role-play task', id: 'Tantangan: tugas bermain peran' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: TEST_GROUP,
          messages: [manager(say(['明天', '的', '会议', '推迟', '到', '下午', '三', '点', '。'], "Tomorrow's meeting is moved to 3 p.m.", 'Rapat besok diundur ke jam 3 sore.'))],
          reply: say(['收到', '，', '我', '马上', '通知', '大家', '。'], "Got it, I'll let everyone know right away.", 'Siap, saya segera memberi tahu semuanya.'),
          distractors: ['推迟', '明天'],
        },
        {
          kind: K.GroupReply,
          group: TEST_GROUP,
          messages: [manager(say(['给', '林总', '的', '邮件', '发', '了', '吗', '？'], 'Has the email to Mr Lin gone out?', 'Email untuk Pak Lin sudah dikirim?'))],
          reply: say(['发', '了', '，', '格式', '也', '检查', '过_guo', '了', '。'], 'Yes, and I checked the format too.', 'Sudah, formatnya juga sudah saya periksa.'),
          distractors: ['没有', '日程'],
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Recruiter,
          audio: say(
            ['时间', '到', '了', '。', '你', '的', '日程', '改', '得', '很', '好', '，', '邮件', '的', '格式', '也', '没有', '问题', '。'],
            "Time's up. You fixed the schedule well, and the email format has no problems.",
            'Waktu habis. Jadwalnya kamu perbaiki dengan baik, format emailnya juga tidak bermasalah.',
          ),
          question: { en: "What does Ms Zhou think of Dewi's test?", id: 'Bagaimana pendapat Bu Zhou tentang tes Dewi?' },
          options: [
            { en: 'The schedule fix and the email format were both good', id: 'Perbaikan jadwal dan format email sama-sama bagus' },
            { en: 'The email was good but the schedule still has a mistake', id: 'Emailnya bagus tetapi jadwalnya masih salah' },
            { en: 'She ran out of time before finishing the email', id: 'Waktunya habis sebelum email selesai' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: PLAN,
          question: say(['星期', '五', '几', '点', '送', '客人', '去', '机场', '？'], 'What time on Friday does the visitor go to the airport?', 'Jumat jam berapa tamu diantar ke bandara?'),
          answer: 4,
        },
        { kind: K.Match, words: ['格式', '邮件', '日程', '通知', '推迟'] },
      ],
    },
  ],
};
