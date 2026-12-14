import {
  Character,
  ExerciseKind as K,
  MaterialKind,
  OverhearSetting,
  type Material,
  type Sentence,
  type Token,
  type Unit,
} from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** RULES is the notice by the lift of the international students' building (made up for the course). */
const RULES: Material = {
  kind: MaterialKind.Notice,
  title: say(['留学生', '楼', '规定'], 'Residence rules', 'Aturan asrama'),
  rows: [
    { words: say(['门禁', '晚上', '十', '一', '点'], 'Doors close at 11 pm', 'Pintu ditutup jam 11 malam'), side: '23:00' },
    { words: say(['晚上', '十', '点', '以后', '请', '安静'], 'Quiet after 10 pm', 'Harap tenang setelah jam 10 malam'), side: '22:00' },
    { words: say(['洗衣房', '在', '一', '楼'], 'The laundry room is on the ground floor', 'Ruang cuci di lantai 1'), side: '1F' },
    { words: say(['东西', '坏', '了', '找', '一', '楼', '办公室'], 'If something breaks, go to the office on the ground floor', 'Kalau ada yang rusak, lapor ke kantor lantai 1'), side: '101' },
  ],
};

/**
 * STUDY_ARRIVE_ROOM is station 2, unit 3 of the study line. Rizky moves into the international
 * students' building (宿舍 is HSK 5, so the course says 留学生楼), reads the rules, reports a broken
 * air conditioner and a cold shower to the office on the ground floor, and agrees quiet hours with
 * his roommate Nurlan. Scene words: 门禁, 洗衣房. All text is original.
 */
