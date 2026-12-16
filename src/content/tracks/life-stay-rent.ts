import { Character, ExerciseKind as K, MaterialKind, OverhearSetting, type ChatLine, type Material, type Sentence, type Token, type Unit } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({
  tokens,
  gloss: { en, id },
});
const they = (sentence: Sentence): ChatLine => ({ mine: false, sentence });
const me = (sentence: Sentence): ChatLine => ({ mine: true, sentence });

/** FLAT_AD is the made-up rental listing the learner finds on a housing app. */
const FLAT_AD: Material = {
  kind: MaterialKind.Screen,
  title: say(['出租', '，', '地铁', '站', '附近', '，', '新', '家具'], 'For rent: near the metro, new furniture', 'Disewakan: dekat stasiun MRT, perabot baru'),
  rows: [
    {
      words: say(['一', '个', '房间', '，', '有', '客厅', '和', '厨房'], 'One bedroom, with a living room and kitchen', 'Satu kamar, ada ruang tamu dan dapur'),
      side: '45m²',
    },
    {
      words: say(['房租', '每', '个', '月', '三', '千', '块'], 'Rent: 3,000 yuan a month', 'Sewa: 3.000 yuan per bulan'),
      side: '¥3000',
    },
    {
      words: say(['押一付三'], "One month's deposit, three months' rent up front", 'Jaminan satu bulan, sewa tiga bulan di muka'),
      side: '¥12000',
    },
    {
      words: say(['离', '地铁', '站', '走路', '五', '分钟'], 'Five minutes on foot to the metro', 'Lima menit jalan kaki ke stasiun MRT'),
      side: '5 min',
    },
    {
      words: say(['有', '空调', '、', '洗衣机', '和', '冰箱'], 'Air conditioning, washing machine and fridge', 'Ada AC, mesin cuci, dan kulkas'),
      side: '✓',
    },
  ],
};

// The viewing in lesson 3, line by line, so later turns can show what was said before.
const STILL = say(['你好', '，', '我', '在', '网上', '看', '到', '你', '的', '房子', '，', '现在', '还', '出租', '吗', '？'], 'Hello, I saw your flat online. Is it still for rent?', 'Halo, saya lihat rumah Anda di internet. Masih disewakan?');
const YES_WHEN = say(['还', '在', '。', '你', '什么', '时候', '想', '来', '看房', '？'], 'Yes, it is. When would you like to come and see it?', 'Masih. Kapan mau datang lihat rumahnya?');
const SATURDAY = say(['这个', '星期', '六', '上午', '可以', '吗', '？'], 'Would this Saturday morning work?', 'Sabtu pagi ini bisa?');
const ROOM = say(
  ['可以', '。', '你', '看', '，', '这', '是', '客厅', '，', '那边', '是', '厨房', '和', '卫生间', '。'],
  'Sure. Look, this is the living room; over there are the kitchen and bathroom.',
  'Bisa. Lihat, ini ruang tamu, di sana dapur dan kamar mandi.',
);
const BILLS = say(['房租', '里', '有', '电', '费', '和', '水', '费', '吗', '？'], 'Does the rent include electricity and water?', 'Apakah sewanya sudah termasuk listrik dan air?');
const OWN = say(
  ['没有', '，', '电', '费', '和', '水', '费', '你', '自己', '交', '，', '每', '个', '月', '一', '百', '多', '块', '。'],
  'No, you pay those yourself, about a hundred-odd yuan a month.',
  'Tidak, listrik dan air bayar sendiri, sekitar seratus lebih yuan per bulan.',
);

/**
 * LIFE_STAY_RENT is the life line's renting scene: reading a rental listing, booking a viewing
 * with the landlord, asking about bills and furniture, and agreeing the rent and deposit. HSK 4
 * because its core words are HSK 4 (房租, 房东, 租, 厨房, 家具, 交, 费); 押金 comes from the hotel
 * scene, and two scene words are new: 看房 and 押一付三. 合同 and 签 are HSK 5, so the
 * deal is closed by paying and getting the keys.
 */
