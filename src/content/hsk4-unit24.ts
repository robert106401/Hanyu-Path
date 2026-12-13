import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT24 teaches reading and writing with 2025 level 1–3 words, level-4
 * words planned for units 1–23 and this unit's level-4 words.
 * Grammar: 〔四级 247〕专用名量词 袋、棵、台、幅 (打 dá is not taught: it has no
 * separate entry in the word list), 〔四级 269〕一A一B, 〔四级 266〕等2、者、之、就是.
 * Story: Rina reads Chinese novels and magazines, writes an essay that Teacher Wang
 * corrects word by word, and translates a story for her family. All text is original.
 */
export const HSK4_UNIT24: Unit = {
  id: 'hsk4-u24',
  level: 4,
  title: { en: 'Reading & writing', id: 'Membaca & menulis' },
  scene: {
    en: 'Rina reads Chinese novels, writes an essay and translates a story for her family',
    id: 'Rina membaca novel Mandarin, menulis karangan, dan menerjemahkan cerita untuk keluarganya',
  },
  emblem: '读书',
  lessons: [
    {
      id: 'hsk4-u24-l1',
      title: { en: 'A Chinese novel', id: 'Novel Mandarin' },
      teaches: ['小说', '作家', '作品', '作者', '读者', '篇'],
      exercises: [
        {
          kind: K.NewWord,
          word: '小说',
          example: say(['丽娜', '在', '看', '一', '本', '中国', '小说', '。'], 'Rina is reading a Chinese novel.', 'Rina sedang membaca sebuah novel Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '作家',
          example: say(['他', '是', '一', '个', '有名', '的', '作家', '。'], 'He is a famous writer.', 'Dia penulis yang terkenal.'),
        },
        { kind: K.ChooseMeaning, word: '小说', options: ['小说', '作家', '电影'] },
        {
          kind: K.NewWord,
          word: '作品',
          example: say(['这', '是', '他', '最', '有名', '的', '作品', '。'], 'This is his most famous work.', 'Ini karyanya yang paling terkenal.'),
        },
        {
          kind: K.NewWord,
          word: '作者',
          example: say(['这', '本', '书', '的', '作者', '是', '一', '个', '老师', '。'], 'The author of this book is a teacher.', 'Penulis buku ini seorang guru.'),
        },
        {
          kind: K.NewWord,
          word: '读者',
          example: say(['这', '本', '小说', '有', '很', '多', '读者', '。'], 'This novel has lots of readers.', 'Novel ini punya banyak pembaca.'),
        },
        { kind: K.Listen, word: '读者', options: ['读者', '作者', '多少'] },
        {
          kind: K.NewWord,
          word: '篇',
          example: say(['我', '写', '了', '一', '篇', '作文', '。'], 'I wrote an essay.', 'Saya menulis sebuah karangan.'),
        },
        {
          kind: K.Build,
          sentence: say(['这', '本', '小说', '的', '作者', '是', '谁', '？'], 'Who is the author of this novel?', 'Siapa penulis novel ini?'),
          distractors: ['读者', '吧'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '在', '看', '什么', '？'], 'What are you reading?', 'Kamu sedang membaca apa?'),
          options: [
            say(['我', '在', '看', '一', '本', '中国', '小说', '，', '作者', '很', '有名', '。'], 'A Chinese novel; the author is very famous.', 'Novel Tiongkok, penulisnya sangat terkenal.'),
            say(['我', '十', '九', '岁', '。'], 'I am nineteen.', 'Saya sembilan belas tahun.'),
            say(['我', '家', '在', '雅加达', '。'], 'My home is in Jakarta.', 'Rumah saya di Jakarta.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '作品', options: ['zuòpǐn', 'zuǒpǐn', 'zuòpīn'] },
        {
          kind: K.Speak,
          sentence: say(['这', '是', '他', '最', '有名', '的', '作品', '。'], 'This is his most famous work.', 'Ini karyanya yang paling terkenal.'),
        },
        { kind: K.Write, word: '小说', char: '说' },
        { kind: K.Match, words: ['小说', '作家', '作品', '作者', '读者'] },
      ],
    },
    {
      id: 'hsk4-u24-l2',
      title: { en: 'Magazines and pictures', id: 'Majalah dan gambar' },
      teaches: ['杂志', '文章', '图', '幅', '首', '袋'],
      exercises: [
        {
          kind: K.NewWord,
          word: '杂志',
          example: say(['图书馆', '里', '有', '很', '多', '中文', '杂志', '。'], 'There are lots of Chinese magazines in the library.', 'Di perpustakaan ada banyak majalah Mandarin.'),
        },
        {
          kind: K.NewWord,
          word: '文章',
          example: say(['这', '本', '杂志', '里', '有', '一', '篇', '文章', '很', '有意思', '。'], 'There is a really interesting article in this magazine.', 'Di majalah ini ada satu artikel yang sangat menarik.'),
        },
        { kind: K.ChooseMeaning, word: '杂志', options: ['杂志', '报纸', '词典'] },
        {
          kind: K.NewWord,
          word: '图',
          example: say(['这', '本', '书', '里', '有', '很', '多', '图', '。'], 'This book has lots of pictures.', 'Buku ini banyak gambarnya.'),
        },
        {
          kind: K.NewWord,
          word: '幅',
          example: say(['丽娜', '买', '了', '一', '幅', '中国', '画', '。'], 'Rina bought a Chinese painting.', 'Rina membeli sebuah lukisan Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '首',
          example: say(['李明', '会', '唱', '很', '多', '首', '中国', '歌', '。'], 'Li Ming can sing lots of Chinese songs.', 'Li Ming bisa menyanyikan banyak lagu Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '袋',
          example: say(['我', '买', '了', '一', '袋', '方便面', '。'], 'I bought a bag of instant noodles.', 'Saya membeli sekantong mi instan.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 247〕 Measure words 袋、棵、台、幅', id: '〔四级 247〕 Kata satuan 袋、棵、台、幅' },
            pattern: 'number + 袋 / 棵 / 台 / 幅 + noun',
            rule: {
              en: 'Each of these measure words goes with its own kind of thing: 袋 for a bag of something (一袋苹果), 棵 for trees and plants (一棵树), 台 for machines (一台电脑), 幅 for paintings and pictures (一幅画). (打 dá, "a dozen", is another one.)',
              id: 'Setiap kata satuan ini dipakai untuk jenis benda tertentu: 袋 untuk sekantong sesuatu (一袋苹果), 棵 untuk pohon dan tanaman (一棵树), 台 untuk mesin (一台电脑), 幅 untuk lukisan dan gambar (一幅画). (打 dá, "selusin", juga termasuk.)',
            },
            examples: [
              say(['妈妈', '买', '了', '两', '袋', '苹果', '。'], 'Mum bought two bags of apples.', 'Ibu membeli dua kantong apel.'),
              say(['书店', '门口', '有', '一', '棵', '大', '树', '。'], 'There is a big tree outside the bookshop.', 'Di depan toko buku ada sebatang pohon besar.'),
              say(['这', '台', '电脑', '是', '新', '的', '，', '那', '幅', '画', '是', '旧', '的', '。'], 'This computer is new; that painting is old.', 'Komputer ini baru, lukisan itu lama.'),
            ],
          },
        },
        { kind: K.ChooseHanzi, word: '幅', options: ['幅', '首', '袋'] },
        {
          kind: K.Build,
          sentence: say(['李明', '会', '唱', '很', '多', '首', '中国', '歌', '。'], 'Li Ming can sing lots of Chinese songs.', 'Li Ming bisa menyanyikan banyak lagu Tiongkok.'),
          distractors: ['幅', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '在', '图书馆', '看', '什么', '？'], 'What do you read at the library?', 'Kamu membaca apa di perpustakaan?'),
          options: [
            say(['我', '在', '吃', '一', '袋', '方便面', '。'], 'I am eating a bag of instant noodles.', 'Saya sedang makan sekantong mi instan.'),
            say(['我', '看', '中文', '杂志', '，', '里面', '的', '文章', '很', '有意思', '。'], 'Chinese magazines; the articles are really interesting.', 'Majalah Mandarin, artikelnya sangat menarik.'),
            say(['我', '的', '电脑', '是', '新', '的', '。'], 'My computer is new.', 'Komputer saya baru.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '杂志', options: ['zázhì', 'zāzhì', 'zázhī'] },
        {
          kind: K.Speak,
          sentence: say(['我', '买', '了', '一', '袋', '方便面', '。'], 'I bought a bag of instant noodles.', 'Saya membeli sekantong mi instan.'),
        },
        { kind: K.Write, word: '图', char: '图' },
        { kind: K.Match, words: ['杂志', '文章', '图', '首', '袋'] },
      ],
    },
    {
      id: 'hsk4-u24-l3',
      title: { en: 'Funny or boring?', id: 'Lucu atau membosankan?' },
      teaches: ['有趣', '无聊', '笑话', '好笑', '开玩笑', '内容'],
      exercises: [
        {
          kind: K.NewWord,
          word: '内容',
          example: say(['这', '本', '书', '的', '内容', '很', '丰富', '。'], 'This book has very rich content.', 'Isi buku ini sangat beragam.'),
        },
        {
          kind: K.NewWord,
          word: '有趣',
          example: say(['这', '本', '小说', '很', '有趣', '。'], 'This novel is very interesting.', 'Novel ini sangat menarik.'),
        },
        {
          kind: K.NewWord,
          word: '无聊',
          example: say(['那', '个', '电影', '太', '无聊', '了', '。'], 'That film is far too boring.', 'Film itu terlalu membosankan.'),
        },
        { kind: K.ChooseMeaning, word: '无聊', options: ['无聊', '有趣', '好笑'] },
        {
          kind: K.NewWord,
          word: '笑话',
          example: say(['李明', '给', '我们', '讲', '了', '一', '个', '笑话', '。'], 'Li Ming told us a joke.', 'Li Ming menceritakan sebuah lelucon kepada kami.'),
        },
        {
          kind: K.NewWord,
          word: '好笑',
          example: say(['这', '个', '笑话', '真', '好笑', '！'], 'This joke is really funny!', 'Lelucon ini lucu sekali!'),
        },
        {
          kind: K.NewWord,
          word: '开玩笑',
          example: say(['别', '生气', '，', '我', '是', '开玩笑', '的', '。'], 'Don’t be angry; I was only joking.', 'Jangan marah, saya cuma bercanda.'),
        },
        { kind: K.Listen, word: '开玩笑', options: ['开玩笑', '笑话', '好笑'] },
        {
          kind: K.Build,
          sentence: say(['这', '本', '书', '的', '内容', '很', '有趣', '。'], 'The content of this book is interesting.', 'Isi buku ini menarik.'),
          distractors: ['无聊', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['那', '本', '小说', '怎么样', '？'], 'How is that novel?', 'Novel itu bagaimana?'),
          options: [
            say(['我', '是', '开玩笑', '的', '。'], 'I was joking.', 'Saya bercanda.'),
            say(['我', '喜欢', '喝', '咖啡', '。'], 'I like coffee.', 'Saya suka kopi.'),
            say(['很', '有趣', '，', '一点儿', '也', '不', '无聊', '。'], 'Really interesting, not boring at all.', 'Sangat menarik, sama sekali tidak membosankan.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '好笑', options: ['hǎoxiào', 'hàoxiào', 'hǎoxiāo'] },
        {
          kind: K.Speak,
          sentence: say(['别', '生气', '，', '我', '是', '开玩笑', '的', '。'], 'Don’t be angry; I was only joking.', 'Jangan marah, saya cuma bercanda.'),
        },
        { kind: K.Write, word: '笑话', char: '笑' },
        { kind: K.Match, words: ['有趣', '无聊', '笑话', '开玩笑', '内容'] },
      ],
    },
    {
      id: 'hsk4-u24-l4',
      title: { en: 'Correcting my essay', id: 'Memperbaiki karanganku' },
      teaches: ['文字', '改', '说法', '叫作', '引起'],
      exercises: [
        {
          kind: K.NewWord,
          word: '文字',
          example: say(['汉字', '是', '中国', '的', '文字', '。'], 'Chinese characters are the writing system of China.', 'Hanzi adalah aksara Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '改',
          example: say(['老师', '帮', '我', '改', '作文', '。'], 'The teacher helps me correct my essay.', 'Guru membantu memperbaiki karangan saya.'),
        },
        { kind: K.ChooseMeaning, word: '改', options: ['改', '写', '读'] },
        {
          kind: K.NewWord,
          word: '说法',
          example: say(['这', '个', '说法', '不', '对', '，', '要', '改', '一下', '。'], 'This way of saying it is wrong; it needs correcting.', 'Cara mengatakan ini salah, perlu diperbaiki.'),
        },
        {
          kind: K.NewWord,
          word: '叫作',
          example: say(['每', '天', '写', '自己', '的', '生活', '，', '叫作', '日记', '。'], 'Writing about your own life every day is called a diary.', 'Menulis kehidupan sendiri setiap hari disebut buku harian.'),
        },
        {
          kind: K.NewWord,
          word: '引起',
          example: say(['这', '篇', '文章', '引起', '了', '很', '多', '读者', '的', '兴趣', '。'], 'This article caught the interest of many readers.', 'Artikel ini menarik minat banyak pembaca.'),
        },
        { kind: K.Listen, word: '引起', options: ['引起', '一起', '已经'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 269〕 一A一B', id: '〔四级 269〕 一A一B' },
            pattern: '一 + A + 一 + B',
            rule: {
              en: 'Put 一 before two related words to describe doing something piece by piece or turn by turn: 一字一句 "word by word, sentence by sentence", 一问一答 "one asks, the other answers", 一来一回 "there and back".',
              id: 'Taruh 一 sebelum dua kata yang berkaitan untuk menggambarkan sesuatu dilakukan satu per satu atau bergantian: 一字一句 "kata demi kata, kalimat demi kalimat", 一问一答 "satu bertanya, satu menjawab", 一来一回 "pulang pergi".',
            },
            examples: [
              say(['老师', '一', '字', '一', '句', '地', '改', '我', '的', '作文', '。'], 'The teacher corrects my essay word by word, sentence by sentence.', 'Guru memperbaiki karangan saya kata demi kata, kalimat demi kalimat.'),
              say(['我们', '一', '问', '一', '答', '，', '练习', '口语', '。'], 'We practise speaking: one asks, the other answers.', 'Kami berlatih berbicara: satu bertanya, satu menjawab.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['老师', '一', '字', '一', '句', '地', '改', '我', '的', '作文', '。'], 'The teacher corrects my essay word by word, sentence by sentence.', 'Guru memperbaiki karangan saya kata demi kata, kalimat demi kalimat.'),
          distractors: ['引起', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '的', '作文', '写', '得', '不', '错', '，', '可是', '这', '句', '的', '说法', '不', '对', '。'], 'Your essay is good, but this sentence is phrased wrongly.', 'Karanganmu bagus, tapi kalimat ini cara mengatakannya salah.'),
          options: [
            say(['我', '不', '喜欢', '汉字', '。'], 'I don’t like Chinese characters.', 'Saya tidak suka hanzi.'),
            say(['谢谢', '老师', '，', '我', '马上', '改', '。'], 'Thank you, I will correct it right away.', 'Terima kasih, Bu Guru, saya segera memperbaikinya.'),
            say(['今天', '星期', '五', '。'], 'Today is Friday.', 'Hari ini hari Jumat.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '文字', options: ['wénzì', 'wěnzì', 'wénzí'] },
        {
          kind: K.Speak,
          sentence: say(['我们', '一', '问', '一', '答', '，', '练习', '口语', '。'], 'We practise speaking: one asks, the other answers.', 'Kami berlatih berbicara: satu bertanya, satu menjawab.'),
        },
        { kind: K.Write, word: '改', char: '改' },
        { kind: K.Match, words: ['文字', '改', '说法', '叫作', '引起'] },
      ],
    },
    {
      id: 'hsk4-u24-l5',
      title: { en: 'Translating a story', id: 'Menerjemahkan cerita' },
      teaches: ['翻译', '之', '者', '就是', '等_deng2'],
      exercises: [
        {
          kind: K.NewWord,
          word: '翻译',
          example: say(['丽娜', '把', '一', '个', '中国', '故事', '翻译', '给', '弟弟', '听', '。'], 'Rina translated a Chinese story for her younger brother.', 'Rina menerjemahkan sebuah cerita Tiongkok untuk adiknya.'),
        },
        {
          kind: K.NewWord,
          word: '之',
          example: say(['他', '是', '中国', '最', '有名', '的', '作家', '之', '一', '。'], 'He is one of the most famous writers in China.', 'Dia salah satu penulis paling terkenal di Tiongkok.'),
        },
        { kind: K.ChooseMeaning, word: '翻译', options: ['翻译', '作家', '读者'] },
        {
          kind: K.NewWord,
          word: '者',
          example: say(['这', '次', '比赛', '的', '报名', '者', '很', '多', '。'], 'There are many applicants for this contest.', 'Pendaftar lomba kali ini banyak.'),
        },
        {
          kind: K.NewWord,
          word: '等_deng2',
          example: say(['图书馆', '里', '有', '小说', '，', '杂志', '等', '很', '多', '书', '。'], 'The library has novels, magazines and many other kinds of books.', 'Perpustakaan punya novel, majalah, dan banyak buku lainnya.'),
        },
        {
          kind: K.NewWord,
          word: '就是',
          example: say(['你', '放心', '就是', '了', '，', '我', '明天', '一定', '翻译', '完', '。'], 'Just relax: I will definitely finish translating it tomorrow.', 'Tenang saja, besok pasti saya selesai menerjemahkannya.'),
        },
        { kind: K.Listen, word: '之', options: ['之', '纸', '字'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 266〕 等、者、之、就是', id: '〔四级 266〕 等、者、之、就是' },
            pattern: 'A，B 等；verb + 者；……之一；……就是了',
            rule: {
              en: '等 (děng) after a list means "and so on". 者 after a verb makes "a person who does it": 报名者 "applicant". 之 is a formal 的: 之一 "one of". 就是 (often with 了) at the end means "just do it, that’s all".',
              id: '等 (děng) setelah daftar berarti "dan sebagainya". 者 setelah kata kerja membentuk "orang yang melakukannya": 报名者 "pendaftar". 之 adalah 的 yang formal: 之一 "salah satu". 就是 (sering dengan 了) di akhir berarti "lakukan saja, itu saja".',
            },
            examples: [
              say(['我', '喜欢', '看', '小说', '，', '杂志', '等', '。'], 'I like reading novels, magazines and so on.', 'Saya suka membaca novel, majalah, dan sebagainya.'),
              say(['这', '是', '我', '最', '喜欢', '的', '作品', '之', '一', '。'], 'This is one of my favourite works.', 'Ini salah satu karya favorit saya.'),
              say(['有', '问题', '问', '我', '就是', '了', '。'], 'If you have a question, just ask me.', 'Kalau ada pertanyaan, tanya saya saja.'),
            ],
          },
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '丽娜', '很', '喜欢', '读', '书', '。', '她', '看', '小说', '，', '杂志', '等', '。', '上', '个', '月', '，', '她', '把', '一', '本', '中国', '小说', '翻译', '给',
              '家', '人', '看', '。', '大家', '都', '说', '很', '有趣', '。', '丽娜', '翻译', '了', '什么', '？',
            ],
            'Rina loves reading. She reads novels, magazines and so on. Last month she translated a Chinese novel for her family to read. Everyone said it was very interesting. What did Rina translate?',
            'Rina suka membaca. Dia membaca novel, majalah, dan sebagainya. Bulan lalu dia menerjemahkan sebuah novel Tiongkok untuk keluarganya. Semua bilang sangat menarik. Apa yang diterjemahkan Rina?',
          ),
          options: [
            say(['一', '本', '杂志', '。'], 'A magazine.', 'Sebuah majalah.'),
            say(['一', '本', '中国', '小说', '。'], 'A Chinese novel.', 'Sebuah novel Tiongkok.'),
            say(['一', '篇', '作文', '。'], 'An essay.', 'Sebuah karangan.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['他', '是', '中国', '最', '有名', '的', '作家', '之', '一', '。'], 'He is one of the most famous writers in China.', 'Dia salah satu penulis paling terkenal di Tiongkok.'),
          distractors: ['者', '吗'],
        },
        { kind: K.Tone, word: '翻译', options: ['fānyì', 'fányì', 'fānyí'] },
        {
          kind: K.Speak,
          sentence: say(['有', '问题', '问', '我', '就是', '了', '。'], 'If you have a question, just ask me.', 'Kalau ada pertanyaan, tanya saya saja.'),
        },
        { kind: K.Write, word: '翻译', char: '译' },
        { kind: K.Match, words: ['翻译', '之', '者', '就是', '等_deng2'] },
      ],
    },
    {
      id: 'hsk4-u24-l6',
      title: { en: 'Reading & writing review', id: 'Ulasan membaca & menulis' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '作者', options: ['作者', '读者', '作品'] },
        { kind: K.ChooseHanzi, word: '有趣', options: ['有趣', '无聊', '好笑'] },
        { kind: K.Listen, word: '篇', options: ['篇', '片', '便宜'] },
        {
          kind: K.Build,
          sentence: say(['书店', '里', '有', '一', '幅', '画', '。'], 'There is a painting in the bookshop.', 'Di toko buku ada sebuah lukisan.'),
          distractors: ['首', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '这', '个', '笑话', '真', '好笑', '！'], 'Your joke is so funny!', 'Leluconmu lucu sekali!'),
          options: [
            say(['谢谢', '，', '我', '还', '有', '很', '多', '笑话', '。'], 'Thanks, I have lots more jokes.', 'Terima kasih, saya masih punya banyak lelucon.'),
            say(['我', '买', '了', '一', '袋', '苹果', '。'], 'I bought a bag of apples.', 'Saya membeli sekantong apel.'),
            say(['这', '台', '电脑', '是', '新', '的', '。'], 'This computer is new.', 'Komputer ini baru.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '这', '本', '杂志', '有', '很', '多', '读者', '。', '里面', '有', '小说', '，', '文章', '，', '笑话', '等', '，', '内容', '很', '丰富', '。', '还', '有', '很', '多', '图', '。',
              '为什么', '这', '本', '杂志', '有', '很', '多', '读者', '？',
            ],
            'This magazine has many readers. It has stories, articles, jokes and more, so the content is rich. There are also lots of pictures. Why does this magazine have many readers?',
            'Majalah ini punya banyak pembaca. Isinya ada cerita, artikel, lelucon, dan sebagainya, jadi isinya beragam. Gambarnya juga banyak. Kenapa majalah ini punya banyak pembaca?',
          ),
          options: [
            say(['因为', '内容', '很', '丰富', '。'], 'Because the content is rich.', 'Karena isinya beragam.'),
            say(['因为', '它', '很', '无聊', '。'], 'Because it is boring.', 'Karena membosankan.'),
            say(['因为', '作者', '是', '老师', '。'], 'Because the author is a teacher.', 'Karena penulisnya guru.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '小说', options: ['xiǎoshuō', 'xiāoshuō', 'xiǎoshuó'] },
        {
          kind: K.Speak,
          sentence: say(['老师', '一', '字', '一', '句', '地', '改', '我', '的', '作文', '。'], 'The teacher corrects my essay word by word, sentence by sentence.', 'Guru memperbaiki karangan saya kata demi kata, kalimat demi kalimat.'),
        },
        { kind: K.Write, word: '作者', char: '者' },
        { kind: K.Match, words: ['文章', '杂志', '幅', '翻译', '引起'] },
      ],
    },
  ],
};
