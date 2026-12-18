import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** U21_TEXT is the short text of the unit's reading & writing lesson. */
const U21_TEXT: Passage = {
  title: { en: 'A busy Saturday', id: 'Sabtu yang sibuk' },
  lines: [
    { sentence: say(['上', '个', '星期', '六', '，', '丽娜', '有', '很', '多', '事情', '要', '办', '。'], 'Last Saturday Rina had a lot of errands to run.', 'Sabtu lalu Rina punya banyak urusan.') },
    { sentence: say(['她', '先', '去', '银行', '办理', '银行卡', '，', '银行', '里', '的', '人', '很', '多', '，', '她', '排', '了', '半', '个', '小时', '的', '队', '。'], 'First she went to the bank to get a bank card. It was crowded, and she queued for half an hour.', 'Pertama dia ke bank untuk membuat kartu bank. Banknya ramai, dan dia mengantre setengah jam.') },
    { sentence: say(['银行', '的', '人', '让', '她', '写', '了', '一', '张', '表格', '，', '还', '要', '看', '她', '的', '护照', '。'], 'The clerk had her fill in a form and also asked to see her passport.', 'Petugas memintanya mengisi formulir dan juga ingin melihat paspornya.') },
    { sentence: say(['办', '完', '以后', '，', '她', '又', '存', '了', '一些', '钱', '。'], 'When it was done, she also deposited some money.', 'Setelah selesai, dia juga menabung sedikit uang.') },
    { sentence: say(['然后', '她', '去', '寄', '东西', '，', '她', '给', '妈妈', '寄', '了', '一些', '中国', '茶', '。'], 'Then she went to send a parcel: some Chinese tea for her mum.', 'Lalu dia pergi mengirim paket: teh Tiongkok untuk ibunya.') },
    { sentence: say(['寄', '到', '雅加达', '的', '费用', '比', '她', '想', '的', '高', '，', '可是', '她', '觉得', '妈妈', '会', '很', '高兴', '。'], 'Sending it to Jakarta cost more than she expected, but she thought her mum would be very happy.', 'Biaya kirim ke Jakarta lebih mahal dari dugaannya, tapi dia yakin ibunya akan senang.') },
    { sentence: say(['她', '家', '的', '空调', '不', '能', '用', '了', '，', '早上', '她', '接', '到', '一', '个', '通知', '，', '师傅', '下午', '两', '点', '要', '上门', '检查', '。'], 'Her air conditioner had stopped working; in the morning she got a notice that a repairman would come at two to check it.', 'AC di rumahnya rusak; pagi dia menerima pemberitahuan bahwa tukang akan datang jam dua untuk memeriksanya.') },
    { sentence: say(['师傅', '来', '了', '以后', '，', '看', '了', '看', '说明书', '，', '一会儿', '空调', '就', '能', '用', '了', '。'], 'The repairman came, looked at the manual, and soon the air conditioner worked again.', 'Tukang datang, melihat buku petunjuk, dan tak lama AC bisa dipakai lagi.') },
    { sentence: say(['丽娜', '对', '师傅', '说', '麻烦', '您', '了', '，', '师傅', '说', '不必', '客气', '。'], 'Rina thanked the repairman for his trouble, and he said there was no need.', 'Rina berterima kasih karena sudah merepotkan, dan tukang bilang tidak usah sungkan.') },
    { sentence: say(['晚上', '，', '她', '给', '妈妈', '回信', '，', '告诉', '妈妈', '自己', '这个', '月', '的', '收入', '和', '费用', '。'], 'In the evening she wrote back to her mum, telling her about this month\'s income and costs.', 'Malamnya dia membalas surat ibunya, menceritakan pemasukan dan pengeluarannya bulan ini.') },
    { sentence: say(['她', '算', '一', '算', '，', '发现', '这个', '月', '还', '剩', '下', '不', '少', '钱', '，', '她', '很', '满意', '。'], 'She did the sums: she still had a fair amount left this month, and she was pleased.', 'Dia menghitung: bulan ini masih tersisa cukup banyak uang, dan dia puas.') },
  ],
};

