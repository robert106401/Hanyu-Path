import { HSK3_U14_TEXT } from './hsk3-text/u14';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT14 teaches losing and finding things with 2025 level-1 and level-2
 * words and this unit's level-3 words only. Grammar: 〔三级 156〕疑问代词任指,
 * 〔三级 175、218、219〕被字句, 〔三级 171〕不用, 〔三级 157〕疑问代词不定指,
 * 〔三级 184〕不一会儿, 〔三级 195〕一……也/都 + 不/没…….
 * Story: Rina's phone goes missing; friends help; a letter arrives; she finds
 * out Li Ming has it, and he gives it back. All text is original.
 */
export const HSK3_UNIT14: Unit = {
  id: 'hsk3-u14',
  level: 3,
  title: { en: 'Lost & found', id: 'Hilang & ketemu' },
  scene: {
    en: "Rina's phone goes missing, and her friends help her look for it",
    id: 'Ponsel Rina hilang, dan teman-temannya membantu mencarinya',
  },
  goal: {
    en: 'I can say I have lost something and ask friends to help me look for it.',
    id: 'Saya bisa mengatakan bahwa saya kehilangan sesuatu dan meminta teman membantu mencarinya.',
  },
  emblem: '丢',
  lessons: [
    {
      id: 'hsk3-u14-l1',
      title: { en: 'Where is my phone?', id: 'Di mana ponselku?' },
      teaches: ['不见', '丢', '着急', '急', '怎么办'],
      exercises: [
        {
          kind: K.NewWord,
          word: '不见',
          example: say(['丽娜', '的', '手机', '不见', '了', '。'], "Rina's phone is missing.", 'Ponsel Rina hilang.'),
        },
        {
          kind: K.NewWord,
          word: '丢',
          example: say(['我', '的', '手机', '丢', '了', '！'], 'I have lost my phone!', 'Ponsel saya hilang!'),
        },
        { kind: K.Listen, word: '丢', options: ['丢', '多', '都'] },
        {
          kind: K.NewWord,
          word: '着急',
          example: say(
            ['手机', '不见', '了', '，', '丽娜', '很', '着急', '。'],
            'Her phone is gone, and Rina is worried.',
            'Ponselnya hilang, Rina sangat cemas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '急',
          example: say(
            ['别', '急', '，', '我们', '一起', '找', '。'],
            "Don't worry, let's look together.",
            'Jangan cemas, ayo kita cari bersama.',
          ),
        },
        { kind: K.ChooseMeaning, word: '着急', options: ['着急', '高兴', '舒服'] },
        {
          kind: K.NewWord,
          word: '怎么办',
          example: say(
            ['手机', '丢', '了', '，', '怎么办', '？'],
            'The phone is lost. What do I do?',
            'Ponselnya hilang, bagaimana ini?',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 156〕 Question word + 都 / 也', id: '〔三级 156〕 Kata tanya + 都 / 也' },
            pattern: '谁 / 哪儿 / 什么 + 都 / 也 + verb',
            rule: {
              en: 'A question word followed by 都 or 也 is not a question. It means "every" or, with 不 / 没有, "no": 哪儿都 "everywhere", 谁都不知道 "nobody knows", 什么都不想吃 "don\'t want to eat anything".',
              id: 'Kata tanya yang diikuti 都 atau 也 bukan pertanyaan. Artinya "semua", atau dengan 不 / 没有, "tidak satu pun": 哪儿都 "di mana-mana", 谁都不知道 "tidak ada yang tahu", 什么都不想吃 "tidak mau makan apa pun".',
            },
            examples: [
              say(['我', '哪儿', '都', '找', '了', '。'], 'I have looked everywhere.', 'Saya sudah mencari di mana-mana.'),
              say(
                ['谁', '都', '不', '知道', '手机', '在', '哪儿', '。'],
                'Nobody knows where the phone is.',
                'Tidak ada yang tahu ponselnya di mana.',
              ),
              say(
                ['她', '今天', '什么', '都', '不', '想', '吃', '。'],
                "She doesn't want to eat anything today.",
                'Hari ini dia tidak mau makan apa pun.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '哪儿', '都', '找', '了', '。'], 'I have looked everywhere.', 'Saya sudah mencari di mana-mana.'),
          distractors: ['吗', '谁'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '怎么', '了', '？'], "What's the matter?", 'Kamu kenapa?'),
          options: [
            say(['我', '哪儿', '都', '去', '。'], 'I go everywhere.', 'Saya pergi ke mana-mana.'),
            say(
              ['我', '的', '手机', '不见', '了', '，', '我', '很', '着急', '。'],
              'My phone is missing, and I am worried.',
              'Ponsel saya hilang, saya sangat cemas.',
            ),
            say(['今天', '天气', '很', '好', '。'], 'The weather is nice today.', 'Cuaca hari ini bagus.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '着急', options: ['zhāojí', 'zháojí', 'zháojì'] },
        {
          kind: K.Speak,
          sentence: say(
            ['别', '急', '，', '我们', '一起', '找', '。'],
            "Don't worry, let's look together.",
            'Jangan cemas, ayo kita cari bersama.',
          ),
        },
        { kind: K.Write, word: '丢', char: '丢' },
        { kind: K.Match, words: ['不见', '丢', '着急', '急', '怎么办'] },
      ],
    },
    {
      id: 'hsk3-u14-l2',
      title: { en: 'Did someone take it?', id: 'Diambil orang?' },
      teaches: ['好像', '被', '发生', '奇怪', '突然', '心里'],
      exercises: [
        {
          kind: K.NewWord,
          word: '好像',
          example: say(
            ['手机', '好像', '不', '在', '书包', '里', '。'],
            "The phone doesn't seem to be in the school bag.",
            'Ponselnya sepertinya tidak ada di dalam tas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '被',
          example: say(
            ['我', '的', '面包', '被', '弟弟', '吃', '了', '。'],
            'My bread was eaten by my younger brother.',
            'Roti saya dimakan adik laki-laki.',
          ),
        },
        {
          kind: K.NewWord,
          word: '发生',
          example: say(['发生', '了', '什么', '事', '？'], 'What happened?', 'Apa yang terjadi?'),
        },
        {
          kind: K.NewWord,
          word: '奇怪',
          example: say(
            ['真', '奇怪', '，', '手机', '去', '哪儿', '了', '？'],
            'How strange, where has the phone gone?',
            'Aneh sekali, ponselnya ke mana?',
          ),
        },
        { kind: K.ChooseMeaning, word: '奇怪', options: ['奇怪', '突然', '好像'] },
        {
          kind: K.NewWord,
          word: '突然',
          example: say(
            ['下午', '突然', '下雨', '了', '。'],
            'It suddenly rained in the afternoon.',
            'Sore hari tiba-tiba hujan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '心里',
          example: say(['丽娜', '心里', '很', '着急', '。'], 'Rina is worried inside.', 'Di dalam hati Rina sangat cemas.'),
        },
        { kind: K.Listen, word: '心里', options: ['心里', '星期', '学习'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 175、218〕 A + 被 + B + verb + …', id: '〔三级 175、218〕 A + 被 + B + kata kerja + …' },
            pattern: 'thing + 被 + doer + verb + 了 / complement',
            rule: {
              en: '被 makes a passive sentence: the thing that something happened to comes first, then 被 and the doer, then the verb. The verb needs something after it, such as 了 or 去了. 被 sentences often tell about something unwanted.',
              id: '被 membentuk kalimat pasif: benda yang dikenai tindakan di depan, lalu 被 dan pelakunya, lalu kata kerja. Kata kerja perlu diikuti sesuatu, seperti 了 atau 去了. Kalimat 被 sering menceritakan hal yang tidak diinginkan.',
            },
            examples: [
              say(
                ['我', '的', '面包', '被', '弟弟', '吃', '了', '。'],
                'My bread was eaten by my younger brother.',
                'Roti saya dimakan adik laki-laki.',
              ),
              say(
                ['我', '的', '书', '被', '同学', '拿', '去', '了', '。'],
                'My book was taken by a classmate.',
                'Buku saya diambil teman sekelas.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 219〕 A + 被 + verb + …', id: '〔三级 219〕 A + 被 + kata kerja + …' },
            pattern: 'thing + 被 + verb + 了 / complement',
            rule: {
              en: 'When you do not know or do not need to say who did it, leave the doer out and put the verb straight after 被: 饺子都被吃了 "the dumplings have all been eaten".',
              id: 'Jika pelakunya tidak diketahui atau tidak perlu disebut, hilangkan pelakunya dan letakkan kata kerja langsung setelah 被: 饺子都被吃了 "pangsitnya sudah dimakan semua".',
            },
            examples: [
              say(
                ['饺子', '都', '被', '吃', '了', '。'],
                'The dumplings have all been eaten.',
                'Pangsitnya sudah dimakan semua.',
              ),
              say(
                ['手机', '好像', '被', '拿', '去', '了', '。'],
                'The phone seems to have been taken.',
                'Ponselnya sepertinya sudah diambil.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '手机', '好像', '被', '人', '拿', '去', '了', '。'],
            'Someone seems to have taken my phone.',
            'Ponsel saya sepertinya diambil orang.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['发生', '了', '什么', '事', '？'], 'What happened?', 'Apa yang terjadi?'),
          options: [
            say(['我', '心里', '。'], 'In my heart.', 'Di dalam hati saya.'),
            say(['突然', '。'], 'Suddenly.', 'Tiba-tiba.'),
            say(
              ['我', '的', '面包', '被', '弟弟', '吃', '了', '。'],
              'My bread was eaten by my younger brother.',
              'Roti saya dimakan adik laki-laki.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '突然', options: ['túrán', 'tūrán', 'tūràn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '的', '手机', '好像', '被', '人', '拿', '去', '了', '。'],
            'Someone seems to have taken my phone.',
            'Ponsel saya sepertinya diambil orang.',
          ),
        },
        { kind: K.Write, word: '心里', char: '心' },
        { kind: K.Match, words: ['好像', '被', '发生', '奇怪', '突然'] },
      ],
    },
    {
      id: 'hsk3-u14-l3',
      title: { en: "Let's find a way", id: 'Ayo cari jalan keluar' },
      teaches: ['帮助', '办法', '解决', '办', '不用'],
      exercises: [
        {
          kind: K.NewWord,
          word: '帮助',
          example: say(
            ['大家', '都', '来', '帮助', '丽娜', '。'],
            'Everyone comes to help Rina.',
            'Semua orang datang membantu Rina.',
          ),
        },
        {
          kind: K.NewWord,
          word: '办法',
          example: say(['我', '有', '一', '个', '办法', '！'], 'I have an idea!', 'Saya punya satu cara!'),
        },
        { kind: K.ChooseMeaning, word: '办法', options: ['办法', '问题', '帮助'] },
        {
          kind: K.NewWord,
          word: '解决',
          example: say(
            ['这', '个', '问题', '我们', '能', '解决', '。'],
            'We can solve this problem.',
            'Masalah ini bisa kami selesaikan.',
          ),
        },
        { kind: K.Listen, word: '解决', options: ['解决', '姐姐', '觉得'] },
        {
          kind: K.NewWord,
          word: '办',
          example: say(['这', '件', '事', '我', '来', '办', '。'], "I'll take care of this.", 'Urusan ini biar saya yang urus.'),
        },
        {
          kind: K.NewWord,
          word: '不用',
          example: say(
            ['不用', '着急', '，', '我们', '一起', '想', '办法', '。'],
            "No need to worry, let's think of a way together.",
            'Tidak perlu cemas, ayo kita cari cara bersama.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 171〕 不用 + verb', id: '〔三级 171〕 不用 + kata kerja' },
            pattern: '不用 + verb',
            rule: {
              en: '不用 before a verb means "there is no need to": 你不用着急 "you don\'t need to worry". It is softer than 别, which tells someone not to do something.',
              id: '不用 sebelum kata kerja berarti "tidak perlu": 你不用着急 "kamu tidak perlu cemas". Lebih lembut daripada 别, yang melarang seseorang melakukan sesuatu.',
            },
            examples: [
              say(['你', '不用', '着急', '。'], "You don't need to worry.", 'Kamu tidak perlu cemas.'),
              say(['明天', '不用', '上课', '。'], 'There is no class tomorrow.', 'Besok tidak perlu masuk kelas.'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 157〕 Question word for "some-"', id: '〔三级 157〕 Kata tanya untuk "suatu"' },
            pattern: '哪儿 = somewhere；什么 = something',
            rule: {
              en: 'A question word can also mean "some-" when you are not sure or it does not matter: 在哪儿见过 "seen somewhere". With 吗 at the end, the sentence asks yes or no: 你想喝一点儿什么吗？ "Would you like something to drink?"',
              id: 'Kata tanya juga bisa berarti "suatu" jika kamu tidak yakin atau tidak penting: 在哪儿见过 "pernah lihat di suatu tempat". Dengan 吗 di akhir, kalimat bertanya ya atau tidak: 你想喝一点儿什么吗？ "Mau minum sesuatu?"',
            },
            examples: [
              say(
                ['我', '好像', '在', '哪儿', '见', '过', '这', '个', '手机', '。'],
                'I think I have seen this phone somewhere.',
                'Sepertinya saya pernah melihat ponsel ini di suatu tempat.',
              ),
              say(
                ['你', '想', '喝', '一点儿', '什么', '吗', '？'],
                'Would you like something to drink?',
                'Kamu mau minum sesuatu?',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['不用', '着急', '，', '我们', '一起', '想', '办法', '。'],
            "No need to worry, let's think of a way together.",
            'Tidak perlu cemas, ayo kita cari cara bersama.',
          ),
          distractors: ['被', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['手机', '丢', '了', '，', '怎么办', '？'],
            'The phone is lost. What do we do?',
            'Ponselnya hilang, bagaimana ini?',
          ),
          options: [
            say(
              ['别', '急', '，', '我', '有', '一', '个', '办法', '。'],
              "Don't worry, I have an idea.",
              'Jangan cemas, saya punya satu cara.',
            ),
            say(['我', '的', '面包', '被', '吃', '了', '。'], 'My bread has been eaten.', 'Roti saya sudah dimakan.'),
            say(['下午', '突然', '下雨', '了', '。'], 'It suddenly rained in the afternoon.', 'Sore hari tiba-tiba hujan.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['我', '来', '帮助', '你', '，', '好', '吗', '？'], 'Shall I help you?', 'Saya bantu, ya?'),
          options: [
            say(['这', '件', '事', '很', '奇怪', '。'], 'This is very strange.', 'Hal ini sangat aneh.'),
            say(['谢谢', '您', '！'], 'Thank you!', 'Terima kasih!'),
            say(['我', '不用', '。'], 'I no need.', 'Saya tidak perlu.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '办法', options: ['bānfǎ', 'bànfá', 'bànfǎ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '个', '问题', '我们', '能', '解决', '。'],
            'We can solve this problem.',
            'Masalah ini bisa kami selesaikan.',
          ),
        },
        { kind: K.Write, word: '办', char: '办' },
        { kind: K.Match, words: ['帮助', '办法', '解决', '办', '不用'] },
      ],
    },
    {
      id: 'hsk3-u14-l4',
      title: { en: 'A letter for Rina', id: 'Surat untuk Rina' },
      teaches: ['信', '收', '收到', '封', '难过', '遇到'],
      exercises: [
        {
          kind: K.NewWord,
          word: '信',
          example: say(
            ['姐姐', '正在', '写', '信', '。'],
            'My older sister is writing a letter.',
            'Kakak perempuan sedang menulis surat.',
          ),
        },
        { kind: K.Listen, word: '信', options: ['信', '新', '写'] },
        {
          kind: K.NewWord,
          word: '收',
          example: say(
            ['请', '收', '好', '你', '的', '东西', '。'],
            'Please put your things away.',
            'Tolong simpan barang-barangmu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '收到',
          example: say(
            ['丽娜', '收到', '了', '同学', '的', '信', '。'],
            "Rina got a classmate's letter.",
            'Rina menerima surat dari teman sekelas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '封',
          example: say(
            ['这', '是', '一', '封', '中文', '信', '。'],
            'This is a letter in Chinese.',
            'Ini sepucuk surat berbahasa Mandarin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '难过',
          example: say(
            ['手机', '丢', '了', '，', '丽娜', '很', '难过', '。'],
            'Rina is sad because her phone is lost.',
            'Ponselnya hilang, Rina sangat sedih.',
          ),
        },
        {
          kind: K.NewWord,
          word: '遇到',
          example: say(
            ['我', '在', '路上', '遇到', '了', '王', '老师', '。'],
            'I ran into Teacher Wang on the way.',
            'Saya bertemu Guru Wang di jalan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '遇到', options: ['遇到', '收到', '看见'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 184〕 不一会儿', id: '〔三级 184〕 不一会儿' },
            pattern: '不一会儿，(subject +) 就 + verb + 了',
            rule: {
              en: '不一会儿 means "before long, in no time". Put it at the start, and use 就 before the verb to show how soon it happened.',
              id: '不一会儿 berarti "tidak lama kemudian". Letakkan di awal, dan pakai 就 sebelum kata kerja untuk menunjukkan betapa cepatnya hal itu terjadi.',
            },
            examples: [
              say(
                ['不', '一会儿', '，', '李明', '就', '来', '了', '。'],
                'Before long, Li Ming arrived.',
                'Tidak lama kemudian, Li Ming datang.',
              ),
              say(
                ['她', '写', '信', '，', '不', '一会儿', '就', '写', '完', '了', '。'],
                'She wrote the letter and finished in no time.',
                'Dia menulis surat, tidak lama kemudian sudah selesai.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '收到', '了', '一', '封', '信', '。'], 'I received a letter.', 'Saya menerima sepucuk surat.'),
          distractors: ['个', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '今天', '收到', '信', '了', '吗', '？'],
            'Did you get a letter today?',
            'Hari ini kamu menerima surat?',
          ),
          options: [
            say(
              ['收到', '了', '，', '是', '同学', '写', '的', '。'],
              'Yes, a classmate wrote it.',
              'Sudah, teman sekelas yang menulisnya.',
            ),
            say(['我', '很', '难过', '。'], 'I am sad.', 'Saya sedih.'),
            say(['我', '遇到', '了', '老师', '。'], 'I ran into the teacher.', 'Saya bertemu guru.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '难过', options: ['nánguò', 'nánguǒ', 'nānguò'] },
        {
          kind: K.Speak,
          sentence: say(
            ['不', '一会儿', '，', '李明', '就', '来', '了', '。'],
            'Before long, Li Ming arrived.',
            'Tidak lama kemudian, Li Ming datang.',
          ),
        },
        { kind: K.Write, word: '信', char: '信' },
        { kind: K.Match, words: ['信', '封', '收到', '难过', '遇到'] },
      ],
    },
    {
      id: 'hsk3-u14-l5',
      title: { en: 'There it is!', id: 'Itu dia!' },
      teaches: ['借', '还_huan', '发现', '以为', '忘记', '请假'],
      exercises: [
        {
          kind: K.NewWord,
          word: '借',
          example: say(
            ['我', '可以', '借', '你', '的', '书', '吗', '？'],
            'May I borrow your book?',
            'Boleh saya pinjam bukumu?',
          ),
        },
        { kind: K.Listen, word: '借', options: ['借', '姐姐', '介绍'] },
        {
          kind: K.NewWord,
          word: '还_huan',
          example: say(
            ['李明', '来', '还_huan', '手机', '了', '。'],
            'Li Ming came to give the phone back.',
            'Li Ming datang mengembalikan ponsel.',
          ),
        },
        {
          kind: K.NewWord,
          word: '发现',
          example: say(
            ['丽娜', '发现', '手机', '在', '李明', '的', '书包', '里', '。'],
            "Rina found out the phone was in Li Ming's bag.",
            'Rina mengetahui ponselnya ada di tas Li Ming.',
          ),
        },
        {
          kind: K.NewWord,
          word: '以为',
          example: say(['我', '以为', '手机', '丢', '了', '。'], 'I thought the phone was lost.', 'Saya kira ponselnya hilang.'),
        },
        { kind: K.ChooseMeaning, word: '以为', options: ['以为', '发现', '忘记'] },
        {
          kind: K.NewWord,
          word: '忘记',
          example: say(['我', '忘记', '了', '他', '的', '名字', '。'], 'I have forgotten his name.', 'Saya lupa namanya.'),
        },
        {
          kind: K.NewWord,
          word: '请假',
          example: say(
            ['我', '今天', '生病', '了', '，', '想', '请假', '。'],
            'I am ill today and want to ask for leave.',
            'Saya sakit hari ini dan ingin minta izin.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔三级 195〕 一 + measure word + 也 / 都 + 不 / 没有',
              id: '〔三级 195〕 一 + kata bantu bilangan + 也 / 都 + 不 / 没有',
            },
            pattern: '一 + measure word (+ noun) + 也 / 都 + 不 / 没有 + verb',
            rule: {
              en: 'To say "not a single one", put 一 and a measure word first, then 也 or 都, then 不 or 没有: 一个人也没有 "not a single person".',
              id: 'Untuk mengatakan "tidak satu pun", letakkan 一 dan kata bantu bilangan di depan, lalu 也 atau 都, lalu 不 atau 没有: 一个人也没有 "tidak ada seorang pun".',
            },
            examples: [
              say(
                ['教室', '里', '一', '个', '人', '也', '没有', '。'],
                'There is not a single person in the classroom.',
                'Di kelas tidak ada seorang pun.',
              ),
              say(
                ['他', '一', '本', '书', '也', '没有', '借', '。'],
                "He didn't borrow a single book.",
                'Dia tidak meminjam satu buku pun.',
              ),
              say(
                ['我', '一', '个', '字', '都', '不', '会', '写', '。'],
                "I can't write a single character.",
                'Saya tidak bisa menulis satu karakter pun.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '以为', '手机', '丢', '了', '。'], 'I thought the phone was lost.', 'Saya kira ponselnya hilang.'),
          distractors: ['被', '吗'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['王', '老师', '，', '我', '今天', '生病', '了', '，', '想', '请假', '。'],
            'Teacher Wang, I am ill today and would like to ask for leave.',
            'Guru Wang, saya sakit hari ini dan ingin minta izin.',
          ),
          distractors: ['被', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这', '是', '你', '的', '手机', '，', '我', '来', '还_huan', '你', '。'],
            "Here's your phone. I'm giving it back.",
            'Ini ponselmu, saya kembalikan.',
          ),
          options: [
            say(['我', '想', '请假', '。'], 'I would like to ask for leave.', 'Saya ingin minta izin.'),
            say(['我', '忘记', '了', '他', '的', '名字', '。'], 'I have forgotten his name.', 'Saya lupa namanya.'),
            say(
              ['谢谢', '！', '我', '以为', '手机', '丢', '了', '。'],
              'Thanks! I thought it was lost.',
              'Terima kasih! Saya kira ponselnya hilang.',
            ),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['我', '可以', '借', '你', '的', '书', '吗', '？'], 'May I borrow your book?', 'Boleh saya pinjam bukumu?'),
          options: [
            say(
              ['可以', '，', '您', '明天', '还_huan', '我', '吧', '。'],
              'Sure, give it back to me tomorrow.',
              'Boleh, besok kembalikan ke saya, ya.',
            ),
            say(['我', '发现', '了', '。'], 'I found out.', 'Saya sudah tahu.'),
            say(
              ['教室', '里', '一', '个', '人', '也', '没有', '。'],
              'There is nobody in the classroom.',
              'Di kelas tidak ada seorang pun.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '发现', options: ['fāxiàn', 'fáxiàn', 'fāxián'] },
        {
          kind: K.Speak,
          sentence: say(['我', '以为', '手机', '丢', '了', '。'], 'I thought the phone was lost.', 'Saya kira ponselnya hilang.'),
        },
        { kind: K.Write, word: '借', char: '借' },
        { kind: K.Match, words: ['借', '还_huan', '发现', '以为', '忘记'] },
      ],
    },
    HSK3_U14_TEXT,
    {
      id: 'hsk3-u14-review',
      title: { en: 'Review: lost & found', id: 'Ulasan: hilang & ketemu' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '着急', options: ['着急', '奇怪', '难过'] },
        { kind: K.Listen, word: '办法', options: ['办法', '帮忙', '一半'] },
        { kind: K.ChooseMeaning, word: '收', options: ['收', '借', '丢'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '书', '被', '弟弟', '拿', '去', '了', '。'],
            'My book was taken by my younger brother.',
            'Buku saya diambil adik laki-laki.',
          ),
          distractors: ['吗', '都'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['教室', '里', '一', '个', '人', '也', '没有', '。'],
            'There is not a single person in the classroom.',
            'Di kelas tidak ada seorang pun.',
          ),
          distractors: ['被', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '找', '了', '哪儿', '？'], 'Where did you look?', 'Kamu sudah mencari di mana?'),
          options: [
            say(['我', '哪儿', '都', '找', '了', '。'], 'I looked everywhere.', 'Saya sudah mencari di mana-mana.'),
            say(['我', '收到', '了', '一', '封', '信', '。'], 'I received a letter.', 'Saya menerima sepucuk surat.'),
            say(['不客气', '。'], "You're welcome.", 'Sama-sama.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['发生', '了', '什么', '事', '？', '你', '心里', '很', '着急', '吗', '？'],
            'What happened? Are you worried?',
            'Apa yang terjadi? Kamu cemas?',
          ),
          options: [
            say(['我', '喝', '茶', '。'], 'I drink tea.', 'Saya minum teh.'),
            say(
              ['手机', '突然', '不见', '了', '，', '我', '很', '着急', '。'],
              'My phone suddenly went missing, so I am worried.',
              'Ponsel saya tiba-tiba hilang, saya sangat cemas.',
            ),
            say(['我', '借', '了', '书', '。'], 'I borrowed a book.', 'Saya meminjam buku.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '好像', options: ['hàoxiàng', 'hǎoxiāng', 'hǎoxiàng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '在', '路上', '遇到', '了', '王', '老师', '。'],
            'I ran into Teacher Wang on the way.',
            'Saya bertemu Guru Wang di jalan.',
          ),
        },
        { kind: K.Write, word: '着急', char: '急' },
        { kind: K.Match, words: ['收', '心里', '突然', '帮助', '封'] },
      ],
    },
  ],
};
