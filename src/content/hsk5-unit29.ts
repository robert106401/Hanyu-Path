import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** COLUMN is Rina's opinion column on new things in daily life, the unit's main reading text. */
const COLUMN: Passage = {
  title: { en: 'New things, new habits', id: 'Hal baru, kebiasaan baru' },
  lines: [
    { sentence: say(['这', '几', '年', '，', '网络', '改变', '了', '我们', '生活', '的', '很', '多', '方面', '。'], 'In recent years the internet has changed many parts of our lives.', 'Beberapa tahun ini internet telah mengubah banyak sisi kehidupan kita.') },
    { sentence: say(['从前', '买', '东西', '，', '或是', '去', '商店', '，', '或是', '去', '市场', '，', '现在', '很', '多', '人', '打开', '软件', '就', '能', '买', '。'], 'In the past, to buy things you went either to a shop or to a market; now many people just open an app.', 'Dulu untuk belanja orang pergi ke toko atau ke pasar; sekarang banyak orang tinggal membuka aplikasi.') },
    { sentence: say(['最近', '特别', '红', '的', '是', '直播', '卖', '东西', '，', '一', '个', '人', '对', '着', '手机', '介绍', '产品', '，', '几', '万', '个', '用户', '在线', '观看', '。'], 'What is especially popular now is selling by live stream: one person shows products to a phone while tens of thousands of users watch online.', 'Yang sedang sangat populer adalah jualan lewat siaran langsung: satu orang memperkenalkan produk di depan ponsel, puluhan ribu pengguna menonton daring.') },
    { sentence: say(['用户', '可以', '一边', '看', '，', '一边', '留言', '，', '点赞', '，', '跟', '主人', '互动', '。'], 'Users can comment and like as they watch, interacting with the host.', 'Pengguna bisa berkomentar dan memberi suka sambil menonton, berinteraksi dengan pembawa acara.') },
    { sentence: say(['很', '多', '小', '店', '也', '利用', '这些', '平台', '，', '把', '当地', '的', '产品', '卖', '到', '了', '全', '国', '。'], 'Many small shops also use these platforms to sell local products across the country.', 'Banyak toko kecil juga memanfaatkan platform ini untuk menjual produk lokal ke seluruh negeri.') },
    { sentence: say(['除了', '电商', '，', '外卖', '和', '共享', '单', '车', '也', '在', '城市', '里', '普及', '了', '。'], 'Besides e-commerce, food delivery and shared bikes have also become common in cities.', 'Selain dagang daring, pesan antar makanan dan sepeda sewa juga sudah memasyarakat di kota.') },
    { sentence: say(['你', '只_zhi', '要', '用', '手机', '登录', '账号', '，', '就', '能', '叫', '外卖', '，', '或是', '找', '到', '一', '辆', '自行车', '。'], 'You only need to log into your account on your phone to order food or find a bike.', 'Cukup masuk ke akun di ponsel, kamu bisa memesan makanan atau menemukan sepeda.') },
    { sentence: say(['这些', '新', '事物', '让', '生活', '方便', '了', '很', '多', '，', '也', '让', '很', '多', '人', '有', '了', '新', '的', '工作', '。'], 'These new things have made life much more convenient and given many people new jobs.', 'Hal-hal baru ini membuat hidup jauh lebih praktis dan memberi banyak orang pekerjaan baru.') },
    { sentence: say(['可是', '，', '它们', '也', '带', '来', '了', '一些', '问题', '。'], 'But they have also brought some problems.', 'Namun, hal-hal itu juga membawa beberapa masalah.') },
    { sentence: say(['有的', '人', '在', '直播', '间', '里', '随手', '就', '买', '，', '买', '回来', '的', '东西', '用', '不', '上', '，', '只_zhi', '好', '放', '在', '家', '里', '。'], 'Some people buy on a whim during live streams, and what they buy is no use and just sits at home.', 'Ada orang yang asal beli saat siaran langsung, barangnya tidak terpakai dan hanya tersimpan di rumah.') },
    { sentence: say(['有的', '共享', '单', '车', '被', '乱', '停', '在', '路边', '，', '影响', '了', '别人', '走路', '。'], 'Some shared bikes are left anyhow by the road and get in people’s way.', 'Ada sepeda sewa yang diparkir sembarangan di pinggir jalan dan mengganggu pejalan kaki.') },
    { sentence: say(['我', '觉得', '，', '新', '事物', '本', '身', '没有', '好', '坏', '，', '关键', '是', '我们', '怎么', '使用', '它们', '。'], 'I think new things are neither good nor bad in themselves; what matters is how we use them.', 'Menurutku hal baru itu sendiri tidak baik atau buruk; kuncinya bagaimana kita memakainya.') },
  ],
};

