import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** REPORT is Rina's news article on hot topics in education, the unit's main reading text. */
const REPORT: Passage = {
  title: { en: 'What parents worry about', id: 'Kekhawatiran para orang tua' },
  lines: [
    {
      sentence: say(
        [
          '最近',
          '，',
          '我',
          '在',
          '北京',
          '采访',
          '了',
          '很',
          '多',
          '家长',
          '，',
          '发现',
          '孩子',
          '的',
          '教育',
          '是',
          '大家',
          '最',
          '关心',
          '的',
          '问题',
          '。',
        ],
        'Recently I interviewed many parents in Beijing and found that children’s education is what they care about most.',
        'Baru-baru ini aku mewawancarai banyak orang tua di Beijing dan mendapati pendidikan anak adalah hal yang paling mereka pedulikan.',
      ),
    },
    {
      sentence: say(
        [
          '为了',
          '让',
          '孩子',
          '顺利',
          '升学',
          '，',
          '不',
          '少',
          '家长',
          '从小',
          '学',
          '就',
          '送',
          '孩子',
          '去',
          '补习',
          '。',
        ],
        'To help their children move up to good schools, many parents send them to tutoring from primary school on.',
        'Agar anak lancar melanjutkan sekolah, banyak orang tua sudah memasukkan anak ke les sejak SD.',
      ),
    },
    {
      sentence: say(
        [
          '一',
          '位',
          '妈妈',
          '说',
          '，',
          '凡是',
          '孩子',
          '薄弱',
          '的',
          '科目',
          '，',
          '她',
          '都',
          '会',
          '请',
          '老师',
          '来',
          '辅导',
          '。',
        ],
        'One mother said that for every subject her child is weak in, she hires a teacher to tutor.',
        'Seorang ibu berkata, setiap mata pelajaran yang lemah, dia selalu memanggil guru untuk membimbing.',
      ),
    },
    {
      sentence: say(
        [
          '可是',
          '，',
          '补课',
          '多',
          '了',
          '，',
          '孩子',
          '休息',
          '的',
          '时间',
          '就',
          '少',
          '了',
          '，',
          '很',
          '多',
          '人',
          '因此',
          '担忧',
          '孩子',
          '的',
          '健康',
          '。',
        ],
        'But with more extra classes, children rest less, and many people are worried about their health.',
        'Tapi makin banyak kelas tambahan, makin sedikit waktu istirahat anak, sehingga banyak orang prihatin akan kesehatan mereka.',
      ),
    },
    {
      sentence: say(
        ['调查', '显示', '，', '中学生', '里', '近视', '的', '人', '已经', '超过', '一半', '。'],
        'Surveys show that over half of secondary-school students are short-sighted.',
        'Survei menunjukkan lebih dari separuh siswa sekolah menengah rabun jauh.',
      ),
    },
    {
      sentence: say(
        [
          '专家',
          '指出',
          '，',
          '为了',
          '保护',
          '视力',
          '，',
          '孩子',
          '每',
          '天',
          '最好',
          '有',
          '两',
          '个',
          '小时',
          '的',
          '户外',
          '运动',
          '。',
        ],
        'Experts point out that to protect their eyesight, children should ideally spend two hours outdoors each day.',
        'Para ahli menyatakan, untuk menjaga penglihatan, anak sebaiknya berolahraga di luar dua jam sehari.',
      ),
    },
    {
      sentence: say(
        [
          '另外',
          '，',
          '到',
          '了',
          '青春期',
          '，',
          '孩子',
          '的',
          '情绪',
          '变化',
          '很',
          '大',
          '，',
          '有的',
          '孩子',
          '会',
          '因为',
          '排名',
          '而',
          '焦虑',
          '。',
        ],
        'Also, in adolescence children’s moods change a lot, and some become anxious about rankings.',
        'Selain itu, di masa remaja suasana hati anak banyak berubah, dan sebagian cemas karena peringkat.',
      ),
    },
    {
      sentence: say(
        [
          '专家',
          '认为',
          '，',
          '家长',
          '的',
          '期望',
          '不要',
          '太',
          '高',
          '，',
          '要',
          '多',
          '跟',
          '孩子',
          '沟通',
          '，',
          '正确',
          '地',
          '引导',
          '他们',
          '。',
        ],
        'Experts think parents shouldn’t expect too much, but should talk more with their children and guide them well.',
        'Para ahli berpendapat harapan orang tua jangan terlalu tinggi; mereka perlu lebih banyak berkomunikasi dan membimbing anak dengan benar.',
      ),
    },
    {
      sentence: say(
        [
          '成绩',
          '好',
          '的',
          '孩子',
          '未必',
          '素质',
          '高',
          '，',
          '学校',
          '不',
          '能',
          '忽略',
          '孩子',
          '的',
          '全面',
          '发展',
          '。',
        ],
        'Children with good marks don’t necessarily have the best all-round qualities; schools can’t neglect all-round development.',
        'Anak yang nilainya bagus belum tentu kualitas dirinya tinggi; sekolah tidak boleh mengabaikan perkembangan menyeluruh.',
      ),
    },
    {
      sentence: say(
        [
          '现在',
          '，',
          '不仅',
          '少儿',
          '可以',
          '在线',
          '学习',
          '，',
          '很',
          '多大',
          '人',
          '也',
          '在',
          '网上',
          '选择',
          '适合',
          '自己',
          '的',
          '课程',
          '。',
        ],
        'Now not only children study online; many adults also choose courses that suit them online.',
        'Kini bukan hanya anak-anak yang belajar daring; banyak orang dewasa juga memilih kursus yang cocok di internet.',
      ),
    },
    {
      sentence: say(
        [
          '有些',
          '人',
          '工作',
          '了',
          '很',
          '多',
          '年',
          '还',
          '在',
          '念书',
          '，',
          '他们',
          '觉得',
          '学习',
          '是',
          '不',
          '能',
          '停',
          '下来',
          '的',
          '事',
          '。',
        ],
        'Some people are still studying after many years of work; they feel learning is something you never stop.',
        'Ada orang yang sudah bekerja bertahun-tahun masih bersekolah; mereka merasa belajar tidak boleh berhenti.',
      ),
    },
    {
      sentence: say(
        [
          '我',
          '想',
          '，',
          '教育',
          '的',
          '目的',
          '不',
          '是',
          '筛选',
          '，',
          '而',
          '是',
          '帮',
          '每',
          '个人',
          '找',
          '到',
          '自己',
          '的',
          '路',
          '。',
        ],
        'I think the aim of education is not to filter people out but to help everyone find their own path.',
        'Menurutku, tujuan pendidikan bukan menyaring, melainkan membantu setiap orang menemukan jalannya sendiri.',
      ),
    },
  ],
};

