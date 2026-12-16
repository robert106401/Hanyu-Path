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

/** BOARD is the made-up drink board of a small tea shop; prices are in yuan for a large cup. */
const BOARD: Material = {
  kind: MaterialKind.Menu,
  title: say(['奶茶'], 'Milk tea', 'Teh susu'),
  rows: [
    { words: say(['椰果', '奶茶'], 'Coconut-jelly milk tea', 'Teh susu nata de coco'), side: '¥12' },
    { words: say(['布丁', '奶茶'], 'Pudding milk tea', 'Teh susu puding'), side: '¥13' },
    { words: say(['绿茶'], 'Green tea', 'Teh hijau'), side: '¥10' },
    { words: say(['牛奶', '咖啡'], 'Milk coffee', 'Kopi susu'), side: '¥16' },
  ],
};

/** OPTIONS is the sugar and ice card stuck beside the till. */
const OPTIONS: Material = {
  kind: MaterialKind.Notice,
  title: say(['糖', '和', '冰'], 'Sugar and ice', 'Gula dan es'),
  rows: [
    { words: say(['少', '糖'], 'Less sugar', 'Kurang gula') },
    { words: say(['不', '要', '糖'], 'No sugar', 'Tanpa gula') },
    { words: say(['少', '冰'], 'Less ice', 'Sedikit es') },
    { words: say(['去', '冰'], 'No ice', 'Tanpa es') },
    { words: say(['热', '的'], 'Hot', 'Panas') },
  ],
};

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const WHAT = say(['你好', '！', '想', '喝', '什么', '？'], 'Hi! What would you like to drink?', 'Halo! Mau minum apa?');
const ONE_BOBA = say(['一', '杯', '椰果', '奶茶', '。'], 'One coconut-jelly milk tea.', 'Satu teh susu nata de coco.');
const SIZE = say(['大', '杯', '还是', '中', '杯', '？'], 'Large or medium?', 'Gelas besar atau sedang?');
const LARGE = say(['大', '杯', '，', '谢谢', '。'], 'Large, thanks.', 'Yang besar, terima kasih.');
const SUGAR = say(['糖', '要', '多少', '？'], 'How much sugar?', 'Gulanya berapa banyak?');
const LESS_SUGAR = say(['少', '糖', '，', '不', '要', '太', '甜', '。'], "Less sugar, not too sweet.", 'Kurang gula, jangan terlalu manis.');
const ICE = say(['要', '冰', '吗', '？'], 'Do you want ice?', 'Pakai es?');
const ROOM = say(['去', '冰', '，', '谢谢', '。'], 'No ice, thanks.', 'Tanpa es, terima kasih.');
const NOT_UNDERSTOOD = say(['对不起', '，', '我', '不', '明白', '。'], "Sorry, I don't understand.", 'Maaf, saya tidak mengerti.');

/**
 * LIFE_EAT_TEA is ordering a milk tea the way you like it: size, sugar, ice and toppings,
 * and what to do when something is sold out. The learner plays themself. 冰, 糖 and 甜 are
 * HSK 3 words, so the scene is HSK 3; 椰果 and 布丁 are scene words; 珍珠 (boba) is an HSK 6 word, so the shop here sells coconut jelly and pudding. All text is original.
 */
