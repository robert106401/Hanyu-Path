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

/** INVITE is Xiao Wang's made-up WeChat chat with the invitation, newest first. */
const INVITE: Material = {
  kind: MaterialKind.Screen,
  title: say(['小', '王'], 'Xiao Wang', 'Xiao Wang'),
  rows: [
    { words: say(['到', '了', '给', '我', '打', '电话', '，', '我', '下', '楼', '接', '你', '。'], "Call me when you arrive and I'll come down to get you.", 'Telepon aku kalau sudah sampai, nanti aku turun menjemputmu.'), side: '20:16' },
    { words: say(['地址', '，', '花园', '小区', '五', '号', '楼', '十', '二', '层', '。'], 'Address: Garden Estate, Building 5, 12th floor.', 'Alamat: Kompleks Taman, Gedung 5, lantai 12.'), side: '20:15' },
    { words: say(['我', '妈妈', '说', '想', '认识', '你', '，', '她', '会', '做', '很', '多', '菜', '。'], 'My mum says she wants to meet you; she will cook lots of dishes.', 'Ibuku bilang mau kenalan denganmu; dia akan masak banyak.'), side: '20:12' },
    { words: say(['星期', '六', '晚上', '六', '点', '半', '，', '来', '我', '家', '吃', '晚饭', '吧', '！'], 'Come to my place for dinner, Saturday at 6:30 pm!', 'Datang makan malam ke rumahku ya, Sabtu jam setengah tujuh!'), side: '20:10' },
  ],
};

// The role-play at the door in lesson 3, line by line, so later turns can show what was said before.
const COME_IN = say(['你', '来', '了', '！', '快', '请', '进', '！'], "You're here! Come in, come in!", 'Kamu sudah datang! Ayo masuk!');
const DISTURB = say(['打扰', '了', '！', '这', '是', '一些', '水果', '，', '送', '给', '你们', '。'], "Sorry to intrude! Here's some fruit for you.", 'Permisi, maaf merepotkan! Ini sedikit buah untuk kalian.');
const TOO_POLITE = say(['你', '太', '客气', '了', '！', '来', '，', '换', '一下', '鞋', '吧', '。'], "You shouldn't have! Here, change your shoes.", 'Repot-repot segala! Ayo, ganti sepatunya dulu.');
const AUNTIE = say(['好', '的', '。', '阿姨', '好', '！', '麻烦', '您', '了', '！'], 'Sure. Hello, auntie! Sorry for the trouble!', 'Baik. Halo, Tante! Maaf merepotkan!');
const SIT = say(['不', '麻烦', '！', '请', '坐', '，', '别', '客气', '，', '先', '喝', '杯', '茶', '。'], 'No trouble at all! Sit down, make yourself at home, have some tea first.', 'Tidak repot! Silakan duduk, anggap rumah sendiri, minum teh dulu.');
const THANKS = say(['谢谢', '！', '你', '家', '真', '漂亮', '。'], 'Thank you! Your home is lovely.', 'Terima kasih! Rumahmu bagus sekali.');

// The dinner table in lesson 4.
const TRY_THIS = say(['来', '，', '尝', '一下', '这', '个', '饺子', '，', '是', '猪肉', '的', '。'], 'Here, try these dumplings. They are pork.', 'Ayo, coba pangsit ini. Isinya babi.');
const NO_PORK = say(['不好意思', '，', '我', '是', '穆斯林', '，', '不', '吃', '猪肉', '。'], "I'm sorry, I'm Muslim, I don't eat pork.", 'Maaf, saya Muslim, saya tidak makan babi.');
const FISH = say(['没关系', '！', '这', '个', '鱼', '是', '我', '妈妈', '特别', '给', '你', '做', '的', '。'], "No problem! Mum made this fish especially for you.", 'Tidak apa-apa! Ikan ini Ibu masak khusus untukmu.');
const LATE = say(['时间', '不', '早', '了', '，', '我', '该', '走', '了', '。'], "It's getting late, I should go.", 'Sudah malam, saya harus pulang.');
const STAY = say(['再', '坐', '一会儿', '吧', '！'], 'Stay a little longer!', 'Duduk sebentar lagi saja!');
const CLASS = say(['不', '了', '，', '明天', '还', '要', '上课', '。', '谢谢', '阿姨', '，', '菜', '太', '好吃', '了', '！'], "I'd better not, I have class tomorrow. Thank you, auntie, the food was wonderful!", 'Tidak usah, besok masih ada kelas. Terima kasih, Tante, masakannya enak sekali!');

