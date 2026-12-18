import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** COLUMN is the text "Eating in Jakarta". */
const COLUMN: Passage = {
  title: { en: 'Eating in Jakarta', id: 'Makan di Jakarta' },
  lines: [
    {
      sentence: say(
        [
          '这',
          '是',
          '我',
          '用',
          '两',
          '种',
          '语言',
          '写',
          '的',
          '第',
          '一',
          '篇',
          '文章',
          '，',
          '话题',
          '是',
          '吃',
          '。',
        ],
        'This is the first article I have written in two languages, and the topic is food.',
        'Ini artikel pertama yang kutulis dalam dua bahasa, dan topiknya makanan.',
      ),
    },
    {
      sentence: say(
        [
          '在',
          '北京',
          '的',
          '时候',
          '，',
          '我',
          '每',
          '天',
          '早上',
          '都',
          '喝',
          '一',
          '杯',
          '豆浆',
          '，',
          '吃',
          '一',
          '根',
          '油条',
          '。',
        ],
        'In Beijing I had a cup of soy milk and a fried dough stick every morning.',
        'Waktu di Beijing, setiap pagi aku minum segelas susu kedelai dan makan satu cakwe.',
      ),
    },
    {
      sentence: say(
        ['回', '到', '雅加达', '以后', '，', '我', '的', '早饭', '变成', '了', '一', '盘', '炒', '米饭', '。'],
        'Back in Jakarta, my breakfast became a plate of fried rice.',
        'Setelah kembali ke Jakarta, sarapanku berubah menjadi sepiring nasi goreng.',
      ),
    },
    {
      sentence: say(
        ['中国', '北方', '人', '的', '主食', '是', '面', '，', '雅加达', '人', '的', '主食', '是', '大米', '。'],
        'In northern China the staple food is noodles; in Jakarta it is rice.',
        'Makanan pokok orang Tiongkok utara adalah mi, sedangkan orang Jakarta nasi.',
      ),
    },
    {
      sentence: say(
        ['两', '个', '地方', '的', '口味', '也', '很', '不', '一样', '。'],
        'The tastes of the two places are very different too.',
        'Selera di kedua tempat juga sangat berbeda.',
      ),
    },
    {
      sentence: say(
        ['北京', '菜', '比较', '浓', '，', '雅加达', '菜', '又', '辣', '又', '甜', '。'],
        'Beijing food is rich, while Jakarta food is spicy and sweet.',
        'Masakan Beijing cukup kental rasanya, sedangkan masakan Jakarta pedas dan manis.',
      ),
    },
    {
      sentence: say(
        ['不过', '，', '两', '个', '城市', '都', '有', '热闹', '的', '夜市', '。'],
        'But both cities have lively night markets.',
        'Tetapi kedua kota sama-sama punya pasar malam yang ramai.',
      ),
    },
    {
      sentence: say(
        ['晚上', '，', '人', '们', '在', '夜市', '吃', '烧烤', '，', '喝', '饮料', '，', '像', '过节', '似的', '。'],
        'In the evening people eat barbecue and have drinks at the night market, as if it were a festival.',
        'Malam hari orang makan sate dan minum di pasar malam, seperti sedang merayakan hari raya.',
      ),
    },
    {
      sentence: say(
        ['很', '多', '中国', '朋友', '来', '雅加达', '，', '最', '想', '吃', '的', '是', '本地', '的', '海鲜', '。'],
        'Many Chinese friends coming to Jakarta most want to eat the local seafood.',
        'Banyak teman Tiongkok yang datang ke Jakarta paling ingin makan makanan laut lokal.',
      ),
    },
    {
      sentence: say(
        ['很', '多', '印度尼西亚', '人', '去', '北京', '，', '第', '一', '个', '要', '吃', '的', '是', '火锅', '。'],
        'Many Indonesians going to Beijing want hot pot first.',
        'Banyak orang Indonesia yang ke Beijing ingin makan hot pot lebih dulu.',
      ),
    },
    {
      sentence: say(
        [
          '有',
          '人',
          '说',
          '，',
          '一',
          '个',
          '地方',
          '的',
          '特色',
          '，',
          '就',
          '在',
          '它',
          '的',
          '饭',
          '菜',
          '里',
          '。',
        ],
        "Some say a place's character lies in its food.",
        'Ada yang bilang, ciri khas suatu tempat ada di masakannya.',
      ),
    },
    {
      sentence: say(
        ['不', '尝', '不', '知道', '，', '一', '尝', '就', '忘', '不', '了_liao', '。'],
        "You won't know until you try, and once you try you'll never forget.",
        'Tak dicoba tak tahu, sekali dicoba tak terlupakan.',
      ),
    },
    {
      sentence: say(
        ['欢迎', '大家', '来', '雅加达', '，', '品', '一', '品', '这里', '的', '美味', '！'],
        'Welcome to Jakarta to taste the delicious food here!',
        'Selamat datang di Jakarta untuk mencicipi kelezatan di sini!',
      ),
    },
  ],
};

