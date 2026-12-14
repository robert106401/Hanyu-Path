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

/** ORDER is the made-up order page of a food delivery app, as the learner sees it after paying. */
const ORDER: Material = {
  kind: MaterialKind.Screen,
  title: say(['外卖'], 'Delivery', 'Pesan antar'),
  rows: [
    { words: say(['牛肉', '面'], 'Beef noodles', 'Mi daging sapi'), side: '¥28' },
    { words: say(['米饭'], 'Rice', 'Nasi'), side: '¥3' },
    { words: say(['备注', '微辣', '，', '不', '要', '香菜'], 'Note: mildly spicy, no coriander', 'Catatan: sedikit pedas, tanpa daun ketumbar') },
    { words: say(['不', '要', '餐具'], 'No cutlery', 'Tanpa alat makan') },
    { words: say(['地址', '东', '门', '三', '号', '楼'], 'Address: East Gate, Building 3', 'Alamat: Gerbang Timur, Gedung 3') },
    { words: say(['三', '十', '分钟', '到'], 'Arrives in 30 minutes', 'Tiba dalam 30 menit') },
  ],
};

// The phone call in lesson 3, line by line, so later turns can show what was said before.
const ARRIVED = say(['你好', '，', '你', '的', '外卖', '到', '了', '。', '你', '在', '哪儿', '？'], "Hi, your delivery is here. Where are you?", 'Halo, pesananmu sudah sampai. Kamu di mana?');
const BUILDING = say(['我', '在', '三', '号', '楼', '。', '你', '能', '送', '到', '门口', '吗', '？'], "I'm in Building 3. Can you bring it to the door?", 'Saya di Gedung 3. Bisa diantar sampai depan pintu?');
const GATE = say(['对不起', '，', '我', '不', '能', '进', '去', '。', '你', '能', '来', '东', '门', '拿', '吗', '？'], "Sorry, I can't go in. Can you come to the East Gate to pick it up?", 'Maaf, saya tidak bisa masuk. Bisa ke Gerbang Timur untuk mengambilnya?');
const COMING = say(['好', '的', '，', '我', '五', '分钟', '到', '。'], "OK, I'll be there in five minutes.", 'Oke, saya sampai dalam lima menit.');
const LATE = say(['你好', '，', '路上', '堵车', '，', '要', '晚', '十', '分钟', '，', '可以', '吗', '？'], "Hi, there's a traffic jam on the way, I'll be ten minutes late. Is that OK?", 'Halo, di jalan macet, saya telat sepuluh menit. Tidak apa-apa?');
const WAIT = say(['没关系', '，', '我', '等', '你', '。'], "No problem, I'll wait for you.", 'Tidak apa-apa, saya tunggu.');
const NOT_UNDERSTOOD = say(['对不起', '，', '我', '不', '明白', '。'], "Sorry, I don't understand.", 'Maaf, saya tidak mengerti.');

/**
 * LIFE_EAT_DELIVERY is ordering food on a delivery app: reading the order page, writing a note,
 * taking the rider's call and sorting out a wrong order. The learner plays themself. 地址, 辣 and
 * 堵车 are HSK 4 words, so the scene is HSK 4; 备注, 微辣 and 餐具 are scene words. All text is original.
 */
