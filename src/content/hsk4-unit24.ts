import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** U24_TEXT is the short text of the unit's reading & writing lesson. */
const U24_TEXT: Passage = {
  title: { en: 'Translating a story', id: 'Menerjemahkan cerita' },
  lines: [
    { sentence: say(['丽娜', '很', '喜欢', '看', '中文', '小说', '，', '每', '个', '星期', '都', '去', '图书馆', '借', '书', '。'], 'Rina loves reading Chinese novels and borrows books from the library every week.', 'Rina suka membaca novel Mandarin dan setiap minggu meminjam buku di perpustakaan.') },
    { sentence: say(['最近', '她', '看', '了', '一', '本', '很', '有趣', '的', '小说', '，', '作者', '是', '一', '位', '年轻', '的', '作家', '。'], 'Recently she read a very interesting novel by a young writer.', 'Baru-baru ini dia membaca novel yang sangat menarik karya seorang penulis muda.') },
    { sentence: say(['小说', '的', '内容', '很', '简单', '，', '写', '的', '是', '一', '个', '孩子', '和', '他', '的', '爷爷', '。'], 'The story is simple: it is about a child and his grandpa.', 'Isinya sederhana, tentang seorang anak dan kakeknya.') },
    { sentence: say(['里面', '有', '很', '多', '好笑', '的', '地方', '，', '也', '有', '让', '人', '难过', '的', '地方', '。'], 'Parts of it are funny, and parts of it make you sad.', 'Ada banyak bagian yang lucu, ada juga yang membuat sedih.') },
    { sentence: say(['丽娜', '想', '让', '妈妈', '也', '看', '一', '看', '，', '可是', '妈妈', '不', '懂', '中文', '。'], 'Rina wanted her mum to read it too, but her mum doesn\'t understand Chinese.', 'Rina ingin ibunya juga membacanya, tapi ibunya tidak mengerti bahasa Mandarin.') },
    { sentence: say(['所以', '她', '决定', '把', '第', '一', '个', '故事', '翻译', '给', '妈妈', '看', '。'], 'So she decided to translate the first story for her mum.', 'Jadi dia memutuskan menerjemahkan cerita pertama untuk ibunya.') },
    { sentence: say(['翻译', '比', '她', '想', '的', '难', '多', '了', '，', '有的', '说法', '她', '不', '知道', '怎么', '翻译', '。'], 'Translating was much harder than she thought; she didn\'t know how to put some expressions.', 'Menerjemahkan jauh lebih sulit dari dugaannya; ada ungkapan yang dia tidak tahu cara menerjemahkannya.') },
    { sentence: say(['她', '去', '问', '刘', '老师', '，', '刘', '老师', '一', '句', '一', '句', '地', '帮', '她', '看', '，', '还', '帮', '她', '改', '了', '几', '个', '地方', '。'], 'She asked Teacher Liu, who went through it sentence by sentence with her and corrected a few places.', 'Dia bertanya ke Pak Liu, yang memeriksanya kalimat demi kalimat dan memperbaiki beberapa bagian.') },
    { sentence: say(['一', '个', '星期', '以后', '，', '她', '终于', '翻译', '完', '了', '。'], 'A week later she finally finished.', 'Seminggu kemudian akhirnya selesai.') },
    { sentence: say(['妈妈', '看', '了', '以后', '说', '，', '这', '是', '她', '看', '过_guo', '的', '最', '有意思', '的', '文章', '。'], 'After reading it, her mum said it was the most interesting piece she had ever read.', 'Setelah membacanya, ibunya bilang itu tulisan paling menarik yang pernah dia baca.') },
  ],
};

