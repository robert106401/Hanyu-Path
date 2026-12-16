import { Character, ExerciseKind as K, OverhearSetting, type ChatLine, type Sentence, type Token, type Unit } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });
const they = (sentence: Sentence): ChatLine => ({ mine: false, sentence });
const me = (sentence: Sentence): ChatLine => ({ mine: true, sentence });

const PASSED = say(
  ['黛薇', '，', '你', '通过', '了', '第', '一', '次', '面试', '。', '下', '星期', '三', '上午', '来', '复试', '，', '好', '吗', '？'],
  'Dewi, you passed the first interview. Could you come for a second interview next Wednesday morning?',
  'Dewi, kamu lolos wawancara pertama. Bisa datang wawancara tahap kedua Rabu depan pagi?',
);
const WILL_COME = say(
  ['谢谢', '周经理', '！', '我', '一定', '准时', '到', '。', '请问', '复试', '要', '准备', '什么', '？'],
  "Thank you, Ms Zhou! I'll be there on time. May I ask what I should prepare?",
  'Terima kasih, Bu Zhou! Saya pasti datang tepat waktu. Boleh tanya, apa yang perlu disiapkan?',
);
const HARDEST = say(['上', '个', '月', '的', '工作', '，', '你', '觉得', '哪', '件', '事', '最', '难', '？'], 'Of last month\'s work, what did you find hardest?', 'Dari pekerjaan bulan lalu, menurutmu apa yang paling sulit?');
const LIN = say(
  ['照顾', '林总', '最', '难', '，', '飞机', '晚点', '了', '，', '可是', '我', '学', '到', '了', '很', '多', '。'],
  "Looking after Mr Lin was hardest: his flight was late, but I learned a lot.",
  'Melayani Pak Lin paling sulit: pesawatnya terlambat, tapi saya belajar banyak.',
);
const BOTH = say(
  ['如果', '我', '和', '小陈', '同时', '让', '你', '做', '事', '，', '你', '先', '做', '哪', '个', '？'],
  'If Xiao Chen and I both give you a task at the same time, which do you do first?',
  'Kalau saya dan Xiao Chen memberimu tugas pada saat yang sama, mana yang kamu kerjakan dulu?',
);
const ASK_FIRST = say(
  ['我', '先', '问', '清楚', '哪', '个', '更', '急', '，', '然后', '告诉', '你们', '我', '的', '安排', '。'],
  "I'd first ask which is more urgent, then tell you both my plan.",
  'Saya tanyakan dulu mana yang lebih mendesak, lalu memberi tahu kalian berdua rencana saya.',
);
const DRIVER = say(
  ['林总', '下午', '到', '，', '可是', '司机', '病', '了', '，', '你', '怎么', '办', '？'],
  'Mr Lin lands this afternoon but the driver is ill. What do you do?',
  'Pak Lin tiba sore ini tetapi sopirnya sakit. Apa yang kamu lakukan?',
);
const TAXI = say(
  ['我', '马上', '找', '别的', '司机', '或者', '叫', '出租车', '，', '然后', '告诉', '张经理', '。'],
  "I'd find another driver or call a taxi straight away, then tell Manager Zhang.",
  'Saya segera cari sopir lain atau panggil taksi, lalu memberi tahu Manajer Zhang.',
);
const LAST = say(['你', '还', '有', '什么', '问题', '吗', '？'], 'Do you have any more questions?', 'Masih ada pertanyaan?');
const RESULT = say(['请问', '什么', '时候', '能', '知道', '结果', '？'], 'May I ask when I will hear the result?', 'Boleh tahu kapan saya bisa mengetahui hasilnya?');
const THANKS = say(
  ['谢谢', '您', '今天', '的', '时间', '，', '希望', '能', '和', '大家', '一起', '工作', '。'],
  'Thank you for your time today. I hope to work with you all.',
  'Terima kasih atas waktu Ibu hari ini. Saya berharap bisa bekerja bersama semuanya.',
);

