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

/** POSTER is Haichuan University's poster at a study-in-China fair in Jakarta (made up; the fee is illustrative). */
const POSTER: Material = {
  kind: MaterialKind.Notice,
  title: say(['海川大学', '在', '杭州'], 'Haichuan University, Hangzhou', 'Universitas Haichuan, Hangzhou'),
  rows: [
    { words: say(['有', '经济', '和', '电脑', '专业'], 'Subjects: economics and computing', 'Jurusan: ekonomi dan komputer') },
    { words: say(['学费', '一', '年', '两', '万', '元'], 'Fees: 20,000 yuan a year', 'Biaya kuliah: 20.000 yuan per tahun'), side: '¥20,000' },
    { words: say(['可以', '申请', '奖学金'], 'Scholarships available', 'Bisa mengajukan beasiswa') },
    { words: say(['杭州', '冬天', '不', '太', '冷'], "Hangzhou winters aren't too cold", 'Musim dingin di Hangzhou tidak terlalu dingin') },
  ],
};

/**
 * STUDY_APPLY_FAIR is station 1, unit 1 of the study line. Rizky and Ayu go to a study-in-China
 * fair in Jakarta, ask Haichuan University's stand about subjects, fees and scholarships, and
 * compare Hangzhou with Beijing. It introduces the line's people and places: 里兹基, 阿玉, 海川大学 and 杭州; everything else is HSK 1–4. All text
 * is original and the university is made up.
 */
