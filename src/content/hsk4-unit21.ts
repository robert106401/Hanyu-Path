import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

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
        { kind: K.Tone, word: '费用', options: ['fèiyòng', 'fēiyòng', 'fèiyóng'] },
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
          speaker: Character.Wang,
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
