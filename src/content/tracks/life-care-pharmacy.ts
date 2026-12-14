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

/** COLD_BOX is the made-up side panel of a box of cold medicine. */
const COLD_BOX: Material = {
  kind: MaterialKind.Notice,
  title: say(['感冒', '药'], 'Cold medicine', 'Obat flu'),
  rows: [
    { words: say(['一', '天', '三', '次'], 'Three times a day', 'Tiga kali sehari'), side: '1' },
    { words: say(['一', '次', '两', '粒'], 'Two pills each time', 'Dua butir sekali minum'), side: '2' },
    { words: say(['饭', '后', '吃'], 'Take after meals', 'Diminum sesudah makan'), side: '3' },
    { words: say(['吃', '药', '以后', '不', '要', '开车'], 'Do not drive after taking it', 'Jangan menyetir setelah minum obat'), side: '!' },
  ],
};

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const WHATS_WRONG = say(['你好', '，', '你', '哪儿', '不', '舒服', '？'], "Hello, what's bothering you?", 'Halo, apa keluhannya?');
const SORE = say(
  ['我', '嗓子', '疼', '，', '还', '有点儿', '发烧', '。'],
  'I have a sore throat and a bit of a fever.',
  'Tenggorokan saya sakit, dan agak demam.',
);
const HOW_LONG = say(['发烧', '多', '长', '时间', '了', '？'], 'How long have you had the fever?', 'Sudah berapa lama demamnya?');
const TWO_DAYS = say(['两', '天', '了', '。'], 'Two days.', 'Sudah dua hari.');
const ALLERGIC = say(['你', '对', '什么', '药', '过敏', '吗', '？'], 'Are you allergic to any medicine?', 'Apakah kamu alergi obat tertentu?');
const NOT_ALLERGIC = say(['没有', '，', '我', '不', '过敏', '。'], "No, I'm not allergic.", 'Tidak, saya tidak alergi.');
const TAKE_THIS = say(
  ['这', '个', '感冒', '药', '，', '一', '天', '三', '次', '，', '一', '次', '两', '粒', '，', '饭', '后', '吃', '。'],
  'This cold medicine: three times a day, two pills each time, after meals.',
  'Obat flu ini: tiga kali sehari, dua butir sekali minum, sesudah makan.',
);
const HOW_MUCH = say(['好', '，', '谢谢', '！', '多少', '钱', '？'], 'OK, thank you! How much is it?', 'Oke, terima kasih! Berapa harganya?');

/**
 * LIFE_CARE_PHARMACY is the life line's pharmacy scene: saying what hurts, answering the
 * pharmacist's questions, reading a medicine box and following its directions. HSK 3 words
 * plus three scene words (嗓子, 过敏, 粒) the 2025 syllabus does not list.
 */
