import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** COLUMN is Rina's column on Jakarta's afternoon storms, the unit's main reading text. */
const COLUMN: Passage = {
  title: { en: 'Why does it always rain in the afternoon?', id: 'Mengapa selalu hujan pada sore hari?' },
  lines: [
    { sentence: say(['住', '在', '雅加达', '的', '人', '都', '知道', '，', '一', '到', '雨水', '多', '的', '月份', '，', '下午', '常常', '会', '下', '暴雨', '。'], 'Everyone in Jakarta knows that in the rainy months there are often storms in the afternoon.', 'Semua orang di Jakarta tahu bahwa pada bulan-bulan hujan, sore hari sering turun hujan badai.') },
    { sentence: say(['早上', '天空', '很', '蓝', '，', '太阳', '晒', '得', '人', '很', '难受', '。'], 'In the morning the sky is blue and the sun is so strong it is uncomfortable.', 'Pagi hari langit biru dan matahari begitu terik sampai orang merasa tidak nyaman.') },
    { sentence: say(['到', '了', '中午', '，', '地面', '升温', '很', '快', '，', '空中', '的', '水', '分', '越', '来', '越', '多', '。'], 'By noon the ground heats up fast and there is more and more water in the air.', 'Menjelang siang, permukaan tanah cepat panas dan uap air di udara makin banyak.') },
    { sentence: say(['热', '空气', '往', '上', '走', '，', '在', '天上', '形成', '又', '高', '又', '大', '的', '云', '。'], 'Hot air rises and forms tall, huge clouds in the sky.', 'Udara panas naik dan membentuk awan yang tinggi besar di langit.') },
    { sentence: say(['下午', '三', '四', '点', '，', '天', '突然', '暗', '了', '，', '云', '变成', '了', '灰色', '，', '有', '时候', '黑', '得', '像', '晚上', '一样', '。'], 'Around three or four, the sky suddenly darkens; the clouds turn grey, sometimes as black as night.', 'Sekitar pukul tiga atau empat, langit tiba-tiba gelap; awan menjadi abu-abu, kadang sehitam malam.') },
    { sentence: say(['接着', '，', '一', '阵', '强烈', '的', '风', '刮', '过来', '，', '暴雨', '就', '开始', '了', '。'], 'Then a strong gust of wind blows in and the storm begins.', 'Lalu angin kencang bertiup dan hujan badai pun dimulai.') },
    { sentence: say(['雨', '下', '得', '街', '上', '的', '人', '都', '找', '地方', '躲', '了', '起来', '。'], 'It rains so hard that everyone in the street finds somewhere to shelter.', 'Hujannya begitu deras sampai semua orang di jalan mencari tempat berteduh.') },
    { sentence: say(['这样', '的', '暴雨', '一般', '只_zhi', '持续', '一', '两', '个', '小时', '，', '到', '了', '傍晚', '，', '雨', '就', '止', '了', '。'], 'A storm like this usually only lasts an hour or two, and by dusk the rain stops.', 'Hujan badai seperti ini biasanya hanya berlangsung satu dua jam, dan menjelang senja hujan berhenti.') },
    { sentence: say(['可是', '短', '时间', '的', '大量', '降水', '常常', '导致', '路上', '到处', '都', '是', '水', '，', '使得', '下班', '的', '人', '回', '不', '了_liao', '家', '。'], 'But so much rain in a short time often floods the roads, so people leaving work cannot get home.', 'Tetapi curah hujan besar dalam waktu singkat sering membuat jalan tergenang, sehingga orang pulang kerja tidak bisa sampai rumah.') },
    { sentence: say(['所以', '，', '有', '经验', '的', '人', '出门', '前', '总', '会', '先', '看', '看', '天气', '预报', '。'], 'So experienced people always check the weather forecast before going out.', 'Karena itu, orang yang berpengalaman selalu melihat ramalan cuaca sebelum keluar.') },
    { sentence: say(['其实', '，', '下午', '的', '暴雨', '是', '一', '种', '很', '有', '规律', '的', '现象', '，', '太阳', '和', '空气', '一起', '决定', '了', '它', '。'], 'In fact, afternoon storms are a very regular phenomenon, decided by the sun and the air together.', 'Sebenarnya, hujan badai sore adalah fenomena yang sangat teratur, ditentukan bersama oleh matahari dan udara.') },
    { sentence: say(['了解', '了', '这个', '规律', '，', '我们', '就', '能', '更', '好', '地', '应对', '它', '，', '也', '不', '会', '觉得', '它', '那么', '可怕', '了', '。'], 'Once we understand the pattern, we can deal with it better and it no longer seems so frightening.', 'Setelah memahami pola ini, kita bisa menghadapinya lebih baik dan tidak lagi merasa begitu takut.') },
  ],
};

