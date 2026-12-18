import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** NOTICE is the text "A notice from the property office". */
const NOTICE: Passage = {
  title: { en: 'A notice from the property office', id: 'Pengumuman dari pengelola gedung' },
  lines: [
    {
      sentence: say(
        ['各位', '居民', '，', '大家', '好', '！'],
        'Dear residents, hello everyone!',
        'Para penghuni yang terhormat, halo semuanya!',
      ),
    },
    {
      sentence: say(
        [
          '为了',
          '让',
          '大家',
          '住',
          '得',
          '更',
          '舒适',
          '，',
          '本',
          '社区',
          '下',
          '个',
          '月',
          '将',
          '对',
          '三',
          '号',
          '楼',
          '进行',
          '装修',
          '。',
        ],
        'To make everyone more comfortable, the community will renovate Building 3 next month.',
        'Agar semua penghuni lebih nyaman, bulan depan kompleks ini akan merenovasi Gedung 3.',
      ),
    },
    {
      sentence: say(
        [
          '装修',
          '期间',
          '，',
          '请',
          '大家',
          '把',
          '车',
          '停',
          '在',
          '车库',
          '里',
          '，',
          '不要',
          '停',
          '在',
          '楼',
          '下',
          '。',
        ],
        'During the work, please park in the garage, not downstairs.',
        'Selama renovasi, harap parkir di garasi, jangan di bawah gedung.',
      ),
    },
    {
      sentence: say(
        [
          '如果',
          '您',
          '要',
          '搬',
          '家具',
          '，',
          '请',
          '先',
          '跟',
          '物业',
          '联系',
          '，',
          '保安',
          '会',
          '帮',
          '您',
          '开',
          '门',
          '。',
        ],
        'If you need to move furniture, contact the property office first; the guard will open the door for you.',
        'Jika ingin memindahkan perabot, hubungi pengelola dulu; satpam akan membukakan pintu.',
      ),
    },
    {
      sentence: say(
        ['最近', '天气', '不', '好', '，', '经常', '下', '大', '雨', '，', '请', '大家', '关', '好', '窗户', '。'],
        'The weather has been bad lately with heavy rain, so please close your windows.',
        'Cuaca akhir-akhir ini buruk dan sering hujan deras, harap tutup jendela rapat-rapat.',
      ),
    },
    {
      sentence: say(
        [
          '有的',
          '房屋',
          '的',
          '墙',
          '和',
          '窗台',
          '会',
          '漏',
          '水',
          '，',
          '发现',
          '问题',
          '请',
          '立刻',
          '告诉',
          '我们',
          '。',
        ],
        'Some homes have walls and windowsills that leak; tell us at once if you find a problem.',
        'Dinding dan ambang jendela beberapa rumah bisa bocor; segera beri tahu kami jika menemukan masalah.',
      ),
    },
    {
      sentence: say(
        ['阳台', '上', '不要', '放', '太', '多', '东西', '，', '要', '干净', '整齐', '。'],
        "Don't put too many things on your balcony; keep it clean and tidy.",
        'Jangan menaruh terlalu banyak barang di balkon; jaga agar tetap bersih dan rapi.',
      ),
    },
    {
      sentence: say(
        ['晚上', '十', '点', '以后', '，', '请', '大家', '安静', '，', '不要', '影响', '邻居', '休息', '。'],
        'After ten at night, please keep quiet and do not disturb your neighbours.',
        'Setelah pukul sepuluh malam, harap tenang dan jangan mengganggu tetangga beristirahat.',
      ),
    },
    {
      sentence: say(
        ['出门', '的', '时候', '，', '请', '检查', '门', '窗', '是否', '锁', '好', '。'],
        'When you go out, please check that doors and windows are locked.',
        'Saat keluar, harap periksa apakah pintu dan jendela sudah terkunci.',
      ),
    },
    {
      sentence: say(
        ['社区', '是', '大家', '共同', '的', '家', '，', '居民', '之间', '应该', '彼此', '帮助', '。'],
        'The community is our shared home, and residents should help each other.',
        'Kompleks ini rumah kita bersama, dan para penghuni harus saling membantu.',
      ),
    },
    {
      sentence: say(
        ['只有', '这样', '，', '我们', '的', '社区', '才', '能', '一', '年', '比', '一', '年', '好', '。'],
        'Only then can our community get better year after year.',
        'Hanya dengan begitu kompleks kita bisa makin baik dari tahun ke tahun.',
      ),
    },
    {
      sentence: say(
        ['谢谢', '大家', '的', '支持', '！'],
        'Thank you all for your support.',
        'Terima kasih atas dukungan semuanya!',
      ),
    },
  ],
};

/** LEAK is the text "Calling the property office". */
const LEAK: Passage = {
  title: { en: 'Calling the property office', id: 'Menelepon pengelola gedung' },
  lines: [
    {
      speaker: Character.Staff,
      sentence: say(
        ['你好', '，', '这里', '是', '物业', '，', '请问', '有', '什么', '事', '？'],
        "Hello, this is the property office. What's the matter?",
        'Halo, ini pengelola gedung. Ada yang bisa dibantu?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '你好',
          '，',
          '我',
          '住',
          '在',
          '五',
          '号',
          '楼',
          '二',
          '单元',
          '，',
          '我',
          '的',
          '卧室',
          '漏',
          '水',
          '了',
          '。',
        ],
        'Hello, I live in Building 5, Entrance 2. My bedroom is leaking.',
        'Halo, saya tinggal di Gedung 5 unit 2. Kamar tidur saya bocor.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['是', '哪里', '漏', '水', '？', '墙', '上', '还是', '窗台', '上', '？'],
        'Where is the leak, the wall or the windowsill?',
        'Bocornya di mana, di dinding atau di ambang jendela?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '是',
          '窗台',
          '，',
          '昨天',
          '晚上',
          '下',
          '大',
          '雨',
          '，',
          '被子',
          '和',
          '床单',
          '都',
          '有',
          '水',
          '了',
          '。',
        ],
        'The windowsill. It rained hard last night and my quilt and sheets got wet.',
        'Di ambang jendela. Semalam hujan deras, selimut dan seprai saya basah semua.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['真', '抱歉', '！', '您', '先', '把', '东西', '放', '到', '别的', '房间', '吧', '。'],
        'So sorry! Please move your things to another room for now.',
        'Mohon maaf! Untuk sementara pindahkan barang ke kamar lain dulu.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '的', '。', '你们', '什么', '时候', '能', '来', '修', '？'],
        'OK. When can you come and fix it?',
        'Baik. Kapan bisa datang memperbaiki?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['今天', '下午', '三', '点', '，', '我们', '的', '师傅', '会', '过去', '检查', '。'],
        'At three this afternoon our repairman will come and check.',
        'Hari ini jam tiga sore tukang kami akan datang memeriksa.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['下午', '我', '要', '上班', '，', '可以', '把', '钥匙', '留', '给', '保安', '吗', '？'],
        'I work in the afternoon. Can I leave the key with the guard?',
        'Sore saya kerja. Boleh saya titipkan kunci ke satpam?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['可以', '，', '您', '放心', '，', '修', '好', '以后', '我们', '会', '给', '您', '打电话', '。'],
        "Yes, don't worry. We'll call you after it's fixed.",
        'Boleh, tenang saja. Setelah selesai kami akan menelepon Anda.',
      ),
    },
  ],
};

