import { HSK3_U12_TEXT } from './hsk3-text/u12';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT12 teaches office life: the office, the manager and colleagues,
 * working days, meetings at a quarter past, emails and phone numbers, and
 * getting work done. Story: in the holidays Rina helps out for two weeks in
 * the office of a Chinese company in Jakarta (helping, not a real job). Only
 * 2025 HSK level 1 and 2 words, level 3 words the plan gives units 1 to 11,
 * and the level 3 words and sense assigned to this unit appear; grammar cards
 * name their 2025 syllabus numbers. All text is original.
 */
export const HSK3_UNIT12: Unit = {
  id: 'hsk3-u12',
  level: 3,
  title: { en: 'At the office', id: 'Di kantor' },
  scene: {
    en: 'Meet the manager and colleagues, read a meeting schedule, send emails and talk about getting work done',
    id: 'Berkenalan dengan manajer dan rekan kerja, membaca jadwal rapat, mengirim surel, dan membicarakan pekerjaan',
  },
  goal: {
    en: 'I can meet colleagues, read a meeting schedule and talk about getting work done.',
    id: 'Saya bisa berkenalan dengan rekan kerja, membaca jadwal rapat, dan membicarakan penyelesaian pekerjaan.',
  },
  emblem: '办',
  lessons: [
    {
      id: 'hsk3-u12-l1',
      title: { en: 'My new colleagues', id: 'Rekan kerja baru saya' },
      teaches: ['办公室', '经理', '同事', '员', '工作日', '干'],
      exercises: [
        {
          kind: K.NewWord,
          word: '办公室',
          example: say(['这', '是', '我们', '的', '办公室', '。'], 'This is our office.', 'Ini kantor kami.'),
        },
        {
          kind: K.NewWord,
          word: '经理',
          example: say(['经理', '每', '天', '都', '很', '忙', '。'], 'The manager is busy every day.', 'Manajernya setiap hari sibuk.'),
        },
        { kind: K.ChooseMeaning, word: '经理', options: ['经理', '老师', '医生'] },
        {
          kind: K.NewWord,
          word: '同事',
          example: say(['这些', '是', '我', '的', '新', '同事', '。'], 'These are my new colleagues.', 'Ini rekan kerja baru saya.'),
        },
        {
          kind: K.NewWord,
          word: '员',
          example: say(
            ['这', '两', '个', '星期', '，', '我', '也', '是', '公司', '的', '一', '员', '。'],
            'For these two weeks, I am one of the company team too.',
            'Dua minggu ini, saya juga anggota perusahaan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '工作日',
          example: say(['工作日', '我', '九', '点', '上班', '。'], 'On working days I start work at nine.', 'Pada hari kerja saya masuk jam sembilan.'),
        },
        { kind: K.Listen, word: '同事', options: ['同事', '同学', '事情'] },
        {
          kind: K.NewWord,
          word: '干',
          example: say(['你', '在', '公司', '干', '什么', '？'], 'What do you do at the company?', 'Kamu mengerjakan apa di perusahaan?'),
        },
        { kind: K.ChooseHanzi, word: '干', options: ['干', '千', '十'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '在', '中国', '公司', '的', '办公室', '帮忙', '。'],
            "I'm helping out in a Chinese company's office.",
            'Saya membantu di kantor perusahaan Tiongkok.',
          ),
          distractors: ['经理', '干'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '在', '公司', '干', '什么', '？'], 'What do you do at the company?', 'Kamu mengerjakan apa di perusahaan?'),
          options: [
            say(['我', '帮', '经理', '和', '同事', '做', '事', '。'], 'I help the manager and my colleagues with things.', 'Saya membantu manajer dan rekan kerja.'),
            say(['今天', '天气', '很', '好', '。'], 'The weather is nice today.', 'Cuaca hari ini bagus.'),
            say(['我', '家', '有', '一', '只', '猫', '。'], 'We have a cat at home.', 'Di rumah kami ada seekor kucing.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '几', '点', '上班', '？'], 'What time do you start work?', 'Kamu masuk kerja jam berapa?'),
          options: [
            say(['工作日', '九', '点', '上班', '。'], 'Nine o’clock on working days.', 'Jam sembilan pada hari kerja.'),
            say(['我', '的', '同事', '很', '好', '。'], 'My colleagues are nice.', 'Rekan kerja saya baik.'),
            say(['办公室', '很', '大', '。'], 'The office is big.', 'Kantornya besar.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '经理', options: ['jīnglǐ', 'jínglǐ', 'jìnglǐ'] },
        { kind: K.Speak, sentence: say(['这', '是', '我们', '的', '办公室', '。'], 'This is our office.', 'Ini kantor kami.') },
        { kind: K.Write, word: '办公室', char: '办' },
        { kind: K.Match, words: ['办公室', '经理', '同事', '工作日', '干'] },
      ],
    },
    {
      id: 'hsk3-u12-l2',
      title: { en: 'Meeting at a quarter past', id: 'Rapat jam seperempat' },
      teaches: ['会议', '开会', '会_meeting', '刻', '要求', '以上'],
      exercises: [
        {
          kind: K.NewWord,
          word: '会议',
          example: say(['今天', '下午', '有', '一', '个', '会议', '。'], 'There is a meeting this afternoon.', 'Sore ini ada rapat.'),
        },
        {
          kind: K.NewWord,
          word: '开会',
          example: say(['经理', '正在', '开会', '。'], 'The manager is in a meeting.', 'Manajer sedang rapat.'),
        },
        {
          kind: K.NewWord,
          word: '会_meeting',
          example: say(['我们', '开', '了', '一', '个', '小时', '的', '会_meeting', '。'], 'Our meeting lasted an hour.', 'Kami rapat selama satu jam.'),
        },
        { kind: K.ChooseMeaning, word: '会议', options: ['会议', '公司', '办公室'] },
        {
          kind: K.NewWord,
          word: '刻',
          example: say(['会议', '三', '点', '一', '刻', '开始', '。'], 'The meeting starts at a quarter past three.', 'Rapat mulai jam tiga lewat seperempat.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 160〕刻 "quarter of an hour"', id: '〔三级 160〕刻 "seperempat jam"' },
            pattern: '… 点 + 一刻 (15) / 三刻 (45)',
            rule: {
              en: '一刻 is fifteen minutes and 三刻 is forty-five, said after the hour. Half past is still 半.',
              id: '一刻 berarti lima belas menit dan 三刻 empat puluh lima menit, diucapkan setelah jam. Setengah tetap 半.',
            },
            examples: [
              say(['现在', '八', '点', '一', '刻', '。'], 'It is a quarter past eight.', 'Sekarang jam delapan lewat seperempat.'),
              say(['会议', '九', '点', '三', '刻', '结束', '。'], 'The meeting ends at a quarter to ten.', 'Rapat selesai jam sepuluh kurang seperempat.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '要求',
          example: say(['经理', '要求', '大家', '早', '一点儿', '来', '。'], 'The manager asks everyone to come a bit earlier.', 'Manajer meminta semua orang datang lebih awal.'),
        },
        {
          kind: K.NewWord,
          word: '以上',
          example: say(['这', '个', '会议', '要', '一', '个', '小时', '以上', '。'], 'This meeting will take more than an hour.', 'Rapat ini butuh lebih dari satu jam.'),
        },
        { kind: K.Listen, word: '刻', options: ['刻', '开', '看'] },
        {
          kind: K.Build,
          sentence: say(['会议', '下午', '两', '点', '一', '刻', '开始', '。'], 'The meeting starts at a quarter past two in the afternoon.', 'Rapat mulai jam dua lewat seperempat siang.'),
          distractors: ['以上', '要求'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['会议', '几', '点', '开始', '？'], 'What time does the meeting start?', 'Rapat mulai jam berapa?'),
          options: [
            say(['两', '点', '一', '刻', '。'], 'A quarter past two.', 'Jam dua lewat seperempat.'),
            say(['在', '办公室', '。'], 'In the office.', 'Di kantor.'),
            say(['我', '不', '去', '。'], "I'm not going.", 'Saya tidak pergi.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['经理', '在', '哪儿', '？'], 'Where is the manager?', 'Manajer di mana?'),
          options: [
            say(['他', '正在', '开会', '。'], 'He is in a meeting.', 'Dia sedang rapat.'),
            say(['他', '是', '我', '的', '同事', '。'], 'He is my colleague.', 'Dia rekan kerja saya.'),
            say(['一', '个', '小时', '以上', '。'], 'More than an hour.', 'Lebih dari satu jam.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '会议', options: ['huīyì', 'huíyì', 'huìyì'] },
        { kind: K.Speak, sentence: say(['经理', '要求', '大家', '早', '一点儿', '来', '。'], 'The manager asks everyone to come a bit earlier.', 'Manajer meminta semua orang datang lebih awal.') },
        { kind: K.Write, word: '会议', char: '议' },
        { kind: K.Match, words: ['会议', '开会', '刻', '要求', '以上'] },
      ],
    },
    {
      id: 'hsk3-u12-l3',
      title: { en: 'Emails and phone numbers', id: 'Surel dan nomor telepon' },
      teaches: ['邮件', '邮箱', '发', '号码', '开机', '关机'],
      exercises: [
        {
          kind: K.NewWord,
          word: '邮件',
          example: say(['我', '每', '天', '都', '看', '邮件', '。'], 'I read my emails every day.', 'Saya membaca surel setiap hari.'),
        },
        {
          kind: K.NewWord,
          word: '邮箱',
          example: say(['经理', '的', '邮箱', '里', '有', '很', '多', '邮件', '。'], "There are lots of emails in the manager's inbox.", 'Di kotak surel manajer ada banyak surel.'),
        },
        {
          kind: K.NewWord,
          word: '发',
          example: say(['我', '给', '经理', '发', '了', '一', '个', '邮件', '。'], 'I sent the manager an email.', 'Saya mengirim surel kepada manajer.'),
        },
        { kind: K.ChooseMeaning, word: '发', options: ['发', '写', '看'] },
        {
          kind: K.NewWord,
          word: '号码',
          example: say(['请', '告诉', '我', '你', '的', '手机', '号码', '。'], 'Please tell me your mobile number.', 'Tolong beri tahu nomor HP-mu.'),
        },
        {
          kind: K.NewWord,
          word: '开机',
          example: say(['电脑', '已经', '开机', '了', '。'], 'The computer is already switched on.', 'Komputernya sudah menyala.'),
        },
        {
          kind: K.NewWord,
          word: '关机',
          example: say(['开会', '的', '时候', '，', '请', '关机', '。'], 'Please switch off your phone during the meeting.', 'Waktu rapat, tolong matikan HP.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 205〕Verb + 到 / 住 / 走 / 上', id: '〔三级 205〕Kata kerja + 到 / 住 / 走 / 上' },
            pattern: '看到 · 记住 · 拿走 · 关上',
            rule: {
              en: 'These endings show the result: 到 = reached or got it, 住 = holds fast (remembered), 走 = taken away, 上 = closed or fixed in place.',
              id: 'Akhiran ini menunjukkan hasil: 到 = berhasil didapat, 住 = melekat (teringat), 走 = dibawa pergi, 上 = tertutup atau terpasang.',
            },
            examples: [
              say(['我', '看', '到', '你', '的', '邮件', '了', '。'], 'I got your email.', 'Saya sudah melihat surelmu.'),
              say(['我', '记', '住', '了', '他', '的', '号码', '。'], 'I have memorised his number.', 'Saya sudah hafal nomornya.'),
              say(['下班', '的', '时候', '，', '别', '忘', '了', '关', '上', '电脑', '。'], "When you finish work, don't forget to shut down the computer.", 'Waktu pulang kerja, jangan lupa matikan komputer.'),
            ],
          },
        },
        { kind: K.Listen, word: '号码', options: ['号码', '邮箱', '开机'] },
        {
          kind: K.Build,
          sentence: say(['我', '记', '住', '了', '经理', '的', '手机', '号码', '。'], "I've memorised the manager's mobile number.", 'Saya sudah hafal nomor HP manajer.'),
          distractors: ['邮箱', '关机'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '看', '到', '我', '的', '邮件', '了', '吗', '？'], 'Did you get my email?', 'Kamu sudah lihat surelku?'),
          options: [
            say(['看', '到', '了', '，', '谢谢', '！'], 'Yes, I got it. Thanks!', 'Sudah, terima kasih!'),
            say(['我', '喜欢', '吃', '饺子', '。'], 'I like eating dumplings.', 'Saya suka makan pangsit.'),
            say(['会议', '很', '长', '。'], 'The meeting is long.', 'Rapatnya lama.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '的', '手机', '号码', '是', '多少', '？'], 'What is your mobile number?', 'Nomor HP-mu berapa?'),
          options: [
            say(['零', '八', '一', '二', '三', '四', '五', '六', '七', '八', '。'], '0812345678.', '0812345678.'),
            say(['我', '的', '手机', '很', '新', '。'], 'My phone is new.', 'HP saya baru.'),
            say(['我', '在', '办公室', '。'], "I'm in the office.", 'Saya di kantor.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '邮件', options: ['yōujiàn', 'yóujiàn', 'yǒujiàn'] },
        { kind: K.Speak, sentence: say(['开会', '的', '时候', '，', '请', '关机', '。'], 'Please switch off your phone during the meeting.', 'Waktu rapat, tolong matikan HP.') },
        { kind: K.Write, word: '发', char: '发' },
        { kind: K.Match, words: ['邮件', '邮箱', '发', '号码', '开机'] },
      ],
    },
    {
      id: 'hsk3-u12-l4',
      title: { en: 'Two weeks at work', id: 'Dua minggu bekerja' },
      teaches: ['完成', '行', '休假', '以下'],
      exercises: [
        {
          kind: K.NewWord,
          word: '完成',
          example: say(['今天', '的', '工作', '我', '完成', '了', '。'], "I've finished today's work.", 'Pekerjaan hari ini sudah saya selesaikan.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 154〕Split verbs: 打开、看见、完成', id: '〔三级 154〕Kata kerja terpisah: 打开、看见、完成' },
            pattern: '打 + 得 / 不 + 开 · 看 + 得 / 不 + 见',
            rule: {
              en: 'Verbs like 打开 and 看见 are a verb plus a result. Put 得 (can) or 不 (cannot) between the two parts. 完成 works the same way.',
              id: 'Kata kerja seperti 打开 dan 看见 terdiri dari kata kerja dan hasilnya. Sisipkan 得 (bisa) atau 不 (tidak bisa) di antara kedua bagian. 完成 juga begitu.',
            },
            examples: [
              say(['我', '打', '不', '开', '电脑', '，', '你', '能', '帮', '我', '吗', '？'], "I can't get the computer open. Can you help me?", 'Saya tidak bisa membuka komputer, bisa bantu?'),
              say(['后面', '的', '同事', '看', '得', '见', '吗', '？'], 'Can the colleagues at the back see?', 'Rekan kerja di belakang bisa melihat?'),
              say(['我', '完成', '了', '经理', '要求', '的', '工作', '。'], 'I finished the work the manager asked for.', 'Saya sudah menyelesaikan pekerjaan yang diminta manajer.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '行',
          example: say(['明天', '早', '一点儿', '来', '，', '行', '吗', '？'], 'Come a bit earlier tomorrow, all right?', 'Besok datang lebih awal, boleh?'),
        },
        {
          kind: K.NewWord,
          word: '休假',
          example: say(['经理', '下', '个', '星期', '休假', '。'], 'The manager is on leave next week.', 'Manajer cuti minggu depan.'),
        },
        {
          kind: K.NewWord,
          word: '以下',
          example: say(['经理', '说', '，', '邮件', '要', '在', '一', '百', '个', '字', '以下', '。'], 'The manager says emails should be under a hundred characters.', 'Manajer bilang surel harus kurang dari seratus karakter.'),
        },
        { kind: K.ChooseMeaning, word: '以下', options: ['以下', '以上', '下面'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 212〕已经 + verb + time span + 了 "it has been …"', id: '〔三级 212〕已经 + kata kerja + lama waktu + 了 "sudah …"' },
            pattern: 'Subject + verb (+ place) + 已经 + time span + 了',
            rule: {
              en: 'To say how long it has been since something happened, put the time span after 已经 and end with 了.',
              id: 'Untuk mengatakan sudah berapa lama sejak sesuatu terjadi, letakkan lama waktu setelah 已经 dan akhiri dengan 了.',
            },
            examples: [
              say(['丽娜', '来', '公司', '已经', '两', '个', '星期', '了', '。'], "It's been two weeks since Rina came to the company.", 'Rina sudah dua minggu di perusahaan.'),
              say(['经理', '休假', '已经', '三', '天', '了', '。'], 'The manager has been on leave for three days.', 'Manajer sudah cuti tiga hari.'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 165〕就 "only" and 一共 "altogether"', id: '〔三级 165〕就 "hanya" dan 一共 "semuanya"' },
            pattern: '就 + one person / thing · 一共 + number',
            rule: {
              en: '就 before a noun can mean "only that one". 一共 adds everything up before a total.',
              id: '就 sebelum kata benda bisa berarti "hanya itu". 一共 menjumlahkan semuanya sebelum angka total.',
            },
            examples: [
              say(['办公室', '里', '就', '经理', '一', '个', '人', '。'], 'Only the manager is in the office.', 'Di kantor hanya ada manajer seorang.'),
              say(['我们', '公司', '一共', '有', '三', '十', '个', '人', '。'], 'Our company has thirty people altogether.', 'Perusahaan kami seluruhnya ada tiga puluh orang.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['丽娜', '来', '公司', '已经', '两', '个', '星期', '了', '。'], "It's been two weeks since Rina came to the company.", 'Rina sudah dua minggu di perusahaan.'),
          distractors: ['休假', '行'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['明天', '早上', '八', '点', '来', '，', '行', '吗', '？'], 'Can you come at eight tomorrow morning?', 'Besok pagi jam delapan datang, bisa?'),
          options: [
            say(['行', '，', '我', '八', '点', '到', '。'], "OK, I'll be there at eight.", 'Bisa, saya sampai jam delapan.'),
            say(['邮件', '在', '邮箱', '里', '。'], 'The email is in the inbox.', 'Surelnya di kotak surel.'),
            say(['他', '休假', '了', '。'], 'He is on leave.', 'Dia sedang cuti.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['经理', '在', '办公室', '吗', '？'], 'Is the manager in the office?', 'Manajer ada di kantor?'),
          options: [
            say(['不', '在', '，', '他', '这', '个', '星期', '休假', '。'], "No, he's on leave this week.", 'Tidak, minggu ini dia cuti.'),
            say(['这', '是', '我', '的', '号码', '。'], 'This is my number.', 'Ini nomor saya.'),
            say(['会议', '很', '长', '。'], 'The meeting is long.', 'Rapatnya lama.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '休假', options: ['xiūjià', 'xiújià', 'xiǔjià'] },
        { kind: K.Speak, sentence: say(['今天', '的', '工作', '我', '都', '完成', '了', '。'], "I've finished all of today's work.", 'Semua pekerjaan hari ini sudah saya selesaikan.') },
        { kind: K.Write, word: '完成', char: '成' },
        { kind: K.Match, words: ['完成', '行', '休假', '以下', '会_meeting'] },
      ],
    },
    HSK3_U12_TEXT,
    {
      id: 'hsk3-u12-l5',
      title: { en: 'Review: a week at the office', id: 'Ulangan: seminggu di kantor' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '同事', options: ['同事', '经理', '同学'] },
        { kind: K.Listen, word: '开会', options: ['开会', '开机', '关机'] },
        { kind: K.ChooseHanzi, word: '邮箱', options: ['邮箱', '邮件', '号码'] },
        {
          kind: K.Build,
          sentence: say(['工作日', '我们', '九', '点', '一', '刻', '开会', '。'], 'On working days we meet at a quarter past nine.', 'Pada hari kerja kami rapat jam sembilan lewat seperempat.'),
          distractors: ['以下', '员'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '想', '干', '什么', '工作', '？'], 'What kind of work would you like to do?', 'Kamu ingin melakukan pekerjaan apa?'),
          options: [
            say(['我', '想', '在', '中国', '公司', '工作', '。'], "I'd like to work at a Chinese company.", 'Saya ingin bekerja di perusahaan Tiongkok.'),
            say(['我', '的', '邮箱', '是', '新', '的', '。'], 'My email address is new.', 'Alamat surel saya baru.'),
            say(['现在', '三', '点', '一', '刻', '。'], 'It is a quarter past three.', 'Sekarang jam tiga lewat seperempat.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['星期', '五', '有', '会议', '吗', '？'], 'Is there a meeting on Friday? (reading the schedule)', 'Hari Jumat ada rapat? (membaca jadwal)'),
          options: [
            say(['有', '，', '下午', '两', '点', '开会', '。'], 'Yes, a meeting at two in the afternoon.', 'Ada, rapat jam dua siang.'),
            say(['我', '的', '号码', '是', '新', '的', '。'], 'My number is new.', 'Nomor saya baru.'),
            say(['他', '是', '经理', '。'], 'He is the manager.', 'Dia manajernya.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['下班', '的', '时候', '，', '别', '忘', '了', '关', '上', '电脑', '。'], "When you finish work, don't forget to shut down the computer.", 'Waktu pulang kerja, jangan lupa matikan komputer.'),
          distractors: ['开机', '发'],
        },
        { kind: K.Tone, word: '号码', options: ['hāomǎ', 'háomǎ', 'hàomǎ'] },
        { kind: K.Speak, sentence: say(['我', '来', '公司', '已经', '两', '个', '星期', '了', '。'], "It's been two weeks since I came to the company.", 'Saya sudah dua minggu di perusahaan.') },
        { kind: K.Write, word: '员', char: '员' },
        { kind: K.Match, words: ['办公室', '邮件', '会议', '工作日', '同事'] },
      ],
    },
  ],
};
