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

/** POSTER is the poster for a campus-wide lecture at the made-up Haichuan University. */
const POSTER: Material = {
  kind: MaterialKind.Notice,
  title: say(['海川大学', '讲座'], 'Haichuan University lecture', 'Kuliah umum Universitas Haichuan'),
  rows: [
    { words: say(['题目', '，', '大', '数据', '和', '我们', '的', '生活'], 'Title: Big data and our lives', 'Judul: Big data dan kehidupan kita') },
    { words: say(['计算机', '学院', '刘教授'], 'Speaker: Professor Liu, School of Computing', 'Pembicara: Profesor Liu, Fakultas Ilmu Komputer') },
    { words: say(['图书馆', '二', '楼'], 'Library, 2nd floor', 'Perpustakaan, lantai 2'), side: '15:00' },
    { words: say(['最后', '二', '十', '分钟', '可以', '提问'], 'Questions in the last twenty minutes', 'Tanya jawab di dua puluh menit terakhir') },
    { words: say(['所有', '学生', '都', '可以', '参加'], 'Open to all students', 'Terbuka untuk semua mahasiswa') },
  ],
};

/** NOTES is Rizky's notebook page from the lecture, three numbered points. */
const NOTES: Material = {
  kind: MaterialKind.Notice,
  title: say(['我', '的', '笔记'], 'My notes', 'Catatanku'),
  rows: [
    { words: say(['数据', '从', '哪儿', '来'], 'Where data comes from', 'Dari mana data berasal'), side: '1' },
    { words: say(['数据', '有', '什么', '用'], 'What data is used for', 'Untuk apa data digunakan'), side: '2' },
    { words: say(['怎么', '保护', '自己', '的', '信息'], 'How to protect your own information', 'Cara melindungi informasi pribadi'), side: '3' },
  ],
};

/**
 * STUDY_ACADEMIC_LECTURE is station 4, unit 1 of the study line (HSK 5). Rizky and Ayu go to a
 * campus-wide lecture by Professor Liu on big data, take notes on the three points he announces,
 * and use the question time; Ayu asks her first question in Chinese. It teaches no new words: 幻灯片
 * and 刘教授 come from study-class-first, and 讲座, 提问, 数据 are HSK 5 words the HSK line teaches.
 * All text is original.
 */
