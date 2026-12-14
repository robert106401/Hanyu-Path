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

/** RULES is the rules board at the door of Professor Liu's teaching lab (made up for the course). */
const RULES: Material = {
  kind: MaterialKind.Notice,
  title: say(['实验室', '规定'], 'Lab rules', 'Peraturan laboratorium'),
  rows: [
    { words: say(['进', '实验室', '要', '戴', '护目镜'], 'Wear safety goggles in the lab', 'Pakai kacamata pelindung di laboratorium'), side: '1' },
    { words: say(['不', '能', '吃', '东西', '，', '喝', '饮料'], 'No food or drinks', 'Dilarang makan dan minum'), side: '2' },
    { words: say(['设备', '用', '完', '放', '回', '原来', '的', '位置'], 'Put equipment back where it was', 'Kembalikan alat ke tempat semula'), side: '3' },
    { words: say(['离开', '以前', '关', '好', '电', '和', '水'], 'Turn off power and water before leaving', 'Matikan listrik dan air sebelum pergi'), side: '4' },
    { words: say(['有', '问题', '马上', '告诉', '老师'], 'Tell the teacher at once if anything goes wrong', 'Segera beri tahu dosen jika ada masalah'), side: '5' },
  ],
};

/** TEMPLATE is the lab-report template the course hands out, one part per row. */
const TEMPLATE: Material = {
  kind: MaterialKind.Screen,
  title: say(['实验', '报告'], 'Lab report', 'Laporan praktikum'),
  rows: [
    { words: say(['目的', '，', '为什么', '做', '这个', '实验'], 'Aim: why you did the experiment', 'Tujuan: mengapa melakukan praktikum ini'), side: '1' },
    { words: say(['过程', '，', '你', '是', '怎么', '做', '的'], 'Method: how you did it', 'Prosedur: bagaimana kamu melakukannya'), side: '2' },
    { words: say(['数据', '，', '每', '分钟', '的', '温度'], 'Data: the temperature every minute', 'Data: suhu setiap menit'), side: '3' },
    { words: say(['结论', '，', '你', '发现', '了', '什么'], 'Conclusion: what you found', 'Kesimpulan: apa yang kamu temukan'), side: '4' },
  ],
};

/**
 * STUDY_ACADEMIC_LAB is station 4, unit 3 of the study line (HSK 5), the science-side unit. In
 * Professor Liu's lab class Rizky reads the lab rules, heats water with his lab partner Nurlan,
 * records the temperature every minute and writes a short lab report; at the end Professor Liu asks
 * him to help in his lab next term. It reuses the work line's scene word 护目镜 (safety goggles). 步骤 and 仪器 are HSK 6, so the
 * unit says 过程 and 设备. All text is original.
 */
