import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** U27_TEXT is the short text of the unit's reading & writing lesson. */
const U27_TEXT: Passage = {
  title: { en: 'A job ad', id: 'Sebuah lowongan kerja' },
  lines: [
    { sentence: say(['有', '一', '天', '，', '丽娜', '在', '网上', '看', '到', '一', '个', '招聘', '广告', '。'], 'One day Rina saw a job ad online.', 'Suatu hari Rina melihat iklan lowongan kerja di internet.') },
    { sentence: say(['一', '家', '中国', '公司', '正在', '招聘', '会', '说', '中文', '的', '印度尼西亚', '人', '。'], 'A Chinese company was looking for Indonesians who speak Chinese.', 'Sebuah perusahaan Tiongkok mencari orang Indonesia yang bisa berbahasa Mandarin.') },
    { sentence: say(['这', '家', '公司', '专门', '卖', '东西', '给', '印度尼西亚', '的', '顾客', '。'], 'The company sells specially to customers in Indonesia.', 'Perusahaan itu khusus menjual barang kepada pelanggan di Indonesia.') },
    { sentence: say(['广告', '上', '写', '着', '，', '应聘', '的', '人', '要', '有', '一', '年', '以上', '的', '经验', '，', '并且', '每', '个', '星期', '能够', '工作', '三', '天', '。'], 'The ad said applicants needed at least a year\'s experience and had to be able to work three days a week.', 'Iklan itu menyebutkan pelamar harus punya pengalaman minimal satu tahun dan bisa bekerja tiga hari seminggu.') },
    { sentence: say(['丽娜', '还', '没有', '毕业', '，', '以前', '在', '饭馆', '打工', '，', '没有', '别的', '经验', '。'], 'Rina hadn\'t graduated yet; she had worked part-time in a restaurant but had no other experience.', 'Rina belum lulus; dulu dia kerja paruh waktu di restoran, tapi tidak punya pengalaman lain.') },
    { sentence: say(['她', '觉得', '自己', '的', '条件', '不', '太', '符合', '，', '有点儿', '不', '想', '去', '了', '。'], 'She felt she didn\'t quite meet the requirements and was tempted to give up.', 'Dia merasa kurang memenuhi syarat dan agak ingin menyerah.') },
    { sentence: say(['李明', '对', '她', '说', '，', '既然', '你', '这么', '喜欢', '这个', '工作', '，', '就', '试', '一', '试', '吧', '。'], 'Li Ming told her: since you like this job so much, give it a try.', 'Li Ming berkata padanya, karena kamu sangat suka pekerjaan ini, cobalah.') },
    { sentence: say(['他', '还', '说', '，', '公司', '说', '不', '定', '更', '需要', '了解', '两', '个', '国家', '的', '人', '。'], 'He also said the company might well need someone who knows both countries more.', 'Dia juga bilang, siapa tahu perusahaan lebih butuh orang yang memahami dua negara.') },
    { sentence: say(['丽娜', '考虑', '了', '一', '个', '晚上', '，', '最后', '决定', '去', '应聘', '。'], 'Rina thought it over for a night and finally decided to apply.', 'Rina memikirkannya semalaman dan akhirnya memutuskan melamar.') },
    { sentence: say(['她', '认真', '准备', '了', '自己', '的', '材料', '，', '第', '二', '天', '就', '发', '给', '了', '公司', '。'], 'She carefully prepared her papers and sent them to the company the next day.', 'Dia menyiapkan berkasnya dengan sungguh-sungguh dan mengirimnya ke perusahaan keesokan harinya.') },
  ],
};

/** U27_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U27_TALK: Passage = {
  title: { en: 'Pay and hours', id: 'Gaji dan jam kerja' },
  lines: [
    { speaker: Character.Rina, sentence: say(['你好', '，', '我', '想', '问', '一下', '，', '你们', '招聘', '的', '工作', '每', '天', '要', '工作', '几', '个', '小时', '？'], 'Hello, may I ask how many hours a day the job involves?', 'Halo, boleh tanya, pekerjaan ini berapa jam sehari?') },
    { speaker: Character.Manager, sentence: say(['每', '天', '六', '个', '小时', '，', '一', '个', '星期', '三', '天', '。'], 'Six hours a day, three days a week.', 'Enam jam sehari, tiga hari seminggu.') },
    { speaker: Character.Rina, sentence: say(['工资', '是', '怎么', '算', '的', '？'], 'How is the pay worked out?', 'Gajinya dihitung bagaimana?') },
    { speaker: Character.Manager, sentence: say(['一', '个', '小时', '五', '十', '块', '钱', '。'], 'Fifty yuan an hour.', 'Lima puluh yuan per jam.') },
    { speaker: Character.Rina, sentence: say(['我', '还是', '学生', '，', '暂时', '只能', '在', '周末', '和', '星期', '五', '工作', '，', '可以', '吗', '？'], 'I\'m still a student, so for now I can only work Fridays and weekends. Is that all right?', 'Aku masih mahasiswa, untuk sementara hanya bisa bekerja Jumat dan akhir pekan. Boleh?') },
    { speaker: Character.Manager, sentence: say(['可以', '，', '我们', '先', '看', '看', '你', '的', '材料', '，', '再', '跟', '你', '联系', '。'], 'That\'s fine. We\'ll look at your papers first and then get in touch.', 'Boleh. Kami lihat berkasmu dulu, lalu menghubungimu.') },
  ],
};
/**
 * HSK4_UNIT27 is the job-hunting unit: Rina reads a job ad from a Chinese
 * company whose customers are in Indonesia, checks the requirements, gets her
 * papers ready and decides to apply. The syllabus has no 实习, so the course
 * says 打工. It uses 2025 level 1–3 words, level-4 words the plan gives units
 * 1–26, and this unit's level-4 words.
 * Grammar: 〔四级 274〕说不定, 〔四级 330〕既然……，就……, 〔四级 318〕……，并且…….
 * Syllabus tasks: 读招聘信息, 介绍自己的经历. All text is original.
 */
