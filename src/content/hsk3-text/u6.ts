import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'A new home', id: 'Rumah baru' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '你们', '家', '搬家', '了', '？'],
        'Rina, has your family moved house?',
        'Rina, apakah keluargamu pindah rumah?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['对', '，', '我们', '搬', '到', '了', '一', '个', '新', '小区', '，', '住', '在', '十', '二', '层', '。'],
        'Yes, we moved to a new estate. We live on the twelfth floor.',
        'Iya, kami pindah ke kompleks baru. Kami tinggal di lantai dua belas.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['十', '二', '层', '？', '有', '电梯', '吗', '？'],
        'Twelfth floor? Is there a lift?',
        'Lantai dua belas? Ada lift?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['有', '，', '坐', '电梯', '上去', '很', '方便', '。'],
        'Yes, going up in the lift is easy.',
        'Ada, naik lift sangat praktis.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['小区', '附近', '有', '超市', '和', '医院', '，', '环境', '很', '好', '，', '也', '很', '安静', '。'],
        "There's a supermarket and a hospital nearby. It's a nice, quiet area.",
        'Di dekat kompleks ada supermarket dan rumah sakit. Lingkungannya bagus dan tenang.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(['新', '房子', '大', '不', '大', '？'], 'Is the new flat big?', 'Rumah barunya besar?'),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['很', '大', '，', '有', '三', '个', '房间', '和', '两', '个', '卫生间', '。'],
        'Yes, big. It has three bedrooms and two bathrooms.',
        'Besar, ada tiga kamar dan dua kamar mandi.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '上',
          '个',
          '星期',
          '，',
          '楼',
          '上',
          '搬',
          '来',
          '了',
          '一',
          '家人',
          '。',
          '邻居',
          '阿姨',
          '请',
          '我们',
          '去',
          '她',
          '家',
          '做客',
          '。',
        ],
        'Last week a family moved in upstairs. The auntie invited us over.',
        'Minggu lalu satu keluarga pindah ke lantai atas. Tante tetangga mengundang kami bertamu.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['下', '次', '我', '也', '想', '去', '你们', '家', '做客', '！'],
        "Next time I'd like to visit your home too!",
        'Lain kali aku juga mau main ke rumahmu!',
      ),
    },
  ],
};

/**
 * HSK3_U6_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U6_TEXT: Lesson = {
  id: 'hsk3-u6-text',
  title: { en: 'Reading & writing: our new estate', id: 'Baca & tulis: kompleks baru kami' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['丽娜', '家', '住', '在', '几', '层', '？'],
          "Which floor does Rina's family live on?",
          'Keluarga Rina tinggal di lantai berapa?',
        ),
        options: [
          say(['二', '层'], 'The second floor', 'Lantai dua'),
          say(['十', '层'], 'The tenth floor', 'Lantai sepuluh'),
          say(['十', '二', '层'], 'The twelfth floor', 'Lantai dua belas'),
          say(['二', '十', '层'], 'The twentieth floor', 'Lantai dua puluh'),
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
          ['小区', '附近', '有', '什么', '？'],
          'What is near the estate?',
          'Apa yang ada di dekat kompleks?',
        ),
        options: [
          say(['超市', '和', '医院'], 'A supermarket and a hospital', 'Supermarket dan rumah sakit'),
          say(['学校', '和', '饭店'], 'A school and a restaurant', 'Sekolah dan restoran'),
          say(['医院', '和', '机场'], 'A hospital and the airport', 'Rumah sakit dan bandara'),
          say(['超市', '和', '学校'], 'A supermarket and a school', 'Supermarket dan sekolah'),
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
          say(['新', '房子', '没有', '电梯'], 'The new building has no lift', 'Gedung baru tidak punya lift'),
          say(['新', '房子', '有', '两', '个', '房间'], 'The new flat has two bedrooms', 'Rumah baru punya dua kamar'),
          say(
            ['楼', '上', '搬', '来', '了', '一', '家人'],
            'A family has moved in upstairs',
            'Satu keluarga pindah ke lantai atas',
          ),
          say(
            ['小区', '的', '环境', '不', '好'],
            "The estate isn't a nice place",
            'Lingkungan kompleksnya kurang bagus',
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
          ['我们', '家', '搬', '到', '了', '一', '个', '新', '小区', '，', '住', '在', '十', '二', '层', '。'],
          'We moved to a new estate and live on the twelfth floor.',
          'Kami pindah ke kompleks baru dan tinggal di lantai dua belas.',
        ),
        say(
          ['房子', '在', '十', '二', '层', '，', '坐', '电梯', '上去', '很', '方便', '。'],
          'The flat is on the twelfth floor; going up by lift is easy.',
          'Rumahnya di lantai dua belas; naik lift sangat praktis.',
        ),
        say(
          ['楼', '上', '搬', '来', '了', '一', '家人', '，', '邻居', '阿姨', '请', '我们', '去', '做客', '。'],
          'A family moved in upstairs, and the auntie next door invited us over.',
          'Satu keluarga pindah ke atas, dan tante tetangga mengundang kami bertamu.',
        ),
      ],
      gaps: [
        { line: 0, index: 8, options: ['小区', '邻居', '沙发', '电梯'] },
        { line: 1, index: 4, options: ['层', '室', '楼梯', '灯'] },
        { line: 1, index: 10, options: ['方便', '安静', '干净', '附近'] },
        { line: 2, index: 8, options: ['邻居', '老人', '叔叔', '夫妻'] },
      ],
    },
    {
      kind: K.Compose,
      word: '附近',
      model: say(
        ['我', '家', '附近', '有', '一', '个', '很', '大', '的', '超市', '。'],
        "There's a big supermarket near my home.",
        'Di dekat rumahku ada supermarket besar.',
      ),
      minChars: 8,
    },
  ],
};
