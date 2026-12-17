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
 * MENU is the menu of a (made-up) Chinese restaurant in Jakarta, priced in rupiah. It serves pork,
 * so no dish carries a halal mark: a restaurant that serves pork cannot be halal (Hui, 12-17).
 */
const MENU: Material = {
  kind: MaterialKind.Menu,
  title: say(['菜单'], 'Menu', 'Menu'),
  rows: [
    { words: say(['鸡肉', '米饭'], 'Chicken with rice', 'Nasi ayam'), side: 'Rp45k' },
    { words: say(['牛肉', '面条儿'], 'Beef noodles', 'Mi daging sapi'), side: 'Rp50k' },
    { words: say(['猪肉', '饺子'], 'Pork dumplings', 'Pangsit babi'), side: 'Rp40k', tag: MaterialTag.Pork },
    { words: say(['啤酒'], 'Beer', 'Bir'), side: 'Rp35k' },
    { words: say(['茶'], 'Tea', 'Teh'), side: 'Rp10k' },
  ],
};

const RAISE = say(['来', '，', '大家', '一起', '喝', '一', '杯', '！'], "Come on, everyone, let's drink together!", 'Ayo, semuanya, kita minum bersama!');
const TEA_TOAST = say(['我', '不', '喝', '酒', '，', '我', '用', '茶', '敬', '您', '！'], "I don't drink alcohol. Let me toast you with tea!", 'Saya tidak minum alkohol. Saya bersulang untuk Bapak dengan teh!');
const WELL_DONE = say(
  ['黛薇', '，', '这', '两', '个', '星期', '你', '工作', '得', '很', '好', '。'],
  "Dewi, you've done good work these two weeks.",
  'Dewi, dua minggu ini kerjamu bagus.',
);
const LEARNED = say(['谢谢', '张经理', '，', '我', '学', '到', '了', '很', '多', '。'], "Thank you, Manager Zhang. I've learned a lot.", 'Terima kasih, Pak Zhang. Saya belajar banyak.');

/**
 * WORK_1F_DINNER is floor 1, unit 6 of the work line. At the end of Dewi's second week Manager
 * Zhang treats the office to dinner. Dewi says what she does not eat or drink, toasts with tea
 * instead of alcohol, takes a compliment and thanks the host. It reuses the life line's words
 * 猪肉 and 穆斯林. Scene word: 敬. All text is original.
 */
