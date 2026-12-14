import { Character, ExerciseKind as K, OverhearSetting, type Sentence, type Token, type Unit } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** OFFICE is the name of the Jakarta office's work group, shown at the top of every group chat. */
const OFFICE = say(['雅加达', '办公室'], 'Jakarta office', 'Kantor Jakarta');

const manager = (sentence: Sentence) => ({ from: Character.Manager, sentence });
const colleague = (sentence: Sentence) => ({ from: Character.Colleague, sentence });

const SAY_GOT_IT = say(
  ['张经理', '在', '微信群', '里', '说话', '，', '你', '要', '马上', '说', '收到', '。'],
  'When Manager Zhang posts in the group, you should say "got it" straight away.',
  'Kalau Manajer Zhang menulis di grup, kamu harus langsung bilang "siap".',
);

/**
 * WORK_1F_CHAT is floor 1, unit 5 of the work line. The office runs on a WeChat group: Dewi
 * learns from Xiao Chen why a quick 收到 matters, catches a delayed flight from a voice note,
 * and answers the manager in the group, building each reply from tiles (the new GroupReply
 * exercise). Scene word: 微信群. All text is original.
 */
export const WORK_1F_CHAT: Unit = {
  id: 'work-1f-chat',
  level: 3,
  title: { en: 'Work group messages', id: 'Pesan grup kerja' },
  scene: {
    en: "The office's WeChat group: read the manager's messages and reply fast and politely",
    id: 'Grup WeChat kantor: membaca pesan manajer dan membalas dengan cepat dan sopan',
  },
  goal: {
    en: 'I can read short messages in the work group and reply quickly and fittingly: got it, on it, done.',
    id: 'Saya bisa membaca pesan singkat di grup kerja dan membalas dengan cepat dan pantas: siap, segera, sudah.',
  },
  emblem: '群',
  lessons: [
    {
      id: 'work-1f-chat-l1',
      title: { en: 'The office group', id: 'Grup kantor' },
      teaches: ['微信群'],
      exercises: [
        {
          kind: K.NewWord,
          word: '微信群',
          example: say(['公司', '有', '一', '个', '微信群', '，', '大家', '都', '在', '里面', '。'], 'The company has a WeChat group, and everyone is in it.', 'Perusahaan punya grup WeChat, semua orang ada di dalamnya.'),
        },
        { kind: K.ChooseMeaning, word: '收到', options: ['收到', '马上', '同意'] },
        { kind: K.Listen, word: '微信群', options: ['微信群', '会议', '白板'] },
        { kind: K.Match, words: ['微信群', '收到', '马上', '邮件', '日程'] },
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [manager(say(['明天', '上午', '九', '点', '开会', '，', '大家', '别', '迟到', '。'], "Meeting tomorrow at nine. Don't be late, everyone.", 'Besok jam sembilan pagi rapat. Jangan terlambat, semuanya.'))],
          reply: say(['收到', '，', '我', '九', '点', '到', '。'], "Got it, I'll be there at nine.", 'Siap, saya datang jam sembilan.'),
          distractors: ['十', '迟到'],
        },
      ],
    },
    {
      id: 'work-1f-chat-l2',
      title: { en: 'News in the group', id: 'Kabar di grup' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['大家', '注意', '，', '客人', '的', '飞机', '晚点', '了', '，', '十', '一', '点', '才', '到', '。'],
            "Attention, everyone: the visitor's flight is delayed. It won't land until eleven.",
            'Perhatian semuanya: pesawat tamu terlambat. Baru mendarat jam sebelas.',
          ),
          question: { en: "What's the news?", id: 'Apa kabarnya?' },
          options: [
            { en: "The visitor's flight is late and lands at 11", id: 'Pesawat tamu terlambat dan mendarat jam 11' },
            { en: 'The visitor is coming one day early', id: 'Tamu datang sehari lebih awal' },
            { en: 'The meeting starts at 11 instead of 9', id: 'Rapat mulai jam 11, bukan jam 9' },
          ],
          answer: 0,
        },
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            manager(say(['客人', '的', '飞机', '晚点', '了', '，', '十', '一', '点', '到', '。'], "The visitor's flight is delayed; it lands at eleven.", 'Pesawat tamu terlambat, mendarat jam sebelas.')),
            colleague(say(['收到', '，', '我', '十', '点', '去', '机场', '。'], "Got it, I'll head to the airport at ten.", 'Siap, saya ke bandara jam sepuluh.')),
          ],
          reply: say(['收到', '，', '我', '马上', '告诉', '饭馆', '。'], "Got it, I'll let the restaurant know right away.", 'Siap, saya segera kabari restorannya.'),
          distractors: ['机场', '晚点'],
        },
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [manager(say(['黛薇', '，', '报表', '发', '给', '我', '了', '吗', '？'], 'Dewi, have you sent me the report?', 'Dewi, laporannya sudah dikirim ke saya?'))],
          reply: say(['发', '了', '，', '您', '看', '一下', '。'], "Yes, it's sent. Please have a look.", 'Sudah, silakan Bapak lihat.'),
          distractors: ['收到', '日程'],
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'The work group and 收到', id: 'Grup kerja dan 收到' },
            body: {
              en: 'Chinese companies, in Indonesia too, often run daily work through a WeChat group (sometimes WeCom or DingTalk) alongside WhatsApp. When the manager posts an instruction, a quick 收到 ("got it") shows you have seen it; silence can read as "not seen". Messages sometimes come in the evening: a short 收到 now and the task first thing in the morning is usually fine, but follow your team\'s habit. Keep the group for work: short texts rather than long voice notes, and no unrelated stickers or forwards.',
              id: 'Perusahaan Tiongkok, juga di Indonesia, sering mengatur pekerjaan sehari-hari lewat grup WeChat (kadang WeCom atau DingTalk) selain WhatsApp. Kalau manajer mengirim instruksi, balasan cepat 收到 ("siap") menunjukkan kamu sudah membacanya; diam bisa dianggap "belum dibaca". Pesan kadang datang malam hari: balas 收到 dulu dan kerjakan besok pagi biasanya tidak apa-apa, tetapi ikuti kebiasaan timmu. Pakai grup untuk urusan kerja: teks singkat, bukan pesan suara panjang, dan tanpa stiker atau pesan terusan yang tidak terkait.',
            },
            example: say(['收到', '，', '我', '马上', '发', '给', '您', '。'], "Got it, I'll send it to you right away.", 'Siap, segera saya kirim ke Bapak.'),
          },
        },
      ],
    },
    {
      id: 'work-1f-chat-l3',
      title: { en: "Xiao Chen's tips", id: 'Tips dari Xiao Chen' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: SAY_GOT_IT,
          options: [
            { reply: say(['明白', '了', '，', '我', '以后', '马上', '说', '收到', '。'], 'Got it. From now on I\'ll say "got it" straight away.', 'Mengerti, mulai sekarang saya langsung bilang "siap".') },
            {
              reply: say(['为什么', '？', '我', '很', '忙', '。'], "Why? I'm busy.", 'Kenapa? Saya sibuk.'),
              reaction: say(['张经理', '要', '知道', '你', '看见', '了', '。'], 'Manager Zhang needs to know you have seen it.', 'Manajer Zhang perlu tahu kamu sudah melihatnya.'),
            },
            {
              reply: say(['我', '不', '喜欢', '微信群', '。'], "I don't like WeChat groups.", 'Saya tidak suka grup WeChat.'),
              reaction: say(['上班', '的', '时候', '，', '大家', '都', '要', '用', '。'], 'At work, everyone has to use it.', 'Di kantor, semua orang harus memakainya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: say(
            ['晚上', '十', '点', '，', '张经理', '在', '微信群', '里', '要', '明天', '的', '日程', '，', '你', '怎么办', '？'],
            "At ten at night Manager Zhang asks in the group for tomorrow's schedule. What do you do?",
            'Jam sepuluh malam Manajer Zhang minta jadwal besok di grup. Apa yang kamu lakukan?',
          ),
          options: [
            { reply: say(['我', '先', '说', '收到', '，', '然后', '马上', '发', '给', '他', '。'], 'First I say "got it", then I send it to him right away.', 'Saya balas "siap" dulu, lalu segera kirim ke dia.') },
            {
              reply: say(['我', '睡觉', '了', '，', '不', '看', '。'], "I'm asleep, I don't look.", 'Saya sudah tidur, tidak lihat.'),
              reaction: say(['可以', '先', '说', '收到', '，', '明天', '早上', '再', '发', '。'], 'You can say "got it" first and send it in the morning.', 'Kamu bisa balas "siap" dulu, besok pagi baru kirim.'),
            },
            {
              reply: say(['我', '给', '他', '打电话', '。'], "I phone him.", 'Saya telepon dia.'),
              reaction: say(['太', '晚', '了', '，', '在', '微信群', '里', '说', '就', '可以', '。'], "It's too late for a call. Writing in the group is enough.", 'Sudah terlalu malam. Cukup tulis di grup.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: say(['黛薇', '，', '你', '有', '客人', '的', '电话', '号码', '吗', '？'], "Dewi, do you have the visitor's phone number?", 'Dewi, kamu punya nomor telepon tamu?'),
          options: [
            { reply: say(['有', '，', '我', '马上', '发', '给', '你', '。'], "Yes, I'll send it to you now.", 'Ada, segera saya kirim ke kamu.') },
            {
              reply: say(['我', '的', '号码', '是', '这个', '。'], 'This is my number.', 'Ini nomor saya.'),
              reaction: say(['我', '要', '的', '是', '客人', '的', '号码', '。'], 'I need the visitor\'s number.', 'Yang saya perlu nomor tamu.'),
            },
            {
              reply: say(['客人', '不', '喜欢', '打电话', '。'], "The visitor doesn't like phone calls.", 'Tamunya tidak suka ditelepon.'),
              reaction: say(['你', '怎么', '知道', '？', '我', '要', '去', '机场', '接', '他', '。'], "How do you know? I have to pick him up at the airport.", 'Kok kamu tahu? Saya harus menjemputnya di bandara.'),
            },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['收到', '，', '我', '马上', '发', '给', '您', '。'], "Got it, I'll send it to you right away.", 'Siap, segera saya kirim ke Bapak.') },
      ],
    },
    {
      id: 'work-1f-chat-l4',
      title: { en: 'Challenge: a full day in the group', id: 'Tantangan: sehari di grup' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [manager(say(['星期', '五', '的', '日程', '，', '谁', '有', '？'], "Who has Friday's schedule?", 'Siapa yang punya jadwal hari Jumat?'))],
          reply: say(['我', '有', '，', '我', '马上', '发', '。'], "I do. I'll send it now.", 'Saya punya, segera saya kirim.'),
          distractors: ['收到', '报表'],
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['明天', '上午', '不', '开会', '了', '，', '下午', '三', '点', '开', '，', '在', '会议', '室', '。'],
            "No meeting tomorrow morning. We'll meet at three in the afternoon, in the meeting room.",
            'Besok pagi tidak jadi rapat. Rapatnya jam tiga sore, di ruang rapat.',
          ),
          question: { en: "When is tomorrow's meeting now?", id: 'Jadi rapat besok jam berapa?' },
          options: [
            { en: '3 pm, in the meeting room', id: 'Jam 3 sore, di ruang rapat' },
            { en: '9 am, in the meeting room', id: 'Jam 9 pagi, di ruang rapat' },
            { en: "3 pm, in the manager's office", id: 'Jam 3 sore, di ruang manajer' },
          ],
          answer: 0,
        },
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            manager(say(['明天', '下午', '三', '点', '开会', '。'], 'Meeting tomorrow at three in the afternoon.', 'Besok jam tiga sore rapat.')),
            manager(say(['黛薇', '，', '你', '也', '来', '。'], 'Dewi, you come too.', 'Dewi, kamu ikut juga.')),
          ],
          reply: say(['收到', '，', '我', '三', '点', '到', '。'], "Got it, I'll be there at three.", 'Siap, saya datang jam tiga.'),
          distractors: ['九', '会议'],
        },
        {
          kind: K.Respond,
          speaker: Character.Colleague,
          prompt: say(['你', '学', '得', '真', '快', '！'], "You're a fast learner!", 'Kamu cepat sekali belajarnya!'),
          options: [
            say(['是', '你', '教', '我', '的', '，', '谢谢', '你', '！'], 'You taught me. Thank you!', 'Kamu yang mengajari saya, terima kasih!'),
            say(['我', '不', '快', '，', '我', '很', '慢', '。'], "I'm not fast, I'm slow.", 'Saya tidak cepat, saya lambat.'),
            say(['我', '马上', '下班', '。'], "I'm leaving right away.", 'Saya segera pulang.'),
          ],
          answer: 0,
        },
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            manager(say(['今天', '大家', '都', '很', '认真', '，', '谢谢', '！'], 'Everyone worked hard today, thank you!', 'Hari ini semua bekerja dengan serius, terima kasih!')),
            colleague(say(['谢谢', '张经理', '！'], 'Thank you, Manager Zhang!', 'Terima kasih, Pak Zhang!')),
          ],
          reply: say(['谢谢', '张经理', '，', '明天', '见', '！'], 'Thank you, Manager Zhang. See you tomorrow!', 'Terima kasih, Pak Zhang. Sampai besok!'),
          distractors: ['再见', '收到'],
        },
        { kind: K.Speak, sentence: say(['收到', '，', '我', '三', '点', '到', '会议', '室', '。'], "Got it, I'll be in the meeting room at three.", 'Siap, jam tiga saya di ruang rapat.') },
      ],
    },
  ],
};
