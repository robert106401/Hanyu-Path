import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({
  tokens,
  gloss: { en, id },
});

/** U33_TEXT is the short text of the unit's reading & writing lesson. */
const U33_TEXT: Passage = {
  title: { en: 'The hardest month', id: 'Bulan paling berat' },
  lines: [
    { sentence: say(['十', '一', '月', '是', '丽娜', '最', '忙', '的', '一', '个', '月', '。'], 'November was Rina\'s busiest month.', 'November adalah bulan tersibuk Rina.') },
    { sentence: say(['公司', '的', '任务', '越', '来', '越', '多', '，', '学校', '里', '也', '有', '很', '多', '考试', '。'], 'There were more and more tasks at work, and lots of exams at school.', 'Tugas di kantor makin banyak, dan di kampus juga banyak ujian.') },
    { sentence: say(['她', '每', '天', '睡', '不', '到', '六', '个', '小时', '，', '压力', '非常', '大', '。'], 'She slept less than six hours a night and was under huge pressure.', 'Setiap malam dia tidur kurang dari enam jam dan sangat tertekan.') },
    { sentence: say(['有', '一', '次', '，', '她', '翻译', '的', '一', '份', '文件', '出', '了', '问题', '，', '顾客', '很', '不', '满意', '。'], 'Once a document she translated had a problem, and the customer was very unhappy.', 'Suatu kali dokumen yang dia terjemahkan bermasalah, dan pelanggannya sangat tidak puas.') },
    { sentence: say(['那', '天', '晚上', '，', '她', '觉得', '自己', '失败', '了', '，', '甚至', '想', '放弃', '这', '份', '工作', '。'], 'That night she felt she had failed and even thought of giving up the job.', 'Malam itu dia merasa gagal, bahkan ingin berhenti dari pekerjaan itu.') },
    { sentence: say(['经理', '找', '她', '谈', '了', '谈', '，', '问', '她', '到底', '遇到', '了', '什么', '困难', '。'], 'The manager had a talk with her and asked what difficulties she was really facing.', 'Manajer mengajaknya bicara dan bertanya kesulitan apa sebenarnya yang dia hadapi.') },
    { sentence: say(['经理', '说', '，', '问题', '不', '是', '你', '做', '得', '不', '好', '，', '而', '是', '你', '太', '累', '了', '。'], 'The manager said the problem wasn\'t that she did badly, but that she was too tired.', 'Manajer bilang masalahnya bukan kerjanya buruk, tapi dia terlalu lelah.') },
    { sentence: say(['他', '让', '丽娜', '考试', '的', '时候', '少', '来', '几', '天', '，', '千万', '别', '累', '坏', '了', '。'], 'He told Rina to come in fewer days during exams and on no account wear herself out.', 'Dia menyuruh Rina lebih jarang masuk selama ujian dan jangan sampai kelelahan.') },
    { sentence: say(['丽娜', '听', '了', '很', '高兴', '，', '她', '决定', '积极', '面对', '困难', '，', '不断', '努力', '。'], 'Rina was glad to hear it, and she decided to face her difficulties positively and keep working hard.', 'Rina senang mendengarnya dan memutuskan menghadapi kesulitan dengan positif dan terus berusaha.') },
    { sentence: say(['她', '明白', '了', '，', '即使', '遇到', '失败', '，', '也', '不', '能', '失去', '信心', '。'], 'She understood that even when you fail, you must not lose confidence.', 'Dia mengerti bahwa meski gagal, tidak boleh kehilangan kepercayaan diri.') },
  ],
};

