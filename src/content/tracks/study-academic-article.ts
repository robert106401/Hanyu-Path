import {
  Character,
  ExerciseKind as K,
  MaterialKind,
  OverhearSetting,
  type Material,
  type Sentence,
  type Token,
  type Unit,
} from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** ARTICLE is the short reading set for the Chinese culture class, written for the course. */
const ARTICLE: Material = {
  kind: MaterialKind.Notice,
  title: say(['电子书', '会', '代替', '纸', '书', '吗', '？'], 'Will e-books replace paper books?', 'Akankah buku elektronik menggantikan buku kertas?'),
  rows: [
    { words: say(['现在', '很', '多', '人', '用', '手机', '看', '书', '，', '又', '方便', '又', '便宜'], 'Many people now read on their phones: it is convenient and cheap', 'Kini banyak orang membaca di ponsel: praktis dan murah'), side: '1' },
    { words: say(['但是', '作者', '认为', '，', '纸', '书', '不', '会', '消失'], 'But the author thinks paper books will not disappear', 'Tetapi penulis berpendapat buku kertas tidak akan hilang'), side: '2' },
    { words: say(['因为', '读', '纸', '书', '的', '时候', '，', '人', '更', '容易', '专心'], 'Because people focus more easily when reading paper books', 'Karena orang lebih mudah fokus saat membaca buku kertas'), side: '3' },
    { words: say(['而且', '很', '多', '人', '喜欢', '在', '书', '上', '写', '自己', '的', '想法'], 'And many people like to write their own thoughts in a book', 'Lagi pula banyak orang suka menulis pikirannya di buku'), side: '4' },
    { words: say(['所以', '电子书', '和', '纸', '书', '会', '同时', '存在'], 'So e-books and paper books will exist side by side', 'Jadi buku elektronik dan buku kertas akan ada berdampingan'), side: '5' },
  ],
};

/**
 * STUDY_ACADEMIC_ARTICLE is station 4, unit 4 of the study line (HSK 5), the humanities-side unit.
 * For the Chinese culture class Rizky chose in station 2, he and Ayu read a short article, sort its
 * background, viewpoint, reasons and conclusion by their signal words, and say whether they agree.
 * Lin Xiao, a second-year student, shows them the signal words. It teaches no new words (观点, 理由,
 * 结论 and 总之 are HSK 5). All text is original.
 */
