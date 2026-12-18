import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** CYCLES is Rina's popular-science piece on nature's patterns, the unit's main reading text. */
const CYCLES: Passage = {
  title: { en: 'Nature keeps time', id: 'Alam punya jadwalnya sendiri' },
  lines: [
    {
      sentence: say(
        ['大自然', '里', '有', '很', '多', '按', '周期', '发生', '的', '变化', '。'],
        'Nature is full of changes that happen in regular cycles.',
        'Alam penuh dengan perubahan yang terjadi menurut siklus.',
      ),
    },
    {
      sentence: say(
        [
          '比如',
          '海',
          '边',
          '的',
          '水面',
          '，',
          '每',
          '天',
          '都',
          '会',
          '变',
          '高',
          '两',
          '次',
          '，',
          '变',
          '低',
          '两',
          '次',
          '。',
        ],
        'Take the sea by the shore: every day its surface rises twice and falls twice.',
        'Misalnya permukaan laut di tepi pantai, setiap hari naik dua kali dan turun dua kali.',
      ),
    },
    {
      sentence: say(
        ['这', '是', '因为', '月亮', '把', '海', '水', '一点儿', '一点儿', '地', '吸', '向', '了', '自己', '。'],
        'That is because the moon pulls the seawater towards itself little by little.',
        'Ini karena bulan menarik air laut sedikit demi sedikit ke arahnya.',
      ),
    },
    {
      sentence: say(
        ['季节', '的', '变化', '也', '是', '这样', '，', '每', '年', '都', '按时', '到来', '。'],
        'The seasons are the same: they arrive on time every year.',
        'Pergantian musim juga begitu, setiap tahun datang tepat waktu.',
      ),
    },
    {
      sentence: say(
        [
          '北方',
          '的',
          '冬天',
          '极为',
          '严寒',
          '，',
          '夏天',
          '又',
          '很',
          '炎热',
          '，',
          '南方',
          '的',
          '气候',
          '比较',
          '温和',
          '，',
          '常年',
          '潮湿',
          '。',
        ],
        'Northern winters are bitterly cold and the summers scorching, while the south is mild and damp all year.',
        'Musim dingin di utara sangat dingin dan musim panasnya sangat panas, sedangkan selatan beriklim sejuk dan lembap sepanjang tahun.',
      ),
    },
    {
      sentence: say(
        [
          '每',
          '年',
          '秋天',
          '，',
          '很',
          '多',
          '鸟',
          '会',
          '离开',
          '北方',
          '，',
          '飞',
          '到',
          '几',
          '千',
          '公里',
          '以外',
          '的',
          '南方',
          '。',
        ],
        'Every autumn many birds leave the north and fly to the south, thousands of kilometres away.',
        'Setiap musim gugur banyak burung meninggalkan utara dan terbang ke selatan yang jauhnya ribuan kilometer.',
      ),
    },
    {
      sentence: say(
        [
          '它们',
          '不',
          '会',
          '走',
          '错',
          '路',
          '，',
          '第',
          '二',
          '年',
          '春天',
          '还',
          '能',
          '飞',
          '回',
          '原来',
          '的',
          '地方',
          '，',
          '这',
          '是',
          '一',
          '种',
          '本能',
          '。',
        ],
        "They don't lose their way and return to the same place the next spring. It is an instinct.",
        'Mereka tidak tersesat dan musim semi berikutnya bisa terbang kembali ke tempat semula. Itu naluri.',
      ),
    },
    {
      sentence: say(
        ['春天', '到', '了', '，', '温度', '适宜', '，', '很', '多', '野生', '动物', '开始', '繁殖', '。'],
        'When spring comes and the temperature is right, many wild animals start to breed.',
        'Saat musim semi tiba dan suhunya cocok, banyak hewan liar mulai berkembang biak.',
      ),
    },
    {
      sentence: say(
        ['蜜蜂', '和', '蚂蚁', '也', '忙', '了', '起来', '，', '大地', '上', '到处', '都', '是', '生命力', '。'],
        'Bees and ants get busy too, and the land is full of life.',
        'Lebah dan semut pun mulai sibuk, dan bumi penuh daya hidup.',
      ),
    },
    {
      sentence: say(
        [
          '夏天',
          '常常',
          '有',
          '阵雨',
          '，',
          '一阵',
          '大',
          '雨',
          '以后',
          '，',
          '天',
          '上',
          '有时',
          '会',
          '出现',
          '彩虹',
          '。',
        ],
        'Summer often brings showers, and after a burst of heavy rain a rainbow sometimes appears.',
        'Musim panas sering ada hujan sebentar, dan setelah hujan lebat kadang muncul pelangi.',
      ),
    },
    {
      sentence: say(
        [
          '有',
          '时候',
          '，',
          '一',
          '场',
          '大',
          '雨',
          '就',
          '把',
          '小',
          '路',
          '变成',
          '了',
          '一',
          '条',
          '小',
          '河',
          '。',
        ],
        'Sometimes one downpour turns a path into a stream.',
        'Kadang satu kali hujan lebat mengubah jalan setapak menjadi sungai kecil.',
      ),
    },
    {
      sentence: say(
        [
          '可是',
          '这',
          '几',
          '年',
          '，',
          '极端',
          '天气',
          '越',
          '来',
          '越',
          '多',
          '，',
          '有的',
          '地方',
          '异常',
          '炎热',
          '，',
          '有的',
          '地方',
          '异常',
          '干燥',
          '。',
        ],
        'But in recent years extreme weather has become more common: some places are unusually hot, others unusually dry.',
        'Tetapi beberapa tahun ini cuaca ekstrem makin sering: ada tempat yang luar biasa panas, ada yang luar biasa kering.',
      ),
    },
    {
      sentence: say(
        ['了解', '自然', '的', '这些', '变化', '，', '能', '帮助', '我们', '更', '好', '地', '保护', '自己', '。'],
        'Understanding these changes in nature helps us protect ourselves better.',
        'Memahami perubahan alam ini membantu kita melindungi diri dengan lebih baik.',
      ),
    },
  ],
};

