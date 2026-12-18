import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** COLUMN — Column: a brand needs a story. */
const COLUMN: Passage = {
  title: { en: 'Column: a brand needs a story', id: 'Kolom: merek butuh cerita' },
  lines: [
    { sentence: say(['现在', '，', '商家', '都', '在', '想', '办法', '宣传', '自己', '的', '品牌', '。'], 'These days every seller is looking for ways to publicise their brand.', 'Sekarang semua penjual mencari cara untuk mempromosikan mereknya.') },
    { sentence: say(['有的', '商家', '花', '很', '多', '钱', '在', '媒体', '上', '做', '广告', '，', '有的', '商家', '用', '促销', '的', '手段', '吸引', '消费者', '。'], 'Some spend a lot on media advertising; some use promotions to attract consumers.', 'Ada yang menghabiskan banyak uang untuk iklan di media, ada yang memakai promosi untuk menarik konsumen.') },
    { sentence: say(['但是', '我', '觉得', '，', '一', '个', '品牌', '能', '不', '能', '让', '人', '记', '住', '，', '最', '重要', '的', '是', '有', '没有', '一', '个', '好', '故事', '。'], 'But I think whether people remember a brand depends most on whether it has a good story.', 'Tapi menurutku, apakah sebuah merek diingat orang, yang paling penting adalah ada tidaknya cerita yang bagus.') },
    { sentence: say(['我', '认识', '一', '位', '雅加达', '的', '年轻', '人', '，', '她', '设计', '的', '服装', '年初', '才', '开始', '销售', '。'], 'I know a young woman in Jakarta whose clothes only went on sale at the start of the year.', 'Aku kenal seorang anak muda di Jakarta yang pakaian rancangannya baru mulai dijual awal tahun ini.') },
    { sentence: say(['她', '没有', '钱', '请', '有名', '的', '人', '，', '也', '没有', '钱', '在', '电视', '上', '做', '广告', '。'], 'She had no money to hire stars or advertise on television.', 'Dia tidak punya uang untuk menyewa bintang atau beriklan di televisi.') },
    { sentence: say(['她', '就', '在', '网上', '讲', '自己', '的', '故事', '，', '她', '的', '奶奶', '做', '了', '五', '十', '年', '衣服', '，', '她', '的', '设计', '都', '来自', '奶奶', '的', '老', '本子', '。'], 'So she told her own story online: her grandmother made clothes for fifty years, and her designs all come from her grandmother’s old notebooks.', 'Maka dia menceritakan kisahnya di internet: neneknya menjahit baju selama lima puluh tahun, dan semua desainnya berasal dari buku catatan lama neneknya.') },
    { sentence: say(['很', '多', '消费者', '很', '喜欢', '这个', '故事', '，', '还', '把', '她', '的', '服装', '推荐', '给', '朋友', '。'], 'Many consumers loved the story and recommended her clothes to friends on their own.', 'Banyak konsumen menyukai cerita itu dan dengan sendirinya merekomendasikan pakaiannya kepada teman.') },
    { sentence: say(['一', '个', '季度', '以后', '，', '她', '的', '服装', '销量', '增加', '了', '三', '倍', '。'], 'A quarter later, her sales had tripled.', 'Satu kuartal kemudian, penjualan pakaiannya naik tiga kali lipat.') },
    { sentence: say(['凭', '一', '个', '好', '故事', '，', '她', '的', '品牌', '在', '大众', '心里', '有', '了', '良好', '的', '形象', '。'], 'With one true story, her brand earned a good image with the public.', 'Berkat satu cerita nyata, mereknya mendapat citra yang baik di hati masyarakat.') },
    { sentence: say(['当然', '，', '故事', '讲', '得', '好', '，', '品质', '也', '要', '好', '。'], 'Of course, a good story needs good quality too.', 'Tentu saja, cerita yang bagus juga harus disertai kualitas yang baik.') },
    { sentence: say(['如果', '商品', '质量', '不', '好', '，', '宣传', '做', '得', '很', '多', '也', '没有', '用', '，', '商家', '的', '信用', '也', '会', '受到', '影响', '。'], 'If the goods are poor, no amount of publicity helps, and the seller’s reputation suffers too.', 'Kalau kualitas barangnya buruk, sebanyak apa pun promosi tidak ada gunanya, dan kepercayaan pada penjual juga terpengaruh.') },
    { sentence: say(['优质', '的', '商品', '加上', '一', '个', '好', '故事', '，', '才', '是', '最好', '的', '推广', '手段', '。'], 'High-quality goods plus a good story: that is the best way to promote a brand.', 'Barang bermutu tinggi ditambah cerita yang bagus, itulah cara promosi terbaik.') },
  ],
};

