import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** MONTH is Li Ming helping Rina sort out her money, the unit's main reading text (a dialogue). */
const MONTH: Passage = {
  title: { en: 'Where did the money go?', id: 'Ke mana uangnya pergi?' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        [
          '丽娜',
          '，',
          '这个',
          '月',
          '才',
          '过',
          '了',
          '一半',
          '，',
          '你',
          '的',
          '余额',
          '怎么',
          '就',
          '不',
          '多',
          '了',
          '？',
        ],
        'Rina, the month is only half over. How come your balance is so low?',
        'Rina, bulan ini baru lewat setengah, kok saldomu sudah tinggal sedikit?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '上',
          '个',
          '星期',
          '看',
          '到',
          '店铺',
          '打折',
          '，',
          '我',
          '一',
          '冲动',
          '就',
          '买',
          '了',
          '很',
          '多',
          '衣服',
          '，',
          '现在',
          '后悔',
          '透',
          '了',
          '。',
        ],
        'Last week the shops had a sale, and on impulse I bought lots of clothes. Now I bitterly regret it.',
        'Minggu lalu toko-toko diskon, karena impulsif aku membeli banyak baju. Sekarang aku sangat menyesal.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['你', '只顾', '便宜', '，', '可是', '很', '多', '东西', '都', '是', '多余', '的', '。'],
        'You only thought about the low prices, but a lot of it is stuff you don’t need.',
        'Kamu hanya memikirkan murahnya, padahal banyak barang yang tidak perlu.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['还', '有', '手机', '套餐', '，', '每', '个', '月', '都', '要', '扣', '一', '笔', '款', '。'],
        'And my phone plan takes a payment out every month.',
        'Belum lagi paket ponsel, setiap bulan dipotong sejumlah uang.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['你', '应该', '看', '一', '看', '账单', '，', '把', '每', '个', '月', '的', '支出', '都', '记', '下来', '。'],
        'You should look at your bills and write down what you spend each month.',
        'Kamu harus melihat tagihanmu dan mencatat pengeluaran setiap bulan.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(['记', '下来', '以后', '呢', '？'], 'And after I write it down?', 'Setelah dicatat, lalu apa?'),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['剩余', '的', '钱', '可以', '储蓄', '，', '也', '可以', '买', '一点儿', '基金', '。'],
        'You can save what is left, or buy a little of a fund.',
        'Sisa uangnya bisa ditabung, atau dibelikan sedikit reksa dana.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '听说', '炒股', '收益', '很', '高', '，', '我', '也', '想', '试', '试', '。'],
        'I hear trading shares pays very well. I want to try too.',
        'Kudengar main saham untungnya besar, aku juga ingin mencoba.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '股市',
          '风险',
          '很',
          '大',
          '，',
          '投资',
          '一定',
          '要',
          '理性',
          '，',
          '你',
          '最好',
          '先',
          '学',
          '学',
          '理财',
          '。',
        ],
        'The stock market is very risky. You must invest rationally; better learn to manage money first.',
        'Pasar saham sangat berisiko. Investasi harus rasional; sebaiknya belajar mengelola keuangan dulu.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['那', '我', '以后', '是', '不', '是', '不', '能', '买', '新', '衣服', '了', '？'],
        'So does that mean I can’t buy new clothes any more?',
        'Jadi apa aku tidak boleh membeli baju baru lagi?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['不至于', '，', '需要', '的', '东西', '就', '买', '，', '不', '需要', '的', '就', '算了', '。'],
        'It’s not that bad. Buy what you need, and forget what you don’t.',
        'Tidak sampai begitu. Yang perlu ya beli, yang tidak perlu ya sudahlah.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '吧', '，', '那个', '昂贵', '的', '新', '手机', '，', '我', '还是', '算了', '吧', '。'],
        'All right. That expensive new phone, I’ll forget about it.',
        'Baiklah, ponsel baru yang mahal itu, lebih baik tidak usah.',
      ),
    },
  ],
};

/** DRAW is Li Ming's lucky draw at a department store, the unit's listening dialogue. */
const DRAW: Passage = {
  title: { en: 'A lucky draw', id: 'Undian berhadiah' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '你', '看', '，', '我', '在', '百货', '商店', '抽奖', '，', '中奖', '了', '！'],
        'Rina, look! I entered the department store’s lucky draw and won!',
        'Rina, lihat! Aku ikut undian di toserba dan menang!',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['真', '的', '吗', '？', '奖品', '是', '什么', '？'],
        'Really? What’s the prize?',
        'Sungguh? Hadiahnya apa?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['一', '张', '五', '百', '块', '的', '购物', '券', '，', '只能', '在', '这', '家', '店', '里', '用', '。'],
        'A five-hundred-yuan shopping voucher, only for this store.',
        'Voucher belanja lima ratus yuan, hanya bisa dipakai di toko ini.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['运气', '真', '好', '！', '你', '打算', '买', '什么', '？'],
        'Lucky you! What will you buy?',
        'Beruntung sekali! Mau beli apa?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['这', '家', '店', '东西', '很', '齐全', '，', '我', '想', '给', '妈妈', '买', '一', '件', '礼物', '。'],
        'This store has everything. I want to buy my mum a present.',
        'Toko ini barangnya lengkap. Aku ingin membelikan ibu hadiah.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['记得', '要', '发票', '，', '有', '问题', '可以', '换', '。'],
        'Remember to get a receipt, so you can exchange it if there’s a problem.',
        'Jangan lupa minta kuitansi, kalau ada masalah bisa ditukar.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['好', '，', '店', '里', '还', '说', '，', '买', '两', '百', '块', '以上', '免', '快递', '费', '。'],
        'OK. The store also says delivery is free over two hundred yuan.',
        'Oke. Tokonya juga bilang, belanja di atas dua ratus yuan gratis ongkos kirim.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '也', '想', '去', '买', '彩票', '，', '说不定', '也', '能', '中奖', '。'],
        'I want to buy a lottery ticket too. Maybe I’ll win.',
        'Aku juga ingin beli lotre, siapa tahu menang.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['彩票', '中奖', '太', '难', '了', '，', '别', '把', '钱', '白白', '花', '了', '。'],
        'Winning the lottery is too hard. Don’t throw your money away.',
        'Menang lotre terlalu sulit. Jangan buang uang sia-sia.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['你', '说', '得', '对', '，', '算了', '，', '我', '还是', '把', '钱', '存在', '银行', '吧', '。'],
        'You’re right. Forget it, I’ll keep my money in the bank.',
        'Kamu benar. Sudahlah, lebih baik uangku kusimpan di bank.',
      ),
    },
  ],
};

