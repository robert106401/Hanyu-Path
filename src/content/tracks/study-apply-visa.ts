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

/** OFFER is Haichuan University's acceptance notice to Rizky (made up). */
const OFFER: Material = {
  kind: MaterialKind.Notice,
  title: say(['海川大学', '通知'], 'Haichuan University notice', 'Pemberitahuan Universitas Haichuan'),
  rows: [
    { words: say(['祝贺', '你', '通过', '了', '！'], "Congratulations, you've been accepted!", 'Selamat, kamu diterima!') },
    { words: say(['你', '的', '专业', '是', '电脑'], 'Your subject: computing', 'Jurusanmu: komputer') },
    { words: say(['九', '月', '一', '号', '以前', '到', '学校'], 'Arrive at the university by 1 September', 'Tiba di kampus sebelum 1 September'), side: '9/1' },
    { words: say(['请', '办', '学习', '签证'], 'Please apply for a study visa', 'Silakan urus visa pelajar'), side: 'X1' },
  ],
};

/** SIGN is the counter sign at a visa office: one counter per kind of visa, and pick-up. */
const SIGN: Material = {
  kind: MaterialKind.Directory,
  title: say(['签证'], 'Visas', 'Visa'),
  rows: [
    { words: say(['学习', '签证'], 'Study visas', 'Visa pelajar'), side: '1' },
    { words: say(['工作', '签证'], 'Work visas', 'Visa kerja'), side: '2' },
    { words: say(['旅游', '签证'], 'Tourist visas', 'Visa turis'), side: '3' },
    { words: say(['拿', '签证'], 'Collect your visa', 'Ambil visa'), side: '4' },
  ],
};

/**
 * STUDY_APPLY_VISA is station 1's challenge unit. Rizky and Ayu both receive Haichuan University's
 * acceptance notice, celebrate, and Rizky applies for his study visa at a visa office. It mixes the
 * whole station without hints and teaches no new words; 录取 is HSK 5, so the notice says 通过了.
 * All text is original and the university is made up.
 */
