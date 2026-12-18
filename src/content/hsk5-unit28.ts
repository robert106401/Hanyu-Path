import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** NEWS is Rina's news column on the bamboo-straw research, the unit's main reading text. */
const NEWS: Passage = {
  title: { en: 'Bamboo straws from the lab', id: 'Sedotan bambu dari laboratorium' },
  lines: [
    { sentence: say(['最近', '，', '雅加达', '一', '个', '大学', '的', '实验室', '发布', '了', '一', '项', '新', '的', '科研', '成果', '。'], 'Recently a university lab in Jakarta announced a new research result.', 'Baru-baru ini sebuah laboratorium universitas di Jakarta merilis hasil riset baru.') },
    { sentence: say(['他们', '研制', '出', '了', '一', '种', '竹子', '做', '的', '吸管', '，', '可以', '代替', '一次性', '的', '塑料', '吸管', '。'], 'They have developed a straw made of bamboo that can replace disposable plastic straws.', 'Mereka berhasil membuat sedotan dari bambu yang bisa menggantikan sedotan plastik sekali pakai.') },
    { sentence: say(['此前', '，', '很', '多', '人', '觉得', '竹子', '吸管', '太', '硬', '，', '用', '起来', '不', '舒服', '，', '价格', '也', '高', '。'], 'Before this, many people thought bamboo straws were too hard, uncomfortable to use and expensive.', 'Sebelumnya banyak orang merasa sedotan bambu terlalu keras, tidak nyaman dipakai dan mahal.') },
    { sentence: say(['这个', '科研', '小组', '里', '有', '化学', '和', '医学', '两', '个', '领域', '的', '学者', '，', '他们', '研究', '了', '两', '年', '多', '。'], 'The research group is made up of scholars from chemistry and medicine, and they worked on it for over two years.', 'Kelompok riset ini terdiri dari sarjana bidang kimia dan kedokteran, dan mereka meneliti lebih dari dua tahun.') },
    { sentence: say(['他们', '先', '做', '了', '深入', '的', '调研', '，', '给', '一', '千', '多', '名', '顾客', '发', '了', '问卷', '。'], 'First they did in-depth research, sending questionnaires to over a thousand customers.', 'Mereka lebih dulu melakukan survei mendalam dan membagikan kuesioner kepada lebih dari seribu pelanggan.') },
    { sentence: say(['然后', '，', '他们', '在', '实验室', '里', '做', '了', '几', '百', '次', '试验', '，', '用', '计算机', '分析', '了', '所有', '的', '数据', '。'], 'Then they ran hundreds of trials in the lab and analysed all the data by computer.', 'Lalu mereka melakukan ratusan uji coba di laboratorium dan menganalisis semua data dengan komputer.') },
    { sentence: say(['数据', '表明', '，', '新', '的', '吸管', '又', '软', '又', '安全', '，', '一', '个', '可以', '用', '很', '多', '次', '。'], 'The data show the new straws are soft and safe, and one can be used many times.', 'Data menunjukkan sedotan baru itu lembut dan aman, satu buah bisa dipakai berkali-kali.') },
    { sentence: say(['他们', '还', '发明', '了', '一', '台', '小', '机器', '，', '代替', '人工', '做', '吸管', '，', '从而', '降低', '了', '价格', '。'], 'They also invented a small machine to make the straws instead of people, which brought the price down.', 'Mereka juga menemukan mesin kecil untuk menggantikan tenaga manusia dalam membuat sedotan, sehingga harganya turun.') },
    { sentence: say(['相关', '的', '论文', '已经', '发', '在', '了', '一', '本', '国际', '学术', '杂志', '上', '。'], 'A related paper has already appeared in an international academic journal.', 'Makalah terkait sudah dimuat di sebuah jurnal akademik internasional.') },
    { sentence: say(['专家', '认为', '，', '这', '项', '成果', '具有', '重大', '的', '作用', '，', '显然', '对', '保护', '海洋', '很', '有', '帮助', '。'], 'Experts believe the result is of great significance and will clearly help protect the oceans.', 'Para pakar menilai hasil ini sangat penting dan jelas membantu melindungi laut.') },
    { sentence: say(['由此', '可见', '，', '先进', '的', '科研', '不', '一定', '很', '复杂', '，', '也', '可以', '从', '身边', '的', '小', '东西', '开始', '。'], 'This shows that advanced research need not be complicated; it can start from small things around us.', 'Dari sini terlihat bahwa riset maju tidak harus rumit; bisa dimulai dari benda kecil di sekitar kita.') },
  ],
};

