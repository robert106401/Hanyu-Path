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

/** FORM is the repair request Adi fills in for machine tool no. 3. */
const FORM: Material = {
  kind: MaterialKind.Notice,
  title: say(['三', '号', '机床', '报修'], 'Repair request: machine no. 3', 'Laporan perbaikan: mesin no. 3'),
  rows: [
    { words: say(['什么', '时候', '开始'], 'Started', 'Mulai'), side: '14:20' },
    { words: say(['声音', '很', '大', '，', '温度', '太', '高'], 'Very loud, temperature too high', 'Suara keras, suhu terlalu tinggi') },
    { words: say(['现在', '已经', '停', '了'], 'Now stopped', 'Sekarang sudah dimatikan') },
    { words: say(['报修', '的', '人'], 'Reported by', 'Pelapor'), side: 'Adi' },
  ],
};

const CALL_Q = say(['喂', '，', '阿迪', '，', '什么', '事', '？'], "Hello, Adi, what's up?", 'Halo, Adi, ada apa?');
const PROBLEM = say(
  ['王工', '，', '三', '号', '机床', '有', '问题', '，', '声音', '很', '大', '，', '温度', '也', '太', '高', '了', '。'],
  'Wang Gong, machine no. 3 has a problem: it is very loud and the temperature is too high.',
  'Wang Gong, mesin no. 3 bermasalah: suaranya keras sekali dan suhunya terlalu tinggi.',
);
const WHEN_Q = say(['什么', '时候', '开始', '的', '？'], 'When did it start?', 'Mulai kapan?');
const WHEN = say(
  ['下午', '两', '点', '二', '十', '左右', '开始', '的', '，', '到', '现在', '半', '个', '小时', '了', '。'],
  "Around two twenty this afternoon. It's been half an hour now.",
  'Sekitar jam dua lewat dua puluh siang tadi, sampai sekarang sudah setengah jam.',
);
const STOPPED = say(
  ['我', '已经', '用', '红色', '的', '按钮', '停', '了', '机床', '，', '也', '让', '别人', '不', '要', '过去', '。'],
  "I've stopped the machine with the red button and told the others to keep away.",
  'Mesin sudah saya matikan dengan tombol merah, dan orang lain saya minta tidak mendekat.',
);
const NEXT_TIME = say(
  ['先', '停', '机床', '，', '再', '给', '您', '打', '电话', '报修', '。'],
  'Stop the machine first, then phone you to report it.',
  'Matikan mesin dulu, lalu telepon Bapak untuk melapor.',
);

/**
 * WORK_B_REPAIR is unit 3 of the work line's industrial-park pack. Machine tool no. 3 starts
 * grinding and overheating on Adi's shift. He stops it with the red button, phones the engineer
 * 王工 and says which machine, what is wrong and since when, fills in the repair request, and does
 * not try to fix it himself. Scene words: 机床, 按钮, 报修. All text is original.
 */
