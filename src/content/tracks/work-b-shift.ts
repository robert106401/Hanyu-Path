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

/** LOG is the page Adi writes in the shift book at the end of his night shift (20:00–8:00). */
const LOG: Material = {
  kind: MaterialKind.Notice,
  title: say(['昨天', '晚上', '的', '班'], 'Last night\'s shift', 'Sif tadi malam'),
  rows: [
    { words: say(['完成', '的', '工单'], 'Work orders done', 'Perintah kerja selesai'), side: '12' },
    { words: say(['还', '没有', '完成', '的', '工单'], 'Work orders still open', 'Perintah kerja belum selesai'), side: '3' },
    { words: say(['巡检'], 'Inspection rounds', 'Patroli inspeksi'), side: '22:00 · 2:00 · 5:00' },
    { words: say(['材料', '到', '晚', '了'], 'Materials arrived late', 'Material datang terlambat'), side: '3:10' },
    { words: say(['五', '号', '门', '的', '灯', '坏', '了'], 'Light at door 5 broken', 'Lampu pintu 5 rusak'), side: '4:30' },
  ],
};

const HOW_Q = say(['阿迪', '，', '昨天', '晚上', '怎么样', '？'], 'Adi, how was last night?', 'Adi, bagaimana tadi malam?');
const NUMBERS = say(
  ['十', '五', '个', '工单', '完成', '了', '十', '二', '个', '，', '还', '有', '三', '个', '。'],
  'Of fifteen work orders, twelve are done and three are left.',
  'Dari lima belas perintah kerja, dua belas selesai, tinggal tiga.',
);
const WHY_Q = say(['那', '三', '个', '为什么', '没有', '做', '完', '？'], "Why weren't those three finished?", 'Kenapa yang tiga itu belum selesai?');
const REASON = say(
  ['材料', '到', '晚', '了', '，', '三', '点', '十', '分', '才', '到', '。', '我', '已经', '写', '在', '本子', '上', '了', '。'],
  "The materials came late, not until ten past three. I've written it in the book.",
  'Materialnya terlambat, baru datang jam tiga lewat sepuluh. Sudah saya tulis di buku.',
);
const LIGHT = say(
  ['五', '号', '门', '的', '灯', '坏', '了', '，', '我', '已经', '告诉', '王工', '，', '他', '上午', '来', '修', '。'],
  "The light at door 5 is broken. I've told Wang Gong; he's coming to fix it this morning.",
  'Lampu pintu 5 rusak. Sudah saya beri tahu Wang Gong, pagi ini dia datang memperbaiki.',
);
const LEFT = say(
  ['还', '有', '三', '个', '工单', '没有', '做', '完', '。'],
  'There are still three work orders not finished.',
  'Masih ada tiga perintah kerja yang belum selesai.',
);

/**
 * WORK_B_SHIFT is unit 2 of the work line's industrial-park pack. At eight in the morning Adi
 * hands his night shift over to the day foreman 刘师傅: numbers first, then what is unfinished and
 * why, then the broken light, and he does not leave until the day shift has heard it all. Scene
 * words: 工单, 巡检. All text is original.
 */
