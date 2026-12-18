import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U3_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U3_TEXT: Passage = {
  title: { en: 'The midterm exam', id: 'Ujian tengah semester' },
  lines: [
    { sentence: say(['下', '个', '星期', '就', '要', '期中', '考试', '了', '，', '大家', '都', '很', '紧张', '。'], 'The midterm exams are next week, and everyone is nervous.', 'Minggu depan sudah ujian tengah semester, semua orang tegang.') },
    { sentence: say(['这', '次', '考试', '只有', '笔试', '，', '一共', '考', '两', '个', '小时', '。'], 'This exam is written only and lasts two hours in total.', 'Ujian kali ini hanya tertulis, totalnya dua jam.') },
    { sentence: say(['我', '每', '天', '晚上', '都', '在', '背', '课文', '，', '连', '周末', '也', '不', '休息', '。'], 'I learn texts by heart every evening and don\'t even rest at weekends.', 'Setiap malam aku menghafal teks, bahkan akhir pekan pun tidak istirahat.') },
    { sentence: say(['李明', '说', '，', '考试', '以前', '要', '放松', '，', '睡', '得', '好', '比', '什么', '都', '重要', '。'], 'Li Ming says you should relax before an exam; sleeping well matters more than anything.', 'Li Ming bilang, sebelum ujian harus santai; tidur nyenyak lebih penting dari apa pun.') },
    { sentence: say(['考试', '那', '天', '，', '试题', '比', '我', '想', '的', '难', '多', '了', '。'], 'On exam day the questions were much harder than I expected.', 'Pada hari ujian, soalnya jauh lebih sulit dari yang kubayangkan.') },
    { sentence: say(['有', '一', '个', '判断', '题', '，', '我', '不', '知道', '是', '正确', '还是', '错误', '，', '最后', '写', '了', '一', '个', '自己', '觉得', '对', '的', '答案', '。'], 'For one true-or-false question I didn\'t know if it was right or wrong, so in the end I just wrote the answer I thought was right.', 'Ada satu soal benar-salah yang aku tidak tahu jawabannya, akhirnya aku menulis jawaban yang menurutku benar.') },
    { sentence: say(['考', '完', '以后', '，', '同学', '们', '一起', '对', '答案', '，', '我', '发现', '自己', '答', '错', '了', '好', '几', '个', '题', '。'], 'After the exam we checked answers together, and I found I had got quite a few wrong.', 'Setelah ujian kami mencocokkan jawaban, dan aku sadar beberapa soal jawabanku salah.') },
    { sentence: say(['一', '个', '星期', '以后', '，', '结果', '出来', '了', '。'], 'A week later the results came out.', 'Seminggu kemudian hasilnya keluar.') },
    { sentence: say(['我', '的', '分数', '不', '太', '高', '，', '可是', '合格', '了', '，', '我', '很', '高兴', '。'], 'My score wasn\'t very high, but I passed, and I was very happy.', 'Nilaiku tidak terlalu tinggi, tapi aku lulus dan aku senang sekali.') },
    { sentence: say(['我', '的', '好', '朋友', '没有', '通过', '，', '她', '很', '失望', '，', '我们', '说', '好', '期末', '一起', '准备', '。'], 'My good friend didn\'t pass and was very disappointed, so we agreed to prepare together for the finals.', 'Sahabatku tidak lulus dan dia sangat kecewa, jadi kami sepakat belajar bersama untuk ujian akhir.') },
  ],
};

