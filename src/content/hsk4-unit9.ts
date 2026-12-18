import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U9_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U9_TEXT: Passage = {
  title: { en: 'The volleyball contest', id: 'Pertandingan voli' },
  lines: [
    { sentence: say(['这个', '学期', '，', '我', '参加', '了', '学校', '的', '女', '子', '排球', '队', '。'], 'This term I joined the school\'s women\'s volleyball team.', 'Semester ini aku bergabung dengan tim voli putri sekolah.') },
    { sentence: say(['一', '开始', '我', '力气', '不', '大', '，', '也', '不', '敢', '接', '球', '。'], 'At first I wasn\'t strong and didn\'t dare to take the ball.', 'Awalnya tenagaku tidak besar dan aku tidak berani menerima bola.') },
    { sentence: say(['教练', '让', '我', '每', '天', '去', '健身房', '练习', '，', '还', '要', '在', '操场', '上', '跑步', '。'], 'The coach had me train in the gym every day and run on the sports field too.', 'Pelatih menyuruhku berlatih di gym setiap hari dan juga berlari di lapangan.') },
    { sentence: say(['每', '次', '练', '完', '，', '我', '都', '出', '一', '身', '汗', '，', '可是', '我', '觉得', '很', '快乐', '。'], 'After every session I was covered in sweat, but I felt very happy.', 'Setiap selesai latihan aku berkeringat, tapi aku merasa sangat senang.') },
    { sentence: say(['上', '个', '月', '，', '我们', '球队', '参加', '了', '北京', '的', '大学生', '排球', '大赛', '。'], 'Last month our team entered Beijing\'s university volleyball contest.', 'Bulan lalu tim kami ikut lomba voli mahasiswa Beijing.') },
    { sentence: say(['比赛', '一', '场', '比', '一', '场', '难', '，', '对', '手', '的', '速度', '也', '越', '来', '越', '快', '。'], 'Each match was harder than the last, and our opponents got faster and faster.', 'Setiap pertandingan makin sulit, dan lawan kami makin cepat.') },
    { sentence: say(['第', '三', '场', '比赛', '，', '我们', '一', '开始', '打', '得', '不', '好', '，', '大家', '都', '很', '着急', '。'], 'In the third match we started badly and everyone was worried.', 'Di pertandingan ketiga kami awalnya bermain buruk, semua cemas.') },
    { sentence: say(['队长', '说', '，', '别', '怕', '，', '我们', '一定', '能', '打败', '她们', '。'], 'The captain said, don\'t be afraid, we can definitely beat them.', 'Kapten bilang, jangan takut, kita pasti bisa mengalahkan mereka.') },
    { sentence: say(['最后', '我们', '赢', '了', '，', '还', '得_get', '了', '第', '三', '名', '，', '每', '个', '队员', '都', '得到', '了', '奖金', '。'], 'In the end we won and came third, and every player got prize money.', 'Akhirnya kami menang dan meraih juara ketiga, setiap pemain mendapat hadiah uang.') },
    { sentence: say(['我', '的', '同学', '都', '说', '我们', '太', '棒', '了', '！'], 'My classmates all said we were brilliant!', 'Teman-temanku bilang kami hebat sekali!') },
  ],
};

