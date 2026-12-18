import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U10_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U10_TEXT: Passage = {
  title: { en: 'Moving into the new flat', id: 'Pindah ke apartemen baru' },
  lines: [
    { sentence: say(['这个', '学期', '，', '我', '和', '两', '个', '同学', '一起', '在', '学校', '外面', '租', '了', '一', '个', '房子', '。'], 'This term two classmates and I rented a flat outside the school.', 'Semester ini aku dan dua teman menyewa sebuah apartemen di luar kampus.') },
    { sentence: say(['房子', '离', '学校', '很', '近', '，', '走路', '只要', '十', '分钟', '。'], 'It\'s close to school, only ten minutes\' walk.', 'Apartemennya dekat kampus, jalan kaki hanya sepuluh menit.') },
    { sentence: say(['房东', '是', '一', '位', '六', '十', '多', '岁', '的', '老人', '，', '对', '我们', '非常', '好', '。'], 'The landlord is a man in his sixties who is very good to us.', 'Pemiliknya seorang bapak berusia enam puluhan yang sangat baik kepada kami.') },
    { sentence: say(['房子', '有', '三', '个', '房间', '，', '还', '有', '一', '个', '客厅', '和', '一', '个', '小', '厨房', '。'], 'The flat has three bedrooms, plus a living room and a small kitchen.', 'Apartemennya punya tiga kamar, ruang tamu, dan dapur kecil.') },
    { sentence: say(['客厅', '的', '窗户', '很', '大', '，', '冬天', '的', '时候', '，', '房间', '里', '也', '够', '热', '的', '。'], 'The living room window is big, and even in winter the room is really quite warm.', 'Jendela ruang tamu besar, di musim dingin pun ruangannya cukup hangat.') },
    { sentence: say(['搬家', '那', '天', '，', '房东', '把', '钥匙', '给', '了', '我们', '，', '还', '帮', '我们', '把', '家具', '推', '进', '了', '房间', '。'], 'On moving day the landlord gave us the keys and helped push the furniture into the rooms.', 'Pada hari pindahan, pemilik memberi kami kunci dan membantu mendorong perabot ke dalam kamar.') },
    { sentence: say(['东西', '放', '进去', '以后', '，', '房间', '里', '乱', '极', '了', '。'], 'Once everything was in, the flat was a terrible mess.', 'Setelah barang masuk, ruangan berantakan sekali.') },
    { sentence: say(['我们', '花', '了', '一', '个', '下午', '收拾', '房子', '，', '有', '人', '擦', '窗户', '，', '有', '人', '扔', '垃圾', '。'], 'We spent an afternoon tidying up; some cleaned windows, some took out the rubbish.', 'Kami menghabiskan satu sore membereskan rumah; ada yang mengelap jendela, ada yang membuang sampah.') },
    { sentence: say(['我', '把', '自己', '的', '房间', '整理', '了', '整理', '，', '把', '书', '放', '在', '了', '桌子', '上', '。'], 'I tidied up my room and put my books on the desk.', 'Aku merapikan kamarku dan menaruh buku-buku di meja.') },
    { sentence: say(['晚上', '，', '看', '着', '干净', '的', '新', '家', '，', '我们', '都', '觉得', '非常', '开心', '。'], 'In the evening, looking at our clean new home, we all felt very happy.', 'Malam harinya, melihat rumah baru yang bersih, kami semua merasa bahagia.') },
  ],
};

