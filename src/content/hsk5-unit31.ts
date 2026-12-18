import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** COLUMN is Rina's opinion column on changing attitudes, the unit's main reading text. */
const COLUMN: Passage = {
  title: { en: 'Whose choice is it?', id: 'Pilihan siapa?' },
  lines: [
    { sentence: say(['在', '我', '奶奶', '那个', '时代', '，', '很', '多', '人', '把', '妇女', '看作', '家', '里', '的', '人', '，', '觉得', '她们', '的', '工作', '就是', '做', '家务', '和', '照顾', '孩子', '。'], 'In my grandmother\'s time, many people saw women as belonging at home, their job being housework and looking after children.', 'Pada zaman nenekku, banyak orang menganggap perempuan sebagai orang rumah, tugasnya mengurus rumah dan anak.') },
    { sentence: say(['那', '时候', '，', '妇女', '在', '社会', '上', '的', '地位', '不', '高', '，', '很', '多', '选择', '都', '受到', '限制', '。'], 'Back then women had low status in society, and many choices were restricted.', 'Saat itu kedudukan perempuan di masyarakat rendah, dan banyak pilihan dibatasi.') },
    { sentence: say(['现在', '，', '这', '种', '观念', '已经', '转变', '了', '，', '越', '来', '越', '多', '的', '女性', '有', '了', '自己', '的', '工作', '和', '收入', '。'], 'Now this idea has changed, and more and more women have their own jobs and income.', 'Sekarang pandangan ini sudah berubah, makin banyak perempuan punya pekerjaan dan penghasilan sendiri.') },
    { sentence: say(['法律', '也', '规定', '，', '男性', '和', '女性', '有', '相同', '的', '权利', '。'], 'The law also says men and women have equal rights.', 'Hukum juga menetapkan laki-laki dan perempuan punya hak yang sama.') },
    { sentence: say(['可是', '，', '在', '某', '些', '人', '当中', '，', '旧', '的', '思想', '仍然', '存在', '。'], 'But among some people, old thinking still exists.', 'Namun di antara sebagian orang, pemikiran lama masih ada.') },
    { sentence: say(['比如', '，', '有', '人', '认为', '女人', '结婚', '以后', '就', '不', '应该', '常常', '加班', '。'], 'For example, some think a woman should not often work late once she is married.', 'Misalnya, ada yang menganggap perempuan setelah menikah tidak boleh sering lembur.') },
    { sentence: say(['我', '觉得', '，', '工作', '还是', '回', '家', '，', '属于', '个人', '的', '选择', '，', '他人', '不', '应该', '随意', '批评', '。'], 'I think whether to work or stay home is a personal choice, and others should not judge it casually.', 'Menurutku, bekerja atau di rumah adalah pilihan pribadi, orang lain tidak boleh menilai sembarangan.') },
    { sentence: say(['当然', '，', '每', '个', '人', '看', '问题', '的', '角度', '不同', '，', '观点', '也', '不', '一样', '，', '这', '很', '正常', '。'], 'Of course everyone sees things from a different angle and has different views, which is normal.', 'Tentu saja sudut pandang tiap orang berbeda dan pendapatnya pun tidak sama, itu wajar.') },
    { sentence: say(['但是', '有', '一', '个', '原则', '，', '哪怕', '你', '不', '赞成', '别人', '的', '选择', '，', '也', '要', '尊重', '别人', '的', '权利', '。'], 'But there is one principle: even if you disagree with someone’s choice, you should respect their rights.', 'Tetapi ada satu prinsip: sekalipun kamu tidak setuju dengan pilihan orang lain, kamu tetap harus menghormati haknya.') },
    { sentence: say(['一', '个', '公平', '的', '社会', '，', '必然', '是', '一', '个', '尊重', '个人', '选择', '的', '社会', '。'], 'A fair society is bound to be one that respects personal choice.', 'Masyarakat yang adil pasti masyarakat yang menghormati pilihan pribadi.') },
  ],
};

/** PHOTO is Rina and Li Ming talking about a photo spreading online, the unit's listening dialogue. */
const PHOTO: Passage = {
  title: { en: 'A photo online', id: 'Sebuah foto di internet' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '看', '到', '网上', '那', '张', '照片', '了', '吗', '？', '大家', '都', '说', '照片', '里', '的', '人', '违法', '了', '。'], 'Rina, did you see that photo online? Everyone says the person in it broke the law.', 'Rina, kamu lihat foto di internet itu? Semua orang bilang orang di foto itu melanggar hukum.') },
    { speaker: Character.Rina, sentence: say(['看', '到', '了', '，', '可是', '那', '只_zhi', '是', '一', '张', '照片', '，', '不', '能', '当成', '证据', '。'], 'I saw it, but it is just a photo. It can\'t be treated as evidence.', 'Sudah, tapi itu cuma sebuah foto, tidak bisa dijadikan bukti.') },
    { speaker: Character.Li, sentence: say(['有的', '网友', '已经', '把', '他', '的', '私人', '信息', '发', '到', '网上', '了', '。'], 'Some people online have already posted his private information.', 'Ada warganet yang sudah menyebarkan informasi pribadinya di internet.') },
    { speaker: Character.Rina, sentence: say(['这', '种', '行为', '是', '不', '对', '的', '，', '哪怕', '他', '真', '的', '做', '错', '了', '，', '也', '应该', '由', '法院', '来', '判断', '。'], 'That is wrong. Even if he really did something wrong, a court should decide.', 'Perbuatan seperti itu salah. Sekalipun dia benar-benar salah, pengadilanlah yang harus memutuskan.') },
    { speaker: Character.Li, sentence: say(['他', '本人', '已经', '否认', '了', '。'], 'He himself has already denied it.', 'Dia sendiri sudah membantahnya.') },
    { speaker: Character.Rina, sentence: say(['所以', '我们', '要', '看', '事实', '，', '不', '能', '太', '主观', '。'], 'So we should look at the facts and not be too subjective.', 'Jadi kita harus melihat fakta, jangan terlalu subjektif.') },
    { speaker: Character.Li, sentence: say(['你', '说', '得', '对', '，', '以后', '我', '在', '网上', '说', '什么', '也', '要', '更', '小心', '。'], 'You\'re right. From now on I\'ll be more careful about what I say online.', 'Kamu benar, mulai sekarang aku harus lebih hati-hati bicara di internet.') },
    { speaker: Character.Rina, sentence: say(['对', '，', '说话', '很', '自由', '，', '可是', '也', '有', '一定', '的', '限制', '。'], 'Right. Speech is free, but it has certain limits.', 'Iya, berbicara itu bebas, tapi ada batasnya juga.') },
  ],
};