/** CALL — Li Ming reads the column. */
const CALL: Passage = {
  title: { en: 'Li Ming reads the column', id: 'Li Ming membaca kolom' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '那', '篇', '讲', '品牌', '故事', '的', '文章', '我', '看', '了', '，', '写', '得', '真', '好', '！'], 'Rina, I read your piece on brand stories. It’s really good!', 'Rina, aku sudah membaca tulisanmu tentang cerita merek. Bagus sekali!') },
    { speaker: Character.Rina, sentence: say(['谢谢', '！', '这', '篇', '文章', '今日', '已经', '有', '一', '万', '多', '人', '看', '了', '。'], 'Thanks! More than ten thousand people have read it today.', 'Terima kasih! Hari ini sudah lebih dari sepuluh ribu orang membacanya.') },
    { speaker: Character.Li, sentence: say(['真', '有', '你', '的', '！', '你', '是', '怎么', '找', '到', '这个', '故事', '的', '？'], 'Well done you! How did you find the story?', 'Hebat kamu! Bagaimana kamu menemukan cerita ini?') },
    { speaker: Character.Rina, sentence: say(['我', '在', '网上', '看', '到', '她', '的', '服装', '，', '觉得', '设计', '很', '特别', '，', '就', '去', '找', '她', '聊', '天', '。'], 'I saw her clothes online, thought the designs were special, and went to talk to her.', 'Aku melihat pakaiannya di internet, merasa desainnya istimewa, lalu mengajaknya mengobrol.') },
    { speaker: Character.Li, sentence: say(['她', '的', '品牌', '名称', '是', '什么', '意思', '？'], 'What does her brand name mean?', 'Apa arti nama mereknya?') },
    { speaker: Character.Rina, sentence: say(['这', '是', '一', '个', '印度尼西亚', '词语', '，', '意思', '是', '奶奶', '的', '手', '，', '所以', '标志', '上', '画', '有', '一', '双', '手', '。'], 'It is Indonesian for grandmother’s hands, so the logo shows a pair of hands.', 'Itu bahasa Indonesia yang berarti tangan nenek, jadi logonya bergambar sepasang tangan.') },
    { speaker: Character.Li, sentence: say(['很', '有意思', '。', '你们', '公司', '也', '可以', '学', '学', '她', '的', '办法', '。'], 'Interesting. Your company could learn from her approach.', 'Menarik. Perusahaanmu juga bisa belajar dari caranya.') },
    { speaker: Character.Rina, sentence: say(['对', '，', '经理', '让', '我', '针对', '年轻', '消费者', '写', '一', '个', '推广', '计划', '。'], 'Yes, my manager wants me to write a promotion plan aimed at young consumers.', 'Ya, manajer memintaku menulis rencana promosi yang menyasar konsumen muda.') },
    { speaker: Character.Li, sentence: say(['加油', '！', '写', '好', '了', '给', '我', '看', '看', '。'], 'Go for it! Show me when it’s done.', 'Semangat! Kalau sudah selesai, tunjukkan padaku.') },
  ],
};

/** STORY — A little coffee shop. */
const STORY: Passage = {
  title: { en: 'A little coffee shop', id: 'Kedai kopi kecil' },
  lines: [
    { sentence: say(['小', '王', '开', '了', '一', '家', '咖啡', '店', '。'], 'Xiao Wang opened a coffee shop.', 'Xiao Wang membuka sebuah kedai kopi.') },
    { sentence: say(['开始', '的', '时候', '，', '店', '里', '的', '销量', '很', '一般', '。'], 'At first, sales were only so-so.', 'Awalnya, penjualannya biasa saja.') },
    { sentence: say(['他', '把', '咖啡', '店', '的', '故事', '贴', '在', '店', '里', '。'], 'He stuck the shop’s story on the wall.', 'Dia menempelkan cerita kedai kopinya di dinding.') },
    { sentence: say(['很', '多', '年轻', '的', '消费者', '来', '拍照', '，', '还', '推荐', '给', '朋友', '。'], 'Many young consumers came to take photos and recommended it to friends.', 'Banyak konsumen muda datang berfoto dan merekomendasikannya kepada teman.') },
    { sentence: say(['半', '年', '以后', '，', '他', '的', '咖啡', '店', '变成', '了', '一', '个', '知名', '的', '品牌', '。'], 'Half a year later, his shop had become a well-known brand.', 'Setengah tahun kemudian, kedainya menjadi merek yang ternama.') },
  ],
};

/**
 * HSK5_UNIT20 — Rina's column argues that a brand is remembered for its story, using a young Jakarta clothing designer whose grandmother's sewing became her brand.
 * Uses 2025 levels 1–4, HSK 5 words of earlier units and this unit's level-5 words only.
 * Grammar: 〔五级 354〕 凭 and 〔五级 375〕 真有你/他/她的. All text is original.
 */
