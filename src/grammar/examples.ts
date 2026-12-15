import type { Sentence, Token } from '../content/types';

/** say builds one example sentence of the grammar book. */
const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * SYLLABUS_EXAMPLES are the grammar book's examples, keyed by 2025 syllabus number, covering every item the syllabus
 * lists for a point (吗, 呢, 吧, 了 for 26) with no word above the point's level. HSK 1–4 sentences are original, written
 * to show each item's form; HSK 5–6 sentences come from the course's grammar cards and texts, picked per item.
 * None copies the syllabus's own examples.
 * Rules: docs/content-rules/grammar.md.
 */
export const SYLLABUS_EXAMPLES: Readonly<Record<number, readonly Sentence[]>> = {
  1: [
    say(['小', '王', '，', '你', '今天', '去', '学校', '吗', '？'], 'Xiao Wang, are you going to school today?', 'Xiao Wang, hari ini kamu ke sekolah?'),
    say(['我', '住', '在', '第', '三', '个', '房间', '。'], 'I live in the third room.', 'Aku tinggal di kamar ketiga.'),
  ],
  2: [
    say(['同学', '们', '，', '大家', '好', '！'], 'Hello, everyone!', 'Halo, teman-teman semua!'),
    say(['医院', '外边', '有', '很', '多', '出租车', '。'], 'There are lots of taxis outside the hospital.', 'Di luar rumah sakit ada banyak taksi.'),
  ],
  3: [
    say(['桌子', '上', '有', '一', '个', '杯子', '。'], 'There is a cup on the table.', 'Ada sebuah cangkir di atas meja.'),
    say(['猫', '在', '椅子', '下', '。'], 'The cat is under the chair.', 'Kucingnya di bawah kursi.'),
    say(['饭店', '里', '人', '很', '多', '。'], 'There are lots of people in the restaurant.', 'Di dalam restoran banyak orang.'),
    say(['他', '家', '前', '边', '是', '一', '个', '大', '超市', '。'], 'In front of his home there is a big supermarket.', 'Di depan rumahnya ada supermarket besar.'),
    say(['饭店', '外边', '有', '很', '多', '人', '。'], 'There are lots of people outside the restaurant.', 'Di luar restoran banyak orang.'),
    say(['学校', '后', '边', '是', '医院', '。'], 'Behind the school is a hospital.', 'Di belakang sekolah ada rumah sakit.'),
  ],
  4: [
    say(['我', '妹妹', '会', '写', '汉字', '。'], 'My younger sister can write Chinese characters.', 'Adik perempuanku bisa menulis aksara Mandarin.'),
    say(['我', '今天', '生病', '了', '，', '不', '能', '去', '上课', '。'], 'I\'m ill today, so I can\'t go to class.', 'Hari ini aku sakit, jadi tidak bisa masuk kelas.'),
  ],
  5: [
    say(['我', '想', '喝', '一', '杯', '茶', '。'], 'I\'d like a cup of tea.', 'Aku ingin minum secangkir teh.'),
    say(['明天', '我', '要', '去', '书店', '买', '书', '。'], 'Tomorrow I\'m going to the bookshop to buy books.', 'Besok aku mau ke toko buku membeli buku.'),
  ],
  6: [
    say(['我', '可以', '看', '看', '你', '的', '手机', '吗', '？'], 'May I have a look at your phone?', 'Boleh aku lihat ponselmu?'),
    say(['上课', '不', '可以', '吃', '东西', '。'], 'You may not eat in class.', 'Tidak boleh makan di kelas.'),
  ],
  7: [
    say(['我们', '上', '了', '两', '个', '小时', '的', '课', '。'], 'We had two hours of class.', 'Kami belajar di kelas selama dua jam.'),
    say(['下', '了', '课', '，', '我们', '去', '吃', '午饭', '。'], 'After class, let\'s go and have lunch.', 'Setelah kelas, ayo kita makan siang.'),
    say(['她', '生病', '了', '，', '今天', '去', '医院', '看病', '。'], 'She\'s ill, so today she\'s going to the hospital to see a doctor.', 'Dia sakit, jadi hari ini dia ke rumah sakit berobat.'),
    say(['上课', '的', '时候', '不要', '说话', '。'], 'Don\'t talk in class.', 'Jangan berbicara waktu pelajaran.'),
    say(['我', '晚上', '十', '点', '睡觉', '。'], 'I go to bed at ten at night.', 'Aku tidur jam sepuluh malam.'),
    say(['爸爸', '今天', '上', '了', '八', '个', '小时', '的', '班', '，', '六', '点', '下班', '。'], 'Dad worked eight hours today and finished at six.', 'Hari ini Ayah bekerja delapan jam, pulang jam enam.'),
  ],
  8: [
    say(['你', '女儿', '多大', '？'], 'How old is your daughter?', 'Putrimu umur berapa?'),
    say(['这个', '苹果', '多少', '钱', '？'], 'How much is this apple?', 'Apel ini berapa harganya?'),
    say(['你', '家', '有', '几', '个', '人', '？'], 'How many people are there in your family?', 'Keluargamu ada berapa orang?'),
    say(['你', '是', '哪', '国', '人', '？'], 'Which country are you from?', 'Kamu orang mana?'),
    say(['你', '住', '在', '哪儿', '？'], 'Where do you live?', 'Kamu tinggal di mana?'),
    say(['她', '在', '哪里', '工作', '？'], 'Where does she work?', 'Dia bekerja di mana?'),
    say(['哪些', '是', '你', '的', '书', '？'], 'Which ones are your books?', 'Yang mana buku-bukumu?'),
    say(['你', '想', '吃', '什么', '？'], 'What would you like to eat?', 'Kamu mau makan apa?'),
    say(['那个', '先生', '是', '谁', '？'], 'Who is that gentleman?', 'Bapak itu siapa?'),
    say(['你', '怎么', '去', '医院', '？'], 'How are you getting to the hospital?', 'Kamu ke rumah sakit naik apa?'),
    say(['你', '的', '新', '房间', '怎么样', '？'], 'How is your new room?', 'Bagaimana kamar barumu?'),
  ],
  9: [
    say(['您', '好', '，', '我', '是', '你们', '的', '老师', '。'], 'Hello, I\'m your teacher.', 'Halo, saya guru kalian.'),
    say(['她们', '都', '是', '我', '的', '同学', '。'], 'They are all my classmates.', 'Mereka semua teman sekelasku.'),
    say(['我', '家', '有', '一', '只', '猫', '，', '它', '很', '爱', '睡觉', '。'], 'We have a cat at home; it loves sleeping.', 'Di rumah ada seekor kucing; dia suka sekali tidur.'),
    say(['大家', '好', '，', '我', '叫', '丽娜', '。'], 'Hello, everyone, my name is Rina.', 'Halo semua, namaku Rina.'),
    say(['他们', '是', '我', '的', '朋友', '，', '我们', '都', '学', '汉语', '。'], 'They are my friends; we all study Chinese.', 'Mereka temanku, kami semua belajar bahasa Mandarin.'),
    say(['我', '有', '两', '只', '猫', '，', '它们', '都', '很', '小', '。'], 'I have two cats; they are both small.', 'Aku punya dua ekor kucing, keduanya masih kecil.'),
    say(['他', '是', '我', '的', '老师', '。'], 'He is my teacher.', 'Dia guruku.'),
  ],
  10: [
    say(['这', '是', '我', '的', '手机', '。'], 'This is my phone.', 'Ini ponselku.'),
    say(['那个', '人', '是', '我', '哥哥', '。'], 'That person is my older brother.', 'Orang itu kakak laki-lakiku.'),
    say(['这儿', '的', '菜', '很', '好吃', '。'], 'The food here is delicious.', 'Makanan di sini enak.'),
    say(['那里', '有', '一', '个', '商店', '。'], 'There is a shop over there.', 'Di sana ada sebuah toko.'),
    say(['这些', '水果', '都', '很', '便宜', '。'], 'This fruit is all very cheap.', 'Buah-buah ini semuanya murah.'),
    say(['有的', '同学', '喜欢', '喝', '茶', '，', '有的', '同学', '喜欢', '喝', '牛奶', '。'], 'Some classmates like tea, some like milk.', 'Ada teman yang suka minum teh, ada yang suka minum susu.'),
    say(['有些', '字', '我', '不', '会', '写', '。'], 'There are some characters I can\'t write.', 'Ada beberapa aksara yang tidak bisa kutulis.'),
    say(['这个', '是', '我', '的', '，', '那些', '是', '你', '的', '。'], 'This one is mine; those are yours.', 'Yang ini punyaku, yang itu punyamu.'),
    say(['这里', '是', '学校', '，', '那儿', '是', '医院', '。'], 'Here is the school; over there is the hospital.', 'Di sini sekolah, di sana rumah sakit.'),
  ],
  11: [
    say(['一', '百', '零', '八'], 'One hundred and eight', 'Seratus delapan'),
    say(['两', '千', '五', '百'], 'Two thousand five hundred', 'Dua ribu lima ratus'),
    say(['我', '有', '两', '个', '姐姐', '。'], 'I have two older sisters.', 'Aku punya dua kakak perempuan.'),
    say(['我', '学', '了', '半', '个', '小时', '汉语', '。'], 'I studied Chinese for half an hour.', 'Aku belajar bahasa Mandarin setengah jam.'),
    say(['一', '，', '二', '，', '三', '，', '四', '，', '五', '，', '六', '，', '七', '，', '八', '，', '九', '，', '十'], 'One, two, three … ten', 'Satu, dua, tiga … sepuluh'),
  ],
  12: [
    say(['我', '买', '了', '三', '本', '书', '。'], 'I bought three books.', 'Aku membeli tiga buku.'),
    say(['这', '家', '饭店', '的', '菜', '很', '好吃', '。'], 'This restaurant\'s food is delicious.', 'Makanan di restoran ini enak.'),
    say(['我', '家', '有', '四', '口', '人', '。'], 'There are four people in my family.', 'Keluargaku ada empat orang.'),
    say(['这', '件', '衣服', '二', '百', '元', '。'], 'This piece of clothing is 200 yuan.', 'Baju ini harganya dua ratus yuan.'),
    say(['那', '只', '狗', '很', '大', '。'], 'That dog is very big.', 'Anjing itu besar sekali.'),
    say(['我', '买', '了', '两', '个', '包子', '，', '四', '块', '钱', '。'], 'I bought two steamed buns for four kuai.', 'Aku membeli dua bakpao, empat kuai.'),
  ],
  13: [
    say(['我', '想', '喝', '一', '杯', '牛奶', '。'], 'I\'d like a glass of milk.', 'Aku mau segelas susu.'),
    say(['请', '给', '我', '两', '杯', '茶', '。'], 'Two cups of tea, please.', 'Tolong beri saya dua cangkir teh.'),
  ],
  14: [
    say(['今天', '是', '几', '月', '几', '号', '？'], 'What\'s the date today?', 'Hari ini tanggal berapa?'),
    say(['我', '女儿', '今年', '五', '岁', '。'], 'My daughter is five this year.', 'Putriku tahun ini berumur lima tahun.'),
    say(['现在', '三', '点', '十', '分', '。'], 'It\'s ten past three now.', 'Sekarang jam tiga lewat sepuluh.'),
    say(['我', '在', '中国', '住', '了', '两', '年', '。'], 'I lived in China for two years.', 'Aku tinggal di China dua tahun.'),
    say(['我', '一', '天', '喝', '四', '杯', '水', '。'], 'I drink four glasses of water a day.', 'Sehari aku minum empat gelas air.'),
    say(['今天', '是', '十', '二', '月', '十', '五', '日', '。'], 'Today is 15 December.', 'Hari ini tanggal lima belas Desember.'),
  ],
  15: [
    say(['我', '非常', '喜欢', '中国', '菜', '。'], 'I really like Chinese food.', 'Aku sangat suka masakan China.'),
    say(['这个', '房间', '很', '大', '。'], 'This room is very big.', 'Kamar ini besar sekali.'),
    say(['你', '妹妹', '真', '漂亮', '！'], 'Your younger sister is really pretty!', 'Adik perempuanmu cantik sekali!'),
    say(['这', '件', '衣服', '太', '贵', '了', '！'], 'This piece of clothing is too expensive!', 'Baju ini terlalu mahal!'),
    say(['今天', '有点儿', '冷', '。'], 'It\'s a bit cold today.', 'Hari ini agak dingin.'),
  ],
  16: [
    say(['我们', '都', '是', '大学生', '。'], 'We are all university students.', 'Kami semua mahasiswa.'),
    say(['苹果', '和', '面包', '我', '都', '喜欢', '。'], 'I like both apples and bread.', 'Apel dan roti, aku suka keduanya.'),
  ],
  17: [
    say(['妈妈', '在', '做饭', '。'], 'Mum is cooking.', 'Ibu sedang memasak.'),
    say(['老师', '正在', '上课', '。'], 'The teacher is teaching a class right now.', 'Guru sedang mengajar di kelas.'),
  ],
  18: [
    say(['请', '你', '再', '说', '一下', '。'], 'Please say it again.', 'Tolong ulangi sekali lagi.'),
    say(['明天', '我', '想', '再', '来', '这儿', '吃', '饭', '。'], 'Tomorrow I\'d like to come here again to eat.', 'Besok aku ingin datang makan di sini lagi.'),
  ],
  19: [
    say(['他', '喜欢', '喝', '茶', '，', '我', '也', '喜欢', '喝', '茶', '。'], 'He likes tea, and I like tea too.', 'Dia suka minum teh, aku juga suka.'),
    say(['我', '买', '了', '苹果', '，', '还', '买', '了', '鸡蛋', '。'], 'I bought apples, and I also bought eggs.', 'Aku membeli apel, juga membeli telur.'),
  ],
  20: [
    say(['我', '不', '喝', '牛奶', '。'], 'I don\'t drink milk.', 'Aku tidak minum susu.'),
    say(['昨天', '我', '没有', '去', '学校', '。'], 'I didn\'t go to school yesterday.', 'Kemarin aku tidak ke sekolah.'),
    say(['我', '没有', '哥哥', '。'], 'I don\'t have an older brother.', 'Aku tidak punya kakak laki-laki.'),
    say(['上课', '不要', '打电话', '。'], 'Don\'t make phone calls in class.', 'Jangan menelepon di kelas.'),
  ],
  21: [
    say(['我', '在', '饭店', '吃', '午饭', '。'], 'I\'m having lunch at a restaurant.', 'Aku makan siang di restoran.'),
    say(['她', '在', '医院', '工作', '。'], 'She works at a hospital.', 'Dia bekerja di rumah sakit.'),
  ],
  22: [
    say(['我', '和', '朋友', '去', '看', '电影', '。'], 'I\'m going to see a film with a friend.', 'Aku menonton film dengan teman.'),
    say(['我', '对', '老师', '说', '谢谢', '。'], 'I say thank you to the teacher.', 'Aku berterima kasih kepada guru.'),
  ],
  23: [
    say(['爸爸', '和', '妈妈', '都', '是', '医生', '。'], 'Dad and Mum are both doctors.', 'Ayah dan Ibu sama-sama dokter.'),
    say(['我', '喜欢', '猫', '和', '狗', '。'], 'I like cats and dogs.', 'Aku suka kucing dan anjing.'),
  ],
  24: [
    say(['这', '是', '我', '的', '书', '。'], 'This is my book.', 'Ini bukuku.'),
    say(['他', '是', '我', '哥哥', '的', '朋友', '。'], 'He is my older brother\'s friend.', 'Dia teman kakak laki-lakiku.'),
  ],
  25: [
    say(['我', '吃', '了', '两', '个', '包子', '。'], 'I ate two steamed buns.', 'Aku makan dua bakpao.'),
    say(['昨天', '我', '买', '了', '一', '件', '衣服', '。'], 'Yesterday I bought a piece of clothing.', 'Kemarin aku membeli sepotong baju.'),
  ],
  26: [
    say(['我们', '去', '吃', '饭', '吧', '。'], 'Let\'s go and eat.', 'Ayo kita makan.'),
    say(['下雨', '了', '。'], 'It\'s started raining.', 'Hujan turun.'),
    say(['你', '是', '老师', '吗', '？'], 'Are you a teacher?', 'Kamu guru?'),
    say(['妈妈', '在', '睡觉', '呢', '。'], 'Mum is sleeping.', 'Ibu sedang tidur.'),
    say(['我', '是', '学生', '，', '你', '呢', '？'], 'I\'m a student, and you?', 'Aku pelajar, kalau kamu?'),
    say(['我', '的', '杯子', '呢', '？'], 'Where\'s my cup?', 'Cangkirku mana?'),
  ],
  27: [
    say(['喂', '，', '你好', '！', '请问', '你', '是', '谁', '？'], 'Hello? Excuse me, who is this?', 'Halo? Maaf, ini siapa?'),
    say(['喂', '，', '你', '在', '哪儿', '？'], 'Hello? Where are you?', 'Halo? Kamu di mana?'),
  ],
  28: [
    say(['爸爸', '妈妈'], 'Dad and Mum', 'Ayah dan Ibu'),
    say(['苹果', '和', '鸡蛋'], 'Apples and eggs', 'Apel dan telur'),
    say(['去', '不', '去'], 'Go or not', 'Pergi atau tidak'),
  ],
  29: [
    say(['新', '手机'], 'A new phone', 'Ponsel baru'),
    say(['我', '的', '老师'], 'My teacher', 'Guruku'),
    say(['非常', '好'], 'Very good', 'Sangat bagus'),
  ],
  30: [
    say(['喝', '牛奶'], 'Drink milk', 'Minum susu'),
    say(['看', '电影'], 'See a film', 'Menonton film'),
    say(['去', '医院'], 'Go to the hospital', 'Pergi ke rumah sakit'),
  ],
  31: [
    say(['我们', '工作'], 'We work', 'Kami bekerja'),
    say(['天气', '很', '冷'], 'The weather is cold', 'Cuacanya dingin'),
    say(['妈妈', '做饭'], 'Mum cooks', 'Ibu memasak'),
  ],
  32: [
    say(['三', '本'], 'Three (books)', 'Tiga (buah)'),
    say(['一', '杯'], 'One cup', 'Satu cangkir'),
    say(['两', '个'], 'Two', 'Dua (buah)'),
  ],
  33: [
    say(['我', '在', '饭店', '吃', '饭', '。'], 'I eat at a restaurant.', 'Aku makan di restoran.'),
    say(['我', '和', '妈妈', '说话', '。'], 'I talk with Mum.', 'Aku berbicara dengan Ibu.'),
    say(['他', '对', '我', '说', '汉语', '。'], 'He speaks Chinese to me.', 'Dia berbicara bahasa Mandarin kepadaku.'),
  ],
  34: [
    say(['桌子', '上'], 'On the table', 'Di atas meja'),
    say(['商店', '里'], 'In the shop', 'Di dalam toko'),
    say(['学校', '前', '边'], 'In front of the school', 'Di depan sekolah'),
  ],
  35: [
    say(['苹果', '很', '便宜', '。'], 'Apples are cheap.', 'Apel murah.'),
    say(['他', '是', '我', '的', '同学', '。'], 'He is my classmate.', 'Dia teman sekelasku.'),
    say(['我', '的', '手机', '在', '桌子', '上', '。'], 'My phone is on the table.', 'Ponselku di atas meja.'),
  ],
  36: [
    say(['今天', '星期', '五', '。'], 'Today is Friday.', 'Hari ini hari Jumat.'),
    say(['你', '的', '工作', '怎么样', '？'], 'How is your work?', 'Bagaimana pekerjaanmu?'),
    say(['我', '弟弟', '今年', '八', '岁', '。'], 'My younger brother is eight this year.', 'Adik laki-lakiku tahun ini delapan tahun.'),
    say(['这个', '包子', '两', '块', '。'], 'These buns are two kuai.', 'Bakpao ini dua kuai.'),
  ],
  37: [
    say(['我', '去', '书店', '。'], 'I\'m going to the bookshop.', 'Aku ke toko buku.'),
    say(['他们', '在', '打电话', '。'], 'They are on the phone.', 'Mereka sedang menelepon.'),
    say(['这个', '菜', '很', '好吃', '。'], 'This dish is delicious.', 'Masakan ini enak.'),
  ],
  38: [
    say(['我', '喜欢', '中国', '菜', '。'], 'I like Chinese food.', 'Aku suka masakan China.'),
    say(['我', '认识', '他', '。'], 'I know him.', 'Aku kenal dia.'),
    say(['她', '买', '了', '一些', '水果', '。'], 'She bought some fruit.', 'Dia membeli beberapa buah.'),
  ],
  39: [
    say(['这', '是', '中文', '书', '。'], 'This is a Chinese book.', 'Ini buku bahasa Mandarin.'),
    say(['我', '想', '买', '便宜', '的', '衣服', '。'], 'I want to buy cheap clothes.', 'Aku mau membeli baju yang murah.'),
    say(['我', '有', '两', '个', '好', '朋友', '。'], 'I have two good friends.', 'Aku punya dua sahabat.'),
  ],
  40: [
    say(['我们', '都', '很', '高兴', '。'], 'We are all happy.', 'Kami semua senang.'),
    say(['你', '多', '吃', '一点儿', '。'], 'Eat a bit more.', 'Makanlah lebih banyak.'),
    say(['你', '少', '喝', '一点儿', '。'], 'Drink a bit less.', 'Minumlah sedikit saja.'),
    say(['他', '也', '是', '学生', '。'], 'He is a student too.', 'Dia juga pelajar.'),
  ],
  41: [
    say(['你', '来', '看', '一下', '这个', '字', '。'], 'Come and look at this character.', 'Coba lihat aksara ini.'),
    say(['我', '想', '看', '一下', '你', '的', '书', '。'], 'I\'d like to have a look at your book.', 'Aku ingin melihat bukumu sebentar.'),
  ],
  42: [
    say(['我', '喝', '茶', '。'], 'I drink tea.', 'Aku minum teh.'),
    say(['他', '明天', '不', '上班', '。'], 'He isn\'t going to work tomorrow.', 'Besok dia tidak masuk kerja.'),
  ],
  43: [
    say(['今天', '很', '热', '。'], 'It\'s hot today.', 'Hari ini panas.'),
    say(['这儿', '的', '水果', '真', '便宜', '！'], 'The fruit here is really cheap!', 'Buah di sini murah sekali!'),
  ],
  44: [
    say(['明天', '星期', '六', '。'], 'Tomorrow is Saturday.', 'Besok hari Sabtu.'),
    say(['现在', '九', '点', '半', '。'], 'It\'s half past nine now.', 'Sekarang jam setengah sepuluh.'),
  ],
  45: [
    say(['下', '雪', '了', '。'], 'It\'s snowing.', 'Turun salju.'),
    say(['谢谢', '！'], 'Thanks!', 'Terima kasih!'),
    say(['对不起', '！'], 'Sorry!', 'Maaf!'),
  ],
  46: [
    say(['我', '是', '中国', '人', '。'], 'I am Chinese.', 'Aku orang China.'),
    say(['他', '今天', '不', '想', '去', '学校', '。'], 'He doesn\'t want to go to school today.', 'Hari ini dia tidak mau ke sekolah.'),
  ],
  47: [
    say(['你', '会', '开车', '吗', '？'], 'Can you drive?', 'Kamu bisa menyetir?'),
    say(['这', '是', '你', '的', '杯子', '吗', '？'], 'Is this your cup?', 'Ini cangkirmu?'),
  ],
  48: [
    say(['你', '叫', '什么', '名字', '？'], 'What\'s your name?', 'Siapa namamu?'),
    say(['你', '在', '哪儿', '工作', '？'], 'Where do you work?', 'Kamu bekerja di mana?'),
  ],
  49: [
    say(['你', '喝', '不', '喝', '茶', '？'], 'Do you drink tea or not?', 'Kamu minum teh atau tidak?'),
    say(['你', '吃', '没', '吃', '早饭', '？'], 'Have you had breakfast?', 'Kamu sudah sarapan belum?'),
    say(['你', '看', '电影', '了', '没有', '？'], 'Did you see the film?', 'Kamu sudah menonton filmnya belum?'),
    say(['这', '件', '衣服', '贵', '不', '贵', '？'], 'Is this piece of clothing expensive?', 'Baju ini mahal tidak?'),
  ],
  50: [
    say(['请', '坐', '！'], 'Please sit down!', 'Silakan duduk!'),
    say(['我们', '去', '吃', '饭', '吧', '！'], 'Let\'s go and eat!', 'Ayo kita makan!'),
    say(['不要', '在', '这儿', '睡觉', '！'], 'Don\'t sleep here!', 'Jangan tidur di sini!'),
  ],
  51: [
    say(['这个', '饺子', '真', '好吃', '！'], 'These dumplings are really tasty!', 'Pangsit ini enak sekali!'),
    say(['太', '好', '了', '！'], 'Great!', 'Bagus sekali!'),
  ],
  52: [
    say(['我', '妈妈', '是', '医生', '。'], 'My mum is a doctor.', 'Ibuku dokter.'),
    say(['这', '是', '我', '的', '女儿', '。'], 'This is my daughter.', 'Ini putriku.'),
  ],
  53: [
    say(['我', '有', '一', '个', '弟弟', '。'], 'I have a younger brother.', 'Aku punya seorang adik laki-laki.'),
    say(['我', '没有', '电脑', '。'], 'I don\'t have a computer.', 'Aku tidak punya komputer.'),
  ],
  54: [
    say(['学校', '前', '边', '是', '一', '家', '医院', '。'], 'In front of the school is a hospital.', 'Di depan sekolah ada rumah sakit.'),
    say(['书店', '后', '边', '是', '不', '是', '超市', '？'], 'Is it a supermarket behind the bookshop?', 'Di belakang toko buku itu supermarket, bukan?'),
  ],
  55: [
    say(['桌子', '上', '有', '两', '本', '书', '。'], 'There are two books on the table.', 'Di atas meja ada dua buku.'),
    say(['饭店', '里', '有', '很', '多', '人', '。'], 'There are lots of people in the restaurant.', 'Di restoran ada banyak orang.'),
  ],
  56: [
    say(['我', '去', '超市', '买', '水果', '。'], 'I\'m going to the supermarket to buy fruit.', 'Aku ke supermarket membeli buah.'),
    say(['他', '来', '中国', '学', '汉语', '。'], 'He came to China to learn Chinese.', 'Dia datang ke China untuk belajar bahasa Mandarin.'),
  ],
  57: [
    say(['我', '坐', '出租车', '去', '医院', '。'], 'I\'m taking a taxi to the hospital.', 'Aku naik taksi ke rumah sakit.'),
    say(['爸爸', '开车', '去', '公司', '。'], 'Dad drives to the company.', 'Ayah menyetir ke kantor.'),
  ],
  58: [
    say(['妈妈', '给', '我', '一', '个', '苹果', '。'], 'Mum gives me an apple.', 'Ibu memberiku sebuah apel.'),
    say(['我', '想', '问', '老师', '一', '个', '问题', '。'], 'I\'d like to ask the teacher a question.', 'Aku ingin bertanya satu hal kepada guru.'),
  ],
  59: [
    say(['我', '今天', '很', '忙', '，', '不', '能', '去', '看', '电影', '。'], 'I\'m busy today; I can\'t go to the film.', 'Hari ini aku sibuk, tidak bisa menonton film.'),
    say(['他', '是', '我', '同学', '，', '我们', '都', '学习', '汉语', '。'], 'He is my classmate; we both study Chinese.', 'Dia teman sekelasku, kami sama-sama belajar bahasa Mandarin.'),
  ],
  60: [
    say(['我', '喜欢', '喝', '茶', '，', '我', '女儿', '也', '喜欢', '喝', '茶', '。'], 'I like tea, and my daughter likes tea too.', 'Aku suka minum teh, putriku juga suka.'),
    say(['这', '家', '店', '的', '衣服', '很', '漂亮', '，', '也', '不', '贵', '。'], 'The clothes in this shop are pretty, and not expensive either.', 'Baju di toko ini bagus, juga tidak mahal.'),
  ],
  61: [
    say(['这个', '手机', '很', '便宜', '，', '还', '很', '好看', '。'], 'This phone is cheap, and it looks nice too.', 'Ponsel ini murah, juga bagus.'),
    say(['她', '会', '开车', '，', '还', '会', '做饭', '。'], 'She can drive, and she can also cook.', 'Dia bisa menyetir, juga bisa memasak.'),
  ],
  62: [
    say(['我', '写', '了', '五', '个', '汉字', '。'], 'I wrote five characters.', 'Aku menulis lima aksara.'),
    say(['我们', '看', '了', '一', '个', '电影', '。'], 'We watched a film.', 'Kami menonton satu film.'),
  ],
  63: [
    say(['十', '二', '点', '了', '，', '我们', '吃', '饭', '吧', '。'], 'It\'s twelve o\'clock; let\'s eat.', 'Sudah jam dua belas, ayo makan.'),
    say(['我', '女儿', '六', '岁', '了', '。'], 'My daughter is six now.', 'Putriku sudah enam tahun.'),
  ],
  64: [
    say(['爸爸', '在', '开车', '。'], 'Dad is driving.', 'Ayah sedang menyetir.'),
    say(['同学', '们', '正在', '写', '汉字', '。'], 'The students are writing characters.', 'Para murid sedang menulis aksara.'),
  ],
  65: [
    say(['妈妈', '正在', '做饭', '呢', '。'], 'Mum is cooking right now.', 'Ibu sedang memasak.'),
    say(['他', '在', '看', '电视', '呢', '。'], 'He\'s watching TV.', 'Dia sedang menonton TV.'),
  ],
  66: [
    say(['不要', '说话', '，', '孩子', '睡觉', '呢', '。'], 'Don\'t talk; the child is sleeping.', 'Jangan bicara, anaknya sedang tidur.'),
    say(['我', '不', '去', '了', '，', '我', '做饭', '呢', '。'], 'I\'m not going; I\'m cooking.', 'Aku tidak pergi, aku sedang memasak.'),
  ],
  67: [
    say(['这', '本', '书', '三', '十', '五', '块', '钱', '。'], 'This book is 35 kuai.', 'Buku ini tiga puluh lima kuai.'),
    say(['苹果', '五', '块', '钱', '一', '个', '。'], 'Apples are five kuai each.', 'Apel lima kuai per buah.'),
  ],
  68: [
    say(['这', '是', '我', '第', '一', '本', '中文', '书', '。'], 'This is my first Chinese book.', 'Ini buku bahasa Mandarin pertamaku.'),
    say(['第', '二', '个', '房间', '是', '我', '的', '。'], 'The second room is mine.', 'Kamar kedua punyaku.'),
  ],
  69: [
    say(['二', '零', '二', '六', '年', '十', '二', '月', '十', '五', '日'], '15 December 2026', 'Lima belas Desember 2026'),
    say(['今天', '星期', '三', '。'], 'Today is Wednesday.', 'Hari ini hari Rabu.'),
    say(['明天', '是', '一', '月', '一', '号', '。'], 'Tomorrow is 1 January.', 'Besok tanggal satu Januari.'),
  ],
  70: [
    say(['现在', '七', '点', '零', '五', '分', '。'], 'It\'s five past seven now.', 'Sekarang jam tujuh lewat lima.'),
    say(['我们', '十', '点', '半', '见', '。'], 'See you at half past ten.', 'Sampai jumpa jam setengah sebelas.'),
  ],
  71: [
    say(['我', '的', '手机', '在', '书包', '里面', '。'], 'My phone is inside my schoolbag.', 'Ponselku di dalam tas sekolah.'),
    say(['商场', '后面', '有', '一', '个', '地铁', '站', '。'], 'There\'s a metro station behind the mall.', 'Di belakang mal ada stasiun kereta bawah tanah.'),
  ],
  72: [
    say(['洗手间', '在', '左边', '。'], 'The toilet is on the left.', 'Toiletnya di sebelah kiri.'),
    say(['他', '坐', '在', '我', '右边', '。'], 'He\'s sitting on my right.', 'Dia duduk di sebelah kananku.'),
  ],
  73: [
    say(['你', '的', '新', '手机', '，', '我', '能', '看', '看', '吗', '？'], 'Your new phone — may I have a look?', 'Ponsel barumu, boleh aku lihat-lihat?'),
    say(['你', '来', '说', '一', '说', '这个', '词', '的', '意思', '。'], 'Tell us what this word means.', 'Coba jelaskan arti kata ini.'),
    say(['她', '笑', '了', '笑', '，', '没', '说话', '。'], 'She smiled and said nothing.', 'Dia tersenyum, tidak berkata apa-apa.'),
    say(['累', '了', '就', '休息', '休息', '吧', '。'], 'If you\'re tired, have a little rest.', 'Kalau capek, istirahatlah sebentar.'),
  ],
  74: [
    say(['外面', '阴', '了', '，', '可能', '要', '下雨', '。'], 'It\'s clouded over outside; it might rain.', 'Di luar mendung, mungkin akan hujan.'),
    say(['他', '可能', '已经', '回', '家', '了', '。'], 'He may have gone home already.', 'Dia mungkin sudah pulang.'),
  ],
  75: [
    say(['你', '能', '帮', '我', '一', '个', '忙', '吗', '？'], 'Can you do me a favour?', 'Bisa bantu aku?'),
    say(['我们', '晚上', '去', '游', '游泳', '吧', '。'], 'Let\'s go for a swim this evening.', 'Nanti malam ayo kita berenang.'),
    say(['早上', '我', '喜欢', '在', '外面', '跑', '跑步', '。'], 'In the morning I like to go for a run outside.', 'Pagi-pagi aku suka lari-lari di luar.'),
    say(['晚上', '我们', '去', '跳舞', '吧', '。'], 'Let\'s go dancing this evening.', 'Nanti malam ayo kita berdansa.'),
  ],
  76: [
    say(['你', '为什么', '不', '吃', '肉', '？'], 'Why don\'t you eat meat?', 'Kenapa kamu tidak makan daging?'),
    say(['他', '今天', '为什么', '没', '来', '上班', '？'], 'Why didn\'t he come to work today?', 'Kenapa hari ini dia tidak masuk kerja?'),
  ],
  77: [
    say(['这', '件', '事', '我', '自己', '做', '。'], 'I\'ll do this myself.', 'Urusan ini aku kerjakan sendiri.'),
    say(['孩子', '已经', '会', '自己', '穿', '衣服', '了', '。'], 'The child can already dress herself.', 'Anak itu sudah bisa memakai baju sendiri.'),
  ],
  78: [
    say(['你', '怎么', '来', '得', '这么', '早', '？'], 'How come you\'re here so early?', 'Kenapa kamu datang sepagi ini?'),
    say(['这个', '字', '这样', '写', '。'], 'This character is written like this.', 'Aksara ini ditulis begini.'),
    say(['我', '不', '喜欢', '那样', '的', '颜色', '。'], 'I don\'t like colours like that.', 'Aku tidak suka warna seperti itu.'),
    say(['他', '每', '天', '都', '跑步', '。'], 'He runs every day.', 'Dia lari setiap hari.'),
    say(['北京', '那么', '大', '，', '我们', '坐', '地铁', '吧', '。'], 'Beijing is so big; let\'s take the metro.', 'Beijing begitu besar, kita naik kereta bawah tanah saja.'),
  ],
  79: [
    say(['她', '有', '大', '大', '的', '眼睛', '。'], 'She has big eyes.', 'Matanya besar-besar.'),
  ],
  80: [
    say(['这个', '手机', '五', '千', '块', '，', '那个', '两', '万', '。'], 'This phone is 5,000 kuai; that one is 20,000.', 'Ponsel ini lima ribu kuai, yang itu dua puluh ribu.'),
    say(['商场', '里', '有', '好', '多', '人', '。'], 'There are lots of people in the mall.', 'Di mal banyak sekali orang.'),
    say(['我', '爷爷', '七', '十', '多', '岁', '了', '。'], 'My grandpa is over seventy.', 'Kakekku sudah tujuh puluh lebih.'),
  ],
  81: [
    say(['我', '买', '了', '一', '条', '红色', '的', '裤子', '。'], 'I bought a pair of red trousers.', 'Aku membeli celana merah.'),
    say(['门口', '有', '一', '位', '先生', '找', '你', '。'], 'There\'s a gentleman at the door looking for you.', 'Ada seorang bapak di depan pintu mencarimu.'),
    say(['这', '间', '教室', '很', '大', '。'], 'This classroom is big.', 'Ruang kelas ini besar.'),
    say(['我们', '班', '有', '二', '十', '名', '学生', '。'], 'There are twenty students in our class.', 'Di kelas kami ada dua puluh murid.'),
  ],
  82: [
    say(['我', '买', '了', '两', '包', '奶茶', '。'], 'I bought two packs of milk tea.', 'Aku membeli dua bungkus teh susu.'),
    say(['这', '一', '包', '是', '你', '的', '东西', '。'], 'This bag is your stuff.', 'Bungkusan ini barang-barangmu.'),
  ],
  83: [
    say(['我', '去', '过', '两', '次', '北京', '。'], 'I\'ve been to Beijing twice.', 'Aku sudah dua kali ke Beijing.'),
    say(['这个', '电影', '我', '看', '了', '三', '次', '。'], 'I\'ve watched this film three times.', 'Film ini sudah kutonton tiga kali.'),
  ],
  84: [
    say(['这里', '的', '花', '多', '漂亮', '啊', '！'], 'How beautiful the flowers here are!', 'Bunga di sini indah sekali!'),
    say(['今天', '好', '冷', '啊', '！'], 'It\'s so cold today!', 'Hari ini dingin sekali!'),
    say(['我', '最', '喜欢', '踢', '足球', '。'], 'Football is what I like most.', 'Aku paling suka main sepak bola.'),
  ],
  85: [
    say(['我们', '一起', '去', '吃', '饭', '吧', '。'], 'Let\'s go and eat together.', 'Ayo kita makan bersama.'),
    say(['我', '和', '姐姐', '一起', '住', '。'], 'My sister and I live together.', 'Aku dan kakakku tinggal bersama.'),
  ],
  86: [
    say(['十', '点', '了', '，', '他', '还', '在', '睡觉', '。'], 'It\'s ten o\'clock and he\'s still asleep.', 'Sudah jam sepuluh, dia masih tidur.'),
    say(['电影', '已经', '开始', '了', '。'], 'The film has already started.', 'Filmnya sudah mulai.'),
    say(['我', '有', '时候', '坐', '地铁', '上班', '。'], 'Sometimes I take the metro to work.', 'Kadang-kadang aku naik kereta bawah tanah ke kantor.'),
    say(['快要', '考试', '了', '。'], 'The exam is coming soon.', 'Sebentar lagi ujian.'),
    say(['我', '进', '门', '的', '时候', '，', '妈妈', '正', '做饭', '呢', '。'], 'When I came in, Mum was cooking.', 'Waktu aku masuk, Ibu sedang memasak.'),
    say(['快', '八', '点', '了', '，', '我们', '走', '吧', '。'], 'It\'s almost eight; let\'s go.', 'Sudah hampir jam delapan, ayo berangkat.'),
  ],
  87: [
    say(['我', '不', '常', '喝', '咖啡', '。'], 'I don\'t often drink coffee.', 'Aku jarang minum kopi.'),
    say(['她', '经常', '去', '商场', '买', '东西', '。'], 'She often goes shopping at the mall.', 'Dia sering berbelanja di mal.'),
  ],
  88: [
    say(['别', '走', '，', '我们', '再', '玩', '一会儿', '。'], 'Don\'t go; let\'s play a bit longer.', 'Jangan pergi, kita main sebentar lagi.'),
    say(['别', '在', '这儿', '玩', '手机', '。'], 'Don\'t play on your phone here.', 'Jangan main ponsel di sini.'),
  ],
  89: [
    say(['你', '洗', '完', '手', '再', '吃', '饭', '。'], 'Wash your hands, then eat.', 'Cuci tangan dulu, baru makan.'),
    say(['他', '一', '到', '家', '就', '睡觉', '了', '。'], 'He went to sleep as soon as he got home.', 'Begitu sampai di rumah, dia langsung tidur.'),
  ],
  90: [
    say(['都', '八', '点', '了', '，', '快', '起床', '吧', '！'], 'It\'s already eight; get up!', 'Sudah jam delapan, cepat bangun!'),
    say(['车站', '就', '在', '前面', '。'], 'The station is just ahead.', 'Stasiunnya tepat di depan.'),
    say(['就', '买', '这', '件', '红色', '的', '吧', '。'], 'Let\'s just buy this red one.', 'Beli yang merah ini saja.'),
    say(['外面', '下雨', '了', '，', '还是', '坐', '车', '去', '吧', '。'], 'It\'s raining outside; you\'d better take a car.', 'Di luar hujan, lebih baik naik mobil saja.'),
  ],
  91: [
    say(['我们', '从', '九', '点', '到', '十', '二', '点', '上课', '。'], 'We have class from nine to twelve.', 'Kami belajar dari jam sembilan sampai jam dua belas.'),
    say(['你', '从', '哪儿', '来', '？'], 'Where are you from?', 'Kamu dari mana?'),
  ],
  92: [
    say(['往', '前', '走', '，', '就', '是', '机场', '。'], 'Go straight ahead and you\'re at the airport.', 'Jalan terus ke depan, sampailah di bandara.'),
    say(['你', '往', '左边', '看', '。'], 'Look to your left.', 'Lihat ke kiri.'),
  ],
  93: [
    say(['我们', '从', '这个', '门', '进去', '吧', '。'], 'Let\'s go in through this door.', 'Ayo masuk lewat pintu ini.'),
    say(['这', '路', '车', '从', '我', '家', '门口', '过', '。'], 'This bus goes past my front door.', 'Bus ini lewat di depan rumahku.'),
  ],
  94: [
    say(['我', '每', '天', '给', '妈妈', '打电话', '。'], 'I phone my mum every day.', 'Setiap hari aku menelepon Ibu.'),
    say(['爸爸', '给', '我', '买', '了', '一', '个', '新', '手表', '。'], 'Dad bought me a new watch.', 'Ayah membelikanku jam tangan baru.'),
  ],
  95: [
    say(['哥哥', '比', '我', '高', '。'], 'My older brother is taller than me.', 'Kakakku lebih tinggi daripada aku.'),
    say(['地铁', '比', '公交车', '快', '。'], 'The metro is faster than the bus.', 'Kereta bawah tanah lebih cepat daripada bus.'),
  ],
  96: [
    say(['你', '跟', '我', '来', '。'], 'Come with me.', 'Ikut aku.'),
    say(['我', '想', '跟', '你', '说', '一', '件', '事情', '。'], 'I want to tell you something.', 'Aku ingin memberitahumu sesuatu.'),
  ],
  97: [
    say(['因为', '一', '个', '电影', '，', '我', '开始', '喜欢', '中国', '。'], 'Because of a film, I started to like China.', 'Karena sebuah film, aku mulai suka China.'),
    say(['因为', '工作', '，', '他', '经常', '去', '北京', '。'], 'Because of work, he often goes to Beijing.', 'Karena pekerjaan, dia sering ke Beijing.'),
  ],
  98: [
    say(['我', '跟', '妹妹', '都', '喜欢', '游泳', '。'], 'My younger sister and I both like swimming.', 'Aku dan adik perempuanku sama-sama suka berenang.'),
    say(['桌子', '上', '有', '笔', '跟', '本子', '。'], 'There\'s a pen and a notebook on the table.', 'Di atas meja ada pena dan buku tulis.'),
  ],
  99: [
    say(['这', '件', '衣服', '很', '好看', '，', '但是', '有点儿', '贵', '。'], 'This piece of clothing looks nice, but it\'s a bit expensive.', 'Baju ini bagus, tapi agak mahal.'),
    say(['你', '累', '了', '，', '那', '就', '早', '一点儿', '睡', '吧', '。'], 'If you\'re tired, then go to bed a bit earlier.', 'Kalau capek, ya tidurlah lebih awal.'),
    say(['虽然', '下雨', '了', '，', '但是', '他', '来', '了', '。'], 'Although it rained, he came.', 'Meskipun hujan, dia tetap datang.'),
    say(['你', '坐', '地铁', '还是', '打车', '？'], 'Are you taking the metro or a taxi?', 'Kamu naik kereta bawah tanah atau taksi?'),
    say(['因为', '我', '生病', '了', '，', '所以', '没', '去', '上课', '。'], 'Because I was ill, I didn\'t go to class.', 'Karena sakit, aku tidak masuk kelas.'),
  ],
  100: [
    say(['他', '跑', '得', '很', '快', '。'], 'He runs fast.', 'Larinya cepat.'),
    say(['孩子', '们', '高兴', '地', '唱', '歌', '。'], 'The children sing happily.', 'Anak-anak bernyanyi dengan gembira.'),
  ],
  101: [
    say(['我', '吃', '过', '中国', '菜', '。'], 'I\'ve eaten Chinese food.', 'Aku pernah makan masakan China.'),
    say(['我', '没', '去', '过', '机场', '。'], 'I\'ve never been to the airport.', 'Aku belum pernah ke bandara.'),
  ],
  102: [
    say(['他', '穿', '着', '一', '件', '白色', '的', '衣服', '。'], 'He\'s wearing a white top.', 'Dia memakai baju putih.'),
    say(['门', '开', '着', '呢', '。'], 'The door is open.', 'Pintunya terbuka.'),
  ],
  103: [
    say(['你', '在', '想', '什么', '呢', '？'], 'What are you thinking about?', 'Kamu sedang memikirkan apa?'),
    say(['你', '是', '新', '同学', '吧', '？'], 'You\'re a new classmate, right?', 'Kamu teman baru, ya?'),
    say(['我', '是', '坐', '火车', '来', '的', '。'], 'I came by train.', 'Aku datang naik kereta api.'),
    say(['这里', '的', '东西', '真', '便宜', '啊', '！'], 'Things here are really cheap!', 'Barang di sini murah sekali!'),
  ],
  104: [
    say(['看', '懂'], 'Understand (by reading)', 'Membaca dan paham'),
    say(['走', '进来'], 'Walk in', 'Masuk (berjalan ke dalam)'),
    say(['说', '得', '很', '好'], 'Speak well', 'Bicara dengan baik'),
    say(['等', '一下'], 'Wait a moment', 'Tunggu sebentar'),
  ],
  105: [
    say(['这', '本', '书', '是', '老师', '的', '。'], 'This book is the teacher\'s.', 'Buku ini milik guru.'),
    say(['红色', '的', '好看', '。'], 'The red one looks nice.', 'Yang merah bagus.'),
    say(['我', '不要', '贵', '的', '，', '要', '便宜', '的', '。'], 'I don\'t want an expensive one; I want a cheap one.', 'Aku tidak mau yang mahal, mau yang murah.'),
  ],
  106: [
    say(['去', '商场', '买', '东西'], 'Go to the mall to shop', 'Ke mal untuk berbelanja'),
    say(['坐', '飞机', '去', '北京'], 'Fly to Beijing', 'Naik pesawat ke Beijing'),
    say(['回', '家', '休息'], 'Go home to rest', 'Pulang untuk beristirahat'),
  ],
  107: [
    say(['请', '朋友', '吃', '饭'], 'Treat a friend to a meal', 'Mentraktir teman makan'),
    say(['叫', '孩子', '起床'], 'Wake the child up', 'Membangunkan anak'),
    say(['让', '他', '进来'], 'Let him come in', 'Menyuruhnya masuk'),
  ],
  108: [
    say(['新', '手表'], 'A new watch', 'Jam tangan baru'),
    say(['一', '位', '医生'], 'A doctor', 'Seorang dokter'),
    say(['这', '两', '条'], 'These two', 'Dua (helai) ini'),
  ],
  109: [
    say(['买', '机票'], 'Buy a plane ticket', 'Membeli tiket pesawat'),
    say(['经常', '跑步'], 'Often run', 'Sering berlari'),
    say(['能', '出去'], 'Can go out', 'Boleh keluar'),
  ],
  110: [
    say(['非常', '累'], 'Very tired', 'Sangat lelah'),
    say(['很', '舒服'], 'Very comfortable', 'Sangat nyaman'),
    say(['快', '一点儿'], 'A bit faster', 'Lebih cepat sedikit'),
  ],
  111: [
    say(['我', '买', '了', '苹果', '，', '鸡蛋', '，', '牛奶', '什么', '的', '。'], 'I bought apples, eggs, milk and so on.', 'Aku membeli apel, telur, susu, dan lain-lain.'),
    say(['晚上', '我', '喜欢', '游泳', '，', '跑步', '什么', '的', '。'], 'In the evening I like swimming, running and so on.', 'Malam hari aku suka berenang, lari, dan sebagainya.'),
  ],
  112: [
    say(['太', '晚', '了', '，', '还是', '明天', '再', '去', '吧', '。'], 'It\'s too late; better go tomorrow.', 'Sudah terlalu malam, lebih baik besok saja.'),
    say(['你', '还是', '自己', '问', '老师', '吧', '。'], 'You\'d better ask the teacher yourself.', 'Lebih baik kamu tanya guru sendiri.'),
  ],
  113: [
    say(['火车', '要', '开', '了', '。'], 'The train is about to leave.', 'Kereta apinya akan berangkat.'),
    say(['快要', '下雨', '了', '。'], 'It\'s about to rain.', 'Sebentar lagi hujan.'),
    say(['我们', '下', '个', '星期', '就', '要', '考试', '了', '。'], 'We have an exam next week.', 'Minggu depan kami sudah ujian.'),
  ],
  114: [
    say(['都', '十', '二', '点', '了', '，', '你', '还', '不', '睡觉', '？'], 'It\'s already twelve and you\'re still not in bed?', 'Sudah jam dua belas, kamu belum tidur?'),
    say(['你', '都', '二', '十', '岁', '了', '，', '还', '让', '妈妈', '洗', '衣服', '？'], 'You\'re already twenty and you still let Mum do your washing?', 'Kamu sudah dua puluh tahun, masih menyuruh Ibu mencuci bajumu?'),
  ],
  115: [
    say(['饭', '已经', '做', '好', '了', '。'], 'The food is ready.', 'Makanannya sudah matang.'),
    say(['这', '本', '书', '我', '看', '完', '了', '。'], 'I\'ve finished reading this book.', 'Buku ini sudah selesai kubaca.'),
  ],
  116: [
    say(['他', '大', '眼睛', '，', '高', '个子', '。'], 'He has big eyes and is tall.', 'Dia bermata besar dan bertubuh tinggi.'),
    say(['我', '爷爷', '今年', '八', '十', '多', '岁', '。'], 'My grandpa is over eighty this year.', 'Kakekku tahun ini delapan puluh lebih.'),
  ],
  117: [
    say(['那个', '跑步', '的', '人', '是', '我', '哥哥', '。'], 'The person running is my older brother.', 'Orang yang sedang lari itu kakakku.'),
    say(['这', '是', '妈妈', '做', '的', '菜', '。'], 'This is food Mum made.', 'Ini masakan buatan Ibu.'),
    say(['我', '忘', '了', '电影', '开始', '的', '时间', '。'], 'I forgot what time the film starts.', 'Aku lupa jam berapa filmnya mulai.'),
  ],
  118: [
    say(['对不起', '，', '我', '听', '错', '了', '。'], 'Sorry, I heard it wrong.', 'Maaf, aku salah dengar.'),
    say(['这个', '题', '你', '看', '懂', '了', '吗', '？'], 'Did you understand this question?', 'Soal ini sudah kamu pahami?'),
    say(['饭', '做', '好', '了', '，', '快', '来', '吃', '吧', '。'], 'The food\'s ready; come and eat.', 'Makanan sudah siap, ayo makan.'),
    say(['我', '已经', '学', '会', '开车', '了', '。'], 'I\'ve already learned to drive.', 'Aku sudah bisa menyetir.'),
    say(['我', '还', '没有', '吃', '完', '。'], 'I haven\'t finished eating yet.', 'Aku belum selesai makan.'),
  ],
  119: [
    say(['外面', '冷', '，', '快', '进来', '吧', '。'], 'It\'s cold outside; come in quickly.', 'Di luar dingin, cepat masuk.'),
    say(['下课', '了', '，', '同学', '们', '都', '回去', '了', '。'], 'Class is over; the students have all gone back.', 'Kelas sudah selesai, para murid sudah pulang.'),
  ],
  120: [
    say(['他', '走', '进', '教室', '。'], 'He walks into the classroom.', 'Dia masuk ke ruang kelas.'),
    say(['我', '从', '书包', '里', '拿', '出', '一', '本', '书', '。'], 'I take a book out of my schoolbag.', 'Aku mengeluarkan sebuah buku dari tas.'),
    say(['她', '跑', '回', '家', '了', '。'], 'She ran home.', 'Dia berlari pulang.'),
  ],
  121: [
    say(['你', '快', '下来', '吧', '！'], 'Come down, quick!', 'Cepat turun!'),
    say(['她', '跑', '过来', '了', '。'], 'She ran over (to us).', 'Dia berlari kemari.'),
    say(['我', '从', '商场', '买', '回来', '两', '条', '鱼', '。'], 'I bought two fish at the mall and brought them back.', 'Aku membeli dua ekor ikan di mal dan membawanya pulang.'),
    say(['老师', '走', '进', '教室', '来', '了', '。'], 'The teacher walked into the classroom.', 'Guru masuk ke ruang kelas.'),
    say(['请', '大家', '站', '起来', '。'], 'Please stand up, everyone.', 'Silakan berdiri, semuanya.'),
  ],
  122: [
    say(['她', '今天', '来', '得', '很', '早', '。'], 'She came very early today.', 'Hari ini dia datang pagi sekali.'),
    say(['他', '汉语', '说', '得', '很', '好', '。'], 'He speaks Chinese very well.', 'Bahasa Mandarinnya bagus sekali.'),
    say(['我', '哥哥', '足球', '踢', '得', '不错', '。'], 'My older brother plays football pretty well.', 'Kakakku main sepak bola cukup bagus.'),
  ],
  123: [
    say(['我', '学', '了', '一', '年', '中文', '。'], 'I studied Chinese for a year.', 'Aku belajar bahasa Mandarin selama setahun.'),
    say(['我', '等', '了', '他', '半', '个', '小时', '。'], 'I waited for him for half an hour.', 'Aku menunggunya setengah jam.'),
    say(['昨天', '晚上', '我', '看', '了', '两', '个', '小时', '的', '电视', '。'], 'Last night I watched TV for two hours.', 'Tadi malam aku menonton TV dua jam.'),
  ],
  124: [
    say(['这个', '房间', '比', '那个', '大', '一些', '。'], 'This room is a bit bigger than that one.', 'Kamar ini sedikit lebih besar daripada yang itu.'),
    say(['我', '比', '姐姐', '小', '三', '岁', '。'], 'I\'m three years younger than my older sister.', 'Aku tiga tahun lebih muda daripada kakakku.'),
  ],
  125: [
    say(['我', '爷爷', '身体', '很', '好', '。'], 'My grandpa is in good health.', 'Kesehatan kakekku baik.'),
    say(['这', '件', '事情', '我', '知道', '。'], 'I know about this.', 'Hal ini aku tahu.'),
  ],
  126: [
    say(['你', '喝', '咖啡', '还是', '喝', '茶', '？'], 'Would you like coffee or tea?', 'Kamu mau kopi atau teh?'),
    say(['我们', '今天', '去', '，', '还是', '明天', '去', '？'], 'Shall we go today or tomorrow?', 'Kita pergi hari ini atau besok?'),
  ],
  127: [
    say(['别', '说话', '了', '，', '电影', '开始', '了', '。'], 'Stop talking; the film has started.', 'Jangan bicara lagi, filmnya sudah mulai.'),
    say(['别', '忘', '了', '你', '的', '手机', '。'], 'Don\'t forget your phone.', 'Jangan lupa ponselmu.'),
  ],
  128: [
    say(['这个', '杯子', '是', '新', '的', '。'], 'This cup is new.', 'Cangkir ini baru.'),
    say(['那个', '电脑', '是', '坏', '的', '。'], 'That computer is broken.', 'Komputer itu rusak.'),
  ],
  129: [
    say(['你', '女儿', '有', '六', '岁', '吗', '？'], 'Is your daughter six yet?', 'Putrimu sudah enam tahun?'),
    say(['从', '这儿', '到', '机场', '有', '一', '个', '小时', '吗', '？'], 'Does it take a whole hour from here to the airport?', 'Dari sini ke bandara sampai satu jam?'),
  ],
  130: [
    say(['门口', '站', '着', '两', '个', '人', '。'], 'Two people are standing at the door.', 'Di depan pintu berdiri dua orang.'),
    say(['床', '上', '坐', '着', '一', '个', '小孩儿', '。'], 'A little child is sitting on the bed.', 'Di atas tempat tidur duduk seorang anak kecil.'),
  ],
  131: [
    say(['这', '件', '衣服', '比', '那', '件', '便宜', '。'], 'This piece of clothing is cheaper than that one.', 'Baju ini lebih murah daripada yang itu.'),
    say(['今天', '比', '昨天', '热', '。'], 'Today is hotter than yesterday.', 'Hari ini lebih panas daripada kemarin.'),
  ],
  132: [
    say(['我', '比', '弟弟', '大', '五', '岁', '。'], 'I\'m five years older than my younger brother.', 'Aku lima tahun lebih tua daripada adikku.'),
    say(['这个', '比', '那个', '贵', '一点儿', '。'], 'This one is a bit more expensive than that one.', 'Yang ini sedikit lebih mahal daripada yang itu.'),
    say(['坐', '飞机', '比', '坐', '火车', '快', '多', '了', '。'], 'Flying is much faster than taking the train.', 'Naik pesawat jauh lebih cepat daripada naik kereta api.'),
    say(['她', '跑', '得', '比', '我', '快', '得', '多', '。'], 'She runs much faster than me.', 'Larinya jauh lebih cepat daripada aku.'),
  ],
  133: [
    say(['你', '弟弟', '有', '你', '高', '吗', '？'], 'Is your younger brother as tall as you?', 'Adikmu setinggi kamu?'),
    say(['这儿', '没有', '北京', '那么', '冷', '。'], 'It isn\'t as cold here as in Beijing.', 'Di sini tidak sedingin Beijing.'),
  ],
  134: [
    say(['他', '比', '我', '跑', '得', '快', '。'], 'He runs faster than me.', 'Dia berlari lebih cepat daripada aku.'),
    say(['妹妹', '唱', '得', '比', '我', '好', '。'], 'My younger sister sings better than me.', 'Adikku bernyanyi lebih bagus daripada aku.'),
  ],
  135: [
    say(['你', '是', '什么', '时候', '来', '的', '？'], 'When did you come?', 'Kapan kamu datang?'),
    say(['我', '是', '在', '网上', '买', '的', '票', '。'], 'I bought the ticket online.', 'Aku membeli tiketnya lewat internet.'),
    say(['我们', '是', '坐', '地铁', '来', '的', '。'], 'We came by metro.', 'Kami datang naik kereta bawah tanah.'),
    say(['这个', '菜', '是', '爸爸', '做', '的', '。'], 'Dad made this dish.', 'Masakan ini buatan Ayah.'),
  ],
  136: [
    say(['妈妈', '让', '我', '去', '买', '牛奶', '。'], 'Mum asked me to go and buy milk.', 'Ibu menyuruhku membeli susu.'),
    say(['我', '想', '请', '你', '吃', '饭', '。'], 'I\'d like to treat you to a meal.', 'Aku ingin mentraktirmu makan.'),
    say(['老师', '叫', '我们', '打开', '书', '。'], 'The teacher tells us to open our books.', 'Guru menyuruh kami membuka buku.'),
  ],
  137: [
    say(['朋友', '送', '给', '我', '一', '个', '手表', '。'], 'A friend gave me a watch.', 'Teman memberiku sebuah jam tangan.'),
    say(['他', '卖', '给', '我', '一些', '水果', '。'], 'He sold me some fruit.', 'Dia menjual sedikit buah kepadaku.'),
  ],
  138: [
    say(['你', '是', '今天', '走', '，', '还是', '明天', '走', '？'], 'Are you leaving today or tomorrow?', 'Kamu berangkat hari ini atau besok?'),
    say(['你', '想', '喝', '红茶', '，', '还是', '绿茶', '？'], 'Would you like black tea or green tea?', 'Kamu mau teh hitam atau teh hijau?'),
  ],
  139: [
    say(['虽然', '很', '累', '，', '但是', '我', '很', '高兴', '。'], 'Although I\'m tired, I\'m very happy.', 'Meskipun capek, aku senang sekali.'),
    say(['这', '家', '饭馆', '虽然', '不', '大', '，', '但是', '菜', '很', '好吃', '。'], 'Although this restaurant isn\'t big, the food is delicious.', 'Restoran ini memang tidak besar, tapi makanannya enak.'),
  ],
  140: [
    say(['因为', '下雨', '了', '，', '所以', '我们', '没', '去', '踢', '足球', '。'], 'Because it rained, we didn\'t go and play football.', 'Karena hujan, kami tidak jadi main sepak bola.'),
    say(['因为', '他', '每', '天', '跑步', '，', '所以', '身体', '很', '好', '。'], 'Because he runs every day, he\'s very healthy.', 'Karena lari setiap hari, badannya sehat.'),
  ],
  141: [
    say(['他', '一', '回', '家', '就', '打开', '电视', '。'], 'As soon as he gets home, he turns on the TV.', 'Begitu sampai di rumah, dia langsung menyalakan TV.'),
    say(['她', '一', '到', '家', '就', '给', '妈妈', '打电话', '。'], 'As soon as she got home, she phoned her mum.', 'Begitu sampai di rumah, dia langsung menelepon ibunya.'),
  ],
  142: [
    say(['教室', '的', '门', '开', '着', '。'], 'The classroom door is open.', 'Pintu kelas terbuka.'),
    say(['别', '站', '着', '，', '坐', '吧', '。'], 'Don\'t stand; sit down.', 'Jangan berdiri, duduklah.'),
  ],
  143: [
    say(['外面', '正', '下', '着', '雨', '呢', '。'], 'It\'s raining outside right now.', 'Di luar sedang hujan.'),
    say(['他们', '正', '吃', '着', '饭', '呢', '。'], 'They\'re eating right now.', 'Mereka sedang makan.'),
  ],
  144: [
    say(['我', '坐', '过', '飞机', '。'], 'I\'ve been on a plane.', 'Aku pernah naik pesawat.'),
    say(['你', '学', '过', '中文', '没有', '？'], 'Have you ever studied Chinese?', 'Kamu pernah belajar bahasa Mandarin?'),
  ],
  145: [
    say(['我', '家', '住', '在', '五', '楼', '。'], 'My home is on the fifth floor.', 'Rumahku di lantai lima.'),
    say(['我们', '坐', '二', '路', '公交车', '去', '吧', '。'], 'Let\'s take the number 2 bus.', 'Ayo kita naik bus nomor dua.'),
  ],
  146: [
    say(['我', '买', '了', '几', '本', '书', '。'], 'I bought a few books.', 'Aku membeli beberapa buku.'),
    say(['教室', '里', '有', '几', '十', '个', '学生', '。'], 'There are several dozen students in the classroom.', 'Di ruang kelas ada puluhan murid.'),
  ],
  147: [
    say(['我们', '班', '有', '三', '十', '多', '个', '学生', '。'], 'There are over thirty students in our class.', 'Di kelas kami ada tiga puluh lebih murid.'),
    say(['这个', '手表', '两', '千', '多', '块', '。'], 'This watch is over 2,000 kuai.', 'Jam tangan ini dua ribu lebih.'),
  ],
  148: [
    say(['我', '学', '了', '一', '年', '多', '中文', '。'], 'I\'ve studied Chinese for over a year.', 'Aku sudah belajar bahasa Mandarin setahun lebih.'),
    say(['我', '在', '这儿', '住', '了', '两', '年', '多', '。'], 'I\'ve lived here for over two years.', 'Aku sudah tinggal di sini dua tahun lebih.'),
  ],
  149: [
    say(['老', '王', '是', '我', '爸爸', '的', '同事', '。'], 'Lao Wang is my dad\'s colleague.', 'Lao Wang rekan kerja ayahku.'),
    say(['他', '是', '家', '里', '的', '老', '二', '。'], 'He is the second child in the family.', 'Dia anak kedua di keluarganya.'),
  ],
  150: [
    say(['这', '位', '画家', '很', '有名', '。'], 'This painter is very famous.', 'Pelukis ini sangat terkenal.'),
    say(['这个', '箱子', '太', '大', '了', '。'], 'This suitcase is too big.', 'Koper ini terlalu besar.'),
    say(['我', '哥哥', '是', '一', '名', '运动员', '。'], 'My older brother is an athlete.', 'Kakakku seorang atlet.'),
  ],
  151: [
    say(['银行', '在', '超市', '东', '边', '。'], 'The bank is east of the supermarket.', 'Bank ada di sebelah timur supermarket.'),
    say(['我', '是', '南方', '人', '，', '第', '一', '次', '看', '到', '雪', '。'], 'I\'m from the south; this is my first time seeing snow.', 'Aku orang selatan, baru pertama kali melihat salju.'),
    say(['坐', '在', '我们', '中间', '的', '是', '新', '同学', '。'], 'The person sitting between us is a new classmate.', 'Yang duduk di tengah-tengah kami itu teman baru.'),
    say(['我', '家', '在', '学校', '西', '边', '，', '他', '家', '在', '北', '边', '。'], 'My home is west of the school; his is to the north.', 'Rumahku di sebelah barat sekolah, rumahnya di sebelah utara.'),
    say(['我', '是', '北方', '人', '，', '他', '是', '南方', '人', '。'], 'I\'m from the north; he\'s from the south.', 'Aku orang utara, dia orang selatan.'),
    say(['东方', '和', '西方', '的', '文化', '不', '一样', '。'], 'Eastern and Western cultures are different.', 'Budaya Timur dan Barat berbeda.'),
  ],
  152: [
    say(['学', '好', '中文', '需要', '很', '多', '时间', '。'], 'Learning Chinese well takes a lot of time.', 'Belajar bahasa Mandarin dengan baik butuh banyak waktu.'),
    say(['十', '一', '点', '了', '，', '你', '该', '睡觉', '了', '。'], 'It\'s eleven; you should go to bed.', 'Sudah jam sebelas, kamu harus tidur.'),
    say(['我们', '应该', '多', '练习', '说', '中文', '。'], 'We should practise speaking Chinese more.', 'Kita harus lebih banyak berlatih bicara bahasa Mandarin.'),
    say(['你', '愿意', '跟', '我', '一起', '去', '吗', '？'], 'Would you be willing to go with me?', 'Kamu mau pergi bersamaku?'),
    say(['要', '迟到', '了', '，', '我', '得', '马上', '走', '。'], 'I\'m going to be late; I have to go right now.', 'Aku hampir terlambat, harus pergi sekarang.'),
  ],
  153: [
    say(['放', '了', '假', '我', '想', '去', '旅游', '。'], 'When the holidays start I want to travel.', 'Begitu libur, aku ingin jalan-jalan.'),
    say(['我们', '很', '久', '没', '见', '过', '面', '了', '。'], 'We haven\'t seen each other for a long time.', 'Kita sudah lama tidak bertemu.'),
    say(['他们', '结婚', '两', '年', '了', '。'], 'They have been married for two years.', 'Mereka sudah menikah dua tahun.'),
    say(['我', '每', '天', '晚上', '洗澡', '。'], 'I take a shower every evening.', 'Aku mandi setiap malam.'),
  ],
  154: [
    say(['这个', '门', '我', '打', '不', '开', '。'], 'I can\'t open this door.', 'Pintu ini tidak bisa kubuka.'),
    say(['那么', '远', '，', '你', '看', '得', '见', '吗', '？'], 'It\'s so far away — can you see it?', 'Sejauh itu, kamu bisa melihatnya?'),
    say(['他', '已经', '离', '不', '开', '这个', '城市', '了', '。'], 'He can\'t do without this city any more.', 'Dia sudah tidak bisa lepas dari kota ini.'),
    say(['我们', '两', '个', '人', '一直', '分', '不', '开', '。'], 'The two of us have always been inseparable.', 'Kami berdua selalu tidak terpisahkan.'),
    say(['这么', '多', '作业', '，', '我', '今天', '完成', '不', '了', '。'], 'So much homework — I can\'t finish it today.', 'PR sebanyak ini, hari ini tidak bisa kuselesaikan.'),
    say(['下', '了', '课', '，', '大家', '就', '分开', '了', '。'], 'After class, everyone went their own way.', 'Setelah pelajaran selesai, semua berpisah.'),
  ],
  155: [
    say(['怎样', '才', '能', '提高', '汉语', '水平', '？'], 'How can I improve my Chinese?', 'Bagaimana caranya meningkatkan bahasa Mandarinku?'),
    say(['你', '是', '怎样', '认识', '他', '的', '？'], 'How did you get to know him?', 'Bagaimana kamu kenal dia?'),
  ],
  156: [
    say(['这个', '问题', '谁', '都', '知道', '。'], 'Everyone knows this.', 'Soal ini semua orang tahu.'),
    say(['周末', '我', '哪儿', '也', '没', '去', '。'], 'I didn\'t go anywhere at the weekend.', 'Akhir pekan aku tidak ke mana-mana.'),
    say(['你', '想', '吃', '什么', '就', '点', '什么', '。'], 'Order whatever you\'d like to eat.', 'Mau makan apa, pesan saja.'),
    say(['谁', '先', '到', '谁', '买', '票', '。'], 'Whoever gets there first buys the tickets.', 'Siapa yang sampai duluan, dia yang beli tiket.'),
  ],
  157: [
    say(['我', '好像', '在', '哪儿', '见', '过', '他', '。'], 'I seem to have seen him somewhere.', 'Sepertinya aku pernah melihatnya di suatu tempat.'),
    say(['饿', '了', '吧', '？', '先', '吃', '一点儿', '什么', '。'], 'Hungry? Eat something first.', 'Lapar, ya? Makan sesuatu dulu.'),
    say(['我们', '哪', '天', '一起', '去', '爬', '山', '吧', '。'], 'Let\'s go climbing together some day.', 'Kapan-kapan ayo kita naik gunung bersama.'),
  ],
  158: [
    say(['别人', '的', '东西', '不要', '拿', '。'], 'Don\'t take other people\'s things.', 'Jangan mengambil barang orang lain.'),
    say(['咱们', '一块儿', '去', '吧', '。'], 'Let\'s go together.', 'Ayo kita pergi bersama.'),
  ],
  159: [
    say(['你', '还', '想', '吃', '别的', '吗', '？'], 'Would you like something else to eat?', 'Kamu mau makan yang lain?'),
    say(['除了', '我', '，', '其他', '同学', '都', '去', '过', '长城', '。'], 'Apart from me, all the other students have been to the Great Wall.', 'Selain aku, teman-teman lain sudah pernah ke Tembok Besar.'),
  ],
  160: [
    say(['我', '带', '了', '一', '把', '伞', '。'], 'I brought an umbrella.', 'Aku membawa sebuah payung.'),
    say(['我', '买', '了', '一', '双', '新', '鞋', '。'], 'I bought a new pair of shoes.', 'Aku membeli sepasang sepatu baru.'),
    say(['桌子', '上', '放', '着', '两', '张', '照片', '。'], 'There are two photos on the table.', 'Di atas meja ada dua lembar foto.'),
    say(['这', '种', '水果', '很', '甜', '。'], 'This kind of fruit is very sweet.', 'Buah jenis ini manis sekali.'),
    say(['图书馆', '在', '三', '层', '。'], 'The library is on the third floor.', 'Perpustakaan ada di lantai tiga.'),
    say(['我', '给', '爷爷', '写', '了', '一', '封', '信', '。'], 'I wrote Grandpa a letter.', 'Aku menulis sepucuk surat untuk Kakek.'),
    say(['请', '看', '第', '十', '页', '。'], 'Please look at page ten.', 'Silakan lihat halaman sepuluh.'),
    say(['门口', '有', '一', '辆', '自行车', '。'], 'There\'s a bicycle at the door.', 'Di depan pintu ada sebuah sepeda.'),
    say(['今天', '有', '四', '节', '课', '。'], 'We have four classes today.', 'Hari ini ada empat jam pelajaran.'),
    say(['我', '只', '会', '说', '几', '句', '中文', '。'], 'I can only say a few sentences in Chinese.', 'Aku cuma bisa beberapa kalimat bahasa Mandarin.'),
    say(['两', '斤', '苹果', '一共', '九', '块', '五', '毛', '。'], 'Two jin of apples is nine kuai fifty in total.', 'Dua jin apel semuanya sembilan kuai lima mao.'),
    say(['现在', '差', '一', '刻', '八', '点', '。'], 'It\'s a quarter to eight.', 'Sekarang jam delapan kurang seperempat.'),
    say(['我', '身高', '一', '米', '七', '。'], 'I\'m 1.7 metres tall.', 'Tinggi badanku satu meter tujuh puluh.'),
    say(['这个', '城市', '有', '两', '所', '大学', '。'], 'This city has two universities.', 'Kota ini punya dua universitas.'),
    say(['我们', '坐', '下', '一', '班', '车', '吧', '。'], 'Let\'s take the next bus.', 'Kita naik bus berikutnya saja.'),
    say(['这', '段', '路', '不', '太', '好', '走', '。'], 'This stretch of road isn\'t easy to walk.', 'Jalan di bagian ini agak sulit dilalui.'),
    say(['他', '家', '有', '两', '头', '牛', '。'], 'His family has two cows.', 'Keluarganya punya dua ekor sapi.'),
    say(['这个', '西瓜', '三', '公斤', '。'], 'This watermelon weighs three kilos.', 'Semangka ini tiga kilogram.'),
    say(['一', '个', '苹果', '两', '块', '五', '角', '。'], 'One apple is two kuai fifty.', 'Satu apel dua kuai lima jiao.'),
  ],
  161: [
    say(['我', '要', '一', '碗', '米饭', '。'], 'I\'d like a bowl of rice.', 'Aku mau semangkuk nasi.'),
    say(['他', '一', '个', '人', '吃', '了', '一', '盘', '饺子', '。'], 'He ate a whole plate of dumplings by himself.', 'Dia sendirian makan sepiring pangsit.'),
  ],
  162: [
    say(['他', '喝', '了', '一', '口', '茶', '。'], 'He took a sip of tea.', 'Dia menyeruput seteguk teh.'),
    say(['这', '件', '事', '我', '说', '过', '好', '几', '回', '了', '。'], 'I\'ve said this several times.', 'Hal ini sudah beberapa kali kubilang.'),
    say(['请', '再', '读', '一', '遍', '。'], 'Please read it once more.', 'Tolong baca sekali lagi.'),
    say(['出门', '的', '时候', '跟', '妈妈', '说', '一', '声', '。'], 'Tell Mum when you go out.', 'Waktu keluar, beri tahu Ibu.'),
  ],
  163: [
    say(['这些', '西瓜', '个个', '都', '很', '甜', '。'], 'These watermelons are all sweet, every one.', 'Semangka-semangka ini semuanya manis.'),
    say(['他', '照', '的', '照片', '张', '张', '都', '很', '好看', '。'], 'Every photo he took looks great.', 'Setiap foto yang dia ambil bagus.'),
  ],
  164: [
    say(['今天', '比较', '凉快', '。'], 'It\'s fairly cool today.', 'Hari ini cukup sejuk.'),
    say(['这个', '房间', '不', '大', '，', '还', '挺', '干净', '。'], 'This room isn\'t big, but it\'s quite clean.', 'Kamar ini tidak besar, tapi cukup bersih.'),
    say(['下雨', '以后', '更', '冷', '了', '。'], 'After the rain it got even colder.', 'Setelah hujan jadi lebih dingin.'),
    say(['我', '特别', '喜欢', '吃', '蛋糕', '。'], 'I especially love cake.', 'Aku suka sekali makan kue.'),
    say(['这', '家', '店', '的', '菜', '挺', '好吃', '的', '。'], 'The food at this restaurant is quite good.', 'Masakan di restoran ini cukup enak.'),
    say(['他', '有些', '不', '高兴', '。'], 'He\'s a little unhappy.', 'Dia agak tidak senang.'),
    say(['天', '越', '来', '越', '热', '了', '。'], 'It\'s getting hotter and hotter.', 'Cuaca makin panas.'),
    say(['这个', '办法', '极', '好', '。'], 'This idea is excellent.', 'Cara ini bagus sekali.'),
  ],
  165: [
    say(['我', '就', '要', '一', '杯', '水', '。'], 'I just want a glass of water.', 'Aku cuma mau segelas air.'),
    say(['我们', '一块儿', '去', '看', '比赛', '吧', '。'], 'Let\'s go and watch the match together.', 'Ayo kita menonton pertandingan bersama.'),
    say(['这些', '一共', '多少', '钱', '？'], 'How much is this altogether?', 'Ini semuanya berapa?'),
    say(['我', '只', '会', '说', '一点儿', '中文', '。'], 'I can only speak a little Chinese.', 'Aku cuma bisa sedikit bahasa Mandarin.'),
    say(['公园', '里', '到处', '都', '是', '花', '。'], 'There are flowers everywhere in the park.', 'Di taman ada bunga di mana-mana.'),
    say(['我', '只是', '问', '问', '，', '不', '买', '。'], 'I\'m only asking; I\'m not buying.', 'Aku cuma tanya, tidak beli.'),
  ],
  166: [
    say(['我', '才', '到', '家', '。'], 'I\'ve only just got home.', 'Aku baru sampai di rumah.'),
    say(['请', '等', '一下', '，', '我', '马上', '来', '。'], 'Please wait a moment; I\'ll be right there.', 'Tunggu sebentar, aku segera datang.'),
    say(['你', '先', '走', '，', '我', '一会儿', '就', '来', '。'], 'You go first; I\'ll come in a moment.', 'Kamu duluan, sebentar lagi aku menyusul.'),
    say(['我', '刚', '吃', '完', '饭', '。'], 'I\'ve just finished eating.', 'Aku baru selesai makan.'),
    say(['刚刚', '还', '在', '下雨', '，', '现在', '晴', '了', '。'], 'It was raining just now; now it\'s sunny.', 'Tadi masih hujan, sekarang cerah.'),
    say(['雨', '一直', '下', '了', '三', '天', '。'], 'It rained for three days without stopping.', 'Hujan turun terus selama tiga hari.'),
  ],
  167: [
    say(['他', '总是', '迟到', '。'], 'He\'s always late.', 'Dia selalu terlambat.'),
    say(['她', '昨天', '来', '了', '，', '今天', '又', '来', '了', '。'], 'She came yesterday, and she came again today.', 'Kemarin dia datang, hari ini datang lagi.'),
    say(['周末', '我', '常常', '去', '公园', '。'], 'At weekends I often go to the park.', 'Akhir pekan aku sering ke taman.'),
  ],
  168: [
    say(['她', '一边', '做饭', '一边', '听', '音乐', '。'], 'She listens to music while cooking.', 'Dia memasak sambil mendengarkan musik.'),
    say(['我们', '一边', '走', '一边', '聊', '。'], 'Let\'s chat as we walk.', 'Kita mengobrol sambil berjalan.'),
  ],
  169: [
    say(['他', '大概', '八', '点', '到', '。'], 'He\'ll probably arrive around eight.', 'Dia mungkin sampai sekitar jam delapan.'),
    say(['你', '必须', '今天', '完成', '作业', '。'], 'You must finish your homework today.', 'Kamu harus menyelesaikan PR hari ini.'),
    say(['我', '和', '哥哥', '差不多', '高', '。'], 'My older brother and I are about the same height.', 'Aku dan kakakku tingginya hampir sama.'),
    say(['明天', '我', '一定', '去', '。'], 'I\'ll definitely go tomorrow.', 'Besok aku pasti datang.'),
    say(['外面', '好像', '下雨', '了', '。'], 'It seems to be raining outside.', 'Sepertinya di luar hujan.'),
    say(['我', '几乎', '每', '天', '都', '锻炼', '身体', '。'], 'I exercise almost every day.', 'Hampir setiap hari aku berolahraga.'),
  ],
  170: [
    say(['我', '当然', '愿意', '帮', '你', '。'], 'Of course I\'m happy to help you.', 'Tentu saja aku mau membantumu.'),
    say(['这个', '问题', '其实', '很', '简单', '。'], 'This question is actually very simple.', 'Soal ini sebenarnya sangat mudah.'),
    say(['等', '了', '一', '个', '小时', '，', '车', '终于', '来', '了', '。'], 'After waiting an hour, the bus finally came.', 'Setelah menunggu satu jam, akhirnya busnya datang.'),
    say(['你', '认真', '复习', '，', '才', '能', '考', '好', '。'], 'Only if you revise carefully can you do well in the exam.', 'Belajarlah dengan sungguh-sungguh, baru bisa lulus dengan baik.'),
    say(['他', '十', '点', '才', '起床', '。'], 'He didn\'t get up until ten.', 'Dia baru bangun jam sepuluh.'),
    say(['他', '六', '点', '就', '起床', '了', '。'], 'He was up as early as six.', 'Jam enam dia sudah bangun.'),
  ],
  171: [
    say(['你', '不必', '担心', '，', '我', '能', '自己', '回', '家', '。'], 'There\'s no need to worry; I can get home by myself.', 'Tidak perlu khawatir, aku bisa pulang sendiri.'),
    say(['不用', '了', '，', '谢谢', '！'], 'No need, thanks!', 'Tidak usah, terima kasih!'),
  ],
  172: [
    say(['妈妈', '为', '我', '做', '了', '一', '个', '蛋糕', '。'], 'Mum made a cake for me.', 'Ibu membuatkan kue untukku.'),
    say(['有', '问题', '可以', '向', '老师', '问', '。'], 'If you have questions, you can ask the teacher.', 'Kalau ada pertanyaan, boleh tanya kepada guru.'),
    say(['关于', '这', '次', '比赛', '，', '大家', '还', '有', '什么', '问题', '？'], 'Are there any more questions about this match?', 'Tentang pertandingan ini, masih ada pertanyaan?'),
  ],
  173: [
    say(['他', '向', '我', '走', '过来', '。'], 'He walks towards me.', 'Dia berjalan ke arahku.'),
    say(['大家', '一起', '向', '前', '看', '。'], 'Everyone, look ahead together.', 'Semuanya, lihat ke depan.'),
  ],
  174: [
    say(['为了', '身体', '健康', '，', '他', '每', '天', '跑步', '。'], 'To stay healthy, he runs every day.', 'Demi kesehatan, dia lari setiap hari.'),
    say(['我们', '都', '为', '你', '感到', '高兴', '。'], 'We\'re all happy for you.', 'Kami semua ikut senang untukmu.'),
  ],
  175: [
    say(['请', '把', '门', '关', '上', '。'], 'Please close the door.', 'Tolong tutup pintunya.'),
    say(['我', '的', '伞', '被', '同学', '借', '走', '了', '。'], 'My umbrella was borrowed by a classmate.', 'Payungku dipinjam teman sekelas.'),
  ],
  176: [
    say(['你', '可以', '根据', '自己', '的', '兴趣', '选择', '课', '。'], 'You can choose classes according to your interests.', 'Kamu bisa memilih kelas sesuai minatmu.'),
    say(['根据', '医生', '的', '要求', '，', '他', '每', '天', '吃', '两', '次', '药', '。'], 'As the doctor asked, he takes medicine twice a day.', 'Sesuai pesan dokter, dia minum obat dua kali sehari.'),
  ],
  177: [
    say(['我们', '坐', '地铁', '或者', '打车', '去', '都', '可以', '。'], 'We can take the metro or a taxi; either is fine.', 'Kita naik kereta bawah tanah atau taksi, sama saja.'),
    say(['周末', '我', '在', '家', '看', '书', '或者', '听', '音乐', '。'], 'At weekends I read or listen to music at home.', 'Akhir pekan aku membaca atau mendengarkan musik di rumah.'),
  ],
  178: [
    say(['只有', '多', '练习', '，', '才', '能', '说', '好', '中文', '。'], 'Only by practising a lot can you speak Chinese well.', 'Hanya dengan banyak berlatih, kamu bisa lancar berbahasa Mandarin.'),
    say(['只要', '你', '愿意', '，', '就', '可以', '参加', '。'], 'As long as you\'re willing, you can take part.', 'Asal kamu mau, kamu boleh ikut.'),
    say(['他', '不但', '会', '唱', '歌', '，', '而且', '唱', '得', '很', '好', '。'], 'He not only can sing, he sings very well.', 'Dia bukan cuma bisa bernyanyi, tapi juga bagus sekali.'),
    say(['如果', '明天', '下雨', '，', '我们', '就', '不', '去', '了', '。'], 'If it rains tomorrow, we won\'t go.', 'Kalau besok hujan, kita tidak jadi pergi.'),
    say(['我', '很', '想', '去', '，', '可是', '没有', '时间', '。'], 'I\'d love to go, but I don\'t have time.', 'Aku ingin sekali pergi, tapi tidak ada waktu.'),
    say(['我们', '先', '吃', '饭', '，', '然后', '去', '看', '电影', '。'], 'We\'ll eat first, then go and see a film.', 'Kita makan dulu, lalu menonton film.'),
  ],
  179: [
    say(['你', '累', '的话', '，', '就', '休息', '一下', '。'], 'If you\'re tired, take a rest.', 'Kalau capek, istirahatlah sebentar.'),
    say(['如果', '有时', '间', '的话', '，', '来', '我', '家', '做客', '吧', '。'], 'If you have time, come and visit us.', 'Kalau ada waktu, mampirlah ke rumahku.'),
  ],
  180: [
    say(['我们', '留学生'], 'We international students', 'Kami para mahasiswa asing'),
    say(['他', '一', '个', '人'], 'He alone', 'Dia seorang diri'),
    say(['你们', '两', '个'], 'You two', 'Kalian berdua'),
  ],
  181: [
    say(['好看', '极', '了'], 'Extremely good-looking', 'Bagus sekali'),
    say(['累', '坏', '了'], 'Worn out', 'Capek sekali'),
    say(['听', '不', '懂'], 'Can\'t understand (by listening)', 'Tidak paham (mendengar)'),
    say(['做', '得', '完'], 'Can get it done', 'Bisa diselesaikan'),
  ],
  182: [
    say(['我们', '一', '个', '一', '个', '地', '进去', '。'], 'Let\'s go in one by one.', 'Kita masuk satu per satu.'),
    say(['老师', '一', '句', '一', '句', '地', '教', '我们', '说', '。'], 'The teacher teaches us to say it sentence by sentence.', 'Guru mengajari kami bicara kalimat demi kalimat.'),
  ],
  183: [
    say(['这', '双', '鞋', '不', '大', '不', '小', '，', '正', '好', '。'], 'These shoes are neither big nor small; just right.', 'Sepatu ini tidak besar tidak kecil, pas.'),
    say(['这儿', '的', '天气', '不', '冷', '不', '热', '。'], 'The weather here is neither cold nor hot.', 'Cuaca di sini tidak dingin tidak panas.'),
  ],
  184: [
    say(['不', '一会儿', '，', '雨', '就', '小', '了', '。'], 'Before long, the rain eased off.', 'Tak lama kemudian, hujannya mereda.'),
    say(['他', '刚', '出去', '，', '不', '一会儿', '又', '回来', '了', '。'], 'He had just gone out, and before long he came back.', 'Dia baru keluar, tak lama kemudian kembali lagi.'),
  ],
  185: [
    say(['天', '这么', '阴', '，', '看来', '要', '下雨', '了', '。'], 'It\'s so overcast; looks like it\'s going to rain.', 'Langit mendung begini, sepertinya akan hujan.'),
    say(['他', '还', '没', '来', '，', '看来', '他', '忘', '了', '。'], 'He still hasn\'t come; it seems he forgot.', 'Dia belum datang, sepertinya dia lupa.'),
  ],
  186: [
    say(['在', '我', '看来', '，', '这个', '办法', '不错', '。'], 'In my view, this is a good idea.', 'Menurutku, cara ini bagus.'),
    say(['在', '妈妈', '看来', '，', '身体', '最', '重要', '。'], 'In Mum\'s view, health matters most.', 'Menurut Ibu, kesehatan paling penting.'),
  ],
  187: [
    say(['天气', '越', '来', '越', '冷', '了', '。'], 'The weather is getting colder and colder.', 'Cuaca makin dingin.'),
    say(['他', '的', '中文', '越', '来', '越', '好', '。'], 'His Chinese is getting better and better.', 'Bahasa Mandarinnya makin bagus.'),
  ],
  188: [
    say(['这个', '蛋糕', '看', '起来', '很', '好吃', '。'], 'This cake looks delicious.', 'Kue ini kelihatannya enak.'),
    say(['他', '看', '起来', '很', '累', '。'], 'He looks tired.', 'Dia kelihatan capek.'),
  ],
  189: [
    say(['她', '看', '上去', '只有', '二', '十', '岁', '。'], 'She looks only twenty.', 'Dia kelihatan baru dua puluh tahun.'),
    say(['这个', '题', '看', '上去', '很', '难', '。'], 'This question looks hard.', 'Soal ini kelihatannya sulit.'),
  ],
  190: [
    say(['一般', '来说', '，', '南方', '的', '冬天', '不', '太', '冷', '。'], 'Generally speaking, winter in the south isn\'t very cold.', 'Pada umumnya, musim dingin di selatan tidak terlalu dingin.'),
    say(['一般', '来说', '，', '周末', '去', '公园', '的', '人', '比较', '多', '。'], 'Generally speaking, more people go to the park at weekends.', 'Pada umumnya, akhir pekan lebih banyak orang ke taman.'),
  ],
  191: [
    say(['这', '家', '饭店', '的', '菜', '不', '怎么样', '。'], 'The food at this restaurant isn\'t up to much.', 'Masakan restoran ini biasa-biasa saja.'),
    say(['我', '觉得', '这个', '电影', '不', '怎么样', '。'], 'I don\'t think much of this film.', 'Menurutku film ini biasa saja.'),
  ],
  192: [
    say(['除了', '中文', '以外', '，', '我', '还', '学习', '数学', '。'], 'Besides Chinese, I also study maths.', 'Selain bahasa Mandarin, aku juga belajar matematika.'),
    say(['除了', '他', '，', '大家', '都', '来', '了', '。'], 'Everyone came except him.', 'Selain dia, semua orang datang.'),
  ],
  193: [
    say(['从', '明天', '起', '，', '我', '每', '天', '早上', '跑步', '。'], 'From tomorrow on, I\'ll run every morning.', 'Mulai besok, aku lari setiap pagi.'),
    say(['从', '那', '天', '起', '，', '我们', '就', '是', '好', '朋友', '了', '。'], 'From that day on, we were good friends.', 'Sejak hari itu, kami bersahabat.'),
  ],
  194: [
    say(['对', '我', '来说', '，', '汉字', '最', '难', '。'], 'For me, Chinese characters are the hardest.', 'Bagiku, aksara Mandarin paling sulit.'),
    say(['对', '留学生', '来说', '，', '这个', '机会', '很', '重要', '。'], 'For international students, this opportunity is very important.', 'Bagi mahasiswa asing, kesempatan ini sangat penting.'),
  ],
  195: [
    say(['我', '一点儿', '都', '不', '饿', '。'], 'I\'m not hungry at all.', 'Aku sama sekali tidak lapar.'),
    say(['这', '本', '书', '我', '一', '页', '也', '没', '看', '。'], 'I haven\'t read a single page of this book.', 'Buku ini selembar pun belum kubaca.'),
  ],
  196: [
    say(['这', '件', '衣服', '一点儿', '也', '不', '贵', '。'], 'This piece of clothing isn\'t expensive at all.', 'Baju ini sama sekali tidak mahal.'),
    say(['我', '一点儿', '也', '不', '累', '。'], 'I\'m not tired at all.', 'Aku sama sekali tidak capek.'),
  ],
  197: [
    say(['雨', '越', '下', '越', '大', '。'], 'The harder it rains, the heavier it gets.', 'Hujannya makin lama makin deras.'),
    say(['这', '本', '书', '我', '越', '看', '越', '喜欢', '。'], 'The more I read this book, the more I like it.', 'Makin kubaca, makin aku suka buku ini.'),
  ],
  198: [
    say(['吃', '饭', '以前', '要', '洗', '手', '。'], 'Wash your hands before eating.', 'Sebelum makan harus cuci tangan.'),
    say(['来', '中国', '以后', '，', '我', '认识', '了', '很', '多', '朋友', '。'], 'Since coming to China I\'ve met lots of friends.', 'Setelah datang ke China, aku kenal banyak teman.'),
    say(['睡觉', '前', '别', '喝', '咖啡', '。'], 'Don\'t drink coffee before bed.', 'Jangan minum kopi sebelum tidur.'),
    say(['下课', '后', '我', '去', '图书馆', '。'], 'After class I go to the library.', 'Sepulang kelas aku ke perpustakaan.'),
  ],
  199: [
    say(['贵', '什么', '啊', '，', '一点儿', '也', '不', '贵', '。'], 'Expensive? It\'s not expensive at all.', 'Mahal apanya, sama sekali tidak mahal.'),
    say(['哭', '什么', '，', '这个', '问题', '容易', '解决', '。'], 'What are you crying for? This is easy to fix.', 'Kenapa menangis? Masalah ini gampang diatasi.'),
  ],
  200: [
    say(['七', '点', '了', '，', '该', '起床', '了', '。'], 'It\'s seven; time to get up.', 'Sudah jam tujuh, saatnya bangun.'),
    say(['你', '该', '去', '复习', '了', '。'], 'It\'s time for you to go and revise.', 'Sudah waktunya kamu belajar.'),
  ],
  201: [
    say(['在', '学习', '上', '，', '他', '给', '了', '我', '很', '多', '帮助', '。'], 'He helped me a lot with my studies.', 'Dalam belajar, dia banyak membantuku.'),
    say(['在', '老师', '的', '帮助', '下', '，', '我', '的', '成绩', '提高', '了', '。'], 'With the teacher\'s help, my grades improved.', 'Berkat bantuan guru, nilaiku naik.'),
    say(['在', '这', '次', '比赛', '中', '，', '他', '得', '了', '第', '一', '。'], 'He came first in this competition.', 'Dalam pertandingan ini, dia juara satu.'),
  ],
  202: [
    say(['锻炼', '对', '身体', '好', '。'], 'Exercise is good for your health.', 'Berolahraga baik untuk kesehatan.'),
    say(['太', '胖', '了', '不', '健康', '。'], 'Being too fat isn\'t healthy.', 'Terlalu gemuk tidak sehat.'),
  ],
  203: [
    say(['你', '去', '最', '合适', '。'], 'It\'s best if you go.', 'Paling cocok kamu yang pergi.'),
    say(['大家', '都', '同意', '就', '好', '。'], 'It\'s fine as long as everyone agrees.', 'Asal semua setuju, sudah cukup.'),
  ],
  204: [
    say(['我', '那', '件', '新', '买', '的', '白色', '衬衫', '在', '哪儿', '？'], 'Where is that new white shirt I just bought?', 'Kemeja putih yang baru kubeli itu di mana?'),
    say(['这', '是', '我们', '学校', '最', '有名', '的', '一', '位', '老师', '。'], 'This is the most famous teacher at our school.', 'Ini guru paling terkenal di sekolah kami.'),
  ],
  205: [
    say(['我', '终于', '买', '到', '了', '那', '本', '书', '。'], 'I finally managed to buy that book.', 'Akhirnya aku berhasil membeli buku itu.'),
    say(['请', '记', '住', '我', '的', '电话', '号码', '。'], 'Please remember my phone number.', 'Tolong ingat nomor teleponku.'),
    say(['我', '的', '自行车', '被', '人', '骑', '走', '了', '。'], 'Someone rode off on my bike.', 'Sepedaku dibawa pergi orang.'),
    say(['出门', '的', '时候', '别', '忘', '了', '关', '上', '灯', '。'], 'Don\'t forget to turn off the light when you go out.', 'Waktu keluar, jangan lupa matikan lampu.'),
  ],
  206: [
    say(['我', '想', '出', '了', '一', '个', '好', '办法', '。'], 'I\'ve thought of a good idea.', 'Aku menemukan sebuah ide bagus.'),
    say(['我', '想', '起来', '了', '，', '他', '叫', '李明', '。'], 'Now I remember: his name is Li Ming.', 'Aku ingat sekarang, namanya Li Ming.'),
    say(['请', '写', '下', '你', '的', '名字', '。'], 'Please write down your name.', 'Tolong tulis namamu.'),
  ],
  207: [
    say(['他们', '一', '见面', '就', '聊', '起来', '了', '。'], 'As soon as they met they started chatting.', 'Begitu bertemu, mereka langsung mengobrol.'),
    say(['孩子', '一', '听', '，', '就', '哭', '起来', '了', '。'], 'As soon as the child heard it, he started crying.', 'Begitu mendengarnya, anak itu langsung menangis.'),
    say(['我们', '终于', '吃', '上', '饭', '了', '。'], 'We finally got to eat.', 'Akhirnya kami bisa makan.'),
  ],
  208: [
    say(['这个', '习惯', '你', '要', '坚持', '下去', '。'], 'You should keep up this habit.', 'Kebiasaan ini harus kamu pertahankan.'),
    say(['学', '中文', '很', '难', '，', '可是', '我', '坚持', '下来', '了', '。'], 'Learning Chinese is hard, but I\'ve kept at it.', 'Belajar bahasa Mandarin sulit, tapi aku bertahan.'),
  ],
  209: [
    say(['老师', '说', '的话', '你', '听', '得', '懂', '吗', '？'], 'Can you understand what the teacher says?', 'Kamu paham apa yang dikatakan guru?'),
    say(['字', '太', '小', '了', '，', '我', '看', '不', '清楚', '。'], 'The characters are too small; I can\'t see them clearly.', 'Hurufnya terlalu kecil, aku tidak bisa melihat dengan jelas.'),
  ],
  210: [
    say(['这个', '西瓜', '甜', '得', '很', '。'], 'This watermelon is really sweet.', 'Semangka ini manis sekali.'),
    say(['今天', '热', '得', '很', '。'], 'It\'s really hot today.', 'Hari ini panas sekali.'),
  ],
  211: [
    say(['看', '到', '成绩', '，', '我', '高兴', '极', '了', '。'], 'When I saw my results, I was over the moon.', 'Melihat nilaiku, aku senang sekali.'),
    say(['走', '了', '一', '天', '，', '我', '累', '坏', '了', '。'], 'After walking all day, I\'m worn out.', 'Seharian berjalan, aku capek sekali.'),
  ],
  212: [
    say(['他', '来', '中国', '已经', '三', '年', '了', '。'], 'He has been in China for three years.', 'Dia sudah tiga tahun di China.'),
    say(['我们', '认识', '十', '年', '了', '。'], 'We have known each other for ten years.', 'Kami sudah saling kenal sepuluh tahun.'),
  ],
  213: [
    say(['怎样', '才', '能', '记', '住', '这么', '多', '汉字', '？'], 'How can I remember so many characters?', 'Bagaimana caranya mengingat aksara sebanyak ini?'),
    say(['你', '是', '怎样', '学', '会', '游泳', '的', '？'], 'How did you learn to swim?', 'Bagaimana kamu belajar berenang?'),
  ],
  214: [
    say(['你', '不', '是', '说', '今天', '不', '来', '吗', '？'], 'Didn\'t you say you weren\'t coming today?', 'Bukannya kamu bilang hari ini tidak datang?'),
    say(['这', '不', '是', '你', '的', '手机', '吗', '？'], 'Isn\'t this your phone?', 'Bukankah ini ponselmu?'),
  ],
  215: [
    say(['请', '把', '书', '放', '在', '桌子', '上', '。'], 'Please put the book on the table.', 'Tolong taruh bukunya di atas meja.'),
    say(['我', '把', '行李', '搬', '到', '楼', '上', '了', '。'], 'I carried the luggage upstairs.', 'Aku mengangkat koper ke lantai atas.'),
  ],
  216: [
    say(['他', '把', '照片', '送', '给', '我', '了', '。'], 'He gave me the photo.', 'Dia memberikan foto itu kepadaku.'),
    say(['请', '把', '护照', '给', '我', '。'], 'Please give me your passport.', 'Tolong berikan paspor Anda kepada saya.'),
  ],
  217: [
    say(['我', '把', '作业', '写', '完', '了', '。'], 'I\'ve finished my homework.', 'PR-ku sudah selesai kukerjakan.'),
    say(['请', '把', '椅子', '搬', '进来', '。'], 'Please carry the chairs in.', 'Tolong angkat kursi-kursinya ke dalam.'),
    say(['她', '把', '房间', '打扫', '得', '很', '干净', '。'], 'She cleaned the room very well.', 'Dia membersihkan kamar sampai bersih sekali.'),
  ],
  218: [
    say(['我', '的', '蛋糕', '被', '弟弟', '吃', '了', '。'], 'My cake was eaten by my younger brother.', 'Kueku dimakan adikku.'),
    say(['他', '的', '手机', '被', '人', '拿', '走', '了', '。'], 'His phone was taken by someone.', 'Ponselnya diambil orang.'),
  ],
  219: [
    say(['我', '的', '自行车', '被', '骑', '走', '了', '。'], 'My bike has been ridden off.', 'Sepedaku sudah dibawa pergi.'),
    say(['那个', '病人', '已经', '被', '送', '到', '医院', '了', '。'], 'That patient has already been taken to hospital.', 'Pasien itu sudah dibawa ke rumah sakit.'),
  ],
  220: [
    say(['他', '笑', '着', '跟', '我们', '说', '再见', '。'], 'He says goodbye to us with a smile.', 'Dia tersenyum sambil berpamitan kepada kami.'),
    say(['我', '喜欢', '听', '着', '音乐', '写', '作业', '。'], 'I like doing homework while listening to music.', 'Aku suka mengerjakan PR sambil mendengarkan musik.'),
  ],
  221: [
    say(['今天', '比', '昨天', '更', '冷', '。'], 'Today is even colder than yesterday.', 'Hari ini lebih dingin lagi daripada kemarin.'),
    say(['他', '的', '中文', '比', '我', '还', '好', '。'], 'His Chinese is even better than mine.', 'Bahasa Mandarinnya bahkan lebih bagus daripada aku.'),
  ],
  222: [
    say(['我', '的', '手机', '跟', '你', '的', '一样', '。'], 'My phone is the same as yours.', 'Ponselku sama dengan punyamu.'),
    say(['这里', '的', '习惯', '跟', '我们', '国家', '不', '一样', '。'], 'The customs here are different from my country\'s.', 'Kebiasaan di sini berbeda dengan negaraku.'),
  ],
  223: [
    say(['弟弟', '跟', '哥哥', '一样', '高', '。'], 'The younger brother is as tall as the older brother.', 'Adik sama tingginya dengan kakak.'),
    say(['坐', '高铁', '跟', '坐', '飞机', '一样', '方便', '。'], 'Taking the high-speed train is as convenient as flying.', 'Naik kereta cepat sama praktisnya dengan naik pesawat.'),
  ],
  224: [
    say(['我', '的', '房间', '不', '比', '你', '的', '小', '。'], 'My room is no smaller than yours.', 'Kamarku tidak lebih kecil daripada kamarmu.'),
    say(['这', '家', '店', '的', '东西', '不', '比', '那', '家', '便宜', '。'], 'The things in this shop are no cheaper than that one.', 'Barang di toko ini tidak lebih murah daripada toko itu.'),
  ],
  225: [
    say(['我', '比', '他', '早', '来', '了', '十', '分钟', '。'], 'I came ten minutes earlier than him.', 'Aku datang sepuluh menit lebih awal daripada dia.'),
    say(['姐姐', '比', '我', '多', '吃', '了', '两', '个', '饺子', '。'], 'My older sister ate two more dumplings than me.', 'Kakakku makan dua pangsit lebih banyak daripada aku.'),
  ],
  226: [
    say(['前面', '走', '过来', '一', '个', '人', '。'], 'Someone is walking towards us.', 'Dari depan datang seseorang.'),
    say(['我们', '小区', '搬', '来', '了', '一', '家', '新', '邻居', '。'], 'A new family has moved into our neighbourhood.', 'Di kompleks kami pindah sebuah keluarga baru.'),
  ],
  227: [
    say(['树', '上', '飞', '走', '了', '一', '只', '鸟', '。'], 'A bird flew off the tree.', 'Seekor burung terbang dari pohon.'),
    say(['我们', '班', '走', '了', '两', '个', '同学', '。'], 'Two students have left our class.', 'Dua teman sekelas kami pindah.'),
  ],
  228: [
    say(['学', '好', '中文', '是', '不', '容易', '的', '。'], 'Learning Chinese well isn\'t easy.', 'Belajar bahasa Mandarin dengan baik memang tidak mudah.'),
    say(['你', '的', '办法', '是', '对', '的', '。'], 'Your method is right.', 'Caramu benar.'),
  ],
  229: [
    say(['他', '打', '篮球', '打', '了', '一', '个', '下午', '。'], 'He played basketball all afternoon.', 'Dia main basket sepanjang sore.'),
    say(['她', '说', '中文', '说', '得', '很', '清楚', '。'], 'She speaks Chinese very clearly.', 'Dia berbicara bahasa Mandarin dengan sangat jelas.'),
  ],
  230: [
    say(['你', '先', '休息', '一下', '，', '再', '写', '作业', '。'], 'Have a rest first, then do your homework.', 'Istirahat dulu, baru kerjakan PR.'),
    say(['我们', '先', '去', '银行', '，', '然后', '去', '超市', '。'], 'We\'ll go to the bank first, then the supermarket.', 'Kita ke bank dulu, lalu ke supermarket.'),
  ],
  231: [
    say(['周末', '我', '或者', '在', '家', '看', '书', '，', '或者', '去', '公园', '。'], 'At weekends I either read at home or go to the park.', 'Akhir pekan aku membaca di rumah atau pergi ke taman.'),
    say(['你', '或者', '今天', '来', '，', '或者', '明天', '来', '，', '都', '可以', '。'], 'Either today or tomorrow is fine for you to come.', 'Kamu datang hari ini atau besok, sama saja.'),
  ],
  232: [
    say(['孩子', '一会儿', '哭', '，', '一会儿', '笑', '。'], 'The child cries one moment and laughs the next.', 'Anak itu sebentar menangis, sebentar tertawa.'),
    say(['天气', '一会儿', '晴', '，', '一会儿', '阴', '。'], 'One moment it\'s sunny, the next it\'s cloudy.', 'Cuacanya sebentar cerah, sebentar mendung.'),
  ],
  233: [
    say(['这个', '苹果', '又', '大', '又', '甜', '。'], 'This apple is big and sweet.', 'Apel ini besar dan manis.'),
    say(['她', '又', '会', '唱', '歌', '又', '会', '跳舞', '。'], 'She can both sing and dance.', 'Dia bisa bernyanyi dan juga menari.'),
  ],
  234: [
    say(['他', '一边', '吃', '饭', '，', '一边', '看', '新闻', '。'], 'He watches the news while eating.', 'Dia makan sambil menonton berita.'),
    say(['我', '一边', '工作', '，', '一边', '学', '中文', '。'], 'I study Chinese while working.', 'Aku bekerja sambil belajar bahasa Mandarin.'),
  ],
  235: [
    say(['这', '件', '衣服', '不但', '便宜', '，', '而且', '很', '好看', '。'], 'This piece of clothing is not only cheap but also nice.', 'Baju ini bukan hanya murah, tapi juga bagus.'),
    say(['不但', '我', '喜欢', '她', '，', '而且', '我', '的', '家人', '都', '喜欢', '她', '。'], 'Not only do I like her, my whole family does too.', 'Bukan cuma aku yang suka dia, keluargaku juga.'),
  ],
  236: [
    say(['虽然', '很', '累', '，', '可是', '大家', '都', '很', '开心', '。'], 'Although we were tired, everyone was happy.', 'Meskipun capek, semua senang.'),
    say(['他', '虽然', '年轻', '，', '可是', '工作', '很', '认真', '。'], 'Although he\'s young, he works very hard.', 'Walaupun masih muda, dia bekerja dengan sungguh-sungguh.'),
  ],
  237: [
    say(['如果', '你', '有', '问题', '，', '就', '给', '我', '打电话', '。'], 'If you have a problem, call me.', 'Kalau ada masalah, telepon aku.'),
    say(['如果', '明天', '天气', '好', '，', '我们', '就', '去', '爬', '山', '。'], 'If the weather is good tomorrow, we\'ll go climbing.', 'Kalau besok cuacanya bagus, kita naik gunung.'),
  ],
  238: [
    say(['你', '喜欢', '的话', '，', '就', '买', '吧', '。'], 'If you like it, buy it.', 'Kalau suka, beli saja.'),
    say(['明天', '下雨', '的话', '，', '我们', '就', '不', '去', '公园', '了', '。'], 'If it rains tomorrow, we won\'t go to the park.', 'Kalau besok hujan, kita tidak jadi ke taman.'),
  ],
  239: [
    say(['只有', '多', '听', '多', '说', '，', '才', '能', '学', '好', '中文', '。'], 'Only by listening and speaking a lot can you learn Chinese well.', 'Hanya dengan banyak mendengar dan berbicara, kamu bisa menguasai bahasa Mandarin.'),
    say(['只有', '你', '去', '，', '他', '才', '会', '来', '。'], 'He\'ll only come if you go.', 'Hanya kalau kamu pergi, dia baru mau datang.'),
  ],
  240: [
    say(['只要', '你', '努力', '，', '就', '一定', '能', '考', '好', '。'], 'As long as you work hard, you\'ll definitely pass.', 'Asal kamu berusaha, pasti bisa lulus dengan baik.'),
    say(['只要', '不', '下雨', '，', '我们', '就', '去', '。'], 'As long as it doesn\'t rain, we\'ll go.', 'Asal tidak hujan, kita pergi.'),
  ],
  241: [
    say(['为了', '学', '好', '中文', '，', '他', '来', '中国', '留学', '。'], 'To learn Chinese well, he came to study in China.', 'Supaya bisa berbahasa Mandarin dengan baik, dia datang belajar ke China.'),
    say(['为了', '不', '迟到', '，', '我', '六', '点', '就', '起床', '了', '。'], 'So as not to be late, I got up at six.', 'Supaya tidak terlambat, aku bangun jam enam.'),
  ],
  242: [
    say(['我', '吃', '了', '饭', '就', '去', '图书馆', '。'], 'After eating I\'ll go straight to the library.', 'Selesai makan aku langsung ke perpustakaan.'),
    say(['他', '喝', '了', '药', '就', '睡', '了', '。'], 'He took his medicine and went to sleep.', 'Selesai minum obat dia langsung tidur.'),
  ],
  243: [
    say(['从', '这儿', '到', '机场', '大概', '要', '一', '个', '小时', '。'], 'It takes about an hour from here to the airport.', 'Dari sini ke bandara kira-kira satu jam.'),
    say(['教室', '里', '大概', '有', '三', '十', '个', '人', '。'], 'There are about thirty people in the classroom.', 'Di ruang kelas ada kira-kira tiga puluh orang.'),
  ],
  244: [
    say(['我', '等', '了', '他', '十', '五', '六', '分钟', '。'], 'I waited for him fifteen or sixteen minutes.', 'Aku menunggunya lima belas atau enam belas menit.'),
    say(['来', '了', '七', '八', '个', '客人', '。'], 'Seven or eight guests came.', 'Datang tujuh delapan orang tamu.'),
  ],
  245: [
    say(['我', '不', '敢', '一', '个', '人', '走', '夜', '路', '。'], 'I don\'t dare walk alone at night.', 'Aku tidak berani jalan sendirian malam-malam.'),
    say(['你', '敢', '跟', '我', '比', '一', '比', '吗', '？'], 'Do you dare to compete with me?', 'Kamu berani bertanding denganku?'),
  ],
  246: [
    say(['各', '班', '的', '同学', '都', '参加', '了', '运动会', '。'], 'Students from every class took part in the sports meet.', 'Murid dari tiap kelas ikut pekan olahraga.'),
    say(['各位', '客人', '，', '欢迎', '你们', '！'], 'Welcome, all our guests!', 'Para tamu sekalian, selamat datang!'),
    say(['超市', '里', '有', '各种', '水果', '。'], 'The supermarket has all kinds of fruit.', 'Di supermarket ada berbagai macam buah.'),
    say(['有', '任何', '问题', '都', '可以', '问', '我', '。'], 'You can ask me about any problem.', 'Ada masalah apa pun, boleh tanya aku.'),
    say(['此', '事', '以后', '再说', '。'], 'We\'ll talk about this matter later.', 'Soal ini kita bicarakan nanti.'),
  ],
  247: [
    say(['我', '买', '了', '一', '打', '鸡蛋', '。'], 'I bought a dozen eggs.', 'Aku membeli selusin telur.'),
    say(['他', '带', '了', '两', '袋', '面包', '。'], 'He brought two bags of bread.', 'Dia membawa dua kantong roti.'),
    say(['门口', '有', '一', '棵', '大', '树', '。'], 'There\'s a big tree at the door.', 'Di depan pintu ada sebatang pohon besar.'),
    say(['办公室', '新', '买', '了', '一', '台', '电脑', '。'], 'The office has bought a new computer.', 'Kantor membeli sebuah komputer baru.'),
    say(['这', '幅', '画', '是', '我', '爷爷', '画', '的', '。'], 'My grandpa painted this picture.', 'Lukisan ini karya kakekku.'),
  ],
  248: [
    say(['他', '一', '脸', '不', '高兴', '地', '走', '了', '。'], 'He left with an unhappy look all over his face.', 'Dia pergi dengan wajah penuh kesal.'),
    say(['她', '做饭', '弄', '了', '一', '手', '油', '。'], 'She got oil all over her hands cooking.', 'Dia memasak sampai tangannya penuh minyak.'),
    say(['我', '买', '了', '一', '盒', '巧克力', '。'], 'I bought a box of chocolates.', 'Aku membeli sekotak cokelat.'),
    say(['来', '了', '一', '屋子', '客人', '。'], 'A whole roomful of guests came.', 'Datang tamu satu ruangan penuh.'),
    say(['妈妈', '做', '了', '一', '桌子', '菜', '。'], 'Mum cooked a whole table of dishes.', 'Ibu memasak satu meja penuh hidangan.'),
  ],
  249: [
    say(['昨天', '下', '了', '一', '场', '大', '雨', '。'], 'It rained heavily yesterday.', 'Kemarin turun hujan lebat.'),
    say(['我们', '去', '饭馆', '好好', '吃', '一', '顿', '吧', '。'], 'Let\'s go to a restaurant and have a good meal.', 'Ayo kita makan enak di restoran.'),
    say(['我', '下午', '要', '去', '一', '趟', '银行', '。'], 'I have to make a trip to the bank this afternoon.', 'Sore ini aku harus ke bank.'),
  ],
  250: [
    say(['这个', '消息', '十分', '重要', '。'], 'This news is very important.', 'Kabar ini sangat penting.'),
    say(['下', '过', '雨', '以后', '，', '空气', '更加', '新鲜', '了', '。'], 'After the rain, the air is even fresher.', 'Sehabis hujan, udaranya makin segar.'),
    say(['请', '稍', '等', '一下', '。'], 'Please wait a moment.', 'Mohon tunggu sebentar.'),
    say(['这', '件', '衣服', '稍微', '有点儿', '大', '。'], 'This piece of clothing is slightly big.', 'Baju ini sedikit kebesaran.'),
    say(['我', '喜欢', '运动', '，', '尤其', '喜欢', '游泳', '。'], 'I like sport, especially swimming.', 'Aku suka olahraga, terutama berenang.'),
    say(['这里', '的', '风景', '多么', '美', '啊', '！'], 'How beautiful the scenery is here!', 'Alangkah indahnya pemandangan di sini!'),
  ],
  251: [
    say(['这', '次', '活动', '共', '有', '三', '百', '人', '参加', '。'], 'Three hundred people in total took part in this event.', 'Acara ini diikuti total tiga ratus orang.'),
    say(['作业', '我', '全', '做', '完', '了', '。'], 'I\'ve finished all my homework.', 'PR-ku semuanya sudah selesai.'),
    say(['光', '看', '书', '不', '练习', '是', '学', '不', '好', '的', '。'], 'You can\'t learn well just by reading without practising.', 'Hanya membaca tanpa berlatih, tidak akan bisa.'),
    say(['这个', '任务', '仅仅', '用', '了', '两', '天', '就', '完成', '了', '。'], 'This task was done in only two days.', 'Tugas ini selesai hanya dalam dua hari.'),
    say(['从', '这儿', '到', '机场', '至少', '要', '一', '个', '小时', '。'], 'It takes at least an hour from here to the airport.', 'Dari sini ke bandara paling sedikit satu jam.'),
  ],
  252: [
    say(['请', '按时', '吃', '药', '。'], 'Please take your medicine on time.', 'Minumlah obat tepat waktu.'),
    say(['我', '从来', '没', '去', '过', '南方', '。'], 'I\'ve never been to the south.', 'Aku belum pernah ke selatan.'),
    say(['下雨', '了', '，', '赶快', '回', '家', '吧', '。'], 'It\'s raining; hurry home.', 'Hujan, cepat pulang.'),
    say(['会议', '已', '结束', '。'], 'The meeting has ended.', 'Rapat telah selesai.'),
    say(['他', '忽然', '停', '了', '下来', '。'], 'He suddenly stopped.', 'Dia tiba-tiba berhenti.'),
    say(['飞机', '将', '在', '十', '分钟', '后', '起飞', '。'], 'The plane will take off in ten minutes.', 'Pesawat akan lepas landas sepuluh menit lagi.'),
    say(['我', '本来', '想', '去', '，', '后来', '有', '事', '就', '没', '去', '。'], 'I was going to go, but then something came up.', 'Tadinya aku mau pergi, tapi ada urusan jadi tidak jadi.'),
    say(['他', '从', '不', '喝', '酒', '。'], 'He never drinks alcohol.', 'Dia tidak pernah minum minuman keras.'),
    say(['要', '下雨', '了', '，', '我们', '赶紧', '走', '吧', '。'], 'It\'s about to rain; let\'s hurry off.', 'Sebentar lagi hujan, ayo cepat pergi.'),
    say(['火车', '将要', '开', '了', '。'], 'The train is about to leave.', 'Kereta apinya akan segera berangkat.'),
  ],
  253: [
    say(['这', '篇', '文章', '写', '得', '不', '好', '，', '我', '要', '重新', '写', '。'], 'This essay isn\'t well written; I\'ll rewrite it.', 'Tulisan ini kurang bagus, aku akan menulis ulang.'),
    say(['周末', '的', '时候', '，', '公园', '里', '往往', '人', '很', '多', '。'], 'At weekends the park is often crowded.', 'Akhir pekan taman sering ramai.'),
    say(['我', '偶尔', '喝', '一点儿', '酒', '。'], 'I drink a little alcohol now and then.', 'Sesekali aku minum sedikit minuman keras.'),
    say(['欢迎', '您', '再次', '来', '我们', '学校', '。'], 'Welcome back to our school.', 'Selamat datang kembali di sekolah kami.'),
    say(['他', '老', '忘', '带', '钥匙', '。'], 'He\'s always forgetting his keys.', 'Dia selalu lupa membawa kunci.'),
  ],
  254: [
    say(['对不起', '，', '我', '不', '是', '故意', '的', '。'], 'Sorry, I didn\'t mean to.', 'Maaf, aku tidak sengaja.'),
    say(['同学', '之间', '应该', '互相', '帮助', '。'], 'Classmates should help each other.', 'Teman sekelas harus saling membantu.'),
    say(['两', '国', '相互', '了解', '得', '越', '来', '越', '多', '。'], 'The two countries understand each other more and more.', 'Kedua negara makin saling memahami.'),
  ],
  255: [
    say(['他', '说', '要', '来', '，', '却', '一直', '没', '来', '。'], 'He said he\'d come, yet he never did.', 'Dia bilang mau datang, tapi tidak datang-datang.'),
    say(['这', '家', '店', '不', '大', '，', '东西', '却', '很', '全', '。'], 'This shop isn\'t big, yet it has everything.', 'Toko ini tidak besar, tapi barangnya lengkap.'),
  ],
  256: [
    say(['他', '也许', '已经', '知道', '了', '。'], 'He may already know.', 'Dia mungkin sudah tahu.'),
    say(['天', '这么', '阴', '，', '恐怕', '要', '下雨', '。'], 'It\'s so overcast; I\'m afraid it\'ll rain.', 'Langit mendung begini, jangan-jangan akan hujan.'),
  ],
  257: [
    say(['这个', '电影', '才', '好看', '呢', '！'], 'Now this film is good!', 'Film ini baru namanya bagus!'),
    say(['我', '就', '不', '信', '我', '学', '不', '会', '。'], 'I just don\'t believe I can\'t learn it.', 'Aku tidak percaya aku tidak bisa.'),
    say(['这个', '问题', '并', '不', '难', '。'], 'This question isn\'t hard at all.', 'Soal ini sama sekali tidak sulit.'),
    say(['他', '还', '真', '来', '了', '！'], 'He really came!', 'Dia benar-benar datang!'),
    say(['他', '竟然', '一', '个', '人', '走', '了', '三', '十', '公里', '。'], 'He actually walked thirty kilometres on his own.', 'Dia ternyata berjalan tiga puluh kilometer sendirian.'),
    say(['你', '究竟', '想', '要', '什么', '？'], 'What exactly do you want?', 'Sebenarnya kamu mau apa?'),
    say(['你', '来', '得', '正好', '。'], 'You\'ve come at just the right time.', 'Kamu datang tepat waktunya.'),
    say(['你', '到底', '去', '不', '去', '？'], 'Are you going or not?', 'Jadi, kamu pergi atau tidak?'),
    say(['难道', '你', '不', '知道', '吗', '？'], 'Don\'t you know?', 'Masa kamu tidak tahu?'),
    say(['路上', '千万', '要', '小心', '。'], 'Be sure to take care on the road.', 'Di jalan, hati-hati sekali, ya.'),
    say(['这里', '的', '菜', '确实', '不错', '。'], 'The food here really is good.', 'Masakan di sini memang enak.'),
    say(['没有', '车', '了', '，', '我们', '只好', '走', '回去', '。'], 'There are no more buses, so we have no choice but to walk back.', 'Sudah tidak ada bus, terpaksa kami jalan kaki pulang.'),
    say(['我', '差点儿', '迟到', '。'], 'I was nearly late.', 'Aku hampir terlambat.'),
  ],
  258: [
    say(['本', '次', '列', '车', '自', '北京', '开', '往', '上海', '。'], 'This train runs from Beijing to Shanghai.', 'Kereta ini berangkat dari Beijing menuju Shanghai.'),
    say(['当', '我', '到', '车站', '的', '时候', '，', '车', '已经', '开', '走', '了', '。'], 'When I got to the station, the train had already left.', 'Ketika aku sampai di stasiun, keretanya sudah berangkat.'),
    say(['由', '这儿', '往', '东', '走', '五', '分钟', '就', '到', '了', '。'], 'From here, walk east for five minutes and you\'re there.', 'Dari sini jalan ke timur lima menit sudah sampai.'),
    say(['随着', '年龄', '增长', '，', '他', '变', '得', '越', '来', '越', '安静', '。'], 'As he got older, he became quieter and quieter.', 'Seiring bertambahnya usia, dia makin pendiam.'),
    say(['等', '你', '放假', '了', '，', '我们', '一起', '去', '旅游', '。'], 'When your holidays start, let\'s travel together.', 'Nanti kalau kamu libur, kita jalan-jalan bersama.'),
  ],
  259: [
    say(['请', '将', '手机', '关', '上', '。'], 'Please switch off your phone.', 'Mohon matikan ponsel Anda.'),
    say(['这', '件', '事', '由', '我', '负责', '。'], 'I\'m in charge of this matter.', 'Urusan ini aku yang bertanggung jawab.'),
    say(['我', '的', '钥匙', '叫', '谁', '拿', '走', '了', '？'], 'Who took my keys?', 'Kunciku diambil siapa?'),
    say(['蛋糕', '让', '弟弟', '吃', '完', '了', '。'], 'The cake was all eaten by my younger brother.', 'Kuenya dihabiskan adikku.'),
  ],
  260: [
    say(['由于', '天气', '原因', '，', '航班', '推迟', '了', '。'], 'Because of the weather, the flight was delayed.', 'Karena cuaca, penerbangannya ditunda.'),
    say(['由于', '工作', '关系', '，', '他', '经常', '去', '上海', '。'], 'Because of work, he often goes to Shanghai.', 'Karena urusan pekerjaan, dia sering ke Shanghai.'),
  ],
  261: [
    say(['对于', '这个', '问题', '，', '大家', '的', '看法', '不', '一样', '。'], 'People see this question differently.', 'Mengenai soal ini, pendapat orang berbeda-beda.'),
    say(['我', '想', '与', '你们', '交', '个', '朋友', '。'], 'I\'d like to make friends with you.', 'Aku ingin berteman dengan kalian.'),
  ],
  262: [
    say(['作为', '留学生', '，', '我', '很', '想', '了解', '中国', '文化', '。'], 'As an international student, I really want to understand Chinese culture.', 'Sebagai mahasiswa asing, aku ingin sekali memahami budaya China.'),
    say(['请', '按', '顺序', '排队', '。'], 'Please queue in order.', 'Silakan antre sesuai urutan.'),
    say(['我们', '按照', '老师', '的', '要求', '完成', '了', '作业', '。'], 'We did the homework as the teacher asked.', 'Kami mengerjakan PR sesuai permintaan guru.'),
  ],
  263: [
    say(['大家', '讨论', '并', '同意', '了', '这个', '计划', '。'], 'Everyone discussed and agreed to this plan.', 'Semua membahas dan menyetujui rencana ini.'),
    say(['她', '的', '声音', '小', '而', '清楚', '。'], 'Her voice is soft but clear.', 'Suaranya pelan tapi jelas.'),
    say(['老师', '与', '学生', '都', '来', '了', '。'], 'Both the teachers and the students came.', 'Guru dan murid semuanya datang.'),
  ],
  264: [
    say(['我', '每', '天', '上', '四', '节', '课', '，', '此外', '还', '要', '去', '打工', '。'], 'I have four classes a day; besides that I also work part-time.', 'Sehari aku ada empat jam pelajaran, selain itu juga kerja paruh waktu.'),
    say(['北方', '冬天', '很', '冷', '，', '而', '南方', '比较', '暖和', '。'], 'Winter in the north is very cold, while the south is fairly warm.', 'Musim dingin di utara sangat dingin, sedangkan di selatan cukup hangat.'),
    say(['既然', '你', '不', '舒服', '，', '就', '别', '去', '了', '。'], 'Since you\'re not feeling well, don\'t go.', 'Karena kamu tidak enak badan, tidak usah pergi.'),
    say(['他', '忙', '得', '甚至', '没', '时间', '吃', '饭', '。'], 'He\'s so busy he doesn\'t even have time to eat.', 'Dia sibuk sampai-sampai tidak sempat makan.'),
    say(['这个', '菜', '很', '好吃', '，', '不过', '有点儿', '辣', '。'], 'This dish is tasty, but a bit spicy.', 'Masakan ini enak, tapi agak pedas.'),
    say(['他', '通过', '了', '考试', '，', '并且', '得', '了', '高', '分', '。'], 'He passed the exam, and got a high score too.', 'Dia lulus ujian, dan nilainya tinggi pula.'),
  ],
  265: [
    say(['他', '不光', '会', '唱', '歌', '，', '还', '会', '跳舞', '。'], 'He can not only sing, but dance too.', 'Dia bukan cuma bisa bernyanyi, tapi juga menari.'),
    say(['这里', '不仅', '风景', '好', '，', '交通', '也', '方便', '。'], 'The scenery here is not only good, the transport is convenient too.', 'Di sini bukan hanya pemandangannya bagus, transportasinya juga mudah.'),
    say(['我', '今天', '要', '买', '菜', '，', '另外', '还', '要', '去', '银行', '。'], 'I\'m buying groceries today, and I also have to go to the bank.', 'Hari ini aku belanja sayur, selain itu juga harus ke bank.'),
    say(['要是', '你', '有', '空', '，', '就', '来', '我', '家', '吧', '。'], 'If you\'re free, come to my place.', 'Kalau kamu ada waktu, datanglah ke rumahku.'),
    say(['他', '每', '天', '坚持', '锻炼', '，', '因此', '身体', '很', '好', '。'], 'He exercises every day, so he\'s very healthy.', 'Dia rajin berolahraga setiap hari, karena itu badannya sehat.'),
    say(['由于', '下', '大', '雨', '，', '比赛', '推迟', '了', '。'], 'Because of the heavy rain, the match was postponed.', 'Karena hujan lebat, pertandingannya ditunda.'),
    say(['天气', '不', '好', '，', '加上', '路上', '堵车', '，', '我们', '迟到', '了', '。'], 'The weather was bad, and on top of that there was traffic, so we were late.', 'Cuacanya buruk, ditambah lagi jalannya macet, jadi kami terlambat.'),
  ],
  266: [
    say(['我', '买', '了', '苹果', '，', '香蕉', '，', '西瓜', '等', '水果', '。'], 'I bought apples, bananas, watermelons and other fruit.', 'Aku membeli apel, pisang, semangka, dan buah lainnya.'),
    say(['参加', '者', '请', '八', '点', '前', '到', '。'], 'Participants, please arrive before eight.', 'Para peserta diharap datang sebelum jam delapan.'),
    say(['这', '是', '我们', '公司', '的', '成功', '之', '路', '。'], 'This is our company\'s road to success.', 'Inilah jalan sukses perusahaan kami.'),
    say(['你', '放心', '，', '我', '一定', '按时', '完成', '就是', '。'], 'Don\'t worry; I\'ll definitely finish on time, that\'s all.', 'Tenang saja, aku pasti selesai tepat waktu.'),
  ],
  267: [
    say(['啊', '，', '下', '雪', '了', '！'], 'Oh, it\'s snowing!', 'Wah, turun salju!'),
    say(['嗯', '，', '我', '知道', '了', '。'], 'Mm, I see.', 'Hmm, aku mengerti.'),
  ],
  268: [
    say(['他', '喝', '了', '一', '大', '杯', '水', '。'], 'He drank a big glass of water.', 'Dia minum segelas besar air.'),
    say(['我', '买', '了', '两', '小', '盒', '巧克力', '。'], 'I bought two small boxes of chocolates.', 'Aku membeli dua kotak kecil cokelat.'),
  ],
  269: [
    say(['他', '一', '字', '一', '句', '地', '读', '课文', '。'], 'He reads the text word by word, sentence by sentence.', 'Dia membaca teks kata demi kata, kalimat demi kalimat.'),
    say(['从', '家', '到', '公司', '，', '一', '来', '一', '回', '要', '两', '个', '小时', '。'], 'From home to the company and back takes two hours.', 'Dari rumah ke kantor, pulang-pergi dua jam.'),
  ],
  271: [
    say(['孩子', '们', '有', '说', '有', '笑', '地', '走', '进', '了', '教室', '。'], 'The children walked into the classroom talking and laughing.', 'Anak-anak masuk kelas sambil bercanda dan tertawa.'),
    say(['这个', '地方', '有', '山', '有', '水', '，', '风景', '很', '美', '。'], 'This place has mountains and water; the scenery is beautiful.', 'Tempat ini ada gunung ada air, pemandangannya indah.'),
  ],
  272: [
    say(['别', '着急', '，', '现在', '出发', '还', '来得及', '。'], 'Don\'t worry; if we leave now we\'ll still make it.', 'Jangan khawatir, berangkat sekarang masih sempat.'),
    say(['时间', '不够', '了', '，', '我', '来不及', '吃', '早饭', '了', '。'], 'There isn\'t enough time; I won\'t have time for breakfast.', 'Waktunya tidak cukup, aku tidak sempat sarapan.'),
  ],
  273: [
    say(['你', '别', '急', '，', '时间', '有的', '是', '。'], 'Don\'t rush; there\'s plenty of time.', 'Jangan terburu-buru, waktunya masih banyak.'),
    say(['这', '种', '水果', '我们', '那儿', '有的', '是', '。'], 'We have loads of this fruit where I\'m from.', 'Buah ini banyak sekali di tempat kami.'),
  ],
  274: [
    say(['他', '还', '没', '到', '，', '说', '不', '定', '路上', '堵车', '了', '。'], 'He hasn\'t arrived; maybe there\'s traffic.', 'Dia belum sampai, jangan-jangan jalannya macet.'),
    say(['明天', '去', '不', '去', '，', '现在', '还', '说', '不', '定', '。'], 'Whether I\'ll go tomorrow isn\'t certain yet.', 'Besok pergi atau tidak, belum pasti.'),
  ],
  275: [
    say(['我', '不', '怎么', '喜欢', '吃', '辣', '的', '。'], 'I don\'t much like spicy food.', 'Aku kurang suka makanan pedas.'),
    say(['这个', '电影', '不', '怎么', '有意思', '。'], 'This film isn\'t very interesting.', 'Film ini kurang menarik.'),
  ],
  276: [
    say(['他', '没有', '马上', '拒绝', '，', '就是', '说', '，', '你', '还', '有', '机会', '。'], 'He didn\'t say no straight away, which means you still have a chance.', 'Dia tidak langsung menolak, artinya kamu masih punya kesempatan.'),
    say(['飞机', '推迟', '了', '三', '个', '小时', '，', '这', '就是', '说', '，', '我们', '得', '在', '机场', '等到', '晚上', '。'], 'The plane is delayed three hours, which means we\'ll have to wait at the airport till evening.', 'Pesawatnya ditunda tiga jam, artinya kita harus menunggu di bandara sampai malam.'),
  ],
  277: [
    say(['天气', '一', '天', '比', '一', '天', '暖和', '。'], 'The weather is getting warmer day by day.', 'Cuaca makin hari makin hangat.'),
    say(['他', '的', '表演', '一', '次', '比', '一', '次', '好', '。'], 'Each of his performances is better than the last.', 'Penampilannya makin lama makin bagus.'),
  ],
  278: [
    say(['在', '学习', '方面', '，', '他', '从来', '不', '让', '父母', '担心', '。'], 'When it comes to studying, he never makes his parents worry.', 'Dalam hal belajar, dia tidak pernah membuat orang tuanya khawatir.'),
    say(['在', '生活', '方面', '，', '我', '已经', '习惯', '了', '这里', '。'], 'In daily life, I\'ve already got used to it here.', 'Dalam hal kehidupan sehari-hari, aku sudah terbiasa di sini.'),
  ],
  279: [
    say(['这个', '房间', '够', '大', '的', '。'], 'This room is plenty big.', 'Kamar ini cukup besar.'),
    say(['今天', '真', '够', '冷', '的', '。'], 'It\'s really cold today.', 'Hari ini dingin sekali.'),
  ],
  280: [
    say(['这里', '的', '东西', '很', '便宜', '，', '拿', '水果', '来说', '，', '一', '斤', '才', '三', '块', '钱', '。'], 'Things here are cheap; take fruit, for example — only three kuai a jin.', 'Barang di sini murah; misalnya buah, sejin cuma tiga kuai.'),
    say(['我们', '班', '的', '同学', '都', '很', '努力', '，', '拿', '李明', '来说', '，', '他', '每', '天', '六', '点', '就', '起床', '读书', '。'], 'Everyone in our class works hard; take Li Ming — he\'s up at six every day to read.', 'Teman sekelas kami rajin semua; misalnya Li Ming, tiap hari jam enam sudah bangun membaca.'),
  ],
  281: [
    say(['我', '以后', '再', '也', '不', '迟到', '了', '。'], 'I\'ll never be late again.', 'Aku tidak akan terlambat lagi.'),
    say(['毕业', '以后', '，', '我', '再', '也', '没', '见', '过', '他', '。'], 'After graduating I never saw him again.', 'Setelah lulus, aku tidak pernah bertemu dia lagi.'),
  ],
  282: [
    say(['这个', '字', '我', '怎么', '也', '记', '不', '住', '。'], 'However hard I try, I can\'t remember this character.', 'Aksara ini bagaimanapun tidak bisa kuingat.'),
    say(['我', '怎么', '都', '没', '想', '到', '他', '会', '来', '。'], 'I never imagined he would come.', 'Aku sama sekali tidak menyangka dia akan datang.'),
  ],
  283: [
    say(['他', '为了', '学', '好', '中文', '而', '来', '到', '中国', '。'], 'He came to China in order to learn Chinese well.', 'Dia datang ke China demi belajar bahasa Mandarin.'),
    say(['我们', '不', '能', '为了', '工作', '而', '忘', '了', '家人', '。'], 'We mustn\'t forget our families for the sake of work.', 'Jangan demi pekerjaan kita melupakan keluarga.'),
  ],
  284: [
    say(['时间', '不', '多', '了', '，', '能', '复习', '一点儿', '是', '一点儿', '。'], 'There\'s not much time; whatever I can revise counts.', 'Waktunya tidak banyak, bisa belajar sedikit pun lumayan.'),
    say(['钱', '不', '多', '，', '能', '省', '一', '块', '是', '一', '块', '。'], 'Money is tight; every kuai saved counts.', 'Uangnya tidak banyak, hemat satu kuai pun lumayan.'),
  ],
  285: [
    say(['一', '次', '考试', '没', '考', '好', '，', '有', '什么', '好', '难过', '的', '？'], 'You did badly in one exam — what\'s there to be sad about?', 'Cuma sekali ujian kurang bagus, apa yang perlu disedihkan?'),
    say(['这', '件', '事', '没', '什么', '好', '担心', '的', '。'], 'There\'s nothing to worry about.', 'Soal ini tidak ada yang perlu dikhawatirkan.'),
  ],
  286: [
    say(['工作', '是', '工作', '，', '生活', '是', '生活', '。'], 'Work is work, and life is life.', 'Kerja ya kerja, hidup ya hidup.'),
    say(['他', '是', '他', '，', '我', '是', '我', '，', '我们', '不', '一样', '。'], 'He\'s him and I\'m me; we\'re different.', 'Dia ya dia, aku ya aku, kami berbeda.'),
  ],
  287: [
    say(['这个', '会', '很', '重要', '，', '你', '去', '也', '得', '去', '，', '不', '去', '也', '得', '去', '。'], 'This meeting is important; you have to go whether you like it or not.', 'Rapat ini penting, mau tidak mau kamu harus datang.'),
    say(['这些', '药', '你', '喝', '也', '得', '喝', '，', '不', '喝', '也', '得', '喝', '。'], 'You have to take this medicine whether you like it or not.', 'Obat ini mau tidak mau harus kamu minum.'),
  ],
  288: [
    say(['你', '有', '什么', '想法', '，', '直接', '说', '就是', '了', '。'], 'If you have an idea, just say it.', 'Kalau ada ide, bilang saja.'),
    say(['你', '放心', '，', '我', '明天', '早', '一点儿', '来', '就是', '了', '。'], 'Don\'t worry; I\'ll just come a bit earlier tomorrow.', 'Tenang saja, besok aku datang lebih awal.'),
  ],
  289: [
    say(['还', '大学生', '呢', '，', '这么', '简单', '的', '字', '都', '不', '会', '写', '。'], 'And he calls himself a university student — he can\'t even write such a simple character.', 'Katanya mahasiswa, aksara segampang ini saja tidak bisa menulis.'),
    say(['还', '大', '酒店', '呢', '，', '服务', '这么', '差', '。'], 'Call this a grand hotel? The service is so poor.', 'Katanya hotel besar, pelayanannya buruk begini.'),
  ],
  290: [
    say(['我', '不', '饿', '，', '你', '吃', '你', '的', '吧', '。'], 'I\'m not hungry; you go ahead and eat.', 'Aku tidak lapar, kamu makan saja.'),
    say(['我', '自己', '看', '看', '，', '你', '忙', '你', '的', '吧', '。'], 'I\'ll look around myself; you carry on with your work.', 'Aku lihat-lihat sendiri, kamu lanjutkan saja kesibukanmu.'),
  ],
  291: [
    say(['让', '你', '休息', '你', '就', '休息', '，', '别', '再', '工作', '了', '。'], 'If you\'re told to rest, then rest; stop working.', 'Disuruh istirahat ya istirahat, jangan kerja lagi.'),
    say(['叫', '你', '穿', '厚', '一点儿', '你', '就', '穿', '，', '外面', '很', '冷', '。'], 'If you\'re told to wear something warmer, then do it; it\'s cold out.', 'Disuruh pakai baju tebal ya pakai, di luar dingin.'),
  ],
  292: [
    say(['今天', '说', '什么', '也', '得', '把', '作业', '写', '完', '。'], 'Whatever happens, I must finish my homework today.', 'Bagaimanapun, hari ini PR harus selesai.'),
    say(['朋友', '结婚', '，', '我', '怎么', '也', '得', '去', '一', '趟', '。'], 'A friend is getting married; I simply have to go.', 'Teman menikah, bagaimanapun aku harus datang.'),
  ],
  293: [
    say(['贵', '就', '贵', '一点儿', '吧', '，', '质量', '好', '就', '行', '。'], 'So it\'s a bit expensive — never mind, the quality is good.', 'Mahal sedikit ya sudahlah, yang penting kualitasnya bagus.'),
    say(['远', '就', '远', '吧', '，', '环境', '好', '最', '重要', '。'], 'So it\'s far — never mind; a good environment matters most.', 'Jauh ya sudahlah, lingkungan yang baik paling penting.'),
  ],
  294: [
    say(['这', '件', '衣服', '好看', '是', '好看', '，', '可是', '太', '贵', '了', '。'], 'This piece of clothing does look nice, but it\'s too expensive.', 'Baju ini memang bagus, tapi terlalu mahal.'),
    say(['我', '去', '是', '去', '了', '，', '但', '没', '见', '到', '他', '。'], 'I did go, but I didn\'t see him.', 'Aku memang pergi, tapi tidak bertemu dia.'),
  ],
  295: [
    say(['今天', '热', '死', '了', '。'], 'It\'s boiling today.', 'Hari ini panas sekali.'),
    say(['我', '饿', '死', '了', '，', '快', '吃', '饭', '吧', '。'], 'I\'m starving; let\'s eat.', 'Aku lapar sekali, ayo makan.'),
    say(['他', '咳嗽', '得', '很', '厉害', '。'], 'He\'s coughing terribly.', 'Batuknya parah sekali.'),
  ],
  296: [
    say(['这么', '多', '菜', '，', '我们', '吃', '得', '了', '吗', '？'], 'Can we manage all this food?', 'Makanan sebanyak ini, kita bisa habiskan?'),
    say(['我', '明天', '有', '事', '，', '去', '不', '了', '了', '。'], 'I have something on tomorrow; I can\'t make it.', 'Besok aku ada urusan, tidak bisa datang.'),
  ],
  297: [
    say(['难道', '你', '忘', '了', '吗', '？'], 'Surely you haven\'t forgotten?', 'Masa kamu lupa?'),
    say(['这么', '重要', '的', '事', '，', '难道', '你', '不', '知道', '吗', '？'], 'Something this important — surely you know?', 'Hal sepenting ini, masa kamu tidak tahu?'),
  ],
  298: [
    say(['谁', '不', '想', '去', '旅游', '？'], 'Who doesn\'t want to travel?', 'Siapa yang tidak mau jalan-jalan?'),
    say(['我', '哪儿', '有时', '间', '看', '电影', '啊', '？'], 'Where would I find time to see a film?', 'Mana ada waktu aku menonton film?'),
    say(['他', '怎么', '会', '不', '知道', '呢', '？'], 'How could he not know?', 'Mana mungkin dia tidak tahu?'),
  ],
  299: [
    say(['你', '把', '桌子', '擦', '一', '擦', '。'], 'Give the table a wipe.', 'Lap mejanya sebentar.'),
    say(['他', '把', '衣服', '整理', '了', '整理', '。'], 'He tidied up his clothes a bit.', 'Dia merapikan bajunya sedikit.'),
  ],
  300: [
    say(['我', '把', '钥匙', '忘', '了', '。'], 'I forgot my keys.', 'Kunciku ketinggalan.'),
    say(['他', '把', '旧', '车', '卖', '了', '。'], 'He sold his old car.', 'Dia menjual mobil lamanya.'),
  ],
  301: [
    say(['老师', '把', '课文', '读', '了', '两', '遍', '。'], 'The teacher read the text twice.', 'Guru membaca teks itu dua kali.'),
    say(['他', '把', '这个', '问题', '考虑', '了', '好', '几', '天', '。'], 'He thought about this problem for several days.', 'Dia memikirkan masalah ini beberapa hari.'),
  ],
  302: [
    say(['请', '把', '垃圾', '往', '这边', '扔', '。'], 'Please throw the rubbish over this way.', 'Tolong buang sampahnya ke arah sini.'),
    say(['你', '要', '把', '这', '件', '事', '认真', '考虑', '一下', '。'], 'You need to think this over carefully.', 'Hal ini harus kamu pikirkan baik-baik.'),
  ],
  303: [
    say(['我', '的', '伞', '让', '人', '拿', '走', '了', '。'], 'My umbrella was taken by someone.', 'Payungku diambil orang.'),
    say(['蛋糕', '叫', '弟弟', '吃', '完', '了', '。'], 'The cake was all eaten by my younger brother.', 'Kuenya dihabiskan adikku.'),
  ],
  304: [
    say(['老师', '表扬', '他', '帮助', '了', '同学', '。'], 'The teacher praised him for helping a classmate.', 'Guru memuji dia karena membantu teman sekelas.'),
    say(['妈妈', '批评', '我', '不', '按时', '睡觉', '。'], 'Mum tells me off for not going to bed on time.', 'Ibu memarahiku karena tidak tidur tepat waktu.'),
  ],
  305: [
    say(['大家', '选', '他', '当', '班', '长', '。'], 'Everyone chose him as class monitor.', 'Semua memilihnya jadi ketua kelas.'),
    say(['那', '位', '老师', '收', '我', '为', '学生', '。'], 'That teacher took me on as a student.', 'Guru itu menerimaku sebagai muridnya.'),
  ],
  306: [
    say(['这', '次', '旅行', '使', '我', '了解', '了', '中国', '。'], 'This trip helped me understand China.', 'Perjalanan ini membuatku memahami China.'),
    say(['他', '的话', '让', '我', '很', '感动', '。'], 'His words moved me deeply.', 'Kata-katanya membuatku terharu.'),
  ],
  307: [
    say(['坐', '公交车', '不如', '坐', '地铁', '快', '。'], 'Taking the bus isn\'t as fast as the metro.', 'Naik bus tidak secepat naik kereta bawah tanah.'),
    say(['我', '的', '中文', '不如', '他', '好', '。'], 'My Chinese isn\'t as good as his.', 'Bahasa Mandarinku tidak sebagus dia.'),
  ],
  308: [
    say(['跟', '去年', '相比', '，', '今年', '的', '游客', '多', '了', '很', '多', '。'], 'Compared with last year, there are many more tourists this year.', 'Dibandingkan tahun lalu, wisatawan tahun ini jauh lebih banyak.'),
    say(['跟', '大', '城市', '相比', '，', '这里', '的', '生活', '更', '安静', '。'], 'Compared with big cities, life here is quieter.', 'Dibandingkan kota besar, hidup di sini lebih tenang.'),
  ],
  309: [
    say(['没有', '人', '不', '喜欢', '他', '。'], 'Everybody likes him.', 'Tidak ada orang yang tidak suka dia.'),
    say(['这', '件', '事', '我', '不', '能', '不', '告诉', '你', '。'], 'I have to tell you about this.', 'Hal ini harus kuberitahukan kepadamu.'),
  ],
  310: [
    say(['我', '不', '是', '不', '想', '去', '，', '而', '是', '没有', '时间', '。'], 'It\'s not that I don\'t want to go; I don\'t have time.', 'Bukannya aku tidak mau pergi, tapi tidak ada waktu.'),
    say(['他', '不', '是', '我', '哥哥', '，', '而', '是', '我', '叔叔', '。'], 'He\'s not my older brother but my uncle.', 'Dia bukan kakakku, melainkan pamanku.'),
  ],
  311: [
    say(['这个', '手机', '既', '便宜', '又', '好', '用', '。'], 'This phone is both cheap and easy to use.', 'Ponsel ini murah dan juga mudah dipakai.'),
    say(['运动', '既', '能', '锻炼', '身体', '，', '也', '能', '让', '人', '放松', '。'], 'Exercise both keeps you fit and helps you relax.', 'Olahraga bisa menyehatkan badan, juga membuat rileks.'),
  ],
  312: [
    say(['来', '中国', '一', '方面', '是', '为了', '学习', '，', '另', '一', '方面', '是', '想', '了解', '中国', '文化', '。'], 'I came to China partly to study, and partly to understand Chinese culture.', 'Aku datang ke China di satu sisi untuk belajar, di sisi lain ingin memahami budaya China.'),
    say(['打工', '一', '方面', '能', '锻炼', '自己', '，', '另', '一', '方面', '能', '积累', '经验', '。'], 'Part-time work trains you on the one hand, and builds experience on the other.', 'Kerja paruh waktu di satu sisi melatih diri, di sisi lain menambah pengalaman.'),
  ],
  313: [
    say(['找', '工作', '首先', '要', '了解', '自己', '，', '其次', '要', '了解', '公司', '。'], 'In job hunting, first know yourself, and second know the company.', 'Mencari kerja, pertama harus kenal diri sendiri, kedua kenal perusahaannya.'),
    say(['学', '汉语', '首先', '要', '多', '听', '，', '其次', '要', '多', '说', '。'], 'In learning Chinese, first listen a lot, and second speak a lot.', 'Belajar bahasa Mandarin, pertama banyak mendengar, kedua banyak berbicara.'),
  ],
  314: [
    say(['首先', '打开', '电脑', '，', '然后', '输', '入', '密码', '。'], 'First turn on the computer, then enter the password.', 'Pertama nyalakan komputer, lalu masukkan kata sandi.'),
    say(['校长', '首先', '表示', '欢迎', '，', '然后', '介绍', '了', '学校', '的', '情况', '。'], 'The principal first welcomed everyone, then introduced the school.', 'Kepala sekolah pertama-tama menyambut, lalu memperkenalkan sekolah.'),
  ],
  315: [
    say(['外面', '下', '起', '了', '大', '雨', '，', '于是', '我们', '决定', '不', '出去', '了', '。'], 'It started pouring outside, so we decided not to go out.', 'Di luar hujan deras, maka kami memutuskan tidak keluar.'),
    say(['他', '对', '中国', '文化', '很', '感兴趣', '，', '于是', '开始', '学', '中文', '。'], 'He was very interested in Chinese culture, so he started learning Chinese.', 'Dia tertarik pada budaya China, maka mulai belajar bahasa Mandarin.'),
  ],
  316: [
    say(['他', '很', '忙', '，', '周末', '甚至', '都', '在', '加班', '。'], 'He\'s very busy; he even works overtime at weekends.', 'Dia sibuk sekali, akhir pekan pun lembur.'),
    say(['她', '高兴', '得', '甚至', '哭', '了', '。'], 'She was so happy she even cried.', 'Dia senang sampai-sampai menangis.'),
  ],
  317: [
    say(['这', '家', '饭馆', '不仅', '菜', '好吃', '，', '而且', '价格', '便宜', '。'], 'This restaurant\'s food is not only tasty but also cheap.', 'Restoran ini bukan hanya enak, tapi juga murah.'),
    say(['他', '不光', '自己', '学', '，', '还', '帮助', '别的', '同学', '。'], 'He doesn\'t just study himself; he helps other classmates too.', 'Dia bukan cuma belajar sendiri, tapi juga membantu teman lain.'),
  ],
  318: [
    say(['他', '顺利', '毕业', '了', '，', '并且', '找', '到', '了', '好', '工作', '。'], 'He graduated smoothly, and found a good job too.', 'Dia lulus dengan lancar, dan mendapat pekerjaan bagus.'),
    say(['我们', '讨论', '了', '这个', '问题', '，', '并且', '找', '到', '了', '解决', '的', '办法', '。'], 'We discussed this problem and found a solution.', 'Kami membahas masalah ini, dan menemukan jalan keluarnya.'),
  ],
  319: [
    say(['他', '连', '自己', '的', '名字', '都', '写', '不', '好', '，', '更', '别', '说', '写', '文章', '了', '。'], 'He can\'t even write his own name well, let alone an essay.', 'Menulis namanya sendiri saja belum bagus, apalagi menulis karangan.'),
    say(['这个', '问题', '连', '老师', '都', '不', '知道', '，', '我', '更', '不', '知道', '了', '。'], 'Even the teacher doesn\'t know the answer, so I certainly don\'t.', 'Guru saja tidak tahu, apalagi aku.'),
  ],
  320: [
    say(['周末', '他', '不', '是', '在', '家', '看', '书', '，', '就是', '去', '打', '球', '。'], 'At weekends he\'s either reading at home or playing ball.', 'Akhir pekan kalau tidak membaca di rumah, dia main bola.'),
    say(['这', '几', '天', '不', '是', '刮', '风', '，', '就是', '下雨', '。'], 'These past few days it\'s either windy or raining.', 'Beberapa hari ini kalau tidak berangin, ya hujan.'),
  ],
  321: [
    say(['尽管', '工作', '很', '累', '，', '但是', '他', '很', '开心', '。'], 'Although work is tiring, he\'s very happy.', 'Meskipun pekerjaannya melelahkan, dia senang.'),
    say(['尽管', '天气', '不', '好', '，', '可是', '来', '的', '人', '很', '多', '。'], 'Although the weather was bad, lots of people came.', 'Walaupun cuacanya buruk, yang datang banyak.'),
  ],
  322: [
    say(['他', '准备', '得', '很', '认真', '，', '然而', '还是', '没有', '通过', '。'], 'He prepared carefully; however, he still didn\'t pass.', 'Dia sudah bersiap dengan sungguh-sungguh, namun tetap tidak lulus.'),
    say(['大家', '都', '以为', '他', '会', '来', '，', '然而', '他', '没', '来', '。'], 'Everyone thought he\'d come; however, he didn\'t.', 'Semua mengira dia akan datang, namun dia tidak datang.'),
  ],
  323: [
    say(['这', '件', '衣服', '很', '好看', '，', '不过', '有点儿', '贵', '。'], 'This piece of clothing looks nice, but it\'s a bit expensive.', 'Baju ini bagus, cuma agak mahal.'),
    say(['我', '很', '想', '帮', '你', '，', '不过', '我', '现在', '没', '时间', '。'], 'I\'d love to help you, but I don\'t have time now.', 'Aku ingin sekali membantumu, cuma sekarang tidak ada waktu.'),
  ],
  324: [
    say(['这个', '房子', '大', '是', '大', '，', '就是', '离', '公司', '太', '远', '。'], 'This flat is big all right, but it\'s too far from the office.', 'Rumah ini besar sih besar, cuma terlalu jauh dari kantor.'),
    say(['他', '聪明', '是', '聪明', '，', '不过', '不', '太', '努力', '。'], 'He\'s clever all right, but not very hardworking.', 'Dia pintar sih pintar, tapi kurang rajin.'),
  ],
  325: [
    say(['快', '一点儿', '走', '，', '否则', '就', '迟到', '了', '。'], 'Walk faster, otherwise we\'ll be late.', 'Jalan lebih cepat, kalau tidak kita terlambat.'),
    say(['你', '要', '多', '复习', '，', '否则', '会', '忘记', '的', '。'], 'You need to revise more, otherwise you\'ll forget.', 'Kamu harus sering mengulang, kalau tidak akan lupa.'),
  ],
  326: [
    say(['要是', '明天', '不', '下雨', '，', '我们', '就', '去', '爬', '山', '。'], 'If it doesn\'t rain tomorrow, we\'ll go climbing.', 'Kalau besok tidak hujan, kita naik gunung.'),
    say(['要是', '你', '有', '问题', '，', '就', '给', '我', '打电话', '。'], 'If you have a problem, call me.', 'Kalau ada masalah, telepon aku.'),
  ],
  327: [
    say(['要是', '你', '想', '去', '，', '就', '早', '一点儿', '买', '票', '，', '否则', '就', '买', '不', '到', '了', '。'], 'If you want to go, buy tickets early, otherwise there won\'t be any.', 'Kalau mau pergi, beli tiketnya lebih awal, kalau tidak nanti kehabisan.'),
    say(['要是', '累', '了', '就', '休息', '一下', '，', '否则', '身体', '会', '受不了', '。'], 'If you\'re tired, take a rest, otherwise your body won\'t cope.', 'Kalau capek, istirahat sebentar, kalau tidak badanmu tidak kuat.'),
  ],
  328: [
    say(['不管', '天气', '怎么样', '，', '他', '都', '坚持', '跑步', '。'], 'Whatever the weather, he keeps up his running.', 'Bagaimanapun cuacanya, dia tetap lari.'),
    say(['不管', '你', '去', '不', '去', '，', '我', '都', '去', '。'], 'Whether you go or not, I\'m going.', 'Kamu pergi atau tidak, aku tetap pergi.'),
  ],
  329: [
    say(['无论', '遇到', '什么', '困难', '，', '我们', '都', '不', '放弃', '。'], 'Whatever difficulties we meet, we won\'t give up.', 'Apa pun kesulitannya, kami tidak akan menyerah.'),
    say(['无论', '多', '忙', '，', '他', '每', '天', '都', '给', '家', '里', '打电话', '。'], 'However busy he is, he phones home every day.', 'Sesibuk apa pun, dia menelepon ke rumah setiap hari.'),
  ],
  330: [
    say(['既然', '你', '已经', '决定', '了', '，', '就', '去', '做', '吧', '。'], 'Since you\'ve already decided, go and do it.', 'Karena kamu sudah memutuskan, lakukanlah.'),
    say(['既然', '来', '了', '，', '就', '多', '住', '几', '天', '。'], 'Since you\'re here, stay a few more days.', 'Karena sudah datang, tinggallah beberapa hari lagi.'),
  ],
  331: [
    say(['由于', '准备', '得', '很', '好', '，', '因此', '比赛', '很', '顺利', '。'], 'Because we prepared well, the match went smoothly.', 'Karena persiapannya matang, pertandingannya berjalan lancar.'),
    say(['他', '对', '京剧', '很', '感兴趣', '，', '因此', '参加', '了', '这个', '活动', '。'], 'He\'s very interested in Peking opera, so he joined this event.', 'Dia tertarik pada opera Beijing, karena itu ikut acara ini.'),
  ],
  332: [
    say(['你', '把', '电话', '号码', '留下', '，', '好', '让', '我', '联系', '你', '。'], 'Leave your phone number so that I can contact you.', 'Tinggalkan nomor teleponmu supaya aku bisa menghubungimu.'),
    say(['我们', '早', '一点儿', '出发', '，', '好', '在', '中午', '前', '到', '。'], 'Let\'s set off a bit earlier so that we arrive before noon.', 'Kita berangkat lebih awal supaya sampai sebelum siang.'),
  ],
  333: [
    say(['即使', '明天', '下雨', '，', '我', '也', '要', '去', '。'], 'Even if it rains tomorrow, I\'m going.', 'Biarpun besok hujan, aku tetap pergi.'),
    say(['即使', '工作', '很', '忙', '，', '也', '要', '注意', '休息', '。'], 'Even when work is busy, you should make sure to rest.', 'Walaupun pekerjaan sibuk, tetap harus istirahat.'),
  ],
  334: [
    say(['就是', '大家', '都', '反对', '，', '我', '也', '要', '试', '一', '试', '。'], 'Even if everyone is against it, I want to give it a try.', 'Biarpun semua menentang, aku tetap mau mencoba.'),
    say(['就是', '不', '睡觉', '，', '我', '也', '要', '把', '这', '本', '书', '看', '完', '。'], 'Even if I don\'t sleep, I\'ll finish this book.', 'Biarpun tidak tidur, buku ini akan kuselesaikan.'),
  ],
  335: [
    say(['你', '不', '去', '我', '去', '。'], 'If you\'re not going, I\'ll go.', 'Kamu tidak pergi, aku yang pergi.'),
    say(['有', '事', '打电话', '。'], 'Call if anything comes up.', 'Ada apa-apa, telepon saja.'),
  ],
  336: [
    say(['你', '不', '说', '我', '也', '知道', '。'], 'Even if you don\'t say it, I know.', 'Kamu tidak bilang pun aku tahu.'),
    say(['今天', '不', '睡觉', '也', '要', '把', '作业', '写', '完', '。'], 'Even if I don\'t sleep today, I\'ll finish my homework.', 'Hari ini biar tidak tidur, PR harus selesai.'),
  ],
  337: [
    say(['教室', '里', '有', '二', '十', '来', '个', '学生', '。'], 'There are twenty-odd students in the classroom.', 'Di ruang kelas ada dua puluhan murid.'),
    say(['这', '条', '鱼', '有', '十', '来', '斤', '重', '。'], 'This fish weighs ten-odd jin.', 'Ikan ini beratnya sepuluh jin lebih.'),
  ],
  338: [
    say(['我们', '大约', '八', '点', '出发', '。'], 'We\'ll set off at about eight.', 'Kita berangkat sekitar jam delapan.'),
    say(['他', '三', '十', '岁', '左右', '。'], 'He\'s about thirty.', 'Umurnya sekitar tiga puluh tahun.'),
    say(['新年', '前后', '火车', '票', '很', '难', '买', '。'], 'Train tickets are hard to buy around New Year.', 'Sekitar tahun baru tiket kereta susah dibeli.'),
  ],
  339: [
    say(['三', '点', '一', '四'], '3.14', 'Tiga koma satu empat'),
    say(['三', '分', '之', '一', '的', '同学', '去', '过', '上海', '。'], 'A third of the students have been to Shanghai.', 'Sepertiga murid pernah ke Shanghai.'),
    say(['百', '分', '之', '八', '十', '的', '人', '同意', '这个', '办法', '。'], 'Eighty per cent of people agree with this plan.', 'Delapan puluh persen orang setuju dengan cara ini.'),
    say(['今年', '的', '游客', '是', '去年', '的', '两', '倍', '。'], 'This year\'s tourists are double last year\'s.', 'Wisatawan tahun ini dua kali lipat tahun lalu.'),
  ],
  340: [
    say(['每', '一', '个', '句子', '里头', '，', '都', '有', '作者', '的', '感情', '和', '文化', '。'], 'Inside every sentence are the writer’s feelings and culture.', 'Di dalam setiap kalimat ada perasaan dan budaya penulisnya.'),
    say(['那', '本', '书', '里头', '是', '不', '是', '有', '一', '封', '信', '？'], 'Is there a letter inside that book?', 'Apakah di dalam buku itu ada sepucuk surat?'),
  ],
  341: [
    say(['居民', '之间', '应该', '彼此', '帮助', '。'], 'Residents should help each other.', 'Para penghuni harus saling membantu.'),
    say(['没有', '想', '到', '社区', '生活', '如此', '热闹', '。'], 'I didn\'t expect community life to be so lively.', 'Tak kusangka kehidupan di kompleks begitu ramai.'),
    say(['本', '社区', '下', '个', '月', '将', '进行', '装修', '。'], 'This community will be renovated next month.', 'Kompleks ini akan direnovasi bulan depan.'),
  ],
  342: [
    say(['我', '每', '天', '早上', '吃', '一', '根', '油条', '。'], 'I eat a fried dough stick every morning.', 'Setiap pagi aku makan satu cakwe.'),
    say(['他', '送', '了', '我', '一', '束', '花', '。'], 'He gave me a bunch of flowers.', 'Dia memberiku seikat bunga.'),
    say(['丽娜', '去', '书店', '买', '了', '最后', '一', '册', '。'], 'Rina bought the last copy at the bookshop.', 'Rina membeli eksemplar terakhir di toko buku.'),
    say(['这', '朵', '花', '是', '紫', '的', '。'], 'This flower is purple.', 'Bunga ini ungu.'),
    say(['雅加达', '办', '过_guo', '一', '届', '亚运会', '。'], 'Jakarta once hosted an Asian Games.', 'Jakarta pernah menjadi tuan rumah Asian Games.'),
    say(['草地', '上', '有', '两', '匹', '马', '。'], 'There are two horses on the grass.', 'Ada dua ekor kuda di padang rumput.'),
    say(['这', '批', '大米', '是', '昨天', '到', '的', '。'], 'This batch of rice arrived yesterday.', 'Beras gelombang ini tiba kemarin.'),
    say(['秘书', '戴', '着', '一', '副', '眼镜', '。'], 'The secretary wears a pair of glasses.', 'Sekretaris itu memakai sebuah kacamata.'),
    say(['这个', '节目', '一共', '有', '几', '集', '？'], 'How many episodes does this programme have?', 'Acara ini ada berapa episode?'),
    say(['天上', '有', '一', '架', '飞机', '。'], 'There is a plane in the sky.', 'Ada sebuah pesawat di langit.'),
    say(['天上', '有', '很', '多', '颗', '星星', '。'], 'There are lots of stars in the sky.', 'Di langit ada banyak bintang.'),
    say(['我', '在', '北京', '住', '了', '两', '周', '。'], 'I stayed in Beijing for two weeks.', 'Aku tinggal di Beijing selama dua minggu.'),
    say(['山', '上', '有', '一', '群', '猴子', '。'], 'There is a troop of monkeys on the hill.', 'Di gunung ada sekelompok monyet.'),
    say(['我', '买', '了', '一', '支', '毛笔', '。'], 'I bought a writing brush.', 'Aku membeli sebatang kuas tulis.'),
  ],
  343: [
    say(['她', '看', '了', '我', '一', '眼', '，', '没有', '说', '什么', '。'], 'She glanced at me and said nothing.', 'Dia melirikku sekilas dan tidak berkata apa-apa.'),
    say(['大家', '看', '了', '一', '眼', '下面', '的', '大', '海', '，', '都', '觉得', '很', '值得', '。'], 'Everyone glanced down at the sea and felt it had been worth it.', 'Semua orang melirik laut di bawah dan merasa semuanya sepadan.'),
  ],
  344: [
    say(['熬夜', '对', '身体', '的', '影响', '相当', '大', '。'], 'Staying up late is quite bad for you.', 'Begadang cukup merugikan tubuh.'),
    say(['户外', '运动', '的', '效果', '格外', '好', '。'], 'Outdoor exercise works especially well.', 'Olahraga di luar ruangan hasilnya sangat baik.'),
    say(['她', '对', '自己', '的', '要求', '过于', '严格', '。'], 'She is overly strict with herself.', 'Dia terlalu keras terhadap dirinya sendiri.'),
    say(['早上', '运动', '的', '人', '较', '多', '。'], 'Relatively more people exercise in the morning.', 'Orang yang berolahraga di pagi hari relatif lebih banyak.'),
    say(['今天', '的', '天气', '极其', '热', '。'], 'Today\'s weather is extremely hot.', 'Cuaca hari ini sangat panas.'),
    say(['今天', '可', '热', '了', '！'], 'It\'s really hot today!', 'Hari ini panas sekali!'),
  ],
  345: [
    say(['丽娜', '即将', '离开', '北京', '。'], 'Rina is about to leave Beijing.', 'Rina akan segera meninggalkan Beijing.'),
    say(['她', '曾经', '在', '这', '家', '公司', '打工', '。'], 'She once worked part-time at this company.', 'Dia pernah bekerja paruh waktu di perusahaan ini.'),
    say(['这', '是', '我', '一生', '中', '最', '难忘', '的', '时刻', '。'], 'This is the most unforgettable moment of my life.', 'Ini momen paling tak terlupakan dalam hidupku.'),
    say(['听', '到', '电话', '，', '她', '连忙', '站', '了', '起来', '。'], 'Hearing the phone, she promptly stood up.', 'Mendengar telepon, dia langsung berdiri.'),
    say(['李明', '始终', '支持', '她', '。'], 'Li Ming has supported her all along.', 'Li Ming selalu mendukungnya.'),
    say(['她', '早已', '打包', '好', '了', '行李', '。'], 'She packed her luggage long ago.', 'Dia sudah lama selesai berkemas.'),
    say(['她', '急忙', '跑', '到', '车站', '。'], 'She hurried to the station.', 'Dia buru-buru berlari ke stasiun.'),
    say(['她', '渐渐', '习惯', '了', '北京', '的', '生活', '。'], 'She gradually got used to life in Beijing.', 'Perlahan-lahan dia terbiasa dengan kehidupan di Beijing.'),
    say(['经理', '希望', '她', '尽快', '开始', '工作', '。'], 'The manager hopes she can start work as soon as possible.', 'Manajer berharap dia bisa mulai bekerja secepatnya.'),
    say(['你', '别', '着急', '，', '他', '早晚', '会', '明白', '的', '。'], 'Don’t worry, he’ll understand sooner or later.', 'Jangan cemas, cepat atau lambat dia akan mengerti.'),
    say(['有', '问题', '请', '立刻', '告诉', '我', '。'], 'If there\'s a problem, tell me at once.', 'Kalau ada masalah, segera beri tahu aku.'),
  ],
  346: [
    say(['他们', '通常', '觉得', '自己', '年轻', '，', '身体', '没有', '问题', '。'], 'They usually think they are young and fine.', 'Mereka biasanya merasa masih muda dan sehat.'),
    say(['很', '多', '年轻', '人', '时常', '熬夜', '。'], 'Many young people often stay up late.', 'Banyak anak muda sering begadang.'),
    say(['她', '老是', '说', '错', '。'], 'She was always making mistakes.', 'Dia selalu salah bicara.'),
  ],
  347: [
    say(['请', '大家', '尽量', '提前', '十', '分钟', '到', '。'], 'Please try to arrive ten minutes early.', 'Mohon sebisa mungkin datang sepuluh menit lebih awal.'),
    say(['第', '一', '天', '上午', '，', '总', '经理', '将', '亲自', '来', '跟', '大家', '见面', '。'], 'On the first morning, the general manager will come to meet everyone in person.', 'Pada pagi hari pertama, direktur utama akan datang sendiri menemui semua orang.'),
  ],
  348: [
    say(['会议', '一', '结束', '，', '双方', '便', '签订', '了', '协议', '。'], 'As soon as the meeting ended, the two sides signed the agreement.', 'Begitu rapat selesai, kedua pihak menandatangani perjanjian.'),
    say(['这', '条', '铁路', '一旦', '开通', '，', '去', '万隆', '就', '方便', '多', '了', '。'], 'Once this railway opens, getting to Bandung will be much easier.', 'Begitu rel ini dibuka, ke Bandung jauh lebih mudah.'),
  ],
  349: [
    say(['有的', '人', '觉得', '失眠', '是', '小', '问题', '，', '似乎', '不用', '管', '。'], 'Some people think sleeplessness is a small problem that needs no attention.', 'Ada yang menganggap susah tidur masalah kecil yang tidak perlu diurus.'),
    say(['她', '似乎', '有点儿', '不', '开心', '。'], 'She seems a little unhappy.', 'Dia sepertinya agak tidak senang.'),
    say(['回', '到', '故乡', '，', '她', '仿佛', '回', '到', '了', '小时候', '。'], 'Back in her hometown, she felt as if she were a child again.', 'Kembali ke kampung halaman, dia seolah-olah kembali ke masa kecil.'),
  ],
  350: [
    say(['我', '昨天', '买', '的', '，', '今天', '居然', '就', '到', '了', '。'], 'I ordered yesterday and, to my surprise, it came today.', 'Aku pesan kemarin, tak disangka hari ini sudah sampai.'),
    say(['颜色', '不', '对', '，', '我', '根本', '不', '喜欢', '。'], 'The colour\'s wrong; I don\'t like it at all.', 'Warnanya salah, aku sama sekali tidak suka.'),
    say(['毕竟', '她', '在', '北京', '生活', '了', '两', '年', '。'], 'After all, she has lived in Beijing for two years.', 'Bagaimanapun juga, dia sudah tinggal di Beijing dua tahun.'),
    say(['你', '别', '送', '我', '了', '，', '反正', '很', '近', '。'], 'Don\'t see me off, it\'s close anyway.', 'Tidak usah mengantarku, lagi pula dekat.'),
    say(['他', '说', '今天', '会', '下雨', '，', '果然', '下雨', '了', '。'], 'He said it would rain today, and sure enough it did.', 'Dia bilang hari ini akan hujan, dan benar saja hujan.'),
    say(['这', '几', '天', '的', '工作', '简直', '太', '多', '了', '。'], 'There has simply been too much work these days.', 'Pekerjaan beberapa hari ini benar-benar terlalu banyak.'),
    say(['这', '家', '店', '的', '东西', '绝对', '没有', '问题', '。'], 'This shop\'s goods are absolutely fine.', 'Barang toko ini benar-benar tidak bermasalah.'),
    say(['围巾', '的确', '很', '舒服', '。'], 'The scarf really is comfortable.', 'Syalnya memang nyaman.'),
    say(['他', '不但', '不', '生气', '，', '反而', '笑', '了', '。'], 'Far from getting angry, he laughed.', 'Dia bukannya marah, malah tertawa.'),
    say(['这', '件', '衣服', '大小', '刚好', '。'], 'This garment is just the right size.', 'Ukuran baju ini pas.'),
    say(['我', '白', '去', '了', '一', '趟', '。'], 'I made the trip for nothing.', 'Aku pergi sia-sia.'),
    say(['这', '个', '孩子', '可', '聪明', '了', '！'], 'This child is really clever!', 'Anak ini pintar sekali!'),
  ],
  351: [
    say(['自从', '上', '大学', '开始', '学', '中文', '，', '到', '现在', '已经', '六', '年', '了', '。'], 'It has been six years since I started learning Chinese at university.', 'Sudah enam tahun sejak saya mulai belajar bahasa Mandarin di universitas.'),
    say(['自从', '来', '到', '雅加达', '以后', '，', '她', '每', '天', '都', '很', '忙', '。'], 'Since coming to Jakarta she has been busy every day.', 'Sejak datang ke Jakarta, dia sibuk setiap hari.'),
  ],
  352: [
    say(['沿', '着', '这', '条', '路', '朝', '东', '走', '，', '就是', '我们', '的', '社区', '。'], 'Go east along this road and you reach our community.', 'Ikuti jalan ini ke arah timur, itulah kompleks kami.'),
    say(['大爷', '沿', '着', '河', '边', '慢', '慢', '地', '走', '。'], 'The old man walks slowly along the river.', 'Bapak tua itu berjalan pelan menyusuri tepi sungai.'),
  ],
  353: [
    say(['中介', '公司', '替', '很', '多', '小', '商人', '办理', '海关', '的', '各种', '事情', '。'], 'The agency handles customs for many small traders.', 'Perusahaan perantara mengurus bea cukai untuk banyak pedagang kecil.'),
    say(['不', '少', '客户', '同', '这', '家', '公司', '签', '了', '合同', '。'], 'Quite a few clients have signed contracts with this company.', 'Cukup banyak klien menandatangani kontrak dengan perusahaan ini.'),
    say(['今年', '进口', '的', '咖啡', '较', '去年', '多', '了', '两', '万', '吨', '。'], 'This year’s coffee imports are twenty thousand tons more than last year’s.', 'Impor kopi tahun ini dua puluh ribu ton lebih banyak dibanding tahun lalu.'),
  ],
  354: [
    say(['凭', '一', '个', '好', '故事', '，', '她', '的', '品牌', '在', '大众', '心里', '有', '了', '良好', '的', '形象', '。'], 'With one true story, her brand earned a good image with the public.', 'Berkat satu cerita nyata, mereknya mendapat citra yang baik di hati masyarakat.'),
    say(['凭', '这', '张', '票', '，', '你', '可以', '免费', '参观', '展览', '。'], 'With this ticket you can visit the exhibition for free.', 'Dengan tiket ini, kamu bisa mengunjungi pameran secara gratis.'),
  ],
  355: [
    say(['据', '海关', '最', '新', '的', '数字', '，', '今年', '中国', '进口', '的', '咖啡', '增加', '了', '。'], 'According to the latest customs figures, China’s coffee imports rose this year.', 'Menurut angka terbaru bea cukai, impor kopi Tiongkok tahun ini naik.'),
    say(['据', '我', '了解', '，', '这', '家', '中介', '公司', '的', '服务', '很', '好', '。'], 'As far as I know, this agency’s service is very good.', 'Sejauh yang kuketahui, layanan perusahaan perantara ini sangat baik.'),
  ],
  356: [
    say(['这个', '产品', '是', '依据', '印度尼西亚', '家庭', '的', '需要', '研发', '的', '。'], 'This product was developed based on the needs of Indonesian households.', 'Produk ini dikembangkan berdasarkan kebutuhan keluarga Indonesia.'),
    say(['我们', '依据', '顾客', '的', '意见', '改进', '了', '产品', '。'], 'We improved the product based on user feedback.', 'Kami menyempurnakan produk berdasarkan masukan pengguna.'),
  ],
  357: [
    say(['我', '负责', '写', '文章', '，', '以及', '翻译', '中文', '材料', '。'], 'I write articles and translate Chinese material.', 'Aku bertugas menulis artikel serta menerjemahkan bahan berbahasa Mandarin.'),
    say(['你', '同', '新', '同事', '一起', '去', '吧', '。'], 'Go together with the new colleague.', 'Pergilah bersama rekan baru.'),
  ],
  358: [
    say(['交通', '方便', '了', '，', '从而', '带动', '了', '当地', '农业', '的', '发展', '。'], 'Better transport has driven the growth of local farming.', 'Transportasi lebih baik, sehingga mendorong perkembangan pertanian setempat.'),
    say(['很', '多', '人', '家', '都', '住', '上', '了', '新', '房子', '，', '可见', '大家', '的', '生活', '变', '富', '了', '。'], 'Many families have moved into new houses, which shows life has become better off.', 'Banyak keluarga sudah menempati rumah baru, jelaslah hidup mereka makin makmur.'),
    say(['假如', '乡村', '也', '有', '好', '学校', '，', '会', '有', '更', '多', '人', '愿意', '回去', '。'], 'If the countryside had good schools, more people would be willing to go back.', 'Seandainya desa punya sekolah bagus, lebih banyak orang mau kembali.'),
    say(['总之', '，', '乡村', '的', '生活', '越', '来', '越', '好', '了', '。'], 'In short, life in the countryside keeps getting better.', 'Singkatnya, kehidupan di desa makin baik.'),
  ],
  359: [
    say(['夜市', '热闹', '得', '像', '过节', '似的', '。'], 'The night market is as lively as a festival.', 'Pasar malam ramai seperti hari raya.'),
    say(['她', '高兴', '得', '像', '孩子', '似的', '。'], 'She is as happy as a child.', 'Dia senang seperti anak kecil.'),
  ],
  360: [
    say(['我', '想', '来', '想', '去', '，', '决定', '去', '请教', '老师', '。'], 'After thinking it over and over, I decided to ask my teacher.', 'Setelah berpikir bolak-balik, saya memutuskan bertanya kepada guru.'),
    say(['考试', '以前', '，', '她', '紧张', '得', '走', '来', '走', '去', '。'], 'Before the exam she was so nervous she paced back and forth.', 'Sebelum ujian, dia gugup sampai mondar-mandir.'),
  ],
  361: [
    say(['开', '着', '开', '着', '，', '车', '就', '停', '下来', '了', '。'], 'You drive along, and then the car stops.', 'Sedang menyetir, mobilnya berhenti.'),
    say(['她', '走', '着', '走', '着', '，', '发现', '自己', '迷路', '了', '。'], 'She walked along and realised she was lost.', 'Sedang berjalan, dia sadar dirinya tersesat.'),
  ],
  362: [
    say(['长', '时间', '没', '日', '没', '夜', '地', '工作', '，', '对', '身体', '的', '影响', '相当', '大', '。'], 'Working day and night for a long time is very bad for you.', 'Bekerja siang malam dalam waktu lama sangat merugikan tubuh.'),
    say(['这个', '孩子', '说话', '没', '大', '没', '小', '。'], 'This child talks without respect for his elders.', 'Anak ini bicara tidak sopan kepada yang lebih tua.'),
  ],
  363: [
    say(['他', '是', '一', '个', '说', '干', '就', '干', '的', '人', '。'], 'He’s someone who acts as soon as he decides.', 'Dia orang yang begitu memutuskan langsung bertindak.'),
    say(['现在', '很', '多', '年轻', '人', '喜欢', '说', '走', '就', '走', '的', '旅行', '。'], 'Many young people now love spur-of-the-moment trips.', 'Sekarang banyak anak muda suka perjalanan yang begitu terpikir langsung berangkat.'),
  ],
  364: [
    say(['工作', '人员', '让', '我们', '自己', '摘', '了', '几', '个', '，', '甜', '得', '不得了', '。'], 'The staff let us pick a few ourselves, and they were incredibly sweet.', 'Petugas membolehkan kami memetik beberapa sendiri, manisnya luar biasa.'),
    say(['不得了', '了', '，', '猴子', '把', '我', '的', '包', '拿', '走', '了', '！'], 'Oh no, the monkey has taken my bag!', 'Gawat, monyet itu mengambil tasku!'),
  ],
  365: [
    say(['现场', '的', '医生', '说', '用', '不', '着_zhao2', '去', '医院', '，', '休息', '两', '天', '就', '好', '了', '。'], 'The doctor on site said there\'s no need for hospital; two days\' rest will do.', 'Dokter di lokasi bilang tidak perlu ke rumah sakit, istirahat dua hari saja.'),
    say(['你', '已经', '准备', '得', '很', '好', '了', '，', '用', '不', '着_zhao2', '担心', '。'], 'You\'re well prepared; no need to worry.', 'Kamu sudah siap sekali, tidak perlu khawatir.'),
  ],
  366: [
    say(['从', '顾客', '的', '意见', '来', '看', '，', '大家', '最', '喜欢', '它', '的', '大小', '和', '声音', '。'], 'Judging from users’ feedback, people like its size and quietness best.', 'Dilihat dari pendapat pengguna, yang paling disukai adalah ukuran dan suaranya.'),
    say(['从', '价格', '来', '看', '，', '这个', '手机', '很', '实用', '。'], 'In terms of price, this phone is good value.', 'Dilihat dari harganya, ponsel ini sangat praktis.'),
  ],
  367: [
    say(['大家', '做饭', '的', '做饭', '，', '聊', '天', '的', '聊', '天', '。'], 'Some cooked, some chatted.', 'Ada yang memasak, ada yang mengobrol.'),
    say(['孩子', '们', '跑', '的', '跑', '，', '跳', '的', '跳', '，', '热闹', '极', '了', '。'], 'The children ran and jumped about; it was really lively.', 'Anak-anak ada yang berlari, ada yang melompat, ramai sekali.'),
  ],
  368: [
    say(['来', '北京', '以来', '，', '我', '已经', '在', '这里', '生活', '了', '两', '年', '。'], 'Since I came to Beijing, I have lived here for two years.', 'Sejak datang ke Beijing, aku sudah tinggal di sini dua tahun.'),
    say(['来', '北京', '以来', '，', '她', '每', '天', '都', '写', '日记', '。'], 'Since coming to Beijing, she has written in her diary every day.', 'Sejak datang ke Beijing, dia menulis buku harian setiap hari.'),
  ],
  369: [
    say(['我们', '部门', '的', '团队', '由', '八', '个', '成员', '组成', '。'], 'Our team is made up of eight members.', 'Tim departemen kami terdiri dari delapan anggota.'),
    say(['这', '次', '考试', '由', '听力', '和', '阅读', '两', '部分', '组成', '。'], 'This exam is made up of two parts, listening and reading.', 'Ujian ini terdiri dari dua bagian, mendengar dan membaca.'),
  ],
  370: [
    say(['半夜', '醒', '来', '，', '我', '睡', '也', '不', '是', '，', '起', '也', '不', '是', '。'], 'I wake up in the night and can neither sleep nor get up.', 'Tengah malam terbangun, mau tidur tidak bisa, mau bangun juga tidak.'),
    say(['第', '一', '次', '发言', '以前', '，', '她', '紧张', '得', '坐', '也', '不', '是', '，', '站_stand', '也', '不', '是', '。'], 'Before speaking for the first time, she was so nervous she could neither sit nor stand.', 'Sebelum berbicara pertama kali, dia gugup sampai duduk salah, berdiri pun salah.'),
  ],
  371: [
    say(['这个', '孩子', '打', '也', '打', '不', '得_get', '，', '骂', '也', '骂', '不', '得_get', '。'], 'You can’t hit this child, and you can’t scold him.', 'Anak ini tidak boleh dipukul, tidak boleh dimarahi.'),
    say(['听', '到', '这个', '消息', '，', '她', '哭', '也', '哭', '不', '得_get', '，', '笑', '也', '笑', '不', '得_get', '。'], 'Hearing the news, she couldn’t cry and couldn’t laugh.', 'Mendengar kabar itu, dia tidak bisa menangis, tidak bisa tertawa.'),
  ],
  372: [
    say(['养', '宠物', '，', '开心', '是', '它', '，', '累', '也', '是', '它', '。'], 'Keeping a pet brings both the fun and the tiredness.', 'Memelihara hewan, senangnya karena dia, capeknya juga karena dia.'),
    say(['让', '我', '开心', '的', '是', '它', '，', '让', '我', '难过', '的', '也', '是', '它', '。'], 'It\'s what makes me happy, and it\'s also what makes me sad.', 'Yang membuatku senang itu dia, yang membuatku sedih juga dia.'),
  ],
  373: [
    say(['家', '里', '有', '一', '台', '旧', '计算机', '，', '放', '着', '也', '是', '放', '着', '。'], 'There was an old computer at home that was just sitting there.', 'Di rumah ada komputer lama yang toh cuma tersimpan.'),
    say(['我', '周末', '在', '家', '待', '着', '也', '是', '待', '着', '，', '可以', '帮', '你', '找', '朋友', '做', '问卷', '。'], 'I am only sitting at home at the weekend anyway, so I can find friends to fill in the questionnaire.', 'Akhir pekan aku toh cuma di rumah, jadi bisa bantu cari teman mengisi kuesioner.'),
  ],
  374: [
    say(['不管', '怎么', '说', '，', '孩子', '早晚', '要', '长_zhang', '大', '，', '要', '学', '会', '独立', '。'], 'Whatever you say, children will grow up sooner or later and must learn to be independent.', 'Bagaimanapun juga, cepat atau lambat anak akan dewasa dan harus belajar mandiri.'),
    say(['不管', '怎么', '说', '，', '骂', '孩子', '是', '没有', '用', '的', '。'], 'Anyway, scolding children is no use.', 'Bagaimanapun juga, memarahi anak tidak ada gunanya.'),
  ],
  375: [
    say(['真', '有', '你', '的', '！', '这', '篇', '文章', '一', '天', '就', '有', '一', '万', '多', '人', '看', '了', '。'], 'Well done you! Ten thousand people read the piece in one day.', 'Hebat kamu! Dalam sehari tulisan ini dibaca lebih dari sepuluh ribu orang.'),
    say(['真', '有', '她', '的', '，', '一', '个', '人', '就', '把', '展览', '准备', '好', '了', '。'], 'She’s amazing: she got the whole exhibition ready by herself.', 'Hebat dia, sendirian bisa menyiapkan seluruh pameran.'),
  ],
  376: [
    say(['吵', '什么', '吵', '，', '有', '事', '慢', '慢', '说', '。'], 'Stop arguing, talk it through calmly.', 'Jangan ribut, kalau ada masalah bicarakan pelan-pelan.'),
    say(['哭', '什么', '哭', '，', '明天', '再', '试', '一', '次', '。'], 'Stop crying, try again tomorrow.', 'Jangan menangis, besok coba lagi.'),
  ],
  377: [
    say(['什么', '客气', '不客气', '的', '，', '大家', '都', '是', '熟人', '。'], 'No need to be polite; we all know each other.', 'Tidak usah sungkan segala, kita semua kenalan.'),
    say(['什么', '麻烦', '不', '麻烦', '的', '，', '朋友', '就', '应该', '互相', '帮忙', '。'], 'It\'s no trouble at all; friends should help each other.', 'Tidak merepotkan sama sekali, teman memang harus saling membantu.'),
  ],
  378: [
    say(['反正', '有', '优惠', '，', '不', '买', '白', '不', '买', '。'], 'There\'s a discount anyway, so it\'d be silly not to buy.', 'Lagi pula ada promo, sayang kalau tidak beli.'),
    say(['这些', '点心', '是', '送', '的', '，', '不', '吃', '白', '不', '吃', '。'], 'These snacks are free, so we may as well eat them.', 'Kudapan ini gratis, sayang kalau tidak dimakan.'),
  ],
  379: [
    say(['我', '读', '来', '读', '去', '，', '就是', '不', '懂', '这个', '题目', '。'], 'However many times I read it, I just could not understand this question.', 'Berapa kali pun saya baca, tetap tidak mengerti soal ini.'),
    say(['他', '说', '来说', '去', '，', '都', '是', '那', '几', '句', '。'], 'However much he talks, it is always the same few sentences.', 'Berapa kali pun dia bicara, tetap kalimat yang itu-itu saja.'),
  ],
  380: [
    say(['以前', '，', '有的', '家庭', '里', '父母', '说', '什么', '就是', '什么', '。'], 'In the past, in some families whatever the parents said went.', 'Dulu, di sebagian keluarga apa kata orang tua itulah yang berlaku.'),
    say(['在', '这个', '家', '里', '，', '奶奶', '说', '什么', '就是', '什么', '。'], 'In this family, whatever Grandma says goes.', 'Di keluarga ini, apa kata nenek, itulah yang berlaku.'),
  ],
  381: [
    say(['为了', '这', '次', '演讲', '，', '她', '每', '天', '晚上', '一', '个', '人', '在', '宿舍', '认真', '地', '练习', '一', '个', '小时', '。'], 'For this speech she practised carefully alone in her dormitory for an hour every night.', 'Untuk pidato ini dia berlatih sungguh-sungguh sendirian di asrama satu jam setiap malam.'),
    say(['他', '昨天', '晚上', '一', '个', '人', '在', '图书馆', '认真', '地', '复习', '了', '三', '个', '小时', '。'], 'Last night he revised carefully alone in the library for three hours.', 'Tadi malam dia belajar sungguh-sungguh sendirian di perpustakaan selama tiga jam.'),
  ],
  382: [
    say(['翻译', '急', '不', '得_get', '，', '要', '多', '读', '，', '多', '想', '，', '多', '运用', '。'], 'Translation can’t be rushed; read, think and use the language a lot.', 'Menerjemahkan tidak bisa terburu-buru; harus banyak membaca, berpikir, dan menggunakan.'),
    say(['这', '种', '水', '喝', '不', '得_get', '，', '会', '生病', '的', '。'], 'This water mustn’t be drunk; it will make you ill.', 'Air ini tidak boleh diminum, nanti sakit.'),
  ],
  383: [
    say(['拿', '到', '冠军', '的', '时候', '，', '她', '高兴', '得', '不得了', '。'], 'When she won the title she was overjoyed.', 'Saat meraih juara dia sangat gembira.'),
    say(['比赛', '快', '结束', '的', '时候', '，', '我', '紧张', '得', '不得了', '。'], 'Near the end of the match I was terribly nervous.', 'Menjelang akhir pertandingan aku tegang sekali.'),
  ],
  384: [
    say(['有的', '火', '山', '到', '现在', '还', '没有', '安静', '下来', '。'], 'Some volcanoes have still not calmed down.', 'Sebagian gunung api sampai sekarang belum tenang.'),
    say(['太阳', '出来', '了', '，', '天', '亮', '了', '起来', '。'], 'The sun came out and it grew light.', 'Matahari muncul dan langit menjadi terang.'),
  ],
  385: [
    say(['我', '读', '第', '三', '个', '故事', '的', '时候', '，', '感动', '得', '流', '下', '了', '泪水', '。'], 'Reading the third story, I was so moved that I cried.', 'Saat membaca kisah ketiga, aku terharu sampai menangis.'),
    say(['他', '高兴', '得', '跳', '了', '起来', '。'], 'He was so happy he jumped up.', 'Dia sangat senang sampai melompat.'),
  ],
  386: [
    say(['雨', '下', '得', '街', '上', '的', '人', '都', '找', '地方', '躲', '了', '起来', '。'], 'It rained so hard that everyone in the street found somewhere to shelter.', 'Hujannya begitu deras sampai semua orang di jalan mencari tempat berteduh.'),
    say(['太阳', '晒', '得', '人', '眼睛', '都', '疼', '了', '。'], 'The sun is so strong your eyes hurt.', 'Matahari begitu terik sampai mata terasa sakit.'),
  ],
  387: [
    say(['他', '跑', '得', '满', '头', '大', '汗', '，', '终于', '在', '下雨', '前', '到', '了', '家', '。'], 'He ran till he was dripping with sweat and got home just before the rain.', 'Dia berlari sampai bercucuran keringat dan akhirnya tiba di rumah sebelum hujan.'),
    say(['她', '爬', '到', '山', '上', '，', '累', '得', '上', '气', '不', '接', '下', '气', '。'], 'She climbed the hill and was so tired she was gasping for breath.', 'Dia mendaki bukit sampai terengah-engah karena lelah.'),
  ],
  388: [
    say(['两', '个', '国家', '的', '手工', '都', '有着', '很', '长', '的', '历史', '。'], 'Handicrafts in both countries have a long history.', 'Kerajinan tangan di kedua negara punya sejarah panjang.'),
    say(['中国', '和', '印度尼西亚', '有着', '很', '长', '的', '友好', '历史', '。'], 'China and Indonesia have a long history of friendship.', 'Tiongkok dan Indonesia punya sejarah persahabatan yang panjang.'),
  ],
  389: [
    say(['名片', '上', '写', '有', '公司', '的', '名字', '和', '电话', '。'], 'The card has the company’s name and phone number on it.', 'Di kartu nama tertulis nama dan nomor telepon perusahaan.'),
    say(['门', '上', '写', '有', '主人', '家', '的', '名字', '。'], 'The family name is written on the door.', 'Di pintu tertulis nama keluarga pemilik.'),
  ],
  390: [
    say(['他', '把', '灯', '一', '关', '，', '很', '快', '就', '睡', '着_zhao2', '了', '。'], 'He switched off the light and soon fell asleep.', 'Dia mematikan lampu dan segera tertidur.'),
    say(['王', '老师', '把', '玻璃', '杯', '一', '放', '，', '孩子', '们', '就', '安静', '了', '。'], 'Teacher Wang set down the glass and the children went quiet.', 'Guru Wang meletakkan gelas kaca dan anak-anak langsung diam.'),
  ],
  391: [
    say(['学校', '把', '奖金', '都', '买', '了', '实验室', '的', '设备', '。'], 'The school spent all the prize money on lab equipment.', 'Sekolah membelanjakan seluruh hadiah uang untuk peralatan laboratorium.'),
    say(['他', '把', '旧', '手机', '换', '了', '一', '个', '新', '的', '。'], 'He traded his old phone for a new one.', 'Dia menukar ponsel lamanya dengan yang baru.'),
  ],
  392: [
    say(['她', '睡', '得', '太', '晚', '生病', '了', '。'], 'She went to bed too late and got ill.', 'Dia tidur terlalu larut lalu sakit.'),
    say(['他', '复习', '到', '很', '晚', '，', '第', '二', '天', '考试', '什么', '都', '想', '不', '起来', '。'], 'He revised till late, then could not remember anything in the exam.', 'Dia belajar sampai larut, lalu saat ujian tidak ingat apa-apa.'),
  ],
  393: [
    say(['哥哥', '大', '我', '三', '岁', '。'], 'My brother is three years older than me.', 'Kakakku tiga tahun lebih tua dariku.'),
    say(['他', '高', '我', '一', '头', '。'], 'He is a head taller than me.', 'Dia lebih tinggi satu kepala dariku.'),
  ],
  394: [
    say(['我', '的', '包', '被', '人', '给', '打开', '了', '。'], 'Someone opened my bag.', 'Tas saya dibuka orang.'),
    say(['我', '的', '钱', '包', '叫', '人', '给', '拿', '走', '了', '。'], 'Someone took my wallet.', 'Dompet saya diambil orang.'),
  ],
  395: [
    say(['她', '讲', '完', '以后', '，', '大家', '便', '一起', '鼓掌', '。'], 'When she finished, everyone applauded.', 'Setelah dia selesai, semua orang langsung bertepuk tangan.'),
    say(['他', '看', '我', '心情', '不', '好', '，', '便', '陪', '我', '聊', '了', '很', '久', '。'], 'Seeing I was feeling low, he stayed and talked with me for a long time.', 'Melihat suasana hatiku buruk, dia lalu menemaniku mengobrol lama.'),
  ],
  396: [
    say(['从前', '买', '东西', '，', '或是', '去', '商店', '，', '或是', '去', '市场', '。'], 'In the past, to buy things you went either to a shop or to a market.', 'Dulu untuk belanja orang entah ke toko atau ke pasar.'),
    say(['周末', '我', '或是', '在', '家', '看', '书', '，', '或是', '去', '公园', '走', '走', '。'], 'At weekends I either read at home or take a walk in the park.', 'Akhir pekan aku entah membaca di rumah atau jalan-jalan ke taman.'),
  ],
  397: [
    say(['一旦', '亏', '了', '钱', '，', '就', '很', '难', '再', '开始', '。'], 'Once you lose money, it’s hard to start again.', 'Sekali rugi, sulit untuk mulai lagi.'),
    say(['一旦', '做', '了', '决定', '，', '就', '要', '认真', '执行', '。'], 'Once a decision is made, it must be carried out properly.', 'Sekali keputusan dibuat, harus dilaksanakan dengan sungguh-sungguh.'),
  ],
  398: [
    say(['假如', '各行各业', '都', '能', '提前', '想', '办法', '，', '变化', '就', '不', '一定', '是', '不利', '的', '事情', '。'], 'If every sector can plan ahead, change need not be a bad thing.', 'Seandainya semua bidang bisa bersiap lebih awal, perubahan tidak harus merugikan.'),
    say(['假如', '有', '一', '天', '我', '有', '了', '孩子', '，', '说不定', '他们', '的', '想法', '又', '不', '一样', '了', '。'], 'If I have children one day, they will probably think differently again.', 'Seandainya suatu hari aku punya anak, mungkin pikiran mereka beda lagi.'),
  ],
  399: [
    say(['万一', '下雨', '，', '我们', '就', '不', '去', '了', '。'], 'If by any chance it rains, we won\'t go.', 'Kalau-kalau hujan, kita tidak jadi pergi.'),
    say(['万一', '找', '不', '到', '身份证', '，', '就', '马上', '给', '我', '打电话', '。'], 'If by any chance you can\'t find your ID card, call me right away.', 'Kalau sampai KTP-mu tidak ketemu, segera telepon aku.'),
  ],
  400: [
    say(['请', '大家', '尽量', '提前', '十', '分钟', '到', '，', '要', '不然', '会', '影响', '培训', '的', '安排', '。'], 'Please try to arrive ten minutes early, otherwise it will disrupt the schedule.', 'Mohon sebisa mungkin datang sepuluh menit lebih awal, kalau tidak akan mengganggu jadwal.'),
    say(['好好', '教', '他们', '吧', '，', '不然', '以后', '你', '的', '工作', '会', '更', '多', '。'], 'Teach them well, otherwise you’ll have more work later.', 'Ajari mereka baik-baik, kalau tidak nanti pekerjaanmu makin banyak.'),
  ],
  401: [
    say(['城市', '发达', '了', '，', '工作', '机会', '多', '，', '因而', '很', '多', '年轻', '人', '都', '来', '城市', '打工', '。'], 'The city has developed and has many jobs, so many young people come to work there.', 'Kota sudah maju dan banyak lapangan kerja, karena itu banyak anak muda datang bekerja di kota.'),
    say(['这里', '交通', '不', '方便', '，', '因而', '游客', '很', '少', '。'], 'Transport here is inconvenient, so there are few tourists.', 'Transportasi di sini tidak praktis, karena itu turis sedikit.'),
  ],
  402: [
    say(['一', '个', '上午', '就', '收集', '了', '九', '百', '多', '公斤', '垃圾', '，', '可见', '海', '边', '的', '污染', '有', '多', '严重', '。'], 'Over nine hundred kilos were collected in one morning, which shows how badly the beach is polluted.', 'Dalam satu pagi terkumpul lebih dari sembilan ratus kilo sampah; jelaslah betapa parah pencemaran pantai.'),
    say(['我们', '楼', '里', '已经', '有', '十', '几', '家', '开始', '分类', '了', '，', '可见', '一', '个', '人', '也', '能', '带', '动', '别人', '。'], 'A dozen families in our building have started sorting, which shows one person can get others going.', 'Belasan keluarga di gedung kami sudah memilah; jelaslah satu orang pun bisa menggerakkan orang lain.'),
  ],
  403: [
    say(['哪怕', '你', '不', '赞成', '别人', '的', '选择', '，', '也', '要', '尊重', '别人', '的', '权利', '。'], 'Even if you disagree with someone’s choice, you should respect their rights.', 'Sekalipun kamu tidak setuju dengan pilihan orang lain, kamu harus menghormati haknya.'),
    say(['哪怕', '他', '真', '的', '做', '错', '了', '，', '也', '应该', '由', '法院', '来', '判断', '。'], 'Even if he really did wrong, a court should decide.', 'Sekalipun dia benar-benar salah, pengadilanlah yang harus memutuskan.'),
  ],
  404: [
    say(['塑料', '对', '鱼', '不但', '没有', '好处', '，', '反而', '会', '危害', '它们', '的', '生存', '。'], 'Far from doing fish any good, plastic threatens their survival.', 'Plastik bukannya bermanfaat bagi ikan, malah membahayakan hidup mereka.'),
    say(['雨', '不但', '没有', '停', '，', '反而', '越', '下', '越', '大', '了', '。'], 'Far from stopping, the rain got heavier and heavier.', 'Hujan bukannya berhenti, malah makin deras.'),
  ],
  405: [
    say(['找', '工作', '不', '是', '光', '会', '考试', '就', '可以', '，', '还', '要', '会', '动手', '。'], 'Finding work isn’t just about passing exams; you also need to be good with your hands.', 'Mencari kerja bukan cuma soal pandai ujian, tetapi juga harus bisa praktik.'),
    say(['这个', '问题', '不', '是', '一', '个', '人', '就', '能', '解决', '的', '，', '还是', '需要', '大家', '帮忙', '。'], 'This problem can’t be solved by one person; it still needs everyone’s help.', 'Masalah ini bukan bisa diselesaikan satu orang, tetap perlu bantuan semua orang.'),
  ],
  406: [
    say(['学校', '设立', '这个', '班', '，', '为', '的', '是', '让', '学生', '毕业', '以后', '能', '更', '快', '就业', '。'], 'The school set up the class so that students can get jobs faster after graduating.', 'Sekolah membuka kelas ini agar siswa bisa lebih cepat mendapat pekerjaan setelah lulus.'),
    say(['她', '每', '天', '都', '练习', '中文', '，', '为', '的', '是', '将来', '能', '去', '中国', '留学', '。'], 'She practises Chinese every day so that she can study in China one day.', 'Dia berlatih bahasa Mandarin setiap hari agar kelak bisa kuliah di Tiongkok.'),
  ],
  407: [
    say(['没有', '这', '条', '地铁', '，', '就', '没有', '我们', '今天', '这么', '方便', '的', '生活', '。'], 'Without this metro line there\'d be no convenient life like ours today.', 'Tanpa MRT ini, tidak akan ada hidup senyaman sekarang.'),
    say(['没有', '工人', '们', '的', '努力', '，', '就', '没有', '这', '座', '大', '桥', '。'], 'Without the workers\' hard work there would be no bridge.', 'Tanpa kerja keras para pekerja, jembatan ini tidak akan ada.'),
  ],
  408: [
    say(['不', '尝', '不', '知道', '，', '这', '家', '的', '豆腐', '真', '好吃', '。'], 'You won\'t know till you try: this tofu is really good.', 'Tak dicoba tak tahu, tahu di sini benar-benar enak.'),
    say(['这', '件', '事', '很', '重要', '，', '不', '说', '不行', '。'], 'This matters; it has to be said.', 'Ini penting, harus dikatakan.'),
  ],
  409: [
    say(['这', '部', '电影', '再', '看', '几', '遍', '也', '不', '会', '觉得', '没意思', '。'], 'However many times I watch this film, it won\'t get boring.', 'Berapa kali pun ditonton, film ini tidak akan membosankan.'),
    say(['工作', '再', '忙', '，', '他', '也', '每', '个', '周末', '去', '看', '电影', '。'], 'However busy work is, he goes to the cinema every weekend.', 'Sesibuk apa pun pekerjaannya, dia tetap ke bioskop setiap akhir pekan.'),
  ],
  410: [
    say(['很', '多', '小', '岛', '却', '是', '无', '人', '岛', '。'], 'Many small islands, however, are uninhabited.', 'Tetapi banyak pulau kecil tak berpenghuni.'),
    say(['中国', '是', '一', '个', '多', '山', '的', '国家', '。'], 'China is a mountainous country.', 'Tiongkok adalah negara yang bergunung-gunung.'),
    say(['这个', '优惠', '超', '好', '。'], 'This offer is super good.', 'Promo ini super bagus.'),
    say(['你', '的', '衣服', '穿', '反', '了', '。'], 'You have your clothes on inside out.', 'Bajumu terbalik.'),
    say(['他', '在', '比赛', '中', '得', '了', '亚军', '。'], 'He came second in the competition.', 'Dia meraih juara kedua dalam pertandingan itu.'),
  ],
  411: [
    say(['本', '专业', '的', '课', '大都', '采用', '讨论', '式', '的', '教学', '方式', '。'], 'Most courses in this programme are taught through discussion.', 'Sebagian besar mata kuliah di program ini diajarkan dengan cara diskusi.'),
    say(['这', '种', '方式', '能', '激发', '学生', '的', '积极', '性', '。'], 'This approach sparks students’ enthusiasm.', 'Cara ini membangkitkan semangat mahasiswa.'),
    say(['各行各业', '都', '在', '走', '向', '现代', '化', '。'], 'Every sector is moving towards modernisation.', 'Semua bidang menuju modernisasi.'),
    say(['这', '是', '一', '家', '大型', '超市', '。'], 'This is a large supermarket.', 'Ini supermarket besar.'),
  ],
  412: [
    say(['大爷', '说', '还', '好', '来', '问', '了', '我', '，', '不然', '就', '被', '人家', '骗', '了', '。'], 'The old man said it was lucky he asked me, or he’d have been cheated.', 'Kakek bilang untung dia bertanya padaku, kalau tidak sudah ditipu orang.'),
    say(['这', '是', '人家', '的', '东西', '，', '我们', '不', '能', '随便', '拿', '。'], 'This belongs to someone else; we can’t just take it.', 'Ini barang orang lain, kita tidak boleh sembarangan mengambilnya.'),
  ],
  413: [
    say(['下班', '回', '家', '的', '路上', '，', '她', '买', '了', '几', '枝', '花', '。'], 'On the way home from work, she bought a few flowers.', 'Dalam perjalanan pulang kerja, dia membeli beberapa tangkai bunga.'),
    say(['请', '把', '那', '扇', '窗', '打开', '。'], 'Please open that window.', 'Tolong buka jendela itu.'),
    say(['这', '本', '书', '分', '上下', '两', '卷', '。'], 'This book comes in two volumes.', 'Buku ini terbagi dua jilid.'),
    say(['我', '买', '了', '一', '串', '香蕉', '。'], 'I bought a bunch of bananas.', 'Aku membeli satu sisir pisang.'),
    say(['桌子', '上', '有', '一', '滴', '水', '。'], 'There is a drop of water on the table.', 'Ada setetes air di atas meja.'),
  ],
  414: [
    say(['经过', '一', '番', '努力', '，', '他们', '终于', '找', '到', '了', '自己', '的', '渠道', '。'], 'After a lot of effort they finally found their own channels.', 'Setelah berusaha keras, akhirnya mereka menemukan saluran sendiri.'),
    say(['经过', '一', '番', '讨论', '，', '大家', '同意', '了', '这个', '计划', '。'], 'After a round of discussion, everyone agreed to the plan.', 'Setelah berdiskusi panjang, semua setuju dengan rencana ini.'),
  ],
  415: [
    say(['听说', '我', '拿', '了', '奖学金', '，', '同学', '们', '都', '特', '羡慕', '。'], 'When they heard I got a scholarship, my classmates were really envious.', 'Mendengar aku mendapat beasiswa, teman-teman sangat iri.'),
    say(['今年', '夏天', '异常', '炎热', '。'], 'This summer is unusually hot.', 'Musim panas tahun ini luar biasa panas.'),
    say(['医生', '说', '，', '她', '的', '损伤', '较为', '严重', '。'], 'The doctor said her injury was fairly serious.', 'Dokter bilang cederanya cukup parah.'),
  ],
  416: [
    say(['要', '读', '的', '东西', '净', '是', '理论', '，', '有点儿', '枯燥', '。'], 'The reading is nothing but theory, a bit dry.', 'Bacaannya melulu teori, agak membosankan.'),
    say(['大家', '分为', '几', '个', '小组', '，', '一同', '讨论', '一', '个', '问题', '。'], 'Everyone splits into groups to discuss a question together.', 'Semua dibagi menjadi kelompok untuk mendiskusikan satu soal bersama.'),
    say(['我们', '班', '的', '同学', '大都', '是', '学', '新闻', '的', '。'], 'Most of my classmates study journalism.', 'Teman sekelasku kebanyakan belajar jurnalistik.'),
  ],
  417: [
    say(['两', '家', '公司', '合并', '以后', '，', '问题', '不时', '出现', '。'], 'After the two companies merged, problems kept cropping up.', 'Setelah kedua perusahaan bergabung, masalah sesekali muncul.'),
    say(['新', '工厂', '仍旧', '有', '亏损', '。'], 'The new factory is still losing money.', 'Pabrik baru masih merugi.'),
    say(['她', '一向', '很', '重视', '职员', '的', '意见', '。'], 'She has always valued her staff\'s opinions.', 'Dia sejak dulu menghargai pendapat pegawai.'),
    say(['房东', '问', '她', '要不', '要', '租', '，', '她', '一时', '不', '知道', '怎么', '回答', '。'], 'When the landlord asked if she\'d take it, for a moment she didn\'t know what to say.', 'Waktu pemilik rumah bertanya mau disewa atau tidak, sesaat dia tidak tahu harus menjawab apa.'),
    say(['她', '现在', '依旧', '每', '个', '月', '去', '工厂', '。'], 'She still goes to the factory every month.', 'Sekarang dia tetap pergi ke pabrik setiap bulan.'),
  ],
  418: [
    say(['我', '一再', '提醒', '学生', '，', '论文', '的', '题目', '要', '小', '而', '具体', '。'], 'I keep reminding students that a thesis topic should be small and specific.', 'Aku berulang kali mengingatkan mahasiswa bahwa topik tesis harus kecil dan spesifik.'),
    say(['她', '再三', '检查', '以后', '，', '才', '把', '论文', '交', '了', '。'], 'Only after checking over and over did she hand in the thesis.', 'Setelah memeriksa berkali-kali, barulah dia menyerahkan tesisnya.'),
  ],
  419: [
    say(['我', '赶忙', '告诉', '他', '，', '这', '是', '骗子', '，', '千万', '不', '能', '上当', '。'], 'I quickly told him it was a swindler and he must not fall for it.', 'Aku buru-buru bilang itu penipu, jangan sampai tertipu.'),
    say(['有', '一', '天', '，', '一', '位', '大爷', '特地', '走', '了', '很', '远', '的', '路', '来', '找', '我', '。'], 'One day an old man came a long way specially to find me.', 'Suatu hari seorang kakek datang dari jauh khusus untuk menemuiku.'),
    say(['听', '到', '这里', '，', '她', '不禁', '笑', '了', '。'], 'At this point, she couldn’t help laughing.', 'Sampai di sini, dia tak tahan tertawa.'),
    say(['这些', '菜', '是', '我', '特意', '为', '你', '做', '的', '。'], 'I made these dishes especially for you.', 'Masakan ini sengaja kubuat untukmu.'),
    say(['孩子', '偷偷', '拿', '了', '妈妈', '的', '手机', '。'], 'The child secretly took his mum’s phone.', 'Anak itu diam-diam mengambil ponsel ibunya.'),
  ],
  420: [
    say(['成绩', '好', '的', '孩子', '未必', '素质', '高', '。'], 'Children with good marks don’t necessarily have the best qualities.', 'Anak yang nilainya bagus belum tentu kualitas dirinya tinggi.'),
    say(['夏令营', '未必', '不', '好', '，', '可以', '运动', '，', '也', '能', '认识', '新', '朋友', '。'], 'A summer camp isn’t necessarily bad; you can do sport and make friends.', 'Perkemahan belum tentu buruk; bisa berolahraga dan berkenalan dengan teman baru.'),
  ],
  421: [
    say(['她', '倒是', '对', '纪律', '要求', '很', '严格', '。'], 'She is, however, strict about discipline.', 'Namun dia sangat tegas soal disiplin.'),
    say(['如果', '大家', '都', '说', '需要', '，', '干脆', '明年', '一', '月', '就', '买', '。'], 'If everyone says we need them, we\'ll just buy them in January.', 'Kalau semua bilang perlu, sekalian saja beli bulan Januari.'),
    say(['我', '明明', '在', '家', '里', '。'], 'I was clearly at home.', 'Aku jelas-jelas di rumah.'),
    say(['总算', '下雨', '了', '。'], 'It\'s finally raining.', 'Akhirnya hujan.'),
    say(['我', '到', '车站', '的', '时候', '，', '车', '恰好', '来', '了', '。'], 'Just as I got to the stop, the bus came.', 'Pas aku sampai di halte, busnya datang.'),
  ],
  422: [
    say(['这', '家', '厂家', '于', '去年', '开始', '在', '网上', '卖', '咖啡', '。'], 'The firm began selling coffee online last year.', 'Perusahaan itu mulai menjual kopi lewat internet tahun lalu.'),
    say(['这', '次', '博览会', '于', '十', '月', '在', '北京', '举行', '。'], 'The expo is held in Beijing in October.', 'Ekspo ini diadakan di Beijing pada bulan Oktober.'),
  ],
  423: [
    say(['刚', '来', '中国', '时', '，', '我', '听', '不', '懂', '也', '说', '不', '好', '，', '至于', '写作', '，', '就', '更', '不行', '了', '。'], 'When I first came to China I couldn\'t understand or speak well; as for writing, that was even worse.', 'Saat baru tiba di Tiongkok aku tidak paham dan tidak lancar bicara; adapun menulis, lebih parah lagi.'),
    say(['新', '产品', '已经', '开始', '生产', '了', '，', '至于', '价格', '，', '现在', '还', '不', '能', '确定', '。'], 'The new product is in production; as for the price, it can\'t be fixed yet.', 'Produk baru sudah mulai diproduksi; adapun harganya, belum bisa dipastikan.'),
  ],
  424: [
    say(['因', '天气', '原因', '，', '今天', '的', '活动', '延期', '了', '。'], 'Because of the weather, today’s event has been postponed.', 'Karena cuaca, acara hari ini ditunda.'),
    say(['因', '工作', '需要', '，', '他', '下', '个', '月', '去', '上海', '。'], 'Because of work, he is going to Shanghai next month.', 'Karena keperluan pekerjaan, bulan depan dia ke Shanghai.'),
  ],
  425: [
    say(['除', '包装', '上', '有', '特殊', '要求', '外', '，', '打开', '的', '食品', '最好', '在', '三', '天', '内', '吃', '完', '。'], 'Unless the packet says otherwise, opened food is best eaten within three days.', 'Kecuali ada keterangan khusus, makanan yang dibuka sebaiknya dihabiskan dalam tiga hari.'),
    say(['除', '周末', '外', '，', '这', '家', '超市', '每', '天', '早上', '八', '点', '开', '门', '。'], 'Except at weekends, this supermarket opens at eight every morning.', 'Kecuali akhir pekan, supermarket ini buka jam delapan setiap pagi.'),
  ],
  426: [
    say(['本来', '学校', '说', '五', '月', '中旬', '给', '答复', '，', '不料', '后来', '又', '延期', '了', '。'], 'The university said it would reply in mid-May, but then it was put off.', 'Kampus bilang akan menjawab pertengahan Mei, tak disangka kemudian ditunda.'),
    say(['我', '以为', '今天', '能', '收到', '答复', '，', '不料', '又', '要', '等', '一', '个', '星期', '。'], 'I thought I’d get a reply today, but I have to wait another week.', 'Kukira hari ini dapat jawaban, tak disangka harus menunggu seminggu lagi.'),
  ],
  427: [
    say(['他们', '所', '研究', '的', '，', '是', '一', '种', '不', '怕', '盐', '的', '大米', '。'], 'What they research is a kind of rice that doesn\'t fear salt.', 'Yang mereka teliti adalah sejenis padi yang tidak takut garam.'),
    say(['这', '是', '我们', '所', '知道', '的', '全部', '情况', '。'], 'This is everything we know.', 'Ini seluruh keadaan yang kami ketahui.'),
  ],
  428: [
    say(['我', '昨天', '就', '把', '作业', '交', '给', '老师', '啦', '！'], 'I handed my homework to the teacher yesterday!', 'Kemarin aku sudah menyerahkan PR ke guru!'),
    say(['故事', '有', '不同', '的', '版本', '，', '这', '很', '正常', '嘛', '。'], 'Stories have different versions; that\'s only natural.', 'Cerita punya versi berbeda, itu wajar saja.'),
  ],
  429: [
    say(['住', '在', '家', '里', '也好', '，', '住', '在', '养老院', '也好', '，', '最', '重要', '的', '是', '有', '人', '关怀', '。'], 'Whether you live at home or in a care home, what matters most is that someone cares.', 'Entah tinggal di rumah atau di panti wreda, yang paling penting ada yang peduli.'),
    say(['房子', '小', '一点儿', '也好', '，', '打扫', '起来', '方便', '。'], 'A smaller flat is fine too; it’s easier to clean.', 'Rumah lebih kecil juga baik, lebih mudah dibersihkan.'),
  ],
  430: [
    say(['李明', '的', '奶奶', '问', '这', '问', '那', '，', '还', '问', '我', '属', '什么', '。'], 'Li Ming’s grandmother asked about this and that, even my zodiac year.', 'Nenek Li Ming bertanya ini itu, bahkan shio-ku.'),
    say(['过年', '以前', '，', '妈妈', '带', '着', '我', '买', '这', '买', '那', '。'], 'Before New Year, Mum took me to buy this and that.', 'Sebelum Tahun Baru, Ibu mengajakku membeli ini dan itu.'),
  ],
  431: [
    say(['小', '王', '左', '想', '右', '想', '，', '一直', '定', '不', '下来', '。'], 'Xiao Wang thought it over again and again and still couldn\'t decide.', 'Xiao Wang berpikir bolak-balik dan belum bisa memutuskan.'),
    say(['他', '左', '看', '右', '看', '，', '还是', '不', '知道', '选', '哪个', '岗位', '。'], 'He looked at them again and again and still didn\'t know which post to choose.', 'Dia melihat berulang kali dan tetap tidak tahu harus memilih posisi yang mana.'),
  ],
  432: [
    say(['直到', '六', '月', '下旬', '，', '我', '才', '好', '不', '容易', '等到', '了', '录取', '通知', '。'], 'Only in late June did I finally get the offer letter.', 'Baru akhir Juni aku akhirnya menerima surat penerimaan.'),
    say(['这个', '机会', '我', '好', '不', '容易', '才', '得到', '，', '一定', '要', '好好', '把握', '。'], 'I worked hard to get this chance; I must make the most of it.', 'Kesempatan ini kudapat dengan susah payah, harus kumanfaatkan baik-baik.'),
  ],
  433: [
    say(['她', '想', '了', '想', '说', '，', '那', '倒', '也', '是', '。'], 'She thought for a moment and said, that\'s true.', 'Dia berpikir sebentar lalu berkata, benar juga.'),
    say(['那', '倒', '是', '，', '你', '家乡', '这', '几', '年', '变化', '很', '大', '。'], 'That\'s true, your hometown has changed a lot in recent years.', 'Benar juga, kampung halamanmu banyak berubah beberapa tahun ini.'),
  ],
  434: [
    say(['太', '贵', '了', '，', '算了', '，', '我们', '不', '买', '了', '。'], 'It’s too expensive. Forget it, we won’t buy it.', 'Terlalu mahal. Sudahlah, kita tidak beli.'),
    say(['这些', '旧', '衣服', '没有', '人', '穿', '，', '送', '人', '算了', '。'], 'Nobody wears these old clothes; we might as well give them away.', 'Baju lama ini tidak ada yang pakai, diberikan ke orang saja.'),
  ],
  435: [
    say(['得了', '，', '别', '难过', '了', '，', '我', '帮', '你', '再', '看', '一', '遍', '。'], 'Come on, don\'t be upset; I\'ll look it over again for you.', 'Sudahlah, jangan sedih, aku bantu baca lagi.'),
    say(['翻译', '不', '好', '就', '自己', '改', '得了', '。'], 'If the translation isn\'t good, just fix it yourself.', 'Kalau terjemahannya kurang bagus, perbaiki sendiri saja.'),
  ],
  436: [
    say(['网友', '们', '你', '一', '句', '，', '我', '一', '句', '，', '很', '快', '就', '吵', '了', '起来', '。'], 'Users chimed in one after another and soon started arguing.', 'Warganet saling menimpali dan segera bertengkar.'),
    say(['大家', '你', '一', '个', '想法', '，', '我', '一', '个', '办法', '，', '很', '快', '就', '解决', '了', '问题', '。'], 'Everyone pitched in with ideas and soon solved the problem.', 'Semua orang saling memberi ide dan segera menyelesaikan masalahnya.'),
  ],
  437: [
    say(['在', '网上', '，', '东', '一', '条', '消息', '，', '西', '一', '条', '消息', '，', '很', '难', '区分', '真', '假', '。'], 'Online there\'s news here and news there, and it\'s hard to tell true from false.', 'Di internet kabar datang dari sana-sini, sulit membedakan benar dan palsu.'),
    say(['他', '的', '房间', '里', '，', '书', '东', '一', '本', '，', '西', '一', '本', '，', '到处', '都', '是', '。'], 'In his room, books are here and there, all over the place.', 'Di kamarnya, buku berserakan di mana-mana.'),
  ],
  438: [
    say(['到', '这个', '月', '底', '为止', '，', '你', '先', '读', '二', '十', '篇', '文献', '。'], 'By the end of this month, read twenty sources first.', 'Sampai akhir bulan ini, baca dulu dua puluh sumber.'),
    say(['她', '把', '稿子', '改', '了', '很', '多', '次', '，', '一直', '改', '到', '导师', '满意', '为止', '。'], 'She revised the draft many times, until her supervisor was satisfied.', 'Dia merevisi drafnya berkali-kali, sampai pembimbingnya puas.'),
  ],
  439: [
    say(['组', '长_zhang', '居然', '怪', '到', '我', '头', '上来', '了', '。'], 'The group leader actually pinned it on me.', 'Ketua kelompok malah menyalahkanku.'),
    say(['问题', '不', '是', '我', '造成', '的', '，', '怎么', '怪', '到', '我', '头', '上来', '了', '？'], 'I didn’t cause the problem, so why is it my fault now?', 'Bukan aku penyebab masalahnya, kok jadi salahku?'),
  ],
  440: [
    say(['不', '看', '不', '知道', '，', '一', '看', '真', '吃惊', '。'], 'You\'d never guess until you look, and then you\'re amazed.', 'Tidak dilihat tidak tahu, sekali dilihat sungguh kaget.'),
    say(['不', '学', '不', '知道', '，', '一', '学', '才', '知道', '科学', '这么', '有趣', '。'], 'You don\'t know until you learn: then you find science is so interesting.', 'Tidak belajar tidak tahu, setelah belajar baru tahu sains begitu menarik.'),
  ],
  441: [
    say(['好', '你', '个', '丽娜', '，', '以前', '上课', '你', '一', '句', '也', '不', '说', '，', '现在', '这么', '敢', '说', '了', '！'], 'Well look at you, Rina! You never said a word in class before, and now you speak up like this!', 'Wah kamu ini, Rina! Dulu di kelas tidak bicara sepatah kata pun, sekarang berani begini!'),
    say(['好', '你', '个', '李明', '，', '原来', '是', '你', '把', '我', '的', '书', '拿', '走', '了', '！'], 'So it was you, Li Ming! You took my book!', 'Oh jadi kamu, Li Ming! Kamu yang mengambil bukuku!'),
  ],
  442: [
    say(['早', '不', '碰', '，', '晚', '不', '碰', '，', '我', '刚', '写', '好', '你', '就', '碰', '了', '。'], 'Of all the times to knock it, right when I’d just finished writing.', 'Kenapa harus menyenggol sekarang, pas aku baru selesai menulis.'),
    say(['早', '不', '下雨', '，', '晚', '不', '下雨', '，', '我们', '刚', '出门', '就', '下', '起来', '了', '。'], 'Of all the times to rain, it started just as we went out.', 'Kenapa harus hujan sekarang, pas kami baru keluar rumah.'),
  ],
  443: [
    say(['很', '多', '孩子', '在', '河', '里', '游泳', '，', '看', '把', '他们', '高兴', '得', '，', '连', '饭', '都', '忘', '了', '吃', '。'], 'Lots of children were swimming in the river; look how happy they were, they even forgot to eat.', 'Banyak anak berenang di sungai; lihat betapa senangnya mereka, sampai lupa makan.'),
    say(['真', '的', '吗', '？', '看', '把', '你', '高兴', '得', '！'], 'Really? Look how happy you are!', 'Sungguh? Lihat betapa senangnya kamu!'),
  ],
  444: [
    say(['他', '放', '着', '新款', '的', '电饭锅', '不用', '，', '每', '天', '还是', '用', '旧', '的', '。'], 'He leaves the new rice cooker unused and still uses the old one every day.', 'Dia membiarkan penanak nasi baru tidak terpakai dan setiap hari tetap memakai yang lama.'),
    say(['你', '为什么', '放', '着', '电梯', '不', '坐', '，', '却', '要', '走', '楼梯', '？'], 'Why do you take the stairs when there\'s a lift right there?', 'Kenapa kamu tidak naik lift, malah naik tangga?'),
  ],
  445: [
    say(['做', '了', '就', '做', '了', '，', '我', '没有', '什么', '后悔', '的', '。'], 'What’s done is done; I have nothing to regret.', 'Yang sudah dilakukan ya sudah; aku tidak menyesal.'),
    say(['考试', '过去', '了', '就', '过去', '了', '，', '有', '什么', '好', '担心', '的', '？'], 'The exam is over, so it’s over; what is there to worry about?', 'Ujiannya sudah lewat ya sudah; apa yang perlu dikhawatirkan?'),
  ],
  446: [
    say(['他', '这', '也', '不', '吃', '，', '那', '也', '不', '喝', '，', '妈妈', '很', '着急', '。'], 'He won’t eat this or drink that, and his mum is worried.', 'Dia ini tidak mau makan, itu tidak mau minum, ibunya cemas.'),
    say(['父母', '这', '也', '不', '满意', '，', '那', '也', '不', '喜欢', '。'], 'The parents aren\'t satisfied with this or happy with that.', 'Orang tuanya tidak puas dengan ini, tidak suka dengan itu.'),
  ],
  447: [
    say(['我', '觉得', '，', '争吵', '归', '争吵', '，', '父母', '心疼', '孩子', '，', '这', '一', '点', '不', '会', '错', '。'], 'Arguments aside, parents love their children dearly; that much is certain.', 'Berselisih ya berselisih, orang tua sangat menyayangi anaknya, itu pasti.'),
    say(['吵架', '归', '吵架', '，', '他们', '还是', '很', '关心', '对方', '。'], 'Rows are rows, but they still care about each other.', 'Bertengkar ya bertengkar, tapi mereka tetap saling peduli.'),
  ],
  448: [
    say(['我', '跟', '你', '开玩笑', '呢', '！', '看', '你', '紧张', '的', '！'], 'I\'m only joking! Look how nervous you are!', 'Aku cuma bercanda! Lihat betapa gugupnya kamu!'),
    say(['不', '就是', '上台', '说', '了', '几', '句', '吗', '？', '看', '他', '得意', '的', '！'], 'He only said a few words on stage. Look how pleased with himself he is!', 'Cuma bicara beberapa kalimat di panggung kok. Lihat betapa bangganya dia!'),
  ],
  449: [
    say(['我', '一', '冲动', '就', '买', '了', '很', '多', '衣服', '，', '现在', '后悔', '透', '了', '。'], 'I bought lots of clothes on impulse and now I bitterly regret it.', 'Aku membeli banyak baju karena impulsif, sekarang sangat menyesal.'),
    say(['这个', '月', '的', '账单', '太', '多', '了', '，', '他', '烦', '透', '了', '。'], 'There were so many bills this month that he was fed up.', 'Tagihan bulan ini terlalu banyak, dia benar-benar kesal.'),
  ],
  450: [
    say(['一', '场', '大', '雨', '把', '小', '路', '变成', '了', '一', '条', '小', '河', '。'], 'One downpour turned the path into a stream.', 'Satu kali hujan lebat mengubah jalan setapak menjadi sungai kecil.'),
    say(['月亮', '把', '海', '水', '一点儿', '一点儿', '地', '吸', '向', '了', '自己', '。'], 'The moon pulls the seawater towards itself little by little.', 'Bulan menarik air laut sedikit demi sedikit ke arahnya.'),
  ],
  451: [
    say(['昨天', '晚上', '水', '进', '了', '一', '楼', '，', '把', '爸爸', '急', '得', '一', '晚上', '没有', '睡觉', '。'], 'Last night water came into the ground floor, and Dad was so worried he didn\'t sleep all night.', 'Tadi malam air masuk ke lantai satu, membuat Ayah cemas sampai tidak tidur semalaman.'),
    say(['消防', '人员', '的', '故事', '把', '大家', '感动', '哭', '了', '。'], 'The firefighters\' story moved everyone to tears.', 'Kisah para petugas pemadam kebakaran membuat semua orang terharu sampai menangis.'),
  ],
  452: [
    say(['房租', '一时', '高', '一时', '低', '，', '让', '大家', '很', '发愁', '。'], 'Rents go up one moment and down the next, which worries everyone.', 'Harga sewa sebentar naik sebentar turun, membuat semua orang pusing.'),
    say(['这', '几', '天', '天气', '一时', '冷', '一时', '热', '，', '要', '注意', '身体', '。'], 'The weather these days is cold one moment and hot the next; look after yourself.', 'Beberapa hari ini cuaca sebentar dingin sebentar panas, jaga kesehatan.'),
  ],
  453: [
    say(['放假', '第', '一', '天', '是', '出行', '高峰', '，', '路上', '常常', '堵车', '，', '所以', '要么', '早上', '六', '点', '以前', '出发', '，', '要么', '等到', '第', '二', '天', '。'], 'The first day is peak travel time, so either leave before six or wait a day.', 'Hari pertama libur adalah puncak perjalanan, jadi berangkatlah sebelum jam enam atau tunggu hari kedua.'),
    say(['我们', '要么', '坐', '火车', '，', '要么', '坐', '客车', '。'], 'We’ll either take the train or the coach.', 'Kita naik kereta atau naik bus.'),
  ],
  454: [
    say(['这', '座', '城市', '虽', '没有', '大', '海', '和', '高', '山', '，', '却', '率先', '看好', '了', '互联网', '。'], 'Although the city has no sea or mountains, it was the first to bet on the internet.', 'Meskipun kota itu tidak punya laut dan gunung, kota itu yang pertama optimis terhadap internet.'),
    say(['这个', '问题', '虽', '不', '大', '，', '可', '我们', '也', '要', '注意', '。'], 'Although this problem isn\'t big, we still need to watch it.', 'Meskipun masalah ini tidak besar, kita tetap harus memperhatikannya.'),
  ],
  455: [
    say(['凡是', '孩子', '薄弱', '的', '科目', '，', '她', '都', '会', '请', '老师', '来', '辅导', '。'], 'For every subject her child is weak in, she hires a teacher to tutor.', 'Setiap mata pelajaran yang lemah, dia selalu memanggil guru untuk membimbing.'),
    say(['凡是', '参加', '夏令营', '的', '孩子', '，', '都', '要', '带', '护照', '。'], 'Every child going to the summer camp must bring a passport.', 'Setiap anak yang ikut perkemahan harus membawa paspor.'),
  ],
  456: [
    say(['专家', '提醒', '，', '除非', '症状', '特别', '严重', '，', '才', '需要', '去', '大', '医院', '。'], 'Experts advise going to a big hospital only if symptoms are very serious.', 'Para ahli mengingatkan, hanya jika gejalanya sangat berat baru perlu ke rumah sakit besar.'),
    say(['除非', '医生', '同意', '，', '他', '才', '能', '出院', '。'], 'He can leave hospital only if the doctor agrees.', 'Dia baru boleh keluar rumah sakit jika dokter setuju.'),
  ],
  457: [
    say(['除非', '医生', '同意', '，', '否则', '不要', '自己', '停', '药', '。'], 'Don’t stop taking medicine unless the doctor agrees.', 'Jangan berhenti minum obat kecuali dokter setuju.'),
    say(['除非', '马上', '去', '医院', '，', '不然', '会', '越', '来', '越', '严重', '。'], 'Unless you go to hospital now, it’ll get worse.', 'Kalau tidak segera ke rumah sakit, bisa makin parah.'),
  ],
  458: [
    say(['就算', '有', '这些', '问题', '，', '这', '座', '城市', '的', '经验', '也', '值得', '别的', '地方', '好好', '想', '想', '。'], 'Even with these problems, this city\'s experience deserves careful thought elsewhere.', 'Sekalipun ada masalah-masalah ini, pengalaman kota ini tetap layak dipikirkan daerah lain.'),
    say(['就算', '租', '房子', '贵', '一点儿', '，', '他们', '也', '愿意', '去', '闯', '一', '闯', '。'], 'Even if renting is a bit pricey, they\'re still willing to try their luck.', 'Sekalipun sewa rumah agak mahal, mereka tetap mau mencoba peruntungan.'),
  ],
  459: [
    say(['出发', '以前', '，', '先', '在', '手机', '上', '查询', '路况', '和', '天气', '，', '以便', '安排', '好', '路线', '。'], 'Before setting off, check traffic and weather so you can plan the route.', 'Sebelum berangkat, cek kondisi jalan dan cuaca agar bisa mengatur rute.'),
    say(['请', '留下', '你', '的', '电话', '，', '以便', '我们', '联系', '你', '。'], 'Please leave your number so we can contact you.', 'Mohon tinggalkan nomor teleponmu agar kami bisa menghubungimu.'),
  ],
};
