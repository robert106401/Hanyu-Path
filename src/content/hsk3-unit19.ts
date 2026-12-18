import { HSK3_U19_TEXT } from './hsk3-text/u19';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT19 teaches Mid-Autumn and Chinese food with 2025 level-1 and level-2
 * words and this unit's level-3 words only. Grammar: 〔三级 161〕碗、盘,
 * 〔三级 160〕种, 〔三级 151〕东方、西方, 〔三级 201〕在……上/中, 〔三级 172〕向1.
 * Story: Rina spends her first Mid-Autumn Festival in Beijing with Li Ming and
 * classmates, learns to hold chopsticks and hears how food and festivals differ
 * across China. All text is original.
 */
export const HSK3_UNIT19: Unit = {
  id: 'hsk3-u19',
  level: 3,
  title: { en: 'Mid-Autumn & Chinese food', id: 'Festival Pertengahan Musim Gugur & makanan Tiongkok' },
  scene: {
    en: 'Rina eats a festival dinner in Beijing and learns about Chinese food and culture',
    id: 'Rina makan malam hari raya di Beijing dan belajar tentang makanan dan budaya Tiongkok',
  },
  goal: {
    en: 'I can talk about Chinese food, a festival dinner and how people eat at the table.',
    id: 'Saya bisa membicarakan makanan Tiongkok, makan malam hari raya, dan cara makan di meja.',
  },
  emblem: '中秋',
  lessons: [
    {
      id: 'hsk3-u19-l1',
      title: { en: 'Chopsticks & bowls', id: 'Sumpit & mangkuk' },
      teaches: ['筷子', '勺子', '碗', '盘子', '盘'],
      exercises: [
        {
          kind: K.NewWord,
          word: '筷子',
          example: say(['你', '会', '用', '筷子', '吗', '？'], 'Can you use chopsticks?', 'Kamu bisa pakai sumpit?'),
        },
        { kind: K.Listen, word: '筷子', options: ['筷子', '孩子', '杯子'] },
        {
          kind: K.NewWord,
          word: '勺子',
          example: say(['我', '要', '一', '个', '勺子', '。'], 'I would like a spoon.', 'Saya mau satu sendok.'),
        },
        { kind: K.ChooseMeaning, word: '勺子', options: ['勺子', '筷子', '盘子'] },
        {
          kind: K.NewWord,
          word: '碗',
          example: say(['桌子', '上', '有', '两', '个', '碗', '。'], 'There are two bowls on the table.', 'Ada dua mangkuk di atas meja.'),
        },
        {
          kind: K.NewWord,
          word: '盘子',
          example: say(['盘子', '里', '有', '饺子', '。'], 'There are dumplings on the plate.', 'Ada pangsit di piring.'),
        },
        {
          kind: K.NewWord,
          word: '盘',
          example: say(['我们', '要', '一', '盘', '饺子', '。'], 'We would like a plate of dumplings.', 'Kami mau sepiring pangsit.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 161〕 碗 / 盘 as measure words', id: '〔三级 161〕 碗 / 盘 sebagai kata penggolong' },
            pattern: 'number + 碗 / 盘 + food',
            rule: {
              en: 'A container can count what is in it. 碗 "bowl" and 盘 "plate" go straight after the number, with no 个: 一碗米饭 "a bowl of rice", 两盘饺子 "two plates of dumplings". The dish itself is 碗 or 盘子: 一个盘子 "a plate".',
              id: 'Wadah bisa menghitung isinya. 碗 "mangkuk" dan 盘 "piring" langsung setelah angka, tanpa 个: 一碗米饭 "semangkuk nasi", 两盘饺子 "dua piring pangsit". Wadahnya sendiri disebut 碗 atau 盘子: 一个盘子 "sebuah piring".',
            },
            examples: [
              say(['我', '要', '一', '碗', '米饭', '。'], 'I would like a bowl of rice.', 'Saya mau semangkuk nasi.'),
              say(['李明', '吃', '了', '两', '盘', '饺子', '。'], 'Li Ming ate two plates of dumplings.', 'Li Ming makan dua piring pangsit.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '要', '一', '碗', '米饭', '。'], 'I would like a bowl of rice.', 'Saya mau semangkuk nasi.'),
          distractors: ['盘', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '要', '一', '碗', '米饭', '还是', '一', '碗', '面条儿', '？'],
            'Would you like a bowl of rice or a bowl of noodles?',
            'Kamu mau semangkuk nasi atau semangkuk mi?',
          ),
          options: [
            say(['我', '要', '一', '碗', '面条儿', '。'], 'A bowl of noodles, please.', 'Saya mau semangkuk mi.'),
            say(['我', '会', '用', '筷子', '。'], 'I can use chopsticks.', 'Saya bisa pakai sumpit.'),
            say(['盘子', '很', '大', '。'], 'The plate is big.', 'Piringnya besar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '碗', options: ['wān', 'wán', 'wǎn'] },
        { kind: K.Speak, sentence: say(['我', '会', '用', '筷子', '。'], 'I can use chopsticks.', 'Saya bisa pakai sumpit.') },
        { kind: K.Write, word: '碗', char: '碗' },
        { kind: K.Match, words: ['筷子', '勺子', '碗', '盘子', '盘'] },
      ],
    },
    {
      id: 'hsk3-u19-l2',
      title: { en: 'Mid-Autumn night', id: 'Malam Pertengahan Musim Gugur' },
      teaches: ['中秋节', '节日', '过节', '酒', '啤酒', '种'],
      exercises: [
        {
          kind: K.NewWord,
          word: '中秋节',
          example: say(['今天', '是', '中秋节', '。'], 'Today is the Mid-Autumn Festival.', 'Hari ini Festival Pertengahan Musim Gugur.'),
        },
        {
          kind: K.NewWord,
          word: '节日',
          example: say(
            ['中秋节', '是', '中国', '的', '节日', '。'],
            'Mid-Autumn is a Chinese festival.',
            'Festival Pertengahan Musim Gugur adalah hari raya Tiongkok.',
          ),
        },
        { kind: K.ChooseMeaning, word: '节日', options: ['节日', '生日', '今天'] },
        {
          kind: K.NewWord,
          word: '过节',
          example: say(['我们', '一起', '过节', '吧', '！'], "Let's celebrate the festival together!", 'Ayo kita rayakan hari raya bersama!'),
        },
        {
          kind: K.NewWord,
          word: '酒',
          example: say(['我', '不', '喝', '酒', '，', '我', '喝', '茶', '。'], "I don't drink alcohol; I drink tea.", 'Saya tidak minum minuman keras, saya minum teh.'),
        },
        { kind: K.Listen, word: '酒', options: ['酒', '茶', '水'] },
        {
          kind: K.NewWord,
          word: '啤酒',
          example: say(
            ['很', '多', '人', '过节', '的', '时候', '喝', '啤酒', '。'],
            'Many people drink beer at festival time.',
            'Banyak orang minum bir saat hari raya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '种',
          example: say(['我', '喜欢', '这', '种', '茶', '。'], 'I like this kind of tea.', 'Saya suka teh jenis ini.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 160〕 种: kinds of things', id: '〔三级 160〕 种: jenis-jenis benda' },
            pattern: '这 / 那 / 哪 / number + 种 + noun',
            rule: {
              en: '种 counts kinds or types, not single things: 这种茶 "this kind of tea", 很多种水果 "many kinds of fruit". Ask 哪种 for "which kind".',
              id: '种 menghitung jenis atau macam, bukan satu per satu benda: 这种茶 "teh jenis ini", 很多种水果 "banyak jenis buah". Tanyakan 哪种 untuk "jenis yang mana".',
            },
            examples: [
              say(['中国', '有', '很', '多', '种', '茶', '。'], 'China has many kinds of tea.', 'Tiongkok punya banyak jenis teh.'),
              say(['你', '喜欢', '哪', '种', '水果', '？'], 'Which kind of fruit do you like?', 'Kamu suka buah jenis apa?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['中秋节', '是', '中国', '的', '节日', '。'],
            'Mid-Autumn is a Chinese festival.',
            'Festival Pertengahan Musim Gugur adalah hari raya Tiongkok.',
          ),
          distractors: ['生日', '吗'],
        },
        {
          kind: K.Build,
          sentence: say(['中国', '有', '很', '多', '种', '茶', '。'], 'China has many kinds of tea.', 'Tiongkok punya banyak jenis teh.'),
          distractors: ['个', '碗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喝', '酒', '吗', '？'], 'Do you drink alcohol?', 'Kamu minum minuman keras?'),
          options: [
            say(['我', '不', '喝', '酒', '，', '我', '喝', '茶', '。'], "I don't drink alcohol; I drink tea.", 'Saya tidak minum minuman keras, saya minum teh.'),
            say(['中秋节', '是', '中国', '的', '节日', '。'], 'Mid-Autumn is a Chinese festival.', 'Festival Pertengahan Musim Gugur adalah hari raya Tiongkok.'),
            say(['我', '要', '一', '个', '勺子', '。'], 'I would like a spoon.', 'Saya mau satu sendok.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '节日', options: ['jiérì', 'jiērì', 'jiérí'] },
        { kind: K.Speak, sentence: say(['我们', '一起', '过节', '吧', '！'], "Let's celebrate the festival together!", 'Ayo kita rayakan hari raya bersama!') },
        { kind: K.Write, word: '节日', char: '节' },
        { kind: K.Match, words: ['中秋节', '节日', '过节', '酒', '啤酒'] },
      ],
    },
    {
      id: 'hsk3-u19-l3',
      title: { en: 'Food from every corner', id: 'Makanan dari segala penjuru' },
      teaches: ['东北', '西北', '东南', '西南'],
      exercises: [
        {
          kind: K.NewWord,
          word: '东北',
          example: say(['中国', '的', '东北', '很', '冷', '。'], 'The northeast of China is cold.', 'Bagian timur laut Tiongkok dingin.'),
        },
        {
          kind: K.NewWord,
          word: '西北',
          example: say(['西北', '的', '面条儿', '很', '好吃', '。'], 'Noodles from the northwest are delicious.', 'Mi dari barat laut enak sekali.'),
        },
        { kind: K.ChooseMeaning, word: '东北', options: ['东北', '西北', '东南'] },
        {
          kind: K.NewWord,
          word: '东南',
          example: say(['中国', '的', '东南', '经常', '下雨', '。'], 'It often rains in the southeast of China.', 'Di tenggara Tiongkok sering hujan.'),
        },
        {
          kind: K.NewWord,
          word: '西南',
          example: say(['我', '喜欢', '西南', '的', '菜', '。'], 'I like food from the southwest.', 'Saya suka masakan dari barat daya.'),
        },
        { kind: K.Listen, word: '西南', options: ['西南', '西北', '东南'] },
        {
          kind: K.Build,
          sentence: say(['中国', '的', '东北', '很', '冷', '。'], 'The northeast of China is cold.', 'Bagian timur laut Tiongkok dingin.'),
          distractors: ['热', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喜欢', '吃', '什么', '菜', '？'], 'What kind of food do you like?', 'Kamu suka makan masakan apa?'),
          options: [
            say(['我', '喜欢', '西南', '的', '菜', '。'], 'I like food from the southwest.', 'Saya suka masakan dari barat daya.'),
            say(['中国', '的', '东北', '很', '冷', '。'], 'The northeast of China is cold.', 'Bagian timur laut Tiongkok dingin.'),
            say(['我', '不', '喝', '啤酒', '。'], "I don't drink beer.", 'Saya tidak minum bir.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['东南', '的', '天气', '怎么样', '？'], "What's the weather like in the southeast?", 'Bagaimana cuaca di tenggara?'),
          options: [
            say(['西北', '的', '面条儿', '很', '好吃', '。'], 'Noodles from the northwest are delicious.', 'Mi dari barat laut enak sekali.'),
            say(['很', '热', '，', '也', '经常', '下雨', '。'], 'Hot, and it often rains.', 'Panas, dan juga sering hujan.'),
            say(['我', '要', '一', '盘', '饺子', '。'], 'I would like a plate of dumplings.', 'Saya mau sepiring pangsit.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '西北', options: ['xīběi', 'xíběi', 'xībèi'] },
        { kind: K.Speak, sentence: say(['西北', '的', '面条儿', '很', '好吃', '。'], 'Noodles from the northwest are delicious.', 'Mi dari barat laut enak sekali.') },
        { kind: K.Write, word: '西北', char: '西' },
        { kind: K.Match, words: ['东北', '西北', '东南', '西南', '中国'] },
      ],
    },
    {
      id: 'hsk3-u19-l4',
      title: { en: 'East & West', id: 'Timur & Barat' },
      teaches: ['不同', '东方', '西方', '文化'],
      exercises: [
        {
          kind: K.NewWord,
          word: '不同',
          example: say(['北京', '和', '雅加达', '很', '不同', '。'], 'Beijing and Jakarta are very different.', 'Beijing dan Jakarta sangat berbeda.'),
        },
        { kind: K.Listen, word: '不同', options: ['不同', '不错', '同学'] },
        {
          kind: K.NewWord,
          word: '东方',
          example: say(
            ['中国', '和', '印度尼西亚', '都', '在', '东方', '。'],
            'China and Indonesia are both in the East.',
            'Tiongkok dan Indonesia sama-sama di dunia Timur.',
          ),
        },
        {
          kind: K.NewWord,
          word: '西方',
          example: say(
            ['很', '多', '西方', '人', '喜欢', '中国', '菜', '。'],
            'Many Westerners like Chinese food.',
            'Banyak orang Barat suka masakan Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '文化',
          example: say(['我', '想', '学习', '中国', '文化', '。'], 'I want to learn about Chinese culture.', 'Saya ingin belajar budaya Tiongkok.'),
        },
        { kind: K.ChooseMeaning, word: '文化', options: ['文化', '中文', '汉字'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 151〕 东方 / 西方', id: '〔三级 151〕 东方 / 西方' },
            pattern: '东方 / 西方 (+ 人 / 文化 / 节日 …)',
            rule: {
              en: '东方 "the East" and 西方 "the West" name parts of the world. Put them straight before a noun: 东方人 "people from the East", 西方文化 "Western culture". On their own they work like place words: 在东方 "in the East".',
              id: '东方 "dunia Timur" dan 西方 "dunia Barat" menyebut bagian dunia. Letakkan langsung sebelum kata benda: 东方人 "orang Timur", 西方文化 "budaya Barat". Sendirian, keduanya dipakai seperti kata tempat: 在东方 "di dunia Timur".',
            },
            examples: [
              say(
                ['东方', '人', '和', '西方', '人', '的', '节日', '不同', '。'],
                'People in the East and the West have different festivals.',
                'Hari raya orang Timur dan orang Barat berbeda.',
              ),
              say(['西方', '人', '也', '喜欢', '东方', '文化', '。'], 'Westerners like Eastern culture too.', 'Orang Barat juga suka budaya Timur.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '想', '学习', '中国', '文化', '。'], 'I want to learn about Chinese culture.', 'Saya ingin belajar budaya Tiongkok.'),
          distractors: ['西方', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '觉得', '东方', '文化', '和', '西方', '文化', '有', '什么', '不同', '？'],
            'What do you think is different between Eastern and Western culture?',
            'Menurutmu, apa bedanya budaya Timur dan budaya Barat?',
          ),
          options: [
            say(['我', '要', '一', '碗', '米饭', '。'], 'I would like a bowl of rice.', 'Saya mau semangkuk nasi.'),
            say(['我', '觉得', '节日', '很', '不同', '。'], 'I think the festivals are very different.', 'Menurut saya hari rayanya sangat berbeda.'),
            say(['中国', '的', '东南', '经常', '下雨', '。'], 'It often rains in the southeast of China.', 'Di tenggara Tiongkok sering hujan.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '文化', options: ['wénhuà', 'wènhuà', 'wénhuā'] },
        { kind: K.Speak, sentence: say(['北京', '和', '雅加达', '很', '不同', '。'], 'Beijing and Jakarta are very different.', 'Beijing dan Jakarta sangat berbeda.') },
        { kind: K.Write, word: '文化', char: '文' },
        { kind: K.Match, words: ['不同', '东方', '西方', '文化', '节日'] },
      ],
    },
    {
      id: 'hsk3-u19-l5',
      title: { en: 'A long history', id: 'Sejarah yang panjang' },
      teaches: ['历史', '了解', '中'],
      exercises: [
        {
          kind: K.NewWord,
          word: '历史',
          example: say(['北京', '的', '历史', '很', '长', '。'], 'Beijing has a long history.', 'Sejarah Beijing sangat panjang.'),
        },
        { kind: K.Listen, word: '历史', options: ['历史', '老师', '时候'] },
        {
          kind: K.NewWord,
          word: '了解',
          example: say(['我', '想', '了解', '中国', '的', '历史', '。'], 'I want to get to know Chinese history.', 'Saya ingin memahami sejarah Tiongkok.'),
        },
        { kind: K.ChooseMeaning, word: '了解', options: ['了解', '知道', '认识'] },
        {
          kind: K.NewWord,
          word: '中',
          example: say(
            ['在', '中国', '的', '节日', '中', '，', '我', '最', '喜欢', '中秋节', '。'],
            'Of all Chinese festivals, I like Mid-Autumn best.',
            'Di antara hari raya Tiongkok, saya paling suka Festival Pertengahan Musim Gugur.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 201〕 在……上 / 中', id: '〔三级 201〕 在……上 / 中' },
            pattern: '在 + topic + 上 / 中，……',
            rule: {
              en: 'Put 在……上 or 在……中 at the front of a sentence to set the area you are talking about. 在学习上 means "when it comes to study"; 在……中 means "in" or "among": 在这些节日中 "among these festivals". (The same frame with 下 means "under", as in under someone\'s help; you will meet it later.)',
              id: 'Letakkan 在……上 atau 在……中 di awal kalimat untuk menyebut bidang yang dibicarakan. 在学习上 berarti "dalam hal belajar"; 在……中 berarti "di dalam" atau "di antara": 在这些节日中 "di antara hari-hari raya ini". (Bentuk yang sama dengan 下 berarti "di bawah", misalnya di bawah bantuan seseorang; akan dipelajari nanti.)',
            },
            examples: [
              say(['在', '学习', '上', '，', '李明', '帮', '了', '我', '很', '多', '。'], 'Li Ming helped me a lot with my studies.', 'Dalam hal belajar, Li Ming banyak membantu saya.'),
              say(
                ['在', '这些', '节日', '中', '，', '中秋节', '最', '有意思', '。'],
                'Of these festivals, Mid-Autumn is the most interesting.',
                'Di antara hari-hari raya ini, Festival Pertengahan Musim Gugur paling menarik.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 172〕 向 + person + verb', id: '〔三级 172〕 向 + orang + kata kerja' },
            pattern: '向 + person + verb',
            rule: {
              en: '向 brings in the person an action is aimed at. Put 向 and the person before the verb: 向李明了解 "find out from Li Ming", 向老师学习 "learn from the teacher".',
              id: '向 memperkenalkan orang yang dituju oleh tindakan. Letakkan 向 dan orangnya sebelum kata kerja: 向李明了解 "mencari tahu dari Li Ming", 向老师学习 "belajar dari guru".',
            },
            examples: [
              say(['我', '向', '李明', '了解', '中秋节', '的', '历史', '。'], 'I found out about the history of Mid-Autumn from Li Ming.', 'Saya mencari tahu sejarah Festival Pertengahan Musim Gugur dari Li Ming.'),
              say(['我们', '应该', '向', '老师', '学习', '。'], 'We should learn from our teacher.', 'Kita harus belajar dari guru.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '向', '李明', '了解', '中秋节', '的', '历史', '。'], 'I found out about the history of Mid-Autumn from Li Ming.', 'Saya mencari tahu sejarah Festival Pertengahan Musim Gugur dari Li Ming.'),
          distractors: ['在', '吗'],
        },
        {
          kind: K.Build,
          sentence: say(['我', '想', '了解', '中国', '的', '历史', '。'], 'I want to get to know Chinese history.', 'Saya ingin memahami sejarah Tiongkok.'),
          distractors: ['吗', '种'],
        },
        {
          kind: K.Build,
          sentence: say(['在', '学习', '上', '，', '李明', '帮', '了', '我', '很', '多', '。'], 'Li Ming helped me a lot with my studies.', 'Dalam hal belajar, Li Ming banyak membantu saya.'),
          distractors: ['中', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['在', '中国', '的', '节日', '中', '，', '你', '最', '喜欢', '哪', '个', '？'],
            'Which Chinese festival do you like best?',
            'Di antara hari raya Tiongkok, mana yang paling kamu suka?',
          ),
          options: [
            say(['北京', '的', '历史', '很', '长', '。'], 'Beijing has a long history.', 'Sejarah Beijing sangat panjang.'),
            say(['我', '想', '学习', '中国', '文化', '。'], 'I want to learn about Chinese culture.', 'Saya ingin belajar budaya Tiongkok.'),
            say(['我', '最', '喜欢', '中秋节', '。'], 'I like Mid-Autumn best.', 'Saya paling suka Festival Pertengahan Musim Gugur.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '历史', options: ['lìshǐ', 'lìshí', 'líshǐ'] },
        { kind: K.Speak, sentence: say(['我', '想', '了解', '中国', '的', '历史', '。'], 'I want to get to know Chinese history.', 'Saya ingin memahami sejarah Tiongkok.') },
        { kind: K.Write, word: '历史', char: '史' },
        { kind: K.Match, words: ['历史', '了解', '中', '文化', '东方'] },
      ],
    },
    HSK3_U19_TEXT,
    {
      id: 'hsk3-u19-review',
      title: { en: 'Review: Mid-Autumn', id: 'Ulasan: Pertengahan Musim Gugur' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '筷子', options: ['筷子', '勺子', '盘子'] },
        { kind: K.Listen, word: '啤酒', options: ['啤酒', '东北', '历史'] },
        { kind: K.ChooseMeaning, word: '种', options: ['种', '碗', '盘'] },
        {
          kind: K.Build,
          sentence: say(['我们', '要', '一', '盘', '饺子', '。'], 'We would like a plate of dumplings.', 'Kami mau sepiring pangsit.'),
          distractors: ['碗', '个'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['过节', '的', '时候', '，', '你们', '吃', '什么', '？'], 'What do you eat at festival time?', 'Saat hari raya, kalian makan apa?'),
          options: [
            say(['我们', '吃', '饺子', '，', '喝', '茶', '。'], 'We eat dumplings and drink tea.', 'Kami makan pangsit dan minum teh.'),
            say(['我们', '在', '北京', '。'], 'We are in Beijing.', 'Kami di Beijing.'),
            say(['西方', '人', '也', '喜欢', '东方', '文化', '。'], 'Westerners like Eastern culture too.', 'Orang Barat juga suka budaya Timur.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '了解', '中国', '文化', '吗', '？'], 'Do you know much about Chinese culture?', 'Kamu memahami budaya Tiongkok?'),
          options: [
            say(['我', '要', '一', '盘', '饺子', '。'], 'I would like a plate of dumplings.', 'Saya mau sepiring pangsit.'),
            say(['我', '了解', '一点儿', '。'], 'I know a little.', 'Saya memahami sedikit.'),
            say(['中国', '的', '东南', '经常', '下雨', '。'], 'It often rains in the southeast of China.', 'Di tenggara Tiongkok sering hujan.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '盘子', options: ['pánzi', 'pànzi', 'pǎnzi'] },
        { kind: K.Speak, sentence: say(['中秋节', '是', '中国', '的', '节日', '。'], 'Mid-Autumn is a Chinese festival.', 'Festival Pertengahan Musim Gugur adalah hari raya Tiongkok.') },
        { kind: K.Write, word: '筷子', char: '筷' },
        { kind: K.Match, words: ['东北', '西南', '东方', '西方', '不同'] },
      ],
    },
  ],
};
