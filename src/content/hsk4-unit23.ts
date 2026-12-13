import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT23 teaches a school Chinese contest with 2025 level 1–3 words,
 * level-4 words planned for units 1–22 and this unit's level-4 words.
 * Grammar: 〔四级 305〕主语+选/收+宾语1+做/当/为+宾语2, 〔四级 328〕不管……，都/也…….
 * Story (fixed fact for later units): the class chooses Rina as their team captain
 * for the school Chinese contest; she reaches the last round and wins second place.
 * All text is original.
 */
export const HSK4_UNIT23: Unit = {
  id: 'hsk4-u23',
  level: 4,
  title: { en: 'A Chinese contest', id: 'Lomba bahasa Mandarin' },
  scene: {
    en: 'The class picks Rina for the school Chinese contest, and she wins second place',
    id: 'Teman sekelas memilih Rina untuk lomba bahasa Mandarin sekolah, dan dia meraih juara dua',
  },
  emblem: '比赛',
  lessons: [
    {
      id: 'hsk4-u23-l1',
      title: { en: 'Signing up for the contest', id: 'Mendaftar lomba' },
      teaches: ['举办', '举行', '活动', '报名', '期'],
      exercises: [
        {
          kind: K.NewWord,
          word: '举办',
          example: say(['学校', '要', '举办', '中文', '比赛', '。'], 'The school is going to hold a Chinese contest.', 'Sekolah akan menyelenggarakan lomba bahasa Mandarin.'),
        },
        {
          kind: K.NewWord,
          word: '举行',
          example: say(['比赛', '下', '个', '月', '举行', '。'], 'The contest takes place next month.', 'Lombanya diadakan bulan depan.'),
        },
        { kind: K.ChooseMeaning, word: '举办', options: ['举办', '报名', '参加'] },
        {
          kind: K.NewWord,
          word: '活动',
          example: say(['学校', '的', '活动', '很', '多', '。'], 'The school has lots of activities.', 'Kegiatan di sekolah banyak.'),
        },
        {
          kind: K.NewWord,
          word: '报名',
          example: say(['你', '想', '报名', '参加', '比赛', '吗', '？'], 'Do you want to sign up for the contest?', 'Kamu mau mendaftar ikut lomba?'),
        },
        { kind: K.Listen, word: '报名', options: ['报名', '表格', '名字'] },
        {
          kind: K.NewWord,
          word: '期',
          example: say(['这', '期', '中文', '班', '有', '二', '十', '个', '学生', '。'], 'This session of the Chinese class has twenty students.', 'Kelas Mandarin angkatan ini ada dua puluh murid.'),
        },
        {
          kind: K.Build,
          sentence: say(['学校', '下', '个', '月', '举办', '中文', '比赛', '。'], 'The school is holding a Chinese contest next month.', 'Bulan depan sekolah menyelenggarakan lomba bahasa Mandarin.'),
          distractors: ['报名', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['中文', '比赛', '什么', '时候', '举行', '？'], 'When does the Chinese contest take place?', 'Kapan lomba bahasa Mandarin diadakan?'),
          options: [
            say(['我', '不', '喜欢', '下', '雨', '。'], 'I don’t like rain.', 'Saya tidak suka hujan.'),
            say(['下', '个', '月', '举行', '，', '现在', '可以', '报名', '了', '。'], 'Next month, and you can sign up now.', 'Bulan depan, sekarang sudah bisa mendaftar.'),
            say(['她', '是', '我', '妹妹', '。'], 'She is my younger sister.', 'Dia adik perempuan saya.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '活动', options: ['huódòng', 'huòdòng', 'huódōng'] },
        {
          kind: K.Speak,
          sentence: say(['你', '想', '报名', '参加', '比赛', '吗', '？'], 'Do you want to sign up for the contest?', 'Kamu mau mendaftar ikut lomba?'),
        },
        { kind: K.Write, word: '报名', char: '报' },
        { kind: K.Match, words: ['举办', '举行', '活动', '报名', '期'] },
      ],
    },
    {
      id: 'hsk4-u23-l2',
      title: { en: 'Choosing a captain', id: 'Memilih kapten' },
      teaches: ['举', '优秀', '多数', '少数', '为_wei2'],
      exercises: [
        {
          kind: K.NewWord,
          word: '举',
          example: say(['同意', '的', '同学', '请', '举', '手', '。'], 'Those who agree, please raise your hand.', 'Yang setuju, silakan angkat tangan.'),
        },
        {
          kind: K.NewWord,
          word: '优秀',
          example: say(['丽娜', '是', '一', '个', '优秀', '的', '学生', '。'], 'Rina is an outstanding student.', 'Rina murid yang unggul.'),
        },
        { kind: K.ChooseMeaning, word: '优秀', options: ['优秀', '认真', '有名'] },
        {
          kind: K.NewWord,
          word: '多数',
          example: say(['多数', '同学', '都', '举', '手', '了', '。'], 'Most of the class raised their hands.', 'Sebagian besar teman sekelas mengangkat tangan.'),
        },
        {
          kind: K.NewWord,
          word: '少数',
          example: say(['只有', '少数', '同学', '没有', '举', '手', '。'], 'Only a few classmates did not raise their hands.', 'Hanya sebagian kecil teman yang tidak mengangkat tangan.'),
        },
        { kind: K.Listen, word: '少数', options: ['少数', '多数', '手'] },
        {
          kind: K.NewWord,
          word: '为_wei2',
          example: say(['大家', '选', '丽娜', '为', '我们', '队', '的', '队长', '。'], 'Everyone chose Rina as our team captain.', 'Semua memilih Rina sebagai kapten tim kami.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 305〕 选 / 收 + person + 做 / 为 + role', id: '〔四级 305〕 选 / 收 + orang + 做 / 为 + peran' },
            pattern: 'subject + 选 / 收 + person + 做 / 为 + role',
            rule: {
              en: 'This pattern says that someone is chosen or taken on for a role. 选 = choose, 收 = accept (as a student). 做 is the everyday word; 为 (wéi) is more formal: 同学们选她做队长 "the class chose her as captain".',
              id: 'Pola ini menyatakan seseorang dipilih atau diterima untuk suatu peran. 选 = memilih, 收 = menerima (sebagai murid). 做 lebih sehari-hari; 为 (wéi) lebih resmi: 同学们选她做队长 "teman sekelas memilihnya jadi kapten".',
            },
            examples: [
              say(['同学', '们', '选', '丽娜', '做', '队长', '。'], 'The class chose Rina as captain.', 'Teman sekelas memilih Rina jadi kapten.'),
              say(['那', '位', '老师', '收', '李明', '为', '学生', '。'], 'That teacher accepted Li Ming as a student.', 'Guru itu menerima Li Ming sebagai murid.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['同学', '们', '选', '丽娜', '做', '队长', '。'], 'The class chose Rina as captain.', 'Teman sekelas memilih Rina jadi kapten.'),
          distractors: ['少数', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['大家', '为什么', '选', '我', '做', '队长', '？'], 'Why did everyone choose me as captain?', 'Kenapa semua memilih saya jadi kapten?'),
          options: [
            say(['因为', '你', '的', '中文', '很', '优秀', '。'], 'Because your Chinese is excellent.', 'Karena bahasa Mandarinmu sangat bagus.'),
            say(['因为', '今天', '是', '星期', '天', '。'], 'Because today is Sunday.', 'Karena hari ini hari Minggu.'),
            say(['因为', '我', '想', '喝', '水', '。'], 'Because I want some water.', 'Karena saya mau minum air.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '优秀', options: ['yōuxiù', 'yóuxiù', 'yōuxiū'] },
        {
          kind: K.Speak,
          sentence: say(['同学', '们', '选', '丽娜', '做', '队长', '。'], 'The class chose Rina as captain.', 'Teman sekelas memilih Rina jadi kapten.'),
        },
        { kind: K.Write, word: '优秀', char: '优' },
        { kind: K.Match, words: ['举', '优秀', '多数', '少数', '为_wei2'] },
      ],
    },
    {
      id: 'hsk4-u23-l3',
      title: { en: 'Practising as a team', id: 'Berlatih bersama tim' },
      teaches: ['加入', '人数', '全部', '所有', '丰富'],
      exercises: [
        {
          kind: K.NewWord,
          word: '加入',
          example: say(['李明', '也', '想', '加入', '我们', '。'], 'Li Ming wants to join us too.', 'Li Ming juga mau bergabung dengan kami.'),
        },
        {
          kind: K.NewWord,
          word: '人数',
          example: say(['参加', '比赛', '的', '人数', '是', '三', '十', '。'], 'Thirty people are taking part in the contest.', 'Jumlah peserta lomba tiga puluh orang.'),
        },
        { kind: K.ChooseMeaning, word: '加入', options: ['加入', '进去', '出来'] },
        {
          kind: K.NewWord,
          word: '全部',
          example: say(['这些', '句子', '我', '全部', '记', '住', '了', '。'], 'I have memorised all of these sentences.', 'Kalimat-kalimat ini sudah saya hafal semuanya.'),
        },
        {
          kind: K.NewWord,
          word: '所有',
          example: say(['所有', '的', '队员', '每', '天', '都', '练习', '。'], 'All the team members practise every day.', 'Semua anggota tim berlatih setiap hari.'),
        },
        { kind: K.ChooseHanzi, word: '所有', options: ['所有', '全部', '人数'] },
        {
          kind: K.NewWord,
          word: '丰富',
          example: say(['比赛', '的', '活动', '很', '丰富', '，', '有', '唱', '歌', '，', '也', '有', '讲', '故事', '。'], 'The contest has lots of different events: singing and storytelling.', 'Acara lombanya beragam: ada menyanyi, juga bercerita.'),
        },
        {
          kind: K.Build,
          sentence: say(['所有', '的', '队员', '每', '天', '都', '练习', '。'], 'All the team members practise every day.', 'Semua anggota tim berlatih setiap hari.'),
          distractors: ['加入', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我', '可以', '加入', '你们', '吗', '？'], 'Can I join you?', 'Boleh saya bergabung dengan kalian?'),
          options: [
            say(['我', '在', '吃', '饭', '。'], 'I am eating.', 'Saya sedang makan.'),
            say(['这', '是', '我', '的', '书', '。'], 'This is my book.', 'Ini buku saya.'),
            say(['当然', '可以', '！', '欢迎', '你', '加入', '。'], 'Of course! Welcome aboard.', 'Tentu boleh! Selamat bergabung.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '丰富', options: ['fēngfù', 'féngfù', 'fēngfū'] },
        {
          kind: K.Speak,
          sentence: say(['李明', '也', '想', '加入', '我们', '。'], 'Li Ming wants to join us too.', 'Li Ming juga mau bergabung dengan kami.'),
        },
        { kind: K.Write, word: '全部', char: '部' },
        { kind: K.Match, words: ['加入', '人数', '全部', '所有', '丰富'] },
      ],
    },
    {
      id: 'hsk4-u23-l4',
      title: { en: 'Contest day', id: 'Hari lomba' },
      teaches: ['入', '进入', '表现', '不管', '得意'],
      exercises: [
        {
          kind: K.NewWord,
          word: '入',
          example: say(['比赛', '九', '点', '开始', '，', '八', '点', '半', '可以', '入', '场', '。'], 'The contest starts at nine; you can go in at half past eight.', 'Lomba mulai jam sembilan; jam setengah sembilan sudah boleh masuk.'),
        },
        {
          kind: K.NewWord,
          word: '进入',
          example: say(['丽娜', '进入', '了', '最后', '一', '场', '比赛', '。'], 'Rina got into the final round of the contest.', 'Rina masuk ke babak terakhir lomba.'),
        },
        { kind: K.Listen, word: '进入', options: ['进入', '加入', '今天'] },
        {
          kind: K.NewWord,
          word: '表现',
          example: say(['丽娜', '在', '比赛', '中', '表现', '得', '很', '好', '。'], 'Rina did very well in the contest.', 'Rina tampil sangat baik dalam lomba.'),
        },
        {
          kind: K.NewWord,
          word: '不管',
          example: say(['不管', '结果', '怎么样', '，', '我们', '都', '要', '认真', '准备', '。'], 'Whatever the result, we must prepare seriously.', 'Apa pun hasilnya, kita harus bersiap dengan serius.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 328〕 不管……，都 / 也…… "no matter …"', id: '〔四级 328〕 不管……，都 / 也…… "apa pun …"' },
            pattern: '不管 + question word / A还是B，subject + 都 / 也 + …',
            rule: {
              en: 'After 不管 comes something open: a question word (什么, 怎么样, 谁) or two choices with 还是. The second clause, with 都 or 也, says the result stays the same in every case.',
              id: 'Setelah 不管 ada sesuatu yang terbuka: kata tanya (什么, 怎么样, 谁) atau dua pilihan dengan 还是. Klausa kedua, dengan 都 atau 也, menyatakan hasilnya tetap sama apa pun keadaannya.',
            },
            examples: [
              say(['不管', '多', '忙', '，', '她', '每', '天', '都', '练习', '中文', '。'], 'However busy she is, she practises Chinese every day.', 'Sesibuk apa pun, dia berlatih bahasa Mandarin setiap hari.'),
              say(['不管', '你', '去', '还是', '不', '去', '，', '我', '也', '要', '去', '。'], 'Whether you go or not, I am going.', 'Kamu pergi atau tidak, saya tetap pergi.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '得意',
          example: say(['李明', '说', '对', '了', '，', '有点儿', '得意', '。'], 'Li Ming got it right and looked a bit pleased with himself.', 'Li Ming menjawab benar dan sedikit bangga diri.'),
        },
        { kind: K.ChooseMeaning, word: '得意', options: ['得意', '着急', '紧张'] },
        {
          kind: K.Build,
          sentence: say(['不管', '结果', '怎么样', '，', '我们', '都', '要', '认真', '准备', '。'], 'Whatever the result, we must prepare seriously.', 'Apa pun hasilnya, kita harus bersiap dengan serius.'),
          distractors: ['得意', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我', '很', '紧张', '，', '怕', '表现', '不', '好', '。'], 'I am really nervous; I am afraid I won’t do well.', 'Saya gugup sekali, takut tampil kurang baik.'),
          options: [
            say(['别', '怕', '，', '不管', '结果', '怎么样', '，', '我们', '都', '支持', '你', '。'], 'Don’t worry: whatever happens, we support you.', 'Jangan takut, apa pun hasilnya, kami mendukungmu.'),
            say(['我', '要', '去', '买', '水果', '。'], 'I am going to buy fruit.', 'Saya mau beli buah.'),
            say(['那', '是', '我', '的', '手机', '。'], 'That is my phone.', 'Itu ponsel saya.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '表现', options: ['biǎoxiàn', 'biāoxiàn', 'biǎoxián'] },
        {
          kind: K.Speak,
          sentence: say(['不管', '多', '忙', '，', '她', '每', '天', '都', '练习', '中文', '。'], 'However busy she is, she practises Chinese every day.', 'Sesibuk apa pun, dia berlatih bahasa Mandarin setiap hari.'),
        },
        { kind: K.Write, word: '入', char: '入' },
        { kind: K.Match, words: ['入', '进入', '表现', '不管', '得意'] },
      ],
    },
    {
      id: 'hsk4-u23-l5',
      title: { en: 'Second place!', id: 'Juara dua!' },
      teaches: ['获得', '取得', '成功', '成为'],
      exercises: [
        {
          kind: K.NewWord,
          word: '获得',
          example: say(['丽娜', '获得', '了', '第', '二', '名', '。'], 'Rina won second place.', 'Rina meraih juara dua.'),
        },
        {
          kind: K.NewWord,
          word: '取得',
          example: say(['她', '取得', '了', '很', '好', '的', '成绩', '。'], 'She got a very good result.', 'Dia meraih hasil yang sangat baik.'),
        },
        { kind: K.ChooseMeaning, word: '获得', options: ['获得', '得意', '加入'] },
        {
          kind: K.NewWord,
          word: '成功',
          example: say(['这', '次', '比赛', '举办', '得', '很', '成功', '。'], 'The contest was a great success.', 'Lomba kali ini terselenggara dengan sukses.'),
        },
        {
          kind: K.NewWord,
          word: '成为',
          example: say(['丽娜', '想', '成为', '一', '个', '优秀', '的', '老师', '。'], 'Rina wants to become an excellent teacher.', 'Rina ingin menjadi guru yang unggul.'),
        },
        { kind: K.Listen, word: '成为', options: ['成为', '成功', '城市'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '上', '个', '月', '，', '学校', '举办', '了', '中文', '比赛', '。', '报名', '的', '人数', '是', '三', '十', '。', '丽娜', '进入', '了', '最后', '一', '场', '，',
              '获得', '了', '第', '二', '名', '。', '丽娜', '取得', '了', '什么', '成绩', '？',
            ],
            'Last month the school held a Chinese contest. Thirty people signed up. Rina got into the final round and won second place. What result did Rina get?',
            'Bulan lalu sekolah menyelenggarakan lomba bahasa Mandarin. Yang mendaftar tiga puluh orang. Rina masuk babak terakhir dan meraih juara dua. Hasil apa yang diraih Rina?',
          ),
          options: [
            say(['第', '一', '名', '。'], 'First place.', 'Juara satu.'),
            say(['第', '三', '名', '。'], 'Third place.', 'Juara tiga.'),
            say(['第', '二', '名', '。'], 'Second place.', 'Juara dua.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['丽娜', '获得', '了', '第', '二', '名', '。'], 'Rina won second place.', 'Rina meraih juara dua.'),
          distractors: ['成为', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我', '获得', '了', '第', '二', '名', '！'], 'I won second place!', 'Saya meraih juara dua!'),
          options: [
            say(['我', '不', '认识', '他', '。'], 'I don’t know him.', 'Saya tidak kenal dia.'),
            say(['太', '好', '了', '！', '你', '成功', '了', '！'], 'Great! You did it!', 'Hebat! Kamu berhasil!'),
            say(['明天', '会', '下', '雨', '。'], 'It will rain tomorrow.', 'Besok akan hujan.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '成功', options: ['chénggōng', 'chéngōng', 'chènggōng'] },
        {
          kind: K.Speak,
          sentence: say(['太', '好', '了', '！', '你', '成功', '了', '！'], 'Great! You did it!', 'Hebat! Kamu berhasil!'),
        },
        { kind: K.Write, word: '成功', char: '功' },
        { kind: K.Match, words: ['获得', '取得', '成功', '成为', '优秀'] },
      ],
    },
    {
      id: 'hsk4-u23-l6',
      title: { en: 'Contest review', id: 'Ulasan lomba' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '举行', options: ['举行', '举办', '举'] },
        { kind: K.ChooseHanzi, word: '多数', options: ['多数', '少数', '人数'] },
        { kind: K.Listen, word: '丰富', options: ['丰富', '表现', '活动'] },
        {
          kind: K.Build,
          sentence: say(['大家', '选', '丽娜', '为', '我们', '队', '的', '队长', '。'], 'Everyone chose Rina as our team captain.', 'Semua memilih Rina sebagai kapten tim kami.'),
          distractors: ['入', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['比赛', '那', '天', '下', '大', '雨', '，', '你', '还', '去', '吗', '？'], 'If it pours on contest day, will you still go?', 'Kalau hari lomba hujan deras, kamu tetap pergi?'),
          options: [
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['不管', '下', '不', '下', '雨', '，', '我', '都', '去', '。'], 'Rain or no rain, I am going.', 'Hujan atau tidak, saya tetap pergi.'),
            say(['我', '喜欢', '看', '书', '。'], 'I like reading.', 'Saya suka membaca buku.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '学校', '的', '活动', '很', '丰富', '。', '这', '期', '中文', '班', '的', '所有', '学生', '都', '报名', '了', '比赛', '。', '多数', '学生', '选', '了', '讲', '故事', '，',
              '少数', '学生', '选', '了', '唱', '歌', '。', '多数', '学生', '选', '了', '什么', '？',
            ],
            'The school has many activities. Every student in this session of the Chinese class signed up for the contest. Most chose storytelling, and a few chose singing. What did most students choose?',
            'Kegiatan sekolah beragam. Semua murid kelas Mandarin angkatan ini mendaftar lomba. Sebagian besar memilih bercerita, sebagian kecil memilih menyanyi. Sebagian besar murid memilih apa?',
          ),
          options: [
            say(['讲', '故事', '。'], 'Storytelling.', 'Bercerita.'),
            say(['唱', '歌', '。'], 'Singing.', 'Menyanyi.'),
            say(['跳舞', '。'], 'Dancing.', 'Menari.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '得意', options: ['déyì', 'dèyì', 'déyī'] },
        {
          kind: K.Speak,
          sentence: say(['丽娜', '在', '比赛', '中', '表现', '得', '很', '好', '。'], 'Rina did very well in the contest.', 'Rina tampil sangat baik dalam lomba.'),
        },
        { kind: K.Write, word: '举办', char: '举' },
        { kind: K.Match, words: ['报名', '加入', '进入', '不管', '取得'] },
      ],
    },
  ],
};
