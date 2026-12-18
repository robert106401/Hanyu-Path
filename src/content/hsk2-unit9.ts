import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT9 teaches family relations, childhood and who helps whom at home.
 * Story: Rina tells Li Ming how her parents met, that she has loved drawing
 * birds since she was little, and how the family shares the housework.
 * Grammar: 二级 76, 77, 94, 96, 98, 107, 136, 137. All text is original.
 */
export const HSK2_UNIT9: Unit = {
  id: 'hsk2-u9',
  level: 2,
  title: { en: 'Family stories', id: 'Cerita keluarga' },
  scene: {
    en: 'Talk about husband and wife, your childhood, and who helps with what at home',
    id: 'Bercerita tentang suami istri, masa kecil, dan siapa membantu apa di rumah',
  },
  goal: {
    en: 'I can talk about my family, my childhood and who helps with what at home.',
    id: 'Saya bisa bercerita tentang keluarga, masa kecil saya, dan siapa membantu apa di rumah.',
  },
  emblem: '自己',
  lessons: [
    {
      id: 'hsk2-u9-l1',
      title: { en: 'Mum and Dad', id: 'Ibu dan Ayah' },
      teaches: ['丈夫', '妻子', '跟', '事情'],
      exercises: [
        {
          kind: K.NewWord,
          word: '丈夫',
          example: say(['爸爸', '是', '妈妈', '的', '丈夫', '。'], "Dad is Mum's husband.", 'Ayah adalah suami Ibu.'),
        },
        {
          kind: K.NewWord,
          word: '妻子',
          example: say(['妈妈', '是', '爸爸', '的', '妻子', '。'], "Mum is Dad's wife.", 'Ibu adalah istri Ayah.'),
        },
        { kind: K.ChooseMeaning, word: '丈夫', options: ['丈夫', '妻子', '爸爸'] },
        {
          kind: K.NewWord,
          word: '跟',
          example: say(
            ['丽娜', '跟', '妈妈', '去', '超市', '。'],
            'Rina goes to the supermarket with Mum.',
            'Rina pergi ke supermarket dengan Ibu.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 96、98〕跟: with, and', id: '〔二级 96、98〕跟: dengan, dan' },
            pattern: 'A + 跟 + B + 都/verb …',
            rule: {
              en: '跟 joins two people: A 跟 B 都… means "A and B both…". Before a verb it means "with": 跟妈妈去 is "go with Mum".',
              id: '跟 menghubungkan dua orang: A 跟 B 都… artinya "A dan B sama-sama…". Sebelum kata kerja artinya "dengan": 跟妈妈去 berarti "pergi dengan Ibu".',
            },
            examples: [
              say(
                ['爸爸', '跟', '妈妈', '都', '在', '家', '。'],
                'Dad and Mum are both at home.',
                'Ayah dan Ibu sama-sama di rumah.',
              ),
              say(
                ['李明', '跟', '丽娜', '说', '中文', '。'],
                'Li Ming speaks Chinese with Rina.',
                'Li Ming berbicara bahasa Mandarin dengan Rina.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['爸爸', '跟', '妈妈', '都', '在', '家', '。'],
            'Dad and Mum are both at home.',
            'Ayah dan Ibu sama-sama di rumah.',
          ),
          distractors: ['妻子', '吗'],
        },
        {
          kind: K.NewWord,
          word: '事情',
          example: say(
            ['妈妈', '今天', '有', '很', '多', '事情', '。'],
            'Mum has a lot to do today.',
            'Ibu punya banyak urusan hari ini.',
          ),
        },
        { kind: K.Listen, word: '妻子', options: ['妻子', '事情', '丈夫'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '今天', '有', '事情', '吗', '？'], 'Do you have anything on today?', 'Kamu ada urusan hari ini?'),
          options: [
            say(
              ['有', '，', '我', '要', '跟', '妈妈', '去', '医院', '。'],
              "Yes, I'm going to the hospital with Mum.",
              'Ada, saya mau ke rumah sakit dengan Ibu.',
            ),
            say(['她', '是', '我', '的', '妻子', '。'], 'She is my wife.', 'Dia istri saya.'),
            say(['我', '十', '九', '岁', '。'], 'I am nineteen.', 'Saya sembilan belas tahun.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '事情', options: ['事情', '时候', '妻子'] },
        { kind: K.Tone, word: '跟', options: ['gēn', 'gén', 'gěn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['爸爸', '跟', '妈妈', '都', '很', '忙', '。'],
            'Dad and Mum are both very busy.',
            'Ayah dan Ibu sama-sama sangat sibuk.',
          ),
        },
        { kind: K.Write, word: '妻子', char: '子' },
        { kind: K.Match, words: ['丈夫', '妻子', '跟', '事情', '爸爸'] },
      ],
    },
    {
      id: 'hsk2-u9-l2',
      title: { en: 'When I was little', id: 'Waktu aku kecil' },
      teaches: ['鸟', '画', '小时候', '从小', '自己'],
      exercises: [
        { kind: K.NewWord, word: '鸟', example: say(['丽娜', '喜欢', '鸟', '。'], 'Rina likes birds.', 'Rina suka burung.') },
        { kind: K.NewWord, word: '画', example: say(['丽娜', '画', '鸟', '。'], 'Rina draws birds.', 'Rina menggambar burung.') },
        { kind: K.Listen, word: '鸟', options: ['鸟', '画', '你'] },
        {
          kind: K.NewWord,
          word: '小时候',
          example: say(
            ['小时候', '，', '丽娜', '很', '喜欢', '画', '鸟', '。'],
            'When she was little, Rina loved drawing birds.',
            'Waktu kecil, Rina sangat suka menggambar burung.',
          ),
        },
        {
          kind: K.NewWord,
          word: '从小',
          example: say(
            ['她', '从小', '爱', '画', '画', '。'],
            'She has loved drawing since she was little.',
            'Dia suka menggambar sejak kecil.',
          ),
        },
        { kind: K.ChooseMeaning, word: '从小', options: ['从小', '小时候', '鸟'] },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '从小', '爱', '画', '鸟', '。'],
            'Rina has loved drawing birds since she was little.',
            'Rina suka menggambar burung sejak kecil.',
          ),
          distractors: ['事情', '妻子'],
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 77〕自己: oneself', id: '〔二级 77〕自己: sendiri' },
            pattern: 'who + 自己 + verb',
            rule: {
              en: '自己 after a person means they do it themselves, without help: 弟弟自己吃饭 is "my brother eats by himself".',
              id: '自己 setelah orang berarti melakukannya sendiri, tanpa bantuan: 弟弟自己吃饭 berarti "adik makan sendiri".',
            },
            examples: [
              say(
                ['弟弟', '想', '自己', '吃', '饭', '。'],
                'My little brother wants to eat by himself.',
                'Adik ingin makan sendiri.',
              ),
              say(['你', '自己', '去', '，', '可以', '吗', '？'], 'Can you go by yourself?', 'Kamu pergi sendiri, bisa?'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '自己',
          example: say(['我', '自己', '做饭', '。'], 'I cook by myself.', 'Saya memasak sendiri.'),
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '小时候', '喜欢', '什么', '？'],
            'What did you like when you were little?',
            'Waktu kecil kamu suka apa?',
          ),
          options: [
            say(
              ['我', '小时候', '喜欢', '画', '画', '。'],
              'When I was little I liked drawing.',
              'Waktu kecil saya suka menggambar.',
            ),
            say(['她', '是', '我', '的', '妻子', '。'], 'She is my wife.', 'Dia istri saya.'),
            say(['我', '自己', '。'], 'Myself.', 'Saya sendiri.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '画', options: ['画', '鸟', '自己'] },
        { kind: K.Tone, word: '鸟', options: ['niāo', 'niáo', 'niǎo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['小时候', '，', '我', '很', '喜欢', '画', '鸟', '。'],
            'When I was little I loved drawing birds.',
            'Waktu kecil saya sangat suka menggambar burung.',
          ),
        },
        { kind: K.Write, word: '小时候', char: '时' },
        { kind: K.Match, words: ['小时候', '从小', '画', '鸟', '自己'] },
      ],
    },
    {
      id: 'hsk2-u9-l3',
      title: { en: 'Why?', id: 'Mengapa?' },
      teaches: ['为什么', '让', '等'],
      exercises: [
        {
          kind: K.NewWord,
          word: '为什么',
          example: say(
            ['你', '为什么', '学', '中文', '？'],
            'Why do you study Chinese?',
            'Mengapa kamu belajar bahasa Mandarin?',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 76〕为什么: why', id: '〔二级 76〕为什么: mengapa' },
            pattern: 'who + 为什么 + verb ?',
            rule: {
              en: '为什么 goes after the person and before the verb. The word order stays the same as a normal sentence.',
              id: '为什么 diletakkan setelah orang dan sebelum kata kerja. Urutan katanya sama seperti kalimat biasa.',
            },
            examples: [
              say(['你', '为什么', '学', '中文', '？'], 'Why do you study Chinese?', 'Mengapa kamu belajar bahasa Mandarin?'),
              say(['弟弟', '为什么', '不', '吃', '饭', '？'], "Why isn't my little brother eating?", 'Mengapa adik tidak makan?'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '让',
          example: say(['妈妈', '让', '我', '睡觉', '。'], 'Mum tells me to go to sleep.', 'Ibu menyuruh saya tidur.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 107、136〕A 让 B + verb', id: '〔二级 107、136〕A 让 B + kata kerja' },
            pattern: 'A + 让 + B + verb',
            rule: {
              en: 'A 让 B do something: A asks or lets B do it. B is the one who does the second verb.',
              id: 'A 让 B melakukan sesuatu: A menyuruh atau membiarkan B melakukannya. B yang melakukan kata kerja kedua.',
            },
            examples: [
              say(['老师', '让', '我们', '读书', '。'], 'The teacher has us read.', 'Guru menyuruh kami membaca.'),
              say(
                ['妈妈', '让', '弟弟', '去', '睡觉', '。'],
                'Mum tells my little brother to go to bed.',
                'Ibu menyuruh adik pergi tidur.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '等',
          example: say(['请', '等', '一下', '。'], 'Please wait a moment.', 'Tolong tunggu sebentar.'),
        },
        { kind: K.Listen, word: '等', options: ['等', '让', '跟'] },
        {
          kind: K.Build,
          sentence: say(['妈妈', '让', '我', '等', '她', '。'], 'Mum asks me to wait for her.', 'Ibu menyuruh saya menunggunya.'),
          distractors: ['为什么', '跟'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '为什么', '学', '中文', '？'], 'Why do you study Chinese?', 'Mengapa kamu belajar bahasa Mandarin?'),
          options: [
            say(['我', '想', '去', '中国', '读书', '。'], 'I want to study in China.', 'Saya ingin sekolah di Tiongkok.'),
            say(['我', '在', '等', '妈妈', '。'], "I'm waiting for Mum.", 'Saya sedang menunggu Ibu.'),
            say(['他', '是', '我', '的', '丈夫', '。'], 'He is my husband.', 'Dia suami saya.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '让', options: ['让', '等', '为什么'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['妈妈', '让', '你', '做', '什么', '？'],
            'What does your mum ask you to do?',
            'Ibumu menyuruhmu melakukan apa?',
          ),
          options: [
            say(['妈妈', '让', '我', '做饭', '。'], 'Mum asks me to cook.', 'Ibu menyuruh saya memasak.'),
            say(['我', '从小', '喜欢', '鸟', '。'], "I've liked birds since I was little.", 'Saya suka burung sejak kecil.'),
            say(['我', '不', '知道', '为什么', '。'], "I don't know why.", 'Saya tidak tahu mengapa.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '为什么', options: ['wéi shénme', 'wèi shénme', 'wěi shénme'] },
        {
          kind: K.Speak,
          sentence: say(
            ['请', '等', '一下', '，', '我', '跟', '你', '去', '。'],
            "Please wait a moment, I'll go with you.",
            'Tolong tunggu sebentar, saya ikut denganmu.',
          ),
        },
        { kind: K.Write, word: '为什么', char: '为' },
        { kind: K.Match, words: ['为什么', '让', '等', '跟', '自己'] },
      ],
    },
    {
      id: 'hsk2-u9-l4',
      title: { en: 'Helping at home', id: 'Membantu di rumah' },
      teaches: ['帮', '帮忙'],
      exercises: [
        {
          kind: K.NewWord,
          word: '帮',
          example: say(['我', '帮', '妈妈', '做饭', '。'], 'I help Mum cook.', 'Saya membantu Ibu memasak.'),
        },
        {
          kind: K.NewWord,
          word: '帮忙',
          example: say(['谢谢', '你', '帮忙', '！'], 'Thanks for your help!', 'Terima kasih atas bantuanmu!'),
        },
        { kind: K.Listen, word: '帮', options: ['帮', '跟', '等'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 94〕给 + person + verb', id: '〔二级 94〕给 + orang + kata kerja' },
            pattern: 'A + 给 + B + verb',
            rule: {
              en: 'Put 给 + a person before the verb to say who the action is for or who it reaches: 给妈妈打电话 is "phone Mum".',
              id: 'Letakkan 给 + orang sebelum kata kerja untuk menyebut untuk siapa tindakan itu: 给妈妈打电话 berarti "menelepon Ibu".',
            },
            examples: [
              say(['我', '给', '妈妈', '打电话', '。'], 'I phone Mum.', 'Saya menelepon Ibu.'),
              say(
                ['姐姐', '给', '弟弟', '做饭', '。'],
                'My big sister cooks for my little brother.',
                'Kakak memasak untuk adik.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['姐姐', '给', '弟弟', '做饭', '。'],
            'My big sister cooks for my little brother.',
            'Kakak memasak untuk adik.',
          ),
          distractors: ['为什么', '鸟'],
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 137〕verb + 给 + person + thing', id: '〔二级 137〕kata kerja + 给 + orang + benda' },
            pattern: 'A + 买/卖 + 给 + B + thing',
            rule: {
              en: 'After verbs like 买 and 卖, add 给 + the person who gets the thing, then the thing itself.',
              id: 'Setelah kata kerja seperti 买 dan 卖, tambahkan 给 + orang yang menerima, lalu bendanya.',
            },
            examples: [
              say(
                ['李明', '买', '给', '丽娜', '一', '杯', '茶', '。'],
                'Li Ming buys Rina a cup of tea.',
                'Li Ming membelikan Rina secangkir teh.',
              ),
              say(['爸爸', '买', '给', '我', '一', '本', '书', '。'], 'Dad buys me a book.', 'Ayah membelikan saya sebuah buku.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['爸爸', '买', '给', '我', '一', '本', '书', '。'],
            'Dad buys me a book.',
            'Ayah membelikan saya sebuah buku.',
          ),
          distractors: ['让', '杯'],
        },
        { kind: K.ChooseHanzi, word: '帮忙', options: ['帮忙', '事情', '让'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['在', '家', '里', '，', '你', '帮', '妈妈', '做', '什么', '？'],
            'At home, what do you help Mum with?',
            'Di rumah, kamu membantu Ibu apa?',
          ),
          options: [
            say(['我', '帮', '妈妈', '做饭', '。'], 'I help Mum cook.', 'Saya membantu Ibu memasak.'),
            say(['我', '爸爸', '是', '她', '的', '丈夫', '。'], 'My dad is her husband.', 'Ayah saya suaminya.'),
            say(['我', '在', '等', '你', '。'], "I'm waiting for you.", 'Saya sedang menunggumu.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['谢谢', '你', '帮忙', '！'], 'Thanks for your help!', 'Terima kasih atas bantuanmu!'),
          options: [
            say(['不客气', '。'], "You're welcome.", 'Sama-sama.'),
            say(['为什么', '？'], 'Why?', 'Mengapa?'),
            say(['我', '自己', '。'], 'Myself.', 'Saya sendiri.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '帮', options: ['bāng', 'báng', 'bǎng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['弟弟', '让', '我', '帮', '他', '。'],
            'My little brother asks me to help him.',
            'Adik meminta saya membantunya.',
          ),
        },
        { kind: K.Write, word: '帮', char: '帮' },
        { kind: K.Match, words: ['帮', '帮忙', '让', '事情', '等'] },
      ],
    },
    {
      id: 'hsk2-u9-l5',
      title: { en: 'Review: our family', id: 'Ulasan: keluarga kami' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '妻子', options: ['妻子', '丈夫', '自己'] },
        {
          kind: K.Build,
          sentence: say(
            ['爸爸', '在', '医院', '认识', '了', '妈妈', '。'],
            'Dad met Mum at the hospital.',
            'Ayah berkenalan dengan Ibu di rumah sakit.',
          ),
          distractors: ['鸟', '等'],
        },
        { kind: K.Listen, word: '事情', options: ['事情', '自己', '小时候'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '小时候', '爱', '做', '什么', '？'],
            'What did you love doing when you were little?',
            'Waktu kecil kamu suka melakukan apa?',
          ),
          options: [
            say(
              ['我', '从小', '爱', '画', '画', '。'],
              "I've loved drawing since I was little.",
              'Saya suka menggambar sejak kecil.',
            ),
            say(['她', '是', '我', '的', '妻子', '。'], 'She is my wife.', 'Dia istri saya.'),
            say(['我', '帮', '你', '。'], "I'll help you.", 'Saya bantu kamu.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['妈妈', '让', '弟弟', '自己', '吃', '饭', '。'],
            'Mum has my little brother eat by himself.',
            'Ibu menyuruh adik makan sendiri.',
          ),
          distractors: ['鸟', '为什么'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '家', '里', '谁', '做饭', '？'], 'Who cooks in your family?', 'Siapa yang memasak di rumahmu?'),
          options: [
            say(
              ['我', '妈妈', '做饭', '，', '我', '帮', '她', '。'],
              'My mum cooks and I help her.',
              'Ibu saya memasak, saya membantunya.',
            ),
            say(['我', '在', '画', '鸟', '。'], "I'm drawing a bird.", 'Saya sedang menggambar burung.'),
            say(['我', '跟', '你', '去', '。'], "I'll go with you.", 'Saya ikut denganmu.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '从小', options: ['从小', '小时候', '为什么'] },
        { kind: K.Speak, sentence: say(['谢谢', '你', '帮忙', '！'], 'Thanks for your help!', 'Terima kasih atas bantuanmu!') },
        { kind: K.Write, word: '为什么', char: '么' },
        { kind: K.Match, words: ['丈夫', '妻子', '小时候', '为什么', '帮忙'] },
      ],
    },
  ],
};
