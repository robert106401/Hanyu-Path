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

/** CARD is the room card Putu hands every guest at check-in: breakfast, wifi, the money paid up front, leaving time. */
const CARD: Material = {
  kind: MaterialKind.Notice,
  title: say(['房间', '说明'], 'Your room at a glance', 'Info kamar'),
  rows: [
    { words: say(['早餐', '在', '一', '楼', '餐厅'], 'Breakfast in the ground-floor restaurant', 'Sarapan di restoran lantai satu'), side: '6:30–10:30' },
    { words: say(['上网', '的', '密码'], 'Wifi password', 'Kata sandi wifi'), side: 'bali2026' },
    { words: say(['入住', '的', '时候', '先', '交', '的', '钱'], 'Money paid on check-in (returned when you leave)', 'Uang yang dibayar saat check-in (dikembalikan saat pulang)'), side: 'Rp 1.000.000' },
    { words: say(['十', '二', '点', '以前', '离开', '房间'], 'Leave the room by twelve', 'Tinggalkan kamar sebelum jam dua belas'), side: '12:00' },
  ],
};

const BOOKED = say(
  ['你好', '，', '我', '在', '网上', '订', '了', '一', '个', '房间', '。'],
  'Hello, I booked a room online.',
  'Halo, saya sudah pesan kamar lewat internet.',
);
const WHOSE_NAME = say(
  ['您', '好', '，', '欢迎', '！', '请问', '是', '用', '谁', '的', '名字', '订', '的', '？'],
  'Hello and welcome! May I ask whose name the booking is under?',
  'Halo, selamat datang! Boleh tahu pesanannya atas nama siapa?',
);
const MY_NAME = say(
  ['用', '我', '的', '名字', '，', '我', '姓', '王', '。'],
  'Under my name. My surname is Wang.',
  'Atas nama saya. Marga saya Wang.',
);
const FOUND = say(
  ['找', '到', '了', '，', '王', '先生', '，', '一', '间', '海景房', '，', '住', '三', '个', '晚上', '。', '请', '给', '我', '看', '一下', '您', '的', '护照', '。'],
  'Found it, Mr Wang: one sea-view room for three nights. May I see your passport, please?',
  'Sudah ketemu, Pak Wang: satu kamar pemandangan laut, tiga malam. Boleh saya lihat paspor Bapak?',
);
const BREAKFAST_Q = say(
  ['早餐', '几', '点', '？', '在', '哪儿', '吃', '？'],
  'What time is breakfast? Where do we eat?',
  'Sarapan jam berapa? Makannya di mana?',
);
const BREAKFAST_A = say(
  ['早上', '六', '点', '半', '到', '十', '点', '半', '，', '在', '一', '楼', '的', '餐厅', '。'],
  'From six thirty to ten thirty in the morning, in the ground-floor restaurant.',
  'Dari jam setengah tujuh sampai setengah sebelas pagi, di restoran lantai satu.',
);
const PAY_AGAIN = say(
  ['还', '要', '交', '钱', '吗', '？', '我', '在', '网上', '已经', '付', '了', '。'],
  'I have to pay more? I already paid online.',
  'Masih harus bayar? Saya sudah bayar lewat internet.',
);
const GIVE_BACK = say(
  ['房间', '的', '钱', '您', '已经', '付', '了', '。', '这', '一', '百', '万', '印尼盾', '是', '先', '交', '的', '，', '您', '离开', '的', '时候', '我们', '还_huan', '给', '您', '。'],
  "You've already paid for the room. This one million rupiah is paid up front, and we give it back when you leave.",
  'Kamarnya sudah Bapak bayar. Satu juta rupiah ini dibayar di depan, dan kami kembalikan saat Bapak pulang.',
);
const PASSPORT = say(
  ['请', '给', '我', '看', '一下', '您', '的', '护照', '。'],
  'May I see your passport, please?',
  'Boleh saya lihat paspor Anda?',
);

/**
 * WORK_C_CHECKIN is the first unit of the work line's role pack C. Putu, a Balinese front-desk
 * worker at a seaside hotel full of Chinese visitors, checks in a family from China: finds the
 * booking by name, checks the passport, explains breakfast, the money paid up front and the wifi,
 * and hands over the key card, then deals with a guest locked out of his room.
 * Scene word: 海景房; names: 普图, 巴厘岛. All text is original.
 */
