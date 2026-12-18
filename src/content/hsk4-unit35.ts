import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** U35_TEXT is the short text of the unit's reading & writing lesson. */
const U35_TEXT: Passage = {
  title: { en: 'The task is done', id: 'Tugas selesai' },
  lines: [
    { sentence: say(['经过', '一', '个', '多', '月', '的', '努力', '，', '丽娜', '的', '组', '终于', '完成', '了', '那', '项', '任务', '。'], 'After more than a month of hard work, Rina\'s team finally finished that task.', 'Setelah lebih dari sebulan berusaha, tim Rina akhirnya menyelesaikan tugas itu.') },
    { sentence: say(['印度尼西亚', '的', '顾客', '收到', '东西', '以后', '，', '十分', '满意', '。'], 'When the Indonesian customer received the goods, he was very satisfied.', 'Setelah menerima barangnya, pelanggan Indonesia itu sangat puas.') },
    { sentence: say(['他', '说', '，', '公司', '写', '的', '说明', '很', '清楚', '，', '帮', '他', '减轻', '了', '很', '多', '麻烦', '。'], 'He said the company\'s explanation was very clear and saved him a lot of trouble.', 'Dia bilang penjelasan perusahaan sangat jelas dan sangat mengurangi kerepotannya.') },
    { sentence: say(['因此', '，', '他', '决定', '明年', '再', '买', '两', '倍', '的', '东西', '。'], 'So he decided to buy twice as much next year.', 'Karena itu, dia memutuskan membeli dua kali lipat tahun depan.') },
    { sentence: say(['这样', '，', '公司', '今年', '的', '目标', '也', '达到', '了', '。'], 'That way the company also reached its target for the year.', 'Dengan begitu target perusahaan tahun ini juga tercapai.') },
    { sentence: say(['经理', '在', '会_meeting', '上', '表扬', '了', '丽娜', '，', '大家', '都', '为', '她', '感到', '骄傲', '。'], 'The manager praised Rina at the meeting, and everyone was proud of her.', 'Manajer memuji Rina dalam rapat, dan semua orang bangga padanya.') },
    { sentence: say(['丽娜', '觉得', '，', '以前', '的', '辛苦', '都', '是', '值得', '的', '。'], 'Rina felt all the hard work before had been worth it.', 'Rina merasa semua kerja keras sebelumnya sepadan.') },
    { sentence: say(['她', '从小', '就', '有', '一', '个', '梦想', '，', '就是', '将来', '进', '中国', '公司', '工作', '。'], 'Since she was little she had a dream: to work for a Chinese company one day.', 'Sejak kecil dia punya impian, yaitu kelak bekerja di perusahaan Tiongkok.') },
    { sentence: say(['为了', '这个', '理想', '，', '她', '来', '北京', '学习', '中文', '，', '还', '在', '海天', '公司', '打工', '。'], 'For this dream she came to Beijing to study Chinese and worked part-time at Haitian.', 'Demi impian itu dia datang ke Beijing belajar bahasa Mandarin dan bekerja paruh waktu di Haitian.') },
    { sentence: say(['现在', '她', '觉得', '，', '自己', '离', '梦想', '越', '来', '越', '近', '了', '。'], 'Now she feels she is getting closer and closer to her dream.', 'Sekarang dia merasa makin dekat dengan impiannya.') },
  ],
};

