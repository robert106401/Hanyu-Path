import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** POLICE is the text "At the police station". */
const POLICE: Passage = {
  title: { en: 'At the police station', id: 'Di kantor polisi' },
  lines: [
    {
      speaker: Character.Staff,
      sentence: say(
        ['您', '好', '，', '请问', '您', '需要', '什么', '帮助', '？'],
        'Hello, how can I help you?',
        'Selamat siang, ada yang bisa kami bantu?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['您', '好', '，', '我', '的', '钱', '包', '丢失', '了', '，', '我', '想', '报警', '。'],
        'Hello, I lost my wallet and want to report it to the police.',
        'Selamat siang, dompet saya hilang dan saya ingin melapor ke polisi.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['别', '着急', '，', '您', '是', '在', '什么', '地方', '发现', '钱', '包', '不见', '的', '？'],
        "Don't worry. Where did you notice the wallet was gone?",
        'Jangan panik. Di mana Anda menyadari dompetnya hilang?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '今天',
          '上午',
          '我',
          '在',
          '地铁',
          '上',
          '，',
          '下',
          '车',
          '以后',
          '才',
          '发现',
          '包',
          '被',
          '人',
          '给',
          '打开',
          '了',
          '。',
        ],
        'I was on the metro this morning and only noticed after getting off that someone had opened my bag.',
        'Tadi pagi saya naik MRT, dan setelah turun baru sadar tas saya sudah dibuka orang.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['钱', '包', '里', '有', '什么', '物品', '？'],
        'What was in the wallet?',
        'Apa saja isi dompetnya?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['有', '一些', '现金', '、', '两', '张', '银行卡', '，', '还', '有', '我', '的', '身份证', '。'],
        'Some cash, two bank cards and my ID card.',
        'Ada uang tunai, dua kartu bank, dan KTP saya.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['请', '您', '立即', '拨打', '银行', '的', '客服', '电话', '，', '把', '卡', '停', '了', '。'],
        'Please call the bank right away and stop the cards.',
        'Segera telepon layanan pelanggan bank dan blokir kartunya.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '已经', '打', '了', '，', '可是', '一直', '占线', '，', '我', '等候', '了', '半', '个', '小时', '。'],
        "I already did, but the line's been busy. I waited half an hour.",
        'Sudah saya coba, tapi terus sibuk. Saya sudah menunggu setengah jam.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['那', '您', '先', '在', '这里', '登记', '一下', '，', '写', '清楚', '您', '的', '住址', '和', '电话', '。'],
        'Then please register here first and write down your address and phone number clearly.',
        'Kalau begitu, silakan isi data di sini dulu, tulis alamat dan nomor telepon dengan jelas.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '的', '。', '万一', '找', '不', '到', '，', '身份证', '怎么办', '？'],
        "OK. What if it can't be found, what about my ID card?",
        'Baik. Kalau tidak ketemu, bagaimana dengan KTP saya?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        [
          '旧',
          '的',
          '就',
          '无效',
          '了',
          '，',
          '您',
          '本人',
          '带',
          '着',
          '这',
          '张',
          '证明',
          '去',
          '办',
          '新',
          '的',
          '手续',
          '。',
        ],
        'The old one will be void. Take this certificate in person to apply for a new one.',
        'Yang lama tidak berlaku lagi. Anda sendiri bawa surat keterangan ini untuk mengurus yang baru.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(['明白', '了', '，', '谢谢', '您', '！'], 'I see, thank you!', 'Saya mengerti, terima kasih!'),
    },
  ],
};

/** BANK is the text "Opening a bank account". */
const BANK: Passage = {
  title: { en: 'Opening a bank account', id: 'Membuka rekening bank' },
  lines: [
    {
      speaker: Character.Staff,
      sentence: say(
        ['您', '好', '，', '请问', '您', '要', '办', '什么', '？'],
        'Hello, what would you like to do today?',
        'Selamat pagi, ada yang bisa kami bantu?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '想', '办', '一', '张', '新', '的', '银行卡', '，', '需要', '什么', '手续', '？'],
        "I'd like a new bank card. What do I need to do?",
        'Saya ingin membuat kartu bank baru. Apa saja syaratnya?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['需要', '您', '本人', '的', '身份证', '，', '还', '要', '在', '网上', '注册', '。'],
        'You need your own ID card, and you have to register online.',
        'Perlu KTP Anda sendiri, dan harus mendaftar secara daring.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['身份证', '在', '这里', '。', '住址', '要', '写', '现在', '的', '还是', '以前', '的', '？'],
        'Here is my ID. Should I write my current address or my old one?',
        'Ini KTP saya. Alamatnya ditulis yang sekarang atau yang lama?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['写', '现在', '的', '。', '如果', '跟', '身份证', '上', '的', '不符', '，', '请', '写', '清楚', '。'],
        "Your current one. If it doesn't match your ID card, please make that clear.",
        'Yang sekarang. Kalau tidak sesuai dengan KTP, tolong tulis dengan jelas.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '的', '。', '银行卡', '什么', '时候', '能', '拿', '到', '？'],
        'OK. When can I get the card?',
        'Baik. Kapan kartunya bisa diambil?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['三', '天', '以后', '您', '可以', '来', '领取', '，', '也', '可以', '邮寄', '到', '您', '家', '。'],
        'You can pick it up in three days, or we can post it to your home.',
        'Tiga hari lagi Anda bisa mengambilnya, atau kami kirim ke rumah Anda.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['请', '邮寄', '吧', '，', '我', '工作', '很', '忙', '，', '没法儿', '再', '来', '一', '次', '。'],
        "Please post it. I'm busy at work and can't come again.",
        'Tolong dikirim saja, saya sibuk bekerja dan tidak bisa datang lagi.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['没有', '问题', '。', '有', '问题', '您', '随时', '拨打', '我们', '的', '客服', '电话', '。'],
        'No problem. If anything comes up, call our service line any time.',
        'Tidak masalah. Kalau ada masalah, hubungi layanan pelanggan kami kapan saja.',
      ),
    },
  ],
};

