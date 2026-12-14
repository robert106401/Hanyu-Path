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

/** NEW_ROLE is the short note Mr Lin hands Dewi describing the new team she is offered. */
const NEW_ROLE: Material = {
  kind: MaterialKind.Notice,
  title: say(['印度尼西亚', '顾客', '小组'], 'Indonesian customer team', 'Tim pelanggan Indonesia'),
  rows: [
    { words: say(['负责人', '是', '黛薇'], 'Team lead: Dewi', 'Penanggung jawab: Dewi') },
    { words: say(['小组', '一共', '四', '个', '人'], 'Four people in the team', 'Tim berisi empat orang'), side: '4' },
    { words: say(['负责', '雅加达', '和', '苏拉威西', '的', '顾客'], 'Looks after customers in Jakarta and Sulawesi', 'Menangani pelanggan di Jakarta dan Sulawesi') },
    { words: say(['下', '个', '月', '一', '号', '开始'], 'Starts on the 1st of next month', 'Mulai tanggal 1 bulan depan'), side: '1' },
  ],
};

const OFFER = say(
  ['黛薇', '，', '公司', '下', '个', '月', '有', '一', '个', '新', '的', '印度尼西亚', '顾客', '小组', '，', '我们', '想', '请', '你', '当', '负责人', '。'],
  "Dewi, next month the company has a new Indonesian customer team, and we'd like you to lead it.",
  'Dewi, bulan depan perusahaan punya tim pelanggan Indonesia yang baru, dan kami ingin kamu menjadi penanggung jawabnya.',
);
const THANKS = say(
  ['谢谢', '林总', '，', '谢谢', '张经理', '！', '我', '没有', '想', '到', '，', '我', '一定', '努力', '。'],
  "Thank you, Mr Lin, thank you, Manager Zhang! I didn't expect this. I'll give it my all.",
  'Terima kasih, Pak Lin, terima kasih, Manajer Zhang! Saya tidak menyangka. Saya pasti berusaha keras.',
);
const QUESTIONS = say(
  ['你', '有', '什么', '问题', '吗', '？'],
  'Do you have any questions?',
  'Ada pertanyaan?',
);
const DUTIES = say(
  ['我', '想', '问', '一下', '，', '这', '个', '小组', '主要', '负责', '什么', '？', '有', '几', '个', '人', '？'],
  'May I ask: what is the team mainly responsible for? How many people are there?',
  'Boleh saya tanya: tim ini terutama menangani apa? Ada berapa orang?',
);
const DUTIES_ANSWER = say(
  ['四', '个', '人', '，', '负责', '雅加达', '和', '苏拉威西', '的', '顾客', '。', '布迪', '也', '在', '你', '的', '小组', '。'],
  "Four people, looking after customers in Jakarta and Sulawesi. Budi will be in your team too.",
  'Empat orang, menangani pelanggan di Jakarta dan Sulawesi. Budi juga masuk timmu.',
);
const PAY = say(
  ['好', '的', '。', '还', '有', '一', '个', '问题', '，', '升职', '以后', '工资', '会', '有', '变化', '吗', '？'],
  'Thank you. One more question: will the pay change after the promotion?',
  'Baik. Satu pertanyaan lagi: setelah naik jabatan, apakah gajinya berubah?',
);

/**
 * WORK_3F_PROMOTION is the challenge that closes floor 3 of the work line. Mr Lin is back in
 * Jakarta and, with Manager Zhang, offers Dewi the lead of a new Indonesian customer team. She
 * thanks them, asks what the role involves, raises pay politely, and sets out her first month.
 * Mr Lin closes with the app's motto, 你的路，你来走. Scene words: 升职, 加薪. All text is original.
 */