/** NEIGHBOUR is Li Ming and Rina talking about a neighbour's son, the unit's listening dialogue. */
const NEIGHBOUR: Passage = {
  title: { en: 'The boy next door', id: 'Anak tetangga' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '你', '的', '新', '文章', '写', '什么', '？'],
        'Rina, what’s your new article about?',
        'Rina, artikel barumu tentang apa?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['写', '教育', '方面', '的', '问题', '，', '比如', '补习', '、', '近视', '和', '升学', '压力', '。'],
        'Hot topics in education, like tutoring, short sight and the pressure to get into good schools.',
        'Topik hangat pendidikan, misalnya les, rabun jauh, dan tekanan melanjutkan sekolah.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['我', '邻居', '的', '孩子', '今年', '上', '高中', '，', '每', '个', '周末', '都', '在', '补课', '。'],
        'My neighbour’s son starts senior high this year and has extra classes every weekend.',
        'Anak tetanggaku masuk SMA tahun ini dan ikut kelas tambahan setiap akhir pekan.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(['他', '自己', '愿意', '吗', '？'], 'Does he want to?', 'Dia sendiri mau?'),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['不', '太', '愿意', '，', '他', '说', '压力', '太', '大', '，', '晚上', '常常', '睡', '不', '着_zhao2', '。'],
        'Not really. He says the pressure is too much and he often can’t sleep at night.',
        'Tidak terlalu. Katanya tekanannya terlalu besar, malam sering tidak bisa tidur.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['很', '多', '家长', '太', '迫切', '了', '，', '希望', '孩子', '的', '成绩', '马上', '就', '能', '提高', '。'],
        'Many parents are too eager; they want their child’s marks to rise right away.',
        'Banyak orang tua terlalu terburu-buru, ingin nilai anak langsung naik.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['他', '妈妈', '还', '想', '让', '他', '暑假', '去', '夏令营', '学', '数学', '。'],
        'His mum also wants him to do a maths summer camp in the holidays.',
        'Ibunya juga ingin dia ikut perkemahan musim panas belajar matematika.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['夏令营', '未必', '不', '好', '，', '可以', '运动', '，', '也', '能', '认识', '新', '朋友', '。'],
        'A summer camp isn’t necessarily bad; he can do sport and make new friends.',
        'Perkemahan musim panas belum tentu buruk; dia bisa berolahraga dan berkenalan dengan teman baru.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['对', '，', '关键', '是', '要', '让', '孩子', '自己', '选择', '。'],
        'Right. The key is to let the child choose.',
        'Betul. Kuncinya biarkan anak memilih sendiri.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['这个', '例子', '很', '好', '，', '我', '要', '把', '它', '写', '在', '文章', '里', '。'],
        'That’s a good example. I’ll put it in my article.',
        'Contoh ini bagus, akan kutulis di artikelku.',
      ),
    },
  ],
};

/** PRESSURE is the short story learners retell aloud. */
const PRESSURE: Passage = {
  title: { en: 'Too much pressure', id: 'Tekanan berlebihan' },
  lines: [
    {
      sentence: say(
        ['很', '多', '家长', '为了', '孩子', '升学', '，', '送', '孩子', '去', '补习', '。'],
        'Many parents send their children to tutoring so they can move up to good schools.',
        'Banyak orang tua memasukkan anak ke les supaya bisa melanjutkan sekolah.',
      ),
    },
    {
      sentence: say(
        ['孩子', '休息', '的', '时间', '少', '了', '，', '近视', '的', '人', '越', '来', '越', '多', '。'],
        'Children rest less, and more and more are short-sighted.',
        'Waktu istirahat anak berkurang, dan makin banyak yang rabun jauh.',
      ),
    },
    {
      sentence: say(
        ['到', '了', '青春期', '，', '有的', '孩子', '会', '因为', '排名', '而', '焦虑', '。'],
        'In adolescence, some children grow anxious about rankings.',
        'Di masa remaja, sebagian anak cemas karena peringkat.',
      ),
    },
    {
      sentence: say(
        ['专家', '认为', '，', '家长', '应该', '正确', '地', '引导', '孩子', '。'],
        'Experts think parents should guide their children well.',
        'Para ahli berpendapat orang tua harus membimbing anak dengan benar.',
      ),
    },
    {
      sentence: say(
        ['成绩', '好', '的', '孩子', '未必', '最', '快乐', '。'],
        'Children with good marks aren’t necessarily the happiest.',
        'Anak yang nilainya bagus belum tentu paling bahagia.',
      ),
    },
  ],
};

/**
 * HSK6_UNIT4 is Rina's news article on hot topics in education: tutoring and
 * rankings, short sight, teenage anxiety and learning online at any age. It
 * uses 2025 levels 1–5 plus the level-6 words of HSK 6 units 1 and 4 only.
 * Grammar: 〔六级 455〕 凡是……，都…… and 〔六级 420〕 未必. All text is original.
 */