/** STORM is Rina and Li Ming caught in a summer storm, the unit's listening dialogue. */
const STORM: Passage = {
  title: { en: 'Caught in the rain', id: 'Kehujanan' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['今天', '天气', '这么', '晴朗', '，', '我们', '去', '公园', '走', '走', '吧', '。'],
        "It's so clear and sunny today. Let's go for a walk in the park.",
        'Cuaca hari ini cerah sekali. Ayo jalan-jalan ke taman.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '啊', '，', '不过', '听说', '下午', '可能', '有', '阵雨', '。'],
        'Sure, but I heard there might be showers this afternoon.',
        'Boleh, tapi katanya sore nanti mungkin ada hujan sebentar.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['没有', '关系', '，', '我', '带', '了', '伞', '。'],
        "No problem, I've brought an umbrella.",
        'Tidak apa-apa, aku bawa payung.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(['你', '听', '，', '打雷', '了', '！'], "Listen, it's thundering!", 'Dengar, ada guntur!'),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['刚才', '还是', '大', '太阳', '，', '一下', '子', '就', '要', '下雨', '了', '。'],
        "A moment ago it was bright sunshine, and suddenly it's about to rain.",
        'Barusan masih terik, tiba-tiba sudah mau hujan.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['快', '到', '那边', '的', '房子', '里', '去', '，', '别', '被', '雨', '淋', '了', '。'],
        "Quick, into that building over there, or we'll get soaked.",
        'Cepat masuk ke bangunan di sana, jangan sampai kehujanan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['好', '大', '的', '雨', '！', '还', '好', '我们', '跑', '得', '快', '。'],
        'What a downpour! Good thing we ran fast.',
        'Hujannya deras sekali! Untung kita lari cepat.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['你', '看', '，', '雨', '停', '了', '，', '天', '上', '出现', '了', '一', '道', '彩虹', '！'],
        "Look, the rain has stopped and there's a rainbow!",
        'Lihat, hujan berhenti dan muncul pelangi!',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['夏天', '的', '雨', '就是', '这样', '，', '来', '得', '快', '，', '去', '得', '也', '快', '。'],
        'Summer rain is like that: it comes fast and goes fast.',
        'Hujan musim panas memang begitu: datang cepat, pergi pun cepat.',
      ),
    },
  ],
};

/** BIRDS is the short story learners retell aloud. */
const BIRDS: Passage = {
  title: { en: 'Birds that fly south', id: 'Burung yang terbang ke selatan' },
  lines: [
    {
      sentence: say(
        ['每', '年', '秋天', '，', '北方', '开始', '变', '冷', '。'],
        'Every autumn the north starts to get cold.',
        'Setiap musim gugur utara mulai dingin.',
      ),
    },
    {
      sentence: say(
        ['很', '多', '鸟', '离开', '北方', '，', '飞', '到', '几', '千', '公里', '以外', '的', '南方', '。'],
        'Many birds leave the north and fly thousands of kilometres south.',
        'Banyak burung meninggalkan utara dan terbang ribuan kilometer ke selatan.',
      ),
    },
    {
      sentence: say(
        ['它们', '不', '会', '走', '错', '路', '，', '这', '是', '一', '种', '本能', '。'],
        "They never lose their way. It's an instinct.",
        'Mereka tidak tersesat. Itu naluri.',
      ),
    },
    {
      sentence: say(
        ['第', '二', '年', '春天', '，', '温度', '适宜', '了', '，', '它们', '又', '飞', '回', '北方', '。'],
        'The next spring, when the temperature is right, they fly north again.',
        'Musim semi berikutnya, saat suhu cocok, mereka terbang kembali ke utara.',
      ),
    },
    {
      sentence: say(
        ['它们', '在', '那里', '繁殖', '，', '生', '下', '小', '鸟', '。'],
        'They breed there and raise their young.',
        'Mereka berkembang biak di sana dan menetaskan anak burung.',
      ),
    },
  ],
};

/**
 * HSK6_UNIT18 is unit 18 of HSK 6: Rina's column explains the regular patterns of nature, from
 * the daily rise and fall of the sea to the seasons and birds that fly south each autumn, and she
 * and Li Ming are caught in a summer storm. Uses 2025 levels 1–5 plus this unit's level-6 words
 * only. Grammar: 〔六级 450〕 主语（非生物体）+把+宾语+动词+其他成分. All text is original.
 */
