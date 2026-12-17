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

/** NOTICE is the meeting notice Manager Zhang sends round on Wednesday. */
const NOTICE: Material = {
  kind: MaterialKind.Notice,
  title: say(['星期', '四', '的', '会议'], "Thursday's meeting", 'Rapat hari Kamis'),
  rows: [
    { words: say(['星期', '四', '上午', '十', '点'], 'Thursday, 10 am', 'Kamis, jam 10 pagi'), side: '10:00' },
    { words: say(['三', '楼', '会议', '室'], 'Meeting room, third floor', 'Ruang rapat, lantai tiga'), side: '3F' },
    { words: say(['说', '星期', '五', '客人', '来', '的', '事'], "About the visitor coming on Friday", 'Membahas tamu yang datang hari Jumat') },
    { words: say(['请', '带', '笔记本'], 'Please bring a notebook', 'Harap bawa buku catatan') },
  ],
};

/** BOARD is what Manager Zhang writes on the whiteboard at the end of the meeting: who does what on Friday. */
const BOARD: Material = {
  kind: MaterialKind.Notice,
  title: say(['星期', '五'], 'Friday', 'Jumat'),
  rows: [
    { words: say(['小陈', '去', '机场', '接', '客人'], 'Xiao Chen picks the visitor up at the airport', 'Xiao Chen menjemput tamu di bandara'), side: '9:00' },
    { words: say(['张经理', '介绍', '公司'], 'Manager Zhang presents the company', 'Manajer Zhang memperkenalkan perusahaan'), side: '11:00' },
    { words: say(['黛薇', '找', '饭馆'], 'Dewi finds a restaurant', 'Dewi mencari restoran') },
    { words: say(['大家', '一起', '吃', '午饭'], 'Lunch all together', 'Makan siang bersama'), side: '12:30' },
  ],
};

const OPEN_IT = say(
  ['黛薇', '，', '投影仪', '已经', '好', '了', '，', '你', '帮', '我', '打开', '一下', '。'],
  "Dewi, the projector's working again. Could you turn it on for me?",
  'Dewi, proyektornya sudah bisa dipakai lagi. Tolong nyalakan, ya.',
);
const RIGHT_AWAY = say(['好', '的', '，', '我', '马上', '打开', '。'], "Sure, I'll turn it on now.", 'Baik, segera saya nyalakan.');
const RESTAURANT = say(
  ['小陈', '说', '去', '公司', '旁边', '的', '饭馆', '，', '你', '觉得', '怎么样', '？'],
  'Xiao Chen suggests the restaurant next to the office. What do you think?',
  'Xiao Chen mengusulkan restoran di sebelah kantor. Menurutmu bagaimana?',
);
const AGREE = say(
  ['我', '同意', '，', '那个', '饭馆', '很', '近', '，', '菜', '也', '很', '好吃', '。'],
  "I agree. It's close, and the food is good too.",
  'Saya setuju. Restorannya dekat, makanannya juga enak.',
);
const TEN_O_CLOCK = say(
  ['客人', '的', '飞机', '十', '点', '到', '，', '我们', '十', '点', '从', '公司', '出发', '，', '怎么样', '？'],
  "The visitor's plane lands at ten. We leave the office at ten. How's that?",
  'Pesawat tamu mendarat jam sepuluh. Kita berangkat dari kantor jam sepuluh. Bagaimana?',
);
const DISAGREE = say(
  ['我', '不', '太', '同意', '。', '路上', '要', '一', '个', '小时', '，', '九', '点', '出发', '比较', '好', '。'],
  "I don't quite agree. The drive takes an hour, so leaving at nine is better.",
  'Saya kurang setuju. Perjalanannya satu jam, jadi lebih baik berangkat jam sembilan.',
);

/**
 * WORK_1F_MEETING is floor 1, unit 3 of the work line. On Thursday the office meets to plan
 * Friday's visit. Dewi reads the notice, turns on the projector, agrees with one plan and
 * politely disagrees with another (the airport run is an hour, not ten minutes), then reads the
 * whiteboard to see who does what. Scene words: 投影仪, 白板. All text is original.
 */