/** U21_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U21_TALK: Passage = {
  title: { en: 'At the post office', id: 'Di kantor pos' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '拿', '着', '这么', '大', '的', '盒子', '，', '要', '去', '哪儿', '？'], 'Rina, where are you going with such a big box?', 'Rina, mau ke mana bawa kotak sebesar itu?') },
    { speaker: Character.Rina, sentence: say(['我', '要', '去', '寄', '东西', '，', '给', '我', '妈妈', '寄', '一些', '茶', '。'], 'I\'m going to post it: some tea for my mum.', 'Aku mau mengirim paket, teh untuk ibuku.') },
    { speaker: Character.Li, sentence: say(['寄', '到', '印度尼西亚', '要', '多', '长', '时间', '？'], 'How long does it take to Indonesia?', 'Berapa lama sampai ke Indonesia?') },
    { speaker: Character.Rina, sentence: say(['大概', '一', '个', '星期', '。', '要是', '寄', '快', '一点儿', '的', '，', '费用', '就', '高', '很', '多', '。'], 'About a week. If you send it faster, it costs a lot more.', 'Sekitar seminggu. Kalau mau lebih cepat, biayanya jauh lebih mahal.') },
    { speaker: Character.Li, sentence: say(['那', '你', '打算', '怎么', '寄', '？'], 'So how are you going to send it?', 'Jadi kamu mau kirim yang mana?') },
    { speaker: Character.Rina, sentence: say(['我', '妈妈', '不', '着急', '，', '我', '寄', '便宜', '的', '就', '是', '了', '。'], 'My mum isn\'t in a hurry, so I\'ll just send it the cheap way.', 'Ibuku tidak buru-buru, jadi aku kirim yang murah saja.') },
    { speaker: Character.Li, sentence: say(['寄', '完', '东西', '，', '我们', '一起', '去', '吃', '饭', '吧', '。'], 'After you\'ve posted it, let\'s go and eat together.', 'Setelah mengirim paket, ayo kita makan bersama.') },
    { speaker: Character.Rina, sentence: say(['好', '啊', '，', '不过', '我', '下午', '两', '点', '得_dei', '在', '家', '，', '师傅', '要', '上门', '检查', '空调', '。'], 'Sure, but I have to be home at two: a repairman is coming to check the air conditioner.', 'Boleh, tapi jam dua aku harus di rumah, tukang mau datang memeriksa AC.') },
  ],
};
/**
 * HSK4_UNIT21 teaches running errands with 2025 level 1–3 words and this
 * unit's level-4 words (plus 要是 and 否则 from units 10 and 13). Grammar:
 * 〔四级 332〕……，好……, 〔四级 327〕要是……，（就）……，否则……, 〔四级 288〕X 就是了.
 * Story: Rina opens a bank card, sends a parcel home to Jakarta, has a repairman
 * check the air conditioner in her rented flat, and writes back to her mum about money.
 * All text is original.
 */
