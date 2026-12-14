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

/** PRICES is the made-up price board above the drinks fridge of a small corner shop; prices in yuan. */
const PRICES: Material = {
  kind: MaterialKind.Menu,
  title: say(['超市'], 'Mini market', 'Minimarket'),
  rows: [
    { words: say(['水'], 'Water', 'Air mineral'), side: '¥2' },
    { words: say(['面包'], 'Bread', 'Roti'), side: '¥6' },
    { words: say(['牛奶'], 'Milk', 'Susu'), side: '¥5' },
    { words: say(['苹果'], 'Apple', 'Apel'), side: '¥4' },
    { words: say(['茶'], 'Tea', 'Teh'), side: '¥7' },
  ],
};

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const HELLO = say(['你好', '！'], 'Hello!', 'Halo!');
const ORDER = say(
  ['你好', '，', '一', '瓶', '水', '，', '一', '个', '面包', '。'],
  'Hi, a bottle of water and a bread, please.',
  'Halo, satu botol air dan satu roti.',
);
const HEAT = say(['面包', '要', '热', '一下', '吗', '？'], 'Shall I heat the bread up?', 'Rotinya mau dihangatkan?');
const NO_HEAT = say(['不', '要', '，', '谢谢', '。'], 'No, thanks.', 'Tidak usah, terima kasih.');
const PRICE = say(['八', '块', '钱', '。'], 'Eight yuan.', 'Delapan yuan.');
const PAY = say(['给', '你', '十', '块', '。'], "Here's ten.", 'Ini sepuluh yuan.');
const CHANGE = say(['找', '你', '两', '块', '。', '谢谢', '！'], "Here's two yuan change. Thank you!", 'Ini kembaliannya dua yuan. Terima kasih!');

/**
 * LIFE_SHOP_STORE is the shopping district's first scene: picking up water and bread at a corner
 * shop, reading the price board, paying in cash and taking change. HSK 1 words only, plus one
 * scene word (瓶, the measure word for bottles, which the 2025 syllabus does not list). Bags are
 * left to the culture note because 袋/袋子 are HSK 4. The learner plays themself.
 */
