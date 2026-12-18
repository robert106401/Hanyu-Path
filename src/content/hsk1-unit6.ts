import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT6 teaches getting around with 2025 HSK 1 words only: vehicles,
 * 坐/开车 + 去 (grammar 57), 怎么 (8), —边 (2) and the position words
 * 前/后/外 (3). Story: on Sunday Rina and Li Ming go to Teacher Wang's home
 * by train and taxi. All text is original.
 */
export const HSK1_UNIT6: Unit = {
  id: 'hsk1-u6',
  level: 1,
  title: { en: 'Getting around', id: 'Bepergian' },
  scene: {
    en: 'Say how you travel, when you arrive and where things are',
    id: 'Menyebut cara bepergian, waktu tiba, dan letak tempat',
  },
  goal: {
    en: 'I can say how I travel, when I arrive and where things are.',
    id: 'Saya bisa menyebutkan cara saya bepergian, kapan saya tiba, dan di mana sesuatu berada.',
  },
  emblem: '坐车',
  lessons: [
    {
      id: 'hsk1-u6-l1',
      title: { en: 'Cars, trains & planes', id: 'Mobil, kereta & pesawat' },
      teaches: ['车', '火车', '飞机', '出租车'],
      exercises: [
        {
          kind: K.NewWord,
          word: '车',
          example: say(['这', '是', '我', '爸爸', '的', '车', '。'], "This is my dad's car.", 'Ini mobil ayah saya.'),
        },
        { kind: K.NewWord, word: '火车', example: say(['我', '喜欢', '火车', '。'], 'I like trains.', 'Saya suka kereta.') },
        { kind: K.Listen, word: '火车', options: ['火车', '米饭', '喝'] },
        { kind: K.NewWord, word: '飞机', example: say(['那', '是', '飞机', '。'], 'That is a plane.', 'Itu pesawat.') },
        {
          kind: K.NewWord,
          word: '出租车',
          example: say(['这', '是', '出租车', '吗', '？'], 'Is this a taxi?', 'Apakah ini taksi?'),
        },
        { kind: K.ChooseMeaning, word: '出租车', options: ['出租车', '火车', '飞机'] },
        {
          kind: K.Build,
          sentence: say(['这', '是', '我', '爸爸', '的', '车', '。'], "This is my dad's car.", 'Ini mobil ayah saya.'),
          distractors: ['在', '哪儿'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '家', '有', '车', '吗', '？'], 'Does your family have a car?', 'Apakah keluargamu punya mobil?'),
          options: [
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(['我', '家', '有', '车', '。'], 'My family has a car.', 'Keluarga saya punya mobil.'),
          ],
          answer: 2,
        },
        { kind: K.ChooseHanzi, word: '飞机', options: ['飞机', '火车', '车'] },
        {
          kind: K.Build,
          sentence: say(['我', '喜欢', '火车', '和', '飞机', '。'], 'I like trains and planes.', 'Saya suka kereta dan pesawat.'),
          distractors: ['是', '在'],
        },
        { kind: K.Tone, word: '车', options: ['chē', 'ché', 'chě'] },
        { kind: K.Speak, sentence: say(['那', '是', '出租车', '吗', '？'], 'Is that a taxi?', 'Apakah itu taksi?') },
        { kind: K.Write, word: '车', char: '车' },
        { kind: K.Match, words: ['车', '火车', '飞机', '出租车'] },
      ],
    },
    {
      id: 'hsk1-u6-l2',
      title: { en: 'By train or by taxi?', id: 'Naik kereta atau taksi?' },
      teaches: ['坐', '开车', '来', '到'],
      exercises: [
        { kind: K.NewWord, word: '坐', example: say(['我', '坐', '火车', '。'], 'I take the train.', 'Saya naik kereta.') },
        { kind: K.NewWord, word: '开车', example: say(['爸爸', '开车', '。'], 'Dad drives.', 'Ayah menyetir.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 57〕 How you go: 坐 + vehicle + 去', id: '〔一级 57〕 Cara pergi: 坐 + kendaraan + 去' },
            pattern: 'who + 坐 + vehicle / 开车 + 去 + place',
            rule: {
              en: 'Two verbs in a row: the first says how, the second says where you go. 坐 means "sit", and also "ride in": 坐火车去 is "go by train". Ask which vehicle with 坐什么.',
              id: 'Dua kata kerja berurutan: yang pertama menyebut caranya, yang kedua tujuannya. 坐 berarti "duduk", juga "naik": 坐火车去 artinya "pergi naik kereta". Tanyakan kendaraannya dengan 坐什么.',
            },
            examples: [
              say(['丽娜', '坐', '火车', '去', '学校', '。'], 'Rina goes to school by train.', 'Rina naik kereta ke sekolah.'),
              say(['李明', '坐', '飞机', '去', '中国', '。'], 'Li Ming flies to China.', 'Li Ming naik pesawat ke Tiongkok.'),
              say(['爸爸', '开车', '去', '工作', '。'], 'Dad drives to work.', 'Ayah menyetir ke tempat kerja.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '坐', '飞机', '去', '中国', '。'],
            'Li Ming flies to China.',
            'Li Ming naik pesawat ke Tiongkok.',
          ),
          distractors: ['做', '哪儿'],
        },
        { kind: K.ChooseMeaning, word: '开车', options: ['开车', '坐', '出租车'] },
        {
          kind: K.NewWord,
          word: '来',
          example: say(
            ['明天', '你', '来', '学校', '吗', '？'],
            'Are you coming to school tomorrow?',
            'Besok kamu datang ke sekolah?',
          ),
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['明天', '你', '来', '学校', '吗', '？'],
            'Are you coming to school tomorrow?',
            'Besok kamu datang ke sekolah?',
          ),
          options: [
            say(['来', '，', '我', '坐', '出租车', '来', '。'], "Yes, I'm coming by taxi.", 'Ya, saya datang naik taksi.'),
            say(['我', '喜欢', '学校', '。'], 'I like school.', 'Saya suka sekolah.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 0,
        },
        {
          kind: K.NewWord,
          word: '到',
          example: say(['火车', '几', '点', '到', '？'], 'What time does the train arrive?', 'Keretanya tiba jam berapa?'),
        },
        { kind: K.Listen, word: '到', options: ['到', '来', '去'] },
        {
          kind: K.Build,
          sentence: say(['飞机', '下午', '三', '点', '到', '。'], 'The plane arrives at 3 p.m.', 'Pesawatnya tiba jam 3 sore.'),
          distractors: ['几', '岁'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '坐', '什么', '去', '学校', '？'], 'How do you get to school?', 'Kamu naik apa ke sekolah?'),
          options: [
            say(['我', '在', '学校', '。'], 'I am at school.', 'Saya di sekolah.'),
            say(['我', '坐', '火车', '去', '学校', '。'], 'I take the train to school.', 'Saya naik kereta ke sekolah.'),
            say(['火车', '下午', '两', '点', '到', '。'], 'The train arrives at 2 p.m.', 'Keretanya tiba jam 2 sore.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '来', options: ['lāi', 'lái', 'lài'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '坐', '出租车', '去', '饭店', '。'],
            'I take a taxi to the restaurant.',
            'Saya naik taksi ke restoran.',
          ),
        },
        { kind: K.Write, word: '来', char: '来' },
        { kind: K.Match, words: ['坐', '开车', '来', '到', '出租车'] },
      ],
    },
    {
      id: 'hsk1-u6-l3',
      title: { en: 'Over here, over there', id: 'Di sini, di sana' },
      teaches: ['怎么', '这边', '那边'],
      exercises: [
        {
          kind: K.NewWord,
          word: '怎么',
          example: say(['你', '怎么', '去', '学校', '？'], 'How do you get to school?', 'Bagaimana kamu pergi ke sekolah?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 8〕 Asking how: 怎么 + verb', id: '〔一级 8〕 Bertanya cara: 怎么 + kata kerja' },
            pattern: '怎么 + verb',
            rule: {
              en: '怎么 goes right before the verb to ask how something is done. 怎么去？ asks how you travel. Answer with 坐 + vehicle or 开车.',
              id: '怎么 diletakkan tepat sebelum kata kerja untuk menanyakan cara. 怎么去？ menanyakan cara bepergian. Jawab dengan 坐 + kendaraan atau 开车.',
            },
            examples: [
              say(
                ['你', '怎么', '去', '饭店', '？'],
                'How are you getting to the restaurant?',
                'Bagaimana kamu pergi ke restoran?',
              ),
              say(['我', '坐', '出租车', '去', '。'], "I'm taking a taxi.", 'Saya naik taksi.'),
              say(['老师', '怎么', '来', '？'], 'How is the teacher coming?', 'Guru datang naik apa?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '怎么', '去', '饭店', '？'],
            'How are you getting to the restaurant?',
            'Bagaimana kamu pergi ke restoran?',
          ),
          distractors: ['什么', '哪儿'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '怎么', '去', '学校', '？'], 'How do you get to school?', 'Bagaimana kamu pergi ke sekolah?'),
          options: [
            say(['我', '坐', '火车', '去', '。'], 'I go by train.', 'Saya naik kereta.'),
            say(['我', '去', '学校', '。'], "I'm going to school.", 'Saya pergi ke sekolah.'),
            say(['学校', '很', '大', '。'], 'The school is big.', 'Sekolahnya besar.'),
          ],
          answer: 0,
        },
        {
          kind: K.NewWord,
          word: '这边',
          example: say(['出租车', '在', '这边', '。'], 'The taxi is over here.', 'Taksinya di sebelah sini.'),
        },
        {
          kind: K.NewWord,
          word: '那边',
          example: say(['饭店', '在', '那边', '。'], 'The restaurant is over there.', 'Restorannya di sebelah sana.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 2〕 —边: 这边 and 那边', id: '〔一级 2〕 —边: 这边 dan 那边' },
            pattern: 'thing + 在 + 这边 / 那边',
            rule: {
              en: '边 means "side". Add it to 这 and 那: 这边 is "this side, over here" and 那边 is "that side, over there". Say where something is with 在, and ask with 在哪儿？',
              id: '边 berarti "sisi". Tambahkan ke 这 dan 那: 这边 artinya "sebelah sini" dan 那边 artinya "sebelah sana". Sebutkan letaknya dengan 在, dan tanyakan dengan 在哪儿？',
            },
            examples: [
              say(['出租车', '在', '这边', '。'], 'The taxi is over here.', 'Taksinya di sebelah sini.'),
              say(['火车', '在', '那边', '。'], 'The train is over there.', 'Keretanya di sebelah sana.'),
            ],
          },
        },
        { kind: K.ChooseHanzi, word: '那边', options: ['那边', '这边', '哪儿'] },
        { kind: K.Listen, word: '这边', options: ['这边', '那边', '现在'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['饭店', '在', '哪儿', '？'], 'Where is the restaurant?', 'Restorannya di mana?'),
          options: [
            say(['我', '想', '去', '饭店', '。'], 'I want to go to the restaurant.', 'Saya ingin pergi ke restoran.'),
            say(['饭店', '在', '那边', '。'], 'The restaurant is over there.', 'Restorannya di sebelah sana.'),
            say(['我', '在', '饭店', '。'], "I'm at the restaurant.", 'Saya di restoran.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['出租车', '在', '这边', '。'], 'The taxi is over here.', 'Taksinya di sebelah sini.'),
          distractors: ['那', '是'],
        },
        { kind: K.Tone, word: '怎么', options: ['zēnme', 'zénme', 'zěnme'] },
        {
          kind: K.Speak,
          sentence: say(['老师', '家', '在', '那边', '。'], "The teacher's home is over there.", 'Rumah guru di sebelah sana.'),
        },
        { kind: K.Write, word: '怎么', char: '怎' },
        { kind: K.Match, words: ['怎么', '这边', '那边', '坐', '来'] },
      ],
    },
    {
      id: 'hsk1-u6-l4',
      title: { en: 'In front, behind, outside', id: 'Depan, belakang, luar' },
      teaches: ['前', '后', '边', '外'],
      exercises: [
        { kind: K.NewWord, word: '前' },
        { kind: K.NewWord, word: '后' },
        { kind: K.NewWord, word: '边', example: say(['前', '边'], 'in front', 'di depan') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 2〕 前边 and 后边', id: '〔一级 2〕 前边 dan 后边' },
            pattern: 'A + 在 + B + 前边 / 后边',
            rule: {
              en: 'Add 边 to 前 (front) and 后 (back) to make place words: 前边, 后边. The landmark comes first: 学校前边 is "in front of the school". So A 在 B 前边 means "A is in front of B".',
              id: 'Tambahkan 边 ke 前 (depan) dan 后 (belakang) untuk membentuk kata tempat: 前边, 后边. Patokan disebut dulu: 学校前边 artinya "di depan sekolah". Jadi A 在 B 前边 berarti "A di depan B".',
            },
            examples: [
              say(
                ['饭店', '在', '学校', '前', '边', '。'],
                'The restaurant is in front of the school.',
                'Restorannya di depan sekolah.',
              ),
              say(
                ['老师', '家', '在', '饭店', '后', '边', '。'],
                "The teacher's home is behind the restaurant.",
                'Rumah guru di belakang restoran.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '后', options: ['后', '火车', '好'] },
        {
          kind: K.Build,
          sentence: say(
            ['饭店', '在', '学校', '前', '边', '。'],
            'The restaurant is in front of the school.',
            'Restorannya di depan sekolah.',
          ),
          distractors: ['有', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['老师', '家', '在', '哪儿', '？'], "Where is the teacher's home?", 'Rumah guru di mana?'),
          options: [
            say(
              ['老师', '家', '有', '五', '口', '人', '。'],
              "There are five people in the teacher's family.",
              'Keluarga guru ada lima orang.',
            ),
            say(['我', '想', '去', '老师', '家', '。'], "I want to go to the teacher's home.", 'Saya ingin pergi ke rumah guru.'),
            say(
              ['老师', '家', '在', '饭店', '后', '边', '。'],
              "The teacher's home is behind the restaurant.",
              'Rumah guru di belakang restoran.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.NewWord,
          word: '外',
          example: say(['出租车', '在', '学校', '外', '。'], 'The taxi is outside the school.', 'Taksinya di luar sekolah.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 3〕 Position words: 前, 后, 外', id: '〔一级 3〕 Kata posisi: 前, 后, 外' },
            pattern: 'place + 前 / 后 / 外',
            rule: {
              en: '前 (front), 后 (back) and 外 (outside) go after a place to say where: 学校外 is "outside the school". 前 and 后 usually take 边 when they stand at the end of a sentence: 在学校前边.',
              id: '前 (depan), 后 (belakang), dan 外 (luar) diletakkan setelah tempat untuk menyebut letak: 学校外 artinya "di luar sekolah". 前 dan 后 biasanya memakai 边 di akhir kalimat: 在学校前边.',
            },
            examples: [
              say(['出租车', '在', '学校', '外', '。'], 'The taxi is outside the school.', 'Taksinya di luar sekolah.'),
              say(['李明', '在', '饭店', '外', '。'], 'Li Ming is outside the restaurant.', 'Li Ming di luar restoran.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '外', options: ['外', '前', '后'] },
        {
          kind: K.Build,
          sentence: say(['李明', '在', '饭店', '外', '。'], 'Li Ming is outside the restaurant.', 'Li Ming di luar restoran.'),
          distractors: ['有', '坐'],
        },
        { kind: K.ChooseHanzi, word: '前', options: ['前', '后', '外'] },
        { kind: K.Tone, word: '外', options: ['wāi', 'wái', 'wài'] },
        {
          kind: K.Speak,
          sentence: say(
            ['出租车', '在', '饭店', '外', '。'],
            'The taxi is outside the restaurant.',
            'Taksinya di luar restoran.',
          ),
        },
        { kind: K.Write, word: '边', char: '边' },
        { kind: K.Match, words: ['前', '后', '外', '边', '这边'] },
      ],
    },
    {
      id: 'hsk1-u6-review',
      title: { en: 'Getting around review', id: 'Ulasan bepergian' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '飞机', options: ['飞机', '火车', '喝'] },
        {
          kind: K.Build,
          sentence: say(
            ['星期天', '，', '丽娜', '和', '李明', '坐', '火车', '去', '老师', '家', '。'],
            "On Sunday, Rina and Li Ming take the train to the teacher's home.",
            'Hari Minggu, Rina dan Li Ming naik kereta ke rumah guru.',
          ),
          distractors: ['做', '在'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '怎么', '来', '？'], 'How are you coming?', 'Kamu datang naik apa?'),
          options: [
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['饭店', '在', '那边', '。'], 'The restaurant is over there.', 'Restorannya di sebelah sana.'),
            say(['我', '坐', '出租车', '来', '。'], "I'm coming by taxi.", 'Saya datang naik taksi.'),
          ],
          answer: 2,
        },
        { kind: K.ChooseMeaning, word: '开车', options: ['开车', '坐', '来'] },
        {
          kind: K.Build,
          sentence: say(['老师', '坐', '出租车', '来', '。'], 'The teacher is coming by taxi.', 'Guru datang naik taksi.'),
          distractors: ['做', '吃'],
        },
        { kind: K.ChooseHanzi, word: '出租车', options: ['出租车', '火车', '飞机'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['火车', '几', '点', '到', '？'], 'What time does the train arrive?', 'Keretanya tiba jam berapa?'),
          options: [
            say(['火车', '上午', '十', '点', '到', '。'], 'The train arrives at 10 a.m.', 'Keretanya tiba jam 10 pagi.'),
            say(['火车', '在', '那边', '。'], 'The train is over there.', 'Keretanya di sebelah sana.'),
            say(['我', '坐', '火车', '。'], "I'm taking the train.", 'Saya naik kereta.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '飞机', options: ['fēijī', 'féijī', 'fěijī'] },
        {
          kind: K.Build,
          sentence: say(
            ['你', '怎么', '去', '老师', '家', '？'],
            "How are you getting to the teacher's home?",
            'Bagaimana kamu pergi ke rumah guru?',
          ),
          distractors: ['什么', '那边'],
        },
        { kind: K.Listen, word: '那边', options: ['那边', '那', '哪儿'] },
        {
          kind: K.Speak,
          sentence: say(
            ['星期天', '我', '坐', '火车', '去', '老师', '家', '。'],
            "On Sunday I'm taking the train to the teacher's home.",
            'Hari Minggu saya naik kereta ke rumah guru.',
          ),
        },
        { kind: K.Write, word: '坐', char: '坐' },
        { kind: K.Match, words: ['车', '火车', '飞机', '出租车', '开车'] },
      ],
    },
  ],
};