/** HSK4_U10_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U10_TALK: Passage = {
  title: { en: 'Looking at a flat', id: 'Melihat apartemen' },
  lines: [
    { speaker: Character.Rina, sentence: say(['您', '好', '，', '我们', '想', '看', '看', '这个', '出租', '的', '房子', '。'], 'Hello, we\'d like to see this flat for rent.', 'Halo, kami ingin melihat apartemen yang disewakan ini.') },
    { speaker: Character.Liu, sentence: say(['丽娜', '，', '你们', '也', '在', '找', '房子', '吗', '？'], 'Rina, are you looking for a flat too?', 'Rina, kalian juga sedang cari apartemen?') },
    { speaker: Character.Rina, sentence: say(['刘', '老师', '！', '这', '是', '您', '的', '房子', '吗', '？'], 'Teacher Liu! Is this your flat?', 'Pak Liu! Ini apartemen Bapak?') },
    { speaker: Character.Liu, sentence: say(['不', '是', '，', '是', '我', '朋友', '的', '。', '房租', '一', '个', '月', '三', '千', '块', '。'], 'No, it\'s my friend\'s. The rent is three thousand a month.', 'Bukan, punya teman saya. Sewanya tiga ribu sebulan.') },
    { speaker: Character.Rina, sentence: say(['房间', '够', '大', '吗', '？', '我们', '有', '三', '个', '人', '。'], 'Are the rooms big enough? There are three of us.', 'Kamarnya cukup besar? Kami bertiga.') },
    { speaker: Character.Liu, sentence: say(['够', '了', '，', '有', '三', '个', '房间', '，', '还', '有', '一', '个', '小', '院子', '。'], 'Yes, there are three bedrooms and a small yard.', 'Cukup, ada tiga kamar dan halaman kecil.') },
    { speaker: Character.Rina, sentence: say(['要是', '房租', '可以', '便宜', '一点儿', '，', '我们', '今天', '就', '租', '。'], 'If the rent can be a bit lower, we\'ll take it today.', 'Kalau sewanya bisa sedikit lebih murah, kami sewa hari ini juga.') },
    { speaker: Character.Liu, sentence: say(['我', '帮', '你们', '问', '问', '吧', '。'], 'I\'ll ask for you.', 'Saya bantu tanyakan.') },
  ],
};

/**
 * HSK4_UNIT10: in her second Beijing term Rina rents a flat near the school
 * with classmates (story-bible fact: from here on this flat is home). It uses
 * 2025 level 1–3 words and this unit's level-4 words only. Grammar:
 * 〔四级 326〕要是……，就……, 〔四级 279〕够……的 and 〔四级 299〕把 + object + verb (+一/了) + verb.
 * All text is original.
 */