export const WORK_B_REPAIR: Unit = {
  id: 'work-b-repair',
  level: 4,
  title: { en: 'Report a broken machine', id: 'Melaporkan mesin rusak' },
  scene: {
    en: 'A machine overheats on Adi\'s shift; he stops it safely and calls the engineer',
    id: 'Sebuah mesin kepanasan saat sif Adi; dia mematikannya dengan aman dan memanggil insinyur',
  },
  goal: {
    en: "I can say which machine has what problem and since when, stop work safely, and ask the engineer to come.",
    id: 'Saya bisa menjelaskan mesin mana yang bermasalah apa dan sejak kapan, menghentikan kerja dengan aman, dan meminta insinyur datang.',
  },
  emblem: '修',
  lessons: [
    {
      id: 'work-b-repair-l1',
      title: { en: 'Machine and button', id: 'Mesin dan tombol' },
      teaches: ['机床', '按钮', '报修'],
      exercises: [
        {
          kind: K.NewWord,
          word: '机床',
          example: say(['我', '负责', '三', '台', '机床', '，', '每', '天', '都', '要', '检查', '。'], 'I look after three machine tools and check them every day.', 'Saya bertanggung jawab atas tiga mesin, setiap hari harus diperiksa.'),
        },
        {
          kind: K.NewWord,
          word: '按钮',
          example: say(['出', '问题', '的', '时候', '，', '用', '红色', '的', '按钮', '让', '机床', '停', '下来', '。'], 'When something goes wrong, use the red button to stop the machine.', 'Kalau ada masalah, pakai tombol merah untuk menghentikan mesin.'),
        },
        {
          kind: K.NewWord,
          word: '报修',
          example: say(['机床', '坏', '了', '要', '先', '报修', '，', '别', '自己', '修', '。'], 'If a machine breaks, report it first; do not fix it yourself.', 'Kalau mesin rusak, lapor dulu, jangan diperbaiki sendiri.'),
        },
        { kind: K.ChooseMeaning, word: '按钮', options: ['按钮', '机床', '灯'] },
        { kind: K.Listen, word: '报修', options: ['报修', '修理', '机床'] },
        { kind: K.Match, words: ['机床', '按钮', '报修', '修理', '温度'] },
        {
          kind: K.Build,
          sentence: say(['机床', '坏', '了', '，', '我', '先', '报修', '。'], "The machine's broken. I'll report it first.", 'Mesinnya rusak, saya lapor dulu.'),
          distractors: ['按钮', '自己'],
        },
      ],
    },
    {
      id: 'work-b-repair-l2',
      title: { en: 'The repair request', id: 'Formulir perbaikan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: FORM,
          question: say(['机床', '有', '什么', '问题', '？'], "What's wrong with the machine?", 'Mesinnya kenapa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: FORM,
          question: say(['机床', '现在', '怎么样', '？'], 'What state is the machine in now?', 'Bagaimana mesinnya sekarang?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Engineer,
          audio: say(
            ['阿迪', '，', '我', '在', '开会', '，', '二', '十', '分钟', '以后', '到', '。', '你', '先', '别', '开', '机床', '，', '等', '我', '来', '。'],
            "Adi, I'm in a meeting; I'll be there in twenty minutes. Don't switch the machine on, wait for me.",
            'Adi, saya sedang rapat, dua puluh menit lagi sampai. Jangan nyalakan mesinnya dulu, tunggu saya.',
          ),
          question: { en: 'What does Wang Gong say?', id: 'Apa kata Wang Gong?' },
          options: [
            { en: "He's coming in 20 minutes; don't switch the machine on", id: 'Dia datang 20 menit lagi; jangan nyalakan mesinnya' },
            { en: 'Restart the machine and see if the noise stops', id: 'Nyalakan lagi mesinnya dan lihat apakah suaranya hilang' },
            { en: 'He cannot come today; fill in a form', id: 'Dia tidak bisa datang hari ini; isi formulir saja' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['各位', '同事', '请', '注意', '，', '三', '号', '机床', '正在', '修理', '，', '请', '大家', '不', '要', '过去', '。'],
            'Attention everyone: machine no. 3 is being repaired. Please keep away from it.',
            'Perhatian semua: mesin no. 3 sedang diperbaiki. Mohon jangan mendekat.',
          ),
          question: { en: 'What does the announcement say?', id: 'Apa isi pengumumannya?' },
          options: [
            { en: 'Machine no. 3 is under repair; keep away', id: 'Mesin no. 3 sedang diperbaiki; jangan mendekat' },
            { en: 'Machine no. 3 is fixed and back in use', id: 'Mesin no. 3 sudah diperbaiki dan dipakai lagi' },
            { en: 'Everyone should help repair machine no. 3', id: 'Semua harus membantu memperbaiki mesin no. 3' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Reporting a fault', id: 'Melaporkan kerusakan' },
            body: {
              en: 'Say four things: which machine, what is wrong (won\'t start, loud, too hot), since when, and what state it is in now. Stop the machine first and keep people away; never open it up yourself, even if you have watched the engineer do it. Sending a photo or a short video to the work group is normal. Chinese engineers would much rather hear about a small noise early than a big breakdown late.',
              id: 'Sebutkan empat hal: mesin mana, apa masalahnya (tidak mau nyala, berisik, terlalu panas), sejak kapan, dan bagaimana keadaannya sekarang. Matikan mesin dulu dan jauhkan orang; jangan pernah membongkarnya sendiri, walaupun pernah melihat insinyur melakukannya. Mengirim foto atau video pendek ke grup kerja itu biasa. Insinyur Tionghoa jauh lebih suka tahu suara kecil sejak awal daripada kerusakan besar belakangan.',
            },
            example: say(['三', '号', '机床', '开', '不', '了_liao', '了', '。'], "Machine no. 3 won't start.", 'Mesin no. 3 tidak mau menyala.'),
          },
        },
      ],
    },
    {
      id: 'work-b-repair-l3',
      title: { en: 'Call the engineer', id: 'Menelepon insinyur' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Engineer,
          history: [],
          prompt: CALL_Q,
          options: [
            { reply: PROBLEM },
            {
              reply: say(['机床', '坏', '了', '，', '你', '快', '来', '！'], 'The machine is broken, come quick!', 'Mesinnya rusak, cepat datang!'),
              reaction: say(['哪', '台', '机床', '？', '怎么', '坏', '了', '？', '说', '清楚', '一点儿', '。'], 'Which machine? Broken how? Be a bit clearer.', 'Mesin yang mana? Rusaknya bagaimana? Jelaskan sedikit.'),
            },
            {
              reply: say(['没有', '大', '事', '，', '就', '是', '有', '一点儿', '声音', '。'], "Nothing big, it's just making a bit of noise.", 'Bukan masalah besar, cuma sedikit berisik.'),
              reaction: say(['有', '声音', '也', '要', '说', '清楚', '，', '小', '问题', '会', '变成', '大', '问题', '。'], 'Noise matters too; tell me exactly. Small problems turn into big ones.', 'Suara juga harus dijelaskan, masalah kecil bisa jadi besar.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Engineer,
          history: [they(CALL_Q), me(PROBLEM)],
          prompt: WHEN_Q,
          options: [
            { reply: WHEN },
            {
              reply: say(['不', '记得', '了', '，', '可能', '是', '昨天', '。'], "I don't remember. Maybe yesterday.", 'Tidak ingat, mungkin kemarin.'),
              reaction: say(['昨天', '就', '有', '问题', '，', '为什么', '今天', '才', '说', '？'], 'If it started yesterday, why are you only telling me now?', 'Kalau sudah dari kemarin, kenapa baru bilang sekarang?'),
            },
            {
              reply: say(['我', '刚', '来', '，', '不', '是', '我', '弄', '坏', '的', '。'], "I've only just got here. I didn't break it.", 'Saya baru datang, bukan saya yang merusak.'),
              reaction: say(['别', '着急', '，', '没有', '人', '说', '是', '你', '，', '我', '只', '问', '时间', '。'], 'Relax, nobody is blaming you. I only asked when.', 'Tenang, tidak ada yang menyalahkanmu, saya cuma tanya waktunya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Engineer,
          history: [they(WHEN_Q), me(WHEN)],
          prompt: say(['好', '。', '你', '现在', '做', '了', '什么', '？'], 'OK. What have you done so far?', 'Oke. Apa yang sudah kamu lakukan?'),
          options: [
            { reply: STOPPED },
            {
              reply: say(['我', '想', '自己', '打开', '看', '一下', '。'], "I'm going to open it up and have a look myself.", 'Saya mau buka sendiri dan lihat.'),
              reaction: say(['千万', '别', '自己', '打开', '！', '等', '我', '来', '。'], "Don't open it yourself! Wait for me.", 'Jangan sekali-kali dibuka sendiri! Tunggu saya.'),
            },
            {
              reply: say(['还', '可以', '用', '，', '我', '先', '接着', '做', '。'], "It still works, I'll carry on for now.", 'Masih bisa dipakai, saya lanjut kerja dulu.'),
              reaction: say(['温度', '太', '高', '了', '还', '用', '？', '马上', '停', '下来', '！'], "Still using it when it's that hot? Stop it now!", 'Suhunya terlalu tinggi masih dipakai? Matikan sekarang!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Foreman,
          prompt: say(['阿迪', '，', '三', '号', '机床', '怎么', '停', '了', '？'], 'Adi, why has machine no. 3 stopped?', 'Adi, kenapa mesin no. 3 berhenti?'),
          options: [
            say(['它', '温度', '太', '高', '，', '我', '已经', '报修', '了', '，', '王工', '二', '十', '分钟', '以后', '到', '。'], "It was overheating. I've reported it; Wang Gong will be here in twenty minutes.", 'Suhunya terlalu tinggi, sudah saya laporkan, Wang Gong datang dua puluh menit lagi.'),
            say(['我', '累', '了', '，', '想', '休息', '一下', '。'], "I'm tired and want a break.", 'Saya capek, mau istirahat sebentar.'),
            say(['那', '个', '按钮', '是', '红色', '的', '。'], 'That button is red.', 'Tombol itu warnanya merah.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: PROBLEM },
      ],
    },
    {
      id: 'work-b-repair-l4',
      title: { en: 'Challenge: after the repair', id: 'Tantangan: setelah perbaikan' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: say(['修理', '小组'], 'Repair team', 'Tim perbaikan'),
          messages: [
            {
              from: Character.Engineer,
              sentence: say(['阿迪', '，', '把', '机床', '的', '照片', '和', '视频', '发', '到', '微信群', '里', '。'], 'Adi, post photos and a video of the machine in the group.', 'Adi, kirim foto dan video mesinnya ke grup.'),
            },
          ],
          reply: say(['好', '的', '，', '我', '马上', '拍', '。'], "OK, I'll shoot them now.", 'Baik, segera saya ambil.'),
          distractors: ['按钮', '报修'],
        },
        {
          kind: K.Chat,
          speaker: Character.Engineer,
          history: [],
          prompt: say(['修', '好', '了', '。', '下', '次', '再', '有', '这', '种', '声音', '，', '你', '怎么', '办', '？'], "It's fixed. Next time it makes that noise, what will you do?", 'Sudah beres. Lain kali ada suara seperti ini, apa yang kamu lakukan?'),
          options: [
            { reply: NEXT_TIME },
            {
              reply: say(['我', '自己', '修', '，', '我', '已经', '看', '会', '了', '。'], "I'll fix it myself. I've watched you, I know how now.", 'Saya perbaiki sendiri, saya sudah lihat caranya.'),
              reaction: say(['看', '会', '了', '也', '不', '行', '，', '你', '没有', '学', '过', '，', '很', '危险', '。'], "Watching isn't enough. You haven't been trained; it's dangerous.", 'Lihat saja tidak cukup, kamu belum belajar, berbahaya.'),
            },
            {
              reply: say(['声音', '小', '就', '不', '用', '说', '了', '吧', '。'], "If it's quiet I needn't mention it, right?", 'Kalau suaranya kecil tidak usah dilaporkan, kan?'),
              reaction: say(['声音', '小', '也', '要', '说', '，', '早', '发现', '早', '修理', '。'], 'Even a small noise: tell me. Found early, fixed early.', 'Suara kecil pun harus bilang, cepat ketahuan cepat diperbaiki.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: FORM,
          question: say(['机床', '什么', '时候', '开始', '有', '问题', '？'], 'When did the machine start having problems?', 'Kapan mesin mulai bermasalah?'),
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['温度', '太', '高', '了', '，', '我', '已经', '停', '了', '机床', '。'], "The temperature was too high, so I've stopped the machine.", 'Suhunya terlalu tinggi, mesin sudah saya matikan.'),
          distractors: ['按钮', '开'],
        },
        { kind: K.Speak, sentence: NEXT_TIME },
      ],
    },
  ],
};
