import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** VOLUNTEER is Rina's account of her Saturdays at the neighbourhood service centre, the unit's main reading text. */
const VOLUNTEER: Passage = {
  title: { en: 'Saturdays at the service centre', id: 'Sabtu di pusat layanan' },
  lines: [
    {
      sentence: say(
        [
          '开学',
          '以后',
          '，',
          '我',
          '在',
          '学校',
          '附近',
          '的',
          '一',
          '个',
          '社区',
          '做',
          '志愿者',
          '，',
          '每',
          '个',
          '星期',
          '六',
          '去',
          '一',
          '次',
          '。',
        ],
        'After term started, I began volunteering in a neighbourhood near campus, once every Saturday.',
        'Setelah kuliah mulai, aku menjadi relawan di sebuah lingkungan dekat kampus, setiap hari Sabtu.',
      ),
    },
    {
      sentence: say(
        ['社区', '服务', '中心', '有', '一', '个', '窗口', '，', '专门', '帮', '居民', '办理', '各种', '事务', '。'],
        'The service centre has a window that handles all kinds of matters for residents.',
        'Pusat layanan punya loket khusus untuk mengurus berbagai urusan warga.',
      ),
    },
    {
      sentence: say(
        ['志愿者', '们', '轮流', '值班', '，', '我', '负责', '教', '老人', '用', '手机', '。'],
        'We volunteers take turns on duty, and my job is teaching older people to use their phones.',
        'Para relawan bergiliran jaga, dan tugasku mengajari orang tua memakai ponsel.',
      ),
    },
    {
      sentence: say(
        [
          '有',
          '一',
          '天',
          '，',
          '一',
          '位',
          '大爷',
          '特地',
          '走',
          '了',
          '很',
          '远',
          '的',
          '路',
          '来',
          '找',
          '我',
          '。',
        ],
        'One day an old man came a long way specially to find me.',
        'Suatu hari seorang kakek datang dari jauh khusus untuk menemuiku.',
      ),
    },
    {
      sentence: say(
        [
          '他',
          '说',
          '有',
          '人',
          '给',
          '他',
          '发',
          '短信',
          '，',
          '说',
          '他',
          '的',
          '银行卡',
          '有',
          '问题',
          '，',
          '要',
          '他',
          '把',
          '密码',
          '告诉',
          '对方',
          '。',
        ],
        'He said someone had texted him that his bank card had a problem and asked for his PIN.',
        'Katanya ada yang mengiriminya SMS bahwa kartu banknya bermasalah dan meminta PIN-nya.',
      ),
    },
    {
      sentence: say(
        ['我', '赶忙', '告诉', '他', '，', '这', '是', '骗子', '，', '千万', '不', '能', '上当', '。'],
        'I quickly told him it was a swindler and he must not fall for it.',
        'Aku buru-buru bilang itu penipu, jangan sampai tertipu.',
      ),
    },
    {
      sentence: say(
        [
          '大爷',
          '听',
          '了',
          '不禁',
          '笑',
          '了',
          '，',
          '说',
          '还',
          '好',
          '来',
          '问',
          '了',
          '我',
          '，',
          '不然',
          '就',
          '被',
          '人家',
          '骗',
          '了',
          '。',
        ],
        'The old man couldn’t help laughing and said it was lucky he asked me, or he’d have been cheated.',
        'Kakek itu tak tahan tertawa dan bilang untung dia bertanya padaku, kalau tidak dia sudah ditipu orang.',
      ),
    },
    {
      sentence: say(
        [
          '后来',
          '，',
          '社区',
          '在',
          '楼道',
          '里',
          '贴',
          '了',
          '一',
          '张',
          '公告',
          '，',
          '提醒',
          '大家',
          '小心',
          '欺骗',
          '。',
        ],
        'Later the neighbourhood put up a notice in the stairwells warning everyone about fraud.',
        'Kemudian pengurus lingkungan menempel pengumuman di lorong tangga, mengingatkan semua orang agar waspada penipuan.',
      ),
    },
    {
      sentence: say(
        [
          '公告',
          '上',
          '还',
          '写',
          '了',
          '社区',
          '的',
          '热线',
          '电话',
          '，',
          '居民',
          '有',
          '问题',
          '可以',
          '随时',
          '打',
          '。',
        ],
        'The notice also gave the neighbourhood hotline, which residents can call any time.',
        'Pengumuman itu juga mencantumkan nomor hotline yang bisa ditelepon warga kapan saja.',
      ),
    },
    {
      sentence: say(
        [
          '除了',
          '这些',
          '，',
          '邻居',
          '之间',
          '也',
          '常',
          '有',
          '一些',
          '小',
          '纠纷',
          '，',
          '比如',
          '噪声',
          '问题',
          '。',
        ],
        'Besides that, neighbours often have small disputes, such as over noise.',
        'Selain itu, antar tetangga sering ada perselisihan kecil, misalnya soal kebisingan.',
      ),
    },
    {
      sentence: say(
        ['社区', '的', '工作', '人员', '总是', '很', '耐心', '，', '从来', '不', '会', '不耐烦', '。'],
        'The neighbourhood staff are always patient and never lose their temper.',
        'Petugas lingkungan selalu sabar dan tidak pernah tidak sabaran.',
      ),
    },
    {
      sentence: say(
        [
          '做',
          '志愿者',
          '以后',
          '，',
          '我',
          '才',
          '明白',
          '，',
          '社区',
          '的',
          '秩序',
          '是',
          '很',
          '多',
          '人',
          '一起',
          '努力',
          '的',
          '结果',
          '。',
        ],
        'Volunteering taught me that order in a neighbourhood is the result of many people’s work.',
        'Setelah jadi relawan, aku baru mengerti bahwa ketertiban lingkungan adalah hasil kerja banyak orang.',
      ),
    },
  ],
};