/** U33_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U33_TALK: Passage = {
  title: { en: 'Don\'t give up', id: 'Jangan menyerah' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '看', '起来', '很', '累', '，', '究竟', '怎么', '了', '？'], 'Rina, you look exhausted. What on earth is wrong?', 'Rina, kamu kelihatan sangat lelah. Sebenarnya ada apa?') },
    { speaker: Character.Rina, sentence: say(['我', '实在', '受不了', '了', '，', '工作', '和', '学习', '都', '太', '多', '了', '。'], 'I really can\'t take it any more. Too much work and too much study.', 'Aku benar-benar tidak tahan lagi. Pekerjaan dan belajar terlalu banyak.') },
    { speaker: Character.Li, sentence: say(['你', '不', '是', '很', '喜欢', '这', '份', '工作', '吗', '？'], 'Don\'t you like this job a lot?', 'Bukannya kamu sangat suka pekerjaan ini?') },
    { speaker: Character.Rina, sentence: say(['喜欢', '是', '喜欢', '，', '可是', '我', '怕', '自己', '做', '不', '好', '。'], 'I do like it, but I\'m afraid I can\'t do it well.', 'Suka sih suka, tapi aku takut tidak bisa melakukannya dengan baik.') },
    { speaker: Character.Li, sentence: say(['无论', '多', '难', '，', '你', '都', '不要', '放弃', '。', '你', '已经', '进', '步', '了', '很', '多', '。'], 'However hard it is, don\'t give up. You\'ve already improved a lot.', 'Seberat apa pun, jangan menyerah. Kamu sudah banyak berkembang.') },
    { speaker: Character.Rina, sentence: say(['谢谢', '你', '，', '听', '你', '这么', '说', '，', '我', '觉得', '好多', '了', '。'], 'Thank you. Hearing you say that, I feel much better.', 'Terima kasih. Mendengarmu bilang begitu, aku merasa jauh lebih baik.') },
  ],
};
/**
 * HSK4_UNIT33 is HSK 4 unit 33: Rina's job at the company gets hard, she almost
 * gives up, and learns to keep going. It uses 2025 level 1–3 words, level-4 words
 * of earlier units and this unit's level-4 words only. Grammar: 〔四级 310〕不是……，而是……,
 * 〔四级 333〕即使……，也……, 〔四级 284〕动词+一X是一X, 〔四级 329〕无论……，都/也…… and
 * 〔四级 257〕 mood adverbs (千万、到底、究竟、就、才). All text is original.
 */