/** MOVING is the text "Rina\". */
const MOVING: Passage = {
  title: { en: "Rina's new home", id: 'Rumah baru Rina' },
  lines: [
    {
      sentence: say(
        [
          '丽娜',
          '回',
          '到',
          '雅加达',
          '以后',
          '，',
          '租',
          '了',
          '一',
          '套',
          '离',
          '公司',
          '不',
          '远',
          '的',
          '公寓',
          '。',
        ],
        'Back in Jakarta, Rina rented a flat not far from the office.',
        'Setelah kembali ke Jakarta, Rina menyewa apartemen yang tidak jauh dari kantor.',
      ),
    },
    {
      sentence: say(
        ['公寓', '不', '大', '，', '但是', '位置', '很', '好', '，', '阳台', '朝', '南', '。'],
        'The flat is small, but the location is good and the balcony faces south.',
        'Apartemennya kecil, tapi lokasinya bagus dan balkonnya menghadap selatan.',
      ),
    },
    {
      sentence: say(
        ['她', '买', '了', '书架', '和', '台灯', '，', '把', '书房', '装饰', '得', '很', '舒适', '。'],
        'She bought a bookshelf and a desk lamp and made the study cosy.',
        'Dia membeli rak buku dan lampu meja, dan menata ruang kerjanya dengan nyaman.',
      ),
    },
    {
      sentence: say(
        ['搬家', '那', '天', '，', '她', '在', '楼', '下', '碰见', '了', '热心', '的', '邻居', '大妈', '。'],
        'On moving day she ran into a kind older neighbour downstairs.',
        'Pada hari pindahan, dia bertemu tetangga ibu-ibu yang ramah di bawah.',
      ),
    },
    {
      sentence: say(
        ['大妈', '帮', '她', '搬', '东西', '，', '还', '告诉', '她', '社区', '里', '哪儿', '可以', '买', '菜', '。'],
        'The neighbour helped her carry things and told her where to buy food in the community.',
        'Ibu itu membantunya mengangkat barang dan memberi tahu tempat belanja sayur di kompleks.',
      ),
    },
  ],
};

/**
 * HSK5_UNIT2 follows Rina as she settles back in Jakarta: renting a flat,
 * furnishing it and getting to know the neighbours and the property office.
 * The main text is a community notice; it uses 2025 levels 1–4, HSK 5 unit 1
 * and this unit's level-5 words only.
 * Grammar: 〔五级 352〕 朝 / 沿（着） and 〔五级 341〕 彼此、如此、本. All text is original.
 */