export const WORK_1F_DINNER: Unit = {
  id: 'work-1f-dinner',
  level: 3,
  title: { en: 'Team dinner', id: 'Makan malam tim' },
  scene: {
    en: "Manager Zhang treats the office to dinner: Dewi orders without pork, toasts with tea and thanks the host",
    id: 'Manajer Zhang mentraktir kantor makan malam: Dewi memesan tanpa babi, bersulang dengan teh, dan berterima kasih kepada tuan rumah',
  },
  goal: {
    en: "I can join a team dinner, say politely what I don't eat or drink, and toast with tea.",
    id: 'Saya bisa ikut makan malam tim, menyampaikan dengan sopan apa yang tidak saya makan atau minum, dan bersulang dengan teh.',
  },
  emblem: '宴',
  lessons: [
    {
      id: 'work-1f-dinner-l1',
      title: { en: 'Dinner is on the manager', id: 'Manajer yang traktir' },
      teaches: ['敬'],
      exercises: [
        {
          kind: K.NewWord,
          word: '敬',
          example: say(['我', '用', '茶', '敬', '您', '。'], 'Let me toast you with tea.', 'Saya bersulang untuk Bapak dengan teh.'),
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['今天', '晚上', '我', '请客', '，', '大家', '七', '点', '在', '公司', '门口', '见', '。'],
            "Dinner's on me tonight. See you all at seven at the office entrance.",
            'Malam ini saya traktir. Kita bertemu jam tujuh di depan kantor.',
          ),
          question: { en: 'What is happening tonight?', id: 'Ada apa malam ini?' },
          options: [
            { en: 'The manager is treating everyone; meet at 7 at the entrance', id: 'Manajer mentraktir semua; kumpul jam 7 di depan kantor' },
            { en: 'Everyone works late until 7', id: 'Semua lembur sampai jam 7' },
            { en: 'Everyone pays for their own dinner at 7', id: 'Semua bayar makan malam sendiri jam 7' },
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '请客', options: ['请客', '欢迎', '客人'] },
        { kind: K.Listen, word: '敬', options: ['敬', '请', '酒'] },
        { kind: K.Match, words: ['敬', '请客', '酒', '茶', '饮料'] },
        {
          kind: K.Build,
          sentence: TEA_TOAST,
          distractors: ['啤酒', '请客'],
        },
      ],
    },
    {
      id: 'work-1f-dinner-l2',
      title: { en: 'Order without pork', id: 'Pesan tanpa babi' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: MENU,
          question: say(['哪', '个', '菜', '有', '猪肉', '？'], 'Which dish has pork?', 'Masakan mana yang ada babinya?'),
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['黛薇', '，', '你', '有', '什么', '不', '吃', '的', '吗', '？'], "Dewi, is there anything you don't eat?", 'Dewi, ada makanan yang tidak kamu makan?'),
          options: [
            { reply: say(['我', '是', '穆斯林', '，', '不', '吃', '猪肉', '，', '也', '不', '喝', '酒', '。'], "I'm Muslim: no pork, and no alcohol.", 'Saya Muslim, tidak makan babi dan tidak minum alkohol.') },
            {
              reply: say(['我', '什么', '都', '吃', '。'], 'I eat everything.', 'Saya makan apa saja.'),
              reaction: say(['真', '的', '吗', '？', '这', '个', '菜', '有', '猪肉', '，', '你', '也', '能', '吃', '吗', '？'], 'Really? This dish has pork. Can you eat it too?', 'Benarkah? Masakan ini ada babinya. Kamu juga bisa makan?'),
            },
            {
              reply: say(['我', '不', '饿', '。'], "I'm not hungry.", 'Saya tidak lapar.'),
              reaction: say(['没关系', '，', '少', '吃', '一点儿', '。', '你', '有', '什么', '不', '能', '吃', '的', '？'], "That's fine, just eat a little. Is there anything you can't eat?", 'Tidak apa-apa, makan sedikit saja. Ada yang tidak boleh kamu makan?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: MENU,
          question: say(['哪', '个', '是', '酒', '？'], 'Which one is alcohol?', 'Yang mana yang beralkohol?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: MENU,
          question: say(['牛肉', '面条儿', '多少', '钱', '？'], 'How much are the beef noodles?', 'Berapa harga mi daging sapi?'),
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Toasts, tea and who pays', id: 'Bersulang, teh, dan siapa yang membayar' },
            body: {
              en: 'At a Chinese team dinner the person who invites pays (请客); splitting the bill is unusual. Juniors toast seniors, and when glasses touch you hold yours a little lower as a sign of respect. You never have to drink alcohol: say 我不喝酒，我用茶敬您 and raise your tea. Chinese colleagues almost always accept a religious reason at once, and 我是穆斯林 usually ends the topic. Many Muslims eat only at halal restaurants (a restaurant that serves pork is not halal); if you do, tell the host early so they can pick one. Hosts may keep urging you to eat more; 吃饱了，谢谢 is a polite answer.',
              id: 'Dalam makan malam tim ala Tionghoa, orang yang mengundang yang membayar (请客); bayar sendiri-sendiri jarang dilakukan. Staf junior bersulang untuk atasan, dan saat gelas bersentuhan, gelasmu dipegang sedikit lebih rendah sebagai tanda hormat. Kamu tidak pernah wajib minum alkohol: katakan 我不喝酒，我用茶敬您 lalu angkat tehmu. Rekan Tionghoa hampir selalu langsung menerima alasan agama, dan 我是穆斯林 biasanya menutup pembicaraan. Banyak Muslim hanya makan di restoran halal (restoran yang menjual babi tidak halal); kalau kamu begitu, beri tahu tuan rumah lebih awal agar ia memilih restoran halal. Tuan rumah mungkin terus menawarimu makan lagi; 吃饱了，谢谢 adalah jawaban yang sopan.',
            },
            example: TEA_TOAST,
          },
        },
      ],
    },
    {
      id: 'work-1f-dinner-l3',
      title: { en: 'Toast with tea', id: 'Bersulang dengan teh' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: RAISE,
          options: [
            { reply: TEA_TOAST },
            {
              reply: say(['我', '不', '喝', '。'], "I won't drink.", 'Saya tidak minum.'),
              reaction: say(['不', '喝', '酒', '没关系', '，', '喝', '茶', '也', '可以', '！'], "No alcohol is fine. Tea works too!", 'Tidak minum alkohol tidak apa-apa. Teh juga boleh!'),
            },
            {
              reply: say(['好', '，', '我', '喝', '啤酒', '。'], "OK, I'll have a beer.", 'Oke, saya minum bir.'),
              reaction: say(['你', '不', '是', '不', '喝', '酒', '吗', '？', '喝', '茶', '就', '可以', '。'], "Don't you not drink alcohol? Tea is fine.", 'Bukankah kamu tidak minum alkohol? Teh saja cukup.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(RAISE), me(TEA_TOAST)],
          prompt: WELL_DONE,
          options: [
            { reply: LEARNED },
            {
              reply: say(['我', '工作', '得', '不', '好', '。'], "My work isn't good.", 'Kerja saya tidak bagus.'),
              reaction: say(['不', '要', '这么', '说', '，', '你', '做', '得', '很', '好', '！'], "Don't say that. You did well!", 'Jangan bilang begitu. Kerjamu bagus!'),
            },
            {
              reply: say(['我', '想', '多', '要', '钱', '。'], 'I want more money.', 'Saya mau gaji lebih.'),
              reaction: say(['这', '个', '，', '今天', '我们', '先', '吃', '饭', '吧', '。'], "Well… let's just eat tonight.", 'Hmm… malam ini kita makan dulu saja.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: say(['你', '尝', '尝', '这', '个', '鱼', '，', '很', '好吃', '！'], 'Try this fish, it is delicious!', 'Coba ikan ini, enak sekali!'),
          options: [
            { reply: say(['谢谢', '，', '真', '好吃', '！'], 'Thanks, it really is delicious!', 'Terima kasih, enak sekali!') },
            {
              reply: say(['我', '饱', '了', '，', '不', '吃', '。'], "I'm full, I won't.", 'Saya sudah kenyang, tidak makan.'),
              reaction: say(['才', '吃', '了', '一点儿', '，', '再', '吃', '一点儿', '吧', '！'], "You've only had a little. Have some more!", 'Baru makan sedikit. Makan lagi sedikit, ayo!'),
            },
            {
              reply: say(['这', '是', '鸡肉', '吗', '？'], 'Is this chicken?', 'Ini ayam?'),
              reaction: say(['不', '是', '，', '是', '鱼', '。', '你', '尝', '尝', '！'], "No, it's fish. Have a taste!", 'Bukan, ini ikan. Cobalah!'),
            },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: TEA_TOAST },
      ],
    },
    {
      id: 'work-1f-dinner-l4',
      title: { en: 'Challenge: the whole dinner', id: 'Tantangan: makan malam lengkap' },
      teaches: [],
      exercises: [
        {
          kind: K.Respond,
          speaker: Character.Colleague,
          prompt: say(['你', '为什么', '不', '喝', '酒', '？'], "Why don't you drink?", 'Kenapa kamu tidak minum alkohol?'),
          options: [
            say(['我', '是', '穆斯林', '，', '我们', '不', '喝', '酒', '。'], "I'm Muslim. We don't drink alcohol.", 'Saya Muslim. Kami tidak minum alkohol.'),
            say(['因为', '酒', '很', '便宜', '。'], 'Because alcohol is cheap.', 'Karena alkohol murah.'),
            say(['我', '喝', '了', '很', '多', '。'], "I've drunk a lot.", 'Saya sudah minum banyak.'),
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: MENU,
          question: say(['黛薇', '不', '吃', '猪肉', '。', '哪', '个', '菜', '她', '不', '吃', '？'], "Dewi doesn't eat pork. Which dish won't she eat?", 'Dewi tidak makan babi. Masakan mana yang tidak ia makan?'),
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['这', '个', '饭馆', '的', '菜', '，', '你', '吃', '得', '习惯', '吗', '？'], "Does the food here suit you?", 'Apa kamu cocok dengan makanan di restoran ini?'),
          options: [
            { reply: say(['很', '习惯', '，', '鸡肉', '和', '牛肉', '都', '很', '好吃', '。'], 'Yes, very much. The chicken and the beef are both delicious.', 'Cocok sekali. Ayam dan daging sapinya sama-sama enak.') },
            {
              reply: say(['我', '习惯', '在', '家', '吃', '。'], "I'm used to eating at home.", 'Saya biasa makan di rumah.'),
              reaction: say(['今天', '我', '请客', '，', '在', '这儿', '多', '吃', '一点儿', '！'], "Tonight's on me, so eat up here!", 'Malam ini saya traktir, makan yang banyak di sini!'),
            },
            {
              reply: say(['我', '每', '天', '吃', '米饭', '。'], 'I eat rice every day.', 'Saya makan nasi setiap hari.'),
              reaction: say(['那', '这', '个', '饭馆', '的', '菜', '怎么样', '？'], 'So what do you think of the food here?', 'Jadi bagaimana masakan di restoran ini?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['今天', '大家', '都', '吃', '饱', '了', '吧', '？', '明天', '上午', '九', '点', '见', '。'],
            "Everyone has eaten well tonight, I hope? See you tomorrow at nine.",
            'Semua sudah kenyang malam ini, kan? Sampai besok jam sembilan pagi.',
          ),
          question: { en: 'What does the manager say at the end?', id: 'Apa kata manajer di akhir?' },
          options: [
            { en: 'He hopes everyone ate well; see you at nine tomorrow', id: 'Semoga semua kenyang; sampai besok jam sembilan' },
            { en: 'Everyone should pay before nine', id: 'Semua harus membayar sebelum jam sembilan' },
            { en: 'Dinner continues until nine', id: 'Makan malam berlanjut sampai jam sembilan' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['吃', '饱', '了', '吗', '？'], 'Have you had enough?', 'Sudah kenyang?'),
          options: [
            { reply: say(['吃', '饱', '了', '，', '谢谢', '张经理', '请客', '！'], 'Yes, thank you for dinner, Manager Zhang!', 'Sudah kenyang, terima kasih traktirannya, Pak Zhang!') },
            {
              reply: say(['我', '还', '很', '饿', '。'], "I'm still very hungry.", 'Saya masih lapar sekali.'),
              reaction: say(['那', '我们', '再', '要', '一', '个', '菜', '！'], "Then let's order another dish!", 'Kalau begitu kita pesan satu masakan lagi!'),
            },
            {
              reply: say(['张经理', '，', '这', '是', '我', '的', '钱', '。'], "Manager Zhang, here's my money.", 'Pak Zhang, ini uang saya.'),
              reaction: say(['不', '用', '，', '今天', '我', '请客', '。'], "No need, tonight's on me.", 'Tidak usah, malam ini saya yang traktir.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['谢谢', '张经理', '请客', '！'], 'Thank you for dinner, Manager Zhang!', 'Terima kasih traktirannya, Pak Zhang!'),
          distractors: ['敬', '酒'],
        },
        { kind: K.Speak, sentence: LEARNED },
      ],
    },
  ],
};
