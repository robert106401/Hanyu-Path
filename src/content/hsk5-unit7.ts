import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** SCARF is the text "A scarf online: description and reviews". */
const SCARF: Passage = {
  title: { en: 'A scarf online: description and reviews', id: 'Syal di toko daring: deskripsi dan ulasan' },
  lines: [
    {
      sentence: say(
        [
          '商品',
          '说明',
          '，',
          '这',
          '条',
          '围巾',
          '又',
          '薄',
          '又',
          '舒服',
          '，',
          '样式',
          '简单',
          '，',
          '适合',
          '各种',
          '打扮',
          '。',
        ],
        'Product description: this scarf is thin and comfortable, with a simple style that goes with any outfit.',
        'Deskripsi produk: syal ini tipis dan nyaman, modelnya sederhana, cocok untuk berbagai gaya.',
      ),
    },
    {
      sentence: say(
        [
          '本',
          '店',
          '出售',
          '的',
          '围巾',
          '都',
          '是',
          '高档',
          '的',
          '，',
          '有',
          '六',
          '种',
          '样式',
          '可以',
          '挑选',
          '。',
        ],
        'All the scarves sold here are high quality, with six styles to choose from.',
        'Semua syal yang dijual di toko ini berkualitas tinggi, ada enam model untuk dipilih.',
      ),
    },
    {
      sentence: say(
        [
          '现在',
          '买',
          '有',
          '优惠',
          '，',
          '比',
          '平时',
          '便宜',
          '三',
          '十',
          '块',
          '，',
          '满',
          '一',
          '百',
          '块',
          '不用',
          '付',
          '运费',
          '。',
        ],
        'There is an offer now: thirty less than usual, and free delivery on orders over one hundred.',
        'Sekarang ada promo, tiga puluh lebih murah dari biasanya, belanja di atas seratus gratis ongkos kirim.',
      ),
    },
    {
      sentence: say(
        ['买', '一', '条', '还', '赠送', '一', '双', '手套', '，', '扫', '二维码', '就', '可以', '买', '。'],
        'Buy one and get a free pair of gloves; scan the QR code to buy.',
        'Beli satu gratis sepasang sarung tangan; pindai kode QR untuk membeli.',
      ),
    },
    {
      sentence: say(
        ['一般', '三', '天', '以内', '配送', '到', '家', '，', '不', '满意', '七', '天', '内', '可以', '退', '。'],
        'It is usually delivered within three days; if you are unhappy you can return it within seven days.',
        'Biasanya dikirim dalam tiga hari; jika tidak puas bisa dikembalikan dalam tujuh hari.',
      ),
    },
    {
      sentence: say(
        [
          '第',
          '一',
          '位',
          '买',
          '家',
          '说',
          '，',
          '围巾',
          '的确',
          '很',
          '舒服',
          '，',
          '样式',
          '也',
          '好看',
          '，',
          '给',
          '好评',
          '！',
        ],
        'Buyer 1: the scarf really is comfortable and looks good. Five stars!',
        'Pembeli 1: syalnya memang nyaman dan modelnya bagus. Kasih bintang lima!',
      ),
    },
    {
      sentence: say(
        [
          '第',
          '二',
          '位',
          '买',
          '家',
          '说',
          '，',
          '我',
          '昨天',
          '下午',
          '买',
          '的',
          '，',
          '今天',
          '上午',
          '居然',
          '就',
          '到',
          '了',
          '。',
        ],
        'Buyer 2: I ordered yesterday afternoon and, amazingly, it arrived this morning.',
        'Pembeli 2: aku pesan kemarin sore, ternyata pagi ini sudah sampai.',
      ),
    },
    {
      sentence: say(
        [
          '第',
          '三',
          '位',
          '买',
          '家',
          '说',
          '，',
          '颜色',
          '跟',
          '照片',
          '上',
          '的',
          '不',
          '一样',
          '，',
          '我',
          '根本',
          '不',
          '喜欢',
          '。',
        ],
        "Buyer 3: the colour isn't the same as in the photo. I don't like it at all.",
        'Pembeli 3: warnanya tidak sama dengan di foto. Aku sama sekali tidak suka.',
      ),
    },
    {
      sentence: say(
        ['店', '家', '回复', '，', '真', '抱歉', '，', '您', '可以', '退', '，', '运费', '由', '我们', '出', '。'],
        "Shop reply: we're very sorry. You can return it and we'll pay the delivery.",
        'Balasan toko: mohon maaf. Anda bisa mengembalikannya, ongkos kirim kami tanggung.',
      ),
    },
    {
      sentence: say(
        [
          '第',
          '四',
          '位',
          '买',
          '家',
          '说',
          '，',
          '反正',
          '有',
          '优惠',
          '，',
          '不',
          '买',
          '白',
          '不',
          '买',
          '，',
          '我',
          '买',
          '了',
          '三',
          '条',
          '。',
        ],
        "Buyer 4: there's a discount anyway, so it'd be silly not to buy. I bought three.",
        'Pembeli 4: lagian lagi diskon, sayang kalau tidak beli. Aku beli tiga.',
      ),
    },
    {
      sentence: say(
        [
          '第',
          '五',
          '位',
          '买',
          '家',
          '说',
          '，',
          '送',
          '给',
          '妈妈',
          '的',
          '，',
          '大小',
          '刚好',
          '，',
          '她',
          '非常',
          '满意',
          '。',
        ],
        'Buyer 5: a gift for my mum. The size is just right and she is very happy.',
        'Pembeli 5: hadiah untuk ibu. Ukurannya pas dan dia sangat puas.',
      ),
    },
  ],
};

