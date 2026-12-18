import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** COLUMN — Column: from one small shop to thirty. */
const COLUMN: Passage = {
  title: { en: 'Column: from one small shop to thirty', id: 'Kolom: dari satu kedai kecil menjadi tiga puluh' },
  lines: [
    { sentence: say(['我', '的', '大学', '同学', '毕业', '以后', '没有', '去', '大', '公司', '工作', '，', '而', '是', '决定', '自己', '创业', '。'], 'After graduating, my university classmate didn’t join a big company but decided to start his own business.', 'Setelah lulus, teman kuliahku tidak bekerja di perusahaan besar, tetapi memutuskan merintis usaha sendiri.') },
    { sentence: say(['最初', '，', '他', '只有', '一', '家', '很', '小', '的', '咖啡', '店', '，', '资金', '很', '有限', '，', '老板', '和', '服务员', '都', '是', '他', '一', '个', '人', '。'], 'At first he had only a tiny coffee shop with very limited funds; he was both the owner and the waiter.', 'Pada awalnya dia hanya punya kedai kopi kecil dengan dana yang sangat terbatas; pemilik dan pelayannya dia sendiri.') },
    { sentence: say(['创业', '初期', '的', '生活', '很', '艰苦', '，', '他', '每', '天', '工作', '十', '几', '个', '小时', '，', '挣', '的', '钱', '却', '很', '少', '。'], 'Life in the early days was hard: he worked over ten hours a day but earned very little.', 'Kehidupan di tahap awal sangat berat: dia bekerja lebih dari sepuluh jam sehari, tetapi penghasilannya sedikit.') },
    { sentence: say(['很', '多', '人', '劝', '他', '谨慎', '一点儿', '，', '因为', '开', '店', '的', '风险', '很', '大', '，', '一旦', '亏', '了', '钱', '，', '就', '很', '难', '再', '开始', '。'], 'Many people urged him to be careful, because opening a shop is risky; once you lose money, it’s hard to start again.', 'Banyak orang membujuknya agar berhati-hati, karena membuka toko berisiko besar; sekali rugi, sulit untuk mulai lagi.') },
    { sentence: say(['可是', '他', '是', '一', '个', '说', '干', '就', '干', '的', '人', '，', '敢于', '大胆', '地', '试', '新', '的', '办法', '。'], 'But he is someone who acts as soon as he decides, and he dares to boldly try new ways.', 'Tetapi dia orang yang begitu memutuskan langsung bertindak, dan berani mencoba cara-cara baru.') },
    { sentence: say(['他', '亲自', '回', '到', '家乡', '，', '找', '到', '了', '味道', '最好', '的', '咖啡', '。'], 'He went back to his hometown himself and found the best-tasting coffee.', 'Dia sendiri pulang ke kampung halamannya dan menemukan kopi dengan rasa terbaik.') },
    { sentence: say(['他', '还', '搞', '了', '一', '个', '新', '的', '经营', '模式', '，', '顾客', '可以', '在', '网上', '买', '咖啡', '，', '半', '个', '小时', '就', '送', '到', '。'], 'He also came up with a new business model: customers can buy coffee online and get it in half an hour.', 'Dia juga membuat model usaha baru: pelanggan bisa membeli kopi lewat internet dan kopinya sampai dalam setengah jam.') },
    { sentence: say(['这个', '模式', '提高', '了', '效率', '，', '小', '店', '的', '利润', '也', '越', '来', '越', '高', '。'], 'The model raised efficiency, and the shop’s profit kept rising.', 'Model ini meningkatkan efisiensi, dan laba kedai itu makin tinggi.') },
    { sentence: say(['三', '年', '以后', '，', '他', '成立', '了', '自己', '的', '企业', '，', '把', '挣', '到', '的', '钱', '都', '投入', '到', '新', '店', '里', '。'], 'Three years later he founded his own company and put all he had earned into new shops.', 'Tiga tahun kemudian dia mendirikan perusahaannya sendiri dan menanamkan semua penghasilannya ke toko-toko baru.') },
    { sentence: say(['现在', '，', '企业', '的', '规模', '不断', '扩大', '，', '在', '雅加达', '已经', '有', '三', '十', '家', '店', '在', '营业', '。'], 'Now the company keeps growing, with thirty shops open in Jakarta.', 'Sekarang skala perusahaannya terus bertambah, dan sudah ada tiga puluh toko yang beroperasi di Jakarta.') },
    { sentence: say(['上', '个', '月', '是', '企业', '成立', '十', '周年', '，', '他', '说', '自己', '凭借', '的', '不', '是', '好', '机会', '，', '而', '是', '创新', '。'], 'Last month was the company’s tenth anniversary; he said he relied not on lucky chances but on innovation.', 'Bulan lalu adalah ulang tahun kesepuluh perusahaannya; katanya dia tidak mengandalkan keberuntungan, tetapi inovasi.') },
    { sentence: say(['他', '的', '故事', '告诉', '我们', '，', '有', '了', '计划', '，', '就', '要', '努力', '执行', '，', '事业', '才', '会', '成功', '。'], 'His story tells us that once you have a plan, you must carry it out with effort; only then will your career succeed.', 'Kisahnya mengajarkan bahwa kalau sudah punya rencana, harus dilaksanakan dengan sungguh-sungguh, baru usaha akan berhasil.') },
  ],
};

