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

/** CAPSULE_BOX is the made-up back of a box of cold capsules; the brand and dosage are invented. */
const CAPSULE_BOX: Material = {
  kind: MaterialKind.Notice,
  title: say(['感冒', '胶囊'], 'Cold capsules', 'Kapsul flu'),
  rows: [
    { words: say(['一', '日', '三', '次', '，', '一', '次', '两', '粒'], 'Three times a day, two capsules each time', 'Tiga kali sehari, dua kapsul sekali minum'), side: '1' },
    { words: say(['饭', '后', '用', '温水', '吃'], 'Take after meals with warm water', 'Diminum sesudah makan dengan air hangat'), side: '2' },
    { words: say(['孕妇', '和', '儿童', '不', '能', '吃'], 'Not for pregnant women or children', 'Tidak untuk ibu hamil dan anak-anak'), side: '!' },
    { words: say(['吃', '药', '以后', '不', '要', '开车'], 'Do not drive after taking', 'Jangan menyetir setelah minum'), side: '!' },
    { words: say(['放', '在', '儿童', '拿', '不', '到', '的', '地方'], 'Keep out of reach of children', 'Jauhkan dari jangkauan anak-anak'), side: '3' },
    { words: say(['有效期'], 'Use by', 'Berlaku sampai'), side: '2027.05' },
  ],
};

/** STOMACH_BOX is the made-up label of an old box of stomach tablets found in a drawer; it has expired. */
const STOMACH_BOX: Material = {
  kind: MaterialKind.Notice,
  title: say(['肚子', '疼', '药'], 'Stomach-ache tablets', 'Obat sakit perut'),
  rows: [
    { words: say(['饭', '前', '半', '个', '小时', '吃'], 'Take half an hour before meals', 'Diminum setengah jam sebelum makan'), side: '1' },
    { words: say(['一', '日', '两', '次', '，', '一', '次', '一', '片'], 'Twice a day, one tablet each time', 'Dua kali sehari, satu tablet sekali minum'), side: '2' },
    { words: say(['有效期'], 'Use by', 'Berlaku sampai'), side: '2026.10' },
  ],
};

// The flat-share chat in lesson 3, line by line, so later turns can show what was said before.
const FOUND_BOX = say(
  ['我', '肚子', '疼', '，', '家', '里', '有', '一', '盒', '药', '。', '你', '能', '帮', '我', '看', '一下', '吗', '？'],
  'I have a stomach ache, and there is a box of medicine at home. Can you take a look for me?',
  'Perutku sakit, di rumah ada sekotak obat. Bisa tolong lihatkan?',
);
const SURE_LOOK = say(['好', '，', '我', '看', '一下', '有效期', '。'], "Sure, let me check the use-by date.", 'Oke, saya cek tanggal kedaluwarsanya.');
const STILL_OK = say(['有效期', '是', '什么', '意思', '？', '还', '能', '吃', '吗', '？'], 'What does "use by" mean? Can I still take it?', 'Masa berlaku itu apa? Masih bisa diminum?');
const TOO_OLD = say(
  ['有效期', '到', '去年', '十', '月', '，', '不', '能', '吃', '了', '。'],
  'It was good until last October. You can no longer take it.',
  'Berlakunya sampai Oktober lalu, sudah tidak bisa diminum.',
);
const BUY_NEW = say(['那', '怎么', '办', '？'], 'So what do I do?', 'Lalu bagaimana?');
const GO_PHARMACY = say(
  ['我们', '去', '药店', '买', '新', '的', '吧', '，', '我', '陪', '你', '去', '。'],
  "Let's buy a new box at the pharmacy. I'll go with you.",
  'Ayo beli yang baru di apotek. Saya temani.',
);

/**
 * LIFE_CARE_LABEL is the life line's medicine-label scene: reading dosage, timing, warnings, storage and
 * the use-by date on a Chinese medicine box. HSK 4 because 儿童, 片 and 有效期 (有效 + 期) are level 4;
 * scene words 胶囊, 温水 and 孕妇 are not in the syllabus. Language practice only: the boxes are invented
 * and the unit tells learners to follow a doctor or pharmacist for real medicine.
 */
