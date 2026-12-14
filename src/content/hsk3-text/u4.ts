import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'Sports day', id: 'Hari olahraga' },
  lines: [
    {
      sentence: say(
        ['上', '个', '星期', '，', '我们', '学校', '开', '了', '运动会', '。'],
        'Last week our school held its sports day.',
        'Minggu lalu sekolah kami mengadakan hari olahraga.',
      ),
    },
    {
      sentence: say(
        ['我', '参加', '了', '一', '百', '米', '跑步', '比赛', '，', '李明', '参加', '了', '羽毛球', '比赛', '。'],
        'I ran in the 100-metre race, and Li Ming played in the badminton match.',
        'Aku ikut lomba lari seratus meter, dan Li Ming ikut pertandingan bulu tangkis.',
      ),
    },
    {
      sentence: say(
        ['为了', '这', '次', '比赛', '，', '李明', '每', '天', '下午', '都', '去', '体育馆', '锻炼', '。'],
        'For this match, Li Ming went to the sports hall to train every afternoon.',
        'Demi pertandingan ini, Li Ming berlatih di gedung olahraga setiap sore.',
      ),
    },
    {
      sentence: say(
        ['他', '不但', '练', '得', '很', '认真', '，', '而且', '每', '天', '都', '练', '两', '个', '小时', '。'],
        'He not only trained seriously, but trained two hours every day.',
        'Dia bukan hanya berlatih dengan serius, tetapi juga berlatih dua jam setiap hari.',
      ),
    },
    {
      sentence: say(
        ['比赛', '很', '难', '，', '可是', '他', '还', '在', '坚持', '。'],
        'The match was hard, but he kept going.',
        'Pertandingannya berat, tetapi dia terus bertahan.',
      ),
    },
    {
      sentence: say(
        ['最后', '，', '他', '终于', '得分', '了', '，', '大家', '都', '高兴', '极', '了', '。'],
        'In the end he finally scored, and everyone was overjoyed.',
        'Akhirnya dia berhasil mencetak angka, dan semua orang sangat senang.',
      ),
    },
    {
      sentence: say(
        ['我', '跑', '得', '最', '快', '，', '得_get', '了', '第', '一', '。'],
        'I ran the fastest and came first.',
        'Aku lari paling cepat dan juara satu.',
      ),
    },
    {
      sentence: say(
        ['比赛', '结束', '了', '，', '校长', '说', '我们', '都', '是', '好', '运动员', '。'],
        'When the races were over, the head teacher said we were all good athletes.',
        'Setelah lomba selesai, kepala sekolah bilang kami semua atlet yang baik.',
      ),
    },
  ],
};

/**
 * HSK3_U4_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U4_TEXT: Lesson = {
  id: 'hsk3-u4-text',
  title: { en: 'Reading & writing: our sports day', id: 'Baca & tulis: hari olahraga kami' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['李明', '参加', '了', '什么', '比赛', '？'],
          'Which event did Li Ming take part in?',
          'Li Ming ikut lomba apa?',
        ),
        options: [
          say(['网球', '比赛'], 'Tennis', 'Tenis'),
          say(['一', '百', '米', '跑步', '比赛'], 'The 100-metre race', 'Lari seratus meter'),
          say(['羽毛球', '比赛'], 'Badminton', 'Bulu tangkis'),
          say(['跳', '高', '比赛'], 'The high jump', 'Lompat tinggi'),
        ],
        answer: 2,
      },
    },
    { kind: K.Study, passage: PASSAGE },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['为了', '比赛', '，', '李明', '每', '天', '下午', '做', '什么', '？'],
          'What did Li Ming do every afternoon for the match?',
          'Demi pertandingan, apa yang dilakukan Li Ming setiap sore?',
        ),
        options: [
          say(['去', '体育馆', '锻炼'], 'Trained at the sports hall', 'Berlatih di gedung olahraga'),
          say(['去', '球场', '看', '比赛'], 'Watched matches at the court', 'Menonton pertandingan di lapangan'),
          say(['在', '家', '休息'], 'Rested at home', 'Istirahat di rumah'),
          say(['去', '图书馆', '学习'], 'Studied at the library', 'Belajar di perpustakaan'),
        ],
        answer: 0,
      },
      part: { index: 1, of: 2 },
    },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(['下面', '哪个', '是', '对', '的', '？'], 'Which of these is true?', 'Mana yang benar?'),
        options: [
          say(['李明', '没有', '得分'], "Li Ming didn't score", 'Li Ming tidak mencetak angka'),
          say(
            ['丽娜', '跑步', '得_get', '了', '第', '一'],
            'Rina came first in the race',
            'Rina juara satu lomba lari',
          ),
          say(['校长', '参加', '了', '比赛'], 'The head teacher took part', 'Kepala sekolah ikut lomba'),
          say(['运动会', '在', '下', '个', '星期'], 'Sports day is next week', 'Hari olahraga minggu depan'),
        ],
        answer: 1,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Order,
      items: [
        say(
          ['学校', '要', '开', '运动会', '了', '。'],
          'The school was about to hold sports day.',
          'Sekolah akan mengadakan hari olahraga.',
        ),
        say(
          ['李明', '每', '天', '下午', '都', '去', '体育馆', '锻炼', '。'],
          'Li Ming trained at the sports hall every afternoon.',
          'Li Ming berlatih di gedung olahraga setiap sore.',
        ),
        say(
          ['比赛', '很', '难', '，', '可是', '他', '还', '在', '坚持', '。'],
          'The match was hard, but he kept going.',
          'Pertandingannya berat, tetapi dia terus bertahan.',
        ),
        say(['他', '终于', '得分', '了', '。'], 'He finally scored.', 'Akhirnya dia mencetak angka.'),
        say(
          ['比赛', '结束', '了', '，', '大家', '都', '很', '高兴', '。'],
          'The match ended and everyone was happy.',
          'Pertandingan selesai dan semua orang senang.',
        ),
      ],
      hint: { en: 'Put the sports day story in order.', id: 'Urutkan cerita hari olahraga.' },
    },
  ],
};
