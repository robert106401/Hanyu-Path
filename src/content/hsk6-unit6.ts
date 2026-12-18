import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** LABEL is Rina's explainer article on reading food packaging, the unit's main reading text. */
const LABEL: Passage = {
  title: { en: 'One minute with the packet', id: 'Satu menit membaca kemasan' },
  lines: [
    {
      sentence: say(
        [
          '在',
          '超市',
          '买',
          '食品',
          '的',
          '时候',
          '，',
          '很',
          '多',
          '人',
          '只_zhi',
          '看',
          '价格',
          '，',
          '很',
          '少',
          '仔细',
          '看',
          '包装',
          '上',
          '写',
          '的',
          '内容',
          '。',
        ],
        'When buying food, many people only look at the price and rarely read the packaging carefully.',
        'Saat membeli makanan, banyak orang hanya melihat harga dan jarang membaca kemasan dengan teliti.',
      ),
    },
    {
      sentence: say(
        ['其实', '，', '包装', '上', '的', '信息', '对', '我们', '的', '健康', '非常', '重要', '。'],
        'In fact, the information on the packet matters a lot for our health.',
        'Padahal, informasi di kemasan sangat penting bagi kesehatan kita.',
      ),
    },
    {
      sentence: say(
        ['首先', '要', '看', '原料', '和', '添加', '了', '什么', '，', '原料', '越', '简单', '越', '好', '。'],
        'First look at the ingredients and what has been added; the simpler, the better.',
        'Pertama lihat bahan baku dan apa yang ditambahkan; makin sederhana makin baik.',
      ),
    },
    {
      sentence: say(
        ['有的', '食品', '添加', '了', '很', '多', '糖', '和', '盐', '，', '常', '吃', '容易', '引起', '肥胖', '。'],
        'Some foods have a lot of added sugar and salt, which can lead to obesity if eaten often.',
        'Sebagian makanan diberi banyak gula dan garam, yang bisa menyebabkan obesitas jika sering dimakan.',
      ),
    },
    {
      sentence: say(
        ['其次', '要', '看', '保质期', '，', '因', '保存', '方法', '不同', '，', '保质期', '也', '不', '一样', '。'],
        'Next, check the shelf life; it differs because storage methods differ.',
        'Kedua, lihat masa simpan; karena cara penyimpanan berbeda, masa simpannya juga berbeda.',
      ),
    },
    {
      sentence: say(
        [
          '有的',
          '牛奶',
          '可以',
          '常温',
          '保存',
          '，',
          '有的',
          '打开',
          '以后',
          '要',
          '放',
          '进',
          '冰箱',
          '，',
          '不然',
          '很',
          '快',
          '就',
          '会',
          '变质',
          '。',
        ],
        'Some milk keeps at room temperature; some must go in the fridge once opened, or it soon goes off.',
        'Sebagian susu tahan di suhu ruang; sebagian harus masuk kulkas setelah dibuka, kalau tidak cepat basi.',
      ),
    },
    {
      sentence: say(
        [
          '除',
          '包装',
          '上',
          '有',
          '特殊',
          '要求',
          '外',
          '，',
          '打开',
          '的',
          '食品',
          '最好',
          '在',
          '三',
          '天',
          '内',
          '吃',
          '完',
          '。',
        ],
        'Unless the packet says otherwise, opened food is best eaten within three days.',
        'Kecuali ada keterangan khusus, makanan yang sudah dibuka sebaiknya dihabiskan dalam tiga hari.',
      ),
    },
    {
      sentence: say(
        ['变质', '的', '食品', '里', '有', '很', '多', '细菌', '，', '吃', '了', '可能', '会', '中毒', '。'],
        'Spoiled food is full of bacteria and can poison you.',
        'Makanan basi penuh bakteri dan bisa membuat keracunan.',
      ),
    },
    {
      sentence: say(
        ['另外', '，', '还', '可以', '看', '看', '产地', '和', '生产', '日期', '。'],
        'You can also check the place of origin and production date.',
        'Selain itu, kamu juga bisa melihat daerah asal dan tanggal produksi.',
      ),
    },
    {
      sentence: say(
        [
          '有机',
          '食品',
          '的',
          '价格',
          '比较',
          '高',
          '，',
          '可是',
          '它',
          '的',
          '功效',
          '不',
          '一定',
          '像',
          '广告',
          '说',
          '的',
          '那么',
          '大',
          '。',
        ],
        'Organic food costs more, but its benefits may not be as big as the adverts say.',
        'Makanan organik lebih mahal, tapi khasiatnya belum tentu sebesar kata iklan.',
      ),
    },
    {
      sentence: say(
        [
          '国家',
          '有',
          '专门',
          '的',
          '部门',
          '检测',
          '和',
          '监督',
          '食品',
          '安全',
          '，',
          '可是',
          '我们',
          '自己',
          '也',
          '要',
          '懂得',
          '保护',
          '自己',
          '。',
        ],
        'The state has departments that test and supervise food safety, but we also need to know how to protect ourselves.',
        'Negara punya lembaga khusus yang menguji dan mengawasi keamanan pangan, tapi kita juga harus tahu cara melindungi diri.',
      ),
    },
    {
      sentence: say(
        ['下', '次', '买', '东西', '的', '时候', '，', '花', '一', '分钟', '看', '看', '包装', '吧', '。'],
        'Next time you shop, spend a minute reading the packet.',
        'Lain kali berbelanja, luangkan satu menit membaca kemasan.',
      ),
    },
  ],
};

