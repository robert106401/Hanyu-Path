import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** COLUMN is Rina's science column on sleep, the unit's main reading text. */
const COLUMN: Passage = {
  title: { en: 'What does the brain do while we sleep?', id: 'Apa yang dilakukan otak saat kita tidur?' },
  lines: [
    { sentence: say(['很', '多', '人', '以为', '，', '人', '睡', '着_zhao2', '以后', '，', '大脑', '也', '就', '休息', '了', '。'], 'Many people think that once we fall asleep, the brain rests too.', 'Banyak orang mengira setelah kita tertidur, otak pun beristirahat.') },
    { sentence: say(['其实', '，', '这个', '常识', '是', '不', '对', '的', '。'], 'In fact, this piece of common knowledge is wrong.', 'Sebenarnya, anggapan umum ini keliru.') },
    { sentence: say(['科学', '家', '观察', '发现', '，', '人', '在', '睡觉', '的', '时候', '，', '大脑', '还', '在', '忙', '着', '工作', '。'], 'Scientists have observed that while we sleep, the brain is still busy working.', 'Para ilmuwan mengamati bahwa saat kita tidur, otak masih sibuk bekerja.') },
    { sentence: say(['它', '会', '把', '白天', '学', '到', '的', '东西', '整理', '一', '遍', '，', '把', '重要', '的', '留下', '来', '，', '把', '没有', '用', '的', '去', '掉', '。'], 'It sorts through what we learned in the day, keeps what is important and clears out what is not.', 'Otak merapikan apa yang dipelajari siang hari, menyimpan yang penting dan membuang yang tidak berguna.') },
    { sentence: say(['这个', '过程', '有点儿', '类似', '我们', '整理', '房间', '。'], 'The process is a bit like tidying a room.', 'Prosesnya agak mirip dengan merapikan kamar.') },
    { sentence: say(['大脑', '的', '重量', '只_zhi', '有', '人体', '的', '百', '分', '之', '二', '左右', '，', '却', '要', '用', '掉', '人体', '五', '分', '之', '一', '的', '热量', '。'], 'The brain is only about two per cent of body weight, yet it uses a fifth of the body’s energy.', 'Otak hanya sekitar dua persen berat tubuh, tetapi memakai seperlima energi tubuh.') },
    { sentence: say(['睡觉', '的', '时候', '，', '人', '的', '呼吸', '变', '慢', '了', '，', '可是', '大脑', '并', '没有', '停', '下来', '。'], 'When we sleep, our breathing slows, but the brain does not stop.', 'Saat tidur, napas kita melambat, tetapi otak tidak berhenti.') },
    { sentence: say(['有', '一', '个', '研究', '，', '让', '学生', '们', '晚上', '学习', '，', '第', '二', '天', '早上', '再', '考试', '。'], 'In one study students studied in the evening and took a test the next morning.', 'Dalam satu penelitian, para siswa belajar malam hari lalu ujian keesokan paginya.') },
    { sentence: say(['睡', '得', '好', '的', '学生', '记得', '的', '东西', '明显', '比', '睡', '得', '少', '的', '学生', '多', '。'], 'Students who slept well remembered clearly more than those who slept little.', 'Siswa yang tidur nyenyak mengingat jauh lebih banyak daripada yang kurang tidur.') },
    { sentence: say(['可见', '，', '睡觉', '不', '是', '浪费', '时间', '，', '它', '也', '是', '学习', '的', '一', '部分', '。'], 'So sleep is not a waste of time; it is part of learning too.', 'Jelaslah, tidur bukan buang waktu; tidur juga bagian dari belajar.') },
    { sentence: say(['有的', '人', '复习', '到', '很', '晚', '不', '睡觉', '，', '第', '二', '天', '考试', '的', '时候', '什么', '都', '想', '不', '起来', '。'], 'Some people revise late into the night and then cannot remember anything in the exam.', 'Ada orang yang belajar sampai larut malam, lalu saat ujian tidak ingat apa-apa.') },
    { sentence: say(['所以', '，', '想', '学', '得', '好', '，', '先', '要', '睡', '得', '好', '。'], 'So if you want to learn well, first sleep well.', 'Jadi, kalau mau belajar dengan baik, tidurlah dengan baik dulu.') },
  ],
};

