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

/** FOUND is a made-up lost-and-found board at a metro station: what was found, and on which line at what time. */
const FOUND: Material = {
  kind: MaterialKind.Notice,
  title: say(['失物招领'], 'Lost and found', 'Barang temuan'),
  rows: [
    { words: say(['白色', '手机', '，', '没有', '手机壳'], 'White phone, no case', 'Ponsel putih, tanpa casing'), side: '1号线 · 08:15' },
    { words: say(['一', '把', '伞'], 'An umbrella', 'Sebuah payung'), side: '3号线 · 12:30' },
    { words: say(['黑色', '手机', '，', '手机壳', '上', '有', '一', '只', '猫'], 'Black phone, with a cat on the case', 'Ponsel hitam, ada gambar kucing di casingnya'), side: '2号线 · 18:40' },
    { words: say(['护照', '，', '一', '本'], 'A passport', 'Sebuah paspor'), side: '2号线 · 19:05' },
  ],
};

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const BUY = say(['你好', '，', '要', '买', '什么', '？'], 'Hello, what would you like?', 'Halo, mau beli apa?');
const BORROW = say(
  ['不好意思', '，', '我', '的', '手机', '丢', '了', '，', '能', '借', '一下', '你', '的', '手机', '吗', '？'],
  "Sorry, I've lost my phone. Could I borrow yours for a moment?",
  'Maaf, ponsel saya hilang. Boleh pinjam ponselmu sebentar?',
);
const SURE = say(['可以', '，', '别', '着急', '，', '你', '打', '吧', '。'], "Sure, don't worry, go ahead and call.", 'Boleh, jangan panik, silakan telepon.');
const CALL_MINE = say(['谢谢', '！', '我', '打', '一下', '我', '的', '号码', '。'], "Thank you! I'll call my own number.", 'Terima kasih! Saya telepon nomor saya sendiri.');
const HELLO = say(['喂', '？', '这', '个', '手机', '在', '我', '的', '出租车', '上', '。'], 'Hello? This phone is in my taxi.', 'Halo? Ponsel ini ada di taksi saya.');
const MINE = say(
  ['太', '好', '了', '！', '这', '是', '我', '的', '手机', '，', '我', '刚才', '坐', '了', '你', '的', '车', '。'],
  "Great! It's my phone. I was just in your taxi.",
  'Syukurlah! Itu ponsel saya, tadi saya naik taksimu.',
);
const WHERE = say(['你', '现在', '在', '哪儿', '？', '我', '给', '你', '送', '过去', '。'], "Where are you now? I'll bring it over to you.", 'Kamu sekarang di mana? Saya antarkan ke sana.');
const GATE = say(
  ['我', '在', '学校', '门口', '。', '我', '给', '你', '车', '钱', '，', '谢谢', '你', '！'],
  "I'm at the school gate. I'll pay you the fare, thank you!",
  'Saya di depan gerbang sekolah. Nanti saya bayar ongkosnya, terima kasih!',
);

/**
 * LIFE_FRIENDS_PHONE is the life line's lost-phone scene: noticing the phone is gone, borrowing a
 * stranger's phone to call your own number, talking to the taxi driver who has it, and describing
 * it at a metro lost-and-found counter. HSK 3 (丢, 借, 关机 are HSK 3); the police are left out
 * because 警察 is HSK 4. Scene words: 失物招领, 手机壳.
 */
