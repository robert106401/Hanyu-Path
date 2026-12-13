import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT6 teaches getting around: vehicles, 坐 + vehicle, 从…到…,
 * 怎么 + verb, direction words and 远/不远. Story: on Sunday Rina and Li Ming
 * take the train and a taxi to Teacher Wang's home, asking the way and
 * reading a map. All text is original.
 */
export const HSK1_UNIT6: Unit = {
  id: 'hsk1-u6',
  level: 1,
  title: { en: 'Getting around', id: 'Bepergian' },
  scene: {
    en: 'Say how you travel, ask the way and read a map',
    id: 'Menyebut cara bepergian, menanyakan jalan, dan membaca peta',
  },
  emblem: '走路',
  lessons: [
    {
      id: 'hsk1-u6-l1',
      title: { en: 'Cars, trains & planes', id: 'Mobil, kereta & pesawat' },
      teaches: ['车', '汽车', '火车', '飞机', '坐'],
      exercises: [
        {
          kind: K.NewWord,
          word: '车',
          example: say(['这', '是', '我', '爸爸', '的', '车', '。'], "This is my dad's car.", 'Ini mobil ayah saya.'),
        },
        {
          kind: K.NewWord,
          word: '汽车',
          example: say(['我', '家', '有', '汽车', '。'], 'My family has a car.', 'Keluarga saya punya mobil.'),
        },
        { kind: K.NewWord, word: '火车' },
        { kind: K.Listen, word: '火车', options: ['火车', '汽车', '米饭'] },
        { kind: K.NewWord, word: '飞机' },
        {
          kind: K.NewWord,
          word: '坐',
          example: say(['我', '坐', '汽车', '去', '学校', '。'], 'I go to school by car.', 'Saya naik mobil ke sekolah.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Travelling by: 坐 + vehicle', id: 'Naik kendaraan: 坐 + kendaraan' },
            pattern: 'who + 坐 + vehicle + 去 + place',
            rule: {
              en: '坐 means "sit", and also "ride in": 坐火车 is "take the train". Say 坐 + vehicle first, then 去 + place. To ask which vehicle, put 什么 after 坐.',
              id: '坐 berarti "duduk", juga "naik": 坐火车 artinya "naik kereta". Sebutkan 坐 + kendaraan dulu, lalu 去 + tempat. Untuk bertanya kendaraannya, letakkan 什么 setelah 坐.',
            },
            examples: [
              say(['丽娜', '坐', '汽车', '去', '学校', '。'], 'Rina goes to school by car.', 'Rina naik mobil ke sekolah.'),
              say(['李明', '坐', '飞机', '去', '中国', '。'], 'Li Ming flies to China.', 'Li Ming naik pesawat ke Tiongkok.'),
              say(['你', '坐', '什么', '去', '？'], 'How are you getting there?', 'Kamu naik apa ke sana?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['丽娜', '坐', '汽车', '去', '学校', '。'], 'Rina goes to school by car.', 'Rina naik mobil ke sekolah.'),
          distractors: ['做', '在'],
        },
        { kind: K.ChooseMeaning, word: '飞机', options: ['飞机', '火车', '汽车'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '坐', '什么', '去', '学校', '？'], 'How do you get to school?', 'Kamu naik apa ke sekolah?'),
          options: [
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['我', '坐', '火车', '去', '学校', '。'], 'I take the train to school.', 'Saya naik kereta ke sekolah.'),
            say(['我', '在', '学校', '。'], 'I am at school.', 'Saya di sekolah.'),
          ],
          answer: 1,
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
        { kind: K.Tone, word: '坐', options: ['zuō', 'zuǒ', 'zuò'] },
        { kind: K.Speak, sentence: say(['我', '坐', '火车', '去', '。'], "I'm going by train.", 'Saya naik kereta ke sana.') },
        { kind: K.Write, word: '车', char: '车' },
        { kind: K.Match, words: ['车', '汽车', '火车', '飞机', '坐'] },
      ],
    },
    {
      id: 'hsk1-u6-l2',
      title: { en: 'From A to B', id: 'Dari A ke B' },
      teaches: ['来', '从', '到', '机场', '开车', '打车'],
      exercises: [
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
          kind: K.NewWord,
          word: '从',
          example: say(['李明', '从', '中国', '来', '。'], 'Li Ming comes from China.', 'Li Ming datang dari Tiongkok.'),
        },
        { kind: K.NewWord, word: '到', example: say(['从', '家', '到', '学校'], 'from home to school', 'dari rumah ke sekolah') },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'From … to …: 从 A 到 B', id: 'Dari … ke …: 从 A 到 B' },
            pattern: '从 + start + 到 + end',
            rule: {
              en: '从 marks where you start and 到 where you end up: 从中国到雅加达. The pair goes after the person; say how you travel with 坐 + vehicle in front of it. With 来 or 去, 从 alone is enough: 从中国来.',
              id: '从 menandai tempat berangkat dan 到 tempat tujuan: 从中国到雅加达. Pasangan ini diletakkan setelah orangnya; sebutkan kendaraannya dengan 坐 + kendaraan di depannya. Dengan 来 atau 去, cukup pakai 从: 从中国来.',
            },
            examples: [
              say(['李明', '从', '中国', '来', '。'], 'Li Ming comes from China.', 'Li Ming datang dari Tiongkok.'),
              say(
                ['李明', '坐', '飞机', '从', '中国', '到', '雅加达', '。'],
                'Li Ming flew from China to Jakarta.',
                'Li Ming naik pesawat dari Tiongkok ke Jakarta.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['李明', '坐', '飞机', '从', '中国', '到', '雅加达', '。'],
            'Li Ming flew from China to Jakarta.',
            'Li Ming naik pesawat dari Tiongkok ke Jakarta.',
          ),
          distractors: ['在', '做'],
        },
        {
          kind: K.NewWord,
          word: '机场',
          example: say(['我', '去', '机场', '。'], 'I am going to the airport.', 'Saya pergi ke bandara.'),
        },
        { kind: K.Listen, word: '机场', options: ['机场', '飞机', '学校'] },
        {
          kind: K.NewWord,
          word: '开车',
          example: say(['爸爸', '开车', '去', '机场', '。'], 'Dad drives to the airport.', 'Ayah menyetir ke bandara.'),
        },
        {
          kind: K.NewWord,
          word: '打车',
          example: say(['我', '打车', '去', '机场', '。'], 'I take a taxi to the airport.', 'Saya naik taksi ke bandara.'),
        },
        { kind: K.ChooseMeaning, word: '打车', options: ['打车', '开车', '坐'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '从', '哪儿', '来', '？'], 'Where are you from?', 'Kamu dari mana?'),
          options: [
            say(['我', '去', '机场', '。'], 'I am going to the airport.', 'Saya pergi ke bandara.'),
            say(['我', '坐', '飞机', '。'], 'I am taking a plane.', 'Saya naik pesawat.'),
            say(['我', '从', '印度尼西亚', '来', '。'], 'I come from Indonesia.', 'Saya datang dari Indonesia.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['爸爸', '开车', '去', '机场', '。'], 'Dad drives to the airport.', 'Ayah menyetir ke bandara.'),
          distractors: ['吃', '哪儿'],
        },
        { kind: K.Tone, word: '来', options: ['lāi', 'lái', 'lài'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '从', '家', '打车', '去', '机场', '。'],
            'I take a taxi from home to the airport.',
            'Saya naik taksi dari rumah ke bandara.',
          ),
        },
        { kind: K.Write, word: '从', char: '从' },
        { kind: K.Match, words: ['从', '到', '来', '打车', '机场'] },
      ],
    },
    {
      id: 'hsk1-u6-l3',
      title: { en: 'Which way?', id: 'Lewat mana?' },
      teaches: ['怎么', '走', '走路', '路', '车站', '站'],
      exercises: [
        {
          kind: K.NewWord,
          word: '怎么',
          example: say(['你', '怎么', '去', '学校', '？'], 'How do you get to school?', 'Bagaimana kamu pergi ke sekolah?'),
        },
        { kind: K.NewWord, word: '走', example: say(['怎么', '走', '？'], 'Which way do I go?', 'Lewat mana?') },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Asking how: 怎么 + verb', id: 'Bertanya cara: 怎么 + kata kerja' },
            pattern: '怎么 + verb',
            rule: {
              en: '怎么 goes right before the verb to ask how something is done. 怎么去？ asks how you travel; 怎么走？ asks for the way. Answer with 坐 + vehicle, 开车 or 打车.',
              id: '怎么 diletakkan tepat sebelum kata kerja untuk menanyakan cara. 怎么去？ menanyakan cara bepergian; 怎么走？ menanyakan jalannya. Jawab dengan 坐 + kendaraan, 开车, atau 打车.',
            },
            examples: [
              say(['你', '怎么', '去', '机场', '？'], 'How are you getting to the airport?', 'Bagaimana kamu pergi ke bandara?'),
              say(['我', '打车', '去', '。'], "I'm taking a taxi.", 'Saya naik taksi.'),
              say(
                ['去', '老师', '家', '怎么', '走', '？'],
                "How do I get to the teacher's home?",
                'Bagaimana jalan ke rumah guru?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '怎么', '去', '机场', '？'],
            'How are you getting to the airport?',
            'Bagaimana kamu pergi ke bandara?',
          ),
          distractors: ['什么', '哪儿'],
        },
        {
          kind: K.NewWord,
          word: '走路',
          example: say(['我', '走路', '去', '学校', '。'], 'I walk to school.', 'Saya jalan kaki ke sekolah.'),
        },
        {
          kind: K.NewWord,
          word: '路',
          example: say(['我', '不', '认识', '路', '。'], "I don't know the way.", 'Saya tidak tahu jalannya.'),
        },
        { kind: K.ChooseHanzi, word: '路', options: ['路', '走', '车'] },
        {
          kind: K.NewWord,
          word: '车站',
          example: say(['车站', '在', '哪儿', '？'], 'Where is the station?', 'Di mana stasiunnya?'),
        },
        { kind: K.NewWord, word: '站', example: say(['火车', '站'], 'train station', 'stasiun kereta') },
        { kind: K.Listen, word: '车站', options: ['车站', '汽车', '茶'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '怎么', '去', '车站', '？'],
            'How are you getting to the station?',
            'Bagaimana kamu pergi ke stasiun?',
          ),
          options: [
            say(['我', '走路', '去', '。'], "I'm walking.", 'Saya jalan kaki.'),
            say(['我', '去', '车站', '。'], "I'm going to the station.", 'Saya pergi ke stasiun.'),
            say(['车站', '很', '大', '。'], 'The station is big.', 'Stasiunnya besar.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['去', '火车', '站', '怎么', '走', '？'],
            'How do I get to the train station?',
            'Bagaimana jalan ke stasiun kereta?',
          ),
          distractors: ['什么', '坐'],
        },
        { kind: K.Tone, word: '走', options: ['zōu', 'zǒu', 'zòu'] },
        {
          kind: K.Speak,
          sentence: say(['我', '走路', '去', '车站', '。'], 'I walk to the station.', 'Saya jalan kaki ke stasiun.'),
        },
        { kind: K.Write, word: '走', char: '走' },
        { kind: K.Match, words: ['怎么', '走', '走路', '路', '车站'] },
      ],
    },
    {
      id: 'hsk1-u6-l4',
      title: { en: 'On the train', id: 'Di kereta' },
      teaches: ['车票', '上车', '下车', '车上', '路上'],
      exercises: [
        {
          kind: K.NewWord,
          word: '车票',
          example: say(['车票', '多少', '钱', '？'], 'How much is the ticket?', 'Tiketnya berapa?'),
        },
        {
          kind: K.NewWord,
          word: '上车',
          example: say(['丽娜', '在', '车站', '上车', '。'], 'Rina gets on at the station.', 'Rina naik di stasiun.'),
        },
        {
          kind: K.NewWord,
          word: '下车',
          example: say(['你', '在', '哪儿', '下车', '？'], 'Where do you get off?', 'Kamu turun di mana?'),
        },
        { kind: K.Listen, word: '上车', options: ['上车', '下车', '上课'] },
        {
          kind: K.Build,
          sentence: say(['你', '在', '哪儿', '下车', '？'], 'Where do you get off?', 'Kamu turun di mana?'),
          distractors: ['车上', '什么'],
        },
        {
          kind: K.NewWord,
          word: '车上',
          example: say(['李明', '在', '车上', '。'], 'Li Ming is on the train.', 'Li Ming ada di kereta.'),
        },
        { kind: K.ChooseMeaning, word: '车票', options: ['车票', '车站', '车上'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '在', '哪儿', '下车', '？'], 'Where do you get off?', 'Kamu turun di mana?'),
          options: [
            say(['我', '坐', '火车', '。'], "I'm taking the train.", 'Saya naik kereta.'),
            say(['我', '在', '火车', '站', '下车', '。'], 'I get off at the train station.', 'Saya turun di stasiun kereta.'),
            say(['车票', '十', '块', '钱', '。'], 'The ticket is 10 yuan.', 'Tiketnya 10 yuan.'),
          ],
          answer: 1,
        },
        { kind: K.NewWord, word: '路上', example: say(['我', '在', '路上', '。'], "I'm on my way.", 'Saya sedang di jalan.') },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '在', '哪儿', '？'], 'Where are you?', 'Kamu di mana?'),
          options: [
            say(['我', '在', '路上', '。'], "I'm on my way.", 'Saya sedang di jalan.'),
            say(['我', '要', '车票', '。'], 'I want a ticket.', 'Saya mau tiket.'),
            say(['我', '下车', '。'], "I'm getting off.", 'Saya turun.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['车票', '多少', '钱', '？'], 'How much is the ticket?', 'Tiketnya berapa?'),
          distractors: ['几', '个'],
        },
        { kind: K.Tone, word: '车票', options: ['chēpiāo', 'chēpiáo', 'chēpiào'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '在', '路上', '，', '你', '在', '哪儿', '？'],
            "I'm on my way. Where are you?",
            'Saya sedang di jalan. Kamu di mana?',
          ),
        },
        { kind: K.Write, word: '车票', char: '票' },
        { kind: K.Match, words: ['车票', '上车', '下车', '车上', '路上'] },
      ],
    },
    {
      id: 'hsk1-u6-l5',
      title: { en: 'Reading the map', id: 'Membaca peta' },
      teaches: ['地图', '前边', '后边', '左边', '右边'],
      exercises: [
        {
          kind: K.NewWord,
          word: '地图',
          example: say(['这', '是', '雅加达', '地图', '。'], 'This is a map of Jakarta.', 'Ini peta Jakarta.'),
        },
        {
          kind: K.NewWord,
          word: '前边',
          example: say(['车站', '在', '前边', '。'], 'The station is up ahead.', 'Stasiunnya di depan.'),
        },
        {
          kind: K.NewWord,
          word: '后边',
          example: say(
            ['饭店', '在', '学校', '后边', '。'],
            'The restaurant is behind the school.',
            'Restorannya di belakang sekolah.',
          ),
        },
        { kind: K.Listen, word: '后边', options: ['后边', '前边', '下午'] },
        { kind: K.NewWord, word: '左边' },
        { kind: K.NewWord, word: '右边' },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Saying where: 在 + place + direction', id: 'Menyebut letak: 在 + tempat + arah' },
            pattern: 'A + 在 + B + 前边/后边/左边/右边',
            rule: {
              en: 'To say where A is, use A 在 + landmark + direction word. The landmark comes first: 学校前边 is "in front of the school". With no landmark, the direction starts from you: 车站在前边.',
              id: 'Untuk menyebut letak A, pakai A 在 + patokan + kata arah. Patokan disebut dulu: 学校前边 artinya "di depan sekolah". Tanpa patokan, arahnya dari posisi kita: 车站在前边.',
            },
            examples: [
              say(
                ['饭店', '在', '学校', '后边', '。'],
                'The restaurant is behind the school.',
                'Restorannya di belakang sekolah.',
              ),
              say(['车站', '在', '前边', '。'], 'The station is up ahead.', 'Stasiunnya di depan.'),
              say(
                ['老师', '家', '在', '饭店', '右边', '。'],
                "The teacher's home is to the right of the restaurant.",
                'Rumah guru di sebelah kanan restoran.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['车站', '在', '学校', '前边', '。'],
            'The station is in front of the school.',
            'Stasiunnya di depan sekolah.',
          ),
          distractors: ['哪儿', '有'],
        },
        { kind: K.ChooseMeaning, word: '左边', options: ['左边', '右边', '前边'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['饭店', '在', '哪儿', '？'], 'Where is the restaurant?', 'Restorannya di mana?'),
          options: [
            say(['我', '在', '饭店', '。'], "I'm at the restaurant.", 'Saya di restoran.'),
            say(['我', '想', '去', '饭店', '。'], 'I want to go to the restaurant.', 'Saya ingin pergi ke restoran.'),
            say(
              ['饭店', '在', '车站', '左边', '。'],
              'The restaurant is to the left of the station.',
              'Restorannya di sebelah kiri stasiun.',
            ),
          ],
          answer: 2,
        },
        { kind: K.ChooseHanzi, word: '右边', options: ['右边', '左边', '后边'] },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '家', '在', '饭店', '右边', '。'],
            "The teacher's home is to the right of the restaurant.",
            'Rumah guru di sebelah kanan restoran.',
          ),
          distractors: ['是', '坐'],
        },
        { kind: K.Tone, word: '左边', options: ['zuōbian', 'zuóbian', 'zuǒbian'] },
        {
          kind: K.Speak,
          sentence: say(
            ['车站', '在', '饭店', '后边', '。'],
            'The station is behind the restaurant.',
            'Stasiunnya di belakang restoran.',
          ),
        },
        { kind: K.Write, word: '左边', char: '左' },
        { kind: K.Match, words: ['地图', '前边', '后边', '左边', '右边'] },
      ],
    },
    {
      id: 'hsk1-u6-l6',
      title: { en: 'Almost there', id: 'Hampir sampai' },
      teaches: ['马路', '路口', '旁边', '远'],
      exercises: [
        { kind: K.NewWord, word: '马路' },
        {
          kind: K.NewWord,
          word: '路口',
          example: say(['我', '在', '路口', '下车', '。'], "I'll get out at the crossroads.", 'Saya turun di persimpangan.'),
        },
        { kind: K.ChooseHanzi, word: '马路', options: ['马路', '路口', '走路'] },
        {
          kind: K.NewWord,
          word: '旁边',
          example: say(
            ['老师', '家', '在', '饭店', '旁边', '。'],
            "The teacher's home is next to a restaurant.",
            'Rumah guru di samping restoran.',
          ),
        },
        { kind: K.Listen, word: '旁边', options: ['旁边', '前边', '马路'] },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '家', '在', '路口', '旁边', '。'],
            "The teacher's home is by the crossroads.",
            'Rumah guru di dekat persimpangan.',
          ),
          distractors: ['哪儿', '是'],
        },
        {
          kind: K.NewWord,
          word: '远',
          example: say(['老师', '家', '不', '远', '。'], "The teacher's home isn't far.", 'Rumah guru tidak jauh.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Far or not far: 很远 / 不远', id: 'Jauh atau tidak: 很远 / 不远' },
            pattern: '从 A 到 B + 很远 / 不远 / 远吗？',
            rule: {
              en: '远 describes a place, so like 高兴 it takes 很 in a plain statement: 很远. Say 不远 for "not far" and ask with 远吗？ Use 从…到… to name the two places.',
              id: '远 adalah kata sifat, jadi seperti 高兴, dalam kalimat biasa memakai 很: 很远. Katakan 不远 untuk "tidak jauh" dan bertanya dengan 远吗？ Pakai 从…到… untuk menyebut kedua tempat.',
            },
            examples: [
              say(
                ['从', '雅加达', '到', '中国', '很', '远', '。'],
                'It is a long way from Jakarta to China.',
                'Dari Jakarta ke Tiongkok jauh sekali.',
              ),
              say(
                ['从', '车站', '到', '老师', '家', '不', '远', '。'],
                "It isn't far from the station to the teacher's home.",
                'Dari stasiun ke rumah guru tidak jauh.',
              ),
              say(['机场', '远', '吗', '？'], 'Is the airport far?', 'Bandaranya jauh?'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['从', '车站', '到', '老师', '家', '不', '远', '。'],
            "It isn't far from the station to the teacher's home.",
            'Dari stasiun ke rumah guru tidak jauh.',
          ),
          distractors: ['在', '有'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['从', '你', '家', '到', '学校', '远', '吗', '？'],
            'Is it far from your home to school?',
            'Dari rumahmu ke sekolah jauh?',
          ),
          options: [
            say(
              ['我', '家', '有', '五', '口', '人', '。'],
              'There are five people in my family.',
              'Keluarga saya ada lima orang.',
            ),
            say(['不', '远', '，', '我', '走路', '去', '。'], "It's not far. I walk.", 'Tidak jauh, saya jalan kaki.'),
            say(['我', '坐', '飞机', '。'], "I'm taking a plane.", 'Saya naik pesawat.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '远', options: ['yuān', 'yuán', 'yuǎn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['老师', '家', '在', '饭店', '旁边', '，', '不', '远', '。'],
            "The teacher's home is next to the restaurant. It's not far.",
            'Rumah guru di samping restoran, tidak jauh.',
          ),
        },
        { kind: K.Write, word: '远', char: '远' },
        { kind: K.Match, words: ['马路', '路口', '旁边', '远', '地图'] },
      ],
    },
    {
      id: 'hsk1-u6-review',
      title: { en: 'Getting around review', id: 'Ulasan bepergian' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '飞机', options: ['飞机', '机场', '火车'] },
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
            say(['我', '从', '印度尼西亚', '来', '。'], 'I come from Indonesia.', 'Saya datang dari Indonesia.'),
            say(['我', '坐', '火车', '来', '。'], "I'm coming by train.", 'Saya datang naik kereta.'),
            say(['车站', '在', '前边', '。'], 'The station is up ahead.', 'Stasiunnya di depan.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseMeaning, word: '下车', options: ['下车', '上车', '车上'] },
        {
          kind: K.Build,
          sentence: say(['去', '机场', '怎么', '走', '？'], 'How do I get to the airport?', 'Bagaimana jalan ke bandara?'),
          distractors: ['什么', '坐'],
        },
        { kind: K.ChooseHanzi, word: '地图', options: ['地图', '路口', '机场'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['车站', '在', '哪儿', '？'], 'Where is the station?', 'Stasiunnya di mana?'),
          options: [
            say(['我', '去', '车站', '。'], "I'm going to the station.", 'Saya pergi ke stasiun.'),
            say(['我', '坐', '汽车', '。'], "I'm going by car.", 'Saya naik mobil.'),
            say(['车站', '在', '学校', '旁边', '。'], 'The station is next to the school.', 'Stasiunnya di samping sekolah.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '飞机', options: ['fēijī', 'féijī', 'fěijī'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '从', '家', '打车', '到', '机场', '。'],
            'I take a taxi from home to the airport.',
            'Saya naik taksi dari rumah ke bandara.',
          ),
          distractors: ['做', '有'],
        },
        { kind: K.Listen, word: '远', options: ['远', '路', '有'] },
        {
          kind: K.Speak,
          sentence: say(
            ['从', '家', '到', '学校', '不', '远', '，', '我', '走路', '去', '。'],
            "It isn't far from home to school, so I walk.",
            'Dari rumah ke sekolah tidak jauh, saya jalan kaki.',
          ),
        },
        { kind: K.Write, word: '走路', char: '路' },
        { kind: K.Match, words: ['坐', '打车', '开车', '走路', '地图'] },
      ],
    },
  ],
};