/** DRESS is the short story learners retell aloud. */
const DRESS: Passage = {
  title: { en: 'An impulse buy', id: 'Belanja karena impulsif' },
  lines: [
    {
      sentence: say(
        ['丽娜', '在', '网上', '看', '到', '一', '件', '昂贵', '的', '衣服', '。'],
        'Rina saw an expensive piece of clothing online.',
        'Rina melihat sebuah baju mahal di internet.',
      ),
    },
    {
      sentence: say(
        ['她', '一', '冲动', '，', '就', '下单', '了', '。'],
        'On impulse, she ordered it.',
        'Karena impulsif, dia langsung memesannya.',
      ),
    },
    {
      sentence: say(
        ['衣服', '到', '了', '以后', '，', '她', '发现', '不', '太', '合适', '。'],
        'When it arrived, she found it didn’t really suit her.',
        'Setelah bajunya datang, dia merasa kurang cocok.',
      ),
    },
    {
      sentence: say(
        ['她', '觉得', '自己', '白白', '花', '了', '很', '多', '钱', '。'],
        'She felt she had wasted a lot of money.',
        'Dia merasa telah menghabiskan banyak uang dengan sia-sia.',
      ),
    },
    {
      sentence: say(
        ['以后', '她', '买', '东西', '会', '更', '理性', '。'],
        'From now on she will shop more rationally.',
        'Mulai sekarang dia akan berbelanja lebih rasional.',
      ),
    },
  ],
};

/**
 * HSK6_UNIT11 is a dialogue unit on money: impulse buys, bills, saving and
 * investing. It uses 2025 levels 1–5, HSK 6 unit 1 and this unit's level-6
 * words only. Grammar: 〔六级 434〕 算了. 〔六级 449〕 V/Adj + 透 + 了 waits until
 * 透 (HSK 6 unit 33) is taught. All text is original.
 */