export const LIFE_CARE_LABEL: Unit = {
  id: 'life-care-label',
  level: 4,
  title: { en: 'Read a medicine box', id: 'Membaca kemasan obat' },
  scene: {
    en: 'Read a medicine box: how much, when, who should not take it, where to keep it and when it expires',
    id: 'Membaca kemasan obat: berapa banyak, kapan, siapa yang tidak boleh, cara menyimpan, dan kapan kedaluwarsa',
  },
  goal: {
    en: 'I can read the dosage, warnings and use-by date on a Chinese medicine box.',
    id: 'Saya bisa membaca aturan pakai, peringatan, dan tanggal kedaluwarsa pada kemasan obat Tiongkok.',
  },
  emblem: '读',
  lessons: [
    {
      id: 'life-care-label-l1',
      title: { en: 'Label words', id: 'Kata-kata label obat' },
      teaches: ['胶囊', '温水', '孕妇'],
      exercises: [
        {
          kind: K.NewWord,
          word: '胶囊',
          example: say(['这', '是', '感冒', '胶囊', '。'], 'These are cold capsules.', 'Ini kapsul flu.'),
        },
        { kind: K.ChooseMeaning, word: '胶囊', options: ['胶囊', '片', '药店'] },
        {
          kind: K.NewWord,
          word: '温水',
          example: say(['饭', '后', '用', '温水', '吃', '。'], 'Take with warm water after meals.', 'Diminum dengan air hangat sesudah makan.'),
        },
        {
          kind: K.NewWord,
          word: '孕妇',
          example: say(['孕妇', '不', '能', '吃', '这', '个', '药', '。'], 'Pregnant women must not take this medicine.', 'Ibu hamil tidak boleh minum obat ini.'),
        },
        { kind: K.Listen, word: '温水', options: ['温水', '胶囊', '孕妇'] },
        { kind: K.Match, words: ['胶囊', '温水', '孕妇', '儿童', '片'] },
        { kind: K.ChooseHanzi, word: '孕妇', options: ['孕妇', '温水', '胶囊'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Reading a Chinese medicine box', id: 'Membaca kemasan obat Tiongkok' },
            body: {
              en: 'Boxes write doses as 一日三次 (three times a day, 日 is the written form of 天) and 一次两粒 or 一次一片 (two capsules, one tablet). 饭前 means before meals, 饭后 after. Warnings often name 孕妇 (pregnant women) and 儿童 (children). The 有效期 line is the use-by date. The boxes in this unit are invented for practice: for real medicine, follow your doctor or pharmacist.',
              id: 'Kemasan menulis dosis sebagai 一日三次 (tiga kali sehari, 日 adalah bentuk tulis dari 天) dan 一次两粒 atau 一次一片 (dua kapsul, satu tablet). 饭前 artinya sebelum makan, 饭后 sesudah makan. Peringatan sering menyebut 孕妇 (ibu hamil) dan 儿童 (anak-anak). Baris 有效期 adalah tanggal kedaluwarsa. Kemasan di unit ini dibuat untuk latihan: untuk obat sungguhan, ikuti dokter atau apoteker.',
            },
            example: say(['一', '日', '三', '次', '，', '一', '次', '两', '粒', '。'], 'Three times a day, two each time.', 'Tiga kali sehari, dua butir sekali minum.'),
          },
        },
      ],
    },
    {
      id: 'life-care-label-l2',
      title: { en: 'Read the capsule box', id: 'Membaca kemasan kapsul' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: CAPSULE_BOX,
          question: say(['一', '天', '吃', '几', '次', '？', '一', '次', '吃', '几', '粒', '？'], 'How many times a day, and how many each time?', 'Berapa kali sehari, dan berapa butir sekali minum?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: CAPSULE_BOX,
          question: say(['用', '什么', '水', '吃', '？'], 'What should you take it with?', 'Diminum dengan air apa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: CAPSULE_BOX,
          question: say(['谁', '不', '能', '吃', '这', '个', '药', '？'], 'Who must not take this medicine?', 'Siapa yang tidak boleh minum obat ini?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: CAPSULE_BOX,
          question: say(['药', '应该', '放', '在', '哪儿', '？'], 'Where should the medicine be kept?', 'Obatnya harus disimpan di mana?'),
          answer: 4,
        },
        {
          kind: K.Build,
          sentence: say(['饭', '后', '用', '温水', '吃', '。'], 'Take with warm water after meals.', 'Diminum dengan air hangat sesudah makan.'),
          distractors: ['孕妇', '胶囊'],
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['这', '个', '胶囊', '饭', '后', '吃', '，', '你', '记', '住', '了', '吗', '？'], 'Take these capsules after meals. Got it?', 'Kapsul ini diminum sesudah makan. Sudah ingat?'),
          options: [
            say(['记', '住', '了', '，', '饭', '后', '用', '温水', '吃', '。'], 'Got it: after meals, with warm water.', 'Ingat, sesudah makan dengan air hangat.'),
            say(['我', '不', '是', '孕妇', '。'], "I'm not pregnant.", 'Saya tidak hamil.'),
            say(['我', '要', '开车', '。'], "I'm going to drive.", 'Saya mau menyetir.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-care-label-l3',
      title: { en: 'Is it still good?', id: 'Masih bisa dipakai?' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: FOUND_BOX,
          options: [
            { reply: say(['我', '也', '不', '饿', '。'], "I'm not hungry either.", 'Saya juga tidak lapar.'), reaction: say(['我', '不', '是', '饿', '，', '是', '肚子', '疼', '。'], "I'm not hungry, I have a stomach ache.", 'Aku bukan lapar, perutku sakit.') },
            { reply: SURE_LOOK },
            { reply: say(['你', '是', '孕妇', '吗', '？'], 'Are you pregnant?', 'Kamu hamil?'), reaction: say(['不', '是', '！', '你', '先', '帮', '我', '看', '看', '药', '。'], 'No! Just look at the medicine for me first.', 'Bukan! Tolong lihat obatnya dulu.') },
          ],
          answer: 1,
        },
        {
          kind: K.Spot,
          material: STOMACH_BOX,
          question: say(['这', '盒', '药', '还', '能', '吃', '吗', '？', '看', '哪', '一', '个', '？'], 'Can this box still be used? Which line tells you?', 'Obat ini masih bisa diminum? Lihat baris mana?'),
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(FOUND_BOX), me(SURE_LOOK)],
          prompt: STILL_OK,
          options: [
            { reply: say(['一', '日', '两', '次', '。'], 'Twice a day.', 'Dua kali sehari.'), reaction: say(['我', '问', '的', '是', '，', '还', '能', '吃', '吗', '？'], "What I'm asking is: can I still take it?", 'Yang aku tanya: masih bisa diminum?') },
            { reply: say(['能', '吃', '，', '没有', '问题', '。'], "Yes, it's fine.", 'Bisa, tidak masalah.'), reaction: say(['你', '再', '仔细', '看', '看', '，', '现在', '是', '十', '二', '月', '。'], "Look again carefully; it's December now.", 'Lihat lagi baik-baik, sekarang sudah Desember.') },
            { reply: TOO_OLD },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(STILL_OK), me(TOO_OLD)],
          prompt: BUY_NEW,
          options: [
            { reply: GO_PHARMACY },
            { reply: say(['你', '吃', '两', '片', '吧', '。'], 'Take two tablets.', 'Minum dua tablet saja.'), reaction: say(['可是', '它', '已经', '过', '了', '有效期', '啊', '。'], "But it's already past its use-by date.", 'Tapi sudah lewat masa berlakunya.') },
            { reply: say(['放', '在', '冰箱', '里', '吧', '。'], 'Put it in the fridge.', 'Taruh di kulkas saja.'), reaction: say(['放', '在', '冰箱', '里', '也', '不', '能', '吃', '了', '。'], "Even in the fridge it's no good any more.", 'Di kulkas pun sudah tidak bisa diminum.') },
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: TOO_OLD,
        },
      ],
    },
    {
      id: 'life-care-label-l4',
      title: { en: 'Challenge: follow the label', id: 'Tantangan: ikuti label' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['这', '个', '胶囊', '一', '天', '两', '次', '，', '一', '次', '一', '粒', '，', '饭', '后', '用', '温水', '吃', '。'],
            'These capsules: twice a day, one each time, after meals with warm water.',
            'Kapsul ini dua kali sehari, satu butir sekali minum, sesudah makan dengan air hangat.',
          ),
          question: { en: 'How should you take the capsules?', id: 'Bagaimana cara minum kapsulnya?' },
          options: [
            { en: 'Twice a day, one each time, after meals with warm water', id: 'Dua kali sehari, satu butir, sesudah makan dengan air hangat' },
            { en: 'Three times a day, two each time, before meals', id: 'Tiga kali sehari, dua butir, sebelum makan' },
            { en: 'Once a day, with cold water', id: 'Sekali sehari, dengan air dingin' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: STOMACH_BOX,
          question: say(['这', '个', '药', '什么', '时候', '吃', '？'], 'When do you take this medicine?', 'Kapan obat ini diminum?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: CAPSULE_BOX,
          question: say(['朋友', '要', '开车', '回', '家', '，', '应该', '看', '哪', '一', '个', '？'], 'Your friend is driving home. Which line should they read?', 'Temanmu mau menyetir pulang. Baris mana yang harus dibaca?'),
          answer: 3,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: say(['我', '姐姐', '是', '孕妇', '，', '她', '也', '感冒', '了', '，', '能', '吃', '这', '个', '吗', '？'], 'My sister is pregnant and has a cold too. Can she take this?', 'Kakakku sedang hamil dan juga flu. Boleh minum ini?'),
          options: [
            { reply: say(['不', '能', '，', '上面', '写', '着', '孕妇', '不', '能', '吃', '。', '最好', '问', '医生', '。'], 'No, it says pregnant women must not take it. Best to ask a doctor.', 'Tidak boleh, tertulis ibu hamil tidak boleh minum. Sebaiknya tanya dokter.') },
            { reply: say(['能', '，', '一', '次', '两', '粒', '。'], 'Yes, two each time.', 'Boleh, dua butir sekali minum.'), reaction: say(['你', '再', '看', '看', '，', '上面', '写', '着', '孕妇', '。'], 'Look again; it mentions pregnant women.', 'Lihat lagi, di situ tertulis ibu hamil.') },
            { reply: say(['用', '温水', '吃', '。'], 'Take it with warm water.', 'Minum dengan air hangat.'), reaction: say(['我', '是', '问', '孕妇', '能', '不', '能', '吃', '。'], "I'm asking whether a pregnant woman can take it.", 'Aku tanya, ibu hamil boleh minum atau tidak.') },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['孕妇', '和', '儿童', '不', '能', '吃', '。'], 'Not for pregnant women or children.', 'Tidak untuk ibu hamil dan anak-anak.'),
          distractors: ['温水', '胶囊'],
        },
        {
          kind: K.Speak,
          sentence: say(['饭', '后', '用', '温水', '吃', '。'], 'Take with warm water after meals.', 'Diminum dengan air hangat sesudah makan.'),
        },
      ],
    },
  ],
};