/**
 * LIFE_FRIENDS_VISIT is the life line's home-visit scene: an invitation from Xiao Wang, a gift at the
 * door, changing shoes, the polite phrases of host and guest, turning down pork kindly and taking
 * leave. HSK 4, because the host and guest phrases (打扰, 客气, 麻烦) are HSK 4 words; no scene words.
 */
export const LIFE_FRIENDS_VISIT: Unit = {
  id: 'life-friends-visit',
  level: 4,
  title: { en: "Visit a friend's home", id: 'Bertamu ke rumah teman' },
  scene: {
    en: "Dinner at Xiao Wang's family home: arrive with a gift, be a good guest and say goodbye",
    id: 'Makan malam di rumah keluarga Xiao Wang: datang membawa oleh-oleh, menjadi tamu yang baik, lalu pamit',
  },
  goal: {
    en: "I can accept an invitation, be a polite guest, turn down food kindly and take my leave.",
    id: 'Saya bisa menerima undangan, menjadi tamu yang sopan, menolak makanan dengan halus, dan berpamitan.',
  },
  emblem: '客',
  lessons: [
    {
      id: 'life-friends-visit-l1',
      title: { en: 'Guest and host phrases', id: 'Ungkapan tamu dan tuan rumah' },
      teaches: [],
      exercises: [
        {
          kind: K.NewWord,
          word: '打扰',
          example: DISTURB,
        },
        {
          kind: K.NewWord,
          word: '客气',
          example: TOO_POLITE,
        },
        { kind: K.ChooseMeaning, word: '客气', options: ['客气', '打扰', '麻烦'] },
        {
          kind: K.NewWord,
          word: '麻烦',
          example: AUNTIE,
        },
        { kind: K.Listen, word: '麻烦', options: ['麻烦', '客气', '礼物'] },
        {
          kind: K.NewWord,
          word: '礼物',
          example: say(['第', '一', '次', '去', '朋友', '家', '，', '要', '带', '一', '个', '小', '礼物', '。'], "The first time you visit a friend's home, bring a small gift.", 'Pertama kali ke rumah teman, bawalah oleh-oleh kecil.'),
        },
        { kind: K.Match, words: ['打扰', '客气', '麻烦', '礼物', '阿姨'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Being a guest in a Chinese home', id: 'Bertamu di rumah orang Tiongkok' },
            body: {
              en: "Bring something small: fruit, tea or a snack from home is perfect; give it with both hands and say 一点儿小礼物. Hosts often protest (你太客气了) and may not open it in front of you. Many families take shoes off at the door and hand you slippers. Call your friend's parents 叔叔 and 阿姨. The host will keep filling your bowl; leaving a little food on the plate shows you are full.",
              id: 'Bawalah sesuatu yang kecil: buah, teh, atau camilan dari Indonesia sudah pas; berikan dengan dua tangan dan katakan 一点儿小礼物. Tuan rumah biasanya menolak basa-basi (你太客气了) dan mungkin tidak membukanya di depanmu. Banyak keluarga melepas sepatu di pintu dan memberimu sandal rumah. Panggil orang tua temanmu 叔叔 (Om) dan 阿姨 (Tante). Tuan rumah akan terus menambah makanan di mangkukmu; menyisakan sedikit makanan menandakan kamu sudah kenyang.',
            },
            example: TOO_POLITE,
          },
        },
      ],
    },
    {
      id: 'life-friends-visit-l2',
      title: { en: 'Read the invitation', id: 'Membaca undangan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: INVITE,
          question: say(['小', '王', '请', '我', '什么', '时候', '去', '？'], 'When does Xiao Wang invite me?', 'Kapan Xiao Wang mengundangku?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: INVITE,
          question: say(['小', '王', '家', '在', '哪儿', '？'], "Where is Xiao Wang's home?", 'Di mana rumah Xiao Wang?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: INVITE,
          question: say(['到', '了', '以后', '，', '我', '应该', '做', '什么', '？'], 'What should I do when I arrive?', 'Apa yang harus saya lakukan setelah sampai?'),
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['星期', '六', '你', '有', '时间', '吗', '？', '来', '我', '家', '吃', '饭', '吧', '。'], 'Are you free on Saturday? Come to my place for dinner.', 'Sabtu kamu ada waktu? Makan di rumahku yuk.'),
          options: [
            say(['好', '啊', '，', '谢谢', '你', '的', '邀请', '！'], 'Great, thanks for inviting me!', 'Asyik, terima kasih undangannya!'),
            say(['不', '客气', '。'], "You're welcome.", 'Sama-sama.'),
            say(['我', '家', '在', '五', '号', '楼', '。'], 'My home is in Building 5.', 'Rumahku di Gedung 5.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '应该', '带', '什么', '礼物', '？'], 'What gift should I bring?', 'Oleh-oleh apa yang sebaiknya kubawa?'),
          distractors: ['客气', '打扰'],
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['你', '什么', '都', '不用', '带', '，', '人', '来', '就', '好', '！'], "You don't need to bring anything, just come!", 'Tidak usah bawa apa-apa, datang saja!'),
          options: [
            say(['那', '我', '带', '一些', '印度尼西亚', '的', '茶', '吧', '。'], "Then I'll bring some Indonesian tea.", 'Kalau begitu aku bawa teh Indonesia saja.'),
            say(['对', '，', '我', '不', '带', '人', '。'], "Right, I won't bring anyone.", 'Iya, aku tidak bawa orang.'),
            say(['我', '不', '想', '去', '。'], "I don't want to go.", 'Aku tidak mau pergi.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-friends-visit-l3',
      title: { en: 'At the front door', id: 'Di depan pintu' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: COME_IN,
          options: [
            { reply: say(['我', '吃', '饱', '了', '。'], "I'm full.", 'Saya sudah kenyang.'), reaction: say(['你', '还', '没有', '吃', '呢', '！', '快', '进来', '。'], "You haven't eaten yet! Come in.", 'Kamu belum makan! Ayo masuk.') },
            { reply: DISTURB },
            { reply: say(['再见', '！'], 'Goodbye!', 'Sampai jumpa!'), reaction: say(['你', '刚', '来', '啊', '！', '请', '进', '。'], 'You just got here! Come in.', 'Kamu baru datang! Masuklah.') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(COME_IN), me(DISTURB)],
          prompt: TOO_POLITE,
          options: [
            { reply: say(['不', '用', '换', '，', '我', '的', '鞋', '很', '干净', '。'], 'No need, my shoes are clean.', 'Tidak usah, sepatuku bersih.'), reaction: say(['我们', '家', '都', '换', '鞋', '，', '这', '是', '你', '的', '。'], 'We all change shoes at home. These are yours.', 'Di rumah kami semua ganti sepatu. Ini punyamu.') },
            { reply: say(['对', '，', '我', '很', '客气', '。'], "Yes, I'm very polite.", 'Iya, saya sangat sopan.'), reaction: say(['来', '，', '先', '换', '鞋', '。'], 'Ha. Here, change your shoes first.', 'Ayo, ganti sepatu dulu.') },
            { reply: AUNTIE },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(TOO_POLITE), me(AUNTIE)],
          prompt: SIT,
          options: [
            { reply: THANKS },
            { reply: say(['我', '不', '喝', '茶', '，', '我', '要', '走', '了', '。'], "I don't drink tea, I'm leaving.", 'Saya tidak minum teh, saya mau pulang.'), reaction: say(['你', '才', '来', '！', '那', '喝', '杯', '水', '吧', '。'], 'You just arrived! Have some water then.', 'Kamu baru datang! Minum air saja kalau begitu.') },
            { reply: say(['茶', '多少', '钱', '？'], 'How much is the tea?', 'Tehnya berapa?'), reaction: say(['在', '我', '家', '不', '要', '钱', '！'], "It's free at my place!", 'Di rumahku gratis!') },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: DISTURB,
          distractors: ['客气', '麻烦'],
        },
        {
          kind: K.Speak,
          sentence: say(['阿姨', '好', '！', '麻烦', '您', '了', '！'], 'Hello, auntie! Sorry for the trouble!', 'Halo, Tante! Maaf merepotkan!'),
        },
      ],
    },
    {
      id: 'life-friends-visit-l4',
      title: { en: 'Challenge: dinner and goodbye', id: 'Tantangan: makan malam dan pamit' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: TRY_THIS,
          options: [
            { reply: say(['好', '，', '谢谢', '！'], 'OK, thank you!', 'Oke, terima kasih!'), reaction: say(['等', '一下', '，', '你', '吃', '猪肉', '吗', '？'], 'Wait, do you eat pork?', 'Sebentar, kamu makan babi?') },
            { reply: NO_PORK },
            { reply: say(['我', '不', '喜欢', '你', '妈妈', '做', '的', '菜', '。'], "I don't like your mum's cooking.", 'Aku tidak suka masakan ibumu.'), reaction: say(['啊', '？', '你', '还', '没有', '吃', '呢', '。'], "What? You haven't even tried it.", 'Hah? Kamu belum mencobanya.') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(TRY_THIS), me(NO_PORK)],
          prompt: FISH,
          options: [
            { reply: say(['鱼', '是', '猪肉', '吗', '？'], 'Is fish pork?', 'Ikan itu babi?'), reaction: say(['不', '是', '，', '你', '放心', '吃', '。'], "No, go ahead and eat.", 'Bukan, makan saja dengan tenang.') },
            { reply: say(['阿姨', '太', '客气', '了', '，', '谢谢', '您', '！'], "Auntie, you're too kind. Thank you!", 'Tante baik sekali, terima kasih!') },
            { reply: say(['我', '也', '不', '吃', '鱼', '。'], "I don't eat fish either.", 'Saya juga tidak makan ikan.'), reaction: say(['你', '不', '是', '说', '你', '喜欢', '吃', '鱼', '吗', '？'], "Didn't you say you like fish?", 'Bukannya kamu bilang suka ikan?') },
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['我', '妈妈', '说', '，', '你', '想', '吃', '什么', '就', '吃', '什么', '，', '别', '客气', '，', '吃', '饱', '了', '再', '走', '。'],
            'My mum says eat whatever you like, make yourself at home, and don’t leave until you are full.',
            'Kata ibuku, makan apa saja yang kamu mau, jangan sungkan, pulang kalau sudah kenyang.',
          ),
          question: { en: "What does Xiao Wang's mum want you to do?", id: 'Apa yang ibu Xiao Wang ingin kamu lakukan?' },
          options: [
            { en: 'Eat as much as you like and not be shy', id: 'Makan sepuasnya dan jangan sungkan' },
            { en: 'Help her in the kitchen', id: 'Membantunya di dapur' },
            { en: 'Go home early', id: 'Pulang lebih awal' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [me(LATE)],
          prompt: STAY,
          options: [
            { reply: say(['好', '，', '我', '再', '吃', '一些', '猪肉', '。'], "OK, I'll have some more pork.", 'Oke, saya makan babi lagi.'), reaction: say(['你', '不', '是', '不', '吃', '猪肉', '吗', '？'], "Don't you not eat pork?", 'Bukannya kamu tidak makan babi?') },
            { reply: say(['打扰', '了', '，', '我', '叫', '小', '王', '。'], "Excuse me, my name is Xiao Wang.", 'Permisi, nama saya Xiao Wang.'), reaction: say(['我', '才', '是', '小', '王', '！'], "I'm Xiao Wang!", 'Aku yang Xiao Wang!') },
            { reply: CLASS },
          ],
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['到', '家', '了', '吗', '？', '我', '妈妈', '说', '你', '很', '有', '礼貌', '，', '下', '次', '再', '来', '吃', '饭', '！'],
            'Are you home yet? My mum says you are very polite. Come to dinner again next time!',
            'Sudah sampai rumah? Kata ibuku kamu sopan sekali. Lain kali makan di sini lagi ya!',
          ),
          question: { en: 'What did Xiao Wang’s mum think of you?', id: 'Bagaimana pendapat ibu Xiao Wang tentangmu?' },
          options: [
            { en: 'You were very polite, and you are welcome again', id: 'Kamu sangat sopan, dan boleh datang lagi' },
            { en: 'You left too early', id: 'Kamu pulang terlalu cepat' },
            { en: 'You forgot your gift', id: 'Kamu lupa oleh-olehmu' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: LATE,
          distractors: ['礼物', '客气'],
        },
        {
          kind: K.Speak,
          sentence: say(['谢谢', '你们', '，', '今天', '打扰', '了', '！'], 'Thank you all, sorry to have intruded today!', 'Terima kasih semuanya, maaf sudah merepotkan hari ini!'),
        },
      ],
    },
  ],
};