export const STUDY_APPLY_VISA: Unit = {
  id: 'study-apply-visa',
  level: 4,
  title: { en: 'Challenge: the offer and the visa', id: 'Tantangan: surat diterima dan visa' },
  scene: {
    en: 'Rizky and Ayu are accepted by Haichuan University, and Rizky applies for his study visa',
    id: 'Rizky dan Ayu diterima di Universitas Haichuan, dan Rizky mengurus visa pelajarnya',
  },
  goal: {
    en: 'I can read an acceptance notice and tell a visa office what visa I need and what I have brought.',
    id: 'Saya bisa membaca surat penerimaan dan memberi tahu kantor visa jenis visa yang saya perlukan dan dokumen yang saya bawa.',
  },
  emblem: '签',
  lessons: [
    {
      id: 'study-apply-visa-l1',
      title: { en: 'Good news', id: 'Kabar baik' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '签证', options: ['签证', '祝贺', '通知'] },
        { kind: K.Match, words: ['签证', '祝贺', '通知', '通过', '庆祝'] },
        { kind: K.Listen, word: '祝贺', options: ['祝贺', '庆祝', '通过'] },
        {
          kind: K.Build,
          sentence: say(['我', '要', '办', '学习', '签证', '。'], 'I need to apply for a study visa.', 'Saya perlu mengurus visa pelajar.'),
          distractors: ['旅游', '护照'],
        },
      ],
    },
    {
      id: 'study-apply-visa-l2',
      title: { en: 'The notice', id: 'Surat pemberitahuan' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            ['里兹基', '！', '我', '收到', '海川大学', '的', '通知', '了', '，', '我', '通过', '了', '！', '你', '呢', '？'],
            "Rizky! I've got Haichuan University's notice. I'm in! What about you?",
            'Rizky! Aku sudah terima pemberitahuan dari Universitas Haichuan. Aku diterima! Kamu bagaimana?',
          ),
          question: { en: "What is Ayu's news?", id: 'Apa kabar dari Ayu?' },
          options: [
            { en: 'She has been accepted by Haichuan University', id: 'Dia diterima di Universitas Haichuan' },
            { en: 'Her visa is ready', id: 'Visanya sudah jadi' },
            { en: 'She has to retake the test', id: 'Dia harus mengulang tes' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: OFFER,
          question: say(['几', '号', '以前', '要', '到', '学校', '？'], 'By what date must he arrive?', 'Sebelum tanggal berapa harus tiba?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: OFFER,
          question: say(['要', '办', '什么', '签证', '？'], 'What visa does he need?', 'Visa apa yang perlu diurus?'),
          answer: 3,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'The study visa', id: 'Visa pelajar' },
            body: {
              en: 'Degree students usually enter China on a study visa (X1 for programmes longer than six months). The university sends an admission letter and a visa form (often called JW201 or JW202), and you apply with your passport, photo and those papers, in Indonesia usually through the Chinese visa application service centre. Requirements and fees change, so follow the Chinese embassy\'s latest notice and your university\'s instructions. After arriving you turn the visa into a residence permit; station 2 covers that.',
              id: 'Mahasiswa gelar biasanya masuk Tiongkok dengan visa pelajar (X1 untuk program lebih dari enam bulan). Kampus mengirim surat penerimaan dan formulir visa (sering disebut JW201 atau JW202), lalu kamu mengajukan dengan paspor, foto, dan dokumen itu, di Indonesia biasanya lewat pusat layanan permohonan visa Tiongkok. Syarat dan biaya bisa berubah, jadi ikuti pengumuman terbaru Kedutaan Besar Tiongkok dan petunjuk kampusmu. Setelah tiba, visa diubah menjadi izin tinggal; itu dibahas di halte 2.',
            },
            example: say(['我', '要', '办', '学习', '签证', '。'], 'I need to apply for a study visa.', 'Saya perlu mengurus visa pelajar.'),
          },
        },
      ],
    },
    {
      id: 'study-apply-visa-l3',
      title: { en: 'At the visa office', id: 'Di kantor visa' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: SIGN,
          question: say(['办', '学习', '签证', '去', '几', '号', '？'], 'Which counter for a study visa?', 'Loket nomor berapa untuk visa pelajar?'),
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你', '好', '，', '你', '办', '什么', '签证', '？'], 'Hello, which visa are you applying for?', 'Halo, visa apa yang ingin diurus?'),
          options: [
            { reply: say(['我', '办', '学习', '签证', '，', '九', '月', '去', '中国', '留学', '。'], "A study visa. I'm going to study in China in September.", 'Visa pelajar. Saya akan kuliah di Tiongkok bulan September.') },
            {
              reply: say(['我', '办', '护照', '。'], "I'm getting a passport.", 'Saya mau buat paspor.'),
              reaction: say(['护照', '不', '在', '这儿', '办', '，', '这儿', '是', '办', '签证', '的', '。'], "Passports aren't done here. This is for visas.", 'Paspor tidak diurus di sini. Ini untuk visa.'),
            },
            {
              reply: say(['我', '去', '杭州', '旅游', '。'], "I'm going to Hangzhou on holiday.", 'Saya mau liburan ke Hangzhou.'),
              reaction: say(['旅游', '签证', '在', '三', '号', '。', '你', '不', '是', '学生', '吗', '？'], "Tourist visas are at counter 3. Aren't you a student?", 'Visa turis di loket 3. Bukannya kamu pelajar?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['材料', '都', '带', '了', '吗', '？'], 'Have you brought all your documents?', 'Dokumennya sudah dibawa semua?'),
          options: [
            { reply: say(['带', '了', '。', '这', '是', '护照', '和', '学校', '的', '通知', '。'], "Yes. Here's my passport and the university's notice.", 'Sudah. Ini paspor dan surat dari kampus.') },
            {
              reply: say(['我', '什么', '都', '没有', '带', '。'], "I didn't bring anything.", 'Saya tidak bawa apa-apa.'),
              reaction: say(['那', '你', '明天', '带', '好', '材料', '再', '来', '吧', '。'], 'Then come back tomorrow with your documents.', 'Kalau begitu besok datang lagi dengan dokumennya.'),
            },
            {
              reply: say(['我', '的', '照片', '合格', '了', '！'], 'My photo passed!', 'Foto saya lolos!'),
              reaction: say(['好', '的', '，', '可是', '我', '还', '要', '看', '你', '的', '护照', '和', '通知', '。'], 'Good, but I still need your passport and the notice.', 'Baik, tapi saya masih perlu paspor dan suratmu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Ayu,
          prompt: say(['我们', '都', '通过', '了', '！', '怎么', '庆祝', '？'], "We're both in! How shall we celebrate?", 'Kita berdua diterima! Rayakan bagaimana?'),
          options: [
            say(['今天', '晚上', '我们', '一起', '去', '吃', '饭', '吧', '！'], "Let's go out for dinner tonight!", 'Malam ini kita makan bareng, yuk!'),
            say(['我', '要', '办', '护照', '。'], 'I need to get a passport.', 'Aku mau buat paspor.'),
            say(['我', '不', '喜欢', '庆祝', '，', '你', '走', '吧', '。'], "I don't like celebrating. Go away.", 'Aku tidak suka merayakan. Pergi sana.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['我', '要', '办', '学习', '签证', '。'], 'I need to apply for a study visa.', 'Saya perlu mengurus visa pelajar.') },
      ],
    },
    {
      id: 'study-apply-visa-l4',
      title: { en: 'Challenge: ready to fly', id: 'Tantangan: siap terbang' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['办', '学习', '签证', '的', '同学', '，', '请', '带', '好', '护照', '和', '学校', '的', '通知', '。'],
            'Students applying for study visas, please have your passport and university notice ready.',
            'Pelajar yang mengurus visa pelajar, harap siapkan paspor dan surat dari kampus.',
          ),
          question: { en: 'What should students have ready?', id: 'Apa yang harus disiapkan pelajar?' },
          options: [
            { en: 'Passport and the university notice', id: 'Paspor dan surat dari kampus' },
            { en: 'Their test scores', id: 'Nilai tes mereka' },
            { en: 'A plane ticket', id: 'Tiket pesawat' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你', '的', '签证', '下', '个', '星期', '三', '来', '拿', '。'], 'Come and collect your visa next Wednesday.', 'Visamu bisa diambil Rabu depan.'),
          options: [
            { reply: say(['好', '的', '，', '要', '带', '什么', '？'], 'OK. What should I bring?', 'Baik, saya perlu bawa apa?') },
            {
              reply: say(['我', '今天', '就', '要', '。'], 'I want it today.', 'Saya mau hari ini.'),
              reaction: say(['今天', '不', '行', '，', '最', '快', '也', '要', '下', '个', '星期', '。'], "Not today. Next week is the soonest.", 'Hari ini tidak bisa, paling cepat minggu depan.'),
            },
            {
              reply: say(['下', '个', '星期', '我', '在', '杭州', '。'], "Next week I'll be in Hangzhou.", 'Minggu depan saya di Hangzhou.'),
              reaction: say(['你', '还', '没有', '签证', '，', '怎么', '去', '杭州', '？'], "You haven't got a visa yet. How will you get to Hangzhou?", 'Kamu belum punya visa, bagaimana bisa ke Hangzhou?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: SIGN,
          question: say(['拿', '签证', '去', '几', '号', '？'], 'Which counter to collect the visa?', 'Loket nomor berapa untuk ambil visa?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: OFFER,
          question: say(['里兹基', '的', '专业', '是', '什么', '？'], "What is Rizky's subject?", 'Apa jurusan Rizky?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Advisor,
          audio: say(
            ['里兹基', '，', '祝贺', '你', '！', '九', '月', '一', '号', '以前', '到', '学校', '，', '我们', '杭州', '见', '！'],
            'Rizky, congratulations! Arrive at the university by 1 September. See you in Hangzhou!',
            'Rizky, selamat! Tiba di kampus sebelum 1 September. Sampai jumpa di Hangzhou!',
          ),
          question: { en: 'What does Ms Zhou tell Rizky?', id: 'Apa kata Bu Zhou kepada Rizky?' },
          options: [
            { en: 'Arrive by 1 September; see you in Hangzhou', id: 'Tiba sebelum 1 September; sampai jumpa di Hangzhou' },
            { en: 'Send his documents again', id: 'Kirim dokumennya lagi' },
            { en: 'The interview is on 1 September', id: 'Wawancaranya tanggal 1 September' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['祝贺', '你', '通过', '了', '！'], "Congratulations, you're in!", 'Selamat, kamu diterima!'),
          distractors: ['签证', '庆祝'],
        },
        { kind: K.Speak, sentence: say(['九', '月', '一', '号', '以前', '到', '学校', '。'], 'Arrive at the university by 1 September.', 'Tiba di kampus sebelum 1 September.') },
      ],
    },
  ],
};