export const LIFE_EAT_TEA: Unit = {
  id: 'life-eat-tea',
  level: 3,
  title: { en: 'Milk tea, less sugar', id: 'Teh susu, kurang gula' },
  scene: {
    en: 'At a tea shop: read the drink board, choose a size, sugar and ice, and change your order when something runs out',
    id: 'Di kedai teh: membaca papan minuman, memilih ukuran, gula dan es, lalu mengganti pesanan kalau ada yang habis',
  },
  goal: {
    en: 'I can order a milk tea with the size, sugar and ice I want.',
    id: 'Saya bisa memesan teh susu dengan ukuran, gula, dan es yang saya mau.',
  },
  emblem: '茶',
  lessons: [
    {
      id: 'life-eat-tea-l1',
      title: { en: 'Tea shop words', id: 'Kata-kata kedai teh' },
      teaches: ['椰果', '布丁'],
      exercises: [
        {
          kind: K.NewWord,
          word: '奶茶',
          example: say(['我', '想', '喝', '奶茶', '。'], "I'd like a milk tea.", 'Saya mau minum teh susu.'),
        },
        {
          kind: K.NewWord,
          word: '椰果',
          example: say(['我', '要', '一', '杯', '椰果', '奶茶', '。'], "I'll have a coconut-jelly milk tea.", 'Saya pesan satu teh susu nata de coco.'),
        },
        { kind: K.ChooseMeaning, word: '椰果', options: ['椰果', '冰', '糖'] },
        {
          kind: K.NewWord,
          word: '冰',
          example: say(['少', '冰', '，', '谢谢', '。'], 'Less ice, thanks.', 'Sedikit es saja, terima kasih.'),
        },
        {
          kind: K.NewWord,
          word: '布丁',
          example: say(['我', '要', '一', '杯', '布丁', '奶茶', '。'], "I'll have a pudding milk tea.", 'Saya pesan satu teh susu puding.'),
        },
        { kind: K.Listen, word: '布丁', options: ['布丁', '椰果', '奶茶'] },
        { kind: K.Match, words: ['奶茶', '椰果', '冰', '糖', '可乐'] },
        { kind: K.ChooseHanzi, word: '椰果', options: ['椰果', '布丁', '奶茶'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Your tea, your way', id: 'Teh sesuai selera' },
            body: {
              en: 'Chinese tea shops make every cup to order, and staff will ask about size, sugar and ice before you pay. Normal sugar is very sweet, so many people say 少糖 or 半糖 (half sugar). 少冰 means less ice, 去冰 means no ice, and 常温 means no ice and not hot. Toppings are added for a yuan or two: 椰果 (nata de coco) and 布丁 (pudding) are the usual ones besides boba. Many shops also take orders on a screen or phone, with the same choices.',
              id: 'Kedai teh di Tiongkok membuat setiap gelas sesuai pesanan, dan pegawai akan menanyakan ukuran, gula, dan es sebelum kamu membayar. Gula normal sangat manis, jadi banyak orang bilang 少糖 atau 半糖 (setengah gula). 少冰 berarti sedikit es, 去冰 berarti tanpa es, dan 常温 berarti tanpa es dan tidak panas. Topping ditambah satu atau dua yuan: 椰果 (nata de coco) dan 布丁 (puding) yang paling umum selain boba. Banyak kedai juga menerima pesanan lewat layar atau ponsel, dengan pilihan yang sama.',
            },
            example: say(['少', '糖', '少', '冰', '，', '谢谢', '。'], 'Less sugar, less ice, thanks.', 'Kurang gula, sedikit es, terima kasih.'),
          },
        },
      ],
    },
    {
      id: 'life-eat-tea-l2',
      title: { en: 'Read the board', id: 'Membaca papan menu' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: BOARD,
          question: say(['哪个', '有', '椰果', '？'], 'Which one has coconut jelly?', 'Yang mana ada nata de coco-nya?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: BOARD,
          question: say(['哪个', '最', '便宜', '？'], 'Which one is the cheapest?', 'Yang mana paling murah?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: BOARD,
          question: say(['我', '不', '喝', '茶', '，', '我', '可以', '要', '哪个', '？'], "I don't drink tea. Which one can I have?", 'Saya tidak minum teh. Saya bisa pesan yang mana?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: OPTIONS,
          question: say(['我', '不', '想', '喝', '太', '甜', '的', '，', '要', '哪个', '？'], "I don't want it too sweet. Which one do I pick?", 'Saya tidak mau terlalu manis. Pilih yang mana?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: OPTIONS,
          question: say(['不', '要', '冰', '，', '也', '不', '要', '热', '的', '，', '是', '哪个', '？'], 'No ice and not hot: which one is that?', 'Tanpa es dan tidak panas: yang mana?'),
          answer: 3,
        },
        {
          kind: K.Build,
          sentence: say(['我', '要', '一', '杯', '椰果', '奶茶', '，', '少', '糖', '少', '冰', '。'], "I'll have a coconut-jelly milk tea, less sugar, less ice.", 'Saya pesan satu teh susu nata de coco, kurang gula, sedikit es.'),
          distractors: ['热', '布丁'],
        },
      ],
    },
    {
      id: 'life-eat-tea-l3',
      title: { en: 'Order at the counter', id: 'Memesan di kasir' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: WHAT,
          options: [
            { reply: ONE_BOBA },
            { reply: say(['我', '要', '一', '个', '米饭', '。'], "I'll have a bowl of rice.", 'Saya pesan satu nasi.'), reaction: say(['对不起', '，', '我们', '这儿', '只_zhi', '有', '喝', '的', '。'], "Sorry, we only have drinks here.", 'Maaf, di sini hanya ada minuman.') },
            { reply: say(['不', '要', '冰', '。'], 'No ice.', 'Tanpa es.'), reaction: say(['好', '，', '你', '想', '喝', '什么', '？'], 'OK… what would you like to drink?', 'Oke… mau minum apa?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(WHAT), me(ONE_BOBA)],
          prompt: SIZE,
          options: [
            { reply: LARGE },
            { reply: say(['大', '还是', '中', '？'], 'Large or medium?', 'Besar atau sedang?'), reaction: say(['你', '要', '大', '杯', '还是', '中', '杯', '？'], 'Do you want a large or a medium?', 'Mau gelas besar atau sedang?') },
            { reply: say(['去', '冰', '的', '。'], 'No ice.', 'Tanpa es.'), reaction: say(['好', '，', '那', '要', '大', '杯', '吗', '？'], 'OK, and a large one?', 'Oke, gelas besar?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(SIZE), me(LARGE)],
          prompt: SUGAR,
          options: [
            { reply: LESS_SUGAR },
            { reply: say(['两', '杯', '。'], 'Two cups.', 'Dua gelas.'), reaction: say(['两', '杯', '椰果', '奶茶', '吗', '？'], 'Two coconut-jelly milk teas?', 'Dua teh susu nata de coco?') },
            { reply: say(['我', '不', '喝', '奶茶', '。'], "I don't drink milk tea.", 'Saya tidak minum teh susu.'), reaction: NOT_UNDERSTOOD },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(SUGAR), me(LESS_SUGAR)],
          prompt: ICE,
          options: [
            { reply: ROOM },
            { reply: say(['要', '多', '糖', '。'], 'Lots of sugar.', 'Gula yang banyak.'), reaction: say(['你', '刚才', '说', '少', '糖', '，', '对', '吗', '？'], 'You just said less sugar, right?', 'Tadi kamu bilang kurang gula, kan?') },
            { reply: say(['中', '杯', '。'], 'Medium.', 'Sedang.'), reaction: say(['你', '要', '的', '是', '大', '杯', '。', '冰', '呢', '？'], "You asked for a large. And ice?", 'Kamu pesan gelas besar. Esnya?') },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['一', '杯', '椰果', '奶茶', '，', '少', '糖', '，', '不', '要', '冰', '。'], 'One coconut-jelly milk tea, less sugar, no ice.', 'Satu teh susu nata de coco, kurang gula, tanpa es.') },
      ],
    },
    {
      id: 'life-eat-tea-l4',
      title: { en: 'Challenge: sold out', id: 'Tantangan: sudah habis' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['对不起', '，', '今天', '椰果', '卖', '完', '了', '。', '你', '要', '换', '一', '个', '吗', '？'],
            "Sorry, the coconut jelly is sold out today. Would you like to change it?",
            'Maaf, nata de coco hari ini sudah habis. Mau ganti yang lain?',
          ),
          question: { en: 'What is the problem?', id: 'Apa masalahnya?' },
          options: [
            { en: 'There is no coconut jelly left today.', id: 'Nata de coco hari ini sudah habis.' },
            { en: 'The shop has no ice.', id: 'Kedai tidak punya es.' },
            { en: 'The tea is too sweet.', id: 'Tehnya terlalu manis.' },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['椰果', '没有', '了', '，', '布丁', '奶茶', '可以', '吗', '？'], "We're out of coconut jelly. Is pudding milk tea OK?", 'Nata de coco sudah habis. Teh susu puding boleh?'),
          options: [
            say(['可以', '，', '那', '就', '要', '布丁', '奶茶', '吧', '。'], "Sure, then I'll have the pudding milk tea.", 'Boleh, kalau begitu teh susu puding saja.'),
            say(['我', '要', '椰果', '奶茶', '。'], "I'll have a coconut-jelly milk tea.", 'Saya pesan teh susu nata de coco.'),
            say(['我', '不', '是', '中国', '人', '。'], "I'm not Chinese.", 'Saya bukan orang Tionghoa.'),
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(['三', '十', '二', '号', '，', '布丁', '奶茶', '，', '大', '杯', '，', '少', '糖', '，', '去', '冰', '，', '好', '了', '！'], 'Number 32: pudding milk tea, large, less sugar, no ice, ready!', 'Nomor 32: teh susu puding, gelas besar, kurang gula, tanpa es, sudah siap!'),
          question: { en: 'How was drink number 32 made?', id: 'Minuman nomor 32 dibuat seperti apa?' },
          options: [
            { en: 'Large, less sugar, no ice and not hot', id: 'Besar, kurang gula, tanpa es dan tidak panas' },
            { en: 'Medium, no sugar, hot', id: 'Sedang, tanpa gula, panas' },
            { en: 'Large, normal sugar, lots of ice', id: 'Besar, gula normal, banyak es' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['这', '是', '你', '的', '奶茶', '。', '还', '要', '别的', '吗', '？'], 'Here is your milk tea. Anything else?', 'Ini teh susumu. Ada lagi?'),
          options: [
            { reply: say(['不', '要', '了', '，', '谢谢', '！'], "No, that's all, thanks!", 'Tidak, itu saja, terima kasih!') },
            { reply: say(['大', '杯', '还是', '中', '杯', '？'], 'Large or medium?', 'Besar atau sedang?'), reaction: NOT_UNDERSTOOD },
            { reply: say(['我', '要', '热', '的', '。'], "I'd like it hot.", 'Saya mau yang panas.'), reaction: say(['你', '刚才', '要', '的', '是', '去', '冰', '的', '。'], 'You just asked for no ice.', 'Tadi kamu pesan yang tanpa es.') },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '要', '一', '杯', '绿茶', '，', '不', '要', '糖', '，', '少', '冰', '。'], "I'll have a green tea, no sugar, less ice.", 'Saya pesan satu teh hijau, tanpa gula, sedikit es.'),
          distractors: ['椰果', '热'],
        },
        { kind: K.Speak, sentence: say(['中', '杯', '绿茶', '，', '少', '糖', '，', '去', '冰', '的', '。'], 'A medium green tea, less sugar, no ice.', 'Teh hijau gelas sedang, kurang gula, tanpa es.') },
      ],
    },
  ],
};
