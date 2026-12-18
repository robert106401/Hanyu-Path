import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** COLUMN is Rina's opinion column on the city and the village, the unit's main reading text. */
const COLUMN: Passage = {
  title: { en: 'The city grows, the village changes', id: 'Kota tumbuh, desa berubah' },
  lines: [
    { sentence: say(['从前', '，', '雅加达', '的', '城区', '没有', '现在', '这么', '大', '。'], 'In the past, the city area of Jakarta was not as big as it is now.', 'Dulu, wilayah kota Jakarta tidak sebesar sekarang.') },
    { sentence: say(['如今', '，', '市', '中心', '到处', '是', '新', '的', '建筑', '和', '广场', '，', '地铁', '也', '越', '来', '越', '方便', '。'], 'Now the city centre is full of new buildings and squares, and the metro gets more convenient all the time.', 'Kini pusat kota penuh bangunan baru dan alun-alun, dan kereta makin praktis.') },
    { sentence: say(['城市', '发达', '了', '，', '工作', '机会', '多', '，', '因而', '很', '多', '年轻', '人', '都', '离开', '乡村', '，', '来', '城市', '打工', '。'], 'The city has developed and there are many jobs, so many young people leave the countryside to work in the city.', 'Kota sudah maju dan banyak lapangan kerja, karena itu banyak anak muda meninggalkan desa untuk bekerja di kota.') },
    { sentence: say(['我', '的', '爷爷', '奶奶', '住', '在', '一', '个', '小', '县', '里', '，', '那里', '四周', '都', '是', '山', '。'], 'My grandparents live in a small county surrounded by mountains.', 'Kakek-nenekku tinggal di sebuah kabupaten kecil yang dikelilingi gunung.') },
    { sentence: say(['从前', '，', '那里', '的', '人', '主要', '种植', '粮食', '，', '劳动', '很', '累', '，', '收入', '却', '不', '高', '。'], 'In the past people there mainly grew grain; the work was hard but the income was low.', 'Dulu orang di sana terutama menanam bahan pangan; kerjanya berat, tapi penghasilannya rendah.') },
    { sentence: say(['这', '几', '年', '，', '县', '里', '修', '了', '新', '公路', '，', '农民', '开始', '种植', '番茄', '和', '黄瓜', '这些', '新鲜', '的', '菜', '，', '再', '卖', '到', '城', '里', '。'], 'In recent years the county built a new road, and farmers began growing fresh vegetables like tomatoes and cucumbers to sell in the city.', 'Beberapa tahun ini kabupaten membangun jalan baru, dan petani mulai menanam sayur segar seperti tomat dan mentimun untuk dijual ke kota.') },
    { sentence: say(['交通', '方便', '了', '，', '从而', '带动', '了', '当地', '农业', '的', '发展', '。'], 'Better transport has driven the growth of local farming.', 'Transportasi yang lebih baik mendorong perkembangan pertanian setempat.') },
    { sentence: say(['去年', '回去', '的', '时候', '，', '我', '发现', '很', '多', '家庭', '都', '住', '上', '了', '新', '房子', '，', '可见', '大家', '的', '生活', '变', '富', '了', '。'], 'When I went back last year, I found many families had moved into new houses, which shows life has become better off.', 'Saat pulang tahun lalu, aku melihat banyak keluarga sudah menempati rumah baru, jelaslah hidup mereka makin makmur.') },
    { sentence: say(['当然', '，', '城市', '和', '乡村', '的', '差距', '还', '很', '大', '，', '特别', '是', '在', '学校', '和', '医院', '方面', '。'], 'Of course the gap between city and countryside is still big, especially in schools and hospitals.', 'Tentu saja kesenjangan kota dan desa masih besar, terutama dalam hal sekolah dan rumah sakit.') },
    { sentence: say(['假如', '乡村', '也', '有', '好', '学校', '和', '好', '医院', '，', '说不定', '会', '有', '更', '多', '年轻', '人', '愿意', '回去', '。'], 'If the countryside had good schools and hospitals too, perhaps more young people would be willing to go back.', 'Seandainya desa juga punya sekolah dan rumah sakit yang bagus, mungkin lebih banyak anak muda mau kembali.') },
    { sentence: say(['城市', '也', '不', '应该', '只_zhi', '要', '新', '的', '，', '一些', '老', '胡同', '和', '老', '建筑', '也', '值得', '保留', '。'], 'And the city should not only chase the new; some old alleys and buildings are worth keeping.', 'Kota juga tidak seharusnya hanya mengejar yang baru; beberapa gang dan bangunan tua layak dipertahankan.') },
    { sentence: say(['总之', '，', '城市', '和', '乡村', '各', '有', '优点', '，', '缩小', '两', '者', '的', '差别', '，', '大家', '的', '生活', '才', '会', '更', '好', '。'], 'In short, city and countryside each have strengths, and only by narrowing the difference will everyone live better.', 'Singkatnya, kota dan desa masing-masing punya kelebihan; hanya dengan memperkecil perbedaannya hidup semua orang akan lebih baik.') },
  ],
};

