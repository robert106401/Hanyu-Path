import { HSK3_U2_TEXT } from './hsk3-text/u2';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({
  tokens,
  gloss: { en, id },
});

/**
 * HSK3_UNIT2 is Teacher Wang's Chinese class: reading the text, answering
 * questions, taking notes, looking words up and doing homework. It uses
 * 2025 level-1 and level-2 words, HSK 3 unit 1 words and this unit's
 * level-3 words only. Grammar: 〔三级 162〕遍/口, 〔三级 182〕一句一句,
 * 〔三级 209〕听得懂/看不清楚, 〔三级 155、213〕怎样 + verb and
 * 〔三级 214〕不是……吗. All text is original.
 */
export const HSK3_UNIT2: Unit = {
  id: 'hsk3-u2',
  level: 3,
  title: { en: 'Class & homework', id: 'Pelajaran & PR' },
  scene: {
    en: 'In Teacher Wang’s class Rina reads the text, stands up to answer, takes notes and looks words up',
    id: 'Di kelas Guru Wang, Rina membaca teks, berdiri untuk menjawab, mencatat, dan mencari kata di kamus',
  },
  goal: {
    en: 'I can follow a Chinese class: read a text aloud, answer questions, take notes and look up words.',
    id: 'Saya bisa mengikuti kelas bahasa Mandarin: membaca teks, menjawab pertanyaan, mencatat, dan mencari kata.',
  },
  emblem: '课',
  lessons: [
    {
      id: 'hsk3-u2-l1',
      title: { en: 'Open your textbooks', id: 'Buka buku pelajaran' },
      teaches: ['课本', '课文', '页', '节', '遍'],
      exercises: [
        {
          kind: K.NewWord,
          word: '课本',
          example: say(
            ['这', '是', '我', '的', '中文', '课本', '。'],
            'This is my Chinese textbook.',
            'Ini buku pelajaran bahasa Mandarin saya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '课文',
          example: say(
            ['今天', '我们', '学习', '第', '五', '课', '的', '课文', '。'],
            "Today we're studying the text of lesson 5.",
            'Hari ini kita belajar teks pelajaran 5.',
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: '课文',
          options: ['课文', '课本', '汉字'],
        },
        {
          kind: K.NewWord,
          word: '页',
          example: say(
            ['请', '看', '课本', '第', '十', '页', '。'],
            'Please look at page 10 of the textbook.',
            'Silakan lihat buku halaman 10.',
          ),
        },
        {
          kind: K.NewWord,
          word: '节',
          example: say(
            ['今天', '上午', '有', '两', '节', '中文', '课', '。'],
            'There are two Chinese classes this morning.',
            'Pagi ini ada dua jam pelajaran bahasa Mandarin.',
          ),
        },
        { kind: K.Listen, word: '节', options: ['节', '家', '见'] },
        {
          kind: K.NewWord,
          word: '遍',
          example: say(['请', '再', '读', '一', '遍', '。'], 'Please read it once more.', 'Tolong baca sekali lagi.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔三级 162〕 遍 and 口: how many times',
              id: '〔三级 162〕 遍 dan 口: berapa kali',
            },
            pattern: 'verb + number + 遍 / 口',
            rule: {
              en: 'Some measure words count actions, and they come after the verb: 读一遍 "read it through once" (遍 means from start to end), 喝一口 "take a sip" (口 is one mouthful).',
              id: 'Beberapa kata satuan menghitung tindakan dan letaknya setelah kata kerja: 读一遍 "membaca sekali dari awal sampai akhir" (遍 berarti dari awal sampai akhir), 喝一口 "minum seteguk" (口 berarti satu suapan/teguk).',
            },
            examples: [
              say(
                ['老师', '让', '我们', '读', '了', '两', '遍', '课文', '。'],
                'The teacher had us read the text twice.',
                'Guru menyuruh kami membaca teks dua kali.',
              ),
              say(
                ['李明', '喝', '了', '一', '口', '茶', '。'],
                'Li Ming took a sip of tea.',
                'Li Ming minum seteguk teh.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '大家', '再', '读', '一', '遍', '课文', '。'],
            'Everyone, please read the text once more.',
            'Semuanya, tolong baca teks sekali lagi.',
          ),
          distractors: ['页', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '今天', '有', '几', '节', '课', '？'],
            'How many classes do you have today?',
            'Hari ini kamu ada berapa jam pelajaran?',
          ),
          options: [
            say(['第', '十', '页', '。'], 'Page 10.', 'Halaman 10.'),
            say(['我', '读', '了', '一', '遍', '。'], 'I read it once.', 'Saya sudah membacanya sekali.'),
            say(['我', '有', '三', '节', '课', '。'], 'I have three classes.', 'Saya ada tiga jam pelajaran.'),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['对不起', '，', '你', '能', '再', '说', '一', '遍', '吗', '？'],
            'Sorry, could you say that again?',
            'Maaf, bisa ulangi sekali lagi?',
          ),
          options: [
            say(
              ['好', '，', '我', '再', '说', '一', '遍', '。'],
              'Sure, I’ll say it again.',
              'Baik, saya ulangi sekali lagi.',
            ),
            say(['我', '的', '课本', '在', '这儿', '。'], 'My textbook is here.', 'Buku pelajaran saya di sini.'),
            say(
              ['今天', '有', '两', '节', '课', '。'],
              'There are two classes today.',
              'Hari ini ada dua jam pelajaran.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '课文', options: ['kèwén', 'kěwén', 'kèwēn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['请', '看', '课本', '第', '十', '页', '。'],
            'Please look at page 10 of the textbook.',
            'Silakan lihat buku halaman 10.',
          ),
        },
        { kind: K.Write, word: '页', char: '页' },
        { kind: K.Match, words: ['课本', '课文', '页', '节', '遍'] },
      ],
    },
    {
      id: 'hsk3-u2-l2',
      title: { en: 'Stand up and answer', id: 'Berdiri dan jawab' },
      teaches: ['句子', '句', '黑板', '站_stand', '回答'],
      exercises: [
        {
          kind: K.NewWord,
          word: '句子',
          example: say(
            ['这', '个', '句子', '是', '什么', '意思', '？'],
            'What does this sentence mean?',
            'Apa arti kalimat ini?',
          ),
        },
        {
          kind: K.NewWord,
          word: '句',
          example: say(
            ['老师', '说', '了', '一', '句', '中文', '。'],
            'The teacher said a sentence in Chinese.',
            'Guru mengucapkan satu kalimat dalam bahasa Mandarin.',
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: '句子',
          options: ['句子', '课文', '名字'],
        },
        {
          kind: K.NewWord,
          word: '黑板',
          example: say(
            ['老师', '在', '黑板', '上', '写', '汉字', '。'],
            'The teacher writes characters on the blackboard.',
            'Guru menulis huruf Mandarin di papan tulis.',
          ),
        },
        {
          kind: K.NewWord,
          word: '站_stand',
          example: say(['李明', '站_stand', '起来', '了', '。'], 'Li Ming stood up.', 'Li Ming berdiri.'),
        },
        { kind: K.Listen, word: '黑板', options: ['黑板', '黑色', '白天'] },
        {
          kind: K.NewWord,
          word: '回答',
          example: say(
            ['丽娜', '站_stand', '起来', '回答', '问题', '。'],
            'Rina stands up to answer the question.',
            'Rina berdiri untuk menjawab pertanyaan.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔三级 182〕 一句一句: one by one',
              id: '〔三级 182〕 一句一句: satu per satu',
            },
            pattern: '一 + measure word + 一 + measure word + 地 + verb',
            rule: {
              en: 'Say "one + measure word" twice before 地 and a verb to show an action done one piece at a time: 一句一句地读 "read sentence by sentence".',
              id: 'Ucapkan "satu + kata satuan" dua kali sebelum 地 dan kata kerja untuk menunjukkan tindakan yang dilakukan sedikit demi sedikit: 一句一句地读 "membaca kalimat demi kalimat".',
            },
            examples: [
              say(
                ['老师', '一', '句', '一', '句', '地', '教', '我们', '读', '。'],
                'The teacher teaches us to read sentence by sentence.',
                'Guru mengajari kami membaca kalimat demi kalimat.',
              ),
              say(
                ['我们', '一', '页', '一', '页', '地', '看', '课本', '。'],
                'We go through the textbook page by page.',
                'Kami membaca buku pelajaran halaman demi halaman.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '一', '句', '一', '句', '地', '读', '课文', '。'],
            'We read the text sentence by sentence.',
            'Kami membaca teks kalimat demi kalimat.',
          ),
          distractors: ['遍', '的'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['谁', '能', '回答', '这', '个', '问题', '？'],
            'Who can answer this question?',
            'Siapa yang bisa menjawab pertanyaan ini?',
          ),
          options: [
            say(['黑板', '上', '有', '字', '。'], 'There are words on the board.', 'Ada tulisan di papan tulis.'),
            say(['我', '来', '回答', '！'], "I'll answer!", 'Saya yang jawab!'),
            say(['这', '是', '我', '的', '课本', '。'], 'This is my textbook.', 'Ini buku pelajaran saya.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '回答', options: ['huídá', 'huìdá', 'huídǎ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['丽娜', '站_stand', '起来', '回答', '问题', '。'],
            'Rina stands up to answer the question.',
            'Rina berdiri untuk menjawab pertanyaan.',
          ),
        },
        { kind: K.Write, word: '句', char: '句' },
        { kind: K.Match, words: ['句子', '句', '黑板', '站_stand', '回答'] },
      ],
    },
    {
      id: 'hsk3-u2-l3',
      title: { en: 'Taking notes', id: 'Mencatat' },
      teaches: ['笔记', '笔记本', '记', '铅笔', '清楚'],
      exercises: [
        {
          kind: K.NewWord,
          word: '笔记',
          example: say(
            ['上课', '的', '时候', '，', '丽娜', '写', '了', '很', '多', '笔记', '。'],
            'Rina took lots of notes in class.',
            'Rina membuat banyak catatan di kelas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '笔记本',
          example: say(
            ['这', '是', '我', '的', '新', '笔记本', '。'],
            'This is my new notebook.',
            'Ini buku catatan baru saya.',
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: '笔记本',
          options: ['笔记本', '书包', '手机'],
        },
        {
          kind: K.NewWord,
          word: '记',
          example: say(
            ['李明', '记', '了', '我', '的', '手机', '号', '。'],
            'Li Ming noted down my phone number.',
            'Li Ming mencatat nomor HP saya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '铅笔',
          example: say(
            ['这', '是', '弟弟', '的', '铅笔', '。'],
            "This is little brother's pencil.",
            'Ini pensil adik laki-laki.',
          ),
        },
        {
          kind: K.NewWord,
          word: '清楚',
          example: say(
            ['老师', '说', '得', '很', '清楚', '。'],
            'The teacher explains very clearly.',
            'Guru menjelaskan dengan sangat jelas.',
          ),
        },
        { kind: K.Listen, word: '清楚', options: ['清楚', '请', '去年'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔三级 209〕 听得懂 / 看不清楚: can or can’t',
              id: '〔三级 209〕 听得懂 / 看不清楚: bisa atau tidak bisa',
            },
            pattern: 'verb + 得 / 不 + result',
            rule: {
              en: 'Put 得 between a verb and its result to say you can get that result, and 不 to say you can’t: 听得懂 "can understand (by listening)", 看不清楚 "can’t see clearly". Ask with 吗 or with both: 听得懂听不懂？',
              id: 'Letakkan 得 di antara kata kerja dan hasilnya untuk mengatakan bisa mencapai hasil itu, dan 不 untuk mengatakan tidak bisa: 听得懂 "bisa mengerti (saat mendengar)", 看不清楚 "tidak bisa melihat dengan jelas". Bertanya dengan 吗 atau dengan keduanya: 听得懂听不懂？',
            },
            examples: [
              say(
                ['李明', '说', '的', '中文', '，', '你', '听', '得', '懂', '吗', '？'],
                'Can you understand the Chinese Li Ming speaks?',
                'Kamu bisa mengerti bahasa Mandarin yang diucapkan Li Ming?',
              ),
              say(
                ['我', '坐', '在', '后面', '，', '看', '不', '清楚', '黑板', '。'],
                "I'm sitting at the back and can't see the board clearly.",
                'Saya duduk di belakang, tidak bisa melihat papan tulis dengan jelas.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '听', '得', '懂', '老师', '说', '的', '中文', '。'],
            'I can understand the Chinese the teacher speaks.',
            'Saya bisa mengerti bahasa Mandarin yang diucapkan guru.',
          ),
          distractors: ['不', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '看', '得', '清楚', '黑板', '上', '的', '字', '吗', '？'],
            'Can you see the words on the board clearly?',
            'Kamu bisa melihat tulisan di papan dengan jelas?',
          ),
          options: [
            say(['我', '有', '一', '个', '笔记本', '。'], 'I have a notebook.', 'Saya punya buku catatan.'),
            say(['我', '记', '了', '笔记', '。'], 'I took notes.', 'Saya sudah mencatat.'),
            say(
              ['看', '不', '清楚', '，', '字', '太', '小', '了', '。'],
              'Not clearly, the words are too small.',
              'Tidak jelas, tulisannya terlalu kecil.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '铅笔', options: ['qiānbǐ', 'qiánbǐ', 'qiānbí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['老师', '说', '得', '很', '清楚', '，', '我', '听', '得', '懂', '。'],
            'The teacher explains clearly, and I can understand.',
            'Guru menjelaskan dengan jelas, dan saya bisa mengerti.',
          ),
        },
        { kind: K.Write, word: '记', char: '记' },
        { kind: K.Match, words: ['笔记', '笔记本', '记', '铅笔', '清楚'] },
      ],
    },
    {
      id: 'hsk3-u2-l4',
      title: { en: 'Look it up', id: 'Cari di kamus' },
      teaches: ['词典', '字典', '查', '怎样', '明白'],
      exercises: [
        {
          kind: K.NewWord,
          word: '词典',
          example: say(
            ['这', '是', '一', '本', '中文', '词典', '。'],
            'This is a Chinese dictionary.',
            'Ini kamus bahasa Mandarin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '字典',
          example: say(
            ['字典', '里', '有', '很', '多', '汉字', '。'],
            'A character dictionary has lots of characters.',
            'Kamus huruf berisi banyak huruf Mandarin.',
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: '字典',
          options: ['字典', '词典', '课本'],
        },
        {
          kind: K.NewWord,
          word: '查',
          example: say(
            ['我', '不', '认识', '这', '个', '字', '，', '要', '查', '字典', '。'],
            "I don't know this character; I need to look it up.",
            'Saya tidak kenal huruf ini, saya perlu mencarinya di kamus.',
          ),
        },
        { kind: K.Listen, word: '查', options: ['查', '车', '吃'] },
        {
          kind: K.NewWord,
          word: '怎样',
          example: say(
            ['这', '个', '字', '怎样', '写', '？'],
            'How do you write this character?',
            'Bagaimana menulis huruf ini?',
          ),
        },
        {
          kind: K.NewWord,
          word: '明白',
          example: say(
            ['我', '明白', '了', '，', '谢谢', '老师', '！'],
            'I understand now. Thank you, teacher!',
            'Saya mengerti sekarang. Terima kasih, Guru!',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔三级 155、213〕 怎样 + verb: how to do it',
              id: '〔三级 155、213〕 怎样 + kata kerja: bagaimana caranya',
            },
            pattern: '怎样 + verb？',
            rule: {
              en: 'Put 怎样 right before a verb to ask how something is done: 怎样读 "how do you read it". It means the same as 怎么 but sounds a little more formal. The question already has a question word, so do not add 吗.',
              id: 'Letakkan 怎样 tepat sebelum kata kerja untuk menanyakan cara melakukan sesuatu: 怎样读 "bagaimana membacanya". Artinya sama dengan 怎么 tetapi sedikit lebih formal. Pertanyaannya sudah punya kata tanya, jadi jangan tambahkan 吗.',
            },
            examples: [
              say(
                ['这', '个', '汉字', '怎样', '读', '？'],
                'How do you read this character?',
                'Bagaimana membaca huruf ini?',
              ),
              say(
                ['你', '是', '怎样', '学习', '中文', '的', '？'],
                'How did you learn Chinese?',
                'Bagaimana kamu belajar bahasa Mandarin?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '个', '词', '怎样', '读', '？'],
            'How do you read this word?',
            'Bagaimana membaca kata ini?',
          ),
          distractors: ['吗', '了'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '个', '词', '是', '什么', '意思', '？'],
            'What does this word mean?',
            'Apa arti kata ini?',
          ),
          options: [
            say(
              ['我', '也', '不', '明白', '，', '我们', '查', '一下', '词典', '吧', '。'],
              "I don't get it either. Let's look it up in the dictionary.",
              'Saya juga tidak mengerti. Ayo kita cari di kamus.',
            ),
            say(['这', '是', '我', '的', '铅笔', '。'], 'This is my pencil.', 'Ini pensil saya.'),
            say(
              ['我', '站_stand', '在', '黑板', '前面', '。'],
              "I'm standing in front of the board.",
              'Saya berdiri di depan papan tulis.',
            ),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '明白', '了', '吗', '？'], 'Do you understand now?', 'Sudah mengerti?'),
          options: [
            say(['我', '有', '两', '本', '词典', '。'], 'I have two dictionaries.', 'Saya punya dua kamus.'),
            say(['明白', '了', '，', '谢谢', '！'], 'Yes, I get it. Thanks!', 'Sudah, terima kasih!'),
            say(
              ['今天', '有', '三', '节', '课', '。'],
              'There are three classes today.',
              'Hari ini ada tiga jam pelajaran.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '词典', options: ['cídiǎn', 'cìdiǎn', 'cídiān'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '不', '明白', '，', '我', '要', '查', '词典', '。'],
            "I don't understand; I'll look it up.",
            'Saya tidak mengerti, saya mau cari di kamus.',
          ),
        },
        { kind: K.Write, word: '查', char: '查' },
        { kind: K.Match, words: ['词典', '字典', '查', '怎样', '明白'] },
      ],
    },
    {
      id: 'hsk3-u2-l5',
      title: { en: 'Doing homework', id: 'Mengerjakan PR' },
      teaches: ['作业', '练习', '难题', '对话', '纸'],
      exercises: [
        {
          kind: K.NewWord,
          word: '作业',
          example: say(
            ['今天', '的', '作业', '很', '多', '。'],
            "There's a lot of homework today.",
            'PR hari ini banyak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '练习',
          example: say(
            ['我们', '每', '天', '都', '练习', '说', '中文', '。'],
            'We practise speaking Chinese every day.',
            'Kami berlatih berbicara bahasa Mandarin setiap hari.',
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: '作业',
          options: ['作业', '练习', '考试'],
        },
        {
          kind: K.NewWord,
          word: '难题',
          example: say(['这', '是', '一', '个', '难题', '。'], 'This is a hard question.', 'Ini soal yang sulit.'),
        },
        {
          kind: K.NewWord,
          word: '对话',
          example: say(
            ['请', '两', '个', '同学', '一起', '练习', '这', '个', '对话', '。'],
            'Two students, please practise this dialogue together.',
            'Dua mahasiswa, tolong berlatih dialog ini bersama.',
          ),
        },
        { kind: K.Listen, word: '对话', options: ['对话', '电话', '说话'] },
        {
          kind: K.NewWord,
          word: '纸',
          example: say(
            ['请', '在', '纸', '上', '写', '你', '的', '名字', '。'],
            'Please write your name on the paper.',
            'Tolong tulis namamu di kertas.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔三级 214〕 不是……吗？: isn’t it…?',
              id: '〔三级 214〕 不是……吗？: bukankah…?',
            },
            pattern: '不是 + … + 吗？',
            rule: {
              en: 'A question with 不是……吗 does not really ask; it reminds the listener of something both of you should know: 你不是有词典吗？ "Don’t you have a dictionary? (You do!)"',
              id: 'Pertanyaan dengan 不是……吗 sebenarnya tidak bertanya; ini mengingatkan pendengar tentang sesuatu yang seharusnya sama-sama diketahui: 你不是有词典吗？ "Bukankah kamu punya kamus? (Kamu punya!)"',
            },
            examples: [
              say(
                ['你', '不', '是', '有', '词典', '吗', '？'],
                "Don't you have a dictionary?",
                'Bukankah kamu punya kamus?',
              ),
              say(
                ['今天', '不', '是', '星期', '五', '吗', '？'],
                "Isn't today Friday?",
                'Bukankah hari ini hari Jumat?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '个', '对话', '你', '不', '是', '练习', '了', '吗', '？'],
            "Didn't you already practise this dialogue?",
            'Bukankah kamu sudah berlatih dialog ini?',
          ),
          distractors: ['呢', '吧'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '的', '作业', '呢', '？'], "Where's your homework?", 'Mana PR-mu?'),
          options: [
            say(['我', '喜欢', '黑板', '。'], 'I like the blackboard.', 'Saya suka papan tulis.'),
            say(['字典', '在', '桌子', '上', '。'], 'The dictionary is on the desk.', 'Kamus ada di meja.'),
            say(
              ['对不起', '，', '我', '忘', '了', '，', '明天', '给', '您', '。'],
              "Sorry, I forgot. I'll give it to you tomorrow.",
              'Maaf, saya lupa. Besok saya berikan kepada Anda.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我', '没有', '纸', '了', '。'], "I've run out of paper.", 'Kertas saya habis.'),
          options: [
            say(
              ['你', '不', '是', '有', '一', '个', '笔记本', '吗', '？'],
              "Don't you have a notebook?",
              'Bukankah kamu punya buku catatan?',
            ),
            say(['这', '个', '句子', '很', '长', '。'], 'This sentence is long.', 'Kalimat ini panjang.'),
            say(['我', '会', '回答', '。'], 'I can answer.', 'Saya bisa menjawab.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '作业', options: ['zuòyè', 'zuǒyè', 'zuòyé'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '每', '天', '都', '练习', '说', '中文', '。'],
            'We practise speaking Chinese every day.',
            'Kami berlatih berbicara bahasa Mandarin setiap hari.',
          ),
        },
        { kind: K.Write, word: '纸', char: '纸' },
        { kind: K.Match, words: ['作业', '练习', '难题', '对话', '纸'] },
      ],
    },
    HSK3_U2_TEXT,
    {
      id: 'hsk3-u2-review',
      title: { en: 'Review: in class', id: 'Ulasan: di kelas' },
      teaches: [],
      exercises: [
        {
          kind: K.ChooseHanzi,
          word: '黑板',
          options: ['黑板', '课本', '词典'],
        },
        { kind: K.Listen, word: '句子', options: ['句子', '本子', '桌子'] },
        {
          kind: K.ChooseMeaning,
          word: '回答',
          options: ['回答', '练习', '查'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '一', '遍', '一', '遍', '地', '练习', '对话', '。'],
            'We practise the dialogue again and again.',
            'Kami berlatih dialog berulang-ulang.',
          ),
          distractors: ['页', '了'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这', '个', '字', '你', '看', '得', '清楚', '吗', '？'],
            'Can you see this character clearly?',
            'Kamu bisa melihat huruf ini dengan jelas?',
          ),
          options: [
            say(['我', '没有', '铅笔', '。'], "I don't have a pencil.", 'Saya tidak punya pensil.'),
            say(['看', '得', '清楚', '。'], 'Yes, I can see it clearly.', 'Bisa, jelas.'),
            say(['今天', '的', '作业', '很', '多', '。'], "There's a lot of homework today.", 'PR hari ini banyak.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['今天', '的', '作业', '是', '什么', '？'], "What's today's homework?", 'PR hari ini apa?'),
          options: [
            say(
              ['练习', '第', '十', '页', '的', '对话', '，', '再', '写', '五', '个', '句子', '。'],
              'Practise the dialogue on page 10, then write five sentences.',
              'Berlatih dialog di halaman 10, lalu tulis lima kalimat.',
            ),
            say(['我', '明白', '了', '。'], 'I understand.', 'Saya mengerti.'),
            say(
              ['黑板', '上', '的', '字', '很', '小', '。'],
              'The words on the board are small.',
              'Tulisan di papan kecil.',
            ),
          ],
          answer: 0,
        },
        {
          kind: K.Tone,
          word: '清楚',
          options: ['qīngchu', 'qíngchu', 'qīngchǔ'],
        },
        {
          kind: K.Speak,
          sentence: say(
            ['你', '不', '是', '有', '词典', '吗', '？', '查', '一下', '吧', '。'],
            "Don't you have a dictionary? Look it up.",
            'Bukankah kamu punya kamus? Cari saja.',
          ),
        },
        { kind: K.Write, word: '站_stand', char: '站' },
        { kind: K.Match, words: ['课文', '句子', '笔记', '明白', '作业'] },
      ],
    },
  ],
};
