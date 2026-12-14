import { Character, ExerciseKind as K, OverhearSetting, type ChatLine, type Sentence, type Token, type Unit } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });
const they = (sentence: Sentence): ChatLine => ({ mine: false, sentence });
const me = (sentence: Sentence): ChatLine => ({ mine: true, sentence });

const WHY_US = say(['你', '为什么', '想', '来', '我们', '公司', '工作', '？'], 'Why do you want to work for our company?', 'Kenapa kamu ingin bekerja di perusahaan kami?');
const BECAUSE = say(
  ['因为', '我', '在', '这里', '工作', '过_guo', '，', '同事', '们', '很', '热情', '，', '我', '也', '能', '学', '到', '很', '多', '。'],
  "Because I've worked here: the colleagues are warm, and I can learn a lot.",
  'Karena saya pernah bekerja di sini: rekan-rekannya ramah, dan saya bisa banyak belajar.',
);
const WEAKNESS = say(['你', '的', '缺点', '是', '什么', '？'], 'What is your weakness?', 'Apa kekuranganmu?');
const TOO_HASTY = say(
  ['我', '有', '时候', '太', '着急', '。', '现在', '我', '每', '天', '写', '日程', '，', '已经', '好', '多', '了', '。'],
  "Sometimes I rush. Now I write a schedule every day, and it's much better.",
  'Kadang saya terlalu terburu-buru. Sekarang saya menulis jadwal setiap hari, dan sudah jauh lebih baik.',
);
const PLANS = say(['你', '以后', '有', '什么', '打算', '？'], 'What are your plans for the future?', 'Apa rencanamu ke depan?');
const MY_PLAN = say(
  ['我', '想', '在', '这里', '好好', '工作', '，', '三', '年', '以后', '能', '自己', '负责', '一些', '工作', '。'],
  "I want to work hard here and, in three years, be in charge of some work myself.",
  'Saya ingin bekerja dengan baik di sini, dan tiga tahun lagi bisa memegang sebagian pekerjaan sendiri.',
);
const HOP = say(
  ['现在', '很', '多', '年轻', '人', '常常', '跳槽', '，', '你', '会', '不', '会', '？'],
  'Lots of young people change jobs all the time these days. Will you?',
  'Sekarang banyak anak muda sering pindah kerja. Kamu bakal begitu?',
);
const STAY = say(
  ['不', '会', '。', '我', '希望', '在', '一', '个', '公司', '好好', '积累', '经验', '。'],
  "No. I hope to build up experience properly in one company.",
  'Tidak. Saya ingin mengumpulkan pengalaman dengan baik di satu perusahaan.',
);
const ANY_QUESTIONS = say(['你', '有', '什么', '问题', '要', '问', '我们', '吗', '？'], 'Do you have any questions for us?', 'Ada pertanyaan untuk kami?');
const MY_QUESTION = say(['有', '。', '经理', '助理', '平时', '主要', '做', '什么', '工作', '？'], "Yes. What does the manager's assistant mainly do day to day?", 'Ada. Sehari-hari asisten manajer terutama mengerjakan apa?');
const PROBLEM = say(['你', '遇到', '过_guo', '什么', '困难', '？', '怎么', '解决', '的', '？'], 'What difficulty have you met, and how did you solve it?', 'Kesulitan apa yang pernah kamu hadapi, dan bagaimana mengatasinya?');
const SOLVED = say(
  ['客人', '的', '飞机', '晚点', '了', '，', '我', '马上', '告诉', '饭馆', '，', '把', '午饭', '改', '到', '一', '点', '。'],
  "A visitor's flight was late, so I told the restaurant straight away and moved lunch to one o'clock.",
  'Pesawat tamu terlambat, jadi saya langsung memberi tahu restoran dan memindahkan makan siang ke jam satu.',
);

/**
 * WORK_2F_QUESTIONS is floor 2, unit 4 of the work line: the questions every Chinese interviewer
 * asks. Why us, strengths and weaknesses, a problem you solved (the late flight from floor 1),
 * plans, whether you will job-hop, and what you want to ask them. Each wrong answer is a real
 * trap: money as the only reason, "no weaknesses", hopping to the highest bidder, no questions.
 * Scene word: 跳槽. All text is original.
 */
