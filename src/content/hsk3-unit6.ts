import { HSK3_U6_TEXT } from './hsk3-text/u6';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

const shopNearby = say(['小区', '附近', '有', '一', '个', '超市', '。'], "There's a supermarket near the estate.", 'Ada supermarket di dekat kompleks.');
const liftUp = say(['我们', '坐', '电梯', '上去', '吧', '。'], "Let's take the lift up.", 'Ayo kita naik lift.');
const sofaHere = say(['请', '把', '沙发', '放', '在', '这儿', '。'], 'Please put the sofa here.', 'Tolong taruh sofanya di sini.');
const familyMovedIn = say(['楼', '上', '搬', '来', '了', '一', '家', '人', '。'], 'A family has moved in upstairs.', 'Satu keluarga pindah ke lantai atas.');

/**
 * HSK3_UNIT6 teaches words for homes, housing estates and neighbours.
 * Story: Rina's family moves to a flat in a new housing estate in Jakarta;
 * a new family moves in upstairs and the auntie next door invites them over.
 * Grammar: 三级 160 (层), 202 (a verb phrase as subject), 226 and 227
 * (something appears in or disappears from a place); 把 (三级 215, 217) is reused.
 * Uses 2025 level 1–2 words, level-3 words planned for HSK 3 units 1–5 and
 * this unit's words. All text is original.
 */
