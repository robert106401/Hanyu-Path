import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT4 teaches where things are: doors and beds, the 面 position words,
 * left and right, and 着 for states and ongoing actions. Story: Rina shows
 * Li Ming her new room and helps her younger brother find his book. Only
 * HSK 1–2 words and grammar points 1–148 are used. All text is original.
 */
export const HSK2_UNIT4: Unit = {
  id: 'hsk2-u4',
  level: 2,
  title: { en: 'Rooms & positions', id: 'Kamar & posisi' },
  scene: {
    en: "Describe Rina's new room and say where things are",
    id: 'Menggambarkan kamar baru Rina dan menyebut letak barang',
  },
  goal: {
    en: 'I can describe a room and say exactly where things are: in front, behind, on, under, left or right.',
    id: 'Saya bisa menggambarkan sebuah kamar dan menyebutkan letak barang dengan tepat: depan, belakang, atas, bawah, kiri, atau kanan.',
  },
  emblem: '旁边',
  lessons: [
    {
      id: 'hsk2-u4-l1',
      title: { en: 'My new room', id: 'Kamar baruku' },
      teaches: ['床', '门', '打开', '着'],
      exercises: [
        {
          kind: K.NewWord,
          word: '床',
          example: say(['丽娜', '的', '床', '很', '大', '。'], "Rina's bed is big.", 'Tempat tidur Rina besar.'),
        },
        {
          kind: K.NewWord,
          word: '门',
          example: say(
            ['这', '是', '丽娜', '房间', '的', '门', '。'],
            "This is the door of Rina's room.",
            'Ini pintu kamar Rina.',
          ),
        },
        { kind: K.Listen, word: '床', options: ['床', '茶', '唱'] },
        {
          kind: K.NewWord,
          word: '打开',
          example: say(['丽娜', '打开', '门', '。'], 'Rina opens the door.', 'Rina membuka pintu.'),
        },
        { kind: K.ChooseMeaning, word: '打开', options: ['打开', '门', '床'] },
        { kind: K.NewWord, word: '着', example: say(['门', '开', '着', '。'], 'The door is open.', 'Pintunya terbuka.') },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔二级 102、142〕Verb + 着: a state that lasts',
              id: '〔二级 102、142〕Kata kerja + 着: keadaan yang bertahan',
            },
            pattern: 'thing + verb + 着',
            rule: {
              en: '着 after a verb says the result is still there: 门开着 is "the door is (standing) open". 打开 is the action of opening; 开着 is the state.',
              id: '着 setelah kata kerja berarti hasilnya masih ada: 门开着 berarti "pintunya (dalam keadaan) terbuka". 打开 adalah tindakan membuka; 开着 adalah keadaannya.',
            },
            examples: [
              say(['门', '开', '着', '。'], 'The door is open.', 'Pintunya terbuka.'),
              say(['电视', '开', '着', '。'], 'The TV is on.', 'Televisinya menyala.'),
              say(
                ['弟弟', '在', '床', '上', '坐', '着', '。'],
                'My younger brother is sitting on the bed.',
                'Adik laki-laki duduk di tempat tidur.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['房间', '的', '门', '开', '着', '。'], 'The door of the room is open.', 'Pintu kamarnya terbuka.'),
          distractors: ['了', '打开'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '房间', '的', '门', '开', '着', '吗', '？'],
            'Is the door of your room open?',
            'Apakah pintu kamarmu terbuka?',
          ),
          options: [
            say(['开', '着', '，', '你', '来', '吧', '。'], "It's open, come in.", 'Terbuka, masuklah.'),
            say(['这', '是', '我', '的', '床', '。'], 'This is my bed.', 'Ini tempat tidur saya.'),
            say(['我', '的', '房间', '很', '大', '。'], 'My room is big.', 'Kamar saya besar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '床', options: ['chuāng', 'chuáng', 'chuǎng'] },
        {
          kind: K.Speak,
          sentence: say(['房间', '的', '门', '开', '着', '。'], 'The door of the room is open.', 'Pintu kamarnya terbuka.'),
        },
        { kind: K.Write, word: '打开', char: '打' },
        { kind: K.Match, words: ['床', '门', '打开', '着', '房间'] },
      ],
    },
    {
      id: 'hsk2-u4-l2',
      title: { en: 'In front, behind, inside, outside', id: 'Depan, belakang, dalam, luar' },
      teaches: ['面', '前面', '后面', '里面', '外面'],
      exercises: [
        { kind: K.NewWord, word: '面' },
        {
          kind: K.NewWord,
          word: '前面',
          example: say(['前面', '有', '一', '个', '车站', '。'], 'There is a station in front.', 'Di depan ada stasiun.'),
        },
        {
          kind: K.NewWord,
          word: '后面',
          example: say(
            ['学校', '后面', '有', '一', '个', '商店', '。'],
            'There is a shop behind the school.',
            'Di belakang sekolah ada toko.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 71〕Position word + 面', id: '〔二级 71〕Kata posisi + 面' },
            pattern: '前 / 后 / 里 / 外 / 上 / 下 + 面',
            rule: {
              en: '面 turns a position into a place word: 前面 "in front", 里面 "inside". It means the same as 前边, 里边. Put it after the thing: 学校前面 is "in front of the school".',
              id: '面 mengubah posisi menjadi kata tempat: 前面 "di depan", 里面 "di dalam". Artinya sama dengan 前边, 里边. Letakkan setelah bendanya: 学校前面 berarti "di depan sekolah".',
            },
            examples: [
              say(['车站', '在', '学校', '前面', '。'], 'The station is in front of the school.', 'Stasiunnya di depan sekolah.'),
              say(
                ['超市', '在', '饭店', '后面', '。'],
                'The supermarket is behind the restaurant.',
                'Supermarketnya di belakang restoran.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['地铁', '站', '在', '学校', '前面', '。'],
            'The metro station is in front of the school.',
            'Stasiun MRT di depan sekolah.',
          ),
          distractors: ['后面', '有'],
        },
        {
          kind: K.NewWord,
          word: '里面',
          example: say(['房间', '里面', '有', '人', '吗', '？'], 'Is anyone in the room?', 'Ada orang di dalam kamar?'),
        },
        { kind: K.NewWord, word: '外面', example: say(['外面', '下雨', '了', '。'], "It's raining outside.", 'Di luar hujan.') },
        { kind: K.Listen, word: '里面', options: ['里面', '外面', '前面'] },
        { kind: K.ChooseMeaning, word: '外面', options: ['外面', '里面', '后面'] },
        { kind: K.ChooseHanzi, word: '面', options: ['面', '门', '床'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['丽娜', '在', '哪儿', '？'], 'Where is Rina?', 'Rina di mana?'),
          options: [
            say(['她', '是', '学生', '。'], 'She is a student.', 'Dia pelajar.'),
            say(['她', '在', '房间', '里面', '。'], 'She is in the room.', 'Dia di dalam kamar.'),
            say(['她', '很', '高兴', '。'], 'She is happy.', 'Dia senang.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '家', '前面', '有', '什么', '？'], 'What is in front of your home?', 'Di depan rumahmu ada apa?'),
          options: [
            say(
              ['我', '家', '有', '五', '口', '人', '。'],
              'There are five people in my family.',
              'Keluarga saya ada lima orang.',
            ),
            say(
              ['我', '家', '前面', '有', '一', '个', '超市', '。'],
              'There is a supermarket in front of my home.',
              'Di depan rumah saya ada supermarket.',
            ),
            say(['我', '在', '家', '。'], 'I am at home.', 'Saya di rumah.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '外面', options: ['wàimiàn', 'wáimiàn', 'wǎimiān'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '家', '前面', '有', '一', '个', '超市', '。'],
            'There is a supermarket in front of my home.',
            'Di depan rumah saya ada supermarket.',
          ),
        },
        { kind: K.Write, word: '后面', char: '后' },
        { kind: K.Match, words: ['面', '前面', '后面', '里面', '外面'] },
      ],
    },
    {
      id: 'hsk2-u4-l3',
      title: { en: 'On, under, beside', id: 'Di atas, di bawah, di samping' },
      teaches: ['上面', '下面', '旁边', '门口'],
      exercises: [
        {
          kind: K.NewWord,
          word: '上面',
          example: say(
            ['桌子', '上面', '有', '一', '本', '书', '。'],
            'There is a book on the table.',
            'Di atas meja ada sebuah buku.',
          ),
        },
        {
          kind: K.NewWord,
          word: '下面',
          example: say(['猫', '在', '桌子', '下面', '。'], 'The cat is under the table.', 'Kucingnya di bawah meja.'),
        },
        { kind: K.ChooseMeaning, word: '下面', options: ['下面', '上面', '外面'] },
        {
          kind: K.NewWord,
          word: '旁边',
          example: say(['椅子', '在', '床', '旁边', '。'], 'The chair is next to the bed.', 'Kursinya di samping tempat tidur.'),
        },
        {
          kind: K.NewWord,
          word: '门口',
          example: say(['李明', '在', '门口', '。'], 'Li Ming is at the door.', 'Li Ming di depan pintu.'),
        },
        { kind: K.Listen, word: '旁边', options: ['旁边', '上面', '下面'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔二级 130〕Place + verb + 着 + who or what',
              id: '〔二级 130〕Tempat + kata kerja + 着 + siapa atau apa',
            },
            pattern: 'place + verb + 着 + number + person / thing',
            rule: {
              en: 'To describe a scene, start with the place, then the verb with 着, then who or what is there: 门口坐着一个人 is "someone is sitting at the door".',
              id: 'Untuk menggambarkan suasana, mulai dengan tempatnya, lalu kata kerja dengan 着, lalu siapa atau apa yang ada: 门口坐着一个人 berarti "ada orang duduk di depan pintu".',
            },
            examples: [
              say(
                ['门口', '坐', '着', '一', '个', '人', '。'],
                'Someone is sitting at the door.',
                'Ada orang duduk di depan pintu.',
              ),
              say(
                ['椅子', '上面', '坐', '着', '一', '只', '猫', '。'],
                'A cat is sitting on the chair.',
                'Ada seekor kucing duduk di atas kursi.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['门口', '坐', '着', '一', '个', '人', '。'],
            'Someone is sitting at the door.',
            'Ada orang duduk di depan pintu.',
          ),
          distractors: ['了', '在'],
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔二级 143〕Verb + 着: an action going on',
              id: '〔二级 143〕Kata kerja + 着: kegiatan yang sedang berlangsung',
            },
            pattern: 'person + verb + 着 + thing',
            rule: {
              en: '着 can also show that someone keeps doing something: 弟弟看着电视 is "my brother is watching TV".',
              id: '着 juga bisa menunjukkan seseorang terus melakukan sesuatu: 弟弟看着电视 berarti "adik sedang menonton TV".',
            },
            examples: [
              say(['弟弟', '看', '着', '电视', '。'], 'My younger brother is watching TV.', 'Adik laki-laki sedang menonton TV.'),
              say(
                ['姐姐', '在', '房间', '里', '听', '着', '歌', '。'],
                'My older sister is listening to songs in her room.',
                'Kakak perempuan sedang mendengarkan lagu di kamar.',
              ),
            ],
          },
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '的', '手机', '在', '哪儿', '？'], 'Where is your phone?', 'Ponselmu di mana?'),
          options: [
            say(['在', '桌子', '上面', '。'], "It's on the table.", 'Di atas meja.'),
            say(['我', '有', '手机', '。'], 'I have a phone.', 'Saya punya ponsel.'),
            say(['我', '的', '手机', '很', '新', '。'], 'My phone is new.', 'Ponsel saya baru.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '门口', options: ['ménkǒu', 'mènkǒu', 'mēnkǒu'] },
        {
          kind: K.Speak,
          sentence: say(
            ['椅子', '上面', '坐', '着', '一', '只', '猫', '。'],
            'A cat is sitting on the chair.',
            'Ada seekor kucing duduk di atas kursi.',
          ),
        },
        { kind: K.Write, word: '下面', char: '下' },
        { kind: K.Match, words: ['上面', '下面', '旁边', '门口', '着'] },
      ],
    },
    {
      id: 'hsk2-u4-l4',
      title: { en: 'Left or right?', id: 'Kiri atau kanan?' },
      teaches: ['左', '右', '左边', '右边', '拿'],
      exercises: [
        {
          kind: K.NewWord,
          word: '左边',
          example: say(
            ['丽娜', '的', '床', '在', '左边', '。'],
            "Rina's bed is on the left.",
            'Tempat tidur Rina di sebelah kiri.',
          ),
        },
        {
          kind: K.NewWord,
          word: '右边',
          example: say(['桌子', '在', '右边', '。'], 'The table is on the right.', 'Mejanya di sebelah kanan.'),
        },
        { kind: K.NewWord, word: '左', example: say(['往', '左', '走', '。'], 'Go left.', 'Belok ke kiri.') },
        { kind: K.NewWord, word: '右', example: say(['往', '右', '走', '。'], 'Go right.', 'Belok ke kanan.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 72〕左 and 右: left and right', id: '〔二级 72〕左 dan 右: kiri dan kanan' },
            pattern: '往左 / 往右 · thing + 左边 / 右边',
            rule: {
              en: 'With 往, 左 and 右 give a direction: 往左走. To say where something is, use 左边 or 右边 after the thing: 床右边 is "to the right of the bed".',
              id: 'Dengan 往, 左 dan 右 menunjukkan arah: 往左走. Untuk menyebut letak, pakai 左边 atau 右边 setelah bendanya: 床右边 berarti "di sebelah kanan tempat tidur".',
            },
            examples: [
              say(['往', '左', '走', '。'], 'Go left.', 'Belok ke kiri.'),
              say(['书', '在', '桌子', '右边', '。'], 'The book is to the right of the table.', 'Bukunya di sebelah kanan meja.'),
              say(
                ['左边', '那', '个', '人', '是', '我', '弟弟', '。'],
                'The person on the left is my younger brother.',
                'Orang di sebelah kiri itu adik laki-laki saya.',
              ),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '右边', options: ['右边', '左边', '旁边'] },
        {
          kind: K.Build,
          sentence: say(
            ['车站', '在', '商店', '左边', '。'],
            'The station is to the left of the shop.',
            'Stasiunnya di sebelah kiri toko.',
          ),
          distractors: ['右', '面'],
        },
        {
          kind: K.NewWord,
          word: '拿',
          example: say(
            ['弟弟', '拿', '着', '书', '。'],
            'My younger brother is holding a book.',
            'Adik laki-laki memegang buku.',
          ),
        },
        { kind: K.Listen, word: '拿', options: ['拿', '那', '哪'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['我', '弟弟', '的', '书', '在', '哪儿', '？'],
            "Where is my younger brother's book?",
            'Buku adik saya di mana?',
          ),
          options: [
            say(['你', '弟弟', '八', '岁', '。'], 'Your younger brother is eight.', 'Adikmu berumur delapan tahun.'),
            say(['书', '很', '好看', '。'], 'The book looks nice.', 'Bukunya bagus.'),
            say(['在', '床', '右边', '。'], "It's to the right of the bed.", 'Di sebelah kanan tempat tidur.'),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['请问', '，', '地铁', '站', '在', '哪儿', '？'],
            'Excuse me, where is the metro station?',
            'Permisi, stasiun MRT di mana?',
          ),
          options: [
            say(
              ['往', '前', '走', '，', '在', '右边', '。'],
              "Go straight ahead, it's on the right.",
              'Jalan lurus, di sebelah kanan.',
            ),
            say(['我', '坐', '地铁', '。'], 'I take the metro.', 'Saya naik MRT.'),
            say(['地铁', '站', '很', '大', '。'], 'The metro station is big.', 'Stasiun MRT-nya besar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '左', options: ['zuō', 'zuó', 'zuǒ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['弟弟', '的', '书', '在', '床', '右边', '。'],
            "My younger brother's book is to the right of the bed.",
            'Buku adik ada di sebelah kanan tempat tidur.',
          ),
        },
        { kind: K.Write, word: '左边', char: '边' },
        { kind: K.Match, words: ['左', '右', '左边', '右边', '拿'] },
      ],
    },
    {
      id: 'hsk2-u4-review',
      title: { en: 'Rooms & positions review', id: 'Ulasan kamar & posisi' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '门', options: ['门', '忙', '猫'] },
        {
          kind: K.Build,
          sentence: say(['书', '在', '桌子', '上面', '。'], 'The book is on the table.', 'Bukunya di atas meja.'),
          distractors: ['下', '着'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '的', '房间', '里', '有', '什么', '？'], 'What is in your room?', 'Di kamarmu ada apa?'),
          options: [
            say(['我', '的', '房间', '很', '近', '。'], 'My room is near.', 'Kamar saya dekat.'),
            say(['我', '在', '门口', '。'], 'I am at the door.', 'Saya di depan pintu.'),
            say(['有', '床', '和', '桌子', '。'], 'There is a bed and a table.', 'Ada tempat tidur dan meja.'),
          ],
          answer: 2,
        },
        { kind: K.ChooseMeaning, word: '门口', options: ['门口', '门', '旁边'] },
        {
          kind: K.Build,
          sentence: say(
            ['外面', '坐', '着', '很', '多', '人', '。'],
            'Lots of people are sitting outside.',
            'Di luar banyak orang duduk.',
          ),
          distractors: ['了', '往'],
        },
        { kind: K.Tone, word: '拿', options: ['nā', 'ná', 'nǎ'] },
        { kind: K.ChooseHanzi, word: '床', options: ['床', '门', '桌子'] },
        { kind: K.Listen, word: '右边', options: ['右边', '左边', '外面'] },
        {
          kind: K.Speak,
          sentence: say(
            ['门', '开', '着', '，', '外面', '坐', '着', '两', '个', '人', '。'],
            'The door is open; two people are sitting outside.',
            'Pintunya terbuka, di luar ada dua orang duduk.',
          ),
        },
        { kind: K.Write, word: '门口', char: '口' },
        { kind: K.Match, words: ['床', '打开', '里面', '旁边', '拿'] },
      ],
    },
  ],
};
