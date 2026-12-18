import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** COLUMN is Rina's column about a day at a garden outside Jakarta, the unit's main reading text. */
const COLUMN: Passage = {
  title: { en: 'A day among plants and animals', id: 'Sehari di antara tumbuhan dan hewan' },
  lines: [
    { sentence: say(['上', '个', '周末', '，', '我', '去', '了', '城', '外', '的', '一', '个', '大', '花园', '，', '那里', '有', '很', '多', '珍贵', '的', '动物', '和', '植物', '。'], 'Last weekend I went to a big garden outside the city, full of precious animals and plants.', 'Akhir pekan lalu aku pergi ke sebuah taman besar di luar kota yang penuh hewan dan tumbuhan berharga.') },
    { sentence: say(['一', '进', '门', '，', '就', '看见', '一', '群', '猴子', '在', '高大', '的', '树木', '上', '跳', '来', '跳', '去', '。'], 'Right inside the gate I saw a troop of monkeys leaping about in the tall trees.', 'Begitu masuk, aku melihat sekelompok monyet melompat-lompat di pohon-pohon yang tinggi.') },
    { sentence: say(['工作', '人员', '说', '，', '这里', '的', '生物', '有', '几', '千', '个', '种类', '，', '光', '是', '昆虫', '就', '有', '几', '百', '种', '。'], 'A staff member said there are thousands of kinds of living things here, with hundreds of kinds of insects alone.', 'Petugas bilang di sini ada ribuan jenis makhluk hidup; serangganya saja ada ratusan jenis.') },
    { sentence: say(['花园', '中间', '种_zhong4', '着', '很', '多', '竹子', '，', '有的', '竹子', '比', '三', '层', '楼', '还', '高', '。'], 'Lots of bamboo grows in the middle of the garden, and some is taller than a three-storey building.', 'Di tengah taman tumbuh banyak bambu, dan sebagian lebih tinggi dari gedung tiga lantai.') },
    { sentence: say(['竹子', '生长', '得', '非常', '快', '，', '有', '一', '种', '竹子', '一', '天', '能', '长_zhang', '将', '近', '一', '米', '。'], 'Bamboo grows extremely fast; one kind can grow almost a metre in a day.', 'Bambu tumbuh sangat cepat; ada jenis yang bisa tumbuh hampir satu meter sehari.') },
    { sentence: say(['对', '生活', '在', '这里', '的', '人', '来说', '，', '竹子', '太', '有用', '了', '，', '做', '桌子', '是', '它', '，', '做饭', '用', '的', '筷子', '也', '是', '它', '。'], 'For the people here bamboo is so useful: tables are made of it, and so are the chopsticks they cook with.', 'Bagi orang di sini bambu sangat berguna: meja dibuat dari bambu, sumpit untuk memasak juga.') },
    { sentence: say(['在', '大象', '那儿', '，', '我', '第', '一', '次', '摸', '到', '了', '大象', '，', '它', '比', '我', '想', '的', '还', '要', '高大', '。'], 'With the elephants, I touched one for the first time; it was even bigger than I had imagined.', 'Di tempat gajah aku pertama kali menyentuh gajah; ternyata lebih besar dari yang kubayangkan.') },
    { sentence: say(['后来', '，', '我们', '又', '去', '看', '了', '一', '片', '橘子', '树', '，', '树', '上', '结', '满', '了', '果实', '。'], 'Then we went to see a stand of tangerine trees, heavy with fruit.', 'Lalu kami melihat deretan pohon jeruk yang penuh buah.') },
    { sentence: say(['我', '从来', '没有', '见', '过_guo', '这么', '多', '品种', '的', '橘子', '，', '有', '青', '的', '，', '也', '有', '黄色', '的', '。'], 'I had never seen so many varieties of tangerine, some green and some yellow.', 'Aku belum pernah melihat begitu banyak jenis jeruk, ada yang hijau dan ada yang kuning.') },
    { sentence: say(['工作', '人员', '让', '我们', '自己', '摘', '了', '几', '个', '，', '甜', '得', '不得了', '。'], 'The staff let us pick a few ourselves, and they were incredibly sweet.', 'Petugas membolehkan kami memetik beberapa sendiri, manisnya luar biasa.') },
    { sentence: say(['离开', '的', '时候', '，', '我', '想', '，', '这些', '动物', '和', '植物', '都', '很', '珍贵', '，', '我们', '应该', '好好', '保护', '它们', '。'], 'As I left I thought: these animals and plants are precious, and we should take good care of them.', 'Saat pulang aku berpikir: hewan dan tumbuhan ini sangat berharga, kita harus menjaganya baik-baik.') },
  ],
};