/** U35_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U35_TALK: Passage = {
  title: { en: 'Worth it', id: 'Sepadan' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '听说', '你们', '的', '任务', '成功', '了', '，', '太', '棒', '了', '！'], 'Rina, I heard your task was a success. Brilliant!', 'Rina, katanya tugas kalian berhasil. Hebat!') },
    { speaker: Character.Rina, sentence: say(['谢谢', '！', '经理', '今天', '还', '在', '会_meeting', '上', '表扬', '了', '我', '。'], 'Thanks! The manager even praised me at the meeting today.', 'Terima kasih! Hari ini manajer bahkan memujiku di rapat.') },
    { speaker: Character.Li, sentence: say(['这', '一', '个', '月', '你', '那么', '累', '，', '现在', '觉得', '值得', '吗', '？'], 'You were so tired this month. Do you feel it was worth it now?', 'Bulan ini kamu sangat lelah. Sekarang merasa sepadan?') },
    { speaker: Character.Rina, sentence: say(['当然', '值得', '。', '我', '学', '到', '的', '东西', '，', '比', '钱', '更', '重要', '。'], 'Of course. What I learned matters more than money.', 'Tentu sepadan. Yang kupelajari lebih penting daripada uang.') },
    { speaker: Character.Li, sentence: say(['今后', '你', '有', '什么', '打算', '？'], 'What are your plans from now on?', 'Apa rencanamu ke depan?') },
    { speaker: Character.Rina, sentence: say(['我', '要', '加强', '自己', '的', '中文', '，', '最终', '进', '一', '家', '中国', '公司', '工作', '。'], 'I want to strengthen my Chinese and eventually work for a Chinese company.', 'Aku ingin meningkatkan bahasa Mandarinku dan akhirnya bekerja di perusahaan Tiongkok.') },
  ],
};
/**
 * HSK4_UNIT35 is HSK 4 unit 35: Rina's task at the company succeeds and she gets
 * closer to her dream of working for a Chinese company. It uses 2025 level 1–3
 * words, level-4 words of earlier units and this unit's level-4 words only.
 * Grammar: 〔四级 283〕为了……而……, 〔四级 336〕不……也…… and 〔四级 273〕有的是.
 * All text is original.
 */