/** CALL is a video call between Rina and Li Ming about weather in two cities, the unit's listening dialogue. */
const CALL: Passage = {
  title: { en: 'Two cities, two kinds of weather', id: 'Dua kota, dua macam cuaca' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '那边', '怎么', '这么', '黑', '？'], 'Rina, why is it so dark where you are?', 'Rina, kenapa di tempatmu gelap sekali?') },
    { speaker: Character.Rina, sentence: say(['外面', '在', '下', '暴雨', '，', '雨', '大', '得', '我', '连', '对面', '的', '楼', '都', '看', '不', '清楚', '了', '。'], 'It\'s pouring outside. The rain is so heavy I can\'t even see the building opposite.', 'Di luar hujan badai. Hujannya deras sekali sampai gedung di seberang pun tidak kelihatan.') },
    { speaker: Character.Li, sentence: say(['北京', '正好', '相反', '，', '今天', '零下', '五', '度', '，', '水', '都', '冻', '上', '了', '。'], 'Beijing is the opposite. It\'s minus five today and the water has frozen.', 'Beijing justru sebaliknya. Hari ini minus lima derajat dan airnya membeku.') },
    { speaker: Character.Rina, sentence: say(['那', '你', '出门', '要', '小心', '，', '地面', '一定', '很', '滑', '吧', '？'], 'Then be careful when you go out. The ground must be slippery.', 'Kalau begitu hati-hati saat keluar. Jalannya pasti licin, ya?') },
    { speaker: Character.Li, sentence: say(['是', '啊', '，', '早上', '还', '有', '大', '雾', '，', '天空', '都', '是', '灰色', '的', '。'], 'Yes, and there was thick fog this morning. The whole sky was grey.', 'Iya, tadi pagi juga ada kabut tebal. Langit jadi abu-abu.') },
    { speaker: Character.Rina, sentence: say(['我们', '这儿', '的', '雨', '来', '得', '快', '，', '去', '得', '也', '快', '，', '说不定', '一', '个', '小时', '就', '止', '了', '。'], 'Our rain comes fast and goes fast. It might stop within an hour.', 'Hujan di sini datang cepat dan pergi cepat. Mungkin sejam lagi sudah berhenti.') },
    { speaker: Character.Li, sentence: say(['你', '的', '衣服', '没有', '湿', '吧', '？'], 'Your clothes didn\'t get wet, did they?', 'Bajumu tidak basah, kan?') },
    { speaker: Character.Rina, sentence: say(['没有', '，', '我', '看', '了', '天气', '预报', '，', '下雨', '前', '就', '躲', '进', '咖啡', '店', '了', '。'], 'No, I checked the forecast and ducked into a café before it rained.', 'Tidak, aku sudah lihat ramalan cuaca dan masuk ke kafe sebelum hujan.') },
    { speaker: Character.Li, sentence: say(['真', '聪明', '，', '那', '你', '就', '在', '那儿', '多', '坐', '一会儿', '吧', '。'], 'Smart. Then stay there a bit longer.', 'Pintar. Kalau begitu duduk di sana sebentar lagi saja.') },
  ],
};

/** WALK is the short story learners retell aloud. */
const WALK: Passage = {
  title: { en: 'Caught in the rain', id: 'Kehujanan' },
  lines: [
    { sentence: say(['那', '天', '傍晚', '，', '丽娜', '从', '公司', '走路', '回', '家', '。'], 'That evening Rina walked home from the office.', 'Sore itu Rina berjalan pulang dari kantor.') },
    { sentence: say(['天', '突然', '暗', '了', '下来', '，', '接着', '下', '起', '了', '暴雨', '。'], 'The sky suddenly went dark, and then a storm broke.', 'Langit tiba-tiba gelap, lalu turun hujan badai.') },
    { sentence: say(['她', '赶快', '跑', '到', '一', '家', '商店', '门口', '躲', '雨', '。'], 'She quickly ran to a shop doorway to get out of the rain.', 'Dia cepat-cepat berlari ke depan sebuah toko untuk berteduh.') },
    { sentence: say(['可是', '风', '太', '大', '了', '，', '她', '的', '衣服', '还是', '湿', '了', '。'], 'But the wind was so strong that her clothes still got wet.', 'Tetapi anginnya terlalu kencang, bajunya tetap basah.') },
    { sentence: say(['从', '那', '以后', '，', '她', '每', '天', '出门', '前', '都', '会', '看', '天气', '预报', '。'], 'Since then she checks the weather forecast every day before going out.', 'Sejak itu, setiap hari dia melihat ramalan cuaca sebelum keluar.') },
  ],
};

/**
 * HSK5_UNIT22 is the weather unit: Rina's column explains why Jakarta's
 * afternoon storms follow a pattern, and Li Ming compares Beijing's frost and fog.
 * Uses 2025 levels 1–4, HSK 5 unit 1 and this unit's level-5 words only.
 * Grammar: 〔五级 386〕 动/形+得+主谓短语 and 〔五级 387〕 动/形+得+固定短语. All text is original.
 */
