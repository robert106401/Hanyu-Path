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

/** PERMIT is the international college's notice about the health check and residence permit (made-up university's own arrangements). */
const PERMIT: Material = {
  kind: MaterialKind.Notice,
  title: say(['体检', '和', '居留证'], 'Health check and residence permit', 'Cek kesehatan dan izin tinggal'),
  rows: [
    { words: say(['入学', '以后', '三', '十', '天', '以内', '办', '好'], 'Done within 30 days of enrolling', 'Selesai dalam 30 hari setelah daftar ulang'), side: '30' },
    { words: say(['先', '体检', '，', '再', '办', '居留证'], 'Health check first, then the residence permit', 'Cek kesehatan dulu, lalu izin tinggal') },
    { words: say(['体检', '那', '天', '要', '空腹'], 'Do not eat before the health check', 'Jangan makan sebelum cek kesehatan'), side: '8:00' },
    { words: say(['带', '护照', '，', '照片', '和', '学生', '证'], 'Bring your passport, photos and student card', 'Bawa paspor, foto, dan kartu mahasiswa') },
  ],
};

/** CHECKUP is the sign at the health-check centre listing its rooms in order. */
const CHECKUP: Material = {
  kind: MaterialKind.Directory,
  title: say(['体检'], 'Health check', 'Cek kesehatan'),
  rows: [
    { words: say(['身高', '和', '体重'], 'Height and weight', 'Tinggi dan berat badan'), side: '101' },
    { words: say(['验血'], 'Blood test', 'Tes darah'), side: '102' },
    { words: say(['看', '眼睛'], 'Eye test', 'Tes mata'), side: '201' },
    { words: say(['交', '表格'], 'Hand in the form', 'Serahkan formulir'), side: '202' },
  ],
};

/**
 * STUDY_ARRIVE_PERMIT is station 2, unit 4 of the study line. Ms Zhou reminds the new students that a
 * study visa is only the start: within thirty days they need a health check and a residence permit.
 * Rizky asks what to bring, goes without breakfast to the health-check centre, and follows the rooms
 * from height and weight to the blood test. 许可 is HSK 6, so the course says 居留证, the everyday
 * name students use. Scene words: 居留证, 验血, 空腹. Procedures are general and the culture card says
 * to follow the university's and the authorities' latest notice. All text is original.
 */
