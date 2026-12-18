import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT3 teaches dates, days of the week, clock times and saying when
 * something happens. Story: Rina plans her week with Li
 * Ming and Teacher Wang. All text is original.
 */
export const HSK1_UNIT3: Unit = {
  id: 'hsk1-u3',
  level: 1,
  title: { en: 'Dates & time', id: 'Tanggal & waktu' },
  scene: {
    en: 'Say the date, the day of the week and the time, and when you go to school',
    id: 'Menyebut tanggal, hari, dan jam, serta kapan kamu pergi ke sekolah',
  },
  goal: {
    en: 'I can say the date, the day of the week and the time, and say when I go to school.',
    id: 'Saya bisa menyebutkan tanggal, hari, dan jam, serta kapan saya pergi ke sekolah.',
  },
  emblem: '几点',
  lessons: [
    {
      id: 'hsk1-u3-l1',
      title: { en: "What's the date?", id: 'Tanggal berapa?' },
      teaches: ['月', '号', '今天', '明天', '昨天'],
      exercises: [
        { kind: K.NewWord, word: '月', example: say(['十', '二', '月'], 'December', 'Desember') },
        { kind: K.NewWord, word: '号', example: say(['十', '三', '号'], 'the 13th', 'tanggal 13') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 69〕 Dates go from big to small', id: '〔一级 69〕 Tanggal dari besar ke kecil' },
            pattern: 'number + 月 + number + 号',
            rule: {
              en: 'Months have no names, only numbers: 一月 is January, 十二月 is December. Say the month first and the day second. To ask, replace each number with 几.',
              id: 'Bulan tidak punya nama, hanya angka: 一月 adalah Januari, 十二月 adalah Desember. Sebut bulan dulu, lalu tanggalnya. Untuk bertanya, ganti setiap angka dengan 几.',
            },
            examples: [
              say(['一', '月', '一', '号'], 'January 1st', '1 Januari'),
              say(['十', '二', '月', '二', '十', '五', '号'], 'December 25th', '25 Desember'),
              say(['几', '月', '几', '号', '？'], 'What month and day?', 'Bulan dan tanggal berapa?'),
            ],
          },
        },
        { kind: K.Build, sentence: say(['八', '月', '十', '七', '号'], 'August 17th', '17 Agustus'), distractors: ['岁', '个'] },
        {
          kind: K.NewWord,
          word: '今天',
          example: say(['今天', '几', '月', '几', '号', '？'], "What's the date today?", 'Hari ini tanggal berapa?'),
        },
        {
          kind: K.Build,
          sentence: say(['今天', '几', '月', '几', '号', '？'], "What's the date today?", 'Hari ini tanggal berapa?'),
          distractors: ['岁', '是'],
        },
        { kind: K.NewWord, word: '明天' },
        {
          kind: K.NewWord,
          word: '昨天',
          example: say(['昨天', '十', '二', '号', '。'], 'Yesterday was the 12th.', 'Kemarin tanggal 12.'),
        },
        { kind: K.Listen, word: '明天', options: ['今天', '明天', '昨天'] },
        { kind: K.ChooseMeaning, word: '昨天', options: ['昨天', '今天', '今年'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['今天', '几', '月', '几', '号', '？'], "What's the date today?", 'Hari ini tanggal berapa?'),
          options: [
            say(['今天', '八', '月', '十', '七', '号', '。'], 'Today is August 17th.', 'Hari ini tanggal 17 Agustus.'),
            say(['我', '今年', '十', '七', '岁', '。'], 'I am 17 this year.', 'Tahun ini saya berumur 17 tahun.'),
            say(['我', '有', '一', '个', '哥哥', '。'], 'I have one older brother.', 'Saya punya satu kakak laki-laki.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '月', options: ['yuē', 'yué', 'yuè'] },
        {
          kind: K.Build,
          sentence: say(['明天', '五', '月', '一', '号', '。'], 'Tomorrow is May 1st.', 'Besok tanggal 1 Mei.'),
          distractors: ['昨天', '岁'],
        },
        {
          kind: K.Speak,
          sentence: say(['今天', '几', '月', '几', '号', '？'], "What's the date today?", 'Hari ini tanggal berapa?'),
        },
        { kind: K.Write, word: '月', char: '月' },
        { kind: K.Match, words: ['月', '号', '今天', '明天', '昨天'] },
      ],
    },
    {
      id: 'hsk1-u3-l2',
      title: { en: 'Days & dates', id: 'Hari & tanggal' },
      teaches: ['星期', '星期天', '的', '年', '日'],
      exercises: [
        { kind: K.NewWord, word: '星期', example: say(['星期', '一'], 'Monday', 'hari Senin') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 69〕 Weekdays are numbered too', id: '〔一级 69〕 Hari juga memakai angka' },
            pattern: '星期 + 一 … 六 · 星期天',
            rule: {
              en: 'Monday to Saturday are 星期 plus the numbers one to six. Sunday is the exception: 星期天. To ask which day it is, say 星期几.',
              id: 'Senin sampai Sabtu adalah 星期 ditambah angka satu sampai enam. Hari Minggu berbeda: 星期天. Untuk bertanya hari apa, katakan 星期几.',
            },
            examples: [
              say(['星期', '三'], 'Wednesday', 'hari Rabu'),
              say(['星期天'], 'Sunday', 'hari Minggu'),
              say(['今天', '星期', '几', '？'], 'What day is it today?', 'Hari ini hari apa?'),
            ],
          },
        },
        { kind: K.NewWord, word: '星期天' },
        {
          kind: K.Build,
          sentence: say(['今天', '星期', '几', '？'], 'What day is it today?', 'Hari ini hari apa?'),
          distractors: ['号', '月'],
        },
        {
          kind: K.Build,
          sentence: say(['明天', '星期', '五', '。'], 'Tomorrow is Friday.', 'Besok hari Jumat.'),
          distractors: ['号', '昨天'],
        },
        { kind: K.ChooseMeaning, word: '星期天', options: ['星期', '星期天', '今天'] },
        { kind: K.NewWord, word: '的', example: say(['我', '的', '老师'], 'my teacher', 'guru saya') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 24〕 的 shows who something belongs to', id: '〔一级 24〕 的 menunjukkan milik siapa' },
            pattern: 'owner + 的 + thing',
            rule: {
              en: 'Put 的 between the owner and what they own: 我的 is "my", 老师的 is "the teacher\'s". With close family, people usually drop it: 我哥哥.',
              id: 'Letakkan 的 di antara pemilik dan miliknya: 我的 berarti "milik saya", 老师的 berarti "milik guru". Untuk keluarga dekat, 的 biasanya dihilangkan: 我哥哥.',
            },
            examples: [
              say(['我', '的', '名字'], 'my name', 'nama saya'),
              say(['老师', '的', '学生'], "the teacher's student", 'murid guru'),
              say(['我', '妹妹'], 'my younger sister', 'adik perempuan saya'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '年',
          example: say(
            ['一', '年', '有', '十', '二', '个', '月', '。'],
            'A year has twelve months.',
            'Satu tahun ada dua belas bulan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '日',
          example: say(['十', '二', '月', '十', '三', '日'], 'December 13th (written style)', '13 Desember (gaya tulisan)'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 69〕 Year, month, day, weekday', id: '〔一级 69〕 Tahun, bulan, tanggal, hari' },
            pattern: '年 + 月 + 日/号 + 星期',
            rule: {
              en: 'Chinese dates go from the biggest unit to the smallest: year, month, day, then weekday. 日 is the written word for the day of the month; in speech people usually say 号.',
              id: 'Tanggal dalam bahasa Mandarin disusun dari satuan terbesar ke terkecil: tahun, bulan, tanggal, lalu hari. 日 adalah kata tulis untuk tanggal; dalam percakapan orang biasanya memakai 号.',
            },
            examples: [
              say(['十', '二', '月', '十', '三', '日', '，', '星期', '六'], 'Saturday, December 13th', 'Sabtu, 13 Desember'),
              say(
                ['一', '年', '有', '十', '二', '个', '月', '。'],
                'A year has twelve months.',
                'Satu tahun ada dua belas bulan.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '日', options: ['日', '二', '十'] },
        {
          kind: K.Build,
          sentence: say(['我', '的', '老师', '是', '中国', '人', '。'], 'My teacher is Chinese.', 'Guru saya orang Tiongkok.'),
          distractors: ['也', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['一', '年', '有', '几', '个', '月', '？'],
            'How many months are there in a year?',
            'Satu tahun ada berapa bulan?',
          ),
          options: [
            say(['今天', '星期', '三', '。'], 'Today is Wednesday.', 'Hari ini hari Rabu.'),
            say(['一', '年', '有', '十', '二', '个', '月', '。'], 'A year has twelve months.', 'Satu tahun ada dua belas bulan.'),
            say(['我', '今年', '十', '九', '岁', '。'], 'I am 19 this year.', 'Tahun ini saya berumur 19 tahun.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '年', options: ['niān', 'nián', 'niǎn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['今天', '是', '十', '二', '月', '十', '三', '日', '。'],
            'Today is December 13th.',
            'Hari ini tanggal 13 Desember.',
          ),
        },
        { kind: K.Write, word: '日', char: '日' },
        { kind: K.Match, words: ['星期', '星期天', '的', '年', '日'] },
      ],
    },
    {
      id: 'hsk1-u3-l3',
      title: { en: 'What time is it?', id: 'Jam berapa?' },
      teaches: ['点', '现在', '半', '分'],
      exercises: [
        { kind: K.NewWord, word: '点', example: say(['三', '点'], "3 o'clock", 'pukul 3') },
        { kind: K.NewWord, word: '现在', example: say(['现在', '八', '点', '。'], "It is 8 o'clock now.", 'Sekarang pukul 8.') },
        {
          kind: K.Build,
          sentence: say(['现在', '几', '点', '？'], 'What time is it now?', 'Sekarang jam berapa?'),
          distractors: ['号', '岁'],
        },
        { kind: K.NewWord, word: '半', example: say(['九', '点', '半'], 'half past nine', 'pukul setengah sepuluh (9.30)') },
        { kind: K.NewWord, word: '分', example: say(['七', '点', '十', '分'], 'ten past seven', 'pukul 7 lewat 10') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 70〕 Telling the time', id: '〔一级 70〕 Menyebut waktu' },
            pattern: 'number + 点 + number + 分',
            rule: {
              en: "Say the hour with 点, then the minutes with 分. For half past, use 半 instead of 三十分. Two o'clock is 两点, not 二点.",
              id: 'Sebut jam dengan 点, lalu menit dengan 分. Untuk lewat setengah jam, pakai 半, bukan 三十分. Pukul dua adalah 两点, bukan 二点.',
            },
            examples: [
              say(['两', '点'], "2 o'clock", 'pukul 2'),
              say(['六', '点', '半'], 'half past six', 'pukul 6.30'),
              say(['十', '点', '二', '十', '分'], 'twenty past ten', 'pukul 10.20'),
            ],
          },
        },
        { kind: K.Listen, word: '点', options: ['点', '分', '半'] },
        { kind: K.ChooseMeaning, word: '半', options: ['半', '分', '点'] },
        {
          kind: K.Build,
          sentence: say(['现在', '两', '点', '半', '。'], 'It is half past two now.', 'Sekarang pukul 2.30.'),
          distractors: ['二', '号'],
        },
        {
          kind: K.Build,
          sentence: say(['现在', '十', '一', '点', '四', '十', '分', '。'], 'It is 11:40 now.', 'Sekarang pukul 11.40.'),
          distractors: ['半', '月'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['现在', '几', '点', '？'], 'What time is it now?', 'Sekarang jam berapa?'),
          options: [
            say(['今天', '四', '月', '十', '五', '号', '。'], 'Today is April 15th.', 'Hari ini tanggal 15 April.'),
            say(['今天', '星期', '四', '。'], 'Today is Thursday.', 'Hari ini hari Kamis.'),
            say(['现在', '四', '点', '十', '五', '分', '。'], 'It is 4:15 now.', 'Sekarang pukul 4.15.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '半', options: ['bān', 'bǎn', 'bàn'] },
        { kind: K.Speak, sentence: say(['现在', '三', '点', '半', '。'], 'It is half past three now.', 'Sekarang pukul 3.30.') },
        { kind: K.Write, word: '分', char: '分' },
        { kind: K.Match, words: ['现在', '点', '半', '分', '今天'] },
      ],
    },
    {
      id: 'hsk1-u3-l4',
      title: { en: 'Off to school', id: 'Pergi ke sekolah' },
      teaches: ['上午', '下午', '去', '学校', '上课'],
      exercises: [
        { kind: K.NewWord, word: '上午', example: say(['上午', '九', '点'], '9 in the morning', 'pukul 9 pagi') },
        { kind: K.NewWord, word: '下午', example: say(['下午', '三', '点'], '3 in the afternoon', 'pukul 3 sore') },
        { kind: K.Listen, word: '下午', options: ['上午', '下午', '现在'] },
        {
          kind: K.NewWord,
          word: '去',
          example: say(['我', '去', '中国', '。'], 'I am going to China.', 'Saya pergi ke Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '学校',
          example: say(['我', '去', '学校', '。'], 'I am going to school.', 'Saya pergi ke sekolah.'),
        },
        {
          kind: K.Build,
          sentence: say(['我', '明天', '去', '学校', '。'], 'I am going to school tomorrow.', 'Besok saya pergi ke sekolah.'),
          distractors: ['是', '的'],
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 69、70〕 Time comes before the action', id: '〔一级 69、70〕 Waktu disebut sebelum kegiatan' },
            pattern: 'who + when + action',
            rule: {
              en: 'Say when something happens before the verb, never at the end. Stack time words from big to small: day, then morning or afternoon, then the clock time.',
              id: 'Sebutkan waktunya sebelum kata kerja, bukan di akhir kalimat. Susun keterangan waktu dari besar ke kecil: hari, lalu pagi atau sore, lalu jamnya.',
            },
            examples: [
              say(
                ['我', '下午', '去', '学校', '。'],
                'I go to school in the afternoon.',
                'Saya pergi ke sekolah pada sore hari.',
              ),
              say(
                ['他', '明天', '上午', '八', '点', '去', '学校', '。'],
                'He goes to school at 8 tomorrow morning.',
                'Dia pergi ke sekolah besok pukul 8 pagi.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '上课',
          example: say(['我', '上午', '上课', '。'], 'I have class in the morning.', 'Saya ada pelajaran pada pagi hari.'),
        },
        { kind: K.ChooseHanzi, word: '学校', options: ['学生', '学校', '老师'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '上午', '八', '点', '上课', '。'],
            'I have class at 8 in the morning.',
            'Saya ada pelajaran pukul 8 pagi.',
          ),
          distractors: ['下午', '号'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '明天', '几', '点', '去', '学校', '？'],
            'What time do you go to school tomorrow?',
            'Besok kamu pergi ke sekolah jam berapa?',
          ),
          options: [
            say(
              ['我', '明天', '上午', '七', '点', '半', '去', '学校', '。'],
              'I go to school at 7:30 tomorrow morning.',
              'Besok saya pergi ke sekolah pukul 7.30 pagi.',
            ),
            say(['我', '的', '学校', '很', '好', '。'], 'My school is very good.', 'Sekolah saya sangat bagus.'),
            say(['明天', '星期', '一', '。'], 'Tomorrow is Monday.', 'Besok hari Senin.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '去', options: ['qū', 'qǔ', 'qù'] },
        {
          kind: K.Build,
          sentence: say(
            ['你', '下午', '几', '点', '上课', '？'],
            'What time is your class in the afternoon?',
            'Sore ini kamu ada pelajaran jam berapa?',
          ),
          distractors: ['号', '去'],
        },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '明天', '上午', '去', '学校', '。'],
            'I am going to school tomorrow morning.',
            'Besok pagi saya pergi ke sekolah.',
          ),
        },
        { kind: K.Write, word: '去', char: '去' },
        { kind: K.Match, words: ['上午', '下午', '去', '学校', '上课'] },
      ],
    },
    {
      id: 'hsk1-u3-review',
      title: { en: 'Time review', id: 'Ulasan waktu' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '昨天', options: ['明天', '昨天', '今天'] },
        {
          kind: K.Build,
          sentence: say(['今天', '是', '星期天', '。'], 'Today is Sunday.', 'Hari ini hari Minggu.'),
          distractors: ['号', '点'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['明天', '星期', '几', '？'], 'What day is it tomorrow?', 'Besok hari apa?'),
          options: [
            say(['明天', '六', '号', '。'], 'Tomorrow is the 6th.', 'Besok tanggal 6.'),
            say(['明天', '星期', '六', '。'], 'Tomorrow is Saturday.', 'Besok hari Sabtu.'),
            say(['现在', '六', '点', '。'], "It is 6 o'clock now.", 'Sekarang pukul 6.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseMeaning, word: '下午', options: ['上午', '下午', '现在'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '星期', '一', '上午', '九', '点', '上课', '。'],
            'I have class at 9 on Monday morning.',
            'Saya ada pelajaran hari Senin pukul 9 pagi.',
          ),
          distractors: ['下午', '号'],
        },
        { kind: K.Tone, word: '号', options: ['hāo', 'háo', 'hào'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '学校', '是', '中国', '学校', '。'],
            'My school is a Chinese school.',
            'Sekolah saya sekolah Tiongkok.',
          ),
          distractors: ['岁', '星期'],
        },
        { kind: K.Listen, word: '学校', options: ['学校', '学生', '上课'] },
        { kind: K.ChooseHanzi, word: '现在', options: ['现在', '再见', '今天'] },
        {
          kind: K.Speak,
          sentence: say(
            ['今天', '星期', '五', '，', '我', '下午', '去', '学校', '。'],
            'Today is Friday; I go to school in the afternoon.',
            'Hari ini hari Jumat; sore ini saya pergi ke sekolah.',
          ),
        },
        { kind: K.Write, word: '今天', char: '天' },
        { kind: K.Match, words: ['月', '星期', '点', '学校', '年'] },
      ],
    },
  ],
};