/** DINNER is Li Ming cooking a home-style dinner for Rina, the unit's listening dialogue. */
const DINNER: Passage = {
  title: { en: 'Dinner at Li Ming’s', id: 'Makan malam di rumah Li Ming' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['今天', '我', '请', '你', '吃', '家常', '菜', '，', '你', '先', '品尝', '一下', '这个', '。'],
        'Today I’m making you home cooking. Try this first.',
        'Hari ini aku masakkan masakan rumahan. Cicipi ini dulu.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '香', '啊', '！', '这', '是', '用', '什么', '做', '的', '？'],
        'Smells great! What’s it made with?',
        'Harum sekali! Ini dibuat dari apa?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['这', '是', '鸡', '，', '我', '放', '了', '一点儿', '醋', '和', '酱油', '。'],
        'It’s chicken. I added a little vinegar and soy sauce.',
        'Ini ayam. Aku tambahkan sedikit cuka dan kecap asin.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '味道',
          '很',
          '可口',
          '，',
          '酸',
          '酸',
          '甜',
          '甜',
          '的',
          '，',
          '我',
          '一下',
          '子',
          '就',
          '有',
          '食欲',
          '了',
          '。',
        ],
        'It’s delicious, sweet and sour. It gives me an appetite straight away.',
        'Enak sekali, asam manis. Aku langsung berselera.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '香肠',
          '的',
          '原料',
          '我',
          '也',
          '专门',
          '看',
          '过_guo',
          '了',
          '，',
          '是',
          '鸡',
          '做',
          '的',
          '，',
          '你',
          '放心',
          '吃',
          '吧',
          '。',
        ],
        'I checked the sausage ingredients too. It’s made from chicken, so eat up.',
        'Bahan sosisnya juga sudah kuperiksa, dari ayam, jadi makan saja dengan tenang.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['谢谢', '你', '这么', '细心', '！', '你', '放', '辣椒', '了', '吗', '？'],
        'Thank you for being so careful! Did you add chilli?',
        'Terima kasih sudah begitu teliti! Kamu tambahkan cabai?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['放', '了', '一点儿', '，', '我', '怕', '你', '吃', '不', '了_liao', '太', '辣', '的', '。'],
        'A little. I was afraid you couldn’t take it too hot.',
        'Sedikit. Aku takut kamu tidak tahan yang terlalu pedas.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '我们',
          '印度尼西亚',
          '人',
          '很',
          '能',
          '吃',
          '辣',
          '，',
          '你',
          '下',
          '次',
          '可以',
          '多',
          '放',
          '一点儿',
          '！',
        ],
        'We Indonesians love spicy food. Next time you can add more!',
        'Kami orang Indonesia kuat makan pedas. Lain kali tambahkan lebih banyak!',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '好',
          '！',
          '那',
          '下',
          '次',
          '你',
          '做',
          '一',
          '个',
          '印度尼西亚',
          '家常',
          '菜',
          '让',
          '我',
          '品尝',
          '吧',
          '。',
        ],
        'OK! Then next time you cook an Indonesian home dish for me to try.',
        'Oke! Lain kali kamu masak masakan rumahan Indonesia untuk kucicipi.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['没有', '问题', '，', '我', '用', '花生', '做', '一', '个', '酱', '，', '你', '一定', '会', '喜欢', '。'],
        'No problem. I’ll make a peanut sauce. You’ll love it.',
        'Tidak masalah. Aku buat saus kacang, kamu pasti suka.',
      ),
    },
  ],
};

/** MILK is the short story learners retell aloud. */
const MILK: Passage = {
  title: { en: 'The forgotten milk', id: 'Susu yang terlupa' },
  lines: [
    {
      sentence: say(
        ['丽娜', '买', '了', '一', '罐', '牛奶', '，', '打开', '以后', '放', '在', '了', '桌子', '上', '。'],
        'Rina bought a can of milk, opened it and left it on the table.',
        'Rina membeli sekaleng susu, membukanya dan meninggalkannya di meja.',
      ),
    },
    {
      sentence: say(
        ['她', '忘', '了', '这', '罐', '牛奶', '打开', '以后', '应该', '放', '进', '冰箱', '。'],
        'She forgot that this milk had to go in the fridge once opened.',
        'Dia lupa susu ini harus masuk kulkas setelah dibuka.',
      ),
    },
    {
      sentence: say(
        ['三', '天', '以后', '，', '牛奶', '的', '气味', '变', '了', '，', '已经', '变质', '了', '。'],
        'Three days later the milk smelled different; it had gone off.',
        'Tiga hari kemudian baunya berubah; susunya sudah basi.',
      ),
    },
    {
      sentence: say(
        [
          '李明',
          '说',
          '，',
          '变质',
          '的',
          '牛奶',
          '里',
          '有',
          '很',
          '多',
          '细菌',
          '，',
          '喝',
          '了',
          '会',
          '中毒',
          '。',
        ],
        'Li Ming said spoiled milk is full of bacteria and can poison you.',
        'Li Ming bilang susu basi penuh bakteri dan bisa membuat keracunan.',
      ),
    },
    {
      sentence: say(
        ['从', '那', '以后', '，', '丽娜', '买', '东西', '都', '会', '仔细', '看', '包装', '。'],
        'Since then, Rina always reads the packaging carefully.',
        'Sejak itu Rina selalu membaca kemasan dengan teliti.',
      ),
    },
  ],
};

/**
 * HSK6_UNIT6 is about food safety and taste: Rina writes an explainer on
 * reading food packaging, and Li Ming cooks her a home-style dinner. It uses
 * 2025 levels 1–5, HSK 6 unit 1 and this unit's level-6 words only.
 * Grammar: 〔六级 425〕 除……外 and 〔六级 424〕 因. All text is original.
 */