/** PET is Teacher Wang visiting Rina and meeting her new pet rabbit, the unit's listening dialogue. */
const PET: Passage = {
  title: { en: 'A new member of the family', id: 'Anggota keluarga baru' },
  lines: [
    { speaker: Character.Wang, sentence: say(['丽娜', '，', '这', '只', '白色', '的', '小', '兔子', '是', '你', '的', '吗', '？'], 'Rina, is this little white rabbit yours?', 'Rina, kelinci putih kecil ini punyamu?') },
    { speaker: Character.Rina, sentence: say(['是', '的', '，', '它', '叫', '雪', '球', '，', '是', '我', '上', '个', '月', '养', '的', '宠物', '。'], 'Yes, it\'s called Snowball. I got it as a pet last month.', 'Iya, namanya Bola Salju. Aku memeliharanya sejak bulan lalu.') },
    { speaker: Character.Wang, sentence: say(['它', '真', '可爱', '，', '我', '可以', '摸', '一', '摸', '吗', '？'], 'It\'s so cute. May I stroke it?', 'Lucu sekali. Boleh aku elus?') },
    { speaker: Character.Rina, sentence: say(['可以', '，', '不过', '别', '摸', '它', '的', '耳朵', '，', '它', '会', '不', '高兴', '的', '。'], 'Sure, but don\'t touch its ears or it gets upset.', 'Boleh, tapi jangan pegang telinganya, nanti dia tidak senang.') },
    { speaker: Character.Wang, sentence: say(['它', '会', '咬', '人', '吗', '？'], 'Does it bite?', 'Apakah dia menggigit?') },
    { speaker: Character.Rina, sentence: say(['不', '会', '，', '它', '很', '聪明', '，', '一', '看见', '主人', '回', '家', '就', '跑', '过来', '。'], 'No, it is very clever. As soon as it sees its owner come home, it runs over.', 'Tidak, dia pintar sekali. Begitu melihat pemiliknya pulang, dia langsung berlari menghampiri.') },
    { speaker: Character.Wang, sentence: say(['养', '宠物', '开心', '是', '开心', '，', '可是', '也', '很', '累', '吧', '？'], 'Keeping a pet is fun, but tiring too, right?', 'Memelihara hewan memang menyenangkan, tapi juga melelahkan, kan?') },
    { speaker: Character.Rina, sentence: say(['是', '啊', '，', '开心', '是', '它', '，', '累', '也', '是', '它', '，', '每', '天', '还', '得_dei', '给', '它', '打扫', '。'], 'Yes, it is both the joy and the tiredness. I have to clean up after it every day.', 'Iya, senangnya karena dia, capeknya juga karena dia. Setiap hari aku harus membersihkan kandangnya.') },
    { speaker: Character.Wang, sentence: say(['那', '你', '出差', '的', '时候', '怎么办', '呢', '？'], 'Then what do you do when you go on business trips?', 'Lalu bagaimana kalau kamu dinas ke luar kota?') },
    { speaker: Character.Rina, sentence: say(['我', '的', '邻居', '会', '帮', '我', '照顾', '它', '。'], 'My neighbour will look after it for me.', 'Tetanggaku akan membantu merawatnya.') },
  ],
};

/** MONKEY is the short story learners retell aloud. */
const MONKEY: Passage = {
  title: { en: 'The monkey and the bag', id: 'Monyet dan tas' },
  lines: [
    { sentence: say(['丽娜', '在', '花园', '里', '看', '猴子', '。'], 'Rina was watching the monkeys in the garden.', 'Rina sedang melihat monyet di taman.') },
    { sentence: say(['一', '只', '猴子', '突然', '从', '树', '上', '跳', '下来', '，', '拿', '走', '了', '她', '的', '包', '。'], 'A monkey suddenly jumped down from a tree and took her bag.', 'Seekor monyet tiba-tiba melompat dari pohon dan mengambil tasnya.') },
    { sentence: say(['猴子', '把', '包', '藏', '在', '一', '个', '洞', '里', '，', '然后', '跑', '了', '。'], 'The monkey hid the bag in a hole and then ran off.', 'Monyet itu menyembunyikan tas di sebuah lubang lalu kabur.') },
    { sentence: say(['工作', '人员', '用', '一', '个', '橘子', '把', '包', '换', '了', '回来', '。'], 'A staff member swapped a tangerine for the bag.', 'Petugas menukar tas itu dengan sebuah jeruk.') },
    { sentence: say(['从', '那', '以后', '，', '丽娜', '再', '也', '不', '敢', '离', '猴子', '太', '近', '了', '。'], 'Since then Rina has never dared to get too close to monkeys.', 'Sejak itu Rina tidak berani lagi terlalu dekat dengan monyet.') },
  ],
};

/**
 * HSK5_UNIT23 is the animals-and-plants unit: Rina's column takes readers
 * round a garden outside Jakarta, from elephants and monkeys to bamboo and fruit
 * trees, and Teacher Wang meets her new pet rabbit. Uses 2025 levels 1–4, HSK 5
 * unit 1 and units 22–23's level-5 words only.
 * Grammar: 〔五级 364〕 不得了 and 〔五级 372〕 X是它，Y也是它. All text is original.
 */
