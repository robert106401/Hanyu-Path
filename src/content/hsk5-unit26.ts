import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** MANUAL is the manual for Haitian's new small washing machine, the unit's main reading text. */
const MANUAL: Passage = {
  title: { en: 'Haitian mini washing machine: user guide', id: 'Mesin cuci mini Haitian: panduan pemakaian' },
  lines: [
    { sentence: say(['感谢', '您', '选择', '海天', '全新', '小型', '洗衣机', '。'], 'Thank you for choosing the brand-new Haitian mini washing machine.', 'Terima kasih telah memilih mesin cuci mini Haitian yang serba baru.') },
    { sentence: say(['这个', '产品', '是', '海天', '公司', '依据', '印度尼西亚', '家庭', '的', '需要', '研发', '的', '，', '小', '房子', '用', '它', '特别', '合适', '。'], 'Haitian developed this product based on the needs of Indonesian households; it is especially good for small homes.', 'Haitian mengembangkan produk ini berdasarkan kebutuhan keluarga Indonesia; sangat cocok untuk rumah kecil.') },
    { sentence: say(['它', '的', '外形', '小', '，', '外观', '简单', '，', '上面', '是', '一', '块', '玻璃', '，', '可以', '看', '到', '里面', '的', '衣服', '。'], 'It is small, with a simple look and a glass top so you can see the clothes inside.', 'Bentuknya kecil, tampilannya sederhana, bagian atasnya kaca sehingga pakaian di dalam terlihat.') },
    { sentence: say(['洗衣机', '的', '功能', '包括', '快', '洗', '，', '大', '件', '洗', '和', '自动', '加', '水', '等_deng2', '，', '操作', '起来', '很', '方便', '。'], 'Its functions include quick wash, large items and automatic water filling, and it is easy to operate.', 'Fungsinya mencakup cuci cepat, cuci barang besar dan pengisian air otomatis, mudah dioperasikan.') },
    { sentence: say(['使用', '前', '，', '请', '先', '把', '电', '插', '好', '，', '然后', '在', '屏幕', '上', '设置', '洗', '衣服', '的', '时间', '。'], 'Before use, plug it in and then set the washing time on the screen.', 'Sebelum dipakai, colokkan listrik lalu atur waktu cuci di layar.') },
    { sentence: say(['洗', '衣服', '的', '时候', '，', '屏幕', '会', '显示', '还', '要', '多', '长', '时间', '，', '洗', '好', '以后', '会', '自动', '停', '下来', '。'], 'While washing, the screen shows how long is left, and it stops by itself when done.', 'Saat mencuci, layar menampilkan sisa waktu, dan mesin berhenti otomatis setelah selesai.') },
    { sentence: say(['软', '的', '衣服', '请', '用', '快', '洗', '，', '比较', '硬', '的', '衣服', '可以', '选', '大', '件', '洗', '。'], 'Use quick wash for soft clothes; for stiffer clothes choose large items.', 'Gunakan cuci cepat untuk pakaian lembut; untuk pakaian yang lebih kaku pilih cuci barang besar.') },
    { sentence: say(['这个', '洗衣机', '采用', '了', '新型', '机器', '，', '声音', '比', '原来', '的', '产品', '小', '很', '多', '。'], 'This machine uses a new type of motor and is much quieter than the original product.', 'Mesin cuci ini memakai mesin jenis baru dan jauh lebih senyap daripada produk semula.') },
    { sentence: say(['产品', '发布', '前', '，', '我们', '做', '了', '一', '年', '多', '的', '测试', '，', '质量', '安全', '可靠', '。'], 'Before launch we tested it for over a year; its quality is safe and reliable.', 'Sebelum dirilis kami mengujinya lebih dari setahun; kualitasnya aman dan andal.') },
    { sentence: say(['您', '还', '可以', '用', '手机', '接收', '洗衣机', '的', '消息', '，', '以后', '洗衣机', '也', '会', '自动', '升级', '。'], 'You can also receive messages from the machine on your phone, and the machine will upgrade itself later.', 'Anda juga bisa menerima pesan dari mesin cuci di ponsel, dan mesinnya akan diperbarui otomatis nanti.') },
    { sentence: say(['如果', '洗衣机', '出', '了', '毛病', '，', '请', '不要', '自己', '打开', '，', '要', '联系', '我们', '的', '服务', '人员', '。'], 'If the machine develops a fault, do not open it yourself; contact our service staff.', 'Jika mesin cuci rusak, jangan membukanya sendiri; hubungi petugas layanan kami.') },
    { sentence: say(['从', '顾客', '的', '意见', '来', '看', '，', '大家', '最', '喜欢', '它', '的', '大小', '和', '声音', '，', '我们', '也', '会', '继续', '改进', '。'], 'Judging from users’ feedback, people like its size and quietness best, and we will keep improving it.', 'Dilihat dari pendapat pengguna, yang paling disukai adalah ukuran dan suaranya, dan kami akan terus menyempurnakannya.') },
  ],
};