export const HSK5_UNIT22: Unit = {
  id: 'hsk5-u22',
  level: 5,
  title: { en: 'Rain and sky', id: 'Hujan dan langit' },
  scene: { en: 'Rina writes about Jakarta storms, heat and the patterns behind the weather', id: 'Rina menulis tentang badai Jakarta, panas dan pola di balik cuaca' },
  goal: {
    en: 'I can describe weather patterns, storms and heat, and their effects.',
    id: 'Saya bisa menggambarkan pola cuaca, badai, dan panas, serta dampaknya.',
  },
  emblem: '暴雨',
  lessons: [
    {
      id: 'hsk5-u22-l1',
      title: { en: 'Storm clouds', id: 'Awan badai' },
      teaches: ['暴雨', '暗', '黑', '傍晚', '阵', '雨水', '地面', '滑', '湿', '躲'],
      exercises: [
        { kind: K.NewWord, word: '暴雨', example: say(['昨天', '下午', '雅加达', '下', '了', '一', '场', '暴雨', '。'], 'There was a rainstorm in Jakarta yesterday afternoon.', 'Kemarin sore di Jakarta turun hujan badai.'), collocations: [say(['下', '暴雨'], 'to have a rainstorm', 'turun hujan badai')] },
        { kind: K.NewWord, word: '暗', example: say(['三', '点', '多', '的', '时候', '，', '天', '突然', '暗', '了', '。'], 'Just after three, the sky suddenly went dark.', 'Lewat pukul tiga, langit tiba-tiba gelap.') },
        { kind: K.NewWord, word: '黑', example: say(['外面', '黑', '得', '像', '晚上', '一样', '。'], 'It is as dark outside as at night.', 'Di luar gelap seperti malam.') },
        { kind: K.ChooseMeaning, word: '暗', options: ['暗', '湿', '滑'] },
        { kind: K.NewWord, word: '傍晚', example: say(['到', '了', '傍晚', '，', '雨', '就', '不', '下', '了', '。'], 'By dusk the rain had stopped.', 'Menjelang senja hujan sudah berhenti.') },
        { kind: K.Listen, word: '傍晚', options: ['傍晚', '晚上', '晚饭'] },
        { kind: K.NewWord, word: '阵', example: say(['刚才', '下', '了', '一', '阵', '雨', '，', '现在', '天', '又', '晴', '了', '。'], 'There was a shower just now, and now it is sunny again.', 'Barusan turun hujan sebentar, sekarang cerah lagi.'), collocations: [say(['一', '阵', '风'], 'a gust of wind', 'tiupan angin')] },
        { kind: K.NewWord, word: '雨水', example: say(['这', '几', '个', '月', '雨水', '特别', '多', '。'], 'There has been a lot of rain these few months.', 'Beberapa bulan ini hujan sangat banyak.') },
        { kind: K.NewWord, word: '地面', example: say(['下', '了', '雨', '，', '地面', '都', '是', '水', '。'], 'After the rain, there is water all over the ground.', 'Setelah hujan, permukaan tanah penuh air.') },
        { kind: K.NewWord, word: '滑', example: say(['下雨', '以后', '，', '地面', '很', '滑', '，', '走路', '要', '小心', '。'], 'After rain the ground is slippery, so walk carefully.', 'Setelah hujan jalan licin, hati-hati berjalan.') },
        { kind: K.Listen, word: '滑', options: ['滑', '花', '画'] },
        { kind: K.NewWord, word: '湿', example: say(['我', '忘', '了', '带', '伞', '，', '衣服', '全', '湿', '了', '。'], 'I forgot my umbrella and my clothes are soaked.', 'Aku lupa bawa payung, bajuku basah semua.') },
        { kind: K.NewWord, word: '躲', example: say(['下雨', '了', '，', '我们', '先', '进去', '躲', '一', '躲', '吧', '。'], 'It\'s raining. Let\'s go in and shelter for a bit.', 'Hujan turun. Ayo masuk berteduh sebentar.'), collocations: [say(['躲', '雨'], 'to shelter from the rain', 'berteduh dari hujan')] },
        { kind: K.ChooseMeaning, word: '躲', options: ['躲', '跑', '等'] },
        { kind: K.Collocate, pairs: [['下', '暴雨'], ['地面', '滑'], ['衣服', '湿']] },
        { kind: K.Build, sentence: say(['暴雨', '下', '了', '一', '个', '小时', '才', '停', '。'], 'The storm went on for an hour before it stopped.', 'Hujan badai baru berhenti setelah satu jam.'), distractors: ['傍晚', '阵'] },
        { kind: K.Build, sentence: say(['我们', '在', '商店', '门口', '躲', '雨', '。'], 'We\'re sheltering from the rain at the shop entrance.', 'Kami berteduh di depan toko.'), distractors: ['湿', '暗'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['外面', '怎么', '这么', '暗', '？'], 'Why is it so dark outside?', 'Kenapa di luar gelap sekali?'), options: [say(['马上', '要', '下', '暴雨', '了', '。'], 'A storm is about to start.', 'Sebentar lagi hujan badai.'), say(['我', '刚', '吃', '完', '午饭', '。'], 'I\'ve just had lunch.', 'Aku baru selesai makan siang.'), say(['这', '本', '书', '很', '有意思', '。'], 'This book is interesting.', 'Buku ini menarik.')], answer: 0 },
        { kind: K.Match, words: ['暴雨', '傍晚', '地面', '湿'] },
      ],
    },
    {
      id: 'hsk5-u22-l2',
      title: { en: 'Reading the sky', id: 'Membaca langit' },
      teaches: ['预报', '降水', '天空', '天上', '空中', '灰色', '雾', '现象', '形成', '规律'],
      exercises: [
        { kind: K.NewWord, word: '预报', example: say(['天气', '预报', '说明', '天', '有', '暴雨', '。'], 'The weather forecast says there will be a storm tomorrow.', 'Ramalan cuaca bilang besok ada hujan badai.'), collocations: [say(['天气', '预报'], 'weather forecast', 'ramalan cuaca')] },
        { kind: K.NewWord, word: '降水', example: say(['这个', '月', '的', '降水', '比', '去年', '多', '。'], 'This month\'s rainfall is higher than last year.', 'Curah hujan bulan ini lebih banyak dari tahun lalu.') },
        { kind: K.Listen, word: '降水', options: ['降水', '将来', '江'] },
        { kind: K.NewWord, word: '天空', example: say(['雨', '停', '了', '，', '天空', '又', '变', '蓝', '了', '。'], 'The rain stopped and the sky turned blue again.', 'Hujan berhenti dan langit kembali biru.') },
        { kind: K.NewWord, word: '天上', example: say(['天上', '一', '片', '云', '也', '没有', '。'], 'There is not a single cloud in the sky.', 'Di langit tidak ada awan sama sekali.') },
        { kind: K.NewWord, word: '空中', example: say(['风', '很', '大', '，', '叶子', '在', '空中', '飞', '。'], 'The wind is strong and leaves are flying in the air.', 'Anginnya kencang, daun-daun beterbangan di udara.') },
        { kind: K.ChooseMeaning, word: '空中', options: ['空中', '地面', '傍晚'] },
        { kind: K.NewWord, word: '灰色', example: say(['快', '下雨', '的', '时候', '，', '云', '是', '灰色', '的', '。'], 'When rain is coming, the clouds are grey.', 'Saat hujan hampir turun, awannya abu-abu.') },
        { kind: K.NewWord, word: '雾', example: say(['早上', '有', '雾', '，', '开车', '要', '慢', '一点儿', '。'], 'There is fog in the morning, so drive slowly.', 'Pagi ini berkabut, menyetir harus pelan.'), collocations: [say(['大', '雾'], 'thick fog', 'kabut tebal')] },
        { kind: K.Listen, word: '雾', options: ['雾', '五', '午饭'] },
        { kind: K.NewWord, word: '现象', example: say(['下午', '下雨', '在', '雅加达', '是', '很', '常见', '的', '现象', '。'], 'Afternoon rain is a very common phenomenon in Jakarta.', 'Hujan sore adalah fenomena yang sangat umum di Jakarta.') },
        { kind: K.NewWord, word: '形成', example: say(['热', '空气', '往', '上', '走', '，', '就', '会', '形成', '云', '。'], 'When hot air rises, clouds form.', 'Ketika udara panas naik, awan pun terbentuk.') },
        { kind: K.NewWord, word: '规律', example: say(['这里', '的', '天气', '很', '有', '规律', '。'], 'The weather here follows a clear pattern.', 'Cuaca di sini sangat teratur.'), collocations: [say(['有', '规律'], 'to follow a pattern', 'teratur')] },
        { kind: K.ChooseMeaning, word: '规律', options: ['规律', '现象', '预报'] },
        { kind: K.Contrast, words: ['天空', '天上'], note: { en: '天空 is the sky itself, a noun you can describe: 天空很蓝. 天上 is a place word, "up in the sky", used for where something is: 天上有云.', id: '天空 adalah langit itu sendiri, kata benda yang bisa diberi sifat: 天空很蓝. 天上 adalah kata tempat, "di langit", untuk menyatakan letak: 天上有云.' }, sentence: say(['今天', '的', '天空', '特别', '蓝', '。'], 'The sky is especially blue today.', 'Langit hari ini sangat biru.') },
        { kind: K.Build, sentence: say(['你', '出门', '前', '看', '天气', '预报', '了', '吗', '？'], 'Did you check the weather forecast before going out?', 'Kamu sudah lihat ramalan cuaca sebelum keluar?'), distractors: ['雾', '现象'] },
        { kind: K.Build, sentence: say(['这', '种', '现象', '是', '怎么', '形成', '的', '？'], 'How does this phenomenon form?', 'Bagaimana fenomena ini terbentuk?'), distractors: ['规律', '降水'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['北京', '今天', '天气', '怎么样', '？'], 'What\'s the weather like in Beijing today?', 'Bagaimana cuaca Beijing hari ini?'), options: [say(['我', '觉得', '这个', '菜', '不错', '。'], 'I think this dish is good.', 'Menurutku masakan ini enak.'), say(['有', '大', '雾', '，', '天空', '是', '灰色', '的', '。'], 'There\'s thick fog and the sky is grey.', 'Ada kabut tebal, langitnya abu-abu.'), say(['我', '下', '个', '月', '去', '上', '海', '。'], 'I\'m going to Shanghai next month.', 'Bulan depan aku ke Shanghai.')], answer: 1 },
        { kind: K.Match, words: ['预报', '降水', '雾', '形成'] },
      ],
    },
    {
      id: 'hsk5-u22-l3',
      title: { en: 'Heat and its effects', id: 'Panas dan akibatnya' },
      teaches: ['晒', '升温', '度', '强烈', '明显', '持续', '导致', '使得', '因而', '冻'],
      exercises: [
        { kind: K.NewWord, word: '晒', example: say(['中午', '的', '太阳', '晒', '得', '人', '很', '难受', '。'], 'The midday sun is unbearable.', 'Matahari siang membuat orang tidak nyaman.'), collocations: [say(['晒', '太阳'], 'to sunbathe', 'berjemur')] },
        { kind: K.NewWord, word: '升温', example: say(['太阳', '出来', '以后', '，', '地面', '很', '快', '就', '升温', '了', '。'], 'Once the sun is out, the ground soon heats up.', 'Setelah matahari terbit, tanah cepat menjadi panas.') },
        { kind: K.NewWord, word: '度', example: say(['今天', '最', '高', '气温', '三', '十', '五', '度', '。'], 'Today\'s high is thirty-five degrees.', 'Suhu tertinggi hari ini tiga puluh lima derajat.') },
        { kind: K.Listen, word: '度', options: ['度', '读书', '堵车'] },
        { kind: K.NewWord, word: '强烈', example: say(['今天', '的', '阳光', '很', '强烈', '，', '出门', '要', '戴', '帽子', '。'], 'The sunshine is very strong today, so wear a hat.', 'Sinar matahari hari ini sangat terik, pakailah topi.') },
        { kind: K.NewWord, word: '明显', example: say(['这', '几', '年', '，', '夏天', '明显', '比', '以前', '热', '了', '。'], 'These past few years, summers have clearly got hotter.', 'Beberapa tahun ini, musim panas jelas lebih panas dari dulu.') },
        { kind: K.ChooseMeaning, word: '明显', options: ['明显', '强烈', '持续'] },
        { kind: K.NewWord, word: '持续', example: say(['高温', '已经', '持续', '了', '一', '个', '星期', '。'], 'The heat has lasted a week already.', 'Suhu tinggi sudah berlangsung seminggu.') },
        { kind: K.NewWord, word: '导致', example: say(['大', '雾', '导致', '很', '多', '飞机', '不', '能', '按时', '起飞', '。'], 'The thick fog meant many planes could not take off on time.', 'Kabut tebal menyebabkan banyak pesawat tidak bisa berangkat tepat waktu.') },
        { kind: K.NewWord, word: '使得', example: say(['这', '场', '暴雨', '使得', '很', '多', '人', '回', '不', '了_liao', '家', '。'], 'The storm left many people unable to get home.', 'Hujan badai ini membuat banyak orang tidak bisa pulang.') },
        { kind: K.Listen, word: '使得', options: ['使得', '值得', '记得'] },
        { kind: K.NewWord, word: '因而', example: say(['这里', '雨水', '多', '，', '因而', '空气', '很', '湿', '。'], 'It rains a lot here, so the air is humid.', 'Di sini banyak hujan, karena itu udaranya lembap.') },
        { kind: K.NewWord, word: '冻', example: say(['北京', '冬天', '很', '冷', '，', '河', '水', '都', '冻', '上', '了', '。'], 'Beijing winters are so cold the rivers freeze.', 'Musim dingin di Beijing sangat dingin sampai sungai membeku.') },
        { kind: K.Contrast, words: ['导致', '使得'], note: { en: '导致 is followed by a result (usually bad) as a noun or clause: 导致堵车. 使得 means "make someone or something do or become", followed by a person or thing plus a verb or adjective: 使得大家很累.', id: '导致 diikuti hasil (biasanya buruk) berupa kata benda atau klausa: 导致堵车. 使得 berarti "membuat seseorang/sesuatu melakukan atau menjadi", diikuti orang/benda plus kata kerja atau sifat: 使得大家很累.' }, sentence: say(['大', '雨', '导致', '了', '严重', '的', '堵车', '。'], 'The heavy rain caused serious traffic jams.', 'Hujan deras menyebabkan kemacetan parah.') },
        { kind: K.Build, sentence: say(['高温', '天气', '持续', '了', '很', '久', '。'], 'The hot weather lasted a long time.', 'Cuaca panas berlangsung lama.'), distractors: ['冻', '因而'] },
        { kind: K.Build, sentence: say(['今天', '的', '阳光', '特别', '强烈', '。'], 'The sunshine is particularly strong today.', 'Sinar matahari hari ini sangat terik.'), distractors: ['明显', '度'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['北京', '现在', '多少', '度', '？'], 'What\'s the temperature in Beijing now?', 'Berapa derajat di Beijing sekarang?'), options: [say(['零下', '十', '度', '，', '水', '都', '冻', '上', '了', '。'], 'Minus ten. Even the water has frozen.', 'Minus sepuluh, airnya sampai membeku.'), say(['三', '点', '半', '，', '我', '在', '上课', '。'], 'Half past three, I\'m in class.', 'Setengah empat, aku sedang kuliah.'), say(['三', '块', '钱', '一', '斤', '。'], 'Three yuan a jin.', 'Tiga yuan per jin.')], answer: 0 },
        { kind: K.Match, words: ['晒', '升温', '持续', '冻'] },
      ],
    },
    {
      id: 'hsk5-u22-l4',
      title: { en: 'When nature gets rough', id: 'Saat alam mengamuk' },
      teaches: ['地震', '巨大', '可怕', '响声', '损失', '防', '应对', '不得了', '说不定', '此时', '止'],
      exercises: [
        { kind: K.NewWord, word: '地震', example: say(['印度尼西亚', '常常', '发生', '地震', '。'], 'Earthquakes often happen in Indonesia.', 'Gempa bumi sering terjadi di Indonesia.') },
        { kind: K.NewWord, word: '巨大', example: say(['那', '次', '地震', '导致', '了', '巨大', '的', '损失', '。'], 'That earthquake caused huge losses.', 'Gempa bumi itu menimbulkan kerugian besar.') },
        { kind: K.NewWord, word: '可怕', example: say(['那', '天', '晚上', '的', '大', '风', '真', '可怕', '。'], 'The strong wind that night was really frightening.', 'Angin kencang malam itu sungguh menakutkan.') },
        { kind: K.ChooseMeaning, word: '可怕', options: ['可怕', '巨大', '可爱'] },
        { kind: K.NewWord, word: '响声', example: say(['我们', '突然', '听', '到', '了', '一', '声', '巨大', '的', '响声', '。'], 'Suddenly we heard a huge bang.', 'Tiba-tiba kami mendengar bunyi keras.') },
        { kind: K.Listen, word: '响声', options: ['响声', '想法', '先生'] },
        { kind: K.NewWord, word: '损失', example: say(['这', '场', '暴雨', '让', '很', '多', '商店', '有', '了', '损失', '。'], 'This storm caused losses for many shops.', 'Hujan badai ini membuat banyak toko merugi.') },
        { kind: K.NewWord, word: '防', example: say(['雨', '季', '要', '做', '好', '防', '水', '工作', '。'], 'In the rainy season you need to waterproof well.', 'Pada musim hujan harus berjaga-jaga terhadap air.') },
        { kind: K.NewWord, word: '应对', example: say(['我们', '要', '学', '会', '应对', '坏', '天气', '。'], 'We need to learn how to deal with bad weather.', 'Kita harus belajar menghadapi cuaca buruk.') },
        { kind: K.ChooseMeaning, word: '应对', options: ['应对', '损失', '防'] },
        { kind: K.NewWord, word: '不得了', example: say(['不得了', '，', '楼', '下', '全', '是', '水', '了', '！'], 'Oh no, downstairs is all flooded!', 'Gawat, lantai bawah penuh air!') },
        { kind: K.NewWord, word: '说不定', example: say(['说不定', '明天', '还', '会', '下雨', '。'], 'It might rain again tomorrow.', 'Mungkin besok hujan lagi.') },
        { kind: K.NewWord, word: '此时', example: say(['此时', '，', '外面', '的', '雨', '越', '下', '越', '大', '。'], 'At this moment, the rain outside is getting heavier and heavier.', 'Saat ini, hujan di luar makin deras.') },
        { kind: K.NewWord, word: '止', example: say(['雨', '到', '了', '傍晚', '才', '止', '。'], 'The rain did not stop until dusk.', 'Hujan baru berhenti menjelang senja.') },
        { kind: K.Listen, word: '止', options: ['止', '知道', '只是'] },
        { kind: K.Collocate, pairs: [['巨大', '损失'], ['应对', '地震'], ['可怕', '响声']] },
        { kind: K.Build, sentence: say(['说不定', '这', '场', '雨', '会', '持续', '一', '整', '天', '。'], 'This rain may well last all day.', 'Mungkin hujan ini akan berlangsung seharian.'), distractors: ['此时', '防'] },
        { kind: K.Build, sentence: say(['我们', '要', '学', '会', '应对', '地震', '。'], 'We need to learn how to deal with earthquakes.', 'Kita harus belajar menghadapi gempa bumi.'), distractors: ['巨大', '止'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '听', '到', '外面', '的', '响声', '了', '吗', '？'], 'Did you hear that noise outside?', 'Kamu dengar bunyi di luar?'), options: [say(['听', '到', '了', '，', '是', '我', '妈妈', '做', '的', '。'], 'Yes, my mum made it.', 'Dengar, ibuku yang membuatnya.'), say(['我', '明天', '去', '上班', '。'], 'I\'m going to work tomorrow.', 'Besok aku masuk kerja.'), say(['听', '到', '了', '，', '好像', '是', '一', '棵', '大', '树', '倒', '了', '。'], 'Yes, it sounded like a big tree fell.', 'Dengar, sepertinya sebatang pohon besar tumbang.')], answer: 2 },
        { kind: K.Match, words: ['地震', '说不定', '此时', '损失'] },
      ],
    },
    {
      id: 'hsk5-u22-l5',
      title: { en: 'Reading: Jakarta\'s afternoon storms', id: 'Membaca: hujan badai sore di Jakarta' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: COLUMN },
        { kind: K.Grammar, card: { title: { en: '〔五级 386〕 Verb/adjective + 得 + a clause', id: '〔五级 386〕 Kata kerja/sifat + 得 + klausa' }, pattern: '动词 / 形容词 + 得 + 主语 + 谓语', rule: { en: 'After 得 you can put a whole little sentence (subject + predicate) to show how far something goes: 雨下得街上的人都躲了起来 "it rained so hard that everyone in the street took shelter". The clause tells the result or degree.', id: 'Setelah 得 bisa diletakkan satu kalimat kecil (subjek + predikat) untuk menunjukkan sejauh mana sesuatu terjadi: 雨下得街上的人都躲了起来 "hujannya begitu deras sampai semua orang di jalan berteduh". Klausa itu menyatakan hasil atau tingkat.' }, examples: [say(['雨', '下', '得', '街', '上', '的', '人', '都', '找', '地方', '躲', '了', '起来', '。'], 'It rained so hard that everyone in the street found somewhere to shelter.', 'Hujannya begitu deras sampai semua orang di jalan mencari tempat berteduh.'), say(['太阳', '晒', '得', '人', '眼睛', '都', '疼', '了', '。'], 'The sun is so strong your eyes hurt.', 'Matahari begitu terik sampai mata terasa sakit.'), say(['天气', '热', '得', '大家', '都', '待', '在', '家', '里', '。'], 'It is so hot that everyone stays at home.', 'Cuacanya panas sekali sampai semua orang diam di rumah.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 387〕 Verb/adjective + 得 + a set phrase', id: '〔五级 387〕 Kata kerja/sifat + 得 + frasa tetap' }, pattern: '动词 / 形容词 + 得 + 固定短语', rule: { en: '得 can also be followed by a fixed four-character phrase that paints a vivid picture: 跑得满头大汗 "ran till the sweat poured", 累得上气不接下气 "so tired he was gasping". Learn these phrases as whole units.', id: '得 juga bisa diikuti frasa tetap empat karakter yang memberi gambaran hidup: 跑得满头大汗 "berlari sampai bercucuran keringat", 累得上气不接下气 "lelah sampai terengah-engah". Hafalkan frasa ini sebagai satu kesatuan.' }, examples: [say(['他', '跑', '得', '满', '头', '大', '汗', '，', '终于', '在', '下雨', '前', '到', '了', '家', '。'], 'He ran till he was dripping with sweat and got home just before the rain.', 'Dia berlari sampai bercucuran keringat dan akhirnya tiba di rumah sebelum hujan.'), say(['她', '爬', '到', '山', '上', '，', '累', '得', '上', '气', '不', '接', '下', '气', '。'], 'She climbed the hill and was so tired she was gasping for breath.', 'Dia mendaki bukit sampai terengah-engah karena lelah.'), say(['听', '到', '巨大', '的', '响声', '，', '孩子', '害怕', '得', '一', '动', '不', '动', '。'], 'Hearing the huge bang, the child was too scared to move a muscle.', 'Mendengar bunyi keras itu, anak itu begitu takut sampai tak bergerak sedikit pun.')] } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['早上', '的', '天气', '怎么样', '？'], 'What is the weather like in the morning?', 'Bagaimana cuaca pagi hari?'), options: [say(['下', '着', '大', '雨'], 'Pouring with rain', 'Hujan deras'), say(['天空', '很', '蓝', '，', '太阳', '很', '强烈'], 'Blue sky and strong sun', 'Langit biru, matahari terik'), say(['有', '大', '雾'], 'Thick fog', 'Kabut tebal'), say(['很', '冷'], 'Very cold', 'Sangat dingin')], answer: 1 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['天上', '的', '云', '是', '怎么', '形成', '的', '？'], 'How do the clouds form?', 'Bagaimana awan terbentuk?'), options: [say(['热', '空气', '往', '上', '走'], 'Hot air rises', 'Udara panas naik'), say(['风', '从', '海', '上', '刮', '过来'], 'Wind blows in from the sea', 'Angin bertiup dari laut'), say(['地面', '冻', '上', '了'], 'The ground freezes', 'Tanah membeku'), say(['下午', '太阳', '更', '强烈'], 'The sun is stronger in the afternoon', 'Matahari lebih terik sore hari')], answer: 0 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['暴雨', '一般', '持续', '多', '长', '时间', '？'], 'How long does a storm usually last?', 'Biasanya berapa lama hujan badai berlangsung?'), options: [say(['一', '整', '天'], 'All day', 'Seharian'), say(['半', '个', '小时'], 'Half an hour', 'Setengah jam'), say(['一', '个', '星期'], 'A week', 'Seminggu'), say(['一', '两', '个', '小时'], 'An hour or two', 'Satu dua jam')], answer: 3 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['作者', '为什么', '说', '暴雨', '不', '那么', '可怕', '？'], 'Why does the writer say storms are not so frightening?', 'Mengapa penulis bilang hujan badai tidak begitu menakutkan?'), options: [say(['因为', '暴雨', '很', '少', '发生'], 'Because storms are rare', 'Karena hujan badai jarang terjadi'), say(['因为', '雨水', '对', '身体', '好'], 'Because rain is good for you', 'Karena air hujan baik untuk tubuh'), say(['因为', '了解', '了', '它', '的', '规律'], 'Because we understand its pattern', 'Karena kita memahami polanya'), say(['因为', '暴雨', '不', '会', '导致', '路上', '有', '水'], 'Because storms don\'t flood roads', 'Karena hujan badai tidak membuat genangan')], answer: 2 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['下午', '三', '四', '点', '，', '天', '突然', '暗', '了', '，', '接着', '下', '起', '了', '暴雨', '。'], 'Around three or four, the sky suddenly darkened and then a storm began.', 'Sekitar pukul tiga atau empat, langit tiba-tiba gelap lalu turun hujan badai.'), say(['暴雨', '一般', '持续', '一', '两', '个', '小时', '，', '到', '了', '傍晚', '就', '止', '了', '。'], 'A storm usually lasts an hour or two and stops by dusk.', 'Hujan badai biasanya berlangsung satu dua jam dan berhenti menjelang senja.')], gaps: [{ line: 0, index: 7, options: ['暗', '湿', '滑', '冻'] }, { line: 0, index: 14, options: ['暴雨', '雾', '地震', '现象'] }, { line: 1, index: 2, options: ['持续', '形成', '导致', '应对'] }, { line: 1, index: 10, options: ['傍晚', '此时', '天上', '地面'] }] },
      ],
    },
    {
      id: 'hsk5-u22-l6',
      title: { en: 'Listening: weather on a video call', id: 'Mendengar: cuaca lewat panggilan video' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['丽娜', '那边', '为什么', '很', '黑', '？'], 'Why is it dark where Rina is?', 'Mengapa di tempat Rina gelap?'), options: [say(['已经', '是', '晚上', '了'], 'It\'s already night', 'Sudah malam'), say(['外面', '在', '下', '暴雨'], 'It\'s pouring outside', 'Di luar hujan badai'), say(['她', '没有', '开', '灯'], 'She hasn\'t turned on the light', 'Dia tidak menyalakan lampu'), say(['外面', '有', '大', '雾'], 'There\'s thick fog', 'Di luar kabut tebal')], answer: 1 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['北京', '今天', '的', '天气', '怎么样', '？'], 'What\'s Beijing\'s weather today?', 'Bagaimana cuaca Beijing hari ini?'), options: [say(['很', '冷', '，', '还', '有', '大', '雾'], 'Very cold, with thick fog', 'Sangat dingin dan berkabut tebal'), say(['很', '热', '，', '太阳', '很', '强烈'], 'Very hot with strong sun', 'Sangat panas, matahari terik'), say(['下', '着', '暴雨'], 'Pouring with rain', 'Hujan badai'), say(['不', '冷', '不', '热'], 'Neither hot nor cold', 'Tidak panas tidak dingin')], answer: 0 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['丽娜', '的', '衣服', '为什么', '没有', '湿', '？'], 'Why didn\'t Rina\'s clothes get wet?', 'Mengapa baju Rina tidak basah?'), options: [say(['她', '带', '了', '伞'], 'She had an umbrella', 'Dia bawa payung'), say(['她', '在', '家', '里'], 'She was at home', 'Dia di rumah'), say(['她', '先', '躲', '进', '了', '咖啡', '店'], 'She ducked into a café first', 'Dia sudah masuk ke kafe lebih dulu'), say(['雨', '已经', '止', '了'], 'The rain had stopped', 'Hujannya sudah berhenti')], answer: 2 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['早上', '，', '太阳', '晒', '得', '地面', '很', '快', '升温', '。'], 'In the morning the sun quickly heats the ground.', 'Pagi hari matahari cepat memanaskan tanah.'), say(['热', '空气', '往', '上', '走', '，', '在', '天上', '形成', '了', '云', '。'], 'Hot air rises and forms clouds in the sky.', 'Udara panas naik dan membentuk awan di langit.'), say(['下午', '，', '天', '突然', '暗', '了', '下来', '。'], 'In the afternoon the sky suddenly darkens.', 'Sore hari langit tiba-tiba gelap.'), say(['一', '阵', '大', '风', '以后', '，', '暴雨', '开始', '了', '。'], 'After a gust of wind, the storm begins.', 'Setelah angin kencang, hujan badai dimulai.'), say(['到', '了', '傍晚', '，', '雨', '就', '止', '了', '。'], 'By dusk the rain stops.', 'Menjelang senja hujan berhenti.')], hint: { en: 'Put the steps of an afternoon storm in order.', id: 'Urutkan tahap-tahap hujan badai sore hari.' } },
        { kind: K.Speak, sentence: say(['雨', '下', '得', '我', '连', '对面', '的', '楼', '都', '看', '不', '清楚', '了', '。'], 'The rain is so heavy I can\'t even see the building opposite.', 'Hujannya begitu deras sampai gedung di seberang pun tidak kelihatan.') },
      ],
    },
    {
      id: 'hsk5-u22-l7',
      title: { en: 'Writing: a day of strange weather', id: 'Menulis: hari dengan cuaca aneh' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['上', '个', '星期', '五', '，', '雅加达', '下', '了', '一', '场', '很', '大', '的', '暴雨', '。'], 'Last Friday Jakarta had a huge storm.', 'Jumat lalu Jakarta dilanda hujan badai besar.'), say(['那', '天', '早上', '天空', '很', '蓝', '，', '谁', '也', '没有', '想', '到', '会', '下雨', '。'], 'That morning the sky was blue, and nobody expected rain.', 'Pagi itu langit biru, tak ada yang menyangka akan hujan.'), say(['下午', '三', '点', '，', '天', '突然', '黑', '了', '。'], 'At three in the afternoon the sky suddenly went black.', 'Pukul tiga sore langit tiba-tiba gelap.'), say(['雨', '下', '得', '很', '多', '路上', '都', '是', '水', '，', '车', '也', '走', '不', '了_liao', '了', '。'], 'It rained so hard the roads flooded and cars could not move.', 'Hujannya begitu deras sampai banyak jalan tergenang dan mobil tidak bisa jalan.'), say(['我', '在', '公司', '等到', '晚上', '八', '点', '才', '回', '家', '。'], 'I waited at the office until eight before going home.', 'Aku menunggu di kantor sampai pukul delapan baru pulang.'), say(['从', '那', '以后', '，', '我', '每', '天', '都', '看', '天气', '预报', '。'], 'Since then I check the forecast every day.', 'Sejak itu aku melihat ramalan cuaca setiap hari.')], removed: [1, 3], extra: [say(['北京', '的', '冬天', '常常', '有', '大', '雾', '。'], 'Beijing winters often have thick fog.', 'Musim dingin Beijing sering berkabut tebal.')] },
        { kind: K.Retell, passage: WALK, keywords: ['傍晚', '暗', '暴雨', '躲', '湿'] },
        { kind: K.Compose, word: '说不定', model: say(['天空', '是', '灰色', '的', '，', '说不定', '一会儿', '要', '下雨', '。'], 'The sky is grey; it might rain in a while.', 'Langit abu-abu, mungkin sebentar lagi hujan.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Describe a day of extreme weather you remember (a storm, great heat, fog or cold). What happened, how did it affect people, and what did you learn? Write at least 100 characters.', id: 'Ceritakan satu hari dengan cuaca ekstrem yang kamu ingat (badai, panas terik, kabut atau dingin). Apa yang terjadi, bagaimana pengaruhnya pada orang, dan apa yang kamu pelajari? Tulis minimal 100 karakter.' }, minChars: 100, targets: ['暴雨', '导致', '预报'], checklist: [{ en: 'I said when it happened and what the weather was like.', id: 'Aku menyebutkan kapan terjadi dan seperti apa cuacanya.' }, { en: 'I described how it affected people (导致, 使得…).', id: 'Aku menjelaskan pengaruhnya pada orang (导致, 使得…).' }, { en: 'I used 得 + a clause to show degree.', id: 'Aku memakai 得 + klausa untuk menunjukkan tingkat.' }, { en: 'I said what I learned or do differently now.', id: 'Aku menyebutkan apa yang kupelajari atau lakukan berbeda sekarang.' }], model: [say(['去年', '雨水', '特别', '多', '的', '时候', '，', '我', '遇到', '了', '一', '场', '可怕', '的', '暴雨', '。'], 'Last year in the very rainy season, I was caught in a frightening storm.', 'Tahun lalu saat musim hujan, aku mengalami hujan badai yang menakutkan.'), say(['那', '天', '早上', '太阳', '很', '好', '，', '我', '没有', '看', '天气', '预报', '就', '出门', '了', '。'], 'That morning was sunny, and I went out without checking the forecast.', 'Pagi itu cerah, aku keluar tanpa melihat ramalan cuaca.'), say(['下午', '，', '天', '突然', '暗', '了', '，', '雨', '下', '得', '我', '连', '路', '都', '看', '不', '清楚', '了', '。'], 'In the afternoon the sky suddenly darkened and the rain was so heavy I could not see the road.', 'Sore harinya langit tiba-tiba gelap dan hujan begitu deras sampai aku tidak bisa melihat jalan.'), say(['大量', '的', '雨水', '导致', '很', '多', '路上', '都', '是', '水', '，', '公共', '汽车', '也', '停', '了', '。'], 'All that rain flooded many places and the buses stopped too.', 'Air hujan yang banyak menyebabkan banyak tempat tergenang, bus juga berhenti.'), say(['我', '在', '一', '家', '商店', '里', '躲', '了', '两', '个', '小时', '，', '到', '了', '傍晚', '雨', '才', '止', '。'], 'I sheltered in a shop for two hours and the rain only stopped at dusk.', 'Aku berteduh di sebuah toko selama dua jam, hujan baru berhenti menjelang senja.'), say(['回', '到', '家', '的', '时候', '，', '我', '的', '衣服', '全', '湿', '了', '。'], 'By the time I got home my clothes were soaked.', 'Saat sampai di rumah, bajuku basah semua.'), say(['从', '那', '以后', '，', '我', '出门', '前', '一定', '会', '先', '看', '看', '天气', '预报', '。'], 'Since then I always check the forecast before going out.', 'Sejak itu aku selalu melihat ramalan cuaca sebelum keluar.')] },
      ],
    },
    {
      id: 'hsk5-u22-l8',
      title: { en: 'Review: rain and sky', id: 'Ulasan: hujan dan langit' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '规律', options: ['规律', '现象', '损失'] },
        { kind: K.Listen, word: '暴雨', options: ['暴雨', '报名', '报纸'] },
        { kind: K.Collocate, pairs: [['看', '预报'], ['形成', '规律'], ['躲', '雨'], ['晒', '太阳']] },
        { kind: K.Contrast, words: ['导致', '使得'], note: { en: '导致 is followed by a result (usually bad) as a noun or clause: 导致堵车. 使得 means "make someone or something do or become", followed by a person or thing plus a verb or adjective: 使得大家很累.', id: '导致 diikuti hasil (biasanya buruk) berupa kata benda atau klausa: 导致堵车. 使得 berarti "membuat seseorang/sesuatu melakukan atau menjadi", diikuti orang/benda plus kata kerja atau sifat: 使得大家很累.' }, sentence: say(['大', '雾', '使得', '很', '多', '人', '上班', '迟到', '了', '。'], 'The thick fog made many people late for work.', 'Kabut tebal membuat banyak orang terlambat masuk kerja.') },
        { kind: K.Compose, word: '持续', model: say(['这', '场', '暴雨', '持续', '了', '三', '个', '小时', '。'], 'This storm lasted three hours.', 'Hujan badai ini berlangsung tiga jam.'), minChars: 8 },
        { kind: K.Build, sentence: say(['太阳', '晒', '得', '大家', '都', '不', '想', '出门', '。'], 'The sun is so strong that nobody wants to go out.', 'Matahari begitu terik sampai semua orang tidak mau keluar.'), distractors: ['雾', '冻'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['雨', '什么', '时候', '能', '止', '？'], 'When will the rain stop?', 'Kapan hujannya berhenti?'), options: [say(['我', '去', '过', '很', '多', '次', '。'], 'I\'ve been many times.', 'Aku sudah sering ke sana.'), say(['预报', '说', '傍晚', '就', '止', '了', '。'], 'The forecast says it will stop by dusk.', 'Ramalan bilang menjelang senja akan berhenti.'), say(['我', '很', '喜欢', '吃', '西瓜', '。'], 'I love watermelon.', 'Aku suka sekali semangka.')], answer: 1 },
        { kind: K.Match, words: ['明显', '强烈', '巨大', '可怕'] },
        { kind: K.Listen, word: '现象', options: ['现象', '现在', '先生'] },
        { kind: K.Match, words: ['躲', '滑', '防', '止'] },
      ],
    },
  ],
};
