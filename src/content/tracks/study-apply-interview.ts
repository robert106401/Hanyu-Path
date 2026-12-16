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

/** INVITE is Haichuan University's interview invitation email (made up). */
const INVITE: Material = {
  kind: MaterialKind.Screen,
  title: say(['面试', '通知'], 'Interview invitation', 'Undangan wawancara'),
  rows: [
    { words: say(['星期', '三', '上午', '十', '点'], 'Wednesday, 10 am', 'Rabu, pukul 10.00'), side: '10:00' },
    { words: say(['在', '网上', '视频', '面试'], 'Online video interview', 'Wawancara video daring') },
    { words: say(['请', '准备', '介绍', '一下', '自己'], 'Please prepare a short self-introduction', 'Siapkan perkenalan diri singkat') },
    { words: say(['面试', '大概', '二', '十', '分钟'], 'About 20 minutes', 'Sekitar 20 menit'), side: '20′' },
    { words: say(['请', '提前', '十', '分钟', '进入'], 'Please join 10 minutes early', 'Masuk 10 menit lebih awal') },
  ],
};

/**
 * STUDY_APPLY_INTERVIEW is station 1, unit 6 of the study line. Ms Zhou interviews Rizky by video:
 * a self-introduction, whether he can adapt to life in China, his strengths, and his own question
 * at the end. Wrong options answer a different question or are too casual. It teaches no new words.
 * All text is original and the university is made up.
 */