/** PHONE is a video call in which Rina helps her mum set up a new phone, the unit's listening dialogue. */
const PHONE: Passage = {
  title: { en: 'Mum\'s new phone', id: 'Ponsel baru Ibu' },
  lines: [
    { speaker: Character.Rina, sentence: say(['妈妈', '，', '新', '手机', '用', '得', '怎么样', '？'], 'Mum, how are you getting on with the new phone?', 'Bu, bagaimana ponsel barunya?') },
    { speaker: Character.Rina, sentence: say(['您', '的', '屏幕', '上', '显示', '了', '什么', '？'], 'What does your screen show?', 'Apa yang muncul di layar Ibu?') },
    { speaker: Character.Rina, sentence: say(['那', '是', '在', '问', '您', '要不', '要', '升级', '，', '您', '点', '一下', '就', '行', '。'], 'It\'s asking whether you want to upgrade. Just tap it.', 'Itu menanyakan apakah mau diperbarui. Ibu tinggal ketuk saja.') },
    { speaker: Character.Rina, sentence: say(['字', '太', '小', '的话', '，', '可以', '在', '设置', '里', '改', '大', '一点儿', '。'], 'If the text is too small, you can make it bigger in settings.', 'Kalau hurufnya terlalu kecil, bisa diperbesar di pengaturan.') },
    { speaker: Character.Rina, sentence: say(['这个', '手机', '的', '电池', '很', '好', '，', '用', '一', '整', '天', '都', '没有', '问题', '。'], 'The battery on this phone is good; it lasts all day.', 'Baterai ponsel ini bagus, tahan seharian.') },
    { speaker: Character.Rina, sentence: say(['旧', '手机', '您', '别', '扔', '，', '可以', '拿', '到', '商店', '更换', '，', '还', '能', '少', '花', '一点儿', '钱', '。'], 'Don\'t throw away the old phone. You can trade it in at the shop and pay a bit less.', 'Ponsel lama jangan dibuang, bisa ditukar di toko dan bayar lebih murah.') },
    { speaker: Character.Rina, sentence: say(['有', '什么', '不', '会', '操作', '的', '，', '什么', '时候', '都', '可以', '给', '我', '打电话', '。'], 'If there\'s anything you can\'t work, call me any time.', 'Kalau ada yang tidak bisa dioperasikan, telepon aku kapan saja.') },
  ],
};

/** OLDPHONE is the short story learners retell aloud. */
const OLDPHONE: Passage = {
  title: { en: 'A phone with a fault', id: 'Ponsel yang rusak' },
  lines: [
    { sentence: say(['丽娜', '的', '旧', '手机', '出', '了', '毛病', '，', '屏幕', '常常', '不', '亮', '。'], 'Rina\'s old phone developed a fault: the screen often stayed dark.', 'Ponsel lama Rina rusak; layarnya sering tidak menyala.') },
    { sentence: say(['她', '先', '去', '商店', '更换', '了', '电池', '，', '可是', '问题', '还', '在', '。'], 'She first had the battery replaced at a shop, but the problem stayed.', 'Dia mengganti baterainya di toko, tapi masalahnya tetap ada.') },
    { sentence: say(['后来', '，', '她', '决定', '买', '一', '个', '新型', '手机', '。'], 'Later she decided to buy a newer model.', 'Akhirnya dia memutuskan membeli ponsel model baru.') },
    { sentence: say(['新', '手机', '的', '功能', '很', '多', '，', '操作', '也', '很', '简单', '。'], 'The new phone had lots of functions and was easy to use.', 'Ponsel baru itu punya banyak fungsi dan mudah dioperasikan.') },
    { sentence: say(['她', '把', '旧', '手机', '送', '给', '了', '弟弟', '，', '让', '他', '当', '工具', '用', '。'], 'She gave the old phone to her younger brother to use as a tool.', 'Ponsel lamanya dia berikan kepada adiknya untuk dipakai sebagai alat.') },
  ],
};

/**
 * HSK5_UNIT26 is the new-products unit: the main text is the bilingual
 * manual Rina's brand team writes for Haitian's new small washing machine, and Rina
 * talks her mum through setting up a new phone. Uses 2025 levels 1–4, HSK 5 unit 1
 * and units 22–26's level-5 words only.
 * Grammar: 〔五级 356〕 依据 and 〔五级 366〕 从……来看. All text is original.
 */
