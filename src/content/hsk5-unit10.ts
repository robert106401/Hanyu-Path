import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** FAMILY is the text "A family dinner". */
const FAMILY: Passage = {
  title: { en: 'A family dinner', id: 'Makan malam keluarga' },
  lines: [
    {
      sentence: say(
        ['上', '个', '星期', '六', '，', '我们', '全', '家人', '在', '外婆', '家', '吃', '饭', '。'],
        'Last Saturday our whole family had dinner at Grandma’s.',
        'Sabtu lalu seluruh keluarga kami makan malam di rumah nenek.',
      ),
    },
    {
      sentence: say(
        ['厨房', '里', '很', '热闹', '，', '大家', '做饭', '的', '做饭', '，', '聊', '天', '的', '聊', '天', '。'],
        'The kitchen was lively: some cooked, some chatted.',
        'Dapur sangat ramai: ada yang memasak, ada yang mengobrol.',
      ),
    },
    {
      sentence: say(
        ['吃', '饭', '的', '时候', '，', '弟弟', '说', '他', '想', '去', '北京', '读', '大学', '。'],
        'At dinner my younger brother said he wants to go to university in Beijing.',
        'Saat makan, adikku bilang dia ingin kuliah di Beijing.',
      ),
    },
    {
      sentence: say(
        [
          '爸爸',
          '不',
          '同意',
          '，',
          '觉得',
          '他',
          '应该',
          '留',
          '在',
          '雅加达',
          '，',
          '离',
          '家',
          '近',
          '一点儿',
          '。',
        ],
        "Dad didn't agree; he thinks he should stay in Jakarta, closer to home.",
        'Ayah tidak setuju, menurutnya dia sebaiknya tetap di Jakarta, lebih dekat dengan rumah.',
      ),
    },
    {
      sentence: say(
        ['两', '个', '人', '越', '说', '越', '大', '声', '，', '最后', '吵', '了', '起来', '。'],
        'The two got louder and louder until they started arguing.',
        'Keduanya makin lama makin keras, akhirnya bertengkar.',
      ),
    },
    {
      sentence: say(
        ['外公', '说', '，', '吵', '什么', '吵', '，', '有', '事', '慢', '慢', '说', '。'],
        'Grandpa said, "What are you shouting about? Talk it through calmly."',
        'Kakek bilang, "Ribut apa? Kalau ada masalah, bicarakan pelan-pelan."',
      ),
    },
    {
      sentence: say(
        ['我', '知道', '，', '爸爸', '不', '是', '怪', '弟弟', '，', '他', '是', '舍不得', '儿女', '离开', '家', '。'],
        "I know Dad isn't blaming my brother; he just hates to see his children leave home.",
        'Aku tahu Ayah bukan menyalahkan adik, dia hanya berat melepas anak-anaknya pergi dari rumah.',
      ),
    },
    {
      sentence: say(
        [
          '妈妈',
          '明年',
          '就',
          '不',
          '再',
          '去',
          '医院',
          '上班',
          '了',
          '，',
          '姐姐',
          '下',
          '个',
          '月',
          '也',
          '要',
          '举行',
          '婚礼',
          '。',
        ],
        'Mum stops working at the hospital next year, and my older sister is having her wedding next month.',
        'Ibu tahun depan berhenti bekerja di rumah sakit, dan kakakku bulan depan akan menikah.',
      ),
    },
    {
      sentence: say(
        [
          '对',
          '爸爸',
          '来说',
          '，',
          '家',
          '里',
          '的',
          '大事',
          '一',
          '件',
          '接',
          '一',
          '件',
          '，',
          '他',
          '心里',
          '很',
          '矛盾',
          '。',
        ],
        'For Dad, big family events are coming one after another, and he feels torn.',
        'Bagi Ayah, urusan besar keluarga datang silih berganti, dan hatinya bimbang.',
      ),
    },
    {
      sentence: say(
        [
          '晚饭',
          '以后',
          '，',
          '我',
          '陪',
          '爸爸',
          '在',
          '外面',
          '走',
          '了',
          '走',
          '，',
          '跟',
          '他',
          '聊',
          '了',
          '很',
          '久',
          '。',
        ],
        'After dinner I went for a walk with Dad and talked with him for a long time.',
        'Setelah makan malam, aku menemani Ayah jalan-jalan di luar dan mengobrol lama dengannya.',
      ),
    },
    {
      sentence: say(
        ['我', '告诉', '他', '，', '我', '在', '北京', '的', '时候', '，', '最', '想念', '的', '就是', '家人', '。'],
        'I told him that when I was in Beijing, what I missed most was my family.',
        'Aku bilang padanya, saat di Beijing yang paling kurindukan adalah keluarga.',
      ),
    },
    {
      sentence: say(
        ['分离', '是', '暂时', '的', '，', '亲情', '是', '永远', '的', '。'],
        'Being apart is temporary; family love is forever.',
        'Perpisahan itu sementara, kasih sayang keluarga itu selamanya.',
      ),
    },
    {
      sentence: say(
        [
          '第',
          '二',
          '天',
          '，',
          '爸爸',
          '主动',
          '跟',
          '弟弟',
          '谈',
          '了',
          '一',
          '次',
          '，',
          '承认',
          '自己',
          '昨天',
          '说',
          '得',
          '过分',
          '了',
          '。',
        ],
        'The next day Dad talked to my brother himself and admitted he had gone too far.',
        'Keesokan harinya Ayah mengajak adik bicara dan mengakui bahwa kemarin dia sudah keterlaluan.',
      ),
    },
  ],
};

