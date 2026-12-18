import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** NEWS — News: a new class at a vocational school. */
const NEWS: Passage = {
  title: { en: 'News: a new class at a vocational school', id: 'Berita: kelas baru di sekolah kejuruan' },
  lines: [
    { sentence: say(['这个', '月', '，', '雅加达', '一', '所', '职业', '学校', '和', '一', '家', '中国', '公司', '一起', '设立', '了', '一', '个', '新', '的', '技术', '班', '。'], 'Early this month, a Jakarta vocational school set up a new technical class with a Chinese company.', 'Awal bulan ini, sebuah sekolah kejuruan di Jakarta bekerja sama dengan perusahaan Tiongkok membuka kelas teknik baru.') },
    { sentence: say(['这个', '班', '面向', '十', '八', '岁', '到', '二', '十', '五', '岁', '的', '年轻', '人', '，', '第', '一', '年', '录取', '了', '六', '十', '名', '学生', '。'], 'The class is aimed at young people aged 18 to 25 and admitted sixty students in its first year.', 'Kelas ini ditujukan untuk anak muda berusia 18 sampai 25 tahun dan tahun pertama menerima enam puluh siswa.') },
    { sentence: say(['学生', '们', '上午', '学', '语文', '和', '中文', '，', '下午', '到', '工厂', '实践', '，', '由', '中国', '工程师', '指导', '。'], 'Students study language and Chinese in the morning and practise at a factory in the afternoon, guided by Chinese engineers.', 'Siswa belajar bahasa dan bahasa Mandarin pada pagi hari, sore harinya praktik di pabrik dengan bimbingan insinyur Tiongkok.') },
    { sentence: say(['学校', '的', '主任', '介绍', '，', '现在', '有的', '年轻', '人', '大学', '毕业', '了', '也', '找', '不', '到', '工作', '，', '失业', '的', '人', '不', '少', '。'], 'The school’s director says some young people can’t find work even after university, and many are unemployed.', 'Kepala sekolah menjelaskan, sekarang ada anak muda yang lulus kuliah pun tidak mendapat pekerjaan, dan banyak yang menganggur.') },
    { sentence: say(['他', '认为', '，', '找', '工作', '不', '是', '光', '会', '考试', '就', '可以', '，', '还', '要', '会', '动手', '。'], 'He believes finding work isn’t just about passing exams; you also need to be good with your hands.', 'Menurutnya, mencari kerja bukan cuma soal pandai ujian, tetapi juga harus bisa praktik.') },
    { sentence: say(['学校', '设立', '这个', '班', '，', '为', '的', '是', '让', '学生', '毕业', '以后', '能', '更', '快', '就业', '。'], 'The school set up the class so that students can get jobs faster after graduating.', 'Sekolah membuka kelas ini agar siswa bisa lebih cepat mendapat pekerjaan setelah lulus.') },
    { sentence: say(['学生', '在', '学校', '学习', '两', '年', '，', '学分', '够', '了', '以后', '，', '还', '要', '去', '公司', '实习', '半', '年', '。'], 'Students study two years at school and, once they have enough credits, do a six-month internship at the company.', 'Siswa belajar dua tahun di sekolah, dan setelah SKS-nya cukup, mereka magang setengah tahun di perusahaan.') },
    { sentence: say(['个别', '学生', '以前', '在', '大学', '读', '过_guo', '书', '，', '后来', '决定', '换', '一', '条', '路', '。'], 'A few students had studied at university before and later decided to take another path.', 'Sebagian kecil siswa pernah kuliah, lalu memutuskan mengambil jalan lain.') },
    { sentence: say(['一', '位', '女', '学生', '说', '，', '她', '以前', '在', '大学', '读', '历史', '系', '，', '觉得', '学', '的', '东西', '跟', '工作', '没有', '关系', '。'], 'One young woman says she used to study in a university history department and felt what she learned had nothing to do with work.', 'Seorang siswi bercerita, dulu dia kuliah di jurusan sejarah dan merasa yang dipelajari tidak ada hubungannya dengan pekerjaan.') },
    { sentence: say(['现在', '她', '每', '天', '都', '能', '学', '到', '有用', '的', '技术', '，', '对', '将来', '很', '有', '信心', '。'], 'Now she learns useful skills every day and feels confident about the future.', 'Sekarang setiap hari dia belajar keterampilan yang berguna dan yakin akan masa depannya.') },
    { sentence: say(['除了', '两', '年', '的', '班', '，', '学校', '还', '开', '了', '很', '多', '短期', '课程', '，', '大家', '可以', '在', '网上', '咨询', '和', '报名', '。'], 'Besides the two-year class, the school runs many short courses; people can ask and sign up online.', 'Selain kelas dua tahun, sekolah juga membuka banyak kursus jangka pendek; orang bisa berkonsultasi dan mendaftar secara daring.') },
    { sentence: say(['有的', '教育', '机构', '认为', '，', '这', '种', '把', '学习', '和', '工作', '综合', '起来', '的', '方法', '，', '值得', '更', '多', '学校', '学习', '。'], 'Some education bodies think this way of combining study and work is worth copying by more schools.', 'Beberapa lembaga pendidikan menilai cara memadukan belajar dan bekerja ini layak ditiru lebih banyak sekolah.') },
  ],
};