/** ACCOUNT is Rina helping Teacher Wang set up an online account, the unit's listening dialogue. */
const ACCOUNT: Passage = {
  title: { en: 'Teacher Wang goes online', id: 'Guru Wang mulai online' },
  lines: [
    { speaker: Character.Wang, sentence: say(['丽娜', '，', '学生', '们', '让', '我', '在', '网上', '上课', '，', '可是', '我', '不', '太', '会', '用', '这个', '软件', '。'], 'Rina, my students want me to teach online, but I am not very good with this software.', 'Rina, murid-murid ingin aku mengajar daring, tapi aku kurang bisa memakai aplikasi ini.') },
    { speaker: Character.Rina, sentence: say(['没关系', '，', '我们', '先', '下载', '，', '然后', '用', '您', '的', '手机', '号码', '注册', '一', '个', '账号', '。'], 'No problem. First we download it, then sign up for an account with your phone number.', 'Tidak apa-apa. Kita unduh dulu, lalu daftar akun dengan nomor ponsel Anda.') },
    { speaker: Character.Wang, sentence: say(['密码', '要', '输入', '几', '位', '？'], 'How many digits does the password need?', 'Kata sandinya harus berapa digit?') },
    { speaker: Character.Rina, sentence: say(['八', '位', '以上', '，', '您', '可以', '用', '键盘', '输入', '，', '也', '可以', '用', '语音', '。'], 'Eight or more. You can type it on the keyboard or use voice.', 'Delapan atau lebih. Bisa diketik di papan ketik atau pakai suara.') },
    { speaker: Character.Wang, sentence: say(['登录', '以后', '怎么', '上课', '呢', '？'], 'Once logged in, how do I hold a class?', 'Setelah masuk, bagaimana cara mengajar?') },
    { speaker: Character.Rina, sentence: say(['您', '点', '这个', '键', '，', '就', '可以', '开始', '直播', '了', '，', '学生', '们', '可以', '在', '下面', '留言', '。'], 'Tap this button and you can start a live stream; the students can comment below.', 'Ketuk tombol ini dan siaran langsung dimulai; murid-murid bisa berkomentar di bawah.') },
    { speaker: Character.Wang, sentence: say(['我', '想', '把', '上课', '的', '材料', '分享', '给', '大家', '，', '怎么办', '？'], 'I want to share my class materials with everyone. How do I do that?', 'Aku ingin membagikan bahan pelajaran ke semua. Bagaimana caranya?') },
    { speaker: Character.Rina, sentence: say(['先', '上传', '到', '平台', '上', '，', '学生', '们', '就', '能', '下载', '了', '。'], 'Upload them to the platform first, then the students can download them.', 'Unggah dulu ke platform, lalu murid-murid bisa mengunduhnya.') },
    { speaker: Character.Wang, sentence: say(['原来', '这么', '简单', '，', '看来', '我', '也', '得_dei', '学习', '新', '东西', '了', '。'], 'So it is that simple. Looks like I have to learn new things too.', 'Ternyata semudah itu. Sepertinya aku juga harus belajar hal baru.') },
  ],
};

/** BIKE is the short story learners retell aloud. */
const BIKE: Passage = {
  title: { en: 'A shared bike', id: 'Sepeda sewa' },
  lines: [
    { sentence: say(['那', '天', '早上', '，', '丽娜', '要', '去', '开会', '，', '可是', '路上', '很', '堵', '。'], 'That morning Rina had a meeting to get to, but the roads were jammed.', 'Pagi itu Rina harus rapat, tapi jalanan macet.') },
    { sentence: say(['她', '打开', '手机', '，', '搜索', '附近', '的', '共享', '单', '车', '。'], 'She opened her phone and searched for shared bikes nearby.', 'Dia membuka ponsel dan mencari sepeda sewa di dekatnya.') },
    { sentence: say(['登录', '账号', '以后', '，', '她', '很', '快', '就', '找', '到', '了', '一', '辆', '。'], 'After logging into her account, she quickly found one.', 'Setelah masuk ke akun, dia segera menemukan satu.') },
    { sentence: say(['她', '骑', '车', '到', '了', '公司', '，', '没有', '迟到', '。'], 'She rode to the office and was not late.', 'Dia bersepeda ke kantor dan tidak terlambat.') },
    { sentence: say(['下', '车', '以后', '，', '她', '把', '单', '车', '停', '好', '，', '还', '拍', '了', '照片', '分享', '给', '朋友', '。'], 'When she got off, she parked the bike properly and shared a photo with friends.', 'Setelah turun, dia memarkir sepeda dengan rapi dan membagikan foto ke teman.') },
  ],
};

/**
 * HSK5_UNIT29 is the new-things unit: Rina's opinion column weighs live-stream
 * shopping, delivery apps and shared bikes, and she helps Teacher Wang set up an
 * online account. Uses 2025 levels 1–4, HSK 5 units 1–28's assigned words (as the
 * 2025 plan gives them) and this unit's words only.
 * Grammar: 〔五级 396〕 或是……，或是……. All text is original.
 */
