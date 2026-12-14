import { Character, ExerciseKind as K, MaterialKind, OverhearSetting, type Material, type Passage, type Sentence, type Token, type Unit } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({
  tokens,
  gloss: { en, id },
});

/**
 * PAPER is an original humanities text in the style of a CSCA reading passage: the history of
 * paper and what it changed. It states only well-known general history, with no dates to memorise.
 */
const PAPER: Passage = {
  title: {
    en: 'How paper changed reading',
    id: 'Bagaimana kertas mengubah kegiatan membaca',
  },
  lines: [
    {
      sentence: say(
        [
          '在',
          '古代',
          '，',
          '人',
          '们',
          '常常',
          '把',
          '字',
          '写',
          '在',
          '竹子',
          '上',
          '，',
          '可是',
          '竹子',
          '很',
          '重',
          '，',
          '用',
          '起来',
          '很',
          '不',
          '方便',
          '。',
        ],
        'Long ago people often wrote on bamboo, but bamboo is heavy and awkward to use.',
        'Dulu orang sering menulis di bambu, tetapi bambu berat dan tidak praktis.',
      ),
    },
    {
      sentence: say(
        ['也', '有', '人', '用', '别的', '材料', '，', '可是', '价格', '太', '高', '，', '一般', '人', '用', '不', '起', '。'],
        'Some used other materials, but they cost too much for ordinary people.',
        'Ada juga yang memakai bahan lain, tetapi harganya terlalu mahal bagi orang biasa.',
      ),
    },
    {
      sentence: say(
        ['两', '千', '多', '年', '前', '，', '中国', '人', '已经', '会', '做', '纸', '了', '，', '后来', '做', '纸', '的', '方法', '不断', '改进', '。'],
        'Over two thousand years ago people in China could already make paper, and the method kept improving.',
        'Lebih dari dua ribu tahun lalu orang Tiongkok sudah bisa membuat kertas, lalu caranya terus disempurnakan.',
      ),
    },
    {
      sentence: say(
        ['这', '种', '纸', '材料', '便宜', '，', '又', '轻', '又', '好', '写', '，', '书', '也', '变', '得', '便宜', '了', '。'],
        'This paper was cheap to make, light and easy to write on, so books became cheaper too.',
        'Kertas ini bahannya murah, ringan, dan enak ditulisi, sehingga buku juga menjadi murah.',
      ),
    },
    {
      sentence: say(
        ['读书', '的', '人', '越', '来', '越', '多', '，', '知识', '也', '传播', '得', '越', '来', '越', '快', '。'],
        'More and more people read, and knowledge spread faster and faster.',
        'Semakin banyak orang membaca, dan pengetahuan menyebar semakin cepat.',
      ),
    },
    {
      sentence: say(
        ['所以', '人', '们', '常', '说', '，', '纸', '改变', '了', '人类', '记录', '和', '传播', '知识', '的', '方式', '。'],
        'That is why people say paper changed the way humans record and spread knowledge.',
        'Karena itu orang sering berkata, kertas mengubah cara manusia mencatat dan menyebarkan pengetahuan.',
      ),
    },
  ],
};

/** SPEED is an original science text: what speed means, explained with a worked example. */
const SPEED: Passage = {
  title: { en: 'What speed means', id: 'Apa arti kecepatan' },
  lines: [
    {
      sentence: say(
        ['速度', '说明', '一', '个', '东西', '运动', '得', '有', '多', '快', '。'],
        'Speed tells you how fast something moves.',
        'Kecepatan menunjukkan seberapa cepat sesuatu bergerak.',
      ),
    },
    {
      sentence: say(
        [
          '一',
          '辆',
          '车',
          '两',
          '个',
          '小时',
          '走',
          '了',
          '一',
          '百',
          '公里',
          '，',
          '它',
          '的',
          '平均',
          '速度',
          '就是',
          '每',
          '小时',
          '五',
          '十',
          '公里',
          '。',
        ],
        'If a car goes 100 km in two hours, its average speed is 50 km an hour.',
        'Jika mobil menempuh 100 km dalam dua jam, kecepatan rata-ratanya 50 km per jam.',
      ),
    },
    {
      sentence: say(
        ['如果', '距离', '不', '变', '，', '用', '的', '时间', '越', '短', '，', '速度', '就', '越', '快', '。'],
        'For the same distance, the shorter the time, the higher the speed.',
        'Untuk jarak yang sama, makin singkat waktunya, makin tinggi kecepatannya.',
      ),
    },
    {
      sentence: say(
        ['所以', '比较', '两', '个', '人', '谁', '跑', '得', '快', '，', '可以', '看', '他们', '跑', '同样', '的', '距离', '用', '了', '多少', '时间', '。'],
        'So to compare who runs faster, look at how long each takes over the same distance.',
        'Jadi untuk membandingkan siapa yang lebih cepat, lihat berapa lama masing-masing menempuh jarak yang sama.',
      ),
    },
  ],
};

