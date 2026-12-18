import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** GUIDE is the course guide of Rina's master's programme, the unit's main reading text. */
const GUIDE: Passage = {
  title: { en: 'Course guide: journalism (master’s)', id: 'Panduan kuliah: jurnalistik (S2)' },
  lines: [
    {
      sentence: say(
        ['新闻', '专业', '的', '研究生', '课程', '分为', '必修', '课', '和', '选修', '课', '两', '部分', '。'],
        'The journalism master’s programme has two parts: compulsory and elective courses.',
        'Program S2 jurnalistik terdiri dari dua bagian: mata kuliah wajib dan pilihan.',
      ),
    },
    {
      sentence: say(
        [
          '第',
          '一',
          '学期',
          '学院',
          '开设',
          '五',
          '门',
          '必修',
          '课',
          '，',
          '帮助',
          '大家',
          '打',
          '好',
          '理论',
          '基础',
          '，',
          '建立',
          '完整',
          '的',
          '知识',
          '体系',
          '。',
        ],
        'In the first term the school offers five compulsory courses to build a solid base in theory and a complete system of knowledge.',
        'Semester pertama fakultas membuka lima mata kuliah wajib untuk membangun dasar teori dan sistem pengetahuan yang utuh.',
      ),
    },
    {
      sentence: say(
        ['选修', '课', '的', '范围', '比较', '广', '，', '学生', '可以', '根据', '自己', '的', '兴趣', '选择', '。'],
        'Electives cover a wide range, and students can choose by interest.',
        'Mata kuliah pilihan cakupannya luas, mahasiswa bisa memilih sesuai minat.',
      ),
    },
    {
      sentence: say(
        ['本', '专业', '的', '课', '大都', '采用', '讨论', '式', '的', '教学', '方式', '。'],
        'Most courses in this programme are taught through discussion.',
        'Sebagian besar mata kuliah di program ini diajarkan dengan cara diskusi.',
      ),
    },
    {
      sentence: say(
        ['上课', '以前', '，', '学生', '要', '阅读', '老师', '指定', '的', '文章', '和', '资料', '。'],
        'Before class, students read the articles and materials set by the teacher.',
        'Sebelum kuliah, mahasiswa membaca artikel dan bahan yang ditentukan dosen.',
      ),
    },
    {
      sentence: say(
        [
          '课',
          '上',
          '大家',
          '分为',
          '几',
          '个',
          '小组',
          '，',
          '一同',
          '讨论',
          '一',
          '个',
          '问题',
          '，',
          '再',
          '由',
          '每',
          '个',
          '小组',
          '派',
          '一',
          '个人',
          '发言',
          '。',
        ],
        'In class everyone splits into groups to discuss a question together, then each group sends one person to speak.',
        'Di kelas semua dibagi menjadi beberapa kelompok untuk mendiskusikan satu soal bersama, lalu tiap kelompok mengutus satu orang untuk berbicara.',
      ),
    },
    {
      sentence: say(
        [
          '老师',
          '会',
          '及时',
          '纠正',
          '大家',
          '理解',
          '上',
          '的',
          '错误',
          '，',
          '并',
          '指出',
          '每',
          '个',
          '问题',
          '的',
          '难点',
          '。',
        ],
        'The teacher corrects misunderstandings straight away and points out what is hard in each question.',
        'Dosen segera membetulkan kesalahan pemahaman dan menunjukkan bagian sulit tiap soal.',
      ),
    },
    {
      sentence: say(
        ['这', '种', '方式', '能', '激发', '学生', '的', '积极', '性', '，', '让', '大家', '主动', '思考', '。'],
        'This approach sparks students’ enthusiasm and makes everyone think for themselves.',
        'Cara ini membangkitkan semangat mahasiswa dan membuat semua berpikir aktif.',
      ),
    },
    {
      sentence: say(
        [
          '研究生',
          '的',
          '学习',
          '非常',
          '需要',
          '自律',
          '，',
          '每',
          '天',
          '都',
          '要',
          '专注',
          '地',
          '读书',
          '和',
          '写作',
          '。',
        ],
        'Postgraduate study takes a lot of self-discipline: read and write with focus every day.',
        'Belajar di S2 sangat butuh disiplin diri: setiap hari membaca dan menulis dengan fokus.',
      ),
    },
    {
      sentence: say(
        ['如果', '因为', '生病', '没有', '上课', '，', '要', '尽快', '把', '笔记', '补', '上', '。'],
        'If you miss a class through illness, make up your notes as soon as possible.',
        'Kalau tidak masuk kuliah karena sakit, segera lengkapi catatanmu.',
      ),
    },
    {
      sentence: say(
        [
          '每',
          '学期',
          '末',
          '，',
          '学院',
          '会',
          '安排',
          '考试',
          '，',
          '帮助',
          '大家',
          '巩固',
          '学',
          '过_guo',
          '的',
          '知识',
          '。',
        ],
        'At the end of each term the school sets exams to help consolidate what you have learned.',
        'Setiap akhir semester fakultas mengadakan ujian untuk memantapkan ilmu yang sudah dipelajari.',
      ),
    },
    {
      sentence: say(
        [
          '做',
          '学问',
          '不',
          '能',
          '只_zhi',
          '靠',
          '聪明',
          '，',
          '要',
          '下功夫',
          '，',
          '才',
          '能',
          '真正',
          '入门',
          '。',
        ],
        'Scholarship takes more than brains: only real effort gets you through the door.',
        'Menekuni ilmu tidak cukup hanya pintar; harus berusaha keras agar benar-benar menguasai dasarnya.',
      ),
    },
  ],
};

