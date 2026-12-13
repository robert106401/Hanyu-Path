import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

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
            ['王', '老师', '的', '普通话', '说', '得', '很', '标准', '。'],
            'Teacher Wang speaks very standard Mandarin.',
            'Bahasa Mandarin Guru Wang sangat baku.',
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
            ['王', '老师', '的', '普通话', '说', '得', '很', '标准', '。'],
            'Teacher Wang speaks very standard Mandarin.',
            'Bahasa Mandarin Guru Wang sangat baku.',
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
          speaker: Character.Wang,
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
          speaker: Character.Li,
          prompt: say(
            [
              '丽娜',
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
              '丽娜',
              '的',
              '口语',
              '考',
              '了',
              '多少',
              '分',
              '？',
            ],
            'Hello Rina! Your midterm results are out. Written exam: 80; speaking: 90. Both are passes. Below 60 is a fail. What did Rina get in speaking?',
            'Halo Rina! Hasil ujian tengah semestermu sudah keluar. Ujian tertulis 80, berbicara 90, keduanya lulus. Di bawah 60 tidak lulus. Berapa nilai berbicara Rina?',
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