export const HSK6_UNIT4: Unit = {
  id: 'hsk6-u4',
  level: 6,
  title: { en: 'Education in the news', id: 'Pendidikan dalam berita' },
  scene: {
    en: 'Rina writes a news article on what worries parents and students',
    id: 'Rina menulis artikel berita tentang kekhawatiran orang tua dan siswa',
  },
  goal: {
    en: 'I can discuss education issues that worry parents and students.',
    id: 'Saya bisa membahas masalah pendidikan yang mengkhawatirkan orang tua dan siswa.',
  },
  emblem: '素质',
  lessons: [
    {
      id: 'hsk6-u4-l1',
      title: { en: 'Extra classes', id: 'Kelas tambahan' },
      teaches: ['升学', '排名', '补课', '补习', '辅导', '科目', '薄弱', '期望'],
      exercises: [
        {
          kind: K.NewWord,
          word: '升学',
          example: say(
            ['今年', '他', '要', '升学', '，', '所以', '压力', '很', '大', '。'],
            'He moves up to a new school this year, so he’s under a lot of pressure.',
            'Tahun ini dia akan melanjutkan sekolah, jadi tekanannya besar.',
          ),
          collocations: [say(['升学', '压力'], 'pressure to get into a good school', 'tekanan melanjutkan sekolah')],
        },
        {
          kind: K.NewWord,
          word: '排名',
          example: say(
            ['这', '次', '考试', '，', '她', '的', '排名', '提高', '了', '很', '多', '。'],
            'Her ranking went up a lot in this exam.',
            'Di ujian kali ini peringkatnya naik banyak.',
          ),
        },
        { kind: K.Listen, word: '排名', options: ['排名', '排队', '名字'] },
        {
          kind: K.NewWord,
          word: '补课',
          example: say(
            ['老师', '生病', '了', '，', '下', '个', '星期', '要', '补课', '。'],
            'The teacher was ill, so there will be a make-up class next week.',
            'Gurunya sakit, minggu depan ada kelas pengganti.',
          ),
        },
        {
          kind: K.NewWord,
          word: '补习',
          example: say(
            ['很', '多', '孩子', '周末', '都', '去', '补习', '。'],
            'Lots of children go to tutoring at weekends.',
            'Banyak anak ikut les di akhir pekan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '辅导',
          example: say(
            ['哥哥', '每', '天', '晚上', '辅导', '弟弟', '做', '作业', '。'],
            'The older brother helps the younger one with homework every evening.',
            'Kakak membimbing adiknya mengerjakan PR setiap malam.',
          ),
          collocations: [say(['辅导', '作业'], 'help with homework', 'membimbing PR')],
        },
        { kind: K.ChooseMeaning, word: '辅导', options: ['辅导', '升学', '排名'] },
        {
          kind: K.NewWord,
          word: '科目',
          example: say(
            ['你', '最', '喜欢', '哪个', '科目', '？'],
            'Which subject do you like best?',
            'Mata pelajaran apa yang paling kamu suka?',
          ),
        },
        {
          kind: K.NewWord,
          word: '薄弱',
          example: say(
            ['他', '的', '数学', '比较', '薄弱', '。'],
            'He is rather weak at maths.',
            'Matematikanya agak lemah.',
          ),
          collocations: [say(['薄弱', '科目'], 'weak subject', 'mata pelajaran yang lemah')],
        },
        { kind: K.Listen, word: '薄弱', options: ['薄弱', '博士', '暴雨'] },
        {
          kind: K.NewWord,
          word: '期望',
          example: say(
            ['父母', '对', '他', '的', '期望', '很', '高', '。'],
            'His parents expect a lot of him.',
            'Orang tuanya punya harapan tinggi padanya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '期望', options: ['期望', '科目', '补习'] },
        {
          kind: K.Contrast,
          words: ['补课', '补习'],
          note: {
            en: '补课 is a class held to make up for a missed lesson, or extra lessons in general. 补习 is going to tutoring outside school to catch up or get ahead.',
            id: '补课 adalah kelas untuk mengganti pelajaran yang terlewat, atau kelas tambahan umumnya. 补习 adalah ikut les di luar sekolah untuk mengejar atau mendahului.',
          },
          sentence: say(
            ['她', '每', '个', '星期', '六', '去', '补习', '外语', '。'],
            'She goes to language tutoring every Saturday.',
            'Dia ikut les bahasa asing setiap Sabtu.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['妈妈', '请', '老师', '辅导', '他', '薄弱', '的', '科目', '。'],
            'Mum hired a teacher to tutor him in his weak subjects.',
            'Ibu memanggil guru untuk membimbingnya di mata pelajaran yang lemah.',
          ),
          distractors: ['排名', '升学'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['父母', '对', '孩子', '的', '期望', '不要', '太', '高', '。'],
            'Parents shouldn’t expect too much of their children.',
            'Harapan orang tua pada anak jangan terlalu tinggi.',
          ),
          distractors: ['补课', '科目'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '小时候', '去', '补习', '过_guo', '吗', '？'],
            'Did you go to tutoring as a child?',
            'Waktu kecil kamu pernah ikut les?',
          ),
          options: [
            say(
              ['去', '过_guo', '，', '我', '的', '数学', '比较', '薄弱', '。'],
              'Yes, I was rather weak at maths.',
              'Pernah, matematikaku agak lemah.',
            ),
            say(['去', '过_guo', '，', '北京', '很', '大', '。'], 'Yes, Beijing is big.', 'Pernah, Beijing besar.'),
            say(['没有', '，', '我', '喜欢', '喝', '茶', '。'], 'No, I like tea.', 'Tidak, aku suka minum teh.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['升学', '排名', '科目', '薄弱'] },
      ],
    },
    {
      id: 'hsk6-u4-l2',
      title: { en: 'Growing pains', id: 'Masa pertumbuhan' },
      teaches: ['焦虑', '担忧', '困扰', '迫切', '青春期', '未成年人', '引导', '忽略'],
      exercises: [
        {
          kind: K.NewWord,
          word: '焦虑',
          example: say(
            ['考试', '以前', '，', '很', '多', '学生', '都', '会', '焦虑', '。'],
            'Many students get anxious before exams.',
            'Sebelum ujian, banyak siswa merasa cemas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '担忧',
          example: say(
            ['专家', '担忧', '孩子', '的', '睡眠', '时间', '太', '少', '。'],
            'Experts are concerned that children sleep too little.',
            'Para ahli prihatin waktu tidur anak terlalu sedikit.',
          ),
        },
        { kind: K.ChooseMeaning, word: '担忧', options: ['担忧', '引导', '期望'] },
        {
          kind: K.NewWord,
          word: '困扰',
          example: say(
            ['排名', '的', '问题', '一直', '困扰', '着', '他', '。'],
            'The ranking question has been bothering him all along.',
            'Masalah peringkat terus mengganggunya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '迫切',
          example: say(
            ['家长', '都', '迫切', '地', '希望', '孩子', '考', '好', '。'],
            'Parents are all eager for their children to do well in exams.',
            'Orang tua sangat ingin anaknya ujian dengan baik.',
          ),
          collocations: [say(['迫切', '希望'], 'eagerly hope', 'sangat berharap')],
        },
        { kind: K.Listen, word: '迫切', options: ['迫切', '亲切', '一切'] },
        {
          kind: K.NewWord,
          word: '青春期',
          example: say(
            ['到', '了', '青春期', '，', '孩子', '的', '情绪', '变化', '很', '大', '。'],
            'In adolescence, children’s moods change a lot.',
            'Di masa remaja, suasana hati anak banyak berubah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '未成年人',
          example: say(
            ['未成年人', '不', '能', '一', '个人', '住', '酒店', '。'],
            'Minors can’t stay in a hotel on their own.',
            'Anak di bawah umur tidak boleh menginap di hotel sendirian.',
          ),
        },
        {
          kind: K.NewWord,
          word: '引导',
          example: say(
            ['家长', '要', '正确', '地', '引导', '孩子', '。'],
            'Parents need to guide their children well.',
            'Orang tua harus membimbing anak dengan benar.',
          ),
        },
        { kind: K.Listen, word: '引导', options: ['引导', '银行', '印象'] },
        {
          kind: K.NewWord,
          word: '忽略',
          example: say(
            ['只_zhi', '看', '成绩', '，', '就', '会', '忽略', '孩子', '的', '健康', '。'],
            'If you only look at marks, you overlook children’s health.',
            'Kalau hanya melihat nilai, kesehatan anak akan terabaikan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '忽略', options: ['忽略', '困扰', '焦虑'] },
        {
          kind: K.Collocate,
          pairs: [
            ['迫切', '希望'],
            ['正确', '引导'],
            ['薄弱', '科目'],
            ['辅导', '作业'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['到', '了', '青春期', '，', '有的', '孩子', '会', '很', '焦虑', '。'],
            'In adolescence, some children get very anxious.',
            'Di masa remaja, sebagian anak jadi sangat cemas.',
          ),
          distractors: ['忽略', '未成年人'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '不', '能', '忽略', '孩子', '的', '情绪', '。'],
            'We can’t overlook children’s feelings.',
            'Kita tidak boleh mengabaikan perasaan anak.',
          ),
          distractors: ['迫切', '引导'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['孩子', '考试', '前', '很', '焦虑', '，', '怎么办', '？'],
            'My child is anxious before exams. What should I do?',
            'Anakku cemas sebelum ujian, bagaimana?',
          ),
          options: [
            say(
              ['多', '跟', '他', '沟通', '，', '正确', '地', '引导', '他', '。'],
              'Talk with him more and guide him well.',
              'Lebih sering berkomunikasi dan bimbing dia dengan benar.',
            ),
            say(['他', '喜欢', '吃', '米饭', '。'], 'He likes rice.', 'Dia suka makan nasi.'),
            say(
              ['考试', '在', '下午', '三', '点', '。'],
              'The exam is at three in the afternoon.',
              'Ujiannya jam tiga sore.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['担忧', '困扰', '青春期', '未成年人'] },
      ],
    },
    {
      id: 'hsk6-u4-l3',
      title: { en: 'Eyes and summer camps', id: 'Mata dan perkemahan musim panas' },
      teaches: ['近视', '视力', '少儿', '夏令营', '念书', '素质', '未必', '凡是'],
      exercises: [
        {
          kind: K.NewWord,
          word: '近视',
          example: say(
            ['她', '从小', '学', '就', '开始', '近视', '了', '。'],
            'She has been short-sighted since primary school.',
            'Dia sudah rabun jauh sejak SD.',
          ),
        },
        {
          kind: K.NewWord,
          word: '视力',
          example: say(
            ['长', '时间', '看', '手机', '对', '视力', '不', '好', '。'],
            'Looking at a phone for a long time is bad for your eyesight.',
            'Melihat ponsel lama-lama tidak baik untuk penglihatan.',
          ),
          collocations: [say(['保护', '视力'], 'protect one’s eyesight', 'menjaga penglihatan')],
        },
        { kind: K.ChooseMeaning, word: '视力', options: ['视力', '近视', '素质'] },
        {
          kind: K.NewWord,
          word: '少儿',
          example: say(
            ['这', '是', '一', '个', '少儿', '外语', '班', '。'],
            'This is a language class for children.',
            'Ini kelas bahasa asing untuk anak-anak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '夏令营',
          example: say(
            ['暑假', '他', '去', '参加', '了', '一', '个', '夏令营', '。'],
            'He went to a summer camp in the holidays.',
            'Liburan musim panas dia ikut perkemahan.',
          ),
        },
        { kind: K.Listen, word: '夏令营', options: ['夏令营', '少儿', '近视'] },
        {
          kind: K.NewWord,
          word: '念书',
          example: say(
            ['她', '三', '十', '岁', '了', '还', '在', '念书', '。'],
            'She is thirty and still studying.',
            'Dia sudah tiga puluh tahun dan masih bersekolah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '素质',
          example: say(
            ['学校', '应该', '提高', '学生', '的', '全面', '素质', '。'],
            'Schools should develop students’ all-round qualities.',
            'Sekolah harus meningkatkan kualitas diri siswa secara menyeluruh.',
          ),
          collocations: [say(['提高', '素质'], 'improve one’s qualities', 'meningkatkan kualitas diri')],
        },
        {
          kind: K.NewWord,
          word: '未必',
          example: say(
            ['成绩', '好', '的', '人', '未必', '能', '找', '到', '好', '工作', '。'],
            'People with good marks don’t necessarily find good jobs.',
            'Orang yang nilainya bagus belum tentu mendapat pekerjaan bagus.',
          ),
        },
        { kind: K.Listen, word: '未必', options: ['未必', '为了', '位置'] },
        {
          kind: K.NewWord,
          word: '凡是',
          example: say(
            ['凡是', '参加', '夏令营', '的', '孩子', '，', '都', '要', '带', '护照', '。'],
            'Every child going to the summer camp must bring a passport.',
            'Setiap anak yang ikut perkemahan harus membawa paspor.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['未必', '一定'],
          note: {
            en: '未必 means “not necessarily” and is more formal than 不一定. 一定 means “certainly”.',
            id: '未必 berarti “belum tentu”, lebih formal daripada 不一定. 一定 berarti “pasti”.',
          },
          sentence: say(
            ['贵', '的', '东西', '未必', '好', '。'],
            'Expensive things aren’t necessarily good.',
            'Barang mahal belum tentu bagus.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['孩子', '每', '天', '要', '有时', '间', '去', '户外', '保护', '视力', '。'],
            'Children need time outdoors every day to protect their eyesight.',
            'Anak perlu waktu di luar setiap hari untuk menjaga penglihatan.',
          ),
          distractors: ['近视', '素质'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['凡是', '有', '机会', '，', '他', '都', '会', '去', '念书', '。'],
            'Whenever he has the chance, he goes back to study.',
            'Setiap ada kesempatan, dia selalu kembali belajar.',
          ),
          distractors: ['未必', '少儿'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '近视', '吗', '？'], 'Are you short-sighted?', 'Kamu rabun jauh?'),
          options: [
            say(
              ['有', '一点儿', '，', '看', '书', '的', '时候', '要', '戴', '眼镜', '。'],
              'A little. I wear glasses to read.',
              'Sedikit, kalau membaca harus pakai kacamata.',
            ),
            say(
              ['不', '，', '我', '不', '喜欢', '夏天', '。'],
              'No, I don’t like summer.',
              'Tidak, aku tidak suka musim panas.',
            ),
            say(['我', '在', '图书馆', '念书', '。'], 'I study in the library.', 'Aku belajar di perpustakaan.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['近视', '少儿', '夏令营', '念书'] },
      ],
    },
    {
      id: 'hsk6-u4-l4',
      title: { en: 'Levels of schooling', id: 'Jenjang pendidikan' },
      teaches: ['初等', '中等', '高等', '专科', '等级', '分级', '筛选', '理科', '文科'],
      exercises: [
        {
          kind: K.NewWord,
          word: '初等',
          example: say(
            ['小学', '是', '初等', '教育', '。'],
            'Primary school is elementary education.',
            'SD adalah pendidikan dasar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '中等',
          example: say(
            ['他', '的', '成绩', '在', '班', '里', '是', '中等', '。'],
            'His marks are about average in his class.',
            'Nilainya di kelas termasuk menengah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '高等',
          example: say(
            ['大学', '属于', '高等', '教育', '。'],
            'University belongs to higher education.',
            'Universitas termasuk pendidikan tinggi.',
          ),
          collocations: [say(['高等', '教育'], 'higher education', 'pendidikan tinggi')],
        },
        { kind: K.ChooseMeaning, word: '高等', options: ['高等', '初等', '中等'] },
        {
          kind: K.NewWord,
          word: '专科',
          example: say(
            ['读', '专科', '可以', '早', '一点儿', '学', '到', '职业', '技能', '。'],
            'A vocational college programme teaches job skills earlier.',
            'Kuliah diploma bisa lebih cepat mempelajari keterampilan kerja.',
          ),
        },
        {
          kind: K.NewWord,
          word: '等级',
          example: say(
            ['这个', '考试', '分为', '六', '个', '等级', '。'],
            'This exam has six levels.',
            'Ujian ini dibagi menjadi enam tingkat.',
          ),
        },
        { kind: K.Listen, word: '等级', options: ['等级', '登记', '着急'] },
        {
          kind: K.NewWord,
          word: '分级',
          example: say(
            ['学校', '按', '水平', '给', '学生', '分级', '上课', '。'],
            'The school puts students into classes by level.',
            'Sekolah membagi siswa ke kelas sesuai tingkat kemampuan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '筛选',
          example: say(
            ['好', '的', '学校', '常常', '通过', '考试', '筛选', '学生', '。'],
            'Good schools often screen students with exams.',
            'Sekolah bagus sering menyaring siswa lewat ujian.',
          ),
        },
        { kind: K.Listen, word: '筛选', options: ['筛选', '选择', '散步'] },
        {
          kind: K.NewWord,
          word: '理科',
          example: say(
            ['他', '擅长', '理科', '，', '喜欢', '物理', '和', '化学', '。'],
            'He is good at sciences and likes physics and chemistry.',
            'Dia unggul di IPA, suka fisika dan kimia.',
          ),
        },
        {
          kind: K.NewWord,
          word: '文科',
          example: say(
            ['她', '选', '了', '文科', '，', '因为', '她', '爱', '历史', '。'],
            'She chose humanities because she loves history.',
            'Dia memilih IPS karena suka sejarah.',
          ),
        },
        { kind: K.ChooseMeaning, word: '文科', options: ['文科', '理科', '专科'] },
        {
          kind: K.Collocate,
          pairs: [
            ['高等', '教育'],
            ['保护', '视力'],
            ['提高', '素质'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这个', '考试', '分为', '六', '个', '等级', '。'],
            'This exam has six levels.',
            'Ujian ini dibagi menjadi enam tingkat.',
          ),
          distractors: ['筛选', '中等'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['教育', '的', '目的', '不', '只是', '筛选', '学生', '。'],
            'The aim of education is not just to screen students.',
            'Tujuan pendidikan bukan hanya menyaring siswa.',
          ),
          distractors: ['分级', '初等'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '上', '高中', '的', '时候', '选', '了', '文科', '还是', '理科', '？'],
            'In senior high, did you choose humanities or sciences?',
            'Waktu SMA kamu pilih IPS atau IPA?',
          ),
          options: [
            say(
              ['选', '了', '专科', '，', '在', '北京', '。'],
              'A vocational programme, in Beijing.',
              'Diploma, di Beijing.',
            ),
            say(
              ['理科', '，', '我', '数学', '比较', '好', '。'],
              'Sciences. I was better at maths.',
              'IPA, matematikaku lebih bagus.',
            ),
            say(['我', '每', '天', '都', '上课', '。'], 'I have class every day.', 'Aku kuliah setiap hari.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['初等', '专科', '分级', '筛选'] },
      ],
    },
    {
      id: 'hsk6-u4-l5',
      title: { en: 'Reading: what parents worry about', id: 'Membaca: kekhawatiran orang tua' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: REPORT },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔六级 455〕 凡是……，都……: every…, without exception',
              id: '〔六级 455〕 凡是……，都……: setiap…, tanpa kecuali',
            },
            pattern: '凡是 + 名词短语 / 情况，（主语）+ 都 + ……',
            rule: {
              en: '凡是 opens a sentence and covers every case of a kind; 都 in the second part says the same holds for all of them. It is more formal than 所有……都.',
              id: '凡是 membuka kalimat dan mencakup semua hal dari satu jenis; 都 di bagian kedua menyatakan hal itu berlaku untuk semuanya. Lebih formal daripada 所有……都.',
            },
            examples: [
              say(
                ['凡是', '孩子', '薄弱', '的', '科目', '，', '她', '都', '会', '请', '老师', '来', '辅导', '。'],
                'For every subject her child is weak in, she hires a teacher to tutor.',
                'Setiap mata pelajaran yang lemah, dia selalu memanggil guru untuk membimbing.',
              ),
              say(
                ['凡是', '参加', '夏令营', '的', '孩子', '，', '都', '要', '带', '护照', '。'],
                'Every child going to the summer camp must bring a passport.',
                'Setiap anak yang ikut perkemahan harus membawa paspor.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔六级 420〕 未必: not necessarily', id: '〔六级 420〕 未必: belum tentu' },
            pattern: '主语 + 未必 + 动词 / 形容词',
            rule: {
              en: '未必 goes before the verb or adjective and softens a negative: “not necessarily, maybe not”. It is more formal than 不一定. On its own, 那也未必 means “not necessarily so”.',
              id: '未必 diletakkan sebelum kata kerja atau sifat dan memperhalus penyangkalan: “belum tentu, mungkin tidak”. Lebih formal daripada 不一定. Berdiri sendiri, 那也未必 berarti “belum tentu begitu”.',
            },
            examples: [
              say(
                ['成绩', '好', '的', '孩子', '未必', '素质', '高', '。'],
                'Children with good marks don’t necessarily have the best qualities.',
                'Anak yang nilainya bagus belum tentu kualitas dirinya tinggi.',
              ),
              say(
                ['夏令营', '未必', '不', '好', '，', '可以', '运动', '，', '也', '能', '认识', '新', '朋友', '。'],
                'A summer camp isn’t necessarily bad; you can do sport and make friends.',
                'Perkemahan belum tentu buruk; bisa berolahraga dan berkenalan dengan teman baru.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: REPORT,
          question: {
            prompt: say(
              ['不', '少', '家长', '为什么', '送', '孩子', '去', '补习', '？'],
              'Why do many parents send their children to tutoring?',
              'Mengapa banyak orang tua memasukkan anak ke les?',
            ),
            options: [
              say(
                ['为了', '让', '孩子', '顺利', '升学'],
                'To help them move up to good schools',
                'Agar anak lancar melanjutkan sekolah',
              ),
              say(['为了', '让', '孩子', '多', '运动'], 'So they do more sport', 'Agar anak lebih banyak berolahraga'),
              say(['因为', '家', '里', '没有', '人'], 'Because nobody is at home', 'Karena tidak ada orang di rumah'),
              say(
                ['因为', '孩子', '近视', '了'],
                'Because the children are short-sighted',
                'Karena anaknya rabun jauh',
              ),
            ],
            answer: 0,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: REPORT,
          question: {
            prompt: say(
              ['关于', '中学生', '的', '视力', '，', '调查', '发现', '了', '什么', '？'],
              'What did the survey find about secondary students’ eyesight?',
              'Apa temuan survei tentang penglihatan siswa sekolah menengah?',
            ),
            options: [
              say(
                ['大家', '的', '视力', '都', '很', '好'],
                'Everyone’s eyesight is good',
                'Penglihatan semua orang bagus',
              ),
              say(['近视', '的', '人', '很', '少'], 'Few are short-sighted', 'Sedikit yang rabun jauh'),
              say(
                ['一半', '以上', '的', '人', '近视'],
                'More than half are short-sighted',
                'Lebih dari separuh rabun jauh',
              ),
              say(
                ['近视', '的', '都', '是', '小学生'],
                'Only primary pupils are short-sighted',
                'Yang rabun jauh hanya siswa SD',
              ),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: REPORT,
          question: {
            prompt: say(
              ['专家', '建议', '家长', '怎么', '做', '？'],
              'What do experts advise parents to do?',
              'Apa saran para ahli kepada orang tua?',
            ),
            options: [
              say(
                ['多', '给', '孩子', '补课'],
                'Give children more extra classes',
                'Memberi anak lebih banyak kelas tambahan',
              ),
              say(['只_zhi', '看', '孩子', '的', '排名'], 'Look only at rankings', 'Hanya melihat peringkat'),
              say(['让', '孩子', '一', '个人', '学习'], 'Let children study alone', 'Membiarkan anak belajar sendiri'),
              say(
                ['多', '跟', '孩子', '沟通', '，', '正确', '引导'],
                'Talk more with them and guide them well',
                'Lebih banyak berkomunikasi dan membimbing dengan benar',
              ),
            ],
            answer: 3,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: REPORT,
          question: {
            prompt: say(
              ['丽娜', '认为', '教育', '的', '目的', '是', '什么', '？'],
              'What does Rina think education is for?',
              'Menurut Rina, apa tujuan pendidikan?',
            ),
            options: [
              say(['筛选', '最好', '的', '学生'], 'To pick out the best students', 'Menyaring siswa terbaik'),
              say(
                ['帮', '每', '个人', '找', '到', '自己', '的', '路'],
                'To help everyone find their own path',
                'Membantu setiap orang menemukan jalannya',
              ),
              say(['提高', '学校', '的', '排名'], 'To raise school rankings', 'Menaikkan peringkat sekolah'),
              say(
                ['让', '孩子', '考', '上', '好', '学校'],
                'To get children into top schools',
                'Membuat anak masuk sekolah unggulan',
              ),
            ],
            answer: 1,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['凡是', '孩子', '薄弱', '的', '科目', '，', '有的', '家长', '都', '会', '请', '老师', '辅导', '。'],
              'For every subject a child is weak in, some parents hire a tutor.',
              'Setiap mata pelajaran yang lemah, sebagian orang tua selalu memanggil guru les.',
            ),
            say(
              [
                '专家',
                '说',
                '，',
                '成绩',
                '好',
                '的',
                '孩子',
                '未必',
                '快乐',
                '，',
                '家长',
                '不',
                '能',
                '忽略',
                '孩子',
                '的',
                '情绪',
                '。',
              ],
              'Experts say children with good marks aren’t necessarily happy, and parents can’t overlook their feelings.',
              'Para ahli bilang anak bernilai bagus belum tentu bahagia, dan orang tua tidak boleh mengabaikan perasaan anak.',
            ),
          ],
          gaps: [
            { line: 0, index: 0, options: ['凡是', '未必', '迫切', '期望'] },
            { line: 0, index: 2, options: ['薄弱', '中等', '高等', '迫切'] },
            { line: 1, index: 7, options: ['未必', '凡是', '迫切', '薄弱'] },
            { line: 1, index: 13, options: ['忽略', '引导', '辅导', '筛选'] },
          ],
        },
      ],
    },
    {
      id: 'hsk6-u4-l6',
      title: { en: 'Listening: the boy next door', id: 'Mendengar: anak tetangga' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: NEIGHBOUR,
          question: {
            prompt: say(
              ['李明', '邻居', '的', '孩子', '周末', '做', '什么', '？'],
              'What does Li Ming’s neighbour’s son do at weekends?',
              'Apa yang dilakukan anak tetangga Li Ming di akhir pekan?',
            ),
            options: [
              say(['去', '旅行'], 'He travels', 'Bepergian'),
              say(['补课'], 'Extra classes', 'Kelas tambahan'),
              say(['打工'], 'Part-time work', 'Kerja paruh waktu'),
              say(['踢', '足球'], 'Plays football', 'Main sepak bola'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: NEIGHBOUR,
          question: {
            prompt: say(
              ['那个', '孩子', '为什么', '睡', '不', '着_zhao2', '？'],
              'Why can’t the boy sleep?',
              'Mengapa anak itu tidak bisa tidur?',
            ),
            options: [
              say(['他', '太', '饿', '了'], 'He’s too hungry', 'Dia terlalu lapar'),
              say(['邻居', '很', '吵'], 'The neighbours are noisy', 'Tetangganya berisik'),
              say(['压力', '太', '大'], 'Too much pressure', 'Tekanannya terlalu besar'),
              say(['他', '生病', '了'], 'He’s ill', 'Dia sakit'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: NEIGHBOUR,
          question: {
            prompt: say(
              ['丽娜', '觉得', '夏令营', '怎么样', '？'],
              'What does Rina think of the summer camp?',
              'Apa pendapat Rina tentang perkemahan musim panas?',
            ),
            options: [
              say(['未必', '不', '好'], 'Not necessarily bad', 'Belum tentu buruk'),
              say(['太', '贵', '了'], 'Too expensive', 'Terlalu mahal'),
              say(['没有', '意思'], 'Boring', 'Membosankan'),
              say(['一定', '要', '去'], 'He must go', 'Harus ikut'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['为了', '升学', '，', '很', '多', '孩子', '从小', '学', '就', '开始', '补习', '。'],
              'To move up to good schools, many children start tutoring in primary school.',
              'Demi melanjutkan sekolah, banyak anak mulai les sejak SD.',
            ),
            say(
              ['补课', '多', '了', '，', '休息', '的', '时间', '就', '少', '了', '。'],
              'More extra classes mean less rest.',
              'Makin banyak kelas tambahan, makin sedikit istirahat.',
            ),
            say(
              ['近视', '的', '孩子', '越', '来', '越', '多', '。'],
              'More and more children are short-sighted.',
              'Anak yang rabun jauh makin banyak.',
            ),
            say(
              ['到', '了', '青春期', '，', '有的', '孩子', '还', '会', '因为', '排名', '而', '焦虑', '。'],
              'In adolescence, some even grow anxious about rankings.',
              'Di masa remaja, sebagian bahkan cemas karena peringkat.',
            ),
            say(
              ['专家', '建议', '家长', '正确', '地', '引导', '孩子', '。'],
              'Experts advise parents to guide their children well.',
              'Para ahli menyarankan orang tua membimbing anak dengan benar.',
            ),
          ],
          hint: { en: 'Put the article’s points in order.', id: 'Urutkan isi artikel.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['成绩', '好', '的', '孩子', '未必', '最', '快乐', '。'],
            'Children with good marks aren’t necessarily the happiest.',
            'Anak yang nilainya bagus belum tentu paling bahagia.',
          ),
        },
      ],
    },
    {
      id: 'hsk6-u4-l7',
      title: { en: 'Writing: my view on extra classes', id: 'Menulis: pendapatku tentang les' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['现在', '，', '很', '多', '孩子', '周末', '都', '要', '去', '补习', '。'],
              'Now many children have tutoring at weekends.',
              'Kini banyak anak harus ikut les di akhir pekan.',
            ),
            say(
              ['家长', '对', '孩子', '的', '期望', '很', '高', '，', '希望', '他们', '顺利', '升学', '。'],
              'Parents expect a lot and want them to move up smoothly.',
              'Harapan orang tua tinggi, ingin anak lancar melanjutkan sekolah.',
            ),
            say(
              ['可是', '，', '孩子', '休息', '的', '时间', '越', '来', '越', '少', '了', '。'],
              'But children rest less and less.',
              'Tapi waktu istirahat anak makin sedikit.',
            ),
            say(
              ['有的', '孩子', '近视', '了', '，', '有的', '孩子', '常常', '焦虑', '。'],
              'Some become short-sighted; some are often anxious.',
              'Sebagian jadi rabun jauh, sebagian sering cemas.',
            ),
            say(
              ['专家', '认为', '，', '家长', '不', '能', '只_zhi', '看', '排名', '。'],
              'Experts think parents can’t look only at rankings.',
              'Para ahli berpendapat orang tua tidak boleh hanya melihat peringkat.',
            ),
            say(
              ['孩子', '的', '健康', '和', '快乐', '也', '很', '重要', '。'],
              'Children’s health and happiness matter too.',
              'Kesehatan dan kebahagiaan anak juga penting.',
            ),
          ],
          removed: [1, 3],
          extra: [
            say(
              ['北京', '的', '地铁', '又', '快', '又', '方便', '。'],
              'The Beijing subway is fast and convenient.',
              'Kereta bawah tanah Beijing cepat dan praktis.',
            ),
          ],
        },
        { kind: K.Retell, passage: PRESSURE, keywords: ['升学', '补习', '近视', '焦虑', '引导'] },
        {
          kind: K.Compose,
          word: '未必',
          model: say(
            ['考', '上', '好', '学校', '的', '人', '未必', '都', '会', '成功', '。'],
            'Not everyone who gets into a top school will necessarily succeed.',
            'Orang yang masuk sekolah unggulan belum tentu semuanya sukses.',
          ),
          minChars: 10,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Did you have extra classes or tutoring as a child? Write your view on after-school tutoring: what is good about it, what is bad, and what you would do for your own children. Write at least 150 characters.',
            id: 'Apakah kamu dulu ikut les atau kelas tambahan? Tulis pendapatmu tentang les di luar sekolah: apa baiknya, apa buruknya, dan apa yang akan kamu lakukan untuk anakmu sendiri. Tulis minimal 150 karakter.',
          },
          minChars: 150,
          targets: ['补习', '未必', '期望'],
          checklist: [
            { en: 'I said whether I had tutoring and why.', id: 'Aku menyebutkan apakah aku ikut les dan alasannya.' },
            { en: 'I gave one good point and one bad point.', id: 'Aku memberi satu kelebihan dan satu kekurangan.' },
            { en: 'I used 未必 to soften a claim.', id: 'Aku memakai 未必 untuk memperhalus pendapat.' },
            {
              en: 'I said what I would do as a parent.',
              id: 'Aku menyebutkan apa yang akan kulakukan sebagai orang tua.',
            },
          ],
          model: [
            say(
              [
                '上',
                '中学',
                '的',
                '时候',
                '，',
                '我',
                '的',
                '数学',
                '比较',
                '薄弱',
                '，',
                '妈妈',
                '就',
                '送',
                '我',
                '去',
                '补习',
                '。',
              ],
              'In secondary school I was weak at maths, so my mum sent me to tutoring.',
              'Waktu SMP matematikaku agak lemah, jadi ibu memasukkanku ke les.',
            ),
            say(
              [
                '老师',
                '辅导',
                '得',
                '很',
                '认真',
                '，',
                '我',
                '的',
                '成绩',
                '提高',
                '了',
                '不',
                '少',
                '，',
                '排名',
                '也',
                '上去',
                '了',
                '。',
              ],
              'The tutor was very thorough; my marks rose a lot and so did my ranking.',
              'Gurunya membimbing dengan serius; nilaiku naik banyak, peringkatku juga.',
            ),
            say(
              [
                '可是',
                '那',
                '时候',
                '我',
                '每',
                '个',
                '周末',
                '都',
                '在',
                '上课',
                '，',
                '很',
                '少',
                '有时',
                '间',
                '运动',
                '和',
                '休息',
                '。',
              ],
              'But I was in class every weekend and rarely had time for sport or rest.',
              'Tapi tiap akhir pekan aku les, jarang ada waktu berolahraga dan istirahat.',
            ),
            say(
              ['我', '觉得', '补习', '未必', '都', '是', '坏', '事', '，', '关键', '是', '不', '能', '太', '多', '。'],
              'I think tutoring isn’t necessarily bad; the key is not to overdo it.',
              'Menurutku les belum tentu buruk; kuncinya jangan berlebihan.',
            ),
            say(
              ['以后', '有', '了', '孩子', '，', '我', '对', '他', '的', '期望', '不', '会', '太', '高', '。'],
              'When I have children, I won’t expect too much of them.',
              'Kalau nanti punya anak, harapanku padanya tidak akan terlalu tinggi.',
            ),
            say(
              ['凡是', '他', '自己', '感兴趣', '的', '东西', '，', '我', '都', '会', '支持', '他', '去', '学', '。'],
              'I’ll support him in learning anything he’s interested in.',
              'Apa pun yang dia minati, aku akan mendukungnya belajar.',
            ),
            say(
              [
                '我',
                '会',
                '多',
                '陪',
                '他',
                '去',
                '户外',
                '运动',
                '，',
                '保护',
                '他',
                '的',
                '视力',
                '，',
                '也',
                '会',
                '多',
                '听',
                '他',
                '的',
                '想法',
                '。',
              ],
              'I’ll take him outdoors for sport, protect his eyesight and listen to his ideas.',
              'Aku akan sering menemaninya berolahraga di luar, menjaga penglihatannya, dan mendengarkan pendapatnya.',
            ),
            say(
              ['我', '希望', '他', '健康', '快乐', '，', '也', '能', '找', '到', '适合', '自己', '的', '路', '。'],
              'I hope he’ll be healthy and happy and find a path that suits him.',
              'Aku berharap dia sehat, bahagia, dan menemukan jalan yang cocok.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk6-u4-l8',
      title: { en: 'Review: education in the news', id: 'Ulasan: pendidikan dalam berita' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '筛选', options: ['筛选', '分级', '辅导'] },
        { kind: K.Listen, word: '焦虑', options: ['焦虑', '考虑', '教育'] },
        {
          kind: K.Collocate,
          pairs: [
            ['保护', '视力'],
            ['升学', '压力'],
            ['迫切', '希望'],
            ['高等', '教育'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['补课', '补习'],
          note: {
            en: '补课 is a class held to make up for a missed lesson, or extra lessons in general. 补习 is going to tutoring outside school to catch up or get ahead.',
            id: '补课 adalah kelas untuk mengganti pelajaran yang terlewat, atau kelas tambahan umumnya. 补习 adalah ikut les di luar sekolah untuk mengejar atau mendahului.',
          },
          sentence: say(
            ['老师', '下', '个', '星期', '给', '我们', '补课', '。'],
            'The teacher will give us a make-up class next week.',
            'Minggu depan guru memberi kami kelas pengganti.',
          ),
        },
        {
          kind: K.Compose,
          word: '凡是',
          model: say(
            ['凡是', '对', '身体', '好', '的', '运动', '，', '我', '都', '愿意', '试', '试', '。'],
            'I’m willing to try any sport that’s good for the body.',
            'Olahraga apa pun yang baik untuk tubuh, aku mau mencobanya.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['青春期', '的', '孩子', '需要', '家长', '的', '引导', '。'],
            'Teenagers need their parents’ guidance.',
            'Anak remaja membutuhkan bimbingan orang tua.',
          ),
          distractors: ['担忧', '素质'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这个', '夏令营', '收', '未成年人', '吗', '？'],
            'Does this summer camp take minors?',
            'Apakah perkemahan ini menerima anak di bawah umur?',
          ),
          options: [
            say(
              ['收', '，', '它', '就是', '一', '个', '少儿', '夏令营', '。'],
              'Yes, it’s a summer camp for children.',
              'Ya, ini memang perkemahan untuk anak-anak.',
            ),
            say(
              ['收', '，', '我', '昨天', '吃', '过_guo', '了', '。'],
              'Yes, I ate yesterday.',
              'Ya, aku sudah makan kemarin.',
            ),
            say(['在', '北京', '，', '很', '远', '。'], 'In Beijing, far away.', 'Di Beijing, jauh.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['补课', '期望', '忽略', '视力'] },
        { kind: K.Listen, word: '理科', options: ['理科', '历史', '立刻'] },
        { kind: K.Match, words: ['迫切', '未必', '凡是', '等级'] },
      ],
    },
  ],
};
