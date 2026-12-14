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

/** PAGE is a page of Rizky's first-year computing textbook, written for the course (not from a real book). */
const PAGE: Material = {
  kind: MaterialKind.Notice,
  title: say(['计算机', '基础', '，', '第', '三', '单元', '，', '程序'], 'Computing basics, unit 3: programs', 'Dasar komputer, unit 3: program'),
  rows: [
    { words: say(['程序', '就是', '让', '计算机', '一', '步', '一', '步', '做', '事', '的', '方法'], 'A program is a way of making a computer do things step by step', 'Program adalah cara membuat komputer mengerjakan sesuatu langkah demi langkah'), side: '3.1' },
    { words: say(['举例', '，', '做', '菜', '的', '时候', '先', '洗', '菜', '，', '再', '切', '菜', '，', '最后', '炒', '菜'], 'Example: when cooking, first wash, then chop, then stir-fry', 'Contoh: saat memasak, cuci sayur dulu, lalu potong, terakhir tumis'), side: '3.2' },
    { words: say(['图', '三', '，', '程序', '的', '三', '个', '部分', '，', '输入', '，', '处理', '，', '给', '出', '结果'], 'Figure 3: the three parts of a program: input, processing, result', 'Gambar 3: tiga bagian program: masukan, pemrosesan, hasil'), side: '3.3' },
    { words: say(['本', '单元', '重点', '，', '每', '一', '步', '都', '要', '清楚', '，', '顺序', '不', '能', '错'], 'Key point: every step must be clear and the order must be right', 'Poin penting: setiap langkah harus jelas, urutannya tidak boleh salah'), side: '3.4' },
  ],
};

/** READING_LIST is the reading list Professor Liu posts in the class group, made up for the course. */
const READING_LIST: Material = {
  kind: MaterialKind.Screen,
  title: say(['下', '次', '上课', '前', '请', '预习'], 'Prepare before the next class', 'Siapkan sebelum kuliah berikutnya'),
  rows: [
    { words: say(['教材', '第', '三', '单元'], 'Textbook unit 3', 'Buku teks unit 3'), side: 'p.45–60' },
    { words: say(['做', '完', '后面', '的', '练习', '题'], 'Do the exercises at the end', 'Kerjakan latihan di bagian akhir') },
    { words: say(['不', '明白', '的', '地方', '写', '下来'], 'Write down what you don\'t understand', 'Tulis bagian yang belum kamu pahami') },
  ],
};

/**
 * STUDY_ACADEMIC_TEXTBOOK is station 4, unit 2 of the study line (HSK 5). Rizky works through a page
 * of his Chinese computing textbook: he tells the definition from the example and the figure, gets
 * Lin Xiao's way of reading a textbook, and asks Professor Liu about the part he did not follow.
 * 定义 and 图表 are HSK 6, so the unit says 概念, 图 and 表. It teaches no new words. All text is original.
 */
