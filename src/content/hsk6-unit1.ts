import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** LETTER is Rina's letter to Li Ming about her offer, the unit's main reading text. */
const LETTER: Passage = {
  title: { en: 'A letter to Li Ming', id: 'Surat untuk Li Ming' },
  lines: [
    {
      sentence: say(
        ['李明', '，', '你好', '！', '好久', '没有', '给', '你', '写', '信', '了', '。'],
        'Hi Li Ming! I haven’t written to you for ages.',
        'Halo Li Ming! Sudah lama aku tidak menulis surat untukmu.',
      ),
    },
    {
      sentence: say(
        [
          '告诉',
          '你',
          '一',
          '个',
          '好',
          '消息',
          '，',
          '北京',
          '一',
          '所',
          '大学',
          '录取',
          '了',
          '我',
          '，',
          '我',
          '要',
          '去',
          '读',
          '研究生',
          '了',
          '！',
        ],
        'Good news: a university in Beijing has accepted me, and I’m going to do a master’s!',
        'Kabar baik: sebuah universitas di Beijing menerimaku, aku akan kuliah S2!',
      ),
    },
    {
      sentence: say(
        [
          '今年',
          '三',
          '月',
          '，',
          '我',
          '得知',
          '这',
          '所',
          '大学',
          '在',
          '招收',
          '外国',
          '研究生',
          '，',
          '可是',
          '名额',
          '只有',
          '十',
          '个',
          '。',
        ],
        'In March I learned this university was taking foreign postgraduates, but there were only ten places.',
        'Bulan Maret aku tahu universitas ini menerima mahasiswa pascasarjana asing, tapi tempatnya hanya sepuluh.',
      ),
    },
    {
      sentence: say(
        ['我', '在', '截止', '日期', '以前', '提交', '了', '材料', '，', '然后', '就', '开始', '等待', '。'],
        'I handed in my documents before the deadline, and then the waiting began.',
        'Aku menyerahkan berkas sebelum batas waktu, lalu mulai menunggu.',
      ),
    },
    {
      sentence: say(
        ['本来', '学校', '说', '五', '月', '中旬', '给', '答复', '，', '不料', '后来', '又', '延期', '了', '。'],
        'The university said it would reply in mid-May, but then, unexpectedly, it was put off.',
        'Awalnya kampus bilang akan menjawab pertengahan Mei, tak disangka kemudian ditunda.',
      ),
    },
    {
      sentence: say(
        ['那', '段', '时间', '我', '每', '天', '都', '查', '邮件', '，', '心里', '特别', '着急', '。'],
        'Back then I checked my email every day and felt really anxious.',
        'Waktu itu aku memeriksa email setiap hari dan sangat cemas.',
      ),
    },
    {
      sentence: say(
        ['直到', '六', '月', '下旬', '，', '我', '才', '好', '不', '容易', '等到', '了', '录取', '通知', '。'],
        'Only in late June did I finally get the offer letter.',
        'Baru akhir Juni aku akhirnya menerima surat penerimaan.',
      ),
    },
    {
      sentence: say(
        [
          '通知',
          '说',
          '我',
          '的',
          '成绩',
          '优异',
          '，',
          '还',
          '给',
          '了',
          '我',
          '一',
          '份',
          '奖学金',
          '，',
          '这',
          '对',
          '我',
          '来说',
          '是',
          '很',
          '大',
          '的',
          '荣誉',
          '。',
        ],
        'The letter said my results were outstanding and gave me a scholarship, a great honour for me.',
        'Suratnya bilang nilaiku sangat unggul dan memberiku beasiswa, kehormatan besar bagiku.',
      ),
    },
    {
      sentence: say(
        [
          '通知',
          '里',
          '还',
          '写',
          '了',
          '很',
          '多',
          '注意',
          '事项',
          '，',
          '比如',
          '九',
          '月',
          '上旬',
          '要',
          '到',
          '学校',
          '指定',
          '的',
          '地点',
          '报到',
          '。',
        ],
        'It also listed many things to note, for example registering at a set place on campus in early September.',
        'Surat itu juga menulis banyak hal yang perlu diperhatikan, misalnya mendaftar ulang di tempat yang ditentukan awal September.',
      ),
    },
    {
      sentence: say(
        ['我', '得_dei', '把', '档案', '和', '学位', '证书', '都', '准备', '好', '。'],
        'I have to get my personal file and degree certificate ready.',
        'Aku harus menyiapkan berkas pribadi dan ijazah.',
      ),
    },
    {
      sentence: say(
        ['九', '月', '十', '日', '学校', '会', '举行', '开学', '典礼', '，', '我', '非常', '期待', '。'],
        'The opening ceremony is on 10 September, and I can’t wait.',
        'Upacara pembukaan tanggal 10 September, aku sangat menantikannya.',
      ),
    },
    {
      sentence: say(
        ['等', '我', '到', '了', '北京', '，', '我们', '一起', '去', '吃', '饭', '吧', '！'],
        'When I get to Beijing, let’s go out for a meal!',
        'Kalau aku sudah sampai di Beijing, ayo kita makan bersama!',
      ),
    },
  ],
};

