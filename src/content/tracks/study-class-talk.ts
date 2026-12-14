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

/** BRIEF is Professor Liu's made-up instructions for the group talks, posted on the course page. */
const BRIEF: Material = {
  kind: MaterialKind.Notice,
  title: say(['小组', '介绍', '要求'], 'Group talk: requirements', 'Ketentuan presentasi kelompok'),
  rows: [
    { words: say(['每', '个', '小组', '十', '分钟', '以内'], 'Ten minutes or less per group', 'Maksimal sepuluh menit per kelompok'), side: '10′' },
    { words: say(['幻灯片', '不', '要', '超过', '十', '二', '张'], 'No more than twelve slides', 'Tidak lebih dari dua belas slide'), side: '12' },
    { words: say(['每', '个', '人', '都', '要', '讲'], 'Everyone must speak', 'Semua anggota wajib bicara'), side: '✓' },
    { words: say(['最后', '回答', '大家', '的', '问题'], 'Take questions at the end', 'Terakhir, jawab pertanyaan'), side: '?' },
  ],
};

/** PLAN is the running order Rizky's group agreed on, made up for the course. */
const PLAN: Material = {
  kind: MaterialKind.Screen,
  title: say(['互联网', '和', '生活'], 'The internet and everyday life', 'Internet dan kehidupan sehari-hari'),
  rows: [
    { words: say(['努尔兰', '，', '介绍', '我们', '的', '调查'], 'Nurlan: our survey', 'Nurlan: survei kami'), side: '2′' },
    { words: say(['里兹基', '，', '网上', '购物', '和', '支付'], 'Rizky: online shopping and payment', 'Rizky: belanja dan pembayaran online'), side: '3′' },
    { words: say(['林晓', '，', '好处', '和', '坏处'], 'Lin Xiao: pros and cons', 'Lin Xiao: kelebihan dan kekurangan'), side: '3′' },
    { words: say(['大家', '一起', '回答', '问题'], 'Everyone: questions', 'Semua: tanya jawab'), side: '2′' },
  ],
};

/**
 * STUDY_CLASS_TALK is station 3, unit 7 of the study line, its challenge. In Professor Liu's elective on
 * the internet and everyday life, Rizky, his roommate Nurlan and Lin Xiao give a ten-minute group talk:
 * they split the parts, rehearse, keep to time, and Rizky answers the professor's question. It teaches no new
 * words and reuses the scene words 幻灯片 (from study-class-first) and 投影仪 (from the work line). 演讲,
 * 展示, 汇报, 分工 and 观点 are HSK 5–6, so the course says 介绍, 讲, 谁负责哪部分 and 看法. All text is original.
 */