/** CALL — Listening: my brother’s choice. */
const CALL: Passage = {
  title: { en: 'Listening: my brother’s choice', id: 'Mendengar: pilihan adikku' },
  lines: [
    { speaker: Character.Rina, sentence: say(['李明', '，', '我', '弟弟', '今年', '要', '升', '大学', '了', '，', '可是', '他', '想', '去', '读', '职业', '学校', '。'], 'Li Ming, my brother is due to go to university this year, but he wants to go to a vocational school.', 'Li Ming, adikku tahun ini mau masuk kuliah, tapi dia ingin sekolah kejuruan.') },
    { speaker: Character.Li, sentence: say(['那', '挺', '好', '的', '呀', '。', '现在', '很', '多', '职业', '学校', '都', '很', '受', '欢迎', '。'], 'That’s fine. Lots of vocational schools are popular now.', 'Bagus dong. Sekarang banyak sekolah kejuruan yang populer.') },
    { speaker: Character.Rina, sentence: say(['我', '爸爸', '妈妈', '有点儿', '担心', '，', '觉得', '他', '以后', '找', '工作', '不', '容易', '。'], 'My parents are a bit worried that he won’t find work easily later.', 'Orang tuaku agak khawatir dia nanti susah mencari kerja.') },
    { speaker: Character.Li, sentence: say(['其实', '不', '一定', '。', '很', '多', '学校', '跟', '公司', '一起', '培养', '学生', '，', '学生', '一', '毕业', '就', '能', '就业', '。'], 'Not necessarily. Many schools work with companies, so students get jobs as soon as they graduate.', 'Belum tentu. Banyak sekolah bekerja sama dengan perusahaan, jadi siswa begitu lulus langsung bekerja.') },
    { speaker: Character.Rina, sentence: say(['他', '小时候', '想', '当', '飞行员', '，', '可是', '他', '的', '眼睛', '不', '太', '好', '。'], 'As a kid he wanted to be a pilot, but his eyesight isn’t great.', 'Waktu kecil dia ingin jadi pilot, tapi matanya kurang bagus.') },
    { speaker: Character.Li, sentence: say(['那', '可以', '考虑', '别的', '工作', '，', '比如', '学', '技术', '，', '将来', '当', '工程师', '。'], 'Then he could think about other work, like learning a trade and becoming an engineer.', 'Kalau begitu bisa pertimbangkan pekerjaan lain, misalnya belajar teknik dan jadi insinyur.') },
    { speaker: Character.Rina, sentence: say(['他', '说', '他', '喜欢', '动手', '，', '不', '喜欢', '每', '天', '坐', '着', '看', '书', '。'], 'He says he likes working with his hands, not sitting reading all day.', 'Dia bilang dia suka praktik, tidak suka duduk membaca setiap hari.') },
    { speaker: Character.Li, sentence: say(['那', '就', '让', '他', '先', '去', '学校', '咨询', '一下', '，', '了解', '清楚', '再', '报名', '。'], 'Then let him go and ask at the school first, and sign up once he understands it all.', 'Kalau begitu suruh dia berkonsultasi dulu ke sekolah, setelah jelas baru mendaftar.') },
    { speaker: Character.Rina, sentence: say(['好', '主意', '，', '这个', '周末', '我', '陪', '他', '去', '。'], 'Good idea. I’ll go with him this weekend.', 'Ide bagus, akhir pekan ini aku temani dia.') },
  ],
};

/** STORY — A classmate finds his way (not Rina's brother, who is only now choosing a school). */
const STORY: Passage = {
  title: { en: 'My classmate finds his way', id: 'Temanku menemukan jalannya' },
  lines: [
    { sentence: say(['我', '有', '一', '个', '同学', '，', '高中', '毕业', '以后', '没有', '升', '大学', '，', '去', '了', '一', '所', '职业', '学校', '。'], 'One of my classmates didn’t go on to university after high school but went to a vocational school.', 'Seorang teman sekelasku tidak melanjutkan kuliah setelah lulus SMA, tetapi masuk sekolah kejuruan.') },
    { sentence: say(['他', '每', '天', '在', '学校', '动手', '实践', '，', '学', '得', '很', '认真', '。'], 'He practised hands-on at school every day and studied hard.', 'Setiap hari dia praktik di sekolah dan belajar dengan sungguh-sungguh.') },
    { sentence: say(['第', '二', '年', '，', '学校', '安排', '他', '去', '一', '家', '公司', '实习', '。'], 'In the second year, the school arranged an internship for him at a company.', 'Tahun kedua, sekolah mengatur dia magang di sebuah perusahaan.') },
    { sentence: say(['一', '位', '工程师', '耐心', '地', '指导', '他', '，', '他', '进', '步', '得', '很', '快', '。'], 'An engineer guided him patiently, and he made quick progress.', 'Seorang insinyur membimbingnya dengan sabar, dan dia cepat maju.') },
    { sentence: say(['毕业', '以后', '，', '他', '马上', '就业', '了', '，', '他', '的', '父母', '也', '放心', '了', '。'], 'After graduating he got a job right away, and his parents stopped worrying.', 'Setelah lulus dia langsung bekerja, dan orang tuanya pun lega.') },
  ],
};

/**
 * HSK5_UNIT13 — Rina's column reports on a Jakarta vocational school that teaches Chinese and hands-on skills, while her younger brother weighs university against a vocational school.
 * Uses 2025 levels 1–4, HSK 5 words of earlier units and this unit's level-5 words only.
 * Grammar: 〔五级 405〕 不是……，还/还是…… and 〔五级 406〕 ……，为的是……. All text is original.
 */
