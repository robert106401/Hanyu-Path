import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT29 opens Rina's part-time job at Haitian (海天), a Chinese company
 * that does trade with Indonesia: the manager shows her round the office and
 * the factory, explains who is in charge of what, and reminds her of the rules.
 * Uses 2025 level 1–3 words and this unit's level-4 words only.
 * Grammar: 〔四级 262〕作为、按、按照. All text is original.
 */
export const HSK4_UNIT29: Unit = {
  id: 'hsk4-u29',
  level: 4,
  title: { en: 'First day at work', id: 'Hari pertama bekerja' },
  scene: {
    en: 'Rina starts working at a Chinese company that trades with Indonesia: the manager shows her around',
    id: 'Rina mulai bekerja di perusahaan Tiongkok yang berdagang dengan Indonesia: manajer mengajaknya berkeliling',
  },
  emblem: '上班',
  lessons: [
    {
      id: 'hsk4-u29-l1',
      title: { en: 'A tour of Haitian', id: 'Berkeliling di Haitian' },
      teaches: ['海天', '参观', '座', '工厂', '厂', '工人'],
      exercises: [
        {
          kind: K.NewWord,
          word: '海天',
          example: say(
            ['丽娜', '在', '海天', '公司', '工作', '。'],
            'Rina works at the Haitian company.',
            'Rina bekerja di perusahaan Haitian.',
          ),
        },
        {
          kind: K.NewWord,
          word: '参观',
          example: say(
            ['经理', '带', '丽娜', '参观', '公司', '。'],
            'The manager shows Rina around the company.',
            'Manajer mengajak Rina berkeliling perusahaan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '参观', options: ['参观', '准备', '介绍'] },
        {
          kind: K.NewWord,
          word: '座',
          example: say(
            ['公司', '在', '一', '座', '很', '高', '的', '楼', '里', '。'],
            'The company is in a very tall building.',
            'Perusahaan itu ada di sebuah gedung yang sangat tinggi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '工厂',
          example: say(
            ['海天', '公司', '还', '有', '一', '个', '工厂', '。'],
            'The Haitian company also has a factory.',
            'Perusahaan Haitian juga punya sebuah pabrik.',
          ),
        },
        { kind: K.Listen, word: '工厂', options: ['工厂', '工作', '公园'] },
        {
          kind: K.NewWord,
          word: '厂',
          example: say(
            ['这', '个', '厂', '离', '北京', '不', '远', '。'],
            'This plant is not far from Beijing.',
            'Pabrik ini tidak jauh dari Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '工人',
          example: say(
            ['工厂', '里', '的', '工人', '都', '很', '忙', '。'],
            'The workers in the factory are all very busy.',
            'Para pekerja di pabrik itu semuanya sangat sibuk.',
          ),
        },
        { kind: K.ChooseHanzi, word: '工人', options: ['工人', '客人', '病人'] },
        {
          kind: K.Build,
          sentence: say(
            ['经理', '带', '我们', '参观', '工厂', '。'],
            'The manager takes us to visit the factory.',
            'Manajer mengajak kami mengunjungi pabrik.',
          ),
          distractors: ['吗', '座'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '今天', '参观', '了', '什么', '地方', '？'],
            'What places did you visit today?',
            'Tempat apa saja yang kamu kunjungi hari ini?',
          ),
          options: [
            say(['我', '是', '工人', '。'], 'I am a worker.', 'Saya seorang pekerja.'),
            say(
              ['我', '参观', '了', '公司', '的', '工厂', '。'],
              "I visited the company's factory.",
              'Saya mengunjungi pabrik perusahaan.',
            ),
            say(['工厂', '很', '大', '吗', '？'], 'Is the factory big?', 'Apakah pabriknya besar?'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '参观', options: ['cānguān', 'cánguān', 'cānguàn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['海天', '公司', '在', '一', '座', '大', '楼', '里', '。'],
            'The Haitian company is in a big building.',
            'Perusahaan Haitian ada di sebuah gedung besar.',
          ),
        },
        { kind: K.Write, word: '工厂', char: '厂' },
        { kind: K.Match, words: ['参观', '工厂', '工人', '座', '海天'] },
      ],
    },
    {
      id: 'hsk4-u29-l2',
      title: { en: 'Our team and the office', id: 'Tim kami dan kantornya' },
      teaches: ['部', '组', '部分', '办公', '内', '周围'],
      exercises: [
        {
          kind: K.NewWord,
          word: '部',
          example: say(
            ['他', '是', '我们', '部', '的', '经理', '。'],
            'He is the manager of our department.',
            'Dia manajer bagian kami.',
          ),
        },
        {
          kind: K.NewWord,
          word: '组',
          example: say(
            ['我们', '组', '有', '六', '个', '人', '。'],
            'Our team has six people.',
            'Tim kami ada enam orang.',
          ),
        },
        { kind: K.Listen, word: '组', options: ['组', '做', '走'] },
        {
          kind: K.NewWord,
          word: '部分',
          example: say(
            ['这', '部分', '工作', '比较', '简单', '。'],
            'This part of the work is fairly simple.',
            'Bagian pekerjaan ini cukup sederhana.',
          ),
        },
        {
          kind: K.NewWord,
          word: '办公',
          example: say(
            ['经理', '每', '天', '在', '十', '楼', '办公', '。'],
            'The manager works on the tenth floor every day.',
            'Manajer bekerja di lantai sepuluh setiap hari.',
          ),
        },
        { kind: K.ChooseMeaning, word: '办公', options: ['办公', '办法', '公司'] },
        {
          kind: K.NewWord,
          word: '内',
          example: say(
            ['办公室', '内', '不', '能', '吃', '东西', '。'],
            'No eating inside the office.',
            'Tidak boleh makan di dalam kantor.',
          ),
        },
        {
          kind: K.NewWord,
          word: '周围',
          example: say(
            ['公司', '周围', '有', '很', '多', '饭馆', '。'],
            'There are lots of restaurants around the company.',
            'Di sekitar perusahaan ada banyak restoran.',
          ),
        },
        { kind: K.ChooseHanzi, word: '周围', options: ['周围', '周末', '附近'] },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '组', '在', '五', '楼', '办公', '。'],
            'Our team works on the fifth floor.',
            'Tim kami bekerja di lantai lima.',
          ),
          distractors: ['内', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['公司', '周围', '有', '吃', '饭', '的', '地方', '吗', '？'],
            'Is there anywhere to eat around the company?',
            'Apakah ada tempat makan di sekitar perusahaan?',
          ),
          options: [
            say(
              ['有', '，', '周围', '有', '很', '多', '饭馆', '。'],
              'Yes, there are lots of restaurants around.',
              'Ada, di sekitar ada banyak restoran.',
            ),
            say(['我们', '组', '有', '六', '个', '人', '。'], 'Our team has six people.', 'Tim kami ada enam orang.'),
            say(['我', '在', '五', '楼', '。'], "I'm on the fifth floor.", 'Saya di lantai lima.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '周围', options: ['zhōuwéi', 'zhōuwěi', 'zhǒuwéi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '部分', '工作', '是', '我们', '组', '做', '的', '。'],
            'Our team does this part of the work.',
            'Bagian pekerjaan ini dikerjakan oleh tim kami.',
          ),
        },
        { kind: K.Write, word: '内', char: '内' },
        { kind: K.Match, words: ['部', '组', '部分', '办公', '周围'] },
      ],
    },
    {
      id: 'hsk4-u29-l3',
      title: { en: 'Who is in charge?', id: 'Siapa penanggung jawabnya?' },
      teaches: ['负责', '负责人', '管', '管理', '任务', '作为'],
      exercises: [
        {
          kind: K.NewWord,
          word: '负责',
          example: say(
            ['丽娜', '负责', '和', '印度尼西亚', '有关', '的', '工作', '。'],
            'Rina is responsible for the work related to Indonesia.',
            'Rina bertanggung jawab atas pekerjaan yang berkaitan dengan Indonesia.',
          ),
        },
        {
          kind: K.NewWord,
          word: '负责人',
          example: say(
            ['他', '是', '我们', '组', '的', '负责人', '。'],
            'He is the person in charge of our team.',
            'Dia penanggung jawab tim kami.',
          ),
        },
        { kind: K.ChooseMeaning, word: '负责人', options: ['负责人', '工人', '客人'] },
        {
          kind: K.NewWord,
          word: '管',
          example: say(
            ['这', '件', '事', '谁', '管', '？'],
            'Who is in charge of this matter?',
            'Siapa yang mengurus hal ini?',
          ),
        },
        {
          kind: K.NewWord,
          word: '管理',
          example: say(
            ['管理', '一', '个', '工厂', '很', '不', '容易', '。'],
            'Managing a factory is not easy at all.',
            'Mengelola sebuah pabrik sama sekali tidak mudah.',
          ),
        },
        { kind: K.Listen, word: '管理', options: ['管理', '关系', '感冒'] },
        {
          kind: K.NewWord,
          word: '任务',
          example: say(
            ['这', '是', '你', '今天', '的', '任务', '。'],
            "This is your task for today.",
            'Ini tugasmu hari ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '作为',
          example: say(
            ['作为', '新', '同事', '，', '丽娜', '要', '先', '了解', '公司', '。'],
            'As a new colleague, Rina first needs to get to know the company.',
            'Sebagai rekan baru, Rina perlu mengenal perusahaan dulu.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 262〕 作为: as (in the role of)', id: '〔四级 262〕 作为: sebagai' },
            pattern: '作为 + role / identity，+ sentence',
            rule: {
              en: '作为 + a role or identity says in what role someone does something: 作为负责人，他要管理全组 "as the person in charge, he has to manage the whole team". The 作为 phrase usually comes first, followed by a comma.',
              id: '作为 + peran atau identitas menyatakan dalam peran apa seseorang melakukan sesuatu: 作为负责人，他要管理全组 "sebagai penanggung jawab, dia harus mengelola seluruh tim". Frasa 作为 biasanya di depan, diikuti koma.',
            },
            examples: [
              say(
                ['作为', '负责人', '，', '他', '要', '管理', '我们', '组', '。'],
                'As the person in charge, he has to manage our team.',
                'Sebagai penanggung jawab, dia harus mengelola tim kami.',
              ),
              say(
                ['作为', '留学生', '，', '丽娜', '很', '想', '了解', '中国', '公司', '。'],
                'As an international student, Rina really wants to understand Chinese companies.',
                'Sebagai mahasiswa asing, Rina sangat ingin memahami perusahaan Tiongkok.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['作为', '新', '同事', '，', '我', '要', '先', '完成', '这', '个', '任务', '。'],
            'As a new colleague, I first have to finish this task.',
            'Sebagai rekan baru, saya harus menyelesaikan tugas ini dulu.',
          ),
          distractors: ['管', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你们', '组', '谁', '是', '负责人', '？'],
            'Who is the person in charge of your team?',
            'Siapa penanggung jawab tim kalian?',
          ),
          options: [
            say(['我', '的', '任务', '很', '多', '。'], 'I have a lot of tasks.', 'Tugas saya banyak.'),
            say(['工厂', '很', '远', '。'], 'The factory is far away.', 'Pabriknya jauh.'),
            say(
              ['经理', '是', '我们', '组', '的', '负责人', '。'],
              'The manager is the person in charge of our team.',
              'Manajer adalah penanggung jawab tim kami.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '负责', options: ['fùzé', 'fúzé', 'fùzě'] },
        {
          kind: K.Speak,
          sentence: say(
            ['作为', '负责人', '，', '他', '要', '管理', '我们', '组', '。'],
            'As the person in charge, he has to manage our team.',
            'Sebagai penanggung jawab, dia harus mengelola tim kami.',
          ),
        },
        { kind: K.Write, word: '任务', char: '任' },
        { kind: K.Match, words: ['负责', '管', '管理', '任务', '作为'] },
      ],
    },
    {
      id: 'hsk4-u29-l4',
      title: { en: 'Doing it by the book', id: 'Bekerja sesuai aturan' },
      teaches: ['按', '按照', '提醒', '指', '指出', '接着'],
      exercises: [
        {
          kind: K.NewWord,
          word: '按',
          example: say(
            ['公司', '按', '小时', '给', '丽娜', '钱', '。'],
            'The company pays Rina by the hour.',
            'Perusahaan membayar Rina per jam.',
          ),
        },
        {
          kind: K.NewWord,
          word: '按照',
          example: say(
            ['请', '按照', '经理', '说', '的', '方法', '做', '。'],
            'Please do it the way the manager said.',
            'Tolong kerjakan sesuai cara yang dikatakan manajer.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 262〕 按 / 按照: according to', id: '〔四级 262〕 按 / 按照: sesuai dengan' },
            pattern: '按 / 按照 + standard or plan + verb',
            rule: {
              en: '按 and 按照 introduce the plan, method or standard an action follows: 按照要求做 "do it as required". 按 is shorter and also works with units of time or amount: 按月 "by the month", 按小时 "by the hour".',
              id: '按 dan 按照 memperkenalkan rencana, cara, atau standar yang diikuti: 按照要求做 "kerjakan sesuai permintaan". 按 lebih pendek dan juga dipakai dengan satuan waktu atau jumlah: 按月 "per bulan", 按小时 "per jam".',
            },
            examples: [
              say(
                ['我们', '要', '按照', '公司', '的', '要求', '做', '。'],
                "We have to do it according to the company's requirements.",
                'Kita harus mengerjakannya sesuai persyaratan perusahaan.',
              ),
              say(
                ['我们', '按', '月', '给', '钱', '。'],
                'We pay by the month.',
                'Kami membayar per bulan.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '提醒',
          example: say(
            ['经理', '提醒', '丽娜', '九', '点', '以前', '到', '。'],
            'The manager reminds Rina to arrive before nine.',
            'Manajer mengingatkan Rina untuk datang sebelum jam sembilan.',
          ),
        },
        { kind: K.Listen, word: '提醒', options: ['提醒', '提高', '比赛'] },
        {
          kind: K.NewWord,
          word: '指',
          example: say(
            ['经理', '用', '手', '指', '了', '指', '工厂', '。'],
            'The manager pointed at the factory.',
            'Manajer menunjuk ke arah pabrik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '指出',
          example: say(
            ['同事', '指出', '了', '我', '的', '问题', '。'],
            'A colleague pointed out my problem.',
            'Seorang rekan menunjukkan masalah saya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '指出', options: ['指出', '提醒', '出发'] },
        {
          kind: K.NewWord,
          word: '接着',
          example: say(
            ['他', '先', '介绍', '了', '工厂', '，', '接着', '介绍', '了', '工人', '。'],
            'He first introduced the factory, then the workers.',
            'Dia memperkenalkan pabrik dulu, lalu para pekerja.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '按照', '经理', '的', '要求', '完成', '任务', '。'],
            "Please complete the task according to the manager's requirements.",
            'Tolong selesaikan tugas sesuai permintaan manajer.',
          ),
          distractors: ['指', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['我', '常常', '忘记', '开会', '的', '时间', '，', '怎么办', '？'],
            'I often forget meeting times. What should I do?',
            'Saya sering lupa jam rapat. Bagaimana ini?',
          ),
          options: [
            say(
              ['你', '可以', '让', '手机', '提醒', '你', '。'],
              'You can let your phone remind you.',
              'Kamu bisa minta ponsel mengingatkanmu.',
            ),
            say(['我们', '按', '月', '给', '钱', '。'], 'We pay by the month.', 'Kami membayar per bulan.'),
            say(['他', '指出', '了', '问题', '。'], 'He pointed out the problem.', 'Dia menunjukkan masalahnya.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '提醒', options: ['tíxǐng', 'tīxǐng', 'tíxìng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '要', '按照', '公司', '的', '要求', '做', '。'],
            "We have to do it according to the company's requirements.",
            'Kita harus mengerjakannya sesuai persyaratan perusahaan.',
          ),
        },
        { kind: K.Write, word: '指', char: '指' },
        { kind: K.Match, words: ['按照', '提醒', '指', '指出', '接着'] },
      ],
    },
    {
      id: 'hsk4-u29-l5',
      title: { en: 'Settling in at work', id: 'Mulai terbiasa di kantor' },
      teaches: ['熟悉', '适应', '之前', '之后', '之间', '之中'],
      exercises: [
        {
          kind: K.NewWord,
          word: '熟悉',
          example: say(
            ['丽娜', '还', '不', '太', '熟悉', '公司', '的', '环境', '。'],
            "Rina isn't very familiar with the company yet.",
            'Rina belum terlalu mengenal lingkungan perusahaan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '适应',
          example: say(
            ['她', '很', '快', '就', '适应', '了', '新', '工作', '。'],
            'She got used to the new job very quickly.',
            'Dia cepat menyesuaikan diri dengan pekerjaan barunya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '适应', options: ['适应', '熟悉', '同意'] },
        {
          kind: K.NewWord,
          word: '之前',
          example: say(
            ['上班', '之前', '，', '丽娜', '先', '吃', '早饭', '。'],
            'Before work, Rina has breakfast first.',
            'Sebelum bekerja, Rina sarapan dulu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '之后',
          example: say(
            ['下班', '之后', '，', '她', '去', '学校', '上', '课', '。'],
            'After work, she goes to school for class.',
            'Sesudah bekerja, dia pergi ke kampus untuk kuliah.',
          ),
        },
        { kind: K.Listen, word: '之后', options: ['之后', '最后', '以后'] },
        {
          kind: K.NewWord,
          word: '之间',
          example: say(
            ['公司', '和', '学校', '之间', '有', '一', '个', '公园', '。'],
            'There is a park between the company and the school.',
            'Ada sebuah taman di antara perusahaan dan kampus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '之中',
          example: say(
            ['同事', '之中', '，', '只有', '丽娜', '是', '印度尼西亚', '人', '。'],
            'Among the colleagues, only Rina is Indonesian.',
            'Di antara para rekan, hanya Rina orang Indonesia.',
          ),
        },
        { kind: K.ChooseHanzi, word: '之间', options: ['之间', '之中', '时间'] },
        {
          kind: K.Build,
          sentence: say(
            ['一', '个', '星期', '之后', '，', '我', '已经', '适应', '了', '。'],
            'After a week, I have already got used to it.',
            'Setelah satu minggu, saya sudah terbiasa.',
          ),
          distractors: ['之前', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['新', '工作', '你', '适应', '了', '吗', '？'],
            'Have you got used to the new job?',
            'Sudah terbiasa dengan pekerjaan baru?',
          ),
          options: [
            say(['公司', '和', '学校', '之间', '有', '公园', '。'], 'There is a park between the company and the school.', 'Ada taman di antara perusahaan dan kampus.'),
            say(
              ['还', '没有', '，', '我', '还', '不', '太', '熟悉', '。'],
              "Not yet, I'm still not very familiar with it.",
              'Belum, saya masih belum terlalu kenal.',
            ),
            say(['上班', '之前', '吃', '早饭', '。'], 'Have breakfast before work.', 'Sarapan sebelum bekerja.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '熟悉', options: ['shúxī', 'shùxī', 'shúxí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['她', '很', '快', '就', '适应', '了', '新', '工作', '。'],
            'She got used to the new job very quickly.',
            'Dia cepat menyesuaikan diri dengan pekerjaan barunya.',
          ),
        },
        { kind: K.Write, word: '之前', char: '之' },
        { kind: K.Match, words: ['熟悉', '适应', '之前', '之间', '之中'] },
      ],
    },
    {
      id: 'hsk4-u29-review',
      title: { en: 'Review: Rina’s first day', id: 'Ulasan: hari pertama Rina' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '负责', options: ['负责', '熟悉', '参观'] },
        { kind: K.Listen, word: '工人', options: ['工人', '熟悉', '按照'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '丽娜', '在', '海天', '公司', '的', '一', '个', '部', '工作', '。',
              '第', '一', '天', '，', '经理', '带', '她', '参观', '了', '办公室', '和', '工厂', '。',
              '经理', '提醒', '她', '，', '上班', '要', '按照', '公司', '的', '要求', '做', '。',
              '她', '负责', '和', '印度尼西亚', '有关', '的', '邮件', '。',
              '经理', '带', '丽娜', '参观', '了', '什么', '地方', '？',
            ],
            'Rina works in a department of the Haitian company. On the first day, the manager showed her the office and the factory. He reminded her to follow the company’s requirements at work. She is responsible for emails related to Indonesia. What places did the manager show Rina?',
            'Rina bekerja di salah satu bagian perusahaan Haitian. Pada hari pertama, manajer mengajaknya melihat kantor dan pabrik. Dia mengingatkan Rina agar bekerja sesuai persyaratan perusahaan. Rina bertanggung jawab atas surel yang berkaitan dengan Indonesia. Tempat apa saja yang ditunjukkan manajer kepada Rina?',
          ),
          options: [
            say(['她', '是', '负责人', '。'], 'She is the person in charge.', 'Dia penanggung jawab.'),
            say(['办公室', '和', '工厂', '。'], 'The office and the factory.', 'Kantor dan pabrik.'),
            say(['她', '负责', '邮件', '。'], 'She is responsible for emails.', 'Dia bertanggung jawab atas surel.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['作为', '负责人', '，', '经理', '指出', '了', '我们', '的', '问题', '。'],
            'As the person in charge, the manager pointed out our problems.',
            'Sebagai penanggung jawab, manajer menunjukkan masalah kami.',
          ),
          distractors: ['周围', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '能', '介绍', '一下', '你们', '公司', '吗', '？'],
            'Can you tell me about your company?',
            'Bisa ceritakan tentang perusahaanmu?',
          ),
          options: [
            say(
              ['我们', '公司', '在', '一', '座', '大', '楼', '里', '，', '还', '有', '一', '个', '工厂', '。'],
              'Our company is in a big building, and it also has a factory.',
              'Perusahaan kami ada di sebuah gedung besar, dan juga punya pabrik.',
            ),
            say(['我', '提醒', '你', '。'], 'I remind you.', 'Saya mengingatkanmu.'),
            say(['之后', '再', '说', '吧', '。'], "Let's talk about it later.", 'Nanti saja kita bicarakan.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '管理', options: ['guǎnlǐ', 'guānlǐ', 'guǎnlí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['上班', '之前', '，', '经理', '提醒', '我们', '按照', '要求', '做', '。'],
            'Before work, the manager reminds us to do it as required.',
            'Sebelum bekerja, manajer mengingatkan kami agar bekerja sesuai persyaratan.',
          ),
        },
        { kind: K.Write, word: '熟悉', char: '熟' },
        { kind: K.Match, words: ['工厂', '负责人', '任务', '适应', '周围'] },
      ],
    },
  ],
};
