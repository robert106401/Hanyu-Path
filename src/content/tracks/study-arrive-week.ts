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

/** CAMPUS is the map board inside Haichuan University's south gate (made up for the course). */
const CAMPUS: Material = {
  kind: MaterialKind.Directory,
  title: say(['海川大学', '地图'], 'Haichuan University map', 'Peta Universitas Haichuan'),
  rows: [
    { words: say(['国际', '学院'], 'International college', 'Fakultas internasional'), side: 'A' },
    { words: say(['教学', '楼'], 'Teaching building', 'Gedung kuliah'), side: 'B' },
    { words: say(['清真', '食堂'], 'Halal canteen', 'Kantin halal'), side: 'C', tag: MaterialTag.Halal },
    { words: say(['银行'], 'Bank', 'Bank'), side: 'D' },
    { words: say(['图书馆'], 'Library', 'Perpustakaan'), side: 'E' },
  ],
};

/** TODO is the list Rizky keeps on his phone for the first week. */
const TODO: Material = {
  kind: MaterialKind.Screen,
  title: say(['这', '个', '星期', '要', '做', '的', '事'], 'This week’s to-do list', 'Daftar tugas minggu ini'),
  rows: [
    { words: say(['取', '学生', '证'], 'Collect student card', 'Ambil kartu mahasiswa'), side: '✓' },
    { words: say(['办', '银行卡'], 'Open a bank card', 'Buat kartu bank'), side: '✓' },
    { words: say(['找', '到', '数学', '课', '的', '教室'], 'Find the maths classroom', 'Cari ruang kelas matematika') },
    { words: say(['把', '体检', '表', '交', '给', '周老师'], 'Give the health-check form to Ms Zhou', 'Serahkan formulir cek kesehatan ke Bu Zhou') },
  ],
};

/**
 * STUDY_ARRIVE_WEEK is the challenge that closes station 2 of the study line. Rizky's first week:
 * with the campus map and his to-do list he finds his classroom, hands in his health-check form,
 * meets Lin Xiao and Nurlan at the halal canteen and tells Ayu how the week went, without hints. It
 * teaches no new words and mixes the station's scene words back in. All text is original.
 */