/** HSK4_U9_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U9_TALK: Passage = {
  title: { en: 'Watching table tennis', id: 'Menonton tenis meja' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '今天', '晚上', '有', '乒乓球', '比赛', '，', '一起', '看', '吧', '！'], 'Rina, there\'s a table-tennis match tonight. Let\'s watch together!', 'Rina, malam ini ada pertandingan tenis meja, ayo nonton bareng!') },
    { speaker: Character.Rina, sentence: say(['好', '啊', '！', '你', '是', '乒乓球', '的', '球迷', '吗', '？'], 'Sure! Are you a table-tennis fan?', 'Boleh! Kamu penggemar tenis meja?') },
    { speaker: Character.Li, sentence: say(['当然', '，', '我', '从小', '就', '喜欢', '打', '乒乓球', '。'], 'Of course. I\'ve loved playing table tennis since I was little.', 'Tentu, sejak kecil aku suka main tenis meja.') },
    { speaker: Character.Rina, sentence: say(['你', '觉得', '今天', '谁', '会', '赢', '？'], 'Who do you think will win today?', 'Menurutmu siapa yang akan menang hari ini?') },
    { speaker: Character.Li, sentence: say(['我', '觉得', '中国', '队', '会', '赢', '，', '他们', '的', '速度', '非常', '快', '。'], 'I think the Chinese team will win; they\'re really fast.', 'Menurutku tim Tiongkok akan menang, mereka sangat cepat.') },
    { speaker: Character.Rina, sentence: say(['我们', '球队', '下', '个', '星期', '也', '有', '比赛', '，', '你', '能', '来', '看', '吗', '？'], 'Our team has a match next week too. Can you come and watch?', 'Tim kami juga ada pertandingan minggu depan, kamu bisa datang menonton?') },
    { speaker: Character.Li, sentence: say(['一定', '去', '！', '我', '给', '你们', '加油', '。'], 'Definitely! I\'ll cheer you on.', 'Pasti datang! Aku akan menyemangati kalian.') },
  ],
};

/**
 * HSK4_UNIT9 follows Rina onto the school volleyball team in her second
 * Beijing term: the gym, the team, a table-tennis match and prize day. It uses
 * 2025 level 1–3 words and this unit's level-4 words only. Grammar:
 * 〔四级 245〕敢 and 〔四级 277〕一 + measure + 比 + 一 + measure. All text is original.
 */