export const HSK3_UNIT6: Unit = {
  id: 'hsk3-u6',
  level: 3,
  title: { en: 'Moving house', id: 'Pindah rumah' },
  scene: {
    en: 'Move into a new flat, describe the estate and meet the neighbours',
    id: 'Pindah ke rumah baru, menjelaskan kompleks, dan berkenalan dengan tetangga',
  },
  goal: {
    en: 'I can talk about moving house, describe a new flat and meet the neighbours.',
    id: 'Saya bisa bercerita tentang pindah rumah, menggambarkan apartemen baru, dan berkenalan dengan tetangga.',
  },
  emblem: '搬家',
  lessons: [
    {
      id: 'hsk3-u6-l1',
      title: { en: 'We’re moving!', id: 'Kami pindah!' },
      teaches: ['搬家', '搬', '房子', '小区', '附近', '方便'],
      exercises: [
        { kind: K.NewWord, word: '搬家', example: say(['我们', '家', '要', '搬家', '了', '。'], "We're moving house soon.", 'Keluarga kami akan pindah rumah.') },
        { kind: K.NewWord, word: '搬', example: say(['爸爸', '在', '搬', '桌子', '。'], 'Dad is carrying the table.', 'Ayah sedang mengangkat meja.') },
        { kind: K.NewWord, word: '房子', example: say(['新', '房子', '很', '大', '。'], 'The new flat is big.', 'Rumah barunya besar.') },
        { kind: K.ChooseMeaning, word: '搬家', options: ['搬家', '房子', '搬'] },
        {
          kind: K.NewWord,
          word: '小区',
          example: say(['新', '房子', '在', '一', '个', '新', '小区', '里', '。'], 'The new flat is in a new housing estate.', 'Rumah barunya ada di kompleks perumahan baru.'),
        },
        { kind: K.NewWord, word: '附近', example: shopNearby },
        { kind: K.NewWord, word: '方便', example: say(['这儿', '很', '方便', '。'], "It's very convenient here.", 'Di sini sangat praktis.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 202〕an action as the subject', id: '〔三级 202〕tindakan sebagai subjek' },
            pattern: '搬家 / 住在这儿 + 很 + adjective',
            rule: {
              en: 'A verb or a whole verb phrase can be the subject of a sentence, with no extra word in front: 搬家很累 is "Moving house is tiring".',
              id: 'Kata kerja atau frasa kata kerja bisa menjadi subjek kalimat tanpa kata tambahan: 搬家很累 berarti "Pindah rumah itu melelahkan".',
            },
            examples: [
              say(['搬家', '很', '累', '。'], 'Moving house is tiring.', 'Pindah rumah itu melelahkan.'),
              say(['住', '在', '这儿', '很', '方便', '。'], 'Living here is very convenient.', 'Tinggal di sini sangat praktis.'),
            ],
          },
        },
        { kind: K.Listen, word: '附近', options: ['附近', '方便', '小区'] },
        { kind: K.Build, sentence: shopNearby, distractors: ['搬', '方便'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '家', '附近', '有', '什么', '？'], "What's near your home?", 'Di dekat rumahmu ada apa?'),
          options: [
            say(['有', '一', '个', '超市', '，', '很', '方便', '。'], "There's a supermarket. It's very convenient.", 'Ada supermarket, sangat praktis.'),
            say(['爸爸', '在', '搬', '桌子', '。'], 'Dad is carrying the table.', 'Ayah sedang mengangkat meja.'),
            say(['搬家', '很', '累', '。'], 'Moving house is tiring.', 'Pindah rumah itu melelahkan.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '小区', options: ['小区', '小学', '房子'] },
        { kind: K.Tone, word: '搬', options: ['bān', 'bán', 'bàn'] },
        { kind: K.Speak, sentence: say(['住', '在', '这儿', '很', '方便', '。'], 'Living here is very convenient.', 'Tinggal di sini sangat praktis.') },
        { kind: K.Write, word: '小区', char: '区' },
        { kind: K.Match, words: ['搬家', '搬', '房子', '小区', '方便'] },
      ],
    },
    {
      id: 'hsk3-u6-l2',
      title: { en: 'Twelfth floor', id: 'Lantai dua belas' },
      teaches: ['层', '电梯', '楼梯', '室', '卫生间', '屋子'],
      exercises: [
        { kind: K.NewWord, word: '层', example: say(['我们', '家', '在', '十', '二', '层', '。'], 'Our flat is on the twelfth floor.', 'Rumah kami di lantai dua belas.') },
        { kind: K.NewWord, word: '电梯', example: liftUp },
        { kind: K.NewWord, word: '楼梯', example: say(['弟弟', '总是', '走', '楼梯', '。'], 'My little brother always takes the stairs.', 'Adik selalu naik tangga.') },
        { kind: K.Listen, word: '楼梯', options: ['楼梯', '电梯', '层'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 160〕层: floors of a building', id: '〔三级 160〕层: lantai gedung' },
            pattern: 'number + 层 · 几层？',
            rule: {
              en: '层 counts the floors of a building. Ask 几层？ for "which floor?" and answer with a number + 层.',
              id: '层 menghitung lantai gedung. Tanyakan 几层？ untuk "lantai berapa?" dan jawab dengan angka + 层.',
            },
            examples: [
              say(['你', '家', '在', '几', '层', '？'], 'Which floor is your flat on?', 'Rumahmu di lantai berapa?'),
              say(['这', '个', '楼', '有', '二', '十', '层', '。'], 'This building has twenty floors.', 'Gedung ini punya dua puluh lantai.'),
            ],
          },
        },
        { kind: K.NewWord, word: '室', example: say(['这', '是', '三', '室', '的', '房子', '。'], "It's a three-bedroom flat.", 'Ini rumah dengan tiga kamar.') },
        { kind: K.NewWord, word: '卫生间', example: say(['卫生间', '在', '哪儿', '？'], "Where's the bathroom?", 'Kamar mandinya di mana?') },
        {
          kind: K.NewWord,
          word: '屋子',
          example: say(['我', '的', '屋子', '不', '大', '，', '可是', '很', '干净', '。'], "My room isn't big, but it's very clean.", 'Kamarku tidak besar, tetapi sangat bersih.'),
        },
        { kind: K.ChooseMeaning, word: '卫生间', options: ['卫生间', '屋子', '电梯'] },
        { kind: K.Build, sentence: liftUp, distractors: ['楼梯', '室'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '家', '在', '几', '层', '？'], 'Which floor is your flat on?', 'Rumahmu di lantai berapa?'),
          options: [
            say(['在', '十', '二', '层', '，', '有', '电梯', '。'], "The twelfth. There's a lift.", 'Di lantai dua belas, ada lift.'),
            say(['卫生间', '在', '哪儿', '？'], "Where's the bathroom?", 'Kamar mandinya di mana?'),
            say(['弟弟', '总是', '走', '楼梯', '。'], 'My little brother always takes the stairs.', 'Adik selalu naik tangga.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '电梯', options: ['电梯', '楼梯', '电话'] },
        { kind: K.Tone, word: '层', options: ['cēng', 'céng', 'cèng'] },
        { kind: K.Speak, sentence: say(['我们', '家', '在', '十', '二', '层', '。'], 'Our flat is on the twelfth floor.', 'Rumah kami di lantai dua belas.') },
        { kind: K.Write, word: '电梯', char: '电' },
        { kind: K.Match, words: ['层', '电梯', '楼梯', '卫生间', '屋子'] },
      ],
    },
    {
      id: 'hsk3-u6-l3',
      title: { en: 'Sofa, fridge and air-con', id: 'Sofa, kulkas, dan AC' },
      teaches: ['沙发', '冰箱', '空调', '灯', '电', '关'],
      exercises: [
        { kind: K.NewWord, word: '沙发', example: say(['沙发', '放', '在', '哪儿', '？'], 'Where does the sofa go?', 'Sofanya ditaruh di mana?') },
        { kind: K.NewWord, word: '冰箱', example: say(['冰箱', '里', '有', '很', '多', '水果', '。'], "There's lots of fruit in the fridge.", 'Di kulkas ada banyak buah.') },
        { kind: K.NewWord, word: '空调', example: say(['太', '热', '了', '，', '开', '空调', '吧', '。'], "It's too hot. Let's turn on the air-con.", 'Panas sekali, ayo nyalakan AC.') },
        { kind: K.ChooseMeaning, word: '冰箱', options: ['冰箱', '空调', '沙发'] },
        { kind: K.NewWord, word: '灯', example: say(['请', '开', '灯', '。'], 'Please turn on the light.', 'Tolong nyalakan lampu.') },
        { kind: K.NewWord, word: '关', example: say(['出门', '的', '时候', '关', '灯', '。'], 'Turn off the lights when you go out.', 'Matikan lampu waktu keluar rumah.') },
        { kind: K.NewWord, word: '电', example: say(['新', '房子', '还', '没有', '电', '。'], "The new flat doesn't have power yet.", 'Rumah baru belum ada listrik.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 215、217〕把 when you move in', id: '〔三级 215、217〕把 waktu pindahan' },
            pattern: '把 + thing + 放在 + place · 把 + thing + 关 + 好',
            rule: {
              en: 'Moving day is full of 把 sentences: say the thing after 把, then what you do with it and where it ends up.',
              id: 'Hari pindahan penuh kalimat 把: sebutkan bendanya setelah 把, lalu apa yang dilakukan dan di mana jadinya.',
            },
            examples: [sofaHere, say(['请', '把', '空调', '关', '好', '。'], 'Please switch the air-con off properly.', 'Tolong matikan AC-nya dengan benar.')],
          },
        },
        { kind: K.Listen, word: '灯', options: ['灯', '电', '关'] },
        { kind: K.Build, sentence: sofaHere, distractors: ['冰箱', '关'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['今天', '太', '热', '了', '！'], "It's so hot today!", 'Hari ini panas sekali!'),
          options: [
            say(['我', '开', '空调', '吧', '。'], "I'll turn on the air-con.", 'Saya nyalakan AC, ya.'),
            say(['沙发', '放', '在', '哪儿', '？'], 'Where does the sofa go?', 'Sofanya ditaruh di mana?'),
            say(['新', '房子', '很', '大', '。'], 'The new flat is big.', 'Rumah barunya besar.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '空调', options: ['空调', '冰箱', '电'] },
        { kind: K.Tone, word: '灯', options: ['dēng', 'déng', 'dèng'] },
        { kind: K.Speak, sentence: say(['出门', '的', '时候', '关', '灯', '。'], 'Turn off the lights when you go out.', 'Matikan lampu waktu keluar rumah.') },
        { kind: K.Write, word: '关', char: '关' },
        { kind: K.Match, words: ['沙发', '冰箱', '空调', '灯', '电'] },
      ],
    },
    {
      id: 'hsk3-u6-l4',
      title: { en: 'New neighbours', id: 'Tetangga baru' },
      teaches: ['邻居', '阿姨', '做客', '安静', '环境', '子'],
      exercises: [
        { kind: K.NewWord, word: '邻居', example: say(['他们', '是', '我们', '的', '新', '邻居', '。'], "They're our new neighbours.", 'Mereka tetangga baru kami.') },
        { kind: K.NewWord, word: '阿姨', example: say(['阿姨', '好', '！'], 'Hello, auntie!', 'Halo, Tante!') },
        {
          kind: K.NewWord,
          word: '做客',
          example: say(['阿姨', '请', '我们', '去', '她', '家', '做客', '。'], 'Auntie invited us to her home.', 'Tante mengundang kami bertamu ke rumahnya.'),
        },
        { kind: K.ChooseMeaning, word: '邻居', options: ['邻居', '阿姨', '叔叔'] },
        { kind: K.NewWord, word: '安静', example: say(['小区', '里', '很', '安静', '。'], "It's very quiet on the estate.", 'Di dalam kompleks sangat tenang.') },
        { kind: K.NewWord, word: '环境', example: say(['这儿', '的', '环境', '很', '好', '。'], 'The surroundings here are lovely.', 'Lingkungan di sini bagus.') },
        {
          kind: K.NewWord,
          word: '子',
          example: say(['屋子', '里', '有', '新', '桌子', '和', '新', '椅子', '。'], 'The room has a new table and new chairs.', 'Di kamar ada meja baru dan kursi baru.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 226〕someone appears in a place', id: '〔三级 226〕seseorang muncul di suatu tempat' },
            pattern: 'place + verb + 来 + 了 + number + people / things',
            rule: {
              en: 'To say someone new turns up somewhere, start with the place, then the verb + 来了, then who: 楼上搬来了一家人.',
              id: 'Untuk mengatakan ada orang baru muncul, mulai dengan tempatnya, lalu kata kerja + 来了, lalu siapa: 楼上搬来了一家人.',
            },
            examples: [familyMovedIn, say(['门口', '来', '了', '一', '个', '阿姨', '。'], 'An auntie has come to the door.', 'Seorang tante datang ke depan pintu.')],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 227〕something leaves a place', id: '〔三级 227〕sesuatu pergi dari suatu tempat' },
            pattern: 'place + verb + 走 + 了 + number + people / things',
            rule: {
              en: 'The opposite pattern says someone or something has gone: place, verb + 走了, then what is gone.',
              id: 'Pola kebalikannya mengatakan seseorang atau sesuatu sudah pergi: tempat, kata kerja + 走了, lalu apa yang pergi.',
            },
            examples: [
              say(['楼', '下', '搬', '走', '了', '一', '家', '人', '。'], 'A family has moved out downstairs.', 'Satu keluarga pindah dari lantai bawah.'),
              say(['冰箱', '里', '拿', '走', '了', '两', '个', '苹果', '。'], 'Two apples have been taken from the fridge.', 'Dua apel diambil dari kulkas.'),
            ],
          },
        },
        { kind: K.Listen, word: '安静', options: ['安静', '环境', '邻居'] },
        { kind: K.Build, sentence: familyMovedIn, distractors: ['走', '做客'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '的', '新', '小区', '怎么样', '？'], "What's your new estate like?", 'Bagaimana kompleks barumu?'),
          options: [
            say(['环境', '很', '好', '，', '也', '很', '安静', '。'], 'The surroundings are lovely, and it\'s quiet too.', 'Lingkungannya bagus, juga tenang.'),
            say(['阿姨', '好', '！'], 'Hello, auntie!', 'Halo, Tante!'),
            say(['冰箱', '里', '有', '很', '多', '水果', '。'], "There's lots of fruit in the fridge.", 'Di kulkas ada banyak buah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['楼', '上', '搬', '来', '了', '一', '家', '人', '，', '是', '谁', '？'], 'A family moved in upstairs. Who are they?', 'Satu keluarga pindah ke atas. Siapa mereka?'),
          options: [
            say(['是', '我们', '的', '新', '邻居', '，', '阿姨', '很', '好', '。'], 'Our new neighbours. The auntie is very nice.', 'Tetangga baru kami. Tantenya baik sekali.'),
            say(['我们', '坐', '电梯', '上去', '吧', '。'], "Let's take the lift up.", 'Ayo kita naik lift.'),
            say(['请', '开', '灯', '。'], 'Please turn on the light.', 'Tolong nyalakan lampu.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '环境', options: ['环境', '安静', '做客'] },
        { kind: K.Tone, word: '阿姨', options: ['āyí', 'áyí', 'àyí'] },
        { kind: K.Speak, sentence: say(['阿姨', '请', '我们', '去', '她', '家', '做客', '。'], 'Auntie invited us to her home.', 'Tante mengundang kami bertamu ke rumahnya.') },
        { kind: K.Write, word: '子', char: '子' },
        { kind: K.Match, words: ['邻居', '阿姨', '做客', '安静', '子'] },
      ],
    },
    HSK3_U6_TEXT,
    {
      id: 'hsk3-u6-l5',
      title: { en: 'Review: our new home', id: 'Ulasan: rumah baru kami' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '方便', options: ['方便', '安静', '附近'] },
        {
          kind: K.Build,
          sentence: say(['住', '在', '这', '个', '小区', '很', '方便', '。'], 'Living on this estate is very convenient.', 'Tinggal di kompleks ini sangat praktis.'),
          distractors: ['电梯', '关'],
        },
        { kind: K.Listen, word: '空调', options: ['空调', '冰箱', '沙发'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你们', '的', '新', '房子', '怎么样', '？'], "What's your new flat like?", 'Bagaimana rumah baru kalian?'),
          options: [
            say(['是', '三', '室', '的', '，', '在', '十', '二', '层', '。'], "It's three-bedroom, on the twelfth floor.", 'Tiga kamar, di lantai dua belas.'),
            say(['阿姨', '好', '！'], 'Hello, auntie!', 'Halo, Tante!'),
            say(['出门', '的', '时候', '关', '灯', '。'], 'Turn off the lights when you go out.', 'Matikan lampu waktu keluar rumah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '家', '有', '电梯', '吗', '？'], 'Is there a lift in your building?', 'Gedungmu ada lift?'),
          options: [
            say(['有', '，', '可是', '弟弟', '总是', '走', '楼梯', '。'], 'Yes, but my brother always takes the stairs.', 'Ada, tetapi adik selalu naik tangga.'),
            say(['冰箱', '里', '有', '水果', '。'], "There's fruit in the fridge.", 'Di kulkas ada buah.'),
            say(['我们', '家', '要', '搬家', '了', '。'], "We're moving house soon.", 'Keluarga kami akan pindah rumah.'),
          ],
          answer: 0,
        },
        { kind: K.Build, sentence: say(['邻居', '阿姨', '请', '我们', '去', '做客', '。'], 'Our neighbour invited us over.', 'Tante tetangga mengundang kami bertamu.'), distractors: ['环境', '子'] },
        { kind: K.ChooseHanzi, word: '附近', options: ['附近', '方便', '小区'] },
        { kind: K.Speak, sentence: familyMovedIn },
        { kind: K.Write, word: '层', char: '层' },
        { kind: K.Match, words: ['附近', '室', '关', '环境', '搬家'] },
      ],
    },
  ],
};
