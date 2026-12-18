import { HSK3_U7_TEXT } from './hsk3-text/u7';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT7 teaches ordering takeaway and treating friends: hunger and
 * thirst, menus, drinks, service, fruit and cake. Story: after an exam Rina
 * and her friends are hungry, read a menu and order takeaway; Li Ming pays,
 * Rina brings a banana cake she made. Only 2025 HSK level 1–2 words and this
 * unit's level 3 words appear; grammar cards name their 2025 syllabus
 * numbers (164 特别, 177 或/或者, 230 先……再/然后……, 231 或者……或者……).
 * All text is original.
 */
export const HSK3_UNIT7: Unit = {
  id: 'hsk3-u7',
  level: 3,
  title: { en: 'Takeaway & treats', id: 'Pesan antar & traktiran' },
  scene: {
    en: 'Read a menu, order takeaway and drinks, and share a cake with friends',
    id: 'Membaca menu, memesan makanan dan minuman, dan berbagi kue dengan teman',
  },
  goal: {
    en: 'I can read a menu, order takeaway and drinks, and treat friends.',
    id: 'Saya bisa membaca menu, memesan makanan dan minuman untuk dibawa pulang, dan mentraktir teman.',
  },
  emblem: '外卖',
  lessons: [
    {
      id: 'hsk3-u7-l1',
      title: { en: 'Hungry after the exam', id: 'Lapar setelah ujian' },
      teaches: ['饿', '渴', '特别', '方便面', '饱'],
      exercises: [
        {
          kind: K.NewWord,
          word: '饿',
          example: say(
            ['考', '完', '了', '，', '大家', '都', '饿', '了', '。'],
            'The exam is over and everyone is hungry.',
            'Ujian selesai dan semua orang lapar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '渴',
          example: say(
            ['天气', '很', '热', '，', '我', '很', '渴', '。'],
            "It's hot and I'm thirsty.",
            'Cuacanya panas, saya haus.',
          ),
        },
        { kind: K.Listen, word: '饿', options: ['饿', '渴', '二'] },
        {
          kind: K.NewWord,
          word: '特别',
          example: say(['我', '今天', '特别', '饿', '。'], "I'm especially hungry today.", 'Hari ini saya lapar sekali.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 164〕特别 "especially; very"', id: '〔三级 164〕特别 "sangat; terutama"' },
            pattern: '特别 + adjective / verb of liking',
            rule: {
              en: '特别 goes before an adjective or a verb like 喜欢 and makes it stronger than 很. It is more lively than 非常 in everyday talk.',
              id: '特别 diletakkan sebelum kata sifat atau kata kerja seperti 喜欢 dan membuatnya lebih kuat daripada 很. Dalam percakapan sehari-hari terasa lebih hidup daripada 非常.',
            },
            examples: [
              say(['今天', '特别', '热', '。'], "It's especially hot today.", 'Hari ini panas sekali.'),
              say(
                ['丽娜', '特别', '喜欢', '吃', '水果', '。'],
                'Rina especially likes eating fruit.',
                'Rina sangat suka makan buah.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['考', '完', '了', '，', '我', '特别', '饿', '。'],
            "The exam is over, and I'm really hungry.",
            'Ujian selesai, saya lapar sekali.',
          ),
          distractors: ['吗', '呢'],
        },
        {
          kind: K.NewWord,
          word: '方便面',
          example: say(['我', '不', '想', '吃', '方便面', '。'], "I don't want to eat instant noodles.", 'Saya tidak mau makan mi instan.'),
        },
        {
          kind: K.NewWord,
          word: '饱',
          example: say(['我', '吃', '饱', '了', '，', '谢谢', '！'], "I'm full, thanks!", 'Saya sudah kenyang, terima kasih!'),
        },
        { kind: K.ChooseMeaning, word: '饱', options: ['饱', '饿', '渴'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '饿', '不', '饿', '？'], 'Are you hungry?', 'Kamu lapar tidak?'),
          options: [
            say(
              ['我', '特别', '饿', '，', '我们', '去', '吃', '饭', '吧', '。'],
              "I'm really hungry. Let's go and eat.",
              'Saya lapar sekali. Ayo kita makan.',
            ),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['今天', '星期天', '。'], 'Today is Sunday.', 'Hari ini hari Minggu.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '吃', '饱', '了', '吗', '？'], 'Are you full?', 'Kamu sudah kenyang?'),
          options: [
            say(['吃', '饱', '了', '，', '谢谢', '！'], "Yes, I'm full. Thanks!", 'Sudah kenyang, terima kasih!'),
            say(['我', '叫', '李明', '。'], 'My name is Li Ming.', 'Nama saya Li Ming.'),
            say(['他', '在', '学校', '。'], 'He is at school.', 'Dia di sekolah.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '饿', options: ['é', 'ě', 'è'] },
        {
          kind: K.Speak,
          sentence: say(
            ['考', '完', '了', '，', '我', '特别', '饿', '。'],
            "The exam is over, and I'm really hungry.",
            'Ujian selesai, saya lapar sekali.',
          ),
        },
        { kind: K.Write, word: '饱', char: '饱' },
        { kind: K.Match, words: ['饿', '渴', '特别', '方便面', '饱'] },
      ],
    },
    {
      id: 'hsk3-u7-l2',
      title: { en: 'Menu first, then order', id: 'Lihat menu dulu, lalu pesan' },
      teaches: ['菜单', '外卖', '先', '然后', '鸡'],
      exercises: [
        {
          kind: K.NewWord,
          word: '菜单',
          example: say(['请', '给', '我', '菜单', '。'], 'Please give me the menu.', 'Tolong berikan saya menunya.'),
        },
        {
          kind: K.NewWord,
          word: '外卖',
          example: say(['我们', '点', '外卖', '吧', '！'], "Let's order takeaway!", 'Ayo kita pesan antar makanan!'),
        },
        { kind: K.ChooseHanzi, word: '外卖', options: ['外卖', '外边', '菜单'] },
        {
          kind: K.NewWord,
          word: '先',
          example: say(['我们', '先', '看', '菜单', '。'], "Let's look at the menu first.", 'Kita lihat menunya dulu.'),
        },
        {
          kind: K.NewWord,
          word: '然后',
          example: say(
            ['先', '看', '菜单', '，', '然后', '点', '菜', '。'],
            'First look at the menu, then order.',
            'Lihat menu dulu, lalu pesan makanan.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 230〕先……，再/然后……', id: '〔三级 230〕先……，再/然后……' },
            pattern: '先 + action 1，再 / 然后 + action 2',
            rule: {
              en: 'Use 先 for what happens first and 再 or 然后 for what comes next. 再 goes right before the second verb; 然后 starts the second part.',
              id: 'Gunakan 先 untuk hal yang terjadi dulu, dan 再 atau 然后 untuk hal berikutnya. 再 tepat sebelum kata kerja kedua; 然后 membuka bagian kedua.',
            },
            examples: [
              say(['先', '洗', '手', '，', '再', '吃', '饭', '。'], 'Wash your hands first, then eat.', 'Cuci tangan dulu, baru makan.'),
              say(
                ['我们', '先', '看', '菜单', '，', '然后', '点', '外卖', '。'],
                "Let's look at the menu first, then order takeaway.",
                'Kita lihat menu dulu, lalu pesan antar makanan.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '先', '看', '菜单', '，', '然后', '点', '外卖', '。'],
            "Let's look at the menu first, then order takeaway.",
            'Kita lihat menu dulu, lalu pesan antar makanan.',
          ),
          distractors: ['吗', '呢'],
        },
        {
          kind: K.NewWord,
          word: '鸡',
          example: say(['李明', '想', '吃', '鸡', '和', '米饭', '。'], 'Li Ming wants chicken and rice.', 'Li Ming ingin makan ayam dan nasi.'),
        },
        { kind: K.Listen, word: '鸡', options: ['鸡', '几', '鱼'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我们', '吃', '什么', '？'], 'What shall we eat?', 'Kita makan apa?'),
          options: [
            say(
              ['先', '看', '菜单', '，', '然后', '点', '外卖', '。'],
              "Let's look at the menu first, then order takeaway.",
              'Lihat menu dulu, lalu pesan antar makanan.',
            ),
            say(['我', '有', '一', '个', '弟弟', '。'], 'I have a younger brother.', 'Saya punya seorang adik laki-laki.'),
            say(['我', '家', '在', '雅加达', '。'], 'My home is in Jakarta.', 'Rumah saya di Jakarta.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['外卖', '什么', '时候', '到', '？'], 'When will the takeaway arrive?', 'Kapan makanannya sampai?'),
          options: [
            say(['还', '要', '二', '十', '分钟', '。'], 'Another twenty minutes.', 'Dua puluh menit lagi.'),
            say(['我', '想', '吃', '鸡', '。'], 'I want chicken.', 'Saya ingin makan ayam.'),
            say(['菜单', '在', '桌子', '上', '。'], 'The menu is on the table.', 'Menunya di atas meja.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '鸡', options: ['jī', 'jí', 'jǐ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['先', '洗', '手', '，', '再', '吃', '饭', '。'],
            'Wash your hands first, then eat.',
            'Cuci tangan dulu, baru makan.',
          ),
        },
        { kind: K.Write, word: '先', char: '先' },
        { kind: K.Match, words: ['菜单', '外卖', '先', '然后', '鸡'] },
      ],
    },
    {
      id: 'hsk3-u7-l3',
      title: { en: 'Water or a soft drink?', id: 'Air atau minuman?' },
      teaches: ['饮料', '矿泉水', '或者', '或', '瓶子'],
      exercises: [
        {
          kind: K.NewWord,
          word: '饮料',
          example: say(['你', '想', '喝', '什么', '饮料', '？'], 'What would you like to drink?', 'Kamu mau minuman apa?'),
        },
        {
          kind: K.NewWord,
          word: '矿泉水',
          example: say(['我', '要', '矿泉水', '。'], "I'd like mineral water.", 'Saya mau air mineral.'),
        },
        { kind: K.ChooseMeaning, word: '矿泉水', options: ['矿泉水', '饮料', '牛奶'] },
        {
          kind: K.NewWord,
          word: '或者',
          example: say(
            ['茶', '或者', '咖啡', '，', '都', '可以', '。'],
            'Tea or coffee, either is fine.',
            'Teh atau kopi, dua-duanya boleh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '或',
          example: say(['米饭', '或', '面条儿', '都', '可以', '。'], 'Rice or noodles are both fine.', 'Nasi atau mi, boleh saja.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 177〕或、或者 "or"', id: '〔三级 177〕或、或者 "atau"' },
            pattern: 'A + 或者 / 或 + B',
            rule: {
              en: '或者 (short form 或) means "or" in statements. In a question asking someone to choose, use 还是 instead.',
              id: '或者 (bentuk singkat 或) berarti "atau" dalam kalimat berita. Dalam pertanyaan pilihan, gunakan 还是.',
            },
            examples: [
              say(['我', '想', '喝', '奶茶', '或者', '咖啡', '。'], "I'd like milk tea or coffee.", 'Saya ingin minum teh susu atau kopi.'),
              say(['你', '喝', '茶', '还是', '咖啡', '？'], 'Do you drink tea or coffee?', 'Kamu minum teh atau kopi?'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 231〕或者……，或者……', id: '〔三级 231〕或者……，或者……' },
            pattern: '或者 + choice 1，或者 + choice 2',
            rule: {
              en: 'Put 或者 before each of two choices to say "either … or …".',
              id: 'Letakkan 或者 sebelum setiap pilihan untuk berarti "entah … atau …".',
            },
            examples: [
              say(
                ['星期天', '我', '或者', '在', '家', '休息', '，', '或者', '去', '看', '电影', '。'],
                'On Sunday I either rest at home or go to see a film.',
                'Hari Minggu saya entah istirahat di rumah atau menonton film.',
              ),
              say(['或者', '你', '来', '，', '或者', '我', '去', '。'], 'Either you come or I go.', 'Entah kamu yang datang atau saya yang pergi.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '可以', '喝', '矿泉水', '或者', '饮料', '。'],
            'You can have mineral water or a soft drink.',
            'Kamu boleh minum air mineral atau minuman lain.',
          ),
          distractors: ['还是', '吗'],
        },
        {
          kind: K.NewWord,
          word: '瓶子',
          example: say(['瓶子', '里', '没有', '水', '了', '。'], 'There is no water left in the bottle.', 'Di botol sudah tidak ada air.'),
        },
        { kind: K.Listen, word: '瓶子', options: ['瓶子', '杯子', '饮料'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '想', '喝', '什么', '？'], 'What would you like to drink?', 'Kamu mau minum apa?'),
          options: [
            say(['矿泉水', '或者', '茶', '，', '都', '可以', '。'], 'Mineral water or tea, either is fine.', 'Air mineral atau teh, boleh saja.'),
            say(['外卖', '到', '了', '。'], 'The takeaway is here.', 'Makanannya sudah sampai.'),
            say(['我', '有', '两', '个', '姐姐', '。'], 'I have two older sisters.', 'Saya punya dua kakak perempuan.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '喝', '奶茶', '还是', '矿泉水', '？'], 'Milk tea or mineral water?', 'Kamu minum teh susu atau air mineral?'),
          options: [
            say(['矿泉水', '，', '我', '很', '渴', '。'], "Mineral water. I'm thirsty.", 'Air mineral, saya haus.'),
            say(['我', '是', '中国', '人', '。'], 'I am Chinese.', 'Saya orang Tiongkok.'),
            say(['他', '是', '我', '哥哥', '。'], 'He is my older brother.', 'Dia kakak laki-laki saya.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '或', options: ['huó', 'huò', 'huǒ'] },
        {
          kind: K.Speak,
          sentence: say(['我', '想', '喝', '奶茶', '或者', '咖啡', '。'], "I'd like milk tea or coffee.", 'Saya ingin minum teh susu atau kopi.'),
        },
        { kind: K.Write, word: '或', char: '或' },
        { kind: K.Match, words: ['饮料', '矿泉水', '或者', '或', '瓶子'] },
      ],
    },
    {
      id: 'hsk3-u7-l4',
      title: { en: "Li Ming's treat", id: 'Traktiran Li Ming' },
      teaches: ['请客', '客人', '服务', '西瓜', '新鲜'],
      exercises: [
        {
          kind: K.NewWord,
          word: '请客',
          example: say(['今天', '李明', '请客', '！'], "Today Li Ming's treat!", 'Hari ini Li Ming yang traktir!'),
        },
        {
          kind: K.NewWord,
          word: '客人',
          example: say(['今天', '家', '里', '有', '客人', '。'], 'We have guests at home today.', 'Hari ini ada tamu di rumah.'),
        },
        { kind: K.ChooseHanzi, word: '客人', options: ['客人', '请客', '家人'] },
        {
          kind: K.NewWord,
          word: '服务',
          example: say(
            ['这', '家', '饭店', '的', '服务', '很', '好', '。'],
            'The service at this restaurant is very good.',
            'Layanan di restoran ini sangat baik.',
          ),
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '家', '外卖', '的', '服务', '怎么样', '？'], "How is this takeaway shop's service?", 'Bagaimana layanan pesan antar ini?'),
          options: [
            say(['很', '好', '，', '送', '得', '特别', '快', '。'], "Very good. They deliver really fast.", 'Sangat baik, antarnya cepat sekali.'),
            say(['我', '不', '饿', '。'], "I'm not hungry.", 'Saya tidak lapar.'),
            say(['今天', '是', '五', '月', '一', '号', '。'], 'Today is May 1st.', 'Hari ini tanggal 1 Mei.'),
          ],
          answer: 0,
        },
        {
          kind: K.NewWord,
          word: '西瓜',
          example: say(['我', '特别', '喜欢', '吃', '西瓜', '。'], 'I especially love watermelon.', 'Saya sangat suka makan semangka.'),
        },
        {
          kind: K.NewWord,
          word: '新鲜',
          example: say(['这', '个', '西瓜', '很', '新鲜', '。'], 'This watermelon is very fresh.', 'Semangka ini sangat segar.'),
        },
        { kind: K.ChooseMeaning, word: '新鲜', options: ['新鲜', '新', '好吃'] },
        {
          kind: K.Build,
          sentence: say(
            ['今天', '李明', '请客', '，', '我们', '先', '吃', '西瓜', '。'],
            "Today Li Ming is treating us. Let's have watermelon first.",
            'Hari ini Li Ming traktir, kita makan semangka dulu.',
          ),
          distractors: ['吗', '呢'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['今天', '谁', '请客', '？'], "Who's treating today?", 'Hari ini siapa yang traktir?'),
          options: [
            say(['李明', '请客', '。'], "Li Ming's treat.", 'Li Ming yang traktir.'),
            say(['我', '很', '饱', '。'], "I'm full.", 'Saya kenyang.'),
            say(['在', '饭店', '。'], 'At the restaurant.', 'Di restoran.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '西瓜', options: ['xīguā', 'xíguā', 'xīguà'] },
        {
          kind: K.Speak,
          sentence: say(['这', '个', '西瓜', '很', '新鲜', '。'], 'This watermelon is very fresh.', 'Semangka ini sangat segar.'),
        },
        { kind: K.Write, word: '西瓜', char: '瓜' },
        { kind: K.Match, words: ['请客', '客人', '服务', '西瓜', '新鲜'] },
      ],
    },
    {
      id: 'hsk3-u7-l5',
      title: { en: "Rina's banana cake", id: 'Kue pisang Rina' },
      teaches: ['蛋糕', '糖', '甜', '尝', '香蕉'],
      exercises: [
        {
          kind: K.NewWord,
          word: '蛋糕',
          example: say(['丽娜', '做', '了', '一', '个', '蛋糕', '。'], 'Rina made a cake.', 'Rina membuat sebuah kue.'),
        },
        {
          kind: K.NewWord,
          word: '糖',
          example: say(['蛋糕', '里', '有', '糖', '。'], 'There is sugar in the cake.', 'Di dalam kue ada gula.'),
        },
        {
          kind: K.NewWord,
          word: '甜',
          example: say(['这', '个', '蛋糕', '特别', '甜', '。'], 'This cake is really sweet.', 'Kue ini manis sekali.'),
        },
        { kind: K.Listen, word: '甜', options: ['甜', '糖', '天'] },
        {
          kind: K.NewWord,
          word: '尝',
          example: say(['你', '尝', '一下', '！'], 'Have a taste!', 'Coba cicipi!'),
        },
        {
          kind: K.NewWord,
          word: '香蕉',
          example: say(['这', '是', '香蕉', '蛋糕', '。'], 'This is a banana cake.', 'Ini kue pisang.'),
        },
        { kind: K.ChooseMeaning, word: '香蕉', options: ['香蕉', '西瓜', '苹果'] },
        {
          kind: K.Build,
          sentence: say(
            ['你', '先', '尝', '一下', '我', '做', '的', '蛋糕', '。'],
            'Try the cake I made first.',
            'Cicipi dulu kue buatan saya.',
          ),
          distractors: ['吗', '得'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '是', '什么', '蛋糕', '？'], 'What kind of cake is this?', 'Ini kue apa?'),
          options: [
            say(
              ['香蕉', '蛋糕', '，', '印度尼西亚', '人', '特别', '喜欢', '。'],
              'Banana cake. Indonesians love it.',
              'Kue pisang, orang Indonesia sangat suka.',
            ),
            say(['我', '不', '渴', '。'], "I'm not thirsty.", 'Saya tidak haus.'),
            say(['我们', '去', '商店', '。'], "We're going to the shop.", 'Kami pergi ke toko.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['蛋糕', '甜', '不', '甜', '？'], 'Is the cake sweet?', 'Kuenya manis tidak?'),
          options: [
            say(['很', '甜', '，', '特别', '好吃', '！'], "Very sweet, and really tasty!", 'Manis sekali, enak banget!'),
            say(['他', '是', '客人', '。'], 'He is a guest.', 'Dia tamu.'),
            say(['外卖', '到', '了', '。'], 'The takeaway is here.', 'Makanannya sudah sampai.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '糖', options: ['tāng', 'táng', 'tǎng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['你', '尝', '一下', '，', '这', '个', '蛋糕', '很', '甜', '。'],
            'Have a taste. This cake is very sweet.',
            'Coba cicipi, kue ini manis sekali.',
          ),
        },
        { kind: K.Write, word: '甜', char: '甜' },
        { kind: K.Match, words: ['蛋糕', '糖', '甜', '尝', '香蕉'] },
      ],
    },
    HSK3_U7_TEXT,
    {
      id: 'hsk3-u7-l6',
      title: { en: 'Review: takeaway & treats', id: 'Ulangan: pesan antar & traktiran' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '外卖', options: ['外卖', '菜单', '服务'] },
        { kind: K.Listen, word: '饮料', options: ['饮料', '矿泉水', '方便面'] },
        { kind: K.ChooseHanzi, word: '渴', options: ['渴', '饿', '饱'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我们', '点', '外卖', '吧', '，', '你', '想', '吃', '什么', '？'], "Let's order takeaway. What do you want to eat?", 'Ayo pesan antar. Kamu mau makan apa?'),
          options: [
            say(
              ['鸡', '或者', '鱼', '都', '可以', '，', '我', '特别', '饿', '。'],
              "Chicken or fish, either is fine. I'm really hungry.",
              'Ayam atau ikan boleh saja, saya lapar sekali.',
            ),
            say(['我', '吃', '饱', '了', '。'], "I'm full.", 'Saya sudah kenyang.'),
            say(['瓶子', '在', '那儿', '。'], 'The bottle is over there.', 'Botolnya di sana.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '先', '吃', '饭', '，', '然后', '吃', '蛋糕', '。'],
            "Let's eat the meal first, then the cake.",
            'Kita makan nasi dulu, lalu makan kue.',
          ),
          distractors: ['或者', '吗'],
        },
        { kind: K.ChooseMeaning, word: '尝', options: ['尝', '请客', '新鲜'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['客人', '来', '了', '，', '我们', '先', '做', '什么', '？'], 'The guests are here. What do we do first?', 'Tamu sudah datang. Kita lakukan apa dulu?'),
          options: [
            say(
              ['先', '给', '客人', '喝', '饮料', '，', '再', '吃', '西瓜', '。'],
              'First give the guests drinks, then have watermelon.',
              'Beri tamu minuman dulu, lalu makan semangka.',
            ),
            say(['我', '不', '喜欢', '方便面', '。'], "I don't like instant noodles.", 'Saya tidak suka mi instan.'),
            say(['我', '叫', '丽娜', '。'], 'My name is Rina.', 'Nama saya Rina.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '家', '店', '的', '水果', '特别', '新鲜', '。'],
            "This shop's fruit is especially fresh.",
            'Buah di toko ini segar sekali.',
          ),
          distractors: ['或', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '喜欢', '甜', '的', '吗', '？'], 'Do you like sweet things?', 'Kamu suka yang manis?'),
          options: [
            say(['喜欢', '，', '我', '特别', '喜欢', '吃', '糖', '。'], 'Yes, I really love sweets.', 'Suka, saya sangat suka makan permen.'),
            say(['我', '渴', '了', '。'], "I'm thirsty.", 'Saya haus.'),
            say(['矿泉水', '在', '瓶子', '里', '。'], 'The mineral water is in the bottle.', 'Air mineralnya di dalam botol.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '香蕉', options: ['香蕉', '西瓜', '蛋糕'] },
        { kind: K.Tone, word: '甜', options: ['tiān', 'tián', 'tiàn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['今天', '李明', '请客', '，', '我们', '点', '外卖', '。'],
            "Today Li Ming is treating us; we're ordering takeaway.",
            'Hari ini Li Ming traktir, kita pesan antar makanan.',
          ),
        },
        { kind: K.Write, word: '外卖', char: '外' },
        { kind: K.Match, words: ['饮料', '客人', '糖', '鸡', '然后'] },
      ],
    },
  ],
};