export const LIFE_STAY_RENT: Unit = {
  id: 'life-stay-rent',
  level: 4,
  title: { en: 'Rent a flat', id: 'Menyewa apartemen' },
  scene: {
    en: 'Read a rental listing, view the flat with the landlord, ask about bills and agree the rent',
    id: 'Membaca iklan sewa, melihat apartemen bersama pemilik, bertanya soal tagihan, dan menyepakati harga sewa',
  },
  goal: {
    en: 'I can read a rental listing, book a viewing, ask what the rent includes and agree a price.',
    id: 'Saya bisa membaca iklan sewa, membuat janji melihat rumah, menanyakan apa saja yang termasuk sewa, dan menyepakati harga.',
  },
  emblem: '租',
  lessons: [
    {
      id: 'life-stay-rent-l1',
      title: { en: 'Renting words', id: 'Kata-kata sewa rumah' },
      teaches: ['看房', '押一付三'],
      exercises: [
        {
          kind: K.NewWord,
          word: '房租',
          example: say(['房租', '每', '个', '月', '三', '千', '块', '。'], 'The rent is 3,000 yuan a month.', 'Sewanya 3.000 yuan per bulan.'),
        },
        {
          kind: K.NewWord,
          word: '看房',
          example: say(['我', '想', '星期', '六', '去', '看房', '。'], "I'd like to view the flat on Saturday.", 'Saya mau lihat rumahnya hari Sabtu.'),
        },
        {
          kind: K.NewWord,
          word: '家具',
          example: say(['家具', '都', '是', '新', '的', '。'], 'All the furniture is new.', 'Perabotnya baru semua.'),
        },
        {
          kind: K.ChooseMeaning,
          word: '看房',
          options: ['看房', '房租', '家具'],
        },
        {
          kind: K.NewWord,
          word: '押一付三',
          example: say(['押一付三', '，', '第', '一', '次', '要', '交', '四', '个', '月', '的', '钱', '。'], "One plus three: the first time you pay four months' money.", 'Jaminan satu, bayar tiga: pertama kali bayar empat bulan.'),
        },
        { kind: K.Listen, word: '看房', options: ['看房', '房租', '押一付三'] },
        { kind: K.Match, words: ['看房', '押一付三', '房租', '房东', '家具'] },
        {
          kind: K.ChooseHanzi,
          word: '押一付三',
          options: ['押一付三', '看房', '押金'],
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Renting in China', id: 'Menyewa rumah di Tiongkok' },
            body: {
              en: "Listings show the size in square metres and the payment terms. 押一付三 is the most common: one month's rent as a deposit (押金) plus three months up front, so the first payment is four months' rent. Water, electricity and gas are usually paid by the tenant. Keep the receipts and photos of the flat on the day you move in. After moving in, foreigners must register their address at the local police station within 24 hours; the landlord should give you a copy of their ID and the property papers for this.",
              id: 'Iklan sewa mencantumkan luas dalam meter persegi dan cara bayar. 押一付三 paling umum: sewa satu bulan sebagai jaminan (押金) ditambah tiga bulan di muka, jadi pembayaran pertama empat bulan sewa. Air, listrik, dan gas biasanya dibayar penyewa. Simpan bukti bayar dan foto kondisi rumah pada hari pindah. Setelah pindah, orang asing wajib mendaftarkan alamat di kantor polisi setempat dalam 24 jam; pemilik rumah sebaiknya memberi salinan KTP dan surat kepemilikan untuk keperluan ini.',
            },
            example: say(['押一付三', '，', '押金', '是', '一', '个', '月', '的', '房租', '。'], "One plus three: the deposit is one month's rent.", 'Jaminan satu, bayar tiga: jaminannya sewa satu bulan.'),
          },
        },
      ],
    },
    {
      id: 'life-stay-rent-l2',
      title: { en: 'Read the listing', id: 'Membaca iklan sewa' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: FLAT_AD,
          question: say(['每', '个', '月', '的', '房租', '是', '多少', '？'], 'How much is the monthly rent?', 'Berapa sewa per bulannya?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: FLAT_AD,
          question: say(['房子', '有', '几', '个', '房间', '？'], 'How many bedrooms does the flat have?', 'Rumahnya punya berapa kamar?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: FLAT_AD,
          question: say(['第', '一', '次', '要', '交', '多少', '钱', '？'], 'How much do you pay the first time?', 'Pertama kali harus bayar berapa?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['房子', '离', '地铁', '站', '走路', '五', '分钟', '。'], 'The flat is a five-minute walk from the metro.', 'Rumahnya lima menit jalan kaki dari stasiun MRT.'),
          distractors: ['家具', '房租'],
        },
        {
          kind: K.Spot,
          material: FLAT_AD,
          question: say(['我', '没有', '车', '，', '这个', '房子', '方便', '吗', '？'], "I don't have a car. Is this flat convenient?", 'Saya tidak punya mobil. Rumah ini praktis?'),
          answer: 3,
        },
        {
          kind: K.Respond,
          speaker: Character.Landlord,
          prompt: say(['你', '想', '租', '多', '长', '时间', '？'], 'How long do you want to rent for?', 'Mau sewa berapa lama?'),
          options: [
            say(['我', '想', '租', '一', '年', '。'], "I'd like to rent for a year.", 'Saya mau sewa setahun.'),
            say(['一', '个', '房间', '。'], 'One bedroom.', 'Satu kamar.'),
            say(['走路', '五', '分钟', '。'], 'Five minutes on foot.', 'Lima menit jalan kaki.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-stay-rent-l3',
      title: { en: 'View the flat', id: 'Melihat rumah' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Landlord,
          history: [me(STILL)],
          prompt: YES_WHEN,
          options: [
            {
              reply: say(['我', '想', '租', '一', '年', '。'], "I'd like to rent for a year.", 'Saya mau sewa setahun.'),
              reaction: say(['好', '，', '那', '你', '先', '来', '看', '看', '房子', '吧', '。', '什么', '时候', '方便', '？'], 'Fine, but come and see it first. When suits you?', 'Baik, tapi lihat dulu rumahnya. Kapan bisa?'),
            },
            { reply: SATURDAY },
            {
              reply: say(['房租', '太', '贵', '了', '。'], 'The rent is too expensive.', 'Sewanya terlalu mahal.'),
              reaction: say(['你', '先', '来', '看', '看', '，', '房子', '很', '新', '的', '。'], "Come and see it first; it's very new.", 'Lihat dulu saja, rumahnya masih baru.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Landlord,
          history: [they(YES_WHEN), me(SATURDAY)],
          prompt: ROOM,
          options: [
            {
              reply: say(['厨房', '在', '哪儿', '？'], "Where's the kitchen?", 'Dapurnya di mana?'),
              reaction: say(['就', '在', '那边', '，', '你', '过来', '看', '看', '。'], 'Right over there; come and have a look.', 'Di sebelah sana, mari lihat.'),
            },
            {
              reply: say(['我', '没有', '钥匙', '。'], "I don't have a key.", 'Saya tidak punya kunci.'),
              reaction: say(['没关系', '，', '现在', '不用', '钥匙', '，', '我们', '先', '看', '房子', '。'], "That's fine, you don't need one now; let's look at the flat.", 'Tidak apa-apa, sekarang belum perlu kunci, kita lihat rumahnya dulu.'),
            },
            {
              reply: say(['很', '干净', '！', '家具', '都', '是', '新', '的', '吗', '？'], 'Very clean! Is all the furniture new?', 'Bersih sekali! Perabotnya baru semua?'),
            },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Landlord,
          history: [me(say(['很', '干净', '！', '家具', '都', '是', '新', '的', '吗', '？'], 'Very clean! Is all the furniture new?', 'Bersih sekali! Perabotnya baru semua?'))],
          prompt: say(['都', '是', '今年', '买', '的', '。', '你', '还', '有', '什么', '问题', '吗', '？'], 'All bought this year. Any other questions?', 'Semua dibeli tahun ini. Ada pertanyaan lain?'),
          options: [
            {
              reply: say(['没有', '，', '再见', '。'], 'No, goodbye.', 'Tidak, sampai jumpa.'),
              reaction: say(['电', '费', '和', '水', '费', '的', '事', '你', '也', '问', '问', '吧', '。'], 'You might want to ask about the bills too.', 'Tanyakan juga soal tagihan listrik dan air.'),
            },
            { reply: BILLS },
            {
              reply: say(['我', '想', '做饭', '。'], 'I want to cook.', 'Saya mau masak.'),
              reaction: say(['可以', '，', '厨房', '很', '大', '。', '还', '有', '别的', '问题', '吗', '？'], 'Sure, the kitchen is big. Anything else?', 'Boleh, dapurnya besar. Ada lagi?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Landlord,
          history: [me(BILLS)],
          prompt: OWN,
          options: [
            {
              reply: say(['好', '，', '我', '知道', '了', '。', '押金', '什么', '时候', '还_huan', '给', '我', '？'], 'OK, got it. When do I get the deposit back?', 'Baik, saya mengerti. Kapan uang jaminan dikembalikan?'),
            },
            {
              reply: say(['一', '百', '多', '块', '一', '年', '吗', '？'], 'A hundred-odd a year?', 'Seratus lebih per tahun?'),
              reaction: say(['不', '是', '一', '年', '，', '是', '一', '个', '月', '。'], 'Not a year: a month.', 'Bukan per tahun, per bulan.'),
            },
            {
              reply: say(['我', '不', '洗澡', '。'], "I don't shower.", 'Saya tidak mandi.'),
              reaction: say(['水', '费', '不', '贵', '，', '你', '放心', '。'], "Water isn't expensive, don't worry.", 'Air tidak mahal, tenang saja.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: BILLS,
        },
      ],
    },
    {
      id: 'life-stay-rent-l4',
      title: { en: 'Challenge: make the deal', id: 'Tantangan: sepakat sewa' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Landlord,
          audio: say(
            ['你好', '，', '今天', '下午', '还', '有', '一', '个', '人', '要', '来', '看房', '。', '你', '要是', '想', '租', '，', '最好', '早', '一', '点', '告诉', '我', '。'],
            'Hi, someone else is coming to see the flat this afternoon. If you want it, better let me know soon.',
            'Halo, sore ini ada orang lain yang mau lihat rumah. Kalau mau sewa, sebaiknya kabari saya secepatnya.',
          ),
          question: {
            en: 'Why does the landlord send this message?',
            id: 'Kenapa pemilik rumah mengirim pesan ini?',
          },
          options: [
            {
              en: 'Someone else may take the flat, so decide soon.',
              id: 'Orang lain mungkin menyewanya, jadi segera putuskan.',
            },
            { en: 'The rent is going up.', id: 'Harga sewanya naik.' },
            {
              en: 'The viewing is cancelled.',
              id: 'Jadwal lihat rumah dibatalkan.',
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Landlord,
          history: [],
          prompt: say(['怎么样', '？', '你', '决定', '了', '吗', '？'], 'So? Have you decided?', 'Bagaimana? Sudah memutuskan?'),
          options: [
            {
              reply: say(
                ['房子', '很', '好', '，', '可是', '房租', '有点儿', '贵', '，', '能', '便宜', '一', '点', '吗', '？'],
                'The flat is great, but the rent is a bit high. Could it be a little cheaper?',
                'Rumahnya bagus, tapi sewanya agak mahal. Bisa lebih murah sedikit?',
              ),
            },
            {
              reply: say(['我', '决定', '了', '，', '再见', '。'], "I've decided, goodbye.", 'Saya sudah memutuskan, sampai jumpa.'),
              reaction: say(['你', '决定', '租', '吗', '？', '还是', '不', '租', '？'], 'You decided to rent it, or not?', 'Jadi mau sewa atau tidak?'),
            },
            {
              reply: say(['押一付三', '。'], 'One plus three.', 'Jaminan satu, bayar tiga.'),
              reaction: say(['对', '，', '是', '押一付三', '。', '那', '你', '想', '租', '吗', '？'], "Yes, it's one plus three. So do you want it?", 'Ya, jaminan satu bayar tiga. Jadi mau sewa?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Landlord,
          history: [
            me(
              say(
                ['房子', '很', '好', '，', '可是', '房租', '有点儿', '贵', '，', '能', '便宜', '一', '点', '吗', '？'],
                'The flat is great, but the rent is a bit high. Could it be a little cheaper?',
                'Rumahnya bagus, tapi sewanya agak mahal. Bisa lebih murah sedikit?',
              ),
            ),
          ],
          prompt: say(['你', '要是', '租', '一', '年', '，', '每', '个', '月', '两', '千', '九', '。'], 'If you rent for a year, 2,900 a month.', 'Kalau sewa setahun, 2.900 per bulan.'),
          options: [
            {
              reply: say(['两', '千', '九', '太', '便宜', '了', '。'], '2,900 is too cheap.', '2.900 terlalu murah.'),
              reaction: say(['那', '你', '要', '三', '千', '的', '吗', '？'], 'So you want to pay 3,000?', 'Jadi mau yang 3.000?'),
            },
            {
              reply: say(['好', '，', '我', '租', '一', '年', '。', '我', '什么', '时候', '能', '搬', '进来', '？'], "OK, I'll take it for a year. When can I move in?", 'Oke, saya sewa setahun. Kapan saya bisa pindah?'),
            },
            {
              reply: say(['我', '想', '看房', '。'], 'I want to view the flat.', 'Saya mau lihat rumah.'),
              reaction: say(['你', '已经', '看', '过_guo', '了', '。', '你', '想', '租', '吗', '？'], "You've already seen it. Do you want to rent it?", 'Kamu sudah lihat. Mau sewa?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Landlord,
          audio: say(
            ['交', '了', '押金', '和', '三', '个', '月', '的', '房租', '，', '下', '个', '月', '一', '号', '就', '可以', '搬', '进来', '，', '我', '把', '钥匙', '给', '你', '。'],
            "Once you pay the deposit and three months' rent, you can move in on the first of next month and I'll give you the keys.",
            'Setelah bayar jaminan dan sewa tiga bulan, kamu bisa pindah tanggal satu bulan depan, dan saya berikan kuncinya.',
          ),
          question: {
            en: 'When can you move in?',
            id: 'Kapan kamu bisa pindah?',
          },
          options: [
            {
              en: 'On the 1st of next month, after paying.',
              id: 'Tanggal 1 bulan depan, setelah membayar.',
            },
            { en: 'Today, before paying.', id: 'Hari ini, sebelum membayar.' },
            { en: 'In three months.', id: 'Tiga bulan lagi.' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['电', '费', '和', '水', '费', '我', '自己', '交', '，', '对', '吗', '？'], 'I pay electricity and water myself, right?', 'Listrik dan air saya bayar sendiri, kan?'),
          distractors: ['家具', '看房'],
        },
        {
          kind: K.Speak,
          sentence: say(['房租', '有点儿', '贵', '，', '能', '便宜', '一', '点', '吗', '？'], 'The rent is a bit high. Could it be a little cheaper?', 'Sewanya agak mahal. Bisa lebih murah sedikit?'),
        },
      ],
    },
  ],
};
