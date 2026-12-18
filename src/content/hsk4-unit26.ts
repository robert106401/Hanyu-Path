import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** U26_TEXT is the short text of the unit's reading & writing lesson. */
const U26_TEXT: Passage = {
  title: { en: 'News from a village', id: 'Berita dari sebuah desa' },
  lines: [
    { sentence: say(['上', '个', '星期', '，', '一', '位', '记者', '来', '我们', '学校', '，', '给', '我们', '介绍', '了', '他', '写', '的', '一', '篇', '新闻', '。'], 'Last week a reporter came to our school and told us about a news story he had written.', 'Minggu lalu seorang wartawan datang ke sekolah kami dan menceritakan berita yang dia tulis.') },
    { sentence: say(['新闻', '写', '的', '是', '北京', '郊区', '的', '一', '个', '农村', '。'], 'The story was about a village in the suburbs of Beijing.', 'Berita itu tentang sebuah desa di pinggiran Beijing.') },
    { sentence: say(['十', '年', '前', '，', '这个', '村', '只有', '一', '条', '小', '路', '，', '去', '市区', '要', '坐', '三', '个', '多', '小时', '的', '车', '。'], 'Ten years ago the village had only one small road, and getting downtown took over three hours by bus.', 'Sepuluh tahun lalu desa itu hanya punya satu jalan kecil, dan ke pusat kota butuh lebih dari tiga jam.') },
    { sentence: say(['现在', '，', '村', '里', '不但', '有', '了', '大', '路', '，', '甚至', '还', '有', '了', '公共', '汽车', '站', '。'], 'Now the village not only has a big road but even a bus stop.', 'Sekarang desa itu tidak hanya punya jalan besar, bahkan ada halte bus.') },
    { sentence: say(['拿', '上学', '来说', '，', '以前', '孩子', '们', '要', '走', '很', '远', '的', '路', '，', '现在', '坐', '车', '二', '十', '来', '分钟', '就', '到', '了', '。'], 'Take going to school: children used to walk a long way, but now it\'s about twenty minutes by bus.', 'Ambil contoh sekolah: dulu anak-anak harus berjalan jauh, sekarang naik bus sekitar dua puluh menit sudah sampai.') },
    { sentence: say(['很', '多', '年轻', '人', '以前', '都', '去', '城', '里', '工作', '，', '现在', '有的', '回来', '了', '。'], 'Many young people used to go to the city for work; now some have come back.', 'Dulu banyak anak muda bekerja di kota, sekarang sebagian sudah kembali.') },
    { sentence: say(['他们', '在', '网上', '卖', '村', '里', '的', '水果', '，', '收入', '增加', '了', '很', '多', '。'], 'They sell the village\'s fruit online, and their income has grown a lot.', 'Mereka menjual buah desa lewat internet, dan penghasilan mereka naik banyak.') },
    { sentence: say(['记者', '说', '，', '这样', '的', '变化', '在', '中国', '各地', '已经', '很', '普遍', '了', '。'], 'The reporter said changes like this are now common all over China.', 'Wartawan itu bilang perubahan seperti ini sudah umum di seluruh Tiongkok.') },
    { sentence: say(['听', '完', '以后', '，', '丽娜', '想', '起', '了', '印度尼西亚', '的', '农村', '，', '她', '觉得', '那里', '也', '在', '发生', '很', '大', '的', '变化', '。'], 'Afterwards Rina thought of villages in Indonesia; she felt big changes were happening there too.', 'Setelah mendengarnya, Rina teringat desa-desa di Indonesia; dia merasa di sana juga sedang terjadi perubahan besar.') },
  ],
};

/** U26_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U26_TALK: Passage = {
  title: { en: 'Downtown or the suburbs?', id: 'Pusat kota atau pinggiran?' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '以后', '想', '住', '在', '市区', '还是', '郊区', '？'], 'Rina, would you rather live downtown or in the suburbs later on?', 'Rina, nanti kamu mau tinggal di pusat kota atau pinggiran?') },
    { speaker: Character.Rina, sentence: say(['我', '想', '住', '在', '郊区', '，', '那里', '空气', '好', '，', '也', '比较', '安静', '。'], 'The suburbs. The air is good and it\'s quieter.', 'Pinggiran. Udaranya bagus dan lebih tenang.') },
    { speaker: Character.Li, sentence: say(['可是', '上班', '要', '花', '很', '多', '时间', '。'], 'But getting to work takes a lot of time.', 'Tapi berangkat kerja makan banyak waktu.') },
    { speaker: Character.Rina, sentence: say(['现在', '郊区', '的', '地铁', '很', '方便', '，', '四', '十', '来', '分钟', '就', '能', '到', '市区', '。'], 'The underground in the suburbs is convenient now; you can get downtown in about forty minutes.', 'Sekarang kereta bawah tanah di pinggiran praktis, sekitar empat puluh menit sudah sampai pusat kota.') },
    { speaker: Character.Li, sentence: say(['我', '还是', '喜欢', '市区', '，', '吃', '饭', '和', '买', '东西', '都', '很', '方便', '。'], 'I still prefer downtown; eating out and shopping are so convenient.', 'Aku tetap suka pusat kota; makan dan belanja sangat praktis.') },
    { speaker: Character.Rina, sentence: say(['每', '个', '人', '的', '习惯', '不', '一样', '，', '你', '喜欢', '热闹', '，', '我', '喜欢', '安静', '。'], 'Everyone\'s habits are different. You like it lively, I like it quiet.', 'Kebiasaan orang berbeda. Kamu suka ramai, aku suka tenang.') },
  ],
};
/**
 * HSK4_UNIT26 is the society-and-news unit: a reporter looks at how a village,
 * the suburbs and the city centre have changed, and the class compares daily
 * life in different places. It uses 2025 level 1–3 words, level-4 words the
 * plan gives units 1–25, and this unit's level-4 words.
 * Grammar: 〔四级 280〕拿……来说, 〔四级 316〕……，甚至……, 〔四级 337〕number + 来 +
 * measure word. Syllabus tasks: 读一则新闻, 介绍社会现象. All text is original.
 */