/** CALL is Rina telling Li Ming the news by phone, the unit's listening dialogue. */
const CALL: Passage = {
  title: { en: 'Good news on the phone', id: 'Kabar baik lewat telepon' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '听说', '你', '有', '好', '消息', '要', '告诉', '我', '？'],
        'Rina, I hear you have some good news for me?',
        'Rina, katanya kamu punya kabar baik untukku?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '对',
          '！',
          '北京',
          '一',
          '所',
          '大学',
          '录取',
          '了',
          '我',
          '，',
          '九',
          '月',
          '我',
          '就',
          '去',
          '那儿',
          '就读',
          '。',
        ],
        'Yes! A Beijing university has accepted me. I’ll start there in September.',
        'Ya! Sebuah universitas di Beijing menerimaku. September aku mulai kuliah di sana.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['太', '好', '了', '，', '祝贺', '你', '！', '你', '等', '了', '很', '久', '吧', '？'],
        'Great, congratulations! You waited a long time, right?',
        'Bagus sekali, selamat! Kamu menunggu lama, ya?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '是',
          '啊',
          '，',
          '本来',
          '五',
          '月',
          '就',
          '有',
          '答复',
          '，',
          '不料',
          '学校',
          '延期',
          '到',
          '了',
          '六',
          '月',
          '。',
        ],
        'Yes. The reply was due in May, but the university put it off to June.',
        'Iya. Jawabannya seharusnya Mei, tak disangka kampus menundanya sampai Juni.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['好', '不', '容易', '才', '等到', '，', '真', '不', '简单', '。', '你', '读', '什么', '专业', '？'],
        'You finally got it, well done. What will you study?',
        'Akhirnya dapat juga, hebat. Kamu ambil jurusan apa?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '读', '新闻', '专业', '，', '以后', '还', '想', '继续', '写', '文章', '。'],
        'Journalism. I want to keep writing articles.',
        'Jurusan jurnalistik. Aku ingin terus menulis artikel.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['学校', '什么', '时候', '报到', '？'],
        'When do you register at the university?',
        'Kapan daftar ulang di kampus?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['九', '月', '上旬', '，', '学校', '要求', '我们', '到', '指定', '的', '地点', '报到', '。'],
        'Early September. We have to register at a set place.',
        'Awal September. Kami harus daftar ulang di tempat yang ditentukan.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['到', '时候', '我', '去', '机场', '接', '你', '，', '再', '带', '你', '去', '学校', '看', '看', '。'],
        'I’ll pick you up at the airport then and show you around the campus.',
        'Nanti aku jemput kamu di bandara, lalu mengajakmu melihat kampus.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['太', '谢谢', '你', '了', '！', '我们', '北京', '见', '！'],
        'Thanks so much! See you in Beijing!',
        'Terima kasih banyak! Sampai jumpa di Beijing!',
      ),
    },
  ],
};

/** WAITING is the short story learners retell aloud. */
const WAITING: Passage = {
  title: { en: 'A long wait', id: 'Penantian panjang' },
  lines: [
    {
      sentence: say(
        ['丽娜', '申请', '了', '北京', '一', '所', '大学', '的', '研究生', '。'],
        'Rina applied for a master’s at a university in Beijing.',
        'Rina mendaftar S2 di sebuah universitas di Beijing.',
      ),
    },
    {
      sentence: say(
        ['学校', '招收', '的', '名额', '很', '少', '，', '她', '很', '担心', '。'],
        'The university took very few students, so she was worried.',
        'Kampus hanya menerima sedikit mahasiswa, jadi dia khawatir.',
      ),
    },
    {
      sentence: say(
        ['本来', '五', '月', '有', '答复', '，', '不料', '延期', '了', '。'],
        'The reply was due in May, but it was put off.',
        'Jawabannya seharusnya Mei, tak disangka ditunda.',
      ),
    },
    {
      sentence: say(
        ['六', '月', '下旬', '，', '她', '终于', '收到', '了', '录取', '通知', '。'],
        'In late June she finally got the offer letter.',
        'Akhir Juni dia akhirnya menerima surat penerimaan.',
      ),
    },
    {
      sentence: say(
        ['九', '月', '上旬', '，', '她', '就', '要', '去', '北京', '就读', '了', '。'],
        'In early September she will go to Beijing to study.',
        'Awal September dia akan berangkat kuliah ke Beijing.',
      ),
    },
  ],
};

/**
 * HSK6_UNIT1 opens HSK 6: Rina gets a master's offer from a university in
 * Beijing after a long wait. It follows the HSK 5 sample's eight-lesson pattern
 * and uses 2025 levels 1–5 plus this unit's level-6 words only.
 * Grammar: 〔六级 432〕 好（不）容易 and 〔六级 426〕 不料. All text is original.
 */
