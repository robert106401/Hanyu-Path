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

/** RULES is the safety sign at the factory door that Wang Gong goes through with the new workers. */
const RULES: Material = {
  kind: MaterialKind.Notice,
  title: say(['工厂', '安全', '规定'], 'Factory safety rules', 'Aturan keselamatan pabrik'),
  rows: [
    { words: say(['进', '工厂', '一定', '要', '戴', '安全帽'], 'Always wear a safety helmet in the factory', 'Wajib memakai helm keselamatan di dalam pabrik') },
    { words: say(['工作', '的', '时候', '要', '穿', '反光衣'], 'Wear a hi-vis vest while working', 'Pakai rompi reflektif saat bekerja') },
    { words: say(['禁止', '吸', '烟'], 'No smoking', 'Dilarang merokok') },
    { words: say(['灭火器', '在', '门口', '左边'], 'Fire extinguisher: left of the door', 'Alat pemadam api: di kiri pintu') },
  ],
};

const TRANSLATE = say(
  ['黛薇', '，', '你', '帮', '我', '翻译', '一下', '，', '进', '工厂', '一定', '要', '戴', '安全帽', '。'],
  'Dewi, translate this for me: you must wear a safety helmet in the factory.',
  'Dewi, tolong terjemahkan: di dalam pabrik wajib memakai helm keselamatan.',
);
const DONE = say(
  ['好', '的', '，', '我', '翻译', '了', '。', '他们', '都', '听', '懂', '了', '。'],
  "OK, I've translated it. They all understood.",
  'Baik, sudah saya terjemahkan. Mereka semua paham.',
);
const HOW_TO_USE = say(
  ['如果', '着火', '了', '，', '先', '拿', '灭火器', '，', '然后', '马上', '打', '电话', '。'],
  'If there is a fire, first take the fire extinguisher, then phone at once.',
  'Kalau terjadi kebakaran, ambil dulu alat pemadam api, lalu segera telepon.',
);
const ASK_AGAIN = say(
  ['王工', '，', '对不起', '，', '先', '做', '什么', '？', '您', '能', '再', '说', '一', '遍', '吗', '？'],
  "Sorry, Wang Gong, what comes first? Could you say it again?",
  'Maaf, Wang Gong, yang pertama apa? Bisa diulang?',
);
const HOT = say(
  ['王工', '，', '工人', '问', '，', '天', '太', '热', '了', '，', '可以', '不', '穿', '反光衣', '吗', '？'],
  "Wang Gong, the workers are asking: it's too hot, can they go without the hi-vis vest?",
  'Wang Gong, para pekerja bertanya: cuacanya terlalu panas, boleh tidak pakai rompi reflektif?',
);

/**
 * WORK_3F_TRAINING is floor 3, unit 6 of the work line. Wang Gong, the factory's Chinese engineer,
 * runs a safety briefing for new Indonesian workers and Dewi interprets: she listens to the end,
 * asks when she has not understood, and passes each side's words on faithfully, including a
 * question the engineer would rather not hear. Scene words: 安全帽, 反光衣, 灭火器. All text is original.
 */