/** FIRSTWEEK is Rina telling Li Ming about her first week of classes, the listening dialogue. */
const FIRSTWEEK: Passage = {
  title: { en: 'After the first week', id: 'Setelah minggu pertama' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '研究生', '的', '课', '怎么样', '？'],
        'Rina, how are your master’s classes?',
        'Rina, bagaimana kuliah S2-mu?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '挺',
          '有意思',
          '的',
          '，',
          '就是',
          '要',
          '读',
          '的',
          '东西',
          '净',
          '是',
          '理论',
          '，',
          '有点儿',
          '枯燥',
          '。',
        ],
        'Pretty interesting, but the reading is nothing but theory, a bit dry.',
        'Cukup menarik, cuma bacaannya melulu teori, agak membosankan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '刚',
          '开始',
          '都',
          '这样',
          '，',
          '入门',
          '以后',
          '就',
          '好',
          '了',
          '。',
          '你',
          '选',
          '了',
          '几',
          '门',
          '课',
          '？',
        ],
        'It’s always like that at first; it gets better once you’re in. How many courses did you pick?',
        'Awalnya memang begitu, nanti setelah paham dasarnya jadi lebih baik. Kamu ambil berapa mata kuliah?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['五', '门', '必修', '课', '，', '我', '还', '选修', '了', '一', '门', '摄影', '课', '。'],
        'Five compulsory ones, and I’m taking photography as an elective.',
        'Lima mata kuliah wajib, dan aku juga mengambil fotografi sebagai pilihan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['你们', '班', '的', '同学', '都', '是', '学', '新闻', '的', '吗', '？'],
        'Is everyone in your class from journalism?',
        'Teman sekelasmu semua dari jurusan jurnalistik?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['大都', '是', '，', '也', '有', '几', '个', '以前', '是', '学', '历史', '的', '。'],
        'Mostly, but a few studied history before.',
        'Sebagian besar, tapi ada beberapa yang dulu belajar sejarah.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['上课', '的', '时候', '老师', '讲', '得', '多', '吗', '？'],
        'Does the teacher talk a lot in class?',
        'Waktu kuliah, dosennya banyak bicara?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '不',
          '多',
          '，',
          '大家',
          '分为',
          '小组',
          '一同',
          '讨论',
          '，',
          '老师',
          '再',
          '纠正',
          '我们',
          '的',
          '错误',
          '。',
        ],
        'Not much. We discuss together in groups, then the teacher corrects our mistakes.',
        'Tidak banyak. Kami berdiskusi bersama dalam kelompok, lalu dosen membetulkan kesalahan kami.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['这样', '上课', '能', '让', '人', '更', '专注', '。', '你', '可', '要', '多', '下功夫', '啊', '！'],
        'That keeps you more focused. You’d better put in the effort!',
        'Cara itu bikin lebih fokus. Kamu harus berusaha keras, ya!',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['放心', '吧', '，', '我', '一定', '会', '用功', '的', '。'],
        'Don’t worry, I’ll work hard.',
        'Tenang saja, aku pasti rajin belajar.',
      ),
    },
  ],
};

/** NEWTERM is the short story learners retell aloud. */
const NEWTERM: Passage = {
  title: { en: 'Rina’s new term', id: 'Semester baru Rina' },
  lines: [
    {
      sentence: say(
        ['丽娜', '开始', '读', '研究生', '了', '。'],
        'Rina has started her master’s.',
        'Rina mulai kuliah S2.',
      ),
    },
    {
      sentence: say(
        ['第', '一', '学期', '，', '学院', '开设', '了', '五', '门', '必修', '课', '。'],
        'In the first term the school offers five compulsory courses.',
        'Semester pertama fakultas membuka lima mata kuliah wajib.',
      ),
    },
    {
      sentence: say(
        ['她', '还', '选修', '了', '一', '门', '摄影', '课', '。'],
        'She also takes photography as an elective.',
        'Dia juga mengambil fotografi sebagai mata kuliah pilihan.',
      ),
    },
    {
      sentence: say(
        ['上课', '的', '时候', '，', '大家', '分为', '小组', '一同', '讨论', '。'],
        'In class everyone discusses together in groups.',
        'Di kelas semua berdiskusi bersama dalam kelompok.',
      ),
    },
    {
      sentence: say(
        ['她', '觉得', '想', '要', '入门', '，', '就', '得_dei', '多', '下功夫', '。'],
        'She feels that to get started properly, she must put in more effort.',
        'Dia merasa agar menguasai dasarnya, dia harus lebih berusaha keras.',
      ),
    },
  ],
};

/**
 * HSK6_UNIT2 follows Rina into her first weeks of master's classes: compulsory
 * and elective courses, group discussion and heavy reading. It uses 2025 levels
 * 1–5 plus HSK 6 units 1–2 words only.
 * Grammar: 〔六级 411〕 suffixes —化、—式、—性 and 〔六级 416〕 净、一同、大都. All text is original.
 */
