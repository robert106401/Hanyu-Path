import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U6_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U6_TEXT: Passage = {
  title: { en: 'Snack street', id: 'Jalan jajanan' },
  lines: [
    { sentence: say(['来', '北京', '以后', '，', '我', '最', '喜欢', '的', '事', '是', '找', '美食', '。'], 'Since coming to Beijing, my favourite thing has been hunting for good food.', 'Sejak datang ke Beijing, hal yang paling kusukai adalah mencari makanan enak.') },
    { sentence: say(['上', '个', '周末', '，', '李明', '带', '我', '去', '了', '一', '条', '有名', '的', '小吃', '街', '。'], 'Last weekend Li Ming took me to a famous snack street.', 'Akhir pekan lalu Li Ming mengajakku ke jalan jajanan yang terkenal.') },
    { sentence: say(['街', '上', '的', '小吃', '非常', '多', '，', '有的', '甜', '，', '有的', '咸', '，', '有的', '辣', '。'], 'There were lots of snacks on the street, some sweet, some salty, some spicy.', 'Jajanan di jalan itu banyak sekali, ada yang manis, asin, dan pedas.') },
    { sentence: say(['我', '先', '吃', '了', '烤', '羊肉', '，', '又', '香', '又', '好吃', '。'], 'First I ate roast lamb, fragrant and delicious.', 'Pertama aku makan sate kambing panggang, harum dan enak.') },
    { sentence: say(['然后', '我', '喝', '了', '一', '碗', '汤', '，', '汤', '里', '的', '油', '不', '多', '，', '味道', '很', '鲜', '。'], 'Then I had a bowl of soup; it wasn\'t oily and tasted fresh.', 'Lalu aku minum semangkuk sup; tidak banyak minyak dan rasanya gurih.') },
    { sentence: say(['李明', '说', '北方', '人', '早上', '常常', '吃', '馒头', '，', '我', '也', '买', '了', '两', '个', '。'], 'Li Ming said northerners often eat steamed buns for breakfast, so I bought two too.', 'Li Ming bilang orang utara sering makan mantou di pagi hari, jadi aku juga membeli dua.') },
    { sentence: say(['有', '一', '种', '黑色', '的', '小吃', '，', '看', '起来', '不', '怎么', '好看', '，', '但是', '很', '好吃', '。'], 'One black snack didn\'t look very nice, but it tasted great.', 'Ada jajanan berwarna hitam, kelihatannya kurang menarik, tapi enak sekali.') },
    { sentence: say(['中国', '菜', '既', '好吃', '又', '便宜', '，', '我', '没有', '一', '天', '不', '想', '吃', '。'], 'Chinese food is both tasty and cheap; there isn\'t a day I don\'t want it.', 'Masakan Tiongkok enak dan murah, tidak ada hari aku tidak ingin memakannya.') },
    { sentence: say(['可是', '我', '也', '很', '想', '家', '里', '的', '菜', '，', '特别', '是', '妈妈', '做', '的', '辣', '菜', '。'], 'But I also miss food from home, especially the spicy dishes my mum makes.', 'Tapi aku juga rindu masakan rumah, terutama masakan pedas buatan ibu.') },
    { sentence: say(['下', '次', '我', '想', '在', '家', '做', '一', '道', '印度尼西亚', '菜', '，', '请', '李明', '来', '吃', '。'], 'Next time I want to cook an Indonesian dish at home and invite Li Ming to eat.', 'Lain kali aku ingin memasak masakan Indonesia di rumah dan mengundang Li Ming makan.') },
  ],
};