export const STUDY_ACADEMIC_LECTURE: Unit = {
  id: 'study-academic-lecture',
  level: 5,
  title: { en: 'Take notes at a lecture', id: 'Mencatat kuliah umum' },
  scene: {
    en: 'Rizky and Ayu attend a campus lecture on big data, note its three points and ask a question',
    id: 'Rizky dan Ayu menghadiri kuliah umum tentang big data, mencatat tiga poinnya, lalu bertanya',
  },
  goal: {
    en: 'I can follow a lecture in Chinese, note its main points and ask the speaker a short, polite question.',
    id: 'Saya bisa mengikuti kuliah umum berbahasa Mandarin, mencatat poin utamanya, dan mengajukan pertanyaan singkat dengan sopan.',
  },
  emblem: '讲',
  lessons: [
    {
      id: 'study-academic-lecture-l1',
      title: { en: 'Words for a lecture hall', id: 'Kosakata di ruang kuliah umum' },
      teaches: [],
      exercises: [
        {
          kind: K.NewWord,
          word: '讲座',
          example: say(['明天', '下午', '图书馆', '有', '一', '个', '讲座', '，', '你', '去', '不', '去', '？'], 'There is a lecture in the library tomorrow afternoon. Are you going?', 'Besok siang ada kuliah umum di perpustakaan. Kamu ikut?'),
        },
        {
          kind: K.NewWord,
          word: '幻灯片',
          example: say(['教授', '的', '幻灯片', '字', '很', '少', '，', '重点', '都', '在', '他', '嘴', '里', '。'], "The professor's slides have few words; the key points are in what he says.", 'Slide profesor sedikit tulisannya; poin pentingnya ada di penjelasannya.'),
        },
        {
          kind: K.NewWord,
          word: '笔记',
          example: say(['听', '讲座', '的', '时候', '，', '我', '只_zhi', '记', '重点', '。'], 'At a lecture I only note down the key points.', 'Saat kuliah umum, saya hanya mencatat poin penting.'),
        },
        {
          kind: K.NewWord,
          word: '提问',
          example: say(['讲座', '最后', '有时', '间', '提问', '。'], 'There is time for questions at the end of the lecture.', 'Di akhir kuliah umum ada waktu untuk bertanya.'),
        },
        { kind: K.Match, words: ['讲座', '幻灯片', '笔记', '提问', '重点'] },
        { kind: K.ChooseMeaning, word: '提问', options: ['提问', '提前', '提高'] },
        { kind: K.Listen, word: '讲座', options: ['讲座', '讲究', '讲话'] },
        {
          kind: K.Build,
          sentence: say(['老师', '说', '第', '一', '的', '时候', '，', '后面', '就是', '重点', '。'], 'When the teacher says "first", a key point follows.', 'Saat dosen bilang "pertama", poin penting menyusul.'),
          distractors: ['幻灯片', '提问'],
        },
      ],
    },
    {
      id: 'study-academic-lecture-l2',
      title: { en: 'Catch the three points', id: 'Menangkap tiga poin' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: POSTER,
          question: say(['讲座', '在', '哪儿', '？'], 'Where is the lecture?', 'Kuliah umumnya di mana?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: POSTER,
          question: say(['什么', '时候', '可以', '提问', '？'], 'When can you ask questions?', 'Kapan boleh bertanya?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Professor,
          audio: say(
            ['今天', '我', '主要', '讲', '三', '个', '问题', '。', '第', '一', '，', '数据', '从', '哪儿', '来', '。', '第', '二', '，', '数据', '有', '什么', '用', '。', '第', '三', '，', '我们', '怎么', '保护', '自己', '的', '信息', '。'],
            'Today I will mainly talk about three questions. First, where data comes from. Second, what data is used for. Third, how we protect our own information.',
            'Hari ini saya terutama membahas tiga hal. Pertama, dari mana data berasal. Kedua, untuk apa data digunakan. Ketiga, bagaimana kita melindungi informasi pribadi.',
          ),
          question: { en: 'Which is NOT one of the three points?', id: 'Mana yang BUKAN salah satu dari tiga poin?' },
          options: [
            { en: 'Where data comes from', id: 'Dari mana data berasal' },
            { en: 'How to protect your information', id: 'Cara melindungi informasi pribadi' },
            { en: 'How to buy a new computer', id: 'Cara membeli komputer baru' },
          ],
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Professor,
          audio: say(
            ['大家', '每', '天', '用', '手机', '买', '东西', '，', '看', '视频', '，', '都', '会', '留下', '数据', '。', '这些', '数据', '可以', '帮助', '商店', '了解', '你', '喜欢', '什么', '。'],
            'Every day, when you buy things or watch videos on your phone, you leave data behind. Shops can use it to learn what you like.',
            'Setiap hari, saat belanja atau menonton video di ponsel, kita meninggalkan data. Toko bisa memakainya untuk tahu apa yang kita suka.',
          ),
          question: { en: 'According to the professor, what can shops learn from our data?', id: 'Menurut profesor, apa yang bisa diketahui toko dari data kita?' },
          options: [
            { en: 'What we like', id: 'Apa yang kita suka' },
            { en: 'Where we live', id: 'Di mana kita tinggal' },
            { en: 'How much we earn', id: 'Berapa penghasilan kita' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Lectures on a Chinese campus', id: 'Kuliah umum di kampus Tiongkok' },
            body: {
              en: 'Chinese universities hold many public lectures (讲座): visiting scholars, alumni, your own professors. They are usually free and open to every student, and posters go up on noticeboards and in class group chats. Some universities count a number of lectures toward a course or credit requirement; check your school\'s notice. Speakers often signal structure with 第一、第二、第三 or 下面: note those words and you have the outline. At question time, raise your hand, wait for the microphone, say who you are in one sentence, then ask one short question.',
              id: 'Kampus di Tiongkok sering mengadakan kuliah umum (讲座): dosen tamu, alumni, atau dosen sendiri. Biasanya gratis dan terbuka untuk semua mahasiswa; posternya dipasang di papan pengumuman dan grup kelas. Sebagian kampus menghitung jumlah kuliah umum yang diikuti sebagai syarat mata kuliah atau SKS; cek pengumuman kampusmu. Pembicara sering memberi tanda struktur dengan 第一、第二、第三 atau 下面: catat kata-kata itu, dan kamu sudah punya kerangkanya. Saat tanya jawab, angkat tangan, tunggu mikrofon, perkenalkan diri dalam satu kalimat, lalu ajukan satu pertanyaan singkat.',
            },
            example: say(['教授', '您', '好', '，', '我', '是', '计算机', '专业', '的', '留学生', '，', '我', '想', '问', '一', '个', '问题', '。'], "Hello Professor, I'm an international student in computing. I'd like to ask a question.", 'Selamat sore, Profesor. Saya mahasiswa internasional jurusan komputer. Saya ingin bertanya.'),
          },
        },
      ],
    },
    {
      id: 'study-academic-lecture-l3',
      title: { en: 'Ask at question time', id: 'Bertanya saat sesi tanya jawab' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(['我', '想', '提问', '，', '可是', '怕', '说', '错', '，', '大家', '都', '看', '着', '我', '。'], "I want to ask a question, but I'm scared of getting it wrong with everyone looking at me.", 'Aku mau bertanya, tapi takut salah, semua orang melihatku.'),
          options: [
            {
              reply: say(['那', '就', '别', '问', '了', '，', '回去', '再', '查', '吧', '。'], "Then don't ask. Look it up later.", 'Ya sudah, jangan tanya. Nanti cari sendiri saja.'),
              reaction: say(['可是', '我', '来', '这儿', '就是', '想', '练习', '用', '中文', '提问', '啊', '。'], 'But I came here precisely to practise asking questions in Chinese.', 'Tapi aku datang ke sini justru untuk latihan bertanya dalam bahasa Mandarin.'),
            },
            { reply: say(['你', '先', '把', '问题', '写', '下来', '，', '说', '短', '一点儿', '，', '不', '会', '有', '问题', '的', '。'], "Write the question down first and keep it short. You'll be fine.", 'Tulis dulu pertanyaannya, buat singkat. Pasti bisa.') },
            {
              reply: say(['我', '也', '不', '喜欢', '这个', '幻灯片', '。'], "I don't like these slides either.", 'Aku juga tidak suka slide ini.'),
              reaction: say(['我', '没有', '说', '不', '喜欢', '幻灯片', '，', '我', '是', '说', '我', '紧张', '。'], "I didn't say I don't like the slides. I said I'm nervous.", 'Aku tidak bilang tidak suka slidenya. Maksudku aku gugup.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Professor,
          history: [],
          prompt: say(['还', '有', '十', '分钟', '，', '大家', '有', '什么', '问题', '吗', '？'], 'We have ten minutes left. Any questions?', 'Masih ada sepuluh menit. Ada pertanyaan?'),
          options: [
            {
              reply: say(['教授', '，', '您', '的', '手机', '是', '什么', '牌子', '的', '？'], 'Professor, what brand is your phone?', 'Profesor, ponsel Anda merek apa?'),
              reaction: say(['这个', '跟', '今天', '的', '讲座', '没有', '什么', '关系', '吧', '？', '还', '有', '别的', '问题', '吗', '？'], "That has little to do with today's lecture, does it? Any other questions?", 'Itu tidak ada hubungannya dengan kuliah hari ini, ya? Ada pertanyaan lain?'),
            },
            {
              reply: say(['您', '讲', '得', '太', '快', '了', '，', '我', '什么', '都', '没有', '听', '懂', '。'], "You spoke too fast. I didn't understand anything.", 'Anda bicara terlalu cepat. Saya tidak mengerti apa pun.'),
              reaction: say(['不好意思', '。', '你', '是', '哪', '一', '部分', '没有', '听', '懂', '？', '我', '再说', '一', '遍', '。'], "Sorry. Which part didn't you follow? I'll say it again.", 'Maaf. Bagian mana yang belum jelas? Saya ulangi.'),
            },
            { reply: say(['教授', '您', '好', '，', '我', '是', '计算机', '专业', '的', '留学生', '。', '我', '想', '问', '，', '我们', '怎么', '知道', '哪些', '应用', '会', '保护', '我们', '的', '信息', '？'], "Hello Professor, I'm an international computing student. How can we tell which apps will protect our information?", 'Selamat sore, Profesor. Saya mahasiswa internasional jurusan komputer. Bagaimana kita tahu aplikasi mana yang melindungi informasi kita?') },
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Professor,
          prompt: say(['好', '问题', '。', '第', '一', '，', '看', '它', '要', '用', '你', '的', '哪些', '信息', '。', '第', '二', '，', '不要', '什么', '都', '同意', '。'], "Good question. First, look at which of your information it wants to use. Second, don't agree to everything.", 'Pertanyaan bagus. Pertama, lihat informasi apa saja yang ingin dipakainya. Kedua, jangan setujui semuanya.'),
          options: [
            say(['我', '明白', '了', '，', '谢谢', '教授', '！'], 'I see. Thank you, Professor!', 'Saya mengerti. Terima kasih, Profesor!'),
            say(['我', '明天', '去', '图书馆', '。'], "I'm going to the library tomorrow.", 'Besok saya ke perpustakaan.'),
            say(['我', '的', '笔记本', '很', '贵', '。'], 'My notebook is expensive.', 'Buku catatan saya mahal.'),
          ],
          answer: 0,
        },
        {
          kind: K.Order,
          hint: { en: 'Put Ayu\'s question in the polite order', id: 'Urutkan pertanyaan Ayu dengan sopan' },
          items: [
            say(['教授', '您', '好', '。'], 'Hello, Professor.', 'Selamat sore, Profesor.'),
            say(['我', '是', '经济', '专业', '的', '留学生', '。'], "I'm an international student in economics.", 'Saya mahasiswa internasional jurusan ekonomi.'),
            say(['我', '想', '问', '一', '个', '问题', '。'], "I'd like to ask a question.", 'Saya ingin bertanya.'),
            say(['网上', '商店', '用', '这些', '数据', '，', '需要', '我们', '同意', '吗', '？'], 'Do online shops need our consent to use this data?', 'Apakah toko online perlu persetujuan kita untuk memakai data ini?'),
          ],
        },
        { kind: K.Speak, sentence: say(['教授', '您', '好', '，', '我', '是', '留学生', '，', '我', '想', '问', '一', '个', '问题', '。'], "Hello Professor, I'm an international student. I'd like to ask a question.", 'Selamat sore, Profesor. Saya mahasiswa internasional. Saya ingin bertanya.') },
      ],
    },
    {
      id: 'study-academic-lecture-l4',
      title: { en: 'Challenge: after the lecture', id: 'Tantangan: setelah kuliah umum' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: NOTES,
          question: say(['教授', '讲', '的', '第', '二', '个', '问题', '是', '什么', '？'], "What was the professor's second point?", 'Apa poin kedua profesor?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            ['里兹基', '，', '我', '今天', '第', '一', '次', '用', '中文', '提问', '了', '！', '刘教授', '说', '我', '的', '问题', '很', '好', '，', '下', '次', '讲座', '我们', '还', '一起', '去', '吧', '。'],
            "Rizky, today I asked a question in Chinese for the first time! The professor said it was a good question. Let's go to the next lecture together too.",
            'Rizky, hari ini pertama kalinya aku bertanya dalam bahasa Mandarin! Profesor bilang pertanyaanku bagus. Kuliah umum berikutnya kita pergi bareng lagi, ya.',
          ),
          question: { en: 'Why is Ayu happy?', id: 'Kenapa Ayu senang?' },
          options: [
            { en: 'She asked her first question in Chinese', id: 'Dia bertanya dalam bahasa Mandarin untuk pertama kali' },
            { en: 'The lecture finished early', id: 'Kuliah umumnya selesai lebih awal' },
            { en: 'She got the professor\'s slides', id: 'Dia mendapat slide profesor' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: say(['听说', '你们', '去', '了', '大', '数据', '的', '讲座', '，', '讲', '了', '什么', '？'], 'I heard you went to the big data lecture. What was it about?', 'Katanya kalian ikut kuliah umum big data. Isinya apa?'),
          options: [
            {
              reply: say(['讲座', '在', '图书馆', '二', '楼', '。'], 'The lecture was on the library\'s second floor.', 'Kuliahnya di lantai 2 perpustakaan.'),
              reaction: say(['我', '知道', '在', '哪儿', '，', '我', '是', '问', '讲', '了', '什么', '内容', '。'], 'I know where it was. I mean, what was it about?', 'Aku tahu tempatnya. Maksudku, isinya apa?'),
            },
            { reply: say(['主要', '讲', '了', '三', '点', '，', '数据', '从', '哪儿', '来', '，', '有', '什么', '用', '，', '怎么', '保护', '自己', '的', '信息', '。'], 'Three main points: where data comes from, what it\'s used for, and how to protect your information.', 'Tiga poin utama: dari mana data berasal, untuk apa, dan cara melindungi informasi pribadi.') },
            {
              reply: say(['教授', '的', '幻灯片', '很', '好看', '。'], "The professor's slides looked nice.", 'Slide profesornya bagus.'),
              reaction: say(['好看', '有', '什么', '用', '，', '内容', '呢', '？'], 'Never mind how they looked. What was in them?', 'Bagus saja tidak cukup. Isinya apa?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['先', '记', '下', '教授', '的', '三', '个', '重点', '。'], "First note down the professor's three key points.", 'Catat dulu tiga poin penting profesor.'),
          distractors: ['提问', '信息'],
        },
        {
          kind: K.Respond,
          speaker: Character.Ayu,
          prompt: say(['下', '个', '星期', '还', '有', '一', '个', '讲座', '，', '讲', '中国', '和', '印度尼西亚', '的', '经济', '。'], "There's another lecture next week, on the economies of China and Indonesia.", 'Minggu depan ada kuliah umum lagi, tentang ekonomi Tiongkok dan Indonesia.'),
          options: [
            say(['我', '的', '幻灯片', '在', '电脑', '里', '。'], 'My slides are on my computer.', 'Slide saya ada di komputer.'),
            say(['这个', '跟', '你', '的', '专业', '很', '有', '关系', '，', '我们', '一起', '去', '吧', '。'], "That's closely related to your major. Let's go together.", 'Itu sangat berhubungan dengan jurusanmu. Ayo kita pergi bareng.'),
            say(['我', '已经', '提问', '了', '。'], "I've already asked a question.", 'Saya sudah bertanya.'),
          ],
          answer: 1,
        },
        { kind: K.Speak, sentence: say(['今天', '的', '讲座', '主要', '讲', '了', '三', '个', '问题', '。'], "Today's lecture covered three main questions.", 'Kuliah umum hari ini membahas tiga hal utama.') },
      ],
    },
  ],
};
