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

/** TIMETABLE is Rizky's first-term timetable, made up for the course. */
const TIMETABLE: Material = {
  kind: MaterialKind.Notice,
  title: say(['课', '表'], 'Timetable', 'Jadwal kuliah'),
  rows: [
    { words: say(['星期', '一', '上午', '数学'], 'Monday morning: maths', 'Senin pagi: matematika'), side: '8:00' },
    { words: say(['星期', '二', '下午', '电脑'], 'Tuesday afternoon: computing', 'Selasa siang: komputer'), side: '14:00' },
    { words: say(['星期', '三', '上午', '中文'], 'Wednesday morning: Chinese', 'Rabu pagi: bahasa Mandarin'), side: '10:00' },
    { words: say(['星期', '五', '下午', '体育'], 'Friday afternoon: PE', 'Jumat siang: olahraga'), side: '15:00' },
  ],
};

/** PICKER is the course-selection page on the university website, simplified for the course. */
const PICKER: Material = {
  kind: MaterialKind.Screen,
  title: say(['网上', '选', '课'], 'Online course selection', 'Pemilihan mata kuliah online'),
  rows: [
    { words: say(['中国', '文化'], 'Chinese culture', 'Budaya Tiongkok'), side: '41/60' },
    { words: say(['中国', '历史'], 'Chinese history', 'Sejarah Tiongkok'), side: '12/60' },
    { words: say(['法律', '和', '生活'], 'Law in everyday life', 'Hukum dan kehidupan'), side: '58/60' },
    { words: say(['九', '月', '五', '号', '最后', '一', '天'], 'Last day: 5 September', 'Hari terakhir: 5 September') },
  ],
};

/**
 * STUDY_ARRIVE_COURSES is station 2, unit 7 of the study line. Rizky gets his first timetable, works out
 * which classes are compulsory major classes and which he may choose, picks an elective online before
 * it fills up on Lin Xiao's advice, and checks with Ms Zhou whether Chinese class is compulsory. 必修,
 * 选修, 学分 and 截止 are HSK 5–6, so the course says 一定要上的课, 可以自己选的课 and 最后一天. It teaches
 * no new words. All text is original.
 */
