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

/** FORM is the study-plan box on Haichuan University's online application (made up). */
const FORM: Material = {
  kind: MaterialKind.Screen,
  title: say(['学习', '计划'], 'Study plan', 'Rencana studi'),
  rows: [
    { words: say(['我', '为什么', '选择', '这个', '专业'], 'Why I chose this subject', 'Mengapa saya memilih jurusan ini'), side: '1' },
    { words: say(['我', '为什么', '选择', '中国'], 'Why I chose China', 'Mengapa saya memilih Tiongkok'), side: '2' },
    { words: say(['毕业', '以后', '的', '计划'], 'My plans after graduating', 'Rencana setelah lulus'), side: '3' },
    { words: say(['不', '超过', '五', '百', '字'], 'No more than 500 characters', 'Tidak lebih dari 500 karakter'), side: '≤500' },
  ],
};

/** DRAFT is Rizky's first draft of his study plan. */
const DRAFT: Material = {
  kind: MaterialKind.Notice,
  title: say(['里兹基', '的', '学习', '计划'], "Rizky's study plan", 'Rencana studi Rizky'),
  rows: [
    { words: say(['我', '对', '电脑', '技术', '特别', '感兴趣', '。'], "I'm especially interested in computer technology.", 'Saya sangat tertarik pada teknologi komputer.') },
    { words: say(['中国', '的', '电脑', '技术', '发展', '得', '很', '快', '。'], "China's computer technology is developing fast.", 'Teknologi komputer Tiongkok berkembang cepat.') },
    { words: say(['印度尼西亚', '有', '很', '多', '中国', '公司', '。'], 'There are many Chinese companies in Indonesia.', 'Ada banyak perusahaan Tiongkok di Indonesia.') },
    { words: say(['毕业', '以后', '，', '我', '想', '回', '国', '工作', '。'], 'After graduating I want to go home and work.', 'Setelah lulus saya ingin pulang dan bekerja.') },
    { words: say(['我', '希望', '成为', '两', '国', '之间', '的', '桥', '。'], 'I hope to be a bridge between the two countries.', 'Saya berharap menjadi jembatan antara dua negara.') },
  ],
};

/**
 * STUDY_APPLY_PLAN is station 1, unit 4 of the study line. Rizky fills in the study-plan box on
 * his application, then Ms Zhou asks why he chose China and what he will do after graduating.
 * It teaches no new words: 原因, 理想, 目标, 计划, 将来, 技术, 成为 and 之间 are HSK 4 words
 * the HSK line already teaches. All text is original and the university is made up.
 */
