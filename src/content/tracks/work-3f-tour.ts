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

/** ROUTE is the visit plan Dewi prints for Mr Lin's morning at the new factory. */
const ROUTE: Material = {
  kind: MaterialKind.Notice,
  title: say(['林总', '参观', '工厂'], "Mr Lin's factory visit", 'Kunjungan Pak Lin ke pabrik'),
  rows: [
    { words: say(['参观', '新', '工厂'], 'Tour of the new factory', 'Keliling pabrik baru'), side: '10:00' },
    { words: say(['看', '充电桩'], 'See the charging stations', 'Melihat stasiun pengisian'), side: '10:40' },
    { words: say(['试驾', '新', '车'], 'Test-drive the new car', 'Uji kemudi mobil baru'), side: '11:20' },
    { words: say(['一起', '吃', '午饭'], 'Lunch together', 'Makan siang bersama'), side: '12:00' },
  ],
};

const WELCOME_BACK = say(
  ['林总', '，', '欢迎', '您', '又', '来', '雅加达', '！', '今天', '我', '带', '您', '参观', '我们', '的', '新', '工厂', '。'],
  "Mr Lin, welcome back to Jakarta! Today I'll show you round our new factory.",
  'Pak Lin, selamat datang kembali di Jakarta! Hari ini saya antar Bapak berkeliling pabrik baru kami.',
);
const HOW_MANY = say(
  ['这', '个', '工厂', '一', '天', '能', '做', '多少', '辆', '车', '？'],
  'How many cars can this factory make a day?',
  'Pabrik ini sehari bisa membuat berapa mobil?',
);
const TWO_HUNDRED = say(
  ['一', '天', '能', '做', '两', '百', '辆', '，', '明年', '还', '要', '增加', '。'],
  "Two hundred a day, and it will go up next year.",
  'Dua ratus sehari, dan tahun depan akan bertambah.',
);
const RANGE = say(
  ['这', '个', '车', '的', '续航', '怎么样', '？'],
  "What's the range of this car like?",
  'Jarak tempuh mobil ini bagaimana?',
);
const FOUR_HUNDRED = say(
  ['续航', '大约', '四', '百', '公里', '，', '用', '充电桩', '一', '个', '小时', '就', '好', '了', '。'],
  'The range is about 400 km, and on a charging station it takes just an hour.',
  'Jarak tempuhnya sekitar 400 km, dan dengan stasiun pengisian cukup satu jam.',
);
const HOW_MANY_STATIONS = say(
  ['雅加达', '现在', '有', '多少', '个', '充电桩', '？'],
  'How many charging stations are there in Jakarta now?',
  'Sekarang di Jakarta ada berapa stasiun pengisian?',
);
const ILL_ASK = say(
  ['这', '个', '我', '不', '太', '清楚', '，', '我', '马上', '问', '一下', '王工', '，', '再', '告诉', '您', '。'],
  "I'm not quite sure about that. I'll ask Wang Gong right away and let you know.",
  'Soal itu saya kurang tahu. Saya segera tanya Wang Gong, lalu saya kabari Bapak.',
);

/**
 * WORK_3F_TOUR is floor 3, unit 3 of the work line. Mr Lin, the client Dewi looked after on the
 * first floor, comes back, and this time she shows him round the new factory alone: numbers for
 * output and range, an honest "I'll ask" when she does not know, and a test drive.
 * Scene words: 充电桩, 试驾, 续航. All text is original.
 */
