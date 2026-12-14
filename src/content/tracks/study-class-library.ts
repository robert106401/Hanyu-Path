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

/** RULES is the made-up Haichuan University library's notice by the entrance gate. */
const RULES: Material = {
  kind: MaterialKind.Notice,
  title: say(['海川大学', '图书馆'], 'Haichuan University Library', 'Perpustakaan Universitas Haichuan'),
  rows: [
    { words: say(['早上', '七', '点', '开', '门', '，', '晚上', '十', '点', '关', '门'], 'Opens 7 am, closes 10 pm', 'Buka jam 7 pagi, tutup jam 10 malam'), side: '7:00–22:00' },
    { words: say(['进', '门', '请', '带', '学生', '证'], 'Bring your student card to enter', 'Bawa kartu mahasiswa untuk masuk'), side: '证' },
    { words: say(['每', '个', '人', '最', '多', '借', '十', '本', '书'], 'Up to ten books per person', 'Maksimal sepuluh buku per orang'), side: '10' },
    { words: say(['借', '书', '三', '十', '天', '，', '可以', '续借', '一', '次'], 'Loans are 30 days and can be renewed once', 'Masa pinjam 30 hari, bisa diperpanjang sekali'), side: '30' },
    { words: say(['三', '楼', '自习', '，', '一', '楼', '打印', '复印'], '3F: study seats · 1F: printing and copying', 'Lt. 3: ruang belajar · Lt. 1: cetak dan fotokopi'), side: '1F/3F' },
  ],
};

/** SEARCH is the library catalogue on a phone, simplified for the course; titles and call numbers are made up. */
const SEARCH: Material = {
  kind: MaterialKind.Screen,
  title: say(['网上', '查找', '互联网'], 'Catalogue search: internet', 'Cari katalog: internet'),
  rows: [
    { words: say(['互联网', '和', '我们', '的', '生活'], 'The Internet and Our Lives · 4F', 'Internet dan Kehidupan Kita · Lt. 4'), side: 'TP3-21' },
    { words: say(['互联网', '经济', '二', '十', '年'], 'Twenty Years of the Internet Economy · 3F', 'Dua Puluh Tahun Ekonomi Internet · Lt. 3'), side: 'F49-07' },
    { words: say(['互联网', '技术', '已经', '被', '借', '走', '了'], 'Internet Technology · already on loan', 'Teknologi Internet · sedang dipinjam'), side: 'TP3-08' },
    { words: say(['电子书', '在', '网上', '看', '，', '免费'], 'E-books: read online, free', 'E-book: baca online, gratis'), side: 'e' },
  ],
};

/**
 * STUDY_CLASS_LIBRARY is station 3, unit 5 of the study line. Rizky's group has to give a talk on the
 * internet and everyday life, so he goes to the library with Ayu: he reads the rules at the gate, looks up
 * books on his phone, finds the shelf by call number, borrows from the desk and later renews a loan. It
 * teaches the scene words 索书号 and 续借, which the 2025 syllabus lists nowhere. 资料 is HSK 4; 书架,
 * 预约, 到期 and 搜索 are HSK 5, so the course says 查找, 最后一天 and 留座位 instead. All text is original.
 */