export const STUDY_ARRIVE_COURSES: Unit = {
  id: 'study-arrive-courses',
  level: 4,
  title: { en: 'Choose courses', id: 'Memilih mata kuliah' },
  scene: {
    en: 'Rizky reads his timetable, chooses an elective online and asks Ms Zhou about Chinese class',
    id: 'Rizky membaca jadwal kuliah, memilih mata kuliah pilihan secara online, dan bertanya kepada Bu Zhou soal kelas Mandarin',
  },
  goal: {
    en: 'I can read a Chinese timetable, tell compulsory classes from ones I choose, and ask about course selection.',
    id: 'Saya bisa membaca jadwal kuliah berbahasa Mandarin, membedakan mata kuliah wajib dan pilihan, dan bertanya soal pemilihan mata kuliah.',
  },
  emblem: '课',
  lessons: [
    {
      id: 'study-arrive-courses-l1',
      title: { en: 'My first timetable', id: 'Jadwal kuliah pertamaku' },
      teaches: [],
      exercises: [
        {
          kind: K.NewWord,
          word: '课程',
          example: say(['这', '个', '学期', '我', '有', '六', '个', '课程', '。'], 'I have six courses this term.', 'Semester ini saya punya enam mata kuliah.'),
        },
        {
          kind: K.NewWord,
          word: '选',
          example: say(['有', '的', '课', '可以', '自己', '选', '。'], 'Some classes you can choose yourself.', 'Ada mata kuliah yang bisa dipilih sendiri.'),
        },
        {
          kind: K.NewWord,
          word: '专业',
          example: say(['专业', '的', '课', '一定', '要', '上', '。'], 'Classes in your major are compulsory.', 'Mata kuliah jurusan wajib diikuti.'),
        },
        {
          kind: K.NewWord,
          word: '满',
          example: say(['这', '个', '课', '人', '满', '了', '。'], 'This class is full.', 'Kelas ini sudah penuh.'),
        },
        { kind: K.Match, words: ['课程', '选', '专业', '满', '学期'] },
        { kind: K.ChooseMeaning, word: '满', options: ['满', '难', '慢'] },
        { kind: K.Listen, word: '专业', options: ['专业', '作业', '职业'] },
        {
          kind: K.Build,
          sentence: say(['专业', '的', '课', '一定', '要', '上', '，', '别', '的', '课', '可以', '自己', '选', '。'], 'Major classes are compulsory; others you can choose yourself.', 'Kuliah jurusan wajib, yang lain bisa dipilih sendiri.'),
          distractors: ['满', '学期'],
        },
      ],
    },
    {
      id: 'study-arrive-courses-l2',
      title: { en: 'Read the timetable', id: 'Membaca jadwal' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: TIMETABLE,
          question: say(['中文', '课', '是', '星期', '几', '？'], 'Which day is Chinese class?', 'Kelas Mandarin hari apa?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: TIMETABLE,
          question: say(['星期', '五', '中午', '去', '主麻', '，', '下午', '几', '点', '有', '课', '？'], 'After Friday prayer at noon, what time is the afternoon class?', 'Setelah salat Jumat, kuliah siang jam berapa?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: PICKER,
          question: say(['哪个', '课', '快', '满', '了', '？'], 'Which class is almost full?', 'Kelas mana yang hampir penuh?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['里兹基', '，', '中国', '文化', '这', '个', '课', '很', '有意思', '，', '可是', '人', '很', '快', '就', '满', '，', '你', '今天', '就', '选', '吧', '。'],
            "Rizky, the Chinese culture class is really interesting, but it fills up fast. Choose it today.",
            'Rizky, kelas Budaya Tiongkok seru sekali, tapi cepat penuh. Pilih hari ini saja.',
          ),
          question: { en: 'Why does Lin Xiao tell Rizky to choose today?', id: 'Kenapa Lin Xiao menyuruh Rizky memilih hari ini?' },
          options: [
            { en: 'The class fills up quickly', id: 'Kelasnya cepat penuh' },
            { en: 'Today is the last day', id: 'Hari ini hari terakhir' },
            { en: 'The class is compulsory', id: 'Kelasnya wajib' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Courses at a Chinese university', id: 'Mata kuliah di kampus Tiongkok' },
            body: {
              en: 'Your timetable mixes compulsory courses for your major (必修课) with electives you choose (选修课), and each course earns credits (学分) you need to graduate. Course selection happens online in set rounds at the start of term; popular electives fill in minutes, so log in on time. Degree students sit in the same classes as Chinese students, and many universities add compulsory Chinese language classes, and courses on China, for international students. Rules on credits and dates are set by each university: check its academic office notice.',
              id: 'Jadwalmu menggabungkan mata kuliah wajib jurusan (必修课) dan mata kuliah pilihan (选修课), dan setiap mata kuliah memberi SKS (学分) yang dibutuhkan untuk lulus. Pemilihan mata kuliah dilakukan online dalam beberapa putaran di awal semester; mata kuliah pilihan yang populer penuh dalam hitungan menit, jadi masuklah tepat waktu. Mahasiswa S1 duduk di kelas yang sama dengan mahasiswa Tiongkok, dan banyak kampus menambah kelas bahasa Mandarin wajib serta mata kuliah tentang Tiongkok untuk mahasiswa internasional. Aturan SKS dan tanggal ditetapkan tiap kampus: cek pengumuman bagian akademik.',
            },
            example: say(['请问', '，', '这', '个', '课', '一定', '要', '上', '吗', '？'], 'Excuse me, is this class compulsory?', 'Permisi, kelas ini wajib?'),
          },
        },
      ],
    },
    {
      id: 'study-arrive-courses-l3',
      title: { en: 'Pick a class', id: 'Memilih kelas' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: say(['你', '选', '课', '了', '吗', '？', '今天', '晚上', '八', '点', '开始', '。'], "Have you chosen your classes? Selection opens at eight tonight.", 'Sudah pilih mata kuliah? Mulai jam delapan malam ini.'),
          options: [
            {
              reply: say(['不', '急', '，', '下', '个', '星期', '再', '选', '。'], "No rush, I'll choose next week.", 'Tidak buru-buru, minggu depan saja.'),
              reaction: say(['下', '个', '星期', '好', '课', '都', '满', '了', '！'], 'By next week all the good classes will be full!', 'Minggu depan kelas yang bagus sudah penuh semua!'),
            },
            { reply: say(['还', '没有', '。', '你', '觉得', '哪个', '课', '比较', '好', '？'], 'Not yet. Which class do you think is better?', 'Belum. Menurutmu kelas mana yang lebih bagus?') },
            {
              reply: say(['我', '不', '想', '上', '课', '。'], "I don't want to go to classes.", 'Saya tidak mau kuliah.'),
              reaction: say(['你', '来', '中国', '不', '就', '是', '来', '上', '课', '的', '吗', '？'], "Didn't you come to China to study?", 'Bukannya kamu ke Tiongkok untuk kuliah?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['中国', '文化', '很', '有意思', '，', '老师', '讲', '得', '也', '很', '清楚', '。'], 'Chinese culture is really interesting, and the teacher explains clearly.', 'Budaya Tiongkok seru, dosennya juga menjelaskan dengan jelas.'),
          options: [
            say(['我', '的', '室友', '是', '穆斯林', '。'], 'My roommate is Muslim.', 'Teman sekamar saya Muslim.'),
            say(['那', '我', '就', '选', '这', '个', '，', '谢谢', '学姐', '！'], "Then I'll choose that one. Thanks!", 'Kalau begitu saya pilih itu, terima kasih, Kak!'),
            say(['中国', '很', '大', '。'], 'China is very big.', 'Tiongkok sangat besar.'),
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['里兹基', '，', '课', '表', '看', '了', '吗', '？', '有', '问题', '吗', '？'], 'Rizky, have you looked at your timetable? Any questions?', 'Rizky, sudah lihat jadwal? Ada pertanyaan?'),
          options: [
            {
              reply: say(['课', '表', '很', '好', '看', '。'], 'The timetable looks nice.', 'Jadwalnya bagus dilihat.'),
              reaction: say(['好', '看', '？', '我', '是', '问', '你', '课', '有', '没有', '问题', '。'], 'Looks nice? I mean, any problems with your classes?', 'Bagus dilihat? Maksud saya, ada masalah dengan kuliahnya?'),
            },
            {
              reply: say(['我', '想', '换', '一', '个', '专业', '。'], 'I want to change my major.', 'Saya mau ganti jurusan.'),
              reaction: say(['才', '第', '一', '个', '星期', '，', '先', '上', '几', '次', '课', '看', '一下', '吧', '。'], "It's only the first week. Go to a few classes first and see.", 'Baru minggu pertama. Ikuti beberapa kali kuliah dulu.'),
            },
            { reply: say(['周老师', '，', '中文', '课', '一定', '要', '上', '吗', '？', '我', '的', '中文', '已经', '不', '错', '了', '。'], 'Ms Zhou, is Chinese class compulsory? My Chinese is already quite good.', 'Bu Zhou, kelas Mandarin wajib? Bahasa Mandarin saya sudah lumayan.') },
          ],
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Advisor,
          audio: say(
            ['中文', '课', '一定', '要', '上', '。', '专业', '课', '都', '是', '中文', '讲', '的', '，', '你', '的', '中文', '越', '好', '，', '专业', '课', '越', '容易', '。'],
            'Chinese class is compulsory. All major classes are taught in Chinese: the better your Chinese, the easier they get.',
            'Kelas Mandarin wajib. Semua kuliah jurusan diajarkan dalam bahasa Mandarin: makin bagus Mandarinmu, makin mudah kuliahnya.',
          ),
          question: { en: 'What does Ms Zhou say?', id: 'Apa kata Bu Zhou?' },
          options: [
            { en: 'Chinese class is optional for good students', id: 'Kelas Mandarin opsional untuk mahasiswa pintar' },
            { en: 'Chinese class is compulsory and helps with major classes', id: 'Kelas Mandarin wajib dan membantu kuliah jurusan' },
            { en: 'Major classes are taught in English', id: 'Kuliah jurusan diajarkan dalam bahasa Inggris' },
          ],
          answer: 1,
        },
        { kind: K.Speak, sentence: say(['请问', '，', '这', '个', '课', '一定', '要', '上', '吗', '？'], 'Excuse me, is this class compulsory?', 'Permisi, kelas ini wajib?') },
      ],
    },
    {
      id: 'study-arrive-courses-l4',
      title: { en: 'Challenge: selection night', id: 'Tantangan: malam pemilihan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PICKER,
          question: say(['选', '课', '的', '最后', '一', '天', '是', '几', '号', '？'], 'What is the last day for course selection?', 'Hari terakhir pemilihan tanggal berapa?'),
          answer: 3,
        },
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(['里兹基', '！', '中国', '文化', '已经', '满', '了', '，', '你', '选', '上', '了', '吗', '？'], 'Rizky! Chinese culture is already full. Did you get in?', 'Rizky! Budaya Tiongkok sudah penuh. Kamu dapat?'),
          options: [
            { reply: say(['选', '上', '了', '！', '学姐', '让', '我', '早', '一点儿', '选', '。', '你', '呢', '？'], "I got in! Lin Xiao told me to choose early. What about you?", 'Dapat! Kak Lin Xiao menyuruh saya memilih lebih awal. Kamu?') },
            {
              reply: say(['满', '了', '很', '好', '。'], "Full is good.", 'Penuh itu bagus.'),
              reaction: say(['什么', '？', '满', '了', '就', '选', '不', '了', '了', '啊', '。'], "What? If it's full, you can't get in.", 'Apa? Kalau penuh tidak bisa dipilih.'),
            },
            {
              reply: say(['我', '星期', '一', '有', '数学', '。'], 'I have maths on Monday.', 'Hari Senin saya ada matematika.'),
              reaction: say(['我', '知道', '。', '可是', '中国', '文化', '你', '选', '上', '了', '吗', '？'], "I know. But did you get into Chinese culture?", 'Aku tahu. Tapi Budaya Tiongkok kamu dapat atau tidak?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Ayu,
          prompt: say(['我', '没有', '选', '上', '，', '怎么', '办', '？'], "I didn't get in. What should I do?", 'Aku tidak dapat. Bagaimana?'),
          options: [
            say(['中国', '历史', '还', '有', '很', '多', '人', '能', '选', '，', '你', '看', '一下', '这', '个', '吧', '。'], 'Chinese history still has lots of places. Have a look at that one.', 'Sejarah Tiongkok masih banyak tempat, coba lihat itu.'),
            say(['你', '的', '护照', '呢', '？'], "Where's your passport?", 'Paspormu mana?'),
            say(['我', '也', '是', '经济', '专业', '的', '。'], "I'm an economics major too.", 'Saya juga jurusan ekonomi.'),
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: TIMETABLE,
          question: say(['星期', '一', '上午', '是', '什么', '课', '？'], 'What class is on Monday morning?', 'Senin pagi kuliah apa?'),
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['好', '课', '人', '很', '快', '就', '满', '了', '，', '要', '早', '一点儿', '选', '。'], 'Good classes fill up fast, so choose early.', 'Kelas bagus cepat penuh, jadi pilih lebih awal.'),
          distractors: ['专业', '课程'],
        },
        { kind: K.Speak, sentence: say(['专业', '课', '都', '是', '中文', '讲', '的', '，', '我', '要', '好好', '学', '中文', '。'], "All major classes are taught in Chinese, so I'll study Chinese hard.", 'Semua kuliah jurusan dalam bahasa Mandarin, jadi saya akan belajar Mandarin dengan sungguh-sungguh.') },
      ],
    },
  ],
};
