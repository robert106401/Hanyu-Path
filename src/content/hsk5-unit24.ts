import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** REPORT is Rina's news-style column on a beach clean-up, the unit's main reading text. */
const REPORT: Passage = {
  title: { en: 'Two tonnes of plastic in one morning', id: 'Satu pagi, ratusan kilo plastik' },
  lines: [
    { sentence: say(['上', '个', '星期天', '早上', '，', '两', '百', '多', '名', '志愿者', '来', '到', '雅加达', '北', '边', '的', '海', '边', '捡', '垃圾', '。'], 'Last Sunday morning more than two hundred volunteers came to a beach in north Jakarta to pick up rubbish.', 'Minggu pagi lalu lebih dari dua ratus sukarelawan datang ke pantai di Jakarta Utara untuk memungut sampah.') },
    { sentence: say(['这', '次', '活动', '是', '由', '几', '个', '大学生', '发起', '的', '，', '他们', '大', '多', '是', '第', '一', '次', '参加', '。'], 'The event was started by a few university students, and most of them were taking part for the first time.', 'Kegiatan ini diprakarsai beberapa mahasiswa, dan kebanyakan baru pertama kali ikut.') },
    { sentence: say(['沙子', '上', '到处', '都', '是', '塑料', '瓶子', '、', '袋子', '和', '吸管', '，', '有的', '地方', '垃圾', '堆', '得', '像', '小', '山', '一样', '。'], 'The sand was covered with plastic bottles, bags and straws, and in places the rubbish was piled up like little hills.', 'Pasir penuh botol plastik, kantong dan sedotan, di beberapa tempat sampah menumpuk seperti bukit kecil.') },
    { sentence: say(['一', '个', '上午', '，', '大家', '一共', '收集', '了', '九', '百', '多', '公斤', '垃圾', '，', '可见', '海', '边', '的', '污染', '有', '多', '严重', '。'], 'In one morning they collected over nine hundred kilos of rubbish, which shows how badly the beach is polluted.', 'Dalam satu pagi mereka mengumpulkan lebih dari sembilan ratus kilo sampah; jelaslah betapa parah pencemaran pantai itu.') },
    { sentence: say(['很', '多', '垃圾', '是', '人', '们', '随手', '扔', '掉', '的', '一次性', '的', '东西', '，', '用', '了', '几', '分钟', '，', '却', '要', '在', '海', '里', '留', '很', '多', '年', '。'], 'Much of it was disposable things people had thrown away without thinking; used for minutes, they stay in the sea for years.', 'Banyak sampah berupa barang sekali pakai yang dibuang begitu saja; dipakai beberapa menit, tapi bertahan di laut bertahun-tahun.') },
    { sentence: say(['有的', '塑料', '留', '在', '浅', '水', '里', '，', '有的', '沉', '到', '了', '很', '深', '的', '地方', '。'], 'Some plastic stays in shallow water, and some has sunk to great depths.', 'Sebagian plastik tertinggal di air dangkal, sebagian tenggelam sangat dalam.') },
    { sentence: say(['鱼', '和', '鸟', '以为', '塑料', '是', '吃', '的', '，', '可是', '塑料', '对', '它们', '不但', '没有', '好处', '，', '反而', '会', '危害', '它们', '的', '生存', '。'], 'Fish and birds think plastic is food, but far from doing them good, it threatens their survival.', 'Ikan dan burung mengira plastik makanan, padahal plastik bukannya bermanfaat, malah membahayakan kelangsungan hidup mereka.') },
    { sentence: say(['专门', '研究', '海洋', '的', '老师', '说', '，', '污染', '已经', '破坏', '了', '这里', '的', '自然', '平衡', '，', '有些', '鱼', '几乎', '消失', '了', '。'], 'A teacher who studies the ocean said pollution has upset the natural balance here, and some fish have almost disappeared.', 'Seorang dosen kelautan berkata pencemaran telah merusak keseimbangan alam di sini, dan beberapa jenis ikan hampir hilang.') },
    { sentence: say(['如果', '不', '采取', '措施', '，', '后果', '会', '越', '来', '越', '严重', '。'], 'If no measures are taken, the consequences will grow ever more serious.', 'Kalau tidak diambil langkah, akibatnya akan makin parah.') },
    { sentence: say(['志愿者', '们', '把', '捡', '到', '的', '垃圾', '分类', '，', '能', '回收', '的', '瓶子', '都', '送', '去', '重新', '利用', '。'], 'The volunteers sorted what they picked up and sent the recyclable bottles to be reused.', 'Para sukarelawan memilah sampah yang dipungut dan mengirim botol yang bisa didaur ulang untuk dimanfaatkan kembali.') },
    { sentence: say(['他们', '提倡', '大家', '少', '用', '一次性', '吸管', '和', '袋子', '，', '出门', '带', '自己', '的', '杯子', '。'], 'They urge everyone to use fewer disposable straws and bags and to carry their own cup.', 'Mereka menganjurkan semua orang mengurangi sedotan dan kantong sekali pakai serta membawa gelas sendiri.') },
    { sentence: say(['一', '个', '志愿者', '说', '，', '捡', '一', '次', '垃圾', '不', '能', '彻底', '解决', '问题', '，', '可是', '每', '个', '人', '都', '行动', '起来', '，', '海洋', '就', '会', '变', '干净', '。'], 'One volunteer said a single clean-up cannot solve the problem completely, but if everyone acts, the sea will become clean.', 'Seorang sukarelawan berkata sekali memungut sampah tidak menyelesaikan masalah sepenuhnya, tapi kalau semua orang bertindak, laut akan bersih.') },
  ],
};

