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

/** LIST is Haichuan University's online document checklist for applicants (made up). */
const LIST: Material = {
  kind: MaterialKind.Screen,
  title: say(['申请', '材料'], 'Application documents', 'Dokumen pendaftaran'),
  rows: [
    { words: say(['护照', '复印', '一', '份'], 'Passport: one photocopy', 'Paspor: satu fotokopi'), side: '×1' },
    { words: say(['高中', '毕业', '证明', '，', '要', '翻译'], 'High-school graduation certificate, translated', 'Ijazah SMA, diterjemahkan') },
    { words: say(['高中', '成绩', '，', '也', '要', '翻译'], 'High-school grades, also translated', 'Nilai SMA, juga diterjemahkan') },
    { words: say(['体检', '表'], 'Medical check form', 'Formulir pemeriksaan kesehatan'), side: 'PDF' },
    { words: say(['两', '张', '照片', '，', '后面', '要', '白色', '的'], 'Two photos with a white background', 'Dua foto berlatar putih'), side: '×2' },
  ],
};

/**
 * STUDY_APPLY_PAPERS is station 1, unit 3 of the study line. Rizky reads Haichuan University's
 * document checklist, asks Ms Zhou what needs translating, and helps Ayu when her photo is
 * rejected. It teaches no new words: 材料, 复印, 翻译, 毕业, 证明, 体检 and 合格 are HSK 4 words
 * the HSK line already teaches. All text is original and the university is made up.
 */
