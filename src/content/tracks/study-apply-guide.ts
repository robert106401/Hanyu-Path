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

/**
 * GUIDE is Haichuan University's admissions page for international bachelor's students, as Rizky
 * sees it on his phone. The university is made up; the requirements follow what real 2026 guides
 * ask for (HSK 4 at 180 or more, the CSCA entrance test), without copying any real page.
 */
const GUIDE: Material = {
  kind: MaterialKind.Screen,
  title: say(['海川大学', '留学生', '申请'], 'Haichuan University · international admissions', 'Universitas Haichuan · penerimaan mahasiswa internasional'),
  rows: [
    { words: say(['中文', '水平'], 'Chinese level: HSK 4, 180 or more', 'Tingkat bahasa Mandarin: HSK 4, minimal 180'), side: 'HSK 4 · 180+' },
    { words: say(['入学', '考试', '考', '中文', '和', '数学'], 'Entrance test (CSCA): Chinese and maths', 'Tes masuk (CSCA): bahasa Mandarin dan matematika'), side: 'CSCA' },
    { words: say(['护照', '和', '高中', '的', '成绩'], 'Passport and high-school grades', 'Paspor dan nilai SMA') },
    { words: say(['最后', '一', '天'], 'Last day to apply: 15 June', 'Hari terakhir mendaftar: 15 Juni'), side: '6/15' },
    { words: say(['奖学金', '可以', '申请'], 'Scholarships: you can apply', 'Beasiswa: bisa diajukan') },
  ],
};

/**
 * STUDY_APPLY_GUIDE is station 1, unit 2 of the study line (the first one built). Rizky, a
 * Surabaya school leaver, and his classmate Ayu read Haichuan University's admissions page and
 * ask Ms Zhou questions at its online Q&A. It teaches the line's names only: the HSK 4 words the
 * task needs (申请, 专业, 奖学金, 入学, 材料, 翻译) come from the HSK line. All text is original.
 */