export const STUDY_ARRIVE_WEEK: Unit = {
  id: 'study-arrive-week',
  level: 4,
  title: { en: 'Challenge: the first week', id: 'Tantangan: minggu pertama' },
  scene: {
    en: 'Rizky gets through his first week on campus with a map, a to-do list and his new friends',
    id: 'Rizky melewati minggu pertamanya di kampus dengan peta, daftar tugas, dan teman-teman barunya',
  },
  goal: {
    en: 'I can find my way around a Chinese campus, finish first-week errands and tell a friend how my week went.',
    id: 'Saya bisa menemukan jalan di kampus Tiongkok, menyelesaikan urusan minggu pertama, dan menceritakan minggu saya kepada teman.',
  },
  emblem: '周',
  lessons: [
    {
      id: 'study-arrive-week-l1',
      title: { en: 'Look back on the month', id: 'Mengingat bulan ini' },
      teaches: [],
      exercises: [
        { kind: K.Match, words: ['接机', '门禁', '居留证', '实名', '洗衣房'] },
        { kind: K.ChooseMeaning, word: '空腹', options: ['空腹', '验血', '行李箱'] },
        { kind: K.Listen, word: '居留证', options: ['居留证', '学姐', '门禁'] },
        {
          kind: K.Spot,
          material: TODO,
          question: say(['里兹基', '还', '要', '做', '什么', '？', '选', '一', '件', '。'], 'What does Rizky still have to do? Pick one.', 'Apa yang masih harus dilakukan Rizky? Pilih satu.'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['学生', '证', '和', '银行卡', '都', '办', '好', '了', '。'], 'My student card and bank card are both sorted.', 'Kartu mahasiswa dan kartu bank sudah beres.'),
          distractors: ['居留证', '门禁'],
        },
      ],
    },
    {
      id: 'study-arrive-week-l2',
      title: { en: 'Find your way on campus', id: 'Mencari jalan di kampus' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: CAMPUS,
          question: say(['数学', '课', '在', '哪儿', '上', '？'], 'Where are maths classes held?', 'Kuliah matematika di mana?'),
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['同学', '，', '你', '找', '什么', '？'], 'Hi, are you looking for something?', 'Dik, cari apa?'),
          options: [
            {
              reply: say(['我', '找', '我', '的', '行李箱', '。'], "I'm looking for my suitcase.", 'Saya cari koper saya.'),
              reaction: say(['行李箱', '？', '你', '是', '不', '是', '找', '错', '地方', '了', '？'], 'Your suitcase? Are you sure you’re in the right place?', 'Koper? Apa kamu salah tempat?'),
            },
            { reply: say(['请问', '，', '教学', '楼', '三', '零', '二', '教室', '怎么', '走', '？'], 'Excuse me, how do I get to room 302 in the teaching building?', 'Permisi, ke ruang 302 gedung kuliah lewat mana?') },
            {
              reply: say(['我', '是', '留学生', '。'], "I'm an international student.", 'Saya mahasiswa internasional.'),
              reaction: say(['欢迎', '！', '那', '你', '要', '去', '哪儿', '？'], 'Welcome! So where do you want to go?', 'Selamat datang! Jadi mau ke mana?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['一直', '往', '前', '走', '，', '图书馆', '对面', '就是', '教学', '楼', '，', '三', '零', '二', '在', '三', '层', '。'],
            'Go straight ahead. The teaching building is opposite the library, and 302 is on the third floor.',
            'Jalan terus. Gedung kuliah ada di seberang perpustakaan, ruang 302 di lantai tiga.',
          ),
          question: { en: 'Where is the teaching building?', id: 'Gedung kuliah ada di mana?' },
          options: [
            { en: 'Next to the bank', id: 'Di sebelah bank' },
            { en: 'Opposite the library', id: 'Di seberang perpustakaan' },
            { en: 'Behind the halal canteen', id: 'Di belakang kantin halal' },
          ],
          answer: 1,
        },
        {
          kind: K.Spot,
          material: CAMPUS,
          question: say(['里兹基', '想', '吃', '清真', '的', '饭', '，', '去', '哪儿', '？'], 'Rizky wants halal food. Where does he go?', 'Rizky mau makan halal. Ke mana?'),
          answer: 2,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Getting through the first month', id: 'Melewati bulan pertama' },
            body: {
              en: 'The first weeks are full of errands: enrolment, the health check, the residence permit, cards, course selection. Keep a list and do the ones with a deadline first. You are not on your own: the international office answers questions about documents, many universities pair new international students with a Chinese student buddy, and there are students from your own country on most campuses. Ask early, in simple Chinese, instead of guessing. Feeling tired or homesick in the first month is normal; keeping a routine of meals, sleep and prayer helps.',
              id: 'Minggu-minggu awal penuh urusan: daftar ulang, cek kesehatan, izin tinggal, kartu-kartu, pemilihan mata kuliah. Buat daftar dan dahulukan yang ada batas waktunya. Kamu tidak sendirian: kantor internasional menjawab pertanyaan soal dokumen, banyak kampus memasangkan mahasiswa internasional baru dengan teman belajar Tiongkok, dan di kebanyakan kampus ada mahasiswa dari negaramu. Bertanyalah sejak awal dengan bahasa Mandarin sederhana, jangan menebak. Merasa lelah atau rindu rumah di bulan pertama itu wajar; menjaga rutinitas makan, tidur, dan ibadah membantu.',
            },
            example: say(['不好意思', '，', '我', '不', '太', '明白', '，', '能', '再', '说', '一', '次', '吗', '？'], "Sorry, I don't quite understand. Could you say it again?", 'Maaf, saya kurang paham. Bisa diulang?'),
          },
        },
      ],
    },
    {
      id: 'study-arrive-week-l3',
      title: { en: 'Errands and friends', id: 'Urusan dan teman' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['里兹基', '，', '体检', '表', '带', '来', '了', '吗', '？'], 'Rizky, have you brought your health-check form?', 'Rizky, formulir cek kesehatan sudah dibawa?'),
          options: [
            {
              reply: say(['我', '的', '体检', '很', '好', '玩', '。'], 'My health check was fun.', 'Cek kesehatan saya seru.'),
              reaction: say(['好', '玩', '？', '我', '要', '的', '是', '体检', '表', '。'], 'Fun? What I need is the form.', 'Seru? Yang saya perlukan formulirnya.'),
            },
            { reply: say(['带', '来', '了', '，', '给', '您', '。', '居留证', '什么', '时候', '去', '办', '？'], 'Yes, here it is. When do we go for the residence permit?', 'Sudah, ini. Kapan kita mengurus izin tinggal?') },
            {
              reply: say(['我', '放', '在', '食堂', '了', '。'], 'I left it in the canteen.', 'Saya tinggalkan di kantin.'),
              reaction: say(['食堂', '？', '快', '去', '找', '一下', '，', '这', '个', '很', '重要', '！'], 'In the canteen? Go and find it quickly, it’s important!', 'Di kantin? Cepat cari, ini penting!'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Advisor,
          prompt: say(['下', '个', '星期', '二', '上午', '，', '我', '带', '大家', '一起', '去', '。', '别', '忘', '了', '带', '护照', '。'], "Next Tuesday morning, I'll take everyone together. Don't forget your passport.", 'Selasa pagi minggu depan, saya antar semua bersama. Jangan lupa paspor.'),
          options: [
            say(['我', '星期', '二', '下午', '有', '电脑', '课', '。'], 'I have computing on Tuesday afternoon.', 'Selasa siang saya ada kuliah komputer.'),
            say(['好', '的', '，', '星期', '二', '上午', '我', '带', '护照', '来', '。'], "OK, I'll bring my passport on Tuesday morning.", 'Baik, Selasa pagi saya bawa paspor.'),
            say(['护照', '是', '新', '的', '。'], 'My passport is new.', 'Paspor saya baru.'),
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['里兹基', '，', '下课', '以后', '我', '和', '努尔兰', '在', '清真', '食堂', '门口', '等', '你', '，', '一起', '吃', '晚饭', '。'],
            "Rizky, after class Nurlan and I will wait for you at the halal canteen entrance and have dinner together.",
            'Rizky, setelah kuliah aku dan Nurlan menunggumu di depan kantin halal, makan malam bareng.',
          ),
          question: { en: 'Where will they meet?', id: 'Mereka bertemu di mana?' },
          options: [
            { en: 'At the halal canteen entrance', id: 'Di depan kantin halal' },
            { en: 'At the library', id: 'Di perpustakaan' },
            { en: 'At the south gate', id: 'Di gerbang selatan' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Roommate,
          history: [],
          prompt: say(['第', '一', '个', '星期', '怎么样', '？', '习惯', '了', '吗', '？'], "How was your first week? Getting used to it?", 'Bagaimana minggu pertamamu? Sudah terbiasa?'),
          options: [
            {
              reply: say(['我', '习惯', '早上', '喝', '咖啡', '。'], "I'm used to drinking coffee in the morning.", 'Saya biasa minum kopi pagi-pagi.'),
              reaction: say(['我', '是', '问', '你', '在', '学校', '习惯', '不', '习惯', '。'], "I meant, are you getting used to the university?", 'Maksudku, kamu sudah terbiasa di kampus belum?'),
            },
            {
              reply: say(['不', '习惯', '，', '我', '明天', '回', '印度尼西亚', '。'], "No, I'm going back to Indonesia tomorrow.", 'Belum, besok saya pulang ke Indonesia.'),
              reaction: say(['别', '这么', '快', '放弃', '！', '第', '一', '个', '星期', '大家', '都', '很', '累', '。'], "Don't give up so fast! Everyone's tired in the first week.", 'Jangan cepat menyerah! Minggu pertama semua orang capek.'),
            },
            { reply: say(['有点儿', '累', '，', '可是', '很', '开心', '。', '事', '都', '办', '得', '差不多', '了', '。'], "A bit tired, but happy. I've done almost everything.", 'Agak capek, tapi senang. Urusannya hampir beres semua.') },
          ],
          answer: 2,
        },
        { kind: K.Speak, sentence: say(['请问', '，', '教学', '楼', '怎么', '走', '？'], 'Excuse me, how do I get to the teaching building?', 'Permisi, ke gedung kuliah lewat mana?') },
      ],
    },
    {
      id: 'study-arrive-week-l4',
      title: { en: 'Challenge: a call home', id: 'Tantangan: menelepon ke rumah' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: TODO,
          question: say(['周老师', '要', '什么', '？'], 'What does Ms Zhou need?', 'Bu Zhou perlu apa?'),
          answer: 3,
        },
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(['里兹基', '，', '我', '妈妈', '问', '你', '在', '杭州', '怎么样', '。'], 'Rizky, my mum is asking how you’re doing in Hangzhou.', 'Rizky, mamaku tanya kabarmu di Hangzhou.'),
          options: [
            { reply: say(['很', '好', '！', '学校', '很', '大', '，', '食堂', '有', '清真', '的', '饭', '，', '室友', '也', '很', '好', '。'], "Great! The campus is big, the canteen has halal food and my roommate is nice.", 'Baik! Kampusnya besar, kantin ada makanan halal, teman sekamar juga baik.') },
            {
              reply: say(['杭州', '在', '中国', '。'], 'Hangzhou is in China.', 'Hangzhou ada di Tiongkok.'),
              reaction: say(['我', '知道', '！', '她', '是', '问', '你', '过', '得', '好', '不', '好', '。'], "I know! She’s asking whether you’re doing well.", 'Aku tahu! Dia tanya kamu baik-baik saja atau tidak.'),
            },
            {
              reply: say(['你', '妈妈', '好', '吗', '？'], 'How is your mum?', 'Mamamu sehat?'),
              reaction: say(['她', '很', '好', '。', '你', '呢', '？', '她', '想', '知道', '你', '怎么样', '。'], "She's fine. And you? She wants to know how you are.", 'Dia baik. Kamu? Dia ingin tahu kabarmu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['各位', '同学', '，', '图书馆', '今天', '晚上', '十', '点', '关', '门', '，', '请', '带', '好', '学生', '证', '。'],
            'Attention students: the library closes at 10 pm today. Please have your student card with you.',
            'Perhatian mahasiswa: perpustakaan tutup jam 10 malam hari ini. Bawa kartu mahasiswa.',
          ),
          question: { en: 'What time does the library close today?', id: 'Perpustakaan tutup jam berapa hari ini?' },
          options: [
            { en: 'At 11 pm', id: 'Jam 23.00' },
            { en: 'At 9 pm', id: 'Jam 21.00' },
            { en: 'At 10 pm', id: 'Jam 22.00' },
          ],
          answer: 2,
        },
        {
          kind: K.Spot,
          material: CAMPUS,
          question: say(['办', '银行卡', '去', '哪儿', '？'], 'Where do you go to open a bank card?', 'Buat kartu bank ke mana?'),
          answer: 3,
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['一', '个', '月', '以后', '，', '你', '就', '是', '老', '同学', '了', '！'], "In a month you'll be an old hand!", 'Sebulan lagi kamu sudah jadi mahasiswa lama!'),
          options: [
            say(['我', '的', '行李箱', '很', '重', '。'], 'My suitcase is heavy.', 'Koper saya berat.'),
            say(['谢谢', '学姐', '，', '这', '个', '星期', '你', '帮', '了', '我', '很', '多', '！'], 'Thank you, you helped me a lot this week!', 'Terima kasih, Kak, minggu ini kamu banyak membantu saya!'),
            say(['我', '不', '老', '。'], "I'm not old.", 'Saya tidak tua.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['第', '一', '个', '星期', '有点儿', '累', '，', '可是', '很', '开心', '。'], 'The first week was a bit tiring, but I was happy.', 'Minggu pertama agak capek, tapi senang.'),
          distractors: ['门禁', '实名'],
        },
        { kind: K.Speak, sentence: say(['我', '在', '杭州', '很', '好', '，', '学校', '的', '事', '都', '办', '好', '了', '。'], "I'm doing well in Hangzhou, and everything at the university is sorted.", 'Saya baik di Hangzhou, urusan kampus sudah beres semua.') },
      ],
    },
  ],
};
