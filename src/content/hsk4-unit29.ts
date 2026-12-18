import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** U29_TEXT is the short text of the unit's reading & writing lesson. */
const U29_TEXT: Passage = {
  title: { en: 'My first day', id: 'Hari pertamaku' },
  lines: [
    { sentence: say(['丽娜', '通过', '了', '面试', '，', '开始', '在', '海天', '公司', '打工', '。'], 'Rina passed the interview and started working part-time at Haitian.', 'Rina lulus wawancara dan mulai bekerja paruh waktu di Haitian.') },
    { sentence: say(['海天', '公司', '是', '一', '家', '中国', '公司', '，', '专门', '卖', '东西', '给', '印度尼西亚', '的', '顾客', '。'], 'Haitian is a Chinese company that sells specially to customers in Indonesia.', 'Haitian adalah perusahaan Tiongkok yang khusus menjual barang kepada pelanggan di Indonesia.') },
    { sentence: say(['第', '一', '天', '上午', '，', '经理', '先', '带', '她', '参观', '了', '办公室', '和', '工厂', '。'], 'On the first morning the manager showed her round the office and the factory.', 'Pagi hari pertama, manajer mengajaknya berkeliling kantor dan pabrik.') },
    { sentence: say(['工厂', '在', '公司', '后面', '的', '一', '座', '楼', '里', '，', '有', '一', '百', '多', '个', '工人', '。'], 'The factory is in a building behind the offices and has over a hundred workers.', 'Pabriknya ada di gedung di belakang kantor, dengan lebih dari seratus pekerja.') },
    { sentence: say(['接着', '，', '经理', '给', '她', '介绍', '了', '自己', '的', '组', '，', '组', '里', '有', '五', '个', '人', '，', '每', '个', '人', '负责', '一', '部分', '工作', '。'], 'Next the manager introduced her team: five people, each in charge of part of the work.', 'Lalu manajer memperkenalkan timnya: lima orang, masing-masing bertanggung jawab atas sebagian pekerjaan.') },
    { sentence: say(['丽娜', '的', '任务', '是', '翻译', '印度尼西亚', '顾客', '发', '来', '的', '邮件', '。'], 'Rina\'s task is to translate emails from Indonesian customers.', 'Tugas Rina menerjemahkan surel dari pelanggan Indonesia.') },
    { sentence: say(['经理', '提醒', '她', '，', '公司', '的', '事情', '都', '要', '按照', '规定', '办', '，', '上班', '不', '能', '迟到', '。'], 'The manager reminded her that everything at the company follows the rules and she must not be late.', 'Manajer mengingatkannya bahwa semua urusan di perusahaan harus sesuai aturan dan tidak boleh terlambat.') },
    { sentence: say(['作为', '一', '个', '新', '人', '，', '丽娜', '开始', '的', '时候', '什么', '都', '不', '熟悉', '。'], 'As a newcomer, Rina was unfamiliar with everything at first.', 'Sebagai orang baru, awalnya Rina tidak terbiasa dengan apa pun.') },
    { sentence: say(['可是', '周围', '的', '同事', '都', '很', '热情', '，', '有', '问题', '就', '帮', '她', '。'], 'But her colleagues around her were warm and helped whenever she had a question.', 'Tapi rekan-rekan di sekitarnya ramah dan membantu setiap kali dia punya pertanyaan.') },
    { sentence: say(['一', '个', '星期', '之后', '，', '她', '已经', '慢', '慢', '适应', '了', '公司', '的', '工作', '。'], 'A week later she had gradually got used to the work.', 'Seminggu kemudian dia sudah perlahan terbiasa dengan pekerjaan di kantor.') },
  ],
};

