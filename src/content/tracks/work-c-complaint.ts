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

const GROUP = say(['酒店', '的', '微信群'], 'Hotel staff group', 'Grup staf hotel');

/** BILL is the guest's bill at checkout; the fridge drinks line is the mistake. */
const BILL: Material = {
  kind: MaterialKind.Notice,
  title: say(['王', '先生', '结账'], "Mr Wang's bill", 'Tagihan Pak Wang'),
  rows: [
    { words: say(['海景房', '，', '三', '个', '晚上'], 'Sea-view room, three nights', 'Kamar pemandangan laut, tiga malam'), side: 'Rp 6.000.000' },
    { words: say(['冰箱', '里', '的', '饮料'], 'Drinks from the room fridge', 'Minuman dari kulkas kamar'), side: 'Rp 250.000' },
    { words: say(['酒店', '餐厅', '的', '晚饭'], 'Dinner at the hotel restaurant', 'Makan malam di restoran hotel'), side: 'Rp 400.000' },
    { words: say(['一共'], 'Total', 'Total'), side: 'Rp 6.650.000' },
  ],
};

const LATE = say(
  ['都', '十', '一', '点', '了', '，', '房间', '的', '空调', '还是', '坏', '的', '，', '外面', '的', '音乐', '声音', '也', '太', '大', '了', '！'],
  "It's eleven o'clock, the air conditioning in the room is still broken, and the music outside is far too loud!",
  'Sudah jam sebelas, AC di kamar masih rusak, musik di luar juga terlalu keras!',
);
const SORRY = say(
  ['真', '抱歉', '，', '这么', '晚', '还', '让', '您', '下来', '。', '我', '马上', '让', '师傅', '去', '看', '空调', '。'],
  "I'm so sorry you had to come down this late. I'll send a technician to look at the air conditioning right away.",
  'Mohon maaf sekali Bapak harus turun semalam ini. Saya segera minta teknisi memeriksa AC-nya.',
);
const CANT_FIX = say(
  ['师傅', '说', '今天', '晚上', '修', '不', '好', '。', '那', '我们', '怎么', '睡', '？'],
  "The technician says it can't be fixed tonight. So how are we supposed to sleep?",
  'Teknisinya bilang malam ini tidak bisa diperbaiki. Lalu kami tidur bagaimana?',
);
const NEW_ROOM = say(
  ['我', '给', '您', '换', '一', '间', '海景房', '，', '离', '泳池', '远', '，', '很', '安静', '，', '不', '用', '多', '付', '钱', '。'],
  "I'll move you to a sea-view room far from the pool. It's very quiet, and there's nothing extra to pay.",
  'Saya pindahkan Bapak ke kamar pemandangan laut yang jauh dari kolam, sangat tenang, dan tidak perlu bayar tambahan.',
);
const OUR_THINGS = say(
  ['好', '吧', '。', '可是', '我们', '的', '东西', '很', '多', '。'],
  'All right. But we have a lot of things.',
  'Baiklah. Tapi barang kami banyak.',
);
const HELP_MOVE = say(
  ['您', '别', '担心', '，', '我', '马上', '叫', '人', '帮', '您', '搬', '行李', '，', '这', '是', '新', '的', '房卡', '。'],
  "Don't worry, I'll get someone to help you move your luggage right away. Here is the new key card.",
  'Jangan khawatir, saya segera panggil orang untuk membantu memindahkan koper. Ini kartu kamar barunya.',
);
const DRINKS = say(
  ['我们', '没有', '喝', '冰箱', '里', '的', '饮料', '，', '为什么', '要', '付', '钱', '？'],
  "We didn't drink anything from the fridge. Why do we have to pay?",
  'Kami tidak minum apa pun dari kulkas, kenapa harus bayar?',
);
const CHECK = say(
  ['对不起', '，', '我', '马上', '问', '一下', '客房部', '，', '请', '您', '等', '两', '分钟', '。'],
  "I'm sorry. I'll check with housekeeping right away; please give me two minutes.",
  'Maaf, saya segera tanyakan ke bagian tata graha, mohon tunggu dua menit.',
);
const OUR_MISTAKE = say(
  ['是', '我们', '算', '错', '了', '，', '真', '对不起', '。'],
  'We got the bill wrong. I’m really sorry.',
  'Kami salah hitung, mohon maaf sekali.',
);

/**
 * WORK_C_COMPLAINT is the challenge unit of the work line's role pack C. Unlike the phone complaint
 * on floor 3, this one happens face to face: at eleven at night a guest comes down because the air
 * conditioning is broken and the pool music is too loud. Putu apologises without blaming
 * housekeeping, moves the family to a quiet sea-view room, follows up the next morning, and at
 * checkout finds and corrects a wrong charge for fridge drinks.
 * Scene word: 客房部. All text is original.
 */