export const WORK_2F_QUESTIONS: Unit = {
  id: 'work-2f-questions',
  level: 4,
  title: { en: 'Interview questions', id: 'Pertanyaan wawancara' },
  scene: {
    en: "Ms Zhou asks the classic questions: why us, your weakness, your plans, and will you job-hop?",
    id: 'Bu Zhou mengajukan pertanyaan klasik: kenapa kami, apa kekuranganmu, apa rencanamu, dan apakah kamu akan pindah-pindah kerja?',
  },
  goal: {
    en: 'I can answer the common interview questions with reasons and examples, and ask a good question back.',
    id: 'Saya bisa menjawab pertanyaan wawancara yang umum dengan alasan dan contoh, lalu balik mengajukan pertanyaan yang baik.',
  },
  emblem: '问',
  lessons: [
    {
      id: 'work-2f-questions-l1',
      title: { en: 'What they will ask', id: 'Yang akan ditanyakan' },
      teaches: ['跳槽'],
      exercises: [
        {
          kind: K.NewWord,
          word: '跳槽',
          example: say(['他', '一', '年', '跳槽', '了', '三', '次', '，', '经理', '不', '太', '放心', '。'], "He changed jobs three times in a year, so managers aren't too sure of him.", 'Dia pindah kerja tiga kali setahun, jadi manajer kurang yakin padanya.'),
        },
        { kind: K.ChooseMeaning, word: '跳槽', options: ['跳槽', '面试', '招聘'] },
        { kind: K.Listen, word: '跳槽', options: ['跳槽', '应聘', '积累'] },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['周经理', '一般', '会', '问', '，', '为什么', '来', '我们', '公司', '，', '你', '的', '缺点', '，', '还', '有', '以后', '的', '打算', '。'],
            "Ms Zhou usually asks why you chose us, your weakness, and your future plans.",
            'Bu Zhou biasanya bertanya kenapa memilih kami, apa kekuranganmu, dan rencanamu ke depan.',
          ),
          question: { en: 'Which questions does Manager Zhang expect?', id: 'Pertanyaan apa yang diperkirakan Manajer Zhang?' },
          options: [
            { en: 'Why us, your weakness, and your plans', id: 'Kenapa kami, kekuranganmu, dan rencanamu' },
            { en: 'Your pay, your hours and your holidays', id: 'Gajimu, jam kerjamu, dan liburmu' },
            { en: 'Your family, your hobbies and your home town', id: 'Keluargamu, hobimu, dan kampung halamanmu' },
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['跳槽', '缺点', '优点', '打算', '经验'] },
      ],
    },
    {
      id: 'work-2f-questions-l2',
      title: { en: 'Why us, and your weakness', id: 'Kenapa kami, dan kekuranganmu' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [],
          prompt: WHY_US,
          options: [
            { reply: BECAUSE },
            {
              reply: say(['因为', '工资', '高', '。'], 'Because the pay is high.', 'Karena gajinya tinggi.'),
              reaction: say(['工资', '高', '的', '公司', '很', '多', '啊', '，', '还', '有', '别的', '原因', '吗', '？'], 'Plenty of companies pay well. Any other reason?', 'Banyak perusahaan yang gajinya tinggi. Ada alasan lain?'),
            },
            {
              reply: say(['因为', '离', '我', '家', '很', '近', '。'], "Because it's close to home.", 'Karena dekat dengan rumah saya.'),
              reaction: say(['这', '个', '原因', '很', '方便', '，', '可是', '还', '有', '吗', '？'], "That's convenient, but is there anything more?", 'Itu memang praktis, tapi ada lagi?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [they(WHY_US), me(BECAUSE)],
          prompt: WEAKNESS,
          options: [
            { reply: TOO_HASTY },
            {
              reply: say(['我', '没有', '缺点', '。'], "I don't have any weaknesses.", 'Saya tidak punya kekurangan.'),
              reaction: say(['每', '个', '人', '都', '有', '缺点', '，', '你', '再', '想', '想', '。'], 'Everyone has weaknesses. Think again.', 'Setiap orang punya kekurangan. Coba pikir lagi.'),
            },
            {
              reply: say(['我', '常常', '迟到', '。'], "I'm often late.", 'Saya sering terlambat.'),
              reaction: say(['这', '个', '，', '我们', '上班', '是', '很', '准时', '的', '。'], 'Well… we do start on time here.', 'Hmm… di sini kami masuk kerja tepat waktu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Answering the classic questions', id: 'Menjawab pertanyaan klasik' },
            body: {
              en: 'Why us? Name something real about the company or the work (the people, what you can learn, the industry) and connect it to yourself; money alone sounds as if you will leave for more. Strengths need an example. Weakness: give a real one that does not break the job, plus what you are doing about it (我有时候太着急，现在我每天写日程). Chinese interviewers often worry about job-hopping (跳槽), especially with new graduates, so show you want to grow in one place. Keep answers short: two or three sentences, then stop.',
              id: 'Kenapa kami? Sebut hal nyata tentang perusahaan atau pekerjaannya (orang-orangnya, apa yang bisa dipelajari, industrinya) dan kaitkan dengan dirimu; alasan uang saja terdengar seperti kamu akan pergi demi gaji lebih besar. Kelebihan perlu contoh. Kekurangan: sebut yang nyata tetapi tidak merusak pekerjaan, dan apa yang kamu lakukan untuk memperbaikinya (我有时候太着急，现在我每天写日程). Pewawancara Tiongkok sering khawatir soal pindah-pindah kerja (跳槽), terutama dengan fresh graduate, jadi tunjukkan kamu ingin berkembang di satu tempat. Jawab singkat: dua atau tiga kalimat, lalu berhenti.',
            },
            example: say(['我', '有', '时候', '太', '着急', '，', '现在', '我', '每', '天', '写', '日程', '。'], 'Sometimes I rush; now I write a schedule every day.', 'Kadang saya terburu-buru; sekarang saya menulis jadwal setiap hari.'),
          },
        },
        { kind: K.Build, sentence: say(['我', '在', '这里', '能', '学', '到', '很', '多', '。'], 'I can learn a lot here.', 'Saya bisa banyak belajar di sini.'), distractors: ['工资', '远'] },
        { kind: K.Speak, sentence: TOO_HASTY },
      ],
    },
    {
      id: 'work-2f-questions-l3',
      title: { en: 'Plans and job-hopping', id: 'Rencana dan pindah kerja' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [],
          prompt: PLANS,
          options: [
            { reply: MY_PLAN },
            {
              reply: say(['我', '想', '以后', '自己', '开', '公司', '。'], 'I want to start my own company one day.', 'Suatu hari saya ingin membuka perusahaan sendiri.'),
              reaction: say(['那', '你', '在', '我们', '这儿', '会', '工作', '多', '长', '时间', '？'], 'Then how long would you stay with us?', 'Lalu berapa lama kamu akan bekerja di sini?'),
            },
            {
              reply: say(['我', '还', '没有', '想', '过_guo', '。'], "I haven't thought about it.", 'Saya belum pernah memikirkannya.'),
              reaction: say(['你', '可以', '现在', '想', '一', '想', '。'], 'You could think about it now.', 'Kamu bisa memikirkannya sekarang.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [they(PLANS), me(MY_PLAN)],
          prompt: HOP,
          options: [
            { reply: STAY },
            {
              reply: say(['会', '，', '哪儿', '工资', '高', '我', '就', '去', '哪儿', '。'], "Yes. I'll go wherever pays more.", 'Ya. Di mana gajinya lebih tinggi, saya pindah ke sana.'),
              reaction: say(['那', '我们', '怎么', '能', '放心', '呢', '？'], 'Then how could we feel sure about you?', 'Lalu bagaimana kami bisa yakin padamu?'),
            },
            {
              reply: say(['我', '不', '知道', '，', '看', '情况', '吧', '。'], "I don't know. It depends.", 'Tidak tahu, lihat situasinya saja.'),
              reaction: say(['我们', '希望', '找', '一', '个', '能', '长', '时间', '工作', '的', '人', '。'], "We're hoping to find someone who will stay a long time.", 'Kami ingin mencari orang yang bisa bekerja lama.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Recruiter,
          prompt: PROBLEM,
          options: [
            SOLVED,
            say(['我', '没有', '遇到', '过_guo', '困难', '。'], "I've never had any difficulties.", 'Saya belum pernah menghadapi kesulitan.'),
            say(['遇到', '困难', '的', '时候', '，', '我', '让', '同事', '做', '。'], 'When there is a difficulty, I let a colleague do it.', 'Kalau ada kesulitan, saya suruh rekan kerja yang mengerjakan.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: STAY },
      ],
    },
    {
      id: 'work-2f-questions-l4',
      title: { en: 'Challenge: your turn to ask', id: 'Tantangan: giliranmu bertanya' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [],
          prompt: ANY_QUESTIONS,
          options: [
            { reply: MY_QUESTION },
            {
              reply: say(['没有', '。'], 'No.', 'Tidak ada.'),
              reaction: say(['真', '的', '没有', '吗', '？', '问', '问题', '说明', '你', '对', '工作', '有', '兴趣', '。'], 'Really none? Asking shows you are interested in the job.', 'Benar tidak ada? Bertanya menunjukkan kamu tertarik pada pekerjaannya.'),
            },
            {
              reply: say(['一', '年', '有', '几', '天', '假', '？'], 'How many days off do I get a year?', 'Setahun dapat cuti berapa hari?'),
              reaction: say(['这', '个', '我们', '以后', '再', '谈', '，', '你', '先', '问', '问', '工作', '吧', '。'], "We'll discuss that later. Ask about the work first.", 'Itu kita bahas nanti. Tanyakan soal pekerjaannya dulu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [they(ANY_QUESTIONS), me(MY_QUESTION)],
          prompt: say(
            ['主要', '是', '帮', '张经理', '安排', '日程', '，', '准备', '会议', '，', '也', '要', '做', '翻译', '。'],
            "Mainly arranging Manager Zhang's schedule and preparing meetings, plus some translating.",
            'Terutama mengatur jadwal Manajer Zhang dan menyiapkan rapat, juga menerjemahkan.',
          ),
          options: [
            { reply: say(['明白', '了', '，', '这些', '工作', '上', '个', '月', '我', '都', '做', '过_guo', '。'], "I see. I did all of that last month.", 'Saya mengerti. Semua itu sudah saya kerjakan bulan lalu.') },
            {
              reply: say(['翻译', '我', '不', '想', '做', '。'], "I don't want to translate.", 'Saya tidak mau menerjemahkan.'),
              reaction: say(['你', '会', '三', '种', '语言', '，', '翻译', '很', '重要', '啊', '。'], 'You speak three languages. Translating matters.', 'Kamu bisa tiga bahasa, menerjemahkan itu penting.'),
            },
            {
              reply: say(['安排', '日程', '太', '难', '了', '。'], 'Arranging schedules is too hard.', 'Mengatur jadwal terlalu sulit.'),
              reaction: say(['你', '上', '个', '月', '不', '是', '做', '得', '很', '好', '吗', '？'], "Didn't you do it well last month?", 'Bukankah bulan lalu kamu mengerjakannya dengan baik?'),
            },
          ],
          answer: 0,
        },
        { kind: K.Build, sentence: say(['三', '年', '以后', '能', '自己', '负责', '一些', '工作', '。'], 'In three years, be in charge of some work myself.', 'Tiga tahun lagi bisa memegang sebagian pekerjaan sendiri.'), distractors: ['跳槽', '五'] },
        {
          kind: K.Respond,
          speaker: Character.Recruiter,
          prompt: HOP,
          options: [
            STAY,
            say(['跳槽', '的', '人', '工资', '更', '高', '。'], 'People who change jobs earn more.', 'Orang yang pindah kerja gajinya lebih tinggi.'),
            say(['我', '已经', '跳槽', '三', '次', '了', '。'], "I've already changed jobs three times.", 'Saya sudah pindah kerja tiga kali.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: MY_QUESTION },
      ],
    },
  ],
};