export const WORK_3F_PROMOTION: Unit = {
  id: 'work-3f-promotion',
  level: 4,
  title: { en: 'Challenge: promotion talk', id: 'Tantangan: bicara promosi' },
  scene: {
    en: 'Mr Lin and Manager Zhang offer Dewi a team of her own: she asks the right questions and sets out her plan',
    id: 'Pak Lin dan Manajer Zhang menawari Dewi tim sendiri: dia mengajukan pertanyaan yang tepat dan memaparkan rencananya',
  },
  goal: {
    en: 'I can respond to a promotion: say thank you, ask what the new role involves, raise pay politely, and set out my plan.',
    id: 'Saya bisa menanggapi promosi: berterima kasih, menanyakan isi peran baru, membahas gaji dengan sopan, dan memaparkan rencana saya.',
  },
  emblem: '升',
  lessons: [
    {
      id: 'work-3f-promotion-l1',
      title: { en: 'Moving up', id: 'Naik jabatan' },
      teaches: ['升职', '加薪'],
      exercises: [
        {
          kind: K.NewWord,
          word: '升职',
          example: say(['黛薇', '工作', '很', '认真', '，', '今年', '升职', '了', '。'], 'Dewi works hard and was promoted this year.', 'Dewi bekerja sungguh-sungguh dan tahun ini naik jabatan.'),
        },
        {
          kind: K.NewWord,
          word: '加薪',
          example: say(['升职', '以后', '一般', '也', '会', '加薪', '。'], 'A promotion usually comes with a pay rise too.', 'Setelah naik jabatan biasanya gaji juga naik.'),
        },
        { kind: K.ChooseMeaning, word: '升职', options: ['升职', '加薪', '出差'] },
        { kind: K.Listen, word: '加薪', options: ['加薪', '加班', '加油'] },
        { kind: K.Match, words: ['升职', '加薪', '负责人', '小组', '工资'] },
        {
          kind: K.Build,
          sentence: say(['升职', '以后', '工资', '会', '有', '变化', '吗', '？'], 'Will the pay change after the promotion?', 'Setelah naik jabatan, apakah gajinya berubah?'),
          distractors: ['加薪', '小组'],
        },
      ],
    },
    {
      id: 'work-3f-promotion-l2',
      title: { en: 'The new team', id: 'Tim baru' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: NEW_ROLE,
          question: say(['小组', '有', '几', '个', '人', '？'], 'How many people are in the team?', 'Timnya ada berapa orang?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: NEW_ROLE,
          question: say(['新', '的', '工作', '什么', '时候', '开始', '？'], 'When does the new job start?', 'Pekerjaan baru mulai kapan?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['黛薇', '，', '明天', '上午', '林总', '想', '见', '你', '，', '是', '好', '事', '，', '别', '紧张', '。'],
            "Dewi, Mr Lin wants to see you tomorrow morning. It's good news, don't be nervous.",
            'Dewi, besok pagi Pak Lin ingin bertemu denganmu. Kabar baik, jangan gugup.',
          ),
          question: { en: 'What does the manager tell Dewi?', id: 'Apa kata manajer kepada Dewi?' },
          options: [
            { en: "Mr Lin wants to see her tomorrow; it's good news", id: 'Pak Lin ingin bertemu besok; kabar baik' },
            { en: 'She has made a serious mistake', id: 'Dia membuat kesalahan serius' },
            { en: 'Mr Lin has cancelled his visit', id: 'Pak Lin membatalkan kunjungannya' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: NEW_ROLE,
          question: say(['这', '个', '小组', '负责', '哪儿', '的', '顾客', '？'], 'Which customers does the team look after?', 'Tim ini menangani pelanggan dari mana?'),
          answer: 2,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Talking about a promotion', id: 'Membicarakan promosi' },
            body: {
              en: 'In a Chinese company, start with thanks for the trust (谢谢您相信我 or 我一定努力), then ask about the responsibilities and the team, and only then about pay, gently: 工资会有变化吗？ rather than "how much more?". Showing a plan for your first month signals you are ready. Thank the colleagues who helped you too; the new team will hear about it.',
              id: 'Di perusahaan Tionghoa, mulailah dengan terima kasih atas kepercayaan (谢谢您相信我 atau 我一定努力), lalu tanyakan tanggung jawab dan timnya, baru kemudian soal gaji, dengan halus: 工资会有变化吗？ bukan "naik berapa?". Menunjukkan rencana bulan pertama menandakan kamu siap. Berterima kasihlah juga kepada rekan yang membantu; tim baru akan mendengarnya.',
            },
            example: say(['谢谢', '您', '，', '我', '一定', '努力', '。'], 'Thank you, I will give it my all.', 'Terima kasih, saya pasti berusaha keras.'),
          },
        },
      ],
    },
    {
      id: 'work-3f-promotion-l3',
      title: { en: 'Thanks, then questions', id: 'Terima kasih, lalu bertanya' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [],
          prompt: OFFER,
          options: [
            { reply: THANKS },
            {
              reply: say(['加薪', '多少', '？'], 'How big is the pay rise?', 'Gajinya naik berapa?'),
              reaction: say(['你', '先', '说', '说', '你', '想', '不', '想', '做', '吧', '。'], 'First tell us whether you want to do it.', 'Bilang dulu, kamu mau atau tidak.'),
            },
            {
              reply: say(['我', '不', '行', '，', '您', '找', '别人', '吧', '。'], "I can't do it. Find someone else.", 'Saya tidak sanggup, cari orang lain saja.'),
              reaction: say(['别', '这么', '说', '，', '张经理', '说', '你', '做', '得', '很', '好', '。'], "Don't say that. Manager Zhang says you've done very well.", 'Jangan bilang begitu, kata Manajer Zhang kamu bagus sekali.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [they(OFFER), me(THANKS)],
          prompt: QUESTIONS,
          options: [
            { reply: DUTIES },
            {
              reply: say(['没有', '问题', '，', '我', '什么', '都', '会', '。'], "No questions. I can do anything.", 'Tidak ada pertanyaan, saya bisa semuanya.'),
              reaction: say(['不', '问', '清楚', '，', '你', '怎么', '知道', '要', '做', '什么', '？'], "If you don't ask, how will you know what to do?", 'Kalau tidak bertanya, bagaimana kamu tahu apa yang harus dikerjakan?'),
            },
            {
              reply: say(['我', '可以', '不', '来', '上班', '吗', '？'], 'Can I stop coming into the office?', 'Boleh saya tidak masuk kantor?'),
              reaction: say(['负责人', '更', '要', '来', '上班', '啊', '。'], 'A team lead needs to come in even more.', 'Penanggung jawab justru harus lebih rajin masuk.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(QUESTIONS), me(DUTIES), they(DUTIES_ANSWER)],
          prompt: say(['还', '有', '别的', '问题', '吗', '？'], 'Any other questions?', 'Ada pertanyaan lain?'),
          options: [
            { reply: PAY },
            {
              reply: say(['不', '加薪', '我', '就', '不', '做', '。'], "No pay rise, no deal.", 'Kalau gaji tidak naik, saya tidak mau.'),
              reaction: say(['黛薇', '，', '这', '个', '可以', '委婉', '一点儿', '问', '。'], 'Dewi, you can ask that a bit more tactfully.', 'Dewi, itu bisa ditanyakan dengan lebih halus.'),
            },
            {
              reply: say(['布迪', '为什么', '在', '我', '的', '小组', '？'], 'Why is Budi in my team?', 'Kenapa Budi masuk tim saya?'),
              reaction: say(['布迪', '很', '认真', '，', '你们', '一起', '工作', '很', '好', '。'], "Budi is conscientious; the two of you work well together.", 'Budi rajin, kalian bekerja sama dengan baik.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Manager,
          prompt: say(['会', '的', '，', '下', '个', '月', '开始', '加薪', '，', '详细', '的', '我', '会', '发', '邮件', '给', '你', '。'], "It will. The rise starts next month; I'll email you the details.", 'Iya. Kenaikan gaji mulai bulan depan, rinciannya saya kirim lewat email.'),
          options: [
            say(['谢谢', '张经理', '，', '谢谢', '您', '相信', '我', '。'], 'Thank you, Manager Zhang, thank you for believing in me.', 'Terima kasih, Manajer Zhang, terima kasih atas kepercayaannya.'),
            say(['为什么', '不', '是', '这', '个', '月', '？'], 'Why not this month?', 'Kenapa tidak bulan ini?'),
            say(['我', '要', '去', '苏拉威西', '出差', '。'], "I'm going to Sulawesi on business.", 'Saya mau dinas ke Sulawesi.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: PAY },
      ],
    },
    {
      id: 'work-3f-promotion-l4',
      title: { en: 'Challenge: your first month', id: 'Tantangan: bulan pertamamu' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [],
          prompt: say(['当', '了', '负责人', '，', '第', '一', '个', '月', '你', '打算', '做', '什么', '？'], 'As team lead, what do you plan to do in your first month?', 'Sebagai penanggung jawab, apa rencanamu di bulan pertama?'),
          options: [
            { reply: say(['我', '想', '先', '和', '小组', '的', '同事', '一', '个', '一', '个', '谈', '，', '然后', '去', '苏拉威西', '见', '一下', '那边', '的', '顾客', '。'], "I'd like to talk to each person in the team first, then go to Sulawesi to meet the customers there.", 'Saya ingin bicara dulu dengan setiap anggota tim satu per satu, lalu ke Sulawesi menemui pelanggan di sana.') },
            {
              reply: say(['我', '想', '先', '休息', '一', '个', '月', '。'], "I'd like to rest for a month first.", 'Saya ingin istirahat dulu sebulan.'),
              reaction: say(['刚', '升职', '就', '休息', '？', '这', '可', '不', '行', '。'], 'Rest right after a promotion? That will not do.', 'Baru naik jabatan langsung istirahat? Itu tidak bisa.'),
            },
            {
              reply: say(['我', '让', '他们', '都', '听', '我', '的', '。'], "I'll make them all do what I say.", 'Saya akan membuat mereka semua menurut pada saya.'),
              reaction: say(['当', '负责人', '要', '先', '听', '大家', '的', '意见', '。'], 'A team lead should listen to everyone first.', 'Penanggung jawab harus mendengarkan pendapat semua orang dulu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.GroupReply,
          group: say(['雅加达', '办公室'], 'Jakarta office', 'Kantor Jakarta'),
          messages: [
            {
              from: Character.Manager,
              sentence: say(['告诉', '大家', '一', '个', '好', '消息', '，', '黛薇', '升职', '了', '！'], 'Good news, everyone: Dewi has been promoted!', 'Kabar baik untuk semua: Dewi naik jabatan!'),
            },
            {
              from: Character.Teammate,
              sentence: say(['祝贺', '黛薇', '！', '以后', '请', '多', '帮助', '！'], 'Congratulations, Dewi! Please keep helping us!', 'Selamat, Dewi! Mohon bimbingannya!'),
            },
          ],
          reply: say(['谢谢', '大家', '！', '以后', '我们', '一起', '努力', '！'], "Thank you, everyone! Let's work hard together!", 'Terima kasih semuanya! Mari berusaha bersama!'),
          distractors: ['加薪', '我'],
        },
        {
          kind: K.Respond,
          speaker: Character.Client,
          prompt: say(['你', '从', '助理', '到', '负责人', '，', '走', '得', '很', '好', '。', '你', '的', '路', '，', '你', '来', '走', '。'], "From assistant to team lead: you've walked it well. Your path, your way.", 'Dari asisten menjadi penanggung jawab, langkahmu bagus. Jalurmu, pilihanmu.'),
          options: [
            say(['谢谢', '林总', '，', '我', '会', '继续', '努力', '的', '。'], "Thank you, Mr Lin. I'll keep working hard.", 'Terima kasih, Pak Lin. Saya akan terus berusaha.'),
            say(['路', '太', '远', '了', '，', '我', '想', '坐', '车', '。'], "The road's too long, I'd rather ride.", 'Jalannya terlalu jauh, saya mau naik mobil saja.'),
            say(['那', '加薪', '多少', '？'], 'So how much is the rise?', 'Jadi naik berapa?'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['谢谢', '您', '相信', '我', '，', '我', '一定', '努力', '。'], 'Thank you for believing in me. I will give it my all.', 'Terima kasih atas kepercayaannya, saya pasti berusaha keras.'),
          distractors: ['加薪', '升职'],
        },
        { kind: K.Speak, sentence: DUTIES },
      ],
    },
  ],
};
