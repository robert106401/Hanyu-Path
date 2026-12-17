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

/**
 * NOTICE is the pre-test email for an at-home online entrance test. It shows the kind of rules
 * such tests set; it is not the official CSCA notice, whose rules learners must check themselves.
 */
const NOTICE: Material = {
  kind: MaterialKind.Screen,
  title: say(['考试', '通知'], 'Test notice', 'Pemberitahuan tes'),
  rows: [
    { words: say(['房间', '要', '安静', '，', '只_zhi', '能', '你', '一', '个', '人'], 'A quiet room, with only you in it', 'Ruangan tenang, hanya kamu sendiri') },
    { words: say(['桌子', '上', '只_zhi', '放', '电脑', '和', '护照'], 'Only your computer and passport on the desk', 'Di meja hanya komputer dan paspor') },
    { words: say(['手机', '放', '在', '旁边', '，', '打开', '视频', '，', '不要', '离开', '座位'], 'Phone set up beside you with its camera on; do not leave your seat', 'Ponsel di samping dengan kamera menyala; jangan meninggalkan tempat duduk') },
    { words: say(['提前', '三', '十', '分钟', '进入', '考试'], 'Log in to the test 30 minutes early', 'Masuk ke tes 30 menit lebih awal'), side: '−30′' },
    { words: say(['考试', '九', '点', '开始'], 'The test starts at 9:00', 'Tes mulai pukul 09.00'), side: '9:00' },
  ],
};

/**
 * STUDY_APPLY_TEST is station 1, unit 5 of the study line. Rizky reads the notice for his at-home
 * online entrance test and has a video call with Lina, the HSK line's heroine, who is studying
 * Chinese in Beijing and shares how she handles exams. Lina only speaks from experience the HSK
 * line already gives her. It teaches no new words. All text is original.
 */
