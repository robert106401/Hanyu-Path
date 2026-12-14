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

/** MENU is the board of a small made-up diner; prices are in yuan. */
const MENU: Material = {
  kind: MaterialKind.Menu,
  title: say(['小', '饭店'], 'Little Diner', 'Rumah Makan Kecil'),
  rows: [
    { words: say(['鸡蛋', '炒饭'], 'Egg fried rice', 'Nasi goreng telur'), side: '¥15' },
    { words: say(['饺子'], 'Dumplings', 'Pangsit'), side: '¥20' },
    { words: say(['包子'], 'Steamed bun', 'Bakpao'), side: '¥3' },
    { words: say(['茶'], 'Tea', 'Teh'), side: '¥5' },
    { words: say(['可乐'], 'Cola', 'Kola'), side: '¥6' },
  ],
};

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const HOW_MANY = say(['你好', '！', '几', '个', '人', '？'], 'Hello! How many people?', 'Halo! Berapa orang?');
const TWO = say(['两', '个', '人', '。'], 'Two people.', 'Dua orang.');
const WHAT_EAT = say(['请', '坐', '。', '你们', '吃', '什么', '？'], 'Please sit down. What will you eat?', 'Silakan duduk. Mau makan apa?');
const ORDER_FOOD = say(
  ['一', '个', '鸡蛋', '炒饭', '，', '一', '个', '饺子', '。'],
  'One egg fried rice and one dumplings.',
  'Satu nasi goreng telur, satu pangsit.',
);
const WHAT_DRINK = say(['你们', '喝', '什么', '？'], 'What will you drink?', 'Mau minum apa?');
const ORDER_DRINK = say(['一', '杯', '可乐', '，', '一', '杯', '茶', '。'], 'One cola and one tea.', 'Satu kola, satu teh.');
const BILL = say(['你好', '，', '买单', '！'], 'Excuse me, the bill please!', 'Permisi, minta bon!');
const TOTAL = say(['四', '十', '六', '块', '。'], 'Forty-six yuan.', 'Empat puluh enam yuan.');
const WHAT = say(['什么', '？', '几', '个', '人', '？'], 'Sorry? How many people?', 'Apa? Berapa orang?');

/**
 * LIFE_EAT_MENU is the life line's first scene: reading a small menu, ordering food and drinks
 * for two and asking for the bill. HSK 1 words only, plus three scene words (炒饭, 可乐, 买单)
 * that the 2025 syllabus does not list. The learner plays themself. All text is original.
 */
