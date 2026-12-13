import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT19 teaches talking about a city and working life: countries and
 * going abroad, the four directions, tall buildings and nature, going online,
 * and saying what is famous, important or useful. Story: Li Ming tells Rina
 * about Beijing, and Rina dreams of working abroad. All text is original.
 */
export const HSK1_UNIT19: Unit = {
  id: 'hsk1-u19',
  level: 1,
  title: { en: 'City & work', id: 'Kota & pekerjaan' },
  scene: {
    en: 'Talk about Beijing: where things are, tall buildings, going abroad and working with a foreign language',
    id: 'Membicarakan Beijing: letak tempat, gedung tinggi, ke luar negeri, dan bekerja dengan bahasa asing',
  },
  emblem: '北京',
  lessons: [
    {
      id: 'hsk1-u19-l1',
      title: { en: 'Beijing', id: 'Beijing' },
      teaches: ['北京', '国', '国家', '外', '外国', '国外'],
      exercises: [
        {
          kind: K.NewWord,
          word: '北京',
          example: say(['李明', '是', '北京', '人', '。'], 'Li Ming is from Beijing.', 'Li Ming orang Beijing.'),
        },
        {
          kind: K.NewWord,
          word: '国',
          example: say(['中国', '是', '大', '国', '。'], 'China is a big country.', 'Tiongkok negara besar.'),
        },
        { kind: K.Listen, word: '北京', options: ['北京', '明天', '现在'] },
        {
          kind: K.NewWord,
          word: '国家',
          example: say(
            ['印度尼西亚', '是', '丽娜', '的', '国家', '。'],
            "Indonesia is Rina's country.",
            'Indonesia negara Rina.',
          ),
        },
        { kind: K.NewWord, word: '外' },
        {
          kind: K.NewWord,
          word: '外国',
          example: say(
            ['在', '雅加达', '，', '李明', '是', '外国', '人', '。'],
            'In Jakarta, Li Ming is a foreigner.',
            'Di Jakarta, Li Ming orang asing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '国外',
          example: say(
            ['丽娜', '想', '去', '国外', '工作', '。'],
            'Rina wants to work abroad.',
            'Rina ingin bekerja di luar negeri.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '外国 or 国外?', id: '外国 atau 国外?' },
            pattern: '外国 + person / thing · 去 / 在 + 国外',
            rule: {
              en: '外 means outside. 外国 (outside + country) is a foreign country and usually comes before a noun: 外国人, a foreigner. 国外 (country + outside) is the place outside your own country, "abroad", and comes after 去 or 在.',
              id: '外 berarti luar. 外国 (luar + negara) adalah negara asing dan biasanya diletakkan sebelum kata benda: 外国人, orang asing. 国外 (negara + luar) adalah tempat di luar negeri sendiri, dan diletakkan setelah 去 atau 在.',
            },
            examples: [
              say(['他', '是', '外国', '人', '。'], 'He is a foreigner.', 'Dia orang asing.'),
              say(['我', '想', '去', '国外', '工作', '。'], 'I want to work abroad.', 'Saya ingin bekerja di luar negeri.'),
              say(['她', '的', '朋友', '在', '国外', '。'], 'Her friend is abroad.', 'Temannya ada di luar negeri.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '想', '去', '国外', '工作', '。'],
            'Rina wants to work abroad.',
            'Rina ingin bekerja di luar negeri.',
          ),
          distractors: ['外国', '是'],
        },
        { kind: K.ChooseMeaning, word: '国家', options: ['国家', '学校', '饭店'] },
        { kind: K.ChooseHanzi, word: '外', options: ['外', '大', '小'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '想', '去', '国外', '吗', '？'],
            'Would you like to go abroad?',
            'Apakah kamu ingin ke luar negeri?',
          ),
          options: [
            say(['北京', '很', '大', '。'], 'Beijing is big.', 'Beijing besar.'),
            say(
              ['想', '，', '我', '想', '去', '中国', '。'],
              "Yes, I'd like to go to China.",
              'Ingin, saya ingin pergi ke Tiongkok.',
            ),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['李明', '的', '家', '在', '北京', '。'], "Li Ming's home is in Beijing.", 'Rumah Li Ming di Beijing.'),
          distractors: ['国', '是'],
        },
        { kind: K.Tone, word: '国', options: ['guō', 'guó', 'guǒ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '想', '去', '北京', '，', '北京', '很', '大', '。'],
            "I'd like to go to Beijing. Beijing is big.",
            'Saya ingin ke Beijing. Beijing besar.',
          ),
        },
        { kind: K.Write, word: '国', char: '国' },
        { kind: K.Match, words: ['北京', '国家', '外', '外国', '国外'] },
      ],
    },
    {
      id: 'hsk1-u19-l2',
      title: { en: 'East, west, south, north', id: 'Timur, barat, selatan, utara' },
      teaches: ['北边', '南边', '东边', '西边', '这边', '那边'],
      exercises: [
        {
          kind: K.NewWord,
          word: '北边',
          example: say(
            ['北京', '在', '中国', '的', '北边', '。'],
            'Beijing is in the north of China.',
            'Beijing ada di sebelah utara Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '南边',
          example: say(
            ['饭店', '在', '学校', '的', '南边', '。'],
            'The restaurant is south of the school.',
            'Restorannya di sebelah selatan sekolah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '西边',
          example: say(
            ['雅加达', '在', '印度尼西亚', '的', '西边', '。'],
            'Jakarta is in the west of Indonesia.',
            'Jakarta ada di sebelah barat Indonesia.',
          ),
        },
        {
          kind: K.NewWord,
          word: '东边',
          example: say(
            ['学校', '在', '饭店', '的', '东边', '。'],
            'The school is east of the restaurant.',
            'Sekolahnya di sebelah timur restoran.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Where is it? A 在 B 的 + direction', id: 'Di mana? A 在 B 的 + arah' },
            pattern: 'A + 在 + B + 的 + 东边 / 西边 / 南边 / 北边',
            rule: {
              en: 'Say the thing, then 在, then the place it is measured from, then 的 and the direction. Chinese says the big place first: 中国的北边 is "the north of China". Ask with 在哪儿？',
              id: 'Sebutkan bendanya, lalu 在, lalu tempat acuannya, lalu 的 dan arahnya. Bahasa Mandarin menyebut tempat yang besar dulu: 中国的北边 berarti "sebelah utara Tiongkok". Tanyakan dengan 在哪儿？',
            },
            examples: [
              say(
                ['北京', '在', '中国', '的', '北边', '。'],
                'Beijing is in the north of China.',
                'Beijing ada di sebelah utara Tiongkok.',
              ),
              say(
                ['饭店', '在', '学校', '的', '东边', '。'],
                'The restaurant is east of the school.',
                'Restorannya di sebelah timur sekolah.',
              ),
              say(['北京', '在', '哪儿', '？'], 'Where is Beijing?', 'Beijing di mana?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['北京', '在', '中国', '的', '北边', '。'],
            'Beijing is in the north of China.',
            'Beijing ada di sebelah utara Tiongkok.',
          ),
          distractors: ['南边', '是'],
        },
        { kind: K.ChooseMeaning, word: '东边', options: ['东边', '西边', '南边'] },
        {
          kind: K.NewWord,
          word: '这边',
          example: say(['李明', '，', '这边', '！'], 'Li Ming, over here!', 'Li Ming, sebelah sini!'),
        },
        {
          kind: K.NewWord,
          word: '那边',
          example: say(['饭店', '在', '那边', '。'], 'The restaurant is over there.', 'Restorannya di sebelah sana.'),
        },
        { kind: K.Listen, word: '西边', options: ['西边', '这边', '那边'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['饭店', '在', '哪儿', '？'], 'Where is the restaurant?', 'Restorannya di mana?'),
          options: [
            say(['我', '在', '饭店', '。'], "I'm at the restaurant.", 'Saya di restoran.'),
            say(['饭店', '很', '大', '。'], 'The restaurant is big.', 'Restorannya besar.'),
            say(['饭店', '在', '那边', '。'], "It's over there.", 'Restorannya di sebelah sana.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['学校', '在', '这边', '，', '饭店', '在', '那边', '。'],
            'The school is over here and the restaurant is over there.',
            'Sekolah di sebelah sini, restoran di sebelah sana.',
          ),
          distractors: ['的', '有'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['北京', '在', '中国', '的', '南边', '吗', '？'],
            'Is Beijing in the south of China?',
            'Apakah Beijing di sebelah selatan Tiongkok?',
          ),
          options: [
            say(['我', '想', '去', '北京', '。'], 'I want to go to Beijing.', 'Saya ingin ke Beijing.'),
            say(
              ['不', '是', '，', '北京', '在', '北边', '。'],
              'No, Beijing is in the north.',
              'Bukan, Beijing di sebelah utara.',
            ),
            say(['北京', '很', '大', '。'], 'Beijing is big.', 'Beijing besar.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '北边', options: ['bēibian', 'běibian', 'bèibian'] },
        {
          kind: K.Speak,
          sentence: say(
            ['饭店', '在', '学校', '的', '东边', '。'],
            'The restaurant is east of the school.',
            'Restorannya di sebelah timur sekolah.',
          ),
        },
        { kind: K.Write, word: '北边', char: '北' },
        { kind: K.Match, words: ['东边', '西边', '南边', '北边', '这边'] },
      ],
    },
    {
      id: 'hsk1-u19-l3',
      title: { en: 'Tall buildings', id: 'Gedung tinggi' },
      teaches: ['高', '楼', '山', '树', '楼上', '楼下'],
      exercises: [
        { kind: K.NewWord, word: '高', example: say(['李明', '很', '高', '。'], 'Li Ming is tall.', 'Li Ming tinggi.') },
        {
          kind: K.NewWord,
          word: '楼',
          example: say(['北京', '的', '楼', '很', '高', '。'], "Beijing's buildings are tall.", 'Gedung di Beijing tinggi.'),
        },
        { kind: K.Listen, word: '楼', options: ['楼', '六', '有'] },
        {
          kind: K.NewWord,
          word: '山',
          example: say(['北京', '有', '山', '。'], 'Beijing has mountains.', 'Beijing punya gunung.'),
        },
        { kind: K.NewWord, word: '树', example: say(['树', '很', '高', '。'], 'The tree is tall.', 'Pohonnya tinggi.') },
        { kind: K.ChooseHanzi, word: '山', options: ['山', '三', '水'] },
        {
          kind: K.Build,
          sentence: say(['北京', '的', '楼', '很', '高', '。'], "Beijing's buildings are tall.", 'Gedung di Beijing tinggi.'),
          distractors: ['是', '个'],
        },
        {
          kind: K.NewWord,
          word: '楼上',
          example: say(['李明', '住', '在', '楼上', '。'], 'Li Ming lives upstairs.', 'Li Ming tinggal di lantai atas.'),
        },
        {
          kind: K.NewWord,
          word: '楼下',
          example: say(['饭店', '在', '楼下', '。'], 'The restaurant is downstairs.', 'Restorannya di lantai bawah.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Upstairs and downstairs: 在楼上 / 在楼下', id: 'Lantai atas dan bawah: 在楼上 / 在楼下' },
            pattern: 'who / what + 在 / 住在 + 楼上 / 楼下',
            rule: {
              en: '楼上 and 楼下 are place words, so they go after 在 just like 学校 or 雅加达. No word for "the" or "on" is needed.',
              id: '楼上 dan 楼下 adalah kata tempat, jadi diletakkan setelah 在 seperti 学校 atau 雅加达. Tidak perlu kata tambahan.',
            },
            examples: [
              say(['李明', '住', '在', '楼上', '。'], 'Li Ming lives upstairs.', 'Li Ming tinggal di lantai atas.'),
              say(['饭店', '在', '楼下', '。'], 'The restaurant is downstairs.', 'Restorannya di lantai bawah.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '家', '住', '在', '楼上', '。'],
            'My family lives upstairs.',
            'Keluarga saya tinggal di lantai atas.',
          ),
          distractors: ['的', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '家', '在', '楼上', '吗', '？'], 'Is your home upstairs?', 'Apakah rumahmu di lantai atas?'),
          options: [
            say(
              ['不', '是', '，', '我', '家', '在', '楼下', '。'],
              'No, my home is downstairs.',
              'Bukan, rumah saya di lantai bawah.',
            ),
            say(
              ['我', '家', '有', '五', '口', '人', '。'],
              'There are five people in my family.',
              'Keluarga saya ada lima orang.',
            ),
            say(['树', '很', '高', '。'], 'The tree is tall.', 'Pohonnya tinggi.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['那', '个', '楼', '高', '吗', '？'], 'Is that building tall?', 'Apakah gedung itu tinggi?'),
          options: [
            say(['在', '那边', '。'], "It's over there.", 'Di sebelah sana.'),
            say(['我', '住', '在', '楼下', '。'], 'I live downstairs.', 'Saya tinggal di lantai bawah.'),
            say(['很', '高', '。'], 'Very tall.', 'Tinggi sekali.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '高', options: ['gāo', 'gáo', 'gǎo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['北京', '有', '山', '，', '也', '有', '很', '高', '的', '楼', '。'],
            'Beijing has mountains and very tall buildings too.',
            'Beijing punya gunung, juga gedung yang sangat tinggi.',
          ),
        },
        { kind: K.Write, word: '山', char: '山' },
        { kind: K.Match, words: ['高', '楼', '山', '树', '楼上'] },
      ],
    },
    {
      id: 'hsk1-u19-l4',
      title: { en: 'Work & the internet', id: 'Kerja & internet' },
      teaches: ['工人', '开会', '上网', '网上', '花', '网友'],
      exercises: [
        {
          kind: K.NewWord,
          word: '工人',
          example: say(
            ['他', '是', '工人', '，', '在', '北京', '工作', '。'],
            'He is a worker. He works in Beijing.',
            'Dia pekerja, bekerja di Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '开会',
          example: say(
            ['老师', '今天', '下午', '开会', '。'],
            'The teacher has a meeting this afternoon.',
            'Guru rapat sore ini.',
          ),
        },
        { kind: K.ChooseMeaning, word: '工人', options: ['工人', '医生', '老师'] },
        {
          kind: K.NewWord,
          word: '上网',
          example: say(['丽娜', '喜欢', '上网', '。'], 'Rina likes going online.', 'Rina suka berinternet.'),
        },
        {
          kind: K.NewWord,
          word: '网上',
          example: say(['丽娜', '在', '网上', '买', '水果', '。'], 'Rina buys fruit online.', 'Rina membeli buah di internet.'),
        },
        { kind: K.NewWord, word: '花', example: say(['妈妈', '喜欢', '花', '。'], 'Mum likes flowers.', 'Ibu suka bunga.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '上网 or 网上?', id: '上网 atau 网上?' },
            pattern: '上网 (action) · 在网上 + verb (place)',
            rule: {
              en: '上网 is an action: to go online. 网上 is a place: on the internet. Use it with 在, before what you do there: 在网上买花.',
              id: '上网 adalah kegiatan: berinternet. 网上 adalah tempat: di internet. Pakai dengan 在, sebelum kegiatannya: 在网上买花.',
            },
            examples: [
              say(['我', '喜欢', '上网', '。'], 'I like going online.', 'Saya suka berinternet.'),
              say(['我', '在', '网上', '买', '花', '。'], 'I buy flowers online.', 'Saya membeli bunga di internet.'),
              say(['你', '在', '网上', '做', '什么', '？'], 'What do you do online?', 'Kamu melakukan apa di internet?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['丽娜', '在', '网上', '买', '花', '。'], 'Rina buys flowers online.', 'Rina membeli bunga di internet.'),
          distractors: ['上网', '是'],
        },
        {
          kind: K.NewWord,
          word: '网友',
          example: say(
            ['我', '有', '一', '个', '中国', '网友', '。'],
            'I have an online friend from China.',
            'Saya punya satu teman dunia maya dari Tiongkok.',
          ),
        },
        { kind: K.Listen, word: '网友', options: ['网友', '朋友', '工人'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '在', '网上', '做', '什么', '？'], 'What do you do online?', 'Kamu melakukan apa di internet?'),
          options: [
            say(['我', '是', '网友', '。'], 'I am an online friend.', 'Saya teman dunia maya.'),
            say(['我', '在', '网上', '买', '水果', '。'], 'I buy fruit online.', 'Saya membeli buah di internet.'),
            say(['我', '在', '楼上', '。'], "I'm upstairs.", 'Saya di lantai atas.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '今天', '下午', '开会', '。'],
            'The teacher has a meeting this afternoon.',
            'Guru rapat sore ini.',
          ),
          distractors: ['几', '岁'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '喜欢', '上网', '吗', '？'], 'Do you like going online?', 'Apakah kamu suka berinternet?'),
          options: [
            say(
              ['喜欢', '，', '我', '有', '一', '个', '中国', '网友', '。'],
              'Yes, I have an online friend from China.',
              'Suka, saya punya satu teman dunia maya dari Tiongkok.',
            ),
            say(['我', '是', '工人', '。'], 'I am a worker.', 'Saya pekerja.'),
            say(['我', '在', '楼下', '。'], "I'm downstairs.", 'Saya di lantai bawah.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '花', options: ['huā', 'huá', 'huà'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '在', '网上', '认识', '一', '个', '中国', '朋友', '。'],
            'I got to know a Chinese friend online.',
            'Saya berkenalan dengan seorang teman Tiongkok di internet.',
          ),
        },
        { kind: K.Write, word: '花', char: '花' },
        { kind: K.Match, words: ['工人', '开会', '上网', '网友', '花'] },
      ],
    },
    {
      id: 'hsk1-u19-l5',
      title: { en: 'Famous & useful', id: 'Terkenal & berguna' },
      teaches: ['有名', '外语', '有用', '重要', '用'],
      exercises: [
        {
          kind: K.NewWord,
          word: '有名',
          example: say(['北京', '的', '菜', '很', '有名', '。'], "Beijing's food is famous.", 'Masakan Beijing terkenal.'),
        },
        {
          kind: K.NewWord,
          word: '外语',
          example: say(['丽娜', '喜欢', '外语', '。'], 'Rina likes foreign languages.', 'Rina suka bahasa asing.'),
        },
        {
          kind: K.NewWord,
          word: '有用',
          example: say(['外语', '很', '有用', '。'], 'Foreign languages are useful.', 'Bahasa asing berguna.'),
        },
        {
          kind: K.NewWord,
          word: '重要',
          example: say(['工作', '很', '重要', '。'], 'Work is important.', 'Pekerjaan itu penting.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Describing: 很有名, 有名的…', id: 'Menjelaskan: 很有名, 有名的…' },
            pattern: 'thing + 很 + 有名 / 重要 / 有用 · 有名的 + noun',
            rule: {
              en: '有名, 重要 and 有用 work like 大 or 高: put them after the thing with 很, and use 不 or 吗 as usual. To put one before a noun, add 的: 有名的饭店, a famous restaurant.',
              id: '有名, 重要, dan 有用 dipakai seperti 大 atau 高: letakkan setelah bendanya dengan 很, dan pakai 不 atau 吗 seperti biasa. Untuk meletakkannya sebelum kata benda, tambahkan 的: 有名的饭店, restoran terkenal.',
            },
            examples: [
              say(['北京', '的', '菜', '很', '有名', '。'], "Beijing's food is famous.", 'Masakan Beijing terkenal.'),
              say(['外语', '很', '重要', '。'], 'Foreign languages are important.', 'Bahasa asing penting.'),
              say(
                ['这', '是', '一', '个', '有名', '的', '饭店', '。'],
                'This is a famous restaurant.',
                'Ini restoran yang terkenal.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '是', '一', '个', '有名', '的', '饭店', '。'],
            'This is a famous restaurant.',
            'Ini restoran yang terkenal.',
          ),
          distractors: ['杯', '国'],
        },
        { kind: K.ChooseMeaning, word: '有用', options: ['有用', '有名', '重要'] },
        {
          kind: K.NewWord,
          word: '用',
          example: say(['用', '外语', '开会'], 'hold a meeting in a foreign language', 'rapat dengan bahasa asing'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '用 + thing + action', id: '用 + benda + kegiatan' },
            pattern: 'who + 用 + tool / language + verb',
            rule: {
              en: '用 means "use". Put 用 and the thing you use before the main action: 用外语开会 is "hold a meeting in a foreign language". English often says "with" or "in" here.',
              id: '用 berarti "memakai". Letakkan 用 dan benda yang dipakai sebelum kegiatan utama: 用外语开会 berarti "rapat dengan bahasa asing".',
            },
            examples: [
              say(
                ['他', '用', '外语', '开会', '。'],
                'He holds meetings in a foreign language.',
                'Dia rapat dengan bahasa asing.',
              ),
              say(
                ['我', '用', '外语', '上网', '。'],
                'I use a foreign language online.',
                'Saya berinternet dengan bahasa asing.',
              ),
              say(
                ['丽娜', '想', '用', '外语', '工作', '。'],
                'Rina wants to work in a foreign language.',
                'Rina ingin bekerja dengan bahasa asing.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '想', '用', '外语', '工作', '。'],
            'Rina wants to work in a foreign language.',
            'Rina ingin bekerja dengan bahasa asing.',
          ),
          distractors: ['有用', '是'],
        },
        { kind: K.Listen, word: '重要', options: ['重要', '中国', '工作'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['外语', '有用', '吗', '？'], 'Are foreign languages useful?', 'Apakah bahasa asing berguna?'),
          options: [
            say(['我', '在', '国外', '。'], "I'm abroad.", 'Saya di luar negeri.'),
            say(['北京', '很', '有名', '。'], 'Beijing is famous.', 'Beijing terkenal.'),
            say(
              ['很', '有用', '，', '我', '想', '用', '外语', '工作', '。'],
              'Very useful. I want to work in a foreign language.',
              'Sangat berguna, saya ingin bekerja dengan bahasa asing.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['外语', '重要', '吗', '？'], 'Are foreign languages important?', 'Apakah bahasa asing penting?'),
          options: [
            say(['很', '重要', '。'], 'Very important.', 'Sangat penting.'),
            say(['在', '那边', '。'], "It's over there.", 'Di sebelah sana.'),
            say(['我', '是', '工人', '。'], 'I am a worker.', 'Saya pekerja.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '用', options: ['yōng', 'yóng', 'yòng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['外语', '很', '有用', '，', '也', '很', '重要', '。'],
            'Foreign languages are useful and important too.',
            'Bahasa asing berguna, juga penting.',
          ),
        },
        { kind: K.Write, word: '用', char: '用' },
        { kind: K.Match, words: ['有名', '重要', '有用', '用', '外语'] },
      ],
    },
    {
      id: 'hsk1-u19-review',
      title: { en: 'City review', id: 'Ulasan kota' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '北边', options: ['北边', '这边', '那边'] },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '的', '家', '在', '北京', '，', '北京', '很', '有名', '。'],
            "Li Ming's home is in Beijing. Beijing is famous.",
            'Rumah Li Ming di Beijing. Beijing terkenal.',
          ),
          distractors: ['国', '个'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '在', '网上', '认识', '外国', '朋友', '吗', '？'],
            'Do you know any foreign friends online?',
            'Apakah kamu kenal teman asing di internet?',
          ),
          options: [
            say(['我', '住', '在', '楼下', '。'], 'I live downstairs.', 'Saya tinggal di lantai bawah.'),
            say(
              ['认识', '，', '我', '有', '一', '个', '中国', '网友', '。'],
              'Yes, I have an online friend from China.',
              'Kenal, saya punya satu teman dunia maya dari Tiongkok.',
            ),
            say(['学校', '在', '东边', '。'], 'The school is to the east.', 'Sekolahnya di sebelah timur.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseHanzi, word: '树', options: ['树', '花', '山'] },
        {
          kind: K.Build,
          sentence: say(
            ['饭店', '在', '楼下', '，', '学校', '在', '那边', '。'],
            'The restaurant is downstairs and the school is over there.',
            'Restoran di lantai bawah, sekolah di sebelah sana.',
          ),
          distractors: ['的', '有'],
        },
        { kind: K.Tone, word: '楼', options: ['lōu', 'lóu', 'lòu'] },
        { kind: K.ChooseMeaning, word: '国外', options: ['国外', '外国', '国家'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['雅加达', '在', '印度尼西亚', '的', '东边', '吗', '？'],
            'Is Jakarta in the east of Indonesia?',
            'Apakah Jakarta di sebelah timur Indonesia?',
          ),
          options: [
            say(
              ['不', '是', '，', '雅加达', '在', '西边', '。'],
              'No, Jakarta is in the west.',
              'Bukan, Jakarta di sebelah barat.',
            ),
            say(['雅加达', '很', '大', '。'], 'Jakarta is big.', 'Jakarta besar.'),
            say(['我', '住', '在', '雅加达', '。'], 'I live in Jakarta.', 'Saya tinggal di Jakarta.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '想', '用', '外语', '上网', '。'],
            'I want to go online in a foreign language.',
            'Saya ingin berinternet dengan bahasa asing.',
          ),
          distractors: ['网上', '是'],
        },
        { kind: K.Listen, word: '树', options: ['树', '水', '是'] },
        {
          kind: K.Speak,
          sentence: say(
            ['北京', '在', '中国', '的', '北边', '，', '北京', '的', '楼', '很', '高', '。'],
            "Beijing is in the north of China. Beijing's buildings are tall.",
            'Beijing ada di sebelah utara Tiongkok. Gedung di Beijing tinggi.',
          ),
        },
        { kind: K.Write, word: '高', char: '高' },
        { kind: K.Match, words: ['开会', '楼下', '树', '西边', '国家'] },
      ],
    },
  ],
};
