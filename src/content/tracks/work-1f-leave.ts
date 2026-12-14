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

/** LEAVE is Dewi's leave request for Eid as it shows in the office's leave form, already approved. */
const LEAVE: Material = {
  kind: MaterialKind.Notice,
  title: say(['请假'], 'Leave request', 'Pengajuan cuti'),
  rows: [
    { words: say(['三', '月', '九', '号', '到', '十', '一', '号'], 'March 9 to 11', '9 sampai 11 Maret') },
    { words: say(['开斋节', '，', '回', '家', '看', '爸爸', '妈妈'], 'Eid: going home to see my parents', 'Idulfitri: pulang menjenguk orang tua') },
    { words: say(['工作', '小陈', '帮', '我', '做'], 'Xiao Chen covers my work', 'Pekerjaan saya dibantu Xiao Chen') },
    { words: say(['张经理', '同意', '了'], 'Approved by Manager Zhang', 'Disetujui Manajer Zhang') },
  ],
};

/** RAMADAN is the office's notice of working hours during Ramadan (the company's own choice, made up for the course). */
const RAMADAN: Material = {
  kind: MaterialKind.Notice,
  title: say(['斋月', '的', '时候'], 'During Ramadan', 'Selama bulan puasa'),
  rows: [
    { words: say(['上午', '八', '点', '上班'], 'Work starts at 8 am', 'Masuk kerja jam 8 pagi'), side: '8:00' },
    { words: say(['下午', '四', '点', '下班'], 'Work ends at 4 pm', 'Pulang kerja jam 4 sore'), side: '16:00' },
    { words: say(['中午', '不', '开会'], 'No meetings at midday', 'Tidak ada rapat siang hari') },
  ],
};

/**
 * WORK_1F_LEAVE is floor 1, unit 4 of the work line. In Dewi's second week she is late once,
 * falls ill once, and has to explain to Xiao Chen where she goes at midday (to pray) and what
 * Ramadan means for lunch and meetings; then she asks for leave over Eid. Scene words: 礼拜,
 * 斋月, 开斋节. 请假 is kept whole (请一天假 would need 假, an HSK 4 word). All text is original.
 */
