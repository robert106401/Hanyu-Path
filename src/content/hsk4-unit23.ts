import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** U23_TEXT is the short text of the unit's reading & writing lesson. */
const U23_TEXT: Passage = {
  title: { en: 'The Chinese contest', id: 'Lomba bahasa Mandarin' },
  lines: [
    { sentence: say(['上', '个', '月', '，', '学校', '举办', '了', '一', '个', '中文', '比赛', '。'], 'Last month the school held a Chinese contest.', 'Bulan lalu sekolah mengadakan lomba bahasa Mandarin.') },
    { sentence: say(['每', '个', '班', '可以', '报名', '参加', '，', '每', '个', '队', '有', '三', '个', '人', '。'], 'Every class could sign up, with three people in each team.', 'Setiap kelas boleh mendaftar, dan setiap tim terdiri dari tiga orang.') },
    { sentence: say(['同学', '们', '都', '选', '丽娜', '做', '队长', '，', '因为', '她', '的', '中文', '很', '优秀', '。'], 'The classmates all chose Rina as captain because her Chinese was excellent.', 'Teman-teman sekelas memilih Rina jadi kapten karena bahasa Mandarinnya sangat bagus.') },
    { sentence: say(['丽娜', '有点儿', '紧张', '，', '可是', '她', '还是', '同意', '了', '。'], 'Rina was a bit nervous, but she still said yes.', 'Rina agak gugup, tapi tetap menyanggupi.') },
    { sentence: say(['比赛', '以前', '，', '她们', '每', '天', '下课', '以后', '一起', '练习', '。'], 'Before the contest, they practised together every day after class.', 'Sebelum lomba, mereka berlatih bersama setiap hari sepulang kelas.') },
    { sentence: say(['不管', '多', '累', '，', '她们', '都', '没有', '停', '下来', '。'], 'No matter how tired they were, they never stopped.', 'Selelah apa pun, mereka tidak berhenti.') },
    { sentence: say(['比赛', '那', '天', '，', '来', '参加', '的', '人数', '比', '她们', '想', '的', '多', '很', '多', '。'], 'On contest day, many more people took part than they had expected.', 'Pada hari lomba, pesertanya jauh lebih banyak dari dugaan mereka.') },
    { sentence: say(['丽娜', '的', '队', '表现', '得', '很', '好', '，', '进入', '了', '最后', '一', '场', '比赛', '。'], 'Rina\'s team did very well and got into the final round.', 'Tim Rina tampil sangat baik dan masuk babak terakhir.') },
    { sentence: say(['最后', '，', '她们', '获得', '了', '第', '二', '名', '。'], 'In the end they won second place.', 'Akhirnya mereka meraih juara dua.') },
    { sentence: say(['虽然', '没有', '得到', '第', '一', '名', '，', '但是', '丽娜', '觉得', '这', '次', '活动', '让', '她们', '成为', '了', '更', '好', '的', '朋友', '。'], 'Though they didn\'t win first place, Rina felt the event had made them better friends.', 'Meski tidak juara satu, Rina merasa kegiatan ini membuat mereka makin akrab.') },
  ],
};