export const HSK4_UNIT27: Unit = {
  id: 'hsk4-u27',
  level: 4,
  title: { en: 'Finding a job', id: 'Mencari kerja' },
  scene: {
    en: 'Rina reads a job ad from a Chinese company with customers in Indonesia and gets ready to apply',
    id: 'Rina membaca lowongan dari perusahaan Tiongkok yang pelanggannya di Indonesia dan bersiap melamar',
  },
  goal: {
    en: 'I can read a job ad and talk about requirements, pay, hours and my experience.',
    id: 'Saya bisa membaca iklan lowongan dan membicarakan persyaratan, gaji, jam kerja, dan pengalaman saya.',
  },
  emblem: '招聘',
  lessons: [
    {
      id: 'hsk4-u27-l1',
      title: { en: 'A job ad', id: 'Sebuah lowongan kerja' },
      teaches: ['招聘', '打工', '单位', '部门', '人员'],
      exercises: [
        {
          kind: K.NewWord,
          word: '招聘',
          example: say(
            ['这', '家', '公司', '正在', '招聘', '翻译', '。'],
            'This company is hiring translators.',
            'Perusahaan ini sedang merekrut penerjemah.',
          ),
        },
        { kind: K.Listen, word: '招聘', options: ['招聘', '照片', '知道'] },
        {
          kind: K.NewWord,
          word: '打工',
          example: say(
            ['丽娜', '想', '去', '中国', '公司', '打工', '。'],
            'Rina wants to work part-time at a Chinese company.',
            'Rina ingin kerja sambilan di perusahaan Tiongkok.',
          ),
        },
        { kind: K.ChooseMeaning, word: '打工', options: ['打工', '打车', '上课'] },
        {
          kind: K.NewWord,
          word: '单位',
          example: say(
            ['他', '的', '单位', '离', '家', '很', '近', '。'],
            'His workplace is close to home.',
            'Tempat kerjanya dekat dari rumah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '部门',
          example: say(
            ['这', '个', '部门', '有', '八', '个', '人', '。'],
            'This department has eight people.',
            'Bagian ini ada delapan orang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '人员',
          example: say(
            ['公司', '要', '招聘', '两', '名', '工作', '人员', '。'],
            'The company wants to hire two staff members.',
            'Perusahaan ingin merekrut dua orang staf.',
          ),
        },
        { kind: K.ChooseMeaning, word: '部门', options: ['部门', '门口', '教室'] },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '想', '去', '中国', '公司', '打工', '。'],
            'Rina wants to work part-time at a Chinese company.',
            'Rina ingin kerja sambilan di perusahaan Tiongkok.',
          ),
          distractors: ['单位', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这', '家', '公司', '招聘', '什么', '人', '？'],
            'Who is this company hiring?',
            'Perusahaan ini merekrut siapa?',
          ),
          options: [
            say(
              ['他', '的', '单位', '离', '家', '很', '近', '。'],
              'His workplace is close to home.',
              'Tempat kerjanya dekat dari rumah.',
            ),
            say(['招聘', '两', '名', '工作', '人员', '。'], 'Two staff members.', 'Dua orang staf.'),
            say(['我', '在', '学校', '学习', '。'], 'I study at school.', 'Saya belajar di sekolah.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '部门', options: ['bùmén', 'búmén', 'bùmèn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '家', '公司', '正在', '招聘', '翻译', '。'],
            'This company is hiring translators.',
            'Perusahaan ini sedang merekrut penerjemah.',
          ),
        },
        { kind: K.Write, word: '部门', char: '部' },
        { kind: K.Match, words: ['招聘', '打工', '单位', '部门', '人员'] },
      ],
    },
    {
      id: 'hsk4-u27-l2',
      title: { en: 'Meeting the requirements', id: 'Memenuhi syarat' },
      teaches: ['条件', '符合', '毕业', '毕业生', '能够'],
      exercises: [
        {
          kind: K.NewWord,
          word: '条件',
          example: say(
            ['这', '个', '工作', '有', '什么', '条件', '？'],
            'What are the requirements for this job?',
            'Apa syarat pekerjaan ini?',
          ),
        },
        {
          kind: K.NewWord,
          word: '符合',
          example: say(
            ['丽娜', '符合', '公司', '的', '条件', '。'],
            "Rina meets the company's requirements.",
            'Rina memenuhi syarat perusahaan.',
          ),
        },
        { kind: K.Listen, word: '符合', options: ['符合', '复习', '服务'] },
        {
          kind: K.NewWord,
          word: '毕业',
          example: say(
            ['我', '哥哥', '去年', '大学', '毕业', '了', '。'],
            'My brother graduated from university last year.',
            'Kakak laki-laki saya lulus kuliah tahun lalu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '毕业', options: ['毕业', '开学', '放假'] },
        {
          kind: K.NewWord,
          word: '毕业生',
          example: say(
            ['这', '家', '公司', '只_zhi', '招聘', '毕业生', '。'],
            'This company only hires graduates.',
            'Perusahaan ini hanya merekrut lulusan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '能够',
          example: say(
            ['我', '能够', '用', '中文', '和', '人', '交流', '。'],
            'I can communicate with people in Chinese.',
            'Saya mampu berkomunikasi dengan orang dalam bahasa Mandarin.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '符合', '公司', '的', '条件', '。'],
            "Rina meets the company's requirements.",
            'Rina memenuhi syarat perusahaan.',
          ),
          distractors: ['毕业生', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(['你', '什么', '时候', '毕业', '？'], 'When will you graduate?', 'Kapan kamu lulus?'),
          options: [
            say(
              ['这', '家', '公司', '只_zhi', '招聘', '毕业生', '。'],
              'This company only hires graduates.',
              'Perusahaan ini hanya merekrut lulusan.',
            ),
            say(
              ['我', '能够', '用', '中文', '和', '人', '交流', '。'],
              'I can communicate in Chinese.',
              'Saya mampu berkomunikasi dalam bahasa Mandarin.',
            ),
            say(['我', '明年', '毕业', '。'], "I'll graduate next year.", 'Saya lulus tahun depan.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '毕业', options: ['bìyè', 'bíyè', 'bìyē'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '能够', '用', '中文', '和', '人', '交流', '。'],
            'I can communicate with people in Chinese.',
            'Saya mampu berkomunikasi dengan orang dalam bahasa Mandarin.',
          ),
        },
        { kind: K.Write, word: '毕业', char: '毕' },
        { kind: K.Match, words: ['条件', '符合', '毕业', '毕业生', '能够'] },
      ],
    },
    {
      id: 'hsk4-u27-l3',
      title: { en: 'Pay and hours', id: 'Gaji dan waktu kerja' },
      teaches: ['工资', '正式', '暂时', '目前', '专门'],
      exercises: [
        {
          kind: K.NewWord,
          word: '工资',
          example: say(
            ['打工', '的', '工资', '不', '太', '高', '。'],
            "Part-time pay isn't very high.",
            'Gaji kerja sambilan tidak terlalu tinggi.',
          ),
        },
        { kind: K.ChooseMeaning, word: '工资', options: ['工资', '工作', '公司'] },
        {
          kind: K.NewWord,
          word: '正式',
          example: say(
            ['丽娜', '还', '不', '是', '正式', '的', '工作', '人员', '。'],
            'Rina is not yet a regular staff member.',
            'Rina belum menjadi staf resmi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '暂时',
          example: say(
            ['我', '暂时', '不', '想', '回', '国', '。'],
            "I don't want to go back home for now.",
            'Untuk sementara saya tidak ingin pulang ke negara saya.',
          ),
        },
        { kind: K.Listen, word: '暂时', options: ['暂时', '再见', '时间'] },
        {
          kind: K.NewWord,
          word: '目前',
          example: say(
            ['目前', '公司', '有', '五', '十', '个', '人', '。'],
            'At present the company has fifty people.',
            'Saat ini perusahaan punya lima puluh orang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '专门',
          example: say(
            ['这', '家', '公司', '专门', '卖', '东西', '给', '印度尼西亚', '的', '顾客', '。'],
            'This company sells specially to customers in Indonesia.',
            'Perusahaan ini khusus menjual barang kepada pelanggan di Indonesia.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['目前', '公司', '有', '五', '十', '个', '人', '。'],
            'At present the company has fifty people.',
            'Saat ini perusahaan punya lima puluh orang.',
          ),
          distractors: ['暂时', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '想', '在', '那儿', '工作', '多', '长', '时间', '？'],
            'How long do you want to work there?',
            'Berapa lama kamu ingin bekerja di sana?',
          ),
          options: [
            say(
              ['我', '暂时', '在', '那儿', '打工', '三', '个', '月', '。'],
              "For now I'll work there part-time for three months.",
              'Untuk sementara saya kerja sambilan di sana tiga bulan.',
            ),
            say(
              ['打工', '的', '工资', '不', '太', '高', '。'],
              "Part-time pay isn't very high.",
              'Gaji kerja sambilan tidak terlalu tinggi.',
            ),
            say(
              ['目前', '公司', '有', '五', '十', '个', '人', '。'],
              'The company has fifty people.',
              'Perusahaan punya lima puluh orang.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '正式', options: ['zhèngshì', 'zhēngshì', 'zhèngshí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '家', '公司', '专门', '卖', '东西', '给', '印度尼西亚', '的', '顾客', '。'],
            'This company sells specially to customers in Indonesia.',
            'Perusahaan ini khusus menjual barang kepada pelanggan di Indonesia.',
          ),
        },
        { kind: K.Write, word: '工资', char: '资' },
        { kind: K.Match, words: ['工资', '正式', '暂时', '目前', '专门'] },
      ],
    },
    {
      id: 'hsk4-u27-l4',
      title: { en: 'Work experience', id: 'Pengalaman kerja' },
      teaches: ['经验', '经历', '从中', '缺少', '缺'],
      exercises: [
        {
          kind: K.NewWord,
          word: '经验',
          example: say(
            ['我', '没有', '工作', '经验', '。'],
            "I don't have any work experience.",
            'Saya tidak punya pengalaman kerja.',
          ),
        },
        { kind: K.ChooseMeaning, word: '经验', options: ['经验', '办法', '考试'] },
        {
          kind: K.NewWord,
          word: '经历',
          example: say(
            ['丽娜', '在', '北京', '的', '经历', '很', '丰富', '。'],
            "Rina's time in Beijing has been full of experiences.",
            'Pengalaman Rina di Beijing sangat kaya.',
          ),
        },
        { kind: K.Listen, word: '经历', options: ['经历', '机会', '记得'] },
        {
          kind: K.NewWord,
          word: '从中',
          example: say(
            ['我', '在', '饭馆', '打工', '了', '一', '年', '，', '从中', '学', '到', '了', '很', '多', '东西', '。'],
            'I worked part-time in a restaurant for a year and learned a lot from it.',
            'Saya kerja sambilan di restoran setahun dan belajar banyak darinya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '缺少',
          example: say(['我', '缺少', '工作', '经验', '。'], 'I lack work experience.', 'Saya kurang pengalaman kerja.'),
        },
        {
          kind: K.NewWord,
          word: '缺',
          example: say(
            ['公司', '现在', '缺', '人', '。'],
            'The company is short of people now.',
            'Perusahaan sekarang kekurangan orang.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(['我', '缺少', '工作', '经验', '。'], 'I lack work experience.', 'Saya kurang pengalaman kerja.'),
          distractors: ['从中', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['你', '有', '工作', '经验', '吗', '？'],
            'Do you have work experience?',
            'Apakah kamu punya pengalaman kerja?',
          ),
          options: [
            say(
              ['公司', '现在', '缺', '人', '。'],
              'The company is short of people now.',
              'Perusahaan sekarang kekurangan orang.',
            ),
            say(
              ['有', '，', '我', '在', '饭馆', '打工', '了', '一', '年', '。'],
              'Yes, I worked part-time in a restaurant for a year.',
              'Ada, saya kerja sambilan di restoran selama setahun.',
            ),
            say(['我', '缺少', '时间', '。'], 'I lack time.', 'Saya kurang waktu.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '经验', options: ['jīngyàn', 'jìngyàn', 'jīngyán'] },
        {
          kind: K.Speak,
          sentence: say(
            ['丽娜', '在', '北京', '的', '经历', '很', '丰富', '。'],
            "Rina's time in Beijing has been full of experiences.",
            'Pengalaman Rina di Beijing sangat kaya.',
          ),
        },
        { kind: K.Write, word: '经验', char: '验' },
        { kind: K.Match, words: ['经验', '经历', '从中', '缺少', '缺'] },
      ],
    },
    {
      id: 'hsk4-u27-l5',
      title: { en: 'Maybe they will call', id: 'Siapa tahu mereka menelepon' },
      teaches: ['应聘', '联系', '竞争', '考虑'],
      exercises: [
        {
          kind: K.NewWord,
          word: '应聘',
          example: say(
            ['丽娜', '去', '一', '家', '中国', '公司', '应聘', '。'],
            'Rina applies for a job at a Chinese company.',
            'Rina melamar kerja di perusahaan Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '联系',
          example: say(
            ['有', '问题', '请', '联系', '我', '。'],
            'Please contact me if you have questions.',
            'Kalau ada pertanyaan, silakan hubungi saya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '竞争',
          example: say(
            ['来', '应聘', '的', '人', '很', '多', '，', '竞争', '很', '大', '。'],
            'Lots of people are applying, so the competition is tough.',
            'Banyak yang melamar, persaingannya ketat.',
          ),
        },
        { kind: K.Listen, word: '竞争', options: ['竞争', '经常', '进去'] },
        {
          kind: K.NewWord,
          word: '考虑',
          example: say(['我', '要', '考虑', '一下', '。'], 'I need to think it over.', 'Saya perlu mempertimbangkannya.'),
        },
        { kind: K.ChooseMeaning, word: '考虑', options: ['考虑', '考试', '准备'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 274〕 说不定: maybe; not certain yet', id: '〔四级 274〕 说不定: mungkin; belum pasti' },
            pattern: '说不定 + guess · ……还说不定',
            rule: {
              en: 'Put 说不定 before a guess to mean "maybe, it could be that": 说不定公司会联系你. At the end, 还说不定 means "it is not certain yet": 我去不去还说不定.',
              id: 'Letakkan 说不定 sebelum dugaan untuk arti "mungkin, bisa jadi": 说不定公司会联系你. Di akhir kalimat, 还说不定 berarti "belum pasti": 我去不去还说不定.',
            },
            examples: [
              say(
                ['说', '不', '定', '公司', '会', '联系', '你', '。'],
                'Maybe the company will contact you.',
                'Siapa tahu perusahaan akan menghubungimu.',
              ),
              say(
                ['我', '去', '不', '去', '还', '说', '不', '定', '。'],
                "It's not certain yet whether I'll go.",
                'Saya pergi atau tidak, belum pasti.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['说', '不', '定', '公司', '会', '联系', '你', '。'],
            'Maybe the company will contact you.',
            'Siapa tahu perusahaan akan menghubungimu.',
          ),
          distractors: ['考虑', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '会', '去', '那', '家', '公司', '应聘', '吗', '？'],
            'Will you apply to that company?',
            'Apakah kamu akan melamar ke perusahaan itu?',
          ),
          options: [
            say(['竞争', '很', '大', '。'], 'The competition is tough.', 'Persaingannya ketat.'),
            say(
              ['有', '问题', '请', '联系', '我', '。'],
              'Please contact me if you have questions.',
              'Kalau ada pertanyaan, silakan hubungi saya.',
            ),
            say(
              ['还', '说', '不', '定', '，', '我', '要', '考虑', '一下', '。'],
              'Not sure yet; I need to think it over.',
              'Belum pasti, saya perlu mempertimbangkannya.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '应聘', options: ['yìngpìn', 'yīngpìn', 'yìngpín'] },
        {
          kind: K.Speak,
          sentence: say(
            ['来', '应聘', '的', '人', '很', '多', '，', '竞争', '很', '大', '。'],
            'Lots of people are applying, so the competition is tough.',
            'Banyak yang melamar, persaingannya ketat.',
          ),
        },
        { kind: K.Write, word: '联系', char: '联' },
        { kind: K.Match, words: ['应聘', '联系', '竞争', '考虑'] },
      ],
    },
    {
      id: 'hsk4-u27-l6',
      title: { en: 'Since you want to go…', id: 'Karena kamu ingin pergi…' },
      teaches: ['接受', '既然', '并且'],
      exercises: [
        {
          kind: K.NewWord,
          word: '接受',
          example: say(
            ['公司', '接受', '了', '丽娜', '的', '申请', '。'],
            "The company accepted Rina's application.",
            'Perusahaan menerima lamaran Rina.',
          ),
        },
        { kind: K.ChooseMeaning, word: '接受', options: ['接受', '休息', '告诉'] },
        {
          kind: K.NewWord,
          word: '既然',
          example: say(
            ['既然', '你', '想', '去', '，', '就', '要', '准备', '好', '。'],
            'Since you want to go, you must get well prepared.',
            'Karena kamu ingin pergi, kamu harus bersiap dengan baik.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 330〕 既然……，就……: since…, then…', id: '〔四级 330〕 既然……，就……: karena (sudah)…, maka…' },
            pattern: '既然 + known fact，(subject +) 就 + conclusion',
            rule: {
              en: 'After 既然 state something that is already true or agreed; after 就 give what follows from it, often advice: 既然下雨了，我们就不去了. Unlike 因为, the first part is a fact both speakers accept.',
              id: 'Setelah 既然 sebutkan hal yang sudah benar atau disepakati; setelah 就 sebutkan akibatnya, sering berupa saran: 既然下雨了，我们就不去了. Berbeda dengan 因为, bagian pertama adalah fakta yang diterima kedua pihak.',
            },
            examples: [
              say(
                ['既然', '下雨', '了', '，', '我们', '就', '不', '去', '了', '。'],
                "Since it's raining, we won't go.",
                'Karena sudah hujan, kita tidak jadi pergi.',
              ),
              say(
                ['既然', '你', '喜欢', '中国', '，', '就', '去', '中国', '打工', '吧', '。'],
                'Since you like China, go and work there.',
                'Karena kamu suka Tiongkok, kerja sambilan saja di sana.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '并且',
          example: say(
            ['丽娜', '准备', '了', '材料', '，', '并且', '练习', '了', '回答', '问题', '。'],
            'Rina got her papers ready and also practised answering questions.',
            'Rina menyiapkan berkas dan juga berlatih menjawab pertanyaan.',
          ),
        },
        { kind: K.Listen, word: '并且', options: ['并且', '而且', '必须'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 318〕 ……，并且……: and also', id: '〔四级 318〕 ……，并且……: dan juga' },
            pattern: 'A，并且 + B',
            rule: {
              en: '并且 joins a second action or point that adds to the first, a little more formal than 而且: 她毕业了，并且找到了工作. It can link verbs or whole clauses.',
              id: '并且 menghubungkan tindakan atau hal kedua yang menambah yang pertama, sedikit lebih formal daripada 而且: 她毕业了，并且找到了工作. Bisa menghubungkan kata kerja atau klausa.',
            },
            examples: [
              say(
                ['他', '会', '说', '中文', '，', '并且', '说', '得', '很', '流利', '。'],
                'He speaks Chinese, and fluently too.',
                'Ia bisa berbahasa Mandarin, dan juga lancar.',
              ),
              say(
                ['她', '毕业', '了', '，', '并且', '找', '到', '了', '工作', '。'],
                'She has graduated and also found a job.',
                'Ia sudah lulus dan juga mendapat pekerjaan.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['既然', '你', '想', '去', '，', '就', '要', '准备', '好', '。'],
            'Since you want to go, you must get well prepared.',
            'Karena kamu ingin pergi, kamu harus bersiap dengan baik.',
          ),
          distractors: ['并且', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['我', '怕', '竞争', '太', '大', '，', '还', '去', '吗', '？'],
            "I'm afraid the competition is too tough. Should I still go?",
            'Saya takut persaingannya terlalu ketat. Masih perlu pergi?',
          ),
          options: [
            say(
              ['公司', '接受', '了', '申请', '。'],
              'The company accepted the application.',
              'Perusahaan menerima lamaran itu.',
            ),
            say(
              ['既然', '想', '去', '，', '就', '去', '试', '试', '吧', '。'],
              'Since you want to go, go and give it a try.',
              'Karena ingin pergi, coba saja.',
            ),
            say(['我', '明年', '毕业', '。'], "I'll graduate next year.", 'Saya lulus tahun depan.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '既然', options: ['jìrán', 'jīrán', 'jìrǎn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['既然', '你', '想', '去', '，', '就', '要', '准备', '好', '。'],
            'Since you want to go, you must get well prepared.',
            'Karena kamu ingin pergi, kamu harus bersiap dengan baik.',
          ),
        },
        { kind: K.Write, word: '既然', char: '既' },
        { kind: K.Match, words: ['接受', '既然', '并且'] },
      ],
    },
    {
      id: 'hsk4-u27-text',
      title: { en: 'Reading & writing: a job ad for me', id: 'Membaca & menulis: lowongan untukku' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U27_TEXT },
        { kind: K.ReadPassage, passage: U27_TEXT, question: { prompt: say(['这', '家', '公司', '在', '招聘', '什么', '人', '？'], 'What kind of person is the company looking for?', 'Perusahaan itu mencari orang seperti apa?'), options: [say(['会', '做饭', '的', '人'], 'Someone who can cook', 'Orang yang bisa memasak'),
          say(['会', '说', '中文', '的', '印度尼西亚', '人'], 'An Indonesian who speaks Chinese', 'Orang Indonesia yang bisa berbahasa Mandarin'),
          say(['刚', '毕业', '的', '大学生'], 'A new graduate', 'Lulusan baru'),
          say(['在', '雅加达', '工作', '的', '人'], 'Someone working in Jakarta', 'Orang yang bekerja di Jakarta')], answer: 1 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U27_TEXT, question: { prompt: say(['丽娜', '为什么', '有点儿', '不', '想', '去', '了', '？'], 'Why was Rina tempted to give up?', 'Kenapa Rina agak ingin menyerah?'), options: [say(['工资', '太', '少'], 'The pay was too low', 'Gajinya terlalu kecil'),
          say(['公司', '太', '远'], 'The company was too far', 'Kantornya terlalu jauh'),
          say(['她', '觉得', '自己', '的', '条件', '不', '太', '符合'], 'She felt she didn\'t quite meet the requirements', 'Dia merasa kurang memenuhi syarat'),
          say(['李明', '不', '让', '她', '去'], 'Li Ming wouldn\'t let her', 'Li Ming tidak mengizinkan')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U27_TEXT, question: { prompt: say(['最后', '丽娜', '做', '了', '什么', '？'], 'What did Rina do in the end?', 'Apa yang akhirnya Rina lakukan?'), options: [say(['去', '饭馆', '打工'], 'Worked in a restaurant', 'Kerja di restoran'),
          say(['回', '雅加达', '了'], 'Went back to Jakarta', 'Pulang ke Jakarta'),
          say(['不', '去', '应聘', '了'], 'Didn\'t apply', 'Tidak jadi melamar'),
          say(['准备', '材料', '，', '去', '应聘'], 'Prepared her papers and applied', 'Menyiapkan berkas dan melamar')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U27_TALK, question: { prompt: say(['这个', '工作', '的', '工资', '怎么', '算', '？'], 'How is the pay for this job worked out?', 'Bagaimana gaji pekerjaan ini dihitung?'), options: [say(['一', '个', '月', '三', '千', '块'], 'Three thousand a month', 'Tiga ribu sebulan'),
          say(['一', '个', '小时', '五', '十', '块', '钱'], 'Fifty yuan an hour', 'Lima puluh yuan per jam'),
          say(['一', '天', '一', '百', '块', '钱'], 'A hundred a day', 'Seratus sehari'),
          say(['一', '个', '星期', '五', '百', '块'], 'Five hundred a week', 'Lima ratus seminggu')], answer: 1 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U27_TALK, question: { prompt: say(['丽娜', '什么', '时候', '能', '工作', '？'], 'When can Rina work?', 'Kapan Rina bisa bekerja?'), options: [say(['每', '天', '都', '能', '工作'], 'Every day', 'Setiap hari'),
          say(['只能', '在', '晚上'], 'Only in the evenings', 'Hanya malam hari'),
          say(['周末', '和', '星期', '五'], 'Fridays and weekends', 'Jumat dan akhir pekan'),
          say(['毕业', '以后'], 'After graduating', 'Setelah lulus')], answer: 2 }, part: { index: 2, of: 2 } },
        { kind: K.Insert, lines: [say(['丽娜', '在', '网上', '看', '到', '一', '个', '招聘', '广告', '。'], 'Rina saw a job ad online.', 'Rina melihat iklan lowongan kerja di internet.'),
          say(['公司', '要', '会', '说', '中文', '的', '印度尼西亚', '人', '。'], 'The company wanted Indonesians who speak Chinese.', 'Perusahaan itu mencari orang Indonesia yang bisa berbahasa Mandarin.'),
          say(['她', '觉得', '自己', '的', '经验', '太', '少', '，', '有点儿', '不', '想', '去', '了', '。'], 'She felt her experience was too little and was tempted to give up.', 'Dia merasa pengalamannya terlalu sedikit dan agak ingin menyerah.'),
          say(['李明', '说', '，', '既然', '你', '喜欢', '，', '就', '试', '一', '试', '吧', '。'], 'Li Ming said: since you like it, give it a try.', 'Li Ming bilang, karena kamu suka, cobalah.'),
          say(['最后', '她', '决定', '去', '应聘', '。'], 'In the end she decided to apply.', 'Akhirnya dia memutuskan melamar.')], removed: [1, 3], extra: [say(['李明', '的', '哥哥', '是', '一', '位', '医生', '。'], 'Li Ming\'s older brother is a doctor.', 'Kakak Li Ming seorang dokter.')] },
        { kind: K.Compose, word: '既然', model: say(['既然', '你', '已经', '决定', '了', '，', '就', '别', '再', '考虑', '了', '。'], 'Since you\'ve already decided, stop thinking it over.', 'Karena kamu sudah memutuskan, jangan dipikirkan lagi.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Imagine you saw a job you would like: what is the job, do you meet its requirements, and why should they choose you? Write at least 80 characters.', id: 'Bayangkan kamu melihat pekerjaan yang kamu inginkan: pekerjaan apa, apakah kamu memenuhi syaratnya, dan kenapa mereka harus memilihmu? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['经验', '符合', '既然'], checklist: [{ en: 'I said what the job is.', id: 'Aku menyebutkan pekerjaannya.' }, { en: 'I compared myself with the requirements.', id: 'Aku membandingkan diriku dengan syaratnya.' }, { en: 'I gave a reason they should choose me.', id: 'Aku memberi alasan mereka harus memilihku.' }], model: [say(['我', '在', '网上', '看', '到', '一', '家', '公司', '正在', '招聘', '会', '说', '中文', '的', '人', '。'], 'I saw online that a company is looking for people who speak Chinese.', 'Aku melihat di internet ada perusahaan yang mencari orang yang bisa berbahasa Mandarin.'),
          say(['他们', '要', '有', '工作', '经验', '的', '人', '，', '并且', '每', '个', '星期', '要', '工作', '四', '天', '。'], 'They want people with work experience who can work four days a week.', 'Mereka mencari orang berpengalaman yang bisa bekerja empat hari seminggu.'),
          say(['以前', '我', '在', '饭馆', '打工', '，', '也', '帮', '朋友', '翻译', '过_guo', '文章', '。'], 'I\'ve worked part-time in a restaurant and have translated articles for friends.', 'Aku pernah kerja paruh waktu di restoran dan menerjemahkan tulisan untuk teman.'),
          say(['虽然', '我', '的', '条件', '不', '是', '都', '符合', '，', '但是', '我', '很', '喜欢', '这个', '工作', '。'], 'Though I don\'t meet every requirement, I really like this job.', 'Meski tidak sepenuhnya memenuhi syarat, aku sangat suka pekerjaan ini.'),
          say(['既然', '有', '这个', '机会', '，', '我', '就', '要', '试', '一', '试', '。'], 'Since there\'s this chance, I\'m going to give it a try.', 'Karena ada kesempatan ini, aku akan mencobanya.')] },
      ],
    },
    {
      id: 'hsk4-u27-l7',
      title: { en: 'Review: applying for a job', id: 'Ulasan: melamar kerja' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '招聘', options: ['招聘', '应聘', '打工'] },
        { kind: K.Listen, word: '目前', options: ['目前', '面前', '以前'] },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            [
              '这',
              '家',
              '公司',
              '正在',
              '招聘',
              '翻译',
              '。',
              '他们',
              '的',
              '顾客',
              '都',
              '在',
              '印度尼西亚',
              '。',
              '条件',
              '是',
              '能够',
              '说',
              '中文',
              '，',
              '并且',
              '有',
              '工作',
              '经验',
              '。',
              '可以',
              '先',
              '打工',
              '三',
              '个',
              '月',
              '。',
              '这',
              '家',
              '公司',
              '招聘',
              '什么',
              '人',
              '？',
            ],
            'This company is hiring translators. Their customers are all in Indonesia. You must be able to speak Chinese and have work experience. You can start with three months of part-time work. Who is this company hiring?',
            'Perusahaan ini sedang merekrut penerjemah. Pelanggan mereka semua di Indonesia. Syaratnya mampu berbahasa Mandarin dan punya pengalaman kerja. Bisa kerja sambilan dulu tiga bulan. Perusahaan ini merekrut siapa?',
          ),
          options: [
            say(['大学', '老师', '。'], 'University teachers.', 'Dosen.'),
            say(
              ['会', '说', '中文', '，', '并且', '有', '经验', '的', '翻译', '。'],
              'Translators who speak Chinese and have experience.',
              'Penerjemah yang bisa berbahasa Mandarin dan berpengalaman.',
            ),
            say(['专门', '做', '饭', '的', '人', '。'], 'People who only cook.', 'Orang yang khusus memasak.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['请', '你', '介绍', '一下', '你', '的', '经历', '。'],
            'Please tell me about your experience.',
            'Tolong ceritakan pengalamanmu.',
          ),
          options: [
            say(
              ['公司', '现在', '缺', '人', '。'],
              'The company is short of people now.',
              'Perusahaan sekarang kekurangan orang.',
            ),
            say(['竞争', '很', '大', '。'], 'The competition is tough.', 'Persaingannya ketat.'),
            say(
              ['我', '去年', '大学', '毕业', '，', '在', '一', '家', '公司', '打工', '了', '半', '年', '。'],
              'I graduated last year and worked part-time at a company for half a year.',
              'Saya lulus kuliah tahun lalu dan kerja sambilan di sebuah perusahaan setengah tahun.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '符合', '条件', '，', '并且', '有', '经验', '。'],
            'I meet the requirements and also have experience.',
            'Saya memenuhi syarat dan juga berpengalaman.',
          ),
          distractors: ['既然', '缺少'],
        },
        { kind: K.Tone, word: '工资', options: ['gōngzī', 'gòngzī', 'gōngzǐ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '符合', '条件', '，', '并且', '有', '经验', '。'],
            'I meet the requirements and also have experience.',
            'Saya memenuhi syarat dan juga berpengalaman.',
          ),
        },
        { kind: K.Write, word: '单位', char: '单' },
        { kind: K.Match, words: ['招聘', '单位', '毕业生', '目前', '竞争'] },
      ],
    },
  ],
};