/** WALLET is the text "Rina\". */
const WALLET: Passage = {
  title: { en: "Rina's lost wallet", id: 'Dompet Rina yang hilang' },
  lines: [
    {
      sentence: say(
        ['丽娜', '在', '地铁', '上', '丢失', '了', '钱', '包', '。'],
        'Rina lost her wallet on the metro.',
        'Rina kehilangan dompet di MRT.',
      ),
    },
    {
      sentence: say(
        ['她', '急忙', '去', '派出所', '报警', '。'],
        'She hurried to the police station to report it.',
        'Dia buru-buru ke kantor polisi untuk melapor.',
      ),
    },
    {
      sentence: say(
        ['警察', '请', '她', '登记', '了', '住址', '和', '电话', '。'],
        'The police asked her to register her address and phone number.',
        'Polisi memintanya mencatat alamat dan nomor teleponnya.',
      ),
    },
    {
      sentence: say(
        ['第', '二', '天', '，', '一', '个', '路人', '把', '钱', '包', '送', '到', '了', '派出所', '。'],
        'The next day a passer-by brought the wallet to the police station.',
        'Keesokan harinya, seorang pejalan kaki membawa dompet itu ke kantor polisi.',
      ),
    },
    {
      sentence: say(
        [
          '丽娜',
          '去',
          '领取',
          '钱',
          '包',
          '的',
          '时候',
          '，',
          '里面',
          '的',
          '物品',
          '一',
          '个',
          '都',
          '不',
          '少',
          '。',
        ],
        'When Rina went to collect it, nothing inside was missing.',
        'Saat Rina mengambil dompetnya, tidak ada satu pun barang yang hilang.',
      ),
    },
  ],
};

/**
 * HSK5_UNIT9 is about getting things done and asking for help in Jakarta:
 * opening a bank account, sending parcels, calling customer service and
 * reporting a lost wallet. The main text is a dialogue at the police station;
 * it uses 2025 levels 1–4, earlier HSK 5 units and this unit's level-5 words only.
 * Grammar: 〔五级 399〕 万一……，（就）…… and 〔五级 394〕 被 / 叫 / 让 + 宾语 + 给 + 动词. All text is original.
 */
