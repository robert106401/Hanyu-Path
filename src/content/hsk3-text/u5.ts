import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'Saturday at home', id: 'Hari Sabtu di rumah' },
  lines: [
    {
      sentence: say(
        ['星期', '六', '上午', '，', '我们', '一', '家人', '一起', '打扫', '。'],
        'On Saturday morning our whole family cleaned together.',
        'Sabtu pagi seluruh keluarga kami bersih-bersih bersama.',
      ),
    },
    {
      sentence: say(
        ['妈妈', '把', '脏', '衣服', '放', '到', '洗衣机', '里', '。'],
        'Mum put the dirty clothes into the washing machine.',
        'Ibu memasukkan baju kotor ke mesin cuci.',
      ),
    },
    {
      sentence: say(
        ['我', '和', '姐姐', '把', '桌子', '和', '椅子', '打扫', '得', '很', '干净', '。'],
        'My sister and I cleaned the tables and chairs until they were spotless.',
        'Aku dan kakak membersihkan meja dan kursi sampai bersih sekali.',
      ),
    },
    {
      sentence: say(
        ['弟弟', '平时', '总是', '不', '打扫', '，', '今天', '也', '扫', '了', '地', '。'],
        'My brother usually never cleans, but today he swept the floor too.',
        'Adikku biasanya tidak pernah bersih-bersih, tetapi hari ini dia juga menyapu.',
      ),
    },
    {
      sentence: say(
        ['下午', '，', '叔叔', '和', '他', '爱人', '来', '我们', '家', '吃', '饭', '。'],
        'In the afternoon my uncle and his wife came over for a meal.',
        'Sore harinya paman dan istrinya datang makan di rumah kami.',
      ),
    },
    {
      sentence: say(
        ['叔叔', '上', '个', '月', '结婚', '了', '，', '他们', '夫妻', '关系', '很', '好', '。'],
        'My uncle got married last month; he and his wife get on very well.',
        'Paman menikah bulan lalu; hubungan mereka sangat baik.',
      ),
    },
    {
      sentence: say(
        ['叔叔', '把', '一', '本', '新', '书', '送', '给', '了', '弟弟', '。'],
        'My uncle gave my brother a new book.',
        'Paman memberi adikku sebuah buku baru.',
      ),
    },
    {
      sentence: say(
        ['弟弟', '高兴', '极', '了', '，', '说', '下', '次', '还', '要', '扫', '地', '。'],
        "My brother was delighted and said he'd sweep again next time.",
        'Adikku senang sekali dan bilang lain kali dia mau menyapu lagi.',
      ),
    },
  ],
};

/**
 * HSK3_U5_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U5_TEXT: Lesson = {
  id: 'hsk3-u5-text',
  title: { en: 'Reading & writing: a family cleaning day', id: 'Baca & tulis: hari bersih-bersih keluarga' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['妈妈', '把', '脏', '衣服', '放', '到', '哪儿', '了', '？'],
          'Where did Mum put the dirty clothes?',
          'Ibu menaruh baju kotor di mana?',
        ),
        options: [
          say(['洗衣机', '里'], 'In the washing machine', 'Di mesin cuci'),
          say(['桌子', '上'], 'On the table', 'Di atas meja'),
          say(['椅子', '上'], 'On the chair', 'Di atas kursi'),
          say(['叔叔', '家'], "At my uncle's", 'Di rumah paman'),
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
          ['弟弟', '今天', '做', '了', '什么', '？'],
          'What did the brother do today?',
          'Apa yang dilakukan adik hari ini?',
        ),
        options: [
          say(['洗', '了', '衣服'], 'Washed clothes', 'Mencuci baju'),
          say(['扫', '了', '地'], 'Swept the floor', 'Menyapu lantai'),
          say(['打扫', '了', '桌子'], 'Cleaned the table', 'Membersihkan meja'),
          say(['结婚', '了'], 'Got married', 'Menikah'),
        ],
        answer: 1,
      },
      part: { index: 1, of: 2 },
    },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(['下面', '哪个', '是', '对', '的', '？'], 'Which of these is true?', 'Mana yang benar?'),
        options: [
          say(
            ['叔叔', '和', '他', '爱人', '关系', '不', '好'],
            "My uncle and his wife don't get on",
            'Paman dan istrinya tidak akur',
          ),
          say(['弟弟', '平时', '总是', '打扫'], 'My brother always cleans', 'Adikku selalu bersih-bersih'),
          say(
            ['叔叔', '送', '给', '弟弟', '一', '本', '书'],
            'My uncle gave my brother a book',
            'Paman memberi adik sebuah buku',
          ),
          say(['叔叔', '明年', '结婚'], 'My uncle is getting married next year', 'Paman menikah tahun depan'),
        ],
        answer: 2,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Cloze,
      lines: [
        say(
          ['妈妈', '把', '脏', '衣服', '放', '到', '洗衣机', '里', '。'],
          'Mum put the dirty clothes into the washing machine.',
          'Ibu memasukkan baju kotor ke mesin cuci.',
        ),
        say(
          ['弟弟', '平时', '总是', '不', '打扫', '，', '今天', '也', '扫', '了', '地', '。'],
          'My brother usually never cleans, but today he swept the floor.',
          'Adikku biasanya tidak pernah bersih-bersih, tetapi hari ini dia menyapu.',
        ),
        say(
          ['叔叔', '上', '个', '月', '结婚', '了', '，', '他们', '夫妻', '关系', '很', '好', '。'],
          'My uncle married last month; the couple get on very well.',
          'Paman menikah bulan lalu; hubungan suami istri itu sangat baik.',
        ),
      ],
      gaps: [
        { line: 0, index: 1, options: ['把', '给', '叫', '跟'] },
        { line: 1, index: 2, options: ['总是', '结婚', '干净', '生气'] },
        { line: 2, index: 9, options: ['关系', '洗澡', '牙刷', '大人'] },
      ],
    },
  ],
};