export const WORK_1F_LEAVE: Unit = {
  id: 'work-1f-leave',
  level: 3,
  title: { en: 'Ask for time off', id: 'Minta izin' },
  scene: {
    en: 'Dewi is late, falls ill, explains prayer times and Ramadan, and asks for leave over Eid',
    id: 'Dewi terlambat, sakit, menjelaskan waktu salat dan bulan puasa, lalu minta cuti Lebaran',
  },
  goal: {
    en: "I can say I'll be late or ask for leave, and explain prayer times and Ramadan to Chinese colleagues.",
    id: 'Saya bisa memberi tahu kalau terlambat atau minta izin, dan menjelaskan waktu salat dan bulan puasa kepada rekan kerja Tionghoa.',
  },
  emblem: '假',
  lessons: [
    {
      id: 'work-1f-leave-l1',
      title: { en: 'Prayer, Ramadan and Eid', id: 'Salat, puasa, dan Lebaran' },
      teaches: ['礼拜', '斋月', '开斋节'],
      exercises: [
        {
          kind: K.NewWord,
          word: '礼拜',
          example: say(['我', '每', '天', '中午', '去', '礼拜', '。'], 'I go to pray every day at midday.', 'Setiap siang saya pergi salat.'),
        },
        {
          kind: K.NewWord,
          word: '斋月',
          example: say(['斋月', '的', '时候', '，', '我', '白天', '不', '吃', '饭', '。'], "During Ramadan I don't eat in the daytime.", 'Selama bulan puasa saya tidak makan di siang hari.'),
        },
        {
          kind: K.NewWord,
          word: '开斋节',
          example: say(['开斋节', '的', '时候', '，', '我们', '都', '回', '家', '。'], 'At Eid we all go home.', 'Saat Lebaran kami semua pulang kampung.'),
        },
        { kind: K.ChooseMeaning, word: '斋月', options: ['斋月', '开斋节', '礼拜'] },
        { kind: K.Listen, word: '开斋节', options: ['开斋节', '礼拜', '请假'] },
        { kind: K.Match, words: ['礼拜', '斋月', '开斋节', '请假', '迟到'] },
        {
          kind: K.Build,
          sentence: say(['斋月', '的', '时候', '，', '我', '白天', '不', '喝', '水', '。'], "During Ramadan I don't drink water in the daytime.", 'Selama bulan puasa saya tidak minum di siang hari.'),
          distractors: ['晚上', '礼拜'],
        },
      ],
    },
    {
      id: 'work-1f-leave-l2',
      title: { en: 'Late or ill', id: 'Terlambat atau sakit' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['黛薇', '，', '九', '点', '了', '，', '你', '怎么', '还', '没有', '来', '？'], "Dewi, it's nine. Why aren't you here yet?", 'Dewi, sudah jam sembilan. Kenapa kamu belum datang?'),
          options: [
            { reply: say(['对不起', '，', '路', '上', '车', '太', '多', '了', '，', '我', '晚', '二', '十', '分钟', '到', '。'], "Sorry, the traffic is bad. I'll be twenty minutes late.", 'Maaf, jalanan macet. Saya terlambat dua puluh menit.') },
            {
              reply: say(['我', '在', '家', '。'], "I'm at home.", 'Saya di rumah.'),
              reaction: say(['你', '在', '家', '？', '今天', '不', '上班', '吗', '？'], "At home? Aren't you working today?", 'Di rumah? Hari ini tidak masuk kerja?'),
            },
            {
              reply: say(['我', '每', '天', '九', '点', '起床', '。'], 'I get up at nine every day.', 'Saya bangun jam sembilan setiap hari.'),
              reaction: say(['我们', '九', '点', '上班', '，', '你', '知道', '吗', '？'], 'We start work at nine, you know?', 'Kita masuk kerja jam sembilan, kamu tahu?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['黛薇', '，', '你', '今天', '能', '来', '上班', '吗', '？'], 'Dewi, can you come in today?', 'Dewi, hari ini bisa masuk kerja?'),
          options: [
            { reply: say(['张经理', '，', '我', '发烧', '了', '，', '想', '请假', '，', '在', '家', '休息', '。'], "Manager Zhang, I've got a fever. I'd like to take sick leave and rest at home.", 'Pak Zhang, saya demam. Saya mau izin dan istirahat di rumah.') },
            {
              reply: say(['我', '能', '来', '，', '可是', '我', '不', '想', '来', '。'], "I can, but I don't want to.", 'Bisa, tapi saya tidak mau.'),
              reaction: say(['你', '是', '不', '是', '不', '舒服', '？'], 'Are you feeling unwell?', 'Kamu tidak enak badan?'),
            },
            {
              reply: say(['我', '在', '医院', '工作', '。'], 'I work at a hospital.', 'Saya bekerja di rumah sakit.'),
              reaction: say(['你', '在', '医院', '？', '你', '生病', '了', '吗', '？'], "You're at the hospital? Are you ill?", 'Kamu di rumah sakit? Kamu sakit?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['没关系', '，', '你', '在', '家', '休息', '。', '明天', '还', '不', '舒服', '，', '也', '可以', '请假', '。'],
            "That's fine, rest at home. If you still feel unwell tomorrow, you can take that day off too.",
            'Tidak apa-apa, istirahat di rumah. Kalau besok masih tidak enak badan, boleh izin juga.',
          ),
          question: { en: 'What does the manager say?', id: 'Apa kata manajer?' },
          options: [
            { en: 'Rest at home; take tomorrow off too if needed', id: 'Istirahat di rumah; besok boleh izin juga kalau perlu' },
            { en: 'Come in this afternoon if you feel better', id: 'Masuk sore ini kalau sudah membaik' },
            { en: 'Go to the hospital and send him a photo', id: 'Pergi ke rumah sakit dan kirim foto kepadanya' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: RAMADAN,
          question: say(['斋月', '的', '时候', '，', '几', '点', '下班', '？'], 'What time does work end during Ramadan?', 'Selama bulan puasa, pulang kerja jam berapa?'),
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Explaining prayer and Ramadan at work', id: 'Menjelaskan salat dan puasa di kantor' },
            body: {
              en: 'Many Chinese colleagues are new to Muslim practice. Say it simply and early, in terms of work: 我去礼拜，十分钟就回来. Mention Friday midday prayer (about an hour for men) before Friday meetings are set, and in Ramadan suggest morning meetings instead of lunch. Ask for Eid leave well ahead. Note: in spoken Chinese 礼拜 also means "week", so 礼拜天 is Sunday.',
              id: 'Banyak rekan kerja Tionghoa belum mengenal ibadah umat Muslim. Jelaskan dengan sederhana dan lebih awal, kaitkan dengan pekerjaan: 我去礼拜，十分钟就回来. Sampaikan soal salat Jumat (sekitar satu jam bagi laki-laki) sebelum rapat Jumat dijadwalkan, dan saat puasa usulkan rapat pagi sebagai ganti rapat makan siang. Ajukan cuti Lebaran jauh hari. Catatan: dalam bahasa lisan, 礼拜 juga berarti "minggu", jadi 礼拜天 adalah hari Minggu.',
            },
            example: say(['我', '去', '礼拜', '，', '十', '分钟', '就', '回来', '。'], "I'm going to pray. I'll be back in ten minutes.", 'Saya salat dulu, sepuluh menit lagi kembali.'),
          },
        },
      ],
    },
    {
      id: 'work-1f-leave-l3',
      title: { en: 'Where do you go at noon?', id: 'Ke mana kamu siang-siang?' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: say(['黛薇', '，', '你', '每', '天', '中午', '去', '哪儿', '？'], 'Dewi, where do you go every day at noon?', 'Dewi, setiap siang kamu ke mana?'),
          options: [
            { reply: say(['我', '去', '礼拜', '，', '差不多', '十', '分钟', '。'], 'I go to pray. It takes about ten minutes.', 'Saya pergi salat, kira-kira sepuluh menit.') },
            {
              reply: say(['我', '去', '睡觉', '。'], 'I go to sleep.', 'Saya pergi tidur.'),
              reaction: say(['在', '公司', '睡觉', '？', '张经理', '知道', '吗', '？'], 'Sleep at the office? Does Manager Zhang know?', 'Tidur di kantor? Manajer Zhang tahu?'),
            },
            {
              reply: say(['我', '不', '告诉', '你', '。'], "I'm not telling you.", 'Tidak mau kasih tahu.'),
              reaction: say(['好', '吧', '，', '我', '只是', '想', '问', '一下', '。'], 'OK… I was only asking.', 'Ya sudah, saya cuma mau tanya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: say(['斋月', '的', '时候', '，', '你', '白天', '吃', '饭', '吗', '？'], 'During Ramadan, do you eat in the daytime?', 'Selama bulan puasa, kamu makan di siang hari?'),
          options: [
            { reply: say(['不', '吃', '，', '也', '不', '喝', '水', '，', '太阳', '下', '山', '以后', '才', '吃', '。'], "No, and I don't drink water either. I only eat after sunset.", 'Tidak, minum juga tidak. Baru makan setelah matahari terbenam.') },
            {
              reply: say(['我', '不', '喜欢', '吃', '饭', '。'], "I don't like eating.", 'Saya tidak suka makan.'),
              reaction: say(['不', '是', '喜欢', '不', '喜欢', '，', '我', '是', '问', '斋月', '的', '时候', '。'], "It's not about liking it. I mean during Ramadan.", 'Bukan soal suka atau tidak. Maksud saya selama puasa.'),
            },
            {
              reply: say(['我', '每', '天', '吃', '三', '次', '。'], 'I eat three times a day.', 'Saya makan tiga kali sehari.'),
              reaction: say(['斋月', '的', '时候', '也', '是', '吗', '？'], 'During Ramadan too?', 'Saat puasa juga?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Colleague,
          prompt: say(['那', '中午', '我们', '吃', '饭', '的', '时候', '，', '要', '等', '你', '吗', '？'], 'So at lunchtime, should we wait for you?', 'Jadi waktu kami makan siang, perlu menunggumu?'),
          options: [
            say(['不', '用', '等', '我', '，', '你们', '吃', '吧', '。'], "No need to wait for me. Go ahead and eat.", 'Tidak usah menunggu saya, kalian makan saja.'),
            say(['我', '很', '饿', '，', '我们', '去', '吃', '吧', '。'], "I'm starving, let's go eat.", 'Saya lapar sekali, ayo makan.'),
            say(['我', '下午', '四', '点', '上班', '。'], 'I start work at four in the afternoon.', 'Saya masuk kerja jam empat sore.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['我', '去', '礼拜', '，', '十', '分钟', '就', '回来', '。'], "I'm going to pray. I'll be back in ten minutes.", 'Saya salat dulu, sepuluh menit lagi kembali.') },
      ],
    },
    {
      id: 'work-1f-leave-l4',
      title: { en: 'Challenge: leave for Eid', id: 'Tantangan: cuti Lebaran' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['黛薇', '，', '开斋节', '你', '有', '什么', '打算', '？'], 'Dewi, what are your plans for Eid?', 'Dewi, apa rencanamu untuk Lebaran?'),
          options: [
            { reply: say(['我', '想', '请假', '三', '天', '，', '回', '家', '看', '爸爸', '妈妈', '，', '可以', '吗', '？'], "I'd like three days' leave to go home and see my parents. Would that be OK?", 'Saya mau izin tiga hari untuk pulang menjenguk orang tua. Boleh, Pak?') },
            {
              reply: say(['我', '打算', '不', '工作', '了', '。'], "I plan to stop working.", 'Saya berencana berhenti bekerja.'),
              reaction: say(['什么', '？', '你', '不', '想', '在', '这儿', '工作', '了', '吗', '？'], "What? You don't want to work here any more?", 'Apa? Kamu tidak mau bekerja di sini lagi?'),
            },
            {
              reply: say(['开斋节', '是', '什么', '？'], "What's Eid?", 'Lebaran itu apa?'),
              reaction: say(['你', '不', '知道', '吗', '？', '我', '还', '想', '问', '你', '呢', '！'], "You don't know? I was going to ask you!", 'Kamu tidak tahu? Saya justru mau tanya kamu!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Manager,
          prompt: say(['可以', '。', '你', '的', '工作', '谁', '帮', '你', '做', '？'], 'Fine. Who will cover your work?', 'Boleh. Siapa yang membantu pekerjaanmu?'),
          options: [
            say(['小陈', '说', '他', '可以', '帮', '我', '。'], 'Xiao Chen says he can cover for me.', 'Xiao Chen bilang dia bisa membantu saya.'),
            say(['我', '不', '知道', '，', '您', '做', '吧', '。'], "I don't know. You do it.", 'Saya tidak tahu, Bapak saja yang kerjakan.'),
            say(['我', '回来', '以后', '不', '工作', '。'], "I won't work after I come back.", 'Setelah kembali saya tidak bekerja.'),
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: LEAVE,
          question: say(['黛薇', '请假', '做', '什么', '？'], 'What is Dewi taking leave for?', 'Dewi izin untuk apa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: LEAVE,
          question: say(['谁', '帮', '黛薇', '工作', '？'], "Who covers Dewi's work?", 'Siapa yang membantu pekerjaan Dewi?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Colleague,
          audio: say(
            ['黛薇', '，', '斋月', '的', '时候', '中午', '我们', '不', '叫', '你', '了', '，', '晚上', '一起', '吃', '饭', '吧', '！'],
            "Dewi, during Ramadan we won't call you for lunch. Let's have dinner together instead!",
            'Dewi, selama puasa kami tidak mengajakmu makan siang. Kita makan malam bersama saja, ya!',
          ),
          question: { en: 'What does Xiao Chen suggest?', id: 'Apa usul Xiao Chen?' },
          options: [
            { en: 'Having dinner together instead of lunch', id: 'Makan malam bersama sebagai ganti makan siang' },
            { en: 'Having lunch together every day', id: 'Makan siang bersama setiap hari' },
            { en: 'Not eating together this month', id: 'Tidak makan bersama bulan ini' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '发烧', '了', '，', '想', '请假', '。'], "I've got a fever and would like to take leave.", 'Saya demam dan mau izin.'),
          distractors: ['礼拜', '迟到'],
        },
        { kind: K.Speak, sentence: say(['开斋节', '的', '时候', '，', '我', '想', '请假', '三', '天', '。'], "I'd like three days' leave over Eid.", 'Saya mau izin tiga hari saat Lebaran.') },
      ],
    },
  ],
};
