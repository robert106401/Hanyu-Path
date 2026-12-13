import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT36 is HSK 4 unit 36: Rina compares careers (lawyer, translator, business)
 * by interest, ability and income. It uses 2025 level 1–3 words, level-4 words of
 * earlier units and this unit's level-4 words only. Grammar: 〔四级 250〕 degree adverbs,
 * 〔四级 312〕一方面……，另一方面…… and 〔四级 264〕 connectives. All text is original.
 */
export const HSK4_UNIT36: Unit = {
  id: 'hsk4-u36',
  level: 4,
  title: { en: 'Choosing a career', id: 'Memilih karier' },
  scene: {
    en: 'Lawyer, translator or business? Rina weighs interest, ability and income',
    id: 'Pengacara, penerjemah, atau bisnis? Rina menimbang minat, kemampuan, dan penghasilan',
  },
  emblem: '职业',
  lessons: [
    {
      id: 'hsk4-u36-l1',
      title: { en: 'Jobs people do', id: 'Macam-macam profesi' },
      teaches: ['职业', '律师', '法律', '尤其'],
      exercises: [
        {
          kind: K.NewWord,
          word: '职业',
          example: say(['你', '喜欢', '什么', '职业', '？'], 'What kind of career do you like?', 'Kamu suka profesi apa?'),
        },
        {
          kind: K.NewWord,
          word: '律师',
          example: say(
            ['我', '朋友', '是', '律师', '，', '工作', '很', '忙', '。'],
            'My friend is a lawyer and is very busy at work.',
            'Teman saya pengacara, pekerjaannya sangat sibuk.',
          ),
        },
        { kind: K.Listen, word: '律师', options: ['律师', '老师', '历史'] },
        {
          kind: K.NewWord,
          word: '法律',
          example: say(['律师', '要', '懂', '法律', '。'], 'A lawyer has to understand the law.', 'Pengacara harus paham hukum.'),
        },
        {
          kind: K.NewWord,
          word: '尤其',
          example: say(
            ['她', '喜欢', '吃', '中国', '菜', '，', '尤其', '是', '饺子', '。'],
            'She likes Chinese food, especially dumplings.',
            'Ia suka masakan Tiongkok, terutama pangsit.',
          ),
        },
        { kind: K.ChooseMeaning, word: '尤其', options: ['尤其', '职业', '法律'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 250〕 Degree adverbs: 十分、更加、稍微、尤其、多么',
              id: '〔四级 250〕 Adverbia derajat: 十分、更加、稍微、尤其、多么',
            },
            pattern: '十分 / 更加 / 稍微 / 多么 + adjective or verb；尤其 + the part you stress',
            rule: {
              en: '十分 "very" is a bit more formal than 很. 更加 "even more" compares with before. 稍微 "a little" is often followed by 一点儿 or 一下. 尤其 picks out one part: 尤其是…. 多么 is used in exclamations: 多么……啊！',
              id: '十分 "sangat" sedikit lebih formal daripada 很. 更加 "lebih … lagi" membandingkan dengan sebelumnya. 稍微 "sedikit" sering diikuti 一点儿 atau 一下. 尤其 menonjolkan satu bagian: 尤其是…. 多么 dipakai dalam seruan: 多么……啊！',
            },
            examples: [
              say(
                ['她', '十分', '喜欢', '这个', '职业', '。'],
                'She likes this career very much.',
                'Ia sangat menyukai profesi ini.',
              ),
              say(
                ['来', '北京', '以后', '，', '她', '更加', '努力', '了', '。'],
                'After coming to Beijing, she worked even harder.',
                'Setelah datang ke Beijing, ia makin giat berusaha.',
              ),
              say(['请', '稍微', '等', '一下', '。'], 'Please wait a moment.', 'Mohon tunggu sebentar.'),
              say(
                ['这个', '工作', '多么', '有意思', '啊', '！'],
                'How interesting this job is!',
                'Betapa menariknya pekerjaan ini!',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '尤其', '喜欢', '做', '翻译', '。'],
            'She especially likes working as a translator.',
            'Ia terutama suka menjadi penerjemah.',
          ),
          distractors: ['吗', '十分'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '觉得', '律师', '这个', '职业', '怎么样', '？'],
            'What do you think of being a lawyer?',
            'Menurutmu profesi pengacara bagaimana?',
          ),
          options: [
            say(
              ['收入', '很', '高', '，', '不过', '十分', '辛苦', '。'],
              "The income is high, but it's very hard work.",
              'Penghasilannya tinggi, tetapi sangat melelahkan.',
            ),
            say(['我', '尤其', '喜欢', '吃', '饺子', '。'], 'I especially like dumplings.', 'Saya terutama suka pangsit.'),
            say(['请', '稍微', '等', '一下', '。'], 'Please wait a moment.', 'Mohon tunggu sebentar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '律师', options: ['lǜshī', 'lùshī', 'lǜshí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['律师', '这个', '职业', '十分', '辛苦', '。'],
            'Being a lawyer is very hard work.',
            'Profesi pengacara sangat melelahkan.',
          ),
        },
        { kind: K.Write, word: '律师', char: '律' },
        { kind: K.Match, words: ['职业', '律师', '法律', '尤其'] },
      ],
    },
    {
      id: 'hsk4-u36-l2',
      title: { en: 'What suits me', id: 'Yang cocok untuk saya' },
      teaches: ['能力', '适合', '特点', '区别'],
      exercises: [
        {
          kind: K.NewWord,
          word: '能力',
          example: say(
            ['这个', '工作', '需要', '中文', '能力', '。'],
            'This job requires Chinese ability.',
            'Pekerjaan ini membutuhkan kemampuan bahasa Mandarin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '适合',
          example: say(
            ['我', '觉得', '这个', '工作', '很', '适合', '你', '。'],
            'I think this job really suits you.',
            'Menurut saya pekerjaan ini sangat cocok untukmu.',
          ),
        },
        { kind: K.ChooseHanzi, word: '适合', options: ['适合', '能力', '区别'] },
        {
          kind: K.NewWord,
          word: '特点',
          example: say(
            ['这个', '职业', '的', '特点', '是', '常常', '出差', '。'],
            'A feature of this career is frequent business trips.',
            'Ciri khas profesi ini adalah sering dinas ke luar kota.',
          ),
        },
        {
          kind: K.NewWord,
          word: '区别',
          example: say(
            ['翻译', '和', '导游', '有', '什么', '区别', '？'],
            "What's the difference between a translator and a tour guide?",
            'Apa perbedaan penerjemah dan pemandu wisata?',
          ),
        },
        { kind: K.ChooseMeaning, word: '区别', options: ['区别', '特点', '适合'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 312〕 一方面……，另一方面……: on the one hand … on the other',
              id: '〔四级 312〕 一方面……，另一方面……: di satu sisi … di sisi lain',
            },
            pattern: '一方面 + A，另一方面 + B',
            rule: {
              en: 'Use it to give two sides or two reasons of one thing. Both parts usually have the same shape: 一方面要看兴趣，另一方面要看收入 "on the one hand look at your interests, on the other look at the income."',
              id: 'Dipakai untuk menyebut dua sisi atau dua alasan dari satu hal. Kedua bagian biasanya berbentuk sama: 一方面要看兴趣，另一方面要看收入 "di satu sisi lihat minat, di sisi lain lihat penghasilan."',
            },
            examples: [
              say(
                ['选择', '职业', '，', '一', '方面', '要', '看', '兴趣', '，', '另', '一', '方面', '要', '看', '收入', '。'],
                'When choosing a career, look at your interests on the one hand and the income on the other.',
                'Saat memilih profesi, di satu sisi lihat minat, di sisi lain lihat penghasilan.',
              ),
              say(
                [
                  '在',
                  '公司',
                  '打工',
                  '，',
                  '一',
                  '方面',
                  '可以',
                  '练习',
                  '中文',
                  '，',
                  '另',
                  '一',
                  '方面',
                  '可以',
                  '了解',
                  '中国',
                  '公司',
                  '。',
                ],
                'Working part-time at the company lets her practise Chinese on the one hand and get to know Chinese companies on the other.',
                'Bekerja paruh waktu di perusahaan, di satu sisi bisa berlatih bahasa Mandarin, di sisi lain bisa mengenal perusahaan Tiongkok.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['一', '方面', '看', '兴趣', '，', '另', '一', '方面', '看', '收入', '。'],
            'On the one hand look at interests, on the other look at income.',
            'Di satu sisi lihat minat, di sisi lain lihat penghasilan.',
          ),
          distractors: ['因为', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '觉得', '自己', '适合', '做', '什么', '？'],
            'What do you think you are suited to do?',
            'Menurutmu kamu cocok melakukan apa?',
          ),
          options: [
            say(
              ['翻译', '和', '导游', '有', '区别', '。'],
              'Translators and tour guides are different.',
              'Penerjemah dan pemandu wisata berbeda.',
            ),
            say(
              ['我', '中文', '不错', '，', '适合', '做', '翻译', '。'],
              'My Chinese is good, so I suit translation work.',
              'Bahasa Mandarin saya lumayan, cocok menjadi penerjemah.',
            ),
            say(['这个', '工作', '需要', '能力', '。'], 'This job needs ability.', 'Pekerjaan ini butuh kemampuan.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '适合', options: ['shìhé', 'shíhé', 'shìhē'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '觉得', '这个', '工作', '很', '适合', '我', '。'],
            'I think this job really suits me.',
            'Menurut saya pekerjaan ini sangat cocok untuk saya.',
          ),
        },
        { kind: K.Write, word: '能力', char: '能' },
        { kind: K.Match, words: ['能力', '适合', '特点', '区别'] },
      ],
    },
    {
      id: 'hsk4-u36-l3',
      title: { en: 'Doing business', id: 'Berbisnis' },
      teaches: ['生意', '赚', '经济'],
      exercises: [
        {
          kind: K.NewWord,
          word: '生意',
          example: say(
            ['海', '天', '公司', '和', '印度尼西亚', '做', '生意', '。'],
            'Haitian Company does business with Indonesia.',
            'Perusahaan Haitian berbisnis dengan Indonesia.',
          ),
        },
        {
          kind: K.NewWord,
          word: '赚',
          example: say(
            ['做', '生意', '可以', '赚', '很', '多', '钱', '，', '不过', '也', '很', '辛苦', '。'],
            'You can earn a lot doing business, but it is also hard work.',
            'Berbisnis bisa menghasilkan banyak uang, tetapi juga melelahkan.',
          ),
        },
        { kind: K.Listen, word: '赚', options: ['赚', '站', '转'] },
        {
          kind: K.NewWord,
          word: '经济',
          example: say(
            ['这', '几', '年', '，', '印度尼西亚', '的', '经济', '发展', '得', '很', '快', '。'],
            "Indonesia's economy has developed quickly in recent years.",
            'Beberapa tahun ini ekonomi Indonesia berkembang pesat.',
          ),
        },
        { kind: K.ChooseMeaning, word: '经济', options: ['经济', '生意', '能力'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 264〕 Linking words: 既然、不过、甚至、此外、并且、而',
              id: '〔四级 264〕 Kata penghubung: 既然、不过、甚至、此外、并且、而',
            },
            pattern: '既然 A，就 B；A，不过 B；A，甚至 B；A，此外 B；A，并且 B；A，而 B',
            rule: {
              en: '既然 "since (that is so)" goes with 就. 不过 "but" is softer than 但是. 甚至 "even" adds a stronger point. 此外 "besides" and 并且 "and also" add more. 而 links two contrasting things: A is like this, while B is like that.',
              id: '既然 "karena memang begitu" berpasangan dengan 就. 不过 "tetapi" lebih lembut daripada 但是. 甚至 "bahkan" menambah hal yang lebih kuat. 此外 "selain itu" dan 并且 "dan juga" menambah hal lain. 而 menghubungkan dua hal yang berlawanan: A begini, sedangkan B begitu.',
            },
            examples: [
              say(
                ['既然', '你', '喜欢', '这个', '工作', '，', '就', '好好', '做', '吧', '。'],
                'Since you like this job, do it well.',
                'Karena kamu suka pekerjaan ini, kerjakan dengan baik.',
              ),
              say(
                ['他', '工作', '很', '忙', '，', '有', '时候', '甚至', '没有', '时间', '吃', '饭', '。'],
                "He's very busy at work; sometimes he doesn't even have time to eat.",
                'Ia sangat sibuk bekerja, kadang-kadang bahkan tidak sempat makan.',
              ),
              say(
                ['律师', '收入', '高', '，', '而', '翻译', '的', '工作', '比较', '轻松', '。'],
                'Lawyers earn a lot, while translation work is more relaxed.',
                'Pengacara berpenghasilan tinggi, sedangkan pekerjaan penerjemah lebih santai.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['既然', '你', '喜欢', '，', '就', '去', '做', '吧', '。'],
            'Since you like it, go and do it.',
            'Karena kamu suka, lakukan saja.',
          ),
          distractors: ['也', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '为什么', '想', '做', '生意', '？'],
            'Why do you want to go into business?',
            'Kenapa kamu ingin berbisnis?',
          ),
          options: [
            say(
              ['印度尼西亚', '的', '经济', '发展', '得', '很', '快', '。'],
              "Indonesia's economy is developing quickly.",
              'Ekonomi Indonesia berkembang pesat.',
            ),
            say(
              ['做', '生意', '能', '赚', '钱', '，', '并且', '可以', '去', '很', '多', '地方', '。'],
              'Business makes money, and I can go to many places too.',
              'Berbisnis bisa menghasilkan uang, dan juga bisa pergi ke banyak tempat.',
            ),
            say(['律师', '要', '懂', '法律', '。'], 'Lawyers must understand the law.', 'Pengacara harus paham hukum.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '经济', options: ['jīngjì', 'jǐngjì', 'jīngjí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['做', '生意', '可以', '赚', '钱', '，', '不过', '也', '很', '辛苦', '。'],
            'Business can make money, but it is also hard work.',
            'Berbisnis bisa menghasilkan uang, tetapi juga melelahkan.',
          ),
        },
        { kind: K.Write, word: '赚', char: '赚' },
        { kind: K.Match, words: ['生意', '赚', '经济', '律师', '职业'] },
      ],
    },
    {
      id: 'hsk4-u36-l4',
      title: { en: 'A growing Asia', id: 'Asia yang tumbuh' },
      teaches: ['亚洲', '增长', '法'],
      exercises: [
        {
          kind: K.NewWord,
          word: '亚洲',
          example: say(
            ['中国', '和', '印度尼西亚', '都', '在', '亚洲', '。'],
            'China and Indonesia are both in Asia.',
            'Tiongkok dan Indonesia sama-sama di Asia.',
          ),
        },
        {
          kind: K.NewWord,
          word: '增长',
          example: say(
            ['公司', '的', '收入', '每', '年', '都', '在', '增长', '。'],
            "The company's income grows every year.",
            'Penghasilan perusahaan tumbuh setiap tahun.',
          ),
        },
        { kind: K.ChooseHanzi, word: '增长', options: ['增长', '经济', '亚洲'] },
        {
          kind: K.NewWord,
          word: '法',
          example: say(
            ['他', '是', '学', '法', '的', '，', '想', '做', '律师', '。'],
            'He studies law and wants to be a lawyer.',
            'Ia belajar hukum dan ingin menjadi pengacara.',
          ),
        },
        { kind: K.Listen, word: '亚洲', options: ['亚洲', '一起', '压力'] },
        {
          kind: K.Build,
          sentence: say(
            ['亚洲', '的', '经济', '增长', '得', '很', '快', '。'],
            "Asia's economy is growing fast.",
            'Ekonomi Asia tumbuh dengan cepat.',
          ),
          distractors: ['吗', '法'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['律师', '和', '翻译', '，', '你', '更', '喜欢', '哪个', '？'],
            'Lawyer or translator — which do you prefer?',
            'Pengacara dan penerjemah, kamu lebih suka yang mana?',
          ),
          options: [
            say(['中国', '在', '亚洲', '。'], 'China is in Asia.', 'Tiongkok ada di Asia.'),
            say(
              ['公司', '的', '收入', '在', '增长', '。'],
              "The company's income is growing.",
              'Penghasilan perusahaan sedang tumbuh.',
            ),
            say(
              ['我', '更', '喜欢', '翻译', '，', '因为', '我', '喜欢', '外语', '。'],
              'I prefer translating because I like foreign languages.',
              'Saya lebih suka menerjemahkan, karena saya suka bahasa asing.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '增长', options: ['zēngzhǎng', 'zèngzhǎng', 'zēngzhāng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['亚洲', '的', '经济', '每', '年', '都', '在', '增长', '。'],
            "Asia's economy grows every year.",
            'Ekonomi Asia tumbuh setiap tahun.',
          ),
        },
        { kind: K.Write, word: '法', char: '法' },
        { kind: K.Match, words: ['亚洲', '增长', '法', '经济', '生意'] },
      ],
    },
    {
      id: 'hsk4-u36-review',
      title: { en: 'Review: which career?', id: 'Ulasan: profesi yang mana?' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '职业', options: ['职业', '特点', '法律'] },
        { kind: K.ChooseHanzi, word: '区别', options: ['区别', '特点', '尤其'] },
        { kind: K.Listen, word: '能力', options: ['能力', '努力', '经理'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '丽娜',
              '在',
              '想',
              '自己',
              '将来',
              '的',
              '职业',
              '。',
              '做',
              '律师',
              '收入',
              '高',
              '，',
              '不过',
              '要',
              '懂',
              '中国',
              '的',
              '法律',
              '，',
              '十分',
              '难',
              '。',
              '做',
              '翻译',
              '可以',
              '用',
              '她',
              '的',
              '中文',
              '能力',
              '，',
              '尤其',
              '适合',
              '她',
              '。',
              '此外',
              '，',
              '海',
              '天',
              '公司',
              '和',
              '印度尼西亚',
              '做',
              '生意',
              '，',
              '需要',
              '会',
              '说',
              '中文',
              '的',
              '人',
              '。',
              '丽娜',
              '觉得',
              '哪个',
              '职业',
              '最',
              '适合',
              '她',
              '？',
            ],
            'Rina is thinking about her future career. Lawyers earn a lot, but she would need to know Chinese law, which is very hard. As a translator she could use her Chinese, which suits her especially well. Besides, Haitian Company does business with Indonesia and needs people who speak Chinese. Which career does Rina think suits her best?',
            'Rina sedang memikirkan profesinya kelak. Pengacara berpenghasilan tinggi, tetapi harus paham hukum Tiongkok, sangat sulit. Menjadi penerjemah bisa memakai kemampuan bahasa Mandarinnya, terutama cocok untuknya. Selain itu, Perusahaan Haitian berbisnis dengan Indonesia dan butuh orang yang bisa berbahasa Mandarin. Profesi mana yang menurut Rina paling cocok untuknya?',
          ),
          options: [
            say(['律师', '。'], 'Lawyer.', 'Pengacara.'),
            say(['翻译', '。'], 'Translator.', 'Penerjemah.'),
            say(['老师', '。'], 'Teacher.', 'Guru.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['选择', '职业', '，', '一', '方面', '看', '兴趣', '，', '另', '一', '方面', '看', '能力', '。'],
            'When choosing a career, look at interests on the one hand and ability on the other.',
            'Saat memilih profesi, di satu sisi lihat minat, di sisi lain lihat kemampuan.',
          ),
          distractors: ['因为', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '觉得', '哪个', '职业', '适合', '你', '？', '为什么', '？'],
            'Which career do you think suits you? Why?',
            'Menurutmu profesi mana yang cocok untukmu? Kenapa?',
          ),
          options: [
            say(['亚洲', '的', '经济', '在', '增长', '。'], "Asia's economy is growing.", 'Ekonomi Asia sedang tumbuh.'),
            say(
              ['我', '适合', '做', '生意', '，', '因为', '我', '喜欢', '认识', '新', '朋友', '。'],
              'Business suits me, because I like meeting new people.',
              'Bisnis cocok untuk saya, karena saya suka berkenalan dengan teman baru.',
            ),
            say(['律师', '要', '懂', '法律', '。'], 'Lawyers must understand the law.', 'Pengacara harus paham hukum.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '职业', options: ['zhíyè', 'zhīyè', 'zhíyē'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '觉得', '翻译', '这个', '职业', '尤其', '适合', '我', '。'],
            'I think translation suits me especially well.',
            'Menurut saya profesi penerjemah terutama cocok untuk saya.',
          ),
        },
        { kind: K.Write, word: '职业', char: '职' },
        { kind: K.Match, words: ['职业', '能力', '适合', '区别', '赚'] },
      ],
    },
  ],
};