export const HSK6_UNIT6: Unit = {
  id: 'hsk6-u6',
  level: 6,
  title: { en: 'Safe food, good food', id: 'Makanan aman, makanan enak' },
  scene: {
    en: 'Rina writes about reading food packaging',
    id: 'Rina menulis tentang cara membaca kemasan makanan',
  },
  goal: {
    en: 'I can read food packaging and talk about food safety and cooking.',
    id: 'Saya bisa membaca kemasan makanan dan membicarakan keamanan pangan serta memasak.',
  },
  emblem: '原料',
  lessons: [
    {
      id: 'hsk6-u6-l1',
      title: { en: 'What’s on the packet', id: 'Apa yang tertulis di kemasan' },
      teaches: ['产地', '原料', '添加', '有机', '纯', '毫升', '罐', '常温', '变质', '不宜', '除', '因'],
      exercises: [
        {
          kind: K.NewWord,
          word: '产地',
          example: say(
            ['这', '种', '咖啡', '的', '产地', '是', '印度尼西亚', '。'],
            'This coffee comes from Indonesia.',
            'Kopi ini berasal dari Indonesia.',
          ),
        },
        {
          kind: K.NewWord,
          word: '原料',
          example: say(
            ['这', '种', '面包', '的', '原料', '很', '简单', '。'],
            'This bread has simple ingredients.',
            'Bahan baku roti ini sederhana.',
          ),
        },
        { kind: K.ChooseMeaning, word: '原料', options: ['原料', '产地', '材料'] },
        {
          kind: K.NewWord,
          word: '添加',
          example: say(
            ['这', '种', '饮料', '没有', '添加', '糖', '。'],
            'This drink has no added sugar.',
            'Minuman ini tanpa tambahan gula.',
          ),
          collocations: [say(['添加', '糖'], 'add sugar', 'menambahkan gula')],
        },
        {
          kind: K.NewWord,
          word: '有机',
          example: say(
            ['有机', '蔬菜', '的', '价格', '比较', '高', '。'],
            'Organic vegetables cost more.',
            'Sayuran organik lebih mahal.',
          ),
          collocations: [say(['有机', '蔬菜'], 'organic vegetables', 'sayuran organik')],
        },
        {
          kind: K.NewWord,
          word: '纯',
          example: say(
            ['这', '是', '纯', '牛奶', '，', '什么', '都', '没有', '加', '。'],
            'This is pure milk, nothing added.',
            'Ini susu murni, tanpa tambahan apa pun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '毫升',
          example: say(
            ['这个', '瓶子', '里', '的', '果汁', '有', '五', '百', '毫升', '。'],
            'This bottle of juice holds five hundred millilitres.',
            'Botol jus ini isinya lima ratus mililiter.',
          ),
        },
        { kind: K.Listen, word: '毫升', options: ['毫升', '好像', '号码'] },
        {
          kind: K.NewWord,
          word: '罐',
          example: say(
            ['她', '买', '了', '两', '罐', '牛奶', '。'],
            'She bought two cans of milk.',
            'Dia membeli dua kaleng susu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '常温',
          example: say(
            ['这', '种', '牛奶', '可以', '常温', '保存', '。'],
            'This milk keeps at room temperature.',
            'Susu ini bisa disimpan di suhu ruang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '变质',
          example: say(
            ['天气', '太', '热', '，', '菜', '很', '容易', '变质', '。'],
            'In hot weather food spoils easily.',
            'Kalau cuaca panas, makanan mudah basi.',
          ),
        },
        { kind: K.Listen, word: '变质', options: ['变质', '变化', '比赛'] },
        {
          kind: K.NewWord,
          word: '不宜',
          example: say(
            ['打开', '以后', '不宜', '放', '太', '久', '。'],
            'Once opened, it shouldn’t be kept too long.',
            'Setelah dibuka, tidak dianjurkan disimpan terlalu lama.',
          ),
        },
        {
          kind: K.NewWord,
          word: '除',
          example: say(
            ['除', '周末', '外', '，', '这', '家', '超市', '每', '天', '早上', '八', '点', '开', '门', '。'],
            'Except at weekends, this supermarket opens at eight every morning.',
            'Kecuali akhir pekan, supermarket ini buka jam delapan setiap pagi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '因',
          example: say(
            ['因', '天气', '原因', '，', '今天', '的', '活动', '延期', '了', '。'],
            'Because of the weather, today’s event has been postponed.',
            'Karena cuaca, acara hari ini ditunda.',
          ),
        },
        { kind: K.ChooseMeaning, word: '不宜', options: ['不宜', '变质', '常温'] },
        {
          kind: K.Collocate,
          pairs: [
            ['添加', '糖'],
            ['有机', '蔬菜'],
            ['常温', '保存'],
            ['生产', '日期'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '种', '牛奶', '可以', '在', '常温', '下', '保存', '。'],
            'This milk can be kept at room temperature.',
            'Susu ini bisa disimpan di suhu ruang.',
          ),
          distractors: ['变质', '产地'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '种', '果汁', '没有', '添加', '糖', '。'],
            'This juice has no added sugar.',
            'Jus ini tanpa tambahan gula.',
          ),
          distractors: ['纯', '罐'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这', '罐', '牛奶', '打开', '三', '天', '了', '，', '还', '能', '喝', '吗', '？'],
            'This milk was opened three days ago. Can we still drink it?',
            'Susu ini sudah dibuka tiga hari. Masih bisa diminum?',
          ),
          options: [
            say(['牛奶', '的', '产地', '是', '中国', '。'], 'The milk is from China.', 'Susunya dari Tiongkok.'),
            say(
              ['最好', '别', '喝', '了', '，', '可能', '已经', '变质', '了', '。'],
              'Better not. It may have gone off.',
              'Sebaiknya jangan, mungkin sudah basi.',
            ),
            say(
              ['我', '买', '了', '五', '百', '毫升', '。'],
              'I bought five hundred millilitres.',
              'Aku beli lima ratus mililiter.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['产地', '有机', '纯', '因'] },
      ],
    },
    {
      id: 'hsk6-u6-l2',
      title: { en: 'Keeping food safe', id: 'Menjaga makanan tetap aman' },
      teaches: ['细菌', '毒', '中毒', '检测', '检验', '监督', '清洗', '肥胖', '功效', '适度', '烂', '混', '混合'],
      exercises: [
        {
          kind: K.NewWord,
          word: '细菌',
          example: say(
            ['手', '上', '有', '很', '多', '细菌', '，', '吃', '饭', '前', '要', '洗', '手', '。'],
            'Hands carry lots of bacteria; wash them before eating.',
            'Tangan penuh bakteri, cuci tangan sebelum makan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '毒',
          example: say(
            ['这', '种', '植物', '有', '毒', '，', '千万', '不', '能', '吃', '。'],
            'This plant is poisonous; never eat it.',
            'Tanaman ini beracun, jangan sekali-kali dimakan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '中毒',
          example: say(
            ['他', '吃', '了', '变质', '的', '东西', '，', '食物', '中毒', '了', '。'],
            'He ate something that had gone off and got food poisoning.',
            'Dia makan sesuatu yang basi dan keracunan makanan.',
          ),
          collocations: [say(['食物', '中毒'], 'food poisoning', 'keracunan makanan')],
        },
        { kind: K.Listen, word: '中毒', options: ['中毒', '中午', '重点'] },
        {
          kind: K.NewWord,
          word: '检测',
          example: say(
            ['这些', '水果', '都', '检测', '过_guo', '了', '，', '可以', '放心', '吃', '。'],
            'This fruit has all been tested, so it’s safe to eat.',
            'Buah-buahan ini sudah diuji, aman dimakan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '检验',
          example: say(
            ['产品', '检验', '合格', '以后', '才', '能', '卖', '。'],
            'Products can only be sold after passing inspection.',
            'Produk baru boleh dijual setelah lulus pemeriksaan.',
          ),
          collocations: [say(['检验', '合格'], 'pass inspection', 'lulus pemeriksaan')],
        },
        { kind: K.ChooseMeaning, word: '检测', options: ['检测', '检验', '监督'] },
        {
          kind: K.NewWord,
          word: '监督',
          example: say(
            ['政府', '部门', '负责', '监督', '食品', '安全', '。'],
            'Government departments supervise food safety.',
            'Lembaga pemerintah bertugas mengawasi keamanan pangan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '清洗',
          example: say(
            ['蔬菜', '买', '回来', '要', '先', '清洗', '干净', '。'],
            'Wash vegetables clean when you bring them home.',
            'Sayuran yang baru dibeli harus dicuci bersih dulu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '肥胖',
          example: say(
            ['常', '喝', '甜', '饮料', '容易', '引起', '肥胖', '。'],
            'Drinking sweet drinks often can lead to obesity.',
            'Sering minum minuman manis bisa menyebabkan obesitas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '功效',
          example: say(
            ['有', '人', '说', '喝', '这', '种', '茶', '有', '减肥', '的', '功效', '。'],
            'Some say this tea helps you lose weight.',
            'Ada yang bilang teh ini berkhasiat menurunkan berat badan.',
          ),
        },
        { kind: K.Listen, word: '功效', options: ['功效', '公司', '工作'] },
        {
          kind: K.NewWord,
          word: '适度',
          example: say(
            ['吃', '甜', '的', '东西', '要', '适度', '。'],
            'Eat sweet things in moderation.',
            'Makan yang manis harus secukupnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '烂',
          example: say(
            ['这个', '苹果', '已经', '烂', '了', '，', '扔', '了', '吧', '。'],
            'This apple has gone rotten; throw it away.',
            'Apel ini sudah busuk, buang saja.',
          ),
        },
        {
          kind: K.NewWord,
          word: '混',
          example: say(
            ['生', '的', '和', '熟', '的', '东西', '不要', '混', '在', '一起', '放', '。'],
            'Don’t keep raw and cooked food together.',
            'Jangan menyimpan makanan mentah dan matang bercampur.',
          ),
        },
        {
          kind: K.NewWord,
          word: '混合',
          example: say(
            ['把', '果汁', '和', '牛奶', '混合', '在', '一起', '。'],
            'Mix the juice and milk together.',
            'Campur jus dan susu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '肥胖', options: ['肥胖', '适度', '细菌'] },
        {
          kind: K.Build,
          sentence: say(
            ['变质', '的', '食品', '里', '有', '很', '多', '细菌', '。'],
            'Spoiled food is full of bacteria.',
            'Makanan basi penuh bakteri.',
          ),
          distractors: ['功效', '烂'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这些', '产品', '都', '检验', '合格', '了', '。'],
            'These products have all passed inspection.',
            'Produk-produk ini semuanya lulus pemeriksaan.',
          ),
          distractors: ['监督', '清洗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '种', '茶', '真', '的', '有', '减肥', '的', '功效', '吗', '？'],
            'Does this tea really help you lose weight?',
            'Apakah teh ini benar-benar berkhasiat menurunkan berat badan?',
          ),
          options: [
            say(
              ['不', '一定', '，', '吃', '东西', '适度', '最', '重要', '。'],
              'Not necessarily. Eating in moderation matters most.',
              'Belum tentu. Makan secukupnya yang paling penting.',
            ),
            say(['我', '已经', '洗', '干净', '了', '。'], 'I’ve washed it clean.', 'Aku sudah mencucinya bersih.'),
            say(['这个', '苹果', '烂', '了', '。'], 'This apple is rotten.', 'Apel ini busuk.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['毒', '中毒', '清洗', '混合'] },
      ],
    },
    {
      id: 'hsk6-u6-l3',
      title: { en: 'Taste and appetite', id: 'Rasa dan selera' },
      teaches: ['口感', '可口', '气味', '味觉', '食欲', '胃口', '品尝', '清淡', '脆', '杂', '家常', '用餐'],
      exercises: [
        {
          kind: K.NewWord,
          word: '口感',
          example: say(
            ['这', '种', '饼干', '的', '口感', '很', '好', '。'],
            'These biscuits have a nice texture.',
            'Biskuit ini teksturnya enak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '可口',
          example: say(
            ['妈妈', '做', '的', '菜', '特别', '可口', '。'],
            'Mum’s cooking is really tasty.',
            'Masakan ibu sangat enak.',
          ),
        },
        { kind: K.Listen, word: '可口', options: ['可口', '可能', '口语'] },
        {
          kind: K.NewWord,
          word: '气味',
          example: say(
            ['牛奶', '的', '气味', '不', '对', '，', '可能', '变质', '了', '。'],
            'The milk smells wrong; it may have gone off.',
            'Bau susunya aneh, mungkin sudah basi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '味觉',
          example: say(
            ['感冒', '的', '时候', '，', '味觉', '会', '变', '差', '。'],
            'When you have a cold, your sense of taste gets worse.',
            'Saat flu, indra perasa jadi kurang peka.',
          ),
        },
        { kind: K.ChooseMeaning, word: '味觉', options: ['味觉', '气味', '口感'] },
        {
          kind: K.NewWord,
          word: '食欲',
          example: say(
            ['天气', '太', '热', '，', '大家', '都', '没有', '食欲', '。'],
            'It’s too hot; nobody has an appetite.',
            'Cuaca terlalu panas, semua orang tidak bernafsu makan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '胃口',
          example: say(
            ['他', '最近', '胃口', '很', '好', '，', '吃', '得', '很', '多', '。'],
            'His appetite has been good lately; he eats a lot.',
            'Akhir-akhir ini selera makannya bagus, makannya banyak.',
          ),
          collocations: [say(['胃口', '很', '好'], 'have a good appetite', 'selera makan bagus')],
        },
        {
          kind: K.NewWord,
          word: '品尝',
          example: say(
            ['欢迎', '大家', '品尝', '我们', '的', '新', '产品', '。'],
            'Everyone is welcome to try our new product.',
            'Silakan semua mencicipi produk baru kami.',
          ),
        },
        { kind: K.Listen, word: '品尝', options: ['品尝', '平常', '平时'] },
        {
          kind: K.NewWord,
          word: '清淡',
          example: say(
            ['生病', '的', '时候', '要', '吃', '清淡', '一点儿', '。'],
            'When you’re ill, eat lighter food.',
            'Saat sakit, makanlah yang lebih ringan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '脆',
          example: say(
            ['刚', '买', '的', '饼干', '又', '香', '又', '脆', '。'],
            'Fresh biscuits are fragrant and crunchy.',
            'Biskuit yang baru dibeli harum dan renyah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '杂',
          example: say(
            ['这些', '水果', '很', '杂', '，', '有', '苹果', '也', '有', '香蕉', '。'],
            'This fruit is mixed: apples and bananas.',
            'Buah-buahan ini campur, ada apel dan pisang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '家常',
          example: say(
            ['她', '最', '喜欢', '吃', '妈妈', '做', '的', '家常', '菜', '。'],
            'She loves her mum’s home cooking most.',
            'Dia paling suka masakan rumahan ibunya.',
          ),
          collocations: [say(['家常', '菜'], 'home-style dishes', 'masakan rumahan')],
        },
        {
          kind: K.NewWord,
          word: '用餐',
          example: say(
            ['请', '大家', '在', '餐厅', '用餐', '。'],
            'Please have your meals in the dining hall.',
            'Silakan bersantap di ruang makan.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['食欲', '胃口'],
          note: {
            en: '食欲 is the formal word for the desire to eat (有食欲, 没有食欲). 胃口 is everyday speech and also means liking or taste (胃口很好, 不合胃口).',
            id: '食欲 adalah kata formal untuk nafsu makan (有食欲, 没有食欲). 胃口 lebih lisan dan juga berarti selera (胃口很好, 不合胃口).',
          },
          sentence: say(
            ['他', '今天', '胃口', '不', '太', '好', '。'],
            'He hasn’t much appetite today.',
            'Hari ini selera makannya kurang.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '道', '家常', '菜', '的', '味道', '很', '可口', '。'],
            'This home-style dish is very tasty.',
            'Masakan rumahan ini enak sekali.',
          ),
          distractors: ['清淡', '脆'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['天气', '太', '热', '，', '我', '没有', '食欲', '。'],
            'It’s too hot; I have no appetite.',
            'Terlalu panas, aku tidak bernafsu makan.',
          ),
          distractors: ['气味', '用餐'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '感冒', '了', '，', '想', '吃', '一点儿', '什么', '？'],
            'You have a cold. What would you like to eat?',
            'Kamu flu, mau makan apa?',
          ),
          options: [
            say(['我', '想', '吃', '清淡', '一点儿', '的', '。'], 'Something light.', 'Yang ringan saja.'),
            say(['饼干', '在', '超市', '。'], 'The biscuits are at the supermarket.', 'Biskuitnya di supermarket.'),
            say(['我', '在', '餐厅', '用餐', '。'], 'I eat at the dining hall.', 'Aku bersantap di ruang makan.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['口感', '品尝', '杂', '家常'] },
      ],
    },
    {
      id: 'hsk6-u6-l4',
      title: { en: 'In the kitchen', id: 'Di dapur' },
      teaches: ['醋', '酱', '酱油', '辣椒', '花生', '面粉', '粉', '香肠', '夹', '泡', '料', '粒', '盘_pan6'],
      exercises: [
        {
          kind: K.NewWord,
          word: '醋',
          example: say(
            ['吃', '饺子', '的', '时候', '，', '很', '多', '人', '喜欢', '放', '一点儿', '醋', '。'],
            'Many people like a little vinegar with dumplings.',
            'Banyak orang suka sedikit cuka saat makan pangsit.',
          ),
        },
        {
          kind: K.NewWord,
          word: '酱',
          example: say(
            ['印度尼西亚', '人', '喜欢', '用', '花生', '做', '酱', '。'],
            'Indonesians like making sauce from peanuts.',
            'Orang Indonesia suka membuat saus dari kacang tanah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '酱油',
          example: say(
            ['炒', '菜', '的', '时候', '放', '一点儿', '酱油', '。'],
            'Add a little soy sauce when stir-frying.',
            'Tambahkan sedikit kecap asin saat menumis.',
          ),
        },
        { kind: K.ChooseMeaning, word: '酱油', options: ['酱油', '醋', '辣椒'] },
        {
          kind: K.NewWord,
          word: '辣椒',
          example: say(
            ['她', '做', '菜', '总是', '放', '很', '多', '辣椒', '。'],
            'She always puts lots of chilli in her cooking.',
            'Dia selalu menaruh banyak cabai saat memasak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '花生',
          example: say(
            ['有的', '人', '吃', '了', '花生', '会', '不', '舒服', '。'],
            'Some people feel unwell after eating peanuts.',
            'Sebagian orang merasa tidak enak badan setelah makan kacang tanah.',
          ),
        },
        { kind: K.Listen, word: '花生', options: ['花生', '发生', '花园'] },
        {
          kind: K.NewWord,
          word: '面粉',
          example: say(
            ['做', '饺子', '要', '用', '面粉', '。'],
            'You need flour to make dumplings.',
            'Membuat pangsit perlu tepung terigu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '粉',
          example: say(
            ['把', '咖啡', '粉', '放', '进', '杯子', '里', '。'],
            'Put the coffee powder in the cup.',
            'Masukkan bubuk kopi ke dalam cangkir.',
          ),
        },
        {
          kind: K.NewWord,
          word: '香肠',
          example: say(
            ['这', '种', '香肠', '是', '用', '鸡', '做', '的', '。'],
            'This sausage is made from chicken.',
            'Sosis ini dibuat dari ayam.',
          ),
        },
        {
          kind: K.NewWord,
          word: '夹',
          example: say(
            ['他', '用', '筷子', '给', '我', '夹', '了', '一', '块', '鸡', '。'],
            'He picked up a piece of chicken for me with his chopsticks.',
            'Dia mengambilkanku sepotong ayam dengan sumpit.',
          ),
        },
        {
          kind: K.NewWord,
          word: '泡',
          example: say(
            ['她', '给', '客人', '泡', '了', '一', '杯', '茶', '。'],
            'She made the guest a cup of tea.',
            'Dia menyeduhkan secangkir teh untuk tamu.',
          ),
          collocations: [say(['泡', '茶'], 'make tea', 'menyeduh teh')],
        },
        {
          kind: K.NewWord,
          word: '料',
          example: say(
            ['这个', '菜', '的', '料', '放', '得', '不够', '，', '味道', '有点儿', '淡', '。'],
            'Not enough seasoning went into this dish; it’s a bit bland.',
            'Bumbu masakan ini kurang, rasanya agak hambar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '粒',
          example: say(
            ['碗', '里', '还', '有', '几', '粒', '米', '。'],
            'There are still a few grains of rice in the bowl.',
            'Di mangkuk masih ada beberapa butir nasi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '盘_pan6',
          example: say(
            [
              '超市',
              '每',
              '个',
              '月',
              '都',
              '要',
              '盘_pan6',
              '一',
              '次',
              '货',
              '，',
              '看',
              '看',
              '有',
              '没有',
              '过期',
              '的',
              '食品',
              '。',
            ],
            'The supermarket takes stock every month to check for expired food.',
            'Supermarket menghitung stok setiap bulan untuk memeriksa makanan kedaluwarsa.',
          ),
          collocations: [say(['盘_pan6', '货'], 'take stock', 'menghitung stok')],
        },
        { kind: K.Listen, word: '辣椒', options: ['辣椒', '垃圾', '那些'] },
        {
          kind: K.Collocate,
          pairs: [
            ['泡', '茶'],
            ['夹', '菜'],
            ['放', '醋'],
            ['盘_pan6', '货'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '用', '花生', '做', '了', '一', '种', '酱', '。'],
            'She made a sauce from peanuts.',
            'Dia membuat saus dari kacang tanah.',
          ),
          distractors: ['面粉', '粒'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['炒', '菜', '的', '时候', '放', '一点儿', '酱油', '。'],
            'Add a little soy sauce when stir-frying.',
            'Tambahkan sedikit kecap asin saat menumis.',
          ),
          distractors: ['料', '香肠'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['您', '喝', '茶', '吗', '？', '我', '给', '您', '泡', '一', '杯', '。'],
            'Would you like tea? I’ll make you a cup.',
            'Mau teh? Saya seduhkan secangkir.',
          ),
          options: [
            say(['我', '不', '吃', '辣椒', '。'], 'I don’t eat chilli.', 'Saya tidak makan cabai.'),
            say(['面粉', '在', '厨房', '。'], 'The flour is in the kitchen.', 'Tepungnya di dapur.'),
            say(['好', '的', '，', '谢谢', '！'], 'Yes, thank you!', 'Baik, terima kasih!'),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['醋', '面粉', '粉', '香肠'] },
      ],
    },
    {
      id: 'hsk6-u6-l5',
      title: { en: 'Reading: one minute with the packet', id: 'Membaca: satu menit membaca kemasan' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: LABEL },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔六级 425〕 除……外: except, apart from', id: '〔六级 425〕 除……外: kecuali, selain' },
            pattern: '除 + 名词 / 情况 +（以）外，……',
            rule: {
              en: '除……外 is the formal, written form of 除了……以外. It names what is left out (except) or what is already counted (besides). It is common in notices, rules and labels.',
              id: '除……外 adalah bentuk formal tertulis dari 除了……以外. Ia menyebut apa yang dikecualikan (kecuali) atau yang sudah dihitung (selain). Sering dipakai di pengumuman, aturan dan label.',
            },
            examples: [
              say(
                [
                  '除',
                  '包装',
                  '上',
                  '有',
                  '特殊',
                  '要求',
                  '外',
                  '，',
                  '打开',
                  '的',
                  '食品',
                  '最好',
                  '在',
                  '三',
                  '天',
                  '内',
                  '吃',
                  '完',
                  '。',
                ],
                'Unless the packet says otherwise, opened food is best eaten within three days.',
                'Kecuali ada keterangan khusus, makanan yang dibuka sebaiknya dihabiskan dalam tiga hari.',
              ),
              say(
                ['除', '周末', '外', '，', '这', '家', '超市', '每', '天', '早上', '八', '点', '开', '门', '。'],
                'Except at weekends, this supermarket opens at eight every morning.',
                'Kecuali akhir pekan, supermarket ini buka jam delapan setiap pagi.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔六级 424〕 因: because of (formal)', id: '〔六级 424〕 因: karena (formal)' },
            pattern: '因 + 原因，结果 / 因 + 原因 + 而 + 结果',
            rule: {
              en: '因 is the formal, written form of 因为. It comes before a short reason, often a noun phrase: 因天气原因 “because of the weather”. You will see it on notices and in news.',
              id: '因 adalah bentuk formal tertulis dari 因为. Diletakkan sebelum alasan singkat, sering frasa benda: 因天气原因 “karena cuaca”. Sering muncul di pengumuman dan berita.',
            },
            examples: [
              say(
                ['因', '天气', '原因', '，', '今天', '的', '活动', '延期', '了', '。'],
                'Because of the weather, today’s event has been postponed.',
                'Karena cuaca, acara hari ini ditunda.',
              ),
              say(
                [
                  '其次',
                  '要',
                  '看',
                  '保质期',
                  '，',
                  '因',
                  '保存',
                  '方法',
                  '不同',
                  '，',
                  '保质期',
                  '也',
                  '不',
                  '一样',
                  '。',
                ],
                'Next, check the shelf life; it differs because storage methods differ.',
                'Kedua, lihat masa simpan; karena cara penyimpanan berbeda, masa simpannya juga berbeda.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: LABEL,
          question: {
            prompt: say(
              ['作者', '认为', '原料', '怎么样', '最好', '？'],
              'What kind of ingredient list does the writer think is best?',
              'Menurut penulis, bahan baku seperti apa yang terbaik?',
            ),
            options: [
              say(['越', '多', '越', '好'], 'The more the better', 'Makin banyak makin baik'),
              say(['越', '简单', '越', '好'], 'The simpler the better', 'Makin sederhana makin baik'),
              say(['越', '贵', '越', '好'], 'The pricier the better', 'Makin mahal makin baik'),
              say(['添加', '了', '糖', '最好'], 'Best with added sugar', 'Paling baik dengan tambahan gula'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: LABEL,
          question: {
            prompt: say(
              ['为什么', '保质期', '不', '一样', '？'],
              'Why do shelf lives differ?',
              'Mengapa masa simpan berbeda-beda?',
            ),
            options: [
              say(['因为', '产地', '不同'], 'Because places of origin differ', 'Karena daerah asal berbeda'),
              say(['因为', '价格', '不同'], 'Because prices differ', 'Karena harga berbeda'),
              say(
                ['因为', '保存', '方法', '不同'],
                'Because storage methods differ',
                'Karena cara penyimpanan berbeda',
              ),
              say(['因为', '广告', '不同'], 'Because adverts differ', 'Karena iklan berbeda'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: LABEL,
          question: {
            prompt: say(
              ['打开', '的', '食品', '最好', '什么', '时候', '吃', '完', '？'],
              'When should opened food be finished?',
              'Kapan sebaiknya makanan yang dibuka dihabiskan?',
            ),
            options: [
              say(['一', '天', '内'], 'Within a day', 'Dalam sehari'),
              say(['一', '个', '星期', '内'], 'Within a week', 'Dalam seminggu'),
              say(['一', '个', '月', '内'], 'Within a month', 'Dalam sebulan'),
              say(['三', '天', '内'], 'Within three days', 'Dalam tiga hari'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: LABEL,
          question: {
            prompt: say(
              ['关于', '有机', '食品', '，', '作者', '是', '什么', '意思', '？'],
              'What does the writer say about organic food?',
              'Apa kata penulis tentang makanan organik?',
            ),
            options: [
              say(
                ['功效', '不', '一定', '像', '广告', '说', '的', '那么', '大'],
                'Its benefits may not be as big as adverts claim',
                'Khasiatnya belum tentu sebesar kata iklan',
              ),
              say(['价格', '很', '便宜'], 'It’s cheap', 'Harganya murah'),
              say(['不用', '看', '保质期'], 'You needn’t check its shelf life', 'Tidak perlu melihat masa simpannya'),
              say(['里面', '没有', '细菌'], 'It has no bacteria', 'Tidak ada bakterinya'),
            ],
            answer: 0,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['有的', '食品', '添加', '了', '很', '多', '糖', '，', '常', '吃', '容易', '引起', '肥胖', '。'],
              'Some foods have lots of added sugar, which can lead to obesity.',
              'Sebagian makanan diberi banyak gula, yang bisa menyebabkan obesitas.',
            ),
            say(
              ['打开', '的', '牛奶', '要', '放', '进', '冰箱', '，', '不然', '很', '快', '就', '会', '变质', '。'],
              'Opened milk must go in the fridge, or it soon goes off.',
              'Susu yang dibuka harus masuk kulkas, kalau tidak cepat basi.',
            ),
          ],
          gaps: [
            { line: 0, index: 2, options: ['添加', '清洗', '品尝', '检测'] },
            { line: 0, index: 12, options: ['肥胖', '食欲', '细菌', '口感'] },
            { line: 1, index: 6, options: ['冰箱', '盘', '罐', '厨房'] },
            { line: 1, index: 13, options: ['变质', '混合', '中毒', '适度'] },
          ],
        },
      ],
    },
    {
      id: 'hsk6-u6-l6',
      title: { en: 'Listening: dinner at Li Ming’s', id: 'Mendengar: makan malam di rumah Li Ming' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: DINNER,
          question: {
            prompt: say(
              ['李明', '做', '的', '鸡', '里', '放', '了', '什么', '？'],
              'What did Li Ming put in the chicken?',
              'Apa yang ditambahkan Li Ming ke ayamnya?',
            ),
            options: [
              say(['醋', '和', '酱油'], 'Vinegar and soy sauce', 'Cuka dan kecap asin'),
              say(['面粉', '和', '水'], 'Flour and water', 'Tepung dan air'),
              say(['糖', '和', '牛奶'], 'Sugar and milk', 'Gula dan susu'),
              say(['花生', '和', '盐'], 'Peanuts and salt', 'Kacang dan garam'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: DINNER,
          question: {
            prompt: say(
              ['李明', '为什么', '专门', '看', '了', '香肠', '的', '原料', '？'],
              'Why did Li Ming check the sausage ingredients?',
              'Mengapa Li Ming memeriksa bahan sosisnya?',
            ),
            options: [
              say(['他', '怕', '香肠', '太', '辣'], 'He feared it was too spicy', 'Takut terlalu pedas'),
              say(
                ['他', '想', '让', '丽娜', '放心', '吃'],
                'He wanted Rina to eat without worry',
                'Dia ingin Rina makan dengan tenang',
              ),
              say(['香肠', '已经', '变质', '了'], 'The sausage had gone off', 'Sosisnya sudah basi'),
              say(
                ['他', '想', '学', '做', '香肠'],
                'He wants to learn to make sausages',
                'Dia ingin belajar membuat sosis',
              ),
            ],
            answer: 1,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: DINNER,
          question: {
            prompt: say(
              ['丽娜', '下', '次', '要', '做', '什么', '？'],
              'What will Rina do next time?',
              'Apa yang akan dilakukan Rina lain kali?',
            ),
            options: [
              say(['请', '李明', '去', '饭馆'], 'Take Li Ming to a restaurant', 'Mengajak Li Ming ke restoran'),
              say(['买', '很', '多', '辣椒'], 'Buy lots of chilli', 'Membeli banyak cabai'),
              say(['用', '花生', '做', '一', '个', '酱'], 'Make a peanut sauce', 'Membuat saus kacang'),
              say(['做', '饺子'], 'Make dumplings', 'Membuat pangsit'),
            ],
            answer: 2,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['李明', '请', '丽娜', '吃', '家常', '菜', '。'],
              'Li Ming cooks Rina a home-style meal.',
              'Li Ming memasakkan Rina masakan rumahan.',
            ),
            say(
              ['丽娜', '品尝', '了', '用', '醋', '和', '酱油', '做', '的', '鸡', '。'],
              'Rina tries the chicken with vinegar and soy sauce.',
              'Rina mencicipi ayam dengan cuka dan kecap asin.',
            ),
            say(
              ['李明', '说', '香肠', '的', '原料', '是', '鸡', '。'],
              'Li Ming says the sausage is made from chicken.',
              'Li Ming bilang sosisnya dari ayam.',
            ),
            say(
              ['丽娜', '说', '印度尼西亚', '人', '很', '能', '吃', '辣', '。'],
              'Rina says Indonesians love spicy food.',
              'Rina bilang orang Indonesia kuat makan pedas.',
            ),
            say(
              ['丽娜', '答应', '下', '次', '做', '一', '个', '印度尼西亚', '菜', '。'],
              'Rina promises to cook an Indonesian dish next time.',
              'Rina berjanji lain kali memasak masakan Indonesia.',
            ),
          ],
          hint: { en: 'Put the dinner in order.', id: 'Urutkan makan malamnya.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['味道', '很', '可口', '，', '我', '一下', '子', '就', '有', '食欲', '了', '。'],
            'It’s delicious; it gives me an appetite straight away.',
            'Enak sekali, aku langsung berselera.',
          ),
        },
      ],
    },
    {
      id: 'hsk6-u6-l7',
      title: { en: 'Writing: a dish from home', id: 'Menulis: masakan dari kampung halaman' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['买', '食品', '的', '时候', '，', '要', '先', '看', '包装', '。'],
              'When buying food, read the packet first.',
              'Saat membeli makanan, baca kemasannya dulu.',
            ),
            say(
              ['首先', '看', '原料', '，', '看', '看', '添加', '了', '什么', '。'],
              'First check the ingredients and what was added.',
              'Pertama lihat bahan bakunya, apa saja yang ditambahkan.',
            ),
            say(
              ['然后', '看', '保质期', '和', '保存', '方法', '。'],
              'Then check the shelf life and how to store it.',
              'Lalu lihat masa simpan dan cara penyimpanannya.',
            ),
            say(
              ['有的', '食品', '要', '放', '进', '冰箱', '，', '有的', '可以', '常温', '保存', '。'],
              'Some food must be refrigerated; some keeps at room temperature.',
              'Sebagian makanan harus masuk kulkas, sebagian tahan di suhu ruang.',
            ),
            say(
              ['回', '家', '以后', '，', '蔬菜', '和', '水果', '要', '清洗', '干净', '。'],
              'At home, wash vegetables and fruit clean.',
              'Di rumah, sayur dan buah harus dicuci bersih.',
            ),
            say(
              ['这样', '，', '我们', '就', '能', '吃', '得', '更', '安全', '。'],
              'That way we can eat more safely.',
              'Dengan begitu, kita bisa makan lebih aman.',
            ),
          ],
          removed: [2, 4],
          extra: [
            say(
              ['这', '家', '超市', '晚上', '十', '点', '关', '门', '。'],
              'This supermarket closes at ten at night.',
              'Supermarket ini tutup jam sepuluh malam.',
            ),
          ],
        },
        { kind: K.Retell, passage: MILK, keywords: ['罐', '气味', '变质', '细菌', '中毒'] },
        {
          kind: K.Compose,
          word: '清淡',
          model: say(
            ['天气', '热', '的', '时候', '，', '我', '喜欢', '吃', '清淡', '的', '菜', '。'],
            'In hot weather I like light dishes.',
            'Saat cuaca panas, aku suka masakan yang ringan.',
          ),
          minChars: 10,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Introduce a home-style dish from your country: what goes into it, how it tastes, and what to watch out for so it is safe and healthy. Write at least 150 characters.',
            id: 'Perkenalkan satu masakan rumahan dari negaramu: bahannya apa, rasanya bagaimana, dan apa yang harus diperhatikan agar aman dan sehat. Tulis minimal 150 karakter.',
          },
          minChars: 150,
          targets: ['家常', '原料', '口感'],
          checklist: [
            { en: 'I named the dish and its main ingredients.', id: 'Aku menyebut nama masakan dan bahan utamanya.' },
            { en: 'I described its taste or texture.', id: 'Aku menjelaskan rasa atau teksturnya.' },
            {
              en: 'I gave one food-safety or health tip.',
              id: 'Aku memberi satu tips keamanan pangan atau kesehatan.',
            },
            { en: 'I used 除……外 or 因.', id: 'Aku memakai 除……外 atau 因.' },
          ],
          model: [
            say(
              [
                '我',
                '想',
                '介绍',
                '一',
                '个',
                '印度尼西亚',
                '的',
                '家常',
                '菜',
                '，',
                '在',
                '印度尼西亚',
                '几乎',
                '每',
                '个人',
                '都',
                '吃',
                '过_guo',
                '。',
              ],
              'I’d like to introduce an Indonesian home dish called gado-gado.',
              'Aku ingin memperkenalkan masakan rumahan Indonesia bernama gado-gado.',
            ),
            say(
              [
                '它',
                '的',
                '原料',
                '很',
                '简单',
                '，',
                '有',
                '各种',
                '蔬菜',
                '，',
                '鸡蛋',
                '和',
                '豆腐',
                '，',
                '最',
                '重要',
                '的',
                '是',
                '花生',
                '酱',
                '。',
              ],
              'Its ingredients are simple: all kinds of vegetables, egg and tofu, and above all peanut sauce.',
              'Bahannya sederhana: berbagai sayuran, telur dan tahu, dan yang paling penting saus kacang.',
            ),
            say(
              ['蔬菜', '要', '先', '清洗', '干净', '，', '再', '用', '热', '水', '煮', '一下', '。'],
              'Wash the vegetables clean first, then boil them briefly.',
              'Sayuran dicuci bersih dulu, lalu direbus sebentar.',
            ),
            say(
              [
                '花生',
                '酱',
                '又',
                '香',
                '又',
                '甜',
                '，',
                '还',
                '有',
                '一点儿',
                '辣',
                '，',
                '口感',
                '非常',
                '好',
                '。',
              ],
              'The peanut sauce is fragrant and sweet with a bit of heat, and it feels great in the mouth.',
              'Saus kacangnya harum, manis dan sedikit pedas, teksturnya sangat enak.',
            ),
            say(
              [
                '不过',
                '，',
                '有的',
                '人',
                '吃',
                '了',
                '花生',
                '会',
                '不',
                '舒服',
                '，',
                '做饭',
                '以前',
                '最好',
                '问',
                '一',
                '问',
                '客人',
                '。',
              ],
              'But some people react badly to peanuts, so it’s best to ask guests before cooking.',
              'Tapi sebagian orang tidak cocok dengan kacang, sebaiknya tanya tamu sebelum memasak.',
            ),
            say(
              ['另外', '，', '花生', '酱', '里', '的', '糖', '不宜', '放', '得', '太', '多', '。'],
              'Also, don’t put too much sugar in the peanut sauce.',
              'Selain itu, gula di saus kacang sebaiknya tidak terlalu banyak.',
            ),
            say(
              [
                '因',
                '天气',
                '很',
                '热',
                '，',
                '做',
                '好',
                '的',
                '菜',
                '也',
                '不宜',
                '放',
                '太',
                '久',
                '，',
                '最好',
                '在',
                '一',
                '天',
                '内',
                '吃',
                '完',
                '。',
              ],
              'Because it’s hot, the finished dish shouldn’t sit too long; eat it the same day.',
              'Karena cuaca panas, masakan yang sudah jadi sebaiknya tidak disimpan lama, habiskan hari itu juga.',
            ),
            say(
              [
                '除',
                '花生',
                '酱',
                '外',
                '，',
                '这个',
                '菜',
                '的',
                '料',
                '都',
                '很',
                '健康',
                '，',
                '我',
                '很',
                '喜欢',
                '。',
              ],
              'Apart from the sauce, everything in it is healthy. I love it.',
              'Selain saus kacang, semua bahannya sehat. Aku sangat suka.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk6-u6-l8',
      title: { en: 'Review: safe food, good food', id: 'Ulasan: makanan aman, makanan enak' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '变质', options: ['变质', '检验', '品尝'] },
        { kind: K.Listen, word: '细菌', options: ['细菌', '喜欢', '洗澡'] },
        {
          kind: K.Collocate,
          pairs: [
            ['检验', '合格'],
            ['食物', '中毒'],
            ['家常', '菜'],
            ['清洗', '蔬菜'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['食欲', '胃口'],
          note: {
            en: '食欲 is the formal word for the desire to eat (有食欲, 没有食欲). 胃口 is everyday speech and also means liking or taste (胃口很好, 不合胃口).',
            id: '食欲 adalah kata formal untuk nafsu makan (有食欲, 没有食欲). 胃口 lebih lisan dan juga berarti selera (胃口很好, 不合胃口).',
          },
          sentence: say(
            ['看', '到', '这些', '菜', '，', '我', '一下', '子', '有', '了', '食欲', '。'],
            'Seeing these dishes, I suddenly had an appetite.',
            'Melihat masakan ini, aku langsung berselera.',
          ),
        },
        {
          kind: K.Compose,
          word: '适度',
          model: say(
            ['吃', '甜', '的', '东西', '一定', '要', '适度', '。'],
            'Sweet things must be eaten in moderation.',
            'Makan yang manis harus secukupnya.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['除', '周末', '外', '，', '食堂', '每', '天', '都', '开', '门', '。'],
            'Except at weekends, the canteen is open every day.',
            'Kecuali akhir pekan, kantin buka setiap hari.',
          ),
          distractors: ['因', '纯'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这个', '苹果', '有点儿', '烂', '了', '，', '还', '能', '吃', '吗', '？'],
            'This apple is a bit rotten. Can I still eat it?',
            'Apel ini agak busuk. Masih bisa dimakan?',
          ),
          options: [
            say(
              ['最好', '别', '吃', '了', '，', '里面', '可能', '有', '细菌', '。'],
              'Better not; it may have bacteria.',
              'Sebaiknya jangan, mungkin ada bakterinya.',
            ),
            say(['苹果', '的', '产地', '是', '中国', '。'], 'The apple is from China.', 'Apelnya dari Tiongkok.'),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like tea.', 'Aku suka teh.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['监督', '肥胖', '味觉', '酱'] },
        { kind: K.Listen, word: '香肠', options: ['香肠', '想象', '商场'] },
        { kind: K.Match, words: ['毫升', '罐', '粒', '夹'] },
      ],
    },
  ],
};