export const HSK6_UNIT1: Unit = {
  id: 'hsk6-u1',
  level: 6,
  title: { en: 'The offer letter', id: 'Surat penerimaan' },
  scene: {
    en: 'Rina is accepted for a master’s degree in Beijing',
    id: 'Rina diterima kuliah S2 di Beijing',
  },
  goal: {
    en: 'I can talk about applying to a university, admission letters and getting ready to enrol.',
    id: 'Saya bisa membicarakan pendaftaran universitas, surat penerimaan, dan persiapan daftar ulang.',
  },
  emblem: '学位',
  lessons: [
    {
      id: 'hsk6-u1-l1',
      title: { en: 'Admissions are open', id: 'Pendaftaran dibuka' },
      teaches: ['招生', '招收', '名额', '截止', '期限', '延期'],
      exercises: [
        {
          kind: K.NewWord,
          word: '招生',
          example: say(
            ['这', '所', '大学', '每', '年', '三', '月', '开始', '招生', '。'],
            'This university starts admissions every March.',
            'Universitas ini mulai menerima mahasiswa baru setiap Maret.',
          ),
          collocations: [say(['研究生', '招生'], 'postgraduate admissions', 'penerimaan mahasiswa pascasarjana')],
        },
        {
          kind: K.NewWord,
          word: '招收',
          example: say(
            ['今年', '学校', '招收', '了', '两', '百', '名', '研究生', '。'],
            'This year the university took in two hundred postgraduates.',
            'Tahun ini kampus menerima dua ratus mahasiswa pascasarjana.',
          ),
          collocations: [say(['招收', '学生'], 'take in students', 'menerima mahasiswa')],
        },
        { kind: K.ChooseMeaning, word: '招收', options: ['招收', '申请', '毕业'] },
        {
          kind: K.NewWord,
          word: '名额',
          example: say(
            ['外国', '学生', '的', '名额', '只有', '十', '个', '。'],
            'There are only ten places for foreign students.',
            'Tempat untuk mahasiswa asing hanya sepuluh.',
          ),
          collocations: [say(['名额', '有限'], 'limited places', 'tempat terbatas')],
        },
        { kind: K.Listen, word: '名额', options: ['名额', '明白', '名字'] },
        {
          kind: K.NewWord,
          word: '截止',
          example: say(
            ['申请', '三', '月', '三', '十', '一', '日', '截止', '。'],
            'Applications close on 31 March.',
            'Pendaftaran ditutup tanggal 31 Maret.',
          ),
          collocations: [say(['截止', '日期'], 'deadline', 'batas waktu')],
        },
        {
          kind: K.NewWord,
          word: '期限',
          example: say(
            ['提交', '材料', '的', '期限', '是', '两', '个', '星期', '。'],
            'The time limit for handing in documents is two weeks.',
            'Batas waktu menyerahkan berkas adalah dua minggu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '期限', options: ['期限', '日期', '材料'] },
        {
          kind: K.NewWord,
          word: '延期',
          example: say(
            ['因为', '人', '太', '多', '，', '面试', '延期', '了', '一', '个', '星期', '。'],
            'There were too many people, so the interviews were put off a week.',
            'Karena terlalu banyak orang, wawancara ditunda seminggu.',
          ),
        },
        { kind: K.Listen, word: '延期', options: ['延期', '眼镜', '研究'] },
        {
          kind: K.Collocate,
          pairs: [
            ['截止', '日期'],
            ['名额', '有限'],
            ['招收', '学生'],
            ['提交', '材料'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['学校', '今年', '招收', '的', '名额', '不', '多', '。'],
            'The university is not taking many students this year.',
            'Tahun ini kampus tidak menerima banyak mahasiswa.',
          ),
          distractors: ['延期', '期限'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['申请', '的', '截止', '日期', '是', '下', '个', '星期', '五', '。'],
            'The application deadline is next Friday.',
            'Batas waktu pendaftaran adalah Jumat depan.',
          ),
          distractors: ['招生', '名额'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['研究生', '申请', '什么', '时候', '截止', '？'],
            'When do the master’s applications close?',
            'Kapan pendaftaran S2 ditutup?',
          ),
          options: [
            say(
              ['这个', '月', '底', '，', '你', '要', '抓紧', '时间', '。'],
              'At the end of this month. You need to hurry.',
              'Akhir bulan ini. Kamu harus bergegas.',
            ),
            say(['我', '已经', '吃', '过', '饭', '了', '。'], 'I’ve already eaten.', 'Aku sudah makan.'),
            say(
              ['学校', '离', '这儿', '不', '远', '。'],
              'The university isn’t far from here.',
              'Kampusnya tidak jauh dari sini.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['招生', '期限', '延期', '名额'] },
      ],
    },
    {
      id: 'hsk6-u1-l2',
      title: { en: 'The reply comes', id: 'Jawaban datang' },
      teaches: ['得知', '不料', '答复', '优异', '荣誉', '学位'],
      exercises: [
        {
          kind: K.NewWord,
          word: '得知',
          example: say(
            ['得知', '自己', '被', '录取', '以后', '，', '她', '立刻', '给', '妈妈', '打', '了', '电话', '。'],
            'On learning she had been accepted, she called her mum at once.',
            'Setelah tahu dirinya diterima, dia langsung menelepon ibunya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不料',
          example: say(
            ['我', '以为', '今天', '能', '收到', '答复', '，', '不料', '又', '要', '等', '一', '个', '星期', '。'],
            'I thought I’d get a reply today, but unexpectedly I have to wait another week.',
            'Kukira hari ini dapat jawaban, tak disangka harus menunggu seminggu lagi.',
          ),
        },
        { kind: K.Listen, word: '不料', options: ['不料', '不过', '不错'] },
        {
          kind: K.NewWord,
          word: '答复',
          example: say(
            ['学校', '会', '在', '两', '个', '星期', '内', '给', '你', '答复', '。'],
            'The university will reply to you within two weeks.',
            'Kampus akan memberimu jawaban dalam dua minggu.',
          ),
          collocations: [say(['给', '答复'], 'give a reply', 'memberi jawaban')],
        },
        { kind: K.ChooseMeaning, word: '答复', options: ['答复', '复习', '通知'] },
        {
          kind: K.NewWord,
          word: '优异',
          example: say(
            ['她', '的', '成绩', '一直', '很', '优异', '。'],
            'Her results have always been outstanding.',
            'Nilainya selalu sangat unggul.',
          ),
          collocations: [say(['成绩', '优异'], 'outstanding results', 'nilai sangat unggul')],
        },
        {
          kind: K.NewWord,
          word: '荣誉',
          example: say(
            ['拿', '到', '奖学金', '是', '一', '种', '荣誉', '。'],
            'Winning a scholarship is an honour.',
            'Mendapat beasiswa adalah sebuah kehormatan.',
          ),
        },
        { kind: K.Listen, word: '荣誉', options: ['荣誉', '容易', '语言'] },
        {
          kind: K.NewWord,
          word: '学位',
          example: say(
            ['读', '完', '两', '年', '，', '她', '就', '能', '拿', '到', '硕士', '学位', '。'],
            'After two years she will get her master’s degree.',
            'Setelah dua tahun dia akan mendapat gelar magister.',
          ),
          collocations: [say(['硕士', '学位'], 'master’s degree', 'gelar magister')],
        },
        { kind: K.ChooseMeaning, word: '学位', options: ['学位', '学期', '专业'] },
        {
          kind: K.Contrast,
          words: ['不料', '果然'],
          note: {
            en: '不料 brings a result nobody expected: 本来……，不料…… 果然 brings a result just as expected: 他说会下雨，果然下了。',
            id: '不料 membawa hasil yang tidak diduga: 本来……，不料…… 果然 membawa hasil yang sesuai dugaan: 他说会下雨，果然下了。',
          },
          sentence: say(
            ['我', '本来', '想', '早', '一点儿', '出发', '，', '不料', '下', '起', '了', '大', '雨', '。'],
            'I meant to set off early, but unexpectedly it started pouring.',
            'Aku tadinya mau berangkat lebih awal, tak disangka hujan deras.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['得知', '这个', '消息', '，', '她', '高兴', '得', '跳', '了', '起来', '。'],
            'On hearing the news, she jumped for joy.',
            'Mendengar kabar itu, dia melompat kegirangan.',
          ),
          distractors: ['答复', '优异'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '份', '奖学金', '对', '她', '来说', '是', '很', '大', '的', '荣誉', '。'],
            'This scholarship is a great honour for her.',
            'Beasiswa ini kehormatan besar baginya.',
          ),
          distractors: ['学位', '不料'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['学校', '给', '你', '答复', '了', '吗', '？'],
            'Has the university replied to you?',
            'Kampus sudah memberimu jawaban?',
          ),
          options: [
            say(
              ['还', '没有', '，', '不料', '又', '延期', '了', '。'],
              'Not yet. Unexpectedly it’s been put off again.',
              'Belum, tak disangka ditunda lagi.',
            ),
            say(
              ['给', '了', '，', '我', '喜欢', '喝', '咖啡', '。'],
              'Yes, I like coffee.',
              'Sudah, aku suka minum kopi.',
            ),
            say(
              ['没有', '，', '我', '昨天', '去', '过_guo', '那儿', '。'],
              'No, I went there yesterday.',
              'Belum, aku ke sana kemarin.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['得知', '优异', '荣誉', '学位'] },
      ],
    },
    {
      id: 'hsk6-u1-l3',
      title: { en: 'Dates to remember', id: 'Tanggal penting' },
      teaches: ['上旬', '中旬', '下旬', '事项', '指定', '为止'],
      exercises: [
        {
          kind: K.NewWord,
          word: '上旬',
          example: say(
            ['新', '生', '九', '月', '上旬', '报到', '。'],
            'New students register in early September.',
            'Mahasiswa baru daftar ulang awal September.',
          ),
        },
        {
          kind: K.NewWord,
          word: '中旬',
          example: say(
            ['学校', '五', '月', '中旬', '公布', '结果', '。'],
            'The university announces the results in mid-May.',
            'Kampus mengumumkan hasilnya pertengahan Mei.',
          ),
        },
        {
          kind: K.NewWord,
          word: '下旬',
          example: say(
            ['她', '六', '月', '下旬', '才', '收到', '通知', '。'],
            'She didn’t get the letter until late June.',
            'Dia baru menerima surat itu akhir Juni.',
          ),
        },
        { kind: K.Listen, word: '下旬', options: ['下旬', '夏天', '学习'] },
        { kind: K.ChooseMeaning, word: '中旬', options: ['中旬', '上旬', '下旬'] },
        {
          kind: K.NewWord,
          word: '事项',
          example: say(
            ['请', '大家', '看', '清楚', '通知', '上', '的', '注意', '事项', '。'],
            'Please read the notes on the notice carefully.',
            'Silakan baca baik-baik hal-hal yang perlu diperhatikan di pengumuman.',
          ),
          collocations: [say(['注意', '事项'], 'points to note', 'hal yang perlu diperhatikan')],
        },
        {
          kind: K.NewWord,
          word: '指定',
          example: say(
            ['请', '在', '指定', '的', '时间', '到', '指定', '的', '地点', '。'],
            'Please come to the set place at the set time.',
            'Silakan datang ke tempat yang ditentukan pada waktu yang ditentukan.',
          ),
          collocations: [say(['指定', '地点'], 'designated place', 'tempat yang ditentukan')],
        },
        { kind: K.Listen, word: '指定', options: ['指定', '值得', '只好'] },
        {
          kind: K.NewWord,
          word: '为止',
          example: say(
            ['到', '昨天', '为止', '，', '已经', '有', '三', '百', '人', '报名', '了', '。'],
            'As of yesterday, three hundred people had signed up.',
            'Sampai kemarin, sudah tiga ratus orang mendaftar.',
          ),
        },
        { kind: K.ChooseMeaning, word: '事项', options: ['事项', '事情', '指定'] },
        {
          kind: K.Collocate,
          pairs: [
            ['注意', '事项'],
            ['指定', '地点'],
            ['公布', '结果'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '在', '九', '月', '上旬', '到', '指定', '的', '地点', '报到', '。'],
            'Please register at the set place in early September.',
            'Silakan daftar ulang di tempat yang ditentukan awal September.',
          ),
          distractors: ['下旬', '事项'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['到', '目前', '为止', '，', '一切', '都', '很', '顺利', '。'],
            'So far, everything has gone smoothly.',
            'Sampai sekarang, semuanya lancar.',
          ),
          distractors: ['中旬', '指定'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '什么', '时候', '来', '北京', '？'],
            'When are you coming to Beijing?',
            'Kapan kamu datang ke Beijing?',
          ),
          options: [
            say(['北京', '很', '大', '。'], 'Beijing is big.', 'Beijing besar.'),
            say(['上', '个', '月', '，', '我', '很', '忙', '。'], 'Last month. I was busy.', 'Bulan lalu. Aku sibuk.'),
            say(
              ['八', '月', '下旬', '，', '九', '月', '上旬', '报到', '。'],
              'Late August. I register in early September.',
              'Akhir Agustus. Awal September daftar ulang.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['上旬', '事项', '为止', '指定'] },
      ],
    },
    {
      id: 'hsk6-u1-l4',
      title: { en: 'Getting ready to enrol', id: 'Bersiap mendaftar ulang' },
      teaches: ['就读', '档案', '简介', '典礼', '仪式'],
      exercises: [
        {
          kind: K.NewWord,
          word: '就读',
          example: say(
            ['她', '即将', '到', '北京', '的', '一', '所', '大学', '就读', '。'],
            'She will soon study at a university in Beijing.',
            'Dia akan segera kuliah di sebuah universitas di Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '档案',
          example: say(
            ['报到', '的', '时候', '要', '带', '上', '自己', '的', '档案', '。'],
            'Bring your personal file when you register.',
            'Bawa berkas pribadimu saat daftar ulang.',
          ),
        },
        { kind: K.ChooseMeaning, word: '档案', options: ['档案', '答案', '护照'] },
        {
          kind: K.NewWord,
          word: '简介',
          example: say(
            ['她', '在', '网上', '看', '了', '学校', '的', '简介', '。'],
            'She read the university’s profile online.',
            'Dia membaca profil singkat kampus di internet.',
          ),
          collocations: [say(['学校', '简介'], 'university profile', 'profil kampus')],
        },
        { kind: K.Listen, word: '简介', options: ['简介', '简单', '见面'] },
        {
          kind: K.NewWord,
          word: '典礼',
          example: say(
            ['九', '月', '十', '日', '学校', '举行', '开学', '典礼', '。'],
            'The university holds its opening ceremony on 10 September.',
            'Kampus mengadakan upacara pembukaan tanggal 10 September.',
          ),
          collocations: [say(['举行', '典礼'], 'hold a ceremony', 'mengadakan upacara')],
        },
        {
          kind: K.NewWord,
          word: '仪式',
          example: say(
            ['典礼', '上', '有', '一', '个', '简单', '的', '欢迎', '仪式', '。'],
            'There is a short welcome rite at the ceremony.',
            'Di upacara itu ada tata acara penyambutan singkat.',
          ),
        },
        { kind: K.Listen, word: '仪式', options: ['仪式', '意思', '以上'] },
        {
          kind: K.Contrast,
          words: ['典礼', '仪式'],
          note: {
            en: '典礼 is the whole formal event (开学典礼, 毕业典礼). 仪式 is a set of formal steps, often a part of an event (欢迎仪式, 签字仪式).',
            id: '典礼 adalah seluruh acara resmi (开学典礼, 毕业典礼). 仪式 adalah rangkaian tata cara resmi, sering bagian dari acara (欢迎仪式, 签字仪式).',
          },
          sentence: say(
            ['明天', '上午', '学校', '举行', '毕业', '典礼', '。'],
            'The university holds its graduation ceremony tomorrow morning.',
            'Besok pagi kampus mengadakan upacara wisuda.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '把', '档案', '和', '护照', '都', '准备', '好', '了', '。'],
            'She has got her file and passport ready.',
            'Dia sudah menyiapkan berkas dan paspornya.',
          ),
          distractors: ['简介', '仪式'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['很', '多', '新', '生', '参加', '了', '开学', '典礼', '。'],
            'Many new students attended the opening ceremony.',
            'Banyak mahasiswa baru menghadiri upacara pembukaan.',
          ),
          distractors: ['就读', '档案'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '打算', '去', '哪', '所', '大学', '就读', '？'],
            'Which university will you study at?',
            'Kamu akan kuliah di universitas mana?',
          ),
          options: [
            say(['我', '打算', '明天', '去', '。'], 'I plan to go tomorrow.', 'Aku berencana pergi besok.'),
            say(
              ['北京', '的', '一', '所', '大学', '，', '我', '已经', '看', '过_guo', '学校', '的', '简介', '了', '。'],
              'A university in Beijing. I’ve read its profile.',
              'Sebuah universitas di Beijing. Aku sudah membaca profilnya.',
            ),
            say(['我', '在', '大学', '里', '吃', '饭', '。'], 'I eat at the university.', 'Aku makan di kampus.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['就读', '档案', '简介', '典礼'] },
      ],
    },
    {
      id: 'hsk6-u1-l5',
      title: { en: 'Reading: a letter to Li Ming', id: 'Membaca: surat untuk Li Ming' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: LETTER },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔六级 432〕 好（不）容易: only after a lot of effort',
              id: '〔六级 432〕 好（不）容易: dengan susah payah',
            },
            pattern: '主语 + 好不容易 / 好容易 + 才 + 动词',
            rule: {
              en: '好不容易 and 好容易 mean the same thing: something finally happened after much effort or waiting. Both mean “not easy at all”, despite the 不. 才 usually follows.',
              id: '好不容易 dan 好容易 artinya sama: sesuatu akhirnya terjadi setelah banyak usaha atau penantian. Meski ada 不, keduanya berarti “sama sekali tidak mudah”. Biasanya diikuti 才.',
            },
            examples: [
              say(
                ['直到', '六', '月', '下旬', '，', '我', '才', '好', '不', '容易', '等到', '了', '录取', '通知', '。'],
                'Only in late June did I finally get the offer letter.',
                'Baru akhir Juni aku akhirnya menerima surat penerimaan.',
              ),
              say(
                ['这个', '机会', '我', '好', '不', '容易', '才', '得到', '，', '一定', '要', '好好', '把握', '。'],
                'I worked hard to get this chance; I must make the most of it.',
                'Kesempatan ini kudapat dengan susah payah, harus kumanfaatkan baik-baik.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔六级 426〕 不料: unexpectedly', id: '〔六级 426〕 不料: tak disangka' },
            pattern: '（本来 / 以为）……，不料 + 意外的结果',
            rule: {
              en: '不料 starts the second clause and brings a result nobody expected. The first clause often says what was planned or thought, with 本来 or 以为. It sounds written and formal.',
              id: '不料 berada di awal klausa kedua dan membawa hasil yang tidak diduga. Klausa pertama sering menyatakan rencana atau dugaan, dengan 本来 atau 以为. Terdengar formal dan tertulis.',
            },
            examples: [
              say(
                [
                  '本来',
                  '学校',
                  '说',
                  '五',
                  '月',
                  '中旬',
                  '给',
                  '答复',
                  '，',
                  '不料',
                  '后来',
                  '又',
                  '延期',
                  '了',
                  '。',
                ],
                'The university said it would reply in mid-May, but then it was put off.',
                'Kampus bilang akan menjawab pertengahan Mei, tak disangka kemudian ditunda.',
              ),
              say(
                ['我', '以为', '今天', '能', '收到', '答复', '，', '不料', '又', '要', '等', '一', '个', '星期', '。'],
                'I thought I’d get a reply today, but I have to wait another week.',
                'Kukira hari ini dapat jawaban, tak disangka harus menunggu seminggu lagi.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: LETTER,
          question: {
            prompt: say(
              ['丽娜', '申请', '的', '大学', '招收', '几', '个', '外国', '研究生', '？'],
              'How many foreign postgraduates does the university take?',
              'Berapa mahasiswa pascasarjana asing yang diterima kampus itu?',
            ),
            options: [
              say(['三', '个'], 'Three', 'Tiga'),
              say(['五', '个'], 'Five', 'Lima'),
              say(['十', '个'], 'Ten', 'Sepuluh'),
              say(['两', '百', '个'], 'Two hundred', 'Dua ratus'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: LETTER,
          question: {
            prompt: say(
              ['学校', '的', '答复', '为什么', '来', '得', '很', '晚', '？'],
              'Why did the university’s reply come so late?',
              'Mengapa jawaban kampus datang terlambat?',
            ),
            options: [
              say(['丽娜', '的', '材料', '交', '晚', '了'], 'Rina’s documents were late', 'Berkas Rina terlambat'),
              say(['学校', '把', '时间', '延期', '了'], 'The university put the date off', 'Kampus menunda tanggalnya'),
              say(['邮件', '被', '别人', '看', '了'], 'Someone else read the email', 'Emailnya dibaca orang lain'),
              say(['丽娜', '没有', '查', '邮件'], 'Rina didn’t check her email', 'Rina tidak memeriksa email'),
            ],
            answer: 1,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: LETTER,
          question: {
            prompt: say(
              ['丽娜', '为什么', '觉得', '这', '是', '很', '大', '的', '荣誉', '？'],
              'Why does Rina feel honoured?',
              'Mengapa Rina merasa terhormat?',
            ),
            options: [
              say(
                ['她', '认识', '了', '很', '多', '新', '朋友'],
                'She made many new friends',
                'Dia punya banyak teman baru',
              ),
              say(
                ['她', '参加', '了', '开学', '典礼'],
                'She attended the opening ceremony',
                'Dia menghadiri upacara pembukaan',
              ),
              say(['她', '找', '到', '了', '新', '工作'], 'She found a new job', 'Dia mendapat pekerjaan baru'),
              say(
                ['她', '成绩', '优异', '，', '拿', '到', '了', '奖学金'],
                'Her results were outstanding and she won a scholarship',
                'Nilainya sangat unggul dan dia mendapat beasiswa',
              ),
            ],
            answer: 3,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: LETTER,
          question: {
            prompt: say(
              ['根据', '这', '封', '信', '，', '下面', '哪个', '是', '对', '的', '？'],
              'According to the letter, which is true?',
              'Menurut surat ini, mana yang benar?',
            ),
            options: [
              say(
                ['丽娜', '九', '月', '上旬', '要', '去', '学校', '报到'],
                'Rina registers at the university in early September',
                'Rina daftar ulang di kampus awal September',
              ),
              say(
                ['开学', '典礼', '在', '八', '月', '举行'],
                'The opening ceremony is in August',
                'Upacara pembukaan diadakan bulan Agustus',
              ),
              say(
                ['丽娜', '五', '月', '中旬', '收到', '了', '通知'],
                'Rina got the letter in mid-May',
                'Rina menerima surat pertengahan Mei',
              ),
              say(['丽娜', '不用', '准备', '档案'], 'Rina doesn’t need her file', 'Rina tidak perlu menyiapkan berkas'),
            ],
            answer: 0,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              [
                '丽娜',
                '在',
                '截止',
                '日期',
                '以前',
                '提交',
                '了',
                '材料',
                '，',
                '不料',
                '学校',
                '的',
                '答复',
                '延期',
                '了',
                '。',
              ],
              'Rina handed in her documents before the deadline, but unexpectedly the reply was put off.',
              'Rina menyerahkan berkas sebelum batas waktu, tak disangka jawaban kampus ditunda.',
            ),
            say(
              [
                '她',
                '六',
                '月',
                '下旬',
                '才',
                '收到',
                '通知',
                '，',
                '九',
                '月',
                '就',
                '要',
                '去',
                '北京',
                '就读',
                '了',
                '。',
              ],
              'She only got the letter in late June, and in September she goes to study in Beijing.',
              'Dia baru menerima surat akhir Juni, dan September akan kuliah di Beijing.',
            ),
          ],
          gaps: [
            { line: 0, index: 2, options: ['截止', '延期', '招生', '指定'] },
            { line: 0, index: 9, options: ['不料', '果然', '而且', '所以'] },
            { line: 1, index: 3, options: ['下旬', '期限', '事项', '名额'] },
            { line: 1, index: 14, options: ['就读', '招收', '答复', '得知'] },
          ],
        },
      ],
    },
    {
      id: 'hsk6-u1-l6',
      title: { en: 'Listening: good news on the phone', id: 'Mendengar: kabar baik lewat telepon' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: CALL,
          question: {
            prompt: say(
              ['丽娜', '什么', '时候', '去', '北京', '就读', '？'],
              'When will Rina start studying in Beijing?',
              'Kapan Rina mulai kuliah di Beijing?',
            ),
            options: [
              say(['五', '月'], 'May', 'Mei'),
              say(['六', '月'], 'June', 'Juni'),
              say(['九', '月'], 'September', 'September'),
              say(['明年'], 'Next year', 'Tahun depan'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: CALL,
          question: {
            prompt: say(
              ['丽娜', '要', '读', '什么', '专业', '？'],
              'What will Rina study?',
              'Rina akan mengambil jurusan apa?',
            ),
            options: [
              say(['经济'], 'Economics', 'Ekonomi'),
              say(['新闻'], 'Journalism', 'Jurnalistik'),
              say(['历史'], 'History', 'Sejarah'),
              say(['法律'], 'Law', 'Hukum'),
            ],
            answer: 1,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: CALL,
          question: {
            prompt: say(
              ['李明', '说', '他', '会', '做', '什么', '？'],
              'What does Li Ming say he will do?',
              'Apa yang akan dilakukan Li Ming?',
            ),
            options: [
              say(['帮', '她', '申请', '奖学金'], 'Help her apply for a scholarship', 'Membantunya mendaftar beasiswa'),
              say(['给', '学校', '写', '信'], 'Write to the university', 'Menulis surat ke kampus'),
              say(['请', '她', '吃', '饭'], 'Treat her to a meal', 'Mentraktirnya makan'),
              say(['去', '机场', '接', '她'], 'Pick her up at the airport', 'Menjemputnya di bandara'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['三', '月', '，', '丽娜', '得知', '学校', '在', '招收', '外国', '研究生', '。'],
              'In March, Rina learned the university was taking foreign postgraduates.',
              'Bulan Maret, Rina tahu kampus menerima mahasiswa pascasarjana asing.',
            ),
            say(
              ['她', '在', '截止', '日期', '以前', '提交', '了', '材料', '。'],
              'She handed in her documents before the deadline.',
              'Dia menyerahkan berkas sebelum batas waktu.',
            ),
            say(
              ['学校', '的', '答复', '延期', '了', '。'],
              'The university’s reply was put off.',
              'Jawaban kampus ditunda.',
            ),
            say(
              ['六', '月', '下旬', '，', '她', '收到', '了', '录取', '通知', '。'],
              'In late June she got the offer letter.',
              'Akhir Juni dia menerima surat penerimaan.',
            ),
            say(
              ['九', '月', '上旬', '，', '她', '去', '学校', '报到', '。'],
              'In early September she registers at the university.',
              'Awal September dia daftar ulang di kampus.',
            ),
          ],
          hint: { en: 'Put Rina’s year in order.', id: 'Urutkan tahun Rina.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '好', '不', '容易', '才', '等到', '了', '录取', '通知', '。'],
            'I finally got my offer letter after a long wait.',
            'Akhirnya aku menerima surat penerimaan setelah lama menunggu.',
          ),
        },
      ],
    },
    {
      id: 'hsk6-u1-l7',
      title: { en: 'Writing: worth the wait', id: 'Menulis: penantian yang sepadan' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['丽娜', '想', '去', '北京', '读', '研究生', '。'],
              'Rina wanted to do a master’s in Beijing.',
              'Rina ingin kuliah S2 di Beijing.',
            ),
            say(
              ['她', '得知', '一', '所', '大学', '在', '招生', '，', '可是', '名额', '很', '少', '。'],
              'She learned a university was enrolling, but places were few.',
              'Dia tahu sebuah universitas membuka pendaftaran, tapi tempatnya sedikit.',
            ),
            say(
              ['她', '认真', '准备', '了', '材料', '，', '在', '截止', '日期', '以前', '交', '了', '。'],
              'She prepared her documents carefully and handed them in before the deadline.',
              'Dia menyiapkan berkas dengan teliti dan menyerahkannya sebelum batas waktu.',
            ),
            say(
              ['本来', '五', '月', '有', '答复', '，', '不料', '延期', '到', '了', '六', '月', '。'],
              'The reply was due in May, but it was put off to June.',
              'Jawabannya seharusnya Mei, tak disangka ditunda sampai Juni.',
            ),
            say(
              ['她', '每', '天', '都', '查', '邮件', '，', '心里', '很', '着急', '。'],
              'She checked her email every day and felt anxious.',
              'Dia memeriksa email setiap hari dan merasa cemas.',
            ),
            say(
              ['最后', '，', '她', '好', '不', '容易', '等到', '了', '好', '消息', '。'],
              'At last, after a long wait, the good news came.',
              'Akhirnya, setelah lama menunggu, kabar baik datang.',
            ),
          ],
          removed: [1, 3],
          extra: [
            say(
              ['北京', '的', '秋天', '很', '美', '，', '很', '多', '人', '去', '爬', '山', '。'],
              'Autumn in Beijing is lovely, and many people go hiking.',
              'Musim gugur di Beijing indah, banyak orang mendaki gunung.',
            ),
          ],
        },
        { kind: K.Retell, passage: WAITING, keywords: ['名额', '不料', '延期', '录取', '就读'] },
        {
          kind: K.Compose,
          word: '不料',
          model: say(
            ['我', '本来', '想', '去', '海', '边', '，', '不料', '下', '起', '了', '大', '雨', '。'],
            'I meant to go to the beach, but unexpectedly it started pouring.',
            'Aku tadinya mau ke pantai, tak disangka hujan deras.',
          ),
          minChars: 10,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write about a time you waited a long time for a result (an exam, an application, a job…): what happened, how did you feel while waiting, and what was the result? Write at least 150 characters.',
            id: 'Tulis tentang saat kamu lama menunggu sebuah hasil (ujian, pendaftaran, pekerjaan…): apa yang terjadi, bagaimana perasaanmu saat menunggu, dan apa hasilnya? Tulis minimal 150 karakter.',
          },
          minChars: 150,
          targets: ['不料', '答复', '得知'],
          checklist: [
            { en: 'I said what I was waiting for and when.', id: 'Aku menyebutkan apa yang kutunggu dan kapan.' },
            { en: 'I described how I felt while waiting.', id: 'Aku menceritakan perasaanku saat menunggu.' },
            { en: 'I used 不料 for something unexpected.', id: 'Aku memakai 不料 untuk sesuatu yang tak terduga.' },
            {
              en: 'I used 好不容易 to show the result came after a long wait.',
              id: 'Aku memakai 好不容易 untuk hasil yang datang setelah lama menunggu.',
            },
          ],
          model: [
            say(
              [
                '去年',
                '我',
                '申请',
                '了',
                '一',
                '家',
                '公司',
                '的',
                '工作',
                '，',
                '面试',
                '以后',
                '，',
                '经理',
                '说',
                '一',
                '个',
                '星期',
                '内',
                '给',
                '我',
                '答复',
                '。',
              ],
              'Last year I applied for a job; after the interview the manager said he’d reply within a week.',
              'Tahun lalu aku melamar kerja; setelah wawancara, manajer bilang akan menjawab dalam seminggu.',
            ),
            say(
              [
                '我',
                '每',
                '天',
                '都',
                '看',
                '手机',
                '，',
                '不料',
                '一',
                '个',
                '星期',
                '过去',
                '了',
                '，',
                '还是',
                '没有',
                '消息',
                '。',
              ],
              'I checked my phone every day, but a week passed and there was still no news.',
              'Aku melihat ponsel setiap hari, tak disangka seminggu berlalu dan masih tak ada kabar.',
            ),
            say(
              ['那', '段', '时间', '我', '吃', '不', '好', '也', '睡', '不', '好', '，', '心里', '特别', '着急', '。'],
              'Back then I couldn’t eat or sleep well and was really anxious.',
              'Waktu itu aku tidak bisa makan dan tidur nyenyak, sangat cemas.',
            ),
            say(
              ['我', '以为', '自己', '没有', '希望', '了', '，', '就', '开始', '找', '别的', '工作', '。'],
              'I thought I had no chance and started looking for other jobs.',
              'Kukira aku tidak punya harapan, lalu mulai mencari pekerjaan lain.',
            ),
            say(
              [
                '又',
                '过',
                '了',
                '半',
                '个',
                '月',
                '，',
                '我',
                '才',
                '好',
                '不',
                '容易',
                '收到',
                '了',
                '一',
                '封',
                '邮件',
                '。',
              ],
              'Half a month later, I finally got an email.',
              'Setengah bulan kemudian, akhirnya aku menerima sebuah email.',
            ),
            say(
              [
                '打开',
                '以后',
                '，',
                '我',
                '得知',
                '公司',
                '决定',
                '要',
                '我',
                '了',
                '，',
                '而且',
                '待遇',
                '比',
                '我',
                '想',
                '的',
                '还',
                '好',
                '。',
              ],
              'When I opened it, I learned they wanted me, and the pay was better than I expected.',
              'Setelah kubuka, aku tahu perusahaan memilihku, dan gajinya lebih baik dari yang kubayangkan.',
            ),
            say(
              [
                '第',
                '二',
                '天',
                '，',
                '我',
                '立刻',
                '给',
                '经理',
                '打电话',
                '，',
                '答复',
                '他',
                '说',
                '我',
                '愿意',
                '去',
                '。',
              ],
              'The next day I phoned the manager straight away and told him I would come.',
              'Keesokan harinya aku langsung menelepon manajer dan menjawab bahwa aku mau.',
            ),
            say(
              [
                '这',
                '件',
                '事',
                '让',
                '我',
                '明白',
                '，',
                '等待',
                '虽然',
                '很',
                '难',
                '，',
                '但是',
                '不',
                '能',
                '放弃',
                '。',
              ],
              'This taught me that waiting is hard, but you can’t give up.',
              'Ini membuatku mengerti bahwa menunggu memang sulit, tapi tidak boleh menyerah.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk6-u1-l8',
      title: { en: 'Review: the offer letter', id: 'Ulasan: surat penerimaan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '截止', options: ['截止', '延期', '招生'] },
        { kind: K.Listen, word: '答复', options: ['答复', '大夫', '打扮'] },
        {
          kind: K.Collocate,
          pairs: [
            ['举行', '典礼'],
            ['成绩', '优异'],
            ['硕士', '学位'],
            ['注意', '事项'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['典礼', '仪式'],
          note: {
            en: '典礼 is the whole formal event (开学典礼, 毕业典礼). 仪式 is a set of formal steps, often a part of an event (欢迎仪式, 签字仪式).',
            id: '典礼 adalah seluruh acara resmi (开学典礼, 毕业典礼). 仪式 adalah rangkaian tata cara resmi, sering bagian dari acara (欢迎仪式, 签字仪式).',
          },
          sentence: say(
            ['欢迎', '仪式', '下午', '三', '点', '开始', '。'],
            'The welcome rite starts at three in the afternoon.',
            'Tata acara penyambutan dimulai jam tiga sore.',
          ),
        },
        {
          kind: K.Compose,
          word: '得知',
          model: say(
            ['得知', '考试', '通过', '了', '，', '我', '高兴', '极', '了', '。'],
            'When I learned I’d passed the exam, I was overjoyed.',
            'Mengetahui aku lulus ujian, aku senang sekali.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['到', '目前', '为止', '，', '已经', '有', '很', '多', '人', '报名', '了', '。'],
            'So far, many people have signed up.',
            'Sampai sekarang, sudah banyak orang yang mendaftar.',
          ),
          distractors: ['期限', '指定'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['研究生', '招生', '名额', '多', '吗', '？'],
            'Are there many places for master’s students?',
            'Apakah tempat untuk mahasiswa S2 banyak?',
          ),
          options: [
            say(
              ['不', '多', '，', '所以', '要', '早', '一点儿', '准备', '。'],
              'Not many, so get ready early.',
              'Tidak banyak, jadi harus bersiap lebih awal.',
            ),
            say(
              ['很', '多', '，', '我', '每', '天', '都', '吃', '。'],
              'Lots, I eat them every day.',
              'Banyak, aku makan setiap hari.',
            ),
            say(['在', '图书馆', '旁边', '。'], 'Next to the library.', 'Di sebelah perpustakaan.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['招收', '答复', '下旬', '就读'] },
        { kind: K.Listen, word: '档案', options: ['档案', '担心', '当然'] },
        { kind: K.Match, words: ['不料', '为止', '简介', '仪式'] },
      ],
    },
  ],
};
