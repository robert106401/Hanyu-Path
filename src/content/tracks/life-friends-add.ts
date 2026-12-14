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

/** CHATS is a made-up chat list on the learner's phone, newest first, with the time of each message. */
const CHATS: Material = {
  kind: MaterialKind.Screen,
  title: say(['微信'], 'WeChat', 'WeChat'),
  rows: [
    { words: say(['小', '王', '，', '这', '是', '我', '的', '二维码', '。'], 'Xiao Wang: This is my QR code.', 'Xiao Wang: Ini kode QR-ku.'), side: '18:22' },
    { words: say(['小', '王', '，', '语音'], 'Xiao Wang: voice message', 'Xiao Wang: pesan suara'), side: '18:21' },
    { words: say(['小', '王', '，', '周末', '一起', '吃', '饭', '吧', '？'], 'Xiao Wang: Shall we eat together at the weekend?', 'Xiao Wang: Akhir pekan makan bareng, yuk?'), side: '18:20' },
    { words: say(['妈妈', '，', '你', '今天', '几', '点', '回', '家', '？'], 'Mum: What time are you coming home today?', 'Ibu: Hari ini pulang jam berapa?'), side: '17:05' },
  ],
};

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const ARE_YOU = say(['你好', '！', '你', '是', '印度尼西亚', '人', '吗', '？'], 'Hi! Are you Indonesian?', 'Halo! Kamu orang Indonesia?');
const YES_YOU = say(['对', '，', '我', '是', '印度尼西亚', '人', '。', '你', '呢', '？'], "Yes, I'm Indonesian. And you?", 'Iya, saya orang Indonesia. Kamu?');
const IM_WANG = say(
  ['我', '是', '中国', '人', '，', '我', '叫', '小', '王', '。', '你', '的', '汉语', '说', '得', '很', '好', '！'],
  "I'm Chinese, I'm Xiao Wang. Your Chinese is really good!",
  'Saya orang Tiongkok, nama saya Xiao Wang. Bahasa Mandarinmu bagus sekali!',
);
const MODEST = say(['哪里', '哪里', '，', '谢谢', '！'], 'Oh, not really. Thank you!', 'Ah, biasa saja. Terima kasih!');
const ADD_ME = say(['我们', '加', '个', '微信', '吧', '？'], 'Shall we add each other on WeChat?', 'Kita saling tambah di WeChat, yuk?');
const I_SCAN = say(['好', '啊', '！', '我', '扫', '你', '吧', '。'], "Sure! I'll scan your code.", 'Boleh! Aku yang pindai kodemu ya.');
const MY_CODE = say(['好', '，', '这', '是', '我', '的', '二维码', '。'], "OK, here's my QR code.", 'Oke, ini kode QR-ku.');
const ADDED = say(['加', '好', '了', '！', '周末', '一起', '吃', '饭', '吧', '？'], 'Added! Shall we eat together at the weekend?', 'Sudah ditambah! Akhir pekan makan bareng, yuk?');

/**
 * LIFE_FRIENDS_ADD is the life line's making-friends scene: small talk with a new Chinese friend,
 * swapping WeChat by QR code and understanding their messages. HSK 3 words plus three scene
 * words (微信, 二维码, 语音) the 2025 syllabus does not list.
 */