/** U24_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U24_TALK: Passage = {
  title: { en: 'Teacher Liu reads Rina\'s essay', id: 'Pak Liu membaca karangan Rina' },
  lines: [
    { speaker: Character.Liu, sentence: say(['丽娜', '，', '你', '这', '篇', '文章', '写', '得', '很', '好', '，', '内容', '很', '丰富', '。'], 'Rina, this essay of yours is well written, with rich content.', 'Rina, karanganmu ini bagus, isinya kaya.') },
    { speaker: Character.Rina, sentence: say(['谢谢', '刘', '老师', '！', '我', '写', '了', '三', '个', '晚上', '。'], 'Thank you, Teacher Liu! It took me three evenings.', 'Terima kasih, Pak Liu! Aku menulisnya tiga malam.') },
    { speaker: Character.Liu, sentence: say(['不过', '有', '几', '个', '字', '写', '错', '了', '，', '我', '帮', '你', '改', '了', '。'], 'But a few characters are wrong; I\'ve corrected them for you.', 'Tapi ada beberapa karakter yang salah, sudah saya perbaiki.') },
    { speaker: Character.Rina, sentence: say(['我', '写', '字', '的', '时候', '太', '着急', '了', '。'], 'I was in too much of a hurry when I wrote.', 'Aku terlalu terburu-buru waktu menulis.') },
    { speaker: Character.Liu, sentence: say(['还', '有', '，', '这个', '说法', '不', '太', '对', '，', '中国', '人', '一般', '不', '这么', '说', '。'], 'Also, this expression isn\'t quite right; Chinese people don\'t usually say it this way.', 'Selain itu, ungkapan ini kurang tepat; orang Tiongkok biasanya tidak bilang begitu.') },
    { speaker: Character.Rina, sentence: say(['我', '明白', '了', '，', '以后', '我', '会', '多', '看', '一些', '杂志', '，', '多', '学', '一些', '新', '说法', '。'], 'I see. From now on I\'ll read more magazines and learn more new expressions.', 'Aku paham. Mulai sekarang aku akan lebih banyak membaca majalah dan belajar ungkapan baru.') },
  ],
};
/**
 * HSK4_UNIT24 teaches reading and writing with 2025 level 1–3 words, level-4
 * words planned for units 1–23 and this unit's level-4 words.
 * Grammar: 〔四级 247〕专用名量词 袋、棵、台、幅 (打 dá is not taught: it has no
 * separate entry in the word list), 〔四级 269〕一A一B, 〔四级 266〕等2、者、之、就是.
 * Story: Rina reads Chinese novels and magazines, writes an essay that Teacher Liu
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
  goal: {
    en: 'I can talk about books and magazines and say what I think of what I read.',
    id: 'Saya bisa membicarakan buku dan majalah serta menyampaikan pendapat tentang bacaan saya.',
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
          speaker: Character.Liu,
          prompt: say(['你', '的', '作文', '写', '得', '不', '错', '，', '可是', '这', '句', '的', '说法', '不', '对', '。'], 'Your essay is good, but this sentence is phrased wrongly.', 'Karanganmu bagus, tapi kalimat ini cara mengatakannya salah.'),
          options: [
            say(['我', '不', '喜欢', '汉字', '。'], 'I don’t like Chinese characters.', 'Saya tidak suka hanzi.'),
            say(['谢谢', '老师', '，', '我', '马上', '改', '。'], 'Thank you, I will correct it right away.', 'Terima kasih, Pak Guru, saya segera memperbaikinya.'),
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
          example: say(['图书馆', '里', '有', '小说', '、', '杂志', '等', '很', '多', '书', '。'], 'The library has novels, magazines and many other kinds of books.', 'Perpustakaan punya novel, majalah, dan banyak buku lainnya.'),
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
              say(['我', '喜欢', '看', '小说', '、', '杂志', '等', '。'], 'I like reading novels, magazines and so on.', 'Saya suka membaca novel, majalah, dan sebagainya.'),
              say(['这', '是', '我', '最', '喜欢', '的', '作品', '之', '一', '。'], 'This is one of my favourite works.', 'Ini salah satu karya favorit saya.'),
              say(['有', '问题', '问', '我', '就是', '了', '。'], 'If you have a question, just ask me.', 'Kalau ada pertanyaan, tanya saya saja.'),
            ],
          },
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            [
              '丽娜', '很', '喜欢', '读', '书', '。', '她', '看', '小说', '、', '杂志', '等', '。', '上', '个', '月', '，', '她', '把', '一', '本', '中国', '小说', '翻译', '给',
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
      id: 'hsk4-u24-text',
      title: { en: 'Reading & writing: a story for Mum', id: 'Membaca & menulis: cerita untuk Ibu' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U24_TEXT },
        { kind: K.ReadPassage, passage: U24_TEXT, question: { prompt: say(['丽娜', '看', '的', '小说', '写', '的', '是', '什么', '？'], 'What is the novel Rina read about?', 'Novel yang dibaca Rina tentang apa?'), options: [say(['一', '个', '作家', '的', '生活'], 'A writer\'s life', 'Kehidupan seorang penulis'),
          say(['一', '个', '孩子', '和', '他', '的', '爷爷'], 'A child and his grandpa', 'Seorang anak dan kakeknya'),
          say(['中国', '的', '历史'], 'Chinese history', 'Sejarah Tiongkok'),
          say(['学校', '里', '的', '笑话'], 'Jokes at school', 'Lelucon di sekolah')], answer: 1 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U24_TEXT, question: { prompt: say(['丽娜', '为什么', '要', '翻译', '这个', '故事', '？'], 'Why did Rina translate the story?', 'Kenapa Rina menerjemahkan cerita itu?'), options: [say(['老师', '让', '她', '翻译'], 'Her teacher told her to', 'Gurunya menyuruh'),
          say(['她', '要', '参加', '比赛'], 'For a contest', 'Untuk lomba'),
          say(['作者', '请', '她', '翻译'], 'The writer asked her', 'Penulisnya memintanya'),
          say(['她', '想', '让', '妈妈', '也', '看', '一', '看'], 'She wanted her mum to read it', 'Dia ingin ibunya juga membacanya')], answer: 3 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U24_TEXT, question: { prompt: say(['翻译', '的', '时候', '，', '刘', '老师', '怎么', '帮', '她', '？'], 'How did Teacher Liu help with the translation?', 'Bagaimana Pak Liu membantunya menerjemahkan?'), options: [say(['一', '句', '一', '句', '地', '看', '，', '还', '改', '了', '几', '个', '地方'], 'Went through it sentence by sentence and corrected a few places', 'Memeriksa kalimat demi kalimat dan memperbaiki beberapa bagian'),
          say(['帮', '她', '翻译', '了', '所有', '的', '故事'], 'Translated the whole story for her', 'Menerjemahkan seluruh cerita untuknya'),
          say(['给', '她', '借', '了', '一', '本', '书'], 'Lent her a book', 'Meminjaminya buku'),
          say(['让', '她', '不要', '翻译', '了'], 'Told her to stop', 'Menyuruhnya berhenti')], answer: 0 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U24_TALK, question: { prompt: say(['刘', '老师', '觉得', '丽娜', '的', '文章', '怎么样', '？'], 'What does Teacher Liu think of Rina\'s essay?', 'Apa pendapat Pak Liu tentang karangan Rina?'), options: [say(['太', '短', '了'], 'Too short', 'Terlalu pendek'),
          say(['很', '无聊'], 'Very boring', 'Sangat membosankan'),
          say(['写', '得', '很', '好', '，', '内容', '很', '丰富'], 'Well written, with rich content', 'Bagus, isinya kaya'),
          say(['都', '是', '错', '字'], 'Full of wrong characters', 'Penuh salah tulis')], answer: 2 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U24_TALK, question: { prompt: say(['丽娜', '以后', '打算', '怎么', '做', '？'], 'What does Rina plan to do from now on?', 'Apa rencana Rina selanjutnya?'), options: [say(['不', '再', '写', '文章', '了'], 'Stop writing essays', 'Tidak menulis karangan lagi'),
          say(['多', '看', '杂志', '，', '多', '学', '新', '说法'], 'Read more magazines and learn new expressions', 'Banyak membaca majalah dan belajar ungkapan baru'),
          say(['请', '刘', '老师', '帮', '她', '写'], 'Ask Teacher Liu to write for her', 'Meminta Pak Liu menuliskan'),
          say(['每', '天', '写', '一', '篇', '小说'], 'Write a novel every day', 'Menulis satu novel setiap hari')], answer: 1 }, part: { index: 2, of: 2 } },
        { kind: K.Insert, lines: [say(['丽娜', '看', '了', '一', '本', '很', '有趣', '的', '小说', '。'], 'Rina read a very interesting novel.', 'Rina membaca novel yang sangat menarik.'),
          say(['她', '想', '让', '妈妈', '也', '看', '一', '看', '，', '可是', '妈妈', '不', '懂', '中文', '。'], 'She wanted her mum to read it too, but her mum doesn\'t understand Chinese.', 'Dia ingin ibunya juga membacanya, tapi ibunya tidak mengerti bahasa Mandarin.'),
          say(['所以', '她', '决定', '把', '第', '一', '个', '故事', '翻译', '给', '妈妈', '看', '。'], 'So she decided to translate the first story for her mum.', 'Jadi dia memutuskan menerjemahkannya untuk ibunya.'),
          say(['有的', '说法', '她', '不', '知道', '怎么', '翻译', '，', '就', '去', '问', '刘', '老师', '。'], 'She didn\'t know how to put some expressions, so she asked Teacher Liu.', 'Ada ungkapan yang dia tidak tahu cara menerjemahkannya, jadi dia bertanya ke Pak Liu.'),
          say(['一', '个', '星期', '以后', '，', '她', '终于', '翻译', '完', '了', '。'], 'A week later she finally finished.', 'Seminggu kemudian akhirnya selesai.')], removed: [1, 3], extra: [say(['图书馆', '星期', '一', '不', '开', '门', '。'], 'The library is closed on Mondays.', 'Perpustakaan tutup hari Senin.')] },
        { kind: K.Compose, word: '有趣', model: say(['这', '本', '杂志', '的', '内容', '很', '有趣', '，', '我', '每', '个', '月', '都', '买', '。'], 'This magazine is very interesting; I buy it every month.', 'Isi majalah ini sangat menarik, aku membelinya setiap bulan.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Introduce a book or article you like: who wrote it, what is it about, and why do you like it? Write at least 80 characters.', id: 'Perkenalkan buku atau tulisan yang kamu sukai: siapa penulisnya, isinya tentang apa, dan kenapa kamu menyukainya? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['作者', '内容', '有趣'], checklist: [{ en: 'I named the book and its writer.', id: 'Aku menyebutkan judul buku dan penulisnya.' }, { en: 'I said what it is about.', id: 'Aku menyebutkan isinya.' }, { en: 'I gave at least one reason I like it.', id: 'Aku memberi minimal satu alasan aku menyukainya.' }], model: [say(['我', '最', '喜欢', '的', '书', '是', '一', '本', '中国', '小说', '，', '作者', '是', '一', '位', '老', '作家', '。'], 'My favourite book is a Chinese novel by an old writer.', 'Buku favoritku adalah novel Tiongkok karya seorang penulis tua.'),
          say(['小说', '的', '内容', '是', '一', '个', '年轻', '人', '离开', '家乡', '，', '在', '大', '城市', '找', '工作', '的', '故事', '。'], 'It is the story of a young person who leaves home to find work in a big city.', 'Isinya kisah seorang anak muda yang meninggalkan kampung halaman untuk mencari kerja di kota besar.'),
          say(['这', '本', '书', '很', '有趣', '，', '里面', '有', '很', '多', '好笑', '的', '地方', '。'], 'The book is very interesting and has lots of funny parts.', 'Buku ini sangat menarik dan banyak bagian yang lucu.'),
          say(['我', '喜欢', '它', '，', '因为', '它', '让', '我', '想', '起', '了', '自己', '刚', '来', '中国', '的', '时候', '。'], 'I like it because it reminds me of when I first came to China.', 'Aku menyukainya karena mengingatkanku pada saat pertama datang ke Tiongkok.'),
          say(['我', '已经', '看', '了', '两', '遍', '，', '以后', '还', '想', '再', '看', '。'], 'I\'ve read it twice already and want to read it again.', 'Aku sudah membacanya dua kali dan ingin membacanya lagi.')] },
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
              '这', '本', '杂志', '有', '很', '多', '读者', '。', '里面', '有', '小说', '、', '文章', '、', '笑话', '等', '，', '内容', '很', '丰富', '。', '还', '有', '很', '多', '图', '。',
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
