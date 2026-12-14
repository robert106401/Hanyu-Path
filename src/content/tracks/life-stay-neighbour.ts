import { Character, ExerciseKind as K, MaterialKind, OverhearSetting, type ChatLine, type Material, type Sentence, type Token, type Unit } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({
  tokens,
  gloss: { en, id },
});
const they = (sentence: Sentence): ChatLine => ({ mine: false, sentence });
const me = (sentence: Sentence): ChatLine => ({ mine: true, sentence });

/** BUILDING_NOTICE is the made-up notice taped up in the lift of the learner's building. */
const BUILDING_NOTICE: Material = {
  kind: MaterialKind.Notice,
  title: say(['请', '注意'], 'Please note', 'Mohon perhatian'),
  rows: [
    {
      words: say(['星期', '三', '上午', '九', '点', '到', '十', '二', '点', '没有', '水'], 'No water on Wednesday, 9 am to 12 noon', 'Air mati hari Rabu, pukul 09.00–12.00'),
      side: '9–12',
    },
    {
      words: say(['星期', '五', '电梯', '不', '能', '用', '，', '请', '走', '楼梯'], 'Lift out of use on Friday; please take the stairs', 'Lift tidak bisa dipakai hari Jumat; silakan lewat tangga'),
      side: '5',
    },
    {
      words: say(['请', '不要', '在', '楼梯', '放', '自行车'], 'Please do not leave bicycles on the stairs', 'Jangan menaruh sepeda di tangga'),
      side: '×',
    },
    {
      words: say(['晚上', '十', '点', '以后', '请', '安静'], 'Please keep quiet after 10 pm', 'Harap tenang setelah pukul 22.00'),
      side: '22:00',
    },
  ],
};

// The meeting in the lift in lesson 3, line by line, so later turns can show what was said before.
const NEW_HERE = say(['你好', '！', '你', '是', '新', '搬', '来', '的', '吧', '？'], "Hello! You've just moved in, haven't you?", 'Halo! Kamu baru pindah ke sini, ya?');
const JUST_MOVED = say(['是', '的', '，', '我', '刚', '搬', '来', '，', '住', '在', '十', '二', '层', '。'], "Yes, I've just moved in, on the twelfth floor.", 'Iya, saya baru pindah, tinggal di lantai dua belas.');
const NEXT_DOOR = say(
  ['我', '也', '住', '十', '二', '层', '，', '就', '在', '你', '家', '旁边', '。', '你', '是', '哪', '国', '人', '？'],
  "I'm on the twelfth floor too, right next door to you. Where are you from?",
  'Saya juga di lantai dua belas, persis di sebelah rumahmu. Kamu dari negara mana?',
);
const INDONESIA = say(['我', '是', '印度尼西亚', '人', '。', '认识', '您', '很', '高兴', '！'], "I'm Indonesian. Nice to meet you!", 'Saya orang Indonesia. Senang berkenalan dengan Anda!');
const ANY_TIME = say(['欢迎', '欢迎', '！', '以后', '有', '事', '可以', '找', '我', '。'], 'Welcome! If you ever need anything, just come to me.', 'Selamat datang! Kalau ada apa-apa, cari saya saja.');
const TRY_THIS = say(
  ['谢谢', '您', '！', '这', '是', '我', '做', '的', '印度尼西亚', '菜', '，', '您', '尝', '尝', '。'],
  'Thank you! This is Indonesian food I made; please try some.',
  'Terima kasih! Ini masakan Indonesia buatan saya, silakan dicoba.',
);
const TOO_LOUD = say(
  ['你好', '，', '你', '家', '的', '声音', '有点儿', '大', '，', '我', '孩子', '明天', '要', '考试', '。'],
  "Hi, it's a bit loud at your place; my child has an exam tomorrow.",
  'Halo, suara dari rumahmu agak keras, anak saya besok ujian.',
);
const SORRY = say(
  ['对不起', '！', '今天', '是', '我', '朋友', '的', '生日', '，', '我们', '马上', '小', '声', '一点儿', '。'],
  "Sorry! It's my friend's birthday today; we'll keep it down right away.",
  'Maaf! Hari ini ulang tahun teman saya, kami segera pelankan suara.',
);