export const LIFE_SHOP_STORE: Unit = {
  id: 'life-shop-store',
  level: 1,
  title: { en: 'At the convenience store', id: 'Di minimarket' },
  scene: {
    en: 'At a corner shop: read the prices, ask for water and bread, pay in cash and take your change',
    id: 'Di toko kecil: membaca harga, meminta air dan roti, membayar tunai, dan menerima kembalian',
  },
  goal: {
    en: 'I can buy everyday things in a shop, ask how much they cost and pay in cash.',
    id: 'Saya bisa membeli barang sehari-hari di toko, menanyakan harganya, dan membayar tunai.',
  },
  emblem: '买',
  lessons: [
    {
      id: 'life-shop-store-l1',
      title: { en: 'A bottle of water', id: 'Sebotol air' },
      teaches: ['瓶'],
      exercises: [
        {
          kind: K.NewWord,
          word: '瓶',
          example: say(['我', '要', '一', '瓶', '水', '。'], "I'd like a bottle of water.", 'Saya mau sebotol air.'),
        },
        { kind: K.ChooseMeaning, word: '瓶', options: ['瓶', '杯', '本'] },
        { kind: K.Listen, word: '瓶', options: ['瓶', '杯', '本'] },
        { kind: K.Match, words: ['水', '面包', '牛奶', '苹果', '茶'] },
        {
          kind: K.Build,
          sentence: say(['我', '要', '两', '瓶', '牛奶', '。'], "I'd like two bottles of milk.", 'Saya mau dua botol susu.'),
          distractors: ['本', '吃'],
        },
        { kind: K.ChooseHanzi, word: '瓶', options: ['瓶', '杯', '本'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'The corner shop', id: 'Toko di sudut jalan' },
            body: {
              en: 'Small shops and 24-hour convenience stores are on almost every street in Chinese cities. Take what you need to the counter; the cashier says the price and may ask if you want a bag. Bags are not free (a few jiao), so bring your own or just shake your head. Most people pay by phone, which you will learn later on this line, but cash is still accepted, and the cashier gives change.',
              id: 'Toko kecil dan minimarket 24 jam ada di hampir setiap jalan di kota-kota Tiongkok. Bawa barang ke kasir; kasir menyebut harganya dan mungkin bertanya apakah kamu perlu kantong. Kantong tidak gratis (beberapa jiao), jadi bawa sendiri atau cukup geleng kepala. Kebanyakan orang membayar lewat ponsel, yang akan kamu pelajari nanti di jalur ini, tetapi uang tunai tetap diterima dan kasir memberi kembalian.',
            },
            example: say(['一', '瓶', '水', '多少', '钱', '？'], 'How much is a bottle of water?', 'Sebotol air berapa?'),
          },
        },
      ],
    },
    {
      id: 'life-shop-store-l2',
      title: { en: 'The price board', id: 'Papan harga' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PRICES,
          question: say(['一', '瓶', '水', '多少', '钱', '？'], 'How much is a bottle of water?', 'Sebotol air berapa?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: PRICES,
          question: say(['哪个', '是', '五', '块', '钱', '？'], 'Which one is five yuan?', 'Yang mana lima yuan?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['一', '个', '面包', '多少', '钱', '？'], 'How much is a bread?', 'Satu roti berapa?'),
          distractors: ['瓶', '几'],
        },
        {
          kind: K.Spot,
          material: PRICES,
          question: say(['我', '想', '吃', '东西', '，', '不', '想', '吃', '苹果', '。', '我', '买', '什么', '？'], "I want something to eat, but not an apple. What do I buy?", 'Saya mau makan sesuatu, tapi bukan apel. Saya beli apa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: PRICES,
          question: say(['我', '有', '四', '块', '钱', '，', '想', '吃', '东西', '。', '我', '买', '什么', '？'], "I have four yuan and want something to eat. What do I buy?", 'Saya punya empat yuan dan mau makan sesuatu. Saya beli apa?'),
          answer: 3,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['你好', '！', '你', '要', '什么', '？'], 'Hello! What would you like?', 'Halo! Mau apa?'),
          options: [
            say(['两', '瓶', '水', '，', '谢谢', '。'], 'Two bottles of water, thanks.', 'Dua botol air, terima kasih.'),
            say(['我', '是', '学生', '。'], "I'm a student.", 'Saya pelajar.'),
            say(['不客气', '！'], "You're welcome!", 'Sama-sama!'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-shop-store-l3',
      title: { en: 'Pay and take your change', id: 'Bayar dan terima kembalian' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: HELLO,
          options: [
            { reply: say(['我', '要', '一', '本', '书', '。'], "I'd like a book.", 'Saya mau satu buku.'), reaction: say(['对不起', '，', '这儿', '没有', '书', '。'], "Sorry, we don't have books here.", 'Maaf, di sini tidak ada buku.') },
            { reply: say(['再见', '！'], 'Goodbye!', 'Sampai jumpa!'), reaction: say(['你', '要', '什么', '？'], 'What would you like?', 'Mau apa?') },
            { reply: ORDER },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(HELLO), me(ORDER)],
          prompt: HEAT,
          options: [
            { reply: NO_HEAT },
            { reply: say(['我', '不', '喝', '茶', '。'], "I don't drink tea.", 'Saya tidak minum teh.'), reaction: say(['我', '是', '说', '面包', '，', '要', '热', '一下', '吗', '？'], 'I mean the bread. Shall I heat it up?', 'Maksud saya rotinya. Mau dihangatkan?') },
            { reply: say(['八', '块', '钱', '。'], 'Eight yuan.', 'Delapan yuan.'), reaction: say(['我', '是', '问', '面包', '要', '不', '要', '热', '一下', '。'], "I'm asking whether you want the bread heated.", 'Saya tanya rotinya mau dihangatkan atau tidak.') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(HEAT), me(NO_HEAT)],
          prompt: PRICE,
          options: [
            { reply: say(['太', '好', '了', '！'], 'Great!', 'Bagus!'), reaction: say(['八', '块', '钱', '，', '谢谢', '。'], 'Eight yuan, please.', 'Delapan yuan, terima kasih.') },
            { reply: PAY },
            { reply: say(['我', '要', '八', '个', '面包', '。'], "I'd like eight breads.", 'Saya mau delapan roti.'), reaction: say(['八', '个', '？', '你', '要', '一', '个', '面包', '吧', '？'], 'Eight? You wanted one bread, right?', 'Delapan? Kamu mau satu roti, kan?') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(PRICE), me(PAY)],
          prompt: CHANGE,
          options: [
            { reply: say(['我', '要', '热', '一下', '。'], 'I want it heated.', 'Saya mau dihangatkan.'), reaction: say(['你', '说', '不', '要', '热', '。', '现在', '要', '热', '吗', '？'], "You said no heating. Do you want it heated now?", 'Tadi kamu bilang tidak usah. Sekarang mau dihangatkan?') },
            { reply: say(['多少', '钱', '？'], 'How much?', 'Berapa?'), reaction: say(['八', '块', '，', '找', '你', '两', '块', '。'], 'Eight, and two back to you.', 'Delapan, kembalian dua.') },
            { reply: say(['谢谢', '，', '再见', '！'], 'Thanks, bye!', 'Terima kasih, sampai jumpa!') },
          ],
          answer: 2,
        },
        {
          kind: K.Speak,
          sentence: ORDER,
        },
      ],
    },
    {
      id: 'life-shop-store-l4',
      title: { en: 'Challenge: shopping for a friend', id: 'Tantangan: belanja untuk teman' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['你', '在', '超市', '吗', '？', '我', '要', '三', '瓶', '水', '和', '一', '个', '苹果', '。', '谢谢', '！'],
            "Are you at the shop? I'd like three bottles of water and an apple. Thanks!",
            'Kamu di minimarket? Aku mau tiga botol air dan satu apel. Terima kasih!',
          ),
          question: { en: 'What does your friend want?', id: 'Temanmu mau apa?' },
          options: [
            { en: 'Three bottles of water and an apple', id: 'Tiga botol air dan satu apel' },
            { en: 'Two bottles of milk and some bread', id: 'Dua botol susu dan roti' },
            { en: 'One bottle of water and three apples', id: 'Satu botol air dan tiga apel' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: PRICES,
          question: say(['朋友', '也', '要', '苹果', '。', '苹果', '多少', '钱', '？'], 'Your friend wants an apple too. How much is an apple?', 'Temanmu juga mau apel. Apel berapa?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['水', '六', '块', '，', '苹果', '四', '块', '，', '十', '块', '钱', '。', '找', '你', '十', '块', '。'],
            'Water six, apple four: ten yuan. Ten back to you.',
            'Air enam, apel empat: sepuluh yuan. Kembalian sepuluh.',
          ),
          question: { en: 'You paid with a twenty. What happened?', id: 'Kamu bayar dengan dua puluh. Apa yang terjadi?' },
          options: [
            { en: 'It came to ten yuan; you get ten back.', id: 'Totalnya sepuluh yuan; kamu dapat kembalian sepuluh.' },
            { en: 'It came to twenty yuan; no change.', id: 'Totalnya dua puluh yuan; tidak ada kembalian.' },
            { en: 'The apples are sold out.', id: 'Apelnya habis.' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你', '要', '几', '瓶', '水', '？'], 'How many bottles of water?', 'Mau berapa botol air?'),
          options: [
            { reply: say(['三', '瓶', '水', '，', '一', '个', '苹果', '。'], 'Three bottles of water and an apple.', 'Tiga botol air dan satu apel.') },
            { reply: say(['三', '块', '钱', '。'], 'Three yuan.', 'Tiga yuan.'), reaction: say(['不', '是', '多少', '钱', '，', '是', '几', '瓶', '？'], 'Not how much: how many bottles?', 'Bukan berapa harganya, tapi berapa botol?') },
            { reply: say(['我', '不', '喝', '水', '。'], "I don't drink water.", 'Saya tidak minum air.'), reaction: say(['那', '你', '要', '什么', '？'], 'Then what would you like?', 'Lalu kamu mau apa?') },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '买', '三', '瓶', '水', '和', '一', '个', '苹果', '。'], "I'm buying three bottles of water and an apple.", 'Saya beli tiga botol air dan satu apel.'),
          distractors: ['杯', '本'],
        },
        {
          kind: K.Speak,
          sentence: say(['一', '瓶', '水', '多少', '钱', '？'], 'How much is a bottle of water?', 'Sebotol air berapa?'),
        },
      ],
    },
  ],
};
