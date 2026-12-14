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

/** EMAIL is Dewi's email to Mr Lin about next week's meeting, as it looks on her screen before she sends it. */
const EMAIL: Material = {
  kind: MaterialKind.Screen,
  title: say(['下', '周', '会议', '的', '时间'], "Subject: next week's meeting time", 'Subjek: waktu rapat minggu depan'),
  rows: [
    { words: say(['林总'], 'To: Mr Lin', 'Kepada: Pak Lin'), side: 'To' },
    { words: say(['张经理'], 'Cc: Manager Zhang', 'Cc: Manajer Zhang'), side: 'Cc' },
    { words: say(['下', '周', '三', '上午', '十', '点', '，', '在', '雅加达', '办公室'], 'Next Wednesday, 10 a.m., at the Jakarta office', 'Rabu depan, jam 10 pagi, di kantor Jakarta') },
    { words: say(['会议', '日程', '一', '份'], 'One copy of the meeting agenda', 'Satu berkas agenda rapat'), side: 'PDF' },
  ],
};

const FIRST_LINE = say(
  ['给', '林总', '的', '邮件', '，', '第', '一', '句', '你', '怎么', '写', '？'],
  "How are you starting the email to Mr Lin?",
  'Email untuk Pak Lin, kalimat pertamanya kamu tulis bagaimana?',
);
const GREETING = say(['林总', '，', '您', '好', '！'], 'Dear Mr Lin, (lit. Mr Lin, hello!)', 'Yth. Pak Lin, (harfiah: Pak Lin, halo!)');
const COPY_ME = say(
  ['好', '。', '这', '封', '邮件', '也', '发', '给', '我', '一', '份', '。'],
  'Good. Send me a copy of this email too.',
  'Bagus. Email ini kirim juga satu ke saya.',
);
const COPY_YOU = say(
  ['好', '的', '，', '我', '也', '发', '给', '您', '一', '份', '。'],
  "Sure, I'll copy you in.",
  'Baik, saya kirim juga ke Bapak.',
);
const NO_REPLY = say(
  ['林总', '三', '天', '了', '还', '没有', '回复', '，', '你', '再', '写', '一', '封', '提醒', '他', '一下', '。'],
  "Mr Lin hasn't replied in three days. Write again and give him a nudge.",
  'Sudah tiga hari Pak Lin belum membalas. Tulis lagi untuk mengingatkannya.',
);
const REMINDER = say(
  ['林总', '，', '您', '好', '！', '不好意思', '打扰', '您', '，', '下', '周', '的', '会议', '时间', '，', '您', '看', '可以', '吗', '？'],
  'Dear Mr Lin, sorry to trouble you: does the meeting time next week suit you?',
  'Yth. Pak Lin, maaf mengganggu: apakah waktu rapat minggu depan cocok untuk Bapak?',
);

/**
 * WORK_A_EMAIL is unit 3 of the work line's role pack A (Office & interpreting). Dewi writes to
 * Mr Lin about next week's meeting: the right greeting, the point in the first line, the agenda
 * file, Manager Zhang copied in, a formal closing; then a polite reminder when no answer comes,
 * and a quick fix when she forgets the file. Scene words: 此致, 敬礼. All text is original.
 */