/** SCIENCE is Rina helping Teacher Wang run a measuring game at a children's science day, the unit's listening dialogue. */
const SCIENCE: Passage = {
  title: { en: 'Science day', id: 'Hari sains' },
  lines: [
    { speaker: Character.Wang, sentence: say(['丽娜', '，', '今天', '的', '活动', '是', '让', '孩子', '们', '自己', '测', '东西', '。'], 'Rina, today\'s activity is getting the children to measure things themselves.', 'Rina, kegiatan hari ini adalah membuat anak-anak mengukur benda sendiri.') },
    { speaker: Character.Rina, sentence: say(['测', '什么', '呢', '？', '长度', '还是', '重量', '？'], 'Measure what? Length or weight?', 'Mengukur apa? Panjang atau berat?') },
    { speaker: Character.Wang, sentence: say(['都', '有', '。', '先', '测', '桌子', '的', '长度', '和', '宽度', '，', '再', '测', '一', '本', '书', '的', '厚度', '。'], 'Both. First the length and width of a table, then the thickness of a book.', 'Dua-duanya. Pertama panjang dan lebar meja, lalu ketebalan sebuah buku.') },
    { speaker: Character.Rina, sentence: say(['那', '用', '厘米', '还是', '用', '米', '？'], 'In centimetres or metres?', 'Pakai sentimeter atau meter?') },
    { speaker: Character.Wang, sentence: say(['用', '厘米', '。', '测', '完', '以后', '，', '让', '他们', '自己', '计算', '一下', '。'], 'Centimetres. After measuring, let them work it out themselves.', 'Sentimeter. Setelah mengukur, biar mereka menghitung sendiri.') },
    { speaker: Character.Rina, sentence: say(['孩子', '们', '都', '很', '好奇', '，', '问题', '一定', '很', '多', '。'], 'The children are so curious, they will have lots of questions.', 'Anak-anak sangat ingin tahu, pasti banyak pertanyaan.') },
    { speaker: Character.Wang, sentence: say(['是', '啊', '，', '刚才', '有', '个', '孩子', '问', '我', '，', '为什么', '球', '是', '圆', '的', '。'], 'Yes, a child just asked me why balls are round.', 'Iya, tadi ada anak yang bertanya mengapa bola itu bulat.') },
    { speaker: Character.Rina, sentence: say(['您', '怎么', '回答', '的', '？'], 'How did you answer?', 'Bagaimana Anda menjawab?') },
    { speaker: Character.Wang, sentence: say(['我', '让', '他', '自己', '观察', '，', '圆', '的', '东西', '和', '别的', '形状', '的', '东西', '，', '哪个', '更', '容易', '动', '起来', '。'], 'I had him observe for himself which moves more easily, round things or things of other shapes.', 'Aku menyuruhnya mengamati sendiri, benda bulat atau benda berbentuk lain, mana yang lebih mudah bergerak.') },
  ],
};

/** CANDLE is the short story learners retell aloud. */
const CANDLE: Passage = {
  title: { en: 'A small experiment', id: 'Eksperimen kecil' },
  lines: [
    { sentence: say(['王', '老师', '在', '桌子', '上', '放', '了', '一', '个', '点', '着_zhao2', '的', '灯', '。'], 'Teacher Wang put a lit lamp on the table.', 'Guru Wang menaruh lampu yang menyala di atas meja.') },
    { sentence: say(['他', '拿', '起', '一', '个', '玻璃', '杯', '，', '放', '在', '了', '灯', '上', '。'], 'He picked up a glass and put it over the lamp.', 'Dia mengambil gelas kaca dan menaruhnya di atas lampu.') },
    { sentence: say(['过', '了', '一会儿', '，', '火', '慢', '慢', '小', '了', '，', '最后', '不', '烧', '了', '。'], 'After a while the flame got smaller and finally stopped burning.', 'Sesaat kemudian api mengecil dan akhirnya padam.') },
    { sentence: say(['孩子', '们', '很', '好奇', '，', '问', '这', '是', '为什么', '。'], 'The children were curious and asked why.', 'Anak-anak penasaran dan bertanya mengapa.') },
    { sentence: say(['王', '老师', '说', '，', '燃烧', '需要', '空气', '，', '杯子', '里', '的', '空气', '用', '完', '了', '。'], 'Teacher Wang said burning needs air, and the air in the glass had run out.', 'Guru Wang berkata pembakaran butuh udara, dan udara di gelas sudah habis.') },
  ],
};

/**
 * HSK5_UNIT27 is the popular-science unit: Rina's column explains what the
 * brain does while we sleep, and she helps Teacher Wang run a measuring game at a
 * children's science day. Uses 2025 levels 1–4, HSK 5 unit 1 and units 22–27's
 * level-5 words only.
 * Grammar: 〔五级 392〕 连动句（因果、转折、条件） and 〔五级 390〕 把+宾语+一+动词. All text is original.
 */