export const HSK5_UNIT2: Unit = {
  id: 'hsk5-u2',
  level: 5,
  title: { en: 'Settling in', id: 'Menetap' },
  scene: {
    en: 'Rina rents a flat in Jakarta and meets her neighbours',
    id: 'Rina menyewa apartemen di Jakarta dan berkenalan dengan tetangga',
  },
  goal: {
    en: 'I can rent and furnish a flat, read a building notice and report a problem to property management.',
    id: 'Saya bisa menyewa dan menata apartemen, membaca pengumuman gedung, dan melaporkan masalah ke pengelola.',
  },
  emblem: '社区',
  lessons: [
    {
      id: 'hsk5-u2-l1',
      title: { en: 'Finding a flat', id: 'Mencari apartemen' },
      teaches: ['公寓', '住房', '房屋', '套', '租金', '押金', '卧室', '书房', '阳台', '空间', '舒适', '位置'],
      exercises: [
        {
          kind: K.NewWord,
          word: '公寓',
          example: say(
            ['丽娜', '想', '在', '公司', '附近', '租', '一', '个', '公寓', '。'],
            'Rina wants to rent a flat near the office.',
            'Rina ingin menyewa apartemen di dekat kantor.',
          ),
        },
        {
          kind: K.NewWord,
          word: '住房',
          example: say(
            ['大', '城市', '的', '住房', '问题', '越', '来', '越', '严重', '。'],
            'Housing in big cities is a growing problem.',
            'Masalah perumahan di kota besar makin serius.',
          ),
        },
        {
          kind: K.NewWord,
          word: '房屋',
          example: say(
            ['这', '条', '街', '上', '的', '房屋', '都', '很', '老', '了', '。'],
            'The houses on this street are all old.',
            'Rumah-rumah di jalan ini sudah tua semua.',
          ),
        },
        { kind: K.ChooseMeaning, word: '公寓', options: ['公司', '公寓', '房间'] },
        {
          kind: K.NewWord,
          word: '套',
          example: say(
            ['她', '租', '了', '一', '套', '两', '个', '房间', '的', '公寓', '。'],
            'She rented a two-room flat.',
            'Dia menyewa satu apartemen dengan dua kamar.',
          ),
          collocations: [say(['一', '套', '房子'], 'a house; a flat', 'sebuah rumah')],
        },
        {
          kind: K.NewWord,
          word: '租金',
          example: say(
            ['这里', '的', '租金', '每', '个', '月', '三', '百', '万', '。'],
            'The rent here is three million rupiah a month.',
            'Uang sewa di sini tiga juta rupiah sebulan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '押金',
          example: say(
            ['签', '合同', '的', '时候', '，', '要', '先', '交', '一', '个', '月', '的', '押金', '。'],
            "When you sign the contract, you pay a month's deposit first.",
            'Saat menandatangani kontrak, bayar dulu uang jaminan satu bulan.',
          ),
          collocations: [say(['交', '押金'], 'pay a deposit', 'membayar uang jaminan')],
        },
        { kind: K.Listen, word: '租金', options: ['出租车', '准备', '租金'] },
        {
          kind: K.NewWord,
          word: '卧室',
          example: say(
            ['卧室', '里', '有', '一', '张', '大', '床', '。'],
            'There is a big bed in the bedroom.',
            'Di kamar tidur ada satu tempat tidur besar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '书房',
          example: say(
            ['她', '用', '小', '房间', '做', '书房', '。'],
            'She uses the small room as a study.',
            'Dia memakai kamar kecil sebagai ruang kerja.',
          ),
        },
        {
          kind: K.NewWord,
          word: '阳台',
          example: say(
            ['阳台', '上', '放', '着', '很', '多', '花', '。'],
            'There are lots of flowers on the balcony.',
            'Di balkon ada banyak bunga.',
          ),
        },
        { kind: K.ChooseMeaning, word: '阳台', options: ['阳台', '卧室', '厨房'] },
        {
          kind: K.NewWord,
          word: '空间',
          example: say(
            ['这个', '房间', '不', '大', '，', '但是', '空间', '用', '得', '很', '好', '。'],
            "This room isn't big, but the space is well used.",
            'Kamar ini tidak besar, tapi ruangnya dimanfaatkan dengan baik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '舒适',
          example: say(
            ['这个', '公寓', '又', '干净', '又', '舒适', '。'],
            'This flat is clean and comfortable.',
            'Apartemen ini bersih dan nyaman.',
          ),
        },
        {
          kind: K.NewWord,
          word: '位置',
          example: say(
            ['公寓', '的', '位置', '很', '好', '，', '离', '地铁', '站', '很', '近', '。'],
            'The flat is well located, close to the metro station.',
            'Lokasi apartemen ini bagus, dekat stasiun MRT.',
          ),
        },
        { kind: K.Listen, word: '位置', options: ['位置', '味道', '卫生间'] },
        {
          kind: K.Collocate,
          pairs: [
            ['交', '押金'],
            ['租', '公寓'],
            ['位置', '方便'],
            ['空间', '大'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '套', '公寓', '的', '租金', '不', '太', '贵', '。'],
            "This flat's rent isn't too high.",
            'Uang sewa apartemen ini tidak terlalu mahal.',
          ),
          distractors: ['押金', '位置'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '想', '租', '一', '个', '有', '阳台', '的', '公寓', '。'],
            'I want to rent a flat with a balcony.',
            'Aku ingin menyewa apartemen yang ada balkonnya.',
          ),
          distractors: ['卧室', '空间'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '的', '新', '公寓', '怎么样', '？'],
            "How's your new flat?",
            'Bagaimana apartemen barumu?',
          ),
          options: [
            say(['我', '不', '喜欢', '吃', '米饭', '。'], "I don't like rice.", 'Aku tidak suka nasi.'),
            say(
              ['不', '大', '，', '但是', '很', '舒适', '。'],
              'Not big, but very comfortable.',
              'Tidak besar, tapi sangat nyaman.',
            ),
            say(['我', '明天', '去', '北京', '。'], "I'm going to Beijing tomorrow.", 'Besok aku ke Beijing.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['住房', '房屋', '书房', '舒适'] },
      ],
    },
    {
      id: 'hsk5-u2-l2',
      title: { en: 'Doing up the flat', id: 'Menata apartemen' },
      teaches: ['装修', '装饰', '安装', '安', '柜子', '书架', '台灯', '被子', '床单', '窗台', '扇', '墙'],
      exercises: [
        {
          kind: K.NewWord,
          word: '装修',
          example: say(
            ['房东', '刚', '把', '公寓', '装修', '好', '。'],
            'The landlord has just renovated the flat.',
            'Pemilik baru saja merenovasi apartemen itu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '装饰',
          example: say(
            ['她', '用', '照片', '装饰', '房间', '。'],
            'She decorates the room with photos.',
            'Dia menghias kamar dengan foto.',
          ),
        },
        { kind: K.ChooseMeaning, word: '装修', options: ['装饰', '打扫', '装修'] },
        {
          kind: K.NewWord,
          word: '安装',
          example: say(
            ['师傅', '来', '帮', '她', '安装', '空调', '。'],
            'A repairman came to install the air conditioner for her.',
            'Tukang datang memasangkan AC untuknya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '安',
          example: say(
            ['卧室', '里', '要', '安', '一', '个', '空调', '。'],
            'An air conditioner needs to be put in the bedroom.',
            'Kamar tidur perlu dipasangi AC.',
          ),
        },
        {
          kind: K.NewWord,
          word: '柜子',
          example: say(
            ['衣服', '都', '放', '在', '柜子', '里', '。'],
            'The clothes are all in the cupboard.',
            'Semua baju ada di dalam lemari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '书架',
          example: say(
            ['书架', '上', '放', '满', '了', '中文', '书', '。'],
            'The bookshelf is full of Chinese books.',
            'Rak buku itu penuh buku berbahasa Mandarin.',
          ),
        },
        { kind: K.Listen, word: '书架', options: ['世界', '书架', '数学'] },
        {
          kind: K.NewWord,
          word: '台灯',
          example: say(
            ['晚上', '她', '在', '台灯', '下', '写', '文章', '。'],
            'At night she writes articles under the desk lamp.',
            'Malam hari dia menulis artikel di bawah lampu meja.',
          ),
        },
        {
          kind: K.NewWord,
          word: '被子',
          example: say(
            ['天', '冷', '了', '，', '要', '换', '一', '条', '厚', '被子', '。'],
            "It's getting cold; time to change to a thick quilt.",
            'Cuaca dingin, perlu ganti selimut yang tebal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '床单',
          example: say(
            ['她', '每', '个', '星期', '洗', '一', '次', '床单', '。'],
            'She washes her sheets once a week.',
            'Dia mencuci seprai seminggu sekali.',
          ),
        },
        { kind: K.ChooseMeaning, word: '被子', options: ['被子', '床单', '裤子'] },
        {
          kind: K.NewWord,
          word: '窗台',
          example: say(
            ['窗台', '上', '放', '着', '一些', '小', '花', '。'],
            'There are some small flowers on the windowsill.',
            'Di ambang jendela ada beberapa bunga kecil.',
          ),
        },
        {
          kind: K.NewWord,
          word: '扇',
          example: say(
            ['卧室', '里', '有', '两', '扇', '窗户', '。'],
            'The bedroom has two windows.',
            'Kamar tidur punya dua jendela.',
          ),
          collocations: [say(['一', '扇', '门'], 'a door', 'sebuah pintu')],
        },
        {
          kind: K.NewWord,
          word: '墙',
          example: say(
            ['墙', '上', '挂', '着', '一', '张', '北京', '的', '地图', '。'],
            'A map of Beijing hangs on the wall.',
            'Di dinding tergantung peta Beijing.',
          ),
        },
        { kind: K.Listen, word: '墙', options: ['墙', '前', '桥'] },
        {
          kind: K.Contrast,
          words: ['安装', '装修'],
          note: {
            en: '安装 means fitting one thing in place (an air conditioner, a lamp, software). 装修 means doing up a whole room or building: walls, floors, kitchen.',
            id: '安装 berarti memasang satu barang (AC, lampu, aplikasi). 装修 berarti merenovasi seluruh ruangan atau gedung: dinding, lantai, dapur.',
          },
          sentence: say(
            ['明天', '师傅', '来', '安装', '台灯', '。'],
            'Tomorrow the repairman comes to fit the desk lamp.',
            'Besok tukang datang memasang lampu meja.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '用', '照片', '装饰', '了', '书房', '的', '墙', '。'],
            'She decorated the study wall with photos.',
            'Dia menghias dinding ruang kerja dengan foto.',
          ),
          distractors: ['安装', '柜子'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['卧室', '里', '安装', '了', '一', '个', '新', '空调', '。'],
            'A new air conditioner was installed in the bedroom.',
            'Di kamar tidur dipasang AC baru.',
          ),
          distractors: ['装修', '台灯'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '的', '书', '都', '放', '在', '哪儿', '？'],
            'Where do you keep your books?',
            'Bukumu ditaruh di mana?',
          ),
          options: [
            say(
              ['我', '每', '天', '晚上', '看', '电视', '。'],
              'I watch TV every evening.',
              'Aku menonton TV setiap malam.',
            ),
            say(['床单', '很', '干净', '。'], 'The sheet is clean.', 'Seprainya bersih.'),
            say(
              ['我', '买', '了', '一', '个', '大', '书架', '。'],
              'I bought a big bookshelf.',
              'Aku membeli rak buku besar.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['柜子', '台灯', '窗台', '安'] },
      ],
    },
    {
      id: 'hsk5-u2-l3',
      title: { en: 'Meeting the neighbours', id: 'Berkenalan dengan tetangga' },
      teaches: ['社区', '居民', '居住', '物业', '保安', '大爷', '大妈', '太太', '热心', '碰见', '彼此', '单元'],
      exercises: [
        {
          kind: K.NewWord,
          word: '社区',
          example: say(
            ['这个', '社区', '里', '有', '超市', '和', '公园', '。'],
            'This community has a supermarket and a park.',
            'Di kompleks ini ada supermarket dan taman.',
          ),
        },
        {
          kind: K.NewWord,
          word: '居民',
          example: say(
            ['社区', '的', '居民', '大', '部分', '是', '年轻', '人', '。'],
            'Most residents of the community are young people.',
            'Sebagian besar penghuni kompleks ini anak muda.',
          ),
        },
        {
          kind: K.NewWord,
          word: '居住',
          example: say(
            ['这里', '的', '居住', '环境', '很', '好', '。'],
            'The living environment here is good.',
            'Lingkungan tempat tinggal di sini bagus.',
          ),
          collocations: [say(['居住', '环境'], 'living environment', 'lingkungan tempat tinggal')],
        },
        { kind: K.ChooseMeaning, word: '居民', options: ['客人', '居民', '邻居'] },
        {
          kind: K.NewWord,
          word: '物业',
          example: say(
            ['房间', '有', '问题', '可以', '找', '物业', '。'],
            'If something is wrong with the flat, contact property management.',
            'Kalau ada masalah di rumah, hubungi pengelola gedung.',
          ),
        },
        {
          kind: K.NewWord,
          word: '保安',
          example: say(
            ['保安', '每', '天', '晚上', '都', '在', '门口', '。'],
            'The security guard is at the gate every night.',
            'Satpam selalu ada di gerbang setiap malam.',
          ),
        },
        { kind: K.Listen, word: '保安', options: ['保安', '报名', '包子'] },
        {
          kind: K.NewWord,
          word: '大爷',
          example: say(
            ['楼', '下', '的', '大爷', '每', '天', '早上', '都', '去', '公园', '。'],
            'The old man downstairs goes to the park every morning.',
            'Bapak tua di bawah setiap pagi pergi ke taman.',
          ),
        },
        {
          kind: K.NewWord,
          word: '大妈',
          example: say(
            ['对面', '的', '大妈', '很', '喜欢', '做饭', '。'],
            'The older lady opposite loves cooking.',
            'Ibu di seberang sangat suka memasak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '太太',
          example: say(
            ['王', '太太', '是', '社区', '里', '最', '热心', '的', '人', '。'],
            'Mrs Wang is the most helpful person in the community.',
            'Nyonya Wang orang yang paling suka menolong di kompleks.',
          ),
        },
        {
          kind: K.NewWord,
          word: '热心',
          example: say(
            ['邻居', '们', '都', '很', '热心', '，', '经常', '帮助', '她', '。'],
            'The neighbours are all kind and often help her.',
            'Para tetangga semuanya ramah dan sering membantunya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '热心', options: ['认真', '热心', '安静'] },
        {
          kind: K.NewWord,
          word: '碰见',
          example: say(
            ['她', '在', '电梯', '里', '碰见', '了', '新', '邻居', '。'],
            'She ran into a new neighbour in the lift.',
            'Dia bertemu tetangga baru di lift.',
          ),
        },
        {
          kind: K.NewWord,
          word: '彼此',
          example: say(
            ['邻居', '之间', '应该', '彼此', '帮助', '。'],
            'Neighbours should help each other.',
            'Tetangga harus saling membantu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '单元',
          example: say(
            ['她', '住', '在', '三', '号', '楼', '二', '单元', '。'],
            'She lives in Building 3, Entrance 2.',
            'Dia tinggal di Gedung 3 unit 2.',
          ),
        },
        { kind: K.Listen, word: '单元', options: ['当然', '单元', '担心'] },
        {
          kind: K.Collocate,
          pairs: [
            ['碰见', '邻居'],
            ['彼此', '帮助'],
            ['居住', '环境'],
            ['找', '物业'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '在', '楼', '下', '碰见', '了', '热心', '的', '大妈', '。'],
            'I ran into the kind lady downstairs.',
            'Aku bertemu ibu yang ramah di bawah.',
          ),
          distractors: ['保安', '彼此'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这个', '社区', '的', '居民', '都', '很', '热心', '。'],
            'The residents of this community are all helpful.',
            'Penghuni kompleks ini semuanya ramah.',
          ),
          distractors: ['居住', '物业'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '认识', '你', '的', '邻居', '吗', '？'],
            'Do you know your neighbours?',
            'Kamu kenal tetanggamu?',
          ),
          options: [
            say(
              ['认识', '，', '我', '住', '在', '五', '楼', '。'],
              'Yes, I live on the fifth floor.',
              'Kenal, aku tinggal di lantai lima.',
            ),
            say(['不', '认识', '，', '我', '没有', '钱', '。'], 'No, I have no money.', 'Tidak, aku tidak punya uang.'),
            say(
              ['认识', '，', '我们', '经常', '彼此', '帮助', '。'],
              'Yes, we often help each other.',
              'Kenal, kami sering saling membantu.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['大爷', '大妈', '太太', '社区'] },
      ],
    },
    {
      id: 'hsk5-u2-l4',
      title: { en: 'Around the building', id: 'Di sekitar gedung' },
      teaches: ['车库', '朝', '沿', '隔', '四处', '里头', '漏', '锁', '静', '整齐', '如此'],
      exercises: [
        {
          kind: K.NewWord,
          word: '车库',
          example: say(
            ['楼', '下', '有', '一', '个', '大', '车库', '。'],
            'There is a big garage below the building.',
            'Di bawah gedung ada garasi besar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '朝',
          example: say(
            ['她', '的', '阳台', '朝', '南', '，', '阳光', '很', '好', '。'],
            'Her balcony faces south and gets lots of sun.',
            'Balkonnya menghadap selatan dan mendapat banyak sinar matahari.',
          ),
          collocations: [say(['朝', '南'], 'face south', 'menghadap selatan')],
        },
        {
          kind: K.NewWord,
          word: '沿',
          example: say(
            ['沿', '着', '这', '条', '路', '走', '，', '就', '能', '到', '地铁', '站', '。'],
            'Walk along this road and you will reach the metro station.',
            'Ikuti jalan ini, kamu akan sampai di stasiun MRT.',
          ),
          collocations: [say(['沿', '着'], 'along', 'sepanjang')],
        },
        { kind: K.ChooseMeaning, word: '朝', options: ['沿', '离', '朝'] },
        {
          kind: K.NewWord,
          word: '隔',
          example: say(
            ['她', '家', '和', '公司', '只_zhi', '隔', '一', '条', '街', '。'],
            'Her home and the office are just one street apart.',
            'Rumahnya dan kantornya hanya terpisah satu jalan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '四处',
          example: say(
            ['搬家', '以后', '，', '她', '四处', '看', '看', '新', '社区', '。'],
            'After moving, she looked around the new neighbourhood.',
            'Setelah pindah, dia melihat-lihat kompleks baru ke mana-mana.',
          ),
        },
        {
          kind: K.NewWord,
          word: '里头',
          example: say(
            ['柜子', '里头', '放', '着', '被子', '。'],
            'There are quilts inside the cupboard.',
            'Di dalam lemari ada selimut.',
          ),
        },
        { kind: K.Listen, word: '里头', options: ['理想', '里头', '历史'] },
        {
          kind: K.NewWord,
          word: '漏',
          example: say(
            ['下', '大', '雨', '的', '时候', '，', '窗台', '漏', '水', '了', '。'],
            'When it rained hard, the windowsill leaked.',
            'Saat hujan deras, ambang jendela bocor.',
          ),
          collocations: [say(['漏', '水'], 'to leak (water)', 'bocor air')],
        },
        {
          kind: K.NewWord,
          word: '锁',
          example: say(
            ['出门', '以前', '，', '别', '忘', '了', '锁', '门', '。'],
            "Don't forget to lock the door before you go out.",
            'Sebelum keluar, jangan lupa mengunci pintu.',
          ),
          collocations: [say(['锁', '门'], 'lock the door', 'mengunci pintu')],
        },
        {
          kind: K.NewWord,
          word: '静',
          example: say(
            ['夜', '里', '四处', '都', '很', '静', '。'],
            'At night it is quiet all around.',
            'Malam hari di sekeliling sangat sunyi.',
          ),
        },
        { kind: K.Listen, word: '锁', options: ['所以', '岁', '锁'] },
        {
          kind: K.NewWord,
          word: '整齐',
          example: say(
            ['她', '的', '书房', '总是', '很', '整齐', '。'],
            'Her study is always tidy.',
            'Ruang kerjanya selalu rapi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '如此',
          example: say(
            ['原来', '社区', '生活', '如此', '热闹', '。'],
            'So community life is this lively!',
            'Ternyata kehidupan di kompleks begitu ramai.',
          ),
        },
        { kind: K.ChooseMeaning, word: '整齐', options: ['干净', '漂亮', '整齐'] },
        {
          kind: K.Contrast,
          words: ['朝', '向'],
          note: {
            en: '朝 and 向 both mean "towards". 朝 also describes which way something faces (阳台朝南) and goes with body actions (朝他笑). 向 is more often used for abstract things (向老师学习).',
            id: '朝 dan 向 sama-sama berarti "ke arah". 朝 juga menyatakan arah hadap sesuatu (阳台朝南) dan dipakai dengan gerakan tubuh (朝他笑). 向 lebih sering untuk hal abstrak (向老师学习).',
          },
          sentence: say(
            ['这个', '卧室', '朝', '北', '，', '有点儿', '冷', '。'],
            'This bedroom faces north and is a bit cold.',
            'Kamar tidur ini menghadap utara dan agak dingin.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['沿', '着', '这', '条', '路', '走', '就是', '车库', '。'],
            'Walk along this road and you reach the garage.',
            'Ikuti jalan ini, sampailah di garasi.',
          ),
          distractors: ['朝', '隔'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['出门', '的', '时候', '要', '把', '门', '锁', '好', '。'],
            'Lock the door well when you go out.',
            'Saat keluar, kunci pintu baik-baik.',
          ),
          distractors: ['漏', '静'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '家', '离', '公司', '远', '吗', '？'],
            'Is your home far from the office?',
            'Rumahmu jauh dari kantor?',
          ),
          options: [
            say(
              ['不', '远', '，', '只_zhi', '隔', '一', '条', '街', '。'],
              'Not far, just one street away.',
              'Tidak jauh, hanya terpisah satu jalan.',
            ),
            say(
              ['不', '远', '，', '我', '有', '两', '个', '卧室', '。'],
              'Not far, I have two bedrooms.',
              'Tidak jauh, aku punya dua kamar tidur.',
            ),
            say(
              ['很', '远', '，', '我', '喜欢', '喝', '咖啡', '。'],
              'Very far, I like coffee.',
              'Jauh sekali, aku suka kopi.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['车库', '四处', '里头', '如此'] },
      ],
    },
    {
      id: 'hsk5-u2-l5',
      title: { en: 'Reading: a community notice', id: 'Membaca: pengumuman kompleks' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: NOTICE },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 352〕 朝 / 沿（着）: towards, along',
              id: '〔五级 352〕 朝 / 沿（着）: ke arah, sepanjang',
            },
            pattern: '朝 + 方向 / 人 + 动词；沿（着）+ 路线 + 动词',
            rule: {
              en: '朝 shows the direction an action or a thing faces: 朝南走 "walk south", 阳台朝南 "the balcony faces south". 沿（着） shows the route you follow: 沿着河走 "walk along the river". Both come before the verb.',
              id: '朝 menunjukkan arah tindakan atau arah hadap sesuatu: 朝南走 "berjalan ke selatan", 阳台朝南 "balkon menghadap selatan". 沿（着） menunjukkan jalur yang diikuti: 沿着河走 "berjalan menyusuri sungai". Keduanya diletakkan sebelum kata kerja.',
            },
            examples: [
              say(
                ['沿', '着', '这', '条', '路', '朝', '东', '走', '，', '就是', '我们', '的', '社区', '。'],
                'Go east along this road and you reach our community.',
                'Ikuti jalan ini ke arah timur, itulah kompleks kami.',
              ),
              say(
                ['她', '的', '阳台', '朝', '南', '，', '阳光', '很', '好', '。'],
                'Her balcony faces south and gets lots of sun.',
                'Balkonnya menghadap selatan dan mendapat banyak sinar matahari.',
              ),
              say(
                ['大爷', '沿', '着', '河', '边', '慢', '慢', '地', '走', '。'],
                'The old man walks slowly along the river.',
                'Bapak tua itu berjalan pelan menyusuri tepi sungai.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 341〕 彼此, 如此, 本: each other, so, this',
              id: '〔五级 341〕 彼此, 如此, 本: satu sama lain, begitu, ini',
            },
            pattern: '彼此 + 动词；如此 + 形容词；本 + 名词',
            rule: {
              en: '彼此 means "each other" (彼此帮助). 如此 means "so, like this" and is more formal than 这么 (如此热闹). In notices and formal writing 本 means "this, our": 本社区 "this community", 本周 "this week".',
              id: '彼此 berarti "satu sama lain" (彼此帮助). 如此 berarti "begitu, seperti ini", lebih formal daripada 这么 (如此热闹). Dalam pengumuman dan tulisan resmi 本 berarti "ini, kami": 本社区 "kompleks ini", 本周 "minggu ini".',
            },
            examples: [
              say(
                ['居民', '之间', '应该', '彼此', '帮助', '。'],
                'Residents should help each other.',
                'Para penghuni harus saling membantu.',
              ),
              say(
                ['没有', '想', '到', '社区', '生活', '如此', '热闹', '。'],
                "I didn't expect community life to be so lively.",
                'Tak kusangka kehidupan di kompleks begitu ramai.',
              ),
              say(
                ['本', '社区', '下', '个', '月', '将', '进行', '装修', '。'],
                'This community will be renovated next month.',
                'Kompleks ini akan direnovasi bulan depan.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: NOTICE,
          question: {
            prompt: say(
              ['装修', '期间', '，', '车', '应该', '停', '在', '哪儿', '？'],
              'Where should cars park during the renovation?',
              'Selama renovasi, mobil harus diparkir di mana?',
            ),
            options: [
              say(['公司', '门口'], 'At the office gate', 'Di depan kantor'),
              say(['马路', '上'], 'On the road', 'Di jalan'),
              say(['车库', '里'], 'In the garage', 'Di garasi'),
              say(['楼', '下'], 'Downstairs', 'Di bawah gedung'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: NOTICE,
          question: {
            prompt: say(
              ['搬', '家具', '以前', '要', '做', '什么', '？'],
              'What must you do before moving furniture?',
              'Apa yang harus dilakukan sebelum memindahkan perabot?',
            ),
            options: [
              say(['先', '交', '押金'], 'Pay a deposit first', 'Bayar uang jaminan dulu'),
              say(['先', '打扫', '阳台'], 'Clean the balcony first', 'Bersihkan balkon dulu'),
              say(['先', '给', '邻居', '打电话'], 'Call the neighbours first', 'Telepon tetangga dulu'),
              say(['先', '跟', '物业', '联系'], 'Contact the property office first', 'Hubungi pengelola dulu'),
            ],
            answer: 3,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: NOTICE,
          question: {
            prompt: say(
              ['发现', '墙', '漏', '水', '了', '，', '应该', '怎么', '做', '？'],
              'What should you do if a wall leaks?',
              'Apa yang harus dilakukan jika dinding bocor?',
            ),
            options: [
              say(['搬', '到', '别的', '社区'], 'Move to another community', 'Pindah ke kompleks lain'),
              say(['立刻', '告诉', '物业'], 'Tell the property office at once', 'Segera beri tahu pengelola'),
              say(['关', '好', '窗户', '就', '行'], 'Just close the window', 'Cukup tutup jendela'),
              say(['自己', '修'], 'Fix it yourself', 'Perbaiki sendiri'),
            ],
            answer: 1,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: NOTICE,
          question: {
            prompt: say(
              ['根据', '通知', '，', '下面', '哪个', '是', '对', '的', '？'],
              'According to the notice, which is true?',
              'Menurut pengumuman, mana yang benar?',
            ),
            options: [
              say(
                ['阳台', '上', '可以', '放', '很', '多', '东西'],
                'You can put lots of things on the balcony',
                'Boleh menaruh banyak barang di balkon',
              ),
              say(
                ['三', '号', '楼', '已经', '装修', '好', '了'],
                'Building 3 is already renovated',
                'Gedung 3 sudah selesai direnovasi',
              ),
              say(['出门', '不用', '锁', '门'], "You needn't lock the door", 'Tidak perlu mengunci pintu'),
              say(
                ['晚上', '十', '点', '以后', '要', '安静'],
                'Keep quiet after ten at night',
                'Harus tenang setelah pukul sepuluh malam',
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
                '丽娜',
                '的',
                '公寓',
                '位置',
                '很',
                '好',
                '，',
                '阳台',
                '朝',
                '南',
                '，',
                '书房',
                '也',
                '很',
                '整齐',
                '。',
              ],
              "Rina's flat is well located, the balcony faces south and the study is tidy.",
              'Lokasi apartemen Rina bagus, balkonnya menghadap selatan dan ruang kerjanya rapi.',
            ),
            say(
              ['邻居', '们', '都', '很', '热心', '，', '大家', '彼此', '帮助', '。'],
              'The neighbours are kind and help each other.',
              'Para tetangga ramah dan saling membantu.',
            ),
          ],
          gaps: [
            { line: 0, index: 3, options: ['单元', '位置', '空间', '租金'] },
            { line: 0, index: 8, options: ['沿', '隔', '离', '朝'] },
            { line: 0, index: 14, options: ['如此', '整齐', '热心', '安静'] },
            { line: 1, index: 7, options: ['如此', '四处', '本', '彼此'] },
          ],
        },
      ],
    },
    {
      id: 'hsk5-u2-l6',
      title: { en: 'Listening: a leaking window', id: 'Mendengar: jendela bocor' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: LEAK,
          question: {
            prompt: say(
              ['丽娜', '家', '什么', '地方', '漏', '水', '了', '？'],
              "Where is Rina's flat leaking?",
              'Bagian mana di rumah Rina yang bocor?',
            ),
            options: [
              say(['车库'], 'The garage', 'Garasi'),
              say(['卧室', '的', '窗台'], 'The bedroom windowsill', 'Ambang jendela kamar tidur'),
              say(['书房', '的', '墙'], 'The study wall', 'Dinding ruang kerja'),
              say(['阳台'], 'The balcony', 'Balkon'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: LEAK,
          question: {
            prompt: say(
              ['师傅', '什么', '时候', '去', '检查', '？'],
              'When will the repairman come to check?',
              'Kapan tukang datang memeriksa?',
            ),
            options: [
              say(['明天', '上午'], 'Tomorrow morning', 'Besok pagi'),
              say(['今天', '晚上', '十', '点'], 'Ten tonight', 'Malam ini jam sepuluh'),
              say(['下', '个', '星期'], 'Next week', 'Minggu depan'),
              say(['今天', '下午', '三', '点'], 'Three this afternoon', 'Hari ini jam tiga sore'),
            ],
            answer: 3,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: LEAK,
          question: {
            prompt: say(
              ['丽娜', '打算', '把', '钥匙', '给', '谁', '？'],
              'Who will Rina leave the key with?',
              'Rina akan menitipkan kunci kepada siapa?',
            ),
            options: [
              say(['她', '的', '经理'], 'Her manager', 'Manajernya'),
              say(['保安'], 'The security guard', 'Satpam'),
              say(['邻居', '大妈'], 'The lady next door', 'Ibu tetangga'),
              say(['李明'], 'Li Ming', 'Li Ming'),
            ],
            answer: 1,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(['昨天', '晚上', '下', '了', '大', '雨', '。'], 'It rained hard last night.', 'Semalam hujan deras.'),
            say(
              ['丽娜', '发现', '卧室', '的', '窗台', '漏', '水', '了', '。'],
              'Rina found the bedroom windowsill leaking.',
              'Rina mendapati ambang jendela kamar tidur bocor.',
            ),
            say(
              ['她', '给', '物业', '打', '了', '电话', '。'],
              'She called the property office.',
              'Dia menelepon pengelola gedung.',
            ),
            say(
              ['她', '把', '钥匙', '留', '给', '了', '保安', '。'],
              'She left the key with the guard.',
              'Dia menitipkan kunci kepada satpam.',
            ),
            say(
              ['师傅', '修', '好', '以后', '给', '她', '打', '了', '电话', '。'],
              'The repairman called her after fixing it.',
              'Tukang meneleponnya setelah selesai memperbaiki.',
            ),
          ],
          hint: { en: 'Put the phone call in order.', id: 'Urutkan percakapan telepon ini.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '住', '在', '五', '号', '楼', '二', '单元', '，', '我', '的', '卧室', '漏', '水', '了', '。'],
            'I live in Building 5, Entrance 2, and my bedroom is leaking.',
            'Saya tinggal di Gedung 5 unit 2, kamar tidur saya bocor.',
          ),
        },
      ],
    },
    {
      id: 'hsk5-u2-l7',
      title: { en: 'Writing: my ideal home', id: 'Menulis: rumah impianku' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['丽娜', '在', '公司', '附近', '租', '了', '一', '套', '公寓', '。'],
              'Rina rented a flat near the office.',
              'Rina menyewa apartemen di dekat kantor.',
            ),
            say(
              ['公寓', '虽然', '不', '大', '，', '但是', '阳台', '朝', '南', '，', '非常', '舒适', '。'],
              "Though the flat isn't big, the balcony faces south and it is very comfortable.",
              'Walaupun apartemennya tidak besar, balkonnya menghadap selatan dan sangat nyaman.',
            ),
            say(
              ['搬家', '那', '天', '，', '她', '在', '楼', '下', '碰见', '了', '邻居', '王', '太太', '。'],
              'On moving day she ran into her neighbour Mrs Wang downstairs.',
              'Pada hari pindahan, dia bertemu tetangganya Nyonya Wang di bawah.',
            ),
            say(
              ['王', '太太', '很', '热心', '，', '帮', '她', '把', '东西', '搬', '到', '了', '楼', '上', '。'],
              'Mrs Wang kindly helped her carry her things upstairs.',
              'Nyonya Wang dengan ramah membantunya mengangkat barang ke atas.',
            ),
            say(
              ['后来', '，', '她们', '常常', '彼此', '帮助', '。'],
              'After that, they often helped each other.',
              'Sejak itu, mereka sering saling membantu.',
            ),
            say(
              ['丽娜', '觉得', '，', '有', '这样', '的', '邻居', '真', '幸运', '。'],
              'Rina feels lucky to have such a neighbour.',
              'Rina merasa beruntung punya tetangga seperti itu.',
            ),
          ],
          removed: [1, 3],
          extra: [
            say(
              ['雅加达', '的', '地铁', '每', '天', '人', '都', '很', '多', '。'],
              "Jakarta's metro is crowded every day.",
              'MRT Jakarta setiap hari penuh sesak.',
            ),
          ],
        },
        { kind: K.Retell, passage: MOVING, keywords: ['公寓', '位置', '书架', '碰见', '热心'] },
        {
          kind: K.Compose,
          word: '舒适',
          model: say(
            ['我', '希望', '我', '的', '房间', '又', '干净', '又', '舒适', '。'],
            'I hope my room is clean and comfortable.',
            'Aku berharap kamarku bersih dan nyaman.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Describe your ideal home: where it is, what rooms it has, and what your neighbours are like. Write at least 100 characters.',
            id: 'Gambarkan rumah impianmu: di mana letaknya, ada ruangan apa saja, dan seperti apa tetanggamu. Tulis minimal 100 karakter.',
          },
          minChars: 100,
          targets: ['位置', '舒适', '彼此'],
          checklist: [
            {
              en: 'I said where the home is and what the location is like.',
              id: 'Aku menyebutkan letak rumah dan bagaimana lokasinya.',
            },
            { en: 'I described at least two rooms.', id: 'Aku menggambarkan minimal dua ruangan.' },
            {
              en: 'I said what I want my neighbours to be like.',
              id: 'Aku menyebutkan tetangga seperti apa yang kuinginkan.',
            },
            { en: 'I used 朝 or 沿（着） once.', id: 'Aku memakai 朝 atau 沿（着） sekali.' },
          ],
          model: [
            say(
              [
                '我',
                '理想',
                '的',
                '家',
                '是',
                '一',
                '套',
                '不',
                '大',
                '的',
                '公寓',
                '，',
                '位置',
                '离',
                '公司',
                '和',
                '地铁',
                '站',
                '都',
                '很',
                '近',
                '。',
              ],
              'My ideal home is a small flat close to both the office and the metro station.',
              'Rumah impianku apartemen kecil yang dekat dengan kantor dan stasiun MRT.',
            ),
            say(
              [
                '公寓',
                '有',
                '一',
                '个',
                '卧室',
                '和',
                '一',
                '个',
                '书房',
                '，',
                '还',
                '有',
                '一',
                '个',
                '朝',
                '南',
                '的',
                '阳台',
                '。',
              ],
              'It has a bedroom, a study and a south-facing balcony.',
              'Apartemen itu punya satu kamar tidur, satu ruang kerja, dan balkon yang menghadap selatan.',
            ),
            say(
              [
                '书房',
                '里',
                '有',
                '一',
                '个',
                '大',
                '书架',
                '和',
                '一',
                '张',
                '桌子',
                '，',
                '我',
                '可以',
                '在',
                '那儿',
                '安静',
                '地',
                '看',
                '书',
                '。',
              ],
              'The study has a big bookshelf and a desk where I can read quietly.',
              'Di ruang kerja ada rak buku besar dan meja, aku bisa membaca dengan tenang di sana.',
            ),
            say(
              ['阳台', '上', '放', '着', '一些', '花', '，', '早上', '可以', '在', '那儿', '喝', '咖啡', '。'],
              'There are some flowers on the balcony, and I can have coffee there in the morning.',
              'Di balkon ada beberapa pot bunga, pagi hari aku bisa minum kopi di sana.',
            ),
            say(
              ['我', '希望', '邻居', '们', '都', '很', '热心', '，', '大家', '能', '彼此', '帮助', '。'],
              'I hope my neighbours are kind and we can help each other.',
              'Aku berharap tetanggaku ramah dan kami bisa saling membantu.',
            ),
            say(
              ['社区', '里', '最好', '有', '一', '个', '公园', '，', '沿', '着', '河', '边', '可以', '散步', '。'],
              'Ideally the community has a park where I can walk along the river.',
              'Sebaiknya di kompleks ada taman, dan aku bisa berjalan-jalan menyusuri sungai.',
            ),
            say(
              ['住', '在', '这样', '的', '家', '里', '，', '生活', '一定', '很', '舒适', '。'],
              'Living in a home like this would be very comfortable.',
              'Tinggal di rumah seperti ini pasti sangat nyaman.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk5-u2-l8',
      title: { en: 'Review: settling in', id: 'Ulasan: menetap' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '物业', options: ['社区', '物业', '保安'] },
        { kind: K.Listen, word: '装修', options: ['装饰', '整齐', '装修'] },
        {
          kind: K.Collocate,
          pairs: [
            ['安装', '空调'],
            ['交', '押金'],
            ['碰见', '邻居'],
            ['锁', '门'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['安装', '装修'],
          note: {
            en: '安装 means fitting one thing in place (an air conditioner, a lamp, software). 装修 means doing up a whole room or building: walls, floors, kitchen.',
            id: '安装 berarti memasang satu barang (AC, lampu, aplikasi). 装修 berarti merenovasi seluruh ruangan atau gedung: dinding, lantai, dapur.',
          },
          sentence: say(
            ['这', '套', '公寓', '刚', '装修', '过_guo', '，', '很', '干净', '。'],
            'This flat has just been renovated and is very clean.',
            'Apartemen ini baru direnovasi dan sangat bersih.',
          ),
        },
        {
          kind: K.Compose,
          word: '彼此',
          model: say(
            ['我', '和', '邻居', '彼此', '帮助', '，', '生活', '得', '很', '好', '。'],
            'My neighbours and I help each other and get on well.',
            'Aku dan tetanggaku saling membantu dan hidup dengan baik.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '书房', '虽然', '小', '，', '但是', '很', '整齐', '。'],
            'My study is small but tidy.',
            'Ruang kerjaku kecil tapi rapi.',
          ),
          distractors: ['舒适', '空间'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['请问', '，', '车库', '在', '哪儿', '？'],
            'Excuse me, where is the garage?',
            'Permisi, garasinya di mana?',
          ),
          options: [
            say(['我', '住', '在', '三', '号', '楼', '。'], 'I live in Building 3.', 'Aku tinggal di Gedung 3.'),
            say(
              ['沿', '着', '这', '条', '路', '一直', '走', '就', '到', '了', '。'],
              'Go straight along this road and you are there.',
              'Ikuti jalan ini terus, nanti sampai.',
            ),
            say(['车库', '的', '租金', '很', '贵', '。'], "The garage's rent is high.", 'Sewa garasinya mahal.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['卧室', '被子', '墙', '扇'] },
        { kind: K.Listen, word: '居民', options: ['居住', '经理', '居民'] },
        { kind: K.Match, words: ['公寓', '租金', '热心', '漏'] },
      ],
    },
  ],
};