export const HSK4_UNIT26: Unit = {
  id: 'hsk4-u26',
  level: 4,
  title: { en: 'Society and news', id: 'Masyarakat dan berita' },
  scene: {
    en: 'A reporter looks at how villages, suburbs and the city have changed, and the class compares daily life',
    id: 'Seorang wartawan melihat perubahan desa, pinggiran dan kota, dan kelas membandingkan kehidupan sehari-hari',
  },
  goal: {
    en: 'I can compare life in the city, the suburbs and the countryside.',
    id: 'Saya bisa membandingkan kehidupan di kota, pinggiran kota, dan desa.',
  },
  emblem: '新闻',
  lessons: [
    {
      id: 'hsk4-u26-l1',
      title: { en: 'A reporter comes to school', id: 'Wartawan datang ke sekolah' },
      teaches: ['社会', '记者', '广告', '推出', '提供'],
      exercises: [
        {
          kind: K.NewWord,
          word: '社会',
          example: say(
            ['科技', '让', '社会', '变化', '很', '大', '。'],
            'Technology has changed society a lot.',
            'Teknologi banyak mengubah masyarakat.',
          ),
        },
        { kind: K.Listen, word: '社会', options: ['社会', '机会', '一会儿'] },
        {
          kind: K.NewWord,
          word: '记者',
          example: say(
            ['一', '位', '记者', '来', '我们', '学校', '调查', '。'],
            'A reporter came to our school to do a survey.',
            'Seorang wartawan datang ke sekolah kami untuk survei.',
          ),
        },
        { kind: K.ChooseMeaning, word: '记者', options: ['记者', '医生', '司机'] },
        {
          kind: K.NewWord,
          word: '广告',
          example: say(
            ['电视', '上', '的', '广告', '太', '多', '了', '。'],
            'There are too many ads on TV.',
            'Iklan di TV terlalu banyak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '推出',
          example: say(
            ['这', '家', '公司', '推出', '了', '一', '种', '新', '手机', '。'],
            'This company has brought out a new phone.',
            'Perusahaan ini meluncurkan ponsel baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '提供',
          example: say(
            ['这', '家', '饭店', '为', '客人', '提供', '早饭', '。'],
            'This hotel provides breakfast for guests.',
            'Hotel ini menyediakan sarapan untuk tamu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '广告', options: ['广告', '报纸', '告诉'] },
        {
          kind: K.Build,
          sentence: say(
            ['这', '家', '公司', '推出', '了', '新', '手机', '。'],
            'This company has brought out a new phone.',
            'Perusahaan ini meluncurkan ponsel baru.',
          ),
          distractors: ['提供', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '是', '在', '哪儿', '看', '到', '这', '个', '新闻', '的', '？'],
            'Where did you see this news?',
            'Di mana kamu melihat berita ini?',
          ),
          options: [
            say(
              ['电视', '上', '的', '广告', '太', '多', '了', '。'],
              'There are too many ads on TV.',
              'Iklan di TV terlalu banyak.',
            ),
            say(['是', '在', '手机', '上', '看', '到', '的', '。'], 'I saw it on my phone.', 'Saya melihatnya di ponsel.'),
            say(['这', '家', '饭店', '提供', '早饭', '。'], 'This hotel provides breakfast.', 'Hotel ini menyediakan sarapan.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '提供', options: ['tígōng', 'tīgōng', 'tígóng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['一', '位', '记者', '来', '我们', '学校', '调查', '。'],
            'A reporter came to our school to do a survey.',
            'Seorang wartawan datang ke sekolah kami untuk survei.',
          ),
        },
        { kind: K.Write, word: '社会', char: '社' },
        { kind: K.Match, words: ['社会', '记者', '广告', '推出', '提供'] },
      ],
    },
    {
      id: 'hsk4-u26-l2',
      title: { en: 'Downtown or the suburbs?', id: 'Pusat kota atau pinggiran?' },
      teaches: ['城', '区', '市区', '郊区', '国际'],
      exercises: [
        {
          kind: K.NewWord,
          word: '城',
          example: say(['他', '家', '在', '城', '里', '。'], 'His home is in town.', 'Rumahnya di dalam kota.'),
        },
        {
          kind: K.NewWord,
          word: '区',
          example: say(
            ['这', '个', '区', '有', '很', '多', '学校', '。'],
            'There are many schools in this district.',
            'Di distrik ini ada banyak sekolah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '市区',
          example: say(['市区', '的', '车', '很', '多', '。'], 'There are lots of cars downtown.', 'Di pusat kota banyak mobil.'),
        },
        {
          kind: K.NewWord,
          word: '郊区',
          example: say(
            ['我们', '周末', '去', '郊区', '玩', '。'],
            'We go to the suburbs at the weekend.',
            'Akhir pekan kami main ke pinggiran kota.',
          ),
        },
        { kind: K.Listen, word: '郊区', options: ['郊区', '教室', '机场'] },
        { kind: K.ChooseMeaning, word: '市区', options: ['市区', '郊区', '公园'] },
        {
          kind: K.NewWord,
          word: '国际',
          example: say(
            ['北京', '是', '一', '个', '国际', '城市', '。'],
            'Beijing is an international city.',
            'Beijing adalah kota internasional.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['市区', '的', '房子', '比', '郊区', '贵', '。'],
            'Homes downtown are more expensive than in the suburbs.',
            'Rumah di pusat kota lebih mahal daripada di pinggiran.',
          ),
          distractors: ['城', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['你', '住', '在', '市区', '还是', '郊区', '？'],
            'Do you live downtown or in the suburbs?',
            'Kamu tinggal di pusat kota atau di pinggiran?',
          ),
          options: [
            say(
              ['我', '住', '在', '郊区', '，', '离', '市区', '不', '太', '远', '。'],
              'I live in the suburbs, not too far from downtown.',
              'Saya tinggal di pinggiran, tidak terlalu jauh dari pusat kota.',
            ),
            say(
              ['北京', '是', '一', '个', '国际', '城市', '。'],
              'Beijing is an international city.',
              'Beijing adalah kota internasional.',
            ),
            say(['市区', '的', '车', '很', '多', '。'], 'There are lots of cars downtown.', 'Di pusat kota banyak mobil.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '市区', options: ['shìqū', 'shíqū', 'shìqǔ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['北京', '是', '一', '个', '国际', '城市', '。'],
            'Beijing is an international city.',
            'Beijing adalah kota internasional.',
          ),
        },
        { kind: K.Write, word: '区', char: '区' },
        { kind: K.Match, words: ['城', '区', '市区', '郊区', '国际'] },
      ],
    },
    {
      id: 'hsk4-u26-l3',
      title: { en: 'A visit to the village', id: 'Berkunjung ke desa' },
      teaches: ['农村', '村', '土', '普通', '增加'],
      exercises: [
        {
          kind: K.NewWord,
          word: '农村',
          example: say(
            ['我', '爷爷', '住', '在', '农村', '。'],
            'My grandpa lives in the countryside.',
            'Kakek saya tinggal di pedesaan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '农村', options: ['农村', '城市', '公园'] },
        {
          kind: K.NewWord,
          word: '村',
          example: say(
            ['这', '个', '村', '有', '三', '百', '多', '人', '。'],
            'This village has over three hundred people.',
            'Desa ini berpenduduk lebih dari tiga ratus orang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '土',
          example: say(
            ['风', '很', '大', '，', '车', '上', '都', '是', '土', '。'],
            'It was very windy; the car is covered in dust.',
            'Anginnya kencang, mobilnya penuh debu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '普通',
          example: say(
            ['他', '是', '一', '个', '普通', '的', '学生', '。'],
            'He is an ordinary student.',
            'Ia seorang pelajar biasa.',
          ),
        },
        { kind: K.Listen, word: '普通', options: ['普通', '不同', '不用'] },
        {
          kind: K.NewWord,
          word: '增加',
          example: say(
            ['村', '里', '的', '汽车', '增加', '了', '很', '多', '。'],
            'The number of cars in the village has gone up a lot.',
            'Mobil di desa bertambah banyak.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['村', '里', '的', '汽车', '增加', '了', '。'],
            'There are more cars in the village now.',
            'Mobil di desa bertambah.',
          ),
          distractors: ['土', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '爷爷', '奶奶', '住', '在', '哪儿', '？'],
            'Where do your grandparents live?',
            'Kakek nenekmu tinggal di mana?',
          ),
          options: [
            say(['风', '很', '大', '。'], "It's very windy.", 'Anginnya kencang.'),
            say(['增加', '了', '很', '多', '。'], 'It has gone up a lot.', 'Bertambah banyak.'),
            say(['他们', '住', '在', '农村', '。'], 'They live in the countryside.', 'Mereka tinggal di pedesaan.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '农村', options: ['nóngcūn', 'nòngcūn', 'nóngcún'] },
        {
          kind: K.Speak,
          sentence: say(
            ['村', '里', '的', '汽车', '增加', '了', '很', '多', '。'],
            'The number of cars in the village has gone up a lot.',
            'Mobil di desa bertambah banyak.',
          ),
        },
        { kind: K.Write, word: '农村', char: '农' },
        { kind: K.Match, words: ['农村', '村', '土', '普通', '增加'] },
      ],
    },
    {
      id: 'hsk4-u26-l4',
      title: { en: 'Everyday life', id: 'Kehidupan sehari-hari' },
      teaches: ['平常', '日常', '普遍', '少见', '现有'],
      exercises: [
        {
          kind: K.NewWord,
          word: '平常',
          example: say(['我', '平常', '七', '点', '起床', '。'], 'I usually get up at seven.', 'Biasanya saya bangun jam tujuh.'),
        },
        {
          kind: K.NewWord,
          word: '日常',
          example: say(
            ['这', '本', '书', '介绍', '中国', '人', '的', '日常', '生活', '。'],
            "This book describes Chinese people's daily life.",
            'Buku ini memperkenalkan kehidupan sehari-hari orang Tiongkok.',
          ),
        },
        { kind: K.Listen, word: '日常', options: ['日常', '平常', '非常'] },
        {
          kind: K.NewWord,
          word: '普遍',
          example: say(
            ['在', '中国', '，', '用', '手机', '买', '东西', '很', '普遍', '。'],
            'In China, buying things with your phone is very common.',
            'Di Tiongkok, belanja pakai ponsel sangat umum.',
          ),
        },
        {
          kind: K.NewWord,
          word: '少见',
          example: say(
            ['这', '种', '鸟', '现在', '很', '少见', '。'],
            'This kind of bird is rare now.',
            'Burung jenis ini sekarang jarang terlihat.',
          ),
        },
        { kind: K.ChooseMeaning, word: '少见', options: ['少见', '常见', '再见'] },
        {
          kind: K.NewWord,
          word: '现有',
          example: say(
            ['村', '里', '现有', '两', '个', '学校', '。'],
            'The village now has two schools.',
            'Desa itu sekarang punya dua sekolah.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['用', '手机', '买', '东西', '很', '普遍', '。'],
            'Buying things with your phone is very common.',
            'Belanja pakai ponsel sangat umum.',
          ),
          distractors: ['少见', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['你', '平常', '怎么', '去', '学校', '？'],
            'How do you usually get to school?',
            'Biasanya kamu ke sekolah naik apa?',
          ),
          options: [
            say(
              ['我', '平常', '坐', '地铁', '去', '学校', '。'],
              'I usually take the subway to school.',
              'Biasanya saya naik kereta bawah tanah ke sekolah.',
            ),
            say(['这', '种', '鸟', '很', '少见', '。'], 'This kind of bird is rare.', 'Burung jenis ini jarang terlihat.'),
            say(
              ['村', '里', '现有', '两', '个', '学校', '。'],
              'The village now has two schools.',
              'Desa itu sekarang punya dua sekolah.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '普遍', options: ['pǔbiàn', 'pùbiàn', 'pǔbiān'] },
        {
          kind: K.Speak,
          sentence: say(
            ['在', '中国', '，', '用', '手机', '买', '东西', '很', '普遍', '。'],
            'In China, buying things with your phone is very common.',
            'Di Tiongkok, belanja pakai ponsel sangat umum.',
          ),
        },
        { kind: K.Write, word: '普遍', char: '普' },
        { kind: K.Match, words: ['平常', '日常', '普遍', '少见', '现有'] },
      ],
    },
    {
      id: 'hsk4-u26-l5',
      title: { en: 'About twenty people', id: 'Sekitar dua puluh orang' },
      teaches: ['许多', '大量', '少量', '其中'],
      exercises: [
        {
          kind: K.NewWord,
          word: '许多',
          example: say(
            ['许多', '人', '喜欢', '在', '网上', '买', '东西', '。'],
            'Many people like to shop online.',
            'Banyak orang suka belanja online.',
          ),
        },
        { kind: K.ChooseMeaning, word: '许多', options: ['许多', '一点儿', '大家'] },
        {
          kind: K.NewWord,
          word: '大量',
          example: say(
            ['每', '天', '都', '有', '大量', '的', '新闻', '。'],
            'There is a huge amount of news every day.',
            'Setiap hari ada banyak sekali berita.',
          ),
        },
        {
          kind: K.NewWord,
          word: '少量',
          example: say(
            ['做', '这', '个', '菜', '只_zhi', '要', '放', '少量', '的', '糖', '。'],
            'This dish only needs a little sugar.',
            'Masakan ini hanya perlu sedikit gula.',
          ),
        },
        { kind: K.ChooseMeaning, word: '大量', options: ['大量', '少量', '大家'] },
        {
          kind: K.NewWord,
          word: '其中',
          example: say(
            ['我们', '班', '有', '二', '十', '个', '学生', '，', '其中', '五', '个', '是', '外国', '人', '。'],
            'Our class has twenty students; five of them are foreigners.',
            'Kelas kami ada dua puluh murid, lima di antaranya orang asing.',
          ),
        },
        { kind: K.Listen, word: '其中', options: ['其中', '其实', '起床'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 337〕 Number + 来 + measure word: about', id: '〔四级 337〕 Angka + 来 + kata satuan: sekitar' },
            pattern: '十 / 二十 / 三百 + 来 + measure word',
            rule: {
              en: 'Put 来 after a round number (ten, twenty, a hundred…) and before the measure word to mean "about, a little under or over": 二十来个学生 "about twenty students". Do not use it after a number like 5 or 23.',
              id: 'Letakkan 来 setelah angka bulat (sepuluh, dua puluh, seratus…) dan sebelum kata satuan untuk arti "sekitar, kurang lebih": 二十来个学生 "sekitar dua puluh murid". Jangan dipakai setelah angka seperti 5 atau 23.',
            },
            examples: [
              say(
                ['教室', '里', '有', '二', '十', '来', '个', '学生', '。'],
                'There are about twenty students in the classroom.',
                'Di kelas ada sekitar dua puluh murid.',
              ),
              say(
                ['他', '看', '起来', '三', '十', '来', '岁', '。'],
                'He looks about thirty.',
                'Ia terlihat sekitar tiga puluh tahun.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['教室', '里', '有', '二', '十', '来', '个', '学生', '。'],
            'There are about twenty students in the classroom.',
            'Di kelas ada sekitar dua puluh murid.',
          ),
          distractors: ['少量', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你们', '班', '有', '多少', '学生', '？'],
            'How many students are in your class?',
            'Ada berapa murid di kelasmu?',
          ),
          options: [
            say(
              ['每', '天', '都', '有', '大量', '的', '新闻', '。'],
              'There is a huge amount of news every day.',
              'Setiap hari ada banyak sekali berita.',
            ),
            say(
              ['有', '二', '十', '来', '个', '，', '其中', '五', '个', '是', '外国', '人', '。'],
              'About twenty; five of them are foreigners.',
              'Sekitar dua puluh, lima di antaranya orang asing.',
            ),
            say(['只_zhi', '要', '放', '少量', '的', '糖', '。'], 'It only needs a little sugar.', 'Hanya perlu sedikit gula.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '许多', options: ['xǔduō', 'xúduō', 'xǔduó'] },
        {
          kind: K.Speak,
          sentence: say(
            ['许多', '人', '喜欢', '在', '网上', '买', '东西', '。'],
            'Many people like to shop online.',
            'Banyak orang suka belanja online.',
          ),
        },
        { kind: K.Write, word: '许多', char: '许' },
        { kind: K.Match, words: ['许多', '大量', '少量', '其中'] },
      ],
    },
    {
      id: 'hsk4-u26-l6',
      title: { en: 'Different places, different habits', id: 'Lain tempat, lain kebiasaan' },
      teaches: ['各地', '各种', '多样', '甚至'],
      exercises: [
        {
          kind: K.NewWord,
          word: '各地',
          example: say(
            ['中国', '各地', '的', '天气', '很', '不', '一样', '。'],
            'The weather is very different in different parts of China.',
            'Cuaca di berbagai daerah Tiongkok sangat berbeda.',
          ),
        },
        {
          kind: K.NewWord,
          word: '各种',
          example: say(
            ['超市', '里', '有', '各种', '水果', '。'],
            'The supermarket has all kinds of fruit.',
            'Di supermarket ada berbagai macam buah.',
          ),
        },
        { kind: K.ChooseMeaning, word: '各种', options: ['各种', '各地', '一些'] },
        {
          kind: K.NewWord,
          word: '多样',
          example: say(
            ['这', '个', '城市', '的', '文化', '很', '多样', '。'],
            'The culture of this city is very diverse.',
            'Budaya kota ini sangat beragam.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 280〕 拿……来说: take … for example', id: '〔四级 280〕 拿……来说: ambil … sebagai contoh' },
            pattern: 'general point，拿 + example + 来说，…',
            rule: {
              en: 'First say something general, then pick one example with 拿……来说 "take … for example" and explain it. The example sits between 拿 and 来说.',
              id: 'Pertama katakan hal umum, lalu ambil satu contoh dengan 拿……来说 "ambil … sebagai contoh" dan jelaskan. Contohnya diletakkan di antara 拿 dan 来说.',
            },
            examples: [
              say(
                [
                  '各地',
                  '的',
                  '天气',
                  '很',
                  '不',
                  '一样',
                  '，',
                  '拿',
                  '一',
                  '月',
                  '来说',
                  '，',
                  '北京',
                  '很',
                  '冷',
                  '，',
                  '南方',
                  '不',
                  '冷',
                  '。',
                ],
                'The weather differs from place to place: take January, Beijing is cold but the south is not.',
                'Cuaca tiap daerah berbeda, ambil contoh Januari, Beijing dingin, sedangkan di selatan tidak dingin.',
              ),
              say(
                [
                  '科技',
                  '让',
                  '生活',
                  '更',
                  '方便',
                  '了',
                  '，',
                  '拿',
                  '买',
                  '东西',
                  '来说',
                  '，',
                  '在',
                  '网上',
                  '就',
                  '可以',
                  '买',
                  '。',
                ],
                'Technology has made life easier: take shopping, you can do it online.',
                'Teknologi membuat hidup lebih mudah, ambil contoh belanja, bisa dilakukan online.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '甚至',
          example: say(
            ['他', '很', '忙', '，', '甚至', '没有', '时间', '吃', '饭', '。'],
            "He is so busy he doesn't even have time to eat.",
            'Ia sangat sibuk, bahkan tidak punya waktu untuk makan.',
          ),
        },
        { kind: K.Listen, word: '甚至', options: ['甚至', '什么', '生日'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 316〕 ……，甚至……: even', id: '〔四级 316〕 ……，甚至……: bahkan' },
            pattern: 'A，甚至 + B (B goes further than A)',
            rule: {
              en: '甚至 starts the second part and adds something that goes even further than the first part, often something surprising. 也 or 都 often follows the subject after 甚至.',
              id: '甚至 memulai bagian kedua dan menambahkan hal yang lebih jauh dari bagian pertama, sering kali sesuatu yang mengejutkan. Setelah subjek sesudah 甚至 sering ada 也 atau 都.',
            },
            examples: [
              say(
                ['他', '很', '喜欢', '中国', '菜', '，', '甚至', '每', '天', '都', '吃', '。'],
                'He loves Chinese food; he even eats it every day.',
                'Ia sangat suka masakan Tiongkok, bahkan makan setiap hari.',
              ),
              say(
                ['这', '个', '新闻', '许多', '人', '都', '知道', '，', '甚至', '小孩儿', '也', '知道', '。'],
                'Many people know this news; even children know it.',
                'Banyak orang tahu berita ini, bahkan anak kecil juga tahu.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['超市', '里', '有', '各种', '水果', '。'],
            'The supermarket has all kinds of fruit.',
            'Di supermarket ada berbagai macam buah.',
          ),
          distractors: ['各地', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['中国', '各地', '的', '生活', '习惯', '一样', '吗', '？'],
            'Are living habits the same all over China?',
            'Apakah kebiasaan hidup di berbagai daerah Tiongkok sama?',
          ),
          options: [
            say(
              ['超市', '里', '有', '各种', '水果', '。'],
              'The supermarket has all kinds of fruit.',
              'Di supermarket ada berbagai macam buah.',
            ),
            say(
              ['他', '甚至', '没有', '时间', '吃', '饭', '。'],
              "He doesn't even have time to eat.",
              'Ia bahkan tidak punya waktu untuk makan.',
            ),
            say(
              ['不', '一样', '，', '拿', '吃', '饭', '来说', '，', '南方', '人', '喜欢', '吃', '米饭', '。'],
              'No: take eating, people in the south like rice.',
              'Tidak sama, ambil contoh makan, orang selatan suka nasi.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '多样', options: ['duōyàng', 'duóyàng', 'duōyáng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['中国', '各地', '的', '天气', '很', '不', '一样', '。'],
            'The weather is very different in different parts of China.',
            'Cuaca di berbagai daerah Tiongkok sangat berbeda.',
          ),
        },
        { kind: K.Write, word: '各地', char: '各' },
        { kind: K.Match, words: ['各地', '各种', '多样', '甚至'] },
      ],
    },
    {
      id: 'hsk4-u26-text',
      title: { en: 'Reading & writing: a village changes', id: 'Membaca & menulis: desa yang berubah' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U26_TEXT },
        { kind: K.ReadPassage, passage: U26_TEXT, question: { prompt: say(['记者', '的', '新闻', '写', '的', '是', '什么', '？'], 'What was the reporter\'s news story about?', 'Berita wartawan itu tentang apa?'), options: [say(['北京', '市区', '的', '一', '家', '饭馆'], 'A restaurant downtown', 'Sebuah restoran di pusat kota'),
          say(['北京', '郊区', '的', '一', '个', '农村'], 'A village in the suburbs of Beijing', 'Sebuah desa di pinggiran Beijing'),
          say(['丽娜', '的', '学校'], 'Rina\'s school', 'Sekolah Rina'),
          say(['印度尼西亚', '的', '农村'], 'A village in Indonesia', 'Sebuah desa di Indonesia')], answer: 1 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U26_TEXT, question: { prompt: say(['现在', '孩子', '们', '去', '上学', '要', '多', '长', '时间', '？'], 'How long does it take the children to get to school now?', 'Berapa lama anak-anak ke sekolah sekarang?'), options: [say(['三', '个', '多', '小时'], 'Over three hours', 'Lebih dari tiga jam'),
          say(['一', '个', '小时'], 'An hour', 'Satu jam'),
          say(['二', '十', '分钟', '左右'], 'About twenty minutes', 'Sekitar dua puluh menit'),
          say(['五', '分钟'], 'Five minutes', 'Lima menit')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U26_TEXT, question: { prompt: say(['回', '到', '村', '里', '的', '年轻', '人', '在', '做', '什么', '？'], 'What are the young people who came back doing?', 'Apa yang dilakukan anak muda yang kembali ke desa?'), options: [say(['在', '网上', '卖', '村', '里', '的', '水果'], 'Selling the village\'s fruit online', 'Menjual buah desa lewat internet'),
          say(['在', '城', '里', '开', '公共', '汽车'], 'Driving buses in the city', 'Menyopir bus di kota'),
          say(['做', '记者'], 'Working as reporters', 'Menjadi wartawan'),
          say(['在', '学校', '教', '书'], 'Teaching at the school', 'Mengajar di sekolah')], answer: 0 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U26_TALK, question: { prompt: say(['丽娜', '为什么', '想', '住', '在', '郊区', '？'], 'Why does Rina want to live in the suburbs?', 'Kenapa Rina ingin tinggal di pinggiran?'), options: [say(['郊区', '的', '东西', '便宜'], 'Things are cheap there', 'Barang di sana murah'),
          say(['她', '的', '公司', '在', '郊区'], 'Her company is there', 'Kantornya di sana'),
          say(['空气', '好', '，', '也', '比较', '安静'], 'The air is good and it\'s quieter', 'Udaranya bagus dan lebih tenang'),
          say(['李明', '住', '在', '郊区'], 'Li Ming lives there', 'Li Ming tinggal di sana')], answer: 2 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U26_TALK, question: { prompt: say(['李明', '为什么', '喜欢', '市区', '？'], 'Why does Li Ming like downtown?', 'Kenapa Li Ming suka pusat kota?'), options: [say(['市区', '很', '安静'], 'It\'s quiet', 'Tenang'),
          say(['吃', '饭', '和', '买', '东西', '都', '很', '方便'], 'Eating out and shopping are convenient', 'Makan dan belanja praktis'),
          say(['市区', '的', '房子', '很', '便宜'], 'Housing is cheap', 'Rumahnya murah'),
          say(['他', '不', '会', '坐', '地铁'], 'He can\'t take the underground', 'Dia tidak bisa naik kereta bawah tanah')], answer: 1 }, part: { index: 2, of: 2 } },
        { kind: K.Order, items: [say(['十', '年', '前', '，', '这个', '村', '只有', '一', '条', '小', '路', '。'], 'Ten years ago the village had only one small road.', 'Sepuluh tahun lalu desa itu hanya punya satu jalan kecil.'),
          say(['现在', '村', '里', '有', '了', '大', '路', '和', '公共', '汽车', '站', '。'], 'Now it has a big road and a bus stop.', 'Sekarang ada jalan besar dan halte bus.'),
          say(['孩子', '们', '上学', '方便', '多', '了', '。'], 'Going to school is much easier for the children.', 'Anak-anak jauh lebih mudah ke sekolah.'),
          say(['一些', '年轻', '人', '从', '城', '里', '回', '到', '了', '村', '里', '。'], 'Some young people came back from the city.', 'Beberapa anak muda kembali dari kota.'),
          say(['他们', '在', '网上', '卖', '水果', '，', '收入', '增加', '了', '。'], 'They sell fruit online, and their income has grown.', 'Mereka menjual buah lewat internet, dan penghasilan mereka naik.')], hint: { en: 'Put the news story in order.', id: 'Urutkan berita ini.' } },
        { kind: K.Compose, word: '甚至', model: say(['他', '工作', '太', '忙', '了', '，', '甚至', '周末', '也', '不', '休息', '。'], 'He\'s so busy he doesn\'t even rest at weekends.', 'Dia sangat sibuk, bahkan akhir pekan pun tidak istirahat.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Describe a change you have seen in your home town or city: what was it like before, what is it like now, and what do you think? Write at least 80 characters.', id: 'Ceritakan perubahan yang kamu lihat di kampung halaman atau kotamu: dulu bagaimana, sekarang bagaimana, dan apa pendapatmu? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['变化', '普遍', '甚至'], checklist: [{ en: 'I said what it was like before.', id: 'Aku menyebutkan keadaan dulu.' }, { en: 'I gave an example (拿……来说).', id: 'Aku memberi contoh (拿……来说).' }, { en: 'I said what I think of the change.', id: 'Aku menyebutkan pendapatku tentang perubahan itu.' }], model: [say(['我', '的', '家', '在', '雅加达', '，', '这', '几', '年', '那里', '的', '变化', '很', '大', '。'], 'My home is in Jakarta, and it has changed a lot in recent years.', 'Rumahku di Jakarta, dan beberapa tahun ini banyak berubah.'),
          say(['拿', '坐', '车', '来说', '，', '以前', '路上', '的', '车', '太', '多', '，', '上班', '要', '花', '两', '个', '小时', '。'], 'Take getting around: there used to be too many cars, and getting to work took two hours.', 'Ambil contoh transportasi: dulu terlalu banyak mobil, berangkat kerja butuh dua jam.'),
          say(['现在', '有', '了', '地铁', '，', '很', '多', '人', '都', '坐', '地铁', '上班', '，', '甚至', '老人', '也', '喜欢', '坐', '。'], 'Now there\'s an underground, lots of people take it to work, and even old people like it.', 'Sekarang ada kereta bawah tanah, banyak orang naik itu ke kantor, bahkan orang tua juga suka.'),
          say(['在', '网上', '买', '东西', '也', '越', '来', '越', '普遍', '了', '。'], 'Shopping online has also become more and more common.', 'Belanja lewat internet juga makin umum.'),
          say(['我', '觉得', '这些', '变化', '让', '生活', '方便', '了', '很', '多', '。'], 'I think these changes have made life much more convenient.', 'Menurutku perubahan ini membuat hidup jauh lebih mudah.')] },
      ],
    },
    {
      id: 'hsk4-u26-l7',
      title: { en: 'Review: reading the news', id: 'Ulasan: membaca berita' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '记者', options: ['记者', '社会', '广告'] },
        { kind: K.Listen, word: '提供', options: ['提供', '推出', '普通'] },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            [
              '记者',
              '调查',
              '了',
              '一',
              '个',
              '农村',
              '。',
              '十',
              '年',
              '前',
              '，',
              '村',
              '里',
              '只_zhi',
              '有',
              '少量',
              '的',
              '汽车',
              '。',
              '现在',
              '，',
              '村',
              '里',
              '的',
              '汽车',
              '增加',
              '了',
              '很',
              '多',
              '，',
              '甚至',
              '比',
              '郊区',
              '还',
              '多',
              '。',
              '许多',
              '年轻',
              '人',
              '也',
              '回',
              '村',
              '里',
              '工作',
              '了',
              '。',
              '现在',
              '村',
              '里',
              '的',
              '汽车',
              '怎么样',
              '？',
            ],
            'A reporter looked into a village. Ten years ago there were only a few cars there. Now the number of cars has gone up a lot, and there are even more than in the suburbs. Many young people have also come back to work in the village. How about the cars in the village now?',
            'Seorang wartawan menyelidiki sebuah desa. Sepuluh tahun lalu di desa hanya ada sedikit mobil. Sekarang mobil di desa bertambah banyak, bahkan lebih banyak daripada di pinggiran kota. Banyak anak muda juga kembali bekerja di desa. Bagaimana mobil di desa sekarang?',
          ),
          options: [
            say(['还是', '很', '少', '。'], 'Still very few.', 'Masih sangat sedikit.'),
            say(['村', '里', '没有', '汽车', '。'], 'There are no cars in the village.', 'Di desa tidak ada mobil.'),
            say(
              ['增加', '了', '很', '多', '，', '比', '郊区', '还', '多', '。'],
              'Many more, even more than in the suburbs.',
              'Bertambah banyak, lebih banyak daripada di pinggiran.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['许多', '年轻', '人', '回', '农村', '工作', '了', '。'],
            'Many young people have gone back to work in the countryside.',
            'Banyak anak muda kembali bekerja di pedesaan.',
          ),
          distractors: ['甚至', '城'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['现在', '社会', '上', '有', '什么', '新', '变化', '？'],
            'What new changes are there in society now?',
            'Ada perubahan baru apa di masyarakat sekarang?',
          ),
          options: [
            say(['我', '平常', '七', '点', '起床', '。'], 'I usually get up at seven.', 'Biasanya saya bangun jam tujuh.'),
            say(
              ['用', '手机', '买', '东西', '越', '来', '越', '普遍', '了', '。'],
              'Buying things with phones is more and more common.',
              'Belanja pakai ponsel makin umum.',
            ),
            say(['这', '种', '鸟', '很', '少见', '。'], 'This kind of bird is rare.', 'Burung jenis ini jarang terlihat.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '增加', options: ['zēngjiā', 'zèngjiā', 'zēngjiá'] },
        {
          kind: K.Speak,
          sentence: say(
            ['记者', '调查', '了', '农村', '的', '变化', '。'],
            'The reporter looked into the changes in the countryside.',
            'Wartawan menyelidiki perubahan di pedesaan.',
          ),
        },
        { kind: K.Write, word: '推出', char: '推' },
        { kind: K.Match, words: ['社会', '广告', '提供', '城', '土'] },
      ],
    },
  ],
};
