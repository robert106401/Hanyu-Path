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

/** SHOWROOM is the showroom staff's WeChat group. */
const SHOWROOM = say(['展厅', '微信群'], 'Showroom group', 'Grup ruang pamer');

/** SLIP is the after-sales slip Budi fills in when Mr Gao brings his car back (jt = juta, million rupiah). */
const SLIP: Material = {
  kind: MaterialKind.Notice,
  title: say(['高先生', '的', '车', '的', '售后'], "Mr Gao's car: after-sales", 'Mobil Pak Gao: purnajual'),
  rows: [
    { words: say(['已经', '开', '了'], 'Distance so far', 'Jarak sejauh ini'), side: '4.800 km' },
    { words: say(['第', '一', '次', '检查'], 'First check-up', 'Pemeriksaan pertama'), side: 'Sab 09:00' },
    { words: say(['左边', '车', '门', '有', '划痕'], 'Scratch on the left door', 'Goresan di pintu kiri') },
    { words: say(['划痕', '不', '在', '质保', '以内'], 'Scratch not under warranty', 'Goresan tidak bergaransi'), side: 'Rp 1,5 jt' },
  ],
};

const CHECK_ASK = say(
  ['我', '的', '车', '开', '了', '快', '五', '千', '公里', '了', '，', '要', '检查', '吗', '？'],
  'My car has done almost five thousand kilometres. Does it need a check-up?',
  'Mobil saya sudah hampir lima ribu kilometer. Perlu diperiksa?',
);
const BOOK_CHECK = say(
  ['要', '的', '，', '第', '一', '次', '检查', '免费', '。', '星期', '六', '上午', '九', '点', '方便', '吗', '？'],
  'Yes, the first check-up is free. Is nine on Saturday morning convenient?',
  'Perlu, pemeriksaan pertama gratis. Sabtu jam sembilan pagi bisa?',
);
const SCRATCH_ASK = say(
  ['左边', '车', '门', '有', '个', '划痕', '，', '质保', '管', '吗', '？'],
  "There's a scratch on the left door. Does the warranty cover it?",
  'Ada goresan di pintu kiri. Garansinya menanggung?',
);
const SCRATCH = say(
  ['这', '个', '不', '在', '质保', '以内', '，', '不过', '修', '起来', '不', '贵', '，', '大约', '一', '百', '五', '十', '万', '。'],
  "That isn't covered by the warranty, but it isn't expensive to fix: about one and a half million.",
  'Itu tidak termasuk garansi, tapi perbaikannya tidak mahal, sekitar satu setengah juta.',
);
const CHARGER_ASK = say(
  ['在', '家', '里', '装', '一', '个', '充电桩', '，', '要', '多少', '钱', '？'],
  'How much does it cost to install a charging station at home?',
  'Pasang stasiun pengisian di rumah berapa biayanya?',
);
const ILL_CHECK = say(
  ['我', '马上', '问', '一下', '售后', '，', '下午', '在', '微信', '上', '告诉', '您', '。'],
  "I'll check with after-sales right away and tell you on WeChat this afternoon.",
  'Saya segera tanyakan ke purnajual, sore ini saya kabari lewat WeChat.',
);
const FOLLOW_UP = say(
  ['高先生', '您', '好', '，', '我', '是', '布迪', '。', '上', '个', '星期', '您', '的', '车', '检查', '完', '了', '，', '现在', '开', '得', '怎么样', '？'],
  "Hello Mr Gao, it's Budi. Your car had its check-up last week. How is it driving now?",
  'Halo Pak Gao, saya Budi. Minggu lalu mobil Bapak sudah diperiksa, sekarang bagaimana rasanya?',
);

/**
 * WORK_D_SERVICE is the challenge unit of the work line's role pack D. Mr Gao, now an owner, is
 * back: a first check-up to book, a scratch the warranty does not cover, a charging question Budi
 * cannot answer on the spot, and a follow-up call that ends with a friend sent to the showroom.
 * Unlike the third floor's complaint unit, nobody is angry: the point is honesty about what is
 * covered and keeping the relationship going. Scene words: 划痕, 回访. All text is original.
 */