/** CALL — Listening: a call with Li Ming. */
const CALL: Passage = {
  title: { en: 'Listening: a call with Li Ming', id: 'Mendengar: telepon dengan Li Ming' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '这个', '星期', '的', '文章', '写', '什么', '？'], 'Rina, what is this week’s article about?', 'Rina, artikel minggu ini tentang apa?') },
    { speaker: Character.Rina, sentence: say(['写', '我', '的', '一', '个', '大学', '同学', '，', '他', '开', '了', '一', '家', '咖啡', '店', '。'], 'About a university classmate of mine who opened a coffee shop.', 'Tentang teman kuliahku yang membuka kedai kopi.') },
    { speaker: Character.Li, sentence: say(['开', '咖啡', '店', '的', '人', '很', '多', '呀', '，', '他', '有', '什么', '特别', '的', '？'], 'Lots of people open coffee shops. What’s special about him?', 'Banyak orang membuka kedai kopi. Apa istimewanya dia?') },
    { speaker: Character.Rina, sentence: say(['他', '最初', '只有', '一', '家', '小', '店', '，', '现在', '已经', '有', '三', '十', '家', '了', '。'], 'At first he had one small shop; now he has thirty.', 'Awalnya dia hanya punya satu kedai kecil, sekarang sudah tiga puluh.') },
    { speaker: Character.Li, sentence: say(['真', '厉害', '！', '他', '的', '资金', '是', '从', '哪儿', '来', '的', '？'], 'Impressive! Where did his money come from?', 'Hebat! Dananya dari mana?') },
    { speaker: Character.Rina, sentence: say(['开始', '是', '跟', '家', '里', '借', '的', '，', '后来', '他', '用', '挣', '到', '的', '钱', '一', '家', '一', '家', '地', '开', '。'], 'At first he borrowed from his family; later he opened shops one by one with what he earned.', 'Awalnya pinjam dari keluarga, lalu dia membuka toko satu per satu dengan uang hasil usahanya.') },
    { speaker: Character.Li, sentence: say(['他', '不', '怕', '亏', '吗', '？'], 'Wasn’t he afraid of losing money?', 'Apa dia tidak takut rugi?') },
    { speaker: Character.Rina, sentence: say(['怕', '呀', '，', '所以', '每', '开', '一', '家', '新', '店', '以前', '，', '他', '都', '很', '谨慎', '，', '亲自', '去', '看', '地方', '。'], 'He was, so before every new shop he was careful and went to see the place himself.', 'Takut, jadi sebelum membuka toko baru dia selalu berhati-hati dan melihat tempatnya sendiri.') },
    { speaker: Character.Li, sentence: say(['大胆', '又', '谨慎', '，', '所以', '他', '能', '成功', '。'], 'Bold but careful, so he succeeded.', 'Berani tapi hati-hati, karena itu dia berhasil.') },
  ],
};

/** STORY — A small noodle shop. */
const STORY: Passage = {
  title: { en: 'A small noodle shop', id: 'Kedai mi kecil' },
  lines: [
    { sentence: say(['张', '阿姨', '退休', '以后', '，', '决定', '开', '一', '家', '面', '条', '店', '。'], 'After retiring, Auntie Zhang decided to open a noodle shop.', 'Setelah pensiun, Bibi Zhang memutuskan membuka kedai mi.') },
    { sentence: say(['最初', '，', '店', '很', '小', '，', '资金', '也', '很', '有限', '。'], 'At first the shop was small and her funds were limited.', 'Awalnya kedainya kecil dan dananya terbatas.') },
    { sentence: say(['她', '每', '天', '亲自', '做', '面', '条', '，', '工作', '非常', '艰苦', '。'], 'She made the noodles herself every day; the work was very hard.', 'Setiap hari dia membuat mi sendiri; pekerjaannya sangat berat.') },
    { sentence: say(['后来', '，', '她', '在', '网上', '卖', '面', '条', '，', '利润', '越', '来', '越', '高', '。'], 'Later she sold noodles online, and her profit kept rising.', 'Kemudian dia menjual mi lewat internet, dan labanya makin tinggi.') },
    { sentence: say(['今年', '，', '她', '又', '开', '了', '两', '家', '新', '店', '，', '扩大', '了', '规模', '。'], 'This year she opened two more shops and expanded.', 'Tahun ini dia membuka dua toko baru lagi dan memperluas skalanya.') },
  ],
};

/**
 * HSK5_UNIT16 — Rina's column profiles a university classmate who grew one small coffee shop into a company with thirty branches in Jakarta.
 * Uses 2025 levels 1–4, HSK 5 words of earlier units and this unit's level-5 words only.
 * Grammar: 〔五级 397〕 一旦……，就…… and 〔五级 363〕 说A就A. All text is original.
 */