export const STUDY_APPLY_PLAN: Unit = {
  id: 'study-apply-plan',
  level: 4,
  title: { en: 'Write a study plan', id: 'Menulis rencana studi' },
  scene: {
    en: 'Rizky writes the study plan for his application and Ms Zhou asks him about it',
    id: 'Rizky menulis rencana studi untuk pendaftarannya dan Bu Zhou menanyakannya',
  },
  goal: {
    en: 'I can say in a few sentences why I chose my subject and China, and what I plan to do after graduating.',
    id: 'Saya bisa menjelaskan dalam beberapa kalimat mengapa memilih jurusan dan Tiongkok, serta rencana setelah lulus.',
  },
  emblem: '志',
  lessons: [
    {
      id: 'study-apply-plan-l1',
      title: { en: 'Reasons and goals', id: 'Alasan dan tujuan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '原因', options: ['原因', '理想', '目标'] },
        { kind: K.Match, words: ['原因', '理想', '目标', '计划', '将来'] },
        { kind: K.Listen, word: '技术', options: ['技术', '经济', '知识'] },
        {
          kind: K.Build,
          sentence: say(['我', '对', '电脑', '技术', '特别', '感兴趣', '。'], "I'm especially interested in computer technology.", 'Saya sangat tertarik pada teknologi komputer.'),
          distractors: ['经济', '原因'],
        },
      ],
    },
    {
      id: 'study-apply-plan-l2',
      title: { en: 'The study-plan box', id: 'Kolom rencana studi' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: FORM,
          question: say(['毕业', '以后', '想', '做', '什么', '，', '写', '在', '哪儿', '？'], 'Where do you write what you want to do after graduating?', 'Di mana menulis rencana setelah lulus?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: FORM,
          question: say(['最', '多', '可以', '写', '多少', '字', '？'], 'How many characters can you write at most?', 'Paling banyak boleh menulis berapa karakter?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: DRAFT,
          question: say(['里兹基', '对', '什么', '感兴趣', '？'], 'What is Rizky interested in?', 'Rizky tertarik pada apa?'),
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'A study plan that works', id: 'Rencana studi yang meyakinkan' },
            body: {
              en: 'Most applications ask for a short study plan or personal statement. Admissions teachers read hundreds, so be specific: name what interests you in the subject, why studying it in China helps, and one concrete plan for after you graduate. "I like China" on its own says little; "Chinese companies in Indonesia need engineers who speak Chinese" says a lot. Write it yourself; teachers notice copied or machine-written plans.',
              id: 'Kebanyakan pendaftaran meminta rencana studi atau pernyataan pribadi singkat. Guru penerimaan membaca ratusan, jadi tulislah dengan spesifik: apa yang menarik dari jurusan itu, mengapa belajar di Tiongkok membantu, dan satu rencana nyata setelah lulus. "Saya suka Tiongkok" saja tidak cukup; "Perusahaan Tiongkok di Indonesia butuh insinyur yang bisa berbahasa Mandarin" jauh lebih kuat. Tulis sendiri; guru bisa mengenali tulisan salinan atau buatan mesin.',
            },
            example: say(['毕业', '以后', '，', '我', '想', '回', '国', '工作', '。'], 'After graduating I want to go home and work.', 'Setelah lulus saya ingin pulang dan bekerja.'),
          },
        },
      ],
    },
    {
      id: 'study-apply-plan-l3',
      title: { en: 'Why China?', id: 'Mengapa Tiongkok?' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['里兹基', '，', '你', '为什么', '选择', '中国', '？'], 'Rizky, why did you choose China?', 'Rizky, mengapa kamu memilih Tiongkok?'),
          options: [
            { reply: say(['因为', '中国', '的', '电脑', '技术', '发展', '得', '很', '快', '。'], "Because China's computer technology is developing fast.", 'Karena teknologi komputer Tiongkok berkembang cepat.') },
            {
              reply: say(['因为', '中国', '菜', '好吃', '。'], 'Because Chinese food is tasty.', 'Karena masakan Tiongkok enak.'),
              reaction: say(['还', '有', '别的', '原因', '吗', '？', '和', '你', '的', '专业', '有', '关系', '的', '。'], 'Any other reason? One to do with your subject.', 'Ada alasan lain? Yang berhubungan dengan jurusanmu.'),
            },
            {
              reply: say(['我', '不', '知道', '。'], "I don't know.", 'Saya tidak tahu.'),
              reaction: say(['你', '再', '想', '一下', '，', '这个', '很', '重要', '。'], 'Think again, this is important.', 'Coba pikirkan lagi, ini penting.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['毕业', '以后', '你', '有', '什么', '计划', '？'], 'What are your plans after graduating?', 'Apa rencanamu setelah lulus?'),
          options: [
            { reply: say(['我', '想', '回', '国', '，', '在', '中国', '公司', '工作', '。'], 'I want to go home and work for a Chinese company.', 'Saya ingin pulang dan bekerja di perusahaan Tiongkok.') },
            {
              reply: say(['我', '想', '每', '天', '休息', '。'], 'I want to rest every day.', 'Saya ingin istirahat setiap hari.'),
              reaction: say(['休息', '不', '是', '计划', '啊', '。', '你', '想', '做', '什么', '工作', '？'], "Resting isn't a plan. What work do you want to do?", 'Istirahat bukan rencana. Kamu ingin kerja apa?'),
            },
            {
              reply: say(['我', '毕业', '了', '。'], "I've graduated.", 'Saya sudah lulus.'),
              reaction: say(['我', '问', '的', '是', '大学', '毕业', '以后', '。'], "I mean after you graduate from university.", 'Maksud saya setelah lulus kuliah.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Ayu,
          prompt: say(['我', '的', '学习', '计划', '只_zhi', '有', '一', '句', '，', '可以', '吗', '？'], 'My study plan is only one sentence. Is that OK?', 'Rencana studiku cuma satu kalimat. Boleh?'),
          options: [
            say(['不够', '，', '你', '还', '要', '写', '原因', '和', '将来', '的', '计划', '。'], "Not enough. You also need your reasons and your plans.", 'Tidak cukup, kamu juga harus menulis alasan dan rencanamu.'),
            say(['你', '的', '护照', '在', '哪儿', '？'], "Where's your passport?", 'Paspormu di mana?'),
            say(['一', '句', '太', '多', '了', '。'], 'One sentence is too many.', 'Satu kalimat terlalu banyak.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['我', '对', '电脑', '技术', '特别', '感兴趣', '。'], "I'm especially interested in computer technology.", 'Saya sangat tertarik pada teknologi komputer.') },
      ],
    },
    {
      id: 'study-apply-plan-l4',
      title: { en: 'Challenge: your plan in three lines', id: 'Tantangan: rencanamu dalam tiga kalimat' },
      teaches: [],
      exercises: [
        {
          kind: K.Build,
          sentence: say(['毕业', '以后', '，', '我', '想', '回', '国', '工作', '。'], 'After graduating I want to go home and work.', 'Setelah lulus saya ingin pulang dan bekerja.'),
          distractors: ['原因', '中国'],
        },
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['你', '的', '理想', '是', '什么', '？'], 'What is your dream?', 'Apa cita-citamu?'),
          options: [
            { reply: say(['我', '希望', '成为', '两', '国', '之间', '的', '桥', '。'], 'I hope to be a bridge between the two countries.', 'Saya berharap menjadi jembatan antara dua negara.') },
            {
              reply: say(['我', '的', '理想', '是', '杭州', '。'], 'My dream is Hangzhou.', 'Cita-cita saya Hangzhou.'),
              reaction: say(['杭州', '是', '城市', '，', '我', '问', '的', '是', '你', '将来', '想', '做', '什么', '。'], 'Hangzhou is a city. I mean what you want to do in future.', 'Hangzhou itu kota. Maksud saya apa yang ingin kamu lakukan nanti.'),
            },
            {
              reply: say(['我', '没有', '理想', '。'], "I don't have a dream.", 'Saya tidak punya cita-cita.'),
              reaction: say(['每', '个', '人', '都', '有', '理想', '，', '你', '再', '想', '一下', '。'], 'Everyone has one. Think again.', 'Setiap orang punya cita-cita. Coba pikirkan lagi.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: DRAFT,
          question: say(['里兹基', '为什么', '选择', '中国', '？'], 'Why did Rizky choose China?', 'Mengapa Rizky memilih Tiongkok?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Advisor,
          audio: say(
            ['里兹基', '，', '你', '的', '学习', '计划', '写', '得', '很', '好', '，', '可是', '要', '多', '写', '一点儿', '你', '的', '专业', '。'],
            'Rizky, your study plan is well written, but write a bit more about your subject.',
            'Rizky, rencana studimu bagus, tapi tulis sedikit lebih banyak tentang jurusanmu.',
          ),
          question: { en: 'What does Ms Zhou want Rizky to do?', id: 'Apa yang Bu Zhou minta Rizky lakukan?' },
          options: [
            { en: 'Write a bit more about his subject', id: 'Menulis lebih banyak tentang jurusannya' },
            { en: 'Make the plan shorter', id: 'Membuat rencananya lebih pendek' },
            { en: 'Write it again in English', id: 'Menulis ulang dalam bahasa Inggris' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '希望', '成为', '两', '国', '之间', '的', '桥', '。'], 'I hope to be a bridge between the two countries.', 'Saya berharap menjadi jembatan antara dua negara.'),
          distractors: ['原因', '技术'],
        },
        { kind: K.Speak, sentence: say(['毕业', '以后', '，', '我', '想', '回', '国', '工作', '。'], 'After graduating I want to go home and work.', 'Setelah lulus saya ingin pulang dan bekerja.') },
      ],
    },
  ],
};