/** HSK4_U3_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U3_TALK: Passage = {
  title: { en: 'Checking answers', id: 'Mencocokkan jawaban' },
  lines: [
    { speaker: Character.Rina, sentence: say(['李明', '，', '这', '次', '的', '试题', '你', '觉得', '怎么样', '？'], 'Li Ming, what did you think of the exam questions this time?', 'Li Ming, menurutmu soal ujian kali ini bagaimana?') },
    { speaker: Character.Li, sentence: say(['太', '难', '了', '！', '连', '我', '都', '有', '两', '个', '题', '不', '会', '。'], 'Too hard! Even I couldn\'t do two of the questions.', 'Terlalu sulit! Bahkan aku pun ada dua soal yang tidak bisa.') },
    { speaker: Character.Rina, sentence: say(['第', '十', '题', '的', '答案', '是', '什么', '？', '我', '不', '太', '清楚', '。'], 'What was the answer to question ten? I\'m not too sure.', 'Apa jawaban soal nomor sepuluh? Aku kurang yakin.') },
    { speaker: Character.Li, sentence: say(['我', '觉得', '是', '错误', '，', '那个', '句子', '不', '标准', '。'], 'I think it was wrong; that sentence wasn\'t standard.', 'Menurutku salah, kalimat itu tidak baku.') },
    { speaker: Character.Rina, sentence: say(['我', '选', '的', '是', '正确', '，', '看来', '我', '又', '错', '了', '一', '个', '。'], 'I chose right. Looks like I got another one wrong.', 'Aku pilih benar. Sepertinya aku salah satu lagi.') },
    { speaker: Character.Li, sentence: say(['别', '想', '了', '，', '考', '完', '了', '就', '放松', '一下', '吧', '，', '我们', '去', '吃', '饭', '。'], 'Stop thinking about it. The exam\'s over, so relax a bit. Let\'s go and eat.', 'Sudahlah, ujian sudah selesai, santai saja. Ayo kita makan.') },
  ],
};

/**
 * HSK4_UNIT3 is midterm exams in Rina's second Beijing term (nerves, questions, answers, scores), using 2025 level 1–3 words, units 1–2's level-4 words and this unit's level-4 words only. Grammar: 〔四级 319〕连……也/都……，……更……. 背 is taught as bēi (to carry on the back), its level-4 reading. All text is original.
 */
