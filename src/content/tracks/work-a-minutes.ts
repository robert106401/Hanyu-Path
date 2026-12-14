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

/** AGENDA is the Monday meeting's agenda on the whiteboard. */
const AGENDA: Material = {
  kind: MaterialKind.Notice,
  title: say(['星期', '一', '会议', '日程'], "Monday meeting agenda", 'Agenda rapat hari Senin'),
  rows: [
    { words: say(['上', '个', '月', '卖', '了', '多少', '车'], 'How many cars we sold last month', 'Berapa mobil yang terjual bulan lalu'), side: '1' },
    { words: say(['新', '的', '充电桩'], 'The new charging stations', 'Stasiun pengisian daya yang baru'), side: '2' },
    { words: say(['林总', '来', '雅加达', '的', '安排'], "Plans for Mr Lin's visit to Jakarta", 'Rencana kunjungan Pak Lin ke Jakarta'), side: '3' },
  ],
};

/** MINUTES is Dewi's minutes of the meeting: who does what, by when. */
const MINUTES: Material = {
  kind: MaterialKind.Notice,
  title: say(['星期', '一', '会议', '纪要'], 'Minutes of the Monday meeting', 'Notulen rapat hari Senin'),
  rows: [
    { words: say(['布迪', '，', '联系', '宾馆', '，', '星期', '三'], 'Budi: book the hotel, Wednesday', 'Budi: menghubungi hotel, Rabu') },
    { words: say(['小陈', '，', '准备', '林总', '的', '材料', '，', '星期', '四'], "Xiao Chen: prepare Mr Lin's papers, Thursday", 'Xiao Chen: menyiapkan bahan Pak Lin, Kamis') },
    { words: say(['张经理', '，', '去', '工厂', '看', '充电桩', '，', '下', '周'], 'Manager Zhang: see the charging stations at the factory, next week', 'Manajer Zhang: melihat stasiun pengisian di pabrik, minggu depan') },
    { words: say(['黛薇', '，', '发', '纪要', '，', '今天'], 'Dewi: send the minutes, today', 'Dewi: mengirim notulen, hari ini') },
  ],
};

const WHO_WRITES = say(
  ['今天', '的', '会议', '纪要', '谁', '来', '写', '？'],
  "Who's writing today's minutes?",
  'Siapa yang menulis notulen rapat hari ini?',
);
const I_WILL = say(
  ['我', '来', '写', '，', '下班', '以前', '发', '到', '微信群', '里', '。'],
  "I'll write them and post them to the WeChat group before I leave.",
  'Saya yang tulis, sebelum pulang saya kirim ke grup WeChat.',
);
const DONE_YET = say(
  ['纪要', '写', '好', '了', '吗', '？'],
  'Are the minutes written?',
  'Notulennya sudah selesai?',
);
const ASK_TIME = say(
  ['写', '好', '了', '。', '不过', '小陈', '的', '材料', '是', '星期', '四', '还是', '星期', '五', '？', '我', '没有', '听', '清楚', '。'],
  "Yes. But are Xiao Chen's papers due Thursday or Friday? I didn't catch it.",
  'Sudah. Tapi bahan Xiao Chen itu hari Kamis atau Jumat? Saya kurang dengar jelas.',
);
const WHAT_DO_I_DO = say(
  ['黛薇', '，', '刚才', '开会', '的', '时候', '我', '在', '打', '电话', '，', '我', '要', '做', '什么', '？'],
  'Dewi, I was on the phone during the meeting. What do I have to do?',
  'Dewi, waktu rapat tadi saya sedang telepon. Saya harus mengerjakan apa?',
);
const YOUR_TASK = say(
  ['你', '负责', '联系', '宾馆', '，', '星期', '三', '以前', '告诉', '张经理', '。'],
  "You're in charge of booking the hotel; tell Manager Zhang by Wednesday.",
  'Kamu bertanggung jawab menghubungi hotel, kabari Manajer Zhang paling lambat Rabu.',
);

/**
 * WORK_A_MINUTES is unit 2 of the work line's role pack A (Office & interpreting). At the Monday
 * meeting Dewi takes the minutes: she follows the agenda, notes who does what by when, asks about
 * the one deadline she missed instead of guessing, tells Budi his task, and leaves out what the
 * minutes should not hold. Scene word: 纪要 (日程 comes from floor 1). All text is original.
 */