/**
 * LIFE_STAY_NEIGHBOUR is the life line's neighbour scene: reading the building notice in the
 * lift, meeting the next-door neighbour, collecting a parcel she took in and answering politely
 * when she asks for less noise. All HSK 3 words (邻居, 声音, 安静, 楼梯, 注意) and no scene words:
 * 吵 is HSK 5 and 打扰 HSK 4, so noise is "the sound is a bit loud" and the fix is "a bit quieter".
 */
export const LIFE_STAY_NEIGHBOUR: Unit = {
  id: 'life-stay-neighbour',
  level: 3,
  title: { en: 'Get on with neighbours', id: 'Akrab dengan tetangga' },
  scene: {
    en: 'In your building: read the lift notice, meet your neighbour, collect a parcel and keep the peace',
    id: 'Di gedungmu: membaca pengumuman di lift, berkenalan dengan tetangga, mengambil paket, dan menjaga kerukunan',
  },
  goal: {
    en: 'I can read a building notice, introduce myself to a neighbour and answer politely about noise.',
    id: 'Saya bisa membaca pengumuman gedung, memperkenalkan diri kepada tetangga, dan menjawab dengan sopan soal suara bising.',
  },
  emblem: '邻',
  lessons: [
    {
      id: 'life-stay-neighbour-l1',
      title: { en: 'Building words', id: 'Kata-kata di gedung' },
      teaches: [],
      exercises: [
        {
          kind: K.NewWord,
          word: '邻居',
          example: say(['我', '的', '邻居', '是', '一', '位', '阿姨', '。'], 'My neighbour is an older lady.', 'Tetangga saya seorang ibu.'),
        },
        {
          kind: K.NewWord,
          word: '声音',
          example: say(['你', '家', '的', '声音', '有点儿', '大', '。'], "It's a bit loud at your place.", 'Suara dari rumahmu agak keras.'),
        },
        {
          kind: K.ChooseMeaning,
          word: '邻居',
          options: ['邻居', '声音', '楼梯'],
        },
        {
          kind: K.NewWord,
          word: '安静',
          example: say(['晚上', '十', '点', '以后', '请', '安静', '。'], 'Please keep quiet after 10 pm.', 'Harap tenang setelah pukul 22.00.'),
        },
        {
          kind: K.NewWord,
          word: '楼梯',
          example: say(['电梯', '不', '能', '用', '，', '请', '走', '楼梯', '。'], 'The lift is out of use; please take the stairs.', 'Lift tidak bisa dipakai, silakan lewat tangga.'),
        },
        { kind: K.Listen, word: '安静', options: ['安静', '声音', '邻居'] },
        { kind: K.Match, words: ['邻居', '声音', '安静', '楼梯', '电梯'] },
        {
          kind: K.ChooseHanzi,
          word: '楼梯',
          options: ['楼梯', '电梯', '邻居'],
        },
        {
          kind: K.Culture,
          card: {
            title: {
              en: 'Living in a Chinese apartment block',
              id: 'Tinggal di apartemen Tiongkok',
            },
            body: {
              en: "Notices about water cuts, lift work and house rules go up in the lift and the lobby, and most buildings also have a residents' chat group. A small gift of food when you move in is a warm way to meet the people next door. Neighbours often take in a parcel for you. Keep the noise down after about 10 pm, and in many places also around the lunchtime nap.",
              id: 'Pengumuman soal air mati, perbaikan lift, dan aturan gedung ditempel di lift dan lobi, dan kebanyakan gedung juga punya grup chat penghuni. Membawa sedikit makanan saat baru pindah adalah cara hangat untuk berkenalan dengan tetangga. Tetangga sering menerima paket untukmu. Jaga suara setelah sekitar pukul 22.00, dan di banyak tempat juga saat tidur siang.',
            },
            example: say(['这', '是', '我', '做', '的', '印度尼西亚', '菜', '，', '您', '尝', '尝', '。'], 'This is Indonesian food I made; please try some.', 'Ini masakan Indonesia buatan saya, silakan dicoba.'),
          },
        },
      ],
    },
    {
      id: 'life-stay-neighbour-l2',
      title: { en: 'Read the lift notice', id: 'Membaca pengumuman di lift' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: BUILDING_NOTICE,
          question: say(['哪', '天', '上午', '家', '里', '没有', '水', '？'], 'Which morning will there be no water?', 'Pagi hari apa air mati?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: BUILDING_NOTICE,
          question: say(['星期', '五', '怎么', '回', '家', '？'], 'How do you get home on Friday?', 'Bagaimana caranya pulang hari Jumat?'),
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['星期', '五', '电梯', '不', '能', '用', '，', '请', '走', '楼梯', '。'], 'The lift is out of use on Friday; please take the stairs.', 'Lift tidak bisa dipakai hari Jumat, silakan lewat tangga.'),
          distractors: ['安静', '邻居'],
        },
        {
          kind: K.Spot,
          material: BUILDING_NOTICE,
          question: say(['我', '的', '自行车', '不', '能', '放', '在', '哪儿', '？'], "Where can't I leave my bicycle?", 'Di mana sepeda saya tidak boleh ditaruh?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: BUILDING_NOTICE,
          question: say(['今天', '我', '朋友', '来', '我', '家', '玩', '，', '要', '注意', '什么', '？'], 'Friends are coming over today. What should you keep in mind?', 'Hari ini teman-teman main ke rumah. Apa yang perlu diperhatikan?'),
          answer: 3,
        },
        {
          kind: K.Respond,
          speaker: Character.Neighbour,
          prompt: say(['你', '住', '几', '层', '？'], 'Which floor do you live on?', 'Kamu tinggal di lantai berapa?'),
          options: [
            say(['我', '住', '十', '二', '层', '。'], "I'm on the twelfth floor.", 'Saya di lantai dua belas.'),
            say(['我', '住', '了', '两', '个', '月', '。'], "I've lived here two months.", 'Saya sudah tinggal dua bulan.'),
            say(['我', '是', '印度尼西亚', '人', '。'], "I'm Indonesian.", 'Saya orang Indonesia.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-stay-neighbour-l3',
      title: { en: 'Meet the neighbour', id: 'Berkenalan dengan tetangga' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Neighbour,
          history: [],
          prompt: NEW_HERE,
          options: [
            {
              reply: say(['不客气', '。'], "You're welcome.", 'Sama-sama.'),
              reaction: say(['你', '是', '刚', '搬', '来', '的', '吗', '？'], 'Have you just moved in?', 'Kamu baru pindah?'),
            },
            { reply: JUST_MOVED },
            {
              reply: say(['电梯', '坏', '了', '。'], 'The lift is broken.', 'Liftnya rusak.'),
              reaction: say(
                ['没有', '坏', '，', '星期', '五', '才', '不', '能', '用', '。', '你', '是', '新', '来', '的', '吧', '？'],
                "It's not broken; it's only out on Friday. You're new here, right?",
                'Tidak rusak, baru hari Jumat tidak bisa dipakai. Kamu orang baru, ya?',
              ),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Neighbour,
          history: [they(NEW_HERE), me(JUST_MOVED)],
          prompt: NEXT_DOOR,
          options: [
            {
              reply: say(['我', '住', '十', '二', '层', '。'], "I'm on the twelfth floor.", 'Saya di lantai dua belas.'),
              reaction: say(['我', '知道', '，', '我', '问', '你', '是', '哪', '国', '人', '。'], 'I know. I asked where you are from.', 'Saya tahu. Saya tanya kamu dari negara mana.'),
            },
            {
              reply: say(['我', '不', '认识', '您', '。'], "I don't know you.", 'Saya tidak kenal Anda.'),
              reaction: say(['现在', '认识', '了', '！', '我', '是', '你', '的', '邻居', '。'], "Well, now you do! I'm your neighbour.", 'Sekarang sudah kenal! Saya tetanggamu.'),
            },
            { reply: INDONESIA },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Neighbour,
          history: [they(NEXT_DOOR), me(INDONESIA)],
          prompt: ANY_TIME,
          options: [
            { reply: TRY_THIS },
            {
              reply: say(['我', '没有', '事', '。'], "I don't have anything to do.", 'Saya tidak ada urusan.'),
              reaction: say(['我', '是', '说', '，', '以后', '需要', '帮助', '，', '就', '来', '找', '我', '。'], 'I mean, when you need help, come to me.', 'Maksud saya, kalau nanti perlu bantuan, cari saya.'),
            },
            {
              reply: say(['请', '您', '晚上', '十', '点', '以后', '安静', '。'], 'Please be quiet after 10 pm.', 'Tolong tenang setelah jam sepuluh malam.'),
              reaction: say(['好', '，', '我', '知道', '。', '你', '也', '是', '。'], 'Sure, I know. You too.', 'Iya, saya tahu. Kamu juga.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Neighbour,
          history: [me(TRY_THIS)],
          prompt: say(['谢谢', '你', '！', '真', '好吃', '，', '有点儿', '甜', '。'], "Thank you! It's delicious, a little sweet.", 'Terima kasih! Enak sekali, agak manis.'),
          options: [
            {
              reply: say(['我', '不', '吃', '。'], "I don't eat it.", 'Saya tidak makan.'),
              reaction: say(['你', '不', '吃', '吗', '？', '那', '你', '下', '次', '做', '的', '时候', '也', '叫', '我', '。'], "You don't? Then call me next time you cook it.", 'Kamu tidak makan? Kalau begitu, panggil saya lagi kalau masak.'),
            },
            {
              reply: say(['我', '很', '好', '，', '谢谢', '。'], "I'm fine, thanks.", 'Saya baik, terima kasih.'),
              reaction: say(['我', '说', '的', '是', '菜', '，', '很', '好吃', '！'], 'I meant the food: it is delicious!', 'Maksud saya masakannya, enak sekali!'),
            },
            {
              reply: say(['您', '喜欢', '就', '好', '！', '下', '次', '我', '再', '做', '。'], "I'm glad you like it! I'll make it again.", 'Syukurlah Anda suka! Lain kali saya masak lagi.'),
            },
          ],
          answer: 2,
        },
        {
          kind: K.Speak,
          sentence: INDONESIA,
        },
      ],
    },
    {
      id: 'life-stay-neighbour-l4',
      title: {
        en: 'Challenge: a parcel and a late night',
        id: 'Tantangan: paket dan malam yang ramai',
      },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Neighbour,
          audio: say(
            ['你好', '，', '我', '是', '你', '的', '邻居', '。', '下午', '有', '人', '给', '你', '送', '东西', '，', '你', '不', '在', '家', '，', '我', '帮', '你', '拿', '了', '，', '你', '回来', '的', '时候', '来', '我', '家', '拿', '一下', '。'],
            "Hi, it's your neighbour. Someone delivered something for you this afternoon while you were out. I took it in; come and get it when you're back.",
            'Halo, ini tetanggamu. Sore tadi ada kiriman untukmu, kamu tidak di rumah, jadi saya terima. Ambil ke rumah saya waktu kamu pulang, ya.',
          ),
          question: {
            en: 'What does your neighbour tell you?',
            id: 'Apa kata tetanggamu?',
          },
          options: [
            {
              en: 'She took in a delivery for you; collect it from her.',
              id: 'Dia menerima kiriman untukmu; ambil di rumahnya.',
            },
            { en: 'Your music is too loud.', id: 'Musikmu terlalu keras.' },
            { en: 'The lift is broken today.', id: 'Liftnya rusak hari ini.' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Neighbour,
          history: [],
          prompt: say(
            ['你', '回来', '了', '！', '这', '是', '你', '的', '东西', '，', '你', '看', '看', '是', '不', '是', '你', '的', '。'],
            "You're back! Here's your package; check it's yours.",
            'Sudah pulang! Ini kirimanmu, coba cek apakah punyamu.',
          ),
          options: [
            {
              reply: say(['是', '我', '的', '，', '太', '谢谢', '您', '了', '！'], "Yes, it's mine, thank you so much!", 'Iya, punya saya, terima kasih banyak!'),
            },
            {
              reply: say(['不客气', '。'], "You're welcome.", 'Sama-sama.'),
              reaction: say(['应该', '是', '你', '说', '谢谢', '吧', '？'], "Shouldn't you be the one saying thanks?", 'Lho, bukannya kamu yang bilang terima kasih?'),
            },
            {
              reply: say(['我', '不', '认识', '它', '。'], "I don't know it.", 'Saya tidak kenal barang itu.'),
              reaction: say(['上面', '有', '你', '的', '名字', '和', '手机', '号', '，', '你', '再', '看', '看', '。'], 'It has your name and phone number on it; look again.', 'Di atasnya ada nama dan nomor HP-mu, coba lihat lagi.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Neighbour,
          history: [],
          prompt: TOO_LOUD,
          options: [
            {
              reply: say(['明天', '我', '不', '考试', '。'], "I don't have an exam tomorrow.", 'Besok saya tidak ujian.'),
              reaction: say(['不', '是', '你', '，', '是', '我', '孩子', '。', '现在', '十', '一', '点', '了', '。'], "Not you: my child. It's eleven o'clock now.", 'Bukan kamu, anak saya. Sekarang sudah jam sebelas.'),
            },
            { reply: SORRY },
            {
              reply: say(['欢迎', '您', '来', '玩', '！'], "You're welcome to join us!", 'Silakan ikut bergabung!'),
              reaction: say(['谢谢', '，', '可是', '太', '晚', '了', '，', '请', '小', '声', '一点儿', '。'], "Thanks, but it's too late; please keep it down.", 'Terima kasih, tapi sudah terlalu malam, tolong pelankan suara.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Neighbour,
          audio: say(
            ['没关系', '，', '生日', '快乐', '！', '你们', '早', '点', '休息', '，', '以后', '晚上', '十', '点', '以后', '注意', '一下', '就', '好', '。'],
            'No problem, happy birthday! Get some rest soon, and just keep it down after ten at night from now on.',
            'Tidak apa-apa, selamat ulang tahun! Cepat istirahat, ya, dan ke depannya cukup jaga suara setelah jam sepuluh malam.',
          ),
          question: {
            en: 'How does your neighbour respond?',
            id: 'Bagaimana tanggapan tetanggamu?',
          },
          options: [
            {
              en: "She's fine with it and asks for quiet after 10 pm in future.",
              id: 'Dia tidak keberatan dan minta tenang setelah jam 22.00 ke depannya.',
            },
            {
              en: "She's going to call the police.",
              id: 'Dia akan menelepon polisi.',
            },
            {
              en: 'She wants to come to the party.',
              id: 'Dia mau ikut pesta.',
            },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['对不起', '，', '我们', '马上', '小', '声', '一点儿', '。'], "Sorry, we'll keep it down right away.", 'Maaf, kami segera pelankan suara.'),
          distractors: ['安静', '楼梯'],
        },
        {
          kind: K.Speak,
          sentence: say(['谢谢', '您', '帮', '我', '拿', '东西', '，', '太', '谢谢', '您', '了', '！'], 'Thanks for taking in my package, thank you so much!', 'Terima kasih sudah menerima kiriman saya, terima kasih banyak!'),
        },
      ],
    },
  ],
};
