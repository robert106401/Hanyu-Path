import { Character, ExerciseKind as K, OverhearSetting, type ChatLine, type Sentence, type Token, type Unit } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });
const they = (sentence: Sentence): ChatLine => ({ mine: false, sentence });
const me = (sentence: Sentence): ChatLine => ({ mine: true, sentence });

const WHAT_TO_WEAR = say(['明天', '面试', '，', '你', '穿', '什么', '？'], "What are you wearing to tomorrow's interview?", 'Besok wawancara, kamu pakai baju apa?');
const SMART = say(
  ['白色', '的', '衬衫', '，', '黑色', '的', '裤子', '，', '再', '戴', '一', '个', '黑色', '的', '头巾', '。'],
  'A white shirt, black trousers, and a black headscarf.',
  'Kemeja putih, celana hitam, dan jilbab hitam.',
);
const COME_IN = say(['请', '进', '！'], 'Come in!', 'Silakan masuk!');
const HELLO = say(['周经理', '您', '好', '！', '我', '是', '来', '面试', '的', '黛薇', '。'], "Hello, Ms Zhou! I'm Dewi, here for the interview.", 'Selamat pagi, Bu Zhou! Saya Dewi, datang untuk wawancara.');
const SIT = say(['请', '坐', '。', '路', '上', '顺利', '吗', '？'], 'Please sit down. Did you get here all right?', 'Silakan duduk. Perjalanannya lancar?');
const SMOOTH = say(['很', '顺利', '，', '谢谢', '。', '我', '提前', '二', '十', '分钟', '就', '到', '了', '。'], 'Fine, thank you. I got here twenty minutes early.', 'Lancar, terima kasih. Saya sudah sampai dua puluh menit lebih awal.');
const INTRODUCE = say(
  ['请', '你', '先', '简单', '介绍', '一下', '自己', '，', '一', '分钟', '左右', '。'],
  'Please start by briefly introducing yourself, about a minute.',
  'Silakan perkenalkan diri secara singkat dulu, sekitar satu menit.',
);

/** The five sentences of Dewi's one-minute introduction, in the order she says them. */
const WHO = say(['我', '叫', '黛薇', '，', '今年', '二', '十', '三', '岁', '，', '是', '雅加达', '人', '。'], "My name is Dewi. I'm twenty-three, from Jakarta.", 'Nama saya Dewi, umur dua puluh tiga tahun, dari Jakarta.');
const STUDY = say(
  ['我', '今年', '七', '月', '本科', '毕业', '，', '专业', '是', '经济', '，', '学', '了', '三', '年', '多', '中文', '。'],
  "I finished my bachelor's in economics this July, and I've studied Chinese for over three years.",
  'Saya lulus S1 ekonomi bulan Juli tahun ini, dan sudah belajar bahasa Mandarin lebih dari tiga tahun.',
);
const MONTH = say(
  ['上', '个', '月', '我', '在', '这里', '做', '了', '一', '个', '月', '经理', '助理', '，', '学', '到', '了', '很', '多', '。'],
  "Last month I worked here as a manager's assistant for a month and learned a lot.",
  'Bulan lalu saya sebulan menjadi asisten manajer di sini dan belajar banyak.',
);
const CAREFUL = say(['我', '做', '事', '认真', '，', '也', '很', '细心', '。'], "I'm conscientious and careful in my work.", 'Saya bekerja dengan sungguh-sungguh dan teliti.');
const HOPE = say(
  ['我', '很', '喜欢', '这', '个', '工作', '，', '希望', '有', '机会', '正式', '加入', '你们', '。'],
  'I really like this job and hope to have the chance to join you properly.',
  'Saya sangat menyukai pekerjaan ini dan berharap bisa bergabung secara resmi.',
);
const EXAMPLE = say(['你', '说', '你', '很', '细心', '，', '能', '举', '个', '例子', '吗', '？'], 'You say you are careful. Can you give an example?', 'Kamu bilang kamu teliti. Bisa beri contoh?');
const REPORT = say(
  ['上', '个', '月', '我', '检查', '报表', '的', '时候', '，', '发现', '了', '两', '个', '错误', '。'],
  'Last month, when I was checking a report, I found two mistakes.',
  'Bulan lalu, waktu memeriksa laporan, saya menemukan dua kesalahan.',
);