/** CALL is the text "A call with Li Ming". */
const CALL: Passage = {
  title: { en: 'A call with Li Ming', id: 'Telepon dengan Li Ming' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['你', '弟弟', '上', '大学', '的', '事', '怎么样', '了', '？'],
        "How are things with your brother's university plans?",
        'Bagaimana urusan kuliah adikmu?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '爸爸', '已经', '同意', '了', '，', '他', '让', '弟弟', '自己', '决定', '。'],
        'My dad has agreed; he lets my brother decide for himself.',
        'Ayahku sudah setuju, dia membiarkan adik memutuskan sendiri.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['太', '好', '了', '！', '你', '爸爸', '以前', '不', '是', '总', '催', '他', '当', '医生', '吗', '？'],
        "Great! Didn't your dad always push him to be a doctor?",
        'Bagus! Bukannya dulu ayahmu selalu mendesaknya jadi dokter?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['是', '啊', '，', '他', '希望', '弟弟', '像', '我', '妈妈', '一样', '当', '医生', '。'],
        'Yes, he hoped he would be a doctor like my mum.',
        'Iya, dia berharap adik jadi dokter seperti ibuku.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['你', '妈妈', '明年', '就', '不', '上班', '了', '吧', '？', '她', '打算', '做', '什么', '？'],
        'Your mum stops working next year, right? What is she planning to do?',
        'Ibumu tahun depan berhenti bekerja, kan? Dia berencana melakukan apa?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['她', '闲', '不', '下来', '，', '打算', '去', '社区', '医院', '帮忙', '。'],
        "She can't sit idle; she plans to help out at the community clinic.",
        'Dia tidak bisa diam saja, rencananya mau membantu di klinik komunitas.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['那', '你', '姐姐', '的', '婚礼', '准备', '得', '怎么样', '了', '？'],
        "And how are the preparations for your sister's wedding?",
        'Lalu bagaimana persiapan pernikahan kakakmu?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '差不多',
          '了',
          '，',
          '亲朋好友',
          '都',
          '通知',
          '了',
          '，',
          '我',
          '得_dei',
          '早',
          '一点儿',
          '回去',
          '帮忙',
          '。',
        ],
        'Nearly done. All our relatives and friends have been told; I have to go back early to help.',
        'Hampir selesai. Semua kerabat dan teman sudah diberi tahu, aku harus pulang lebih awal untuk membantu.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['替', '我', '祝贺', '他们', '！'],
        'Congratulate them for me!',
        'Sampaikan selamat dariku untuk mereka!',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '的', '，', '我', '下', '个', '星期', '就', '回去', '看望', '家人', '。'],
        "OK, I'll go home next week to see my family.",
        'Baik, minggu depan aku pulang menjenguk keluarga.',
      ),
    },
  ],
};

/** WEDDING is the text "My sister\". */
const WEDDING: Passage = {
  title: { en: "My sister's wedding", id: 'Pernikahan kakakku' },
  lines: [
    {
      sentence: say(
        ['姐姐', '和', '她', '的', '对象', '谈', '了', '三', '年', '恋爱', '。'],
        'My sister and her partner were together for three years.',
        'Kakakku dan pasangannya sudah berpacaran tiga tahun.',
      ),
    },
    {
      sentence: say(
        ['上', '个', '月', '，', '他们', '举行', '了', '婚礼', '。'],
        'Last month they held their wedding.',
        'Bulan lalu mereka mengadakan pernikahan.',
      ),
    },
    {
      sentence: say(
        ['那', '天', '，', '新娘', '非常', '漂亮', '，', '新郎', '很', '紧张', '。'],
        'That day the bride was beautiful and the groom was nervous.',
        'Hari itu pengantin wanita sangat cantik, pengantin pria sangat gugup.',
      ),
    },
    {
      sentence: say(
        ['亲朋好友', '都', '来', '了', '，', '外公', '外婆', '也', '特别', '高兴', '。'],
        'All our relatives and friends came, and Grandpa and Grandma were especially happy.',
        'Semua kerabat dan teman datang, kakek dan nenek juga sangat senang.',
      ),
    },
    {
      sentence: say(
        ['我', '给', '他们', '准备', '了', '一', '个', '惊喜', '，', '大家', '都', '哭', '了', '。'],
        'I prepared a surprise for them, and everyone cried.',
        'Aku menyiapkan kejutan untuk mereka, dan semua orang menangis.',
      ),
    },
  ],
};

/**
 * HSK5_UNIT10 is about Rina's family in Jakarta: her younger brother wants to
 * study in Beijing, her mum is about to stop working and her sister is getting
 * married, and a family row has to be talked out. The main text is a
 * narrative; it uses 2025 levels 1–4, earlier HSK 5 units and this unit's
 * level-5 words only.
 * Grammar: 〔五级 367〕 A的A，B的B and 〔五级 376〕 X什么X. All text is original.
 */