export const HSK5_UNIT29: Unit = {
  id: 'hsk5-u29',
  level: 5,
  title: { en: 'New ways of living', id: 'Cara hidup baru' },
  scene: { en: 'Rina writes an opinion piece on live-stream shopping, delivery apps and shared bikes, and helps Teacher Wang get online', id: 'Rina menulis opini tentang belanja lewat siaran langsung, aplikasi pesan antar dan sepeda sewa, serta membantu Guru Wang online' },
  goal: {
    en: 'I can talk about online life: apps, live-stream shopping and sharing services.',
    id: 'Saya bisa membicarakan kehidupan online: aplikasi, belanja lewat siaran langsung, dan layanan berbagi.',
  },
  emblem: '直播',
  lessons: [
    {
      id: 'hsk5-u29-l1',
      title: { en: 'Online basics', id: 'Dasar-dasar online' },
      teaches: ['网络', '在线', '平台', '软件', '硬件', '系统', '程序', '用户', '账号', '登录'],
      exercises: [
        { kind: K.NewWord, word: '网络', example: say(['这里', '的', '网络', '很', '快', '。'], 'The internet here is fast.', 'Internet di sini cepat.') },
        { kind: K.NewWord, word: '在线', example: say(['现在', '很', '多', '人', '在线', '学习', '。'], 'Many people now study online.', 'Sekarang banyak orang belajar daring.') },
        { kind: K.NewWord, word: '平台', example: say(['他', '在', '一', '个', '学习', '平台', '上', '教', '中文', '。'], 'He teaches Chinese on a learning platform.', 'Dia mengajar bahasa Mandarin di sebuah platform belajar.') },
        { kind: K.ChooseMeaning, word: '平台', options: ['平台', '网络', '账号'] },
        { kind: K.NewWord, word: '软件', example: say(['这个', '软件', '可以', '帮', '你', '学', '中文', '。'], 'This app can help you learn Chinese.', 'Aplikasi ini bisa membantumu belajar bahasa Mandarin.') },
        { kind: K.NewWord, word: '硬件', example: say(['电脑', '的', '硬件', '很', '好', '，', '可是', '软件', '太', '旧', '了', '。'], 'The computer hardware is good, but the software is too old.', 'Perangkat keras komputernya bagus, tapi perangkat lunaknya terlalu lama.') },
        { kind: K.Listen, word: '硬件', options: ['硬件', '应该', '银行'] },
        { kind: K.NewWord, word: '系统', example: say(['手机', '系统', '需要', '升级', '了', '。'], 'The phone system needs upgrading.', 'Sistem ponsel perlu ditingkatkan.') },
        { kind: K.NewWord, word: '程序', example: say(['他', '会', '写', '计算机', '程序', '。'], 'He can write computer programs.', 'Dia bisa menulis program komputer.') },
        { kind: K.NewWord, word: '用户', example: say(['这个', '软件', '有', '几', '千万', '用户', '。'], 'This app has tens of millions of users.', 'Aplikasi ini punya puluhan juta pengguna.') },
        { kind: K.NewWord, word: '账号', example: say(['你', '有', '这个', '平台', '的', '账号', '吗', '？'], 'Do you have an account on this platform?', 'Kamu punya akun di platform ini?') },
        { kind: K.NewWord, word: '登录', example: say(['请', '先', '登录', '你', '的', '账号', '。'], 'Please log into your account first.', 'Silakan masuk ke akunmu dulu.'), collocations: [say(['登录', '账号'], 'to log into an account', 'masuk ke akun')] },
        { kind: K.Listen, word: '登录', options: ['登录', '等', '灯'] },
        { kind: K.Contrast, words: ['软件', '硬件'], note: { en: '软件 is software or an app, the programs you install: 下载软件. 硬件 is the hardware, the physical parts of a computer or phone: 电脑的硬件.', id: '软件 adalah perangkat lunak atau aplikasi yang dipasang: 下载软件. 硬件 adalah perangkat keras, bagian fisik komputer atau ponsel: 电脑的硬件.' }, sentence: say(['这个', '软件', '很', '好', '用', '。'], 'This app is easy to use.', 'Aplikasi ini mudah dipakai.') },
        { kind: K.Build, sentence: say(['请', '用', '你', '的', '账号', '登录', '这个', '平台', '。'], 'Please log into this platform with your account.', 'Silakan masuk ke platform ini dengan akunmu.'), distractors: ['硬件', '程序'] },
        { kind: K.Build, sentence: say(['这个', '软件', '的', '用户', '越', '来', '越', '多', '。'], 'This app has more and more users.', 'Pengguna aplikasi ini makin banyak.'), distractors: ['在线', '系统'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '怎么', '还', '没有', '登录', '？'], 'Why haven\'t you logged in yet?', 'Kenapa kamu belum masuk?'), options: [say(['我', '忘', '了', '账号', '的', '密码', '。'], 'I forgot my account password.', 'Aku lupa kata sandi akunku.'), say(['我', '很', '喜欢', '这个', '颜色', '。'], 'I really like this colour.', 'Aku sangat suka warna ini.'), say(['我', '昨天', '去', '了', '超市', '。'], 'I went to the supermarket yesterday.', 'Kemarin aku ke supermarket.')], answer: 0 },
        { kind: K.Match, words: ['网络', '软件', '用户', '账号'] },
      ],
    },
    {
      id: 'hsk5-u29-l2',
      title: { en: 'Keys and clicks', id: 'Tombol dan klik' },
      teaches: ['键盘', '键', '鼠标', '输入', '复制', '删', '删除', '搜', '搜索', '浏览', '下载', '上传'],
      exercises: [
        { kind: K.NewWord, word: '键盘', example: say(['这个', '键盘', '可以', '打', '中文', '。'], 'You can type Chinese on this keyboard.', 'Papan ketik ini bisa mengetik bahasa Mandarin.') },
        { kind: K.NewWord, word: '键', example: say(['按', '这个', '键', '就', '可以', '开始', '。'], 'Press this key to start.', 'Tekan tombol ini untuk mulai.') },
        { kind: K.NewWord, word: '鼠标', example: say(['我', '的', '鼠标', '坏', '了', '。'], 'My mouse is broken.', 'Tetikusku rusak.') },
        { kind: K.ChooseMeaning, word: '鼠标', options: ['鼠标', '键盘', '键'] },
        { kind: K.NewWord, word: '输入', example: say(['请', '输入', '你', '的', '手机', '号码', '。'], 'Please enter your phone number.', 'Silakan masukkan nomor ponselmu.') },
        { kind: K.NewWord, word: '复制', example: say(['你', '可以', '把', '这个', '句子', '复制', '下来', '。'], 'You can copy this sentence.', 'Kamu bisa menyalin kalimat ini.') },
        { kind: K.Listen, word: '复制', options: ['复制', '附近', '父亲'] },
        { kind: K.NewWord, word: '删', example: say(['这', '张', '照片', '不', '好看', '，', '删', '了', '吧', '。'], 'This photo isn\'t nice, delete it.', 'Foto ini jelek, hapus saja.') },
        { kind: K.NewWord, word: '删除', example: say(['我', '不', '小心', '删除', '了', '那个', '文件', '。'], 'I accidentally deleted that file.', 'Aku tidak sengaja menghapus file itu.') },
        { kind: K.NewWord, word: '搜', example: say(['不', '知道', '的话', '，', '上网', '搜', '一下', '。'], 'If you don\'t know, search online.', 'Kalau tidak tahu, cari saja di internet.') },
        { kind: K.NewWord, word: '搜索', example: say(['我', '在', '网上', '搜索', '了', '很', '多', '资料', '。'], 'I searched for lots of information online.', 'Aku mencari banyak bahan di internet.') },
        { kind: K.NewWord, word: '浏览', example: say(['她', '每', '天', '早上', '浏览', '新闻', '。'], 'She browses the news every morning.', 'Setiap pagi dia melihat-lihat berita.') },
        { kind: K.NewWord, word: '下载', example: say(['这个', '软件', '可以', '免费', '下载', '。'], 'This app is free to download.', 'Aplikasi ini bisa diunduh gratis.') },
        { kind: K.NewWord, word: '上传', example: say(['请', '把', '照片', '上传', '到', '平台', '上', '。'], 'Please upload the photos to the platform.', 'Silakan unggah foto ke platform.') },
        { kind: K.Listen, word: '上传', options: ['上传', '商场', '伤心'] },
        { kind: K.Contrast, words: ['下载', '上传'], note: { en: '下载 is downloading, taking something from the internet onto your device. 上传 is uploading, putting something from your device onto the internet.', id: '下载 adalah mengunduh, mengambil dari internet ke perangkatmu. 上传 adalah mengunggah, menaruh sesuatu dari perangkatmu ke internet.' }, sentence: say(['你', '先', '下载', '这个', '软件', '。'], 'First download this app.', 'Unduh dulu aplikasi ini.') },
        { kind: K.Build, sentence: say(['你', '可以', '用', '鼠标', '复制', '这个', '句子', '。'], 'You can copy this sentence with the mouse.', 'Kamu bisa menyalin kalimat ini dengan tetikus.'), distractors: ['键', '删'] },
        { kind: K.Build, sentence: say(['我', '在', '网上', '搜索', '了', '一下', '。'], 'I searched online.', 'Aku mencarinya di internet.'), distractors: ['上传', '输入'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['这个', '字', '我', '不', '会', '写', '，', '怎么办', '？'], 'I can\'t write this character. What should I do?', 'Aku tidak bisa menulis karakter ini. Bagaimana?'), options: [say(['您', '可以', '上网', '搜', '一下', '。'], 'You could look it up online.', 'Anda bisa mencarinya di internet.'), say(['我', '明天', '去', '北京', '。'], 'I\'m going to Beijing tomorrow.', 'Besok aku ke Beijing.'), say(['这', '本', '书', '很', '便宜', '。'], 'This book is cheap.', 'Buku ini murah.')], answer: 0 },
        { kind: K.Match, words: ['键盘', '鼠标', '删除', '浏览'] },
      ],
    },
    {
      id: 'hsk5-u29-l3',
      title: { en: 'Live and social', id: 'Siaran langsung dan media sosial' },
      teaches: ['直播', '点赞', '留言', '分享', '互动', '传播', '红', '语音', '更新', '智能', '超级'],
      exercises: [
        { kind: K.NewWord, word: '直播', example: say(['今天', '晚上', '八', '点', '有', '一', '场', '直播', '。'], 'There is a live stream at eight tonight.', 'Malam ini pukul delapan ada siaran langsung.') },
        { kind: K.NewWord, word: '点赞', example: say(['很', '多', '人', '给', '他', '的', '视频', '点赞', '。'], 'Many people liked his video.', 'Banyak orang memberi suka pada videonya.') },
        { kind: K.NewWord, word: '留言', example: say(['有', '问题', '可以', '在', '下面', '留言', '。'], 'If you have questions, leave a comment below.', 'Kalau ada pertanyaan, tinggalkan komentar di bawah.') },
        { kind: K.ChooseMeaning, word: '留言', options: ['留言', '点赞', '直播'] },
        { kind: K.NewWord, word: '分享', example: say(['她', '把', '旅行', '的', '照片', '分享', '给', '了', '朋友', '。'], 'She shared her travel photos with friends.', 'Dia membagikan foto perjalanannya ke teman.') },
        { kind: K.NewWord, word: '互动', example: say(['老师', '上课', '的', '时候', '常常', '跟', '学生', '互动', '。'], 'The teacher often interacts with the students in class.', 'Guru sering berinteraksi dengan murid saat mengajar.') },
        { kind: K.Listen, word: '互动', options: ['互动', '护照', '活动'] },
        { kind: K.NewWord, word: '传播', example: say(['网络', '让', '消息', '传播', '得', '很', '快', '。'], 'The internet makes news spread very fast.', 'Internet membuat berita menyebar sangat cepat.') },
        { kind: K.NewWord, word: '红', example: say(['这', '首', '歌', '最近', '在', '网上', '很', '红', '。'], 'This song is really popular online lately.', 'Lagu ini sedang sangat populer di internet.') },
        { kind: K.NewWord, word: '语音', example: say(['我', '给', '你', '发', '了', '一', '条', '语音', '。'], 'I sent you a voice message.', 'Aku mengirimimu pesan suara.') },
        { kind: K.NewWord, word: '更新', example: say(['这个', '软件', '每', '个', '月', '都', '会', '更新', '。'], 'This app updates every month.', 'Aplikasi ini diperbarui setiap bulan.') },
        { kind: K.NewWord, word: '智能', example: say(['现在', '的', '手机', '越', '来', '越', '智能', '了', '。'], 'Phones are getting smarter and smarter.', 'Ponsel sekarang makin pintar.') },
        { kind: K.NewWord, word: '超级', example: say(['这个', '外卖', '超级', '好吃', '。'], 'This takeaway is super tasty.', 'Makanan pesan antar ini super enak.') },
        { kind: K.Listen, word: '超级', options: ['超级', '超市', '吵'] },
        { kind: K.Contrast, words: ['分享', '传播'], note: { en: '分享 is a person sharing something they have with others: 分享照片. 传播 is news, ideas or illness spreading widely: 消息传播得很快.', id: '分享 adalah seseorang membagikan sesuatu miliknya kepada orang lain: 分享照片. 传播 adalah berita, gagasan atau penyakit yang menyebar luas: 消息传播得很快.' }, sentence: say(['他', '把', '好', '消息', '分享', '给', '了', '大家', '。'], 'He shared the good news with everyone.', 'Dia membagikan kabar baik itu ke semua orang.') },
        { kind: K.Build, sentence: say(['很', '多', '人', '在', '直播', '间', '里', '留言', '。'], 'Many people are commenting in the live stream.', 'Banyak orang berkomentar di siaran langsung.'), distractors: ['智能', '红'] },
        { kind: K.Build, sentence: say(['这个', '视频', '在', '网上', '传播', '得', '很', '快', '。'], 'This video spread fast online.', 'Video ini menyebar cepat di internet.'), distractors: ['更新', '超级'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['你', '看', '了', '昨天', '的', '直播', '吗', '？'], 'Did you watch yesterday\'s live stream?', 'Kamu nonton siaran langsung kemarin?'), options: [say(['我', '家', '有', '三', '个', '房间', '。'], 'My home has three rooms.', 'Rumahku punya tiga kamar.'), say(['看', '了', '，', '我', '还', '给', '它', '点赞', '了', '。'], 'Yes, and I liked it.', 'Nonton, aku juga memberi suka.'), say(['我', '不', '喜欢', '喝', '咖啡', '。'], 'I don\'t like coffee.', 'Aku tidak suka kopi.')], answer: 1 },
        { kind: K.Match, words: ['直播', '分享', '互动', '更新'] },
      ],
    },
    {
      id: 'hsk5-u29-l4',
      title: { en: 'Shared, second-hand, on the move', id: 'Berbagi pakai, barang bekas, di perjalanan' },
      teaches: ['共享', '二手', '电商', '充电', '充值', '移动', '普及', '广泛', '高科技', '类型', '事物'],
      exercises: [
        { kind: K.NewWord, word: '共享', example: say(['城市', '里', '有', '很', '多', '共享', '单', '车', '。'], 'There are many shared bikes in the city.', 'Di kota ada banyak sepeda sewa.'), collocations: [say(['共享', '单', '车'], 'shared bike', 'sepeda sewa')] },
        { kind: K.NewWord, word: '二手', example: say(['他', '在', '网上', '买', '了', '一', '台', '二手', '电脑', '。'], 'He bought a second-hand computer online.', 'Dia membeli komputer bekas secara daring.') },
        { kind: K.NewWord, word: '电商', example: say(['电商', '让', '小', '店', '也', '能', '把', '东西', '卖', '到', '很', '远', '的', '地方', '。'], 'E-commerce lets small shops sell far away.', 'Dagang daring membuat toko kecil bisa menjual ke tempat jauh.') },
        { kind: K.ChooseMeaning, word: '二手', options: ['二手', '共享', '电商'] },
        { kind: K.NewWord, word: '充电', example: say(['我', '的', '手机', '没有', '电', '了', '，', '要', '充电', '。'], 'My phone is dead; it needs charging.', 'Ponselku habis baterai, harus diisi daya.') },
        { kind: K.NewWord, word: '充值', example: say(['我', '在', '手机', '上', '给', '账号', '充值', '了', '。'], 'I topped up my account on my phone.', 'Aku mengisi saldo akun di ponsel.') },
        { kind: K.Listen, word: '充值', options: ['充值', '重要', '中间'] },
        { kind: K.NewWord, word: '移动', example: say(['移动', '支付', '在', '印度尼西亚', '越', '来', '越', '普及', '。'], 'Mobile payment is more and more common in Indonesia.', 'Pembayaran seluler makin memasyarakat di Indonesia.') },
        { kind: K.NewWord, word: '普及', example: say(['智能', '手机', '已经', '很', '普及', '了', '。'], 'Smartphones are already very widespread.', 'Ponsel pintar sudah sangat memasyarakat.') },
        { kind: K.NewWord, word: '广泛', example: say(['这', '种', '软件', '应用', '得', '很', '广泛', '。'], 'This kind of software is widely used.', 'Perangkat lunak jenis ini dipakai sangat luas.') },
        { kind: K.NewWord, word: '高科技', example: say(['这', '家', '公司', '做', '的', '是', '高科技', '产品', '。'], 'This company makes high-tech products.', 'Perusahaan ini membuat produk teknologi tinggi.') },
        { kind: K.NewWord, word: '类型', example: say(['你', '喜欢', '哪', '种', '类型', '的', '电影', '？'], 'What type of film do you like?', 'Kamu suka film jenis apa?') },
        { kind: K.NewWord, word: '事物', example: say(['年轻', '人', '喜欢', '新', '事物', '。'], 'Young people like new things.', 'Anak muda suka hal-hal baru.') },
        { kind: K.Listen, word: '事物', options: ['事物', '食物', '世界'] },
        { kind: K.Contrast, words: ['普及', '广泛'], note: { en: '普及 is a verb or adjective: something has reached almost everyone: 手机已经普及了. 广泛 is an adjective: wide in range, often before a verb: 广泛应用, 广泛使用.', id: '普及 adalah kata kerja atau sifat: sesuatu sudah menjangkau hampir semua orang: 手机已经普及了. 广泛 adalah kata sifat: luas cakupannya, sering sebelum kata kerja: 广泛应用.' }, sentence: say(['在线', '学习', '已经', '很', '普及', '了', '。'], 'Online learning is already widespread.', 'Belajar daring sudah sangat memasyarakat.') },
        { kind: K.Build, sentence: say(['我', '在', '二手', '平台', '上', '卖', '了', '旧', '手机', '。'], 'I sold my old phone on a second-hand platform.', 'Aku menjual ponsel lama di platform barang bekas.'), distractors: ['充值', '类型'] },
        { kind: K.Build, sentence: say(['共享', '单', '车', '在', '城市', '里', '很', '普及', '。'], 'Shared bikes are very common in the city.', 'Sepeda sewa sangat memasyarakat di kota.'), distractors: ['高科技', '移动'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '的', '手机', '怎么', '关机', '了', '？'], 'Why has your phone switched off?', 'Kenapa ponselmu mati?'), options: [say(['没有', '电', '了', '，', '我', '得_dei', '充电', '。'], 'It\'s dead; I need to charge it.', 'Habis baterai, aku harus mengisi daya.'), say(['我', '喜欢', '看', '电影', '。'], 'I like watching films.', 'Aku suka nonton film.'), say(['它', '是', '二手', '的', '书', '。'], 'It\'s a second-hand book.', 'Itu buku bekas.')], answer: 0 },
        { kind: K.Match, words: ['共享', '二手', '充电', '类型'] },
      ],
    },
    {
      id: 'hsk5-u29-l5',
      title: { en: 'Reading: new things, new habits', id: 'Membaca: hal baru, kebiasaan baru' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: COLUMN },
        { kind: K.Grammar, card: { title: { en: '〔五级 396〕 或是……，或是……: either … or …', id: '〔五级 396〕 或是……，或是……: entah … atau …' }, pattern: '或是 + A，或是 + B', rule: { en: '或是……，或是…… lists two (or more) choices or possibilities, one of which happens: 或是去商店，或是去市场 "either to a shop or to a market". It is a little more formal than 或者.', id: '或是……，或是…… menyebut dua (atau lebih) pilihan atau kemungkinan, salah satunya terjadi: 或是去商店，或是去市场 "entah ke toko atau ke pasar". Sedikit lebih formal daripada 或者.' }, examples: [say(['从前', '买', '东西', '，', '或是', '去', '商店', '，', '或是', '去', '市场', '。'], 'In the past, to buy things you went either to a shop or to a market.', 'Dulu untuk belanja orang entah ke toko atau ke pasar.'), say(['周末', '我', '或是', '在', '家', '看', '书', '，', '或是', '去', '公园', '走', '走', '。'], 'At weekends I either read at home or take a walk in the park.', 'Akhir pekan aku entah membaca di rumah atau jalan-jalan ke taman.'), say(['下班', '以后', '，', '她', '或是', '叫', '外卖', '，', '或是', '自己', '做饭', '。'], 'After work she either orders takeaway or cooks for herself.', 'Sepulang kerja dia entah memesan makanan atau memasak sendiri.')] } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['直播', '卖', '东西', '是', '怎么', '做', '的', '？'], 'How does live-stream selling work?', 'Bagaimana cara jualan lewat siaran langsung?'), options: [say(['一', '个', '人', '对', '着', '手机', '介绍', '产品'], 'One person presents products to a phone', 'Satu orang memperkenalkan produk di depan ponsel'), say(['用户', '去', '商店', '看', '产品'], 'Users go to the shop', 'Pengguna pergi ke toko'), say(['老师', '在', '课', '上', '介绍'], 'A teacher presents in class', 'Guru memperkenalkan di kelas'), say(['在', '电视', '上', '看'], 'Watched on TV', 'Ditonton di televisi')], answer: 0 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['小', '店', '怎么', '利用', '这些', '平台', '？'], 'How do small shops use these platforms?', 'Bagaimana toko kecil memanfaatkan platform ini?'), options: [say(['找', '新', '员工'], 'To find new staff', 'Mencari karyawan baru'), say(['把', '当地', '的', '产品', '卖', '到', '全', '国'], 'To sell local products nationwide', 'Menjual produk lokal ke seluruh negeri'), say(['学习', '做饭'], 'To learn to cook', 'Belajar memasak'), say(['租', '自行车'], 'To rent bicycles', 'Menyewa sepeda')], answer: 1 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['文章', '提到', '了', '哪个', '问题', '？'], 'Which problem does the article mention?', 'Masalah apa yang disebut artikel itu?'), options: [say(['网络', '太', '慢'], 'The internet is too slow', 'Internet terlalu lambat'), say(['外卖', '太', '贵'], 'Takeaway is too expensive', 'Makanan pesan antar terlalu mahal'), say(['共享', '单', '车', '被', '乱', '停', '在', '路边'], 'Shared bikes are left anyhow by the road', 'Sepeda sewa diparkir sembarangan di pinggir jalan'), say(['没有', '人', '用', '手机'], 'Nobody uses phones', 'Tidak ada yang memakai ponsel')], answer: 2 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['作者', '对', '新', '事物', '的', '看法', '是', '什么', '？'], 'What is the writer\'s view of new things?', 'Bagaimana pandangan penulis tentang hal baru?'), options: [say(['新', '事物', '都', '不', '好'], 'New things are all bad', 'Semua hal baru buruk'), say(['应该', '多', '买', '东西'], 'People should buy more', 'Orang harus belanja lebih banyak'), say(['年轻', '人', '不', '应该', '用'], 'Young people should not use them', 'Anak muda tidak boleh memakainya'), say(['关键', '是', '我们', '怎么', '使用'], 'What matters is how we use them', 'Kuncinya bagaimana kita memakainya')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['用户', '可以', '一边', '看', '直播', '，', '一边', '留言', '，', '跟', '主人', '互动', '。'], 'Users can comment while watching the live stream and interact with the host.', 'Pengguna bisa berkomentar sambil menonton siaran langsung dan berinteraksi dengan pembawa acara.'), say(['外卖', '和', '共享', '单', '车', '也', '在', '城市', '里', '普及', '了', '。'], 'Food delivery and shared bikes have also become common in cities.', 'Pesan antar makanan dan sepeda sewa juga sudah memasyarakat di kota.')], gaps: [{ line: 0, index: 7, options: ['留言', '删除', '充值', '下载'] }, { line: 0, index: 11, options: ['互动', '传播', '浏览', '登录'] }, { line: 1, index: 2, options: ['共享', '二手', '智能', '超级'] }, { line: 1, index: 9, options: ['普及', '更新', '输入', '复制'] }] },
        { kind: K.Build, sentence: say(['他', '或是', '坐', '地铁', '，', '或是', '骑', '共享', '单', '车', '上班', '。'], 'He goes to work either by metro or by shared bike.', 'Dia berangkat kerja entah naik kereta atau sepeda sewa.'), distractors: ['充电', '鼠标'] },
      ],
    },
    {
      id: 'hsk5-u29-l6',
      title: { en: 'Listening: Teacher Wang goes online', id: 'Mendengar: Guru Wang mulai online' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: ACCOUNT, question: { prompt: say(['王', '老师', '为什么', '要', '用', '这个', '软件', '？'], 'Why does Teacher Wang need this software?', 'Mengapa Guru Wang perlu aplikasi ini?'), options: [say(['学生', '们', '让', '她', '在', '网上', '上课'], 'The students want online classes', 'Murid-murid ingin kelas daring'), say(['她', '想', '在', '网上', '买', '东西'], 'To shop online', 'Untuk belanja daring'), say(['她', '想', '看', '电影'], 'To watch films', 'Untuk menonton film'), say(['她', '想', '叫', '外卖'], 'To order takeaway', 'Untuk memesan makanan')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: ACCOUNT, question: { prompt: say(['密码', '要', '输入', '几', '位', '？'], 'How many digits does the password need?', 'Kata sandi berapa digit?'), options: [say(['四', '位'], 'Four', 'Empat'), say(['六', '位'], 'Six', 'Enam'), say(['八', '位', '以上'], 'Eight or more', 'Delapan atau lebih'), say(['十', '位'], 'Ten', 'Sepuluh')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: ACCOUNT, question: { prompt: say(['怎么', '把', '上课', '的', '材料', '给', '学生', '？'], 'How can the class materials reach the students?', 'Bagaimana bahan pelajaran sampai ke murid?'), options: [say(['打印', '出来', '送', '给', '他们'], 'Print them and hand them out', 'Dicetak lalu dibagikan'), say(['发', '语音'], 'Send a voice message', 'Kirim pesan suara'), say(['在', '直播', '里', '读', '一', '遍'], 'Read them out in the stream', 'Dibacakan saat siaran'), say(['先', '上传', '到', '平台', '上'], 'Upload them to the platform first', 'Unggah dulu ke platform')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['先', '下载', '软件', '。'], 'First download the app.', 'Pertama unduh aplikasinya.'), say(['用', '手机', '号码', '注册', '账号', '。'], 'Sign up with a phone number.', 'Daftar akun dengan nomor ponsel.'), say(['输入', '密码', '，', '登录', '账号', '。'], 'Enter the password and log in.', 'Masukkan kata sandi dan masuk.'), say(['点', '一', '个', '键', '，', '开始', '直播', '。'], 'Tap a button to start streaming.', 'Ketuk satu tombol untuk mulai siaran.'), say(['学生', '们', '在', '下面', '留言', '。'], 'The students comment below.', 'Murid-murid berkomentar di bawah.')], hint: { en: 'Put the steps for going online in order.', id: 'Urutkan langkah-langkah untuk mulai online.' } },
        { kind: K.Speak, sentence: say(['看来', '我', '也', '得_dei', '学习', '新', '东西', '了', '。'], 'Looks like I have to learn new things too.', 'Sepertinya aku juga harus belajar hal baru.') },
      ],
    },
    {
      id: 'hsk5-u29-l7',
      title: { en: 'Writing: a new thing in my life', id: 'Menulis: hal baru dalam hidupku' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['我', '妈妈', '以前', '从来', '不', '在', '网上', '买', '东西', '。'], 'My mum never used to buy anything online.', 'Dulu ibuku tidak pernah belanja daring.'), say(['去年', '，', '我', '教', '她', '下载', '了', '一', '个', '电商', '软件', '。'], 'Last year I taught her to download a shopping app.', 'Tahun lalu aku mengajarinya mengunduh aplikasi belanja daring.'), say(['一', '开始', '她', '不', '会', '输入', '密码', '，', '我', '就', '教', '她', '用', '语音', '。'], 'At first she could not type in the password, so I taught her to use voice.', 'Awalnya dia tidak bisa memasukkan kata sandi, jadi kuajari memakai suara.'), say(['现在', '她', '或是', '在', '网上', '买', '菜', '，', '或是', '看', '直播', '买', '衣服', '。'], 'Now she either buys groceries online or buys clothes from live streams.', 'Sekarang dia entah belanja sayur daring atau membeli baju lewat siaran langsung.'), say(['她', '说', '，', '这些', '新', '事物', '让', '她', '的', '生活', '方便', '了', '很', '多', '。'], 'She says these new things have made her life much easier.', 'Katanya hal-hal baru ini membuat hidupnya jauh lebih praktis.'), say(['不过', '，', '我', '也', '提醒', '她', '不要', '随手', '乱', '买', '。'], 'But I also remind her not to buy on a whim.', 'Tapi aku juga mengingatkannya agar tidak asal beli.')], removed: [2, 3], extra: [say(['大象', '的', '鼻子', '很', '长', '，', '力气', '很', '大', '。'], 'Elephants have long trunks and great strength.', 'Gajah berbelalai panjang dan bertenaga besar.')] },
        { kind: K.Retell, passage: BIKE, keywords: ['搜索', '共享', '登录', '骑', '分享'] },
        { kind: K.Compose, word: '普及', model: say(['现在', '在线', '学习', '已经', '很', '普及', '了', '。'], 'Online learning is now very widespread.', 'Sekarang belajar daring sudah sangat memasyarakat.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Choose one new thing that has changed daily life (live-stream shopping, food delivery, shared bikes, online classes…). Describe it, say what is good and bad about it, and give your view. Write at least 100 characters.', id: 'Pilih satu hal baru yang mengubah kehidupan sehari-hari (belanja lewat siaran langsung, pesan antar makanan, sepeda sewa, kelas daring…). Jelaskan, sebutkan baik dan buruknya, lalu beri pendapatmu. Tulis minimal 100 karakter.' }, minChars: 100, targets: ['普及', '用户', '事物'], checklist: [{ en: 'I described the new thing and who uses it.', id: 'Aku menjelaskan hal baru itu dan siapa yang memakainya.' }, { en: 'I gave its good sides.', id: 'Aku menyebutkan sisi baiknya.' }, { en: 'I gave a problem it brings.', id: 'Aku menyebutkan masalah yang ditimbulkannya.' }, { en: 'I used 或是……，或是…… somewhere.', id: 'Aku memakai 或是……，或是…… di suatu tempat.' }], model: [say(['在', '我', '的', '城市', '，', '外卖', '已经', '非常', '普及', '了', '。'], 'In my city, food delivery is now very widespread.', 'Di kotaku, pesan antar makanan sudah sangat memasyarakat.'), say(['中午', '休息', '的', '时候', '，', '同事', '们', '或是', '去', '饭馆', '，', '或是', '在', '手机', '上', '叫', '外卖', '。'], 'At lunch my colleagues either go to a restaurant or order takeaway on their phones.', 'Saat istirahat siang, rekan kerja entah ke restoran atau memesan makanan di ponsel.'), say(['只_zhi', '要', '登录', '账号', '，', '点', '几', '下', '，', '半', '个', '小时', '饭', '就', '送', '到', '了', '。'], 'You just log in, tap a few times, and food arrives in half an hour.', 'Cukup masuk akun, ketuk beberapa kali, setengah jam makanan sudah tiba.'), say(['这个', '新', '事物', '给', '用户', '带', '来', '了', '很', '多', '方便', '，', '也', '让', '很', '多', '人', '有', '了', '工作', '。'], 'This new thing brings users a lot of convenience and gives many people jobs.', 'Hal baru ini memberi banyak kemudahan bagi pengguna dan memberi banyak orang pekerjaan.'), say(['可是', '，', '外卖', '也', '带', '来', '了', '很', '多', '一次性', '的', '盒子', '和', '袋子', '，', '对', '环境', '不', '好', '。'], 'But delivery also brings lots of disposable boxes and bags, which is bad for the environment.', 'Tetapi pesan antar juga menghasilkan banyak kotak dan kantong sekali pakai, buruk bagi lingkungan.'), say(['我', '觉得', '，', '我们', '可以', '少', '叫', '一点儿', '外卖', '，', '多', '自己', '做饭', '。'], 'I think we can order a bit less takeaway and cook more ourselves.', 'Menurutku kita bisa sedikit mengurangi pesan antar dan lebih sering memasak sendiri.')] },
      ],
    },
    {
      id: 'hsk5-u29-l8',
      title: { en: 'Review: new ways of living', id: 'Ulasan: cara hidup baru' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '账号', options: ['账号', '软件', '平台'] },
        { kind: K.Listen, word: '下载', options: ['下载', '夏天', '现在'] },
        { kind: K.Collocate, pairs: [['登录', '账号'], ['下载', '软件'], ['分享', '照片'], ['叫', '外卖']] },
        { kind: K.Contrast, words: ['下载', '上传'], note: { en: '下载 is downloading, taking something from the internet onto your device. 上传 is uploading, putting something from your device onto the internet.', id: '下载 adalah mengunduh, mengambil dari internet ke perangkatmu. 上传 adalah mengunggah, menaruh sesuatu dari perangkatmu ke internet.' }, sentence: say(['我', '把', '视频', '上传', '到', '了', '网上', '。'], 'I uploaded the video to the internet.', 'Aku mengunggah video itu ke internet.') },
        { kind: K.Compose, word: '搜索', model: say(['我', '在', '网上', '搜索', '了', '去', '北京', '的', '机票', '。'], 'I searched online for flights to Beijing.', 'Aku mencari tiket pesawat ke Beijing di internet.'), minChars: 8 },
        { kind: K.Build, sentence: say(['周末', '我', '或是', '看', '书', '，', '或是', '看', '直播', '。'], 'At weekends I either read or watch live streams.', 'Akhir pekan aku entah membaca atau menonton siaran langsung.'), distractors: ['键', '删'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['这个', '软件', '怎么', '用', '？'], 'How do I use this app?', 'Bagaimana memakai aplikasi ini?'), options: [say(['先', '登录', '账号', '，', '然后', '点', '这个', '键', '。'], 'Log into your account first, then tap this button.', 'Masuk ke akun dulu, lalu ketuk tombol ini.'), say(['它', '是', '一', '百', '块', '钱', '。'], 'It costs a hundred.', 'Harganya seratus.'), say(['我', '昨天', '看', '了', '一', '个', '电影', '。'], 'I watched a film yesterday.', 'Kemarin aku menonton film.')], answer: 0 },
        { kind: K.Match, words: ['直播', '点赞', '留言', '语音'] },
        { kind: K.Listen, word: '智能', options: ['智能', '知道', '只能'] },
        { kind: K.Match, words: ['电商', '移动', '高科技', '事物'] },
      ],
    },
  ],
};
