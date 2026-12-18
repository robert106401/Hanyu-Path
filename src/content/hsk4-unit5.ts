import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U5_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U5_TEXT: Passage = {
  title: { en: 'My first online order', id: 'Belanja online pertamaku' },
  lines: [
    { sentence: say(['来', '中国', '以前', '，', '我', '很', '少', '网购', '。'], 'Before coming to China I rarely shopped online.', 'Sebelum datang ke Tiongkok, aku jarang belanja online.') },
    { sentence: say(['现在', '我', '差不多', '每', '个', '星期', '都', '在', '网上', '购买', '东西', '。'], 'Now I buy things online almost every week.', 'Sekarang hampir setiap minggu aku membeli barang online.') },
    { sentence: say(['跟', '商店', '相比', '，', '网上', '的', '商品', '又', '多', '又', '便宜', '，', '还', '常常', '打折', '。'], 'Compared with shops, online goods are plentiful and cheap, and often on sale.', 'Dibandingkan toko, barang online banyak, murah, dan sering diskon.') },
    { sentence: say(['上', '个', '月', '，', '我', '在', '网上', '看', '到', '一', '双', '运动', '鞋', '，', '价格', '只_zhi', '有', '商店', '的', '一半', '。'], 'Last month I saw a pair of trainers online at half the shop price.', 'Bulan lalu aku melihat sepasang sepatu olahraga online, harganya setengah dari harga toko.') },
    { sentence: say(['我', '马上', '就', '买', '了', '，', '第', '二', '天', '快递', '就', '送', '到', '了', '。'], 'I bought them at once, and the courier delivered them the next day.', 'Aku langsung membelinya, besoknya kurir sudah mengantarnya.') },
    { sentence: say(['鞋', '好看', '是', '好看', '，', '就', '是', '质量', '不', '太', '好', '，', '穿', '了', '一', '个', '星期', '就', '坏', '了', '。'], 'They looked nice all right, but the quality wasn\'t good; they broke after a week.', 'Sepatunya memang bagus, tapi kualitasnya kurang; baru seminggu dipakai sudah rusak.') },
    { sentence: say(['李明', '说', '，', '这么', '便宜', '的', '牌子', '鞋', '，', '可能', '是', '假', '的', '。'], 'Li Ming said brand-name shoes that cheap might be fake.', 'Li Ming bilang sepatu bermerek semurah itu mungkin palsu.') },
    { sentence: say(['我', '有点儿', '生气', '，', '可是', '坏', '了', '就', '坏', '了', '吧', '，', '以后', '注意', '就', '行', '了', '。'], 'I was a bit annoyed, but if they\'re broken, so be it; I\'ll just be careful next time.', 'Aku agak kesal, tapi kalau sudah rusak ya sudahlah, lain kali hati-hati saja.') },
    { sentence: say(['现在', '买', '东西', '以前', '，', '我', '会', '先', '看', '看', '别的', '顾客', '怎么', '说', '。'], 'Now before buying, I first look at what other customers say.', 'Sekarang sebelum membeli, aku melihat dulu apa kata pembeli lain.') },
    { sentence: say(['有', '时候', '我', '也', '去', '市场', '逛', '逛', '，', '在', '那儿', '可以', '直接', '看', '到', '东西', '的', '质量', '。'], 'Sometimes I also stroll round the market, where I can see the quality for myself.', 'Kadang aku juga jalan-jalan ke pasar, di sana aku bisa langsung melihat kualitas barangnya.') },
  ],
};