export const WORK_A_EMAIL: Unit = {
  id: 'work-a-email',
  level: 4,
  title: { en: 'Write a work email', id: 'Menulis email kerja' },
  scene: {
    en: 'Dewi emails a client about a meeting, copies her manager in and sends a polite reminder',
    id: 'Dewi mengirim email ke klien soal rapat, menyertakan manajernya, dan mengirim pengingat yang sopan',
  },
  goal: {
    en: 'I can write a polite work email with the right greeting and closing, say what it is about, attach a file, copy someone in, and remind someone politely.',
    id: 'Saya bisa menulis email kerja yang sopan dengan salam pembuka dan penutup yang tepat, menyebut pokok emailnya, melampirkan berkas, menyertakan orang lain, dan mengingatkan dengan sopan.',
  },
  emblem: '信',
  lessons: [
    {
      id: 'work-a-email-l1',
      title: { en: 'Opening and closing', id: 'Salam pembuka dan penutup' },
      teaches: ['此致', '敬礼'],
      exercises: [
        {
          kind: K.NewWord,
          word: '此致',
          example: say(['正式', '的', '邮件', '最后', '常常', '写', '此致', '敬礼', '。'], 'A formal email often ends with 此致敬礼 ("with respect").', 'Email resmi sering ditutup dengan 此致敬礼 ("hormat kami").'),
        },
        {
          kind: K.NewWord,
          word: '敬礼',
          example: say(['此致', '写', '在', '上面', '，', '敬礼', '写', '在', '下面', '。'], '此致 goes on top and 敬礼 on the line below.', '此致 ditulis di atas, 敬礼 di baris bawahnya.'),
        },
        { kind: K.ChooseMeaning, word: '敬礼', options: ['敬礼', '此致', '邮件'] },
        { kind: K.Listen, word: '此致', options: ['此致', '敬礼', '邮箱'] },
        { kind: K.Match, words: ['此致', '敬礼', '邮件', '回复', '提醒'] },
        {
          kind: K.Build,
          sentence: say(['邮件', '的', '最后', '写', '此致', '敬礼', '。'], 'At the end of the email, write 此致敬礼.', 'Di akhir email, tulis 此致敬礼.'),
          distractors: ['第', '回复'],
        },
      ],
    },
    {
      id: 'work-a-email-l2',
      title: { en: 'Read the email', id: 'Baca emailnya' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: EMAIL,
          question: say(['这', '封', '邮件', '是', '写', '给', '谁', '的', '？'], 'Who is this email to?', 'Email ini ditujukan kepada siapa?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: EMAIL,
          question: say(['邮件', '还', '发', '给', '了', '谁', '？'], 'Who else gets the email?', 'Email ini juga dikirim ke siapa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: EMAIL,
          question: say(['邮件', '里', '有', '什么', '文件', '？'], 'What file comes with the email?', 'Berkas apa yang ada di email itu?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Client,
          audio: say(
            ['黛薇', '，', '邮件', '收到', '了', '。', '下', '周', '三', '上午', '我', '有', '别的', '事', '，', '能', '不', '能', '改', '到', '下午', '两', '点', '？'],
            "Dewi, I got the email. I have something else on Wednesday morning; could we move it to two in the afternoon?",
            'Dewi, emailnya sudah saya terima. Rabu pagi saya ada urusan lain, bisa diganti jadi jam dua siang?',
          ),
          question: { en: 'What does Mr Lin ask for?', id: 'Apa yang diminta Pak Lin?' },
          options: [
            { en: 'Move the meeting to 2 p.m. on Wednesday', id: 'Pindahkan rapat ke Rabu jam 2 siang' },
            { en: 'Move the meeting to next Thursday', id: 'Pindahkan rapat ke Kamis depan' },
            { en: 'Send the agenda again', id: 'Kirim ulang agendanya' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'How a Chinese work email is built', id: 'Susunan email kerja dalam bahasa Mandarin' },
            body: {
              en: 'Open with the title and 您好 (林总，您好！) and put the point in the first sentence. Say in the text what is attached (会议日程在邮件里) and copy in whoever must know, usually your manager. Close formally with 此致 / 敬礼 on two lines, or with 谢谢！or 祝好！ in everyday mail, then your name, job and phone number. Answer a Chinese manager or client the same day; if you need longer, reply 收到，明天给您回复. Many Chinese colleagues live on WeChat, so after an important email a short WeChat message (邮件已经发了，您看一下) gets it read.',
              id: 'Buka dengan sapaan jabatan dan 您好 (林总，您好！), lalu sampaikan pokoknya di kalimat pertama. Sebutkan di isi email berkas apa yang dilampirkan (会议日程在邮件里) dan sertakan orang yang perlu tahu, biasanya atasanmu. Tutup secara resmi dengan 此致 / 敬礼 di dua baris, atau 谢谢！atau 祝好！ untuk email sehari-hari, lalu nama, jabatan dan nomor teleponmu. Balas manajer atau klien Tionghoa di hari yang sama; kalau perlu waktu, balas 收到，明天给您回复. Banyak rekan Tionghoa lebih sering memakai WeChat, jadi setelah email penting, pesan WeChat singkat (邮件已经发了，您看一下) membuatnya cepat dibaca.',
            },
            example: say(['林总', '，', '您', '好', '！', '会议', '日程', '在', '邮件', '里', '，', '请', '您', '看', '一下', '。'], 'Dear Mr Lin, the meeting agenda is in the email; please have a look.', 'Yth. Pak Lin, agenda rapat ada di email ini, silakan Bapak lihat.'),
          },
        },
      ],
    },
    {
      id: 'work-a-email-l3',
      title: { en: 'Polite on paper', id: 'Sopan dalam tulisan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: FIRST_LINE,
          options: [
            { reply: GREETING },
            {
              reply: say(['林总', '，', '你', '好', '吗', '？'], 'Mr Lin, how are you? (casual 你)', 'Pak Lin, apa kabar? (你, akrab)'),
              reaction: say(['给', '林总', '写', '邮件', '，', '要', '用', '您', '，', '不', '用', '你', '。'], 'Writing to Mr Lin, use 您, not 你.', 'Menulis ke Pak Lin, pakai 您, bukan 你.'),
            },
            {
              reply: say(['喂', '，', '林总', '！'], 'Hello? Mr Lin!', 'Halo? Pak Lin!'),
              reaction: say(['喂', '是', '打', '电话', '的', '时候', '说', '的', '。'], '喂 is what you say on the phone.', '喂 itu diucapkan waktu menelepon.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(FIRST_LINE), me(GREETING)],
          prompt: COPY_ME,
          options: [
            { reply: COPY_YOU },
            {
              reply: say(['您', '不', '是', '已经', '知道', '了', '吗', '？'], "Don't you already know about it?", 'Bukannya Bapak sudah tahu?'),
              reaction: say(['我', '知道', '，', '但是', '要', '让', '林总', '知道', '我', '也', '收到', '了', '。'], 'I do, but Mr Lin should see that I got it too.', 'Saya tahu, tapi Pak Lin perlu tahu saya juga menerimanya.'),
            },
            {
              reply: say(['我', '先', '发', '给', '林总', '，', '下', '周', '再', '发', '给', '您', '。'], "I'll send it to Mr Lin first and to you next week.", 'Saya kirim ke Pak Lin dulu, minggu depan baru ke Bapak.'),
              reaction: say(['一起', '发', '，', '这样', '大家', '都', '清楚', '。'], 'Send it together, so everyone is clear.', 'Kirim bersamaan, supaya semua jelas.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: NO_REPLY,
          options: [
            { reply: REMINDER },
            {
              reply: say(['林总', '，', '您', '为什么', '还', '不', '回复', '？'], "Mr Lin, why haven't you replied yet?", 'Pak Lin, kenapa belum juga membalas?'),
              reaction: say(['这样', '写', '太', '不', '客气', '了', '，', '林总', '会', '不', '高兴', '的', '。'], "That's far too blunt. Mr Lin won't like it.", 'Kalau ditulis begitu terlalu tidak sopan, Pak Lin bisa tidak senang.'),
            },
            {
              reply: say(['林总', '太', '忙', '了', '，', '不', '用', '提醒', '吧', '。'], "Mr Lin is very busy; let's not remind him.", 'Pak Lin sibuk sekali, tidak usah diingatkan.'),
              reaction: say(['不', '提醒', '的话', '，', '会议', '时间', '怎么', '定', '？'], "If we don't remind him, how do we fix the meeting time?", 'Kalau tidak diingatkan, bagaimana menentukan waktu rapatnya?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Client,
          prompt: say(['黛薇', '，', '不好意思', '，', '回复', '晚', '了', '。', '下', '周', '三', '下午', '两', '点', '可以', '。'], 'Dewi, sorry for the late reply. Next Wednesday at two in the afternoon works.', 'Dewi, maaf terlambat membalas. Rabu depan jam dua siang bisa.'),
          options: [
            say(['谢谢', '林总', '！', '那', '就', '下', '周', '三', '下午', '两', '点', '，', '我', '把', '新', '的', '日程', '发', '给', '您', '。'], "Thank you, Mr Lin! Next Wednesday at two, then. I'll send you the new agenda.", 'Terima kasih, Pak Lin! Jadi Rabu depan jam dua siang, agenda barunya saya kirim ke Bapak.'),
            say(['您', '回复', '得', '太', '晚', '了', '。'], 'You replied far too late.', 'Bapak membalasnya terlalu lambat.'),
            say(['此致', '敬礼', '。'], 'With respect.', 'Hormat kami.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: REMINDER },
      ],
    },
    {
      id: 'work-a-email-l4',
      title: { en: 'Challenge: the missing file', id: 'Tantangan: berkas yang lupa' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: say(['黛薇', '，', '你', '给', '林总', '的', '邮件', '里', '没有', '日程', '啊', '。'], "Dewi, there's no agenda in your email to Mr Lin.", 'Dewi, di emailmu ke Pak Lin tidak ada agendanya.'),
          options: [
            { reply: say(['啊', '，', '我', '忘', '了', '放', '，', '马上', '再', '发', '一', '封', '。'], "Oh, I forgot to put it in. I'll send another one right away.", 'Aduh, saya lupa melampirkan, segera saya kirim satu lagi.') },
            {
              reply: say(['没关系', '，', '林总', '会', '自己', '找', '的', '。'], "Never mind, Mr Lin will find it himself.", 'Tidak apa-apa, Pak Lin akan cari sendiri.'),
              reaction: say(['他', '去', '哪儿', '找', '？', '日程', '只', '在', '我们', '这儿', '。'], "Where would he look? Only we have the agenda.", 'Dia mau cari di mana? Agendanya cuma ada di kita.'),
            },
            {
              reply: say(['日程', '不', '重要', '，', '时间', '写', '了', '就', '行', '。'], "The agenda doesn't matter; the time is written, that's enough.", 'Agenda tidak penting, yang penting waktunya sudah ditulis.'),
              reaction: say(['林总', '要', '先', '看', '日程', '，', '才', '知道', '要', '准备', '什么', '。'], 'Mr Lin needs the agenda first to know what to prepare.', 'Pak Lin perlu lihat agenda dulu supaya tahu apa yang harus disiapkan.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            {
              from: Character.Manager,
              sentence: say(['黛薇', '，', '林总', '回复', '了', '吗', '？', '几', '点', '？'], 'Dewi, has Mr Lin replied? What time?', 'Dewi, Pak Lin sudah membalas? Jam berapa?'),
            },
          ],
          reply: say(['回复', '了', '，', '下午', '两', '点', '。'], 'Yes, two in the afternoon.', 'Sudah, jam dua siang.'),
          distractors: ['上午', '十'],
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Client,
          audio: say(
            ['黛薇', '，', '日程', '收到', '了', '，', '谢谢', '。', '另外', '，', '请', '把', '工厂', '的', '地址', '也', '发', '给', '我', '。'],
            "Dewi, I got the agenda, thanks. Also, please send me the factory's address.",
            'Dewi, agendanya sudah saya terima, terima kasih. Satu lagi, tolong kirim juga alamat pabriknya.',
          ),
          question: { en: 'What else does Mr Lin want?', id: 'Apa lagi yang diminta Pak Lin?' },
          options: [
            { en: "The factory's address", id: 'Alamat pabrik' },
            { en: 'A new agenda', id: 'Agenda baru' },
            { en: "Manager Zhang's phone number", id: 'Nomor telepon Manajer Zhang' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: EMAIL,
          question: say(['会议', '在', '哪儿', '开', '？'], 'Where is the meeting?', 'Rapatnya di mana?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['不好意思', '打扰', '您', '，', '会议', '时间', '可以', '吗', '？'], 'Sorry to trouble you: does the meeting time work?', 'Maaf mengganggu, apakah waktu rapatnya bisa?'),
          distractors: ['为什么', '此致'],
        },
        { kind: K.Speak, sentence: COPY_YOU },
      ],
    },
  ],
};