export const HSK5_UNIT20: Unit = {
  id: 'hsk5-u20',
  level: 5,
  title: { en: 'Brands and stories', id: 'Merek dan cerita' },
  scene: { en: 'Rina writes about how a small brand wins people over with a true story', id: 'Rina menulis tentang merek kecil yang memikat orang dengan cerita nyata' },
  goal: {
    en: 'I can talk about brands, advertising, sales and customer trust.',
    id: 'Saya bisa membicarakan merek, iklan, penjualan, dan kepercayaan pelanggan.',
  },
  emblem: '品牌',
  lessons: [
    {
      id: 'hsk5-u20-l1',
      title: { en: 'What makes a brand', id: 'Apa itu merek' },
      teaches: ['品牌', '名牌', '知名', '形象', '标志', '名称', '设计', '包装'],
      exercises: [
        { kind: K.NewWord, word: '品牌', example: say(['这个', '品牌', '的', '衣服', '很', '受', '年轻', '人', '欢迎', '。'], 'This brand’s clothes are popular with young people.', 'Pakaian merek ini disukai anak muda.'), collocations: [say(['知名', '品牌'], 'well-known brand', 'merek ternama')] },
        { kind: K.NewWord, word: '名牌', example: say(['他', '从来', '不', '买', '名牌', '，', '觉得', '太', '贵', '了', '。'], 'He never buys famous brands; he thinks they are too expensive.', 'Dia tidak pernah membeli merek terkenal, menurutnya terlalu mahal.') },
        { kind: K.ChooseMeaning, word: '名牌', options: ['名牌', '名片', '名字'] },
        { kind: K.NewWord, word: '知名', example: say(['这', '是', '一', '家', '很', '知名', '的', '公司', '。'], 'This is a very well-known company.', 'Ini perusahaan yang sangat ternama.') },
        { kind: K.NewWord, word: '形象', example: say(['公司', '很', '注重', '自己', '的', '形象', '。'], 'The company cares a great deal about its image.', 'Perusahaan sangat mementingkan citranya.'), collocations: [say(['良好', '的', '形象'], 'a good image', 'citra yang baik')] },
        { kind: K.Listen, word: '形象', options: ['形象', '行李', '兴趣'] },
        { kind: K.NewWord, word: '标志', example: say(['这个', '标志', '很', '简单', '，', '但是', '很', '好', '记', '。'], 'The logo is simple but easy to remember.', 'Logo ini sederhana tapi mudah diingat.') },
        { kind: K.NewWord, word: '名称', example: say(['这', '家', '公司', '的', '名称', '很', '好', '记', '。'], 'This company’s name is easy to remember.', 'Nama perusahaan ini mudah diingat.') },
        { kind: K.ChooseMeaning, word: '标志', options: ['标志', '名称', '形象'] },
        { kind: K.NewWord, word: '设计', example: say(['这', '件', '衣服', '的', '设计', '很', '特别', '。'], 'The design of this garment is very special.', 'Desain baju ini sangat istimewa.') },
        { kind: K.Listen, word: '设计', options: ['设计', '社会', '实际'] },
        { kind: K.NewWord, word: '包装', example: say(['这个', '商品', '的', '包装', '很', '漂亮', '。'], 'This product’s packaging is beautiful.', 'Kemasan barang ini cantik.') },
        { kind: K.Listen, word: '包装', options: ['包装', '报名', '保证'] },
        { kind: K.Collocate, pairs: [['知名', '品牌'], ['良好', '形象'], ['商品', '包装'], ['新', '设计']] },
        { kind: K.Build, sentence: say(['这个', '品牌', '的', '标志', '设计', '得', '很', '简单', '。'], 'This brand’s logo is designed very simply.', 'Logo merek ini dirancang dengan sangat sederhana.'), distractors: ['名牌', '包装'] },
        { kind: K.Build, sentence: say(['好', '的', '包装', '让', '商品', '更', '受', '欢迎', '。'], 'Good packaging makes a product more popular.', 'Kemasan yang bagus membuat barang lebih disukai.'), distractors: ['形象', '知名'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '喜欢', '买', '名牌', '吗', '？'], 'Do you like buying famous brands?', 'Kamu suka membeli merek terkenal?'), options: [say(['不', '太', '喜欢', '，', '我', '更', '在乎', '质量', '。'], 'Not really. I care more about quality.', 'Kurang suka, aku lebih peduli kualitas.'), say(['我', '的', '名片', '用', '完', '了', '。'], 'I’ve run out of business cards.', 'Kartu namaku sudah habis.'), say(['那个', '公园', '很', '大', '。'], 'That park is very big.', 'Taman itu sangat besar.')], answer: 0 },
        { kind: K.Match, words: ['品牌', '知名', '名称', '设计'] },
      ],
    },
    {
      id: 'hsk5-u20-l2',
      title: { en: 'Getting the word out', id: 'Menyebarkan kabar' },
      teaches: ['宣传', '推广', '推荐', '媒体', '促销', '手段', '针对', '贴'],
      exercises: [
        { kind: K.NewWord, word: '宣传', example: say(['公司', '在', '网上', '宣传', '新', '商品', '。'], 'The company is publicising its new product online.', 'Perusahaan mempromosikan barang baru di internet.') },
        { kind: K.NewWord, word: '推广', example: say(['我们', '要', '把', '这个', '品牌', '推广', '到', '更', '多', '国家', '。'], 'We want to promote this brand in more countries.', 'Kami ingin memasarkan merek ini ke lebih banyak negara.') },
        { kind: K.ChooseMeaning, word: '推广', options: ['推广', '推荐', '宣传'] },
        { kind: K.NewWord, word: '推荐', example: say(['朋友', '给', '我', '推荐', '了', '一', '家', '很', '好', '的', '饭馆', '。'], 'A friend recommended a very good restaurant to me.', 'Teman merekomendasikan sebuah restoran yang sangat bagus kepadaku.') },
        { kind: K.Listen, word: '推荐', options: ['推荐', '退休', '突然'] },
        { kind: K.NewWord, word: '媒体', example: say(['很', '多', '媒体', '都', '介绍', '了', '这', '次', '展览', '。'], 'Many media outlets covered the exhibition.', 'Banyak media memberitakan pameran ini.') },
        { kind: K.NewWord, word: '促销', example: say(['商场', '这个', '周末', '有', '促销', '活动', '。'], 'The mall has a sales promotion this weekend.', 'Mal itu mengadakan promosi akhir pekan ini.'), collocations: [say(['促销', '活动'], 'sales promotion', 'kegiatan promosi')] },
        { kind: K.NewWord, word: '手段', example: say(['降价', '是', '一', '种', '常见', '的', '促销', '手段', '。'], 'Cutting prices is a common way to promote sales.', 'Menurunkan harga adalah cara promosi yang umum.') },
        { kind: K.Listen, word: '手段', options: ['手段', '手机', '首先'] },
        { kind: K.NewWord, word: '针对', example: say(['这个', '广告', '是', '针对', '年轻', '人', '的', '。'], 'This advert is aimed at young people.', 'Iklan ini menyasar anak muda.') },
        { kind: K.NewWord, word: '贴', example: say(['他', '把', '通知', '贴', '在', '门', '上', '。'], 'He stuck the notice on the door.', 'Dia menempelkan pengumuman di pintu.') },
        { kind: K.ChooseMeaning, word: '贴', options: ['贴', '挂', '放'] },
        { kind: K.Collocate, pairs: [['促销', '活动'], ['推荐', '朋友'], ['宣传', '品牌'], ['常见', '手段']] },
        { kind: K.Build, sentence: say(['这', '次', '促销', '活动', '是', '针对', '学生', '的', '。'], 'This promotion is aimed at students.', 'Promosi ini menyasar pelajar.'), distractors: ['媒体', '贴'] },
        { kind: K.Build, sentence: say(['经理', '让', '我们', '在', '网上', '宣传', '新', '商品', '。'], 'The manager asked us to publicise the new product online.', 'Manajer meminta kami mempromosikan barang baru di internet.'), distractors: ['手段', '推荐'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '能', '给', '我', '推荐', '一', '本', '好', '书', '吗', '？'], 'Can you recommend me a good book?', 'Bisakah kamu merekomendasikan buku yang bagus?'), options: [say(['可以', '，', '这', '本', '书', '写', '得', '很', '有意思', '。'], 'Sure, this one is very interesting.', 'Bisa, buku ini menarik sekali.'), say(['这个', '广告', '是', '针对', '年轻', '人', '的', '。'], 'This advert is aimed at young people.', 'Iklan ini menyasar anak muda.'), say(['我', '把', '通知', '贴', '在', '门', '上', '了', '。'], 'I stuck the notice on the door.', 'Aku sudah menempelkan pengumuman di pintu.')], answer: 0 },
        { kind: K.Match, words: ['宣传', '媒体', '促销', '针对'] },
      ],
    },
    {
      id: 'hsk5-u20-l3',
      title: { en: 'Sales and buyers', id: 'Penjualan dan pembeli' },
      teaches: ['销售', '销量', '商家', '消费者', '大众', '季度', '年初', '今日'],
      exercises: [
        { kind: K.NewWord, word: '销售', example: say(['她', '在', '公司', '负责', '销售', '工作', '。'], 'She is in charge of sales at the company.', 'Dia bertanggung jawab atas penjualan di perusahaan.') },
        { kind: K.NewWord, word: '销量', example: say(['这个', '季度', '的', '销量', '比', '上', '个', '季度', '高', '。'], 'Sales this quarter are higher than last quarter.', 'Penjualan kuartal ini lebih tinggi daripada kuartal lalu.') },
        { kind: K.ChooseMeaning, word: '销量', options: ['销量', '销售', '季度'] },
        { kind: K.NewWord, word: '商家', example: say(['很', '多', '商家', '都', '在', '网上', '卖', '东西', '。'], 'Many sellers sell things online.', 'Banyak penjual berjualan di internet.') },
        { kind: K.NewWord, word: '消费者', example: say(['消费者', '越', '来', '越', '注重', '质量', '。'], 'Consumers care more and more about quality.', 'Konsumen makin mementingkan kualitas.') },
        { kind: K.Listen, word: '消费者', options: ['消费者', '小学生', '小说'] },
        { kind: K.NewWord, word: '大众', example: say(['这个', '品牌', '的', '价格', '很', '适合', '大众', '。'], 'This brand’s prices suit the general public.', 'Harga merek ini cocok untuk masyarakat umum.') },
        { kind: K.NewWord, word: '季度', example: say(['经理', '每', '个', '季度', '都', '要', '开', '一', '次', '会', '。'], 'The manager holds a meeting every quarter.', 'Manajer mengadakan rapat setiap kuartal.') },
        { kind: K.Listen, word: '季度', options: ['季度', '态度', '温度'] },
        { kind: K.NewWord, word: '年初', example: say(['我们', '年初', '定', '了', '一', '个', '新', '计划', '。'], 'We made a new plan at the start of the year.', 'Kami membuat rencana baru di awal tahun.') },
        { kind: K.NewWord, word: '今日', example: say(['今日', '的', '商品', '全部', '便宜', '一半', '。'], 'Everything is half price today.', 'Hari ini semua barang setengah harga.') },
        { kind: K.Listen, word: '今日', options: ['今日', '节日', '生日'] },
        { kind: K.Collocate, pairs: [['销量', '增加'], ['适合', '大众'], ['注重', '质量'], ['负责', '销售']] },
        { kind: K.Build, sentence: say(['今年', '第', '一', '个', '季度', '的', '销量', '增加', '了', '。'], 'Sales went up in the first quarter of this year.', 'Penjualan kuartal pertama tahun ini naik.'), distractors: ['商家', '年初'] },
        { kind: K.Build, sentence: say(['商家', '应当', '认真', '对待', '消费者', '的', '意见', '。'], 'Sellers should take consumers’ opinions seriously.', 'Penjual seharusnya menanggapi pendapat konsumen dengan serius.'), distractors: ['大众', '今日'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['这个', '季度', '的', '销量', '怎么样', '？'], 'How are sales this quarter?', 'Bagaimana penjualan kuartal ini?'), options: [say(['比', '上', '个', '季度', '好', '，', '增加', '了', '一', '倍', '。'], 'Better than last quarter; they doubled.', 'Lebih baik dari kuartal lalu, naik dua kali lipat.'), say(['我', '年初', '去', '了', '北京', '。'], 'I went to Beijing at the start of the year.', 'Awal tahun aku ke Beijing.'), say(['消费者', '在', '商场', '里', '。'], 'The consumers are in the mall.', 'Konsumennya di mal.')], answer: 0 },
        { kind: K.Match, words: ['商家', '消费者', '大众', '年初'] },
      ],
    },
    {
      id: 'hsk5-u20-l4',
      title: { en: 'Quality and trust', id: 'Kualitas dan kepercayaan' },
      teaches: ['品质', '优质', '信用', '商业', '服装', '日历', '式'],
      exercises: [
        { kind: K.NewWord, word: '品质', example: say(['这', '家', '店', '的', '咖啡', '品质', '很', '好', '。'], 'The coffee at this shop is of very good quality.', 'Kualitas kopi di toko ini sangat bagus.') },
        { kind: K.NewWord, word: '优质', example: say(['我们', '只_zhi', '卖', '优质', '的', '商品', '。'], 'We only sell high-quality goods.', 'Kami hanya menjual barang bermutu tinggi.') },
        { kind: K.ChooseMeaning, word: '优质', options: ['优质', '品质', '信用'] },
        { kind: K.NewWord, word: '信用', example: say(['做', '生意', '最', '重要', '的', '是', '信用', '。'], 'In business, trust matters most.', 'Dalam berbisnis, yang paling penting adalah kepercayaan.'), collocations: [say(['讲', '信用'], 'keep one’s word', 'menepati janji')] },
        { kind: K.Listen, word: '信用', options: ['信用', '新闻', '心情'] },
        { kind: K.NewWord, word: '商业', example: say(['这', '条', '街', '上', '有', '很', '多', '商业', '活动', '。'], 'There is a lot of commercial activity on this street.', 'Di jalan ini ada banyak kegiatan bisnis.') },
        { kind: K.NewWord, word: '服装', example: say(['她', '开', '了', '一', '家', '服装', '店', '。'], 'She opened a clothing shop.', 'Dia membuka toko pakaian.') },
        { kind: K.ChooseMeaning, word: '服装', options: ['服装', '日历', '包装'] },
        { kind: K.NewWord, word: '日历', example: say(['公司', '每', '年', '都', '给', '客人', '送', '日历', '。'], 'The company sends customers a calendar every year.', 'Setiap tahun perusahaan mengirim kalender kepada pelanggan.') },
        { kind: K.NewWord, word: '式', example: say(['她', '设计', '的', '服装', '是', '中', '式', '和', '西', '式', '加', '在', '一起', '的', '。'], 'The clothes she designs mix Chinese and Western styles.', 'Pakaian rancangannya memadukan gaya Tiongkok dan Barat.') },
        { kind: K.Listen, word: '式', options: ['式', '书', '十'] },
        { kind: K.Collocate, pairs: [['讲', '信用'], ['服装', '店'], ['商业', '活动'], ['优质', '服务']] },
        { kind: K.Build, sentence: say(['做', '生意', '要', '讲', '信用', '。'], 'In business you must keep your word.', 'Dalam berbisnis harus menepati janji.'), distractors: ['日历', '优质'] },
        { kind: K.Build, sentence: say(['这', '家', '店', '的', '服装', '品质', '很', '好', '。'], 'The clothes in this shop are of good quality.', 'Pakaian di toko ini kualitasnya bagus.'), distractors: ['商业', '式'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '觉得', '一', '个', '商家', '最', '重要', '的', '是', '什么', '？'], 'What do you think matters most for a seller?', 'Menurutmu apa yang paling penting bagi seorang penjual?'), options: [say(['信用', '，', '消费者', '相信', '你', '才', '会', '买', '。'], 'Trust: consumers only buy if they trust you.', 'Kepercayaan, konsumen baru membeli kalau percaya.'), say(['日历', '在', '桌子', '上', '。'], 'The calendar is on the desk.', 'Kalendernya ada di meja.'), say(['我', '喜欢', '中', '式', '的', '饭', '菜', '。'], 'I like Chinese-style food.', 'Aku suka masakan gaya Tiongkok.')], answer: 0 },
        { kind: K.Match, words: ['品质', '信用', '商业', '日历'] },
      ],
    },
    {
      id: 'hsk5-u20-l5',
      title: { en: 'Reading: a brand needs a story', id: 'Membaca: merek butuh cerita' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: COLUMN },
        { kind: K.Grammar, card: { title: { en: '〔五级 354〕 凭: by, on the strength of', id: '〔五级 354〕 凭: berkat, dengan mengandalkan' }, pattern: '凭 + 名词（短语），+ 结果', rule: { en: '凭 introduces what someone relies on to get a result: a skill, a document, a story. It often starts the sentence. 凭这张票 means "with this ticket (you can …)".', id: '凭 memperkenalkan apa yang diandalkan untuk mendapat hasil: kemampuan, dokumen, cerita. Sering di awal kalimat. 凭这张票 berarti "dengan tiket ini (kamu bisa …)".' }, examples: [say(['凭', '一', '个', '好', '故事', '，', '她', '的', '品牌', '在', '大众', '心里', '有', '了', '良好', '的', '形象', '。'], 'With one true story, her brand earned a good image with the public.', 'Berkat satu cerita nyata, mereknya mendapat citra yang baik di hati masyarakat.'), say(['凭', '这', '张', '票', '，', '你', '可以', '免费', '参观', '展览', '。'], 'With this ticket you can visit the exhibition for free.', 'Dengan tiket ini, kamu bisa mengunjungi pameran secara gratis.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 375〕 真有你/他/她的: well done you!', id: '〔五级 375〕 真有你/他/她的: hebat kamu!' }, pattern: '真有 + 你 / 他 / 她 + 的！', rule: { en: 'A spoken phrase of admiration (sometimes half-joking) when someone manages something hard or surprising. It usually stands alone, followed by what they did.', id: 'Ungkapan lisan untuk memuji (kadang setengah bercanda) saat seseorang berhasil melakukan hal yang sulit atau mengejutkan. Biasanya berdiri sendiri, diikuti apa yang dilakukan.' }, examples: [say(['真', '有', '你', '的', '！', '这', '篇', '文章', '一', '天', '就', '有', '一', '万', '多', '人', '看', '了', '。'], 'Well done you! Ten thousand people read the piece in one day.', 'Hebat kamu! Dalam sehari tulisan ini dibaca lebih dari sepuluh ribu orang.'), say(['真', '有', '她', '的', '，', '一', '个', '人', '就', '把', '展览', '准备', '好', '了', '。'], 'She’s amazing: she got the whole exhibition ready by herself.', 'Hebat dia, sendirian bisa menyiapkan seluruh pameran.')] } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['那', '位', '年轻', '人', '设计', '的', '是', '什么', '？'], 'What does the young woman design?', 'Apa yang dirancang anak muda itu?'), options: [say(['包装'], 'Packaging', 'Kemasan'), say(['服装'], 'Clothes', 'Pakaian'), say(['标志'], 'Logos', 'Logo'), say(['日历'], 'Calendars', 'Kalender')], answer: 1 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['她', '是', '怎么', '宣传', '自己', '的', '品牌', '的', '？'], 'How did she publicise her brand?', 'Bagaimana dia mempromosikan mereknya?'), options: [say(['请', '有名', '的', '人', '做', '广告'], 'Hired a celebrity for adverts', 'Menyewa bintang untuk iklan'), say(['在', '电视', '上', '做', '广告'], 'Advertised on TV', 'Beriklan di televisi'), say(['在', '网上', '讲', '自己', '的', '故事'], 'Told her story online', 'Menceritakan kisahnya di internet'), say(['用', '促销', '的', '手段'], 'Used promotions', 'Memakai promosi')], answer: 2 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['一', '个', '季度', '以后', '怎么样', '了', '？'], 'What happened a quarter later?', 'Apa yang terjadi satu kuartal kemudian?'), options: [say(['销量', '增加', '了', '三', '倍'], 'Sales tripled', 'Penjualan naik tiga kali lipat'), say(['她', '开', '了', '很', '多', '店'], 'She opened many shops', 'Dia membuka banyak toko'), say(['她', '不', '做', '服装', '了'], 'She stopped making clothes', 'Dia berhenti membuat pakaian'), say(['商品', '质量', '出', '了', '问题'], 'Quality problems appeared', 'Muncul masalah kualitas')], answer: 0 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['作者', '认为', '最好', '的', '推广', '手段', '是', '什么', '？'], 'What does the writer think is the best way to promote a brand?', 'Menurut penulis, apa cara promosi terbaik?'), options: [say(['花', '很', '多', '钱', '做', '广告'], 'Spend a lot on adverts', 'Menghabiskan banyak uang untuk iklan'), say(['常常', '打折'], 'Discount often', 'Sering memberi diskon'), say(['请', '知名', '的', '人', '推荐'], 'Get famous people to recommend it', 'Meminta orang terkenal merekomendasikan'), say(['优质', '的', '商品', '加上', '好', '故事'], 'Quality goods plus a good story', 'Barang bermutu ditambah cerita bagus')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['有的', '商家', '用', '促销', '的', '手段', '吸引', '消费者', '。'], 'Some sellers use promotions to attract consumers.', 'Ada penjual yang memakai promosi untuk menarik konsumen.'), say(['一', '个', '季度', '以后', '，', '她', '的', '服装', '销量', '增加', '了', '三', '倍', '。'], 'A quarter later, her clothing sales had tripled.', 'Satu kuartal kemudian, penjualan pakaiannya naik tiga kali lipat.')], gaps: [{ line: 0, index: 3, options: ['促销', '包装', '信用', '品质'] }, { line: 0, index: 7, options: ['消费者', '商业', '日历', '标志'] }, { line: 1, index: 2, options: ['季度', '年初', '今日', '大众'] }, { line: 1, index: 8, options: ['销量', '形象', '名称', '媒体'] }] },
      ],
    },
    {
      id: 'hsk5-u20-l6',
      title: { en: 'Listening: Li Ming reads the column', id: 'Mendengar: Li Ming membaca kolom' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['这', '篇', '文章', '今日', '有', '多少', '人', '看', '了', '？'], 'How many people read the piece today?', 'Berapa orang yang membaca tulisan itu hari ini?'), options: [say(['一', '百', '多', '人'], 'More than a hundred', 'Lebih dari seratus orang'), say(['一', '千', '多', '人'], 'More than a thousand', 'Lebih dari seribu orang'), say(['一', '万', '多', '人'], 'More than ten thousand', 'Lebih dari sepuluh ribu orang'), say(['十', '万', '多', '人'], 'More than a hundred thousand', 'Lebih dari seratus ribu orang')], answer: 2 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['那个', '品牌', '的', '名称', '是', '什么', '意思', '？'], 'What does the brand name mean?', 'Apa arti nama merek itu?'), options: [say(['奶奶', '的', '手'], 'Grandmother’s hands', 'Tangan nenek'), say(['雅加达', '的', '衣服'], 'Jakarta clothes', 'Pakaian Jakarta'), say(['年轻', '人', '的', '品牌'], 'A brand for the young', 'Merek anak muda'), say(['好', '故事'], 'A good story', 'Cerita bagus')], answer: 0 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['经理', '让', '丽娜', '做', '什么', '？'], 'What does the manager want Rina to do?', 'Apa yang diminta manajer kepada Rina?'), options: [say(['设计', '新', '的', '标志'], 'Design a new logo', 'Merancang logo baru'), say(['针对', '年轻', '消费者', '写', '推广', '计划'], 'Write a promotion plan for young consumers', 'Menulis rencana promosi untuk konsumen muda'), say(['去', '北京', '开会'], 'Go to Beijing for a meeting', 'Ke Beijing untuk rapat'), say(['去', '她', '的', '服装', '店', '看', '看'], 'Visit her clothes shop', 'Mengunjungi toko pakaiannya')], answer: 1 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['丽娜', '在', '网上', '看', '到', '了', '一些', '很', '特别', '的', '服装', '。'], 'Rina saw some special clothes online.', 'Rina melihat beberapa pakaian istimewa di internet.'), say(['她', '去', '找', '那', '位', '年轻', '人', '聊', '天', '，', '听', '到', '了', '奶奶', '的', '故事', '。'], 'She went to talk to the designer and heard about the grandmother.', 'Dia mengobrol dengan perancangnya dan mendengar cerita sang nenek.'), say(['她', '把', '这个', '故事', '写', '进', '了', '一', '篇', '文章', '。'], 'She turned the story into an article.', 'Dia menuliskan cerita itu menjadi sebuah artikel.'), say(['一', '天', '就', '有', '一', '万', '多', '人', '看', '了', '这', '篇', '文章', '。'], 'More than ten thousand people read it in one day.', 'Dalam sehari lebih dari sepuluh ribu orang membacanya.'), say(['经理', '让', '她', '针对', '年轻', '消费者', '写', '一', '个', '推广', '计划', '。'], 'Her manager asked her to write a promotion plan for young consumers.', 'Manajer memintanya menulis rencana promosi untuk konsumen muda.')], hint: { en: 'Put the events in order.', id: 'Urutkan peristiwanya.' } },
        { kind: K.Speak, sentence: say(['真', '有', '你', '的', '！', '这', '篇', '文章', '写', '得', '真', '好', '。'], 'Well done you! The article is really good.', 'Hebat kamu! Tulisan ini bagus sekali.') },
      ],
    },
    {
      id: 'hsk5-u20-l7',
      title: { en: 'Writing: a brand I like', id: 'Menulis: merek yang kusukai' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['我', '很', '喜欢', '一', '个', '印度尼西亚', '的', '咖啡', '品牌', '。'], 'I really like an Indonesian coffee brand.', 'Aku sangat suka sebuah merek kopi Indonesia.'), say(['它', '的', '标志', '很', '简单', '，', '是', '一', '棵', '咖啡', '树', '。'], 'Its logo is simple: a coffee tree.', 'Logonya sederhana, sebatang pohon kopi.'), say(['这个', '品牌', '很', '少', '做', '广告', '。'], 'The brand rarely advertises.', 'Merek ini jarang beriklan.'), say(['可是', '它', '的', '咖啡', '品质', '很', '好', '，', '喝', '过_guo', '的', '人', '都', '会', '推荐', '给', '朋友', '。'], 'But its coffee is so good that everyone who tries it recommends it to friends.', 'Tapi kopinya berkualitas sangat baik, siapa pun yang pernah minum akan merekomendasikannya kepada teman.'), say(['包装', '上', '还', '写', '有', '种_zhong4', '咖啡', '的', '人', '的', '名字', '。'], 'The packaging even carries the coffee farmer’s name.', 'Di kemasannya bahkan tertulis nama petani kopinya.'), say(['我', '觉得', '这样', '的', '品牌', '最', '讲', '信用', '。'], 'I think a brand like this is the most trustworthy.', 'Menurutku merek seperti ini paling bisa dipercaya.')], removed: [2, 4], extra: [say(['昨天', '我', '在', '商场', '买', '了', '一', '件', '衣服', '。'], 'Yesterday I bought a piece of clothing at the mall.', 'Kemarin aku membeli baju di mal.')] },
        { kind: K.Retell, passage: STORY, keywords: ['销量', '贴', '消费者', '推荐', '知名'] },
        { kind: K.Compose, word: '推荐', model: say(['我', '向', '朋友', '推荐', '了', '一', '部', '很', '好看', '的', '电影', '。'], 'I recommended a very good film to a friend.', 'Aku merekomendasikan film yang sangat bagus kepada teman.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write about a brand you like: what does it sell, how does it promote itself, and why do you trust it? Write at least 100 characters.', id: 'Tulis tentang merek yang kamu sukai: apa yang dijual, bagaimana promosinya, dan mengapa kamu percaya padanya? Tulis minimal 100 karakter.' }, minChars: 100, targets: ['品牌', '品质', '宣传'], checklist: [{ en: 'I said what the brand sells.', id: 'Aku menyebutkan apa yang dijual merek itu.' }, { en: 'I described how it promotes itself.', id: 'Aku menggambarkan cara merek itu berpromosi.' }, { en: 'I explained why I like or trust it.', id: 'Aku menjelaskan mengapa aku menyukai atau memercayainya.' }, { en: 'I used 凭 at least once.', id: 'Aku memakai 凭 minimal satu kali.' }], model: [say(['我', '最', '喜欢', '的', '品牌', '是', '一', '家', '卖', '运动', '鞋', '的', '小', '公司', '。'], 'My favourite brand is a small company that sells trainers.', 'Merek favoritku adalah perusahaan kecil yang menjual sepatu olahraga.'), say(['这个', '品牌', '不', '太', '知名', '，', '也', '很', '少', '在', '媒体', '上', '做', '广告', '。'], 'The brand is not very well known and rarely advertises in the media.', 'Merek ini tidak terlalu terkenal dan jarang beriklan di media.'), say(['它', '的', '宣传', '方法', '很', '特别', '，', '每', '双', '鞋', '的', '包装', '里', '都', '有', '一', '张', '小', '卡', '片', '，', '上面', '写', '有', '设计', '这', '双', '鞋', '的', '人', '的', '故事', '。'], 'Its publicity is special: every pair comes with a little card telling the story of its designer.', 'Cara promosinya istimewa: di kemasan setiap pasang sepatu ada kartu kecil berisi cerita perancangnya.'), say(['我', '穿', '了', '两', '年', '，', '鞋', '还', '像', '新', '的', '一样', '，', '品质', '真', '的', '很', '好', '。'], 'I have worn mine for two years and they still look new; the quality is really good.', 'Sudah dua tahun kupakai, sepatunya masih seperti baru, kualitasnya benar-benar bagus.'), say(['凭', '良好', '的', '品质', '和', '真', '的', '故事', '，', '它', '的', '消费者', '越', '来', '越', '多', '。'], 'With good quality and true stories, it keeps winning more customers.', 'Berkat kualitas yang baik dan cerita yang nyata, konsumennya makin banyak.'), say(['我', '已经', '把', '这个', '品牌', '推荐', '给', '了', '很', '多', '朋友', '。'], 'I have already recommended the brand to lots of friends.', 'Aku sudah merekomendasikan merek ini kepada banyak teman.')] },
      ],
    },
    {
      id: 'hsk5-u20-l8',
      title: { en: 'Review: brands and stories', id: 'Ulasan: merek dan cerita' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '宣传', options: ['宣传', '销售', '设计'] },
        { kind: K.Listen, word: '品牌', options: ['品牌', '名牌', '平时'] },
        { kind: K.Collocate, pairs: [['知名', '品牌'], ['促销', '活动'], ['讲', '信用'], ['负责', '销售']] },
        { kind: K.Contrast, words: ['推广', '推荐'], note: { en: '推荐 is to recommend something you like to a person (向朋友推荐). 推广 is to spread a product, idea or method widely to more people or places (推广品牌).', id: '推荐 berarti merekomendasikan sesuatu yang kamu sukai kepada seseorang (向朋友推荐). 推广 berarti menyebarluaskan produk, gagasan atau cara kepada lebih banyak orang atau tempat (推广品牌).' }, sentence: say(['公司', '想', '把', '新', '商品', '推广', '到', '中国', '。'], 'The company wants to promote the new product in China.', 'Perusahaan ingin memasarkan barang baru ke Tiongkok.') },
        { kind: K.Compose, word: '形象', model: say(['他', '很', '注重', '自己', '在', '别人', '心里', '的', '形象', '。'], 'He cares a lot about his image in other people’s eyes.', 'Dia sangat mementingkan citranya di mata orang lain.'), minChars: 8 },
        { kind: K.Build, sentence: say(['凭', '这', '张', '票', '，', '你', '可以', '免费', '参观', '。'], 'With this ticket you can visit for free.', 'Dengan tiket ini kamu bisa berkunjung gratis.'), distractors: ['销量', '贴'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['我', '一', '个', '人', '做', '完', '了', '整个', '推广', '计划', '！'], 'I finished the whole promotion plan by myself!', 'Aku menyelesaikan seluruh rencana promosi sendirian!'), options: [say(['真', '有', '你', '的', '！', '经理', '一定', '很', '满意', '。'], 'Well done you! The manager will be pleased.', 'Hebat kamu! Manajer pasti puas.'), say(['我', '不', '喜欢', '这个', '日历', '。'], 'I don’t like this calendar.', 'Aku tidak suka kalender ini.'), say(['这', '件', '服装', '是', '中', '式', '的', '。'], 'This garment is Chinese style.', 'Pakaian ini bergaya Tiongkok.')], answer: 0 },
        { kind: K.Match, words: ['名牌', '包装', '手段', '季度'] },
        { kind: K.Listen, word: '优质', options: ['优质', '有趣', '游泳'] },
        { kind: K.Match, words: ['今日', '优质', '式', '服装'] },
      ],
    },
  ],
};