/**
 * WORK_2F_INTRO is floor 2, unit 3 of the work line. Interview day: Dewi dresses smartly (her
 * headscarf is part of it), arrives early, knocks and greets Ms Zhou, and gives a one-minute
 * introduction in a clear order (who, study, experience, strengths, hope), then backs a strength
 * with an example from floor 1. Scene word: 头巾. All text is original.
 */
export const WORK_2F_INTRO: Unit = {
  id: 'work-2f-intro',
  level: 4,
  title: { en: 'One-minute introduction', id: 'Perkenalan satu menit' },
  scene: {
    en: 'Interview day: arrive early, greet the interviewer and introduce yourself in one minute',
    id: 'Hari wawancara: datang lebih awal, menyapa pewawancara, dan memperkenalkan diri dalam satu menit',
  },
  goal: {
    en: 'I can open an interview politely and give a clear one-minute introduction with an example.',
    id: 'Saya bisa membuka wawancara dengan sopan dan memperkenalkan diri dengan jelas dalam satu menit, disertai contoh.',
  },
  emblem: '自',
  lessons: [
    {
      id: 'work-2f-intro-l1',
      title: { en: 'Getting ready', id: 'Bersiap-siap' },
      teaches: ['头巾'],
      exercises: [
        {
          kind: K.NewWord,
          word: '头巾',
          example: say(['面试', '的', '时候', '，', '她', '戴', '着', '一', '个', '黑色', '的', '头巾', '。'], 'At the interview she wore a black headscarf.', 'Saat wawancara dia memakai jilbab hitam.'),
        },
        { kind: K.ChooseMeaning, word: '头巾', options: ['头巾', '衬衫', '裤子'] },
        { kind: K.Listen, word: '头巾', options: ['头巾', '衬衫', '裙子'] },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: WHAT_TO_WEAR,
          options: [
            { reply: SMART },
            {
              reply: say(['运动', '的', '衣服', '，', '比较', '舒服', '。'], 'Sports clothes. They are more comfortable.', 'Baju olahraga, lebih nyaman.'),
              reaction: say(['面试', '要', '穿', '得', '正式', '一点儿', '。'], 'For an interview you should dress a bit more formally.', 'Untuk wawancara harus berpakaian lebih resmi.'),
            },
            {
              reply: say(['我', '不', '戴', '头巾', '，', '中国', '公司', '可能', '不', '喜欢', '。'], "I won't wear my headscarf. A Chinese company might not like it.", 'Saya tidak pakai jilbab, perusahaan Tiongkok mungkin tidak suka.'),
              reaction: say(['没有', '问题', '！', '我们', '公司', '很', '多', '同事', '都', '戴', '头巾', '。'], "It's no problem! Lots of our colleagues wear one.", 'Tidak masalah! Banyak rekan kita yang memakai jilbab.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Colleague,
          audio: say(
            ['明天', '别', '迟到', '，', '最好', '提前', '十', '分钟', '到', '。', '进', '门', '以前', '先', '敲', '门', '。'],
            "Don't be late tomorrow. Best to arrive ten minutes early. Knock before you go in.",
            'Besok jangan terlambat, sebaiknya datang sepuluh menit lebih awal. Ketuk pintu sebelum masuk.',
          ),
          question: { en: 'What does Xiao Chen advise?', id: 'Apa saran Xiao Chen?' },
          options: [
            { en: 'Arrive ten minutes early and knock before going in', id: 'Datang sepuluh menit lebih awal dan ketuk pintu sebelum masuk' },
            { en: 'Arrive exactly on time and wait outside', id: 'Datang tepat waktu dan menunggu di luar' },
            { en: 'Phone Ms Zhou ten minutes before', id: 'Menelepon Bu Zhou sepuluh menit sebelumnya' },
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'work-2f-intro-l2',
      title: { en: 'Knock and greet', id: 'Ketuk dan sapa' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [],
          prompt: COME_IN,
          options: [
            { reply: HELLO },
            {
              reply: say(['你', '好', '，', '我', '坐', '这儿', '吧', '。'], "Hi, I'll sit here.", 'Halo, saya duduk di sini, ya.'),
              reaction: say(['好', '，', '请', '坐', '吧', '。'], 'Er, all right. Do sit down.', 'Eh, baiklah. Silakan duduk.'),
            },
            {
              reply: say(['张经理', '在', '吗', '？'], 'Is Manager Zhang here?', 'Manajer Zhang ada?'),
              reaction: say(['今天', '是', '我', '面试', '你', '，', '请', '坐', '。'], "I'm the one interviewing you today. Please sit.", 'Hari ini saya yang mewawancaraimu. Silakan duduk.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [they(COME_IN), me(HELLO)],
          prompt: SIT,
          options: [
            { reply: SMOOTH },
            {
              reply: say(['不', '顺利', '，', '雅加达', '的', '交通', '太', '差', '了', '，', '我', '很', '累', '。'], "No. Jakarta's traffic is terrible and I'm exhausted.", 'Tidak lancar. Lalu lintas Jakarta parah sekali, saya capek.'),
              reaction: say(['是', '吗', '？', '那', '你', '先', '休息', '一下', '。'], 'Really? Then rest a moment first.', 'Oh ya? Kalau begitu istirahat sebentar dulu.'),
            },
            {
              reply: say(['你们', '公司', '真', '难', '找', '。'], 'Your company is really hard to find.', 'Perusahaan kalian susah sekali dicari.'),
              reaction: say(['是', '吗', '？', '你', '上', '个', '月', '不', '是', '在', '这儿', '工作', '吗', '？'], "Is it? Didn't you work here last month?", 'Oh ya? Bukankah bulan lalu kamu kerja di sini?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'The first two minutes of an interview', id: 'Dua menit pertama wawancara' },
            body: {
              en: 'Arrive ten minutes early and switch your phone to silent. Knock, wait for 请进, greet the interviewer by surname and title (周经理您好) and say who you are. Sit when you are invited (请坐), and hand over papers with both hands. Small talk such as 路上顺利吗 is a warm-up: answer briefly and positively, not with complaints. Dress neatly and a little formally. In Indonesia a headscarf is part of smart dress, and Chinese companies there are used to it; you do not need to explain it.',
              id: 'Datang sepuluh menit lebih awal dan ubah ponsel ke mode senyap. Ketuk pintu, tunggu 请进, sapa pewawancara dengan marga dan jabatan (周经理您好), lalu sebutkan namamu. Duduk setelah dipersilakan (请坐), dan serahkan berkas dengan dua tangan. Basa-basi seperti 路上顺利吗 hanyalah pemanasan: jawab singkat dan positif, jangan mengeluh. Berpakaianlah rapi dan agak resmi. Di Indonesia jilbab adalah bagian dari pakaian rapi, dan perusahaan Tiongkok di sana sudah terbiasa; kamu tidak perlu menjelaskannya.',
            },
            example: say(['周经理', '您', '好', '！', '我', '是', '来', '面试', '的', '黛薇', '。'], "Hello, Ms Zhou! I'm Dewi, here for the interview.", 'Selamat pagi, Bu Zhou! Saya Dewi, datang untuk wawancara.'),
          },
        },
        { kind: K.Speak, sentence: HELLO },
      ],
    },
    {
      id: 'work-2f-intro-l3',
      title: { en: 'Your one minute', id: 'Satu menitmu' },
      teaches: [],
      exercises: [
        {
          kind: K.Respond,
          speaker: Character.Recruiter,
          prompt: INTRODUCE,
          options: [
            WHO,
            say(['我', '想', '要', '多', '少', '工资', '？'], 'How much pay do I want?', 'Saya mau gaji berapa?'),
            say(['我', '家', '有', '五', '个', '人', '，', '我', '有', '一', '只', '猫', '。'], 'There are five people in my family, and I have a cat.', 'Keluarga saya lima orang, dan saya punya seekor kucing.'),
          ],
          answer: 0,
        },
        { kind: K.Build, sentence: say(['我', '今年', '七', '月', '本科', '毕业', '。'], "I finished my bachelor's degree this July.", 'Saya lulus S1 bulan Juli tahun ini.'), distractors: ['工作', '四'] },
        {
          kind: K.Respond,
          speaker: Character.Recruiter,
          prompt: say(['你', '有', '工作', '经验', '吗', '？'], 'Do you have any work experience?', 'Kamu punya pengalaman kerja?'),
          options: [
            MONTH,
            say(['没有', '，', '我', '是', '应届生', '，', '什么', '都', '不', '会', '。'], "No. I'm a new graduate. I can't do anything.", 'Tidak ada. Saya fresh graduate, tidak bisa apa-apa.'),
            say(['有', '，', '我', '做', '过_guo', '很', '多', '工作', '。'], "Yes, I've done lots of jobs.", 'Ada, saya sudah melakukan banyak pekerjaan.'),
          ],
          answer: 0,
        },
        { kind: K.Build, sentence: CAREFUL, distractors: ['粗心', '不'] },
        { kind: K.Speak, sentence: WHO },
        { kind: K.Speak, sentence: HOPE },
      ],
    },
    {
      id: 'work-2f-intro-l4',
      title: { en: 'Challenge: back it up', id: 'Tantangan: beri bukti' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [they(INTRODUCE), me(CAREFUL)],
          prompt: EXAMPLE,
          options: [
            { reply: REPORT },
            {
              reply: say(['我', '就', '是', '很', '细心', '。'], "I'm just careful, that's all.", 'Saya memang teliti.'),
              reaction: say(['我', '想', '听', '一', '个', '例子', '。'], "I'd like to hear an example.", 'Saya ingin mendengar contohnya.'),
            },
            {
              reply: say(['张经理', '说', '我', '很', '细心', '。'], 'Manager Zhang says I am careful.', 'Manajer Zhang bilang saya teliti.'),
              reaction: say(['我', '想', '听', '你', '自己', '说', '一', '件', '事', '。'], "I'd like you to tell me about something yourself.", 'Saya ingin kamu sendiri yang menceritakan satu kejadian.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [they(EXAMPLE), me(REPORT)],
          prompt: say(['很', '好', '。', '你', '为什么', '学', '中文', '？'], 'Very good. Why did you learn Chinese?', 'Bagus. Kenapa kamu belajar bahasa Mandarin?'),
          options: [
            { reply: say(['因为', '印度尼西亚', '有', '很', '多', '中国', '公司', '，', '我', '觉得', '中文', '很', '有用', '。'], "Because there are many Chinese companies in Indonesia, and I think Chinese is very useful.", 'Karena di Indonesia banyak perusahaan Tiongkok, dan menurut saya bahasa Mandarin sangat berguna.') },
            {
              reply: say(['因为', '我', '的', '英文', '不', '好', '。'], "Because my English isn't good.", 'Karena bahasa Inggris saya tidak bagus.'),
              reaction: say(['你', '的', '表', '上', '写', '着', '你', '会', '说', '英文', '啊', '。'], 'Your form says you speak English, though.', 'Tapi di formulirmu tertulis kamu bisa bahasa Inggris.'),
            },
            {
              reply: say(['我', '不', '知道', '，', '是', '我', '妈妈', '让', '我', '学', '的', '。'], "I don't know. My mum made me.", 'Tidak tahu, ibu saya yang menyuruh.'),
              reaction: say(['那', '你', '现在', '喜欢', '中文', '吗', '？'], 'And do you like Chinese now?', 'Lalu sekarang kamu suka bahasa Mandarin?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Recruiter,
          prompt: say(['最后', '，', '你', '还', '有', '什么', '想', '说', '的', '吗', '？'], 'Finally, is there anything else you would like to say?', 'Terakhir, ada lagi yang ingin kamu sampaikan?'),
          options: [
            HOPE,
            say(['没有', '，', '我', '可以', '走', '了', '吗', '？'], 'No. Can I go now?', 'Tidak ada. Saya boleh pergi sekarang?'),
            say(['今天', '的', '面试', '太', '长', '了', '。'], "Today's interview was too long.", 'Wawancara hari ini terlalu lama.'),
          ],
          answer: 0,
        },
        { kind: K.Build, sentence: say(['我', '发现', '了', '两', '个', '错误', '。'], 'I found two mistakes.', 'Saya menemukan dua kesalahan.'), distractors: ['粗心', '日程'] },
        { kind: K.Speak, sentence: MONTH },
      ],
    },
  ],
};