export const STUDY_ACADEMIC_ARTICLE: Unit = {
  id: 'study-academic-article',
  level: 5,
  title: { en: 'Find the argument (humanities)', id: 'Menemukan argumen (humaniora)' },
  scene: {
    en: 'Rizky and Ayu read an article for culture class, find its viewpoint, reasons and conclusion, and say what they think',
    id: 'Rizky dan Ayu membaca artikel untuk kelas budaya, menemukan pendapat, alasan, dan kesimpulannya, lalu menyampaikan pendapat mereka',
  },
  goal: {
    en: "I can pick out an article's viewpoint, reasons and conclusion, and say whether I agree and why.",
    id: 'Saya bisa menemukan pendapat, alasan, dan kesimpulan sebuah artikel, lalu menyatakan setuju atau tidak beserta alasannya.',
  },
  emblem: '观',
  lessons: [
    {
      id: 'study-academic-article-l1',
      title: { en: 'Viewpoint and reasons', id: 'Pendapat dan alasan' },
      teaches: [],
      exercises: [
        {
          kind: K.NewWord,
          word: '观点',
          example: say(['读', '文章', '的', '时候', '，', '先', '找', '作者', '的', '观点', '。'], "When you read an article, look for the author's viewpoint first.", 'Saat membaca artikel, cari dulu pendapat penulisnya.'),
        },
        {
          kind: K.NewWord,
          word: '理由',
          example: say(['你', '说', '得', '对', '，', '可是', '你', '的', '理由', '是', '什么', '？'], 'You may be right, but what are your reasons?', 'Mungkin kamu benar, tapi apa alasanmu?'),
        },
        {
          kind: K.NewWord,
          word: '作者',
          example: say(['作者', '认为', '，', '纸', '书', '不', '会', '消失', '。'], 'The author thinks paper books will not disappear.', 'Penulis berpendapat buku kertas tidak akan hilang.'),
        },
        {
          kind: K.NewWord,
          word: '总之',
          example: say(['总之', '，', '两', '种', '书', '都', '有', '自己', '的', '好处', '。'], 'In short, both kinds of book have their advantages.', 'Singkatnya, kedua jenis buku punya kelebihan masing-masing.'),
        },
        { kind: K.Match, words: ['观点', '理由', '结论', '作者', '文章'] },
        { kind: K.ChooseMeaning, word: '理由', options: ['理由', '自由', '理想'] },
        { kind: K.Listen, word: '观点', options: ['观点', '观众', '关键'] },
        {
          kind: K.Build,
          sentence: say(['作者', '的', '观点', '是', '什么', '？', '他', '的', '理由', '是', '什么', '？'], "What is the author's viewpoint? What are his reasons?", 'Apa pendapat penulis? Apa alasannya?'),
          distractors: ['总之', '结论'],
        },
      ],
    },
    {
      id: 'study-academic-article-l2',
      title: { en: 'Signal words', id: 'Kata penanda' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: ARTICLE,
          question: say(['哪', '一', '句', '是', '作者', '的', '观点', '？'], "Which line is the author's viewpoint?", 'Baris mana yang merupakan pendapat penulis?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: ARTICLE,
          question: say(['哪', '一', '句', '是', '作者', '的', '第', '一', '个', '理由', '？'], "Which line is the author's first reason?", 'Baris mana yang merupakan alasan pertama penulis?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: ARTICLE,
          question: say(['哪', '一', '句', '是', '结论', '？'], 'Which line is the conclusion?', 'Baris mana yang merupakan kesimpulan?'),
          answer: 4,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['找', '观点', '的', '时候', '，', '注意', '认为', '这个', '词', '。', '找', '理由', '，', '注意', '因为', '和', '而且', '。', '找', '结论', '，', '注意', '所以', '和', '总之', '。', '第', '一', '句', '一般', '只_zhi', '是', '介绍', '情况', '。'],
            'For the viewpoint, watch for the word 认为. For reasons, watch for 因为 and 而且. For the conclusion, watch for 所以 and 总之. The first line usually just sets the scene.',
            'Untuk pendapat, perhatikan kata 认为. Untuk alasan, perhatikan 因为 dan 而且. Untuk kesimpulan, perhatikan 所以 dan 总之. Kalimat pertama biasanya hanya memperkenalkan situasi.',
          ),
          question: { en: 'According to Lin Xiao, which words point to the conclusion?', id: 'Menurut Lin Xiao, kata apa yang menandai kesimpulan?' },
          options: [
            { en: '认为', id: '认为' },
            { en: '因为 and 而且', id: '因为 dan 而且' },
            { en: '所以 and 总之', id: '所以 dan 总之' },
          ],
          answer: 2,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Reading for the argument', id: 'Membaca untuk menemukan argumen' },
            body: {
              en: 'Humanities and social science courses in China assign a lot of reading, and teachers often ask you to summarise an author\'s viewpoint (观点), reasons (理由) and conclusion (结论) before giving your own view. Chinese argument writing leans on signal words: 认为 or 主张 for the viewpoint, 因为, 首先, 其次, 而且 for reasons, 所以, 因此, 总之 for the conclusion. Keep the author\'s view and yours apart: 作者认为… / 我认为…. Teachers welcome a reasoned disagreement more than plain agreement.',
              id: 'Mata kuliah humaniora dan ilmu sosial di Tiongkok memberi banyak bacaan, dan dosen sering meminta kamu merangkum pendapat (观点), alasan (理由), dan kesimpulan (结论) penulis sebelum menyampaikan pendapatmu sendiri. Tulisan argumentasi bahasa Mandarin banyak memakai kata penanda: 认为 atau 主张 untuk pendapat, 因为, 首先, 其次, 而且 untuk alasan, 所以, 因此, 总之 untuk kesimpulan. Pisahkan pendapat penulis dan pendapatmu: 作者认为… / 我认为…. Dosen lebih menghargai ketidaksetujuan yang beralasan daripada sekadar setuju.',
            },
            example: say(['作者', '认为', '纸', '书', '不', '会', '消失', '，', '我', '认为', '他', '说', '得', '有', '道理', '。'], "The author thinks paper books won't disappear, and I think he has a point.", 'Penulis berpendapat buku kertas tidak akan hilang, dan menurut saya itu masuk akal.'),
          },
        },
      ],
    },
    {
      id: 'study-academic-article-l3',
      title: { en: 'Do you agree?', id: 'Setuju atau tidak?' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(['我', '觉得', '作者', '的', '观点', '是', '，', '用', '手机', '看', '书', '又', '方便', '又', '便宜', '。'], "I think the author's viewpoint is that reading on a phone is convenient and cheap.", 'Menurutku pendapat penulis adalah membaca di ponsel itu praktis dan murah.'),
          options: [
            {
              reply: say(['对', '，', '你', '说', '得', '很', '对', '。'], "Yes, you're quite right.", 'Iya, kamu benar sekali.'),
              reaction: say(['真', '的', '吗', '？', '可是', '第', '二', '句', '有', '但是', '，', '后面', '说', '的', '不', '一样', '啊', '。'], 'Really? But line two has 但是, and what follows is different.', 'Masa? Tapi kalimat kedua ada 但是, dan isinya berbeda.'),
            },
            { reply: say(['第', '一', '句', '只_zhi', '是', '介绍', '情况', '。', '作者', '的', '观点', '在', '第', '二', '句', '，', '纸', '书', '不', '会', '消失', '。'], "The first line just sets the scene. The author's viewpoint is in line two: paper books won't disappear.", 'Kalimat pertama hanya memperkenalkan situasi. Pendapat penulis ada di kalimat kedua: buku kertas tidak akan hilang.') },
            {
              reply: say(['我', '不', '喜欢', '用', '手机', '看', '书', '。'], "I don't like reading on my phone.", 'Aku tidak suka membaca di ponsel.'),
              reaction: say(['我', '没有', '问', '你', '喜欢', '不', '喜欢', '，', '我', '是', '问', '作者', '的', '观点', '。'], "I didn't ask whether you like it. I'm asking about the author's viewpoint.", 'Aku tidak tanya kamu suka atau tidak. Aku tanya pendapat penulis.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: say(['那', '你们', '同意', '作者', '的', '观点', '吗', '？', '为什么', '？'], "So do you agree with the author? Why?", 'Jadi kalian setuju dengan penulis? Kenapa?'),
          options: [
            {
              reply: say(['同意', '，', '因为', '作者', '是', '教授', '。'], 'Yes, because the author is a professor.', 'Setuju, karena penulisnya profesor.'),
              reaction: say(['作者', '是', '谁', '不', '是', '理由', '，', '你', '要', '说', '你', '自己', '的', '理由', '。'], "Who the author is isn't a reason. Give your own reasons.", 'Siapa penulisnya bukan alasan. Kamu harus memberi alasanmu sendiri.'),
            },
            {
              reply: say(['这', '篇', '文章', '很', '短', '。'], 'This article is short.', 'Artikel ini pendek.'),
              reaction: say(['短', '是', '短', '，', '可是', '你', '同意', '不', '同意', '呢', '？'], 'Short, yes, but do you agree or not?', 'Memang pendek, tapi kamu setuju atau tidak?'),
            },
            { reply: say(['我', '同意', '一半', '。', '纸', '书', '不', '会', '消失', '，', '可是', '我', '认为', '看', '电子书', '的', '人', '会', '越', '来', '越', '多', '。'], "I half agree. Paper books won't disappear, but I think more and more people will read e-books.", 'Aku setuju separuh. Buku kertas tidak akan hilang, tapi menurutku pembaca buku elektronik akan makin banyak.') },
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['很', '好', '，', '这', '就是', '你', '自己', '的', '观点', '。', '你', '有', '什么', '理由', '？'], "Good, that's your own viewpoint. What are your reasons?", 'Bagus, itu pendapatmu sendiri. Apa alasanmu?'),
          options: [
            say(['因为', '现在', '的', '学生', '每', '天', '都', '用', '手机', '，', '而且', '电子书', '比', '纸', '书', '便宜', '。'], 'Because students today use their phones every day, and e-books are cheaper than paper books.', 'Karena mahasiswa sekarang memakai ponsel setiap hari, dan buku elektronik lebih murah daripada buku kertas.'),
            say(['因为', '我', '是', '留学生', '。'], "Because I'm an international student.", 'Karena saya mahasiswa internasional.'),
            say(['因为', '这', '篇', '文章', '有', '五', '句', '。'], 'Because the article has five lines.', 'Karena artikel ini ada lima kalimat.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['作者', '认为', '纸', '书', '不', '会', '消失', '，', '我', '同意', '一半', '。'], "The author thinks paper books won't disappear. I half agree.", 'Penulis berpendapat buku kertas tidak akan hilang. Saya setuju separuh.') },
      ],
    },
    {
      id: 'study-academic-article-l4',
      title: { en: 'Challenge: map the article', id: 'Tantangan: memetakan artikel' },
      teaches: [],
      exercises: [
        {
          kind: K.Order,
          hint: { en: 'Put the article back in order', id: 'Susun kembali artikelnya' },
          items: [
            say(['现在', '很', '多', '人', '用', '手机', '看', '书', '。'], 'Many people now read on their phones.', 'Kini banyak orang membaca di ponsel.'),
            say(['但是', '作者', '认为', '，', '纸', '书', '不', '会', '消失', '。'], 'But the author thinks paper books will not disappear.', 'Tetapi penulis berpendapat buku kertas tidak akan hilang.'),
            say(['因为', '读', '纸', '书', '的', '时候', '，', '人', '更', '容易', '专心', '。'], 'Because people focus more easily when reading paper books.', 'Karena orang lebih mudah fokus saat membaca buku kertas.'),
            say(['所以', '电子书', '和', '纸', '书', '会', '同时', '存在', '。'], 'So e-books and paper books will exist side by side.', 'Jadi buku elektronik dan buku kertas akan ada berdampingan.'),
          ],
        },
        {
          kind: K.Spot,
          material: ARTICLE,
          question: say(['哪', '一', '句', '是', '作者', '的', '第', '二', '个', '理由', '？'], "Which line is the author's second reason?", 'Baris mana yang merupakan alasan kedua penulis?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            ['里兹基', '，', '老师', '让', '我们', '写', '一', '段', '文字', '，', '先', '写', '作者', '的', '观点', '，', '再', '写', '我们', '自己', '的', '观点', '和', '两', '个', '理由', '。', '星期', '四', '上课', '以前', '交', '。'],
            "Rizky, the teacher wants us to write a paragraph: first the author's viewpoint, then our own view with two reasons. Due before Thursday's class.",
            'Rizky, dosen minta kita menulis satu paragraf: pendapat penulis dulu, lalu pendapat kita sendiri dengan dua alasan. Dikumpulkan sebelum kelas hari Kamis.',
          ),
          question: { en: 'What goes first in the paragraph?', id: 'Apa yang ditulis pertama di paragraf itu?' },
          options: [
            { en: "The author's viewpoint", id: 'Pendapat penulis' },
            { en: 'Their own two reasons', id: 'Dua alasan mereka sendiri' },
            { en: 'A summary of the class', id: 'Ringkasan kelas' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(['我', '不', '同意', '作者', '。', '我', '觉得', '以后', '大家', '都', '会', '用', '电子书', '。', '你', '帮', '我', '看', '看', '，', '我', '的', '理由', '够', '不够', '？'], "I don't agree with the author. I think everyone will use e-books one day. Can you check whether my reasons are enough?", 'Aku tidak setuju dengan penulis. Menurutku nanti semua orang akan pakai buku elektronik. Bisa cek alasanku cukup atau tidak?'),
          options: [
            {
              reply: say(['不', '同意', '作者', '是', '不行', '的', '。'], "You're not allowed to disagree with the author.", 'Tidak boleh tidak setuju dengan penulis.'),
              reaction: say(['为什么', '不行', '？', '林晓', '说', '有', '理由', '就', '可以', '不', '同意', '。'], 'Why not? Lin Xiao says you can disagree if you have reasons.', 'Kenapa tidak boleh? Kata Lin Xiao boleh tidak setuju asal ada alasan.'),
            },
            { reply: say(['可以', '啊', '，', '你', '先', '写', '作者', '认为', '，', '再', '写', '我', '认为', '，', '后面', '加上', '因为', '和', '而且', '。'], 'Sure. Write 作者认为 first, then 我认为, and add your reasons with 因为 and 而且.', 'Boleh. Tulis 作者认为 dulu, lalu 我认为, kemudian tambahkan alasan dengan 因为 dan 而且.') },
            {
              reply: say(['你', '的', '字', '写', '得', '很', '好看', '。'], 'Your handwriting is very nice.', 'Tulisan tanganmu bagus sekali.'),
              reaction: say(['谢谢', '，', '可是', '我', '是', '问', '理由', '够', '不够', '。'], "Thanks, but I'm asking whether my reasons are enough.", 'Makasih, tapi aku tanya alasanku cukup atau tidak.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['我', '不', '同意', '作者', '的', '观点', '。'], "I disagree with the author's viewpoint.", 'Saya tidak setuju dengan pendapat penulis.'),
          distractors: ['理由', '总之'],
        },
        { kind: K.Speak, sentence: say(['总之', '，', '电子书', '和', '纸', '书', '会', '同时', '存在', '。'], 'In short, e-books and paper books will exist side by side.', 'Singkatnya, buku elektronik dan buku kertas akan ada berdampingan.') },
      ],
    },
  ],
};