export const STUDY_CLASS_LIBRARY: Unit = {
  id: 'study-class-library',
  level: 4,
  title: { en: 'Research in the library', id: 'Mencari bahan di perpustakaan' },
  scene: {
    en: 'Rizky looks up books for his group talk, borrows them at the desk and renews one later',
    id: 'Rizky mencari buku untuk presentasi kelompoknya, meminjamnya di meja layanan, lalu memperpanjang satu buku',
  },
  goal: {
    en: 'I can read library rules, look up a book by its call number, borrow and renew books, and ask library staff for help.',
    id: 'Saya bisa membaca aturan perpustakaan, mencari buku lewat nomor panggil, meminjam dan memperpanjang buku, dan minta bantuan petugas.',
  },
  emblem: '书',
  lessons: [
    {
      id: 'study-class-library-l1',
      title: { en: 'Words for the library', id: 'Kosakata perpustakaan' },
      teaches: ['索书号', '续借'],
      exercises: [
        {
          kind: K.NewWord,
          word: '资料',
          example: say(['我们', '小组', '要', '去', '图书馆', '找', '资料', '。'], 'Our group needs to find material in the library.', 'Kelompok kami perlu cari bahan di perpustakaan.'),
        },
        {
          kind: K.NewWord,
          word: '索书号',
          example: say(['先', '在', '网上', '查', '到', '索书号', '，', '再', '去', '找', '书', '。'], 'Look up the call number online first, then go and find the book.', 'Cari dulu nomor panggilnya online, baru cari bukunya.'),
        },
        {
          kind: K.NewWord,
          word: '续借',
          example: say(['书', '还', '没有', '看', '完', '，', '可以', '续借', '吗', '？'], "I haven't finished the book. Can I renew it?", 'Bukunya belum selesai dibaca. Boleh diperpanjang?'),
        },
        {
          kind: K.NewWord,
          word: '自习',
          example: say(['考试', '前', '，', '很', '多', '人', '在', '图书馆', '自习', '。'], 'Before exams, lots of people study on their own in the library.', 'Menjelang ujian, banyak orang belajar sendiri di perpustakaan.'),
        },
        { kind: K.Match, words: ['资料', '索书号', '续借', '自习', '借'] },
        { kind: K.ChooseMeaning, word: '续借', options: ['续借', '借', '还_huan'] },
        { kind: K.Listen, word: '资料', options: ['资料', '材料', '自习'] },
        {
          kind: K.Build,
          sentence: say(['我', '在', '网上', '查', '到', '了', '索书号', '，', '书', '在', '四', '楼', '。'], 'I found the call number online: the book is on the fourth floor.', 'Saya sudah dapat nomor panggilnya online, bukunya di lantai empat.'),
          distractors: ['续借', '自习'],
        },
      ],
    },
    {
      id: 'study-class-library-l2',
      title: { en: 'Rules and the catalogue', id: 'Aturan dan katalog' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: RULES,
          question: say(['一', '个', '人', '最', '多', '能', '借', '几', '本', '书', '？'], 'How many books can one person borrow at most?', 'Satu orang paling banyak bisa pinjam berapa buku?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: RULES,
          question: say(['想', '找', '个', '安静', '的', '地方', '自习', '，', '应该', '去', '几', '楼', '？'], 'You want a quiet place to study. Which floor?', 'Mau cari tempat tenang untuk belajar. Ke lantai berapa?'),
          answer: 4,
        },
        {
          kind: K.Spot,
          material: SEARCH,
          question: say(['哪', '本', '书', '现在', '借', '不', '了', '？'], 'Which book cannot be borrowed right now?', 'Buku mana yang sekarang tidak bisa dipinjam?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['同学', '们', '，', '图书馆', '还', '有', '二', '十', '分钟', '关', '门', '。', '要', '借', '书', '的', '同学', '，', '请', '早', '一点儿', '去', '一', '楼', '。'],
            'Students, the library closes in twenty minutes. If you want to borrow books, please go to the first floor soon.',
            'Para mahasiswa, perpustakaan tutup dua puluh menit lagi. Yang mau pinjam buku, silakan segera ke lantai satu.',
          ),
          question: { en: 'What should students who want to borrow books do?', id: 'Apa yang harus dilakukan mahasiswa yang mau pinjam buku?' },
          options: [
            { en: 'Go to the first floor soon', id: 'Segera ke lantai satu' },
            { en: 'Come back tomorrow morning', id: 'Datang lagi besok pagi' },
            { en: 'Borrow e-books online', id: 'Pinjam e-book online' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Libraries at Chinese universities', id: 'Perpustakaan kampus di Tiongkok' },
            body: {
              en: 'You usually enter with your student card, and you search the catalogue online or in the library app. Books are shelved by call number (索书号), which starts with a letter for the subject, so write it down before you go up. Loans are free, with a limit on how many books and how many days; most libraries let you renew online once. E-books and journal databases can be read free on campus. Around exams, study seats fill early and some libraries ask you to book a seat in the app. Each library sets its own rules: check its notice.',
              id: 'Biasanya kamu masuk dengan kartu mahasiswa, dan mencari katalog online atau lewat aplikasi perpustakaan. Buku disusun menurut nomor panggil (索书号) yang diawali huruf bidang ilmu, jadi catat dulu sebelum naik. Pinjam buku gratis, ada batas jumlah buku dan hari; kebanyakan perpustakaan membolehkan perpanjangan online sekali. E-book dan basis data jurnal bisa dibaca gratis di kampus. Menjelang ujian, kursi belajar cepat penuh dan beberapa perpustakaan minta kamu memesan kursi lewat aplikasi. Tiap perpustakaan punya aturan sendiri: cek pengumumannya.',
            },
            example: say(['请问', '，', '这', '个', '索书号', '的', '书', '在', '几', '楼', '？'], 'Excuse me, which floor is the book with this call number on?', 'Permisi, buku dengan nomor panggil ini di lantai berapa?'),
          },
        },
      ],
    },
    {
      id: 'study-class-library-l3',
      title: { en: 'At the library desk', id: 'Di meja layanan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(['你们', '小组', '的', '题', '是', '什么', '？', '要', '找', '哪些', '资料', '？'], "What's your group's topic? What material do you need?", 'Topik kelompokmu apa? Perlu cari bahan apa saja?'),
          options: [
            {
              reply: say(['我', '在', '三', '楼', '。'], "I'm on the third floor.", 'Aku di lantai tiga.'),
              reaction: say(['我', '知道', '你', '在', '三', '楼', '，', '我', '是', '问', '你们', '的', '题', '。'], "I know you're on the third floor. I'm asking about your topic.", 'Aku tahu kamu di lantai tiga. Maksudku topik kalian.'),
            },
            { reply: say(['是', '互联网', '和', '生活', '。', '我', '想', '找', '两', '本', '书', '，', '再', '看', '几', '本', '电子书', '。'], "It's the internet and everyday life. I want two books and a few e-books.", 'Internet dan kehidupan sehari-hari. Aku mau cari dua buku, lalu baca beberapa e-book.') },
            {
              reply: say(['资料', '不', '重要', '，', '我', '在', '网上', '随便', '找', '一点儿', '。'], "Material doesn't matter. I'll grab anything online.", 'Bahan tidak penting, aku cari sembarang saja di internet.'),
              reaction: say(['随便', '找', '？', '教授', '说', '了', '要', '用', '书', '里', '的', '资料', '。'], 'Just anything? The professor said to use material from books.', 'Sembarang? Profesor bilang harus pakai bahan dari buku.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你', '好', '，', '借', '书', '吗', '？', '学生', '证', '带', '了', '吗', '？'], 'Hello, borrowing books? Did you bring your student card?', 'Halo, mau pinjam buku? Kartu mahasiswanya dibawa?'),
          options: [
            { reply: say(['带', '了', '，', '给', '您', '。', '我', '借', '这', '两', '本', '。'], "Yes, here you are. I'd like to borrow these two.", 'Bawa, ini. Saya pinjam dua buku ini.') },
            {
              reply: say(['我', '有', '护照', '。'], 'I have my passport.', 'Saya bawa paspor.'),
              reaction: say(['借', '书', '要', '用', '学生', '证', '，', '护照', '不', '行', '。'], 'You need your student card to borrow books. A passport won’t do.', 'Pinjam buku harus pakai kartu mahasiswa, paspor tidak bisa.'),
            },
            {
              reply: say(['这', '两', '本', '书', '多少', '钱', '？'], 'How much are these two books?', 'Dua buku ini berapa harganya?'),
              reaction: say(['这', '里', '是', '图书馆', '，', '不', '是', '书店', '，', '借', '书', '是', '免费', '的', '。'], 'This is a library, not a bookshop. Borrowing is free.', 'Ini perpustakaan, bukan toko buku. Pinjam buku gratis.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['好', '了', '。', '三', '十', '天', '以内', '要', '还_huan', '，', '没有', '看', '完', '可以', '在', '网上', '续借', '。'], "Done. Return them within thirty days; if you haven't finished, you can renew online.", 'Sudah. Kembalikan dalam tiga puluh hari; kalau belum selesai, bisa diperpanjang online.'),
          options: [
            say(['我', '是', '印度尼西亚', '人', '。'], "I'm Indonesian.", 'Saya orang Indonesia.'),
            say(['好', '的', '，', '续借', '只_zhi', '能', '一', '次', '吗', '？'], 'OK. Can I renew only once?', 'Baik. Perpanjangnya cuma bisa sekali?'),
            say(['我', '不', '要', '借', '书', '。'], "I don't want to borrow books.", 'Saya tidak mau pinjam buku.'),
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['里兹基', '，', '三', '楼', '的', '座位', '都', '满', '了', '。', '我', '在', '四', '楼', '，', '旁边', '还', '有', '一', '个', '空', '座位', '，', '你', '上来', '吧', '。'],
            "Rizky, all the seats on the third floor are taken. I'm on the fourth floor and there's a free seat next to me. Come up.",
            'Rizky, kursi di lantai tiga penuh semua. Aku di lantai empat, di sebelahku masih ada kursi kosong. Naik saja.',
          ),
          question: { en: 'Where should Rizky go?', id: 'Rizky harus ke mana?' },
          options: [
            { en: 'The third floor', id: 'Lantai tiga' },
            { en: 'The fourth floor, next to Lin Xiao', id: 'Lantai empat, di sebelah Lin Xiao' },
            { en: 'The first floor desk', id: 'Meja layanan lantai satu' },
          ],
          answer: 1,
        },
        { kind: K.Speak, sentence: say(['您', '好', '，', '我', '想', '借', '这', '本', '书', '，', '这', '是', '我', '的', '学生', '证', '。'], "Hello, I'd like to borrow this book. Here's my student card.", 'Halo, saya mau pinjam buku ini. Ini kartu mahasiswa saya.') },
      ],
    },
    {
      id: 'study-class-library-l4',
      title: { en: 'Challenge: one more week', id: 'Tantangan: satu minggu lagi' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: SEARCH,
          question: say(['里兹基', '想', '看', '互联网', '经济', '的', '书', '，', '索书号', '是', '多少', '？'], 'Rizky wants the book on the internet economy. What is its call number?', 'Rizky mau buku tentang ekonomi internet. Nomor panggilnya berapa?'),
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['同学', '，', '这', '本', '书', '明天', '就', '要', '还_huan', '了', '。'], 'This book is due back tomorrow.', 'Dik, buku ini besok harus dikembalikan.'),
          options: [
            {
              reply: say(['我', '明天', '不', '来', '图书馆', '。'], "I'm not coming to the library tomorrow.", 'Besok saya tidak ke perpustakaan.'),
              reaction: say(['不', '来', '也', '要', '还_huan', '啊', '，', '要', '不', '你', '续借', '一', '次', '？'], "You still have to return it. Or do you want to renew it once?", 'Tidak datang pun tetap harus dikembalikan. Atau mau diperpanjang sekali?'),
            },
            { reply: say(['我', '还', '没有', '看', '完', '，', '能', '续借', '吗', '？', '我们', '下', '个', '星期', '要', '在', '课', '上', '介绍', '。'], "I haven't finished it. Can I renew it? We present in class next week.", 'Saya belum selesai baca. Bisa diperpanjang? Minggu depan kami presentasi di kelas.') },
            {
              reply: say(['这', '本', '书', '很', '有意思', '。'], 'This book is very interesting.', 'Buku ini menarik sekali.'),
              reaction: say(['有意思', '就', '好', '。', '可是', '你', '明天', '还_huan', '还是', '续借', '？'], 'Glad you like it. But will you return it tomorrow or renew it?', 'Bagus kalau menarik. Tapi besok mau dikembalikan atau diperpanjang?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            ['里兹基', '，', '我', '找', '到', '了', '一', '本', '很', '好', '的', '书', '，', '可是', '已经', '被', '借', '走', '了', '。', '你', '帮', '我', '看', '一下', '有', '没有', '电子书', '？'],
            "Rizky, I found a really good book, but it's already on loan. Can you check if there's an e-book?",
            'Rizky, aku nemu buku bagus, tapi sudah dipinjam orang. Bisa bantu cek ada e-book-nya atau tidak?',
          ),
          question: { en: 'What does Ayu ask Rizky to do?', id: 'Ayu minta Rizky melakukan apa?' },
          options: [
            { en: 'Borrow the book for her', id: 'Meminjamkan buku itu untuknya' },
            { en: 'Check whether there is an e-book version', id: 'Mengecek apakah ada versi e-book' },
            { en: 'Keep a seat for her', id: 'Menyimpankan kursi untuknya' },
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Ayu,
          prompt: say(['有', '电子书', '吗', '？'], 'Is there an e-book?', 'Ada e-book-nya?'),
          options: [
            say(['有', '，', '在', '网上', '看', '，', '是', '免费', '的', '。', '我', '把', '名字', '发', '给', '你', '。'], "Yes, you read it online for free. I'll send you the title.", 'Ada, dibaca online, gratis. Judulnya aku kirim ke kamu.'),
            say(['图书馆', '十', '点', '关', '门', '。'], 'The library closes at ten.', 'Perpustakaan tutup jam sepuluh.'),
            say(['我', '借', '了', '十', '本', '书', '。'], 'I borrowed ten books.', 'Aku pinjam sepuluh buku.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['书', '还', '没有', '看', '完', '，', '我', '想', '在', '网上', '续借', '一', '次', '。'], "I haven't finished the book, so I want to renew it online once.", 'Bukunya belum selesai, saya mau memperpanjangnya online sekali.'),
          distractors: ['索书号', '自习'],
        },
        { kind: K.Speak, sentence: say(['请问', '，', '这', '个', '索书号', '的', '书', '在', '几', '楼', '？'], 'Excuse me, which floor is the book with this call number on?', 'Permisi, buku dengan nomor panggil ini di lantai berapa?') },
      ],
    },
  ],
};
