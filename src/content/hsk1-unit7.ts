import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT7 teaches rooms and everyday things, place phrases (桌子上),
 * existential sentences with 有 and 是, the measure words 本, 只 and 家,
 * 这个/那个/哪个, and 它/它们 for pets. Story: Rina and Li Ming visit Teacher
 * Wang at home, meet his cat and dog, and go to the bookstore outside.
 * Grammar cards cite the 2025 HSK 3.0 level-1 grammar numbers. All text is original.
 */
export const HSK1_UNIT7: Unit = {
  id: 'hsk1-u7',
  level: 1,
  title: { en: 'Rooms, things & pets', id: 'Ruangan, barang & hewan peliharaan' },
  scene: {
    en: 'Say what is in a room and where things are, talk about pets and look for something',
    id: 'Menyebut isi ruangan dan letak barang, membicarakan hewan peliharaan, dan mencari sesuatu',
  },
  goal: {
    en: 'I can say what is in a room and where things are, and talk about pets.',
    id: 'Saya bisa menyebutkan isi sebuah ruangan dan letak barang, serta bercerita tentang hewan peliharaan.',
  },
  emblem: '房间',
  lessons: [
    {
      id: 'hsk1-u7-l1',
      title: { en: "Teacher Wang's room", id: 'Kamar Guru Wang' },
      teaches: ['房间', '桌子', '椅子', '上', '下', '里'],
      exercises: [
        {
          kind: K.NewWord,
          word: '房间',
          example: say(
            ['老师', '家', '有', '三', '个', '房间', '。'],
            "Teacher Wang's home has three rooms.",
            'Rumah Guru Wang punya tiga kamar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '桌子',
          example: say(
            ['房间', '很', '大', '，', '桌子', '也', '很', '大', '。'],
            'The room is big, and so is the desk.',
            'Kamarnya besar, mejanya juga besar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '椅子',
          example: say(['这', '是', '老师', '的', '椅子', '。'], "This is Teacher Wang's chair.", 'Ini kursi Guru Wang.'),
        },
        { kind: K.Listen, word: '椅子', options: ['椅子', '桌子', '医生'] },
        { kind: K.NewWord, word: '上', example: say(['桌子', '上'], 'on the table', 'di atas meja') },
        { kind: K.NewWord, word: '下', example: say(['椅子', '下'], 'under the chair', 'di bawah kursi') },
        { kind: K.NewWord, word: '里', example: say(['房间', '里'], 'in the room', 'di dalam kamar') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 34〕Place phrases: noun + 上/下/里', id: '〔一级 34〕Frasa tempat: kata benda + 上/下/里' },
            pattern: 'thing + 上 / 下 / 里',
            rule: {
              en: 'Put 上 (on), 下 (under) or 里 (in) after a noun to make a place: 桌子上 "on the table", 椅子下 "under the chair", 房间里 "in the room". The position word comes after the noun, the opposite of English.',
              id: 'Letakkan 上 (di atas), 下 (di bawah) atau 里 (di dalam) setelah kata benda untuk menyebut tempat: 桌子上 "di atas meja", 椅子下 "di bawah kursi", 房间里 "di dalam kamar". Kata posisi diletakkan setelah kata benda, kebalikan dari bahasa Indonesia.',
            },
            examples: [
              say(['茶', '在', '桌子', '上', '。'], 'The tea is on the table.', 'Tehnya ada di atas meja.'),
              say(['老师', '在', '房间', '里', '。'], 'Teacher Wang is in the room.', 'Guru Wang ada di dalam kamar.'),
              say(['我', '的', '水', '在', '椅子', '下', '。'], 'My water is under the chair.', 'Air saya ada di bawah kursi.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '下', options: ['上', '下', '里'] },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '的', '茶', '在', '桌子', '上', '。'],
            "Teacher Wang's tea is on the table.",
            'Teh Guru Wang ada di atas meja.',
          ),
          distractors: ['下', '有'],
        },
        { kind: K.ChooseHanzi, word: '椅子', options: ['椅子', '桌子', '房间'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['老师', '在', '哪儿', '？'], 'Where is Teacher Wang?', 'Guru Wang di mana?'),
          options: [
            say(['老师', '在', '房间', '里', '。'], 'Teacher Wang is in the room.', 'Guru Wang ada di dalam kamar.'),
            say(['老师', '很', '高兴', '。'], 'Teacher Wang is happy.', 'Guru Wang senang.'),
            say(['这', '是', '老师', '的', '桌子', '。'], "This is Teacher Wang's desk.", 'Ini meja Guru Wang.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['李明', '在', '房间', '里', '。'], 'Li Ming is in the room.', 'Li Ming ada di dalam kamar.'),
          distractors: ['上', '是'],
        },
        { kind: K.Tone, word: '里', options: ['lī', 'lí', 'lǐ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['老师', '的', '茶', '在', '桌子', '上', '。'],
            "Teacher Wang's tea is on the table.",
            'Teh Guru Wang ada di atas meja.',
          ),
        },
        { kind: K.Write, word: '上', char: '上' },
        { kind: K.Match, words: ['房间', '桌子', '椅子', '上', '下'] },
      ],
    },
    {
      id: 'hsk1-u7-l2',
      title: { en: "What's on the table?", id: 'Ada apa di atas meja?' },
      teaches: ['书', '本', '电脑', '东西', '手机'],
      exercises: [
        {
          kind: K.NewWord,
          word: '书',
          example: say(['这', '是', '老师', '的', '书', '。'], "This is Teacher Wang's book.", 'Ini buku Guru Wang.'),
        },
        { kind: K.NewWord, word: '本', example: say(['一', '本', '书'], 'a book', 'sebuah buku') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 12〕Counting books with 本', id: '〔一级 12〕Menghitung buku dengan 本' },
            pattern: 'number + 本 + 书',
            rule: {
              en: 'Books are counted with 本, not 个. Use 两 for two: 两本书. Ask "how many" with 几本.',
              id: 'Buku dihitung dengan 本, bukan 个. Pakai 两 untuk dua: 两本书. Tanyakan "berapa" dengan 几本.',
            },
            examples: [
              say(['我', '有', '三', '本', '书', '。'], 'I have three books.', 'Saya punya tiga buku.'),
              say(['你', '有', '几', '本', '书', '？'], 'How many books do you have?', 'Kamu punya berapa buku?'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '电脑',
          example: say(['电脑', '在', '桌子', '上', '。'], 'The computer is on the desk.', 'Komputernya ada di atas meja.'),
        },
        {
          kind: K.NewWord,
          word: '东西',
          example: say(['我', '想', '买', '东西', '。'], 'I want to buy some things.', 'Saya ingin membeli barang.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔一级 55〕What is there: place + 有 + number + thing',
              id: '〔一级 55〕Ada apa di sana: tempat + 有 + jumlah + benda',
            },
            pattern: 'place + 有 + number + measure + thing',
            rule: {
              en: 'To say what is at a place, start with the place, then 有, then how many and what: 桌子上有一本书 "There is a book on the table." Ask with 什么: 桌子上有什么？ Say 没有 for "there isn\'t".',
              id: 'Untuk menyebut apa yang ada di suatu tempat, mulai dengan tempatnya, lalu 有, lalu jumlah dan bendanya: 桌子上有一本书 "Ada sebuah buku di atas meja." Bertanyalah dengan 什么: 桌子上有什么？ Katakan 没有 untuk "tidak ada".',
            },
            examples: [
              say(
                ['桌子', '上', '有', '两', '本', '书', '。'],
                'There are two books on the table.',
                'Ada dua buku di atas meja.',
              ),
              say(
                ['房间', '里', '有', '三', '个', '人', '。'],
                'There are three people in the room.',
                'Ada tiga orang di dalam kamar.',
              ),
              say(['桌子', '上', '有', '什么', '？'], "What's on the table?", 'Ada apa di atas meja?'),
            ],
          },
        },
        { kind: K.Listen, word: '电脑', options: ['电脑', '东西', '多少'] },
        {
          kind: K.NewWord,
          word: '手机',
          example: say(['我', '的', '手机', '在', '哪儿', '？'], 'Where is my phone?', 'Ponsel saya di mana?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 54〕What it is: place + 是 + thing', id: '〔一级 54〕Apa itu: tempat + 是 + benda' },
            pattern: 'place + 是 + thing',
            rule: {
              en: 'Use 是 instead of 有 to say what exactly is at a place: 桌子上是老师的书 "What\'s on the table is Teacher Wang\'s book." 有 tells you something is there; 是 tells you what it is.',
              id: 'Pakai 是 sebagai ganti 有 untuk menyebut benda apa persisnya yang ada di suatu tempat: 桌子上是老师的书 "Yang di atas meja itu buku Guru Wang." 有 memberi tahu ada sesuatu; 是 memberi tahu benda apa itu.',
            },
            examples: [
              say(
                ['桌子', '上', '是', '老师', '的', '书', '。'],
                "What's on the table is Teacher Wang's book.",
                'Yang di atas meja itu buku Guru Wang.',
              ),
              say(
                ['椅子', '上', '是', '我', '的', '手机', '。'],
                "That's my phone on the chair.",
                'Yang di atas kursi itu ponsel saya.',
              ),
            ],
          },
        },
        { kind: K.ChooseHanzi, word: '本', options: ['本', '杯', '个'] },
        {
          kind: K.Build,
          sentence: say(
            ['桌子', '上', '有', '两', '本', '书', '。'],
            'There are two books on the table.',
            'Ada dua buku di atas meja.',
          ),
          distractors: ['个', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['桌子', '上', '有', '什么', '？'], "What's on the table?", 'Ada apa di atas meja?'),
          options: [
            say(
              ['桌子', '上', '有', '一', '杯', '茶', '。'],
              'There is a cup of tea on the table.',
              'Ada secangkir teh di atas meja.',
            ),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(['桌子', '很', '大', '。'], 'The table is big.', 'Mejanya besar.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '东西', options: ['东西', '书', '手机'] },
        {
          kind: K.Build,
          sentence: say(
            ['椅子', '上', '是', '我', '的', '手机', '。'],
            "That's my phone on the chair.",
            'Yang di atas kursi itu ponsel saya.',
          ),
          distractors: ['在', '下'],
        },
        { kind: K.Tone, word: '书', options: ['shū', 'shú', 'shǔ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['桌子', '上', '有', '一', '本', '书', '和', '两', '杯', '茶', '。'],
            'There is a book and two cups of tea on the table.',
            'Ada sebuah buku dan dua cangkir teh di atas meja.',
          ),
        },
        { kind: K.Write, word: '书', char: '书' },
        { kind: K.Match, words: ['书', '本', '东西', '电脑', '手机'] },
      ],
    },
    {
      id: 'hsk1-u7-l3',
      title: { en: 'This one or that one?', id: 'Yang ini atau yang itu?' },
      teaches: ['这个', '那个', '哪个', '电视', '开'],
      exercises: [
        {
          kind: K.NewWord,
          word: '这个',
          example: say(['这个', '手机', '很', '小', '。'], 'This phone is small.', 'Ponsel ini kecil.'),
        },
        {
          kind: K.NewWord,
          word: '那个',
          example: say(['那个', '电脑', '很', '大', '。'], 'That computer is big.', 'Komputer itu besar.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 10〕这个 and 那个', id: '〔一级 10〕这个 dan 那个' },
            pattern: '这个 / 那个 + thing',
            rule: {
              en: '这个 "this one" points at something near you, 那个 "that one" at something further away. Put a noun after them (这个手机) or use them alone (那个是我的手机). To ask "which one?", use 哪个.',
              id: '这个 "yang ini" menunjuk benda yang dekat, 那个 "yang itu" menunjuk benda yang lebih jauh. Letakkan kata benda setelahnya (这个手机) atau pakai sendiri (那个是我的手机). Untuk bertanya "yang mana?", pakai 哪个.',
            },
            examples: [
              say(['这个', '是', '我', '的', '手机', '。'], 'This one is my phone.', 'Yang ini ponsel saya.'),
              say(['那个', '人', '是', '我', '的', '老师', '。'], 'That person is my teacher.', 'Orang itu guru saya.'),
              say(['哪个', '是', '你', '的', '手机', '？'], 'Which one is your phone?', 'Yang mana ponselmu?'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '哪个',
          example: say(['哪个', '是', '你', '的', '手机', '？'], 'Which one is your phone?', 'Yang mana ponselmu?'),
        },
        { kind: K.Listen, word: '那个', options: ['那个', '哪个', '这个'] },
        {
          kind: K.Build,
          sentence: say(['这个', '手机', '多少', '钱', '？'], 'How much is this phone?', 'Ponsel ini berapa harganya?'),
          distractors: ['哪个', '几'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['哪个', '是', '你', '的', '手机', '？'], 'Which one is your phone?', 'Yang mana ponselmu?'),
          options: [
            say(['这个', '是', '我', '的', '手机', '。'], 'This one is my phone.', 'Yang ini ponsel saya.'),
            say(['我', '想', '买', '手机', '。'], 'I want to buy a phone.', 'Saya ingin membeli ponsel.'),
            say(['我', '不', '喜欢', '喝', '茶', '。'], "I don't like drinking tea.", 'Saya tidak suka minum teh.'),
          ],
          answer: 0,
        },
        {
          kind: K.NewWord,
          word: '电视',
          example: say(['房间', '里', '有', '电视', '。'], 'There is a TV in the room.', 'Ada televisi di dalam kamar.'),
        },
        {
          kind: K.NewWord,
          word: '开',
          example: say(['我', '开', '电视', '。'], 'I turn on the TV.', 'Saya menyalakan televisi.'),
        },
        { kind: K.ChooseMeaning, word: '开', options: ['开', '买', '做'] },
        {
          kind: K.Build,
          sentence: say(['我', '想', '开', '电视', '。'], 'I want to turn on the TV.', 'Saya ingin menyalakan televisi.'),
          distractors: ['那个', '是'],
        },
        { kind: K.ChooseHanzi, word: '哪个', options: ['哪个', '那个', '这个'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '想', '开', '电视', '吗', '？'], 'Do you want to turn on the TV?', 'Kamu mau menyalakan televisi?'),
          options: [
            say(['不', '想', '，', '我', '想', '喝', '茶', '。'], "No, I'd like some tea.", 'Tidak, saya mau minum teh.'),
            say(['电视', '在', '房间', '里', '。'], 'The TV is in the room.', 'Televisinya ada di dalam kamar.'),
            say(['那个', '是', '我', '的', '手机', '。'], 'That one is my phone.', 'Yang itu ponsel saya.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '开', options: ['kāi', 'kái', 'kǎi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这个', '是', '我', '的', '电脑', '，', '那个', '是', '老师', '的', '电脑', '。'],
            "This one is my computer; that one is Teacher Wang's computer.",
            'Yang ini komputer saya, yang itu komputer Guru Wang.',
          ),
        },
        { kind: K.Write, word: '开', char: '开' },
        { kind: K.Match, words: ['这个', '那个', '哪个', '电视', '开'] },
      ],
    },
    {
      id: 'hsk1-u7-l4',
      title: { en: "Teacher Wang's pets", id: 'Hewan peliharaan Guru Wang' },
      teaches: ['猫', '狗', '只', '它', '它们'],
      exercises: [
        {
          kind: K.NewWord,
          word: '猫',
          example: say(['老师', '家', '有', '猫', '。'], 'Teacher Wang has a cat.', 'Guru Wang punya kucing.'),
        },
        {
          kind: K.NewWord,
          word: '狗',
          example: say(['李明', '喜欢', '狗', '。'], 'Li Ming likes dogs.', 'Li Ming suka anjing.'),
        },
        { kind: K.NewWord, word: '只', example: say(['一', '只', '猫'], 'a cat', 'seekor kucing') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 12〕Counting animals with 只', id: '〔一级 12〕Menghitung hewan dengan 只' },
            pattern: 'number + 只 + animal',
            rule: {
              en: 'Cats, dogs and many other animals are counted with 只: 一只猫, 两只狗. Remember: books take 本, people take 个.',
              id: 'Kucing, anjing dan banyak hewan lain dihitung dengan 只: 一只猫, 两只狗. Ingat: buku memakai 本, orang memakai 个.',
            },
            examples: [
              say(['老师', '家', '有', '两', '只', '猫', '。'], 'Teacher Wang has two cats.', 'Guru Wang punya dua ekor kucing.'),
              say(
                ['桌子', '下', '有', '一', '只', '狗', '。'],
                'There is a dog under the table.',
                'Ada seekor anjing di bawah meja.',
              ),
            ],
          },
        },
        { kind: K.ChooseHanzi, word: '只', options: ['只', '本', '个'] },
        {
          kind: K.NewWord,
          word: '它',
          example: say(['它', '是', '老师', '的', '猫', '。'], "It's Teacher Wang's cat.", 'Itu kucing Guru Wang.'),
        },
        {
          kind: K.NewWord,
          word: '它们',
          example: say(['它们', '都', '很', '小', '。'], "They're both small.", 'Mereka berdua kecil.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 9〕它 and 它们', id: '〔一级 9〕它 dan 它们' },
            pattern: '它 (it) · 它们 (they)',
            rule: {
              en: '它 means "it" and is used for animals and things. It sounds exactly like 他 and 她 (tā); only the character is different. Add 们 for more than one: 它们 "they".',
              id: '它 berarti "ia/itu" dan dipakai untuk hewan dan benda. Bunyinya sama persis dengan 他 dan 她 (tā); hanya hurufnya yang berbeda. Tambahkan 们 untuk lebih dari satu: 它们 "mereka".',
            },
            examples: [
              say(['它', '在', '椅子', '下', '。'], "It's under the chair.", 'Ia ada di bawah kursi.'),
              say(['它们', '是', '老师', '的', '猫', '。'], "They are Teacher Wang's cats.", 'Mereka kucing-kucing Guru Wang.'),
            ],
          },
        },
        { kind: K.Listen, word: '猫', options: ['猫', '买', '米饭'] },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '家', '有', '两', '只', '猫', '。'],
            'Teacher Wang has two cats.',
            'Guru Wang punya dua ekor kucing.',
          ),
          distractors: ['个', '本'],
        },
        { kind: K.ChooseMeaning, word: '它们', options: ['它们', '它', '他'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '家', '有', '狗', '吗', '？'], 'Do you have a dog at home?', 'Di rumahmu ada anjing?'),
          options: [
            say(
              ['有', '，', '我', '家', '有', '一', '只', '狗', '。'],
              'Yes, we have a dog.',
              'Ada, di rumah saya ada seekor anjing.',
            ),
            say(['它', '在', '桌子', '上', '。'], "It's on the table.", 'Ia ada di atas meja.'),
            say(['我', '家', '有', '三', '本', '书', '。'], 'There are three books at my home.', 'Di rumah saya ada tiga buku.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['它们', '都', '在', '桌子', '下', '。'],
            "They're both under the table.",
            'Mereka berdua ada di bawah meja.',
          ),
          distractors: ['它', '有'],
        },
        { kind: K.ChooseHanzi, word: '狗', options: ['狗', '猫', '书'] },
        { kind: K.Tone, word: '狗', options: ['gōu', 'góu', 'gǒu'] },
        {
          kind: K.Speak,
          sentence: say(
            ['老师', '家', '有', '一', '只', '猫', '和', '一', '只', '狗', '。'],
            'Teacher Wang has a cat and a dog.',
            'Guru Wang punya seekor kucing dan seekor anjing.',
          ),
        },
        { kind: K.Write, word: '狗', char: '狗' },
        { kind: K.Match, words: ['猫', '狗', '只', '它', '它们'] },
      ],
    },
    {
      id: 'hsk1-u7-l5',
      title: { en: 'Looking for the cat', id: 'Mencari kucing' },
      teaches: ['找', '外边', '书店', '读书'],
      exercises: [
        {
          kind: K.NewWord,
          word: '找',
          example: say(
            ['老师', '找', '他', '的', '猫', '。'],
            'Teacher Wang is looking for his cat.',
            'Guru Wang sedang mencari kucingnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '外边',
          example: say(['猫', '在', '外边', '。'], 'The cat is outside.', 'Kucingnya ada di luar.'),
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '找', '什么', '？'], 'What are you looking for?', 'Kamu mencari apa?'),
          options: [
            say(['我', '找', '我', '的', '手机', '。'], "I'm looking for my phone.", 'Saya mencari ponsel saya.'),
            say(['我', '的', '手机', '很', '小', '。'], 'My phone is small.', 'Ponsel saya kecil.'),
            say(['我', '去', '学校', '。'], "I'm going to school.", 'Saya pergi ke sekolah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['你', '找', '什么', '？'], 'What are you looking for?', 'Kamu mencari apa?'),
          distractors: ['开', '有'],
        },
        {
          kind: K.NewWord,
          word: '书店',
          example: say(
            ['外边', '有', '一', '家', '书店', '。'],
            'There is a bookstore outside.',
            'Di luar ada sebuah toko buku.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 12〕Counting shops with 家', id: '〔一级 12〕Menghitung toko dengan 家' },
            pattern: 'number + 家 + shop or restaurant',
            rule: {
              en: '家 is also the measure word for shops and restaurants: 一家书店, 两家饭店. You already know 家 as "home"; here it only counts.',
              id: '家 juga kata penggolong untuk toko dan restoran: 一家书店, 两家饭店. Kamu sudah tahu 家 artinya "rumah"; di sini 家 hanya untuk menghitung.',
            },
            examples: [
              say(['外边', '有', '一', '家', '饭店', '。'], 'There is a restaurant outside.', 'Di luar ada sebuah restoran.'),
              say(['这', '家', '书店', '很', '大', '。'], 'This bookstore is big.', 'Toko buku ini besar.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '读书',
          example: say(['李明', '很', '喜欢', '读书', '。'], 'Li Ming loves reading.', 'Li Ming sangat suka membaca buku.'),
        },
        { kind: K.Listen, word: '书店', options: ['书店', '手机', '学生'] },
        { kind: K.ChooseMeaning, word: '外边', options: ['外边', '里', '上'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '想', '去', '书店', '买', '书', '。'],
            'I want to go to the bookstore to buy books.',
            'Saya ingin pergi ke toko buku untuk membeli buku.',
          ),
          distractors: ['家', '本'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喜欢', '读书', '吗', '？'], 'Do you like reading?', 'Kamu suka membaca buku?'),
          options: [
            say(['我', '很', '喜欢', '。'], 'I really like it.', 'Saya sangat suka.'),
            say(['书店', '在', '外边', '。'], 'The bookstore is outside.', 'Toko bukunya di luar.'),
            say(['我', '有', '一', '只', '猫', '。'], 'I have a cat.', 'Saya punya seekor kucing.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '找', options: ['找', '开', '只'] },
        {
          kind: K.Build,
          sentence: say(
            ['外边', '有', '一', '家', '书店', '。'],
            'There is a bookstore outside.',
            'Di luar ada sebuah toko buku.',
          ),
          distractors: ['本', '是'],
        },
        { kind: K.Tone, word: '找', options: ['zhāo', 'zháo', 'zhǎo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '找', '我', '的', '猫', '，', '它', '在', '外边', '吗', '？'],
            "I'm looking for my cat. Is it outside?",
            'Saya mencari kucing saya. Apakah ia di luar?',
          ),
        },
        { kind: K.Write, word: '找', char: '找' },
        { kind: K.Match, words: ['找', '外边', '书店', '读书', '东西'] },
      ],
    },
    {
      id: 'hsk1-u7-review',
      title: { en: 'Rooms & pets review', id: 'Ulasan ruangan & hewan' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '椅子', options: ['椅子', '医生', '房间'] },
        {
          kind: K.Build,
          sentence: say(
            ['桌子', '上', '有', '电脑', '和', '书', '。'],
            'There is a computer and a book on the desk.',
            'Ada komputer dan buku di atas meja.',
          ),
          distractors: ['在', '个'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '的', '手机', '在', '哪儿', '？'], 'Where is your phone?', 'Ponselmu di mana?'),
          options: [
            say(['我', '的', '手机', '在', '椅子', '上', '。'], 'My phone is on the chair.', 'Ponsel saya ada di atas kursi.'),
            say(['我', '有', '两', '只', '猫', '。'], 'I have two cats.', 'Saya punya dua ekor kucing.'),
            say(['这个', '手机', '很', '小', '。'], 'This phone is small.', 'Ponsel ini kecil.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '里', options: ['里', '下', '外边'] },
        {
          kind: K.Build,
          sentence: say(
            ['那个', '房间', '里', '有', '两', '只', '狗', '。'],
            'There are two dogs in that room.',
            'Ada dua ekor anjing di dalam kamar itu.',
          ),
          distractors: ['本', '是'],
        },
        { kind: K.Tone, word: '猫', options: ['māo', 'máo', 'mǎo'] },
        { kind: K.ChooseHanzi, word: '书店', options: ['书店', '饭店', '学校'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['桌子', '下', '是', '什么', '？'], "What's that under the table?", 'Apa itu di bawah meja?'),
          options: [
            say(['是', '一', '只', '猫', '。'], "It's a cat.", 'Itu seekor kucing.'),
            say(['桌子', '很', '大', '。'], 'The table is big.', 'Mejanya besar.'),
            say(['我', '喜欢', '读书', '。'], 'I like reading.', 'Saya suka membaca buku.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['哪个', '是', '老师', '的', '电脑', '？'],
            "Which one is Teacher Wang's computer?",
            'Yang mana komputer Guru Wang?',
          ),
          distractors: ['只', '有'],
        },
        { kind: K.Listen, word: '只', options: ['只', '找', '书'] },
        { kind: K.ChooseMeaning, word: '开', options: ['开', '找', '读书'] },
        {
          kind: K.Speak,
          sentence: say(
            ['老师', '家', '有', '一', '只', '猫', '，', '它', '很', '小', '。'],
            "Teacher Wang has a cat. It's small.",
            'Guru Wang punya seekor kucing. Ia kecil.',
          ),
        },
        { kind: K.Write, word: '桌子', char: '桌' },
        { kind: K.Match, words: ['房间', '东西', '电视', '它们', '读书'] },
      ],
    },
  ],
};
