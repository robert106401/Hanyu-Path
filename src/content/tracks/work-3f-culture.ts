import {
  Character,
  ExerciseKind as K,
  OverhearSetting,
  type ChatLine,
  type Sentence,
  type Token,
  type Unit,
} from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });
const they = (sentence: Sentence): ChatLine => ({ mine: false, sentence });
const me = (sentence: Sentence): ChatLine => ({ mine: true, sentence });

const OFFICE = say(['雅加达', '办公室'], 'Jakarta office', 'Kantor Jakarta');

const ZHANG_ANGRY = say(
  ['布迪', '说', '好', '的', '，', '结果', '报表', '还', '是', '没有', '做', '完', '。', '他', '为什么', '不', '早', '说', '？'],
  "Budi said OK, and the figures still aren't done. Why didn't he say so earlier?",
  'Budi bilang oke, ternyata laporannya tetap belum selesai. Kenapa dia tidak bilang dari awal?',
);
const EXPLAIN_YES = say(
  ['张经理', '，', '在', '印度尼西亚', '，', '好', '的', '有', '的', '时候', '只', '是', '表示', '听', '到', '了', '，', '不', '一定', '是', '能', '做', '完', '。'],
  "Manager Zhang, in Indonesia \"OK\" sometimes only means \"I heard you\", not necessarily \"I can finish it\".",
  'Manajer Zhang, di Indonesia "iya" kadang hanya berarti "saya dengar", belum tentu "saya bisa menyelesaikannya".',
);
const ZHANG_SEES = say(
  ['原来', '是', '这样', '。', '那', '我', '今天', '在', '会_meeting', '上', '批评', '他', '，', '是', '不', '是', '也', '不', '太', '好', '？'],
  "So that's how it is. Then was it also not great that I criticised him in the meeting today?",
  'Oh, begitu. Lalu tadi saya menegurnya di rapat, apa itu juga kurang baik?',
);
const PRIVATE = say(
  ['是', '的', '，', '在', '大家', '面前', '批评', '，', '他', '会', '很', '难过', '。', '以后', '可以', '叫', '他', '来', '办公室', '，', '委婉', '一点儿', '说', '。'],
  "Yes. Criticised in front of everyone, he'll feel awful. Next time you could call him into your office and put it more tactfully.",
  'Ya, ditegur di depan semua orang, dia pasti sedih sekali. Lain kali Bapak bisa memanggilnya ke ruangan dan bicara lebih halus.',
);
const BUDI_SAD = say(
  ['黛薇', '，', '张经理', '今天', '在', '大家', '面前', '批评', '我', '，', '他', '是', '不', '是', '不', '喜欢', '我', '？'],
  "Dewi, Manager Zhang criticised me in front of everyone today. Does he not like me?",
  'Dewi, hari ini Manajer Zhang menegur saya di depan semua orang. Apa dia tidak suka saya?',
);
const NOT_PERSONAL = say(
  ['不', '是', '的', '。', '中国', '的', '经理', '说话', '比较', '直接', '，', '他', '说', '的', '是', '工作', '，', '不', '是', '你', '这', '个', '人', '。'],
  "No. Chinese managers speak quite directly. He was talking about the work, not about you as a person.",
  'Bukan. Manajer Tionghoa bicaranya cukup langsung. Yang dia bahas pekerjaannya, bukan pribadimu.',
);
const BUDI_WHAT = say(
  ['那', '我', '以后', '应该', '怎么', '做', '？'],
  'Then what should I do from now on?',
  'Lalu ke depannya saya harus bagaimana?',
);
const SAY_EARLY = say(
  ['有', '困难', '就', '早', '一点儿', '说', '，', '告诉', '他', '你', '什么', '时候', '能', '做', '完', '。', '他', '会', '理解', '的', '。'],
  "If there's a difficulty, say so early, and tell him when you can finish. He'll understand.",
  'Kalau ada kesulitan, bilang lebih awal, dan beri tahu kapan kamu bisa selesai. Beliau pasti mengerti.',
);

/**
 * WORK_3F_CULTURE is floor 3, unit 8 of the work line. Budi, an Indonesian colleague, said "OK" to
 * a deadline he could not meet, and Manager Zhang criticised him in front of the team. Dewi talks
 * to each in turn: to the manager about what "OK" can mean in Indonesia and why public criticism
 * stings, to Budi about Chinese directness and saying problems early. Scene word: 委婉; name: 布迪.
 * All text is original.
 */