export const HSK5_UNIT23: Unit = {
  id: 'hsk5-u23',
  level: 5,
  title: { en: 'Animals and plants', id: 'Hewan dan tumbuhan' },
  scene: { en: 'Rina visits a botanic garden and writes about elephants, bamboo and tropical fruit', id: 'Rina mengunjungi kebun raya dan menulis tentang gajah, bambu dan buah tropis' },
  goal: {
    en: 'I can talk about animals, insects and plants.',
    id: 'Saya bisa membicarakan hewan, serangga, dan tumbuhan.',
  },
  emblem: '竹子',
  lessons: [
    {
      id: 'hsk5-u23-l1',
      title: { en: 'Animals big and small', id: 'Hewan besar dan kecil' },
      teaches: ['大象', '猴子', '蛇', '兔子', '猪', '鸭子', '宠物', '主人', '尾巴', '翅膀', '咬', '摸'],
      exercises: [
        { kind: K.NewWord, word: '大象', example: say(['大象', '的', '鼻子', '很', '长', '，', '力气', '很', '大', '。'], 'Elephants have long trunks and great strength.', 'Gajah berbelalai panjang dan bertenaga besar.') },
        { kind: K.NewWord, word: '猴子', example: say(['树', '上', '有', '几', '只', '猴子', '。'], 'There are a few monkeys in the tree.', 'Ada beberapa monyet di pohon.') },
        { kind: K.NewWord, word: '蛇', example: say(['我', '很', '怕', '蛇', '。'], 'I\'m very scared of snakes.', 'Aku sangat takut ular.') },
        { kind: K.ChooseMeaning, word: '蛇', options: ['蛇', '猴子', '大象'] },
        { kind: K.NewWord, word: '兔子', example: say(['兔子', '的', '耳朵', '很', '长', '。'], 'Rabbits have long ears.', 'Telinga kelinci panjang.') },
        { kind: K.NewWord, word: '猪', example: say(['这', '只', '小', '猪', '吃', '得', '很', '多', '。'], 'This piglet eats a lot.', 'Babi kecil ini makan banyak.') },
        { kind: K.Listen, word: '猪', options: ['猪', '住', '树'] },
        { kind: K.NewWord, word: '鸭子', example: say(['河', '里', '有', '几', '只', '鸭子', '。'], 'There are a few ducks on the river.', 'Ada beberapa bebek di sungai.') },
        { kind: K.NewWord, word: '宠物', example: say(['你', '养', '过_guo', '宠物', '吗', '？'], 'Have you ever kept a pet?', 'Pernahkah kamu memelihara hewan?'), collocations: [say(['养', '宠物'], 'to keep a pet', 'memelihara hewan')] },
        { kind: K.NewWord, word: '主人', example: say(['小', '狗', '一', '看见', '主人', '就', '跑', '过去', '。'], 'The puppy runs over as soon as it sees its owner.', 'Anak anjing itu langsung lari begitu melihat pemiliknya.') },
        { kind: K.ChooseMeaning, word: '主人', options: ['主人', '宠物', '兔子'] },
        { kind: K.NewWord, word: '尾巴', example: say(['猴子', '的', '尾巴', '很', '长', '。'], 'Monkeys\' tails are long.', 'Ekor monyet panjang.') },
        { kind: K.NewWord, word: '翅膀', example: say(['鸟', '有', '两', '个', '翅膀', '。'], 'Birds have two wings.', 'Burung punya dua sayap.') },
        { kind: K.Listen, word: '翅膀', options: ['翅膀', '迟到', '吃'] },
        { kind: K.NewWord, word: '咬', example: say(['小心', '，', '这', '只', '狗', '会', '咬', '人', '。'], 'Careful, this dog bites.', 'Hati-hati, anjing ini suka menggigit.') },
        { kind: K.NewWord, word: '摸', example: say(['我', '可以', '摸', '一下', '你', '的', '小', '猫', '吗', '？'], 'May I stroke your kitten?', 'Boleh aku elus anak kucingmu?') },
        { kind: K.Collocate, pairs: [['养', '宠物'], ['摸', '兔子'], ['长', '尾巴']] },
        { kind: K.Build, sentence: say(['那', '只', '猴子', '拿', '走', '了', '我', '的', '帽子', '。'], 'That monkey took my hat.', 'Monyet itu mengambil topiku.'), distractors: ['蛇', '咬'] },
        { kind: K.Build, sentence: say(['宠物', '很', '喜欢', '它', '的', '主人', '。'], 'The pet loves its owner.', 'Hewan peliharaan itu sangat menyukai pemiliknya.'), distractors: ['鸭子', '翅膀'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '家', '的', '小', '狗', '会', '咬', '人', '吗', '？'], 'Does your puppy bite?', 'Apakah anak anjingmu menggigit?'), options: [say(['会', '，', '它', '在', '学校', '学习', '。'], 'Yes, it studies at school.', 'Bisa, dia belajar di sekolah.'), say(['不', '会', '，', '它', '很', '喜欢', '人', '。'], 'No, it loves people.', 'Tidak, dia sangat suka orang.'), say(['它', '三', '点', '到', '家', '。'], 'It gets home at three.', 'Dia sampai rumah jam tiga.')], answer: 1 },
        { kind: K.Match, words: ['大象', '猪', '鸭子', '兔子'] },
      ],
    },
    {
      id: 'hsk5-u23-l2',
      title: { en: 'Insects and living things', id: 'Serangga dan makhluk hidup' },
      teaches: ['昆虫', '虫子', '蝴蝶', '生物', '类', '种类', '品种', '群', '匹', '洞', '藏'],
      exercises: [
        { kind: K.NewWord, word: '昆虫', example: say(['蝴蝶', '也', '是', '一', '种', '昆虫', '。'], 'Butterflies are a kind of insect too.', 'Kupu-kupu juga sejenis serangga.') },
        { kind: K.NewWord, word: '虫子', example: say(['叶子', '上', '有', '一', '条', '小', '虫子', '。'], 'There is a little bug on the leaf.', 'Ada ulat kecil di daun.') },
        { kind: K.NewWord, word: '蝴蝶', example: say(['花园', '里', '飞', '着', '很', '多', '蝴蝶', '。'], 'Lots of butterflies are flying in the garden.', 'Banyak kupu-kupu beterbangan di taman.') },
        { kind: K.Listen, word: '蝴蝶', options: ['蝴蝶', '互相', '后天'] },
        { kind: K.NewWord, word: '生物', example: say(['海', '里', '生活', '着', '很', '多', '生物', '。'], 'Many living things live in the sea.', 'Banyak makhluk hidup tinggal di laut.') },
        { kind: K.NewWord, word: '类', example: say(['这', '类', '植物', '需要', '很', '多', '水', '。'], 'This kind of plant needs a lot of water.', 'Jenis tumbuhan ini butuh banyak air.') },
        { kind: K.NewWord, word: '种类', example: say(['这里', '的', '鸟', '种类', '很', '多', '。'], 'There are many kinds of birds here.', 'Di sini ada banyak jenis burung.') },
        { kind: K.NewWord, word: '品种', example: say(['这个', '品种', '的', '狗', '很', '聪明', '。'], 'This breed of dog is very clever.', 'Anjing ras ini sangat pintar.'), collocations: [say(['新', '品种'], 'a new variety', 'varietas baru')] },
        { kind: K.ChooseMeaning, word: '品种', options: ['品种', '生物', '昆虫'] },
        { kind: K.NewWord, word: '群', example: say(['一', '群', '孩子', '在', '公园', '里', '玩', '。'], 'A group of children are playing in the park.', 'Sekelompok anak bermain di taman.') },
        { kind: K.NewWord, word: '匹', example: say(['草地', '上', '有', '两', '匹', '马', '。'], 'There are two horses on the grass.', 'Ada dua ekor kuda di padang rumput.') },
        { kind: K.Listen, word: '匹', options: ['匹', '皮鞋', '啤酒'] },
        { kind: K.NewWord, word: '洞', example: say(['兔子', '住', '在', '地_di', '下', '的', '洞', '里', '。'], 'Rabbits live in holes underground.', 'Kelinci tinggal di lubang bawah tanah.') },
        { kind: K.NewWord, word: '藏', example: say(['小', '猫', '藏', '在', '桌子', '下面', '。'], 'The kitten is hiding under the table.', 'Anak kucing bersembunyi di bawah meja.') },
        { kind: K.Contrast, words: ['种类', '品种'], note: { en: '种类 means "kinds" in general and is often used to say how many: 种类很多. 品种 is a breed or variety inside one species of animal or plant: 这个品种的橘子很甜.', id: '种类 berarti "jenis" secara umum, sering untuk menyatakan berapa banyak: 种类很多. 品种 adalah ras atau varietas dalam satu spesies hewan atau tumbuhan: 这个品种的橘子很甜.' }, sentence: say(['这', '家', '店', '卖', '的', '水果', '种类', '很', '多', '。'], 'This shop sells many kinds of fruit.', 'Toko ini menjual banyak jenis buah.') },
        { kind: K.Build, sentence: say(['一', '群', '蝴蝶', '在', '花', '上', '飞', '。'], 'A cloud of butterflies is flying over the flowers.', 'Sekawanan kupu-kupu terbang di atas bunga.'), distractors: ['匹', '洞'] },
        { kind: K.Build, sentence: say(['小', '狗', '把', '吃', '的', '藏', '在', '洞', '里', '。'], 'The puppy hid its food in a hole.', 'Anak anjing menyembunyikan makanannya di lubang.'), distractors: ['虫子', '类'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['这里', '的', '昆虫', '种类', '多', '吗', '？'], 'Are there many kinds of insects here?', 'Apakah serangga di sini banyak jenisnya?'), options: [say(['很', '多', '，', '有', '几', '百', '种', '。'], 'Lots, hundreds of kinds.', 'Banyak, ada ratusan jenis.'), say(['不', '多', '，', '我', '不', '太', '饿', '。'], 'Not many, I\'m not very hungry.', 'Tidak banyak, aku tidak terlalu lapar.'), say(['我', '昨天', '去', '过_guo', '了', '。'], 'I went yesterday.', 'Aku sudah ke sana kemarin.')], answer: 0 },
        { kind: K.Match, words: ['昆虫', '蝴蝶', '洞', '群'] },
      ],
    },
    {
      id: 'hsk5-u23-l3',
      title: { en: 'Bamboo and flowers', id: 'Bambu dan bunga' },
      teaches: ['竹子', '树木', '高大', '生长', '种子', '水分', '浇', '盆', '朵', '玫瑰', '紫', '青'],
      exercises: [
        { kind: K.NewWord, word: '竹子', example: say(['竹子', '长_zhang', '得', '很', '快', '。'], 'Bamboo grows very fast.', 'Bambu tumbuh sangat cepat.') },
        { kind: K.NewWord, word: '树木', example: say(['山', '上', '的', '树木', '越', '来', '越', '多', '了', '。'], 'There are more and more trees on the hills.', 'Pepohonan di gunung makin banyak.') },
        { kind: K.NewWord, word: '高大', example: say(['路', '两', '边', '都', '是', '高大', '的', '树', '。'], 'Both sides of the road are lined with tall trees.', 'Kedua sisi jalan dipenuhi pohon-pohon tinggi.') },
        { kind: K.ChooseMeaning, word: '高大', options: ['高大', '青', '紫'] },
        { kind: K.NewWord, word: '生长', example: say(['这', '种', '植物', '在', '热', '的', '地方', '生长', '得', '很', '好', '。'], 'This plant grows well in hot places.', 'Tumbuhan ini tumbuh subur di tempat panas.') },
        { kind: K.NewWord, word: '种子', example: say(['春天', '，', '人', '们', '把', '种子', '种_zhong4', '到', '地_di', '里', '。'], 'In spring people sow seeds in the fields.', 'Pada musim semi, orang menanam benih di ladang.') },
        { kind: K.Listen, word: '种子', options: ['种子', '中午', '终于'] },
        { kind: K.NewWord, word: '水分', example: say(['西瓜', '里', '的', '水分', '很', '多', '。'], 'Watermelons have a lot of water in them.', 'Semangka mengandung banyak air.') },
        { kind: K.NewWord, word: '浇', example: say(['我', '每', '天', '早上', '给', '花', '浇', '水', '。'], 'I water the flowers every morning.', 'Setiap pagi aku menyiram bunga.'), collocations: [say(['浇', '水'], 'to water', 'menyiram')] },
        { kind: K.NewWord, word: '盆', example: say(['阳光', '下', '放', '着', '几', '盆', '花', '。'], 'A few pots of flowers sit in the sun.', 'Beberapa pot bunga diletakkan di bawah sinar matahari.') },
        { kind: K.NewWord, word: '朵', example: say(['天上', '有', '几', '朵', '白色', '的', '云', '。'], 'There are a few white clouds in the sky.', 'Ada beberapa awan putih di langit.') },
        { kind: K.Listen, word: '朵', options: ['朵', '多', '都'] },
        { kind: K.NewWord, word: '玫瑰', example: say(['他', '送', '给', '她', '一', '朵', '红色', '的', '玫瑰', '。'], 'He gave her a red rose.', 'Dia memberinya sekuntum mawar merah.') },
        { kind: K.NewWord, word: '紫', example: say(['这', '朵', '花', '是', '紫', '的', '。'], 'This flower is purple.', 'Bunga ini ungu.') },
        { kind: K.NewWord, word: '青', example: say(['雨', '后', '的', '山', '特别', '青', '。'], 'After rain the hills are especially green.', 'Setelah hujan bukit-bukit tampak sangat hijau.') },
        { kind: K.ChooseMeaning, word: '浇', options: ['浇', '摸', '藏'] },
        { kind: K.Collocate, pairs: [['浇', '水'], ['高大', '树木'], ['红色', '玫瑰']] },
        { kind: K.Build, sentence: say(['这些', '种子', '需要', '很', '多', '水分', '。'], 'These seeds need a lot of moisture.', 'Benih-benih ini butuh banyak air.'), distractors: ['盆', '紫'] },
        { kind: K.Build, sentence: say(['竹子', '在', '热', '的', '地方', '生长', '得', '很', '快', '。'], 'Bamboo grows fast in hot places.', 'Bambu tumbuh cepat di tempat panas.'), distractors: ['朵', '浇'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '的', '花', '怎么', '都', '快', '死', '了', '？'], 'Why are your flowers nearly dead?', 'Kenapa bungamu hampir mati semua?'), options: [say(['我', '很', '喜欢', '红色', '。'], 'I really like red.', 'Aku sangat suka merah.'), say(['它们', '在', '桌子', '上', '。'], 'They\'re on the table.', 'Ada di atas meja.'), say(['出差', '一', '个', '星期', '，', '没有', '人', '浇', '水', '。'], 'I was away for a week and nobody watered them.', 'Aku dinas seminggu, tidak ada yang menyiram.')], answer: 2 },
        { kind: K.Match, words: ['竹子', '种子', '玫瑰', '树木'] },
      ],
    },
    {
      id: 'hsk5-u23-l4',
      title: { en: 'Fruit from the garden', id: 'Buah dari kebun' },
      teaches: ['果实', '结', '摘', '桃', '梨', '橘子', '橙子', '优良', '珍贵', '移'],
      exercises: [
        { kind: K.NewWord, word: '果实', example: say(['秋天', '，', '树', '上', '都', '是', '果实', '。'], 'In autumn the trees are full of fruit.', 'Pada musim gugur pohon penuh buah.') },
        { kind: K.NewWord, word: '结', example: say(['这', '棵', '树', '今年', '结', '了', '很', '多', '桃', '。'], 'This tree bore a lot of peaches this year.', 'Pohon ini berbuah banyak persik tahun ini.') },
        { kind: K.NewWord, word: '摘', example: say(['我们', '去', '山', '上', '摘', '橘子', '吧', '。'], 'Let\'s go up the hill and pick tangerines.', 'Ayo petik jeruk di bukit.') },
        { kind: K.Listen, word: '摘', options: ['摘', '找', '站'] },
        { kind: K.NewWord, word: '桃', example: say(['这个', '桃', '又', '大', '又', '甜', '。'], 'This peach is big and sweet.', 'Persik ini besar dan manis.') },
        { kind: K.NewWord, word: '梨', example: say(['梨', '里面', '的', '水分', '很', '多', '。'], 'Pears are very juicy.', 'Buah pir banyak airnya.') },
        { kind: K.NewWord, word: '橘子', example: say(['冬天', '的', '橘子', '特别', '甜', '。'], 'Winter tangerines are especially sweet.', 'Jeruk musim dingin sangat manis.') },
        { kind: K.NewWord, word: '橙子', example: say(['我', '每', '天', '早上', '吃', '一', '个', '橙子', '。'], 'I eat an orange every morning.', 'Setiap pagi aku makan sebuah jeruk.') },
        { kind: K.ChooseMeaning, word: '橙子', options: ['橙子', '梨', '桃'] },
        { kind: K.NewWord, word: '优良', example: say(['这', '是', '一', '种', '优良', '的', '品种', '。'], 'This is a fine variety.', 'Ini varietas unggul.') },
        { kind: K.NewWord, word: '珍贵', example: say(['这些', '照片', '对', '我', '来说', '很', '珍贵', '。'], 'These photos are precious to me.', 'Foto-foto ini sangat berharga bagiku.') },
        { kind: K.Listen, word: '珍贵', options: ['珍贵', '真正', '正好'] },
        { kind: K.NewWord, word: '移', example: say(['我们', '把', '这', '盆', '花', '移', '到', '外面', '吧', '。'], 'Let\'s move this pot of flowers outside.', 'Ayo pindahkan pot bunga ini ke luar.') },
        { kind: K.Contrast, words: ['珍贵', '优良'], note: { en: '珍贵 means rare and precious, worth protecting: 珍贵的动物, 珍贵的照片. 优良 means of fine quality, often about breeds, seeds or results: 优良的品种, 成绩优良.', id: '珍贵 berarti langka dan berharga, patut dijaga: 珍贵的动物, 珍贵的照片. 优良 berarti berkualitas baik, sering untuk ras, benih atau hasil: 优良的品种, 成绩优良.' }, sentence: say(['大象', '是', '很', '珍贵', '的', '动物', '。'], 'Elephants are precious animals.', 'Gajah adalah hewan yang sangat berharga.') },
        { kind: K.Build, sentence: say(['树', '上', '结', '满', '了', '果实', '。'], 'The tree is laden with fruit.', 'Pohon itu penuh buah.'), distractors: ['摘', '移'] },
        { kind: K.Build, sentence: say(['这个', '品种', '的', '梨', '特别', '甜', '。'], 'This variety of pear is especially sweet.', 'Pir varietas ini sangat manis.'), distractors: ['橙子', '优良'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['这些', '橘子', '是', '在', '哪儿', '买', '的', '？'], 'Where did you buy these tangerines?', 'Di mana kamu beli jeruk ini?'), options: [say(['不', '是', '买', '的', '，', '是', '我们', '自己', '摘', '的', '。'], 'We didn\'t buy them, we picked them ourselves.', 'Bukan beli, kami petik sendiri.'), say(['我', '坐', '地铁', '去', '的', '。'], 'I went by subway.', 'Aku naik kereta bawah tanah.'), say(['太', '贵', '了', '，', '我', '不要', '。'], 'Too expensive, I don\'t want it.', 'Terlalu mahal, aku tidak mau.')], answer: 0 },
        { kind: K.Match, words: ['果实', '摘', '珍贵', '移'] },
      ],
    },
    {
      id: 'hsk5-u23-l5',
      title: { en: 'Reading: a day in the garden', id: 'Membaca: sehari di taman' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: COLUMN },
        { kind: K.Grammar, card: { title: { en: '〔五级 364〕 不得了: terribly; oh no!', id: '〔五级 364〕 不得了: luar biasa; gawat!' }, pattern: '形容词 / 动词 + 得 + 不得了 ；不得了（了），……', rule: { en: 'After 得, 不得了 means "extremely, terribly": 甜得不得了 "incredibly sweet". Said on its own at the start, 不得了（了）！ is a cry of alarm, "Oh no, something terrible has happened!"', id: 'Setelah 得, 不得了 berarti "sangat, luar biasa": 甜得不得了 "manis sekali". Diucapkan sendiri di awal, 不得了（了）！ adalah seruan kaget, "Gawat, ada yang tidak beres!"' }, examples: [say(['工作', '人员', '让', '我们', '自己', '摘', '了', '几', '个', '，', '甜', '得', '不得了', '。'], 'The staff let us pick a few ourselves, and they were incredibly sweet.', 'Petugas membolehkan kami memetik beberapa sendiri, manisnya luar biasa.'), say(['看', '到', '大象', '的', '时候', '，', '孩子', '们', '高兴', '得', '不得了', '。'], 'When they saw the elephants, the children were overjoyed.', 'Saat melihat gajah, anak-anak senang bukan main.'), say(['不得了', '了', '，', '猴子', '把', '我', '的', '包', '拿', '走', '了', '！'], 'Oh no, the monkey has taken my bag!', 'Gawat, monyet itu mengambil tasku!')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 372〕 X是它，Y也是它: it is both X and Y', id: '〔五级 372〕 X是它，Y也是它: X karena dia, Y juga karena dia' }, pattern: 'X + 是它，Y + 也是它', rule: { en: 'This pattern says that one and the same thing brings two different, often opposite, results or uses, and there is no separating them: 开心是它，累也是它 "it brings both the fun and the tiredness".', id: 'Pola ini menyatakan bahwa satu hal yang sama membawa dua hasil atau kegunaan yang berbeda, sering berlawanan, dan keduanya tidak bisa dipisahkan: 开心是它，累也是它 "senangnya karena dia, capeknya juga karena dia".' }, examples: [say(['养', '宠物', '，', '开心', '是', '它', '，', '累', '也', '是', '它', '。'], 'Keeping a pet brings both the fun and the tiredness.', 'Memelihara hewan, senangnya karena dia, capeknya juga karena dia.'), say(['做', '桌子', '是', '它', '，', '做饭', '用', '的', '筷子', '也', '是', '它', '。'], 'Tables are made of it, and so are the chopsticks they cook with.', 'Meja dibuat dari bambu, sumpit untuk memasak juga.'), say(['对', '植物', '来说', '，', '雨水', '少', '了', '不行', '，', '多', '了', '也', '不行', '，', '活', '是', '它', '，', '死', '也', '是', '它', '。'], 'For plants, too little rain is no good and too much is no good either: rain is both life and death.', 'Bagi tumbuhan, hujan sedikit tidak baik, banyak juga tidak baik: hidup karena dia, mati juga karena dia.')] } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['一', '进', '门', '，', '作者', '看见', '了', '什么', '？'], 'What did the writer see right inside the gate?', 'Apa yang dilihat penulis begitu masuk?'), options: [say(['一', '群', '猴子'], 'A troop of monkeys', 'Sekelompok monyet'), say(['一', '只', '大象'], 'An elephant', 'Seekor gajah'), say(['很', '多', '蝴蝶'], 'Many butterflies', 'Banyak kupu-kupu'), say(['很', '多', '竹子'], 'Lots of bamboo', 'Banyak bambu')], answer: 0 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['关于', '竹子', '，', '下面', '哪个', '是', '对', '的', '？'], 'Which is true about the bamboo?', 'Mana yang benar tentang bambu?'), options: [say(['竹子', '长_zhang', '得', '很', '慢'], 'It grows slowly', 'Tumbuhnya lambat'), say(['有的', '竹子', '一', '天', '能', '长_zhang', '将', '近', '一', '米'], 'Some grows almost a metre a day', 'Ada yang tumbuh hampir satu meter sehari'), say(['竹子', '不', '能', '吃'], 'It can\'t be eaten', 'Tidak bisa dimakan'), say(['这里', '的', '人', '不用', '竹子'], 'People here don\'t use it', 'Orang di sini tidak memakainya')], answer: 1 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['作者', '觉得', '大象', '怎么样', '？'], 'What did the writer think of the elephant?', 'Bagaimana pendapat penulis tentang gajah itu?'), options: [say(['很', '小'], 'Very small', 'Sangat kecil'), say(['会', '咬', '人'], 'It bites', 'Suka menggigit'), say(['很', '可怕'], 'Frightening', 'Menakutkan'), say(['比', '她', '想', '的', '还', '要', '高大'], 'Bigger than she imagined', 'Lebih besar dari bayangannya')], answer: 3 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: COLUMN, question: { prompt: say(['作者', '觉得', '摘', '的', '橘子', '怎么样', '？'], 'What did the writer think of the tangerines she picked?', 'Bagaimana pendapat penulis tentang jeruk yang dipetiknya?'), options: [say(['太', '酸', '了'], 'Too sour', 'Terlalu asam'), say(['还', '没有', '熟'], 'Not ripe yet', 'Belum matang'), say(['甜', '得', '不得了'], 'Incredibly sweet', 'Manis sekali'), say(['水分', '很', '少'], 'Not juicy', 'Tidak berair')], answer: 2 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['竹子', '生长', '得', '非常', '快', '，', '有的', '竹子', '比', '三', '层', '楼', '还', '高', '。'], 'Bamboo grows extremely fast; some is taller than a three-storey building.', 'Bambu tumbuh sangat cepat; ada yang lebih tinggi dari gedung tiga lantai.'), say(['橘子', '树', '上', '结', '满', '了', '果实', '，', '我们', '自己', '摘', '了', '几', '个', '橘子', '。'], 'The tangerine trees were laden with fruit, and we picked a few ourselves.', 'Pohon jeruk penuh buah, dan kami memetik beberapa sendiri.')], gaps: [{ line: 0, index: 1, options: ['生长', '移', '藏', '结'] }, { line: 0, index: 0, options: ['竹子', '玫瑰', '种子', '虫子'] }, { line: 1, index: 6, options: ['果实', '翅膀', '尾巴', '水分'] }, { line: 1, index: 10, options: ['摘', '浇', '咬', '摸'] }] },
      ],
    },
    {
      id: 'hsk5-u23-l6',
      title: { en: 'Listening: a pet rabbit', id: 'Mendengar: kelinci peliharaan' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: PET, question: { prompt: say(['丽娜', '的', '宠物', '是', '什么', '？'], 'What is Rina\'s pet?', 'Apa hewan peliharaan Rina?'), options: [say(['一', '只', '小', '猫'], 'A kitten', 'Seekor anak kucing'), say(['一', '只', '白色', '的', '兔子'], 'A white rabbit', 'Seekor kelinci putih'), say(['一', '只', '鸭子'], 'A duck', 'Seekor bebek'), say(['一', '只', '小', '狗'], 'A puppy', 'Seekor anak anjing')], answer: 1 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: PET, question: { prompt: say(['摸', '兔子', '的', '时候', '要', '注意', '什么', '？'], 'What should you be careful about when stroking the rabbit?', 'Apa yang perlu diperhatikan saat mengelus kelinci?'), options: [say(['别', '摸', '它', '的', '耳朵'], 'Don\'t touch its ears', 'Jangan pegang telinganya'), say(['别', '摸', '它', '的', '尾巴'], 'Don\'t touch its tail', 'Jangan pegang ekornya'), say(['先', '给', '它', '吃', '东西'], 'Feed it first', 'Beri makan dulu'), say(['要', '先', '洗', '手'], 'Wash your hands first', 'Cuci tangan dulu')], answer: 0 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: PET, question: { prompt: say(['丽娜', '出差', '的', '时候', '，', '谁', '照顾', '兔子', '？'], 'Who looks after the rabbit when Rina travels?', 'Siapa yang merawat kelinci saat Rina dinas?'), options: [say(['王', '老师'], 'Teacher Wang', 'Guru Wang'), say(['她', '妈妈'], 'Her mother', 'Ibunya'), say(['她', '的', '同事'], 'Her colleague', 'Rekan kerjanya'), say(['她', '的', '邻居'], 'Her neighbour', 'Tetangganya')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['丽娜', '上', '个', '月', '开始', '养', '一', '只', '兔子', '。'], 'Rina started keeping a rabbit last month.', 'Rina mulai memelihara kelinci bulan lalu.'), say(['王', '老师', '来', '丽娜', '家', '，', '看见', '了', '这', '只', '兔子', '。'], 'Teacher Wang came to Rina’s home and saw the rabbit.', 'Guru Wang datang ke rumah Rina dan melihat kelinci itu.'), say(['王', '老师', '问', '能', '不', '能', '摸', '一', '摸', '。'], 'Teacher Wang asked whether he could stroke it.', 'Guru Wang bertanya apakah boleh mengelusnya.'), say(['丽娜', '说', '别', '摸', '它', '的', '耳朵', '。'], 'Rina said not to touch its ears.', 'Rina bilang jangan pegang telinganya.'), say(['他们', '又', '聊', '到', '了', '出差', '的', '时候', '谁', '来', '照顾', '它', '。'], 'Then they talked about who looks after it when Rina travels.', 'Lalu mereka membicarakan siapa yang merawatnya saat Rina dinas.')], hint: { en: 'Put the visit in order.', id: 'Urutkan kunjungan itu.' } },
        { kind: K.Speak, sentence: say(['开心', '是', '它', '，', '累', '也', '是', '它', '。'], 'It brings both the fun and the tiredness.', 'Senangnya karena dia, capeknya juga karena dia.') },
      ],
    },
    {
      id: 'hsk5-u23-l7',
      title: { en: 'Writing: an animal or plant I like', id: 'Menulis: hewan atau tumbuhan kesukaanku' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['我', '家', '的', '院子', '里', '有', '一', '棵', '橘子', '树', '。'], 'There is a tangerine tree in our yard.', 'Di halaman rumahku ada sebatang pohon jeruk.'), say(['这', '棵', '树', '是', '爸爸', '十', '年', '前', '种', '的', '。'], 'Dad planted it ten years ago.', 'Pohon ini ditanam ayah sepuluh tahun lalu.'), say(['每', '年', '它', '都', '结', '很', '多', '果实', '。'], 'Every year it bears lots of fruit.', 'Setiap tahun pohon itu berbuah banyak.'), say(['刚', '长_zhang', '出来', '的', '橘子', '是', '青', '的', '，', '后来', '慢', '慢', '变成', '黄色', '。'], 'New tangerines are green and slowly turn yellow.', 'Jeruk yang baru tumbuh berwarna hijau, lalu pelan-pelan menguning.'), say(['橘子', '熟', '了', '，', '我们', '就', '一起', '摘', '下来', '，', '送', '给', '邻居', '。'], 'When they are ripe we pick them together and give some to the neighbours.', 'Kalau sudah matang, kami memetiknya bersama dan membaginya ke tetangga.'), say(['对', '我', '来说', '，', '这', '棵', '树', '非常', '珍贵', '。'], 'To me this tree is very precious.', 'Bagiku pohon ini sangat berharga.')], removed: [1, 3], extra: [say(['猴子', '的', '尾巴', '可以', '帮', '它', '爬', '树', '。'], 'A monkey\'s tail helps it climb trees.', 'Ekor monyet membantunya memanjat pohon.')] },
        { kind: K.Retell, passage: MONKEY, keywords: ['猴子', '跳', '藏', '洞', '橘子'] },
        { kind: K.Compose, word: '珍贵', model: say(['这', '张', '照片', '对', '我', '来说', '非常', '珍贵', '。'], 'This photo is very precious to me.', 'Foto ini sangat berharga bagiku.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Introduce an animal or plant you like. What does it look like, how does it live or grow, and why do you like it? Write at least 100 characters.', id: 'Perkenalkan hewan atau tumbuhan yang kamu sukai. Seperti apa bentuknya, bagaimana ia hidup atau tumbuh, dan mengapa kamu menyukainya? Tulis minimal 100 karakter.' }, minChars: 100, targets: ['生长', '珍贵', '种类'], checklist: [{ en: 'I described what it looks like.', id: 'Aku menjelaskan bentuknya.' }, { en: 'I explained how it lives or grows.', id: 'Aku menjelaskan bagaimana ia hidup atau tumbuh.' }, { en: 'I used 不得了 or X是它，Y也是它.', id: 'Aku memakai 不得了 atau X是它，Y也是它.' }, { en: 'I said why I like it.', id: 'Aku menyebutkan alasanku menyukainya.' }], model: [say(['我', '最', '喜欢', '的', '植物', '是', '竹子', '。'], 'My favourite plant is bamboo.', 'Tumbuhan favoritku adalah bambu.'), say(['竹子', '的', '种类', '很', '多', '，', '有的', '很', '高大', '，', '有的', '很', '小', '，', '可以', '放', '在', '盆', '里', '。'], 'There are many kinds of bamboo; some are tall and big, others small enough for a pot.', 'Jenis bambu banyak; ada yang tinggi besar, ada yang kecil sehingga bisa ditaruh di pot.'), say(['竹子', '生长', '得', '非常', '快', '，', '下', '了', '几', '场', '雨', '以后', '，', '就', '长_zhang', '高', '了', '很', '多', '。'], 'Bamboo grows very fast; after a few rains it is much taller.', 'Bambu tumbuh sangat cepat; setelah beberapa kali hujan, sudah jauh lebih tinggi.'), say(['在', '我', '的', '家乡', '，', '竹子', '能', '做', '的', '东西', '多', '得', '不得了', '。'], 'In my hometown bamboo has a huge number of uses.', 'Di kampung halamanku, kegunaan bambu banyak sekali.'), say(['做', '桌子', '是', '它', '，', '做', '椅子', '也', '是', '它', '。'], 'Tables are made of it, and so are chairs.', 'Meja dibuat dari bambu, kursi juga.'), say(['我', '觉得', '竹子', '很', '像', '一', '个', '好', '朋友', '，', '安静', '，', '但是', '总', '在', '你', '身边', '。'], 'I think bamboo is like a good friend: quiet, but always by your side.', 'Menurutku bambu seperti sahabat: tenang, tapi selalu ada di sampingmu.'), say(['所以', '，', '我', '认为', '它', '是', '一', '种', '非常', '珍贵', '的', '植物', '。'], 'So I think it is a very precious plant.', 'Karena itu aku menganggapnya tumbuhan yang sangat berharga.')] },
      ],
    },
    {
      id: 'hsk5-u23-l8',
      title: { en: 'Review: animals and plants', id: 'Ulasan: hewan dan tumbuhan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '翅膀', options: ['翅膀', '尾巴', '种子'] },
        { kind: K.Listen, word: '昆虫', options: ['昆虫', '困难', '空中'] },
        { kind: K.Collocate, pairs: [['摘', '橘子'], ['养', '宠物'], ['浇', '花'], ['结', '果实']] },
        { kind: K.Contrast, words: ['种类', '品种'], note: { en: '种类 means "kinds" in general and is often used to say how many: 种类很多. 品种 is a breed or variety inside one species of animal or plant: 这个品种的橘子很甜.', id: '种类 berarti "jenis" secara umum, sering untuk menyatakan berapa banyak: 种类很多. 品种 adalah ras atau varietas dalam satu spesies hewan atau tumbuhan: 这个品种的橘子很甜.' }, sentence: say(['这', '是', '一', '个', '新', '品种', '的', '玫瑰', '。'], 'This is a new variety of rose.', 'Ini mawar varietas baru.') },
        { kind: K.Compose, word: '藏', model: say(['小', '猫', '喜欢', '藏', '在', '床', '下面', '。'], 'The kitten likes to hide under the bed.', 'Anak kucing suka bersembunyi di bawah tempat tidur.'), minChars: 8 },
        { kind: K.Build, sentence: say(['看见', '大象', '，', '孩子', '们', '高兴', '得', '不得了', '。'], 'Seeing the elephants, the children were overjoyed.', 'Melihat gajah, anak-anak senang bukan main.'), distractors: ['蛇', '猪'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['猴子', '把', '你', '的', '包', '拿', '走', '了', '？'], 'The monkey took your bag?', 'Monyet mengambil tasmu?'), options: [say(['是', '啊', '，', '后来', '工作', '人员', '帮', '我', '拿', '回来', '了', '。'], 'Yes, then a staff member got it back for me.', 'Iya, lalu petugas membantuku mengambilnya kembali.'), say(['我', '不', '喜欢', '喝', '咖啡', '。'], 'I don\'t like coffee.', 'Aku tidak suka kopi.'), say(['包', '里', '有', '三', '本', '书', '，', '很', '便宜', '。'], 'There are three books in the bag, very cheap.', 'Di tas ada tiga buku, murah sekali.')], answer: 0 },
        { kind: K.Match, words: ['咬', '摸', '浇', '藏'] },
        { kind: K.Listen, word: '玫瑰', options: ['玫瑰', '没有', '妹妹'] },
        { kind: K.Match, words: ['桃', '梨', '橘子', '橙子'] },
      ],
    },
  ],
};