/** NEIGHBOUR is Li Ming asking Rina what to do about his noisy neighbour, the unit's listening dialogue. */
const NEIGHBOUR: Passage = {
  title: { en: 'A noisy neighbour', id: 'Tetangga yang berisik' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['最近', '我', '隔壁', '的', '人', '每', '天', '晚上', '都', '放', '音乐', '，', '噪声', '特别', '大', '。'],
        'Lately the guy next door plays music every night. It’s really loud.',
        'Akhir-akhir ini tetangga sebelahku memutar musik setiap malam. Berisik sekali.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['你', '跟', '人家', '说', '过_guo', '吗', '？'],
        'Have you talked to him?',
        'Kamu sudah bicara dengannya?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '说',
          '过_guo',
          '一',
          '次',
          '，',
          '他',
          '有点儿',
          '不耐烦',
          '，',
          '我',
          '也',
          '不',
          '想',
          '跟',
          '他',
          '吵',
          '。',
        ],
        'Once. He got a bit impatient, and I don’t want to argue with him.',
        'Sekali. Dia agak tidak sabar, dan aku tidak mau bertengkar dengannya.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['你', '可以', '给', '社区', '打', '热线', '，', '社区', '会', '帮忙', '解决', '纠纷', '。'],
        'You could call the neighbourhood hotline. They help settle disputes.',
        'Kamu bisa menelepon hotline lingkungan. Mereka membantu menyelesaikan perselisihan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['我', '怕', '这样', '会', '影响', '邻居', '关系', '。'],
        'I’m afraid that would hurt things between us.',
        'Aku takut itu merusak hubungan bertetangga.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '那',
          '你',
          '先',
          '特意',
          '买',
          '一点儿',
          '水果',
          '送',
          '给',
          '他',
          '，',
          '再',
          '好好',
          '聊',
          '一',
          '聊',
          '。',
        ],
        'Then first buy him some fruit on purpose, and have a proper chat.',
        'Kalau begitu, belikan dia buah dengan sengaja dulu, lalu ngobrol baik-baik.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['这个', '办法', '不错', '，', '我', '明天', '就', '去', '。'],
        'Good idea. I’ll go tomorrow.',
        'Ide bagus. Besok aku ke sana.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['要是', '还', '不行', '，', '再', '投诉', '也', '不', '晚', '。'],
        'If that doesn’t work, it’s not too late to complain.',
        'Kalau masih tidak berhasil, mengadu pun belum terlambat.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['好', '，', '谢谢', '你', '。', '你们', '社区', '的', '志愿者', '工作', '怎么样', '？'],
        'OK, thanks. How’s your volunteering going?',
        'Oke, terima kasih. Bagaimana kerja relawanmu?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['很', '有意思', '，', '这个', '星期', '六', '我', '还', '要', '值班', '呢', '。'],
        'It’s interesting. I’m on duty again this Saturday.',
        'Menarik. Sabtu ini aku jaga lagi.',
      ),
    },
  ],
};

/** SCAM is the short story learners retell aloud. */
const SCAM: Passage = {
  title: { en: 'The text message', id: 'SMS itu' },
  lines: [
    {
      sentence: say(
        [
          '一',
          '位',
          '大爷',
          '收到',
          '了',
          '一',
          '条',
          '短信',
          '，',
          '要',
          '他',
          '告诉',
          '对方',
          '银行卡',
          '密码',
          '。',
        ],
        'An old man got a text asking for his bank card PIN.',
        'Seorang kakek menerima SMS yang meminta PIN kartu banknya.',
      ),
    },
    {
      sentence: say(
        ['他', '觉得', '不', '对', '，', '就', '特地', '到', '社区', '来', '问', '丽娜', '。'],
        'He felt something was wrong and came specially to the neighbourhood centre to ask Rina.',
        'Dia merasa ada yang aneh, lalu khusus datang ke pusat layanan untuk bertanya pada Rina.',
      ),
    },
    {
      sentence: say(
        ['丽娜', '赶忙', '告诉', '他', '，', '发', '短信', '的', '是', '骗子', '。'],
        'Rina quickly told him the sender was a swindler.',
        'Rina buru-buru bilang pengirimnya penipu.',
      ),
    },
    {
      sentence: say(
        ['大爷', '很', '高兴', '自己', '没有', '上当', '。'],
        'The old man was glad he hadn’t been fooled.',
        'Kakek itu senang dia tidak tertipu.',
      ),
    },
    {
      sentence: say(
        ['后来', '，', '社区', '贴', '了', '一', '张', '公告', '，', '提醒', '大家', '小心', '。'],
        'Later the neighbourhood put up a notice to warn everyone.',
        'Kemudian pengurus lingkungan menempel pengumuman untuk mengingatkan semua orang.',
      ),
    },
  ],
};

/**
 * HSK6_UNIT5 follows Rina's Saturdays as a neighbourhood volunteer in Beijing:
 * helping older residents, a phone scam, noise between neighbours. It uses
 * 2025 levels 1–5, HSK 6 unit 1 and this unit's level-6 words only.
 * Grammar: 〔六级 412〕 人家 and 〔六级 419〕 不禁、赶忙、特地、特意、偷偷. All text is original.
 */
