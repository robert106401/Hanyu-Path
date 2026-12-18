import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT8 teaches weather and health: sunny and cloudy days, feeling
 * unwell, tiredness, medicine and giving reasons. Story: it is cloudy and
 * rainy in Jakarta, Rina's younger brother feels unwell, and their mother,
 * a doctor, tells him how to take his medicine and to rest at home. Only
 * 2025 HSK level 1 words and level 2 words taught in this or earlier HSK 2
 * units appear; grammar cards name their 2025 syllabus numbers. All text is
 * original.
 */
export const HSK2_UNIT8: Unit = {
  id: 'hsk2-u8',
  level: 2,
  title: { en: 'Weather & health', id: 'Cuaca & kesehatan' },
  scene: {
    en: 'Talk about sunny and cloudy days, say what hurts and read how to take medicine',
    id: 'Membicarakan hari cerah dan mendung, mengatakan apa yang sakit, dan membaca aturan minum obat',
  },
  goal: {
    en: 'I can talk about the weather, say what hurts and understand how to take medicine.',
    id: 'Saya bisa membicarakan cuaca, mengatakan bagian yang sakit, dan memahami cara minum obat.',
  },
  emblem: '药',
  lessons: [
    {
      id: 'hsk2-u8-l1',
      title: { en: 'Sunny or cloudy?', id: 'Cerah atau mendung?' },
      teaches: ['晴', '阴', '可能', '快要', '已经'],
      exercises: [
        {
          kind: K.NewWord,
          word: '晴',
          example: say(['雅加达', '今天', '晴', '。'], 'It is sunny in Jakarta today.', 'Hari ini Jakarta cerah.'),
        },
        {
          kind: K.NewWord,
          word: '阴',
          example: say(
            ['今天', '阴', '，', '不', '太', '热', '。'],
            'It is cloudy today, not too hot.',
            'Hari ini mendung, tidak terlalu panas.',
          ),
        },
        { kind: K.ChooseMeaning, word: '阴', options: ['阴', '晴', '雨'] },
        {
          kind: K.NewWord,
          word: '可能',
          example: say(['明天', '可能', '下雨', '。'], 'It may rain tomorrow.', 'Besok mungkin hujan.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 74〕可能 "maybe"', id: '〔二级 74〕可能 "mungkin"' },
            pattern: 'Subject + 可能 + verb',
            rule: {
              en: '可能 goes before the verb to say something is likely but not sure.',
              id: '可能 diletakkan sebelum kata kerja untuk mengatakan sesuatu mungkin terjadi, tetapi belum pasti.',
            },
            examples: [
              say(['明天', '可能', '下雨', '。'], 'It may rain tomorrow.', 'Besok mungkin hujan.'),
              say(
                ['弟弟', '可能', '在', '家', '。'],
                'My younger brother is probably at home.',
                'Adik laki-laki mungkin di rumah.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '快要',
          example: say(['快要', '下雨', '了', '。'], 'It is about to rain.', 'Sebentar lagi hujan.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 113〕快要……了 "about to"', id: '〔二级 113〕快要……了 "hampir; sebentar lagi"' },
            pattern: '快要 + verb / time + 了',
            rule: {
              en: 'Put 快要 before what is about to happen and 了 at the end. Both are needed.',
              id: 'Letakkan 快要 sebelum hal yang akan segera terjadi dan 了 di akhir. Keduanya harus ada.',
            },
            examples: [
              say(['快要', '下雨', '了', '。'], 'It is about to rain.', 'Sebentar lagi hujan.'),
              say(
                ['快要', '八', '点', '了', '，', '我们', '去', '学校', '吧', '。'],
                "It's nearly eight. Let's go to school.",
                'Sudah hampir jam delapan, ayo kita ke sekolah.',
              ),
            ],
          },
        },
        { kind: K.NewWord, word: '已经', example: say(['已经', '下雨', '了', '。'], 'It is already raining.', 'Sudah hujan.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 86〕已经 "already" and 还没有 "not yet"', id: '〔二级 86〕已经 "sudah" dan 还没有 "belum"' },
            pattern: '已经 + verb + 了 · 还没有 + verb',
            rule: {
              en: '已经 … 了 says something has already happened. To say it has not happened yet, use 还没有 before the verb, with no 了.',
              id: '已经 … 了 mengatakan sesuatu sudah terjadi. Untuk mengatakan belum terjadi, pakai 还没有 sebelum kata kerja, tanpa 了.',
            },
            examples: [
              say(['已经', '十', '点', '了', '。'], 'It is already ten o’clock.', 'Sudah jam sepuluh.'),
              say(['弟弟', '还', '没有', '起床', '。'], 'My younger brother has not got up yet.', 'Adik laki-laki belum bangun.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['今天', '阴', '，', '快要', '下雨', '了', '。'],
            'It is cloudy today; it is about to rain.',
            'Hari ini mendung, sebentar lagi hujan.',
          ),
          distractors: ['晴', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['今天', '天气', '怎么样', '？'], 'What is the weather like today?', 'Bagaimana cuaca hari ini?'),
          options: [
            say(['今天', '晴', '，', '很', '热', '。'], 'It is sunny and hot today.', 'Hari ini cerah dan panas.'),
            say(['我', '已经', '吃', '了', '。'], 'I have already eaten.', 'Saya sudah makan.'),
            say(['我', '是', '中国', '人', '。'], 'I am Chinese.', 'Saya orang Tiongkok.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['明天', '天气', '怎么样', '？'], 'What will the weather be like tomorrow?', 'Bagaimana cuaca besok?'),
          options: [
            say(['明天', '阴', '，', '可能', '下雨', '。'], 'Cloudy tomorrow; it may rain.', 'Besok mendung, mungkin hujan.'),
            say(['我', '明天', '去', '学校', '。'], 'I am going to school tomorrow.', 'Besok saya ke sekolah.'),
            say(['已经', '十', '点', '了', '。'], 'It is already ten o’clock.', 'Sudah jam sepuluh.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '晴', options: ['qīng', 'qíng', 'qǐng'] },
        { kind: K.Speak, sentence: say(['明天', '可能', '下雨', '。'], 'It may rain tomorrow.', 'Besok mungkin hujan.') },
        { kind: K.Write, word: '可能', char: '可' },
        { kind: K.Match, words: ['晴', '阴', '可能', '快要', '已经'] },
      ],
    },
    {
      id: 'hsk2-u8-l2',
      title: { en: 'Feeling sick', id: 'Merasa sakit' },
      teaches: ['身体', '舒服', '手', '疼', '累'],
      exercises: [
        {
          kind: K.NewWord,
          word: '身体',
          example: say(['妈妈', '身体', '很', '好', '。'], 'Mum is in good health.', 'Ibu sehat.'),
        },
        {
          kind: K.NewWord,
          word: '舒服',
          example: say(
            ['弟弟', '不', '舒服', '。'],
            'My younger brother does not feel well.',
            'Adik laki-laki tidak enak badan.',
          ),
        },
        { kind: K.Listen, word: '舒服', options: ['舒服', '衣服', '身体'] },
        {
          kind: K.NewWord,
          word: '手',
          example: say(
            ['这', '是', '弟弟', '的', '手', '。'],
            "This is my younger brother's hand.",
            'Ini tangan adik laki-laki.',
          ),
        },
        {
          kind: K.NewWord,
          word: '疼',
          example: say(
            ['弟弟', '的', '手', '很', '疼', '。'],
            "My younger brother's hand hurts.",
            'Tangan adik laki-laki sakit.',
          ),
        },
        { kind: K.ChooseMeaning, word: '疼', options: ['疼', '累', '冷'] },
        {
          kind: K.NewWord,
          word: '累',
          example: say(['我', '今天', '很', '累', '。'], 'I am very tired today.', 'Saya capek sekali hari ini.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 114〕都……了 "it’s already …"', id: '〔二级 114〕都……了 "sudah …"' },
            pattern: '都 + time + 了，…',
            rule: {
              en: '都 … 了 stresses that it is already late or a lot, often before a complaint or a suggestion.',
              id: '都 … 了 menekankan bahwa sudah larut atau sudah banyak, sering sebelum keluhan atau saran.',
            },
            examples: [
              say(
                ['都', '十', '一', '点', '了', '，', '睡觉', '吧', '。'],
                "It's already eleven. Go to sleep.",
                'Sudah jam sebelas, tidurlah.',
              ),
              say(
                ['都', '九', '点', '了', '，', '弟弟', '还', '没有', '起床', '。'],
                "It's already nine and my younger brother still isn't up.",
                'Sudah jam sembilan, adik laki-laki belum bangun.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['弟弟', '身体', '不', '舒服', '，', '手', '也', '疼', '。'],
            "My younger brother isn't well, and his hand hurts too.",
            'Adik laki-laki tidak enak badan, tangannya juga sakit.',
          ),
          distractors: ['很', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '怎么', '了', '？'], "What's wrong?", 'Kamu kenapa?'),
          options: [
            say(
              ['我', '不', '舒服', '，', '手', '很', '疼', '。'],
              "I don't feel well; my hand hurts a lot.",
              'Saya tidak enak badan, tangan saya sakit sekali.',
            ),
            say(['我', '喝', '红茶', '。'], 'I drink black tea.', 'Saya minum teh hitam.'),
            say(['今天', '晴', '。'], 'It is sunny today.', 'Hari ini cerah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['都', '十', '二', '点', '了', '，', '你', '累', '不', '累', '？'],
            "It's already twelve. Are you tired?",
            'Sudah jam dua belas. Kamu capek?',
          ),
          options: [
            say(['有点儿', '累', '。'], 'A bit tired.', 'Agak capek.'),
            say(['十', '二', '点', '。'], 'Twelve o’clock.', 'Jam dua belas.'),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '疼', options: ['tēng', 'téng', 'tèng'] },
        {
          kind: K.Speak,
          sentence: say(['我', '今天', '很', '累', '。'], 'I am very tired today.', 'Saya capek sekali hari ini.'),
        },
        { kind: K.Write, word: '手', char: '手' },
        { kind: K.Match, words: ['身体', '舒服', '手', '疼', '累'] },
      ],
    },
    {
      id: 'hsk2-u8-l3',
      title: { en: 'Take your medicine', id: 'Minum obatmu' },
      teaches: ['药', '药店', '因为', '所以', '一会儿', '坏'],
      exercises: [
        {
          kind: K.NewWord,
          word: '药',
          example: say(
            ['弟弟', '要', '吃', '药', '。'],
            'My younger brother needs to take medicine.',
            'Adik laki-laki harus minum obat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '药店',
          example: say(
            ['姐姐', '去', '药店', '买', '药', '。'],
            'My older sister goes to the pharmacy to buy medicine.',
            'Kakak perempuan pergi ke apotek untuk membeli obat.',
          ),
        },
        { kind: K.ChooseHanzi, word: '药店', options: ['药店', '商店', '饭店'] },
        {
          kind: K.NewWord,
          word: '因为',
          example: say(
            ['因为', '下雨', '，', '我们', '在', '家', '。'],
            'Because of the rain, we are at home.',
            'Karena hujan, kami di rumah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '所以',
          example: say(
            ['我', '很', '累', '，', '所以', '想', '睡觉', '。'],
            "I'm very tired, so I want to sleep.",
            'Saya capek sekali, jadi ingin tidur.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 140〕因为……，所以……', id: '〔二级 140〕因为……，所以……' },
            pattern: '因为 + reason，所以 + result',
            rule: {
              en: 'Chinese gives the reason first with 因为 and the result second with 所以. You can use both words together, or just one of them.',
              id: 'Bahasa Mandarin menyebut alasan dulu dengan 因为, lalu akibatnya dengan 所以. Boleh memakai keduanya sekaligus, atau salah satu saja.',
            },
            examples: [
              say(
                ['因为', '弟弟', '不', '舒服', '，', '所以', '他', '没有', '去', '学校', '。'],
                "Because my younger brother wasn't well, he didn't go to school.",
                'Karena adik laki-laki tidak enak badan, dia tidak pergi ke sekolah.',
              ),
              say(
                ['因为', '下雨', '了', '，', '所以', '我们', '在', '家', '。'],
                "Because it's raining, we are at home.",
                'Karena hujan, jadi kami di rumah.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 97〕因为 + a thing: "because of …"', id: '〔二级 97〕因为 + benda/hal: "karena …"' },
            pattern: '因为 + noun phrase，result',
            rule: {
              en: '因为 can also stand before just a thing or an event, like "because of" in English. Put the noun right after 因为, then a comma and the result. 所以 is usually left out here.',
              id: '因为 juga bisa diletakkan sebelum benda atau peristiwa saja, seperti "karena …". Letakkan kata bendanya langsung setelah 因为, lalu koma dan akibatnya. Di sini 所以 biasanya tidak dipakai.',
            },
            examples: [
              say(
                ['因为', '工作', '，', '爸爸', '今天', '不', '在', '家', '。'],
                'Because of work, Dad is not home today.',
                'Karena pekerjaan, ayah hari ini tidak di rumah.',
              ),
              say(
                ['因为', '考试', '，', '我们', '今天', '不', '去', '饭店', '。'],
                'Because of the exam, we are not going to the restaurant today.',
                'Karena ujian, hari ini kami tidak pergi ke restoran.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['因为', '工作', '，', '爸爸', '今天', '不', '在', '家', '。'],
            'Because of work, Dad is not home today.',
            'Karena pekerjaan, ayah hari ini tidak di rumah.',
          ),
          distractors: ['所以', '都'],
        },
        {
          kind: K.NewWord,
          word: '一会儿',
          example: say(['你', '休息', '一会儿', '吧', '。'], 'Rest for a little while.', 'Istirahatlah sebentar.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['因为', '我', '很', '累', '，', '所以', '想', '休息', '一会儿', '。'],
            "Because I'm very tired, I want to rest for a while.",
            'Karena saya capek sekali, jadi saya ingin istirahat sebentar.',
          ),
          distractors: ['吧', '都'],
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 112〕还是……吧 "you’d better …"', id: '〔二级 112〕还是……吧 "sebaiknya …"' },
            pattern: '(那，) + 还是 + suggestion + 吧',
            rule: {
              en: 'After weighing things up, 还是 … 吧 gives the better choice: "you\'d better …". 那 at the start links it to what was just said: "in that case".',
              id: 'Setelah menimbang, 还是 … 吧 memberi pilihan yang lebih baik: "sebaiknya …". 那 di awal menghubungkannya dengan yang baru dikatakan: "kalau begitu".',
            },
            examples: [
              say(
                ['你', '不', '舒服', '，', '还是', '在', '家', '休息', '吧', '。'],
                "You're not well. You'd better rest at home.",
                'Kamu tidak enak badan, sebaiknya istirahat di rumah.',
              ),
              say(
                ['下雨', '了', '，', '那', '我们', '还是', '明天', '去', '吧', '。'],
                "It's raining. In that case, let's go tomorrow.",
                'Hujan, kalau begitu sebaiknya kita pergi besok.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '坏',
          example: say(['这', '个', '苹果', '坏', '了', '。'], 'This apple has gone bad.', 'Apel ini sudah busuk.'),
        },
        { kind: K.Listen, word: '坏', options: ['坏', '会', '回'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['这', '个', '药', '怎么', '吃', '？'],
            'How do you take this medicine? (reading the box)',
            'Obat ini diminum bagaimana? (membaca kotaknya)',
          ),
          options: [
            say(
              ['每', '天', '早上', '一', '个', '，', '晚上', '一', '个', '。'],
              'One every morning and one every evening.',
              'Setiap hari pagi satu, malam satu.',
            ),
            say(['药店', '在', '那边', '。'], 'The pharmacy is over there.', 'Apoteknya di sebelah sana.'),
            say(['这', '个', '苹果', '坏', '了', '。'], 'This apple has gone bad.', 'Apel ini sudah busuk.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '今天', '怎么', '没有', '去', '学校', '？'],
            "Why didn't you go to school today?",
            'Kenapa hari ini kamu tidak ke sekolah?',
          ),
          options: [
            say(['因为', '我', '身体', '不', '舒服', '。'], "Because I'm not feeling well.", 'Karena saya tidak enak badan.'),
            say(['这', '个', '苹果', '坏', '了', '。'], 'This apple has gone bad.', 'Apel ini sudah busuk.'),
            say(['我', '喜欢', '喝', '绿茶', '。'], 'I like drinking green tea.', 'Saya suka minum teh hijau.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '药', options: ['yāo', 'yáo', 'yào'] },
        {
          kind: K.Speak,
          sentence: say(
            ['因为', '下雨', '了', '，', '所以', '我们', '在', '家', '。'],
            "Because it's raining, we are at home.",
            'Karena hujan, jadi kami di rumah.',
          ),
        },
        { kind: K.Write, word: '因为', char: '为' },
        { kind: K.Match, words: ['药', '药店', '一会儿', '坏', '医院'] },
      ],
    },
    {
      id: 'hsk2-u8-l4',
      title: { en: 'Review: rest at home', id: 'Ulangan: istirahat di rumah' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '晴', options: ['晴', '阴', '热'] },
        { kind: K.Listen, word: '已经', options: ['已经', '可能', '快要'] },
        { kind: K.ChooseHanzi, word: '累', options: ['累', '疼', '坏'] },
        {
          kind: K.Build,
          sentence: say(
            ['每', '天', '吃', '两', '个', '，', '早上', '一', '个', '，', '晚上', '一', '个', '。'],
            '(Medicine box) Take two a day: one in the morning, one in the evening.',
            '(Kotak obat) Minum dua sehari: pagi satu, malam satu.',
          ),
          distractors: ['坏', '完'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['我', '弟弟', '不', '舒服', '，', '手', '很', '疼', '。'],
            "My younger brother isn't well and his hand hurts a lot.",
            'Adik laki-laki saya tidak enak badan, tangannya sakit sekali.',
          ),
          options: [
            say(
              ['那', '你们', '还是', '去', '医院', '看病', '吧', '。'],
              "Then you'd better go to the hospital and see a doctor.",
              'Kalau begitu sebaiknya kalian ke rumah sakit berobat.',
            ),
            say(['今天', '晴', '，', '很', '热', '。'], 'It is sunny and hot today.', 'Hari ini cerah dan panas.'),
            say(['我', '每', '天', '都', '喝', '咖啡', '。'], 'I drink coffee every day.', 'Saya minum kopi setiap hari.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['都', '十', '点', '了', '，', '你', '还是', '睡觉', '吧', '。'],
            "It's already ten. You'd better go to sleep.",
            'Sudah jam sepuluh, sebaiknya kamu tidur.',
          ),
          distractors: ['已经', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '已经', '吃', '药', '了', '吗', '？'],
            'Have you taken your medicine already?',
            'Kamu sudah minum obat?',
          ),
          options: [
            say(
              ['还', '没有', '，', '我', '一会儿', '吃', '。'],
              "Not yet. I'll take it in a little while.",
              'Belum, sebentar lagi saya minum.',
            ),
            say(
              ['药店', '可能', '在', '那边', '。'],
              'The pharmacy is probably over there.',
              'Apoteknya mungkin di sebelah sana.',
            ),
            say(['明天', '阴', '。'], 'Cloudy tomorrow.', 'Besok mendung.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '累', options: ['lēi', 'léi', 'lèi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['你', '不', '舒服', '，', '还是', '在', '家', '休息', '吧', '。'],
            "You're not well. You'd better rest at home.",
            'Kamu tidak enak badan, sebaiknya istirahat di rumah.',
          ),
        },
        { kind: K.Write, word: '所以', char: '以' },
        { kind: K.Match, words: ['身体', '药店', '因为', '所以', '已经'] },
      ],
    },
  ],
};