export const STUDY_ARRIVE_PERMIT: Unit = {
  id: 'study-arrive-permit',
  level: 4,
  title: { en: 'Health check and residence permit', id: 'Cek kesehatan dan izin tinggal' },
  scene: {
    en: 'Rizky reads the notice, asks Ms Zhou what to bring and goes through the health check',
    id: 'Rizky membaca pengumuman, bertanya kepada Bu Zhou apa yang dibawa, dan menjalani cek kesehatan',
  },
  goal: {
    en: 'I can follow a notice about the health check and residence permit, ask what to bring and get through a health check in Chinese.',
    id: 'Saya bisa memahami pengumuman cek kesehatan dan izin tinggal, bertanya apa yang dibawa, dan menjalani cek kesehatan dalam bahasa Mandarin.',
  },
  emblem: '居',
  lessons: [
    {
      id: 'study-arrive-permit-l1',
      title: { en: 'Thirty days', id: 'Tiga puluh hari' },
      teaches: ['居留证', '验血', '空腹'],
      exercises: [
        {
          kind: K.NewWord,
          word: '居留证',
          example: say(['留学生', '入学', '以后', '要', '办', '居留证', '。'], 'International students need a residence permit after they enrol.', 'Mahasiswa internasional harus mengurus izin tinggal setelah daftar ulang.'),
        },
        {
          kind: K.NewWord,
          word: '验血',
          example: say(['体检', '的', '时候', '要', '验血', '。'], 'The health check includes a blood test.', 'Saat cek kesehatan ada tes darah.'),
        },
        {
          kind: K.NewWord,
          word: '空腹',
          example: say(['明天', '要', '空腹', '，', '早上', '别', '吃', '早饭', '。'], "Tomorrow you need an empty stomach, so don't eat breakfast.", 'Besok harus perut kosong, jangan sarapan.'),
        },
        {
          kind: K.NewWord,
          word: '体检',
          example: say(['先', '体检', '，', '再', '办', '居留证', '。'], 'Health check first, then the residence permit.', 'Cek kesehatan dulu, lalu izin tinggal.'),
        },
        { kind: K.Match, words: ['居留证', '验血', '空腹', '体检', '签证'] },
        { kind: K.ChooseMeaning, word: '居留证', options: ['居留证', '签证', '护照'] },
        { kind: K.Listen, word: '空腹', options: ['空腹', '空调', '体检'] },
        {
          kind: K.Build,
          sentence: say(['入学', '以后', '三', '十', '天', '以内', '要', '办', '好', '居留证', '。'], 'You must get your residence permit within thirty days of enrolling.', 'Izin tinggal harus selesai dalam tiga puluh hari setelah daftar ulang.'),
          distractors: ['验血', '空腹'],
        },
      ],
    },
    {
      id: 'study-arrive-permit-l2',
      title: { en: 'Read the notice', id: 'Membaca pengumuman' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: PERMIT,
          question: say(['先', '做', '什么', '，', '再', '做', '什么', '？'], 'What comes first, and what next?', 'Apa yang dilakukan dulu, lalu apa?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: PERMIT,
          question: say(['体检', '那', '天', '早上', '能', '吃', '早饭', '吗', '？', '看', '哪儿', '？'], 'Can you eat breakfast on the morning of the health check? Where does it say?', 'Bolehkah sarapan pada pagi cek kesehatan? Lihat di mana?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Advisor,
          audio: say(
            ['新', '同学', '们', '，', '星期', '四', '早上', '七', '点', '半', '在', '国际', '学院', '门口', '坐', '车', '去', '体检', '，', '别', '迟到', '。'],
            'New students, on Thursday at 7:30 am the bus to the health check leaves from the international college entrance. Don’t be late.',
            'Mahasiswa baru, Kamis jam 7.30 pagi bus ke cek kesehatan berangkat dari depan fakultas internasional. Jangan terlambat.',
          ),
          question: { en: 'When and where does the bus to the health check leave?', id: 'Kapan dan dari mana bus ke cek kesehatan berangkat?' },
          options: [
            { en: 'Thursday 7:30 am, at the international college entrance', id: 'Kamis jam 7.30 pagi, di depan fakultas internasional' },
            { en: 'Tuesday 7:30 am, at the south gate', id: 'Selasa jam 7.30 pagi, di gerbang selatan' },
            { en: 'Thursday 10 am, at the residence', id: 'Kamis jam 10 pagi, di asrama' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'From study visa to residence permit', id: 'Dari visa pelajar ke izin tinggal' },
            body: {
              en: 'Degree students usually enter China on a study visa that is valid for a short time. Within a set period after arriving (often 30 days) you apply for a residence permit, which is placed in your passport and covers your whole year or more of study. Many cities ask for a health check first, done at a designated centre unless your home-country report is accepted. The international office normally explains the steps and sometimes takes students together. Keep your passport with you and do not miss the deadline. Rules change, so always follow the latest notice from your university and the local authorities.',
              id: 'Mahasiswa S1 biasanya masuk Tiongkok dengan visa pelajar yang berlaku singkat. Dalam jangka waktu tertentu setelah tiba (sering 30 hari) kamu mengajukan izin tinggal, yang ditempel di paspor dan berlaku setahun atau lebih. Banyak kota meminta cek kesehatan dulu di pusat yang ditunjuk, kecuali laporan dari negaramu diterima. Kantor internasional biasanya menjelaskan langkahnya dan kadang mengantar mahasiswa bersama-sama. Simpan paspormu dan jangan melewati batas waktu. Aturan bisa berubah, jadi selalu ikuti pengumuman terbaru dari kampus dan otoritas setempat.',
            },
            example: say(['请问', '，', '办', '居留证', '要', '带', '什么', '？'], 'Excuse me, what do I need to bring for the residence permit?', 'Permisi, untuk izin tinggal perlu membawa apa?'),
          },
        },
      ],
    },
    {
      id: 'study-arrive-permit-l3',
      title: { en: 'Ask Ms Zhou', id: 'Bertanya kepada Bu Zhou' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['里兹基', '，', '你', '看', '了', '体检', '的', '通知', '吗', '？'], 'Rizky, have you read the notice about the health check?', 'Rizky, sudah baca pengumuman cek kesehatan?'),
          options: [
            {
              reply: say(['看', '了', '，', '我', '不', '想', '体检', '。'], "Yes, but I don't want a health check.", 'Sudah, tapi saya tidak mau cek kesehatan.'),
              reaction: say(['不', '体检', '就', '办', '不', '了', '居留证', '，', '这', '个', '一定', '要', '做', '。'], "Without the health check you can't get the residence permit. You have to do it.", 'Tanpa cek kesehatan izin tinggal tidak bisa diurus. Ini wajib.'),
            },
            { reply: say(['看', '了', '。', '周老师', '，', '体检', '要', '带', '什么', '？'], 'Yes. Ms Zhou, what should I bring to the health check?', 'Sudah. Bu Zhou, cek kesehatan bawa apa?') },
            {
              reply: say(['我', '的', '签证', '很', '好', '。'], 'My visa is fine.', 'Visa saya baik-baik saja.'),
              reaction: say(['签证', '没有', '问题', '，', '可是', '你', '还', '要', '办', '居留证', '。'], "The visa's fine, but you still need a residence permit.", 'Visanya tidak masalah, tapi kamu masih harus mengurus izin tinggal.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Advisor,
          prompt: say(['带', '护照', '和', '两', '张', '照片', '。', '对', '了', '，', '那', '天', '早上', '要', '空腹', '。'], 'Bring your passport and two photos. Oh, and come on an empty stomach that morning.', 'Bawa paspor dan dua foto. Oh ya, pagi itu harus perut kosong.'),
          options: [
            say(['好', '的', '，', '那', '我', '早上', '可以', '喝', '水', '吗', '？'], 'OK. Can I drink water in the morning?', 'Baik. Pagi itu boleh minum air?'),
            say(['我', '早上', '想', '吃', '牛肉', '面', '。'], 'I want beef noodles in the morning.', 'Pagi saya mau makan mi daging sapi.'),
            say(['照片', '在', '护照', '上', '。'], "The photo's in the passport.", 'Fotonya di paspor.'),
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['可以', '喝', '一点儿', '水', '。', '你', '还', '有', '别', '的', '问题', '吗', '？'], 'You can drink a little water. Any other questions?', 'Boleh minum sedikit air. Ada pertanyaan lain?'),
          options: [
            {
              reply: say(['没有', '了', '，', '我', '明天', '去', '。'], "No, I'll go tomorrow.", 'Tidak ada, saya pergi besok.'),
              reaction: say(['不', '是', '明天', '，', '是', '星期', '四', '，', '大家', '一起', '坐', '车', '去', '。'], "Not tomorrow, it's Thursday. Everyone goes together by bus.", 'Bukan besok, hari Kamis, semua naik bus bersama.'),
            },
            { reply: say(['居留证', '办', '好', '要', '多', '长', '时间', '？'], 'How long does the residence permit take?', 'Izin tinggal selesai berapa lama?') },
            {
              reply: say(['我', '怕', '验血', '，', '可以', '不', '去', '吗', '？'], "I'm scared of blood tests. Can I skip it?", 'Saya takut tes darah, boleh tidak ikut?'),
              reaction: say(['别', '担心', '，', '很', '快', '的', '。', '不', '去', '可', '不', '行', '。'], "Don't worry, it's quick. But you can't skip it.", 'Jangan khawatir, cepat kok. Tapi tidak boleh tidak ikut.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Advisor,
          audio: say(
            ['体检', '的', '结果', '一', '个', '星期', '左右', '出来', '，', '然后', '我', '带', '大家', '去', '办', '居留证', '。'],
            "The health check results come out in about a week, then I'll take everyone to apply for the residence permit.",
            'Hasil cek kesehatan keluar sekitar seminggu, lalu saya antar semua untuk mengurus izin tinggal.',
          ),
          question: { en: 'When do the results come out?', id: 'Kapan hasilnya keluar?' },
          options: [
            { en: 'The same day', id: 'Hari itu juga' },
            { en: 'In about a month', id: 'Sekitar sebulan' },
            { en: 'In about a week', id: 'Sekitar seminggu' },
          ],
          answer: 2,
        },
        { kind: K.Speak, sentence: say(['周老师', '，', '办', '居留证', '要', '带', '护照', '和', '照片', '吗', '？'], 'Ms Zhou, do I need my passport and photos for the residence permit?', 'Bu Zhou, untuk izin tinggal perlu paspor dan foto?') },
      ],
    },
    {
      id: 'study-arrive-permit-l4',
      title: { en: 'Challenge: health-check morning', id: 'Tantangan: pagi cek kesehatan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Roommate,
          history: [],
          prompt: say(['早', '！', '我', '去', '食堂', '吃', '早饭', '，', '你', '一起', '去', '吗', '？'], "Morning! I'm going to the canteen for breakfast. Coming?", 'Pagi! Aku mau sarapan di kantin, ikut?'),
          options: [
            { reply: say(['不', '去', '了', '，', '今天', '体检', '要', '空腹', '，', '回来', '再', '吃', '。'], "No, today's health check needs an empty stomach. I'll eat when I'm back.", 'Tidak, hari ini cek kesehatan harus perut kosong. Nanti makan setelah pulang.') },
            {
              reply: say(['好', '啊', '，', '我', '要', '两', '个', '鸡蛋', '。'], "Sure, I'll have two eggs.", 'Ayo, aku mau dua telur.'),
              reaction: say(['你', '今天', '不', '是', '要', '验血', '吗', '？', '不', '能', '吃', '吧', '？'], "Don't you have a blood test today? You can't eat, can you?", 'Bukannya hari ini kamu tes darah? Tidak boleh makan, kan?'),
            },
            {
              reply: say(['我', '还', '想', '睡觉', '。'], 'I want to sleep a bit more.', 'Aku masih mau tidur.'),
              reaction: say(['七', '点', '半', '的', '车', '，', '你', '还', '睡', '？'], "The bus is at seven thirty and you're still sleeping?", 'Busnya jam setengah delapan, kamu masih mau tidur?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: CHECKUP,
          question: say(['验血', '在', '哪个', '房间', '？'], 'Which room is the blood test in?', 'Tes darah di ruang mana?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['请', '大家', '先', '去', '一', '零', '一', '量', '身高', '和', '体重', '，', '然后', '去', '一', '零', '二', '验血', '。'],
            'Please go to room 101 for height and weight first, then to room 102 for the blood test.',
            'Silakan ke ruang 101 untuk tinggi dan berat badan dulu, lalu ke ruang 102 untuk tes darah.',
          ),
          question: { en: 'Where do the students go first?', id: 'Mahasiswa ke mana dulu?' },
          options: [
            { en: 'Room 102, blood test', id: 'Ruang 102, tes darah' },
            { en: 'Room 101, height and weight', id: 'Ruang 101, tinggi dan berat badan' },
            { en: 'Room 202, hand in the form', id: 'Ruang 202, serahkan formulir' },
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['你', '今天', '早上', '吃', '东西', '了', '吗', '？'], 'Did you eat anything this morning?', 'Tadi pagi sudah makan sesuatu?'),
          options: [
            say(['我', '是', '学生', '。'], "I'm a student.", 'Saya mahasiswa.'),
            say(['没有', '，', '只', '喝', '了', '一点儿', '水', '。'], 'No, I only had a little water.', 'Belum, hanya minum sedikit air.'),
            say(['我', '的', '体重', '很', '正常', '。'], 'My weight is normal.', 'Berat badan saya normal.'),
          ],
          answer: 1,
        },
        {
          kind: K.Spot,
          material: CHECKUP,
          question: say(['最后', '去', '哪儿', '？'], 'Where do you go last?', 'Terakhir ke mana?'),
          answer: 3,
        },
        {
          kind: K.Build,
          sentence: say(['体检', '那', '天', '早上', '要', '空腹', '去', '验血', '。'], 'On the health-check morning you go for the blood test on an empty stomach.', 'Pagi cek kesehatan, tes darah dengan perut kosong.'),
          distractors: ['居留证', '签证'],
        },
        { kind: K.Speak, sentence: say(['请问', '，', '验血', '在', '哪个', '房间', '？'], 'Excuse me, which room is the blood test in?', 'Permisi, tes darah di ruang mana?') },
      ],
    },
  ],
};