/** SORTING is Rina and Teacher Wang talking about sorting rubbish at home, the unit's listening dialogue. */
const SORTING: Passage = {
  title: { en: 'Sorting the rubbish', id: 'Memilah sampah' },
  lines: [
    { speaker: Character.Wang, sentence: say(['丽娜', '，', '你', '在', '门口', '放', '这么', '多', '袋子', '干', '什么', '？'], 'Rina, why have you put so many bags by the door?', 'Rina, kenapa kamu menaruh banyak kantong di depan pintu?') },
    { speaker: Character.Rina, sentence: say(['我', '在', '给', '垃圾', '分类', '，', '瓶子', '、', '纸', '和', '吃', '剩', '的', '东西', '要', '分开', '放', '。'], 'I\'m sorting the rubbish. Bottles, paper and leftovers go separately.', 'Aku sedang memilah sampah. Botol, kertas dan sisa makanan dipisah.') },
    { speaker: Character.Wang, sentence: say(['这样', '做', '麻烦', '吗', '？'], 'Is it a lot of trouble?', 'Apakah repot?') },
    { speaker: Character.Rina, sentence: say(['刚', '开始', '有点儿', '麻烦', '，', '现在', '已经', '习惯', '了', '。'], 'It was a bit of a bother at first, but I am used to it now.', 'Awalnya agak repot, sekarang sudah terbiasa.') },
    { speaker: Character.Wang, sentence: say(['分', '好', '的', '瓶子', '你', '送', '到', '哪儿', '去', '？'], 'Where do you take the sorted bottles?', 'Botol yang sudah dipilah kamu bawa ke mana?') },
    { speaker: Character.Rina, sentence: say(['小区', '旁边', '有', '一', '个', '回收', '站', '，', '每', '个', '星期', '六', '都', '有', '人', '来', '收集', '。'], 'There is a recycling point next to the estate, and someone comes to collect every Saturday.', 'Di samping kompleks ada tempat daur ulang, setiap Sabtu ada yang datang mengumpulkan.') },
    { speaker: Character.Wang, sentence: say(['我', '以前', '觉得', '一', '个', '人', '做', '没有', '什么', '用', '。'], 'I used to think it was no use if just one person did it.', 'Dulu kupikir percuma kalau hanya satu orang yang melakukannya.') },
    { speaker: Character.Rina, sentence: say(['其实', '我们', '楼', '里', '已经', '有', '十', '几', '家', '开始', '分类', '了', '，', '可见', '一', '个', '人', '也', '能', '带', '动', '别人', '。'], 'Actually a dozen families in our building have started sorting, which shows one person can get others going.', 'Sebenarnya belasan keluarga di gedung kami sudah mulai memilah; jelaslah satu orang pun bisa menggerakkan orang lain.') },
    { speaker: Character.Wang, sentence: say(['好', '，', '那', '我', '也', '从', '今天', '开始', '。'], 'All right, then I will start today too.', 'Baiklah, aku juga mulai hari ini.') },
  ],
};

/** STRAW is the short story learners retell aloud. */
const STRAW: Passage = {
  title: { en: 'One straw', id: 'Satu sedotan' },
  lines: [
    { sentence: say(['丽娜', '在', '海', '边', '看', '到', '了', '一', '只', '受伤', '的', '鸟', '。'], 'On the beach Rina saw an injured bird.', 'Di pantai Rina melihat seekor burung yang terluka.') },
    { sentence: say(['原来', '，', '它', '的', '嘴', '里', '有', '一', '个', '吸管', '。'], 'It turned out a straw was stuck in its beak.', 'Ternyata sebuah sedotan tersangkut di paruhnya.') },
    { sentence: say(['志愿者', '帮', '它', '把', '吸管', '拿', '了', '出来', '。'], 'A volunteer helped take the straw out.', 'Seorang sukarelawan membantu mengeluarkan sedotan itu.') },
    { sentence: say(['丽娜', '想', '，', '小', '小', '的', '吸管', '也', '能', '危害', '动物', '的', '生存', '。'], 'Rina thought that even one little straw can threaten an animal’s life.', 'Rina berpikir, satu sedotan kecil pun bisa membahayakan hidup hewan.') },
    { sentence: say(['从', '那', '天', '起', '，', '她', '再', '也', '不用', '一次性', '吸管', '了', '。'], 'From that day on she never used a disposable straw again.', 'Sejak hari itu dia tidak pernah lagi memakai sedotan sekali pakai.') },
  ],
};

/**
 * HSK5_UNIT24 is the ocean-and-environment unit: Rina's news-style column
 * reports on a beach clean-up by student volunteers, and she talks with Teacher
 * Wang about sorting rubbish. Uses 2025 levels 1–4, HSK 5 units 1 and 4 (反而)
 * and units 22–24's level-5 words only.
 * Grammar: 〔五级 404〕 不但不/不但没有……，反而…… and 〔五级 402〕 ……，可见……. All text is original.
 */
