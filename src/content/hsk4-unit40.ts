import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** U40_TEXT is the short text of the unit's reading & writing lesson. */
const U40_TEXT: Passage = {
  title: { en: 'Looking back on the year', id: 'Menengok tahun ini' },
  lines: [
    { sentence: say(['这', '一', '年', '，', '是', '丽娜', '在', '北京', '过', '得', '最', '丰富', '的', '一', '年', '。'], 'This was Rina\'s fullest year in Beijing.', 'Tahun ini adalah tahun paling berwarna bagi Rina di Beijing.') },
    { sentence: say(['第', '二', '学期', '，', '她', '和', '同学', '在', '学校', '外面', '租', '了', '房子', '，', '开始', '自己', '照顾', '自己', '。'], 'In the second term she rented a flat off campus with a classmate and started looking after herself.', 'Pada semester kedua dia menyewa rumah di luar kampus bersama teman dan mulai mengurus diri sendiri.') },
    { sentence: say(['暑假', '的', '时候', '，', '她', '去', '了', '很', '多', '地方', '旅游', '，', '看', '到', '了', '中国', '不同', '地方', '的', '样子', '。'], 'In the summer holiday she travelled to many places and saw what different parts of China are like.', 'Saat liburan musim panas dia berwisata ke banyak tempat dan melihat wajah berbagai daerah di Tiongkok.') },
    { sentence: say(['新', '学期', '，', '她', '当', '了', '队长', '，', '带', '着', '同学', '们', '在', '中文', '比赛', '中', '获得', '了', '第', '二', '名', '。'], 'In the new term she became team captain and led her classmates to second place in the Chinese contest.', 'Di semester baru dia menjadi kapten dan membawa timnya meraih juara dua lomba bahasa Mandarin.') },
    { sentence: say(['后来', '，', '她', '在', '海天', '公司', '打工', '，', '学', '会', '了', '怎么', '跟', '同事', '和', '顾客', '交流', '。'], 'Later she worked part-time at Haitian and learned how to communicate with colleagues and customers.', 'Kemudian dia bekerja paruh waktu di Haitian dan belajar cara berkomunikasi dengan rekan dan pelanggan.') },
    { sentence: say(['尽管', '遇到', '过_guo', '很', '多', '困难', '，', '但是', '她', '从来', '没有', '放弃', '。'], 'Although she ran into many difficulties, she never gave up.', 'Meski menghadapi banyak kesulitan, dia tidak pernah menyerah.') },
    { sentence: say(['随着', '时间', '过去', '，', '她', '不仅', '中文', '进', '步', '了', '，', '而且', '变', '得', '更加', '自信', '了', '。'], 'As time went by, not only did her Chinese improve, she also became more confident.', 'Seiring waktu, bukan hanya bahasa Mandarinnya yang maju, dia juga makin percaya diri.') },
    { sentence: say(['现在', '，', '公司', '给', '了', '她', '一', '个', '去', '雅加达', '工作', '的', '机会', '。'], 'Now the company has offered her a chance to work in Jakarta.', 'Sekarang perusahaan memberinya kesempatan bekerja di Jakarta.') },
    { sentence: say(['无论', '她', '最后', '怎么', '决定', '，', '这', '一', '年', '都', '是', '她', '人生', '中', '难忘', '的', '一', '段', '时间', '。'], 'Whatever she finally decides, this year will be an unforgettable time in her life.', 'Apa pun keputusannya nanti, tahun ini adalah masa yang tak terlupakan dalam hidupnya.') },
  ],
};