/** SALE is the text "Talking about a big sale". */
const SALE: Passage = {
  title: { en: 'Talking about a big sale', id: 'Membicarakan diskon besar' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '你', '在', '看', '什么', '？', '这么', '认真', '。'],
        'Rina, what are you looking at so closely?',
        'Rina, kamu lihat apa, serius sekali?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['网上', '在', '打折', '，', '很', '多', '东西', '都', '便宜', '了', '一半', '。'],
        "There's an online sale, lots of things are half price.",
        'Ada diskon daring, banyak barang jadi setengah harga.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '你',
          '又',
          '要',
          '买',
          '衣服',
          '吗',
          '？',
          '上',
          '个',
          '月',
          '你',
          '刚',
          '买',
          '了',
          '一',
          '条',
          '牛仔裤',
          '。',
        ],
        'Are you buying clothes again? You just bought jeans last month.',
        'Mau beli baju lagi? Bulan lalu kamu baru beli celana jins.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['这', '次', '买', '的', '是', '日用品', '，', '都', '是', '生活', '必需', '的', '。'],
        "This time it's daily necessities, all things I need.",
        'Kali ini kebutuhan sehari-hari, semuanya barang yang diperlukan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['打折', '的', '时候', '，', '大家', '都', '在', '抢', '，', '你', '可', '别', '花', '太', '多', '钱', '。'],
        "When there's a sale everyone grabs things. Don't spend too much.",
        'Saat diskon semua orang berebut. Jangan terlalu banyak belanja.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['放心', '，', '我', '总共', '只_zhi', '花', '了', '两', '百', '块', '。'],
        "Don't worry, I only spent two hundred in total.",
        'Tenang, totalnya aku cuma menghabiskan dua ratus.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '那',
          '还',
          '不错',
          '。',
          '现在',
          '东西',
          '都',
          '在',
          '涨价',
          '，',
          '能',
          '节省',
          '一点儿',
          '是',
          '一点儿',
          '。',
        ],
        "Not bad. Everything's getting more expensive; every bit you save helps.",
        'Lumayan. Sekarang semua barang naik harga, hemat sedikit pun berguna.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '对',
          '啊',
          '，',
          '我',
          '还',
          '给',
          '你',
          '挑',
          '了',
          '一',
          '条',
          '领带',
          '，',
          '就',
          '当',
          '生日',
          '礼物',
          '吧',
          '。',
        ],
        'Right. I also picked out a tie for you, as a birthday present.',
        'Iya, aku juga memilihkan dasi untukmu, anggap saja hadiah ulang tahun.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['真', '的', '吗', '？', '太', '谢谢', '你', '了', '！'],
        'Really? Thank you so much!',
        'Sungguh? Terima kasih banyak!',
      ),
    },
  ],
};

/** SHOPPING is the text "Rina\". */
const SHOPPING: Passage = {
  title: { en: "Rina's first sale", id: 'Belanja diskon pertama Rina' },
  lines: [
    {
      sentence: say(
        ['上', '个', '周末', '，', '网上', '的', '东西', '都', '在', '打折', '。'],
        'Last weekend everything online was on sale.',
        'Akhir pekan lalu semua barang daring sedang diskon.',
      ),
    },
    {
      sentence: say(
        ['丽娜', '想', '买', '一些', '日用品', '，', '也', '想', '给', '李明', '挑', '一', '个', '礼物', '。'],
        'Rina wanted some daily necessities and a present for Li Ming.',
        'Rina ingin membeli kebutuhan sehari-hari dan memilih hadiah untuk Li Ming.',
      ),
    },
    {
      sentence: say(
        ['她', '看', '了', '很', '久', '，', '最后', '挑选', '了', '一', '条', '领带', '。'],
        'She looked for a long time and finally chose a tie.',
        'Dia melihat lama, akhirnya memilih dasi.',
      ),
    },
    {
      sentence: say(
        ['买', '领带', '还', '赠送', '一', '双', '手套', '，', '她', '觉得', '不', '买', '白', '不', '买', '。'],
        'The tie came with a free pair of gloves, so she felt it would be silly not to buy.',
        'Beli dasi gratis sepasang sarung tangan, dia merasa sayang kalau tidak beli.',
      ),
    },
    {
      sentence: say(
        ['东西', '第', '二', '天', '就', '配送', '到', '了', '，', '她', '非常', '满意', '。'],
        'Everything was delivered the next day, and she was very pleased.',
        'Barangnya diantar keesokan harinya, dan dia sangat puas.',
      ),
    },
  ],
};

/**
 * HSK5_UNIT7 is about shopping: clothes, online sales, daily necessities and rising
 * prices. The main text is a product page with buyer reviews; it uses 2025 levels
 * 1–4, HSK 5 units 1–6 and this unit's level-5 words only.
 * Grammar: 〔五级 378〕 不X白不X and 〔五级 350〕 modal adverbs 的确、居然、根本、反正、刚好、白. All text is original.
 */