export const HSK6_UNIT11: Unit = {
  id: 'hsk6-u11',
  level: 6,
  title: { en: 'Money matters', id: 'Urusan uang' },
  scene: {
    en: 'Li Ming helps Rina get her spending under control',
    id: 'Li Ming membantu Rina mengatur pengeluarannya',
  },
  goal: {
    en: 'I can talk about spending, saving and investing, and how I manage money.',
    id: 'Saya bisa membicarakan pengeluaran, menabung, dan investasi, serta cara saya mengatur uang.',
  },
  emblem: '理财',
  lessons: [
    {
      id: 'hsk6-u11-l1',
      title: { en: 'Shopping for value', id: 'Belanja yang hemat' },
      teaches: ['昂贵', '实惠', '百货', '店铺', '齐全', '套餐', '下单', '发票', '券', '免', '账单', '多余'],
      exercises: [
        {
          kind: K.NewWord,
          word: '昂贵',
          example: say(
            ['这', '家', '饭店', '的', '菜', '很', '昂贵', '。'],
            'The food at this restaurant is very costly.',
            'Makanan di restoran ini sangat mahal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '实惠',
          example: say(
            ['学校', '食堂', '的', '饭', '又', '好吃', '又', '实惠', '。'],
            'The canteen food is tasty and good value.',
            'Makanan kantin kampus enak dan hemat.',
          ),
        },
        { kind: K.ChooseMeaning, word: '实惠', options: ['实惠', '昂贵', '齐全'] },
        {
          kind: K.NewWord,
          word: '百货',
          example: say(
            ['这', '家', '百货', '商店', '有', '六', '层', '。'],
            'This department store has six floors.',
            'Toserba ini punya enam lantai.',
          ),
          collocations: [say(['百货', '商店'], 'department store', 'toserba')],
        },
        {
          kind: K.NewWord,
          word: '店铺',
          example: say(
            ['这', '条', '街', '上', '有', '很', '多', '小', '店铺', '。'],
            'There are many little shops on this street.',
            'Di jalan ini ada banyak toko kecil.',
          ),
        },
        {
          kind: K.NewWord,
          word: '齐全',
          example: say(
            ['超市', '里', '的', '东西', '很', '齐全', '。'],
            'The supermarket has everything.',
            'Barang di supermarket sangat lengkap.',
          ),
        },
        { kind: K.Listen, word: '齐全', options: ['齐全', '其实', '前面'] },
        {
          kind: K.NewWord,
          word: '套餐',
          example: say(
            ['中午', '我', '点', '了', '一', '个', '牛肉', '面', '套餐', '。'],
            'At lunch I ordered a beef noodle set.',
            'Siang tadi aku memesan paket mi daging sapi.',
          ),
          collocations: [say(['手机', '套餐'], 'phone plan', 'paket ponsel')],
        },
        {
          kind: K.NewWord,
          word: '下单',
          example: say(
            ['我', '昨天', '在', '网上', '下单', '，', '今天', '就', '到', '了', '。'],
            'I ordered online yesterday, and it arrived today.',
            'Kemarin aku memesan online, hari ini sudah sampai.',
          ),
        },
        {
          kind: K.NewWord,
          word: '发票',
          example: say(
            ['买', '电脑', '的', '时候', '，', '别', '忘', '了', '要', '发票', '。'],
            'Don’t forget the receipt when you buy a computer.',
            'Saat membeli komputer, jangan lupa minta kuitansi.',
          ),
          collocations: [say(['开', '发票'], 'issue a receipt', 'membuat kuitansi')],
        },
        { kind: K.ChooseMeaning, word: '发票', options: ['发票', '账单', '套餐'] },
        {
          kind: K.NewWord,
          word: '券',
          example: say(
            ['这', '张', '券', '可以', '便宜', '二', '十', '块', '。'],
            'This coupon takes twenty yuan off.',
            'Kupon ini bisa mengurangi dua puluh yuan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '免',
          example: say(
            ['学生', '买', '票', '免', '一半', '的', '钱', '。'],
            'Students get tickets at half price.',
            'Pelajar membeli tiket bebas setengah harga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '账单',
          example: say(
            ['这个', '月', '的', '电话', '账单', '比', '上', '个', '月', '高', '。'],
            'This month’s phone bill is higher than last month’s.',
            'Tagihan telepon bulan ini lebih tinggi dari bulan lalu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '多余',
          example: say(
            ['别', '买', '多余', '的', '东西', '。'],
            'Don’t buy things you don’t need.',
            'Jangan membeli barang yang tidak perlu.',
          ),
        },
        { kind: K.Listen, word: '账单', options: ['账单', '简单', '菜单'] },
        {
          kind: K.Collocate,
          pairs: [
            ['百货', '商店'],
            ['手机', '套餐'],
            ['开', '发票'],
            ['网上', '下单'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '家', '店铺', '的', '东西', '又', '齐全', '又', '实惠', '。'],
            'This shop is well stocked and good value.',
            'Toko ini lengkap dan hemat.',
          ),
          distractors: ['昂贵', '账单'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['用', '这', '张', '券', '买', '套餐', '可以', '便宜', '十', '块', '。'],
            'With this coupon the set meal is ten yuan cheaper.',
            'Pakai kupon ini paketnya lebih murah sepuluh yuan.',
          ),
          distractors: ['多余', '免'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这个', '手机', '套餐', '怎么样', '？'],
            'What’s this phone plan like?',
            'Bagaimana paket ponsel ini?',
          ),
          options: [
            say(['我', '的', '手机', '是', '黑色', '的', '。'], 'My phone is black.', 'Ponselku hitam.'),
            say(
              ['很', '实惠', '，', '每', '个', '月', '只要', '五', '十', '块', '。'],
              'Very good value, only fifty yuan a month.',
              'Sangat hemat, hanya lima puluh yuan sebulan.',
            ),
            say(['我', '在', '百货', '商店', '工作', '。'], 'I work in a department store.', 'Aku bekerja di toserba.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['昂贵', '店铺', '下单', '券'] },
      ],
    },
    {
      id: 'hsk6-u11-l2',
      title: { en: 'Watching the balance', id: 'Memantau saldo' },
      teaches: ['冲动', '只顾', '支出', '剩余', '余额', '扣', '款', '分期', '金额', '小气', '白白', '算了', '透'],
      exercises: [
        {
          kind: K.NewWord,
          word: '冲动',
          example: say(
            ['看', '到', '打折', '，', '她', '一', '冲动', '就', '买', '了', '三', '双', '鞋', '。'],
            'Seeing a sale, she bought three pairs of shoes on impulse.',
            'Melihat diskon, karena impulsif dia membeli tiga pasang sepatu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '只顾',
          example: say(
            ['他', '只顾', '看', '手机', '，', '忘', '了', '下', '车', '。'],
            'He was so busy with his phone that he forgot to get off.',
            'Dia hanya memikirkan ponselnya sampai lupa turun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '支出',
          example: say(
            ['房租', '是', '我', '最', '大', '的', '支出', '。'],
            'Rent is my biggest expense.',
            'Sewa adalah pengeluaran terbesarku.',
          ),
        },
        { kind: K.ChooseMeaning, word: '支出', options: ['支出', '收入', '账单'] },
        {
          kind: K.NewWord,
          word: '剩余',
          example: say(
            ['付', '了', '房租', '，', '剩余', '的', '钱', '不', '多', '了', '。'],
            'After paying the rent, there isn’t much left.',
            'Setelah membayar sewa, sisa uangnya tidak banyak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '余额',
          example: say(
            ['她', '看', '了', '看', '手机', '，', '余额', '只有', '两', '百', '块', '了', '。'],
            'She checked her phone; her balance was only two hundred yuan.',
            'Dia melihat ponselnya; saldonya tinggal dua ratus yuan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '扣',
          example: say(
            ['银行', '每', '个', '月', '扣', '一点儿', '钱', '。'],
            'The bank takes a little money out every month.',
            'Bank memotong sedikit uang setiap bulan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '款',
          example: say(
            ['我', '已经', '把', '款', '付', '了', '。'],
            'I’ve already made the payment.',
            'Aku sudah membayar uangnya.',
          ),
          collocations: [say(['付', '款'], 'make a payment', 'membayar')],
        },
        { kind: K.Listen, word: '余额', options: ['余额', '语法', '音乐'] },
        {
          kind: K.NewWord,
          word: '分期',
          example: say(
            ['这', '台', '电脑', '可以', '分期', '付', '款', '。'],
            'You can pay for this computer in instalments.',
            'Komputer ini bisa dibayar dengan mencicil.',
          ),
          collocations: [say(['分期', '付', '款'], 'pay in instalments', 'membayar dengan cicilan')],
        },
        {
          kind: K.NewWord,
          word: '金额',
          example: say(
            ['付', '款', '以前', '，', '请', '看', '清楚', '金额', '。'],
            'Check the amount before you pay.',
            'Sebelum membayar, periksa jumlah uangnya baik-baik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '小气',
          example: say(
            ['他', '不', '是', '小气', '，', '只是', '不', '喜欢', '浪费', '。'],
            'He isn’t stingy; he just doesn’t like waste.',
            'Dia bukan pelit, hanya tidak suka boros.',
          ),
        },
        {
          kind: K.NewWord,
          word: '白白',
          example: say(
            ['票', '买', '错', '了', '，', '钱', '白白', '花', '了', '。'],
            'I bought the wrong ticket, so the money was wasted.',
            'Tiketnya salah beli, uangnya terbuang sia-sia.',
          ),
        },
        {
          kind: K.NewWord,
          word: '算了',
          example: say(
            ['太', '贵', '了', '，', '算了', '，', '我们', '不', '买', '了', '。'],
            'It’s too expensive. Forget it, we won’t buy it.',
            'Terlalu mahal. Sudahlah, kita tidak beli.',
          ),
        },
        { kind: K.Listen, word: '小气', options: ['小气', '笑话', '消息'] },
        {
          kind: K.Contrast,
          words: ['剩余', '多余'],
          note: {
            en: '剩余 is what is left after using some (剩余的钱). 多余 is more than needed, often unwanted (多余的东西).',
            id: '剩余 adalah yang tersisa setelah sebagian dipakai (剩余的钱). 多余 adalah yang melebihi kebutuhan, sering tidak diinginkan (多余的东西).',
          },
          sentence: say(
            ['剩余', '的', '钱', '可以', '存', '起来', '。'],
            'The money left over can be saved.',
            'Sisa uangnya bisa ditabung.',
          ),
        },
        {
          kind: K.NewWord,
          word: '透',
          example: say(
            [
              '一',
              '冲动',
              '买',
              '了',
              '那么',
              '多',
              '用',
              '不',
              '上',
              '的',
              '东西',
              '，',
              '她',
              '后悔',
              '透',
              '了',
              '。',
            ],
            'She bought so much useless stuff on impulse that she bitterly regrets it.',
            'Dia membeli begitu banyak barang tak berguna karena impulsif, dan sangat menyesal.',
          ),
          collocations: [say(['后悔', '透', '了'], 'regret bitterly', 'sangat menyesal')],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这个', '月', '的', '账单', '太', '多', '了', '，', '他', '烦', '透', '了', '。'],
            'There were so many bills this month that he was fed up.',
            'Tagihan bulan ini terlalu banyak, dia benar-benar kesal.',
          ),
          distractors: ['小气', '剩余'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '一', '冲动', '，', '就', '分期', '买', '了', '新', '手机', '。'],
            'On impulse, she bought a new phone in instalments.',
            'Karena impulsif, dia membeli ponsel baru dengan mencicil.',
          ),
          distractors: ['小气', '金额'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['别', '只顾', '便宜', '，', '钱', '会', '白白', '花', '掉', '。'],
            'Don’t think only of the low price, or the money will be wasted.',
            'Jangan hanya memikirkan murahnya, uangnya bisa terbuang sia-sia.',
          ),
          distractors: ['支出', '扣'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '件', '衣服', '太', '贵', '了', '，', '买', '不', '买', '？'],
            'This is too expensive. Shall we buy it?',
            'Baju ini terlalu mahal, beli atau tidak?',
          ),
          options: [
            say(['衣服', '在', '床', '上', '。'], 'The clothes are on the bed.', 'Bajunya di atas kasur.'),
            say(['我', '喜欢', '红色', '。'], 'I like red.', 'Aku suka merah.'),
            say(
              ['算了', '，', '我们', '去', '别的', '店', '看', '看', '。'],
              'Forget it, let’s look in another shop.',
              'Sudahlah, kita lihat di toko lain.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['冲动', '余额', '分期', '小气'] },
      ],
    },
    {
      id: 'hsk6-u11-l3',
      title: { en: 'Luck and wealth', id: 'Keberuntungan dan kekayaan' },
      teaches: ['彩票', '中奖', '抽奖', '奖品', '金钱', '财富', '财物', '财产', '资产', '占有', '持有', '破产'],
      exercises: [
        {
          kind: K.NewWord,
          word: '彩票',
          example: say(
            ['他', '每', '个', '星期', '都', '买', '一', '张', '彩票', '。'],
            'He buys a lottery ticket every week.',
            'Dia membeli satu tiket lotre setiap minggu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '中奖',
          example: say(
            ['买', '了', '很', '多', '年', '彩票', '，', '他', '从来', '没有', '中', '过_guo', '奖', '。'],
            'He has bought lottery tickets for years and never won.',
            'Bertahun-tahun membeli lotre, dia tidak pernah menang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '抽奖',
          example: say(
            ['商店', '开业', '那', '天', '有', '抽奖', '活动', '。'],
            'There is a lucky draw on the shop’s opening day.',
            'Pada hari pembukaan toko ada undian berhadiah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '奖品',
          example: say(
            ['这', '次', '抽奖', '的', '奖品', '是', '一', '台', '电视', '。'],
            'The prize in this draw is a television.',
            'Hadiah undian kali ini sebuah televisi.',
          ),
        },
        { kind: K.Listen, word: '奖品', options: ['奖品', '讲话', '商品'] },
        {
          kind: K.NewWord,
          word: '金钱',
          example: say(
            ['金钱', '不', '能', '买', '到', '所有', '的', '东西', '。'],
            'Money can’t buy everything.',
            'Uang tidak bisa membeli segalanya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '财富',
          example: say(
            ['健康', '是', '最', '大', '的', '财富', '。'],
            'Health is the greatest wealth.',
            'Kesehatan adalah kekayaan terbesar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '财物',
          example: say(
            ['在', '火车', '站', '要', '保管', '好', '自己', '的', '财物', '。'],
            'Look after your belongings at the railway station.',
            'Di stasiun kereta, jaga harta bendamu baik-baik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '财产',
          example: say(
            ['这', '套', '房子', '是', '他们', '家', '最', '大', '的', '财产', '。'],
            'This flat is their family’s biggest property.',
            'Rumah ini harta milik terbesar keluarga mereka.',
          ),
        },
        {
          kind: K.NewWord,
          word: '资产',
          example: say(
            ['这', '家', '公司', '的', '资产', '越', '来', '越', '多', '。'],
            'This company’s assets keep growing.',
            'Aset perusahaan ini makin banyak.',
          ),
        },
        { kind: K.ChooseMeaning, word: '财富', options: ['财富', '财物', '资产'] },
        {
          kind: K.NewWord,
          word: '占有',
          example: say(
            ['他们', '的', '产品', '占有', '很', '大', '的', '市场', '。'],
            'Their products hold a big share of the market.',
            'Produk mereka menguasai pasar yang besar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '持有',
          example: say(
            ['出国', '的', '人', '必须', '持有', '护照', '。'],
            'People going abroad must hold a passport.',
            'Orang yang ke luar negeri wajib memegang paspor.',
          ),
        },
        {
          kind: K.NewWord,
          word: '破产',
          example: say(
            ['生意', '不', '好', '，', '那', '家', '公司', '破产', '了', '。'],
            'Business was bad, and that company went bankrupt.',
            'Bisnisnya buruk, perusahaan itu bangkrut.',
          ),
        },
        { kind: K.Listen, word: '破产', options: ['破产', '生产', '普通'] },
        {
          kind: K.Collocate,
          pairs: [
            ['买', '彩票'],
            ['保管', '财物'],
            ['占有', '市场'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['他', '在', '抽奖', '活动', '中', '中奖', '了', '。'],
            'He won in the lucky draw.',
            'Dia menang dalam undian berhadiah.',
          ),
          distractors: ['彩票', '破产'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['健康', '比', '金钱', '更', '重要', '。'],
            'Health matters more than money.',
            'Kesehatan lebih penting daripada uang.',
          ),
          distractors: ['财产', '持有'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['如果', '你', '中', '了', '大', '奖', '，', '你', '会', '做', '什么', '？'],
            'If you won a big prize, what would you do?',
            'Kalau kamu menang hadiah besar, apa yang akan kamu lakukan?',
          ),
          options: [
            say(
              ['我', '会', '先', '给', '父母', '买', '房子', '，', '剩', '下', '的', '存', '起来', '。'],
              'I’d buy my parents a home first and save the rest.',
              'Aku akan membelikan orang tua rumah dulu, sisanya kutabung.',
            ),
            say(['我', '昨天', '坐', '公共', '汽车', '。'], 'I took the bus yesterday.', 'Kemarin aku naik bus.'),
            say(['奖品', '是', '红色', '的', '。'], 'The prize is red.', 'Hadiahnya merah.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['彩票', '奖品', '财产', '破产'] },
      ],
    },
    {
      id: 'hsk6-u11-l4',
      title: { en: 'Saving and investing', id: 'Menabung dan berinvestasi' },
      teaches: [
        '理财',
        '理性',
        '储蓄',
        '利息',
        '投资',
        '收益',
        '基金',
        '股票',
        '股市',
        '炒股',
        '汇款',
        '倒闭',
        '不至于',
      ],
      exercises: [
        {
          kind: K.NewWord,
          word: '理财',
          example: say(
            ['大学生', '也', '应该', '学', '一点儿', '理财', '知识', '。'],
            'University students should learn a bit about managing money too.',
            'Mahasiswa juga sebaiknya belajar sedikit tentang mengelola keuangan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '理性',
          example: say(
            ['买', '东西', '要', '理性', '，', '不要', '跟', '着', '别人', '买', '。'],
            'Shop rationally; don’t just buy what others buy.',
            'Belanjalah dengan rasional, jangan ikut-ikutan orang lain.',
          ),
          collocations: [say(['理性', '消费'], 'spend rationally', 'konsumsi rasional')],
        },
        {
          kind: K.NewWord,
          word: '储蓄',
          example: say(
            ['她', '每', '个', '月', '把', '工资', '的', '三', '分', '之', '一', '用来', '储蓄', '。'],
            'She saves a third of her pay each month.',
            'Setiap bulan dia menabung sepertiga gajinya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '储蓄', options: ['储蓄', '投资', '理财'] },
        {
          kind: K.NewWord,
          word: '利息',
          example: say(
            ['把', '钱', '存在', '银行', '，', '每', '年', '有', '一点儿', '利息', '。'],
            'Keep money in the bank and you get a little interest each year.',
            'Simpan uang di bank, setiap tahun dapat sedikit bunga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '投资',
          example: say(
            ['投资', '有', '风险', '，', '要', '小心', '。'],
            'Investing carries risk; be careful.',
            'Investasi ada risikonya, harus hati-hati.',
          ),
        },
        {
          kind: K.NewWord,
          word: '收益',
          example: say(
            ['这个', '基金', '去年', '的', '收益', '不错', '。'],
            'This fund had good returns last year.',
            'Reksa dana ini hasilnya lumayan tahun lalu.',
          ),
        },
        { kind: K.Listen, word: '收益', options: ['收益', '手机', '受伤'] },
        {
          kind: K.NewWord,
          word: '基金',
          example: say(
            ['她', '每', '个', '月', '买', '一点儿', '基金', '。'],
            'She buys a little of a fund every month.',
            'Dia membeli sedikit reksa dana setiap bulan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '股票',
          example: say(
            ['他', '买', '了', '一', '家', '电脑', '公司', '的', '股票', '。'],
            'He bought shares in a computer company.',
            'Dia membeli saham sebuah perusahaan komputer.',
          ),
        },
        {
          kind: K.NewWord,
          word: '股市',
          example: say(
            ['最近', '股市', '一时', '上', '一时', '下', '。'],
            'The stock market has been up and down lately.',
            'Belakangan pasar saham sebentar naik sebentar turun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '炒股',
          example: say(
            ['很', '多', '年轻', '人', '用', '手机', '炒股', '。'],
            'Many young people trade shares on their phones.',
            'Banyak anak muda main saham lewat ponsel.',
          ),
        },
        { kind: K.Listen, word: '股票', options: ['股票', '故事', '鼓励'] },
        {
          kind: K.NewWord,
          word: '汇款',
          example: say(
            ['她', '每', '个', '月', '给', '雅加达', '的', '家', '里', '汇款', '。'],
            'She sends money home to Jakarta every month.',
            'Setiap bulan dia mengirim uang ke keluarganya di Jakarta.',
          ),
        },
        {
          kind: K.NewWord,
          word: '倒闭',
          example: say(
            ['那', '家', '饭馆', '开', '了', '三', '个', '月', '就', '倒闭', '了', '。'],
            'That restaurant closed down after three months.',
            'Restoran itu gulung tikar setelah tiga bulan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不至于',
          example: say(
            ['只是', '一', '次', '考试', '，', '不至于', '这么', '紧张', '吧', '？'],
            'It’s only one exam. Surely there’s no need to be so nervous?',
            'Cuma satu ujian, tidak sampai segugup itu, kan?',
          ),
        },
        {
          kind: K.Contrast,
          words: ['储蓄', '投资'],
          note: {
            en: '储蓄 is keeping money safe, usually in a bank, for small interest. 投资 is putting money into shares, funds or a business for higher returns, with risk.',
            id: '储蓄 berarti menyimpan uang dengan aman, biasanya di bank, dengan bunga kecil. 投资 berarti menanamkan uang di saham, reksa dana atau usaha demi hasil lebih tinggi, dengan risiko.',
          },
          sentence: say(
            ['他', '把', '一半', '的', '工资', '拿', '去', '投资', '了', '。'],
            'He put half his pay into investments.',
            'Dia menginvestasikan setengah gajinya.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['炒股', '风险', '很', '大', '，', '投资', '要', '理性', '。'],
            'Trading shares is risky; invest rationally.',
            'Main saham sangat berisiko; investasi harus rasional.',
          ),
          distractors: ['利息', '倒闭'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['储蓄', '的', '收益', '不', '高', '，', '可是', '很', '安全', '。'],
            'Savings don’t earn much, but they are safe.',
            'Hasil tabungan tidak tinggi, tapi aman.',
          ),
          distractors: ['股市', '不至于'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '的', '钱', '都', '存在', '银行', '吗', '？'],
            'Do you keep all your money in the bank?',
            'Apakah semua uangmu disimpan di bank?',
          ),
          options: [
            say(
              ['银行', '在', '学校', '东', '边', '。'],
              'The bank is east of the university.',
              'Banknya di sebelah timur kampus.',
            ),
            say(
              ['大', '部分', '储蓄', '，', '一', '小', '部分', '买', '基金', '。'],
              'Mostly savings, and a little in a fund.',
              'Sebagian besar ditabung, sebagian kecil dibelikan reksa dana.',
            ),
            say(['我', '没有', '中奖', '。'], 'I didn’t win.', 'Aku tidak menang.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['理财', '利息', '汇款', '倒闭'] },
      ],
    },
    {
      id: 'hsk6-u11-l5',
      title: { en: 'Reading: where did the money go?', id: 'Membaca: ke mana uangnya pergi?' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: MONTH },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔六级 434〕 算了: forget it; might as well',
              id: '〔六级 434〕 算了: sudahlah; lebih baik … saja',
            },
            pattern: '算了，……  /  ……算了',
            rule: {
              en: 'On its own, 算了 drops a plan or ends an argument: “forget it, never mind”. At the end of a sentence, ……算了 suggests the simplest way out: “might as well … and be done with it”.',
              id: 'Berdiri sendiri, 算了 membatalkan rencana atau mengakhiri perdebatan: “sudahlah, tidak apa-apa”. Di akhir kalimat, ……算了 menyarankan jalan paling mudah: “lebih baik … saja, selesai”.',
            },
            examples: [
              say(
                ['太', '贵', '了', '，', '算了', '，', '我们', '不', '买', '了', '。'],
                'It’s too expensive. Forget it, we won’t buy it.',
                'Terlalu mahal. Sudahlah, kita tidak beli.',
              ),
              say(
                ['这些', '旧', '衣服', '没有', '人', '穿', '，', '送', '人', '算了', '。'],
                'Nobody wears these old clothes; we might as well give them away.',
                'Baju lama ini tidak ada yang pakai, diberikan ke orang saja.',
              ),
              say(
                ['需要', '的', '东西', '就', '买', '，', '不', '需要', '的', '就', '算了', '。'],
                'Buy what you need, and forget what you don’t.',
                'Yang perlu ya beli, yang tidak perlu ya sudahlah.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔六级 449〕 V/Adj + 透 + 了: utterly, through and through',
              id: '〔六级 449〕 V/Adj + 透 + 了: benar-benar, sepenuhnya',
            },
            pattern: '动词 / 形容词 + 透 + 了',
            rule: {
              en: '透了 after a verb or adjective means “completely, to the core”. With feelings it is strong and usually negative: 后悔透了, 烦透了, 讨厌透了. With things it means soaked or ripe right through: 衣服湿透了.',
              id: '透了 setelah kata kerja atau kata sifat berarti “sepenuhnya, sampai ke dalam”. Untuk perasaan maknanya kuat dan biasanya negatif: 后悔透了, 烦透了, 讨厌透了. Untuk benda berarti basah atau matang sampai ke dalam: 衣服湿透了.',
            },
            examples: [
              say(
                ['我', '一', '冲动', '就', '买', '了', '很', '多', '衣服', '，', '现在', '后悔', '透', '了', '。'],
                'I bought lots of clothes on impulse and now I bitterly regret it.',
                'Aku membeli banyak baju karena impulsif, sekarang sangat menyesal.',
              ),
              say(
                ['这个', '月', '的', '账单', '太', '多', '了', '，', '他', '烦', '透', '了', '。'],
                'There were so many bills this month that he was fed up.',
                'Tagihan bulan ini terlalu banyak, dia benar-benar kesal.',
              ),
              say(
                ['下', '了', '一', '场', '大', '雨', '，', '我', '的', '衣服', '都', '湿', '透', '了', '。'],
                'It poured, and my clothes got soaked through.',
                'Hujan deras turun, bajuku basah kuyup.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: MONTH,
          question: {
            prompt: say(
              ['丽娜', '的', '钱', '为什么', '不', '多', '了', '？'],
              'Why is Rina’s money running low?',
              'Mengapa uang Rina tinggal sedikit?',
            ),
            options: [
              say(
                ['她', '一', '冲动', '买', '了', '很', '多', '衣服'],
                'She bought lots of clothes on impulse',
                'Dia membeli banyak baju karena impulsif',
              ),
              say(['她', '给', '家', '里', '汇款', '了'], 'She sent money home', 'Dia mengirim uang ke rumah'),
              say(['她', '买', '了', '股票'], 'She bought shares', 'Dia membeli saham'),
              say(['她', '的', '钱', '包', '丢', '了'], 'She lost her purse', 'Dompetnya hilang'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: MONTH,
          question: {
            prompt: say(
              ['李明', '建议', '丽娜', '先', '做', '什么', '？'],
              'What does Li Ming suggest Rina do first?',
              'Apa yang disarankan Li Ming untuk dilakukan Rina lebih dulu?',
            ),
            options: [
              say(['马上', '去', '炒股'], 'Start trading shares at once', 'Langsung main saham'),
              say(['换', '一', '个', '手机', '套餐'], 'Change her phone plan', 'Ganti paket ponsel'),
              say(['不', '买', '新', '衣服'], 'Stop buying clothes', 'Berhenti membeli baju'),
              say(
                ['把', '每', '个', '月', '的', '支出', '记', '下来'],
                'Write down her monthly spending',
                'Mencatat pengeluaran setiap bulan',
              ),
            ],
            answer: 3,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: MONTH,
          question: {
            prompt: say(
              ['李明', '觉得', '炒股', '怎么样', '？'],
              'What does Li Ming think of trading shares?',
              'Apa pendapat Li Ming tentang main saham?',
            ),
            options: [
              say(
                ['收益', '很', '高', '，', '应该', '马上', '试'],
                'High returns; try it at once',
                'Untungnya besar, harus segera dicoba',
              ),
              say(
                ['风险', '很', '大', '，', '要', '先', '学', '理财'],
                'Very risky; learn to manage money first',
                'Sangat berisiko; belajar mengelola keuangan dulu',
              ),
              say(['只有', '老人', '才', '能', '炒股'], 'Only old people can do it', 'Hanya orang tua yang boleh'),
              say(['比', '储蓄', '更', '安全'], 'Safer than saving', 'Lebih aman daripada menabung'),
            ],
            answer: 1,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: MONTH,
          question: {
            prompt: say(
              ['最后', '丽娜', '决定', '怎么样', '？'],
              'What does Rina decide in the end?',
              'Apa keputusan Rina akhirnya?',
            ),
            options: [
              say(['以后', '不', '买', '衣服', '了'], 'Never buy clothes again', 'Tidak akan membeli baju lagi'),
              say(
                ['分期', '买', '新', '手机'],
                'Buy a new phone in instalments',
                'Membeli ponsel baru dengan mencicil',
              ),
              say(
                ['不', '买', '那个', '昂贵', '的', '新', '手机'],
                'Not to buy the expensive new phone',
                'Tidak membeli ponsel baru yang mahal itu',
              ),
              say(['把', '钱', '都', '拿', '去', '投资'], 'Invest all her money', 'Menginvestasikan semua uangnya'),
            ],
            answer: 2,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['你', '只顾', '便宜', '，', '可是', '很', '多', '东西', '都', '是', '多余', '的', '。'],
              'You only thought about the low prices, but a lot of it is stuff you don’t need.',
              'Kamu hanya memikirkan murahnya, padahal banyak barang yang tidak perlu.',
            ),
            say(
              ['股市', '风险', '很', '大', '，', '投资', '一定', '要', '理性', '。'],
              'The stock market is very risky; you must invest rationally.',
              'Pasar saham sangat berisiko; investasi harus rasional.',
            ),
          ],
          gaps: [
            { line: 0, index: 1, options: ['只顾', '算了', '不至于', '白白'] },
            { line: 0, index: 10, options: ['多余', '实惠', '齐全', '昂贵'] },
            { line: 1, index: 0, options: ['股市', '账单', '套餐', '发票'] },
            { line: 1, index: 8, options: ['理性', '冲动', '小气', '剩余'] },
          ],
        },
      ],
    },
    {
      id: 'hsk6-u11-l6',
      title: { en: 'Listening: a lucky draw', id: 'Mendengar: undian berhadiah' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: DRAW,
          question: {
            prompt: say(
              ['李明', '中', '了', '什么', '奖', '？'],
              'What did Li Ming win?',
              'Apa yang dimenangkan Li Ming?',
            ),
            options: [
              say(['一', '台', '电视'], 'A television', 'Sebuah televisi'),
              say(['一', '张', '彩票'], 'A lottery ticket', 'Sebuah tiket lotre'),
              say(
                ['一', '张', '五', '百', '块', '的', '购物', '券'],
                'A 500-yuan shopping voucher',
                'Voucher belanja 500 yuan',
              ),
              say(['五', '百', '块', '钱'], '500 yuan in cash', 'Uang 500 yuan'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: DRAW,
          question: {
            prompt: say(
              ['李明', '想', '买', '什么', '？'],
              'What does Li Ming want to buy?',
              'Apa yang ingin dibeli Li Ming?',
            ),
            options: [
              say(['给', '妈妈', '的', '礼物'], 'A present for his mum', 'Hadiah untuk ibunya'),
              say(['新', '手机'], 'A new phone', 'Ponsel baru'),
              say(['自己', '的', '衣服'], 'Clothes for himself', 'Baju untuk dirinya'),
              say(['彩票'], 'Lottery tickets', 'Tiket lotre'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: DRAW,
          question: {
            prompt: say(
              ['丽娜', '最后', '决定', '怎么', '做', '？'],
              'What does Rina decide to do in the end?',
              'Apa yang akhirnya diputuskan Rina?',
            ),
            options: [
              say(['也', '去', '抽奖'], 'Enter the draw too', 'Ikut undian juga'),
              say(['买', '彩票'], 'Buy a lottery ticket', 'Membeli lotre'),
              say(
                ['和', '李明', '去', '买', '礼物'],
                'Go present shopping with Li Ming',
                'Pergi membeli hadiah dengan Li Ming',
              ),
              say(['把', '钱', '存在', '银行'], 'Keep her money in the bank', 'Menyimpan uangnya di bank'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['李明', '在', '百货', '商店', '抽奖', '。'],
              'Li Ming enters a lucky draw at a department store.',
              'Li Ming ikut undian di toserba.',
            ),
            say(
              ['他', '中', '了', '一', '张', '购物', '券', '。'],
              'He wins a shopping voucher.',
              'Dia memenangkan voucher belanja.',
            ),
            say(
              ['他', '打算', '给', '妈妈', '买', '礼物', '。'],
              'He plans to buy his mum a present.',
              'Dia berencana membelikan ibunya hadiah.',
            ),
            say(
              ['丽娜', '也', '想', '买', '彩票', '。'],
              'Rina wants to buy a lottery ticket too.',
              'Rina juga ingin membeli lotre.',
            ),
            say(
              ['听', '了', '李明', '的话', '，', '她', '决定', '把', '钱', '存', '起来', '。'],
              'After hearing Li Ming, she decides to save her money.',
              'Setelah mendengar Li Ming, dia memutuskan menabung uangnya.',
            ),
          ],
          hint: { en: 'Put the story in order.', id: 'Urutkan ceritanya.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['需要', '的', '东西', '就', '买', '，', '不', '需要', '的', '就', '算了', '。'],
            'Buy what you need, and forget what you don’t.',
            'Yang perlu ya beli, yang tidak perlu ya sudahlah.',
          ),
        },
      ],
    },
    {
      id: 'hsk6-u11-l7',
      title: { en: 'Writing: how I manage money', id: 'Menulis: caraku mengatur uang' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['丽娜', '这个', '月', '的', '钱', '花', '得', '很', '快', '。'],
              'Rina spent her money fast this month.',
              'Uang Rina bulan ini cepat habis.',
            ),
            say(
              ['她', '看', '到', '打折', '就', '冲动', '，', '买', '了', '很', '多', '多余', '的', '东西', '。'],
              'Seeing sales, she bought lots of things she didn’t need.',
              'Melihat diskon dia jadi impulsif dan membeli banyak barang yang tidak perlu.',
            ),
            say(
              ['李明', '让', '她', '把', '每', '个', '月', '的', '支出', '记', '下来', '。'],
              'Li Ming told her to write down her monthly spending.',
              'Li Ming menyuruhnya mencatat pengeluaran setiap bulan.',
            ),
            say(
              ['她', '发现', '手机', '套餐', '每', '个', '月', '也', '要', '扣', '不', '少', '钱', '。'],
              'She found her phone plan also takes a fair bit each month.',
              'Dia menyadari paket ponselnya juga memotong cukup banyak uang setiap bulan.',
            ),
            say(
              ['现在', '她', '把', '剩余', '的', '钱', '存在', '银行', '。'],
              'Now she keeps what is left in the bank.',
              'Sekarang dia menyimpan sisa uangnya di bank.',
            ),
            say(
              ['她', '觉得', '自己', '理财', '越', '来', '越', '理性', '了', '。'],
              'She feels she manages money more and more rationally.',
              'Dia merasa makin rasional dalam mengelola keuangan.',
            ),
          ],
          removed: [1, 3],
          extra: [
            say(
              ['北京', '的', '地铁', '每', '天', '有', '很', '多', '人', '。'],
              'Beijing’s metro is crowded every day.',
              'Kereta bawah tanah Beijing ramai setiap hari.',
            ),
          ],
        },
        { kind: K.Retell, passage: DRESS, keywords: ['昂贵', '冲动', '下单', '白白', '理性'] },
        {
          kind: K.Compose,
          word: '只顾',
          model: say(
            ['他', '只顾', '工作', '，', '很', '少', '休息', '。'],
            'He thinks only of work and rarely rests.',
            'Dia hanya memikirkan pekerjaan dan jarang istirahat.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'How do you manage your money? Write about your biggest expenses, whether you save or invest, and one money mistake you learned from. Write at least 150 characters.',
            id: 'Bagaimana caramu mengatur uang? Tulis tentang pengeluaran terbesarmu, apakah kamu menabung atau berinvestasi, dan satu kesalahan soal uang yang menjadi pelajaran. Tulis minimal 150 karakter.',
          },
          minChars: 150,
          targets: ['支出', '储蓄', '冲动'],
          checklist: [
            { en: 'I named my biggest expenses.', id: 'Aku menyebutkan pengeluaran terbesarku.' },
            {
              en: 'I said whether I save or invest, and why.',
              id: 'Aku menyebutkan apakah aku menabung atau berinvestasi, dan alasannya.',
            },
            {
              en: 'I told one money mistake and what I learned.',
              id: 'Aku menceritakan satu kesalahan soal uang dan pelajarannya.',
            },
            { en: 'I used 算了 or 不至于.', id: 'Aku memakai 算了 atau 不至于.' },
          ],
          model: [
            say(
              [
                '我',
                '是',
                '一',
                '个',
                '大学生',
                '，',
                '每',
                '个',
                '月',
                '的',
                '支出',
                '主要',
                '是',
                '房租',
                '，',
                '吃',
                '饭',
                '和',
                '交通',
                '。',
              ],
              'I am a university student; my monthly expenses are mainly rent, food and transport.',
              'Aku mahasiswa; pengeluaran bulananku terutama sewa, makan dan transportasi.',
            ),
            say(
              [
                '以前',
                '我',
                '不',
                '太',
                '会',
                '理财',
                '，',
                '常常',
                '到',
                '了',
                '月',
                '底',
                '就',
                '没有',
                '钱',
                '了',
                '。',
              ],
              'I used to be bad with money and was often broke by the end of the month.',
              'Dulu aku kurang pandai mengatur uang, sering kehabisan uang di akhir bulan.',
            ),
            say(
              [
                '有',
                '一',
                '次',
                '，',
                '我',
                '看',
                '到',
                '网上',
                '打折',
                '，',
                '一',
                '冲动',
                '就',
                '下单',
                '买',
                '了',
                '一',
                '台',
                '昂贵',
                '的',
                '电脑',
                '。',
              ],
              'Once I saw an online sale and on impulse ordered an expensive computer.',
              'Suatu kali aku melihat diskon online dan karena impulsif memesan komputer yang mahal.',
            ),
            say(
              [
                '后来',
                '发现',
                '自己',
                '根本',
                '用',
                '不',
                '了_liao',
                '那么',
                '多',
                '功能',
                '，',
                '钱',
                '白白',
                '花',
                '了',
                '。',
              ],
              'Later I found I couldn’t use most of its features, so the money was wasted.',
              'Belakangan aku sadar tidak bisa memakai fitur sebanyak itu, uangnya terbuang sia-sia.',
            ),
            say(
              [
                '从',
                '那',
                '以后',
                '，',
                '我',
                '每',
                '个',
                '月',
                '都',
                '把',
                '支出',
                '记',
                '下来',
                '，',
                '剩余',
                '的',
                '钱',
                '一',
                '部分',
                '储蓄',
                '，',
                '一',
                '部分',
                '买',
                '基金',
                '。',
              ],
              'Since then I write down my spending each month and split what is left between savings and a fund.',
              'Sejak itu aku mencatat pengeluaran setiap bulan, sisanya sebagian ditabung, sebagian dibelikan reksa dana.',
            ),
            say(
              [
                '朋友',
                '说',
                '我',
                '变',
                '小气',
                '了',
                '，',
                '我',
                '觉得',
                '不至于',
                '，',
                '需要',
                '的',
                '东西',
                '我',
                '还是',
                '会',
                '买',
                '。',
              ],
              'Friends say I’ve become stingy; I don’t think it’s that bad. I still buy what I need.',
              'Teman bilang aku jadi pelit; menurutku tidak sampai begitu, barang yang perlu tetap kubeli.',
            ),
            say(
              ['不', '需要', '的', '东西', '，', '看', '看', '就', '算了', '。'],
              'Things I don’t need, I just look at and let go.',
              'Barang yang tidak perlu, cukup dilihat saja.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk6-u11-l8',
      title: { en: 'Review: money matters', id: 'Ulasan: urusan uang' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '收益', options: ['收益', '利息', '金额'] },
        { kind: K.Listen, word: '投资', options: ['投资', '头发', '图书'] },
        {
          kind: K.Collocate,
          pairs: [
            ['付', '款'],
            ['理性', '消费'],
            ['保管', '财物'],
            ['开', '发票'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['剩余', '多余'],
          note: {
            en: '剩余 is what is left after using some (剩余的钱). 多余 is more than needed, often unwanted (多余的东西).',
            id: '剩余 adalah yang tersisa setelah sebagian dipakai (剩余的钱). 多余 adalah yang melebihi kebutuhan, sering tidak diinginkan (多余的东西).',
          },
          sentence: say(
            ['你', '别', '说', '多余', '的话', '。'],
            'Don’t say more than you need to.',
            'Jangan bicara yang tidak perlu.',
          ),
        },
        {
          kind: K.Compose,
          word: '实惠',
          model: say(
            ['这', '家', '饭馆', '的', '套餐', '很', '实惠', '。'],
            'This restaurant’s set meals are good value.',
            'Paket di restoran ini sangat hemat.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '每', '个', '月', '给', '家', '里', '汇款', '。'],
            'She sends money home every month.',
            'Dia mengirim uang ke rumah setiap bulan.',
          ),
          distractors: ['倒闭', '彩票'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '把', '钱', '都', '花', '光', '了', '吗', '？'],
            'Have you spent all your money?',
            'Apakah uangmu sudah habis semua?',
          ),
          options: [
            say(['我', '在', '吃', '饭', '。'], 'I’m eating.', 'Aku sedang makan.'),
            say(
              ['不至于', '，', '余额', '还', '有', '三', '百', '块', '。'],
              'Not quite. I still have three hundred yuan.',
              'Tidak sampai, saldonya masih tiga ratus yuan.',
            ),
            say(['我', '喜欢', '买', '彩票', '。'], 'I like buying lottery tickets.', 'Aku suka beli lotre.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['套餐', '账单', '扣', '白白'] },
        { kind: K.Listen, word: '储蓄', options: ['储蓄', '出去', '除夕'] },
        { kind: K.Match, words: ['股市', '炒股', '资产', '占有', '抽奖'] },
      ],
    },
  ],
};