export const WORK_1F_MEETING: Unit = {
  id: 'work-1f-meeting',
  level: 3,
  title: { en: 'In a meeting', id: 'Dalam rapat' },
  scene: {
    en: "The office plans Friday's visit: Dewi follows the meeting, agrees, disagrees politely and notes who does what",
    id: 'Kantor merencanakan kunjungan hari Jumat: Dewi mengikuti rapat, setuju, menolak dengan sopan, dan mencatat pembagian tugas',
  },
  goal: {
    en: "I can catch a meeting's time and place, say politely whether I agree, and note who does what.",
    id: 'Saya bisa menangkap waktu dan tempat rapat, menyatakan setuju atau tidak dengan sopan, dan mencatat siapa mengerjakan apa.',
  },
  emblem: '会',
  lessons: [
    {
      id: 'work-1f-meeting-l1',
      title: { en: 'The meeting room', id: 'Ruang rapat' },
      teaches: ['投影仪', '白板'],
      exercises: [
        {
          kind: K.NewWord,
          word: '投影仪',
          example: say(['会议', '室', '里', '有', '一', '个', '投影仪', '。'], 'There is a projector in the meeting room.', 'Di ruang rapat ada sebuah proyektor.'),
        },
        {
          kind: K.NewWord,
          word: '白板',
          example: say(['张经理', '在', '白板', '上', '写', '了', '星期', '五', '的', '日程', '。'], "Manager Zhang wrote Friday's schedule on the whiteboard.", 'Manajer Zhang menulis jadwal hari Jumat di papan tulis.'),
        },
        { kind: K.ChooseMeaning, word: '白板', options: ['白板', '黑板', '投影仪'] },
        { kind: K.Listen, word: '投影仪', options: ['投影仪', '白板', '报表'] },
        { kind: K.Match, words: ['投影仪', '白板', '笔记本', '会议', '同意'] },
        {
          kind: K.Build,
          sentence: say(['请', '在', '白板', '上', '写', '一下', '。'], 'Please write it on the whiteboard.', 'Tolong tulis di papan tulis.'),
          distractors: ['投影仪', '报表'],
        },
      ],
    },
    {
      id: 'work-1f-meeting-l2',
      title: { en: 'Read the meeting notice', id: 'Baca pengumuman rapat' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: NOTICE,
          question: say(['会议', '在', '哪儿', '开', '？'], 'Where is the meeting?', 'Rapatnya di mana?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: NOTICE,
          question: say(['开会', '要', '带', '什么', '？'], 'What should you bring?', 'Apa yang harus dibawa?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Colleague,
          audio: say(
            ['黛薇', '，', '会议', '室', '的', '投影仪', '坏', '了', '，', '我们', '用', '白板', '吧', '。'],
            "Dewi, the projector in the meeting room is broken. Let's use the whiteboard.",
            'Dewi, proyektor di ruang rapat rusak. Kita pakai papan tulis saja.',
          ),
          question: { en: "What's the problem?", id: 'Apa masalahnya?' },
          options: [
            { en: "The projector is broken, so they'll use the whiteboard", id: 'Proyektornya rusak, jadi mereka pakai papan tulis' },
            { en: 'The meeting room is busy, so they meet in the office', id: 'Ruang rapat terpakai, jadi rapat di kantor' },
            { en: 'The whiteboard is dirty, so they use the projector', id: 'Papan tulisnya kotor, jadi mereka pakai proyektor' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: NOTICE,
          question: say(['开会', '说', '什么', '事', '？'], 'What is the meeting about?', 'Rapatnya membahas apa?'),
          answer: 2,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Disagreeing in a Chinese meeting', id: 'Tidak setuju dalam rapat orang Tionghoa' },
            body: {
              en: 'Juniors usually speak after the manager has set out the plan. To disagree, soften it and give a reason: 我不太同意，因为… or 我觉得…比较好. A flat 你说得不对 to a senior in front of others sounds rude; if it is delicate, raise it with them afterwards. Meetings end with who does what, often written on the whiteboard: copy it down.',
              id: 'Staf junior biasanya bicara setelah manajer menjelaskan rencananya. Kalau tidak setuju, perhalus dan beri alasan: 我不太同意，因为… atau 我觉得…比较好. Mengatakan 你说得不对 langsung kepada atasan di depan orang lain terdengar kasar; kalau sensitif, sampaikan berdua setelah rapat. Rapat diakhiri dengan pembagian tugas, sering ditulis di papan tulis: catatlah.',
            },
            example: say(['我', '觉得', '九', '点', '出发', '比较', '好', '。'], 'I think leaving at nine would be better.', 'Menurut saya lebih baik berangkat jam sembilan.'),
          },
        },
      ],
    },
    {
      id: 'work-1f-meeting-l3',
      title: { en: 'Agree or disagree', id: 'Setuju atau tidak' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: OPEN_IT,
          options: [
            { reply: RIGHT_AWAY },
            {
              reply: say(['投影仪', '是', '什么', '？'], "What's a projector?", 'Proyektor itu apa?'),
              reaction: say(['就', '是', '那个', '，', '在', '桌子', '上', '。'], "That one there, on the table.", 'Itu, yang di atas meja.'),
            },
            {
              reply: say(['对不起', '，', '我', '不', '会', '开车', '。'], "Sorry, I can't drive.", 'Maaf, saya tidak bisa menyetir.'),
              reaction: say(['不', '是', '开车', '，', '是', '打开', '投影仪', '！'], 'Not drive a car. Turn on the projector!', 'Bukan menyetir, nyalakan proyektornya!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(OPEN_IT), me(RIGHT_AWAY)],
          prompt: RESTAURANT,
          options: [
            { reply: AGREE },
            {
              reply: say(['我', '不', '吃', '饭', '。'], "I don't eat.", 'Saya tidak makan.'),
              reaction: say(['我', '是', '问', '你', '，', '那个', '饭馆', '怎么样', '。'], "I'm asking what you think of that restaurant.", 'Saya tanya pendapatmu tentang restoran itu.'),
            },
            {
              reply: say(['我', '觉得', '小陈', '不', '好', '。'], "I don't think Xiao Chen is good.", 'Menurut saya Xiao Chen tidak baik.'),
              reaction: say(['我们', '说', '的', '是', '饭馆', '，', '不', '是', '小陈', '。'], "We're talking about the restaurant, not Xiao Chen.", 'Yang kita bahas restorannya, bukan Xiao Chen.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(RESTAURANT), me(AGREE)],
          prompt: TEN_O_CLOCK,
          options: [
            { reply: DISAGREE },
            {
              reply: say(['好', '的', '，', '十', '点', '出发', '。'], 'OK, we leave at ten.', 'Baik, berangkat jam sepuluh.'),
              reaction: say(['等', '一下', '，', '去', '机场', '要', '多', '长', '时间', '？'], 'Wait, how long does it take to get to the airport?', 'Tunggu, ke bandara butuh berapa lama?'),
            },
            {
              reply: say(['你', '说', '得', '不', '对', '！'], "You're wrong!", 'Bapak salah!'),
              reaction: say(['你', '为什么', '这么', '说', '？'], 'Why do you say that?', 'Kenapa kamu bilang begitu?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Colleague,
          prompt: say(['你', '在', '会_meeting', '上', '说', '得', '很', '好', '！'], 'You spoke really well in the meeting!', 'Tadi kamu bicara bagus sekali di rapat!'),
          options: [
            say(['谢谢', '，', '我', '还', '要', '多', '学习', '。'], 'Thanks, I still have a lot to learn.', 'Terima kasih, saya masih harus banyak belajar.'),
            say(['我', '不', '同意', '。'], "I don't agree.", 'Saya tidak setuju.'),
            say(['会议', '室', '在', '三', '楼', '。'], 'The meeting room is on the third floor.', 'Ruang rapat di lantai tiga.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['我', '不', '太', '同意', '，', '九', '点', '出发', '比较', '好', '。'], "I don't quite agree. Leaving at nine is better.", 'Saya kurang setuju. Lebih baik berangkat jam sembilan.') },
      ],
    },
    {
      id: 'work-1f-meeting-l4',
      title: { en: 'Challenge: who does what', id: 'Tantangan: siapa mengerjakan apa' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: BOARD,
          question: say(['谁', '去', '机场', '接', '客人', '？'], 'Who picks the visitor up at the airport?', 'Siapa yang menjemput tamu di bandara?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: BOARD,
          question: say(['黛薇', '要', '做', '什么', '？'], 'What does Dewi have to do?', 'Apa tugas Dewi?'),
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['大家', '都', '清楚', '了', '吗', '？', '还', '有', '问题', '吗', '？'], 'Is everything clear? Any more questions?', 'Semua sudah jelas? Masih ada pertanyaan?'),
          options: [
            { reply: say(['清楚', '了', '。', '我', '去', '找', '饭馆', '，', '下午', '告诉', '您', '。'], "It's clear. I'll find a restaurant and let you know this afternoon.", 'Sudah jelas. Saya cari restorannya, sore ini saya kabari Bapak.') },
            {
              reply: say(['我', '想', '回', '家', '。'], 'I want to go home.', 'Saya mau pulang.'),
              reaction: say(['会_meeting', '还', '没有', '开', '完', '呢', '。'], "The meeting isn't over yet.", 'Rapatnya belum selesai.'),
            },
            {
              reply: say(['我', '不', '知道', '。'], "I don't know.", 'Saya tidak tahu.'),
              reaction: say(['你', '不', '知道', '什么', '？', '可以', '问', '。'], "What don't you know? You can ask.", 'Apa yang kamu tidak tahu? Boleh tanya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: BOARD,
          question: say(['几', '点', '一起', '吃', '午饭', '？'], 'What time is lunch together?', 'Jam berapa makan siang bersama?'),
          answer: 3,
        },
        {
          kind: K.Build,
          sentence: say(['我', '觉得', '九', '点', '出发', '比较', '好', '。'], 'I think leaving at nine would be better.', 'Menurut saya lebih baik berangkat jam sembilan.'),
          distractors: ['白板', '同意'],
        },
        { kind: K.Speak, sentence: AGREE },
      ],
    },
  ],
};