export const LIFE_CARE_PHARMACY: Unit = {
  id: 'life-care-pharmacy',
  level: 3,
  title: { en: 'At the pharmacy', id: 'Di apotek' },
  scene: {
    en: 'At a pharmacy: describe a cold, answer the pharmacist and read the medicine box',
    id: 'Di apotek: menjelaskan gejala flu, menjawab apoteker, dan membaca kemasan obat',
  },
  goal: {
    en: 'I can say what is wrong, buy cold medicine and understand how to take it.',
    id: 'Saya bisa menjelaskan keluhan, membeli obat flu, dan memahami cara meminumnya.',
  },
  emblem: '药',
  lessons: [
    {
      id: 'life-care-pharmacy-l1',
      title: { en: 'Pharmacy words', id: 'Kata-kata apotek' },
      teaches: ['嗓子', '过敏', '粒'],
      exercises: [
        {
          kind: K.NewWord,
          word: '嗓子',
          example: say(['我', '嗓子', '疼', '。'], 'I have a sore throat.', 'Tenggorokan saya sakit.'),
        },
        { kind: K.ChooseMeaning, word: '嗓子', options: ['嗓子', '发烧', '感冒'] },
        {
          kind: K.NewWord,
          word: '过敏',
          example: say(['我', '对', '牛奶', '过敏', '。'], "I'm allergic to milk.", 'Saya alergi susu.'),
        },
        {
          kind: K.NewWord,
          word: '粒',
          example: say(['一', '次', '两', '粒', '。'], 'Two pills each time.', 'Dua butir sekali minum.'),
        },
        { kind: K.Listen, word: '过敏', options: ['过敏', '嗓子', '发烧'] },
        { kind: K.Match, words: ['嗓子', '过敏', '粒', '发烧', '药店'] },
        { kind: K.ChooseHanzi, word: '粒', options: ['粒', '嗓子', '过敏'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Chinese pharmacies', id: 'Apotek di Tiongkok' },
            body: {
              en: 'Look for a green cross. Pharmacists will suggest medicine for a cold, a sore throat or an upset stomach, but antibiotics need a doctor\'s prescription. Directions are written as 一天三次 (three times a day) and 一次两粒 (two pills each time). Capsule shells are often made of gelatin; if you avoid pork, ask for tablets. Friends will tell you to 多喝热水, drink plenty of hot water.',
              id: 'Carilah tanda salib hijau. Apoteker bisa menyarankan obat untuk flu, sakit tenggorokan, atau sakit perut, tetapi antibiotik perlu resep dokter. Aturan pakai ditulis 一天三次 (tiga kali sehari) dan 一次两粒 (dua butir sekali minum). Cangkang kapsul sering dibuat dari gelatin; kalau kamu tidak makan babi, mintalah tablet. Teman-teman akan menyuruhmu 多喝热水, banyak minum air hangat.',
            },
            example: say(['多', '喝', '热', '水', '！'], 'Drink plenty of hot water!', 'Banyak minum air hangat!'),
          },
        },
      ],
    },
    {
      id: 'life-care-pharmacy-l2',
      title: { en: 'Read the medicine box', id: 'Membaca kemasan obat' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: COLD_BOX,
          question: say(['一', '天', '吃', '几', '次', '？'], 'How many times a day?', 'Berapa kali sehari?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: COLD_BOX,
          question: say(['一', '次', '吃', '几', '粒', '？'], 'How many pills each time?', 'Berapa butir sekali minum?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: COLD_BOX,
          question: say(['什么', '时候', '吃', '？'], 'When do you take it?', 'Kapan diminum?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['我', '嗓子', '疼', '，', '还', '有点儿', '发烧', '。'], 'I have a sore throat and a bit of a fever.', 'Tenggorokan saya sakit, dan agak demam.'),
          distractors: ['粒', '过敏'],
        },
        {
          kind: K.Spot,
          material: COLD_BOX,
          question: say(['吃', '了', '这', '个', '药', '，', '不', '能', '做', '什么', '？'], "After taking this medicine, what mustn't you do?", 'Setelah minum obat ini, apa yang tidak boleh dilakukan?'),
          answer: 3,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: WHATS_WRONG,
          options: [
            say(['我', '嗓子', '疼', '。'], 'I have a sore throat.', 'Tenggorokan saya sakit.'),
            say(['我', '要', '一', '张', '票', '。'], "I'd like a ticket.", 'Saya mau satu tiket.'),
            say(['一', '天', '三', '次', '。'], 'Three times a day.', 'Tiga kali sehari.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-care-pharmacy-l3',
      title: { en: 'Talk to the pharmacist', id: 'Bicara dengan apoteker' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: WHATS_WRONG,
          options: [
            { reply: SORE },
            { reply: say(['我', '要', '一', '个', '房间', '。'], "I'd like a room.", 'Saya mau satu kamar.'), reaction: say(['这', '里', '是', '药店', '。', '你', '哪儿', '不', '舒服', '？'], "This is a pharmacy. What's bothering you?", 'Ini apotek. Apa keluhannya?') },
            { reply: say(['我', '很', '好', '，', '谢谢', '。'], "I'm fine, thanks.", 'Saya baik, terima kasih.'), reaction: say(['那', '你', '想', '买', '什么', '药', '？'], 'Then what medicine would you like?', 'Kalau begitu, mau beli obat apa?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(WHATS_WRONG), me(SORE)],
          prompt: HOW_LONG,
          options: [
            { reply: say(['两', '粒', '。'], 'Two pills.', 'Dua butir.'), reaction: say(['不', '是', '，', '你', '发烧', '几', '天', '了', '？'], 'No, how many days have you had a fever?', 'Bukan, sudah berapa hari demamnya?') },
            { reply: TWO_DAYS },
            { reply: say(['三', '十', '块', '。'], 'Thirty yuan.', 'Tiga puluh yuan.'), reaction: say(['我', '问', '你', '发烧', '多', '长', '时间', '了', '。'], "I'm asking how long you've had the fever.", 'Saya tanya sudah berapa lama demamnya.') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(HOW_LONG), me(TWO_DAYS)],
          prompt: ALLERGIC,
          options: [
            { reply: say(['我', '嗓子', '疼', '。'], 'I have a sore throat.', 'Tenggorokan saya sakit.'), reaction: say(['我', '知道', '。', '你', '对', '药', '过敏', '吗', '？'], 'I know. Are you allergic to any medicine?', 'Saya tahu. Kamu alergi obat?') },
            { reply: say(['我', '不', '吃', '药', '。'], "I don't take medicine.", 'Saya tidak minum obat.'), reaction: say(['你', '不', '吃', '药', '，', '那', '要', '多', '喝', '热', '水', '。'], "If you won't take medicine, drink lots of hot water.", 'Kalau tidak mau minum obat, banyak minum air hangat ya.') },
            { reply: NOT_ALLERGIC },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [they(ALLERGIC), me(NOT_ALLERGIC)],
          prompt: TAKE_THIS,
          options: [
            { reply: HOW_MUCH },
            { reply: say(['我', '不', '喜欢', '吃', '饭', '。'], "I don't like eating meals.", 'Saya tidak suka makan.'), reaction: say(['这', '个', '药', '要', '饭', '后', '吃', '。'], 'This medicine has to be taken after a meal.', 'Obat ini harus diminum sesudah makan.') },
            { reply: say(['我', '要', '开车', '。'], "I'm going to drive.", 'Saya mau menyetir.'), reaction: say(['吃', '药', '以后', '不', '要', '开车', '。'], "Don't drive after taking the medicine.", 'Jangan menyetir setelah minum obat.') },
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: SORE,
        },
      ],
    },
    {
      id: 'life-care-pharmacy-l4',
      title: { en: 'Challenge: a cold abroad', id: 'Tantangan: flu di negeri orang' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['你', '感冒', '了', '？', '多', '喝', '热', '水', '，', '多', '休息', '。', '我', '家', '旁边', '有', '一', '个', '药店', '。'],
            "You've caught a cold? Drink lots of hot water and rest. There's a pharmacy next to my place.",
            'Kamu flu? Banyak minum air hangat dan istirahat. Ada apotek di sebelah rumahku.',
          ),
          question: { en: 'What does your friend suggest?', id: 'Apa saran temanmu?' },
          options: [
            { en: 'Hot water, rest, and the pharmacy next to their home', id: 'Air hangat, istirahat, dan apotek di sebelah rumahnya' },
            { en: 'Cold drinks and the hospital', id: 'Minuman dingin dan rumah sakit' },
            { en: 'Go back to work tomorrow', id: 'Kembali kerja besok' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['这', '个', '药', '里', '有', '牛奶', '，', '你', '可以', '吃', '吗', '？'], 'This medicine contains milk. Can you take it?', 'Obat ini mengandung susu. Kamu boleh meminumnya?'),
          options: [
            { reply: say(['不', '行', '，', '我', '对', '牛奶', '过敏', '。'], "No, I'm allergic to milk.", 'Tidak bisa, saya alergi susu.') },
            { reply: say(['我', '嗓子', '不', '疼', '。'], "My throat doesn't hurt.", 'Tenggorokan saya tidak sakit.'), reaction: say(['我', '是', '问', '，', '你', '对', '牛奶', '过敏', '吗', '？'], "I'm asking whether you're allergic to milk.", 'Maksud saya, kamu alergi susu?') },
            { reply: say(['我', '喜欢', '喝', '牛奶', '。'], 'I like drinking milk.', 'Saya suka minum susu.'), reaction: say(['那', '你', '不', '过敏', '，', '可以', '吃', '。'], "Then you're not allergic; you can take it.", 'Berarti kamu tidak alergi, boleh diminum.') },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['那', '你', '吃', '这', '个', '，', '一', '天', '两', '次', '，', '一', '次', '一', '粒', '。'],
            'Then take this one: twice a day, one pill each time.',
            'Kalau begitu minum yang ini: dua kali sehari, satu butir sekali minum.',
          ),
          question: { en: 'How should you take the new medicine?', id: 'Bagaimana cara minum obat yang baru?' },
          options: [
            { en: 'Twice a day, one pill each time', id: 'Dua kali sehari, satu butir sekali minum' },
            { en: 'Three times a day, two pills each time', id: 'Tiga kali sehari, dua butir sekali minum' },
            { en: 'Once a day, after dinner', id: 'Sekali sehari, sesudah makan malam' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '对', '牛奶', '过敏', '。'], "I'm allergic to milk.", 'Saya alergi susu.'),
          distractors: ['嗓子', '粒'],
        },
        {
          kind: K.Spot,
          material: COLD_BOX,
          question: say(['我', '下午', '要', '开车', '。', '我', '应该', '看', '哪', '一', '个', '？'], "I'm driving this afternoon. Which line should I read?", 'Sore ini saya mau menyetir. Baris mana yang harus saya baca?'),
          answer: 3,
        },
        {
          kind: K.Speak,
          sentence: say(['我', '对', '牛奶', '过敏', '。'], "I'm allergic to milk.", 'Saya alergi susu.'),
        },
      ],
    },
  ],
};