export const HSK5_UNIT9: Unit = {
  id: 'hsk5-u9',
  level: 5,
  title: { en: 'Getting things done', id: 'Mengurus keperluan' },
  scene: {
    en: 'Rina deals with the bank, the post office and the police after losing her wallet',
    id: 'Rina berurusan dengan bank, kantor pos, dan polisi setelah kehilangan dompet',
  },
  goal: {
    en: 'I can deal with a bank, a post office and customer service, and report a lost wallet.',
    id: 'Saya bisa mengurus keperluan di bank, kantor pos, dan layanan pelanggan, serta melaporkan dompet yang hilang.',
  },
  emblem: '手续',
  lessons: [
    {
      id: 'hsk5-u9-l1',
      title: { en: 'Paperwork at the bank', id: 'Urusan di bank' },
      teaches: ['手续', '身份', '本人', '登记', '注册', '确认', '住址', '不符', '无效', '事先', '必要', '到期'],
      exercises: [
        {
          kind: K.NewWord,
          word: '手续',
          example: say(
            ['办', '银行卡', '的', '手续', '很', '简单', '。'],
            'Getting a bank card is simple.',
            'Prosedur membuat kartu bank sangat mudah.',
          ),
          collocations: [say(['办', '手续'], 'go through the formalities', 'mengurus prosedur')],
        },
        {
          kind: K.NewWord,
          word: '身份',
          example: say(
            ['银行', '要', '检查', '每', '个', '人', '的', '身份', '。'],
            'The bank checks everyone’s identity.',
            'Bank memeriksa identitas setiap orang.',
          ),
          collocations: [say(['身份证'], 'ID card', 'KTP')],
        },
        {
          kind: K.NewWord,
          word: '本人',
          example: say(
            ['这个', '手续', '必须', '本人', '来', '办', '。'],
            'You have to do this in person.',
            'Urusan ini harus diurus oleh yang bersangkutan sendiri.',
          ),
        },
        { kind: K.ChooseMeaning, word: '本人', options: ['大家', '本人', '别人'] },
        {
          kind: K.NewWord,
          word: '登记',
          example: say(
            ['进', '门', '以前', '，', '请', '先', '登记', '一下', '。'],
            'Please register before you go in.',
            'Sebelum masuk, silakan mendaftar dulu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '注册',
          example: say(
            ['你', '可以', '在', '手机', '上', '注册', '。'],
            'You can sign up on your phone.',
            'Kamu bisa mendaftar lewat ponsel.',
          ),
        },
        {
          kind: K.NewWord,
          word: '确认',
          example: say(
            ['请', '您', '确认', '一下', '电话', '号码', '。'],
            'Please confirm your phone number.',
            'Tolong konfirmasi nomor telepon Anda.',
          ),
        },
        { kind: K.Listen, word: '确认', options: ['其实', '缺点', '确认'] },
        {
          kind: K.NewWord,
          word: '住址',
          example: say(
            ['请', '写', '清楚', '您', '现在', '的', '住址', '。'],
            'Please write your current address clearly.',
            'Tolong tulis alamat Anda sekarang dengan jelas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不符',
          example: say(
            ['你', '写', '的', '名字', '跟', '身份证', '上', '的', '不符', '。'],
            "The name you wrote doesn't match the one on the ID card.",
            'Nama yang kamu tulis tidak sesuai dengan yang ada di KTP.',
          ),
        },
        {
          kind: K.NewWord,
          word: '无效',
          example: say(
            ['这', '张', '卡', '已经', '无效', '了', '。'],
            'This card is no longer valid.',
            'Kartu ini sudah tidak berlaku.',
          ),
        },
        { kind: K.ChooseMeaning, word: '无效', options: ['必要', '无效', '不符'] },
        {
          kind: K.NewWord,
          word: '事先',
          example: say(
            ['去', '银行', '以前', '，', '最好', '事先', '打', '个', '电话', '。'],
            "It's best to call ahead before going to the bank.",
            'Sebelum ke bank, sebaiknya telepon dulu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '必要',
          example: say(
            ['这些', '材料', '都', '是', '必要', '的', '。'],
            'All these documents are necessary.',
            'Semua dokumen ini diperlukan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '到期',
          example: say(
            ['我', '的', '护照', '下', '个', '月', '到期', '。'],
            'My passport expires next month.',
            'Paspor saya habis masa berlakunya bulan depan.',
          ),
        },
        { kind: K.Listen, word: '到期', options: ['导游', '到期', '到底'] },
        {
          kind: K.Collocate,
          pairs: [
            ['办', '手续'],
            ['确认', '号码'],
            ['登记', '住址'],
            ['护照', '到期'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这个', '手续', '必须', '本人', '来', '办', '。'],
            'This has to be done in person.',
            'Urusan ini harus diurus sendiri.',
          ),
          distractors: ['登记', '无效'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '事先', '确认', '一下', '时间', '。'],
            'Please confirm the time in advance.',
            'Tolong konfirmasi waktunya terlebih dahulu.',
          ),
          distractors: ['注册', '必要'],
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(
            ['请问', '您', '的', '住址', '跟', '身份证', '上', '的', '一样', '吗', '？'],
            'Is your address the same as on your ID card?',
            'Apakah alamat Anda sama dengan yang di KTP?',
          ),
          options: [
            say(['我', '不', '喜欢', '喝', '牛奶', '。'], "I don't like milk.", 'Saya tidak suka susu.'),
            say(
              ['不', '一样', '，', '我', '刚', '搬家', '。'],
              "No, I've just moved.",
              'Tidak sama, saya baru pindah.',
            ),
            say(
              ['一样', '，', '我', '今年', '二', '十', '五', '岁', '。'],
              "Yes, I'm twenty-five this year.",
              'Sama, tahun ini saya dua puluh lima tahun.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['身份', '注册', '事先', '到期'] },
      ],
    },
    {
      id: 'hsk5-u9-l2',
      title: { en: 'At the post office', id: 'Di kantor pos' },
      teaches: ['邮局', '邮寄', '邮票', '信封', '包裹', '领取', '存放', '物品', '保险', '单', '退还', '超出'],
      exercises: [
        {
          kind: K.NewWord,
          word: '邮局',
          example: say(
            ['公司', '旁边', '有', '一', '个', '邮局', '。'],
            'There is a post office next to the company.',
            'Di samping kantor ada kantor pos.',
          ),
        },
        {
          kind: K.NewWord,
          word: '邮寄',
          example: say(
            ['她', '想', '把', '礼物', '邮寄', '给', '李明', '。'],
            'She wants to post a present to Li Ming.',
            'Dia ingin mengirim hadiah kepada Li Ming lewat pos.',
          ),
        },
        {
          kind: K.NewWord,
          word: '邮票',
          example: say(
            ['寄', '信', '要', '买', '邮票', '。'],
            'You need to buy a stamp to send a letter.',
            'Untuk mengirim surat harus membeli perangko.',
          ),
        },
        { kind: K.ChooseMeaning, word: '邮票', options: ['邮局', '邮票', '信封'] },
        {
          kind: K.NewWord,
          word: '信封',
          example: say(
            ['她', '把', '信', '放', '进', '了', '信封', '里', '。'],
            'She put the letter into the envelope.',
            'Dia memasukkan surat ke dalam amplop.',
          ),
        },
        {
          kind: K.NewWord,
          word: '包裹',
          example: say(
            ['妈妈', '给', '她', '寄', '了', '一', '个', '包裹', '。'],
            'Her mum sent her a parcel.',
            'Ibunya mengirim sebuah paket untuknya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '领取',
          example: say(
            ['请', '带', '着', '身份证', '来', '领取', '包裹', '。'],
            'Please bring your ID card to collect the parcel.',
            'Silakan bawa KTP untuk mengambil paket.',
          ),
        },
        { kind: K.Listen, word: '领取', options: ['历史', '领取', '另外'] },
        {
          kind: K.NewWord,
          word: '存放',
          example: say(
            ['行李', '可以', '存放', '在', '这里', '。'],
            'You can leave your luggage here.',
            'Koper bisa dititipkan di sini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '物品',
          example: say(
            ['请', '检查', '一下', '包裹', '里', '的', '物品', '。'],
            'Please check the items in the parcel.',
            'Tolong periksa barang di dalam paket.',
          ),
        },
        {
          kind: K.NewWord,
          word: '保险',
          example: say(
            ['这个', '包裹', '很', '贵', '，', '最好', '买', '保险', '。'],
            "This parcel is valuable, so you'd better buy insurance.",
            'Paket ini mahal, sebaiknya diasuransikan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '单',
          example: say(
            ['请', '先', '在', '这', '张', '单', '上', '写', '一下', '名字', '。'],
            'Please write your name on this form first.',
            'Silakan tulis nama Anda di formulir ini dulu.',
          ),
        },
        { kind: K.Listen, word: '保险', options: ['保险', '报名', '表演'] },
        {
          kind: K.NewWord,
          word: '退还',
          example: say(
            ['包裹', '没有', '寄', '出去', '，', '邮局', '把', '钱', '退还', '给', '了', '她', '。'],
            "The parcel wasn't sent, so the post office gave her the money back.",
            'Paketnya tidak terkirim, jadi kantor pos mengembalikan uangnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '超出',
          example: say(
            ['包裹', '太', '重', '了', '，', '超出', '了', '要求', '。'],
            'The parcel is over the weight limit.',
            'Berat paketnya melebihi batas.',
          ),
        },
        { kind: K.ChooseMeaning, word: '超出', options: ['超出', '退还', '存放'] },
        {
          kind: K.Contrast,
          words: ['领取', '拿'],
          note: {
            en: '拿 is everyday "take, pick up" for anything in your hand. 领取 is formal "collect" something that is given out to you officially: a parcel, a card, a prize, money.',
            id: '拿 berarti "mengambil, memegang" untuk apa saja dalam kehidupan sehari-hari. 领取 berarti "mengambil" secara resmi sesuatu yang diberikan kepadamu: paket, kartu, hadiah, uang.',
          },
          sentence: say(
            ['您', '可以', '明天', '来', '邮局', '领取', '包裹', '。'],
            'You can come to the post office tomorrow to collect the parcel.',
            'Anda bisa datang ke kantor pos besok untuk mengambil paket.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '去', '邮局', '领取', '了', '一', '个', '包裹', '。'],
            'She went to the post office to collect a parcel.',
            'Dia ke kantor pos untuk mengambil paket.',
          ),
          distractors: ['邮寄', '物品'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '在', '邮局', '买', '了', '五', '张', '邮票', '。'],
            'She bought five stamps at the post office.',
            'Dia membeli lima perangko di kantor pos.',
          ),
          distractors: ['单', '保险'],
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(['您', '要', '邮寄', '什么', '？'], 'What would you like to post?', 'Anda mau mengirim apa?'),
          options: [
            say(['我', '住', '在', '雅加达', '。'], 'I live in Jakarta.', 'Saya tinggal di Jakarta.'),
            say(
              ['邮局', '八', '点', '开', '门', '。'],
              'The post office opens at eight.',
              'Kantor pos buka jam delapan.',
            ),
            say(
              ['一', '个', '包裹', '，', '寄', '到', '北京', '。'],
              'A parcel, to Beijing.',
              'Sebuah paket, ke Beijing.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['包裹', '存放', '物品', '单'] },
      ],
    },
    {
      id: 'hsk5-u9-l3',
      title: { en: 'Calling customer service', id: 'Menelepon layanan pelanggan' },
      teaches: ['客服', '拨打', '占线', '话费', '欠', '处理', '询问', '打听', '请求', '随时', '等候', '骗'],
      exercises: [
        {
          kind: K.NewWord,
          word: '客服',
          example: say(
            ['卡', '有', '问题', '，', '可以', '给', '客服', '打电话', '。'],
            'If the card has a problem, you can call customer service.',
            'Kalau kartunya bermasalah, bisa menelepon layanan pelanggan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '拨打',
          example: say(
            ['有', '问题', '，', '请', '拨打', '这个', '电话', '。'],
            'If you have a problem, please call this number.',
            'Kalau ada masalah, hubungi nomor ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '占线',
          example: say(
            ['我', '打', '了', '好', '几', '次', '，', '电话', '一直', '占线', '。'],
            'I called several times, but the line was always busy.',
            'Aku menelepon beberapa kali, tapi teleponnya terus sibuk.',
          ),
        },
        { kind: K.ChooseMeaning, word: '占线', options: ['拨打', '占线', '客服'] },
        {
          kind: K.NewWord,
          word: '话费',
          example: say(
            ['这个', '月', '的话', '费', '比', '上', '个', '月', '多', '。'],
            "This month's phone bill is higher than last month's.",
            'Tagihan telepon bulan ini lebih besar dari bulan lalu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '欠',
          example: say(
            ['她', '欠', '了', '朋友', '一', '百', '块', '钱', '。'],
            'She owes a friend a hundred yuan.',
            'Dia berutang seratus yuan kepada temannya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '处理',
          example: say(
            ['客服', '说', '会', '尽快', '处理', '这个', '问题', '。'],
            'Customer service said they will deal with the problem as soon as possible.',
            'Layanan pelanggan bilang akan segera menangani masalah ini.',
          ),
          collocations: [say(['处理', '问题'], 'deal with a problem', 'menangani masalah')],
        },
        { kind: K.Listen, word: '处理', options: ['初中', '处理', '出来'] },
        {
          kind: K.NewWord,
          word: '询问',
          example: say(
            ['她', '打电话', '询问', '包裹', '的', '情况', '。'],
            'She called to ask about the parcel.',
            'Dia menelepon untuk menanyakan keadaan paketnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '打听',
          example: say(
            ['我', '去', '打听', '一下', '邮局', '几', '点', '关', '门', '。'],
            "I'll find out what time the post office closes.",
            'Aku cari tahu dulu kantor pos tutup jam berapa.',
          ),
        },
        {
          kind: K.NewWord,
          word: '请求',
          example: say(
            ['她', '请求', '客服', '帮', '她', '查', '一下', '。'],
            'She asked customer service to check for her.',
            'Dia meminta layanan pelanggan memeriksakan untuknya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '随时',
          example: say(
            ['有', '问题', '，', '您', '可以', '随时', '联系', '我们', '。'],
            'If you have questions, you can contact us any time.',
            'Kalau ada masalah, Anda bisa menghubungi kami kapan saja.',
          ),
        },
        {
          kind: K.NewWord,
          word: '等候',
          example: say(
            ['请', '您', '在', '这里', '等候', '一下', '。'],
            'Please wait here a moment.',
            'Silakan menunggu sebentar di sini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '骗',
          example: say(
            ['别', '相信', '那个', '电话', '，', '他', '想', '骗', '你', '的', '钱', '。'],
            "Don't trust that call, he wants to cheat you out of your money.",
            'Jangan percaya telepon itu, dia ingin menipu uangmu.',
          ),
        },
        { kind: K.Listen, word: '等候', options: ['打听', '等候', '登记'] },
        {
          kind: K.Contrast,
          words: ['询问', '打听'],
          note: {
            en: '询问 is formal: you ask someone directly, often an office or staff (询问客服). 打听 is informal: you ask around to find something out, often from people who are not in charge (打听消息).',
            id: '询问 bersifat formal: bertanya langsung, sering kepada kantor atau petugas (询问客服). 打听 bersifat informal: bertanya-tanya untuk mencari tahu, sering kepada orang yang bukan penanggung jawab (打听消息).',
          },
          sentence: say(
            ['我', '想', '向', '邻居', '打听', '一下', '这里', '的', '情况', '。'],
            "I'd like to ask the neighbours what it's like here.",
            'Aku ingin bertanya-tanya kepada tetangga tentang keadaan di sini.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['客服', '电话', '一直', '占线', '。'],
            'The customer service line is always busy.',
            'Telepon layanan pelanggan terus sibuk.',
          ),
          distractors: ['拨打', '随时'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '您', '在', '门口', '等候', '一下', '。'],
            'Please wait at the door for a moment.',
            'Silakan menunggu sebentar di depan pintu.',
          ),
          distractors: ['处理', '骗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '给', '客服', '打电话', '了', '吗', '？'],
            'Did you call customer service?',
            'Kamu sudah menelepon layanan pelanggan?',
          ),
          options: [
            say(['没有', '，', '我', '在', '吃', '饭', '。'], "No, I'm eating.", 'Belum, aku sedang makan.'),
            say(
              ['打', '了', '，', '可是', '一直', '占线', '。'],
              'Yes, but the line was always busy.',
              'Sudah, tapi terus sibuk.',
            ),
            say(
              ['打', '了', '，', '我', '很', '喜欢', '唱', '歌', '。'],
              'Yes, I really like singing.',
              'Sudah, aku suka sekali menyanyi.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['话费', '欠', '请求', '骗'] },
      ],
    },
    {
      id: 'hsk5-u9-l4',
      title: { en: 'In an emergency', id: 'Dalam keadaan darurat' },
      teaches: ['丢失', '报警', '派出所', '紧急', '救', '救护车', '立即', '急忙', '连忙', '路人', '没法儿', '万一'],
      exercises: [
        {
          kind: K.NewWord,
          word: '丢失',
          example: say(
            ['她', '的', '钱', '包', '在', '地铁', '上', '丢失', '了', '。'],
            'Her wallet got lost on the metro.',
            'Dompetnya hilang di MRT.',
          ),
        },
        {
          kind: K.NewWord,
          word: '报警',
          example: say(
            ['钱', '包', '丢', '了', '，', '她', '马上', '去', '报警', '。'],
            'When her wallet was lost, she reported it to the police at once.',
            'Dompetnya hilang, dia langsung melapor ke polisi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '派出所',
          example: say(
            ['派出所', '就', '在', '社区', '旁边', '。'],
            'The police station is right next to the community.',
            'Kantor polisi ada tepat di samping kompleks.',
          ),
        },
        { kind: K.ChooseMeaning, word: '派出所', options: ['医院', '派出所', '邮局'] },
        {
          kind: K.NewWord,
          word: '紧急',
          example: say(
            ['这', '是', '紧急', '情况', '，', '请', '快', '一点儿', '。'],
            'This is an emergency; please hurry.',
            'Ini keadaan darurat, tolong cepat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '救',
          example: say(
            ['是', '一', '个', '路人', '救', '了', '那个', '孩子', '。'],
            'It was a passer-by who saved the child.',
            'Seorang pejalan kaki yang menyelamatkan anak itu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '救护车',
          example: say(
            ['有', '人', '受伤', '了', '，', '快', '叫', '救护车', '！'],
            'Someone is hurt; call an ambulance!',
            'Ada yang terluka, cepat panggil ambulans!',
          ),
        },
        { kind: K.Listen, word: '救护车', options: ['出租车', '自行车', '救护车'] },
        {
          kind: K.NewWord,
          word: '立即',
          example: say(
            ['发现', '问题', '，', '请', '立即', '告诉', '我们', '。'],
            'If you find a problem, tell us immediately.',
            'Jika menemukan masalah, segera beri tahu kami.',
          ),
        },
        {
          kind: K.NewWord,
          word: '急忙',
          example: say(
            ['她', '急忙', '跑', '到', '车站', '。'],
            'She hurried to the station.',
            'Dia buru-buru berlari ke stasiun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '连忙',
          example: say(
            ['看', '到', '一', '个', '老人', '走', '不', '动', '了', '，', '她', '连忙', '去', '帮忙', '。'],
            "Seeing an old man who couldn't walk any further, she rushed to help.",
            'Melihat seorang kakek yang tidak kuat berjalan, dia cepat-cepat menolong.',
          ),
        },
        {
          kind: K.NewWord,
          word: '路人',
          example: say(
            ['路人', '帮', '她', '叫', '了', '救护车', '。'],
            'A passer-by called an ambulance for her.',
            'Seorang pejalan kaki memanggilkan ambulans untuknya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '没法儿',
          example: say(
            ['身份证', '丢', '了', '，', '我', '没法儿', '办', '手续', '。'],
            "I've lost my ID card, so I can't do the paperwork.",
            'KTP-ku hilang, jadi aku tidak bisa mengurus administrasi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '万一',
          example: say(
            ['万一', '下雨', '，', '我们', '就', '不', '去', '了', '。'],
            "If by any chance it rains, we won't go.",
            'Kalau-kalau hujan, kita tidak jadi pergi.',
          ),
        },
        { kind: K.Listen, word: '万一', options: ['晚饭', '万一', '完全'] },
        { kind: K.ChooseMeaning, word: '紧急', options: ['急忙', '紧急', '立即'] },
        {
          kind: K.Contrast,
          words: ['急忙', '连忙'],
          note: {
            en: 'Both mean "hurriedly". 急忙 can be used as an adjective (急急忙忙) and stresses being in a rush. 连忙 only goes before a verb and means doing something right after something else happens, often in a story.',
            id: 'Keduanya berarti "buru-buru". 急忙 bisa dipakai sebagai kata sifat (急急忙忙) dan menekankan sedang terburu-buru. 连忙 hanya diletakkan sebelum kata kerja dan berarti langsung melakukan sesuatu setelah hal lain terjadi, sering dalam cerita.',
          },
          sentence: say(
            ['听', '到', '电话', '，', '她', '连忙', '站', '了', '起来', '。'],
            'Hearing the phone, she promptly stood up.',
            'Mendengar telepon, dia langsung berdiri.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '急忙', '去', '派出所', '报警', '。'],
            'She hurried to the police station to report it.',
            'Dia buru-buru ke kantor polisi untuk melapor.',
          ),
          distractors: ['紧急', '路人'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['万一', '有', '紧急', '情况', '，', '就', '叫', '救护车', '。'],
            'In case of an emergency, call an ambulance.',
            'Kalau ada keadaan darurat, panggil ambulans.',
          ),
          distractors: ['立即', '丢失'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '的', '钱', '包', '找', '到', '了', '吗', '？'],
            'Have you found your wallet?',
            'Dompetmu sudah ketemu?',
          ),
          options: [
            say(
              ['找', '到', '了', '，', '钱', '包', '很', '便宜', '。'],
              'Yes, the wallet was cheap.',
              'Sudah, dompetnya murah.',
            ),
            say(
              ['还', '没有', '，', '我', '已经', '报警', '了', '。'],
              "Not yet, I've reported it to the police.",
              'Belum, aku sudah melapor ke polisi.',
            ),
            say(
              ['还', '没有', '，', '我', '刚', '吃', '了', '午饭', '。'],
              'Not yet, I just had lunch.',
              'Belum, aku baru makan siang.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['救', '连忙', '路人', '没法儿'] },
      ],
    },
    {
      id: 'hsk5-u9-l5',
      title: { en: 'Reading: at the police station', id: 'Membaca: di kantor polisi' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: POLICE },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 399〕 万一……，（就）……: in case, what if',
              id: '〔五级 399〕 万一……，（就）……: seandainya, kalau-kalau',
            },
            pattern: '万一 + 不好的情况，（就）+ 办法',
            rule: {
              en: '万一 introduces something unlikely but possible, usually bad: "if by any chance". The second part, often with 就, says what to do then or what would happen. It can also be a question: 万一找不到怎么办？',
              id: '万一 memperkenalkan sesuatu yang kecil kemungkinannya tetapi bisa terjadi, biasanya buruk: "seandainya". Bagian kedua, sering dengan 就, menyatakan apa yang harus dilakukan atau apa akibatnya. Bisa juga berupa pertanyaan: 万一找不到怎么办？',
            },
            examples: [
              say(
                ['万一', '找', '不', '到', '，', '身份证', '怎么办', '？'],
                "What if it can't be found, what about the ID card?",
                'Kalau tidak ketemu, bagaimana dengan KTP-nya?',
              ),
              say(
                ['万一', '下雨', '，', '我们', '就', '不', '去', '了', '。'],
                "If by any chance it rains, we won't go.",
                'Kalau-kalau hujan, kita tidak jadi pergi.',
              ),
              say(
                ['万一', '有', '紧急', '情况', '，', '就', '拨打', '这个', '电话', '。'],
                'In case of an emergency, call this number.',
                'Kalau ada keadaan darurat, hubungi nomor ini.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 394〕 被 / 叫 / 让 + 宾语 + 给 + 动词: passive with 给',
              id: '〔五级 394〕 被 / 叫 / 让 + 宾语 + 给 + 动词: kalimat pasif dengan 给',
            },
            pattern: '主语 + 被 / 叫 / 让 + 人 + 给 + 动词 + 其他成分',
            rule: {
              en: 'In a passive sentence, 给 can go right before the verb. It adds feeling, often that something bad or unexpected happened. 叫 and 让 work like 被 but are more spoken. The verb still needs something after it (了, a result, a direction).',
              id: 'Dalam kalimat pasif, 给 bisa diletakkan tepat sebelum kata kerja. Ini menambah rasa, sering bahwa sesuatu yang buruk atau tak terduga terjadi. 叫 dan 让 berfungsi seperti 被 tetapi lebih lisan. Kata kerjanya tetap perlu unsur lain sesudahnya (了, hasil, arah).',
            },
            examples: [
              say(
                ['我', '的', '包', '被', '人', '给', '打开', '了', '。'],
                'Someone opened my bag.',
                'Tas saya dibuka orang.',
              ),
              say(
                ['我', '的', '钱', '包', '叫', '人', '给', '拿', '走', '了', '。'],
                'Someone took my wallet.',
                'Dompet saya diambil orang.',
              ),
              say(
                ['那', '封', '信', '让', '我', '给', '弄', '丢', '了', '。'],
                'I went and lost that letter.',
                'Surat itu sampai hilang olehku.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: POLICE,
          question: {
            prompt: say(
              ['丽娜', '为什么', '去', '派出所', '？'],
              'Why did Rina go to the police station?',
              'Mengapa Rina pergi ke kantor polisi?',
            ),
            options: [
              say(
                ['她', '找', '不', '到', '地铁', '站'],
                "She can't find the metro station",
                'Dia tidak menemukan stasiun MRT',
              ),
              say(['她', '的', '钱', '包', '丢失', '了'], 'She lost her wallet', 'Dompetnya hilang'),
              say(['她', '要', '办', '银行卡'], 'She wants a bank card', 'Dia ingin membuat kartu bank'),
              say(['她', '要', '邮寄', '包裹'], 'She wants to post a parcel', 'Dia ingin mengirim paket'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: POLICE,
          question: {
            prompt: say(
              ['钱', '包', '里', '没有', '什么', '？'],
              'What was NOT in the wallet?',
              'Apa yang TIDAK ada di dompet?',
            ),
            options: [
              say(['银行卡'], 'Bank cards', 'Kartu bank'),
              say(['身份证'], 'An ID card', 'KTP'),
              say(['护照'], 'A passport', 'Paspor'),
              say(['现金'], 'Cash', 'Uang tunai'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: POLICE,
          question: {
            prompt: say(
              ['丽娜', '给', '银行', '打电话', '的', '时候', '，', '怎么', '了', '？'],
              'What happened when Rina called the bank?',
              'Apa yang terjadi saat Rina menelepon bank?',
            ),
            options: [
              say(['她', '的话', '费', '不够', '了'], 'She ran out of phone credit', 'Pulsanya habis'),
              say(['电话', '一直', '占线'], 'The line was always busy', 'Teleponnya terus sibuk'),
              say(['银行', '已经', '关', '门', '了'], 'The bank had closed', 'Banknya sudah tutup'),
              say(
                ['客服', '帮', '她', '停', '了', '卡'],
                'Customer service stopped her cards',
                'Layanan pelanggan memblokir kartunya',
              ),
            ],
            answer: 1,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: POLICE,
          question: {
            prompt: say(
              ['如果', '找', '不', '到', '钱', '包', '，', '旧', '身份证', '会', '怎么样', '？'],
              "If the wallet isn't found, what happens to the old ID card?",
              'Jika dompetnya tidak ketemu, bagaimana dengan KTP yang lama?',
            ),
            options: [
              say(['会', '无效'], 'It becomes void', 'Tidak berlaku lagi'),
              say(['还', '可以', '用'], 'It can still be used', 'Masih bisa dipakai'),
              say(['会', '被', '邮寄', '回', '家'], 'It will be posted home', 'Akan dikirim ke rumah'),
              say(['要', '存放', '在', '派出所'], 'It must be kept at the station', 'Harus disimpan di kantor polisi'),
            ],
            answer: 0,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['丽娜', '的', '钱', '包', '丢失', '了', '，', '她', '急忙', '去', '派出所', '报警', '。'],
              'Rina lost her wallet and hurried to the police station to report it.',
              'Dompet Rina hilang, dan dia buru-buru ke kantor polisi untuk melapor.',
            ),
            say(
              ['警察', '请', '她', '登记', '住址', '，', '还', '请', '她', '立即', '给', '银行', '打电话', '。'],
              'The police asked her to register her address and to call the bank immediately.',
              'Polisi memintanya mencatat alamat dan segera menelepon bank.',
            ),
          ],
          gaps: [
            { line: 0, index: 4, options: ['丢失', '处理', '退还', '超出'] },
            { line: 0, index: 8, options: ['事先', '必要', '急忙', '随时'] },
            { line: 1, index: 3, options: ['询问', '登记', '注册', '确认'] },
            { line: 1, index: 9, options: ['万一', '本人', '无效', '立即'] },
          ],
        },
      ],
    },
    {
      id: 'hsk5-u9-l6',
      title: { en: 'Listening: a new bank card', id: 'Mendengar: kartu bank baru' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: BANK,
          question: {
            prompt: say(
              ['办', '银行卡', '需要', '什么', '？'],
              'What do you need for a bank card?',
              'Apa yang diperlukan untuk membuat kartu bank?',
            ),
            options: [
              say(['本人', '的', '身份证'], 'Your own ID card', 'KTP sendiri'),
              say(['朋友', '的', '身份证'], "A friend's ID card", 'KTP teman'),
              say(['一', '个', '信封'], 'An envelope', 'Sebuah amplop'),
              say(['保险', '单'], 'An insurance form', 'Formulir asuransi'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: BANK,
          question: {
            prompt: say(
              ['丽娜', '的', '银行卡', '怎么', '拿', '到', '？'],
              'How will Rina get her card?',
              'Bagaimana Rina akan menerima kartunya?',
            ),
            options: [
              say(
                ['三', '天', '以后', '去', '银行', '领取'],
                'She will collect it at the bank in three days',
                'Diambil di bank tiga hari lagi',
              ),
              say(['请', '朋友', '去', '拿'], 'A friend will pick it up', 'Diambil oleh teman'),
              say(['今天', '就', '能', '拿', '到'], 'She gets it today', 'Hari ini juga bisa diterima'),
              say(['邮寄', '到', '她', '家'], 'It will be posted to her home', 'Dikirim ke rumahnya'),
            ],
            answer: 3,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: BANK,
          question: {
            prompt: say(
              ['丽娜', '为什么', '不', '再', '来', '银行', '？'],
              "Why won't Rina come back to the bank?",
              'Mengapa Rina tidak akan datang lagi ke bank?',
            ),
            options: [
              say(['她', '不', '喜欢', '这', '家', '银行'], "She doesn't like this bank", 'Dia tidak suka bank ini'),
              say(['她', '工作', '很', '忙'], "She's busy at work", 'Dia sibuk bekerja'),
              say(
                ['银行', '离', '她', '家', '太', '远'],
                'The bank is too far from her home',
                'Bank terlalu jauh dari rumahnya',
              ),
              say(['她', '要', '回', '北京'], "She's going back to Beijing", 'Dia akan kembali ke Beijing'),
            ],
            answer: 1,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['丽娜', '去', '银行', '，', '说', '想', '办', '一', '张', '新', '卡', '。'],
              'Rina goes to the bank and asks for a new card.',
              'Rina pergi ke bank dan bilang ingin membuat kartu baru.',
            ),
            say(
              ['她', '把', '身份证', '给', '了', '银行', '的', '人', '。'],
              'She gives her ID card to the bank clerk.',
              'Dia memberikan KTP kepada petugas bank.',
            ),
            say(
              ['她', '在', '网上', '注册', '，', '写', '了', '住址', '。'],
              'She registers online and writes her address.',
              'Dia mendaftar secara daring dan menulis alamatnya.',
            ),
            say(
              ['她', '请', '银行', '把', '卡', '邮寄', '到', '家', '里', '。'],
              'She asks the bank to post the card to her home.',
              'Dia meminta bank mengirim kartunya ke rumah.',
            ),
            say(
              ['三', '天', '以后', '，', '她', '收到', '了', '银行卡', '。'],
              'Three days later she receives the card.',
              'Tiga hari kemudian dia menerima kartu banknya.',
            ),
          ],
          hint: {
            en: 'Put the steps of getting a bank card in order.',
            id: 'Urutkan langkah-langkah membuat kartu bank.',
          },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['有', '问题', '您', '随时', '拨打', '我们', '的', '客服', '电话', '。'],
            'If anything comes up, call our service line any time.',
            'Kalau ada masalah, hubungi layanan pelanggan kami kapan saja.',
          ),
        },
      ],
    },
    {
      id: 'hsk5-u9-l7',
      title: { en: 'Writing: when I needed help', id: 'Menulis: saat aku butuh bantuan' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['上', '个', '星期', '，', '丽娜', '要', '给', '妈妈', '邮寄', '一', '个', '包裹', '。'],
              'Last week Rina wanted to post a parcel to her mum.',
              'Minggu lalu Rina ingin mengirim paket untuk ibunya.',
            ),
            say(
              ['她', '事先', '在', '网上', '打听', '了', '邮局', '的', '时间', '。'],
              'She checked the post office hours online beforehand.',
              'Dia mencari tahu jam buka kantor pos secara daring terlebih dahulu.',
            ),
            say(
              ['到', '了', '邮局', '，', '她', '在', '一', '张', '单', '上', '写', '了', '住址', '。'],
              'At the post office she wrote her address on a form.',
              'Di kantor pos dia menulis alamat di sebuah formulir.',
            ),
            say(
              ['包裹', '里', '的', '物品', '很', '贵', '，', '所以', '她', '还', '买', '了', '保险', '。'],
              'The items inside were valuable, so she also bought insurance.',
              'Barang di dalam paket mahal, jadi dia juga membeli asuransi.',
            ),
            say(
              ['可是', '包裹', '太', '重', '了', '，', '超出', '了', '要求', '。'],
              'But the parcel was over the weight limit.',
              'Tapi berat paketnya melebihi batas.',
            ),
            say(
              ['最后', '，', '她', '把', '东西', '放', '进', '两', '个', '包裹', '，', '寄', '了', '出去', '。'],
              'In the end she put the things into two parcels and sent them.',
              'Akhirnya dia memasukkan barang-barangnya ke dua paket dan mengirimkannya.',
            ),
          ],
          removed: [1, 4],
          extra: [
            say(
              ['雅加达', '的', '夜市', '非常', '热闹', '。'],
              "Jakarta's night markets are very lively.",
              'Pasar malam Jakarta sangat ramai.',
            ),
          ],
        },
        { kind: K.Retell, passage: WALLET, keywords: ['丢失', '派出所', '登记', '路人', '领取'] },
        {
          kind: K.Compose,
          word: '万一',
          model: say(
            ['万一', '明天', '下雨', '，', '我们', '就', '在', '家', '看', '电影', '。'],
            "If it happens to rain tomorrow, we'll watch a film at home.",
            'Kalau-kalau besok hujan, kita nonton film di rumah saja.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write about a time you lost something or needed help: what happened, who helped you, and what you learned. Write at least 100 characters.',
            id: 'Tulis tentang saat kamu kehilangan sesuatu atau butuh bantuan: apa yang terjadi, siapa yang membantumu, dan apa yang kamu pelajari. Tulis minimal 100 karakter.',
          },
          minChars: 100,
          targets: ['丢失', '立即', '万一'],
          checklist: [
            { en: 'I said what happened and where.', id: 'Aku menyebutkan apa yang terjadi dan di mana.' },
            { en: 'I said what I did right away.', id: 'Aku menyebutkan apa yang langsung kulakukan.' },
            { en: 'I said who helped me.', id: 'Aku menyebutkan siapa yang membantuku.' },
            { en: 'I used 万一 or a 被……给 sentence.', id: 'Aku memakai 万一 atau kalimat 被……给.' },
          ],
          model: [
            say(
              ['去年', '夏天', '，', '我', '的', '护照', '在', '机场', '丢失', '了', '。'],
              'Last summer I lost my passport at the airport.',
              'Musim panas tahun lalu paspor saya hilang di bandara.',
            ),
            say(
              [
                '我',
                '急忙',
                '回',
                '到',
                '刚才',
                '坐',
                '过_guo',
                '的',
                '地方',
                '，',
                '可是',
                '到处',
                '都',
                '找',
                '不',
                '到',
                '。',
              ],
              'I hurried back to where I had been sitting, but it was nowhere.',
              'Saya buru-buru kembali ke tempat saya duduk tadi, tapi tidak ketemu di mana pun.',
            ),
            say(
              [
                '我',
                '立即',
                '去',
                '机场',
                '的',
                '派出所',
                '报警',
                '，',
                '在',
                '那里',
                '登记',
                '了',
                '我',
                '的',
                '住址',
                '和',
                '电话',
                '。',
              ],
              'I went straight to the airport police station and registered my address and phone number.',
              'Saya segera melapor ke pos polisi bandara dan mencatat alamat serta nomor telepon saya.',
            ),
            say(
              ['警察', '让', '我', '在', '旁边', '等候', '，', '还', '帮', '我', '打', '了', '几', '个', '电话', '。'],
              'The police had me wait nearby and made a few calls for me.',
              'Polisi meminta saya menunggu di samping dan membantu menelepon beberapa kali.',
            ),
            say(
              ['半', '个', '小时', '以后', '，', '一', '个', '路人', '把', '护照', '送', '了', '过来', '。'],
              'Half an hour later a passer-by brought the passport over.',
              'Setengah jam kemudian seorang pejalan kaki mengantarkan paspor itu.',
            ),
            say(
              ['从', '那', '以后', '，', '我', '出门', '总是', '事先', '检查', '好', '重要', '的', '东西', '。'],
              'Since then I always check my important things before I go out.',
              'Sejak itu, sebelum keluar saya selalu memeriksa barang-barang penting terlebih dahulu.',
            ),
            say(
              ['万一', '又', '丢', '了', '，', '我', '也', '知道', '应该', '怎么', '处理', '了', '。'],
              "If I ever lose something again, I'll know what to do.",
              'Kalau sampai hilang lagi, saya juga sudah tahu harus berbuat apa.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk5-u9-l8',
      title: { en: 'Review: getting things done', id: 'Ulasan: mengurus keperluan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '手续', options: ['手续', '身份', '保险'] },
        { kind: K.Listen, word: '邮寄', options: ['友谊', '邮寄', '有趣'] },
        {
          kind: K.Collocate,
          pairs: [
            ['拨打', '电话'],
            ['领取', '包裹'],
            ['处理', '问题'],
            ['买', '邮票'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['询问', '打听'],
          note: {
            en: '询问 is formal: you ask someone directly, often an office or staff (询问客服). 打听 is informal: you ask around to find something out, often from people who are not in charge (打听消息).',
            id: '询问 bersifat formal: bertanya langsung, sering kepada kantor atau petugas (询问客服). 打听 bersifat informal: bertanya-tanya untuk mencari tahu, sering kepada orang yang bukan penanggung jawab (打听消息).',
          },
          sentence: say(
            ['她', '打电话', '向', '银行', '询问', '卡', '的', '情况', '。'],
            'She called the bank to ask about her card.',
            'Dia menelepon bank untuk menanyakan keadaan kartunya.',
          ),
        },
        {
          kind: K.Compose,
          word: '随时',
          model: say(
            ['有', '问题', '你', '可以', '随时', '给', '我', '打电话', '。'],
            'You can call me any time if you have a problem.',
            'Kalau ada masalah kamu bisa meneleponku kapan saja.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '钱', '包', '被', '人', '给', '拿', '走', '了', '。'],
            'Someone took my wallet.',
            'Dompetku diambil orang.',
          ),
          distractors: ['丢失', '报警'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['请问', '，', '这', '张', '卡', '还', '能', '用', '吗', '？'],
            'Excuse me, can this card still be used?',
            'Permisi, kartu ini masih bisa dipakai?',
          ),
          options: [
            say(
              ['能', '，', '邮局', '在', '左边', '。'],
              'Yes, the post office is on the left.',
              'Bisa, kantor posnya di sebelah kiri.',
            ),
            say(
              ['我', '欠', '你', '一', '百', '块', '钱', '。'],
              'I owe you a hundred yuan.',
              'Aku berutang seratus yuan padamu.',
            ),
            say(
              ['不', '能', '，', '它', '上', '个', '月', '已经', '到期', '了', '。'],
              'No, it expired last month.',
              'Tidak, kartu ini sudah habis masa berlakunya bulan lalu.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['信封', '救护车', '不符', '占线'] },
        { kind: K.Listen, word: '派出所', options: ['出发', '图书馆', '派出所'] },
        { kind: K.Match, words: ['紧急', '询问', '退还', '确认'] },
      ],
    },
  ],
};
