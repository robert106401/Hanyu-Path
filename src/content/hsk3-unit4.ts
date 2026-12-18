import { HSK3_U4_TEXT } from './hsk3-text/u4';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

const trainsForMatch = say(
  ['为了', '比赛', '，', '李明', '每', '天', '都', '练', '网球', '。'],
  'Li Ming practises tennis every day for the match.',
  'Demi pertandingan, Li Ming berlatih tenis setiap hari.',
);
const keepsGoing = say(
  ['虽然', '天气', '很', '热', '，', '可是', '他', '坚持', '练', '网球', '。'],
  "Although it's hot, he keeps practising tennis.",
  'Walaupun cuacanya panas, dia tetap berlatih tenis.',
);
const finallyScores = say(['李明', '终于', '得分', '了', '！'], 'Li Ming finally scored!', 'Li Ming akhirnya mencetak angka!');
const notOnlyButAlso = say(
  ['丽娜', '不但', '跑', '得', '快', '，', '而且', '跳', '得', '高', '。'],
  'Rina not only runs fast but also jumps high.',
  'Rina tidak hanya berlari cepat, tetapi juga melompat tinggi.',
);
const wonFirst = say(['丽娜', '得_get', '了', '第', '一', '。'], 'Rina came first.', 'Rina meraih juara pertama.');

/**
 * HSK3_UNIT4 teaches sports words and the linking words for effort and
 * results. Story: the university sports day in Jakarta. Li Ming trains hard
 * for the tennis match and finally scores; Rina wins the 100 metres.
 * Grammar: 三级 170 (终于), 174/241 为了, 178/235 不但……而且……,
 * 178/236 虽然……可是……, 181 and 211 (极了 / 坏了), 207 verb + 起来 / 上.
 * Uses only 2025 level 1–2 words plus this unit's level-3 words. All text is original.
 */