export const STUDY_APPLY_GUIDE: Unit = {
  id: 'study-apply-guide',
  level: 4,
  title: { en: 'Read the admissions guide', id: 'Membaca panduan pendaftaran' },
  scene: {
    en: 'Rizky and Ayu read a university admissions page and ask the admissions teacher questions online',
    id: 'Rizky dan Ayu membaca halaman pendaftaran universitas dan bertanya kepada guru bagian penerimaan secara daring',
  },
  goal: {
    en: 'I can find the entry requirements, documents and deadline on a Chinese admissions page, and ask about them.',
    id: 'Saya bisa menemukan syarat masuk, dokumen, dan batas waktu di halaman pendaftaran berbahasa Mandarin, lalu menanyakannya.',
  },
  emblem: '申',
  lessons: [
    {
      id: 'study-apply-guide-l1',
      title: { en: 'Rizky, Ayu and Haichuan', id: 'Rizky, Ayu, dan Haichuan' },
      teaches: ['里兹基', '阿玉', '海川大学', '周老师'],
      exercises: [
        {
          kind: K.NewWord,
          word: '里兹基',
          example: say(['里兹基', '是', '印度尼西亚', '人', '，', '他', '想', '去', '中国', '留学', '。'], 'Rizky is Indonesian. He wants to study in China.', 'Rizky orang Indonesia. Dia ingin kuliah di Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '阿玉',
          example: say(['阿玉', '是', '里兹基', '的', '同学', '，', '她', '想', '学', '国际', '经济', '。'], "Ayu is Rizky's classmate. She wants to study international economics.", 'Ayu teman sekelas Rizky. Dia ingin belajar ekonomi internasional.'),
        },
        {
          kind: K.NewWord,
          word: '海川大学',
          example: say(['海川大学', '在', '中国', '，', '有', '很', '多', '留学生', '。'], 'Haichuan University is in China and has many international students.', 'Universitas Haichuan ada di Tiongkok dan punya banyak mahasiswa internasional.'),
        },
        {
          kind: K.NewWord,
          word: '周老师',
          example: say(['周老师', '回答', '留学生', '的', '问题', '。'], "Ms Zhou answers international students' questions.", 'Bu Zhou menjawab pertanyaan mahasiswa internasional.'),
        },
        { kind: K.ChooseMeaning, word: '奖学金', options: ['奖学金', '专业', '申请'] },
        { kind: K.Match, words: ['申请', '专业', '奖学金', '入学', '留学'] },
        {
          kind: K.Build,
          sentence: say(['我', '想', '申请', '海川大学', '。'], 'I want to apply to Haichuan University.', 'Saya ingin mendaftar ke Universitas Haichuan.'),
          distractors: ['专业', '护照'],
        },
      ],
    },
    {
      id: 'study-apply-guide-l2',
      title: { en: 'The admissions page', id: 'Halaman pendaftaran' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: GUIDE,
          question: say(['中文', '要', '什么', '水平', '？'], 'What Chinese level do you need?', 'Tingkat bahasa Mandarin apa yang diperlukan?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: GUIDE,
          question: say(['入学', '考试', '考', '什么', '？'], 'What does the entrance test cover?', 'Tes masuk menguji apa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: GUIDE,
          question: say(['最后', '一', '天', '是', '哪', '天', '？'], 'Which day is the last day?', 'Hari terakhir tanggal berapa?'),
          answer: 3,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'CSCA: the new entrance test', id: 'CSCA: tes masuk yang baru' },
            body: {
              en: "From the 2026/27 intake, international applicants to bachelor's programmes in China sit the CSCA, run by the China Scholarship Council. Chinese-taught programmes usually ask for a Chinese paper (humanities or science Chinese) and maths, and some add physics or chemistry. It runs five times a year (January, March, April, June and December), mostly as an online test at home. Each university decides which papers it needs, so always check its own admissions page and the official site csca.cn.",
              id: 'Mulai penerimaan 2026/27, pendaftar internasional program S1 di Tiongkok mengikuti CSCA, yang diselenggarakan China Scholarship Council. Program berbahasa Mandarin biasanya meminta ujian bahasa Mandarin (Mandarin humaniora atau sains) dan matematika, dan sebagian menambah fisika atau kimia. Ujian diadakan lima kali setahun (Januari, Maret, April, Juni, dan Desember), kebanyakan daring dari rumah. Setiap universitas menentukan ujian yang dibutuhkan, jadi selalu cek halaman pendaftaran kampus itu dan situs resmi csca.cn.',
            },
            example: say(['入学', '考试', '考', '中文', '和', '数学', '。'], 'The entrance test covers Chinese and maths.', 'Tes masuk menguji bahasa Mandarin dan matematika.'),
          },
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            ['里兹基', '，', '周老师', '明天', '晚上', '八', '点', '在', '网上', '回答', '大家', '的', '问题', '，', '我们', '一起', '参加', '吧', '！'],
            "Rizky, Ms Zhou is answering everyone's questions online tomorrow at 8 pm. Let's join together!",
            'Rizky, Bu Zhou akan menjawab pertanyaan semua orang secara daring besok jam 8 malam. Ayo ikut bersama!',
          ),
          question: { en: 'What does Ayu suggest?', id: 'Apa usul Ayu?' },
          options: [
            { en: "Joining Ms Zhou's online Q&A tomorrow at 8 pm", id: 'Ikut tanya jawab daring Bu Zhou besok jam 8 malam' },
            { en: 'Visiting the university tomorrow morning', id: 'Mengunjungi universitas besok pagi' },
            { en: 'Sending their documents tonight', id: 'Mengirim dokumen malam ini' },
          ],
          answer: 0,
        },
        { kind: K.Listen, word: '入学', options: ['入学', '留学', '申请'] },
      ],
    },
    {
      id: 'study-apply-guide-l3',
      title: { en: "Ms Zhou's online Q&A", id: 'Tanya jawab daring Bu Zhou' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['大家', '好', '！', '有', '问题', '可以', '问', '我', '。'], 'Hello everyone! Ask me anything.', 'Halo semuanya! Silakan bertanya.'),
          options: [
            { reply: say(['周老师', '好', '！', '请问', '申请', '的', '时候', '要', '交', '什么', '材料', '？'], 'Hello Ms Zhou! What documents do we hand in when we apply?', 'Halo Bu Zhou! Dokumen apa yang harus diserahkan saat mendaftar?') },
            {
              reply: say(['我', '没有', '问题', '，', '再见', '！'], 'I have no questions. Bye!', 'Saya tidak punya pertanyaan. Dadah!'),
              reaction: say(['好', '的', '，', '以后', '有', '问题', '再', '问', '我', '。'], 'All right, ask me if you think of something later.', 'Baik, kalau nanti ada pertanyaan tanya saja.'),
            },
            {
              reply: say(['我', '想', '吃', '饭', '。'], "I'd like to eat.", 'Saya mau makan.'),
              reaction: say(['我们', '现在', '说', '申请', '的', '事情', '。'], "We're talking about applications right now.", 'Sekarang kita sedang membahas pendaftaran.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Advisor,
          audio: say(
            ['要', '交', '护照', '和', '高中', '的', '成绩', '，', '还', '要', '一', '封', '老师', '的', '信', '。'],
            "You hand in your passport and high-school grades, plus a letter from a teacher.",
            'Serahkan paspor dan nilai SMA, ditambah satu surat dari guru.',
          ),
          question: { en: 'Which documents does Ms Zhou list?', id: 'Dokumen apa saja yang disebut Bu Zhou?' },
          options: [
            { en: 'Passport, high-school grades and a letter from a teacher', id: 'Paspor, nilai SMA, dan surat dari guru' },
            { en: 'Passport, a photo and a bank card', id: 'Paspor, foto, dan kartu bank' },
            { en: 'Only the high-school grades', id: 'Hanya nilai SMA' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['还', '有', '别的', '问题', '吗', '？'], 'Any other questions?', 'Ada pertanyaan lain?'),
          options: [
            { reply: say(['我', '的', '成绩', '不', '是', '中文', '的', '，', '要', '翻译', '吗', '？'], "My grades aren't in Chinese. Do they need translating?", 'Nilai saya bukan dalam bahasa Mandarin. Perlu diterjemahkan?') },
            {
              reply: say(['没有', '了', '，', '我', '不', '想', '申请', '了', '。'], "No. I don't want to apply any more.", 'Tidak ada. Saya tidak mau mendaftar lagi.'),
              reaction: say(['为什么', '？', '你', '有', '什么', '担心', '的', '吗', '？'], 'Why? Is something worrying you?', 'Kenapa? Ada yang kamu khawatirkan?'),
            },
            {
              reply: say(['我', '的', '中文', '很', '好', '，', '不用', '考试', '。'], "My Chinese is very good, so I don't need the test.", 'Bahasa Mandarin saya sangat bagus, jadi tidak perlu tes.'),
              reaction: say(['不', '行', '，', '每', '个', '人', '都', '要', '参加', '入学', '考试', '。'], 'No, everyone has to sit the entrance test.', 'Tidak bisa, semua orang harus ikut tes masuk.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['要', '翻译', '。', '你', '想', '学', '什么', '专业', '？'], 'Yes, they do. What do you want to study?', 'Perlu. Kamu ingin kuliah jurusan apa?'),
          options: [
            { reply: say(['我', '想', '学', '电脑', '，', '以后', '回', '印度尼西亚', '工作', '。'], 'I want to study computing and then go back to work in Indonesia.', 'Saya ingin belajar komputer, lalu pulang bekerja di Indonesia.') },
            {
              reply: say(['我', '想', '学', '护照', '。'], 'I want to study passports.', 'Saya ingin belajar paspor.'),
              reaction: say(['护照', '不', '是', '专业', '，', '你', '是', '说', '什么', '？'], "A passport isn't a subject. What do you mean?", 'Paspor bukan jurusan. Maksudmu apa?'),
            },
            {
              reply: say(['我', '不', '知道', '，', '您', '说', '呢', '？'], "I don't know. What do you think?", 'Saya tidak tahu. Menurut Ibu?'),
              reaction: say(['这个', '要', '你', '自己', '选择', '。'], 'That one is your own choice.', 'Itu harus kamu pilih sendiri.'),
            },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['请问', '可以', '申请', '奖学金', '吗', '？'], 'Excuse me, can I apply for a scholarship?', 'Permisi, apakah saya bisa mengajukan beasiswa?') },
      ],
    },
    {
      id: 'study-apply-guide-l4',
      title: { en: 'Challenge: ready to apply', id: 'Tantangan: siap mendaftar' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['里兹基', '，', '你', '的', '中文', '水平', '怎么样', '？'], "Rizky, what's your Chinese level?", 'Rizky, bagaimana tingkat bahasa Mandarinmu?'),
          options: [
            { reply: say(['我', '考', '了', '两', '百', '多', '分', '，', '可以', '申请', '。'], 'I scored over two hundred, so I can apply.', 'Nilai saya lebih dari dua ratus, jadi saya bisa mendaftar.') },
            {
              reply: say(['我', '不', '会', '说', '中文', '。'], "I can't speak Chinese.", 'Saya tidak bisa berbahasa Mandarin.'),
              reaction: say(['可是', '你', '现在', '就', '在', '说', '中文', '。'], "But you're speaking Chinese right now.", 'Tapi sekarang kamu sedang berbahasa Mandarin.'),
            },
            {
              reply: say(['我', '的', '中文', '老师', '很', '好', '。'], 'My Chinese teacher is very good.', 'Guru bahasa Mandarin saya sangat bagus.'),
              reaction: say(['我', '是', '问', '你', '的', '水平', '。'], "I'm asking about your level.", 'Saya menanyakan tingkatmu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Advisor,
          prompt: say(['入学', '考试', '你', '准备', '好', '了', '吗', '？'], 'Are you ready for the entrance test?', 'Kamu sudah siap untuk tes masuk?'),
          options: [
            say(['还', '没有', '，', '我', '每', '天', '都', '在', '准备', '中文', '和', '数学', '。'], "Not yet. I'm preparing Chinese and maths every day.", 'Belum, setiap hari saya belajar bahasa Mandarin dan matematika.'),
            say(['我', '不', '参加', '考试', '。'], "I'm not taking the test.", 'Saya tidak ikut tes.'),
            say(['考试', '在', '海川大学', '的', '食堂', '。'], "The test is in Haichuan University's canteen.", 'Tesnya di kantin Universitas Haichuan.'),
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: GUIDE,
          question: say(['申请', '的', '时候', '，', '要', '交', '什么', '？'], 'What do you hand in when you apply?', 'Apa yang diserahkan saat mendaftar?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: GUIDE,
          question: say(['可以', '申请', '奖学金', '吗', '？'], 'Can you apply for a scholarship?', 'Bisakah mengajukan beasiswa?'),
          answer: 4,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            ['最后', '一', '天', '是', '六', '月', '十', '五', '号', '，', '我们', '五', '月', '以前', '交', '吧', '，', '别', '着急', '！'],
            "The last day is 15 June. Let's hand everything in before May, so we're not rushing!",
            'Hari terakhir 15 Juni. Kita serahkan sebelum Mei saja, supaya tidak terburu-buru!',
          ),
          question: { en: 'What does Ayu suggest?', id: 'Apa usul Ayu?' },
          options: [
            { en: 'Handing everything in before May', id: 'Menyerahkan semuanya sebelum Mei' },
            { en: 'Handing everything in on 15 June', id: 'Menyerahkan semuanya pada 15 Juni' },
            { en: 'Waiting until next year', id: 'Menunggu sampai tahun depan' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '想', '申请', '海川大学', '的', '奖学金', '。'], "I want to apply for Haichuan University's scholarship.", 'Saya ingin mengajukan beasiswa Universitas Haichuan.'),
          distractors: ['护照', '入学'],
        },
        { kind: K.Speak, sentence: say(['请问', '申请', '的', '时候', '要', '交', '什么', '材料', '？'], 'Excuse me, what documents do I hand in when I apply?', 'Permisi, dokumen apa yang harus diserahkan saat mendaftar?') },
      ],
    },
  ],
};
