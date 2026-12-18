import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** FAIR — At the stand. */
const FAIR: Passage = {
  title: { en: 'At the stand', id: 'Di stan pameran' },
  lines: [
    { speaker: Character.Wang, sentence: say(['丽娜', '，', '谢谢', '你', '请', '我', '来', '，', '我', '今天', '专门', '来', '看', '展览', '。'], 'Rina, thank you for inviting me. I came specially to see the exhibition today.', 'Rina, terima kasih sudah mengundang saya. Hari ini saya khusus datang untuk melihat pameran.') },
    { speaker: Character.Rina, sentence: say(['王', '老师', '，', '欢迎', '光临', '！', '这', '是', '我们', '公司', '首次', '参加', '这么', '大型', '的', '展览', '。'], 'Teacher Wang, welcome! This is the first time our company has taken part in such a big exhibition.', 'Guru Wang, selamat datang! Ini pertama kalinya perusahaan kami ikut pameran sebesar ini.') },
    { speaker: Character.Wang, sentence: say(['这', '次', '展览', '的', '主题', '是', '什么', '？'], 'What is the theme of this exhibition?', 'Apa tema pameran kali ini?') },
    { speaker: Character.Rina, sentence: say(['主题', '是', '手工', '和', '生活', '，', '很', '多', '公司', '都', '展出', '了', '自己', '的', '手工', '商品', '。'], 'The theme is handicrafts and daily life. Many companies are showing their handmade products.', 'Temanya kerajinan tangan dan kehidupan. Banyak perusahaan memamerkan produk buatan tangan mereka.') },
    { speaker: Character.Wang, sentence: say(['你们', '展出', '了', '哪些', '商品', '？'], 'Which products are you showing?', 'Produk apa saja yang kalian pamerkan?') },
    { speaker: Character.Rina, sentence: say(['我们', '展出', '了', '三', '十', '多', '种', '包', '。', '您', '看', '，', '这个', '包', '上', '画', '有', '雅加达', '的', '老', '房子', '。'], 'We are showing more than thirty kinds of bags. Look, this bag has old Jakarta houses painted on it.', 'Kami memamerkan lebih dari tiga puluh jenis tas. Lihat, tas ini bergambar rumah-rumah tua Jakarta.') },
    { speaker: Character.Wang, sentence: say(['真', '漂亮', '！', '这些', '都', '是', '手工', '做', '的', '吗', '？'], 'Lovely! Are these all made by hand?', 'Cantik sekali! Apakah semuanya buatan tangan?') },
    { speaker: Character.Rina, sentence: say(['对', '，', '每', '个', '包', '都', '是', '手工', '做', '的', '，', '工艺', '很', '复杂', '，', '所以', '很', '有', '价值', '。'], 'Yes, every bag is handmade. The technique is complicated, so they are valuable.', 'Ya, setiap tas dibuat dengan tangan. Tekniknya rumit, jadi nilainya tinggi.') },
    { speaker: Character.Wang, sentence: say(['桌子', '上', '放', '有', '很', '多', '名片', '，', '是', '给', '客人', '的', '吗', '？'], 'There are a lot of business cards on the table. Are they for visitors?', 'Di meja ada banyak kartu nama. Itu untuk tamu?') },
    { speaker: Character.Rina, sentence: say(['是', '的', '，', '开幕', '以后', '已经', '有', '两', '百', '多', '位', '客人', '前来', '参观', '，', '名片', '快', '送', '完', '了', '。'], 'Yes. Since the opening more than two hundred visitors have come, and the cards are nearly gone.', 'Ya. Sejak pembukaan sudah lebih dari dua ratus tamu datang berkunjung, kartu namanya hampir habis.') },
    { speaker: Character.Wang, sentence: say(['看来', '你们', '的', '商品', '很', '受', '欢迎', '。'], 'It looks like your products are very popular.', 'Sepertinya produk kalian sangat disukai.') },
    { speaker: Character.Rina, sentence: say(['是', '啊', '，', '两', '个', '国家', '的', '手工', '都', '有着', '很', '长', '的', '历史', '，', '大家', '都', '很', '感兴趣', '。'], 'Yes. Handicrafts in both countries have a long history, so everyone is interested.', 'Iya. Kerajinan tangan di kedua negara punya sejarah panjang, jadi semua orang tertarik.') },
    { speaker: Character.Wang, sentence: say(['下午', '还', '有', '什么', '环节', '？'], 'What else is on this afternoon?', 'Sore ini ada sesi apa lagi?') },
    { speaker: Character.Rina, sentence: say(['下午', '三', '点', '至', '五', '点', '，', '经理', '要', '向', '嘉宾', '展示', '新', '商品', '，', '您', '也', '来', '看', '看', '吧', '。'], 'From three to five, the manager will show new products to the guests. Do come and see.', 'Dari jam tiga sampai lima, manajer akan memperkenalkan produk baru kepada tamu kehormatan. Silakan datang melihat.') },
  ],
};

