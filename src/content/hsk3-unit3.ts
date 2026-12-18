import { HSK3_U3_TEXT } from './hsk3-text/u3';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT3 is about how to study: exam results come out, Li Ming shares how
 * to learn a language, and Rina's little brother starts junior high. It uses
 * 2025 level-1 and level-2 words, HSK 3 unit 1–2 words and this unit's
 * level-3 words only. Grammar: 〔三级 165〕只, 〔三级 169〕必须/一定,
 * 〔三级 166〕才 (just), 〔三级 178、239〕只有……才……, 〔三级 187〕越来越,
 * 〔三级 178、240〕只要……就…… and 〔三级 197〕越……越……. All text is original.
 */
export const HSK3_UNIT3: Unit = {
  id: 'hsk3-u3',
  level: 3,
  title: { en: 'Study habits & grades', id: 'Cara belajar & nilai' },
  scene: {
    en: 'Exam results are out, Li Ming shares how he learns languages, and little brother starts junior high',
    id: 'Nilai ujian sudah keluar, Li Ming berbagi cara belajar bahasa, dan adik mulai masuk SMP',
  },
  goal: {
    en: 'I can talk about my exam results and how I study a language.',
    id: 'Saya bisa membicarakan hasil ujian saya dan cara saya belajar bahasa.',
  },
  emblem: '学',
  lessons: [
    {
      id: 'hsk3-u3-l1',
      title: { en: 'Exam results are out', id: 'Nilai ujian sudah keluar' },
      teaches: ['成绩', '数学', '差', '难', '容易', '只_zhi'],
      exercises: [
        {
          kind: K.NewWord,
          word: '成绩',
          example: say(['考试', '成绩', '出来', '了', '。'], 'The exam results are out.', 'Nilai ujian sudah keluar.'),
        },
        {
          kind: K.NewWord,
          word: '数学',
          example: say(
            ['丽娜', '不', '太', '喜欢', '数学', '。'],
            "Rina doesn't really like maths.",
            'Rina kurang suka matematika.',
          ),
        },
        { kind: K.ChooseMeaning, word: '成绩', options: ['成绩', '考试', '数学'] },
        {
          kind: K.NewWord,
          word: '差',
          example: say(
            ['丽娜', '的', '数学', '成绩', '有点儿', '差', '。'],
            "Rina's maths result is a bit poor.",
            'Nilai matematika Rina agak jelek.',
          ),
        },
        {
          kind: K.NewWord,
          word: '难',
          example: say(['这', '次', '考试', '很', '难', '。'], 'This exam was hard.', 'Ujian kali ini sulit.'),
        },
        { kind: K.Listen, word: '难', options: ['难', '忙', '来'] },
        {
          kind: K.NewWord,
          word: '容易',
          example: say(['这', '个', '题', '很', '容易', '。'], 'This question is easy.', 'Soal ini mudah.'),
        },
        { kind: K.ChooseMeaning, word: '容易', options: ['容易', '难', '差'] },
        {
          kind: K.NewWord,
          word: '只_zhi',
          example: say(
            ['丽娜', '只_zhi', '错', '了', '一', '个', '题', '。'],
            'Rina got only one question wrong.',
            'Rina hanya salah satu soal.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 165〕 只 + verb: only', id: '〔三级 165〕 只 + kata kerja: hanya' },
            pattern: '只 + verb (+ amount)',
            rule: {
              en: '只 (zhǐ) goes right before the verb and means "only": 只喝茶 "only drinks tea", 只考了六十分 "only scored sixty". It never goes before the subject. Do not mix it up with 只 zhī, the measure word for animals.',
              id: '只 (zhǐ) diletakkan tepat sebelum kata kerja dan berarti "hanya": 只喝茶 "hanya minum teh", 只考了六十分 "hanya dapat nilai enam puluh". Tidak pernah sebelum subjek. Jangan tertukar dengan 只 zhī, kata satuan untuk binatang.',
            },
            examples: [
              say(
                ['我', '数学', '只_zhi', '考', '了', '六', '十', '分', '。'],
                'I only scored sixty in maths.',
                'Nilai matematika saya hanya enam puluh.',
              ),
              say(
                ['李明', '只_zhi', '喝', '茶', '，', '不', '喝', '咖啡', '。'],
                'Li Ming only drinks tea, not coffee.',
                'Li Ming hanya minum teh, tidak minum kopi.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '次', '考试', '我', '只_zhi', '错', '了', '两', '个', '题', '。'],
            'I only got two questions wrong in this exam.',
            'Di ujian kali ini saya hanya salah dua soal.',
          ),
          distractors: ['都', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '的', '数学', '成绩', '怎么样', '？'],
            "How's your maths result?",
            'Bagaimana nilai matematikamu?',
          ),
          options: [
            say(['我', '喜欢', '中文', '。'], 'I like Chinese.', 'Saya suka bahasa Mandarin.'),
            say(
              ['有点儿', '差', '，', '只_zhi', '考', '了', '六', '十', '分', '。'],
              'A bit poor. I only scored sixty.',
              'Agak jelek, hanya dapat enam puluh.',
            ),
            say(['考试', '在', '明天', '。'], 'The exam is tomorrow.', 'Ujiannya besok.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这', '次', '考试', '难', '不', '难', '？'],
            'Was this exam hard?',
            'Ujian kali ini sulit tidak?',
          ),
          options: [
            say(['不', '难', '，', '很', '容易', '。'], 'Not hard. It was easy.', 'Tidak sulit, mudah sekali.'),
            say(['我', '有', '两', '本', '书', '。'], 'I have two books.', 'Saya punya dua buku.'),
            say(['今天', '星期', '三', '。'], "It's Wednesday today.", 'Hari ini hari Rabu.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '数学', options: ['shùxué', 'shūxué', 'shùxuě'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '次', '考试', '不', '难', '，', '很', '容易', '。'],
            "This exam wasn't hard; it was easy.",
            'Ujian kali ini tidak sulit, mudah sekali.',
          ),
        },
        { kind: K.Write, word: '只_zhi', char: '只' },
        { kind: K.Match, words: ['成绩', '数学', '差', '难', '容易'] },
      ],
    },
    {
      id: 'hsk3-u3-l2',
      title: { en: 'Working hard', id: 'Belajar dengan giat' },
      teaches: ['复习', '认真', '努力', '简单', '必须', '一定'],
      exercises: [
        {
          kind: K.NewWord,
          word: '复习',
          example: say(
            ['明天', '有', '考试', '，', '今天', '晚上', '要', '复习', '。'],
            "There's an exam tomorrow, so I have to revise tonight.",
            'Besok ada ujian, malam ini harus mengulang pelajaran.',
          ),
        },
        {
          kind: K.NewWord,
          word: '认真',
          example: say(
            ['丽娜', '学习', '很', '认真', '。'],
            'Rina studies very conscientiously.',
            'Rina belajar dengan sangat tekun.',
          ),
        },
        { kind: K.ChooseMeaning, word: '认真', options: ['认真', '努力', '聪明'] },
        {
          kind: K.NewWord,
          word: '努力',
          example: say(
            ['我们', '要', '努力', '学习', '。'],
            'We should study hard.',
            'Kita harus belajar dengan giat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '简单',
          example: say(['这', '个', '句子', '很', '简单', '。'], 'This sentence is simple.', 'Kalimat ini sederhana.'),
        },
        { kind: K.Listen, word: '简单', options: ['简单', '今天', '时间'] },
        {
          kind: K.NewWord,
          word: '必须',
          example: say(
            ['你', '必须', '每', '天', '复习', '。'],
            'You must revise every day.',
            'Kamu harus mengulang pelajaran setiap hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '一定',
          example: say(
            ['我', '一定', '努力', '学习', '。'],
            'I will definitely study hard.',
            'Saya pasti akan belajar dengan giat.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 169〕 必须 and 一定', id: '〔三级 169〕 必须 dan 一定' },
            pattern: '必须 / 一定 + verb',
            rule: {
              en: 'Both go before the verb. 必须 means "must, have to": there is no other choice. 一定 means "definitely, for sure": you promise it or you are sure it is true.',
              id: 'Keduanya diletakkan sebelum kata kerja. 必须 berarti "harus": tidak ada pilihan lain. 一定 berarti "pasti": kamu berjanji atau yakin hal itu benar.',
            },
            examples: [
              say(
                ['学生', '必须', '写', '作业', '。'],
                'Students must do their homework.',
                'Mahasiswa harus mengerjakan PR.',
              ),
              say(['明天', '我', '一定', '来', '。'], "I'll definitely come tomorrow.", 'Besok saya pasti datang.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '必须', '认真', '复习', '。'],
            'We must revise carefully.',
            'Kita harus mengulang pelajaran dengan tekun.',
          ),
          distractors: ['吗', '的'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['明天', '有', '考试', '，', '你', '准备', '好', '了', '吗', '？'],
            "There's an exam tomorrow. Are you ready?",
            'Besok ada ujian. Kamu sudah siap?',
          ),
          options: [
            say(['这', '个', '字', '很', '简单', '。'], 'This character is simple.', 'Huruf ini sederhana.'),
            say(['我', '的', '铅笔', '在', '这儿', '。'], 'My pencil is here.', 'Pensil saya di sini.'),
            say(
              ['还', '没有', '，', '今天', '晚上', '我', '一定', '认真', '复习', '。'],
              "Not yet. Tonight I'll definitely revise carefully.",
              'Belum. Malam ini saya pasti mengulang pelajaran dengan tekun.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '认真', options: ['rènzhēn', 'rěnzhēn', 'rènzhěn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['你', '必须', '每', '天', '认真', '复习', '。'],
            'You must revise carefully every day.',
            'Kamu harus mengulang pelajaran dengan tekun setiap hari.',
          ),
        },
        { kind: K.Write, word: '必须', char: '必' },
        { kind: K.Match, words: ['复习', '认真', '努力', '必须', '一定'] },
      ],
    },
    {
      id: 'hsk3-u3-l3',
      title: { en: 'How to learn a language', id: 'Cara belajar bahasa' },
      teaches: ['外语', '语言', '方法', '才', '只有'],
      exercises: [
        {
          kind: K.NewWord,
          word: '外语',
          example: say(
            ['李明', '在', '学习', '外语', '。'],
            'Li Ming is learning a foreign language.',
            'Li Ming sedang belajar bahasa asing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '语言',
          example: say(
            ['汉语', '是', '很', '有意思', '的', '语言', '。'],
            'Chinese is a really interesting language.',
            'Bahasa Mandarin adalah bahasa yang sangat menarik.',
          ),
        },
        { kind: K.ChooseMeaning, word: '语言', options: ['语言', '外语', '汉字'] },
        {
          kind: K.NewWord,
          word: '方法',
          example: say(
            ['你', '学', '汉语', '的', '方法', '很', '好', '。'],
            'Your way of learning Chinese is good.',
            'Caramu belajar bahasa Mandarin bagus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '才',
          example: say(
            ['弟弟', '才', '到', '家', '，', '还', '没有', '吃', '饭', '。'],
            "Little brother has just got home and hasn't eaten yet.",
            'Adik baru sampai di rumah, belum makan.',
          ),
        },
        { kind: K.Listen, word: '才', options: ['才', '菜', '在'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 166〕 才 + verb: just now', id: '〔三级 166〕 才 + kata kerja: baru saja' },
            pattern: '才 + verb',
            rule: {
              en: 'Put 才 before a verb to say it happened only a moment ago: 电影才开始 "the film has only just started". It often comes with a second part saying what has not happened yet.',
              id: 'Letakkan 才 sebelum kata kerja untuk mengatakan hal itu baru saja terjadi: 电影才开始 "filmnya baru saja mulai". Sering diikuti bagian kedua tentang apa yang belum terjadi.',
            },
            examples: [
              say(['电影', '才', '开始', '。'], 'The film has only just started.', 'Filmnya baru saja mulai.'),
              say(
                ['李明', '才', '来', '，', '还', '不', '认识', '大家', '。'],
                "Li Ming has only just arrived and doesn't know everyone yet.",
                'Li Ming baru datang, belum kenal semua orang.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '只有',
          example: say(
            ['只有', '多', '说', '，', '才', '能', '说', '好', '。'],
            'Only by speaking a lot can you speak well.',
            'Hanya dengan banyak bicara kamu bisa bicara dengan baik.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 178、239〕 只有……才……: only if', id: '〔三级 178、239〕 只有……才……: hanya jika' },
            pattern: '只有 + condition，(subject) + 才 + result',
            rule: {
              en: 'Use 只有……才…… when one condition is the only way to get a result: 只有多练习，才能学好 "only with lots of practice can you learn it well". 只有 starts the first part; 才 goes before the verb in the second part.',
              id: 'Pakai 只有……才…… saat satu syarat adalah satu-satunya cara mendapat hasil: 只有多练习，才能学好 "hanya dengan banyak berlatih kamu bisa menguasainya". 只有 di awal bagian pertama; 才 sebelum kata kerja di bagian kedua.',
            },
            examples: [
              say(
                ['只有', '每', '天', '练习', '，', '才', '能', '学', '好', '外语', '。'],
                'Only by practising every day can you learn a foreign language well.',
                'Hanya dengan berlatih setiap hari kamu bisa menguasai bahasa asing.',
              ),
              say(
                ['只有', '认真', '复习', '，', '才', '能', '考', '好', '。'],
                'Only by revising carefully can you do well in the exam.',
                'Hanya dengan mengulang pelajaran dengan tekun kamu bisa lulus dengan baik.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['只有', '多', '听', '多', '说', '，', '才', '能', '学', '好', '语言', '。'],
            'Only by listening and speaking a lot can you learn a language well.',
            'Hanya dengan banyak mendengar dan berbicara kamu bisa menguasai bahasa.',
          ),
          distractors: ['就', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['学', '外语', '有', '什么', '好', '方法', '？'],
            "What's a good way to learn a foreign language?",
            'Apa cara yang bagus untuk belajar bahasa asing?',
          ),
          options: [
            say(['我', '才', '到', '家', '。'], "I've just got home.", 'Saya baru sampai di rumah.'),
            say(
              ['只有', '每', '天', '练习', '，', '才', '能', '学', '好', '。'],
              'Only by practising every day can you learn it well.',
              'Hanya dengan berlatih setiap hari kamu bisa menguasainya.',
            ),
            say(
              ['我', '的', '外语', '老师', '很', '高', '。'],
              'My foreign-language teacher is tall.',
              'Guru bahasa asing saya tinggi.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '方法', options: ['fāngfǎ', 'fángfǎ', 'fāngfā'] },
        {
          kind: K.Speak,
          sentence: say(
            ['只有', '多', '说', '，', '才', '能', '说', '好', '。'],
            'Only by speaking a lot can you speak well.',
            'Hanya dengan banyak bicara kamu bisa bicara dengan baik.',
          ),
        },
        { kind: K.Write, word: '才', char: '才' },
        { kind: K.Match, words: ['外语', '语言', '方法', '只有', '才'] },
      ],
    },
    {
      id: 'hsk3-u3-l4',
      title: { en: 'Better and better', id: 'Makin lama makin baik' },
      teaches: ['水平', '提高', '越', '只要', '常用'],
      exercises: [
        {
          kind: K.NewWord,
          word: '水平',
          example: say(
            ['丽娜', '的', '中文', '水平', '很', '高', '。'],
            "Rina's Chinese level is high.",
            'Kemampuan bahasa Mandarin Rina tinggi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '提高',
          example: say(
            ['丽娜', '想', '提高', '中文', '水平', '。'],
            'Rina wants to improve her Chinese.',
            'Rina ingin meningkatkan kemampuan bahasa Mandarinnya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '水平', options: ['水平', '方法', '成绩'] },
        {
          kind: K.NewWord,
          word: '越',
          example: say(
            ['丽娜', '的', '中文', '越', '来', '越', '好', '。'],
            "Rina's Chinese is getting better and better.",
            'Bahasa Mandarin Rina makin lama makin bagus.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 187〕 越来越: more and more', id: '〔三级 187〕 越来越: makin lama makin' },
            pattern: '越来越 + adjective',
            rule: {
              en: 'Put 越来越 before an adjective to say something keeps changing in that direction: 越来越好 "better and better". Do not add 很 after it.',
              id: 'Letakkan 越来越 sebelum kata sifat untuk mengatakan sesuatu terus berubah ke arah itu: 越来越好 "makin lama makin baik". Jangan tambahkan 很 sesudahnya.',
            },
            examples: [
              say(
                ['天气', '越', '来', '越', '热', '了', '。'],
                'The weather is getting hotter and hotter.',
                'Cuaca makin lama makin panas.',
              ),
              say(
                ['丽娜', '的', '中文', '水平', '越', '来', '越', '高', '。'],
                "Rina's Chinese keeps getting better.",
                'Kemampuan bahasa Mandarin Rina makin lama makin tinggi.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '只要',
          example: say(
            ['只要', '每', '天', '练习', '，', '就', '能', '提高', '。'],
            'As long as you practise every day, you will improve.',
            'Asalkan berlatih setiap hari, kamu pasti meningkat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '常用',
          example: say(
            ['这些', '是', '常用', '的', '汉字', '。'],
            'These are commonly used characters.',
            'Ini huruf-huruf Mandarin yang sering dipakai.',
          ),
        },
        { kind: K.Listen, word: '常用', options: ['常用', '唱', '上午'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 178、240〕 只要……就……: as long as', id: '〔三级 178、240〕 只要……就……: asalkan' },
            pattern: '只要 + condition，(subject) + 就 + result',
            rule: {
              en: 'Use 只要……就…… when one condition is enough for the result: 只要每天练习，就能提高 "as long as you practise every day, you will improve". Compare 只有……才……, where the condition is the only way.',
              id: 'Pakai 只要……就…… saat satu syarat sudah cukup untuk hasilnya: 只要每天练习，就能提高 "asalkan berlatih setiap hari, kamu akan meningkat". Bandingkan dengan 只有……才……, di mana syaratnya satu-satunya cara.',
            },
            examples: [
              say(
                ['只要', '每', '天', '学', '五', '个', '常用', '词', '，', '水平', '就', '能', '提高', '。'],
                'As long as you learn five common words a day, your level will rise.',
                'Asalkan belajar lima kata yang sering dipakai setiap hari, kemampuanmu akan naik.',
              ),
              say(
                ['只要', '明天', '不', '下雨', '，', '我们', '就', '去', '。'],
                "As long as it doesn't rain tomorrow, we'll go.",
                'Asalkan besok tidak hujan, kita pergi.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '中文', '越', '来', '越', '好', '了', '。'],
            'My Chinese is getting better and better.',
            'Bahasa Mandarin saya makin lama makin bagus.',
          ),
          distractors: ['很', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '的', '中文', '怎么', '这么', '好', '？'],
            'How is your Chinese so good?',
            'Kok bahasa Mandarinmu bagus sekali?',
          ),
          options: [
            say(['我', '喜欢', '数学', '。'], 'I like maths.', 'Saya suka matematika.'),
            say(['我', '的', '书', '很', '多', '。'], 'I have lots of books.', 'Buku saya banyak.'),
            say(
              ['只要', '每', '天', '练习', '，', '就', '能', '提高', '。'],
              'As long as you practise every day, you improve.',
              'Asalkan berlatih setiap hari, pasti meningkat.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '的', '中文', '水平', '怎么样', '？'],
            "How's your Chinese level?",
            'Bagaimana kemampuan bahasa Mandarinmu?',
          ),
          options: [
            say(['越', '来', '越', '高', '了', '！'], 'Getting better and better!', 'Makin lama makin tinggi!'),
            say(['我', '有', '一', '本', '词典', '。'], 'I have a dictionary.', 'Saya punya kamus.'),
            say(['我', '是', '在', '雅加达', '出生', '的', '。'], 'I was born in Jakarta.', 'Saya lahir di Jakarta.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '提高', options: ['tígāo', 'tīgāo', 'tígǎo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['只要', '每', '天', '练习', '，', '中文', '水平', '就', '能', '提高', '。'],
            'As long as you practise every day, your Chinese will improve.',
            'Asalkan berlatih setiap hari, kemampuan bahasa Mandarinmu akan meningkat.',
          ),
        },
        { kind: K.Write, word: '水平', char: '水' },
        { kind: K.Match, words: ['水平', '提高', '越', '只要', '常用'] },
      ],
    },
    {
      id: 'hsk3-u3-l5',
      title: { en: 'Junior high', id: 'SMP' },
      teaches: ['初中', '迟到', '图书馆', '用', '有用'],
      exercises: [
        {
          kind: K.NewWord,
          word: '初中',
          example: say(
            ['弟弟', '今年', '上', '初中', '了', '。'],
            'Little brother started junior high this year.',
            'Adik masuk SMP tahun ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '迟到',
          example: say(
            ['弟弟', '今天', '上学', '迟到', '了', '。'],
            'Little brother was late for school today.',
            'Adik terlambat ke sekolah hari ini.',
          ),
        },
        { kind: K.ChooseMeaning, word: '迟到', options: ['迟到', '起床', '上学'] },
        {
          kind: K.NewWord,
          word: '图书馆',
          example: say(
            ['丽娜', '在', '图书馆', '复习', '。'],
            'Rina is revising in the library.',
            'Rina mengulang pelajaran di perpustakaan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '用',
          example: say(
            ['我', '可以', '用', '一下', '你', '的', '铅笔', '吗', '？'],
            'Can I use your pencil for a moment?',
            'Boleh saya pakai pensilmu sebentar?',
          ),
        },
        {
          kind: K.NewWord,
          word: '有用',
          example: say(
            ['这', '本', '词典', '很', '有用', '。'],
            'This dictionary is very useful.',
            'Kamus ini sangat berguna.',
          ),
        },
        { kind: K.Listen, word: '有用', options: ['有用', '游泳', '有点儿'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 197〕 越……越……: the more…, the more…', id: '〔三级 197〕 越……越……: makin… makin…' },
            pattern: '越 + verb + 越 + adjective',
            rule: {
              en: 'Put 越 before two words to say the second grows as the first grows: 越学越喜欢 "the more I study, the more I like it". The first 越 is often followed by a verb, the second by an adjective or a verb of feeling.',
              id: 'Letakkan 越 sebelum dua kata untuk mengatakan yang kedua bertambah seiring yang pertama: 越学越喜欢 "makin belajar makin suka". 越 pertama sering diikuti kata kerja, yang kedua diikuti kata sifat atau kata kerja perasaan.',
            },
            examples: [
              say(
                ['汉字', '越', '写', '越', '好看', '。'],
                'The more you write characters, the nicer they look.',
                'Makin sering ditulis, huruf Mandarin makin bagus.',
              ),
              say(
                ['课文', '越', '读', '越', '有意思', '。'],
                'The more I read the text, the more interesting it gets.',
                'Makin dibaca, teksnya makin menarik.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '越', '学', '越', '喜欢', '中文', '。'],
            'The more I learn Chinese, the more I like it.',
            'Makin belajar, saya makin suka bahasa Mandarin.',
          ),
          distractors: ['来', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '弟弟', '上', '几', '年级', '了', '？'],
            'What year is your little brother in?',
            'Adikmu kelas berapa sekarang?',
          ),
          options: [
            say(['他', '在', '图书馆', '。'], "He's in the library.", 'Dia di perpustakaan.'),
            say(
              ['他', '上', '初中', '一', '年级', '了', '。'],
              "He's in the first year of junior high.",
              'Dia sudah kelas satu SMP.',
            ),
            say(['他', '的', '数学', '很', '好', '。'], "He's good at maths.", 'Matematikanya bagus.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['晚上', '你', '去', '哪儿', '复习', '？'],
            'Where are you going to revise this evening?',
            'Malam ini kamu mengulang pelajaran di mana?',
          ),
          options: [
            say(
              ['我', '去', '图书馆', '复习', '。'],
              "I'm going to the library to revise.",
              'Saya ke perpustakaan untuk mengulang pelajaran.',
            ),
            say(['我', '用', '铅笔', '写', '。'], 'I write with a pencil.', 'Saya menulis dengan pensil.'),
            say(['我', '的', '成绩', '很', '好', '。'], 'My results are good.', 'Nilai saya bagus.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '迟到', options: ['chídào', 'chīdào', 'chídǎo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['弟弟', '今年', '上', '初中', '了', '，', '越', '学', '越', '努力', '。'],
            'Little brother started junior high this year, and he works harder and harder.',
            'Adik masuk SMP tahun ini, makin belajar makin giat.',
          ),
        },
        { kind: K.Write, word: '用', char: '用' },
        { kind: K.Match, words: ['初中', '迟到', '图书馆', '用', '有用'] },
      ],
    },
    HSK3_U3_TEXT,
    {
      id: 'hsk3-u3-review',
      title: { en: 'Review: study habits', id: 'Ulasan: cara belajar' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '图书馆', options: ['图书馆', '饭馆', '商店'] },
        { kind: K.Listen, word: '努力', options: ['努力', '女儿', '你'] },
        { kind: K.ChooseMeaning, word: '简单', options: ['简单', '有用', '常用'] },
        {
          kind: K.Build,
          sentence: say(
            ['只要', '你', '认真', '复习', '，', '成绩', '就', '会', '提高', '。'],
            'As long as you revise carefully, your results will improve.',
            'Asalkan kamu mengulang pelajaran dengan tekun, nilaimu akan naik.',
          ),
          distractors: ['才', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这', '个', '学期', '你', '想', '怎么', '学习', '？'],
            'How do you want to study this term?',
            'Semester ini kamu mau belajar bagaimana?',
          ),
          options: [
            say(
              ['我', '想', '每', '天', '去', '图书馆', '，', '提高', '中文', '水平', '。'],
              'I want to go to the library every day and improve my Chinese.',
              'Saya mau ke perpustakaan setiap hari dan meningkatkan bahasa Mandarin saya.',
            ),
            say(['我', '的', '数学', '很', '差', '。'], "I'm bad at maths.", 'Matematika saya jelek.'),
            say(['弟弟', '上', '初中', '了', '。'], 'Little brother is in junior high.', 'Adik sudah SMP.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['怎样', '才', '能', '提高', '中文', '水平', '？'],
            'How can you improve your Chinese?',
            'Bagaimana cara meningkatkan kemampuan bahasa Mandarin?',
          ),
          options: [
            say(['外语', '很', '难', '。'], 'Foreign languages are hard.', 'Bahasa asing sulit.'),
            say(
              ['我', '才', '到', '图书馆', '。'],
              "I've just got to the library.",
              'Saya baru sampai di perpustakaan.',
            ),
            say(
              ['只有', '多', '听', '多', '说', '，', '才', '能', '提高', '。'],
              'Only by listening and speaking a lot can you improve.',
              'Hanya dengan banyak mendengar dan berbicara kamu bisa meningkat.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '简单', options: ['jiǎndān', 'jiàndān', 'jiǎndàn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['只有', '每', '天', '复习', '，', '成绩', '才', '能', '提高', '。'],
            'Only by revising every day can your results improve.',
            'Hanya dengan mengulang pelajaran setiap hari nilaimu bisa naik.',
          ),
        },
        { kind: K.Write, word: '难', char: '难' },
        { kind: K.Match, words: ['成绩', '方法', '水平', '迟到', '必须'] },
      ],
    },
  ],
};
