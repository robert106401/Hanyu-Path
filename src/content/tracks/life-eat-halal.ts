import {
  Character,
  ExerciseKind as K,
  MaterialKind,
  MaterialTag,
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

/**
 * MENU is the made-up menu of a small noodle restaurant that serves pork, so none of its dishes
 * is halal (a restaurant that sells pork cannot be 清真, in China or under Indonesia's MUI rules);
 * prices are in yuan.
 */
const MENU: Material = {
  kind: MaterialKind.Menu,
  title: say(['菜单'], 'Menu', 'Menu'),
  rows: [
    { words: say(['牛肉', '米饭'], 'Beef with rice', 'Nasi daging sapi'), side: '¥32' },
    { words: say(['猪肉', '饺子'], 'Pork dumplings', 'Pangsit babi'), side: '¥26', tag: MaterialTag.Pork },
    { words: say(['鸡肉', '面'], 'Chicken noodles', 'Mi ayam'), side: '¥18' },
    { words: say(['羊肉', '饺子'], 'Mutton dumplings', 'Pangsit kambing'), side: '¥30' },
  ],
};

/** HALAL_MENU is the menu of the halal restaurant next door, where every dish is halal; prices are in yuan. */
const HALAL_MENU: Material = {
  kind: MaterialKind.Menu,
  title: say(['清真', '饭馆'], 'Halal restaurant', 'Restoran halal'),
  rows: [
    { words: say(['牛肉', '面'], 'Beef noodles', 'Mi daging sapi'), side: '¥28', tag: MaterialTag.Halal },
    { words: say(['羊肉', '饺子'], 'Mutton dumplings', 'Pangsit kambing'), side: '¥30', tag: MaterialTag.Halal },
    { words: say(['鸡肉', '米饭'], 'Chicken with rice', 'Nasi ayam'), side: '¥22', tag: MaterialTag.Halal },
  ],
};

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const HOW_MANY = say(['你好', '！', '请问', '几', '位', '？'], 'Hello! How many people, please?', 'Halo! Berapa orang?');
const ONE = say(['一', '位', '，', '谢谢', '。'], 'Just one, thank you.', 'Satu orang, terima kasih.');
const MENU_HERE = say(['这', '是', '菜单', '。', '你', '想', '吃', '什么', '？'], 'Here is the menu. What would you like?', 'Ini menunya. Mau makan apa?');
const ASK_PORK = say(['请问', '，', '这个', '菜', '里', '有', '猪肉', '吗', '？'], 'Excuse me, is there pork in this dish?', 'Permisi, apakah hidangan ini ada daging babinya?');
const YES_PORK = say(['有', '，', '这个', '菜', '里', '有', '猪肉', '。'], 'Yes, this dish has pork in it.', 'Ada, hidangan ini ada daging babinya.');
const NOT_THIS = say(['那', '我', '不', '要', '这个', '。', '我', '是', '穆斯林', '。'], "Then I won't have this one. I'm Muslim.", 'Kalau begitu saya tidak pesan ini. Saya Muslim.');
const NEXT_DOOR = say(
  ['我们', '这儿', '有', '猪肉', '，', '不', '是', '清真', '饭馆', '。', '旁边', '有', '一', '个', '清真', '饭馆', '。'],
  "We serve pork here, so we're not a halal restaurant. There's a halal restaurant next door.",
  'Di sini ada daging babi, jadi bukan restoran halal. Di sebelah ada restoran halal.',
);
const GO_THERE = say(['好', '的', '，', '谢谢', '！', '我', '去', '旁边', '的', '饭馆', '。'], "OK, thanks! I'll go to the one next door.", 'Baik, terima kasih! Saya ke restoran sebelah.');
const NOT_UNDERSTOOD = say(['对不起', '，', '我', '不', '明白', '。'], "Sorry, I don't understand.", 'Maaf, saya tidak mengerti.');

/**
 * LIFE_EAT_HALAL is the life line's sample scene: asking whether a dish is halal and saying
 * what you do not eat. The learner plays themself. HSK 3 words throughout plus three scene
 * words (清真, 猪肉, 穆斯林), which the 2025 syllabus does not list. All text is original.
 */
export const LIFE_EAT_HALAL: Unit = {
  id: 'life-eat-halal',
  level: 3,
  title: { en: 'Halal, please', id: 'Yang halal, ya' },
  scene: {
    en: 'At a noodle restaurant: read the menu, ask about pork, then order at the halal restaurant next door',
    id: 'Di warung mi: membaca menu, bertanya soal daging babi, lalu memesan di restoran halal sebelah',
  },
  goal: {
    en: 'I can tell a waiter I do not eat pork and order a halal dish.',
    id: 'Saya bisa bilang ke pelayan bahwa saya tidak makan babi dan memesan hidangan halal.',
  },
  emblem: '清',
  lessons: [
    {
      id: 'life-eat-halal-l1',
      title: { en: 'Halal words', id: 'Kata-kata halal' },
      teaches: ['清真', '猪肉', '穆斯林'],
      exercises: [
        {
          kind: K.NewWord,
          word: '清真',
          example: say(['这个', '菜', '是', '清真', '的', '。'], 'This dish is halal.', 'Hidangan ini halal.'),
        },
        {
          kind: K.NewWord,
          word: '猪肉',
          example: say(['我', '不', '吃', '猪肉', '。'], "I don't eat pork.", 'Saya tidak makan daging babi.'),
        },
        { kind: K.ChooseMeaning, word: '猪肉', options: ['猪肉', '牛肉', '鸡肉'] },
        {
          kind: K.NewWord,
          word: '穆斯林',
          example: say(['我', '是', '穆斯林', '。'], "I'm Muslim.", 'Saya Muslim.'),
        },
        {
          kind: K.NewWord,
          word: '服务员',
          example: say(['服务员', '，', '请问', '有', '菜单', '吗', '？'], 'Excuse me (waiter), do you have a menu?', 'Mas/Mbak, ada menunya?'),
        },
        { kind: K.Listen, word: '清真', options: ['清真', '穆斯林', '服务员'] },
        { kind: K.Match, words: ['清真', '猪肉', '牛肉', '鸡肉', '羊肉'] },
        { kind: K.ChooseHanzi, word: '穆斯林', options: ['穆斯林', '服务员', '清真'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Halal food in China', id: 'Makanan halal di Tiongkok' },
            body: {
              en: 'Most restaurants in China are not halal, and many do not say so on the menu. Look for the green 清真 sign, often with Arabic script, or ask. Noodle shops run by Chinese Muslims (the Hui people) are usually halal. Pork fat is common in cooking, so asking is safer than picking chicken or beef. A restaurant that serves pork is not halal, even for its other dishes.',
              id: 'Sebagian besar restoran di Tiongkok tidak halal, dan banyak yang tidak menulisnya di menu. Carilah papan hijau 清真, sering dengan tulisan Arab, atau tanyakan. Warung mi milik Muslim Tionghoa (suku Hui) biasanya halal. Lemak babi sering dipakai untuk memasak, jadi lebih aman bertanya daripada sekadar memilih ayam atau sapi. Restoran yang menjual babi tidak halal, termasuk hidangan lainnya.',
            },
            example: say(['这个', '菜', '是', '清真', '的', '吗', '？'], 'Is this dish halal?', 'Apakah hidangan ini halal?'),
          },
        },
      ],
    },
    {
      id: 'life-eat-halal-l2',
      title: { en: 'Read the menu', id: 'Membaca menu' },
      teaches: [],
      exercises: [
        { kind: K.Spot, material: MENU, question: say(['哪个', '菜', '里', '有', '猪肉', '？'], 'Which dish has pork in it?', 'Hidangan mana yang ada daging babinya?'), answer: 1 },
        {
          kind: K.Spot,
          material: MENU,
          question: say(['哪个', '菜', '最', '便宜', '？'], 'Which dish is the cheapest?', 'Hidangan mana yang paling murah?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: HALAL_MENU,
          question: say(['清真', '饭馆', '里', '，', '哪个', '菜', '最', '贵', '？'], 'At the halal restaurant, which dish costs the most?', 'Di restoran halal, hidangan mana yang paling mahal?'),
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['这个', '菜', '里', '有', '猪肉', '吗', '？'], 'Is there pork in this dish?', 'Apakah hidangan ini ada daging babinya?'),
          distractors: ['没有', '鱼'],
        },
        {
          kind: K.Respond,
          speaker: Character.Waiter,
          prompt: say(['你', '吃', '猪肉', '吗', '？'], 'Do you eat pork?', 'Kamu makan daging babi?'),
          options: [
            say(['我', '不', '吃', '猪肉', '，', '我', '是', '穆斯林', '。'], "I don't eat pork, I'm Muslim.", 'Saya tidak makan babi, saya Muslim.'),
            say(['我', '是', '服务员', '。'], "I'm a waiter.", 'Saya pelayan.'),
            say(['这个', '菜', '很', '便宜', '。'], 'This dish is cheap.', 'Hidangan ini murah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: HALAL_MENU,
          question: say(['我', '想', '吃', '米饭', '，', '我', '要', '哪个', '？'], 'I feel like rice. Which one should I order?', 'Saya ingin makan nasi. Saya pesan yang mana?'),
          answer: 2,
        },
      ],
    },
    {
      id: 'life-eat-halal-l3',
      title: { en: 'Talk to the waiter', id: 'Bicara dengan pelayan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Waiter,
          history: [],
          prompt: HOW_MANY,
          options: [
            { reply: ONE },
            { reply: say(['我', '不', '吃', '猪肉', '。'], "I don't eat pork.", 'Saya tidak makan babi.'), reaction: say(['好', '，', '请问', '几', '位', '？'], 'OK… how many people?', 'Baik… berapa orang?') },
            { reply: say(['我', '想', '喝', '茶', '。'], "I'd like some tea.", 'Saya mau minum teh.'), reaction: say(['好', '的', '。', '你们', '几', '位', '？'], 'Sure. How many of you are there?', 'Baik. Kalian berapa orang?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Waiter,
          history: [they(HOW_MANY), me(ONE)],
          prompt: MENU_HERE,
          options: [
            { reply: ASK_PORK },
            { reply: say(['我', '要', '猪肉', '饺子', '。'], "I'll have the pork dumplings.", 'Saya pesan pangsit babi.'), reaction: say(['好', '的', '，', '一', '个', '猪肉', '饺子', '！'], 'OK, one pork dumplings!', 'Baik, satu pangsit babi!') },
            { reply: say(['菜单', '是', '什么', '？'], 'What is a menu?', 'Menu itu apa?'), reaction: NOT_UNDERSTOOD },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Waiter,
          history: [they(MENU_HERE), me(ASK_PORK)],
          prompt: YES_PORK,
          options: [
            { reply: NOT_THIS },
            { reply: say(['好', '，', '我', '要', '这个', '。'], "OK, I'll have this one.", 'Oke, saya pesan ini.'), reaction: say(['好', '的', '，', '猪肉', '饺子', '一', '个', '。'], 'Sure, one pork dumplings.', 'Baik, pangsit babi satu.') },
            { reply: say(['猪肉', '多少', '钱', '？'], 'How much is the pork?', 'Daging babinya berapa?'), reaction: say(['二', '十', '六', '块', '。', '你', '要', '吗', '？'], 'Twenty-six yuan. Do you want it?', 'Dua puluh enam yuan. Mau?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Waiter,
          history: [they(YES_PORK), me(NOT_THIS)],
          prompt: NEXT_DOOR,
          options: [
            { reply: GO_THERE },
            { reply: say(['那', '我', '要', '牛肉', '米饭', '。'], "Then I'll have the beef with rice.", 'Kalau begitu saya pesan nasi daging sapi.'), reaction: say(['牛肉', '米饭', '也', '不', '是', '清真', '的', '。'], "The beef with rice isn't halal either.", 'Nasi daging sapi juga tidak halal.') },
            { reply: say(['清真', '饭馆', '没有', '猪肉', '吗', '？'], "Don't halal restaurants have pork?", 'Restoran halal tidak ada babinya?'), reaction: say(['对', '，', '清真', '饭馆', '没有', '猪肉', '。'], "That's right, halal restaurants have no pork.", 'Betul, restoran halal tidak ada babinya.') },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['我', '是', '穆斯林', '，', '我', '不', '吃', '猪肉', '。'], "I'm Muslim, I don't eat pork.", 'Saya Muslim, saya tidak makan babi.') },
      ],
    },
    {
      id: 'life-eat-halal-l4',
      title: { en: 'Challenge: order halal', id: 'Tantangan: pesan yang halal' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Waiter,
          audio: say(
            ['我们', '是', '清真', '饭馆', '，', '菜', '里', '没有', '猪肉', '，', '你', '可以', '放心', '吃', '。'],
            "We're a halal restaurant. There's no pork in our food, so you can eat without worry.",
            'Kami restoran halal. Makanan kami tidak ada babinya, jadi kamu bisa makan dengan tenang.',
          ),
          question: { en: 'What does the waiter say about the food?', id: 'Apa kata pelayan tentang makanannya?' },
          options: [
            { en: "It's halal and has no pork.", id: 'Halal dan tidak ada babinya.' },
            { en: 'It has a little pork.', id: 'Ada sedikit daging babi.' },
            { en: 'It is sold out today.', id: 'Hari ini sudah habis.' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Waiter,
          audio: say(['对不起', '，', '牛肉', '面', '没有', '了', '，', '羊肉', '饺子', '也', '很', '好吃', '。'], 'Sorry, the beef noodles are finished. The mutton dumplings are good too.', 'Maaf, mi daging sapi sudah habis. Pangsit kambing juga enak.'),
          question: { en: 'What can you order instead?', id: 'Apa yang bisa kamu pesan sebagai gantinya?' },
          options: [
            { en: 'Mutton dumplings', id: 'Pangsit kambing' },
            { en: 'Pork dumplings', id: 'Pangsit babi' },
            { en: 'Beef noodles', id: 'Mi daging sapi' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Waiter,
          history: [],
          prompt: say(['你', '好', '，', '你', '想', '吃', '什么', '？'], 'Hi, what would you like to eat?', 'Halo, mau makan apa?'),
          options: [
            { reply: say(['请问', '，', '有', '清真', '的', '菜', '吗', '？'], 'Excuse me, do you have halal dishes?', 'Permisi, ada hidangan halal?') },
            { reply: say(['我', '是', '服务员', '。'], "I'm a waiter.", 'Saya pelayan.'), reaction: NOT_UNDERSTOOD },
            { reply: say(['猪肉', '饺子', '好吃', '吗', '？'], 'Are the pork dumplings good?', 'Pangsit babinya enak?'), reaction: say(['很', '好吃', '！', '你', '要', '吗', '？'], "Very tasty! Would you like some?", 'Enak sekali! Mau?') },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '是', '穆斯林', '，', '我', '不', '吃', '猪肉', '。'], "I'm Muslim, I don't eat pork.", 'Saya Muslim, saya tidak makan babi.'),
          distractors: ['服务员', '牛肉'],
        },
        {
          kind: K.Spot,
          material: HALAL_MENU,
          question: say(['我', '不', '想', '吃', '饺子', '，', '也', '不', '想', '吃', '米饭', '，', '我', '要', '哪个', '？'], "I don't want dumplings or rice. Which one should I order?", 'Saya tidak mau pangsit atau nasi. Saya pesan yang mana?'),
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['请问', '，', '这个', '菜', '是', '清真', '的', '吗', '？'], 'Excuse me, is this dish halal?', 'Permisi, apakah hidangan ini halal?') },
      ],
    },
  ],
};