export const LIFE_EAT_DELIVERY: Unit = {
  id: 'life-eat-delivery',
  level: 4,
  title: { en: 'Order a delivery', id: 'Pesan antar makanan' },
  scene: {
    en: 'At home: read a delivery order, add a note, talk to the rider on the phone and fix a wrong order',
    id: 'Di rumah: membaca pesanan antar, menulis catatan, bicara dengan kurir lewat telepon, dan membereskan pesanan yang salah',
  },
  goal: {
    en: 'I can order food for delivery, tell the rider where to meet me and complain about a wrong order.',
    id: 'Saya bisa memesan makanan antar, memberi tahu kurir tempat bertemu, dan mengeluhkan pesanan yang salah.',
  },
  emblem: '送',
  lessons: [
    {
      id: 'life-eat-delivery-l1',
      title: { en: 'Delivery app words', id: 'Kata-kata aplikasi pesan antar' },
      teaches: ['备注', '微辣', '餐具'],
      exercises: [
        {
          kind: K.NewWord,
          word: '外卖',
          example: say(['今天', '太', '累', '了', '，', '我们', '叫', '外卖', '吧', '。'], "I'm too tired today, let's order a delivery.", 'Hari ini capek sekali, kita pesan antar saja.'),
        },
        {
          kind: K.NewWord,
          word: '备注',
          example: say(['我', '在', '备注', '里', '写', '了', '不', '要', '香菜', '。'], 'I wrote "no coriander" in the note.', 'Saya menulis "tanpa daun ketumbar" di catatan.'),
        },
        {
          kind: K.NewWord,
          word: '微辣',
          example: say(['我', '不', '太', '能', '吃', '辣', '，', '要', '微辣', '。'], "I can't eat very spicy food, mildly spicy please.", 'Saya kurang tahan pedas, minta sedikit pedas.'),
        },
        { kind: K.ChooseMeaning, word: '微辣', options: ['微辣', '备注', '香菜'] },
        {
          kind: K.NewWord,
          word: '餐具',
          example: say(['我', '家', '里', '有', '筷子', '，', '不', '要', '餐具', '。'], 'I have chopsticks at home, no cutlery please.', 'Di rumah ada sumpit, tidak perlu alat makan.'),
        },
        {
          kind: K.NewWord,
          word: '骑手',
          example: say(['骑手', '给', '我', '打', '电话', '了', '。'], 'The rider called me.', 'Kurirnya menelepon saya.'),
        },
        { kind: K.Listen, word: '餐具', options: ['餐具', '备注', '骑手'] },
        { kind: K.Match, words: ['外卖', '备注', '微辣', '餐具', '香菜'] },
        { kind: K.ChooseHanzi, word: '备注', options: ['备注', '餐具', '微辣'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Food delivery in China', id: 'Pesan antar makanan di Tiongkok' },
            body: {
              en: 'Delivery apps bring almost anything in half an hour, and the fee is usually a few yuan. Use the note field for taste and allergies: 微辣 (mild), 不要香菜, 不要葱 (no spring onion). Ticking 不要餐具 saves plastic. Riders often cannot enter campuses or housing compounds, so they will call and ask you to meet them at the gate. Tipping is not expected.',
              id: 'Aplikasi pesan antar mengantar hampir apa saja dalam setengah jam, dan ongkirnya biasanya beberapa yuan. Pakai kolom catatan untuk rasa dan alergi: 微辣 (sedikit pedas), 不要香菜, 不要葱 (tanpa daun bawang). Mencentang 不要餐具 mengurangi plastik. Kurir sering tidak boleh masuk kampus atau kompleks perumahan, jadi mereka akan menelepon dan memintamu bertemu di gerbang. Tidak perlu memberi tip.',
            },
            example: say(['备注', '微辣', '，', '不', '要', '香菜', '。'], 'Note: mildly spicy, no coriander.', 'Catatan: sedikit pedas, tanpa daun ketumbar.'),
          },
        },
      ],
    },
    {
      id: 'life-eat-delivery-l2',
      title: { en: 'Read the order', id: 'Membaca pesanan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: ORDER,
          question: say(['外卖', '送', '到', '哪儿', '？'], 'Where is the delivery going?', 'Pesanan diantar ke mana?'),
          answer: 4,
        },
        {
          kind: K.Spot,
          material: ORDER,
          question: say(['菜', '里', '不', '要', '放', '什么', '？'], 'What should they leave out of the food?', 'Apa yang tidak boleh dimasukkan ke makanan?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: ORDER,
          question: say(['外卖', '多', '长', '时间', '能', '到', '？'], 'How long until the delivery arrives?', 'Berapa lama pesanan sampai?'),
          answer: 5,
        },
        {
          kind: K.Spot,
          material: ORDER,
          question: say(['筷子', '和', '勺子', '呢', '？'], 'What about chopsticks and a spoon?', 'Bagaimana dengan sumpit dan sendok?'),
          answer: 3,
        },
        {
          kind: K.Build,
          sentence: say(['我', '要', '一', '个', '牛肉', '面', '，', '微辣', '，', '不', '要', '香菜', '。'], "I'd like a beef noodles, mildly spicy, no coriander.", 'Saya pesan satu mi daging sapi, sedikit pedas, tanpa daun ketumbar.'),
          distractors: ['餐具', '米饭'],
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['你', '能', '吃', '辣', '吗', '？'], 'Can you eat spicy food?', 'Kamu bisa makan pedas?'),
          options: [
            say(['一点儿', '可以', '，', '我', '一般', '要', '微辣', '。'], 'A little. I usually get mildly spicy.', 'Sedikit bisa, biasanya saya pesan sedikit pedas.'),
            say(['我', '不', '要', '餐具', '。'], "I don't want cutlery.", 'Saya tidak perlu alat makan.'),
            say(['我', '在', '三', '号', '楼', '。'], "I'm in Building 3.", 'Saya di Gedung 3.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-eat-delivery-l3',
      title: { en: "The rider's call", id: 'Telepon dari kurir' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: ARRIVED,
          options: [
            { reply: BUILDING },
            { reply: say(['我', '要', '微辣', '。'], "I'd like it mildly spicy.", 'Saya mau sedikit pedas.'), reaction: say(['菜', '已经', '做', '好', '了', '。', '你', '在', '哪儿', '？'], "The food's already made. Where are you?", 'Makanannya sudah jadi. Kamu di mana?') },
            { reply: say(['我', '不', '是', '骑手', '。'], "I'm not a rider.", 'Saya bukan kurir.'), reaction: NOT_UNDERSTOOD },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(ARRIVED), me(BUILDING)],
          prompt: GATE,
          options: [
            { reply: COMING },
            { reply: say(['我', '在', '三', '号', '楼', '。'], "I'm in Building 3.", 'Saya di Gedung 3.'), reaction: say(['我', '知道', '，', '可是', '我', '不', '能', '进', '去', '。'], "I know, but I can't go in.", 'Saya tahu, tapi saya tidak bisa masuk.') },
            { reply: say(['不', '要', '餐具', '。'], 'No cutlery.', 'Tanpa alat makan.'), reaction: say(['好', '，', '你', '能', '来', '东', '门', '吗', '？'], 'OK… can you come to the East Gate?', 'Oke… bisa ke Gerbang Timur?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: LATE,
          options: [
            { reply: WAIT },
            { reply: say(['你', '是', '谁', '？'], 'Who are you?', 'Kamu siapa?'), reaction: say(['我', '是', '骑手', '，', '给', '你', '送', '外卖', '的', '。'], "I'm the rider bringing your food.", 'Saya kurir yang mengantar makananmu.') },
            { reply: say(['我', '要', '米饭', '。'], "I'd like rice.", 'Saya mau nasi.'), reaction: NOT_UNDERSTOOD },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(LATE), me(WAIT)],
          prompt: say(['谢谢', '！', '到', '了', '我', '给', '你', '打', '电话', '。'], "Thanks! I'll call you when I get there.", 'Terima kasih! Nanti saya telepon kalau sudah sampai.'),
          options: [
            { reply: say(['好', '的', '，', '路上', '小心', '。'], 'OK, take care on the road.', 'Oke, hati-hati di jalan.') },
            { reply: say(['我', '不', '等', '了', '。'], "I won't wait.", 'Saya tidak mau menunggu.'), reaction: say(['对不起', '，', '我', '很', '快', '就', '到', '。'], "Sorry, I'll be there very soon.", 'Maaf, sebentar lagi saya sampai.') },
            { reply: say(['你', '在', '哪儿', '？'], 'Where are you?', 'Kamu di mana?'), reaction: say(['我', '在', '路上', '，', '十', '分钟', '到', '。'], "I'm on the way, ten minutes.", 'Saya di jalan, sepuluh menit lagi.') },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['请', '把', '外卖', '放', '在', '门口', '，', '谢谢', '。'], 'Please leave the delivery at the door, thanks.', 'Tolong taruh pesanannya di depan pintu, terima kasih.') },
      ],
    },
    {
      id: 'life-eat-delivery-l4',
      title: { en: 'Challenge: wrong order', id: 'Tantangan: pesanan salah' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['你好', '，', '你', '的', '外卖', '我', '放', '在', '三', '号', '楼', '门口', '了', '，', '请', '快', '一点儿', '来', '拿', '。'],
            'Hi, I left your delivery at the door of Building 3, please come and get it soon.',
            'Halo, pesananmu saya taruh di depan pintu Gedung 3, tolong cepat diambil.',
          ),
          question: { en: 'Where is your food?', id: 'Di mana makananmu?' },
          options: [
            { en: 'At the door of Building 3', id: 'Di depan pintu Gedung 3' },
            { en: 'At the East Gate', id: 'Di Gerbang Timur' },
            { en: 'Still at the restaurant', id: 'Masih di restoran' },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['你好', '，', '请问', '有', '什么', '问题', '？'], 'Hello, what seems to be the problem?', 'Halo, ada masalah apa?'),
          options: [
            say(['我', '写', '了', '微辣', '，', '可是', '这个', '面', '太', '辣', '了', '。'], 'I wrote mildly spicy, but these noodles are far too spicy.', 'Saya tulis sedikit pedas, tapi mi ini terlalu pedas.'),
            say(['我', '的', '地址', '是', '三', '号', '楼', '。'], 'My address is Building 3.', 'Alamat saya Gedung 3.'),
            say(['我', '不', '要', '餐具', '。'], "I don't want cutlery.", 'Saya tidak perlu alat makan.'),
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['对不起', '，', '是', '我们', '做', '错', '了', '。', '我们', '再', '给', '你', '做', '一', '个', '，', '不', '要', '钱', '。'],
            "Sorry, we made a mistake. We'll make you another one, free of charge.",
            'Maaf, kami yang salah. Kami buatkan satu lagi, gratis.',
          ),
          question: { en: 'What will the restaurant do?', id: 'Apa yang akan dilakukan restoran?' },
          options: [
            { en: 'Make a new one for free', id: 'Membuat yang baru secara gratis' },
            { en: 'Give you more rice', id: 'Memberi nasi tambahan' },
            { en: 'Nothing; it was your mistake', id: 'Tidak ada; itu salahmu' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['新', '的', '面', '还是', '微辣', '吗', '？'], 'Should the new noodles still be mildly spicy?', 'Mi yang baru tetap sedikit pedas?'),
          options: [
            { reply: say(['这', '次', '不', '要', '辣', '的', '，', '谢谢', '。'], 'Not spicy at all this time, thanks.', 'Kali ini tidak pedas sama sekali, terima kasih.') },
            { reply: say(['我', '在', '东', '门', '。'], "I'm at the East Gate.", 'Saya di Gerbang Timur.'), reaction: say(['好', '，', '那', '辣', '不', '辣', '？'], 'OK, and spicy or not?', 'Oke, pedas atau tidak?') },
            { reply: say(['我', '是', '骑手', '。'], "I'm the rider.", 'Saya kurirnya.'), reaction: NOT_UNDERSTOOD },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '的', '备注', '是', '微辣', '，', '不', '要', '香菜', '。'], 'My note says mildly spicy, no coriander.', 'Catatan saya: sedikit pedas, tanpa daun ketumbar.'),
          distractors: ['餐具', '地址'],
        },
        { kind: K.Speak, sentence: say(['你好', '，', '我', '的', '外卖', '送', '错', '了', '。'], 'Hi, my delivery is wrong.', 'Halo, pesanan saya salah antar.') },
      ],
    },
  ],
};