/** HSK4_U6_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U6_TALK: Passage = {
  title: { en: 'Tomato and egg soup', id: 'Sup tomat dan telur' },
  lines: [
    { speaker: Character.Rina, sentence: say(['李明', '，', '西红柿', '鸡蛋', '汤', '怎么', '做', '？'], 'Li Ming, how do you make tomato and egg soup?', 'Li Ming, bagaimana cara membuat sup tomat dan telur?') },
    { speaker: Character.Li, sentence: say(['很', '简单', '。', '首先', '把', '西红柿', '放', '进', '热', '水', '里', '，', '等', '十', '分钟', '。'], 'It\'s easy. First put the tomatoes into hot water and wait ten minutes.', 'Gampang. Pertama masukkan tomat ke air panas, tunggu sepuluh menit.') },
    { speaker: Character.Rina, sentence: say(['然后', '呢', '？'], 'Then what?', 'Lalu?') },
    { speaker: Character.Li, sentence: say(['然后', '把', '鸡蛋', '放', '进去', '，', '再', '等', '两', '分钟', '。'], 'Then put the eggs in and wait two more minutes.', 'Lalu masukkan telurnya, tunggu dua menit lagi.') },
    { speaker: Character.Rina, sentence: say(['要', '放', '多少', '盐', '？'], 'How much salt?', 'Garamnya berapa banyak?') },
    { speaker: Character.Li, sentence: say(['一点儿', '就', '可以', '了', '，', '太', '咸', '了', '就', '不', '好吃', '了', '。'], 'Just a little. Too salty and it\'s not nice.', 'Sedikit saja cukup, terlalu asin jadi tidak enak.') },
    { speaker: Character.Rina, sentence: say(['我', '能', '放', '一点儿', '糖', '吗', '？', '我', '喜欢', '甜', '一点儿', '的', '。'], 'Can I add a little sugar? I like it a bit sweeter.', 'Boleh kutambah sedikit gula? Aku suka yang agak manis.') },
    { speaker: Character.Li, sentence: say(['当然', '可以', '，', '很', '多', '南方', '人', '都', '这样', '做', '。'], 'Of course. Lots of southerners do that.', 'Tentu boleh, banyak orang selatan melakukannya.') },
  ],
};

/**
 * HSK4_UNIT6 teaches food, flavours, cooking and snacks.
 * Story: Li Ming takes Rina round Beijing's snack streets: sour, spicy,
 * salty and fragrant food that is both tasty and cheap; Rina cooks a tomato
 * dish and describes the flavours of Indonesian food.
 * Grammar: 四级 275, 309, 311. Syllabus task: describing the taste and making
 * of a dish. All text is original.
 */