export const WORK_A_MINUTES: Unit = {
  id: 'work-a-minutes',
  level: 4,
  title: { en: 'Take meeting notes', id: 'Mencatat notulen rapat' },
  scene: {
    en: 'Dewi takes the minutes of the Monday meeting and sends them to the work group',
    id: 'Dewi mencatat notulen rapat hari Senin dan mengirimnya ke grup kerja',
  },
  goal: {
    en: 'I can follow a short meeting, note who does what by when, and send the minutes to the work group.',
    id: 'Saya bisa mengikuti rapat singkat, mencatat siapa mengerjakan apa sampai kapan, dan mengirim notulennya ke grup kerja.',
  },
  emblem: '记',
  lessons: [
    {
      id: 'work-a-minutes-l1',
      title: { en: 'The minutes', id: 'Notulen' },
      teaches: ['纪要'],
      exercises: [
        {
          kind: K.NewWord,
          word: '纪要',
          example: say(['会议', '结束', '以后', '，', '黛薇', '把', '会议', '纪要', '发', '给', '大家', '。'], 'After the meeting, Dewi sends everyone the minutes.', 'Selesai rapat, Dewi mengirim notulen rapat ke semua orang.'),
        },
        { kind: K.ChooseMeaning, word: '纪要', options: ['纪要', '日程', '周报'] },
        { kind: K.Listen, word: '纪要', options: ['纪要', '会议', '记'] },
        {
          kind: K.Spot,
          material: AGENDA,
          question: say(['会议', '最后', '讨论', '什么', '？'], 'What is discussed last?', 'Apa yang dibahas terakhir?'),
          answer: 2,
        },
        { kind: K.Match, words: ['纪要', '日程', '负责', '宾馆', '讨论'] },
        {
          kind: K.Build,
          sentence: say(['我', '下班', '以前', '把', '纪要', '发', '到', '微信群', '里', '。'], "I'll post the minutes to the WeChat group before I leave.", 'Sebelum pulang saya kirim notulennya ke grup WeChat.'),
          distractors: ['日程', '明天'],
        },
      ],
    },
    {
      id: 'work-a-minutes-l2',
      title: { en: 'Who, what, by when', id: 'Siapa, apa, kapan' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['林总', '星期', '五', '到', '。', '布迪', '负责', '联系', '宾馆', '，', '星期', '三', '以前', '告诉', '我', '住', '哪儿', '。'],
            "Mr Lin arrives on Friday. Budi, you're in charge of the hotel: tell me where he's staying by Wednesday.",
            'Pak Lin tiba hari Jumat. Budi yang mengurus hotel, kabari saya tempatnya paling lambat Rabu.',
          ),
          question: { en: 'What goes in the minutes?', id: 'Apa yang dicatat di notulen?' },
          options: [
            { en: 'Budi: book the hotel, report by Wednesday', id: 'Budi: urus hotel, lapor paling lambat Rabu' },
            { en: 'Budi: meet Mr Lin at the airport on Wednesday', id: 'Budi: jemput Pak Lin di bandara hari Rabu' },
            { en: 'Manager Zhang: book the hotel by Friday', id: 'Manajer Zhang: pesan hotel paling lambat Jumat' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['充电桩', '的', '事', '今天', '先', '不', '决定', '，', '我', '下', '周', '去', '工厂', '看', '了', '再', '说', '。'],
            "We won't decide on the charging stations today. I'll go and see them at the factory next week, then we'll talk.",
            'Soal stasiun pengisian, hari ini belum diputuskan. Minggu depan saya lihat dulu di pabrik, baru dibahas lagi.',
          ),
          question: { en: 'What was decided about the charging stations?', id: 'Apa keputusan soal stasiun pengisian?' },
          options: [
            { en: 'Nothing yet: the manager will see them at the factory next week', id: 'Belum ada: minggu depan manajer melihatnya di pabrik' },
            { en: 'The company will buy them next week', id: 'Perusahaan akan membelinya minggu depan' },
            { en: 'The idea was dropped', id: 'Rencananya dibatalkan' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: MINUTES,
          question: say(['谁', '负责', '准备', '林总', '的', '材料', '？'], "Who is preparing Mr Lin's papers?", 'Siapa yang menyiapkan bahan Pak Lin?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: MINUTES,
          question: say(['哪', '件', '事', '今天', '就', '要', '做', '完', '？'], 'Which task has to be done today?', 'Tugas mana yang harus selesai hari ini?'),
          answer: 3,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Minutes in a Chinese company', id: 'Notulen di perusahaan Tionghoa' },
            body: {
              en: 'Send the minutes the same day, short and in points. Each point needs three things: who + what + by when (布迪，联系宾馆，星期三). Write down decisions and tasks, not every word, and leave out remarks that would embarrass someone. When you post them in the WeChat group, @ the people who own a task. Indonesian meetings often open with friendly small talk and end with a polite "nanti kita lihat": that is exactly when to ask "so who does this, and by when?" so the decision gets into the minutes.',
              id: 'Kirim notulen di hari yang sama, singkat dan berbentuk poin. Setiap poin perlu tiga hal: siapa + apa + sampai kapan (布迪，联系宾馆，星期三). Catat keputusan dan tugas, bukan setiap kata, dan jangan tulis ucapan yang membuat orang malu. Saat mengirim di grup WeChat, @ orang yang punya tugas. Rapat di Indonesia sering dibuka dengan obrolan santai dan ditutup dengan "nanti kita lihat" yang sopan: justru saat itulah tanyakan "jadi siapa yang mengerjakan, sampai kapan?" supaya keputusannya masuk notulen.',
            },
            example: say(['布迪', '，', '联系', '宾馆', '，', '星期', '三', '以前', '。'], 'Budi: book the hotel, by Wednesday.', 'Budi: menghubungi hotel, paling lambat Rabu.'),
          },
        },
      ],
    },
    {
      id: 'work-a-minutes-l3',
      title: { en: "Ask, don't guess", id: 'Tanya, jangan menebak' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: WHO_WRITES,
          options: [
            { reply: I_WILL },
            {
              reply: say(['大家', '都', '听', '到', '了', '，', '不', '用', '写', '吧', '。'], 'Everyone heard it. No need to write it down, is there?', 'Semua sudah dengar, tidak perlu ditulis, kan?'),
              reaction: say(['不', '写', '的话', '，', '下', '个', '星期', '谁', '还', '记得', '？'], "If it's not written down, who'll remember next week?", 'Kalau tidak ditulis, minggu depan siapa yang masih ingat?'),
            },
            {
              reply: say(['我', '写', '好', '了', '放', '在', '我', '的', '电脑', '里', '。'], "I'll write them and keep them on my computer.", 'Saya tulis lalu simpan di komputer saya.'),
              reaction: say(['放', '在', '你', '的', '电脑', '里', '，', '别人', '怎么', '看', '？'], 'On your computer? How will anyone else see them?', 'Disimpan di komputermu, orang lain bagaimana bisa lihat?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(WHO_WRITES), me(I_WILL)],
          prompt: DONE_YET,
          options: [
            { reply: ASK_TIME },
            {
              reply: say(['写', '好', '了', '，', '小陈', '的', '时间', '我', '自己', '写', '了', '星期', '五', '。'], "Yes. I put Friday for Xiao Chen myself.", 'Sudah, waktu Xiao Chen saya tulis sendiri hari Jumat.'),
              reaction: say(['别', '自己', '写', '，', '不', '清楚', '就', '问', '。', '是', '星期', '四', '。'], "Don't make it up. If you're not sure, ask. It's Thursday.", 'Jangan tulis sendiri, kalau tidak jelas tanya. Hari Kamis.'),
            },
            {
              reply: say(['还', '没有', '，', '我', '不', '知道', '怎么', '写', '。'], "Not yet. I don't know how to write them.", 'Belum, saya tidak tahu cara menulisnya.'),
              reaction: say(['很', '简单', '，', '写', '清楚', '谁', '，', '做', '什么', '，', '什么', '时候', '。'], "It's simple: write who, what and when.", 'Gampang, tulis jelas siapa, apa, dan kapan.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Teammate,
          history: [],
          prompt: WHAT_DO_I_DO,
          options: [
            { reply: YOUR_TASK },
            {
              reply: say(['你', '什么', '都', '不', '用', '做', '。'], "You don't need to do anything.", 'Kamu tidak perlu mengerjakan apa-apa.'),
              reaction: say(['是', '吗', '？', '我', '好像', '听', '到', '张经理', '说', '我', '的', '名字', '了', '。'], "Really? I think I heard Manager Zhang say my name.", 'Masa? Sepertinya saya dengar Manajer Zhang menyebut nama saya.'),
            },
            {
              reply: say(['你', '自己', '去', '问', '张经理', '吧', '。'], 'Go and ask Manager Zhang yourself.', 'Tanya sendiri ke Manajer Zhang saja.'),
              reaction: say(['你', '不', '是', '写', '了', '纪要', '吗', '？', '告诉', '我', '一下', '吧', '。'], "Didn't you write the minutes? Just tell me.", 'Bukannya kamu yang menulis notulen? Kasih tahu saya dong.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Manager,
          prompt: say(['我', '刚才', '说', '宾馆', '太', '贵', '的', '那', '句', '，', '纪要', '里', '不', '用', '写', '。'], "What I said about the hotel being too expensive, you don't need to put that in the minutes.", 'Yang tadi saya bilang hotelnya terlalu mahal, tidak perlu ditulis di notulen.'),
          options: [
            say(['好', '的', '，', '纪要', '里', '只', '写', '决定', '和', '任务', '。'], 'Sure, the minutes only have decisions and tasks.', 'Baik, notulen hanya berisi keputusan dan tugas.'),
            say(['可是', '大家', '都', '听', '到', '了', '，', '我', '要', '写', '。'], 'But everyone heard it; I have to write it.', 'Tapi semua sudah dengar, saya harus menulisnya.'),
            say(['宾馆', '在', '雅加达', '。'], 'The hotel is in Jakarta.', 'Hotelnya di Jakarta.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: YOUR_TASK },
      ],
    },
    {
      id: 'work-a-minutes-l4',
      title: { en: 'Challenge: send the minutes', id: 'Tantangan: kirim notulen' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            {
              from: Character.Manager,
              sentence: say(['黛薇', '，', '今天', '的', '纪要', '写', '好', '了', '吗', '？'], "Dewi, are today's minutes ready?", 'Dewi, notulen hari ini sudah selesai?'),
            },
          ],
          reply: say(['写', '好', '了', '，', '马上', '发', '。'], 'Done, sending them now.', 'Sudah, segera saya kirim.'),
          distractors: ['日程', '明天'],
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['纪要', '我', '看', '了', '。', '小陈', '说', '星期', '四', '来不及', '，', '他', '的', '时间', '写', '星期', '五', '吧', '，', '别', '的', '都', '没有', '问题', '。'],
            "I've read the minutes. Xiao Chen says Thursday is too tight, so put Friday for him; everything else is fine.",
            'Notulennya sudah saya baca. Xiao Chen bilang Kamis tidak keburu, jadi tulis Jumat untuk dia; yang lain tidak ada masalah.',
          ),
          question: { en: 'What should Dewi change?', id: 'Apa yang harus diubah Dewi?' },
          options: [
            { en: "Xiao Chen's deadline, to Friday", id: 'Tenggat Xiao Chen, jadi Jumat' },
            { en: "Budi's task, to Friday", id: 'Tugas Budi, jadi Jumat' },
            { en: 'Nothing; send it as it is', id: 'Tidak ada; kirim apa adanya' },
          ],
          answer: 0,
        },
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            {
              from: Character.Teammate,
              sentence: say(['黛薇', '，', '宾馆', '的', '事', '最', '晚', '星期', '几', '？'], "Dewi, what's the latest day for the hotel?", 'Dewi, urusan hotel paling lambat hari apa?'),
            },
          ],
          reply: say(['星期', '三', '以前', '。'], 'Before Wednesday.', 'Sebelum Rabu.'),
          distractors: ['四', '以后'],
        },
        {
          kind: K.Spot,
          material: MINUTES,
          question: say(['张经理', '下', '周', '要', '做', '什么', '？'], 'What will Manager Zhang do next week?', 'Apa yang akan dilakukan Manajer Zhang minggu depan?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['布迪', '负责', '联系', '宾馆', '，', '星期', '三', '以前', '。'], 'Budi is in charge of the hotel, by Wednesday.', 'Budi mengurus hotel, paling lambat Rabu.'),
          distractors: ['小陈', '材料'],
        },
        { kind: K.Speak, sentence: ASK_TIME },
      ],
    },
  ],
};
