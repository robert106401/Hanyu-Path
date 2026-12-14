import {
  Character,
  ExerciseKind as K,
  MaterialKind,
  MaterialTag,
  OverhearSetting,
  type Material,
  type Sentence,
  type Token,
  type Unit,
} from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** CANTEEN is the floor guide at the door of the campus's second canteen (made up for the course). */
const CANTEEN: Material = {
  kind: MaterialKind.Directory,
  title: say(['二', '食堂'], 'Canteen No. 2', 'Kantin No. 2'),
  rows: [
    { words: say(['清真', '食堂'], 'Halal canteen', 'Kantin halal'), side: '1F', tag: MaterialTag.Halal },
    { words: say(['面', '和', '饺子'], 'Noodles and dumplings', 'Mi dan pangsit'), side: '2F' },
    { words: say(['咖啡', '和', '水果'], 'Coffee and fruit', 'Kopi dan buah'), side: '3F' },
  ],
};

/** MENU is the halal canteen's board; prices are in yuan and only illustrate a campus canteen. */
const MENU: Material = {
  kind: MaterialKind.Menu,
  title: say(['清真', '食堂'], 'Halal canteen', 'Kantin halal'),
  rows: [
    { words: say(['牛肉', '面'], 'Beef noodles', 'Mi daging sapi'), side: '¥14', tag: MaterialTag.Halal },
    { words: say(['羊肉', '饺子'], 'Mutton dumplings', 'Pangsit kambing'), side: '¥16', tag: MaterialTag.Halal },
    { words: say(['鸡肉', '米饭'], 'Chicken with rice', 'Nasi ayam'), side: '¥13', tag: MaterialTag.Halal },
    { words: say(['鸡蛋', '汤'], 'Egg soup', 'Sup telur'), side: '¥4', tag: MaterialTag.Halal },
  ],
};

/** RAMADAN is the halal canteen's Ramadan notice (the times are this made-up campus's own). */
const RAMADAN: Material = {
  kind: MaterialKind.Notice,
  title: say(['斋月', '的', '时候'], 'During Ramadan', 'Selama bulan puasa'),
  rows: [
    { words: say(['早上', '四', '点', '可以', '吃', '早饭'], 'Breakfast (suhoor) from 4 am', 'Sahur mulai jam 4 pagi'), side: '4:00–5:00' },
    { words: say(['晚饭', '六', '点', '半', '开始'], 'Dinner (iftar) from 6:30 pm', 'Buka puasa mulai jam 6.30 sore'), side: '18:30' },
    { words: say(['饭', '可以', '带', '回', '楼', '里'], 'You can take food back to your building', 'Makanan boleh dibawa pulang ke gedung') },
  ],
};

/**
 * STUDY_ARRIVE_HALAL is station 2, unit 6 of the study line. In his first week at Haichuan
 * University, Rizky's roommate Nurlan shows him the halal canteen; Rizky asks where to go for
 * Friday prayer, tells Ms Zhou he may be late for a Friday class, and reads the canteen's Ramadan
 * notice. Scene words: 清真寺, 主麻, 开斋 (室友 and 努尔兰 are taught in the airport unit).
 * It reuses 清真, 礼拜 and 斋月 from the life and work
 * lines and recaps them for learners who start here. All text is original.
 */
