import { Character, ExerciseKind as K, type Lesson, type Passage, type Sentence, type Token } from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** PASSAGE is the unit's reading text. */
const PASSAGE: Passage = {
  title: { en: 'A weekend out', id: 'Akhir pekan jalan-jalan' },
  lines: [
    {
      sentence: say(
        ['周末', '，', '丽娜', '和', '同学', '一块儿', '去', '了', '动物园', '。'],
        'At the weekend, Rina went to the zoo with her classmates.',
        'Akhir pekan, Rina pergi ke kebun binatang bersama teman-temannya.',
      ),
    },
    {
      sentence: say(
        ['动物园', '里', '到处', '都', '是', '人', '，', '大家', '都', '想', '看', '大熊猫', '。'],
        'There were people everywhere in the zoo; everyone wanted to see the giant pandas.',
        'Di kebun binatang orang ada di mana-mana; semua ingin melihat panda raksasa.',
      ),
    },
    {
      sentence: say(
        ['一', '只', '大熊猫', '坐', '在', '地_di', '上', '吃', '东西', '，', '可爱', '极', '了', '。'],
        'One giant panda was sitting on the ground eating, terribly cute.',
        'Seekor panda raksasa duduk di tanah sambil makan, lucu sekali.',
      ),
    },
    {
      sentence: say(
        ['第', '二', '天', '，', '他们', '去', '爬', '长城', '。'],
        'The next day they went to climb the Great Wall.',
        'Keesokan harinya mereka mendaki Tembok Besar.',
      ),
    },
    {
      sentence: say(
        ['长城', '在', '山', '上', '，', '走', '了', '一', '个', '小时', '，', '丽娜', '有点儿', '害怕', '了', '。'],
        'The Great Wall is up in the mountains. After an hour of walking, Rina got a little scared.',
        'Tembok Besar ada di gunung. Setelah berjalan satu jam, Rina mulai agak takut.',
      ),
    },
    {
      sentence: say(
        ['同学', '们', '在', '前面', '等', '她', '，', '她', '就', '慢', '慢', '地', '走', '了', '下去', '。'],
        'Her classmates waited for her ahead, so she slowly kept on going.',
        'Teman-temannya menunggu di depan, jadi dia terus berjalan pelan-pelan.',
      ),
    },
    {
      sentence: say(
        ['在', '丽娜', '看来', '，', '长城', '是', '北京', '最好', '看', '的', '地方', '。'],
        "In Rina's view, the Great Wall is the most beautiful place in Beijing.",
        'Menurut Rina, Tembok Besar adalah tempat terindah di Beijing.',
      ),
    },
  ],
};

/**
 * HSK3_U18_TEXT is the unit's listen-read-write (text) lesson, played before the review.
 */
export const HSK3_U18_TEXT: Lesson = {
  id: 'hsk3-u18-text',
  title: { en: 'Reading & writing: pandas and the Great Wall', id: 'Baca & tulis: panda dan Tembok Besar' },
  teaches: [],
  exercises: [
    {
      kind: K.ListenPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['动物园', '里', '人', '多', '吗', '？'],
          'Were there many people at the zoo?',
          'Apakah di kebun binatang banyak orang?',
        ),
        options: [
          say(['到处', '都', '是', '人'], 'There were people everywhere', 'Orang ada di mana-mana'),
          say(['没有', '什么', '人'], 'There was hardly anyone', 'Hampir tidak ada orang'),
          say(['只有', '丽娜', '和', '同学'], 'Only Rina and her classmates', 'Hanya Rina dan teman-temannya'),
          say(['人', '不', '太', '多'], 'Not too many people', 'Orangnya tidak terlalu banyak'),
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
          ['大熊猫', '在', '做', '什么', '？'],
          'What was the giant panda doing?',
          'Panda raksasa itu sedang apa?',
        ),
        options: [
          say(['在', '地_di', '上', '吃', '东西'], 'Eating on the ground', 'Makan di tanah'),
          say(['在', '山', '上', '走'], 'Walking on the mountain', 'Berjalan di gunung'),
          say(['在', '船', '上'], 'Sitting on a boat', 'Duduk di perahu'),
          say(['在', '睡觉'], 'Sleeping', 'Tidur'),
        ],
        answer: 0,
      },
      part: { index: 1, of: 2 },
    },
    {
      kind: K.ReadPassage,
      passage: PASSAGE,
      question: {
        prompt: say(
          ['丽娜', '爬', '长城', '的', '时候', '怎么样', '？'],
          'How was Rina when she climbed the Great Wall?',
          'Bagaimana Rina waktu mendaki Tembok Besar?',
        ),
        options: [
          say(['一点儿', '也', '不', '怕'], 'Not scared at all', 'Sama sekali tidak takut'),
          say(
            ['有点儿', '害怕', '，', '可是', '走', '了', '下去'],
            'A little scared, but she kept going',
            'Agak takut, tapi terus berjalan',
          ),
          say(
            ['走', '了', '一会儿', '就', '回去', '了'],
            'She went back after a short walk',
            'Sebentar berjalan lalu kembali',
          ),
          say(['坐', '船', '上去', '了'], 'She went up by boat', 'Naik perahu ke atas'),
        ],
        answer: 1,
      },
      part: { index: 2, of: 2 },
    },
    {
      kind: K.Order,
      items: [
        say(
          ['丽娜', '和', '同学', '一块儿', '去', '动物园', '。'],
          'Rina and her classmates go to the zoo together.',
          'Rina dan teman-temannya pergi ke kebun binatang.',
        ),
        say(
          ['他们', '看', '到', '了', '可爱', '的', '大熊猫', '。'],
          'They see the cute giant pandas.',
          'Mereka melihat panda raksasa yang lucu.',
        ),
        say(
          ['第', '二', '天', '，', '他们', '去', '爬', '长城', '。'],
          'The next day they go to climb the Great Wall.',
          'Keesokan harinya mereka mendaki Tembok Besar.',
        ),
        say(
          ['走', '了', '一', '个', '小时', '，', '丽娜', '有点儿', '害怕', '。'],
          'After an hour of walking, Rina is a little scared.',
          'Setelah berjalan satu jam, Rina agak takut.',
        ),
        say(
          ['同学', '们', '等', '她', '，', '她', '又', '走', '了', '下去', '。'],
          'Her classmates wait, and she keeps on going.',
          'Teman-temannya menunggu, dan dia terus berjalan.',
        ),
      ],
      hint: { en: "Put Rina's weekend in order.", id: 'Urutkan akhir pekan Rina.' },
    },
    {
      kind: K.Compose,
      word: '害怕',
      model: say(
        ['我', '一', '个', '人', '爬', '山', '的', '时候', '有点儿', '害怕', '。'],
        'I get a bit scared when I climb mountains alone.',
        'Aku agak takut kalau mendaki gunung sendirian.',
      ),
      minChars: 8,
    },
  ],
};