/** HSK4_U5_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U5_TALK: Passage = {
  title: { en: 'At the market', id: 'Di pasar' },
  lines: [
    { speaker: Character.Rina, sentence: say(['李明', '，', '这个', '市场', '真', '大', '！', '东西', '也', '不', '贵', '。'], 'Li Ming, this market is huge! And things aren\'t expensive.', 'Li Ming, pasar ini besar sekali! Barangnya juga tidak mahal.') },
    { speaker: Character.Li, sentence: say(['是', '啊', '，', '你', '看', '这些', '水果', '，', '比', '超市', '便宜', '多', '了', '。'], 'Yes, look at this fruit. It\'s much cheaper than the supermarket.', 'Iya, lihat buah-buahan ini, jauh lebih murah daripada supermarket.') },
    { speaker: Character.Rina, sentence: say(['我', '想', '买', '一点儿', '。', '可以', '用', '手机', '支付', '吗', '？'], 'I\'d like to buy some. Can I pay by phone?', 'Aku mau beli sedikit. Boleh bayar pakai ponsel?') },
    { speaker: Character.Li, sentence: say(['可以', '，', '这里', '也', '有', '很', '多', '人', '用', '现金', '。'], 'Yes, and lots of people here use cash too.', 'Boleh, di sini juga banyak yang pakai uang tunai.') },
    { speaker: Character.Rina, sentence: say(['我', '今天', '没有', '带', '零钱', '，', '还是', '用', '手机', '付', '吧', '。'], 'I didn\'t bring any change today, so I\'ll pay by phone.', 'Hari ini aku tidak bawa uang kecil, pakai ponsel saja.') },
    { speaker: Character.Li, sentence: say(['好', '，', '结账', '以后', '，', '我们', '再', '去', '那边', '逛', '逛', '。'], 'OK. After we pay, let\'s go and look round over there.', 'Oke, setelah bayar, kita jalan-jalan ke sebelah sana.') },
    { speaker: Character.Rina, sentence: say(['那边', '的', '东西', '要', '收费', '吗', '？'], 'Do you have to pay for things over there?', 'Barang di sebelah sana harus bayar?') },
    { speaker: Character.Li, sentence: say(['不用', '，', '那边', '有', '免费', '的', '茶', '，', '大家', '都', '可以', '喝', '。'], 'No, there\'s free tea over there that anyone can drink.', 'Tidak, di sana ada teh gratis, siapa saja boleh minum.') },
  ],
};

/**
 * HSK4_UNIT5 teaches online shopping, prices and delivery.
 * Story: Rina shops online in China for the first time, compares prices with
 * the shops, finds a discount whose quality is only so-so, waits for a parcel
 * and pays by phone, then strolls round a market with Li Ming.
 * Grammar: 四级 293, 294, 308, 324. Syllabus tasks: comparing goods, reading a
 * delivery notice. All text is original.
 */