export const STUDY_ACADEMIC_TEXTBOOK: Unit = {
  id: 'study-academic-textbook',
  level: 5,
  title: { en: 'Read a textbook', id: 'Membaca buku teks' },
  scene: {
    en: 'Rizky reads a page of his computing textbook, learns how to tackle it and asks Professor Liu about a figure',
    id: 'Rizky membaca satu halaman buku teks komputernya, belajar cara membacanya, dan bertanya kepada Profesor Liu tentang sebuah gambar',
  },
  goal: {
    en: 'I can find the definition, the example and the figure on a textbook page and ask about the part I do not understand.',
    id: 'Saya bisa menemukan konsep, contoh, dan gambar di halaman buku teks, lalu bertanya tentang bagian yang belum saya pahami.',
  },
  emblem: '书',
  lessons: [
    {
      id: 'study-academic-textbook-l1',
      title: { en: 'Words on a textbook page', id: 'Kosakata di halaman buku teks' },
      teaches: [],
      exercises: [
        {
          kind: K.NewWord,
          word: '教材',
          example: say(['专业', '课', '的', '教材', '都', '是', '中文', '的', '，', '而且', '很', '厚', '。'], 'The textbooks for major classes are all in Chinese, and thick.', 'Buku teks kuliah jurusan semuanya berbahasa Mandarin, dan tebal.'),
        },
        {
          kind: K.NewWord,
          word: '概念',
          example: say(['每', '个', '单元', '的', '第', '一', '页', '都', '先', '讲', '一', '个', '新', '概念', '。'], 'The first page of each unit introduces a new concept.', 'Halaman pertama setiap unit selalu menjelaskan satu konsep baru.'),
        },
        {
          kind: K.NewWord,
          word: '举例',
          example: say(['看', '不', '懂', '概念', '的', '时候', '，', '先', '看', '后面', '的', '举例', '。'], "When you can't follow a concept, look at the example after it first.", 'Kalau belum paham konsepnya, lihat dulu contoh sesudahnya.'),
        },
        {
          kind: K.NewWord,
          word: '预习',
          example: say(['上课', '前', '预习', '一下', '，', '上课', '就', '容易', '听', '懂', '了', '。'], 'Prepare a little before class and it is easier to follow.', 'Belajar sedikit sebelum kuliah, jadi lebih mudah mengikuti.'),
        },
        { kind: K.Match, words: ['教材', '概念', '举例', '预习', '程序'] },
        { kind: K.ChooseMeaning, word: '概念', options: ['概念', '观点', '感觉'] },
        { kind: K.Listen, word: '教材', options: ['教材', '教室', '教授'] },
        {
          kind: K.Build,
          sentence: say(['先', '看', '概念', '，', '再', '看', '举例', '，', '最后', '看', '图', '。'], 'Read the concept first, then the example, then the figure.', 'Baca konsepnya dulu, lalu contohnya, terakhir gambarnya.'),
          distractors: ['教材', '预习'],
        },
      ],
    },
    {
      id: 'study-academic-textbook-l2',
      title: { en: 'Concept, example, figure', id: 'Konsep, contoh, gambar' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PAGE,
          question: say(['哪', '一', '句', '讲', '的', '是', '程序', '的', '概念', '？'], 'Which line gives the concept of a program?', 'Baris mana yang menjelaskan konsep program?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: PAGE,
          question: say(['哪', '一', '句', '是', '举例', '？'], 'Which line is the example?', 'Baris mana yang merupakan contoh?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: PAGE,
          question: say(['程序', '有', '哪', '三', '个', '部分', '？'], 'What are the three parts of a program?', 'Apa tiga bagian program?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['读', '教材', '不要', '一', '个', '字', '一', '个', '字', '地', '查', '词典', '。', '先', '看', '标题', '和', '重点', '，', '再', '看', '举例', '和', '图', '，', '看', '完', '一', '段', '以后', '再', '查', '不', '认识', '的', '词', '。'],
            "Don't look up every single character when you read a textbook. Read the headings and key points first, then the examples and figures, and only look up new words after a whole section.",
            'Jangan cari setiap huruf di kamus saat membaca buku teks. Baca dulu judul dan poin pentingnya, lalu contoh dan gambarnya, baru cari kata yang belum dikenal setelah satu bagian selesai.',
          ),
          question: { en: 'What does Lin Xiao advise?', id: 'Apa saran Lin Xiao?' },
          options: [
            { en: 'Look up every word as soon as you meet it', id: 'Cari setiap kata begitu menemukannya' },
            { en: 'Read headings and key points first, look words up later', id: 'Baca judul dan poin penting dulu, cari kata belakangan' },
            { en: 'Skip the figures to save time', id: 'Lewati gambar supaya hemat waktu' },
          ],
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Reading a Chinese textbook', id: 'Membaca buku teks berbahasa Mandarin' },
            body: {
              en: 'Degree courses at Chinese universities usually use Chinese-language textbooks, and a chapter can be dense with subject terms. Read in layers: headings, then the bold key points and definitions, then the examples and figures, then the end-of-chapter summary and exercises. Keep a personal glossary of subject terms with your own language beside them; the same terms come back all term. Many teachers share their slides after class, and the library usually keeps copies of course textbooks. Ask your teacher which chapters are required: each course sets its own reading.',
              id: 'Kuliah S1 di Tiongkok biasanya memakai buku teks berbahasa Mandarin, dan satu bab bisa padat istilah. Bacalah bertahap: judul, lalu poin penting dan definisi yang dicetak tebal, lalu contoh dan gambar, lalu ringkasan dan latihan di akhir bab. Buat daftar istilah pribadi dengan terjemahan bahasamu sendiri; istilah yang sama akan muncul sepanjang semester. Banyak dosen membagikan slide setelah kuliah, dan perpustakaan biasanya punya salinan buku teks. Tanyakan bab mana yang wajib dibaca: tiap mata kuliah punya daftar bacaan sendiri.',
            },
            example: say(['老师', '，', '这个', '单元', '哪些', '部分', '是', '重点', '？'], 'Teacher, which parts of this unit are the key points?', 'Pak, bagian mana dari unit ini yang paling penting?'),
          },
        },
      ],
    },
    {
      id: 'study-academic-textbook-l3',
      title: { en: 'Ask about the figure', id: 'Bertanya tentang gambar' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Roommate,
          history: [],
          prompt: say(['这么', '厚', '的', '书', '，', '你', '看', '了', '一', '个', '晚上', '了', '，', '看', '懂', '了', '吗', '？'], "You've been on that thick book all evening. Do you get it?", 'Buku setebal itu, kamu sudah baca semalaman. Sudah paham?'),
          options: [
            {
              reply: say(['这', '本', '书', '很', '重', '，', '有', '两', '公斤', '。'], 'This book is heavy. Two kilos.', 'Buku ini berat, dua kilo.'),
              reaction: say(['我', '不', '是', '问', '它', '重', '不', '重', '，', '我', '是', '问', '你', '看', '懂', '了', '没有', '。'], "I'm not asking how heavy it is. I'm asking whether you understand it.", 'Aku bukan tanya beratnya. Aku tanya kamu sudah paham atau belum.'),
            },
            { reply: say(['概念', '和', '举例', '看', '懂', '了', '，', '可是', '图', '三', '还', '不', '太', '明白', '。'], "I get the concept and the example, but I still don't quite get figure 3.", 'Konsep dan contohnya sudah paham, tapi gambar 3 belum terlalu jelas.') },
            {
              reply: say(['我', '不', '看', '了', '，', '明天', '上课', '再说', '。'], "I'm giving up. I'll deal with it in class tomorrow.", 'Aku berhenti saja. Besok di kelas saja.'),
              reaction: say(['明天', '就', '上课', '了', '，', '现在', '不', '看', '，', '上课', '更', '听', '不', '懂', '了', '。'], "Class is tomorrow. If you stop now, you'll follow even less.", 'Besok sudah kuliah. Kalau berhenti sekarang, nanti makin tidak paham.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Professor,
          history: [],
          prompt: say(['里兹基', '，', '预习', '得', '怎么样', '？', '有', '什么', '问题', '吗', '？'], 'Rizky, how did your preparation go? Any questions?', 'Rizky, bagaimana persiapannya? Ada pertanyaan?'),
          options: [
            {
              reply: say(['教授', '，', '教材', '太', '难', '了', '，', '我', '不', '想', '看', '了', '。'], "Professor, the textbook is too hard. I don't want to read it any more.", 'Profesor, buku teksnya terlalu sulit. Saya tidak mau baca lagi.'),
              reaction: say(['难', '是', '正常', '的', '。', '你', '具体', '说', '说', '，', '是', '哪', '一', '部分', '难', '？'], "It's normal that it's hard. Tell me exactly which part is hard.", 'Wajar kalau sulit. Coba sebutkan, bagian mana yang sulit?'),
            },
            { reply: say(['教授', '，', '第', '三', '单元', '的', '图', '三', '，', '处理', '这个', '部分', '我', '不', '太', '明白', '，', '您', '能', '举', '个', '例子', '吗', '？'], 'Professor, in figure 3 of unit 3, I don\'t quite understand the processing part. Could you give an example?', 'Profesor, di gambar 3 unit 3, bagian pemrosesan belum saya pahami. Bisa beri contoh?') },
            {
              reply: say(['教授', '，', '这', '本', '教材', '多少', '钱', '？'], 'Professor, how much does this textbook cost?', 'Profesor, buku teks ini harganya berapa?'),
              reaction: say(['这个', '你', '问', '书店', '吧', '。', '我', '是', '问', '你', '内容', '上', '有', '没有', '问题', '。'], "Ask the bookshop about that. I'm asking whether you have questions about the content.", 'Soal itu tanya toko buku saja. Saya tanya apakah ada pertanyaan soal isinya.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Professor,
          prompt: say(['比如', '你', '用', '手机', '计算', '，', '你', '输入', '数字', '，', '这', '是', '输入', '。', '手机', '计算', '，', '这', '就是', '处理', '。'], 'Say you calculate on your phone: typing the numbers is input; the phone calculating is processing.', 'Misalnya kamu menghitung di ponsel: mengetik angka itu masukan; ponsel menghitung, itulah pemrosesan.'),
          options: [
            say(['我', '的', '手机', '是', '新', '的', '。'], 'My phone is new.', 'Ponsel saya baru.'),
            say(['我', '明白', '了', '，', '最后', '手机', '给', '出', '的', '数字', '就是', '结果', '。'], 'I see. The number the phone shows at the end is the result.', 'Saya paham. Angka yang muncul di akhir itulah hasilnya.'),
            say(['我', '不', '喜欢', '数学', '。'], "I don't like maths.", 'Saya tidak suka matematika.'),
          ],
          answer: 1,
        },
        { kind: K.Speak, sentence: say(['这', '一', '部分', '我', '不', '太', '明白', '，', '您', '能', '举', '个', '例子', '吗', '？'], "I don't quite understand this part. Could you give an example?", 'Bagian ini belum saya pahami. Bisa beri contoh?') },
      ],
    },
    {
      id: 'study-academic-textbook-l4',
      title: { en: 'Challenge: prepare for class', id: 'Tantangan: persiapan kuliah' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Professor,
          audio: say(
            ['同学', '们', '，', '下', '次', '上课', '以前', '，', '请', '预习', '教材', '第', '三', '单元', '，', '做', '完', '后面', '的', '练习', '题', '。', '不', '明白', '的', '地方', '先', '写', '下来', '，', '上课', '的', '时候', '我们', '一起', '讨论', '。'],
            'Everyone, before next class, please prepare unit 3 of the textbook and do the exercises at the end. Write down what you don\'t understand and we will discuss it together in class.',
            'Teman-teman, sebelum kuliah berikutnya, siapkan unit 3 buku teks dan kerjakan latihan di bagian akhir. Tulis bagian yang belum dipahami, nanti kita bahas bersama di kelas.',
          ),
          question: { en: 'What should students do with the parts they don\'t understand?', id: 'Apa yang harus dilakukan mahasiswa dengan bagian yang belum dipahami?' },
          options: [
            { en: 'Skip them', id: 'Melewatinya' },
            { en: 'Email the professor at once', id: 'Langsung mengirim email ke profesor' },
            { en: 'Write them down to discuss in class', id: 'Menuliskannya untuk dibahas di kelas' },
          ],
          answer: 2,
        },
        {
          kind: K.Spot,
          material: READING_LIST,
          question: say(['练习', '题', '什么', '时候', '做', '？'], 'When are the exercises to be done?', 'Kapan latihannya dikerjakan?'),
          answer: 1,
        },
        {
          kind: K.Order,
          hint: { en: 'Put the cooking example in order', id: 'Urutkan contoh memasak' },
          items: [
            say(['先', '洗', '菜', '。'], 'First wash the vegetables.', 'Pertama cuci sayurnya.'),
            say(['再', '切', '菜', '。'], 'Then chop them.', 'Lalu potong.'),
            say(['最后', '炒', '菜', '。'], 'Finally stir-fry them.', 'Terakhir tumis.'),
          ],
        },
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(['我', '的', '经济', '学', '教材', '也', '好', '难', '，', '你', '是', '怎么', '看', '的', '？'], 'My economics textbook is really hard too. How do you read yours?', 'Buku teks ekonomiku juga sulit banget. Kamu bacanya bagaimana?'),
          options: [
            {
              reply: say(['我', '每', '个', '字', '都', '查', '词典', '。'], 'I look up every character in the dictionary.', 'Aku cari setiap huruf di kamus.'),
              reaction: say(['那', '一', '个', '晚上', '只_zhi', '能', '看', '一', '页', '吧', '？'], "Then you'd only get through one page a night, wouldn't you?", 'Kalau begitu semalam cuma bisa satu halaman, dong?'),
            },
            {
              reply: say(['我', '只_zhi', '看', '图', '，', '不', '看', '字', '。'], 'I only look at the pictures, not the text.', 'Aku cuma lihat gambar, tidak baca tulisannya.'),
              reaction: say(['只_zhi', '看', '图', '？', '考试', '的', '时候', '可', '都', '是', '字', '啊', '。'], 'Only the pictures? The exam will be all text, you know.', 'Cuma gambar? Ujiannya nanti tulisan semua, lho.'),
            },
            { reply: say(['先', '看', '标题', '和', '重点', '，', '再', '看', '举例', '和', '图', '，', '看', '完', '一', '段', '再', '查', '生', '词', '。'], 'Headings and key points first, then examples and figures, and look up new words after each section.', 'Judul dan poin penting dulu, lalu contoh dan gambar, kata baru dicari setelah satu bagian.') },
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['看', '完', '一', '段', '以后', '，', '再', '查', '不', '认识', '的', '词', '。'], 'Look up unknown words after you finish a section.', 'Cari kata yang belum dikenal setelah selesai satu bagian.'),
          distractors: ['概念', '程序'],
        },
        { kind: K.Speak, sentence: say(['上课', '以前', '，', '我', '会', '先', '预习', '教材', '。'], "Before class I'll prepare the textbook first.", 'Sebelum kuliah, saya akan menyiapkan buku teks dulu.') },
      ],
    },
  ],
};