export const STUDY_APPLY_FAIR: Unit = {
  id: 'study-apply-fair',
  level: 4,
  title: { en: 'Ask at a study fair', id: 'Bertanya di pameran studi' },
  scene: {
    en: 'Rizky and Ayu visit a study-in-China fair in Jakarta and compare two universities',
    id: 'Rizky dan Ayu mengunjungi pameran kuliah di Tiongkok di Jakarta dan membandingkan dua universitas',
  },
  goal: {
    en: 'I can ask a university about subjects, fees, scholarships and the city, and compare two places.',
    id: 'Saya bisa bertanya ke universitas soal jurusan, biaya, beasiswa, dan kotanya, lalu membandingkan dua tempat.',
  },
  emblem: '展',
  lessons: [
    {
      id: 'study-apply-fair-l1',
      title: { en: 'Rizky, Ayu and Haichuan', id: 'Rizky, Ayu, dan Haichuan' },
      teaches: ['里兹基', '阿玉', '海川大学', '杭州'],
      exercises: [
        {
          kind: K.NewWord,
          word: '里兹基',
          example: say(['里兹基', '是', '印度尼西亚', '人', '，', '他', '想', '去', '中国', '留学', '。'], 'Rizky is Indonesian. He wants to study in China.', 'Rizky orang Indonesia. Dia ingin kuliah di Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '阿玉',
          example: say(['阿玉', '是', '里兹基', '的', '同学', '，', '她', '想', '学', '国际', '经济', '。'], "Ayu is Rizky's classmate. She wants to study international economics.", 'Ayu teman sekelas Rizky. Dia ingin belajar ekonomi internasional.'),
        },
        {
          kind: K.NewWord,
          word: '海川大学',
          example: say(['海川大学', '在', '中国', '，', '有', '很', '多', '留学生', '。'], 'Haichuan University is in China and has many international students.', 'Universitas Haichuan ada di Tiongkok dan punya banyak mahasiswa internasional.'),
        },
        {
          kind: K.NewWord,
          word: '杭州',
          example: say(['海川大学', '在', '杭州', '，', '杭州', '在', '中国', '的', '南方', '。'], 'Haichuan University is in Hangzhou, in the south of China.', 'Universitas Haichuan ada di Hangzhou, di selatan Tiongkok.'),
        },
        { kind: K.ChooseMeaning, word: '学费', options: ['学费', '奖学金', '专业'] },
        { kind: K.Match, words: ['学费', '奖学金', '专业', '气候', '城市'] },
        {
          kind: K.Build,
          sentence: say(['杭州', '比', '北京', '暖和', '。'], 'Hangzhou is warmer than Beijing.', 'Hangzhou lebih hangat daripada Beijing.'),
          distractors: ['学费', '冷'],
        },
      ],
    },
    {
      id: 'study-apply-fair-l2',
      title: { en: "Haichuan's poster", id: 'Poster Haichuan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: POSTER,
          question: say(['学费', '一', '年', '多少', '钱', '？'], 'How much are the fees a year?', 'Berapa biaya kuliah per tahun?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: POSTER,
          question: say(['可以', '学', '什么', '专业', '？'], 'What subjects can you study?', 'Jurusan apa yang bisa diambil?'),
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Ayu,
          audio: say(
            ['里兹基', '，', '我', '在', '海川大学', '这儿', '，', '老师', '说', '经济', '专业', '可以', '申请', '奖学金', '，', '你', '快', '来', '！'],
            "Rizky, I'm at Haichuan University's stand. The teacher says economics students can apply for scholarships. Come quickly!",
            'Rizky, aku di stan Universitas Haichuan. Gurunya bilang jurusan ekonomi bisa mengajukan beasiswa. Cepat ke sini!',
          ),
          question: { en: 'What has Ayu found out?', id: 'Apa yang diketahui Ayu?' },
          options: [
            { en: 'Economics students can apply for scholarships', id: 'Mahasiswa ekonomi bisa mengajukan beasiswa' },
            { en: 'The fees are lower this year', id: 'Biaya kuliah lebih murah tahun ini' },
            { en: 'The fair is closing soon', id: 'Pameran akan segera tutup' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Study fairs and scholarships', id: 'Pameran studi dan beasiswa' },
            body: {
              en: 'Chinese universities often come to Jakarta, Surabaya and Medan for study fairs. Good questions: which subjects are taught in Chinese, what the fees and living costs are, which scholarships exist (Chinese government, provincial or the university\'s own) and when to apply. Write the answers down and compare later; details change every year, so check the university\'s own admissions page.',
              id: 'Universitas Tiongkok sering datang ke Jakarta, Surabaya, dan Medan untuk pameran studi. Pertanyaan yang bagus: jurusan apa yang diajarkan dalam bahasa Mandarin, berapa biaya kuliah dan biaya hidup, beasiswa apa saja yang ada (pemerintah Tiongkok, provinsi, atau dari kampus) dan kapan mendaftar. Catat jawabannya lalu bandingkan; rinciannya berubah tiap tahun, jadi cek halaman pendaftaran kampus itu.',
            },
            example: say(['请问', '，', '这个', '专业', '有', '奖学金', '吗', '？'], 'Excuse me, does this subject have scholarships?', 'Permisi, apakah jurusan ini ada beasiswanya?'),
          },
        },
      ],
    },
    {
      id: 'study-apply-fair-l3',
      title: { en: 'At the stand', id: 'Di stan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你', '好', '！', '欢迎', '来', '了解', '海川大学', '。'], 'Hello! Welcome, have a look at Haichuan University.', 'Halo! Selamat datang, silakan kenali Universitas Haichuan.'),
          options: [
            { reply: say(['您', '好', '！', '请问', '学费', '一', '年', '多少', '钱', '？'], 'Hello! How much are the fees a year?', 'Halo! Berapa biaya kuliah per tahun?') },
            {
              reply: say(['我', '不', '想', '去', '中国', '。'], "I don't want to go to China.", 'Saya tidak mau ke Tiongkok.'),
              reaction: say(['那', '你', '为什么', '来', '这儿', '呢', '？'], 'Then why are you here?', 'Lalu kenapa kamu datang ke sini?'),
            },
            {
              reply: say(['我', '今年', '十', '八', '岁', '。'], "I'm eighteen this year.", 'Tahun ini saya delapan belas tahun.'),
              reaction: say(['好', '的', '。', '你', '想', '了解', '什么', '？'], 'OK. What would you like to know?', 'Baik. Kamu ingin tahu apa?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['一', '年', '两', '万', '元', '。', '你', '还', '想', '问', '什么', '？'], 'Twenty thousand yuan a year. What else would you like to ask?', 'Dua puluh ribu yuan per tahun. Mau tanya apa lagi?'),
          options: [
            { reply: say(['杭州', '的', '气候', '怎么样', '？', '冬天', '冷', '不', '冷', '？'], "What's the weather like in Hangzhou? Is winter cold?", 'Bagaimana iklim di Hangzhou? Musim dinginnya dingin tidak?') },
            {
              reply: say(['太', '贵', '了', '，', '便宜', '一点儿', '吧', '！'], "Too expensive, make it cheaper!", 'Terlalu mahal, kurangi sedikit dong!'),
              reaction: say(['学费', '不', '能', '便宜', '，', '可是', '你', '可以', '申请', '奖学金', '。'], "The fees can't come down, but you can apply for a scholarship.", 'Biaya kuliah tidak bisa dikurangi, tapi kamu bisa mengajukan beasiswa.'),
            },
            {
              reply: say(['我', '没有', '钱', '。'], "I haven't got any money.", 'Saya tidak punya uang.'),
              reaction: say(['别', '着急', '，', '你', '可以', '申请', '奖学金', '。'], "Don't worry, you can apply for a scholarship.", 'Jangan khawatir, kamu bisa mengajukan beasiswa.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Ayu,
          prompt: say(['杭州', '和', '北京', '，', '你', '觉得', '哪个', '更', '好', '？'], 'Hangzhou or Beijing, which do you think is better?', 'Hangzhou atau Beijing, menurutmu mana yang lebih baik?'),
          options: [
            say(['杭州', '冬天', '没有', '北京', '冷', '，', '我', '更', '喜欢', '杭州', '。'], "Hangzhou isn't as cold as Beijing in winter. I prefer Hangzhou.", 'Musim dingin Hangzhou tidak sedingin Beijing. Aku lebih suka Hangzhou.'),
            say(['北京', '在', '印度尼西亚', '。'], 'Beijing is in Indonesia.', 'Beijing ada di Indonesia.'),
            say(['我', '一', '年', '两', '万', '元', '。'], 'I twenty thousand yuan a year.', 'Aku dua puluh ribu yuan per tahun.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['请问', '，', '学费', '一', '年', '多少', '钱', '？'], 'Excuse me, how much are the fees a year?', 'Permisi, berapa biaya kuliah per tahun?') },
      ],
    },
    {
      id: 'study-apply-fair-l4',
      title: { en: 'Challenge: choose a university', id: 'Tantangan: memilih universitas' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你', '想', '学', '什么', '专业', '？'], 'What would you like to study?', 'Kamu ingin kuliah jurusan apa?'),
          options: [
            { reply: say(['我', '想', '学', '电脑', '。', '你们', '有', '这个', '专业', '吗', '？'], 'I want to study computing. Do you have that subject?', 'Saya ingin belajar komputer. Apakah ada jurusannya?') },
            {
              reply: say(['我', '想', '学', '杭州', '。'], 'I want to study Hangzhou.', 'Saya ingin belajar Hangzhou.'),
              reaction: say(['杭州', '是', '城市', '，', '不', '是', '专业', '。'], 'Hangzhou is a city, not a subject.', 'Hangzhou itu kota, bukan jurusan.'),
            },
            {
              reply: say(['什么', '都', '可以', '。'], 'Anything is fine.', 'Apa saja boleh.'),
              reaction: say(['你', '最好', '先', '想', '一下', '自己', '喜欢', '什么', '。'], "You'd better think first about what you like.", 'Sebaiknya kamu pikirkan dulu apa yang kamu suka.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: POSTER,
          question: say(['杭州', '冬天', '冷', '吗', '？'], 'Is Hangzhou cold in winter?', 'Apakah Hangzhou dingin di musim dingin?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: POSTER,
          question: say(['可以', '申请', '什么', '？'], 'What can you apply for?', 'Apa yang bisa diajukan?'),
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Ayu,
          prompt: say(['我们', '一起', '申请', '海川大学', '，', '怎么样', '？'], "Let's both apply to Haichuan University. What do you say?", 'Bagaimana kalau kita sama-sama mendaftar ke Universitas Haichuan?'),
          options: [
            say(['好', '啊', '！', '你', '学', '经济', '，', '我', '学', '电脑', '。'], "Sure! You study economics and I'll study computing.", 'Boleh! Kamu ekonomi, aku komputer.'),
            say(['海川大学', '在', '北京', '。'], 'Haichuan University is in Beijing.', 'Universitas Haichuan ada di Beijing.'),
            say(['我', '不', '认识', '你', '。'], "I don't know you.", 'Aku tidak kenal kamu.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '想', '申请', '杭州', '的', '大学', '。'], 'I want to apply to a university in Hangzhou.', 'Saya ingin mendaftar ke universitas di Hangzhou.'),
          distractors: ['北京', '学费'],
        },
        { kind: K.Speak, sentence: say(['杭州', '的', '冬天', '没有', '北京', '冷', '。'], "Hangzhou's winter isn't as cold as Beijing's.", 'Musim dingin di Hangzhou tidak sedingin Beijing.') },
      ],
    },
  ],
};