export const HSK3_UNIT4: Unit = {
  id: 'hsk3-u4',
  level: 3,
  title: { en: 'Sports day', id: 'Pekan olahraga' },
  scene: {
    en: 'Read the match list, talk about sports, train hard and cheer the winners',
    id: 'Membaca daftar pertandingan, membicarakan olahraga, berlatih keras, dan menyoraki pemenang',
  },
  goal: {
    en: 'I can sign up for a sports event, talk about training and cheer the winners.',
    id: 'Saya bisa mendaftar lomba olahraga, membicarakan latihan, dan memberi semangat kepada pemenang.',
  },
  emblem: '比赛',
  lessons: [
    {
      id: 'hsk3-u4-l1',
      title: { en: 'Sign up for sports day', id: 'Daftar pekan olahraga' },
      teaches: ['运动会', '体育', '参加', '比赛', '校长', '名单'],
      exercises: [
        {
          kind: K.NewWord,
          word: '运动会',
          example: say(
            ['下', '个', '星期', '学校', '有', '运动会', '。'],
            'The school has its sports day next week.',
            'Minggu depan sekolah mengadakan pekan olahraga.',
          ),
        },
        { kind: K.NewWord, word: '体育', example: say(['我', '很', '喜欢', '体育', '。'], 'I really like sports.', 'Saya sangat suka olahraga.') },
        {
          kind: K.NewWord,
          word: '参加',
          example: say(['你', '参加', '运动会', '吗', '？'], 'Are you taking part in sports day?', 'Kamu ikut pekan olahraga?'),
        },
        {
          kind: K.NewWord,
          word: '比赛',
          example: say(['我们', '去', '看', '比赛', '吧', '。'], "Let's go and watch the match.", 'Ayo kita menonton pertandingan.'),
        },
        { kind: K.ChooseMeaning, word: '比赛', options: ['比赛', '体育', '运动会'] },
        { kind: K.NewWord, word: '校长', example: say(['校长', '也', '来', '了', '。'], 'The head of school came too.', 'Rektor juga datang.') },
        {
          kind: K.NewWord,
          word: '名单',
          example: say(['名单', '上', '有', '你', '的', '名字', '。'], 'Your name is on the list.', 'Namamu ada di daftar.'),
        },
        { kind: K.Listen, word: '校长', options: ['校长', '参加', '名单'] },
        {
          kind: K.Build,
          sentence: say(['你', '参加', '什么', '比赛', '？'], 'Which event are you in?', 'Kamu ikut pertandingan apa?'),
          distractors: ['校长', '体育'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['名单', '上', '有', '你', '的', '名字', '吗', '？'], 'Is your name on the list?', 'Apakah namamu ada di daftar?'),
          options: [
            say(['有', '，', '我', '参加', '跑步', '比赛', '。'], "Yes, I'm in the running race.", 'Ada, saya ikut lomba lari.'),
            say(['校长', '也', '来', '了', '。'], 'The head of school came too.', 'Rektor juga datang.'),
            say(['我', '很', '喜欢', '体育', '。'], 'I really like sports.', 'Saya sangat suka olahraga.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '名单', options: ['名单', '名字', '校长'] },
        { kind: K.Tone, word: '参加', options: ['cānjiā', 'cánjiā', 'cànjiā'] },
        {
          kind: K.Speak,
          sentence: say(
            ['下', '个', '星期', '学校', '有', '运动会', '。'],
            'The school has its sports day next week.',
            'Minggu depan sekolah mengadakan pekan olahraga.',
          ),
        },
        { kind: K.Write, word: '参加', char: '加' },
        { kind: K.Match, words: ['运动会', '体育', '参加', '比赛', '校长'] },
      ],
    },
    {
      id: 'hsk3-u4-l2',
      title: { en: 'Tennis and badminton', id: 'Tenis dan bulu tangkis' },
      teaches: ['网球', '羽毛球', '球场', '体育馆', '练', '锻炼'],
      exercises: [
        {
          kind: K.NewWord,
          word: '网球',
          example: say(['李明', '喜欢', '打', '网球', '。'], 'Li Ming likes playing tennis.', 'Li Ming suka bermain tenis.'),
        },
        {
          kind: K.NewWord,
          word: '羽毛球',
          example: say(['丽娜', '经常', '打', '羽毛球', '。'], 'Rina often plays badminton.', 'Rina sering bermain bulu tangkis.'),
        },
        { kind: K.Listen, word: '网球', options: ['网球', '羽毛球', '足球'] },
        {
          kind: K.NewWord,
          word: '球场',
          example: say(['我们', '在', '球场', '打', '网球', '。'], 'We play tennis on the court.', 'Kami bermain tenis di lapangan.'),
        },
        {
          kind: K.NewWord,
          word: '体育馆',
          example: say(
            ['羽毛球', '比赛', '在', '体育馆', '。'],
            'The badminton match is in the sports hall.',
            'Pertandingan bulu tangkis ada di gedung olahraga.',
          ),
        },
        { kind: K.ChooseMeaning, word: '体育馆', options: ['体育馆', '球场', '体育'] },
        {
          kind: K.NewWord,
          word: '练',
          example: say(['他', '每', '天', '都', '练', '网球', '。'], 'He practises tennis every day.', 'Dia berlatih tenis setiap hari.'),
        },
        {
          kind: K.NewWord,
          word: '锻炼',
          example: say(
            ['爸爸', '每', '天', '早上', '锻炼', '身体', '。'],
            'Dad works out every morning.',
            'Ayah berolahraga setiap pagi.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 207〕verb + 起来 / 上: starting', id: '〔三级 207〕kata kerja + 起来 / 上: mulai' },
            pattern: '练起来 · 喜欢上',
            rule: {
              en: '起来 after a verb can mean the action starts: 练起来了 is "started practising". 上 after 喜欢 or 爱 means you have come to like something.',
              id: '起来 setelah kata kerja bisa berarti tindakan itu dimulai: 练起来了 berarti "mulai berlatih". 上 setelah 喜欢 atau 爱 berarti mulai menyukai sesuatu.',
            },
            examples: [
              say(['大家', '练', '起来', '了', '。'], 'Everyone started practising.', 'Semua orang mulai berlatih.'),
              say(['我', '喜欢', '上', '了', '羽毛球', '。'], "I've come to love badminton.", 'Saya mulai suka bulu tangkis.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '喜欢', '上', '了', '羽毛球', '。'], "I've come to love badminton.", 'Saya mulai suka bulu tangkis.'),
          distractors: ['网球', '锻炼'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喜欢', '什么', '运动', '？'], 'What sport do you like?', 'Kamu suka olahraga apa?'),
          options: [
            say(['我', '喜欢', '打', '羽毛球', '。'], 'I like playing badminton.', 'Saya suka bermain bulu tangkis.'),
            say(['体育馆', '在', '学校', '里', '。'], 'The sports hall is at school.', 'Gedung olahraga ada di sekolah.'),
            say(['大家', '练', '起来', '了', '。'], 'Everyone started practising.', 'Semua orang mulai berlatih.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '球场', options: ['球场', '足球', '网球'] },
        { kind: K.Tone, word: '练', options: ['liān', 'lián', 'liàn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['爸爸', '每', '天', '早上', '锻炼', '身体', '。'],
            'Dad works out every morning.',
            'Ayah berolahraga setiap pagi.',
          ),
        },
        { kind: K.Write, word: '网球', char: '网' },
        { kind: K.Match, words: ['球场', '网球', '羽毛球', '体育馆', '锻炼'] },
      ],
    },
    {
      id: 'hsk3-u4-l3',
      title: { en: 'Training for the match', id: 'Berlatih untuk pertandingan' },
      teaches: ['运动员', '为了', '坚持', '结束', '可是', '可'],
      exercises: [
        {
          kind: K.NewWord,
          word: '运动员',
          example: say(['他', '是', '学校', '的', '网球', '运动员', '。'], "He's a tennis player for the school.", 'Dia atlet tenis sekolah.'),
        },
        { kind: K.NewWord, word: '为了', example: trainsForMatch },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 174、241〕为了: the goal comes first', id: '〔三级 174、241〕为了: tujuan di depan' },
            pattern: '为了 + goal，+ action',
            rule: {
              en: 'Put 为了 and the goal at the start, then say what you do for it: 为了比赛，他每天都练.',
              id: 'Letakkan 为了 dan tujuannya di awal, lalu katakan apa yang dilakukan: 为了比赛，他每天都练.',
            },
            examples: [
              trainsForMatch,
              say(
                ['为了', '身体', '好', '，', '爸爸', '每', '天', '跑步', '。'],
                'Dad runs every day to stay healthy.',
                'Demi kesehatan, ayah berlari setiap hari.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '坚持',
          example: say(['他', '每', '天', '都', '坚持', '跑步', '。'], 'He keeps up his running every day.', 'Dia tekun berlari setiap hari.'),
        },
        {
          kind: K.NewWord,
          word: '结束',
          example: say(['课', '结束', '了', '，', '他', '去', '球场', '。'], 'Class is over and he goes to the court.', 'Kelas selesai, dia pergi ke lapangan.'),
        },
        { kind: K.ChooseMeaning, word: '坚持', options: ['坚持', '结束', '为了'] },
        {
          kind: K.NewWord,
          word: '可是',
          example: say(['他', '很', '累', '，', '可是', '他', '还', '在', '练', '。'], "He's tired, but he's still practising.", 'Dia capek, tetapi dia masih berlatih.'),
        },
        {
          kind: K.NewWord,
          word: '可',
          example: say(['下雨', '了', '，', '可', '他', '还', '在', '练', '。'], "It's raining, but he's still practising.", 'Hujan turun, tapi dia masih berlatih.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 178、236〕虽然……，可是……', id: '〔三级 178、236〕虽然……，可是……' },
            pattern: '虽然 A，可是 / 可 B',
            rule: {
              en: '虽然 (although) opens the first half and 可是 opens the second. 可 is a shorter, spoken 可是.',
              id: '虽然 (walaupun) membuka bagian pertama dan 可是 membuka bagian kedua. 可 adalah bentuk lisan yang lebih pendek dari 可是.',
            },
            examples: [
              keepsGoing,
              say(['我', '想', '去', '，', '可', '没有', '时间', '。'], "I'd like to go, but I have no time.", 'Saya ingin pergi, tapi tidak ada waktu.'),
            ],
          },
        },
        { kind: K.Listen, word: '可是', options: ['可是', '可以', '结束'] },
        { kind: K.Build, sentence: trainsForMatch, distractors: ['结束', '可'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '为什么', '每', '天', '跑步', '？'], 'Why do you run every day?', 'Kenapa kamu berlari setiap hari?'),
          options: [
            say(['为了', '参加', '运动会', '。'], 'To take part in sports day.', 'Untuk ikut pekan olahraga.'),
            say(['比赛', '结束', '了', '。'], 'The match is over.', 'Pertandingan sudah selesai.'),
            say(['他', '是', '运动员', '。'], "He's an athlete.", 'Dia atlet.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['下雨', '了', '，', '你', '还', '去', '练', '吗', '？'], "It's raining. Are you still going to practise?", 'Hujan turun. Kamu masih mau berlatih?'),
          options: [
            say(['虽然', '下雨', '了', '，', '可是', '我', '还', '去', '。'], "It's raining, but I'm still going.", 'Walaupun hujan, saya tetap pergi.'),
            say(['为了', '比赛', '。'], 'For the match.', 'Demi pertandingan.'),
            say(['我', '是', '校长', '。'], "I'm the head of school.", 'Saya rektornya.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '结束', options: ['结束', '坚持', '运动员'] },
        { kind: K.Tone, word: '结束', options: ['jiéshù', 'jiēshù', 'jièshù'] },
        { kind: K.Speak, sentence: keepsGoing },
        { kind: K.Write, word: '运动员', char: '员' },
        { kind: K.Match, words: ['运动员', '为了', '坚持', '结束', '可是'] },
      ],
    },
    {
      id: 'hsk3-u4-l4',
      title: { en: 'Match day', id: 'Hari pertandingan' },
      teaches: ['米', '跳', '得分', '加', '终于', '最后'],
      exercises: [
        { kind: K.NewWord, word: '米', example: say(['丽娜', '跑', '一', '百', '米', '。'], 'Rina runs the 100 metres.', 'Rina lari 100 meter.') },
        { kind: K.NewWord, word: '跳', example: say(['弟弟', '跳', '得', '很', '高', '。'], 'My little brother jumps really high.', 'Adik melompat tinggi sekali.') },
        { kind: K.Listen, word: '跳', options: ['跳', '加', '米'] },
        { kind: K.NewWord, word: '得分', example: say(['李明', '得分', '了', '！'], 'Li Ming scored!', 'Li Ming mencetak angka!') },
        { kind: K.NewWord, word: '加', example: say(['二', '加', '三', '是', '五', '。'], 'Two plus three is five.', 'Dua tambah tiga sama dengan lima.') },
        { kind: K.ChooseMeaning, word: '得分', options: ['得分', '加', '跳'] },
        { kind: K.NewWord, word: '终于', example: finallyScores },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 170〕终于: at last', id: '〔三级 170〕终于: akhirnya' },
            pattern: 'subject + 终于 + verb + 了',
            rule: {
              en: '终于 goes before the verb and says something happened after a long wait or a lot of effort. The sentence usually ends with 了.',
              id: '终于 diletakkan sebelum kata kerja dan berarti sesuatu terjadi setelah lama menunggu atau berusaha keras. Kalimatnya biasanya diakhiri 了.',
            },
            examples: [
              say(
                ['他', '练', '了', '很', '长', '时间', '，', '终于', '得分', '了', '。'],
                'He practised for a long time and finally scored.',
                'Dia berlatih lama sekali, akhirnya mencetak angka.',
              ),
              say(['比赛', '终于', '结束', '了', '。'], 'The match is finally over.', 'Pertandingan akhirnya selesai.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '最后',
          example: say(['最后', '一', '个', '比赛', '是', '跑步', '。'], 'The last event is the running race.', 'Pertandingan terakhir adalah lomba lari.'),
        },
        { kind: K.Build, sentence: finallyScores, distractors: ['米', '跳'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['最后', '一', '个', '比赛', '是', '什么', '？'], "What's the last event?", 'Pertandingan terakhir apa?'),
          options: [
            say(['是', '一', '百', '米', '跑步', '。'], "It's the 100-metre race.", 'Lari 100 meter.'),
            say(['二', '加', '三', '是', '五', '。'], 'Two plus three is five.', 'Dua tambah tiga sama dengan lima.'),
            say(['弟弟', '跳', '得', '很', '高', '。'], 'My little brother jumps really high.', 'Adik melompat tinggi sekali.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '最后', options: ['最后', '终于', '得分'] },
        { kind: K.Tone, word: '米', options: ['mī', 'mí', 'mǐ'] },
        { kind: K.Speak, sentence: say(['比赛', '终于', '结束', '了', '。'], 'The match is finally over.', 'Pertandingan akhirnya selesai.') },
        { kind: K.Write, word: '米', char: '米' },
        { kind: K.Match, words: ['跳', '米', '加', '得分', '终于'] },
      ],
    },
    {
      id: 'hsk3-u4-l5',
      title: { en: 'First place!', id: 'Juara pertama!' },
      teaches: ['得_get', '得到', '不但', '而且', '极'],
      exercises: [
        { kind: K.NewWord, word: '得_get', example: wonFirst },
        {
          kind: K.NewWord,
          word: '得到',
          example: say(['她', '得到', '了', '一', '个', '新', '手表', '。'], 'She got a new watch.', 'Dia mendapat jam tangan baru.'),
        },
        { kind: K.ChooseMeaning, word: '得到', options: ['得到', '得分', '参加'] },
        { kind: K.NewWord, word: '不但', example: notOnlyButAlso },
        { kind: K.NewWord, word: '而且', example: notOnlyButAlso },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 178、235〕不但……，而且……', id: '〔三级 178、235〕不但……，而且……' },
            pattern: '不但 A，而且 B',
            rule: {
              en: '不但 (not only) comes before the first point and 而且 (but also) before the second, which adds something more.',
              id: '不但 (tidak hanya) diletakkan sebelum hal pertama dan 而且 (tetapi juga) sebelum hal kedua yang menambahkan sesuatu.',
            },
            examples: [
              notOnlyButAlso,
              say(
                ['李明', '不但', '会', '打', '网球', '，', '而且', '打', '得', '很', '好', '。'],
                'Li Ming not only plays tennis, he plays it well.',
                'Li Ming tidak hanya bisa bermain tenis, tetapi juga bermain dengan baik.',
              ),
            ],
          },
        },
        { kind: K.NewWord, word: '极', example: say(['丽娜', '高兴', '极', '了', '！'], 'Rina is over the moon!', 'Rina senang sekali!') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 181、211〕…极了 / …坏了', id: '〔三级 181、211〕…极了 / …坏了' },
            pattern: 'adjective + 极了 · 累 + 坏了',
            rule: {
              en: '极了 after an adjective means "extremely": 好极了. 坏了 after a feeling like 累 means "terribly": 累坏了 is "worn out".',
              id: '极了 setelah kata sifat berarti "sangat sekali": 好极了. 坏了 setelah perasaan seperti 累 berarti "sangat": 累坏了 berarti "capek sekali".',
            },
            examples: [
              say(['今天', '的', '比赛', '好', '极', '了', '！'], "Today's match was fantastic!", 'Pertandingan hari ini luar biasa!'),
              say(['跑', '了', '一', '百', '米', '，', '我', '累', '坏', '了', '。'], "After the 100 metres I'm worn out.", 'Setelah lari 100 meter, saya capek sekali.'),
            ],
          },
        },
        { kind: K.Listen, word: '而且', options: ['而且', '不但', '极'] },
        { kind: K.Build, sentence: notOnlyButAlso, distractors: ['极', '米'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['今天', '的', '比赛', '怎么样', '？'], 'How did the match go today?', 'Bagaimana pertandingan hari ini?'),
          options: [
            say(['好', '极', '了', '！', '丽娜', '得_get', '了', '第', '一', '。'], 'Fantastic! Rina came first.', 'Luar biasa! Rina juara pertama.'),
            say(['二', '加', '三', '是', '五', '。'], 'Two plus three is five.', 'Dua tambah tiga sama dengan lima.'),
            say(['名单', '上', '有', '你', '的', '名字', '。'], 'Your name is on the list.', 'Namamu ada di daftar.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '累', '不', '累', '？'], 'Are you tired?', 'Kamu capek tidak?'),
          options: [
            say(['累', '坏', '了', '，', '我', '想', '休息', '。'], "I'm worn out. I want a rest.", 'Capek sekali, saya ingin istirahat.'),
            say(['她', '得到', '了', '一', '个', '新', '手表', '。'], 'She got a new watch.', 'Dia mendapat jam tangan baru.'),
            say(['我', '参加', '运动会', '。'], "I'm taking part in sports day.", 'Saya ikut pekan olahraga.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '极', options: ['极', '加', '米'] },
        { kind: K.Tone, word: '极', options: ['jī', 'jí', 'jì'] },
        { kind: K.Speak, sentence: wonFirst },
        { kind: K.Write, word: '不但', char: '不' },
        { kind: K.Match, words: ['得_get', '得到', '不但', '而且', '极'] },
      ],
    },
    HSK3_U4_TEXT,
    {
      id: 'hsk3-u4-l6',
      title: { en: 'Review: sports day', id: 'Ulasan: pekan olahraga' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '运动员', options: ['运动员', '校长', '体育馆'] },
        {
          kind: K.Build,
          sentence: say(
            ['为了', '参加', '比赛', '，', '他', '每', '天', '锻炼', '身体', '。'],
            'He works out every day to take part in the match.',
            'Demi ikut pertandingan, dia berolahraga setiap hari.',
          ),
          distractors: ['结束', '极'],
        },
        { kind: K.Listen, word: '羽毛球', options: ['羽毛球', '网球', '体育馆'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['名单', '上', '第', '一', '个', '是', '谁', '？'], "Who's first on the list?", 'Siapa yang pertama di daftar?'),
          options: [
            say(['是', '李明', '，', '他', '参加', '网球', '比赛', '。'], "It's Li Ming. He's in the tennis match.", 'Li Ming. Dia ikut pertandingan tenis.'),
            say(['比赛', '终于', '结束', '了', '。'], 'The match is finally over.', 'Pertandingan akhirnya selesai.'),
            say(['我', '累', '坏', '了', '。'], "I'm worn out.", 'Saya capek sekali.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['运动会', '什么', '时候', '结束', '？'], 'When does sports day end?', 'Kapan pekan olahraga selesai?'),
          options: [
            say(['下午', '五', '点', '结束', '。'], 'It ends at five in the afternoon.', 'Selesai jam lima sore.'),
            say(['我', '喜欢', '打', '网球', '。'], 'I like playing tennis.', 'Saya suka bermain tenis.'),
            say(['好', '极', '了', '！'], 'Fantastic!', 'Luar biasa!'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '参加', '了', '什么', '比赛', '？'], 'Which event did you take part in?', 'Kamu ikut pertandingan apa?'),
          options: [
            say(
              ['我', '参加', '了', '羽毛球', '比赛', '，', '可是', '没有', '得分', '。'],
              "I was in the badminton match, but I didn't score.",
              'Saya ikut pertandingan bulu tangkis, tetapi tidak mencetak angka.',
            ),
            say(['体育馆', '在', '学校', '里', '。'], 'The sports hall is at school.', 'Gedung olahraga ada di sekolah.'),
            say(['二', '加', '三', '是', '五', '。'], 'Two plus three is five.', 'Dua tambah tiga sama dengan lima.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['比赛', '结束', '了', '，', '大家', '高兴', '极', '了', '。'], 'The match is over and everyone is thrilled.', 'Pertandingan selesai, semua orang senang sekali.'),
          distractors: ['米', '坚持'],
        },
        { kind: K.ChooseHanzi, word: '体育', options: ['体育', '体育馆', '运动会'] },
        {
          kind: K.Speak,
          sentence: say(
            ['丽娜', '不但', '参加', '了', '比赛', '，', '而且', '得_get', '了', '第', '一', '。'],
            'Rina not only took part, she came first.',
            'Rina tidak hanya ikut bertanding, tetapi juga juara pertama.',
          ),
        },
        { kind: K.Write, word: '体育', char: '体' },
        { kind: K.Match, words: ['名单', '校长', '球场', '坚持', '最后'] },
      ],
    },
  ],
};