export const HSK5_UNIT16: Unit = {
  id: 'hsk5-u16',
  level: 5,
  title: { en: 'A start-up story', id: 'Kisah merintis usaha' },
  scene: { en: 'Rina writes about a classmate who turned a small coffee shop into a company', id: 'Rina menulis tentang teman kuliah yang mengubah kedai kopi kecil menjadi perusahaan' },
  goal: {
    en: 'I can tell the story of a small business: starting out, taking risks and growing.',
    id: 'Saya bisa menceritakan kisah usaha kecil: memulai, mengambil risiko, dan berkembang.',
  },
  emblem: '创业',
  lessons: [
    {
      id: 'hsk5-u16-l1',
      title: { en: 'Starting out', id: 'Memulai usaha' },
      teaches: ['创业', '老板', '开业', '最初', '初期', '资金', '艰苦', '奋斗', '挣'],
      exercises: [
        { kind: K.NewWord, word: '创业', example: say(['越', '来', '越', '多', '的', '年轻', '人', '毕业', '以后', '选择', '创业', '。'], 'More and more young people choose to start a business after graduating.', 'Makin banyak anak muda memilih merintis usaha setelah lulus.') },
        { kind: K.NewWord, word: '老板', example: say(['这', '家', '店', '的', '老板', '很', '年轻', '。'], 'The owner of this shop is very young.', 'Pemilik toko ini masih sangat muda.') },
        { kind: K.ChooseMeaning, word: '老板', options: ['老板', '顾客', '经理'] },
        { kind: K.NewWord, word: '开业', example: say(['这', '家', '咖啡', '店', '下', '个', '月', '开业', '。'], 'This coffee shop opens next month.', 'Kedai kopi ini mulai buka bulan depan.') },
        { kind: K.Listen, word: '开业', options: ['开业', '开会', '毕业'] },
        { kind: K.NewWord, word: '最初', example: say(['最初', '，', '他', '只有', '一', '个', '小', '店', '。'], 'At first he had only one small shop.', 'Pada awalnya dia hanya punya satu toko kecil.') },
        { kind: K.NewWord, word: '初期', example: say(['创业', '初期', '，', '困难', '总是', '很', '多', '。'], 'In the early days of a business there are always many difficulties.', 'Di tahap awal merintis usaha, kesulitannya selalu banyak.') },
        { kind: K.Contrast, words: ['最初', '初期'], note: { en: '最初 means "at first" and usually starts a sentence: 最初，他只有一家店. 初期 means "the early stage" of something and follows a noun: 创业初期.', id: '最初 berarti "pada awalnya" dan biasanya di awal kalimat: 最初，他只有一家店. 初期 berarti "tahap awal" sesuatu dan diletakkan setelah kata benda: 创业初期.' }, sentence: say(['最初', '，', '她', '一', '个', '人', '做', '所有', '的', '工作', '。'], 'At first she did all the work on her own.', 'Pada awalnya dia mengerjakan semuanya sendiri.') },
        { kind: K.NewWord, word: '资金', example: say(['开', '一', '家', '店', '需要', '不', '少', '资金', '。'], 'Opening a shop takes quite a lot of money.', 'Membuka toko butuh dana yang tidak sedikit.') },
        { kind: K.ChooseMeaning, word: '资金', options: ['资金', '价格', '收入'] },
        { kind: K.NewWord, word: '艰苦', example: say(['那', '几', '年', '的', '生活', '非常', '艰苦', '。'], 'Life in those years was very hard.', 'Kehidupan beberapa tahun itu sangat berat.') },
        { kind: K.NewWord, word: '奋斗', example: say(['他', '为了', '自己', '的', '理想', '努力', '奋斗', '。'], 'He strives hard for his dream.', 'Dia berjuang keras demi cita-citanya.') },
        { kind: K.Listen, word: '奋斗', options: ['奋斗', '分数', '方法'] },
        { kind: K.NewWord, word: '挣', example: say(['他', '第', '一', '个', '月', '只_zhi', '挣', '了', '很', '少', '的', '钱', '。'], 'In the first month he earned very little.', 'Bulan pertama dia hanya mendapat sedikit uang.'), collocations: [say(['挣', '钱'], 'earn money', 'mencari uang')] },
        { kind: K.Listen, word: '挣', options: ['挣', '周', '找'] },
        { kind: K.Build, sentence: say(['创业', '初期', '的', '生活', '非常', '艰苦', '。'], 'Life in the early days of the business was very hard.', 'Kehidupan di tahap awal usaha sangat berat.'), distractors: ['资金', '老板'] },
        { kind: K.Build, sentence: say(['他', '最初', '只有', '很', '少', '的', '资金', '。'], 'At first he had very little money.', 'Pada awalnya dia hanya punya sedikit dana.'), distractors: ['奋斗', '开业'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '的', '店', '什么', '时候', '开业', '？'], 'When does your shop open?', 'Kapan tokomu mulai buka?'), options: [say(['下', '个', '月', '一', '号', '，', '欢迎', '你', '来', '。'], 'On the first of next month. You’re welcome to come.', 'Tanggal satu bulan depan, silakan datang.'), say(['我', '是', '去年', '毕业', '的', '。'], 'I graduated last year.', 'Aku lulus tahun lalu.'), say(['咖啡', '有点儿', '苦', '。'], 'The coffee is a bit bitter.', 'Kopinya agak pahit.')], answer: 0 },
        { kind: K.Match, words: ['创业', '老板', '艰苦', '奋斗'] },
      ],
    },
    {
      id: 'hsk5-u16-l2',
      title: { en: 'Taking risks', id: 'Mengambil risiko' },
      teaches: ['大胆', '敢于', '风险', '谨慎', '一旦', '亏', '投入', '搞'],
      exercises: [
        { kind: K.NewWord, word: '大胆', example: say(['她', '大胆', '地', '提出', '了', '自己', '的', '想法', '。'], 'She boldly put forward her own idea.', 'Dia dengan berani menyampaikan gagasannya.') },
        { kind: K.NewWord, word: '敢于', example: say(['年轻', '人', '要', '敢于', '试', '新', '的', '东西', '。'], 'Young people should dare to try new things.', 'Anak muda harus berani mencoba hal-hal baru.') },
        { kind: K.ChooseMeaning, word: '敢于', options: ['敢于', '大胆', '谨慎'] },
        { kind: K.NewWord, word: '风险', example: say(['做', '生意', '总是', '有', '风险', '的', '。'], 'Doing business always carries risk.', 'Berbisnis selalu ada risikonya.'), collocations: [say(['降低', '风险'], 'lower the risk', 'mengurangi risiko')] },
        { kind: K.Listen, word: '风险', options: ['风险', '方向', '丰富'] },
        { kind: K.NewWord, word: '谨慎', example: say(['花', '钱', '的', '时候', '，', '他', '总是', '很', '谨慎', '。'], 'He’s always careful when spending money.', 'Dia selalu berhati-hati saat mengeluarkan uang.') },
        { kind: K.NewWord, word: '一旦', example: say(['一旦', '做', '了', '决定', '，', '就', '不要', '再', '犹豫', '。'], 'Once you’ve decided, don’t hesitate any more.', 'Sekali sudah memutuskan, jangan ragu lagi.') },
        { kind: K.NewWord, word: '亏', example: say(['第', '一', '年', '，', '他', '的', '店', '亏', '了', '不', '少', '钱', '。'], 'In the first year his shop lost a lot of money.', 'Tahun pertama tokonya rugi cukup banyak.'), collocations: [say(['亏', '钱'], 'lose money', 'rugi uang')] },
        { kind: K.ChooseMeaning, word: '亏', options: ['亏', '挣', '借'] },
        { kind: K.NewWord, word: '投入', example: say(['他', '把', '所有', '的', '时间', '都', '投入', '到', '工作', '中', '。'], 'He puts all his time into his work.', 'Dia mencurahkan seluruh waktunya untuk pekerjaan.') },
        { kind: K.Listen, word: '投入', options: ['投入', '收入', '头发'] },
        { kind: K.NewWord, word: '搞', example: say(['他们', '正在', '搞', '一', '个', '新', '的', '计划', '。'], 'They are working on a new plan.', 'Mereka sedang mengerjakan rencana baru.') },
        { kind: K.Collocate, pairs: [['大胆', '提出'], ['降低', '风险'], ['投入', '资金'], ['搞', '计划']] },
        { kind: K.Build, sentence: say(['一旦', '亏', '了', '钱', '，', '就', '很', '难', '再', '开始', '。'], 'Once you lose money, it’s hard to start again.', 'Sekali rugi, sulit untuk mulai lagi.'), distractors: ['敢于', '谨慎'] },
        { kind: K.Build, sentence: say(['做', '生意', '要', '敢于', '面对', '风险', '。'], 'In business you have to dare to take risks.', 'Dalam berbisnis harus berani mengambil risiko.'), distractors: ['投入', '亏'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '觉得', '创业', '的', '风险', '大', '吗', '？'], 'Do you think starting a business is risky?', 'Menurutmu merintis usaha berisiko besar?'), options: [say(['很', '大', '，', '所以', '要', '谨慎', '一点儿', '。'], 'Very, so you have to be careful.', 'Besar, jadi harus agak hati-hati.'), say(['我', '今天', '不', '想', '喝', '咖啡', '。'], 'I don’t want coffee today.', 'Hari ini aku tidak mau minum kopi.'), say(['他', '的', '个子', '不', '太', '高', '。'], 'He isn’t very tall.', 'Dia tidak terlalu tinggi.')], answer: 0 },
        { kind: K.Match, words: ['风险', '谨慎', '一旦', '投入'] },
      ],
    },
    {
      id: 'hsk5-u16-l3',
      title: { en: 'Running the business', id: 'Menjalankan usaha' },
      teaches: ['经营', '营业', '利润', '效率', '执行', '亲自', '模式', '创新'],
      exercises: [
        { kind: K.NewWord, word: '经营', example: say(['这', '家', '店', '是', '他们', '一', '家人', '一起', '经营', '的', '。'], 'The whole family runs this shop together.', 'Toko ini dikelola bersama oleh seluruh keluarga mereka.'), collocations: [say(['经营', '生意'], 'run a business', 'mengelola usaha')] },
        { kind: K.NewWord, word: '营业', example: say(['这', '家', '超市', '晚上', '十', '点', '停止', '营业', '。'], 'This supermarket closes at ten at night.', 'Supermarket ini berhenti beroperasi pukul sepuluh malam.'), collocations: [say(['营业', '时间'], 'business hours', 'jam buka')] },
        { kind: K.Contrast, words: ['经营', '营业'], note: { en: '经营 is to run or manage a business over time: 经营一家店. 营业 is a shop being open and doing business: 营业时间, 停止营业.', id: '经营 berarti mengelola usaha dalam jangka waktu: 经营一家店. 营业 berarti toko sedang buka dan beroperasi: 营业时间, 停止营业.' }, sentence: say(['这', '家', '店', '每', '天', '早上', '八', '点', '开始', '营业', '。'], 'This shop opens at eight every morning.', 'Toko ini mulai buka pukul delapan setiap pagi.') },
        { kind: K.NewWord, word: '利润', example: say(['今年', '公司', '的', '利润', '比', '去年', '高', '。'], 'The company’s profit this year is higher than last year.', 'Laba perusahaan tahun ini lebih tinggi daripada tahun lalu.') },
        { kind: K.Listen, word: '利润', options: ['利润', '历史', '例如'] },
        { kind: K.NewWord, word: '效率', example: say(['用', '电脑', '工作', '可以', '提高', '效率', '。'], 'Working with computers raises efficiency.', 'Bekerja dengan komputer bisa meningkatkan efisiensi.'), collocations: [say(['提高', '效率'], 'raise efficiency', 'meningkatkan efisiensi')] },
        { kind: K.NewWord, word: '执行', example: say(['计划', '做', '好', '了', '，', '就', '要', '认真', '执行', '。'], 'Once the plan is made, you must carry it out properly.', 'Kalau rencana sudah dibuat, harus dilaksanakan dengan sungguh-sungguh.') },
        { kind: K.ChooseMeaning, word: '执行', options: ['执行', '经营', '创新'] },
        { kind: K.NewWord, word: '亲自', example: say(['老板', '亲自', '给', '顾客', '送', '咖啡', '。'], 'The owner delivers coffee to customers himself.', 'Pemiliknya sendiri yang mengantar kopi ke pelanggan.') },
        { kind: K.Listen, word: '亲自', options: ['亲自', '亲人', '自己'] },
        { kind: K.NewWord, word: '模式', example: say(['他们', '想', '试', '一', '种', '新', '的', '经营', '模式', '。'], 'They want to try a new business model.', 'Mereka ingin mencoba model usaha baru.') },
        { kind: K.NewWord, word: '创新', example: say(['没有', '创新', '，', '公司', '很', '难', '发展', '。'], 'Without innovation, a company can hardly grow.', 'Tanpa inovasi, perusahaan sulit berkembang.') },
        { kind: K.ChooseMeaning, word: '创新', options: ['创新', '模式', '效率'] },
        { kind: K.Collocate, pairs: [['提高', '效率'], ['执行', '计划'], ['经营', '生意'], ['营业', '时间']] },
        { kind: K.Build, sentence: say(['这个', '新', '模式', '提高', '了', '工作', '效率', '。'], 'This new model raised work efficiency.', 'Model baru ini meningkatkan efisiensi kerja.'), distractors: ['利润', '亲自'] },
        { kind: K.Build, sentence: say(['老板', '亲自', '去', '家乡', '找', '好', '咖啡', '。'], 'The owner went to his hometown himself to find good coffee.', 'Pemiliknya sendiri pergi ke kampung halaman mencari kopi yang bagus.'), distractors: ['执行', '创新'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['你们', '店', '的', '利润', '怎么样', '？'], 'How is your shop’s profit?', 'Bagaimana laba tokomu?'), options: [say(['还', '不错', '，', '比', '去年', '高', '一点儿', '。'], 'Not bad, a bit higher than last year.', 'Lumayan, sedikit lebih tinggi daripada tahun lalu.'), say(['我们', '店', '离', '地铁', '站', '很', '近', '。'], 'Our shop is near the metro station.', 'Toko kami dekat stasiun MRT.'), say(['我', '喜欢', '喝', '茶', '。'], 'I like tea.', 'Aku suka minum teh.')], answer: 0 },
        { kind: K.Match, words: ['经营', '利润', '亲自', '模式'] },
      ],
    },
    {
      id: 'hsk5-u16-l4',
      title: { en: 'Growing the company', id: 'Membesarkan perusahaan' },
      teaches: ['成立', '企业', '规模', '扩大', '事业', '周年', '凭借', '有限'],
      exercises: [
        { kind: K.NewWord, word: '成立', example: say(['这', '家', '公司', '是', '十', '年', '前', '成立', '的', '。'], 'This company was founded ten years ago.', 'Perusahaan ini didirikan sepuluh tahun lalu.') },
        { kind: K.NewWord, word: '企业', example: say(['他', '在', '一', '家', '大', '企业', '工作', '。'], 'He works at a big company.', 'Dia bekerja di sebuah perusahaan besar.') },
        { kind: K.ChooseMeaning, word: '企业', options: ['企业', '事业', '规模'] },
        { kind: K.NewWord, word: '规模', example: say(['这', '家', '工厂', '的', '规模', '很', '大', '。'], 'This factory is very large.', 'Pabrik ini skalanya sangat besar.') },
        { kind: K.NewWord, word: '扩大', example: say(['公司', '明年', '打算', '扩大', '规模', '。'], 'The company plans to expand next year.', 'Perusahaan berencana memperluas skala tahun depan.'), collocations: [say(['扩大', '规模'], 'expand in scale', 'memperluas skala')] },
        { kind: K.Listen, word: '扩大', options: ['扩大', '活动', '国家'] },
        { kind: K.NewWord, word: '事业', example: say(['她', '把', '全部', '的', '时间', '都', '放', '在', '事业', '上', '。'], 'She puts all her time into her career.', 'Dia mencurahkan seluruh waktunya untuk kariernya.') },
        { kind: K.NewWord, word: '周年', example: say(['今天', '是', '我们', '公司', '成立', '五', '周年', '。'], 'Today is the fifth anniversary of our company.', 'Hari ini ulang tahun kelima perusahaan kami.') },
        { kind: K.Listen, word: '周年', options: ['周年', '周末', '中午'] },
        { kind: K.NewWord, word: '凭借', example: say(['他', '凭借', '自己', '的', '努力', '获得', '了', '成功', '。'], 'He succeeded through his own effort.', 'Dia berhasil dengan mengandalkan usahanya sendiri.') },
        { kind: K.NewWord, word: '有限', example: say(['我们', '的', '时间', '有限', '，', '要', '提高', '效率', '。'], 'Our time is limited, so we must be efficient.', 'Waktu kita terbatas, jadi harus efisien.') },
        { kind: K.ChooseMeaning, word: '有限', options: ['有限', '艰苦', '大胆'] },
        { kind: K.Collocate, pairs: [['扩大', '规模'], ['成立', '公司'], ['事业', '成功'], ['资金', '有限']] },
        { kind: K.Build, sentence: say(['他', '凭借', '创新', '扩大', '了', '企业', '的', '规模', '。'], 'Through innovation he expanded the company.', 'Dengan inovasi dia memperluas skala perusahaannya.'), distractors: ['周年', '有限'] },
        { kind: K.Build, sentence: say(['这', '家', '企业', '是', '十', '年', '前', '成立', '的', '。'], 'This company was founded ten years ago.', 'Perusahaan ini didirikan sepuluh tahun lalu.'), distractors: ['事业', '规模'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你们', '公司', '成立', '多', '久', '了', '？'], 'How long has your company been around?', 'Sudah berapa lama perusahaanmu berdiri?'), options: [say(['明年', '就', '十', '周年', '了', '。'], 'It’ll be ten years next year.', 'Tahun depan genap sepuluh tahun.'), say(['我们', '公司', '有', '很', '多', '顾客', '。'], 'Our company has many customers.', 'Perusahaan kami punya banyak pelanggan.'), say(['我', '昨天', '很', '忙', '。'], 'I was busy yesterday.', 'Kemarin aku sibuk.')], answer: 0 },
        { kind: K.Match, words: ['成立', '规模', '事业', '凭借'] },
      ],
    },
    {
      id: 'hsk5-u16-l5',
      title: { en: 'Reading: from one shop to thirty', id: 'Membaca: dari satu kedai menjadi tiga puluh' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: COLUMN },
        { kind: K.Grammar, card: { title: { en: '〔五级 397〕 一旦……，就……: once …, then …', id: '〔五级 397〕 一旦……，就……: sekali …, maka …' }, pattern: '一旦 + 条件，（主语）+ 就 + 结果', rule: { en: '一旦 introduces a condition that may happen (often something serious or hard to undo); 就 introduces what follows as soon as it happens.', id: '一旦 memperkenalkan syarat yang mungkin terjadi (sering hal serius atau sulit dibatalkan); 就 memperkenalkan akibat yang langsung menyusul.' }, examples: [say(['一旦', '亏', '了', '钱', '，', '就', '很', '难', '再', '开始', '。'], 'Once you lose money, it’s hard to start again.', 'Sekali rugi, sulit untuk mulai lagi.'), say(['一旦', '做', '了', '决定', '，', '就', '要', '认真', '执行', '。'], 'Once a decision is made, it must be carried out properly.', 'Sekali keputusan dibuat, harus dilaksanakan dengan sungguh-sungguh.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 363〕 说A就A: do it the moment you say so', id: '〔五级 363〕 说A就A: begitu bilang langsung dilakukan' }, pattern: '说 + 动词 + 就 + 动词', rule: { en: 'The same verb is put after 说 and after 就: as soon as the idea comes up, the action follows. It describes quick, decisive people or plans.', id: 'Kata kerja yang sama diletakkan setelah 说 dan setelah 就: begitu terpikir, langsung dilakukan. Menggambarkan orang atau rencana yang cepat dan tegas.' }, examples: [say(['他', '是', '一', '个', '说', '干', '就', '干', '的', '人', '。'], 'He’s someone who acts as soon as he decides.', 'Dia orang yang begitu memutuskan langsung bertindak.'), say(['现在', '很', '多', '年轻', '人', '喜欢', '说', '走', '就', '走', '的', '旅行', '。'], 'Many young people now love spur-of-the-moment trips.', 'Sekarang banyak anak muda suka perjalanan yang begitu terpikir langsung berangkat.')] } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['丽娜', '的', '同学', '毕业', '以后', '做', '了', '什么', '？'], 'What did Rina’s classmate do after graduating?', 'Apa yang dilakukan teman Rina setelah lulus?'), options: [say(['去', '大', '公司', '工作'], 'Joined a big company', 'Bekerja di perusahaan besar'), say(['自己', '创业'], 'Started his own business', 'Merintis usaha sendiri'), say(['回', '家乡', '上学'], 'Went home to study', 'Pulang ke kampung untuk sekolah'), say(['去', '中国', '留学'], 'Studied in China', 'Kuliah di Tiongkok')], answer: 1 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['很', '多', '人', '为什么', '劝', '他', '谨慎', '一点儿', '？'], 'Why did many people urge him to be careful?', 'Mengapa banyak orang membujuknya agar berhati-hati?'), options: [say(['开', '店', '的', '风险', '很', '大'], 'Opening a shop is risky', 'Membuka toko berisiko besar'), say(['他', '的', '咖啡', '不', '好', '喝'], 'His coffee wasn’t good', 'Kopinya tidak enak'), say(['他', '太', '年轻', '了'], 'He was too young', 'Dia terlalu muda'), say(['他', '没有', '朋友'], 'He had no friends', 'Dia tidak punya teman')], answer: 0 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['新', '的', '经营', '模式', '是', '什么', '？'], 'What was the new business model?', 'Apa model usaha barunya?'), options: [say(['只_zhi', '在', '晚上', '营业'], 'Opening only at night', 'Hanya buka malam hari'), say(['咖啡', '卖', '得', '很', '便宜'], 'Selling coffee very cheaply', 'Menjual kopi dengan sangat murah'), say(['在', '网上', '买', '，', '半', '个', '小时', '送', '到'], 'Buying online, delivered in half an hour', 'Membeli lewat internet, sampai dalam setengah jam'), say(['顾客', '自己', '做', '咖啡'], 'Customers make their own coffee', 'Pelanggan membuat kopi sendiri')], answer: 2 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['他', '觉得', '自己', '凭借', '的', '是', '什么', '？'], 'What does he think he relied on?', 'Menurutnya apa yang dia andalkan?'), options: [say(['好', '机会'], 'A lucky chance', 'Kesempatan bagus'), say(['父母', '的', '钱'], 'His parents’ money', 'Uang orang tuanya'), say(['朋友', '的', '帮助'], 'Friends’ help', 'Bantuan teman'), say(['创新'], 'Innovation', 'Inovasi')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['创业', '初期', '，', '他', '的', '资金', '很', '有限', '，', '生活', '也', '很', '艰苦', '。'], 'In the early days his funds were limited and life was hard.', 'Di tahap awal, dananya terbatas dan hidupnya berat.'), say(['后来', '他', '成立', '了', '企业', '，', '规模', '越', '来', '越', '大', '。'], 'Later he founded a company, which kept getting bigger.', 'Kemudian dia mendirikan perusahaan, dan skalanya makin besar.')], gaps: [{ line: 0, index: 1, options: ['初期', '最初', '周年', '风险'] }, { line: 0, index: 7, options: ['有限', '大胆', '谨慎', '艰苦'] }, { line: 1, index: 2, options: ['成立', '执行', '投入', '经营'] }, { line: 1, index: 6, options: ['规模', '利润', '效率', '模式'] }] },
      ],
    },
    {
      id: 'hsk5-u16-l6',
      title: { en: 'Listening: telling Li Ming the story', id: 'Mendengar: bercerita kepada Li Ming' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['丽娜', '这个', '星期', '写', '谁', '？'], 'Who is Rina writing about this week?', 'Rina menulis tentang siapa minggu ini?'), options: [say(['王', '老师'], 'Teacher Wang', 'Guru Wang'), say(['她', '的', '姐姐'], 'Her sister', 'Kakaknya'), say(['一', '个', '大学', '同学'], 'A university classmate', 'Seorang teman kuliah'), say(['一', '个', '经理'], 'A manager', 'Seorang manajer')], answer: 2 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['同学', '开始', '的', '资金', '是', '从', '哪儿', '来', '的', '？'], 'Where did the classmate’s first funds come from?', 'Dari mana dana awal teman itu?'), options: [say(['跟', '家', '里', '借', '的'], 'Borrowed from family', 'Pinjam dari keluarga'), say(['银行', '给', '的'], 'From a bank', 'Dari bank'), say(['朋友', '送', '的'], 'A gift from friends', 'Pemberian teman'), say(['老板', '给', '的'], 'From his boss', 'Dari bosnya')], answer: 0 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['开', '新', '店', '以前', '，', '他', '会', '做', '什么', '？'], 'What does he do before opening a new shop?', 'Apa yang dia lakukan sebelum membuka toko baru?'), options: [say(['先', '请', '朋友', '喝', '咖啡'], 'Treat friends to coffee', 'Mentraktir teman minum kopi'), say(['亲自', '去', '看', '地方'], 'Go see the place himself', 'Melihat tempatnya sendiri'), say(['去', '中国', '学习'], 'Go to China to study', 'Belajar ke Tiongkok'), say(['找', '李明', '帮忙'], 'Ask Li Ming for help', 'Minta bantuan Li Ming')], answer: 1 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['他', '最初', '只有', '一', '家', '小', '咖啡', '店', '。'], 'At first he had one small coffee shop.', 'Awalnya dia hanya punya satu kedai kopi kecil.'), say(['开', '店', '的', '钱', '是', '跟', '家', '里', '借', '的', '。'], 'He borrowed the money from his family.', 'Uangnya pinjam dari keluarga.'), say(['后来', '他', '用', '挣', '到', '的', '钱', '开', '新', '店', '。'], 'Later he used what he earned to open new shops.', 'Kemudian dia membuka toko baru dengan uang hasil usahanya.'), say(['每', '开', '一', '家', '新', '店', '以前', '，', '他', '都', '亲自', '去', '看', '地方', '。'], 'Before each new shop, he went to see the place himself.', 'Sebelum membuka toko baru, dia selalu melihat tempatnya sendiri.'), say(['现在', '他', '已经', '有', '三', '十', '家', '店', '了', '。'], 'Now he has thirty shops.', 'Sekarang dia sudah punya tiga puluh toko.')], hint: { en: 'Put the classmate’s story in order.', id: 'Urutkan kisah teman itu.' } },
        { kind: K.Speak, sentence: say(['大胆', '又', '谨慎', '，', '所以', '他', '能', '成功', '。'], 'Bold but careful, so he succeeded.', 'Berani tapi hati-hati, karena itu dia berhasil.') },
      ],
    },
    {
      id: 'hsk5-u16-l7',
      title: { en: 'Writing: a business I admire', id: 'Menulis: usaha yang kukagumi' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['我', '家', '楼', '下', '有', '一', '家', '小', '饭馆', '。'], 'There’s a small restaurant below my flat.', 'Di bawah apartemenku ada rumah makan kecil.'), say(['老板', '是', '一', '对', '年轻', '的', '夫妻', '，', '他们', '三', '年', '前', '开业', '。'], 'The owners are a young couple who opened three years ago.', 'Pemiliknya pasangan muda yang mulai buka tiga tahun lalu.'), say(['最初', '，', '饭馆', '的', '生意', '很', '一般', '，', '还', '亏', '过_guo', '钱', '。'], 'At first business was so-so, and they even lost money.', 'Awalnya usahanya biasa saja, bahkan pernah rugi.'), say(['后来', '，', '他们', '每', '天', '亲自', '去', '市场', '买', '最', '新鲜', '的', '菜', '。'], 'Later they went to the market themselves every day for the freshest vegetables.', 'Kemudian setiap hari mereka sendiri pergi ke pasar membeli sayur paling segar.'), say(['顾客', '越', '来', '越', '多', '，', '利润', '也', '越', '来', '越', '高', '。'], 'Customers grew, and so did their profit.', 'Pelanggan makin banyak, labanya pun makin tinggi.'), say(['今年', '，', '他们', '又', '开', '了', '一', '家', '新', '店', '。'], 'This year they opened another shop.', 'Tahun ini mereka membuka toko baru lagi.')], removed: [2, 4], extra: [say(['我', '每', '天', '早上', '都', '喝', '一', '杯', '咖啡', '。'], 'I drink a cup of coffee every morning.', 'Aku minum secangkir kopi setiap pagi.')] },
        { kind: K.Retell, passage: STORY, keywords: ['最初', '资金', '亲自', '利润', '扩大'] },
        { kind: K.Compose, word: '风险', model: say(['每', '个', '决定', '都', '有', '风险', '，', '但是', '不', '能', '因为', '怕', '就', '不', '做', '。'], 'Every decision has risks, but you can’t avoid acting out of fear.', 'Setiap keputusan ada risikonya, tapi jangan tidak bertindak karena takut.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write about someone who started a business (a friend, a family member or someone you’ve read about): how did they begin, what was hard, and why did they succeed? Write at least 100 characters.', id: 'Tulis tentang seseorang yang merintis usaha (teman, keluarga, atau orang yang pernah kamu baca): bagaimana dia memulai, apa yang sulit, dan mengapa dia berhasil? Tulis minimal 100 karakter.' }, minChars: 100, targets: ['创业', '最初', '一旦'], checklist: [{ en: 'I said who the person is and what business they run.', id: 'Aku menyebutkan siapa orangnya dan usaha apa yang dia jalankan.' }, { en: 'I described the hard early days.', id: 'Aku menggambarkan masa awal yang sulit.' }, { en: 'I explained why they succeeded.', id: 'Aku menjelaskan mengapa dia berhasil.' }, { en: 'I used 一旦……就…… or 说A就A.', id: 'Aku memakai 一旦……就…… atau 说A就A.' }], model: [say(['我', '的', '叔叔', '五', '年', '前', '开始', '创业', '，', '开', '了', '一', '家', '小', '超市', '。'], 'My uncle started a business five years ago and opened a small supermarket.', 'Pamanku mulai merintis usaha lima tahun lalu dan membuka supermarket kecil.'), say(['最初', '，', '他', '的', '资金', '很', '有限', '，', '每', '天', '都', '要', '工作', '到', '很', '晚', '。'], 'At first his funds were very limited, and he worked late every day.', 'Awalnya dananya sangat terbatas, dan setiap hari dia bekerja sampai larut.'), say(['那', '时候', '家', '里', '人', '都', '很', '担心', '，', '怕', '他', '一旦', '亏', '了', '钱', '，', '就', '什么', '都', '没有', '了', '。'], 'The family worried that once he lost money, he’d have nothing left.', 'Waktu itu keluarga sangat khawatir, takut kalau sekali rugi dia akan kehilangan segalanya.'), say(['可是', '叔叔', '是', '一', '个', '说', '干', '就', '干', '的', '人', '，', '他', '每', '天', '亲自', '去', '进', '货', '，', '了解', '顾客', '需要', '什么', '。'], 'But my uncle acts the moment he decides; every day he bought stock himself and learned what customers needed.', 'Tetapi pamanku orang yang begitu memutuskan langsung bertindak; setiap hari dia sendiri belanja barang dan mencari tahu kebutuhan pelanggan.'), say(['慢', '慢', '地', '，', '超市', '的', '生意', '越', '来', '越', '好', '。'], 'Slowly the supermarket did better and better.', 'Perlahan-lahan usaha supermarketnya makin baik.'), say(['现在', '，', '他', '已经', '有', '三', '家', '店', '了', '。'], 'Now he has three shops.', 'Sekarang dia sudah punya tiga toko.'), say(['我', '觉得', '，', '他', '凭借', '的', '是', '努力', '和', '谨慎', '。'], 'I think he relied on hard work and caution.', 'Menurutku, dia mengandalkan kerja keras dan kehati-hatian.')] },
      ],
    },
    {
      id: 'hsk5-u16-l8',
      title: { en: 'Review: a start-up story', id: 'Ulasan: kisah merintis usaha' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '经营', options: ['经营', '奋斗', '扩大'] },
        { kind: K.Listen, word: '资金', options: ['资金', '自己', '只要'] },
        { kind: K.Collocate, pairs: [['扩大', '规模'], ['提高', '效率'], ['执行', '计划'], ['投入', '资金']] },
        { kind: K.Contrast, words: ['经营', '营业'], note: { en: '经营 is to run or manage a business over time: 经营一家店. 营业 is a shop being open and doing business: 营业时间, 停止营业.', id: '经营 berarti mengelola usaha dalam jangka waktu: 经营一家店. 营业 berarti toko sedang buka dan beroperasi: 营业时间, 停止营业.' }, sentence: say(['他们', '一', '家人', '一起', '经营', '这个', '饭馆', '。'], 'The family runs this restaurant together.', 'Satu keluarga mengelola rumah makan ini bersama.') },
        { kind: K.Compose, word: '创新', model: say(['一', '个', '企业', '要', '发展', '，', '就', '要', '不断', '创新', '。'], 'For a company to grow, it must keep innovating.', 'Agar perusahaan berkembang, harus terus berinovasi.'), minChars: 8 },
        { kind: K.Build, sentence: say(['他', '大胆', '地', '搞', '了', '一', '个', '新', '的', '经营', '模式', '。'], 'He boldly came up with a new business model.', 'Dia dengan berani membuat model usaha baru.'), distractors: ['谨慎', '周年'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '想', '自己', '创业', '吗', '？'], 'Would you like to start your own business?', 'Apakah kamu ingin merintis usaha sendiri?'), options: [say(['想', '，', '但是', '我', '的', '资金', '还', '不够', '。'], 'Yes, but I don’t have enough money yet.', 'Ingin, tapi danaku belum cukup.'), say(['这', '家', '店', '已经', '停止', '营业', '了', '。'], 'This shop has closed.', 'Toko ini sudah tutup.'), say(['我', '昨天', '去', '看', '电影', '了', '。'], 'I went to a film yesterday.', 'Kemarin aku menonton film.')], answer: 0 },
        { kind: K.Match, words: ['一旦', '敢于', '最初', '挣'] },
        { kind: K.Listen, word: '营业', options: ['营业', '音乐', '应该'] },
        { kind: K.Match, words: ['亏', '老板', '有限', '效率'] },
      ],
    },
  ],
};