/** U40_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U40_TALK: Passage = {
  title: { en: 'One last walk', id: 'Jalan-jalan terakhir' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '还', '记得', '我们', '第', '一', '次', '见面', '的', '时候', '吗', '？'], 'Rina, do you remember when we first met?', 'Rina, masih ingat waktu kita pertama bertemu?') },
    { speaker: Character.Rina, sentence: say(['记得', '，', '那', '时候', '我', '的', '中文', '很', '差', '，', '你', '说', '的', '中文', '我', '往往', '听', '不', '懂', '。'], 'Yes. My Chinese was poor then, and I often couldn\'t understand you.', 'Ingat. Waktu itu bahasa Mandarinku jelek, aku sering tidak mengerti kamu.') },
    { speaker: Character.Li, sentence: say(['现在', '你', '说', '得', '比', '我', '还', '快', '了', '。'], 'Now you speak even faster than me.', 'Sekarang kamu bicara lebih cepat dariku.') },
    { speaker: Character.Rina, sentence: say(['哪里', '！', '这', '都', '是', '因为', '你们', '一直', '帮', '我', '。'], 'Not at all! It\'s all because you\'ve always helped me.', 'Ah, tidak! Itu semua karena kalian selalu membantuku.') },
    { speaker: Character.Li, sentence: say(['去', '雅加达', '的', '事', '，', '你', '考虑', '得', '怎么样', '了', '？'], 'How\'s your thinking going about Jakarta?', 'Bagaimana pertimbanganmu soal Jakarta?') },
    { speaker: Character.Rina, sentence: say(['我', '还', '在', '想', '。', '不管', '去', '不', '去', '，', '我们', '都', '是', '好', '朋友', '。'], 'I\'m still thinking. Whether I go or not, we\'ll always be good friends.', 'Aku masih berpikir. Pergi atau tidak, kita tetap teman baik.') },
  ],
};
/**
 * HSK4_UNIT40 is the HSK 4 review unit: it teaches no new words and revisits
 * level-4 words and grammar from units 1–39, one lesson per stretch of the
 * story (study and daily life, travel, feelings and society, work, farewell).
 * Grammar recap cards: 〔四级 307〕, 〔四级 325〕, 〔四级 297〕, 〔四级 317〕,
 * 〔四级 283〕, 〔四级 334〕. All text is original.
 */