export const STUDY_APPLY_TEST: Unit = {
  id: 'study-apply-test',
  level: 4,
  title: { en: 'CSCA test day', id: 'Hari tes CSCA' },
  scene: {
    en: 'Rizky gets ready for his online entrance test at home, with tips from Lina in Beijing',
    id: 'Rizky bersiap untuk tes masuk daring di rumah, dengan kiat dari Lina di Beijing',
  },
  goal: {
    en: 'I can read the rules for an online test at home and talk about how to prepare and stay calm.',
    id: 'Saya bisa membaca aturan tes daring di rumah dan membicarakan cara bersiap dan tetap tenang.',
  },
  emblem: '考',
  lessons: [
    {
      id: 'study-apply-test-l1',
      title: { en: 'Before the test', id: 'Sebelum tes' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '提前', options: ['提前', '进入', '紧张'] },
        { kind: K.Match, words: ['提前', '进入', '紧张', '通知', '视频'] },
        { kind: K.Listen, word: '紧张', options: ['紧张', '顺利', '安静'] },
        {
          kind: K.Build,
          sentence: say(['考试', '以前', '别', '紧张', '。'], "Don't be nervous before the test.", 'Jangan gugup sebelum tes.'),
          distractors: ['提前', '护照'],
        },
      ],
    },
    {
      id: 'study-apply-test-l2',
      title: { en: 'The test notice', id: 'Pemberitahuan tes' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: NOTICE,
          question: say(['桌子', '上', '可以', '放', '什么', '？'], 'What can be on the desk?', 'Apa yang boleh ada di meja?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: NOTICE,
          question: say(['要', '提前', '多少', '分钟', '进入', '？'], 'How many minutes early do you log in?', 'Berapa menit lebih awal harus masuk?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Rina,
          audio: say(
            ['里兹基', '，', '我', '是', '丽娜', '。', '阿玉', '说', '你', '下', '个', '星期', '考试', '，', '我们', '今天', '晚上', '视频', '聊', '一下', '吧', '！'],
            "Rizky, it's Lina. Ayu says your test is next week. Let's have a video chat tonight!",
            'Rizky, ini Lina. Kata Ayu tesmu minggu depan. Ayo kita video call malam ini!',
          ),
          question: { en: 'What does Lina suggest?', id: 'Apa usul Lina?' },
          options: [
            { en: 'A video chat tonight about the test', id: 'Video call malam ini tentang tes' },
            { en: 'Taking the test together in Beijing', id: 'Ikut tes bersama di Beijing' },
            { en: 'Moving the test to next month', id: 'Menunda tes ke bulan depan' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Taking the CSCA at home', id: 'Mengikuti CSCA dari rumah' },
            body: {
              en: 'The CSCA (China Scholastic Competency Assessment) is the entrance test many Chinese universities now ask international undergraduates to take. Most candidates sit it online at home, so the room, desk, camera and internet are checked before you start. Read the official pre-test notice from csca.cn carefully: rules, times and allowed items can change, and the notice in this lesson is only an example. Your phone is not switched off: it is set up beside you as a second camera. Test the computer and phone the day before and keep your passport next to you.',
              id: 'CSCA (China Scholastic Competency Assessment) adalah tes masuk yang kini diminta banyak universitas Tiongkok untuk calon mahasiswa S1 internasional. Sebagian besar peserta mengikutinya daring dari rumah, jadi ruangan, meja, kamera, dan internet diperiksa sebelum mulai. Baca pemberitahuan resmi dari csca.cn dengan teliti: aturan, jam, dan barang yang boleh bisa berubah, dan pemberitahuan di pelajaran ini hanya contoh. Ponselmu tidak dimatikan: ponsel dipasang di sampingmu sebagai kamera kedua. Coba komputer dan ponselmu sehari sebelumnya dan siapkan paspor di sampingmu.',
            },
            example: say(['考试', '以前', '，', '我', '要', '检查', '电脑', '。'], 'Before the test I need to check my computer.', 'Sebelum tes saya harus memeriksa komputer.'),
          },
        },
      ],
    },
    {
      id: 'study-apply-test-l3',
      title: { en: 'A video call with Lina', id: 'Video call dengan Lina' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Rina,
          history: [],
          prompt: say(['下', '个', '星期', '就', '考试', '了', '，', '你', '紧张', '吗', '？'], 'The test is next week. Are you nervous?', 'Tesnya minggu depan. Kamu gugup?'),
          options: [
            { reply: say(['有点儿', '紧张', '。', '你', '有', '什么', '经验', '？'], 'A bit. Have you got any tips?', 'Agak gugup. Kamu punya pengalaman apa?') },
            {
              reply: say(['我', '不', '考试', '，', '我', '去', '北京', '玩', '。'], "I'm not taking it, I'm going to Beijing for fun.", 'Aku tidak ikut tes, aku mau jalan-jalan ke Beijing.'),
              reaction: say(['那', '你', '的', '申请', '怎么', '办', '？'], 'Then what about your application?', 'Lalu pendaftaranmu bagaimana?'),
            },
            {
              reply: say(['我', '的', '护照', '很', '紧张', '。'], 'My passport is nervous.', 'Pasporku gugup.'),
              reaction: say(['你', '是', '说', '你', '很', '紧张', '吧', '？'], 'You mean you are nervous, right?', 'Maksudmu kamu yang gugup, kan?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Rina,
          history: [],
          prompt: say(['别', '紧张', '。', '先', '做', '会', '的', '题', '，', '难', '的', '最后', '做', '。'], "Don't be nervous. Do the ones you know first and leave the hard ones for last.", 'Jangan gugup. Kerjakan yang kamu bisa dulu, yang sulit terakhir.'),
          options: [
            { reply: say(['好', '的', '。', '时间', '够', '吗', '？'], 'OK. Is there enough time?', 'Oke. Waktunya cukup?') },
            {
              reply: say(['难', '的', '题', '我', '先', '做', '。'], "I'll do the hard ones first.", 'Yang sulit aku kerjakan dulu.'),
              reaction: say(['不', '对', '，', '难', '的', '最后', '做', '，', '不要', '浪费', '时间', '。'], "No, the hard ones go last. Don't waste time.", 'Bukan, yang sulit terakhir. Jangan buang waktu.'),
            },
            {
              reply: say(['我', '都', '不', '会', '。'], "I can't do any of them.", 'Aku tidak bisa semuanya.'),
              reaction: say(['别', '这么', '说', '，', '你', '准备', '得', '很', '好', '。'], "Don't say that, you've prepared well.", 'Jangan bilang begitu, persiapanmu sudah bagus.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Ayu,
          prompt: say(['考试', '那', '天', '，', '桌子', '上', '能', '放', '手机', '吗', '？'], 'On test day, can a phone be on the desk?', 'Saat tes, boleh ada ponsel di meja?'),
          options: [
            say(['不', '能', '，', '只_zhi', '能', '放', '电脑', '和', '护照', '。'], 'No, only the computer and passport.', 'Tidak boleh, hanya komputer dan paspor.'),
            say(['能', '，', '还', '可以', '放', '书', '。'], 'Yes, and books too.', 'Boleh, buku juga boleh.'),
            say(['考试', '在', '北京', '。'], 'The test is in Beijing.', 'Tesnya di Beijing.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['别', '紧张', '，', '先', '做', '会', '的', '题', '。'], "Don't be nervous, do the ones you know first.", 'Jangan gugup, kerjakan yang kamu bisa dulu.') },
      ],
    },
    {
      id: 'study-apply-test-l4',
      title: { en: 'Challenge: test morning', id: 'Tantangan: pagi hari tes' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: NOTICE,
          question: say(['考试', '几', '点', '开始', '？'], 'What time does the test start?', 'Tes mulai jam berapa?'),
          answer: 4,
        },
        {
          kind: K.Spot,
          material: NOTICE,
          question: say(['考试', '的', '时候', '能', '离开', '吗', '？'], 'Can you leave during the test?', 'Boleh pergi saat tes?'),
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Rina,
          history: [],
          prompt: say(['今天', '晚上', '早', '睡', '，', '明天', '加油', '！'], 'Go to bed early tonight. Good luck tomorrow!', 'Malam ini tidur cepat. Semangat besok!'),
          options: [
            { reply: say(['谢谢', '你', '，', '丽娜', '！', '考', '完', '我', '告诉', '你', '。'], "Thanks, Lina! I'll tell you how it went.", 'Makasih, Lina! Habis tes aku kabari.') },
            {
              reply: say(['我', '今天', '晚上', '不', '睡', '了', '。'], "I'm not sleeping tonight.", 'Malam ini aku tidak tidur.'),
              reaction: say(['不', '行', '，', '睡', '好', '才', '能', '考', '好', '。'], 'No way. You only do well if you sleep well.', 'Jangan, harus tidur cukup supaya tesnya bagus.'),
            },
            {
              reply: say(['加油', '是', '什么', '意思', '？'], 'What does 加油 mean?', 'Apa arti 加油?'),
              reaction: say(['意思', '是', '你', '一定', '行', '！'], 'It means you can do it!', 'Artinya kamu pasti bisa!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            ['里兹基', '，', '我', '考', '完', '了', '！', '中文', '不', '太', '难', '，', '数学', '比较', '难', '。', '你', '考', '得', '怎么样', '？'],
            "Rizky, I've finished! The Chinese wasn't too hard, the maths was harder. How did yours go?",
            'Rizky, aku sudah selesai! Bahasa Mandarinnya tidak terlalu sulit, matematikanya lebih sulit. Kamu bagaimana?',
          ),
          question: { en: 'How was the test for Ayu?', id: 'Bagaimana tes bagi Ayu?' },
          options: [
            { en: 'Chinese was fine, maths was harder', id: 'Mandarin lancar, matematika lebih sulit' },
            { en: 'Both parts were very easy', id: 'Kedua bagian sangat mudah' },
            { en: "She couldn't log in", id: 'Dia tidak bisa masuk' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '提前', '三', '十', '分钟', '进入', '考试', '。'], 'I log in to the test 30 minutes early.', 'Saya masuk ke tes 30 menit lebih awal.'),
          distractors: ['护照', '紧张'],
        },
        { kind: K.Speak, sentence: say(['桌子', '上', '只_zhi', '放', '电脑', '和', '护照', '。'], 'Only the computer and passport on the desk.', 'Di meja hanya komputer dan paspor.') },
      ],
    },
  ],
};
