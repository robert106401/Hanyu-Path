import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT11 teaches talking about time and past experiences: what you have
 * done before and how many times, what was happening at a moment, "as soon
 * as", and "although … but". Story: Rina and Li Ming look back on the year and
 * Li Ming tells how his family celebrates the New Year.
 * Grammar: 二级 83, 86, 89, 90, 99, 101, 139, 141, 144. All text is original.
 */
export const HSK2_UNIT11: Unit = {
  id: 'hsk2-u11',
  level: 2,
  title: { en: 'Time & experiences', id: 'Waktu & pengalaman' },
  scene: {
    en: 'Say what you have done before, what was happening, and how you spend the New Year',
    id: 'Bercerita tentang pengalaman, apa yang sedang terjadi, dan cara merayakan Tahun Baru',
  },
  goal: {
    en: 'I can say what I have done before and what was happening at a time, and talk about New Year.',
    id: 'Saya bisa menyebutkan pengalaman saya, apa yang sedang terjadi pada suatu waktu, dan bercerita tentang Tahun Baru.',
  },
  emblem: '过年',
  lessons: [
    {
      id: 'hsk2-u11-l1',
      title: { en: 'New Year', id: 'Tahun Baru' },
      teaches: ['过年', '过', '时', '周', '开始'],
      exercises: [
        {
          kind: K.NewWord,
          word: '过年',
          example: say(
            ['过年', '的', '时候', '，', '我们', '一', '家人', '吃', '饺子', '。'],
            'At New Year our whole family eats dumplings.',
            'Saat Tahun Baru, seluruh keluarga kami makan pangsit.',
          ),
        },
        {
          kind: K.NewWord,
          word: '过',
          example: say(
            ['我们', '在', '家', '过', '星期天', '。'],
            'We spend Sunday at home.',
            'Kami melewatkan hari Minggu di rumah.',
          ),
        },
        { kind: K.ChooseMeaning, word: '过年', options: ['过年', '过', '星期天'] },
        {
          kind: K.NewWord,
          word: '时',
          example: say(
            ['上课', '时', '，', '我们', '说', '中文', '。'],
            'In class we speak Chinese.',
            'Saat pelajaran, kami berbicara bahasa Mandarin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '周',
          example: say(['这', '周', '我', '很', '忙', '。'], "I'm very busy this week.", 'Minggu ini saya sangat sibuk.'),
        },
        {
          kind: K.NewWord,
          word: '开始',
          example: say(
            ['我们', '九', '月', '开始', '上课', '。'],
            'Our classes start in September.',
            'Kami mulai sekolah bulan September.',
          ),
        },
        { kind: K.ChooseMeaning, word: '周', options: ['周', '时', '过年'] },
        { kind: K.Listen, word: '开始', options: ['开始', '过年', '时'] },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '九', '月', '开始', '上课', '。'],
            'Our classes start in September.',
            'Kami mulai sekolah bulan September.',
          ),
          distractors: ['周', '过'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['过年', '的', '时候', '，', '你们', '吃', '什么', '？'],
            'What do you eat at New Year?',
            'Saat Tahun Baru, kalian makan apa?',
          ),
          options: [
            say(['我们', '吃', '饺子', '。'], 'We eat dumplings.', 'Kami makan pangsit.'),
            say(
              ['我们', '九', '月', '开始', '上课', '。'],
              'Our classes start in September.',
              'Kami mulai sekolah bulan September.',
            ),
            say(['这', '周', '我', '很', '忙', '。'], "I'm very busy this week.", 'Minggu ini saya sangat sibuk.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '开始', options: ['开始', '过年', '周'] },
        { kind: K.Tone, word: '周', options: ['zhōu', 'zhóu', 'zhǒu'] },
        {
          kind: K.Speak,
          sentence: say(
            ['过年', '的', '时候', '，', '我们', '一', '家人', '吃', '饺子', '。'],
            'At New Year our whole family eats dumplings.',
            'Saat Tahun Baru, seluruh keluarga kami makan pangsit.',
          ),
        },
        { kind: K.Write, word: '时', char: '时' },
        { kind: K.Match, words: ['过', '过年', '时', '周', '开始'] },
      ],
    },
    {
      id: 'hsk2-u11-l2',
      title: { en: 'Have you ever…?', id: 'Pernahkah kamu…?' },
      teaches: ['过_guo', '次'],
      exercises: [
        {
          kind: K.NewWord,
          word: '过_guo',
          example: say(['我', '去', '过_guo', '中国', '。'], 'I have been to China.', 'Saya pernah ke Tiongkok.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 101、144〕verb + 过: have done before', id: '〔二级 101、144〕kata kerja + 过: pernah' },
            pattern: 'verb + 过 · 没有 + verb + 过',
            rule: {
              en: '过 right after a verb says you have had that experience at some time. To say you never have, put 没有 before the verb and keep 过.',
              id: '过 tepat setelah kata kerja berarti pernah mengalaminya. Untuk mengatakan belum pernah, letakkan 没有 sebelum kata kerja dan tetap pakai 过.',
            },
            examples: [
              say(['你', '吃', '过_guo', '饺子', '吗', '？'], 'Have you ever eaten dumplings?', 'Pernahkah kamu makan pangsit?'),
              say(['我', '没有', '去', '过_guo', '中国', '。'], 'I have never been to China.', 'Saya belum pernah ke Tiongkok.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '次',
          example: say(['我', '去', '过_guo', '两', '次', '。'], 'I have been twice.', 'Saya pernah ke sana dua kali.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 83〕number + 次: how many times', id: '〔二级 83〕angka + 次: berapa kali' },
            pattern: 'verb + 过 + number + 次',
            rule: {
              en: '次 counts how many times something happens. Put number + 次 after the verb (and after 过).',
              id: '次 menghitung berapa kali sesuatu terjadi. Letakkan angka + 次 setelah kata kerja (dan setelah 过).',
            },
            examples: [
              say(['我', '看', '过_guo', '三', '次', '。'], 'I have seen it three times.', 'Saya sudah menontonnya tiga kali.'),
              say(
                ['这个', '电影', '我', '看', '过_guo', '两', '次', '。'],
                'I have seen this film twice.',
                'Film ini sudah saya tonton dua kali.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '次', options: ['次', '时', '周'] },
        {
          kind: K.Build,
          sentence: say(
            ['你', '吃', '过_guo', '饺子', '吗', '？'],
            'Have you ever eaten dumplings?',
            'Pernahkah kamu makan pangsit?',
          ),
          distractors: ['次', '开始'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '去', '过_guo', '中国', '吗', '？'], 'Have you ever been to China?', 'Pernahkah kamu ke Tiongkok?'),
          options: [
            say(['我', '没有', '去', '过_guo', '中国', '。'], 'I have never been to China.', 'Saya belum pernah ke Tiongkok.'),
            say(
              ['我们', '九', '月', '开始', '上课', '。'],
              'Our classes start in September.',
              'Kami mulai sekolah bulan September.',
            ),
            say(['过年', '的', '时候', '。'], 'At New Year.', 'Saat Tahun Baru.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '次', options: ['次', '周', '时'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这个', '电影', '你', '看', '过_guo', '几', '次', '？'],
            'How many times have you seen this film?',
            'Berapa kali kamu sudah menonton film ini?',
          ),
          options: [
            say(['我', '看', '过_guo', '两', '次', '。'], 'I have seen it twice.', 'Saya sudah menontonnya dua kali.'),
            say(['这', '周', '。'], 'This week.', 'Minggu ini.'),
            say(['我们', '在', '家', '过', '星期天', '。'], 'We spend Sunday at home.', 'Kami melewatkan hari Minggu di rumah.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '次', options: ['cī', 'cí', 'cì'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '去', '过_guo', '中国', '两', '次', '。'],
            'I have been to China twice.',
            'Saya pernah ke Tiongkok dua kali.',
          ),
        },
        { kind: K.Write, word: '过_guo', char: '过' },
        { kind: K.Match, words: ['过_guo', '次', '过年', '开始', '周'] },
      ],
    },
    {
      id: 'hsk2-u11-l3',
      title: { en: 'Right then', id: 'Saat itu juga' },
      teaches: ['正', '就'],
      exercises: [
        {
          kind: K.NewWord,
          word: '正',
          example: say(['妈妈', '正', '做饭', '呢', '。'], 'Mum is cooking right now.', 'Ibu sedang memasak.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 86〕正 + verb + 呢: in the middle of', id: '〔二级 86〕正 + kata kerja + 呢: sedang' },
            pattern: 'who + 正 + verb + 呢',
            rule: {
              en: '正 … 呢 says an action is going on at that very moment, often while something else happens.',
              id: '正 … 呢 berarti tindakan sedang berlangsung tepat pada saat itu, sering ketika hal lain terjadi.',
            },
            examples: [
              say(
                ['我', '回', '家', '的', '时候', '，', '弟弟', '正', '睡觉', '呢', '。'],
                'When I got home, my little brother was sleeping.',
                'Waktu saya pulang, adik sedang tidur.',
              ),
              say(['李明', '正', '看', '书', '呢', '。'], 'Li Ming is reading right now.', 'Li Ming sedang membaca buku.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '就',
          example: say(
            ['我', '七', '点', '就', '起床', '了', '。'],
            'I was already up at seven.',
            'Saya sudah bangun jam tujuh.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 141〕一 … 就 …: as soon as', id: '〔二级 141〕一 … 就 …: begitu … langsung …' },
            pattern: 'who + 一 + A，就 + B',
            rule: {
              en: '一 before the first action and 就 before the second: B happens right after A.',
              id: '一 sebelum tindakan pertama dan 就 sebelum tindakan kedua: B terjadi segera setelah A.',
            },
            examples: [
              say(
                ['弟弟', '一', '回', '家', '就', '看', '电视', '。'],
                'My little brother watches TV as soon as he gets home.',
                'Begitu pulang, adik langsung menonton TV.',
              ),
              say(
                ['我', '一', '下课', '就', '回', '家', '。'],
                'I go home as soon as class is over.',
                'Begitu pelajaran selesai, saya langsung pulang.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 89、90〕再, 就, 都', id: '〔二级 89、90〕再, 就, 都' },
            pattern: '… 再 … · 就在 … · 都 … 了',
            rule: {
              en: '再 means "and then (after that)". 就 can stress "right there". 都 … 了 means "it is already …".',
              id: '再 berarti "baru kemudian". 就 bisa menegaskan "tepat di situ". 都 … 了 berarti "sudah …".',
            },
            examples: [
              say(
                ['你', '休息', '一下', '再', '学习', '吧', '。'],
                'Have a short rest and then study.',
                'Istirahatlah sebentar, baru belajar.',
              ),
              say(['超市', '就', '在', '那儿', '。'], 'The supermarket is right over there.', 'Supermarketnya ada di sana.'),
              say(
                ['都', '十', '点', '了', '，', '我们', '睡觉', '吧', '。'],
                "It's already ten, let's go to bed.",
                'Sudah jam sepuluh, ayo kita tidur.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '正', options: ['正', '周', '就'] },
        {
          kind: K.Build,
          sentence: say(
            ['弟弟', '一', '回', '家', '就', '看', '电视', '。'],
            'My little brother watches TV as soon as he gets home.',
            'Begitu pulang, adik langsung menonton TV.',
          ),
          distractors: ['正', '次'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '在', '做', '什么', '？'], 'What are you doing?', 'Kamu sedang apa?'),
          options: [
            say(['我', '正', '看', '书', '呢', '。'], "I'm reading.", 'Saya sedang membaca buku.'),
            say(['我', '去', '过_guo', '两', '次', '。'], 'I have been twice.', 'Saya pernah ke sana dua kali.'),
            say(['过年', '的', '时候', '。'], 'At New Year.', 'Saat Tahun Baru.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '就', options: ['就', '正', '开始'] },
        { kind: K.Tone, word: '就', options: ['jiū', 'jiú', 'jiù'] },
        {
          kind: K.Speak,
          sentence: say(
            ['都', '十', '点', '了', '，', '我们', '睡觉', '吧', '。'],
            "It's already ten, let's go to bed.",
            'Sudah jam sepuluh, ayo kita tidur.',
          ),
        },
        { kind: K.Write, word: '正', char: '正' },
        { kind: K.Match, words: ['正', '就', '次', '时', '开始'] },
      ],
    },
    {
      id: 'hsk2-u11-l4',
      title: { en: 'Although…', id: 'Walaupun…' },
      teaches: ['但是', '但', '虽然'],
      exercises: [
        {
          kind: K.NewWord,
          word: '但是',
          example: say(
            ['这个', '很', '好', '，', '但是', '很', '贵', '。'],
            "This one is good, but it's expensive.",
            'Yang ini bagus, tetapi mahal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '但',
          example: say(
            ['我', '想', '去', '，', '但', '没有', '时间', '。'],
            "I'd like to go, but I don't have time.",
            'Saya ingin pergi, tapi tidak punya waktu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '虽然',
          example: say(
            ['虽然', '很', '忙', '，', '但是', '我', '很', '高兴', '。'],
            "Although I'm busy, I'm happy.",
            'Walaupun sibuk, saya senang.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 99、139〕虽然 …，但是 …', id: '〔二级 99、139〕虽然 …，但是 …' },
            pattern: '虽然 A，但是 / 但 B',
            rule: {
              en: 'In Chinese you say both halves: 虽然 (although) opens the first part and 但是 or 但 (but) opens the second.',
              id: 'Dalam bahasa Mandarin kedua bagian diucapkan: 虽然 (walaupun) membuka bagian pertama dan 但是 atau 但 (tetapi) membuka bagian kedua.',
            },
            examples: [
              say(
                ['虽然', '很', '忙', '，', '但是', '我', '很', '高兴', '。'],
                "Although I'm busy, I'm happy.",
                'Walaupun sibuk, saya senang.',
              ),
              say(
                ['饺子', '很', '好吃', '，', '但', '有点儿', '贵', '。'],
                'The dumplings are tasty, but a bit pricey.',
                'Pangsitnya enak, tapi agak mahal.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '但是', options: ['但是', '虽然', '时'] },
        {
          kind: K.Build,
          sentence: say(
            ['虽然', '很', '忙', '，', '但是', '我', '很', '高兴', '。'],
            "Although I'm busy, I'm happy.",
            'Walaupun sibuk, saya senang.',
          ),
          distractors: ['就', '正'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['今年', '你', '学', '中文', '，', '怎么样', '？'],
            'How was learning Chinese this year?',
            'Bagaimana belajar bahasa Mandarin tahun ini?',
          ),
          options: [
            say(
              ['虽然', '很', '忙', '，', '但是', '我', '很', '高兴', '。'],
              "Although I'm busy, I'm happy.",
              'Walaupun sibuk, saya senang.',
            ),
            say(['我', '去', '过_guo', '两', '次', '。'], 'I have been twice.', 'Saya pernah ke sana dua kali.'),
            say(['妈妈', '正', '做饭', '呢', '。'], 'Mum is cooking right now.', 'Ibu sedang memasak.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '虽然', options: ['虽然', '但是', '开始'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['去年', '你', '去', '过_guo', '哪儿', '？'],
            'Where did you go last year?',
            'Tahun lalu kamu pernah ke mana?',
          ),
          options: [
            say(['我', '去', '过_guo', '中国', '一', '次', '。'], 'I went to China once.', 'Saya pernah ke Tiongkok sekali.'),
            say(['这个', '很', '好', '。'], 'This one is good.', 'Yang ini bagus.'),
            say(['我', '正', '看', '书', '呢', '。'], "I'm reading.", 'Saya sedang membaca buku.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '但', options: ['dān', 'dán', 'dàn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '想', '去', '，', '但', '没有', '时间', '。'],
            "I'd like to go, but I don't have time.",
            'Saya ingin pergi, tapi tidak punya waktu.',
          ),
        },
        { kind: K.Write, word: '但是', char: '是' },
        { kind: K.Match, words: ['虽然', '但是', '正', '就', '过年'] },
      ],
    },
    {
      id: 'hsk2-u11-l5',
      title: { en: 'Review: this year', id: 'Ulasan: tahun ini' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '开始', options: ['开始', '过年', '虽然'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '去', '过_guo', '中国', '两', '次', '。'],
            'I have been to China twice.',
            'Saya pernah ke Tiongkok dua kali.',
          ),
          distractors: ['正', '周'],
        },
        { kind: K.Listen, word: '过年', options: ['过年', '开始', '虽然'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你们', '怎么', '过年', '？'],
            'How do you celebrate the New Year?',
            'Bagaimana kalian merayakan Tahun Baru?',
          ),
          options: [
            say(
              ['我们', '一', '家人', '吃', '饺子', '。'],
              'Our whole family eats dumplings.',
              'Seluruh keluarga kami makan pangsit.',
            ),
            say(
              ['我', '一', '下课', '就', '回', '家', '。'],
              'I go home as soon as class is over.',
              'Begitu pelajaran selesai, saya langsung pulang.',
            ),
            say(['这', '周', '很', '忙', '。'], 'This week is busy.', 'Minggu ini sibuk.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '一', '下课', '就', '回', '家', '。'],
            'I go home as soon as class is over.',
            'Begitu pelajaran selesai, saya langsung pulang.',
          ),
          distractors: ['正', '次'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '休息', '一下', '再', '学习', '吧', '。'],
            'Have a short rest and then study.',
            'Istirahatlah sebentar, baru belajar.',
          ),
          options: [
            say(['好', '，', '谢谢', '！'], 'OK, thanks!', 'Baik, terima kasih!'),
            say(['我', '去', '过_guo', '两', '次', '。'], 'I have been twice.', 'Saya pernah ke sana dua kali.'),
            say(['这个', '很', '好', '。'], 'This one is good.', 'Yang ini bagus.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '周', options: ['周', '次', '时'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '一', '年', '，', '我', '学', '了', '很', '多', '。'],
            'This year I learned a lot.',
            'Tahun ini saya belajar banyak.',
          ),
        },
        { kind: K.Write, word: '过年', char: '年' },
        { kind: K.Match, words: ['过年', '开始', '周', '次', '虽然'] },
      ],
    },
  ],
};
