import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT25 is the science-and-technology unit: in class Rina and her
 * classmates talk about how technology changes life and what new problems it
 * brings, then run a small survey with numbers and multiples. It uses 2025
 * level 1–3 words and this unit's level-4 words only.
 * Grammar: 〔四级 317〕不仅/不光……，还/而且……, 〔四级 322〕……，然而……,
 * 〔四级 339〕decimals and multiples. Syllabus task: 介绍一项科技. All text is original.
 */
export const HSK4_UNIT25: Unit = {
  id: 'hsk4-u25',
  level: 4,
  title: { en: 'Science and technology', id: 'Ilmu pengetahuan dan teknologi' },
  scene: {
    en: 'A class talk about technology: what it changes, what problems it brings, and a survey with numbers',
    id: 'Diskusi kelas tentang teknologi: apa yang diubahnya, masalah yang ditimbulkannya, dan survei dengan angka',
  },
  emblem: '科技',
  lessons: [
    {
      id: 'hsk4-u25-l1',
      title: { en: 'Science class', id: 'Pelajaran sains' },
      teaches: ['科学', '研究', '技术', '科技', '世纪'],
      exercises: [
        {
          kind: K.NewWord,
          word: '科学',
          example: say(
            ['丽娜', '很', '喜欢', '科学', '课', '。'],
            'Rina really likes science class.',
            'Rina sangat suka pelajaran sains.',
          ),
        },
        { kind: K.ChooseMeaning, word: '科学', options: ['科学', '数学', '历史'] },
        {
          kind: K.NewWord,
          word: '研究',
          example: say(
            ['这', '位', '老师', '在', '大学', '里', '研究', '动物', '。'],
            'This teacher researches animals at the university.',
            'Guru ini meneliti hewan di universitas.',
          ),
        },
        { kind: K.ChooseMeaning, word: '研究', options: ['研究', '学习', '休息'] },
        {
          kind: K.NewWord,
          word: '技术',
          example: say(['这', '种', '技术', '很', '新', '。'], 'This technology is very new.', 'Teknologi ini sangat baru.'),
        },
        {
          kind: K.NewWord,
          word: '科技',
          example: say(
            ['科技', '让', '我们', '的', '生活', '更', '方便', '了', '。'],
            'Technology has made our lives more convenient.',
            'Teknologi membuat hidup kita lebih praktis.',
          ),
        },
        {
          kind: K.NewWord,
          word: '世纪',
          example: say(['现在', '是', '二', '十', '一', '世纪', '。'], 'It is the 21st century now.', 'Sekarang abad ke-21.'),
        },
        { kind: K.Listen, word: '技术', options: ['技术', '世纪', '科学'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '对', '科技', '很', '感兴趣', '。'],
            "I'm very interested in technology.",
            'Saya sangat tertarik pada teknologi.',
          ),
          distractors: ['研究', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '最', '喜欢', '什么', '课', '？'],
            'Which class do you like best?',
            'Pelajaran apa yang paling kamu suka?',
          ),
          options: [
            say(['现在', '是', '二', '十', '一', '世纪', '。'], 'It is the 21st century now.', 'Sekarang abad ke-21.'),
            say(['我', '最', '喜欢', '科学', '课', '。'], 'I like science class best.', 'Saya paling suka pelajaran sains.'),
            say(['这', '种', '技术', '很', '新', '。'], 'This technology is very new.', 'Teknologi ini sangat baru.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '科技', options: ['kējì', 'kéjì', 'kējí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['科技', '让', '生活', '更', '方便', '了', '。'],
            'Technology has made life more convenient.',
            'Teknologi membuat hidup lebih praktis.',
          ),
        },
        { kind: K.Write, word: '科学', char: '科' },
        { kind: K.Match, words: ['科学', '研究', '技术', '科技', '世纪'] },
      ],
    },
    {
      id: 'hsk4-u25-l2',
      title: { en: 'New things appear', id: 'Hal-hal baru muncul' },
      teaches: ['出现', '产生', '生命', '活', '发出'],
      exercises: [
        {
          kind: K.NewWord,
          word: '出现',
          example: say(
            ['二', '十', '世纪', '出现', '了', '电脑', '。'],
            'Computers appeared in the 20th century.',
            'Komputer muncul pada abad ke-20.',
          ),
        },
        { kind: K.Listen, word: '出现', options: ['出现', '出来', '世纪'] },
        {
          kind: K.NewWord,
          word: '产生',
          example: say(
            ['科技', '也', '会', '产生', '新', '的', '问题', '。'],
            'Technology can also bring new problems.',
            'Teknologi juga bisa menimbulkan masalah baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '生命',
          example: say(
            ['水', '对', '生命', '很', '重要', '。'],
            'Water is very important for life.',
            'Air sangat penting bagi kehidupan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '生命', options: ['生命', '生活', '身体'] },
        {
          kind: K.NewWord,
          word: '活',
          example: say(['这', '条', '鱼', '还', '活', '着', '。'], 'This fish is still alive.', 'Ikan ini masih hidup.'),
        },
        {
          kind: K.NewWord,
          word: '发出',
          example: say(['手机', '发出', '了', '声音', '。'], 'The phone made a sound.', 'Ponselnya mengeluarkan suara.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['电脑', '出现', '以后', '，', '我们', '的', '生活', '变化', '很', '大', '。'],
            'After computers appeared, our lives changed a lot.',
            'Setelah komputer muncul, hidup kita banyak berubah.',
          ),
          distractors: ['以前', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['这', '条', '鱼', '还', '活', '着', '吗', '？'],
            'Is this fish still alive?',
            'Apakah ikan ini masih hidup?',
          ),
          options: [
            say(['手机', '发出', '了', '声音', '。'], 'The phone made a sound.', 'Ponselnya mengeluarkan suara.'),
            say(['二', '十', '世纪', '。'], 'The 20th century.', 'Abad ke-20.'),
            say(
              ['还', '活', '着', '，', '它', '在', '游', '呢', '。'],
              "It's still alive; it's swimming.",
              'Masih hidup, ia sedang berenang.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '生命', options: ['shēngmìng', 'shēngmíng', 'shěngmìng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['科技', '也', '会', '产生', '新', '的', '问题', '。'],
            'Technology can also bring new problems.',
            'Teknologi juga bisa menimbulkan masalah baru.',
          ),
        },
        { kind: K.Write, word: '生命', char: '命' },
        { kind: K.Match, words: ['出现', '产生', '生命', '活', '发出'] },
      ],
    },
    {
      id: 'hsk4-u25-l3',
      title: { en: 'What is it used for?', id: 'Dipakai untuk apa?' },
      teaches: ['用来', '用于', '使用', '作用', '起到'],
      exercises: [
        {
          kind: K.NewWord,
          word: '用来',
          example: say(
            ['手机', '可以', '用来', '拍照', '。'],
            'A phone can be used to take photos.',
            'Ponsel bisa dipakai untuk memotret.',
          ),
        },
        {
          kind: K.NewWord,
          word: '用于',
          example: say(
            ['这', '种', '技术', '用于', '医院', '。'],
            'This technology is used in hospitals.',
            'Teknologi ini digunakan di rumah sakit.',
          ),
        },
        {
          kind: K.NewWord,
          word: '使用',
          example: say(
            ['请', '不要', '在', '这儿', '使用', '手机', '。'],
            'Please do not use your phone here.',
            'Tolong jangan menggunakan ponsel di sini.',
          ),
        },
        { kind: K.Listen, word: '使用', options: ['使用', '世纪', '时候'] },
        {
          kind: K.NewWord,
          word: '作用',
          example: say(['电脑', '的', '作用', '很', '大', '。'], 'Computers play a big role.', 'Peran komputer sangat besar.'),
        },
        { kind: K.ChooseMeaning, word: '作用', options: ['作用', '工作', '有用'] },
        {
          kind: K.NewWord,
          word: '起到',
          example: say(
            ['运动', '对', '健康', '起到', '了', '很', '好', '的', '作用', '。'],
            'Exercise has had a very good effect on health.',
            'Olahraga memberi pengaruh yang sangat baik bagi kesehatan.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['电脑', '可以', '用来', '学习', '中文', '。'],
            'A computer can be used to learn Chinese.',
            'Komputer bisa dipakai untuk belajar bahasa Mandarin.',
          ),
          distractors: ['用于', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['手机', '有', '什么', '作用', '？'], 'What is a phone good for?', 'Apa fungsi ponsel?'),
          options: [
            say(
              ['手机', '可以', '用来', '打电话', '和', '拍照', '。'],
              'A phone can be used to make calls and take photos.',
              'Ponsel bisa dipakai untuk menelepon dan memotret.',
            ),
            say(
              ['电脑', '是', '二', '十', '世纪', '出现', '的', '。'],
              'Computers appeared in the 20th century.',
              'Komputer muncul pada abad ke-20.',
            ),
            say(['这', '条', '鱼', '还', '活', '着', '。'], 'This fish is still alive.', 'Ikan ini masih hidup.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '作用', options: ['zuòyòng', 'zuóyòng', 'zuòyóng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['科技', '对', '生活', '起到', '了', '很', '大', '的', '作用', '。'],
            'Technology has played a big role in our lives.',
            'Teknologi memainkan peran besar dalam hidup kita.',
          ),
        },
        { kind: K.Write, word: '使用', char: '使' },
        { kind: K.Match, words: ['用来', '用于', '使用', '作用', '起到'] },
      ],
    },
    {
      id: 'hsk4-u25-l4',
      title: { en: 'Does it work?', id: 'Apakah manjur?' },
      teaches: ['效果', '有效', '加快', '大大', '便于'],
      exercises: [
        {
          kind: K.NewWord,
          word: '效果',
          example: say(
            ['这', '个', '方法', '的', '效果', '很', '好', '。'],
            'This method works very well.',
            'Hasil metode ini sangat bagus.',
          ),
        },
        { kind: K.ChooseMeaning, word: '效果', options: ['效果', '水果', '办法'] },
        {
          kind: K.NewWord,
          word: '有效',
          example: say(['这', '种', '药', '很', '有效', '。'], 'This medicine is very effective.', 'Obat ini sangat manjur.'),
        },
        { kind: K.Listen, word: '有效', options: ['有效', '有用', '学校'] },
        {
          kind: K.NewWord,
          word: '加快',
          example: say(['我们', '要', '加快', '一点儿', '。'], 'We need to speed up a bit.', 'Kita harus sedikit lebih cepat.'),
        },
        {
          kind: K.NewWord,
          word: '大大',
          example: say(
            ['手机', '大大', '方便', '了', '我们', '的', '生活', '。'],
            'Phones have made our lives much more convenient.',
            'Ponsel sangat memudahkan hidup kita.',
          ),
        },
        {
          kind: K.NewWord,
          word: '便于',
          example: say(
            ['这', '个', '书包', '很', '小', '，', '便于', '带', '。'],
            'This schoolbag is small and easy to carry.',
            'Tas sekolah ini kecil, mudah dibawa.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '个', '药', '的', '效果', '非常', '好', '。'],
            'This medicine works really well.',
            'Obat ini hasilnya sangat bagus.',
          ),
          distractors: ['有效', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['这', '个', '学习', '方法', '有效', '吗', '？'],
            'Is this way of studying effective?',
            'Apakah cara belajar ini efektif?',
          ),
          options: [
            say(['我们', '要', '加快', '一点儿', '。'], 'We need to speed up a bit.', 'Kita harus sedikit lebih cepat.'),
            say(
              ['很', '有效', '，', '我', '的', '成绩', '提高', '了', '。'],
              'Very effective: my grades went up.',
              'Sangat efektif, nilai saya naik.',
            ),
            say(['这', '个', '书包', '便于', '带', '。'], 'This schoolbag is easy to carry.', 'Tas sekolah ini mudah dibawa.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '加快', options: ['jiākuài', 'jiákuài', 'jiākuāi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['手机', '大大', '方便', '了', '我们', '的', '生活', '。'],
            'Phones have made our lives much more convenient.',
            'Ponsel sangat memudahkan hidup kita.',
          ),
        },
        { kind: K.Write, word: '效果', char: '效' },
        { kind: K.Match, words: ['效果', '有效', '加快', '大大', '便于'] },
      ],
    },
    {
      id: 'hsk4-u25-l5',
      title: { en: 'Not only… but also', id: 'Tidak hanya… tetapi juga' },
      teaches: ['不仅', '不光', '实际', '实际上', '然而'],
      exercises: [
        {
          kind: K.NewWord,
          word: '不仅',
          example: say(
            ['手机', '不仅', '能', '打电话', '，', '而且', '能', '上网', '。'],
            'A phone can not only make calls but also go online.',
            'Ponsel tidak hanya bisa menelepon, tetapi juga bisa internetan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不光',
          example: say(
            ['高铁', '不光', '快', '，', '还', '很', '舒服', '。'],
            'The high-speed train is not only fast but also comfortable.',
            'Kereta cepat tidak hanya cepat, tetapi juga nyaman.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 317〕 不仅 / 不光……，还 / 而且……: not only… but also',
              id: '〔四级 317〕 不仅 / 不光……，还 / 而且……: tidak hanya… tetapi juga',
            },
            pattern: '不仅 / 不光 + A，还 / 而且 + B',
            rule: {
              en: 'Say one point after 不仅 or 不光, then add a further point after 还 or 而且. 不光 is more spoken. If both parts share the subject, put it before 不仅: 手机不仅能打电话，而且能上网.',
              id: 'Sebutkan satu hal setelah 不仅 atau 不光, lalu tambahkan hal lain setelah 还 atau 而且. 不光 lebih lisan. Jika subjeknya sama, letakkan sebelum 不仅: 手机不仅能打电话，而且能上网.',
            },
            examples: [
              say(
                ['科技', '不仅', '让', '生活', '更', '方便', '，', '而且', '产生', '了', '新', '的', '问题', '。'],
                'Technology not only makes life easier but has also brought new problems.',
                'Teknologi tidak hanya membuat hidup lebih mudah, tetapi juga menimbulkan masalah baru.',
              ),
              say(
                ['这', '个', '书包', '不光', '便于', '带', '，', '还', '很', '便宜', '。'],
                'This bag is not only easy to carry but also cheap.',
                'Tas ini tidak hanya mudah dibawa, tetapi juga murah.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '不仅', options: ['不仅', '不久', '不同'] },
        {
          kind: K.NewWord,
          word: '实际',
          example: say(
            ['这', '个', '办法', '不', '太', '实际', '。'],
            "This idea isn't very practical.",
            'Cara ini kurang praktis.',
          ),
        },
        {
          kind: K.NewWord,
          word: '实际上',
          example: say(
            ['他', '看', '起来', '很', '年轻', '，', '实际上', '已经', '五', '十', '岁', '了', '。'],
            'He looks young, but in fact he is already fifty.',
            'Ia terlihat muda, sebenarnya sudah berumur lima puluh tahun.',
          ),
        },
        { kind: K.ChooseMeaning, word: '实际上', options: ['实际上', '马上', '晚上'] },
        {
          kind: K.NewWord,
          word: '然而',
          example: say(
            ['这', '种', '技术', '很', '有用', '，', '然而', '很', '贵', '。'],
            'This technology is very useful; however, it is expensive.',
            'Teknologi ini sangat berguna, namun mahal.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 322〕 ……，然而……: however', id: '〔四级 322〕 ……，然而……: namun' },
            pattern: 'A，然而 + B',
            rule: {
              en: '然而 starts the second part and turns against what the first part leads you to expect. It means the same as 但是 but sounds more formal, so it is common in writing and talks.',
              id: '然而 memulai bagian kedua dan berlawanan dengan yang diharapkan dari bagian pertama. Artinya sama dengan 但是 tetapi lebih formal, jadi sering dipakai dalam tulisan dan pidato.',
            },
            examples: [
              say(
                ['我', '很', '想', '去', '，', '然而', '没有', '时间', '。'],
                'I really want to go; however, I have no time.',
                'Saya sangat ingin pergi, namun tidak punya waktu.',
              ),
              say(
                ['大家', '都', '觉得', '很', '容易', '，', '然而', '实际上', '很', '难', '。'],
                'Everyone thought it was easy; in fact, however, it was hard.',
                'Semua orang mengira mudah, namun sebenarnya sulit.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['手机', '不仅', '能', '拍照', '，', '而且', '能', '上网', '。'],
            'A phone can not only take photos but also go online.',
            'Ponsel tidak hanya bisa memotret, tetapi juga bisa internetan.',
          ),
          distractors: ['然而', '但是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '觉得', '高铁', '怎么样', '？'],
            'What do you think of the high-speed train?',
            'Menurutmu kereta cepat bagaimana?',
          ),
          options: [
            say(
              ['高铁', '不光', '快', '，', '还', '很', '舒服', '。'],
              "It's not only fast but also comfortable.",
              'Tidak hanya cepat, tetapi juga nyaman.',
            ),
            say(['他', '已经', '五', '十', '岁', '了', '。'], 'He is already fifty.', 'Ia sudah berumur lima puluh tahun.'),
            say(['这', '种', '药', '很', '有效', '。'], 'This medicine is effective.', 'Obat ini manjur.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '然而', options: ["rán'ér", "rǎn'ér", "rán'ěr"] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '种', '技术', '很', '有用', '，', '然而', '很', '贵', '。'],
            'This technology is very useful; however, it is expensive.',
            'Teknologi ini sangat berguna, namun mahal.',
          ),
        },
        { kind: K.Write, word: '实际', char: '实' },
        { kind: K.Match, words: ['不仅', '不光', '实际', '实际上', '然而'] },
      ],
    },
    {
      id: 'hsk4-u25-l6',
      title: { en: 'Our class survey', id: 'Survei kelas kami' },
      teaches: ['调查', '获取', '量', '倍'],
      exercises: [
        {
          kind: K.NewWord,
          word: '调查',
          example: say(
            ['老师', '让', '我们', '做', '一', '个', '调查', '。'],
            'The teacher asked us to do a survey.',
            'Guru menyuruh kami membuat survei.',
          ),
        },
        { kind: K.Listen, word: '调查', options: ['调查', '检查', '超市'] },
        {
          kind: K.NewWord,
          word: '获取',
          example: say(
            ['现在', '很', '多', '人', '用', '手机', '获取', '新闻', '。'],
            'Nowadays many people get the news on their phones.',
            'Sekarang banyak orang memperoleh berita lewat ponsel.',
          ),
        },
        { kind: K.ChooseMeaning, word: '获取', options: ['获取', '告诉', '休息'] },
        {
          kind: K.NewWord,
          word: '量',
          example: say(
            ['今天', '的', '作业', '量', '很', '大', '。'],
            'There is a lot of homework today.',
            'Jumlah PR hari ini banyak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '倍',
          example: say(
            ['我们', '班', '的', '人', '是', '他们', '班', '的', '两', '倍', '。'],
            'Our class has twice as many people as theirs.',
            'Jumlah orang di kelas kami dua kali kelas mereka.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 339〕 Decimals, fractions, percentages and multiples',
              id: '〔四级 339〕 Desimal, pecahan, persen dan kelipatan',
            },
            pattern: '三点五 (3.5) · 三分之一 (1/3) · 百分之二十 (20%) · A 是 B 的 N 倍',
            rule: {
              en: 'Read a decimal point as 点 and the digits after it one by one: 3.5 is 三点五. A fraction names the bottom number first: 三分之一 is 1/3. A percentage is 百分之 + number: 百分之二十 is 20%. For a multiple say A 是 B 的 N 倍 "A is N times B".',
              id: 'Titik desimal dibaca 点 dan angka di belakangnya dibaca satu per satu: 3,5 adalah 三点五. Pecahan menyebut penyebut lebih dulu: 三分之一 adalah 1/3. Persen adalah 百分之 + angka: 百分之二十 adalah 20%. Untuk kelipatan katakan A 是 B 的 N 倍 "A adalah N kali B".',
            },
            examples: [
              say(
                ['用', '手机', '学习', '的', '人', '是', '去年', '的', '三', '倍', '。'],
                'Three times as many people study on their phones as last year.',
                'Orang yang belajar lewat ponsel tiga kali lipat tahun lalu.',
              ),
              say(
                ['这', '个', '西瓜', '三', '点', '五', '公斤', '。'],
                'This watermelon weighs 3.5 kilos.',
                'Semangka ini beratnya 3,5 kilo.',
              ),
              say(
                ['我们', '班', '三', '分', '之', '一', '的', '同学', '喜欢', '科学', '。'],
                'A third of our class likes science.',
                'Sepertiga teman sekelas kami suka sains.',
              ),
              say(
                ['百', '分', '之', '二', '十', '的', '人', '用', '电脑', '获取', '新闻', '。'],
                'Twenty per cent of people get the news on a computer.',
                'Dua puluh persen orang memperoleh berita lewat komputer.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['用', '手机', '获取', '新闻', '很', '方便', '。'],
            'Getting the news on a phone is convenient.',
            'Memperoleh berita lewat ponsel sangat praktis.',
          ),
          distractors: ['调查', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你们', '的', '调查', '有', '什么', '发现', '？'],
            'What did your survey find?',
            'Apa temuan survei kalian?',
          ),
          options: [
            say(
              ['这', '个', '西瓜', '三', '点', '五', '公斤', '。'],
              'This watermelon weighs 3.5 kilos.',
              'Semangka ini beratnya 3,5 kilo.',
            ),
            say(['我们', '要', '加快', '一点儿', '。'], 'We need to speed up a bit.', 'Kita harus sedikit lebih cepat.'),
            say(
              ['用', '手机', '学习', '的', '人', '是', '去年', '的', '两', '倍', '。'],
              'Twice as many people study on their phones as last year.',
              'Orang yang belajar lewat ponsel dua kali lipat tahun lalu.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '调查', options: ['diàochá', 'diāochá', 'diàochā'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '班', '的', '人', '是', '他们', '班', '的', '两', '倍', '。'],
            'Our class has twice as many people as theirs.',
            'Jumlah orang di kelas kami dua kali kelas mereka.',
          ),
        },
        { kind: K.Write, word: '倍', char: '倍' },
        { kind: K.Match, words: ['调查', '获取', '量', '倍'] },
      ],
    },
    {
      id: 'hsk4-u25-l7',
      title: { en: 'Review: technology and life', id: 'Ulasan: teknologi dan kehidupan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '科技', options: ['科技', '技术', '科学'] },
        { kind: K.Listen, word: '然而', options: ['然而', '不仅', '实际'] },
        { kind: K.ChooseMeaning, word: '便于', options: ['便于', '加快', '有效'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '我们',
              '班',
              '做',
              '了',
              '一',
              '个',
              '调查',
              '。',
              '用',
              '手机',
              '学习',
              '中文',
              '的',
              '同学',
              '是',
              '去年',
              '的',
              '两',
              '倍',
              '。',
              '手机',
              '不仅',
              '便于',
              '带',
              '，',
              '而且',
              '能',
              '用来',
              '听',
              '课文',
              '。',
              '然而',
              '，',
              '也',
              '有',
              '同学',
              '觉得',
              '看',
              '手机',
              '的',
              '时间',
              '太',
              '长',
              '了',
              '。',
              '用',
              '手机',
              '学习',
              '的',
              '同学',
              '变',
              '多',
              '了',
              '吗',
              '？',
            ],
            'Our class did a survey. Twice as many classmates study Chinese on their phones as last year. Phones are not only easy to carry but can also be used to listen to the texts. However, some classmates feel they spend too long looking at their phones. Have more classmates started studying on their phones?',
            'Kelas kami membuat survei. Teman sekelas yang belajar bahasa Mandarin lewat ponsel dua kali lipat tahun lalu. Ponsel tidak hanya mudah dibawa, tetapi juga bisa dipakai untuk mendengarkan teks. Namun, ada juga teman yang merasa terlalu lama melihat ponsel. Apakah teman yang belajar lewat ponsel bertambah?',
          ),
          options: [
            say(['变', '少', '了', '，', '少', '了', '一半', '。'], 'Fewer; half as many.', 'Berkurang, tinggal setengah.'),
            say(
              ['变', '多', '了', '，', '是', '去年', '的', '两', '倍', '。'],
              'More: twice as many as last year.',
              'Bertambah, dua kali lipat tahun lalu.',
            ),
            say(['没有', '变化', '。'], 'No change.', 'Tidak ada perubahan.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['科技', '对', '生活', '起到', '了', '很', '大', '的', '作用', '。'],
            'Technology has played a big role in our lives.',
            'Teknologi memainkan peran besar dalam hidup kita.',
          ),
          distractors: ['产生', '然而'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['请', '你', '介绍', '一', '种', '科技', '。'],
            'Please introduce a piece of technology.',
            'Tolong perkenalkan satu teknologi.',
          ),
          options: [
            say(['这', '条', '鱼', '还', '活', '着', '。'], 'This fish is still alive.', 'Ikan ini masih hidup.'),
            say(
              ['高铁', '不仅', '快', '，', '而且', '很', '舒服', '，', '大大', '方便', '了', '我们', '的', '生活', '。'],
              'The high-speed train is not only fast but also comfortable; it makes our lives much easier.',
              'Kereta cepat tidak hanya cepat, tetapi juga nyaman, sangat memudahkan hidup kita.',
            ),
            say(
              ['今天', '的', '作业', '量', '很', '大', '。'],
              'There is a lot of homework today.',
              'Jumlah PR hari ini banyak.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '研究', options: ['yánjiū', 'yánjiù', 'yǎnjiū'] },
        {
          kind: K.Speak,
          sentence: say(
            ['科技', '很', '方便', '，', '然而', '也', '产生', '了', '新', '的', '问题', '。'],
            'Technology is convenient; however, it has also brought new problems.',
            'Teknologi memang praktis, namun juga menimbulkan masalah baru.',
          ),
        },
        { kind: K.Write, word: '技术', char: '技' },
        { kind: K.Match, words: ['出现', '使用', '效果', '调查', '世纪'] },
      ],
    },
  ],
};