export const HSK4_UNIT9: Unit = {
  id: 'hsk4-u9',
  level: 4,
  title: { en: 'Sports & matches', id: 'Olahraga & pertandingan' },
  scene: {
    en: 'Rina joins the school volleyball team; each match is harder than the last, and in the end they win a prize',
    id: 'Rina masuk tim voli kampus; tiap pertandingan makin sulit, dan akhirnya mereka meraih penghargaan',
  },
  goal: {
    en: 'I can talk about joining a team, playing matches, winning and losing.',
    id: 'Saya bisa bercerita tentang bergabung dengan tim, bertanding, menang, dan kalah.',
  },
  emblem: '赛',
  lessons: [
    {
      id: 'hsk4-u9-l1',
      title: { en: 'At the gym', id: 'Di pusat kebugaran' },
      teaches: ['健身', '健身房', '教练', '力气', '汗', '敢'],
      exercises: [
        {
          kind: K.NewWord,
          word: '健身',
          example: say(
            ['李明', '每', '个', '星期', '健身', '三', '次', '。'],
            'Li Ming works out three times a week.',
            'Li Ming berolahraga tiga kali seminggu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '健身房',
          example: say(
            ['学校', '旁边', '有', '一', '个', '健身房', '。'],
            'There is a gym next to the school.',
            'Ada pusat kebugaran di sebelah kampus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '教练',
          example: say(
            ['健身房', '的', '教练', '很', '热情', '。'],
            'The coach at the gym is very friendly.',
            'Pelatih di pusat kebugaran sangat ramah.',
          ),
        },
        { kind: K.ChooseMeaning, word: '教练', options: ['教练', '健身房', '健身'] },
        {
          kind: K.NewWord,
          word: '力气',
          example: say(['他', '的', '力气', '很', '大', '。'], 'He is very strong.', 'Tenaganya besar sekali.'),
        },
        {
          kind: K.NewWord,
          word: '汗',
          example: say(
            ['跑', '了', '一', '个', '小时', '，', '丽娜', '出', '了', '很', '多', '汗', '。'],
            'After running for an hour, Rina was sweating a lot.',
            'Setelah lari satu jam, Rina berkeringat banyak.',
          ),
        },
        { kind: K.Listen, word: '汗', options: ['汗', '看', '还'] },
        {
          kind: K.NewWord,
          word: '敢',
          example: say(
            ['丽娜', '不', '敢', '一', '个', '人', '去', '健身房', '。'],
            "Rina doesn't dare to go to the gym alone.",
            'Rina tidak berani pergi ke pusat kebugaran sendirian.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 245〕 敢: to dare', id: '〔四级 245〕 敢: berani' },
            pattern: '敢 / 不敢 + verb',
            rule: {
              en: 'Put 敢 before a verb to say someone has the courage to do it; 不敢 means "not dare". Ask with 敢……吗 or 敢不敢.',
              id: 'Letakkan 敢 sebelum kata kerja untuk mengatakan seseorang berani melakukannya; 不敢 berarti "tidak berani". Bertanya dengan 敢……吗 atau 敢不敢.',
            },
            examples: [
              say(['你', '敢', '一', '个', '人', '去', '吗', '？'], 'Do you dare to go alone?', 'Kamu berani pergi sendirian?'),
              say(
                ['我', '不', '敢', '跟', '教练', '说', '。'],
                "I don't dare to tell the coach.",
                'Saya tidak berani bilang ke pelatih.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '不', '敢', '跟', '教练', '说话', '。'],
            "Rina doesn't dare to talk to the coach.",
            'Rina tidak berani bicara dengan pelatih.',
          ),
          distractors: ['吗', '得'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '敢', '一', '个', '人', '去', '健身房', '吗', '？'],
            'Do you dare to go to the gym alone?',
            'Kamu berani ke pusat kebugaran sendirian?',
          ),
          options: [
            say(
              ['敢', '，', '我', '去', '过', '很', '多', '次', '。'],
              "Sure, I've been many times.",
              'Berani, saya sudah sering ke sana.',
            ),
            say(['明天', '是', '星期', '六', '。'], 'Tomorrow is Saturday.', 'Besok hari Sabtu.'),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '健身', options: ['jiànshēn', 'jiānshēn', 'jiànshén'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '每', '个', '星期', '去', '健身房', '健身', '。'],
            'I go to the gym every week to work out.',
            'Saya ke pusat kebugaran setiap minggu untuk berolahraga.',
          ),
        },
        { kind: K.Write, word: '汗', char: '汗' },
        { kind: K.Match, words: ['健身', '健身房', '教练', '力气', '汗'] },
      ],
    },
    {
      id: 'hsk4-u9-l2',
      title: { en: 'The volleyball team', id: 'Tim voli' },
      teaches: ['排球', '操场', '球队', '队员', '队长', '队'],
      exercises: [
        {
          kind: K.NewWord,
          word: '排球',
          example: say(['丽娜', '喜欢', '打', '排球', '。'], 'Rina likes playing volleyball.', 'Rina suka main voli.'),
        },
        {
          kind: K.NewWord,
          word: '操场',
          example: say(
            ['下午', '大家', '在', '操场', '上', '打', '排球', '。'],
            'In the afternoon everyone plays volleyball on the sports ground.',
            'Sore hari semua orang main voli di lapangan.',
          ),
        },
        { kind: K.Listen, word: '排球', options: ['排球', '篮球', '足球'] },
        {
          kind: K.NewWord,
          word: '球队',
          example: say(
            ['丽娜', '想', '参加', '学校', '的', '球队', '。'],
            'Rina wants to join the school team.',
            'Rina ingin masuk tim kampus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '队员',
          example: say(
            ['我们', '的', '球队', '有', '十', '个', '队员', '。'],
            'Our team has ten members.',
            'Tim kami punya sepuluh anggota.',
          ),
        },
        {
          kind: K.NewWord,
          word: '队长',
          example: say(
            ['队长', '是', '一', '个', '女生', '，', '她', '打', '得', '非常', '好', '。'],
            'The captain is a girl, and she plays really well.',
            'Kaptennya seorang mahasiswi, dan dia main sangat bagus.',
          ),
        },
        { kind: K.ChooseMeaning, word: '队长', options: ['队长', '队员', '教练'] },
        {
          kind: K.NewWord,
          word: '队',
          example: say(
            ['我们', '队', '今天', '打', '得', '很', '好', '。'],
            'Our team played well today.',
            'Tim kami main bagus hari ini.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '下午', '在', '操场', '上', '打', '排球', '。'],
            'Rina plays volleyball on the sports ground in the afternoon.',
            'Rina main voli di lapangan pada sore hari.',
          ),
          distractors: ['吗', '呢'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['我', '想', '参加', '学校', '的', '排球', '队', '，', '你', '呢', '？'],
            'I want to join the school volleyball team. What about you?',
            'Saya ingin masuk tim voli kampus. Kamu?',
          ),
          options: [
            say(['队长', '是', '女生', '。'], 'The captain is a girl.', 'Kaptennya perempuan.'),
            say(
              ['我', '也', '想', '，', '我们', '一起', '去', '吧', '！'],
              "Me too. Let's go together!",
              'Saya juga. Ayo pergi bersama!',
            ),
            say(['我', '不', '喜欢', '喝', '茶', '。'], "I don't like tea.", 'Saya tidak suka teh.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '操场', options: ['cāochǎng', 'cáochǎng', 'cāocháng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '的', '队长', '打', '排球', '打', '得', '很', '好', '。'],
            'Our captain plays volleyball very well.',
            'Kapten kami main voli dengan sangat baik.',
          ),
        },
        { kind: K.Write, word: '队', char: '队' },
        { kind: K.Match, words: ['排球', '操场', '球队', '队员', '队长'] },
      ],
    },
    {
      id: 'hsk4-u9-l3',
      title: { en: 'A table-tennis match', id: 'Pertandingan tenis meja' },
      teaches: ['乒乓球', '场', '球迷', '速度', '快速', '步'],
      exercises: [
        {
          kind: K.NewWord,
          word: '乒乓球',
          example: say(
            ['李明', '的', '乒乓球', '打', '得', '特别', '好', '。'],
            'Li Ming is especially good at table tennis.',
            'Li Ming sangat jago main tenis meja.',
          ),
        },
        {
          kind: K.NewWord,
          word: '场',
          example: say(
            ['今天', '有', '两', '场', '乒乓球', '比赛', '。'],
            'There are two table-tennis matches today.',
            'Hari ini ada dua pertandingan tenis meja.',
          ),
        },
        {
          kind: K.NewWord,
          word: '球迷',
          example: say(
            ['很', '多', '球迷', '来', '看', '比赛', '。'],
            'Lots of fans came to watch the match.',
            'Banyak penggemar datang menonton pertandingan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '速度',
          example: say(
            ['这', '个', '球', '的', '速度', '非常', '快', '。'],
            'This ball is really fast.',
            'Kecepatan bola ini sangat tinggi.',
          ),
        },
        { kind: K.ChooseMeaning, word: '速度', options: ['速度', '力气', '步'] },
        {
          kind: K.NewWord,
          word: '快速',
          example: say(
            ['他', '快速', '地', '跑', '到', '球', '前面', '。'],
            'He ran quickly to the ball.',
            'Dia berlari cepat ke depan bola.',
          ),
        },
        { kind: K.Listen, word: '快速', options: ['快速', '快乐', '块'] },
        {
          kind: K.NewWord,
          word: '步',
          example: say(['往', '前', '走', '两', '步', '。'], 'Take two steps forward.', 'Maju dua langkah.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 277〕 一 + measure + 比 + 一 + measure',
              id: '〔四级 277〕 一 + kata penggolong + 比 + 一 + kata penggolong',
            },
            pattern: '一 + measure + 比 + 一 + measure + adjective',
            rule: {
              en: 'Repeat 一 + measure word on both sides of 比 to say something keeps getting more so, one after another: 一场比一场难 "each match harder than the last".',
              id: 'Ulangi 一 + kata penggolong di kedua sisi 比 untuk mengatakan sesuatu makin lama makin…: 一场比一场难 "tiap pertandingan makin sulit".',
            },
            examples: [
              say(
                ['比赛', '一', '场', '比', '一', '场', '难', '。'],
                'Each match is harder than the last.',
                'Tiap pertandingan makin sulit.',
              ),
              say(
                ['他', '跑', '得', '一', '次', '比', '一', '次', '快', '。'],
                'He runs faster every time.',
                'Larinya makin cepat setiap kali.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['天气', '一', '天', '比', '一', '天', '热', '。'],
            "It's getting hotter day by day.",
            'Cuaca makin hari makin panas.',
          ),
          distractors: ['很', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['今天', '的', '比赛', '怎么样', '？'], "How were today's matches?", 'Bagaimana pertandingan hari ini?'),
          options: [
            say(['往', '前', '走', '两', '步', '。'], 'Take two steps forward.', 'Maju dua langkah.'),
            say(['我', '去', '过', '健身房', '。'], "I've been to the gym.", 'Saya pernah ke pusat kebugaran.'),
            say(['一', '场', '比', '一', '场', '好看', '！'], 'Each one was better than the last!', 'Makin lama makin seru!'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '乒乓球', options: ['pīngpāngqiú', 'píngpāngqiú', 'pīngpángqiú'] },
        {
          kind: K.Speak,
          sentence: say(
            ['很', '多', '球迷', '来', '看', '乒乓球', '比赛', '。'],
            'Lots of fans came to watch the table-tennis match.',
            'Banyak penggemar datang menonton pertandingan tenis meja.',
          ),
        },
        { kind: K.Write, word: '步', char: '步' },
        { kind: K.Match, words: ['乒乓球', '场', '球迷', '速度', '步'] },
      ],
    },
    {
      id: 'hsk4-u9-l4',
      title: { en: 'Win or lose', id: 'Menang atau kalah' },
      teaches: ['赢', '输', '打败', '赢得', '棒'],
      exercises: [
        {
          kind: K.NewWord,
          word: '赢',
          example: say(['我们', '队', '赢', '了', '！'], 'Our team won!', 'Tim kami menang!'),
        },
        {
          kind: K.NewWord,
          word: '输',
          example: say(
            ['昨天', '的', '比赛', '我们', '输', '了', '。'],
            'We lost yesterday’s match.',
            'Kami kalah di pertandingan kemarin.',
          ),
        },
        { kind: K.Listen, word: '输', options: ['输', '水', '说'] },
        { kind: K.ChooseMeaning, word: '赢', options: ['赢', '输', '棒'] },
        {
          kind: K.NewWord,
          word: '打败',
          example: say(['我们', '打败', '了', '他们', '的', '球队', '。'], 'We beat their team.', 'Kami mengalahkan tim mereka.'),
        },
        {
          kind: K.NewWord,
          word: '赢得',
          example: say(
            ['她们', '赢得', '了', '这', '场', '比赛', '。'],
            'They won this match.',
            'Mereka memenangkan pertandingan ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '棒',
          example: say(['你', '打', '得', '真', '棒', '！'], 'You played brilliantly!', 'Mainmu hebat sekali!'),
        },
        {
          kind: K.Build,
          sentence: say(['我们', '队', '打败', '了', '他们', '。'], 'Our team beat them.', 'Tim kami mengalahkan mereka.'),
          distractors: ['吗', '着'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我们', '队', '赢', '了', '！'], 'Our team won!', 'Tim kami menang!'),
          options: [
            say(['太', '棒', '了', '！'], 'Brilliant!', 'Hebat sekali!'),
            say(['我们', '输', '了', '。'], 'We lost.', 'Kami kalah.'),
            say(['我', '不', '敢', '。'], "I don't dare.", 'Saya tidak berani.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['比赛', '输', '了', '，', '你', '难过', '吗', '？'],
            'You lost the match. Are you sad?',
            'Kalian kalah. Kamu sedih?',
          ),
          options: [
            say(['太', '棒', '了', '！'], 'Brilliant!', 'Hebat sekali!'),
            say(
              ['有点儿', '难过', '，', '下', '次', '一定', '要', '赢', '！'],
              "A bit sad. Next time we'll win for sure!",
              'Agak sedih. Lain kali pasti menang!',
            ),
            say(['我', '喜欢', '打', '排球', '。'], 'I like playing volleyball.', 'Saya suka main voli.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '赢', options: ['yíng', 'yǐng', 'yīng'] },
        { kind: K.Speak, sentence: say(['你', '打', '得', '真', '棒', '！'], 'You played brilliantly!', 'Mainmu hebat sekali!') },
        { kind: K.Write, word: '输', char: '输' },
        { kind: K.Match, words: ['赢', '输', '打败', '赢得', '棒'] },
      ],
    },
    {
      id: 'hsk4-u9-l5',
      title: { en: 'Prize day', id: 'Hari penghargaan' },
      teaches: ['大赛', '参赛', '获奖', '奖', '奖金'],
      exercises: [
        {
          kind: K.NewWord,
          word: '大赛',
          example: say(
            ['下', '个', '月', '有', '一', '个', '排球', '大赛', '。'],
            "There's a big volleyball competition next month.",
            'Bulan depan ada kompetisi voli besar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '参赛',
          example: say(
            ['有', '二', '十', '个', '球队', '参赛', '。'],
            'Twenty teams are taking part.',
            'Ada dua puluh tim yang ikut bertanding.',
          ),
        },
        { kind: K.Listen, word: '参赛', options: ['参赛', '参加', '三'] },
        {
          kind: K.NewWord,
          word: '获奖',
          example: say(['丽娜', '的', '球队', '获奖', '了', '！'], "Rina's team won a prize!", 'Tim Rina meraih penghargaan!'),
        },
        {
          kind: K.NewWord,
          word: '奖',
          example: say(
            ['队长', '拿', '着', '奖', '，', '大家', '都', '笑', '了', '。'],
            'The captain held up the prize and everyone smiled.',
            'Kapten memegang hadiahnya, dan semua tersenyum.',
          ),
        },
        {
          kind: K.NewWord,
          word: '奖金',
          example: say(
            ['获奖', '的', '球队', '有', '奖金', '。'],
            'The winning teams get prize money.',
            'Tim pemenang mendapat uang hadiah.',
          ),
        },
        { kind: K.ChooseMeaning, word: '奖金', options: ['奖金', '奖', '大赛'] },
        {
          kind: K.Build,
          sentence: say(['我们', '的', '球队', '获奖', '了', '。'], 'Our team won a prize.', 'Tim kami meraih penghargaan.'),
          distractors: ['吗', '呢'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你们', '参赛', '了', '吗', '？'], 'Did your team compete?', 'Tim kalian ikut bertanding?'),
          options: [
            say(['我', '不', '敢', '。'], "I don't dare.", 'Saya tidak berani.'),
            say(
              ['参赛', '了', '，', '我们', '还', '获奖', '了', '！'],
              'Yes, and we even won a prize!',
              'Ikut, dan kami bahkan meraih penghargaan!',
            ),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '奖金', options: ['jiǎngjīn', 'jiāngjīn', 'jiǎngjìn'] },
        {
          kind: K.Speak,
          sentence: say(['我们', '的', '球队', '获奖', '了', '！'], 'Our team won a prize!', 'Tim kami meraih penghargaan!'),
        },
        { kind: K.Write, word: '奖', char: '奖' },
        { kind: K.Match, words: ['大赛', '参赛', '获奖', '奖', '奖金'] },
      ],
    },
    {
      id: 'hsk4-u9-text',
      title: { en: 'Reading & writing: our volleyball team', id: 'Membaca & menulis: tim voli kami' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U9_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U9_TEXT,
          question: {
            prompt: say(['丽娜', '刚', '参加', '排球', '队', '的', '时候', '怎么样', '？'], 'What was Rina like when she first joined the team?', 'Bagaimana Rina saat baru bergabung dengan tim voli?'),
            options: [
              say(['打', '得', '非常', '好'], 'She played very well', 'Dia main sangat bagus'),
              say(['力气', '不', '大', '，', '不', '敢', '接', '球'], 'Not strong, didn\'t dare take the ball', 'Tenaganya kecil, tidak berani menerima bola'),
              say(['每', '天', '都', '不', '想', '练习'], 'Didn\'t want to practise', 'Tidak mau berlatih'),
              say(['是', '球队', '的', '队长'], 'She was the captain', 'Dia kapten tim'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U9_TEXT,
          question: {
            prompt: say(['第', '三', '场', '比赛', '开始', '的', '时候', '怎么样', '？'], 'How did the third match start?', 'Bagaimana awal pertandingan ketiga?'),
            options: [
              say(['她们', '打', '得', '非常', '好'], 'They played very well', 'Mereka bermain sangat bagus'),
              say(['对', '手', '没有', '来'], 'The opponents didn\'t come', 'Lawan tidak datang'),
              say(['她们', '打', '得', '不', '好'], 'They played badly', 'Mereka bermain buruk'),
              say(['队长', '受伤', '了'], 'The captain was hurt', 'Kapten cedera'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U9_TEXT,
          question: {
            prompt: say(['比赛', '的', '结果', '是', '什么', '？'], 'What was the result?', 'Apa hasil pertandingannya?'),
            options: [
              say(['她们', '得_get', '了', '第', '一', '名'], 'They came first', 'Mereka juara pertama'),
              say(['她们', '都', '输', '了'], 'They lost every match', 'Mereka kalah semua'),
              say(['她们', '得_get', '了', '第', '二', '名'], 'They came second', 'Mereka juara kedua'),
              say(['她们', '得_get', '了', '第', '三', '名'], 'They came third', 'Mereka juara ketiga'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U9_TALK,
          question: {
            prompt: say(['李明', '喜欢', '什么', '运动', '？'], 'What sport does Li Ming like?', 'Olahraga apa yang disukai Li Ming?'),
            options: [
              say(['乒乓球'], 'Table tennis', 'Tenis meja'),
              say(['排球'], 'Volleyball', 'Voli'),
              say(['足球'], 'Football', 'Sepak bola'),
              say(['跑步'], 'Running', 'Lari'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U9_TALK,
          question: {
            prompt: say(['李明', '为什么', '觉得', '中国', '队', '会', '赢', '？'], 'Why does Li Ming think the Chinese team will win?', 'Mengapa Li Ming merasa tim Tiongkok akan menang?'),
            options: [
              say(['他们', '人', '多'], 'There are more of them', 'Pemain mereka lebih banyak'),
              say(['他们', '是', '老', '队员'], 'They\'re experienced players', 'Mereka pemain lama'),
              say(['他们', '的', '速度', '很', '快'], 'They\'re very fast', 'Mereka sangat cepat'),
              say(['他们', '的', '教练', '很', '有名'], 'Their coach is famous', 'Pelatih mereka terkenal'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Insert,
          lines: [
            say(['丽娜', '参加', '了', '学校', '的', '女', '子', '排球', '队', '。'], 'Rina joined the school\'s women\'s volleyball team.', 'Rina bergabung dengan tim voli putri sekolah.'),
            say(['一', '开始', '她', '力气', '不', '大', '，', '也', '不', '敢', '接', '球', '。'], 'At first she wasn\'t strong and didn\'t dare take the ball.', 'Awalnya tenaganya kecil dan dia tidak berani menerima bola.'),
            say(['教练', '让', '她', '每', '天', '去', '健身房', '练习', '。'], 'The coach had her train in the gym every day.', 'Pelatih menyuruhnya berlatih di gym setiap hari.'),
            say(['比赛', '一', '场', '比', '一', '场', '难', '。'], 'Each match was harder than the last.', 'Setiap pertandingan makin sulit.'),
            say(['最后', '她们', '得_get', '了', '第', '三', '名', '。'], 'In the end they came third.', 'Akhirnya mereka juara ketiga.'),
          ],
          removed: [1,3],
          extra: [
            say(['李明', '从小', '就', '喜欢', '打', '乒乓球', '。'], 'Li Ming has loved table tennis since he was little.', 'Li Ming suka tenis meja sejak kecil.'),
          ],
        },
        {
          kind: K.Compose,
          word: '敢',
          model: say(['我', '不', '敢', '一', '个', '人', '晚上', '出去', '。'], 'I don\'t dare go out alone at night.', 'Aku tidak berani keluar sendirian malam hari.'),
          minChars: 8,
        },
      ],
    },
    {
      id: 'hsk4-u9-review',
      title: { en: 'Review: the volleyball competition', id: 'Ulasan: kompetisi voli' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '教练', options: ['教练', '队长', '球迷'] },
        { kind: K.Listen, word: '球迷', options: ['球迷', '球队', '足球'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '上',
              '个',
              '星期',
              '学校',
              '有',
              '排球',
              '大赛',
              '。',
              '丽娜',
              '的',
              '球队',
              '参赛',
              '了',
              '。',
              '比赛',
              '一',
              '场',
              '比',
              '一',
              '场',
              '难',
              '，',
              '最后',
              '她们',
              '赢',
              '了',
              '，',
              '还',
              '获奖',
              '了',
              '。',
              '丽娜',
              '的',
              '球队',
              '怎么样',
              '？',
            ],
            "Last week the school had a volleyball competition. Rina's team took part. Each match was harder than the last, but in the end they won and even got a prize. How did Rina's team do?",
            'Minggu lalu kampus mengadakan kompetisi voli. Tim Rina ikut. Tiap pertandingan makin sulit, tapi akhirnya mereka menang dan bahkan meraih penghargaan. Bagaimana hasil tim Rina?',
          ),
          options: [
            say(['她们', '输', '了', '。'], 'They lost.', 'Mereka kalah.'),
            say(['她们', '没有', '参赛', '。'], "They didn't take part.", 'Mereka tidak ikut.'),
            say(
              ['她们', '赢', '了', '，', '还', '获奖', '了', '。'],
              'They won and got a prize.',
              'Mereka menang dan meraih penghargaan.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '跑', '得', '一', '次', '比', '一', '次', '快', '。'],
            'She runs faster every time.',
            'Larinya makin cepat setiap kali.',
          ),
          distractors: ['很', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喜欢', '什么', '运动', '？'], 'What sports do you like?', 'Kamu suka olahraga apa?'),
          options: [
            say(
              ['我', '喜欢', '打', '乒乓球', '，', '也', '常常', '去', '健身房', '。'],
              'I like table tennis, and I often go to the gym.',
              'Saya suka tenis meja, dan sering ke pusat kebugaran.',
            ),
            say(['我们', '队', '输', '了', '。'], 'Our team lost.', 'Tim kami kalah.'),
            say(['往', '前', '走', '两', '步', '。'], 'Take two steps forward.', 'Maju dua langkah.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '队员', options: ['duìyuán', 'duīyuán', 'duìyuǎn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['比赛', '一', '场', '比', '一', '场', '难', '。'],
            'Each match is harder than the last.',
            'Tiap pertandingan makin sulit.',
          ),
        },
        { kind: K.Write, word: '场', char: '场' },
        { kind: K.Match, words: ['队员', '汗', '快速', '打败', '赢得'] },
      ],
    },
  ],
};
