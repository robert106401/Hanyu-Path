import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'Rina arrives in Beijing', id: 'Rina tiba di Beijing' },
  lines: [
    {
      sentence: say(
        ['八', '月', '三', '十', '号', '，', '丽娜', '从', '雅加达', '坐', '飞机', '去', '北京', '。'],
        'On 30 August, Rina flew from Jakarta to Beijing.',
        'Tanggal 30 Agustus, Rina naik pesawat dari Jakarta ke Beijing.',
      ),
    },
    {
      sentence: say(
        ['飞机', '晚点', '了', '两', '个', '小时', '，', '下午', '三', '点', '才', '起飞', '。'],
        "The plane was two hours late and didn't take off until three in the afternoon.",
        'Pesawatnya terlambat dua jam dan baru lepas landas jam tiga sore.',
      ),
    },
    {
      sentence: say(
        ['她', '坐', '飞机', '坐', '了', '七', '个', '小时', '，', '晚上', '十', '一', '点', '到', '了', '北京', '。'],
        'She was on the plane for seven hours and reached Beijing at eleven at night.',
        'Dia naik pesawat tujuh jam dan tiba di Beijing jam sebelas malam.',
      ),
    },
    {
      sentence: say(
        ['李明', '一直', '在', '机场', '等', '她', '。'],
        'Li Ming had been waiting for her at the airport the whole time.',
        'Li Ming terus menunggunya di bandara.',
      ),
    },
    {
      sentence: say(
        ['他们', '先', '坐', '车', '去', '宾馆', '，', '丽娜', '要', '在', '宾馆', '住', '几', '天', '。'],
        'First they went by car to a guesthouse, where Rina would stay for a few days.',
        'Mereka naik mobil ke penginapan dulu; Rina akan tinggal di sana beberapa hari.',
      ),
    },
    {
      sentence: say(
        ['第', '二', '天', '，', '李明', '带', '丽娜', '去', '天安门', '。'],
        'The next day, Li Ming took Rina to Tiananmen.',
        'Keesokan harinya, Li Ming mengajak Rina ke Tiananmen.',
      ),
    },
    {
      sentence: say(
        ['听说', '天安门', '很', '有名', '，', '那儿', '的', '游客', '特别', '多', '。'],
        'Tiananmen is said to be very famous, and there were lots of tourists.',
        'Katanya Tiananmen sangat terkenal, turisnya banyak sekali.',
      ),
    },
    {
      sentence: say(
        ['丽娜', '照', '了', '很', '多', '照片', '，', '马上', '发', '给', '了', '雅加达', '的', '家人', '。'],
        'Rina took lots of photos and sent them straight to her family in Jakarta.',
        'Rina mengambil banyak foto dan langsung mengirimkannya ke keluarganya di Jakarta.',
      ),
    },
  ],
};

/**
 * HSK3_U16_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U16_TEXT: Lesson = {
  id: 'hsk3-u16-text',
  title: { en: 'Reading & writing: first days in Beijing', id: 'Baca & tulis: hari pertama di Beijing' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['飞机', '是', '几', '点', '起飞', '的', '？'],
          'What time did the plane take off?',
          'Pesawatnya lepas landas jam berapa?',
        ),
        options: [
          say(['早上', '八', '点'], 'Eight in the morning', 'Jam delapan pagi'),
          say(['下午', '一', '点'], 'One in the afternoon', 'Jam satu siang'),
          say(['下午', '三', '点'], 'Three in the afternoon', 'Jam tiga sore'),
          say(['晚上', '十', '点'], 'Ten at night', 'Jam sepuluh malam'),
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
          ['谁', '去', '机场', '接', '丽娜', '？'],
          'Who went to the airport to pick Rina up?',
          'Siapa yang menjemput Rina di bandara?',
        ),
        options: [
          say(['李明'], 'Li Ming', 'Li Ming'),
          say(['王', '老师'], 'Teacher Wang', 'Guru Wang'),
          say(['丽娜', '的', '爸爸'], "Rina's dad", 'Ayah Rina'),
          say(['宾馆', '的', '人'], 'Someone from the guesthouse', 'Orang dari penginapan'),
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
          say(
            ['丽娜', '坐', '了', '三', '个', '小时', '飞机'],
            'Rina was on the plane for three hours',
            'Rina naik pesawat tiga jam',
          ),
          say(['丽娜', '住', '在', '李明', '家'], "Rina is staying at Li Ming's home", 'Rina tinggal di rumah Li Ming'),
          say(
            ['天安门', '的', '游客', '很', '多'],
            'There are lots of tourists at Tiananmen',
            'Turis di Tiananmen banyak',
          ),
          say(
            ['丽娜', '第', '二', '天', '回', '雅加达', '了'],
            'Rina went back to Jakarta the next day',
            'Rina pulang ke Jakarta keesokan harinya',
          ),
        ],
        answer: 2,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Cloze,
      lines: [
        say(
          ['飞机', '晚点', '了', '两', '个', '小时', '。'],
          'The plane was two hours late.',
          'Pesawatnya terlambat dua jam.',
        ),
        say(
          ['丽娜', '坐', '飞机', '坐', '了', '七', '个', '小时', '，', '李明', '一直', '在', '机场', '等', '她', '。'],
          'Rina was on the plane for seven hours, and Li Ming waited at the airport the whole time.',
          'Rina naik pesawat tujuh jam, dan Li Ming terus menunggu di bandara.',
        ),
        say(
          ['天安门', '很', '有名', '，', '丽娜', '照', '了', '很', '多', '照片', '。'],
          'Tiananmen is very famous, and Rina took lots of photos.',
          'Tiananmen sangat terkenal, dan Rina mengambil banyak foto.',
        ),
      ],
      gaps: [
        { line: 0, index: 1, options: ['晚点', '起飞', '离开', '检票'] },
        { line: 1, index: 3, options: ['坐', '看', '吃', '写'] },
        { line: 1, index: 10, options: ['一直', '直到', '不久', '离开'] },
        { line: 2, index: 2, options: ['有名', '外地', '游客', '城市'] },
      ],
    },
    {
      kind: K.Compose,
      word: '一直',
      model: say(
        ['李明', '一直', '在', '机场', '等', '丽娜', '。'],
        'Li Ming waited for Rina at the airport the whole time.',
        'Li Ming terus menunggu Rina di bandara.',
      ),
      minChars: 8,
    },
  ],
};