export const HSK4_UNIT21: Unit = {
  id: 'hsk4-u21',
  level: 4,
  title: { en: 'Running errands', id: 'Mengurus keperluan' },
  scene: {
    en: 'Rina goes to the bank, sends a parcel home and gets the air conditioner fixed',
    id: 'Rina pergi ke bank, mengirim paket ke rumah, dan memperbaiki AC',
  },
  goal: {
    en: 'I can run errands: queue at a bank, fill in a form, send a parcel and get something repaired.',
    id: 'Saya bisa mengurus keperluan: antre di bank, mengisi formulir, mengirim paket, dan meminta tukang memperbaiki barang.',
  },
  emblem: '办事',
  lessons: [
    {
      id: 'hsk4-u21-l1',
      title: { en: 'Queuing at the bank', id: 'Mengantre di bank' },
      teaches: ['办事', '排队', '存', '取', '办理', '顺序'],
      exercises: [
        {
          kind: K.NewWord,
          word: '办事',
          example: say(
            ['今天', '我', '要', '去', '银行', '办事', '。'],
            'I need to go to the bank to get something done today.',
            'Hari ini saya harus ke bank untuk mengurus keperluan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '排队',
          example: say(
            ['银行', '里', '人', '很', '多', '，', '大家', '都', '在', '排队', '。'],
            'There are lots of people in the bank, and everyone is queuing.',
            'Di bank banyak orang, semuanya sedang mengantre.',
          ),
        },
        { kind: K.Listen, word: '排队', options: ['排队', '办事', '一下'] },
        {
          kind: K.NewWord,
          word: '存',
          example: say(
            ['我', '想', '存', '一', '千', '块', '钱', '。'],
            'I would like to deposit one thousand yuan.',
            'Saya mau menabung seribu yuan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '取',
          example: say(
            ['我', '要', '取', '五', '百', '块', '钱', '。'],
            'I want to withdraw five hundred yuan.',
            'Saya mau menarik lima ratus yuan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '取', options: ['取', '存', '去'] },
        {
          kind: K.NewWord,
          word: '办理',
          example: say(
            ['我', '想', '办理', '一', '张', '银行卡', '。'],
            'I would like to open a bank card.',
            'Saya mau membuat satu kartu bank.',
          ),
        },
        {
          kind: K.NewWord,
          word: '顺序',
          example: say(
            ['先', '排队', '，', '再', '办事', '，', '这', '是', '银行', '的', '顺序', '。'],
            'First queue, then do your business: that is the order at the bank.',
            'Antre dulu, baru urus keperluan: itu urutan di bank.',
          ),
        },
        { kind: K.ChooseHanzi, word: '顺序', options: ['顺序', '办理', '银行'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 332〕 ……，好…… "so that"', id: '〔四级 332〕 ……，好…… "supaya"' },
            pattern: 'what you do，好 + what it makes possible',
            rule: {
              en: 'At the start of the second clause, 好 means "so that (it is easy to)". The first clause says what you do; the second says what that lets you or someone else do: 早点儿来，好早点儿办完 "come early so you can finish early".',
              id: 'Di awal klausa kedua, 好 berarti "supaya (mudah)". Klausa pertama menyatakan apa yang dilakukan; klausa kedua menyatakan apa yang jadi bisa dilakukan: 早点儿来，好早点儿办完 "datang lebih awal supaya cepat selesai".',
            },
            examples: [
              say(
                ['我们', '早', '一点儿', '去', '排队', '，', '好', '早', '一点儿', '办', '完', '。'],
                "Let's go and queue a bit earlier so we can finish a bit earlier.",
                'Ayo antre lebih awal supaya lebih cepat selesai.',
              ),
              say(
                ['我', '每', '个', '月', '存', '一点儿', '钱', '，', '好', '让', '妈妈', '放心', '。'],
                'I save a little money every month so that Mum does not worry.',
                'Setiap bulan saya menabung sedikit supaya Ibu tenang.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '八', '点', '就', '到', '了', '，', '好', '先', '排队', '。'],
            'Rina arrived at eight so that she could queue first.',
            'Rina sudah tiba jam delapan supaya bisa antre lebih dulu.',
          ),
          distractors: ['号码', '呢'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '去', '银行', '办', '什么', '？'], 'What are you doing at the bank?', 'Kamu ke bank mau mengurus apa?'),
          options: [
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['我', '去', '存', '钱', '，', '还', '要', '办理', '一', '张', '卡', '。'], 'I am depositing money, and I also want to open a card.', 'Saya mau menabung, dan juga membuat satu kartu.'),
            say(['我', '喜欢', '吃', '米饭', '。'], 'I like eating rice.', 'Saya suka makan nasi.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '排队', options: ['páiduì', 'pàiduì', 'páiduī'] },
        {
          kind: K.Speak,
          sentence: say(['先', '排队', '，', '再', '办事', '。'], 'Queue first, then do your business.', 'Antre dulu, baru urus keperluan.'),
        },
        { kind: K.Write, word: '存', char: '存' },
        { kind: K.Match, words: ['办事', '排队', '存', '取', '办理'] },
      ],
    },
    {
      id: 'hsk4-u21-l2',
      title: { en: 'Forms and fees', id: 'Formulir dan biaya' },
      teaches: ['表格', '表', '证明', '会员', '费', '费用'],
      exercises: [
        {
          kind: K.NewWord,
          word: '表格',
          example: say(
            ['办', '银行卡', '要', '写', '一', '张', '表格', '。'],
            'To open a bank card you have to fill in a form.',
            'Untuk membuat kartu bank harus mengisi satu formulir.',
          ),
        },
        {
          kind: K.NewWord,
          word: '表',
          example: say(
            ['这', '张', '表', '上', '要', '写', '你', '的', '名字', '和', '电话', '。'],
            'Your name and phone number go on this form.',
            'Di formulir ini harus ditulis nama dan nomor teleponmu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '表格', options: ['表格', '银行卡', '号码'] },
        {
          kind: K.NewWord,
          word: '证明',
          example: say(
            ['请', '带', '上', '护照', '，', '证明', '你', '是', '谁', '。'],
            'Please bring your passport to prove who you are.',
            'Tolong bawa paspor untuk membuktikan siapa kamu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '会员',
          example: say(
            ['我', '是', '这', '家', '超市', '的', '会员', '。'],
            'I am a member of this supermarket.',
            'Saya anggota supermarket ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '费',
          example: say(
            ['这个', '月', '的', '电', '费', '是', '两', '百', '块', '。'],
            "This month's electricity bill is two hundred yuan.",
            'Tagihan listrik bulan ini dua ratus yuan.',
          ),
        },
        { kind: K.Listen, word: '费', options: ['费', '飞', '会'] },
        {
          kind: K.NewWord,
          word: '费用',
          example: say(
            ['办理', '这', '张', '卡', '没有', '费用', '。'],
            'There is no charge for opening this card.',
            'Membuat kartu ini tidak ada biayanya.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['办', '会员', '卡', '没有', '费用', '。'],
            'There is no charge for a membership card.',
            'Membuat kartu anggota tidak ada biayanya.',
          ),
          distractors: ['表格', '吧'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '带', '护照', '了', '吗', '？', '银行', '要', '证明', '。'],
            'Did you bring your passport? The bank needs proof.',
            'Kamu bawa paspor? Bank perlu bukti.',
          ),
          options: [
            say(['我', '想', '喝', '茶', '。'], 'I would like some tea.', 'Saya mau minum teh.'),
            say(['今天', '星期', '一', '。'], 'Today is Monday.', 'Hari ini hari Senin.'),
            say(['带', '了', '，', '在', '这儿', '。'], 'Yes, here it is.', 'Bawa, ini dia.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '费用', options: ['fèiyong', 'fēiyong', 'féiyong'] },
        {
          kind: K.Speak,
          sentence: say(['办理', '这', '张', '卡', '没有', '费用', '。'], 'There is no charge for opening this card.', 'Membuat kartu ini tidak ada biayanya.'),
        },
        { kind: K.Write, word: '表', char: '表' },
        { kind: K.Match, words: ['表格', '表', '证明', '会员', '费用'] },
      ],
    },
    {
      id: 'hsk4-u21-l3',
      title: { en: 'A parcel for home', id: 'Paket untuk rumah' },
      teaches: ['寄', '数', '数量', '算', '说明', '说明书'],
      exercises: [
        {
          kind: K.NewWord,
          word: '寄',
          example: say(
            ['丽娜', '要', '给', '家', '寄', '一些', '东西', '。'],
            'Rina wants to send some things home.',
            'Rina mau mengirim beberapa barang ke rumah.',
          ),
        },
        { kind: K.Listen, word: '寄', options: ['寄', '几', '七'] },
        {
          kind: K.NewWord,
          word: '数',
          example: say(
            ['你', '数', '一下', '，', '一共', '有', '几', '本', '书', '？'],
            'Count them: how many books are there altogether?',
            'Coba hitung, semuanya ada berapa buku?',
          ),
        },
        {
          kind: K.NewWord,
          word: '数量',
          example: say(
            ['请', '写', '上', '东西', '的', '数量', '。'],
            'Please write down how many items there are.',
            'Tolong tulis jumlah barangnya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '数', options: ['数', '寄', '写'] },
        {
          kind: K.NewWord,
          word: '算',
          example: say(
            ['你', '算', '一下', '，', '寄', '这些', '书', '要', '多少', '钱', '？'],
            'Work it out: how much does it cost to send these books?',
            'Coba hitung, mengirim buku-buku ini berapa biayanya?',
          ),
        },
        {
          kind: K.NewWord,
          word: '说明',
          example: say(
            ['请', '你', '说明', '一下', '，', '里面', '是', '什么', '东西', '。'],
            'Please explain what is inside.',
            'Tolong jelaskan, isinya barang apa.',
          ),
        },
        {
          kind: K.NewWord,
          word: '说明书',
          example: say(
            ['这', '是', '新', '手机', '的', '说明书', '。'],
            "This is the new phone's instruction manual.",
            'Ini buku petunjuk ponsel baru.',
          ),
        },
        { kind: K.ChooseHanzi, word: '说明', options: ['说明', '说明书', '数量'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 327〕 要是……，就……，否则…… "if … then …, otherwise …"', id: '〔四级 327〕 要是……，就……，否则…… "kalau … maka …, kalau tidak …"' },
            pattern: '要是 + condition，（就）+ what to do，否则 + what happens if not',
            rule: {
              en: '要是 means "if". The middle part (often with 就) says what you should do; 否则 "otherwise" then says what will happen if you do not: 要是想快点儿寄到，就今天寄，否则要等到下个星期.',
              id: '要是 berarti "kalau". Bagian tengah (sering dengan 就) menyatakan apa yang sebaiknya dilakukan; 否则 "kalau tidak" lalu menyatakan akibatnya kalau tidak dilakukan: 要是想快点儿寄到，就今天寄，否则要等到下个星期.',
            },
            examples: [
              say(
                ['要是', '你', '想', '快', '一点儿', '寄', '到', '，', '就', '今天', '寄', '，', '否则', '要', '等', '到', '下', '个', '星期', '。'],
                'If you want it to arrive sooner, send it today; otherwise you will have to wait until next week.',
                'Kalau mau cepat sampai, kirim hari ini; kalau tidak, harus menunggu sampai minggu depan.',
              ),
              say(
                ['要是', '你', '想', '办', '卡', '，', '就', '带', '上', '护照', '，', '否则', '银行', '不', '给', '你', '办', '。'],
                'If you want to open a card, bring your passport; otherwise the bank will not do it for you.',
                'Kalau mau membuat kartu, bawa paspor; kalau tidak, bank tidak akan membuatkannya.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '给', '弟弟', '寄', '了', '一', '个', '新', '手机', '。'],
            'I sent my younger brother a new phone.',
            'Saya mengirim ponsel baru untuk adik laki-laki saya.',
          ),
          distractors: ['数量', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['寄', '这些', '东西', '要', '多少', '钱', '？'], 'How much does it cost to send these things?', 'Mengirim barang-barang ini berapa biayanya?'),
          options: [
            say(['我', '算', '一下', '，', '一共', '一', '百', '块', '。'], "Let me work it out: one hundred yuan altogether.", 'Saya hitung dulu, semuanya seratus yuan.'),
            say(['我', '叫', '李明', '。'], 'My name is Li Ming.', 'Nama saya Li Ming.'),
            say(['明天', '是', '星期', '六', '。'], 'Tomorrow is Saturday.', 'Besok hari Sabtu.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '算', options: ['suàn', 'suān', 'suǎn'] },
        {
          kind: K.Speak,
          sentence: say(['你', '算', '一下', '，', '一共', '多少', '钱', '？'], 'Work it out: how much is it altogether?', 'Coba hitung, semuanya berapa?'),
        },
        { kind: K.Write, word: '寄', char: '寄' },
        { kind: K.Match, words: ['寄', '数', '数量', '算', '说明书'] },
      ],
    },
    {
      id: 'hsk4-u21-l4',
      title: { en: 'The repairman comes', id: 'Tukang datang ke rumah' },
      teaches: ['通知', '师傅', '上门', '麻烦', '打扰', '不必'],
      exercises: [
        {
          kind: K.NewWord,
          word: '通知',
          example: say(
            ['我', '收到', '了', '一', '个', '通知', '，', '明天', '有', '人', '来', '看', '空调', '。'],
            'I got a notice: someone is coming to look at the air conditioner tomorrow.',
            'Saya menerima pemberitahuan: besok ada orang datang memeriksa AC.',
          ),
        },
        {
          kind: K.NewWord,
          word: '师傅',
          example: say(
            ['师傅', '，', '我', '家', '的', '空调', '不', '能', '用', '了', '。'],
            'Excuse me (sir), the air conditioner at my place has stopped working.',
            'Pak, AC di rumah saya tidak bisa dipakai lagi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '上门',
          example: say(['师傅', '明天', '上午', '上门', '。'], 'The repairman will come round tomorrow morning.', 'Tukangnya datang ke rumah besok pagi.'),
        },
        { kind: K.ChooseMeaning, word: '师傅', options: ['师傅', '老师', '医生'] },
        {
          kind: K.NewWord,
          word: '麻烦',
          example: say(
            ['麻烦', '您', '明天', '上午', '来', '一下', '。'],
            'Could I trouble you to come by tomorrow morning?',
            'Maaf merepotkan, tolong datang besok pagi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '打扰',
          example: say(['对不起', '，', '打扰', '一下', '。'], 'Sorry, excuse me for interrupting.', 'Maaf, permisi sebentar.'),
        },
        { kind: K.Listen, word: '打扰', options: ['打扰', '打算', '麻烦'] },
        {
          kind: K.NewWord,
          word: '不必',
          example: say(
            ['你', '不必', '着急', '，', '师傅', '马上', '就', '到', '。'],
            'No need to worry: the repairman will be here any minute.',
            'Tidak perlu cemas, tukangnya sebentar lagi datang.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 288〕 X 就是了 "just do X"', id: '〔四级 288〕 X 就是了 "cukup lakukan X"' },
            pattern: 'verb phrase + 就是了',
            rule: {
              en: 'Put 就是了 at the end of a sentence to say "just do X, and that will be fine". It reassures the listener that nothing more is needed: 你在家等就是了 "just wait at home".',
              id: 'Taruh 就是了 di akhir kalimat untuk berkata "cukup lakukan X, beres". Ini menenangkan pendengar bahwa tidak perlu apa-apa lagi: 你在家等就是了 "cukup tunggu di rumah".',
            },
            examples: [
              say(
                ['你', '不必', '来', '，', '在', '家', '等', '就', '是', '了', '。'],
                'You need not come; just wait at home.',
                'Kamu tidak perlu datang, cukup tunggu di rumah.',
              ),
              say(
                ['有', '问题', '给', '我', '打', '电话', '就', '是', '了', '。'],
                'If there is a problem, just give me a call.',
                'Kalau ada masalah, telepon saya saja.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['麻烦', '您', '明天', '上门', '看', '一下', '。'],
            'Could I trouble you to come round and have a look tomorrow?',
            'Maaf merepotkan, tolong besok datang ke rumah untuk melihatnya.',
          ),
          distractors: ['不必', '吧'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['师傅', '什么', '时候', '来', '？'], 'When is the repairman coming?', 'Kapan tukangnya datang?'),
          options: [
            say(['我', '很', '喜欢', '这', '本', '书', '。'], 'I really like this book.', 'Saya suka sekali buku ini.'),
            say(['通知', '上', '说', '明天', '上午', '上门', '。'], 'The notice says he will come round tomorrow morning.', 'Di pemberitahuan tertulis besok pagi datang ke rumah.'),
            say(['他', '是', '我', '朋友', '。'], 'He is my friend.', 'Dia teman saya.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '师傅', options: ['shīfu', 'shīfù', 'shífu'] },
        {
          kind: K.Speak,
          sentence: say(['你', '在', '家', '等', '就', '是', '了', '。'], 'Just wait at home.', 'Cukup tunggu di rumah.'),
        },
        { kind: K.Write, word: '上门', char: '门' },
        { kind: K.Match, words: ['通知', '师傅', '上门', '麻烦', '打扰'] },
      ],
    },
    {
      id: 'hsk4-u21-l5',
      title: { en: 'A letter about money', id: 'Surat tentang uang' },
      teaches: ['收入', '省', '剩', '回信'],
      exercises: [
        {
          kind: K.NewWord,
          word: '收入',
          example: say(
            ['爸爸', '和', '妈妈', '都', '有', '收入', '。'],
            'Dad and Mum both have an income.',
            'Ayah dan Ibu sama-sama punya penghasilan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '省',
          example: say(
            ['我', '每', '天', '自己', '做', '饭', '，', '能', '省', '很', '多', '钱', '。'],
            'I cook for myself every day, so I can save a lot of money.',
            'Setiap hari saya masak sendiri, jadi bisa menghemat banyak uang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '剩',
          example: say(
            ['这个', '月', '还', '剩', '五', '百', '块', '钱', '。'],
            'There are still five hundred yuan left this month.',
            'Bulan ini masih tersisa lima ratus yuan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '省', options: ['省', '剩', '收入'] },
        {
          kind: K.NewWord,
          word: '回信',
          example: say(
            ['妈妈', '给', '我', '写', '了', '一', '封', '信', '，', '我', '马上', '回信', '。'],
            'Mum wrote me a letter, and I wrote back straight away.',
            'Ibu menulis surat untuk saya, dan saya langsung membalasnya.',
          ),
        },
        { kind: K.Listen, word: '剩', options: ['剩', '省', '上'] },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            [
              '银行', '通知', '。', '办理', '银行卡', '要', '带', '护照', '。', '先', '排队', '，', '再', '写', '表格', '。',
              '办理', '没有', '费用', '。', '办', '银行卡', '要', '带', '什么', '？',
            ],
            'Bank notice. To open a bank card, bring your passport. Queue first, then fill in the form. There is no charge. What do you need to bring to open a bank card?',
            'Pemberitahuan bank. Untuk membuat kartu bank, bawa paspor. Antre dulu, lalu isi formulir. Tidak ada biaya. Untuk membuat kartu bank harus membawa apa?',
          ),
          options: [
            say(['要', '带', '一', '千', '块', '钱', '。'], 'One thousand yuan.', 'Seribu yuan.'),
            say(['要', '带', '护照', '。'], 'Your passport.', 'Paspor.'),
            say(['要', '带', '说明书', '。'], 'An instruction manual.', 'Buku petunjuk.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['这个', '月', '我', '省', '了', '三', '百', '块', '钱', '。'],
            'This month I saved three hundred yuan.',
            'Bulan ini saya menghemat tiga ratus yuan.',
          ),
          distractors: ['回信', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '这个', '月', '还', '剩', '多少', '钱', '？'], 'How much money do you have left this month?', 'Bulan ini uangmu masih sisa berapa?'),
          options: [
            say(['还', '剩', '两', '百', '块', '。'], 'Two hundred yuan left.', 'Masih sisa dua ratus yuan.'),
            say(['我', '有', '一', '个', '弟弟', '。'], 'I have a younger brother.', 'Saya punya satu adik laki-laki.'),
            say(['我', '在', '北京', '。'], 'I am in Beijing.', 'Saya di Beijing.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '收入', options: ['shōurù', 'shòurù', 'shōurú'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '每', '天', '自己', '做', '饭', '，', '能', '省', '很', '多', '钱', '。'],
            'I cook for myself every day, so I can save a lot of money.',
            'Setiap hari saya masak sendiri, jadi bisa menghemat banyak uang.',
          ),
        },
        { kind: K.Write, word: '省', char: '省' },
        { kind: K.Match, words: ['收入', '省', '剩', '回信', '存'] },
      ],
    },
    {
      id: 'hsk4-u21-text',
      title: { en: 'Reading & writing: a busy Saturday', id: 'Membaca & menulis: Sabtu yang sibuk' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U21_TEXT },
        { kind: K.ReadPassage, passage: U21_TEXT, question: { prompt: say(['丽娜', '在', '银行', '做', '了', '什么', '？'], 'What did Rina do at the bank?', 'Apa yang Rina lakukan di bank?'), options: [say(['寄', '了', '一些', '茶'], 'She sent some tea', 'Mengirim teh'),
          say(['办理', '了', '银行卡'], 'She got a bank card', 'Membuat kartu bank'),
          say(['检查', '了', '空调'], 'She had the air conditioner checked', 'Memeriksa AC'),
          say(['给', '妈妈', '回信'], 'She wrote back to her mum', 'Membalas surat ibu')], answer: 1 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U21_TEXT, question: { prompt: say(['寄', '东西', '的', '费用', '怎么样', '？'], 'What about the cost of sending the parcel?', 'Bagaimana biaya kirim paketnya?'), options: [say(['很', '便宜'], 'It was cheap', 'Murah'),
          say(['不', '要', '钱'], 'It was free', 'Gratis'),
          say(['比', '她', '想', '的', '高'], 'Higher than she expected', 'Lebih mahal dari dugaannya'),
          say(['妈妈', '给', '她', '钱', '了'], 'Her mum paid', 'Ibunya yang membayar')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U21_TEXT, question: { prompt: say(['下面', '哪个', '是', '对', '的', '？'], 'Which is true?', 'Mana yang benar?'), options: [say(['师傅', '检查', '了', '一', '天'], 'The repairman took all day', 'Tukang butuh seharian'),
          say(['丽娜', '这个', '月', '没有', '钱', '了'], 'Rina has no money left this month', 'Uang Rina habis bulan ini'),
          say(['银行', '里', '人', '很', '少'], 'There were few people at the bank', 'Bank sepi'),
          say(['丽娜', '这个', '月', '还', '剩', '下', '不', '少', '钱'], 'Rina still has a fair amount left this month', 'Uang Rina bulan ini masih cukup banyak')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U21_TALK, question: { prompt: say(['丽娜', '为什么', '不', '寄', '快', '一点儿', '的', '？'], 'Why doesn\'t Rina send it the fast way?', 'Kenapa Rina tidak mengirim yang cepat?'), options: [say(['不', '能', '寄', '快', '的'], 'The post office doesn\'t offer it', 'Kantor pos tidak melayani'),
          say(['妈妈', '不', '着急', '，', '快', '的', '费用', '高'], 'Her mum isn\'t in a hurry and fast costs more', 'Ibunya tidak buru-buru dan yang cepat mahal'),
          say(['她', '没有', '带', '钱'], 'She didn\'t bring money', 'Dia tidak bawa uang'),
          say(['茶', '不', '能', '寄'], 'Tea can\'t be posted', 'Teh tidak boleh dikirim')], answer: 1 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U21_TALK, question: { prompt: say(['丽娜', '下午', '两', '点', '要', '做', '什么', '？'], 'What does Rina have to do at two?', 'Apa yang harus Rina lakukan jam dua?'), options: [say(['去', '银行', '办事'], 'Go to the bank', 'Ke bank'),
          say(['去', '寄', '东西'], 'Go to the post office', 'Ke kantor pos'),
          say(['给', '妈妈', '打电话'], 'Phone her mum', 'Menelepon ibu'),
          say(['在', '家', '等', '师傅', '检查', '空调'], 'Wait at home for the repairman', 'Menunggu tukang di rumah')], answer: 3 }, part: { index: 2, of: 2 } },
        { kind: K.Order, items: [say(['丽娜', '在', '银行', '排队', '，', '办理', '了', '银行卡', '。'], 'Rina queued at the bank and got a bank card.', 'Rina mengantre di bank dan membuat kartu bank.'),
          say(['她', '给', '妈妈', '寄', '了', '一些', '中国', '茶', '。'], 'She sent her mum some Chinese tea.', 'Dia mengirim teh Tiongkok untuk ibunya.'),
          say(['早上', '她', '接', '到', '了', '师傅', '要', '上门', '的', '通知', '。'], 'In the morning she got a notice that the repairman was coming.', 'Pagi dia menerima kabar tukang akan datang.'),
          say(['师傅', '下午', '来', '检查', '了', '空调', '。'], 'The repairman came in the afternoon to check the air conditioner.', 'Sore tukang datang memeriksa AC.'),
          say(['晚上', '她', '给', '妈妈', '回信', '。'], 'In the evening she wrote back to her mum.', 'Malamnya dia membalas surat ibunya.')], hint: { en: 'Put Rina\'s Saturday in order.', id: 'Urutkan hari Sabtu Rina.' } },
        { kind: K.Compose, word: '麻烦', model: say(['麻烦', '你', '帮', '我', '寄', '一下', '这个', '东西', '。'], 'Could you please post this for me?', 'Tolong kirimkan barang ini untukku.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write about a day when you had many errands to run: where did you go, what did you do, and how did it go? Write at least 80 characters.', id: 'Tulis tentang hari ketika kamu punya banyak urusan: ke mana saja, apa yang kamu lakukan, dan bagaimana hasilnya? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['排队', '费用', '算'], checklist: [{ en: 'I said where I went, in order (先……，然后……).', id: 'Aku menyebutkan ke mana saja, berurutan (先……，然后……).' }, { en: 'I said what I did at each place.', id: 'Aku menyebutkan apa yang kulakukan di setiap tempat.' }, { en: 'I said how I felt at the end of the day.', id: 'Aku menyebutkan perasaanku di akhir hari.' }], model: [say(['上', '个', '星期', '一', '，', '我', '有', '很', '多', '事情', '要', '办', '。'], 'Last Monday I had a lot of errands to run.', 'Senin lalu aku punya banyak urusan.'),
          say(['我', '先', '去', '银行', '存', '钱', '，', '银行', '里', '人', '很', '多', '，', '我', '排队', '排', '了', '二', '十', '分钟', '。'], 'First I went to the bank to deposit money. It was crowded, and I queued for twenty minutes.', 'Pertama aku ke bank menabung. Banknya ramai, aku mengantre dua puluh menit.'),
          say(['然后', '我', '去', '学校', '办理', '一', '个', '证明', '，', '老师', '让', '我', '写', '了', '两', '张', '表格', '。'], 'Then I went to the school to get a certificate, and the teacher had me fill in two forms.', 'Lalu aku ke sekolah mengurus surat keterangan, guru memintaku mengisi dua formulir.'),
          say(['下午', '我', '去', '寄', '书', '，', '寄', '书', '的', '费用', '不', '高', '。'], 'In the afternoon I posted some books; it didn\'t cost much.', 'Sore aku mengirim buku, biayanya tidak mahal.'),
          say(['晚上', '我', '算', '一', '算', '，', '一', '天', '办', '了', '三', '件', '事', '，', '虽然', '很', '累', '，', '但是', '我', '很', '满意', '。'], 'In the evening I counted up: three errands in one day. I was tired, but pleased.', 'Malamnya kuhitung: tiga urusan dalam sehari. Meski lelah, aku puas.')] },
      ],
    },
    {
      id: 'hsk4-u21-l6',
      title: { en: 'Errands review', id: 'Ulasan mengurus keperluan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '办理', options: ['办理', '说明', '打扰'] },
        { kind: K.ChooseHanzi, word: '费用', options: ['费用', '收入', '会员'] },
        { kind: K.Listen, word: '通知', options: ['通知', '证明', '顺序'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '每', '个', '月', '存', '一点儿', '钱', '，', '好', '让', '妈妈', '放心', '。'],
            'I save a little money every month so that Mum does not worry.',
            'Setiap bulan saya menabung sedikit supaya Ibu tenang.',
          ),
          distractors: ['取', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['要', '不', '要', '我', '跟', '你', '一起', '去', '寄', '东西', '？'],
            'Do you want me to go with you to send the things?',
            'Mau saya temani pergi mengirim barang?',
          ),
          options: [
            say(['不必', '了', '，', '我', '自己', '去', '就', '是', '了', '。'], "No need, I'll just go by myself.", 'Tidak perlu, saya pergi sendiri saja.'),
            say(['我', '的', '收入', '不', '高', '。'], 'My income is not high.', 'Penghasilan saya tidak tinggi.'),
            say(['他', '是', '师傅', '。'], 'He is a repairman.', 'Dia tukang.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '丽娜', '今天', '去', '银行', '办事', '。', '她', '先', '取', '了', '五', '百', '块', '钱', '，', '又', '存', '了', '两', '百', '块', '。',
              '她', '一共', '取', '了', '多少', '钱', '？',
            ],
            'Rina went to the bank today. First she withdrew five hundred yuan, then she deposited two hundred. How much did she withdraw?',
            'Rina hari ini pergi ke bank. Dia menarik lima ratus yuan dulu, lalu menabung dua ratus. Berapa uang yang dia tarik?',
          ),
          options: [
            say(['两', '百', '块', '。'], 'Two hundred yuan.', 'Dua ratus yuan.'),
            say(['五', '百', '块', '。'], 'Five hundred yuan.', 'Lima ratus yuan.'),
            say(['七', '百', '块', '。'], 'Seven hundred yuan.', 'Tujuh ratus yuan.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['要是', '你', '想', '取', '钱', '，', '就', '早', '一点儿', '去', '，', '否则', '要', '排队', '。'],
            'If you want to withdraw money, go early; otherwise you will have to queue.',
            'Kalau mau menarik uang, pergilah lebih awal; kalau tidak, harus antre.',
          ),
          distractors: ['存', '吗'],
        },
        { kind: K.Tone, word: '顺序', options: ['shùnxù', 'shūnxù', 'shùnxū'] },
        {
          kind: K.Speak,
          sentence: say(['对不起', '，', '打扰', '一下', '。'], 'Sorry, excuse me for interrupting.', 'Maaf, permisi sebentar.'),
        },
        { kind: K.Write, word: '取', char: '取' },
        { kind: K.Match, words: ['顺序', '数', '剩', '不必', '寄'] },
      ],
    },
  ],
};