/** HOTPOT is the text "At a hot pot restaurant". */
const HOTPOT: Passage = {
  title: { en: 'At a hot pot restaurant', id: 'Di restoran hot pot' },
  lines: [
    {
      speaker: Character.Staff,
      sentence: say(
        ['欢迎', '！', '您', '几', '位', '？'],
        'Welcome! How many of you?',
        'Selamat datang! Berapa orang?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['两', '位', '。', '我们', '想', '吃', '火锅', '，', '你们', '有', '什么', '特色', '？'],
        'Two. We want hot pot. What are your specialities?',
        'Dua orang. Kami mau hot pot, apa menu andalan di sini?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['我们', '的', '海鲜', '很', '新鲜', '，', '还', '有', '本地', '的', '蔬菜', '和', '豆腐', '。'],
        'Our seafood is very fresh, and we also have local vegetables and tofu.',
        'Makanan laut kami sangat segar, ada juga sayuran lokal dan tahu.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['锅', '底', '有', '辣', '的', '和', '不', '辣', '的', '吗', '？'],
        'Do you have spicy and non-spicy broth?',
        'Ada kuah pedas dan tidak pedas?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        [
          '有',
          '，',
          '很',
          '多',
          '客人',
          '点',
          '一半',
          '辣',
          '一半',
          '不',
          '辣',
          '的',
          '，',
          '口味',
          '浓',
          '淡',
          '都',
          '有',
          '。',
        ],
        'Yes. Many guests order half spicy, half not, so there is both rich and light.',
        'Ada. Banyak tamu memesan setengah pedas setengah tidak, jadi ada rasa kuat dan ringan.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '，', '就', '要', '这个', '。', '再', '来', '一', '盘', '海鲜', '和', '一', '盘', '蔬菜', '。'],
        "OK, we'll have that. And a plate of seafood and a plate of vegetables.",
        'Oke, yang itu saja. Tambah sepiring makanan laut dan sepiring sayuran.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['要不', '要', '主食', '？', '我们', '的', '炒', '米饭', '很', '受', '欢迎', '。'],
        'Would you like a staple? Our fried rice is popular.',
        'Mau makanan pokok? Nasi goreng kami sangat disukai.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['不用', '了', '，', '吃', '完', '火锅', '，', '我们', '想', '来', '一', '个', '甜品', '。'],
        "No thanks. After hot pot we'd like a dessert.",
        'Tidak usah. Setelah hot pot kami mau hidangan penutup.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['好', '的', '，', '今天', '的', '雪糕', '是', '送', '的', '，', '请', '稍', '等', '！'],
        'Sure, ice cream is free today. One moment, please!',
        'Baik, es krim hari ini gratis. Mohon tunggu sebentar!',
      ),
    },
  ],
};

/** MARKET is the text "A night at the market". */
const MARKET: Passage = {
  title: { en: 'A night at the market', id: 'Semalam di pasar malam' },
  lines: [
    {
      sentence: say(
        ['星期', '五', '晚上', '，', '丽娜', '和', '同事', '们', '去', '了', '一', '个', '夜市', '。'],
        'On Friday night Rina and her colleagues went to a night market.',
        'Jumat malam Rina dan rekan-rekannya pergi ke pasar malam.',
      ),
    },
    {
      sentence: say(
        ['夜市', '里', '有', '烧烤', '和', '海鲜', '，', '还', '有', '各种', '甜品', '。'],
        'There was barbecue, seafood and all kinds of desserts.',
        'Di pasar malam ada sate, makanan laut, dan berbagai hidangan penutup.',
      ),
    },
    {
      sentence: say(
        [
          '一',
          '个',
          '中国',
          '同事',
          '第',
          '一',
          '次',
          '吃',
          '本地',
          '的',
          '烧烤',
          '，',
          '觉得',
          '口味',
          '有点儿',
          '浓',
          '。',
        ],
        'A Chinese colleague tried local barbecue for the first time and found it a bit strong.',
        'Seorang rekan Tiongkok pertama kali makan sate lokal dan merasa rasanya agak kuat.',
      ),
    },
    {
      sentence: say(
        [
          '丽娜',
          '笑',
          '着',
          '说',
          '，',
          '不',
          '尝',
          '不',
          '知道',
          '，',
          '多',
          '吃',
          '几',
          '次',
          '就',
          '习惯',
          '了',
          '。',
        ],
        "Rina laughed and said you don't know until you try; eat it a few times and you'll get used to it.",
        'Rina tertawa dan bilang, tak dicoba tak tahu, makan beberapa kali nanti terbiasa.',
      ),
    },
    {
      sentence: say(
        ['回', '家', '以后', '，', '她', '决定', '把', '这个', '夜晚', '写', '进', '文章', '里', '。'],
        'After getting home she decided to put that evening into her article.',
        'Setelah pulang, dia memutuskan menulis malam itu di artikelnya.',
      ),
    },
  ],
};

/**
 * HSK5_UNIT6 opens Rina's bilingual column: her first article compares eating
 * in Beijing and Jakarta, from breakfast to night markets and hot pot. The main
 * text is the column article; it uses 2025 levels 1–4, HSK 5 units 1–5 and this
 * unit's level-5 words only.
 * Grammar: 〔五级 342〕 measure words 根、颗、束、批, 〔五级 359〕 似的 and 〔五级 408〕 不……不……. All text is original.
 */