/** SURVEY is Li Ming asking Rina to fill in a questionnaire for his company's survey, the unit's listening dialogue. */
const SURVEY: Passage = {
  title: { en: 'A questionnaire from Li Ming', id: 'Kuesioner dari Li Ming' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '有时', '间', '吗', '？', '能', '帮', '我', '做', '一', '个', '问卷', '吗', '？'], 'Rina, have you got a moment? Could you fill in a questionnaire for me?', 'Rina, ada waktu? Bisa bantu isi kuesioner?') },
    { speaker: Character.Rina, sentence: say(['可以', '啊', '，', '是', '什么', '方面', '的', '调研', '？'], 'Sure. What is the survey about?', 'Boleh. Survei tentang apa?') },
    { speaker: Character.Li, sentence: say(['我们', '公司', '想', '了解', '年轻', '人', '用', '不用', '机器人', '做', '家', '里', '的', '事', '。'], 'Our company wants to find out whether young people use robots for housework.', 'Perusahaan kami ingin tahu apakah anak muda memakai robot untuk pekerjaan rumah.') },
    { speaker: Character.Rina, sentence: say(['我', '家', '没有', '机器人', '，', '那', '我', '还', '能', '做', '吗', '？'], 'I don\'t have a robot at home. Can I still fill it in?', 'Di rumahku tidak ada robot. Masih bisa mengisi?') },
    { speaker: Character.Li, sentence: say(['当然', '可以', '，', '没有', '用', '过_guo', '的', '人', '的', '看法', '也', '很', '重要', '。'], 'Of course. The views of people who have never used one matter too.', 'Tentu bisa. Pendapat orang yang belum pernah memakainya juga penting.') },
    { speaker: Character.Rina, sentence: say(['你们', '要', '收集', '多少', '份', '问卷', '？'], 'How many questionnaires do you need to collect?', 'Berapa kuesioner yang harus kalian kumpulkan?') },
    { speaker: Character.Li, sentence: say(['五', '百', '份', '，', '下', '个', '月', '要', '把', '数据', '分析', '完', '，', '写', '一', '个', '报告', '。'], 'Five hundred. Next month we have to finish analysing the data and write a report.', 'Lima ratus. Bulan depan kami harus selesai menganalisis data dan menulis laporan.') },
    { speaker: Character.Rina, sentence: say(['好', '，', '我', '周末', '在', '家', '待', '着', '也', '是', '待', '着', '，', '可以', '帮', '你', '多', '找', '几', '个', '朋友', '做', '。'], 'OK. I am only sitting around at home at the weekend anyway, so I can get a few friends to fill it in too.', 'Oke, akhir pekan aku toh cuma di rumah, jadi bisa bantu cari beberapa teman untuk mengisi.') },
    { speaker: Character.Li, sentence: say(['太', '好', '了', '，', '有', '了', '结论', '我', '第', '一', '个', '告诉', '你', '。'], 'Great. When we have a conclusion, you will be the first to know.', 'Bagus sekali. Kalau sudah ada kesimpulan, kamu orang pertama yang kuberi tahu.') },
  ],
};

/** ROBOT is the short story learners retell aloud. */
const ROBOT: Passage = {
  title: { en: 'An old computer, a new use', id: 'Komputer lama, kegunaan baru' },
  lines: [
    { sentence: say(['丽娜', '的', '弟弟', '对', '机器人', '很', '好奇', '。'], 'Rina\'s younger brother is curious about robots.', 'Adik Rina sangat ingin tahu tentang robot.') },
    { sentence: say(['家', '里', '有', '一', '台', '旧', '计算机', '，', '放', '着', '也', '是', '放', '着', '。'], 'There was an old computer at home that was just sitting there.', 'Di rumah ada komputer lama yang cuma tersimpan.') },
    { sentence: say(['他', '就', '用', '它', '做', '了', '一', '个', '小', '机器人', '。'], 'So he used it to make a small robot.', 'Dia pun memakainya untuk membuat robot kecil.') },
    { sentence: say(['他', '做', '了', '很', '多', '次', '试验', '，', '终于', '让', '机器人', '动', '了', '起来', '。'], 'After many trials, he finally got the robot moving.', 'Setelah banyak uji coba, akhirnya robotnya bisa bergerak.') },
    { sentence: say(['老师', '说', '，', '这', '是', '一', '个', '很', '有意思', '的', '发明', '。'], 'His teacher said it was a very interesting invention.', 'Gurunya bilang itu penemuan yang sangat menarik.') },
  ],
};

/**
 * HSK5_UNIT28 is the research unit: Rina's news column reports on a Jakarta
 * university lab whose bamboo straws could replace plastic ones, and Li Ming asks
 * her to fill in a questionnaire for his company's survey. Uses 2025 levels 1–4,
 * HSK 5 unit 1 and units 22–28's level-5 words only.
 * Grammar: 〔五级 373〕 X着也是X着 and 〔五级 391〕 把+宾语1+动词+宾语2. All text is original.
 */