export const STUDY_APPLY_INTERVIEW: Unit = {
  id: 'study-apply-interview',
  level: 4,
  title: { en: 'Video interview', id: 'Wawancara video' },
  scene: {
    en: 'Ms Zhou interviews Rizky by video for a place at Haichuan University',
    id: 'Bu Zhou mewawancarai Rizky lewat video untuk masuk Universitas Haichuan',
  },
  goal: {
    en: 'I can introduce myself in an interview, answer common questions and politely ask the teacher to repeat.',
    id: 'Saya bisa memperkenalkan diri saat wawancara, menjawab pertanyaan umum, dan dengan sopan meminta guru mengulang.',
  },
  emblem: '面',
  lessons: [
    {
      id: 'study-apply-interview-l1',
      title: { en: 'Interview words', id: 'Kata-kata wawancara' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '面试', options: ['面试', '适应', '优点'] },
        { kind: K.Match, words: ['面试', '适应', '优点', '性格', '礼貌'] },
        { kind: K.Listen, word: '适应', options: ['适应', '优点', '耐心'] },
        {
          kind: K.Build,
          sentence: say(['我', '的', '优点', '是', '认真', '。'], 'My strength is that I work carefully.', 'Kelebihan saya adalah teliti.'),
          distractors: ['适应', '礼貌'],
        },
      ],
    },
    {
      id: 'study-apply-interview-l2',
      title: { en: 'The invitation', id: 'Undangannya' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: INVITE,
          question: say(['面试', '几', '点', '开始', '？'], 'What time is the interview?', 'Wawancara jam berapa?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: INVITE,
          question: say(['面试', '大概', '多', '长', '时间', '？'], 'About how long is the interview?', 'Wawancaranya kira-kira berapa lama?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Advisor,
          audio: say(
            ['里兹基', '，', '面试', '的', '时候', '不', '懂', '没关系', '，', '可以', '请', '老师', '再', '说', '一', '遍', '。'],
            "Rizky, it's fine not to understand something in the interview. You can ask the teacher to say it again.",
            'Rizky, tidak apa-apa kalau ada yang tidak paham saat wawancara. Kamu boleh minta guru mengulang.',
          ),
          question: { en: "What should Rizky do if he doesn't understand?", id: 'Apa yang harus Rizky lakukan kalau tidak paham?' },
          options: [
            { en: 'Ask the teacher to say it again', id: 'Minta guru mengulang' },
            { en: 'Answer in English', id: 'Menjawab dalam bahasa Inggris' },
            { en: 'Skip the question', id: 'Melewati pertanyaannya' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Interview manners in Chinese', id: 'Sopan santun wawancara dalam bahasa Mandarin' },
            body: {
              en: 'Call the interviewer 老师 and greet them first: 老师好！ Give the answer first, then one reason or example; long speeches in shaky Chinese lose the thread. If you miss something, 不好意思，请您再说一遍 is polite and normal. Sit somewhere quiet and bright, dress neatly, look at the camera, and join a few minutes early.',
              id: 'Panggil pewawancara 老师 dan sapa lebih dulu: 老师好！ Berikan jawabannya dulu, lalu satu alasan atau contoh; pidato panjang dengan bahasa Mandarin yang belum lancar mudah kehilangan arah. Kalau tidak menangkap, 不好意思，请您再说一遍 itu sopan dan wajar. Duduk di tempat yang tenang dan terang, berpakaian rapi, lihat ke kamera, dan masuk beberapa menit lebih awal.',
            },
            example: say(['不好意思', '，', '请', '您', '再', '说', '一', '遍', '。'], 'Sorry, could you say that again?', 'Maaf, bisa diulang?'),
          },
        },
      ],
    },
    {
      id: 'study-apply-interview-l3',
      title: { en: 'Answer Ms Zhou', id: 'Menjawab Bu Zhou' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['你', '好', '，', '请', '你', '先', '介绍', '一下', '自己', '。'], 'Hello. Please start by introducing yourself.', 'Halo. Silakan perkenalkan dirimu dulu.'),
          options: [
            { reply: say(['老师', '好', '！', '我', '叫', '里兹基', '，', '是', '印度尼西亚', '人', '，', '学', '了', '三', '年', '汉语', '。'], "Hello! I'm Rizky, from Indonesia. I've studied Chinese for three years.", 'Halo, Bu! Saya Rizky, dari Indonesia. Saya sudah belajar bahasa Mandarin tiga tahun.') },
            {
              reply: say(['你', '好', '，', '你', '叫', '什么', '名字', '？'], "Hi, what's your name?", 'Halo, siapa namamu?'),
              reaction: say(['我', '是', '周老师', '。', '现在', '是', '我', '问', '你', '，', '好', '吗', '？'], "I'm Ms Zhou. I'm the one asking questions now, OK?", 'Saya Bu Zhou. Sekarang saya yang bertanya, ya?'),
            },
            {
              reply: say(['不', '用', '了', '吧', '。'], "Let's skip that.", 'Tidak usah, ya.'),
              reaction: say(['面试', '都', '要', '介绍', '自己', '的', '。'], 'Every interview starts with an introduction.', 'Setiap wawancara harus memperkenalkan diri.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['你', '觉得', '你', '能', '适应', '中国', '的', '生活', '吗', '？'], 'Do you think you can adapt to life in China?', 'Menurutmu kamu bisa beradaptasi dengan kehidupan di Tiongkok?'),
          options: [
            { reply: say(['能', '。', '我', '性格', '热情', '，', '也', '喜欢', '交', '朋友', '。'], "Yes. I'm outgoing and I like making friends.", 'Bisa. Saya ramah dan suka berteman.') },
            {
              reply: say(['不', '能', '，', '我', '只_zhi', '吃', '印度尼西亚', '菜', '。'], 'No, I only eat Indonesian food.', 'Tidak, saya hanya makan masakan Indonesia.'),
              reaction: say(['学校', '有', '清真', '食堂', '，', '别', '担心', '。'], "The university has a halal canteen, don't worry.", 'Kampus punya kantin halal, jangan khawatir.'),
            },
            {
              reply: say(['中国', '的', '生活', '是', '什么', '？'], 'What is life in China?', 'Kehidupan di Tiongkok itu apa?'),
              reaction: say(['我', '是', '问', '你', '在', '中国', '习惯', '不', '习惯', '。'], "I'm asking whether you'll get used to China.", 'Maksud saya, kamu bisa terbiasa di Tiongkok atau tidak.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Advisor,
          prompt: say(['你', '遇到', '困难', '的', '时候', '会', '怎么', '办', '？'], 'What do you do when you run into difficulties?', 'Apa yang kamu lakukan saat menghadapi kesulitan?'),
          options: [
            say(['我', '会', '先', '自己', '想', '办法', '，', '也', '会', '找', '老师', '帮忙', '。'], "I'll try to solve it myself first, and ask a teacher for help too.", 'Saya akan mencari jalan sendiri dulu, dan juga minta bantuan guru.'),
            say(['我', '会', '回', '国', '。'], "I'll go home.", 'Saya akan pulang.'),
            say(['我', '没有', '困难', '，', '我', '很', '有名', '。'], "I don't have difficulties, I'm famous.", 'Saya tidak punya kesulitan, saya terkenal.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['不好意思', '，', '请', '您', '再', '说', '一', '遍', '。'], 'Sorry, could you say that again?', 'Maaf, bisa diulang?') },
      ],
    },
    {
      id: 'study-apply-interview-l4',
      title: { en: 'Challenge: the whole interview', id: 'Tantangan: wawancara lengkap' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['你', '的', '优点', '是', '什么', '？'], 'What are your strengths?', 'Apa kelebihanmu?'),
          options: [
            { reply: say(['我', '很', '认真', '，', '也', '很', '有', '耐心', '。'], "I'm careful and patient.", 'Saya teliti dan sabar.') },
            {
              reply: say(['我', '没有', '优点', '。'], "I haven't got any.", 'Saya tidak punya kelebihan.'),
              reaction: say(['别', '这么', '说', '，', '每', '个', '人', '都', '有', '优点', '。'], "Don't say that, everyone has strengths.", 'Jangan begitu, setiap orang punya kelebihan.'),
            },
            {
              reply: say(['我', '的', '缺点', '是', '睡', '得', '晚', '。'], 'My weakness is going to bed late.', 'Kekurangan saya tidur larut.'),
              reaction: say(['我', '问', '的', '是', '优点', '，', '不', '是', '缺点', '。'], 'I asked about strengths, not weaknesses.', 'Saya tanya kelebihan, bukan kekurangan.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['你', '还', '有', '什么', '问题', '想', '问', '我', '吗', '？'], 'Is there anything you would like to ask me?', 'Ada yang ingin kamu tanyakan?'),
          options: [
            { reply: say(['请问', '，', '什么', '时候', '能', '知道', '结果', '？'], 'When will I know the result?', 'Kapan saya bisa tahu hasilnya?') },
            {
              reply: say(['你', '有', '几', '个', '问题', '？'], 'How many questions have you got?', 'Anda punya berapa pertanyaan?'),
              reaction: say(['是', '我', '问', '你', '有', '没有', '问题', '。'], "I'm asking whether you have any questions.", 'Saya yang tanya apakah kamu punya pertanyaan.'),
            },
            {
              reply: say(['我', '叫', '里兹基', '。'], "I'm Rizky.", 'Nama saya Rizky.'),
              reaction: say(['我', '知道', '，', '你', '有', '问题', '吗', '？'], 'I know. Do you have a question?', 'Saya tahu. Ada pertanyaan?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Advisor,
          audio: say(
            ['面试', '结束', '了', '。', '结果', '两', '周', '以内', '发', '邮件', '通知', '你', '。'],
            "That's the end of the interview. We'll email you the result within two weeks.",
            'Wawancara selesai. Hasilnya kami kirim lewat email dalam dua minggu.',
          ),
          question: { en: 'When will Rizky hear the result?', id: 'Kapan Rizky tahu hasilnya?' },
          options: [
            { en: 'By email within two weeks', id: 'Lewat email dalam dua minggu' },
            { en: 'By phone tomorrow', id: 'Lewat telepon besok' },
            { en: 'At the next study fair', id: 'Di pameran studi berikutnya' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: INVITE,
          question: say(['面试', '要', '准备', '什么', '？'], 'What should you prepare for the interview?', 'Apa yang harus disiapkan untuk wawancara?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['请', '您', '再', '说', '一', '遍', '，', '好', '吗', '？'], 'Could you say that again, please?', 'Bisa tolong diulang?'),
          distractors: ['面试', '优点'],
        },
        { kind: K.Speak, sentence: say(['我', '很', '认真', '，', '也', '很', '有', '耐心', '。'], "I'm careful and patient.", 'Saya teliti dan sabar.') },
      ],
    },
  ],
};
