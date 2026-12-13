import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT2 is Rina choosing courses in her second Beijing term (classes, teachers, degrees, fees), using 2025 level 1–3 words, unit 1's level-4 words and this unit's level-4 words only. Grammar: 〔四级 314〕首先……，然后……. All text is original.
 */
export const HSK4_UNIT2: Unit = {
  id: 'hsk4-u2',
  level: 4,
  title: { en: 'Choosing courses', id: 'Memilih mata kuliah' },
  scene: {
    en: 'Rina picks her courses for the term: speaking, listening, reading and grammar, and learns about professors, degrees and scholarships',
    id: 'Rina memilih mata kuliah semester ini: berbicara, menyimak, membaca, dan tata bahasa, lalu mengenal profesor, gelar, dan beasiswa',
  },
  emblem: '课程',
  lessons: [
    {
      id: 'hsk4-u2-l1',
      title: { en: 'Which courses?', id: 'Mata kuliah apa?' },
      teaches: ['课程', '口语', '听力', '阅读', '语法'],
      exercises: [
        {
          kind: K.NewWord,
          word: '课程',
          example: say(
            ['这个', '学期', '的', '课程', '很', '有意思', '。'],
            "This term's courses are really interesting.",
            'Mata kuliah semester ini sangat menarik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '口语',
          example: say(
            ['我', '想', '提高', '口语', '水平', '。'],
            'I want to improve my spoken Chinese.',
            'Saya ingin meningkatkan kemampuan berbicara.',
          ),
        },
        { kind: K.ChooseMeaning, word: '口语', options: ['口语', '汉字', '课文'] },
        {
          kind: K.NewWord,
          word: '听力',
          example: say(
            ['听力', '课', '上', '，', '我们', '听', '中国', '人', '说话', '。'],
            'In listening class we listen to Chinese people speaking.',
            'Di kelas menyimak, kami mendengarkan orang Tiongkok berbicara.',
          ),
        },
        {
          kind: K.NewWord,
          word: '阅读',
          example: say(
            ['阅读', '课', '的', '课文', '有点儿', '长', '。'],
            'The texts in reading class are a bit long.',
            'Teks di kelas membaca agak panjang.',
          ),
        },
        { kind: K.Listen, word: '阅读', options: ['阅读', '遇到', '有点儿'] },
        {
          kind: K.NewWord,
          word: '语法',
          example: say(
            ['语法', '不', '难', '，', '但是', '要', '多', '练习', '。'],
            "Grammar isn't hard, but you need to practise a lot.",
            'Tata bahasa tidak sulit, tetapi harus banyak berlatih.',
          ),
        },
        { kind: K.ChooseHanzi, word: '语法', options: ['语法', '语言', '方法'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '想', '提高', '口语', '水平', '。'],
            'I want to improve my spoken Chinese.',
            'Saya ingin meningkatkan kemampuan berbicara.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '选', '了', '什么', '课程', '？'],
            'Which courses did you choose?',
            'Kamu memilih mata kuliah apa?',
          ),
          options: [
            say(
              ['口语', '，', '听力', '和', '阅读', '。'],
              'Speaking, listening and reading.',
              'Berbicara, menyimak, dan membaca.',
            ),
            say(
              ['我', '再', '也', '不', '学习', '了', '。'],
              "I'll never study again.",
              'Saya tidak akan belajar lagi.',
            ),
            say(['我', '住', '在', '北京', '。'], 'I live in Beijing.', 'Saya tinggal di Beijing.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '听力', options: ['tīnglì', 'tínglì', 'tīnglí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这个', '学期', '，', '我', '选', '了', '口语', '和', '听力', '。'],
            'This term I chose speaking and listening.',
            'Semester ini saya memilih berbicara dan menyimak.',
          ),
        },
        { kind: K.Write, word: '口语', char: '语' },
        { kind: K.Match, words: ['课程', '口语', '听力', '阅读', '语法'] },
      ],
    },
    {
      id: 'hsk4-u2-l2',
      title: { en: 'Before and after class', id: 'Sebelum dan sesudah kelas' },
      teaches: ['预习', '自习', '自学', '功课', '词语', '作文'],
      exercises: [
        {
          kind: K.NewWord,
          word: '预习',
          example: say(
            ['上课', '以前', '，', '丽娜', '先', '预习', '课文', '。'],
            'Before class, Rina prepares the text first.',
            'Sebelum kelas, Rina mempelajari teks lebih dulu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '自习',
          example: say(
            ['晚上', '，', '我们', '在', '图书馆', '自习', '。'],
            'In the evening we study on our own in the library.',
            'Malam hari kami belajar mandiri di perpustakaan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '自学',
          example: say(
            ['李明', '是', '自学', '外语', '的', '。'],
            'Li Ming taught himself foreign languages.',
            'Li Ming belajar bahasa asing sendiri.',
          ),
        },
        { kind: K.ChooseMeaning, word: '自学', options: ['自学', '放学', '留学'] },
        {
          kind: K.NewWord,
          word: '功课',
          example: say(
            ['今天', '的', '功课', '很', '多', '。'],
            "There's a lot of schoolwork today.",
            'Pekerjaan rumah hari ini banyak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '词语',
          example: say(
            ['这些', '词语', '你', '都', '记得', '吗', '？'],
            'Do you remember all these words?',
            'Apakah kamu ingat semua kata ini?',
          ),
        },
        {
          kind: K.NewWord,
          word: '作文',
          example: say(
            ['老师', '让', '我们', '写', '作文', '。'],
            'The teacher asked us to write an essay.',
            'Guru menyuruh kami menulis karangan.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 314〕 首先……，然后……: first…, then…',
              id: '〔四级 314〕 首先……，然后……: pertama…, lalu…',
            },
            pattern: '首先 + step 1 ，然后 + step 2',
            rule: {
              en: '首先……，然后…… puts actions in time order: first do one thing, then the next. Compare 首先……，其次……, which lists points by importance. Use 然后 when the second step really comes after the first.',
              id: '首先……，然后…… menyusun tindakan menurut urutan waktu: pertama melakukan satu hal, lalu hal berikutnya. Bandingkan dengan 首先……，其次……, yang menyusun poin menurut kepentingan. Pakai 然后 bila langkah kedua memang terjadi sesudah yang pertama.',
            },
            examples: [
              say(
                ['首先', '预习', '课文', '，', '然后', '去', '上课', '。'],
                'First prepare the text, then go to class.',
                'Pertama pelajari teks, lalu pergi ke kelas.',
              ),
              say(
                ['我们', '首先', '读', '课文', '，', '然后', '做', '练习', '。'],
                'First we read the text, then we do exercises.',
                'Pertama kami membaca teks, lalu mengerjakan latihan.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['首先', '预习', '课文', '，', '然后', '去', '上课', '。'],
            'First prepare the text, then go to class.',
            'Pertama pelajari teks, lalu pergi ke kelas.',
          ),
          distractors: ['其次', '吗'],
        },
        { kind: K.Listen, word: '功课', options: ['功课', '公斤', '工作'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '晚上', '一般', '做', '什么', '？'],
            'What do you usually do in the evening?',
            'Biasanya kamu melakukan apa di malam hari?',
          ),
          options: [
            say(
              ['首先', '做', '功课', '，', '然后', '预习', '明天', '的', '课', '。'],
              "First I do my homework, then I prepare tomorrow's lessons.",
              'Pertama mengerjakan PR, lalu mempelajari pelajaran besok.',
            ),
            say(['我', '是', '留学生', '。'], "I'm an international student.", 'Saya mahasiswa asing.'),
            say(['课程', '很', '多', '。'], 'There are many courses.', 'Mata kuliahnya banyak.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '作文', options: ['zuòwén', 'zuǒwén', 'zuòwèn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['首先', '预习', '课文', '，', '然后', '去', '上课', '。'],
            'First prepare the text, then go to class.',
            'Pertama pelajari teks, lalu pergi ke kelas.',
          ),
        },
        { kind: K.Write, word: '作文', char: '作' },
        { kind: K.Match, words: ['预习', '自习', '自学', '功课', '作文'] },
      ],
    },
    {
      id: 'hsk4-u2-l3',
      title: { en: 'In the classroom', id: 'Di ruang kelas' },
      teaches: ['课堂', '教学', '教师', '师生', '点名', '小组'],
      exercises: [
        {
          kind: K.NewWord,
          word: '课堂',
          example: say(
            ['课堂', '上', '，', '大家', '都', '很', '认真', '。'],
            'Everyone is very attentive in class.',
            'Di kelas, semua orang sangat serius.',
          ),
        },
        {
          kind: K.NewWord,
          word: '教学',
          example: say(
            ['这个', '学校', '的', '教学', '水平', '很', '高', '。'],
            "This school's teaching standard is very high.",
            'Mutu pengajaran sekolah ini sangat tinggi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '教师',
          example: say(
            ['她', '妈妈', '是', '医生', '，', '不', '是', '教师', '。'],
            'Her mum is a doctor, not a teacher.',
            'Ibunya dokter, bukan guru.',
          ),
        },
        { kind: K.ChooseMeaning, word: '教师', options: ['教师', '医生', '经理'] },
        {
          kind: K.NewWord,
          word: '师生',
          example: say(
            ['新年', '晚会', '上', '，', '师生', '一起', '唱', '歌', '。'],
            'At the New Year party, teachers and students sang together.',
            'Di pesta Tahun Baru, guru dan murid bernyanyi bersama.',
          ),
        },
        {
          kind: K.NewWord,
          word: '点名',
          example: say(
            ['上课', '以前', '，', '老师', '先', '点名', '。'],
            'Before class starts, the teacher takes attendance.',
            'Sebelum pelajaran dimulai, guru mengabsen dulu.',
          ),
        },
        { kind: K.Listen, word: '点名', options: ['点名', '电脑', '地点'] },
        {
          kind: K.NewWord,
          word: '小组',
          example: say(
            ['我们', '四', '个', '人', '一', '个', '小组', '。'],
            'Four of us make one group.',
            'Kami berempat satu kelompok.',
          ),
        },
        { kind: K.ChooseHanzi, word: '小组', options: ['小组', '小区', '小时'] },
        {
          kind: K.Build,
          sentence: say(
            ['上课', '以前', '，', '老师', '先', '点名', '。'],
            'Before class starts, the teacher takes attendance.',
            'Sebelum pelajaran dimulai, guru mengabsen dulu.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['今天', '上课', '的', '时候', '，', '老师', '点名', '了', '吗', '？'],
            'Did the teacher take attendance in class today?',
            'Apakah guru mengabsen di kelas hari ini?',
          ),
          options: [
            say(
              ['点名', '了', '，', '你', '怎么', '没有', '来', '？'],
              "Yes. Why didn't you come?",
              'Ya. Kenapa kamu tidak datang?',
            ),
            say(
              ['我们', '四', '个', '人', '一', '个', '小组', '。'],
              'Four of us make one group.',
              'Kami berempat satu kelompok.',
            ),
            say(['老师', '是', '北京', '人', '。'], 'The teacher is from Beijing.', 'Gurunya orang Beijing.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '教师', options: ['jiàoshī', 'jiāoshī', 'jiàoshí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '四', '个', '人', '一', '个', '小组', '。'],
            'Four of us make one group.',
            'Kami berempat satu kelompok.',
          ),
        },
        { kind: K.Write, word: '小组', char: '组' },
        { kind: K.Match, words: ['课堂', '教学', '教师', '师生', '点名'] },
      ],
    },
    {
      id: 'hsk4-u2-l4',
      title: { en: 'Meeting the professor', id: 'Bertemu profesor' },
      teaches: ['教授', '学院', '院长', '专业', '讨论', '分为'],
      exercises: [
        {
          kind: K.NewWord,
          word: '教授',
          example: say(
            ['这', '位', '教授', '教', '我们', '阅读', '课', '。'],
            'This professor teaches our reading class.',
            'Profesor ini mengajar kelas membaca kami.',
          ),
        },
        {
          kind: K.NewWord,
          word: '学院',
          example: say(
            ['丽娜', '在', '学校', '的', '汉语', '学院', '学习', '。'],
            "Rina studies at the university's Chinese language college.",
            'Rina belajar di fakultas bahasa Mandarin di kampusnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '院长',
          example: say(
            ['学院', '的', '院长', '是', '一', '位', '有名', '的', '教授', '。'],
            'The dean of the college is a well-known professor.',
            'Dekan fakultas itu seorang profesor terkenal.',
          ),
        },
        { kind: K.ChooseMeaning, word: '院长', options: ['院长', '校长', '经理'] },
        {
          kind: K.NewWord,
          word: '专业',
          example: say(['你', '是', '什么', '专业', '的', '？'], "What's your major?", 'Kamu jurusan apa?'),
        },
        {
          kind: K.NewWord,
          word: '讨论',
          example: say(
            ['下课', '以后', '，', '小组', '一起', '讨论', '问题', '。'],
            'After class, the group discusses the questions together.',
            'Setelah kelas, kelompok berdiskusi bersama.',
          ),
        },
        {
          kind: K.NewWord,
          word: '分为',
          example: say(
            ['我们', '班', '的', '学生', '分为', '三', '个', '小组', '。'],
            'The students in our class are divided into three groups.',
            'Murid-murid di kelas kami dibagi menjadi tiga kelompok.',
          ),
        },
        { kind: K.Listen, word: '讨论', options: ['讨论', '同意', '头发'] },
        {
          kind: K.Build,
          sentence: say(['你', '是', '什么', '专业', '的', '？'], "What's your major?", 'Kamu jurusan apa?'),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '是', '什么', '专业', '的', '？'], "What's your major?", 'Kamu jurusan apa?'),
          options: [
            say(['我', '是', '中文', '专业', '的', '。'], "I'm a Chinese major.", 'Saya jurusan bahasa Mandarin.'),
            say(
              ['我', '是', '坐', '地铁', '来', '的', '。'],
              'I came by metro.',
              'Saya datang naik kereta bawah tanah.',
            ),
            say(['我', '在', '讨论', '。'], "I'm discussing.", 'Saya sedang berdiskusi.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '专业', options: ['zhuānyè', 'zhuǎnyè', 'zhuānyē'] },
        {
          kind: K.Speak,
          sentence: say(
            ['下课', '以后', '，', '我们', '一起', '讨论', '问题', '。'],
            'After class we discuss the questions together.',
            'Setelah kelas, kami berdiskusi bersama.',
          ),
        },
        { kind: K.Write, word: '专业', char: '业' },
        { kind: K.Match, words: ['教授', '学院', '院长', '专业', '分为'] },
      ],
    },
    {
      id: 'hsk4-u2-l5',
      title: { en: 'Degrees', id: 'Jenjang kuliah' },
      teaches: ['本科', '硕士', '博士', '研究生'],
      exercises: [
        {
          kind: K.NewWord,
          word: '本科',
          example: say(
            ['丽娜', '现在', '是', '本科', '二', '年级', '的', '学生', '。'],
            'Rina is now a second-year undergraduate.',
            'Rina sekarang mahasiswa S1 tahun kedua.',
          ),
        },
        {
          kind: K.NewWord,
          word: '研究生',
          example: say(
            ['李明', '的', '哥哥', '是', '研究生', '。'],
            "Li Ming's older brother is a graduate student.",
            'Kakak laki-laki Li Ming mahasiswa pascasarjana.',
          ),
        },
        {
          kind: K.NewWord,
          word: '硕士',
          example: say(
            ['读', '硕士', '一般', '要', '两', '三', '年', '。'],
            "A master's degree usually takes two or three years.",
            'Kuliah S2 biasanya dua sampai tiga tahun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '博士',
          example: say(
            ['教授', '是', '在', '北京', '读', '的', '博士', '。'],
            'The professor did her PhD in Beijing.',
            'Profesor itu mengambil S3 di Beijing.',
          ),
        },
        { kind: K.Listen, word: '博士', options: ['博士', '白色', '不用'] },
        { kind: K.ChooseMeaning, word: '硕士', options: ['硕士', '博士', '本科'] },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '的', '哥哥', '是', '研究生', '。'],
            "Li Ming's older brother is a graduate student.",
            'Kakak laki-laki Li Ming mahasiswa pascasarjana.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['读', '完', '本科', '以后', '，', '你', '想', '做', '什么', '？'],
            'What do you want to do after your undergraduate degree?',
            'Setelah lulus S1, kamu mau apa?',
          ),
          options: [
            say(
              ['我', '想', '继续', '读', '硕士', '。'],
              "I want to go on to do a master's.",
              'Saya ingin lanjut kuliah S2.',
            ),
            say(
              ['我', '是', '本科', '二', '年级', '的', '。'],
              "I'm in my second year.",
              'Saya mahasiswa tahun kedua.',
            ),
            say(['博士', '很', '忙', '。'], 'PhDs are busy.', 'Doktor itu sibuk.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '硕士', options: ['shuòshì', 'shuōshì', 'shuòshí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['本科', '以后', '，', '我', '想', '继续', '读', '硕士', '。'],
            "After my undergraduate degree I want to go on to do a master's.",
            'Setelah S1, saya ingin lanjut kuliah S2.',
          ),
        },
        { kind: K.Write, word: '博士', char: '士' },
        { kind: K.Match, words: ['本科', '硕士', '博士', '研究生'] },
      ],
    },
    {
      id: 'hsk4-u2-l6',
      title: { en: 'Fees and scholarships', id: 'Biaya dan beasiswa' },
      teaches: ['学费', '奖学金', '入学'],
      exercises: [
        {
          kind: K.NewWord,
          word: '学费',
          example: say(
            ['这个', '大学', '的', '学费', '不', '贵', '。'],
            "Tuition at this university isn't expensive.",
            'Biaya kuliah di universitas ini tidak mahal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '奖学金',
          example: say(
            ['丽娜', '的', '成绩', '很', '好', '，', '得到', '了', '奖学金', '。'],
            "Rina's grades are very good, so she got a scholarship.",
            'Nilai Rina sangat bagus, dia mendapat beasiswa.',
          ),
        },
        {
          kind: K.NewWord,
          word: '入学',
          example: say(
            ['新', '学生', '九', '月', '入学', '。'],
            'New students start in September.',
            'Mahasiswa baru masuk kuliah bulan September.',
          ),
        },
        { kind: K.ChooseMeaning, word: '奖学金', options: ['奖学金', '学费', '礼物'] },
        { kind: K.Listen, word: '入学', options: ['入学', '如果', '日记'] },
        {
          kind: K.Build,
          sentence: say(['丽娜', '得到', '了', '奖学金', '。'], 'Rina got a scholarship.', 'Rina mendapat beasiswa.'),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '的', '学费', '贵', '吗', '？'],
            'Is your tuition expensive?',
            'Apakah biaya kuliahmu mahal?',
          ),
          options: [
            say(
              ['不', '贵', '，', '我', '有', '奖学金', '。'],
              'No, I have a scholarship.',
              'Tidak, saya dapat beasiswa.',
            ),
            say(['我', '九', '月', '入学', '。'], 'I start in September.', 'Saya masuk kuliah bulan September.'),
            say(['我', '喜欢', '阅读', '课', '。'], 'I like reading class.', 'Saya suka kelas membaca.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '学费', options: ['xuéfèi', 'xuěfèi', 'xuéfēi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['丽娜', '的', '成绩', '很', '好', '，', '得到', '了', '奖学金', '。'],
            "Rina's grades are very good, so she got a scholarship.",
            'Nilai Rina sangat bagus, dia mendapat beasiswa.',
          ),
        },
        { kind: K.Write, word: '学费', char: '费' },
        { kind: K.Match, words: ['学费', '奖学金', '入学', '专业', '课程'] },
      ],
    },
    {
      id: 'hsk4-u2-review',
      title: { en: 'Review: my courses', id: 'Ulasan: mata kuliahku' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '课堂', options: ['课堂', '课本', '客人'] },
        { kind: K.ChooseMeaning, word: '预习', options: ['预习', '复习', '练习'] },
        { kind: K.ChooseHanzi, word: '口语', options: ['口语', '汉语', '外语'] },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '首先', '读', '课文', '，', '然后', '讨论', '。'],
            'First we read the text, then we discuss it.',
            'Pertama kami membaca teks, lalu berdiskusi.',
          ),
          distractors: ['其次', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '这',
              '是',
              '丽娜',
              '这个',
              '学期',
              '的',
              '课程',
              '。',
              '星期',
              '一',
              '上午',
              '是',
              '口语',
              '课',
              '，',
              '下午',
              '是',
              '听力',
              '课',
              '。',
              '星期',
              '三',
              '是',
              '阅读',
              '课',
              '，',
              '星期',
              '五',
              '是',
              '语法',
              '课',
              '。',
              '星期',
              '四',
              '下午',
              '没有',
              '课',
              '，',
              '她',
              '去',
              '图书馆',
              '自习',
              '。',
              '丽娜',
              '星期',
              '三',
              '上',
              '什么',
              '课',
              '？',
            ],
            "Here are Rina's courses this term. Monday morning is speaking, the afternoon is listening. Wednesday is reading, Friday is grammar. On Thursday afternoon there's no class and she goes to the library to study. What class does Rina have on Wednesday?",
            'Ini mata kuliah Rina semester ini. Senin pagi kelas berbicara, siangnya kelas menyimak. Rabu kelas membaca, Jumat kelas tata bahasa. Kamis siang tidak ada kelas, dia belajar mandiri di perpustakaan. Rina ada kelas apa hari Rabu?',
          ),
          options: [
            say(['阅读', '课', '。'], 'Reading.', 'Kelas membaca.'),
            say(['口语', '课', '。'], 'Speaking.', 'Kelas berbicara.'),
            say(['语法', '课', '。'], 'Grammar.', 'Kelas tata bahasa.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '能', '介绍', '一下', '你', '的', '课程', '吗', '？'],
            'Can you tell me about your courses?',
            'Bisakah kamu menceritakan mata kuliahmu?',
          ),
          options: [
            say(
              [
                '我',
                '的',
                '课程',
                '分为',
                '口语',
                '，',
                '听力',
                '和',
                '阅读',
                '，',
                '我',
                '最',
                '喜欢',
                '口语',
                '课',
                '。',
              ],
              'My course is split into speaking, listening and reading; I like speaking best.',
              'Mata kuliah saya dibagi menjadi berbicara, menyimak, dan membaca; saya paling suka kelas berbicara.',
            ),
            say(
              ['我', '的', '学费', '是', '自己', '的', '。'],
              'My tuition is my own.',
              'Biaya kuliah saya milik saya.',
            ),
            say(
              ['我', '想', '读', '博士', '，', '然后', '读', '本科', '。'],
              'I want to do a PhD, then an undergraduate degree.',
              'Saya mau S3, lalu S1.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['讨论', '小组', '教授', '自学', '作文'] },
        {
          kind: K.Speak,
          sentence: say(
            ['首先', '做', '功课', '，', '然后', '预习', '明天', '的', '课', '。'],
            "First do the homework, then prepare tomorrow's lessons.",
            'Pertama mengerjakan PR, lalu mempelajari pelajaran besok.',
          ),
        },
      ],
    },
  ],
};