/** CALL — A call from Beijing. */
const CALL: Passage = {
  title: { en: 'A call from Beijing', id: 'Telepon dari Beijing' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '听说', '你们', '公司', '近日', '参加', '了', '一', '个', '大型', '展览', '，', '怎么样', '？'], 'Rina, I hear your company was in a big exhibition these last few days. How did it go?', 'Rina, katanya beberapa hari ini perusahaanmu ikut pameran besar. Bagaimana?') },
    { speaker: Character.Rina, sentence: say(['很', '成功', '！', '开幕', '那', '天', '，', '有', '很', '多', '嘉宾', '出席', '。'], 'Very successful! On the opening day lots of guests attended.', 'Sangat sukses! Pada hari pembukaan banyak tamu kehormatan yang hadir.') },
    { speaker: Character.Li, sentence: say(['你', '负责', '什么', '工作', '？'], 'What were you in charge of?', 'Kamu bertanggung jawab atas apa?') },
    { speaker: Character.Rina, sentence: say(['我', '负责', '接待', '中国', '来', '的', '客人', '，', '每', '天', '都', '要', '说', '好', '几', '个', '小时', '的', '中文', '。'], 'I looked after the guests from China and spoke Chinese for hours every day.', 'Aku bertugas menerima tamu dari Tiongkok, setiap hari harus berbicara bahasa Mandarin berjam-jam.') },
    { speaker: Character.Li, sentence: say(['客人', '们', '都', '住', '在', '哪儿', '？'], 'Where did the guests stay?', 'Tamu-tamu itu menginap di mana?') },
    { speaker: Character.Rina, sentence: say(['公司', '帮', '他们', '安排', '了', '住宿', '，', '酒店', '就', '在', '展览', '中', '心', '旁边', '。'], 'The company arranged their accommodation; the hotel is right next to the exhibition centre.', 'Perusahaan mengatur penginapan mereka, hotelnya tepat di sebelah pusat pameran.') },
    { speaker: Character.Li, sentence: say(['展览', '结束', '以后', '，', '你们', '还', '有', '什么', '安排', '？'], 'What did you do after the exhibition?', 'Setelah pameran selesai, ada acara apa lagi?') },
    { speaker: Character.Rina, sentence: say(['我们', '带', '客人', '去', '参观', '了', '博物馆', '，', '大家', '都', '说', '那里', '的', '老', '东西', '很', '有', '价值', '。'], 'We took the guests to a museum. Everyone said the old things there are very valuable.', 'Kami mengajak tamu mengunjungi museum. Semua bilang benda-benda tua di sana sangat bernilai.') },
    { speaker: Character.Li, sentence: say(['听', '起来', '你们', '近期', '会', '很', '忙', '。'], 'Sounds like you will be busy for a while.', 'Kedengarannya dalam waktu dekat kalian akan sangat sibuk.') },
    { speaker: Character.Rina, sentence: say(['是', '啊', '，', '下', '个', '月', '公司', '还', '要', '召开', '一', '次', '大会', '。'], 'Yes, next month the company is holding a big meeting too.', 'Iya, bulan depan perusahaan juga akan mengadakan rapat besar.') },
  ],
};

/** STORY — Rina’s first exhibition. */
const STORY: Passage = {
  title: { en: 'Rina’s first exhibition', id: 'Pameran pertama Rina' },
  lines: [
    { sentence: say(['丽娜', '的', '公司', '首次', '参加', '大型', '展览', '。'], 'Rina’s company took part in a big exhibition for the first time.', 'Perusahaan Rina ikut pameran besar untuk pertama kalinya.') },
    { sentence: say(['她', '负责', '接待', '前来', '参观', '的', '嘉宾', '。'], 'She looked after the guests who came to visit.', 'Dia bertugas menyambut tamu kehormatan yang datang berkunjung.') },
    { sentence: say(['她', '给', '每', '位', '客人', '一', '张', '名片', '。'], 'She gave every visitor a business card.', 'Dia memberi setiap tamu sebuah kartu nama.') },
    { sentence: say(['很', '多', '客人', '对', '手工', '做', '的', '包', '很', '感兴趣', '。'], 'Many visitors were interested in the handmade bags.', 'Banyak tamu tertarik pada tas buatan tangan.') },
    { sentence: say(['展览', '结束', '以后', '，', '经理', '说', '她', '做', '得', '很', '好', '。'], 'After the exhibition, the manager said she had done very well.', 'Setelah pameran selesai, manajer bilang kerjanya sangat bagus.') },
  ],
};

/**
 * HSK5_UNIT19 — Rina's company takes part in a big trade fair in Jakarta for the first time; Teacher Wang visits the stand and Rina shows the handmade products.
 * Uses 2025 levels 1–4, HSK 5 words of earlier units and this unit's level-5 words only.
 * Grammar: 〔五级 389〕 主语+动词+有+宾语 and 〔五级 388〕 主语+有着+宾语. All text is original.
 */