export const LIFE_FRIENDS_PHONE: Unit = {
  id: 'life-friends-phone',
  level: 3,
  title: { en: 'Lost your phone', id: 'Ponsel hilang' },
  scene: {
    en: 'Your phone is gone: borrow a phone and call your number (it turns up in a taxi), or describe it at the metro lost and found',
    id: 'Ponselmu hilang: pinjam ponsel dan telepon nomormu (ternyata tertinggal di taksi), atau jelaskan ciri-cirinya di bagian barang temuan stasiun MRT',
  },
  goal: {
    en: 'I can ask to borrow a phone, explain that I lost mine and describe it so I can get it back.',
    id: 'Saya bisa meminjam ponsel, menjelaskan bahwa ponsel saya hilang, dan menyebutkan ciri-cirinya agar bisa kembali.',
  },
  emblem: '找',
  lessons: [
    {
      id: 'life-friends-phone-l1',
      title: { en: 'Lost and found words', id: 'Kata-kata barang hilang' },
      teaches: ['失物招领', '手机壳'],
      exercises: [
        {
          kind: K.NewWord,
          word: '丢',
          example: say(['我', '的', '手机', '丢', '了', '！'], "I've lost my phone!", 'Ponselku hilang!'),
        },
        {
          kind: K.NewWord,
          word: '借',
          example: BORROW,
        },
        { kind: K.ChooseMeaning, word: '借', options: ['借', '丢', '找'] },
        {
          kind: K.NewWord,
          word: '手机壳',
          example: say(['我', '的', '手机壳', '是', '黑色', '的', '，', '上面', '有', '一', '只', '猫', '。'], 'My phone case is black, with a cat on it.', 'Casing ponselku hitam, ada gambar kucingnya.'),
        },
        {
          kind: K.NewWord,
          word: '失物招领',
          example: say(['地铁', '站', '有', '失物招领', '，', '你', '去', '问', '一下', '。'], 'The metro station has a lost and found. Go and ask.', 'Stasiun MRT punya bagian barang temuan. Coba tanyakan.'),
        },
        { kind: K.Listen, word: '失物招领', options: ['失物招领', '手机壳', '关机'] },
        {
          kind: K.NewWord,
          word: '关机',
          example: say(['我', '打', '了', '几', '次', '，', '都', '是', '关机', '。'], 'I called a few times; it was always switched off.', 'Saya telepon beberapa kali, selalu mati.'),
        },
        { kind: K.Match, words: ['丢', '借', '手机壳', '失物招领', '关机'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'If your phone goes missing', id: 'Kalau ponselmu hilang' },
            body: {
              en: "Act fast while the battery lasts: borrow a phone and call your own number. Shop staff and passers-by usually help; ask politely with 能借一下你的手机吗. Taxi drivers and ride-hailing apps can be reached through the trip record, and big metro and train stations have a 失物招领 counter. Bring your passport to collect it. For theft, call 110 (police). Back home, freeze your payment apps from a friend's phone if it stays lost.",
              id: 'Bergeraklah cepat selagi baterainya masih ada: pinjam ponsel dan telepon nomormu sendiri. Pegawai toko dan orang lewat biasanya mau membantu; minta dengan sopan 能借一下你的手机吗. Sopir taksi dan aplikasi ojek/taksi daring bisa dihubungi lewat riwayat perjalanan, dan stasiun MRT serta kereta besar punya loket 失物招领. Bawa paspor untuk mengambilnya. Kalau dicuri, telepon 110 (polisi). Jika tetap hilang, bekukan aplikasi pembayaran lewat ponsel teman.',
            },
            example: BORROW,
          },
        },
      ],
    },
    {
      id: 'life-friends-phone-l2',
      title: { en: 'Read the found-items board', id: 'Membaca papan barang temuan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: FOUND,
          question: say(['我', '的', '手机', '是', '黑色', '的', '，', '手机壳', '上', '有', '一', '只', '猫', '。', '是', '哪', '个', '？'], 'My phone is black with a cat on the case. Which one is it?', 'Ponselku hitam dengan gambar kucing di casingnya. Yang mana?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: FOUND,
          question: say(['哪', '个', '手机', '没有', '手机壳', '？'], 'Which phone has no case?', 'Ponsel mana yang tanpa casing?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: FOUND,
          question: say(['有', '人', '在', '二', '号线', '丢', '了', '护照', '，', '是', '哪', '个', '？'], 'Someone lost a passport on Line 2. Which one is it?', 'Ada yang kehilangan paspor di Jalur 2. Yang mana?'),
          answer: 3,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['你', '的', '手机', '是', '什么', '颜色', '的', '？'], 'What colour is your phone?', 'Ponselmu warna apa?'),
          options: [
            say(['黑色', '的', '，', '手机壳', '上', '有', '一', '只', '猫', '。'], 'Black, with a cat on the case.', 'Hitam, ada gambar kucing di casingnya.'),
            say(['我', '的', '手机', '很', '贵', '。'], 'My phone is expensive.', 'Ponselku mahal.'),
            say(['我', '在', '二', '号线', '。'], "I'm on Line 2.", 'Saya di Jalur 2.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '的', '手机', '丢', '了', '，', '怎么办', '？'], "I've lost my phone, what do I do?", 'Ponselku hilang, bagaimana ini?'),
          distractors: ['借', '关机'],
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['我', '给', '你', '打', '电话', '，', '你', '怎么', '不', '接', '？'], "I called you; why didn't you answer?", 'Aku meneleponmu, kenapa tidak diangkat?'),
          options: [
            say(['我', '的', '手机', '丢', '了', '，', '这', '是', '朋友', '的', '手机', '。'], "I lost my phone. This is a friend's phone.", 'Ponselku hilang. Ini ponsel teman.'),
            say(['我', '不', '喜欢', '打', '电话', '。'], "I don't like phone calls.", 'Aku tidak suka telepon.'),
            say(['对', '，', '我', '很', '好', '。'], "Yes, I'm fine.", 'Iya, aku baik-baik saja.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-friends-phone-l3',
      title: { en: 'Call your own number', id: 'Telepon nomormu sendiri' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: BUY,
          options: [
            { reply: say(['我', '要', '一', '个', '手机壳', '。'], "I'd like a phone case.", 'Saya mau casing ponsel.'), reaction: say(['我们', '这', '里', '不', '卖', '手机壳', '。'], "We don't sell phone cases here.", 'Kami tidak jual casing ponsel.') },
            { reply: BORROW },
            { reply: say(['我', '的', '手机', '是', '黑色', '的', '。'], 'My phone is black.', 'Ponsel saya hitam.'), reaction: say(['你', '的', '手机', '怎么', '了', '？'], "What's happened to your phone?", 'Ponselmu kenapa?') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(BUY), me(BORROW)],
          prompt: SURE,
          options: [
            { reply: say(['不', '用', '了', '，', '再见', '。'], 'Never mind, bye.', 'Tidak usah, dah.'), reaction: say(['你', '不', '打', '吗', '？'], "You're not calling?", 'Tidak jadi telepon?') },
            { reply: say(['你', '的', '手机', '多少', '钱', '？'], 'How much was your phone?', 'Ponselmu harganya berapa?'), reaction: say(['你', '要', '打', '电话', '还是', '买', '手机', '？'], 'Do you want to make a call or buy a phone?', 'Kamu mau telepon atau beli ponsel?') },
            { reply: CALL_MINE },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [me(CALL_MINE)],
          prompt: HELLO,
          options: [
            { reply: MINE },
            { reply: say(['我', '要', '去', '学校', '。'], "I'm going to school.", 'Saya mau ke sekolah.'), reaction: say(['这', '个', '手机', '是', '你', '的', '吗', '？'], 'Is this phone yours?', 'Ini ponselmu?') },
            { reply: say(['你', '是', '谁', '？', '我', '不', '认识', '你', '。'], "Who are you? I don't know you.", 'Kamu siapa? Saya tidak kenal kamu.'), reaction: say(['我', '是', '出租车', '司机', '，', '你', '的', '手机', '在', '我', '这儿', '。'], "I'm the taxi driver. Your phone is with me.", 'Saya sopir taksi. Ponselmu ada di saya.') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(HELLO), me(MINE)],
          prompt: WHERE,
          options: [
            { reply: say(['不', '用', '，', '你', '拿', '去', '吧', '。'], 'No need, you keep it.', 'Tidak usah, ambil saja.'), reaction: say(['那', '怎么', '行', '？', '你', '在', '哪儿', '？'], "I can't do that! Where are you?", 'Mana bisa begitu? Kamu di mana?') },
            { reply: GATE },
            { reply: say(['我', '的', '手机', '是', '新', '的', '。'], 'My phone is new.', 'Ponselku baru.'), reaction: say(['我', '知道', '，', '你', '在', '哪儿', '？'], 'I know. Where are you?', 'Saya tahu. Kamu di mana?') },
          ],
          answer: 1,
        },
        {
          kind: K.Speak,
          sentence: say(['能', '借', '一下', '你', '的', '手机', '吗', '？'], 'Could I borrow your phone for a moment?', 'Boleh pinjam ponselmu sebentar?'),
        },
      ],
    },
    {
      id: 'life-friends-phone-l4',
      title: { en: 'Challenge: at lost and found', id: 'Tantangan: di loket barang temuan' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['我', '给', '你', '打', '了', '很', '多', '次', '电话', '，', '一直', '关机', '。', '你', '没事', '吧', '？'],
            "I've called you so many times and your phone is always off. Are you OK?",
            'Aku sudah berkali-kali meneleponmu, selalu mati. Kamu tidak apa-apa?',
          ),
          question: { en: 'Why is Xiao Wang worried?', id: 'Kenapa Xiao Wang khawatir?' },
          options: [
            { en: 'Your phone has been switched off every time they called', id: 'Ponselmu selalu mati setiap kali dia menelepon' },
            { en: 'You missed class', id: 'Kamu bolos kelas' },
            { en: 'You took their phone', id: 'Kamu membawa ponselnya' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你', '好', '，', '你', '丢', '了', '什么', '？'], 'Hello, what did you lose?', 'Halo, apa yang hilang?'),
          options: [
            { reply: say(['我', '丢', '了', '一', '个', '手机', '，', '在', '二', '号线', '上', '。'], 'I lost a phone, on Line 2.', 'Saya kehilangan ponsel, di Jalur 2.') },
            { reply: say(['我', '想', '借', '你', '的', '护照', '。'], "I'd like to borrow your passport.", 'Saya mau pinjam paspormu.'), reaction: say(['护照', '不', '能', '借', '。', '你', '丢', '了', '什么', '？'], "Passports can't be lent. What did you lose?", 'Paspor tidak bisa dipinjam. Apa yang hilang?') },
            { reply: say(['我', '在', '找', '地铁', '站', '。'], "I'm looking for the metro station.", 'Saya mencari stasiun MRT.'), reaction: say(['这', '里', '就', '是', '地铁', '站', '。'], 'This is the metro station.', 'Ini stasiun MRT-nya.') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你', '怎么', '知道', '这', '个', '手机', '是', '你', '的', '？'], 'How do you know this phone is yours?', 'Bagaimana kamu tahu ponsel ini milikmu?'),
          options: [
            { reply: say(['因为', '我', '很', '着急', '。'], "Because I'm worried.", 'Karena saya panik.'), reaction: say(['别', '着急', '，', '手机', '里', '有', '什么', '？'], "Don't worry. What's on the phone?", 'Jangan panik. Di dalam ponselnya ada apa?') },
            { reply: say(['我', '可以', '打开', '，', '里面', '有', '我', '和', '妈妈', '的', '照片', '。'], 'I can unlock it; there are photos of me and my mum.', 'Saya bisa membukanya, ada foto saya dan ibu saya.') },
            { reply: say(['手机', '都', '一样', '。'], 'All phones are the same.', 'Semua ponsel sama saja.'), reaction: say(['不', '一样', '，', '你', '打开', '看', '一下', '。'], "They're not. Unlock it and show me.", 'Tidak sama. Coba buka dan tunjukkan.') },
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['请', '你', '给', '我', '看', '一下', '护照', '，', '然后', '在', '这', '里', '写', '你', '的', '名字', '和', '电话', '号码', '。'],
            'Please show me your passport, then write your name and phone number here.',
            'Tolong tunjukkan paspormu, lalu tulis nama dan nomor teleponmu di sini.',
          ),
          question: { en: 'What do you need to do to collect the phone?', id: 'Apa yang perlu kamu lakukan untuk mengambil ponsel?' },
          options: [
            { en: 'Show your passport and write your name and number', id: 'Menunjukkan paspor dan menulis nama serta nomormu' },
            { en: 'Pay a fee and wait until tomorrow', id: 'Membayar biaya dan menunggu sampai besok' },
            { en: 'Call the taxi driver', id: 'Menelepon sopir taksi' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: FOUND,
          question: say(['黑色', '的', '手机', '是', '几', '点', '找', '到', '的', '？'], 'What time was the black phone found?', 'Ponsel hitam ditemukan jam berapa?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['手机壳', '上', '有', '一', '只', '猫', '。'], 'There is a cat on the case.', 'Ada gambar kucing di casingnya.'),
          distractors: ['失物招领', '借'],
        },
        {
          kind: K.Speak,
          sentence: say(['谢谢', '你', '！', '我', '的', '手机', '找', '到', '了', '！'], 'Thank you! My phone has been found!', 'Terima kasih! Ponselku sudah ketemu!'),
        },
      ],
    },
  ],
};