export const WORK_C_COMPLAINT: Unit = {
  id: 'work-c-complaint',
  level: 4,
  title: { en: 'Challenge: a guest complaint', id: 'Tantangan: keluhan tamu' },
  scene: {
    en: 'Late at night a guest complains about a broken air conditioner and loud music; at checkout his bill is wrong',
    id: 'Larut malam seorang tamu mengeluh soal AC rusak dan musik keras; saat check-out tagihannya salah',
  },
  goal: {
    en: 'I can handle a guest complaint face to face: apologise without blaming others, offer a fix or a new room, follow up, and correct a wrong bill.',
    id: 'Saya bisa menangani keluhan tamu secara langsung: minta maaf tanpa menyalahkan orang lain, menawarkan perbaikan atau kamar baru, menindaklanjuti, dan membetulkan tagihan yang salah.',
  },
  emblem: '歉',
  lessons: [
    {
      id: 'work-c-complaint-l1',
      title: { en: 'Housekeeping and the pack’s words', id: 'Tata graha dan kosakata paket' },
      teaches: ['客房部'],
      exercises: [
        {
          kind: K.NewWord,
          word: '客房部',
          example: say(['房间', '有', '问题', '，', '前', '台', '马上', '告诉', '客房部', '。'], 'When a room has a problem, the front desk tells housekeeping at once.', 'Kalau kamar bermasalah, resepsionis segera memberi tahu bagian tata graha.'),
        },
        { kind: K.ChooseMeaning, word: '客房部', options: ['客房部', '健身房', '海景房'] },
        { kind: K.Listen, word: '客房部', options: ['客房部', '海景房', '房卡'] },
        { kind: K.Match, words: ['客房部', '泳池', '房卡', '纱笼', '蜡染'] },
        {
          kind: K.Build,
          sentence: say(['我', '马上', '问', '一下', '客房部', '。'], "I'll check with housekeeping right away.", 'Saya segera tanyakan ke bagian tata graha.'),
          distractors: ['泳池', '明天'],
        },
      ],
    },
    {
      id: 'work-c-complaint-l2',
      title: { en: 'Check the bill', id: 'Periksa tagihan' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['普图', '，', '我', '是', '客房部', '的', '。', '师傅', '看', '了', '三', '一', '二', '的', '空调', '，', '今天', '晚上', '修', '不', '好', '，', '明天', '上午', '才', '能', '修', '。'],
            "Putu, it's housekeeping. The technician looked at the air conditioning in 312. It can't be fixed tonight; not until tomorrow morning.",
            'Putu, ini bagian tata graha. Teknisi sudah melihat AC kamar 312. Malam ini tidak bisa diperbaiki, baru besok pagi.',
          ),
          question: { en: 'What did housekeeping say about room 312?', id: 'Apa kata bagian tata graha soal kamar 312?' },
          options: [
            { en: "The AC can't be fixed until tomorrow morning", id: 'AC baru bisa diperbaiki besok pagi' },
            { en: 'The AC is fixed now', id: 'AC sudah diperbaiki' },
            { en: 'The guest has to change rooms tomorrow', id: 'Tamu harus pindah kamar besok' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: BILL,
          question: say(['王', '先生', '一共', '要', '付', '多少', '钱', '？'], 'How much does Mr Wang have to pay in total?', 'Berapa total yang harus dibayar Pak Wang?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: BILL,
          question: say(['王', '先生', '说', '他们', '没有', '喝', '饮料', '，', '哪', '一', '行', '可能', '错', '了', '？'], 'Mr Wang says they drank nothing. Which line may be wrong?', 'Pak Wang bilang mereka tidak minum apa-apa. Baris mana yang mungkin salah?'),
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'A complaint at the desk', id: 'Keluhan di meja resepsionis' },
            body: {
              en: 'A guest who complains in front of other guests is losing face as well as sleep: apologise first, then if you can, move the talk to one side. Never pass it on to another department (那是客房部的问题): to the guest, you are the hotel. Offer what you can do now (a new room, someone to carry the bags), with no extra cost. The next morning, ask how they slept. At checkout, if a charge is questioned, check before you argue; Chinese guests often write online reviews, and a quick, honest fix is remembered.',
              id: 'Tamu yang mengeluh di depan tamu lain bukan hanya kurang tidur, tetapi juga kehilangan muka: minta maaf dulu, lalu kalau bisa, ajak bicara di samping. Jangan melempar ke bagian lain (那是客房部的问题): bagi tamu, kamulah hotelnya. Tawarkan apa yang bisa dilakukan sekarang (kamar baru, orang untuk membawa koper) tanpa biaya tambahan. Besok paginya, tanyakan tidurnya bagaimana. Saat check-out, kalau ada tagihan yang dipertanyakan, periksa dulu sebelum membantah; tamu Tionghoa sering menulis ulasan daring, dan perbaikan yang cepat dan jujur akan diingat.',
            },
            example: say(['真', '抱歉', '，', '我', '马上', '给', '您', '解决', '。'], "I'm so sorry. I'll sort it out for you right away.", 'Mohon maaf, segera saya selesaikan.'),
          },
        },
      ],
    },
    {
      id: 'work-c-complaint-l3',
      title: { en: 'Eleven at night', id: 'Jam sebelas malam' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [],
          prompt: LATE,
          options: [
            { reply: SORRY },
            {
              reply: say(['那', '是', '客房部', '的', '问题', '，', '不', '是', '我', '的', '。'], "That's housekeeping's problem, not mine.", 'Itu masalah tata graha, bukan masalah saya.'),
              reaction: say(['我', '不', '管', '是', '哪', '个', '部', '的', '，', '我', '只', '想', '睡觉', '！'], "I don't care which department it is. I just want to sleep!", 'Saya tidak peduli bagian mana, saya cuma mau tidur!'),
            },
            {
              reply: say(['音乐', '十', '二', '点', '就', '停', '了', '，', '您', '再', '等', '一', '个', '小时', '吧', '。'], 'The music stops at twelve. Wait another hour.', 'Musiknya berhenti jam dua belas, tunggu satu jam lagi saja.'),
              reaction: say(['还', '要', '等', '一', '个', '小时', '？', '我', '孩子', '已经', '哭', '了', '。'], 'Wait another hour? My child is already crying.', 'Tunggu satu jam lagi? Anak saya sudah menangis.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [they(LATE), me(SORRY)],
          prompt: CANT_FIX,
          options: [
            { reply: NEW_ROOM },
            {
              reply: say(['您', '开', '窗户', '睡', '吧', '，', '外面', '不', '热', '。'], "Sleep with the window open; it's not hot outside.", 'Tidur dengan jendela terbuka saja, di luar tidak panas.'),
              reaction: say(['开', '窗户', '？', '外面', '的', '音乐', '更', '响', '！'], 'Open the window? The music outside is even louder!', 'Buka jendela? Musik di luar malah lebih keras!'),
            },
            {
              reply: say(['换', '房间', '要', '多', '付', '五', '十', '万', '印尼盾', '。'], 'Changing rooms costs another 500,000 rupiah.', 'Pindah kamar harus bayar tambahan 500.000 rupiah.'),
              reaction: say(['空调', '坏', '了', '是', '你们', '的', '问题', '，', '为什么', '要', '我', '付', '钱', '？'], 'The broken AC is your problem. Why should I pay?', 'AC rusak itu masalah kalian, kenapa saya yang bayar?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [they(CANT_FIX), me(NEW_ROOM)],
          prompt: OUR_THINGS,
          options: [
            { reply: HELP_MOVE },
            {
              reply: say(['那', '您', '自己', '搬', '吧', '。'], 'Then move them yourself.', 'Kalau begitu pindahkan sendiri.'),
              reaction: say(['这么', '晚', '了', '，', '还', '要', '我', '自己', '搬', '？'], 'This late, and I have to move it all myself?', 'Semalam ini saya harus pindahkan sendiri?'),
            },
            {
              reply: say(['那', '就', '明天', '再', '换', '吧', '。'], "Then let's change tomorrow.", 'Kalau begitu besok saja pindahnya.'),
              reaction: say(['明天', '？', '那', '今天', '晚上', '怎么办', '？'], 'Tomorrow? Then what about tonight?', 'Besok? Lalu malam ini bagaimana?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Tourist,
          prompt: say(['早', '！', '新', '房间', '很', '安静', '，', '我们', '睡', '得', '很', '好', '。'], 'Morning! The new room is very quiet; we slept well.', 'Pagi! Kamar barunya sangat tenang, kami tidur nyenyak.'),
          options: [
            say(['太', '好', '了', '！', '昨天', '晚上', '真', '对不起', '，', '有', '问题', '您', '再', '找', '我', '。'], "That's great! I'm really sorry about last night. If anything else comes up, come to me.", 'Syukurlah! Mohon maaf soal semalam. Kalau ada masalah lagi, silakan cari saya.'),
            say(['空调', '是', '客房部', '弄', '坏', '的', '。'], 'Housekeeping broke the air conditioning.', 'Tata graha yang merusak AC-nya.'),
            say(['您', '今天', '要', '离开', '吗', '？'], 'Are you leaving today?', 'Bapak pulang hari ini?'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: SORRY },
      ],
    },
    {
      id: 'work-c-complaint-l4',
      title: { en: 'Challenge: a wrong bill at checkout', id: 'Tantangan: tagihan salah saat check-out' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [],
          prompt: DRINKS,
          options: [
            { reply: CHECK },
            {
              reply: say(['电脑', '上', '写', '了', '，', '一定', '是', '您', '喝', '了', '。'], "It's on the computer, so you must have drunk them.", 'Di komputer tertulis, pasti Bapak yang minum.'),
              reaction: say(['你', '的', '意思', '是', '你', '不', '相信', '我', '？'], "So you're saying you don't believe me?", 'Maksudmu kamu tidak percaya pada saya?'),
            },
            {
              reply: say(['才', '二', '十', '五', '万', '，', '您', '就', '付', '了', '吧', '。'], "It's only 250,000. Just pay it.", 'Cuma 250.000, bayar saja.'),
              reaction: say(['不', '是', '多少', '钱', '的', '问题', '，', '我们', '真', '的', '没有', '喝', '。'], "It's not about the money. We really didn't drink them.", 'Bukan soal uangnya, kami memang tidak minum.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.GroupReply,
          group: GROUP,
          messages: [
            {
              from: Character.Staff,
              sentence: say(['三', '一', '二', '的', '冰箱', '我', '查', '过', '了', '，', '饮料', '都', '在', '。'], "I've checked the fridge in 312. All the drinks are there.", 'Kulkas kamar 312 sudah saya periksa, minumannya masih lengkap.'),
            },
          ],
          reply: say(['好', '，', '我', '马上', '改', '。'], "OK, I'll correct it right away.", 'Baik, segera saya perbaiki.'),
          distractors: ['付', '喝'],
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [they(DRINKS), me(CHECK)],
          prompt: say(['怎么样', '？', '查', '清楚', '了', '吗', '？'], 'Well? Have you checked?', 'Bagaimana? Sudah jelas?'),
          options: [
            { reply: say(['查', '清楚', '了', '，', '是', '我们', '算', '错', '了', '，', '饮料', '的', '钱', '不', '用', '付', '，', '真', '对不起', '。'], "Yes. We made a mistake on the bill; you don't need to pay for the drinks. I'm really sorry.", 'Sudah, kami salah hitung, minumannya tidak perlu dibayar. Mohon maaf sekali.') },
            {
              reply: say(['饮料', '都', '在', '，', '可能', '您', '又', '放', '回去', '了', '。'], 'The drinks are all there. Maybe you put them back.', 'Minumannya lengkap, mungkin Bapak menaruhnya kembali.'),
              reaction: say(['你', '这', '是', '什么', '意思', '？', '我', '要', '找', '你们', '经理', '。'], 'What do you mean by that? I want to speak to your manager.', 'Apa maksudmu? Saya mau bicara dengan manajer kalian.'),
            },
            {
              reply: say(['还', '没有', '，', '您', '明天', '再', '来', '吧', '。'], 'Not yet. Come back tomorrow.', 'Belum, besok datang lagi saja.'),
              reaction: say(['我', '一', '个', '小时', '以后', '就', '要', '去', '机场', '了', '！'], 'I’m leaving for the airport in an hour!', 'Satu jam lagi saya harus ke bandara!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: OUR_MISTAKE,
          distractors: ['客房部', '喝'],
        },
        {
          kind: K.Respond,
          speaker: Character.Tourist,
          prompt: say(['没关系', '，', '谢谢', '你', '昨天', '晚上', '的', '帮助', '。'], "That's all right. Thanks for your help last night.", 'Tidak apa-apa. Terima kasih atas bantuanmu semalam.'),
          options: [
            say(['不客气', '，', '欢迎', '您', '再', '来', '巴厘岛', '！', '路', '上', '小心', '。'], "You're welcome. Do come back to Bali! Safe travels.", 'Sama-sama, silakan datang lagi ke Bali! Hati-hati di jalan.'),
            say(['饮料', '的', '钱', '您', '还是', '付', '了', '吧', '。'], 'Pay for the drinks anyway.', 'Bayar saja minumannya.'),
            say(['我', '昨天', '晚上', '不', '在', '。'], "I wasn't here last night.", 'Saya semalam tidak ada.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: NEW_ROOM },
      ],
    },
  ],
};
