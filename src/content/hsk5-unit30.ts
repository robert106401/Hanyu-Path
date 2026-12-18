import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** NEWS is Rina's news column on population change, the unit's main reading text. */
const NEWS: Passage = {
  title: { en: 'A young country is growing up', id: 'Negara muda yang sedang beranjak dewasa' },
  lines: [
    { sentence: say(['印度尼西亚', '的', '人口', '将近', '三', '亿', '，', '是', '世界', '上', '人口', '很', '多', '的', '国家', '。'], 'Indonesia has nearly three hundred million people, one of the most populous countries in the world.', 'Penduduk Indonesia hampir tiga ratus juta, salah satu negara berpenduduk terbanyak di dunia.') },
    { sentence: say(['统计', '数字', '表明', '，', '年轻', '人', '在', '总', '人口', '中', '占', '的', '比例', '很', '高', '，', '平均', '年龄', '还', '不', '到', '三', '十', '岁', '。'], 'Statistics show young people make up a high share of the population, and the average age is under thirty.', 'Statistik menunjukkan anak muda merupakan bagian besar dari penduduk, dan usia rata-rata belum sampai tiga puluh tahun.') },
    { sentence: say(['可是', '近年来', '，', '人口', '增长', '的', '速度', '逐渐', '慢', '了', '下来', '。'], 'But in recent years population growth has gradually slowed.', 'Namun beberapa tahun terakhir, laju pertumbuhan penduduk perlahan melambat.') },
    { sentence: say(['在', '爷爷', '奶奶', '那个', '年代', '，', '一', '个', '家庭', '常常', '有', '五', '六', '个', '孩子', '，', '现在', '大多', '是', '两', '个', '。'], 'In our grandparents\' day a family often had five or six children; now most have two.', 'Pada zaman kakek-nenek kita, satu keluarga sering punya lima enam anak; sekarang kebanyakan dua.') },
    { sentence: say(['很', '多', '因素', '促使', '了', '这个', '变化', '，', '比如', '教育', '水平', '提高', '了', '，', '城市', '里', '的', '物价', '也', '上升', '了', '。'], 'Many factors have driven this change: education levels have risen, and prices in the cities have gone up too.', 'Banyak faktor mendorong perubahan ini, misalnya tingkat pendidikan naik dan harga barang di kota juga naik.') },
    { sentence: say(['与', '此', '同时', '，', '老人', '的', '比例', '也', '在', '缓慢', '上升', '。'], 'At the same time, the share of older people is slowly rising.', 'Pada saat yang sama, proporsi orang tua juga perlahan naik.') },
    { sentence: say(['专家', '预测', '，', '二', '三', '十', '年', '以后', '，', '这个', '趋势', '还', '会', '加速', '。'], 'Experts predict this trend will speed up in twenty or thirty years.', 'Para pakar memprediksi dua tiga puluh tahun lagi tren ini akan makin cepat.') },
    { sentence: say(['这', '意味着', '，', '社会', '要', '提前', '为', '老人', '的', '生活', '做', '好', '准备', '。'], 'This means society needs to prepare early for older people’s lives.', 'Ini berarti masyarakat harus bersiap lebih awal untuk kehidupan orang tua.') },
    { sentence: say(['当前', '，', '年轻', '人', '也', '面临', '着', '新', '的', '问题', '。'], 'At present young people also face new problems.', 'Saat ini anak muda juga menghadapi masalah baru.') },
    { sentence: say(['很', '多', '人', '处于', '工作', '和', '生活', '压力', '都', '很', '大', '的', '时期', '，', '没有', '时间', '照顾', '家人', '。'], 'Many are at a stage where both work and life are stressful, with no time to look after family.', 'Banyak yang berada di masa ketika tekanan kerja dan hidup sama-sama besar, tanpa waktu merawat keluarga.') },
    { sentence: say(['总体', '来', '看', '，', '这些', '现状', '反映', '了', '一', '个', '国家', '走', '向', '现代', '化', '的', '过程', '。'], 'Overall, these conditions reflect a country on its way to modernisation.', 'Secara keseluruhan, keadaan ini mencerminkan proses sebuah negara menuju modernisasi.') },
    { sentence: say(['假如', '各行各业', '都', '能', '提前', '想', '办法', '，', '变化', '就', '不', '一定', '是', '不利', '的', '事情', '。'], 'If every sector can plan ahead, change need not be a bad thing.', 'Seandainya semua bidang bisa bersiap lebih awal, perubahan tidak harus merugikan.') },
  ],
};

