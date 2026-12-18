import { HSK3_U15_TEXT } from './hsk3-text/u15';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT15 teaches making a big decision with 2025 level-1 and level-2
 * words and this unit's level-3 words only. Grammar: 〔三级 228〕“是……的”2,
 * 〔三级 152〕愿意, 〔三级 170〕当然, 〔三级 198〕（在）……以前/以后/前/后,
 * 〔三级 203〕主谓短语作主语, 〔三级 193〕从……起.
 * Story: Rina gets the chance to study in Beijing, her parents agree, and she
 * starts to get ready. Li Ming is already back in Beijing. All text is original.
 */
export const HSK3_UNIT15: Unit = {
  id: 'hsk3-u15',
  level: 3,
  title: { en: 'The big decision', id: 'Keputusan besar' },
  scene: {
    en: 'Rina gets the chance to study in Beijing and decides to go',
    id: 'Rina mendapat kesempatan kuliah di Beijing dan memutuskan untuk pergi',
  },
  goal: {
    en: 'I can talk about a big decision and how I get ready for it.',
    id: 'Saya bisa membicarakan sebuah keputusan besar dan cara saya mempersiapkannya.',
  },
  emblem: '留学',
  lessons: [
    {
      id: 'hsk3-u15-l1',
      title: { en: 'A big chance', id: 'Kesempatan besar' },
      teaches: ['留学', '机会', '重要', '决定', '打算'],
      exercises: [
        {
          kind: K.NewWord,
          word: '留学',
          example: say(
            ['丽娜', '想', '去', '中国', '留学', '。'],
            'Rina wants to study in China.',
            'Rina ingin kuliah di Tiongkok.',
          ),
        },
        { kind: K.Listen, word: '留学', options: ['留学', '学习', '六'] },
        {
          kind: K.NewWord,
          word: '机会',
          example: say(
            ['这', '是', '一', '个', '去', '北京', '留学', '的', '机会', '。'],
            'This is a chance to study in Beijing.',
            'Ini kesempatan untuk kuliah di Beijing.',
          ),
        },
        { kind: K.ChooseMeaning, word: '机会', options: ['机会', '飞机', '机场'] },
        {
          kind: K.NewWord,
          word: '重要',
          example: say(
            ['这', '个', '机会', '很', '重要', '。'],
            'This chance is very important.',
            'Kesempatan ini sangat penting.',
          ),
        },
        {
          kind: K.NewWord,
          word: '决定',
          example: say(
            ['丽娜', '决定', '去', '北京', '留学', '。'],
            'Rina has decided to study in Beijing.',
            'Rina memutuskan kuliah di Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '打算',
          example: say(['你', '打算', '什么', '时候', '去', '？'], 'When are you planning to go?', 'Kamu berencana pergi kapan?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 228〕 是……的: giving your view', id: '〔三级 228〕 是……的: menyatakan pendapat' },
            pattern: 'subject + 是 + (很) + adjective + 的',
            rule: {
              en: 'Put 是 before and 的 after a description to say firmly what you think about something: 这个机会是很重要的 "this chance really is important". Without 是……的 the sentence is just a plain statement.',
              id: 'Letakkan 是 sebelum dan 的 sesudah keterangan untuk menyatakan dengan tegas pendapatmu: 这个机会是很重要的 "kesempatan ini memang penting". Tanpa 是……的 kalimatnya hanya pernyataan biasa.',
            },
            examples: [
              say(
                ['这', '个', '机会', '是', '很', '重要', '的', '。'],
                'This chance really is important.',
                'Kesempatan ini memang sangat penting.',
              ),
              say(
                ['学习', '汉语', '是', '很', '有意思', '的', '。'],
                'Learning Chinese really is interesting.',
                'Belajar bahasa Mandarin memang menarik.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '决定', '去', '北京', '留学', '。'],
            'Rina has decided to study in Beijing.',
            'Rina memutuskan kuliah di Beijing.',
          ),
          distractors: ['吗', '都'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '打算', '来', '北京', '留学', '吗', '？'],
            'Are you planning to come to Beijing to study?',
            'Kamu berencana kuliah di Beijing?',
          ),
          options: [
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(
              ['我', '打算', '去', '，', '这', '个', '机会', '是', '很', '重要', '的', '。'],
              'I plan to. This chance really is important.',
              'Saya berencana pergi, kesempatan ini memang penting.',
            ),
            say(['北京', '很', '大', '。'], 'Beijing is big.', 'Beijing besar.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '重要', options: ['zhōngyào', 'zhòngyào', 'zhòngyáo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '个', '机会', '是', '很', '重要', '的', '。'],
            'This chance really is important.',
            'Kesempatan ini memang sangat penting.',
          ),
        },
        { kind: K.Write, word: '留学', char: '留' },
        { kind: K.Match, words: ['留学', '机会', '重要', '决定', '打算'] },
      ],
    },
    {
      id: 'hsk3-u15-l2',
      title: { en: 'Mum and Dad say yes', id: 'Ayah dan Ibu setuju' },
      teaches: ['担心', '放心', '同意', '愿意', '相信', '当然'],
      exercises: [
        {
          kind: K.NewWord,
          word: '担心',
          example: say(['妈妈', '很', '担心', '丽娜', '。'], 'Mum is worried about Rina.', 'Ibu sangat mengkhawatirkan Rina.'),
        },
        {
          kind: K.NewWord,
          word: '放心',
          example: say(['妈妈', '，', '您', '放心', '吧', '！'], "Mum, don't worry!", 'Ibu, tenang saja!'),
        },
        { kind: K.ChooseMeaning, word: '担心', options: ['担心', '放心', '同意'] },
        {
          kind: K.NewWord,
          word: '同意',
          example: say(
            ['爸爸', '妈妈', '都', '同意', '丽娜', '去', '留学', '。'],
            'Mum and Dad both agree to Rina studying abroad.',
            'Ayah dan Ibu sama-sama setuju Rina kuliah di luar negeri.',
          ),
        },
        {
          kind: K.NewWord,
          word: '愿意',
          example: say(
            ['我', '愿意', '去', '北京', '留学', '。'],
            'I am willing to go and study in Beijing.',
            'Saya bersedia kuliah di Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '相信',
          example: say(['我', '相信', '你', '！'], 'I believe in you!', 'Saya percaya padamu!'),
        },
        { kind: K.Listen, word: '相信', options: ['相信', '星期', '新'] },
        {
          kind: K.NewWord,
          word: '当然',
          example: say(['当然', '可以', '！'], 'Of course!', 'Tentu saja boleh!'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 152〕 愿意 + verb', id: '〔三级 152〕 愿意 + kata kerja' },
            pattern: '愿意 + verb；不愿意 + verb',
            rule: {
              en: '愿意 before a verb means someone is happy and willing to do it. Say 不愿意 for "not willing". Ask with 愿意不愿意 or with 吗.',
              id: '愿意 sebelum kata kerja berarti seseorang senang dan bersedia melakukannya. Pakai 不愿意 untuk "tidak bersedia". Bertanya dengan 愿意不愿意 atau dengan 吗.',
            },
            examples: [
              say(['我', '愿意', '帮', '你', '。'], 'I am happy to help you.', 'Saya bersedia membantumu.'),
              say(
                ['你', '愿意', '去', '北京', '留学', '吗', '？'],
                'Would you be willing to study in Beijing?',
                'Kamu bersedia kuliah di Beijing?',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 170〕 当然', id: '〔三级 170〕 当然' },
            pattern: '当然 + verb / adjective',
            rule: {
              en: '当然 means "of course": the answer is obvious. Put it before the verb, or use it alone as a short answer: 当然可以 "of course you can".',
              id: '当然 berarti "tentu saja": jawabannya sudah jelas. Letakkan sebelum kata kerja, atau pakai sendiri sebagai jawaban singkat: 当然可以 "tentu saja boleh".',
            },
            examples: [
              say(['我', '当然', '相信', '你', '。'], 'Of course I believe you.', 'Tentu saja saya percaya padamu.'),
              say(
                ['妈妈', '当然', '担心', '丽娜', '。'],
                'Of course Mum worries about Rina.',
                'Tentu saja Ibu mengkhawatirkan Rina.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['爸爸', '妈妈', '都', '同意', '丽娜', '去', '留学', '。'],
            'Mum and Dad both agree to Rina studying abroad.',
            'Ayah dan Ibu sama-sama setuju Rina kuliah di luar negeri.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '愿意', '去', '北京', '留学', '吗', '？'],
            'Would you be willing to study in Beijing?',
            'Kamu bersedia kuliah di Beijing?',
          ),
          options: [
            say(['当然', '愿意', '！'], 'Of course!', 'Tentu saja bersedia!'),
            say(['我', '相信', '。'], 'I believe.', 'Saya percaya.'),
            say(['妈妈', '很', '担心', '。'], 'Mum is worried.', 'Ibu khawatir.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '爸爸', '妈妈', '同意', '吗', '？'], 'Do your mum and dad agree?', 'Ayah dan ibumu setuju?'),
          options: [
            say(['我', '当然', '。'], 'I of course.', 'Saya tentu saja.'),
            say(['他们', '都', '同意', '了', '。'], 'They both agreed.', 'Mereka sudah setuju.'),
            say(['我', '放心', '。'], 'I am at ease.', 'Saya tenang.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '放心', options: ['fāngxīn', 'fàngxìn', 'fàngxīn'] },
        {
          kind: K.Speak,
          sentence: say(['妈妈', '，', '您', '放心', '吧', '！'], "Mum, don't worry!", 'Ibu, tenang saja!'),
        },
        { kind: K.Write, word: '放心', char: '放' },
        { kind: K.Match, words: ['担心', '放心', '同意', '愿意', '相信'] },
      ],
    },
    {
      id: 'hsk3-u15-l3',
      title: { en: 'Before and after', id: 'Sebelum dan sesudah' },
      teaches: ['放假', '假期', '以前', '以后', '前年', '后天'],
      exercises: [
        {
          kind: K.NewWord,
          word: '放假',
          example: say(['我们', '七', '月', '放假', '。'], 'Our holidays start in July.', 'Kami libur bulan Juli.'),
        },
        {
          kind: K.NewWord,
          word: '假期',
          example: say(
            ['假期', '你', '打算', '做', '什么', '？'],
            'What are you planning to do in the holidays?',
            'Liburan nanti kamu berencana melakukan apa?',
          ),
        },
        { kind: K.Listen, word: '假期', options: ['假期', '星期', '机场'] },
        {
          kind: K.NewWord,
          word: '以前',
          example: say(
            ['以前', '我', '没有', '去', '过_guo', '中国', '。'],
            'I had never been to China before.',
            'Dulu saya belum pernah ke Tiongkok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '以后',
          example: say(
            ['留学', '以后', '，', '我', '想', '在', '中国', '工作', '。'],
            'After studying abroad, I want to work in China.',
            'Setelah kuliah di luar negeri, saya ingin bekerja di Tiongkok.',
          ),
        },
        { kind: K.ChooseMeaning, word: '以前', options: ['以前', '以后', '前年'] },
        {
          kind: K.NewWord,
          word: '前年',
          example: say(
            ['李明', '是', '前年', '来', '雅加达', '的', '。'],
            'Li Ming came to Jakarta the year before last.',
            'Li Ming datang ke Jakarta dua tahun lalu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '后天',
          example: say(['后天', '是', '星期', '六', '。'], 'The day after tomorrow is Saturday.', 'Lusa hari Sabtu.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 198〕 （在）……以前 / 以后 / 前 / 后', id: '〔三级 198〕 （在）……以前 / 以后 / 前 / 后' },
            pattern: '(在 +) event + 以前 / 以后 / 前 / 后，……',
            rule: {
              en: 'To say "before" or "after" an event, put 以前 / 以后 (or the shorter 前 / 后) after the event, not before it: 放假以后 "after the holidays start". 在 can go at the front.',
              id: 'Untuk mengatakan "sebelum" atau "sesudah" suatu kejadian, letakkan 以前 / 以后 (atau yang lebih pendek 前 / 后) setelah kejadian itu, bukan sebelumnya: 放假以后 "setelah libur". 在 boleh diletakkan di depan.',
            },
            examples: [
              say(
                ['在', '去', '北京', '以前', '，', '我', '要', '学', '好', '汉语', '。'],
                'Before going to Beijing, I want to learn Chinese well.',
                'Sebelum ke Beijing, saya harus belajar bahasa Mandarin dengan baik.',
              ),
              say(
                ['放假', '以后', '，', '丽娜', '去', '北京', '。'],
                'After the holidays start, Rina goes to Beijing.',
                'Setelah libur, Rina pergi ke Beijing.',
              ),
              say(
                ['吃', '饭', '前', '要', '洗', '手', '。'],
                'Wash your hands before you eat.',
                'Sebelum makan harus cuci tangan.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 203〕 A whole clause as the subject', id: '〔三级 203〕 Klausa utuh sebagai subjek' },
            pattern: '[subject + verb …] + 很好 / 很重要 …',
            rule: {
              en: 'A short sentence can itself be the subject of a bigger sentence: [你去北京留学] 很好 "(That) you are going to study in Beijing is great". Comment on the whole clause at the end.',
              id: 'Kalimat pendek bisa menjadi subjek kalimat yang lebih besar: [你去北京留学] 很好 "Kamu kuliah di Beijing itu bagus". Komentar tentang seluruh klausa diletakkan di akhir.',
            },
            examples: [
              say(
                ['你', '去', '北京', '留学', '很', '好', '。'],
                'It is great that you are going to study in Beijing.',
                'Kamu kuliah di Beijing itu bagus.',
              ),
              say(
                ['爸爸', '妈妈', '同意', '很', '重要', '。'],
                'It matters that Mum and Dad agree.',
                'Ayah dan Ibu setuju itu penting.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['放假', '以后', '，', '丽娜', '去', '北京', '留学', '。'],
            'After the holidays start, Rina goes to study in Beijing.',
            'Setelah libur, Rina pergi kuliah di Beijing.',
          ),
          distractors: ['以前', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '以前', '去', '过_guo', '中国', '吗', '？'],
            'Have you been to China before?',
            'Dulu kamu pernah ke Tiongkok?',
          ),
          options: [
            say(['后天', '是', '星期', '六', '。'], 'The day after tomorrow is Saturday.', 'Lusa hari Sabtu.'),
            say(['我们', '七', '月', '放假', '。'], 'Our holidays start in July.', 'Kami libur bulan Juli.'),
            say(
              ['没有', '，', '我', '以前', '没有', '去', '过_guo', '。'],
              "No, I haven't been before.",
              'Belum, dulu saya belum pernah.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '后天', options: ['hòutiān', 'hōutiān', 'hòutián'] },
        {
          kind: K.Speak,
          sentence: say(
            ['在', '去', '北京', '以前', '，', '我', '要', '学', '好', '汉语', '。'],
            'Before going to Beijing, I want to learn Chinese well.',
            'Sebelum ke Beijing, saya harus belajar bahasa Mandarin dengan baik.',
          ),
        },
        { kind: K.Write, word: '假期', char: '假' },
        { kind: K.Match, words: ['放假', '假期', '以前', '以后', '前年'] },
      ],
    },
    {
      id: 'hsk3-u15-l4',
      title: { en: 'Packing up', id: 'Berkemas' },
      teaches: ['起', '护照', '箱子', '行李', '带', '后年'],
      exercises: [
        {
          kind: K.NewWord,
          word: '起',
          example: say(
            ['从', '今天', '起', '，', '我', '要', '准备', '去', '北京', '。'],
            'From today on, I am getting ready to go to Beijing.',
            'Mulai hari ini, saya bersiap pergi ke Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '护照',
          example: say(['我', '还', '没有', '护照', '。'], "I don't have a passport yet.", 'Saya belum punya paspor.'),
        },
        { kind: K.Listen, word: '护照', options: ['护照', '后天', '小时'] },
        {
          kind: K.NewWord,
          word: '箱子',
          example: say(['这', '个', '箱子', '很', '大', '。'], 'This suitcase is very big.', 'Koper ini sangat besar.'),
        },
        {
          kind: K.NewWord,
          word: '行李',
          example: say(
            ['丽娜', '的', '行李', '很', '多', '。'],
            'Rina has a lot of luggage.',
            'Barang bawaan Rina banyak sekali.',
          ),
        },
        { kind: K.ChooseMeaning, word: '行李', options: ['行李', '箱子', '护照'] },
        {
          kind: K.NewWord,
          word: '带',
          example: say(
            ['我', '要', '带', '很', '多', '书', '。'],
            'I am going to take lots of books.',
            'Saya akan membawa banyak buku.',
          ),
        },
        {
          kind: K.NewWord,
          word: '后年',
          example: say(
            ['李明', '后年', '想', '来', '雅加达', '。'],
            'Li Ming wants to come to Jakarta the year after next.',
            'Li Ming ingin datang ke Jakarta dua tahun lagi.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 193〕 从……起', id: '〔三级 193〕 从……起' },
            pattern: '从 + time + 起，……',
            rule: {
              en: '从……起 means "from (a time) on": something starts then and keeps going. Put the time between 从 and 起, at the start of the sentence.',
              id: '从……起 berarti "mulai (suatu waktu)": sesuatu dimulai saat itu dan terus berlanjut. Letakkan waktunya di antara 从 dan 起, di awal kalimat.',
            },
            examples: [
              say(
                ['从', '今天', '起', '，', '我', '每', '天', '学习', '汉语', '。'],
                'From today on, I will study Chinese every day.',
                'Mulai hari ini, saya belajar bahasa Mandarin setiap hari.',
              ),
              say(
                ['从', '下', '个', '月', '起', '，', '我们', '放假', '。'],
                'Our holidays start next month.',
                'Mulai bulan depan, kami libur.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['从', '今天', '起', '，', '我', '要', '准备', '去', '北京', '。'],
            'From today on, I am getting ready to go to Beijing.',
            'Mulai hari ini, saya bersiap pergi ke Beijing.',
          ),
          distractors: ['吗', '都'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '决定', '明年', '去', '中国', '留学', '。'],
            'I have decided to study in China next year.',
            'Saya memutuskan kuliah di Tiongkok tahun depan.',
          ),
          distractors: ['吗', '起'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '要', '带', '什么', '？'], 'What are you going to bring?', 'Kamu mau membawa apa?'),
          options: [
            say(['从', '今天', '起', '。'], 'From today on.', 'Mulai hari ini.'),
            say(
              ['我', '要', '带', '护照', '和', '行李', '。'],
              'I am bringing my passport and luggage.',
              'Saya akan membawa paspor dan barang bawaan.',
            ),
            say(['后年', '。'], 'The year after next.', 'Dua tahun lagi.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '行李', options: ['xíngli', 'xìngli', 'xīngli'] },
        {
          kind: K.Speak,
          sentence: say(
            ['从', '今天', '起', '，', '我', '要', '准备', '去', '北京', '。'],
            'From today on, I am getting ready to go to Beijing.',
            'Mulai hari ini, saya bersiap pergi ke Beijing.',
          ),
        },
        { kind: K.Write, word: '带', char: '带' },
        { kind: K.Match, words: ['起', '护照', '箱子', '带', '后年'] },
      ],
    },
    HSK3_U15_TEXT,
    {
      id: 'hsk3-u15-review',
      title: { en: 'Review: the big decision', id: 'Ulasan: keputusan besar' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '护照', options: ['护照', '行李', '箱子'] },
        { kind: K.Listen, word: '担心', options: ['担心', '当然', '点'] },
        { kind: K.ChooseMeaning, word: '同意', options: ['同意', '愿意', '决定'] },
        {
          kind: K.Build,
          sentence: say(
            ['你', '去', '北京', '留学', '很', '好', '。'],
            'It is great that you are going to study in Beijing.',
            'Kamu kuliah di Beijing itu bagus.',
          ),
          distractors: ['吗', '的'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '个', '机会', '是', '很', '重要', '的', '。'],
            'This chance really is important.',
            'Kesempatan ini memang sangat penting.',
          ),
          distractors: ['吗', '都'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '决定', '了', '吗', '？'], 'Have you decided?', 'Kamu sudah memutuskan?'),
          options: [
            say(['我', '有', '箱子', '。'], 'I have a suitcase.', 'Saya punya koper.'),
            say(
              ['决定', '了', '，', '我', '打算', '去', '北京', '留学', '。'],
              'Yes, I plan to study in Beijing.',
              'Sudah, saya berencana kuliah di Beijing.',
            ),
            say(['前年', '。'], 'The year before last.', 'Dua tahun lalu.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '爸爸', '妈妈', '担心', '吗', '？'], 'Are your mum and dad worried?', 'Ayah dan ibumu khawatir?'),
          options: [
            say(
              ['他们', '有点儿', '担心', '，', '但是', '都', '同意', '了', '。'],
              'They are a bit worried, but they both agreed.',
              'Mereka sedikit khawatir, tetapi sudah setuju.',
            ),
            say(['当然', '可以', '。'], 'Of course you can.', 'Tentu saja boleh.'),
            say(['我', '放假', '了', '。'], 'I am on holiday.', 'Saya sedang libur.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '护照', options: ['hùzhào', 'húzhào', 'hùzhǎo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['爸爸', '妈妈', '都', '同意', '丽娜', '去', '留学', '。'],
            'Mum and Dad both agree to Rina studying abroad.',
            'Ayah dan Ibu sama-sama setuju Rina kuliah di luar negeri.',
          ),
        },
        { kind: K.Write, word: '箱子', char: '箱' },
        { kind: K.Match, words: ['相信', '当然', '行李', '以后', '后天'] },
      ],
    },
  ],
};