export const STUDY_ARRIVE_HALAL: Unit = {
  id: 'study-arrive-halal',
  level: 4,
  title: { en: 'Halal canteen and Friday prayer', id: 'Kantin halal dan salat Jumat' },
  scene: {
    en: 'Rizky finds the halal canteen with his roommate, asks about Friday prayer and plans Ramadan on campus',
    id: 'Rizky menemukan kantin halal bersama teman sekamarnya, bertanya soal salat Jumat, dan merencanakan puasa di kampus',
  },
  goal: {
    en: 'I can find halal food on a Chinese campus, ask where to pray, and explain Friday prayer and Ramadan to a teacher.',
    id: 'Saya bisa menemukan makanan halal di kampus Tiongkok, bertanya tempat salat, dan menjelaskan salat Jumat dan puasa kepada dosen.',
  },
  emblem: '寺',
  lessons: [
    {
      id: 'study-arrive-halal-l1',
      title: { en: 'My roommate Nurlan', id: 'Teman sekamarku Nurlan' },
      teaches: ['清真寺'],
      exercises: [
        {
          kind: K.NewWord,
          word: '室友',
          example: say(['我', '的', '室友', '也', '是', '留学生', '。'], 'My roommate is an international student too.', 'Teman sekamar saya juga mahasiswa internasional.'),
        },
        {
          kind: K.NewWord,
          word: '努尔兰',
          example: say(['努尔兰', '是', '我', '的', '室友', '，', '他', '也', '是', '穆斯林', '。'], 'Nurlan is my roommate. He is Muslim too.', 'Nurlan teman sekamar saya. Dia juga Muslim.'),
        },
        {
          kind: K.NewWord,
          word: '清真寺',
          example: say(['星期', '五', '我们', '去', '清真寺', '礼拜', '。'], 'On Friday we go to the mosque to pray.', 'Hari Jumat kami pergi salat ke masjid.'),
        },
        { kind: K.Match, words: ['清真', '礼拜', '斋月', '室友', '清真寺'] },
        { kind: K.ChooseMeaning, word: '清真寺', options: ['清真寺', '食堂', '室友'] },
        { kind: K.Listen, word: '室友', options: ['室友', '食堂', '清真'] },
        {
          kind: K.Build,
          sentence: say(['我', '的', '室友', '带', '我', '去', '清真', '食堂', '。'], 'My roommate takes me to the halal canteen.', 'Teman sekamar saya mengajak saya ke kantin halal.'),
          distractors: ['清真寺', '护照'],
        },
      ],
    },
    {
      id: 'study-arrive-halal-l2',
      title: { en: 'Find the halal canteen', id: 'Mencari kantin halal' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Roommate,
          history: [],
          prompt: say(['里兹基', '，', '你', '吃', '饭', '了', '吗', '？'], 'Rizky, have you eaten?', 'Rizky, kamu sudah makan?'),
          options: [
            { reply: say(['还', '没有', '。', '请问', '学校', '里', '有', '清真', '食堂', '吗', '？'], 'Not yet. Is there a halal canteen on campus?', 'Belum. Di kampus ada kantin halal?') },
            {
              reply: say(['吃', '了', '，', '我', '吃', '了', '猪肉', '。'], 'Yes, I had pork.', 'Sudah, saya makan daging babi.'),
              reaction: say(['什么', '？', '你', '不', '是', '穆斯林', '吗', '？'], "What? Aren't you Muslim?", 'Apa? Bukannya kamu Muslim?'),
            },
            {
              reply: say(['我', '不', '饿', '，', '我', '想', '睡觉', '。'], "I'm not hungry, I want to sleep.", 'Saya tidak lapar, saya mau tidur.'),
              reaction: say(['好', '吧', '，', '那', '我', '自己', '去', '食堂', '了', '。'], "OK, I'll go to the canteen on my own then.", 'Ya sudah, saya ke kantin sendiri.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: CANTEEN,
          question: say(['清真', '食堂', '在', '几', '楼', '？'], 'Which floor is the halal canteen on?', 'Kantin halal ada di lantai berapa?'),
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你', '好', '，', '要', '什么', '？'], 'Hi, what would you like?', 'Halo, mau pesan apa?'),
          options: [
            { reply: say(['一', '碗', '牛肉', '面', '，', '不', '要', '太', '辣', '，', '谢谢', '！'], 'A bowl of beef noodles, not too spicy, thanks!', 'Satu mangkuk mi daging sapi, jangan terlalu pedas, terima kasih!') },
            {
              reply: say(['我', '要', '一', '个', '猪肉', '饺子', '。'], "I'll have a pork dumpling.", 'Saya pesan pangsit babi.'),
              reaction: say(['这儿', '是', '清真', '食堂', '，', '没有', '猪肉', '。'], 'This is the halal canteen. There is no pork.', 'Ini kantin halal, tidak ada daging babi.'),
            },
            {
              reply: say(['我', '是', '穆斯林', '。'], "I'm Muslim.", 'Saya Muslim.'),
              reaction: say(['知道', '，', '这儿', '都', '是', '清真', '的', '。', '你', '想', '吃', '什么', '？'], "I know, everything here is halal. What would you like?", 'Tahu, di sini semuanya halal. Mau makan apa?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: MENU,
          question: say(['哪个', '最', '便宜', '？'], 'Which is the cheapest?', 'Mana yang paling murah?'),
          answer: 3,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Halal food on a Chinese campus', id: 'Makanan halal di kampus Tiongkok' },
            body: {
              en: 'Many Chinese universities have a halal canteen, or a halal section inside a bigger canteen, often run by Hui Muslim staff. Look for the word 清真 on the sign. Keep it halal for everyone: do not bring other food or drinks in, and use its own bowls and trays. If you are unsure about a snack or a dish elsewhere, ask: 这个是清真的吗？',
              id: 'Banyak universitas di Tiongkok punya kantin halal, atau bagian halal di dalam kantin besar, sering dikelola staf Muslim Hui. Cari tulisan 清真 di papannya. Jaga kehalalannya untuk semua: jangan membawa makanan atau minuman lain ke dalam, dan pakai mangkuk serta nampan miliknya. Kalau ragu soal camilan atau hidangan di tempat lain, tanyakan: 这个是清真的吗？',
            },
            example: say(['请问', '，', '这个', '是', '清真', '的', '吗', '？'], 'Excuse me, is this halal?', 'Permisi, ini halal?'),
          },
        },
      ],
    },
    {
      id: 'study-arrive-halal-l3',
      title: { en: 'Friday prayer and Ramadan', id: 'Salat Jumat dan puasa' },
      teaches: ['主麻', '开斋'],
      exercises: [
        {
          kind: K.NewWord,
          word: '主麻',
          example: say(['星期', '五', '中午', '有', '主麻', '。'], 'There is Friday prayer at noon on Friday.', 'Hari Jumat siang ada salat Jumat.'),
        },
        {
          kind: K.NewWord,
          word: '开斋',
          example: say(['太阳', '下', '山', '以后', '，', '我们', '一起', '开斋', '。'], 'After sunset we break the fast together.', 'Setelah matahari terbenam kami berbuka bersama.'),
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Roommate,
          audio: say(
            ['离', '学校', '最', '近', '的', '清真寺', '坐', '地铁', '二', '十', '分钟', '，', '主麻', '十', '二', '点', '半', '开始', '。'],
            'The nearest mosque is twenty minutes away by metro. Friday prayer starts at half past twelve.',
            'Masjid terdekat dua puluh menit naik MRT. Salat Jumat mulai jam setengah satu.',
          ),
          question: { en: 'When does Friday prayer start?', id: 'Salat Jumat mulai jam berapa?' },
          options: [
            { en: 'At 12:30', id: 'Jam 12.30' },
            { en: 'At 12:00', id: 'Jam 12.00' },
            { en: 'At 2:00', id: 'Jam 14.00' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['里兹基', '，', '你', '有', '什么', '事', '？'], 'Rizky, what can I do for you?', 'Rizky, ada perlu apa?'),
          options: [
            {
              reply: say(
                ['周老师', '，', '星期', '五', '中午', '我', '要', '去', '清真寺', '，', '下午', '的', '课', '可能', '晚', '十', '分钟', '到', '，', '可以', '吗', '？'],
                "Ms Zhou, on Fridays at noon I go to the mosque, so I may be ten minutes late for the afternoon class. Is that all right?",
                'Bu Zhou, setiap Jumat siang saya ke masjid, jadi mungkin terlambat sepuluh menit ke kelas siang. Boleh?',
              ),
            },
            {
              reply: say(['星期', '五', '我', '不', '想', '上课', '。'], "I don't want to go to class on Friday.", 'Hari Jumat saya tidak mau masuk kelas.'),
              reaction: say(['不', '想', '上课', '？', '是', '有', '什么', '原因', '吗', '？'], "You don't want to? Is there a reason?", 'Tidak mau masuk kelas? Ada alasannya?'),
            },
            {
              reply: say(['我', '要', '请假', '一', '个', '星期', '。'], "I need a week's leave.", 'Saya mau izin satu minggu.'),
              reaction: say(['一', '个', '星期', '？', '为什么', '要', '这么', '长', '时间', '？'], 'A week? Why so long?', 'Satu minggu? Kenapa selama itu?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Advisor,
          prompt: say(['没有', '问题', '。', '你', '先', '告诉', '上课', '的', '老师', '，', '好', '吗', '？'], 'No problem. Tell the teacher of that class first, OK?', 'Tidak masalah. Beri tahu dosen kelas itu dulu, ya?'),
          options: [
            say(['好', '的', '，', '我', '今天', '就', '给', '老师', '发', '邮件', '。'], "Sure, I'll email the teacher today.", 'Baik, hari ini saya kirim email ke dosennya.'),
            say(['我', '不', '认识', '老师', '。'], "I don't know the teacher.", 'Saya tidak kenal dosennya.'),
            say(['星期', '五', '我', '不', '在', '学校', '。'], "I'm not at school on Friday.", 'Hari Jumat saya tidak di kampus.'),
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: RAMADAN,
          question: say(['斋月', '的', '时候', '，', '几', '点', '可以', '吃', '早饭', '？'], 'During Ramadan, what time can you have breakfast?', 'Selama puasa, jam berapa bisa sahur?'),
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['星期', '五', '中午', '我', '要', '去', '清真寺', '礼拜', '。'], 'On Friday at noon I go to the mosque to pray.', 'Jumat siang saya pergi salat ke masjid.') },
      ],
    },
    {
      id: 'study-arrive-halal-l4',
      title: { en: 'Challenge: the first Friday', id: 'Tantangan: Jumat pertama' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Roommate,
          history: [],
          prompt: say(['明天', '是', '星期', '五', '，', '你', '去', '主麻', '吗', '？'], "Tomorrow's Friday. Are you going to Friday prayer?", 'Besok Jumat. Kamu ikut salat Jumat?'),
          options: [
            { reply: say(['去', '！', '我们', '几', '点', '从', '学校', '走', '？'], 'Yes! What time do we leave campus?', 'Ikut! Jam berapa kita berangkat dari kampus?') },
            {
              reply: say(['主麻', '是', '什么', '菜', '？'], 'What kind of dish is zhuma?', 'Zhuma itu masakan apa?'),
              reaction: say(['不', '是', '菜', '，', '是', '星期', '五', '中午', '的', '礼拜', '。'], "It's not a dish, it's the Friday midday prayer.", 'Bukan masakan, itu salat Jumat siang.'),
            },
            {
              reply: say(['我', '明天', '有', '考试', '，', '不', '去', '学校', '。'], "I've got an exam tomorrow, so I'm not going to school.", 'Besok saya ada ujian, jadi tidak ke kampus.'),
              reaction: say(['有', '考试', '你', '更', '要', '去', '学校', '。'], "If you've got an exam you really must go to school.", 'Kalau ada ujian, kamu justru harus ke kampus.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Roommate,
          prompt: say(['斋月', '快', '到', '了', '，', '晚上', '我们', '去', '食堂', '一起', '开斋', '吧', '？'], "Ramadan's nearly here. Shall we break the fast together at the canteen in the evenings?", 'Puasa sudah dekat. Bagaimana kalau kita berbuka bersama di kantin setiap malam?'),
          options: [
            say(['太', '好', '了', '，', '六', '点', '半', '食堂', '见', '！'], 'Great, see you at the canteen at half past six!', 'Bagus, sampai jumpa di kantin jam setengah tujuh!'),
            say(['我', '白天', '吃', '饭', '。'], 'I eat in the daytime.', 'Saya makan di siang hari.'),
            say(['食堂', '在', '二', '楼', '。'], 'The canteen is on the second floor.', 'Kantinnya di lantai dua.'),
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: RAMADAN,
          question: say(['晚饭', '几', '点', '开始', '？'], 'What time does dinner start?', 'Makan malam mulai jam berapa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: MENU,
          question: say(['里兹基', '想', '吃', '面', '，', '要', '多少', '钱', '？'], 'Rizky wants noodles. How much are they?', 'Rizky ingin makan mi. Harganya berapa?'),
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['各位', '同学', '，', '斋月', '的', '时候', '，', '清真', '食堂', '早上', '四', '点', '开', '门', '。'],
            'Attention students: during Ramadan the halal canteen opens at 4 am.',
            'Perhatian mahasiswa: selama puasa, kantin halal buka jam 4 pagi.',
          ),
          question: { en: 'What time does the halal canteen open during Ramadan?', id: 'Selama puasa kantin halal buka jam berapa?' },
          options: [
            { en: 'At 4 am', id: 'Jam 4 pagi' },
            { en: 'At 6:30 pm', id: 'Jam 6.30 sore' },
            { en: 'At 10 am', id: 'Jam 10 pagi' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['斋月', '的', '时候', '，', '我们', '晚上', '一起', '开斋', '。'], 'During Ramadan we break the fast together in the evening.', 'Selama puasa kami berbuka bersama pada malam hari.'),
          distractors: ['主麻', '室友'],
        },
        { kind: K.Speak, sentence: say(['请问', '学校', '附近', '有', '清真寺', '吗', '？'], 'Excuse me, is there a mosque near the university?', 'Permisi, apakah ada masjid di dekat kampus?') },
      ],
    },
  ],
};