/** HUTONG is a phone call in which Li Ming tells Rina how Beijing's hutongs are changing, the unit's listening dialogue. */
const HUTONG: Passage = {
  title: { en: 'Beijing\'s hutongs', id: 'Hutong di Beijing' },
  lines: [
    { speaker: Character.Rina, sentence: say(['李明', '，', '你', '上', '次', '说', '的', '那', '条', '胡同', '，', '现在', '怎么样', '了', '？'], 'Li Ming, how is that hutong you mentioned last time?', 'Li Ming, bagaimana kabar hutong yang kamu ceritakan dulu?') },
    { speaker: Character.Li, sentence: say(['变化', '很', '大', '，', '路', '还是', '很', '窄', '，', '但是', '两', '边', '开', '了', '很', '多', '咖啡', '店', '和', '酒吧', '。'], 'It has changed a lot. The lane is still narrow, but lots of cafés and bars have opened on both sides.', 'Berubah banyak. Jalannya masih sempit, tapi di kedua sisi dibuka banyak kafe dan bar.') },
    { speaker: Character.Rina, sentence: say(['那', '老', '房子', '还', '在', '吗', '？'], 'Are the old houses still there?', 'Rumah-rumah tuanya masih ada?') },
    { speaker: Character.Li, sentence: say(['大', '部分', '都', '保留', '下来', '了', '，', '只_zhi', '是', '里面', '重新', '装修', '了', '。'], 'Most have been kept; only the insides have been redone.', 'Sebagian besar dipertahankan, hanya bagian dalamnya direnovasi.') },
    { speaker: Character.Rina, sentence: say(['住', '在', '那儿', '的', '老', '市民', '习惯', '吗', '？'], 'Are the old residents who live there used to it?', 'Apakah warga lama di sana terbiasa?') },
    { speaker: Character.Li, sentence: say(['有的', '人', '觉得', '太', '热闹', '了', '，', '晚上', '人群', '很', '多', '，', '睡', '不', '好', '。'], 'Some find it too lively; there are crowds at night and they cannot sleep well.', 'Ada yang merasa terlalu ramai; malam hari banyak kerumunan dan mereka susah tidur.') },
    { speaker: Character.Rina, sentence: say(['可是', '游客', '多', '了', '，', '也', '带动', '了', '当地', '的', '生意', '吧', '？'], 'But more tourists has also boosted local business, right?', 'Tapi turis yang makin banyak juga mendorong bisnis setempat, kan?') },
    { speaker: Character.Li, sentence: say(['对', '，', '所以', '大家', '的', '看法', '不', '一样', '，', '好', '的', '方面', '和', '不', '好', '的', '方面', '都', '有', '。'], 'Yes, so people see it differently. There are good sides and bad sides.', 'Iya, jadi pendapat orang berbeda. Ada sisi baik dan sisi buruknya.') },
    { speaker: Character.Rina, sentence: say(['等', '我', '回', '北京', '，', '你', '一定', '要', '带', '我', '去', '看', '看', '。'], 'When I come back to Beijing, you must take me to see it.', 'Kalau aku kembali ke Beijing, kamu harus mengajakku melihatnya.') },
  ],
};

/** COUSIN is the short story learners retell aloud. */
const COUSIN: Passage = {
  title: { en: 'Going home to farm', id: 'Pulang kampung untuk bertani' },
  lines: [
    { sentence: say(['丽娜', '的', '一', '个', '同学', '大学', '毕业', '以后', '，', '在', '城', '里', '工作', '了', '三', '年', '。'], 'A classmate of Rina\'s worked in the city for three years after university.', 'Teman sekelas Rina bekerja di kota tiga tahun setelah lulus kuliah.') },
    { sentence: say(['后来', '，', '他', '决定', '回', '到', '乡村', '，', '帮', '家', '里', '种植', '番茄', '。'], 'Later he decided to go back to the countryside and help his family grow tomatoes.', 'Kemudian dia memutuskan kembali ke desa untuk membantu keluarganya menanam tomat.') },
    { sentence: say(['他', '用', '新', '方法', '种', '菜', '，', '番茄', '又', '大', '又', '甜', '。'], 'He used new methods, and the tomatoes were big and sweet.', 'Dia memakai cara baru, dan tomatnya besar dan manis.') },
    { sentence: say(['他', '还', '在', '网上', '卖', '菜', '，', '从而', '带动', '了', '村', '里', '的', '农民', '。'], 'He also sold vegetables online, which got the other farmers in the village going too.', 'Dia juga menjual sayur secara daring, sehingga mendorong petani lain di desa.') },
    { sentence: say(['现在', '，', '村', '里', '人', '的', '收入', '比', '从前', '高', '多', '了', '。'], 'Now the villagers\' income is much higher than before.', 'Sekarang penghasilan warga desa jauh lebih tinggi dari dulu.') },
  ],
};

/**
 * HSK5_UNIT25 is the city-and-countryside unit: Rina's opinion column
 * compares Jakarta's new centre with her grandparents' village, and Li Ming tells
 * her how Beijing's hutongs are changing. Uses 2025 levels 1–4, HSK 5 unit 1 and
 * units 22–25's level-5 words only.
 * Grammar: 〔五级 401〕 ……，因而…… and 〔五级 358〕 从而、可见、假如、总之. All text is original.
 */