/** U29_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U29_TALK: Passage = {
  title: { en: 'Who is in charge?', id: 'Siapa penanggung jawabnya?' },
  lines: [
    { speaker: Character.Rina, sentence: say(['经理', '，', '这些', '邮件', '翻译', '好', '了', '以后', '，', '我', '要', '发', '给', '谁', '？'], 'Manager, when these emails are translated, who do I send them to?', 'Pak, setelah surel-surel ini diterjemahkan, aku kirim ke siapa?') },
    { speaker: Character.Manager, sentence: say(['发', '给', '小', '张', '，', '他', '是', '这个', '任务', '的', '负责人', '。'], 'Send them to Xiao Zhang; he\'s in charge of this task.', 'Kirim ke Xiao Zhang, dia penanggung jawab tugas ini.') },
    { speaker: Character.Rina, sentence: say(['好', '的', '。', '要是', '有', '不', '懂', '的', '地方', '，', '我', '可以', '问', '谁', '？'], 'OK. If there\'s something I don\'t understand, whom can I ask?', 'Baik. Kalau ada yang tidak kumengerti, aku bisa tanya siapa?') },
    { speaker: Character.Manager, sentence: say(['你', '可以', '问', '周围', '的', '同事', '，', '大家', '都', '很', '愿意', '帮忙', '。'], 'Ask the colleagues around you; everyone is happy to help.', 'Tanya rekan-rekan di sekitarmu, semua senang membantu.') },
    { speaker: Character.Rina, sentence: say(['谢谢', '您', '，', '我', '会', '好', '好', '熟悉', '工作', '的', '。'], 'Thank you. I\'ll get familiar with the work properly.', 'Terima kasih, aku akan berusaha terbiasa dengan pekerjaan ini.') },
    { speaker: Character.Manager, sentence: say(['不用', '着急', '，', '按', '你', '自己', '的', '速度', '来', '就', '好', '。'], 'No hurry. Just go at your own pace.', 'Tidak usah buru-buru, ikuti kecepatanmu sendiri saja.') },
  ],
};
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
  goal: {
    en: 'I can talk about a new workplace: the team, who is in charge and the rules.',
    id: 'Saya bisa membicarakan tempat kerja baru: timnya, siapa yang bertanggung jawab, dan aturannya.',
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
        { kind: K.Tone, word: '熟悉', options: ['shúxi', 'shùxi', 'shūxi'] },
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
      id: 'hsk4-u29-text',
      title: { en: 'Reading & writing: first day at Haitian', id: 'Membaca & menulis: hari pertama di Haitian' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U29_TEXT },
        { kind: K.ReadPassage, passage: U29_TEXT, question: { prompt: say(['经理', '第', '一', '天', '上午', '带', '丽娜', '做', '了', '什么', '？'], 'What did the manager do with Rina on the first morning?', 'Apa yang dilakukan manajer bersama Rina pada pagi pertama?'), options: [say(['参观', '办公室', '和', '工厂'], 'Showed her round the office and factory', 'Berkeliling kantor dan pabrik'),
          say(['去', '银行', '办事'], 'Went to the bank', 'Ke bank'),
          say(['见', '印度尼西亚', '的', '顾客'], 'Met Indonesian customers', 'Bertemu pelanggan Indonesia'),
          say(['开会', '讨论', '任务'], 'Held a meeting', 'Rapat')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U29_TEXT, question: { prompt: say(['丽娜', '的', '任务', '是', '什么', '？'], 'What is Rina\'s task?', 'Apa tugas Rina?'), options: [say(['管理', '工人'], 'Managing workers', 'Mengelola pekerja'),
          say(['在', '工厂', '工作'], 'Working in the factory', 'Bekerja di pabrik'),
          say(['翻译', '顾客', '发', '来', '的', '邮件'], 'Translating customers\' emails', 'Menerjemahkan surel pelanggan'),
          say(['给', '经理', '开车'], 'Driving for the manager', 'Menyopir untuk manajer')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U29_TEXT, question: { prompt: say(['经理', '提醒', '丽娜', '什么', '？'], 'What did the manager remind Rina of?', 'Apa yang diingatkan manajer kepada Rina?'), options: [say(['多', '跟', '同事', '聊', '天'], 'To chat more with colleagues', 'Lebih banyak mengobrol dengan rekan'),
          say(['按照', '规定', '办事', '，', '不', '能', '迟到'], 'Follow the rules and don\'t be late', 'Ikuti aturan dan jangan terlambat'),
          say(['每', '天', '加', '班'], 'To work late every day', 'Lembur setiap hari'),
          say(['不要', '问', '问题'], 'Not to ask questions', 'Jangan bertanya')], answer: 1 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U29_TALK, question: { prompt: say(['翻译', '好', '的', '邮件', '要', '发', '给', '谁', '？'], 'Who should the translated emails go to?', 'Surel yang sudah diterjemahkan dikirim ke siapa?'), options: [say(['经理'], 'The manager', 'Manajer'),
          say(['顾客'], 'The customer', 'Pelanggan'),
          say(['小', '张'], 'Xiao Zhang', 'Xiao Zhang'),
          say(['工人'], 'The workers', 'Para pekerja')], answer: 2 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U29_TALK, question: { prompt: say(['经理', '对', '丽娜', '说', '了', '什么', '？'], 'What did the manager tell Rina?', 'Apa kata manajer kepada Rina?'), options: [say(['不用', '着急', '，', '按', '自己', '的', '速度', '来'], 'No hurry, go at her own pace', 'Tidak usah buru-buru, ikuti kecepatan sendiri'),
          say(['明天', '要', '翻译', '完'], 'Finish translating by tomorrow', 'Harus selesai besok'),
          say(['不要', '问', '同事'], 'Don\'t ask colleagues', 'Jangan tanya rekan'),
          say(['要', '多', '加', '班'], 'Work more overtime', 'Harus sering lembur')], answer: 0 }, part: { index: 2, of: 2 } },
        { kind: K.Insert, lines: [say(['丽娜', '开始', '在', '海天', '公司', '打工', '。'], 'Rina started working part-time at Haitian.', 'Rina mulai bekerja paruh waktu di Haitian.'),
          say(['经理', '先', '带', '她', '参观', '了', '办公室', '和', '工厂', '。'], 'First the manager showed her round the office and factory.', 'Pertama manajer mengajaknya berkeliling kantor dan pabrik.'),
          say(['接着', '，', '经理', '给', '她', '介绍', '了', '自己', '的', '组', '。'], 'Next he introduced his team.', 'Lalu dia memperkenalkan timnya.'),
          say(['丽娜', '的', '任务', '是', '翻译', '顾客', '发', '来', '的', '邮件', '。'], 'Rina\'s task is translating customers\' emails.', 'Tugas Rina menerjemahkan surel pelanggan.'),
          say(['一', '个', '星期', '之后', '，', '她', '慢', '慢', '适应', '了', '公司', '的', '工作', '。'], 'A week later she had gradually got used to the work.', 'Seminggu kemudian dia perlahan terbiasa dengan pekerjaannya.')], removed: [1, 3], extra: [say(['雅加达', '的', '天气', '很', '热', '。'], 'Jakarta\'s weather is hot.', 'Cuaca Jakarta panas.')] },
        { kind: K.Compose, word: '作为', model: say(['作为', '学生', '，', '我们', '应该', '按时', '完成', '作业', '。'], 'As students, we should finish our homework on time.', 'Sebagai siswa, kita harus menyelesaikan PR tepat waktu.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write about your first day at a new school, job or place: what did you see, who helped you, and how did you get used to it? Write at least 80 characters.', id: 'Tulis tentang hari pertamamu di sekolah, tempat kerja, atau tempat baru: apa yang kamu lihat, siapa yang membantumu, dan bagaimana kamu menyesuaikan diri? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['熟悉', '适应', '作为'], checklist: [{ en: 'I said where it was and what I saw.', id: 'Aku menyebutkan tempatnya dan apa yang kulihat.' }, { en: 'I said who helped me.', id: 'Aku menyebutkan siapa yang membantuku.' }, { en: 'I said how long it took to get used to it (……之后).', id: 'Aku menyebutkan berapa lama sampai terbiasa (……之后).' }], model: [say(['两', '年', '前', '，', '我', '第', '一', '次', '来', '到', '北京', '的', '大学', '。'], 'Two years ago I came to a university in Beijing for the first time.', 'Dua tahun lalu aku pertama kali datang ke universitas di Beijing.'),
          say(['作为', '一', '个', '外国', '学生', '，', '我', '什么', '都', '不', '熟悉', '，', '也', '不', '知道', '去', '哪儿', '买', '东西', '。'], 'As a foreign student I was unfamiliar with everything and didn\'t even know where to shop.', 'Sebagai mahasiswa asing aku tidak terbiasa dengan apa pun, bahkan tidak tahu harus belanja di mana.'),
          say(['第', '一', '天', '，', '一', '个', '中国', '同学', '带', '我', '参观', '了', '学校', '。'], 'On the first day a Chinese classmate showed me round the school.', 'Hari pertama, seorang teman Tiongkok mengajakku berkeliling kampus.'),
          say(['他', '还', '提醒', '我', '，', '上课', '不', '能', '迟到', '。'], 'He also reminded me not to be late for class.', 'Dia juga mengingatkanku agar tidak terlambat masuk kelas.'),
          say(['一', '个', '月', '之后', '，', '我', '已经', '适应', '了', '这里', '的', '生活', '，', '也', '有', '了', '很', '多', '朋友', '。'], 'A month later I had got used to life here and made many friends.', 'Sebulan kemudian aku sudah terbiasa dengan kehidupan di sini dan punya banyak teman.')] },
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
          speaker: Character.Liu,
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