export const HSK5_UNIT7: Unit = {
  id: 'hsk5-u7',
  level: 5,
  title: { en: 'Shopping', id: 'Belanja' },
  scene: {
    en: 'Rina shops online during a big sale and reads product reviews',
    id: 'Rina belanja daring saat diskon besar dan membaca ulasan produk',
  },
  goal: {
    en: 'I can talk about style, shop online in a sale and judge whether something is worth buying from reviews.',
    id: 'Saya bisa membicarakan gaya, belanja online saat diskon, dan menilai apakah barang layak dibeli dari ulasan.',
  },
  emblem: '优惠',
  lessons: [
    {
      id: 'hsk5-u7-l1',
      title: { en: 'Clothes and style', id: 'Pakaian dan gaya' },
      teaches: ['打扮', '西装', '领带', '牛仔裤', '围巾', '手套', '口袋', '样式', '紧', '高档', '挑', '挑选'],
      exercises: [
        {
          kind: K.NewWord,
          word: '打扮',
          example: say(
            ['她', '今天', '打扮', '得', '很', '漂亮', '。'],
            'She is dressed up beautifully today.',
            'Hari ini dia berdandan cantik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '西装',
          example: say(
            ['去', '公司', '开会', '要', '穿', '西装', '。'],
            'You wear a suit to meetings at the company.',
            'Rapat di kantor harus memakai jas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '领带',
          example: say(['他', '的', '领带', '是', '蓝', '的', '。'], 'His tie is blue.', 'Dasinya biru.'),
        },
        { kind: K.ChooseMeaning, word: '领带', options: ['帽子', '裙子', '领带'] },
        {
          kind: K.NewWord,
          word: '牛仔裤',
          example: say(
            ['周末', '她', '喜欢', '穿', '牛仔裤', '。'],
            'She likes wearing jeans at the weekend.',
            'Di akhir pekan dia suka memakai celana jins.',
          ),
        },
        {
          kind: K.NewWord,
          word: '围巾',
          example: say(
            ['北京', '的', '冬天', '很', '冷', '，', '要', '戴', '围巾', '。'],
            'Winters in Beijing are cold; you need a scarf.',
            'Musim dingin di Beijing sangat dingin, perlu memakai syal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '手套',
          example: say(
            ['我', '给', '妈妈', '买', '了', '一', '双', '手套', '。'],
            'I bought Mum a pair of gloves.',
            'Aku membelikan ibu sepasang sarung tangan.',
          ),
        },
        { kind: K.Listen, word: '围巾', options: ['围巾', '危险', '为什么'] },
        {
          kind: K.NewWord,
          word: '口袋',
          example: say(
            ['手机', '放', '在', '口袋', '里', '了', '。'],
            'The phone is in my pocket.',
            'Ponselnya ada di saku.',
          ),
        },
        {
          kind: K.NewWord,
          word: '样式',
          example: say(
            ['这', '件', '衣服', '的', '样式', '很', '新', '。'],
            'This garment has a new style.',
            'Model baju ini baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '紧',
          example: say(
            ['这', '条', '牛仔裤', '太', '紧', '了', '。'],
            'These jeans are too tight.',
            'Celana jins ini terlalu ketat.',
          ),
        },
        { kind: K.ChooseMeaning, word: '紧', options: ['旧', '紧', '短'] },
        {
          kind: K.NewWord,
          word: '高档',
          example: say(
            ['这', '家', '店', '卖', '的', '都', '是', '高档', '西装', '。'],
            'This shop sells only high-end suits.',
            'Toko ini hanya menjual jas kelas atas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '挑',
          example: say(
            ['你', '帮', '我', '挑', '一', '条', '围巾', '吧', '。'],
            'Help me pick a scarf.',
            'Tolong pilihkan syal untukku.',
          ),
        },
        {
          kind: K.NewWord,
          word: '挑选',
          example: say(
            ['她', '在', '网上', '挑选', '了', '很', '久', '。'],
            'She spent a long time choosing online.',
            'Dia lama memilih di internet.',
          ),
        },
        { kind: K.Listen, word: '手套', options: ['收到', '首都', '手套'] },
        {
          kind: K.Contrast,
          words: ['挑', '选'],
          note: {
            en: '挑 and 选 both mean "to choose". 挑 is spoken and suggests picking out the best one from many (挑一条围巾). 挑选 is a little more formal and careful.',
            id: '挑 dan 选 sama-sama berarti "memilih". 挑 lebih lisan dan berarti memilih yang terbaik dari banyak barang (挑一条围巾). 挑选 sedikit lebih formal dan teliti.',
          },
          sentence: say(
            ['妈妈', '在', '超市', '里', '挑', '水果', '。'],
            'Mum is picking out fruit at the supermarket.',
            'Ibu sedang memilih buah di supermarket.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '条', '牛仔裤', '有点儿', '紧', '。'],
            'These jeans are a bit tight.',
            'Celana jins ini agak ketat.',
          ),
          distractors: ['高档', '样式'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '帮', '你', '挑选', '一', '条', '领带', '吧', '。'],
            'Let me help you choose a tie.',
            'Biar kubantu memilih dasi.',
          ),
          distractors: ['围巾', '打扮'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['明天', '的', '会', '，', '我', '穿', '什么', '好', '？'],
            'What should I wear to tomorrow’s meeting?',
            'Besok rapat, sebaiknya aku pakai apa?',
          ),
          options: [
            say(['这个', '口袋', '很', '大', '。'], 'This pocket is big.', 'Saku ini besar.'),
            say(
              ['穿', '西装', '吧', '，', '再', '戴', '一', '条', '领带', '。'],
              'Wear a suit and a tie.',
              'Pakai jas saja, ditambah dasi.',
            ),
            say(
              ['我', '明天', '不', '去', '公司', '。'],
              "I'm not going to the office tomorrow.",
              'Besok aku tidak ke kantor.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['打扮', '西装', '口袋', '挑'] },
      ],
    },
    {
      id: 'hsk5-u7-l2',
      title: { en: 'Shopping online', id: 'Belanja daring' },
      teaches: ['二维码', '配送', '运费', '优惠', '折扣', '赠', '赠送', '抢', '好评', '出售', '总共', '退'],
      exercises: [
        {
          kind: K.NewWord,
          word: '二维码',
          example: say(
            ['扫', '一下', '二维码', '就', '可以', '付', '钱', '。'],
            'Just scan the QR code to pay.',
            'Cukup pindai kode QR untuk membayar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '配送',
          example: say(
            ['这', '家', '店', '一般', '两', '天', '就', '能', '配送', '到', '家', '。'],
            'This shop usually delivers to your door in two days.',
            'Toko ini biasanya mengantar ke rumah dalam dua hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '运费',
          example: say(
            ['买', '两', '件', '以上', '不用', '付', '运费', '。'],
            'Buy two or more and delivery is free.',
            'Beli dua atau lebih gratis ongkos kirim.',
          ),
        },
        { kind: K.ChooseMeaning, word: '运费', options: ['运费', '机票', '工资'] },
        {
          kind: K.NewWord,
          word: '优惠',
          example: say(
            ['新年', '的', '时候', '，', '很', '多', '商店', '都', '有', '优惠', '。'],
            'At New Year many shops have special offers.',
            'Saat tahun baru banyak toko mengadakan promo.',
          ),
        },
        {
          kind: K.NewWord,
          word: '折扣',
          example: say(
            ['这', '件', '西装', '的', '折扣', '很', '大', '。'],
            'This suit has a big discount.',
            'Jas ini diskonnya besar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '赠',
          example: say(
            ['本', '店', '买', '一', '赠', '一', '。'],
            'Buy one, get one free at this shop.',
            'Di toko ini beli satu gratis satu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '赠送',
          example: say(
            ['买', '围巾', '赠送', '一', '双', '手套', '。'],
            'Buy a scarf and get a pair of gloves free.',
            'Beli syal gratis sepasang sarung tangan.',
          ),
        },
        { kind: K.Listen, word: '赠送', options: ['赠送', '增加', '怎么'] },
        {
          kind: K.NewWord,
          word: '抢',
          example: say(
            ['打折', '的', '时候', '，', '大家', '都', '在', '抢', '。'],
            'During a sale everyone is grabbing things.',
            'Saat diskon semua orang berebut.',
          ),
        },
        {
          kind: K.NewWord,
          word: '好评',
          example: say(
            ['这', '家', '店', '的', '好评', '很', '多', '。'],
            'This shop has lots of good reviews.',
            'Toko ini punya banyak ulasan positif.',
          ),
          collocations: [say(['给', '好评'], 'give a good review', 'memberi ulasan positif')],
        },
        {
          kind: K.NewWord,
          word: '出售',
          example: say(
            ['这', '家', '店', '出售', '各种', '手机', '。'],
            'This shop sells all kinds of phones.',
            'Toko ini menjual berbagai ponsel.',
          ),
        },
        {
          kind: K.NewWord,
          word: '总共',
          example: say(
            ['我', '总共', '花', '了', '三', '百', '块', '。'],
            'I spent three hundred in total.',
            'Totalnya aku menghabiskan tiga ratus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '退',
          example: say(
            ['衣服', '太', '紧', '了', '，', '我', '想', '退', '。'],
            'The clothes are too tight; I want to return them.',
            'Bajunya terlalu ketat, aku ingin mengembalikannya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '退', options: ['退', '抢', '赠'] },
        { kind: K.Listen, word: '好评', options: ['好评', '好处', '号码'] },
        {
          kind: K.Collocate,
          pairs: [
            ['扫', '二维码'],
            ['付', '运费'],
            ['给', '好评'],
            ['打', '折扣'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['现在', '买', '有', '优惠', '，', '还', '不用', '付', '运费', '。'],
            'Buy now for a discount, and no delivery charge.',
            'Beli sekarang ada promo, dan gratis ongkos kirim.',
          ),
          distractors: ['折扣', '抢'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['买', '这', '条', '围巾', '赠送', '一', '双', '手套', '。'],
            'This scarf comes with a free pair of gloves.',
            'Beli syal ini gratis sepasang sarung tangan.',
          ),
          distractors: ['退', '出售'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['这', '件', '衣服', '不', '合适', '，', '能', '退', '吗', '？'],
            "This doesn't fit. Can I return it?",
            'Baju ini tidak pas, bisa dikembalikan?',
          ),
          options: [
            say(
              ['可以', '，', '七', '天', '以内', '都', '能', '退', '。'],
              'Yes, within seven days.',
              'Bisa, dalam tujuh hari.',
            ),
            say(
              ['可以', '，', '我', '很', '喜欢', '这个', '样式', '。'],
              'Yes, I like this style.',
              'Bisa, aku suka model ini.',
            ),
            say(
              ['不', '，', '我', '没有', '二维码', '。'],
              "No, I don't have a QR code.",
              'Tidak, aku tidak punya kode QR.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['配送', '优惠', '总共', '好评'] },
      ],
    },
    {
      id: 'hsk5-u7-l3',
      title: { en: 'Daily needs and prices', id: 'Kebutuhan dan harga' },
      teaches: ['便利店', '日用品', '用品', '必需', '需', '保质期', '过期', '涨', '涨价', '上涨', '消费', '花费'],
      exercises: [
        {
          kind: K.NewWord,
          word: '便利店',
          example: say(
            ['公司', '楼', '下', '有', '一', '家', '便利店', '。'],
            'There is a convenience store below the office.',
            'Di bawah kantor ada minimarket.',
          ),
        },
        {
          kind: K.NewWord,
          word: '日用品',
          example: say(
            ['她', '每', '个', '月', '买', '一', '次', '日用品', '。'],
            'She buys daily necessities once a month.',
            'Dia membeli kebutuhan sehari-hari sebulan sekali.',
          ),
        },
        {
          kind: K.NewWord,
          word: '用品',
          example: say(
            ['这', '家', '店', '卖', '各种', '办公', '用品', '。'],
            'This shop sells all kinds of office supplies.',
            'Toko ini menjual berbagai perlengkapan kantor.',
          ),
        },
        { kind: K.ChooseMeaning, word: '便利店', options: ['银行', '便利店', '饭店'] },
        {
          kind: K.NewWord,
          word: '必需',
          example: say(
            ['手机', '已经', '是', '生活', '必需', '的', '东西', '了', '。'],
            'A phone has become a necessity of life.',
            'Ponsel sudah menjadi barang yang wajib ada.',
          ),
        },
        {
          kind: K.NewWord,
          word: '需',
          example: say(
            ['衣服', '不', '合适', '，', '需', '在', '七', '天', '以内', '退', '。'],
            'If the clothes do not fit, they must be returned within seven days.',
            'Jika baju tidak pas, perlu dikembalikan dalam tujuh hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '保质期',
          example: say(
            ['买', '牛奶', '要', '看', '保质期', '。'],
            'Check the best-before date when buying milk.',
            'Saat membeli susu, lihat masa kedaluwarsanya.',
          ),
        },
        { kind: K.Listen, word: '保质期', options: ['保质期', '包子', '报纸'] },
        {
          kind: K.NewWord,
          word: '过期',
          example: say(
            ['这', '盒', '牛奶', '已经', '过期', '了', '。'],
            'This carton of milk has expired.',
            'Susu sekotak ini sudah kedaluwarsa.',
          ),
        },
        {
          kind: K.NewWord,
          word: '涨',
          example: say(
            ['最近', '大米', '又', '涨', '了', '。'],
            'Rice has gone up again recently.',
            'Harga beras naik lagi akhir-akhir ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '涨价',
          example: say(
            ['听说', '下', '个', '月', '火车', '票', '要', '涨价', '。'],
            'I hear train tickets will go up next month.',
            'Katanya bulan depan tiket kereta naik harga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '上涨',
          example: say(
            ['今年', '的', '租金', '上涨', '了', '很', '多', '。'],
            "This year's rent has risen a lot.",
            'Sewa tahun ini naik banyak.',
          ),
        },
        { kind: K.ChooseMeaning, word: '涨价', options: ['涨价', '打折', '过期'] },
        {
          kind: K.NewWord,
          word: '消费',
          example: say(
            ['年轻', '人', '的', '消费', '越', '来', '越', '多', '。'],
            'Young people are spending more and more.',
            'Konsumsi anak muda makin besar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '花费',
          example: say(
            ['这', '次', '旅行', '花费', '了', '不', '少', '钱', '。'],
            'This trip cost quite a lot of money.',
            'Perjalanan ini menghabiskan cukup banyak uang.',
          ),
        },
        { kind: K.Listen, word: '消费', options: ['笑话', '消费', '小时'] },
        {
          kind: K.Contrast,
          words: ['涨', '上涨'],
          note: {
            en: '涨 is spoken and often short: 大米涨了, 涨价. 上涨 is more formal, used in news and reports: 租金上涨了百分之十.',
            id: '涨 lebih lisan dan pendek: 大米涨了, 涨价. 上涨 lebih formal, dipakai dalam berita dan laporan: 租金上涨了百分之十.',
          },
          sentence: say(
            ['今年', '大米', '的', '价格', '上涨', '得', '很', '快', '。'],
            'Rice prices rose fast this year.',
            'Harga beras tahun ini naik cepat.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['买', '东西', '以前', '要', '看', '保质期', '。'],
            'Check the best-before date before buying.',
            'Sebelum membeli, lihat masa kedaluwarsanya.',
          ),
          distractors: ['过期', '必需'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['最近', '很', '多', '日用品', '都', '涨价', '了', '。'],
            'Many daily necessities have gone up recently.',
            'Akhir-akhir ini banyak kebutuhan sehari-hari naik harga.',
          ),
          distractors: ['消费', '便利店'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这个', '面包', '还', '能', '吃', '吗', '？'],
            'Can this bread still be eaten?',
            'Roti ini masih bisa dimakan?',
          ),
          options: [
            say(['面包', '涨价', '了', '。'], 'Bread has gone up.', 'Roti naik harga.'),
            say(
              ['不', '能', '吃', '了', '，', '已经', '过期', '了', '。'],
              "No, it's expired.",
              'Tidak bisa, sudah kedaluwarsa.',
            ),
            say(['能', '，', '便利店', '很', '近', '。'], 'Yes, the shop is close.', 'Bisa, minimarketnya dekat.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['日用品', '用品', '需', '花费'] },
      ],
    },
    {
      id: 'hsk5-u7-l4',
      title: { en: 'Worth buying?', id: 'Layak dibeli?' },
      teaches: ['节省', '舍得', '满足', '白', '的确', '反正', '刚好', '根本', '居然', '绝对', '超'],
      exercises: [
        {
          kind: K.NewWord,
          word: '节省',
          example: say(
            ['她', '每', '个', '月', '都', '节省', '一些', '钱', '。'],
            'She saves some money every month.',
            'Setiap bulan dia menghemat sejumlah uang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '舍得',
          example: say(
            ['妈妈', '舍不得', '花', '钱', '，', '可是', '很', '舍得', '给', '孩子', '买', '书', '。'],
            'Mum hates spending money but is happy to buy her children books.',
            'Ibu enggan berbelanja, tapi rela membelikan anak-anaknya buku.',
          ),
        },
        {
          kind: K.NewWord,
          word: '满足',
          example: say(
            ['这个', '手机', '能', '满足', '我', '的', '要求', '。'],
            'This phone meets my needs.',
            'Ponsel ini memenuhi kebutuhanku.',
          ),
        },
        { kind: K.ChooseMeaning, word: '节省', options: ['节省', '花费', '消费'] },
        {
          kind: K.NewWord,
          word: '白',
          example: say(
            ['商店', '关', '门', '了', '，', '我', '白', '跑', '了', '一', '趟', '。'],
            'The shop was closed; I went for nothing.',
            'Tokonya tutup, aku pergi sia-sia.',
          ),
        },
        {
          kind: K.NewWord,
          word: '的确',
          example: say(
            ['这', '条', '围巾', '的确', '很', '好看', '。'],
            'This scarf really is pretty.',
            'Syal ini memang cantik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '反正',
          example: say(
            ['你', '别', '送', '我', '了', '，', '反正', '很', '近', '。'],
            "Don't see me off, it's close anyway.",
            'Tidak usah mengantarku, lagi pula dekat.',
          ),
        },
        { kind: K.Listen, word: '反正', options: ['饭店', '反正', '方便'] },
        {
          kind: K.NewWord,
          word: '刚好',
          example: say(
            ['这', '件', '衣服', '大小', '刚好', '。'],
            'This garment is just the right size.',
            'Ukuran baju ini pas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '根本',
          example: say(
            ['我', '根本', '不', '知道', '今天', '打折', '。'],
            'I had no idea at all there was a sale today.',
            'Aku sama sekali tidak tahu hari ini ada diskon.',
          ),
        },
        {
          kind: K.NewWord,
          word: '居然',
          example: say(
            ['这么', '贵', '的', '西装', '，', '他', '居然', '买', '了', '两', '件', '。'],
            'He actually bought two such expensive suits.',
            'Jas semahal itu, ternyata dia beli dua.',
          ),
        },
        {
          kind: K.NewWord,
          word: '绝对',
          example: say(
            ['这', '家', '店', '的', '东西', '绝对', '没有', '问题', '。'],
            "This shop's goods are absolutely fine.",
            'Barang toko ini benar-benar tidak bermasalah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '超',
          example: say(['这个', '优惠', '超', '好', '。'], 'This offer is super good.', 'Promo ini super bagus.'),
        },
        { kind: K.ChooseMeaning, word: '居然', options: ['居然', '的确', '刚好'] },
        { kind: K.Listen, word: '居然', options: ['句子', '居然', '举行'] },
        {
          kind: K.Contrast,
          words: ['居然', '果然'],
          note: {
            en: '居然 shows surprise: what happened is not what you expected (他居然来了!). 果然 is the opposite: it happened just as expected (他果然来了).',
            id: '居然 menunjukkan keterkejutan: yang terjadi tidak seperti dugaan (他居然来了!). 果然 kebalikannya: terjadi persis seperti dugaan (他果然来了).',
          },
          sentence: say(
            ['他', '说', '今天', '会', '下雨', '，', '果然', '下雨', '了', '。'],
            'He said it would rain today, and sure enough it did.',
            'Dia bilang hari ini akan hujan, dan benar saja hujan.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '双', '手套', '的', '大小', '刚好', '。'],
            'These gloves are just the right size.',
            'Ukuran sarung tangan ini pas.',
          ),
          distractors: ['根本', '超'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['反正', '有', '优惠', '，', '我们', '多', '买', '一点儿', '吧', '。'],
            "There's a discount anyway, let's buy a bit more.",
            'Lagi pula ada promo, ayo beli lebih banyak.',
          ),
          distractors: ['的确', '白'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这', '件', '西装', '真', '的', '便宜', '了', '一半', '吗', '？'],
            'Is this suit really half price?',
            'Jas ini benar setengah harga?',
          ),
          options: [
            say(['便利店', '在', '楼', '下', '。'], 'The shop is downstairs.', 'Minimarketnya di bawah.'),
            say(
              ['的确', '是', '，', '我', '也', '没有', '想', '到', '。'],
              "It really is. I didn't expect it either.",
              'Memang benar, aku juga tidak menyangka.',
            ),
            say(['我', '根本', '不', '穿', '牛仔裤', '。'], 'I never wear jeans.', 'Aku sama sekali tidak pakai jins.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['舍得', '满足', '绝对', '超'] },
      ],
    },
    {
      id: 'hsk5-u7-l5',
      title: { en: 'Reading: what buyers say', id: 'Membaca: kata pembeli' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: SCARF },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔五级 378〕 不X白不X: silly not to', id: '〔五级 378〕 不X白不X: sayang kalau tidak' },
            pattern: '不 + 动词 + 白 + 不 + 动词',
            rule: {
              en: '不X白不X means "if you don\'t do X, you lose out, so you may as well do it". It is used when something is free, cheap or a rare chance: 不买白不买, 不吃白不吃.',
              id: '不X白不X berarti "kalau tidak melakukan X, rugi, jadi lebih baik dilakukan". Dipakai saat sesuatu gratis, murah, atau kesempatan langka: 不买白不买, 不吃白不吃.',
            },
            examples: [
              say(
                ['反正', '有', '优惠', '，', '不', '买', '白', '不', '买', '。'],
                "There's a discount anyway, so it'd be silly not to buy.",
                'Lagi pula ada promo, sayang kalau tidak beli.',
              ),
              say(
                ['这些', '点心', '是', '送', '的', '，', '不', '吃', '白', '不', '吃', '。'],
                'These snacks are free, so we may as well eat them.',
                'Kudapan ini gratis, sayang kalau tidak dimakan.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 350〕 Modal adverbs: 的确, 居然, 根本, 反正, 刚好, 白',
              id: '〔五级 350〕 Kata keterangan modalitas: 的确, 居然, 根本, 反正, 刚好, 白',
            },
            pattern: '主语 + 的确 / 居然 / 根本 / 反正 / 刚好 / 白 + 动词或形容词',
            rule: {
              en: 'These adverbs show the speaker\'s attitude: 的确 "indeed", 居然 "to my surprise", 根本 "(not) at all", 反正 "anyway", 刚好 "just right, just in time", 白 "in vain". They go before the verb or adjective.',
              id: 'Kata keterangan ini menunjukkan sikap pembicara: 的确 "memang", 居然 "tak disangka", 根本 "sama sekali (tidak)", 反正 "lagi pula", 刚好 "pas, kebetulan", 白 "sia-sia". Diletakkan sebelum kata kerja atau kata sifat.',
            },
            examples: [
              say(['围巾', '的确', '很', '舒服', '。'], 'The scarf really is comfortable.', 'Syalnya memang nyaman.'),
              say(
                ['我', '昨天', '买', '的', '，', '今天', '居然', '就', '到', '了', '。'],
                'I ordered yesterday and, to my surprise, it came today.',
                'Aku pesan kemarin, tak disangka hari ini sudah sampai.',
              ),
              say(
                ['颜色', '不', '对', '，', '我', '根本', '不', '喜欢', '。'],
                "The colour's wrong; I don't like it at all.",
                'Warnanya salah, aku sama sekali tidak suka.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: SCARF,
          question: {
            prompt: say(
              ['现在', '买', '这', '条', '围巾', '有', '什么', '优惠', '？'],
              'What offer comes with the scarf now?',
              'Promo apa kalau membeli syal ini sekarang?',
            ),
            options: [
              say(['便宜', '一半'], 'Half price', 'Setengah harga'),
              say(['赠送', '一', '条', '领带'], 'A free tie', 'Gratis dasi'),
              say(
                ['便宜', '三', '十', '块', '，', '还', '赠送', '手套'],
                'Thirty off, plus free gloves',
                'Lebih murah tiga puluh dan gratis sarung tangan',
              ),
              say(['买', '一', '赠', '一'], 'Buy one, get one free', 'Beli satu gratis satu'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: SCARF,
          question: {
            prompt: say(
              ['第', '二', '个', '买', '家', '为什么', '很', '高兴', '？'],
              'Why was the second buyer happy?',
              'Mengapa pembeli kedua senang?',
            ),
            options: [
              say(['围巾', '太', '紧', '了'], 'The scarf was too tight', 'Syalnya terlalu ketat'),
              say(['颜色', '不', '一样'], 'The colour was different', 'Warnanya berbeda'),
              say(['运费', '太', '贵', '了'], 'Delivery was too expensive', 'Ongkos kirimnya terlalu mahal'),
              say(['围巾', '很', '快', '就', '到', '了'], 'The scarf arrived very quickly', 'Syalnya cepat sampai'),
            ],
            answer: 3,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: SCARF,
          question: {
            prompt: say(
              ['第', '三', '个', '买', '家', '不', '满意', '，', '店', '家', '怎么', '做', '？'],
              'The third buyer was unhappy. What did the shop do?',
              'Pembeli ketiga tidak puas. Apa yang dilakukan toko?',
            ),
            options: [
              say(
                ['让', '她', '退', '，', '运费', '由', '店', '家', '出'],
                'Let her return it and pay the delivery',
                'Mengizinkan pengembalian dan menanggung ongkos kirim',
              ),
              say(['再', '送', '她', '一', '条', '围巾'], 'Sent her another scarf', 'Mengirim syal lagi'),
              say(['给', '她', '便宜', '一半'], 'Gave her half price', 'Memberinya setengah harga'),
              say(['不', '让', '她', '退'], "Didn't let her return it", 'Tidak mengizinkan pengembalian'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: SCARF,
          question: {
            prompt: say(
              ['第', '五', '个', '买', '家', '的', '围巾', '是', '给', '谁', '的', '？'],
              'Who was the fifth buyer’s scarf for?',
              'Untuk siapa syal pembeli kelima?',
            ),
            options: [
              say(['她', '的', '妈妈'], 'Her mother', 'Ibunya'),
              say(['她', '自己'], 'Herself', 'Dirinya sendiri'),
              say(['她', '的', '同事'], 'Her colleague', 'Rekannya'),
              say(['她', '的', '老师'], 'Her teacher', 'Gurunya'),
            ],
            answer: 0,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['这', '条', '围巾', '的确', '很', '舒服', '，', '大小', '也', '刚好', '。'],
              'This scarf really is comfortable, and the size is just right.',
              'Syal ini memang nyaman dan ukurannya pas.',
            ),
            say(
              ['反正', '有', '优惠', '，', '不', '买', '白', '不', '买', '。'],
              "There's a discount anyway, so it'd be silly not to buy.",
              'Lagi pula ada promo, sayang kalau tidak beli.',
            ),
          ],
          gaps: [
            { line: 0, index: 3, options: ['的确', '根本', '居然', '反正'] },
            { line: 0, index: 9, options: ['超', '绝对', '紧', '刚好'] },
            { line: 1, index: 0, options: ['刚好', '根本', '反正', '的确'] },
            { line: 1, index: 2, options: ['好评', '用品', '优惠', '运费'] },
          ],
        },
      ],
    },
    {
      id: 'hsk5-u7-l6',
      title: { en: 'Listening: the big sale', id: 'Mendengar: diskon besar' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: SALE,
          question: {
            prompt: say(
              ['网上', '的', '东西', '怎么样', '？'],
              'What is happening online?',
              'Bagaimana barang-barang daring?',
            ),
            options: [
              say(
                ['很', '多', '东西', '便宜', '了', '一半'],
                'Many things are half price',
                'Banyak barang jadi setengah harga',
              ),
              say(['东西', '都', '涨价', '了'], 'Everything has gone up', 'Semua barang naik harga'),
              say(['没有', '折扣'], 'No discount', 'Tidak ada diskon'),
              say(['买', '一', '赠', '一'], 'Buy one, get one free', 'Beli satu gratis satu'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: SALE,
          question: {
            prompt: say(
              ['丽娜', '这', '次', '买', '的', '是', '什么', '？'],
              'What is Rina buying this time?',
              'Apa yang dibeli Rina kali ini?',
            ),
            options: [
              say(['手机'], 'A phone', 'Ponsel'),
              say(['日用品'], 'Daily necessities', 'Kebutuhan sehari-hari'),
              say(['牛仔裤'], 'Jeans', 'Celana jins'),
              say(['西装'], 'A suit', 'Jas'),
            ],
            answer: 1,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: SALE,
          question: {
            prompt: say(
              ['丽娜', '给', '李明', '挑', '了', '什么', '礼物', '？'],
              'What present did Rina pick for Li Ming?',
              'Hadiah apa yang dipilih Rina untuk Li Ming?',
            ),
            options: [
              say(['一', '条', '围巾'], 'A scarf', 'Sebuah syal'),
              say(['一', '件', '西装'], 'A suit', 'Sebuah jas'),
              say(['一', '条', '领带'], 'A tie', 'Sebuah dasi'),
              say(['一', '双', '手套'], 'A pair of gloves', 'Sepasang sarung tangan'),
            ],
            answer: 2,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['周末', '网上', '的', '东西', '都', '在', '打折', '。'],
              'At the weekend everything online was on sale.',
              'Akhir pekan semua barang daring diskon.',
            ),
            say(
              ['丽娜', '挑选', '了', '一些', '日用品', '。'],
              'Rina chose some daily necessities.',
              'Rina memilih beberapa kebutuhan sehari-hari.',
            ),
            say(
              ['她', '还', '给', '李明', '挑', '了', '一', '条', '领带', '。'],
              'She also picked a tie for Li Ming.',
              'Dia juga memilih dasi untuk Li Ming.',
            ),
            say(
              ['她', '扫', '了', '二维码', '，', '付', '了', '钱', '。'],
              'She scanned the QR code and paid.',
              'Dia memindai kode QR dan membayar.',
            ),
            say(
              ['第', '二', '天', '，', '东西', '就', '配送', '到', '了', '。'],
              'The next day everything was delivered.',
              'Keesokan harinya barangnya diantar.',
            ),
          ],
          hint: { en: "Put Rina's shopping in order.", id: 'Urutkan belanja Rina.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['放心', '，', '我', '总共', '只_zhi', '花', '了', '两', '百', '块', '。'],
            "Don't worry, I only spent two hundred in total.",
            'Tenang, totalnya aku cuma menghabiskan dua ratus.',
          ),
        },
      ],
    },
    {
      id: 'hsk5-u7-l7',
      title: { en: 'Writing: a product review', id: 'Menulis: ulasan produk' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['上', '个', '星期', '，', '我', '在', '网上', '买', '了', '一', '双', '手套', '。'],
              'Last week I bought a pair of gloves online.',
              'Minggu lalu aku membeli sepasang sarung tangan daring.',
            ),
            say(
              ['那', '天', '刚好', '有', '优惠', '，', '便宜', '了', '二', '十', '块', '。'],
              'That day there happened to be an offer, twenty off.',
              'Hari itu kebetulan ada promo, lebih murah dua puluh.',
            ),
            say(
              ['我', '下午', '买', '的', '，', '第', '二', '天', '上午', '就', '到', '了', '。'],
              'I ordered in the afternoon, and it arrived the next morning.',
              'Aku pesan sore hari, besok paginya sudah sampai.',
            ),
            say(
              ['手套', '的确', '很', '舒服', '，', '也', '很', '暖和', '。'],
              'The gloves really are comfortable and warm.',
              'Sarung tangannya memang nyaman dan hangat.',
            ),
            say(
              ['不过', '，', '大小', '有点儿', '紧', '。'],
              'But they are a little tight.',
              'Tapi ukurannya agak ketat.',
            ),
            say(
              ['我', '还是', '给', '了', '店', '家', '好评', '。'],
              'I still gave the shop a good review.',
              'Aku tetap memberi toko ulasan positif.',
            ),
          ],
          removed: [1, 4],
          extra: [
            say(
              ['北京', '的', '地铁', '比', '雅加达', '的', '多', '。'],
              'Beijing has more metro lines than Jakarta.',
              'Jalur MRT Beijing lebih banyak daripada Jakarta.',
            ),
          ],
        },
        { kind: K.Retell, passage: SHOPPING, keywords: ['日用品', '挑选', '赠送', '配送', '满意'] },
        {
          kind: K.Compose,
          word: '居然',
          model: say(
            ['这么', '便宜', '的', '手机', '，', '质量', '居然', '这么', '好', '。'],
            'Such a cheap phone, and the quality is surprisingly good.',
            'Ponsel semurah ini, tak disangka kualitasnya bagus.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write a review of something you bought: what it was, where and how you bought it, what is good or bad about it, and whether you recommend it. Write at least 100 characters.',
            id: 'Tulis ulasan tentang barang yang kamu beli: barang apa, di mana dan bagaimana membelinya, apa kelebihan dan kekurangannya, dan apakah kamu merekomendasikannya. Tulis minimal 100 karakter.',
          },
          minChars: 100,
          targets: ['优惠', '的确', '满意'],
          checklist: [
            { en: 'I said what I bought and where.', id: 'Aku menyebutkan barang yang kubeli dan di mana.' },
            { en: 'I said what is good about it.', id: 'Aku menyebutkan kelebihannya.' },
            { en: 'I said what is not so good.', id: 'Aku menyebutkan kekurangannya.' },
            {
              en: 'I used at least one adverb from this unit (居然, 根本, 反正…).',
              id: 'Aku memakai minimal satu kata keterangan dari unit ini (居然, 根本, 反正…).',
            },
          ],
          model: [
            say(
              ['上', '个', '月', '，', '我', '在', '网上', '给', '爸爸', '买', '了', '一', '件', '西装', '。'],
              'Last month I bought my dad a suit online.',
              'Bulan lalu aku membelikan ayah jas secara daring.',
            ),
            say(
              [
                '那',
                '时候',
                '刚好',
                '有',
                '优惠',
                '，',
                '便宜',
                '了',
                '三',
                '百',
                '块',
                '，',
                '还',
                '赠送',
                '一',
                '条',
                '领带',
                '。',
              ],
              'There happened to be an offer: three hundred off and a free tie.',
              'Saat itu kebetulan ada promo, lebih murah tiga ratus dan gratis dasi.',
            ),
            say(
              ['我', '晚上', '买', '的', '，', '第', '二', '天', '居然', '就', '配送', '到', '了', '。'],
              'I ordered in the evening and, to my surprise, it was delivered the next day.',
              'Aku pesan malam hari, tak disangka besoknya sudah diantar.',
            ),
            say(
              ['西装', '的', '样式', '很', '简单', '，', '颜色', '也', '好看', '，', '的确', '很', '高档', '。'],
              'The suit has a simple style and a nice colour; it really is high quality.',
              'Model jasnya sederhana dan warnanya bagus, memang kelas atas.',
            ),
            say(
              ['不过', '，', '裤子', '有点儿', '紧', '，', '爸爸', '穿', '着', '不', '太', '舒服', '。'],
              'But the trousers are a bit tight, so Dad is not very comfortable.',
              'Tapi celananya agak ketat, ayah kurang nyaman memakainya.',
            ),
            say(
              [
                '我',
                '跟',
                '店',
                '家',
                '联系',
                '以后',
                '，',
                '他们',
                '很',
                '快',
                '帮',
                '我',
                '换',
                '了',
                '一',
                '条',
                '。',
              ],
              'After I contacted the shop, they quickly exchanged them.',
              'Setelah aku menghubungi toko, mereka cepat menukarnya.',
            ),
            say(
              ['现在', '爸爸', '非常', '满意', '，', '我', '也', '给', '了', '这', '家', '店', '好评', '。'],
              'Now Dad is very pleased, and I gave the shop a good review.',
              'Sekarang ayah sangat puas, dan aku memberi toko itu ulasan positif.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk5-u7-l8',
      title: { en: 'Review: shopping', id: 'Ulasan: belanja' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '折扣', options: ['折扣', '优惠', '好评'] },
        { kind: K.Listen, word: '配送', options: ['朋友', '配送', '旁边'] },
        {
          kind: K.Collocate,
          pairs: [
            ['满足', '要求'],
            ['节省', '时间'],
            ['挑选', '礼物'],
            ['看', '保质期'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['居然', '果然'],
          note: {
            en: '居然 shows surprise: what happened is not what you expected (他居然来了!). 果然 is the opposite: it happened just as expected (他果然来了).',
            id: '居然 menunjukkan keterkejutan: yang terjadi tidak seperti dugaan (他居然来了!). 果然 kebalikannya: terjadi persis seperti dugaan (他果然来了).',
          },
          sentence: say(
            ['这么', '难', '的', '题', '，', '他', '居然', '做', '对', '了', '。'],
            'Such a hard question, and he actually got it right.',
            'Soal sesulit itu, tak disangka dia menjawab benar.',
          ),
        },
        {
          kind: K.Compose,
          word: '节省',
          model: say(
            ['我', '每', '天', '走路', '上班', '，', '可以', '节省', '很', '多', '钱', '。'],
            'I walk to work every day and save a lot of money.',
            'Aku jalan kaki ke kantor setiap hari dan bisa menghemat banyak uang.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['这么', '贵', '的', '手套', '，', '她', '居然', '舍得', '买', '。'],
            'Such expensive gloves, and she was willing to buy them.',
            'Sarung tangan semahal itu, ternyata dia rela membelinya.',
          ),
          distractors: ['根本', '节省'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['这', '家', '便利店', '的', '东西', '贵', '吗', '？'],
            'Are things expensive at this shop?',
            'Barang di minimarket ini mahal?',
          ),
          options: [
            say(
              ['便利店', '在', '公司', '楼', '下', '。'],
              "The shop's below the office.",
              'Minimarketnya di bawah kantor.',
            ),
            say(['我', '买', '了', '一', '条', '围巾', '。'], 'I bought a scarf.', 'Aku membeli syal.'),
            say(
              ['不', '贵', '，', '现在', '还', '有', '优惠', '。'],
              "No, and there's a discount now.",
              'Tidak, sekarang malah ada promo.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['二维码', '退', '牛仔裤', '刚好'] },
        { kind: K.Listen, word: '消费', options: ['校长', '消费', '小说'] },
        { kind: K.Match, words: ['出售', '过期', '白', '高档'] },
      ],
    },
  ],
};