/** MEMORY is the challenge text: an original short education passage with a clear point of view. */
const MEMORY: Passage = {
  title: {
    en: 'Remembering what you learn',
    id: 'Mengingat apa yang dipelajari',
  },
  lines: [
    {
      sentence: say(
        ['很', '多', '人', '以为', '，', '学习', '就是', '把', '知识', '记', '住', '。'],
        'Many people think learning just means memorising.',
        'Banyak orang mengira belajar itu sekadar menghafal.',
      ),
    },
    {
      sentence: say(
        ['可是', '研究', '发现', '，', '只_zhi', '记', '不', '用', '，', '知识', '很', '快', '就', '会', '忘', '。'],
        'But research finds that if you only memorise and never use it, you soon forget.',
        'Namun penelitian menemukan, kalau hanya dihafal tanpa dipakai, cepat lupa.',
      ),
    },
    {
      sentence: say(
        ['如果', '学', '了', '以后', '马上', '练习', '，', '或者', '讲', '给', '别人', '听', '，', '就', '能', '记得', '更', '久', '。'],
        'If you practise right away or explain it to someone else, you remember it longer.',
        'Kalau langsung berlatih atau menjelaskannya kepada orang lain, ingatannya lebih lama.',
      ),
    },
    {
      sentence: say(
        ['所以', '，', '好', '的', '学习', '方法', '不', '只是', '多', '读', '，', '更', '重要', '的', '是', '多', '用', '。'],
        'So a good way to learn is not only reading more but, more importantly, using more.',
        'Jadi cara belajar yang baik bukan hanya banyak membaca, tetapi yang lebih penting banyak memakai.',
      ),
    },
  ],
};

/** STEPS is a printed lab sheet with five steps, the kind of procedure science texts describe. */
const STEPS: Material = {
  kind: MaterialKind.Notice,
  title: say(['实验', '方法'], 'Method', 'Cara percobaan'),
  rows: [
    {
      words: say(['在', '杯子', '里', '倒', '一', '百', '克', '水'], 'Pour 100 g of water into a cup', 'Tuang 100 g air ke dalam gelas'),
      side: '1',
    },
    {
      words: say(['测', '一下', '水', '的', '温度', '，', '写', '下来'], 'Measure the water temperature and write it down', 'Ukur suhu air dan catat'),
      side: '2',
    },
    {
      words: say(['加热', '五', '分钟'], 'Heat for five minutes', 'Panaskan lima menit'),
      side: '3',
    },
    {
      words: say(['再', '测', '一', '次', '温度'], 'Measure the temperature again', 'Ukur suhunya sekali lagi'),
      side: '4',
    },
    {
      words: say(['重复', '三', '次', '，', '计算', '平均', '数'], 'Repeat three times and work out the average', 'Ulangi tiga kali dan hitung rata-ratanya'),
      side: '5',
    },
  ],
};

/**
 * CSCA_CHINESE_READING is unit 4 of the study line's CSCA prep pack. Rizky and Ayu practise the
 * reading-comprehension type of the CSCA Chinese test on original texts: a humanities passage on
 * the history of paper, a science passage on speed, a lab sheet and an education passage. Facts
 * about the test come only from the verified list in docs/study-plan-2.md. It teaches no new words.
 */