export const HSK6_UNIT5: Unit = {
  id: 'hsk6-u5',
  level: 6,
  title: { en: 'Neighbourhood life', id: 'Kehidupan bertetangga' },
  scene: {
    en: 'Rina volunteers at a neighbourhood service centre in Beijing',
    id: 'Rina menjadi relawan di pusat layanan lingkungan di Beijing',
  },
  goal: {
    en: 'I can deal with neighbourhood services, a problem with neighbours and warnings about scams.',
    id: 'Saya bisa mengurus layanan lingkungan, masalah dengan tetangga, dan peringatan penipuan.',
  },
  emblem: '秩序',
  lessons: [
    {
      id: 'hsk6-u5-l1',
      title: { en: 'At the service window', id: 'Di loket layanan' },
      teaches: ['公告', '启事', '热线', '窗口', '事务', '值班', '轮流', '收取', '转交', '归还'],
      exercises: [
        {
          kind: K.NewWord,
          word: '公告',
          example: say(
            ['社区', '在', '门口', '贴', '了', '一', '张', '公告', '。'],
            'The neighbourhood put up a notice at the gate.',
            'Pengurus lingkungan menempel pengumuman di gerbang.',
          ),
          collocations: [say(['贴', '公告'], 'put up a notice', 'menempel pengumuman')],
        },
        {
          kind: K.NewWord,
          word: '启事',
          example: say(
            ['她', '捡', '到', '一', '把', '钥匙', '，', '就', '写', '了', '一', '张', '启事', '。'],
            'She found a key and wrote a found-item notice.',
            'Dia menemukan kunci, lalu menulis pengumuman barang temuan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '启事', options: ['启事', '公告', '通知'] },
        {
          kind: K.NewWord,
          word: '热线',
          example: say(
            ['有', '问题', '可以', '打', '社区', '的', '热线', '电话', '。'],
            'If you have a problem, call the neighbourhood hotline.',
            'Kalau ada masalah, telepon hotline lingkungan.',
          ),
          collocations: [say(['热线', '电话'], 'hotline number', 'nomor hotline')],
        },
        {
          kind: K.NewWord,
          word: '窗口',
          example: say(
            ['办', '这', '件', '事', '要', '去', '三', '号', '窗口', '。'],
            'For this you need to go to window three.',
            'Untuk urusan ini kamu harus ke loket tiga.',
          ),
        },
        { kind: K.Listen, word: '窗口', options: ['窗口', '窗户', '出口'] },
        {
          kind: K.NewWord,
          word: '事务',
          example: say(
            ['服务', '中心', '帮', '居民', '办理', '各种', '事务', '。'],
            'The service centre handles all kinds of matters for residents.',
            'Pusat layanan mengurus berbagai urusan warga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '值班',
          example: say(
            ['今天', '晚上', '是', '王', '师傅', '值班', '。'],
            'Mr Wang is on duty tonight.',
            'Malam ini Pak Wang yang jaga.',
          ),
          collocations: [say(['轮流', '值班'], 'take turns on duty', 'bergiliran jaga')],
        },
        {
          kind: K.NewWord,
          word: '轮流',
          example: say(
            ['志愿者', '们', '每', '个', '星期', '轮流', '来', '帮忙', '。'],
            'The volunteers take turns helping every week.',
            'Para relawan bergiliran membantu setiap minggu.',
          ),
        },
        { kind: K.Listen, word: '轮流', options: ['轮流', '留学', '交流'] },
        {
          kind: K.NewWord,
          word: '收取',
          example: say(
            ['这', '项', '服务', '不', '收取', '任何', '费用', '。'],
            'This service charges no fee at all.',
            'Layanan ini tidak memungut biaya apa pun.',
          ),
          collocations: [say(['收取', '费用'], 'charge a fee', 'memungut biaya')],
        },
        {
          kind: K.NewWord,
          word: '转交',
          example: say(
            ['请', '把', '这个', '包裹', '转交', '给', '楼', '下', '的', '阿姨', '。'],
            'Please pass this parcel on to the lady downstairs.',
            'Tolong teruskan paket ini ke ibu di lantai bawah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '归还',
          example: say(
            ['借', '的', '东西', '要', '按时', '归还', '。'],
            'Borrowed things must be returned on time.',
            'Barang pinjaman harus dikembalikan tepat waktu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '归还', options: ['归还', '收取', '转交'] },
        {
          kind: K.Collocate,
          pairs: [
            ['贴', '公告'],
            ['收取', '费用'],
            ['按时', '归还'],
            ['轮流', '值班'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '项', '服务', '不', '收取', '费用', '。'],
            'This service is free of charge.',
            'Layanan ini gratis.',
          ),
          distractors: ['归还', '窗口'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '每', '个', '星期', '轮流', '值班', '。'],
            'We take turns on duty every week.',
            'Kami bergiliran jaga setiap minggu.',
          ),
          distractors: ['热线', '事务'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '这',
              '本',
              '书',
              '你',
              '看',
              '完',
              '了',
              '吗',
              '？',
              '图书馆',
              '要',
              '你',
              '下',
              '个',
              '星期',
              '归还',
              '。',
            ],
            'Have you finished this book? The library wants it back next week.',
            'Bukunya sudah selesai kamu baca? Perpustakaan minta dikembalikan minggu depan.',
          ),
          options: [
            say(
              ['看', '完', '了', '，', '我', '明天', '就', '去', '还', '。'],
              'Yes, I’ll return it tomorrow.',
              'Sudah, besok aku kembalikan.',
            ),
            say(['图书馆', '很', '大', '。'], 'The library is big.', 'Perpustakaannya besar.'),
            say(['我', '不', '喜欢', '喝', '茶', '。'], 'I don’t like tea.', 'Aku tidak suka teh.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['公告', '热线', '值班', '转交'] },
      ],
    },
    {
      id: 'hsk6-u5-l2',
      title: { en: 'Trouble next door', id: 'Masalah dengan tetangga' },
      teaches: ['隔壁', '楼道', '晾', '噪声', '妨碍', '纠纷', '打架', '不耐烦', '投诉', '清洁'],
      exercises: [
        {
          kind: K.NewWord,
          word: '隔壁',
          example: say(
            ['我', '隔壁', '住', '着', '一', '位', '老', '太太', '。'],
            'An old lady lives next door to me.',
            'Seorang nenek tinggal di sebelahku.',
          ),
        },
        {
          kind: K.NewWord,
          word: '楼道',
          example: say(
            ['楼道', '里', '不', '能', '放', '自行车', '。'],
            'Bikes can’t be left in the stairwell.',
            'Sepeda tidak boleh ditaruh di lorong tangga.',
          ),
        },
        { kind: K.Listen, word: '楼道', options: ['楼道', '知道', '楼梯'] },
        {
          kind: K.NewWord,
          word: '晾',
          example: say(
            ['她', '把', '衣服', '晾', '在', '阳台', '上', '。'],
            'She hung the clothes out on the balcony.',
            'Dia menjemur pakaian di balkon.',
          ),
          collocations: [say(['晾', '衣服'], 'hang out the washing', 'menjemur pakaian')],
        },
        {
          kind: K.NewWord,
          word: '噪声',
          example: say(
            ['马路', '上', '的', '噪声', '太', '大', '了', '，', '我', '睡', '不', '着_zhao2', '。'],
            'The traffic noise is too loud; I can’t sleep.',
            'Bising jalan raya terlalu keras, aku tidak bisa tidur.',
          ),
        },
        { kind: K.ChooseMeaning, word: '噪声', options: ['噪声', '声音', '音乐'] },
        {
          kind: K.NewWord,
          word: '妨碍',
          example: say(
            ['晚上', '放', '音乐', '会', '妨碍', '别人', '休息', '。'],
            'Playing music at night stops others from resting.',
            'Memutar musik malam hari mengganggu istirahat orang lain.',
          ),
          collocations: [say(['妨碍', '别人'], 'get in others’ way', 'mengganggu orang lain')],
        },
        {
          kind: K.NewWord,
          word: '纠纷',
          example: say(
            ['两', '家', '邻居', '因为', '停车', '发生', '了', '纠纷', '。'],
            'Two neighbours had a dispute over parking.',
            'Dua tetangga berselisih soal parkir.',
          ),
        },
        { kind: K.Listen, word: '纠纷', options: ['纠纷', '十分', '积极'] },
        {
          kind: K.NewWord,
          word: '打架',
          example: say(
            ['两', '个', '孩子', '在', '楼', '下', '打架', '，', '妈妈', '赶紧', '去', '拉', '开', '他们', '。'],
            'Two kids were fighting downstairs, and a mum hurried to pull them apart.',
            'Dua anak berkelahi di bawah, dan seorang ibu buru-buru melerai mereka.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不耐烦',
          example: say(
            ['排', '了', '一', '个', '小时', '的', '队', '，', '他', '有点儿', '不耐烦', '了', '。'],
            'After queuing for an hour, he got a bit impatient.',
            'Setelah antre satu jam, dia mulai tidak sabar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '投诉',
          example: say(
            ['有', '人', '向', '社区', '投诉', '楼', '上', '的', '噪声', '。'],
            'Someone complained to the neighbourhood about the noise upstairs.',
            'Ada yang mengadu ke pengurus soal bising dari lantai atas.',
          ),
          collocations: [
            say(['向', '社区', '投诉'], 'complain to the neighbourhood office', 'mengadu ke pengurus lingkungan'),
          ],
        },
        {
          kind: K.NewWord,
          word: '清洁',
          example: say(
            ['请', '大家', '保持', '楼道', '清洁', '。'],
            'Please keep the stairwell clean.',
            'Mohon jaga kebersihan lorong tangga.',
          ),
        },
        { kind: K.ChooseMeaning, word: '投诉', options: ['投诉', '打架', '妨碍'] },
        {
          kind: K.Contrast,
          words: ['打架', '吵'],
          note: {
            en: '打架 is a fight with hands or fists. 吵 is a quarrel with words only (跟他吵), and can also mean noisy.',
            id: '打架 adalah berkelahi dengan tangan. 吵 adalah bertengkar dengan kata-kata saja (跟他吵), dan juga bisa berarti berisik.',
          },
          sentence: say(
            ['两', '个', '男', '孩子', '在', '楼', '下', '打架', '。'],
            'Two boys are fighting downstairs.',
            'Dua anak laki-laki berkelahi di bawah.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['晚上', '的', '噪声', '妨碍', '了', '大家', '休息', '。'],
            'The noise at night kept everyone from resting.',
            'Bising malam hari mengganggu istirahat semua orang.',
          ),
          distractors: ['晾', '清洁'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['他', '向', '社区', '投诉', '了', '隔壁', '的', '邻居', '。'],
            'He complained to the neighbourhood about the neighbour next door.',
            'Dia mengadukan tetangga sebelah ke pengurus lingkungan.',
          ),
          distractors: ['纠纷', '楼道'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['楼', '上', '的', '噪声', '太', '大', '了', '，', '怎么办', '？'],
            'The noise upstairs is terrible. What should I do?',
            'Bising dari atas keterlaluan. Bagaimana ini?',
          ),
          options: [
            say(
              ['我', '已经', '晾', '好', '衣服', '了', '。'],
              'I’ve hung the washing out.',
              'Aku sudah menjemur pakaian.',
            ),
            say(
              ['先', '跟', '邻居', '好好', '说', '，', '不行', '再', '投诉', '。'],
              'Talk to them nicely first; if that fails, complain.',
              'Bicara baik-baik dulu, kalau tidak berhasil baru mengadu.',
            ),
            say(
              ['隔壁', '有', '一', '家', '超市', '。'],
              'There’s a supermarket next door.',
              'Di sebelah ada supermarket.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['隔壁', '纠纷', '不耐烦', '清洁'] },
      ],
    },
    {
      id: 'hsk6-u5-l3',
      title: { en: 'Keeping order', id: 'Menjaga ketertiban' },
      teaches: ['清理', '清扫', '秩序', '人行道', '拦', '闭', '不许', '空闲', '户', '人家'],
      exercises: [
        {
          kind: K.NewWord,
          word: '清理',
          example: say(
            ['周末', '大家', '一起', '清理', '楼道', '里', '的', '旧', '家具', '。'],
            'At the weekend everyone cleared the old furniture out of the stairwell.',
            'Akhir pekan semua orang bersama membersihkan perabot lama di lorong tangga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '清扫',
          example: say(
            ['下', '雪', '以后', '，', '工作', '人员', '很', '早', '就', '出来', '清扫', '。'],
            'After the snow, workers came out early to sweep.',
            'Setelah salju turun, petugas keluar pagi-pagi untuk menyapu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '清扫', options: ['清扫', '清理', '清洁'] },
        {
          kind: K.NewWord,
          word: '秩序',
          example: say(
            ['志愿者', '在', '门口', '维持', '秩序', '。'],
            'Volunteers kept order at the gate.',
            'Relawan menjaga ketertiban di gerbang.',
          ),
          collocations: [say(['遵守', '秩序'], 'keep to the rules; be orderly', 'tertib')],
        },
        {
          kind: K.NewWord,
          word: '人行道',
          example: say(
            ['人行道', '上', '不许', '停车', '。'],
            'No parking on the pavement.',
            'Dilarang parkir di trotoar.',
          ),
        },
        { kind: K.Listen, word: '人行道', options: ['人行道', '行人', '自行车'] },
        {
          kind: K.NewWord,
          word: '拦',
          example: say(
            ['保安', '拦', '住', '了', '一', '辆', '想', '开', '进来', '的', '车', '。'],
            'The guard stopped a car that tried to drive in.',
            'Satpam menghentikan mobil yang mau masuk.',
          ),
        },
        {
          kind: K.NewWord,
          word: '闭',
          example: say(
            ['他', '闭', '上', '眼睛', '，', '想', '了', '一会儿', '。'],
            'He closed his eyes and thought for a moment.',
            'Dia memejamkan mata dan berpikir sejenak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不许',
          example: say(
            ['这里', '不许', '大', '声', '说话', '。'],
            'No loud talking here.',
            'Di sini tidak boleh bicara keras.',
          ),
        },
        { kind: K.Listen, word: '不许', options: ['不许', '不行', '不错'] },
        {
          kind: K.NewWord,
          word: '空闲',
          example: say(
            ['她', '空闲', '的', '时候', '喜欢', '去', '社区', '帮忙', '。'],
            'In her free time she likes helping at the neighbourhood centre.',
            'Di waktu luang dia suka membantu di pusat lingkungan.',
          ),
          collocations: [say(['空闲', '时间'], 'free time', 'waktu luang')],
        },
        {
          kind: K.NewWord,
          word: '户',
          example: say(
            ['我们', '楼', '里', '一共', '住', '着', '三', '十', '户', '人家', '。'],
            'Thirty households live in this building.',
            'Ada tiga puluh keluarga yang tinggal di gedung ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '人家',
          example: say(
            ['这', '是', '人家', '的', '东西', '，', '我们', '不', '能', '随便', '拿', '。'],
            'This belongs to someone else; we can’t just take it.',
            'Ini barang orang lain, kita tidak boleh sembarangan mengambilnya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '空闲', options: ['空闲', '秩序', '人行道'] },
        {
          kind: K.Collocate,
          pairs: [
            ['维持', '秩序'],
            ['闭', '眼睛'],
            ['空闲', '时间'],
            ['清理', '垃圾'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['人行道', '上', '不许', '停车', '。'],
            'No parking on the pavement.',
            'Dilarang parkir di trotoar.',
          ),
          distractors: ['拦', '户'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['人家', '帮', '了', '我们', '，', '我们', '要', '好好', '感谢', '人家', '。'],
            'They helped us, so we should thank them properly.',
            'Mereka sudah membantu kita, kita harus berterima kasih dengan baik.',
          ),
          distractors: ['闭', '清扫'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '这个', '星期', '有', '空闲', '时间', '吗', '？'],
            'Do you have any free time this week?',
            'Minggu ini kamu ada waktu luang?',
          ),
          options: [
            say(
              ['有', '，', '星期天', '下午', '我', '没有', '事', '。'],
              'Yes, I’m free on Sunday afternoon.',
              'Ada, Minggu sore aku kosong.',
            ),
            say(['我', '闭', '上', '了', '眼睛', '。'], 'I closed my eyes.', 'Aku memejamkan mata.'),
            say(['人行道', '很', '干净', '。'], 'The pavement is clean.', 'Trotoarnya bersih.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['清理', '秩序', '拦', '户'] },
      ],
    },
    {
      id: 'hsk6-u5-l4',
      title: { en: 'Watch out for scams', id: 'Waspada penipuan' },
      teaches: ['骗子', '欺骗', '上当', '偷', '偷偷', '小偷儿', '公安', '不禁', '赶忙', '特地', '特意'],
      exercises: [
        {
          kind: K.NewWord,
          word: '骗子',
          example: say(
            ['骗子', '常常', '给', '老人', '发', '短信', '。'],
            'Swindlers often text older people.',
            'Penipu sering mengirim SMS ke orang tua.',
          ),
        },
        {
          kind: K.NewWord,
          word: '欺骗',
          example: say(
            ['他', '用', '假', '消息', '欺骗', '了', '很', '多', '人', '。'],
            'He deceived many people with false news.',
            'Dia menipu banyak orang dengan kabar palsu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '上当',
          example: say(
            ['你', '千万', '别', '上当', '，', '银行', '不', '会', '要', '你', '的', '密码', '。'],
            'Don’t fall for it. A bank never asks for your PIN.',
            'Jangan sampai tertipu, bank tidak akan meminta PIN-mu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '上当', options: ['上当', '欺骗', '骗子'] },
        {
          kind: K.NewWord,
          word: '偷',
          example: say(
            ['有', '人', '偷', '了', '他', '的', '自行车', '。'],
            'Someone stole his bike.',
            'Ada yang mencuri sepedanya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '偷偷',
          example: say(
            ['孩子', '偷偷', '拿', '了', '妈妈', '的', '手机', '。'],
            'The child secretly took his mum’s phone.',
            'Anak itu diam-diam mengambil ponsel ibunya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '小偷儿',
          example: say(
            ['保安', '抓', '住', '了', '一', '个', '小偷儿', '。'],
            'The guard caught a thief.',
            'Satpam menangkap seorang pencuri.',
          ),
        },
        { kind: K.Listen, word: '小偷儿', options: ['小偷儿', '小时', '小说'] },
        {
          kind: K.NewWord,
          word: '公安',
          example: say(
            ['丢', '了', '证件', '，', '要', '马上', '去', '公安', '部门', '报警', '。'],
            'If you lose your ID, report it to the police straight away.',
            'Kalau kehilangan kartu identitas, segera lapor ke polisi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不禁',
          example: say(
            ['听', '到', '这个', '消息', '，', '大家', '不禁', '笑', '了', '起来', '。'],
            'Hearing the news, everyone couldn’t help laughing.',
            'Mendengar kabar itu, semua orang tak tahan tertawa.',
          ),
        },
        { kind: K.Listen, word: '不禁', options: ['不禁', '不仅', '不久'] },
        {
          kind: K.NewWord,
          word: '赶忙',
          example: say(
            ['看', '到', '老人', '摔', '倒', '了', '，', '她', '赶忙', '跑', '过去', '。'],
            'Seeing the old man fall, she rushed over.',
            'Melihat orang tua itu jatuh, dia buru-buru berlari ke sana.',
          ),
        },
        {
          kind: K.NewWord,
          word: '特地',
          example: say(
            ['朋友', '特地', '从', '上', '海', '来', '看', '我', '。'],
            'My friend came all the way from Shanghai to see me.',
            'Temanku datang khusus dari Shanghai untuk menjengukku.',
          ),
        },
        {
          kind: K.NewWord,
          word: '特意',
          example: say(
            ['这', '件', '礼物', '是', '我', '特意', '为', '你', '准备', '的', '。'],
            'I chose this present especially for you.',
            'Hadiah ini sengaja kusiapkan untukmu.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['特地', '特意'],
          note: {
            en: 'Both mean “specially”. 特地 stresses making a special trip or effort for one purpose (特地来看你). 特意 stresses that something was done on purpose, deliberately (特意准备).',
            id: 'Keduanya berarti “khusus”. 特地 menekankan datang atau berusaha khusus untuk satu tujuan (特地来看你). 特意 menekankan dilakukan dengan sengaja (特意准备).',
          },
          sentence: say(
            ['他', '特地', '开车', '送', '我', '去', '机场', '。'],
            'He drove me to the airport specially.',
            'Dia khusus mengantarku ke bandara.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['他', '差', '一点儿', '上', '了', '骗子', '的', '当', '。'],
            'He nearly fell for the swindler’s trick.',
            'Dia hampir tertipu oleh penipu itu.',
          ),
          distractors: ['偷偷', '公安'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['听', '到', '这里', '，', '她', '不禁', '笑', '了', '。'],
            'At this point, she couldn’t help laughing.',
            'Sampai di sini, dia tak tahan tertawa.',
          ),
          distractors: ['赶忙', '特意'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['有', '人', '打电话', '说', '你', '中', '了', '大', '奖', '，', '要', '你', '先', '交', '钱', '。'],
            'Someone called saying you’ve won a big prize and must pay first.',
            'Ada yang menelepon bilang kamu menang hadiah besar dan harus bayar dulu.',
          ),
          options: [
            say(
              ['太', '好', '了', '，', '我', '马上', '交', '钱', '。'],
              'Great, I’ll pay right away.',
              'Bagus, aku langsung bayar.',
            ),
            say(
              ['这', '一定', '是', '骗子', '，', '我', '不', '会', '上当', '的', '。'],
              'That must be a swindler. I won’t fall for it.',
              'Itu pasti penipu. Aku tidak akan tertipu.',
            ),
            say(['我', '喜欢', '打电话', '。'], 'I like making phone calls.', 'Aku suka menelepon.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['骗子', '偷偷', '公安', '赶忙'] },
      ],
    },
    {
      id: 'hsk6-u5-l5',
      title: { en: 'Reading: Saturdays at the service centre', id: 'Membaca: Sabtu di pusat layanan' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: VOLUNTEER },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔六级 412〕 人家: other people, someone else', id: '〔六级 412〕 人家: orang lain' },
            pattern: '人家 = 别人 / 那个人（说话人和听话人以外的人）',
            rule: {
              en: '人家 (rénjia) points to people other than the speaker and listener: “others” in general, or a person both already know about. 被人家骗了 = cheated by someone. 感谢人家 = thank them. It sounds more spoken and friendly than 别人.',
              id: '人家 (rénjia) menunjuk orang selain pembicara dan pendengar: “orang lain” secara umum, atau orang yang sudah diketahui keduanya. 被人家骗了 = ditipu orang. 感谢人家 = berterima kasih pada mereka. Lebih lisan dan akrab daripada 别人.',
            },
            examples: [
              say(
                ['大爷', '说', '还', '好', '来', '问', '了', '我', '，', '不然', '就', '被', '人家', '骗', '了', '。'],
                'The old man said it was lucky he asked me, or he’d have been cheated.',
                'Kakek bilang untung dia bertanya padaku, kalau tidak sudah ditipu orang.',
              ),
              say(
                ['这', '是', '人家', '的', '东西', '，', '我们', '不', '能', '随便', '拿', '。'],
                'This belongs to someone else; we can’t just take it.',
                'Ini barang orang lain, kita tidak boleh sembarangan mengambilnya.',
              ),
              say(
                ['你', '跟', '人家', '说', '过_guo', '吗', '？'],
                'Have you talked to him?',
                'Kamu sudah bicara dengannya?',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔六级 419〕 Manner adverbs: 不禁, 赶忙, 特地, 特意, 偷偷',
              id: '〔六级 419〕 Kata keterangan cara: 不禁, 赶忙, 特地, 特意, 偷偷',
            },
            pattern: '主语 + 不禁 / 赶忙 / 特地 / 特意 / 偷偷 + 动词',
            rule: {
              en: 'These adverbs go before the verb and say how something is done: 不禁 “can’t help (doing)”, 赶忙 “hurriedly, at once”, 特地 “making a special trip for it”, 特意 “on purpose”, 偷偷 “secretly”.',
              id: 'Kata keterangan ini diletakkan sebelum kata kerja dan menyatakan cara: 不禁 “tak tahan (melakukan)”, 赶忙 “buru-buru”, 特地 “khusus datang untuk itu”, 特意 “sengaja”, 偷偷 “diam-diam”.',
            },
            examples: [
              say(
                ['我', '赶忙', '告诉', '他', '，', '这', '是', '骗子', '，', '千万', '不', '能', '上当', '。'],
                'I quickly told him it was a swindler and he must not fall for it.',
                'Aku buru-buru bilang itu penipu, jangan sampai tertipu.',
              ),
              say(
                [
                  '有',
                  '一',
                  '天',
                  '，',
                  '一',
                  '位',
                  '大爷',
                  '特地',
                  '走',
                  '了',
                  '很',
                  '远',
                  '的',
                  '路',
                  '来',
                  '找',
                  '我',
                  '。',
                ],
                'One day an old man came a long way specially to find me.',
                'Suatu hari seorang kakek datang dari jauh khusus untuk menemuiku.',
              ),
              say(
                ['听', '到', '这个', '消息', '，', '大家', '不禁', '笑', '了', '起来', '。'],
                'Hearing the news, everyone couldn’t help laughing.',
                'Mendengar kabar itu, semua orang tak tahan tertawa.',
              ),
              say(
                ['孩子', '偷偷', '拿', '了', '妈妈', '的', '手机', '。'],
                'The child secretly took his mum’s phone.',
                'Anak itu diam-diam mengambil ponsel ibunya.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: VOLUNTEER,
          question: {
            prompt: say(
              ['丽娜', '在', '社区', '负责', '做', '什么', '？'],
              'What does Rina do at the neighbourhood centre?',
              'Apa tugas Rina di pusat lingkungan?',
            ),
            options: [
              say(['清扫', '楼道'], 'Sweep the stairwells', 'Menyapu lorong tangga'),
              say(
                ['教', '老人', '用', '手机'],
                'Teach older people to use phones',
                'Mengajari orang tua memakai ponsel',
              ),
              say(['收取', '费用'], 'Collect fees', 'Memungut biaya'),
              say(['打', '热线', '电话'], 'Call the hotline', 'Menelepon hotline'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: VOLUNTEER,
          question: {
            prompt: say(
              ['短信', '要', '大爷', '做', '什么', '？'],
              'What did the text ask the old man to do?',
              'Apa yang diminta SMS itu dari kakek?',
            ),
            options: [
              say(['去', '银行', '办', '卡'], 'Open a bank card', 'Membuat kartu bank'),
              say(['给', '社区', '打电话'], 'Call the neighbourhood office', 'Menelepon pengurus lingkungan'),
              say(['把', '密码', '告诉', '对方'], 'Give his PIN to the sender', 'Memberi tahu PIN-nya'),
              say(['归还', '一', '本', '书'], 'Return a book', 'Mengembalikan buku'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: VOLUNTEER,
          question: {
            prompt: say(
              ['社区', '为什么', '在', '楼道', '里', '贴', '公告', '？'],
              'Why did the neighbourhood put a notice in the stairwells?',
              'Mengapa pengurus menempel pengumuman di lorong tangga?',
            ),
            options: [
              say(
                ['提醒', '大家', '小心', '欺骗'],
                'To warn everyone about fraud',
                'Mengingatkan semua orang agar waspada penipuan',
              ),
              say(['找', '志愿者', '值班'], 'To find volunteers for duty', 'Mencari relawan jaga'),
              say(['告诉', '大家', '不许', '停车'], 'To ban parking', 'Melarang parkir'),
              say(
                ['请', '大家', '清理', '楼道'],
                'To ask people to clear the stairwells',
                'Meminta warga membersihkan lorong',
              ),
            ],
            answer: 0,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: VOLUNTEER,
          question: {
            prompt: say(
              ['根据', '上面', '的', '内容', '，', '下面', '哪个', '是', '对', '的', '？'],
              'According to the text, which is true?',
              'Menurut teks, mana yang benar?',
            ),
            options: [
              say(
                ['丽娜', '每', '天', '都', '去', '社区'],
                'Rina goes to the centre every day',
                'Rina ke pusat lingkungan setiap hari',
              ),
              say(['大爷', '上', '了', '骗子', '的', '当'], 'The old man was cheated', 'Kakek itu tertipu'),
              say(['工作', '人员', '常常', '不耐烦'], 'The staff are often impatient', 'Petugas sering tidak sabar'),
              say(
                ['邻居', '之间', '常', '有', '小', '纠纷'],
                'Neighbours often have small disputes',
                'Antar tetangga sering ada perselisihan kecil',
              ),
            ],
            answer: 3,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              [
                '一',
                '位',
                '大爷',
                '特地',
                '来',
                '问',
                '丽娜',
                '，',
                '丽娜',
                '赶忙',
                '告诉',
                '他',
                '不要',
                '上当',
                '。',
              ],
              'An old man came specially to ask Rina, and she quickly told him not to be fooled.',
              'Seorang kakek datang khusus bertanya pada Rina, dan Rina buru-buru bilang jangan sampai tertipu.',
            ),
            say(
              ['社区', '的', '热线', '电话', '可以', '帮', '居民', '解决', '纠纷', '。'],
              'The neighbourhood hotline helps residents settle disputes.',
              'Hotline lingkungan membantu warga menyelesaikan perselisihan.',
            ),
          ],
          gaps: [
            { line: 0, index: 3, options: ['特地', '偷偷', '不禁', '轮流'] },
            { line: 0, index: 9, options: ['赶忙', '空闲', '不许', '归还'] },
            { line: 1, index: 2, options: ['热线', '窗口', '公告', '启事'] },
            { line: 1, index: 8, options: ['纠纷', '秩序', '噪声', '事务'] },
          ],
        },
      ],
    },
    {
      id: 'hsk6-u5-l6',
      title: { en: 'Listening: a noisy neighbour', id: 'Mendengar: tetangga yang berisik' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: NEIGHBOUR,
          question: {
            prompt: say(
              ['李明', '遇到', '了', '什么', '问题', '？'],
              'What problem does Li Ming have?',
              'Masalah apa yang dihadapi Li Ming?',
            ),
            options: [
              say(['自行车', '被', '偷', '了'], 'His bike was stolen', 'Sepedanya dicuri'),
              say(
                ['隔壁', '晚上', '噪声', '很', '大'],
                'It’s noisy next door at night',
                'Tetangga sebelah berisik malam hari',
              ),
              say(['收到', '了', '骗子', '的', '短信'], 'He got a scam text', 'Dia menerima SMS penipuan'),
              say(['楼道', '不', '干净'], 'The stairwell is dirty', 'Lorong tangga kotor'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: NEIGHBOUR,
          question: {
            prompt: say(
              ['丽娜', '让', '李明', '先', '做', '什么', '？'],
              'What does Rina tell Li Ming to do first?',
              'Apa yang disarankan Rina untuk dilakukan Li Ming lebih dulu?',
            ),
            options: [
              say(['马上', '投诉'], 'Complain at once', 'Langsung mengadu'),
              say(['搬家'], 'Move house', 'Pindah rumah'),
              say(
                ['买', '水果', '送', '给', '邻居', '，', '好好', '聊', '一', '聊'],
                'Take the neighbour some fruit and have a chat',
                'Membawakan buah untuk tetangga dan ngobrol',
              ),
              say(['跟', '邻居', '吵', '架'], 'Argue with the neighbour', 'Bertengkar dengan tetangga'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: NEIGHBOUR,
          question: {
            prompt: say(
              ['丽娜', '这个', '星期', '六', '要', '做', '什么', '？'],
              'What is Rina doing this Saturday?',
              'Apa yang akan dilakukan Rina Sabtu ini?',
            ),
            options: [
              say(['去', '社区', '值班'], 'Be on duty at the neighbourhood centre', 'Jaga di pusat lingkungan'),
              say(['去', '李明', '家'], 'Go to Li Ming’s place', 'Ke rumah Li Ming'),
              say(['去', '银行'], 'Go to the bank', 'Ke bank'),
              say(['在', '家', '休息'], 'Rest at home', 'Istirahat di rumah'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['丽娜', '开始', '在', '社区', '做', '志愿者', '。'],
              'Rina starts volunteering in the neighbourhood.',
              'Rina mulai menjadi relawan di lingkungan.',
            ),
            say(
              ['一', '位', '大爷', '收到', '了', '一', '条', '奇怪', '的', '短信', '。'],
              'An old man gets a strange text.',
              'Seorang kakek menerima SMS aneh.',
            ),
            say(
              ['他', '特地', '到', '服务', '中心', '来', '问', '丽娜', '。'],
              'He comes specially to the centre to ask Rina.',
              'Dia khusus datang ke pusat layanan bertanya pada Rina.',
            ),
            say(
              ['丽娜', '赶忙', '告诉', '他', '那', '是', '骗子', '。'],
              'Rina quickly tells him it’s a swindler.',
              'Rina buru-buru bilang itu penipu.',
            ),
            say(
              ['社区', '在', '楼道', '里', '贴', '了', '公告', '。'],
              'The neighbourhood puts up notices in the stairwells.',
              'Pengurus menempel pengumuman di lorong tangga.',
            ),
          ],
          hint: { en: 'Put the story in order.', id: 'Urutkan ceritanya.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['你', '千万', '别', '上当', '，', '银行', '不', '会', '要', '你', '的', '密码', '。'],
            'Don’t fall for it. A bank never asks for your PIN.',
            'Jangan sampai tertipu, bank tidak akan meminta PIN-mu.',
          ),
        },
      ],
    },
    {
      id: 'hsk6-u5-l7',
      title: { en: 'Writing: life in my building', id: 'Menulis: kehidupan di gedungku' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['我', '住', '的', '楼', '里', '一共', '有', '二', '十', '户', '人家', '。'],
              'Twenty households live in my building.',
              'Di gedungku ada dua puluh keluarga.',
            ),
            say(
              ['以前', '，', '楼道', '里', '放', '着', '很', '多', '旧', '家具', '，', '很', '不', '安全', '。'],
              'The stairwell used to be full of old furniture, which wasn’t safe.',
              'Dulu lorong tangga penuh perabot lama, tidak aman.',
            ),
            say(
              ['有', '人', '向', '社区', '投诉', '了', '这个', '问题', '。'],
              'Someone complained to the neighbourhood about it.',
              'Ada yang mengadukan masalah ini ke pengurus.',
            ),
            say(
              ['社区', '贴', '了', '一', '张', '公告', '，', '请', '大家', '周末', '一起', '清理', '。'],
              'The neighbourhood put up a notice asking everyone to clear it out at the weekend.',
              'Pengurus menempel pengumuman, meminta semua orang membersihkannya akhir pekan.',
            ),
            say(
              ['星期', '六', '，', '大家', '都', '来', '帮忙', '，', '连', '孩子', '也', '来', '了', '。'],
              'On Saturday everyone came to help, even the children.',
              'Hari Sabtu semua orang datang membantu, bahkan anak-anak.',
            ),
            say(
              ['现在', '楼道', '又', '干净', '又', '安全', '。'],
              'Now the stairwell is clean and safe.',
              'Sekarang lorong tangga bersih dan aman.',
            ),
          ],
          removed: [2, 4],
          extra: [
            say(
              ['我', '隔壁', '的', '小', '狗', '特别', '可爱', '。'],
              'The puppy next door is really cute.',
              'Anak anjing tetangga sebelah lucu sekali.',
            ),
          ],
        },
        { kind: K.Retell, passage: SCAM, keywords: ['特地', '赶忙', '骗子', '上当', '公告'] },
        {
          kind: K.Compose,
          word: '特意',
          model: say(
            ['妈妈', '特意', '为', '我', '做', '了', '我', '最', '喜欢', '的', '菜', '。'],
            'Mum made my favourite dish especially for me.',
            'Ibu sengaja memasak masakan kesukaanku untukku.',
          ),
          minChars: 10,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write about a problem between neighbours where you live (noise, parking, rubbish…): what happened, how was it solved, and what do you think? Write at least 150 characters.',
            id: 'Tulis tentang masalah antar tetangga di tempat tinggalmu (bising, parkir, sampah…): apa yang terjadi, bagaimana penyelesaiannya, dan apa pendapatmu? Tulis minimal 150 karakter.',
          },
          minChars: 150,
          targets: ['隔壁', '噪声', '投诉'],
          checklist: [
            { en: 'I said what the problem was.', id: 'Aku menyebutkan masalahnya.' },
            { en: 'I said what people did about it.', id: 'Aku menyebutkan apa yang dilakukan orang-orang.' },
            {
              en: 'I used a manner adverb (赶忙, 特地, 特意, 偷偷, 不禁).',
              id: 'Aku memakai kata keterangan cara (赶忙, 特地, 特意, 偷偷, 不禁).',
            },
            { en: 'I gave my own opinion at the end.', id: 'Aku memberi pendapatku di akhir.' },
          ],
          model: [
            say(
              [
                '去年',
                '，',
                '我',
                '隔壁',
                '搬',
                '来',
                '了',
                '一',
                '对',
                '年轻',
                '人',
                '，',
                '他们',
                '每',
                '天',
                '晚上',
                '都',
                '很',
                '晚',
                '才',
                '睡觉',
                '。',
              ],
              'Last year a young couple moved in next door, and they went to bed very late every night.',
              'Tahun lalu sepasang anak muda pindah ke sebelahku, dan mereka tidur larut setiap malam.',
            ),
            say(
              [
                '他们',
                '常常',
                '在',
                '家',
                '里',
                '唱',
                '歌',
                '，',
                '放',
                '音乐',
                '，',
                '噪声',
                '很',
                '大',
                '，',
                '妨碍',
                '了',
                '大家',
                '休息',
                '。',
              ],
              'They often sang and played music at home; the noise kept everyone from resting.',
              'Mereka sering bernyanyi dan memutar musik, bisingnya mengganggu istirahat semua orang.',
            ),
            say(
              ['楼', '上', '的', '老', '太太', '很', '生气', '，', '想', '向', '社区', '投诉', '。'],
              'The old lady upstairs was angry and wanted to complain to the neighbourhood.',
              'Nenek di lantai atas marah dan ingin mengadu ke pengurus.',
            ),
            say(
              [
                '我',
                '觉得',
                '应该',
                '先',
                '跟',
                '人家',
                '好好',
                '说',
                '，',
                '就',
                '特意',
                '买',
                '了',
                '一些',
                '水果',
                '去',
                '敲',
                '他们',
                '的',
                '门',
                '。',
              ],
              'I thought we should talk to them nicely first, so I bought some fruit on purpose and knocked on their door.',
              'Menurutku harus bicara baik-baik dulu, jadi aku sengaja membeli buah dan mengetuk pintu mereka.',
            ),
            say(
              ['他们', '听', '了', '以后', '很', '不好意思', '，', '赶忙', '向', '我', '道歉', '。'],
              'When they heard, they were embarrassed and apologised at once.',
              'Setelah mendengar, mereka malu dan langsung minta maaf.',
            ),
            say(
              ['从', '那', '以后', '，', '他们', '晚上', '十', '点', '以后', '就', '不', '放', '音乐', '了', '。'],
              'After that, they stopped playing music after ten at night.',
              'Sejak itu, mereka tidak memutar musik setelah jam sepuluh malam.',
            ),
            say(
              ['楼', '上', '的', '老', '太太', '也', '很', '高兴', '，', '特地', '来', '感谢', '我', '。'],
              'The old lady upstairs was pleased too and came specially to thank me.',
              'Nenek di lantai atas juga senang dan khusus datang berterima kasih padaku.',
            ),
            say(
              [
                '我',
                '觉得',
                '，',
                '邻居',
                '之间',
                '有',
                '问题',
                '的',
                '时候',
                '，',
                '好好',
                '沟通',
                '比',
                '投诉',
                '更',
                '有用',
                '。',
              ],
              'I think when neighbours have problems, talking it through works better than complaining.',
              'Menurutku, kalau antar tetangga ada masalah, berkomunikasi baik-baik lebih berguna daripada mengadu.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk6-u5-l8',
      title: { en: 'Review: neighbourhood life', id: 'Ulasan: kehidupan bertetangga' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '纠纷', options: ['纠纷', '秩序', '噪声'] },
        { kind: K.Listen, word: '偷偷', options: ['偷偷', '头发', '投诉'] },
        {
          kind: K.Collocate,
          pairs: [
            ['晾', '衣服'],
            ['转交', '包裹'],
            ['热线', '电话'],
            ['保持', '清洁'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['特地', '特意'],
          note: {
            en: 'Both mean “specially”. 特地 stresses making a special trip or effort for one purpose (特地来看你). 特意 stresses that something was done on purpose, deliberately (特意准备).',
            id: 'Keduanya berarti “khusus”. 特地 menekankan datang atau berusaha khusus untuk satu tujuan (特地来看你). 特意 menekankan dilakukan dengan sengaja (特意准备).',
          },
          sentence: say(
            ['这些', '菜', '是', '我', '特意', '为', '你', '做', '的', '。'],
            'I made these dishes especially for you.',
            'Masakan ini sengaja kubuat untukmu.',
          ),
        },
        {
          kind: K.Compose,
          word: '不耐烦',
          model: say(
            ['等', '了', '半', '个', '小时', '，', '他', '有点儿', '不耐烦', '了', '。'],
            'After waiting half an hour, he got a bit impatient.',
            'Setelah menunggu setengah jam, dia mulai tidak sabar.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['小偷儿', '偷偷', '拿', '走', '了', '他', '的', '钱', '包', '。'],
            'The thief secretly took his wallet.',
            'Pencuri itu diam-diam mengambil dompetnya.',
          ),
          distractors: ['公安', '拦'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['今天', '谁', '值班', '？'], 'Who’s on duty today?', 'Siapa yang jaga hari ini?'),
          options: [
            say(
              ['我们', '轮流', '值班', '，', '今天', '是', '我', '。'],
              'We take turns. Today it’s me.',
              'Kami bergiliran. Hari ini aku.',
            ),
            say(['我', '在', '楼道', '里', '。'], 'I’m in the stairwell.', 'Aku di lorong tangga.'),
            say(['公告', '贴', '好', '了', '。'], 'The notice is up.', 'Pengumumannya sudah ditempel.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['窗口', '事务', '收取', '归还'] },
        { kind: K.Listen, word: '欺骗', options: ['欺骗', '其他', '汽车'] },
        { kind: K.Match, words: ['妨碍', '空闲', '不许', '人行道'] },
      ],
    },
  ],
};