/** COLLEAGUE is the short story learners retell aloud. */
const COLLEAGUE: Passage = {
  title: { en: 'The new colleague', id: 'Rekan kerja baru' },
  lines: [
    { sentence: say(['公司', '里', '来', '了', '一', '个', '新', '同事', '，', '她', '穿', '衣服', '很', '随意', '。'], 'A new colleague joined the company, and she dressed very casually.', 'Ada rekan kerja baru di kantor, pakaiannya sangat santai.') },
    { sentence: say(['有', '人', '说', '她', '的', '衣服', '很', '丑', '，', '不', '像', '一', '个', '认真', '工作', '的', '人', '。'], 'Some said her clothes were ugly and she did not look like a serious worker.', 'Ada yang bilang bajunya jelek dan dia tidak tampak seperti orang yang serius bekerja.') },
    { sentence: say(['后来', '大家', '发现', '，', '她', '的', '能力', '非常', '强', '，', '任务', '总是', '完成', '得', '最好', '。'], 'Later everyone found she was very capable and always did her tasks best.', 'Belakangan semua orang tahu kemampuannya sangat hebat dan tugasnya selalu paling baik.') },
    { sentence: say(['这', '件', '事', '说明', '，', '穿', '什么', '衣服', '和', '工作', '能力', '无关', '。'], 'This shows that what you wear has nothing to do with how well you work.', 'Hal ini menunjukkan pakaian tidak ada hubungannya dengan kemampuan kerja.') },
    { sentence: say(['看', '人', '不', '能', '只_zhi', '看', '表面', '，', '要', '看', '本质', '。'], 'You should not judge people by the surface but by what they really are.', 'Menilai orang jangan dari luarnya saja, tapi dari hakikatnya.') },
  ],
};

/**
 * HSK5_UNIT31 is the social-attitudes unit: Rina's opinion column argues that
 * a fair society respects personal choice, and she and Li Ming talk about a photo
 * spreading online and why opinions are not evidence. Uses 2025 levels 1–4,
 * HSK 5 units 1–30's assigned words and this unit's words only.
 * Grammar: 〔五级 403〕 哪怕……，也……. All text is original.
 */