export const STUDY_ACADEMIC_LAB: Unit = {
  id: 'study-academic-lab',
  level: 5,
  title: { en: 'Lab class (science)', id: 'Praktikum (sains)' },
  scene: {
    en: 'Rizky follows the lab rules, records data with Nurlan and writes his first lab report for Professor Liu',
    id: 'Rizky mengikuti peraturan laboratorium, mencatat data bersama Nurlan, dan menulis laporan praktikum pertamanya untuk Profesor Liu',
  },
  goal: {
    en: 'I can follow lab rules in Chinese, record results with a partner and write the parts of a simple lab report.',
    id: 'Saya bisa mengikuti peraturan laboratorium berbahasa Mandarin, mencatat hasil bersama rekan, dan menulis bagian-bagian laporan praktikum sederhana.',
  },
  emblem: '验',
  lessons: [
    {
      id: 'study-academic-lab-l1',
      title: { en: 'Lab safety words', id: 'Kosakata keselamatan laboratorium' },
      teaches: [],
      exercises: [
        {
          kind: K.NewWord,
          word: '实验室',
          example: say(['今天', '的', '物理', '课', '在', '三', '楼', '的', '实验室', '上', '。'], "Today's physics class is in the third-floor lab.", 'Kuliah fisika hari ini di laboratorium lantai tiga.'),
        },
        {
          kind: K.NewWord,
          word: '护目镜',
          example: say(['做', '实验', '以前', '，', '先', '戴', '上', '护目镜', '。'], 'Put on your safety goggles before the experiment.', 'Pakai kacamata pelindung dulu sebelum praktikum.'),
        },
        {
          kind: K.NewWord,
          word: '记录',
          example: say(['每', '分钟', '记录', '一', '次', '温度', '。'], 'Record the temperature once a minute.', 'Catat suhunya setiap menit.'),
        },
        {
          kind: K.NewWord,
          word: '结论',
          example: say(['报告', '的', '最后', '要', '写', '结论', '。'], 'The report has to end with a conclusion.', 'Di akhir laporan harus ada kesimpulan.'),
        },
        { kind: K.Match, words: ['实验室', '护目镜', '记录', '结论', '数据'] },
        { kind: K.ChooseMeaning, word: '结论', options: ['结论', '结果', '讨论'] },
        { kind: K.Listen, word: '实验', options: ['实验', '经验', '考试'] },
        {
          kind: K.Build,
          sentence: say(['进', '实验室', '以前', '，', '要', '先', '戴', '上', '护目镜', '。'], 'Before entering the lab, put on safety goggles.', 'Sebelum masuk laboratorium, pakai kacamata pelindung dulu.'),
          distractors: ['结论', '数据'],
        },
      ],
    },
    {
      id: 'study-academic-lab-l2',
      title: { en: 'Rules and records', id: 'Aturan dan catatan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: RULES,
          question: say(['努尔兰', '想', '在', '实验室', '喝', '水', '，', '可以', '吗', '？', '看', '哪', '一', '条', '？'], 'Nurlan wants a drink of water in the lab. Which rule says whether he can?', 'Nurlan mau minum air di laboratorium. Aturan nomor berapa yang berlaku?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: RULES,
          question: say(['做', '完', '实验', '，', '走', '以前', '要', '做', '什么', '？'], 'What must you do before you leave after the experiment?', 'Setelah praktikum, apa yang harus dilakukan sebelum pergi?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Professor,
          audio: say(
            ['今天', '的', '实验', '很', '简单', '。', '两', '个', '人', '一', '组', '，', '把', '水', '加热', '，', '每', '分钟', '记录', '一', '次', '温度', '，', '一共', '记录', '十', '分钟', '。', '记录', '的', '时候', '要', '准确', '，', '不要', '自己', '改', '数据', '。'],
            "Today's experiment is simple. Work in pairs: heat the water and record the temperature once a minute for ten minutes. Be accurate, and never change the data yourself.",
            'Praktikum hari ini sederhana. Berdua satu kelompok: panaskan air, catat suhunya setiap menit selama sepuluh menit. Catat dengan teliti, dan jangan mengubah data sendiri.',
          ),
          question: { en: 'How often do they record the temperature?', id: 'Seberapa sering mereka mencatat suhu?' },
          options: [
            { en: 'Once every ten minutes', id: 'Sekali setiap sepuluh menit' },
            { en: 'Once a minute', id: 'Sekali setiap menit' },
            { en: 'Only at the end', id: 'Hanya di akhir' },
          ],
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Lab classes and lab reports', id: 'Praktikum dan laporan praktikum' },
            body: {
              en: 'Science and engineering degrees in China include lab classes (实验课), often in small groups with a lab teacher. You will usually get safety training first; every lab posts its own rules, so read them before you touch anything. Record what you actually measure: changing data is treated as academic misconduct. Lab reports usually follow a template set by the course: aim, method, data, results and conclusion. Formats and deadlines differ between courses, so follow your teacher\'s instructions.',
              id: 'Jurusan sains dan teknik di Tiongkok punya kelas praktikum (实验课), sering dalam kelompok kecil bersama dosen laboratorium. Biasanya ada pelatihan keselamatan dulu; setiap laboratorium memasang aturannya sendiri, jadi bacalah sebelum menyentuh apa pun. Catat apa yang benar-benar kamu ukur: mengubah data dianggap pelanggaran akademik. Laporan praktikum biasanya mengikuti templat dari mata kuliah: tujuan, prosedur, data, hasil, dan kesimpulan. Format dan tenggat berbeda tiap mata kuliah, jadi ikuti petunjuk dosenmu.',
            },
            example: say(['老师', '，', '这个', '设备', '用', '完', '放', '在', '哪儿', '？'], 'Teacher, where does this equipment go after use?', 'Pak, alat ini dikembalikan ke mana setelah dipakai?'),
          },
        },
      ],
    },
    {
      id: 'study-academic-lab-l3',
      title: { en: 'Work with your lab partner', id: 'Bekerja dengan rekan praktikum' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Roommate,
          history: [],
          prompt: say(['你', '来', '加热', '，', '我', '来', '记录', '，', '好', '不', '好', '？'], "You heat, I'll record. OK?", 'Kamu yang memanaskan, aku yang mencatat. Bagaimana?'),
          options: [
            { reply: say(['好', '，', '每', '分钟', '我', '告诉', '你', '温度', '，', '你', '写', '在', '表格', '里', '。'], "OK. I'll call out the temperature every minute and you write it in the table.", 'Oke, setiap menit aku sebut suhunya, kamu tulis di tabel.') },
            {
              reply: say(['我', '不', '想', '做', '，', '你', '一', '个', '人', '做', '吧', '。'], "I don't feel like it. You do it on your own.", 'Aku malas. Kamu kerjakan sendiri saja.'),
              reaction: say(['这', '是', '两', '个', '人', '一', '组', '的', '实验', '，', '你', '不', '做', '，', '报告', '怎么', '写', '？'], 'This is a pair experiment. If you do nothing, how will you write the report?', 'Ini praktikum berdua. Kalau kamu tidak ikut, laporannya bagaimana?'),
            },
            {
              reply: say(['我们', '先', '喝', '一点儿', '饮料', '吧', '。'], "Let's have a drink first.", 'Kita minum dulu, yuk.'),
              reaction: say(['门口', '写', '着', '不', '能', '喝', '饮料', '，', '你', '没有', '看见', '吗', '？'], "The sign at the door says no drinks. Didn't you see it?", 'Di pintu tertulis dilarang minum. Kamu tidak lihat?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Professor,
          history: [],
          prompt: say(['你们', '第', '六', '分钟', '的', '温度', '怎么', '比', '第', '五', '分钟', '低', '？'], 'Why is your temperature at minute six lower than at minute five?', 'Kenapa suhu kalian di menit keenam lebih rendah daripada menit kelima?'),
          options: [
            {
              reply: say(['我们', '改', '一下', '数据', '吧', '。'], "Let's just change the data.", 'Kita ubah saja datanya.'),
              reaction: say(['不行', '，', '数据', '不', '能', '改', '。', '你们', '先', '想', '想', '是', '什么', '原因', '。'], "No. Data can't be changed. Think about what caused it first.", 'Tidak boleh, data tidak boleh diubah. Pikirkan dulu apa penyebabnya.'),
            },
            { reply: say(['可能', '是', '我们', '看', '错', '了', '，', '我们', '再', '做', '一', '次', '，', '好', '吗', '？'], 'Maybe we misread it. Could we do it again?', 'Mungkin kami salah baca. Boleh kami ulangi sekali lagi?') },
            {
              reply: say(['第', '六', '分钟', '我们', '在', '聊', '天', '。'], 'At minute six we were chatting.', 'Di menit keenam kami sedang mengobrol.'),
              reaction: say(['做', '实验', '的', '时候', '要', '认真', '，', '那', '你们', '说', '说', '怎么办', '？'], 'You need to concentrate during an experiment. So what will you do about it?', 'Saat praktikum harus serius. Jadi, sekarang bagaimana?'),
            },
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Professor,
          prompt: say(['可以', '，', '再', '做', '一', '次', '。', '这', '次', '每', '一', '个', '数字', '都', '要', '看', '清楚', '。'], 'Fine, do it again. This time read every number carefully.', 'Boleh, ulangi. Kali ini lihat setiap angka dengan jelas.'),
          options: [
            say(['好', '的', '，', '这', '次', '我们', '记录', '得', '仔细', '一点儿', '。'], "OK, we'll record more carefully this time.", 'Baik, kali ini kami mencatat lebih teliti.'),
            say(['我们', '的', '护目镜', '很', '好看', '。'], 'Our goggles look good.', 'Kacamata pelindung kami bagus.'),
            say(['实验室', '在', '三', '楼', '。'], 'The lab is on the third floor.', 'Laboratoriumnya di lantai tiga.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['可能', '是', '我们', '看', '错', '了', '，', '我们', '再', '做', '一', '次', '。'], "Maybe we misread it. We'll do it again.", 'Mungkin kami salah baca. Kami ulangi sekali lagi.') },
      ],
    },
    {
      id: 'study-academic-lab-l4',
      title: { en: 'Challenge: write the lab report', id: 'Tantangan: menulis laporan praktikum' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: TEMPLATE,
          question: say(['水', '越', '来', '越', '热', '，', '这个', '发现', '写', '在', '哪', '一', '部分', '？'], 'The water got hotter and hotter: which part does this finding go in?', 'Air makin lama makin panas: temuan ini ditulis di bagian mana?'),
          answer: 3,
        },
        {
          kind: K.Order,
          hint: { en: 'Put the lab report in order', id: 'Urutkan laporan praktikum' },
          items: [
            say(['这个', '实验', '的', '目的', '是', '了解', '水', '的', '温度', '怎么', '变化', '。'], 'The aim of this experiment is to see how water temperature changes.', 'Tujuan praktikum ini adalah mengetahui perubahan suhu air.'),
            say(['我们', '把', '水', '加热', '，', '每', '分钟', '记录', '一', '次', '温度', '。'], 'We heated the water and recorded the temperature every minute.', 'Kami memanaskan air dan mencatat suhunya setiap menit.'),
            say(['十', '分钟', '以后', '，', '水', '的', '温度', '从', '二', '十', '度', '到', '了', '九', '十', '度', '。'], 'After ten minutes the water went from twenty to ninety degrees.', 'Setelah sepuluh menit, suhu air naik dari dua puluh ke sembilan puluh derajat.'),
            say(['我们', '的', '结论', '是', '，', '加热', '的', '时间', '越', '长', '，', '水', '的', '温度', '越', '高', '。'], 'Our conclusion: the longer the heating, the hotter the water.', 'Kesimpulan kami: makin lama dipanaskan, makin tinggi suhu air.'),
          ],
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Roommate,
          audio: say(
            ['里兹基', '，', '报告', '我', '写', '了', '目的', '和', '过程', '，', '数据', '和', '结论', '你', '来', '写', '吧', '。', '星期', '五', '以前', '要', '提交', '。'],
            "Rizky, I've written the aim and method of the report. You do the data and conclusion. It's due before Friday.",
            'Rizky, aku sudah menulis tujuan dan prosedur laporan. Data dan kesimpulan kamu yang tulis, ya. Harus dikumpulkan sebelum Jumat.',
          ),
          question: { en: 'Which parts should Rizky write?', id: 'Bagian mana yang harus ditulis Rizky?' },
          options: [
            { en: 'The aim and the method', id: 'Tujuan dan prosedur' },
            { en: 'The data and the conclusion', id: 'Data dan kesimpulan' },
            { en: 'The whole report', id: 'Seluruh laporan' },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Professor,
          history: [],
          prompt: say(['里兹基', '，', '你', '的', '报告', '写', '得', '很', '清楚', '。', '下', '个', '学期', '你', '愿意', '来', '我', '的', '实验室', '帮忙', '吗', '？'], 'Rizky, your report is very clear. Would you like to help in my lab next term?', 'Rizky, laporanmu sangat jelas. Semester depan kamu mau membantu di laboratorium saya?'),
          options: [
            {
              reply: say(['实验室', '不', '能', '喝', '饮料', '。'], "You can't have drinks in the lab.", 'Di laboratorium tidak boleh minum.'),
              reaction: say(['对', '，', '可是', '我', '是', '问', '你', '愿意', '不', '愿意', '来', '帮忙', '。'], "Right, but I'm asking whether you'd like to come and help.", 'Betul, tapi saya bertanya apakah kamu mau membantu.'),
            },
            {
              reply: say(['我', '的', '报告', '是', '努尔兰', '写', '的', '。'], 'Nurlan wrote my report.', 'Laporan saya ditulis Nurlan.'),
              reaction: say(['什么', '？', '报告', '不', '是', '你们', '两', '个', '人', '一起', '写', '的', '吗', '？'], "What? Didn't the two of you write it together?", 'Apa? Bukankah laporannya kalian tulis berdua?'),
            },
            { reply: say(['太', '好', '了', '，', '谢谢', '教授', '！', '我', '很', '愿意', '，', '我', '想', '多', '学', '一点儿', '。'], "That's wonderful, thank you, Professor! I'd love to. I want to learn more.", 'Wah, terima kasih, Profesor! Saya mau sekali. Saya ingin belajar lebih banyak.') },
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['数据', '不', '能', '改', '，', '看', '错', '了', '就', '再', '做', '一', '次', '。'], "Data can't be changed. If you misread it, do it again.", 'Data tidak boleh diubah. Kalau salah baca, ulangi saja.'),
          distractors: ['护目镜', '结论'],
        },
        { kind: K.Speak, sentence: say(['我们', '的', '结论', '是', '，', '加热', '的', '时间', '越', '长', '，', '水', '的', '温度', '越', '高', '。'], 'Our conclusion is: the longer the heating, the hotter the water.', 'Kesimpulan kami: makin lama dipanaskan, makin tinggi suhu air.') },
      ],
    },
  ],
};
