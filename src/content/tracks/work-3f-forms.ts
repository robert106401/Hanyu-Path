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

/** CLAIM is Dewi's expense claim for the Sulawesi trip, amounts in rupiah. */
const CLAIM: Material = {
  kind: MaterialKind.Notice,
  title: say(['报销', '表格'], 'Expense claim form', 'Formulir klaim biaya'),
  rows: [
    { words: say(['机票'], 'Air tickets', 'Tiket pesawat'), side: 'Rp 4.800.000' },
    { words: say(['宾馆', '三', '个', '晚上'], 'Hotel, three nights', 'Hotel, tiga malam'), side: 'Rp 2.700.000' },
    { words: say(['打车'], 'Taxis', 'Taksi'), side: 'Rp 450.000' },
    { words: say(['一共'], 'Total', 'Total'), side: 'Rp 7.950.000' },
  ],
};

const RECEIPTS = say(
  ['黛薇', '，', '你', '的', '报销', '表格', '我', '看', '了', '。', '打车', '的', '票', '呢', '？'],
  "Dewi, I've looked at your expense form. Where are the taxi receipts?",
  'Dewi, formulir klaimmu sudah saya lihat. Struk taksinya mana?',
);
const ONE_MISSING = say(
  ['对不起', '，', '有', '一', '张', '票', '找', '不', '到', '了', '。', '我', '用', '手机', '打', '的', '车', '，', '可以', '给', '你', '看', '截图', '吗', '？'],
  "Sorry, I can't find one receipt. I booked that taxi on my phone. Can I show you a screenshot?",
  'Maaf, ada satu struk yang hilang. Taksinya saya pesan lewat ponsel. Boleh saya tunjukkan tangkapan layarnya?',
);
const APPROVED_Q = say(
  ['可以', '。', '还', '有', '，', '张经理', '审批', '了', '吗', '？'],
  "That's fine. Also, has Manager Zhang approved it?",
  'Boleh. Satu lagi, Manajer Zhang sudah menyetujui?',
);
const APPROVED = say(
  ['还', '没有', '，', '他', '今天', '下午', '回来', '，', '我', '请', '他', '审批', '。'],
  "Not yet. He's back this afternoon, and I'll ask him to approve it.",
  'Belum. Sore ini beliau kembali, saya minta beliau menyetujuinya.',
);
const DEADLINE_Q = say(
  ['好', '，', '每', '个', '月', '二', '十', '五', '号', '以前', '交', '，', '别', '忘', '了', '。'],
  "OK. Claims are in by the 25th of each month, don't forget.",
  'Oke. Diserahkan sebelum tanggal 25 setiap bulan, jangan lupa.',
);
const ON_TIME = say(
  ['好', '的', '，', '审批', '以后', '我', '明天', '上午', '交', '给', '你', '。'],
  "Sure. Once it's approved I'll hand it to you tomorrow morning.",
  'Baik, setelah disetujui besok pagi saya serahkan ke kamu.',
);

/**
 * WORK_3F_FORMS is floor 3, unit 5 of the work line. Back from Sulawesi, Dewi claims her trip
 * expenses: she fills in the form, explains a missing taxi receipt, gets Manager Zhang's approval
 * and hands it in before the monthly deadline. Xiao Chen now handles expense claims.
 * Scene words: 报销, 审批. All text is original.
 */