export const LIFE_FRIENDS_ADD: Unit = {
  id: 'life-friends-add',
  level: 3,
  title: { en: 'Add a new friend', id: 'Menambah teman baru' },
  scene: {
    en: 'At a language exchange: chat with a new friend, add each other on WeChat and make plans',
    id: 'Di acara tukar bahasa: mengobrol dengan teman baru, saling tambah di WeChat, dan membuat janji',
  },
  goal: {
    en: 'I can introduce myself, add a friend on WeChat and understand their messages.',
    id: 'Saya bisa memperkenalkan diri, menambah teman di WeChat, dan memahami pesannya.',
  },
  emblem: '友',
  lessons: [
    {
      id: 'life-friends-add-l1',
      title: { en: 'Phone words', id: 'Kata-kata ponsel' },
      teaches: ['微信', '二维码', '语音'],
      exercises: [
        {
          kind: K.NewWord,
          word: '微信',
          example: ADD_ME,
        },
        {
          kind: K.NewWord,
          word: '二维码',
          example: MY_CODE,
        },
        { kind: K.ChooseMeaning, word: '二维码', options: ['二维码', '微信', '手机'] },
        {
          kind: K.NewWord,
          word: '扫',
          example: I_SCAN,
        },
        {
          kind: K.NewWord,
          word: '语音',
          example: say(['小', '王', '发', '了', '一', '个', '语音', '。'], 'Xiao Wang sent a voice message.', 'Xiao Wang mengirim pesan suara.'),
        },
        { kind: K.Listen, word: '语音', options: ['语音', '微信', '二维码'] },
        { kind: K.Match, words: ['微信', '二维码', '语音', '手机', '朋友'] },
        { kind: K.ChooseHanzi, word: '微信', options: ['微信', '语音', '二维码'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Everyone swaps WeChat', id: 'Semua orang bertukar WeChat' },
            body: {
              en: 'In China people rarely swap phone numbers; they add each other on WeChat. One person shows their QR code and the other scans it: 我扫你 means "I scan your code". Voice messages are normal, even long ones, and people usually message before they call. Many Chinese friends do not use WhatsApp, so it helps to have WeChat ready.',
              id: 'Di Tiongkok orang jarang bertukar nomor telepon; mereka saling tambah di WeChat. Satu orang menunjukkan kode QR dan yang lain memindainya: 我扫你 artinya "aku pindai kodemu". Pesan suara itu biasa, bahkan yang panjang, dan orang biasanya mengirim pesan dulu sebelum menelepon. Banyak teman Tiongkok tidak memakai WhatsApp, jadi sebaiknya siapkan WeChat.',
            },
            example: I_SCAN,
          },
        },
      ],
    },
    {
      id: 'life-friends-add-l2',
      title: { en: 'Read your messages', id: 'Membaca pesanmu' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: CHATS,
          question: say(['哪', '个', '是', '语音', '？'], 'Which one is a voice message?', 'Yang mana pesan suara?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: CHATS,
          question: say(['小', '王', '周末', '想', '做', '什么', '？'], 'What does Xiao Wang want to do at the weekend?', 'Xiao Wang mau apa akhir pekan?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: ADD_ME,
          distractors: ['语音', '扫'],
        },
        {
          kind: K.Spot,
          material: CHATS,
          question: say(['哪', '个', '是', '妈妈', '发', '的', '？'], 'Which one did Mum send?', 'Yang mana dikirim Ibu?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: CHATS,
          question: say(['我', '想', '加', '小', '王', '，', '我', '应该', '看', '哪', '个', '？'], 'I want to add Xiao Wang. Which one should I open?', 'Saya mau menambah Xiao Wang. Yang mana harus saya buka?'),
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['你', '有', '微信', '吗', '？'], 'Do you have WeChat?', 'Kamu punya WeChat?'),
          options: [
            say(['有', '，', '我', '扫', '你', '吧', '。'], "Yes, I'll scan your code.", 'Punya, aku pindai kodemu ya.'),
            say(['我', '没有', '时间', '。'], "I don't have time.", 'Saya tidak punya waktu.'),
            say(['我', '是', '学生', '。'], "I'm a student.", 'Saya pelajar.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-friends-add-l3',
      title: { en: 'Meet Xiao Wang', id: 'Bertemu Xiao Wang' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: ARE_YOU,
          options: [
            { reply: say(['我', '不', '是', '老师', '。'], "I'm not a teacher.", 'Saya bukan guru.'), reaction: say(['我', '是', '问', '，', '你', '是', '哪', '国', '人', '？'], "I mean, which country are you from?", 'Maksudku, kamu dari negara mana?') },
            { reply: YES_YOU },
            { reply: say(['我', '很', '好', '。'], "I'm fine.", 'Saya baik.'), reaction: say(['你', '是', '印度尼西亚', '人', '吗', '？'], 'Are you Indonesian?', 'Kamu orang Indonesia?') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(ARE_YOU), me(YES_YOU)],
          prompt: IM_WANG,
          options: [
            { reply: MODEST },
            { reply: say(['对', '，', '我', '很', '好', '。'], "Yes, I'm great.", 'Iya, saya hebat.'), reaction: say(['我', '是', '说', '你', '的', '汉语', '很', '好', '。'], 'I mean your Chinese is good.', 'Maksudku, bahasa Mandarinmu bagus.') },
            { reply: say(['我', '叫', '小', '王', '。'], "I'm Xiao Wang.", 'Nama saya Xiao Wang.'), reaction: say(['我', '叫', '小', '王', '，', '你', '呢', '？'], "I'm Xiao Wang. And you?", 'Aku Xiao Wang. Kamu?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(IM_WANG), me(MODEST)],
          prompt: ADD_ME,
          options: [
            { reply: say(['我', '没有', '电话', '。'], "I don't have a phone number.", 'Saya tidak punya nomor telepon.'), reaction: say(['不', '用', '电话', '，', '我们', '加', '微信', '。'], "No number needed, we'll add on WeChat.", 'Tidak perlu nomor, kita tambah di WeChat.') },
            { reply: say(['我', '不', '喝', '可乐', '。'], "I don't drink cola.", 'Saya tidak minum kola.'), reaction: say(['我', '说', '的', '是', '微信', '！'], 'I said WeChat!', 'Aku bilang WeChat!') },
            { reply: I_SCAN },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(ADD_ME), me(I_SCAN)],
          prompt: MY_CODE,
          options: [
            { reply: ADDED },
            { reply: say(['这', '是', '我', '的', '护照', '。'], "Here's my passport.", 'Ini paspor saya.'), reaction: say(['不', '用', '护照', '，', '扫', '这', '个', '就', '好', '。'], 'No passport needed, just scan this.', 'Tidak perlu paspor, cukup pindai ini.') },
            { reply: say(['二维码', '多少', '钱', '？'], 'How much is the QR code?', 'Kode QR-nya berapa?'), reaction: say(['不', '要', '钱', '，', '你', '扫', '一', '下', '。'], "It's free, just scan it.", 'Gratis, pindai saja.') },
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: I_SCAN,
        },
      ],
    },
    {
      id: 'life-friends-add-l4',
      title: { en: 'Challenge: make a plan', id: 'Tantangan: membuat janji' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['我', '星期', '六', '下午', '有', '时间', '，', '我们', '在', '学校', '门口', '见', '吧', '。'],
            "I'm free on Saturday afternoon. Let's meet at the school gate.",
            'Aku ada waktu Sabtu sore. Kita ketemu di depan gerbang sekolah ya.',
          ),
          question: { en: 'When and where does Xiao Wang want to meet?', id: 'Kapan dan di mana Xiao Wang mau bertemu?' },
          options: [
            { en: 'Saturday afternoon, at the school gate', id: 'Sabtu sore, di gerbang sekolah' },
            { en: 'Saturday morning, at a restaurant', id: 'Sabtu pagi, di restoran' },
            { en: 'Sunday afternoon, at the metro station', id: 'Minggu sore, di stasiun MRT' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: say(['你', '想', '吃', '什么', '？', '我', '知道', '一', '个', '很', '好吃', '的', '饭馆', '。'], "What would you like to eat? I know a really good restaurant.", 'Kamu mau makan apa? Aku tahu restoran yang enak sekali.'),
          options: [
            { reply: say(['好', '啊', '！', '我', '不', '吃', '猪肉', '，', '有', '清真', '的', '吗', '？'], "Great! I don't eat pork. Is there a halal one?", 'Asyik! Aku tidak makan babi, ada yang halal?') },
            { reply: say(['我', '星期', '六', '下午', '。'], 'Me Saturday afternoon.', 'Aku Sabtu sore.'), reaction: say(['对', '，', '星期', '六', '。', '你', '想', '吃', '什么', '？'], 'Right, Saturday. What would you like to eat?', 'Iya, Sabtu. Kamu mau makan apa?') },
            { reply: say(['我', '不', '认识', '你', '。'], "I don't know you.", 'Aku tidak kenal kamu.'), reaction: say(['我', '是', '小', '王', '啊', '！'], "It's me, Xiao Wang!", 'Ini aku, Xiao Wang!') },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['有', '！', '学校', '旁边', '有', '一', '个', '清真', '饭馆', '，', '牛肉', '面', '很', '好吃', '。'],
            'Yes! There is a halal restaurant next to the school; the beef noodles are great.',
            'Ada! Di sebelah sekolah ada restoran halal, mi daging sapinya enak sekali.',
          ),
          question: { en: 'What does Xiao Wang suggest?', id: 'Apa usul Xiao Wang?' },
          options: [
            { en: 'A halal restaurant next to the school', id: 'Restoran halal di sebelah sekolah' },
            { en: 'Cooking at home', id: 'Masak di rumah' },
            { en: 'A noodle shop at the airport', id: 'Warung mi di bandara' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我们', '在', '学校', '门口', '见', '吧', '。'], "Let's meet at the school gate.", 'Kita ketemu di gerbang sekolah ya.'),
          distractors: ['语音', '微信'],
        },
        {
          kind: K.Spot,
          material: CHATS,
          question: say(['小', '王', '几', '点', '发', '了', '语音', '？'], 'What time did Xiao Wang send the voice message?', 'Jam berapa Xiao Wang mengirim pesan suara?'),
          answer: 1,
        },
        {
          kind: K.Speak,
          sentence: say(['好', '啊', '！', '星期', '六', '下午', '见', '！'], 'Great! See you Saturday afternoon!', 'Asyik! Sampai jumpa Sabtu sore!'),
        },
      ],
    },
  ],
};