export const WORK_C_CHECKIN: Unit = {
  id: 'work-c-checkin',
  level: 4,
  title: { en: 'Check in Chinese guests', id: 'Check-in tamu Tiongkok' },
  scene: {
    en: 'Putu works the front desk of a seaside hotel in Bali and checks in a family from China',
    id: 'Putu bertugas di resepsionis hotel tepi pantai di Bali dan melayani check-in keluarga dari Tiongkok',
  },
  goal: {
    en: 'I can check in Chinese guests: find the booking by name, check the passport, explain breakfast, payment and wifi, and hand over the key card.',
    id: 'Saya bisa melayani check-in tamu Tiongkok: mencari pesanan dengan nama, memeriksa paspor, menjelaskan sarapan, pembayaran dan wifi, lalu menyerahkan kartu kamar.',
  },
  emblem: '住',
  lessons: [
    {
      id: 'work-c-checkin-l1',
      title: { en: 'At the Bali front desk', id: 'Di resepsionis Bali' },
      teaches: ['普图', '巴厘岛', '海景房'],
      exercises: [
        {
          kind: K.NewWord,
          word: '普图',
          example: say(['我', '叫', '普图', '，', '在', '一', '家', '酒店', '工作', '。'], 'My name is Putu. I work at a hotel.', 'Nama saya Putu, saya bekerja di sebuah hotel.'),
        },
        {
          kind: K.NewWord,
          word: '巴厘岛',
          example: say(['每', '年', '有', '很', '多', '中国', '游客', '来', '巴厘岛', '旅游', '。'], 'Every year lots of Chinese tourists come to Bali.', 'Setiap tahun banyak turis Tiongkok berlibur ke Bali.'),
        },
        {
          kind: K.NewWord,
          word: '海景房',
          example: say(['海景房', '的', '窗户', '外面', '就是', '海', '。'], 'Right outside the window of a sea-view room is the sea.', 'Di luar jendela kamar pemandangan laut langsung terlihat laut.'),
        },
        { kind: K.ChooseMeaning, word: '海景房', options: ['海景房', '房间', '酒店'] },
        { kind: K.Listen, word: '巴厘岛', options: ['巴厘岛', '海景房', '普图'] },
        { kind: K.Match, words: ['普图', '巴厘岛', '海景房', '护照', '房卡'] },
        {
          kind: K.Build,
          sentence: say(['您', '的', '房间', '是', '一', '间', '海景房', '。'], 'Your room is a sea-view room.', 'Kamar Anda kamar pemandangan laut.'),
          distractors: ['护照', '早餐'],
        },
      ],
    },
    {
      id: 'work-c-checkin-l2',
      title: { en: 'The check-in info card', id: 'Kartu info check-in' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: CARD,
          question: say(['客人', '问', '早餐', '在', '哪儿', '，', '看', '哪', '一', '行', '？'], 'A guest asks where breakfast is. Which line tells you?', 'Tamu bertanya sarapan di mana. Lihat baris mana?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: CARD,
          question: say(['客人', '的', '手机', '不', '能', '上网', '，', '他', '要', '什么', '？'], "A guest's phone can't get online. What does he need?", 'Ponsel tamu tidak bisa online. Apa yang dia perlukan?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['普图', '，', '三', '一', '二', '的', '客人', '明天', '早上', '五', '点', '去', '机场', '，', '来不及', '吃', '早餐', '，', '请', '帮', '他', '准备', '一', '个', '早餐', '盒', '。'],
            'Putu, the guest in 312 leaves for the airport at five tomorrow morning and won’t have time for breakfast. Please get a breakfast box ready for him.',
            'Putu, tamu kamar 312 berangkat ke bandara jam lima besok pagi, tidak sempat sarapan. Tolong siapkan kotak sarapan untuknya.',
          ),
          question: { en: 'What does the guest in 312 need?', id: 'Apa yang dibutuhkan tamu kamar 312?' },
          options: [
            { en: 'A breakfast box to take away', id: 'Kotak sarapan untuk dibawa' },
            { en: 'A car to the airport at five', id: 'Mobil ke bandara jam lima' },
            { en: 'A wake-up call at five', id: 'Telepon bangun jam lima' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: CARD,
          question: say(['客人', '最', '晚', '几', '点', '要', '离开', '房间', '？'], 'By what time must guests leave the room?', 'Paling lambat jam berapa tamu harus meninggalkan kamar?'),
          answer: 3,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Surname first, and hot water', id: 'Marga di depan, dan air panas' },
            body: {
              en: 'Chinese names put the surname first, and the passport does too: WANG HAI is Mr Wang (王先生), not Mr Hai. Many guests book through Chinese travel sites, so search by the surname in pinyin. Most Chinese guests drink hot water, even in Bali: check there is a working kettle in the room, and say where to find it. A guest who asks about payment twice is usually worried about being charged twice; explain calmly what the money is for.',
              id: 'Nama Tionghoa menaruh marga di depan, begitu juga di paspor: WANG HAI adalah Pak Wang (王先生), bukan Pak Hai. Banyak tamu memesan lewat situs perjalanan Tiongkok, jadi carilah dengan marga dalam pinyin. Kebanyakan tamu Tionghoa minum air panas, bahkan di Bali: pastikan ada ketel yang berfungsi di kamar, dan beri tahu letaknya. Tamu yang bertanya soal pembayaran dua kali biasanya khawatir ditagih dua kali; jelaskan dengan tenang uang itu untuk apa.',
            },
            example: say(['房间', '里', '有', '热', '水', '，', '您', '放心', '。'], "There's hot water in the room, don't worry.", 'Di kamar ada air panas, jangan khawatir.'),
          },
        },
      ],
    },
    {
      id: 'work-c-checkin-l3',
      title: { en: 'Find the booking', id: 'Mencari pesanan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [],
          prompt: BOOKED,
          options: [
            { reply: WHOSE_NAME },
            {
              reply: say(['今天', '没有', '房间', '了', '。'], 'There are no rooms left today.', 'Hari ini sudah tidak ada kamar.'),
              reaction: say(['可是', '我', '已经', '订', '好', '了', '啊', '！'], 'But I already booked!', 'Tapi saya sudah pesan!'),
            },
            {
              reply: say(['我们', '不', '在', '网上', '卖', '房间', '。'], "We don't sell rooms online.", 'Kami tidak menjual kamar lewat internet.'),
              reaction: say(['不', '可能', '，', '我', '手机', '里', '有', '酒店', '的', '邮件', '。'], "That's impossible. I have the hotel's email on my phone.", 'Tidak mungkin, di ponsel saya ada email dari hotel.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [they(BOOKED), me(WHOSE_NAME)],
          prompt: MY_NAME,
          options: [
            { reply: FOUND },
            {
              reply: say(['王', '什么', '？', '我', '找', '不', '到', '。'], "Wang what? I can't find it.", 'Wang siapa? Saya tidak ketemu.'),
              reaction: say(['你', '再', '找', '一下', '，', '是', '三', '个', '晚上', '的', '海景房', '。'], 'Have another look. It’s a sea-view room for three nights.', 'Coba cari lagi, kamar pemandangan laut untuk tiga malam.'),
            },
            {
              reply: say(['好', '，', '这', '是', '您', '的', '房卡', '。'], 'OK, here is your key card.', 'Baik, ini kartu kamar Bapak.'),
              reaction: say(['你', '不', '看', '我', '的', '护照', '吗', '？', '这样', '安全', '吗', '？'], "You won't check my passport? Is that safe?", 'Kamu tidak periksa paspor saya? Apa itu aman?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [they(MY_NAME), me(FOUND)],
          prompt: BREAKFAST_Q,
          options: [
            { reply: BREAKFAST_A },
            {
              reply: say(['您', '自己', '去', '外面', '吃', '吧', '。'], 'Go and eat outside yourselves.', 'Silakan makan di luar sendiri.'),
              reaction: say(['我', '订', '的', '房间', '有', '早餐', '啊', '！'], 'The room I booked includes breakfast!', 'Kamar yang saya pesan termasuk sarapan!'),
            },
            {
              reply: say(['早餐', '很', '贵', '。'], 'Breakfast is expensive.', 'Sarapannya mahal.'),
              reaction: say(['我', '是', '问', '几', '点', '，', '不', '是', '问', '多少', '钱', '。'], "I asked what time, not how much.", 'Saya tanya jam berapa, bukan berapa harganya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [they(BREAKFAST_Q), me(BREAKFAST_A)],
          prompt: PAY_AGAIN,
          options: [
            { reply: GIVE_BACK },
            {
              reply: say(['对', '，', '我们', '的', '酒店', '要', '付', '两', '次', '。'], 'Yes, at our hotel you pay twice.', 'Ya, di hotel kami bayarnya dua kali.'),
              reaction: say(['付', '两', '次', '？', '我', '要', '找', '你们', '经理', '。'], 'Pay twice? I want to speak to your manager.', 'Bayar dua kali? Saya mau bicara dengan manajer kalian.'),
            },
            {
              reply: say(['不', '交', '就', '不', '能', '住', '。'], 'No payment, no room.', 'Kalau tidak bayar, tidak bisa menginap.'),
              reaction: say(['你', '先', '说', '清楚', '，', '这', '是', '什么', '钱', '？'], 'First explain properly: what is this money for?', 'Jelaskan dulu, ini uang untuk apa?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Tourist,
          prompt: say(['明白', '了', '。', '上网', '的', '密码', '是', '多少', '？'], 'I see. What is the wifi password?', 'Mengerti. Kata sandi wifi-nya apa?'),
          options: [
            say(['密码', '写', '在', '这', '张', '卡', '上', '，', '有', '问题', '请', '给', '前', '台', '打', '电话', '。'], "The password is on this card. If anything comes up, please call the front desk.", 'Kata sandinya tertulis di kartu ini. Kalau ada masalah, silakan telepon resepsionis.'),
            say(['我们', '酒店', '不', '能', '上网', '。'], "You can't get online at our hotel.", 'Di hotel kami tidak bisa online.'),
            say(['早餐', '在', '一', '楼', '。'], 'Breakfast is on the ground floor.', 'Sarapan di lantai satu.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: WHOSE_NAME },
      ],
    },
    {
      id: 'work-c-checkin-l4',
      title: { en: 'Challenge: a busy evening shift', id: 'Tantangan: sif malam yang sibuk' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: GROUP,
          messages: [
            {
              from: Character.Staff,
              sentence: say(['普图', '，', '三', '一', '二', '的', '客人', '说', '不', '能', '上网', '。'], "Putu, the guest in 312 says he can't get online.", 'Putu, tamu kamar 312 bilang tidak bisa online.'),
            },
          ],
          reply: say(['收到', '，', '我', '马上', '去', '。'], "Got it, I'm on my way.", 'Siap, saya segera ke sana.'),
          distractors: ['明天', '早餐'],
        },
        {
          kind: K.Chat,
          speaker: Character.Tourist,
          history: [],
          prompt: say(['我', '把', '房卡', '忘', '在', '房间', '里', '了', '，', '进', '不', '去', '了', '。'], "I've left my key card in the room and can't get in.", 'Kartu kamar saya tertinggal di dalam, saya tidak bisa masuk.'),
          options: [
            { reply: say(['您', '别', '着急', '，', '请', '给', '我', '看', '一下', '护照', '，', '我', '给', '您', '一', '张', '新', '的', '。'], "Don't worry. May I see your passport? I'll give you a new one.", 'Jangan khawatir, boleh saya lihat paspor Bapak? Saya buatkan kartu baru.') },
            {
              reply: say(['那', '您', '从', '窗户', '进', '去', '吧', '。'], 'Then go in through the window.', 'Kalau begitu masuk lewat jendela saja.'),
              reaction: say(['你', '开玩笑', '吗', '？', '我', '住', '在', '五', '楼', '！'], "Are you joking? I'm on the fifth floor!", 'Kamu bercanda? Saya di lantai lima!'),
            },
            {
              reply: say(['房卡', '丢', '了', '要', '付', '钱', '。'], 'A lost key card costs money.', 'Kartu kamar hilang harus bayar.'),
              reaction: say(['不', '是', '丢', '了', '，', '是', '在', '房间', '里', '！'], "It's not lost, it's inside the room!", 'Bukan hilang, ada di dalam kamar!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: CARD,
          question: say(['入住', '的', '时候', '先', '交', '多少', '钱', '？', '看', '哪', '一', '行', '？'], 'How much is paid up front at check-in? Which line tells you?', 'Berapa uang yang dibayar di depan saat check-in? Lihat baris mana?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: PASSPORT,
          distractors: ['房卡', '早餐'],
        },
        { kind: K.Speak, sentence: GIVE_BACK },
      ],
    },
  ],
};