export const CSCA_CHINESE_READING: Unit = {
  id: 'csca-chinese-reading',
  level: 5,
  title: { en: 'Subject reading', id: 'Bacaan bidang studi' },
  scene: {
    en: 'Rizky and Ayu practise reading short history and science texts, the way the CSCA Chinese test asks',
    id: 'Rizky dan Ayu berlatih membaca teks pendek sejarah dan sains, seperti yang diminta tes bahasa Mandarin CSCA',
  },
  goal: {
    en: 'I can read a short history or science text in Chinese, find its main idea and key facts, and answer questions on it.',
    id: 'Saya bisa membaca teks pendek sejarah atau sains dalam bahasa Mandarin, menemukan gagasan utama dan fakta pentingnya, lalu menjawab pertanyaan.',
  },
  emblem: '读',
  lessons: [
    {
      id: 'csca-chinese-reading-l1',
      title: { en: 'CSCA reading: key words', id: 'Bacaan CSCA: kata kunci' },
      teaches: [],
      exercises: [
        {
          kind: K.ChooseMeaning,
          word: '结论',
          options: ['结论', '观点', '现象'],
        },
        { kind: K.Match, words: ['发明', '传播', '材料', '记录', '速度'] },
        { kind: K.Listen, word: '实验', options: ['实验', '经验', '现象'] },
        {
          kind: K.Build,
          sentence: say(
            ['这', '篇', '文章', '主要', '讲', '纸', '的', '发明', '。'],
            'This passage is mainly about the invention of paper.',
            'Paragraf ini terutama membahas penemuan kertas.',
          ),
          distractors: ['实验', '速度'],
        },
      ],
    },
    {
      id: 'csca-chinese-reading-l2',
      title: { en: 'A history text', id: 'Teks sejarah' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: PAPER },
        {
          kind: K.ReadPassage,
          passage: PAPER,
          part: { index: 1, of: 3 },
          question: {
            prompt: say(
              ['古代', '人', '为什么', '觉得', '竹子', '不', '方便', '？'],
              'Why did people long ago find bamboo awkward?',
              'Mengapa orang dulu merasa bambu tidak praktis?',
            ),
            options: [
              say(['竹子', '很', '重'], 'Bamboo is heavy', 'Bambu berat'),
              say(['竹子', '太', '贵'], 'Bamboo is too expensive', 'Bambu terlalu mahal'),
              say(['竹子', '太', '少'], 'There was too little bamboo', 'Bambunya terlalu sedikit'),
            ],
            answer: 0,
          },
        },
        {
          kind: K.ReadPassage,
          passage: PAPER,
          part: { index: 2, of: 3 },
          question: {
            prompt: say(
              ['根据', '这', '篇', '文章', '，', '有', '了', '这', '种', '纸', '以后', '，', '发生', '了', '什么', '变化', '？'],
              'According to the passage, what changed once there was this paper?',
              'Menurut teks, apa yang berubah setelah ada kertas ini?',
            ),
            options: [
              say(['书', '变', '得', '便宜', '了'], 'Books became cheaper', 'Buku menjadi murah'),
              say(['竹子', '更', '贵', '了'], 'Bamboo became dearer', 'Bambu menjadi lebih mahal'),
              say(['读书', '的', '人', '少', '了'], 'Fewer people read', 'Orang yang membaca berkurang'),
            ],
            answer: 0,
          },
        },
        {
          kind: K.ReadPassage,
          passage: PAPER,
          part: { index: 3, of: 3 },
          question: {
            prompt: say(['这', '篇', '文章', '主要', '讲', '什么', '？'], 'What is the passage mainly about?', 'Teks ini terutama membahas apa?'),
            options: [
              say(['纸', '的', '发明', '和', '它', '的', '影响'], 'The invention of paper and its impact', 'Penemuan kertas dan pengaruhnya'),
              say(['怎么', '在', '竹子', '上', '写', '字'], 'How to write on bamboo', 'Cara menulis di bambu'),
              say(['古代', '人', '怎么', '考试'], 'How people took exams long ago', 'Cara orang dulu ujian'),
            ],
            answer: 0,
          },
        },
        {
          kind: K.Culture,
          card: {
            title: {
              en: 'Reading in the CSCA Chinese test',
              id: 'Bacaan dalam tes bahasa Mandarin CSCA',
            },
            body: {
              en: 'The CSCA Chinese test (90 minutes, 80 multiple-choice questions, answered only in Chinese) comes in a humanities and a science version. Third-party summaries of the syllabus list reading comprehension as one of six question types, with humanities texts drawn from areas such as literature, philosophy, law, education, history and art, and science texts from maths, physics, chemistry and computing. The syllabus may not be copied, so every text in this pack is original. A habit that helps on any reading test: read the question first, then go back to the text for the key words. Check the official CSCA notice at csca.cn for current details.',
              id: 'Tes bahasa Mandarin CSCA (90 menit, 80 soal pilihan ganda, dijawab hanya dalam bahasa Mandarin) ada versi humaniora dan versi sains. Ringkasan silabus dari pihak ketiga menyebut pemahaman bacaan sebagai salah satu dari enam jenis soal; teks humaniora diambil dari bidang seperti sastra, filsafat, hukum, pendidikan, sejarah, dan seni, sedangkan teks sains dari matematika, fisika, kimia, dan komputer. Silabus tidak boleh disalin, jadi semua teks di paket ini asli buatan kami. Kebiasaan yang membantu di tes membaca apa pun: baca pertanyaannya dulu, lalu kembali ke teks untuk mencari kata kunci. Periksa pengumuman resmi CSCA di csca.cn untuk info terbaru.',
            },
            example: say(
              ['先', '看', '问题', '，', '再', '回', '到', '文章', '里', '找', '关键', '词', '。'],
              'Read the question first, then go back to the text for the key words.',
              'Baca pertanyaannya dulu, lalu kembali ke teks untuk mencari kata kunci.',
            ),
          },
        },
      ],
    },
    {
      id: 'csca-chinese-reading-l3',
      title: { en: 'A science text', id: 'Teks sains' },
      teaches: [],
      exercises: [
        {
          kind: K.ReadPassage,
          passage: SPEED,
          part: { index: 1, of: 2 },
          question: {
            prompt: say(
              ['一', '辆', '车', '三', '个', '小时', '走', '了', '一', '百', '五', '十', '公里', '，', '它', '的', '平均', '速度', '是', '多少', '？'],
              'A car goes 150 km in three hours. What is its average speed?',
              'Sebuah mobil menempuh 150 km dalam tiga jam. Berapa kecepatan rata-ratanya?',
            ),
            options: [
              say(['每', '小时', '五', '十', '公里'], '50 km an hour', '50 km per jam'),
              say(['每', '小时', '一', '百', '五', '十', '公里'], '150 km an hour', '150 km per jam'),
              say(['每', '小时', '三', '十', '公里'], '30 km an hour', '30 km per jam'),
            ],
            answer: 0,
          },
        },
        {
          kind: K.ReadPassage,
          passage: SPEED,
          part: { index: 2, of: 2 },
          question: {
            prompt: say(
              ['距离', '不', '变', '的', '时候', '，', '用', '的', '时间', '越', '短', '，', '速度', '怎么样', '？'],
              'For the same distance, what happens to speed as the time gets shorter?',
              'Untuk jarak yang sama, bagaimana kecepatannya jika waktunya makin singkat?',
            ),
            options: [say(['越', '快'], 'Higher', 'Makin tinggi'), say(['越', '慢'], 'Lower', 'Makin rendah'), say(['不', '变'], 'No change', 'Tidak berubah')],
            answer: 0,
          },
        },
        {
          kind: K.Spot,
          material: STEPS,
          question: say(['加热', '以后', '要', '做', '什么', '？'], 'What do you do after heating?', 'Apa yang dilakukan setelah memanaskan?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            [
              '里兹基',
              '，',
              '我',
              '发现',
              '做',
              '阅读',
              '题',
              '的',
              '时候',
              '，',
              '先',
              '看',
              '问题',
              '再',
              '读',
              '文章',
              '，',
              '速度',
              '快',
              '多',
              '了',
              '。',
              '你',
              '也',
              '试',
              '试',
              '吧',
              '！',
            ],
            'Rizky, I found that on reading questions, reading the question before the text makes me much faster. Give it a try!',
            'Rizky, aku sadar kalau mengerjakan soal bacaan, baca pertanyaannya dulu baru teksnya, jauh lebih cepat. Coba deh!',
          ),
          question: {
            en: 'What tip does Ayu share?',
            id: 'Kiat apa yang dibagikan Ayu?',
          },
          options: [
            {
              en: 'Read the question before the text',
              id: 'Baca pertanyaan sebelum teks',
            },
            {
              en: 'Read the text twice before answering',
              id: 'Baca teks dua kali sebelum menjawab',
            },
            { en: 'Skip all science texts', id: 'Lewati semua teks sains' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(
            ['这', '篇', '文章', '生', '词', '太', '多', '了', '，', '我', '看', '不', '懂', '，', '怎么办', '？'],
            'This text has too many new words. I can’t follow it. What do I do?',
            'Teks ini terlalu banyak kata baru. Aku tidak paham, bagaimana?',
          ),
          options: [
            {
              reply: say(
                ['先', '别', '管', '生', '词', '，', '看', '看', '问题', '问', '什么', '，', '再', '找', '关键', '词', '。'],
                'Forget the new words for now. See what the question asks, then look for the key words.',
                'Abaikan dulu kata barunya. Lihat pertanyaannya apa, lalu cari kata kuncinya.',
              ),
            },
            {
              reply: say(
                ['那', '就', '每', '个', '生', '词', '都', '查', '一下', '词典', '吧', '。'],
                'Then look up every new word in the dictionary.',
                'Kalau begitu cari setiap kata baru di kamus.',
              ),
              reaction: say(
                ['考试', '的', '时候', '不', '能', '查', '词典', '，', '而且', '时间', '也', '不够', '。'],
                'You can’t use a dictionary in the test, and there isn’t time anyway.',
                'Saat tes tidak boleh pakai kamus, lagi pula waktunya tidak cukup.',
              ),
            },
            {
              reply: say(
                ['生', '词', '多', '的', '题', '，', '我们', '都', '不', '做', '了', '。'],
                'Let’s just skip every question with lots of new words.',
                'Soal yang banyak kata barunya kita lewati saja semua.',
              ),
              reaction: say(
                ['别', '放弃', '，', '问题', '常常', '不', '难', '，', '说不定', '能', '找', '到', '答案', '。'],
                'Don’t give up. The question is often easy and you may still find the answer.',
                'Jangan menyerah. Pertanyaannya sering tidak sulit, siapa tahu jawabannya ketemu.',
              ),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(
            ['物理', '和', '化学', '的', '文章', '里', '数字', '特别', '多', '，', '你', '怎么', '读', '？'],
            'Science texts are full of numbers. How do you read them?',
            'Teks sains banyak sekali angkanya. Kamu membacanya bagaimana?',
          ),
          options: [
            {
              reply: say(
                ['我', '会', '把', '数字', '和', '单位', '写', '在', '纸', '上', '，', '再', '计算', '。'],
                'I write the numbers and units on paper, then work it out.',
                'Aku tulis angka dan satuannya di kertas, lalu menghitung.',
              ),
            },
            {
              reply: say(
                ['数字', '不', '重要', '，', '跳', '过', '就', '行', '。'],
                'Numbers don’t matter, just skip them.',
                'Angka tidak penting, lewati saja.',
              ),
              reaction: say(
                ['数字', '常常', '就是', '答案', '的', '关键', '，', '不', '能', '跳', '过', '。'],
                'The numbers are often the key to the answer. You can’t skip them.',
                'Angka sering jadi kunci jawabannya. Tidak boleh dilewati.',
              ),
            },
            {
              reply: say(
                ['我', '是', '学', '经济', '的', '，', '不用', '读', '物理', '。'],
                'I study economics, I don’t need science.',
                'Aku belajar ekonomi, tidak perlu sains.',
              ),
              reaction: say(
                ['你', '说', '的', '是', '我', '吧', '？', '你', '可是', '要', '学', '电脑', '的', '。'],
                'You mean me, surely? You’re the one going to study computing.',
                'Itu aku, kan? Kamu justru mau kuliah komputer.',
              ),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Advisor,
          prompt: say(
            ['读', '文章', '的', '时候', '，', '你', '先', '看', '什么', '？'],
            'When you read a text, what do you look at first?',
            'Saat membaca teks, apa yang kamu lihat dulu?',
          ),
          options: [
            say(
              ['先', '看', '问题', '，', '再', '回', '到', '文章', '里', '找', '答案', '。'],
              'The question first, then back to the text for the answer.',
              'Pertanyaannya dulu, lalu kembali ke teks mencari jawabannya.',
            ),
            say(['先', '看', '最后', '一', '个', '选', '项', '。'], 'The last option first.', 'Pilihan terakhir dulu.'),
            say(['我', '先', '休息', '一会儿', '。'], 'I rest for a bit first.', 'Aku istirahat sebentar dulu.'),
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: say(
            ['先', '看', '问题', '，', '再', '回', '到', '文章', '里', '找', '答案', '。'],
            'Read the question first, then go back to the text for the answer.',
            'Baca pertanyaannya dulu, lalu kembali ke teks mencari jawabannya.',
          ),
        },
      ],
    },
    {
      id: 'csca-chinese-reading-l4',
      title: {
        en: 'Challenge: subject reading',
        id: 'Tantangan: bacaan bidang studi',
      },
      teaches: [],
      exercises: [
        {
          kind: K.ReadPassage,
          passage: MEMORY,
          part: { index: 1, of: 2 },
          question: {
            prompt: say(['作者', '的', '观点', '是', '什么', '？'], 'What is the writer’s point of view?', 'Apa pendapat penulis?'),
            options: [
              say(['学', '了', '知识', '要', '多', '用'], 'What you learn should be used', 'Apa yang dipelajari harus banyak dipakai'),
              say(['只要', '多', '读', '就', '够', '了'], 'Reading more is enough', 'Cukup banyak membaca'),
              say(['记', '住', '就是', '学', '会', '了'], 'Memorising means you have learned it', 'Hafal berarti sudah paham'),
            ],
            answer: 0,
          },
        },
        {
          kind: K.ReadPassage,
          passage: MEMORY,
          part: { index: 2, of: 2 },
          question: {
            prompt: say(
              ['根据', '这', '篇', '文章', '，', '哪', '种', '方法', '记得', '更', '久', '？'],
              'According to the passage, which way helps you remember longer?',
              'Menurut teks, cara mana yang membuat ingat lebih lama?',
            ),
            options: [
              say(
                ['学', '了', '以后', '讲', '给', '别人', '听'],
                'Explaining it to someone after learning',
                'Menjelaskannya kepada orang lain setelah belajar',
              ),
              say(['把', '文章', '读', '十', '遍'], 'Reading the text ten times', 'Membaca teksnya sepuluh kali'),
              say(['学', '完', '以后', '不', '再', '看'], 'Never looking at it again', 'Tidak melihatnya lagi setelah belajar'),
            ],
            answer: 0,
          },
        },
        {
          kind: K.Spot,
          material: STEPS,
          question: say(['什么', '时候', '计算', '平均', '数', '？'], 'When do you work out the average?', 'Kapan menghitung rata-ratanya?'),
          answer: 4,
        },
        {
          kind: K.Order,
          hint: {
            en: 'Put the lab steps in order.',
            id: 'Urutkan langkah percobaan.',
          },
          items: [
            say(
              ['首先', '，', '在', '杯子', '里', '倒', '一', '百', '克', '水', '。'],
              'First, pour 100 g of water into a cup.',
              'Pertama, tuang 100 g air ke gelas.',
            ),
            say(['然后', '，', '测', '一下', '水', '的', '温度', '。'], 'Then measure the water temperature.', 'Lalu ukur suhu air.'),
            say(['接着', '，', '加热', '五', '分钟', '。'], 'Next, heat it for five minutes.', 'Berikutnya, panaskan lima menit.'),
            say(['最后', '，', '再', '测', '一', '次', '温度', '。'], 'Finally, measure the temperature again.', 'Terakhir, ukur suhunya sekali lagi.'),
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['距离', '不', '变', '，', '时间', '越', '短', '，', '速度', '越', '快', '。'],
            'Same distance: the shorter the time, the higher the speed.',
            'Jarak sama: makin singkat waktunya, makin tinggi kecepatannya.',
          ),
          distractors: ['温度', '材料'],
        },
        {
          kind: K.Speak,
          sentence: say(
            ['纸', '改变', '了', '人类', '记录', '知识', '的', '方式', '。'],
            'Paper changed the way humans record knowledge.',
            'Kertas mengubah cara manusia mencatat pengetahuan.',
          ),
        },
      ],
    },
  ],
};