export const HSK5_UNIT13: Unit = {
  id: 'hsk5-u13',
  level: 5,
  title: { en: 'School and skills', id: 'Sekolah dan keterampilan' },
  scene: { en: 'Rina reports on a vocational school, and her brother chooses his path', id: 'Rina meliput sekolah kejuruan, dan adiknya memilih jalannya' },
  goal: {
    en: 'I can talk about subjects, admissions and practical skills, and fill in an application.',
    id: 'Saya bisa membicarakan mata pelajaran, penerimaan siswa, dan keterampilan praktis, serta mengisi formulir pendaftaran.',
  },
  emblem: '实践',
  lessons: [
    {
      id: 'hsk5-u13-l1',
      title: { en: 'Subjects and admission', id: 'Mata pelajaran dan penerimaan' },
      teaches: ['语文', '学科', '学分', '系', '所', '录取', '报到', '升', '综合'],
      exercises: [
        { kind: K.NewWord, word: '语文', example: say(['弟弟', '最', '喜欢', '的', '课', '是', '语文', '。'], 'My brother’s favourite class is language and literature.', 'Pelajaran favorit adikku adalah bahasa dan sastra.') },
        { kind: K.NewWord, word: '学科', example: say(['数学', '是', '一', '门', '很', '重要', '的', '学科', '。'], 'Maths is a very important subject.', 'Matematika adalah bidang ilmu yang sangat penting.') },
        { kind: K.ChooseMeaning, word: '学科', options: ['学科', '学分', '学期'] },
        { kind: K.NewWord, word: '学分', example: say(['这', '门', '课', '有', '三', '个', '学分', '。'], 'This course is worth three credits.', 'Mata kuliah ini bernilai tiga SKS.') },
        { kind: K.NewWord, word: '系', example: say(['她', '是', '中文', '系', '的', '学生', '。'], 'She is a student in the Chinese department.', 'Dia mahasiswa jurusan bahasa Mandarin.') },
        { kind: K.Listen, word: '系', options: ['系', '洗', '西'] },
        { kind: K.NewWord, word: '所', example: say(['这', '所', '学校', '有', '一', '百', '多', '年', '的', '历史', '。'], 'This school has a history of over a hundred years.', 'Sekolah ini punya sejarah lebih dari seratus tahun.') },
        { kind: K.NewWord, word: '录取', example: say(['他', '被', '一', '所有', '名', '的', '大学', '录取', '了', '。'], 'He was admitted by a famous university.', 'Dia diterima di sebuah universitas terkenal.') },
        { kind: K.ChooseMeaning, word: '录取', options: ['录取', '报到', '综合'] },
        { kind: K.NewWord, word: '报到', example: say(['新', '生', '九', '月', '一', '号', '到', '学校', '报到', '。'], 'New students register at school on 1 September.', 'Mahasiswa baru mendaftar ulang di kampus tanggal 1 September.') },
        { kind: K.Listen, word: '报到', options: ['报到', '报名', '保护'] },
        { kind: K.NewWord, word: '升', example: say(['他', '儿子', '明年', '要', '升', '高中', '了', '。'], 'His son goes up to high school next year.', 'Anak laki-lakinya tahun depan naik ke SMA.') },
        { kind: K.NewWord, word: '综合', example: say(['我们', '要', '综合', '考虑', '各个', '方面', '的', '意见', '。'], 'We need to consider the opinions from every side together.', 'Kita harus mempertimbangkan pendapat dari semua pihak secara menyeluruh.') },
        { kind: K.Listen, word: '综合', options: ['综合', '总是', '重视'] },
        { kind: K.Collocate, pairs: [['按时', '报到'], ['录取', '通知'], ['综合', '考虑'], ['语文', '老师']] },
        { kind: K.Build, sentence: say(['她', '被', '这', '所', '大学', '的', '中文', '系', '录取', '了', '。'], 'She was admitted to this university’s Chinese department.', 'Dia diterima di jurusan bahasa Mandarin universitas ini.'), distractors: ['升', '学分'] },
        { kind: K.Build, sentence: say(['新', '学期', '开始', '了', '，', '学生', '们', '都', '来', '学校', '报到', '。'], 'The new term has started, and the students are all registering at school.', 'Semester baru dimulai, para siswa datang mendaftar ulang ke sekolah.'), distractors: ['语文', '综合'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '弟弟', '被', '哪', '所', '大学', '录取', '了', '？'], 'Which university admitted your brother?', 'Adikmu diterima di universitas mana?'), options: [say(['他', '还', '在', '等', '通知', '呢', '。'], 'He’s still waiting to hear.', 'Dia masih menunggu pengumuman.'), say(['他', '每', '天', '早上', '跑步', '。'], 'He runs every morning.', 'Dia lari setiap pagi.'), say(['这', '所', '大学', '的', '饭', '很', '好吃', '。'], 'This university’s food is tasty.', 'Makanan di universitas ini enak.')], answer: 0 },
        { kind: K.Match, words: ['语文', '学分', '升', '所'] },
      ],
    },
    {
      id: 'hsk5-u13-l2',
      title: { en: 'Learning by doing', id: 'Belajar sambil praktik' },
      teaches: ['实践', '实习', '动手', '指导', '工程师', '飞行员', '短期', '特殊'],
      exercises: [
        { kind: K.NewWord, word: '实践', example: say(['书', '上', '的', '知识', '要', '在', '实践', '中', '用', '起来', '。'], 'Knowledge from books must be tested in practice.', 'Ilmu dari buku harus diuji dalam praktik.') },
        { kind: K.NewWord, word: '实习', example: say(['她', '暑假', '在', '一', '家', '公司', '实习', '。'], 'She did an internship at a company in the summer holidays.', 'Dia magang di sebuah perusahaan saat liburan musim panas.') },
        { kind: K.ChooseMeaning, word: '实习', options: ['实习', '实践', '指导'] },
        { kind: K.NewWord, word: '动手', example: say(['这', '门', '课', '要求', '学生', '自己', '动手', '做', '。'], 'This course requires students to do things with their own hands.', 'Mata pelajaran ini mengharuskan siswa mengerjakan sendiri.'), collocations: [say(['自己', '动手'], 'do it yourself', 'kerjakan sendiri')] },
        { kind: K.Listen, word: '动手', options: ['动手', '动物', '东北'] },
        { kind: K.NewWord, word: '指导', example: say(['老师', '认真', '地', '指导', '我们', '写', '文章', '。'], 'The teacher carefully guided us in writing essays.', 'Guru membimbing kami menulis karangan dengan sungguh-sungguh.') },
        { kind: K.NewWord, word: '工程师', example: say(['她', '的', '哥哥', '是', '一', '名', '工程师', '。'], 'Her brother is an engineer.', 'Kakak laki-lakinya seorang insinyur.') },
        { kind: K.NewWord, word: '飞行员', example: say(['他', '从小', '就', '想', '当', '飞行员', '。'], 'He has wanted to be a pilot since he was little.', 'Sejak kecil dia ingin jadi pilot.') },
        { kind: K.ChooseMeaning, word: '飞行员', options: ['飞行员', '工程师', '服务员'] },
        { kind: K.NewWord, word: '短期', example: say(['我', '想', '报名', '参加', '一', '个', '短期', '的', '中文', '班', '。'], 'I want to sign up for a short Chinese course.', 'Aku ingin mendaftar kelas bahasa Mandarin jangka pendek.') },
        { kind: K.Listen, word: '短期', options: ['短期', '当时', '电视'] },
        { kind: K.NewWord, word: '特殊', example: say(['这个', '学校', '为', '特殊', '的', '孩子', '提供', '帮助', '。'], 'This school helps children with special needs.', 'Sekolah ini membantu anak-anak berkebutuhan khusus.') },
        { kind: K.Collocate, pairs: [['自己', '动手'], ['短期', '课程'], ['特殊', '情况'], ['认真', '指导']] },
        { kind: K.Build, sentence: say(['学生', '们', '在', '工程师', '的', '指导', '下', '动手', '实践', '。'], 'The students practise hands-on under the engineers’ guidance.', 'Para siswa praktik langsung di bawah bimbingan insinyur.'), distractors: ['短期', '特殊'] },
        { kind: K.Build, sentence: say(['她', '下', '个', '月', '去', '一', '家', '公司', '实习', '。'], 'She’ll do an internship at a company next month.', 'Bulan depan dia magang di sebuah perusahaan.'), distractors: ['飞行员', '动手'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['这个', '短期', '班', '学', '什么', '？'], 'What does this short course teach?', 'Kursus jangka pendek ini belajar apa?'), options: [say(['主要', '是', '动手', '实践', '，', '学', '一些', '有用', '的', '技术', '。'], 'Mainly hands-on practice and some practical skills.', 'Terutama praktik langsung dan belajar keterampilan praktis.'), say(['我', '昨天', '去', '机场', '接', '朋友', '了', '。'], 'I picked up a friend at the airport yesterday.', 'Kemarin aku menjemput teman di bandara.'), say(['飞行员', '的', '工作', '很', '累', '。'], 'A pilot’s work is tiring.', 'Pekerjaan pilot melelahkan.')], answer: 0 },
        { kind: K.Match, words: ['实践', '指导', '工程师', '特殊'] },
      ],
    },
    {
      id: 'hsk5-u13-l3',
      title: { en: 'Finding a job', id: 'Mencari pekerjaan' },
      teaches: ['就业', '失业', '公务员', '机构', '设立', '面向', '主任', '咨询'],
      exercises: [
        { kind: K.NewWord, word: '就业', example: say(['学校', '帮助', '毕业生', '就业', '。'], 'The school helps graduates find jobs.', 'Sekolah membantu lulusan mendapat pekerjaan.'), collocations: [say(['帮助', '就业'], 'help people find jobs', 'membantu mendapat pekerjaan')] },
        { kind: K.NewWord, word: '失业', example: say(['他', '失业', '半', '年', '了', '，', '还', '在', '找', '工作', '。'], 'He has been out of work for half a year and is still looking.', 'Dia sudah menganggur setengah tahun dan masih mencari kerja.') },
        { kind: K.Contrast, words: ['就业', '失业'], note: { en: '就业 means getting or having a job. 失业 means losing your job or being out of work.', id: '就业 berarti mendapat atau punya pekerjaan. 失业 berarti kehilangan pekerjaan atau menganggur.' }, sentence: say(['去年', '他', '失业', '了', '，', '心情', '很', '不', '好', '。'], 'Last year he lost his job and felt very low.', 'Tahun lalu dia kehilangan pekerjaan dan suasana hatinya buruk.') },
        { kind: K.NewWord, word: '公务员', example: say(['她', '大学', '毕业', '以后', '考', '上', '了', '公务员', '。'], 'After university she passed the exam to become a civil servant.', 'Setelah lulus kuliah dia lulus ujian menjadi pegawai negeri.') },
        { kind: K.Listen, word: '公务员', options: ['公务员', '工程师', '服务员'] },
        { kind: K.NewWord, word: '机构', example: say(['这', '是', '一', '家', '教育', '机构', '。'], 'This is an education organization.', 'Ini sebuah lembaga pendidikan.') },
        { kind: K.NewWord, word: '设立', example: say(['这个', '城市', '设立', '了', '一', '个', '帮助', '大家', '就业', '的', '机构', '。'], 'The city has set up an organization to help people find jobs.', 'Kota ini mendirikan lembaga untuk membantu orang mendapat pekerjaan.') },
        { kind: K.ChooseMeaning, word: '设立', options: ['设立', '面向', '咨询'] },
        { kind: K.NewWord, word: '面向', example: say(['这个', '课程', '面向', '所有', '的', '成人', '。'], 'This course is open to all adults.', 'Kursus ini ditujukan untuk semua orang dewasa.') },
        { kind: K.NewWord, word: '主任', example: say(['我们', '系', '的', '主任', '是', '一', '位', '女', '教授', '。'], 'The head of our department is a female professor.', 'Ketua jurusan kami seorang profesor perempuan.') },
        { kind: K.Listen, word: '主任', options: ['主任', '主意', '注意'] },
        { kind: K.NewWord, word: '咨询', example: say(['有', '问题', '可以', '打电话', '咨询', '。'], 'If you have questions, you can call to ask.', 'Kalau ada pertanyaan bisa menelepon untuk konsultasi.') },
        { kind: K.Collocate, pairs: [['教育', '机构'], ['打电话', '咨询'], ['面向', '社会'], ['设立', '学校']] },
        { kind: K.Build, sentence: say(['这个', '中', '心', '面向', '失业', '的', '年轻', '人', '。'], 'This centre is aimed at unemployed young people.', 'Pusat ini ditujukan untuk anak muda yang menganggur.'), distractors: ['主任', '咨询'] },
        { kind: K.Build, sentence: say(['主任', '欢迎', '大家', '来', '学校', '咨询', '。'], 'The director welcomes everyone to come to the school and ask.', 'Kepala sekolah mempersilakan semua orang datang berkonsultasi.'), distractors: ['机构', '就业'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['毕业', '以后', '你', '想', '做', '什么', '？'], 'What do you want to do after graduating?', 'Setelah lulus kamu ingin bekerja apa?'), options: [say(['我', '想', '考', '公务员', '。'], 'I want to take the civil-service exam.', 'Aku ingin ikut ujian pegawai negeri.'), say(['我', '已经', '吃', '过_guo', '了', '。'], 'I’ve already eaten.', 'Aku sudah makan.'), say(['学校', '门口', '有', '很', '多', '车', '。'], 'There are lots of cars at the school gate.', 'Di depan sekolah banyak mobil.')], answer: 0 },
        { kind: K.Match, words: ['就业', '失业', '公务员', '面向'] },
      ],
    },
    {
      id: 'hsk5-u13-l4',
      title: { en: 'Filling in the application', id: 'Mengisi formulir pendaftaran' },
      teaches: ['提交', '填', '修改', '补充', '不足', '充分', '个别', '义务'],
      exercises: [
        { kind: K.NewWord, word: '提交', example: say(['请', '在', '星期', '五', '以前', '提交', '申请', '。'], 'Please submit your application before Friday.', 'Harap serahkan lamaran sebelum hari Jumat.'), collocations: [say(['提交', '申请'], 'submit an application', 'menyerahkan lamaran')] },
        { kind: K.NewWord, word: '填', example: say(['请', '把', '你', '的', '名字', '填', '在', '这里', '。'], 'Please fill in your name here.', 'Silakan isi namamu di sini.') },
        { kind: K.ChooseMeaning, word: '填', options: ['填', '写', '签'] },
        { kind: K.NewWord, word: '修改', example: say(['老师', '帮', '我', '修改', '了', '文章', '。'], 'The teacher helped me revise my essay.', 'Guru membantuku merevisi karanganku.') },
        { kind: K.Listen, word: '修改', options: ['修改', '休息', '修理'] },
        { kind: K.NewWord, word: '补充', example: say(['我', '想', '补充', '一', '点', '。'], 'I’d like to add a point.', 'Aku ingin menambahkan satu hal.') },
        { kind: K.NewWord, word: '不足', example: say(['我们', '的', '经验', '还', '有', '很', '多', '不足', '。'], 'Our experience still falls short in many ways.', 'Pengalaman kami masih banyak kekurangannya.') },
        { kind: K.ChooseMeaning, word: '不足', options: ['不足', '补充', '充分'] },
        { kind: K.NewWord, word: '充分', example: say(['考试', '以前', '要', '做', '好', '充分', '的', '准备', '。'], 'Before an exam you need to prepare fully.', 'Sebelum ujian harus bersiap dengan matang.'), collocations: [say(['充分', '的', '准备'], 'full preparation', 'persiapan yang matang')] },
        { kind: K.NewWord, word: '个别', example: say(['个别', '学生', '还', '没有', '交', '作业', '。'], 'A few students still haven’t handed in their homework.', 'Ada beberapa siswa yang belum mengumpulkan PR.') },
        { kind: K.Listen, word: '个别', options: ['个别', '各位', '告别'] },
        { kind: K.NewWord, word: '义务', example: say(['周末', '她', '在', '学校', '做', '义务', '老师', '。'], 'At weekends she is a volunteer teacher at a school.', 'Setiap akhir pekan dia menjadi guru sukarela di sekolah.') },
        { kind: K.Collocate, pairs: [['提交', '申请'], ['充分', '准备'], ['修改', '文章'], ['补充', '意见']] },
        { kind: K.Build, sentence: say(['请', '你', '填', '好', '表', '以后', '再', '提交', '。'], 'Please fill in the form before submitting it.', 'Silakan isi formulirnya dulu baru diserahkan.'), distractors: ['不足', '义务'] },
        { kind: K.Build, sentence: say(['老师', '帮', '我', '修改', '了', '申请', '里', '的', '不足', '。'], 'The teacher helped me fix the weak points in my application.', 'Guru membantuku memperbaiki kekurangan dalam lamaranku.'), distractors: ['个别', '充分'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['申请', '提交', '了', '吗', '？'], 'Have you submitted the application?', 'Lamarannya sudah diserahkan?'), options: [say(['还', '没有', '，', '我', '还', '要', '修改', '一下', '。'], 'Not yet, I need to revise it a bit.', 'Belum, aku masih harus merevisinya.'), say(['我', '很', '喜欢', '喝', '咖啡', '。'], 'I really like coffee.', 'Aku suka sekali kopi.'), say(['他', '是', '一', '个', '飞行员', '。'], 'He’s a pilot.', 'Dia seorang pilot.')], answer: 0 },
        { kind: K.Match, words: ['提交', '补充', '个别', '义务'] },
      ],
    },
    {
      id: 'hsk5-u13-l5',
      title: { en: 'Reading: a new class at a vocational school', id: 'Membaca: kelas baru di sekolah kejuruan' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: NEWS },
        { kind: K.Grammar, card: { title: { en: '〔五级 405〕 不是……，还/还是……: not just …, you also …', id: '〔五级 405〕 不是……，还/还是……: bukan hanya …, tetapi juga …' }, pattern: '不是 + （光）A + 就……，还 / 还是 + B', rule: { en: 'The first half says A alone is not enough; the second half, with 还 or 还是, adds what is also needed. 光 "only" often goes after 不是.', id: 'Bagian pertama menyatakan A saja tidak cukup; bagian kedua, dengan 还 atau 还是, menambahkan apa yang juga diperlukan. 光 "hanya" sering diletakkan sesudah 不是.' }, examples: [say(['找', '工作', '不', '是', '光', '会', '考试', '就', '可以', '，', '还', '要', '会', '动手', '。'], 'Finding work isn’t just about passing exams; you also need to be good with your hands.', 'Mencari kerja bukan cuma soal pandai ujian, tetapi juga harus bisa praktik.'), say(['这个', '问题', '不', '是', '一', '个', '人', '就', '能', '解决', '的', '，', '还是', '需要', '大家', '帮忙', '。'], 'This problem can’t be solved by one person; it still needs everyone’s help.', 'Masalah ini bukan bisa diselesaikan satu orang, tetap perlu bantuan semua orang.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 406〕 ……，为的是……: the reason is to …', id: '〔五级 406〕 ……，为的是……: tujuannya adalah …' }, pattern: '做某事，为的是 + 目的', rule: { en: 'Say the action first, then give its purpose with 为的是 "the aim is". It is a little more formal than 为了 and always comes in the second half.', id: 'Sebutkan tindakannya dulu, lalu tujuannya dengan 为的是 "tujuannya adalah". Sedikit lebih formal daripada 为了 dan selalu di bagian kedua kalimat.' }, examples: [say(['学校', '设立', '这个', '班', '，', '为', '的', '是', '让', '学生', '毕业', '以后', '能', '更', '快', '就业', '。'], 'The school set up the class so that students can get jobs faster after graduating.', 'Sekolah membuka kelas ini agar siswa bisa lebih cepat mendapat pekerjaan setelah lulus.'), say(['她', '每', '天', '都', '练习', '中文', '，', '为', '的', '是', '将来', '能', '去', '中国', '留学', '。'], 'She practises Chinese every day so that she can study in China one day.', 'Dia berlatih bahasa Mandarin setiap hari agar kelak bisa kuliah di Tiongkok.')] } },
        { kind: K.ReadPassage, passage: NEWS, question: { prompt: say(['这个', '技术', '班', '面向', '什么', '人', '？'], 'Who is the technical class aimed at?', 'Kelas teknik ini ditujukan untuk siapa?'), options: [say(['十', '八', '岁', '到', '二', '十', '五', '岁', '的', '年轻', '人'], 'Young people aged 18 to 25', 'Anak muda berusia 18 sampai 25 tahun'), say(['退休', '的', '老人'], 'Retired people', 'Orang tua yang pensiun'), say(['幼儿园', '的', '孩子'], 'Kindergarten children', 'Anak TK'), say(['中国', '的', '工程师'], 'Chinese engineers', 'Insinyur Tiongkok')], answer: 0 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: NEWS, question: { prompt: say(['学生', '们', '下午', '做', '什么', '？'], 'What do the students do in the afternoon?', 'Apa yang dilakukan siswa pada sore hari?'), options: [say(['学', '语文'], 'Study language', 'Belajar bahasa'), say(['在', '家', '休息'], 'Rest at home', 'Istirahat di rumah'), say(['到', '工厂', '实践'], 'Practise at a factory', 'Praktik di pabrik'), say(['去', '大学', '上课'], 'Attend university classes', 'Kuliah di universitas')], answer: 2 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: NEWS, question: { prompt: say(['学校', '为什么', '设立', '这个', '班', '？'], 'Why did the school set up this class?', 'Mengapa sekolah membuka kelas ini?'), options: [say(['为了', '多', '录取', '学生'], 'To admit more students', 'Untuk menerima lebih banyak siswa'), say(['为了', '让', '学生', '更', '快', '就业'], 'To help students get jobs faster', 'Agar siswa lebih cepat mendapat pekerjaan'), say(['为了', '培养', '飞行员'], 'To train pilots', 'Untuk melatih pilot'), say(['为了', '让', '学生', '考', '公务员'], 'To help students become civil servants', 'Agar siswa menjadi pegawai negeri')], answer: 1 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: NEWS, question: { prompt: say(['根据', '文章', '，', '下面', '哪个', '是', '对', '的', '？'], 'According to the text, which is true?', 'Menurut teks, mana yang benar?'), options: [say(['学生', '不用', '去', '公司', '实习'], 'Students don’t need to do internships', 'Siswa tidak perlu magang'), say(['学校', '只有', '两', '年', '的', '班'], 'The school only has the two-year class', 'Sekolah hanya punya kelas dua tahun'), say(['那', '位', '女', '学生', '对', '将来', '没有', '信心'], 'The young woman has no confidence in her future', 'Siswi itu tidak yakin akan masa depannya'), say(['大家', '可以', '在', '网上', '咨询', '短期', '课程'], 'People can ask about short courses online', 'Orang bisa berkonsultasi tentang kursus pendek secara daring')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['这个', '班', '面向', '年轻', '人', '，', '学生', '们', '下午', '到', '工厂', '实践', '。'], 'This class is aimed at young people, and students practise at a factory in the afternoon.', 'Kelas ini ditujukan untuk anak muda, dan siswa praktik di pabrik pada sore hari.'), say(['学分', '够', '了', '以后', '，', '他们', '还', '要', '去', '公司', '实习', '。'], 'Once they have enough credits, they also do an internship at the company.', 'Setelah SKS-nya cukup, mereka juga magang di perusahaan.')], gaps: [{ line: 0, index: 2, options: ['面向', '设立', '咨询', '录取'] }, { line: 0, index: 11, options: ['实践', '报到', '失业', '修改'] }, { line: 1, index: 0, options: ['学分', '学科', '语文', '机构'] }, { line: 1, index: 10, options: ['实习', '提交', '补充', '升'] }] },
      ],
    },
    {
      id: 'hsk5-u13-l6',
      title: { en: 'Listening: my brother’s choice', id: 'Mendengar: pilihan adikku' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['丽娜', '的', '弟弟', '想', '去', '哪儿', '读书', '？'], 'Where does Rina’s brother want to study?', 'Adik Rina ingin sekolah di mana?'), options: [say(['职业', '学校'], 'A vocational school', 'Sekolah kejuruan'), say(['北京', '的', '大学'], 'A university in Beijing', 'Universitas di Beijing'), say(['幼儿园'], 'A kindergarten', 'TK'), say(['中文', '系'], 'A Chinese department', 'Jurusan bahasa Mandarin')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['弟弟', '为什么', '没有', '当', '飞行员', '？'], 'Why didn’t the brother become a pilot?', 'Mengapa adiknya tidak jadi pilot?'), options: [say(['他', '怕', '坐', '飞机'], 'He’s afraid of flying', 'Dia takut naik pesawat'), say(['他', '的', '眼睛', '不', '太', '好'], 'His eyesight isn’t good', 'Matanya kurang bagus'), say(['爸爸', '妈妈', '不', '同意'], 'His parents disagreed', 'Orang tuanya tidak setuju'), say(['学校', '不', '录取', '他'], 'No school admitted him', 'Tidak ada sekolah yang menerimanya')], answer: 1 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['李明', '建议', '弟弟', '先', '做', '什么', '？'], 'What does Li Ming suggest the brother do first?', 'Apa saran Li Ming untuk dilakukan adiknya lebih dulu?'), options: [say(['马上', '报名'], 'Sign up at once', 'Langsung mendaftar'), say(['去', '公司', '实习'], 'Do an internship', 'Magang di perusahaan'), say(['在', '家', '看', '书'], 'Read at home', 'Membaca di rumah'), say(['去', '学校', '咨询', '一下'], 'Go and ask at the school', 'Berkonsultasi ke sekolah')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['弟弟', '今年', '要', '升', '大学', '了', '。'], 'My brother is due to start university this year.', 'Adikku tahun ini akan masuk kuliah.'), say(['他', '说', '他', '想', '去', '读', '职业', '学校', '。'], 'He says he wants to go to a vocational school.', 'Dia bilang ingin sekolah kejuruan.'), say(['爸爸', '妈妈', '担心', '他', '以后', '找', '工作', '不', '容易', '。'], 'Our parents worry he won’t find work easily.', 'Orang tua khawatir dia susah mencari kerja.'), say(['李明', '说', '很', '多', '学生', '一', '毕业', '就', '能', '就业', '。'], 'Li Ming says many students get jobs as soon as they graduate.', 'Li Ming bilang banyak siswa begitu lulus langsung bekerja.'), say(['丽娜', '决定', '周末', '陪', '弟弟', '去', '学校', '咨询', '。'], 'Rina decides to take her brother to ask at the school at the weekend.', 'Rina memutuskan menemani adiknya berkonsultasi ke sekolah akhir pekan.')], hint: { en: 'Put the story in order.', id: 'Urutkan ceritanya.' } },
        { kind: K.Speak, sentence: say(['他', '喜欢', '动手', '，', '不', '喜欢', '每', '天', '坐', '着', '看', '书', '。'], 'He likes working with his hands, not sitting reading every day.', 'Dia suka praktik, tidak suka duduk membaca setiap hari.') },
      ],
    },
    {
      id: 'hsk5-u13-l7',
      title: { en: 'Writing: a course I would take', id: 'Menulis: kursus yang ingin kuikuti' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['去年', '，', '我', '报名', '参加', '了', '一', '个', '短期', '的', '中文', '班', '。'], 'Last year I signed up for a short Chinese course.', 'Tahun lalu aku mendaftar kursus bahasa Mandarin jangka pendek.'), say(['报名', '的', '时候', '，', '我', '在', '网上', '填', '了', '一', '张', '表', '。'], 'When I signed up, I filled in a form online.', 'Saat mendaftar, aku mengisi formulir secara daring.'), say(['这个', '班', '面向', '上班', '的', '成人', '，', '每', '个', '星期', '上', '两', '次', '课', '。'], 'The course is aimed at working adults, with two classes a week.', 'Kursus ini ditujukan untuk orang dewasa yang bekerja, dua kali seminggu.'), say(['老师', '不', '是', '光', '讲', '语法', '，', '还', '让', '我们', '动手', '做', '很', '多', '练习', '。'], 'The teacher didn’t only explain grammar but had us do lots of practice.', 'Guru bukan hanya menjelaskan tata bahasa, tetapi juga menyuruh kami banyak berlatih.'), say(['每', '次', '写', '完', '文章', '，', '老师', '都', '会', '认真', '地', '帮', '我', '修改', '。'], 'Every time I wrote an essay, the teacher carefully helped me revise it.', 'Setiap kali aku selesai menulis, guru dengan teliti membantuku merevisinya.'), say(['三', '个', '月', '以后', '，', '我', '的', '中文', '进', '步', '了', '很', '多', '。'], 'Three months later my Chinese had improved a lot.', 'Tiga bulan kemudian bahasa Mandarinku jauh lebih baik.')], removed: [2, 4], extra: [say(['我', '的', '弟弟', '想', '当', '飞行员', '。'], 'My brother wants to be a pilot.', 'Adikku ingin menjadi pilot.')] },
        { kind: K.Retell, passage: STORY, keywords: ['升', '实践', '实习', '指导', '就业'] },
        { kind: K.Compose, word: '实践', model: say(['我', '觉得', '学', '语言', '最', '重要', '的', '是', '多', '实践', '。'], 'I think the most important thing in learning a language is practice.', 'Menurutku yang paling penting dalam belajar bahasa adalah banyak praktik.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Would you choose university or a vocational school? Explain your reasons and what you hope to do after you finish. Write at least 100 characters.', id: 'Kamu akan memilih universitas atau sekolah kejuruan? Jelaskan alasanmu dan apa yang ingin kamu lakukan setelah lulus. Tulis minimal 100 karakter.' }, minChars: 100, targets: ['实践', '就业', '实习'], checklist: [{ en: 'I said which school I would choose.', id: 'Aku menyebutkan sekolah mana yang akan kupilih.' }, { en: 'I gave at least two reasons.', id: 'Aku memberi minimal dua alasan.' }, { en: 'I said what I hope to do after finishing.', id: 'Aku menyebutkan apa yang ingin kulakukan setelah lulus.' }, { en: 'I used 为的是 or 不是……还…….', id: 'Aku memakai 为的是 atau 不是……还…….' }], model: [say(['如果', '让', '我', '重新', '选择', '，', '我', '会', '去', '读', '职业', '学校', '。'], 'If I could choose again, I would go to a vocational school.', 'Kalau boleh memilih lagi, aku akan masuk sekolah kejuruan.'), say(['我', '从小', '就', '喜欢', '动手', '，', '对', '技术', '特别', '感兴趣', '。'], 'I’ve liked working with my hands since I was small and am especially interested in technology.', 'Sejak kecil aku suka praktik dan sangat tertarik pada teknik.'), say(['职业', '学校', '不', '是', '只_zhi', '让', '学生', '学', '书', '上', '的', '知识', '，', '还', '有', '很', '多', '实践', '的', '机会', '。'], 'Vocational schools don’t just teach book knowledge; they also give lots of chances to practise.', 'Sekolah kejuruan bukan hanya mengajarkan ilmu dari buku, tetapi juga memberi banyak kesempatan praktik.'), say(['学生', '还', '可以', '去', '公司', '实习', '，', '了解', '真正', '的', '工作', '是', '什么', '样子', '。'], 'Students can also intern at companies and see what real work is like.', 'Siswa juga bisa magang di perusahaan dan mengetahui seperti apa pekerjaan yang sebenarnya.'), say(['我', '选择', '职业', '学校', '，', '为', '的', '是', '毕业', '以后', '能', '马上', '就业', '。'], 'I would choose a vocational school so that I could get a job right after graduating.', 'Aku memilih sekolah kejuruan agar setelah lulus bisa langsung bekerja.'), say(['我', '希望', '将来', '成为', '一', '名', '工程师', '，', '用', '自己', '的', '技术', '帮助', '更', '多', '的', '人', '。'], 'I hope to become an engineer and use my skills to help more people.', 'Aku berharap kelak menjadi insinyur dan membantu lebih banyak orang dengan keterampilanku.')] },
      ],
    },
    {
      id: 'hsk5-u13-l8',
      title: { en: 'Review: school and skills', id: 'Ulasan: sekolah dan keterampilan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '咨询', options: ['咨询', '修改', '录取'] },
        { kind: K.Listen, word: '实习', options: ['实习', '学习', '事情'] },
        { kind: K.Collocate, pairs: [['提交', '申请'], ['教育', '机构'], ['自己', '动手'], ['充分', '准备']] },
        { kind: K.Contrast, words: ['就业', '失业'], note: { en: '就业 means getting or having a job. 失业 means losing your job or being out of work.', id: '就业 berarti mendapat atau punya pekerjaan. 失业 berarti kehilangan pekerjaan atau menganggur.' }, sentence: say(['这', '所', '学校', '的', '学生', '毕业', '以后', '都', '能', '就业', '。'], 'This school’s students all find jobs after graduating.', 'Siswa sekolah ini semua mendapat pekerjaan setelah lulus.') },
        { kind: K.Compose, word: '修改', model: say(['这', '篇', '文章', '我', '修改', '了', '三', '次', '。'], 'I revised this essay three times.', 'Karangan ini sudah kurevisi tiga kali.'), minChars: 8 },
        { kind: K.Build, sentence: say(['主任', '在', '电话', '里', '指导', '我', '填', '表', '。'], 'The director guided me over the phone to fill in the form.', 'Kepala memandu saya mengisi formulir lewat telepon.'), distractors: ['短期', '义务'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '的', '申请', '还', '有', '什么', '需要', '补充', '的', '吗', '？'], 'Is there anything you need to add to your application?', 'Ada yang perlu ditambahkan ke lamaranmu?'), options: [say(['没有', '了', '，', '我', '已经', '准备', '得', '很', '充分', '了', '。'], 'No, I’ve prepared it fully.', 'Tidak, aku sudah menyiapkannya dengan matang.'), say(['我', '很', '喜欢', '这个', '玩具', '。'], 'I really like this toy.', 'Aku suka sekali mainan ini.'), say(['他', '上', '个', '星期', '退休', '了', '。'], 'He retired last week.', 'Dia pensiun minggu lalu.')], answer: 0 },
        { kind: K.Match, words: ['系', '报到', '综合', '设立'] },
        { kind: K.Listen, word: '学科', options: ['学科', '学校', '星期'] },
        { kind: K.Match, words: ['飞行员', '工程师', '公务员', '主任'] },
      ],
    },
  ],
};