export const HSK5_UNIT10: Unit = {
  id: 'hsk5-u10',
  level: 5,
  title: { en: 'Family matters', id: 'Urusan keluarga' },
  scene: {
    en: "Rina's brother chooses a university, Mum stops working and the family learns to talk things out",
    id: 'Adik Rina memilih universitas, Ibu berhenti bekerja, dan keluarga belajar membicarakan masalah',
  },
  goal: {
    en: 'I can talk about family life, weddings and how families settle arguments.',
    id: 'Saya bisa membicarakan kehidupan keluarga, pernikahan, dan cara keluarga menyelesaikan pertengkaran.',
  },
  emblem: '亲情',
  lessons: [
    {
      id: 'hsk5-u10-l1',
      title: { en: 'The whole family', id: 'Seluruh keluarga' },
      teaches: ['外公', '外婆', '姥姥', '姥爷', '儿女', '夫妇', '老公', '老婆', '亲', '亲爱', '宝贝', '亲朋好友'],
      exercises: [
        {
          kind: K.NewWord,
          word: '外公',
          example: say(
            ['外公', '今年', '八', '十', '岁', '了', '，', '身体', '很', '好', '。'],
            'Grandpa is eighty this year and in good health.',
            'Kakek tahun ini delapan puluh tahun dan sehat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '外婆',
          example: say(
            ['外婆', '做', '的', '菜', '最好', '吃', '。'],
            "Grandma's cooking is the best.",
            'Masakan nenek paling enak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '姥姥',
          example: say(
            ['在', '中国', '北方', '，', '很', '多', '人', '叫', '外婆', '姥姥', '。'],
            'In northern China many people call their grandmother 姥姥.',
            'Di Tiongkok utara banyak orang menyebut nenek dengan 姥姥.',
          ),
        },
        {
          kind: K.NewWord,
          word: '姥爷',
          example: say(
            ['姥爷', '每', '天', '早上', '去', '公园', '锻炼', '身体', '。'],
            'Grandpa goes to the park to exercise every morning.',
            'Kakek setiap pagi berolahraga di taman.',
          ),
        },
        { kind: K.ChooseMeaning, word: '外公', options: ['外婆', '叔叔', '外公'] },
        {
          kind: K.NewWord,
          word: '儿女',
          example: say(
            ['父母', '总是', '希望', '儿女', '过', '得', '好', '。'],
            'Parents always want their children to do well.',
            'Orang tua selalu ingin anak-anaknya hidup baik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '夫妇',
          example: say(
            ['楼', '下', '住', '着', '一', '对', '年轻', '夫妇', '。'],
            'A young couple lives downstairs.',
            'Di bawah tinggal sepasang suami istri muda.',
          ),
        },
        { kind: K.Listen, word: '夫妇', options: ['服务', '夫妇', '父母'] },
        {
          kind: K.NewWord,
          word: '老公',
          example: say(
            ['她', '老公', '是', '一', '个', '医生', '。'],
            'Her husband is a doctor.',
            'Suaminya seorang dokter.',
          ),
        },
        {
          kind: K.NewWord,
          word: '老婆',
          example: say(
            ['他', '很', '爱', '他', '的', '老婆', '。'],
            'He really loves his wife.',
            'Dia sangat mencintai istrinya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '亲',
          example: say(
            ['她', '是', '我', '的', '亲', '姐姐', '。'],
            'She is my own older sister.',
            'Dia kakak kandungku.',
          ),
        },
        {
          kind: K.NewWord,
          word: '亲爱',
          example: say(
            ['亲爱', '的', '妈妈', '，', '生日', '快乐', '！'],
            'Dear Mum, happy birthday!',
            'Ibu tersayang, selamat ulang tahun!',
          ),
        },
        {
          kind: K.NewWord,
          word: '宝贝',
          example: say(
            ['妈妈', '叫', '弟弟', '宝贝', '。'],
            'Mum calls my brother "darling".',
            'Ibu memanggil adik dengan sebutan sayang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '亲朋好友',
          example: say(
            ['过年', '的', '时候', '，', '亲朋好友', '都', '来', '家', '里', '。'],
            'At Spring Festival our relatives and friends all come over.',
            'Saat Imlek, kerabat dan sahabat semua datang ke rumah.',
          ),
        },
        { kind: K.ChooseMeaning, word: '儿女', options: ['亲朋好友', '儿女', '夫妇'] },
        { kind: K.Listen, word: '老婆', options: ['老婆', '老师', '老人'] },
        {
          kind: K.Collocate,
          pairs: [
            ['年轻', '夫妇'],
            ['亲爱', '妈妈'],
            ['亲', '姐姐'],
            ['照顾', '儿女'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['外公', '和', '外婆', '住', '在', '我们', '家', '旁边', '。'],
            'Grandpa and Grandma live next to us.',
            'Kakek dan nenek tinggal di samping rumah kami.',
          ),
          distractors: ['老公', '亲'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['亲朋好友', '都', '来', '参加', '了', '聚会', '。'],
            'All our relatives and friends came to the party.',
            'Semua kerabat dan sahabat datang ke pesta.',
          ),
          distractors: ['儿女', '宝贝'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '外婆', '身体', '怎么样', '？'],
            "How is your grandmother's health?",
            'Bagaimana kesehatan nenekmu?',
          ),
          options: [
            say(
              ['很', '好', '，', '我', '明天', '去', '上班', '。'],
              "Very good, I'm going to work tomorrow.",
              'Sangat baik, besok aku kerja.',
            ),
            say(['她', '是', '我', '的', '同事', '。'], "She's my colleague.", 'Dia rekan kerjaku.'),
            say(
              ['很', '好', '，', '每', '天', '都', '去', '公园', '散步', '。'],
              'Very good, she walks in the park every day.',
              'Sangat baik, setiap hari jalan-jalan di taman.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['姥姥', '姥爷', '老公', '宝贝'] },
      ],
    },
    {
      id: 'hsk5-u10-l2',
      title: { en: 'Love and weddings', id: 'Cinta dan pernikahan' },
      teaches: ['对象', '恋爱', '分手', '离婚', '婚礼', '新郎', '新娘', '纪念日', '惊喜', '想念', '看望', '陪伴'],
      exercises: [
        {
          kind: K.NewWord,
          word: '对象',
          example: say(
            ['姐姐', '的', '对象', '是', '她', '的', '大学', '同学', '。'],
            "My sister's partner is her university classmate.",
            'Pasangan kakakku teman kuliahnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '恋爱',
          example: say(
            ['他们', '谈', '了', '三', '年', '恋爱', '。'],
            'They were together for three years.',
            'Mereka berpacaran selama tiga tahun.',
          ),
          collocations: [say(['谈', '恋爱'], 'to date; to be in a relationship', 'berpacaran')],
        },
        {
          kind: K.NewWord,
          word: '分手',
          example: say(
            ['他们', '有', '过_guo', '不', '少', '问题', '，', '可是', '没有', '分手', '。'],
            "They had quite a few problems but didn't break up.",
            'Mereka pernah punya banyak masalah, tapi tidak putus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '离婚',
          example: say(
            ['这', '对', '夫妇', '去年', '离婚', '了', '。'],
            'This couple divorced last year.',
            'Pasangan ini bercerai tahun lalu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '分手', options: ['分手', '离婚', '结婚'] },
        {
          kind: K.NewWord,
          word: '婚礼',
          example: say(
            ['姐姐', '的', '婚礼', '在', '下', '个', '月', '举行', '。'],
            "My sister's wedding is next month.",
            'Pernikahan kakakku diadakan bulan depan.',
          ),
          collocations: [say(['举行', '婚礼'], 'hold a wedding', 'mengadakan pernikahan')],
        },
        {
          kind: K.NewWord,
          word: '新郎',
          example: say(
            ['新郎', '在', '门口', '等', '新娘', '。'],
            'The groom waits for the bride at the door.',
            'Pengantin pria menunggu pengantin wanita di pintu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '新娘',
          example: say(
            ['新娘', '穿', '着', '白色', '的', '裙子', '。'],
            'The bride is wearing a white dress.',
            'Pengantin wanita memakai gaun putih.',
          ),
        },
        { kind: K.Listen, word: '婚礼', options: ['回来', '火车', '婚礼'] },
        {
          kind: K.NewWord,
          word: '纪念日',
          example: say(
            ['今天', '是', '爸爸', '妈妈', '结婚', '的', '纪念日', '。'],
            "Today is Mum and Dad's wedding anniversary.",
            'Hari ini ulang tahun pernikahan ayah dan ibu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '惊喜',
          example: say(
            ['我们', '给', '妈妈', '准备', '了', '一', '个', '惊喜', '。'],
            'We prepared a surprise for Mum.',
            'Kami menyiapkan kejutan untuk Ibu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '想念',
          example: say(
            ['在', '北京', '的', '时候', '，', '她', '很', '想念', '家人', '。'],
            'In Beijing she missed her family a lot.',
            'Saat di Beijing, dia sangat merindukan keluarganya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '看望',
          example: say(
            ['周末', '她', '去', '看望', '外婆', '。'],
            'At the weekend she visits her grandmother.',
            'Akhir pekan dia menjenguk neneknya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '陪伴',
          example: say(
            ['老人', '最', '需要', '的', '是', '儿女', '的', '陪伴', '。'],
            'What old people need most is their children’s company.',
            'Yang paling dibutuhkan orang tua adalah ditemani anak-anaknya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '想念', options: ['陪伴', '想念', '看望'] },
        { kind: K.Listen, word: '新郎', options: ['新郎', '新年', '心里'] },
        {
          kind: K.Collocate,
          pairs: [
            ['举行', '婚礼'],
            ['谈', '恋爱'],
            ['看望', '外婆'],
            ['准备', '惊喜'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '周末', '常常', '去', '看望', '外公', '。'],
            'She often visits her grandfather at weekends.',
            'Dia sering menjenguk kakeknya di akhir pekan.',
          ),
          distractors: ['陪伴', '想念'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['今天', '是', '他们', '结婚', '的', '纪念日', '。'],
            'Today is their wedding anniversary.',
            'Hari ini ulang tahun pernikahan mereka.',
          ),
          distractors: ['婚礼', '惊喜'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '姐姐', '什么', '时候', '结婚', '？'],
            'When is your sister getting married?',
            'Kapan kakakmu menikah?',
          ),
          options: [
            say(['她', '的', '对象', '很', '高', '。'], 'Her partner is tall.', 'Pasangannya tinggi.'),
            say(['我们', '昨天', '分手', '了', '。'], 'We broke up yesterday.', 'Kami putus kemarin.'),
            say(
              ['下', '个', '月', '，', '婚礼', '在', '雅加达', '举行', '。'],
              'Next month; the wedding is in Jakarta.',
              'Bulan depan, pernikahannya di Jakarta.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['对象', '恋爱', '新娘', '纪念日'] },
      ],
    },
    {
      id: 'hsk5-u10-l3',
      title: { en: 'When families argue', id: 'Saat keluarga bertengkar' },
      teaches: ['矛盾', '吵', '闹', '催', '怪', '过分', '承认', '承担', '傻', '哎呀', '不然', '糟'],
      exercises: [
        {
          kind: K.NewWord,
          word: '矛盾',
          example: say(
            ['父母', '和', '孩子', '之间', '有', '时候', '会', '有', '矛盾', '。'],
            'Parents and children sometimes have conflicts.',
            'Orang tua dan anak kadang ada pertentangan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '吵',
          example: say(
            ['他们', '为了', '一', '件', '小', '事', '吵', '了', '起来', '。'],
            'They started arguing over a small thing.',
            'Mereka bertengkar karena hal kecil.',
          ),
          collocations: [say(['吵', '起来'], 'to start quarrelling', 'mulai bertengkar')],
        },
        {
          kind: K.NewWord,
          word: '闹',
          example: say(
            ['孩子', '们', '在', '客厅', '里', '又', '跑', '又', '闹', '。'],
            'The children are running and shouting in the living room.',
            'Anak-anak berlarian dan ribut di ruang tamu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '吵', options: ['闹', '哭', '吵'] },
        {
          kind: K.NewWord,
          word: '催',
          example: say(
            ['妈妈', '每', '天', '催', '弟弟', '早', '一点儿', '睡觉', '。'],
            'Mum urges my brother to go to bed early every day.',
            'Setiap hari Ibu mendesak adik tidur lebih awal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '怪',
          example: say(
            ['这', '件', '事', '不', '能', '怪', '他', '。'],
            "You can't blame him for this.",
            'Hal ini tidak bisa menyalahkan dia.',
          ),
        },
        {
          kind: K.NewWord,
          word: '过分',
          example: say(
            ['你', '这样', '说', '太', '过分', '了', '。'],
            'Saying that is going too far.',
            'Kamu bicara begitu sudah keterlaluan.',
          ),
        },
        { kind: K.Listen, word: '过分', options: ['过分', '国家', '果汁'] },
        {
          kind: K.NewWord,
          word: '承认',
          example: say(
            ['他', '承认', '自己', '错', '了', '。'],
            'He admitted he was wrong.',
            'Dia mengakui dirinya salah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '承担',
          example: say(
            ['哥哥', '承担', '了', '家', '里', '的', '很', '多', '事', '。'],
            'My older brother takes on a lot at home.',
            'Kakak laki-laki menanggung banyak urusan di rumah.',
          ),
          collocations: [say(['承担', '责任'], 'take responsibility', 'memikul tanggung jawab')],
        },
        {
          kind: K.NewWord,
          word: '傻',
          example: say(['你', '怎么', '这么', '傻', '！'], 'How can you be so silly!', 'Kok kamu bodoh sekali!'),
        },
        {
          kind: K.NewWord,
          word: '哎呀',
          example: say(
            ['哎呀', '，', '我', '忘', '了', '带', '钥匙', '！'],
            'Oh no, I forgot my keys!',
            'Aduh, aku lupa bawa kunci!',
          ),
        },
        {
          kind: K.NewWord,
          word: '不然',
          example: say(
            ['快', '走', '吧', '，', '不然', '要', '迟到', '了', '。'],
            "Let's go, otherwise we'll be late.",
            'Ayo cepat, kalau tidak kita terlambat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '糟',
          example: say(
            ['糟', '了', '，', '下雨', '了', '，', '衣服', '还', '在', '外面', '！'],
            "Oh no, it's raining and the clothes are still outside!",
            'Gawat, hujan, bajunya masih di luar!',
          ),
        },
        { kind: K.Listen, word: '承认', options: ['成绩', '城市', '承认'] },
        {
          kind: K.Contrast,
          words: ['承认', '同意'],
          note: {
            en: '同意 means you agree with someone else’s idea or plan. 承认 means you admit something is true, usually something about yourself: a mistake, a fact you did not want to say.',
            id: '同意 berarti setuju dengan ide atau rencana orang lain. 承认 berarti mengakui sesuatu itu benar, biasanya tentang diri sendiri: kesalahan, fakta yang tadinya tidak ingin diucapkan.',
          },
          sentence: say(
            ['弟弟', '承认', '是', '他', '把', '电脑', '弄', '坏', '的', '。'],
            'My brother admitted he broke the computer.',
            'Adik mengakui dialah yang merusak komputer.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['快', '一点儿', '吃', '吧', '，', '不然', '菜', '就', '冷', '了', '。'],
            'Eat up, otherwise the food will get cold.',
            'Cepat makan, kalau tidak makanannya dingin.',
          ),
          distractors: ['催', '糟'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['他', '承认', '自己', '说', '得', '太', '过分', '了', '。'],
            'He admitted he went too far.',
            'Dia mengakui ucapannya keterlaluan.',
          ),
          distractors: ['承担', '怪'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '爸爸', '还', '在', '怪', '你', '弟弟', '吗', '？'],
            'Is your dad still blaming your brother?',
            'Ayahmu masih menyalahkan adikmu?',
          ),
          options: [
            say(
              ['不', '怪', '了', '，', '他们', '已经', '好好', '谈', '过_guo', '了', '。'],
              "No, they've already had a good talk.",
              'Tidak lagi, mereka sudah bicara baik-baik.',
            ),
            say(
              ['不', '怪', '了', '，', '我', '弟弟', '十', '八', '岁', '。'],
              'No, my brother is eighteen.',
              'Tidak lagi, adikku delapan belas tahun.',
            ),
            say(
              ['是', '啊', '，', '我们', '家', '有', '五', '口', '人', '。'],
              'Yes, there are five of us in my family.',
              'Iya, keluarga kami lima orang.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['矛盾', '闹', '傻', '哎呀'] },
      ],
    },
    {
      id: 'hsk5-u10-l4',
      title: { en: 'Life at home', id: 'Kehidupan di rumah' },
      teaches: ['家务', '剪', '碎', '闲', '大事', '分离', '亲情'],
      exercises: [
        {
          kind: K.NewWord,
          word: '家务',
          example: say(
            ['在', '我们', '家', '，', '大家', '一起', '做', '家务', '。'],
            'In our family everyone does the housework together.',
            'Di keluarga kami semua mengerjakan pekerjaan rumah bersama.',
          ),
          collocations: [say(['做', '家务'], 'do housework', 'mengerjakan pekerjaan rumah')],
        },
        {
          kind: K.NewWord,
          word: '剪',
          example: say(
            ['姐姐', '帮', '外婆', '剪', '头发', '。'],
            "My sister cuts Grandma's hair.",
            'Kakak memotongkan rambut nenek.',
          ),
        },
        {
          kind: K.NewWord,
          word: '碎',
          example: say(
            ['弟弟', '不', '小心', '把', '杯子', '打', '碎', '了', '。'],
            'My brother accidentally broke a glass.',
            'Adik tidak sengaja memecahkan gelas.',
          ),
        },
        { kind: K.ChooseMeaning, word: '碎', options: ['剪', '闲', '碎'] },
        {
          kind: K.NewWord,
          word: '闲',
          example: say(
            ['外婆', '不', '上班', '以后', '，', '一', '天', '也', '闲', '不', '下来', '。'],
            "After Grandma stopped working, she couldn't sit idle for a single day.",
            'Setelah Nenek berhenti bekerja, dia tidak bisa diam satu hari pun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '大事',
          example: say(
            ['弟弟', '上', '大学', '是', '我们', '家', '的', '大事', '。'],
            'My brother going to university is a big event for our family.',
            'Adik masuk universitas adalah peristiwa besar bagi keluarga kami.',
          ),
        },
        { kind: K.Listen, word: '大事', options: ['大家', '打算', '大事'] },
        {
          kind: K.NewWord,
          word: '分离',
          example: say(
            ['跟', '家人', '分离', '的', '时候', '，', '她', '哭', '了', '。'],
            'She cried when she had to part from her family.',
            'Dia menangis saat harus berpisah dengan keluarga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '亲情',
          example: say(
            ['亲情', '是', '最', '重要', '的', '。'],
            'Family love is the most important thing.',
            'Kasih sayang keluarga adalah yang paling penting.',
          ),
        },
        { kind: K.Listen, word: '亲情', options: ['亲情', '心情', '请求'] },
        {
          kind: K.Contrast,
          words: ['分离', '分手'],
          note: {
            en: '分手 is for couples who end a relationship. 分离 means being apart from people you love, often for a time, like family members living in different cities.',
            id: '分手 dipakai untuk pasangan yang mengakhiri hubungan. 分离 berarti berpisah dari orang yang dicintai, sering untuk sementara, seperti keluarga yang tinggal di kota berbeda.',
          },
          sentence: say(
            ['他们', '分离', '了', '两', '年', '，', '终于', '又', '见面', '了', '。'],
            'They were apart for two years and finally met again.',
            'Mereka berpisah dua tahun dan akhirnya bertemu lagi.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['吃', '完', '饭', '，', '大家', '一起', '做', '家务', '。'],
            'After the meal everyone does the housework together.',
            'Setelah makan, semua mengerjakan pekerjaan rumah bersama.',
          ),
          distractors: ['闲', '碎'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['姐姐', '结婚', '是', '家', '里', '的', '一', '件', '大事', '。'],
            'My sister getting married is a big event for the family.',
            'Pernikahan kakak adalah peristiwa besar di keluarga.',
          ),
          distractors: ['亲情', '剪'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '外婆', '现在', '还', '上班', '吗', '？'],
            'Does your grandmother still work?',
            'Apakah nenekmu masih bekerja?',
          ),
          options: [
            say(
              ['不', '上班', '了', '，', '可是', '她', '一', '天', '也', '闲', '不', '下来', '。'],
              "Not any more, but she can't sit idle for a day.",
              'Sudah tidak, tapi dia tidak bisa diam satu hari pun.',
            ),
            say(
              ['不', '上班', '了', '，', '她', '的', '杯子', '碎', '了', '。'],
              'Not any more; her cup broke.',
              'Sudah tidak, gelasnya pecah.',
            ),
            say(
              ['上班', '，', '我', '在', '学', '中文', '。'],
              "Yes; I'm learning Chinese.",
              'Masih, aku belajar bahasa Mandarin.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['家务', '剪', '大事', '亲情'] },
      ],
    },
    {
      id: 'hsk5-u10-l5',
      title: { en: 'Reading: a family dinner', id: 'Membaca: makan malam keluarga' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: FAMILY },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 367〕 A的A，B的B: some do A, some do B',
              id: '〔五级 367〕 A的A，B的B: ada yang A, ada yang B',
            },
            pattern: '（一些人 / 东西）+ A 的 A，B 的 B',
            rule: {
              en: 'Repeat a verb or adjective around 的 to show that among a group, some are A and some are B. It paints a lively or messy scene: 跑的跑，跳的跳 "some running, some jumping".',
              id: 'Ulangi kata kerja atau kata sifat di sekitar 的 untuk menunjukkan bahwa dalam suatu kelompok ada yang A dan ada yang B. Ini menggambarkan suasana ramai atau berantakan: 跑的跑，跳的跳 "ada yang berlari, ada yang melompat".',
            },
            examples: [
              say(
                ['大家', '做饭', '的', '做饭', '，', '聊', '天', '的', '聊', '天', '。'],
                'Some cooked, some chatted.',
                'Ada yang memasak, ada yang mengobrol.',
              ),
              say(
                ['孩子', '们', '跑', '的', '跑', '，', '跳', '的', '跳', '，', '热闹', '极', '了', '。'],
                'The children ran and jumped about; it was really lively.',
                'Anak-anak ada yang berlari, ada yang melompat, ramai sekali.',
              ),
              say(
                [
                  '杯子',
                  '碎',
                  '的',
                  '碎',
                  '，',
                  '坏',
                  '的',
                  '坏',
                  '，',
                  '一',
                  '个',
                  '也',
                  '不',
                  '能',
                  '用',
                  '了',
                  '。',
                ],
                'The cups are broken or damaged; not one can be used.',
                'Gelas-gelasnya ada yang pecah, ada yang rusak, tak satu pun bisa dipakai.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔五级 376〕 X什么X: stop doing X', id: '〔五级 376〕 X什么X: berhenti X' },
            pattern: '动词 + 什么 + 动词（，……）',
            rule: {
              en: 'Putting 什么 between a repeated verb tells someone, impatiently, to stop doing it or that there is no need: 吵什么吵 "stop arguing", 哭什么哭 "what are you crying for". Use it only with family or close friends.',
              id: 'Meletakkan 什么 di antara kata kerja yang diulang berarti menyuruh seseorang, dengan tidak sabar, berhenti melakukannya atau bahwa itu tidak perlu: 吵什么吵 "jangan ribut", 哭什么哭 "nangis apa sih". Pakailah hanya dengan keluarga atau teman dekat.',
            },
            examples: [
              say(
                ['吵', '什么', '吵', '，', '有', '事', '慢', '慢', '说', '。'],
                'Stop arguing, talk it through calmly.',
                'Jangan ribut, kalau ada masalah bicarakan pelan-pelan.',
              ),
              say(
                ['哭', '什么', '哭', '，', '明天', '再', '试', '一', '次', '。'],
                'Stop crying, try again tomorrow.',
                'Jangan menangis, besok coba lagi.',
              ),
              say(
                ['急', '什么', '急', '，', '时间', '还', '早', '呢', '。'],
                "What's the rush? It's still early.",
                'Buru-buru apa sih, masih pagi.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: FAMILY,
          question: {
            prompt: say(
              ['弟弟', '想', '做', '什么', '？'],
              'What does the younger brother want to do?',
              'Adik ingin melakukan apa?',
            ),
            options: [
              say(['去', '北京', '读', '大学'], 'Go to university in Beijing', 'Kuliah di Beijing'),
              say(['当', '医生'], 'Become a doctor', 'Menjadi dokter'),
              say(['留', '在', '雅加达', '工作'], 'Stay and work in Jakarta', 'Tetap bekerja di Jakarta'),
              say(['举行', '婚礼'], 'Have a wedding', 'Mengadakan pernikahan'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: FAMILY,
          question: {
            prompt: say(['爸爸', '为什么', '不', '同意', '？'], "Why doesn't Dad agree?", 'Mengapa Ayah tidak setuju?'),
            options: [
              say(
                ['他', '觉得', '北京', '太', '冷'],
                'He thinks Beijing is too cold',
                'Menurutnya Beijing terlalu dingin',
              ),
              say(
                ['他', '想', '让', '弟弟', '做', '家务'],
                'He wants the brother to do housework',
                'Dia ingin adik mengerjakan pekerjaan rumah',
              ),
              say(['他', '不', '喜欢', '中文'], "He doesn't like Chinese", 'Dia tidak suka bahasa Mandarin'),
              say(
                ['他', '舍不得', '儿女', '离开', '家'],
                'He hates to see his children leave home',
                'Dia berat melepas anak-anaknya pergi dari rumah',
              ),
            ],
            answer: 3,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: FAMILY,
          question: {
            prompt: say(
              ['家', '里', '最近', '有', '哪些', '大事', '？'],
              'What big family events are coming up?',
              'Peristiwa besar apa yang akan terjadi di keluarga?',
            ),
            options: [
              say(['姐姐', '离婚'], 'The sister divorcing', 'Kakak bercerai'),
              say(
                ['妈妈', '不', '再', '上班', '，', '姐姐', '结婚'],
                'Mum stopping work and the sister getting married',
                'Ibu berhenti bekerja dan kakak menikah',
              ),
              say(['外公', '生病', '，', '丽娜', '搬家'], 'Grandpa ill and Rina moving', 'Kakek sakit dan Rina pindah'),
              say(['爸爸', '换', '工作'], 'Dad changing jobs', 'Ayah ganti pekerjaan'),
            ],
            answer: 1,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: FAMILY,
          question: {
            prompt: say(
              ['第', '二', '天', '，', '爸爸', '做', '了', '什么', '？'],
              'What did Dad do the next day?',
              'Apa yang dilakukan Ayah keesokan harinya?',
            ),
            options: [
              say(['催', '弟弟', '当', '医生'], 'Pushed the brother to be a doctor', 'Mendesak adik jadi dokter'),
              say(
                ['承认', '自己', '说', '得', '过分', '了'],
                'Admitted he had gone too far',
                'Mengakui ucapannya keterlaluan',
              ),
              say(
                ['又', '跟', '弟弟', '吵', '了', '一', '次'],
                'Argued with the brother again',
                'Bertengkar lagi dengan adik',
              ),
              say(['去', '北京', '看望', '丽娜'], 'Went to Beijing to see Rina', 'Pergi ke Beijing menjenguk Rina'),
            ],
            answer: 1,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['爸爸', '和', '弟弟', '吵', '了', '起来', '，', '外公', '说', '，', '吵', '什么', '吵', '。'],
              'Dad and my brother started arguing, and Grandpa said, "Stop arguing."',
              'Ayah dan adik bertengkar, lalu kakek bilang, jangan ribut.',
            ),
            say(
              ['第', '二', '天', '，', '爸爸', '承认', '自己', '说', '得', '过分', '了', '。'],
              'The next day Dad admitted he had gone too far.',
              'Keesokan harinya Ayah mengakui ucapannya keterlaluan.',
            ),
          ],
          gaps: [
            { line: 0, index: 3, options: ['剪', '吵', '闹', '催'] },
            { line: 0, index: 7, options: ['对象', '外公', '老公', '新郎'] },
            { line: 1, index: 5, options: ['承认', '承担', '想念', '陪伴'] },
            { line: 1, index: 9, options: ['闲', '傻', '过分', '糟'] },
          ],
        },
      ],
    },
    {
      id: 'hsk5-u10-l6',
      title: { en: 'Listening: news from home', id: 'Mendengar: kabar dari rumah' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: CALL,
          question: {
            prompt: say(
              ['爸爸', '最后', '对', '弟弟', '的', '事', '怎么', '想', '？'],
              "What does Dad finally think about the brother's plan?",
              'Apa pendapat akhir Ayah tentang rencana adik?',
            ),
            options: [
              say(['让', '弟弟', '去', '当', '医生'], 'He wants him to be a doctor', 'Ingin adik jadi dokter'),
              say(['让', '丽娜', '决定'], 'He lets Rina decide', 'Membiarkan Rina memutuskan'),
              say(['让', '弟弟', '自己', '决定'], 'He lets the brother decide', 'Membiarkan adik memutuskan sendiri'),
              say(['还是', '不', '同意'], 'He still disagrees', 'Tetap tidak setuju'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: CALL,
          question: {
            prompt: say(
              ['妈妈', '不', '上班', '以后', '打算', '做', '什么', '？'],
              'What does Mum plan to do after she stops working?',
              'Ibu berencana melakukan apa setelah berhenti bekerja?',
            ),
            options: [
              say(['去', '北京', '旅游'], 'Travel to Beijing', 'Berwisata ke Beijing'),
              say(['在', '家', '休息'], 'Rest at home', 'Beristirahat di rumah'),
              say(['照顾', '外公', '外婆'], 'Look after the grandparents', 'Merawat kakek dan nenek'),
              say(['去', '社区', '医院', '帮忙'], 'Help out at the community clinic', 'Membantu di klinik komunitas'),
            ],
            answer: 3,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: CALL,
          question: {
            prompt: say(
              ['丽娜', '下', '个', '星期', '要', '做', '什么', '？'],
              'What will Rina do next week?',
              'Apa yang akan dilakukan Rina minggu depan?',
            ),
            options: [
              say(['参加', '同事', '的', '婚礼'], "Go to a colleague's wedding", 'Menghadiri pernikahan rekan kerja'),
              say(['搬家'], 'Move house', 'Pindah rumah'),
              say(['回', '家', '看望', '家人'], 'Go home to see her family', 'Pulang menjenguk keluarga'),
              say(['去', '北京', '出差'], 'Go to Beijing on business', 'Dinas ke Beijing'),
            ],
            answer: 2,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['全', '家人', '在', '外婆', '家', '吃', '饭', '。'],
              'The whole family had dinner at Grandma’s.',
              'Seluruh keluarga makan malam di rumah nenek.',
            ),
            say(
              ['弟弟', '说', '他', '想', '去', '北京', '读', '大学', '。'],
              'The brother said he wanted to study in Beijing.',
              'Adik bilang ingin kuliah di Beijing.',
            ),
            say(
              ['爸爸', '不', '同意', '，', '两', '个', '人', '吵', '了', '起来', '。'],
              "Dad didn't agree, and they argued.",
              'Ayah tidak setuju, lalu mereka bertengkar.',
            ),
            say(
              ['丽娜', '陪', '爸爸', '散步', '，', '跟', '他', '聊', '了', '很', '久', '。'],
              'Rina went for a walk with Dad and talked for a long time.',
              'Rina menemani Ayah jalan-jalan dan mengobrol lama.',
            ),
            say(
              ['爸爸', '同意', '让', '弟弟', '自己', '决定', '。'],
              'Dad agreed to let the brother decide.',
              'Ayah setuju membiarkan adik memutuskan sendiri.',
            ),
          ],
          hint: { en: 'Put the family story in order.', id: 'Urutkan cerita keluarga ini.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['分离', '是', '暂时', '的', '，', '亲情', '是', '永远', '的', '。'],
            'Being apart is temporary; family love is forever.',
            'Perpisahan itu sementara, kasih sayang keluarga itu selamanya.',
          ),
        },
      ],
    },
    {
      id: 'hsk5-u10-l7',
      title: { en: 'Writing: my family', id: 'Menulis: keluargaku' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['妈妈', '当', '了', '三', '十', '年', '医生', '，', '明年', '就', '不', '再', '上班', '了', '。'],
              'Mum has been a doctor for thirty years and stops working next year.',
              'Ibu sudah tiga puluh tahun jadi dokter dan tahun depan berhenti bekerja.',
            ),
            say(
              ['她', '工作', '的', '时候', '总是', '很', '忙碌', '，', '很', '少', '有时', '间', '陪伴', '我们', '。'],
              'When she worked she was always busy and seldom had time for us.',
              'Saat bekerja dia selalu sibuk dan jarang punya waktu menemani kami.',
            ),
            say(
              ['可是', '每', '次', '我们', '生病', '，', '她', '都', '会', '立刻', '回', '家', '。'],
              'But every time we were ill, she came home at once.',
              'Tapi setiap kali kami sakit, dia langsung pulang.',
            ),
            say(
              ['现在', '，', '她', '打算', '以后', '多', '看望', '外公', '外婆', '。'],
              'Now she plans to visit Grandpa and Grandma more.',
              'Sekarang dia berencana lebih sering menjenguk kakek dan nenek.',
            ),
            say(
              ['她', '说', '，', '亲情', '是', '她', '最', '珍惜', '的', '东西', '。'],
              'She says family love is what she treasures most.',
              'Katanya, kasih sayang keluarga adalah yang paling dia hargai.',
            ),
            say(
              [
                '我们',
                '打算',
                '在',
                '她',
                '最后',
                '一',
                '天',
                '上班',
                '的',
                '时候',
                '给',
                '她',
                '一',
                '个',
                '惊喜',
                '。',
              ],
              'We plan to give her a surprise on her last day at work.',
              'Kami berencana memberinya kejutan pada hari terakhirnya bekerja.',
            ),
          ],
          removed: [1, 4],
          extra: [
            say(
              ['雅加达', '的', '高铁', '又', '快', '又', '舒适', '。'],
              "Jakarta's high-speed train is fast and comfortable.",
              'Kereta cepat Jakarta cepat dan nyaman.',
            ),
          ],
        },
        { kind: K.Retell, passage: WEDDING, keywords: ['恋爱', '婚礼', '新娘', '亲朋好友', '惊喜'] },
        {
          kind: K.Compose,
          word: '想念',
          model: say(
            ['离开', '家', '以后', '，', '我', '很', '想念', '妈妈', '做', '的', '菜', '。'],
            "Since leaving home I miss Mum's cooking.",
            'Sejak meninggalkan rumah, aku rindu masakan Ibu.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write about a time your family disagreed about something: what happened, how each person felt, and how you solved it. Write at least 100 characters.',
            id: 'Tulis tentang saat keluargamu berbeda pendapat tentang sesuatu: apa yang terjadi, bagaimana perasaan setiap orang, dan bagaimana kalian menyelesaikannya. Tulis minimal 100 karakter.',
          },
          minChars: 100,
          targets: ['矛盾', '承认', '亲情'],
          checklist: [
            { en: 'I said what the disagreement was about.', id: 'Aku menyebutkan masalah perbedaan pendapatnya.' },
            { en: 'I described how at least two people felt.', id: 'Aku menggambarkan perasaan minimal dua orang.' },
            { en: 'I said how we talked it out.', id: 'Aku menyebutkan bagaimana kami membicarakannya.' },
            { en: 'I used 不然 or A的A，B的B.', id: 'Aku memakai 不然 atau A的A，B的B.' },
          ],
          model: [
            say(
              [
                '高中',
                '毕业',
                '的',
                '时候',
                '，',
                '我',
                '和',
                '父母',
                '有',
                '过_guo',
                '一',
                '次',
                '很',
                '大',
                '的',
                '矛盾',
                '。',
              ],
              'When I finished high school, my parents and I had a big disagreement.',
              'Saat lulus SMA, aku dan orang tuaku pernah berselisih besar.',
            ),
            say(
              [
                '我',
                '想',
                '去',
                '中国',
                '留学',
                '，',
                '可是',
                '父母',
                '觉得',
                '太',
                '远',
                '了',
                '，',
                '希望',
                '我',
                '留',
                '在',
                '家',
                '里',
                '。',
              ],
              'I wanted to study in China, but my parents thought it was too far and wanted me to stay home.',
              'Aku ingin kuliah di Tiongkok, tapi orang tuaku merasa terlalu jauh dan ingin aku tetap di rumah.',
            ),
            say(
              [
                '那',
                '段',
                '时间',
                '，',
                '我们',
                '每',
                '天',
                '吃',
                '饭',
                '的',
                '时候',
                '都',
                '不',
                '说话',
                '，',
                '家',
                '里',
                '特别',
                '安静',
                '。',
              ],
              'For a while we did not speak at meals, and the house was very quiet.',
              'Selama itu kami tidak bicara saat makan, dan rumah sangat sunyi.',
            ),
            say(
              [
                '后来',
                '，',
                '我',
                '主动',
                '跟',
                '妈妈',
                '谈',
                '了',
                '一',
                '次',
                '，',
                '告诉',
                '她',
                '我',
                '的',
                '想法',
                '。',
              ],
              'Later I talked to Mum myself and told her what I thought.',
              'Kemudian aku berinisiatif bicara dengan Ibu dan menyampaikan pikiranku.',
            ),
            say(
              ['妈妈', '承认', '，', '她', '不', '是', '不', '相信', '我', '，', '只是', '舍不得', '我', '离开', '。'],
              "Mum admitted she didn't distrust me; she just hated to see me go.",
              'Ibu mengakui dia bukan tidak percaya padaku, hanya berat melepasku pergi.',
            ),
            say(
              ['我', '答应', '她', '每', '个', '星期', '打电话', '，', '不然', '她', '会', '担心', '。'],
              "I promised to call every week, otherwise she'd worry.",
              'Aku berjanji menelepon setiap minggu, kalau tidak dia akan khawatir.',
            ),
            say(
              ['最后', '，', '父母', '同意', '了', '，', '我', '也', '更', '明白', '了', '什么', '是', '亲情', '。'],
              'In the end my parents agreed, and I understood better what family love is.',
              'Akhirnya orang tuaku setuju, dan aku juga lebih paham arti kasih sayang keluarga.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk5-u10-l8',
      title: { en: 'Review: family matters', id: 'Ulasan: urusan keluarga' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '矛盾', options: ['矛盾', '惊喜', '亲情'] },
        { kind: K.Listen, word: '陪伴', options: ['陪伴', '朋友', '旁边'] },
        {
          kind: K.Collocate,
          pairs: [
            ['做', '家务'],
            ['承担', '责任'],
            ['打', '碎'],
            ['吵', '起来'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['承认', '同意'],
          note: {
            en: '同意 means you agree with someone else’s idea or plan. 承认 means you admit something is true, usually something about yourself: a mistake, a fact you did not want to say.',
            id: '同意 berarti setuju dengan ide atau rencana orang lain. 承认 berarti mengakui sesuatu itu benar, biasanya tentang diri sendiri: kesalahan, fakta yang tadinya tidak ingin diucapkan.',
          },
          sentence: say(
            ['爸爸', '终于', '同意', '了', '弟弟', '的', '想法', '。'],
            "Dad finally agreed with my brother's idea.",
            'Ayah akhirnya setuju dengan ide adik.',
          ),
        },
        {
          kind: K.Compose,
          word: '不然',
          model: say(
            ['我们', '早', '一点儿', '出发', '吧', '，', '不然', '会', '堵车', '。'],
            "Let's leave a bit earlier, otherwise we'll hit traffic.",
            'Ayo berangkat lebih awal, kalau tidak nanti macet.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['孩子', '们', '跑', '的', '跑', '，', '跳', '的', '跳', '。'],
            'The children are running and jumping about.',
            'Anak-anak ada yang berlari, ada yang melompat.',
          ),
          distractors: ['闹', '吵'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['哎呀', '，', '杯子', '碎', '了', '！'], 'Oh no, the cup broke!', 'Aduh, gelasnya pecah!'),
          options: [
            say(['婚礼', '在', '下', '个', '月', '。'], 'The wedding is next month.', 'Pernikahannya bulan depan.'),
            say(
              ['没关系', '，', '我', '来', '打扫', '。'],
              "Never mind, I'll clean up.",
              'Tidak apa-apa, biar aku yang bersihkan.',
            ),
            say(['我', '很', '想念', '你', '。'], 'I miss you a lot.', 'Aku sangat merindukanmu.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['外婆', '夫妇', '分手', '催'] },
        { kind: K.Listen, word: '想念', options: ['香蕉', '鲜花', '想念'] },
        { kind: K.Match, words: ['看望', '怪', '闲', '分离'] },
      ],
    },
  ],
};