export const WORK_3F_FORMS: Unit = {
  id: 'work-3f-forms',
  level: 4,
  title: { en: 'Expenses and forms', id: 'Klaim dan formulir' },
  scene: {
    en: 'Back from the trip, Dewi claims her expenses: the form, the receipts, the approval and the deadline',
    id: 'Sepulang dinas, Dewi mengklaim biaya: formulir, struk, persetujuan dan batas waktu',
  },
  goal: {
    en: 'I can fill in an expense claim, know what receipts to hand in and by when, and explain when something is missing.',
    id: 'Saya bisa mengisi klaim biaya, tahu struk apa yang harus diserahkan dan kapan, dan menjelaskan kalau ada yang kurang.',
  },
  emblem: '表',
  lessons: [
    {
      id: 'work-3f-forms-l1',
      title: { en: 'Claims and approvals', id: 'Klaim dan persetujuan' },
      teaches: ['报销', '审批'],
      exercises: [
        {
          kind: K.NewWord,
          word: '报销',
          example: say(['出差', '的', '机票', '和', '宾馆', '公司', '都', '可以', '报销', '。'], 'The company pays back air tickets and hotels on business trips.', 'Tiket pesawat dan hotel saat dinas bisa diklaim ke perusahaan.'),
        },
        {
          kind: K.NewWord,
          word: '审批',
          example: say(['报销', '以前', '要', '请', '经理', '审批', '。'], 'Before you claim, the manager has to approve it.', 'Sebelum klaim, harus disetujui manajer dulu.'),
        },
        { kind: K.ChooseMeaning, word: '报销', options: ['报销', '工资', '奖金'] },
        { kind: K.Listen, word: '审批', options: ['审批', '报销', '表格'] },
        { kind: K.Match, words: ['报销', '审批', '表格', '票', '一共'] },
        {
          kind: K.Build,
          sentence: say(['张经理', '审批', '以后', '才', '能', '报销', '。'], "You can only claim once Manager Zhang has approved it.", 'Klaim baru bisa setelah Manajer Zhang menyetujui.'),
          distractors: ['表格', '以前'],
        },
      ],
    },
    {
      id: 'work-3f-forms-l2',
      title: { en: 'Read the claim form', id: 'Baca formulir klaim' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: CLAIM,
          question: say(['黛薇', '住', '了', '几', '个', '晚上', '宾馆', '？'], 'How many nights did Dewi stay in the hotel?', 'Berapa malam Dewi menginap di hotel?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: CLAIM,
          question: say(['一共', '要', '报销', '多少', '钱', '？'], 'How much is the claim in total?', 'Total klaimnya berapa?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Colleague,
          audio: say(
            ['黛薇', '，', '报销', '表格', '要', '写', '清楚', '你', '的', '部门', '，', '票', '要', '放', '在', '表格', '后面', '。'],
            'Dewi, write your department clearly on the expense form, and put the receipts behind the form.',
            'Dewi, tulis departemenmu dengan jelas di formulir klaim, dan taruh struknya di belakang formulir.',
          ),
          question: { en: 'What does Xiao Chen remind Dewi to do?', id: 'Apa yang diingatkan Xiao Chen kepada Dewi?' },
          options: [
            { en: 'Write her department clearly and put the receipts behind the form', id: 'Menulis departemennya dengan jelas dan menaruh struk di belakang formulir' },
            { en: 'Send the form by email instead of on paper', id: 'Mengirim formulir lewat email, bukan kertas' },
            { en: 'Ask the hotel for a new bill', id: 'Meminta tagihan baru ke hotel' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: CLAIM,
          question: say(['打车', '花', '了', '多少', '钱', '？'], 'How much did the taxis cost?', 'Taksinya habis berapa?'),
          answer: 2,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Claiming expenses in a Chinese company', id: 'Klaim biaya di perusahaan Tionghoa' },
            body: {
              en: 'Chinese finance teams are strict about proper receipts (in China, an official 发票). Approval comes before payment: no 审批, no money. Miss the monthly deadline and the claim may wait a month or be refused. In Indonesia, know the difference between a kwitansi and a faktur pajak, and make sure receipts carry the company name, not yours. Keep phone screenshots for app taxis.',
              id: 'Tim keuangan perusahaan Tionghoa ketat soal bukti resmi (di Tiongkok disebut 发票). Persetujuan dulu, baru pembayaran: tanpa 审批, tidak ada uang. Lewat batas waktu bulanan, klaim bisa tertunda sebulan atau ditolak. Di Indonesia, pahami beda kwitansi dan faktur pajak, dan pastikan struk atas nama perusahaan, bukan namamu. Simpan tangkapan layar untuk taksi online.',
            },
            example: say(['没有', '票', '就', '不', '能', '报销', '。'], "No receipt, no claim.", 'Tanpa struk tidak bisa klaim.'),
          },
        },
      ],
    },
    {
      id: 'work-3f-forms-l3',
      title: { en: 'A missing receipt', id: 'Struk yang hilang' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: RECEIPTS,
          options: [
            { reply: ONE_MISSING },
            {
              reply: say(['没有', '票', '也', '可以', '报销', '吧', '？'], "I can claim without receipts, right?", 'Tanpa struk juga bisa klaim, kan?'),
              reaction: say(['不', '行', '，', '没有', '票', '公司', '不', '能', '给', '钱', '。'], "No. Without receipts, the company can't pay.", 'Tidak bisa, tanpa struk perusahaan tidak bisa bayar.'),
            },
            {
              reply: say(['打车', '的', '钱', '不', '多', '，', '不', '用', '票', '。'], "The taxi money isn't much, no receipt needed.", 'Uang taksinya tidak banyak, tidak perlu struk.'),
              reaction: say(['钱', '多', '钱', '少', '都', '要', '票', '，', '这', '是', '公司', '的', '规定', '。'], "Big or small, you need a receipt. That's company rules.", 'Banyak atau sedikit tetap perlu struk, itu aturan perusahaan.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [they(RECEIPTS), me(ONE_MISSING)],
          prompt: APPROVED_Q,
          options: [
            { reply: APPROVED },
            {
              reply: say(['他', '一定', '会', '同意', '的', '，', '不', '用', '问', '。'], "He'll definitely agree, no need to ask.", 'Beliau pasti setuju, tidak perlu tanya.'),
              reaction: say(['不', '审批', '，', '我', '这里', '不', '能', '报销', '。'], "Without approval I can't process it.", 'Tanpa persetujuan, saya tidak bisa memproses klaimnya.'),
            },
            {
              reply: say(['审批', '是', '什么', '意思', '？'], 'What does 审批 mean?', 'Apa artinya 审批?'),
              reaction: say(['就', '是', '经理', '看', '了', '以后', '同意', '。'], 'It means the manager looks at it and agrees.', 'Artinya manajer melihat lalu menyetujui.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [they(APPROVED_Q), me(APPROVED)],
          prompt: DEADLINE_Q,
          options: [
            { reply: ON_TIME },
            {
              reply: say(['二', '十', '五', '号', '太', '早', '了', '，', '我', '下', '个', '月', '交', '。'], "The 25th is too early. I'll hand it in next month.", 'Tanggal 25 terlalu cepat, bulan depan saja saya serahkan.'),
              reaction: say(['下', '个', '月', '交', '，', '钱', '就', '要', '再', '等', '一', '个', '月', '。'], "Hand it in next month and you'll wait another month for the money.", 'Kalau bulan depan, uangnya harus menunggu sebulan lagi.'),
            },
            {
              reply: say(['你', '帮', '我', '交', '吧', '。'], 'You hand it in for me.', 'Kamu saja yang serahkan untuk saya.'),
              reaction: say(['我', '是', '收', '表格', '的', '人', '，', '你', '要', '自己', '交', '。'], "I'm the one who collects the forms. You hand yours in yourself.", 'Saya yang menerima formulir, kamu harus menyerahkan sendiri.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Manager,
          prompt: say(['表格', '我', '看', '了', '，', '没有', '问题', '，', '我', '审批', '了', '。'], "I've looked at the form. No problem, I've approved it.", 'Formulirnya sudah saya lihat, tidak masalah, sudah saya setujui.'),
          options: [
            say(['谢谢', '张经理', '，', '我', '马上', '交', '给', '小陈', '。'], "Thank you, Manager Zhang. I'll give it to Xiao Chen right away.", 'Terima kasih, Manajer Zhang. Segera saya serahkan ke Xiao Chen.'),
            say(['那', '钱', '您', '给', '我', '吧', '。'], 'Then you give me the money.', 'Kalau begitu Bapak yang kasih uangnya.'),
            say(['我', '没有', '票', '。'], "I don't have receipts.", 'Saya tidak punya struk.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: ONE_MISSING },
      ],
    },
    {
      id: 'work-3f-forms-l4',
      title: { en: 'Challenge: before the 25th', id: 'Tantangan: sebelum tanggal 25' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            {
              from: Character.Colleague,
              sentence: say(['这', '个', '月', '的', '报销', '请', '二', '十', '五', '号', '以前', '交', '。'], "Please hand in this month's expense claims before the 25th.", 'Klaim biaya bulan ini harap diserahkan sebelum tanggal 25.'),
            },
          ],
          reply: say(['收到', '，', '我', '明天', '交', '。'], "Got it, I'll hand mine in tomorrow.", 'Siap, besok saya serahkan.'),
          distractors: ['审批', '下'],
        },
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            {
              from: Character.Manager,
              sentence: say(['出差', '的', '报销', '表格', '发', '给', '我', '，', '我', '今天', '审批', '。'], "Send me your trip expense forms; I'll approve them today.", 'Kirim formulir klaim dinas ke saya, hari ini saya setujui.'),
            },
          ],
          reply: say(['好', '的', '，', '已经', '发', '到', '您', '的', '邮箱', '了', '。'], "Sure, I've sent it to your inbox.", 'Baik, sudah saya kirim ke email Bapak.'),
          distractors: ['票', '还'],
        },
        {
          kind: K.Spot,
          material: CLAIM,
          question: say(['哪', '一', '项', '最', '贵', '？'], 'Which item costs the most?', 'Item mana yang paling mahal?'),
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['有', '一', '张', '票', '找', '不', '到', '了', '。'], "I can't find one of the receipts.", 'Ada satu struk yang tidak ketemu.'),
          distractors: ['报销', '表格'],
        },
        { kind: K.Speak, sentence: ON_TIME },
      ],
    },
  ],
};