/** PRICES is Rina and Li Ming comparing rising prices and living alone in two cities, the unit's listening dialogue. */
const PRICES: Passage = {
  title: { en: 'Living alone in a big city', id: 'Tinggal sendiri di kota besar' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '我', '看', '到', '一', '个', '报道', '，', '说', '雅加达', '的', '年轻', '人', '越', '来', '越', '喜欢', '一', '个', '人', '住', '。'], 'Rina, I saw a report saying young people in Jakarta increasingly like living alone.', 'Rina, aku membaca berita bahwa anak muda di Jakarta makin suka tinggal sendiri.') },
    { speaker: Character.Rina, sentence: say(['是', '啊', '，', '我', '身边', '的', '朋友', '大多', '是', '一', '个', '人', '租', '房子', '。'], 'Yes, most of my friends rent on their own.', 'Iya, kebanyakan temanku menyewa tempat sendiri.') },
    { speaker: Character.Li, sentence: say(['北京', '也', '一样', '，', '可是', '物价', '太', '高', '了', '，', '房子', '越', '来', '越', '贵', '。'], 'Beijing is the same, but prices are so high and housing keeps getting dearer.', 'Beijing juga sama, tapi harga barang tinggi sekali dan rumah makin mahal.') },
    { speaker: Character.Rina, sentence: say(['雅加达', '的', '物价', '这', '几', '年', '也', '上升', '了', '不', '少', '，', '工资', '却', '增', '得', '很', '缓慢', '。'], 'Prices in Jakarta have also gone up a lot these past few years, but wages have risen slowly.', 'Harga di Jakarta beberapa tahun ini juga naik banyak, tapi gaji naik lambat.') },
    { speaker: Character.Li, sentence: say(['那', '你', '父母', '不', '希望', '你', '跟', '他们', '一起', '住', '吗', '？'], 'Don\'t your parents want you to live with them?', 'Orang tuamu tidak ingin kamu tinggal bersama mereka?') },
    { speaker: Character.Rina, sentence: say(['他们', '希望', '，', '可是', '我', '觉得', '到', '了', '这个', '年纪', '，', '应该', '自己', '生活', '一', '段', '时间', '。'], 'They do, but I think at my age I should live on my own for a while.', 'Mereka ingin, tapi menurutku di usia ini aku harus hidup sendiri dulu.') },
    { speaker: Character.Li, sentence: say(['我们', '这', '一代', '人', '跟', '父母', '那', '一代', '想法', '真', '的', '很', '不', '一样', '。'], 'Our generation really thinks differently from our parents’.', 'Generasi kita benar-benar berpikir beda dengan generasi orang tua.') },
    { speaker: Character.Rina, sentence: say(['对', '，', '假如', '有', '一', '天', '我', '有', '了', '孩子', '，', '说不定', '他们', '的', '想法', '又', '不', '一样', '了', '。'], 'Right. If I have children one day, they\'ll probably think differently again.', 'Iya, seandainya suatu hari aku punya anak, mungkin pikiran mereka beda lagi.') },
  ],
};

/** FAMILY is the short story learners retell aloud. */
const FAMILY: Passage = {
  title: { en: 'Three generations of Rina\'s family', id: 'Tiga generasi keluarga Rina' },
  lines: [
    { sentence: say(['丽娜', '的', '奶奶', '年轻', '的', '时候', '，', '家', '里', '有', '八', '个', '孩子', '。'], 'When Rina\'s grandmother was young, her family had eight children.', 'Saat nenek Rina masih muda, keluarganya punya delapan anak.') },
    { sentence: say(['到', '了', '丽娜', '父母', '那', '一代', '，', '家', '里', '有', '三', '个', '孩子', '。'], 'By Rina\'s parents\' generation, families had three children.', 'Pada generasi orang tua Rina, keluarga punya tiga anak.') },
    { sentence: say(['现在', '，', '丽娜', '的', '很', '多', '朋友', '还', '没有', '结婚', '。'], 'Now many of Rina’s friends are not yet married.', 'Sekarang banyak teman Rina belum menikah.') },
    { sentence: say(['这个', '变化', '反映', '了', '时代', '的', '发展', '。'], 'This change reflects the development of the times.', 'Perubahan ini mencerminkan perkembangan zaman.') },
    { sentence: say(['奶奶', '说', '，', '每', '个', '时期', '都', '有', '每', '个', '时期', '的', '生活', '。'], 'Grandma says every period has its own way of life.', 'Nenek berkata, setiap masa punya kehidupannya sendiri.') },
  ],
};

/**
 * HSK5_UNIT30 is the population unit: Rina's news column looks at how
 * Indonesia's population and young people's lives are changing, and she and Li
 * Ming compare rising prices and living alone in two cities. Uses 2025 levels
 * 1–4, HSK 5 units 1–29's assigned words and this unit's words only.
 * Grammar: 〔五级 398〕 假如……，（就）……. All text is original.
 */
