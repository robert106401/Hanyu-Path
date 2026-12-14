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

/** NOTICE is the made-up final exam notice for Rizky's maths course. */
const NOTICE: Material = {
  kind: MaterialKind.Notice,
  title: say(['期末', '考试', '通知'], 'Final exam notice', 'Pengumuman ujian akhir'),
  rows: [
    { words: say(['数学', '一', '月', '八', '号', '上午', '九', '点'], 'Maths: 8 January, 9 am', 'Matematika: 8 Januari, jam 9 pagi'), side: '9:00' },
    { words: say(['二', '号', '教学', '楼', '三', '楼'], 'Teaching Building 2, third floor', 'Gedung Kuliah 2, lantai tiga'), side: '305' },
    { words: say(['请', '提前', '十', '五', '分钟', '进', '教室'], 'Please be in the room 15 minutes early', 'Masuk ruangan 15 menit lebih awal'), side: '15′' },
    { words: say(['带', '学生', '证', '，', '手机', '关', '好', '放', '在', '前面'], 'Bring your student card; phones off and left at the front', 'Bawa kartu mahasiswa; ponsel dimatikan dan ditaruh di depan'), side: '证' },
    { words: say(['作弊', '的', '同学', '，', '成绩', '是', '零', '分'], 'Anyone caught cheating gets zero', 'Yang menyontek nilainya nol'), side: '0' },
  ],
};

/** GRADING is how the made-up maths course works out the term grade, as shown on the course page. */
const GRADING: Material = {
  kind: MaterialKind.Screen,
  title: say(['成绩', '怎么', '算'], 'How the grade is worked out', 'Cara menghitung nilai'),
  rows: [
    { words: say(['平时', '作业', '和', '上课'], 'Coursework: homework and attendance', 'Harian: tugas dan kehadiran'), side: '30%' },
    { words: say(['期中', '考试'], 'Midterm exam', 'Ujian tengah semester'), side: '30%' },
    { words: say(['期末', '考试'], 'Final exam', 'Ujian akhir semester'), side: '40%' },
    { words: say(['六', '十', '分', '以上', '通过'], 'Pass mark: 60', 'Lulus: nilai 60 ke atas'), side: '60' },
  ],
};

/**
 * STUDY_CLASS_EXAMS is station 3, unit 6 of the study line. Rizky gets his midterm result, reads how the
 * term grade is worked out and the final exam notice, asks Professor Liu what the final covers, revises
 * with Ayu, follows the invigilator's instructions on the day, and both pass. It teaches the scene words
 * 监考 and 作弊, which the 2025 syllabus lists nowhere. 及格, 范围, 试卷 and 公布 are HSK 5 and 补考 is
 * HSK 6, so the course says 通过, 内容, 重点 and 再考一次. All text is original.
 */