export const HSK4_UNIT10: Unit = {
  id: 'hsk4-u10',
  level: 4,
  title: { en: 'Renting a flat', id: 'Menyewa rumah' },
  scene: {
    en: 'Rina and her classmates rent a flat near school: meeting the landlord, moving in and tidying up',
    id: 'Rina dan teman sekelasnya menyewa rumah dekat kampus: bertemu pemilik, pindah, dan beres-beres',
  },
  goal: {
    en: 'I can rent a flat, talk to the landlord and describe the rooms.',
    id: 'Saya bisa menyewa apartemen, berbicara dengan pemilik, dan menggambarkan ruangan-ruangannya.',
  },
  emblem: '租',
  lessons: [
    {
      id: 'hsk4-u10-l1',
      title: { en: 'A flat for rent', id: 'Rumah disewakan' },
      teaches: ['出租', '租', '房租', '房东', '停车场', '要是'],
      exercises: [
        {
          kind: K.NewWord,
          word: '出租',
          example: say(
            ['学校', '附近', '有', '很', '多', '房子', '出租', '。'],
            'There are lots of flats for rent near the school.',
            'Banyak rumah disewakan di dekat kampus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '租',
          example: say(
            ['丽娜', '想', '和', '同学', '一起', '租', '房子', '。'],
            'Rina wants to rent a flat with classmates.',
            'Rina ingin menyewa rumah bersama teman sekelas.',
          ),
        },
        { kind: K.Listen, word: '租', options: ['租', '出', '住'] },
        {
          kind: K.NewWord,
          word: '房租',
          example: say(
            ['房租', '一', '个', '月', '三', '千', '块', '。'],
            'The rent is three thousand yuan a month.',
            'Uang sewanya tiga ribu yuan sebulan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '房东',
          example: say(
            ['房东', '是', '一', '位', '老人', '，', '他', '很', '热情', '。'],
            'The landlord is an old man, and he is very friendly.',
            'Pemilik rumahnya seorang bapak tua yang sangat ramah.',
          ),
        },
        { kind: K.ChooseMeaning, word: '房东', options: ['房东', '房租', '出租'] },
        {
          kind: K.NewWord,
          word: '停车场',
          example: say(
            ['楼', '下', '有', '一', '个', '停车场', '。'],
            "There's a car park downstairs.",
            'Di bawah gedung ada tempat parkir.',
          ),
        },
        {
          kind: K.NewWord,
          word: '要是',
          example: say(
            ['要是', '房租', '便宜', '，', '我们', '就', '租', '。'],
            "If the rent is cheap, we'll take it.",
            'Kalau sewanya murah, kami sewa.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 326〕 要是……，就……: if …, then …', id: '〔四级 326〕 要是……，就……: kalau …, maka …' },
            pattern: '要是 + condition，(subject) + 就 + result',
            rule: {
              en: '要是 means "if" and is common in speech. Put the condition after 要是 and the result after 就; 就 comes after the subject of the second part.',
              id: '要是 berarti "kalau" dan sering dipakai dalam percakapan. Syarat diletakkan setelah 要是 dan hasilnya setelah 就; 就 diletakkan setelah subjek bagian kedua.',
            },
            examples: [
              say(
                ['要是', '你', '有', '时间', '，', '我们', '就', '一起', '去', '看', '房子', '。'],
                "If you have time, we'll go and see the flat together.",
                'Kalau kamu ada waktu, kita lihat rumahnya bersama.',
              ),
              say(
                ['要是', '明天', '下雨', '，', '我们', '就', '不', '去', '了', '。'],
                "If it rains tomorrow, we won't go.",
                'Kalau besok hujan, kita tidak jadi pergi.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['要是', '房租', '不', '贵', '，', '我们', '就', '租', '。'],
            "If the rent isn't high, we'll rent it.",
            'Kalau sewanya tidak mahal, kami sewa.',
          ),
          distractors: ['吗', '把'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你们', '想', '在', '哪儿', '租', '房子', '？'],
            'Where do you want to rent a flat?',
            'Kalian mau menyewa rumah di mana?',
          ),
          options: [
            say(['房东', '是', '老人', '。'], 'The landlord is old.', 'Pemiliknya sudah tua.'),
            say(['我', '喜欢', '吃', '饺子', '。'], 'I like dumplings.', 'Saya suka pangsit.'),
            say(
              ['在', '学校', '附近', '，', '这样', '上课', '方便', '。'],
              "Near the school, so it's easy to get to class.",
              'Dekat kampus, supaya mudah ke kelas.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '房租', options: ['fángzū', 'fāngzū', 'fángzǔ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['要是', '房租', '便宜', '，', '我们', '就', '租', '。'],
            "If the rent is cheap, we'll take it.",
            'Kalau sewanya murah, kami sewa.',
          ),
        },
        { kind: K.Write, word: '租', char: '租' },
        { kind: K.Match, words: ['出租', '租', '房租', '房东', '停车场'] },
      ],
    },
    {
      id: 'hsk4-u10-l2',
      title: { en: 'Kitchen and living room', id: 'Dapur dan ruang tamu' },
      teaches: ['客厅', '厨房', '厕所', '窗户', '窗', '院子'],
      exercises: [
        {
          kind: K.NewWord,
          word: '客厅',
          example: say(
            ['客厅', '很', '大', '，', '有', '一', '个', '沙发', '。'],
            'The living room is big and has a sofa.',
            'Ruang tamunya besar dan ada sofanya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '厨房',
          example: say(
            ['我们', '可以', '在', '厨房', '做饭', '。'],
            'We can cook in the kitchen.',
            'Kita bisa memasak di dapur.',
          ),
        },
        {
          kind: K.NewWord,
          word: '厕所',
          example: say(
            ['厕所', '在', '客厅', '旁边', '。'],
            'The toilet is next to the living room.',
            'Toiletnya di sebelah ruang tamu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '厨房', options: ['厨房', '客厅', '厕所'] },
        {
          kind: K.NewWord,
          word: '窗户',
          example: say(['房间', '的', '窗户', '很', '大', '。'], 'The window in the room is big.', 'Jendela kamarnya besar.'),
        },
        {
          kind: K.NewWord,
          word: '窗',
          example: say(
            ['丽娜', '在', '窗', '前', '看', '书', '。'],
            'Rina reads by the window.',
            'Rina membaca di depan jendela.',
          ),
        },
        { kind: K.Listen, word: '窗', options: ['窗', '床', '车'] },
        {
          kind: K.NewWord,
          word: '院子',
          example: say(
            ['楼', '下', '有', '一', '个', '小', '院子', '。'],
            "There's a little yard downstairs.",
            'Di bawah ada halaman kecil.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['厨房', '和', '客厅', '都', '很', '干净', '。'],
            'The kitchen and the living room are both clean.',
            'Dapur dan ruang tamunya bersih.',
          ),
          distractors: ['吗', '得'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['厕所', '在', '哪儿', '？'], 'Where is the toilet?', 'Toiletnya di mana?'),
          options: [
            say(['在', '厨房', '旁边', '。'], 'Next to the kitchen.', 'Di sebelah dapur.'),
            say(['窗户', '很', '大', '。'], 'The window is big.', 'Jendelanya besar.'),
            say(['我', '不', '想', '做饭', '。'], "I don't want to cook.", 'Saya tidak mau masak.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '窗户', options: ['chuānghu', 'chuánghu', 'chuǎnghu'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '个', '房子', '有', '客厅', '，', '也', '有', '院子', '。'],
            'This flat has a living room and a yard too.',
            'Rumah ini punya ruang tamu dan juga halaman.',
          ),
        },
        { kind: K.Write, word: '窗', char: '窗' },
        { kind: K.Match, words: ['客厅', '厨房', '厕所', '窗户', '院子'] },
      ],
    },
    {
      id: 'hsk4-u10-l3',
      title: { en: 'Big enough?', id: 'Cukup besar?' },
      teaches: ['够', '不够', '空', '空_kong4', '家具', '台'],
      exercises: [
        {
          kind: K.NewWord,
          word: '够',
          example: say(['这', '个', '房间', '够', '大', '。'], 'This room is big enough.', 'Kamar ini cukup besar.'),
        },
        {
          kind: K.NewWord,
          word: '不够',
          example: say(['我们', '的', '钱', '不够', '。'], "We don't have enough money.", 'Uang kami tidak cukup.'),
        },
        {
          kind: K.NewWord,
          word: '家具',
          example: say(
            ['房子', '里', '的', '家具', '都', '是', '新', '的', '。'],
            'All the furniture in the flat is new.',
            'Semua perabot di rumah itu baru.',
          ),
        },
        { kind: K.Listen, word: '家具', options: ['家具', '家人', '进'] },
        {
          kind: K.NewWord,
          word: '台',
          example: say(
            ['客厅', '里', '有', '一', '台', '电视', '。'],
            "There's a TV in the living room.",
            'Ada satu televisi di ruang tamu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '空',
          example: say(
            ['这', '个', '房间', '是', '空', '的', '，', '没有', '家具', '。'],
            'This room is empty; there is no furniture.',
            'Kamar ini kosong, tidak ada perabot.',
          ),
        },
        {
          kind: K.NewWord,
          word: '空_kong4',
          example: say(['你', '明天', '有', '空_kong4', '吗', '？'], 'Are you free tomorrow?', 'Besok kamu ada waktu luang?'),
        },
        { kind: K.ChooseMeaning, word: '家具', options: ['家具', '台', '空'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 279〕 够……的: really quite …', id: '〔四级 279〕 够……的: benar-benar …' },
            pattern: '够 + adjective + 的',
            rule: {
              en: '够 alone means "enough". Wrapped round an adjective as 够……的, it says something is really quite so, often with feeling: 这个客厅够大的 "this living room is really big".',
              id: '够 saja berarti "cukup". Bila mengapit kata sifat menjadi 够……的, artinya sesuatu benar-benar begitu, sering dengan perasaan: 这个客厅够大的 "ruang tamu ini besar sekali".',
            },
            examples: [
              say(
                ['这', '个', '客厅', '够', '大', '的', '。'],
                'This living room is really big.',
                'Ruang tamu ini besar sekali.',
              ),
              say(['今天', '够', '热', '的', '。'], "It's really hot today.", 'Hari ini panas sekali.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['这', '个', '房间', '够', '大', '的', '。'], 'This room is really big.', 'Kamar ini besar sekali.'),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '明天', '有', '空_kong4', '吗', '？'], 'Are you free tomorrow?', 'Besok kamu ada waktu luang?'),
          options: [
            say(['房间', '是', '空', '的', '。'], 'The room is empty.', 'Kamarnya kosong.'),
            say(
              ['有', '空_kong4', '，', '我', '帮', '你', '搬家', '。'],
              "Yes, I'll help you move.",
              'Ada, saya bantu kamu pindahan.',
            ),
            say(['家具', '是', '新', '的', '。'], 'The furniture is new.', 'Perabotnya baru.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '空_kong4', options: ['kòng', 'kōng', 'kǒng'] },
        {
          kind: K.Speak,
          sentence: say(['我们', '的', '房间', '够', '大', '的', '！'], 'Our room is really big!', 'Kamar kami besar sekali!'),
        },
        { kind: K.Write, word: '够', char: '够' },
        { kind: K.Match, words: ['够', '不够', '空', '家具', '台'] },
      ],
    },
    {
      id: 'hsk4-u10-l4',
      title: { en: 'Moving day', id: 'Hari pindahan' },
      teaches: ['钥匙', '装', '拉', '推', '底', '底下'],
      exercises: [
        {
          kind: K.NewWord,
          word: '钥匙',
          example: say(
            ['房东', '给', '了', '我们', '两', '把', '钥匙', '。'],
            'The landlord gave us two keys.',
            'Pemilik rumah memberi kami dua kunci.',
          ),
        },
        { kind: K.Listen, word: '钥匙', options: ['钥匙', '药', '意思'] },
        {
          kind: K.NewWord,
          word: '装',
          example: say(
            ['我们', '把', '书', '装', '在', '箱子', '里', '。'],
            'We packed the books into boxes.',
            'Kami memasukkan buku ke dalam kotak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '拉',
          example: say(
            ['李明', '帮', '我们', '拉', '箱子', '。'],
            'Li Ming helps us pull the suitcases.',
            'Li Ming membantu kami menarik koper.',
          ),
        },
        {
          kind: K.NewWord,
          word: '推',
          example: say(
            ['门', '要', '推', '，', '不要', '拉', '。'],
            "Push the door, don't pull.",
            'Pintunya didorong, jangan ditarik.',
          ),
        },
        { kind: K.ChooseMeaning, word: '推', options: ['推', '拉', '装'] },
        {
          kind: K.NewWord,
          word: '底',
          example: say(['钥匙', '在', '包', '底', '。'], 'The keys are at the bottom of the bag.', 'Kuncinya di dasar tas.'),
        },
        {
          kind: K.NewWord,
          word: '底下',
          example: say(
            ['桌子', '底下', '有', '一', '只', '猫', '。'],
            "There's a cat under the table.",
            'Ada seekor kucing di bawah meja.',
          ),
        },
        { kind: K.Listen, word: '底', options: ['底', '弟弟', '地'] },
        {
          kind: K.Build,
          sentence: say(['钥匙', '在', '桌子', '底下', '。'], 'The keys are under the table.', 'Kuncinya di bawah meja.'),
          distractors: ['吗', '把'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我', '的', '钥匙', '呢', '？'], 'Where are my keys?', 'Kunci saya mana?'),
          options: [
            say(['门', '要', '推', '。'], 'Push the door.', 'Pintunya didorong.'),
            say(['箱子', '很', '大', '。'], 'The suitcase is big.', 'Kopernya besar.'),
            say(['在', '桌子', '底下', '。'], 'Under the table.', 'Di bawah meja.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '钥匙', options: ['yàoshi', 'yāoshi', 'yǎoshi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['李明', '帮', '我们', '拉', '箱子', '。'],
            'Li Ming helps us pull the suitcases.',
            'Li Ming membantu kami menarik koper.',
          ),
        },
        { kind: K.Write, word: '推', char: '推' },
        { kind: K.Match, words: ['钥匙', '装', '拉', '推', '底下'] },
      ],
    },
    {
      id: 'hsk4-u10-l5',
      title: { en: 'Tidying the new flat', id: 'Membereskan rumah baru' },
      teaches: ['乱', '收拾', '整理', '擦', '扔', '垃圾'],
      exercises: [
        {
          kind: K.NewWord,
          word: '乱',
          example: say(
            ['搬家', '以后', '，', '房间', '很', '乱', '。'],
            'After moving, the rooms are a mess.',
            'Setelah pindahan, kamarnya berantakan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '收拾',
          example: say(
            ['大家', '一起', '收拾', '房间', '。'],
            'Everyone tidies the rooms together.',
            'Semua membereskan kamar bersama.',
          ),
        },
        {
          kind: K.NewWord,
          word: '整理',
          example: say(
            ['丽娜', '整理', '了', '一下', '她', '的', '书', '。'],
            'Rina sorted out her books.',
            'Rina merapikan buku-bukunya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '擦',
          example: say(['李明', '在', '擦', '窗户', '。'], 'Li Ming is wiping the windows.', 'Li Ming sedang mengelap jendela.'),
        },
        { kind: K.Listen, word: '擦', options: ['擦', '茶', '差'] },
        {
          kind: K.NewWord,
          word: '垃圾',
          example: say(
            ['垃圾', '要', '扔', '到', '楼', '下', '。'],
            'Rubbish has to be taken downstairs.',
            'Sampah harus dibuang ke bawah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '扔',
          example: say(['我', '去', '扔', '垃圾', '。'], "I'll take out the rubbish.", 'Saya buang sampah dulu.'),
        },
        { kind: K.ChooseHanzi, word: '扔', options: ['扔', '推', '拉'] },
        { kind: K.ChooseMeaning, word: '垃圾', options: ['垃圾', '擦', '乱'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 299〕 把 + object + verb (+一/了) + verb',
              id: '〔四级 299〕 把 + objek + kata kerja (+一/了) + kata kerja',
            },
            pattern: 'subject + 把 + object + V (+ 一 / 了) + V',
            rule: {
              en: 'After 把, repeat the verb to make the action sound quick and light: 把桌子擦一擦 "give the table a wipe". Put 一 in the middle for a request, 了 for something already done.',
              id: 'Setelah 把, ulangi kata kerjanya agar tindakan terdengar singkat dan ringan: 把桌子擦一擦 "lap mejanya sebentar". Pakai 一 di tengah untuk permintaan, 了 untuk yang sudah dilakukan.',
            },
            examples: [
              say(['你', '把', '桌子', '擦', '一', '擦', '。'], 'Give the table a wipe.', 'Lap mejanya sebentar.'),
              say(
                ['我', '把', '房间', '收拾', '了', '收拾', '。'],
                'I gave the room a quick tidy.',
                'Saya sudah membereskan kamar sebentar.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '把', '客厅', '收拾', '了', '收拾', '。'],
            'We gave the living room a quick tidy.',
            'Kami sudah membereskan ruang tamu sebentar.',
          ),
          distractors: ['吗', '被'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['房间', '太', '乱', '了', '！'], 'The room is such a mess!', 'Kamarnya berantakan sekali!'),
          options: [
            say(['窗户', '很', '大', '。'], 'The window is big.', 'Jendelanya besar.'),
            say(
              ['我们', '一起', '把', '它', '整理', '整理', '吧', '。'],
              "Let's sort it out together.",
              'Ayo kita rapikan bersama.',
            ),
            say(['我', '有', '空_kong4', '。'], "I'm free.", 'Saya ada waktu.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '收拾', options: ['shōushi', 'shǒushi', 'shōushí'] },
        {
          kind: K.Speak,
          sentence: say(['你', '把', '桌子', '擦', '一', '擦', '。'], 'Give the table a wipe.', 'Lap mejanya sebentar.'),
        },
        { kind: K.Write, word: '扔', char: '扔' },
        { kind: K.Match, words: ['乱', '收拾', '整理', '擦', '垃圾'] },
      ],
    },
    {
      id: 'hsk4-u10-text',
      title: { en: 'Reading & writing: our new flat', id: 'Membaca & menulis: apartemen baru kami' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U10_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U10_TEXT,
          question: {
            prompt: say(['丽娜', '她们', '的', '房子', '离', '学校', '怎么样', '？'], 'How far is the flat from school?', 'Seberapa jauh apartemen mereka dari kampus?'),
            options: [
              say(['很', '近', '，', '走路', '十', '分钟'], 'Close, ten minutes on foot', 'Dekat, jalan kaki sepuluh menit'),
              say(['很', '远', '，', '要', '坐', '车'], 'Far, you need to take a bus', 'Jauh, harus naik kendaraan'),
              say(['就', '在', '学校', '里面'], 'Right inside the school', 'Di dalam kampus'),
              say(['走路', '一', '个', '小时'], 'An hour\'s walk', 'Jalan kaki satu jam'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U10_TEXT,
          question: {
            prompt: say(['搬家', '那', '天', '，', '房东', '帮', '了', '什么', '忙', '？'], 'How did the landlord help on moving day?', 'Apa yang dibantu pemilik pada hari pindahan?'),
            options: [
              say(['帮', '她们', '擦', '窗户'], 'Cleaned the windows', 'Mengelap jendela'),
              say(['帮', '她们', '做饭'], 'Cooked for them', 'Memasak untuk mereka'),
              say(['帮', '她们', '把', '家具', '推', '进', '了', '房间'], 'Pushed the furniture into the rooms', 'Mendorong perabot ke kamar'),
              say(['帮', '她们', '扔', '垃圾'], 'Took out the rubbish', 'Membuang sampah'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U10_TEXT,
          question: {
            prompt: say(['收拾', '完', '以后', '，', '大家', '觉得', '怎么样', '？'], 'How did everyone feel after tidying up?', 'Bagaimana perasaan semua setelah beres-beres?'),
            options: [
              say(['非常', '累', '，', '不', '想', '说话'], 'Exhausted, too tired to talk', 'Sangat lelah, tidak mau bicara'),
              say(['房子', '太', '乱', '了'], 'The flat was too messy', 'Rumahnya terlalu berantakan'),
              say(['想', '换', '一', '个', '房子'], 'Wanted another flat', 'Ingin pindah apartemen lain'),
              say(['非常', '开心'], 'Very happy', 'Sangat senang'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U10_TALK,
          question: {
            prompt: say(['这个', '房子', '是', '谁', '的', '？'], 'Whose flat is it?', 'Apartemen siapa ini?'),
            options: [
              say(['刘', '老师', '的'], 'Teacher Liu\'s', 'Milik Guru Liu'),
              say(['刘', '老师', '朋友', '的'], 'Teacher Liu\'s friend\'s', 'Milik teman Guru Liu'),
              say(['李明', '的'], 'Li Ming\'s', 'Milik Li Ming'),
              say(['学校', '的'], 'The school\'s', 'Milik kampus'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U10_TALK,
          question: {
            prompt: say(['丽娜', '她们', '什么', '时候', '租', '这个', '房子', '？'], 'When will Rina and her friends take the flat?', 'Kapan Rina dan teman-temannya menyewa apartemen ini?'),
            options: [
              say(['下', '个', '星期'], 'Next week', 'Minggu depan'),
              say(['下', '个', '月'], 'Next month', 'Bulan depan'),
              say(['要是', '便宜', '一点儿', '，', '今天', '就', '租'], 'Today, if it\'s a bit cheaper', 'Hari ini, kalau lebih murah'),
              say(['她们', '不', '想', '租'], 'They don\'t want it', 'Mereka tidak mau menyewa'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Order,
          items: [
            say(['房东', '把', '钥匙', '给', '了', '她们', '。'], 'The landlord gave them the keys.', 'Pemilik memberi mereka kunci.'),
            say(['大家', '把', '家具', '推', '进', '了', '房间', '。'], 'Everyone pushed the furniture into the rooms.', 'Semua mendorong perabot ke kamar.'),
            say(['房间', '里', '乱', '极', '了', '。'], 'The flat was a terrible mess.', 'Ruangan berantakan sekali.'),
            say(['她们', '花', '了', '一', '个', '下午', '收拾', '房子', '。'], 'They spent an afternoon tidying up.', 'Mereka menghabiskan satu sore membereskan rumah.'),
            say(['晚上', '，', '新', '家', '干净', '了', '。'], 'By evening the new home was clean.', 'Malam harinya rumah baru sudah bersih.'),
          ],
          hint: { en: 'Put moving day in order.', id: 'Urutkan hari pindahan.' },
        },
        {
          kind: K.Compose,
          word: '要是',
          model: say(['要是', '明天', '下雨', '，', '我们', '就', '在', '家', '休息', '。'], 'If it rains tomorrow, we\'ll rest at home.', 'Kalau besok hujan, kami istirahat di rumah.'),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: { en: 'Describe your home or your room: where it is, what it has, and what you like about it. Write at least 80 characters.', id: 'Ceritakan rumah atau kamarmu: di mana, ada apa saja, dan apa yang kamu sukai. Tulis minimal 80 karakter.' },
          minChars: 80,
          targets: ['客厅', '窗户', '收拾'],
          checklist: [
            { en: 'I said where my home is.', id: 'Aku menyebutkan di mana rumahku.' },
            { en: 'I described at least three rooms or things in it.', id: 'Aku menggambarkan minimal tiga ruangan atau barang.' },
            { en: 'I said what I like about it and why.', id: 'Aku menyebutkan apa yang kusukai dan alasannya.' },
            { en: 'I used 要是……，就…… or 把 at least once.', id: 'Aku memakai 要是……，就…… atau 把 minimal sekali.' },
          ],
          model: [
            say(['我', '家', '在', '雅加达', '，', '离', '我', '爸爸', '的', '公司', '不', '远', '。'], 'My home is in Jakarta, not far from my dad\'s company.', 'Rumahku di Jakarta, tidak jauh dari kantor ayahku.'),
            say(['我', '家', '有', '一', '个', '很', '大', '的', '客厅', '，', '客厅', '的', '窗户', '外面', '有', '一', '个', '小', '院子', '。'], 'We have a big living room, and outside its window there is a small yard.', 'Rumahku punya ruang tamu besar, dan di luar jendelanya ada halaman kecil.'),
            say(['我', '最', '喜欢', '我', '的', '房间', '，', '房间', '不', '大', '，', '可是', '很', '安静', '。'], 'I like my room best. It isn\'t big, but it\'s very quiet.', 'Aku paling suka kamarku. Tidak besar, tapi sangat tenang.'),
            say(['我', '每', '个', '星期', '都', '把', '房间', '收拾', '得', '很', '干净', '。'], 'Every week I tidy my room until it\'s spotless.', 'Setiap minggu aku membereskan kamarku sampai bersih.'),
            say(['要是', '有', '空_kong4', '，', '我', '就', '坐', '在', '窗户', '旁边', '看', '书', '。'], 'When I have free time, I sit by the window and read.', 'Kalau ada waktu luang, aku duduk di dekat jendela dan membaca.'),
            say(['我', '觉得', '家', '是', '世界', '上', '最', '舒服', '的', '地方', '。'], 'I think home is the most comfortable place in the world.', 'Menurutku rumah adalah tempat paling nyaman di dunia.'),
          ],
        },
      ],
    },
    {
      id: 'hsk4-u10-review',
      title: { en: 'Review: our new flat', id: 'Ulasan: rumah baru kami' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '厨房', options: ['厨房', '客厅', '院子'] },
        { kind: K.Listen, word: '房东', options: ['房东', '房间', '东西'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '学校',
              '附近',
              '有',
              '房子',
              '出租',
              '。',
              '有',
              '两',
              '个',
              '房间',
              '，',
              '一',
              '个',
              '客厅',
              '，',
              '一',
              '个',
              '厨房',
              '，',
              '还',
              '有',
              '一',
              '个',
              '小',
              '院子',
              '。',
              '房租',
              '一',
              '个',
              '月',
              '三',
              '千',
              '块',
              '。',
              '这',
              '个',
              '房子',
              '有',
              '几',
              '个',
              '房间',
              '？',
            ],
            'A flat near the school is for rent. It has two bedrooms, a living room, a kitchen and a little yard. The rent is three thousand yuan a month. How many bedrooms does the flat have?',
            'Ada rumah disewakan dekat kampus. Ada dua kamar, satu ruang tamu, satu dapur, dan halaman kecil. Sewanya tiga ribu yuan sebulan. Berapa kamar di rumah itu?',
          ),
          options: [
            say(['有', '三', '个', '房间', '。'], 'Three.', 'Tiga kamar.'),
            say(['有', '两', '个', '房间', '。'], 'Two.', 'Dua kamar.'),
            say(['没有', '房间', '。'], 'None.', 'Tidak ada kamar.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['要是', '你', '有', '空_kong4', '，', '就', '来', '我们', '家', '吧', '。'],
            "If you're free, come over to our place.",
            'Kalau kamu ada waktu, datanglah ke rumah kami.',
          ),
          distractors: ['把', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['要是', '房东', '不', '在', '家', '，', '你们', '怎么', '进', '门', '？'],
            "If the landlord isn't home, how will you get in?",
            'Kalau pemiliknya tidak di rumah, bagaimana kalian masuk?',
          ),
          options: [
            say(
              ['房东', '给', '了', '我们', '钥匙', '。'],
              'The landlord gave us keys.',
              'Pemilik rumah sudah memberi kami kunci.',
            ),
            say(['厨房', '很', '干净', '。'], 'The kitchen is clean.', 'Dapurnya bersih.'),
            say(['我', '去', '扔', '垃圾', '。'], "I'll take out the rubbish.", 'Saya buang sampah dulu.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '垃圾', options: ['lājī', 'lājí', 'lǎjī'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '个', '客厅', '够', '大', '的', '。'],
            'This living room is really big.',
            'Ruang tamu ini besar sekali.',
          ),
        },
        { kind: K.Write, word: '拉', char: '拉' },
        { kind: K.Match, words: ['出租', '窗户', '家具', '钥匙', '整理'] },
      ],
    },
  ],
};
