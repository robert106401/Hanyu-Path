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

/** STEPS is the enrolment-day notice on the international college's door (made up for the course). */
const STEPS: Material = {
  kind: MaterialKind.Notice,
  title: say(['办理', '入学'], 'Enrolment', 'Daftar ulang'),
  rows: [
    { words: say(['交', '护照', '和', '材料'], 'Hand in your passport and documents', 'Serahkan paspor dan dokumen'), side: '1' },
    { words: say(['交', '学费'], 'Pay the tuition fee', 'Bayar uang kuliah'), side: '2' },
    { words: say(['拿', '学生', '证'], 'Collect your student card', 'Ambil kartu mahasiswa'), side: '3' },
    { words: say(['打开', '学校', '邮箱'], 'Open your university email', 'Aktifkan email kampus'), side: '4' },
  ],
};

/** MAILBOX is the card Ms Zhou hands over with the student's university email details. */
const MAILBOX: Material = {
  kind: MaterialKind.Screen,
  title: say(['学校', '邮箱'], 'University email', 'Email kampus'),
  rows: [
    { words: say(['邮箱', '地址'], 'Email address', 'Alamat email'), side: '2026017@hcu' },
    { words: say(['密码', '是', '你', '的', '生日'], 'The password is your date of birth', 'Kata sandinya tanggal lahirmu'), side: '••••••••' },
    { words: say(['第', '一', '次', '打开', '要', '改', '密码'], 'Change the password the first time you log in', 'Ganti kata sandi saat pertama kali masuk') },
  ],
};

/**
 * STUDY_ARRIVE_ENROL is station 2, unit 2 of the study line. On his first morning Rizky queues at the
 * international college with Ayu, hands in his documents to Ms Zhou, pays the tuition fee, collects his
 * student card and opens his university email. It teaches no new words: 办理, 入学, 学费, 证 and 密码 are
 * HSK 3–4 words, and 学生证 is written 学生 + 证. All text is original.
 */
