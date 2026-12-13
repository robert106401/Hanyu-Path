import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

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