/** U23_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U23_TALK: Passage = {
  title: { en: 'Signing up', id: 'Mendaftar' },
  lines: [
    { speaker: Character.Liu, sentence: say(['丽娜', '，', '学校', '要', '举办', '中文', '比赛', '，', '你们', '班', '报名', '了', '吗', '？'], 'Rina, the school is holding a Chinese contest. Has your class signed up?', 'Rina, sekolah akan mengadakan lomba bahasa Mandarin. Kelasmu sudah mendaftar?') },
    { speaker: Character.Rina, sentence: say(['报名', '了', '，', '刘', '老师', '。', '同学', '们', '选', '我', '做', '队长', '。'], 'Yes, Teacher Liu. The class chose me as captain.', 'Sudah, Pak Liu. Teman-teman memilihku jadi kapten.') },
    { speaker: Character.Liu, sentence: say(['太', '好', '了', '！', '你们', '准备', '得', '怎么样', '了', '？'], 'Great! How are your preparations going?', 'Bagus! Bagaimana persiapan kalian?') },
    { speaker: Character.Rina, sentence: say(['我们', '每', '天', '练习', '一', '个', '小时', '，', '可是', '我', '还是', '有点儿', '担心', '。'], 'We practise an hour every day, but I\'m still a bit worried.', 'Kami berlatih satu jam setiap hari, tapi aku masih agak khawatir.') },
    { speaker: Character.Liu, sentence: say(['别', '担心', '，', '不管', '结果', '怎么样', '，', '参加', '就', '很', '好', '。'], 'Don\'t worry. Whatever the result, taking part is great.', 'Jangan khawatir. Apa pun hasilnya, ikut saja sudah bagus.') },
    { speaker: Character.Rina, sentence: say(['谢谢', '老师', '，', '我们', '一定', '努力', '。'], 'Thank you, Teacher. We\'ll do our best.', 'Terima kasih, Pak. Kami pasti berusaha.') },
  ],
};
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
  goal: {
    en: 'I can talk about signing up for a contest, practising as a team and how it went.',
    id: 'Saya bisa bercerita tentang mendaftar lomba, berlatih bersama tim, dan hasilnya.',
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
          speaker: Character.Liu,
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
      id: 'hsk4-u23-text',
      title: { en: 'Reading & writing: our team captain', id: 'Membaca & menulis: kapten tim kami' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U23_TEXT },
        { kind: K.ReadPassage, passage: U23_TEXT, question: { prompt: say(['同学', '们', '为什么', '选', '丽娜', '做', '队长', '？'], 'Why did the classmates choose Rina as captain?', 'Kenapa teman-teman memilih Rina jadi kapten?'), options: [say(['她', '来', '中国', '的', '时间', '最', '长'], 'She had been in China longest', 'Dia paling lama di Tiongkok'),
          say(['她', '的', '中文', '很', '优秀'], 'Her Chinese was excellent', 'Bahasa Mandarinnya sangat bagus'),
          say(['她', '是', '老师', '的', '朋友'], 'She was the teacher\'s friend', 'Dia teman guru'),
          say(['她', '自己', '想', '做', '队长'], 'She wanted to be captain', 'Dia sendiri ingin jadi kapten')], answer: 1 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U23_TEXT, question: { prompt: say(['比赛', '以前', '，', '她们', '怎么', '练习', '？'], 'How did they practise before the contest?', 'Bagaimana mereka berlatih sebelum lomba?'), options: [say(['每', '个', '星期', '练习', '一', '次'], 'Once a week', 'Seminggu sekali'),
          say(['自己', '在', '家', '练习'], 'Each at home', 'Sendiri-sendiri di rumah'),
          say(['每', '天', '下课', '以后', '一起', '练习'], 'Together every day after class', 'Bersama setiap hari sepulang kelas'),
          say(['请', '老师', '上课', '的', '时候', '练习'], 'During class with the teacher', 'Di kelas bersama guru')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U23_TEXT, question: { prompt: say(['丽娜', '的', '队', '最后', '怎么样', '？'], 'How did Rina\'s team do in the end?', 'Bagaimana hasil tim Rina akhirnya?'), options: [say(['获得', '了', '第', '一', '名'], 'Won first place', 'Juara satu'),
          say(['没有', '进入', '最后', '一', '场', '比赛'], 'Didn\'t reach the final round', 'Tidak masuk babak terakhir'),
          say(['没有', '参加', '比赛'], 'Didn\'t take part', 'Tidak ikut lomba'),
          say(['获得', '了', '第', '二', '名'], 'Won second place', 'Juara dua')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U23_TALK, question: { prompt: say(['丽娜', '的', '班', '报名', '了', '吗', '？'], 'Has Rina\'s class signed up?', 'Apakah kelas Rina sudah mendaftar?'), options: [say(['报名', '了', '，', '丽娜', '做', '队长'], 'Yes, with Rina as captain', 'Sudah, Rina jadi kapten'),
          say(['还', '没有', '报名'], 'Not yet', 'Belum'),
          say(['刘', '老师', '不', '让', '报名'], 'Teacher Liu won\'t let them', 'Pak Liu tidak mengizinkan'),
          say(['同学', '们', '不', '想', '参加'], 'The class doesn\'t want to', 'Teman-teman tidak mau ikut')], answer: 0 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U23_TALK, question: { prompt: say(['刘', '老师', '对', '丽娜', '说', '了', '什么', '？'], 'What did Teacher Liu tell Rina?', 'Apa kata Pak Liu kepada Rina?'), options: [say(['一定', '要', '得_get', '第', '一', '名'], 'You must win first place', 'Harus juara satu'),
          say(['每', '天', '要', '练习', '三', '个', '小时'], 'Practise three hours a day', 'Berlatih tiga jam sehari'),
          say(['不管', '结果', '怎么样', '，', '参加', '就', '很', '好'], 'Whatever the result, taking part is great', 'Apa pun hasilnya, ikut saja sudah bagus'),
          say(['她', '不', '应该', '做', '队长'], 'She shouldn\'t be captain', 'Dia tidak seharusnya jadi kapten')], answer: 2 }, part: { index: 2, of: 2 } },
        { kind: K.Order, items: [say(['学校', '举办', '了', '一', '个', '中文', '比赛', '。'], 'The school held a Chinese contest.', 'Sekolah mengadakan lomba bahasa Mandarin.'),
          say(['同学', '们', '选', '丽娜', '做', '队长', '。'], 'The classmates chose Rina as captain.', 'Teman-teman memilih Rina jadi kapten.'),
          say(['她们', '每', '天', '下课', '以后', '一起', '练习', '。'], 'They practised together every day after class.', 'Mereka berlatih bersama setiap hari sepulang kelas.'),
          say(['她们', '进入', '了', '最后', '一', '场', '比赛', '。'], 'They got into the final round.', 'Mereka masuk babak terakhir.'),
          say(['最后', '她们', '获得', '了', '第', '二', '名', '。'], 'In the end they won second place.', 'Akhirnya mereka juara dua.')], hint: { en: 'Put the contest story in order.', id: 'Urutkan cerita lomba ini.' } },
        { kind: K.Compose, word: '不管', model: say(['不管', '天气', '怎么样', '，', '我', '每', '天', '都', '去', '跑步', '。'], 'Whatever the weather, I go running every day.', 'Bagaimanapun cuacanya, aku lari setiap hari.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write about a contest or activity you took part in: how did you prepare, how did you do, and what did you learn? Write at least 80 characters.', id: 'Tulis tentang lomba atau kegiatan yang pernah kamu ikuti: bagaimana persiapanmu, bagaimana hasilnya, dan apa yang kamu pelajari? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['报名', '表现', '获得'], checklist: [{ en: 'I said what the activity was and how I signed up.', id: 'Aku menyebutkan kegiatannya dan cara mendaftar.' }, { en: 'I said how I prepared.', id: 'Aku menyebutkan persiapanku.' }, { en: 'I said the result and how I felt.', id: 'Aku menyebutkan hasilnya dan perasaanku.' }], model: [say(['去年', '，', '我们', '学校', '举行', '了', '一', '个', '唱', '歌', '比赛', '，', '我', '报名', '参加', '了', '。'], 'Last year our school held a singing contest, and I signed up.', 'Tahun lalu sekolah kami mengadakan lomba menyanyi, dan aku mendaftar.'),
          say(['比赛', '以前', '，', '我', '每', '天', '晚上', '都', '练习', '一', '个', '小时', '。'], 'Before the contest I practised an hour every evening.', 'Sebelum lomba, aku berlatih satu jam setiap malam.'),
          say(['比赛', '那', '天', '，', '我', '非常', '紧张', '，', '可是', '我', '的', '表现', '还', '不错', '。'], 'On the day I was very nervous, but I did quite well.', 'Pada hari lomba aku sangat gugup, tapi penampilanku cukup baik.'),
          say(['最后', '我', '获得', '了', '第', '三', '名', '。'], 'In the end I won third place.', 'Akhirnya aku juara tiga.'),
          say(['虽然', '没有', '得到', '第', '一', '名', '，', '但是', '我', '很', '高兴', '。'], 'I didn\'t win first place, but I was very happy.', 'Meski tidak juara satu, aku sangat senang.'),
          say(['这', '次', '比赛', '让', '我', '知道', '，', '只要', '努力', '，', '就', '会', '有', '进', '步', '。'], 'This contest taught me that if you work hard, you\'ll improve.', 'Lomba ini mengajariku bahwa asal berusaha, pasti ada kemajuan.')] },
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
          speaker: Character.Liu,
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
