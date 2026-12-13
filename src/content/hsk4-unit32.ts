import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT32 is about Rina's colleagues: everyone has a different
 * personality, she greets people, makes a good impression and learns that
 * work is work and friends are friends.
 * Uses 2025 level 1–3 words, level-4 words of units 1–31 and this unit's words.
 * Grammar: 〔四级 246〕各、各位、各种、任何、此, 〔四级 276〕就是说/这就是说,
 * 〔四级 286〕X是X，Y是Y. All text is original.
 */
export const HSK4_UNIT32: Unit = {
  id: 'hsk4-u32',
  level: 4,
  title: { en: 'Colleagues', id: 'Rekan kerja' },
  scene: {
    en: 'Each new colleague has a different personality; little by little Rina gets to know them all',
    id: 'Setiap rekan baru punya kepribadian yang berbeda; perlahan Rina mengenal mereka semua',
  },
  emblem: '同事',
  lessons: [
    {
      id: 'hsk4-u32-l1',
      title: { en: 'Meet the team', id: 'Kenalan dengan tim' },
      teaches: ['友好', '幽默', '活泼', '害羞', '帅', '姑娘'],
      exercises: [
        {
          kind: K.NewWord,
          word: '友好',
          example: say(
            ['新', '同事', '们', '对', '丽娜', '都', '很', '友好', '。'],
            'The new colleagues are all very friendly to Rina.',
            'Rekan-rekan baru semuanya sangat ramah kepada Rina.',
          ),
        },
        {
          kind: K.NewWord,
          word: '幽默',
          example: say(
            ['经理', '说话', '很', '幽默', '，', '大家', '都', '笑', '了', '。'],
            'The manager speaks with a lot of humour, and everyone laughed.',
            'Manajer bicaranya lucu, semua orang tertawa.',
          ),
        },
        { kind: K.ChooseMeaning, word: '幽默', options: ['幽默', '友好', '害羞'] },
        {
          kind: K.NewWord,
          word: '活泼',
          example: say(
            ['坐', '在', '丽娜', '旁边', '的', '同事', '很', '活泼', '。'],
            'The colleague sitting next to Rina is very lively.',
            'Rekan yang duduk di sebelah Rina sangat ceria.',
          ),
        },
        {
          kind: K.NewWord,
          word: '害羞',
          example: say(
            ['他', '有点儿', '害羞', '，', '不', '太', '爱', '说话', '。'],
            "He's a bit shy and doesn't talk much.",
            'Dia agak pemalu, tidak terlalu suka bicara.',
          ),
        },
        { kind: K.Listen, word: '害羞', options: ['害羞', '害怕', '还是'] },
        {
          kind: K.NewWord,
          word: '帅',
          example: say(
            ['这', '个', '新', '同事', '长', '得', '很', '帅', '。'],
            'This new colleague is very handsome.',
            'Rekan baru ini tampan sekali.',
          ),
        },
        {
          kind: K.NewWord,
          word: '姑娘',
          example: say(
            ['那', '个', '姑娘', '是', '我们', '组', '的', '。'],
            'That girl is on our team.',
            'Gadis itu anggota tim kami.',
          ),
        },
        { kind: K.ChooseHanzi, word: '活泼', options: ['活泼', '生活', '干净'] },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '组', '的', '同事', '都', '很', '友好', '。'],
            'The colleagues on our team are all very friendly.',
            'Rekan-rekan di tim kami semuanya ramah.',
          ),
          distractors: ['帅', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '的', '新', '同事', '怎么样', '？'],
            'What are your new colleagues like?',
            'Bagaimana rekan-rekan barumu?',
          ),
          options: [
            say(['我', '很', '害羞', '吗', '？'], 'Am I very shy?', 'Apakah saya pemalu?'),
            say(
              ['他们', '都', '很', '友好', '，', '经理', '还', '很', '幽默', '。'],
              "They're all very friendly, and the manager is funny too.",
              'Mereka semua ramah, manajernya juga lucu.',
            ),
            say(['那', '个', '姑娘', '。'], 'That girl.', 'Gadis itu.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '幽默', options: ['yōumò', 'yóumò', 'yōumō'] },
        {
          kind: K.Speak,
          sentence: say(
            ['他', '有点儿', '害羞', '，', '可是', '很', '友好', '。'],
            "He's a bit shy, but very friendly.",
            'Dia agak pemalu, tapi sangat ramah.',
          ),
        },
        { kind: K.Write, word: '友好', char: '友' },
        { kind: K.Match, words: ['友好', '幽默', '活泼', '害羞', '姑娘'] },
      ],
    },
    {
      id: 'hsk4-u32-l2',
      title: { en: 'Men and women at work', id: 'Pria dan wanita di kantor' },
      teaches: ['小伙子', '男士', '男性', '女性', '性别', '性'],
      exercises: [
        {
          kind: K.NewWord,
          word: '小伙子',
          example: say(
            ['那', '个', '小伙子', '是', '新', '来', '的', '。'],
            'That young man is new here.',
            'Pemuda itu orang baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '男士',
          example: say(
            ['这', '位', '男士', '是', '工厂', '的', '负责人', '。'],
            'This gentleman is the person in charge of the factory.',
            'Bapak ini penanggung jawab pabrik.',
          ),
        },
        { kind: K.ChooseMeaning, word: '小伙子', options: ['小伙子', '姑娘', '男士'] },
        {
          kind: K.NewWord,
          word: '男性',
          example: say(
            ['我们', '组', '有', '三', '位', '男性', '。'],
            'Our team has three men.',
            'Tim kami ada tiga pria.',
          ),
        },
        {
          kind: K.NewWord,
          word: '女性',
          example: say(
            ['公司', '里', '女性', '比', '男性', '多', '。'],
            'There are more women than men in the company.',
            'Di perusahaan, perempuan lebih banyak daripada laki-laki.',
          ),
        },
        { kind: K.Listen, word: '女性', options: ['女性', '男性', '女生'] },
        {
          kind: K.NewWord,
          word: '性别',
          example: say(
            ['表格', '上', '要', '填写', '名字', '和', '性别', '。'],
            'You have to fill in your name and gender on the form.',
            'Di formulir harus diisi nama dan jenis kelamin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '性',
          example: say(
            ['这', '种', '工作', '男', '女', '都', '可以', '做', '，', '不', '分', '性', '。'],
            "Both men and women can do this kind of work; sex doesn't matter.",
            'Pekerjaan ini bisa dilakukan pria maupun wanita, tidak dibedakan jenis kelaminnya.',
          ),
        },
        { kind: K.ChooseHanzi, word: '性别', options: ['性别', '特别', '性格'] },
        {
          kind: K.Build,
          sentence: say(
            ['公司', '里', '女性', '比', '男性', '多', '。'],
            'There are more women than men in the company.',
            'Di perusahaan, perempuan lebih banyak daripada laki-laki.',
          ),
          distractors: ['性', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['那', '位', '男士', '是', '谁', '？'],
            'Who is that gentleman?',
            'Siapa bapak itu?',
          ),
          options: [
            say(['我', '是', '女性', '。'], "I'm a woman.", 'Saya perempuan.'),
            say(['表格', '上', '有', '性别', '。'], 'The form has gender on it.', 'Di formulir ada jenis kelamin.'),
            say(
              ['他', '是', '工厂', '的', '负责人', '。'],
              "He's the person in charge of the factory.",
              'Dia penanggung jawab pabrik.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '性别', options: ['xìngbié', 'xīngbié', 'xìngbiè'] },
        {
          kind: K.Speak,
          sentence: say(
            ['那', '个', '小伙子', '很', '帅', '，', '也', '很', '幽默', '。'],
            'That young man is handsome and funny too.',
            'Pemuda itu tampan dan juga lucu.',
          ),
        },
        { kind: K.Write, word: '男性', char: '性' },
        { kind: K.Match, words: ['小伙子', '男士', '男性', '女性', '性别'] },
      ],
    },
    {
      id: 'hsk4-u32-l3',
      title: { en: 'Ladies and gentlemen', id: 'Hadirin sekalian' },
      teaches: ['各位', '各', '各个', '此', '任何'],
      exercises: [
        {
          kind: K.NewWord,
          word: '各位',
          example: say(
            ['各位', '同事', '，', '这', '是', '新', '来', '的', '丽娜', '。'],
            'Everyone, this is Rina, who has just joined us.',
            'Rekan-rekan sekalian, ini Rina, rekan baru kita.',
          ),
        },
        {
          kind: K.NewWord,
          word: '各',
          example: say(
            ['各', '组', '的', '负责人', '都', '来', '开会', '了', '。'],
            'The people in charge of each team all came to the meeting.',
            'Penanggung jawab setiap tim semuanya datang rapat.',
          ),
        },
        { kind: K.ChooseMeaning, word: '各位', options: ['各位', '任何', '此'] },
        {
          kind: K.NewWord,
          word: '各个',
          example: say(
            ['经理', '带', '她', '认识', '了', '各个', '部', '的', '同事', '。'],
            'The manager introduced her to colleagues from every department.',
            'Manajer mengenalkannya pada rekan dari setiap bagian.',
          ),
        },
        {
          kind: K.NewWord,
          word: '此',
          example: say(
            ['此', '事', '由', '经理', '负责', '。'],
            'The manager is in charge of this matter.',
            'Hal ini menjadi tanggung jawab manajer.',
          ),
        },
        {
          kind: K.NewWord,
          word: '任何',
          example: say(
            ['你', '有', '任何', '问题', '都', '可以', '问', '我', '。'],
            'If you have any questions at all, you can ask me.',
            'Kalau ada pertanyaan apa pun, kamu boleh tanya saya.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 246〕 各、各位、各种、任何、此', id: '〔四级 246〕 各、各位、各种、任何、此' },
            pattern: '各 + noun ｜ 各位 ｜ 各种 + noun ｜ 任何 + noun + 都 ｜ 此 + noun',
            rule: {
              en: '各 means "each, every" before a noun: 各组 "each team". 各位 is a polite way to address a group: 各位同事 "dear colleagues". 各种 means "all kinds of". 任何 means "any (at all)" and usually goes with 都. 此 is a formal "this": 此事 "this matter".',
              id: '各 berarti "setiap" sebelum kata benda: 各组 "setiap tim". 各位 sapaan sopan untuk kelompok: 各位同事 "rekan-rekan sekalian". 各种 berarti "berbagai macam". 任何 berarti "apa pun" dan biasanya dengan 都. 此 adalah "ini" yang resmi: 此事 "hal ini".',
            },
            examples: [
              say(
                ['各位', '，', '欢迎', '丽娜', '加入', '我们', '！'],
                'Everyone, please welcome Rina to the team!',
                'Hadirin sekalian, selamat datang untuk Rina di tim kita!',
              ),
              say(
                ['公司', '里', '有', '各种', '性格', '的', '人', '。'],
                'There are people with all kinds of personalities in the company.',
                'Di perusahaan ada orang dengan berbagai macam kepribadian.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '任何', options: ['任何', '任务', '认识'] },
        {
          kind: K.Build,
          sentence: say(
            ['你', '有', '任何', '问题', '都', '可以', '问', '我', '。'],
            'If you have any questions at all, you can ask me.',
            'Kalau ada pertanyaan apa pun, kamu boleh tanya saya.',
          ),
          distractors: ['各', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['各位', '同事', '，', '这', '是', '新', '来', '的', '丽娜', '。'],
            'Everyone, this is Rina, who has just joined us.',
            'Rekan-rekan sekalian, ini Rina, rekan baru kita.',
          ),
          options: [
            say(['此', '事', '由', '经理', '负责', '。'], 'The manager is in charge of this matter.', 'Hal ini tanggung jawab manajer.'),
            say(
              ['大家', '好', '！', '以后', '请', '各位', '多', '帮', '我', '。'],
              'Hello everyone! Please help me out from now on.',
              'Halo semuanya! Mohon bantuannya ke depan.',
            ),
            say(['各', '组', '都', '有', '。'], 'Every team has one.', 'Setiap tim punya.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '各', options: ['gè', 'gě', 'gē'] },
        {
          kind: K.Speak,
          sentence: say(
            ['各位', '，', '欢迎', '丽娜', '加入', '我们', '！'],
            'Everyone, please welcome Rina to the team!',
            'Hadirin sekalian, selamat datang untuk Rina di tim kita!',
          ),
        },
        { kind: K.Write, word: '各位', char: '各' },
        { kind: K.Match, words: ['各位', '各', '各个', '此', '任何'] },
      ],
    },
    {
      id: 'hsk4-u32-l4',
      title: { en: 'A good first impression', id: 'Kesan pertama yang baik' },
      teaches: ['印象', '打招呼', '好好', '待', '表示'],
      exercises: [
        {
          kind: K.NewWord,
          word: '印象',
          example: say(
            ['丽娜', '给', '大家', '的', '印象', '很', '好', '。'],
            'Rina made a good impression on everyone.',
            'Rina memberi kesan yang baik kepada semua orang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '打招呼',
          example: say(
            ['每', '天', '早上', '，', '她', '都', '跟', '同事', '打招呼', '。'],
            'Every morning she greets her colleagues.',
            'Setiap pagi dia menyapa rekan-rekannya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '打招呼', options: ['打招呼', '打电话', '表示'] },
        {
          kind: K.NewWord,
          word: '好好',
          example: say(
            ['新', '工作', '要', '好好', '做', '。'],
            'You should do your new job well.',
            'Pekerjaan baru harus dikerjakan dengan baik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '待',
          example: say(
            ['同事', '们', '待', '她', '很', '好', '。'],
            'The colleagues treat her very well.',
            'Rekan-rekan memperlakukannya dengan baik.',
          ),
        },
        { kind: K.Listen, word: '待', options: ['待', '太', '大'] },
        {
          kind: K.NewWord,
          word: '表示',
          example: say(
            ['经理', '对', '丽娜', '的', '工作', '表示', '满意', '。'],
            "The manager said he is satisfied with Rina's work.",
            'Manajer menyatakan puas dengan pekerjaan Rina.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 276〕 就是说 / 这就是说: in other words', id: '〔四级 276〕 就是说 / 这就是说: dengan kata lain' },
            pattern: 'sentence，(这)就是说，+ what it means',
            rule: {
              en: 'Use 就是说 or 这就是说 to explain what the sentence before really means, like "in other words" or "that is to say". It usually starts the second part, after a comma.',
              id: 'Pakai 就是说 atau 这就是说 untuk menjelaskan arti sebenarnya dari kalimat sebelumnya, seperti "dengan kata lain" atau "artinya". Biasanya di awal bagian kedua, setelah koma.',
            },
            examples: [
              say(
                ['经理', '对', '你', '表示', '满意', '，', '就', '是', '说', '，', '你', '做', '得', '很', '好', '。'],
                'The manager says he is satisfied with you; in other words, you did well.',
                'Manajer menyatakan puas denganmu; artinya, kamu bekerja dengan baik.',
              ),
              say(
                ['大家', '都', '跟', '她', '打招呼', '，', '这', '就', '是', '说', '，', '她', '给', '人', '的', '印象', '很', '好', '。'],
                'Everyone greets her; that is to say, she makes a good impression.',
                'Semua orang menyapanya; artinya, dia memberi kesan yang baik.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '给', '大家', '的', '印象', '很', '好', '。'],
            'Rina made a good impression on everyone.',
            'Rina memberi kesan yang baik kepada semua orang.',
          ),
          distractors: ['待', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['经理', '说', '你', '可以', '一直', '在', '这儿', '工作', '。'],
            'The manager says you can keep working here.',
            'Manajer bilang kamu boleh terus bekerja di sini.',
          ),
          options: [
            say(['我', '跟', '他', '打招呼', '。'], 'I greet him.', 'Saya menyapanya.'),
            say(
              ['就', '是', '说', '，', '他', '对', '我', '的', '工作', '很', '满意', '？'],
              "In other words, he's happy with my work?",
              'Artinya, dia puas dengan pekerjaan saya?',
            ),
            say(['同事', '待', '我', '很', '好', '。'], 'My colleagues treat me well.', 'Rekan-rekan memperlakukan saya dengan baik.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '印象', options: ['yìnxiàng', 'yīnxiàng', 'yìnxiǎng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['每', '天', '早上', '，', '她', '都', '跟', '同事', '打招呼', '。'],
            'Every morning she greets her colleagues.',
            'Setiap pagi dia menyapa rekan-rekannya.',
          ),
        },
        { kind: K.Write, word: '表示', char: '示' },
        { kind: K.Match, words: ['印象', '打招呼', '好好', '待', '表示'] },
      ],
    },
    {
      id: 'hsk4-u32-l5',
      title: { en: 'Little annoyances', id: 'Hal-hal kecil yang menjengkelkan' },
      teaches: ['不满', '讨厌', '烦', '烦恼'],
      exercises: [
        {
          kind: K.NewWord,
          word: '不满',
          example: say(
            ['有', '的', '同事', '对', '加班', '很', '不满', '。'],
            'Some colleagues are unhappy about working overtime.',
            'Beberapa rekan tidak puas dengan lembur.',
          ),
        },
        {
          kind: K.NewWord,
          word: '讨厌',
          example: say(
            ['丽娜', '讨厌', '开会', '迟到', '的', '人', '。'],
            'Rina dislikes people who are late for meetings.',
            'Rina tidak suka orang yang terlambat rapat.',
          ),
        },
        { kind: K.ChooseMeaning, word: '讨厌', options: ['讨厌', '喜欢', '害羞'] },
        {
          kind: K.NewWord,
          word: '烦',
          example: say(
            ['旁边', '的', '电话', '一直', '响', '，', '真', '烦', '！'],
            "The phone next to me keeps ringing. So annoying!",
            'Telepon di sebelah terus berdering, menyebalkan sekali!',
          ),
        },
        {
          kind: K.NewWord,
          word: '烦恼',
          example: say(
            ['有', '烦恼', '的', '时候', '，', '她', '就', '找', '李明', '聊天儿', '。'],
            'When she has worries, she goes and chats with Li Ming.',
            'Kalau sedang risau, dia mengobrol dengan Li Ming.',
          ),
        },
        { kind: K.Listen, word: '烦恼', options: ['烦恼', '电脑', '烦'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 286〕 X是X，Y是Y: keep them apart', id: '〔四级 286〕 X是X，Y是Y: jangan dicampur' },
            pattern: 'X 是 X，Y 是 Y',
            rule: {
              en: 'Repeat each thing around 是 to say two things are different and should not be mixed up: 工作是工作，朋友是朋友 "work is work and friends are friends". 他是他，我是我 means "he is he and I am me" (we are different).',
              id: 'Ulangi setiap hal di sekitar 是 untuk mengatakan dua hal berbeda dan tidak boleh dicampur: 工作是工作，朋友是朋友 "kerja ya kerja, teman ya teman". 他是他，我是我 berarti "dia ya dia, saya ya saya" (kami berbeda).',
            },
            examples: [
              say(
                ['工作', '是', '工作', '，', '朋友', '是', '朋友', '。'],
                'Work is work, and friends are friends.',
                'Kerja ya kerja, teman ya teman.',
              ),
              say(
                ['他', '讨厌', '加班', '，', '可是', '他', '是', '他', '，', '我', '是', '我', '。'],
                "He hates overtime, but he's him and I'm me.",
                'Dia benci lembur, tapi dia ya dia, saya ya saya.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['工作', '是', '工作', '，', '朋友', '是', '朋友', '。'],
            'Work is work, and friends are friends.',
            'Kerja ya kerja, teman ya teman.',
          ),
          distractors: ['烦', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['同事', '们', '都', '对', '加班', '不满', '，', '我', '也', '要', '不满', '吗', '？'],
            'My colleagues are all unhappy about overtime. Should I be too?',
            'Rekan-rekan semua tidak puas soal lembur. Apa saya juga harus begitu?',
          ),
          options: [
            say(
              ['不', '用', '，', '他们', '是', '他们', '，', '你', '是', '你', '。'],
              "No need. They're them, and you're you.",
              'Tidak perlu. Mereka ya mereka, kamu ya kamu.',
            ),
            say(['电话', '真', '烦', '！'], 'The phone is so annoying!', 'Teleponnya menyebalkan!'),
            say(['我', '有', '烦恼', '。'], 'I have worries.', 'Saya sedang risau.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '讨厌', options: ['tǎoyàn', 'tāoyàn', 'tǎoyán'] },
        {
          kind: K.Speak,
          sentence: say(
            ['有', '烦恼', '的', '时候', '，', '她', '就', '找', '李明', '聊天儿', '。'],
            'When she has worries, she goes and chats with Li Ming.',
            'Kalau sedang risau, dia mengobrol dengan Li Ming.',
          ),
        },
        { kind: K.Write, word: '烦', char: '烦' },
        { kind: K.Match, words: ['不满', '讨厌', '烦', '烦恼'] },
      ],
    },
    {
      id: 'hsk4-u32-review',
      title: { en: 'Review: Rina’s colleagues', id: 'Ulasan: rekan-rekan Rina' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '幽默', options: ['幽默', '活泼', '友好'] },
        { kind: K.Listen, word: '印象', options: ['印象', '表示', '性别'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '丽娜', '的', '组', '里', '有', '各种', '性格', '的', '同事', '。',
              '经理', '很', '幽默', '，', '坐', '在', '她', '旁边', '的', '姑娘', '很', '活泼', '。',
              '新', '来', '的', '小伙子', '有点儿', '害羞', '，', '可是', '很', '友好', '。',
              '大家', '待', '丽娜', '都', '很', '好', '。',
              '新', '来', '的', '小伙子', '怎么样', '？',
            ],
            "Rina's team has colleagues with all kinds of personalities. The manager is funny, and the girl sitting next to her is lively. The new young man is a bit shy, but very friendly. Everyone treats Rina well. What is the new young man like?",
            'Tim Rina punya rekan dengan berbagai kepribadian. Manajernya lucu, dan gadis yang duduk di sebelahnya ceria. Pemuda yang baru agak pemalu, tapi sangat ramah. Semua orang memperlakukan Rina dengan baik. Bagaimana pemuda yang baru itu?',
          ),
          options: [
            say(['他', '很', '幽默', '。'], "He's funny.", 'Dia lucu.'),
            say(['他', '很', '活泼', '。'], "He's lively.", 'Dia ceria.'),
            say(['他', '有点儿', '害羞', '，', '可是', '很', '友好', '。'], "He's a bit shy but very friendly.", 'Dia agak pemalu tapi sangat ramah.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['各位', '同事', '给', '我', '的', '印象', '都', '很', '好', '。'],
            'All my colleagues have made a very good impression on me.',
            'Semua rekan memberi kesan yang sangat baik bagi saya.',
          ),
          distractors: ['此', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '能', '介绍', '一下', '你', '的', '同事', '吗', '？'],
            'Can you tell me about your colleagues?',
            'Bisa ceritakan tentang rekan-rekanmu?',
          ),
          options: [
            say(['真', '烦', '！'], 'So annoying!', 'Menyebalkan!'),
            say(
              ['我们', '经理', '很', '幽默', '，', '同事', '们', '也', '都', '很', '友好', '。'],
              'Our manager is funny, and my colleagues are all friendly too.',
              'Manajer kami lucu, dan rekan-rekan juga ramah.',
            ),
            say(['此', '事', '由', '经理', '负责', '。'], 'The manager is in charge of this matter.', 'Hal ini tanggung jawab manajer.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '活泼', options: ['huópō', 'huōpō', 'huópó'] },
        {
          kind: K.Speak,
          sentence: say(
            ['你', '有', '任何', '烦恼', '，', '都', '可以', '跟', '我', '说', '。'],
            'If you have any worries at all, you can tell me.',
            'Kalau ada kerisauan apa pun, kamu boleh cerita pada saya.',
          ),
        },
        { kind: K.Write, word: '印象', char: '印' },
        { kind: K.Match, words: ['帅', '小伙子', '各个', '好好', '不满'] },
      ],
    },
  ],
};
