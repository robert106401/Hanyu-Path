import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT8 teaches the parts of the day, daily routines, asking when with
 * 什么时候, telling the time with 差, and saying how busy or tired you are with 太…了 and 不太.
 * Story: a day in Rina's life, from getting up to going to bed, alongside her
 * little brother at school and her mum at work. All text is original.
 */
export const HSK1_UNIT8: Unit = {
  id: 'hsk1-u8',
  level: 1,
  title: { en: 'Daily routine', id: 'Kegiatan sehari-hari' },
  scene: {
    en: 'Talk about your day: when you get up, eat, go to school or work, rest and go to bed',
    id: 'Bercerita tentang harimu: kapan bangun, makan, sekolah atau bekerja, istirahat, dan tidur',
  },
  emblem: '起床',
  lessons: [
    {
      id: 'hsk1-u8-l1',
      title: { en: 'Good morning', id: 'Selamat pagi' },
      teaches: ['早上', '起床', '早饭', '起', '起来', '早'],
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
          kind: K.Grammar,
          card: {
            title: { en: 'Telling your day in order', id: 'Menceritakan harimu secara berurutan' },
            pattern: 'who + time + action，time + action',
            rule: {
              en: 'Time words always come before the action, from big to small: 早上 + 六点 + 起床. To tell a day, give each step its own time. You may also open the sentence with the time and a comma: 早上六点，我起床. Never put the time after the verb.',
              id: 'Keterangan waktu selalu sebelum kegiatan, dari besar ke kecil: 早上 + 六点 + 起床. Untuk menceritakan hari, beri setiap kegiatan waktunya sendiri. Kalimat juga boleh dibuka dengan waktu dan koma: 早上六点，我起床. Jangan meletakkan waktu setelah kata kerja.',
            },
            examples: [
              say(
                ['我', '早上', '六', '点', '半', '起床', '，', '七', '点', '吃', '早饭', '。'],
                'I get up at 6:30 in the morning and have breakfast at 7.',
                'Saya bangun pukul 6.30 pagi dan sarapan pukul 7.',
              ),
              say(
                ['早上', '七', '点', '，', '丽娜', '吃', '早饭', '。'],
                'At 7 in the morning, Rina has breakfast.',
                'Pukul 7 pagi, Rina sarapan.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '早上', '七', '点', '吃', '早饭', '。'],
            'I have breakfast at 7 in the morning.',
            'Saya sarapan pukul 7 pagi.',
          ),
          distractors: ['上午', '喝'],
        },
        { kind: K.NewWord, word: '起', example: say(['我', '七', '点', '起', '。'], 'I get up at 7.', 'Saya bangun pukul 7.') },
        {
          kind: K.NewWord,
          word: '起来',
          example: say(['妈妈', '叫', '丽娜', '起来', '。'], 'Mum tells Rina to get up.', 'Ibu menyuruh Rina bangun.'),
        },
        { kind: K.NewWord, word: '早', example: say(['丽娜', '，', '早', '！'], 'Good morning, Rina!', 'Pagi, Rina!') },
        { kind: K.ChooseMeaning, word: '早饭', options: ['早饭', '米饭', '饭店'] },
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
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '早上', '几', '点', '起床', '？'],
            'What time do you get up in the morning?',
            'Kamu bangun pukul berapa pagi hari?',
          ),
          options: [
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(['我', '早上', '七', '点', '起床', '。'], 'I get up at 7 in the morning.', 'Saya bangun pukul 7 pagi.'),
            say(['今天', '星期', '三', '。'], 'Today is Wednesday.', 'Hari ini hari Rabu.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['早上', '六', '点', '，', '我', '起床', '。'],
            'At 6 in the morning, I get up.',
            'Pukul 6 pagi, saya bangun.',
          ),
          distractors: ['下午', '是'],
        },
        { kind: K.Tone, word: '起', options: ['qī', 'qí', 'qǐ'] },
        {
          kind: K.Speak,
          sentence: say(['我', '早上', '七', '点', '起床', '。'], 'I get up at 7 in the morning.', 'Saya bangun pukul 7 pagi.'),
        },
        { kind: K.Write, word: '早', char: '早' },
        { kind: K.Match, words: ['早上', '起床', '起来', '早', '早饭'] },
      ],
    },
    {
      id: 'hsk1-u8-l2',
      title: { en: 'School and work', id: 'Sekolah dan kerja' },
      teaches: ['上学', '放学', '上班', '下班', '时候', '差'],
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
          word: '放学',
          example: say(
            ['弟弟', '下午', '两', '点', '放学', '。'],
            'Her little brother finishes school at 2 p.m.',
            'Adiknya pulang sekolah pukul 2 siang.',
          ),
        },
        { kind: K.Listen, word: '放学', options: ['放学', '上学', '上课'] },
        {
          kind: K.NewWord,
          word: '上班',
          example: say(['妈妈', '八', '点', '上班', '。'], 'Mum goes to work at 8.', 'Ibu berangkat kerja pukul 8.'),
        },
        {
          kind: K.NewWord,
          word: '下班',
          example: say(
            ['妈妈', '下午', '五', '点', '下班', '。'],
            'Mum finishes work at 5 p.m.',
            'Ibu pulang kerja pukul 5 sore.',
          ),
        },
        { kind: K.NewWord, word: '时候', example: say(['什么', '时候', '？'], 'When?', 'Kapan?') },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Asking when: 什么时候', id: 'Bertanya kapan: 什么时候' },
            pattern: 'who + 什么时候 + action？',
            rule: {
              en: '什么时候 means "when". Put it where the time goes in the answer: after the person, before the action. To ask for an exact clock time, use 几点 in the same place.',
              id: '什么时候 berarti "kapan". Letakkan di tempat waktu dalam jawaban: setelah orangnya, sebelum kegiatannya. Untuk menanyakan jam yang tepat, pakai 几点 di posisi yang sama.',
            },
            examples: [
              say(['你', '什么', '时候', '上班', '？'], 'When do you go to work?', 'Kapan kamu berangkat kerja?'),
              say(
                ['弟弟', '什么', '时候', '放学', '？'],
                'When does her little brother finish school?',
                'Kapan adiknya pulang sekolah?',
              ),
              say(['他', '下午', '两', '点', '放学', '。'], 'He finishes school at 2 p.m.', 'Dia pulang sekolah pukul 2 siang.'),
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
        {
          kind: K.NewWord,
          word: '差',
          example: say(['差', '五', '分', '八', '点'], 'five to eight (7:55)', 'pukul 8 kurang 5 menit (7.55)'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Minutes to the hour: 差', id: 'Menit sebelum jam: 差' },
            pattern: '差 + minutes + 分 + next hour + 点',
            rule: {
              en: 'When it is a few minutes before the hour, say 差, then the missing minutes, then the coming hour: 差五分八点 is 7:55. Saying 七点五十五分 is also correct.',
              id: 'Jika beberapa menit sebelum jam tepat, katakan 差, lalu menit yang kurang, lalu jam berikutnya: 差五分八点 adalah 7.55. 七点五十五分 juga benar.',
            },
            examples: [
              say(
                ['现在', '差', '五', '分', '九', '点', '。'],
                'It is five to nine (8:55) now.',
                'Sekarang pukul 9 kurang 5 menit (8.55).',
              ),
              say(['差', '十', '分', '十', '二', '点'], 'ten to twelve (11:50)', 'pukul 12 kurang 10 menit (11.50)'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '差', options: ['差', '半', '分'] },
        {
          kind: K.Build,
          sentence: say(
            ['现在', '差', '五', '分', '八', '点', '。'],
            'It is five to eight now.',
            'Sekarang pukul 8 kurang 5 menit.',
          ),
          distractors: ['半', '号'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['现在', '几', '点', '？'], 'What time is it now?', 'Sekarang jam berapa?'),
          options: [
            say(['我', '下午', '上班', '。'], 'I go to work in the afternoon.', 'Saya berangkat kerja sore hari.'),
            say(['今天', '星期', '一', '。'], 'Today is Monday.', 'Hari ini hari Senin.'),
            say(['现在', '差', '十', '分', '三', '点', '。'], 'It is ten to three now.', 'Sekarang pukul 3 kurang 10 menit.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '差', options: ['chā', 'chá', 'chà'] },
        {
          kind: K.Speak,
          sentence: say(
            ['妈妈', '八', '点', '上班', '，', '下午', '五', '点', '下班', '。'],
            'Mum goes to work at 8 and finishes at 5 p.m.',
            'Ibu berangkat kerja pukul 8 dan pulang pukul 5 sore.',
          ),
        },
        { kind: K.Write, word: '上班', char: '班' },
        { kind: K.Match, words: ['上学', '放学', '上班', '下班', '时候'] },
      ],
    },
    {
      id: 'hsk1-u8-l3',
      title: { en: 'Lunch break', id: 'Istirahat siang' },
      teaches: ['中午', '午饭', '小时', '时间', '休息', '一会儿'],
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
        { kind: K.NewWord, word: '时间', example: say(['你', '有', '时间', '吗', '？'], 'Do you have time?', 'Kamu ada waktu?') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '两点 or 两个小时?', id: '两点 atau 两个小时?' },
            pattern: 'number + 点 (clock time) · number + 个小时 (how long)',
            rule: {
              en: '点 tells you what time it is; 小时 tells you how long something lasts. Hours are counted with 个: 一个小时, 两个小时. Ask how long with 几个小时.',
              id: '点 menyebut pukul berapa; 小时 menyebut berapa lama. Jam dihitung dengan 个: 一个小时, 两个小时. Tanyakan lamanya dengan 几个小时.',
            },
            examples: [
              say(['现在', '两', '点', '。'], "It is 2 o'clock now.", 'Sekarang pukul 2.'),
              say(
                ['午饭', '时间', '有', '两', '个', '小时', '。'],
                'The lunch break is two hours long.',
                'Waktu makan siang dua jam.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['午饭', '时间', '有', '一', '个', '小时', '。'],
            'The lunch break is one hour long.',
            'Waktu makan siang satu jam.',
          ),
          distractors: ['点', '分'],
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
        {
          kind: K.NewWord,
          word: '一会儿',
          example: say(
            ['丽娜', '想', '休息', '一会儿', '。'],
            'Rina wants to rest for a little while.',
            'Rina ingin istirahat sebentar.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'For a little while: verb + 一会儿', id: 'Sebentar: kata kerja + 一会儿' },
            pattern: 'who + (想) + verb + 一会儿',
            rule: {
              en: '一会儿 means "a little while". Put it right after the verb to say you do it only for a short time: 休息一会儿. Add 想 before the verb to say you would like to.',
              id: '一会儿 berarti "sebentar". Letakkan tepat setelah kata kerja untuk mengatakan kegiatan itu hanya sebentar: 休息一会儿. Tambahkan 想 sebelum kata kerja untuk mengatakan "ingin".',
            },
            examples: [
              say(['我', '想', '休息', '一会儿', '。'], "I'd like to rest for a bit.", 'Saya ingin istirahat sebentar.'),
              say(
                ['中午', '他', '休息', '一会儿', '。'],
                'At noon he rests for a little while.',
                'Tengah hari dia istirahat sebentar.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '想', '休息', '一会儿', '。'], "I'd like to rest for a bit.", 'Saya ingin istirahat sebentar.'),
          distractors: ['小时', '个'],
        },
        { kind: K.ChooseHanzi, word: '休息', options: ['休息', '时间', '午饭'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '中午', '有', '时间', '吗', '？'], 'Are you free at noon?', 'Kamu ada waktu tengah hari?'),
          options: [
            say(['我', '有', '一', '个', '妹妹', '。'], 'I have a younger sister.', 'Saya punya satu adik perempuan.'),
            say(['现在', '十', '二', '点', '。'], "It is 12 o'clock now.", 'Sekarang pukul 12.'),
            say(['有', '，', '我', '中午', '有', '时间', '。'], "Yes, I'm free at noon.", 'Ada, saya ada waktu tengah hari.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '中午', options: ['zhōngwū', 'zhōngwú', 'zhōngwǔ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['中午', '我', '想', '休息', '一会儿', '。'],
            "At noon I'd like to rest for a bit.",
            'Tengah hari saya ingin istirahat sebentar.',
          ),
        },
        { kind: K.Write, word: '休息', char: '休' },
        { kind: K.Match, words: ['中午', '午饭', '小时', '休息', '一会儿'] },
      ],
    },
    {
      id: 'hsk1-u8-l4',
      title: { en: 'Busy and tired', id: 'Sibuk dan lelah' },
      teaches: ['忙', '累', '太', '了', '睡'],
      exercises: [
        { kind: K.NewWord, word: '忙', example: say(['妈妈', '很', '忙', '。'], 'Mum is very busy.', 'Ibu sangat sibuk.') },
        {
          kind: K.NewWord,
          word: '累',
          example: say(
            ['妈妈', '很', '忙', '，', '也', '很', '累', '。'],
            'Mum is very busy, and very tired too.',
            'Ibu sangat sibuk dan juga sangat lelah.',
          ),
        },
        { kind: K.Listen, word: '累', options: ['累', '忙', '茶'] },
        { kind: K.NewWord, word: '太', example: say(['不', '太', '忙'], 'not very busy', 'tidak terlalu sibuk') },
        { kind: K.NewWord, word: '了', example: say(['太', '忙', '了', '！'], 'So busy!', 'Sibuk sekali!') },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'So …! 太 + adjective + 了', id: 'Sekali! 太 + kata sifat + 了' },
            pattern: '太 + adjective + 了 · 不太 + adjective',
            rule: {
              en: 'Wrap an adjective in 太…了 to say "so …!" or "too …!": 太累了. Here 了 only adds feeling; its other uses come later. With 不 in front, 不太 means "not very", a softer no than 不 on its own: 不太忙. Neither takes 是.',
              id: 'Apit kata sifat dengan 太…了 untuk mengatakan "… sekali!" atau "terlalu …!": 太累了. Di sini 了 hanya menambah perasaan; kegunaan lainnya dipelajari nanti. Dengan 不 di depan, 不太 berarti "tidak terlalu", jawaban "tidak" yang lebih halus daripada 不 saja: 不太忙. Keduanya tidak memakai 是.',
            },
            examples: [
              say(['妈妈', '今天', '太', '忙', '了', '！'], 'Mum is so busy today!', 'Ibu sibuk sekali hari ini!'),
              say(['我', '太', '累', '了', '！'], "I'm so tired!", 'Saya lelah sekali!'),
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
          sentence: say(['今天', '我', '太', '累', '了', '！'], "I'm so tired today!", 'Hari ini saya lelah sekali!'),
          distractors: ['是', '吗'],
        },
        {
          kind: K.Build,
          sentence: say(['我', '今天', '不', '太', '忙', '。'], "I'm not very busy today.", 'Saya tidak terlalu sibuk hari ini.'),
          distractors: ['是', '有'],
        },
        { kind: K.ChooseMeaning, word: '忙', options: ['忙', '累', '好'] },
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
          word: '睡',
          example: say(
            ['丽娜', '很', '累', '，', '想', '睡', '一会儿', '。'],
            'Rina is very tired and wants to sleep for a bit.',
            'Rina sangat lelah dan ingin tidur sebentar.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '很', '累', '，', '想', '睡', '一会儿', '。'],
            "I'm very tired; I want to sleep for a bit.",
            'Saya sangat lelah, ingin tidur sebentar.',
          ),
          distractors: ['太', '个'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '累', '吗', '？'], 'Are you tired?', 'Kamu lelah?'),
          options: [
            say(['我', '早上', '吃', '早饭', '。'], 'I have breakfast in the morning.', 'Saya sarapan pagi hari.'),
            say(
              ['太', '累', '了', '，', '我', '想', '休息', '一会儿', '。'],
              "So tired! I'd like to rest for a bit.",
              'Lelah sekali, saya ingin istirahat sebentar.',
            ),
            say(['不客气', '。'], "You're welcome.", 'Sama-sama.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '忙', options: ['māng', 'máng', 'mǎng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '很', '累', '，', '想', '休息', '一会儿', '。'],
            "I'm very tired; I'd like to rest for a bit.",
            'Saya sangat lelah, ingin istirahat sebentar.',
          ),
        },
        { kind: K.Write, word: '忙', char: '忙' },
        { kind: K.Match, words: ['忙', '累', '太', '睡', '时间'] },
      ],
    },
    {
      id: 'hsk1-u8-l5',
      title: { en: 'In the evening', id: 'Malam hari' },
      teaches: ['晚上', '晚饭', '洗', '洗手间', '睡觉', '晚'],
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
        { kind: K.NewWord, word: '洗', example: say(['妈妈', '洗', '水果', '。'], 'Mum washes the fruit.', 'Ibu mencuci buah.') },
        {
          kind: K.NewWord,
          word: '洗手间',
          example: say(['我', '去', '洗手间', '。'], "I'm going to the restroom.", 'Saya mau ke toilet.'),
        },
        { kind: K.ChooseHanzi, word: '洗手间', options: ['洗手间', '时间', '洗'] },
        {
          kind: K.Build,
          sentence: say(
            ['对不起', '，', '我', '去', '洗手间', '。'],
            "Excuse me, I'm going to the restroom.",
            'Maaf, saya mau ke toilet.',
          ),
          distractors: ['洗', '在'],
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
          kind: K.NewWord,
          word: '晚',
          example: say(['李明', '睡觉', '很', '晚', '。'], 'Li Ming goes to bed late.', 'Li Ming tidur larut malam.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Early or late: action + 很早 / 很晚', id: 'Pagi atau larut: kegiatan + 很早 / 很晚' },
            pattern: 'who + action + 很早 / 很晚',
            rule: {
              en: 'To say someone does something early or late, name the action first, then comment on it with 很早 or 很晚: 他睡觉很晚. To give the exact time instead, put the time before the action: 他十二点睡觉.',
              id: 'Untuk mengatakan seseorang melakukan sesuatu pagi-pagi atau larut, sebut kegiatannya dulu, lalu beri keterangan 很早 atau 很晚: 他睡觉很晚. Untuk menyebut jam tepatnya, letakkan waktu sebelum kegiatan: 他十二点睡觉.',
            },
            examples: [
              say(['丽娜', '起床', '很', '早', '。'], 'Rina gets up early.', 'Rina bangun pagi-pagi.'),
              say(['李明', '睡觉', '很', '晚', '。'], 'Li Ming goes to bed late.', 'Li Ming tidur larut malam.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '起床', '很', '早', '，', '李明', '睡觉', '很', '晚', '。'],
            'Rina gets up early; Li Ming goes to bed late.',
            'Rina bangun pagi-pagi, Li Ming tidur larut malam.',
          ),
          distractors: ['太', '是'],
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
            say(['我', '去', '洗手间', '。'], "I'm going to the restroom.", 'Saya mau ke toilet.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '什么', '时候', '吃', '晚饭', '？'], 'When do you have dinner?', 'Kapan kamu makan malam?'),
          options: [
            say(['我', '喜欢', '吃', '米饭', '。'], 'I like eating rice.', 'Saya suka makan nasi.'),
            say(['我', '中午', '吃', '午饭', '。'], 'I have lunch at noon.', 'Saya makan siang pada tengah hari.'),
            say(
              ['我', '晚上', '七', '点', '吃', '晚饭', '。'],
              'I have dinner at 7 in the evening.',
              'Saya makan malam pukul 7 malam.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '洗', options: ['xī', 'xí', 'xǐ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '晚上', '十', '一', '点', '睡觉', '。'],
            'I go to bed at 11 at night.',
            'Saya tidur pukul 11 malam.',
          ),
        },
        { kind: K.Write, word: '晚', char: '晚' },
        { kind: K.Match, words: ['晚上', '晚饭', '晚', '洗', '洗手间'] },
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
            say(['我', '星期天', '有', '时间', '。'], "I'm free on Sunday.", 'Saya ada waktu hari Minggu.'),
            say(['我', '没有', '钱', '。'], "I don't have money.", 'Saya tidak punya uang.'),
            say(['我', '很', '喜欢', '。'], 'I like it a lot.', 'Saya sangat suka.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '放学', options: ['放学', '上学', '下班'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '很', '累', '，', '晚上', '十', '点', '睡觉', '。'],
            "I'm very tired, so I go to bed at 10 tonight.",
            'Saya sangat lelah, malam ini tidur pukul 10.',
          ),
          distractors: ['早上', '太'],
        },
        { kind: K.Tone, word: '累', options: ['lēi', 'léi', 'lèi'] },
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
            say(['我', '去', '洗手间', '。'], "I'm going to the restroom.", 'Saya mau ke toilet.'),
            say(['吃', '，', '我', '七', '点', '吃', '早饭', '。'], 'Yes, I have breakfast at 7.', 'Ya, saya sarapan pukul 7.'),
            say(['我', '晚上', '吃', '晚饭', '。'], 'I have dinner in the evening.', 'Saya makan malam pada malam hari.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['现在', '差', '五', '分', '十', '二', '点', '。'],
            'It is five to twelve now.',
            'Sekarang pukul 12 kurang 5 menit.',
          ),
          distractors: ['半', '小时'],
        },
        { kind: K.Listen, word: '差', options: ['差', '茶', '菜'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '早上', '七', '点', '起床', '，', '晚上', '十', '一', '点', '睡觉', '。'],
            'I get up at 7 in the morning and go to bed at 11 at night.',
            'Saya bangun pukul 7 pagi dan tidur pukul 11 malam.',
          ),
        },
        { kind: K.Write, word: '起床', char: '起' },
        { kind: K.Match, words: ['早饭', '午饭', '晚饭', '休息', '一会儿'] },
      ],
    },
  ],
};