export const STUDY_CLASS_TALK: Unit = {
  id: 'study-class-talk',
  level: 4,
  title: { en: 'Challenge: a group presentation', id: 'Tantangan: presentasi kelompok' },
  scene: {
    en: 'Rizky, Nurlan and Lin Xiao split up a ten-minute group talk, rehearse it and present it in class',
    id: 'Rizky, Nurlan, dan Lin Xiao membagi presentasi kelompok sepuluh menit, berlatih, lalu tampil di kelas',
  },
  goal: {
    en: 'I can agree who does which part of a group talk, give my part clearly in time, and answer a question about it.',
    id: 'Saya bisa sepakat siapa membawakan bagian mana dalam presentasi kelompok, menyampaikan bagian saya dengan jelas tepat waktu, dan menjawab pertanyaan.',
  },
  emblem: '讲',
  lessons: [
    {
      id: 'study-class-talk-l1',
      title: { en: 'Words for a talk', id: 'Kosakata presentasi' },
      teaches: [],
      exercises: [
        {
          kind: K.NewWord,
          word: '幻灯片',
          example: say(['我', '负责', '做', '幻灯片', '，', '一共', '十', '二', '张', '。'], "I'm in charge of the slides, twelve in all.", 'Aku yang bikin slide, totalnya dua belas.'),
        },
        {
          kind: K.NewWord,
          word: '部分',
          example: say(['我们', '的', '介绍', '有', '三', '个', '部分', '。'], 'Our talk has three parts.', 'Presentasi kami ada tiga bagian.'),
        },
        {
          kind: K.NewWord,
          word: '负责',
          example: say(['你', '负责', '哪', '个', '部分', '？'], 'Which part are you responsible for?', 'Kamu pegang bagian yang mana?'),
        },
        {
          kind: K.NewWord,
          word: '例子',
          example: say(['讲', '的', '时候', '，', '举', '一', '个', '例子', '，', '大家', '就', '明白', '了', '。'], 'When you speak, give an example and people will understand.', 'Saat bicara, beri satu contoh, orang jadi paham.'),
        },
        { kind: K.Match, words: ['幻灯片', '部分', '负责', '例子', '投影仪'] },
        { kind: K.ChooseMeaning, word: '负责', options: ['负责', '部分', '复习'] },
        { kind: K.Listen, word: '例子', options: ['例子', '椅子', '日子'] },
        {
          kind: K.Build,
          sentence: say(['我', '负责', '第', '二', '个', '部分', '，', '讲', '网上', '购物', '。'], "I'm doing the second part, on online shopping.", 'Aku pegang bagian kedua, tentang belanja online.'),
          distractors: ['幻灯片', '例子'],
        },
      ],
    },
    {
      id: 'study-class-talk-l2',
      title: { en: 'The brief and the running order', id: 'Ketentuan dan urutan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: BRIEF,
          question: say(['幻灯片', '最', '多', '能', '有', '几', '张', '？'], 'How many slides can you have at most?', 'Slide paling banyak berapa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: PLAN,
          question: say(['里兹基', '讲', '什么', '？'], 'What does Rizky talk about?', 'Rizky membahas apa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: PLAN,
          question: say(['谁', '先', '讲', '？'], 'Who speaks first?', 'Siapa yang bicara duluan?'),
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Professor,
          audio: say(
            ['每', '个', '小组', '十', '分钟', '，', '超过', '时间', '我', '会', '请', '你们', '停', '。', '讲', '的', '时候', '看', '着', '大家', '，', '别', '一直', '看', '幻灯片', '。'],
            "Each group has ten minutes; if you go over, I'll ask you to stop. Look at the audience when you speak, not at your slides the whole time.",
            'Tiap kelompok sepuluh menit; kalau lewat, saya minta berhenti. Saat bicara, lihat ke audiens, jangan terus melihat slide.',
          ),
          question: { en: 'What does the professor ask the groups to do?', id: 'Profesor minta kelompok melakukan apa?' },
          options: [
            { en: 'Read every slide aloud', id: 'Membaca setiap slide dengan keras' },
            { en: 'Keep to ten minutes and look at the audience', id: 'Tepat sepuluh menit dan melihat ke audiens' },
            { en: 'Hand in the slides before class', id: 'Mengumpulkan slide sebelum kelas' },
          ],
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Group talks in Chinese classes', id: 'Presentasi kelompok di kelas Tiongkok' },
            body: {
              en: 'Many courses grade a group talk (小组汇报 or 展示) as part of coursework. Groups usually split the topic so each person presents one part, with one shared slide deck on the projector. Keep strictly to the time: teachers do stop groups that run over. Open with who is speaking and what your part covers, give one concrete example, and hand over with a short line such as 下面请林晓介绍. End with 谢谢大家 and take questions; the teacher often comments on content and delivery straight away. Rehearse aloud at least once with a timer: speaking Chinese to a room takes longer than you think.',
              id: 'Banyak mata kuliah menilai presentasi kelompok (小组汇报 atau 展示) sebagai bagian nilai harian. Kelompok biasanya membagi topik sehingga tiap orang membawakan satu bagian, dengan satu set slide di proyektor. Patuhi waktu: dosen memang menghentikan kelompok yang kelewatan. Buka dengan siapa yang bicara dan isi bagianmu, beri satu contoh nyata, dan serahkan giliran dengan kalimat singkat seperti 下面请林晓介绍. Tutup dengan 谢谢大家 lalu terima pertanyaan; dosen sering langsung memberi komentar soal isi dan cara menyampaikan. Latihan bersuara minimal sekali dengan pengatur waktu: bicara Mandarin di depan kelas makan waktu lebih lama dari dugaanmu.',
            },
            example: say(['我', '的', '部分', '就', '讲', '到', '这里', '，', '下面', '请', '林晓', '介绍', '。'], "That's all for my part. Next, Lin Xiao will present.", 'Bagianku sampai di sini. Selanjutnya Lin Xiao.'),
          },
        },
      ],
    },
    {
      id: 'study-class-talk-l3',
      title: { en: 'Split it and rehearse', id: 'Bagi tugas dan latihan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: say(['我们', '三', '个', '人', '，', '谁', '负责', '哪', '个', '部分', '？', '你', '想', '讲', '什么', '？'], "There are three of us. Who does which part? What do you want to talk about?", 'Kita bertiga. Siapa pegang bagian mana? Kamu mau bahas apa?'),
          options: [
            {
              reply: say(['你们', '讲', '吧', '，', '我', '听', '。'], "You two talk, I'll listen.", 'Kalian saja yang bicara, aku dengar.'),
              reaction: say(['不', '行', '，', '教授', '说', '了', '，', '每', '个', '人', '都', '要', '讲', '。'], "That won't work. The professor said everyone has to speak.", 'Tidak bisa, profesor bilang semua harus bicara.'),
            },
            { reply: say(['我', '负责', '网上', '购物', '和', '支付', '吧', '，', '我', '可以', '举', '印度尼西亚', '和', '中国', '的', '例子', '。'], "I'll take online shopping and payment. I can give examples from Indonesia and China.", 'Aku pegang belanja dan pembayaran online, aku bisa kasih contoh dari Indonesia dan Tiongkok.') },
            {
              reply: say(['我', '想', '讲', '十', '分钟', '。'], 'I want to talk for ten minutes.', 'Aku mau bicara sepuluh menit.'),
              reaction: say(['十', '分钟', '是', '我们', '三', '个', '人', '一共', '的', '时间', '啊', '！'], 'Ten minutes is the total for all three of us!', 'Sepuluh menit itu total untuk kita bertiga!'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Roommate,
          history: [],
          prompt: say(['你', '刚才', '讲', '了', '五', '分钟', '，', '太', '长', '了', '，', '而且', '有点儿', '快', '。'], 'You just spoke for five minutes. Too long, and a bit fast.', 'Barusan kamu bicara lima menit. Terlalu lama, dan agak cepat.'),
          options: [
            { reply: say(['那', '我', '少', '讲', '一', '个', '例子', '，', '慢', '一点儿', '说', '。', '我们', '再', '练习', '一', '遍', '？'], "Then I'll drop one example and speak more slowly. Shall we run it again?", 'Kalau begitu aku kurangi satu contoh dan bicara lebih pelan. Kita latihan sekali lagi?') },
            {
              reply: say(['没关系', '，', '教授', '不', '会', '看', '时间', '的', '。'], "Never mind, the professor won't watch the time.", 'Tidak apa-apa, profesor tidak akan lihat waktu.'),
              reaction: say(['会', '的', '！', '超过', '时间', '他', '就', '请', '我们', '停', '。'], 'He will! If we go over, he’ll stop us.', 'Lihat! Kalau lewat, kita disuruh berhenti.'),
            },
            {
              reply: say(['快', '一点儿', '说', '就', '能', '讲', '完', '。'], 'If I talk faster, I can fit it all in.', 'Kalau bicara lebih cepat, bisa selesai.'),
              reaction: say(['更', '快', '大家', '就', '听', '不', '懂', '了', '。'], 'Any faster and nobody will understand.', 'Lebih cepat lagi, orang malah tidak paham.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['幻灯片', '我', '做', '好', '了', '，', '一共', '十', '二', '张', '，', '你', '看', '一下', '。'], "I've finished the slides, twelve in all. Have a look.", 'Slide-nya sudah kubuat, total dua belas. Coba lihat.'),
          options: [
            say(['我', '是', '学', '电脑', '的', '。'], 'I study computing.', 'Aku jurusan komputer.'),
            say(['做', '得', '很', '好', '！', '第', '五', '张', '的', '字', '有点儿', '多', '，', '能', '少', '一点儿', '吗', '？'], 'Great work! Slide five has a bit too much text. Could we cut it?', 'Bagus! Slide kelima tulisannya agak banyak, bisa dikurangi?'),
            say(['图书馆', '十', '点', '关', '门', '。'], 'The library closes at ten.', 'Perpustakaan tutup jam sepuluh.'),
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['明天', '我们', '是', '第', '三', '个', '小组', '。', '大家', '早', '一点儿', '到', '教室', '，', '先', '看', '一下', '投影仪', '能', '不', '能', '用', '。'],
            "Tomorrow we're the third group. Everyone come to the classroom a bit early so we can check the projector works.",
            'Besok kita kelompok ketiga. Semua datang lebih awal ke kelas, kita cek dulu proyektornya bisa dipakai atau tidak.',
          ),
          question: { en: 'Why does Lin Xiao want everyone there early?', id: 'Kenapa Lin Xiao minta semua datang lebih awal?' },
          options: [
            { en: 'To check the projector', id: 'Untuk mengecek proyektor' },
            { en: 'To go first', id: 'Supaya tampil pertama' },
            { en: 'To print the slides', id: 'Untuk mencetak slide' },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['我', '的', '部分', '就', '讲', '到', '这里', '，', '下面', '请', '林晓', '介绍', '。'], "That's all for my part. Next, Lin Xiao will present.", 'Bagianku sampai di sini. Selanjutnya Lin Xiao.') },
      ],
    },
    {
      id: 'study-class-talk-l4',
      title: { en: 'Challenge: in front of the class', id: 'Tantangan: di depan kelas' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: BRIEF,
          question: say(['介绍', '完', '了', '以后', '，', '还', '要', '做', '什么', '？'], 'What do you still have to do after the talk?', 'Setelah presentasi, masih harus apa?'),
          answer: 3,
        },
        {
          kind: K.Build,
          sentence: say(['大家', '好', '，', '我', '是', '里兹基', '，', '我', '负责', '网上', '购物', '和', '支付', '这', '个', '部分', '。'], "Hello everyone, I'm Rizky. I'm presenting online shopping and payment.", 'Halo semua, saya Rizky. Saya membawakan bagian belanja dan pembayaran online.'),
          distractors: ['例子', '幻灯片'],
        },
        {
          kind: K.Chat,
          speaker: Character.Professor,
          history: [],
          prompt: say(['里兹基', '，', '你', '说', '手机', '支付', '很', '方便', '。', '那', '它', '有', '什么', '坏处', '？'], 'Rizky, you said paying by phone is convenient. What are its downsides?', 'Rizky, kamu bilang bayar lewat ponsel praktis. Lalu apa kekurangannya?'),
          options: [
            {
              reply: say(['没有', '坏处', '。'], 'It has none.', 'Tidak ada kekurangannya.'),
              reaction: say(['什么', '都', '有', '好处', '和', '坏处', '，', '你', '再', '想', '一下', '。'], 'Everything has pros and cons. Think again.', 'Semua hal ada kelebihan dan kekurangannya. Coba pikir lagi.'),
            },
            {
              reply: say(['这', '个', '问题', '是', '林晓', '的', '部分', '。'], "That question is Lin Xiao's part.", 'Pertanyaan itu bagian Lin Xiao.'),
              reaction: say(['我', '想', '听', '你', '的', '看法', '，', '你', '也', '可以', '说', '说', '。'], 'I want to hear your view. You can answer too.', 'Saya ingin dengar pendapatmu. Kamu juga boleh menjawab.'),
            },
            { reply: say(['我', '觉得', '有', '两', '个', '坏处', '。', '第', '一', '，', '花', '钱', '太', '容易', '，', '第', '二', '，', '手机', '丢', '了', '很', '麻烦', '。'], 'I see two downsides. First, spending money gets too easy. Second, losing your phone is a real hassle.', 'Menurut saya ada dua kekurangan. Pertama, terlalu gampang keluar uang. Kedua, kalau ponsel hilang repot sekali.') },
          ],
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Professor,
          audio: say(
            ['你们', '小组', '讲', '得', '很', '清楚', '，', '时间', '也', '正', '好', '。', '里兹基', '的', '例子', '很', '有意思', '，', '下', '次', '声音', '再', '大', '一点儿', '就', '更', '好', '了', '。'],
            "Your group was very clear and right on time. Rizky's examples were interesting; next time, a bit louder would be even better.",
            'Kelompok kalian sangat jelas dan pas waktunya. Contoh dari Rizky menarik; lain kali suaranya sedikit lebih keras akan lebih baik.',
          ),
          question: { en: 'What does the professor suggest Rizky do next time?', id: 'Apa saran profesor untuk Rizky lain kali?' },
          options: [
            { en: 'Give more examples', id: 'Memberi lebih banyak contoh' },
            { en: 'Speak a bit louder', id: 'Bicara sedikit lebih keras' },
            { en: 'Use fewer slides', id: 'Memakai lebih sedikit slide' },
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Roommate,
          prompt: say(['我们', '讲', '完', '了', '！', '你', '感觉', '怎么样', '？'], "We're done! How do you feel?", 'Kita selesai! Gimana rasanya?'),
          options: [
            say(['开始', '很', '紧张', '，', '后来', '就', '好', '了', '。', '教授', '还', '表扬', '了', '我们', '！'], 'Nervous at first, then fine. And the professor praised us!', 'Awalnya tegang, lalu lancar. Profesor juga memuji kita!'),
            say(['幻灯片', '有', '十', '二', '张', '。'], 'There were twelve slides.', 'Slide-nya ada dua belas.'),
            say(['我', '负责', '第', '二', '个', '部分', '。'], 'I did the second part.', 'Aku pegang bagian kedua.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['我', '的', '部分', '就', '讲', '到', '这里', '，', '谢谢', '大家', '！'], "That's all for my part. Thank you, everyone!", 'Bagian saya sampai di sini. Terima kasih semuanya!') },
      ],
    },
  ],
};