export const STUDY_APPLY_PAPERS: Unit = {
  id: 'study-apply-papers',
  level: 4,
  title: { en: 'Get your documents ready', id: 'Menyiapkan dokumen' },
  scene: {
    en: 'Rizky works through the application checklist with Ms Zhou, and Ayu has to retake her photo',
    id: 'Rizky memeriksa daftar dokumen bersama Bu Zhou, dan Ayu harus foto ulang',
  },
  goal: {
    en: 'I can read a document checklist and ask which papers need a copy, a translation or a new photo.',
    id: 'Saya bisa membaca daftar dokumen dan bertanya mana yang perlu difotokopi, diterjemahkan, atau difoto ulang.',
  },
  emblem: '材',
  lessons: [
    {
      id: 'study-apply-papers-l1',
      title: { en: 'Copies and translations', id: 'Fotokopi dan terjemahan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '复印', options: ['复印', '翻译', '证明'] },
        { kind: K.Match, words: ['材料', '复印', '翻译', '证明', '体检'] },
        { kind: K.Listen, word: '毕业', options: ['毕业', '体检', '合格'] },
        { kind: K.ChooseMeaning, word: '合格', options: ['合格', '毕业', '材料'] },
        {
          kind: K.Build,
          sentence: say(['我', '的', '毕业', '证明', '要', '翻译', '。'], 'My graduation certificate needs translating.', 'Ijazah saya perlu diterjemahkan.'),
          distractors: ['复印', '照片'],
        },
      ],
    },
    {
      id: 'study-apply-papers-l2',
      title: { en: 'The checklist', id: 'Daftar dokumen' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: LIST,
          question: say(['毕业', '证明', '要', '翻译', '吗', '？'], 'Does the graduation certificate need translating?', 'Apakah ijazah perlu diterjemahkan?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: LIST,
          question: say(['要', '几', '张', '照片', '？'], 'How many photos are needed?', 'Perlu berapa foto?'),
          answer: 4,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            ['里兹基', '，', '我', '的', '照片', '不', '合格', '，', '后面', '要', '白色', '的', '，', '我', '得', '重新', '拍', '。'],
            "Rizky, my photo didn't pass. The background has to be white, so I have to take it again.",
            'Rizky, fotoku tidak lolos. Latarnya harus putih, jadi aku harus foto ulang.',
          ),
          question: { en: "What's the problem with Ayu's photo?", id: 'Apa masalah foto Ayu?' },
          options: [
            { en: 'The background must be white, so she has to retake it', id: 'Latarnya harus putih, jadi dia harus foto ulang' },
            { en: 'She needs two more copies', id: 'Dia perlu dua salinan lagi' },
            { en: 'It has to be translated', id: 'Fotonya harus diterjemahkan' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Copies, translations and photos', id: 'Fotokopi, terjemahan, dan foto' },
            body: {
              en: 'Chinese universities usually ask for scans of your passport, your high-school certificate and grades, and a medical form. Documents in Indonesian normally need a Chinese or English translation, and some schools want it certified; photos often need a plain white background. Every school sets its own list, so follow its admissions page and the latest embassy notice rather than a friend\'s old checklist.',
              id: 'Universitas di Tiongkok biasanya meminta pindaian paspor, ijazah dan nilai SMA, serta formulir kesehatan. Dokumen berbahasa Indonesia biasanya perlu terjemahan Mandarin atau Inggris, dan beberapa kampus meminta terjemahan resmi; foto sering harus berlatar putih polos. Tiap kampus punya daftarnya sendiri, jadi ikuti halaman pendaftarannya dan pengumuman kedutaan terbaru, bukan daftar lama milik teman.',
            },
            example: say(['请问', '，', '成绩', '要', '翻译', '吗', '？'], 'Excuse me, do the grades need translating?', 'Permisi, apakah nilai perlu diterjemahkan?'),
          },
        },
      ],
    },
    {
      id: 'study-apply-papers-l3',
      title: { en: 'Ask Ms Zhou', id: 'Bertanya ke Bu Zhou' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['你', '好', '！', '材料', '都', '准备', '好', '了', '吗', '？'], 'Hello! Are your documents all ready?', 'Halo! Dokumenmu sudah siap semua?'),
          options: [
            { reply: say(['还', '没有', '。', '请问', '，', '毕业', '证明', '要', '翻译', '吗', '？'], 'Not yet. Excuse me, does the graduation certificate need translating?', 'Belum. Permisi, apakah ijazah perlu diterjemahkan?') },
            {
              reply: say(['什么', '材料', '？'], 'What documents?', 'Dokumen apa?'),
              reaction: say(['申请', '材料', '啊', '！', '你', '忘', '了', '吗', '？'], 'Your application documents! Did you forget?', 'Dokumen pendaftaran! Kamu lupa?'),
            },
            {
              reply: say(['我', '明天', '去', '杭州', '。'], "I'm going to Hangzhou tomorrow.", 'Besok saya ke Hangzhou.'),
              reaction: say(['你', '先', '把', '材料', '准备', '好', '吧', '。'], 'Get your documents ready first.', 'Siapkan dokumenmu dulu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['要', '翻译', '。', '翻译', '好', '以后', '，', '和', '原来', '的', '一起', '交', '。'], 'Yes. Once it is translated, hand it in together with the original.', 'Perlu. Setelah diterjemahkan, serahkan bersama yang asli.'),
          options: [
            { reply: say(['好', '的', '。', '护照', '也', '要', '翻译', '吗', '？'], 'OK. Does the passport need translating too?', 'Baik. Apakah paspor juga perlu diterjemahkan?') },
            {
              reply: say(['翻译', '太', '贵', '了', '，', '我', '不', '交', '了', '。'], "Translation's too expensive, I won't hand it in.", 'Terjemahan terlalu mahal, saya tidak serahkan.'),
              reaction: say(['别', '着急', '，', '只_zhi', '有', '两', '份', '要', '翻译', '。'], "Don't worry, only two documents need translating.", 'Jangan khawatir, hanya dua dokumen yang perlu diterjemahkan.'),
            },
            {
              reply: say(['我', '的', '照片', '很', '好看', '。'], 'My photo looks nice.', 'Foto saya bagus.'),
              reaction: say(['我们', '先', '说', '翻译', '的', '事', '，', '好', '吗', '？'], "Let's sort out the translation first, OK?", 'Kita bahas terjemahan dulu, ya?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Ayu,
          prompt: say(['我', '的', '照片', '不', '合格', '，', '怎么', '办', '？'], "My photo didn't pass. What do I do?", 'Fotoku tidak lolos. Bagaimana ini?'),
          options: [
            say(['别', '着急', '，', '我们', '一起', '去', '重新', '拍', '吧', '。'], "Don't worry, let's go and take a new one together.", 'Tenang, ayo kita foto ulang bareng.'),
            say(['你', '的', '护照', '在', '杭州', '。'], 'Your passport is in Hangzhou.', 'Paspormu ada di Hangzhou.'),
            say(['我', '也', '不', '合格', '，', '太', '好', '了', '！'], "Mine didn't pass either. Great!", 'Punyaku juga tidak lolos. Bagus!'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['请问', '，', '毕业', '证明', '要', '翻译', '吗', '？'], 'Excuse me, does the graduation certificate need translating?', 'Permisi, apakah ijazah perlu diterjemahkan?') },
      ],
    },
    {
      id: 'study-apply-papers-l4',
      title: { en: 'Challenge: hand it all in', id: 'Tantangan: serahkan semuanya' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Advisor,
          audio: say(
            ['里兹基', '，', '你', '的', '成绩', '翻译', '我', '收到', '了', '，', '可是', '体检', '表', '还', '没有', '，', '请', '这个', '星期', '交', '。'],
            "Rizky, I've received your translated grades, but not the medical form yet. Please hand it in this week.",
            'Rizky, terjemahan nilaimu sudah saya terima, tapi formulir kesehatannya belum. Tolong serahkan minggu ini.',
          ),
          question: { en: 'What is Rizky still missing?', id: 'Apa yang masih kurang dari Rizky?' },
          options: [
            { en: 'The medical check form', id: 'Formulir pemeriksaan kesehatan' },
            { en: 'The translation of his grades', id: 'Terjemahan nilainya' },
            { en: 'A copy of his passport', id: 'Fotokopi paspornya' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: LIST,
          question: say(['护照', '要', '准备', '什么', '？'], 'What do you prepare for the passport?', 'Apa yang disiapkan untuk paspor?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: LIST,
          question: say(['成绩', '要', '翻译', '吗', '？'], 'Do the grades need translating?', 'Apakah nilai perlu diterjemahkan?'),
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Advisor,
          history: [],
          prompt: say(['体检', '表', '交', '了', '吗', '？'], 'Have you handed in the medical form?', 'Formulir kesehatan sudah diserahkan?'),
          options: [
            { reply: say(['交', '了', '。', '我', '已经', '发', '邮件', '给', '您', '了', '。'], "Yes. I've already emailed it to you.", 'Sudah. Saya sudah kirim lewat email ke Ibu.') },
            {
              reply: say(['我', '不', '知道', '您', '是', '谁', '。'], "I don't know who you are.", 'Saya tidak tahu Anda siapa.'),
              reaction: say(['我', '是', '周老师', '，', '海川大学', '的', '。'], "I'm Ms Zhou, from Haichuan University.", 'Saya Bu Zhou, dari Universitas Haichuan.'),
            },
            {
              reply: say(['体检', '表', '很', '好看', '。'], 'The medical form looks nice.', 'Formulir kesehatannya bagus.'),
              reaction: say(['好看', '没有', '用', '，', '要', '交', '啊', '！'], "Looking nice doesn't help, you have to hand it in!", 'Bagus saja tidak cukup, harus diserahkan!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '的', '材料', '都', '准备', '好', '了', '。'], 'My documents are all ready.', 'Dokumen saya sudah siap semua.'),
          distractors: ['照片', '翻译'],
        },
        { kind: K.Speak, sentence: say(['我', '的', '照片', '要', '重新', '拍', '。'], 'I need to retake my photo.', 'Saya harus foto ulang.') },
      ],
    },
  ],
};