export const HSK4_UNIT33: Unit = {
  id: 'hsk4-u33',
  level: 4,
  title: { en: 'Pressure and setbacks', id: 'Tekanan dan kesulitan' },
  scene: {
    en: 'Work at the company gets hard and Rina almost gives up, but she learns to face it',
    id: 'Pekerjaan di kantor jadi berat dan Rina hampir menyerah, tetapi ia belajar menghadapinya',
  },
  goal: {
    en: 'I can talk about pressure and setbacks and how I keep going.',
    id: 'Saya bisa membicarakan tekanan dan kegagalan, serta cara saya terus berusaha.',
  },
  emblem: '压力',
  lessons: [
    {
      id: 'hsk4-u33-l1',
      title: { en: 'Too much pressure', id: 'Terlalu banyak tekanan' },
      teaches: ['压力', '压', '受不了', '气', '不得不'],
      exercises: [
        {
          kind: K.NewWord,
          word: '压力',
          example: say(
            ['最近', '工作', '很', '多', '，', '丽娜', '的', '压力', '很', '大', '。'],
            "There's a lot of work lately, and Rina is under a lot of pressure.",
            'Akhir-akhir ini pekerjaan banyak, dan tekanan Rina besar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '压',
          example: say(
            ['别', '把', '书', '压', '在', '电脑', '上', '。'],
            "Don't press the books down on the computer.",
            'Jangan tindih komputer dengan buku.',
          ),
        },
        { kind: K.Listen, word: '压力', options: ['压力', '历史', '礼物'] },
        {
          kind: K.NewWord,
          word: '受不了',
          example: say(
            ['每', '天', '工作', '到', '晚上', '十', '点', '，', '我', '真', '受不了', '。'],
            "Working until ten every night — I really can't stand it.",
            'Setiap hari kerja sampai jam sepuluh malam, saya benar-benar tidak tahan.',
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: '受不了',
          options: ['受不了', '不得不', '压力'],
        },
        {
          kind: K.NewWord,
          word: '气',
          example: say(
            ['别', '气', '了', '，', '明天', '会', '更', '好', '的', '。'],
            "Don't be angry. Tomorrow will be better.",
            'Jangan marah lagi, besok pasti lebih baik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不得不',
          example: say(
            ['电脑', '坏', '了', '，', '她', '不得不', '再', '写', '一', '次', '。'],
            'The computer broke, so she had no choice but to write it again.',
            'Komputernya rusak, jadi ia terpaksa menulis sekali lagi.',
          ),
        },
        {
          kind: K.ChooseHanzi,
          word: '不得不',
          options: ['不得不', '受不了', '不客气'],
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 310〕 不是……，而是……: not A, but B',
              id: '〔四级 310〕 不是……，而是……: bukan A, melainkan B',
            },
            pattern: '不是 + A，而是 + B',
            rule: {
              en: 'Use 不是 A，而是 B to correct a wrong idea: the reason or fact is not A but B. 她不是不努力，而是方法不对 "It is not that she doesn’t try hard; her method is wrong."',
              id: 'Pakai 不是 A，而是 B untuk meluruskan anggapan yang salah: alasannya bukan A, melainkan B. 她不是不努力，而是方法不对 "Bukan karena ia tidak berusaha, melainkan caranya kurang tepat."',
            },
            examples: [
              say(
                ['我', '不', '是', '不', '想', '帮', '你', '，', '而', '是', '没有', '时间', '。'],
                "It's not that I don't want to help you; I just don't have time.",
                'Bukan saya tidak mau membantumu, melainkan saya tidak punya waktu.',
              ),
              say(
                ['丽娜', '不', '是', '不', '努力', '，', '而', '是', '方法', '不', '对', '。'],
                "It's not that Rina doesn't work hard; her method is wrong.",
                'Bukan Rina tidak berusaha, melainkan caranya kurang tepat.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '不', '是', '不', '想', '做', '，', '而', '是', '压力', '太', '大', '了', '。'],
            "It's not that she doesn't want to do it; the pressure is just too great.",
            'Bukan ia tidak mau mengerjakannya, melainkan tekanannya terlalu besar.',
          ),
          distractors: ['吗', '因为'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '最近', '怎么', '了', '？'], "What's the matter with you lately?", 'Kamu kenapa akhir-akhir ini?'),
          options: [
            say(['我', '是', '坐', '地铁', '来', '的', '。'], 'I came by subway.', 'Saya datang naik kereta bawah tanah.'),
            say(
              ['工作', '太', '多', '了', '，', '我', '压力', '很', '大', '。'],
              "There's too much work; I'm under a lot of pressure.",
              'Pekerjaan terlalu banyak, tekanan saya besar.',
            ),
            say(['我', '很', '喜欢', '喝', '茶', '。'], 'I really like drinking tea.', 'Saya sangat suka minum teh.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '压力', options: ['yālì', 'yálì', 'yǎlì'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '不', '是', '不', '想', '做', '，', '而', '是', '压力', '太', '大', '了', '。'],
            "It's not that I don't want to do it; the pressure is just too great.",
            'Bukan saya tidak mau mengerjakannya, melainkan tekanannya terlalu besar.',
          ),
        },
        { kind: K.Write, word: '压', char: '压' },
        { kind: K.Match, words: ['压力', '压', '受不了', '气', '不得不'] },
      ],
    },
    {
      id: 'hsk4-u33-l2',
      title: { en: "Don't give up", id: 'Jangan menyerah' },
      teaches: ['困难', '复杂', '面对', '放弃', '即使'],
      exercises: [
        {
          kind: K.NewWord,
          word: '困难',
          example: say(
            ['工作', '中', '遇到', '困难', '，', '可以', '问', '经理', '。'],
            'If you run into difficulties at work, you can ask the manager.',
            'Kalau menemui kesulitan dalam pekerjaan, boleh tanya manajer.',
          ),
        },
        {
          kind: K.NewWord,
          word: '复杂',
          example: say(
            ['这个', '问题', '很', '复杂', '，', '我', '想', '了', '很', '长', '时间', '。'],
            'This problem is complicated; I thought about it for a long time.',
            'Masalah ini rumit, saya memikirkannya lama sekali.',
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: '复杂',
          options: ['复杂', '简单', '困难'],
        },
        {
          kind: K.NewWord,
          word: '面对',
          example: say(
            ['面对', '困难', '，', '她', '没有', '哭', '。'],
            'Facing difficulties, she did not cry.',
            'Menghadapi kesulitan, ia tidak menangis.',
          ),
        },
        {
          kind: K.NewWord,
          word: '放弃',
          example: say(
            ['别', '放弃', '，', '你', '一定', '可以', '的', '！'],
            "Don't give up — you can definitely do it!",
            'Jangan menyerah, kamu pasti bisa!',
          ),
        },
        { kind: K.Listen, word: '放弃', options: ['放弃', '房间', '放心'] },
        {
          kind: K.NewWord,
          word: '即使',
          example: say(
            ['即使', '很', '累', '，', '她', '也', '每', '天', '学习', '中文', '。'],
            'Even when she is tired, she studies Chinese every day.',
            'Walaupun lelah, ia tetap belajar bahasa Mandarin setiap hari.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 333〕 即使……，也……: even if',
              id: '〔四级 333〕 即使……，也……: walaupun / sekalipun',
            },
            pattern: '即使 + condition，(subject) + 也 + result',
            rule: {
              en: '即使 introduces a condition, real or imagined; 也 in the second part says the result does not change. 即使很难，我也不放弃 "Even if it is hard, I won’t give up." 也 goes after the subject of the second part.',
              id: '即使 memperkenalkan syarat, nyata atau andaian; 也 di bagian kedua menyatakan hasilnya tidak berubah. 即使很难，我也不放弃 "Sekalipun sulit, saya tidak akan menyerah." 也 diletakkan setelah subjek bagian kedua.',
            },
            examples: [
              say(
                ['即使', '工作', '再', '忙', '，', '也', '要', '常', '给', '家', '里', '打电话', '。'],
                'However busy work is, you should still call home often.',
                'Sesibuk apa pun pekerjaan, tetap harus sering menelepon ke rumah.',
              ),
              say(
                ['即使', '明天', '下雨', '，', '我', '也', '去', '。'],
                "Even if it rains tomorrow, I'll still go.",
                'Sekalipun besok hujan, saya tetap pergi.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['即使', '很', '难', '，', '我', '也', '不', '放弃', '。'],
            "Even if it's hard, I won't give up.",
            'Sekalipun sulit, saya tidak menyerah.',
          ),
          distractors: ['都', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这个', '工作', '太', '复杂', '了', '，', '我', '想', '放弃', '。'],
            'This work is too complicated. I want to give up.',
            'Pekerjaan ini terlalu rumit, saya mau menyerah.',
          ),
          options: [
            say(['好', '的', '，', '我们', '去', '吃', '饭', '吧', '。'], "OK, let's go eat.", 'Baik, ayo kita makan.'),
            say(['今天', '天气', '很', '好', '。'], 'The weather is nice today.', 'Hari ini cuacanya bagus.'),
            say(
              ['别', '放弃', '，', '我', '帮', '你', '。'],
              "Don't give up. I'll help you.",
              'Jangan menyerah, saya bantu kamu.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '放弃', options: ['fàngqì', 'fāngqì', 'fàngqí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['即使', '遇到', '困难', '，', '我', '也', '不', '放弃', '。'],
            "Even if I run into difficulties, I won't give up.",
            'Sekalipun menemui kesulitan, saya tidak akan menyerah.',
          ),
        },
        { kind: K.Write, word: '困难', char: '困' },
        { kind: K.Match, words: ['困难', '复杂', '面对', '放弃', '即使'] },
      ],
    },
    {
      id: 'hsk4-u33-l3',
      title: { en: 'Learning from failure', id: 'Belajar dari kegagalan' },
      teaches: ['失败', '失去', '积极', '不断', '千万'],
      exercises: [
        {
          kind: K.NewWord,
          word: '失败',
          example: say(
            ['失败', '了', '也', '没关系', '，', '可以', '再', '来', '一', '次', '。'],
            "It's OK to fail; you can try once more.",
            'Gagal juga tidak apa-apa, bisa dicoba sekali lagi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '失去',
          example: say(
            ['他', '不', '想', '失去', '这个', '机会', '。'],
            "He doesn't want to lose this chance.",
            'Ia tidak mau kehilangan kesempatan ini.',
          ),
        },
        {
          kind: K.ChooseMeaning,
          word: '失去',
          options: ['失去', '失败', '放弃'],
        },
        {
          kind: K.NewWord,
          word: '积极',
          example: say(
            ['丽娜', '工作', '很', '积极', '，', '大家', '都', '喜欢', '她', '。'],
            'Rina is eager at work, and everyone likes her.',
            'Rina bekerja dengan bersemangat, semua orang menyukainya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不断',
          example: say(
            ['她', '不断', '练习', '，', '中文', '越', '来', '越', '好', '。'],
            'She keeps practising, and her Chinese gets better and better.',
            'Ia terus berlatih, bahasa Mandarinnya makin lama makin bagus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '千万',
          example: say(['千万', '别', '放弃', '！'], 'Never ever give up!', 'Jangan sekali-kali menyerah!'),
        },
        { kind: K.Listen, word: '千万', options: ['千万', '钱', '前面'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 284〕 verb + 一X是一X: every bit counts',
              id: '〔四级 284〕 kata kerja + 一X是一X: sedikit demi sedikit',
            },
            pattern: 'verb + 一 + X + 是 + 一 + X',
            rule: {
              en: 'Repeat 一 + measure (or 一点儿) around 是 to say "every bit you do counts, do as much as you can": 学一点儿是一点儿 "learn what you can, every bit helps". It shows you accept that you cannot finish everything.',
              id: 'Ulangi 一 + kata satuan (atau 一点儿) di sekitar 是 untuk mengatakan "setiap sedikit ada artinya, lakukan sebisanya": 学一点儿是一点儿 "pelajari sebisanya, sedikit pun berguna". Pola ini menunjukkan kita menerima tidak bisa menyelesaikan semuanya.',
            },
            examples: [
              say(
                ['要', '学', '的', '东西', '太', '多', '了', '，', '学', '一点儿', '是', '一点儿', '。'],
                "There's too much to learn; every bit I learn counts.",
                'Yang harus dipelajari terlalu banyak, belajar sedikit pun ada gunanya.',
              ),
              say(
                ['时间', '不', '多', '了', '，', '能', '做', '一', '个', '是', '一', '个', '。'],
                "Time is short; let's do as many as we can, one at a time.",
                'Waktunya tidak banyak, bisa mengerjakan satu ya satu.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['别', '着急', '，', '学', '一点儿', '是', '一点儿', '。'],
            "Don't worry — every bit you learn counts.",
            'Jangan cemas, belajar sedikit pun ada gunanya.',
          ),
          distractors: ['都', '有'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['我', '又', '失败', '了', '，', '怎么办', '？'],
            'I failed again. What should I do?',
            'Saya gagal lagi, bagaimana ini?',
          ),
          options: [
            say(['我', '昨天', '去', '了', '超市', '。'], 'I went to the supermarket yesterday.', 'Kemarin saya ke supermarket.'),
            say(
              ['别', '着急', '，', '失败', '了', '可以', '再', '来', '。'],
              "Don't worry — if you fail, you can try again.",
              'Jangan cemas, kalau gagal bisa coba lagi.',
            ),
            say(['我', '喜欢', '这个', '颜色', '。'], 'I like this colour.', 'Saya suka warna ini.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '失败', options: ['shībài', 'shíbài', 'shībái'] },
        {
          kind: K.Speak,
          sentence: say(
            ['失败', '了', '也', '没关系', '，', '千万', '别', '放弃', '。'],
            "It's OK to fail — just never give up.",
            'Gagal juga tidak apa-apa, jangan sekali-kali menyerah.',
          ),
        },
        { kind: K.Write, word: '失败', char: '失' },
        { kind: K.Match, words: ['失败', '失去', '积极', '不断', '千万'] },
      ],
    },
    {
      id: 'hsk4-u33-l4',
      title: { en: 'No matter how hard', id: 'Seberat apa pun' },
      teaches: ['到底', '究竟', '无论', '不论'],
      exercises: [
        {
          kind: K.NewWord,
          word: '到底',
          example: say(
            ['你', '到底', '想', '不', '想', '去', '？'],
            'Do you want to go or not, after all?',
            'Sebenarnya kamu mau pergi atau tidak?',
          ),
        },
        {
          kind: K.NewWord,
          word: '究竟',
          example: say(
            ['这个', '问题', '究竟', '怎么', '解决', '？'],
            'How exactly do we solve this problem?',
            'Sebenarnya bagaimana menyelesaikan masalah ini?',
          ),
        },
        {
          kind: K.ChooseHanzi,
          word: '究竟',
          options: ['究竟', '到底', '千万'],
        },
        {
          kind: K.NewWord,
          word: '无论',
          example: say(
            ['无论', '多', '难', '，', '我', '都', '不', '放弃', '。'],
            "No matter how hard it is, I won't give up.",
            'Sesulit apa pun, saya tidak akan menyerah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不论',
          example: say(
            ['不论', '谁', '问', '，', '她', '都', '很', '热情', '地', '回答', '。'],
            'No matter who asks, she answers warmly.',
            'Siapa pun yang bertanya, ia menjawab dengan ramah.',
          ),
        },
        { kind: K.Listen, word: '不论', options: ['不论', '不断', '不得不'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 329〕 无论……，都/也……: no matter',
              id: '〔四级 329〕 无论……，都/也……: tidak peduli / apa pun',
            },
            pattern: '无论 / 不论 + question word or A还是B，(subject) + 都 / 也 + result',
            rule: {
              en: 'After 无论 (or 不论) put a question word (什么、谁、多、怎么) or "A 还是 B"; the second part uses 都 or 也 to say the result is always the same. 无论多忙，他都每天跑步 "However busy he is, he runs every day."',
              id: 'Setelah 无论 (atau 不论) letakkan kata tanya (什么、谁、多、怎么) atau "A 还是 B"; bagian kedua memakai 都 atau 也 untuk menyatakan hasilnya selalu sama. 无论多忙，他都每天跑步 "Sesibuk apa pun, ia lari setiap hari."',
            },
            examples: [
              say(
                ['无论', '遇到', '什么', '困难', '，', '她', '都', '很', '积极', '。'],
                'Whatever difficulty she meets, she stays positive.',
                'Kesulitan apa pun yang ia temui, ia tetap positif.',
              ),
              say(
                ['不论', '多', '忙', '，', '他', '都', '每', '天', '跑步', '。'],
                'However busy he is, he runs every day.',
                'Sesibuk apa pun, ia lari setiap hari.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 257〕 Mood adverbs: 千万、到底、究竟、就',
              id: '〔四级 257〕 Adverbia suasana: 千万、到底、究竟、就',
            },
            pattern: '千万 + 别/要 …；到底/究竟 + question；就 + 知道/是 …',
            rule: {
              en: '千万 makes a warning or reminder strong (千万别…, 千万要…). 到底 and 究竟 push a question: "what on earth…?"; 究竟 is a bit more formal. 就 can stress "exactly as I thought": 我就知道 "I just knew it".',
              id: '千万 menguatkan peringatan atau pesan (千万别…, 千万要…). 到底 dan 究竟 menegaskan pertanyaan: "sebenarnya…?"; 究竟 sedikit lebih formal. 就 dapat menekankan "persis seperti dugaan saya": 我就知道 "sudah saya duga".',
            },
            examples: [
              say(
                ['路上', '车', '多', '，', '千万', '要', '小心', '。'],
                'There are lots of cars on the road — do be careful.',
                'Di jalan banyak mobil, harus hati-hati.',
              ),
              say(['他们', '到底', '是', '谁', '？'], 'Who on earth are they?', 'Sebenarnya mereka siapa?'),
              say(
                ['我', '就', '知道', '你', '可以', '的', '！'],
                'I just knew you could do it!',
                'Sudah saya duga kamu pasti bisa!',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['无论', '多', '累', '，', '她', '都', '不', '放弃', '。'],
            "No matter how tired she is, she doesn't give up.",
            'Selelah apa pun, ia tidak menyerah.',
          ),
          distractors: ['也', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['你', '究竟', '为什么', '想', '放弃', '？'],
            'Why exactly do you want to give up?',
            'Sebenarnya kenapa kamu mau menyerah?',
          ),
          options: [
            say(
              ['因为', '工作', '太', '复杂', '，', '压力', '太', '大', '了', '。'],
              'Because the work is too complicated and the pressure is too great.',
              'Karena pekerjaannya terlalu rumit dan tekanannya terlalu besar.',
            ),
            say(['我', '在', '北京', '上', '大学', '。'], 'I go to university in Beijing.', 'Saya kuliah di Beijing.'),
            say(['我', '到底', '是', '谁', '？'], 'Who on earth am I?', 'Sebenarnya saya siapa?'),
          ],
          answer: 0,
        },
        {
          kind: K.Tone,
          word: '究竟',
          options: ['jiūjìng', 'jiǔjìng', 'jiūjīng'],
        },
        {
          kind: K.Speak,
          sentence: say(
            ['无论', '遇到', '什么', '困难', '，', '我', '都', '不', '放弃', '。'],
            "Whatever difficulty I meet, I won't give up.",
            'Kesulitan apa pun yang saya temui, saya tidak akan menyerah.',
          ),
        },
        { kind: K.Write, word: '无论', char: '论' },
        { kind: K.Match, words: ['到底', '究竟', '无论', '不论', '千万'] },
      ],
    },
    {
      id: 'hsk4-u33-text',
      title: { en: 'Reading & writing: keep going', id: 'Membaca & menulis: terus berjuang' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U33_TEXT },
        { kind: K.ReadPassage, passage: U33_TEXT, question: { prompt: say(['十', '一', '月', '丽娜', '为什么', '压力', '很', '大', '？'], 'Why was Rina under so much pressure in November?', 'Kenapa Rina sangat tertekan di bulan November?'), options: [say(['工作', '任务', '多', '，', '学校', '考试', '也', '多'], 'Lots of work tasks and lots of exams', 'Banyak tugas kantor dan banyak ujian'),
          say(['她', '生病', '了'], 'She was ill', 'Dia sakit'),
          say(['她', '要', '搬家'], 'She was moving', 'Dia pindah rumah'),
          say(['她', '的', '手机', '丢', '了'], 'She lost her phone', 'Ponselnya hilang')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U33_TEXT, question: { prompt: say(['经理', '觉得', '问题', '是', '什么', '？'], 'What did the manager think the problem was?', 'Menurut manajer apa masalahnya?'), options: [say(['丽娜', '的', '中文', '不', '好'], 'Rina\'s Chinese isn\'t good', 'Bahasa Mandarin Rina kurang'),
          say(['顾客', '太', '麻烦'], 'The customer was too difficult', 'Pelanggannya terlalu merepotkan'),
          say(['丽娜', '太', '累', '了'], 'Rina was too tired', 'Rina terlalu lelah'),
          say(['丽娜', '不', '认真'], 'Rina wasn\'t careful', 'Rina tidak sungguh-sungguh')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U33_TEXT, question: { prompt: say(['最后', '丽娜', '决定', '怎么', '做', '？'], 'What did Rina decide in the end?', 'Apa keputusan Rina akhirnya?'), options: [say(['放弃', '这', '份', '工作'], 'Give up the job', 'Berhenti dari pekerjaan'),
          say(['不', '参加', '考试'], 'Skip her exams', 'Tidak ikut ujian'),
          say(['回', '雅加达'], 'Go back to Jakarta', 'Pulang ke Jakarta'),
          say(['积极', '面对', '困难', '，', '不断', '努力'], 'Face difficulties positively and keep trying', 'Menghadapi kesulitan dengan positif dan terus berusaha')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U33_TALK, question: { prompt: say(['丽娜', '为什么', '受不了', '了', '？'], 'Why can\'t Rina take it any more?', 'Kenapa Rina tidak tahan lagi?'), options: [say(['李明', '不', '帮', '她'], 'Li Ming won\'t help her', 'Li Ming tidak membantunya'),
          say(['工作', '和', '学习', '都', '太', '多', '了'], 'Too much work and study', 'Pekerjaan dan belajar terlalu banyak'),
          say(['她', '不', '喜欢', '这', '份', '工作'], 'She doesn\'t like the job', 'Dia tidak suka pekerjaannya'),
          say(['天气', '太', '冷', '了'], 'It\'s too cold', 'Cuaca terlalu dingin')], answer: 1 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U33_TALK, question: { prompt: say(['李明', '对', '丽娜', '说', '了', '什么', '？'], 'What did Li Ming tell Rina?', 'Apa kata Li Ming kepada Rina?'), options: [say(['换', '一', '份', '工作', '吧'], 'Find another job', 'Ganti pekerjaan saja'),
          say(['别', '去', '上课', '了'], 'Stop going to class', 'Jangan masuk kelas lagi'),
          say(['回', '家', '休息', '一', '年'], 'Go home and rest a year', 'Pulang dan istirahat setahun'),
          say(['无论', '多', '难', '都', '不要', '放弃'], 'However hard it is, don\'t give up', 'Seberat apa pun jangan menyerah')], answer: 3 }, part: { index: 2, of: 2 } },
        { kind: K.Order, items: [say(['十', '一', '月', '丽娜', '的', '工作', '和', '考试', '都', '很', '多', '。'], 'In November Rina had lots of work and exams.', 'Di bulan November Rina punya banyak pekerjaan dan ujian.'),
          say(['她', '翻译', '的', '文件', '出', '了', '问题', '。'], 'A document she translated had a problem.', 'Dokumen terjemahannya bermasalah.'),
          say(['她', '觉得', '自己', '失败', '了', '，', '想', '放弃', '。'], 'She felt she had failed and wanted to give up.', 'Dia merasa gagal dan ingin menyerah.'),
          say(['经理', '找', '她', '谈', '了', '谈', '。'], 'The manager had a talk with her.', 'Manajer mengajaknya bicara.'),
          say(['她', '决定', '积极', '面对', '困难', '。'], 'She decided to face her difficulties positively.', 'Dia memutuskan menghadapi kesulitan dengan positif.')], hint: { en: 'Put Rina\'s hard month in order.', id: 'Urutkan bulan berat Rina.' } },
        { kind: K.Compose, word: '即使', model: say(['即使', '明天', '下雨', '，', '我们', '也', '要', '去', '。'], 'Even if it rains tomorrow, we\'re still going.', 'Meski besok hujan, kita tetap pergi.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write about a difficult time: what was hard, did you want to give up, and how did you get through it? Write at least 80 characters.', id: 'Tulis tentang masa sulit: apa yang berat, apakah kamu ingin menyerah, dan bagaimana kamu melewatinya? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['压力', '放弃', '即使'], checklist: [{ en: 'I said what was difficult and why.', id: 'Aku menyebutkan apa yang sulit dan kenapa.' }, { en: 'I said how I felt.', id: 'Aku menyebutkan perasaanku.' }, { en: 'I said what helped me keep going (即使……，也……).', id: 'Aku menyebutkan apa yang membantuku bertahan (即使……，也……).' }], model: [say(['刚', '来', '中国', '的', '时候', '，', '我', '的', '压力', '非常', '大', '。'], 'When I first came to China, I was under huge pressure.', 'Waktu baru datang ke Tiongkok, aku sangat tertekan.'),
          say(['老师', '上课', '说', '得', '很', '快', '，', '我', '常常', '听', '不', '懂', '，', '考试', '也', '考', '得', '不', '好', '。'], 'The teachers spoke fast and I often didn\'t understand, and I did badly in exams.', 'Guru bicara cepat dan aku sering tidak mengerti, ujianku juga jelek.'),
          say(['有', '一', '段', '时间', '，', '我', '甚至', '想', '放弃', '，', '回', '家', '去', '。'], 'For a while I even wanted to give up and go home.', 'Untuk beberapa waktu aku bahkan ingin menyerah dan pulang.'),
          say(['妈妈', '在', '电话', '里', '对', '我', '说', '，', '即使', '很', '难', '，', '也', '要', '坚持', '下去', '。'], 'Mum told me on the phone that even if it\'s hard, I must keep going.', 'Ibu bilang di telepon, meski sulit, harus terus bertahan.'),
          say(['后来', '我', '每', '天', '多', '听', '多', '说', '，', '慢', '慢', '就', '跟', '得', '上', '了', '。'], 'After that I listened and spoke more every day and gradually kept up.', 'Setelah itu aku setiap hari lebih banyak mendengar dan berbicara, perlahan aku bisa mengikuti.')] },
      ],
    },
    {
      id: 'hsk4-u33-review',
      title: {
        en: 'Review: getting through it',
        id: 'Ulasan: melewati masa sulit',
      },
      teaches: [],
      exercises: [
        {
          kind: K.ChooseMeaning,
          word: '压力',
          options: ['压力', '困难', '失败'],
        },
        {
          kind: K.ChooseHanzi,
          word: '面对',
          options: ['面对', '放弃', '失去'],
        },
        { kind: K.Listen, word: '积极', options: ['积极', '复杂', '即使'] },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            [
              '丽娜',
              '在',
              '公司',
              '工作',
              '，',
              '最近',
              '遇到',
              '了',
              '很',
              '多',
              '困难',
              '。',
              '工作',
              '很',
              '复杂',
              '，',
              '她',
              '的',
              '压力',
              '很',
              '大',
              '，',
              '想',
              '过',
              '放弃',
              '。',
              '经理',
              '告诉',
              '她',
              '，',
              '失败',
              '了',
              '也',
              '没关系',
              '。',
              '后来',
              '她',
              '不断',
              '努力',
              '，',
              '问题',
              '都',
              '解决',
              '了',
              '。',
              '丽娜',
              '最后',
              '放弃',
              '了',
              '吗',
              '？',
            ],
            'Rina works at a company and has recently run into many difficulties. The work is complicated, she is under a lot of pressure and thought about giving up. The manager told her: "It’s OK to fail." Later she kept working hard, and the problems were all solved. Did Rina give up in the end?',
            'Rina bekerja di sebuah perusahaan dan akhir-akhir ini menemui banyak kesulitan. Pekerjaannya rumit, tekanannya besar, dan ia pernah ingin menyerah. Manajer berkata kepadanya: "Gagal juga tidak apa-apa." Kemudian ia terus berusaha, dan semua masalah terselesaikan. Apakah Rina akhirnya menyerah?',
          ),
          options: [
            say(
              ['放弃', '了', '，', '她', '回', '家', '了', '。'],
              'Yes, she gave up and went home.',
              'Ya, ia menyerah dan pulang.',
            ),
            say(
              ['没有', '，', '她', '不断', '努力', '，', '问题', '都', '解决', '了', '。'],
              'No. She kept working hard and solved all the problems.',
              'Tidak, ia terus berusaha dan semua masalah terselesaikan.',
            ),
            say(['没有', '，', '经理', '放弃', '了', '。'], 'No, the manager gave up.', 'Tidak, manajernya yang menyerah.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['不论', '压力', '多', '大', '，', '我', '都', '积极', '面对', '。'],
            'However great the pressure, I face it positively.',
            'Sebesar apa pun tekanannya, saya menghadapinya dengan positif.',
          ),
          distractors: ['也', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['工作', '中', '遇到', '困难', '，', '你', '怎么', '做', '？'],
            'What do you do when you run into difficulties at work?',
            'Apa yang kamu lakukan kalau menemui kesulitan dalam pekerjaan?',
          ),
          options: [
            say(
              ['我', '不得不', '去', '超市', '。'],
              'I have no choice but to go to the supermarket.',
              'Saya terpaksa ke supermarket.',
            ),
            say(
              ['我', '受不了', '，', '马上', '放弃', '。'],
              "I can't stand it and give up right away.",
              'Saya tidak tahan dan langsung menyerah.',
            ),
            say(
              ['我', '先', '想', '办法', '，', '不', '明白', '就', '问', '同事', '。'],
              "First I look for a way; if I don't understand, I ask a colleague.",
              'Saya cari cara dulu; kalau tidak paham, saya tanya rekan kerja.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '困难', options: ['kùnnan', 'kūnnan', 'kǔnnan'] },
        {
          kind: K.Speak,
          sentence: say(
            ['即使', '失败', '了', '，', '我', '也', '不', '会', '失去', '信心', '。'],
            "Even if I fail, I won't lose heart.",
            'Sekalipun gagal, saya tidak akan kehilangan semangat.',
          ),
        },
        { kind: K.Write, word: '面对', char: '面' },
        { kind: K.Match, words: ['压力', '面对', '积极', '失去', '复杂'] },
      ],
    },
  ],
};