export const STUDY_ARRIVE_ENROL: Unit = {
  id: 'study-arrive-enrol',
  level: 4,
  title: { en: 'Enrol at the university', id: 'Daftar ulang di kampus' },
  scene: {
    en: 'Rizky queues at the international college, hands in his documents, pays and gets his student card',
    id: 'Rizky antre di fakultas internasional, menyerahkan dokumen, membayar dan mendapat kartu mahasiswa',
  },
  goal: {
    en: 'I can follow enrolment steps at a Chinese university, answer questions about my documents and sort out fees, my student card and email.',
    id: 'Saya bisa mengikuti langkah daftar ulang di kampus Tiongkok, menjawab pertanyaan soal dokumen, dan mengurus biaya, kartu mahasiswa, serta email.',
  },
  emblem: '证',
  lessons: [
    {
      id: 'study-arrive-enrol-l1',
      title: { en: 'Enrolment day', id: 'Hari daftar ulang' },
      teaches: [],
      exercises: [
        {
          kind: K.NewWord,
          word: '办理',
          example: say(['今天', '我们', '去', '国际', '学院', '办理', '入学', '。'], "Today we're going to the international college to enrol.", 'Hari ini kami ke fakultas internasional untuk daftar ulang.'),
        },
        {
          kind: K.NewWord,
          word: '学费',
          example: say(['学费', '可以', '扫码', '支付', '。'], 'You can pay the tuition fee by scanning a code.', 'Uang kuliah bisa dibayar dengan pindai kode.'),
        },
        {
          kind: K.NewWord,
          word: '证',
          example: say(['这', '是', '我', '的', '学生', '证', '。'], 'This is my student card.', 'Ini kartu mahasiswa saya.'),
        },
        {
          kind: K.NewWord,
          word: '密码',
          example: say(['邮箱', '的', '密码', '是', '我', '的', '生日', '。'], 'The email password is my date of birth.', 'Kata sandi email adalah tanggal lahir saya.'),
        },
        { kind: K.Match, words: ['办理', '入学', '学费', '密码', '材料'] },
        { kind: K.ChooseMeaning, word: '学费', options: ['学费', '学期', '学院'] },
        { kind: K.Listen, word: '密码', options: ['密码', '号码', '邮箱'] },
        {
          kind: K.Build,
          sentence: say(['我', '先', '交', '材料', '，', '然后', '交', '学费', '。'], 'First I hand in my documents, then I pay the fee.', 'Saya serahkan dokumen dulu, lalu bayar uang kuliah.'),
          distractors: ['密码', '邮箱'],
        },
      ],
    },
    {
      id: 'study-arrive-enrol-l2',
      title: { en: 'Read the steps', id: 'Membaca langkah-langkah' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: STEPS,
          question: say(['在', '哪', '一', '步', '拿', '学生', '证', '？'], 'At which step do you collect your student card?', 'Di langkah mana kartu mahasiswa diambil?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: STEPS,
          question: say(['第', '一', '步', '要', '做', '什么', '？'], 'What do you do first?', 'Apa yang dilakukan pertama?'),
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['各位', '同学', '，', '办理', '入学', '请', '先', '排队', '拿', '号', '，', '请', '带', '好', '护照', '和', '两', '张', '照片', '。'],
            'Attention students: to enrol, please queue for a number first, and bring your passport and two photos.',
            'Perhatian mahasiswa: untuk daftar ulang, antre ambil nomor dulu, dan bawa paspor serta dua foto.',
          ),
          question: { en: 'What should students bring?', id: 'Apa yang harus dibawa mahasiswa?' },
          options: [
            { en: 'A bank card and the fee in cash', id: 'Kartu bank dan uang tunai' },
            { en: 'Their passport and two photos', id: 'Paspor dan dua foto' },
            { en: 'Their student card', id: 'Kartu mahasiswa' },
          ],
          answer: 1,
        },
        {
          kind: K.Spot,
          material: MAILBOX,
          question: say(['邮箱', '的', '密码', '是', '什么', '？'], "What's the email password?", 'Apa kata sandi emailnya?'),
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Enrolment for degree students', id: 'Daftar ulang mahasiswa S1' },
            body: {
              en: 'On enrolment day you usually bring your passport (with the study visa), the admission notice, the visa form the university sent you, passport photos, and the originals of documents you uploaded when you applied. You hand them in, pay the tuition fee (and often the residence fee), and get a student card that also works as your campus card. Your university email or online account is how teachers and the international office will reach you, so open it on the first day. What to bring differs by university: follow its own notice.',
              id: 'Saat daftar ulang biasanya kamu membawa paspor (dengan visa pelajar), surat penerimaan, formulir visa dari kampus, pasfoto, dan dokumen asli yang dulu diunggah saat mendaftar. Kamu menyerahkannya, membayar uang kuliah (sering juga biaya asrama), dan menerima kartu mahasiswa yang juga berfungsi sebagai kartu kampus. Email atau akun kampus adalah cara dosen dan kantor internasional menghubungimu, jadi aktifkan di hari pertama. Barang yang harus dibawa berbeda di tiap kampus: ikuti pengumuman kampusmu.',
            },
            example: say(['请问', '，', '办理', '入学', '要', '带', '什么', '材料', '？'], 'Excuse me, which documents do I need to enrol?', 'Permisi, dokumen apa yang perlu dibawa untuk daftar ulang?'),
          },
        },
      ],
    },
    {
      id: 'study-arrive-enrol-l3',
      title: { en: 'Hand in your documents', id: 'Menyerahkan dokumen' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Ayu,
          history: [],
          prompt: say(['里兹基', '，', '这么', '多', '人', '！', '我们', '要', '排队', '吗', '？'], "Rizky, so many people! Do we need to queue?", 'Rizky, banyak sekali orang! Kita harus antre?'),
          options: [
            {
              reply: say(['不', '用', '，', '我们', '去', '图书馆', '吧', '。'], "No, let's go to the library.", 'Tidak usah, ke perpustakaan saja.'),
              reaction: say(['可是', '今天', '一定', '要', '办理', '入学', '啊', '！'], 'But we have to enrol today!', 'Tapi hari ini kita harus daftar ulang!'),
            },
            { reply: say(['要', '，', '我们', '先', '去', '拿', '号', '吧', '。'], "Yes. Let's get a number first.", 'Iya, ambil nomor dulu yuk.') },
            {
              reply: say(['我', '已经', '交', '了', '学费', '。'], "I've already paid the fee.", 'Saya sudah bayar uang kuliah.'),
              reaction: say(['真', '的', '？', '第', '一', '步', '是', '交', '材料', '啊', '。'], 'Really? The first step is handing in documents.', 'Masa? Langkah pertama kan menyerahkan dokumen.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['里兹基', '，', '欢迎', '！', '护照', '和', '照片', '都', '带', '了', '吗', '？'], 'Welcome, Rizky! Have you brought your passport and photos?', 'Selamat datang, Rizky! Paspor dan fotonya sudah dibawa?'),
          options: [
            { reply: say(['带', '了', '。', '这', '是', '护照', '、', '照片', '和', '学校', '的', '通知', '。'], "Yes. Here are my passport, photos and the university's notice.", 'Sudah. Ini paspor, foto, dan surat dari kampus.') },
            {
              reply: say(['周老师', '好', '，', '我', '很', '好', '。'], "Hello Ms Zhou, I'm fine.", 'Halo Bu Zhou, saya baik.'),
              reaction: say(['好', '。', '那', '你', '的', '护照', '和', '照片', '呢', '？'], 'Good. And your passport and photos?', 'Baik. Lalu paspor dan fotomu?'),
            },
            {
              reply: say(['照片', '在', '我', '的', '手机', '里', '。'], 'The photos are on my phone.', 'Fotonya ada di ponsel saya.'),
              reaction: say(['手机', '里', '的', '不', '行', '，', '要', '两', '张', '打印', '的', '。'], 'Ones on your phone won’t do. I need two printed ones.', 'Yang di ponsel tidak bisa, perlu dua lembar yang dicetak.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Advisor,
          prompt: say(['好', '的', '。', '请', '在', '这', '张', '表', '上', '填写', '你', '的', '手机', '号码', '。'], 'Good. Please write your mobile number on this form.', 'Baik. Tolong tulis nomor ponselmu di formulir ini.'),
          options: [
            say(['我', '的', '生日', '是', '五', '月', '三', '号', '。'], 'My birthday is 3 May.', 'Ulang tahun saya 3 Mei.'),
            say(['我', '今天', '还', '没有', '中国', '的', '手机', '号码', '，', '可以', '明天', '给', '您', '吗', '？'], "I don't have a Chinese number yet. Can I give it to you tomorrow?", 'Saya belum punya nomor Tiongkok. Boleh saya berikan besok?'),
            say(['这', '张', '表', '很', '好', '看', '。'], 'This form looks nice.', 'Formulir ini bagus.'),
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['同学', '，', '你', '的', '学费', '是', '一', '万', '八', '千', '元', '。'], 'Your tuition fee is 18,000 yuan.', 'Uang kuliahmu 18.000 yuan.'),
          options: [
            {
              reply: say(['太', '贵', '了', '，', '便宜', '一点儿', '吧', '！'], "That's too expensive, give me a discount!", 'Mahal sekali, kurangi sedikit dong!'),
              reaction: say(['这', '不', '是', '买', '东西', '，', '学费', '是', '学校', '定', '的', '。'], "This isn't shopping. The university sets the fee.", 'Ini bukan belanja. Uang kuliah ditetapkan kampus.'),
            },
            {
              reply: say(['我', '没有', '钱', '。'], "I don't have any money.", 'Saya tidak punya uang.'),
              reaction: say(['没有', '钱', '？', '你', '有', '奖学金', '吗', '？', '你', '可以', '问', '一下', '周老师', '。'], 'No money? Do you have a scholarship? You can ask Ms Zhou.', 'Tidak punya uang? Kamu dapat beasiswa? Coba tanya Bu Zhou.'),
            },
            { reply: say(['好', '的', '。', '可以', '用', '银行卡', '吗', '？'], 'OK. Can I pay by bank card?', 'Baik. Bisa pakai kartu bank?') },
          ],
          answer: 2,
        },
        { kind: K.Speak, sentence: say(['您', '好', '，', '我', '来', '办理', '入学', '，', '这', '是', '我', '的', '护照', '。'], "Hello, I'm here to enrol. This is my passport.", 'Halo, saya mau daftar ulang. Ini paspor saya.') },
      ],
    },
    {
      id: 'study-arrive-enrol-l4',
      title: { en: 'Challenge: card and email', id: 'Tantangan: kartu dan email' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['这', '是', '你', '的', '学生', '证', '，', '吃', '饭', '，', '去', '图书馆', '都', '要', '用', '。'], "Here's your student card. You'll need it for meals and for the library.", 'Ini kartu mahasiswamu. Dipakai untuk makan dan ke perpustakaan.'),
          options: [
            {
              reply: say(['不', '用', '了', '，', '我', '有', '护照', '。'], 'No need, I have my passport.', 'Tidak perlu, saya punya paspor.'),
              reaction: say(['食堂', '和', '图书馆', '不', '看', '护照', '，', '要', '用', '学生', '证', '。'], "The canteen and library don't take passports. You need the student card.", 'Kantin dan perpustakaan tidak pakai paspor, harus kartu mahasiswa.'),
            },
            { reply: say(['谢谢', '周老师', '！', '如果', '丢', '了', '怎么', '办', '？'], 'Thank you, Ms Zhou! What if I lose it?', 'Terima kasih, Bu Zhou! Kalau hilang bagaimana?') },
            {
              reply: say(['我', '可以', '要', '两', '张', '吗', '？'], 'Can I have two?', 'Boleh minta dua?'),
              reaction: say(['一', '个', '人', '只_zhi', '有', '一', '张', '，', '别', '丢', '了', '。'], "It's one per person. Don't lose it.", 'Satu orang hanya satu kartu, jangan sampai hilang.'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Advisor,
          audio: say(
            ['新', '同学', '们', '，', '学校', '的', '通知', '都', '会', '发', '到', '学校', '邮箱', '，', '请', '今天', '打开', '邮箱', '，', '改', '一下', '密码', '。'],
            "New students, all university notices go to your university email. Please open it today and change the password.",
            'Mahasiswa baru, semua pengumuman kampus dikirim ke email kampus. Tolong aktifkan hari ini dan ganti kata sandinya.',
          ),
          question: { en: 'What does Ms Zhou ask the students to do today?', id: 'Bu Zhou meminta mahasiswa melakukan apa hari ini?' },
          options: [
            { en: 'Pay the tuition fee', id: 'Membayar uang kuliah' },
            { en: 'Bring two more photos', id: 'Membawa dua foto lagi' },
            { en: 'Open their university email and change the password', id: 'Mengaktifkan email kampus dan mengganti kata sandi' },
          ],
          answer: 2,
        },
        {
          kind: K.Spot,
          material: MAILBOX,
          question: say(['第', '一', '次', '打开', '邮箱', '要', '做', '什么', '？'], 'What do you have to do the first time you open the email?', 'Apa yang harus dilakukan saat pertama membuka email?'),
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Ayu,
          prompt: say(['你', '都', '办', '完', '了', '吗', '？'], 'Have you finished everything?', 'Sudah selesai semua?'),
          options: [
            say(['我', '的', '室友', '叫', '努尔兰', '。'], 'My roommate is called Nurlan.', 'Teman sekamar saya namanya Nurlan.'),
            say(['我', '还', '没有', '来', '学校', '。'], "I haven't come to the university yet.", 'Saya belum datang ke kampus.'),
            say(['办', '完', '了', '！', '学生', '证', '拿', '到', '了', '，', '学费', '也', '交', '了', '。'], "All done! I've got my student card and paid the fee.", 'Sudah! Kartu mahasiswa sudah dapat, uang kuliah juga sudah dibayar.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['学校', '的', '通知', '都', '会', '发', '到', '邮箱', '。'], 'All university notices go to your email.', 'Semua pengumuman kampus dikirim ke email.'),
          distractors: ['学费', '照片'],
        },
        { kind: K.Speak, sentence: say(['请问', '，', '学费', '可以', '用', '银行卡', '交', '吗', '？'], 'Excuse me, can I pay the tuition fee by bank card?', 'Permisi, uang kuliah bisa dibayar pakai kartu bank?') },
      ],
    },
  ],
};