export const STUDY_CLASS_EXAMS: Unit = {
  id: 'study-class-exams',
  level: 4,
  title: { en: 'Midterms and finals', id: 'UTS dan UAS' },
  scene: {
    en: 'Rizky reads the exam notice, asks the professor what the final covers, revises with Ayu and sits the exam',
    id: 'Rizky membaca pengumuman ujian, bertanya kepada profesor apa yang diujikan, belajar bersama Ayu, lalu ikut ujian',
  },
  goal: {
    en: 'I can read an exam notice and a grading scheme, ask what an exam covers, and follow the rules in the exam room.',
    id: 'Saya bisa membaca pengumuman ujian dan cara penilaian, bertanya materi ujian, dan mengikuti aturan di ruang ujian.',
  },
  emblem: '考',
  lessons: [
    {
      id: 'study-class-exams-l1',
      title: { en: 'Exam words', id: 'Kosakata ujian' },
      teaches: ['监考', '作弊'],
      exercises: [
        {
          kind: K.NewWord,
          word: '期中',
          example: say(['期中', '考试', '我', '考', '了', '七', '十', '八', '分', '。'], 'I got 78 in the midterm.', 'Ujian tengah semester saya dapat 78.'),
        },
        {
          kind: K.NewWord,
          word: '期末',
          example: say(['期末', '考试', '在', '一', '月', '，', '考', '完', '就', '放', '寒假', '。'], 'Finals are in January; after them, winter break starts.', 'Ujian akhir bulan Januari; setelah itu libur musim dingin.'),
        },
        {
          kind: K.NewWord,
          word: '监考',
          example: say(['监考', '老师', '让', '我们', '把', '手机', '放', '在', '前面', '。'], 'The invigilator told us to leave our phones at the front.', 'Pengawas ujian menyuruh kami menaruh ponsel di depan.'),
        },
        {
          kind: K.NewWord,
          word: '作弊',
          example: say(['考试', '作弊', '是', '很', '严重', '的', '问题', '。'], 'Cheating in an exam is a serious matter.', 'Menyontek saat ujian adalah masalah serius.'),
        },
        { kind: K.Match, words: ['期中', '期末', '监考', '作弊', '复习'] },
        { kind: K.ChooseMeaning, word: '作弊', options: ['作弊', '作业', '复习'] },
        { kind: K.Listen, word: '期末', options: ['期末', '期中', '周末'] },
        {
          kind: K.Build,
          sentence: say(['期末', '考试', '的', '时候', '，', '手机', '要', '放', '在', '前面', '。'], 'During the final exam, phones have to be left at the front.', 'Saat ujian akhir, ponsel harus ditaruh di depan.'),
          distractors: ['期中', '监考'],
        },
      ],
    },
    {
      id: 'study-class-exams-l2',
      title: { en: 'The notice and the grade', id: 'Pengumuman dan nilai' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: NOTICE,
          question: say(['考试', '那', '天', '，', '最', '晚', '几', '点', '要', '进', '教室', '？'], 'On exam day, what is the latest time to be in the room?', 'Pada hari ujian, paling lambat jam berapa harus masuk ruangan?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: GRADING,
          question: say(['哪', '一', '个', '最', '重要', '？'], 'Which part counts the most?', 'Bagian mana yang paling besar bobotnya?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: NOTICE,
          question: say(['手机', '应该', '怎么', '办', '？'], 'What should you do with your phone?', 'Ponselnya harus diapakan?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Professor,
          audio: say(
            ['同学', '们', '，', '期末', '考试', '考', '第', '一', '到', '第', '八', '课', '，', '重点', '是', '第', '五', '课', '和', '第', '六', '课', '。', '不', '能', '带', '书', '和', '笔记', '。'],
            'Everyone, the final covers lessons one to eight, with the focus on lessons five and six. No books or notes allowed.',
            'Semuanya, ujian akhir mencakup bab satu sampai delapan, fokusnya bab lima dan enam. Tidak boleh membawa buku dan catatan.',
          ),
          question: { en: 'What does the professor say about the final?', id: 'Apa kata profesor tentang ujian akhir?' },
          options: [
            { en: 'Lessons 5 and 6 matter most; no books or notes', id: 'Bab 5 dan 6 paling penting; tanpa buku dan catatan' },
            { en: 'Only lessons 5 and 6 are tested; notes are allowed', id: 'Hanya bab 5 dan 6 yang diujikan; boleh bawa catatan' },
            { en: 'The exam is moved to lesson eight', id: 'Ujian dipindah ke pertemuan kedelapan' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Exams at a Chinese university', id: 'Ujian di kampus Tiongkok' },
            body: {
              en: 'Most courses have a midterm (期中) and a final (期末) in the weeks before the winter or summer break. The term grade usually adds coursework (平时成绩: homework, attendance, class work) to the exam marks, and 60 out of 100 is a common pass mark; if you fail, many universities offer one resit (补考) before the next term. Exam rooms are strict: bring your student card, leave phones and bags at the front, and listen to the invigilator (监考老师). Cheating (作弊) is treated very seriously under university rules. Weights, pass marks and resits differ between universities and courses: check your course outline and the academic office notice.',
              id: 'Kebanyakan mata kuliah punya ujian tengah semester (期中) dan ujian akhir (期末) menjelang libur musim dingin atau musim panas. Nilai akhir biasanya menggabungkan nilai harian (平时成绩: tugas, kehadiran, keaktifan) dengan nilai ujian, dan 60 dari 100 adalah batas lulus yang umum; kalau tidak lulus, banyak kampus memberi satu kali ujian ulang (补考) sebelum semester berikutnya. Ruang ujian ketat: bawa kartu mahasiswa, taruh ponsel dan tas di depan, dan ikuti pengawas ujian (监考老师). Menyontek (作弊) ditangani sangat serius menurut aturan kampus. Bobot nilai, batas lulus, dan ujian ulang berbeda tiap kampus dan mata kuliah: cek silabus dan pengumuman bagian akademik.',
            },
            example: say(['教授', '，', '期末', '考试', '的', '重点', '是', '哪些', '内容', '？'], 'Professor, what are the key parts of the final exam?', 'Profesor, materi utama ujian akhir yang mana saja?'),
          },
        },
      ],
    },
    {
      id: 'study-class-exams-l3',
      title: { en: 'Ask and revise', id: 'Bertanya dan belajar' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Professor,
          history: [],
          prompt: say(['里兹基', '，', '下课', '了', '，', '有', '什么', '问题', '吗', '？'], "Rizky, class is over. Do you have a question?", 'Rizky, kuliah sudah selesai. Ada pertanyaan?'),
          options: [
            {
              reply: say(['教授', '，', '考试', '能', '不', '能', '简单', '一点儿', '？'], 'Professor, could the exam be a bit easier?', 'Profesor, ujiannya bisa lebih mudah sedikit?'),
              reaction: say(['考试', '不', '会', '变', '。', '你', '有', '哪里', '不', '懂', '，', '可以', '问', '我', '。'], "The exam won't change. If there's something you don't understand, ask me.", 'Ujiannya tidak akan berubah. Kalau ada yang belum paham, boleh tanya saya.'),
            },
            { reply: say(['教授', '，', '第', '五', '课', '的', '这', '个', '题', '我', '还是', '不', '太', '懂', '，', '您', '能', '再', '讲', '一下', '吗', '？'], "Professor, I still don't quite get this problem in lesson five. Could you explain it again?", 'Profesor, soal di bab lima ini saya masih kurang paham. Bisa dijelaskan sekali lagi?') },
            {
              reply: say(['我', '期中', '考', '得', '不', '好', '，', '期末', '不', '想', '考', '了', '。'], "I did badly in the midterm, so I don't want to take the final.", 'UTS saya jelek, jadi saya tidak mau ikut UAS.'),
              reaction: say(['期中', '只_zhi', '是', '一', '部分', '，', '期末', '好好', '准备', '，', '还', '来', '得', '及', '。'], "The midterm is only one part of it. Prepare well for the final and there's still time.", 'UTS cuma sebagian. Siapkan UAS baik-baik, masih sempat.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(['下', '个', '星期', '就', '考', '了', '，', '我', '好', '紧张', '啊', '！'], "The exams are next week. I'm so nervous!", 'Minggu depan sudah ujian. Aku tegang banget!'),
          options: [
            { reply: say(['别', '紧张', '。', '我们', '明天', '一起', '去', '图书馆', '复习', '吧', '，', '你', '讲', '经济', '，', '我', '讲', '数学', '。'], "Don't worry. Let's revise in the library tomorrow: you explain economics, I'll explain maths.", 'Jangan tegang. Besok kita belajar bareng di perpustakaan: kamu jelaskan ekonomi, aku jelaskan matematika.') },
            {
              reply: say(['我', '也', '紧张', '，', '那', '我们', '去', '看', '电影', '吧', '。'], "Me too, so let's go and watch a film.", 'Aku juga, jadi kita nonton film saja.'),
              reaction: say(['看', '电影', '？', '考', '完', '再', '去', '吧', '，', '现在', '要', '复习', '。'], 'A film? After the exams. Now we need to revise.', 'Nonton? Habis ujian saja, sekarang harus belajar.'),
            },
            {
              reply: say(['考试', '作弊', '就', '不', '紧张', '了', '。'], "If you cheat, you won't be nervous.", 'Kalau menyontek, nggak bakal tegang.'),
              reaction: say(['你', '开玩笑', '吧', '！', '作弊', '是', '零', '分', '。'], "You must be joking! Cheating gets you zero.", 'Bercanda kamu! Menyontek nilainya nol.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['我', '是', '今天', '的', '监考', '老师', '。', '请', '把', '手机', '关', '好', '，', '放', '在', '前面', '。'], "I'm today's invigilator. Please switch off your phones and leave them at the front.", 'Saya pengawas ujian hari ini. Silakan matikan ponsel dan taruh di depan.'),
          options: [
            say(['我', '的', '手机', '是', '新', '的', '。'], 'My phone is new.', 'Ponsel saya baru.'),
            say(['好', '的', '，', '老师', '。', '学生', '证', '也', '放', '在', '桌子', '上', '吗', '？'], 'OK. Should I put my student card on the desk too?', 'Baik, Pak. Kartu mahasiswa juga ditaruh di meja?'),
            say(['我', '想', '听', '音乐', '。'], 'I want to listen to music.', 'Saya mau dengar musik.'),
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['考试', '还', '有', '十', '五', '分钟', '结束', '。', '请', '大家', '检查', '一下', '，', '别', '忘', '了', '写', '名字', '。'],
            'The exam ends in fifteen minutes. Please check your work and remember to write your name.',
            'Ujian berakhir lima belas menit lagi. Silakan periksa, jangan lupa tulis nama.',
          ),
          question: { en: 'What does the invigilator remind everyone to do?', id: 'Pengawas mengingatkan semua orang untuk apa?' },
          options: [
            { en: 'Hand in the paper now', id: 'Mengumpulkan kertas sekarang' },
            { en: 'Check their work and write their name', id: 'Memeriksa jawaban dan menulis nama' },
            { en: 'Switch their phones back on', id: 'Menyalakan ponsel lagi' },
          ],
          answer: 1,
        },
        { kind: K.Speak, sentence: say(['教授', '，', '期末', '考试', '的', '重点', '是', '哪些', '内容', '？'], 'Professor, what are the key parts of the final exam?', 'Profesor, materi utama ujian akhir yang mana saja?') },
      ],
    },
    {
      id: 'study-class-exams-l4',
      title: { en: 'Challenge: exam day', id: 'Tantangan: hari ujian' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: NOTICE,
          question: say(['考试', '在', '哪儿', '？'], 'Where is the exam?', 'Ujiannya di mana?'),
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['同学', '，', '你', '的', '学生', '证', '呢', '？'], 'Where is your student card?', 'Dik, kartu mahasiswamu mana?'),
          options: [
            {
              reply: say(['在', '留学生', '楼', '。'], "It's in the international students' building.", 'Ada di gedung mahasiswa asing.'),
              reaction: say(['没有', '学生', '证', '不', '能', '进', '。', '你', '还', '带', '了', '别', '的', '证件', '吗', '？'], "You can't come in without it. Did you bring any other ID?", 'Tanpa kartu mahasiswa tidak boleh masuk. Bawa kartu identitas lain?'),
            },
            { reply: say(['在', '这儿', '，', '老师', '。', '我', '的', '座位', '是', '几', '号', '？'], "Here it is. What's my seat number?", 'Ini, Pak. Kursi saya nomor berapa?') },
            {
              reply: say(['我', '是', '学生', '，', '不', '用', '看', '了', '吧', '？'], "I'm a student. You don't need to check, do you?", 'Saya mahasiswa, tidak perlu dicek, kan?'),
              reaction: say(['每', '个', '人', '都', '要', '看', '，', '这', '是', '学校', '的', '规定', '。'], 'Everyone gets checked. That’s the university rule.', 'Semua orang dicek, itu aturan kampus.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Spot,
          material: GRADING,
          question: say(['总', '成绩', '多少', '分', '以上', '就', '通过', '了', '？'], 'What total do you need to pass?', 'Nilai total berapa supaya lulus?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            ['里兹基', '！', '成绩', '出来', '了', '，', '我', '的', '经济', '考', '了', '八', '十', '二', '分', '，', '都', '通过', '了', '！', '你', '的', '数学', '呢', '？'],
            'Rizky! The results are out. I got 82 in economics, I passed everything! How about your maths?',
            'Rizky! Nilainya sudah keluar. Ekonomiku dapat 82, lulus semua! Matematikamu gimana?',
          ),
          question: { en: "What is Ayu's news?", id: 'Kabar apa dari Ayu?' },
          options: [
            { en: 'She failed economics', id: 'Dia tidak lulus ekonomi' },
            { en: 'She passed everything, with 82 in economics', id: 'Dia lulus semua, ekonomi dapat 82' },
            { en: 'The results come out next week', id: 'Nilainya keluar minggu depan' },
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Ayu,
          prompt: say(['你', '的', '数学', '考', '得', '怎么样', '？'], 'How did you do in maths?', 'Matematikamu gimana?'),
          options: [
            say(['我', '的', '座位', '是', '二', '十', '五', '号', '。'], 'My seat was number 25.', 'Kursiku nomor 25.'),
            say(['考', '了', '七', '十', '五', '分', '，', '也', '通过', '了', '！', '第', '五', '课', '的', '题', '都', '做', '对', '了', '。'], 'I got 75, I passed too! I got all the lesson five problems right.', 'Dapat 75, lulus juga! Soal bab lima benar semua.'),
            say(['监考', '老师', '很', '严格', '。'], 'The invigilator was very strict.', 'Pengawasnya ketat sekali.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['考试', '的', '时候', '要', '听', '监考', '老师', '的', '，', '作弊', '是', '零', '分', '。'], 'In the exam, do what the invigilator says; cheating gets zero.', 'Saat ujian, ikuti pengawas; menyontek nilainya nol.'),
          distractors: ['期中', '复习'],
        },
        { kind: K.Speak, sentence: say(['我', '数学', '考', '了', '七', '十', '五', '分', '，', '通过', '了', '！'], 'I got 75 in maths. I passed!', 'Matematika saya dapat 75. Lulus!') },
      ],
    },
  ],
};