export const HSK5_UNIT25: Unit = {
  id: 'hsk5-u25',
  level: 5,
  title: { en: 'City and countryside', id: 'Kota dan desa' },
  scene: { en: 'Rina compares Jakarta\'s growth with her grandparents\' village and asks what both can learn', id: 'Rina membandingkan pertumbuhan Jakarta dengan desa kakek-neneknya' },
  goal: {
    en: 'I can compare life in the city and the countryside and discuss the gap between them.',
    id: 'Saya bisa membandingkan kehidupan di kota dan desa serta membahas kesenjangan di antaranya.',
  },
  emblem: '乡村',
  lessons: [
    {
      id: 'hsk5-u25-l1',
      title: { en: 'In the city', id: 'Di kota' },
      teaches: ['城区', '中心', '广场', '建筑', '市民', '人群', '酒吧', '胡同', '窄', '四周'],
      exercises: [
        { kind: K.NewWord, word: '城区', example: say(['这', '几', '年', '，', '城区', '越', '来', '越', '大', '了', '。'], 'In recent years the city area has grown bigger and bigger.', 'Beberapa tahun ini wilayah kota makin luas.') },
        { kind: K.NewWord, word: '中心', example: say(['我们', '公司', '在', '市', '中心', '。'], 'Our company is in the city centre.', 'Kantor kami di pusat kota.'), collocations: [say(['市', '中心'], 'city centre', 'pusat kota')] },
        { kind: K.NewWord, word: '广场', example: say(['晚上', '，', '很', '多', '人', '在', '广场', '上', '跳舞', '。'], 'In the evening many people dance in the square.', 'Malam hari banyak orang menari di alun-alun.') },
        { kind: K.ChooseMeaning, word: '广场', options: ['广场', '城区', '胡同'] },
        { kind: K.NewWord, word: '建筑', example: say(['这', '座', '建筑', '有', '一', '百', '多', '年', '的', '历史', '了', '。'], 'This building is over a hundred years old.', 'Bangunan ini berusia lebih dari seratus tahun.') },
        { kind: K.NewWord, word: '市民', example: say(['新', '公园', '受到', '了', '市民', '的', '欢迎', '。'], 'The new park is popular with residents.', 'Taman baru itu disambut baik oleh warga kota.') },
        { kind: K.Listen, word: '市民', options: ['市民', '事情', '世界'] },
        { kind: K.NewWord, word: '人群', example: say(['广场', '上', '的', '人群', '越', '来', '越', '多', '。'], 'The crowd in the square keeps growing.', 'Kerumunan di alun-alun makin banyak.') },
        { kind: K.NewWord, word: '酒吧', example: say(['这', '条', '街', '上', '有', '很', '多', '酒吧', '。'], 'There are many bars on this street.', 'Di jalan ini ada banyak bar.') },
        { kind: K.NewWord, word: '胡同', example: say(['北京', '的', '胡同', '很', '有意思', '。'], 'Beijing\'s hutongs are really interesting.', 'Hutong di Beijing sangat menarik.') },
        { kind: K.Listen, word: '胡同', options: ['胡同', '互相', '后天'] },
        { kind: K.NewWord, word: '窄', example: say(['这', '条', '路', '太', '窄', '了', '，', '车', '开', '不', '进去', '。'], 'This road is too narrow for cars to get in.', 'Jalan ini terlalu sempit, mobil tidak bisa masuk.') },
        { kind: K.NewWord, word: '四周', example: say(['我们', '家', '的', '四周', '都', '是', '大', '树', '。'], 'Our house is surrounded by big trees.', 'Di sekeliling rumah kami ada pohon-pohon besar.') },
        { kind: K.ChooseMeaning, word: '窄', options: ['窄', '远', '旧'] },
        { kind: K.Collocate, pairs: [['市', '中心'], ['老', '建筑'], ['路', '窄']] },
        { kind: K.Build, sentence: say(['市', '中心', '有', '一', '个', '很', '大', '的', '广场', '。'], 'There is a big square in the city centre.', 'Di pusat kota ada alun-alun besar.'), distractors: ['酒吧', '窄'] },
        { kind: K.Build, sentence: say(['这', '条', '胡同', '的', '四周', '都', '是', '老', '房子', '。'], 'This hutong is surrounded by old houses.', 'Di sekeliling hutong ini ada rumah-rumah tua.'), distractors: ['人群', '城区'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你们', '公司', '在', '哪儿', '？'], 'Where is your company?', 'Kantormu di mana?'), options: [say(['我们', '公司', '有', '二', '十', '个', '人', '。'], 'Our company has twenty people.', 'Kantor kami ada dua puluh orang.'), say(['在', '市', '中心', '，', '广场', '旁边', '。'], 'In the city centre, next to the square.', 'Di pusat kota, di samping alun-alun.'), say(['我', '每', '天', '八', '点', '上班', '。'], 'I start work at eight every day.', 'Setiap hari aku masuk kerja jam delapan.')], answer: 1 },
        { kind: K.Match, words: ['城区', '建筑', '市民', '酒吧'] },
      ],
    },
    {
      id: 'hsk5-u25-l2',
      title: { en: 'In the countryside', id: 'Di pedesaan' },
      teaches: ['乡村', '乡', '县', '山区', '农民', '农业', '土地', '种植', '劳动', '粮食'],
      exercises: [
        { kind: K.NewWord, word: '乡村', example: say(['乡村', '的', '空气', '比', '城', '里', '新鲜', '。'], 'The air in the countryside is fresher than in town.', 'Udara di desa lebih segar daripada di kota.') },
        { kind: K.NewWord, word: '乡', example: say(['他', '是', '从', '一', '个', '小', '乡', '来', '的', '。'], 'He comes from a small township.', 'Dia berasal dari sebuah desa kecil.') },
        { kind: K.NewWord, word: '县', example: say(['这个', '县', '有', '十', '几', '万', '人', '。'], 'This county has over a hundred thousand people.', 'Kabupaten ini berpenduduk lebih dari seratus ribu orang.') },
        { kind: K.ChooseMeaning, word: '县', options: ['县', '乡', '城'] },
        { kind: K.NewWord, word: '山区', example: say(['山区', '的', '交通', '不', '太', '方便', '。'], 'Transport in the mountain areas is not very convenient.', 'Transportasi di daerah pegunungan kurang praktis.') },
        { kind: K.NewWord, word: '农民', example: say(['农民', '每', '天', '很', '早', '就', '起床', '了', '。'], 'Farmers get up very early every day.', 'Petani bangun sangat pagi setiap hari.') },
        { kind: K.Listen, word: '农民', options: ['农民', '能', '明白'] },
        { kind: K.NewWord, word: '农业', example: say(['这个', '地方', '的', '经济', '主要', '是', '农业', '。'], 'The economy here is mainly farming.', 'Ekonomi daerah ini terutama pertanian.') },
        { kind: K.NewWord, word: '土地', example: say(['这里', '的', '土地', '很', '适合', '种', '水果', '。'], 'The land here is very suitable for fruit.', 'Tanah di sini sangat cocok untuk menanam buah.') },
        { kind: K.NewWord, word: '种植', example: say(['他们', '在', '山', '上', '种植', '竹子', '。'], 'They grow bamboo on the hills.', 'Mereka menanam bambu di bukit.') },
        { kind: K.NewWord, word: '劳动', example: say(['在', '地_di', '里', '劳动', '一', '天', '，', '很', '累', '。'], 'A day of work in the fields is very tiring.', 'Bekerja seharian di ladang sangat melelahkan.') },
        { kind: K.Listen, word: '劳动', options: ['劳动', '老师', '运动'] },
        { kind: K.NewWord, word: '粮食', example: say(['今年', '雨水', '好', '，', '粮食', '比', '去年', '多', '。'], 'The rain was good this year, so there is more grain than last year.', 'Tahun ini hujannya cukup, jadi panen lebih banyak dari tahun lalu.') },
        { kind: K.Contrast, words: ['农业', '农民'], note: { en: '农业 is farming as a sector of the economy: 发展农业. 农民 is a person, a farmer: 他是农民.', id: '农业 adalah pertanian sebagai sektor ekonomi: 发展农业. 农民 adalah orangnya, petani: 他是农民.' }, sentence: say(['这个', '县', '的', '农业', '发展', '得', '很', '快', '。'], 'This county\'s farming is developing fast.', 'Pertanian di kabupaten ini berkembang pesat.') },
        { kind: K.Build, sentence: say(['农民', '在', '土地', '上', '种植', '粮食', '。'], 'Farmers grow grain on the land.', 'Petani menanam bahan pangan di tanah.'), distractors: ['乡', '县'] },
        { kind: K.Build, sentence: say(['山区', '的', '乡村', '变化', '很', '大', '。'], 'The villages in the mountains have changed a lot.', 'Desa-desa di pegunungan berubah banyak.'), distractors: ['劳动', '农业'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['你', '爷爷', '奶奶', '住', '在', '城', '里', '吗', '？'], 'Do your grandparents live in town?', 'Kakek-nenekmu tinggal di kota?'), options: [say(['不', '，', '他们', '住', '在', '山区', '的', '一', '个', '小', '县', '。'], 'No, they live in a small county in the mountains.', 'Tidak, mereka tinggal di kabupaten kecil di pegunungan.'), say(['他们', '很', '喜欢', '喝', '茶', '。'], 'They really like tea.', 'Mereka sangat suka minum teh.'), say(['住', '了', '，', '昨天', '晚上', '。'], 'Yes, last night.', 'Sudah, tadi malam.')], answer: 0 },
        { kind: K.Match, words: ['乡村', '山区', '土地', '粮食'] },
      ],
    },
    {
      id: 'hsk5-u25-l3',
      title: { en: 'Rich and poor, old and new', id: 'Kaya dan miskin, lama dan baru' },
      teaches: ['番茄', '黄瓜', '土豆', '玉米', '富', '穷', '围', '保留', '从前', '发达'],
      exercises: [
        { kind: K.NewWord, word: '番茄', example: say(['我们', '家', '的', '院子', '里', '种_zhong4', '了', '番茄', '。'], 'We grow tomatoes in our yard.', 'Kami menanam tomat di halaman.') },
        { kind: K.NewWord, word: '黄瓜', example: say(['夏天', '吃', '黄瓜', '很', '舒服', '。'], 'Cucumber is refreshing in summer.', 'Makan mentimun di musim panas sangat segar.') },
        { kind: K.NewWord, word: '土豆', example: say(['我', '很', '喜欢', '吃', '土豆', '。'], 'I really like potatoes.', 'Aku sangat suka kentang.') },
        { kind: K.NewWord, word: '玉米', example: say(['山', '上', '种_zhong4', '了', '很', '多', '玉米', '。'], 'A lot of corn grows on the hills.', 'Di bukit ditanam banyak jagung.') },
        { kind: K.ChooseMeaning, word: '玉米', options: ['玉米', '土豆', '黄瓜'] },
        { kind: K.NewWord, word: '富', example: say(['这', '几', '年', '，', '村', '里', '的', '人', '慢', '慢', '富', '起来', '了', '。'], 'In recent years the villagers have slowly become better off.', 'Beberapa tahun ini warga desa pelan-pelan makin makmur.') },
        { kind: K.NewWord, word: '穷', example: say(['小时候', '他', '家', '很', '穷', '。'], 'His family was poor when he was little.', 'Waktu kecil keluarganya miskin.') },
        { kind: K.Listen, word: '穷', options: ['穷', '请', '轻'] },
        { kind: K.NewWord, word: '围', example: say(['孩子', '们', '围', '着', '老人', '听', '故事', '。'], 'The children gathered around the old man to hear a story.', 'Anak-anak mengelilingi orang tua itu mendengarkan cerita.') },
        { kind: K.NewWord, word: '保留', example: say(['这', '座', '老', '建筑', '保留', '了', '下来', '。'], 'This old building has been preserved.', 'Bangunan tua ini dipertahankan.') },
        { kind: K.NewWord, word: '从前', example: say(['从前', '这里', '是', '一', '片', '土地', '，', '现在', '是', '广场', '。'], 'This used to be open land; now it is a square.', 'Dulu di sini tanah lapang, sekarang alun-alun.') },
        { kind: K.NewWord, word: '发达', example: say(['这个', '城市', '的', '交通', '很', '发达', '。'], 'This city has a well-developed transport system.', 'Transportasi kota ini sangat maju.') },
        { kind: K.Listen, word: '发达', options: ['发达', '打算', '大家'] },
        { kind: K.Contrast, words: ['从前', '以前'], note: { en: '从前 means "long ago, in the old days" and is used on its own, often to start a story: 从前这里很穷. 以前 can also follow a time or event: 三年以前, 来北京以前.', id: '从前 berarti "dahulu kala" dan dipakai sendiri, sering untuk membuka cerita: 从前这里很穷. 以前 juga bisa diletakkan setelah waktu atau peristiwa: 三年以前, 来北京以前.' }, sentence: say(['从前', '，', '这个', '乡', '很', '穷', '。'], 'In the old days this township was poor.', 'Dulu desa ini miskin.') },
        { kind: K.Build, sentence: say(['从前', '这个', '县', '很', '穷', '，', '现在', '富', '了', '。'], 'This county used to be poor; now it is well off.', 'Dulu kabupaten ini miskin, sekarang makmur.'), distractors: ['围', '玉米'] },
        { kind: K.Build, sentence: say(['城市', '应该', '保留', '一些', '老', '建筑', '。'], 'Cities should keep some old buildings.', 'Kota sebaiknya mempertahankan beberapa bangunan tua.'), distractors: ['发达', '番茄'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '的', '家乡', '这', '几', '年', '有', '什么', '变化', '？'], 'How has your hometown changed in recent years?', 'Apa perubahan kampung halamanmu beberapa tahun ini?'), options: [say(['我', '家', '有', '五', '口', '人', '。'], 'There are five people in my family.', 'Keluargaku lima orang.'), say(['我', '喜欢', '吃', '番茄', '。'], 'I like tomatoes.', 'Aku suka tomat.'), say(['从前', '很', '穷', '，', '现在', '大家', '都', '富', '起来', '了', '。'], 'It used to be poor; now everyone is better off.', 'Dulu miskin, sekarang semua makin makmur.')], answer: 2 },
        { kind: K.Match, words: ['番茄', '富', '穷', '保留'] },
      ],
    },
    {
      id: 'hsk5-u25-l4',
      title: { en: 'Narrowing the gap', id: 'Memperkecil kesenjangan' },
      teaches: ['差别', '差距', '对比', '缩小', '带动', '从而', '假如', '总之'],
      exercises: [
        { kind: K.NewWord, word: '差别', example: say(['这', '两', '个', '品种', '的', '番茄', '有', '什么', '差别', '？'], 'What is the difference between these two varieties of tomato?', 'Apa bedanya kedua varietas tomat ini?') },
        { kind: K.NewWord, word: '差距', example: say(['城市', '和', '乡村', '的', '差距', '还', '很', '大', '。'], 'The gap between city and countryside is still big.', 'Kesenjangan antara kota dan desa masih besar.') },
        { kind: K.NewWord, word: '对比', example: say(['跟', '十', '年', '前', '对比', '，', '这里', '的', '变化', '太', '大', '了', '。'], 'Compared with ten years ago, this place has changed hugely.', 'Dibandingkan sepuluh tahun lalu, perubahan di sini sangat besar.') },
        { kind: K.ChooseMeaning, word: '对比', options: ['对比', '差距', '带动'] },
        { kind: K.NewWord, word: '缩小', example: say(['我们', '要', '缩小', '城', '乡', '的', '差距', '。'], 'We need to narrow the gap between town and country.', 'Kita harus memperkecil kesenjangan kota dan desa.') },
        { kind: K.NewWord, word: '带动', example: say(['新', '公路', '带动', '了', '当地', '的', '发展', '。'], 'The new road has driven local development.', 'Jalan baru mendorong perkembangan setempat.') },
        { kind: K.Listen, word: '带动', options: ['带动', '大概', '打算'] },
        { kind: K.NewWord, word: '从而', example: say(['他们', '改', '进', '了', '种植', '方法', '，', '从而', '提高', '了', '收入', '。'], 'They improved their growing methods and so raised their income.', 'Mereka memperbaiki cara menanam, sehingga penghasilan meningkat.') },
        { kind: K.NewWord, word: '假如', example: say(['假如', '明天', '下雨', '，', '我们', '就', '不', '去', '了', '。'], 'If it rains tomorrow, we won\'t go.', 'Seandainya besok hujan, kami tidak jadi pergi.') },
        { kind: K.NewWord, word: '总之', example: say(['总之', '，', '乡村', '的', '生活', '越', '来', '越', '好', '了', '。'], 'In short, life in the countryside keeps getting better.', 'Singkatnya, kehidupan di desa makin baik.') },
        { kind: K.ChooseMeaning, word: '总之', options: ['总之', '假如', '从而'] },
        { kind: K.Contrast, words: ['差别', '差距'], note: { en: '差别 is any difference between things: 两个品种有什么差别. 差距 is a gap in level or amount, where one side is behind and the gap can be narrowed: 缩小差距.', id: '差别 adalah perbedaan apa saja antara dua hal: 两个品种有什么差别. 差距 adalah kesenjangan tingkat atau jumlah, satu pihak tertinggal dan bisa dipersempit: 缩小差距.' }, sentence: say(['城', '乡', '的', '差距', '正在', '缩小', '。'], 'The urban-rural gap is narrowing.', 'Kesenjangan kota dan desa sedang menyempit.') },
        { kind: K.Build, sentence: say(['假如', '有', '机会', '，', '我', '想', '去', '乡村', '看', '看', '。'], 'If I get the chance, I\'d like to visit the countryside.', 'Seandainya ada kesempatan, aku ingin melihat pedesaan.'), distractors: ['对比', '从而'] },
        { kind: K.Build, sentence: say(['新', '工厂', '带动', '了', '县', '里', '的', '经济', '。'], 'The new factory has boosted the county economy.', 'Pabrik baru mendorong ekonomi kabupaten.'), distractors: ['缩小', '差别'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['城', '里', '和', '乡村', '有', '什么', '差别', '？'], 'What is the difference between town and country?', 'Apa bedanya kota dan desa?'), options: [say(['我', '每', '天', '坐', '地铁', '。'], 'I take the metro every day.', 'Setiap hari aku naik kereta.'), say(['城', '里', '方便', '，', '乡村', '安静', '，', '总之', '各', '有', '各', '的', '好', '。'], 'Town is convenient, the country is quiet. In short, each has its good side.', 'Kota praktis, desa tenang; singkatnya masing-masing ada baiknya.'), say(['他们', '都', '是', '农民', '。'], 'They are all farmers.', 'Mereka semua petani.')], answer: 1 },
        { kind: K.Match, words: ['差距', '缩小', '带动', '对比'] },
      ],
    },
    {
      id: 'hsk5-u25-l5',
      title: { en: 'Reading: the city grows, the village changes', id: 'Membaca: kota tumbuh, desa berubah' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: COLUMN },
        { kind: K.Grammar, card: { title: { en: '〔五级 401〕 ……，因而……: …, and therefore …', id: '〔五级 401〕 ……，因而……: …, karena itu …' }, pattern: '原因，因而 + 结果', rule: { en: '因而 joins a cause and its result, like 所以, but sounds more formal and suits writing. The cause comes first; 因而 starts the second clause.', id: '因而 menghubungkan sebab dan akibat, seperti 所以, tetapi lebih formal dan cocok untuk tulisan. Sebab diletakkan di depan; 因而 membuka klausa kedua.' }, examples: [say(['城市', '发达', '了', '，', '工作', '机会', '多', '，', '因而', '很', '多', '年轻', '人', '都', '来', '城市', '打工', '。'], 'The city has developed and has many jobs, so many young people come to work there.', 'Kota sudah maju dan banyak lapangan kerja, karena itu banyak anak muda datang bekerja di kota.'), say(['这里', '交通', '不', '方便', '，', '因而', '游客', '很', '少', '。'], 'Transport here is inconvenient, so there are few tourists.', 'Transportasi di sini tidak praktis, karena itu turis sedikit.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 358〕 Linking words: 从而, 可见, 假如, 总之', id: '〔五级 358〕 Kata penghubung: 从而, 可见, 假如, 总之' }, pattern: '……，从而…… ；……，可见…… ；假如……，（就）…… ；……，总之，……', rule: { en: '从而 "thereby" introduces the result of an action in the first clause. 可见 "this shows" draws a conclusion from a fact. 假如 "if, supposing" introduces a condition. 总之 "in short" sums up what came before.', id: '从而 "sehingga" membuka hasil dari tindakan di klausa pertama. 可见 "jelaslah" menarik kesimpulan dari fakta. 假如 "seandainya" membuka syarat. 总之 "singkatnya" merangkum yang sebelumnya.' }, examples: [say(['交通', '方便', '了', '，', '从而', '带动', '了', '当地', '农业', '的', '发展', '。'], 'Better transport has driven the growth of local farming.', 'Transportasi lebih baik, sehingga mendorong perkembangan pertanian setempat.'), say(['很', '多', '家庭', '都', '住', '上', '了', '新', '房子', '，', '可见', '大家', '的', '生活', '变', '富', '了', '。'], 'Many families have moved into new houses, which shows life has become better off.', 'Banyak keluarga sudah menempati rumah baru, jelaslah hidup mereka makin makmur.'), say(['假如', '乡村', '也', '有', '好', '学校', '，', '会', '有', '更', '多', '人', '愿意', '回去', '。'], 'If the countryside had good schools, more people would be willing to go back.', 'Seandainya desa punya sekolah bagus, lebih banyak orang mau kembali.'), say(['城市', '方便', '，', '乡村', '安静', '，', '总之', '，', '各', '有', '优点', '。'], 'The city is convenient and the country is quiet. In short, each has its strengths.', 'Kota praktis, desa tenang; singkatnya masing-masing punya kelebihan.')] } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['为什么', '很', '多', '年轻', '人', '离开', '乡村', '？'], 'Why do many young people leave the countryside?', 'Mengapa banyak anak muda meninggalkan desa?'), options: [say(['乡村', '的', '空气', '不', '好'], 'The air in the country is bad', 'Udara desa tidak baik'), say(['城市', '工作', '机会', '多'], 'There are more jobs in the city', 'Di kota banyak lapangan kerja'), say(['他们', '不', '喜欢', '种', '菜'], 'They don\'t like growing vegetables', 'Mereka tidak suka menanam sayur'), say(['乡村', '没有', '公路'], 'There are no roads in the country', 'Desa tidak punya jalan')], answer: 1 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['爷爷', '奶奶', '住', '的', '县', '有', '什么', '变化', '？'], 'How has the grandparents\' county changed?', 'Apa perubahan di kabupaten kakek-nenek?'), options: [say(['修', '了', '新', '公路', '，', '农民', '开始', '种', '新鲜', '的', '菜'], 'A new road was built and farmers grow fresh vegetables', 'Dibangun jalan baru dan petani menanam sayur segar'), say(['开', '了', '很', '多', '酒吧'], 'Lots of bars opened', 'Dibuka banyak bar'), say(['人', '越', '来', '越', '少', '，', '没有', '人', '种', '地'], 'Fewer people, nobody farms', 'Penduduk makin sedikit, tak ada yang bertani'), say(['多', '了', '一', '个', '大', '广场'], 'A big square was added', 'Bertambah satu alun-alun besar')], answer: 0 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['作者', '从', '什么', '看', '出', '大家', '的', '生活', '变', '富', '了', '？'], 'What shows the writer that people are better off?', 'Dari mana penulis melihat hidup orang makin makmur?'), options: [say(['大家', '都', '去', '城', '里', '打工'], 'Everyone works in the city', 'Semua bekerja di kota'), say(['县', '里', '有', '了', '地铁'], 'The county got a metro', 'Kabupaten punya kereta'), say(['很', '多', '家庭', '住', '上', '了', '新', '房子'], 'Many families moved into new houses', 'Banyak keluarga sudah menempati rumah baru'), say(['学校', '变', '多', '了'], 'There are more schools', 'Sekolah makin banyak')], answer: 2 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['作者', '最后', '的', '看法', '是', '什么', '？'], 'What is the writer\'s final view?', 'Apa pendapat akhir penulis?'), options: [say(['乡村', '比', '城市', '好'], 'The country is better than the city', 'Desa lebih baik dari kota'), say(['城市', '不', '需要', '老', '胡同'], 'The city does not need old hutongs', 'Kota tidak butuh hutong tua'), say(['年轻', '人', '都', '应该', '回', '乡村'], 'All young people should go back', 'Semua anak muda harus kembali ke desa'), say(['城', '乡', '各', '有', '优点', '，', '应该', '缩小', '差别'], 'Each has strengths and the difference should narrow', 'Masing-masing punya kelebihan, perbedaannya harus diperkecil')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['交通', '方便', '了', '，', '从而', '带动', '了', '当地', '农业', '的', '发展', '。'], 'Better transport has driven the growth of local farming.', 'Transportasi lebih baik, sehingga mendorong perkembangan pertanian setempat.'), say(['总之', '，', '城市', '和', '乡村', '各', '有', '优点', '，', '我们', '应该', '缩小', '两', '者', '的', '差距', '。'], 'In short, city and country each have strengths, and we should narrow the gap.', 'Singkatnya, kota dan desa punya kelebihan masing-masing, dan kita harus memperkecil kesenjangannya.')], gaps: [{ line: 0, index: 4, options: ['从而', '假如', '总之', '从前'] }, { line: 0, index: 5, options: ['带动', '保留', '对比', '围'] }, { line: 1, index: 0, options: ['总之', '从而', '假如', '因而'] }, { line: 1, index: 11, options: ['缩小', '种植', '劳动', '保留'] }] },
      ],
    },
    {
      id: 'hsk5-u25-l6',
      title: { en: 'Listening: Beijing\'s hutongs', id: 'Mendengar: hutong di Beijing' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: HUTONG, question: { prompt: say(['那', '条', '胡同', '现在', '怎么样', '？'], 'What is that hutong like now?', 'Seperti apa hutong itu sekarang?'), options: [say(['路', '比', '以前', '大', '了'], 'The lane is bigger than before', 'Jalannya lebih besar dari dulu'), say(['开', '了', '很', '多', '咖啡', '店', '和', '酒吧'], 'Many cafés and bars opened', 'Dibuka banyak kafe dan bar'), say(['没有', '人', '住', '了'], 'Nobody lives there', 'Tidak ada yang tinggal'), say(['老', '房子', '都', '没有', '了'], 'The old houses are gone', 'Rumah tuanya hilang semua')], answer: 1 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: HUTONG, question: { prompt: say(['老', '房子', '怎么样', '了', '？'], 'What happened to the old houses?', 'Bagaimana rumah-rumah tuanya?'), options: [say(['大', '部分', '保留', '下来', '了'], 'Most were kept', 'Sebagian besar dipertahankan'), say(['都', '卖', '给', '游客', '了'], 'All sold to tourists', 'Dijual semua ke turis'), say(['变成', '了', '广场'], 'Turned into a square', 'Menjadi alun-alun'), say(['都', '变成', '了', '高', '楼'], 'Turned into tall buildings', 'Berubah jadi gedung tinggi')], answer: 0 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: HUTONG, question: { prompt: say(['有的', '老', '市民', '为什么', '不', '满意', '？'], 'Why are some old residents unhappy?', 'Mengapa sebagian warga lama tidak puas?'), options: [say(['房子', '太', '贵', '了'], 'Houses are too expensive', 'Rumahnya terlalu mahal'), say(['路', '太', '窄', '了'], 'The lane is too narrow', 'Jalannya terlalu sempit'), say(['晚上', '太', '热闹', '，', '睡', '不', '好'], 'It is too lively at night to sleep', 'Malam terlalu ramai, susah tidur'), say(['没有', '地方', '买', '菜'], 'Nowhere to buy food', 'Tidak ada tempat belanja sayur')], answer: 2 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['丽娜', '问', '李明', '那', '条', '胡同', '现在', '怎么样', '。'], 'Rina asks Li Ming how the hutong is now.', 'Rina bertanya kepada Li Ming bagaimana hutong itu sekarang.'), say(['李明', '说', '两', '边', '开', '了', '很', '多', '咖啡', '店', '和', '酒吧', '。'], 'Li Ming says many cafés and bars have opened.', 'Li Ming bilang banyak kafe dan bar dibuka.'), say(['他', '说', '老', '房子', '大', '部分', '都', '保留', '下来', '了', '。'], 'He says most old houses were kept.', 'Dia bilang sebagian besar rumah tua dipertahankan.'), say(['他们', '聊', '到', '老', '市民', '和', '游客', '的', '不同', '看法', '。'], 'They talk about the different views of residents and tourists.', 'Mereka membicarakan pandangan warga lama dan turis yang berbeda.'), say(['丽娜', '希望', '李明', '以后', '带', '她', '去', '看', '看', '。'], 'Rina hopes Li Ming will take her to see it.', 'Rina berharap Li Ming kelak mengajaknya melihat.')], hint: { en: 'Put the phone call in order.', id: 'Urutkan percakapan telepon itu.' } },
        { kind: K.Speak, sentence: say(['游客', '多', '了', '，', '也', '带动', '了', '当地', '的', '生意', '。'], 'More tourists has also boosted local business.', 'Turis yang makin banyak juga mendorong bisnis setempat.') },
      ],
    },
    {
      id: 'hsk5-u25-l7',
      title: { en: 'Writing: town or country?', id: 'Menulis: kota atau desa?' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['我', '出生', '在', '一', '个', '小', '县', '，', '四周', '都', '是', '土地', '。'], 'I was born in a small county surrounded by fields.', 'Aku lahir di kabupaten kecil yang dikelilingi ladang.'), say(['从前', '，', '那里', '的', '人', '主要', '种植', '玉米', '和', '土豆', '。'], 'In the past people there mainly grew corn and potatoes.', 'Dulu orang di sana terutama menanam jagung dan kentang.'), say(['十', '八', '岁', '那', '年', '，', '我', '来', '到', '城', '里', '上', '大学', '。'], 'At eighteen I came to the city for university.', 'Pada usia delapan belas aku datang ke kota untuk kuliah.'), say(['城市', '很', '发达', '，', '但是', '生活', '压力', '也', '很', '大', '。'], 'The city is developed, but life is stressful too.', 'Kota sangat maju, tapi tekanan hidup juga besar.'), say(['每', '次', '回', '家', '，', '我', '都', '觉得', '家乡', '变化', '很', '大', '。'], 'Every time I go home I feel my hometown has changed a lot.', 'Setiap pulang, aku merasa kampung halamanku banyak berubah.'), say(['总之', '，', '我', '希望', '城市', '和', '乡村', '都', '越', '来', '越', '好', '。'], 'In short, I hope both town and country keep getting better.', 'Singkatnya, aku berharap kota dan desa makin baik.')], removed: [1, 3], extra: [say(['北京', '的', '胡同', '里', '开', '了', '很', '多', '酒吧', '。'], 'Many bars have opened in Beijing\'s hutongs.', 'Banyak bar dibuka di hutong Beijing.')] },
        { kind: K.Retell, passage: COUSIN, keywords: ['乡村', '种植', '番茄', '从而', '收入'] },
        { kind: K.Compose, word: '假如', model: say(['假如', '我', '有时', '间', '，', '我', '想', '去', '山区', '看', '看', '。'], 'If I had time, I\'d like to visit the mountain areas.', 'Seandainya aku punya waktu, aku ingin melihat daerah pegunungan.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Would you rather live in a city or in the countryside? Compare the two and give your reasons. Write at least 100 characters.', id: 'Kamu lebih suka tinggal di kota atau di desa? Bandingkan keduanya dan berikan alasanmu. Tulis minimal 100 karakter.' }, minChars: 100, targets: ['差别', '因而', '总之'], checklist: [{ en: 'I compared the city and the countryside.', id: 'Aku membandingkan kota dan desa.' }, { en: 'I used 因而 or 从而 to show a result.', id: 'Aku memakai 因而 atau 从而 untuk menunjukkan akibat.' }, { en: 'I used 假如 to imagine a change.', id: 'Aku memakai 假如 untuk membayangkan perubahan.' }, { en: 'I summed up with 总之.', id: 'Aku menyimpulkan dengan 总之.' }], model: [say(['城市', '和', '乡村', '的', '生活', '有', '很', '大', '的', '差别', '。'], 'Life in the city and in the countryside is very different.', 'Kehidupan di kota dan di desa sangat berbeda.'), say(['城市', '交通', '发达', '，', '工作', '机会', '多', '，', '因而', '很', '多', '年轻', '人', '喜欢', '住', '在', '城', '里', '。'], 'The city has good transport and many jobs, so many young people like living there.', 'Kota punya transportasi maju dan banyak lapangan kerja, karena itu banyak anak muda suka tinggal di kota.'), say(['可是', '城', '里', '人', '太', '多', '，', '房子', '也', '很', '贵', '，', '生活', '压力', '很', '大', '。'], 'But the city is crowded and housing is expensive, so life is stressful.', 'Tapi kota terlalu padat dan rumahnya mahal, tekanan hidup besar.'), say(['乡村', '虽然', '没有', '那么', '方便', '，', '但是', '空气', '新鲜', '，', '四周', '都', '很', '安静', '。'], 'The countryside is less convenient, but the air is fresh and it is quiet all around.', 'Desa memang kurang praktis, tapi udaranya segar dan sekelilingnya tenang.'), say(['假如', '乡村', '也', '有', '好', '学校', '和', '好', '医院', '，', '我', '更', '愿意', '住', '在', '乡村', '。'], 'If the countryside had good schools and hospitals, I would rather live there.', 'Seandainya desa juga punya sekolah dan rumah sakit yang baik, aku lebih suka tinggal di desa.'), say(['总之', '，', '两', '种', '生活', '各', '有', '优点', '，', '最', '重要', '的', '是', '适合', '自己', '。'], 'In short, each way of life has strengths; what matters most is what suits you.', 'Singkatnya, kedua kehidupan punya kelebihan; yang terpenting cocok untuk diri sendiri.')] },
      ],
    },
    {
      id: 'hsk5-u25-l8',
      title: { en: 'Review: city and countryside', id: 'Ulasan: kota dan desa' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '差距', options: ['差距', '中心', '粮食'] },
        { kind: K.Listen, word: '缩小', options: ['缩小', '所以', '学校'] },
        { kind: K.Collocate, pairs: [['缩小', '差距'], ['带动', '发展'], ['保留', '建筑'], ['种植', '玉米']] },
        { kind: K.Contrast, words: ['差别', '差距'], note: { en: '差别 is any difference between things: 两个品种有什么差别. 差距 is a gap in level or amount, where one side is behind and the gap can be narrowed: 缩小差距.', id: '差别 adalah perbedaan apa saja antara dua hal: 两个品种有什么差别. 差距 adalah kesenjangan tingkat atau jumlah, satu pihak tertinggal dan bisa dipersempit: 缩小差距.' }, sentence: say(['黄瓜', '和', '番茄', '的', '种植', '方法', '有', '很', '大', '的', '差别', '。'], 'Cucumbers and tomatoes are grown very differently.', 'Cara menanam mentimun dan tomat sangat berbeda.') },
        { kind: K.Compose, word: '保留', model: say(['这个', '城市', '保留', '了', '很', '多', '老', '建筑', '。'], 'This city has kept many old buildings.', 'Kota ini mempertahankan banyak bangunan tua.'), minChars: 8 },
        { kind: K.Build, sentence: say(['他', '每', '天', '都', '去', '图书馆', '，', '可见', '他', '很', '努力', '。'], 'He goes to the library every day, which shows how hard he works.', 'Dia ke perpustakaan setiap hari, jelaslah dia sangat rajin.'), distractors: ['假如', '总之'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['你', '觉得', '新', '公路', '有用', '吗', '？'], 'Do you think the new road is useful?', 'Menurutmu jalan baru itu berguna?'), options: [say(['我', '不', '会', '开车', '，', '我', '坐', '地铁', '。'], 'I can\'t drive, I take the metro.', 'Aku tidak bisa menyetir, aku naik kereta.'), say(['它', '在', '县', '城', '旁边', '。'], 'It\'s next to the county town.', 'Ada di samping kota kabupaten.'), say(['有用', '，', '它', '带动', '了', '县', '里', '的', '农业', '。'], 'Yes, it\'s boosted the county\'s farming.', 'Berguna, jalan itu mendorong pertanian kabupaten.')], answer: 2 },
        { kind: K.Match, words: ['胡同', '广场', '酒吧', '县'] },
        { kind: K.Listen, word: '从前', options: ['从前', '窗户', '前天'] },
        { kind: K.Match, words: ['穷', '富', '窄', '发达'] },
      ],
    },
  ],
};
