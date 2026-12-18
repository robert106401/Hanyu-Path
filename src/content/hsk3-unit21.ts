import { HSK3_U21_TEXT } from './hsk3-text/u21';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT21 closes HSK 3 with the international students' New Year party
 * on 31 December and a review of level-3 grammar. It uses 2025 level-1 and
 * level-2 words, the level-3 words planned for HSK 3 units 1–20 and this unit's
 * own. New grammar: 〔三级 172〕为1. Review cards: 207, 187/197, 235/236, 215,
 * 240, 218/192, 234/209, 208/193. All text is original.
 */
export const HSK3_UNIT21: Unit = {
  id: 'hsk3-u21',
  level: 3,
  title: { en: 'New Year party', id: 'Pesta Tahun Baru' },
  scene: {
    en: "On New Year's Eve the international students put on a show, and Rina looks back on her year",
    id: 'Pada malam Tahun Baru para mahasiswa asing tampil, dan Rina mengenang tahunnya',
  },
  goal: {
    en: "I can talk about a New Year's Eve party and look back on my year.",
    id: 'Saya bisa bercerita tentang pesta malam Tahun Baru dan mengenang tahun saya.',
  },
  emblem: '新年',
  lessons: [
    {
      id: 'hsk3-u21-l1',
      title: { en: "New Year's Eve party", id: 'Pesta malam Tahun Baru' },
      teaches: ['新年', '晚会', '欢迎', '热情'],
      exercises: [
        {
          kind: K.NewWord,
          word: '新年',
          example: say(['新年', '快乐', '！'], 'Happy New Year!', 'Selamat Tahun Baru!'),
        },
        {
          kind: K.NewWord,
          word: '晚会',
          example: say(['今天', '晚上', '学校', '有', '新年', '晚会', '。'], 'The school has a New Year party tonight.', 'Malam ini sekolah mengadakan pesta Tahun Baru.'),
        },
        { kind: K.Listen, word: '晚会', options: ['晚会', '晚上', '晚饭'] },
        {
          kind: K.NewWord,
          word: '欢迎',
          example: say(['欢迎', '新', '同学', '！'], 'Welcome, new classmates!', 'Selamat datang, teman-teman baru!'),
        },
        {
          kind: K.NewWord,
          word: '热情',
          example: say(['北京', '人', '很', '热情', '。'], 'People in Beijing are very warm.', 'Orang Beijing sangat ramah.'),
        },
        { kind: K.ChooseMeaning, word: '热情', options: ['热情', '热', '快乐'] },
        {
          kind: K.Build,
          sentence: say(['欢迎', '大家', '来', '参加', '新年', '晚会', '！'], 'Welcome, everyone, to the New Year party!', 'Selamat datang di pesta Tahun Baru, semuanya!'),
          distractors: ['吗', '了'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '参加', '新年', '晚会', '吗', '？'], 'Are you going to the New Year party?', 'Kamu ikut pesta Tahun Baru?'),
          options: [
            say(['北京', '人', '很', '热情', '。'], 'People in Beijing are very warm.', 'Orang Beijing sangat ramah.'),
            say(['参加', '，', '我', '很', '想', '去', '。'], "Yes, I'd really like to go.", 'Ikut, saya ingin sekali pergi.'),
            say(['欢迎', '新', '同学', '！'], 'Welcome, new classmates!', 'Selamat datang, teman-teman baru!'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '欢迎', options: ['huānyíng', 'huānyǐng', 'huányíng'] },
        { kind: K.Speak, sentence: say(['新年', '快乐', '！'], 'Happy New Year!', 'Selamat Tahun Baru!') },
        { kind: K.Write, word: '欢迎', char: '迎' },
        { kind: K.Match, words: ['新年', '晚会', '欢迎', '热情', '参加'] },
      ],
    },
    {
      id: 'hsk3-u21-l2',
      title: { en: 'On stage', id: 'Di atas panggung' },
      teaches: ['表演', '节目', '故事', '讲'],
      exercises: [
        {
          kind: K.NewWord,
          word: '表演',
          example: say(['留学生', '们', '在', '晚会', '上', '表演', '。'], 'The international students perform at the party.', 'Para mahasiswa asing tampil di pesta.'),
        },
        {
          kind: K.NewWord,
          word: '节目',
          example: say(['你们', '准备', '了', '什么', '节目', '？'], 'What act have you prepared?', 'Kalian menyiapkan pertunjukan apa?'),
        },
        { kind: K.ChooseMeaning, word: '节目', options: ['节目', '节日', '电视'] },
        {
          kind: K.NewWord,
          word: '故事',
          example: say(['李明', '讲', '了', '一', '个', '很', '有意思', '的', '故事', '。'], 'Li Ming told a very funny story.', 'Li Ming menceritakan sebuah cerita yang sangat lucu.'),
        },
        { kind: K.Listen, word: '故事', options: ['故事', '告诉', '事'] },
        {
          kind: K.NewWord,
          word: '讲',
          example: say(['请', '你', '讲', '一', '讲', '你', '的', '国家', '。'], 'Please tell us about your country.', 'Tolong ceritakan tentang negaramu.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 207〕 verb + 起来: starting to', id: '〔三级 207〕 kata kerja + 起来: mulai' },
            pattern: 'verb + 起来',
            rule: {
              en: '起来 after a verb can mean an action suddenly starts: 笑起来 "burst out laughing". Add 了 when it has already happened.',
              id: '起来 setelah kata kerja bisa berarti tindakan tiba-tiba dimulai: 笑起来 "tertawa". Tambahkan 了 bila sudah terjadi.',
            },
            examples: [
              say(['大家', '都', '笑', '起来', '了', '。'], 'Everyone burst out laughing.', 'Semua orang tertawa.'),
              say(['李明', '讲', '完', '故事', '，', '大家', '都', '笑', '起来', '了', '。'], 'When Li Ming finished his story, everyone burst out laughing.', 'Setelah Li Ming selesai bercerita, semua orang tertawa.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['李明', '讲', '了', '一', '个', '很', '有意思', '的', '故事', '。'], 'Li Ming told a very funny story.', 'Li Ming menceritakan sebuah cerita yang sangat lucu.'),
          distractors: ['说', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你们', '准备', '了', '什么', '节目', '？'], 'What act have you prepared?', 'Kalian menyiapkan pertunjukan apa?'),
          options: [
            say(['我们', '准备', '跳舞', '。'], "We're going to dance.", 'Kami akan menari.'),
            say(['北京', '人', '很', '热情', '。'], 'People in Beijing are very warm.', 'Orang Beijing sangat ramah.'),
            say(['我', '有', '一', '张', '银行卡', '。'], 'I have a bank card.', 'Saya punya satu kartu bank.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '表演', options: ['biǎoyǎn', 'biáoyǎn', 'biǎoyàn'] },
        { kind: K.Speak, sentence: say(['李明', '讲', '了', '一', '个', '很', '有意思', '的', '故事', '。'], 'Li Ming told a very funny story.', 'Li Ming menceritakan sebuah cerita yang sangat lucu.') },
        { kind: K.Write, word: '讲', char: '讲' },
        { kind: K.Match, words: ['表演', '节目', '故事', '讲', '跳舞'] },
      ],
    },
    {
      id: 'hsk3-u21-l3',
      title: { en: 'A gift for the teacher', id: 'Hadiah untuk guru' },
      teaches: ['礼物', '为'],
      exercises: [
        {
          kind: K.NewWord,
          word: '礼物',
          example: say(['这', '是', '我', '送', '给', '你', '的', '礼物', '。'], 'This is a present for you from me.', 'Ini hadiah dari saya untukmu.'),
        },
        { kind: K.ChooseMeaning, word: '礼物', options: ['礼物', '东西', '节目'] },
        { kind: K.Listen, word: '礼物', options: ['礼物', '历史', '你'] },
        {
          kind: K.NewWord,
          word: '为',
          example: say(['我', '为', '王', '老师', '准备', '了', '一', '个', '礼物', '。'], 'I have prepared a present for Teacher Wang.', 'Saya menyiapkan sebuah hadiah untuk Guru Wang.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 172〕 为 + person + verb', id: '〔三级 172〕 为 + orang + kata kerja' },
            pattern: '为 + person / thing + verb',
            rule: {
              en: '为 "for" names who or what an action is done for. Put 为 and that person or thing before the verb: 为你做 "make for you", 为晚会准备 "prepare for the party".',
              id: '为 "untuk" menyebut untuk siapa atau untuk apa tindakan dilakukan. Letakkan 为 dan orang atau bendanya sebelum kata kerja: 为你做 "membuat untukmu", 为晚会准备 "menyiapkan untuk pesta".',
            },
            examples: [
              say(['这', '是', '我', '为', '你', '做', '的', '蛋糕', '。'], 'This is the cake I made for you.', 'Ini kue yang saya buat untukmu.'),
              say(['大家', '为', '晚会', '准备', '了', '很', '多', '节目', '。'], 'Everyone prepared lots of acts for the party.', 'Semua orang menyiapkan banyak pertunjukan untuk pesta.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '为', '王', '老师', '准备', '了', '一', '个', '礼物', '。'], 'I have prepared a present for Teacher Wang.', 'Saya menyiapkan sebuah hadiah untuk Guru Wang.'),
          distractors: ['被', '吗'],
        },
        {
          kind: K.Build,
          sentence: say(['大家', '为', '晚会', '准备', '了', '很', '多', '节目', '。'], 'Everyone prepared lots of acts for the party.', 'Semua orang menyiapkan banyak pertunjukan untuk pesta.'),
          distractors: ['把', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '为', '王', '老师', '准备', '了', '什么', '礼物', '？'], 'What present have you got ready for Teacher Wang?', 'Hadiah apa yang kamu siapkan untuk Guru Wang?'),
          options: [
            say(['新年', '快乐', '！'], 'Happy New Year!', 'Selamat Tahun Baru!'),
            say(['欢迎', '新', '同学', '！'], 'Welcome, new classmates!', 'Selamat datang, teman-teman baru!'),
            say(['我', '为', '老师', '准备', '了', '一些', '中国', '茶', '。'], 'I got some Chinese tea ready for the teacher.', 'Saya menyiapkan teh Tiongkok untuk guru.'),
          ],
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '给', '家人', '打电话', '了', '吗', '？'], 'Have you called your family?', 'Kamu sudah menelepon keluargamu?'),
          options: [
            say(['打', '了', '，', '我', '跟', '他们', '说', '新年', '快乐', '。'], 'Yes, I wished them a happy New Year.', 'Sudah, saya mengucapkan selamat Tahun Baru kepada mereka.'),
            say(['我们', '准备', '跳舞', '。'], "We're going to dance.", 'Kami akan menari.'),
            say(['北京', '人', '很', '热情', '。'], 'People in Beijing are very warm.', 'Orang Beijing sangat ramah.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '礼物', options: ['lǐwù', 'lìwù', 'lǐwú'] },
        { kind: K.Speak, sentence: say(['我', '为', '老师', '准备', '了', '一些', '中国', '茶', '。'], 'I got some Chinese tea ready for the teacher.', 'Saya menyiapkan teh Tiongkok untuk guru.') },
        { kind: K.Write, word: '礼物', char: '礼' },
        { kind: K.Match, words: ['礼物', '为', '晚会', '新年', '茶'] },
      ],
    },
    {
      id: 'hsk3-u21-l4',
      title: { en: 'Looking back: part 1', id: 'Menengok ke belakang: bagian 1' },
      teaches: [],
      exercises: [
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 187、197〕 越来越 / 越……越……', id: '〔三级 187、197〕 越来越 / 越……越……' },
            pattern: '越来越 + adjective；越 + A + 越 + B',
            rule: {
              en: '越来越 + adjective says something keeps getting more so: 越来越好 "better and better". 越 A 越 B says B grows as A does: 越唱越高兴 "the more they sing, the happier they get".',
              id: '越来越 + kata sifat menyatakan sesuatu makin lama makin …: 越来越好 "makin lama makin baik". 越 A 越 B menyatakan B bertambah seiring A: 越唱越高兴 "makin bernyanyi makin senang".',
            },
            examples: [
              say(['我', '的', '汉语', '越', '来', '越', '好', '了', '。'], 'My Chinese is getting better and better.', 'Bahasa Mandarin saya makin lama makin baik.'),
              say(['大家', '越', '唱', '越', '高兴', '。'], 'The more everyone sang, the happier they got.', 'Makin bernyanyi, semua orang makin senang.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '的', '汉语', '越', '来', '越', '好', '了', '。'], 'My Chinese is getting better and better.', 'Bahasa Mandarin saya makin lama makin baik.'),
          distractors: ['很', '吗'],
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 236、235〕 虽然……可是…… / 不但……而且……', id: '〔三级 236、235〕 虽然……可是…… / 不但……而且……' },
            pattern: '虽然 A，可是 B；不但 A，而且 B',
            rule: {
              en: '虽然 A，可是 B: "although A, B". 不但 A，而且 B: "not only A but also B". Each pair links two halves of one sentence with a comma.',
              id: '虽然 A，可是 B: "meskipun A, B". 不但 A，而且 B: "tidak hanya A, tetapi juga B". Setiap pasangan menghubungkan dua bagian kalimat dengan koma.',
            },
            examples: [
              say(['虽然', '北京', '很', '冷', '，', '可是', '我', '很', '喜欢', '这里', '。'], 'Although Beijing is cold, I really like it here.', 'Meskipun Beijing dingin, saya sangat suka di sini.'),
              say(['李明', '不但', '会', '唱', '歌', '，', '而且', '会', '跳舞', '。'], 'Li Ming can not only sing but also dance.', 'Li Ming tidak hanya bisa bernyanyi, tetapi juga bisa menari.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['虽然', '北京', '很', '冷', '，', '可是', '我', '很', '喜欢', '这里', '。'], 'Although Beijing is cold, I really like it here.', 'Meskipun Beijing dingin, saya sangat suka di sini.'),
          distractors: ['所以', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '觉得', '北京', '的', '冬天', '怎么样', '？'], 'What do you think of winter in Beijing?', 'Bagaimana menurutmu musim dingin di Beijing?'),
          options: [
            say(['虽然', '很', '冷', '，', '可是', '很', '漂亮', '。'], "It's cold, but it's beautiful.", 'Dingin, tetapi indah.'),
            say(['我', '把', '礼物', '放', '在', '桌子', '上', '了', '。'], 'I put the present on the table.', 'Saya menaruh hadiahnya di atas meja.'),
            say(['只要', '多', '练', '，', '就', '能', '学', '好', '。'], 'As long as you practise a lot, you can learn it well.', 'Asalkan banyak berlatih, pasti bisa menguasainya.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '把', '礼物', '放', '在', '桌子', '上', '了', '。'], 'I put the present on the table.', 'Saya menaruh hadiahnya di atas meja.'),
          distractors: ['被', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['怎么', '才', '能', '学', '好', '汉语', '？'], 'How can you get good at Chinese?', 'Bagaimana caranya supaya bisa menguasai bahasa Mandarin?'),
          options: [
            say(['我', '把', '礼物', '放', '在', '桌子', '上', '了', '。'], 'I put the present on the table.', 'Saya menaruh hadiahnya di atas meja.'),
            say(['只要', '多', '练', '，', '就', '能', '学', '好', '。'], 'As long as you practise a lot, you can learn it well.', 'Asalkan banyak berlatih, pasti bisa menguasainya.'),
            say(['大家', '都', '笑', '起来', '了', '。'], 'Everyone burst out laughing.', 'Semua orang tertawa.'),
          ],
          answer: 1,
        },
        { kind: K.Speak, sentence: say(['我', '的', '汉语', '越', '来', '越', '好', '了', '。'], 'My Chinese is getting better and better.', 'Bahasa Mandarin saya makin lama makin baik.') },
        { kind: K.Write, word: '越', char: '越' },
        { kind: K.Match, words: ['越', '虽然', '可是', '不但', '而且'] },
      ],
    },
    {
      id: 'hsk3-u21-l5',
      title: { en: 'Looking back: part 2', id: 'Menengok ke belakang: bagian 2' },
      teaches: [],
      exercises: [
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 218、192〕 被 / 除了……还……', id: '〔三级 218、192〕 被 / 除了……还……' },
            pattern: 'A + 被 + B + verb + …；除了 A，还 B',
            rule: {
              en: '被 puts the thing that something happened to first: 蛋糕被李明吃了 "the cake was eaten by Li Ming". 除了 A，还 B means "besides A, also B".',
              id: '被 menaruh benda yang dikenai tindakan di depan: 蛋糕被李明吃了 "kuenya dimakan Li Ming". 除了 A，还 B berarti "selain A, juga B".',
            },
            examples: [
              say(['我', '的', '蛋糕', '被', '李明', '吃', '了', '。'], 'My cake was eaten by Li Ming.', 'Kue saya dimakan Li Ming.'),
              say(['除了', '唱', '歌', '，', '我们', '还', '表演', '了', '节目', '。'], 'Besides singing, we also put on an act.', 'Selain bernyanyi, kami juga menampilkan pertunjukan.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['除了', '唱', '歌', '，', '我们', '还', '表演', '了', '节目', '。'], 'Besides singing, we also put on an act.', 'Selain bernyanyi, kami juga menampilkan pertunjukan.'),
          distractors: ['被', '吗'],
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 234、209〕 一边……一边…… / 听得懂', id: '〔三级 234、209〕 一边……一边…… / 听得懂' },
            pattern: '一边 A，一边 B；verb + 得 / 不 + result',
            rule: {
              en: '一边 A，一边 B: doing A and B at the same time. Verb + 得 + result says you can manage it, verb + 不 + result that you can\'t: 听得懂 "can understand (by listening)", 听不懂 "can\'t understand".',
              id: '一边 A，一边 B: melakukan A dan B bersamaan. Kata kerja + 得 + hasil menyatakan bisa, kata kerja + 不 + hasil menyatakan tidak bisa: 听得懂 "bisa mengerti (saat mendengar)", 听不懂 "tidak bisa mengerti".',
            },
            examples: [
              say(['大家', '一边', '吃', '饭', '，', '一边', '看', '节目', '。'], 'Everyone eats while watching the show.', 'Semua orang makan sambil menonton pertunjukan.'),
              say(['现在', '我', '听', '得', '懂', '中文', '新闻', '了', '。'], 'Now I can understand the news in Chinese.', 'Sekarang saya bisa mengerti berita berbahasa Mandarin.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['大家', '一边', '吃', '饭', '，', '一边', '看', '节目', '。'], 'Everyone eats while watching the show.', 'Semua orang makan sambil menonton pertunjukan.'),
          distractors: ['被', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '听', '得', '懂', '中文', '新闻', '吗', '？'], 'Can you understand the news in Chinese?', 'Kamu bisa mengerti berita berbahasa Mandarin?'),
          options: [
            say(['我', '的', '蛋糕', '被', '李明', '吃', '了', '。'], 'My cake was eaten by Li Ming.', 'Kue saya dimakan Li Ming.'),
            say(['大家', '一边', '吃', '饭', '，', '一边', '看', '节目', '。'], 'Everyone eats while watching the show.', 'Semua orang makan sambil menonton pertunjukan.'),
            say(['现在', '我', '听', '得', '懂', '了', '。'], 'Now I can.', 'Sekarang saya bisa mengerti.'),
          ],
          answer: 2,
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 208、193〕 verb + 下去 / 从……起', id: '〔三级 208、193〕 kata kerja + 下去 / 从……起' },
            pattern: 'verb + 下去；从 + time + 起',
            rule: {
              en: '下去 after a verb means "keep on doing it": 学下去 "keep on studying". 从 + time + 起 means "starting from": 从明天起 "from tomorrow on".',
              id: '下去 setelah kata kerja berarti "terus melakukannya": 学下去 "terus belajar". 从 + waktu + 起 berarti "mulai dari": 从明天起 "mulai besok".',
            },
            examples: [
              say(['我', '要', '把', '汉语', '学', '下去', '。'], 'I am going to keep on learning Chinese.', 'Saya akan terus belajar bahasa Mandarin.'),
              say(['从', '明天', '起', '，', '我', '要', '每', '天', '看', '中文', '新闻', '。'], 'From tomorrow on, I will read the news in Chinese every day.', 'Mulai besok, saya akan membaca berita berbahasa Mandarin setiap hari.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['从', '明天', '起', '，', '我', '要', '每', '天', '看', '中文', '新闻', '。'], 'From tomorrow on, I will read the news in Chinese every day.', 'Mulai besok, saya akan membaca berita berbahasa Mandarin setiap hari.'),
          distractors: ['在', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['明年', '你', '还', '学', '汉语', '吗', '？'], 'Will you still be learning Chinese next year?', 'Tahun depan kamu masih belajar bahasa Mandarin?'),
          options: [
            say(['学', '，', '我', '要', '学', '下去', '。'], "Yes, I'm going to keep at it.", 'Masih, saya akan terus belajar.'),
            say(['除了', '唱', '歌', '，', '我们', '还', '表演', '了', '节目', '。'], 'Besides singing, we also put on an act.', 'Selain bernyanyi, kami juga menampilkan pertunjukan.'),
            say(['我', '的', '蛋糕', '被', '李明', '吃', '了', '。'], 'My cake was eaten by Li Ming.', 'Kue saya dimakan Li Ming.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['大家', '一边', '吃', '饭', '，', '一边', '看', '节目', '。'], 'Everyone eats while watching the show.', 'Semua orang makan sambil menonton pertunjukan.') },
        { kind: K.Write, word: '被', char: '被' },
        { kind: K.Match, words: ['被', '除了', '一边', '下去', '把'] },
      ],
    },
    HSK3_U21_TEXT,
    {
      id: 'hsk3-u21-review',
      title: { en: 'Review: New Year party', id: 'Ulasan: pesta Tahun Baru' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '礼物', options: ['礼物', '故事', '节目'] },
        { kind: K.Listen, word: '表演', options: ['表演', '晚会', '欢迎'] },
        { kind: K.ChooseMeaning, word: '热情', options: ['热情', '欢迎', '新年'] },
        {
          kind: K.Build,
          sentence: say(['欢迎', '大家', '来', '参加', '新年', '晚会', '！'], 'Welcome, everyone, to the New Year party!', 'Selamat datang di pesta Tahun Baru, semuanya!'),
          distractors: ['被', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['晚会', '上', '你', '表演', '了', '什么', '？'], 'What did you perform at the party?', 'Kamu menampilkan apa di pesta?'),
          options: [
            say(['我', '讲', '了', '一', '个', '中国', '故事', '。'], 'I told a Chinese story.', 'Saya menceritakan sebuah cerita Tiongkok.'),
            say(['我', '给', '家人', '打电话', '了', '。'], 'I called my family.', 'Saya menelepon keluarga saya.'),
            say(['北京', '人', '很', '热情', '。'], 'People in Beijing are very warm.', 'Orang Beijing sangat ramah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这', '是', '谁', '为', '你', '准备', '的', '礼物', '？'], 'Who got this present ready for you?', 'Siapa yang menyiapkan hadiah ini untukmu?'),
          options: [
            say(['是', '李明', '为', '我', '准备', '的', '。'], 'Li Ming got it ready for me.', 'Li Ming yang menyiapkannya untuk saya.'),
            say(['我', '要', '学', '下去', '。'], "I'm going to keep at it.", 'Saya akan terus belajar.'),
            say(['新年', '快乐', '！'], 'Happy New Year!', 'Selamat Tahun Baru!'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '故事', options: ['gùshi', 'gūshi', 'gùshí'] },
        { kind: K.Speak, sentence: say(['欢迎', '大家', '来', '参加', '新年', '晚会', '！'], 'Welcome, everyone, to the New Year party!', 'Selamat datang di pesta Tahun Baru, semuanya!') },
        { kind: K.Write, word: '节目', char: '节' },
        { kind: K.Match, words: ['故事', '讲', '表演', '节目', '礼物'] },
      ],
    },
  ],
};
