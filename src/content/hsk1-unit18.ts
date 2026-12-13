import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT18 teaches years and days around now, 了 and 没 for what did and
 * didn't happen, 过 and 次 for experience, 正在 for what is going on, and
 * putting actions in order with 先, 最后 and 就. Story: at New Year, Rina and
 * Li Ming look back on the year and make plans. All text is original.
 */
export const HSK1_UNIT18: Unit = {
  id: 'hsk1-u18',
  level: 1,
  title: { en: 'Time & events', id: 'Waktu & peristiwa' },
  scene: {
    en: 'Talk about last year and next year, what you did, what you have done before and what is happening now',
    id: 'Bercerita tentang tahun lalu dan tahun depan, yang sudah dilakukan, pengalaman, dan yang sedang terjadi',
  },
  emblem: '新年',
  lessons: [
    {
      id: 'hsk1-u18-l1',
      title: { en: 'Last year, next year', id: 'Tahun lalu, tahun depan' },
      teaches: ['年', '去年', '明年', '了', '没'],
      exercises: [
        {
          kind: K.NewWord,
          word: '年',
          example: say(['今年', '是', '二', '零', '二', '六', '年', '。'], 'This year is 2026.', 'Tahun ini tahun 2026.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Saying the year', id: 'Menyebut tahun' },
            pattern: 'digit by digit + 年',
            rule: {
              en: 'Read a year one digit at a time, then add 年: 2026 is 二零二六年. Use 零 for 0. The year always comes before the month and the day.',
              id: 'Tahun dibaca angka per angka, lalu ditambah 年: 2026 dibaca 二零二六年. Pakai 零 untuk 0. Tahun selalu disebut sebelum bulan dan tanggal.',
            },
            examples: [
              say(['二', '零', '二', '六', '年'], '2026', 'tahun 2026'),
              say(['二', '零', '二', '七', '年', '八', '月'], 'August 2027', 'Agustus 2027'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '去年',
          example: say(
            ['去年', '我', '十', '八', '岁', '。'],
            'Last year I was eighteen.',
            'Tahun lalu saya delapan belas tahun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '明年',
          example: say(
            ['明年', '我', '想', '去', '中国', '。'],
            'Next year I want to go to China.',
            'Tahun depan saya ingin pergi ke Tiongkok.',
          ),
        },
        { kind: K.Listen, word: '明年', options: ['明年', '明天', '今年'] },
        {
          kind: K.NewWord,
          word: '了',
          example: say(['我', '买', '了', '一', '个', '包', '。'], 'I bought a bag.', 'Saya membeli sebuah tas.'),
        },
        { kind: K.NewWord, word: '没', example: say(['我', '没', '买', '。'], "I didn't buy it.", 'Saya tidak membelinya.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: "了 and 没: it happened, it didn't", id: '了 dan 没: sudah terjadi, tidak terjadi' },
            pattern: 'verb + 了 · 没 + verb',
            rule: {
              en: 'Put 了 after a verb (or at the end of the sentence) to say an action has happened: 我买了一个包. To say it did not happen, put 没 before the verb and drop 了: 我没买. Ask with …了吗？',
              id: 'Letakkan 了 setelah kata kerja (atau di akhir kalimat) untuk menyatakan tindakan sudah terjadi: 我买了一个包. Untuk menyatakan tidak terjadi, letakkan 没 sebelum kata kerja dan hilangkan 了: 我没买. Bertanya dengan …了吗？',
            },
            examples: [
              say(['他', '去', '商场', '了', '。'], 'He has gone to the mall.', 'Dia sudah pergi ke mal.'),
              say(
                ['我', '昨天', '没', '去', '学校', '。'],
                "I didn't go to school yesterday.",
                'Kemarin saya tidak pergi ke sekolah.',
              ),
              say(['你', '买', '水果', '了', '吗', '？'], 'Did you buy fruit?', 'Kamu sudah membeli buah?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '去年', '去', '中国', '了', '。'],
            'I went to China last year.',
            'Tahun lalu saya pergi ke Tiongkok.',
          ),
          distractors: ['没', '明年'],
        },
        { kind: K.ChooseMeaning, word: '去年', options: ['去年', '明年', '今年'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '买', '水果', '了', '吗', '？'], 'Did you buy fruit?', 'Kamu sudah membeli buah?'),
          options: [
            say(['我', '住', '在', '雅加达', '。'], 'I live in Jakarta.', 'Saya tinggal di Jakarta.'),
            say(['我', '没', '买', '。'], "No, I didn't.", 'Tidak, saya tidak membeli.'),
            say(['我', '不', '是', '学生', '。'], "I'm not a student.", 'Saya bukan pelajar.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '昨天', '没', '去', '商场', '。'],
            "I didn't go to the mall yesterday.",
            'Kemarin saya tidak pergi ke mal.',
          ),
          distractors: ['了', '不'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['明年', '你', '想', '去', '哪儿', '？'],
            'Where do you want to go next year?',
            'Tahun depan kamu ingin pergi ke mana?',
          ),
          options: [
            say(['我', '今年', '十', '九', '岁', '。'], "I'm nineteen this year.", 'Tahun ini saya sembilan belas tahun.'),
            say(['我', '没', '去', '。'], "I didn't go.", 'Saya tidak pergi.'),
            say(['我', '想', '去', '中国', '。'], 'I want to go to China.', 'Saya ingin pergi ke Tiongkok.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '年', options: ['niān', 'nián', 'niǎn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['去年', '我', '没', '去', '中国', '，', '明年', '我', '想', '去', '。'],
            "I didn't go to China last year. Next year I'd like to go.",
            'Tahun lalu saya tidak ke Tiongkok. Tahun depan saya ingin pergi.',
          ),
        },
        { kind: K.Write, word: '年', char: '年' },
        { kind: K.Match, words: ['年', '去年', '明年', '了', '没'] },
      ],
    },
    {
      id: 'hsk1-u18-l2',
      title: { en: 'Happy New Year', id: 'Selamat Tahun Baru' },
      teaches: ['新年', '前天', '后天', '半年', '一半'],
      exercises: [
        { kind: K.NewWord, word: '新年', example: say(['新年', '好', '！'], 'Happy New Year!', 'Selamat Tahun Baru!') },
        {
          kind: K.NewWord,
          word: '前天',
          example: say(
            ['前天', '我', '去', '了', '商店', '。'],
            'The day before yesterday I went to the shop.',
            'Kemarin lusa saya pergi ke toko.',
          ),
        },
        {
          kind: K.NewWord,
          word: '后天',
          example: say(['后天', '是', '星期天', '。'], 'The day after tomorrow is Sunday.', 'Lusa hari Minggu.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Five days in a row', id: 'Lima hari berurutan' },
            pattern: '前天 → 昨天 → 今天 → 明天 → 后天',
            rule: {
              en: '前 means "before" and 后 means "after": 前天 is the day before yesterday and 后天 the day after tomorrow. Like other time words, they go at the start of the sentence or right after the subject, never at the end.',
              id: '前 berarti "sebelum" dan 后 berarti "sesudah": 前天 adalah kemarin lusa dan 后天 adalah lusa. Seperti kata waktu lainnya, letaknya di awal kalimat atau tepat setelah subjek, tidak di akhir.',
            },
            examples: [
              say(
                ['前天', '我', '没', '上课', '。'],
                "I didn't have class the day before yesterday.",
                'Kemarin lusa saya tidak masuk kelas.',
              ),
              say(
                ['我', '后天', '去', '学校', '。'],
                "I'm going to school the day after tomorrow.",
                'Lusa saya pergi ke sekolah.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '后天', options: ['后天', '今天', '前天'] },
        {
          kind: K.NewWord,
          word: '半年',
          example: say(
            ['李明', '在', '雅加达', '住', '了', '半年', '。'],
            'Li Ming has lived in Jakarta for half a year.',
            'Li Ming sudah tinggal di Jakarta selama setengah tahun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '一半',
          example: say(['我', '吃', '了', '一半', '。'], 'I ate half of it.', 'Saya makan setengahnya.'),
        },
        { kind: K.ChooseMeaning, word: '一半', options: ['一半', '新年', '后天'] },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '在', '雅加达', '住', '了', '半年', '。'],
            'Li Ming has lived in Jakarta for half a year.',
            'Li Ming sudah tinggal di Jakarta selama setengah tahun.',
          ),
          distractors: ['一半', '没'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['新年', '好', '！'], 'Happy New Year!', 'Selamat Tahun Baru!'),
          options: [
            say(['对不起', '。'], "I'm sorry.", 'Maaf.'),
            say(['新年', '好', '！'], 'Happy New Year!', 'Selamat Tahun Baru!'),
            say(['我', '没', '去', '。'], "I didn't go.", 'Saya tidak pergi.'),
          ],
          answer: 1,
        },
        { kind: K.Listen, word: '半年', options: ['半年', '一半', '新年'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '给', '弟弟', '一半', '。'],
            'I give half to my younger brother.',
            'Saya memberi setengahnya kepada adik laki-laki saya.',
          ),
          distractors: ['半', '半年'],
        },
        { kind: K.ChooseHanzi, word: '前天', options: ['前天', '后天', '昨天'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '前天', '去', '商场', '了', '吗', '？'],
            'Did you go to the mall the day before yesterday?',
            'Kemarin lusa kamu pergi ke mal?',
          ),
          options: [
            say(['后天', '是', '星期天', '。'], 'The day after tomorrow is Sunday.', 'Lusa hari Minggu.'),
            say(['新年', '好', '！'], 'Happy New Year!', 'Selamat Tahun Baru!'),
            say(['我', '没', '去', '。'], "No, I didn't.", 'Tidak, saya tidak pergi.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '新年', options: ['xīnnián', 'xínnián', 'xìnnián'] },
        {
          kind: K.Speak,
          sentence: say(['后天', '是', '新年', '。'], "New Year's Day is the day after tomorrow.", 'Lusa Tahun Baru.'),
        },
        { kind: K.Write, word: '新年', char: '新' },
        { kind: K.Match, words: ['新年', '半年', '前天', '后天', '一半'] },
      ],
    },
    {
      id: 'hsk1-u18-l3',
      title: { en: 'Have you ever…?', id: 'Pernahkah kamu…?' },
      teaches: ['过', '次', '上次', '下次', '半天'],
      exercises: [
        {
          kind: K.NewWord,
          word: '过',
          example: say(['你', '去', '过', '中国', '吗', '？'], 'Have you ever been to China?', 'Kamu pernah ke Tiongkok?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Verb + 过: things you have done before', id: 'Kata kerja + 过: pengalaman' },
            pattern: 'verb + 过 · 没 + verb + 过',
            rule: {
              en: '过 after a verb talks about experience: something you have done at least once. The negative is 没 + verb + 过, and 过 stays: 我没去过中国.',
              id: '过 setelah kata kerja menyatakan pengalaman: sesuatu yang pernah dilakukan. Bentuk negatifnya 没 + kata kerja + 过, dan 过 tetap dipakai: 我没去过中国.',
            },
            examples: [
              say(
                ['我', '吃', '过', '中国', '菜', '。'],
                'I have eaten Chinese food before.',
                'Saya pernah makan masakan Tiongkok.',
              ),
              say(['丽娜', '没', '去', '过', '中国', '。'], 'Rina has never been to China.', 'Rina belum pernah ke Tiongkok.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '吃', '过', '中国', '菜', '吗', '？'],
            'Have you ever eaten Chinese food?',
            'Kamu pernah makan masakan Tiongkok?',
          ),
          distractors: ['了', '没'],
        },
        {
          kind: K.NewWord,
          word: '次',
          example: say(['我', '去', '过', '两', '次', '。'], "I've been there twice.", 'Saya sudah pernah ke sana dua kali.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '次: how many times', id: '次: berapa kali' },
            pattern: 'verb + 了/过 + number + 次',
            rule: {
              en: '次 counts how many times something happens. Put number + 次 after the verb and 了 or 过. Ask with 几次. Twice is 两次, not 二次.',
              id: '次 menghitung berapa kali sesuatu terjadi. Letakkan angka + 次 setelah kata kerja dan 了 atau 过. Bertanya dengan 几次. Dua kali adalah 两次, bukan 二次.',
            },
            examples: [
              say(['我', '去', '过', '两', '次', '。'], "I've been there twice.", 'Saya sudah pernah ke sana dua kali.'),
              say(['你', '去', '了', '几', '次', '？'], 'How many times did you go?', 'Kamu pergi berapa kali?'),
            ],
          },
        },
        { kind: K.Listen, word: '次', options: ['次', '四', '十'] },
        {
          kind: K.NewWord,
          word: '上次',
          example: say(['上次', '我', '没', '去', '。'], "I didn't go last time.", 'Waktu itu saya tidak pergi.'),
        },
        {
          kind: K.NewWord,
          word: '下次',
          example: say(
            ['下次', '我', '送', '你', '一', '个', '包', '。'],
            "Next time I'll give you a bag.",
            'Lain kali saya beri kamu sebuah tas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '半天',
          example: say(
            ['我', '在', '商场', '试', '了', '半天', '。'],
            'I spent ages trying things on at the mall.',
            'Saya lama sekali mencoba-coba di mal.',
          ),
        },
        { kind: K.ChooseMeaning, word: '下次', options: ['下次', '上次', '次'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '去', '过', '中国', '吗', '？'], 'Have you ever been to China?', 'Kamu pernah ke Tiongkok?'),
          options: [
            say(['我', '想', '要', '一', '杯', '茶', '。'], "I'd like a cup of tea.", 'Saya ingin secangkir teh.'),
            say(['我', '去', '过', '两', '次', '。'], "I've been twice.", 'Saya sudah pernah dua kali.'),
            say(['我', '在', '商场', '。'], "I'm at the mall.", 'Saya di mal.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['上次', '我', '买', '了', '一', '个', '钱包', '。'],
            'Last time I bought a wallet.',
            'Waktu itu saya membeli sebuah dompet.',
          ),
          distractors: ['下次', '过'],
        },
        { kind: K.ChooseHanzi, word: '半天', options: ['半天', '半年', '一半'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '去', '了', '几', '次', '？'], 'How many times did you go?', 'Kamu pergi berapa kali?'),
          options: [
            say(['八', '点', '。'], "Eight o'clock.", 'Jam delapan.'),
            say(['半天', '。'], 'Ages.', 'Lama sekali.'),
            say(['两', '次', '。'], 'Twice.', 'Dua kali.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '次', options: ['cī', 'cí', 'cì'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '没', '去', '过', '中国', '，', '下次', '我', '想', '去', '。'],
            "I've never been to China. Next time I want to go.",
            'Saya belum pernah ke Tiongkok. Lain kali saya ingin pergi.',
          ),
        },
        { kind: K.Write, word: '次', char: '次' },
        { kind: K.Match, words: ['过', '次', '上次', '下次', '半天'] },
      ],
    },
    {
      id: 'hsk1-u18-l4',
      title: { en: 'Right now', id: 'Sekarang ini' },
      teaches: ['正在', '正', '着', '一边', '星期日'],
      exercises: [
        {
          kind: K.NewWord,
          word: '正在',
          example: say(['妈妈', '正在', '做', '菜', '。'], 'Mum is cooking.', 'Ibu sedang memasak.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '正在 + verb: happening right now', id: '正在 + kata kerja: sedang terjadi' },
            pattern: 'who + 正在 + verb (+ 呢)',
            rule: {
              en: '正在 before a verb says the action is going on right now, like "-ing" in English. Adding 呢 at the end makes it sound natural in speech.',
              id: '正在 sebelum kata kerja menyatakan tindakan sedang berlangsung. Menambahkan 呢 di akhir membuat kalimat terdengar alami dalam percakapan.',
            },
            examples: [
              say(['我', '正在', '上课', '呢', '。'], "I'm in class right now.", 'Saya sedang di kelas.'),
              say(
                ['丽娜', '正在', '给', '弟弟', '买', '包', '。'],
                'Rina is buying a bag for her brother.',
                'Rina sedang membelikan tas untuk adiknya.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '正在', options: ['正在', '现在', '在'] },
        {
          kind: K.NewWord,
          word: '正',
          example: say(['李明', '正', '喝', '茶', '呢', '。'], 'Li Ming is drinking tea right now.', 'Li Ming sedang minum teh.'),
        },
        {
          kind: K.NewWord,
          word: '着',
          example: say(['妈妈', '正', '做', '着', '菜', '呢', '。'], 'Mum is busy cooking.', 'Ibu sedang sibuk memasak.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '正 + verb + 着 + 呢', id: '正 + kata kerja + 着 + 呢' },
            pattern: '正 + verb (+ 着) + 呢',
            rule: {
              en: '正 also means "right now". In speech it often teams up with 着 after the verb and 呢 at the end: 她正喝着茶呢, "she\'s busy drinking tea". 着 shows that the action keeps going.',
              id: '正 juga berarti "sedang". Dalam percakapan sering dipakai bersama 着 setelah kata kerja dan 呢 di akhir: 她正喝着茶呢, "dia sedang minum teh". 着 menunjukkan tindakan masih berlangsung.',
            },
            examples: [
              say(['她', '正', '喝', '着', '茶', '呢', '。'], "She's busy drinking tea.", 'Dia sedang minum teh.'),
              say(
                ['李明', '正', '吃', '着', '米饭', '呢', '。'],
                'Li Ming is in the middle of eating rice.',
                'Li Ming sedang makan nasi.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '一边',
          example: say(
            ['她', '一边', '喝', '茶', '，', '一边', '工作', '。'],
            'She drinks tea while she works.',
            'Dia minum teh sambil bekerja.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '一边…，一边…: two things at once', id: '一边…，一边…: dua hal sekaligus' },
            pattern: 'who + 一边 + verb 1，一边 + verb 2',
            rule: {
              en: 'Put 一边 before each of two verbs to say someone does both at the same time. Say who once, at the start.',
              id: 'Letakkan 一边 sebelum masing-masing dari dua kata kerja untuk menyatakan seseorang melakukan keduanya bersamaan. Subjek disebut sekali saja, di awal.',
            },
            examples: [
              say(
                ['我', '一边', '吃', '米饭', '，', '一边', '喝', '茶', '。'],
                'I drink tea while I eat rice.',
                'Saya makan nasi sambil minum teh.',
              ),
              say(
                ['老师', '一边', '喝', '茶', '，', '一边', '工作', '。'],
                'The teacher drinks tea while working.',
                'Guru minum teh sambil bekerja.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '星期日',
          example: say(
            ['星期日', '我', '不', '上课', '。'],
            "I don't have class on Sunday.",
            'Hari Minggu saya tidak ada kelas.',
          ),
        },
        { kind: K.ChooseMeaning, word: '星期日', options: ['星期日', '星期', '今天'] },
        {
          kind: K.Build,
          sentence: say(['妈妈', '正在', '做', '菜', '呢', '。'], 'Mum is cooking right now.', 'Ibu sedang memasak.'),
          distractors: ['了', '过'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '现在', '做', '什么', '呢', '？'], 'What are you doing now?', 'Kamu sedang apa sekarang?'),
          options: [
            say(['我', '正在', '吃', '水果', '。'], "I'm eating fruit.", 'Saya sedang makan buah.'),
            say(['我', '去', '过', '两', '次', '。'], "I've been twice.", 'Saya sudah pernah dua kali.'),
            say(['后天', '是', '星期日', '。'], 'The day after tomorrow is Sunday.', 'Lusa hari Minggu.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '一边', '吃', '水果', '，', '一边', '喝', '茶', '。'],
            'I drink tea while I eat fruit.',
            'Saya makan buah sambil minum teh.',
          ),
          distractors: ['正在', '着'],
        },
        { kind: K.ChooseHanzi, word: '着', options: ['着', '次', '过'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['星期日', '你', '做', '什么', '？'], 'What do you do on Sunday?', 'Hari Minggu kamu melakukan apa?'),
          options: [
            say(['我', '没', '买', '。'], "I didn't buy it.", 'Saya tidak membelinya.'),
            say(
              ['星期日', '我', '和', '朋友', '去', '商场', '。'],
              'On Sunday I go to the mall with friends.',
              'Hari Minggu saya pergi ke mal bersama teman.',
            ),
            say(['我', '吃', '了', '一半', '。'], 'I ate half.', 'Saya makan setengahnya.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '着', options: ['zhē', 'zhè', 'zhe'] },
        {
          kind: K.Speak,
          sentence: say(
            ['李明', '正', '喝', '着', '茶', '呢', '。'],
            'Li Ming is busy drinking tea.',
            'Li Ming sedang minum teh.',
          ),
        },
        { kind: K.Write, word: '正', char: '正' },
        { kind: K.Match, words: ['正在', '正', '着', '一边', '星期日'] },
      ],
    },
    {
      id: 'hsk1-u18-l5',
      title: { en: 'First…, in the end…', id: 'Pertama…, akhirnya…' },
      teaches: ['日', '日期', '先', '最后', '就'],
      exercises: [
        { kind: K.NewWord, word: '日', example: say(['八', '月', '十', '七', '日'], '17 August', '17 Agustus') },
        {
          kind: K.NewWord,
          word: '日期',
          example: say(
            ['这', '个', '日期', '是', '我', '的', '生日', '。'],
            'This date is my birthday.',
            'Tanggal ini hari ulang tahun saya.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '日 or 号?', id: '日 atau 号?' },
            pattern: '… 月 … 日 (written) · … 月 … 号 (spoken)',
            rule: {
              en: '日 and 号 both give the day of the month. 日 is used in writing, on forms and calendars; 号 is what people say. 星期日 and 星期天 work the same way.',
              id: '日 dan 号 sama-sama menyebut tanggal. 日 dipakai dalam tulisan, formulir dan kalender; 号 dipakai dalam percakapan. 星期日 dan 星期天 juga begitu.',
            },
            examples: [
              say(['二', '零', '二', '六', '年', '八', '月', '十', '七', '日'], '17 August 2026', '17 Agustus 2026'),
              say(
                ['丽娜', '的', '生日', '是', '八', '月', '十', '七', '号', '。'],
                "Rina's birthday is 17 August.",
                'Ulang tahun Rina tanggal 17 Agustus.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '日期', options: ['日期', '星期', '几'] },
        {
          kind: K.NewWord,
          word: '先',
          example: say(['你', '先', '喝', '水', '。'], 'Have some water first.', 'Minum air dulu.'),
        },
        {
          kind: K.NewWord,
          word: '最后',
          example: say(
            ['最后', '我', '买', '了', '这', '个', '包', '。'],
            'In the end I bought this bag.',
            'Akhirnya saya membeli tas ini.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '先…，最后…: putting actions in order', id: '先…，最后…: mengurutkan kegiatan' },
            pattern: '先 + verb 1，最后 + verb 2',
            rule: {
              en: '先 goes right before the verb that happens first. 最后 starts the last step, at the front of its part of the sentence. Together they put actions in order.',
              id: '先 diletakkan tepat sebelum kata kerja yang terjadi pertama. 最后 mengawali langkah terakhir, di depan bagian kalimatnya. Keduanya dipakai untuk mengurutkan kegiatan.',
            },
            examples: [
              say(
                ['丽娜', '先', '去', '商店', '，', '最后', '去', '饭店', '。'],
                'Rina goes to the shop first and the restaurant last.',
                'Rina pergi ke toko dulu, terakhir ke restoran.',
              ),
              say(
                ['我', '先', '试', '了', '两', '个', '包', '，', '最后', '买', '了', '这', '个', '。'],
                'I tried two bags first, and in the end I bought this one.',
                'Saya mencoba dua tas dulu, akhirnya membeli yang ini.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '就',
          example: say(['我', '明天', '就', '去', '。'], "I'll go tomorrow, no later.", 'Besok saya langsung pergi.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '就: soon, right away', id: '就: segera, langsung' },
            pattern: 'time + 就 + verb · verb + 了 + … + 就 + verb',
            rule: {
              en: '就 goes right before a verb to say something happens soon or right away. After "verb + 了", 就 means "as soon as that is done": 我买了水果就去学校.',
              id: '就 diletakkan tepat sebelum kata kerja untuk menyatakan sesuatu terjadi segera. Setelah "kata kerja + 了", 就 berarti "begitu itu selesai": 我买了水果就去学校.',
            },
            examples: [
              say(['我', '明天', '就', '去', '。'], "I'll go tomorrow, no later.", 'Besok saya langsung pergi.'),
              say(
                ['我', '买', '了', '水果', '就', '去', '学校', '。'],
                "I'll go to school as soon as I've bought the fruit.",
                'Begitu selesai membeli buah, saya langsung ke sekolah.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['你', '先', '喝', '杯', '茶', '。'], 'Have a cup of tea first.', 'Minum secangkir teh dulu.'),
          distractors: ['最后', '就'],
        },
        { kind: K.ChooseMeaning, word: '最后', options: ['最后', '先', '就'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '几', '点', '去', '学校', '？'],
            'What time are you going to school?',
            'Jam berapa kamu pergi ke sekolah?',
          ),
          options: [
            say(['八', '月', '十', '七', '日', '。'], '17 August.', '17 Agustus.'),
            say(['我', '去', '过', '两', '次', '。'], "I've been twice.", 'Saya sudah pernah dua kali.'),
            say(
              ['我', '吃', '了', '米饭', '就', '去', '。'],
              "As soon as I've eaten.",
              'Begitu selesai makan, saya langsung pergi.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['今天', '几', '月', '几', '日', '？'], "What's the date today?", 'Hari ini tanggal berapa?'),
          distractors: ['年', '次'],
        },
        { kind: K.ChooseHanzi, word: '日期', options: ['日期', '星期', '生日'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '先', '去', '哪儿', '？'], 'Where are you going first?', 'Kamu pergi ke mana dulu?'),
          options: [
            say(
              ['我', '先', '去', '商店', '，', '最后', '去', '饭店', '。'],
              "I'm going to the shop first and the restaurant last.",
              'Saya ke toko dulu, terakhir ke restoran.',
            ),
            say(['我', '没', '去', '过', '。'], "I've never been.", 'Saya belum pernah.'),
            say(['我', '正在', '上课', '。'], "I'm in class.", 'Saya sedang di kelas.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '日', options: ['rī', 'rí', 'rì'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '先', '去', '商场', '，', '最后', '去', '饭店', '。'],
            "I'll go to the mall first and the restaurant last.",
            'Saya ke mal dulu, terakhir ke restoran.',
          ),
        },
        { kind: K.Write, word: '先', char: '先' },
        { kind: K.Match, words: ['日', '日期', '先', '最后', '就'] },
      ],
    },
    {
      id: 'hsk1-u18-review',
      title: { en: 'Time review', id: 'Ulasan waktu' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '去年', options: ['去年', '前天', '明年'] },
        {
          kind: K.Build,
          sentence: say(
            ['你', '前天', '去', '商场', '了', '吗', '？'],
            'Did you go to the mall the day before yesterday?',
            'Kemarin lusa kamu pergi ke mal?',
          ),
          distractors: ['过', '没'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['新年', '你', '想', '做', '什么', '？'],
            'What would you like to do at New Year?',
            'Saat Tahun Baru kamu ingin melakukan apa?',
          ),
          options: [
            say(['两', '次', '。'], 'Twice.', 'Dua kali.'),
            say(
              ['我', '想', '和', '朋友', '去', '饭店', '。'],
              "I'd like to go to a restaurant with friends.",
              'Saya ingin pergi ke restoran bersama teman.',
            ),
            say(['我', '昨天', '没', '去', '。'], "I didn't go yesterday.", 'Kemarin saya tidak pergi.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseMeaning, word: '过', options: ['过', '了', '次'] },
        {
          kind: K.Build,
          sentence: say(
            ['她', '一边', '工作', '，', '一边', '喝', '茶', '。'],
            'She drinks tea while she works.',
            'Dia bekerja sambil minum teh.',
          ),
          distractors: ['正', '着'],
        },
        { kind: K.Tone, word: '后天', options: ['hòutiān', 'hōutiān', 'hóutiān'] },
        { kind: K.ChooseHanzi, word: '上次', options: ['上次', '下次', '上午'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '吃', '了', '吗', '？'], 'Have you eaten?', 'Kamu sudah makan?'),
          options: [
            say(['后天', '是', '星期日', '。'], 'The day after tomorrow is Sunday.', 'Lusa hari Minggu.'),
            say(['我', '去', '过', '两', '次', '。'], "I've been twice.", 'Saya sudah pernah dua kali.'),
            say(['我', '吃', '了', '。'], 'Yes, I have.', 'Sudah.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '先', '买', '水果', '，', '最后', '去', '学校', '。'],
            "I'll buy fruit first and go to school last.",
            'Saya beli buah dulu, terakhir pergi ke sekolah.',
          ),
          distractors: ['了', '就'],
        },
        { kind: K.Listen, word: '一边', options: ['一边', '一半', '一些'] },
        {
          kind: K.Speak,
          sentence: say(
            ['新年', '好', '！', '明年', '我', '想', '去', '中国', '。'],
            'Happy New Year! Next year I want to go to China.',
            'Selamat Tahun Baru! Tahun depan saya ingin pergi ke Tiongkok.',
          ),
        },
        { kind: K.Write, word: '过', char: '过' },
        { kind: K.Match, words: ['去年', '后天', '次', '正在', '日期'] },
      ],
    },
  ],
};