export const HSK5_UNIT28: Unit = {
  id: 'hsk5-u28',
  level: 5,
  title: { en: 'Research that changes things', id: 'Riset yang membawa perubahan' },
  scene: { en: 'Rina reports on a lab in Jakarta that makes bamboo straws and fills in a survey for Li Ming', id: 'Rina meliput laboratorium di Jakarta yang membuat sedotan bambu dan mengisi survei untuk Li Ming' },
  goal: {
    en: 'I can talk about research, inventions and what the data show.',
    id: 'Saya bisa membicarakan penelitian, penemuan, dan apa yang ditunjukkan data.',
  },
  emblem: '成果',
  lessons: [
    {
      id: 'hsk5-u28-l1',
      title: { en: 'Scholars and fields', id: 'Para sarjana dan bidangnya' },
      teaches: ['科研', '学者', '专家', '学术', '论文', '理论', '领域', '哲学', '医学', '物理', '化学'],
      exercises: [
        { kind: K.NewWord, word: '科研', example: say(['他', '在', '大学', '里', '做', '科研', '工作', '。'], 'He does research at a university.', 'Dia melakukan riset di universitas.') },
        { kind: K.NewWord, word: '学者', example: say(['这', '位', '学者', '研究', '中国', '历史', '。'], 'This scholar studies Chinese history.', 'Sarjana ini meneliti sejarah Tiongkok.') },
        { kind: K.NewWord, word: '专家', example: say(['我们', '请', '了', '一', '位', '环保', '专家', '来', '讲', '课', '。'], 'We invited an environmental expert to give a talk.', 'Kami mengundang pakar lingkungan untuk memberi kuliah.') },
        { kind: K.ChooseMeaning, word: '专家', options: ['专家', '学者', '理论'] },
        { kind: K.NewWord, word: '学术', example: say(['他', '经常', '参加', '学术', '会议', '。'], 'He often attends academic conferences.', 'Dia sering menghadiri konferensi akademik.') },
        { kind: K.NewWord, word: '论文', example: say(['她', '正在', '写', '一', '篇', '关于', '大象', '的', '论文', '。'], 'She is writing a paper on elephants.', 'Dia sedang menulis makalah tentang gajah.'), collocations: [say(['写', '论文'], 'to write a paper', 'menulis makalah')] },
        { kind: K.NewWord, word: '理论', example: say(['这个', '理论', '很', '难', '懂', '。'], 'This theory is hard to understand.', 'Teori ini sulit dipahami.') },
        { kind: K.Listen, word: '理论', options: ['理论', '历史', '礼物'] },
        { kind: K.NewWord, word: '领域', example: say(['他', '是', '这个', '领域', '的', '专家', '。'], 'He is an expert in this field.', 'Dia pakar di bidang ini.') },
        { kind: K.NewWord, word: '哲学', example: say(['他', '大学', '学', '的', '是', '哲学', '。'], 'He studied philosophy at university.', 'Dia kuliah jurusan filsafat.') },
        { kind: K.NewWord, word: '医学', example: say(['医学', '的', '发展', '让', '人', '们', '更', '健康', '。'], 'Advances in medicine make people healthier.', 'Kemajuan ilmu kedokteran membuat orang lebih sehat.') },
        { kind: K.NewWord, word: '物理', example: say(['我', '中学', '时', '物理', '成绩', '最好', '。'], 'Physics was my best subject at school.', 'Waktu SMP nilai fisikaku paling bagus.') },
        { kind: K.NewWord, word: '化学', example: say(['化学', '课', '上', '，', '老师', '讲', '了', '很', '多', '有意思', '的', '知识', '。'], 'In chemistry class the teacher talked about lots of interesting things.', 'Di kelas kimia guru menjelaskan banyak hal menarik.') },
        { kind: K.Listen, word: '化学', options: ['化学', '花园', '画家'] },
        { kind: K.Match, words: ['哲学', '医学', '物理', '化学'] },
        { kind: K.Build, sentence: say(['这', '位', '专家', '在', '医学', '领域', '很', '有名', '。'], 'This expert is well known in medicine.', 'Pakar ini terkenal di bidang kedokteran.'), distractors: ['论文', '理论'] },
        { kind: K.Build, sentence: say(['他', '在', '写', '一', '篇', '学术', '论文', '。'], 'He is writing an academic paper.', 'Dia sedang menulis makalah akademik.'), distractors: ['物理', '科研'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '哥哥', '在', '大学', '做', '什么', '工作', '？'], 'What does your brother do at the university?', 'Kakakmu kerja apa di universitas?'), options: [say(['他', '做', '化学', '方面', '的', '科研', '。'], 'He does chemistry research.', 'Dia melakukan riset di bidang kimia.'), say(['他', '很', '喜欢', '吃', '面', '条', '。'], 'He loves noodles.', 'Dia sangat suka mi.'), say(['他', '坐', '公共', '汽车', '。'], 'He takes the bus.', 'Dia naik bus.')], answer: 0 },
        { kind: K.Match, words: ['科研', '学者', '专家', '领域'] },
      ],
    },
    {
      id: 'hsk5-u28-l2',
      title: { en: 'In the lab', id: 'Di laboratorium' },
      teaches: ['实验', '实验室', '试验', '调研', '问卷', '数据', '分析', '报告', '结论'],
      exercises: [
        { kind: K.NewWord, word: '实验', example: say(['这个', '实验', '做', '了', '三', '次', '才', '成功', '。'], 'This experiment only worked on the third try.', 'Eksperimen ini baru berhasil pada percobaan ketiga.'), collocations: [say(['做', '实验'], 'to do an experiment', 'melakukan eksperimen')] },
        { kind: K.NewWord, word: '实验室', example: say(['学生', '们', '在', '实验室', '里', '工作', '到', '很', '晚', '。'], 'The students work late in the lab.', 'Para mahasiswa bekerja sampai larut di laboratorium.') },
        { kind: K.NewWord, word: '试验', example: say(['新', '产品', '还', '在', '试验', '，', '下', '个', '月', '才', '能', '发布', '。'], 'The new product is still being tested and will launch next month.', 'Produk baru masih diuji coba, baru dirilis bulan depan.') },
        { kind: K.ChooseMeaning, word: '试验', options: ['试验', '调研', '结论'] },
        { kind: K.NewWord, word: '调研', example: say(['公司', '做', '了', '一', '次', '市场', '调研', '。'], 'The company did a market survey.', 'Perusahaan melakukan survei pasar.') },
        { kind: K.NewWord, word: '问卷', example: say(['请', '大家', '回答', '一下', '这', '份', '问卷', '里', '的', '问题', '。'], 'Please fill in this questionnaire, everyone.', 'Mohon semua mengisi kuesioner ini.'), collocations: [say(['做', '问卷'], 'to do a questionnaire', 'mengisi kuesioner')] },
        { kind: K.NewWord, word: '数据', example: say(['这些', '数据', '很', '重要', '。'], 'These data are very important.', 'Data ini sangat penting.') },
        { kind: K.Listen, word: '数据', options: ['数据', '书包', '舒服'] },
        { kind: K.NewWord, word: '分析', example: say(['我们', '要', '好好', '分析', '一下', '原因', '。'], 'We need to analyse the reasons carefully.', 'Kita harus menganalisis penyebabnya dengan baik.') },
        { kind: K.NewWord, word: '报告', example: say(['经理', '让', '我', '写', '一', '个', '报告', '。'], 'The manager asked me to write a report.', 'Manajer menyuruhku menulis laporan.') },
        { kind: K.NewWord, word: '结论', example: say(['现在', '还', '不', '能', '得', '出', '结论', '。'], 'We cannot draw a conclusion yet.', 'Sekarang belum bisa ditarik kesimpulan.') },
        { kind: K.Listen, word: '结论', options: ['结论', '节日', '决定'] },
        { kind: K.Contrast, words: ['实验', '试验'], note: { en: '实验 is a scientific experiment to find out or prove something: 化学实验. 试验 is trying out something new to see if it works: 新产品还在试验.', id: '实验 adalah eksperimen ilmiah untuk mengetahui atau membuktikan sesuatu: 化学实验. 试验 adalah uji coba sesuatu yang baru untuk melihat apakah berfungsi: 新产品还在试验.' }, sentence: say(['我们', '在', '实验室', '里', '做', '化学', '实验', '。'], 'We do chemistry experiments in the lab.', 'Kami melakukan eksperimen kimia di laboratorium.') },
        { kind: K.Build, sentence: say(['他们', '用', '问卷', '做', '了', '一', '次', '调研', '。'], 'They ran a survey with a questionnaire.', 'Mereka melakukan survei dengan kuesioner.'), distractors: ['结论', '实验室'] },
        { kind: K.Build, sentence: say(['分析', '完', '数据', '，', '我们', '写', '了', '报告', '。'], 'After analysing the data, we wrote the report.', 'Setelah menganalisis data, kami menulis laporan.'), distractors: ['试验', '问卷'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['调研', '的', '结论', '出来', '了', '吗', '？'], 'Are the survey conclusions out yet?', 'Kesimpulan survei sudah keluar?'), options: [say(['我', '今天', '穿', '了', '新', '衣服', '。'], 'I\'m wearing new clothes today.', 'Hari ini aku pakai baju baru.'), say(['还', '没有', '，', '我们', '还', '在', '分析', '数据', '。'], 'Not yet. We\'re still analysing the data.', 'Belum, kami masih menganalisis data.'), say(['我', '坐', '地铁', '回', '家', '。'], 'I\'m taking the metro home.', 'Aku pulang naik kereta.')], answer: 1 },
        { kind: K.Match, words: ['实验', '问卷', '数据', '报告'] },
      ],
    },
    {
      id: 'hsk5-u28-l3',
      title: { en: 'Inventions', id: 'Penemuan' },
      teaches: ['成果', '发明', '创造', '研制', '机器人', '计算机', '人工', '先进', '重大'],
      exercises: [
        { kind: K.NewWord, word: '成果', example: say(['这', '是', '我们', '三', '年', '工作', '的', '成果', '。'], 'This is the result of three years of our work.', 'Ini hasil kerja kami selama tiga tahun.') },
        { kind: K.NewWord, word: '发明', example: say(['纸', '是', '中国', '很', '早', '以前', '的', '发明', '。'], 'Paper was a very early Chinese invention.', 'Kertas adalah penemuan Tiongkok kuno.') },
        { kind: K.NewWord, word: '创造', example: say(['人', '们', '用', '双', '手', '创造', '了', '美好', '的', '生活', '。'], 'People create a good life with their own hands.', 'Orang menciptakan kehidupan indah dengan tangannya sendiri.') },
        { kind: K.ChooseMeaning, word: '创造', options: ['创造', '研制', '发明'] },
        { kind: K.NewWord, word: '研制', example: say(['他们', '研制', '了', '一', '种', '新', '药', '。'], 'They have developed a new medicine.', 'Mereka meneliti dan membuat obat baru.') },
        { kind: K.NewWord, word: '机器人', example: say(['这个', '机器人', '会', '打扫', '房间', '。'], 'This robot can clean rooms.', 'Robot ini bisa membersihkan kamar.') },
        { kind: K.NewWord, word: '计算机', example: say(['他', '在', '大学', '学', '计算机', '。'], 'He studies computing at university.', 'Dia kuliah jurusan komputer.') },
        { kind: K.Listen, word: '计算机', options: ['计算机', '机器', '记者'] },
        { kind: K.NewWord, word: '人工', example: say(['以前', '这些', '工作', '都', '是', '人工', '做', '的', '。'], 'This work used to be done by hand.', 'Dulu pekerjaan ini semua dikerjakan tenaga manusia.') },
        { kind: K.NewWord, word: '先进', example: say(['这', '家', '医院', '的', '设备', '很', '先进', '。'], 'This hospital\'s equipment is very advanced.', 'Peralatan rumah sakit ini sangat canggih.') },
        { kind: K.NewWord, word: '重大', example: say(['这', '是', '一', '个', '重大', '的', '发现', '。'], 'This is a major discovery.', 'Ini penemuan besar.') },
        { kind: K.Listen, word: '先进', options: ['先进', '现在', '新鲜'] },
        { kind: K.Contrast, words: ['发明', '创造'], note: { en: '发明 is inventing a new thing or method that did not exist before: 发明纸. 创造 is creating something in a broader sense, including value, a record or a life: 创造生活, 创造机会.', id: '发明 adalah menemukan benda atau cara baru yang belum pernah ada: 发明纸. 创造 adalah menciptakan dalam arti luas, termasuk nilai, rekor atau kehidupan: 创造机会.' }, sentence: say(['电话', '是', '谁', '发明', '的', '？'], 'Who invented the telephone?', 'Siapa penemu telepon?') },
        { kind: K.Build, sentence: say(['他们', '研制', '了', '一', '个', '先进', '的', '机器人', '。'], 'They have developed an advanced robot.', 'Mereka membuat robot yang canggih.'), distractors: ['人工', '重大'] },
        { kind: K.Build, sentence: say(['这', '项', '成果', '对', '医学', '很', '重大', '。'], 'This result is very significant for medicine.', 'Hasil ini sangat penting bagi ilmu kedokteran.'), distractors: ['计算机', '创造'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['机器人', '能', '代替', '人工', '吗', '？'], 'Can robots replace human labour?', 'Bisakah robot menggantikan tenaga manusia?'), options: [say(['我', '家', '有', '三', '个', '人', '。'], 'There are three people in my family.', 'Keluargaku tiga orang.'), say(['有的', '工作', '可以', '，', '有的', '还', '不行', '。'], 'For some jobs yes, for others not yet.', 'Sebagian pekerjaan bisa, sebagian belum.'), say(['我', '不', '太', '会', '做饭', '。'], 'I\'m not much of a cook.', 'Aku kurang bisa memasak.')], answer: 1 },
        { kind: K.Match, words: ['成果', '发明', '机器人', '先进'] },
      ],
    },
    {
      id: 'hsk5-u28-l4',
      title: { en: 'What the data show', id: 'Apa kata data' },
      teaches: ['表明', '显然', '由此', '此前', '早期', '深入', '相关', '具有'],
      exercises: [
        { kind: K.NewWord, word: '表明', example: say(['调研', '表明', '，', '年轻', '人', '更', '喜欢', '在', '网上', '买', '东西', '。'], 'The survey shows young people prefer shopping online.', 'Survei menunjukkan anak muda lebih suka belanja daring.') },
        { kind: K.NewWord, word: '显然', example: say(['他', '显然', '不', '同意', '这个', '结论', '。'], 'He clearly disagrees with this conclusion.', 'Jelas sekali dia tidak setuju dengan kesimpulan ini.') },
        { kind: K.NewWord, word: '由此', example: say(['由此', '可见', '，', '睡觉', '对', '学习', '很', '重要', '。'], 'From this we can see that sleep matters for learning.', 'Dari sini terlihat tidur penting untuk belajar.') },
        { kind: K.ChooseMeaning, word: '显然', options: ['显然', '此前', '早期'] },
        { kind: K.NewWord, word: '此前', example: say(['此前', '，', '这', '种', '机器人', '只_zhi', '在', '国', '外', '有', '。'], 'Before this, such robots were only found abroad.', 'Sebelumnya robot seperti ini hanya ada di luar negeri.') },
        { kind: K.NewWord, word: '早期', example: say(['这', '是', '他', '早期', '的', '论文', '。'], 'This is one of his early papers.', 'Ini makalah awalnya.') },
        { kind: K.NewWord, word: '深入', example: say(['我们', '需要', '深入', '研究', '这个', '问题', '。'], 'We need to study this problem in depth.', 'Kita perlu meneliti masalah ini secara mendalam.') },
        { kind: K.Listen, word: '深入', options: ['深入', '生日', '什么'] },
        { kind: K.NewWord, word: '相关', example: say(['请', '准备', '好', '相关', '的', '数据', '。'], 'Please get the relevant data ready.', 'Mohon siapkan data terkait.') },
        { kind: K.NewWord, word: '具有', example: say(['这', '项', '发明', '具有', '很', '大', '的', '作用', '。'], 'This invention is of great significance.', 'Penemuan ini memiliki makna besar.') },
        { kind: K.Contrast, words: ['表明', '显然'], note: { en: '表明 is a verb: something (data, a survey, a fact) shows something: 数据表明…. 显然 is an adverb: "obviously", the speaker’s judgement: 他显然不同意.', id: '表明 adalah kata kerja: sesuatu (data, survei, fakta) menunjukkan sesuatu: 数据表明…. 显然 adalah kata keterangan: "jelas sekali", penilaian pembicara: 他显然不同意.' }, sentence: say(['数据', '表明', '，', '这', '种', '吸管', '很', '安全', '。'], 'The data show this kind of straw is safe.', 'Data menunjukkan sedotan jenis ini aman.') },
        { kind: K.Build, sentence: say(['我们', '要', '对', '这个', '领域', '深入', '研究', '。'], 'We need to research this field in depth.', 'Kita harus meneliti bidang ini secara mendalam.'), distractors: ['此前', '早期'] },
        { kind: K.Build, sentence: say(['这', '项', '成果', '具有', '重大', '的', '作用', '。'], 'This result is of great significance.', 'Hasil ini memiliki makna besar.'), distractors: ['相关', '由此'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['数据', '表明', '了', '什么', '？'], 'What do the data show?', 'Data menunjukkan apa?'), options: [say(['数据', '在', '我', '的', '电脑', '里', '。'], 'The data are on my computer.', 'Datanya ada di komputerku.'), say(['表明', '新', '方法', '比', '原来', '的', '好', '。'], 'That the new method is better than the old one.', 'Menunjukkan cara baru lebih baik dari yang lama.'), say(['我', '明天', '给', '你', '打电话', '。'], 'I\'ll call you tomorrow.', 'Besok aku meneleponmu.')], answer: 1 },
        { kind: K.Match, words: ['表明', '显然', '深入', '相关'] },
      ],
    },
    {
      id: 'hsk5-u28-l5',
      title: { en: 'Reading: bamboo straws from the lab', id: 'Membaca: sedotan bambu dari laboratorium' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: NEWS },
        { kind: K.Grammar, card: { title: { en: '〔五级 373〕 X着也是X着: it is just sitting there anyway', id: '〔五级 373〕 X着也是X着: toh cuma …' }, pattern: '动词 + 着也是 + 动词 + 着，（不如）……', rule: { en: 'X着也是X着 says that something (or someone) is idle and not being used anyway, so you might as well put it to use: 放着也是放着 "it is only sitting there". The next clause usually suggests what to do instead, often with 不如.', id: 'X着也是X着 menyatakan bahwa sesuatu (atau seseorang) toh sedang menganggur, jadi lebih baik dimanfaatkan: 放着也是放着 "toh cuma tersimpan". Klausa berikutnya biasanya menyarankan apa yang dilakukan, sering dengan 不如.' }, examples: [say(['家', '里', '有', '一', '台', '旧', '计算机', '，', '放', '着', '也', '是', '放', '着', '。'], 'There was an old computer at home that was just sitting there.', 'Di rumah ada komputer lama yang toh cuma tersimpan.'), say(['我', '周末', '在', '家', '待', '着', '也', '是', '待', '着', '，', '可以', '帮', '你', '找', '朋友', '做', '问卷', '。'], 'I am only sitting at home at the weekend anyway, so I can find friends to fill in the questionnaire.', 'Akhir pekan aku toh cuma di rumah, jadi bisa bantu cari teman mengisi kuesioner.'), say(['旧', '书', '放', '着', '也', '是', '放', '着', '，', '不如', '捐', '给', '学校', '。'], 'The old books are only sitting there anyway, so why not give them to a school.', 'Buku lama toh cuma tersimpan, lebih baik disumbangkan ke sekolah.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 391〕 把 + object 1 + verb + object 2', id: '〔五级 391〕 把 + objek 1 + kata kerja + objek 2' }, pattern: '主语 + 把 + 宾语1 + 动词 + 宾语2', rule: { en: 'Here 把 takes a thing (often money or something you have) and the verb is followed by a second object saying what it was turned into or spent on: 学校把这笔钱都买了设备 "the school spent all the money on equipment".', id: 'Di sini 把 membawa sebuah benda (sering uang atau barang milik) dan kata kerja diikuti objek kedua yang menyatakan menjadi apa atau dibelanjakan untuk apa: 学校把这笔钱都买了设备 "sekolah membelanjakan seluruh uang itu untuk peralatan".' }, examples: [say(['学校', '把', '奖金', '都', '买', '了', '实验室', '的', '设备', '。'], 'The school spent all the prize money on lab equipment.', 'Sekolah membelanjakan seluruh hadiah uang untuk peralatan laboratorium.'), say(['他', '把', '旧', '手机', '换', '了', '一', '个', '新', '的', '。'], 'He traded his old phone for a new one.', 'Dia menukar ponsel lamanya dengan yang baru.'), say(['妈妈', '把', '生日', '的', '钱', '都', '买', '了', '书', '。'], 'Mum spent all the birthday money on books.', 'Ibu membelanjakan semua uang ulang tahun untuk buku.')] } },
        { kind: K.ReadPassage, passage: NEWS, question: { prompt: say(['实验室', '研制', '出', '了', '什么', '？'], 'What did the lab develop?', 'Apa yang dibuat laboratorium itu?'), options: [say(['一', '种', '新', '药'], 'A new medicine', 'Obat baru'), say(['竹子', '做', '的', '吸管'], 'Straws made of bamboo', 'Sedotan dari bambu'), say(['一', '种', '塑料', '杯子'], 'A plastic cup', 'Gelas plastik'), say(['一', '台', '计算机'], 'A computer', 'Sebuah komputer')], answer: 1 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: NEWS, question: { prompt: say(['此前', '，', '人', '们', '觉得', '竹子', '吸管', '怎么样', '？'], 'What did people think of bamboo straws before?', 'Bagaimana pendapat orang tentang sedotan bambu sebelumnya?'), options: [say(['太', '硬', '，', '不', '舒服', '，', '价格', '也', '高'], 'Too hard, uncomfortable and expensive', 'Terlalu keras, tidak nyaman dan mahal'), say(['又', '软', '又', '便宜'], 'Soft and cheap', 'Lembut dan murah'), say(['很', '好看'], 'Nice-looking', 'Bagus dilihat'), say(['只能', '用', '一', '次'], 'Single use only', 'Hanya sekali pakai')], answer: 0 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: NEWS, question: { prompt: say(['新', '吸管', '的', '价格', '为什么', '降低', '了', '？'], 'Why did the price of the new straws fall?', 'Mengapa harga sedotan baru turun?'), options: [say(['竹子', '变', '便宜', '了'], 'Bamboo got cheaper', 'Bambu jadi murah'), say(['有', '人', '给', '了', '钱'], 'Someone paid for it', 'Ada yang memberi uang'), say(['他们', '发明', '了', '一', '台', '机器', '代替', '人工'], 'They invented a machine to replace manual work', 'Mereka menemukan mesin pengganti tenaga manusia'), say(['他们', '只_zhi', '做', '小', '的', '吸管'], 'They only make small straws', 'Mereka hanya membuat sedotan kecil')], answer: 2 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: NEWS, question: { prompt: say(['作者', '最后', '想', '说', '什么', '？'], 'What is the writer’s final point?', 'Apa poin akhir penulis?'), options: [say(['科研', '都', '很', '复杂'], 'All research is complicated', 'Semua riset rumit'), say(['塑料', '吸管', '更', '好'], 'Plastic straws are better', 'Sedotan plastik lebih baik'), say(['竹子', '不', '能', '保护', '海洋'], 'Bamboo can\'t protect the sea', 'Bambu tidak bisa melindungi laut'), say(['科研', '可以', '从', '身边', '的', '小', '东西', '开始'], 'Research can start from small things around us', 'Riset bisa dimulai dari benda kecil di sekitar kita')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['他们', '在', '实验室', '里', '做', '了', '几', '百', '次', '试验', '，', '用', '计算机', '分析', '了', '所有', '的', '数据', '。'], 'They ran hundreds of trials in the lab and analysed all the data by computer.', 'Mereka melakukan ratusan uji coba di laboratorium dan menganalisis semua data dengan komputer.'), say(['数据', '表明', '，', '新', '的', '吸管', '又', '软', '又', '安全', '。'], 'The data show the new straws are soft and safe.', 'Data menunjukkan sedotan baru itu lembut dan aman.')], gaps: [{ line: 0, index: 9, options: ['试验', '论文', '理论', '领域'] }, { line: 0, index: 13, options: ['分析', '发明', '创造', '研制'] }, { line: 1, index: 0, options: ['数据', '问卷', '结论', '学者'] }, { line: 1, index: 1, options: ['表明', '具有', '深入', '相关'] }] },
      ],
    },
    {
      id: 'hsk5-u28-l6',
      title: { en: 'Listening: a questionnaire', id: 'Mendengar: sebuah kuesioner' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: SURVEY, question: { prompt: say(['李明', '请', '丽娜', '帮', '什么', '忙', '？'], 'What does Li Ming ask Rina to help with?', 'Li Ming minta bantuan Rina untuk apa?'), options: [say(['做', '一', '个', '问卷'], 'Fill in a questionnaire', 'Mengisi kuesioner'), say(['写', '一', '个', '报告'], 'Write a report', 'Menulis laporan'), say(['买', '一', '个', '机器人'], 'Buy a robot', 'Membeli robot'), say(['翻译', '一', '篇', '论文'], 'Translate a paper', 'Menerjemahkan makalah')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: SURVEY, question: { prompt: say(['这', '次', '调研', '想', '了解', '什么', '？'], 'What does the survey want to find out?', 'Survei ini ingin mengetahui apa?'), options: [say(['年轻', '人', '喜欢', '什么', '工作'], 'What jobs young people like', 'Pekerjaan apa yang disukai anak muda'), say(['大家', '每', '天', '睡', '多', '长', '时间'], 'How long people sleep', 'Berapa lama orang tidur'), say(['年轻', '人', '用', '不用', '机器人', '做', '家', '里', '的', '事'], 'Whether young people use robots for housework', 'Apakah anak muda memakai robot untuk pekerjaan rumah'), say(['大家', '喜欢', '什么', '吸管'], 'What straws people like', 'Sedotan apa yang disukai orang')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: SURVEY, question: { prompt: say(['他们', '要', '收集', '多少', '份', '问卷', '？'], 'How many questionnaires must they collect?', 'Berapa kuesioner yang harus dikumpulkan?'), options: [say(['五', '十', '份'], 'Fifty', 'Lima puluh'), say(['一', '千', '份'], 'A thousand', 'Seribu'), say(['一', '百', '份'], 'A hundred', 'Seratus'), say(['五', '百', '份'], 'Five hundred', 'Lima ratus')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['科研', '小组', '先', '做', '了', '深入', '的', '调研', '。'], 'The research group first did in-depth research.', 'Kelompok riset lebih dulu melakukan survei mendalam.'), say(['他们', '给', '顾客', '发', '了', '问卷', '。'], 'They sent questionnaires to customers.', 'Mereka membagikan kuesioner kepada pelanggan.'), say(['他们', '在', '实验室', '里', '做', '了', '几', '百', '次', '试验', '。'], 'They ran hundreds of trials in the lab.', 'Mereka melakukan ratusan uji coba di laboratorium.'), say(['他们', '用', '计算机', '分析', '了', '数据', '。'], 'They analysed the data by computer.', 'Mereka menganalisis data dengan komputer.'), say(['他们', '发布', '了', '这', '项', '科研', '成果', '。'], 'They announced the research result.', 'Mereka merilis hasil riset ini.')], hint: { en: 'Put the research steps in order.', id: 'Urutkan langkah-langkah riset itu.' } },
        { kind: K.Speak, sentence: say(['我', '周末', '在', '家', '待', '着', '也', '是', '待', '着', '。'], 'I am only sitting at home at the weekend anyway.', 'Akhir pekan aku toh cuma di rumah.') },
      ],
    },
    {
      id: 'hsk5-u28-l7',
      title: { en: 'Writing: a discovery that matters', id: 'Menulis: penemuan yang berarti' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['我', '觉得', '计算机', '是', '最', '重大', '的', '发明', '之', '一', '。'], 'I think the computer is one of the greatest inventions.', 'Menurutku komputer adalah salah satu penemuan terbesar.'), say(['早期', '的', '计算机', '非常', '大', '，', '一', '台', '机器', '要', '放', '满', '一', '个', '房间', '。'], 'Early computers were huge; one machine filled a whole room.', 'Komputer awal sangat besar; satu mesin memenuhi satu ruangan.'), say(['后来', '，', '计算机', '变', '得', '越', '来', '越', '小', '，', '越', '来', '越', '先进', '。'], 'Later computers got smaller and more advanced.', 'Kemudian komputer makin kecil dan makin canggih.'), say(['现在', '，', '很', '多', '人工', '的', '工作', '都', '可以', '由', '计算机', '来', '做', '。'], 'Now much manual work can be done by computers.', 'Sekarang banyak pekerjaan tenaga manusia bisa dilakukan komputer.'), say(['科学', '家', '用', '它', '分析', '数据', '，', '学生', '用', '它', '学习', '。'], 'Scientists use it to analyse data, students use it to study.', 'Ilmuwan memakainya untuk menganalisis data, siswa untuk belajar.'), say(['显然', '，', '计算机', '已经', '改变', '了', '我们', '的', '生活', '。'], 'Clearly, computers have changed our lives.', 'Jelas sekali komputer sudah mengubah hidup kita.')], removed: [1, 4], extra: [say(['竹子', '长_zhang', '得', '非常', '快', '。'], 'Bamboo grows very fast.', 'Bambu tumbuh sangat cepat.')] },
        { kind: K.Retell, passage: ROBOT, keywords: ['好奇', '计算机', '机器人', '试验', '发明'] },
        { kind: K.Compose, word: '显然', model: say(['他', '显然', '没有', '听', '懂', '老师', '的话', '。'], 'He clearly didn\'t understand what the teacher said.', 'Jelas sekali dia tidak mengerti kata-kata guru.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write a short news report about a discovery or invention (real or imagined) that could change daily life. Who did it, how, and why does it matter? Write at least 100 characters.', id: 'Tulis berita singkat tentang penemuan (nyata atau khayalan) yang bisa mengubah kehidupan sehari-hari. Siapa pembuatnya, bagaimana caranya, dan mengapa penting? Tulis minimal 100 karakter.' }, minChars: 100, targets: ['研制', '数据', '成果'], checklist: [{ en: 'I said who did the research and in what field.', id: 'Aku menyebutkan siapa yang meneliti dan di bidang apa.' }, { en: 'I described how they did it (实验, 调研, 分析…).', id: 'Aku menjelaskan caranya (实验, 调研, 分析…).' }, { en: 'I said what the data show (表明…).', id: 'Aku menyebutkan apa yang ditunjukkan data (表明…).' }, { en: 'I explained why it matters (具有…意义).', id: 'Aku menjelaskan mengapa penting (具有…意义).' }], model: [say(['最近', '，', '一', '个', '医学', '科研', '小组', '研制', '出', '了', '一', '种', '新', '的', '小', '机器人', '。'], 'Recently a medical research group developed a new small robot.', 'Baru-baru ini sebuah kelompok riset kedokteran membuat robot kecil baru.'), say(['这', '种', '机器人', '可以', '帮', '老人', '记', '住', '什么', '时候', '吃', '药', '。'], 'This robot can help older people remember when to take their medicine.', 'Robot ini bisa membantu orang tua mengingat kapan minum obat.'), say(['此前', '，', '很', '多', '老人', '一', '个', '人', '住', '，', '常常', '忘', '了', '吃', '药', '。'], 'Before this, many older people living alone often forgot their medicine.', 'Sebelumnya banyak orang tua yang tinggal sendiri sering lupa minum obat.'), say(['专家', '们', '先', '做', '了', '调研', '，', '然后', '在', '一', '百', '个', '家庭', '里', '试验', '了', '半', '年', '。'], 'The experts first did a survey, then tested it in a hundred homes for six months.', 'Para pakar lebih dulu melakukan survei, lalu menguji coba di seratus keluarga selama setengah tahun.'), say(['数据', '表明', '，', '用', '了', '机器人', '以后', '，', '老人', '忘记', '吃', '药', '的', '次', '数', '少', '了', '很', '多', '。'], 'The data show that with the robot, older people forgot their medicine far less often.', 'Data menunjukkan setelah memakai robot, orang tua jauh lebih jarang lupa minum obat.'), say(['我', '认为', '，', '这', '项', '成果', '具有', '重大', '的', '作用', '，', '能', '让', '老人', '的', '生活', '更', '安全', '。'], 'I think this result is of great significance and can make older people’s lives safer.', 'Menurutku hasil ini sangat bermakna dan bisa membuat hidup orang tua lebih aman.')] },
      ],
    },
    {
      id: 'hsk5-u28-l8',
      title: { en: 'Review: research', id: 'Ulasan: riset' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '结论', options: ['结论', '报告', '数据'] },
        { kind: K.Listen, word: '论文', options: ['论文', '愿意', '文化'] },
        { kind: K.Collocate, pairs: [['回答', '问卷'], ['分析', '数据'], ['写', '论文'], ['做', '实验']] },
        { kind: K.Contrast, words: ['发明', '创造'], note: { en: '发明 is inventing a new thing or method that did not exist before: 发明纸. 创造 is creating something in a broader sense, including value, a record or a life: 创造生活, 创造机会.', id: '发明 adalah menemukan benda atau cara baru yang belum pernah ada: 发明纸. 创造 adalah menciptakan dalam arti luas, termasuk nilai, rekor atau kehidupan: 创造机会.' }, sentence: say(['我们', '要', '给', '年轻', '人', '创造', '更', '多', '的', '机会', '。'], 'We must create more opportunities for young people.', 'Kita harus menciptakan lebih banyak kesempatan bagi anak muda.') },
        { kind: K.Compose, word: '具有', model: say(['这', '种', '新', '吸管', '具有', '很', '多', '优点', '。'], 'This new straw has many advantages.', 'Sedotan baru ini memiliki banyak kelebihan.'), minChars: 8 },
        { kind: K.Build, sentence: say(['他', '把', '奖金', '都', '买', '了', '书', '。'], 'He spent all his prize money on books.', 'Dia membelanjakan semua hadiah uangnya untuk buku.'), distractors: ['此前', '早期'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '这个', '周末', '有', '空', '吗', '？'], 'Are you free this weekend?', 'Akhir pekan ini kamu senggang?'), options: [say(['我', '很', '喜欢', '这个', '电影', '。'], 'I really like this film.', 'Aku sangat suka film ini.'), say(['有', '空', '，', '在', '家', '待', '着', '也', '是', '待', '着', '。'], 'Yes, I\'d only be sitting at home anyway.', 'Senggang, toh cuma di rumah.'), say(['我', '上', '个', '月', '去', '了', '北京', '。'], 'I went to Beijing last month.', 'Bulan lalu aku ke Beijing.')], answer: 1 },
        { kind: K.Match, words: ['学者', '专家', '哲学', '物理'] },
        { kind: K.Listen, word: '重大', options: ['重大', '中国', '种子'] },
        { kind: K.Match, words: ['实验室', '计算机', '机器人', '问卷'] },
      ],
    },
  ],
};