export const LIFE_EAT_MENU: Unit = {
  id: 'life-eat-menu',
  level: 1,
  title: { en: 'Order from a menu', id: 'Memesan dari menu' },
  scene: {
    en: 'At a small diner: read the menu, order for two and pay the bill',
    id: 'Di rumah makan kecil: membaca menu, memesan untuk dua orang, dan membayar',
  },
  goal: {
    en: 'I can order food and drinks from a menu and ask for the bill.',
    id: 'Saya bisa memesan makanan dan minuman dari menu dan meminta bon.',
  },
  emblem: '菜',
  lessons: [
    {
      id: 'life-eat-menu-l1',
      title: { en: 'Diner words', id: 'Kata-kata di rumah makan' },
      teaches: ['炒饭', '可乐', '买单'],
      exercises: [
        {
          kind: K.NewWord,
          word: '炒饭',
          example: say(['我', '要', '一', '个', '鸡蛋', '炒饭', '。'], "I'd like an egg fried rice.", 'Saya mau satu nasi goreng telur.'),
        },
        {
          kind: K.NewWord,
          word: '可乐',
          example: say(['我', '想', '喝', '可乐', '。'], "I'd like to drink cola.", 'Saya mau minum kola.'),
        },
        { kind: K.ChooseMeaning, word: '可乐', options: ['可乐', '茶', '牛奶'] },
        { kind: K.Listen, word: '炒饭', options: ['炒饭', '米饭', '饺子'] },
        {
          kind: K.NewWord,
          word: '买单',
          example: BILL,
        },
        { kind: K.Match, words: ['炒饭', '可乐', '米饭', '饺子', '茶'] },
        { kind: K.ChooseHanzi, word: '买单', options: ['买单', '炒饭', '可乐'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Calling the waiter is normal', id: 'Memanggil pelayan itu biasa' },
            body: {
              en: 'In most Chinese restaurants nobody comes to check on you. Raise your hand and call out 你好 when you want to order or pay; it is not rude. Say 买单 for the bill. Many places also have a QR code on the table for ordering and paying by phone. Dishes are usually shared, so order one of each for the table.',
              id: 'Di kebanyakan restoran Tiongkok, pelayan jarang datang menanyakan. Angkat tangan dan panggil 你好 saat mau memesan atau membayar; itu tidak kasar. Ucapkan 买单 untuk minta bon. Banyak tempat juga punya kode QR di meja untuk memesan dan membayar lewat ponsel. Hidangan biasanya dimakan bersama, jadi pesan satu porsi per jenis untuk satu meja.',
            },
            example: BILL,
          },
        },
      ],
    },
    {
      id: 'life-eat-menu-l2',
      title: { en: 'Prices on the board', id: 'Harga di papan menu' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: MENU,
          question: say(['哪个', '是', '十', '五', '块', '？'], 'Which one is fifteen yuan?', 'Yang mana lima belas yuan?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: MENU,
          question: say(['我', '有', '四', '块', '钱', '。', '我', '能', '吃', '什么', '？'], 'I have four yuan. What can I eat?', 'Saya punya empat yuan. Saya bisa makan apa?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: ORDER_FOOD,
          distractors: ['杯', '喝'],
        },
        {
          kind: K.Spot,
          material: MENU,
          question: say(['我', '不', '喝', '茶', '。', '我', '喝', '什么', '？'], "I don't drink tea. What do I drink?", 'Saya tidak minum teh. Saya minum apa?'),
          answer: 4,
        },
        {
          kind: K.Respond,
          speaker: Character.Waiter,
          prompt: WHAT_DRINK,
          options: [
            say(['一', '杯', '茶', '，', '谢谢', '。'], 'A cup of tea, thank you.', 'Satu gelas teh, terima kasih.'),
            say(['我', '是', '中国', '人', '。'], "I'm Chinese.", 'Saya orang Tiongkok.'),
            say(['你好', '，', '买单', '！'], 'Excuse me, the bill please!', 'Permisi, minta bon!'),
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: MENU,
          question: say(['饺子', '多少', '钱', '？'], 'How much are the dumplings?', 'Pangsitnya berapa?'),
          answer: 1,
        },
      ],
    },
    {
      id: 'life-eat-menu-l3',
      title: { en: 'Order for two', id: 'Memesan untuk dua orang' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Waiter,
          history: [],
          prompt: HOW_MANY,
          options: [
            { reply: TWO },
            { reply: say(['二', '十', '块', '。'], 'Twenty yuan.', 'Dua puluh yuan.'), reaction: WHAT },
            { reply: say(['我', '不', '喝', '茶', '。'], "I don't drink tea.", 'Saya tidak minum teh.'), reaction: WHAT },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Waiter,
          history: [they(HOW_MANY), me(TWO)],
          prompt: WHAT_EAT,
          options: [
            { reply: say(['谢谢', '，', '不客气', '。'], 'Thanks, you are welcome.', 'Terima kasih, sama-sama.'), reaction: WHAT_EAT },
            { reply: ORDER_FOOD },
            { reply: say(['我们', '两', '个', '人', '。'], 'There are two of us.', 'Kami berdua.'), reaction: say(['对', '。', '你们', '吃', '什么', '？'], 'Yes. What will you eat?', 'Ya. Mau makan apa?') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Waiter,
          history: [they(WHAT_EAT), me(ORDER_FOOD)],
          prompt: WHAT_DRINK,
          options: [
            { reply: say(['很', '好吃', '。'], "It's delicious.", 'Enak sekali.'), reaction: say(['你们', '想', '喝', '什么', '？'], 'What would you like to drink?', 'Mau minum apa?') },
            { reply: say(['不', '要', '炒饭', '。'], 'No fried rice.', 'Tidak mau nasi goreng.'), reaction: say(['炒饭', '不', '要', '了', '？'], 'No fried rice after all?', 'Nasi gorengnya tidak jadi?') },
            { reply: ORDER_DRINK },
          ],
          answer: 2,
        },
        {
          kind: K.Speak,
          sentence: BILL,
        },
        {
          kind: K.Chat,
          speaker: Character.Waiter,
          history: [me(BILL)],
          prompt: TOTAL,
          options: [
            { reply: say(['好', '，', '谢谢', '！'], 'OK, thank you!', 'Oke, terima kasih!') },
            { reply: say(['我', '要', '米饭', '。'], "I'd like rice.", 'Saya mau nasi.'), reaction: say(['你们', '还', '要', '米饭', '吗', '？'], 'You want rice as well?', 'Mau tambah nasi juga?') },
            { reply: say(['几', '个', '人', '？'], 'How many people?', 'Berapa orang?'), reaction: say(['四', '十', '六', '块', '钱', '。'], 'Forty-six yuan.', 'Empat puluh enam yuan.') },
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-eat-menu-l4',
      title: { en: 'Challenge: dinner for two', id: 'Tantangan: makan berdua' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['我', '想', '吃', '饺子', '，', '不', '想', '吃', '米饭', '。', '我', '喝', '茶', '。'],
            "I'd like dumplings, not rice. I'll drink tea.",
            'Aku mau pangsit, tidak mau nasi. Aku minum teh.',
          ),
          question: { en: 'Your friend is running late. What should you order for them?', id: 'Temanmu terlambat. Apa yang harus kamu pesan untuknya?' },
          options: [
            { en: 'Dumplings and tea', id: 'Pangsit dan teh' },
            { en: 'Rice and tea', id: 'Nasi dan teh' },
            { en: 'Dumplings and cola', id: 'Pangsit dan kola' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Waiter,
          audio: say(['对不起', '，', '现在', '没有', '饺子', '了', '。'], 'Sorry, there are no dumplings left now.', 'Maaf, sekarang pangsitnya sudah habis.'),
          question: { en: 'What does the waiter tell you?', id: 'Apa kata pelayan?' },
          options: [
            { en: 'The dumplings are sold out.', id: 'Pangsitnya habis.' },
            { en: 'The dumplings are very good.', id: 'Pangsitnya enak sekali.' },
            { en: 'The dumplings cost twenty yuan.', id: 'Pangsitnya dua puluh yuan.' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: MENU,
          question: say(['没有', '饺子', '了', '。', '我', '朋友', '吃', '包子', '。', '包子', '多少', '钱', '？'], "No dumplings left. My friend will have steamed buns. How much is a bun?", 'Pangsit habis. Temanku makan bakpao. Bakpaonya berapa?'),
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Waiter,
          history: [],
          prompt: say(['你们', '还', '要', '什么', '？'], 'What else would you like?', 'Mau pesan apa lagi?'),
          options: [
            { reply: say(['我们', '要', '饺子', '。'], "We'd like dumplings.", 'Kami mau pangsit.'), reaction: say(['对不起', '，', '没有', '饺子', '了', '。'], 'Sorry, there are no dumplings left.', 'Maaf, pangsitnya habis.') },
            { reply: say(['三', '个', '包子', '，', '一', '杯', '茶', '。'], 'Three steamed buns and a cup of tea.', 'Tiga bakpao dan satu gelas teh.') },
            { reply: say(['太', '贵', '了', '！'], "That's too expensive!", 'Mahal sekali!'), reaction: say(['包子', '不', '贵', '，', '三', '块', '一', '个', '。'], 'Buns are not expensive, three yuan each.', 'Bakpao tidak mahal, tiga yuan satu.') },
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['我们', '不', '要', '米饭', '。'], "We don't want rice.", 'Kami tidak mau nasi.'),
          distractors: ['喝', '杯'],
        },
        {
          kind: K.Speak,
          sentence: say(['三', '个', '包子', '，', '一', '杯', '茶', '。'], 'Three steamed buns and a cup of tea.', 'Tiga bakpao dan satu gelas teh.'),
        },
      ],
    },
  ],
};
