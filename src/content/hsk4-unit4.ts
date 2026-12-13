import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT4 is phones and the internet in Rina's second Beijing term (video, messages, web pages, passwords, printing), using 2025 level 1–3 words, units 1–3's level-4 words and this unit's level-4 words only. Grammar: 〔四级 267〕 the interjections 啊 ā and 嗯 ǹg; 啊 ā is the level-4 sense 啊_a1. All text is original.
 */
export const HSK4_UNIT4: Unit = {
  id: 'hsk4-u4',
  level: 4,
  title: { en: 'Phones and the internet', id: 'Ponsel dan internet' },
  scene: {
    en: "Rina sends videos home, the signal drops, a page won't load and a text goes to the wrong person",
    id: 'Rina mengirim video ke rumah, sinyal hilang, halaman web tidak terbuka, dan SMS terkirim ke orang yang salah',
  },
  emblem: '网',
  lessons: [
    {
      id: 'hsk4-u4-l1',
      title: { en: "Ah, it's you!", id: 'Ah, kamu rupanya!' },
      teaches: ['视频', '信号', '通', '响', '啊_a1', '嗯'],
      exercises: [
        {
          kind: K.NewWord,
          word: '视频',
          example: say(
            ['丽娜', '常常', '给', '妈妈', '发', '视频', '。'],
            'Rina often sends videos to her mum.',
            'Rina sering mengirim video ke ibunya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '信号',
          example: say(
            ['这里', '的', '手机', '信号', '不', '好', '。'],
            "The phone signal here isn't good.",
            'Sinyal ponsel di sini tidak bagus.',
          ),
        },
        { kind: K.Listen, word: '信号', options: ['信号', '新闻', '校园'] },
        {
          kind: K.NewWord,
          word: '通',
          example: say(
            ['电话', '通', '了', '，', '是', '妈妈', '！'],
            "The call got through. It's Mum!",
            'Teleponnya tersambung, ternyata Ibu!',
          ),
        },
        {
          kind: K.NewWord,
          word: '响',
          example: say(
            ['手机', '响', '了', '，', '是', '李明', '。'],
            "The phone is ringing. It's Li Ming.",
            'Ponselnya berdering, ternyata Li Ming.',
          ),
        },
        { kind: K.ChooseMeaning, word: '通', options: ['通', '送', '用'] },
        {
          kind: K.NewWord,
          word: '啊_a1',
          example: say(['啊_a1', '，', '是', '你', '啊', '！'], "Oh, it's you!", 'Oh, kamu rupanya!'),
        },
        {
          kind: K.NewWord,
          word: '嗯',
          example: say(['嗯', '，', '我', '知道', '了', '。'], 'Mm, I see.', 'Iya, saya mengerti.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 267〕 啊 ā and 嗯 ǹg: little sounds that mean a lot',
              id: '〔四级 267〕 啊 ā dan 嗯 ǹg: bunyi kecil yang penuh arti',
            },
            pattern: '啊 / 嗯 ，+ sentence',
            rule: {
              en: 'Put 啊 (ā, first tone) at the start of a sentence to show surprise or that you have just realised something: 啊，是你啊！ "Oh, it\'s you!" The 啊 at the end is the light particle a you already know. 嗯 (ǹg) at the start says yes or "I\'m listening": 嗯，我知道了 "Mm, I see." Both are spoken, friendly and short.',
              id: 'Letakkan 啊 (ā, nada pertama) di awal kalimat untuk menunjukkan rasa terkejut atau baru sadar: 啊，是你啊！ "Oh, kamu rupanya!" 啊 di akhir kalimat adalah partikel ringan a yang sudah kamu kenal. 嗯 (ǹg) di awal kalimat berarti iya atau "saya mendengarkan": 嗯，我知道了 "Iya, saya mengerti." Keduanya lisan, ramah, dan singkat.',
            },
            examples: [
              say(
                ['啊_a1', '，', '手机', '没有', '信号', '了', '！'],
                'Oh no, the phone has lost its signal!',
                'Aduh, ponselnya tidak ada sinyal!',
              ),
              say(['嗯', '，', '我们', '明天', '见', '。'], 'Mm, see you tomorrow.', 'Iya, sampai jumpa besok.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['手机', '响', '了', '，', '是', '妈妈', '。'],
            "The phone is ringing. It's Mum.",
            'Ponselnya berdering, ternyata Ibu.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '明天', '来', '吗', '？'], 'Are you coming tomorrow?', 'Besok kamu datang?'),
          options: [
            say(['嗯', '，', '我', '明天', '来', '。'], "Mm, I'll come tomorrow.", 'Iya, besok saya datang.'),
            say(['啊_a1', '，', '信号', '不', '好', '。'], 'Oh, the signal is bad.', 'Aduh, sinyalnya jelek.'),
            say(['手机', '响', '了', '。'], 'The phone is ringing.', 'Ponselnya berdering.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '视频', options: ['shìpín', 'shìpīn', 'shípín'] },
        { kind: K.Speak, sentence: say(['啊_a1', '，', '是', '你', '啊', '！'], "Oh, it's you!", 'Oh, kamu rupanya!') },
        { kind: K.Write, word: '视频', char: '视' },
        { kind: K.Match, words: ['视频', '信号', '通', '响', '嗯'] },
      ],
    },
    {
      id: 'hsk4-u4-l2',
      title: { en: 'Sent to the wrong person', id: 'Terkirim ke orang yang salah' },
      teaches: ['短信', '信息', '消息', '回复', '转发', '发送'],
      exercises: [
        {
          kind: K.NewWord,
          word: '短信',
          example: say(
            ['李明', '给', '我', '发', '了', '一', '条', '短信', '。'],
            'Li Ming sent me a text.',
            'Li Ming mengirimi saya SMS.',
          ),
        },
        {
          kind: K.NewWord,
          word: '信息',
          example: say(
            ['网上', '的', '信息', '很', '多', '。'],
            'There is a lot of information online.',
            'Informasi di internet sangat banyak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '消息',
          example: say(['我', '有', '一', '个', '好', '消息', '！'], "I've got good news!", 'Saya punya kabar baik!'),
        },
        { kind: K.ChooseMeaning, word: '消息', options: ['消息', '问题', '生日'] },
        {
          kind: K.NewWord,
          word: '回复',
          example: say(
            ['丽娜', '马上', '回复', '了', '他', '。'],
            'Rina replied to him right away.',
            'Rina langsung membalasnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '转发',
          example: say(
            ['她', '把', '这', '条', '短信', '转发', '给', '了', '姐姐', '。'],
            'She forwarded this text to her sister.',
            'Dia meneruskan SMS ini ke kakaknya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '发送',
          example: say(
            ['写', '好', '了', '就', '可以', '发送', '。'],
            "When you've finished writing, you can send it.",
            'Kalau sudah selesai menulis, bisa dikirim.',
          ),
        },
        { kind: K.Listen, word: '回复', options: ['回复', '会', '欢迎'] },
        { kind: K.ChooseHanzi, word: '发送', options: ['发送', '出发', '发现'] },
        {
          kind: K.Build,
          sentence: say(
            ['她', '把', '短信', '转发', '给', '了', '姐姐', '。'],
            'She forwarded the text to her sister.',
            'Dia meneruskan SMS itu ke kakaknya.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['我', '给', '你', '发', '了', '短信', '，', '你', '怎么', '没有', '回复', '？'],
            "I texted you. Why didn't you reply?",
            'Saya mengirim SMS, kenapa kamu tidak membalas?',
          ),
          options: [
            say(
              ['不好意思', '，', '我', '的', '手机', '没有', '信号', '。'],
              'Sorry, my phone had no signal.',
              'Maaf, ponsel saya tidak ada sinyal.',
            ),
            say(['嗯', '，', '我', '是', '学生', '。'], "Mm, I'm a student.", 'Iya, saya pelajar.'),
            say(['我', '有', '一', '个', '好', '消息', '。'], "I've got good news.", 'Saya punya kabar baik.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '消息', options: ['xiāoxi', 'xiǎoxi', 'xiāoxí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['啊_a1', '，', '我', '把', '短信', '转发', '错', '了', '！'],
            'Oh no, I forwarded the text to the wrong person!',
            'Aduh, saya salah meneruskan SMS!',
          ),
        },
        { kind: K.Write, word: '短信', char: '短' },
        { kind: K.Match, words: ['短信', '信息', '消息', '回复', '转发'] },
      ],
    },
    {
      id: 'hsk4-u4-l3',
      title: { en: 'Searching online', id: 'Mencari di internet' },
      teaches: ['互联网', '网页', '网址', '网友', '查看', '查找'],
      exercises: [
        {
          kind: K.NewWord,
          word: '互联网',
          example: say(
            ['现在', '很', '多', '人', '用', '互联网', '学习', '。'],
            'Lots of people study on the internet now.',
            'Sekarang banyak orang belajar lewat internet.',
          ),
        },
        {
          kind: K.NewWord,
          word: '网页',
          example: say(
            ['这个', '网页', '上', '有', '很', '多', '中文', '课文', '。'],
            'This web page has lots of Chinese texts.',
            'Halaman web ini punya banyak teks bahasa Mandarin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '网址',
          example: say(
            ['请', '把', '网址', '发', '给', '我', '。'],
            'Please send me the web address.',
            'Tolong kirimkan alamat situsnya kepada saya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '网友',
          example: say(
            ['丽娜', '在', '网上', '认识', '了', '一', '个', '中国', '网友', '。'],
            'Rina got to know a Chinese friend online.',
            'Rina berkenalan dengan seorang teman daring dari Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '查看',
          example: say(
            ['你', '可以', '在', '网上', '查看', '考试', '成绩', '。'],
            'You can check your exam results online.',
            'Kamu bisa melihat nilai ujian di internet.',
          ),
        },
        {
          kind: K.NewWord,
          word: '查找',
          example: say(
            ['我', '在', '互联网', '上', '查找', '信息', '。'],
            'I look for information on the internet.',
            'Saya mencari informasi di internet.',
          ),
        },
        { kind: K.ChooseMeaning, word: '网友', options: ['网友', '邻居', '同事'] },
        { kind: K.Listen, word: '查找', options: ['查找', '茶', '车站'] },
        {
          kind: K.Build,
          sentence: say(
            ['请', '把', '网址', '发', '给', '我', '。'],
            'Please send me the web address.',
            'Tolong kirimkan alamat situsnya kepada saya.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['考试', '成绩', '在', '哪儿', '看', '？'],
            'Where can I see my exam results?',
            'Di mana saya bisa melihat nilai ujian?',
          ),
          options: [
            say(
              ['你', '可以', '在', '学校', '的', '网页', '上', '查看', '。'],
              "You can check them on the school's web page.",
              'Kamu bisa melihatnya di halaman web sekolah.',
            ),
            say(['我', '有', '一', '个', '网友', '。'], 'I have an online friend.', 'Saya punya teman daring.'),
            say(['互联网', '很', '大', '。'], 'The internet is big.', 'Internet itu besar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '网址', options: ['wǎngzhǐ', 'wángzhǐ', 'wǎngzhí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '在', '互联网', '上', '查找', '信息', '。'],
            'I look for information on the internet.',
            'Saya mencari informasi di internet.',
          ),
        },
        { kind: K.Write, word: '网友', char: '友' },
        { kind: K.Match, words: ['互联网', '网页', '网址', '网友', '查看'] },
      ],
    },
    {
      id: 'hsk4-u4-l4',
      title: { en: 'Scan and log in', id: 'Pindai dan masuk' },
      teaches: ['扫码', '密码', '数字', '线上', '线下'],
      exercises: [
        {
          kind: K.NewWord,
          word: '扫码',
          example: say(
            ['在', '中国', '，', '买', '东西', '可以', '扫码', '。'],
            'In China you can pay by scanning a QR code.',
            'Di Tiongkok, belanja bisa dengan memindai kode QR.',
          ),
        },
        {
          kind: K.NewWord,
          word: '密码',
          example: say(['我', '忘记', '了', '密码', '。'], "I've forgotten my password.", 'Saya lupa kata sandi.'),
        },
        {
          kind: K.NewWord,
          word: '数字',
          example: say(
            ['密码', '是', '六', '个', '数字', '。'],
            'The password is six digits.',
            'Kata sandinya enam angka.',
          ),
        },
        {
          kind: K.NewWord,
          word: '线上',
          example: say(
            ['李明', '在', '线上', '帮', '我', '复习', '。'],
            'Li Ming helps me review online.',
            'Li Ming membantu saya mengulang pelajaran secara daring.',
          ),
        },
        {
          kind: K.NewWord,
          word: '线下',
          example: say(
            ['这个', '学期', '有', '线上', '课', '，', '也', '有', '线下', '课', '。'],
            'This term there are online classes and in-person classes.',
            'Semester ini ada kelas daring dan kelas tatap muka.',
          ),
        },
        { kind: K.ChooseMeaning, word: '密码', options: ['密码', '号码', '名字'] },
        { kind: K.Listen, word: '数字', options: ['数字', '树', '书'] },
        {
          kind: K.Build,
          sentence: say(['我', '忘记', '了', '密码', '。'], "I've forgotten my password.", 'Saya lupa kata sandi.'),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['我', '忘记', '了', '密码', '，', '怎么办', '？'],
            "I've forgotten my password. What should I do?",
            'Saya lupa kata sandi, bagaimana ini?',
          ),
          options: [
            say(
              ['别', '着急', '，', '我', '帮', '你', '查', '一下', '。'],
              "Don't worry, I'll help you look into it.",
              'Jangan khawatir, saya bantu cek.',
            ),
            say(['嗯', '，', '扫码', '吧', '。'], 'Mm, scan the code.', 'Iya, pindai kodenya.'),
            say(['我', '喜欢', '线下', '课', '。'], 'I like in-person classes.', 'Saya suka kelas tatap muka.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '扫码', options: ['sǎomǎ', 'sàomǎ', 'sǎomā'] },
        {
          kind: K.Speak,
          sentence: say(
            ['在', '中国', '，', '买', '东西', '可以', '扫码', '。'],
            'In China you can pay by scanning a QR code.',
            'Di Tiongkok, belanja bisa dengan memindai kode QR.',
          ),
        },
        { kind: K.Write, word: '数字', char: '数' },
        { kind: K.Match, words: ['扫码', '密码', '数字', '线上', '线下'] },
      ],
    },
    {
      id: 'hsk4-u4-l5',
      title: { en: 'Printing a file', id: 'Mencetak berkas' },
      teaches: ['图片', '文件', '打印', '打印机', '复印'],
      exercises: [
        {
          kind: K.NewWord,
          word: '图片',
          example: say(
            ['这', '张', '图片', '很', '漂亮', '。'],
            'This picture is beautiful.',
            'Gambar ini sangat indah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '文件',
          example: say(
            ['老师', '发', '来', '了', '一', '个', '文件', '。'],
            'The teacher sent a document.',
            'Guru mengirim sebuah dokumen.',
          ),
        },
        {
          kind: K.NewWord,
          word: '打印',
          example: say(
            ['我', '要', '打印', '这个', '文件', '。'],
            'I need to print this document.',
            'Saya perlu mencetak dokumen ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '打印机',
          example: say(['图书馆', '有', '打印机', '。'], 'The library has a printer.', 'Perpustakaan punya printer.'),
        },
        {
          kind: K.NewWord,
          word: '复印',
          example: say(
            ['请', '帮', '我', '复印', '两', '张', '。'],
            'Please make two copies for me.',
            'Tolong fotokopikan dua lembar untuk saya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '复印', options: ['复印', '复习', '预习'] },
        { kind: K.Listen, word: '文件', options: ['文件', '问', '晚'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '要', '去', '图书馆', '打印', '文件', '。'],
            "I'm going to the library to print a document.",
            'Saya mau ke perpustakaan untuk mencetak dokumen.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '去', '哪儿', '？'], 'Where are you going?', 'Kamu mau ke mana?'),
          options: [
            say(
              ['我', '去', '图书馆', '打印', '文件', '。'],
              "I'm going to the library to print a document.",
              'Saya ke perpustakaan untuk mencetak dokumen.',
            ),
            say(['这', '张', '图片', '很', '漂亮', '。'], 'This picture is beautiful.', 'Gambar ini sangat indah.'),
            say(['嗯', '，', '复印', '两', '张', '。'], 'Mm, two copies.', 'Iya, fotokopi dua lembar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '打印', options: ['dǎyìn', 'dàyìn', 'dǎyīn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['请', '帮', '我', '复印', '两', '张', '。'],
            'Please make two copies for me.',
            'Tolong fotokopikan dua lembar untuk saya.',
          ),
        },
        { kind: K.Write, word: '图片', char: '图' },
        { kind: K.Match, words: ['图片', '文件', '打印', '打印机', '复印'] },
      ],
    },
    {
      id: 'hsk4-u4-l6',
      title: { en: 'Pause the show', id: 'Jeda dulu serialnya' },
      teaches: ['电视剧', '暂停', '方式'],
      exercises: [
        {
          kind: K.NewWord,
          word: '电视剧',
          example: say(
            ['丽娜', '喜欢', '看', '中国', '电视剧', '。'],
            'Rina likes watching Chinese TV series.',
            'Rina suka menonton serial TV Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '暂停',
          example: say(
            ['我', '去', '喝', '水', '，', '先', '暂停', '一下', '。'],
            "I'm getting some water; let's pause it for a moment.",
            'Saya mau minum dulu, jeda sebentar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '方式',
          example: say(
            ['学', '中文', '的', '方式', '有', '很', '多', '，', '例如', '看', '电视剧', '。'],
            'There are many ways to learn Chinese, for example watching TV series.',
            'Ada banyak cara belajar bahasa Mandarin, misalnya menonton serial TV.',
          ),
        },
        { kind: K.ChooseMeaning, word: '暂停', options: ['暂停', '开始', '结束'] },
        { kind: K.ChooseHanzi, word: '方式', options: ['方式', '方法', '方便'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '去', '喝', '水', '，', '先', '暂停', '一下', '。'],
            "I'm getting some water; let's pause it for a moment.",
            'Saya mau minum dulu, jeda sebentar.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '用', '什么', '方式', '学习', '中文', '？'],
            'How do you study Chinese?',
            'Dengan cara apa kamu belajar bahasa Mandarin?',
          ),
          options: [
            say(
              ['我', '常常', '看', '中国', '电视剧', '。'],
              'I often watch Chinese TV series.',
              'Saya sering menonton serial TV Tiongkok.',
            ),
            say(['嗯', '，', '暂停', '一下', '。'], 'Mm, pause it for a moment.', 'Iya, jeda sebentar.'),
            say(['我', '有', '很', '多', '文件', '。'], 'I have a lot of documents.', 'Saya punya banyak dokumen.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '的', '视频', '怎么', '了', '？'], "What's wrong with your video?", 'Videomu kenapa?'),
          options: [
            say(
              ['这里', '的', '信号', '不', '好', '，', '网页', '也', '打开', '得', '很', '慢', '。'],
              'The signal here is bad, and web pages open very slowly too.',
              'Sinyal di sini jelek, halaman web juga terbuka sangat lambat.',
            ),
            say(['我', '喜欢', '看', '电视剧', '。'], 'I like watching TV series.', 'Saya suka menonton serial TV.'),
            say(
              ['嗯', '，', '我', '的', '密码', '是', '数字', '。'],
              'Mm, my password is digits.',
              'Iya, kata sandi saya angka.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '暂停', options: ['zàntíng', 'zǎntíng', 'zàntǐng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['学', '中文', '的', '方式', '有', '很', '多', '。'],
            'There are many ways to learn Chinese.',
            'Ada banyak cara belajar bahasa Mandarin.',
          ),
        },
        { kind: K.Write, word: '方式', char: '式' },
        { kind: K.Match, words: ['电视剧', '暂停', '方式', '视频', '图片'] },
      ],
    },
    {
      id: 'hsk4-u4-review',
      title: { en: 'Review: online life', id: 'Ulasan: kehidupan daring' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '密码', options: ['密码', '米饭', '马上'] },
        { kind: K.ChooseMeaning, word: '转发', options: ['转发', '欢迎', '休息'] },
        { kind: K.ChooseHanzi, word: '网址', options: ['网址', '网站', '网球'] },
        {
          kind: K.Build,
          sentence: say(
            ['嗯', '，', '我', '马上', '回复', '你', '。'],
            "Mm, I'll reply right away.",
            'Iya, saya segera membalasmu.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '这',
              '是',
              '学校',
              '图书馆',
              '的',
              '网页',
              '。',
              '打印机',
              '每',
              '天',
              '早上',
              '八',
              '点',
              '到',
              '晚上',
              '十',
              '点',
              '可以',
              '用',
              '。',
              '打印',
              '一',
              '张',
              '一',
              '毛',
              '钱',
              '，',
              '复印',
              '也',
              '一样',
              '。',
              '用',
              '手机',
              '扫码',
              '就',
              '能',
              '打印',
              '。',
              '打印',
              '一',
              '张',
              '多少',
              '钱',
              '？',
            ],
            "This is the school library's web page. The printers can be used every day from 8 a.m. to 10 p.m. Printing costs 1 mao a page, and copying is the same. Scan the code with your phone to print. How much does it cost to print one page?",
            'Ini halaman web perpustakaan sekolah. Printer bisa dipakai setiap hari dari jam 8 pagi sampai jam 10 malam. Mencetak satu lembar 1 mao, fotokopi juga sama. Pindai kode dengan ponsel untuk mencetak. Berapa biaya mencetak satu lembar?',
          ),
          options: [
            say(['一', '毛', '钱', '。'], 'One mao.', 'Satu mao.'),
            say(['一', '块', '钱', '。'], 'One kuai.', 'Satu kuai.'),
            say(['八', '毛', '钱', '。'], 'Eight mao.', 'Delapan mao.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['我', '的', '手机', '没有', '信号', '了', '！'],
            'My phone has no signal!',
            'Ponsel saya tidak ada sinyal!',
          ),
          options: [
            say(
              ['啊_a1', '？', '你', '去', '外边', '试', '一下', '吧', '。'],
              'Oh? Try going outside.',
              'Oh? Coba ke luar sebentar.',
            ),
            say(['嗯', '，', '我', '是', '网友', '。'], "Mm, I'm an online friend.", 'Iya, saya teman daring.'),
            say(['我', '在', '看', '电视剧', '。'], "I'm watching a TV series.", 'Saya sedang menonton serial TV.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['互联网', '消息', '线上', '打印机', '嗯'] },
        {
          kind: K.Speak,
          sentence: say(
            ['嗯', '，', '我', '马上', '回复', '你', '。'],
            "Mm, I'll reply right away.",
            'Iya, saya segera membalasmu.',
          ),
        },
      ],
    },
  ],
};