export const WORK_D_SERVICE: Unit = {
  id: 'work-d-service',
  level: 4,
  title: { en: 'Challenge: after-sales service', id: 'Tantangan: layanan purnajual' },
  scene: {
    en: 'Mr Gao comes back with his new car: Budi books the first check-up, is honest about a scratch and follows up afterwards',
    id: 'Pak Gao kembali dengan mobil barunya: Budi mengatur pemeriksaan pertama, jujur soal goresan dan menindaklanjuti setelahnya',
  },
  goal: {
    en: 'I can book a service, say honestly what the warranty covers, find out what I do not know, and follow up with the owner afterwards.',
    id: 'Saya bisa mengatur servis, jujur menjelaskan apa yang ditanggung garansi, mencari tahu yang belum saya ketahui, dan menindaklanjuti pemilik mobil setelahnya.',
  },
  emblem: '服',
  lessons: [
    {
      id: 'work-d-service-l1',
      title: { en: 'Scratches and follow-ups', id: 'Goresan dan tindak lanjut' },
      teaches: ['划痕', '回访'],
      exercises: [
        {
          kind: K.NewWord,
          word: '划痕',
          example: say(['停', '车', '的', '时候', '不', '小心', '，', '车', '门', '上', '有', '了', '划痕', '。'], 'He was careless parking, and now there is a scratch on the door.', 'Kurang hati-hati saat parkir, pintu mobilnya jadi tergores.'),
        },
        {
          kind: K.NewWord,
          word: '回访',
          example: say(['车', '检查', '完', '一', '个', '星期', '以后', '，', '我', '给', '顾客', '打', '电话', '回访', '。'], 'A week after the check-up, I call the customer to follow up.', 'Seminggu setelah pemeriksaan, saya menelepon pelanggan untuk tindak lanjut.'),
        },
        { kind: K.ChooseMeaning, word: '划痕', options: ['划痕', '照片', '原因'] },
        { kind: K.Listen, word: '回访', options: ['回访', '售后', '质保'] },
        { kind: K.Match, words: ['划痕', '回访', '售后', '质保', '检查'] },
        {
          kind: K.Build,
          sentence: say(['这', '个', '划痕', '不', '在', '质保', '以内', '。'], "This scratch isn't covered by the warranty.", 'Goresan ini tidak termasuk garansi.'),
          distractors: ['回访', '免费'],
        },
      ],
    },
    {
      id: 'work-d-service-l2',
      title: { en: 'The after-sales slip', id: 'Lembar purnajual' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Customer,
          audio: say(
            ['布迪', '，', '我', '是', '高先生', '。', '我', '的', '车', '开', '了', '快', '五', '千', '公里', '了', '，', '什么', '时候', '要', '检查', '？', '你', '有', '空', '回', '我', '一下', '。'],
            "Budi, it's Mr Gao. My car has done almost five thousand kilometres. When does it need a check-up? Get back to me when you have a moment.",
            'Budi, ini Pak Gao. Mobil saya sudah hampir lima ribu kilometer, kapan perlu diperiksa? Kalau sempat, balas saya ya.',
          ),
          question: { en: 'What does Mr Gao want to know?', id: 'Pak Gao ingin tahu apa?' },
          options: [
            { en: 'When his car needs its check-up', id: 'Kapan mobilnya perlu diperiksa' },
            { en: 'How much a new car costs', id: 'Berapa harga mobil baru' },
            { en: 'Where the nearest charging station is', id: 'Di mana stasiun pengisian terdekat' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: SLIP,
          question: say(['什么', '时候', '检查', '？'], 'When is the check-up?', 'Kapan pemeriksaannya?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: SLIP,
          question: say(['修', '划痕', '要', '多少', '钱', '？'], 'How much does fixing the scratch cost?', 'Perbaikan goresan berapa biayanya?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: SLIP,
          question: say(['车', '开', '了', '多少', '公里', '？'], 'How far has the car been driven?', 'Mobilnya sudah jalan berapa kilometer?'),
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'The sale is where it starts', id: 'Penjualan baru awalnya' },
            body: {
              en: 'For many Chinese buyers the salesperson stays “their” contact after the sale: they will message you on WeChat about a check-up, a scratch or a charger, and expect a quick reply. Be honest about what the warranty does not cover; a straight “this one is not covered, but it costs little” keeps trust. If you do not know, say you will check and reply the same day. A follow-up call a week after a service is remembered, and happy owners send friends to you.',
              id: 'Bagi banyak pembeli Tionghoa, penjual tetap menjadi kontak “mereka” setelah penjualan: mereka akan mengirim WeChat soal pemeriksaan, goresan atau pengisi daya, dan mengharapkan balasan cepat. Jujurlah tentang apa yang tidak ditanggung garansi; “yang ini tidak ditanggung, tapi biayanya kecil” menjaga kepercayaan. Kalau tidak tahu, katakan akan dicek dan balas di hari yang sama. Telepon tindak lanjut seminggu setelah servis akan diingat, dan pemilik yang puas akan mengirim temannya kepada Anda.',
            },
            example: say(['这', '个', '我', '马上', '问', '一下', '，', '下午', '告诉', '您', '。'], "I'll check that right away and tell you this afternoon.", 'Itu segera saya tanyakan, sore nanti saya kabari.'),
          },
        },
      ],
    },
    {
      id: 'work-d-service-l3',
      title: { en: 'What the warranty covers', id: 'Yang ditanggung garansi' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: CHECK_ASK,
          options: [
            { reply: BOOK_CHECK },
            {
              reply: say(['不', '用', '检查', '，', '电动车', '不', '会', '坏', '。'], "No need, electric cars don't break down.", 'Tidak perlu diperiksa, mobil listrik tidak bisa rusak.'),
              reaction: say(['真', '的', '吗', '？', '说明书', '上', '写', '着', '要', '检查', '啊', '。'], "Really? The manual says it needs a check-up.", 'Masa? Di buku petunjuk tertulis harus diperiksa.'),
            },
            {
              reply: say(['您', '打', '售后', '电话', '吧', '，', '车', '已经', '卖', '了', '。'], "Call after-sales. The car's already sold.", 'Telepon purnajual saja, mobilnya kan sudah terjual.'),
              reaction: say(['车', '卖', '完', '了', '，', '你', '就', '不', '管', '了', '？'], 'Now the car is sold, you no longer care?', 'Mobil sudah terjual, kamu tidak peduli lagi?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: SCRATCH_ASK,
          options: [
            { reply: SCRATCH },
            {
              reply: say(['管', '，', '什么', '都', '免费', '！'], "Yes, everything's free!", 'Ditanggung, semuanya gratis!'),
              reaction: say(['什么', '都', '免费', '？', '我', '不', '太', '相信', '。'], "Everything free? I don't quite believe that.", 'Semuanya gratis? Saya kurang percaya.'),
            },
            {
              reply: say(['这', '是', '您', '自己', '的', '问题', '。'], "That's your own problem.", 'Itu masalah Bapak sendiri.'),
              reaction: say(['我', '知道', '，', '可是', '你', '可以', '说', '得', '客气', '一点儿', '。'], 'I know, but you could say it more politely.', 'Saya tahu, tapi kamu bisa bicara lebih sopan.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: CHARGER_ASK,
          options: [
            { reply: ILL_CHECK },
            {
              reply: say(['大概', '一', '百', '块', '钱', '吧', '。'], 'About a hundred, I guess.', 'Kira-kira seratus, mungkin.'),
              reaction: say(['一', '百', '块', '？', '一', '百', '什么', '？', '你', '是', '不', '是', '在', '猜', '？'], 'A hundred? A hundred what? Are you guessing?', 'Seratus? Seratus apa? Kamu menebak, ya?'),
            },
            {
              reply: say(['这', '不', '是', '我', '的', '工作', '。'], "That's not my job.", 'Itu bukan pekerjaan saya.'),
              reaction: say(['车', '是', '你', '卖', '给', '我', '的', '啊', '。'], 'But you are the one who sold me the car.', 'Tapi kamu yang menjual mobil ini ke saya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Customer,
          prompt: say(['好', '，', '星期', '六', '上午', '九', '点', '我', '把', '车', '开', '过来', '。'], "OK, I'll bring the car over at nine on Saturday morning.", 'Oke, Sabtu jam sembilan pagi saya bawa mobilnya ke sana.'),
          options: [
            say(['好', '的', '，', '星期', '五', '我', '再', '发', '微信', '提醒', '您', '。'], "Great, I'll send you a WeChat reminder on Friday.", 'Baik, hari Jumat saya ingatkan lagi lewat WeChat.'),
            say(['您', '别', '迟到', '，', '我们', '很', '忙', '。'], "Don't be late, we're very busy.", 'Jangan terlambat, kami sibuk sekali.'),
            say(['划痕', '很', '贵', '。'], 'Scratches are expensive.', 'Goresan itu mahal.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: SCRATCH },
      ],
    },
    {
      id: 'work-d-service-l4',
      title: { en: 'Challenge: the follow-up', id: 'Tantangan: tindak lanjut' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: say(['喂', '，', '你', '好', '。'], 'Hello?', 'Halo?'),
          options: [
            { reply: FOLLOW_UP },
            {
              reply: say(['您', '的', '车', '还', '好', '吗', '？', '再见', '。'], 'Is your car OK? Goodbye.', 'Mobil Bapak baik-baik saja? Sampai jumpa.'),
              reaction: say(['等', '一下', '，', '你', '是', '谁', '啊', '？'], 'Wait, who is this?', 'Tunggu, ini siapa?'),
            },
            {
              reply: say(['您', '要', '不', '要', '再', '买', '一', '辆', '车', '？'], 'Would you like to buy another car?', 'Bapak mau beli mobil lagi?'),
              reaction: say(['你', '是', '谁', '？', '我', '已经', '有', '车', '了', '。'], 'Who is this? I already have a car.', 'Ini siapa? Saya sudah punya mobil.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Customer,
          history: [],
          prompt: say(['开', '得', '很', '好', '。', '对', '了', '，', '我', '朋友', '也', '想', '买', '电动车', '。'], "It drives very well. Oh, and a friend of mine wants to buy an electric car too.", 'Enak sekali dikendarai. Oh ya, teman saya juga mau beli mobil listrik.'),
          options: [
            { reply: say(['太', '好', '了', '，', '谢谢', '您', '！', '欢迎', '您', '朋友', '来', '展厅', '，', '我', '给', '他', '好好', '介绍', '。'], "That's great, thank you! Your friend is welcome at the showroom; I'll show him round properly.", 'Bagus sekali, terima kasih! Silakan teman Bapak datang ke ruang pamer, saya jelaskan baik-baik.') },
            {
              reply: say(['让', '他', '买', '最', '贵', '的', '那', '个', '车型', '吧', '。'], 'Tell him to buy the most expensive model.', 'Suruh dia beli model yang paling mahal.'),
              reaction: say(['他', '还', '不', '知道', '要', '什么', '呢', '。'], "He doesn't even know what he wants yet.", 'Dia sendiri belum tahu mau yang mana.'),
            },
            {
              reply: say(['好', '，', '那', '他', '自己', '来', '吧', '。'], 'Fine, he can come by himself, then.', 'Ya sudah, suruh dia datang sendiri.'),
              reaction: say(['我', '帮', '你', '介绍', '顾客', '，', '你', '就', '说', '这', '个', '？'], "I'm sending you a customer and that's all you say?", 'Saya bantu carikan pelanggan, kamu cuma bilang begitu?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.GroupReply,
          group: SHOWROOM,
          messages: [
            {
              from: Character.Manager,
              sentence: say(['这', '个', '星期', '的', '回访', '都', '做', '完', '了', '吗', '？'], "Are this week's follow-up calls all done?", 'Telepon tindak lanjut minggu ini sudah semua?'),
            },
          ],
          reply: say(['都', '做', '完', '了', '。'], 'All done.', 'Sudah semua.'),
          distractors: ['没有', '划痕'],
        },
        {
          kind: K.Spot,
          material: SLIP,
          question: say(['划痕', '在', '哪儿', '？'], 'Where is the scratch?', 'Goresannya di mana?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['第', '一', '次', '检查', '是', '免费', '的', '。'], 'The first check-up is free.', 'Pemeriksaan pertama gratis.'),
          distractors: ['划痕', '贵'],
        },
        { kind: K.Speak, sentence: ILL_CHECK },
      ],
    },
  ],
};