export const HSK5_UNIT31: Unit = {
  id: 'hsk5-u31',
  level: 5,
  title: { en: 'Changing attitudes', id: 'Pandangan yang berubah' },
  scene: { en: 'Rina writes an opinion column on how ideas about women and personal choice are changing, and talks with Li Ming about a photo spreading online', id: 'Rina menulis kolom opini tentang berubahnya pandangan soal perempuan dan pilihan pribadi, lalu berbincang dengan Li Ming tentang foto yang tersebar di internet' },
  goal: {
    en: 'I can discuss changing ideas, rights and personal choice, and separate facts from opinions.',
    id: 'Saya bisa membahas perubahan pandangan, hak, dan pilihan pribadi, serta membedakan fakta dan pendapat.',
  },
  emblem: '观念',
  lessons: [
    {
      id: 'hsk5-u31-l1',
      title: { en: 'Ideas and points of view', id: 'Gagasan dan sudut pandang' },
      teaches: ['观念', '观点', '思想', '角度', '主观', '客观', '看作', '视为', '当成', '本质', '转变'],
      exercises: [
        { kind: K.NewWord, word: '观念', example: say(['年轻', '人', '的', '观念', '和', '父母', '不', '太', '一样', '。'], 'Young people\'s ideas are a bit different from their parents\'.', 'Pandangan anak muda agak berbeda dengan orang tua.') },
        { kind: K.NewWord, word: '观点', example: say(['我', '同意', '你', '的', '观点', '。'], 'I agree with your view.', 'Aku setuju dengan pendapatmu.') },
        { kind: K.NewWord, word: '思想', example: say(['这', '本', '书', '的', '思想', '很', '深', '。'], 'The ideas in this book are deep.', 'Pemikiran dalam buku ini sangat dalam.') },
        { kind: K.Listen, word: '观念', options: ['观念', '关心', '南方'] },
        { kind: K.NewWord, word: '角度', example: say(['换', '一', '个', '角度', '看', '，', '这', '也', '是', '一', '个', '机会', '。'], 'Seen from another angle, this is also a chance.', 'Dilihat dari sudut lain, ini juga sebuah kesempatan.') },
        { kind: K.NewWord, word: '主观', example: say(['你', '的', '看法', '太', '主观', '了', '。'], 'Your view is too subjective.', 'Pendapatmu terlalu subjektif.') },
        { kind: K.NewWord, word: '客观', example: say(['写', '新闻', '要', '客观', '。'], 'News writing should be objective.', 'Menulis berita harus objektif.') },
        { kind: K.ChooseMeaning, word: '客观', options: ['客观', '主观', '角度'] },
        { kind: K.NewWord, word: '看作', example: say(['我', '一直', '把', '她', '看作', '自己', '的', '姐姐', '。'], 'I have always seen her as my own older sister.', 'Aku selalu menganggapnya seperti kakakku sendiri.') },
        { kind: K.NewWord, word: '视为', example: say(['在', '这里', '，', '准时', '被', '视为', '一', '种', '礼貌', '。'], 'Here, being on time is seen as good manners.', 'Di sini, tepat waktu dianggap sebagai sopan santun.') },
        { kind: K.NewWord, word: '当成', example: say(['别', '把', '我', '的', '建议', '当成', '批评', '。'], 'Don\'t take my advice as criticism.', 'Jangan anggap saranku sebagai kritik.') },
        { kind: K.NewWord, word: '本质', example: say(['这', '两', '个', '问题', '的', '本质', '是', '一样', '的', '。'], 'At heart these two problems are the same.', 'Pada hakikatnya kedua masalah ini sama.') },
        { kind: K.NewWord, word: '转变', example: say(['他', '的', '态度', '转变', '得', '很', '快', '。'], 'His attitude changed quickly.', 'Sikapnya berubah dengan cepat.') },
        { kind: K.Listen, word: '本质', options: ['本质', '笔记', '北京'] },
        { kind: K.Contrast, words: ['观点', '观念'], note: { en: '观点 is a view on a particular question, often stated in an argument: 我同意你的观点. 观念 is a broader idea or value a person or society holds: 传统观念, 时间观念.', id: '观点 adalah pendapat tentang satu masalah tertentu: 我同意你的观点. 观念 adalah gagasan atau nilai yang lebih luas yang dipegang orang atau masyarakat: 传统观念, 时间观念.' }, sentence: say(['很', '多', '人', '的', '结婚', '观念', '已经', '转变', '了', '。'], 'Many people\'s ideas about marriage have changed.', 'Pandangan banyak orang tentang pernikahan sudah berubah.') },
        { kind: K.Build, sentence: say(['我们', '应该', '从', '客观', '的', '角度', '看', '问题', '。'], 'We should look at problems from an objective angle.', 'Kita harus melihat masalah dari sudut pandang yang objektif.'), distractors: ['主观', '本质'] },
        { kind: K.Build, sentence: say(['很', '多', '人', '把', '手机', '视为', '生活', '的', '一', '部分', '。'], 'Many people see their phone as part of life.', 'Banyak orang menganggap ponsel bagian dari hidup.'), distractors: ['当成', '观点'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '觉得', '这', '篇', '文章', '写', '得', '怎么样', '？'], 'What do you think of this article?', 'Menurutmu artikel ini bagaimana?'), options: [say(['观点', '很', '清楚', '，', '可是', '有点儿', '主观', '。'], 'The view is clear, but a bit subjective.', 'Pendapatnya jelas, tapi agak subjektif.'), say(['我', '明天', '坐', '飞机', '。'], 'I\'m flying tomorrow.', 'Besok aku naik pesawat.'), say(['这个', '菜', '太', '咸', '了', '。'], 'This dish is too salty.', 'Masakan ini terlalu asin.')], answer: 0 },
        { kind: K.Match, words: ['观念', '思想', '角度', '本质'] },
      ],
    },
    {
      id: 'hsk5-u31-l2',
      title: { en: 'Rights and rules', id: 'Hak dan aturan' },
      teaches: ['权', '权利', '合法', '违法', '法院', '证据', '制度', '原则', '限制', '自由', '政治'],
      exercises: [
        { kind: K.NewWord, word: '权利', example: say(['每', '个', '人', '都', '有', '受', '教育', '的', '权利', '。'], 'Everyone has the right to an education.', 'Setiap orang berhak mendapat pendidikan.') },
        { kind: K.NewWord, word: '权', example: say(['你', '没有', '权', '看', '我', '的', '手机', '。'], 'You have no right to look at my phone.', 'Kamu tidak berhak melihat ponselku.') },
        { kind: K.Listen, word: '权利', options: ['权利', '前面', '去年'] },
        { kind: K.NewWord, word: '合法', example: say(['这', '家', '公司', '的', '生意', '是', '合法', '的', '。'], 'This company\'s business is legal.', 'Bisnis perusahaan ini legal.') },
        { kind: K.NewWord, word: '违法', example: say(['开车', '的', '时候', '喝', '酒', '是', '违法', '的', '。'], 'Drinking while driving is against the law.', 'Minum alkohol saat menyetir melanggar hukum.') },
        { kind: K.NewWord, word: '法院', example: say(['这', '件', '事', '最后', '由', '法院', '决定', '。'], 'In the end a court will decide this.', 'Hal ini akhirnya diputuskan pengadilan.') },
        { kind: K.NewWord, word: '证据', example: say(['你', '说', '他', '错', '了', '，', '有', '证据', '吗', '？'], 'You say he was wrong. Do you have evidence?', 'Kamu bilang dia salah, ada buktinya?') },
        { kind: K.ChooseMeaning, word: '证据', options: ['证据', '法院', '权利'] },
        { kind: K.NewWord, word: '制度', example: say(['我们', '公司', '有', '很', '好', '的', '休假', '制度', '。'], 'Our company has a good leave system.', 'Perusahaan kami punya sistem cuti yang baik.') },
        { kind: K.NewWord, word: '原则', example: say(['按时', '完成', '工作', '是', '我', '的', '原则', '。'], 'Finishing work on time is my principle.', 'Menyelesaikan pekerjaan tepat waktu adalah prinsipku.') },
        { kind: K.NewWord, word: '限制', example: say(['这个', '活动', '没有', '年龄', '限制', '。'], 'This event has no age limit.', 'Acara ini tidak ada batasan usia.') },
        { kind: K.NewWord, word: '自由', example: say(['放假', '的', '时候', '，', '我', '想', '自由', '地', '安排', '时间', '。'], 'On holiday I want to plan my time freely.', 'Saat libur aku ingin mengatur waktu dengan bebas.') },
        { kind: K.NewWord, word: '政治', example: say(['他', '对', '政治', '不', '太', '感兴趣', '。'], 'He isn\'t very interested in politics.', 'Dia tidak terlalu tertarik pada politik.') },
        { kind: K.Listen, word: '证据', options: ['证据', '正在', '中间'] },
        { kind: K.Contrast, words: ['合法', '违法'], note: { en: '合法 describes something that is allowed by law: 合法的生意. 违法 means breaking the law and can work as a verb or adjective: 违法行为, 喝酒开车是违法的.', id: '合法 berarti diizinkan hukum: 合法的生意. 违法 berarti melanggar hukum, bisa sebagai kata kerja atau sifat: 违法行为, 喝酒开车是违法的.' }, sentence: say(['在', '这里', '卖', '这', '种', '东西', '是', '不', '合法', '的', '。'], 'Selling this kind of thing here is not legal.', 'Menjual barang semacam ini di sini tidak legal.') },
        { kind: K.Build, sentence: say(['法院', '要', '看', '证据', '，', '不', '能', '只_zhi', '听', '一', '个', '人', '说', '。'], 'A court must look at evidence, not just listen to one person.', 'Pengadilan harus melihat bukti, tidak boleh hanya mendengar satu orang.'), distractors: ['制度', '自由'] },
        { kind: K.Build, sentence: say(['公司', '的', '制度', '限制', '了', '我们', '的', '休息', '时间', '。'], 'The company\'s rules limit our rest time.', 'Aturan perusahaan membatasi waktu istirahat kami.'), distractors: ['原则', '合法'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['听说', '你', '的', '邻居', '晚上', '常常', '很', '吵', '？'], 'I hear your neighbours are often noisy at night?', 'Katanya tetanggamu sering berisik malam hari?'), options: [say(['我', '喜欢', '吃', '面', '条', '。'], 'I like noodles.', 'Aku suka mi.'), say(['是', '啊', '，', '可是', '我', '没有', '证据', '，', '只_zhi', '能', '先', '跟', '他们', '谈', '谈', '。'], 'Yes, but I have no evidence, so I can only talk to them first.', 'Iya, tapi aku tidak punya bukti, jadi cuma bisa bicara dulu dengan mereka.'), say(['今天', '是', '星期', '五', '。'], 'It\'s Friday.', 'Hari ini hari Jumat.')], answer: 1 },
        { kind: K.Match, words: ['权利', '制度', '原则', '政治'] },
      ],
    },
    {
      id: 'hsk5-u31-l3',
      title: { en: 'The individual and society', id: 'Individu dan masyarakat' },
      teaches: ['个人', '私人', '他人', '妇女', '地位', '公平', '属于', '存在', '当中', '某', '行为'],
      exercises: [
        { kind: K.NewWord, word: '个人', example: say(['这', '是', '我', '个人', '的', '看法', '。'], 'This is my personal view.', 'Ini pendapat pribadiku.') },
        { kind: K.NewWord, word: '私人', example: say(['这', '是', '私人', '的', '地方', '，', '请', '不要', '进去', '。'], 'This is private property. Please do not enter.', 'Ini tempat pribadi, mohon jangan masuk.') },
        { kind: K.NewWord, word: '他人', example: say(['我们', '不', '应该', '随便', '打听', '他人', '的', '事', '。'], 'We shouldn\'t pry into other people\'s business.', 'Kita tidak boleh sembarangan mencari tahu urusan orang lain.') },
        { kind: K.ChooseMeaning, word: '私人', options: ['私人', '他人', '妇女'] },
        { kind: K.NewWord, word: '妇女', example: say(['这个', '活动', '是', '为', '农村', '妇女', '举办', '的', '。'], 'This event is held for rural women.', 'Acara ini diadakan untuk perempuan desa.') },
        { kind: K.NewWord, word: '地位', example: say(['老师', '在', '这里', '的', '社会', '地位', '很', '高', '。'], 'Teachers here have high social status.', 'Kedudukan sosial guru di sini sangat tinggi.') },
        { kind: K.NewWord, word: '公平', example: say(['这', '次', '比赛', '很', '公平', '。'], 'This competition was fair.', 'Pertandingan kali ini sangat adil.') },
        { kind: K.Listen, word: '公平', options: ['公平', '公园', '苹果'] },
        { kind: K.NewWord, word: '属于', example: say(['这', '张', '桌子', '属于', '我们', '办公室', '。'], 'This desk belongs to our office.', 'Meja ini milik kantor kami.') },
        { kind: K.NewWord, word: '存在', example: say(['这个', '问题', '已经', '存在', '很', '多', '年', '了', '。'], 'This problem has existed for many years.', 'Masalah ini sudah ada bertahun-tahun.') },
        { kind: K.NewWord, word: '当中', example: say(['我们', '当中', '，', '他', '的', '中文', '最好', '。'], 'Of all of us, his Chinese is best.', 'Di antara kami, bahasa Mandarinnya paling bagus.') },
        { kind: K.NewWord, word: '某', example: say(['某', '些', '人', '觉得', '这样', '做', '不', '公平', '。'], 'Some people feel doing this is unfair.', 'Sebagian orang merasa cara ini tidak adil.') },
        { kind: K.Listen, word: '某', options: ['某', '买', '每'] },
        { kind: K.NewWord, word: '行为', example: say(['在', '电影院', '大', '声', '打电话', '是', '不', '礼貌', '的', '行为', '。'], 'Talking loudly on the phone in a cinema is rude behaviour.', 'Menelepon keras-keras di bioskop adalah perilaku tidak sopan.') },
        { kind: K.Contrast, words: ['个人', '私人'], note: { en: '个人 means an individual, as opposed to a group: 个人看法, 个人和社会. 私人 means private, not public or official: 私人信息, 私人地方.', id: '个人 berarti individu, lawan dari kelompok: 个人看法, 个人和社会. 私人 berarti pribadi, bukan umum atau resmi: 私人信息, 私人地方.' }, sentence: say(['请', '不要', '问', '别人', '的', '私人', '问题', '。'], 'Please do not ask people private questions.', 'Tolong jangan tanya masalah pribadi orang lain.') },
        { kind: K.Build, sentence: say(['妇女', '的', '社会', '地位', '越', '来', '越', '高', '了', '。'], 'Women\'s social status keeps rising.', 'Kedudukan sosial perempuan makin tinggi.'), distractors: ['他人', '属于'] },
        { kind: K.Build, sentence: say(['这', '种', '行为', '对', '他人', '不', '公平', '。'], 'This behaviour is unfair to others.', 'Perilaku ini tidak adil bagi orang lain.'), distractors: ['某', '当中'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['你', '觉得', '这个', '房间', '属于', '谁', '？'], 'Who do you think this room belongs to?', 'Menurutmu kamar ini milik siapa?'), options: [say(['我', '今天', '很', '累', '。'], 'I\'m tired today.', 'Hari ini aku capek.'), say(['我', '想', '喝', '咖啡', '。'], 'I want coffee.', 'Aku mau kopi.'), say(['应该', '属于', '王', '老师', '，', '桌子', '上', '有', '王', '老师', '的', '书', '。'], 'Probably Teacher Wang\'s. Teacher Wang\'s books are on the desk.', 'Mungkin milik Guru Wang, ada buku Guru Wang di meja.')], answer: 2 },
        { kind: K.Match, words: ['个人', '地位', '存在', '行为'] },
      ],
    },
    {
      id: 'hsk5-u31-l4',
      title: { en: 'Facts and arguments', id: 'Fakta dan argumen' },
      teaches: ['事实', '否认', '否定', '反', '如', '必', '必然', '随意', '无关', '丑', '哪怕'],
      exercises: [
        { kind: K.NewWord, word: '事实', example: say(['事实', '说明', '，', '他', '的', '方法', '是', '对', '的', '。'], 'The facts show his method was right.', 'Fakta menunjukkan caranya benar.') },
        { kind: K.NewWord, word: '否认', example: say(['他', '否认', '自己', '拿', '了', '那', '本', '书', '。'], 'He denied taking that book.', 'Dia membantah mengambil buku itu.') },
        { kind: K.NewWord, word: '否定', example: say(['老师', '没有', '否定', '我', '的', '想法', '。'], 'The teacher did not reject my idea.', 'Guru tidak menolak gagasanku.') },
        { kind: K.ChooseMeaning, word: '否认', options: ['否认', '否定', '事实'] },
        { kind: K.NewWord, word: '反', example: say(['你', '的', '衣服', '穿', '反', '了', '。'], 'You have your clothes on inside out.', 'Bajumu terbalik.') },
        { kind: K.NewWord, word: '如', example: say(['有些', '水果', '，', '如', '香蕉', '，', '最好', '不要', '放', '进', '冰箱', '。'], 'Some fruit, such as bananas, are best kept out of the fridge.', 'Beberapa buah, seperti pisang, sebaiknya tidak dimasukkan ke kulkas.') },
        { kind: K.NewWord, word: '必', example: say(['这', '是', '来', '北京', '必', '去', '的', '地方', '。'], 'This is a must-see place in Beijing.', 'Ini tempat yang wajib dikunjungi di Beijing.') },
        { kind: K.NewWord, word: '必然', example: say(['不', '认真', '复习', '，', '考试', '必然', '考', '不', '好', '。'], 'If you don\'t revise carefully, you\'re bound to do badly.', 'Kalau tidak serius mengulang, ujian pasti tidak bagus.') },
        { kind: K.Listen, word: '必然', options: ['必然', '比赛', '毕业'] },
        { kind: K.NewWord, word: '随意', example: say(['请', '随意', '坐', '。'], 'Please sit anywhere you like.', 'Silakan duduk di mana saja.') },
        { kind: K.NewWord, word: '无关', example: say(['这', '件', '事', '跟', '你', '无关', '。'], 'This has nothing to do with you.', 'Hal ini tidak ada hubungannya denganmu.') },
        { kind: K.NewWord, word: '丑', example: say(['我', '觉得', '这', '件', '衣服', '有点儿', '丑', '。'], 'I think this piece of clothing is a bit ugly.', 'Menurutku baju ini agak jelek.') },
        { kind: K.Listen, word: '丑', options: ['丑', '出', '手'] },
        { kind: K.NewWord, word: '哪怕', example: say(['哪怕', '下雨', '，', '我', '也', '要', '去', '。'], 'Even if it rains, I\'m going.', 'Sekalipun hujan, aku tetap pergi.') },
        { kind: K.Contrast, words: ['否认', '否定'], note: { en: '否认 means to deny that something is true, usually a fact about yourself: 他否认自己说过. 否定 means to reject or say no to an idea, plan or person’s value: 否定一个想法.', id: '否认 berarti membantah bahwa sesuatu benar, biasanya fakta tentang diri sendiri: 他否认自己说过. 否定 berarti menolak gagasan, rencana atau nilai seseorang: 否定一个想法.' }, sentence: say(['不', '能', '因为', '一', '次', '错误', '就', '否定', '一', '个', '人', '。'], 'You can\'t write someone off for one mistake.', 'Tidak boleh menolak seseorang hanya karena satu kesalahan.') },
        { kind: K.Build, sentence: say(['事实', '和', '你', '的', '想法', '无关', '。'], 'The facts have nothing to do with what you think.', 'Fakta tidak ada hubungannya dengan pikiranmu.'), distractors: ['必', '随意'] },
        { kind: K.Build, sentence: say(['哪怕', '很', '忙', '，', '他', '也', '每', '天', '给', '妈妈', '打电话', '。'], 'Even when busy, he calls his mum every day.', 'Sekalipun sibuk, dia tetap menelepon ibunya setiap hari.'), distractors: ['丑', '否认'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '明天', '还', '去', '爬', '山', '吗', '？', '听说', '会', '下雨', '。'], 'Are you still hiking tomorrow? I hear it will rain.', 'Besok kamu masih naik gunung? Katanya akan hujan.'), options: [say(['去', '，', '哪怕', '下雨', '，', '我', '也', '要', '去', '。'], 'Yes, even if it rains I\'m going.', 'Iya, sekalipun hujan aku tetap pergi.'), say(['我', '的', '衣服', '很', '丑', '。'], 'My clothes are ugly.', 'Bajuku jelek.'), say(['这', '跟', '事实', '无关', '。'], 'That has nothing to do with the facts.', 'Itu tidak ada hubungannya dengan fakta.')], answer: 0 },
        { kind: K.Match, words: ['事实', '必然', '随意', '无关'] },
      ],
    },
    {
      id: 'hsk5-u31-l5',
      title: { en: 'Reading: whose choice is it?', id: 'Membaca: pilihan siapa?' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: COLUMN },
        { kind: K.Grammar, card: { title: { en: '〔五级 403〕 哪怕……，也……: even if …, still …', id: '〔五级 403〕 哪怕……，也……: sekalipun …, tetap …' }, pattern: '哪怕 + 假设的情况，（主语）+ 也 + 结果', rule: { en: '哪怕 introduces a condition, often an extreme or unwelcome one, and 也 in the second clause says the result does not change. It is more spoken and stronger than 即使.', id: '哪怕 membuka suatu keadaan, sering yang ekstrem atau tidak diinginkan, dan 也 di klausa kedua menyatakan hasilnya tidak berubah. Lebih lisan dan lebih kuat daripada 即使.' }, examples: [say(['哪怕', '你', '不', '赞成', '别人', '的', '选择', '，', '也', '要', '尊重', '别人', '的', '权利', '。'], 'Even if you disagree with someone’s choice, you should respect their rights.', 'Sekalipun kamu tidak setuju dengan pilihan orang lain, kamu harus menghormati haknya.'), say(['哪怕', '他', '真', '的', '做', '错', '了', '，', '也', '应该', '由', '法院', '来', '判断', '。'], 'Even if he really did wrong, a court should decide.', 'Sekalipun dia benar-benar salah, pengadilanlah yang harus memutuskan.'), say(['哪怕', '只_zhi', '有', '一', '个', '人', '反对', '，', '我们', '也', '要', '听', '听', '他', '的', '观点', '。'], 'Even if only one person disagrees, we should hear their view.', 'Sekalipun cuma satu orang yang menentang, kita harus mendengar pendapatnya.')] } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['在', '奶奶', '那个', '时代', '，', '很', '多', '人', '怎么', '看', '妇女', '？'], 'In Grandma\'s time, how did many people see women?', 'Pada zaman nenek, bagaimana banyak orang memandang perempuan?'), options: [say(['看作', '公司', '的', '领导'], 'As company leaders', 'Sebagai pemimpin perusahaan'), say(['看作', '家', '里', '的', '人'], 'As belonging at home', 'Sebagai orang rumah'), say(['看作', '老师'], 'As teachers', 'Sebagai guru'), say(['看作', '政治', '家'], 'As politicians', 'Sebagai politisi')], answer: 1 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['法律', '是', '怎么', '规定', '的', '？'], 'What does the law say?', 'Apa ketentuan hukum?'), options: [say(['男性', '的', '权利', '比', '女性', '多'], 'Men have more rights than women', 'Hak laki-laki lebih banyak'), say(['女人', '结婚', '以后', '不', '能', '工作'], 'Women cannot work after marriage', 'Perempuan tidak boleh bekerja setelah menikah'), say(['男性', '和', '女性', '有', '相同', '的', '权利'], 'Men and women have equal rights', 'Laki-laki dan perempuan punya hak yang sama'), say(['法律', '没有', '规定'], 'The law says nothing', 'Hukum tidak mengaturnya')], answer: 2 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['丽娜', '认为', '工作', '还是', '回', '家', '是', '谁', '的', '事', '？'], 'Whose matter does Rina think working or staying home is?', 'Menurut Rina, bekerja atau di rumah urusan siapa?'), options: [say(['个人', '的', '选择'], 'A personal choice', 'Pilihan pribadi'), say(['父母', '的', '决定'], 'The parents\' decision', 'Keputusan orang tua'), say(['公司', '的', '规定'], 'Company rules', 'Aturan perusahaan'), say(['法院', '的', '决定'], 'A court\'s decision', 'Keputusan pengadilan')], answer: 0 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['丽娜', '说', '的', '原则', '是', '什么', '？'], 'What principle does Rina state?', 'Prinsip apa yang disebut Rina?'), options: [say(['大家', '的', '观点', '必须', '一样'], 'Everyone must share one view', 'Pendapat semua orang harus sama'), say(['不', '赞成', '的', '时候', '可以', '随意', '批评'], 'You may judge freely when you disagree', 'Boleh menilai sembarangan kalau tidak setuju'), say(['女性', '应该', '常常', '加班'], 'Women should often work late', 'Perempuan harus sering lembur'), say(['哪怕', '不', '赞成', '，', '也', '要', '尊重', '别人', '的', '权利'], 'Even if you disagree, respect others’ rights', 'Sekalipun tidak setuju, tetap hormati hak orang lain')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['现在', '，', '这', '种', '观念', '已经', '转变', '了', '，', '越', '来', '越', '多', '的', '女性', '有', '了', '自己', '的', '工作', '和', '收入', '。'], 'Now this idea has changed, and more and more women have their own jobs and income.', 'Sekarang pandangan ini sudah berubah, makin banyak perempuan punya pekerjaan dan penghasilan sendiri.'), say(['可是', '，', '在', '某', '些', '人', '当中', '，', '旧', '的', '思想', '仍然', '存在', '。'], 'But among some people, old thinking still exists.', 'Namun di antara sebagian orang, pemikiran lama masih ada.')], gaps: [{ line: 0, index: 4, options: ['观念', '证据', '地位', '行为'] }, { line: 0, index: 6, options: ['转变', '否认', '属于', '限制'] }, { line: 1, index: 6, options: ['当中', '必然', '随意', '无关'] }, { line: 1, index: 12, options: ['存在', '视为', '看作', '违法'] }] },
        { kind: K.Build, sentence: say(['哪怕', '别人', '不', '理解', '，', '我', '也', '要', '坚持', '自己', '的', '选择', '。'], 'Even if others don\'t understand, I\'ll stick to my choice.', 'Sekalipun orang lain tidak mengerti, aku tetap pada pilihanku.'), distractors: ['本质', '政治'] },
      ],
    },
    {
      id: 'hsk5-u31-l6',
      title: { en: 'Listening: a photo online', id: 'Mendengar: foto di internet' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: PHOTO, question: { prompt: say(['网上', '的', '人', '怎么', '说', '照片', '里', '的', '人', '？'], 'What are people online saying about the person in the photo?', 'Apa kata orang di internet tentang orang di foto itu?'), options: [say(['说', '他', '违法', '了'], 'That he broke the law', 'Bahwa dia melanggar hukum'), say(['说', '他', '很', '客观'], 'That he is objective', 'Bahwa dia objektif'), say(['说', '他', '是', '法院', '的', '人'], 'That he works at a court', 'Bahwa dia orang pengadilan'), say(['说', '他', '很', '丑'], 'That he is ugly', 'Bahwa dia jelek')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: PHOTO, question: { prompt: say(['丽娜', '觉得', '照片', '可以', '当成', '证据', '吗', '？'], 'Does Rina think the photo can count as evidence?', 'Apakah menurut Rina foto itu bisa jadi bukti?'), options: [say(['可以', '，', '照片', '就是', '事实'], 'Yes, a photo is a fact', 'Bisa, foto adalah fakta'), say(['不', '能', '，', '那', '只_zhi', '是', '一', '张', '照片'], 'No, it\'s just a photo', 'Tidak, itu cuma sebuah foto'), say(['要', '问', '网友'], 'Ask people online', 'Harus tanya warganet'), say(['她', '没有', '说'], 'She doesn\'t say', 'Dia tidak bilang')], answer: 1 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: PHOTO, question: { prompt: say(['丽娜', '认为', '谁', '应该', '判断', '他', '有', '没有', '做', '错', '？'], 'Who does Rina think should decide whether he did wrong?', 'Menurut Rina siapa yang harus memutuskan dia salah atau tidak?'), options: [say(['网友'], 'People online', 'Warganet'), say(['他', '本人'], 'He himself', 'Dia sendiri'), say(['李明'], 'Li Ming', 'Li Ming'), say(['法院'], 'A court', 'Pengadilan')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['网上', '出现', '了', '一', '张', '照片', '。'], 'A photo appeared online.', 'Sebuah foto muncul di internet.'), say(['大家', '都', '说', '照片', '里', '的', '人', '违法', '了', '。'], 'Everyone said the person in it broke the law.', 'Semua orang bilang orang di foto itu melanggar hukum.'), say(['有的', '网友', '把', '他', '的', '私人', '信息', '发', '到', '网上', '。'], 'Some people posted his private information online.', 'Ada warganet yang menyebarkan informasi pribadinya.'), say(['他', '本人', '否认', '了', '。'], 'He denied it himself.', 'Dia sendiri membantahnya.'), say(['丽娜', '说', '，', '我们', '要', '看', '事实', '，', '不', '能', '太', '主观', '。'], 'Rina said we should look at the facts and not be too subjective.', 'Rina berkata kita harus melihat fakta, jangan terlalu subjektif.')], hint: { en: 'Put the story of the photo in order.', id: 'Urutkan kisah foto itu.' } },
        { kind: K.Speak, sentence: say(['哪怕', '他', '真', '的', '做', '错', '了', '，', '也', '应该', '由', '法院', '来', '判断', '。'], 'Even if he really did wrong, a court should decide.', 'Sekalipun dia benar-benar salah, pengadilanlah yang harus memutuskan.') },
      ],
    },
    {
      id: 'hsk5-u31-l7',
      title: { en: 'Writing: judging others', id: 'Menulis: menilai orang lain' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['很', '多', '人', '喜欢', '在', '网上', '批评', '别人', '。'], 'Many people like to judge others online.', 'Banyak orang suka menilai orang lain di internet.'), say(['有', '时候', '，', '他们', '没有', '看', '到', '事实', '，', '就', '随意', '说', '别人', '不', '好', '。'], 'Sometimes they say bad things without seeing the facts.', 'Kadang mereka sembarangan menjelekkan orang tanpa melihat fakta.'), say(['这样', '的', '行为', '对', '他人', '很', '不', '公平', '。'], 'This kind of behaviour is very unfair to others.', 'Perilaku seperti ini sangat tidak adil bagi orang lain.'), say(['每', '个', '人', '都', '有', '自己', '的', '观点', '，', '这', '很', '正常', '。'], 'Everyone has their own view, which is normal.', 'Setiap orang punya pendapat sendiri, itu wajar.'), say(['可是', '说话', '以前', '，', '我们', '应该', '先', '想', '一', '想', '。'], 'But before speaking, we should think first.', 'Tapi sebelum bicara, kita harus berpikir dulu.'), say(['哪怕', '不', '同意', '，', '也', '要', '尊重', '别人', '。'], 'Even if you disagree, respect others.', 'Sekalipun tidak setuju, tetap hormati orang lain.')], removed: [1, 4], extra: [say(['这', '家', '饭馆', '的', '菜', '又', '便宜', '又', '好吃', '。'], 'This restaurant\'s food is cheap and tasty.', 'Masakan restoran ini murah dan enak.')] },
        { kind: K.Retell, passage: COLLEAGUE, keywords: ['同事', '随意', '丑', '能力', '无关'] },
        { kind: K.Compose, word: '属于', model: say(['怎么', '过', '周末', '属于', '个人', '的', '选择', '。'], 'How to spend the weekend is a personal choice.', 'Cara menghabiskan akhir pekan adalah pilihan pribadi.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Choose an idea in society that has changed (about marriage, work, clothes, the internet…). Give your view, look at it from more than one angle, and use 哪怕……也…… once. Write at least 100 characters.', id: 'Pilih satu pandangan di masyarakat yang sudah berubah (soal pernikahan, kerja, pakaian, internet…). Beri pendapatmu, lihat dari lebih dari satu sudut, dan gunakan 哪怕……也…… sekali. Tulis minimal 100 karakter.' }, minChars: 100, targets: ['观念', '角度', '原则'], checklist: [{ en: 'I named an idea that has changed.', id: 'Aku menyebut satu pandangan yang berubah.' }, { en: 'I gave my own view (我认为, 我的观点…).', id: 'Aku memberi pendapat sendiri (我认为, 我的观点…).' }, { en: 'I looked at it from another angle (从……的角度看).', id: 'Aku melihatnya dari sudut lain (从……的角度看).' }, { en: 'I used 哪怕……也…….', id: 'Aku memakai 哪怕……也…….' }], model: [say(['以前', '，', '很', '多', '人', '觉得', '女人', '一定', '要', '早', '一点儿', '结婚', '。'], 'In the past many people felt women had to marry early.', 'Dulu banyak orang merasa perempuan harus cepat menikah.'), say(['现在', '，', '这', '种', '观念', '逐渐', '转变', '了', '。'], 'Now this idea has gradually changed.', 'Sekarang pandangan ini perlahan berubah.'), say(['我', '认为', '，', '什么', '时候', '结婚', '属于', '个人', '的', '选择', '。'], 'I think when to marry is a personal choice.', 'Menurutku kapan menikah adalah pilihan pribadi.'), say(['从', '父母', '的', '角度', '看', '，', '他们', '担心', '孩子', '一', '个', '人', '生活', '太', '累', '，', '这', '也', '可以', '理解', '。'], 'From the parents\' angle, they worry their child will find life alone tiring, which is understandable.', 'Dari sudut orang tua, mereka khawatir anaknya lelah hidup sendiri, itu juga bisa dimengerti.'), say(['可是', '我们', '应该', '把', '孩子', '看作', '一', '个', '独立', '的', '人', '。'], 'But we should see a child as an independent person.', 'Tapi kita harus memandang anak sebagai orang yang mandiri.'), say(['我', '的', '原则', '是', '，', '哪怕', '父母', '的', '想法', '不', '一样', '，', '也', '应该', '尊重', '孩子', '的', '决定', '。'], 'My principle is that even if parents think differently, they should respect their child\'s decision.', 'Prinsipku, sekalipun pikiran orang tua berbeda, mereka tetap harus menghormati keputusan anak.')] },
      ],
    },
    {
      id: 'hsk5-u31-l8',
      title: { en: 'Review: changing attitudes', id: 'Ulasan: pandangan yang berubah' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '原则', options: ['原则', '制度', '限制'] },
        { kind: K.Listen, word: '属于', options: ['属于', '舒服', '叔叔'] },
        { kind: K.Collocate, pairs: [['转变', '观念'], ['违法', '行为'], ['限制', '自由'], ['社会', '地位']] },
        { kind: K.Contrast, words: ['看作', '当成'], note: { en: '看作 and 视为 mean "to regard as", often in a neutral or formal way: 把她看作姐姐, 被视为礼貌. 当成 also means "to take as", but often suggests treating something wrongly: 别把建议当成批评.', id: '看作 dan 视为 berarti "memandang sebagai", sering netral atau formal: 把她看作姐姐, 被视为礼貌. 当成 juga berarti "menganggap sebagai", tetapi sering menyiratkan anggapan yang keliru: 别把建议当成批评.' }, sentence: say(['他', '把', '我', '的', '玩', '笑', '当成', '真', '的', '了', '。'], 'He took my joke seriously.', 'Dia menganggap candaanku sungguhan.') },
        { kind: K.Compose, word: '否认', model: say(['她', '否认', '自己', '说', '过', '这些', '。'], 'She denied having said these things.', 'Dia membantah pernah mengatakan hal-hal itu.'), minChars: 8 },
        { kind: K.Build, sentence: say(['哪怕', '很', '累', '，', '她', '也', '坚持', '每', '天', '跑步', '。'], 'Even when tired, she runs every day.', 'Sekalipun capek, dia tetap lari setiap hari.'), distractors: ['丑', '权'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '为什么', '不', '同意', '他', '的', '观点', '？'], 'Why don\'t you agree with his view?', 'Mengapa kamu tidak setuju dengan pendapatnya?'), options: [say(['我', '想', '去', '银行', '。'], 'I want to go to the bank.', 'Aku mau ke bank.'), say(['因为', '他', '太', '主观', '了', '，', '没有', '看', '事实', '。'], 'Because he\'s too subjective and ignores the facts.', 'Karena dia terlalu subjektif dan tidak melihat fakta.'), say(['今天', '天气', '很', '好', '。'], 'The weather is nice today.', 'Cuaca hari ini bagus.')], answer: 1 },
        { kind: K.Match, words: ['客观', '视为', '合法', '妇女'] },
        { kind: K.Listen, word: '公平', options: ['公平', '公司', '平时'] },
        { kind: K.Match, words: ['他人', '某', '如', '必'] },
      ],
    },
  ],
};