export const HSK4_UNIT3: Unit = {
  id: 'hsk4-u3',
  level: 4,
  title: { en: 'Exams and grades', id: 'Ujian dan nilai' },
  scene: {
    en: 'Midterms make everyone nervous; after the exam they check answers and scores, and some pass while others are disappointed',
    id: 'Ujian tengah semester membuat semua orang tegang; setelah ujian mereka mencocokkan jawaban dan nilai, ada yang lulus dan ada yang kecewa',
  },
  goal: {
    en: 'I can talk about exams: getting nervous, checking answers and how my scores turned out.',
    id: 'Saya bisa membicarakan ujian: rasa gugup, mencocokkan jawaban, dan hasil nilai saya.',
  },
  emblem: '考试',
  lessons: [
    {
      id: 'hsk4-u3-l1',
      title: { en: 'Midterms are coming', id: 'Ujian tengah semester sudah dekat' },
      teaches: ['期中', '期末', '笔试', '紧张', '放松', '背'],
      exercises: [
        {
          kind: K.NewWord,
          word: '期中',
          example: say(
            ['下', '个', '星期', '有', '期中', '考试', '。'],
            'There are midterm exams next week.',
            'Minggu depan ada ujian tengah semester.',
          ),
        },
        {
          kind: K.NewWord,
          word: '期末',
          example: say(
            ['期末', '考试', '在', '七', '月', '。'],
            'The end-of-term exams are in July.',
            'Ujian akhir semester bulan Juli.',
          ),
        },
        {
          kind: K.NewWord,
          word: '笔试',
          example: say(
            ['明天', '上午', '是', '笔试', '，', '下午', '是', '口语', '考试', '。'],
            'Tomorrow morning is the written exam; the afternoon is the speaking exam.',
            'Besok pagi ujian tertulis, siangnya ujian berbicara.',
          ),
        },
        { kind: K.ChooseMeaning, word: '笔试', options: ['笔试', '作业', '比赛'] },
        {
          kind: K.NewWord,
          word: '紧张',
          example: say(
            ['考试', '以前', '，', '大家', '都', '很', '紧张', '。'],
            'Everyone is nervous before the exam.',
            'Sebelum ujian, semua orang tegang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '放松',
          example: say(
            ['别', '紧张', '，', '放松', '一点儿', '。'],
            "Don't be nervous, relax a bit.",
            'Jangan tegang, santai sedikit.',
          ),
        },
        { kind: K.Listen, word: '放松', options: ['放松', '方便', '房间'] },
        {
          kind: K.NewWord,
          word: '背',
          example: say(
            ['丽娜', '背', '着', '书包', '去', '考试', '。'],
            'Rina goes to the exam with her schoolbag on her back.',
            'Rina pergi ujian sambil menggendong tas sekolahnya.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['考试', '以前', '，', '大家', '都', '很', '紧张', '。'],
            'Everyone is nervous before the exam.',
            'Sebelum ujian, semua orang tegang.',
          ),
          distractors: ['吗', '了'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['下', '个', '星期', '期中', '考试', '，', '你', '紧张', '吗', '？'],
            'Midterms are next week. Are you nervous?',
            'Minggu depan ujian tengah semester. Kamu tegang?',
          ),
          options: [
            say(
              ['有点儿', '紧张', '，', '但是', '我', '准备', '好', '了', '。'],
              "A bit, but I'm ready.",
              'Agak tegang, tapi saya sudah siap.',
            ),
            say(['我', '背', '着', '书包', '。'], 'I have my schoolbag on my back.', 'Saya menggendong tas sekolah.'),
            say(
              ['期末', '考试', '在', '七', '月', '。'],
              'The end-of-term exams are in July.',
              'Ujian akhir semester bulan Juli.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '紧张', options: ['jǐnzhāng', 'jìnzhāng', 'jǐnzhǎng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['别', '紧张', '，', '放松', '一点儿', '。'],
            "Don't be nervous, relax a bit.",
            'Jangan tegang, santai sedikit.',
          ),
        },
        { kind: K.Write, word: '期中', char: '期' },
        { kind: K.Match, words: ['期中', '期末', '笔试', '放松', '背'] },
      ],
    },
    {
      id: 'hsk4-u3-l2',
      title: { en: "Even Li Ming can't do it", id: 'Bahkan Li Ming tidak bisa' },
      teaches: ['试题', '答', '答案', '连', '轻松'],
      exercises: [
        {
          kind: K.NewWord,
          word: '试题',
          example: say(
            ['今天', '的', '试题', '有点儿', '难', '。'],
            "Today's exam questions are a bit hard.",
            'Soal ujian hari ini agak sulit.',
          ),
        },
        {
          kind: K.NewWord,
          word: '答',
          example: say(
            ['老师', '问', '，', '学生', '答', '。'],
            'The teacher asks and the students answer.',
            'Guru bertanya, murid menjawab.',
          ),
        },
        {
          kind: K.NewWord,
          word: '答案',
          example: say(
            ['这个', '题', '的', '答案', '是', '什么', '？'],
            "What's the answer to this question?",
            'Apa jawaban soal ini?',
          ),
        },
        { kind: K.ChooseMeaning, word: '答案', options: ['答案', '问题', '办法'] },
        {
          kind: K.NewWord,
          word: '连',
          example: say(
            ['这个', '题', '连', '李明', '都', '不', '会', '。'],
            "Even Li Ming can't do this question.",
            'Bahkan Li Ming tidak bisa mengerjakan soal ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '轻松',
          example: say(
            ['考试', '结束', '了', '，', '大家', '都', '很', '轻松', '。'],
            'The exam is over and everyone feels relaxed.',
            'Ujian sudah selesai, semua orang merasa lega.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 319〕 连……也/都……，……更……: even…, let alone…',
              id: '〔四级 319〕 连……也/都……，……更……: bahkan…, apalagi…',
            },
            pattern: '连 + X + 也 / 都 + verb ，Y + 更 + …',
            rule: {
              en: '连 picks out an extreme case: even X does or doesn\'t do something. Add a second clause with 更 to say it is even more true for someone else: 这个题连李明都不会，我更不会了 "Even Li Ming can\'t do this question, let alone me." 都 and 也 both work after 连.',
              id: '连 menunjuk kasus paling ekstrem: bahkan X melakukan atau tidak melakukan sesuatu. Tambahkan kalimat kedua dengan 更 untuk mengatakan hal itu lebih benar lagi untuk orang lain: 这个题连李明都不会，我更不会了 "Bahkan Li Ming tidak bisa mengerjakan soal ini, apalagi saya." Setelah 连 boleh memakai 都 atau 也.',
            },
            examples: [
              say(
                ['这个', '题', '连', '李明', '都', '不', '会', '，', '我', '更', '不', '会', '了', '。'],
                "Even Li Ming can't do this question, let alone me.",
                'Bahkan Li Ming tidak bisa mengerjakan soal ini, apalagi saya.',
              ),
              say(
                ['考试', '以前', '，', '她', '紧张', '得', '连', '饭', '也', '不', '想', '吃', '。'],
                "Before the exam she was so nervous she didn't even want to eat.",
                'Sebelum ujian, dia begitu tegang sampai tidak mau makan.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这个', '题', '连', '老师', '都', '觉得', '难', '。'],
            'Even the teacher finds this question hard.',
            'Bahkan guru merasa soal ini sulit.',
          ),
          distractors: ['吗', '很'],
        },
        { kind: K.Listen, word: '轻松', options: ['轻松', '清楚', '请问'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['今天', '的', '试题', '难', '吗', '？'],
            "Were today's questions hard?",
            'Apakah soal hari ini sulit?',
          ),
          options: [
            say(
              ['很', '难', '，', '连', '李明', '都', '不', '会', '。'],
              "Very hard. Even Li Ming couldn't do them.",
              'Sangat sulit, bahkan Li Ming tidak bisa.',
            ),
            say(['我', '背', '着', '书包', '。'], 'I have my schoolbag on my back.', 'Saya menggendong tas sekolah.'),
            say(
              ['老师', '问', '，', '学生', '答', '。'],
              'The teacher asks and the students answer.',
              'Guru bertanya, murid menjawab.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '答案', options: ["dá'àn", "dà'àn", "dá'ān"] },
        {
          kind: K.Speak,
          sentence: say(
            ['这个', '题', '连', '李明', '都', '不', '会', '，', '我', '更', '不', '会', '了', '。'],
            "Even Li Ming can't do this question, let alone me.",
            'Bahkan Li Ming tidak bisa mengerjakan soal ini, apalagi saya.',
          ),
        },
        { kind: K.Write, word: '答案', char: '答' },
        { kind: K.Match, words: ['试题', '答', '答案', '连', '轻松'] },
      ],
    },
    {
      id: 'hsk4-u3-l3',
      title: { en: 'Right or wrong?', id: 'Benar atau salah?' },
      teaches: ['正确', '错误', '判断', '准确', '标准'],
      exercises: [
        {
          kind: K.NewWord,
          word: '正确',
          example: say(['你', '的', '答案', '是', '正确', '的', '。'], 'Your answer is correct.', 'Jawabanmu benar.'),
        },
        {
          kind: K.NewWord,
          word: '错误',
          example: say(
            ['这个', '句子', '有', '一', '个', '错误', '。'],
            'This sentence has a mistake.',
            'Kalimat ini ada satu kesalahan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '错误', options: ['错误', '问题', '办法'] },
        {
          kind: K.NewWord,
          word: '判断',
          example: say(
            ['请', '判断', '这个', '句子', '对', '不', '对', '。'],
            'Please decide whether this sentence is right.',
            'Tolong tentukan apakah kalimat ini benar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '准确',
          example: say(
            ['李明', '的', '回答', '很', '准确', '。'],
            "Li Ming's answer is very accurate.",
            'Jawaban Li Ming sangat tepat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '标准',
          example: say(
            ['刘', '老师', '的', '普通话', '说', '得', '很', '标准', '。'],
            'Teacher Liu speaks very standard Mandarin.',
            'Bahasa Mandarin Guru Liu sangat baku.',
          ),
        },
        { kind: K.Listen, word: '判断', options: ['判断', '盘子', '旁边'] },
        {
          kind: K.Build,
          sentence: say(
            ['请', '判断', '这个', '句子', '对', '不', '对', '。'],
            'Please decide whether this sentence is right.',
            'Tolong tentukan apakah kalimat ini benar.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['这个', '句子', '有', '错误', '吗', '？'],
            'Does this sentence have a mistake?',
            'Apakah kalimat ini ada kesalahan?',
          ),
          options: [
            say(
              ['没有', '，', '这个', '句子', '是', '正确', '的', '。'],
              'No, this sentence is correct.',
              'Tidak, kalimat ini benar.',
            ),
            say(
              ['我', '的', '普通话', '很', '标准', '。'],
              'My Mandarin is very standard.',
              'Bahasa Mandarin saya sangat baku.',
            ),
            say(['我', '很', '紧张', '。'], "I'm very nervous.", 'Saya sangat tegang.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '准确', options: ['zhǔnquè', 'zhūnquè', 'zhǔnqué'] },
        {
          kind: K.Speak,
          sentence: say(
            ['刘', '老师', '的', '普通话', '说', '得', '很', '标准', '。'],
            'Teacher Liu speaks very standard Mandarin.',
            'Bahasa Mandarin Guru Liu sangat baku.',
          ),
        },
        { kind: K.Write, word: '正确', char: '正' },
        { kind: K.Match, words: ['正确', '错误', '判断', '准确', '标准'] },
      ],
    },
    {
      id: 'hsk4-u3-l4',
      title: { en: 'The scores are out', id: 'Nilai sudah keluar' },
      teaches: ['分数', '合格', '结果', '通过', '失望'],
      exercises: [
        {
          kind: K.NewWord,
          word: '分数',
          example: say(
            ['考试', '的', '分数', '出来', '了', '。'],
            'The exam scores are out.',
            'Nilai ujian sudah keluar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '合格',
          example: say(
            ['六', '十', '分', '就', '合格', '。'],
            'Sixty points is a pass.',
            'Enam puluh poin sudah lulus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '结果',
          example: say(['考试', '的', '结果', '怎么样', '？'], 'How did the exam go?', 'Bagaimana hasil ujiannya?'),
        },
        {
          kind: K.NewWord,
          word: '通过',
          example: say(
            ['丽娜', '通过', '了', '期中', '考试', '。'],
            'Rina passed her midterm exams.',
            'Rina lulus ujian tengah semester.',
          ),
        },
        {
          kind: K.NewWord,
          word: '失望',
          example: say(
            ['他', '没有', '通过', '，', '很', '失望', '。'],
            "He didn't pass and is very disappointed.",
            'Dia tidak lulus, sangat kecewa.',
          ),
        },
        { kind: K.ChooseMeaning, word: '失望', options: ['失望', '着急', '害怕'] },
        { kind: K.Listen, word: '结果', options: ['结果', '节日', '解决'] },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '通过', '了', '期中', '考试', '。'],
            'Rina passed her midterm exams.',
            'Rina lulus ujian tengah semester.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '的', '考试', '结果', '怎么样', '？'],
            'How did your exam go?',
            'Bagaimana hasil ujianmu?',
          ),
          options: [
            say(
              ['我', '考', '了', '八', '十', '五', '分', '，', '通过', '了', '。'],
              'I got eighty-five points. I passed.',
              'Saya dapat delapan puluh lima, saya lulus.',
            ),
            say(['别', '失望', '。'], "Don't be disappointed.", 'Jangan kecewa.'),
            say(['六', '十', '分', '就', '合格', '。'], 'Sixty points is a pass.', 'Enam puluh poin sudah lulus.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '合格', options: ['hégé', 'hégè', 'hēgé'] },
        {
          kind: K.Speak,
          sentence: say(
            ['丽娜', '通过', '了', '期中', '考试', '。'],
            'Rina passed her midterm exams.',
            'Rina lulus ujian tengah semester.',
          ),
        },
        { kind: K.Write, word: '结果', char: '果' },
        { kind: K.Match, words: ['分数', '合格', '结果', '通过', '失望'] },
      ],
    },
    {
      id: 'hsk4-u3-l5',
      title: { en: 'The university entrance exam', id: 'Ujian masuk universitas' },
      teaches: ['高考', '考生', '报考'],
      exercises: [
        {
          kind: K.NewWord,
          word: '高考',
          example: say(
            ['中国', '的', '高中', '学生', '都', '要', '参加', '高考', '。'],
            'High school students in China all take the university entrance exam.',
            'Siswa SMA di Tiongkok semua harus ikut ujian masuk perguruan tinggi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '考生',
          example: say(
            ['今天', '有', '很', '多', '考生', '。'],
            'There are many candidates today.',
            'Hari ini banyak peserta ujian.',
          ),
        },
        {
          kind: K.NewWord,
          word: '报考',
          example: say(
            ['很', '多', '学生', '想', '报考', '这个', '大学', '。'],
            'Many students want to apply to this university.',
            'Banyak siswa ingin mendaftar ujian masuk universitas ini.',
          ),
        },
        { kind: K.ChooseMeaning, word: '报考', options: ['报考', '报纸', '参加'] },
        { kind: K.ChooseHanzi, word: '考生', options: ['考生', '学生', '先生'] },
        {
          kind: K.Build,
          sentence: say(
            ['很', '多', '学生', '想', '报考', '这个', '大学', '。'],
            'Many students want to apply to this university.',
            'Banyak siswa ingin mendaftar ujian masuk universitas ini.',
          ),
          distractors: ['吗', '了'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '参加', '过_guo', '高考', '吗', '？'],
            'Have you taken the Chinese university entrance exam?',
            'Apakah kamu pernah ikut ujian masuk perguruan tinggi Tiongkok?',
          ),
          options: [
            say(
              ['没有', '，', '我', '是', '在', '印度尼西亚', '上', '的', '高中', '。'],
              'No, I went to high school in Indonesia.',
              'Tidak, saya SMA di Indonesia.',
            ),
            say(['我', '想', '放松', '一下', '。'], 'I want to relax a bit.', 'Saya ingin santai sebentar.'),
            say(
              ['今天', '有', '很', '多', '考生', '。'],
              'There are many candidates today.',
              'Hari ini banyak peserta ujian.',
            ),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['你', '的', '期中', '考试', '怎么样', '？'],
            'How were your midterms?',
            'Bagaimana ujian tengah semestermu?',
          ),
          options: [
            say(
              ['笔试', '很', '难', '，', '但是', '我', '通过', '了', '。'],
              'The written exam was hard, but I passed.',
              'Ujian tertulisnya sulit, tapi saya lulus.',
            ),
            say(
              ['我', '想', '报考', '这个', '大学', '。'],
              'I want to apply to this university.',
              'Saya ingin mendaftar ke universitas ini.',
            ),
            say(
              ['期末', '考试', '在', '七', '月', '。'],
              'The end-of-term exams are in July.',
              'Ujian akhir semester bulan Juli.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '高考', options: ['gāokǎo', 'gāokào', 'gǎokǎo'] },
        {
          kind: K.Speak,
          sentence: say(
            ['中国', '的', '高中', '学生', '都', '要', '参加', '高考', '。'],
            'High school students in China all take the university entrance exam.',
            'Siswa SMA di Tiongkok semua harus ikut ujian masuk perguruan tinggi.',
          ),
        },
        { kind: K.Write, word: '考生', char: '考' },
        { kind: K.Match, words: ['高考', '考生', '报考', '分数', '紧张'] },
      ],
    },
    {
      id: 'hsk4-u3-text',
      title: { en: 'Reading & writing: after the midterm', id: 'Membaca & menulis: setelah ujian tengah semester' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U3_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U3_TEXT,
          question: {
            prompt: say(['考试', '以前', '，', '丽娜', '每', '天', '晚上', '做', '什么', '？'], 'What did Rina do every evening before the exam?', 'Apa yang dilakukan Rina setiap malam sebelum ujian?'),
            options: [
              say(['早', '早', '睡觉'], 'Went to bed early', 'Tidur lebih awal'),
              say(['背', '课文'], 'Learned texts by heart', 'Menghafal kata'),
              say(['和', '李明', '聊', '天'], 'Chatted with Li Ming', 'Mengobrol dengan Li Ming'),
              say(['看', '电视'], 'Watched TV', 'Menonton TV'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U3_TEXT,
          question: {
            prompt: say(['那个', '判断', '题', '，', '丽娜', '是', '怎么', '做', '的', '？'], 'How did Rina deal with the true-or-false question?', 'Bagaimana Rina mengerjakan soal benar-salah itu?'),
            options: [
              say(['问', '了', '同学'], 'She asked a classmate', 'Dia bertanya pada teman'),
              say(['没有', '回答'], 'She didn\'t answer', 'Dia tidak menjawab'),
              say(['查', '了', '词典'], 'She looked it up', 'Dia mencari di kamus'),
              say(['写', '了', '自己', '觉得', '对', '的', '答案'], 'She wrote what she thought was right', 'Dia menulis jawaban yang menurutnya benar'),
            ],
            answer: 3,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U3_TEXT,
          question: {
            prompt: say(['下面', '哪个', '是', '对', '的', '？'], 'Which of these is true?', 'Mana yang benar?'),
            options: [
              say(['丽娜', '的', '考试', '合格', '了'], 'Rina passed the exam', 'Rina lulus ujian'),
              say(['丽娜', '的', '分数', '很', '高'], 'Rina\'s score was very high', 'Nilai Rina sangat tinggi'),
              say(['她', '的', '好', '朋友', '也', '通过', '了'], 'Her good friend passed too', 'Sahabatnya juga lulus'),
              say(['这', '次', '考试', '有', '口', '试'], 'The exam had a speaking part', 'Ujian ini ada ujian lisan'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U3_TALK,
          question: {
            prompt: say(['李明', '觉得', '这', '次', '的', '试题', '怎么样', '？'], 'What did Li Ming think of the questions?', 'Menurut Li Ming soal kali ini bagaimana?'),
            options: [
              say(['很', '容易'], 'Very easy', 'Sangat mudah'),
              say(['跟', '上', '次', '一样'], 'Same as last time', 'Sama seperti terakhir kali'),
              say(['太', '难', '了'], 'Too hard', 'Terlalu sulit'),
              say(['很', '有意思'], 'Very interesting', 'Sangat menarik'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U3_TALK,
          question: {
            prompt: say(['第', '十', '题', '丽娜', '选', '了', '什么', '？'], 'What did Rina choose for question ten?', 'Apa yang dipilih Rina untuk soal nomor sepuluh?'),
            options: [
              say(['正确'], 'Right', 'Benar'),
              say(['错误'], 'Wrong', 'Salah'),
              say(['没有', '选'], 'Nothing', 'Tidak memilih'),
              say(['不', '知道'], 'Don\'t know', 'Tidak tahu'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Insert,
          lines: [
            say(['期中', '考试', '快', '到', '了', '，', '丽娜', '每', '天', '都', '很', '紧张', '。'], 'The midterms were coming and Rina was nervous every day.', 'Ujian tengah semester sudah dekat, Rina tegang setiap hari.'),
            say(['她', '每', '天', '晚上', '都', '背', '课文', '，', '连', '周末', '也', '不', '休息', '。'], 'She learned texts every evening and didn\'t even rest at weekends.', 'Setiap malam dia menghafal teks, bahkan akhir pekan pun tidak istirahat.'),
            say(['考试', '那', '天', '，', '试题', '比', '她', '想', '的', '难', '多', '了', '。'], 'On exam day the questions were much harder than she expected.', 'Pada hari ujian, soalnya jauh lebih sulit dari yang dia bayangkan.'),
            say(['考', '完', '以后', '，', '她', '和', '同学', '们', '一起', '对', '答案', '。'], 'After the exam she checked the answers with classmates.', 'Setelah ujian dia mencocokkan jawaban dengan teman-teman.'),
            say(['一', '个', '星期', '以后', '，', '结果', '出来', '了', '。'], 'A week later the results came out.', 'Seminggu kemudian hasilnya keluar.'),
            say(['她', '的', '分数', '不', '太', '高', '，', '可是', '合格', '了', '。'], 'Her score wasn\'t high, but she passed.', 'Nilainya tidak terlalu tinggi, tapi dia lulus.'),
          ],
          removed: [2,5],
          extra: [
            say(['中国', '的', '高考', '每', '年', '六', '月', '考试', '。'], 'China\'s university entrance exam takes place every June.', 'Ujian masuk perguruan tinggi Tiongkok diadakan setiap Juni.'),
          ],
        },
        {
          kind: K.Compose,
          word: '连',
          model: say(['这个', '题', '太', '难', '了', '，', '连', '老师', '也', '不', '会', '。'], 'This question is so hard that even the teacher can\'t do it.', 'Soal ini sangat sulit, bahkan guru pun tidak bisa.'),
          minChars: 8,
        },
      ],
    },
    {
      id: 'hsk4-u3-review',
      title: { en: 'Review: after the exam', id: 'Ulasan: setelah ujian' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '期末', options: ['期末', '其实', '起床'] },
        { kind: K.ChooseMeaning, word: '轻松', options: ['轻松', '认真', '简单'] },
        { kind: K.ChooseHanzi, word: '标准', options: ['标准', '水平', '正确'] },
        {
          kind: K.Build,
          sentence: say(
            ['这个', '题', '连', '老师', '也', '不', '会', '，', '我', '更', '不', '会', '了', '。'],
            "Even the teacher can't do this question, let alone me.",
            'Bahkan guru tidak bisa mengerjakan soal ini, apalagi saya.',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            [
              '李明',
              '，',
              '你',
              '好',
              '！',
              '你',
              '的',
              '期中',
              '考试',
              '结果',
              '出来',
              '了',
              '。',
              '笔试',
              '八',
              '十',
              '分',
              '，',
              '口语',
              '九',
              '十',
              '分',
              '，',
              '都',
              '合格',
              '了',
              '。',
              '六',
              '十',
              '分',
              '以下',
              '不',
              '合格',
              '。',
              '李明',
              '的',
              '口语',
              '考',
              '了',
              '多少',
              '分',
              '？',
            ],
            'Hello Li Ming! Your midterm results are out. Written exam: 80; speaking: 90. Both are passes. Below 60 is a fail. What did Li Ming get in speaking?',
            'Halo Li Ming! Hasil ujian tengah semestermu sudah keluar. Ujian tertulis 80, berbicara 90, keduanya lulus. Di bawah 60 tidak lulus. Berapa nilai berbicara Li Ming?',
          ),
          options: [
            say(['九', '十', '分', '。'], 'Ninety.', 'Sembilan puluh.'),
            say(['八', '十', '分', '。'], 'Eighty.', 'Delapan puluh.'),
            say(['六', '十', '分', '。'], 'Sixty.', 'Enam puluh.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['考试', '没有', '通过', '，', '我', '很', '失望', '。'],
            "I didn't pass the exam. I'm so disappointed.",
            'Saya tidak lulus ujian, saya sangat kecewa.',
          ),
          options: [
            say(
              ['别', '失望', '，', '下', '次', '一定', '能', '通过', '。'],
              "Don't be disappointed. You'll definitely pass next time.",
              'Jangan kecewa, lain kali pasti bisa lulus.',
            ),
            say(['连', '我', '都', '通过', '了', '。'], 'Even I passed.', 'Bahkan saya lulus.'),
            say(['我', '的', '答案', '是', '正确', '的', '。'], 'My answer is correct.', 'Jawaban saya benar.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['判断', '答案', '试题', '期中', '背'] },
        {
          kind: K.Speak,
          sentence: say(
            ['考试', '结束', '了', '，', '大家', '都', '很', '轻松', '。'],
            'The exam is over and everyone feels relaxed.',
            'Ujian sudah selesai, semua orang merasa lega.',
          ),
        },
      ],
    },
  ],
};
