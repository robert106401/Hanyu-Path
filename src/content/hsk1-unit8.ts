import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT8 teaches the parts of the day and daily routines, with the
 * level-1 grammar of the 2025 syllabus assigned to this unit: 了 for a new
 * situation and for a finished action, separable verbs, 什么时候, 太…了 and
 * actions in progress with (正)在…呢. Story: a day in Rina's life, alongside
 * her little brother at school and her mum at work. All text is original.
 */
export const HSK1_UNIT8: Unit = {
  id: 'hsk1-u8',
  level: 1,
  title: { en: 'Daily routine', id: 'Kegiatan sehari-hari' },
  scene: {
    en: 'Talk about your day: when you get up, eat, go to school or work, rest and go to bed',
    id: 'Bercerita tentang harimu: kapan bangun, makan, sekolah atau bekerja, istirahat, dan tidur',
  },
  goal: {
    en: 'I can talk about my day: when I get up, eat, go to school or work, rest and go to bed.',
    id: 'Saya bisa bercerita tentang hari saya: kapan bangun, makan, sekolah atau kerja, istirahat, dan tidur.',
  },
  emblem: '起床',
  lessons: [
    {
      id: 'hsk1-u8-l1',
      title: { en: 'Good morning', id: 'Selamat pagi' },
      teaches: ['早上', '起床', '早饭', '早', '了'],
      exercises: [
        { kind: K.NewWord, word: '早上', example: say(['早上', '七', '点'], "7 o'clock in the morning", 'pukul 7 pagi') },
        {
          kind: K.NewWord,
          word: '起床',
          example: say(
            ['丽娜', '早上', '六', '点', '起床', '。'],
            'Rina gets up at 6 in the morning.',
            'Rina bangun pukul 6 pagi.',
          ),
        },
        { kind: K.Listen, word: '起床', options: ['起床', '上课', '喜欢'] },
        {
          kind: K.NewWord,
          word: '早饭',
          example: say(['丽娜', '七', '点', '吃', '早饭', '。'], 'Rina has breakfast at 7.', 'Rina sarapan pukul 7.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '早上', '七', '点', '吃', '早饭', '。'],
            'I have breakfast at 7 in the morning.',
            'Saya sarapan pukul 7 pagi.',
          ),
          distractors: ['下午', '喝'],
        },
        { kind: K.NewWord, word: '早', example: say(['丽娜', '，', '早', '！'], 'Good morning, Rina!', 'Pagi, Rina!') },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['早', '！'], 'Morning!', 'Pagi!'),
          options: [
            say(['早', '！'], 'Morning!', 'Pagi!'),
            say(['再见', '！'], 'Goodbye!', 'Sampai jumpa!'),
            say(['不客气', '。'], "You're welcome.", 'Sama-sama.'),
          ],
          answer: 0,
        },
        { kind: K.NewWord, word: '了', example: say(['七', '点', '了', '。'], "It's 7 o'clock now.", 'Sudah pukul 7.') },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔一级 26、63〕 了 at the end: something has changed',
              id: '〔一级 26、63〕 了 di akhir: ada perubahan',
            },
            pattern: 'sentence + 了',
            rule: {
              en: 'Put 了 at the very end of a sentence to show that a situation is new or has changed: 七点了 means "it is 7 o\'clock now (time has moved on)". Ask 现在几点了？ when you notice time passing.',
              id: 'Letakkan 了 di akhir kalimat untuk menunjukkan keadaan yang baru atau sudah berubah: 七点了 berarti "sudah pukul 7". Tanyakan 现在几点了？ saat menyadari waktu sudah berjalan.',
            },
            examples: [
              say(['现在', '八', '点', '了', '。'], "It's 8 o'clock now.", 'Sekarang sudah pukul 8.'),
              say(['丽娜', '十', '九', '岁', '了', '。'], 'Rina is 19 now.', 'Rina sudah berumur 19 tahun.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['现在', '七', '点', '了', '。'], "It's 7 o'clock now.", 'Sekarang sudah pukul 7.'),
          distractors: ['吗', '号'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['现在', '几', '点', '了', '？'], 'What time is it now?', 'Sekarang sudah pukul berapa?'),
          options: [
            say(['我', '吃', '早饭', '。'], 'I am having breakfast.', 'Saya sarapan.'),
            say(['八', '点', '了', '。'], "It's 8 o'clock.", 'Sudah pukul 8.'),
            say(['今天', '星期', '三', '。'], 'Today is Wednesday.', 'Hari ini hari Rabu.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseMeaning, word: '早饭', options: ['早饭', '米饭', '饭店'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '早上', '几', '点', '起床', '？'],
            'What time do you get up in the morning?',
            'Kamu bangun pukul berapa pagi hari?',
          ),
          options: [
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(['今天', '星期', '一', '。'], 'Today is Monday.', 'Hari ini hari Senin.'),
            say(['我', '早上', '七', '点', '起床', '。'], 'I get up at 7 in the morning.', 'Saya bangun pukul 7 pagi.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '早', options: ['zāo', 'záo', 'zǎo'] },
        {
          kind: K.Speak,
          sentence: say(['我', '早上', '七', '点', '起床', '。'], 'I get up at 7 in the morning.', 'Saya bangun pukul 7 pagi.'),
        },
        { kind: K.Write, word: '早', char: '早' },
        { kind: K.Match, words: ['早上', '起床', '早', '早饭', '现在'] },
      ],
    },
    {
      id: 'hsk1-u8-l2',
      title: { en: 'School and work', id: 'Sekolah dan kerja' },
      teaches: ['上学', '上班', '下班', '时候'],
      exercises: [
        {
          kind: K.NewWord,
          word: '上学',
          example: say(
            ['丽娜', '的', '弟弟', '七', '点', '上学', '。'],
            "Rina's little brother goes to school at 7.",
            'Adik laki-laki Rina berangkat sekolah pukul 7.',
          ),
        },
        {
          kind: K.NewWord,
          word: '上班',
          example: say(['妈妈', '八', '点', '上班', '。'], 'Mum goes to work at 8.', 'Ibu berangkat kerja pukul 8.'),
        },
        { kind: K.Listen, word: '上班', options: ['上班', '上学', '上课'] },
        {
          kind: K.NewWord,
          word: '下班',
          example: say(
            ['妈妈', '下午', '五', '点', '下班', '。'],
            'Mum finishes work at 5 p.m.',
            'Ibu pulang kerja pukul 5 sore.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔一级 7〕 Verb + object words: 上班, 下班, 上课',
              id: '〔一级 7〕 Kata kerja + objek: 上班, 下班, 上课',
            },
            pattern: 'who + time + 上班 / 下班',
            rule: {
              en: 'Words like 上班 (go + shift), 下班 and 上课 already contain their own object, so nothing else goes after them. Say when before the word: 妈妈八点上班, never 上班八点. You will meet 睡觉 in this unit too: it works the same way.',
              id: 'Kata seperti 上班 (masuk + giliran kerja), 下班, dan 上课 sudah berisi objeknya sendiri, jadi tidak ada kata lain sesudahnya. Sebut waktunya sebelum kata itu: 妈妈八点上班, bukan 上班八点. 睡觉 di unit ini juga seperti itu.',
            },
            examples: [
              say(['我', '上午', '九', '点', '上课', '。'], 'I have class at 9 a.m.', 'Saya ada pelajaran pukul 9 pagi.'),
              say(
                ['妈妈', '八', '点', '上班', '，', '五', '点', '下班', '。'],
                'Mum starts work at 8 and finishes at 5.',
                'Ibu mulai kerja pukul 8 dan pulang pukul 5.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['妈妈', '八', '点', '上班', '。'], 'Mum goes to work at 8.', 'Ibu berangkat kerja pukul 8.'),
          distractors: ['上学', '是'],
        },
        { kind: K.NewWord, word: '时候', example: say(['什么', '时候', '？'], 'When?', 'Kapan?') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 8〕 Asking when: 什么时候', id: '〔一级 8〕 Bertanya kapan: 什么时候' },
            pattern: 'who + 什么时候 + action？',
            rule: {
              en: '什么时候 means "when". Put it where the time goes in the answer: after the person, before the action. To ask for an exact clock time, use 几点 in the same place.',
              id: '什么时候 berarti "kapan". Letakkan di tempat waktu dalam jawaban: setelah orangnya, sebelum kegiatannya. Untuk menanyakan jam yang tepat, pakai 几点 di posisi yang sama.',
            },
            examples: [
              say(['你', '什么', '时候', '上班', '？'], 'When do you go to work?', 'Kapan kamu berangkat kerja?'),
              say(
                ['弟弟', '什么', '时候', '上学', '？'],
                'When does her little brother go to school?',
                'Kapan adiknya berangkat sekolah?',
              ),
              say(['他', '七', '点', '上学', '。'], 'He goes to school at 7.', 'Dia berangkat sekolah pukul 7.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '妈妈', '什么', '时候', '下班', '？'],
            'When does your mum finish work?',
            'Kapan ibumu pulang kerja?',
          ),
          distractors: ['哪儿', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '什么', '时候', '上课', '？'], 'When do you have class?', 'Kapan kamu ada pelajaran?'),
          options: [
            say(['我', '上午', '九', '点', '上课', '。'], 'I have class at 9 a.m.', 'Saya ada pelajaran pukul 9 pagi.'),
            say(['我', '在', '学校', '。'], 'I am at school.', 'Saya di sekolah.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '下班', options: ['下班', '上班', '上课'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '妈妈', '什么', '时候', '上班', '？'],
            'When does your mum go to work?',
            'Kapan ibumu berangkat kerja?',
          ),
          options: [
            say(['她', '是', '医生', '。'], 'She is a doctor.', 'Dia dokter.'),
            say(['她', '八', '点', '上班', '。'], 'She goes to work at 8.', 'Dia berangkat kerja pukul 8.'),
            say(['她', '在', '家', '。'], 'She is at home.', 'Dia di rumah.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '上班', options: ['shàng bān', 'shàng bàn', 'shāng bān'] },
        {
          kind: K.Speak,
          sentence: say(
            ['妈妈', '八', '点', '上班', '，', '下午', '五', '点', '下班', '。'],
            'Mum goes to work at 8 and finishes at 5 p.m.',
            'Ibu berangkat kerja pukul 8 dan pulang pukul 5 sore.',
          ),
        },
        { kind: K.Write, word: '上班', char: '班' },
        { kind: K.Match, words: ['上学', '上班', '下班', '时候', '早上'] },
      ],
    },
    {
      id: 'hsk1-u8-l3',
      title: { en: 'Lunch break', id: 'Istirahat siang' },
      teaches: ['中午', '午饭', '小时', '分钟', '时间', '休息'],
      exercises: [
        { kind: K.NewWord, word: '中午', example: say(['中午', '十', '二', '点'], '12 noon', 'pukul 12 siang') },
        {
          kind: K.NewWord,
          word: '午饭',
          example: say(
            ['丽娜', '和', '李明', '中午', '吃', '午饭', '。'],
            'Rina and Li Ming have lunch at noon.',
            'Rina dan Li Ming makan siang pada tengah hari.',
          ),
        },
        { kind: K.Listen, word: '午饭', options: ['午饭', '早饭', '米饭'] },
        { kind: K.NewWord, word: '小时', example: say(['一', '个', '小时'], 'one hour', 'satu jam') },
        { kind: K.NewWord, word: '分钟', example: say(['十', '分钟'], 'ten minutes', 'sepuluh menit') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 12、14〕 两点 or 两个小时?', id: '〔一级 12、14〕 两点 atau 两个小时?' },
            pattern: 'number + 点/分 (clock time) · number + 个小时 / 分钟 (how long)',
            rule: {
              en: '点 and 分 tell you what time it is. 小时 and 分钟 tell you how long something lasts. Hours are counted with 个 (一个小时); minutes need no measure word (十分钟).',
              id: '点 dan 分 menyebut pukul berapa. 小时 dan 分钟 menyebut berapa lama. Jam dihitung dengan 个 (一个小时); menit tidak memakai kata satuan (十分钟).',
            },
            examples: [
              say(['现在', '两', '点', '十', '分', '。'], 'It is 2:10 now.', 'Sekarang pukul 2.10.'),
              say(
                ['一', '个', '小时', '有', '六', '十', '分钟', '。'],
                'An hour has sixty minutes.',
                'Satu jam ada enam puluh menit.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['一', '个', '小时', '有', '六', '十', '分钟', '。'],
            'An hour has sixty minutes.',
            'Satu jam ada enam puluh menit.',
          ),
          distractors: ['点', '分'],
        },
        {
          kind: K.NewWord,
          word: '时间',
          example: say(
            ['午饭', '时间', '有', '一', '个', '小时', '。'],
            'The lunch break is one hour.',
            'Waktu makan siang satu jam.',
          ),
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['午饭', '时间', '有', '几', '个', '小时', '？'],
            'How many hours is the lunch break?',
            'Waktu makan siang berapa jam?',
          ),
          options: [
            say(['十', '二', '点', '。'], "12 o'clock.", 'Pukul 12.'),
            say(['一', '个', '小时', '。'], 'One hour.', 'Satu jam.'),
            say(['中午', '。'], 'At noon.', 'Tengah hari.'),
          ],
          answer: 1,
        },
        {
          kind: K.NewWord,
          word: '休息',
          example: say(['妈妈', '星期天', '休息', '。'], 'Mum rests on Sundays.', 'Ibu beristirahat pada hari Minggu.'),
        },
        { kind: K.ChooseHanzi, word: '休息', options: ['休息', '时间', '午饭'] },
        {
          kind: K.Build,
          sentence: say(['你', '中午', '有', '时间', '吗', '？'], 'Are you free at noon?', 'Kamu ada waktu tengah hari?'),
          distractors: ['几', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '中午', '休息', '吗', '？'], 'Do you take a break at noon?', 'Apakah kamu istirahat tengah hari?'),
          options: [
            say(['我', '有', '一', '个', '妹妹', '。'], 'I have a younger sister.', 'Saya punya satu adik perempuan.'),
            say(
              ['休息', '，', '午饭', '时间', '有', '一', '个', '小时', '。'],
              'Yes, the lunch break is one hour.',
              'Ya, waktu makan siang satu jam.',
            ),
            say(['现在', '十', '二', '点', '。'], "It is 12 o'clock now.", 'Sekarang pukul 12.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '中午', options: ['zhōngwū', 'zhōngwú', 'zhōngwǔ'] },
        {
          kind: K.Speak,
          sentence: say(['中午', '我', '想', '休息', '。'], "At noon I'd like to rest.", 'Tengah hari saya ingin istirahat.'),
        },
        { kind: K.Write, word: '休息', char: '休' },
        { kind: K.Match, words: ['中午', '午饭', '小时', '分钟', '休息'] },
      ],
    },
    {
      id: 'hsk1-u8-l4',
      title: { en: 'Busy right now', id: 'Sedang sibuk' },
      teaches: ['忙', '太', '正在', '睡'],
      exercises: [
        { kind: K.NewWord, word: '忙', example: say(['妈妈', '很', '忙', '。'], 'Mum is very busy.', 'Ibu sangat sibuk.') },
        { kind: K.NewWord, word: '太', example: say(['太', '忙', '了', '！'], 'So busy!', 'Sibuk sekali!') },
        { kind: K.Listen, word: '忙', options: ['忙', '茶', '想'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 15〕 So …! 太 + adjective + 了', id: '〔一级 15〕 … sekali! 太 + kata sifat + 了' },
            pattern: '太 + adjective + 了 · 不太 + adjective',
            rule: {
              en: 'Wrap an adjective in 太…了 to say "so …!" or "too …!": 太忙了. With 不 in front, 不太 means "not very", a softer no than 不 on its own: 不太忙. Like 很, neither takes 是.',
              id: 'Apit kata sifat dengan 太…了 untuk mengatakan "… sekali!" atau "terlalu …!": 太忙了. Dengan 不 di depan, 不太 berarti "tidak terlalu", jawaban "tidak" yang lebih halus daripada 不 saja: 不太忙. Seperti 很, keduanya tidak memakai 是.',
            },
            examples: [
              say(['妈妈', '今天', '太', '忙', '了', '！'], 'Mum is so busy today!', 'Ibu sibuk sekali hari ini!'),
              say(['太', '好', '了', '！'], 'Great!', 'Bagus sekali!'),
              say(
                ['李明', '今天', '不', '太', '忙', '。'],
                "Li Ming isn't very busy today.",
                'Li Ming tidak terlalu sibuk hari ini.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['今天', '我', '太', '忙', '了', '！'], "I'm so busy today!", 'Hari ini saya sibuk sekali!'),
          distractors: ['是', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '忙', '吗', '？'], 'Are you busy?', 'Kamu sibuk?'),
          options: [
            say(['我', '不', '太', '忙', '。'], "I'm not very busy.", 'Saya tidak terlalu sibuk.'),
            say(['我', '是', '中国', '人', '。'], 'I am Chinese.', 'Saya orang Tiongkok.'),
            say(['两', '个', '小时', '。'], 'Two hours.', 'Dua jam.'),
          ],
          answer: 0,
        },
        {
          kind: K.NewWord,
          word: '正在',
          example: say(['妈妈', '正在', '上班', '。'], 'Mum is at work right now.', 'Ibu sedang bekerja.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔一级 17、64–66〕 Happening now: (正)在 … 呢',
              id: '〔一级 17、64–66〕 Sedang terjadi: (正)在 … 呢',
            },
            pattern: 'who + 正在/在 + verb (+ 呢)',
            rule: {
              en: 'Put 正在 or 在 before the verb for something going on right now. In speech people often add 呢 at the end, and 呢 alone after the verb can mean the same: 他喝茶呢. Ask 你在做什么？',
              id: 'Letakkan 正在 atau 在 sebelum kata kerja untuk kegiatan yang sedang berlangsung. Dalam percakapan sering ditambah 呢 di akhir, dan 呢 saja setelah kata kerja juga bisa berarti sama: 他喝茶呢. Tanyakan 你在做什么？',
            },
            examples: [
              say(['妈妈', '正在', '上班', '。'], 'Mum is at work right now.', 'Ibu sedang bekerja.'),
              say(['丽娜', '在', '吃', '早饭', '呢', '。'], 'Rina is having breakfast.', 'Rina sedang sarapan.'),
              say(['李明', '喝', '茶', '呢', '。'], 'Li Ming is drinking tea.', 'Li Ming sedang minum teh.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['你', '在', '做', '什么', '？'], 'What are you doing?', 'Kamu sedang apa?'),
          distractors: ['哪儿', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '在', '做', '什么', '呢', '？'], 'What are you doing?', 'Kamu sedang apa?'),
          options: [
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['我', '中午', '有', '时间', '。'], "I'm free at noon.", 'Saya ada waktu tengah hari.'),
            say(['我', '在', '吃', '午饭', '呢', '。'], "I'm having lunch.", 'Saya sedang makan siang.'),
          ],
          answer: 2,
        },
        { kind: K.ChooseMeaning, word: '正在', options: ['正在', '现在', '时候'] },
        {
          kind: K.NewWord,
          word: '睡',
          example: say(['我', '想', '睡', '了', '。'], "I'd like to go to sleep now.", 'Saya sudah ingin tidur.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['十', '一', '点', '了', '，', '我', '想', '睡', '了', '。'],
            "It's 11 now. I'd like to go to sleep.",
            'Sudah pukul 11, saya ingin tidur.',
          ),
          distractors: ['太', '吗'],
        },
        { kind: K.Tone, word: '忙', options: ['māng', 'máng', 'mǎng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['妈妈', '正在', '上班', '，', '她', '很', '忙', '。'],
            'Mum is at work right now; she is very busy.',
            'Ibu sedang bekerja, dia sangat sibuk.',
          ),
        },
        { kind: K.Write, word: '忙', char: '忙' },
        { kind: K.Match, words: ['忙', '太', '正在', '睡', '休息'] },
      ],
    },
    {
      id: 'hsk1-u8-l5',
      title: { en: 'Evenings and Sundays', id: 'Malam dan hari Minggu' },
      teaches: ['晚上', '晚饭', '晚', '睡觉', '星期日'],
      exercises: [
        { kind: K.NewWord, word: '晚上', example: say(['晚上', '八', '点'], "8 o'clock in the evening", 'pukul 8 malam') },
        {
          kind: K.NewWord,
          word: '晚饭',
          example: say(
            ['丽娜', '晚上', '七', '点', '吃', '晚饭', '。'],
            'Rina has dinner at 7 in the evening.',
            'Rina makan malam pukul 7 malam.',
          ),
        },
        { kind: K.Listen, word: '晚饭', options: ['晚饭', '午饭', '饭店'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 25、62〕 Verb + 了: it is done', id: '〔一级 25、62〕 Kata kerja + 了: sudah selesai' },
            pattern: 'who + verb + 了 + number + measure word + thing',
            rule: {
              en: 'Put 了 straight after the verb to show the action is finished, usually with how much: 喝了两杯茶 "drank two cups of tea". This is different from 了 at the end of a sentence, which shows a change: 八点了.',
              id: 'Letakkan 了 tepat setelah kata kerja untuk menunjukkan kegiatan sudah selesai, biasanya dengan jumlahnya: 喝了两杯茶 "sudah minum dua cangkir teh". Ini berbeda dengan 了 di akhir kalimat yang menunjukkan perubahan: 八点了.',
            },
            examples: [
              say(
                ['丽娜', '喝', '了', '两', '杯', '茶', '。'],
                'Rina drank two cups of tea.',
                'Rina sudah minum dua cangkir teh.',
              ),
              say(
                ['我', '今天', '吃', '了', '三', '个', '水果', '。'],
                'I ate three pieces of fruit today.',
                'Hari ini saya sudah makan tiga buah.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '喝', '了', '三', '杯', '水', '。'],
            'Li Ming drank three glasses of water.',
            'Li Ming sudah minum tiga gelas air.',
          ),
          distractors: ['个', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '今天', '喝', '了', '几', '杯', '茶', '？'],
            'How many cups of tea have you had today?',
            'Hari ini kamu sudah minum berapa cangkir teh?',
          ),
          options: [
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(['我', '喝', '了', '两', '杯', '。'], "I've had two cups.", 'Saya sudah minum dua cangkir.'),
            say(['两', '点', '了', '。'], "It's 2 o'clock.", 'Sudah pukul 2.'),
          ],
          answer: 1,
        },
        {
          kind: K.NewWord,
          word: '晚',
          example: say(
            ['十', '一', '点', '了', '，', '太', '晚', '了', '！'],
            "It's 11 already, so late!",
            'Sudah pukul 11, larut sekali!',
          ),
        },
        {
          kind: K.NewWord,
          word: '睡觉',
          example: say(
            ['丽娜', '晚上', '十', '一', '点', '睡觉', '。'],
            'Rina goes to bed at 11 at night.',
            'Rina tidur pukul 11 malam.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['太', '晚', '了', '，', '我', '想', '睡觉', '。'],
            "It's so late. I want to go to bed.",
            'Sudah larut sekali, saya ingin tidur.',
          ),
          distractors: ['很', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '晚上', '几', '点', '睡觉', '？'],
            'What time do you go to bed at night?',
            'Kamu tidur pukul berapa malam hari?',
          ),
          options: [
            say(['我', '晚上', '十', '一', '点', '睡觉', '。'], 'I go to bed at 11 at night.', 'Saya tidur pukul 11 malam.'),
            say(['我', '早上', '六', '点', '起床', '。'], 'I get up at 6 in the morning.', 'Saya bangun pukul 6 pagi.'),
            say(['我', '太', '忙', '了', '。'], "I'm so busy.", 'Saya sibuk sekali.'),
          ],
          answer: 0,
        },
        {
          kind: K.NewWord,
          word: '星期日',
          example: say(['妈妈', '星期日', '休息', '。'], 'Mum rests on Sunday.', 'Ibu beristirahat pada hari Minggu.'),
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['星期日', '你', '做', '什么', '？'], 'What do you do on Sunday?', 'Apa yang kamu lakukan hari Minggu?'),
          options: [
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['现在', '八', '点', '了', '。'], "It's 8 o'clock now.", 'Sekarang sudah pukul 8.'),
            say(['星期日', '我', '休息', '。'], 'On Sunday I rest.', 'Hari Minggu saya istirahat.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '晚', options: ['wān', 'wán', 'wǎn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '晚上', '十', '一', '点', '睡觉', '。'],
            'I go to bed at 11 at night.',
            'Saya tidur pukul 11 malam.',
          ),
        },
        { kind: K.Write, word: '晚', char: '晚' },
        { kind: K.Match, words: ['晚上', '晚饭', '晚', '睡觉', '星期日'] },
      ],
    },
    {
      id: 'hsk1-u8-review',
      title: { en: 'My day review', id: 'Ulasan hariku' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '起床', options: ['起床', '睡觉', '上班'] },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '早上', '六', '点', '半', '起床', '，', '七', '点', '吃', '早饭', '。'],
            'Rina gets up at 6:30 in the morning and has breakfast at 7.',
            'Rina bangun pukul 6.30 pagi dan sarapan pukul 7.',
          ),
          distractors: ['晚上', '睡'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '什么', '时候', '有', '时间', '？'], 'When are you free?', 'Kapan kamu ada waktu?'),
          options: [
            say(['我', '星期日', '有', '时间', '。'], "I'm free on Sunday.", 'Saya ada waktu hari Minggu.'),
            say(['我', '没有', '钱', '。'], "I don't have money.", 'Saya tidak punya uang.'),
            say(['我', '很', '喜欢', '。'], 'I like it a lot.', 'Saya sangat suka.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '上学', options: ['上学', '上班', '下班'] },
        {
          kind: K.Build,
          sentence: say(['我', '妈妈', '正在', '上班', '呢', '。'], 'My mum is at work right now.', 'Ibu saya sedang bekerja.'),
          distractors: ['了', '吗'],
        },
        { kind: K.Tone, word: '太', options: ['tāi', 'tái', 'tài'] },
        { kind: K.ChooseHanzi, word: '中午', options: ['中午', '上午', '下午'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '早上', '吃', '早饭', '吗', '？'],
            'Do you have breakfast in the morning?',
            'Kamu sarapan pagi hari?',
          ),
          options: [
            say(['我', '晚上', '吃', '晚饭', '。'], 'I have dinner in the evening.', 'Saya makan malam pada malam hari.'),
            say(['吃', '，', '我', '七', '点', '吃', '早饭', '。'], 'Yes, I have breakfast at 7.', 'Ya, saya sarapan pukul 7.'),
            say(['我', '太', '忙', '了', '。'], "I'm so busy.", 'Saya sibuk sekali.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '今天', '喝', '了', '两', '杯', '茶', '。'],
            "I've had two cups of tea today.",
            'Hari ini saya sudah minum dua cangkir teh.',
          ),
          distractors: ['个', '太'],
        },
        { kind: K.Listen, word: '晚', options: ['晚', '忙', '菜'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '早上', '七', '点', '起床', '，', '晚上', '十', '一', '点', '睡觉', '。'],
            'I get up at 7 in the morning and go to bed at 11 at night.',
            'Saya bangun pukul 7 pagi dan tidur pukul 11 malam.',
          ),
        },
        { kind: K.Write, word: '起床', char: '起' },
        { kind: K.Match, words: ['早饭', '午饭', '晚饭', '小时', '分钟'] },
      ],
    },
  ],
};
