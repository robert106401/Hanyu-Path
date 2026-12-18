import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT3 teaches getting around town: near and far, the metro, buses and
 * taxis, asking and giving directions, and saying how long a trip took.
 * Story: Rina takes Li Ming across Jakarta to the airport, because Li Ming's
 * mum is flying in. Only HSK 1–2 words and grammar points 1–148 are used.
 * All text is original.
 */
export const HSK2_UNIT3: Unit = {
  id: 'hsk2-u3',
  level: 2,
  title: { en: 'Getting around', id: 'Bepergian' },
  scene: {
    en: 'Take the metro and the bus, ask the way and say how long the trip takes',
    id: 'Naik MRT dan bus, bertanya arah, dan menyebut lama perjalanan',
  },
  goal: {
    en: 'I can take the metro or a bus, ask the way and say how long the trip takes.',
    id: 'Saya bisa naik MRT atau bus, bertanya arah, dan menyebutkan berapa lama perjalanannya.',
  },
  emblem: '地铁',
  lessons: [
    {
      id: 'hsk2-u3-l1',
      title: { en: 'Near or far?', id: 'Dekat atau jauh?' },
      teaches: ['出门', '走', '走路', '远', '近', '离'],
      exercises: [
        {
          kind: K.NewWord,
          word: '出门',
          example: say(['丽娜', '八', '点', '出门', '。'], 'Rina leaves home at eight.', 'Rina keluar rumah jam delapan.'),
        },
        { kind: K.NewWord, word: '走', example: say(['我们', '走', '吧', '！'], "Let's go!", 'Ayo pergi!') },
        {
          kind: K.NewWord,
          word: '走路',
          example: say(['丽娜', '喜欢', '走路', '。'], 'Rina likes walking.', 'Rina suka berjalan kaki.'),
        },
        { kind: K.Listen, word: '走', options: ['走', '坐', '有'] },
        { kind: K.NewWord, word: '远', example: say(['学校', '很', '远', '。'], 'The school is far.', 'Sekolahnya jauh.') },
        { kind: K.NewWord, word: '近', example: say(['商店', '很', '近', '。'], 'The shop is near.', 'Tokonya dekat.') },
        { kind: K.ChooseMeaning, word: '近', options: ['近', '远', '大'] },
        {
          kind: K.NewWord,
          word: '离',
          example: say(
            ['学校', '离', '丽娜', '家', '很', '近', '。'],
            "The school is close to Rina's home.",
            'Sekolah dekat dari rumah Rina.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 33〕A 离 B: how far apart', id: '〔一级 33〕A 离 B: seberapa jauh' },
            pattern: 'A + 离 + B + 很远 / 很近',
            rule: {
              en: 'To say how far one place is from another, put 离 between the two places, then 远 (far) or 近 (near). 离 always comes before the second place.',
              id: 'Untuk menyebut jarak antara dua tempat, letakkan 离 di antara keduanya, lalu 远 (jauh) atau 近 (dekat). 离 selalu sebelum tempat kedua.',
            },
            examples: [
              say(['我', '家', '离', '学校', '很', '远', '。'], 'My home is far from school.', 'Rumah saya jauh dari sekolah.'),
              say(
                ['饭店', '离', '商店', '很', '近', '。'],
                'The restaurant is close to the shop.',
                'Restoran itu dekat dari toko.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '家', '离', '学校', '很', '近', '。'],
            'My home is close to school.',
            'Rumah saya dekat dari sekolah.',
          ),
          distractors: ['远', '在'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '家', '离', '学校', '远', '吗', '？'],
            'Is your home far from school?',
            'Apakah rumahmu jauh dari sekolah?',
          ),
          options: [
            say(['不', '远', '，', '我', '走路', '去', '。'], 'Not far, I walk there.', 'Tidak jauh, saya jalan kaki ke sana.'),
            say(
              ['我', '家', '有', '五', '口', '人', '。'],
              'There are five people in my family.',
              'Keluarga saya ada lima orang.',
            ),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '远', options: ['yuān', 'yuán', 'yuǎn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '家', '离', '学校', '不', '远', '。'],
            'My home is not far from school.',
            'Rumah saya tidak jauh dari sekolah.',
          ),
        },
        { kind: K.Write, word: '走', char: '走' },
        { kind: K.Match, words: ['出门', '走', '走路', '远', '近'] },
      ],
    },
    {
      id: 'hsk2-u3-l2',
      title: { en: 'Metro, bus or taxi', id: 'MRT, bus, atau taksi' },
      teaches: ['地铁', '公交车', '车站', '站', '打车'],
      exercises: [
        { kind: K.NewWord, word: '地铁', example: say(['我', '坐', '地铁', '。'], 'I take the metro.', 'Saya naik MRT.') },
        {
          kind: K.NewWord,
          word: '公交车',
          example: say(['公交车', '来', '了', '！'], 'The bus is here!', 'Busnya datang!'),
        },
        { kind: K.Listen, word: '地铁', options: ['地铁', '弟弟', '电视'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 106〕How you go, then where', id: '〔二级 106〕Naik apa, lalu ke mana' },
            pattern: '坐 + vehicle + 去 + place',
            rule: {
              en: 'Chinese puts two actions in the order they happen. First say how you travel (坐地铁), then where you go (去学校). No extra word like "by" is needed.',
              id: 'Bahasa Mandarin menaruh dua kegiatan sesuai urutannya. Sebutkan dulu naik apa (坐地铁), lalu ke mana (去学校). Tidak perlu kata "dengan".',
            },
            examples: [
              say(['我', '坐', '地铁', '去', '学校', '。'], 'I take the metro to school.', 'Saya naik MRT ke sekolah.'),
              say(
                ['妈妈', '坐', '公交车', '去', '医院', '。'],
                'Mum takes the bus to the hospital.',
                'Ibu naik bus ke rumah sakit.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '坐', '公交车', '去', '学校', '。'],
            'Rina takes the bus to school.',
            'Rina naik bus ke sekolah.',
          ),
          distractors: ['在', '走'],
        },
        {
          kind: K.NewWord,
          word: '车站',
          example: say(['车站', '在', '哪儿', '？'], 'Where is the station?', 'Stasiunnya di mana?'),
        },
        {
          kind: K.NewWord,
          word: '站',
          example: say(['地铁', '站', '很', '近', '。'], 'The metro station is near.', 'Stasiun MRT dekat.'),
        },
        { kind: K.ChooseHanzi, word: '站', options: ['站', '近', '远'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '是', '地铁', '站', '吗', '？'], 'Is this the metro station?', 'Apakah ini stasiun MRT?'),
          options: [
            say(['不', '是', '，', '这', '是', '公交车', '站', '。'], 'No, this is the bus stop.', 'Bukan, ini halte bus.'),
            say(['我', '坐', '地铁', '。'], 'I take the metro.', 'Saya naik MRT.'),
            say(['地铁', '很', '大', '。'], 'The metro is big.', 'MRT-nya besar.'),
          ],
          answer: 0,
        },
        {
          kind: K.NewWord,
          word: '打车',
          example: say(['我们', '打车', '去', '吧', '。'], "Let's take a taxi.", 'Ayo kita naik taksi.'),
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '怎么', '去', '学校', '？'], 'How do you get to school?', 'Kamu ke sekolah naik apa?'),
          options: [
            say(['学校', '很', '大', '。'], 'The school is big.', 'Sekolahnya besar.'),
            say(['我', '坐', '地铁', '去', '。'], 'I take the metro.', 'Saya naik MRT.'),
            say(['我', '喜欢', '学校', '。'], 'I like school.', 'Saya suka sekolah.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '站', options: ['zhān', 'zhǎn', 'zhàn'] },
        { kind: K.Speak, sentence: say(['我们', '打车', '去', '吧', '。'], "Let's take a taxi.", 'Ayo kita naik taksi.') },
        { kind: K.Write, word: '打车', char: '打' },
        { kind: K.Match, words: ['地铁', '公交车', '车站', '站', '打车'] },
      ],
    },
    {
      id: 'hsk2-u3-l3',
      title: { en: 'Asking the way', id: 'Bertanya arah' },
      teaches: ['路', '往', '从'],
      exercises: [
        {
          kind: K.NewWord,
          word: '路',
          example: say(['李明', '不', '知道', '路', '。'], "Li Ming doesn't know the way.", 'Li Ming tidak tahu jalannya.'),
        },
        { kind: K.Listen, word: '路', options: ['路', '六', '去'] },
        { kind: K.NewWord, word: '往', example: say(['往', '前', '走', '。'], 'Go straight ahead.', 'Jalan lurus ke depan.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 92〕往 + direction + 走', id: '〔二级 92〕往 + arah + 走' },
            pattern: '往 + 前 / 后 / 这边 / 那边 + 走',
            rule: {
              en: '往 means "towards". Put the direction right after 往, then the verb. This is how people give directions in the street.',
              id: '往 berarti "ke arah". Letakkan arahnya tepat setelah 往, lalu kata kerjanya. Begini cara orang memberi petunjuk arah di jalan.',
            },
            examples: [
              say(['往', '前', '走', '。'], 'Go straight ahead.', 'Jalan lurus ke depan.'),
              say(['车站', '往', '那边', '走', '。'], 'For the station, go that way.', 'Ke stasiun, jalan ke arah sana.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['请问', '，', '车站', '往', '这边', '走', '吗', '？'],
            'Excuse me, is the station this way?',
            'Permisi, apakah stasiunnya ke arah sini?',
          ),
          distractors: ['从', '离'],
        },
        {
          kind: K.NewWord,
          word: '从',
          example: say(['李明', '从', '中国', '来', '。'], 'Li Ming comes from China.', 'Li Ming datang dari Tiongkok.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔二级 91、93〕从: from a place or time, or by a route',
              id: '〔二级 91、93〕从: dari tempat atau waktu, atau lewat jalan',
            },
            pattern: '从 + place / time (+ 到 …) · 从 + route + 走',
            rule: {
              en: '从 marks where or when something starts; 到 can mark the end. 从这边走 means "go by this side".',
              id: '从 menandai tempat atau waktu mulai; 到 bisa menandai akhirnya. 从这边走 berarti "lewat sebelah sini".',
            },
            examples: [
              say(['我', '从', '雅加达', '来', '。'], 'I come from Jakarta.', 'Saya datang dari Jakarta.'),
              say(
                ['我们', '从', '八', '点', '到', '十', '二', '点', '上课', '。'],
                'We have class from eight to twelve.',
                'Kami belajar dari jam delapan sampai jam dua belas.',
              ),
              say(['从', '这边', '走', '，', '很', '近', '。'], "Go this way, it's close.", 'Lewat sini, dekat.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '往', options: ['往', '从', '离'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['请问', '，', '地铁', '站', '怎么', '走', '？'],
            'Excuse me, how do I get to the metro station?',
            'Permisi, ke stasiun MRT lewat mana?',
          ),
          options: [
            say(['我', '坐', '地铁', '。'], 'I take the metro.', 'Saya naik MRT.'),
            say(['地铁', '很', '好', '。'], 'The metro is good.', 'MRT-nya bagus.'),
            say(['往', '前', '走', '，', '很', '近', '。'], "Go straight ahead, it's close.", 'Jalan lurus ke depan, dekat.'),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '从', '哪儿', '来', '？'], 'Where are you coming from?', 'Kamu datang dari mana?'),
          options: [
            say(['我', '从', '学校', '来', '。'], "I'm coming from school.", 'Saya datang dari sekolah.'),
            say(['我', '去', '学校', '。'], "I'm going to school.", 'Saya pergi ke sekolah.'),
            say(['学校', '很', '近', '。'], 'The school is near.', 'Sekolahnya dekat.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '从', options: ['cōng', 'cóng', 'cǒng'] },
        {
          kind: K.Speak,
          sentence: say(['从', '这边', '走', '，', '很', '近', '。'], "Go this way, it's close.", 'Lewat sini, dekat.'),
        },
        { kind: K.Write, word: '从', char: '从' },
        { kind: K.Match, words: ['路', '往', '从', '离', '走路'] },
      ],
    },
    {
      id: 'hsk2-u3-l4',
      title: { en: 'To the airport', id: 'Ke bandara' },
      teaches: ['机场', '路上'],
      exercises: [
        {
          kind: K.NewWord,
          word: '机场',
          example: say(
            ['我们', '坐', '地铁', '去', '机场', '。'],
            'We take the metro to the airport.',
            'Kami naik MRT ke bandara.',
          ),
        },
        { kind: K.Listen, word: '机场', options: ['机场', '飞机', '车站'] },
        {
          kind: K.NewWord,
          word: '路上',
          example: say(['路上', '人', '很', '多', '。'], 'There are lots of people on the road.', 'Di jalan banyak orang.'),
        },
        { kind: K.ChooseMeaning, word: '路上', options: ['路上', '路', '车站'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 123〕How long an action lasted', id: '〔二级 123〕Berapa lama suatu kegiatan' },
            pattern: 'verb + 了 + length of time',
            rule: {
              en: 'Put the length of time after the verb and 了: 走了二十分钟 is "walked for twenty minutes". The time never goes before the verb here.',
              id: 'Letakkan lamanya waktu setelah kata kerja dan 了: 走了二十分钟 berarti "berjalan dua puluh menit". Di sini waktunya tidak boleh sebelum kata kerja.',
            },
            examples: [
              say(
                ['我们', '坐', '了', '四', '十', '分钟', '。'],
                'We rode for forty minutes.',
                'Kami naik selama empat puluh menit.',
              ),
              say(
                ['李明', '走', '了', '一', '个', '小时', '。'],
                'Li Ming walked for an hour.',
                'Li Ming berjalan selama satu jam.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '在', '路上', '走', '了', '二', '十', '分钟', '。'],
            'We walked for twenty minutes on the way.',
            'Kami berjalan dua puluh menit di jalan.',
          ),
          distractors: ['离', '往'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你们', '坐', '了', '多少', '分钟', '？'], 'How many minutes did you ride?', 'Kalian naik berapa menit?'),
          options: [
            say(['我们', '坐', '地铁', '。'], 'We took the metro.', 'Kami naik MRT.'),
            say(
              ['我们', '坐', '了', '三', '十', '分钟', '。'],
              'We rode for thirty minutes.',
              'Kami naik selama tiga puluh menit.',
            ),
            say(['机场', '很', '大', '。'], 'The airport is big.', 'Bandaranya besar.'),
          ],
          answer: 1,
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 124〕Adjective + 一点儿: a bit more', id: '〔二级 124〕Kata sifat + 一点儿: sedikit lebih' },
            pattern: 'adjective + 一点儿 / 一些',
            rule: {
              en: 'An amount after an adjective compares two things: 近一点儿 is "a bit closer", 远一些 is "a bit farther".',
              id: 'Jumlah setelah kata sifat membandingkan dua hal: 近一点儿 berarti "sedikit lebih dekat", 远一些 berarti "sedikit lebih jauh".',
            },
            examples: [
              say(
                ['这', '个', '车站', '近', '一点儿', '。'],
                'This station is a bit closer.',
                'Stasiun ini sedikit lebih dekat.',
              ),
              say(['那', '个', '机场', '远', '一些', '。'], 'That airport is a bit farther.', 'Bandara itu sedikit lebih jauh.'),
            ],
          },
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['我们', '打车', '去', '机场', '吗', '？'],
            'Shall we take a taxi to the airport?',
            'Kita naik taksi ke bandara?',
          ),
          options: [
            say(['机场', '有', '飞机', '。'], 'The airport has planes.', 'Di bandara ada pesawat.'),
            say(['我', '是', '中国', '人', '。'], 'I am Chinese.', 'Saya orang Tiongkok.'),
            say(
              ['打车', '太', '贵', '了', '，', '坐', '地铁', '吧', '。'],
              "A taxi is too expensive, let's take the metro.",
              'Taksi terlalu mahal, naik MRT saja.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '机场', options: ['jīchǎng', 'jíchǎng', 'jìchāng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '在', '路上', '走', '了', '二', '十', '分钟', '。'],
            'We walked for twenty minutes on the way.',
            'Kami berjalan dua puluh menit di jalan.',
          ),
        },
        { kind: K.Write, word: '路上', char: '上' },
        { kind: K.Match, words: ['机场', '路上', '地铁', '打车', '远'] },
      ],
    },
    {
      id: 'hsk2-u3-review',
      title: { en: 'Bus & metro review', id: 'Ulasan bus & MRT' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '公交车', options: ['公交车', '车站', '出门'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '坐', '地铁', '去', '机场', '。'],
            'I take the metro to the airport.',
            'Saya naik MRT ke bandara.',
          ),
          distractors: ['从', '离'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['请问', '，', '公交车', '站', '在', '哪儿', '？'],
            'Excuse me, where is the bus stop?',
            'Permisi, halte bus di mana?',
          ),
          options: [
            say(
              ['往', '前', '走', '，', '车站', '在', '那边', '。'],
              'Go straight ahead, the stop is over there.',
              'Jalan lurus, haltenya di sana.',
            ),
            say(['我', '坐', '公交车', '。'], 'I take the bus.', 'Saya naik bus.'),
            say(['公交车', '很', '好', '。'], 'The bus is good.', 'Busnya bagus.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '离', options: ['离', '往', '从'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '从', '家', '走路', '去', '学校', '，', '走', '了', '二', '十', '分钟', '。'],
            'I walk from home to school; it takes twenty minutes.',
            'Saya jalan kaki dari rumah ke sekolah, dua puluh menit.',
          ),
          distractors: ['往', '坐'],
        },
        { kind: K.Tone, word: '近', options: ['jīn', 'jǐn', 'jìn'] },
        { kind: K.ChooseHanzi, word: '出门', options: ['出门', '走路', '打车'] },
        { kind: K.Listen, word: '远', options: ['远', '有', '月'] },
        {
          kind: K.Speak,
          sentence: say(
            ['请问', '，', '地铁', '站', '怎么', '走', '？'],
            'Excuse me, how do I get to the metro station?',
            'Permisi, ke stasiun MRT lewat mana?',
          ),
        },
        { kind: K.Write, word: '地铁', char: '地' },
        { kind: K.Match, words: ['出门', '车站', '往', '路上', '近'] },
      ],
    },
  ],
};
