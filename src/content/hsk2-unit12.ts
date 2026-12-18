import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT12 teaches the city and dreams with 2025 level-1 words and this
 * unit's level-2 words only. Grammar: 〔二级 78〕这么/那么/这样/那样,
 * 〔二级 135〕是……的, 〔二级 133〕A 有/没有 B 这么/那么 + adjective.
 * Story: Li Ming tells Rina about Beijing; Rina hopes to study abroad. All text is original.
 */
export const HSK2_UNIT12: Unit = {
  id: 'hsk2-u12',
  level: 2,
  title: { en: 'City & dreams', id: 'Kota & impian' },
  scene: {
    en: 'Li Ming talks about Beijing, and Rina says where she hopes to study',
    id: 'Li Ming bercerita tentang Beijing, dan Rina bilang ke mana ia ingin belajar',
  },
  goal: {
    en: 'I can talk about a big city and say where I hope to study.',
    id: 'Saya bisa bercerita tentang kota besar dan menyebutkan di mana saya ingin belajar.',
  },
  emblem: '希望',
  lessons: [
    {
      id: 'hsk2-u12-l1',
      title: { en: 'Beijing is so big!', id: 'Beijing besar sekali!' },
      teaches: ['楼', '花', '这么', '那么'],
      exercises: [
        {
          kind: K.NewWord,
          word: '楼',
          example: say(['北京', '有', '很', '多', '楼', '。'], 'Beijing has lots of buildings.', 'Di Beijing ada banyak gedung.'),
        },
        { kind: K.Listen, word: '楼', options: ['楼', '六', '来'] },
        {
          kind: K.NewWord,
          word: '花',
          example: say(
            ['我', '家', '有', '很', '多', '花', '。'],
            'There are lots of flowers at my home.',
            'Di rumah saya ada banyak bunga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '这么',
          example: say(['今天', '这么', '冷', '！'], 'It is so cold today!', 'Hari ini dingin sekali!'),
        },
        {
          kind: K.NewWord,
          word: '那么',
          example: say(['北京', '那么', '大', '吗', '？'], 'Is Beijing that big?', 'Apakah Beijing sebesar itu?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 78〕 这么 / 那么 + adjective', id: '〔二级 78〕 这么 / 那么 + kata sifat' },
            pattern: '这么 / 那么 + adjective',
            rule: {
              en: '这么 and 那么 before an adjective mean "so" or "this/that much". Use 这么 for what is here or happening now, and 那么 for what is over there or far away: 这么冷 "so cold (here)", 那么大 "that big (there)".',
              id: '这么 dan 那么 sebelum kata sifat berarti "sangat" atau "se-… ini/itu". Pakai 这么 untuk hal yang dekat atau sedang terjadi, dan 那么 untuk hal yang jauh: 这么冷 "dingin sekali (di sini)", 那么大 "sebesar itu (di sana)".',
            },
            examples: [
              say(['北京', '的', '楼', '这么', '多', '！'], 'Beijing has so many buildings!', 'Gedung di Beijing banyak sekali!'),
              say(['雅加达', '那么', '热', '吗', '？'], 'Is Jakarta that hot?', 'Apakah Jakarta sepanas itu?'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '这么', options: ['这么', '那么', '怎么'] },
        {
          kind: K.Build,
          sentence: say(
            ['北京', '的', '花', '这么', '漂亮', '！'],
            'The flowers in Beijing are so pretty!',
            'Bunga di Beijing cantik sekali!',
          ),
          distractors: ['那里', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['北京', '的', '楼', '多', '不', '多', '？'],
            'Are there many buildings in Beijing?',
            'Apakah gedung di Beijing banyak?',
          ),
          options: [
            say(['我', '喜欢', '花', '。'], 'I like flowers.', 'Saya suka bunga.'),
            say(
              ['很', '多', '，', '北京', '有', '很', '多', '楼', '。'],
              'Yes, Beijing has lots of buildings.',
              'Banyak, Beijing punya banyak gedung.',
            ),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '楼', options: ['lōu', 'lóu', 'lòu'] },
        {
          kind: K.Speak,
          sentence: say(
            ['北京', '有', '很', '多', '楼', '。'],
            'Beijing has lots of buildings.',
            'Di Beijing ada banyak gedung.',
          ),
        },
        { kind: K.Write, word: '楼', char: '楼' },
        { kind: K.Match, words: ['北京', '楼', '花', '这么', '那么'] },
      ],
    },
    {
      id: 'hsk2-u12-l2',
      title: { en: 'Online', id: 'Di internet' },
      teaches: ['上网', '网上', '外国', '这样', '那样'],
      exercises: [
        {
          kind: K.NewWord,
          word: '上网',
          example: say(['我', '晚上', '上网', '。'], 'I go online in the evening.', 'Saya online malam hari.'),
        },
        {
          kind: K.NewWord,
          word: '网上',
          example: say(['我', '在', '网上', '看', '电影', '。'], 'I watch films online.', 'Saya menonton film di internet.'),
        },
        { kind: K.ChooseMeaning, word: '网上', options: ['网上', '上网', '晚上'] },
        {
          kind: K.NewWord,
          word: '外国',
          example: say(
            ['雅加达', '有', '很', '多', '外国', '人', '。'],
            'There are many foreigners in Jakarta.',
            'Di Jakarta ada banyak orang asing.',
          ),
        },
        { kind: K.Listen, word: '外国', options: ['外国', '中国', '外边'] },
        {
          kind: K.NewWord,
          word: '这样',
          example: say(['这个', '字', '这样', '读', '。'], 'This character is read like this.', 'Karakter ini dibaca begini.'),
        },
        {
          kind: K.NewWord,
          word: '那样',
          example: say(
            ['我', '想', '要', '那样', '的', '手机', '。'],
            'I want a phone like that.',
            'Saya mau ponsel seperti itu.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 78〕 这样 / 那样', id: '〔二级 78〕 这样 / 那样' },
            pattern: '这样 / 那样 + verb；这样 / 那样 + 的 + noun',
            rule: {
              en: 'Before a verb, 这样 / 那样 say how to do it: 这样写 "write it like this". Before 的 and a noun, they say what kind: 那样的衣服 "clothes like that". 这样 is for what is near or being shown now; 那样 for what is over there.',
              id: 'Sebelum kata kerja, 这样 / 那样 menyatakan caranya: 这样写 "tulis begini". Sebelum 的 dan kata benda, menyatakan jenisnya: 那样的衣服 "baju seperti itu". 这样 untuk yang dekat atau sedang ditunjukkan; 那样 untuk yang jauh.',
            },
            examples: [
              say(['这个', '字', '这样', '写', '。'], 'This character is written like this.', 'Karakter ini ditulis begini.'),
              say(
                ['我', '也', '想', '买', '那样', '的', '衣服', '。'],
                'I want to buy clothes like that too.',
                'Saya juga mau membeli baju seperti itu.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '在', '网上', '看', '外国', '电影', '。'],
            'I watch foreign films online.',
            'Saya menonton film asing di internet.',
          ),
          distractors: ['上网', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '在', '网上', '看', '什么', '？'], 'What do you watch online?', 'Kamu menonton apa di internet?'),
          options: [
            say(['我', '叫', '丽娜', '。'], 'My name is Rina.', 'Nama saya Rina.'),
            say(['我', '是', '外国', '人', '。'], 'I am a foreigner.', 'Saya orang asing.'),
            say(
              ['我', '在', '网上', '看', '中国', '电影', '。'],
              'I watch Chinese films online.',
              'Saya menonton film Tiongkok di internet.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '上网', options: ['shàngwǎng', 'shàngwáng', 'shāngwǎng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这个', '字', '这样', '写', '。'],
            'This character is written like this.',
            'Karakter ini ditulis begini.',
          ),
        },
        { kind: K.Write, word: '上网', char: '网' },
        { kind: K.Match, words: ['上网', '网上', '外国', '这样', '那样'] },
      ],
    },
    {
      id: 'hsk2-u12-l3',
      title: { en: 'By plane', id: 'Naik pesawat' },
      teaches: ['飞', '机票', '酒店', '动'],
      exercises: [
        {
          kind: K.NewWord,
          word: '飞',
          example: say(
            ['飞机', '飞', '到', '北京', '了', '。'],
            'The plane has flown to Beijing.',
            'Pesawatnya sudah terbang sampai Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '机票',
          example: say(['我', '买', '了', '机票', '。'], 'I bought a plane ticket.', 'Saya sudah membeli tiket pesawat.'),
        },
        { kind: K.ChooseMeaning, word: '机票', options: ['机票', '飞机', '火车'] },
        {
          kind: K.NewWord,
          word: '酒店',
          example: say(['我们', '住', '在', '酒店', '。'], 'We are staying at a hotel.', 'Kami menginap di hotel.'),
        },
        { kind: K.Listen, word: '酒店', options: ['酒店', '饭店', '商店'] },
        {
          kind: K.NewWord,
          word: '动',
          example: say(['飞机', '动', '了', '！'], 'The plane is moving!', 'Pesawatnya bergerak!'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 135〕 是……的: when, where, how', id: '〔二级 135〕 是……的: kapan, di mana, bagaimana' },
            pattern: '是 + time / place / way + verb + 的',
            rule: {
              en: 'When something has already happened and you want to stress when, where or how it happened, put 是 before that part and 的 after the verb: 我是坐飞机来的 "I came by plane". In the negative, say 不是……的.',
              id: 'Jika sesuatu sudah terjadi dan kamu ingin menekankan kapan, di mana, atau bagaimana terjadinya, letakkan 是 sebelum bagian itu dan 的 setelah kata kerja: 我是坐飞机来的 "Saya datang naik pesawat". Bentuk negatifnya 不是……的.',
            },
            examples: [
              say(['我', '是', '坐', '飞机', '来', '的', '。'], 'I came by plane.', 'Saya datang naik pesawat.'),
              say(
                ['李明', '是', '去年', '来', '雅加达', '的', '。'],
                'Li Ming came to Jakarta last year.',
                'Li Ming datang ke Jakarta tahun lalu.',
              ),
              say(
                ['机票', '是', '在', '网上', '买', '的', '。'],
                'The ticket was bought online.',
                'Tiketnya dibeli di internet.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['你', '是', '怎么', '来', '的', '？'], 'How did you get here?', 'Kamu datang naik apa?'),
          distractors: ['吗', '了'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['机票', '花', '了', '多少', '钱', '？'],
            'How much did the plane ticket cost?',
            'Tiket pesawatnya habis berapa uang?',
          ),
          distractors: ['吗', '的'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '是', '怎么', '去', '北京', '的', '？'],
            'How did you go to Beijing?',
            'Kamu pergi ke Beijing naik apa?',
          ),
          options: [
            say(['我', '是', '坐', '飞机', '去', '的', '。'], 'I went by plane.', 'Saya pergi naik pesawat.'),
            say(['北京', '很', '冷', '。'], 'Beijing is cold.', 'Beijing dingin.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '飞', options: ['fēi', 'féi', 'fèi'] },
        {
          kind: K.Speak,
          sentence: say(['我', '是', '坐', '飞机', '来', '的', '。'], 'I came by plane.', 'Saya datang naik pesawat.'),
        },
        { kind: K.Write, word: '飞', char: '飞' },
        { kind: K.Match, words: ['飞', '机票', '酒店', '动', '花'] },
      ],
    },
    {
      id: 'hsk2-u12-l4',
      title: { en: "Rina's hope", id: 'Harapan Rina' },
      teaches: ['希望', '出国'],
      exercises: [
        {
          kind: K.NewWord,
          word: '希望',
          example: say(
            ['我', '希望', '明年', '去', '中国', '。'],
            'I hope to go to China next year.',
            'Saya berharap tahun depan pergi ke Tiongkok.',
          ),
        },
        { kind: K.ChooseMeaning, word: '希望', options: ['希望', '喜欢', '知道'] },
        {
          kind: K.NewWord,
          word: '出国',
          example: say(
            ['丽娜', '想', '出国', '学习', '汉语', '。'],
            'Rina wants to go abroad to study Chinese.',
            'Rina ingin ke luar negeri untuk belajar bahasa Mandarin.',
          ),
        },
        { kind: K.Listen, word: '出国', options: ['出国', '中国', '出租车'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔二级 133〕 A 有 / 没有 B 这么 / 那么 + adjective',
              id: '〔二级 133〕 A 有 / 没有 B 这么 / 那么 + kata sifat',
            },
            pattern: 'A + 有 / 没有 + B + (这么 / 那么) + adjective',
            rule: {
              en: 'To say A is (not) as … as B, put 有 or 没有 before B, then the adjective: 雅加达没有北京那么冷 "Jakarta is not as cold as Beijing". Add 这么 / 那么 before the adjective to compare with something near or far. Ask with 吗: 北京有雅加达这么热吗？',
              id: 'Untuk mengatakan A (tidak) se-… B, letakkan 有 atau 没有 sebelum B, lalu kata sifat: 雅加达没有北京那么冷 "Jakarta tidak sedingin Beijing". Tambahkan 这么 / 那么 sebelum kata sifat untuk membandingkan dengan yang dekat atau jauh. Bertanya dengan 吗: 北京有雅加达这么热吗？',
            },
            examples: [
              say(
                ['雅加达', '没有', '北京', '那么', '冷', '。'],
                'Jakarta is not as cold as Beijing.',
                'Jakarta tidak sedingin Beijing.',
              ),
              say(
                ['北京', '有', '雅加达', '这么', '热', '吗', '？'],
                'Is Beijing as hot as Jakarta?',
                'Apakah Beijing sepanas Jakarta?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['北京', '没有', '雅加达', '那么', '热', '。'],
            'Beijing is not as hot as Jakarta.',
            'Beijing tidak sepanas Jakarta.',
          ),
          distractors: ['很', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '希望', '去', '哪儿', '学习', '？'],
            'Where do you hope to study?',
            'Kamu berharap belajar di mana?',
          ),
          options: [
            say(['我', '坐', '飞机', '。'], 'I take the plane.', 'Saya naik pesawat.'),
            say(['北京', '的', '楼', '很', '多', '。'], 'Beijing has many buildings.', 'Gedung di Beijing banyak.'),
            say(
              ['我', '希望', '去', '北京', '学习', '汉语', '。'],
              'I hope to study Chinese in Beijing.',
              'Saya berharap belajar bahasa Mandarin di Beijing.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '希望', options: ['xīwàng', 'xíwàng', 'xīwáng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '希望', '明年', '出国', '学习', '。'],
            'I hope to study abroad next year.',
            'Saya berharap tahun depan belajar di luar negeri.',
          ),
        },
        { kind: K.Write, word: '希望', char: '希' },
        { kind: K.Match, words: ['希望', '出国', '外国', '北京', '飞'] },
      ],
    },
    {
      id: 'hsk2-u12-review',
      title: { en: 'Review: city & dreams', id: 'Ulasan: kota & impian' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '楼', options: ['楼', '花', '飞'] },
        { kind: K.Listen, word: '网上', options: ['网上', '晚上', '上网'] },
        { kind: K.ChooseMeaning, word: '酒店', options: ['酒店', '机票', '外国'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '是', '在', '网上', '买', '的', '机票', '。'],
            'I bought the plane ticket online.',
            'Saya membeli tiket pesawat di internet.',
          ),
          distractors: ['了', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['北京', '有', '雅加达', '这么', '热', '吗', '？'],
            'Is Beijing as hot as Jakarta?',
            'Apakah Beijing sepanas Jakarta?',
          ),
          options: [
            say(['我', '希望', '出国', '。'], 'I hope to go abroad.', 'Saya berharap ke luar negeri.'),
            say(
              ['没有', '，', '北京', '没有', '雅加达', '这么', '热', '。'],
              'No, Beijing is not as hot as Jakarta.',
              'Tidak, Beijing tidak sepanas Jakarta.',
            ),
            say(['我', '是', '坐', '飞机', '来', '的', '。'], 'I came by plane.', 'Saya datang naik pesawat.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['这个', '字', '怎么', '写', '？'], 'How do you write this character?', 'Bagaimana menulis karakter ini?'),
          options: [
            say(['这样', '写', '。'], 'Like this.', 'Begini.'),
            say(['那么', '多', '。'], 'That many.', 'Sebanyak itu.'),
            say(['在', '酒店', '。'], 'At the hotel.', 'Di hotel.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '外国', options: ['wāiguó', 'wàiguó', 'wàiguǒ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['北京', '的', '花', '那么', '漂亮', '！'],
            'The flowers in Beijing are so pretty!',
            'Bunga di Beijing cantik sekali!',
          ),
        },
        { kind: K.Write, word: '酒店', char: '酒' },
        { kind: K.Match, words: ['这么', '那么', '这样', '那样', '动'] },
      ],
    },
  ],
};