export const HSK5_UNIT19: Unit = {
  id: 'hsk5-u19',
  level: 5,
  title: { en: 'At the trade fair', id: 'Di pameran dagang' },
  scene: { en: 'Rina welcomes guests and shows her company’s products at a big trade fair', id: 'Rina menyambut tamu dan memperkenalkan produk perusahaannya di pameran dagang besar' },
  goal: {
    en: 'I can welcome guests at a trade fair and introduce products and a programme.',
    id: 'Saya bisa menyambut tamu di pameran dagang dan memperkenalkan produk serta acaranya.',
  },
  emblem: '展览',
  lessons: [
    {
      id: 'hsk5-u19-l1',
      title: { en: 'Getting ready for the fair', id: 'Bersiap untuk pameran' },
      teaches: ['展览', '展出', '展示', '大型', '主题', '召开', '开幕', '首次'],
      exercises: [
        { kind: K.NewWord, word: '展览', example: say(['这个', '周末', '有', '一', '个', '很', '大', '的', '展览', '。'], 'There is a big exhibition this weekend.', 'Akhir pekan ini ada pameran besar.'), collocations: [say(['参观', '展览'], 'visit an exhibition', 'mengunjungi pameran')] },
        { kind: K.NewWord, word: '展出', example: say(['这', '次', '一共', '展出', '了', '五', '百', '多', '件', '作品', '。'], 'More than five hundred works are on display this time.', 'Kali ini ada lebih dari lima ratus karya yang dipamerkan.') },
        { kind: K.ChooseMeaning, word: '展览', options: ['展览', '会议', '比赛'] },
        { kind: K.NewWord, word: '展示', example: say(['经理', '向', '客人', '展示', '了', '公司', '的', '新', '商品', '。'], 'The manager showed the company’s new products to the visitors.', 'Manajer memperlihatkan produk baru perusahaan kepada tamu.'), collocations: [say(['展示', '商品'], 'show a product', 'memperlihatkan produk')] },
        { kind: K.Listen, word: '展示', options: ['展示', '质量', '表示'] },
        { kind: K.NewWord, word: '大型', example: say(['这', '是', '今年', '最', '大型', '的', '展览', '。'], 'This is the largest trade exhibition of the year.', 'Ini pameran dagang terbesar tahun ini.') },
        { kind: K.NewWord, word: '主题', example: say(['这', '次', '展览', '的', '主题', '是', '城市', '生活', '。'], 'The theme of this exhibition is city life.', 'Tema pameran ini adalah kehidupan kota.') },
        { kind: K.ChooseMeaning, word: '主题', options: ['主题', '问题', '题'] },
        { kind: K.NewWord, word: '召开', example: say(['公司', '明天', '要', '召开', '一', '个', '重要', '的', '会议', '。'], 'The company is holding an important meeting tomorrow.', 'Besok perusahaan akan mengadakan rapat penting.'), collocations: [say(['召开', '会议'], 'hold a meeting', 'mengadakan rapat')] },
        { kind: K.NewWord, word: '开幕', example: say(['展览', '上午', '十', '点', '开幕', '。'], 'The exhibition opens at ten in the morning.', 'Pameran dibuka pukul sepuluh pagi.') },
        { kind: K.Listen, word: '开幕', options: ['开幕', '开始', '打开'] },
        { kind: K.NewWord, word: '首次', example: say(['这', '是', '她', '首次', '来', '中国', '。'], 'This is her first time in China.', 'Ini pertama kalinya dia datang ke Tiongkok.') },
        { kind: K.Listen, word: '首次', options: ['首次', '手机', '收拾'] },
        { kind: K.Contrast, words: ['展出', '展示'], note: { en: '展出 means to put things on display at an exhibition (展出作品). 展示 means to show something to people so they can see it clearly, and can be used for skills or ideas too (展示能力).', id: '展出 berarti memajang barang di pameran (展出作品). 展示 berarti memperlihatkan sesuatu agar orang melihatnya dengan jelas, juga untuk kemampuan atau gagasan (展示能力).' }, sentence: say(['这', '次', '展览', '一共', '展出', '了', '三', '十', '多', '种', '包', '。'], 'This exhibition shows more than thirty kinds of bags.', 'Pameran ini memamerkan lebih dari tiga puluh jenis tas.') },
        { kind: K.Collocate, pairs: [['召开', '会议'], ['参观', '展览'], ['展示', '商品'], ['大型', '活动']] },
        { kind: K.Build, sentence: say(['我们', '公司', '首次', '参加', '大型', '展览', '。'], 'Our company is taking part in a big exhibition for the first time.', 'Perusahaan kami ikut pameran besar untuk pertama kalinya.'), distractors: ['主题', '召开'] },
        { kind: K.Build, sentence: say(['展览', '明天', '上午', '九', '点', '开幕', '。'], 'The exhibition opens at nine tomorrow morning.', 'Pameran dibuka besok pukul sembilan pagi.'), distractors: ['展示', '首次'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['这', '次', '展览', '的', '主题', '是', '什么', '？'], 'What is the theme of this exhibition?', 'Apa tema pameran ini?'), options: [say(['主题', '是', '新', '的', '生活', '方式', '。'], 'The theme is new ways of living.', 'Temanya cara hidup baru.'), say(['展览', '在', '三', '楼', '。'], 'The exhibition is on the third floor.', 'Pamerannya di lantai tiga.'), say(['我', '昨天', '看', '了', '一', '个', '电影', '。'], 'I saw a film yesterday.', 'Kemarin aku menonton film.')], answer: 0 },
        { kind: K.Match, words: ['展览', '大型', '开幕', '首次'] },
      ],
    },
    {
      id: 'hsk5-u19-l2',
      title: { en: 'Welcoming guests', id: 'Menyambut tamu' },
      teaches: ['嘉宾', '出席', '光临', '迎接', '接待', '前来', '小姐', '名片'],
      exercises: [
        { kind: K.NewWord, word: '嘉宾', example: say(['今天', '有', '很', '多', '嘉宾', '来', '参观', '展览', '。'], 'Many guests came to visit the exhibition today.', 'Hari ini banyak tamu kehormatan datang ke pameran.') },
        { kind: K.NewWord, word: '出席', example: say(['公司', '的', '经理', '都', '出席', '了', '开幕', '活动', '。'], 'All the company’s managers attended the opening.', 'Semua manajer perusahaan menghadiri acara pembukaan.'), collocations: [say(['出席', '会议'], 'attend a meeting', 'menghadiri rapat')] },
        { kind: K.ChooseMeaning, word: '出席', options: ['出席', '离开', '迟到'] },
        { kind: K.NewWord, word: '光临', example: say(['欢迎', '光临', '！', '请', '进', '。'], 'Welcome! Please come in.', 'Selamat datang! Silakan masuk.') },
        { kind: K.NewWord, word: '迎接', example: say(['我们', '到', '机场', '迎接', '中国', '来', '的', '客人', '。'], 'We went to the airport to meet the guests from China.', 'Kami ke bandara menyambut tamu dari Tiongkok.') },
        { kind: K.Listen, word: '迎接', options: ['迎接', '赢得', '应该'] },
        { kind: K.NewWord, word: '接待', example: say(['丽娜', '负责', '接待', '前来', '参观', '的', '客人', '。'], 'Rina is in charge of receiving the visitors.', 'Rina bertugas menerima tamu yang datang berkunjung.'), collocations: [say(['接待', '客人'], 'receive guests', 'menerima tamu')] },
        { kind: K.NewWord, word: '前来', example: say(['感谢', '大家', '前来', '参加', '这', '次', '活动', '。'], 'Thank you all for coming to this event.', 'Terima kasih semuanya sudah datang ke acara ini.') },
        { kind: K.ChooseMeaning, word: '接待', options: ['接待', '迎接', '光临'] },
        { kind: K.NewWord, word: '小姐', example: say(['王', '小姐', '是', '展览', '的', '负责人', '。'], 'Miss Wang is in charge of the exhibition.', 'Nona Wang adalah penanggung jawab pameran.') },
        { kind: K.NewWord, word: '名片', example: say(['这', '是', '我', '的', '名片', '，', '有', '问题', '可以', '给', '我', '打电话', '。'], 'Here is my card. Call me if you have any questions.', 'Ini kartu nama saya, kalau ada pertanyaan silakan telepon.') },
        { kind: K.Listen, word: '名片', options: ['名片', '明天', '面包'] },
        { kind: K.Collocate, pairs: [['接待', '客人'], ['出席', '会议'], ['欢迎', '光临'], ['迎接', '嘉宾']] },
        { kind: K.Build, sentence: say(['感谢', '各位', '嘉宾', '前来', '参观', '。'], 'Thank you, honoured guests, for coming.', 'Terima kasih kepada para tamu kehormatan yang sudah datang.'), distractors: ['名片', '出席'] },
        { kind: K.Build, sentence: say(['这', '位', '小姐', '给', '了', '我', '一', '张', '名片', '。'], 'This young lady gave me a business card.', 'Nona ini memberiku sebuah kartu nama.'), distractors: ['光临', '接待'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['明天', '的', '会议', '你', '会', '出席', '吗', '？'], 'Will you attend tomorrow’s meeting?', 'Apakah kamu akan menghadiri rapat besok?'), options: [say(['会', '的', '，', '我', '一定', '准时', '到', '。'], 'Yes, I’ll definitely be on time.', 'Ya, aku pasti datang tepat waktu.'), say(['我', '的', '名片', '在', '包', '里', '。'], 'My card is in my bag.', 'Kartu namaku ada di tas.'), say(['那个', '酒店', '很', '大', '。'], 'That hotel is very big.', 'Hotel itu sangat besar.')], answer: 0 },
        { kind: K.Match, words: ['嘉宾', '名片', '前来', '迎接'] },
      ],
    },
    {
      id: 'hsk5-u19-l3',
      title: { en: 'The programme', id: 'Susunan acara' },
      teaches: ['大会', '环节', '如下', '至', '先后', '陆续', '近期', '近日', '展开'],
      exercises: [
        { kind: K.NewWord, word: '大会', example: say(['今年', '的', '大会', '在', '北京', '召开', '。'], 'This year’s conference is held in Beijing.', 'Konferensi tahun ini diadakan di Beijing.') },
        { kind: K.NewWord, word: '环节', example: say(['活动', '的', '最后', '一', '个', '环节', '是', '回答', '问题', '。'], 'The last part of the event is a question session.', 'Sesi terakhir acara ini adalah tanya jawab.') },
        { kind: K.ChooseMeaning, word: '环节', options: ['环节', '节目', '主题'] },
        { kind: K.NewWord, word: '如下', example: say(['大会', '的', '安排', '如下', '。'], 'The conference programme is as follows.', 'Susunan acara konferensi sebagai berikut.') },
        { kind: K.NewWord, word: '至', example: say(['展览', '时间', '是', '上午', '九', '点', '至', '下午', '五', '点', '。'], 'The exhibition is open from nine a.m. to five p.m.', 'Pameran berlangsung dari pukul sembilan pagi sampai lima sore.') },
        { kind: K.Listen, word: '至', options: ['至', '只', '纸'] },
        { kind: K.NewWord, word: '先后', example: say(['他', '先后', '去', '过_guo', '三', '个', '国家', '工作', '。'], 'He has worked in three countries, one after another.', 'Dia sudah bekerja di tiga negara secara berturut-turut.') },
        { kind: K.NewWord, word: '陆续', example: say(['客人', '们', '陆续', '来', '到', '了', '会', '场', '。'], 'The guests arrived at the venue one by one.', 'Para tamu datang ke tempat acara satu per satu.') },
        { kind: K.Listen, word: '陆续', options: ['陆续', '继续', '旅游'] },
        { kind: K.NewWord, word: '近期', example: say(['公司', '近期', '会', '推出', '一', '个', '新', '商品', '。'], 'The company will launch a new product soon.', 'Dalam waktu dekat perusahaan akan meluncurkan produk baru.') },
        { kind: K.NewWord, word: '近日', example: say(['近日', '，', '雅加达', '召开', '了', '一', '个', '大型', '展览', '。'], 'A big exhibition was held in Jakarta in the past few days.', 'Beberapa hari ini, di Jakarta diadakan pameran besar.') },
        { kind: K.NewWord, word: '展开', example: say(['大会', '开幕', '以后', '，', '各个', '环节', '陆续', '展开', '。'], 'After the conference opened, each part got under way one by one.', 'Setelah konferensi dibuka, setiap sesi dimulai satu per satu.') },
        { kind: K.Listen, word: '展开', options: ['展开', '打开', '离开'] },
        { kind: K.Contrast, words: ['近期', '近日'], note: { en: '近日 means "these last few days" (or the next few days), a very short time. 近期 is a longer period around now, often the coming weeks or months.', id: '近日 berarti "beberapa hari ini" (atau beberapa hari lagi), waktu yang sangat singkat. 近期 adalah periode yang lebih panjang sekitar sekarang, sering minggu atau bulan mendatang.' }, sentence: say(['公司', '近期', '没有', '大', '的', '活动', '。'], 'The company has no big events coming up for a while.', 'Dalam waktu dekat perusahaan tidak ada acara besar.') },
        { kind: K.Build, sentence: say(['客人', '们', '陆续', '来', '到', '了', '展览', '中', '心', '。'], 'The guests arrived at the exhibition centre one by one.', 'Para tamu satu per satu tiba di pusat pameran.'), distractors: ['如下', '近日'] },
        { kind: K.Build, sentence: say(['大会', '的', '时间', '是', '三', '月', '一', '日', '至', '三', '日', '。'], 'The conference runs from the first to the third of March.', 'Konferensi berlangsung dari tanggal satu sampai tiga Maret.'), distractors: ['先后', '环节'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['下午', '的', '大会', '有', '哪些', '环节', '？'], 'What parts does this afternoon’s conference have?', 'Konferensi sore ini ada sesi apa saja?'), options: [say(['先', '是', '经理', '介绍', '新', '商品', '，', '然后', '是', '回答', '问题', '。'], 'First the manager presents new goods, then questions.', 'Pertama manajer memperkenalkan barang baru, lalu tanya jawab.'), say(['大会', '在', '北京', '。'], 'The conference is in Beijing.', 'Konferensinya di Beijing.'), say(['我', '近日', '很', '忙', '，', '没有', '时间', '吃', '饭', '。'], 'I’ve been busy lately and had no time to eat.', 'Beberapa hari ini aku sibuk, tidak sempat makan.')], answer: 0 },
        { kind: K.Match, words: ['大会', '如下', '陆续', '先后'] },
      ],
    },
    {
      id: 'hsk5-u19-l4',
      title: { en: 'Crafts and museums', id: 'Kerajinan dan museum' },
      teaches: ['博物馆', '工艺', '手工', '价值', '在内', '住宿'],
      exercises: [
        { kind: K.NewWord, word: '博物馆', example: say(['这个', '博物馆', '里', '有', '很', '多', '老', '东西', '。'], 'There are lots of old things in this museum.', 'Di museum ini ada banyak benda tua.'), collocations: [say(['参观', '博物馆'], 'visit a museum', 'mengunjungi museum')] },
        { kind: K.NewWord, word: '工艺', example: say(['这', '种', '包', '的', '工艺', '很', '复杂', '。'], 'The technique for this kind of bag is complicated.', 'Teknik pembuatan tas jenis ini rumit.') },
        { kind: K.ChooseMeaning, word: '工艺', options: ['工艺', '工作', '工资'] },
        { kind: K.NewWord, word: '手工', example: say(['这', '件', '衣服', '是', '手工', '做', '的', '。'], 'This piece of clothing is handmade.', 'Baju ini buatan tangan.') },
        { kind: K.Listen, word: '手工', options: ['手工', '手机', '首都'] },
        { kind: K.NewWord, word: '价值', example: say(['这些', '老', '照片', '很', '有', '价值', '。'], 'These old photos are very valuable.', 'Foto-foto tua ini sangat bernilai.'), collocations: [say(['有', '价值'], 'be valuable', 'bernilai')] },
        { kind: K.ChooseMeaning, word: '价值', options: ['价值', '价格', '质量'] },
        { kind: K.NewWord, word: '在内', example: say(['连', '经理', '在内', '，', '一共', '有', '十', '个', '人', '参加', '。'], 'Ten people took part, including the manager.', 'Termasuk manajer, ada sepuluh orang yang ikut.') },
        { kind: K.NewWord, word: '住宿', example: say(['公司', '给', '客人', '安排', '了', '住宿', '。'], 'The company arranged accommodation for the guests.', 'Perusahaan mengatur penginapan untuk tamu.') },
        { kind: K.Listen, word: '住宿', options: ['住宿', '注意', '主意'] },
        { kind: K.Collocate, pairs: [['参观', '博物馆'], ['安排', '住宿'], ['有', '价值'], ['工艺', '复杂']] },
        { kind: K.Build, sentence: say(['这些', '包', '都', '是', '手工', '做', '的', '，', '很', '有', '价值', '。'], 'These bags are all handmade and very valuable.', 'Tas-tas ini semuanya buatan tangan dan sangat bernilai.'), distractors: ['住宿', '在内'] },
        { kind: K.Build, sentence: say(['连', '住宿', '在内', '，', '一共', '三', '千', '块', '。'], 'Including accommodation, it is three thousand in total.', 'Termasuk penginapan, totalnya tiga ribu.'), distractors: ['工艺', '博物馆'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['这个', '包', '为什么', '这么', '贵', '？'], 'Why is this bag so expensive?', 'Kenapa tas ini mahal sekali?'), options: [say(['它', '是', '手工', '做', '的', '，', '工艺', '很', '复杂', '。'], 'It is handmade and the technique is complicated.', 'Tas ini buatan tangan dan tekniknya rumit.'), say(['博物馆', '星期', '一', '不', '开', '门', '。'], 'The museum is closed on Mondays.', 'Museum tutup hari Senin.'), say(['我们', '住', '在', '一', '家', '小', '酒店', '。'], 'We stay in a small hotel.', 'Kami menginap di hotel kecil.')], answer: 0 },
        { kind: K.Match, words: ['博物馆', '手工', '价值', '住宿'] },
      ],
    },
    {
      id: 'hsk5-u19-l5',
      title: { en: 'Reading: at the stand', id: 'Membaca: di stan pameran' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: FAIR },
        { kind: K.Grammar, card: { title: { en: '〔五级 389〕 Subject + V + 有 + object: something is written, painted, placed on…', id: '〔五级 389〕 Subjek + KK + 有 + objek: ada sesuatu yang tertulis, tergambar, terletak di…' }, pattern: '地方 / 东西 + 动词（写、画、放、挂）+ 有 + 宾语', rule: { en: 'A place or object comes first, then a verb like 写, 画, 放 or 挂, then 有 and what is there. It says something is attached to or placed on it. It is more formal than 上面写着…', id: 'Tempat atau benda di depan, lalu kata kerja seperti 写, 画, 放 atau 挂, lalu 有 dan apa yang ada. Menyatakan sesuatu menempel atau diletakkan di situ. Lebih formal daripada 上面写着…' }, examples: [say(['这个', '包', '上', '画', '有', '雅加达', '的', '老', '房子', '。'], 'This bag has old Jakarta houses painted on it.', 'Tas ini bergambar rumah-rumah tua Jakarta.'), say(['名片', '上', '写', '有', '公司', '的', '名字', '和', '电话', '。'], 'The card has the company’s name and phone number on it.', 'Di kartu nama tertulis nama dan nomor telepon perusahaan.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 388〕 Subject + 有着 + object: to have, to possess (formal)', id: '〔五级 388〕 Subjek + 有着 + objek: memiliki (formal)' }, pattern: '主语 + 有着 + （很长的 / 很深的 / 重要的）+ 宾语', rule: { en: '有着 is a formal 有 for abstract things such as history, relations, feelings or meaning. The object usually has a describing word in front of it. It cannot take 没.', id: '有着 adalah 有 yang formal untuk hal abstrak seperti sejarah, hubungan, perasaan atau makna. Objeknya biasanya diberi keterangan di depannya. Tidak bisa dipakai dengan 没.' }, examples: [say(['两', '个', '国家', '的', '手工', '都', '有着', '很', '长', '的', '历史', '。'], 'Handicrafts in both countries have a long history.', 'Kerajinan tangan di kedua negara punya sejarah panjang.'), say(['中国', '和', '印度尼西亚', '有着', '很', '长', '的', '友好', '历史', '。'], 'China and Indonesia have a long history of friendship.', 'Tiongkok dan Indonesia punya sejarah persahabatan yang panjang.')] } },
        { kind: K.ReadPassage, passage: FAIR, question: { prompt: say(['这', '次', '展览', '对', '丽娜', '的', '公司', '来说', '有', '什么', '特别', '？'], 'What is special about this exhibition for Rina’s company?', 'Apa yang istimewa dari pameran ini bagi perusahaan Rina?'), options: [say(['公司', '首次', '参加', '大型', '展览'], 'It is the company’s first big exhibition', 'Pertama kali perusahaan ikut pameran besar'), say(['展览', '在', '公司', '里面'], 'The exhibition is inside the company', 'Pamerannya di dalam perusahaan'), say(['王', '老师', '是', '展览', '的', '负责人'], 'Teacher Wang runs the exhibition', 'Guru Wang penanggung jawab pameran'), say(['展览', '只有', '一', '天'], 'The exhibition lasts one day', 'Pamerannya hanya satu hari')], answer: 0 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: FAIR, question: { prompt: say(['丽娜', '给', '王', '老师', '看', '的', '包', '上', '画', '有', '什么', '？'], 'What is painted on the bag Rina shows Teacher Wang?', 'Apa gambar di tas yang diperlihatkan Rina kepada Guru Wang?'), options: [say(['北京', '的', '老', '房子'], 'Old houses in Beijing', 'Rumah tua di Beijing'), say(['雅加达', '的', '老', '房子'], 'Old houses in Jakarta', 'Rumah tua di Jakarta'), say(['公司', '的', '名字'], 'The company’s name', 'Nama perusahaan'), say(['很', '多', '花'], 'Lots of flowers', 'Banyak bunga')], answer: 1 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: FAIR, question: { prompt: say(['名片', '为什么', '快', '送', '完', '了', '？'], 'Why are the business cards nearly gone?', 'Mengapa kartu namanya hampir habis?'), options: [say(['名片', '太', '少', '了'], 'There were too few cards', 'Kartu namanya terlalu sedikit'), say(['王', '老师', '拿', '走', '了'], 'Teacher Wang took them', 'Guru Wang mengambilnya'), say(['很', '多', '客人', '前来', '参观'], 'Many visitors came', 'Banyak tamu datang berkunjung'), say(['经理', '不', '让', '送'], 'The manager stopped them', 'Manajer melarang memberikannya')], answer: 2 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: FAIR, question: { prompt: say(['下午', '三', '点', '至', '五', '点', '有', '什么', '环节', '？'], 'What is on from three to five?', 'Ada sesi apa dari jam tiga sampai lima?'), options: [say(['丽娜', '回', '公司'], 'Rina goes back to the office', 'Rina kembali ke kantor'), say(['大家', '去', '博物馆'], 'Everyone goes to the museum', 'Semua pergi ke museum'), say(['展览', '结束'], 'The exhibition ends', 'Pameran selesai'), say(['经理', '向', '嘉宾', '展示', '新', '商品'], 'The manager shows new products to guests', 'Manajer memperkenalkan produk baru kepada tamu')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['这', '是', '我们', '公司', '首次', '参加', '这么', '大型', '的', '展览', '。'], 'This is the first time our company has taken part in such a big exhibition.', 'Ini pertama kalinya perusahaan kami ikut pameran sebesar ini.'), say(['开幕', '以后', '，', '已经', '有', '很', '多', '客人', '前来', '参观', '。'], 'Since the opening, many visitors have come.', 'Sejak pembukaan, sudah banyak tamu yang datang berkunjung.')], gaps: [{ line: 0, index: 4, options: ['首次', '近日', '先后', '陆续'] }, { line: 0, index: 7, options: ['大型', '手工', '主题', '价值'] }, { line: 1, index: 0, options: ['开幕', '召开', '出席', '迎接'] }, { line: 1, index: 8, options: ['前来', '展开', '接待', '住宿'] }] },
      ],
    },
    {
      id: 'hsk5-u19-l6',
      title: { en: 'Listening: a call from Beijing', id: 'Mendengar: telepon dari Beijing' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['开幕', '那', '天', '怎么样', '？'], 'What was the opening day like?', 'Bagaimana hari pembukaannya?'), options: [say(['下', '了', '大', '雨'], 'It rained heavily', 'Hujan deras'), say(['没有', '人', '来'], 'Nobody came', 'Tidak ada yang datang'), say(['很', '多', '嘉宾', '出席'], 'Many guests attended', 'Banyak tamu kehormatan hadir'), say(['丽娜', '迟到', '了'], 'Rina was late', 'Rina terlambat')], answer: 2 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['丽娜', '在', '展览', '上', '负责', '什么', '？'], 'What was Rina in charge of at the exhibition?', 'Apa tugas Rina di pameran?'), options: [say(['接待', '中国', '来', '的', '客人'], 'Receiving guests from China', 'Menerima tamu dari Tiongkok'), say(['安排', '酒店'], 'Booking hotels', 'Memesan hotel'), say(['展示', '新', '商品'], 'Showing new products', 'Memperkenalkan produk baru'), say(['写', '文章'], 'Writing articles', 'Menulis artikel')], answer: 0 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['展览', '结束', '以后', '，', '他们', '带', '客人', '去', '了', '哪儿', '？'], 'Where did they take the guests after the exhibition?', 'Ke mana mereka mengajak tamu setelah pameran?'), options: [say(['去', '机场'], 'To the airport', 'Ke bandara'), say(['去', '博物馆'], 'To a museum', 'Ke museum'), say(['去', '公司'], 'To the office', 'Ke kantor'), say(['去', '海', '边'], 'To the seaside', 'Ke pantai')], answer: 1 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['丽娜', '的', '公司', '参加', '了', '一', '个', '大型', '展览', '。'], 'Rina’s company took part in a big exhibition.', 'Perusahaan Rina ikut pameran besar.'), say(['开幕', '那', '天', '，', '很', '多', '嘉宾', '出席', '了', '。'], 'On the opening day many guests attended.', 'Pada hari pembukaan banyak tamu hadir.'), say(['丽娜', '每', '天', '接待', '中国', '来', '的', '客人', '。'], 'Rina received guests from China every day.', 'Rina setiap hari menerima tamu dari Tiongkok.'), say(['展览', '结束', '以后', '，', '他们', '带', '客人', '参观', '了', '博物馆', '。'], 'After the exhibition they took the guests to a museum.', 'Setelah pameran, mereka mengajak tamu ke museum.'), say(['下', '个', '月', '，', '公司', '还', '要', '召开', '一', '次', '大会', '。'], 'Next month the company will hold a big meeting.', 'Bulan depan perusahaan akan mengadakan rapat besar.')], hint: { en: 'Put the events in order.', id: 'Urutkan peristiwanya.' } },
        { kind: K.Speak, sentence: say(['感谢', '各位', '嘉宾', '前来', '参观', '我们', '的', '展览', '。'], 'Thank you, honoured guests, for visiting our exhibition.', 'Terima kasih kepada para tamu kehormatan yang sudah mengunjungi pameran kami.') },
      ],
    },
    {
      id: 'hsk5-u19-l7',
      title: { en: 'Writing: an event I attended', id: 'Menulis: acara yang pernah kuhadiri' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['上', '个', '月', '，', '我', '参观', '了', '一', '个', '大型', '展览', '。'], 'Last month I visited a big exhibition.', 'Bulan lalu aku mengunjungi pameran besar.'), say(['展览', '的', '主题', '是', '手工', '和', '生活', '。'], 'The theme was handicrafts and daily life.', 'Tema pamerannya kerajinan tangan dan kehidupan.'), say(['一共', '有', '两', '百', '多', '家', '公司', '展出', '了', '自己', '的', '商品', '。'], 'More than two hundred companies showed their products.', 'Ada lebih dari dua ratus perusahaan yang memamerkan produknya.'), say(['我', '最', '喜欢', '一', '种', '手工', '做', '的', '包', '，', '上面', '画', '有', '很', '多', '花', '。'], 'My favourite was a handmade bag with lots of flowers painted on it.', 'Yang paling kusukai adalah tas buatan tangan bergambar banyak bunga.'), say(['那', '家', '公司', '的', '小姐', '给', '了', '我', '一', '张', '名片', '。'], 'A young lady from that company gave me her card.', 'Nona dari perusahaan itu memberiku kartu nama.'), say(['我', '觉得', '这', '次', '展览', '很', '有', '价值', '。'], 'I think the exhibition was very worthwhile.', 'Menurutku pameran itu sangat bermanfaat.')], removed: [2, 4], extra: [say(['我', '家', '附近', '新', '开', '了', '一', '家', '超市', '。'], 'A new supermarket has opened near my home.', 'Di dekat rumahku baru dibuka sebuah supermarket.')] },
        { kind: K.Retell, passage: STORY, keywords: ['首次', '接待', '嘉宾', '名片', '手工'] },
        { kind: K.Compose, word: '展示', model: say(['老师', '在', '课', '上', '给', '我们', '展示', '了', '很', '多', '照片', '。'], 'The teacher showed us many photos in class.', 'Guru memperlihatkan banyak foto kepada kami di kelas.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write about an exhibition, fair or big event you once went to: what was its theme, what was on display, and what did you think of it? Write at least 100 characters.', id: 'Tulis tentang pameran atau acara besar yang pernah kamu datangi: apa temanya, apa yang dipamerkan, dan apa pendapatmu? Tulis minimal 100 karakter.' }, minChars: 100, targets: ['展览', '主题', '价值'], checklist: [{ en: 'I said when and where the event was.', id: 'Aku menyebutkan kapan dan di mana acaranya.' }, { en: 'I described what was on display.', id: 'Aku menggambarkan apa yang dipamerkan.' }, { en: 'I said what I thought of it.', id: 'Aku menyebutkan pendapatku.' }, { en: 'I used V + 有 or 有着.', id: 'Aku memakai KK + 有 atau 有着.' }], model: [say(['去年', '冬天', '，', '我', '在', '北京', '参观', '了', '一', '个', '大型', '展览', '。'], 'Last winter I visited a big exhibition in Beijing.', 'Musim dingin tahun lalu aku mengunjungi pameran besar di Beijing.'), say(['展览', '的', '主题', '是', '老', '北京', '的', '生活', '。'], 'Its theme was life in old Beijing.', 'Temanya kehidupan Beijing tempo dulu.'), say(['展览', '一共', '展出', '了', '三', '百', '多', '张', '老', '照片', '，', '还', '有', '很', '多', '手工', '做', '的', '东西', '。'], 'It showed more than three hundred old photos and many handmade things.', 'Ada lebih dari tiga ratus foto tua yang dipamerkan, juga banyak barang buatan tangan.'), say(['有', '一', '张', '照片', '上', '写', '有', '一', '百', '年', '前', '的', '日期', '，', '我', '看', '了', '很', '久', '。'], 'One photo had a date from a hundred years ago written on it, and I looked at it for a long time.', 'Di salah satu foto tertulis tanggal seratus tahun lalu, aku lama memandanginya.'), say(['这些', '照片', '让', '我', '了解', '了', '北京', '的', '历史', '。'], 'These photos helped me understand Beijing’s history.', 'Foto-foto ini membuatku memahami sejarah Beijing.'), say(['我', '觉得', '这个', '展览', '很', '有', '价值', '，', '因为', '老', '照片', '里', '有着', '很', '多', '故事', '。'], 'I think the exhibition was very worthwhile, because old photos hold many stories.', 'Menurutku pameran itu sangat bernilai, karena foto-foto tua menyimpan banyak cerita.')] },
      ],
    },
    {
      id: 'hsk5-u19-l8',
      title: { en: 'Review: at the trade fair', id: 'Ulasan: di pameran dagang' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '召开', options: ['召开', '展开', '出席'] },
        { kind: K.Listen, word: '嘉宾', options: ['嘉宾', '加班', '价格'] },
        { kind: K.Collocate, pairs: [['召开', '会议'], ['接待', '客人'], ['参观', '博物馆'], ['展示', '商品']] },
        { kind: K.Contrast, words: ['展出', '展示'], note: { en: '展出 means to put things on display at an exhibition (展出作品). 展示 means to show something to people so they can see it clearly, and can be used for skills or ideas too (展示能力).', id: '展出 berarti memajang barang di pameran (展出作品). 展示 berarti memperlihatkan sesuatu agar orang melihatnya dengan jelas, juga untuk kemampuan atau gagasan (展示能力).' }, sentence: say(['她', '在', '比赛', '中', '展示', '了', '自己', '的', '能力', '。'], 'She showed her ability in the competition.', 'Dia menunjukkan kemampuannya dalam lomba.') },
        { kind: K.Compose, word: '价值', model: say(['这', '本', '书', '对', '我', '很', '有', '价值', '。'], 'This book is very valuable to me.', 'Buku ini sangat bernilai bagiku.'), minChars: 8 },
        { kind: K.Build, sentence: say(['经理', '向', '嘉宾', '展示', '了', '新', '商品', '。'], 'The manager showed the new product to the guests.', 'Manajer memperkenalkan produk baru kepada tamu kehormatan.'), distractors: ['住宿', '陆续'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['展览', '几', '点', '开幕', '？'], 'What time does the exhibition open?', 'Pameran dibuka jam berapa?'), options: [say(['上午', '十', '点', '，', '您', '可以', '早', '一点儿', '来', '。'], 'At ten a.m.; you can come a bit early.', 'Jam sepuluh pagi, Anda bisa datang lebih awal.'), say(['展览', '在', '雅加达', '。'], 'The exhibition is in Jakarta.', 'Pamerannya di Jakarta.'), say(['我', '没有', '名片', '。'], 'I don’t have a card.', 'Aku tidak punya kartu nama.')], answer: 0 },
        { kind: K.Match, words: ['光临', '环节', '近日', '在内'] },
        { kind: K.Listen, word: '工艺', options: ['工艺', '公园', '公司'] },
        { kind: K.Match, words: ['主题', '小姐', '至', '展开'] },
      ],
    },
  ],
};