export const HSK5_UNIT26: Unit = {
  id: 'hsk5-u26',
  level: 5,
  title: { en: 'New products', id: 'Produk baru' },
  scene: { en: 'Rina\'s company launches a small washing machine, and she writes the manual and helps her mum with a new phone', id: 'Perusahaan Rina meluncurkan mesin cuci kecil, dan dia menulis buku panduannya serta membantu ibunya dengan ponsel baru' },
  goal: {
    en: 'I can introduce a new product, explain how to use it and read a simple manual.',
    id: 'Saya bisa memperkenalkan produk baru, menjelaskan cara memakainya, dan membaca petunjuk sederhana.',
  },
  emblem: '产品',
  lessons: [
    {
      id: 'hsk5-u26-l1',
      title: { en: 'A product launch', id: 'Peluncuran produk' },
      teaches: ['产品', '新型', '全新', '发布', '研发', '开发', '制造', '设备', '机器', '小型'],
      exercises: [
        { kind: K.NewWord, word: '产品', example: say(['这', '家', '公司', '的', '产品', '卖', '得', '很', '好', '。'], 'This company\'s products sell very well.', 'Produk perusahaan ini laris.') },
        { kind: K.NewWord, word: '新型', example: say(['这', '是', '一', '种', '新型', '的', '洗衣机', '。'], 'This is a new type of washing machine.', 'Ini mesin cuci jenis baru.') },
        { kind: K.NewWord, word: '全新', example: say(['他', '买', '了', '一', '辆', '全新', '的', '自行车', '。'], 'He bought a brand-new bicycle.', 'Dia membeli sepeda serba baru.') },
        { kind: K.ChooseMeaning, word: '全新', options: ['全新', '新型', '小型'] },
        { kind: K.NewWord, word: '发布', example: say(['公司', '下', '个', '月', '发布', '新', '产品', '。'], 'The company is launching a new product next month.', 'Perusahaan merilis produk baru bulan depan.'), collocations: [say(['发布', '新', '产品'], 'to launch a new product', 'merilis produk baru')] },
        { kind: K.NewWord, word: '研发', example: say(['他们', '花', '了', '两', '年', '研发', '这个', '手机', '。'], 'They spent two years developing this phone.', 'Mereka menghabiskan dua tahun mengembangkan ponsel ini.') },
        { kind: K.NewWord, word: '开发', example: say(['这个', '城市', '在', '开发', '新', '的', '旅游', '地方', '。'], 'The city is developing new tourist spots.', 'Kota ini sedang mengembangkan tempat wisata baru.') },
        { kind: K.Listen, word: '开发', options: ['开发', '开会', '开花'] },
        { kind: K.NewWord, word: '制造', example: say(['这些', '电脑', '是', '在', '中国', '制造', '的', '。'], 'These computers were made in China.', 'Komputer-komputer ini dibuat di Tiongkok.') },
        { kind: K.NewWord, word: '设备', example: say(['医院', '买', '了', '很', '多', '新', '设备', '。'], 'The hospital bought a lot of new equipment.', 'Rumah sakit membeli banyak peralatan baru.') },
        { kind: K.NewWord, word: '机器', example: say(['这', '台', '机器', '每', '天', '工作', '十', '个', '小时', '。'], 'This machine works ten hours a day.', 'Mesin ini bekerja sepuluh jam sehari.') },
        { kind: K.Listen, word: '机器', options: ['机器', '机会', '记者'] },
        { kind: K.NewWord, word: '小型', example: say(['小型', '洗衣机', '很', '适合', '一', '个', '人', '住', '。'], 'A small washing machine suits someone living alone.', 'Mesin cuci kecil cocok untuk yang tinggal sendiri.') },
        { kind: K.Contrast, words: ['研发', '开发'], note: { en: '研发 is research and development of a product or technology: 研发新手机. 开发 is broader: to develop land, a market or resources, or software: 开发新市场, 开发旅游.', id: '研发 adalah riset dan pengembangan produk atau teknologi: 研发新手机. 开发 lebih luas: mengembangkan lahan, pasar, sumber daya atau perangkat lunak: 开发旅游.' }, sentence: say(['公司', '正在', '研发', '一', '种', '新型', '手机', '。'], 'The company is developing a new type of phone.', 'Perusahaan sedang mengembangkan ponsel jenis baru.') },
        { kind: K.Build, sentence: say(['我们', '下', '个', '月', '发布', '全新', '的', '产品', '。'], 'We\'re launching a brand-new product next month.', 'Kami merilis produk serba baru bulan depan.'), distractors: ['设备', '制造'] },
        { kind: K.Build, sentence: say(['这', '台', '机器', '是', '我们', '公司', '研发', '的', '。'], 'Our company developed this machine.', 'Mesin ini dikembangkan perusahaan kami.'), distractors: ['小型', '开发'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你们', '公司', '最近', '忙', '什么', '呢', '？'], 'What has your company been busy with lately?', 'Perusahaanmu sibuk apa akhir-akhir ini?'), options: [say(['我们', '在', '准备', '发布', '一', '个', '新', '产品', '。'], 'We\'re getting ready to launch a new product.', 'Kami sedang bersiap merilis produk baru.'), say(['我', '家', '离', '公司', '很', '近', '。'], 'My home is close to the office.', 'Rumahku dekat kantor.'), say(['公司', '有', '一', '百', '多', '个', '人', '。'], 'The company has over a hundred people.', 'Perusahaan punya lebih dari seratus orang.')], answer: 0 },
        { kind: K.Match, words: ['产品', '发布', '制造', '设备'] },
      ],
    },
    {
      id: 'hsk5-u26-l2',
      title: { en: 'What can it do?', id: 'Bisa apa saja?' },
      teaches: ['功能', '用途', '实用', '应用', '自动', '设置', '显示', '屏幕', '外观', '外形'],
      exercises: [
        { kind: K.NewWord, word: '功能', example: say(['这个', '手机', '的', '功能', '很', '多', '。'], 'This phone has many functions.', 'Ponsel ini punya banyak fungsi.') },
        { kind: K.NewWord, word: '用途', example: say(['竹子', '的', '用途', '很', '多', '。'], 'Bamboo has many uses.', 'Kegunaan bambu sangat banyak.') },
        { kind: K.NewWord, word: '实用', example: say(['这个', '包', '又', '好看', '又', '实用', '。'], 'This bag is both nice-looking and practical.', 'Tas ini cantik sekaligus praktis.') },
        { kind: K.ChooseMeaning, word: '实用', options: ['实用', '自动', '外观'] },
        { kind: K.NewWord, word: '应用', example: say(['新', '技术', '已经', '应用', '到', '很', '多', '方面', '。'], 'The new technology is already used in many areas.', 'Teknologi baru sudah diterapkan di banyak bidang.') },
        { kind: K.NewWord, word: '自动', example: say(['门', '会', '自动', '打开', '。'], 'The door opens automatically.', 'Pintunya terbuka otomatis.') },
        { kind: K.Listen, word: '自动', options: ['自动', '运动', '字典'] },
        { kind: K.NewWord, word: '设置', example: say(['你', '可以', '在', '手机', '上', '设置', '时间', '。'], 'You can set the time on your phone.', 'Kamu bisa mengatur waktu di ponsel.') },
        { kind: K.NewWord, word: '显示', example: say(['屏幕', '上', '显示', '现在', '三', '十', '度', '。'], 'The screen shows thirty degrees now.', 'Layar menampilkan tiga puluh derajat sekarang.') },
        { kind: K.NewWord, word: '屏幕', example: say(['这个', '电脑', '的', '屏幕', '很', '大', '。'], 'This computer has a big screen.', 'Layar komputer ini besar.') },
        { kind: K.NewWord, word: '外观', example: say(['这', '辆', '车', '的', '外观', '很', '漂亮', '。'], 'This car looks beautiful.', 'Tampilan luar mobil ini indah.') },
        { kind: K.NewWord, word: '外形', example: say(['这个', '杯子', '的', '外形', '像', '一', '朵', '花', '。'], 'This cup is shaped like a flower.', 'Bentuk gelas ini seperti bunga.') },
        { kind: K.Listen, word: '外形', options: ['外形', '外国', '为了'] },
        { kind: K.Contrast, words: ['外观', '外形'], note: { en: '外观 is the whole look of something from outside: colour, style, finish: 外观漂亮. 外形 is only its outline or shape: 外形像一朵花.', id: '外观 adalah keseluruhan tampilan luar: warna, gaya, hasil akhir: 外观漂亮. 外形 hanya garis luar atau bentuknya: 外形像一朵花.' }, sentence: say(['这个', '手机', '的', '外观', '很', '漂亮', '。'], 'This phone looks really good.', 'Tampilan ponsel ini sangat bagus.') },
        { kind: K.Build, sentence: say(['这个', '洗衣机', '的', '功能', '很', '实用', '。'], 'This washing machine\'s functions are very practical.', 'Fungsi mesin cuci ini sangat praktis.'), distractors: ['外形', '显示'] },
        { kind: K.Build, sentence: say(['屏幕', '上', '会', '显示', '时间', '。'], 'The time will show on the screen.', 'Waktu akan tampil di layar.'), distractors: ['用途', '应用'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '的', '新', '手机', '怎么样', '？'], 'How is your new phone?', 'Bagaimana ponsel barumu?'), options: [say(['屏幕', '很', '大', '，', '功能', '也', '很', '多', '。'], 'The screen is big and it has lots of functions.', 'Layarnya besar dan fungsinya banyak.'), say(['我', '昨天', '吃', '了', '很', '多', '。'], 'I ate a lot yesterday.', 'Kemarin aku makan banyak.'), say(['他', '是', '我', '的', '同事', '。'], 'He\'s my colleague.', 'Dia rekan kerjaku.')], answer: 0 },
        { kind: K.Match, words: ['功能', '用途', '屏幕', '设置'] },
      ],
    },
    {
      id: 'hsk5-u26-l3',
      title: { en: 'Plug in and get going', id: 'Colokkan dan mulai' },
      teaches: ['操作', '插', '电池', '电器', '家电', '接收', '升级', '更换', '代替', '工具', '组合'],
      exercises: [
        { kind: K.NewWord, word: '操作', example: say(['这', '台', '机器', '操作', '起来', '很', '简单', '。'], 'This machine is easy to operate.', 'Mesin ini mudah dioperasikan.') },
        { kind: K.NewWord, word: '插', example: say(['请', '先', '把', '电', '插', '好', '。'], 'Please plug it in first.', 'Tolong colokkan listriknya dulu.') },
        { kind: K.NewWord, word: '电池', example: say(['手机', '的', '电池', '用', '了', '三', '年', '了', '。'], 'The phone\'s battery is three years old.', 'Baterai ponsel ini sudah dipakai tiga tahun.') },
        { kind: K.ChooseMeaning, word: '电池', options: ['电池', '电器', '工具'] },
        { kind: K.NewWord, word: '电器', example: say(['出门', '前', '要', '关', '上', '所有', '的', '电器', '。'], 'Switch off all electrical appliances before going out.', 'Matikan semua alat listrik sebelum keluar.') },
        { kind: K.NewWord, word: '家电', example: say(['搬家', '以后', '，', '我们', '买', '了', '很', '多', '家电', '。'], 'After moving, we bought lots of home appliances.', 'Setelah pindah, kami membeli banyak peralatan rumah tangga.') },
        { kind: K.Listen, word: '家电', options: ['家电', '加油', '价钱'] },
        { kind: K.NewWord, word: '接收', example: say(['手机', '可以', '接收', '洗衣机', '的', '消息', '。'], 'The phone can receive messages from the washing machine.', 'Ponsel bisa menerima pesan dari mesin cuci.') },
        { kind: K.NewWord, word: '升级', example: say(['手机', '需要', '升级', '了', '。'], 'The phone needs upgrading.', 'Ponsel ini perlu diperbarui.') },
        { kind: K.NewWord, word: '更换', example: say(['电池', '坏', '了', '，', '需要', '更换', '。'], 'The battery is broken and needs replacing.', 'Baterainya rusak, perlu diganti.') },
        { kind: K.NewWord, word: '代替', example: say(['机器', '不', '能', '完全', '代替', '人', '。'], 'Machines cannot fully replace people.', 'Mesin tidak bisa sepenuhnya menggantikan manusia.') },
        { kind: K.NewWord, word: '工具', example: say(['手机', '是', '我', '工作', '的', '工具', '。'], 'My phone is a tool for my work.', 'Ponsel adalah alat kerjaku.') },
        { kind: K.NewWord, word: '组合', example: say(['这', '两', '种', '颜色', '组合', '在', '一起', '很', '好看', '。'], 'These two colours look great together.', 'Kedua warna ini bagus jika digabungkan.') },
        { kind: K.Listen, word: '组合', options: ['组合', '足球', '主人'] },
        { kind: K.Contrast, words: ['更换', '代替'], note: { en: '更换 means to swap an old or broken part for a new one of the same kind: 更换电池. 代替 means one thing takes the place of a different thing: 机器代替人.', id: '更换 berarti menukar bagian lama atau rusak dengan yang baru dari jenis sama: 更换电池. 代替 berarti satu hal menggantikan hal lain yang berbeda: 机器代替人.' }, sentence: say(['我', '去', '商店', '更换', '了', '手机', '电池', '。'], 'I went to the shop to replace my phone battery.', 'Aku ke toko untuk mengganti baterai ponsel.') },
        { kind: K.Build, sentence: say(['这', '台', '家电', '操作', '起来', '很', '方便', '。'], 'This appliance is easy to operate.', 'Alat rumah tangga ini mudah dioperasikan.'), distractors: ['插', '组合'] },
        { kind: K.Build, sentence: say(['电池', '坏', '了', '，', '要', '更换', '一', '个', '新', '的', '。'], 'The battery is dead; it needs a new one.', 'Baterainya rusak, harus diganti yang baru.'), distractors: ['接收', '工具'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['洗衣机', '怎么', '不', '动', '了', '？'], 'Why has the washing machine stopped?', 'Kenapa mesin cucinya berhenti?'), options: [say(['我', '很', '喜欢', '这', '件', '衣服', '。'], 'I really like this top.', 'Aku sangat suka baju ini.'), say(['你', '看', '看', '电', '插', '好', '了', '没有', '。'], 'Check whether it is plugged in.', 'Coba lihat sudah dicolokkan atau belum.'), say(['我', '明天', '要', '出差', '。'], 'I\'m going on a business trip tomorrow.', 'Besok aku dinas ke luar kota.')], answer: 1 },
        { kind: K.Match, words: ['电池', '家电', '升级', '代替'] },
      ],
    },
    {
      id: 'hsk5-u26-l4',
      title: { en: 'Tested and reliable', id: 'Teruji dan andal' },
      teaches: ['测试', '试用', '可靠', '毛病', '改进', '采用', '依据', '包括', '包含', '适用', '原', '玻璃', '软', '硬'],
      exercises: [
        { kind: K.NewWord, word: '测试', example: say(['新', '产品', '要', '经过', '很', '多', '测试', '。'], 'New products go through many tests.', 'Produk baru harus melewati banyak uji.') },
        { kind: K.NewWord, word: '试用', example: say(['你', '可以', '先', '试用', '一', '个', '星期', '。'], 'You can try it for a week first.', 'Kamu bisa mencoba pakai seminggu dulu.') },
        { kind: K.NewWord, word: '可靠', example: say(['这', '家', '公司', '的', '产品', '很', '可靠', '。'], 'This company\'s products are very reliable.', 'Produk perusahaan ini sangat andal.') },
        { kind: K.ChooseMeaning, word: '可靠', options: ['可靠', '适用', '实用'] },
        { kind: K.NewWord, word: '毛病', example: say(['我', '的', '电脑', '出', '了', '毛病', '。'], 'My computer has developed a fault.', 'Komputerku rusak.'), collocations: [say(['出', '毛病'], 'to break down', 'rusak')] },
        { kind: K.NewWord, word: '改进', example: say(['我们', '会', '继续', '改进', '产品', '。'], 'We will keep improving the product.', 'Kami akan terus menyempurnakan produk.') },
        { kind: K.NewWord, word: '采用', example: say(['这个', '手机', '采用', '了', '新', '的', '屏幕', '。'], 'This phone uses a new screen.', 'Ponsel ini memakai layar baru.') },
        { kind: K.Listen, word: '采用', options: ['采用', '菜单', '才'] },
        { kind: K.NewWord, word: '依据', example: say(['我们', '依据', '顾客', '的', '意见', '改进', '了', '产品', '。'], 'We improved the product based on user feedback.', 'Kami menyempurnakan produk berdasarkan masukan pengguna.') },
        { kind: K.NewWord, word: '包括', example: say(['价格', '包括', '电池', '。'], 'The price includes the battery.', 'Harganya termasuk baterai.') },
        { kind: K.NewWord, word: '包含', example: say(['这个', '句子', '包含', '了', '两', '个', '意思', '。'], 'This sentence contains two meanings.', 'Kalimat ini mengandung dua makna.') },
        { kind: K.NewWord, word: '适用', example: say(['这个', '办法', '对', '小', '公司', '也', '适用', '。'], 'This method works for small companies too.', 'Cara ini juga berlaku untuk perusahaan kecil.') },
        { kind: K.NewWord, word: '原', example: say(['新', '产品', '比', '原来', '的', '轻', '多', '了', '。'], 'The new product is much lighter than the original.', 'Produk baru jauh lebih ringan daripada yang semula.') },
        { kind: K.NewWord, word: '玻璃', example: say(['小心', '，', '桌子', '是', '玻璃', '的', '。'], 'Careful, the table is glass.', 'Hati-hati, mejanya dari kaca.') },
        { kind: K.NewWord, word: '软', example: say(['这个', '椅子', '坐', '起来', '很', '软', '。'], 'This chair is soft to sit on.', 'Kursi ini empuk diduduki.') },
        { kind: K.NewWord, word: '硬', example: say(['这', '块', '面包', '太', '硬', '了', '。'], 'This bread is too hard.', 'Roti ini terlalu keras.') },
        { kind: K.Listen, word: '硬', options: ['硬', '赢', '应该'] },
        { kind: K.Contrast, words: ['包括', '包含'], note: { en: '包括 lists the parts that are included, often followed by several items: 价格包括电池和充电器. 包含 means something is contained inside, often abstract: 这句话包含两个意思.', id: '包括 menyebut bagian yang termasuk, sering diikuti beberapa hal: 价格包括电池. 包含 berarti sesuatu terkandung di dalamnya, sering abstrak: 这句话包含两个意思.' }, sentence: say(['洗衣机', '的', '功能', '包括', '快', '洗', '和', '大', '件', '洗', '。'], 'The machine\'s functions include quick wash and large items.', 'Fungsi mesin cuci termasuk cuci cepat dan cuci barang besar.') },
        { kind: K.Build, sentence: say(['产品', '发布', '前', '要', '做', '很', '多', '测试', '。'], 'Lots of tests are done before a product is launched.', 'Banyak uji dilakukan sebelum produk dirilis.'), distractors: ['软', '硬'] },
        { kind: K.Build, sentence: say(['这个', '新', '产品', '采用', '了', '玻璃', '屏幕', '。'], 'This new product has a glass screen.', 'Produk baru ini memakai layar kaca.'), distractors: ['包含', '原'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['这个', '洗衣机', '可靠', '吗', '？'], 'Is this washing machine reliable?', 'Apakah mesin cuci ini andal?'), options: [say(['很', '可靠', '，', '我们', '测试', '了', '一', '年', '多', '。'], 'Very. We tested it for over a year.', 'Sangat andal, kami mengujinya lebih dari setahun.'), say(['它', '在', '二', '楼', '。'], 'It\'s on the first floor.', 'Ada di lantai dua.'), say(['我', '不', '太', '喜欢', '洗', '衣服', '。'], 'I don\'t really like doing laundry.', 'Aku tidak terlalu suka mencuci baju.')], answer: 0 },
        { kind: K.Match, words: ['测试', '毛病', '改进', '玻璃'] },
      ],
    },
    {
      id: 'hsk5-u26-l5',
      title: { en: 'Reading: the washing machine manual', id: 'Membaca: buku panduan mesin cuci' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: MANUAL },
        { kind: K.Grammar, card: { title: { en: '〔五级 356〕 依据: according to, based on', id: '〔五级 356〕 依据: berdasarkan' }, pattern: '依据 + 名词（需要 / 意见 / 规定 / 数字）+ 动词', rule: { en: '依据 introduces the basis on which something is done: 依据顾客的意见改进产品 "improve the product based on users’ opinions". It is formal and common in manuals, news and rules; in speech people often say 根据.', id: '依据 membuka dasar dilakukannya sesuatu: 依据顾客的意见改进产品 "menyempurnakan produk berdasarkan masukan pengguna". Bersifat formal dan sering dipakai di panduan, berita dan aturan; dalam percakapan orang sering memakai 根据.' }, examples: [say(['这个', '产品', '是', '依据', '印度尼西亚', '家庭', '的', '需要', '研发', '的', '。'], 'This product was developed based on the needs of Indonesian households.', 'Produk ini dikembangkan berdasarkan kebutuhan keluarga Indonesia.'), say(['我们', '依据', '顾客', '的', '意见', '改进', '了', '产品', '。'], 'We improved the product based on user feedback.', 'Kami menyempurnakan produk berdasarkan masukan pengguna.'), say(['请', '依据', '说明书', '操作', '。'], 'Please operate it according to the manual.', 'Silakan operasikan sesuai buku panduan.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 366〕 从……来看: judging from …', id: '〔五级 366〕 从……来看: dilihat dari …' }, pattern: '从 + 角度 / 事实 + 来看，……', rule: { en: '从……来看 gives the angle or evidence you are judging from, and the sentence after it gives your judgement: 从顾客的意见来看 "judging from users’ feedback".', id: '从……来看 menyebut sudut pandang atau bukti yang dipakai untuk menilai, dan kalimat sesudahnya berisi penilaian: 从顾客的意见来看 "dilihat dari masukan pengguna".' }, examples: [say(['从', '顾客', '的', '意见', '来', '看', '，', '大家', '最', '喜欢', '它', '的', '大小', '和', '声音', '。'], 'Judging from users’ feedback, people like its size and quietness best.', 'Dilihat dari pendapat pengguna, yang paling disukai adalah ukuran dan suaranya.'), say(['从', '价格', '来', '看', '，', '这个', '手机', '很', '实用', '。'], 'In terms of price, this phone is good value.', 'Dilihat dari harganya, ponsel ini sangat praktis.')] } },
        { kind: K.ReadPassage, passage: MANUAL, question: { prompt: say(['这个', '洗衣机', '特别', '适合', '什么', '地方', '？'], 'Where is this washing machine especially suitable?', 'Mesin cuci ini sangat cocok untuk tempat seperti apa?'), options: [say(['大', '公司'], 'Big companies', 'Perusahaan besar'), say(['小', '房子'], 'Small homes', 'Rumah kecil'), say(['学校'], 'Schools', 'Sekolah'), say(['医院'], 'Hospitals', 'Rumah sakit')], answer: 1 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: MANUAL, question: { prompt: say(['使用', '前', '要', '先', '做', '什么', '？'], 'What should you do before use?', 'Apa yang harus dilakukan sebelum dipakai?'), options: [say(['把', '电', '插', '好', '，', '设置', '时间'], 'Plug it in and set the time', 'Colokkan listrik dan atur waktu'), say(['给', '公司', '打电话'], 'Phone the company', 'Telepon perusahaan'), say(['打开', '看', '看', '里面'], 'Open it to look inside', 'Buka dan lihat bagian dalam'), say(['先', '升级'], 'Upgrade it first', 'Perbarui dulu')], answer: 0 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: MANUAL, question: { prompt: say(['新', '洗衣机', '跟', '原来', '的', '产品', '比', '，', '有', '什么', '不同', '？'], 'How does the new machine differ from the original product?', 'Apa bedanya mesin cuci baru dengan produk semula?'), options: [say(['更', '大'], 'It is bigger', 'Lebih besar'), say(['更', '贵'], 'It is pricier', 'Lebih mahal'), say(['没有', '屏幕'], 'It has no screen', 'Tidak punya layar'), say(['声音', '小', '很', '多'], 'It is much quieter', 'Jauh lebih senyap')], answer: 3 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: MANUAL, question: { prompt: say(['洗衣机', '出', '了', '毛病', '，', '应该', '怎么办', '？'], 'What should you do if the machine develops a fault?', 'Apa yang harus dilakukan jika mesin cuci rusak?'), options: [say(['自己', '打开', '修理'], 'Open it and repair it yourself', 'Buka dan perbaiki sendiri'), say(['换', '一', '个', '新', '的'], 'Swap it for a new one', 'Tukar dengan yang baru'), say(['联系', '服务', '人员'], 'Contact the service staff', 'Hubungi petugas layanan'), say(['不用', '管', '它'], 'Leave it', 'Biarkan saja')], answer: 2 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['这个', '产品', '是', '依据', '印度尼西亚', '家庭', '的', '需要', '研发', '的', '。'], 'This product was developed based on the needs of Indonesian households.', 'Produk ini dikembangkan berdasarkan kebutuhan keluarga Indonesia.'), say(['洗', '好', '以后', '，', '洗衣机', '会', '自动', '停', '下来', '。'], 'When it has finished, the machine stops by itself.', 'Setelah selesai, mesin cuci berhenti otomatis.')], gaps: [{ line: 0, index: 3, options: ['依据', '包括', '采用', '代替'] }, { line: 0, index: 8, options: ['研发', '接收', '插', '试用'] }, { line: 1, index: 6, options: ['自动', '可靠', '实用', '全新'] }, { line: 1, index: 4, options: ['洗衣机', '屏幕', '电池', '玻璃'] }] },
      ],
    },
    {
      id: 'hsk5-u26-l6',
      title: { en: 'Listening: Mum\'s new phone', id: 'Mendengar: ponsel baru Ibu' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: PHONE, question: { prompt: say(['妈妈', '的', '屏幕', '上', '显示', '的', '是', '什么', '？'], 'What is shown on Mum\'s screen?', 'Apa yang muncul di layar Ibu?'), options: [say(['问', '要不', '要', '升级'], 'Whether to upgrade', 'Pertanyaan apakah mau diperbarui'), say(['电池', '没有', '电', '了'], 'The battery is flat', 'Baterainya habis'), say(['有', '人', '打电话'], 'Someone is calling', 'Ada telepon masuk'), say(['时间', '不', '对'], 'The time is wrong', 'Waktunya salah')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: PHONE, question: { prompt: say(['字', '太', '小', '怎么办', '？'], 'What can you do if the text is too small?', 'Bagaimana kalau hurufnya terlalu kecil?'), options: [say(['换', '一', '个', '手机'], 'Get another phone', 'Ganti ponsel'), say(['在', '设置', '里', '改', '大'], 'Make it bigger in settings', 'Perbesar di pengaturan'), say(['给', '商店', '打电话'], 'Call the shop', 'Telepon toko'), say(['不用', '手机', '了'], 'Stop using the phone', 'Berhenti memakai ponsel')], answer: 1 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: PHONE, question: { prompt: say(['丽娜', '说', '旧', '手机', '可以', '怎么办', '？'], 'What does Rina suggest Mum do with the old phone?', 'Apa saran Rina untuk ponsel lama Ibu?'), options: [say(['扔', '了'], 'Throw it away', 'Dibuang'), say(['送', '给', '弟弟'], 'Give it to her brother', 'Diberikan ke adik'), say(['自己', '修理'], 'Repair it herself', 'Diperbaiki sendiri'), say(['拿', '到', '商店', '更换'], 'Trade it in at the shop', 'Ditukar di toko')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['海天', '公司', '依据', '顾客', '的', '需要', '研发', '了', '一', '种', '新', '洗衣机', '。'], 'Haitian developed a new washing machine based on users’ needs.', 'Haitian mengembangkan mesin cuci baru berdasarkan kebutuhan pengguna.'), say(['他们', '做', '了', '一', '年', '多', '的', '测试', '。'], 'They tested it for over a year.', 'Mereka mengujinya lebih dari setahun.'), say(['公司', '发布', '了', '这个', '全新', '的', '产品', '。'], 'The company launched the brand-new product.', 'Perusahaan merilis produk serba baru itu.'), say(['顾客', '们', '开始', '试用', '。'], 'Users began trying it out.', 'Para pengguna mulai mencobanya.'), say(['公司', '依据', '顾客', '的', '意见', '继续', '改进', '。'], 'The company kept improving it based on users\' feedback.', 'Perusahaan terus menyempurnakannya berdasarkan masukan pengguna.')], hint: { en: 'Put the life of the product in order.', id: 'Urutkan perjalanan produk itu.' } },
        { kind: K.Speak, sentence: say(['有', '什么', '不', '会', '操作', '的', '，', '什么', '时候', '都', '可以', '给', '我', '打电话', '。'], 'If there\'s anything you can\'t work, call me any time.', 'Kalau ada yang tidak bisa dioperasikan, telepon aku kapan saja.') },
      ],
    },
    {
      id: 'hsk5-u26-l7',
      title: { en: 'Writing: a product I use every day', id: 'Menulis: produk yang kupakai setiap hari' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['我', '最', '常用', '的', '电器', '是', '一', '个', '用', '电', '做饭', '的', '小', '锅', '。'], 'The appliance I use most is a small rice cooker.', 'Alat listrik yang paling sering kupakai adalah penanak nasi kecil.'), say(['它', '的', '外形', '很', '简单', '，', '颜色', '是', '白色', '的', '。'], 'Its shape is simple and it is white.', 'Bentuknya sederhana dan warnanya putih.'), say(['它', '的', '功能', '包括', '做饭', '和', '做', '汤', '。'], 'Its functions include cooking rice and making soup.', 'Fungsinya termasuk memasak nasi dan membuat sup.'), say(['操作', '起来', '非常', '方便', '，', '设置', '好', '时间', '就', '可以', '了', '。'], 'It is very easy to use; you just set the time.', 'Sangat mudah dipakai, cukup atur waktunya.'), say(['用', '了', '三', '年', '，', '它', '从来', '没有', '出', '过_guo', '毛病', '。'], 'In three years it has never broken down.', 'Sudah tiga tahun dipakai, tidak pernah rusak.'), say(['从', '我', '的', '经验', '来', '看', '，', '它', '是', '一', '个', '很', '可靠', '的', '产品', '。'], 'From my experience, it is a very reliable product.', 'Dari pengalamanku, ini produk yang sangat andal.')], removed: [2, 4], extra: [say(['北京', '的', '胡同', '里', '开', '了', '很', '多', '酒吧', '。'], 'Many bars have opened in Beijing\'s hutongs.', 'Banyak bar dibuka di hutong Beijing.')] },
        { kind: K.Retell, passage: OLDPHONE, keywords: ['毛病', '更换', '电池', '新型', '功能'] },
        { kind: K.Compose, word: '依据', model: say(['我们', '依据', '大家', '的', '意见', '改进', '了', '计划', '。'], 'We improved the plan based on everyone\'s views.', 'Kami menyempurnakan rencana berdasarkan pendapat semua orang.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Introduce a product you use every day, as if writing a short guide: what it looks like, what it can do, how to use it and what to watch out for. Write at least 100 characters.', id: 'Perkenalkan produk yang kamu pakai setiap hari seperti menulis panduan singkat: bentuknya, fungsinya, cara memakainya dan apa yang perlu diperhatikan. Tulis minimal 100 karakter.' }, minChars: 100, targets: ['功能', '操作', '可靠'], checklist: [{ en: 'I described how it looks (外观, 外形…).', id: 'Aku menjelaskan tampilannya (外观, 外形…).' }, { en: 'I listed its functions with 包括.', id: 'Aku menyebut fungsinya dengan 包括.' }, { en: 'I explained how to use it.', id: 'Aku menjelaskan cara memakainya.' }, { en: 'I gave my judgement with 从……来看.', id: 'Aku memberi penilaian dengan 从……来看.' }], model: [say(['我', '想', '介绍', '一下', '我', '的', '手机', '。'], 'I would like to introduce my phone.', 'Aku ingin memperkenalkan ponselku.'), say(['它', '的', '外观', '很', '简单', '，', '屏幕', '很', '大', '，', '是', '玻璃', '的', '。'], 'It looks simple, with a big glass screen.', 'Tampilannya sederhana, layarnya besar dan dari kaca.'), say(['手机', '的', '功能', '包括', '打电话', '、', '拍照', '、', '看', '地图', '和', '学', '中文', '。'], 'Its functions include calls, photos, maps and learning Chinese.', 'Fungsinya termasuk menelepon, memotret, melihat peta dan belajar bahasa Mandarin.'), say(['操作', '也', '不', '难', '，', '在', '设置', '里', '可以', '把', '字', '改', '大', '，', '老人', '也', '会', '用', '。'], 'It is not hard to use; you can make the text bigger in settings, so older people can use it too.', 'Pengoperasiannya tidak sulit; huruf bisa diperbesar di pengaturan, orang tua pun bisa memakainya.'), say(['要', '注意', '的', '是', '，', '电池', '用', '了', '很', '久', '以后', '要', '更换', '，', '不要', '自己', '打开', '手机', '。'], 'Note that after long use the battery needs replacing, and do not open the phone yourself.', 'Perlu diperhatikan, baterai harus diganti setelah lama dipakai, dan jangan membuka ponsel sendiri.'), say(['从', '我', '用', '了', '两', '年', '的', '情况', '来', '看', '，', '它', '是', '一', '个', '很', '可靠', '的', '工具', '。'], 'Judging from two years of use, it is a very reliable tool.', 'Dilihat dari pemakaian dua tahun, ponsel ini alat yang sangat andal.')] },
      ],
    },
    {
      id: 'hsk5-u26-l8',
      title: { en: 'Review: new products', id: 'Ulasan: produk baru' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '毛病', options: ['毛病', '功能', '设备'] },
        { kind: K.Listen, word: '电器', options: ['电器', '电梯', '电影'] },
        { kind: K.Collocate, pairs: [['发布', '产品'], ['更换', '电池'], ['设置', '时间'], ['出', '毛病']] },
        { kind: K.Contrast, words: ['包括', '包含'], note: { en: '包括 lists the parts that are included, often followed by several items: 价格包括电池和充电器. 包含 means something is contained inside, often abstract: 这句话包含两个意思.', id: '包括 menyebut bagian yang termasuk, sering diikuti beberapa hal: 价格包括电池. 包含 berarti sesuatu terkandung di dalamnya, sering abstrak: 这句话包含两个意思.' }, sentence: say(['这个', '故事', '包含', '了', '很', '多', '知识', '。'], 'This story contains a lot of knowledge.', 'Cerita ini mengandung banyak pengetahuan.') },
        { kind: K.Compose, word: '代替', model: say(['机器', '不', '能', '完全', '代替', '老师', '。'], 'Machines cannot fully replace teachers.', 'Mesin tidak bisa sepenuhnya menggantikan guru.'), minChars: 8 },
        { kind: K.Build, sentence: say(['从', '价格', '来', '看', '，', '这个', '产品', '很', '实用', '。'], 'In terms of price, this product is good value.', 'Dilihat dari harganya, produk ini sangat praktis.'), distractors: ['软', '硬'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '的', '手机', '怎么', '了', '？'], 'What\'s wrong with your phone?', 'Ponselmu kenapa?'), options: [say(['它', '在', '桌子', '上', '。'], 'It\'s on the table.', 'Ada di meja.'), say(['我', '很', '喜欢', '它', '的', '颜色', '。'], 'I love its colour.', 'Aku suka warnanya.'), say(['出', '毛病', '了', '，', '屏幕', '不', '亮', '。'], 'It\'s broken. The screen won\'t light up.', 'Rusak, layarnya tidak menyala.')], answer: 2 },
        { kind: K.Match, words: ['外观', '显示', '接收', '组合'] },
        { kind: K.Listen, word: '制造', options: ['制造', '自己', '知道'] },
        { kind: K.Match, words: ['玻璃', '电池', '工具', '机器'] },
      ],
    },
  ],
};