export const HSK6_UNIT18: Unit = {
  id: 'hsk6-u18',
  level: 6,
  title: { en: 'The rhythms of nature', id: 'Irama alam' },
  scene: {
    en: 'Rina writes about the tides, the seasons and birds that fly south',
    id: 'Rina menulis tentang pasang surut, musim, dan burung yang terbang ke selatan',
  },
  goal: {
    en: 'I can describe natural cycles such as tides, seasons and bird migration.',
    id: 'Saya bisa menjelaskan siklus alam seperti pasang surut, musim, dan migrasi burung.',
  },
  emblem: '周期',
  lessons: [
    {
      id: 'hsk6-u18-l1',
      title: { en: "Nature's rhythms: sun, rain and storms", id: 'Irama alam: matahari, hujan, dan badai' },
      teaches: ['晴朗', '阵雨', '一阵', '打雷', '雷', '闪电', '闪', '淋', '彩虹', '潮湿', '干燥'],
      exercises: [
        {
          kind: K.NewWord,
          word: '晴朗',
          example: say(
            ['今天', '天气', '晴朗', '，', '很', '适合', '出去', '走', '走', '。'],
            "It's clear and sunny today, perfect for going out.",
            'Hari ini cerah, sangat cocok untuk jalan-jalan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '阵雨',
          example: say(
            ['下午', '可能', '会', '有', '阵雨', '，', '记得', '带', '伞', '。'],
            'There may be showers this afternoon. Remember your umbrella.',
            'Sore nanti mungkin ada hujan sebentar, jangan lupa bawa payung.',
          ),
        },
        {
          kind: K.NewWord,
          word: '一阵',
          example: say(
            ['外面', '刮', '了', '一阵', '大', '风', '。'],
            'A gust of strong wind blew outside.',
            'Di luar bertiup angin kencang sebentar.',
          ),
          collocations: [say(['一阵', '大', '雨'], 'a burst of heavy rain', 'hujan lebat sebentar')],
        },
        { kind: K.Listen, word: '一阵', options: ['一阵', '一直', '一起'] },
        {
          kind: K.NewWord,
          word: '打雷',
          example: say(
            ['打雷', '的', '时候', '，', '不要', '站', '在', '大', '树', '下面', '。'],
            "Don't stand under big trees when it's thundering.",
            'Saat ada petir, jangan berdiri di bawah pohon besar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '雷',
          example: say(
            ['雷', '声', '越', '来', '越', '大', '了', '。'],
            'The thunder is getting louder and louder.',
            'Suara guntur makin keras.',
          ),
        },
        {
          kind: K.NewWord,
          word: '闪电',
          example: say(
            ['天', '上', '出现', '了', '一', '道', '闪电', '。'],
            'A flash of lightning appeared in the sky.',
            'Kilat muncul di langit.',
          ),
        },
        { kind: K.ChooseMeaning, word: '闪电', options: ['闪电', '彩虹', '阵雨'] },
        {
          kind: K.NewWord,
          word: '闪',
          example: say(
            ['很', '远', '的', '地方', '有', '一', '个', '灯', '闪', '了', '一下', '。'],
            'A light far away flashed once.',
            'Sebuah lampu di kejauhan berkilat sekali.',
          ),
        },
        {
          kind: K.NewWord,
          word: '淋',
          example: say(
            ['他', '忘', '了', '带', '伞', '，', '被', '雨', '淋', '了', '。'],
            'He forgot his umbrella and got soaked.',
            'Dia lupa bawa payung dan kehujanan.',
          ),
          collocations: [say(['被', '雨', '淋'], 'get caught in the rain', 'kehujanan')],
        },
        { kind: K.Listen, word: '淋', options: ['淋', '零', '里'] },
        {
          kind: K.NewWord,
          word: '彩虹',
          example: say(
            ['雨', '停', '了', '，', '天', '上', '出现', '了', '彩虹', '。'],
            'The rain stopped and a rainbow appeared.',
            'Hujan berhenti dan muncul pelangi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '潮湿',
          example: say(
            ['南方', '的', '春天', '很', '潮湿', '，', '衣服', '很', '难', '干', '。'],
            'Spring in the south is damp, and clothes take ages to dry.',
            'Musim semi di selatan sangat lembap, pakaian sulit kering.',
          ),
        },
        {
          kind: K.NewWord,
          word: '干燥',
          example: say(
            ['北方', '的', '冬天', '很', '干燥', '，', '要', '多', '喝', '水', '。'],
            'Northern winters are dry, so drink plenty of water.',
            'Musim dingin di utara sangat kering, jadi banyak minum air.',
          ),
        },
        { kind: K.Listen, word: '干燥', options: ['干燥', '感到', '干净'] },
        {
          kind: K.Contrast,
          words: ['潮湿', '干燥'] as const,
          note: {
            en: '潮湿 means damp, with a lot of water in the air, like the south in spring. 干燥 is the opposite: dry, with little water in the air, like a northern winter.',
            id: '潮湿 berarti lembap, udaranya banyak mengandung air, seperti selatan di musim semi. 干燥 sebaliknya: kering, udaranya sedikit air, seperti musim dingin di utara.',
          },
          sentence: say(
            ['这里', '的', '空气', '很', '干燥', '。'],
            'The air here is very dry.',
            'Udara di sini sangat kering.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['下午', '可能', '有', '阵雨', '，', '别', '被', '雨', '淋', '了', '。'],
            "There may be showers this afternoon; don't get soaked.",
            'Sore nanti mungkin hujan sebentar, jangan sampai kehujanan.',
          ),
          distractors: ['闪电', '晴朗'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['雨', '停', '了', '，', '天', '上', '出现', '了', '彩虹', '。'],
            'The rain stopped and a rainbow appeared.',
            'Hujan berhenti dan muncul pelangi.',
          ),
          distractors: ['雷', '潮湿'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['外面', '在', '打雷', '，', '我们', '还', '出去', '吗', '？'],
            "It's thundering outside. Are we still going out?",
            'Di luar ada petir. Kita masih jadi keluar?',
          ),
          options: [
            say(
              ['等', '雨', '停', '了', '再', '去', '吧', '。'],
              "Let's wait till the rain stops.",
              'Tunggu hujan reda saja.',
            ),
            say(['我', '已经', '吃', '饱', '了', '。'], "I'm already full.", 'Aku sudah kenyang.'),
            say(['他', '是', '我', '的', '同学', '。'], "He's my classmate.", 'Dia teman sekelasku.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['晴朗', '打雷', '闪', '干燥'] },
      ],
    },
    {
      id: 'hsk6-u18-l2',
      title: { en: "Nature's rhythms: heat and cold", id: 'Irama alam: panas dan dingin' },
      teaches: ['炎热', '严寒', '温和', '中暑', '羽绒服', '湿度', '适宜', '极端', '极为', '异常', '调节'],
      exercises: [
        {
          kind: K.NewWord,
          word: '炎热',
          example: say(
            ['夏天', '的', '中午', '非常', '炎热', '。'],
            'Summer middays are scorching hot.',
            'Siang hari di musim panas sangat terik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '严寒',
          example: say(
            ['北方', '冬天', '严寒', '，', '有', '时候', '到', '零下', '二', '十', '摄氏度', '。'],
            'Northern winters are bitterly cold, sometimes twenty below zero.',
            'Musim dingin di utara sangat dingin, kadang sampai dua puluh derajat di bawah nol.',
          ),
        },
        {
          kind: K.NewWord,
          word: '温和',
          example: say(
            ['这里', '的', '气候', '很', '温和', '，', '不', '冷', '也', '不', '热', '。'],
            'The climate here is mild, neither cold nor hot.',
            'Iklim di sini sejuk, tidak dingin dan tidak panas.',
          ),
        },
        { kind: K.ChooseMeaning, word: '温和', options: ['温和', '炎热', '严寒'] },
        {
          kind: K.NewWord,
          word: '中暑',
          example: say(
            ['天气', '太', '热', '，', '他', '在', '外面', '工作', '中暑', '了', '。'],
            'It was so hot that he got heatstroke working outside.',
            'Cuaca sangat panas sehingga dia terkena sengatan panas saat bekerja di luar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '羽绒服',
          example: say(
            ['冬天', '去', '北方', '，', '要', '带', '一', '件', '厚', '羽绒服', '。'],
            'Take a thick down jacket if you go north in winter.',
            'Kalau ke utara di musim dingin, bawalah jaket bulu angsa yang tebal.',
          ),
        },
        { kind: K.Listen, word: '中暑', options: ['中暑', '中午', '种'] },
        {
          kind: K.NewWord,
          word: '湿度',
          example: say(
            ['今天', '的', '湿度', '很', '高', '，', '觉得', '很', '不', '舒服', '。'],
            'Humidity is high today, and it feels uncomfortable.',
            'Kelembapan hari ini tinggi, rasanya tidak nyaman.',
          ),
        },
        {
          kind: K.NewWord,
          word: '适宜',
          example: say(
            ['春天', '的', '温度', '很', '适宜', '，', '人', '们', '都', '喜欢', '出去', '玩', '。'],
            'Spring temperatures are just right, and everyone likes going out.',
            'Suhu musim semi sangat cocok, semua orang suka keluar bermain.',
          ),
        },
        {
          kind: K.NewWord,
          word: '极端',
          example: say(
            ['最近', '极端', '天气', '越', '来', '越', '多', '了', '。'],
            'Extreme weather has become more common recently.',
            'Akhir-akhir ini cuaca ekstrem makin sering.',
          ),
          collocations: [say(['极端', '天气'], 'extreme weather', 'cuaca ekstrem')],
        },
        {
          kind: K.NewWord,
          word: '极为',
          example: say(
            ['这个', '地方', '夏天', '极为', '炎热', '。'],
            'It is extremely hot here in summer.',
            'Tempat ini sangat panas di musim panas.',
          ),
        },
        { kind: K.Listen, word: '极为', options: ['极为', '机会', '季节'] },
        {
          kind: K.NewWord,
          word: '异常',
          example: say(
            ['今年', '冬天', '异常', '温和', '，', '一', '次', '雪', '也', '没有', '下', '。'],
            "This winter has been unusually mild; it hasn't snowed once.",
            'Musim dingin tahun ini luar biasa hangat, salju tidak turun sekali pun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '调节',
          example: say(
            ['人', '的', '身体', '能', '自己', '调节', '温度', '。'],
            'The human body can regulate its own temperature.',
            'Tubuh manusia bisa mengatur suhunya sendiri.',
          ),
        },
        { kind: K.ChooseMeaning, word: '调节', options: ['调节', '适宜', '湿度'] },
        {
          kind: K.Contrast,
          words: ['极为', '极端'] as const,
          note: {
            en: '极为 is an adverb meaning "extremely" and goes before an adjective: 极为炎热. 极端 is an adjective meaning "extreme", usually before a noun: 极端天气.',
            id: '极为 adalah kata keterangan "sangat" dan diletakkan sebelum kata sifat: 极为炎热. 极端 adalah kata sifat "ekstrem", biasanya sebelum kata benda: 极端天气.',
          },
          sentence: say(
            ['这', '件', '事', '极为', '重要', '。'],
            'This matter is extremely important.',
            'Hal ini sangat penting.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['天气', '太', '炎热', '，', '多', '喝', '水', '才', '不', '会', '中暑', '。'],
            "It's scorching; drink plenty of water and you won't get heatstroke.",
            'Cuaca sangat panas; banyak minum air supaya tidak terkena sengatan panas.',
          ),
          distractors: ['严寒', '羽绒服'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这里', '的', '气候', '极为', '温和', '。'],
            'The climate here is extremely mild.',
            'Iklim di sini sangat sejuk.',
          ),
          distractors: ['异常', '湿度'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['去', '北方', '要', '带', '什么', '衣服', '？'],
            'What clothes should I take to the north?',
            'Pakaian apa yang harus kubawa ke utara?',
          ),
          options: [
            say(['带', '一', '本', '书', '吧', '。'], 'Take a book.', 'Bawa sebuah buku.'),
            say(
              ['那里', '严寒', '，', '一定', '要', '带', '羽绒服', '。'],
              "It's bitterly cold there; you must take a down jacket.",
              'Di sana sangat dingin, kamu harus bawa jaket bulu angsa.',
            ),
            say(['我', '坐', '飞机', '去', '。'], "I'm going by plane.", 'Aku naik pesawat.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['炎热', '中暑', '适宜', '调节'] },
      ],
    },
    {
      id: 'hsk6-u18-l3',
      title: { en: "Nature's rhythms: water and sea", id: 'Irama alam: air dan laut' },
      teaches: ['海面', '水面', '水流', '浮', '滴', '露', '沟', '鲨鱼', '捕', '均匀', '大地'],
      exercises: [
        {
          kind: K.NewWord,
          word: '海面',
          example: say(
            ['太阳', '出来', '了', '，', '海面', '变', '得', '很', '亮', '。'],
            "The sun came out and the sea's surface grew bright.",
            'Matahari terbit dan permukaan laut menjadi terang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '水面',
          example: say(
            ['一', '只', '小', '鸟', '停', '在', '水面', '上', '。'],
            'A little bird rested on the water.',
            'Seekor burung kecil hinggap di permukaan air.',
          ),
        },
        { kind: K.ChooseMeaning, word: '水面', options: ['水面', '海面', '水流'] },
        {
          kind: K.NewWord,
          word: '水流',
          example: say(
            ['这', '条', '河', '的', '水流', '很', '快', '，', '不', '能', '下去', '游泳', '。'],
            "The river's current is fast; you mustn't swim in it.",
            'Arus sungai ini deras, tidak boleh berenang di sana.',
          ),
        },
        {
          kind: K.NewWord,
          word: '浮',
          example: say(
            ['一', '个', '空', '瓶子', '浮', '在', '水面', '上', '。'],
            'An empty bottle floats on the water.',
            'Sebuah botol kosong mengapung di permukaan air.',
          ),
        },
        { kind: K.Listen, word: '浮', options: ['浮', '不', '路'] },
        {
          kind: K.NewWord,
          word: '滴',
          example: say(
            ['天', '上', '开始', '滴', '雨', '了', '。'],
            "It's started to spit with rain.",
            'Langit mulai meneteskan hujan.',
          ),
          collocations: [say(['一', '滴', '水'], 'a drop of water', 'setetes air')],
        },
        {
          kind: K.NewWord,
          word: '露',
          example: say(
            ['早上', '，', '草', '上', '有', '很', '多', '露', '。'],
            "In the morning there's a lot of dew on the grass.",
            'Pagi hari banyak embun di rumput.',
          ),
        },
        {
          kind: K.NewWord,
          word: '沟',
          example: say(
            ['路边', '有', '一', '条', '沟', '，', '雨', '水', '都', '流', '到', '了', '沟', '里', '。'],
            "There's a ditch by the road, and the rainwater all ran into it.",
            'Di tepi jalan ada parit, dan air hujan mengalir ke dalamnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '鲨鱼',
          example: say(
            ['这', '片', '海', '里', '有', '鲨鱼', '，', '游泳', '要', '小心', '。'],
            'There are sharks in this sea; be careful swimming.',
            'Di laut ini ada hiu, hati-hati berenang.',
          ),
        },
        { kind: K.Listen, word: '鲨鱼', options: ['鲨鱼', '沙发', '上午'] },
        {
          kind: K.NewWord,
          word: '捕',
          example: say(
            ['鸟', '会', '到', '水面', '上', '捕', '鱼', '。'],
            "Birds come to the water's surface to catch fish.",
            'Burung datang ke permukaan air untuk menangkap ikan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '均匀',
          example: say(
            ['这个', '地方', '一', '年', '的', '雨', '水', '很', '均匀', '。'],
            'Rain here is spread evenly through the year.',
            'Hujan di tempat ini merata sepanjang tahun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '大地',
          example: say(
            ['春天', '来', '了', '，', '大地', '上', '开', '满', '了', '花', '。'],
            'Spring has come and the land is full of flowers.',
            'Musim semi tiba dan bumi penuh bunga.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['海面', '水面'] as const,
          note: {
            en: '海面 is only the surface of the sea. 水面 is the surface of any water, a river, a lake or the sea.',
            id: '海面 hanya permukaan laut. 水面 adalah permukaan air apa saja, sungai, danau, atau laut.',
          },
          sentence: say(
            ['河', '的', '水面', '上', '有', '很', '多', '小', '船', '。'],
            'There are many small boats on the river.',
            'Di permukaan sungai ada banyak perahu kecil.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['一', '个', '空', '瓶子', '浮', '在', '水面', '上', '。'],
            'An empty bottle floats on the water.',
            'Sebuah botol kosong mengapung di permukaan air.',
          ),
          distractors: ['沟', '滴'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['鸟', '会', '到', '海面', '上', '捕', '鱼', '。'],
            "Birds come to the sea's surface to catch fish.",
            'Burung datang ke permukaan laut untuk menangkap ikan.',
          ),
          distractors: ['露', '均匀'],
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['这里', '可以', '游泳', '吗', '？'], 'Can you swim here?', 'Bolehkah berenang di sini?'),
          options: [
            say(
              ['可以', '，', '我', '明天', '去', '买', '菜', '。'],
              "Yes, I'm going food shopping tomorrow.",
              'Boleh, besok aku belanja sayur.',
            ),
            say(
              ['不', '可以', '，', '我', '不', '认识', '他', '。'],
              "No, I don't know him.",
              'Tidak, aku tidak kenal dia.',
            ),
            say(
              ['最好', '不要', '，', '这里', '水流', '很', '快', '，', '还', '有', '鲨鱼', '。'],
              'Better not: the current is fast here, and there are sharks.',
              'Sebaiknya jangan, arusnya deras dan ada hiu.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['浮', '露', '沟', '鲨鱼'] },
      ],
    },
    {
      id: 'hsk6-u18-l4',
      title: { en: "Nature's rhythms: life and its cycles", id: 'Irama alam: kehidupan dan siklusnya' },
      teaches: ['本能', '繁殖', '野生', '野', '蚂蚁', '蜜蜂', '生命力', '周期', '释放', '减弱', '景象', '成'],
      exercises: [
        {
          kind: K.NewWord,
          word: '本能',
          example: say(
            ['小', '鸟', '会', '飞', '是', '一', '种', '本能', '。'],
            'A young bird flying is an instinct.',
            'Burung kecil bisa terbang adalah naluri.',
          ),
        },
        {
          kind: K.NewWord,
          word: '繁殖',
          example: say(
            ['很', '多', '动物', '在', '春天', '繁殖', '。'],
            'Many animals breed in spring.',
            'Banyak hewan berkembang biak di musim semi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '野生',
          example: say(
            ['这里', '有', '很', '多', '野生', '动物', '。'],
            'There are many wild animals here.',
            'Di sini ada banyak hewan liar.',
          ),
          collocations: [say(['野生', '动物'], 'wild animal', 'hewan liar')],
        },
        { kind: K.ChooseMeaning, word: '野生', options: ['野生', '本能', '周期'] },
        {
          kind: K.NewWord,
          word: '野',
          example: say(
            ['他', '喜欢', '去', '野', '外', '走', '走', '，', '看', '看', '大自然', '。'],
            'He likes going out into the countryside to see nature.',
            'Dia suka ke alam terbuka untuk melihat alam.',
          ),
        },
        {
          kind: K.NewWord,
          word: '蚂蚁',
          example: say(
            ['地', '上', '有', '很', '多', '蚂蚁', '在', '搬', '东西', '。'],
            'Lots of ants on the ground are carrying things.',
            'Banyak semut di tanah sedang mengangkut barang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '蜜蜂',
          example: say(
            ['春天', '，', '蜜蜂', '在', '花', '上', '飞', '来', '飞', '去', '。'],
            'In spring bees fly from flower to flower.',
            'Di musim semi lebah terbang dari bunga ke bunga.',
          ),
        },
        { kind: K.Listen, word: '蜜蜂', options: ['蜜蜂', '米饭', '机会'] },
        {
          kind: K.NewWord,
          word: '生命力',
          example: say(
            ['这', '种', '小', '草', '的', '生命力', '非常', '强', '。'],
            'This little grass is incredibly hardy.',
            'Rumput kecil ini daya hidupnya sangat kuat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '周期',
          example: say(
            ['这', '种', '变化', '有', '一定', '的', '周期', '。'],
            'This change follows a certain cycle.',
            'Perubahan ini punya siklus tertentu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '释放',
          example: say(
            ['植物', '白天', '会', '释放', '很', '多', '空气', '里', '需要', '的', '东西', '。'],
            'Plants give off a lot of what the air needs during the day.',
            'Tumbuhan melepaskan banyak hal yang dibutuhkan udara pada siang hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '减弱',
          example: say(
            ['下午', '，', '风', '慢', '慢', '减弱', '了', '。'],
            'In the afternoon the wind slowly weakened.',
            'Sore hari angin perlahan melemah.',
          ),
        },
        { kind: K.Listen, word: '减弱', options: ['减弱', '减少', '简单'] },
        {
          kind: K.NewWord,
          word: '景象',
          example: say(
            ['春天', '到处', '都', '是', '美丽', '的', '景象', '。'],
            'In spring there are beautiful sights everywhere.',
            'Di musim semi di mana-mana ada pemandangan indah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '成',
          example: say(
            ['今年', '的', '雨', '水', '比', '去年', '少', '了', '两', '成', '。'],
            'Rainfall this year is twenty per cent lower than last year.',
            'Curah hujan tahun ini dua puluh persen lebih sedikit daripada tahun lalu.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['野生', '野'] as const,
          note: {
            en: '野生 means living wild in nature and goes before a noun: 野生动物. 野 alone also means wild, but it is often used for open country outside towns, as in 野外.',
            id: '野生 berarti hidup liar di alam dan diletakkan sebelum kata benda: 野生动物. 野 juga berarti liar, tetapi sering untuk alam terbuka di luar kota, seperti 野外.',
          },
          sentence: say(
            ['我们', '在', '山', '里', '看', '到', '了', '野生', '的', '鸟', '。'],
            'We saw wild birds in the mountains.',
            'Kami melihat burung liar di pegunungan.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['春天', '，', '很', '多', '野生', '动物', '开始', '繁殖', '。'],
            'In spring many wild animals start to breed.',
            'Di musim semi banyak hewan liar mulai berkembang biak.',
          ),
          distractors: ['蚂蚁', '减弱'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '种', '小', '草', '的', '生命力', '很', '强', '。'],
            'This little grass is very hardy.',
            'Rumput kecil ini daya hidupnya kuat.',
          ),
          distractors: ['释放', '成'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['蚂蚁', '为什么', '会', '找', '到', '回', '家', '的', '路', '？'],
            'How do ants find their way home?',
            'Bagaimana semut menemukan jalan pulang?',
          ),
          options: [
            say(['这', '是', '一', '种', '本能', '。'], "It's an instinct.", 'Itu naluri.'),
            say(['因为', '今天', '是', '星期天', '。'], 'Because today is Sunday.', 'Karena hari ini hari Minggu.'),
            say(['它们', '坐', '公共', '汽车', '。'], 'They take the bus.', 'Mereka naik bus.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['本能', '繁殖', '景象', '周期'] },
      ],
    },
    {
      id: 'hsk6-u18-l5',
      title: { en: 'Reading: nature keeps time', id: 'Membaca: alam punya jadwalnya sendiri' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: CYCLES },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔六级 450〕 Things as the subject of 把',
              id: '〔六级 450〕 Benda sebagai subjek kalimat 把',
            },
            pattern: '主语（非生物体）+ 把 + 宾语 + 动词 + 其他成分',
            rule: {
              en: 'In this kind of 把 sentence the subject is not a person but a thing or force of nature, such as rain, wind, sunlight or the moon. It shows what that thing does to the object and what result follows. As with all 把 sentences, the verb needs something after it, such as 了, a complement or 成.',
              id: 'Dalam kalimat 把 jenis ini subjeknya bukan orang, melainkan benda atau kekuatan alam, seperti hujan, angin, sinar matahari, atau bulan. Kalimat ini menunjukkan apa yang dilakukan benda itu terhadap objek dan hasilnya. Seperti semua kalimat 把, kata kerjanya harus diikuti sesuatu, misalnya 了, pelengkap, atau 成.',
            },
            examples: [
              say(
                ['一', '场', '大', '雨', '把', '小', '路', '变成', '了', '一', '条', '小', '河', '。'],
                'One downpour turned the path into a stream.',
                'Satu kali hujan lebat mengubah jalan setapak menjadi sungai kecil.',
              ),
              say(
                ['月亮', '把', '海', '水', '一点儿', '一点儿', '地', '吸', '向', '了', '自己', '。'],
                'The moon pulls the seawater towards itself little by little.',
                'Bulan menarik air laut sedikit demi sedikit ke arahnya.',
              ),
              say(
                ['一阵', '大', '风', '把', '门', '吹', '开', '了', '。'],
                'A gust of wind blew the door open.',
                'Angin kencang meniup pintu hingga terbuka.',
              ),
              say(
                ['阳光', '把', '大地', '照', '得', '很', '亮', '。'],
                'Sunlight lit the land up brightly.',
                'Sinar matahari menerangi bumi dengan terang.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: CYCLES,
          question: {
            prompt: say(
              ['海', '边', '的', '水面', '为什么', '会', '变', '高', '？'],
              'Why does the sea by the shore rise?',
              'Mengapa permukaan laut di tepi pantai naik?',
            ),
            options: [
              say(['因为', '下', '了', '大', '雨'], 'Because of heavy rain', 'Karena hujan lebat'),
              say(
                ['因为', '月亮', '把', '海', '水', '吸', '向', '了', '自己'],
                'Because the moon pulls the water towards itself',
                'Karena bulan menarik air laut ke arahnya',
              ),
              say(['因为', '天气', '很', '热'], 'Because the weather is hot', 'Karena cuaca panas'),
              say(['因为', '有', '鲨鱼'], 'Because there are sharks', 'Karena ada hiu'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: CYCLES,
          question: {
            prompt: say(
              ['南方', '的', '气候', '怎么样', '？'],
              'What is the southern climate like?',
              'Bagaimana iklim di selatan?',
            ),
            options: [
              say(['极为', '严寒'], 'Bitterly cold', 'Sangat dingin'),
              say(['非常', '干燥'], 'Very dry', 'Sangat kering'),
              say(
                ['比较', '温和', '，', '常年', '潮湿'],
                'Fairly mild and damp all year',
                'Cukup sejuk dan lembap sepanjang tahun',
              ),
              say(['夏天', '下', '雪'], 'It snows in summer', 'Turun salju di musim panas'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: CYCLES,
          question: {
            prompt: say(
              ['鸟', '为什么', '不', '会', '走', '错', '路', '？'],
              "Why don't the birds lose their way?",
              'Mengapa burung tidak tersesat?',
            ),
            options: [
              say(['有', '人', '带', '它们', '飞'], 'Someone guides them', 'Ada yang membimbing mereka terbang'),
              say(['它们', '看', '地图'], 'They read maps', 'Mereka membaca peta'),
              say(['它们', '飞', '得', '很', '慢'], 'They fly slowly', 'Mereka terbang pelan'),
              say(['这', '是', '一', '种', '本能'], "It's an instinct", 'Itu naluri'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: CYCLES,
          question: {
            prompt: say(
              ['根据', '文章', '，', '下面', '哪个', '是', '对', '的', '？'],
              'According to the text, which is true?',
              'Menurut teks itu, mana yang benar?',
            ),
            options: [
              say(
                ['这', '几', '年', '极端', '天气', '越', '来', '越', '多'],
                'Extreme weather has become more common in recent years',
                'Beberapa tahun ini cuaca ekstrem makin sering',
              ),
              say(
                ['野生', '动物', '在', '秋天', '繁殖'],
                'Wild animals breed in autumn',
                'Hewan liar berkembang biak di musim gugur',
              ),
              say(
                ['彩虹', '在', '下雨', '以前', '出现'],
                'Rainbows appear before the rain',
                'Pelangi muncul sebelum hujan',
              ),
              say(
                ['季节', '的', '变化', '没有', '周期'],
                'The seasons follow no cycle',
                'Pergantian musim tidak punya siklus',
              ),
            ],
            answer: 0,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['北方', '的', '冬天', '极为', '严寒', '，', '南方', '的', '气候', '比较', '温和', '。'],
              'Northern winters are bitterly cold, while the south is fairly mild.',
              'Musim dingin di utara sangat dingin, sedangkan iklim selatan cukup sejuk.',
            ),
            say(
              ['春天', '温度', '适宜', '，', '很', '多', '野生', '动物', '开始', '繁殖', '。'],
              'In spring the temperature is just right, and many wild animals start to breed.',
              'Di musim semi suhunya cocok, dan banyak hewan liar mulai berkembang biak.',
            ),
          ],
          gaps: [
            { line: 0, index: 4, options: ['严寒', '炎热', '潮湿', '干燥'] },
            { line: 0, index: 10, options: ['温和', '异常', '极端', '均匀'] },
            { line: 1, index: 2, options: ['适宜', '减弱', '调节', '释放'] },
            { line: 1, index: 9, options: ['繁殖', '捕', '浮', '闪'] },
          ],
        },
      ],
    },
    {
      id: 'hsk6-u18-l6',
      title: { en: 'Listening: caught in the rain', id: 'Mendengar: kehujanan' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: STORM,
          question: {
            prompt: say(
              ['他们', '本来', '打算', '去', '哪儿', '？'],
              'Where were they planning to go?',
              'Ke mana mereka awalnya berencana pergi?',
            ),
            options: [
              say(['去', '海', '边'], 'To the seaside', 'Ke pantai'),
              say(['去', '公园'], 'To the park', 'Ke taman'),
              say(['去', '图书馆'], 'To the library', 'Ke perpustakaan'),
              say(['去', '商店'], 'To the shop', 'Ke toko'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: STORM,
          question: {
            prompt: say(
              ['为什么', '他们', '要', '到', '房子', '里', '去', '？'],
              'Why do they go into the building?',
              'Mengapa mereka masuk ke bangunan?',
            ),
            options: [
              say(['因为', '太', '热', '了'], "It's too hot", 'Karena terlalu panas'),
              say(['因为', '想', '喝', '咖啡'], 'They want coffee', 'Karena ingin minum kopi'),
              say(['因为', '要', '下雨', '了'], "It's about to rain", 'Karena akan hujan'),
              say(['因为', '李明', '累', '了'], 'Li Ming is tired', 'Karena Li Ming lelah'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: STORM,
          question: {
            prompt: say(
              ['雨', '停', '了', '以后', '，', '天', '上', '出现', '了', '什么', '？'],
              'What appeared in the sky after the rain?',
              'Apa yang muncul di langit setelah hujan?',
            ),
            options: [
              say(['闪电'], 'Lightning', 'Kilat'),
              say(['月亮'], 'The moon', 'Bulan'),
              say(['很', '多', '鸟'], 'Many birds', 'Banyak burung'),
              say(['彩虹'], 'A rainbow', 'Pelangi'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['天气', '晴朗', '，', '他们', '去', '公园', '走', '走', '。'],
              'The weather was clear, so they went for a walk in the park.',
              'Cuaca cerah, jadi mereka berjalan-jalan ke taman.',
            ),
            say(['突然', '打雷', '了', '。'], 'Suddenly it thundered.', 'Tiba-tiba ada petir.'),
            say(
              ['他们', '跑', '到', '房子', '里', '，', '没有', '被', '雨', '淋', '。'],
              "They ran into a building and didn't get soaked.",
              'Mereka berlari ke dalam bangunan dan tidak kehujanan.',
            ),
            say(
              ['一阵', '大', '雨', '以后', '，', '雨', '停', '了', '。'],
              'After a burst of heavy rain, it stopped.',
              'Setelah hujan lebat sebentar, hujan berhenti.',
            ),
            say(
              ['天', '上', '出现', '了', '一', '道', '彩虹', '。'],
              'A rainbow appeared in the sky.',
              'Muncul pelangi di langit.',
            ),
          ],
          hint: { en: 'Put the afternoon in order.', id: 'Urutkan kejadian sore itu.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['夏天', '的', '雨', '就是', '这样', '，', '来', '得', '快', '，', '去', '得', '也', '快', '。'],
            'Summer rain is like that: it comes fast and goes fast.',
            'Hujan musim panas memang begitu: datang cepat, pergi pun cepat.',
          ),
        },
      ],
    },
    {
      id: 'hsk6-u18-l7',
      title: { en: 'Writing: the seasons where I live', id: 'Menulis: musim di tempatku' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['我', '的', '家乡', '常年', '炎热', '，', '一', '年', '只有', '两', '个', '季节', '。'],
              'My hometown is hot all year round and has only two seasons a year.',
              'Kampung halamanku panas sepanjang tahun dan hanya punya dua musim setahun.',
            ),
            say(
              [
                '四',
                '月',
                '到',
                '十',
                '月',
                '是',
                '干燥',
                '的',
                '季节',
                '，',
                '天气',
                '晴朗',
                '，',
                '常常',
                '很',
                '炎热',
                '。',
              ],
              'April to October is the dry season: clear skies, often scorching.',
              'April sampai Oktober musim kemarau: cerah dan sering sangat panas.',
            ),
            say(
              [
                '十',
                '一',
                '月',
                '到',
                '第',
                '二',
                '年',
                '三',
                '月',
                '是',
                '雨',
                '水',
                '多',
                '的',
                '季节',
                '，',
                '几乎',
                '每',
                '天',
                '下午',
                '都',
                '有',
                '阵雨',
                '。',
              ],
              'November to March is the rainy season, with showers almost every afternoon.',
              'November sampai Maret musim hujan, hampir setiap sore ada hujan sebentar.',
            ),
            say(
              ['这个', '季节', '的', '空气', '很', '潮湿', '，', '衣服', '很', '难', '干', '。'],
              'In the rainy season the air is damp, and clothes take ages to dry.',
              'Di musim hujan udaranya lembap, pakaian sulit kering.',
            ),
            say(
              ['有', '时候', '一', '场', '大', '雨', '就', '把', '路', '变成', '了', '小', '河', '。'],
              'Sometimes one downpour turns the road into a stream.',
              'Kadang satu kali hujan lebat mengubah jalan menjadi sungai kecil.',
            ),
            say(
              ['可是', '雨', '停', '以后', '，', '天', '上', '常常', '会', '出现', '彩虹', '。'],
              'But after the rain stops a rainbow often appears.',
              'Tetapi setelah hujan reda sering muncul pelangi.',
            ),
          ],
          removed: [1, 4],
          extra: [
            say(
              ['我', '的', '弟弟', '今年', '上', '大学', '了', '。'],
              'My younger brother started university this year.',
              'Adikku mulai kuliah tahun ini.',
            ),
          ],
        },
        { kind: K.Retell, passage: BIRDS, keywords: ['本能', '适宜', '繁殖', '南方', '北方'] },
        {
          kind: K.Compose,
          word: '适宜',
          model: say(
            ['春天', '的', '温度', '最', '适宜', '出去', '走', '走', '。'],
            'Spring temperatures are the best for going out.',
            'Suhu musim semi paling cocok untuk jalan-jalan.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Describe the weather and seasons where you live: what each season is like, what changes you notice in nature, and how people adjust their lives. Write at least 150 characters.',
            id: 'Gambarkan cuaca dan musim di tempat tinggalmu: seperti apa tiap musim, perubahan alam apa yang kamu perhatikan, dan bagaimana orang menyesuaikan hidupnya. Tulis minimal 150 karakter.',
          },
          minChars: 150,
          targets: ['炎热', '潮湿', '阵雨'],
          checklist: [
            { en: 'I described each season.', id: 'Aku menggambarkan tiap musim.' },
            { en: 'I said what changes I notice in nature.', id: 'Aku menyebutkan perubahan alam yang kuperhatikan.' },
            { en: 'I explained how people adjust.', id: 'Aku menjelaskan bagaimana orang menyesuaikan diri.' },
            {
              en: 'I used a 把 sentence with a thing as the subject.',
              id: 'Aku memakai kalimat 把 dengan benda sebagai subjek.',
            },
          ],
          model: [
            say(
              [
                '我',
                '住',
                '在',
                '雅加达',
                '，',
                '这里',
                '一',
                '年',
                '只有',
                '两',
                '个',
                '季节',
                '，',
                '一',
                '个',
                '干燥',
                '，',
                '一',
                '个',
                '潮湿',
                '。',
              ],
              'I live in Jakarta, which has only two seasons a year, one dry and one damp.',
              'Aku tinggal di Jakarta, yang hanya punya dua musim setahun, satu kering dan satu lembap.',
            ),
            say(
              [
                '干燥',
                '的',
                '季节',
                '，',
                '天气',
                '晴朗',
                '，',
                '中午',
                '极为',
                '炎热',
                '，',
                '在',
                '外面',
                '走',
                '一会儿',
                '就',
                '会',
                '出',
                '很',
                '多',
                '汗',
                '。',
              ],
              "In the dry season it's clear and the midday heat is intense; walk outside for a bit and you sweat a lot.",
              'Saat kemarau cuaca cerah dan siang hari sangat panas; berjalan sebentar di luar sudah berkeringat banyak.',
            ),
            say(
              [
                '很',
                '多',
                '人',
                '这个',
                '时候',
                '喜欢',
                '早上',
                '出去',
                '运动',
                '，',
                '因为',
                '中午',
                '容易',
                '中暑',
                '。',
              ],
              "Many people like exercising in the morning then, because it's easy to get heatstroke at midday.",
              'Banyak orang suka berolahraga pagi hari, karena siang hari mudah terkena sengatan panas.',
            ),
            say(
              [
                '雨',
                '水',
                '多',
                '的',
                '季节',
                '，',
                '几乎',
                '每',
                '天',
                '下午',
                '都',
                '有',
                '阵雨',
                '，',
                '有',
                '时候',
                '还',
                '打雷',
                '。',
              ],
              'In the rainy season there are showers almost every afternoon, sometimes with thunder.',
              'Saat musim hujan hampir setiap sore ada hujan sebentar, kadang disertai petir.',
            ),
            say(
              [
                '空气',
                '非常',
                '潮湿',
                '，',
                '一',
                '场',
                '大',
                '雨',
                '常常',
                '把',
                '马路',
                '变成',
                '小',
                '河',
                '，',
                '交通',
                '也',
                '很',
                '困难',
                '。',
              ],
              'The air is very damp, and one downpour often turns the roads into rivers and traffic becomes a nightmare.',
              'Udaranya sangat lembap, satu kali hujan lebat sering mengubah jalan menjadi sungai, dan lalu lintas jadi sulit.',
            ),
            say(
              ['所以', '大家', '出门', '都', '会', '带', '伞', '，', '也', '会', '早', '一点儿', '出发', '。'],
              'So everyone carries an umbrella and leaves a bit earlier.',
              'Jadi semua orang membawa payung dan berangkat lebih awal.',
            ),
            say(
              [
                '雨',
                '停',
                '以后',
                '，',
                '空气',
                '特别',
                '新鲜',
                '，',
                '天',
                '上',
                '有时',
                '还',
                '会',
                '出现',
                '彩虹',
                '，',
                '这',
                '是',
                '我',
                '最',
                '喜欢',
                '的',
                '时候',
                '。',
              ],
              "After the rain the air is wonderfully fresh and sometimes a rainbow appears; that's my favourite moment.",
              'Setelah hujan udara sangat segar dan kadang muncul pelangi; itulah saat favoritku.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk6-u18-l8',
      title: { en: 'Review: the rhythms of nature', id: 'Ulasan: irama alam' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '本能', options: ['本能', '景象', '生命力'] },
        { kind: K.Listen, word: '彩虹', options: ['彩虹', '菜单', '才'] },
        {
          kind: K.Collocate,
          pairs: [
            ['极端', '天气'],
            ['野生', '动物'],
            ['适宜', '温度'],
            ['一阵', '风'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['潮湿', '干燥'] as const,
          note: {
            en: '潮湿 means damp, with a lot of water in the air, like the south in spring. 干燥 is the opposite: dry, with little water in the air, like a northern winter.',
            id: '潮湿 berarti lembap, udaranya banyak mengandung air, seperti selatan di musim semi. 干燥 sebaliknya: kering, udaranya sedikit air, seperti musim dingin di utara.',
          },
          sentence: say(
            ['南方', '的', '春天', '特别', '潮湿', '。'],
            'Spring in the south is especially damp.',
            'Musim semi di selatan sangat lembap.',
          ),
        },
        {
          kind: K.Compose,
          word: '异常',
          model: say(
            ['今年', '夏天', '异常', '炎热', '，', '很', '多', '人', '都', '中暑', '了', '。'],
            'This summer was unusually hot, and many people got heatstroke.',
            'Musim panas tahun ini luar biasa panas, banyak orang terkena sengatan panas.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['一阵', '大', '雨', '把', '我们', '的', '衣服', '淋', '湿', '了', '。'],
            'A burst of heavy rain soaked our clothes.',
            'Hujan lebat sebentar membasahi pakaian kami.',
          ),
          distractors: ['闪电', '露'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['今天', '出去', '要', '带', '什么', '？'],
            'What should I take when I go out today?',
            'Apa yang harus kubawa keluar hari ini?',
          ),
          options: [
            say(
              ['带', '把', '伞', '吧', '，', '下午', '可能', '有', '阵雨', '。'],
              'Take an umbrella; there may be showers this afternoon.',
              'Bawa payung, sore nanti mungkin hujan sebentar.',
            ),
            say(
              ['我', '昨天', '看', '了', '一', '个', '电影', '。'],
              'I watched a film yesterday.',
              'Kemarin aku menonton film.',
            ),
            say(
              ['他', '的', '中文', '很', '好', '。'],
              'His Chinese is very good.',
              'Bahasa Mandarinnya sangat bagus.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['蚂蚁', '蜜蜂', '鲨鱼', '彩虹'] },
        { kind: K.Listen, word: '释放', options: ['释放', '是否', '适宜'] },
        { kind: K.Match, words: ['水流', '大地', '湿度', '均匀'] },
      ],
    },
  ],
};