export const HSK4_UNIT35: Unit = {
  id: 'hsk4-u35',
  level: 4,
  title: { en: 'Success and dreams', id: 'Sukses dan impian' },
  scene: {
    en: 'Rina’s task succeeds, and she gets closer to her dream of working for a Chinese company',
    id: 'Tugas Rina berhasil, dan ia makin dekat dengan impiannya bekerja di perusahaan Tiongkok',
  },
  goal: {
    en: 'I can talk about my goals and dreams and whether the effort was worth it.',
    id: 'Saya bisa membicarakan tujuan dan impian saya, serta apakah usaha saya sepadan.',
  },
  emblem: '梦想',
  lessons: [
    {
      id: 'hsk4-u35-l1',
      title: { en: 'My dream job', id: 'Pekerjaan impian saya' },
      teaches: ['梦想', '理想', '目标', '将来', '今后'],
      exercises: [
        {
          kind: K.NewWord,
          word: '梦想',
          example: say(
            ['丽娜', '的', '梦想', '是', '在', '中国', '公司', '工作', '。'],
            "Rina's dream is to work for a Chinese company.",
            'Impian Rina adalah bekerja di perusahaan Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '理想',
          example: say(['你', '的', '理想', '是', '什么', '？'], 'What is your aspiration?', 'Apa cita-citamu?'),
        },
        { kind: K.ChooseMeaning, word: '梦想', options: ['梦想', '目标', '机会'] },
        {
          kind: K.NewWord,
          word: '目标',
          example: say(
            ['我', '今年', '的', '目标', '是', '每', '天', '学', '十', '个', '新', '词', '。'],
            'My goal this year is to learn ten new words a day.',
            'Target saya tahun ini adalah belajar sepuluh kata baru setiap hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '将来',
          example: say(
            ['将来', '我', '想', '做', '翻译', '。'],
            'In the future I want to be a translator.',
            'Kelak saya ingin menjadi penerjemah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '今后',
          example: say(
            ['今后', '我', '要', '更', '努力', '。'],
            'From now on I will work even harder.',
            'Mulai sekarang saya akan lebih berusaha.',
          ),
        },
        { kind: K.Listen, word: '将来', options: ['将来', '今后', '回来'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 283〕 为了……而……: do something for a purpose',
              id: '〔四级 283〕 为了……而……: melakukan sesuatu demi tujuan',
            },
            pattern: '为了 + purpose + 而 + action',
            rule: {
              en: 'Put the purpose after 为了 and the action after 而: 为了梦想而努力 "work hard for a dream". 而 links the purpose to the action and makes the sentence sound more formal than 为了……，……',
              id: 'Letakkan tujuan setelah 为了 dan tindakan setelah 而: 为了梦想而努力 "berusaha demi impian". 而 menghubungkan tujuan dengan tindakan dan membuat kalimat lebih formal daripada 为了……，……',
            },
            examples: [
              say(
                ['她', '为了', '梦想', '而', '努力', '学习', '中文', '。'],
                'She studies Chinese hard for her dream.',
                'Ia belajar bahasa Mandarin dengan giat demi impiannya.',
              ),
              say(
                ['很', '多', '人', '为了', '工作', '而', '来', '北京', '。'],
                'Many people come to Beijing for work.',
                'Banyak orang datang ke Beijing demi pekerjaan.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '为了', '目标', '而', '努力', '。'],
            'We work hard for our goal.',
            'Kami berusaha demi tujuan kami.',
          ),
          distractors: ['因为', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '将来', '想', '做', '什么', '？'],
            'What do you want to do in the future?',
            'Kelak kamu ingin melakukan apa?',
          ),
          options: [
            say(
              ['我', '想', '在', '中国', '公司', '工作', '。'],
              'I want to work for a Chinese company.',
              'Saya ingin bekerja di perusahaan Tiongkok.',
            ),
            say(['我', '昨天', '很', '忙', '。'], 'I was busy yesterday.', 'Kemarin saya sibuk.'),
            say(['我', '是', '坐', '地铁', '来', '的', '。'], 'I came by subway.', 'Saya datang naik kereta bawah tanah.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '梦想', options: ['mèngxiǎng', 'méngxiǎng', 'mèngxiāng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '的', '梦想', '是', '在', '中国', '公司', '工作', '。'],
            'My dream is to work for a Chinese company.',
            'Impian saya adalah bekerja di perusahaan Tiongkok.',
          ),
        },
        { kind: K.Write, word: '梦想', char: '梦' },
        { kind: K.Match, words: ['梦想', '理想', '目标', '将来', '今后'] },
      ],
    },
    {
      id: 'hsk4-u35-l2',
      title: { en: 'Reaching the goal', id: 'Mencapai target' },
      teaches: ['达到', '目的', '最终', '眼前'],
      exercises: [
        {
          kind: K.NewWord,
          word: '达到',
          example: say(
            ['努力', '了', '一', '年', '，', '她', '达到', '了', '目标', '。'],
            'After a year of hard work, she reached her goal.',
            'Setelah berusaha setahun, ia mencapai targetnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '目的',
          example: say(
            ['你', '来', '北京', '的', '目的', '是', '什么', '？'],
            'What is your purpose in coming to Beijing?',
            'Apa tujuanmu datang ke Beijing?',
          ),
        },
        { kind: K.ChooseMeaning, word: '目的', options: ['目的', '眼前', '最终'] },
        {
          kind: K.NewWord,
          word: '最终',
          example: say(
            ['他们', '最终', '完成', '了', '任务', '。'],
            'In the end they completed the task.',
            'Akhirnya mereka menyelesaikan tugas itu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '眼前',
          example: say(
            ['机会', '就', '在', '眼前', '，', '别', '放弃', '。'],
            "The chance is right in front of you — don't give up.",
            'Kesempatan ada di depan mata, jangan menyerah.',
          ),
        },
        { kind: K.ChooseHanzi, word: '最终', options: ['最终', '最后', '眼前'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 336〕 不……也……: even without …, still …', id: '〔四级 336〕 不……也……: walau tidak …, tetap …' },
            pattern: '不 + A + 也 + 要 / 得 + B',
            rule: {
              en: 'A short way to say "even if I don’t A, I will still B": 不睡觉也要做完 "I’ll finish it even if I don’t sleep." It shows strong determination, or that something must be done anyway.',
              id: 'Cara singkat untuk mengatakan "walaupun tidak A, tetap B": 不睡觉也要做完 "Walau tidak tidur, tetap harus selesai." Pola ini menunjukkan tekad kuat, atau sesuatu tetap harus dilakukan.',
            },
            examples: [
              say(
                ['今天', '晚上', '不', '睡觉', '也', '要', '把', '任务', '完成', '。'],
                "Tonight I'll finish the task even if I don't sleep.",
                'Malam ini walau tidak tidur, tugas harus selesai.',
              ),
              say(
                ['你', '不', '想', '做', '也', '要', '做', '。'],
                "Even if you don't want to, you still have to do it.",
                'Walau tidak mau, kamu tetap harus mengerjakannya.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '不', '睡觉', '也', '要', '做', '完', '。'],
            "I'll finish it even if I don't sleep.",
            'Walau tidak tidur, saya tetap akan menyelesaikannya.',
          ),
          distractors: ['都', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['你', '来', '中国', '的', '目的', '是', '什么', '？'],
            'What is your purpose in coming to China?',
            'Apa tujuanmu datang ke Tiongkok?',
          ),
          options: [
            say(['我', '的', '手机', '坏', '了', '。'], 'My phone is broken.', 'Ponsel saya rusak.'),
            say(
              ['我', '来', '学习', '中文', '，', '也', '想', '找', '工作', '。'],
              'I came to study Chinese, and I also want to find a job.',
              'Saya datang untuk belajar bahasa Mandarin, dan juga ingin mencari pekerjaan.',
            ),
            say(['我', '最终', '没有', '去', '。'], "In the end I didn't go.", 'Akhirnya saya tidak pergi.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '达到', options: ['dádào', 'dàdào', 'dádǎo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['她', '最终', '达到', '了', '目标', '。'],
            'In the end she reached her goal.',
            'Akhirnya ia mencapai targetnya.',
          ),
        },
        { kind: K.Write, word: '目的', char: '目' },
        { kind: K.Match, words: ['达到', '目的', '最终', '眼前', '目标'] },
      ],
    },
    {
      id: 'hsk4-u35-l3',
      title: { en: 'Lighter and stronger', id: 'Lebih ringan, lebih kuat' },
      teaches: ['加强', '减轻', '降低', '减'],
      exercises: [
        {
          kind: K.NewWord,
          word: '加强',
          example: say(
            ['我们', '要', '加强', '口语', '练习', '。'],
            'We need to do more speaking practice.',
            'Kita perlu memperkuat latihan berbicara.',
          ),
        },
        {
          kind: K.NewWord,
          word: '减轻',
          example: say(
            ['大家', '一起', '做', '，', '可以', '减轻', '她', '的', '压力', '。'],
            'If everyone does it together, it can ease her pressure.',
            'Kalau semua mengerjakannya bersama, tekanannya bisa berkurang.',
          ),
        },
        { kind: K.Listen, word: '减轻', options: ['减轻', '加强', '年轻'] },
        {
          kind: K.NewWord,
          word: '降低',
          example: say(
            ['为了', '卖', '得', '更', '多', '，', '公司', '降低', '了', '价格', '。'],
            'To sell more, the company lowered its prices.',
            'Agar lebih laku, perusahaan menurunkan harga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '减',
          example: say(
            ['十', '减', '三', '是', '七', '。'],
            'Ten minus three is seven.',
            'Sepuluh dikurangi tiga sama dengan tujuh.',
          ),
        },
        { kind: K.ChooseMeaning, word: '降低', options: ['降低', '加强', '减轻'] },
        {
          kind: K.Build,
          sentence: say(
            ['大家', '帮忙', '，', '可以', '减轻', '她', '的', '压力', '。'],
            "With everyone's help, her pressure can be eased.",
            'Dengan bantuan semua orang, tekanannya bisa berkurang.',
          ),
          distractors: ['加强', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['我', '的', '压力', '太', '大', '了', '。'],
            "I'm under too much pressure.",
            'Tekanan saya terlalu besar.',
          ),
          options: [
            say(['十', '减', '三', '是', '七', '。'], 'Ten minus three is seven.', 'Sepuluh dikurangi tiga sama dengan tujuh.'),
            say(
              ['我们', '一起', '做', '，', '减轻', '你', '的', '压力', '。'],
              "Let's do it together and ease your pressure.",
              'Ayo kita kerjakan bersama untuk meringankan tekananmu.',
            ),
            say(['公司', '降低', '了', '价格', '。'], 'The company lowered its prices.', 'Perusahaan menurunkan harga.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '降低', options: ['jiàngdī', 'jiāngdī', 'jiàngdí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '要', '加强', '口语', '练习', '。'],
            'We need to do more speaking practice.',
            'Kita perlu memperkuat latihan berbicara.',
          ),
        },
        { kind: K.Write, word: '减', char: '减' },
        { kind: K.Match, words: ['加强', '减轻', '降低', '减'] },
      ],
    },
    {
      id: 'hsk4-u35-l4',
      title: { en: 'Worth it', id: 'Sepadan' },
      teaches: ['值得', '值', '人生', '骄傲'],
      exercises: [
        {
          kind: K.NewWord,
          word: '值得',
          example: say(
            ['这', '本', '书', '很', '值得', '看', '。'],
            'This book is well worth reading.',
            'Buku ini sangat layak dibaca.',
          ),
        },
        {
          kind: K.NewWord,
          word: '值',
          example: say(
            ['这个', '手机', '不', '值', '三', '千', '块', '。'],
            'This phone is not worth three thousand yuan.',
            'Ponsel ini tidak seharga tiga ribu yuan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '值得', options: ['值得', '骄傲', '人生'] },
        {
          kind: K.NewWord,
          word: '人生',
          example: say(
            ['在', '北京', '的', '这', '一', '年', '，', '对', '她', '的', '人生', '很', '重要', '。'],
            'This year in Beijing is very important in her life.',
            'Setahun di Beijing ini sangat penting bagi hidupnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '骄傲',
          example: say(
            ['女儿', '在', '中国', '工作', '，', '妈妈', '很', '骄傲', '。'],
            'Her daughter works in China, and her mother is very proud.',
            'Putrinya bekerja di Tiongkok, ibunya sangat bangga.',
          ),
        },
        { kind: K.Listen, word: '骄傲', options: ['骄傲', '教室', '学校'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 273〕 有的是: there are plenty of', id: '〔四级 273〕 有的是: ada banyak sekali' },
            pattern: 'thing + 有的是',
            rule: {
              en: 'Put 有的是 after something to say there is plenty of it, so there is no need to worry: 机会有的是 "there are plenty of chances". It usually comes at the end of the sentence.',
              id: 'Letakkan 有的是 setelah suatu benda untuk mengatakan jumlahnya banyak, jadi tidak perlu khawatir: 机会有的是 "kesempatan ada banyak sekali". Biasanya diletakkan di akhir kalimat.',
            },
            examples: [
              say(
                ['一', '次', '失败', '没关系', '，', '以后', '机会', '有的', '是', '。'],
                "One failure doesn't matter; there will be plenty of chances.",
                'Gagal sekali tidak apa-apa, kesempatan nanti ada banyak sekali.',
              ),
              say(
                ['北京', '好吃', '的', '东西', '有的', '是', '。'],
                'Beijing has plenty of good food.',
                'Di Beijing makanan enak ada banyak sekali.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['别', '着急', '，', '机会', '有的', '是', '。'],
            "Don't worry, there are plenty of chances.",
            'Jangan cemas, kesempatan ada banyak sekali.',
          ),
          distractors: ['没有', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['丽娜', '，', '你', '的', '任务', '成功', '了', '！'],
            'Rina, your task was a success!',
            'Rina, tugasmu berhasil!',
          ),
          options: [
            say(['这个', '手机', '不', '值', '钱', '。'], "This phone isn't worth much.", 'Ponsel ini tidak berharga.'),
            say(['十', '减', '三', '是', '七', '。'], 'Ten minus three is seven.', 'Sepuluh dikurangi tiga sama dengan tujuh.'),
            say(
              ['太', '好', '了', '！', '努力', '是', '值得', '的', '。'],
              'Great! The hard work was worth it.',
              'Bagus sekali! Usaha itu sepadan.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '人生', options: ['rénshēng', 'rěnshēng', 'rénshéng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['成功', '了', '也', '不', '要', '骄傲', '。'],
            "Even when you succeed, don't be arrogant.",
            'Walaupun berhasil, jangan sombong.',
          ),
        },
        { kind: K.Write, word: '值得', char: '值' },
        { kind: K.Match, words: ['值得', '值', '人生', '骄傲', '梦想'] },
      ],
    },
    {
      id: 'hsk4-u35-text',
      title: { en: 'Reading & writing: closer to my dream', id: 'Membaca & menulis: makin dekat dengan impian' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U35_TEXT },
        { kind: K.ReadPassage, passage: U35_TEXT, question: { prompt: say(['顾客', '为什么', '十分', '满意', '？'], 'Why was the customer very satisfied?', 'Kenapa pelanggan sangat puas?'), options: [say(['公司', '写', '的', '说明', '很', '清楚'], 'The company\'s explanation was very clear', 'Penjelasan perusahaan sangat jelas'),
          say(['东西', '很', '便宜'], 'The goods were cheap', 'Barangnya murah'),
          say(['丽娜', '去', '看', '他', '了'], 'Rina visited him', 'Rina mengunjunginya'),
          say(['东西', '早', '到', '了', '一', '个', '月'], 'The goods arrived a month early', 'Barangnya datang sebulan lebih awal')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U35_TEXT, question: { prompt: say(['明年', '顾客', '打算', '怎么', '做', '？'], 'What does the customer plan to do next year?', 'Apa rencana pelanggan tahun depan?'), options: [say(['不', '再', '买', '了'], 'Stop buying', 'Tidak membeli lagi'),
          say(['换', '一', '家', '公司'], 'Change companies', 'Ganti perusahaan'),
          say(['再', '买', '两', '倍', '的', '东西'], 'Buy twice as much', 'Membeli dua kali lipat'),
          say(['来', '北京', '参观'], 'Visit Beijing', 'Berkunjung ke Beijing')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U35_TEXT, question: { prompt: say(['丽娜', '从小', '有', '什么', '梦想', '？'], 'What dream has Rina had since she was little?', 'Apa impian Rina sejak kecil?'), options: [say(['做', '老师'], 'To be a teacher', 'Menjadi guru'),
          say(['去', '南方', '旅游'], 'To travel south', 'Berwisata ke selatan'),
          say(['开', '一', '家', '饭馆'], 'To open a restaurant', 'Membuka restoran'),
          say(['进', '中国', '公司', '工作'], 'To work for a Chinese company', 'Bekerja di perusahaan Tiongkok')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U35_TALK, question: { prompt: say(['丽娜', '觉得', '什么', '比', '钱', '更', '重要', '？'], 'What does Rina think matters more than money?', 'Menurut Rina apa yang lebih penting dari uang?'), options: [say(['休息'], 'Rest', 'Istirahat'),
          say(['学', '到', '的', '东西'], 'What she learned', 'Yang dia pelajari'),
          say(['朋友'], 'Friends', 'Teman'),
          say(['经理', '的', '表扬'], 'The manager\'s praise', 'Pujian manajer')], answer: 1 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U35_TALK, question: { prompt: say(['丽娜', '今后', '有', '什么', '打算', '？'], 'What are Rina\'s plans?', 'Apa rencana Rina ke depan?'), options: [say(['回', '雅加达', '休息'], 'Go back to Jakarta and rest', 'Pulang ke Jakarta dan istirahat'),
          say(['换', '一', '个', '专业'], 'Change her major', 'Ganti jurusan'),
          say(['加强', '中文', '，', '最终', '进', '中国', '公司', '工作'], 'Strengthen her Chinese and work for a Chinese company', 'Meningkatkan bahasa Mandarin dan bekerja di perusahaan Tiongkok'),
          say(['不', '再', '打工', '了'], 'Stop working part-time', 'Berhenti kerja paruh waktu')], answer: 2 }, part: { index: 2, of: 2 } },
        { kind: K.Order, items: [say(['丽娜', '的', '组', '完成', '了', '那', '项', '任务', '。'], 'Rina\'s team finished the task.', 'Tim Rina menyelesaikan tugas itu.'),
          say(['顾客', '收到', '东西', '以后', '十分', '满意', '。'], 'The customer was very satisfied with the goods.', 'Pelanggan sangat puas dengan barangnya.'),
          say(['公司', '今年', '的', '目标', '达到', '了', '。'], 'The company reached its target for the year.', 'Target perusahaan tahun ini tercapai.'),
          say(['经理', '在', '会_meeting', '上', '表扬', '了', '丽娜', '。'], 'The manager praised Rina at the meeting.', 'Manajer memuji Rina di rapat.'),
          say(['丽娜', '觉得', '离', '梦想', '越', '来', '越', '近', '了', '。'], 'Rina felt closer and closer to her dream.', 'Rina merasa makin dekat dengan impiannya.')], hint: { en: 'Put the story in order.', id: 'Urutkan ceritanya.' } },
        { kind: K.Compose, word: '值得', model: say(['这', '本', '书', '很', '有意思', '，', '值得', '看', '一', '看', '。'], 'This book is interesting and worth reading.', 'Buku ini menarik dan layak dibaca.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write about your dream: what is it, what goals have you set, and what are you doing for it now? Write at least 80 characters.', id: 'Tulis tentang impianmu: apa impianmu, target apa yang kamu tetapkan, dan apa yang kamu lakukan sekarang untuk itu? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['梦想', '目标', '为了'], checklist: [{ en: 'I said what my dream is.', id: 'Aku menyebutkan impianku.' }, { en: 'I named one goal (目标是……).', id: 'Aku menyebutkan satu target (目标是……).' }, { en: 'I said what I\'m doing for it (为了……).', id: 'Aku menyebutkan apa yang kulakukan untuk itu (为了……).' }], model: [say(['我', '的', '梦想', '是', '将来', '做', '一', '名', '翻译', '，', '帮', '中国', '人', '和', '印度尼西亚', '人', '交流', '。'], 'My dream is to become a translator one day and help Chinese and Indonesian people communicate.', 'Impianku kelak menjadi penerjemah dan membantu orang Tiongkok dan Indonesia berkomunikasi.'),
          say(['为了', '这个', '梦想', '，', '我', '每', '天', '都', '学习', '两', '个', '小时', '中文', '。'], 'For this dream I study Chinese two hours every day.', 'Demi impian itu aku belajar bahasa Mandarin dua jam setiap hari.'),
          say(['我', '今年', '的', '目标', '是', '通过', '中文', '考试', '。'], 'My goal this year is to pass my Chinese exam.', 'Targetku tahun ini lulus ujian bahasa Mandarin.'),
          say(['我', '还', '常常', '看', '中国', '电影', '，', '跟', '中国', '朋友', '聊', '天', '。'], 'I also often watch Chinese films and chat with Chinese friends.', 'Aku juga sering menonton film Tiongkok dan mengobrol dengan teman Tiongkok.'),
          say(['虽然', '很', '辛苦', '，', '但是', '我', '觉得', '很', '值得', '。'], 'It\'s hard work, but I think it\'s worth it.', 'Meski melelahkan, menurutku sepadan.')] },
      ],
    },
    {
      id: 'hsk4-u35-review',
      title: { en: 'Review: closer to the dream', id: 'Ulasan: makin dekat dengan impian' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '目标', options: ['目标', '目的', '理想'] },
        { kind: K.ChooseHanzi, word: '将来', options: ['将来', '今后', '眼前'] },
        { kind: K.Listen, word: '加强', options: ['加强', '降低', '值得'] },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            [
              '丽娜',
              '的',
              '梦想',
              '是',
              '在',
              '中国',
              '公司',
              '工作',
              '。',
              '为了',
              '这个',
              '目标',
              '，',
              '她',
              '每',
              '天',
              '努力',
              '学习',
              '中文',
              '。',
              '在',
              '海',
              '天',
              '公司',
              '打工',
              '的',
              '时候',
              '，',
              '她',
              '遇到',
              '了',
              '很',
              '多',
              '困难',
              '，',
              '但是',
              '没有',
              '放弃',
              '。',
              '最终',
              '，',
              '她',
              '的',
              '任务',
              '成功',
              '了',
              '，',
              '离',
              '梦想',
              '越',
              '来',
              '越',
              '近',
              '了',
              '。',
              '丽娜',
              '的',
              '梦想',
              '是',
              '什么',
              '？',
            ],
            "Rina's dream is to work for a Chinese company. For this goal she studies Chinese hard every day. While working part-time at Haitian Company she met many difficulties but did not give up. In the end her task succeeded, and she is getting closer and closer to her dream. What is Rina's dream?",
            'Impian Rina adalah bekerja di perusahaan Tiongkok. Demi tujuan ini ia belajar bahasa Mandarin dengan giat setiap hari. Saat bekerja paruh waktu di Perusahaan Haitian ia menemui banyak kesulitan, tetapi tidak menyerah. Akhirnya tugasnya berhasil, dan ia makin dekat dengan impiannya. Apa impian Rina?',
          ),
          options: [
            say(['她', '想', '做', '老师', '。'], 'She wants to be a teacher.', 'Ia ingin menjadi guru.'),
            say(
              ['她', '想', '在', '中国', '公司', '工作', '。'],
              'She wants to work for a Chinese company.',
              'Ia ingin bekerja di perusahaan Tiongkok.',
            ),
            say(['她', '想', '回', '家', '。'], 'She wants to go home.', 'Ia ingin pulang.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '为了', '梦想', '而', '努力', '。'],
            'She works hard for her dream.',
            'Ia berusaha demi impiannya.',
          ),
          distractors: ['因为', '也'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '今后', '的', '目标', '是', '什么', '？'],
            'What is your goal from now on?',
            'Apa targetmu ke depannya?',
          ),
          options: [
            say(
              ['我', '想', '加强', '口语', '，', '将来', '做', '翻译', '。'],
              'I want to improve my speaking and become a translator in the future.',
              'Saya ingin memperkuat kemampuan berbicara, kelak menjadi penerjemah.',
            ),
            say(['这', '本', '书', '很', '值得', '看', '。'], 'This book is worth reading.', 'Buku ini layak dibaca.'),
            say(['十', '减', '三', '是', '七', '。'], 'Ten minus three is seven.', 'Sepuluh dikurangi tiga sama dengan tujuh.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '目标', options: ['mùbiāo', 'mǔbiāo', 'mùbiǎo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['为了', '理想', '而', '努力', '的', '人生', '很', '值得', '。'],
            'A life spent working towards an ideal is well worth it.',
            'Hidup yang diisi dengan berusaha demi cita-cita sangat berharga.',
          ),
        },
        { kind: K.Write, word: '目标', char: '标' },
        { kind: K.Match, words: ['梦想', '目标', '达到', '值得', '骄傲'] },
      ],
    },
  ],
};