export const HSK4_UNIT6: Unit = {
  id: 'hsk4-u6',
  level: 4,
  title: { en: 'Chinese food', id: 'Masakan Tiongkok' },
  scene: {
    en: 'Taste Beijing snacks, describe flavours, and explain how a dish is made',
    id: 'Mencicipi jajanan Beijing, menggambarkan rasa, dan menjelaskan cara membuat masakan',
  },
  goal: {
    en: 'I can describe flavours and explain simply how a dish is made.',
    id: 'Saya bisa menggambarkan rasa makanan dan menjelaskan secara sederhana cara membuat sebuah masakan.',
  },
  emblem: '美食',
  lessons: [
    {
      id: 'hsk4-u6-l1',
      title: { en: 'Beijing snack street', id: 'Jalan jajanan Beijing' },
      teaches: ['美食', '小吃', '中餐', '快餐', '馒头'],
      exercises: [
        {
          kind: K.NewWord,
          word: '美食',
          example: say(['北京', '有', '很', '多', '美食', '。'], 'Beijing has lots of delicious food.', 'Beijing punya banyak makanan lezat.'),
        },
        {
          kind: K.NewWord,
          word: '小吃',
          example: say(['李明', '带', '丽娜', '去', '吃', '小吃', '。'], 'Li Ming takes Rina to eat snacks.', 'Li Ming mengajak Rina makan jajanan.'),
        },
        { kind: K.ChooseMeaning, word: '小吃', options: ['小吃', '美食', '馒头'] },
        {
          kind: K.NewWord,
          word: '中餐',
          example: say(['我', '很', '喜欢', '吃', '中餐', '。'], 'I really like Chinese food.', 'Saya sangat suka masakan Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '快餐',
          example: say(['没有', '时间', '的', '时候', '，', '我', '吃', '快餐', '。'], "When I don't have time, I eat fast food.", 'Kalau tidak ada waktu, saya makan makanan cepat saji.'),
        },
        {
          kind: K.NewWord,
          word: '馒头',
          example: say(['北方', '人', '早上', '常常', '吃', '馒头', '。'], 'Northerners often eat steamed buns in the morning.', 'Orang utara sering makan mantou di pagi hari.'),
        },
        { kind: K.Listen, word: '快餐', options: ['快餐', '中餐', '美食'] },
        {
          kind: K.Build,
          sentence: say(
            ['路边', '的', '小吃', '又', '好吃', '又', '便宜', '。'],
            'The roadside snacks are tasty and cheap.',
            'Jajanan pinggir jalan enak dan murah.',
          ),
          distractors: ['快餐', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喜欢', '吃', '中餐', '还是', '快餐', '？'], 'Do you prefer Chinese food or fast food?', 'Kamu lebih suka masakan Tiongkok atau makanan cepat saji?'),
          options: [
            say(['我', '喜欢', '中餐', '，', '中餐', '更', '健康', '。'], 'I like Chinese food. It is healthier.', 'Saya suka masakan Tiongkok, lebih sehat.'),
            say(['我', '在', '北京', '。'], "I'm in Beijing.", 'Saya di Beijing.'),
            say(['馒头', '是', '白色', '的', '。'], 'Steamed buns are white.', 'Mantou berwarna putih.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '馒头', options: ['馒头', '小吃', '中餐'] },
        { kind: K.Tone, word: '美食', options: ['měishí', 'méishí', 'měishì'] },
        {
          kind: K.Speak,
          sentence: say(['北京', '的', '小吃', '很', '有名', '。'], "Beijing's snacks are famous.", 'Jajanan Beijing sangat terkenal.'),
        },
        { kind: K.Write, word: '中餐', char: '餐' },
        { kind: K.Match, words: ['美食', '小吃', '中餐', '快餐', '馒头'] },
      ],
    },
    {
      id: 'hsk4-u6-l2',
      title: { en: 'Sour, spicy, salty, bitter', id: 'Asam, pedas, asin, pahit' },
      teaches: ['味道', '酸', '辣', '咸', '苦', '既'],
      exercises: [
        {
          kind: K.NewWord,
          word: '味道',
          example: say(['这', '个', '菜', '的', '味道', '怎么样', '？'], 'How does this dish taste?', 'Bagaimana rasa masakan ini?'),
        },
        { kind: K.NewWord, word: '酸', example: say(['这', '个', '苹果', '有点儿', '酸', '。'], 'This apple is a bit sour.', 'Apel ini agak asam.') },
        { kind: K.NewWord, word: '辣', example: say(['印度尼西亚', '菜', '很', '辣', '。'], 'Indonesian food is very spicy.', 'Masakan Indonesia sangat pedas.') },
        { kind: K.ChooseMeaning, word: '辣', options: ['辣', '酸', '味道'] },
        { kind: K.NewWord, word: '咸', example: say(['这', '个', '菜', '太', '咸', '了', '。'], 'This dish is too salty.', 'Masakan ini terlalu asin.') },
        { kind: K.NewWord, word: '苦', example: say(['这', '杯', '咖啡', '很', '苦', '。'], 'This cup of coffee is very bitter.', 'Kopi ini sangat pahit.') },
        { kind: K.Listen, word: '咸', options: ['咸', '酸', '苦'] },
        {
          kind: K.NewWord,
          word: '既',
          example: say(['这', '个', '菜', '既', '酸', '又', '辣', '。'], 'This dish is both sour and spicy.', 'Masakan ini asam sekaligus pedas.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 311〕既……，又/也……: both … and …', id: '〔四级 311〕既……，又/也……: baik … maupun …' },
            pattern: '既 + A，又 / 也 + B',
            rule: {
              en: 'Put 既 before the first quality and 又 or 也 before the second to say something has both: 既好吃又便宜 is "both tasty and cheap".',
              id: 'Taruh 既 sebelum sifat pertama dan 又 atau 也 sebelum sifat kedua untuk mengatakan sesuatu punya keduanya: 既好吃又便宜 artinya "enak sekaligus murah".',
            },
            examples: [
              say(['北京', '的', '小吃', '既', '好吃', '又', '便宜', '。'], "Beijing's snacks are both tasty and cheap.", 'Jajanan Beijing enak sekaligus murah.'),
              say(
                ['多', '吃', '水果', '既', '健康', '，', '也', '对', '身体', '好', '。'],
                'Eating lots of fruit is healthy and also good for your body.',
                'Banyak makan buah itu sehat dan juga baik untuk tubuh.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['北京', '的', '小吃', '既', '好吃', '又', '便宜', '。'],
            "Beijing's snacks are both tasty and cheap.",
            'Jajanan Beijing enak sekaligus murah.',
          ),
          distractors: ['苦', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['印度尼西亚', '菜', '的', '味道', '怎么样', '？'], 'What does Indonesian food taste like?', 'Bagaimana rasa masakan Indonesia?'),
          options: [
            say(['很', '多', '菜', '既', '辣', '又', '甜', '。'], 'Lots of dishes are both spicy and sweet.', 'Banyak masakan yang pedas sekaligus manis.'),
            say(['我', '是', '印度尼西亚', '人', '。'], "I'm Indonesian.", 'Saya orang Indonesia.'),
            say(['我', '不', '喝', '咖啡', '。'], "I don't drink coffee.", 'Saya tidak minum kopi.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '酸', options: ['酸', '辣', '咸'] },
        { kind: K.Tone, word: '辣', options: ['là', 'lā', 'lǎ'] },
        { kind: K.Speak, sentence: say(['这', '个', '菜', '既', '酸', '又', '辣', '。'], 'This dish is both sour and spicy.', 'Masakan ini asam sekaligus pedas.') },
        { kind: K.Write, word: '辣', char: '辣' },
        { kind: K.Match, words: ['味道', '酸', '辣', '咸', '苦'] },
      ],
    },
    {
      id: 'hsk4-u6-l3',
      title: { en: 'Fragrant soup, not too oily', id: 'Sup harum, tidak berminyak' },
      teaches: ['香', '汤', '油', '盐', '鲜', '味'],
      exercises: [
        { kind: K.NewWord, word: '香', example: say(['妈妈', '做', '的', '菜', '真', '香', '！'], "Mum's cooking smells so good!", 'Masakan Ibu harum sekali!') },
        { kind: K.NewWord, word: '汤', example: say(['吃', '饭', '前', '，', '先', '喝', '一', '碗', '汤', '。'], 'Before the meal, first have a bowl of soup.', 'Sebelum makan, minum semangkuk sup dulu.') },
        { kind: K.ChooseMeaning, word: '汤', options: ['汤', '香', '盐'] },
        { kind: K.NewWord, word: '油', example: say(['做', '菜', '的', '时候', '少', '放', '油', '。'], 'Use less oil when you cook.', 'Pakai sedikit minyak saat memasak.') },
        { kind: K.NewWord, word: '盐', example: say(['汤', '里', '要', '加', '一点儿', '盐', '。'], 'The soup needs a little salt.', 'Supnya perlu ditambah sedikit garam.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 275〕不怎么: not very', id: '〔四级 275〕不怎么: tidak begitu' },
            pattern: '不怎么 + adjective / verb',
            rule: {
              en: '不怎么 softens a "not": 不怎么辣 is "not very spicy", 不怎么吃 is "hardly ever eat". It sounds gentler than 不.',
              id: '不怎么 melunakkan "tidak": 不怎么辣 artinya "tidak begitu pedas", 不怎么吃 artinya "jarang makan". Lebih halus daripada 不 saja.',
            },
            examples: [
              say(['这', '个', '汤', '不', '怎么', '咸', '，', '很', '好', '喝', '。'], "This soup isn't very salty; it's nice.", 'Sup ini tidak begitu asin, enak diminum.'),
              say(['我', '不', '怎么', '吃', '快餐', '。'], 'I hardly ever eat fast food.', 'Saya jarang makan makanan cepat saji.'),
            ],
          },
        },
        { kind: K.NewWord, word: '鲜', example: say(['这', '个', '鱼', '汤', '很', '鲜', '。'], 'This fish soup is very savoury.', 'Sup ikan ini sangat gurih.') },
        { kind: K.NewWord, word: '味', example: say(['这', '是', '什么', '味', '？', '真', '香', '！'], 'What is that smell? It smells great!', 'Bau apa ini? Harum sekali!') },
        { kind: K.Listen, word: '鲜', options: ['鲜', '汤', '油'] },
        {
          kind: K.Build,
          sentence: say(['这', '个', '汤', '不', '怎么', '咸', '，', '很', '好', '喝', '。'], "This soup isn't very salty; it's nice.", 'Sup ini tidak begitu asin, enak diminum.'),
          distractors: ['盐', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '个', '菜', '辣', '吗', '？'], 'Is this dish spicy?', 'Masakan ini pedas?'),
          options: [
            say(['不', '怎么', '辣', '，', '可是', '油', '有点儿', '多', '。'], "Not very spicy, but it's a bit oily.", 'Tidak begitu pedas, tapi agak berminyak.'),
            say(['我', '要', '一', '碗', '米饭', '。'], "I'd like a bowl of rice.", 'Saya mau semangkuk nasi.'),
            say(['盐', '在', '桌子', '上', '。'], 'The salt is on the table.', 'Garamnya di atas meja.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '油', options: ['油', '盐', '香'] },
        { kind: K.Tone, word: '香', options: ['xiāng', 'xiáng', 'xiàng'] },
        { kind: K.Speak, sentence: say(['做', '菜', '的', '时候', '少', '放', '油', '。'], 'Use less oil when you cook.', 'Pakai sedikit minyak saat memasak.') },
        { kind: K.Write, word: '汤', char: '汤' },
        { kind: K.Match, words: ['香', '汤', '油', '盐', '鲜'] },
      ],
    },
    {
      id: 'hsk4-u6-l4',
      title: { en: 'Cooking a tomato dish', id: 'Memasak masakan tomat' },
      teaches: ['西红柿', '烤', '道', '两_liang2', '食物'],
      exercises: [
        {
          kind: K.NewWord,
          word: '西红柿',
          example: say(['丽娜', '会', '做', '西红柿', '鸡蛋', '。'], 'Rina can make tomato and egg.', 'Rina bisa membuat tumis tomat telur.'),
        },
        { kind: K.NewWord, word: '烤', example: say(['我们', '晚上', '去', '吃', '烤', '肉', '吧', '！'], "Let's go for grilled meat tonight!", 'Malam ini ayo makan daging panggang!') },
        { kind: K.ChooseMeaning, word: '烤', options: ['烤', '西红柿', '食物'] },
        { kind: K.NewWord, word: '道', example: say(['这', '道', '菜', '叫', '什么', '名字', '？'], 'What is this dish called?', 'Apa nama hidangan ini?') },
        {
          kind: K.NewWord,
          word: '两_liang2',
          example: say(['我', '要', '二', '两_liang2', '饺子', '。'], "I'd like two liang of dumplings.", 'Saya mau dua liang pangsit.'),
        },
        {
          kind: K.NewWord,
          word: '食物',
          example: say(['不同', '的', '国家', '有', '不同', '的', '食物', '。'], 'Different countries have different food.', 'Negara yang berbeda punya makanan yang berbeda.'),
        },
        { kind: K.Listen, word: '食物', options: ['食物', '西红柿', '烤'] },
        {
          kind: K.Build,
          sentence: say(
            ['先', '放', '油', '，', '再', '放', '西红柿', '和', '鸡蛋', '。'],
            'First add the oil, then add the tomatoes and eggs.',
            'Masukkan minyak dulu, lalu masukkan tomat dan telur.',
          ),
          distractors: ['道', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '这', '道', '菜', '很', '简单', '。', '先', '放', '一点儿', '油', '，', '再', '放', '鸡蛋', '。',
              '然后', '放', '西红柿', '和', '一点儿', '盐', '。', '最后', '放', '的', '是', '什么', '？',
            ],
            'This dish is simple. First add a little oil, then the eggs. Then add the tomatoes and a little salt. What goes in last?',
            'Masakan ini mudah. Masukkan sedikit minyak, lalu telur. Kemudian masukkan tomat dan sedikit garam. Apa yang dimasukkan terakhir?',
          ),
          options: [
            say(['西红柿', '和', '盐', '。'], 'The tomatoes and salt.', 'Tomat dan garam.'),
            say(['油', '。'], 'The oil.', 'Minyak.'),
            say(['鸡蛋', '。'], 'The eggs.', 'Telur.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '要', '多少', '饺子', '？'], 'How many dumplings would you like?', 'Kamu mau pangsit berapa?'),
          options: [
            say(['我', '要', '三', '两_liang2', '。'], 'Three liang, please.', 'Saya mau tiga liang.'),
            say(['饺子', '很', '香', '。'], 'The dumplings smell good.', 'Pangsitnya harum.'),
            say(['我', '会', '做', '饭', '。'], 'I can cook.', 'Saya bisa memasak.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '道', options: ['道', '烤', '两_liang2'] },
        { kind: K.Tone, word: '西红柿', options: ['xīhóngshì', 'xīhóngshí', 'xíhóngshì'] },
        { kind: K.Speak, sentence: say(['这', '道', '菜', '叫', '西红柿', '鸡蛋', '。'], 'This dish is called tomato and egg.', 'Hidangan ini bernama tumis tomat telur.') },
        { kind: K.Write, word: '烤', char: '烤' },
        { kind: K.Match, words: ['西红柿', '烤', '道', '两_liang2', '食物'] },
      ],
    },
    {
      id: 'hsk4-u6-l5',
      title: { en: 'Snack time', id: 'Waktunya camilan' },
      teaches: ['零食', '饼干', '巧克力', '葡萄', '酸奶'],
      exercises: [
        { kind: K.NewWord, word: '零食', example: say(['弟弟', '很', '喜欢', '吃', '零食', '。'], 'My little brother loves snacks.', 'Adik sangat suka camilan.') },
        { kind: K.NewWord, word: '饼干', example: say(['我', '的', '包', '里', '有', '饼干', '。'], 'There are biscuits in my bag.', 'Ada biskuit di tas saya.') },
        { kind: K.ChooseMeaning, word: '零食', options: ['零食', '饼干', '葡萄'] },
        { kind: K.NewWord, word: '巧克力', example: say(['巧克力', '有点儿', '苦', '，', '也', '有点儿', '甜', '。'], 'Chocolate is a little bitter and a little sweet.', 'Cokelat agak pahit dan agak manis.') },
        { kind: K.NewWord, word: '葡萄', example: say(['市场', '里', '的', '葡萄', '很', '新鲜', '。'], 'The grapes at the market are very fresh.', 'Anggur di pasar sangat segar.') },
        { kind: K.NewWord, word: '酸奶', example: say(['我', '早上', '喝', '一', '杯', '酸奶', '。'], 'I drink a cup of yoghurt in the morning.', 'Saya minum segelas yoghurt di pagi hari.') },
        { kind: K.Listen, word: '饼干', options: ['饼干', '葡萄', '酸奶'] },
        {
          kind: K.Build,
          sentence: say(['零食', '好吃', '是', '好吃', '，', '可是', '不', '健康', '。'], 'Snacks are tasty all right, but not healthy.', 'Camilan memang enak, tapi tidak sehat.'),
          distractors: ['葡萄', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '饿', '了', '吗', '？', '我', '有', '饼干', '和', '巧克力', '。'], "Are you hungry? I've got biscuits and chocolate.", 'Kamu lapar? Aku punya biskuit dan cokelat.'),
          options: [
            say(['谢谢', '！', '我', '吃', '一', '块', '饼干', '。'], "Thanks! I'll have a biscuit.", 'Terima kasih! Saya makan sepotong biskuit.'),
            say(['葡萄', '是', '水果', '。'], 'Grapes are fruit.', 'Anggur itu buah.'),
            say(['我', '没有', '酸奶', '。'], "I don't have any yoghurt.", 'Saya tidak punya yoghurt.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '巧克力', options: ['巧克力', '饼干', '零食'] },
        { kind: K.Tone, word: '酸奶', options: ['suānnǎi', 'suánnǎi', 'suānnài'] },
        { kind: K.Speak, sentence: say(['我', '早上', '喝', '一', '杯', '酸奶', '。'], 'I drink a cup of yoghurt in the morning.', 'Saya minum segelas yoghurt di pagi hari.') },
        { kind: K.Write, word: '零食', char: '食' },
        { kind: K.Match, words: ['零食', '饼干', '巧克力', '葡萄', '酸奶'] },
      ],
    },
    {
      id: 'hsk4-u6-l6',
      title: { en: 'Juice, soda or tea?', id: 'Jus, soda, atau teh?' },
      teaches: ['果汁', '汽水', '茶叶', '食品'],
      exercises: [
        { kind: K.NewWord, word: '果汁', example: say(['我', '要', '一', '杯', '西瓜', '果汁', '。'], "I'd like a glass of watermelon juice.", 'Saya mau segelas jus semangka.') },
        { kind: K.NewWord, word: '汽水', example: say(['汽水', '很', '甜', '，', '别', '喝', '太', '多', '。'], "Soda is very sweet; don't drink too much.", 'Soda sangat manis, jangan minum terlalu banyak.') },
        { kind: K.ChooseMeaning, word: '汽水', options: ['汽水', '果汁', '茶叶'] },
        { kind: K.NewWord, word: '茶叶', example: say(['我', '想', '买', '中国', '的', '茶叶', '。'], 'I want to buy Chinese tea leaves.', 'Saya ingin membeli daun teh Tiongkok.') },
        { kind: K.NewWord, word: '食品', example: say(['超市', '里', '的', '食品', '很', '多', '。'], 'The supermarket has lots of food products.', 'Bahan makanan di supermarket banyak sekali.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 309〕Double negative for emphasis', id: '〔四级 309〕Negasi ganda untuk penekanan' },
            pattern: '没有 + 人 / 东西 + 不 + verb',
            rule: {
              en: 'Two negatives make a strong yes: 没有人不喜欢 is "there is nobody who doesn\'t like it", that is, everybody likes it.',
              id: 'Dua negasi menjadi "ya" yang kuat: 没有人不喜欢 artinya "tidak ada orang yang tidak suka", yaitu semua orang suka.',
            },
            examples: [
              say(['没有', '人', '不', '喜欢', '北京', '的', '小吃', '。'], "There is nobody who doesn't like Beijing's snacks.", 'Tidak ada orang yang tidak suka jajanan Beijing.'),
              say(['我们', '家', '没有', '不', '喝', '茶', '的', '。'], "There is nobody in our family who doesn't drink tea.", 'Di keluarga kami tidak ada yang tidak minum teh.'),
            ],
          },
        },
        { kind: K.Listen, word: '茶叶', options: ['茶叶', '果汁', '食品'] },
        {
          kind: K.Build,
          sentence: say(['没有', '人', '不', '喜欢', '北京', '的', '小吃', '。'], "There is nobody who doesn't like Beijing's snacks.", 'Tidak ada orang yang tidak suka jajanan Beijing.'),
          distractors: ['汽水', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '想', '喝', '果汁', '还是', '汽水', '？'], 'Would you like juice or soda?', 'Kamu mau jus atau soda?'),
          options: [
            say(['果汁', '吧', '，', '汽水', '太', '甜', '了', '。'], 'Juice, please. Soda is too sweet.', 'Jus saja, soda terlalu manis.'),
            say(['我', '买', '了', '茶叶', '。'], 'I bought tea leaves.', 'Saya membeli daun teh.'),
            say(['食品', '在', '超市', '里', '。'], 'The food is in the supermarket.', 'Bahan makanannya di supermarket.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '食品', options: ['食品', '茶叶', '汽水'] },
        { kind: K.Tone, word: '果汁', options: ['guǒzhī', 'guózhī', 'guǒzhí'] },
        { kind: K.Speak, sentence: say(['没有', '人', '不', '喜欢', '北京', '的', '小吃', '。'], "There is nobody who doesn't like Beijing's snacks.", 'Tidak ada orang yang tidak suka jajanan Beijing.') },
        { kind: K.Write, word: '果汁', char: '汁' },
        { kind: K.Match, words: ['果汁', '汽水', '茶叶', '食品', '酸奶'] },
      ],
    },
    {
      id: 'hsk4-u6-text',
      title: { en: 'Reading & writing: tastes of Beijing', id: 'Membaca & menulis: rasa Beijing' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U6_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U6_TEXT,
          question: {
            prompt: say(['丽娜', '觉得', '烤', '羊肉', '怎么样', '？'], 'What did Rina think of the roast lamb?', 'Menurut Rina sate kambing panggang bagaimana?'),
            options: [
              say(['又', '香', '又', '好吃'], 'Fragrant and delicious', 'Harum dan enak'),
              say(['太', '辣', '了'], 'Too spicy', 'Terlalu pedas'),
              say(['有点儿', '咸'], 'A bit salty', 'Agak asin'),
              say(['不', '怎么', '好吃'], 'Not very tasty', 'Kurang enak'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U6_TEXT,
          question: {
            prompt: say(['那', '种', '黑色', '的', '小吃', '怎么样', '？'], 'What was the black snack like?', 'Jajanan hitam itu bagaimana?'),
            options: [
              say(['又', '好看', '又', '好吃'], 'Nice-looking and tasty', 'Menarik dan enak'),
              say(['很', '贵'], 'Expensive', 'Mahal'),
              say(['不', '怎么', '好看', '，', '但是', '很', '好吃'], 'Not very nice-looking, but tasty', 'Kurang menarik, tapi enak'),
              say(['丽娜', '没有', '吃'], 'Rina didn\'t eat it', 'Rina tidak memakannya'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U6_TEXT,
          question: {
            prompt: say(['丽娜', '下', '次', '想', '做', '什么', '？'], 'What does Rina want to do next time?', 'Apa yang ingin dilakukan Rina lain kali?'),
            options: [
              say(['再', '去', '小吃', '街'], 'Go to the snack street again', 'Ke jalan jajanan lagi'),
              say(['回', '家', '吃', '妈妈', '做', '的', '菜'], 'Go home for mum\'s cooking', 'Pulang makan masakan ibu'),
              say(['请', '李明', '去', '饭店'], 'Take Li Ming to a restaurant', 'Mengajak Li Ming ke restoran'),
              say(['在', '家', '做', '印度尼西亚', '菜'], 'Cook an Indonesian dish at home', 'Memasak masakan Indonesia di rumah'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U6_TALK,
          question: {
            prompt: say(['做', '这个', '菜', '，', '首先', '要', '做', '什么', '？'], 'What do you do first for this dish?', 'Apa yang pertama dilakukan untuk masakan ini?'),
            options: [
              say(['放', '鸡蛋'], 'Put in the eggs', 'Memasukkan telur'),
              say(['把', '西红柿', '放', '进', '热', '水', '里'], 'Put the tomatoes into hot water', 'Memasukkan tomat ke air panas'),
              say(['放', '盐'], 'Add salt', 'Menambah garam'),
              say(['放', '糖'], 'Add sugar', 'Menambah gula'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U6_TALK,
          question: {
            prompt: say(['丽娜', '想', '在', '菜', '里', '放', '什么', '？'], 'What does Rina want to put in the dish?', 'Apa yang ingin ditambahkan Rina?'),
            options: [
              say(['很', '多', '盐'], 'Lots of salt', 'Banyak garam'),
              say(['一点儿', '油'], 'A little oil', 'Sedikit minyak'),
              say(['一点儿', '糖'], 'A little sugar', 'Sedikit gula'),
              say(['辣', '的', '东西'], 'Something spicy', 'Sesuatu yang pedas'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Insert,
          lines: [
            say(['上', '个', '周末', '，', '李明', '带', '丽娜', '去', '了', '小吃', '街', '。'], 'Last weekend Li Ming took Rina to the snack street.', 'Akhir pekan lalu Li Ming mengajak Rina ke jalan jajanan.'),
            say(['街', '上', '的', '小吃', '有的', '甜', '，', '有的', '咸', '，', '有的', '辣', '。'], 'The snacks there were sweet, salty or spicy.', 'Jajanan di sana ada yang manis, asin, dan pedas.'),
            say(['丽娜', '先', '吃', '了', '烤', '羊肉', '，', '又', '香', '又', '好吃', '。'], 'Rina first ate roast lamb, fragrant and delicious.', 'Rina pertama makan sate kambing panggang, harum dan enak.'),
            say(['然后', '她', '喝', '了', '一', '碗', '汤', '，', '味道', '很', '鲜', '。'], 'Then she had a bowl of soup that tasted fresh.', 'Lalu dia minum semangkuk sup yang gurih.'),
            say(['最后', '她', '还', '买', '了', '两', '个', '馒头', '。'], 'Finally she also bought two steamed buns.', 'Terakhir dia juga membeli dua mantou.'),
          ],
          removed: [2,4],
          extra: [
            say(['丽娜', '的', '妈妈', '做', '的', '菜', '很', '辣', '。'], 'Rina\'s mum\'s cooking is very spicy.', 'Masakan ibu Rina sangat pedas.'),
          ],
        },
        {
          kind: K.Compose,
          word: '既',
          model: say(['这', '家', '饭店', '的', '菜', '既', '便宜', '又', '好吃', '。'], 'This restaurant\'s food is both cheap and tasty.', 'Masakan restoran ini murah dan enak.'),
          minChars: 8,
        },
      ],
    },
    {
      id: 'hsk4-u6-l7',
      title: { en: 'Review: food from home', id: 'Ulasan: makanan dari rumah' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '味道', options: ['味道', '食物', '美食'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '我', '是', '印度尼西亚', '人', '。', '印度尼西亚', '菜', '既', '香', '又', '辣', '，', '很', '多', '菜', '里', '有', '鸡', '和', '米饭', '。',
              '来', '北京', '以后', '，', '我', '觉得', '北京', '的', '菜', '有点儿', '咸', '。',
              '丽娜', '觉得', '北京', '的', '菜', '怎么样', '？',
            ],
            "I'm Indonesian. Indonesian food is both fragrant and spicy; lots of dishes have chicken and rice. Since coming to Beijing, I find Beijing food a bit salty. What does Rina think of Beijing food?",
            'Saya orang Indonesia. Masakan Indonesia harum sekaligus pedas, banyak masakan berisi ayam dan nasi. Sejak datang ke Beijing, saya merasa masakan Beijing agak asin. Bagaimana pendapat Rina tentang masakan Beijing?',
          ),
          options: [
            say(['有点儿', '咸', '。'], 'A bit salty.', 'Agak asin.'),
            say(['又', '香', '又', '辣', '。'], 'Fragrant and spicy.', 'Harum dan pedas.'),
            say(['有点儿', '甜', '。'], 'A bit sweet.', 'Agak manis.'),
          ],
          answer: 0,
        },
        { kind: K.Listen, word: '馒头', options: ['馒头', '美食', '汽水'] },
        {
          kind: K.Build,
          sentence: say(['这', '道', '菜', '既', '好吃', '又', '健康', '。'], 'This dish is both tasty and healthy.', 'Hidangan ini enak sekaligus sehat.'),
          distractors: ['零食', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '常常', '吃', '零食', '吗', '？'], 'Do you often eat snacks?', 'Kamu sering makan camilan?'),
          options: [
            say(['不', '怎么', '吃', '，', '我', '喜欢', '吃', '水果', '。'], 'Not much. I prefer fruit.', 'Jarang, saya lebih suka buah.'),
            say(['我', '喝', '果汁', '。'], 'I drink juice.', 'Saya minum jus.'),
            say(['零食', '在', '超市', '。'], 'Snacks are at the supermarket.', 'Camilan ada di supermarket.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '小吃', options: ['小吃', '快餐', '巧克力'] },
        { kind: K.Speak, sentence: say(['印度尼西亚', '菜', '既', '香', '又', '辣', '。'], 'Indonesian food is both fragrant and spicy.', 'Masakan Indonesia harum sekaligus pedas.') },
        { kind: K.Write, word: '美食', char: '美' },
        { kind: K.Match, words: ['美食', '味道', '烤', '葡萄', '汽水'] },
      ],
    },
  ],
};