export const WORK_3F_TOUR: Unit = {
  id: 'work-3f-tour',
  level: 4,
  title: { en: 'Show a client round', id: 'Mengantar klien berkeliling' },
  scene: {
    en: 'Mr Lin is back: Dewi shows him round the new factory, gives him the numbers and offers a test drive',
    id: 'Pak Lin datang lagi: Dewi mengantarnya keliling pabrik baru, menyebut angka-angkanya dan menawarkan uji kemudi',
  },
  goal: {
    en: "I can show a visitor round, describe a product with numbers, and say \"I'll find out\" politely when I don't know.",
    id: 'Saya bisa mengantar tamu berkeliling, menjelaskan produk dengan angka, dan dengan sopan berkata "saya cari tahu" kalau tidak tahu.',
  },
  emblem: '厂',
  lessons: [
    {
      id: 'work-3f-tour-l1',
      title: { en: 'Electric car words', id: 'Kata-kata mobil listrik' },
      teaches: ['充电桩', '试驾', '续航'],
      exercises: [
        {
          kind: K.NewWord,
          word: '充电桩',
          example: say(['工厂', '门口', '有', '十', '个', '充电桩', '。'], 'There are ten charging stations at the factory gate.', 'Di depan pabrik ada sepuluh stasiun pengisian.'),
        },
        {
          kind: K.NewWord,
          word: '续航',
          example: say(['这', '个', '电动车', '的', '续航', '是', '四', '百', '公里', '。'], 'This electric car has a range of 400 km.', 'Jarak tempuh mobil listrik ini 400 km.'),
        },
        {
          kind: K.NewWord,
          word: '试驾',
          example: say(['您', '想', '试驾', '一下', '吗', '？'], 'Would you like to take it for a test drive?', 'Bapak mau mencoba uji kemudi?'),
        },
        { kind: K.ChooseMeaning, word: '续航', options: ['续航', '速度', '价格'] },
        { kind: K.Listen, word: '试驾', options: ['试驾', '续航', '展厅'] },
        { kind: K.Match, words: ['充电桩', '试驾', '续航', '工厂', '公里'] },
        {
          kind: K.Build,
          sentence: say(['续航', '大约', '四', '百', '公里', '。'], 'The range is about 400 km.', 'Jarak tempuhnya sekitar 400 km.'),
          distractors: ['试驾', '小时'],
        },
      ],
    },
    {
      id: 'work-3f-tour-l2',
      title: { en: 'The visit plan', id: 'Rencana kunjungan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: ROUTE,
          question: say(['林总', '几', '点', '试驾', '？'], 'What time does Mr Lin test-drive?', 'Jam berapa Pak Lin uji kemudi?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: ROUTE,
          question: say(['十', '点', '四', '十', '去', '看', '什么', '？'], 'What do they see at 10:40?', 'Jam 10.40 melihat apa?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Engineer,
          audio: say(
            ['黛薇', '，', '我们', '公司', '在', '雅加达', '有', '八', '十', '个', '充电桩', '，', '工厂', '门口', '有', '十', '个', '。'],
            'Dewi, our company has eighty charging stations in Jakarta, and ten of them are at the factory gate.',
            'Dewi, perusahaan kita punya delapan puluh stasiun pengisian di Jakarta, sepuluh di antaranya di depan pabrik.',
          ),
          question: { en: 'How many charging stations does the company have in Jakarta in all?', id: 'Berapa total stasiun pengisian milik perusahaan di Jakarta?' },
          options: [
            { en: 'Eighty', id: 'Delapan puluh' },
            { en: 'Ten', id: 'Sepuluh' },
            { en: 'Eighteen', id: 'Delapan belas' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: ROUTE,
          question: say(['参观', '以后', '做', '什么', '？'], 'What happens after the visit?', 'Setelah kunjungan, apa acaranya?'),
          answer: 3,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Showing a Chinese client round', id: 'Mengantar klien Tionghoa berkeliling' },
            body: {
              en: 'Learn your numbers before the visit: output, range, price, how many staff. Walk slightly ahead and to the side to lead the way. Do not oversell (全世界最好的 makes a buyer wary). If you do not know, say 我马上问一下 and come back with the answer the same day: Chinese clients respect that far more than a guess. Look after them too: water, shade, a seat.',
              id: 'Hafalkan angka sebelum kunjungan: kapasitas produksi, jarak tempuh, harga, jumlah karyawan. Berjalanlah sedikit di depan samping untuk menunjukkan jalan. Jangan berlebihan (全世界最好的 membuat pembeli curiga). Kalau tidak tahu, katakan 我马上问一下 dan beri jawabannya di hari yang sama: klien Tionghoa jauh lebih menghargai itu daripada tebakan. Perhatikan juga kenyamanan mereka: air minum, tempat teduh, kursi.',
            },
            example: say(['这', '个', '我', '马上', '问', '一下', '，', '再', '告诉', '您', '。'], "Let me check that right away and get back to you.", 'Itu segera saya tanyakan, lalu saya kabari Bapak.'),
          },
        },
      ],
    },
    {
      id: 'work-3f-tour-l3',
      title: { en: 'Numbers, not boasts', id: 'Angka, bukan bualan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [me(WELCOME_BACK)],
          prompt: HOW_MANY,
          options: [
            { reply: TWO_HUNDRED },
            {
              reply: say(['我们', '的', '工厂', '是', '世界', '上', '最', '大', '的', '！'], 'Our factory is the biggest in the world!', 'Pabrik kami yang terbesar di dunia!'),
              reaction: say(['是', '吗', '？', '我', '想', '知道', '的', '是', '数字', '。'], 'Really? What I want is the number.', 'Masa? Yang ingin saya tahu angkanya.'),
            },
            {
              reply: say(['很', '多', '很', '多', '。'], 'Lots and lots.', 'Banyak sekali.'),
              reaction: say(['很', '多', '是', '多少', '？', '一', '百', '？', '一', '千', '？'], 'How many is "lots"? A hundred? A thousand?', '"Banyak" itu berapa? Seratus? Seribu?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [they(HOW_MANY), me(TWO_HUNDRED)],
          prompt: RANGE,
          options: [
            { reply: FOUR_HUNDRED },
            {
              reply: say(['这', '个', '车', '很', '漂亮', '。'], 'This car is very pretty.', 'Mobil ini cantik sekali.'),
              reaction: say(['漂亮', '是', '漂亮', '，', '可是', '能', '开', '多', '远', '？'], 'Pretty, yes, but how far can it go?', 'Cantik sih cantik, tapi bisa jalan sejauh apa?'),
            },
            {
              reply: say(['可以', '一直', '开', '，', '不', '用', '充电桩', '。'], 'You can drive forever, no charging station needed.', 'Bisa jalan terus, tidak perlu stasiun pengisian.'),
              reaction: say(['这', '不', '可能', '吧', '？', '你', '说', '真', '的', '吧', '。'], "That can't be right. Tell me the truth.", 'Itu tidak mungkin, kan? Bilang yang sebenarnya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [they(RANGE), me(FOUR_HUNDRED)],
          prompt: HOW_MANY_STATIONS,
          options: [
            { reply: ILL_ASK },
            {
              reply: say(['大概', '一', '百', '万', '个', '吧', '。'], 'About a million, I guess.', 'Kira-kira sejuta, mungkin.'),
              reaction: say(['一', '百', '万', '？', '你', '是', '不', '是', '在', '猜', '？'], 'A million? Are you guessing?', 'Sejuta? Kamu menebak, ya?'),
            },
            {
              reply: say(['这', '不', '是', '我', '的', '工作', '。'], "That's not my job.", 'Itu bukan pekerjaan saya.'),
              reaction: say(['你', '是', '带', '我', '参观', '的', '人', '啊', '。'], "But you're the one showing me round.", 'Tapi kamu yang mengantar saya berkeliling.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Client,
          prompt: say(['今天', '天气', '真', '热', '啊', '！'], "It's really hot today!", 'Hari ini panas sekali!'),
          options: [
            say(['是', '啊', '，', '我们', '先', '去', '里面', '休息', '一下', '，', '喝', '一点儿', '水', '吧', '。'], "It is. Let's go inside for a rest and some water first.", 'Iya, kita istirahat dulu di dalam, minum air.'),
            say(['雅加达', '一直', '这么', '热', '，', '您', '习惯', '一下', '。'], "Jakarta's always this hot, get used to it.", 'Jakarta memang selalu panas, Bapak biasakan saja.'),
            say(['续航', '四', '百', '公里', '。'], 'The range is 400 km.', 'Jarak tempuhnya 400 km.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: ILL_ASK },
      ],
    },
    {
      id: 'work-3f-tour-l4',
      title: { en: 'Challenge: the test drive', id: 'Tantangan: uji kemudi' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [],
          prompt: say(['工厂', '看', '完', '了', '，', '下面', '做', '什么', '？'], "We've seen the factory. What's next?", 'Pabriknya sudah dilihat. Selanjutnya apa?'),
          options: [
            { reply: say(['下面', '请', '您', '试驾', '我们', '的', '新', '车', '。', '请', '这边', '走', '。'], "Next, please test-drive our new car. This way, please.", 'Selanjutnya silakan Bapak uji kemudi mobil baru kami. Silakan lewat sini.') },
            {
              reply: say(['下面', '我们', '回', '家', '吧', '。'], "Next we'll go home.", 'Selanjutnya kita pulang saja.'),
              reaction: say(['日程', '上', '不', '是', '还', '有', '试驾', '吗', '？'], "Isn't there a test drive on the schedule?", 'Bukankah di jadwal masih ada uji kemudi?'),
            },
            {
              reply: say(['我', '不', '知道', '，', '您', '想', '做', '什么', '？'], "I don't know. What would you like to do?", 'Saya tidak tahu, Bapak mau apa?'),
              reaction: say(['你', '准备', '的', '日程', '呢', '？'], "What about the schedule you prepared?", 'Jadwal yang kamu siapkan mana?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [],
          prompt: say(['这', '个', '车', '开', '得', '很', '舒服', '。', '价格', '怎么样', '？'], 'This car drives very comfortably. What about the price?', 'Mobil ini nyaman sekali dikendarai. Harganya bagaimana?'),
          options: [
            { reply: say(['价格', '的', '事', '，', '下午', '开会', '的', '时候', '张经理', '会', '给', '您', '详细', '介绍', '。'], "Manager Zhang will go through the price in detail at this afternoon's meeting.", 'Soal harga, Manajer Zhang akan menjelaskannya dengan rinci di rapat sore nanti.') },
            {
              reply: say(['很', '便宜', '，', '您', '买', '一', '百', '辆', '吧', '！'], "It's cheap. Buy a hundred!", 'Murah kok, beli seratus saja!'),
              reaction: say(['你', '还', '没有', '说', '价格', '呢', '。'], "You haven't told me the price yet.", 'Kamu belum menyebut harganya.'),
            },
            {
              reply: say(['很', '贵', '，', '我', '也', '买', '不', '起', '。'], "It's expensive. I can't afford one either.", 'Mahal, saya juga tidak mampu beli.'),
              reaction: say(['那', '我', '还', '要', '买', '吗', '？'], 'So should I still buy it?', 'Jadi saya masih perlu beli?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Client,
          prompt: say(['黛薇', '，', '你', '今天', '介绍', '得', '很', '清楚', '。'], 'Dewi, you explained everything very clearly today.', 'Dewi, hari ini penjelasanmu jelas sekali.'),
          options: [
            say(['谢谢', '林总', '！', '王工', '的', '回答', '我', '下午', '发', '给', '您', '。'], "Thank you, Mr Lin! I'll send you Wang Gong's answer this afternoon.", 'Terima kasih, Pak Lin! Jawaban Wang Gong saya kirim sore ini.'),
            say(['是', '的', '，', '我', '介绍', '得', '最', '好', '。'], 'Yes, I explain things best.', 'Ya, penjelasan saya yang terbaik.'),
            say(['充电桩', '在', '门口', '。'], 'The charging stations are by the gate.', 'Stasiun pengisian ada di depan.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['用', '充电桩', '一', '个', '小时', '就', '好', '了', '。'], 'On a charging station it takes just an hour.', 'Dengan stasiun pengisian cukup satu jam.'),
          distractors: ['续航', '公里'],
        },
        { kind: K.Speak, sentence: FOUR_HUNDRED },
      ],
    },
  ],
};