/**
 * WORK_2F_MOCK is floor 2, unit 7 of the work line and its challenge: the second-round
 * interview with Manager Zhang and Ms Zhou. Dewi accepts the invitation, reflects on floor 1,
 * handles two judgement questions (clashing tasks, a sick driver), asks about the result and
 * sends a thank-you note. Scene word: 复试. All text is original.
 */
export const WORK_2F_MOCK: Unit = {
  id: 'work-2f-mock',
  level: 4,
  title: { en: 'Challenge: full interview', id: 'Tantangan: wawancara lengkap' },
  scene: {
    en: 'The second-round interview with Manager Zhang and Ms Zhou: reflection, judgement questions and a strong close',
    id: 'Wawancara tahap kedua dengan Manajer Zhang dan Bu Zhou: refleksi, soal penilaian situasi, dan penutup yang kuat',
  },
  goal: {
    en: 'I can get through a full second-round interview: reflect on past work, answer what-would-you-do questions, and close well.',
    id: 'Saya bisa menjalani wawancara tahap kedua: merefleksikan pekerjaan lalu, menjawab soal "apa yang akan kamu lakukan", dan menutup dengan baik.',
  },
  emblem: '复',
  lessons: [
    {
      id: 'work-2f-mock-l1',
      title: { en: 'Invited back', id: 'Dipanggil lagi' },
      teaches: ['复试'],
      exercises: [
        {
          kind: K.NewWord,
          word: '复试',
          example: say(['第', '一', '次', '面试', '通过', '了', '，', '下', '星期', '去', '复试', '。'], 'I passed the first interview; the second round is next week.', 'Wawancara pertama lolos, minggu depan wawancara tahap kedua.'),
        },
        { kind: K.ChooseMeaning, word: '复试', options: ['复试', '面试', '格式'] },
        { kind: K.Listen, word: '复试', options: ['复试', '月薪', '头巾'] },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [],
          prompt: PASSED,
          options: [
            { reply: WILL_COME },
            {
              reply: say(['星期', '三', '我', '可能', '没有', '时间', '。'], "I might not have time on Wednesday.", 'Rabu mungkin saya tidak ada waktu.'),
              reaction: say(['那', '你', '什么', '时候', '有', '时间', '？', '张经理', '只_zhi', '有', '星期', '三', '在', '。'], 'Then when are you free? Manager Zhang is only in on Wednesday.', 'Lalu kapan kamu ada waktu? Manajer Zhang hanya ada hari Rabu.'),
            },
            {
              reply: say(['还', '要', '面试', '？', '为什么', '？'], 'Another interview? Why?', 'Wawancara lagi? Kenapa?'),
              reaction: say(['复试', '是', '公司', '的', '规定', '，', '张经理', '也', '想', '和', '你', '谈', '谈', '。'], "A second round is company policy. Manager Zhang wants to talk to you too.", 'Wawancara tahap kedua itu aturan perusahaan. Manajer Zhang juga ingin bicara denganmu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Recruiter,
          audio: say(
            ['复试', '是', '张经理', '和', '我', '一起', '面试', '你', '，', '不', '用', '准备', '材料', '，', '准时', '来', '就', '行', '。'],
            "Manager Zhang and I will interview you together. No papers needed, just come on time.",
            'Manajer Zhang dan saya akan mewawancaraimu bersama. Tidak perlu berkas, cukup datang tepat waktu.',
          ),
          question: { en: 'What does Dewi need to know about the second round?', id: 'Apa yang perlu Dewi ketahui tentang tahap kedua?' },
          options: [
            { en: 'Manager Zhang and Ms Zhou interview her together; no papers needed', id: 'Manajer Zhang dan Bu Zhou mewawancarainya bersama; tidak perlu berkas' },
            { en: 'She must bring all her papers again', id: 'Dia harus membawa semua berkasnya lagi' },
            { en: 'It is a written test with Xiao Chen', id: 'Itu tes tertulis bersama Xiao Chen' },
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'work-2f-mock-l2',
      title: { en: 'Round two', id: 'Tahap kedua' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: HARDEST,
          options: [
            { reply: LIN },
            {
              reply: say(['都', '不', '难', '，', '很', '简单', '。'], 'None of it was hard. It was all easy.', 'Tidak ada yang sulit, semuanya gampang.'),
              reaction: say(['是', '吗', '？', '那', '你', '学', '到', '了', '什么', '？'], 'Really? Then what did you learn?', 'Oh ya? Lalu apa yang kamu pelajari?'),
            },
            {
              reply: say(['小陈', '最', '难', '，', '他', '说话', '太', '快', '。'], 'Xiao Chen was hardest. He talks too fast.', 'Xiao Chen yang paling sulit, dia bicara terlalu cepat.'),
              reaction: say(['我', '是', '问', '工作', '，', '不', '是', '问', '同事', '。'], "I'm asking about the work, not your colleagues.", 'Saya tanya soal pekerjaan, bukan rekan kerja.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(HARDEST), me(LIN)],
          prompt: BOTH,
          options: [
            { reply: ASK_FIRST },
            {
              reply: say(['先', '做', '小陈', '的', '，', '他', '是', '我', '的', '朋友', '。'], "Xiao Chen's first. He's my friend.", 'Punya Xiao Chen dulu, dia teman saya.'),
              reaction: say(['工作', '的', '时候', '不', '能', '这样', '想', '。'], "You can't think like that at work.", 'Saat bekerja tidak boleh berpikir begitu.'),
            },
            {
              reply: say(['哪', '个', '容易', '就', '先', '做', '哪', '个', '。'], 'Whichever is easier.', 'Yang lebih gampang dulu.'),
              reaction: say(['容易', '的', '不', '一定', '是', '最', '急', '的', '啊', '。'], "The easy one isn't always the urgent one.", 'Yang gampang belum tentu yang paling mendesak.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'The second round', id: 'Wawancara tahap kedua' },
            body: {
              en: 'In Chinese companies the second round (复试) is often with the manager you will work for, sometimes with HR in the room. Expect "what would you do" questions about priorities and problems: show your steps (first ask, then act, then report), not just the result. Reflection questions (哪件事最难) want a real difficulty plus what you learned. Keep your story the same as in round one: the panel compares notes. A short thank-you message the same day is a good habit.',
              id: 'Di perusahaan Tiongkok, tahap kedua (复试) sering dilakukan oleh manajer yang akan menjadi atasanmu, kadang dengan HR di ruangan. Siapkan soal "apa yang akan kamu lakukan" tentang prioritas dan masalah: tunjukkan langkahmu (tanya dulu, lalu bertindak, lalu melapor), bukan hanya hasilnya. Pertanyaan refleksi (哪件事最难) menginginkan kesulitan nyata dan apa yang kamu pelajari. Ceritamu harus sama dengan tahap pertama: para pewawancara saling membandingkan catatan. Pesan terima kasih singkat di hari yang sama adalah kebiasaan yang baik.',
            },
            example: say(['我', '先', '问', '清楚', '，', '然后', '告诉', '你们', '我', '的', '安排', '。'], "I'd ask first, then tell you my plan.", 'Saya tanya dulu, lalu memberi tahu rencana saya.'),
          },
        },
        { kind: K.Speak, sentence: ASK_FIRST },
      ],
    },
    {
      id: 'work-2f-mock-l3',
      title: { en: 'What would you do?', id: 'Apa yang akan kamu lakukan?' },
      teaches: [],
      exercises: [
        {
          kind: K.Respond,
          speaker: Character.Manager,
          prompt: DRIVER,
          options: [
            TAXI,
            say(['我', '等', '司机', '病', '好', '了', '再', '去', '。'], "I'd wait until the driver is better.", 'Saya tunggu sampai sopirnya sembuh.'),
            say(['我', '让', '林总', '自己', '来', '公司', '。'], "I'd have Mr Lin come to the office himself.", 'Saya suruh Pak Lin datang sendiri ke kantor.'),
          ],
          answer: 0,
        },
        { kind: K.Build, sentence: say(['我', '马上', '叫', '出租车', '，', '然后', '告诉', '张经理', '。'], "I'd call a taxi straight away, then tell Manager Zhang.", 'Saya segera panggil taksi, lalu memberi tahu Manajer Zhang.'), distractors: ['等', '病'] },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [],
          prompt: say(['你', '觉得', '自己', '为什么', '适合', '这', '个', '工作', '？'], 'Why do you think you are right for this job?', 'Menurutmu kenapa kamu cocok untuk pekerjaan ini?'),
          options: [
            { reply: say(['我', '会', '三', '种', '语言', '，', '做', '事', '细心', '，', '而且', '已经', '了解', '这里', '的', '工作', '。'], 'I speak three languages, I work carefully, and I already know the work here.', 'Saya bisa tiga bahasa, bekerja dengan teliti, dan sudah memahami pekerjaan di sini.') },
            {
              reply: say(['因为', '我', '很', '需要', '工作', '。'], 'Because I really need a job.', 'Karena saya sangat butuh pekerjaan.'),
              reaction: say(['我', '明白', '，', '可是', '你', '有', '什么', '能力', '呢', '？'], 'I understand, but what skills do you have?', 'Saya mengerti, tapi kemampuan apa yang kamu punya?'),
            },
            {
              reply: say(['张经理', '喜欢', '我', '。'], 'Manager Zhang likes me.', 'Manajer Zhang suka saya.'),
              reaction: say(['我们', '要', '听', '你', '自己', '的', '原因', '。'], "We'd like your own reasons.", 'Kami ingin mendengar alasanmu sendiri.'),
            },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: LIN },
      ],
    },
    {
      id: 'work-2f-mock-l4',
      title: { en: 'Challenge: close the interview', id: 'Tantangan: menutup wawancara' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: LAST,
          options: [
            { reply: RESULT },
            {
              reply: say(['我', '是', '不', '是', '已经', '通过', '了', '？'], 'Have I passed already?', 'Apakah saya sudah lolos?'),
              reaction: say(['这', '个', '我们', '还', '要', '谈', '一', '谈', '。'], 'We still need to discuss that.', 'Itu masih harus kami bicarakan.'),
            },
            {
              reply: say(['没有', '，', '再见', '。'], 'No. Bye.', 'Tidak ada. Sampai jumpa.'),
              reaction: say(['好', '，', '再见', '。'], 'All right. Goodbye.', 'Baik. Sampai jumpa.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Recruiter,
          audio: say(
            ['我们', '一', '个', '星期', '以内', '通知', '你', '结果', '，', '今天', '辛苦', '了', '。'],
            "We'll let you know the result within a week. Thanks for your effort today.",
            'Kami akan mengabari hasilnya dalam seminggu. Terima kasih atas kerja kerasmu hari ini.',
          ),
          question: { en: 'When will Dewi hear the result?', id: 'Kapan Dewi akan tahu hasilnya?' },
          options: [
            { en: 'Within a week', id: 'Dalam seminggu' },
            { en: 'Tomorrow morning', id: 'Besok pagi' },
            { en: 'After a third interview', id: 'Sesudah wawancara ketiga' },
          ],
          answer: 0,
        },
        { kind: K.Build, sentence: say(['谢谢', '您', '今天', '的', '时间', '。'], 'Thank you for your time today.', 'Terima kasih atas waktu Ibu hari ini.'), distractors: ['工资', '明天'] },
        {
          kind: K.Respond,
          speaker: Character.Manager,
          prompt: say(['今天', '就', '到', '这里', '，', '谢谢', '你', '。'], "That's all for today. Thank you.", 'Sampai di sini hari ini. Terima kasih.'),
          options: [
            THANKS,
            say(['终于', '完', '了', '！'], "Finally, it's over!", 'Akhirnya selesai!'),
            say(['我', '什么', '时候', '上班', '？'], 'When do I start?', 'Kapan saya mulai kerja?'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['复试', '结果', '通过', '司机', '安排'] },
        { kind: K.Speak, sentence: RESULT },
      ],
    },
  ],
};
