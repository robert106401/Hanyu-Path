import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK1_UNIT11 teaches hunger and thirst, suggestions with 吧, doing things
 * together, polite invitations with 请, everyday food and asking for help.
 * Story: Rina invites Li Ming and Teacher Wang home for a meal. All text is original.
 */
export const HSK1_UNIT11: Unit = {
  id: 'hsk1-u11',
  level: 1,
  title: { en: 'Meals together', id: 'Makan bersama' },
  scene: {
    en: 'Say you are hungry, invite guests in, offer food and drink, and ask for a hand',
    id: 'Mengatakan lapar, mempersilakan tamu masuk, menawarkan makanan dan minuman, dan minta bantuan',
  },
  emblem: '吃饭',
  lessons: [
    {
      id: 'hsk1-u11-l1',
      title: { en: "I'm hungry!", id: 'Aku lapar!' },
      teaches: ['饿', '渴', '饭', '吃饭', '吧', '面包'],
      exercises: [
        { kind: K.NewWord, word: '饿', example: say(['我', '很', '饿', '。'], "I'm really hungry.", 'Saya lapar sekali.') },
        { kind: K.NewWord, word: '渴', example: say(['你', '渴', '吗', '？'], 'Are you thirsty?', 'Kamu haus?') },
        { kind: K.Listen, word: '饿', options: ['饿', '渴', '喝'] },
        { kind: K.NewWord, word: '饭', example: say(['妈妈', '做', '饭', '。'], 'Mum is cooking.', 'Ibu memasak.') },
        { kind: K.NewWord, word: '吃饭', example: say(['我', '想', '吃饭', '。'], 'I want to eat.', 'Saya ingin makan.') },
        { kind: K.ChooseHanzi, word: '饭', options: ['饭', '米饭', '饭店'] },
        { kind: K.NewWord, word: '吧', example: say(['吃饭', '吧', '！'], "Let's eat!", 'Ayo makan!') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '吧: making a suggestion', id: '吧: memberi usul' },
            pattern: '(you) + verb + 吧',
            rule: {
              en: 'Put 吧 at the end of a sentence to suggest something in a friendly way, like "let\'s …" or "why don\'t you …". It is softer than an order. You can leave out 你 when it is clear who you mean.',
              id: 'Letakkan 吧 di akhir kalimat untuk memberi usul dengan ramah, seperti "ayo …" atau "…, ya". Lebih halus daripada perintah. 你 boleh dihilangkan kalau sudah jelas siapa yang dimaksud.',
            },
            examples: [
              say(['去', '我', '家', '吃饭', '吧', '！'], "Let's go and eat at my place!", 'Ayo makan di rumah saya!'),
              say(['你', '喝', '水', '吧', '。'], 'Have some water.', 'Minumlah air.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['去', '饭店', '吃饭', '吧', '！'], "Let's go and eat at a restaurant!", 'Ayo makan di restoran!'),
          distractors: ['吗', '呢'],
        },
        {
          kind: K.NewWord,
          word: '面包',
          example: say(
            ['我', '有', '面包', '，', '你', '吃', '吧', '。'],
            'I have some bread. Have some.',
            'Saya punya roti. Makanlah.',
          ),
        },
        { kind: K.ChooseMeaning, word: '渴', options: ['饿', '渴', '喝'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我', '很', '饿', '。'], "I'm really hungry.", 'Saya lapar sekali.'),
          options: [
            say(['你', '吃', '面包', '吧', '。'], 'Have some bread.', 'Makanlah roti.'),
            say(['我', '不', '渴', '。'], "I'm not thirsty.", 'Saya tidak haus.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '很', '渴', '，', '想', '喝', '水', '。'],
            "I'm very thirsty. I'd like some water.",
            'Saya haus sekali, ingin minum air.',
          ),
          distractors: ['饿', '吃'],
        },
        { kind: K.Listen, word: '面包', options: ['面包', '米饭', '现在'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '渴', '吗', '？'], 'Are you thirsty?', 'Kamu haus?'),
          options: [
            say(['我', '在', '家', '。'], "I'm at home.", 'Saya di rumah.'),
            say(['我', '不', '渴', '，', '我', '很', '饿', '。'], "I'm not thirsty, I'm hungry.", 'Saya tidak haus, saya lapar.'),
            say(['我', '喜欢', '面包', '。'], 'I like bread.', 'Saya suka roti.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '饿', options: ['ē', 'é', 'è'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '很', '饿', '，', '吃饭', '吧', '！'],
            "I'm starving. Let's eat!",
            'Saya lapar sekali. Ayo makan!',
          ),
        },
        { kind: K.Write, word: '饭', char: '饭' },
        { kind: K.Match, words: ['饿', '渴', '饭', '吃饭', '面包'] },
      ],
    },
    {
      id: 'hsk1-u11-l2',
      title: { en: 'Please come in', id: 'Silakan masuk' },
      teaches: ['一起', '请问', '请', '请进', '请坐', '坐下'],
      exercises: [
        {
          kind: K.NewWord,
          word: '一起',
          example: say(
            ['李明', '和', '丽娜', '一起', '去', '学校', '。'],
            'Li Ming and Rina go to school together.',
            'Li Ming dan Rina pergi ke sekolah bersama.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '一起 + verb: doing things together', id: '一起 + kata kerja: melakukan bersama' },
            pattern: 'A 和 B + 一起 + verb',
            rule: {
              en: '一起 means "together". It always goes before the verb, not at the end of the sentence as in English. Name the people first, joined with 和: 我和朋友一起吃饭.',
              id: '一起 berarti "bersama". Letaknya selalu sebelum kata kerja, bukan di akhir kalimat. Sebut orangnya dulu, digabung dengan 和: 我和朋友一起吃饭.',
            },
            examples: [
              say(['我', '和', '朋友', '一起', '吃饭', '。'], 'I eat with my friend.', 'Saya makan bersama teman.'),
              say(['一起', '去', '吧', '！'], "Let's go together!", 'Ayo pergi bersama!'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['他', '和', '老师', '一起', '喝', '茶', '。'],
            'He drinks tea with the teacher.',
            'Dia minum teh bersama guru.',
          ),
          distractors: ['吧', '都'],
        },
        {
          kind: K.NewWord,
          word: '请问',
          example: say(
            ['请问', '，', '这', '是', '丽娜', '家', '吗', '？'],
            "Excuse me, is this Rina's home?",
            'Permisi, apakah ini rumah Rina?',
          ),
        },
        {
          kind: K.NewWord,
          word: '请进',
          example: say(['老师', '，', '请进', '！'], 'Please come in, teacher!', 'Silakan masuk, Guru!'),
        },
        { kind: K.NewWord, word: '请坐', example: say(['请坐', '！'], 'Please have a seat!', 'Silakan duduk!') },
        { kind: K.Listen, word: '请进', options: ['请进', '请坐', '请问'] },
        { kind: K.NewWord, word: '请', example: say(['请', '喝', '茶', '。'], 'Please have some tea.', 'Silakan minum teh.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '请 + verb: polite invitations', id: '请 + kata kerja: mempersilakan dengan sopan' },
            pattern: '请 + verb (+ thing)',
            rule: {
              en: 'Put 请 before a verb to invite someone politely: "please …". 请进 (come in) and 请坐 (have a seat) are so common that we learn them as single words. 请问 means "excuse me, may I ask" and starts a question.',
              id: 'Letakkan 请 sebelum kata kerja untuk mempersilakan dengan sopan: "silakan …". 请进 (silakan masuk) dan 请坐 (silakan duduk) sangat sering dipakai, jadi dipelajari sebagai satu kata. 请问 berarti "permisi, numpang tanya" dan dipakai di awal pertanyaan.',
            },
            examples: [
              say(['请', '喝', '茶', '。'], 'Please have some tea.', 'Silakan minum teh.'),
              say(['老师', '，', '请', '吃', '水果', '。'], 'Teacher, please have some fruit.', 'Guru, silakan makan buah.'),
            ],
          },
        },
        { kind: K.NewWord, word: '坐下', example: say(['你', '坐下', '吧', '。'], 'Sit down.', 'Duduklah.') },
        { kind: K.ChooseMeaning, word: '请问', options: ['请问', '请进', '谢谢'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['请问', '，', '这', '是', '丽娜', '家', '吗', '？'],
            "Excuse me, is this Rina's home?",
            'Permisi, apakah ini rumah Rina?',
          ),
          options: [
            say(['她', '是', '医生', '。'], 'She is a doctor.', 'Dia dokter.'),
            say(['我', '不', '渴', '。'], "I'm not thirsty.", 'Saya tidak haus.'),
            say(['是', '，', '请进', '！'], 'Yes, please come in!', 'Ya, silakan masuk!'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '坐下', '，', '喝', '杯', '茶', '吧', '。'],
            'Please sit down and have a cup of tea.',
            'Silakan duduk dan minum secangkir teh.',
          ),
          distractors: ['个', '请进'],
        },
        { kind: K.ChooseHanzi, word: '坐下', options: ['坐下', '请坐', '请进'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['请坐', '！', '请', '喝', '茶', '。'],
            'Have a seat! Please have some tea.',
            'Silakan duduk! Silakan minum teh.',
          ),
          options: [
            say(['谢谢', '！'], 'Thank you!', 'Terima kasih!'),
            say(['没关系', '。'], "It's OK.", 'Tidak apa-apa.'),
            say(['再见', '！'], 'Goodbye!', 'Sampai jumpa!'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '和', '李明', '一起', '去', '丽娜', '家', '。'],
            "I'm going to Rina's home with Li Ming.",
            'Saya pergi ke rumah Rina bersama Li Ming.',
          ),
          distractors: ['吧', '请'],
        },
        { kind: K.Tone, word: '请', options: ['qīng', 'qíng', 'qǐng'] },
        { kind: K.Speak, sentence: say(['请进', '！', '请坐', '！'], 'Come in! Have a seat!', 'Silakan masuk! Silakan duduk!') },
        { kind: K.Write, word: '请', char: '请' },
        { kind: K.Match, words: ['一起', '请问', '请进', '请坐', '坐下'] },
      ],
    },
    {
      id: 'hsk1-u11-l3',
      title: { en: "Dinner's ready", id: 'Makanan sudah siap' },
      teaches: ['面条儿', '鸡蛋', '肉', '包子', '好吃'],
      exercises: [
        {
          kind: K.NewWord,
          word: '面条儿',
          example: say(['我', '喜欢', '吃', '面条儿', '。'], 'I like eating noodles.', 'Saya suka makan mi.'),
        },
        { kind: K.NewWord, word: '鸡蛋', example: say(['妈妈', '买', '鸡蛋', '。'], 'Mum buys eggs.', 'Ibu membeli telur.') },
        { kind: K.Listen, word: '鸡蛋', options: ['鸡蛋', '几', '面条儿'] },
        {
          kind: K.NewWord,
          word: '肉',
          example: say(['我', '想', '吃', '肉', '。'], "I'd like some meat.", 'Saya ingin makan daging.'),
        },
        {
          kind: K.NewWord,
          word: '包子',
          example: say(['妈妈', '做', '包子', '。'], 'Mum is making steamed buns.', 'Ibu membuat bakpao.'),
        },
        { kind: K.ChooseMeaning, word: '肉', options: ['肉', '菜', '水果'] },
        {
          kind: K.NewWord,
          word: '好吃',
          example: say(['妈妈', '做', '的', '菜', '很', '好吃', '。'], "Mum's cooking is delicious.", 'Masakan Ibu enak sekali.'),
        },
        {
          kind: K.Build,
          sentence: say(['这', '个', '包子', '很', '好吃', '！'], 'This steamed bun is delicious!', 'Bakpao ini enak sekali!'),
          distractors: ['吧', '杯'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '是', '印度尼西亚', '菜', '，', '好吃', '吗', '？'],
            'This is Indonesian food. Is it good?',
            'Ini masakan Indonesia. Enak?',
          ),
          options: [
            say(['我', '是', '中国', '人', '。'], 'I am Chinese.', 'Saya orang Tiongkok.'),
            say(['很', '好吃', '！'], "It's delicious!", 'Enak sekali!'),
            say(['我', '很', '渴', '。'], "I'm very thirsty.", 'Saya haus sekali.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '吃', '鸡蛋', '和', '面条儿', '。'],
            'Please have some eggs and noodles.',
            'Silakan makan telur dan mi.',
          ),
          distractors: ['一起', '个'],
        },
        { kind: K.ChooseHanzi, word: '面条儿', options: ['面条儿', '面包', '包子'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喜欢', '吃', '什么', '？'], 'What do you like to eat?', 'Kamu suka makan apa?'),
          options: [
            say(['我', '和', '他', '一起', '吃', '。'], 'I eat with him.', 'Saya makan bersama dia.'),
            say(['包子', '五', '块', '钱', '。'], 'The buns are 5 yuan.', 'Bakpaonya 5 yuan.'),
            say(
              ['我', '喜欢', '吃', '包子', '和', '肉', '。'],
              'I like steamed buns and meat.',
              'Saya suka makan bakpao dan daging.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '肉', options: ['róu', 'rǒu', 'ròu'] },
        {
          kind: K.Speak,
          sentence: say(
            ['妈妈', '做', '的', '包子', '很', '好吃', '。'],
            "Mum's steamed buns are delicious.",
            'Bakpao buatan Ibu enak sekali.',
          ),
        },
        { kind: K.Write, word: '肉', char: '肉' },
        { kind: K.Match, words: ['好吃', '面条儿', '鸡蛋', '肉', '包子'] },
      ],
    },
    {
      id: 'hsk1-u11-l4',
      title: { en: 'Can I help?', id: 'Boleh saya bantu?' },
      teaches: ['帮', '帮忙', '一下儿', '杯子', '牛奶'],
      exercises: [
        {
          kind: K.NewWord,
          word: '帮',
          example: say(['我', '帮', '妈妈', '做', '饭', '。'], 'I help Mum cook.', 'Saya membantu Ibu memasak.'),
        },
        { kind: K.NewWord, word: '帮忙', example: say(['要', '帮忙', '吗', '？'], 'Do you need a hand?', 'Perlu bantuan?') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '帮 or 帮忙?', id: '帮 atau 帮忙?' },
            pattern: '帮 + person (+ verb) · 帮忙 (no person after it)',
            rule: {
              en: 'Both mean "help". 帮 takes the person you help, and can add what you help with: 帮妈妈做饭. 帮忙 already contains its object, so nothing comes after it: say 谢谢你帮忙, never 帮忙我.',
              id: 'Keduanya berarti "membantu". 帮 diikuti orang yang dibantu, lalu boleh ditambah kegiatannya: 帮妈妈做饭. 帮忙 sudah lengkap, jadi tidak diikuti orang: katakan 谢谢你帮忙, jangan 帮忙我.',
            },
            examples: [
              say(['我', '帮', '你', '。'], "I'll help you.", 'Saya bantu kamu.'),
              say(['谢谢', '你', '帮忙', '！'], 'Thanks for your help!', 'Terima kasih atas bantuanmu!'),
            ],
          },
        },
        { kind: K.Listen, word: '帮忙', options: ['帮忙', '饭店', '包子'] },
        {
          kind: K.NewWord,
          word: '一下儿',
          example: say(
            ['你', '帮', '我', '一下儿', '，', '好', '吗', '？'],
            'Could you give me a hand?',
            'Bisa bantu saya sebentar?',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: 'Verb + 一下儿: just for a moment', id: 'Kata kerja + 一下儿: sebentar saja' },
            pattern: 'verb (+ person) + 一下儿',
            rule: {
              en: '一下儿 after a verb makes the action short and light, so a request sounds softer and more polite: 帮我一下儿 is "give me a quick hand". When a person follows the verb, 一下儿 comes after the person.',
              id: '一下儿 setelah kata kerja membuat tindakan terasa singkat dan ringan, sehingga permintaan terdengar lebih halus dan sopan: 帮我一下儿 berarti "bantu saya sebentar". Kalau ada orang setelah kata kerja, 一下儿 diletakkan setelah orang itu.',
            },
            examples: [
              say(['你', '帮', '我', '一下儿', '，', '好', '吗', '？'], 'Could you give me a hand?', 'Bisa bantu saya sebentar?'),
              say(
                ['认识', '一下儿', '，', '我', '叫', '李明', '。'],
                "Let me introduce myself: I'm Li Ming.",
                'Kenalkan, nama saya Li Ming.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '杯子',
          example: say(['这', '是', '我', '的', '杯子', '。'], 'This is my cup.', 'Ini cangkir saya.'),
        },
        {
          kind: K.NewWord,
          word: '牛奶',
          example: say(
            ['弟弟', '喜欢', '喝', '牛奶', '。'],
            'My younger brother likes milk.',
            'Adik laki-laki saya suka minum susu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '杯子', options: ['杯子', '牛奶', '鸡蛋'] },
        {
          kind: K.Build,
          sentence: say(['杯子', '在', '哪儿', '？'], 'Where are the cups?', 'Cangkirnya di mana?'),
          distractors: ['吧', '杯'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '帮', '我', '一下儿', '，', '好', '吗', '？'],
            'Could you give me a hand?',
            'Bisa bantu saya sebentar?',
          ),
          options: [
            say(['好', '，', '我', '帮', '你', '。'], "Sure, I'll help you.", 'Baik, saya bantu kamu.'),
            say(['不客气', '。'], "You're welcome.", 'Sama-sama.'),
            say(['我', '很', '饿', '。'], "I'm very hungry.", 'Saya lapar sekali.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '帮', '你', '买', '牛奶', '吧', '。'],
            'Let me buy the milk for you.',
            'Biar saya belikan susunya untukmu.',
          ),
          distractors: ['帮忙', '一起'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['要', '帮忙', '吗', '？'], 'Do you need a hand?', 'Perlu bantuan?'),
          options: [
            say(['他', '是', '医生', '。'], 'He is a doctor.', 'Dia dokter.'),
            say(
              ['谢谢', '！', '你', '帮', '我', '一下儿', '吧', '。'],
              'Thanks! Please give me a hand.',
              'Terima kasih! Tolong bantu saya sebentar.',
            ),
            say(['我', '今年', '十', '九', '岁', '。'], "I'm nineteen this year.", 'Tahun ini saya sembilan belas tahun.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseHanzi, word: '一下儿', options: ['一下儿', '一起', '一'] },
        {
          kind: K.Build,
          sentence: say(['谢谢', '你', '帮忙', '！'], 'Thanks for your help!', 'Terima kasih atas bantuanmu!'),
          distractors: ['帮', '吧'],
        },
        { kind: K.Tone, word: '牛奶', options: ['niūnǎi', 'niúnǎi', 'niǔnǎi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['你', '帮', '我', '一下儿', '，', '好', '吗', '？'],
            'Could you give me a hand?',
            'Bisa bantu saya sebentar?',
          ),
        },
        { kind: K.Write, word: '帮', char: '帮' },
        { kind: K.Match, words: ['帮', '帮忙', '一下儿', '杯子', '牛奶'] },
      ],
    },
    {
      id: 'hsk1-u11-review',
      title: { en: 'Meals review', id: 'Ulasan makan bersama' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '渴', options: ['渴', '喝', '饿'] },
        {
          kind: K.Build,
          sentence: say(['老师', '，', '请', '喝', '茶', '。'], 'Teacher, please have some tea.', 'Guru, silakan minum teh.'),
          distractors: ['一起', '杯子'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '饿', '吗', '？'], 'Are you hungry?', 'Kamu lapar?'),
          options: [
            say(['我', '和', '朋友', '一起', '。'], "I'm with a friend.", 'Saya bersama teman.'),
            say(['这', '是', '面包', '。'], 'This is bread.', 'Ini roti.'),
            say(['我', '不', '饿', '，', '我', '很', '渴', '。'], "I'm not hungry, I'm thirsty.", 'Saya tidak lapar, saya haus.'),
          ],
          answer: 2,
        },
        { kind: K.ChooseMeaning, word: '一起', options: ['一起', '一下儿', '都'] },
        {
          kind: K.Build,
          sentence: say(['一起', '吃', '面条儿', '吧', '！'], "Let's have noodles together!", 'Ayo makan mi bersama!'),
          distractors: ['吗', '请问'],
        },
        { kind: K.Tone, word: '渴', options: ['kē', 'ké', 'kě'] },
        { kind: K.ChooseHanzi, word: '鸡蛋', options: ['鸡蛋', '面包', '牛奶'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我', '很', '渴', '。'], "I'm really thirsty.", 'Saya haus sekali.'),
          options: [
            say(['你', '喝', '杯', '牛奶', '吧', '。'], 'Have a glass of milk.', 'Minumlah segelas susu.'),
            say(['我', '有', '两', '个', '妹妹', '。'], 'I have two younger sisters.', 'Saya punya dua adik perempuan.'),
            say(['今天', '星期天', '。'], 'Today is Sunday.', 'Hari ini hari Minggu.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['谢谢', '你', '帮', '我', '！'], 'Thank you for helping me!', 'Terima kasih sudah membantu saya!'),
          distractors: ['帮忙', '吧'],
        },
        { kind: K.Listen, word: '面条儿', options: ['面条儿', '面包', '米饭'] },
        {
          kind: K.Speak,
          sentence: say(
            ['请进', '！', '一起', '吃饭', '吧', '！'],
            "Come in! Let's eat together!",
            'Silakan masuk! Ayo makan bersama!',
          ),
        },
        { kind: K.Write, word: '面包', char: '面' },
        { kind: K.Match, words: ['饿', '请坐', '好吃', '杯子', '帮忙'] },
      ],
    },
  ],
};