export const WORK_3F_CULTURE: Unit = {
  id: 'work-3f-culture',
  level: 4,
  title: { en: 'Clear up a misunderstanding', id: 'Meluruskan salah paham' },
  scene: {
    en: 'A missed deadline and a public telling-off: Dewi explains each side to the other, tactfully',
    id: 'Tenggat yang terlewat dan teguran di depan umum: Dewi menjelaskan masing-masing pihak kepada yang lain dengan halus',
  },
  goal: {
    en: 'I can explain a cultural difference between a Chinese manager and an Indonesian colleague, tactfully, and help both sides move on.',
    id: 'Saya bisa menjelaskan perbedaan budaya antara manajer Tionghoa dan rekan Indonesia dengan halus, dan membantu kedua pihak berdamai.',
  },
  emblem: '误',
  lessons: [
    {
      id: 'work-3f-culture-l1',
      title: { en: 'Saying it gently', id: 'Bicara dengan halus' },
      teaches: ['布迪', '委婉'],
      exercises: [
        {
          kind: K.NewWord,
          word: '布迪',
          example: say(['布迪', '是', '我', '的', '同事', '，', '他', '是', '雅加达', '人', '。'], 'Budi is my colleague; he is from Jakarta.', 'Budi rekan kerja saya, dia orang Jakarta.'),
        },
        {
          kind: K.NewWord,
          word: '委婉',
          example: say(['批评', '别人', '的', '时候', '，', '说话', '要', '委婉', '一点儿', '。'], 'When you criticise someone, put it a bit more tactfully.', 'Kalau menegur orang, bicaralah sedikit lebih halus.'),
        },
        { kind: K.ChooseMeaning, word: '委婉', options: ['委婉', '直接', '客气'] },
        { kind: K.Listen, word: '委婉', options: ['委婉', '误会', '批评'] },
        { kind: K.Match, words: ['委婉', '误会', '批评', '直接', '理解'] },
        {
          kind: K.Build,
          sentence: say(['张经理', '说话', '比较', '直接', '，', '布迪', '说话', '比较', '委婉', '。'], 'Manager Zhang speaks quite directly; Budi speaks more tactfully.', 'Manajer Zhang bicaranya cukup langsung; Budi lebih halus.'),
          distractors: ['误会', '批评'],
        },
      ],
    },
    {
      id: 'work-3f-culture-l2',
      title: { en: 'What went wrong', id: 'Apa yang salah' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            {
              from: Character.Manager,
              sentence: say(['布迪', '，', '三', '月', '的', '报表', '星期', '五', '以前', '能', '做', '完', '吗', '？'], 'Budi, can you finish the March figures before Friday?', 'Budi, laporan angka Maret bisa selesai sebelum Jumat?'),
            },
          ],
          reply: say(['好', '的', '，', '张经理', '。'], 'OK, Manager Zhang.', 'Baik, Manajer Zhang.'),
          distractors: ['不', '委婉'],
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Teammate,
          audio: say(
            ['黛薇', '，', '报表', '太', '多', '了', '，', '星期', '五', '做', '不', '完', '。', '可是', '张经理', '问', '我', '的', '时候', '，', '我', '不', '好', '意思', '说', '不', '行', '。'],
            "Dewi, there are too many figures, I can't finish by Friday. But when Manager Zhang asked me, I felt too awkward to say no.",
            'Dewi, laporannya terlalu banyak, tidak bisa selesai hari Jumat. Tapi waktu Manajer Zhang tanya, saya sungkan bilang tidak bisa.',
          ),
          question: { en: 'Why did Budi say "OK"?', id: 'Kenapa Budi bilang "iya"?' },
          options: [
            { en: 'He felt too awkward to say no to the manager', id: 'Dia sungkan menolak manajer' },
            { en: 'He thought the figures were easy', id: 'Dia kira laporannya gampang' },
            { en: 'He had already finished', id: 'Dia sudah selesai' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Colleague,
          audio: say(
            ['黛薇', '，', '张经理', '今天', '开会', '的', '时候', '批评', '了', '布迪', '，', '布迪', '一', '下午', '都', '没有', '说话', '。'],
            "Dewi, Manager Zhang criticised Budi in the meeting today, and Budi didn't say a word all afternoon.",
            'Dewi, tadi di rapat Manajer Zhang menegur Budi, dan Budi diam saja sepanjang sore.',
          ),
          question: { en: 'What happened in the meeting?', id: 'Apa yang terjadi di rapat?' },
          options: [
            { en: 'The manager criticised Budi, and Budi went quiet all afternoon', id: 'Manajer menegur Budi, dan Budi diam sepanjang sore' },
            { en: 'Budi argued with the manager', id: 'Budi berdebat dengan manajer' },
            { en: 'The manager praised Budi in front of everyone', id: 'Manajer memuji Budi di depan semua orang' },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Colleague,
          prompt: say(['你', '觉得', '这', '是', '谁', '的', '问题', '？'], 'Whose fault do you think it is?', 'Menurutmu ini salah siapa?'),
          options: [
            say(['我', '觉得', '是', '一', '个', '误会', '，', '他们', '的', '习惯', '不', '一样', '。'], "I think it's a misunderstanding. They have different habits.", 'Menurut saya ini salah paham, kebiasaan mereka berbeda.'),
            say(['都', '是', '张经理', '的', '问题', '。'], "It's all Manager Zhang's fault.", 'Semuanya salah Manajer Zhang.'),
            say(['都', '是', '布迪', '的', '问题', '。'], "It's all Budi's fault.", 'Semuanya salah Budi.'),
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: '"Iya" and the direct boss', id: '"Iya" dan atasan yang lugas' },
            body: {
              en: 'Many Indonesians say "iya" to show they heard and to avoid a refusal; it is not always a promise. Many Chinese managers hear 好的 as a commitment, and they say what is wrong directly, sometimes in front of the team, which can feel humiliating to Indonesian staff. Neither is rude in its own culture. The fix: confirm deadlines in numbers (星期五几点？), raise difficulties early, and keep criticism private.',
              id: 'Banyak orang Indonesia bilang "iya" untuk menunjukkan mereka mendengar dan menghindari penolakan; itu tidak selalu janji. Banyak manajer Tionghoa menganggap 好的 sebagai komitmen, dan mereka menyampaikan kesalahan secara langsung, kadang di depan tim, yang bisa terasa memalukan bagi staf Indonesia. Keduanya tidak kasar dalam budayanya masing-masing. Solusinya: pastikan tenggat dengan angka (星期五几点？), sampaikan kesulitan lebih awal, dan tegur secara pribadi.',
            },
            example: say(['有', '困难', '就', '早', '一点儿', '说', '。'], 'If there is a difficulty, say so early.', 'Kalau ada kesulitan, bilang lebih awal.'),
          },
        },
      ],
    },
    {
      id: 'work-3f-culture-l3',
      title: { en: 'Talk to the manager', id: 'Bicara dengan manajer' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: ZHANG_ANGRY,
          options: [
            { reply: EXPLAIN_YES },
            {
              reply: say(['布迪', '太', '懒', '了', '。'], 'Budi is too lazy.', 'Budi terlalu malas.'),
              reaction: say(['是', '吗', '？', '我', '看', '他', '平常', '很', '认真', '啊', '。'], "Is he? He usually seems very conscientious to me.", 'Masa? Saya lihat biasanya dia rajin.'),
            },
            {
              reply: say(['是', '您', '的', '问题', '，', '您', '不', '应该', '问', '他', '。'], "It's your fault, you shouldn't have asked him.", 'Itu salah Bapak, Bapak tidak seharusnya menanyainya.'),
              reaction: say(['我', '是', '经理', '，', '问', '工作', '是', '我', '的', '责任', '。'], "I'm the manager; asking about the work is my job.", 'Saya manajer, menanyakan pekerjaan itu tanggung jawab saya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(ZHANG_ANGRY), me(EXPLAIN_YES)],
          prompt: ZHANG_SEES,
          options: [
            { reply: PRIVATE },
            {
              reply: say(['没有', '关系', '，', '他', '早', '就', '忘', '了', '。'], "Don't worry, he's long forgotten.", 'Tidak apa-apa, dia sudah lupa dari tadi.'),
              reaction: say(['可是', '小陈', '说', '他', '一', '下午', '都', '没有', '说话', '。'], 'But Xiao Chen says he has not said a word all afternoon.', 'Tapi kata Xiao Chen dia diam saja sepanjang sore.'),
            },
            {
              reply: say(['是', '的', '，', '您', '太', '不', '礼貌', '了', '！'], 'Yes, you were very rude!', 'Ya, Bapak tidak sopan sekali!'),
              reaction: say(['黛薇', '，', '你', '说话', '也', '可以', '委婉', '一点儿', '。'], 'Dewi, you could put that a bit more tactfully too.', 'Dewi, kamu juga bisa bicara lebih halus.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Manager,
          prompt: say(['谢谢', '你', '告诉', '我', '这些', '。', '下', '次', '我', '会', '注意', '的', '。'], "Thanks for telling me all this. I'll be careful next time.", 'Terima kasih sudah memberi tahu saya. Lain kali saya akan lebih hati-hati.'),
          options: [
            say(['不', '客气', '。', '我', '也', '会', '和', '布迪', '谈', '一下', '。'], "You're welcome. I'll have a word with Budi too.", 'Sama-sama. Saya juga akan bicara dengan Budi.'),
            say(['对', '，', '您', '一定', '要', '改', '。'], 'Right, you really must change.', 'Betul, Bapak harus berubah.'),
            say(['报表', '星期', '五', '做', '完', '。'], 'The figures will be done Friday.', 'Laporannya selesai Jumat.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['在', '印度尼西亚', '，', '好', '的', '有', '的', '时候', '只', '是', '表示', '听', '到', '了', '。'], 'In Indonesia, "OK" sometimes only means "I heard you".', 'Di Indonesia, "iya" kadang hanya berarti "saya dengar".') },
      ],
    },
    {
      id: 'work-3f-culture-l4',
      title: { en: 'Challenge: talk to Budi', id: 'Tantangan: bicara dengan Budi' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Teammate,
          history: [],
          prompt: BUDI_SAD,
          options: [
            { reply: NOT_PERSONAL },
            {
              reply: say(['对', '，', '他', '不', '喜欢', '你', '。'], "Right, he doesn't like you.", 'Iya, dia tidak suka kamu.'),
              reaction: say(['真', '的', '吗', '？', '那', '我', '以后', '怎么', '工作', '啊', '？'], 'Really? Then how am I supposed to work from now on?', 'Serius? Lalu ke depannya saya kerja bagaimana?'),
            },
            {
              reply: say(['别', '想', '了', '，', '我们', '去', '吃', '饭', '吧', '。'], "Stop thinking about it, let's go and eat.", 'Sudahlah, ayo makan saja.'),
              reaction: say(['吃', '饭', '可以', '，', '可是', '我', '还', '是', '很', '难过', '。'], "Eating is fine, but I still feel awful.", 'Makan boleh, tapi saya tetap sedih.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Teammate,
          history: [they(BUDI_SAD), me(NOT_PERSONAL)],
          prompt: BUDI_WHAT,
          options: [
            { reply: SAY_EARLY },
            {
              reply: say(['以后', '他', '问', '你', '，', '你', '都', '说', '不', '行', '。'], 'From now on, whatever he asks, just say no.', 'Mulai sekarang, apa pun yang dia tanya, bilang tidak bisa.'),
              reaction: say(['都', '说', '不', '行', '？', '那', '他', '会', '更', '生气', '吧', '。'], "Say no to everything? He'd be even angrier.", 'Semuanya bilang tidak bisa? Nanti dia makin marah.'),
            },
            {
              reply: say(['你', '换', '一', '个', '公司', '吧', '。'], 'Find another company.', 'Pindah perusahaan saja.'),
              reaction: say(['我', '喜欢', '这', '个', '工作', '，', '不', '想', '换', '。'], "I like this job, I don't want to leave.", 'Saya suka pekerjaan ini, tidak mau pindah.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            {
              from: Character.Manager,
              sentence: say(['布迪', '，', '报表', '的', '事', '你', '下午', '来', '我', '办公室', '谈', '一下', '。'], 'Budi, come to my office this afternoon to talk about the figures.', 'Budi, sore ini ke ruangan saya untuk membahas laporan angkanya.'),
            },
            {
              from: Character.Teammate,
              sentence: say(['好', '的', '，', '我', '三', '点', '过去', '。', '报表', '下', '星期', '二', '能', '做', '完', '。'], "OK, I'll come over at three. The figures can be done next Tuesday.", 'Baik, jam tiga saya ke sana. Laporannya bisa selesai Selasa depan.'),
            },
          ],
          reply: say(['布迪', '，', '有', '需要', '帮忙', '的', '就', '告诉', '我', '。'], 'Budi, if you need any help, just tell me.', 'Budi, kalau perlu bantuan, bilang saja ke saya.'),
          distractors: ['批评', '委婉'],
        },
        {
          kind: K.Build,
          sentence: say(['他', '说', '的', '是', '工作', '，', '不', '是', '你', '这', '个', '人', '。'], 'He was talking about the work, not about you as a person.', 'Yang dia bahas pekerjaannya, bukan pribadimu.'),
          distractors: ['直接', '委婉'],
        },
        { kind: K.Speak, sentence: SAY_EARLY },
      ],
    },
  ],
};