export const WORK_3F_TRAINING: Unit = {
  id: 'work-3f-training',
  level: 4,
  title: { en: 'Interpret a training', id: 'Menerjemahkan pelatihan' },
  scene: {
    en: 'Dewi interprets a safety briefing between a Chinese engineer and new Indonesian workers',
    id: 'Dewi menerjemahkan pengarahan keselamatan antara insinyur Tionghoa dan pekerja baru Indonesia',
  },
  goal: {
    en: "I can interpret simple safety rules between a Chinese engineer and local workers, ask when I haven't understood, and pass on both sides' words faithfully.",
    id: 'Saya bisa menerjemahkan aturan keselamatan sederhana antara insinyur Tionghoa dan pekerja lokal, bertanya kalau belum paham, dan menyampaikan kata-kata kedua pihak dengan jujur.',
  },
  emblem: '安',
  lessons: [
    {
      id: 'work-3f-training-l1',
      title: { en: 'Safety gear', id: 'Perlengkapan keselamatan' },
      teaches: ['安全帽', '反光衣', '灭火器'],
      exercises: [
        {
          kind: K.NewWord,
          word: '安全帽',
          example: say(['进', '工厂', '以前', '，', '大家', '都', '要', '戴', '安全帽', '。'], 'Before going into the factory, everyone must put on a safety helmet.', 'Sebelum masuk pabrik, semua harus memakai helm keselamatan.'),
        },
        {
          kind: K.NewWord,
          word: '反光衣',
          example: say(['晚上', '工作', '要', '穿', '反光衣', '，', '这样', '比较', '安全', '。'], 'At night you wear a hi-vis vest; it is safer.', 'Kalau kerja malam pakai rompi reflektif, lebih aman.'),
        },
        {
          kind: K.NewWord,
          word: '灭火器',
          example: say(['每', '个', '门口', '都', '有', '一', '个', '灭火器', '。'], 'There is a fire extinguisher by every door.', 'Di setiap pintu ada alat pemadam api.'),
        },
        { kind: K.ChooseMeaning, word: '反光衣', options: ['反光衣', '安全帽', '帽子'] },
        { kind: K.Listen, word: '灭火器', options: ['灭火器', '安全帽', '反光衣'] },
        { kind: K.Match, words: ['安全帽', '反光衣', '灭火器', '工人', '危险'] },
        {
          kind: K.Build,
          sentence: say(['进', '工厂', '要', '戴', '安全帽', '。'], 'Wear a safety helmet in the factory.', 'Di pabrik harus memakai helm keselamatan.'),
          distractors: ['穿', '灭火器'],
        },
      ],
    },
    {
      id: 'work-3f-training-l2',
      title: { en: 'Listen, then translate', id: 'Dengar, lalu terjemahkan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: RULES,
          question: say(['灭火器', '在', '哪儿', '？'], 'Where is the fire extinguisher?', 'Alat pemadam api di mana?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Engineer,
          audio: say(
            ['大家', '注意', '，', '工厂', '里', '禁止', '吸', '烟', '，', '想', '吸', '烟', '的', '人', '去', '外面', '。'],
            'Attention everyone: no smoking in the factory. Anyone who wants to smoke goes outside.',
            'Perhatian semuanya: dilarang merokok di dalam pabrik. Yang mau merokok, silakan ke luar.',
          ),
          question: { en: 'Which translation is right?', id: 'Terjemahan mana yang benar?' },
          options: [
            { en: 'No smoking in the factory; smokers go outside', id: 'Dilarang merokok di pabrik; yang merokok ke luar' },
            { en: 'You may smoke during breaks inside the factory', id: 'Boleh merokok di dalam pabrik saat istirahat' },
            { en: 'No eating in the factory; eat outside', id: 'Dilarang makan di pabrik; makan di luar' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Engineer,
          audio: say(
            ['安全帽', '每', '天', '都', '要', '检查', '，', '坏', '了', '马上', '换', '一', '个', '新', '的', '。'],
            'Check your helmet every day. If it is broken, change it for a new one at once.',
            'Periksa helm setiap hari. Kalau rusak, segera ganti yang baru.',
          ),
          question: { en: 'Which translation is right?', id: 'Terjemahan mana yang benar?' },
          options: [
            { en: 'Check the helmet daily; replace it at once if broken', id: 'Periksa helm setiap hari; segera ganti kalau rusak' },
            { en: 'Each worker gets a new helmet every day', id: 'Setiap pekerja dapat helm baru setiap hari' },
            { en: 'Bring your helmet home every evening', id: 'Bawa pulang helm setiap sore' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: RULES,
          question: say(['工作', '的', '时候', '要', '穿', '什么', '？'], 'What must you wear while working?', 'Saat bekerja harus memakai apa?'),
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Interpreting at work', id: 'Menjadi penerjemah di tempat kerja' },
            body: {
              en: 'Listen to the end before you start. If you have not understood, ask straight away (您能再说一遍吗？): a wrong safety instruction is worse than a pause. Do not add your own opinion or soften what either side says; translate the workers\' questions to the engineer too. Ask for the slides beforehand to learn the terms. 王工 is the usual way to address an engineer in a Chinese factory: surname + 工.',
              id: 'Dengarkan sampai selesai sebelum mulai. Kalau belum paham, langsung tanya (您能再说一遍吗？): instruksi keselamatan yang salah lebih buruk daripada jeda sebentar. Jangan menambahkan pendapat sendiri atau memperhalus ucapan pihak mana pun; terjemahkan juga pertanyaan pekerja kepada insinyur. Minta materinya lebih dulu untuk mempelajari istilahnya. 王工 adalah sapaan umum untuk insinyur di pabrik Tionghoa: marga + 工.',
            },
            example: say(['王工', '，', '您', '能', '再', '说', '一', '遍', '吗', '？'], 'Wang Gong, could you say that again?', 'Wang Gong, bisa diulang?'),
          },
        },
      ],
    },
    {
      id: 'work-3f-training-l3',
      title: { en: 'Ask, then pass it on', id: 'Tanya, lalu sampaikan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Engineer,
          history: [],
          prompt: TRANSLATE,
          options: [
            { reply: DONE },
            {
              reply: say(['这', '个', '太', '简单', '了', '，', '不', '用', '翻译', '。'], "That's too simple, no need to translate.", 'Itu terlalu gampang, tidak perlu diterjemahkan.'),
              reaction: say(['安全', '的', '事', '，', '再', '简单', '也', '要', '翻译', '。'], 'When it comes to safety, translate it however simple it is.', 'Soal keselamatan, segampang apa pun harus diterjemahkan.'),
            },
            {
              reply: say(['我', '觉得', '戴', '不', '戴', '都', '可以', '。'], "I think it doesn't matter whether they wear one.", 'Menurut saya pakai atau tidak sama saja.'),
              reaction: say(['你', '只_zhi', '要', '翻译', '，', '别', '加', '你', '的', '意见', '。'], 'Just translate. Do not add your own opinion.', 'Kamu cukup menerjemahkan, jangan tambahkan pendapatmu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Engineer,
          history: [they(TRANSLATE), me(DONE)],
          prompt: HOW_TO_USE,
          options: [
            { reply: ASK_AGAIN },
            {
              reply: say(['好', '，', '我', '自己', '猜', '一下', '再', '翻译', '。'], "OK, I'll guess and translate.", 'Oke, saya tebak saja lalu terjemahkan.'),
              reaction: say(['别', '猜', '！', '没有', '听', '清楚', '就', '问', '我', '。'], "Don't guess! If you didn't catch it, ask me.", 'Jangan menebak! Kalau tidak jelas, tanya saya.'),
            },
            {
              reply: say(['着火', '了', '？', '我们', '快', '走', '吧', '！'], "There's a fire? Let's get out!", 'Ada kebakaran? Ayo cepat keluar!'),
              reaction: say(['现在', '没有', '着火', '，', '我', '在', '讲', '如果', '着火', '了', '怎么', '办', '。'], "There's no fire now. I'm explaining what to do if there is one.", 'Sekarang tidak ada kebakaran, saya menjelaskan apa yang harus dilakukan kalau terjadi.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Engineer,
          history: [],
          prompt: say(['工人', '们', '有', '问题', '吗', '？'], 'Do the workers have any questions?', 'Para pekerja ada pertanyaan?'),
          options: [
            { reply: HOT },
            {
              reply: say(['没有', '，', '他们', '都', '同意', '。'], 'No, they all agree.', 'Tidak ada, mereka semua setuju.'),
              reaction: say(['我', '刚才', '看', '到', '有', '人', '在', '问', '你', '问题', '啊', '。'], 'I just saw someone asking you something.', 'Tadi saya lihat ada yang bertanya kepadamu.'),
            },
            {
              reply: say(['他们', '问', '的', '问题', '不', '重要', '，', '我', '已经', '回答', '了', '。'], "Their question wasn't important; I've already answered it.", 'Pertanyaan mereka tidak penting, sudah saya jawab.'),
              reaction: say(['你', '回答', '了', '什么', '？', '他们', '的', '问题', '要', '告诉', '我', '。'], 'What did you answer? Tell me their questions.', 'Kamu jawab apa? Pertanyaan mereka harus disampaikan ke saya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Engineer,
          prompt: say(['不', '行', '，', '反光衣', '一定', '要', '穿', '。', '我们', '可以', '换', '一', '种', '凉快', '一点儿', '的', '。'], "No, the vest is a must. We can switch to a cooler kind.", 'Tidak bisa, rompi wajib dipakai. Kita bisa ganti jenis yang lebih adem.'),
          options: [
            say(['好', '的', '，', '我', '翻译', '给', '他们', '。'], "OK, I'll translate that for them.", 'Baik, saya terjemahkan untuk mereka.'),
            say(['那', '我', '告诉', '他们', '可以', '不', '穿', '。'], "Then I'll tell them they don't have to wear it.", 'Kalau begitu saya bilang mereka boleh tidak pakai.'),
            say(['灭火器', '在', '门口', '。'], 'The fire extinguisher is by the door.', 'Alat pemadam api di dekat pintu.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: ASK_AGAIN },
      ],
    },
    {
      id: 'work-3f-training-l4',
      title: { en: 'Challenge: the safety check', id: 'Tantangan: cek keselamatan' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Engineer,
          audio: say(
            ['明天', '上午', '九', '点', '检查', '安全', '，', '没有', '戴', '安全帽', '或者', '没有', '穿', '反光衣', '的', '人', '不', '能', '进', '工厂', '。'],
            'Safety check tomorrow at nine. Anyone without a helmet or vest cannot enter the factory.',
            'Besok jam sembilan ada cek keselamatan. Yang tidak memakai helm atau rompi tidak boleh masuk pabrik.',
          ),
          question: { en: 'Which translation is right?', id: 'Terjemahan mana yang benar?' },
          options: [
            { en: 'Safety check at nine tomorrow; no helmet or vest, no entry', id: 'Cek keselamatan besok jam sembilan; tanpa helm atau rompi tidak boleh masuk' },
            { en: 'The factory is closed tomorrow morning', id: 'Pabrik tutup besok pagi' },
            { en: 'New helmets and vests arrive at nine tomorrow', id: 'Helm dan rompi baru datang besok jam sembilan' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Engineer,
          history: [],
          prompt: say(['黛薇', '，', '今天', '谢谢', '你', '。', '翻译', '的', '时候', '有', '什么', '困难', '吗', '？'], 'Dewi, thank you today. Was anything difficult when you were translating?', 'Dewi, terima kasih untuk hari ini. Ada kesulitan waktu menerjemahkan?'),
          options: [
            { reply: say(['有', '几', '个', '词', '我', '不', '熟悉', '。', '下', '次', '您', '能', '先', '把', '材料', '发', '给', '我', '吗', '？'], "There were a few words I didn't know well. Next time could you send me the materials first?", 'Ada beberapa kata yang belum saya kenal. Lain kali bisa kirim materinya dulu ke saya?') },
            {
              reply: say(['没有', '困难', '，', '我', '的', '中文', '最', '好', '。'], 'No difficulties. My Chinese is the best.', 'Tidak ada kesulitan, bahasa Mandarin saya paling bagus.'),
              reaction: say(['那', '你', '刚才', '为什么', '问', '我', '两', '次', '？'], 'Then why did you ask me twice just now?', 'Lalu kenapa tadi kamu tanya saya dua kali?'),
            },
            {
              reply: say(['很', '难', '，', '我', '以后', '不', '想', '做', '翻译', '了', '。'], "It was hard. I don't want to translate again.", 'Sulit sekali, saya tidak mau jadi penerjemah lagi.'),
              reaction: say(['别', '这么', '说', '，', '你', '做', '得', '很', '好', '，', '多', '做', '几', '次', '就', '好', '了', '。'], "Don't say that. You did well; a few more times and it'll be easy.", 'Jangan bilang begitu, kamu bagus kok, beberapa kali lagi pasti lancar.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: RULES,
          question: say(['工厂', '里', '不', '能', '做', '什么', '？'], 'What is not allowed in the factory?', 'Apa yang dilarang di dalam pabrik?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['工作', '的', '时候', '一定', '要', '穿', '反光衣', '。'], 'You must wear a hi-vis vest while working.', 'Saat bekerja wajib memakai rompi reflektif.'),
          distractors: ['戴', '安全帽'],
        },
        { kind: K.Speak, sentence: HOW_TO_USE },
      ],
    },
  ],
};