export const HSK4_UNIT40: Unit = {
  id: 'hsk4-u40',
  level: 4,
  title: { en: 'HSK 4 review', id: 'Ulasan HSK 4' },
  scene: {
    en: "Before leaving Beijing, Rina looks back on everything she learned this year",
    id: 'Sebelum meninggalkan Beijing, Rina mengulang semua yang ia pelajari tahun ini',
  },
  goal: {
    en: 'I can use the main HSK 4 grammar to talk about study, travel, feelings and work.',
    id: 'Saya bisa memakai tata bahasa utama HSK 4 untuk membicarakan belajar, perjalanan, perasaan, dan pekerjaan.',
  },
  emblem: '复习',
  lessons: [
    {
      id: 'hsk4-u40-l1',
      title: { en: 'Review: study and daily life', id: 'Ulasan: belajar dan kehidupan sehari-hari' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '积累', options: ['积累', '继续', '计划'] },
        { kind: K.ChooseHanzi, word: '咳嗽', options: ['咳嗽', '难受', '体检'] },
        { kind: K.Listen, word: '堵车', options: ['堵车', '打车', '停车'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 307〕 A 不如 B (review)', id: '〔四级 307〕 A 不如 B (ulasan)' },
            pattern: 'A 不如 B（+ adjective）',
            rule: {
              en: 'A 不如 B means "A is not as good as B". Add an adjective to say in what way: 打车不如坐地铁快 "a taxi is not as fast as the subway".',
              id: 'A 不如 B berarti "A tidak sebaik B". Tambahkan kata sifat untuk menyatakan dalam hal apa: 打车不如坐地铁快 "naik taksi tidak secepat naik kereta bawah tanah".',
            },
            examples: [
              say(['堵车', '的', '时候', '，', '打车', '不如', '坐', '地铁', '快', '。'], 'When the roads are jammed, a taxi is slower than the subway.', 'Saat macet, naik taksi tidak secepat naik kereta bawah tanah.'),
              say(['这', '家', '的', '饺子', '不如', '那', '家', '好吃', '。'], "This shop's dumplings aren't as good as that one's.", 'Pangsit di sini tidak seenak di sana.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['考试', '前', '我', '紧张', '得', '连', '饭', '都', '吃', '不', '下', '。'],
            'Before the exam I was so nervous I could not even eat.',
            'Sebelum ujian saya begitu tegang sampai tidak bisa makan.',
          ),
          distractors: ['不如', '质量'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '上', '个', '星期', '我', '在', '网上', '买', '了', '一', '件', '外套', '。',
              '打折', '以后', '，', '价格', '很', '便宜', '。',
              '可是', '质量', '一般', '，', '穿', '了', '两', '天', '就', '坏', '了', '。',
              '网购', '便宜', '是', '便宜', '，', '就是', '质量', '不', '太', '好', '。',
              '丽娜', '觉得', '网购', '怎么样', '？',
            ],
            'Last week I bought a coat online. With the discount it was cheap. But the quality was poor; it broke after two days. Online shopping is cheap all right, but the quality is not great. What does Rina think of online shopping?',
            'Minggu lalu saya membeli jaket di internet. Setelah diskon, harganya murah. Tapi kualitasnya biasa, baru dipakai dua hari sudah rusak. Belanja online memang murah, hanya saja kualitasnya kurang bagus. Bagaimana pendapat Rina tentang belanja online?',
          ),
          options: [
            say(['又', '便宜', '又', '好', '。'], 'Cheap and good.', 'Murah dan bagus.'),
            say(['便宜', '，', '可是', '质量', '不', '太', '好', '。'], 'Cheap, but the quality is not great.', 'Murah, tapi kualitasnya kurang bagus.'),
            say(['很', '贵', '，', '质量', '也', '不', '好', '。'], 'Expensive, and poor quality too.', 'Mahal, kualitasnya juga jelek.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '每', '天', '怎么', '去', '学校', '？'], 'How do you get to school every day?', 'Bagaimana kamu pergi ke sekolah setiap hari?'),
          options: [
            say(['我', '的', '房间', '很', '乱', '。'], 'My room is a mess.', 'Kamar saya berantakan.'),
            say(['坐', '地铁', '，', '打车', '不如', '坐', '地铁', '快', '。'], 'By subway. A taxi is not as fast as the subway.', 'Naik kereta bawah tanah, taksi tidak secepat itu.'),
            say(['这', '个', '菜', '的', '味道', '很', '好', '。'], 'This dish tastes good.', 'Masakan ini enak.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '紧张', options: ['jǐnzhāng', 'jīnzhāng', 'jǐnzhàng'] },
        {
          kind: K.Speak,
          sentence: say(['我', '每', '天', '积累', '十', '个', '词语', '。'], 'Every day I build up ten new words.', 'Setiap hari saya mengumpulkan sepuluh kosakata.'),
        },
        { kind: K.Write, word: '紧张', char: '紧' },
        { kind: K.Match, words: ['积累', '紧张', '质量', '味道', '收拾'] },
      ],
    },
    {
      id: 'hsk4-u40-l2',
      title: { en: 'Review: travel and nature', id: 'Ulasan: perjalanan dan alam' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '污染', options: ['污染', '保护', '环保'] },
        { kind: K.Listen, word: '航班', options: ['航班', '上班', '下班'] },
        { kind: K.ChooseHanzi, word: '月饼', options: ['月饼', '饼干', '面包'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 325〕 ……，否则…… (review)', id: '〔四级 325〕 ……，否则…… (ulasan)' },
            pattern: 'A，否则 B',
            rule: {
              en: '否则 means "otherwise": do A, or else B will happen. B is usually something bad, and often has 就 or 会.',
              id: '否则 berarti "kalau tidak": lakukan A, kalau tidak B akan terjadi. B biasanya hal buruk, sering dengan 就 atau 会.',
            },
            examples: [
              say(['快', '一点儿', '，', '否则', '就', '来不及', '了', '。'], "Hurry up, or we'll be too late.", 'Cepatlah, kalau tidak kita terlambat.'),
              say(['我们', '要', '保护', '地球', '，', '否则', '空气', '会', '越', '来', '越', '差', '。'], 'We must protect the earth, or the air will get worse and worse.', 'Kita harus melindungi bumi, kalau tidak udaranya makin buruk.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['这里', '的', '风景', '使', '人', '难忘', '。'], 'The scenery here is unforgettable.', 'Pemandangan di sini tak terlupakan.'),
          distractors: ['否则', '航班'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '暑假', '我们', '去', '旅行', '。', '我们', '的', '航班', '是', '早上', '八', '点', '的', '，',
              '可是', '路上', '堵车', '，', '我们', '差点儿', '来不及', '。',
              '到', '了', '以后', '，', '那里', '的', '风景', '太', '美', '了', '，', '空气', '也', '很', '好', '。',
              '我', '觉得', '我们', '应该', '保护', '大自然', '。',
              '他们', '为什么', '差点儿', '来不及', '？',
            ],
            'We went travelling in the summer holidays. Our flight was at eight in the morning, but the roads were jammed and we almost missed it. When we got there, the scenery was beautiful and the air was clean. I think we should protect nature. Why did they almost miss the flight?',
            'Liburan musim panas kami jalan-jalan. Penerbangan kami jam delapan pagi, tapi jalan macet dan kami hampir terlambat. Setelah sampai, pemandangannya indah sekali dan udaranya bagus. Menurut saya kita harus melindungi alam. Mengapa mereka hampir terlambat?',
          ),
          options: [
            say(['因为', '风景', '太', '美', '了', '。'], 'Because the scenery was too beautiful.', 'Karena pemandangannya terlalu indah.'),
            say(['因为', '空气', '不', '好', '。'], 'Because the air was bad.', 'Karena udaranya buruk.'),
            say(['因为', '路上', '堵车', '。'], 'Because the roads were jammed.', 'Karena jalan macet.'),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['昨天', '的', '京剧', '演', '得', '怎么样', '？'], "How was yesterday's Peking opera?", 'Bagaimana pertunjukan opera Peking kemarin?'),
          options: [
            say(['非常', '精彩', '，', '我', '很', '激动', '。'], 'Wonderful. I was really excited.', 'Luar biasa, saya sangat bersemangat.'),
            say(['我们', '的', '航班', '是', '八', '点', '的', '。'], 'Our flight is at eight.', 'Penerbangan kami jam delapan.'),
            say(['空气', '污染', '很', '严重', '。'], 'Air pollution is serious.', 'Polusi udara sangat parah.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '风景', options: ['fēngjǐng', 'fèngjǐng', 'fēngjìng'] },
        {
          kind: K.Speak,
          sentence: say(['快', '一点儿', '，', '否则', '就', '来不及', '了', '。'], "Hurry up, or we'll be too late.", 'Cepatlah, kalau tidak kita terlambat.'),
        },
        { kind: K.Write, word: '风景', char: '景' },
        { kind: K.Match, words: ['航班', '风景', '污染', '精彩', '庆祝'] },
      ],
    },
    {
      id: 'hsk4-u40-l3',
      title: { en: 'Review: feelings and society', id: 'Ulasan: perasaan dan masyarakat' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '尊重', options: ['尊重', '批评', '表扬'] },
        { kind: K.Listen, word: '记者', options: ['记者', '记得', '小说'] },
        { kind: K.ChooseHanzi, word: '排队', options: ['排队', '球队', '报名'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 297〕 难道……吗？ (review)', id: '〔四级 297〕 难道……吗？ (ulasan)' },
            pattern: '难道 … 吗？',
            rule: {
              en: '难道……吗？ is a rhetorical question that shows surprise or doubt: the speaker expects the opposite answer. 难道你不知道吗？ means "Surely you know!"',
              id: '难道……吗？ adalah pertanyaan retoris yang menunjukkan heran atau ragu: pembicara mengharapkan jawaban sebaliknya. 难道你不知道吗？ berarti "Masa kamu tidak tahu!"',
            },
            examples: [
              say(['你', '不', '说话', '，', '难道', '你', '生气', '了', '吗', '？'], "You're not talking. Don't tell me you're angry?", 'Kamu diam saja, masa kamu marah?'),
              say(['这', '件', '事', '大家', '都', '知道', '，', '难道', '你', '不', '知道', '吗', '？'], 'Everyone knows about this. Surely you know?', 'Semua orang tahu hal ini, masa kamu tidak tahu?'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 317〕 不仅……，而且…… (review)', id: '〔四级 317〕 不仅……，而且…… (ulasan)' },
            pattern: '不仅 A，而且 / 还 B',
            rule: {
              en: '不仅 A，而且 B means "not only A, but also B". B goes one step further than A.',
              id: '不仅 A，而且 B berarti "tidak hanya A, tetapi juga B". B selangkah lebih jauh dari A.',
            },
            examples: [
              say(['科技', '不仅', '改变', '了', '生活', '，', '而且', '产生', '了', '新', '问题', '。'], 'Technology has not only changed our lives but also created new problems.', 'Teknologi tidak hanya mengubah hidup, tetapi juga menimbulkan masalah baru.'),
              say(['这', '家', '饭馆', '的', '菜', '不仅', '好吃', '，', '而且', '很', '便宜', '。'], "This restaurant's food is not only tasty but also cheap.", 'Masakan di restoran ini tidak hanya enak, tetapi juga murah.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['不管', '结果', '怎么样', '，', '我们', '都', '要', '好好', '准备', '。'],
            'Whatever the result, we must prepare well.',
            'Apa pun hasilnya, kita harus bersiap dengan baik.',
          ),
          distractors: ['难道', '而且'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            [
              '李明', '和', '丽娜', '之间', '有', '一', '个', '误会', '。', '李明', '以为', '丽娜', '生气', '了', '。',
              '后来', '他们', '互相', '道歉', '，', '原谅', '了', '对方', '。', '现在', '他们', '的', '友情', '更', '深', '了', '。',
              '后来', '他们', '怎么样', '了', '？',
            ],
            'There was a misunderstanding between Li Ming and Rina. Li Ming thought Rina was angry. Later they apologised to each other and forgave each other. Now their friendship is even deeper. What happened to them later?',
            'Ada salah paham antara Li Ming dan Rina. Li Ming mengira Rina marah. Kemudian mereka saling meminta maaf dan saling memaafkan. Sekarang persahabatan mereka makin dalam. Bagaimana mereka kemudian?',
          ),
          options: [
            say(['他们', '不', '说话', '了', '。'], 'They stopped talking.', 'Mereka tidak bicara lagi.'),
            say(['他们', '原谅', '了', '对方', '，', '友情', '更', '深', '了', '。'], 'They forgave each other, and their friendship grew deeper.', 'Mereka saling memaafkan, persahabatannya makin dalam.'),
            say(['丽娜', '批评', '了', '李明', '。'], 'Rina criticised Li Ming.', 'Rina mengkritik Li Ming.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '原谅', options: ['yuánliàng', 'yuǎnliàng', 'yuánliáng'] },
        {
          kind: K.Speak,
          sentence: say(['这', '件', '事', '大家', '都', '知道', '，', '难道', '你', '不', '知道', '吗', '？'], 'Everyone knows about this. Surely you know?', 'Semua orang tahu hal ini, masa kamu tidak tahu?'),
        },
        { kind: K.Write, word: '误会', char: '误' },
        { kind: K.Match, words: ['误会', '原谅', '尊重', '报名', '科技'] },
      ],
    },
    {
      id: 'hsk4-u40-l4',
      title: { en: 'Review: working life', id: 'Ulasan: dunia kerja' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '负责', options: ['负责', '任务', '加班'] },
        { kind: K.Listen, word: '出差', options: ['出差', '出发', '出租车'] },
        { kind: K.ChooseHanzi, word: '签证', options: ['签证', '证件', '梦想'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 283〕 为了……而…… (review)', id: '〔四级 283〕 为了……而…… (ulasan)' },
            pattern: '为了 + goal + 而 + verb',
            rule: {
              en: '为了……而…… links a goal with what you do for it: 为了梦想而努力 "work hard for a dream". It is more formal than 为了 alone.',
              id: '为了……而…… menghubungkan tujuan dengan usaha untuknya: 为了梦想而努力 "berusaha demi impian". Lebih formal daripada 为了 saja.',
            },
            examples: [
              say(['丽娜', '为了', '梦想', '而', '努力', '。'], 'Rina works hard for her dream.', 'Rina berusaha demi impiannya.'),
              say(['我们', '为了', '保护', '地球', '而', '节约', '用', '水', '。'], 'We save water to protect the earth.', 'Kita menghemat air demi melindungi bumi.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['即使', '压力', '很', '大', '，', '我', '也', '不', '会', '放弃', '。'],
            "Even if the pressure is great, I won't give up.",
            'Meskipun tekanannya besar, saya tidak akan menyerah.',
          ),
          distractors: ['任务', '而'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '丽娜', '在', '一', '家', '中国', '公司', '打工', '。', '她', '负责', '和', '印度尼西亚', '的', '顾客', '联系', '。',
              '工作', '很', '忙', '，', '有时', '还', '要', '加班', '和', '出差', '。',
              '尽管', '压力', '很', '大', '，', '但是', '她', '学', '到', '了', '很', '多', '。',
              '丽娜', '在', '公司', '负责', '什么', '？',
            ],
            'Rina works at a Chinese company. She is in charge of keeping in touch with customers in Indonesia. The work is busy; sometimes she has to work overtime and go on business trips. Even though the pressure is great, she has learned a lot. What is Rina in charge of at the company?',
            'Rina bekerja di sebuah perusahaan Tiongkok. Dia bertanggung jawab menghubungi pelanggan di Indonesia. Pekerjaannya sibuk, kadang harus lembur dan dinas ke luar kota. Meskipun tekanannya besar, dia belajar banyak. Rina bertanggung jawab atas apa di perusahaan?',
          ),
          options: [
            say(['和', '印度尼西亚', '的', '顾客', '联系', '。'], 'Keeping in touch with customers in Indonesia.', 'Menghubungi pelanggan di Indonesia.'),
            say(['办理', '签证', '。'], 'Handling visas.', 'Mengurus visa.'),
            say(['给', '大家', '做', '饭', '。'], 'Cooking for everyone.', 'Memasak untuk semua orang.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['明天', '面试', '，', '你', '紧张', '吗', '？'], 'Your interview is tomorrow. Are you nervous?', 'Besok wawancara, kamu tegang?'),
          options: [
            say(['我', '去', '出差', '了', '。'], 'I went on a business trip.', 'Saya pergi dinas.'),
            say(['有', '什么', '好', '紧张', '的', '？', '我', '已经', '准备', '好', '了', '。'], "What's there to be nervous about? I'm ready.", 'Apa yang perlu ditegangkan? Saya sudah siap.'),
            say(['我', '的', '职业', '是', '律师', '。'], "I'm a lawyer.", 'Pekerjaan saya pengacara.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '梦想', options: ['mèngxiǎng', 'méngxiǎng', 'mèngxiāng'] },
        {
          kind: K.Speak,
          sentence: say(['即使', '压力', '很', '大', '，', '我', '也', '不', '会', '放弃', '。'], "Even if the pressure is great, I won't give up.", 'Meskipun tekanannya besar, saya tidak akan menyerah.'),
        },
        { kind: K.Write, word: '职业', char: '职' },
        { kind: K.Match, words: ['面试', '任务', '加班', '签证', '职业'] },
      ],
    },
    {
      id: 'hsk4-u40-text',
      title: { en: 'Reading & writing: my second year in Beijing', id: 'Membaca & menulis: tahun keduaku di Beijing' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U40_TEXT },
        { kind: K.ReadPassage, passage: U40_TEXT, question: { prompt: say(['第', '二', '学期', '丽娜', '住', '在', '哪儿', '？'], 'Where did Rina live in the second term?', 'Di mana Rina tinggal pada semester kedua?'), options: [say(['李明', '家'], 'At Li Ming\'s', 'Di rumah Li Ming'),
          say(['在', '学校', '外面', '租', '的', '房子'], 'In a flat she rented off campus', 'Di rumah sewa di luar kampus'),
          say(['刘', '老师', '家'], 'At Teacher Liu\'s', 'Di rumah Pak Liu'),
          say(['公司'], 'At the company', 'Di kantor')], answer: 1 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U40_TEXT, question: { prompt: say(['丽娜', '在', '中文', '比赛', '中', '怎么样', '？'], 'How did Rina do in the Chinese contest?', 'Bagaimana hasil Rina di lomba bahasa Mandarin?'), options: [say(['获得', '了', '第', '一', '名'], 'Won first place', 'Juara satu'),
          say(['没有', '参加'], 'Didn\'t take part', 'Tidak ikut'),
          say(['当', '了', '队长', '，', '获得', '了', '第', '二', '名'], 'Was captain and won second place', 'Menjadi kapten dan juara dua'),
          say(['只_zhi', '进入', '了', '第', '一', '场', '比赛'], 'Only got into the first round', 'Hanya masuk babak pertama')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U40_TEXT, question: { prompt: say(['这', '一', '年', '丽娜', '有', '什么', '变化', '？'], 'How did Rina change this year?', 'Apa perubahan Rina tahun ini?'), options: [say(['不', '喜欢', '北京', '了'], 'She stopped liking Beijing', 'Tidak suka Beijing lagi'),
          say(['放弃', '了', '中文'], 'She gave up Chinese', 'Berhenti belajar Mandarin'),
          say(['变', '得', '更', '害羞', '了'], 'She became shyer', 'Makin pemalu'),
          say(['中文', '进', '步', '了', '，', '更加', '自信', '了'], 'Her Chinese improved and she grew more confident', 'Bahasa Mandarinnya maju dan makin percaya diri')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U40_TALK, question: { prompt: say(['丽娜', '刚', '认识', '李明', '的', '时候', '，', '中文', '怎么样', '？'], 'What was Rina\'s Chinese like when she first met Li Ming?', 'Bagaimana bahasa Mandarin Rina waktu baru kenal Li Ming?'), options: [say(['很', '差', '，', '往往', '听', '不', '懂'], 'Poor, she often couldn\'t understand', 'Jelek, sering tidak mengerti'),
          say(['已经', '很', '好', '了'], 'Already good', 'Sudah bagus'),
          say(['比', '李明', '说', '得', '快'], 'Faster than Li Ming', 'Lebih cepat dari Li Ming'),
          say(['一', '句', '都', '不', '会', '说'], 'She couldn\'t say a word', 'Satu kalimat pun tidak bisa')], answer: 0 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U40_TALK, question: { prompt: say(['丽娜', '决定', '去', '雅加达', '了', '吗', '？'], 'Has Rina decided to go to Jakarta?', 'Apakah Rina sudah memutuskan ke Jakarta?'), options: [say(['决定', '去', '了'], 'Yes', 'Sudah'),
          say(['决定', '不', '去', '了'], 'She won\'t go', 'Tidak jadi'),
          say(['李明', '不', '让', '她', '去'], 'Li Ming won\'t let her', 'Li Ming melarang'),
          say(['还', '在', '想'], 'She\'s still thinking', 'Masih berpikir')], answer: 3 }, part: { index: 2, of: 2 } },
        { kind: K.Order, items: [say(['丽娜', '和', '同学', '在', '学校', '外面', '租', '了', '房子', '。'], 'Rina rented a flat off campus with a classmate.', 'Rina menyewa rumah di luar kampus bersama teman.'),
          say(['暑假', '的', '时候', '，', '她', '去', '了', '很', '多', '地方', '旅游', '。'], 'In the summer holiday she travelled to many places.', 'Saat liburan musim panas dia berwisata ke banyak tempat.'),
          say(['她', '在', '中文', '比赛', '中', '获得', '了', '第', '二', '名', '。'], 'She won second place in the Chinese contest.', 'Dia meraih juara dua lomba bahasa Mandarin.'),
          say(['她', '在', '海天', '公司', '打工', '。'], 'She worked part-time at Haitian.', 'Dia bekerja paruh waktu di Haitian.'),
          say(['公司', '给', '了', '她', '去', '雅加达', '工作', '的', '机会', '。'], 'The company offered her a job in Jakarta.', 'Perusahaan menawarinya bekerja di Jakarta.')], hint: { en: 'Put Rina\'s year in order.', id: 'Urutkan tahun Rina.' } },
        { kind: K.Compose, word: '无论', model: say(['无论', '工作', '多', '忙', '，', '他', '每', '天', '都', '给', '妈妈', '打电话', '。'], 'However busy work is, he calls his mum every day.', 'Sesibuk apa pun, dia menelepon ibunya setiap hari.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Look back on your Chinese learning so far: what have you done, what was hard, and what is your plan? Write at least 80 characters.', id: 'Tengok kembali belajar bahasa Mandarinmu sejauh ini: apa yang sudah kamu lakukan, apa yang sulit, dan apa rencanamu? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['不仅', '尽管', '无论'], checklist: [{ en: 'I said what I have learned or done.', id: 'Aku menyebutkan apa yang sudah kupelajari atau kulakukan.' }, { en: 'I said what was hard (尽管……，但是……).', id: 'Aku menyebutkan apa yang sulit (尽管……，但是……).' }, { en: 'I said my plan (无论……，都……).', id: 'Aku menyebutkan rencanaku (无论……，都……).' }], model: [say(['我', '学习', '中文', '已经', '两', '年', '了', '。'], 'I\'ve been learning Chinese for two years.', 'Aku sudah belajar bahasa Mandarin dua tahun.'),
          say(['现在', '我', '不仅', '能', '跟', '中国', '人', '聊', '天', '，', '而且', '能', '看', '懂', '简单', '的', '文章', '。'], 'Now I can not only chat with Chinese people but also read simple articles.', 'Sekarang aku tidak hanya bisa mengobrol dengan orang Tiongkok, tetapi juga bisa membaca artikel sederhana.'),
          say(['尽管', '汉字', '很', '难', '记', '，', '但是', '我', '每', '天', '都', '坚持', '写', '半', '个', '小时', '。'], 'Although characters are hard to remember, I keep writing for half an hour every day.', 'Meski hanzi sulit diingat, aku tetap menulis setengah jam setiap hari.'),
          say(['我', '的', '目标', '是', '明年', '去', '北京', '的', '大学', '留学', '。'], 'My goal is to study at a university in Beijing next year.', 'Targetku kuliah di universitas di Beijing tahun depan.'),
          say(['无论', '遇到', '什么', '困难', '，', '我', '都', '会', '继续', '努力', '。'], 'Whatever difficulties I meet, I\'ll keep working hard.', 'Apa pun kesulitannya, aku akan terus berusaha.')] },
      ],
    },
    {
      id: 'hsk4-u40-l5',
      title: { en: 'Review: people and farewells', id: 'Ulasan: orang dan perpisahan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '仍然', options: ['仍然', '偶尔', '本来'] },
        { kind: K.Listen, word: '眼镜', options: ['眼镜', '帽子', '外套'] },
        { kind: K.ChooseHanzi, word: '友谊', options: ['友谊', '友情', '感谢'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 334〕 就是……，也…… (review)', id: '〔四级 334〕 就是……，也…… (ulasan)' },
            pattern: '就是 A，也 B',
            rule: {
              en: '就是 A，也 B means "even if A, still B". Compare 尽管 A，但是 B: with 尽管, A is already true; with 就是, A may or may not happen.',
              id: '就是 A，也 B berarti "sekalipun A, tetap B". Bandingkan 尽管 A，但是 B: dengan 尽管, A sudah terjadi; dengan 就是, A belum tentu terjadi.',
            },
            examples: [
              say(['就是', '下', '雪', '，', '李明', '也', '去', '跑步', '。'], 'Even if it snows, Li Ming still goes running.', 'Sekalipun turun salju, Li Ming tetap lari.'),
              say(['尽管', '外边', '下', '雪', '了', '，', '但是', '李明', '还是', '去', '跑步', '了', '。'], 'Even though it was snowing, Li Ming still went running.', 'Meskipun di luar turun salju, Li Ming tetap pergi lari.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['随着', '时间', '过去', '，', '我们', '的', '友谊', '越', '来', '越', '深', '。'],
            'As time goes by, our friendship grows deeper and deeper.',
            'Seiring waktu, persahabatan kita makin dalam.',
          ),
          distractors: ['尽管', '仍然'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '下', '个', '月', '丽娜', '就', '要', '离开', '北京', '了', '。',
              '回忆', '在', '北京', '的', '日子', '，', '她', '觉得', '每', '一', '天', '都', '很', '难忘', '。',
              '她', '感谢', '老师', '和', '朋友', '们', '的', '帮助', '。',
              '李明', '说', '，', '她', '走', '的', '那', '天', '，', '他', '说', '什么', '也', '得_dei', '去', '机场', '送', '她', '。',
              '李明', '要', '做', '什么', '？',
            ],
            'Next month Rina will leave Beijing. Looking back on her days in Beijing, she feels every day was unforgettable. She thanks her teachers and friends for their help. Li Ming says that on the day she leaves, he must see her off at the airport no matter what. What is Li Ming going to do?',
            'Bulan depan Rina akan meninggalkan Beijing. Mengenang hari-hari di Beijing, ia merasa setiap hari tak terlupakan. Ia berterima kasih atas bantuan guru dan teman-teman. Li Ming bilang, pada hari Rina pergi, bagaimanapun juga ia harus mengantarnya ke bandara. Apa yang akan dilakukan Li Ming?',
          ),
          options: [
            say(['和', '丽娜', '一起', '去', '雅加达', '。'], 'Go to Jakarta with Rina.', 'Pergi ke Jakarta bersama Rina.'),
            say(['去', '机场', '送', '丽娜', '。'], 'See Rina off at the airport.', 'Mengantar Rina ke bandara.'),
            say(['给', '丽娜', '写', '信', '。'], 'Write Rina a letter.', 'Menulis surat untuk Rina.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(['这', '一', '年', '，', '你', '最', '想', '感谢', '谁', '？'], 'This year, who do you most want to thank?', 'Tahun ini, siapa yang paling ingin kamu terima kasihi?'),
          options: [
            say(['我', '偶尔', '戴', '帽子', '。'], 'I wear a hat now and then.', 'Saya kadang-kadang memakai topi.'),
            say(['我', '最', '想', '感谢', '我', '的', '老师', '和', '朋友', '们', '。'], 'I most want to thank my teachers and friends.', 'Saya paling ingin berterima kasih kepada guru dan teman-teman saya.'),
            say(['晚安', '！'], 'Good night!', 'Selamat malam!'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '偶尔', options: ["ǒu'ěr", "ōu'ěr", "ǒu'ér"] },
        {
          kind: K.Speak,
          sentence: say(['祝', '你', '一切', '顺利', '，', '我们', '的', '友谊', '永远', '不', '变', '！'], 'All the best to you. Our friendship will never change!', 'Semoga semuanya lancar, persahabatan kita tak akan berubah!'),
        },
        { kind: K.Write, word: '友谊', char: '谊' },
        { kind: K.Match, words: ['戴', '外套', '回忆', '感谢', '难忘'] },
      ],
    },
  ],
};