export const HSK5_UNIT24: Unit = {
  id: 'hsk5-u24',
  level: 5,
  title: { en: 'Protecting the sea', id: 'Menjaga laut' },
  scene: { en: 'Rina joins volunteers picking plastic off a Jakarta beach and reports on what they found', id: 'Rina ikut sukarelawan memungut plastik di pantai Jakarta dan melaporkan temuan mereka' },
  goal: {
    en: 'I can talk about pollution and what we can do about it, such as sorting and reusing rubbish.',
    id: 'Saya bisa membicarakan polusi dan apa yang bisa kita lakukan, seperti memilah dan memakai ulang sampah.',
  },
  emblem: '海洋',
  lessons: [
    {
      id: 'hsk5-u24-l1',
      title: { en: 'A morning on the beach', id: 'Pagi di pantai' },
      teaches: ['志愿者', '捡', '堆', '沙子', '浅', '沉', '深度', '吸管', '一次性', '随手'],
      exercises: [
        { kind: K.NewWord, word: '志愿者', example: say(['很', '多大', '学生', '当', '了', '志愿者', '。'], 'Many university students became volunteers.', 'Banyak mahasiswa menjadi sukarelawan.') },
        { kind: K.NewWord, word: '捡', example: say(['我们', '在', '海', '边', '捡', '了', '很', '多', '垃圾', '。'], 'We picked up a lot of rubbish on the beach.', 'Kami memungut banyak sampah di pantai.'), collocations: [say(['捡', '垃圾'], 'to pick up rubbish', 'memungut sampah')] },
        { kind: K.NewWord, word: '堆', example: say(['门口', '堆', '着', '很', '多', '旧', '报纸', '。'], 'There is a pile of old newspapers by the door.', 'Di depan pintu menumpuk banyak koran bekas.') },
        { kind: K.ChooseMeaning, word: '捡', options: ['捡', '堆', '沉'] },
        { kind: K.NewWord, word: '沙子', example: say(['孩子', '们', '在', '海', '边', '玩', '沙子', '。'], 'The children are playing with sand on the beach.', 'Anak-anak bermain pasir di pantai.') },
        { kind: K.NewWord, word: '浅', example: say(['这儿', '的', '水', '很', '浅', '，', '孩子', '也', '可以', '下去', '玩', '。'], 'The water here is shallow, so children can go in too.', 'Air di sini dangkal, anak-anak juga boleh masuk.') },
        { kind: K.Listen, word: '浅', options: ['浅', '钱', '千'] },
        { kind: K.NewWord, word: '沉', example: say(['那个', '瓶子', '沉', '到', '了', '水', '里', '。'], 'That bottle sank into the water.', 'Botol itu tenggelam ke dalam air.') },
        { kind: K.NewWord, word: '深度', example: say(['这', '条', '河', '的', '深度', '有', '五', '米', '。'], 'This river is five metres deep.', 'Kedalaman sungai ini lima meter.') },
        { kind: K.NewWord, word: '吸管', example: say(['我', '喝', '饮料', '不用', '吸管', '。'], 'I don\'t use a straw for drinks.', 'Aku minum tanpa sedotan.') },
        { kind: K.Listen, word: '吸管', options: ['吸管', '习惯', '喜欢'] },
        { kind: K.NewWord, word: '一次性', example: say(['我们', '要', '少', '用', '一次性', '的', '杯子', '。'], 'We should use fewer disposable cups.', 'Kita harus mengurangi gelas sekali pakai.') },
        { kind: K.NewWord, word: '随手', example: say(['请', '不要', '随手', '扔', '垃圾', '。'], 'Please do not drop litter.', 'Tolong jangan buang sampah sembarangan.'), collocations: [say(['随手', '扔'], 'to throw away carelessly', 'buang sembarangan')] },
        { kind: K.ChooseMeaning, word: '随手', options: ['随手', '一次性', '深度'] },
        { kind: K.Contrast, words: ['浅', '深度'], note: { en: '浅 is an adjective, "shallow": 水很浅. 深度 is a noun, "depth", used with numbers or questions: 深度有五米.', id: '浅 adalah kata sifat, "dangkal": 水很浅. 深度 adalah kata benda, "kedalaman", dipakai dengan angka atau pertanyaan: 深度有五米.' }, sentence: say(['这里', '的', '水', '很', '浅', '。'], 'The water here is shallow.', 'Air di sini dangkal.') },
        { kind: K.Build, sentence: say(['志愿者', '们', '在', '沙子', '上', '捡', '垃圾', '。'], 'The volunteers are picking up rubbish on the sand.', 'Para sukarelawan memungut sampah di pasir.'), distractors: ['沉', '浅'] },
        { kind: K.Build, sentence: say(['请', '不要', '随手', '扔', '一次性', '吸管', '。'], 'Please do not toss away disposable straws.', 'Tolong jangan buang sedotan sekali pakai sembarangan.'), distractors: ['堆', '深度'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['周末', '你', '去', '哪儿', '了', '？'], 'Where did you go at the weekend?', 'Akhir pekan kamu ke mana?'), options: [say(['我', '在', '家', '里', '看', '书', '呢', '。'], 'I\'m reading at home.', 'Aku sedang membaca di rumah.'), say(['我', '去', '海', '边', '当', '志愿者', '，', '捡', '了', '一', '上午', '垃圾', '。'], 'I went to the beach as a volunteer and picked up rubbish all morning.', 'Aku ke pantai jadi sukarelawan, memungut sampah sepagian.'), say(['我', '不', '喜欢', '吃', '鱼', '。'], 'I don\'t like fish.', 'Aku tidak suka ikan.')], answer: 1 },
        { kind: K.Match, words: ['志愿者', '沙子', '吸管', '一次性'] },
      ],
    },
    {
      id: 'hsk5-u24-l2',
      title: { en: 'What pollution does', id: 'Akibat pencemaran' },
      teaches: ['有害', '危害', '损害', '破坏', '威胁', '后果', '造成', '消失', '生存', '平衡'],
      exercises: [
        { kind: K.NewWord, word: '有害', example: say(['塑料', '对', '海洋', '动物', '是', '有害', '的', '。'], 'Plastic is harmful to sea animals.', 'Plastik berbahaya bagi hewan laut.') },
        { kind: K.NewWord, word: '危害', example: say(['污染', '危害', '了', '人', '们', '的', '健康', '。'], 'Pollution has endangered people\'s health.', 'Pencemaran membahayakan kesehatan orang.') },
        { kind: K.NewWord, word: '损害', example: say(['睡觉', '太', '晚会', '损害', '身体', '。'], 'Going to bed too late harms your body.', 'Tidur terlalu larut merusak tubuh.') },
        { kind: K.ChooseMeaning, word: '损害', options: ['损害', '消失', '生存'] },
        { kind: K.NewWord, word: '破坏', example: say(['不要', '破坏', '公园', '里', '的', '花', '和', '树', '。'], 'Don\'t damage the flowers and trees in the park.', 'Jangan merusak bunga dan pohon di taman.') },
        { kind: K.NewWord, word: '威胁', example: say(['垃圾', '正在', '威胁', '海', '里', '的', '生物', '。'], 'Rubbish is threatening life in the sea.', 'Sampah sedang mengancam makhluk hidup di laut.') },
        { kind: K.Listen, word: '威胁', options: ['威胁', '卫生', '为了'] },
        { kind: K.NewWord, word: '后果', example: say(['你', '想', '过', '这样', '做', '的', '后果', '吗', '？'], 'Have you thought about the consequences of doing this?', 'Pernahkah kamu memikirkan akibatnya?') },
        { kind: K.NewWord, word: '造成', example: say(['那', '场', '暴雨', '造成', '了', '很', '大', '的', '损失', '。'], 'That storm caused great losses.', 'Hujan badai itu menimbulkan kerugian besar.') },
        { kind: K.NewWord, word: '消失', example: say(['很', '多', '动物', '正在', '慢', '慢', '消失', '。'], 'Many animals are slowly disappearing.', 'Banyak hewan perlahan-lahan menghilang.') },
        { kind: K.NewWord, word: '生存', example: say(['动物', '需要', '干净', '的', '水', '才', '能', '生存', '。'], 'Animals need clean water to survive.', 'Hewan butuh air bersih untuk bertahan hidup.') },
        { kind: K.NewWord, word: '平衡', example: say(['我们', '要', '保护', '自然', '的', '平衡', '。'], 'We must protect the balance of nature.', 'Kita harus menjaga keseimbangan alam.') },
        { kind: K.Listen, word: '平衡', options: ['平衡', '苹果', '朋友'] },
        { kind: K.Contrast, words: ['危害', '损害'], note: { en: '危害 is about serious danger, often to life, health or safety: 危害健康, 危害生存. 损害 means to damage or hurt something, often interests, the body or a relationship: 损害身体, 损害公司.', id: '危害 menyangkut bahaya serius, sering bagi nyawa, kesehatan atau keselamatan: 危害健康, 危害生存. 损害 berarti merusak atau merugikan sesuatu, sering kepentingan, tubuh atau hubungan: 损害身体, 损害公司.' }, sentence: say(['吸', '烟', '会', '危害', '健康', '。'], 'Smoking endangers your health.', 'Merokok membahayakan kesehatan.') },
        { kind: K.Build, sentence: say(['塑料', '垃圾', '造成', '了', '严重', '的', '污染', '。'], 'Plastic rubbish has caused serious pollution.', 'Sampah plastik menimbulkan pencemaran parah.'), distractors: ['平衡', '消失'] },
        { kind: K.Build, sentence: say(['污染', '破坏', '了', '海洋', '的', '平衡', '。'], 'Pollution has upset the ocean\'s balance.', 'Pencemaran merusak keseimbangan laut.'), distractors: ['有害', '后果'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['为什么', '这里', '的', '鱼', '越', '来', '越', '少', '了', '？'], 'Why are there fewer and fewer fish here?', 'Mengapa ikan di sini makin sedikit?'), options: [say(['因为', '我', '今天', '没有', '带', '钱', '。'], 'Because I didn\'t bring money today.', 'Karena hari ini aku tidak bawa uang.'), say(['因为', '它们', '很', '好吃', '。'], 'Because they\'re tasty.', 'Karena rasanya enak.'), say(['因为', '污染', '威胁', '着', '它们', '的', '生存', '。'], 'Because pollution threatens their survival.', 'Karena pencemaran mengancam kelangsungan hidup mereka.')], answer: 2 },
        { kind: K.Match, words: ['破坏', '消失', '生存', '后果'] },
      ],
    },
    {
      id: 'hsk5-u24-l3',
      title: { en: 'Taking action', id: 'Bertindak' },
      teaches: ['行动', '发起', '采取', '措施', '防止', '阻止', '彻底', '提倡', '维持'],
      exercises: [
        { kind: K.NewWord, word: '行动', example: say(['保护', '环境', '，', '要', '从', '现在', '开始', '行动', '。'], 'To protect the environment, we have to act now.', 'Untuk menjaga lingkungan, kita harus bertindak mulai sekarang.'), collocations: [say(['行动', '起来'], 'to take action', 'mulai bertindak')] },
        { kind: K.NewWord, word: '发起', example: say(['这', '次', '活动', '是', '几', '个', '学生', '发起', '的', '。'], 'This event was started by a few students.', 'Kegiatan ini diprakarsai beberapa siswa.') },
        { kind: K.NewWord, word: '采取', example: say(['公司', '采取', '了', '新', '的', '办法', '。'], 'The company has adopted a new approach.', 'Perusahaan mengambil cara baru.') },
        { kind: K.NewWord, word: '措施', example: say(['我们', '必须', '采取', '措施', '减少', '垃圾', '。'], 'We must take measures to reduce rubbish.', 'Kita harus mengambil langkah mengurangi sampah.'), collocations: [say(['采取', '措施'], 'to take measures', 'mengambil langkah')] },
        { kind: K.ChooseMeaning, word: '措施', options: ['措施', '行动', '发起'] },
        { kind: K.NewWord, word: '防止', example: say(['多', '喝', '水', '可以', '防止', '生病', '。'], 'Drinking plenty of water helps prevent illness.', 'Banyak minum air bisa mencegah sakit.') },
        { kind: K.NewWord, word: '阻止', example: say(['他', '想', '去', '游泳', '，', '可是', '妈妈', '阻止', '了', '他', '。'], 'He wanted to go swimming, but his mum stopped him.', 'Dia ingin berenang, tapi ibunya melarangnya.') },
        { kind: K.Listen, word: '阻止', options: ['阻止', '主要', '足球'] },
        { kind: K.NewWord, word: '彻底', example: say(['他', '把', '房间', '彻底', '打扫', '了', '一', '遍', '。'], 'He gave the room a thorough clean.', 'Dia membersihkan kamar secara tuntas.') },
        { kind: K.NewWord, word: '提倡', example: say(['学校', '提倡', '学生', '骑', '自行车', '上学', '。'], 'The school encourages students to cycle to school.', 'Sekolah menganjurkan siswa bersepeda ke sekolah.') },
        { kind: K.NewWord, word: '维持', example: say(['这里', '的', '水', '很', '少', '，', '很', '难', '维持', '生活', '。'], 'There is little water here, and it is hard to make a living.', 'Air di sini sedikit, sulit mempertahankan hidup.') },
        { kind: K.Listen, word: '维持', options: ['维持', '一直', '意思'] },
        { kind: K.Contrast, words: ['防止', '阻止'], note: { en: '防止 means to prevent something bad before it happens: 防止污染, 防止生病. 阻止 means to stop a person or an action that is already starting: 阻止他, 阻止这件事.', id: '防止 berarti mencegah hal buruk sebelum terjadi: 防止污染, 防止生病. 阻止 berarti menghentikan orang atau tindakan yang sudah mulai: 阻止他, 阻止这件事.' }, sentence: say(['我们', '要', '防止', '海洋', '污染', '。'], 'We must prevent ocean pollution.', 'Kita harus mencegah pencemaran laut.') },
        { kind: K.Build, sentence: say(['这个', '城市', '采取', '了', '很', '多', '环保', '措施', '。'], 'This city has taken many environmental measures.', 'Kota ini mengambil banyak langkah perlindungan lingkungan.'), distractors: ['阻止', '维持'] },
        { kind: K.Build, sentence: say(['我们', '提倡', '大家', '少', '用', '塑料', '袋', '。'], 'We encourage everyone to use fewer plastic bags.', 'Kami menganjurkan semua orang mengurangi kantong plastik.'), distractors: ['彻底', '发起'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['怎么', '防止', '塑料', '进', '到', '海', '里', '？'], 'How do we stop plastic getting into the sea?', 'Bagaimana mencegah plastik masuk ke laut?'), options: [say(['少', '用', '一次性', '的', '东西', '，', '不', '随手', '扔', '垃圾', '。'], 'Use fewer disposables and don\'t litter.', 'Kurangi barang sekali pakai dan jangan buang sampah sembarangan.'), say(['海', '里', '的', '鱼', '很', '多', '。'], 'There are many fish in the sea.', 'Ikan di laut banyak.'), say(['我', '明天', '坐', '飞机', '。'], 'I\'m flying tomorrow.', 'Besok aku naik pesawat.')], answer: 0 },
        { kind: K.Match, words: ['行动', '采取', '提倡', '彻底'] },
      ],
    },
    {
      id: 'hsk5-u24-l4',
      title: { en: 'Sort, collect, reuse', id: 'Pilah, kumpulkan, manfaatkan' },
      teaches: ['分类', '回收', '收集', '利用', '捐', '灰', '爱护', '可见'],
      exercises: [
        { kind: K.NewWord, word: '分类', example: say(['我', '每', '天', '都', '把', '垃圾', '分类', '。'], 'I sort my rubbish every day.', 'Setiap hari aku memilah sampah.'), collocations: [say(['垃圾', '分类'], 'sorting rubbish', 'memilah sampah')] },
        { kind: K.NewWord, word: '回收', example: say(['这些', '瓶子', '都', '可以', '回收', '。'], 'All these bottles can be recycled.', 'Semua botol ini bisa didaur ulang.') },
        { kind: K.NewWord, word: '收集', example: say(['他', '喜欢', '收集', '旧', '照片', '。'], 'He likes collecting old photos.', 'Dia suka mengumpulkan foto lama.') },
        { kind: K.ChooseMeaning, word: '收集', options: ['收集', '回收', '分类'] },
        { kind: K.NewWord, word: '利用', example: say(['我们', '可以', '利用', '旧', '纸', '做', '新', '的', '本子', '。'], 'We can use old paper to make new notebooks.', 'Kita bisa memanfaatkan kertas bekas untuk membuat buku baru.') },
        { kind: K.NewWord, word: '捐', example: say(['她', '把', '旧', '衣服', '捐', '给', '了', '山', '区', '的', '孩子', '。'], 'She donated her old clothes to children in the mountains.', 'Dia menyumbangkan baju bekas untuk anak-anak di pegunungan.') },
        { kind: K.Listen, word: '捐', options: ['捐', '决定', '见'] },
        { kind: K.NewWord, word: '灰', example: say(['桌子', '上', '都', '是', '灰', '。'], 'The table is covered in dust.', 'Meja penuh debu.') },
        { kind: K.NewWord, word: '爱护', example: say(['我们', '要', '爱护', '身边', '的', '环境', '。'], 'We should take good care of the environment around us.', 'Kita harus menjaga lingkungan di sekitar kita.') },
        { kind: K.NewWord, word: '可见', example: say(['他', '每', '天', '都', '去', '海', '边', '捡', '垃圾', '，', '可见', '他', '很', '爱护', '环境', '。'], 'He picks up litter on the beach every day, which shows how much he cares about the environment.', 'Dia memungut sampah di pantai setiap hari; jelaslah dia sangat peduli lingkungan.') },
        { kind: K.Listen, word: '可见', options: ['可见', '可以', '客人'] },
        { kind: K.Contrast, words: ['收集', '回收'], note: { en: '收集 means to gather things together from different places: 收集瓶子, 收集照片. 回收 means to take used things back so they can be reused or recycled: 回收旧电池.', id: '收集 berarti mengumpulkan barang dari berbagai tempat: 收集瓶子, 收集照片. 回收 berarti mengambil kembali barang bekas agar bisa dipakai lagi atau didaur ulang: 回收旧电池.' }, sentence: say(['志愿者', '们', '收集', '了', '很', '多', '垃圾', '。'], 'The volunteers collected a lot of rubbish.', 'Para sukarelawan mengumpulkan banyak sampah.') },
        { kind: K.Build, sentence: say(['旧', '瓶子', '可以', '回收', '利用', '。'], 'Old bottles can be recycled.', 'Botol bekas bisa didaur ulang.'), distractors: ['捐', '灰'] },
        { kind: K.Build, sentence: say(['大家', '都', '应该', '爱护', '海洋', '。'], 'Everyone should take care of the sea.', 'Semua orang harus menjaga laut.'), distractors: ['收集', '可见'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['这些', '旧', '书', '你', '打算', '怎么办', '？'], 'What are you going to do with these old books?', 'Buku-buku lama ini mau kamu apakan?'), options: [say(['我', '打算', '捐', '给', '学校', '的', '图书馆', '。'], 'I\'m going to donate them to the school library.', 'Aku mau menyumbangkannya ke perpustakaan sekolah.'), say(['我', '已经', '看', '过_guo', '这个', '电影', '了', '。'], 'I\'ve already seen this film.', 'Aku sudah menonton film ini.'), say(['书店', '八', '点', '关', '门', '。'], 'The bookshop closes at eight.', 'Toko buku tutup jam delapan.')], answer: 0 },
        { kind: K.Match, words: ['分类', '回收', '利用', '爱护'] },
      ],
    },
    {
      id: 'hsk5-u24-l5',
      title: { en: 'Reading: a beach clean-up', id: 'Membaca: bersih-bersih pantai' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: REPORT },
        { kind: K.Grammar, card: { title: { en: '〔五级 404〕 不但不/不但没有……，反而……: far from …, actually …', id: '〔五级 404〕 不但不/不但没有……，反而……: bukannya …, malah …' }, pattern: '主语 + 不但不 / 不但没有 + 动词，反而 + 相反的结果', rule: { en: 'This pattern says that the expected result did not happen and the opposite happened instead. 不但不 / 不但没有 denies what you would expect; 反而 introduces the surprising opposite.', id: 'Pola ini menyatakan hasil yang diharapkan tidak terjadi, malah terjadi sebaliknya. 不但不 / 不但没有 menyangkal yang diharapkan; 反而 membuka kebalikan yang mengejutkan.' }, examples: [say(['塑料', '对', '鱼', '不但', '没有', '好处', '，', '反而', '会', '危害', '它们', '的', '生存', '。'], 'Far from doing fish any good, plastic threatens their survival.', 'Plastik bukannya bermanfaat bagi ikan, malah membahayakan hidup mereka.'), say(['雨', '不但', '没有', '停', '，', '反而', '越', '下', '越', '大', '了', '。'], 'Far from stopping, the rain got heavier and heavier.', 'Hujan bukannya berhenti, malah makin deras.'), say(['他', '不但', '不', '生气', '，', '反而', '笑', '了', '。'], 'Far from getting angry, he laughed.', 'Dia bukannya marah, malah tertawa.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 402〕 ……，可见……: …, which shows …', id: '〔五级 402〕 ……，可见……: …, jelaslah …' }, pattern: '事实，可见 + 结论', rule: { en: '可见 draws a conclusion from the fact just stated: "from this we can see". The fact comes first, then 可见 and what it shows.', id: '可见 menarik kesimpulan dari fakta yang baru disebut: "dari sini terlihat". Fakta diletakkan di depan, lalu 可见 dan kesimpulannya.' }, examples: [say(['一', '个', '上午', '就', '收集', '了', '九', '百', '多', '公斤', '垃圾', '，', '可见', '海', '边', '的', '污染', '有', '多', '严重', '。'], 'Over nine hundred kilos were collected in one morning, which shows how badly the beach is polluted.', 'Dalam satu pagi terkumpul lebih dari sembilan ratus kilo sampah; jelaslah betapa parah pencemaran pantai.'), say(['我们', '楼', '里', '已经', '有', '十', '几', '家', '开始', '分类', '了', '，', '可见', '一', '个', '人', '也', '能', '带', '动', '别人', '。'], 'A dozen families in our building have started sorting, which shows one person can get others going.', 'Belasan keluarga di gedung kami sudah memilah; jelaslah satu orang pun bisa menggerakkan orang lain.')] } },
        { kind: K.ReadPassage, passage: REPORT, question: { prompt: say(['这', '次', '活动', '是', '谁', '发起', '的', '？'], 'Who started the event?', 'Siapa yang memprakarsai kegiatan ini?'), options: [say(['几', '个', '大学生'], 'A few university students', 'Beberapa mahasiswa'), say(['海', '边', '的', '老师'], 'A teacher at the beach', 'Seorang guru di pantai'), say(['一', '家', '公司'], 'A company', 'Sebuah perusahaan'), say(['丽娜'], 'Rina', 'Rina')], answer: 0 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: REPORT, question: { prompt: say(['志愿者', '们', '一', '个', '上午', '收集', '了', '多少', '垃圾', '？'], 'How much rubbish did the volunteers collect in one morning?', 'Berapa banyak sampah yang dikumpulkan sukarelawan dalam satu pagi?'), options: [say(['两', '百', '多', '公斤'], 'Over two hundred kilos', 'Lebih dari dua ratus kilo'), say(['九', '百', '多', '公斤'], 'Over nine hundred kilos', 'Lebih dari sembilan ratus kilo'), say(['两', '千', '公斤'], 'Two thousand kilos', 'Dua ribu kilo'), say(['九', '十', '公斤'], 'Ninety kilos', 'Sembilan puluh kilo')], answer: 1 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: REPORT, question: { prompt: say(['塑料', '对', '鱼', '和', '鸟', '有', '什么', '危害', '？'], 'How does plastic harm fish and birds?', 'Apa bahaya plastik bagi ikan dan burung?'), options: [say(['它们', '不', '喜欢', '塑料', '的', '颜色'], 'They don\'t like its colour', 'Mereka tidak suka warnanya'), say(['塑料', '让', '海', '水', '变', '热'], 'It warms the sea', 'Plastik membuat air laut panas'), say(['它们', '以为', '塑料', '是', '吃', '的'], 'They think it is food', 'Mereka mengira plastik makanan'), say(['塑料', '让', '它们', '找', '不', '到', '家'], 'It stops them finding home', 'Plastik membuat mereka tersesat')], answer: 2 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: REPORT, question: { prompt: say(['志愿者', '们', '提倡', '大家', '做', '什么', '？'], 'What do the volunteers urge everyone to do?', 'Apa yang dianjurkan para sukarelawan?'), options: [say(['每', '天', '去', '海', '边', '游泳'], 'Swim at the beach every day', 'Berenang di pantai setiap hari'), say(['不', '吃', '海', '里', '的', '鱼'], 'Don\'t eat fish from the sea', 'Tidak makan ikan laut'), say(['多', '买', '新', '杯子'], 'Buy more new cups', 'Membeli lebih banyak gelas baru'), say(['少', '用', '一次性', '吸管', '和', '袋子'], 'Use fewer disposable straws and bags', 'Mengurangi sedotan dan kantong sekali pakai')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['很', '多', '垃圾', '是', '人', '们', '随手', '扔', '掉', '的', '一次性', '的', '东西', '。'], 'Much of the rubbish is disposable things people throw away without thinking.', 'Banyak sampah berupa barang sekali pakai yang dibuang begitu saja.'), say(['如果', '不', '采取', '措施', '，', '后果', '会', '越', '来', '越', '严重', '。'], 'If no measures are taken, the consequences will grow ever more serious.', 'Kalau tidak diambil langkah, akibatnya akan makin parah.')], gaps: [{ line: 0, index: 6, options: ['随手', '彻底', '可见', '浅'] }, { line: 0, index: 10, options: ['一次性', '有害', '深度', '平衡'] }, { line: 1, index: 2, options: ['采取', '收集', '捐', '回收'] }, { line: 1, index: 5, options: ['后果', '措施', '沙子', '志愿者'] }] },
      ],
    },
    {
      id: 'hsk5-u24-l6',
      title: { en: 'Listening: sorting the rubbish', id: 'Mendengar: memilah sampah' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: SORTING, question: { prompt: say(['丽娜', '在', '门口', '做', '什么', '？'], 'What is Rina doing by the door?', 'Apa yang dilakukan Rina di depan pintu?'), options: [say(['给', '垃圾', '分类'], 'Sorting the rubbish', 'Memilah sampah'), say(['打扫', '房间'], 'Cleaning the room', 'Membersihkan kamar'), say(['准备', '搬家'], 'Getting ready to move', 'Bersiap pindah rumah'), say(['等', '王', '老师'], 'Waiting for Teacher Wang', 'Menunggu Guru Wang')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: SORTING, question: { prompt: say(['分', '好', '的', '瓶子', '送', '到', '哪儿', '？'], 'Where do the sorted bottles go?', 'Botol yang sudah dipilah dibawa ke mana?'), options: [say(['送', '给', '邻居'], 'To the neighbours', 'Ke tetangga'), say(['扔', '到', '海', '里'], 'Into the sea', 'Ke laut'), say(['小区', '旁边', '的', '回收', '站'], 'The recycling point by the estate', 'Tempat daur ulang di samping kompleks'), say(['公司'], 'The office', 'Kantor')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: SORTING, question: { prompt: say(['王', '老师', '最后', '决定', '做', '什么', '？'], 'What does Teacher Wang decide in the end?', 'Apa keputusan Guru Wang pada akhirnya?'), options: [say(['不', '分类', '，', '太', '麻烦'], 'Not to sort; it\'s too much trouble', 'Tidak memilah, terlalu repot'), say(['让', '丽娜', '帮忙', '分类'], 'To ask Rina to sort for them', 'Meminta Rina memilah'), say(['搬', '到', '丽娜', '的', '楼', '里'], 'To move to Rina\'s building', 'Pindah ke gedung Rina'), say(['从', '今天', '开始', '分类'], 'To start sorting today', 'Mulai memilah hari ini')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['志愿者', '们', '来', '到', '海', '边', '。'], 'The volunteers arrive at the beach.', 'Para sukarelawan tiba di pantai.'), say(['他们', '在', '沙子', '上', '捡', '塑料', '瓶子', '和', '吸管', '。'], 'They pick plastic bottles and straws off the sand.', 'Mereka memungut botol plastik dan sedotan di pasir.'), say(['他们', '一共', '收集', '了', '九', '百', '多', '公斤', '垃圾', '。'], 'They collect over nine hundred kilos in all.', 'Mereka mengumpulkan lebih dari sembilan ratus kilo sampah.'), say(['大家', '把', '垃圾', '分类', '。'], 'Everyone sorts the rubbish.', 'Semua memilah sampah.'), say(['能', '回收', '的', '瓶子', '被', '送', '去', '重新', '利用', '。'], 'Recyclable bottles are sent to be reused.', 'Botol yang bisa didaur ulang dikirim untuk dimanfaatkan.')], hint: { en: 'Put the clean-up in order.', id: 'Urutkan kegiatan bersih-bersih itu.' } },
        { kind: K.Speak, sentence: say(['一', '个', '人', '也', '能', '带', '动', '别人', '。'], 'One person can get others going.', 'Satu orang pun bisa menggerakkan orang lain.') },
      ],
    },
    {
      id: 'hsk5-u24-l7',
      title: { en: 'Writing: small habits, big changes', id: 'Menulis: kebiasaan kecil, perubahan besar' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['我', '以前', '喝', '饮料', '总是', '用', '吸管', '。'], 'I always used to drink with a straw.', 'Dulu aku selalu minum dengan sedotan.'), say(['有', '一', '次', '，', '我', '在', '海', '边', '看', '到', '一', '只', '鸟', '的', '嘴', '里', '有', '吸管', '。'], 'Once on the beach I saw a bird with a straw in its beak.', 'Suatu kali di pantai aku melihat burung dengan sedotan di paruhnya.'), say(['从', '那', '以后', '，', '我', '出门', '都', '带', '自己', '的', '杯子', '。'], 'Since then I carry my own cup when I go out.', 'Sejak itu aku membawa gelas sendiri saat keluar.'), say(['我', '还', '开始', '在', '家', '里', '给', '垃圾', '分类', '。'], 'I also started sorting rubbish at home.', 'Aku juga mulai memilah sampah di rumah.'), say(['一', '开始', '家人', '觉得', '麻烦', '，', '后来', '也', '跟', '着', '做', '了', '。'], 'At first my family thought it was a bother, but later they joined in.', 'Awalnya keluargaku merasa repot, lalu ikut melakukannya.'), say(['我', '相信', '，', '小', '习惯', '也', '能', '带', '来', '大', '变化', '。'], 'I believe small habits can bring big changes.', 'Aku percaya kebiasaan kecil bisa membawa perubahan besar.')], removed: [1, 4], extra: [say(['大象', '的', '鼻子', '很', '长', '，', '力气', '很', '大', '。'], 'Elephants have long trunks and great strength.', 'Gajah berbelalai panjang dan bertenaga besar.')] },
        { kind: K.Retell, passage: STRAW, keywords: ['海', '吸管', '志愿者', '危害', '一次性'] },
        { kind: K.Compose, word: '爱护', model: say(['我们', '应该', '爱护', '身边', '的', '环境', '。'], 'We should take care of the environment around us.', 'Kita harus menjaga lingkungan di sekitar kita.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'What environmental problem worries you most where you live? What causes it, and what can people do? Write at least 100 characters.', id: 'Masalah lingkungan apa yang paling kamu khawatirkan di tempat tinggalmu? Apa penyebabnya, dan apa yang bisa dilakukan orang? Tulis minimal 100 karakter.' }, minChars: 100, targets: ['造成', '措施', '可见'], checklist: [{ en: 'I named the problem and where it happens.', id: 'Aku menyebutkan masalahnya dan di mana terjadi.' }, { en: 'I explained the cause and the harm (造成, 危害…).', id: 'Aku menjelaskan penyebab dan bahayanya (造成, 危害…).' }, { en: 'I used 可见 or 不但不……反而…….', id: 'Aku memakai 可见 atau 不但不……反而…….' }, { en: 'I suggested what people can do (采取措施, 提倡…).', id: 'Aku menyarankan apa yang bisa dilakukan (采取措施, 提倡…).' }], model: [say(['我', '住', '的', '城市', '旁边', '有', '一', '条', '河', '，', '从', '前', '河', '水', '很', '干净', '。'], 'There is a river by my city, and its water used to be clean.', 'Di samping kotaku ada sungai yang dulu airnya bersih.'), say(['这', '几', '年', '，', '很', '多', '人', '随手', '往', '河', '里', '扔', '垃圾', '，', '造成', '了', '严重', '的', '污染', '。'], 'In recent years many people have thrown litter into it, causing serious pollution.', 'Beberapa tahun ini banyak orang membuang sampah sembarangan ke sungai, menimbulkan pencemaran parah.'), say(['河', '里', '的', '鱼', '越', '来', '越', '少', '，', '有的', '已经', '消失', '了', '，', '可见', '污染', '的', '后果', '有', '多', '严重', '。'], 'There are fewer and fewer fish, and some have disappeared, which shows how serious the consequences are.', 'Ikan makin sedikit, sebagian sudah hilang; jelaslah betapa parah akibat pencemaran.'), say(['有', '人', '觉得', '一', '个', '人', '做', '不', '了_liao', '什么', '，', '可是', '我', '不', '这样', '想', '。'], 'Some think one person cannot do much, but I disagree.', 'Ada yang merasa satu orang tidak bisa berbuat banyak, tapi aku tidak berpikir begitu.'), say(['我', '认为', '，', '我们', '应该', '采取', '措施', '，', '比如', '把', '垃圾', '分类', '，', '少', '用', '一次性', '的', '东西', '。'], 'I think we should take measures, such as sorting rubbish and using fewer disposables.', 'Menurutku kita harus mengambil langkah, misalnya memilah sampah dan mengurangi barang sekali pakai.'), say(['如果', '每', '个', '人', '都', '行动', '起来', '，', '河', '水', '一定', '会', '重新', '变', '干净', '。'], 'If everyone acts, the river will surely be clean again.', 'Kalau semua orang bertindak, air sungai pasti bersih kembali.')] },
      ],
    },
    {
      id: 'hsk5-u24-l8',
      title: { en: 'Review: protecting the sea', id: 'Ulasan: menjaga laut' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '平衡', options: ['平衡', '后果', '措施'] },
        { kind: K.Listen, word: '回收', options: ['回收', '回答', '会议'] },
        { kind: K.Collocate, pairs: [['采取', '措施'], ['垃圾', '分类'], ['破坏', '平衡'], ['爱护', '环境']] },
        { kind: K.Contrast, words: ['防止', '阻止'], note: { en: '防止 means to prevent something bad before it happens: 防止污染, 防止生病. 阻止 means to stop a person or an action that is already starting: 阻止他, 阻止这件事.', id: '防止 berarti mencegah hal buruk sebelum terjadi: 防止污染, 防止生病. 阻止 berarti menghentikan orang atau tindakan yang sudah mulai: 阻止他, 阻止这件事.' }, sentence: say(['他', '想', '随手', '扔', '垃圾', '，', '我', '马上', '阻止', '了', '他', '。'], 'He was about to drop litter, and I stopped him at once.', 'Dia hendak membuang sampah sembarangan, dan aku langsung mencegahnya.') },
        { kind: K.Compose, word: '造成', model: say(['塑料', '垃圾', '造成', '了', '很', '大', '的', '污染', '。'], 'Plastic rubbish has caused a lot of pollution.', 'Sampah plastik menimbulkan banyak pencemaran.'), minChars: 8 },
        { kind: K.Build, sentence: say(['雨', '不但', '没有', '停', '，', '反而', '越', '下', '越', '大', '。'], 'Far from stopping, the rain got heavier.', 'Hujan bukannya berhenti, malah makin deras.'), distractors: ['捐', '灰'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '为什么', '带', '自己', '的', '杯子', '？'], 'Why do you bring your own cup?', 'Kenapa kamu bawa gelas sendiri?'), options: [say(['因为', '我', '很', '渴', '。'], 'Because I\'m thirsty.', 'Karena aku haus.'), say(['因为', '杯子', '很', '贵', '。'], 'Because cups are expensive.', 'Karena gelas mahal.'), say(['因为', '我', '想', '少', '用', '一次性', '的', '杯子', '。'], 'Because I want to use fewer disposable cups.', 'Karena aku ingin mengurangi gelas sekali pakai.')], answer: 2 },
        { kind: K.Match, words: ['有害', '威胁', '消失', '生存'] },
        { kind: K.Listen, word: '志愿者', options: ['志愿者', '自行车', '知道'] },
        { kind: K.Match, words: ['沙子', '堆', '沉', '浅'] },
      ],
    },
  ],
};