export const HSK5_UNIT6: Unit = {
  id: 'hsk5-u6',
  level: 5,
  title: { en: 'Eating in Jakarta', id: 'Kuliner Jakarta' },
  scene: {
    en: 'Rina starts a bilingual column with an article on Chinese and Indonesian food',
    id: 'Rina memulai kolom dwibahasa dengan artikel tentang makanan Tiongkok dan Indonesia',
  },
  goal: {
    en: 'I can describe and compare dishes and flavours, and read a food label.',
    id: 'Saya bisa menggambarkan dan membandingkan masakan dan rasa, serta membaca label makanan.',
  },
  emblem: '美味',
  lessons: [
    {
      id: 'hsk5-u6-l1',
      title: { en: 'Breakfast and the wok', id: 'Sarapan dan wajan' },
      teaches: ['豆浆', '油条', '饼', '点心', '豆腐', '炒', '煮', '炸', '切', '锅', '火锅', '海鲜'],
      exercises: [
        {
          kind: K.NewWord,
          word: '豆浆',
          example: say(
            ['北京', '人', '早上', '喜欢', '喝', '豆浆', '。'],
            'People in Beijing like soy milk in the morning.',
            'Orang Beijing suka minum susu kedelai di pagi hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '油条',
          example: say(
            ['豆浆', '和', '油条', '是', '很', '多', '人', '的', '早饭', '。'],
            'Soy milk and fried dough sticks are breakfast for many people.',
            'Susu kedelai dan cakwe adalah sarapan banyak orang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '饼',
          example: say(
            ['妈妈', '给', '我', '做', '了', '一', '个', '鸡蛋', '饼', '。'],
            'Mum made me an egg pancake.',
            'Ibu membuatkanku dadar telur.',
          ),
        },
        { kind: K.ChooseMeaning, word: '豆浆', options: ['果汁', '豆浆', '牛奶'] },
        {
          kind: K.NewWord,
          word: '点心',
          example: say(
            ['下午', '我们', '吃', '了', '一点儿', '点心', '。'],
            'We had some snacks in the afternoon.',
            'Sore hari kami makan sedikit kudapan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '豆腐',
          example: say(
            ['这个', '豆腐', '做', '得', '又', '香', '又', '好吃', '。'],
            'This tofu is fragrant and tasty.',
            'Tahu ini harum dan enak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '炒',
          example: say(
            ['她', '会', '炒', '很', '多', '中国', '菜', '。'],
            'She can stir-fry many Chinese dishes.',
            'Dia bisa menumis banyak masakan Tiongkok.',
          ),
          collocations: [say(['炒', '米饭'], 'fried rice', 'nasi goreng')],
        },
        { kind: K.Listen, word: '豆腐', options: ['大夫', '多少', '豆腐'] },
        {
          kind: K.NewWord,
          word: '煮',
          example: say(
            ['水', '煮', '开', '了', '，', '可以', '放', '鸡蛋', '了', '。'],
            "The water's boiling; you can put the eggs in.",
            'Airnya sudah mendidih, telur bisa dimasukkan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '炸',
          example: say(
            ['炸', '的', '东西', '不要', '吃', '太', '多', '。'],
            "Don't eat too much deep-fried food.",
            'Jangan makan terlalu banyak gorengan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '切',
          example: say(
            ['请', '把', '西瓜', '切', '开', '。'],
            'Please cut the watermelon open.',
            'Tolong potong semangkanya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '炸', options: ['炸', '炒', '煮'] },
        {
          kind: K.NewWord,
          word: '锅',
          example: say(
            ['锅', '里', '的', '水', '已经', '开', '了', '。'],
            'The water in the pot is already boiling.',
            'Air di panci sudah mendidih.',
          ),
        },
        {
          kind: K.NewWord,
          word: '火锅',
          example: say(
            ['冬天', '吃', '火锅', '最', '舒服', '。'],
            'Hot pot is best in winter.',
            'Makan hot pot paling enak di musim dingin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '海鲜',
          example: say(
            ['雅加达', '的', '海鲜', '很', '新鲜', '。'],
            'The seafood in Jakarta is very fresh.',
            'Makanan laut di Jakarta sangat segar.',
          ),
        },
        { kind: K.Listen, word: '海鲜', options: ['海鲜', '还是', '害怕'] },
        {
          kind: K.Collocate,
          pairs: [
            ['炒', '饭'],
            ['煮', '鸡蛋'],
            ['切', '西瓜'],
            ['吃', '火锅'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '早上', '喝', '了', '一', '杯', '豆浆', '。'],
            'I had a cup of soy milk this morning.',
            'Pagi ini aku minum segelas susu kedelai.',
          ),
          distractors: ['油条', '炸'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '把', '豆腐', '切', '好', '放', '进', '锅', '里', '。'],
            'She cut the tofu and put it in the pot.',
            'Dia memotong tahu lalu memasukkannya ke panci.',
          ),
          distractors: ['炒', '海鲜'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '今天', '早饭', '吃', '了', '什么', '？'],
            'What did you have for breakfast today?',
            'Tadi sarapan apa?',
          ),
          options: [
            say(['早饭', '很', '贵', '。'], 'Breakfast is expensive.', 'Sarapannya mahal.'),
            say(
              ['一', '杯', '豆浆', '和', '一', '个', '鸡蛋', '饼', '。'],
              'A cup of soy milk and an egg pancake.',
              'Segelas susu kedelai dan satu dadar telur.',
            ),
            say(['我', '八', '点', '去', '公司', '。'], 'I go to the office at eight.', 'Aku ke kantor jam delapan.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['饼', '点心', '锅', '火锅'] },
      ],
    },
    {
      id: 'hsk5-u6-l2',
      title: { en: 'Rich, light and sweet', id: 'Kuat, ringan, dan manis' },
      teaches: ['口味', '美味', '浓', '淡', '薄', '臭', '甜品', '雪糕', '醉', '似的', '特色', '本地'],
      exercises: [
        {
          kind: K.NewWord,
          word: '口味',
          example: say(
            ['每', '个', '人', '的', '口味', '都', '不', '一样', '。'],
            "Everyone's taste is different.",
            'Selera setiap orang berbeda.',
          ),
        },
        {
          kind: K.NewWord,
          word: '美味',
          example: say(
            ['这', '家', '店', '的', '海鲜', '真', '是', '美味', '。'],
            "This restaurant's seafood is truly delicious.",
            'Makanan laut di restoran ini benar-benar lezat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '浓',
          example: say(
            ['他', '喜欢', '喝', '很', '浓', '的', '咖啡', '。'],
            'He likes very strong coffee.',
            'Dia suka kopi yang sangat pekat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '淡',
          example: say(
            ['这个', '汤', '有点儿', '淡', '，', '再', '放', '一点儿', '盐', '吧', '。'],
            'This soup is a bit bland; add a little more salt.',
            'Supnya agak tawar, tambahkan sedikit garam.',
          ),
        },
        { kind: K.ChooseMeaning, word: '浓', options: ['香', '浓', '淡'] },
        {
          kind: K.NewWord,
          word: '薄',
          example: say(
            ['饼', '做', '得', '很', '薄', '。'],
            'The pancake is made very thin.',
            'Kue dadarnya dibuat sangat tipis.',
          ),
        },
        {
          kind: K.NewWord,
          word: '臭',
          example: say(
            ['这', '种', '豆腐', '闻', '起来', '臭', '，', '吃', '起来', '香', '。'],
            'This tofu smells bad but tastes good.',
            'Tahu ini baunya busuk, tapi rasanya enak.',
          ),
        },
        { kind: K.Listen, word: '臭', options: ['车', '臭', '出'] },
        {
          kind: K.NewWord,
          word: '甜品',
          example: say(
            ['吃', '完', '饭', '，', '我们', '点', '了', '一', '个', '甜品', '。'],
            'After the meal we ordered a dessert.',
            'Setelah makan, kami memesan hidangan penutup.',
          ),
        },
        {
          kind: K.NewWord,
          word: '雪糕',
          example: say(
            ['天', '太', '热', '了', '，', '买', '一', '个', '雪糕', '吧', '。'],
            "It's too hot; let's buy an ice cream.",
            'Panas sekali, ayo beli es krim.',
          ),
        },
        {
          kind: K.NewWord,
          word: '醉',
          example: say(
            ['他', '只_zhi', '喝', '了', '一', '杯', '酒', '就', '醉', '了', '。'],
            'He got drunk after just one glass.',
            'Dia mabuk hanya setelah segelas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '似的',
          example: say(
            ['她', '高兴', '得', '像', '孩子', '似的', '。'],
            'She is as happy as a child.',
            'Dia senang seperti anak kecil.',
          ),
        },
        {
          kind: K.NewWord,
          word: '特色',
          example: say(
            ['这', '道', '菜', '是', '这', '家', '饭店', '的', '特色', '。'],
            'This dish is the restaurant’s speciality.',
            'Masakan ini menu andalan restoran itu.',
          ),
          collocations: [say(['本地', '特色'], 'local speciality', 'ciri khas lokal')],
        },
        {
          kind: K.NewWord,
          word: '本地',
          example: say(
            ['我们', '去', '吃', '本地', '人', '常', '去', '的', '饭店', '吧', '。'],
            "Let's go to a restaurant locals often go to.",
            'Ayo makan di restoran yang sering didatangi orang lokal.',
          ),
        },
        { kind: K.ChooseMeaning, word: '本地', options: ['美味', '本地', '特色'] },
        { kind: K.Listen, word: '特色', options: ['体育', '特色', '特别'] },
        {
          kind: K.Contrast,
          words: ['浓', '淡'],
          note: {
            en: '浓 means strong or thick in flavour (浓茶, 口味浓). 淡 is the opposite: light, weak or not salty enough (淡茶, 汤有点儿淡).',
            id: '浓 berarti rasanya kuat atau pekat (浓茶, 口味浓). 淡 kebalikannya: ringan, encer atau kurang asin (淡茶, 汤有点儿淡).',
          },
          sentence: say(
            ['这', '杯', '茶', '太', '浓', '了', '，', '我', '喝', '不', '了_liao', '。'],
            "This tea is too strong; I can't drink it.",
            'Teh ini terlalu pekat, aku tidak bisa meminumnya.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['雅加达', '人', '的', '口味', '比较', '甜', '。'],
            'People in Jakarta prefer sweeter flavours.',
            'Selera orang Jakarta cenderung manis.',
          ),
          distractors: ['美味', '淡'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['他', '累', '得', '像', '跑', '了', '一', '天', '似的', '。'],
            "He's as tired as if he had run all day.",
            'Dia lelah seperti sudah berlari seharian.',
          ),
          distractors: ['醉', '薄'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['这里', '有', '什么', '本地', '特色', '菜', '？'],
            'What local specialities are there here?',
            'Ada masakan khas lokal apa di sini?',
          ),
          options: [
            say(['我', '喜欢', '喝', '浓', '茶', '。'], 'I like strong tea.', 'Aku suka teh pekat.'),
            say(['这个', '雪糕', '是', '我', '的', '。'], 'This ice cream is mine.', 'Es krim ini punyaku.'),
            say(
              ['这里', '的', '海鲜', '最', '有', '特色', '。'],
              'The seafood here is the most special.',
              'Makanan laut di sini paling khas.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['口味', '薄', '臭', '醉'] },
      ],
    },
    {
      id: 'hsk5-u6-l3',
      title: { en: 'Night markets and boxed lunches', id: 'Pasar malam dan nasi kotak' },
      teaches: ['夜市', '烧烤', '西餐', '盒饭', '餐饮', '主食', '大米', '蔬菜', '叉子', '开水', '加热', '要不'],
      exercises: [
        {
          kind: K.NewWord,
          word: '夜市',
          example: say(
            ['晚上', '的', '夜市', '特别', '热闹', '。'],
            'The night market is especially lively in the evening.',
            'Pasar malam sangat ramai di malam hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '烧烤',
          example: say(
            ['我们', '在', '夜市', '吃', '了', '很', '多', '烧烤', '。'],
            'We ate lots of barbecue at the night market.',
            'Kami makan banyak sate di pasar malam.',
          ),
        },
        {
          kind: K.NewWord,
          word: '西餐',
          example: say(
            ['她', '不', '太', '习惯', '吃', '西餐', '。'],
            "She's not used to Western food.",
            'Dia kurang terbiasa makan makanan Barat.',
          ),
        },
        { kind: K.ChooseMeaning, word: '西餐', options: ['西餐', '烧烤', '夜市'] },
        {
          kind: K.NewWord,
          word: '盒饭',
          example: say(
            ['中午', '太', '忙', '，', '我们', '在', '公司', '吃', '盒饭', '。'],
            'Lunch was too busy, so we ate boxed meals at the office.',
            'Siang terlalu sibuk, kami makan nasi kotak di kantor.',
          ),
        },
        {
          kind: K.NewWord,
          word: '餐饮',
          example: say(
            ['他', '在', '一', '家', '餐饮', '公司', '工作', '。'],
            'He works for a food and drink company.',
            'Dia bekerja di perusahaan kuliner.',
          ),
        },
        {
          kind: K.NewWord,
          word: '主食',
          example: say(
            ['印度尼西亚', '人', '的', '主食', '是', '米饭', '。'],
            'Rice is the staple food of Indonesians.',
            'Makanan pokok orang Indonesia adalah nasi.',
          ),
        },
        { kind: K.Listen, word: '主食', options: ['主意', '注意', '主食'] },
        {
          kind: K.NewWord,
          word: '大米',
          example: say(
            ['这些', '大米', '是', '从中', '国', '来', '的', '。'],
            'This rice comes from China.',
            'Beras ini berasal dari Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '蔬菜',
          example: say(
            ['多', '吃', '蔬菜', '对', '身体', '好', '。'],
            'Eating more vegetables is good for you.',
            'Banyak makan sayur baik untuk tubuh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '叉子',
          example: say(
            ['吃', '西餐', '要', '用', '刀', '和', '叉子', '。'],
            'You use a knife and fork for Western food.',
            'Makan makanan Barat pakai pisau dan garpu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '叉子', options: ['叉子', '筷子', '盘子'] },
        {
          kind: K.NewWord,
          word: '开水',
          example: say(
            ['请', '给', '我', '一', '杯', '开水', '。'],
            'Please give me a glass of boiled water.',
            'Tolong beri saya segelas air matang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '加热',
          example: say(
            ['盒饭', '凉', '了', '，', '加热', '一下', '再', '吃', '吧', '。'],
            'The boxed meal is cold; heat it up before you eat.',
            'Nasi kotaknya dingin, panaskan dulu baru dimakan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '要不',
          example: say(
            ['这', '家', '店', '人', '太', '多', '了', '，', '要不', '我们', '换', '一', '家', '？'],
            'This place is too crowded; how about we try another?',
            'Tempat ini terlalu ramai, bagaimana kalau kita pindah?',
          ),
        },
        { kind: K.Listen, word: '蔬菜', options: ['书包', '叔叔', '蔬菜'] },
        {
          kind: K.Collocate,
          pairs: [
            ['加热', '盒饭'],
            ['喝', '开水'],
            ['逛', '夜市'],
            ['吃', '蔬菜'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '晚上', '去', '夜市', '吃', '烧烤', '吧', '。'],
            "Let's go to the night market for barbecue tonight.",
            'Malam ini ayo makan sate di pasar malam.',
          ),
          distractors: ['西餐', '主食'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '把', '盒饭', '加热', '一下', '。'],
            'Please heat up the boxed meal.',
            'Tolong panaskan nasi kotaknya.',
          ),
          distractors: ['开水', '叉子'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['中午', '吃', '什么', '？'], 'What shall we have for lunch?', 'Siang makan apa?'),
          options: [
            say(
              ['我', '昨天', '去', '了', '夜市', '。'],
              'I went to the night market yesterday.',
              'Kemarin aku ke pasar malam.',
            ),
            say(['叉子', '在', '桌子', '上', '。'], 'The fork is on the table.', 'Garpunya di meja.'),
            say(
              ['太', '忙', '了', '，', '要不', '叫', '两', '个', '盒饭', '吧', '。'],
              "We're too busy; how about ordering two boxed meals?",
              'Terlalu sibuk, bagaimana kalau pesan dua nasi kotak?',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['餐饮', '大米', '开水', '要不'] },
      ],
    },
    {
      id: 'hsk5-u6-l4',
      title: { en: 'Read the label', id: 'Baca labelnya' },
      teaches: ['保存', '食用', '含量', '品', '配', '洒', '根', '颗', '束', '批'],
      exercises: [
        {
          kind: K.NewWord,
          word: '保存',
          example: say(
            ['这', '种', '点心', '要', '放', '在', '冰箱', '里', '保存', '。'],
            'These snacks must be kept in the fridge.',
            'Kudapan ini harus disimpan di kulkas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '食用',
          example: say(
            ['打开', '以后', '请', '在', '三', '天', '内', '食用', '。'],
            'Please eat within three days of opening.',
            'Setelah dibuka harap dikonsumsi dalam tiga hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '含量',
          example: say(
            ['这', '种', '饮料', '的', '糖', '含量', '很', '高', '。'],
            'This drink has a high sugar content.',
            'Minuman ini kadar gulanya tinggi.',
          ),
        },
        { kind: K.ChooseMeaning, word: '含量', options: ['含量', '特色', '口味'] },
        {
          kind: K.NewWord,
          word: '品',
          example: say(
            ['我们', '一起', '品', '一', '品', '这', '杯', '茶', '。'],
            "Let's taste this tea together.",
            'Mari kita cicipi teh ini bersama.',
          ),
        },
        {
          kind: K.NewWord,
          word: '配',
          example: say(
            ['豆浆', '配', '油条', '，', '是', '北京', '人', '的', '早饭', '。'],
            'Soy milk with fried dough sticks is a Beijing breakfast.',
            'Susu kedelai dengan cakwe adalah sarapan orang Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '洒',
          example: say(
            ['她', '在', '菜', '上', '洒', '了', '一点儿', '盐', '。'],
            'She sprinkled a little salt on the dish.',
            'Dia menaburkan sedikit garam di masakan.',
          ),
        },
        { kind: K.Listen, word: '洒', options: ['散步', '洒', '伞'] },
        {
          kind: K.NewWord,
          word: '根',
          example: say(
            ['他', '一', '次', '吃', '了', '两', '根', '油条', '。'],
            'He ate two fried dough sticks at once.',
            'Dia sekali makan dua cakwe.',
          ),
        },
        {
          kind: K.NewWord,
          word: '颗',
          example: say(
            ['每', '天', '吃', '一', '颗', '鸡蛋', '对', '身体', '好', '。'],
            'An egg a day is good for you.',
            'Makan satu telur sehari baik untuk tubuh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '束',
          example: say(
            ['我', '送', '了', '妈妈', '一', '束', '花', '。'],
            'I gave Mum a bunch of flowers.',
            'Aku memberi ibu seikat bunga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '批',
          example: say(
            ['这', '批', '大米', '是', '昨天', '到', '的', '。'],
            'This batch of rice arrived yesterday.',
            'Beras gelombang ini tiba kemarin.',
          ),
        },
        { kind: K.ChooseMeaning, word: '保存', options: ['保存', '加热', '食用'] },
        { kind: K.Listen, word: '配', options: ['怕', '配', '陪'] },
        {
          kind: K.Contrast,
          words: ['根', '颗'],
          note: {
            en: '根 counts long, thin things: 一根油条, 一根雪糕, 一根头发. 颗 counts small, round things: 一颗鸡蛋, 一颗星星, 一颗糖.',
            id: '根 untuk benda panjang tipis: 一根油条, 一根雪糕, 一根头发. 颗 untuk benda kecil bulat: 一颗鸡蛋, 一颗星星, 一颗糖.',
          },
          sentence: say(
            ['孩子', '吃', '了', '一', '颗', '糖', '。'],
            'The child ate a sweet.',
            'Anak itu makan sebutir permen.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '种', '饮料', '要', '放', '在', '冰箱', '里', '保存', '。'],
            'This drink must be kept in the fridge.',
            'Minuman ini harus disimpan di kulkas.',
          ),
          distractors: ['食用', '洒'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['他', '送', '给', '女朋友', '一', '束', '花', '。'],
            'He gave his girlfriend a bunch of flowers.',
            'Dia memberi pacarnya seikat bunga.',
          ),
          distractors: ['颗', '批'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['这个', '点心', '可以', '放', '多', '久', '？'],
            'How long can these snacks keep?',
            'Kudapan ini tahan berapa lama?',
          ),
          options: [
            say(['点心', '很', '好吃', '。'], 'The snacks are tasty.', 'Kudapannya enak.'),
            say(['我', '有', '两', '颗', '鸡蛋', '。'], 'I have two eggs.', 'Aku punya dua butir telur.'),
            say(
              ['放', '在', '冰箱', '里', '可以', '保存', '三', '天', '。'],
              'Three days in the fridge.',
              'Di kulkas bisa disimpan tiga hari.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['品', '配', '束', '批'] },
      ],
    },
    {
      id: 'hsk5-u6-l5',
      title: { en: 'Reading: my first column', id: 'Membaca: kolom pertamaku' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: COLUMN },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 342〕 Measure words: 根, 颗, 束, 批…',
              id: '〔五级 342〕 Kata satuan: 根, 颗, 束, 批…',
            },
            pattern: '数词 + 根 / 颗 / 束 / 批 + 名词',
            rule: {
              en: 'Each measure word goes with a kind of thing: 根 for long, thin things (油条, 雪糕), 颗 for small round things (鸡蛋, 星星), 束 for a bunch (花), 批 for a batch of goods or a group of people (一批大米, 一批新同事).',
              id: 'Setiap kata satuan dipakai untuk jenis benda tertentu: 根 untuk benda panjang tipis (油条, 雪糕), 颗 untuk benda kecil bulat (鸡蛋, 星星), 束 untuk seikat (花), 批 untuk sekelompok barang atau orang (一批大米, 一批新同事).',
            },
            examples: [
              say(
                ['我', '每', '天', '早上', '吃', '一', '根', '油条', '。'],
                'I eat a fried dough stick every morning.',
                'Setiap pagi aku makan satu cakwe.',
              ),
              say(
                ['他', '送', '了', '我', '一', '束', '花', '。'],
                'He gave me a bunch of flowers.',
                'Dia memberiku seikat bunga.',
              ),
              say(
                ['公司', '来', '了', '一', '批', '新', '同事', '。'],
                'A group of new colleagues joined the company.',
                'Sekelompok rekan baru bergabung dengan perusahaan.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔五级 359〕 像……似的: as if, just like', id: '〔五级 359〕 像……似的: seperti, seakan-akan' },
            pattern: '像 + 名词 / 动词短语 + 似的',
            rule: {
              en: '像……似的 means "as if, just like". It often follows 得 to describe a state: 热闹得像过节似的 "as lively as a festival".',
              id: '像……似的 berarti "seperti, seakan-akan". Sering dipakai setelah 得 untuk menggambarkan keadaan: 热闹得像过节似的 "ramai seperti hari raya".',
            },
            examples: [
              say(
                ['夜市', '热闹', '得', '像', '过节', '似的', '。'],
                'The night market is as lively as a festival.',
                'Pasar malam ramai seperti hari raya.',
              ),
              say(
                ['她', '高兴', '得', '像', '孩子', '似的', '。'],
                'She is as happy as a child.',
                'Dia senang seperti anak kecil.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔五级 408〕 不……不……: not unless', id: '〔五级 408〕 不……不……: tidak … kalau tidak …' },
            pattern: '不 + 动词 + 不 + 结果',
            rule: {
              en: '不 A 不 B is a short "if you don\'t A, then not B": 不尝不知道 "you won\'t know unless you try", 不说不行 "it has to be said".',
              id: '不 A 不 B adalah bentuk singkat "kalau tidak A, maka tidak B": 不尝不知道 "tak dicoba tak tahu", 不说不行 "harus dikatakan".',
            },
            examples: [
              say(
                ['不', '尝', '不', '知道', '，', '这', '家', '的', '豆腐', '真', '好吃', '。'],
                "You won't know till you try: this tofu is really good.",
                'Tak dicoba tak tahu, tahu di sini benar-benar enak.',
              ),
              say(
                ['这', '件', '事', '很', '重要', '，', '不', '说', '不行', '。'],
                'This matters; it has to be said.',
                'Ini penting, harus dikatakan.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: COLUMN,
          question: {
            prompt: say(
              ['丽娜', '在', '北京', '的', '时候', '早饭', '吃', '什么', '？'],
              'What did Rina have for breakfast in Beijing?',
              'Apa sarapan Rina waktu di Beijing?',
            ),
            options: [
              say(['烧烤'], 'Barbecue', 'Sate'),
              say(['豆浆', '和', '油条'], 'Soy milk and a fried dough stick', 'Susu kedelai dan cakwe'),
              say(['炒', '米饭'], 'Fried rice', 'Nasi goreng'),
              say(['火锅'], 'Hot pot', 'Hot pot'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: COLUMN,
          question: {
            prompt: say(
              ['文章', '说', '雅加达', '菜', '的', '口味', '怎么样', '？'],
              'What does the article say Jakarta food tastes like?',
              'Menurut artikel, bagaimana rasa masakan Jakarta?',
            ),
            options: [
              say(['又', '浓', '又', '臭'], 'Strong and smelly', 'Kuat dan bau'),
              say(['跟', '北京', '一样'], 'The same as Beijing', 'Sama dengan Beijing'),
              say(['又', '辣', '又', '甜'], 'Spicy and sweet', 'Pedas dan manis'),
              say(['比较', '淡'], 'Rather light', 'Cukup tawar'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: COLUMN,
          question: {
            prompt: say(
              ['中国', '朋友', '来', '雅加达', '最', '想', '吃', '什么', '？'],
              'What do Chinese friends most want to eat in Jakarta?',
              'Apa yang paling ingin dimakan teman Tiongkok di Jakarta?',
            ),
            options: [
              say(['本地', '的', '海鲜'], 'Local seafood', 'Makanan laut lokal'),
              say(['火锅'], 'Hot pot', 'Hot pot'),
              say(['西餐'], 'Western food', 'Makanan Barat'),
              say(['油条'], 'Fried dough sticks', 'Cakwe'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: COLUMN,
          question: {
            prompt: say(
              ['根据', '文章', '，', '下面', '哪个', '是', '对', '的', '？'],
              'According to the article, which is true?',
              'Menurut artikel, mana yang benar?',
            ),
            options: [
              say(
                ['北京', '人', '的', '主食', '是', '大米'],
                "Rice is Beijing people's staple",
                'Makanan pokok orang Beijing beras',
              ),
              say(
                ['丽娜', '不', '喜欢', '雅加达', '菜'],
                "Rina doesn't like Jakarta food",
                'Rina tidak suka masakan Jakarta',
              ),
              say(
                ['这', '是', '丽娜', '的', '第', '三', '篇', '文章'],
                "This is Rina's third article",
                'Ini artikel ketiga Rina',
              ),
              say(
                ['两', '个', '城市', '都', '有', '夜市'],
                'Both cities have night markets',
                'Kedua kota punya pasar malam',
              ),
            ],
            answer: 3,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['北京', '菜', '的', '口味', '比较', '浓', '，', '雅加达', '菜', '又', '辣', '又', '甜', '。'],
              'Beijing food tastes rich; Jakarta food is spicy and sweet.',
              'Masakan Beijing rasanya kuat, masakan Jakarta pedas dan manis.',
            ),
            say(
              ['晚上', '的', '夜市', '热闹', '得', '像', '过节', '似的', '。'],
              'The night market is as lively as a festival.',
              'Pasar malam ramai seperti hari raya.',
            ),
          ],
          gaps: [
            { line: 0, index: 3, options: ['口味', '特色', '含量', '主食'] },
            { line: 0, index: 5, options: ['薄', '淡', '臭', '浓'] },
            { line: 1, index: 2, options: ['火锅', '西餐', '盒饭', '夜市'] },
            { line: 1, index: 7, options: ['美味', '似的', '要不', '本地'] },
          ],
        },
      ],
    },
    {
      id: 'hsk5-u6-l6',
      title: { en: 'Listening: ordering hot pot', id: 'Mendengar: memesan hot pot' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: HOTPOT,
          question: {
            prompt: say(
              ['服务员', '说', '他们', '的', '什么', '很', '新鲜', '？'],
              'What does the server say is very fresh?',
              'Apa yang dikatakan pelayan sangat segar?',
            ),
            options: [
              say(['油条'], 'The fried dough sticks', 'Cakwe'),
              say(['海鲜'], 'The seafood', 'Makanan laut'),
              say(['雪糕'], 'The ice cream', 'Es krim'),
              say(['炒', '米饭'], 'The fried rice', 'Nasi goreng'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HOTPOT,
          question: {
            prompt: say(
              ['丽娜', '为什么', '不要', '主食', '？'],
              "Why doesn't Rina want a staple?",
              'Mengapa Rina tidak mau makanan pokok?',
            ),
            options: [
              say(['她', '已经', '吃', '饱', '了'], "She's already full", 'Dia sudah kenyang'),
              say(['她', '想', '吃', '甜品'], 'She wants a dessert', 'Dia ingin hidangan penutup'),
              say(['炒', '米饭', '太', '贵', '了'], 'The fried rice is too expensive', 'Nasi gorengnya terlalu mahal'),
              say(['她', '不', '喜欢', '大米'], "She doesn't like rice", 'Dia tidak suka nasi'),
            ],
            answer: 1,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HOTPOT,
          question: {
            prompt: say(['今天', '什么', '是', '送', '的', '？'], 'What is free today?', 'Apa yang gratis hari ini?'),
            options: [
              say(['蔬菜'], 'Vegetables', 'Sayuran'),
              say(['雪糕'], 'Ice cream', 'Es krim'),
              say(['海鲜'], 'Seafood', 'Makanan laut'),
              say(['开水'], 'Boiled water', 'Air matang'),
            ],
            answer: 1,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['丽娜', '和', '朋友', '走', '进', '一', '家', '火锅', '店', '。'],
              'Rina and a friend walked into a hot pot restaurant.',
              'Rina dan temannya masuk ke restoran hot pot.',
            ),
            say(
              ['她', '问', '服务员', '有', '什么', '特色', '。'],
              'She asked the server about the specialities.',
              'Dia bertanya kepada pelayan apa menu andalannya.',
            ),
            say(
              ['她们', '点', '了', '一半', '辣', '一半', '不', '辣', '的', '锅', '底', '。'],
              'They ordered a half spicy, half mild broth.',
              'Mereka memesan kuah setengah pedas setengah tidak.',
            ),
            say(
              ['她们', '又', '点', '了', '海鲜', '和', '蔬菜', '。'],
              'They also ordered seafood and vegetables.',
              'Mereka juga memesan makanan laut dan sayuran.',
            ),
            say(
              ['最后', '服务员', '送', '了', '她们', '雪糕', '。'],
              'Finally the server gave them free ice cream.',
              'Terakhir pelayan memberi mereka es krim gratis.',
            ),
          ],
          hint: { en: 'Put the dinner in order.', id: 'Urutkan makan malam ini.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '想', '吃', '火锅', '，', '你们', '有', '什么', '特色', '？'],
            'We want hot pot. What are your specialities?',
            'Kami mau hot pot, apa menu andalan di sini?',
          ),
        },
      ],
    },
    {
      id: 'hsk5-u6-l7',
      title: { en: 'Writing: food from home', id: 'Menulis: makanan dari kampung' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['丽娜', '的', '第', '一', '篇', '文章', '写', '的', '是', '吃', '。'],
              "Rina's first article is about food.",
              'Artikel pertama Rina tentang makanan.',
            ),
            say(
              ['她', '比较', '了', '北京', '和', '雅加达', '的', '早饭', '。'],
              'She compared breakfast in Beijing and Jakarta.',
              'Dia membandingkan sarapan di Beijing dan Jakarta.',
            ),
            say(
              ['北京', '人', '早上', '喝', '豆浆', '，', '吃', '油条', '。'],
              'In Beijing people have soy milk and fried dough sticks in the morning.',
              'Orang Beijing pagi-pagi minum susu kedelai dan makan cakwe.',
            ),
            say(
              ['雅加达', '人', '早上', '常常', '吃', '炒', '米饭', '。'],
              'People in Jakarta often have fried rice in the morning.',
              'Orang Jakarta sering sarapan nasi goreng.',
            ),
            say(
              ['文章', '发出', '去', '以后', '，', '很', '多', '读者', '都', '很', '喜欢', '。'],
              'After the article came out, many readers loved it.',
              'Setelah artikel terbit, banyak pembaca menyukainya.',
            ),
            say(
              ['经理', '说', '她', '写', '得', '很', '有', '特色', '。'],
              'The manager said her writing was distinctive.',
              'Manajer bilang tulisannya punya ciri khas.',
            ),
          ],
          removed: [2, 4],
          extra: [
            say(
              ['她', '的', '公寓', '阳台', '朝', '南', '。'],
              'Her balcony faces south.',
              'Balkon apartemennya menghadap selatan.',
            ),
          ],
        },
        { kind: K.Retell, passage: MARKET, keywords: ['夜市', '烧烤', '本地', '口味', '浓'] },
        {
          kind: K.Compose,
          word: '口味',
          model: say(
            ['我', '的', '口味', '比较', '淡', '，', '不', '太', '喜欢', '吃', '辣', '。'],
            "I like light food and don't like spicy things much.",
            'Seleraku cenderung ringan, kurang suka pedas.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Introduce a dish from your hometown to a Chinese reader: what it is, how it is made, how it tastes and when people eat it. Write at least 100 characters.',
            id: 'Perkenalkan satu masakan dari kampung halamanmu kepada pembaca Tiongkok: apa itu, cara membuatnya, rasanya, dan kapan orang memakannya. Tulis minimal 100 karakter.',
          },
          minChars: 100,
          targets: ['特色', '口味', '主食'],
          checklist: [
            { en: 'I said what the dish is and where it comes from.', id: 'Aku menyebutkan nama masakan dan asalnya.' },
            { en: 'I explained how it is made (炒, 煮, 炸…).', id: 'Aku menjelaskan cara membuatnya (炒, 煮, 炸…).' },
            { en: 'I described the taste.', id: 'Aku menggambarkan rasanya.' },
            { en: 'I used 像……似的 or 不……不…… once.', id: 'Aku memakai 像……似的 atau 不……不…… sekali.' },
          ],
          model: [
            say(
              [
                '我',
                '想',
                '给',
                '大家',
                '介绍',
                '我',
                '故乡',
                '的',
                '一',
                '道',
                '特色',
                '菜',
                '，',
                '炒',
                '米饭',
                '。',
              ],
              "I'd like to introduce a speciality from my hometown: fried rice.",
              'Aku ingin memperkenalkan masakan khas kampung halamanku, nasi goreng.',
            ),
            say(
              ['在', '印度尼西亚', '，', '米饭', '是', '最', '重要', '的', '主食', '。'],
              'In Indonesia rice is the most important staple.',
              'Di Indonesia nasi adalah makanan pokok terpenting.',
            ),
            say(
              [
                '做',
                '炒',
                '米饭',
                '很',
                '简单',
                '，',
                '先',
                '把',
                '鸡蛋',
                '和',
                '蔬菜',
                '切',
                '好',
                '，',
                '然后',
                '跟',
                '米饭',
                '一起',
                '放',
                '进',
                '锅',
                '里',
                '炒',
                '。',
              ],
              'Fried rice is simple: cut the egg and vegetables, then stir-fry them with the rice in a wok.',
              'Membuat nasi goreng mudah: potong telur dan sayuran, lalu tumis bersama nasi di wajan.',
            ),
            say(
              ['最后', '可以', '洒', '一点儿', '盐', '，', '再', '配', '一', '个', '炸', '鸡蛋', '。'],
              'Finally sprinkle on a little salt and add a fried egg.',
              'Terakhir taburkan sedikit garam dan tambahkan telur goreng.',
            ),
            say(
              ['它', '的', '口味', '有点儿', '甜', '，', '也', '有点儿', '辣', '，', '非常', '香', '。'],
              'It tastes a little sweet and a little spicy, and smells great.',
              'Rasanya agak manis, agak pedas, dan sangat harum.',
            ),
            say(
              ['很', '多', '人', '早上', '吃', '，', '晚上', '在', '夜市', '也', '能', '吃', '到', '。'],
              'Many people eat it in the morning, and you can get it at night markets too.',
              'Banyak orang memakannya pagi hari, dan malam hari juga ada di pasar malam.',
            ),
            say(
              ['不', '尝', '不', '知道', '，', '希望', '你', '来', '雅加达', '的', '时候', '尝', '一', '尝', '。'],
              "You won't know until you try; I hope you'll taste it when you come to Jakarta.",
              'Tak dicoba tak tahu, semoga kamu mencicipinya saat datang ke Jakarta.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk5-u6-l8',
      title: { en: 'Review: eating in Jakarta', id: 'Ulasan: kuliner Jakarta' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '海鲜', options: ['蔬菜', '点心', '海鲜'] },
        { kind: K.Listen, word: '火锅', options: ['获得', '火锅', '活动'] },
        {
          kind: K.Collocate,
          pairs: [
            ['品', '茶'],
            ['洒', '盐'],
            ['保存', '点心'],
            ['切', '豆腐'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['根', '颗'],
          note: {
            en: '根 counts long, thin things: 一根油条, 一根雪糕, 一根头发. 颗 counts small, round things: 一颗鸡蛋, 一颗星星, 一颗糖.',
            id: '根 untuk benda panjang tipis: 一根油条, 一根雪糕, 一根头发. 颗 untuk benda kecil bulat: 一颗鸡蛋, 一颗星星, 一颗糖.',
          },
          sentence: say(
            ['他', '买', '了', '两', '根', '雪糕', '。'],
            'He bought two ice creams.',
            'Dia membeli dua es krim.',
          ),
        },
        {
          kind: K.Compose,
          word: '美味',
          model: say(
            ['妈妈', '做', '的', '饭', '是', '世界', '上', '最', '美味', '的', '。'],
            "Mum's cooking is the most delicious in the world.",
            'Masakan ibu paling lezat di dunia.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '种', '饼', '又', '薄', '又', '香', '。'],
            'This flatbread is thin and fragrant.',
            'Roti pipih ini tipis dan harum.',
          ),
          distractors: ['浓', '臭'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['请问', '，', '这个', '可以', '加热', '吗', '？'],
            'Excuse me, can this be heated up?',
            'Permisi, ini bisa dipanaskan?',
          ),
          options: [
            say(['可以', '，', '请', '稍', '等', '。'], 'Yes, one moment please.', 'Bisa, mohon tunggu sebentar.'),
            say(['这', '是', '本地', '的', '大米', '。'], 'This is local rice.', 'Ini beras lokal.'),
            say(['我们', '没有', '叉子', '。'], "We don't have forks.", 'Kami tidak punya garpu.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['豆浆', '甜品', '夜市', '含量'] },
        { kind: K.Listen, word: '蔬菜', options: ['蔬菜', '舒服', '数字'] },
        { kind: K.Match, words: ['西餐', '炸', '雪糕', '颗'] },
      ],
    },
  ],
};
