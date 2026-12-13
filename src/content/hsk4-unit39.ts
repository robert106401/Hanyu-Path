import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT39 teaches farewells and good wishes with 2025 level-1 to level-3
 * words, level-4 words planned for earlier units and this unit's level-4
 * words. Grammar: 〔四级 292〕说什么/怎么（着）也得X, 〔四级 334〕就是……，也…….
 * Story: the company offers Rina a job at its Jakarta branch; friends and
 * colleagues write her good wishes, and Li Ming insists on seeing her off.
 * Whether she takes the job is left to HSK 5. All text is original.
 */
export const HSK4_UNIT39: Unit = {
  id: 'hsk4-u39',
  level: 4,
  title: { en: 'Farewell', id: 'Perpisahan' },
  scene: {
    en: 'Rina gets a job offer in Jakarta, and her Beijing friends write her good wishes',
    id: 'Rina mendapat tawaran kerja di Jakarta, dan teman-teman di Beijing menulis ucapan untuknya',
  },
  emblem: '祝福',
  lessons: [
    {
      id: 'hsk4-u39-l1',
      title: { en: 'Stay a few more days', id: 'Tinggal beberapa hari lagi' },
      teaches: ['留', '留下', '再说'],
      exercises: [
        {
          kind: K.NewWord,
          word: '留',
          example: say(
            ['李明', '想', '让', '丽娜', '在', '北京', '多', '留', '几', '天', '。'],
            'Li Ming wants Rina to stay in Beijing a few more days.',
            'Li Ming ingin Rina tinggal di Beijing beberapa hari lagi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '留下',
          example: say(
            ['这', '一', '年', '在', '我', '心', '里', '留下', '了', '很', '多', '回忆', '。'],
            'This year has left me with many memories.',
            'Tahun ini meninggalkan banyak kenangan di hati saya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '留', options: ['留', '送', '回'] },
        {
          kind: K.NewWord,
          word: '再说',
          example: say(
            ['去', '不', '去', '雅加达', '？', '这', '件', '事', '我们', '明天', '再说', '吧', '。'],
            "Go to Jakarta or not? Let's talk about it tomorrow.",
            'Pergi ke Jakarta atau tidak? Kita bicarakan besok saja.',
          ),
        },
        { kind: K.Listen, word: '再说', options: ['再说', '再见', '留下'] },
        {
          kind: K.Build,
          sentence: say(
            ['公司', '想', '让', '丽娜', '去', '雅加达', '的', '分', '公司', '工作', '。'],
            "The company wants Rina to work at its Jakarta branch.",
            'Perusahaan ingin Rina bekerja di kantor cabang Jakarta.',
          ),
          distractors: ['留', '再说'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '能', '在', '北京', '多', '留', '几', '天', '吗', '？'], 'Can you stay in Beijing a few more days?', 'Bisakah kamu tinggal di Beijing beberapa hari lagi?'),
          options: [
            say(['我', '在', '公司', '工作', '。'], 'I work at a company.', 'Saya bekerja di perusahaan.'),
            say(['北京', '很', '大', '。'], 'Beijing is big.', 'Beijing besar.'),
            say(['好', '啊', '，', '再说', '我', '还', '没有', '买', '机票', '。'], "Sure. Besides, I haven't bought my plane ticket yet.", 'Boleh, lagi pula saya belum membeli tiket pesawat.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '留', options: ['liū', 'liú', 'liù'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '一', '年', '在', '我', '心', '里', '留下', '了', '很', '多', '回忆', '。'],
            'This year has left me with many memories.',
            'Tahun ini meninggalkan banyak kenangan di hati saya.',
          ),
        },
        { kind: K.Write, word: '留', char: '留' },
        { kind: K.Match, words: ['留', '留下', '再说', '回忆', '机票'] },
      ],
    },
    {
      id: 'hsk4-u39-l2',
      title: { en: 'Thank you for everything', id: 'Terima kasih atas segalanya' },
      teaches: ['感谢', '友谊', '一切'],
      exercises: [
        {
          kind: K.NewWord,
          word: '感谢',
          example: say(['感谢', '大家', '这', '一', '年', '的', '照顾', '。'], 'Thank you all for looking after me this year.', 'Terima kasih semuanya atas perhatian selama setahun ini.'),
        },
        {
          kind: K.NewWord,
          word: '友谊',
          example: say(['丽娜', '和', '李明', '的', '友谊', '很', '深', '。'], 'Rina and Li Ming have a deep friendship.', 'Persahabatan Rina dan Li Ming sangat dalam.'),
        },
        { kind: K.ChooseMeaning, word: '友谊', options: ['友谊', '感谢', '一切'] },
        {
          kind: K.NewWord,
          word: '一切',
          example: say(['北京', '的', '一切', '我', '都', '很', '喜欢', '。'], 'I like everything about Beijing.', 'Saya suka segala hal tentang Beijing.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 334〕 就是……，也……', id: '〔四级 334〕 就是……，也……' },
            pattern: '就是 A，也 B',
            rule: {
              en: '就是 A，也 B means "even if A, still B". A is something that may happen (or an extreme case), and B does not change because of it.',
              id: '就是 A，也 B berarti "sekalipun A, tetap B". A adalah hal yang mungkin terjadi (atau keadaan ekstrem), dan B tidak berubah karenanya.',
            },
            examples: [
              say(
                ['就是', '工作', '再', '忙', '，', '我', '也', '会', '给', '你', '打电话', '。'],
                "Even if work gets really busy, I'll still call you.",
                'Sesibuk apa pun pekerjaannya, saya tetap akan meneleponmu.',
              ),
              say(
                ['就是', '以后', '不', '在', '一起', '，', '我们', '的', '友谊', '也', '不', '会', '变', '。'],
                "Even if we're not together any more, our friendship won't change.",
                'Sekalipun nanti tidak bersama lagi, persahabatan kita tidak akan berubah.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '一切', options: ['一切', '一起', '一些'] },
        {
          kind: K.Build,
          sentence: say(
            ['就是', '你', '回', '雅加达', '，', '我们', '也', '是', '好', '朋友', '。'],
            "Even if you go back to Jakarta, we'll still be good friends.",
            'Sekalipun kamu kembali ke Jakarta, kita tetap sahabat.',
          ),
          distractors: ['所以', '一切'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['感谢', '你', '这', '一', '年', '的', '帮助', '！'], 'Thank you for your help this year!', 'Terima kasih atas bantuanmu selama setahun ini!'),
          options: [
            say(['不客气', '，', '我们', '是', '好', '朋友', '。'], "You're welcome, we're good friends.", 'Sama-sama, kita kan sahabat.'),
            say(['我', '不', '喜欢', '冬天', '。'], "I don't like winter.", 'Saya tidak suka musim dingin.'),
            say(['明天', '再说', '吧', '。'], "Let's talk tomorrow.", 'Kita bicarakan besok saja.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '感谢', options: ['gǎnxiè', 'gānxiè', 'gǎnxié'] },
        {
          kind: K.Speak,
          sentence: say(['感谢', '大家', '这', '一', '年', '的', '照顾', '。'], 'Thank you all for looking after me this year.', 'Terima kasih semuanya atas perhatian selama setahun ini.'),
        },
        { kind: K.Write, word: '友谊', char: '友' },
        { kind: K.Match, words: ['感谢', '友谊', '一切', '照顾', '帮助'] },
      ],
    },
    {
      id: 'hsk4-u39-l3',
      title: { en: 'Best wishes', id: 'Salam dan doa terbaik' },
      teaches: ['祝', '祝贺', '愉快'],
      exercises: [
        {
          kind: K.NewWord,
          word: '祝',
          example: say(['祝', '你', '工作', '顺利', '！'], 'Wishing you success in your work!', 'Semoga pekerjaanmu lancar!'),
        },
        {
          kind: K.NewWord,
          word: '祝贺',
          example: say(['祝贺', '你', '有', '了', '新', '的', '工作', '机会', '！'], 'Congratulations on your new job offer!', 'Selamat atas kesempatan kerja barumu!'),
        },
        { kind: K.ChooseMeaning, word: '祝贺', options: ['祝贺', '感谢', '愉快'] },
        {
          kind: K.NewWord,
          word: '愉快',
          example: say(['祝', '大家', '周末', '愉快', '！'], 'Have a nice weekend, everyone!', 'Selamat berakhir pekan, semuanya!'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 292〕 说什么/怎么（着）也得 X', id: '〔四级 292〕 说什么/怎么（着）也得 X' },
            pattern: '说什么 / 怎么（着）也得 + verb',
            rule: {
              en: '说什么也得 or 怎么也得 means "no matter what, (I) must…". It shows a strong decision or a duty that will not change.',
              id: '说什么也得 atau 怎么也得 berarti "bagaimanapun juga harus…". Menunjukkan tekad kuat atau kewajiban yang tidak akan berubah.',
            },
            examples: [
              say(
                ['你', '走', '的', '时候', '，', '我', '说', '什么', '也', '得_dei', '去', '机场', '送', '你', '。'],
                "When you leave, I must see you off at the airport, no matter what.",
                'Waktu kamu pergi, bagaimanapun juga saya harus mengantarmu ke bandara.',
              ),
              say(
                ['这么', '好', '的', '机会', '，', '怎么', '也', '得_dei', '试', '一', '试', '。'],
                "Such a good chance, I have to give it a try no matter what.",
                'Kesempatan sebagus ini, bagaimanapun juga harus dicoba.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '祝', options: ['祝', '出', '书'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '说', '什么', '也', '得_dei', '去', '机场', '送', '你', '。'],
            'No matter what, I must see you off at the airport.',
            'Bagaimanapun juga saya harus mengantarmu ke bandara.',
          ),
          distractors: ['留', '祝'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['丽娜', '，', '祝贺', '你', '！', '听说', '公司', '给', '了', '你', '一', '个', '好', '机会', '。'], 'Congratulations, Rina! I hear the company has given you a great chance.', 'Selamat, Rina! Saya dengar perusahaan memberimu kesempatan bagus.'),
          options: [
            say(['祝', '大家', '周末', '愉快', '！'], 'Have a nice weekend, everyone!', 'Selamat berakhir pekan, semuanya!'),
            say(['谢谢', '您', '！', '我', '很', '开心', '。'], 'Thank you! I am very happy.', 'Terima kasih! Saya sangat senang.'),
            say(['我', '不', '认识', '他', '。'], "I don't know him.", 'Saya tidak kenal dia.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '愉快', options: ['yúkuài', 'yùkuài', 'yúkuǎi'] },
        {
          kind: K.Speak,
          sentence: say(['祝', '你', '工作', '顺利', '！'], 'Wishing you success in your work!', 'Semoga pekerjaanmu lancar!'),
        },
        { kind: K.Write, word: '祝', char: '祝' },
        { kind: K.Match, words: ['祝', '祝贺', '愉快', '机场', '顺利'] },
      ],
    },
    {
      id: 'hsk4-u39-l4',
      title: { en: 'An unforgettable year', id: 'Tahun yang tak terlupakan' },
      teaches: ['美好', '难忘', '晚安'],
      exercises: [
        {
          kind: K.NewWord,
          word: '美好',
          example: say(['北京', '给', '我', '留下', '了', '很', '多', '美好', '的', '回忆', '。'], 'Beijing left me with many wonderful memories.', 'Beijing meninggalkan banyak kenangan indah bagi saya.'),
        },
        {
          kind: K.NewWord,
          word: '难忘',
          example: say(['这', '是', '我', '最', '难忘', '的', '一', '年', '。'], 'This is the most unforgettable year of my life.', 'Ini tahun yang paling tak terlupakan bagi saya.'),
        },
        { kind: K.ChooseMeaning, word: '难忘', options: ['难忘', '难过', '美好'] },
        {
          kind: K.NewWord,
          word: '晚安',
          example: say(['很', '晚', '了', '，', '大家', '晚安', '！'], "It's late. Good night, everyone!", 'Sudah malam, selamat malam semuanya!'),
        },
        { kind: K.Listen, word: '晚安', options: ['晚安', '晚上', '晚饭'] },
        {
          kind: K.Build,
          sentence: say(['在', '北京', '的', '这', '一', '年', '，', '我', '很', '难忘', '。'], 'This year in Beijing is unforgettable for me.', 'Setahun di Beijing ini tak terlupakan bagi saya.'),
          distractors: ['难过', '晚安'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['在', '北京', '，', '什么', '事', '让', '你', '最', '难忘', '？'], 'What was the most unforgettable thing in Beijing?', 'Apa yang paling tak terlupakan di Beijing?'),
          options: [
            say(['晚安', '！'], 'Good night!', 'Selamat malam!'),
            say(['第', '一', '次', '看', '见', '雪', '，', '我', '很', '难忘', '。'], "Seeing snow for the first time; I'll never forget it.", 'Pertama kali melihat salju, saya tak akan lupa.'),
            say(['我', '明天', '去', '机场', '。'], "I'm going to the airport tomorrow.", 'Besok saya ke bandara.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '晚安', options: ["wǎn'ān", "wán'ān", "wǎn'àn"] },
        {
          kind: K.Speak,
          sentence: say(['北京', '给', '我', '留下', '了', '很', '多', '美好', '的', '回忆', '。'], 'Beijing left me with many wonderful memories.', 'Beijing meninggalkan banyak kenangan indah bagi saya.'),
        },
        { kind: K.Write, word: '难忘', char: '忘' },
        { kind: K.Match, words: ['美好', '难忘', '晚安', '友谊', '一切'] },
      ],
    },
    {
      id: 'hsk4-u39-review',
      title: { en: 'Review: farewell', id: 'Ulasan: perpisahan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '祝贺', options: ['祝贺', '感谢', '留下'] },
        { kind: K.Listen, word: '愉快', options: ['愉快', '一切', '友谊'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '李明', '，', '谢谢', '你', '这', '一', '年', '的', '帮助', '。',
              '北京', '给', '我', '留下', '了', '很', '多', '美好', '的', '回忆', '。',
              '就是', '以后', '我们', '不', '在', '一起', '，', '我们', '的', '友谊', '也', '不', '会', '变', '。',
              '祝', '你', '一切', '顺利', '！', '丽娜', '祝', '李明', '什么', '？',
            ],
            "Li Ming, thank you for your help this year. Beijing has left me with many wonderful memories. Even if we're not together any more, our friendship won't change. Wishing you all the best! What does Rina wish Li Ming?",
            'Li Ming, terima kasih atas bantuanmu selama setahun ini. Beijing meninggalkan banyak kenangan indah bagi saya. Sekalipun nanti kita tidak bersama, persahabatan kita tidak akan berubah. Semoga semuanya lancar! Rina mendoakan apa untuk Li Ming?',
          ),
          options: [
            say(['祝', '他', '周末', '愉快', '。'], 'A nice weekend.', 'Akhir pekan yang menyenangkan.'),
            say(['祝', '他', '一切', '顺利', '。'], 'That everything goes well.', 'Semoga semuanya lancar.'),
            say(['祝', '他', '生日', '快乐', '。'], 'A happy birthday.', 'Selamat ulang tahun.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['祝', '你', '在', '雅加达', '一切', '顺利', '！'], 'Wishing you all the best in Jakarta!', 'Semoga semuanya lancar di Jakarta!'),
          distractors: ['感谢', '留'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我', '下', '个', '星期', '就', '要', '离开', '北京', '了', '。'], "I'm leaving Beijing next week.", 'Minggu depan saya akan meninggalkan Beijing.'),
          options: [
            say(['真', '的', '吗', '？', '那', '天', '我', '说', '什么', '也', '得_dei', '去', '送', '你', '。'], "Really? I'll see you off that day no matter what.", 'Sungguh? Hari itu bagaimanapun juga saya harus mengantarmu.'),
            say(['我', '很', '喜欢', '吃', '饺子', '。'], 'I love dumplings.', 'Saya suka pangsit.'),
            say(['很', '晚', '了', '，', '晚安', '。'], "It's late, good night.", 'Sudah malam, selamat malam.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '难忘', options: ['nánwàng', 'nànwàng', 'nánwáng'] },
        {
          kind: K.Speak,
          sentence: say(['祝', '你', '在', '雅加达', '一切', '顺利', '！'], 'Wishing you all the best in Jakarta!', 'Semoga semuanya lancar di Jakarta!'),
        },
        { kind: K.Write, word: '美好', char: '美' },
        { kind: K.Match, words: ['留', '再说', '美好', '晚安', '祝'] },
      ],
    },
  ],
};