export const HSK4_UNIT5: Unit = {
  id: 'hsk4-u5',
  level: 4,
  title: { en: 'Online shopping & delivery', id: 'Belanja daring & kiriman' },
  scene: {
    en: 'Compare prices and quality, wait for a parcel, and pay by phone or in cash',
    id: 'Bandingkan harga dan kualitas, tunggu paket, lalu bayar dengan ponsel atau tunai',
  },
  goal: {
    en: 'I can compare prices and quality when I shop online, follow a delivery and choose how to pay.',
    id: 'Saya bisa membandingkan harga dan kualitas saat belanja online, memantau kiriman, dan memilih cara bayar.',
  },
  emblem: '网购',
  lessons: [
    {
      id: 'hsk4-u5-l1',
      title: { en: 'My first online order', id: 'Pesanan daring pertamaku' },
      teaches: ['网购', '购物', '商品', '购买'],
      exercises: [
        {
          kind: K.NewWord,
          word: '网购',
          example: say(['丽娜', '第', '一', '次', '网购', '。'], 'Rina shops online for the first time.', 'Rina belanja daring untuk pertama kali.'),
        },
        {
          kind: K.NewWord,
          word: '购物',
          example: say(
            ['周末', '我', '喜欢', '去', '商场', '购物', '。'],
            'I like going shopping at the mall at weekends.',
            'Saya suka berbelanja di mal pada akhir pekan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '网购', options: ['网购', '购物', '手机'] },
        {
          kind: K.NewWord,
          word: '商品',
          example: say(['网上', '的', '商品', '很', '多', '。'], 'There are lots of goods online.', 'Barang di internet sangat banyak.'),
        },
        {
          kind: K.NewWord,
          word: '购买',
          example: say(
            ['你', '可以', '在', '网上', '购买', '这个', '商品', '。'],
            'You can buy this product online.',
            'Kamu bisa membeli produk ini secara daring.',
          ),
        },
        { kind: K.Listen, word: '商品', options: ['商品', '购买', '网购'] },
        {
          kind: K.Build,
          sentence: say(
            ['现在', '很', '多', '人', '在', '网上', '购物', '。'],
            'These days lots of people shop online.',
            'Sekarang banyak orang berbelanja daring.',
          ),
          distractors: ['商品', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '在', '网上', '买', '过', '东西', '吗', '？'], 'Have you ever bought anything online?', 'Kamu pernah beli barang di internet?'),
          options: [
            say(
              ['买', '过', '，', '网上', '的', '商品', '很', '多', '。'],
              'Yes, there are lots of goods online.',
              'Pernah, barang di internet banyak sekali.',
            ),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(['商品', '在', '商场', '里', '。'], 'The goods are in the mall.', 'Barangnya ada di mal.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '购买', options: ['购买', '购物', '网购'] },
        { kind: K.Tone, word: '网购', options: ['wǎnggòu', 'wánggòu', 'wànggōu'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '第', '一', '次', '在', '网上', '购买', '东西', '。'],
            "It's my first time buying something online.",
            'Ini pertama kali saya membeli barang secara daring.',
          ),
        },
        { kind: K.Write, word: '购物', char: '购' },
        { kind: K.Match, words: ['网购', '购物', '购买', '商品', '手机'] },
      ],
    },
    {
      id: 'hsk4-u5-l2',
      title: { en: 'Which one is cheaper?', id: 'Mana yang lebih murah?' },
      teaches: ['价格', '价钱', '低价', '高价', '相比'],
      exercises: [
        {
          kind: K.NewWord,
          word: '价格',
          example: say(['这', '件', '衣服', '的', '价格', '是', '多少', '？'], 'What is the price of this piece of clothing?', 'Berapa harga baju ini?'),
        },
        {
          kind: K.NewWord,
          word: '价钱',
          example: say(['价钱', '不', '贵', '，', '我', '买', '了', '。'], "The price wasn't high, so I bought it.", 'Harganya tidak mahal, jadi saya beli.'),
        },
        { kind: K.ChooseMeaning, word: '价格', options: ['价格', '商品', '购物'] },
        {
          kind: K.NewWord,
          word: '低价',
          example: say(['这', '家', '店', '的', '商品', '都', '是', '低价', '。'], 'Everything in this shop is low-priced.', 'Semua barang di toko ini harganya murah.'),
        },
        {
          kind: K.NewWord,
          word: '高价',
          example: say(['我', '不', '想', '用', '高价', '买', '手机', '。'], "I don't want to pay a high price for a phone.", 'Saya tidak mau membeli ponsel dengan harga mahal.'),
        },
        { kind: K.Listen, word: '低价', options: ['低价', '高价', '价格'] },
        {
          kind: K.NewWord,
          word: '相比',
          example: say(['跟', '商店', '相比', '，', '网上', '更', '便宜', '。'], 'Compared with the shops, it is cheaper online.', 'Dibandingkan toko, di internet lebih murah.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 308〕跟……相比: compared with …', id: '〔四级 308〕跟……相比: dibandingkan dengan …' },
            pattern: '跟 + A + 相比，B + (更) + adjective',
            rule: {
              en: 'Put what you compare against between 跟 and 相比, then say how the other one is: 跟商店相比，网上更便宜 is "compared with the shops, online is cheaper".',
              id: 'Taruh pembandingnya di antara 跟 dan 相比, lalu katakan bagaimana yang lain: 跟商店相比，网上更便宜 artinya "dibandingkan toko, di internet lebih murah".',
            },
            examples: [
              say(
                ['跟', '商店', '相比', '，', '网上', '的', '东西', '更', '便宜', '。'],
                'Compared with the shops, things online are cheaper.',
                'Dibandingkan toko, barang di internet lebih murah.',
              ),
              say(
                ['跟', '去年', '相比', '，', '手机', '的', '价钱', '高', '了', '。'],
                'Compared with last year, phone prices have gone up.',
                'Dibandingkan tahun lalu, harga ponsel naik.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['跟', '商店', '相比', '，', '网上', '的', '东西', '更', '便宜', '。'],
            'Compared with the shops, things online are cheaper.',
            'Dibandingkan toko, barang di internet lebih murah.',
          ),
          distractors: ['高价', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这', '两', '个', '手机', '，', '哪', '个', '更', '便宜', '？'], 'Of these two phones, which is cheaper?', 'Dari dua ponsel ini, mana yang lebih murah?'),
          options: [
            say(
              ['跟', '白色', '的', '相比', '，', '黑色', '的', '更', '便宜', '。'],
              'Compared with the white one, the black one is cheaper.',
              'Dibandingkan yang putih, yang hitam lebih murah.',
            ),
            say(['我', '有', '两', '个', '手机', '。'], 'I have two phones.', 'Saya punya dua ponsel.'),
            say(['手机', '在', '桌子', '上', '。'], 'The phone is on the table.', 'Ponselnya di atas meja.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '相比', options: ['相比', '价格', '高价'] },
        { kind: K.Tone, word: '价格', options: ['jiàgé', 'jiāgé', 'jiàgè'] },
        {
          kind: K.Speak,
          sentence: say(['跟', '商店', '相比', '，', '网上', '更', '便宜', '。'], 'Compared with the shops, it is cheaper online.', 'Dibandingkan toko, di internet lebih murah.'),
        },
        { kind: K.Write, word: '价格', char: '价' },
        { kind: K.Match, words: ['价格', '价钱', '低价', '高价', '相比'] },
      ],
    },
    {
      id: 'hsk4-u5-l3',
      title: { en: 'On sale, but is it good?', id: 'Diskon, tapi bagus tidak?' },
      teaches: ['打折', '降价', '质量', '假', '牌子', '牌'],
      exercises: [
        {
          kind: K.NewWord,
          word: '打折',
          example: say(['这', '件', '衣服', '打折', '了', '。'], 'This piece of clothing is on sale.', 'Baju ini sedang diskon.'),
        },
        {
          kind: K.NewWord,
          word: '降价',
          example: say(['手机', '降价', '了', '，', '现在', '很', '便宜', '。'], 'The phone has come down in price; it is cheap now.', 'Ponselnya turun harga, sekarang murah.'),
        },
        { kind: K.ChooseMeaning, word: '打折', options: ['打折', '降价', '质量'] },
        {
          kind: K.NewWord,
          word: '质量',
          example: say(['这', '双', '鞋', '质量', '很', '好', '。'], 'This pair of shoes is good quality.', 'Kualitas sepatu ini sangat bagus.'),
        },
        {
          kind: K.NewWord,
          word: '假',
          example: say(['这个', '手机', '是', '假', '的', '。'], 'This phone is a fake.', 'Ponsel ini palsu.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 324〕X是X，就是……: X all right, but …', id: '〔四级 324〕X是X，就是……: memang X, tapi …' },
            pattern: 'adjective + 是 + adjective，就是 / 可是 + …',
            rule: {
              en: 'Say a word, 是, and the same word again to admit it is true, then add the problem: 便宜是便宜，就是质量一般 is "it is cheap all right, but the quality is only so-so".',
              id: 'Ucapkan satu kata, 是, lalu kata yang sama untuk mengakui hal itu, kemudian tambahkan masalahnya: 便宜是便宜，就是质量一般 artinya "memang murah, tapi kualitasnya biasa saja".',
            },
            examples: [
              say(
                ['这', '件', '衣服', '便宜', '是', '便宜', '，', '就', '是', '质量', '一般', '。'],
                'This piece of clothing is cheap all right, but the quality is only so-so.',
                'Baju ini memang murah, tapi kualitasnya biasa saja.',
              ),
              say(
                ['网购', '方便', '是', '方便', '，', '可是', '有时', '会', '买', '到', '假', '的', '。'],
                'Online shopping is convenient all right, but sometimes you get fakes.',
                'Belanja daring memang praktis, tapi kadang dapat barang palsu.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '牌子',
          example: say(['你', '喜欢', '什么', '牌子', '的', '手机', '？'], 'What brand of phone do you like?', 'Kamu suka ponsel merek apa?'),
        },
        {
          kind: K.NewWord,
          word: '牌',
          example: say(['商店', '门口', '的', '牌', '上', '写', '着', '打折', '。'], 'The sign at the shop door says "sale".', 'Papan di depan toko bertuliskan "diskon".'),
        },
        { kind: K.Listen, word: '牌子', options: ['牌子', '质量', '打折'] },
        {
          kind: K.Build,
          sentence: say(
            ['这', '件', '衣服', '便宜', '是', '便宜', '，', '就', '是', '质量', '一般', '。'],
            'This piece of clothing is cheap all right, but the quality is only so-so.',
            'Baju ini memang murah, tapi kualitasnya biasa saja.',
          ),
          distractors: ['牌子', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这个', '牌子', '的', '鞋', '怎么样', '？'], 'What are the shoes of this brand like?', 'Bagaimana sepatu merek ini?'),
          options: [
            say(
              ['好看', '是', '好看', '，', '可是', '有点儿', '贵', '。'],
              "They look nice all right, but they're a bit expensive.",
              'Memang bagus, tapi agak mahal.',
            ),
            say(['我', '的', '鞋', '在', '门口', '。'], 'My shoes are by the door.', 'Sepatu saya di depan pintu.'),
            say(['这', '是', '一', '个', '牌', '。'], 'This is a sign.', 'Ini sebuah papan.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '质量', options: ['质量', '牌子', '降价'] },
        { kind: K.Tone, word: '打折', options: ['dǎzhé', 'dàzhé', 'dǎzhè'] },
        {
          kind: K.Speak,
          sentence: say(['手机', '降价', '了', '，', '质量', '也', '很', '好', '。'], 'The phone is cheaper now, and the quality is good too.', 'Ponselnya turun harga, kualitasnya juga bagus.'),
        },
        { kind: K.Write, word: '牌', char: '牌' },
        { kind: K.Match, words: ['打折', '降价', '质量', '假', '牌子'] },
      ],
    },
    {
      id: 'hsk4-u5-l4',
      title: { en: 'Waiting for my parcel', id: 'Menunggu paketku' },
      teaches: ['快递', '地址', '货', '顾客', '直接'],
      exercises: [
        {
          kind: K.NewWord,
          word: '快递',
          example: say(['我', '的', '快递', '到', '了', '。'], 'My parcel has arrived.', 'Paket saya sudah sampai.'),
        },
        {
          kind: K.NewWord,
          word: '地址',
          example: say(['请', '写', '你', '的', '地址', '和', '电话', '。'], 'Please write your address and phone number.', 'Silakan tulis alamat dan nomor teleponmu.'),
        },
        { kind: K.ChooseMeaning, word: '快递', options: ['快递', '地址', '手机'] },
        {
          kind: K.NewWord,
          word: '货',
          example: say(['这', '家', '店', '明天', '有', '新', '货', '。'], 'This shop gets new stock tomorrow.', 'Toko ini kedatangan barang baru besok.'),
        },
        {
          kind: K.NewWord,
          word: '顾客',
          example: say(['顾客', '很', '多', '，', '快递', '有点儿', '慢', '。'], 'There are lots of customers, so delivery is a bit slow.', 'Pelanggannya banyak, jadi kirimannya agak lambat.'),
        },
        {
          kind: K.NewWord,
          word: '直接',
          example: say(['快递', '可以', '直接', '送', '到', '家', '。'], 'The parcel can be delivered straight to your home.', 'Paketnya bisa langsung diantar ke rumah.'),
        },
        { kind: K.Listen, word: '顾客', options: ['顾客', '快递', '直接'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 293〕X就X吧: let it be X', id: '〔四级 293〕X就X吧: biarlah X' },
            pattern: 'adjective + 就 + adjective + (一点儿) + 吧',
            rule: {
              en: 'Repeat a word around 就 and end with 吧 to accept something that is not ideal: 慢就慢吧 is "so it\'s slow, never mind".',
              id: 'Ulangi satu kata di sekitar 就 lalu akhiri dengan 吧 untuk menerima hal yang kurang ideal: 慢就慢吧 artinya "lambat ya biarlah".',
            },
            examples: [
              say(['慢', '就', '慢', '吧', '，', '便宜', '就', '好', '。'], "So it's slow, never mind; it's cheap, that's what matters.", 'Lambat ya biarlah, yang penting murah.'),
              say(
                ['贵', '就', '贵', '一点儿', '吧', '，', '质量', '好', '就', '行', '。'],
                "So it's a bit pricey, fine; as long as the quality is good.",
                'Agak mahal ya biarlah, asal kualitasnya bagus.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['请', '把', '快递', '放', '在', '门口', '。'], 'Please leave the parcel at the door.', 'Tolong taruh paketnya di depan pintu.'),
          distractors: ['地址', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            [
              '顾客', '您', '好', '！', '您', '的', '快递', '明天', '上午', '送', '到', '。',
              '如果', '家', '里', '没有', '人', '，', '我们', '会', '把', '它', '放', '在', '门口', '。',
              '快递', '什么', '时候', '到', '？',
            ],
            'Dear customer: your parcel will be delivered tomorrow morning. If nobody is home, we will leave it at the door. When will the parcel arrive?',
            'Pelanggan yang terhormat: paket Anda diantar besok pagi. Jika tidak ada orang di rumah, kami akan menaruhnya di depan pintu. Kapan paketnya sampai?',
          ),
          options: [
            say(['明天', '上午', '。'], 'Tomorrow morning.', 'Besok pagi.'),
            say(['今天', '晚上', '。'], 'This evening.', 'Malam ini.'),
            say(['明天', '下午', '。'], 'Tomorrow afternoon.', 'Besok sore.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['快递', '有点儿', '慢', '，', '怎么办', '？'], 'The delivery is a bit slow. What can we do?', 'Kirimannya agak lambat, bagaimana ini?'),
          options: [
            say(['慢', '就', '慢', '吧', '，', '我', '不', '急', '。'], "So it's slow, never mind. I'm in no hurry.", 'Lambat ya biarlah, saya tidak buru-buru.'),
            say(['我', '的', '地址', '在', '北京', '。'], 'My address is in Beijing.', 'Alamat saya di Beijing.'),
            say(['顾客', '很', '喜欢', '它', '。'], 'Customers like it a lot.', 'Pelanggan sangat menyukainya.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '地址', options: ['地址', '直接', '货'] },
        { kind: K.Tone, word: '直接', options: ['zhíjiē', 'zhījiē', 'zhíjié'] },
        { kind: K.Speak, sentence: say(['请', '写', '你', '的', '地址', '。'], 'Please write your address.', 'Silakan tulis alamatmu.') },
        { kind: K.Write, word: '地址', char: '址' },
        { kind: K.Match, words: ['快递', '地址', '货', '顾客', '直接'] },
      ],
    },
    {
      id: 'hsk4-u5-l5',
      title: { en: 'Cash or phone?', id: 'Tunai atau ponsel?' },
      teaches: ['付', '现金', '零钱', '支付', '结账'],
      exercises: [
        { kind: K.NewWord, word: '付', example: say(['我', '来', '付', '钱', '。'], "I'll pay.", 'Saya yang bayar.') },
        {
          kind: K.NewWord,
          word: '现金',
          example: say(['现在', '很', '少', '有', '人', '用', '现金', '。'], 'Very few people use cash these days.', 'Sekarang sedikit sekali orang yang memakai uang tunai.'),
        },
        { kind: K.ChooseMeaning, word: '现金', options: ['现金', '零钱', '付'] },
        { kind: K.NewWord, word: '零钱', example: say(['你', '有', '零钱', '吗', '？'], 'Do you have any small change?', 'Kamu punya uang receh?') },
        {
          kind: K.NewWord,
          word: '支付',
          example: say(['在', '中国', '，', '可以', '用', '手机', '支付', '。'], 'In China you can pay by phone.', 'Di Tiongkok, kamu bisa membayar dengan ponsel.'),
        },
        {
          kind: K.NewWord,
          word: '结账',
          example: say(['吃', '完', '饭', '，', '我们', '去', '结账', '。'], 'After the meal we go and pay the bill.', 'Setelah makan, kami pergi membayar tagihan.'),
        },
        { kind: K.Listen, word: '零钱', options: ['零钱', '现金', '结账'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '没有', '零钱', '，', '可以', '扫码', '支付', '吗', '？'],
            "I don't have any change. Can I pay by scanning the code?",
            'Saya tidak punya uang receh, boleh bayar dengan pindai kode?',
          ),
          distractors: ['现金', '了'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '用', '现金', '还是', '手机', '支付', '？'], 'Do you pay in cash or by phone?', 'Kamu bayar tunai atau dengan ponsel?'),
          options: [
            say(['我', '用', '手机', '，', '很', '方便', '。'], 'By phone. It is very convenient.', 'Pakai ponsel, praktis sekali.'),
            say(['我', '没有', '手机', '号码', '。'], "I don't have a phone number.", 'Saya tidak punya nomor ponsel.'),
            say(['我', '去', '超市', '。'], "I'm going to the supermarket.", 'Saya pergi ke supermarket.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '结账', options: ['结账', '支付', '零钱'] },
        { kind: K.Tone, word: '现金', options: ['xiànjīn', 'xiānjīn', 'xiànjìn'] },
        { kind: K.Speak, sentence: say(['你', '好', '，', '我们', '结账', '。'], "Hello, we'd like to pay the bill.", 'Permisi, kami mau bayar.') },
        { kind: K.Write, word: '付', char: '付' },
        { kind: K.Match, words: ['支付', '付', '现金', '零钱', '结账'] },
      ],
    },
    {
      id: 'hsk4-u5-l6',
      title: { en: 'A stroll round the market', id: 'Jalan-jalan di pasar' },
      teaches: ['逛', '市场', '免费', '收费'],
      exercises: [
        {
          kind: K.NewWord,
          word: '逛',
          example: say(['周末', '我', '和', '同学', '去', '逛', '商店', '。'], 'At the weekend I go round the shops with a classmate.', 'Akhir pekan saya jalan-jalan ke toko dengan teman sekelas.'),
        },
        {
          kind: K.NewWord,
          word: '市场',
          example: say(['市场', '里', '的', '水果', '很', '新鲜', '。'], 'The fruit at the market is very fresh.', 'Buah di pasar sangat segar.'),
        },
        { kind: K.ChooseMeaning, word: '逛', options: ['逛', '市场', '免费'] },
        { kind: K.NewWord, word: '免费', example: say(['快递', '是', '免费', '的', '。'], 'Delivery is free.', 'Pengirimannya gratis.') },
        {
          kind: K.NewWord,
          word: '收费',
          example: say(['这个', '快递', '要', '收费', '吗', '？'], 'Is there a charge for this delivery?', 'Apakah pengiriman ini dikenai biaya?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 294〕X是X: did X, but …', id: '〔四级 294〕X是X: memang X, tapi …' },
            pattern: 'verb + 是 + verb (了)，可是 …',
            rule: {
              en: 'Say a verb, 是, and the verb again to admit something happened, then add what did not go as hoped: 逛是逛了，可是什么也没有买 is "we did look round, but we bought nothing".',
              id: 'Ucapkan kata kerja, 是, lalu kata kerja itu lagi untuk mengakui sesuatu terjadi, kemudian tambahkan yang tidak sesuai harapan: 逛是逛了，可是什么也没有买 artinya "memang sudah jalan-jalan, tapi tidak beli apa-apa".',
            },
            examples: [
              say(
                ['我们', '逛', '是', '逛', '了', '，', '可是', '什么', '也', '没有', '买', '。'],
                'We did look round, but we bought nothing.',
                'Kami memang sudah jalan-jalan, tapi tidak membeli apa-apa.',
              ),
              say(
                ['网购', '快', '是', '快', '，', '可是', '不', '能', '试', '衣服', '。'],
                'Online shopping is quick all right, but you cannot try clothes on.',
                'Belanja daring memang cepat, tapi tidak bisa mencoba baju.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '免费', options: ['免费', '收费', '市场'] },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '逛', '是', '逛', '了', '，', '可是', '什么', '也', '没有', '买', '。'],
            'We did look round, but we bought nothing.',
            'Kami memang sudah jalan-jalan, tapi tidak membeli apa-apa.',
          ),
          distractors: ['免费', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['送', '到', '家', '收费', '吗', '？'], 'Is there a charge to deliver it home?', 'Diantar ke rumah bayar tidak?'),
          options: [
            say(['不', '收费', '，', '是', '免费', '的', '。'], "There's no charge. It's free.", 'Tidak bayar, gratis.'),
            say(['我', '家', '在', '北京', '。'], 'My home is in Beijing.', 'Rumah saya di Beijing.'),
            say(['市场', '很', '大', '。'], 'The market is very big.', 'Pasarnya besar sekali.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '市场', options: ['市场', '收费', '逛'] },
        { kind: K.Tone, word: '逛', options: ['guàng', 'guāng', 'guǎng'] },
        { kind: K.Speak, sentence: say(['快递', '是', '免费', '的', '。'], 'Delivery is free.', 'Pengirimannya gratis.') },
        { kind: K.Write, word: '逛', char: '逛' },
        { kind: K.Match, words: ['逛', '市场', '收费', '免费', '商品'] },
      ],
    },
    {
      id: 'hsk4-u5-text',
      title: { en: 'Reading & writing: shopping online', id: 'Membaca & menulis: belanja online' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U5_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U5_TEXT,
          question: {
            prompt: say(['丽娜', '觉得', '网上', '的', '商品', '怎么样', '？'], 'What does Rina think of online goods?', 'Menurut Rina barang online bagaimana?'),
            options: [
              say(['又', '多', '又', '便宜'], 'Plentiful and cheap', 'Banyak dan murah'),
              say(['质量', '都', '很', '好'], 'The quality is always good', 'Kualitasnya selalu bagus'),
              say(['比', '商店', '贵'], 'Dearer than shops', 'Lebih mahal daripada toko'),
              say(['送', '得', '很', '慢'], 'Delivered slowly', 'Pengirimannya lambat'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U5_TEXT,
          question: {
            prompt: say(['那', '双', '运动', '鞋', '有', '什么', '问题', '？'], 'What was wrong with the trainers?', 'Apa masalah sepatu olahraga itu?'),
            options: [
              say(['太', '大', '了'], 'Too big', 'Terlalu besar'),
              say(['颜色', '不', '好看'], 'The colour was ugly', 'Warnanya jelek'),
              say(['质量', '不', '好', '，', '很', '快', '就', '坏', '了'], 'Poor quality, broke quickly', 'Kualitas buruk, cepat rusak'),
              say(['快递', '送', '错', '了'], 'The courier delivered the wrong item', 'Kurir salah kirim'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U5_TEXT,
          question: {
            prompt: say(['现在', '丽娜', '买', '东西', '以前', '会', '做', '什么', '？'], 'What does Rina do now before buying?', 'Apa yang dilakukan Rina sekarang sebelum membeli?'),
            options: [
              say(['问', '商店', '的', '人'], 'Ask the shop staff', 'Bertanya pada penjaga toko'),
              say(['先', '付', '一半', '的', '钱'], 'Pay half first', 'Membayar setengah dulu'),
              say(['只_zhi', '买', '打折', '的', '东西'], 'Only buy things on sale', 'Hanya membeli barang diskon'),
              say(['看', '看', '别的', '顾客', '怎么', '说'], 'See what other customers say', 'Melihat apa kata pembeli lain'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U5_TALK,
          question: {
            prompt: say(['丽娜', '为什么', '用', '手机', '付', '钱', '？'], 'Why does Rina pay by phone?', 'Mengapa Rina membayar pakai ponsel?'),
            options: [
              say(['市场', '不', '收', '现金'], 'The market doesn\'t take cash', 'Pasar tidak menerima uang tunai'),
              say(['她', '没有', '带', '零钱'], 'She didn\'t bring change', 'Dia tidak bawa uang kecil'),
              say(['手机', '支付', '更', '便宜'], 'Paying by phone is cheaper', 'Bayar pakai ponsel lebih murah'),
              say(['李明', '让', '她', '用', '手机'], 'Li Ming told her to', 'Li Ming menyuruhnya'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U5_TALK,
          question: {
            prompt: say(['那边', '有', '什么', '？'], 'What is over there?', 'Ada apa di sebelah sana?'),
            options: [
              say(['打折', '的', '水果'], 'Fruit on sale', 'Buah diskon'),
              say(['卖', '鞋', '的', '商店'], 'A shoe shop', 'Toko sepatu'),
              say(['免费', '的', '茶'], 'Free tea', 'Teh gratis'),
              say(['快递', '公司'], 'A courier company', 'Perusahaan kurir'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Order,
          items: [
            say(['丽娜', '在', '网上', '看', '到', '一', '双', '便宜', '的', '运动', '鞋', '。'], 'Rina saw a pair of cheap trainers online.', 'Rina melihat sepasang sepatu olahraga murah di internet.'),
            say(['她', '马上', '就', '买', '了', '。'], 'She bought them at once.', 'Dia langsung membelinya.'),
            say(['第', '二', '天', '，', '快递', '把', '鞋', '送', '到', '了', '。'], 'The next day the courier delivered the shoes.', 'Besoknya kurir mengantar sepatunya.'),
            say(['穿', '了', '一', '个', '星期', '，', '鞋', '就', '坏', '了', '。'], 'After a week of wearing them, the shoes broke.', 'Baru seminggu dipakai, sepatunya rusak.'),
          ],
          hint: { en: 'Put Rina\'s online order in order.', id: 'Urutkan cerita belanja online Rina.' },
        },
        {
          kind: K.Compose,
          word: '相比',
          model: say(['跟', '去年', '相比', '，', '今年', '的', '东西', '贵', '多', '了', '。'], 'Compared with last year, things are much dearer this year.', 'Dibandingkan tahun lalu, harga barang tahun ini jauh lebih mahal.'),
          minChars: 8,
        },
      ],
    },
    {
      id: 'hsk4-u5-l7',
      title: { en: 'Review: shopping smart', id: 'Ulasan: belanja cerdas' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '质量', options: ['质量', '价格', '地址'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '丽娜', '在', '网上', '买', '了', '一', '件', '衣服', '。',
              '跟', '商场', '相比', '，', '网上', '的', '价格', '更', '便宜', '。',
              '可是', '衣服', '的', '质量', '一般', '。',
              '丽娜', '觉得', '这', '件', '衣服', '怎么样', '？',
            ],
            'Rina bought a piece of clothing online. Compared with the mall, the price online was cheaper. But the quality of the clothing is only so-so. What does Rina think of it?',
            'Rina membeli sebuah baju secara daring. Dibandingkan mal, harga di internet lebih murah. Tapi kualitas bajunya biasa saja. Bagaimana pendapat Rina tentang baju itu?',
          ),
          options: [
            say(
              ['便宜', '是', '便宜', '，', '就', '是', '质量', '一般', '。'],
              'It is cheap all right, but the quality is only so-so.',
              'Memang murah, tapi kualitasnya biasa saja.',
            ),
            say(['很', '贵', '，', '质量', '很', '好', '。'], 'Very expensive, and very good quality.', 'Mahal sekali, kualitasnya bagus sekali.'),
            say(['是', '假', '的', '，', '很', '贵', '。'], "It's fake and expensive.", 'Palsu dan mahal.'),
          ],
          answer: 0,
        },
        { kind: K.Listen, word: '打折', options: ['打折', '付', '牌子'] },
        {
          kind: K.Build,
          sentence: say(['在', '中国', '，', '很', '多', '人', '用', '手机', '支付', '。'], 'In China, lots of people pay by phone.', 'Di Tiongkok, banyak orang membayar dengan ponsel.'),
          distractors: ['现金', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这个', '商品', '降价', '了', '吗', '？'], 'Has this product come down in price?', 'Apakah produk ini turun harga?'),
          options: [
            say(['降价', '了', '，', '现在', '打折', '。'], "Yes, it's on sale now.", 'Sudah turun, sekarang lagi diskon.'),
            say(['我', '的', '快递', '到', '了', '。'], 'My parcel has arrived.', 'Paket saya sudah sampai.'),
            say(['我', '去', '逛', '市场', '。'], "I'm going to look round the market.", 'Saya mau jalan-jalan ke pasar.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['贵', '就', '贵', '一点儿', '吧', '，', '质量', '好', '就', '行', '。'], "So it's a bit pricey, fine; as long as the quality is good.", 'Agak mahal ya biarlah, asal kualitasnya bagus.'),
          distractors: ['免费', '假'],
        },
        { kind: K.ChooseHanzi, word: '顾客', options: ['顾客', '购物', '货'] },
        { kind: K.Speak, sentence: say(['我', '想', '在', '网上', '购物', '。'], 'I want to shop online.', 'Saya ingin berbelanja daring.') },
        { kind: K.Write, word: '直接', char: '直' },
        { kind: K.Match, words: ['网购', '价钱', '零钱', '快递', '免费'] },
      ],
    },
  ],
};