export const HSK5_UNIT27: Unit = {
  id: 'hsk5-u27',
  level: 5,
  title: { en: 'Everyday science', id: 'Sains sehari-hari' },
  scene: { en: 'Rina writes a science column on what the brain does in sleep and helps at a children’s science day', id: 'Rina menulis kolom sains tentang kerja otak saat tidur dan membantu di hari sains anak-anak' },
  goal: {
    en: 'I can talk about everyday science: the body, materials and measurement.',
    id: 'Saya bisa membicarakan sains sehari-hari: tubuh, bahan, dan pengukuran.',
  },
  emblem: '大脑',
  lessons: [
    {
      id: 'hsk5-u27-l1',
      title: { en: 'Body and brain', id: 'Tubuh dan otak' },
      teaches: ['大脑', '人体', '呼吸', '消化', '吸收', '热量', '反应', '人类', '好奇', '观察'],
      exercises: [
        { kind: K.NewWord, word: '大脑', example: say(['大脑', '是', '人体', '最', '重要', '的', '部分', '之', '一', '。'], 'The brain is one of the most important parts of the body.', 'Otak adalah salah satu bagian terpenting tubuh.') },
        { kind: K.NewWord, word: '人体', example: say(['人体', '里', '有', '很', '多', '水', '。'], 'There is a lot of water in the human body.', 'Di dalam tubuh manusia ada banyak air.') },
        { kind: K.NewWord, word: '呼吸', example: say(['睡觉', '的', '时候', '，', '呼吸', '会', '变', '慢', '。'], 'Breathing slows down during sleep.', 'Saat tidur, napas melambat.') },
        { kind: K.ChooseMeaning, word: '呼吸', options: ['呼吸', '消化', '吸收'] },
        { kind: K.NewWord, word: '消化', example: say(['吃', '得', '太', '快', '不', '容易', '消化', '。'], 'Eating too fast makes food hard to digest.', 'Makan terlalu cepat membuat makanan sulit dicerna.') },
        { kind: K.NewWord, word: '吸收', example: say(['植物', '从', '土', '里', '吸收', '水分', '。'], 'Plants absorb water from the soil.', 'Tumbuhan menyerap air dari tanah.') },
        { kind: K.Listen, word: '吸收', options: ['吸收', '休息', '西瓜'] },
        { kind: K.NewWord, word: '热量', example: say(['这', '种', '饮料', '的', '热量', '很', '高', '。'], 'This drink is very high in calories.', 'Minuman ini tinggi kalori.') },
        { kind: K.NewWord, word: '反应', example: say(['听', '到', '这个', '消息', '，', '他', '没有', '什么', '反应', '。'], 'He had no reaction to the news.', 'Mendengar kabar itu, dia tidak bereaksi apa-apa.') },
        { kind: K.NewWord, word: '人类', example: say(['人类', '已经', '在', '地球', '上', '生活', '了', '很', '久', '。'], 'Humans have lived on Earth for a long time.', 'Manusia sudah lama hidup di Bumi.') },
        { kind: K.NewWord, word: '好奇', example: say(['孩子', '们', '对', '什么', '都', '很', '好奇', '。'], 'Children are curious about everything.', 'Anak-anak ingin tahu tentang segala hal.') },
        { kind: K.Listen, word: '好奇', options: ['好奇', '号码', '好吃'] },
        { kind: K.NewWord, word: '观察', example: say(['他', '每', '天', '观察', '花园', '里', '的', '鸟', '。'], 'He watches the birds in the garden every day.', 'Setiap hari dia mengamati burung di taman.') },
        { kind: K.Contrast, words: ['消化', '吸收'], note: { en: '消化 is breaking food down in the stomach: 不容易消化. 吸收 is taking something in, like water or knowledge: 吸收水分, 吸收知识.', id: '消化 adalah mencerna makanan di perut: 不容易消化. 吸收 adalah menyerap sesuatu, seperti air atau pengetahuan: 吸收水分, 吸收知识.' }, sentence: say(['晚上', '吃', '太', '多', '不', '好', '消化', '。'], 'Eating too much at night is hard to digest.', 'Makan terlalu banyak malam hari sulit dicerna.') },
        { kind: K.Build, sentence: say(['孩子', '们', '对', '大脑', '很', '好奇', '。'], 'The children are curious about the brain.', 'Anak-anak ingin tahu tentang otak.'), distractors: ['呼吸', '热量'] },
        { kind: K.Build, sentence: say(['我们', '要', '仔细', '观察', '他', '的', '反应', '。'], 'We need to watch his reaction carefully.', 'Kita harus mengamati reaksinya dengan teliti.'), distractors: ['人类', '消化'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '为什么', '不', '吃', '了', '？'], 'Why have you stopped eating?', 'Kenapa kamu berhenti makan?'), options: [say(['这个', '菜', '热量', '太', '高', '了', '。'], 'This dish has too many calories.', 'Masakan ini terlalu tinggi kalori.'), say(['我', '是', '坐', '地铁', '来', '的', '。'], 'I came by metro.', 'Aku datang naik kereta.'), say(['他', '明天', '去', '北京', '。'], 'He\'s going to Beijing tomorrow.', 'Besok dia ke Beijing.')], answer: 0 },
        { kind: K.Match, words: ['大脑', '呼吸', '热量', '观察'] },
      ],
    },
    {
      id: 'hsk5-u27-l2',
      title: { en: 'What things are made of', id: 'Terbuat dari apa' },
      teaches: ['物质', '成分', '含', '含有', '燃烧', '烧', '性质', '特征', '来源', '结构'],
      exercises: [
        { kind: K.NewWord, word: '物质', example: say(['水', '是', '一', '种', '很', '重要', '的', '物质', '。'], 'Water is a very important substance.', 'Air adalah zat yang sangat penting.') },
        { kind: K.NewWord, word: '成分', example: say(['这', '种', '药', '的', '主要', '成分', '是', '什么', '？'], 'What is the main ingredient of this medicine?', 'Apa kandungan utama obat ini?') },
        { kind: K.NewWord, word: '含', example: say(['这', '种', '水果', '含', '很', '多', '水分', '。'], 'This fruit contains a lot of water.', 'Buah ini mengandung banyak air.') },
        { kind: K.NewWord, word: '含有', example: say(['牛奶', '含有', '很', '多', '对', '身体', '好', '的', '物质', '。'], 'Milk contains many substances that are good for you.', 'Susu mengandung banyak zat yang baik bagi tubuh.') },
        { kind: K.ChooseMeaning, word: '成分', options: ['成分', '结构', '来源'] },
        { kind: K.NewWord, word: '燃烧', example: say(['燃烧', '需要', '空气', '。'], 'Burning needs air.', 'Pembakaran butuh udara.') },
        { kind: K.NewWord, word: '烧', example: say(['小心', '，', '别', '烧', '了', '手', '。'], 'Careful, don\'t burn your hand.', 'Hati-hati, jangan sampai tanganmu terbakar.') },
        { kind: K.Listen, word: '烧', options: ['烧', '少', '小'] },
        { kind: K.NewWord, word: '性质', example: say(['这', '两', '种', '物质', '的', '性质', '不', '一样', '。'], 'These two substances have different properties.', 'Sifat kedua zat ini berbeda.') },
        { kind: K.NewWord, word: '特征', example: say(['大象', '最', '大', '的', '特征', '是', '鼻子', '很', '长', '。'], 'The elephant\'s most striking feature is its long trunk.', 'Ciri paling khas gajah adalah belalainya yang panjang.') },
        { kind: K.NewWord, word: '来源', example: say(['太阳', '是', '地球', '热量', '的', '主要', '来源', '。'], 'The sun is the Earth\'s main source of heat.', 'Matahari adalah sumber panas utama Bumi.') },
        { kind: K.NewWord, word: '结构', example: say(['这', '座', '建筑', '的', '结构', '很', '特别', '。'], 'The structure of this building is unusual.', 'Struktur bangunan ini sangat khas.') },
        { kind: K.Listen, word: '结构', options: ['结构', '解决', '节目'] },
        { kind: K.Contrast, words: ['性质', '特征'], note: { en: '性质 is what something basically is or how it behaves: 物质的性质. 特征 is a feature that makes something easy to recognise: 大象的特征.', id: '性质 adalah sifat dasar sesuatu atau bagaimana ia bereaksi: 物质的性质. 特征 adalah ciri yang membuat sesuatu mudah dikenali: 大象的特征.' }, sentence: say(['水', '和', '冰', '的', '性质', '不', '一样', '。'], 'Water and ice have different properties.', 'Air dan es punya sifat berbeda.') },
        { kind: K.Build, sentence: say(['这', '种', '食物', '含有', '很', '多', '热量', '。'], 'This food contains lots of calories.', 'Makanan ini mengandung banyak kalori.'), distractors: ['烧', '结构'] },
        { kind: K.Build, sentence: say(['太阳', '是', '热量', '的', '主要', '来源', '。'], 'The sun is the main source of heat.', 'Matahari adalah sumber panas utama.'), distractors: ['性质', '成分'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['这个', '饮料', '里', '含', '什么', '？'], 'What is in this drink?', 'Minuman ini mengandung apa?'), options: [say(['我', '已经', '喝', '了', '两', '杯', '了', '。'], 'I\'ve already had two glasses.', 'Aku sudah minum dua gelas.'), say(['主要', '成分', '是', '水', '和', '水果', '。'], 'Mainly water and fruit.', 'Kandungan utamanya air dan buah.'), say(['在', '超市', '买', '的', '。'], 'Bought at the supermarket.', 'Dibeli di supermarket.')], answer: 1 },
        { kind: K.Match, words: ['物质', '燃烧', '特征', '来源'] },
      ],
    },
    {
      id: 'hsk5-u27-l3',
      title: { en: 'Measuring things', id: 'Mengukur benda' },
      teaches: ['测', '长度', '宽度', '高度', '厚度', '重量', '厘米', '计算', '形状', '圆'],
      exercises: [
        { kind: K.NewWord, word: '测', example: say(['我们', '来', '测', '一下', '这', '张', '桌子', '。'], 'Let\'s measure this table.', 'Ayo kita ukur meja ini.') },
        { kind: K.NewWord, word: '长度', example: say(['这', '条', '河', '的', '长度', '是', '多少', '？'], 'How long is this river?', 'Berapa panjang sungai ini?') },
        { kind: K.NewWord, word: '宽度', example: say(['路', '的', '宽度', '只_zhi', '有', '三', '米', '。'], 'The road is only three metres wide.', 'Lebar jalan itu hanya tiga meter.') },
        { kind: K.ChooseMeaning, word: '宽度', options: ['宽度', '长度', '高度'] },
        { kind: K.NewWord, word: '高度', example: say(['这', '座', '楼', '的', '高度', '有', '一', '百', '米', '。'], 'This building is a hundred metres tall.', 'Tinggi gedung ini seratus meter.') },
        { kind: K.NewWord, word: '厚度', example: say(['这', '本', '书', '的', '厚度', '是', '三', '厘米', '。'], 'This book is three centimetres thick.', 'Ketebalan buku ini tiga sentimeter.') },
        { kind: K.NewWord, word: '重量', example: say(['行李', '的', '重量', '不', '能', '超过', '二', '十', '公斤', '。'], 'Luggage cannot weigh more than twenty kilos.', 'Berat bagasi tidak boleh lebih dari dua puluh kilo.') },
        { kind: K.Listen, word: '重量', options: ['重量', '中间', '种类'] },
        { kind: K.NewWord, word: '厘米', example: say(['她', '比', '我', '高', '五', '厘米', '。'], 'She is five centimetres taller than me.', 'Dia lima sentimeter lebih tinggi dariku.') },
        { kind: K.NewWord, word: '计算', example: say(['请', '你', '计算', '一下', '一共', '多少', '钱', '。'], 'Please work out how much it is altogether.', 'Tolong hitung berapa totalnya.') },
        { kind: K.NewWord, word: '形状', example: say(['这', '朵', '云', '的', '形状', '很', '像', '一', '只', '兔子', '。'], 'This cloud is shaped like a rabbit.', 'Bentuk awan ini mirip kelinci.') },
        { kind: K.NewWord, word: '圆', example: say(['今天', '晚上', '的', '月亮', '特别', '圆', '。'], 'The moon is especially round tonight.', 'Bulan malam ini sangat bulat.') },
        { kind: K.Listen, word: '圆', options: ['圆', '远', '愿意'] },
        { kind: K.Contrast, words: ['测', '计算'], note: { en: '测 means to measure with a tool, such as a ruler or a scale: 测长度. 计算 means to work something out with numbers: 计算一共多少钱.', id: '测 berarti mengukur dengan alat, seperti penggaris atau timbangan: 测长度. 计算 berarti menghitung dengan angka: 计算一共多少钱.' }, sentence: say(['你', '帮', '我', '测', '一下', '这个', '房间', '的', '宽度', '。'], 'Help me measure the width of this room.', 'Bantu aku ukur lebar kamar ini.') },
        { kind: K.Build, sentence: say(['孩子', '们', '在', '测', '桌子', '的', '长度', '。'], 'The children are measuring the table\'s length.', 'Anak-anak sedang mengukur panjang meja.'), distractors: ['圆', '形状'] },
        { kind: K.Build, sentence: say(['请', '计算', '一下', '这个', '房间', '有', '多大', '。'], 'Please work out how big this room is.', 'Tolong hitung seberapa besar kamar ini.'), distractors: ['厚度', '重量'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['这个', '箱子', '多', '重', '？'], 'How heavy is this box?', 'Berapa berat kotak ini?'), options: [say(['它', '是', '圆', '的', '。'], 'It\'s round.', 'Bentuknya bulat.'), say(['我', '测', '了', '一下', '，', '十', '五', '公斤', '。'], 'I measured it: fifteen kilos.', 'Sudah kuukur, lima belas kilo.'), say(['它', '在', '门口', '。'], 'It\'s by the door.', 'Ada di depan pintu.')], answer: 1 },
        { kind: K.Match, words: ['长度', '高度', '厘米', '形状'] },
      ],
    },
    {
      id: 'hsk5-u27-l4',
      title: { en: 'Big ideas', id: 'Gagasan besar' },
      teaches: ['表面', '构成', '概念', '类似', '常识', '相对', '大于', '小于', '等于', '其'],
      exercises: [
        { kind: K.NewWord, word: '表面', example: say(['桌子', '的', '表面', '很', '干净', '。'], 'The surface of the table is clean.', 'Permukaan meja bersih.') },
        { kind: K.NewWord, word: '构成', example: say(['水', '是', '由', '什么', '构成', '的', '？'], 'What is water made of?', 'Air tersusun dari apa?') },
        { kind: K.NewWord, word: '概念', example: say(['这个', '概念', '有点儿', '难', '懂', '。'], 'This concept is a bit hard to understand.', 'Konsep ini agak sulit dipahami.') },
        { kind: K.ChooseMeaning, word: '概念', options: ['概念', '常识', '表面'] },
        { kind: K.NewWord, word: '类似', example: say(['我', '也', '遇到', '过_guo', '类似', '的', '问题', '。'], 'I\'ve come across a similar problem too.', 'Aku juga pernah mengalami masalah serupa.') },
        { kind: K.NewWord, word: '常识', example: say(['多', '喝', '水', '对', '身体', '好', '，', '这', '是', '常识', '。'], 'Drinking plenty of water is good for you; that is common knowledge.', 'Banyak minum air baik untuk tubuh, ini pengetahuan umum.') },
        { kind: K.NewWord, word: '相对', example: say(['这个', '城市', '的', '物质', '生活', '相对', '简单', '。'], 'Material life in this town is relatively simple.', 'Kehidupan materi di kota ini relatif sederhana.') },
        { kind: K.Listen, word: '相对', options: ['相对', '相信', '箱子'] },
        { kind: K.NewWord, word: '大于', example: say(['五', '大于', '三', '。'], 'Five is greater than three.', 'Lima lebih besar dari tiga.') },
        { kind: K.NewWord, word: '小于', example: say(['二', '小于', '四', '。'], 'Two is less than four.', 'Dua lebih kecil dari empat.') },
        { kind: K.NewWord, word: '等于', example: say(['一', '百', '厘米', '等于', '一', '米', '。'], 'A hundred centimetres equals one metre.', 'Seratus sentimeter sama dengan satu meter.') },
        { kind: K.NewWord, word: '其', example: say(['大脑', '很', '小', '，', '但', '其', '作用', '非常', '大', '。'], 'The brain is small, but its role is huge.', 'Otak itu kecil, tetapi perannya sangat besar.') },
        { kind: K.ChooseMeaning, word: '其', options: ['其', '等于', '相对'] },
        { kind: K.Contrast, words: ['大于', '小于'], note: { en: 'A 大于 B means A is greater than B; A 小于 B means A is less than B. Both are formal and common in science and maths: 五大于三, 二小于四.', id: 'A 大于 B berarti A lebih besar dari B; A 小于 B berarti A lebih kecil dari B. Keduanya formal dan sering di sains dan matematika: 五大于三, 二小于四.' }, sentence: say(['这个', '数', '大于', '一', '百', '。'], 'This number is greater than a hundred.', 'Angka ini lebih besar dari seratus.') },
        { kind: K.Build, sentence: say(['一', '千', '米', '等于', '一', '公里', '。'], 'A thousand metres equals one kilometre.', 'Seribu meter sama dengan satu kilometer.'), distractors: ['大于', '其'] },
        { kind: K.Build, sentence: say(['这', '是', '生活', '中', '的', '一', '个', '常识', '。'], 'This is a piece of everyday common knowledge.', 'Ini pengetahuan umum dalam kehidupan.'), distractors: ['类似', '构成'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['一', '米', '等于', '多少', '厘米', '？'], 'How many centimetres are there in a metre?', 'Satu meter sama dengan berapa sentimeter?'), options: [say(['一', '百', '厘米', '。'], 'A hundred.', 'Seratus sentimeter.'), say(['三', '公斤', '。'], 'Three kilos.', 'Tiga kilo.'), say(['下午', '两', '点', '。'], 'Two in the afternoon.', 'Jam dua siang.')], answer: 0 },
        { kind: K.Match, words: ['表面', '概念', '类似', '常识'] },
      ],
    },
    {
      id: 'hsk5-u27-l5',
      title: { en: 'Reading: the brain at night', id: 'Membaca: otak di malam hari' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: COLUMN },
        { kind: K.Grammar, card: { title: { en: '〔五级 392〕 Two verbs in a row: cause, contrast, condition', id: '〔五级 392〕 Dua kata kerja berurutan: sebab, pertentangan, syarat' }, pattern: '主语 + 动词短语1 + 动词短语2', rule: { en: 'Two verb phrases can sit side by side with no linking word, and the relation comes from meaning: cause (她睡得太晚生病了), contrast (王老师上课忘了带书, the second is unexpected), or condition (要学好先睡好).', id: 'Dua frasa kata kerja bisa berdampingan tanpa kata penghubung, dan hubungannya dari makna: sebab (yang pertama menyebabkan yang kedua), pertentangan (yang kedua tak terduga), atau syarat.' }, examples: [say(['她', '睡', '得', '太', '晚', '生病', '了', '。'], 'She went to bed too late and got ill.', 'Dia tidur terlalu larut lalu sakit.'), say(['他', '复习', '到', '很', '晚', '，', '第', '二', '天', '考试', '什么', '都', '想', '不', '起来', '。'], 'He revised till late, then could not remember anything in the exam.', 'Dia belajar sampai larut, lalu saat ujian tidak ingat apa-apa.'), say(['王', '老师', '上课', '忘', '了', '带', '书', '。'], 'Teacher Wang went to class and forgot the book.', 'Guru Wang mengajar dan lupa membawa buku.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 390〕 把 + object + 一 + verb', id: '〔五级 390〕 把 + objek + 一 + kata kerja' }, pattern: '主语 + 把 + 宾语 + 一 + 动词，（就）……', rule: { en: '把…一 + verb describes a quick, single action that is immediately followed by something else: 他把灯一关，就睡着了 "he switched off the light and fell asleep at once". The second clause usually comes right after.', id: '把…一 + kata kerja menggambarkan tindakan singkat yang langsung diikuti hal lain: 他把灯一关，就睡着了 "dia mematikan lampu dan langsung tertidur". Klausa kedua biasanya langsung menyusul.' }, examples: [say(['他', '把', '灯', '一', '关', '，', '很', '快', '就', '睡', '着_zhao2', '了', '。'], 'He switched off the light and soon fell asleep.', 'Dia mematikan lampu dan segera tertidur.'), say(['王', '老师', '把', '玻璃', '杯', '一', '放', '，', '孩子', '们', '就', '安静', '了', '。'], 'Teacher Wang set down the glass and the children went quiet.', 'Guru Wang meletakkan gelas kaca dan anak-anak langsung diam.'), say(['孩子', '把', '书包', '一', '扔', '，', '就', '跑', '出去', '玩', '了', '。'], 'The child tossed down his schoolbag and ran out to play.', 'Anak itu melempar tasnya lalu lari keluar bermain.')] } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['人', '睡', '着_zhao2', '以后', '，', '大脑', '在', '做', '什么', '？'], 'What does the brain do after we fall asleep?', 'Apa yang dilakukan otak setelah kita tertidur?'), options: [say(['完全', '休息'], 'Rests completely', 'Istirahat total'), say(['整理', '白天', '学', '到', '的', '东西'], 'Sorts what we learned in the day', 'Merapikan apa yang dipelajari siang hari'), say(['让', '我们', '做梦'], 'Makes us dream', 'Membuat kita bermimpi'), say(['让', '呼吸', '变', '快'], 'Makes breathing faster', 'Membuat napas lebih cepat')], answer: 1 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['大脑', '的', '重量', '是', '人体', '的', '多少', '？'], 'What share of body weight is the brain?', 'Berapa bagian berat tubuh yang dimiliki otak?'), options: [say(['五', '分', '之', '一'], 'A fifth', 'Seperlima'), say(['一半'], 'Half', 'Setengah'), say(['百', '分', '之', '二', '左右'], 'About two per cent', 'Sekitar dua persen'), say(['百', '分', '之', '二', '十'], 'Twenty per cent', 'Dua puluh persen')], answer: 2 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['研究', '的', '结果', '是', '什么', '？'], 'What did the study find?', 'Apa hasil penelitiannya?'), options: [say(['睡', '得', '好', '的', '学生', '记得', '更', '多'], 'Students who slept well remembered more', 'Siswa yang tidur nyenyak mengingat lebih banyak'), say(['晚上', '学习', '没有', '用'], 'Studying at night is useless', 'Belajar malam tidak berguna'), say(['睡', '得', '少', '的', '学生', '考', '得', '更', '好'], 'Students who slept little did better', 'Siswa yang kurang tidur nilainya lebih baik'), say(['学生', '们', '都', '没有', '睡觉'], 'None of the students slept', 'Semua siswa tidak tidur')], answer: 0 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['作者', '想', '告诉', '我们', '什么', '？'], 'What is the writer telling us?', 'Apa yang ingin disampaikan penulis?'), options: [say(['要', '多', '吃', '东西'], 'Eat more', 'Makan lebih banyak'), say(['考试', '前', '不要', '睡觉'], 'Skip sleep before exams', 'Jangan tidur sebelum ujian'), say(['大脑', '不', '需要', '热量'], 'The brain doesn\'t need energy', 'Otak tidak butuh energi'), say(['想', '学', '得', '好', '，', '先', '要', '睡', '得', '好'], 'To learn well, sleep well first', 'Untuk belajar baik, tidurlah dengan baik dulu')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['其实', '，', '这个', '常识', '是', '不', '对', '的', '，', '大脑', '在', '睡觉', '的', '时候', '还', '在', '工作', '。'], 'In fact, this common knowledge is wrong: the brain keeps working during sleep.', 'Sebenarnya anggapan umum ini keliru: otak tetap bekerja saat tidur.'), say(['这个', '过程', '有点儿', '类似', '我们', '整理', '房间', '。'], 'The process is a bit like tidying a room.', 'Prosesnya agak mirip dengan merapikan kamar.')], gaps: [{ line: 0, index: 3, options: ['常识', '概念', '结构', '物质'] }, { line: 0, index: 9, options: ['大脑', '人体', '表面', '重量'] }, { line: 1, index: 3, options: ['类似', '相对', '好奇', '圆'] }, { line: 1, index: 1, options: ['过程', '来源', '成分', '特征'] }] },
      ],
    },
    {
      id: 'hsk5-u27-l6',
      title: { en: 'Listening: science day', id: 'Mendengar: hari sains' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: SCIENCE, question: { prompt: say(['今天', '的', '活动', '是', '什么', '？'], 'What is today\'s activity?', 'Apa kegiatan hari ini?'), options: [say(['让', '孩子', '们', '自己', '测', '东西'], 'Children measure things themselves', 'Anak-anak mengukur benda sendiri'), say(['给', '孩子', '们', '上', '中文', '课'], 'A Chinese lesson for the children', 'Pelajaran bahasa Mandarin untuk anak-anak'), say(['带', '孩子', '们', '去', '公园'], 'Taking the children to the park', 'Mengajak anak-anak ke taman'), say(['让', '孩子', '们', '画', '画'], 'Children draw pictures', 'Anak-anak menggambar')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: SCIENCE, question: { prompt: say(['孩子', '们', '先', '测', '什么', '？'], 'What do the children measure first?', 'Apa yang diukur anak-anak lebih dulu?'), options: [say(['一', '本', '书', '的', '重量'], 'The weight of a book', 'Berat sebuah buku'), say(['自己', '的', '高度'], 'Their own height', 'Tinggi badan mereka'), say(['桌子', '的', '长度', '和', '宽度'], 'The length and width of a table', 'Panjang dan lebar meja'), say(['教室', '的', '大小'], 'The size of the classroom', 'Ukuran kelas')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: SCIENCE, question: { prompt: say(['王', '老师', '怎么', '回答', '那个', '孩子', '的', '问题', '？'], 'How did Teacher Wang answer the child\'s question?', 'Bagaimana Guru Wang menjawab pertanyaan anak itu?'), options: [say(['告诉', '他', '答案'], 'Told him the answer', 'Memberitahu jawabannya'), say(['让', '他', '问', '丽娜'], 'Told him to ask Rina', 'Menyuruhnya bertanya ke Rina'), say(['让', '他', '回', '家', '看', '书'], 'Told him to read at home', 'Menyuruhnya membaca di rumah'), say(['让', '他', '自己', '观察'], 'Had him observe for himself', 'Menyuruhnya mengamati sendiri')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['王', '老师', '在', '桌子', '上', '放', '了', '一', '个', '点', '着_zhao2', '的', '灯', '。'], 'Teacher Wang put a lit lamp on the table.', 'Guru Wang menaruh lampu menyala di meja.'), say(['他', '把', '一', '个', '玻璃', '杯', '放', '在', '灯', '上', '。'], 'He covered the lamp with a glass.', 'Dia menutup lampu dengan gelas kaca.'), say(['火', '慢', '慢', '变', '小', '了', '。'], 'The flame slowly got smaller.', 'Api perlahan mengecil.'), say(['最后', '，', '火', '不', '烧', '了', '。'], 'Finally it stopped burning.', 'Akhirnya api padam.'), say(['王', '老师', '说', '，', '燃烧', '需要', '空气', '。'], 'Teacher Wang said burning needs air.', 'Guru Wang berkata pembakaran butuh udara.')], hint: { en: 'Put the experiment in order.', id: 'Urutkan eksperimen itu.' } },
        { kind: K.Speak, sentence: say(['想', '学', '得', '好', '，', '先', '要', '睡', '得', '好', '。'], 'If you want to learn well, first sleep well.', 'Kalau mau belajar baik, tidurlah dengan baik dulu.') },
      ],
    },
    {
      id: 'hsk5-u27-l7',
      title: { en: 'Writing: a small science fact', id: 'Menulis: fakta sains kecil' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['你', '知道', '人', '为什么', '要', '呼吸', '吗', '？'], 'Do you know why we breathe?', 'Tahukah kamu mengapa kita bernapas?'), say(['我们', '的', '身体', '需要', '空气', '中', '的', '一', '种', '物质', '。'], 'Our bodies need a substance in the air.', 'Tubuh kita butuh suatu zat di udara.'), say(['吃', '下去', '的', '食物', '要', '消化', '和', '燃烧', '，', '才', '能', '变成', '热量', '。'], 'Food has to be digested and burned before it becomes energy.', 'Makanan harus dicerna dan dibakar dulu baru menjadi energi.'), say(['燃烧', '就', '需要', '这', '种', '物质', '。'], 'Burning needs this substance.', 'Pembakaran membutuhkan zat ini.'), say(['所以', '，', '我们', '一', '停', '下', '呼吸', '，', '身体', '就', '不', '能', '工作', '了', '。'], 'So once we stop breathing, the body cannot work.', 'Jadi begitu kita berhenti bernapas, tubuh tidak bisa bekerja.'), say(['这', '是', '一', '个', '很', '简单', '，', '可是', '很', '重要', '的', '常识', '。'], 'This is simple but very important common knowledge.', 'Ini pengetahuan umum yang sederhana tapi sangat penting.')], removed: [2, 4], extra: [say(['雅加达', '下午', '常常', '下', '暴雨', '。'], 'Jakarta often has storms in the afternoon.', 'Jakarta sering hujan badai pada sore hari.')] },
        { kind: K.Retell, passage: CANDLE, keywords: ['玻璃', '燃烧', '好奇', '空气', '烧'] },
        { kind: K.Compose, word: '好奇', model: say(['孩子', '们', '对', '大象', '很', '好奇', '。'], 'The children are curious about elephants.', 'Anak-anak ingin tahu tentang gajah.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Explain a small piece of everyday science you find interesting (sleep, food, colour, the weather…). Say what people usually think, what is actually true, and what we can learn. Write at least 100 characters.', id: 'Jelaskan satu pengetahuan sains sehari-hari yang menurutmu menarik (tidur, makanan, warna, cuaca…). Sebutkan anggapan umum, yang sebenarnya, dan pelajarannya. Tulis minimal 100 karakter.' }, minChars: 100, targets: ['常识', '观察', '其'], checklist: [{ en: 'I said what people usually think.', id: 'Aku menyebutkan anggapan umum.' }, { en: 'I explained what is actually true.', id: 'Aku menjelaskan yang sebenarnya.' }, { en: 'I used a measure word or number (厘米, 大于…).', id: 'Aku memakai satuan atau angka (厘米, 大于…).' }, { en: 'I said what we can learn from it.', id: 'Aku menyebutkan pelajarannya.' }], model: [say(['很', '多', '人', '觉得', '，', '吃', '东西', '越', '少', '越', '容易', '变', '瘦', '，', '这', '好像', '是', '一', '个', '常识', '。'], 'Many people think the less you eat, the easier it is to slim down; it seems like common knowledge.', 'Banyak orang mengira makin sedikit makan makin mudah kurus; ini seperti pengetahuan umum.'), say(['可是', '科学', '家', '观察', '发现', '，', '事情', '没有', '这么', '简单', '。'], 'But scientists have found it is not so simple.', 'Tetapi para ilmuwan menemukan bahwa masalahnya tidak sesederhana itu.'), say(['人体', '需要', '热量', '，', '吃', '得', '太', '少', '，', '身体', '就', '会', '少', '用', '热量', '，', '人', '也', '没有', '力气', '。'], 'The body needs energy; if you eat too little, it burns less, and you have no strength.', 'Tubuh butuh energi; kalau makan terlalu sedikit, tubuh akan memakai lebih sedikit energi dan kita lemas.'), say(['大脑', '也', '是', '一样', '，', '其', '工作', '需要', '很', '多', '热量', '。'], 'The same goes for the brain: its work needs lots of energy.', 'Otak juga begitu; kerjanya butuh banyak energi.'), say(['所以', '，', '最好', '的', '办法', '是', '吃', '得', '健康', '，', '多', '运动', '，', '睡', '得', '好', '。'], 'So the best way is to eat healthily, exercise and sleep well.', 'Jadi cara terbaik adalah makan secukupnya, banyak bergerak dan tidur nyenyak.'), say(['我', '觉得', '，', '有的', '常识', '需要', '我们', '自己', '去', '观察', '和', '研究', '。'], 'I think some common knowledge needs to be observed and thought through ourselves.', 'Menurutku sebagian pengetahuan umum perlu kita amati dan pikirkan sendiri.')] },
      ],
    },
    {
      id: 'hsk5-u27-l8',
      title: { en: 'Review: everyday science', id: 'Ulasan: sains sehari-hari' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '特征', options: ['特征', '性质', '概念'] },
        { kind: K.Listen, word: '观察', options: ['观察', '关心', '广告'] },
        { kind: K.Collocate, pairs: [['测', '长度'], ['燃烧', '需要'], ['吸收', '水分'], ['计算', '一共']] },
        { kind: K.Contrast, words: ['性质', '特征'], note: { en: '性质 is what something basically is or how it behaves: 物质的性质. 特征 is a feature that makes something easy to recognise: 大象的特征.', id: '性质 adalah sifat dasar sesuatu atau bagaimana ia bereaksi: 物质的性质. 特征 adalah ciri yang membuat sesuatu mudah dikenali: 大象的特征.' }, sentence: say(['猴子', '的', '特征', '是', '尾巴', '很', '长', '。'], 'A monkey\'s distinctive feature is its long tail.', 'Ciri khas monyet adalah ekornya yang panjang.') },
        { kind: K.Compose, word: '类似', model: say(['这', '两', '个', '问题', '很', '类似', '。'], 'These two questions are very similar.', 'Kedua soal ini sangat mirip.'), minChars: 8 },
        { kind: K.Build, sentence: say(['他', '把', '书', '一', '放', '，', '就', '去', '睡觉', '了', '。'], 'He put down his book and went straight to bed.', 'Dia meletakkan buku lalu langsung tidur.'), distractors: ['圆', '其'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['为什么', '考试', '前', '一', '天', '要', '早', '一点儿', '睡', '？'], 'Why go to bed early the night before an exam?', 'Mengapa harus tidur lebih awal sehari sebelum ujian?'), options: [say(['因为', '大脑', '睡觉', '的', '时候', '会', '整理', '学', '过_guo', '的', '东西', '。'], 'Because the brain sorts what you learned while you sleep.', 'Karena saat tidur otak merapikan apa yang sudah dipelajari.'), say(['因为', '晚上', '的', '电视', '不', '好看', '。'], 'Because evening TV is boring.', 'Karena acara TV malam tidak bagus.'), say(['因为', '我', '不', '喜欢', '考试', '。'], 'Because I don\'t like exams.', 'Karena aku tidak suka ujian.')], answer: 0 },
        { kind: K.Match, words: ['人类', '消化', '物质', '结构'] },
        { kind: K.Listen, word: '计算', options: ['计算', '机会', '季节'] },
        { kind: K.Match, words: ['大于', '小于', '等于', '厘米'] },
      ],
    },
  ],
};