export const WORK_B_SHIFT: Unit = {
  id: 'work-b-shift',
  level: 4,
  title: { en: 'Hand over a shift', id: 'Serah terima sif' },
  scene: {
    en: 'At the end of a night shift Adi tells the day foreman what was done, what is left and why',
    id: 'Di akhir sif malam Adi memberi tahu mandor sif pagi apa yang sudah selesai, apa yang tersisa, dan kenapa',
  },
  goal: {
    en: "I can read a shift log and tell the next shift what happened, with numbers and times, and what is still unfinished and why.",
    id: 'Saya bisa membaca catatan sif dan memberi tahu sif berikutnya apa yang terjadi, dengan angka dan jam, serta apa yang belum selesai dan alasannya.',
  },
  emblem: '班',
  lessons: [
    {
      id: 'work-b-shift-l1',
      title: { en: 'Orders and rounds', id: 'Perintah kerja dan patroli' },
      teaches: ['工单', '巡检'],
      exercises: [
        {
          kind: K.NewWord,
          word: '工单',
          example: say(['今天', '晚上', '一共', '有', '十', '五', '个', '工单', '。'], 'There are fifteen work orders in all tonight.', 'Malam ini ada lima belas perintah kerja.'),
        },
        {
          kind: K.NewWord,
          word: '巡检',
          example: say(['晚上', '每', '三', '个', '小时', '巡检', '一', '次', '。'], 'At night we do an inspection round every three hours.', 'Malam hari patroli inspeksi setiap tiga jam sekali.'),
        },
        { kind: K.ChooseMeaning, word: '工单', options: ['工单', '表格', '材料'] },
        { kind: K.Listen, word: '巡检', options: ['巡检', '检查', '工单'] },
        { kind: K.Match, words: ['工单', '巡检', '材料', '下班', '完成'] },
        {
          kind: K.Build,
          sentence: say(['我', '昨天', '晚上', '巡检', '了', '三', '次', '。'], 'I did three inspection rounds last night.', 'Tadi malam saya patroli inspeksi tiga kali.'),
          distractors: ['工单', '早上'],
        },
      ],
    },
    {
      id: 'work-b-shift-l2',
      title: { en: 'The shift book', id: 'Buku catatan sif' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Engineer,
          audio: say(
            ['阿迪', '，', '材料', '今天', '会', '到', '得', '晚', '一点儿', '，', '可能', '三', '点', '左右', '，', '到', '了', '以后', '先', '做', '那', '三', '个', '工单', '。'],
            'Adi, the materials will be late today, maybe around three. When they come, do those three work orders first.',
            'Adi, materialnya hari ini agak terlambat, mungkin sekitar jam tiga. Begitu datang, kerjakan dulu tiga perintah kerja itu.',
          ),
          question: { en: 'What does Wang Gong want?', id: 'Apa yang diminta Wang Gong?' },
          options: [
            { en: 'Do the three work orders first when the late materials arrive', id: 'Kerjakan tiga perintah kerja dulu setelah material yang terlambat datang' },
            { en: 'Stop work at three and wait for him', id: 'Berhenti kerja jam tiga dan menunggunya' },
            { en: 'Send the three work orders back', id: 'Kembalikan tiga perintah kerja itu' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: LOG,
          question: say(['还', '有', '几', '个', '工单', '没有', '完成', '？'], 'How many work orders are still open?', 'Masih ada berapa perintah kerja yang belum selesai?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: LOG,
          question: say(['材料', '几', '点', '到', '的', '？'], 'What time did the materials arrive?', 'Material datang jam berapa?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Foreman,
          audio: say(
            ['晚上', '的', '班', '注意', '，', '外面', '下', '大', '雨', '，', '巡检', '的', '时候', '路', '上', '小心', '，', '有', '问题', '马上', '给', '我', '打', '电话', '。'],
            'Night shift, note: it is pouring outside. Be careful on your inspection rounds, and call me straight away if anything is wrong.',
            'Sif malam, perhatian: di luar hujan deras. Hati-hati di jalan waktu patroli, kalau ada masalah langsung telepon saya.',
          ),
          question: { en: 'What does Master Liu tell the night shift?', id: 'Apa pesan Pak Liu untuk sif malam?' },
          options: [
            { en: "It's raining hard: take care on rounds and call him if there's a problem", id: 'Hujan deras: hati-hati waktu patroli dan telepon dia kalau ada masalah' },
            { en: 'No inspection rounds tonight because of the rain', id: 'Malam ini tidak ada patroli karena hujan' },
            { en: 'Everyone can go home early because of the rain', id: 'Semua boleh pulang cepat karena hujan' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Handing over a shift', id: 'Serah terima sif' },
            body: {
              en: 'In a Chinese factory the rule is 说清楚再走: say it clearly, then go. Write the shift book, and also tell the next shift face to face. Start with the numbers, then what is unfinished and why, then anything they must watch out for. Do not leave before your replacement arrives, even if it is past eight; a quiet handover is how problems get lost between shifts.',
              id: 'Di pabrik Tiongkok aturannya 说清楚再走: jelaskan dulu, baru pergi. Tulis di buku sif, dan sampaikan juga langsung ke sif berikutnya. Mulai dengan angka, lalu apa yang belum selesai dan kenapa, lalu hal yang perlu diwaspadai. Jangan pulang sebelum penggantimu datang, walaupun sudah lewat jam delapan; serah terima yang diam-diam membuat masalah hilang di antara sif.',
            },
            example: LEFT,
          },
        },
      ],
    },
    {
      id: 'work-b-shift-l3',
      title: { en: 'Numbers first', id: 'Angka dulu' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Foreman,
          history: [],
          prompt: HOW_Q,
          options: [
            { reply: NUMBERS },
            {
              reply: say(['差不多', '都', '做', '完', '了', '。'], 'Pretty much all done.', 'Hampir semua selesai.'),
              reaction: say(['差不多', '是', '多少', '？', '说', '数字', '。'], "How much is 'pretty much'? Give me numbers.", "'Hampir' itu berapa? Sebutkan angkanya."),
            },
            {
              reply: say(['挺', '累', '的', '，', '我', '想', '回去', '睡觉', '。'], "Pretty tiring. I want to go and sleep.", 'Capek sekali, saya mau pulang tidur.'),
              reaction: say(['先', '把', '情况', '说', '清楚', '，', '再', '回去', '休息', '。'], 'Tell me what happened first, then go and rest.', 'Jelaskan dulu situasinya, baru pulang istirahat.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Foreman,
          history: [they(HOW_Q), me(NUMBERS)],
          prompt: WHY_Q,
          options: [
            { reply: REASON },
            {
              reply: say(['不', '是', '我', '的', '问题', '。'], "It's not my fault.", 'Bukan salah saya.'),
              reaction: say(['我', '没有', '说', '是', '你', '的', '问题', '，', '我', '要', '知道', '原因', '。'], "I didn't say it was. I need to know the reason.", 'Saya tidak bilang salahmu, saya perlu tahu alasannya.'),
            },
            {
              reply: say(['我', '也', '不', '知道', '。'], "I don't know either.", 'Saya juga tidak tahu.'),
              reaction: say(['你', '昨天', '晚上', '在', '，', '你', '不', '知道', '谁', '知道', '？'], "You were there last night. If you don't know, who does?", 'Kamu yang jaga tadi malam. Kalau kamu tidak tahu, siapa yang tahu?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Foreman,
          history: [they(WHY_Q), me(REASON)],
          prompt: say(['还', '有', '别的', '事', '吗', '？'], 'Anything else?', 'Ada hal lain?'),
          options: [
            { reply: LIGHT },
            {
              reply: say(['没有', '了', '，', '都', '很', '好', '。'], 'No, everything is fine.', 'Tidak ada, semua baik.'),
              reaction: say(['本子', '上', '写', '着', '灯', '坏', '了', '，', '你', '怎么', '不', '说', '？'], "The book says a light is broken. Why didn't you mention it?", 'Di buku tertulis lampu rusak, kenapa tidak bilang?'),
            },
            {
              reply: say(['我', '下', '次', '再', '告诉', '你', '。'], "I'll tell you next time.", 'Lain kali saya kasih tahu.'),
              reaction: say(['下', '次', '？', '交', '班', '的', '时候', '就', '要', '说', '清楚', '。'], 'Next time? You say it all when you hand over.', 'Lain kali? Waktu serah terima harus dijelaskan.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Engineer,
          prompt: say(['阿迪', '，', '那', '三', '个', '工单', '今天', '几', '点', '能', '做', '完', '？'], 'Adi, when today can those three work orders be finished?', 'Adi, tiga perintah kerja itu hari ini bisa selesai jam berapa?'),
          options: [
            say(['白天', '的', '同事', '接着', '做', '，', '中午', '十', '二', '点', '以前', '能', '做', '完', '。'], 'The day shift is carrying on with them; they can be done before twelve noon.', 'Rekan sif pagi melanjutkan, sebelum jam dua belas siang bisa selesai.'),
            say(['我', '下班', '了', '，', '跟', '我', '没有', '关系', '。'], "I'm off work, it's nothing to do with me.", 'Saya sudah pulang, bukan urusan saya.'),
            say(['五', '号', '门', '的', '灯', '是', '新', '的', '。'], 'The light at door 5 is new.', 'Lampu pintu 5 masih baru.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: NUMBERS },
      ],
    },
    {
      id: 'work-b-shift-l4',
      title: { en: 'Challenge: before you go', id: 'Tantangan: sebelum pulang' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: say(['晚上', '的', '班'], 'Night shift', 'Sif malam'),
          messages: [
            {
              from: Character.Foreman,
              sentence: say(['阿迪', '，', '下班', '以前', '把', '本子', '的', '照片', '发', '到', '微信群', '里', '。'], 'Adi, before you go, post a photo of the shift book in the group.', 'Adi, sebelum pulang, kirim foto buku sif ke grup.'),
            },
          ],
          reply: say(['好', '的', '，', '马上', '发', '。'], 'Sure, sending it now.', 'Baik, segera saya kirim.'),
          distractors: ['工单', '巡检'],
        },
        {
          kind: K.Chat,
          speaker: Character.Foreman,
          history: [],
          prompt: say(['你', '走', '以前', '，', '还', '要', '做', '什么', '？'], 'Before you go, what else do you have to do?', 'Sebelum pulang, apa lagi yang harus kamu lakukan?'),
          options: [
            { reply: say(['等', '白天', '的', '同事', '来', '了', '，', '跟', '他', '说', '清楚', '再', '走', '。'], "Wait for the day-shift colleague, tell him everything, then go.", 'Menunggu rekan sif pagi datang, menjelaskan semuanya, baru pulang.') },
            {
              reply: say(['把', '本子', '放', '在', '桌子', '上', '就', '可以', '走', '了', '。'], 'Leave the book on the table and I can go.', 'Taruh buku di meja, lalu boleh pulang.'),
              reaction: say(['只', '放', '本子', '不', '行', '，', '要', '跟', '他', '说', '清楚', '。'], "Just leaving the book isn't enough. You have to tell him.", 'Cuma menaruh buku tidak cukup, harus dijelaskan ke dia.'),
            },
            {
              reply: say(['八', '点', '一', '到', '就', '走', '，', '这', '是', '规定', '。'], "I go the moment it's eight. That's the rule.", 'Begitu jam delapan langsung pulang, itu aturannya.'),
              reaction: say(['下', '一', '个', '班', '的', '人', '还', '没有', '到', '，', '你', '不', '能', '走', '。'], "The next shift isn't here yet. You can't leave.", 'Sif berikutnya belum datang, kamu belum boleh pulang.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: LOG,
          question: say(['什么', '东西', '坏', '了', '？'], 'What is broken?', 'Apa yang rusak?'),
          answer: 4,
        },
        {
          kind: K.Build,
          sentence: LEFT,
          distractors: ['巡检', '完成'],
        },
        { kind: K.Speak, sentence: LIGHT },
      ],
    },
  ],
};