export const HSK6_UNIT2: Unit = {
  id: 'hsk6-u2',
  level: 6,
  title: { en: 'Postgraduate classes', id: 'Kuliah pascasarjana' },
  scene: {
    en: 'Rina starts her master’s courses: discussion, reading and self-discipline',
    id: 'Rina mulai kuliah S2: diskusi, membaca dan disiplin diri',
  },
  goal: {
    en: 'I can talk about choosing postgraduate courses, study habits and class discussion.',
    id: 'Saya bisa membicarakan pemilihan mata kuliah pascasarjana, kebiasaan belajar, dan diskusi kelas.',
  },
  emblem: '学问',
  lessons: [
    {
      id: 'hsk6-u2-l1',
      title: { en: 'Picking courses', id: 'Memilih mata kuliah' },
      teaches: ['开设', '必修', '选修', '科', '学会', '入门'],
      exercises: [
        {
          kind: K.NewWord,
          word: '开设',
          example: say(
            ['学院', '今年', '开设', '了', '一', '门', '新', '课', '。'],
            'The school is offering a new course this year.',
            'Tahun ini fakultas membuka satu mata kuliah baru.',
          ),
          collocations: [say(['开设', '课程'], 'offer a course', 'membuka mata kuliah')],
        },
        {
          kind: K.NewWord,
          word: '必修',
          example: say(
            ['这', '门', '课', '是', '必修', '的', '，', '每', '个', '学生', '都', '要', '上', '。'],
            'This course is compulsory; every student must take it.',
            'Mata kuliah ini wajib, setiap mahasiswa harus ikut.',
          ),
          collocations: [say(['必修', '课'], 'compulsory course', 'mata kuliah wajib')],
        },
        {
          kind: K.NewWord,
          word: '选修',
          example: say(
            ['她', '选修', '了', '一', '门', '摄影', '课', '。'],
            'She took a photography course as an elective.',
            'Dia mengambil kelas fotografi sebagai mata kuliah pilihan.',
          ),
        },
        { kind: K.Listen, word: '选修', options: ['选修', '选择', '学校'] },
        { kind: K.ChooseMeaning, word: '必修', options: ['必修', '选修', '开设'] },
        {
          kind: K.NewWord,
          word: '科',
          example: say(
            [
              '这',
              '学期',
              '一共',
              '有',
              '五',
              '科',
              '考试',
              '，',
              '最',
              '难',
              '的',
              '一',
              '科',
              '是',
              '新闻',
              '理论',
              '。',
            ],
            'There are five subject exams this term; the hardest is news theory.',
            'Semester ini ada ujian lima mata pelajaran; yang tersulit teori berita.',
          ),
        },
        {
          kind: K.NewWord,
          word: '学会',
          example: say(
            ['在', '这', '门', '课', '上', '，', '她', '学会', '了', '怎么', '采访', '。'],
            'In this course she learned how to interview.',
            'Di mata kuliah ini dia belajar cara mewawancarai.',
          ),
        },
        {
          kind: K.NewWord,
          word: '入门',
          example: say(
            ['这', '是', '一', '门', '入门', '课', '，', '适合', '刚', '开始', '学习', '的', '人', '。'],
            'This is an introductory course for beginners.',
            'Ini mata kuliah pengantar, cocok untuk yang baru mulai.',
          ),
          collocations: [say(['入门', '课'], 'introductory course', 'mata kuliah pengantar')],
        },
        { kind: K.Listen, word: '入门', options: ['入门', '如果', '任务'] },
        { kind: K.ChooseMeaning, word: '学会', options: ['学会', '学期', '开设'] },
        {
          kind: K.Collocate,
          pairs: [
            ['开设', '课程'],
            ['选修', '摄影'],
            ['学会', '采访'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['学院', '今年', '开设', '了', '五', '门', '必修', '课', '。'],
            'The school offers five compulsory courses this year.',
            'Tahun ini fakultas membuka lima mata kuliah wajib.',
          ),
          distractors: ['选修', '入门'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '选修', '了', '一', '门', '新闻', '摄影', '课', '。'],
            'She took a news photography elective.',
            'Dia mengambil mata kuliah pilihan fotografi berita.',
          ),
          distractors: ['必修', '学会'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这', '学期', '你', '选修', '了', '什么', '课', '？'],
            'What electives are you taking this term?',
            'Semester ini kamu ambil mata kuliah pilihan apa?',
          ),
          options: [
            say(
              ['我', '选修', '了', '一', '门', '摄影', '课', '。'],
              'I’m taking photography.',
              'Aku ambil fotografi.',
            ),
            say(
              ['我', '今天', '没有', '吃', '早饭', '。'],
              'I didn’t have breakfast today.',
              'Hari ini aku tidak sarapan.',
            ),
            say(
              ['图书馆', '八', '点', '开', '门', '。'],
              'The library opens at eight.',
              'Perpustakaan buka jam delapan.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['开设', '必修', '入门', '科'] },
      ],
    },
    {
      id: 'hsk6-u2-l2',
      title: { en: 'Building knowledge', id: 'Membangun pengetahuan' },
      teaches: ['体系', '学问', '难点', '巩固', '补', '纠正'],
      exercises: [
        {
          kind: K.NewWord,
          word: '体系',
          example: say(
            ['必修', '课', '帮助', '学生', '建立', '完整', '的', '知识', '体系', '。'],
            'Compulsory courses help students build a complete system of knowledge.',
            'Mata kuliah wajib membantu mahasiswa membangun sistem pengetahuan yang utuh.',
          ),
          collocations: [say(['知识', '体系'], 'body of knowledge', 'sistem pengetahuan')],
        },
        {
          kind: K.NewWord,
          word: '学问',
          example: say(
            ['王', '老师', '常', '说', '，', '做', '学问', '要', '有', '耐心', '。'],
            'Teacher Wang always says scholarship takes patience.',
            'Guru Wang sering bilang, menekuni ilmu butuh kesabaran.',
          ),
          collocations: [say(['做', '学问'], 'pursue scholarship', 'menekuni ilmu')],
        },
        { kind: K.ChooseMeaning, word: '体系', options: ['体系', '学问', '经验'] },
        {
          kind: K.NewWord,
          word: '难点',
          example: say(
            ['老师', '先', '讲', '这', '一', '课', '的', '难点', '。'],
            'The teacher first explains the hard parts of this lesson.',
            'Dosen lebih dulu menjelaskan bagian sulit pelajaran ini.',
          ),
        },
        { kind: K.Listen, word: '难点', options: ['难点', '南方', '男人'] },
        {
          kind: K.NewWord,
          word: '巩固',
          example: say(
            ['多', '做', '练习', '可以', '巩固', '学', '过_guo', '的', '知识', '。'],
            'Doing more exercises consolidates what you have learned.',
            'Banyak latihan bisa memantapkan ilmu yang sudah dipelajari.',
          ),
          collocations: [say(['巩固', '知识'], 'consolidate knowledge', 'memantapkan pengetahuan')],
        },
        {
          kind: K.NewWord,
          word: '补',
          example: say(
            ['上', '星期', '她', '病', '了', '，', '今天', '要', '把', '笔记', '补', '上', '。'],
            'She was ill last week, so today she has to make up her notes.',
            'Minggu lalu dia sakit, hari ini harus melengkapi catatannya.',
          ),
        },
        { kind: K.Listen, word: '巩固', options: ['巩固', '故事', '公司'] },
        {
          kind: K.NewWord,
          word: '纠正',
          example: say(
            ['老师', '耐心', '地', '纠正', '她', '的', '发音', '。'],
            'The teacher patiently corrects her pronunciation.',
            'Dosen dengan sabar membetulkan pelafalannya.',
          ),
          collocations: [say(['纠正', '错误'], 'correct a mistake', 'membetulkan kesalahan')],
        },
        { kind: K.ChooseMeaning, word: '纠正', options: ['纠正', '巩固', '补'] },
        {
          kind: K.Collocate,
          pairs: [
            ['巩固', '知识'],
            ['纠正', '错误'],
            ['做', '学问'],
            ['补', '笔记'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '及时', '纠正', '了', '我', '的', '错误', '。'],
            'The teacher corrected my mistake straight away.',
            'Dosen segera membetulkan kesalahanku.',
          ),
          distractors: ['补', '难点'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['复习', '可以', '帮助', '我们', '巩固', '知识', '。'],
            'Revision helps us consolidate knowledge.',
            'Mengulang pelajaran membantu kita memantapkan pengetahuan.',
          ),
          distractors: ['体系', '学问'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '一', '课', '的', '难点', '是', '什么', '？'],
            'What’s the hard part of this lesson?',
            'Apa bagian sulit pelajaran ini?',
          ),
          options: [
            say(
              ['我', '昨天', '去', '过_guo', '超市', '。'],
              'I went to the supermarket yesterday.',
              'Kemarin aku ke supermarket.',
            ),
            say(
              ['理论', '比较', '多', '，', '不', '太', '好', '理解', '。'],
              'There’s a lot of theory; it’s not easy to follow.',
              'Teorinya banyak, agak sulit dipahami.',
            ),
            say(['他', '是', '我', '的', '同学', '。'], 'He’s my classmate.', 'Dia teman sekelasku.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['体系', '学问', '难点', '补'] },
      ],
    },
    {
      id: 'hsk6-u2-l3',
      title: { en: 'Good study habits', id: 'Kebiasaan belajar yang baik' },
      teaches: ['用功', '好学', '下功夫', '专注', '自律', '枯燥', '激发'],
      exercises: [
        {
          kind: K.NewWord,
          word: '用功',
          example: say(
            ['她', '学习', '很', '用功', '，', '每', '天', '都', '去', '图书馆', '。'],
            'She works hard and goes to the library every day.',
            'Dia rajin belajar dan setiap hari ke perpustakaan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '好学',
          example: say(
            ['李明', '说', '丽娜', '是', '一', '个', '好学', '的', '人', '。'],
            'Li Ming says Rina is eager to learn.',
            'Li Ming bilang Rina orang yang haus ilmu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '下功夫',
          example: say(
            ['想', '写', '好', '文章', '，', '就', '得_dei', '下功夫', '。'],
            'To write good articles you have to put in the effort.',
            'Kalau mau menulis artikel yang bagus, harus berusaha keras.',
          ),
        },
        { kind: K.ChooseMeaning, word: '好学', options: ['好学', '聪明', '安静'] },
        {
          kind: K.NewWord,
          word: '专注',
          example: say(
            ['看', '书', '的', '时候', '她', '非常', '专注', '。'],
            'She is very focused when she reads.',
            'Dia sangat fokus saat membaca.',
          ),
        },
        { kind: K.Listen, word: '专注', options: ['专注', '专业', '注意'] },
        {
          kind: K.NewWord,
          word: '自律',
          example: say(
            ['读', '研究生', '需要', '很', '强', '的', '自律', '。'],
            'A master’s needs strong self-discipline.',
            'Kuliah S2 butuh disiplin diri yang kuat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '枯燥',
          example: say(
            ['有的', '理论', '课', '很', '枯燥', '，', '可是', '很', '重要', '。'],
            'Some theory classes are dull, but they matter.',
            'Beberapa kuliah teori membosankan, tapi penting.',
          ),
        },
        { kind: K.Listen, word: '枯燥', options: ['枯燥', '辛苦', '可靠'] },
        {
          kind: K.NewWord,
          word: '激发',
          example: say(
            ['好', '老师', '能', '激发', '学生', '的', '兴趣', '。'],
            'A good teacher can spark students’ interest.',
            'Guru yang baik bisa membangkitkan minat siswa.',
          ),
          collocations: [say(['激发', '兴趣'], 'spark interest', 'membangkitkan minat')],
        },
        { kind: K.ChooseMeaning, word: '枯燥', options: ['枯燥', '专注', '用功'] },
        {
          kind: K.Contrast,
          words: ['用功', '努力'],
          note: {
            en: '用功 is used for study only: 学习很用功. 努力 works for anything and can come before a verb: 努力工作, 努力学习.',
            id: '用功 hanya untuk belajar: 学习很用功. 努力 bisa untuk apa saja dan bisa di depan kata kerja: 努力工作, 努力学习.',
          },
          sentence: say(
            ['他', '工作', '很', '努力', '，', '常常', '加班', '。'],
            'He works very hard and often does overtime.',
            'Dia bekerja keras dan sering lembur.',
          ),
        },
        {
          kind: K.Collocate,
          pairs: [
            ['激发', '兴趣'],
            ['下', '功夫'],
            ['学习', '用功'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['学', '好', '一', '门', '语言', '要', '下功夫', '。'],
            'Learning a language well takes real effort.',
            'Belajar bahasa dengan baik butuh usaha keras.',
          ),
          distractors: ['枯燥', '自律'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这个', '故事', '激发', '了', '孩子', '们', '的', '兴趣', '。'],
            'The story sparked the children’s interest.',
            'Cerita itu membangkitkan minat anak-anak.',
          ),
          distractors: ['专注', '好学'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '怎么', '能', '每', '天', '学习', '这么', '长', '时间', '？'],
            'How can you study so long every day?',
            'Bagaimana kamu bisa belajar selama itu setiap hari?',
          ),
          options: [
            say(
              ['我', '比较', '自律', '，', '学习', '的', '时候', '把', '手机', '关', '了', '。'],
              'I’m fairly disciplined. I turn my phone off when I study.',
              'Aku cukup disiplin, ponselku kumatikan saat belajar.',
            ),
            say(['我', '很', '喜欢', '吃', '水果', '。'], 'I like fruit a lot.', 'Aku suka buah.'),
            say(
              ['我', '家', '离', '学校', '很', '远', '。'],
              'My home is far from the school.',
              'Rumahku jauh dari kampus.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['用功', '下功夫', '自律', '激发'] },
      ],
    },
    {
      id: 'hsk6-u2-l4',
      title: { en: 'Classmates and class life', id: 'Teman sekelas dan suasana kelas' },
      teaches: ['一同', '大都', '净', '天才', '文具', '学员'],
      exercises: [
        {
          kind: K.NewWord,
          word: '一同',
          example: say(
            ['下课', '以后', '，', '同学', '们', '一同', '去', '吃', '饭', '。'],
            'After class the classmates go to eat together.',
            'Setelah kuliah, teman-teman sekelas makan bersama.',
          ),
        },
        {
          kind: K.NewWord,
          word: '大都',
          example: say(
            ['班', '里', '的', '同学', '大都', '是', '学', '新闻', '的', '。'],
            'Most of the class studied journalism.',
            'Teman sekelas sebagian besar dari jurusan jurnalistik.',
          ),
        },
        { kind: K.Listen, word: '大都', options: ['大都', '大多', '大家'] },
        {
          kind: K.NewWord,
          word: '净',
          example: say(
            ['她', '的', '书架', '上', '净', '是', '新闻', '方面', '的', '书', '。'],
            'Her bookshelf holds nothing but books on journalism.',
            'Rak bukunya melulu berisi buku jurnalistik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '天才',
          example: say(
            ['他', '不', '是', '天才', '，', '他', '的', '成绩', '是', '靠', '用功', '得', '来', '的', '。'],
            'He isn’t a genius; his results come from hard work.',
            'Dia bukan jenius; nilainya hasil kerja keras.',
          ),
        },
        { kind: K.Listen, word: '天才', options: ['天才', '天气', '刚才'] },
        {
          kind: K.NewWord,
          word: '文具',
          example: say(
            ['开学', '前', '，', '她', '买', '了', '一些', '文具', '。'],
            'Before term started she bought some stationery.',
            'Sebelum kuliah mulai, dia membeli alat tulis.',
          ),
        },
        { kind: K.ChooseMeaning, word: '文具', options: ['文具', '文化', '词典'] },
        {
          kind: K.NewWord,
          word: '学员',
          example: say(
            ['这个', '写作', '班', '有', '二', '十', '名', '学员', '。'],
            'This writing class has twenty members.',
            'Kelas menulis ini punya dua puluh peserta.',
          ),
        },
        { kind: K.ChooseMeaning, word: '学员', options: ['学员', '天才', '同事'] },
        {
          kind: K.Contrast,
          words: ['一同', '一起'],
          note: {
            en: '一同 is the formal, written partner of 一起 and only goes before a verb: 一同出发. 一起 also works after 在: 我们在一起.',
            id: '一同 versi formal dari 一起 dan hanya di depan kata kerja: 一同出发. 一起 juga bisa setelah 在: 我们在一起.',
          },
          sentence: say(
            ['周末', '我们', '一起', '去', '爬', '山', '吧', '。'],
            'Let’s go hiking together at the weekend.',
            'Akhir pekan ayo kita mendaki bersama.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['同学', '们', '一同', '讨论', '这个', '问题', '。'],
            'The classmates discuss the question together.',
            'Teman-teman sekelas mendiskusikan soal ini bersama.',
          ),
          distractors: ['大都', '净'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这些', '学员', '大都', '来自', '不同', '的', '国家', '。'],
            'Most of these course members come from different countries.',
            'Para peserta ini sebagian besar berasal dari negara yang berbeda.',
          ),
          distractors: ['一同', '天才'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '的', '书包', '里', '都', '有', '什么', '？'],
            'What’s in your schoolbag?',
            'Apa saja isi tasmu?',
          ),
          options: [
            say(['他', '去年', '毕业', '了', '。'], 'He graduated last year.', 'Dia lulus tahun lalu.'),
            say(['明天', '下雨', '。'], 'It will rain tomorrow.', 'Besok hujan.'),
            say(
              ['净', '是', '书', '和', '文具', '。'],
              'Nothing but books and stationery.',
              'Melulu buku dan alat tulis.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['一同', '大都', '天才', '文具'] },
      ],
    },
    {
      id: 'hsk6-u2-l5',
      title: { en: 'Reading: the course guide', id: 'Membaca: panduan kuliah' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: GUIDE },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔六级 411〕 Suffixes —化、—式、—性', id: '〔六级 411〕 Akhiran —化、—式、—性' },
            pattern: '名词 / 形容词 / 动词 + 化 / 式 / 性',
            rule: {
              en: 'These suffixes turn a word into a new term. —化 means “become, -ize” (现代化 modernise). —式 means “style, -type” (讨论式 discussion-style). —性 makes a quality noun, like “-ness, -ity” (积极性 enthusiasm, 重要性 importance). —型 (“type”) works the same way.',
              id: 'Akhiran ini membentuk istilah baru. —化 berarti “menjadi, -isasi” (现代化 modernisasi). —式 berarti “gaya, model” (讨论式 bergaya diskusi). —性 membentuk kata benda sifat, seperti “ke-…-an” (积极性 semangat, 重要性 kepentingan). —型 (“tipe”) juga sama.',
            },
            examples: [
              say(
                ['本', '专业', '的', '课', '大都', '采用', '讨论', '式', '的', '教学', '方式', '。'],
                'Most courses in this programme are taught through discussion.',
                'Sebagian besar mata kuliah di program ini diajarkan dengan cara diskusi.',
              ),
              say(
                ['这', '种', '方式', '能', '激发', '学生', '的', '积极', '性', '。'],
                'This approach sparks students’ enthusiasm.',
                'Cara ini membangkitkan semangat mahasiswa.',
              ),
              say(
                ['这', '座', '城市', '越', '来', '越', '现代化', '了', '。'],
                'This city is becoming more and more modern.',
                'Kota ini makin lama makin modern.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔六级 416〕 Scope adverbs 净、一同、大都',
              id: '〔六级 416〕 Kata keterangan cakupan 净、一同、大都',
            },
            pattern: '主语 + 净 / 一同 / 大都 + 动词',
            rule: {
              en: '净 means “nothing but, all” and often comes before 是 (净是理论). 一同 means “together” and is more formal than 一起. 大都 means “mostly, for the most part”. All three go before the verb.',
              id: '净 berarti “melulu, semuanya” dan sering di depan 是 (净是理论). 一同 berarti “bersama-sama”, lebih formal daripada 一起. 大都 berarti “sebagian besar”. Ketiganya diletakkan sebelum kata kerja.',
            },
            examples: [
              say(
                ['要', '读', '的', '东西', '净', '是', '理论', '，', '有点儿', '枯燥', '。'],
                'The reading is nothing but theory, a bit dry.',
                'Bacaannya melulu teori, agak membosankan.',
              ),
              say(
                ['大家', '分为', '几', '个', '小组', '，', '一同', '讨论', '一', '个', '问题', '。'],
                'Everyone splits into groups to discuss a question together.',
                'Semua dibagi menjadi kelompok untuk mendiskusikan satu soal bersama.',
              ),
              say(
                ['班', '里', '的', '同学', '大都', '是', '学', '新闻', '的', '。'],
                'Most of the class studied journalism.',
                'Teman sekelas sebagian besar dari jurusan jurnalistik.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: GUIDE,
          question: {
            prompt: say(
              ['第', '一', '学期', '的', '必修', '课', '有', '什么', '作用', '？'],
              'What are the first-term compulsory courses for?',
              'Apa gunanya mata kuliah wajib semester pertama?',
            ),
            options: [
              say(['教学', '生', '怎么', '拍照'], 'To teach photography', 'Mengajar fotografi'),
              say(['打', '好', '理论', '基础'], 'To build a base in theory', 'Membangun dasar teori'),
              say(['帮', '学生', '找', '工作'], 'To help students find jobs', 'Membantu mahasiswa mencari kerja'),
              say(['让', '学生', '多', '休息'], 'To let students rest more', 'Agar mahasiswa banyak istirahat'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: GUIDE,
          question: {
            prompt: say(
              ['这个', '专业', '的', '课', '大都', '怎么', '上', '？'],
              'How are most courses in this programme taught?',
              'Bagaimana sebagian besar mata kuliah program ini diajarkan?',
            ),
            options: [
              say(['老师', '一直', '讲'], 'The teacher lectures all the time', 'Dosen terus berceramah'),
              say(
                ['学生', '自己', '在', '家', '看', '书'],
                'Students read alone at home',
                'Mahasiswa membaca sendiri di rumah',
              ),
              say(['大家', '分为', '小组', '讨论'], 'Everyone discusses in groups', 'Semua berdiskusi dalam kelompok'),
              say(['每', '节', '课', '都', '考试'], 'There’s a test every class', 'Setiap kuliah ada ujian'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: GUIDE,
          question: {
            prompt: say(
              ['因为', '生病', '没有', '上课', '，', '应该', '怎么办', '？'],
              'What should you do if you miss class through illness?',
              'Apa yang harus dilakukan kalau tidak masuk karena sakit?',
            ),
            options: [
              say(['尽快', '把', '笔记', '补', '上'], 'Make up the notes soon', 'Segera melengkapi catatan'),
              say(['换', '一', '门', '选修', '课'], 'Switch to another elective', 'Ganti mata kuliah pilihan'),
              say(['请', '老师', '再', '讲', '一', '次'], 'Ask the teacher to teach it again', 'Minta dosen mengulang'),
              say(['等到', '学期', '末', '再说'], 'Wait until the end of term', 'Tunggu sampai akhir semester'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: GUIDE,
          question: {
            prompt: say(
              ['根据', '课程', '说明', '，', '做', '学问', '最', '需要', '什么', '？'],
              'According to the guide, what does scholarship need most?',
              'Menurut panduan, apa yang paling dibutuhkan untuk menekuni ilmu?',
            ),
            options: [
              say(['很', '多', '文具'], 'Lots of stationery', 'Banyak alat tulis'),
              say(['是', '一', '个', '天才'], 'Being a genius', 'Menjadi jenius'),
              say(['选', '很', '多', '门', '课'], 'Taking many courses', 'Mengambil banyak mata kuliah'),
              say(['愿意', '下功夫'], 'Being willing to put in effort', 'Mau berusaha keras'),
            ],
            answer: 3,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              [
                '第',
                '一',
                '学期',
                '学院',
                '开设',
                '五',
                '门',
                '必修',
                '课',
                '，',
                '帮助',
                '大家',
                '建立',
                '知识',
                '体系',
                '。',
              ],
              'In the first term the school offers five compulsory courses to build a system of knowledge.',
              'Semester pertama fakultas membuka lima mata kuliah wajib untuk membangun sistem pengetahuan.',
            ),
            say(
              ['老师', '会', '纠正', '大家', '的', '错误', '，', '考试', '能', '帮助', '大家', '巩固', '知识', '。'],
              'The teacher corrects mistakes, and exams help consolidate knowledge.',
              'Dosen membetulkan kesalahan, dan ujian membantu memantapkan pengetahuan.',
            ),
          ],
          gaps: [
            { line: 0, index: 4, options: ['开设', '选修', '补', '激发'] },
            { line: 0, index: 14, options: ['体系', '学员', '难点', '文具'] },
            { line: 1, index: 2, options: ['纠正', '巩固', '入门', '开设'] },
            { line: 1, index: 11, options: ['巩固', '纠正', '选修', '学会'] },
          ],
        },
      ],
    },
    {
      id: 'hsk6-u2-l6',
      title: { en: 'Listening: after the first week', id: 'Mendengar: setelah minggu pertama' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: FIRSTWEEK,
          question: {
            prompt: say(
              ['丽娜', '觉得', '要', '读', '的', '东西', '怎么样', '？'],
              'What does Rina think of the reading?',
              'Apa pendapat Rina tentang bacaannya?',
            ),
            options: [
              say(['太', '简单', '了'], 'Too easy', 'Terlalu mudah'),
              say(
                ['净', '是', '理论', '，', '有点儿', '枯燥'],
                'Nothing but theory, a bit dry',
                'Melulu teori, agak membosankan',
              ),
              say(
                ['都', '是', '小说', '，', '很', '有意思'],
                'All novels, very interesting',
                'Semuanya novel, sangat menarik',
              ),
              say(['太', '少', '了'], 'Too little', 'Terlalu sedikit'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: FIRSTWEEK,
          question: {
            prompt: say(
              ['丽娜', '选修', '了', '什么', '课', '？'],
              'Which elective did Rina pick?',
              'Mata kuliah pilihan apa yang diambil Rina?',
            ),
            options: [
              say(['历史', '课'], 'History', 'Sejarah'),
              say(['经济', '课'], 'Economics', 'Ekonomi'),
              say(['摄影', '课'], 'Photography', 'Fotografi'),
              say(['写作', '课'], 'Writing', 'Menulis'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: FIRSTWEEK,
          question: {
            prompt: say(
              ['丽娜', '班', '里', '的', '同学', '怎么样', '？'],
              'What about Rina’s classmates?',
              'Bagaimana teman sekelas Rina?',
            ),
            options: [
              say(['大都', '是', '学', '新闻', '的'], 'Most studied journalism', 'Sebagian besar dari jurnalistik'),
              say(['都', '是', '学', '历史', '的'], 'All studied history', 'Semua dari sejarah'),
              say(['都', '是', '外国', '人'], 'All are foreigners', 'Semua orang asing'),
              say(['只有', '五', '个人'], 'There are only five', 'Hanya lima orang'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['学院', '开设', '了', '五', '门', '必修', '课', '。'],
              'The school offered five compulsory courses.',
              'Fakultas membuka lima mata kuliah wajib.',
            ),
            say(
              ['丽娜', '又', '选修', '了', '一', '门', '摄影', '课', '。'],
              'Rina also picked photography as an elective.',
              'Rina juga mengambil fotografi sebagai pilihan.',
            ),
            say(
              ['上课', '以前', '，', '她', '阅读', '老师', '指定', '的', '文章', '。'],
              'Before class she read the set articles.',
              'Sebelum kuliah, dia membaca artikel yang ditentukan dosen.',
            ),
            say(
              ['课', '上', '，', '大家', '分为', '小组', '一同', '讨论', '。'],
              'In class everyone discussed together in groups.',
              'Di kelas semua berdiskusi bersama dalam kelompok.',
            ),
            say(
              ['学期', '末', '，', '大家', '参加', '考试', '巩固', '知识', '。'],
              'At the end of term everyone took exams to consolidate what they had learned.',
              'Di akhir semester semua ikut ujian untuk memantapkan pengetahuan.',
            ),
          ],
          hint: { en: 'Put Rina’s term in order.', id: 'Urutkan semester Rina.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['做', '学问', '要', '下功夫', '。'],
            'Scholarship takes real effort.',
            'Menekuni ilmu butuh usaha keras.',
          ),
        },
      ],
    },
    {
      id: 'hsk6-u2-l7',
      title: { en: 'Writing: how I study', id: 'Menulis: cara belajarku' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['丽娜', '开始', '读', '研究生', '了', '。'],
              'Rina has started her master’s.',
              'Rina mulai kuliah S2.',
            ),
            say(
              ['第', '一', '个', '星期', '，', '她', '发现', '要', '读', '的', '东西', '净', '是', '理论', '。'],
              'In the first week she found the reading was nothing but theory.',
              'Minggu pertama dia mendapati bacaannya melulu teori.',
            ),
            say(
              ['有的', '文章', '很', '枯燥', '，', '她', '常常', '读', '不', '下去', '。'],
              'Some articles were dull, and she often couldn’t keep reading.',
              'Beberapa artikel membosankan, dia sering tak sanggup melanjutkan.',
            ),
            say(
              ['后来', '，', '她', '每', '天', '学习', '的', '时候', '都', '把', '手机', '关', '了', '。'],
              'Later she switched her phone off every time she studied.',
              'Kemudian dia selalu mematikan ponsel saat belajar.',
            ),
            say(
              ['她', '越', '来', '越', '专注', '，', '也', '越', '来', '越', '自律', '。'],
              'She grew more focused and more disciplined.',
              'Dia makin fokus dan makin disiplin.',
            ),
            say(
              ['一', '个', '月', '以后', '，', '她', '觉得', '自己', '终于', '入门', '了', '。'],
              'A month later she felt she had finally got the hang of it.',
              'Sebulan kemudian dia merasa akhirnya menguasai dasarnya.',
            ),
          ],
          removed: [2, 4],
          extra: [
            say(
              ['她', '的', '家乡', '在', '雅加达', '，', '那里', '一', '年', '四季', '都', '很', '热', '。'],
              'Her hometown is Jakarta, hot all year round.',
              'Kampung halamannya Jakarta, panas sepanjang tahun.',
            ),
          ],
        },
        { kind: K.Retell, passage: NEWTERM, keywords: ['开设', '必修', '选修', '一同', '下功夫'] },
        {
          kind: K.Compose,
          word: '专注',
          model: say(
            [
              '学习',
              '的',
              '时候',
              '，',
              '我',
              '会',
              '把',
              '手机',
              '放',
              '在',
              '别的',
              '房间',
              '，',
              '这样',
              '更',
              '专注',
              '。',
            ],
            'When I study I leave my phone in another room so I can focus.',
            'Saat belajar aku menaruh ponsel di ruangan lain agar lebih fokus.',
          ),
          minChars: 10,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write about a course you are taking or once took: how was it taught, what was hard, and how did you study? Write at least 150 characters.',
            id: 'Tulis tentang mata kuliah atau kursus yang sedang atau pernah kamu ikuti: bagaimana cara mengajarnya, apa yang sulit, dan bagaimana caramu belajar? Tulis minimal 150 karakter.',
          },
          minChars: 150,
          targets: ['专注', '巩固', '下功夫'],
          checklist: [
            {
              en: 'I said what the course was and how it was taught.',
              id: 'Aku menyebutkan mata kuliahnya dan cara mengajarnya.',
            },
            { en: 'I described the hard parts (难点).', id: 'Aku menceritakan bagian yang sulit (难点).' },
            { en: 'I explained how I studied.', id: 'Aku menjelaskan cara belajarku.' },
            { en: 'I used 净, 一同 or 大都.', id: 'Aku memakai 净, 一同 atau 大都.' },
          ],
          model: [
            say(
              [
                '去年',
                '我',
                '选修',
                '了',
                '一',
                '门',
                '写作',
                '课',
                '，',
                '班',
                '里',
                '的',
                '学员',
                '大都',
                '是',
                '刚',
                '开始',
                '工作',
                '的',
                '年轻',
                '人',
                '。',
              ],
              'Last year I took a writing course; most members were young people just starting work.',
              'Tahun lalu aku ikut kelas menulis; pesertanya sebagian besar anak muda yang baru bekerja.',
            ),
            say(
              [
                '老师',
                '很',
                '少',
                '一直',
                '讲',
                '，',
                '常常',
                '让',
                '我们',
                '分为',
                '小组',
                '，',
                '一同',
                '讨论',
                '一',
                '篇',
                '文章',
                '。',
              ],
              'The teacher rarely lectured and often had us discuss an article together in groups.',
              'Gurunya jarang berceramah dan sering menyuruh kami berdiskusi satu artikel bersama dalam kelompok.',
            ),
            say(
              [
                '刚',
                '开始',
                '，',
                '我',
                '写',
                '的',
                '句子',
                '净',
                '是',
                '错误',
                '，',
                '老师',
                '耐心',
                '地',
                '帮',
                '我',
                '纠正',
                '。',
              ],
              'At first my sentences were full of mistakes, and the teacher patiently corrected them.',
              'Awalnya kalimatku penuh kesalahan, dan guru dengan sabar membetulkannya.',
            ),
            say(
              ['对', '我', '来说', '，', '最', '大', '的', '难点', '是', '把', '想法', '写', '清楚', '。'],
              'For me the hardest part was writing my ideas clearly.',
              'Bagiku bagian tersulit adalah menulis ide dengan jelas.',
            ),
            say(
              [
                '所以',
                '我',
                '每',
                '天',
                '都',
                '写',
                '一',
                '小',
                '段',
                '，',
                '写',
                '的',
                '时候',
                '把',
                '手机',
                '关',
                '了',
                '，',
                '让',
                '自己',
                '更',
                '专注',
                '。',
              ],
              'So I wrote a short piece every day with my phone off to stay focused.',
              'Jadi setiap hari aku menulis satu paragraf pendek dengan ponsel mati agar lebih fokus.',
            ),
            say(
              [
                '周末',
                '我',
                '还',
                '会',
                '把',
                '学',
                '过_guo',
                '的',
                '内容',
                '复习',
                '一',
                '遍',
                '，',
                '巩固',
                '一下',
                '。',
              ],
              'At weekends I went over what I had learned to consolidate it.',
              'Akhir pekan aku mengulang materi yang sudah dipelajari untuk memantapkannya.',
            ),
            say(
              ['三', '个', '月', '以后', '，', '我', '的', '文章', '进步', '了', '很', '多', '。'],
              'Three months later my writing had improved a lot.',
              'Tiga bulan kemudian tulisanku jauh lebih baik.',
            ),
            say(
              ['我', '明白', '了', '，', '学习', '没有', '什么', '秘密', '，', '只要', '下功夫', '就', '行', '。'],
              'I learned there’s no secret to study: you just have to put in the effort.',
              'Aku jadi mengerti, belajar tidak ada rahasianya, asal mau berusaha keras.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk6-u2-l8',
      title: { en: 'Review: postgraduate classes', id: 'Ulasan: kuliah pascasarjana' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '入门', options: ['入门', '体系', '天才'] },
        { kind: K.Listen, word: '开设', options: ['开设', '开始', '开心'] },
        {
          kind: K.Collocate,
          pairs: [
            ['开设', '课程'],
            ['激发', '兴趣'],
            ['纠正', '错误'],
            ['巩固', '知识'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['一同', '一起'],
          note: {
            en: '一同 is the formal, written partner of 一起 and only goes before a verb: 一同出发. 一起 also works after 在: 我们在一起.',
            id: '一同 versi formal dari 一起 dan hanya di depan kata kerja: 一同出发. 一起 juga bisa setelah 在: 我们在一起.',
          },
          sentence: say(
            ['代表', '们', '一同', '参观', '了', '学院', '。'],
            'The delegates visited the school together.',
            'Para wakil mengunjungi fakultas bersama-sama.',
          ),
        },
        {
          kind: K.Compose,
          word: '净',
          model: say(
            ['我', '的', '手机', '里', '净', '是', '学习', '的', '资料', '。'],
            'My phone is full of nothing but study materials.',
            'Ponselku melulu berisi bahan belajar.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '学习', '很', '用功', '，', '也', '很', '自律', '。'],
            'She studies hard and is very disciplined.',
            'Dia rajin belajar dan sangat disiplin.',
          ),
          distractors: ['枯燥', '大都'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['理论', '课', '是', '不', '是', '很', '枯燥', '？'],
            'Are theory classes really dull?',
            'Apakah kuliah teori membosankan?',
          ),
          options: [
            say(['他', '是', '天才', '。'], 'He’s a genius.', 'Dia jenius.'),
            say(
              ['有', '一点儿', '，', '可是', '老师', '能', '激发', '我们', '的', '兴趣', '。'],
              'A bit, but the teacher sparks our interest.',
              'Sedikit, tapi dosen bisa membangkitkan minat kami.',
            ),
            say(
              ['我', '买', '了', '很', '多', '文具', '。'],
              'I bought lots of stationery.',
              'Aku membeli banyak alat tulis.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['选修', '学会', '学员', '好学'] },
        { kind: K.Listen, word: '学问', options: ['学问', '学习', '雪'] },
        { kind: K.Match, words: ['必修', '净', '专注', '难点'] },
      ],
    },
  ],
};
