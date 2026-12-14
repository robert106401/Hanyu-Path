import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'The New Year party', id: 'Pesta Tahun Baru' },
  lines: [
    {
      sentence: say(
        ['十', '二', '月', '三', '十', '一', '日', '晚上', '，', '学校', '有', '一', '个', '新年', '晚会', '。'],
        'On the evening of 31 December, the school held a New Year party.',
        'Pada malam 31 Desember, sekolah mengadakan pesta Tahun Baru.',
      ),
    },
    {
      sentence: say(
        ['留学生', '们', '都', '来', '了', '，', '大家', '表演', '了', '很', '多', '节目', '。'],
        'All the international students came and put on lots of acts.',
        'Semua mahasiswa asing datang dan menampilkan banyak pertunjukan.',
      ),
    },
    {
      sentence: say(
        [
          '李明',
          '也',
          '来',
          '了',
          '，',
          '他',
          '讲',
          '了',
          '一',
          '个',
          '有意思',
          '的',
          '故事',
          '，',
          '大家',
          '都',
          '笑',
          '了',
          '。',
        ],
        'Li Ming came too. He told a funny story and everyone laughed.',
        'Li Ming juga datang. Dia bercerita lucu dan semua tertawa.',
      ),
    },
    {
      sentence: say(
        ['老师', '们', '很', '热情', '，', '欢迎', '新', '同学', '来', '参加', '晚会', '。'],
        'The teachers were warm and welcomed the new students to the party.',
        'Para guru sangat ramah dan menyambut mahasiswa baru di pesta.',
      ),
    },
    {
      sentence: say(
        [
          '丽娜',
          '为',
          '王',
          '老师',
          '准备',
          '了',
          '一',
          '个',
          '礼物',
          '，',
          '打算',
          '回',
          '雅加达',
          '的',
          '时候',
          '送',
          '给',
          '他',
          '。',
        ],
        'Rina had a present ready for Teacher Wang, to give him when she goes back to Jakarta.',
        'Rina menyiapkan hadiah untuk Guru Wang, untuk diberikan saat dia pulang ke Jakarta.',
      ),
    },
    {
      sentence: say(
        ['晚会', '以后', '，', '她', '给', '雅加达', '的', '家人', '和', '王', '老师', '打电话', '。'],
        'After the party, she phoned her family and Teacher Wang in Jakarta.',
        'Sesudah pesta, dia menelepon keluarganya dan Guru Wang di Jakarta.',
      ),
    },
    {
      sentence: say(
        ['她', '跟', '他们', '说', '新年', '快乐', '。'],
        'She wished them a happy New Year.',
        'Dia mengucapkan selamat Tahun Baru kepada mereka.',
      ),
    },
    {
      sentence: say(
        [
          '这',
          '是',
          '丽娜',
          '在',
          '北京',
          '过',
          '的',
          '第',
          '一',
          '个',
          '新年',
          '，',
          '她',
          '过',
          '得',
          '很',
          '开心',
          '。',
        ],
        "It was Rina's first New Year in Beijing, and she had a great time.",
        'Ini Tahun Baru pertama Rina di Beijing, dan dia sangat senang.',
      ),
    },
  ],
};

/**
 * HSK3_U21_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U21_TEXT: Lesson = {
  id: 'hsk3-u21-text',
  title: { en: "Reading & writing: New Year's Eve", id: 'Baca & tulis: malam Tahun Baru' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(['晚会', '是', '什么', '时候', '？'], 'When was the party?', 'Pestanya kapan?'),
        options: [
          say(['十', '二', '月', '三', '十', '一', '日', '晚上'], 'The evening of 31 December', 'Malam 31 Desember'),
          say(['一', '月', '一', '日', '晚上'], 'The evening of 1 January', 'Malam 1 Januari'),
          say(['八', '月', '十', '七', '日'], '17 August', '17 Agustus'),
          say(['十', '二', '月', '三', '十', '日', '上午'], 'The morning of 30 December', 'Pagi 30 Desember'),
        ],
        answer: 0,
      },
    },
    { kind: K.Study, passage: PASSAGE },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['丽娜', '为', '谁', '准备', '了', '礼物', '？'],
          'Who did Rina get a present ready for?',
          'Rina menyiapkan hadiah untuk siapa?',
        ),
        options: [
          say(['李明'], 'Li Ming', 'Li Ming'),
          say(['王', '老师'], 'Teacher Wang', 'Guru Wang'),
          say(['她', '的', '同学'], 'Her classmates', 'Teman sekelasnya'),
          say(['新', '同学'], 'The new students', 'Mahasiswa baru'),
        ],
        answer: 1,
      },
      part: { index: 1, of: 2 },
    },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['晚会', '以后', '丽娜', '做', '了', '什么', '？'],
          'What did Rina do after the party?',
          'Apa yang dilakukan Rina sesudah pesta?',
        ),
        options: [
          say(['去', '看', '大熊猫'], 'Went to see the giant pandas', 'Pergi melihat panda raksasa'),
          say(
            ['坐', '高铁', '去', '外地'],
            'Took the high-speed train to another city',
            'Naik kereta cepat ke kota lain',
          ),
          say(
            ['给', '家人', '和', '王', '老师', '打电话'],
            'Phoned her family and Teacher Wang',
            'Menelepon keluarga dan Guru Wang',
          ),
          say(['回', '雅加达', '了'], 'Went back to Jakarta', 'Pulang ke Jakarta'),
        ],
        answer: 2,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Cloze,
      lines: [
        say(
          ['留学生', '们', '表演', '了', '很', '多', '节目', '。'],
          'The international students put on lots of acts.',
          'Para mahasiswa asing menampilkan banyak pertunjukan.',
        ),
        say(
          ['李明', '讲', '了', '一', '个', '有意思', '的', '故事', '。'],
          'Li Ming told a funny story.',
          'Li Ming bercerita lucu.',
        ),
        say(
          ['丽娜', '为', '王', '老师', '准备', '了', '一', '个', '礼物', '。'],
          'Rina had a present ready for Teacher Wang.',
          'Rina menyiapkan hadiah untuk Guru Wang.',
        ),
      ],
      gaps: [
        { line: 0, index: 2, options: ['表演', '欢迎', '礼物', '新年'] },
        { line: 1, index: 1, options: ['讲', '热情', '晚会', '节目'] },
        { line: 2, index: 1, options: ['为', '从', '离', '比'] },
      ],
    },
    {
      kind: K.Compose,
      word: '欢迎',
      model: say(
        ['我们', '欢迎', '新', '同学', '来', '参加', '晚会', '。'],
        'We welcome the new students to the party.',
        'Kami menyambut mahasiswa baru di pesta.',
      ),
      minChars: 8,
    },
  ],
};