export const HSK5_UNIT30: Unit = {
  id: 'hsk5-u30',
  level: 5,
  title: { en: 'A changing population', id: 'Penduduk yang berubah' },
  scene: { en: 'Rina reports on how Indonesia’s population is changing and talks with Li Ming about young people’s lives', id: 'Rina melaporkan perubahan penduduk Indonesia dan berbincang dengan Li Ming tentang kehidupan anak muda' },
  goal: {
    en: 'I can describe population trends and discuss their causes and effects.',
    id: 'Saya bisa menjelaskan tren penduduk dan membahas sebab dan akibatnya.',
  },
  emblem: '时代',
  lessons: [
    {
      id: 'hsk5-u30-l1',
      title: { en: 'Counting people', id: 'Menghitung penduduk' },
      teaches: ['人口', '总数', '亿', '将近', '增', '上升', '比例', '占', '平均', '统计'],
      exercises: [
        { kind: K.NewWord, word: '人口', example: say(['这个', '城市', '的', '人口', '越', '来', '越', '多', '。'], 'This city\'s population keeps growing.', 'Penduduk kota ini makin banyak.') },
        { kind: K.NewWord, word: '总数', example: say(['学生', '的', '总数', '是', '三', '百', '人', '。'], 'The total number of students is three hundred.', 'Jumlah total siswa tiga ratus orang.') },
        { kind: K.NewWord, word: '亿', example: say(['中国', '有', '十', '四', '亿', '人口', '。'], 'China has 1.4 billion people.', 'Tiongkok berpenduduk 1,4 miliar.') },
        { kind: K.ChooseMeaning, word: '亿', options: ['亿', '总数', '比例'] },
        { kind: K.NewWord, word: '将近', example: say(['我', '在', '这里', '住', '了', '将近', '十', '年', '。'], 'I\'ve lived here for nearly ten years.', 'Aku sudah tinggal di sini hampir sepuluh tahun.') },
        { kind: K.NewWord, word: '增', example: say(['今年', '的', '游客', '比', '去年', '增', '了', '一', '倍', '。'], 'Tourists this year doubled from last year.', 'Turis tahun ini bertambah dua kali lipat dari tahun lalu.') },
        { kind: K.Listen, word: '增', options: ['增', '怎么', '真'] },
        { kind: K.NewWord, word: '上升', example: say(['最近', '气温', '上升', '得', '很', '快', '。'], 'Temperatures have risen fast recently.', 'Akhir-akhir ini suhu naik dengan cepat.') },
        { kind: K.NewWord, word: '比例', example: say(['我们', '班', '女生', '的', '比例', '比较', '高', '。'], 'Our class has a relatively high share of girls.', 'Proporsi siswi di kelas kami cukup tinggi.') },
        { kind: K.NewWord, word: '占', example: say(['年轻', '人', '占', '了', '一半', '。'], 'Young people make up half.', 'Anak muda mencakup separuhnya.') },
        { kind: K.NewWord, word: '平均', example: say(['我', '平均', '每', '天', '学习', '两', '个', '小时', '。'], 'I study two hours a day on average.', 'Rata-rata aku belajar dua jam sehari.') },
        { kind: K.NewWord, word: '统计', example: say(['请', '统计', '一下', '今天', '来', '了', '多少', '人', '。'], 'Please count how many people came today.', 'Tolong hitung berapa orang yang datang hari ini.') },
        { kind: K.Listen, word: '统计', options: ['统计', '同意', '通知'] },
        { kind: K.Contrast, words: ['增', '上升'], note: { en: '增 means to increase in number or amount, often with how much: 增了一倍. 上升 means to go up, for levels, prices, temperatures or rankings: 气温上升.', id: '增 berarti bertambah jumlahnya, sering dengan besarnya: 增了一倍. 上升 berarti naik, untuk tingkat, harga, suhu atau peringkat: 气温上升.' }, sentence: say(['这', '几', '天', '的', '气温', '一直', '在', '上升', '。'], 'The temperature has kept rising these days.', 'Beberapa hari ini suhu terus naik.') },
        { kind: K.Build, sentence: say(['年轻', '人', '占', '人口', '的', '比例', '很', '高', '。'], 'Young people make up a high share of the population.', 'Proporsi anak muda dalam penduduk sangat tinggi.'), distractors: ['亿', '增'] },
        { kind: K.Build, sentence: say(['这个', '国家', '的', '人口', '将近', '三', '亿', '。'], 'This country has nearly three hundred million people.', 'Penduduk negara ini hampir tiga ratus juta.'), distractors: ['平均', '统计'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你们', '班', '一共', '有', '多少', '学生', '？'], 'How many students are in your class altogether?', 'Berapa total siswa di kelasmu?'), options: [say(['我', '统计', '了', '一下', '，', '将近', '四', '十', '个', '。'], 'I counted: nearly forty.', 'Sudah kuhitung, hampir empat puluh.'), say(['我们', '班', '在', '三', '楼', '。'], 'Our class is on the second floor.', 'Kelas kami di lantai tiga.'), say(['老师', '很', '好', '。'], 'The teacher is nice.', 'Gurunya baik.')], answer: 0 },
        { kind: K.Match, words: ['人口', '总数', '比例', '平均'] },
      ],
    },
    {
      id: 'hsk5-u30-l2',
      title: { en: 'Trends', id: 'Tren' },
      teaches: ['趋势', '逐渐', '缓慢', '加速', '近年来', '当前', '现状', '状况', '预测', '稳定', '程度'],
      exercises: [
        { kind: K.NewWord, word: '趋势', example: say(['在', '网上', '买', '东西', '是', '一', '个', '大', '趋势', '。'], 'Shopping online is a big trend.', 'Belanja daring adalah tren besar.') },
        { kind: K.NewWord, word: '逐渐', example: say(['天气', '逐渐', '变', '冷', '了', '。'], 'The weather is gradually getting colder.', 'Cuaca berangsur-angsur makin dingin.') },
        { kind: K.NewWord, word: '缓慢', example: say(['他', '的', '病', '好', '得', '很', '缓慢', '。'], 'He is recovering slowly.', 'Dia sembuh dengan lambat.') },
        { kind: K.ChooseMeaning, word: '缓慢', options: ['缓慢', '稳定', '逐渐'] },
        { kind: K.NewWord, word: '加速', example: say(['城市', '的', '发展', '正在', '加速', '。'], 'The city\'s development is speeding up.', 'Perkembangan kota sedang dipercepat.') },
        { kind: K.NewWord, word: '近年来', example: say(['近年来', '，', '来', '这里', '旅游', '的', '人', '越', '来', '越', '多', '。'], 'In recent years, more and more people have come here as tourists.', 'Beberapa tahun terakhir makin banyak orang berwisata ke sini.') },
        { kind: K.NewWord, word: '当前', example: say(['当前', '最', '重要', '的', '是', '解决', '交通', '问题', '。'], 'The most important thing now is to solve the traffic problem.', 'Yang terpenting saat ini adalah mengatasi masalah lalu lintas.') },
        { kind: K.Listen, word: '当前', options: ['当前', '当然', '担心'] },
        { kind: K.NewWord, word: '现状', example: say(['我们', '要', '先', '了解', '现状', '。'], 'We need to understand the current situation first.', 'Kita harus memahami keadaan sekarang dulu.') },
        { kind: K.NewWord, word: '状况', example: say(['他', '最近', '的', '身体', '状况', '不', '太', '好', '。'], 'His health has not been good lately.', 'Kondisi kesehatannya akhir-akhir ini kurang baik.') },
        { kind: K.NewWord, word: '预测', example: say(['专家', '预测', '明年', '老人', '的', '比例', '会', '上升', '。'], 'Experts predict the share of older people will rise next year.', 'Para pakar memprediksi proporsi orang tua akan naik tahun depan.') },
        { kind: K.NewWord, word: '稳定', example: say(['他', '想', '找', '一', '份', '稳定', '的', '工作', '。'], 'He wants to find a stable job.', 'Dia ingin mencari pekerjaan yang stabil.') },
        { kind: K.NewWord, word: '程度', example: say(['他', '的', '中文', '已经', '达到', '了', '很', '高', '的', '程度', '。'], 'His Chinese has reached a very high level.', 'Bahasa Mandarinnya sudah mencapai tingkat yang sangat tinggi.') },
        { kind: K.Listen, word: '程度', options: ['程度', '城市', '成绩'] },
        { kind: K.Contrast, words: ['现状', '状况'], note: { en: '现状 is "the present state of things", usually of a society, field or place: 了解现状. 状况 is the condition of something or someone, current or not: 身体状况, 经济状况.', id: '现状 adalah "keadaan saat ini", biasanya masyarakat, bidang atau tempat: 了解现状. 状况 adalah kondisi sesuatu atau seseorang: 身体状况, 经济状况.' }, sentence: say(['你们', '公司', '的', '经济', '状况', '怎么样', '？'], 'How is your company\'s financial condition?', 'Bagaimana kondisi keuangan perusahaanmu?') },
        { kind: K.Build, sentence: say(['近年来', '，', '这', '种', '趋势', '逐渐', '明显', '了', '。'], 'In recent years this trend has gradually become clear.', 'Beberapa tahun terakhir tren ini berangsur-angsur makin jelas.'), distractors: ['加速', '程度'] },
        { kind: K.Build, sentence: say(['专家', '预测', '这个', '趋势', '会', '保持', '下去', '。'], 'Experts predict this trend will continue.', 'Para pakar memprediksi tren ini akan berlanjut.'), distractors: ['缓慢', '当前'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '觉得', '明年', '的', '情况', '会', '怎么样', '？'], 'How do you think things will be next year?', 'Menurutmu tahun depan keadaannya bagaimana?'), options: [say(['我', '明年', '二', '十', '八', '岁', '。'], 'I\'ll be twenty-eight next year.', 'Tahun depan aku dua puluh delapan.'), say(['很', '难', '预测', '，', '希望', '能', '稳定', '一点儿', '。'], 'It\'s hard to predict. I hope things will be more stable.', 'Sulit diprediksi, semoga lebih stabil.'), say(['我', '昨天', '买', '了', '很', '多', '菜', '。'], 'I bought lots of food yesterday.', 'Kemarin aku belanja banyak sayur.')], answer: 1 },
        { kind: K.Match, words: ['趋势', '加速', '预测', '稳定'] },
      ],
    },
    {
      id: 'hsk5-u30-l3',
      title: { en: 'Eras and generations', id: 'Zaman dan generasi' },
      teaches: ['时代', '时期', '年代', '代', '现代', '化', '各行各业', '广大', '群体', '年纪', '大多'],
      exercises: [
        { kind: K.NewWord, word: '时代', example: say(['我们', '生活', '在', '一', '个', '变化', '很', '快', '的', '时代', '。'], 'We live in an age of rapid change.', 'Kita hidup di zaman yang berubah cepat.') },
        { kind: K.NewWord, word: '时期', example: say(['大学', '时期', '是', '我', '最', '快乐', '的', '时候', '。'], 'My university years were my happiest.', 'Masa kuliah adalah waktu paling bahagia bagiku.') },
        { kind: K.NewWord, word: '年代', example: say(['这', '是', '八', '十', '年代', '的', '老', '照片', '。'], 'This is an old photo from the eighties.', 'Ini foto lama dari tahun delapan puluhan.') },
        { kind: K.ChooseMeaning, word: '时期', options: ['时期', '年代', '时代'] },
        { kind: K.NewWord, word: '代', example: say(['我们', '这', '代', '人', '和', '父母', '那', '代', '人', '想法', '不', '一样', '。'], 'Our generation thinks differently from our parents\'.', 'Generasi kami berpikir berbeda dengan generasi orang tua.') },
        { kind: K.NewWord, word: '现代', example: say(['这个', '城市', '有', '很', '多', '现代', '的', '建筑', '。'], 'This city has many modern buildings.', 'Kota ini punya banyak bangunan modern.') },
        { kind: K.Listen, word: '现代', options: ['现代', '现金', '先'] },
        { kind: K.NewWord, word: '化', example: say(['这里', '的', '农业', '越', '来', '越', '现代', '化', '了', '。'], 'Farming here is becoming more and more modernised.', 'Pertanian di sini makin modern.') },
        { kind: K.NewWord, word: '各行各业', example: say(['各行各业', '都', '在', '用', '电脑', '。'], 'Every line of work uses computers.', 'Semua bidang usaha memakai komputer.') },
        { kind: K.NewWord, word: '广大', example: say(['这个', '产品', '受到', '了', '广大', '用户', '的', '欢迎', '。'], 'This product is popular with a great many users.', 'Produk ini disambut baik oleh banyak sekali pengguna.') },
        { kind: K.NewWord, word: '群体', example: say(['老人', '是', '一', '个', '需要', '关心', '的', '群体', '。'], 'Older people are a group that needs care.', 'Orang tua adalah kelompok yang perlu diperhatikan.') },
        { kind: K.NewWord, word: '年纪', example: say(['爷爷', '年纪', '大', '了', '，', '走路', '很', '慢', '。'], 'Grandpa is getting old and walks slowly.', 'Kakek sudah tua, jalannya lambat.') },
        { kind: K.NewWord, word: '大多', example: say(['来', '参加', '活动', '的', '大多', '是', '学生', '。'], 'Most of those at the event were students.', 'Yang ikut kegiatan kebanyakan mahasiswa.') },
        { kind: K.Listen, word: '大多', options: ['大多', '打算', '大家'] },
        { kind: K.Contrast, words: ['时代', '时期'], note: { en: '时代 is a whole era, often of history or society: 网络时代. 时期 is any stretch of time, including one in a person’s life: 大学时期, 那个时期.', id: '时代 adalah zaman, sering dalam sejarah atau masyarakat: 网络时代. 时期 adalah kurun waktu apa saja, termasuk dalam hidup seseorang: 大学时期.' }, sentence: say(['现在', '是', '一', '个', '网络', '时代', '。'], 'This is the age of the internet.', 'Sekarang adalah zaman internet.') },
        { kind: K.Build, sentence: say(['各行各业', '都', '在', '走', '向', '现代', '化', '。'], 'Every sector is moving towards modernisation.', 'Semua bidang menuju modernisasi.'), distractors: ['年纪', '群体'] },
        { kind: K.Build, sentence: say(['这', '一代', '年轻', '人', '大多', '住', '在', '城市', '里', '。'], 'Most of this generation of young people live in cities.', 'Generasi muda ini kebanyakan tinggal di kota.'), distractors: ['年代', '广大'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['你', '爷爷', '多大', '年纪', '了', '？'], 'How old is your grandpa?', 'Kakekmu berapa umurnya?'), options: [say(['他', '住', '在', '北京', '。'], 'He lives in Beijing.', 'Dia tinggal di Beijing.'), say(['他', '很', '喜欢', '喝', '茶', '。'], 'He loves tea.', 'Dia sangat suka teh.'), say(['八', '十', '多', '岁', '了', '，', '身体', '还', '很', '好', '。'], 'Over eighty, and still in good health.', 'Delapan puluh lebih, masih sehat.')], answer: 2 },
        { kind: K.Match, words: ['时代', '年代', '群体', '年纪'] },
      ],
    },
    {
      id: 'hsk5-u30-l4',
      title: { en: 'Causes and effects', id: 'Sebab dan akibat' },
      teaches: ['因素', '促使', '面临', '处于', '不利', '合理', '物价', '反映', '报道', '事件', '意味着', '总体'],
      exercises: [
        { kind: K.NewWord, word: '因素', example: say(['天气', '是', '影响', '旅游', '的', '一', '个', '重要', '因素', '。'], 'Weather is an important factor affecting travel.', 'Cuaca adalah faktor penting yang memengaruhi pariwisata.') },
        { kind: K.NewWord, word: '促使', example: say(['这', '件', '事', '促使', '他', '改变', '了', '想法', '。'], 'This made him change his mind.', 'Hal ini mendorongnya mengubah pikiran.') },
        { kind: K.NewWord, word: '面临', example: say(['这', '家', '公司', '面临', '很', '大', '的', '困难', '。'], 'This company faces great difficulties.', 'Perusahaan ini menghadapi kesulitan besar.') },
        { kind: K.ChooseMeaning, word: '面临', options: ['面临', '促使', '反映'] },
        { kind: K.NewWord, word: '处于', example: say(['这个', '城市', '处于', '快速', '发展', '的', '时期', '。'], 'This city is in a period of rapid development.', 'Kota ini berada dalam masa perkembangan pesat.') },
        { kind: K.NewWord, word: '不利', example: say(['熬夜', '对', '身体', '不利', '。'], 'Staying up late is bad for your health.', 'Begadang merugikan kesehatan.') },
        { kind: K.NewWord, word: '合理', example: say(['这个', '价格', '很', '合理', '。'], 'This price is reasonable.', 'Harga ini wajar.') },
        { kind: K.Listen, word: '合理', options: ['合理', '河', '午饭'] },
        { kind: K.NewWord, word: '物价', example: say(['这', '几', '年', '物价', '上升', '得', '很', '快', '。'], 'Prices have risen fast in recent years.', 'Beberapa tahun ini harga barang naik cepat.') },
        { kind: K.NewWord, word: '反映', example: say(['这', '本', '书', '反映', '了', '那个', '时代', '的', '生活', '。'], 'This book reflects life in that era.', 'Buku ini mencerminkan kehidupan zaman itu.') },
        { kind: K.NewWord, word: '报道', example: say(['报纸', '上', '报道', '了', '这', '件', '事', '。'], 'The newspaper reported this.', 'Koran memberitakan hal ini.') },
        { kind: K.NewWord, word: '事件', example: say(['这', '是', '今年', '最', '重要', '的', '新闻', '事件', '。'], 'This is this year\'s most important news event.', 'Ini peristiwa berita terpenting tahun ini.') },
        { kind: K.NewWord, word: '意味着', example: say(['人口', '变', '老', '意味着', '需要', '更', '多', '医生', '。'], 'An ageing population means more doctors are needed.', 'Penduduk yang menua berarti dibutuhkan lebih banyak dokter.') },
        { kind: K.NewWord, word: '总体', example: say(['总体', '来', '看', '，', '今年', '的', '情况', '比', '去年', '好', '。'], 'Overall, things this year are better than last year.', 'Secara keseluruhan, keadaan tahun ini lebih baik dari tahun lalu.') },
        { kind: K.Listen, word: '物价', options: ['物价', '午饭', '现金'] },
        { kind: K.Contrast, words: ['反映', '反应'], note: { en: '反映 means to reflect or show something: 这本书反映了那个时代. 反应 (unit 27) is a reaction to something: 他没有什么反应. Both are pronounced fǎnyìng.', id: '反映 berarti mencerminkan atau menunjukkan sesuatu: 这本书反映了那个时代. 反应 (unit 27) adalah reaksi terhadap sesuatu: 他没有什么反应. Keduanya dibaca fǎnyìng.' }, sentence: say(['这些', '数字', '反映', '了', '社会', '的', '变化', '。'], 'These figures reflect social change.', 'Angka-angka ini mencerminkan perubahan sosial.') },
        { kind: K.Build, sentence: say(['很', '多', '因素', '促使', '物价', '上升', '。'], 'Many factors push prices up.', 'Banyak faktor mendorong harga naik.'), distractors: ['事件', '处于'] },
        { kind: K.Build, sentence: say(['这', '家', '公司', '正', '面临', '新', '的', '挑战', '。'], 'This company is facing new challenges.', 'Perusahaan ini sedang menghadapi tantangan baru.'), distractors: ['不利', '总体'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '觉得', '这个', '价格', '合理', '吗', '？'], 'Do you think this price is reasonable?', 'Menurutmu harga ini wajar?'), options: [say(['我', '觉得', '太', '贵', '了', '，', '不', '太', '合理', '。'], 'I think it\'s too expensive, not very reasonable.', 'Menurutku terlalu mahal, kurang wajar.'), say(['我', '住', '在', '三', '楼', '。'], 'I live on the second floor.', 'Aku tinggal di lantai tiga.'), say(['他', '是', '我', '的', '朋友', '。'], 'He\'s my friend.', 'Dia temanku.')], answer: 0 },
        { kind: K.Match, words: ['因素', '物价', '报道', '事件'] },
      ],
    },
    {
      id: 'hsk5-u30-l5',
      title: { en: 'Reading: a young country grows up', id: 'Membaca: negara muda beranjak dewasa' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: NEWS },
        { kind: K.Grammar, card: { title: { en: '〔五级 398〕 假如……，（就）……: if …, (then) …', id: '〔五级 398〕 假如……，（就）……: seandainya …, (maka) …' }, pattern: '假如 + 条件，（主语）+ 就 + 结果', rule: { en: '假如 introduces a supposed condition, and the second clause says what would follow, often with 就. It is close to 如果 but a little more formal and often used for things that may not happen.', id: '假如 membuka syarat yang diandaikan, dan klausa kedua menyatakan akibatnya, sering dengan 就. Mirip 如果 tetapi sedikit lebih formal dan sering untuk hal yang belum tentu terjadi.' }, examples: [say(['假如', '各行各业', '都', '能', '提前', '想', '办法', '，', '变化', '就', '不', '一定', '是', '不利', '的', '事情', '。'], 'If every sector can plan ahead, change need not be a bad thing.', 'Seandainya semua bidang bisa bersiap lebih awal, perubahan tidak harus merugikan.'), say(['假如', '有', '一', '天', '我', '有', '了', '孩子', '，', '说不定', '他们', '的', '想法', '又', '不', '一样', '了', '。'], 'If I have children one day, they will probably think differently again.', 'Seandainya suatu hari aku punya anak, mungkin pikiran mereka beda lagi.'), say(['假如', '物价', '继续', '上升', '，', '很', '多', '年轻', '人', '就', '买', '不', '起', '房子', '了', '。'], 'If prices keep rising, many young people will not be able to afford a home.', 'Seandainya harga terus naik, banyak anak muda tidak mampu membeli rumah.')] } },
        { kind: K.ReadPassage, passage: NEWS, question: { prompt: say(['印度尼西亚', '有', '多少', '人口', '？'], 'What is Indonesia\'s population?', 'Berapa penduduk Indonesia?'), options: [say(['将近', '三', '亿'], 'Nearly three hundred million', 'Hampir tiga ratus juta'), say(['三', '千万'], 'Thirty million', 'Tiga puluh juta'), say(['十', '四', '亿'], '1.4 billion', '1,4 miliar'), say(['一', '亿'], 'A hundred million', 'Seratus juta')], answer: 0 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: NEWS, question: { prompt: say(['在', '爷爷', '奶奶', '那个', '年代', '，', '一', '个', '家庭', '常常', '有', '几', '个', '孩子', '？'], 'In the grandparents\' day, how many children did a family often have?', 'Pada zaman kakek-nenek, berapa anak yang sering dimiliki satu keluarga?'), options: [say(['一', '个'], 'One', 'Satu'), say(['两', '个'], 'Two', 'Dua'), say(['五', '六', '个'], 'Five or six', 'Lima enam'), say(['十', '个', '以上'], 'Over ten', 'Lebih dari sepuluh')], answer: 2 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: NEWS, question: { prompt: say(['专家', '预测', '以后', '会', '怎么样', '？'], 'What do experts predict?', 'Apa prediksi para pakar?'), options: [say(['孩子', '会', '越', '来', '越', '多'], 'There will be more and more children', 'Anak akan makin banyak'), say(['物价', '会', '下降'], 'Prices will fall', 'Harga akan turun'), say(['年轻', '人', '会', '回', '农村'], 'Young people will go back to the country', 'Anak muda akan kembali ke desa'), say(['老人', '比例', '上升', '的', '趋势', '会', '加速'], 'The rise in the share of older people will speed up', 'Kenaikan proporsi orang tua akan makin cepat')], answer: 3 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: NEWS, question: { prompt: say(['当前', '年轻', '人', '面临', '什么', '问题', '？'], 'What problem do young people face now?', 'Masalah apa yang dihadapi anak muda saat ini?'), options: [say(['找', '不', '到', '学校'], 'They can\'t find schools', 'Tidak menemukan sekolah'), say(['工作', '和', '生活', '压力', '都', '很', '大'], 'Work and life are both stressful', 'Tekanan kerja dan hidup sama-sama besar'), say(['不', '会', '用', '电脑'], 'They can\'t use computers', 'Tidak bisa memakai komputer'), say(['没有', '朋友'], 'They have no friends', 'Tidak punya teman')], answer: 1 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['近年来', '，', '人口', '增长', '的', '速度', '逐渐', '慢', '了', '下来', '。'], 'In recent years, population growth has gradually slowed.', 'Beberapa tahun terakhir, laju pertumbuhan penduduk perlahan melambat.'), say(['专家', '预测', '，', '二', '三', '十', '年', '以后', '，', '这个', '趋势', '还', '会', '加速', '。'], 'Experts predict this trend will speed up in twenty or thirty years.', 'Para pakar memprediksi dua tiga puluh tahun lagi tren ini akan makin cepat.')], gaps: [{ line: 0, index: 0, options: ['近年来', '当前', '将近', '大多'] }, { line: 0, index: 6, options: ['逐渐', '缓慢', '合理', '稳定'] }, { line: 1, index: 1, options: ['预测', '统计', '报道', '促使'] }, { line: 1, index: 10, options: ['趋势', '事件', '因素', '比例'] }] },
        { kind: K.Build, sentence: say(['假如', '物价', '继续', '上升', '，', '生活', '压力', '就', '更', '大', '了', '。'], 'If prices keep rising, life will be even more stressful.', 'Seandainya harga terus naik, tekanan hidup makin besar.'), distractors: ['总体', '亿'] },
      ],
    },
    {
      id: 'hsk5-u30-l6',
      title: { en: 'Listening: living alone', id: 'Mendengar: tinggal sendiri' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: PRICES, question: { prompt: say(['李明', '看', '到', '的', '报道', '说', '了', '什么', '？'], 'What did the report Li Ming saw say?', 'Apa isi berita yang dibaca Li Ming?'), options: [say(['雅加达', '的', '年轻', '人', '越', '来', '越', '喜欢', '一', '个', '人', '住'], 'Young people in Jakarta increasingly like living alone', 'Anak muda Jakarta makin suka tinggal sendiri'), say(['雅加达', '的', '房子', '变', '便宜', '了'], 'Housing in Jakarta got cheaper', 'Rumah di Jakarta makin murah'), say(['年轻', '人', '都', '回', '农村', '了'], 'Young people all went back to the country', 'Anak muda semua kembali ke desa'), say(['北京', '的', '人口', '减少', '了'], 'Beijing\'s population fell', 'Penduduk Beijing berkurang')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: PRICES, question: { prompt: say(['雅加达', '的', '物价', '和', '工资', '怎么样', '？'], 'What about prices and wages in Jakarta?', 'Bagaimana harga dan gaji di Jakarta?'), options: [say(['物价', '下降', '，', '工资', '上升'], 'Prices down, wages up', 'Harga turun, gaji naik'), say(['都', '没有', '变化'], 'Neither has changed', 'Keduanya tidak berubah'), say(['物价', '上升', '了', '不', '少', '，', '工资', '增', '得', '很', '慢'], 'Prices up a lot, wages up slowly', 'Harga naik banyak, gaji naik lambat'), say(['工资', '比', '物价', '增', '得', '快'], 'Wages rise faster than prices', 'Gaji naik lebih cepat dari harga')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: PRICES, question: { prompt: say(['丽娜', '为什么', '想', '一', '个', '人', '住', '？'], 'Why does Rina want to live alone?', 'Mengapa Rina ingin tinggal sendiri?'), options: [say(['父母', '不', '让', '她', '回', '家'], 'Her parents won\'t let her home', 'Orang tuanya tidak mengizinkannya pulang'), say(['她', '觉得', '到', '了', '这个', '年纪', '应该', '自己', '生活'], 'She feels at her age she should live on her own', 'Dia merasa di usia ini harus hidup sendiri'), say(['公司', '要求', '她'], 'Her company requires it', 'Perusahaan mewajibkannya'), say(['房子', '很', '便宜'], 'Housing is cheap', 'Rumah murah')], answer: 1 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['奶奶', '年轻', '的', '时候', '，', '家', '里', '有', '八', '个', '孩子', '。'], 'When Grandma was young, her family had eight children.', 'Saat nenek muda, keluarganya punya delapan anak.'), say(['丽娜', '的', '父母', '那', '一代', '，', '家', '里', '有', '三', '个', '孩子', '。'], 'In Rina\'s parents\' generation, families had three children.', 'Pada generasi orang tua Rina, keluarga punya tiga anak.'), say(['丽娜', '长_zhang', '大', '以后', '，', '去', '北京', '学习', '了', '两', '年', '。'], 'When Rina grew up, she studied in Beijing for two years.', 'Setelah dewasa, Rina belajar di Beijing dua tahun.'), say(['她', '回', '到', '雅加达', '，', '一', '个', '人', '租', '了', '房子', '。'], 'She came back to Jakarta and rented a place on her own.', 'Dia kembali ke Jakarta dan menyewa tempat sendiri.'), say(['她', '觉得', '每', '个', '时代', '都', '有', '每', '个', '时代', '的', '生活', '。'], 'She feels every era has its own way of life.', 'Dia merasa setiap zaman punya kehidupannya sendiri.')], hint: { en: 'Put Rina\'s family story in order.', id: 'Urutkan kisah keluarga Rina.' } },
        { kind: K.Speak, sentence: say(['我们', '这', '一代', '人', '跟', '父母', '那', '一代', '想法', '很', '不', '一样', '。'], 'Our generation thinks very differently from our parents\'.', 'Generasi kita berpikir sangat berbeda dengan generasi orang tua.') },
      ],
    },
    {
      id: 'hsk5-u30-l7',
      title: { en: 'Writing: my generation', id: 'Menulis: generasiku' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['我', '的', '父母', '是', '八', '十', '年代', '出生', '的', '。'], 'My parents were born in the eighties.', 'Orang tuaku lahir tahun delapan puluhan.'), say(['在', '他们', '那个', '年代', '，', '大多', '数', '人', '很', '早', '就', '结婚', '了', '。'], 'In their day most people married early.', 'Pada zaman mereka kebanyakan orang menikah muda.'), say(['我们', '这', '一代', '人', '的', '想法', '逐渐', '变', '了', '。'], 'My generation\'s thinking has gradually changed.', 'Pikiran generasi kami perlahan berubah.'), say(['很', '多', '人', '觉得', '，', '先', '有', '稳定', '的', '工作', '，', '再', '考虑', '结婚', '。'], 'Many feel they should get a stable job first and think about marriage later.', 'Banyak yang merasa harus punya pekerjaan stabil dulu, baru memikirkan pernikahan.'), say(['城市', '的', '物价', '上升', '，', '也', '是', '一', '个', '重要', '的', '因素', '。'], 'Rising prices in cities are another important factor.', 'Kenaikan harga di kota juga faktor penting.'), say(['我', '觉得', '，', '每', '一代', '人', '都', '有', '自己', '的', '选择', '。'], 'I think every generation has its own choices.', 'Menurutku setiap generasi punya pilihannya sendiri.')], removed: [1, 4], extra: [say(['这个', '软件', '可以', '免费', '下载', '。'], 'This app is free to download.', 'Aplikasi ini bisa diunduh gratis.')] },
        { kind: K.Retell, passage: FAMILY, keywords: ['奶奶', '一代', '结婚', '反映', '时期'] },
        { kind: K.Compose, word: '意味着', model: say(['物价', '上升', '意味着', '生活', '压力', '更', '大', '了', '。'], 'Rising prices mean more pressure on daily life.', 'Kenaikan harga berarti tekanan hidup makin besar.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'How is your generation different from your parents’ generation (work, family, money, where you live)? Give reasons and imagine the future with 假如. Write at least 100 characters.', id: 'Apa bedanya generasimu dengan generasi orang tuamu (kerja, keluarga, uang, tempat tinggal)? Beri alasan dan bayangkan masa depan dengan 假如. Tulis minimal 100 karakter.' }, minChars: 100, targets: ['时代', '因素', '趋势'], checklist: [{ en: 'I compared the two generations.', id: 'Aku membandingkan dua generasi.' }, { en: 'I gave at least one cause (因素, 促使…).', id: 'Aku menyebut minimal satu penyebab (因素, 促使…).' }, { en: 'I described a trend (逐渐, 趋势…).', id: 'Aku menjelaskan sebuah tren (逐渐, 趋势…).' }, { en: 'I imagined the future with 假如.', id: 'Aku membayangkan masa depan dengan 假如.' }], model: [say(['我', '父母', '那个', '时代', '，', '大多', '数', '人', '一直', '在', '一', '个', '地方', '工作', '。'], 'In my parents\' time, most people worked in one place their whole lives.', 'Pada zaman orang tuaku, kebanyakan orang bekerja di satu tempat seumur hidup.'), say(['他们', '觉得', '，', '有', '一', '份', '稳定', '的', '工作', '就', '很', '好', '了', '。'], 'They felt a stable job was good enough.', 'Menurut mereka, punya pekerjaan stabil sudah cukup.'), say(['我们', '这', '一代', '人', '的', '想法', '逐渐', '变', '了', '，', '很', '多', '人', '换', '了', '好', '几', '次', '工作', '。'], 'My generation\'s thinking has gradually changed; many people change jobs several times.', 'Pikiran generasi kami perlahan berubah; banyak yang sudah beberapa kali ganti pekerjaan.'), say(['网络', '的', '发展', '和', '物价', '的', '上升', '，', '都', '是', '促使', '这个', '变化', '的', '因素', '。'], 'The growth of the internet and rising prices are both factors behind this change.', 'Perkembangan internet dan kenaikan harga sama-sama faktor pendorong perubahan ini.'), say(['我', '觉得', '，', '这个', '趋势', '以后', '还', '会', '加速', '。'], 'I think this trend will speed up.', 'Menurutku tren ini akan makin cepat.'), say(['假如', '有', '一', '天', '我', '有', '了', '孩子', '，', '我', '希望', '他们', '能', '按', '自己', '的', '想法', '选择', '生活', '。'], 'If I have children one day, I hope they can freely choose their own lives.', 'Seandainya suatu hari aku punya anak, aku berharap mereka bebas memilih hidupnya sendiri.')] },
      ],
    },
    {
      id: 'hsk5-u30-l8',
      title: { en: 'Review: a changing population', id: 'Ulasan: penduduk yang berubah' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '趋势', options: ['趋势', '事件', '因素'] },
        { kind: K.Listen, word: '面临', options: ['面临', '面包', '免费'] },
        { kind: K.Collocate, pairs: [['面临', '挑战'], ['反映', '现状'], ['预测', '趋势'], ['物价', '上升']] },
        { kind: K.Contrast, words: ['现状', '状况'], note: { en: '现状 is "the present state of things", usually of a society, field or place: 了解现状. 状况 is the condition of something or someone, current or not: 身体状况, 经济状况.', id: '现状 adalah "keadaan saat ini", biasanya masyarakat, bidang atau tempat: 了解现状. 状况 adalah kondisi sesuatu atau seseorang: 身体状况, 经济状况.' }, sentence: say(['我们', '要', '先', '了解', '农村', '教育', '的', '现状', '。'], 'We first need to understand the state of rural education.', 'Kita harus memahami keadaan pendidikan desa saat ini dulu.') },
        { kind: K.Compose, word: '处于', model: say(['这', '家', '公司', '处于', '快速', '发展', '的', '时期', '。'], 'This company is in a period of rapid growth.', 'Perusahaan ini berada dalam masa pertumbuhan pesat.'), minChars: 8 },
        { kind: K.Build, sentence: say(['假如', '明天', '不', '下雨', '，', '我们', '就', '去', '海', '边', '。'], 'If it doesn\'t rain tomorrow, we\'ll go to the beach.', 'Seandainya besok tidak hujan, kita ke pantai.'), distractors: ['亿', '增'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '看', '今天', '的', '新闻', '了', '吗', '？'], 'Did you see today\'s news?', 'Kamu sudah lihat berita hari ini?'), options: [say(['我', '不', '喜欢', '喝', '牛奶', '。'], 'I don\'t like milk.', 'Aku tidak suka susu.'), say(['看', '了', '，', '报道', '说', '物价', '又', '上升', '了', '。'], 'Yes, it said prices rose again.', 'Sudah, beritanya bilang harga naik lagi.'), say(['我', '明天', '去', '银行', '。'], 'I\'m going to the bank tomorrow.', 'Besok aku ke bank.')], answer: 1 },
        { kind: K.Match, words: ['时期', '现代', '大多', '各行各业'] },
        { kind: K.Listen, word: '平均', options: ['平均', '苹果', '朋友'] },
        { kind: K.Match, words: ['缓慢', '合理', '不利', '总体'] },
      ],
    },
  ],
};