export const STUDY_ARRIVE_ROOM: Unit = {
  id: 'study-arrive-room',
  level: 4,
  title: { en: 'Move into the residence', id: 'Pindah ke asrama' },
  scene: {
    en: 'Rizky reads the residence rules, gets the air conditioner fixed and agrees quiet hours with Nurlan',
    id: 'Rizky membaca aturan asrama, meminta AC diperbaiki, dan menyepakati jam tenang dengan Nurlan',
  },
  goal: {
    en: 'I can understand residence rules, report something broken and ask for a repair, and agree on habits with a roommate.',
    id: 'Saya bisa memahami aturan asrama, melaporkan barang rusak dan minta diperbaiki, serta menyepakati kebiasaan dengan teman sekamar.',
  },
  emblem: '楼',
  lessons: [
    {
      id: 'study-arrive-room-l1',
      title: { en: 'Our building', id: 'Gedung kami' },
      teaches: ['门禁', '洗衣房'],
      exercises: [
        {
          kind: K.NewWord,
          word: '门禁',
          example: say(['留学生', '楼', '的', '门禁', '是', '晚上', '十', '一', '点', '。'], 'The residence doors close at 11 pm.', 'Pintu asrama ditutup jam 11 malam.'),
        },
        {
          kind: K.NewWord,
          word: '洗衣房',
          example: say(['洗衣房', '在', '一', '楼', '，', '要', '刷', '学生', '证', '。'], 'The laundry room is on the ground floor; you tap your student card.', 'Ruang cuci di lantai 1, pakai kartu mahasiswa.'),
        },
        {
          kind: K.NewWord,
          word: '修',
          example: say(['空调', '坏', '了', '，', '师傅', '下午', '来', '修', '。'], 'The air conditioner is broken; the repairman comes this afternoon.', 'AC-nya rusak, tukang datang memperbaiki sore ini.'),
        },
        { kind: K.Match, words: ['门禁', '洗衣房', '空调', '修', '安静'] },
        { kind: K.ChooseMeaning, word: '门禁', options: ['门禁', '门口', '洗衣房'] },
        { kind: K.Listen, word: '洗衣房', options: ['洗衣房', '洗衣机', '洗手间'] },
        {
          kind: K.Build,
          sentence: say(['晚上', '十', '一', '点', '以前', '要', '回', '楼', '里', '。'], 'You have to be back in the building before 11 pm.', 'Harus kembali ke gedung sebelum jam 11 malam.'),
          distractors: ['洗衣房', '空调'],
        },
      ],
    },
    {
      id: 'study-arrive-room-l2',
      title: { en: 'Read the rules', id: 'Membaca aturan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: RULES,
          question: say(['空调', '坏', '了', '，', '找', '谁', '？'], 'The air conditioner is broken. Who do you go to?', 'AC rusak, lapor ke siapa?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: RULES,
          question: say(['晚上', '几', '点', '以后', '要', '安静', '？'], 'After what time must it be quiet?', 'Setelah jam berapa harus tenang?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Roommate,
          audio: say(
            ['洗衣房', '的', '洗衣机', '要', '刷', '学生', '证', '，', '一', '次', '三', '块', '钱', '，', '晚上', '人', '很', '多', '，', '早上', '去', '比较', '好', '。'],
            "The washing machines in the laundry room take your student card, three yuan a go. It's busy in the evening, so the morning is better.",
            'Mesin cuci di ruang cuci pakai kartu mahasiswa, tiga yuan sekali. Malam hari ramai, lebih baik pagi.',
          ),
          question: { en: 'When does Nurlan say it is better to do laundry?', id: 'Kata Nurlan, kapan lebih baik mencuci?' },
          options: [
            { en: 'In the morning', id: 'Pagi hari' },
            { en: 'In the evening', id: 'Malam hari' },
            { en: 'At the weekend', id: 'Akhir pekan' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Living in the international students’ building', id: 'Tinggal di asrama mahasiswa internasional' },
            body: {
              en: 'Most universities house international students in their own building, often with two to a room and a front office on the ground floor. Many buildings have a door curfew (门禁) and visitor rules, and you tap your student card to get in or to use the washing machines. Report anything broken to the office instead of fixing it yourself. In the first week, agree a few things with your roommate: when lights go out, phone calls at night, guests, and keeping the room clean. Rules differ from building to building, so read your own.',
              id: 'Sebagian besar kampus menempatkan mahasiswa internasional di gedung tersendiri, sering dua orang sekamar dan ada kantor di lantai dasar. Banyak gedung punya jam tutup pintu (门禁) dan aturan tamu, dan kartu mahasiswa dipakai untuk masuk atau memakai mesin cuci. Laporkan barang rusak ke kantor, jangan perbaiki sendiri. Di minggu pertama, sepakati beberapa hal dengan teman sekamar: jam mematikan lampu, telepon malam hari, tamu, dan kebersihan kamar. Aturan tiap gedung berbeda, jadi baca aturan gedungmu sendiri.',
            },
            example: say(['阿姨', '，', '我', '房间', '的', '空调', '坏', '了', '。'], 'Excuse me, the air conditioner in my room is broken.', 'Bu, AC di kamar saya rusak.'),
          },
        },
      ],
    },
    {
      id: 'study-arrive-room-l3',
      title: { en: 'Report a repair', id: 'Melapor kerusakan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['同学', '，', '有', '什么', '事', '？'], 'Yes, what can I do for you?', 'Ada perlu apa, Dik?'),
          options: [
            {
              reply: say(['阿姨', '，', '我', '要', '一', '个', '新', '房间', '。'], "I'd like a new room.", 'Bu, saya mau kamar baru.'),
              reaction: say(['新', '房间', '？', '你', '的', '房间', '有', '什么', '问题', '吗', '？'], 'A new room? Is something wrong with yours?', 'Kamar baru? Kamarmu ada masalah apa?'),
            },
            { reply: say(['阿姨', '，', '我', '是', '三', '零', '五', '的', '，', '房间', '的', '空调', '坏', '了', '，', '能', '来', '修', '一下', '吗', '？'], "I'm in room 305. The air conditioner is broken. Could someone come and fix it?", 'Bu, saya di kamar 305. AC-nya rusak, bisa diperbaiki?') },
            {
              reply: say(['今天', '很', '热', '。'], "It's hot today.", 'Hari ini panas.'),
              reaction: say(['是', '很', '热', '。', '那', '你', '找', '我', '有', '什么', '事', '？'], 'It is hot. So what do you need?', 'Memang panas. Jadi ada perlu apa?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['好', '，', '我', '让', '师傅', '去', '看', '一下', '。', '你', '下午', '在', '房间', '吗', '？'], "OK, I'll send the repairman to take a look. Will you be in your room this afternoon?", 'Baik, saya suruh tukang memeriksa. Sore ini kamu di kamar?'),
          options: [
            {
              reply: say(['我', '不', '知道', '。'], "I don't know.", 'Tidak tahu.'),
              reaction: say(['你', '不', '在', '的话', '，', '师傅', '进', '不', '了', '房间', '。'], "If you're not in, the repairman can't get into the room.", 'Kalau kamu tidak ada, tukangnya tidak bisa masuk.'),
            },
            {
              reply: say(['空调', '是', '新', '的', '吗', '？'], 'Is the air conditioner new?', 'AC-nya baru?'),
              reaction: say(['这', '个', '我', '不', '清楚', '。', '你', '下午', '在', '不', '在', '？'], "I'm not sure. Will you be in this afternoon or not?", 'Itu saya kurang tahu. Sore ini kamu ada atau tidak?'),
            },
            { reply: say(['两', '点', '以前', '我', '在', '，', '两', '点', '以后', '我', '有', '课', '。'], "I'll be in until two. After two I have class.", 'Sampai jam dua saya ada, setelah jam dua ada kuliah.') },
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['还', '有', '别', '的', '问题', '吗', '？'], 'Anything else?', 'Ada masalah lain?'),
          options: [
            say(['卫生间', '没有', '热', '水', '，', '这', '也', '能', '修', '吗', '？'], "There's no hot water in the bathroom. Can that be fixed too?", 'Kamar mandi tidak ada air panas, itu juga bisa diperbaiki?'),
            say(['我', '是', '从', '印度尼西亚', '来', '的', '。'], "I'm from Indonesia.", 'Saya dari Indonesia.'),
            say(['我', '明天', '去', '洗衣房', '。'], "I'm going to the laundry room tomorrow.", 'Besok saya ke ruang cuci.'),
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Roommate,
          history: [],
          prompt: say(['里兹基', '，', '你', '晚上', '一般', '几', '点', '睡觉', '？'], 'Rizky, what time do you usually go to bed?', 'Rizky, biasanya kamu tidur jam berapa?'),
          options: [
            { reply: say(['十', '二', '点', '左右', '。', '我', '晚上', '打电话', '会', '去', '外面', '，', '你', '呢', '？'], "Around midnight. I'll take calls outside at night. What about you?", 'Sekitar jam dua belas. Kalau telepon malam saya keluar. Kamu?') },
            {
              reply: say(['我', '不', '睡觉', '。'], "I don't sleep.", 'Saya tidak tidur.'),
              reaction: say(['不', '可能', '！', '你', '一般', '几', '点', '睡', '？'], "Impossible! What time do you usually sleep?", 'Tidak mungkin! Biasanya jam berapa?'),
            },
            {
              reply: say(['我', '喜欢', '听', '音乐', '。'], 'I like listening to music.', 'Saya suka dengar musik.'),
              reaction: say(['我', '也', '喜欢', '。', '可是', '我', '是', '问', '你', '几', '点', '睡觉', '。'], "Me too. But I asked what time you go to bed.", 'Aku juga. Tapi aku tanya kamu tidur jam berapa.'),
            },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['阿姨', '，', '我', '房间', '的', '空调', '坏', '了', '，', '能', '来', '修', '一下', '吗', '？'], 'Excuse me, the air conditioner in my room is broken. Could someone fix it?', 'Bu, AC di kamar saya rusak. Bisa diperbaiki?') },
      ],
    },
    {
      id: 'study-arrive-room-l4',
      title: { en: 'Challenge: the first night', id: 'Tantangan: malam pertama' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['各位', '同学', '，', '明天', '上午', '八', '点', '到', '十', '二', '点', '楼', '里', '没有', '热', '水', '，', '请', '大家', '注意', '。'],
            'Attention everyone: tomorrow from 8 am to noon there will be no hot water in the building.',
            'Perhatian semuanya: besok jam 8 sampai 12 siang tidak ada air panas di gedung.',
          ),
          question: { en: 'What happens tomorrow morning?', id: 'Apa yang terjadi besok pagi?' },
          options: [
            { en: 'The laundry room is closed', id: 'Ruang cuci tutup' },
            { en: 'There is no hot water', id: 'Tidak ada air panas' },
            { en: 'The air conditioners are repaired', id: 'AC diperbaiki' },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Roommate,
          history: [],
          prompt: say(['今天', '晚上', '我', '和', '朋友', '去', '吃', '饭', '，', '可能', '十', '一', '点', '半', '回来', '。'], "I'm going for dinner with friends tonight. I might be back at half past eleven.", 'Malam ini aku makan dengan teman, mungkin pulang jam setengah dua belas.'),
          options: [
            {
              reply: say(['好', '的', '，', '我', '先', '睡', '了', '。'], "OK, I'll go to sleep first.", 'Oke, aku tidur duluan.'),
              reaction: say(['可是', '十', '一', '点', '半', '我', '能', '进', '楼', '吗', '？'], 'But can I get into the building at half past eleven?', 'Tapi jam setengah dua belas aku bisa masuk gedung?'),
            },
            { reply: say(['门禁', '是', '十', '一', '点', '，', '你', '早', '点', '回来', '吧', '！'], "The doors close at eleven, come back earlier!", 'Pintu tutup jam sebelas, pulang lebih awal ya!') },
            {
              reply: say(['你们', '去', '哪儿', '吃', '？'], 'Where are you going to eat?', 'Kalian makan di mana?'),
              reaction: say(['去', '学校', '外面', '。', '我', '十', '一', '点', '半', '回来', '，', '没有', '问题', '吧', '？'], "Outside campus. I'll be back at half past eleven, that's fine, isn't it?", 'Di luar kampus. Pulang jam setengah dua belas, tidak apa-apa kan?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Spot,
          material: RULES,
          question: say(['洗衣房', '在', '几', '楼', '？'], 'Which floor is the laundry room on?', 'Ruang cuci di lantai berapa?'),
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Roommate,
          prompt: say(['我们', '每', '个', '星期', '打扫', '一', '次', '房间', '，', '好', '不', '好', '？'], "Shall we clean the room once a week?", 'Kita bersihkan kamar seminggu sekali, bagaimana?'),
          options: [
            say(['房间', '在', '三', '楼', '。'], 'The room is on the third floor.', 'Kamarnya di lantai tiga.'),
            say(['好', '啊', '，', '星期', '六', '上午', '一起', '打扫', '吧', '。'], "Sure, let's clean together on Saturday mornings.", 'Boleh, kita bersihkan bareng Sabtu pagi.'),
            say(['我', '不', '喜欢', '这', '个', '房间', '。'], "I don't like this room.", 'Saya tidak suka kamar ini.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['东西', '坏', '了', '，', '要', '去', '一', '楼', '办公室', '。'], 'If something breaks, go to the office on the ground floor.', 'Kalau ada yang rusak, ke kantor lantai 1.'),
          distractors: ['门禁', '洗衣房'],
        },
        { kind: K.Speak, sentence: say(['晚上', '十', '点', '以后', '我们', '都', '安静', '一点儿', '，', '好', '吗', '？'], "Let's both keep it quiet after 10 pm, OK?", 'Setelah jam 10 malam kita sama-sama tenang, ya?') },
      ],
    },
  ],
};
