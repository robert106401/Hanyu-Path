import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** DIARY is Rina's last diary entry in Beijing, the unit's main reading text. */
const DIARY: Passage = {
  title: { en: "Rina's diary", id: 'Buku harian Rina' },
  lines: [
    {
      sentence: say(
        ['来', '北京', '以来', '，', '我', '已经', '在', '这里', '生活', '了', '两', '年', '。'],
        'Since I came to Beijing, I have lived here for two years.',
        'Sejak datang ke Beijing, aku sudah tinggal di sini dua tahun.',
      ),
    },
    {
      sentence: say(
        [
          '当年',
          '我',
          '刚',
          '来',
          '的',
          '时候',
          '，',
          '这里',
          '的',
          '一切',
          '都',
          '很',
          '陌生',
          '，',
          '我',
          '曾经',
          '因为',
          '听',
          '不',
          '懂',
          '老师',
          '上课',
          '说',
          '的',
          '中文',
          '哭',
          '过_guo',
          '。',
        ],
        "When I first came, everything here was strange, and I once cried because I couldn't understand my teacher.",
        'Saat pertama datang, semuanya terasa asing, dan aku pernah menangis karena tidak mengerti kata-kata guru.',
      ),
    },
    {
      sentence: say(
        [
          '如今',
          '，',
          '我',
          '已经',
          '渐渐',
          '习惯',
          '了',
          '北京',
          '的',
          '生活',
          '，',
          '也',
          '交',
          '了',
          '很',
          '多',
          '好',
          '朋友',
          '。',
        ],
        "Now I've gradually got used to life in Beijing and made many good friends.",
        'Kini aku perlahan sudah terbiasa dengan kehidupan di Beijing dan punya banyak teman baik.',
      ),
    },
    {
      sentence: say(
        [
          '上',
          '个',
          '月',
          '，',
          '公司',
          '给',
          '了',
          '我',
          '一',
          '个',
          '机会',
          '，',
          '让',
          '我',
          '回',
          '雅加达',
          '工作',
          '。',
        ],
        'Last month the company offered me a chance to go back and work in Jakarta.',
        'Bulan lalu perusahaan memberiku kesempatan untuk kembali bekerja di Jakarta.',
      ),
    },
    {
      sentence: say(
        [
          '我',
          '犹豫',
          '了',
          '很',
          '久',
          '，',
          '我',
          '舍不得',
          '离开',
          '北京',
          '，',
          '舍不得',
          '这里',
          '的',
          '朋友',
          '。',
        ],
        'I hesitated for a long time. I hated to leave Beijing and my friends here.',
        'Aku ragu lama sekali. Aku berat hati meninggalkan Beijing dan teman-temanku di sini.',
      ),
    },
    {
      sentence: say(
        [
          '李明',
          '劝',
          '我',
          '好好',
          '把握',
          '这个',
          '机会',
          '，',
          '他',
          '说',
          '这',
          '份',
          '工作',
          '很',
          '有',
          '前途',
          '。',
        ],
        'Li Ming urged me to seize this chance; he said the job has good prospects.',
        'Li Ming membujukku untuk meraih kesempatan ini; katanya pekerjaan ini punya masa depan yang cerah.',
      ),
    },
    {
      sentence: say(
        ['妈妈', '也', '希望', '我', '尽快', '回', '家', '，', '毕竟', '亲人', '都', '在', '故乡', '。'],
        "Mum also hopes I'll come home soon; after all, my family are all in my hometown.",
        'Ibu juga berharap aku segera pulang; bagaimanapun, keluargaku semua ada di kampung halaman.',
      ),
    },
    {
      sentence: say(
        ['最后', '，', '我', '下', '了', '决心', '，', '接受', '这个', '挑战', '。'],
        'In the end I made up my mind to take on this challenge.',
        'Akhirnya aku bertekad menerima tantangan ini.',
      ),
    },
    {
      sentence: say(
        ['昨天', '我', '跟', '公司', '签', '了', '合同', '，', '待遇', '比', '我', '想', '的', '还', '好', '。'],
        'Yesterday I signed the contract, and the pay is even better than I expected.',
        'Kemarin aku menandatangani kontrak, dan gajinya lebih baik dari yang kubayangkan.',
      ),
    },
    {
      sentence: say(
        [
          '我',
          '即将',
          '告别',
          '北京',
          '，',
          '心里',
          '有',
          '一点儿',
          '遗憾',
          '，',
          '但是',
          '更',
          '多',
          '的',
          '是',
          '期待',
          '。',
        ],
        "I'm about to say goodbye to Beijing. I feel a little sad, but mostly I'm looking forward to what's next.",
        'Aku akan segera berpamitan dengan Beijing. Ada sedikit rasa sayang, tapi lebih banyak rasa menanti.',
      ),
    },
    {
      sentence: say(
        [
          '在',
          '北京',
          '期间',
          '，',
          '我',
          '收获',
          '了',
          '知识',
          '和',
          '友谊',
          '，',
          '也',
          '成长',
          '了',
          '很',
          '多',
          '。',
        ],
        'During my time in Beijing I gained knowledge and friendship, and I grew up a lot.',
        'Selama di Beijing aku mendapat ilmu dan persahabatan, dan aku jauh lebih dewasa.',
      ),
    },
    {
      sentence: say(
        [
          '我',
          '会',
          '始终',
          '珍惜',
          '这',
          '两',
          '年',
          '的',
          '生活',
          '，',
          '也',
          '会',
          '继续',
          '用',
          '日记',
          '记录',
          '我',
          '的',
          '未来',
          '。',
        ],
        "I will always treasure these two years, and I'll keep recording my future in my diary.",
        'Aku akan selalu menghargai dua tahun ini, dan akan terus mencatat masa depanku di buku harian.',
      ),
    },
  ],
};

/** AIRPORT is Li Ming seeing Rina off, the unit's listening dialogue. */
const AIRPORT: Passage = {
  title: { en: 'Goodbye at the airport', id: 'Perpisahan di bandara' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['行李', '都', '打包', '好', '了', '吗', '？'],
        'Is all your luggage packed?',
        'Barang bawaanmu sudah dikemas semua?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['早已', '打包', '好', '了', '，', '你', '放心', '吧', '。'],
        "I packed long ago, don't worry.",
        'Sudah dari tadi, tenang saja.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['你', '回去', '以后', '，', '我们', '还', '会', '经常', '联系', '吗', '？'],
        'After you go back, will we still keep in touch often?',
        'Setelah kamu pulang, kita masih akan sering berhubungan?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['当然', '！', '我', '会', '每', '个', '星期', '给', '你', '打电话', '。'],
        "Of course! I'll call you every week.",
        'Tentu! Aku akan meneleponmu setiap minggu.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['新', '工作', '开始', '以后', '，', '不要', '太', '累', '了', '，', '要', '照顾', '好', '自己', '。'],
        "When the new job starts, don't wear yourself out. Look after yourself.",
        'Setelah pekerjaan baru mulai, jangan terlalu lelah, jaga dirimu baik-baik.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '我',
          '知道',
          '。',
          '我',
          '有点儿',
          '紧张',
          '，',
          '毕竟',
          '这',
          '是',
          '我',
          '第',
          '一',
          '份',
          '正式',
          '的',
          '工作',
          '。',
        ],
        "I know. I'm a bit nervous; after all, it's my first proper job.",
        'Aku tahu. Aku agak gugup; bagaimanapun ini pekerjaan resmi pertamaku.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '别',
          '担心',
          '，',
          '你',
          '在',
          '海天',
          '公司',
          '打工',
          '的',
          '时候',
          '，',
          '经理',
          '就',
          '说',
          '你',
          '做',
          '得',
          '很',
          '好',
          '。',
        ],
        "Don't worry. When you worked part-time at Haitian, the manager said you did very well.",
        'Jangan khawatir. Waktu kamu kerja paruh waktu di Haitian, manajer bilang kerjamu sangat bagus.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['谢谢', '你', '一直', '鼓励', '我', '。', '这', '两', '年', '，', '我', '真', '的', '很', '幸运', '。'],
        "Thank you for always encouraging me. These two years, I've been really lucky.",
        'Terima kasih selalu menyemangatiku. Dua tahun ini aku benar-benar beruntung.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['时间', '到', '了', '，', '快', '去', '吧', '。', '一路顺风', '！'],
        "It's time, off you go. Have a good trip!",
        'Sudah waktunya, cepat pergi. Selamat jalan!',
      ),
    },
  ],
};

/** DECISION is the short story learners retell aloud. */
const DECISION: Passage = {
  title: { en: "Rina's decision", id: 'Keputusan Rina' },
  lines: [
    {
      sentence: say(
        ['公司', '给', '了', '丽娜', '一', '个', '回', '雅加达', '工作', '的', '机会', '。'],
        'The company offered Rina a job back in Jakarta.',
        'Perusahaan menawari Rina pekerjaan di Jakarta.',
      ),
    },
    {
      sentence: say(
        ['她', '犹豫', '了', '很', '久', '，', '因为', '她', '舍不得', '北京', '的', '朋友', '。'],
        'She hesitated for a long time because she hated to leave her friends in Beijing.',
        'Dia ragu lama karena berat hati meninggalkan teman-temannya di Beijing.',
      ),
    },
    {
      sentence: say(
        ['李明', '劝', '她', '接受', '这个', '挑战', '。'],
        'Li Ming urged her to take on the challenge.',
        'Li Ming membujuknya menerima tantangan itu.',
      ),
    },
    {
      sentence: say(
        ['最后', '，', '她', '下', '了', '决心', '，', '跟', '公司', '签', '了', '合同', '。'],
        'In the end she made up her mind and signed the contract.',
        'Akhirnya dia bertekad dan menandatangani kontrak.',
      ),
    },
    {
      sentence: say(
        ['下', '个', '星期', '，', '她', '就', '要', '跟', '北京', '告别', '了', '。'],
        'Next week she will say goodbye to Beijing.',
        'Minggu depan dia akan berpamitan dengan Beijing.',
      ),
    },
  ],
};

/**
 * HSK5_UNIT1 opens HSK 5: Rina accepts a job at the Jakarta office and says
 * goodbye to Beijing. It is the sample unit for the discourse-first lesson
 * pattern (four word lessons, then reading, listening and writing lessons, then
 * review) and uses 2025 levels 1–4 plus this unit's level-5 words only.
 * Grammar: 〔五级 345〕 time adverbs and 〔五级 368〕（自）……以来. All text is original.
 */
export const HSK5_UNIT1: Unit = {
  id: 'hsk5-u1',
  level: 5,
  title: { en: 'A new start', id: 'Awal yang baru' },
  scene: {
    en: 'Rina accepts a job in Jakarta and says goodbye to Beijing',
    id: 'Rina menerima pekerjaan di Jakarta dan berpamitan dengan Beijing',
  },
  goal: {
    en: 'I can talk about a big decision, a job contract and saying goodbye to a place.',
    id: 'Saya bisa membicarakan keputusan besar, kontrak kerja, dan berpamitan dengan sebuah tempat.',
  },
  emblem: '未来',
  lessons: [
    {
      id: 'hsk5-u1-l1',
      title: { en: 'A big decision', id: 'Keputusan besar' },
      teaches: ['即将', '犹豫', '决心', '前途', '未来', '挑战', '把握', '劝', '毕竟', '勇气'],
      exercises: [
        {
          kind: K.NewWord,
          word: '即将',
          example: say(
            ['丽娜', '即将', '离开', '北京', '。'],
            'Rina is about to leave Beijing.',
            'Rina akan segera meninggalkan Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '犹豫',
          example: say(
            ['公司', '给', '了', '她', '一', '个', '机会', '，', '她', '有点儿', '犹豫', '。'],
            'The company gave her a chance, and she hesitated a little.',
            'Perusahaan memberinya kesempatan, dan dia agak ragu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '犹豫', options: ['犹豫', '担心', '决定'] },
        {
          kind: K.NewWord,
          word: '决心',
          example: say(
            ['她', '下', '了', '决心', '，', '要', '回', '雅加达', '工作', '。'],
            'She made up her mind to go back to Jakarta to work.',
            'Dia bertekad pulang ke Jakarta untuk bekerja.',
          ),
          collocations: [say(['下', '决心'], "make up one's mind", 'bertekad')],
        },
        { kind: K.Listen, word: '决心', options: ['决心', '决定', '觉得'] },
        {
          kind: K.NewWord,
          word: '前途',
          example: say(
            ['李明', '觉得', '这', '份', '工作', '很', '有', '前途', '。'],
            'Li Ming thinks this job has good prospects.',
            'Li Ming merasa pekerjaan ini punya masa depan yang cerah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '未来',
          example: say(
            ['没有', '人', '知道', '未来', '会', '怎么样', '。'],
            'No one knows what the future will be like.',
            'Tidak ada yang tahu masa depan akan seperti apa.',
          ),
        },
        { kind: K.ChooseMeaning, word: '未来', options: ['未来', '前途', '机会'] },
        {
          kind: K.NewWord,
          word: '挑战',
          example: say(
            ['新', '工作', '对', '她', '来说', '是', '一', '个', '挑战', '。'],
            'The new job is a challenge for her.',
            'Pekerjaan baru ini adalah tantangan baginya.',
          ),
          collocations: [say(['接受', '挑战'], 'take on a challenge', 'menerima tantangan')],
        },
        {
          kind: K.NewWord,
          word: '把握',
          example: say(
            ['机会', '来', '了', '，', '就', '要', '好好', '把握', '。'],
            'When a chance comes, you have to seize it.',
            'Kalau kesempatan datang, kamu harus meraihnya.',
          ),
          collocations: [say(['把握', '机会'], 'seize a chance', 'meraih kesempatan')],
        },
        { kind: K.Listen, word: '把握', options: ['把握', '挑战', '未来'] },
        {
          kind: K.NewWord,
          word: '劝',
          example: say(
            ['妈妈', '劝', '她', '早', '一点儿', '回', '家', '。'],
            'Mum urged her to come home soon.',
            'Ibu membujuknya agar cepat pulang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '毕竟',
          example: say(
            ['毕竟', '她', '在', '北京', '生活', '了', '两', '年', '。'],
            'After all, she has lived in Beijing for two years.',
            'Bagaimanapun juga, dia sudah tinggal di Beijing dua tahun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '勇气',
          example: say(
            ['换', '一', '个', '城市', '工作', '需要', '勇气', '。'],
            'Moving to another city for work takes courage.',
            'Pindah kerja ke kota lain butuh keberanian.',
          ),
          collocations: [say(['有', '勇气'], 'have courage', 'punya keberanian')],
        },
        { kind: K.Listen, word: '勇气', options: ['勇气', '空气', '生气'] },
        {
          kind: K.Collocate,
          pairs: [
            ['把握', '机会'],
            ['接受', '挑战'],
            ['下', '决心'],
            ['有', '勇气'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '决心', '接受', '这个', '挑战', '。'],
            'She is determined to take on this challenge.',
            'Dia bertekad menerima tantangan ini.',
          ),
          distractors: ['犹豫', '勇气'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['你', '要', '好好', '把握', '这个', '机会', '。'],
            'You should make the most of this chance.',
            'Kamu harus memanfaatkan kesempatan ini baik-baik.',
          ),
          distractors: ['劝', '未来'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '还', '在', '犹豫', '吗', '？'], 'Are you still hesitating?', 'Kamu masih ragu?'),
          options: [
            say(
              ['对', '，', '我', '还', '没有', '决定', '。'],
              "Yes, I haven't decided yet.",
              'Ya, aku belum memutuskan.',
            ),
            say(['对', '，', '我', '已经', '吃', '饭', '了', '。'], "Yes, I've already eaten.", 'Ya, aku sudah makan.'),
            say(['不', '，', '我', '不', '认识', '他', '。'], "No, I don't know him.", 'Tidak, aku tidak kenal dia.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['即将', '毕竟', '劝', '前途'] },
      ],
    },
    {
      id: 'hsk5-u1-l2',
      title: { en: 'A contract with head office', id: 'Kontrak dengan kantor pusat' },
      teaches: ['总部', '合同', '签', '待遇', '期待', '幸运', '果然', '如今', '当年', '曾经'],
      exercises: [
        {
          kind: K.NewWord,
          word: '总部',
          example: say(
            ['公司', '的', '总部', '在', '北京', '。'],
            "The company's headquarters are in Beijing.",
            'Kantor pusat perusahaan itu ada di Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '合同',
          example: say(
            ['她', '跟', '公司', '签', '了', '合同', '。'],
            'She signed a contract with the company.',
            'Dia menandatangani kontrak dengan perusahaan.',
          ),
          collocations: [say(['签', '合同'], 'sign a contract', 'menandatangani kontrak')],
        },
        {
          kind: K.NewWord,
          word: '签',
          example: say(
            ['签', '合同', '以前', '要', '看', '清楚', '。'],
            'Read the contract carefully before you sign it.',
            'Sebelum menandatangani kontrak, bacalah dengan teliti.',
          ),
        },
        { kind: K.ChooseMeaning, word: '签', options: ['签', '写', '看'] },
        {
          kind: K.NewWord,
          word: '待遇',
          example: say(
            ['这', '份', '工作', '的', '待遇', '不错', '。'],
            'The pay and benefits of this job are good.',
            'Gaji dan tunjangan pekerjaan ini lumayan bagus.',
          ),
          collocations: [say(['待遇', '不错'], 'good pay and benefits', 'gaji dan tunjangan bagus')],
        },
        { kind: K.ChooseMeaning, word: '待遇', options: ['待遇', '合同', '总部'] },
        {
          kind: K.NewWord,
          word: '期待',
          example: say(
            ['我', '很', '期待', '新', '的', '工作', '。'],
            "I'm really looking forward to the new job.",
            'Aku sangat menantikan pekerjaan baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '幸运',
          example: say(
            ['她', '觉得', '自己', '很', '幸运', '。'],
            'She feels very lucky.',
            'Dia merasa dirinya sangat beruntung.',
          ),
        },
        { kind: K.Listen, word: '幸运', options: ['幸运', '幸福', '运动'] },
        {
          kind: K.NewWord,
          word: '果然',
          example: say(
            ['经理', '说', '她', '能', '做', '好', '，', '她', '果然', '做', '得', '很', '好', '。'],
            'The manager said she could do it, and just as expected she did very well.',
            'Manajer bilang dia bisa, dan ternyata benar dia bekerja dengan sangat baik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '如今',
          example: say(
            ['如今', '她', '的', '中文', '已经', '很', '好', '了', '。'],
            'Now her Chinese is already very good.',
            'Kini bahasa Mandarinnya sudah sangat bagus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '当年',
          example: say(
            ['当年', '她', '一', '句', '中文', '也', '不', '会', '说', '。'],
            "Back then she couldn't say a word of Chinese.",
            'Dulu dia tidak bisa berbicara satu kalimat pun dalam bahasa Mandarin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '曾经',
          example: say(
            ['她', '曾经', '在', '这', '家', '公司', '打工', '。'],
            'She once worked part-time at this company.',
            'Dia pernah bekerja paruh waktu di perusahaan ini.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['曾经', '已经'],
          note: {
            en: '曾经 means something happened at some time in the past and is usually over now, often with 过. 已经 means something is already done or true by now, often with 了.',
            id: '曾经 berarti sesuatu pernah terjadi di masa lalu dan biasanya sudah selesai, sering dengan 过. 已经 berarti sesuatu sudah selesai atau sudah benar sekarang, sering dengan 了.',
          },
          sentence: say(
            ['他', '曾经', '在', '北京', '住', '过_guo', '一', '年', '。'],
            'He once lived in Beijing for a year.',
            'Dia pernah tinggal di Beijing selama setahun.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '终于', '跟', '公司', '签', '了', '合同', '。'],
            'She finally signed a contract with the company.',
            'Akhirnya dia menandatangani kontrak dengan perusahaan.',
          ),
          distractors: ['果然', '待遇'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '很', '期待', '在', '雅加达', '的', '工作', '。'],
            "I'm really looking forward to working in Jakarta.",
            'Aku sangat menantikan pekerjaan di Jakarta.',
          ),
          distractors: ['当年', '幸运'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['合同', '签', '了', '吗', '？'],
            'Have you signed the contract?',
            'Kontraknya sudah ditandatangani?',
          ),
          options: [
            say(
              ['签', '了', '，', '我', '很', '喜欢', '吃', '。'],
              'Yes, I really like eating it.',
              'Sudah, aku sangat suka memakannya.',
            ),
            say(
              ['签', '了', '，', '下', '个', '月', '开始', '工作', '。'],
              'Yes, I start work next month.',
              'Sudah, bulan depan mulai bekerja.',
            ),
            say(['没有', '，', '我', '在', '图书馆', '。'], "No, I'm in the library.", 'Belum, aku di perpustakaan.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['总部', '如今', '当年', '期待'] },
      ],
    },
    {
      id: 'hsk5-u1-l3',
      title: { en: 'Time to say goodbye', id: 'Saatnya berpamitan' },
      teaches: ['告别', '舍不得', '珍惜', '期间', '收获', '成长', '渐渐', '以来', '始终', '记录'],
      exercises: [
        {
          kind: K.NewWord,
          word: '告别',
          example: say(
            ['下', '个', '星期', '丽娜', '要', '跟', '朋友', '们', '告别', '了', '。'],
            'Next week Rina will say goodbye to her friends.',
            'Minggu depan Rina akan berpamitan dengan teman-temannya.',
          ),
        },
        { kind: K.Listen, word: '告别', options: ['告别', '告诉', '特别'] },
        {
          kind: K.NewWord,
          word: '舍不得',
          example: say(
            ['她', '很', '舍不得', '离开', '北京', '。'],
            'She really hates to leave Beijing.',
            'Dia sangat berat hati meninggalkan Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '珍惜',
          example: say(
            ['我们', '要', '珍惜', '在', '一起', '的', '时间', '。'],
            'We should treasure our time together.',
            'Kita harus menghargai waktu bersama.',
          ),
        },
        { kind: K.ChooseMeaning, word: '珍惜', options: ['珍惜', '记录', '收获'] },
        {
          kind: K.NewWord,
          word: '期间',
          example: say(
            ['在', '北京', '期间', '，', '她', '认识', '了', '很', '多', '朋友', '。'],
            'During her time in Beijing, she made many friends.',
            'Selama di Beijing, dia mengenal banyak teman.',
          ),
        },
        {
          kind: K.NewWord,
          word: '收获',
          example: say(
            ['这', '两', '年', '她', '的', '收获', '很', '大', '。'],
            'She has gained a lot in these two years.',
            'Dua tahun ini dia memperoleh banyak hal.',
          ),
        },
        {
          kind: K.NewWord,
          word: '成长',
          example: say(
            ['离开', '家', '以后', '，', '她', '成长', '了', '很', '多', '。'],
            'After leaving home, she has grown up a lot.',
            'Setelah meninggalkan rumah, dia jauh lebih dewasa.',
          ),
        },
        {
          kind: K.NewWord,
          word: '渐渐',
          example: say(
            ['她', '渐渐', '习惯', '了', '北京', '的', '生活', '。'],
            'She gradually got used to life in Beijing.',
            'Perlahan-lahan dia terbiasa dengan kehidupan di Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '以来',
          example: say(
            ['来', '北京', '以来', '，', '她', '每', '天', '都', '写', '日记', '。'],
            'Since coming to Beijing, she has written in her diary every day.',
            'Sejak datang ke Beijing, dia menulis buku harian setiap hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '始终',
          example: say(
            ['李明', '始终', '支持', '她', '。'],
            'Li Ming has supported her all along.',
            'Li Ming selalu mendukungnya.',
          ),
        },
        { kind: K.Listen, word: '始终', options: ['始终', '时间', '事情'] },
        {
          kind: K.NewWord,
          word: '记录',
          example: say(
            ['她', '用', '日记', '记录', '自己', '的', '生活', '。'],
            'She records her life in her diary.',
            'Dia mencatat kehidupannya di buku harian.',
          ),
        },
        {
          kind: K.Collocate,
          pairs: [
            ['珍惜', '友谊'],
            ['记录', '生活'],
            ['渐渐', '习惯'],
            ['始终', '支持'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '舍不得', '跟', '朋友', '们', '告别', '。'],
            'She hates to say goodbye to her friends.',
            'Dia berat hati berpamitan dengan teman-temannya.',
          ),
          distractors: ['珍惜', '期间'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '要', '珍惜', '这个', '机会', '。'],
            'We should treasure this chance.',
            'Kita harus menghargai kesempatan ini.',
          ),
          distractors: ['记录', '告别'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '舍不得', '离开', '北京', '吧', '？'],
            "You hate to leave Beijing, don't you?",
            'Kamu berat hati meninggalkan Beijing, ya?',
          ),
          options: [
            say(
              ['是', '啊', '，', '我', '明天', '要', '考试', '。'],
              'Yes, I have an exam tomorrow.',
              'Iya, besok aku ujian.',
            ),
            say(
              ['不', '，', '我', '不', '喜欢', '喝', '茶', '。'],
              "No, I don't like tea.",
              'Tidak, aku tidak suka minum teh.',
            ),
            say(
              ['是', '啊', '，', '我', '在', '这里', '收获', '了', '很', '多', '。'],
              "Yes, I've gained so much here.",
              'Iya, aku mendapat banyak hal di sini.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['期间', '以来', '成长', '收获'] },
      ],
    },
    {
      id: 'hsk5-u1-l4',
      title: { en: 'Packing for home', id: 'Berkemas pulang' },
      teaches: ['打包', '陌生', '故乡', '亲人', '早已', '尽快', '立刻', '平静', '遗憾', '一路顺风'],
      exercises: [
        {
          kind: K.NewWord,
          word: '打包',
          example: say(
            ['她', '开始', '打包', '行李', '。'],
            'She starts packing her luggage.',
            'Dia mulai mengemas barang bawaannya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '陌生',
          example: say(
            ['刚', '来', '北京', '的', '时候', '，', '这里', '对', '她', '来说', '很', '陌生', '。'],
            'When she first came, Beijing felt unfamiliar to her.',
            'Saat baru datang, Beijing terasa asing baginya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '故乡',
          example: say(
            ['雅加达', '是', '她', '的', '故乡', '。'],
            'Jakarta is her hometown.',
            'Jakarta adalah kampung halamannya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '亲人',
          example: say(
            ['她', '的', '亲人', '都', '在', '雅加达', '。'],
            'Her family are all in Jakarta.',
            'Keluarganya semua ada di Jakarta.',
          ),
        },
        { kind: K.ChooseMeaning, word: '故乡', options: ['故乡', '亲人', '陌生'] },
        {
          kind: K.NewWord,
          word: '早已',
          example: say(
            ['她', '早已', '把', '机票', '买', '好', '了', '。'],
            'She bought her plane ticket long ago.',
            'Dia sudah lama membeli tiket pesawatnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '尽快',
          example: say(
            ['经理', '希望', '她', '尽快', '开始', '工作', '。'],
            'The manager hopes she can start work as soon as possible.',
            'Manajer berharap dia bisa mulai bekerja secepatnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '立刻',
          example: say(
            ['听', '到', '这个', '消息', '，', '她', '立刻', '给', '妈妈', '打', '了', '电话', '。'],
            'On hearing the news, she called her mum at once.',
            'Mendengar kabar itu, dia segera menelepon ibunya.',
          ),
        },
        { kind: K.Listen, word: '立刻', options: ['立刻', '礼物', '历史'] },
        {
          kind: K.NewWord,
          word: '平静',
          example: say(
            ['坐', '在', '飞机', '上', '，', '她', '的', '心情', '很', '平静', '。'],
            'Sitting on the plane, she feels calm.',
            'Duduk di pesawat, hatinya terasa tenang.',
          ),
        },
        { kind: K.Listen, word: '平静', options: ['平静', '安静', '干净'] },
        {
          kind: K.NewWord,
          word: '遗憾',
          example: say(
            ['不', '能', '参加', '李明', '的', '生日', '聚会', '，', '她', '觉得', '很', '遗憾', '。'],
            "She feels it's a pity she can't go to Li Ming's birthday party.",
            'Dia merasa sayang tidak bisa datang ke pesta ulang tahun Li Ming.',
          ),
        },
        { kind: K.ChooseMeaning, word: '遗憾', options: ['遗憾', '平静', '陌生'] },
        {
          kind: K.NewWord,
          word: '一路顺风',
          example: say(
            ['朋友', '们', '祝', '她', '一路顺风', '。'],
            'Her friends wish her a good trip.',
            'Teman-temannya mengucapkan selamat jalan.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '早已', '打包', '好', '了', '行李', '。'],
            'She packed her luggage long ago.',
            'Dia sudah lama selesai berkemas.',
          ),
          distractors: ['立刻', '故乡'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '祝', '你', '一路顺风', '。'],
            'We wish you a good trip.',
            'Kami mengucapkan selamat jalan.',
          ),
          distractors: ['遗憾', '打包'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['飞机', '三', '点', '起飞', '，', '你', '得_dei', '尽快', '去', '机场', '。'],
            'The plane takes off at three; you need to get to the airport soon.',
            'Pesawatnya berangkat jam tiga, kamu harus segera ke bandara.',
          ),
          options: [
            say(['好', '，', '我', '立刻', '出发', '。'], "OK, I'll leave right now.", 'Oke, aku segera berangkat.'),
            say(['好', '，', '我', '明天', '再', '去', '。'], "OK, I'll go tomorrow.", 'Oke, aku pergi besok saja.'),
            say(['飞机', '很', '大', '。'], 'The plane is big.', 'Pesawatnya besar.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['故乡', '亲人', '陌生', '遗憾'] },
      ],
    },
    {
      id: 'hsk5-u1-l5',
      title: { en: "Reading: Rina's diary", id: 'Membaca: buku harian Rina' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: DIARY },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔五级 345〕 Time adverbs: 即将, 曾经, 早已, 始终…',
              id: '〔五级 345〕 Kata keterangan waktu: 即将, 曾经, 早已, 始终…',
            },
            pattern: '主语 + 即将 / 曾经 / 早已 / 始终 / 渐渐 / 立刻 / 尽快 + 动词',
            rule: {
              en: 'These adverbs go before the verb and tell when or how long: 即将 "about to", 曾经 "once, in the past", 早已 "long since", 始终 "all along", 渐渐 "gradually", 立刻 "at once", 尽快 "as soon as possible". They sound more formal than 快要, 以前, 一直, 马上.',
              id: 'Kata keterangan ini diletakkan sebelum kata kerja dan menunjukkan waktu: 即将 "segera", 曾经 "pernah", 早已 "sudah lama", 始终 "selalu, dari awal sampai akhir", 渐渐 "perlahan-lahan", 立刻 "segera", 尽快 "secepatnya". Lebih formal daripada 快要, 以前, 一直, 马上.',
            },
            examples: [
              say(
                ['丽娜', '即将', '离开', '北京', '。'],
                'Rina is about to leave Beijing.',
                'Rina akan segera meninggalkan Beijing.',
              ),
              say(
                ['她', '曾经', '在', '这', '家', '公司', '打工', '。'],
                'She once worked part-time at this company.',
                'Dia pernah bekerja paruh waktu di perusahaan ini.',
              ),
              say(
                ['她', '早已', '把', '机票', '买', '好', '了', '。'],
                'She bought her plane ticket long ago.',
                'Dia sudah lama membeli tiket pesawatnya.',
              ),
              say(
                ['李明', '始终', '支持', '她', '。'],
                'Li Ming has supported her all along.',
                'Li Ming selalu mendukungnya.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔五级 368〕 (自)……以来: since…', id: '〔五级 368〕 (自)……以来: sejak…' },
            pattern: '（自）+ 时间 / 事情 + 以来，……',
            rule: {
              en: '……以来 means "since (a time or event) until now". The sentence after it tells what has been true all that time, often with 已经, 一直 or 都. 自 at the front is optional and more formal.',
              id: '……以来 berarti "sejak (waktu atau peristiwa) sampai sekarang". Kalimat sesudahnya menyatakan keadaan selama waktu itu, sering dengan 已经, 一直 atau 都. 自 di depan boleh dipakai dan lebih formal.',
            },
            examples: [
              say(
                ['来', '北京', '以来', '，', '我', '已经', '在', '这里', '生活', '了', '两', '年', '。'],
                'Since I came to Beijing, I have lived here for two years.',
                'Sejak datang ke Beijing, aku sudah tinggal di sini dua tahun.',
              ),
              say(
                ['来', '北京', '以来', '，', '她', '每', '天', '都', '写', '日记', '。'],
                'Since coming to Beijing, she has written in her diary every day.',
                'Sejak datang ke Beijing, dia menulis buku harian setiap hari.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: DIARY,
          question: {
            prompt: say(
              ['丽娜', '刚', '来', '北京', '的', '时候', '怎么样', '？'],
              'What was it like for Rina when she first came to Beijing?',
              'Bagaimana keadaan Rina saat baru datang ke Beijing?',
            ),
            options: [
              say(['已经', '有', '很', '多', '朋友'], 'She already had many friends', 'Dia sudah punya banyak teman'),
              say(
                ['听', '得', '懂', '老师', '说', '的', '中文'],
                "She understood her teacher's Chinese",
                'Dia mengerti kata-kata guru',
              ),
              say(['觉得', '一切', '都', '很', '陌生'], 'Everything felt strange', 'Semuanya terasa asing'),
              say(['每', '天', '都', '很', '开心'], 'She was happy every day', 'Dia senang setiap hari'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: DIARY,
          question: {
            prompt: say(
              ['李明', '觉得', '这', '份', '工作', '怎么样', '？'],
              'What does Li Ming think of the job?',
              'Apa pendapat Li Ming tentang pekerjaan itu?',
            ),
            options: [
              say(['很', '有', '前途'], 'It has good prospects', 'Masa depannya cerah'),
              say(['待遇', '不', '好'], 'The pay is poor', 'Gajinya kurang'),
              say(['工作', '太', '累'], 'The work is too tiring', 'Pekerjaannya terlalu melelahkan'),
              say(['离', '家', '太', '远'], 'It is too far from home', 'Terlalu jauh dari rumah'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: DIARY,
          question: {
            prompt: say(
              ['丽娜', '为什么', '犹豫', '了', '很', '久', '？'],
              'Why did Rina hesitate for so long?',
              'Mengapa Rina ragu lama sekali?',
            ),
            options: [
              say(['她', '不', '喜欢', '雅加达'], "She doesn't like Jakarta", 'Dia tidak suka Jakarta'),
              say(['妈妈', '不', '同意'], "Her mum didn't agree", 'Ibunya tidak setuju'),
              say(['合同', '还', '没有', '签'], "The contract wasn't signed yet", 'Kontraknya belum ditandatangani'),
              say(
                ['她', '舍不得', '北京', '的', '朋友'],
                'She hated to leave her friends in Beijing',
                'Dia berat hati meninggalkan teman-temannya di Beijing',
              ),
            ],
            answer: 3,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: DIARY,
          question: {
            prompt: say(
              ['根据', '日记', '，', '下面', '哪个', '是', '对', '的', '？'],
              'According to the diary, which is true?',
              'Menurut buku harian itu, mana yang benar?',
            ),
            options: [
              say(
                ['丽娜', '决定', '留', '在', '北京'],
                'Rina decided to stay in Beijing',
                'Rina memutuskan tinggal di Beijing',
              ),
              say(
                ['丽娜', '已经', '签', '了', '合同'],
                'Rina has signed the contract',
                'Rina sudah menandatangani kontrak',
              ),
              say(
                ['公司', '的', '待遇', '很', '一般'],
                "The company's pay is ordinary",
                'Gaji dari perusahaan biasa saja',
              ),
              say(
                ['丽娜', '以后', '不', '写', '日记', '了'],
                "Rina won't write a diary any more",
                'Rina tidak akan menulis buku harian lagi',
              ),
            ],
            answer: 1,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['丽娜', '在', '北京', '生活', '了', '两', '年', '，', '如今', '她', '即将', '回', '到', '雅加达', '。'],
              'Rina has lived in Beijing for two years, and now she is about to return to Jakarta.',
              'Rina sudah tinggal di Beijing dua tahun, dan kini dia akan segera kembali ke Jakarta.',
            ),
            say(
              ['她', '始终', '记得', '，', '机会', '来', '了', '，', '就', '要', '好好', '把握', '。'],
              'She always remembers: when a chance comes, you have to seize it.',
              'Dia selalu ingat: kalau kesempatan datang, harus dimanfaatkan.',
            ),
          ],
          gaps: [
            { line: 0, index: 8, options: ['如今', '当年', '以前', '将来'] },
            { line: 0, index: 10, options: ['即将', '曾经', '已经', '始终'] },
            { line: 1, index: 1, options: ['始终', '渐渐', '立刻', '尽快'] },
            { line: 1, index: 11, options: ['把握', '珍惜', '记录', '期待'] },
          ],
        },
      ],
    },
    {
      id: 'hsk5-u1-l6',
      title: { en: 'Listening: at the airport', id: 'Mendengar: di bandara' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: AIRPORT,
          question: {
            prompt: say(
              ['丽娜', '的', '行李', '怎么样', '了', '？'],
              "What about Rina's luggage?",
              'Bagaimana barang bawaan Rina?',
            ),
            options: [
              say(['还', '没有', '打包'], "It isn't packed yet", 'Belum dikemas'),
              say(['已经', '打包', '好', '了'], "It's already packed", 'Sudah dikemas'),
              say(['放', '在', '李明', '家', '了'], "It's at Li Ming's home", 'Ditaruh di rumah Li Ming'),
              say(['太', '多', '了', '带', '不', '走'], "There's too much to take", 'Terlalu banyak untuk dibawa'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: AIRPORT,
          question: {
            prompt: say(
              ['丽娜', '为什么', '有点儿', '紧张', '？'],
              'Why is Rina a bit nervous?',
              'Mengapa Rina agak gugup?',
            ),
            options: [
              say(['她', '怕', '坐', '飞机'], "She's afraid of flying", 'Dia takut naik pesawat'),
              say(
                ['她', '的', '合同', '还', '没有', '签'],
                "Her contract isn't signed",
                'Kontraknya belum ditandatangani',
              ),
              say(['她', '找', '不', '到', '机票'], "She can't find her ticket", 'Dia tidak menemukan tiketnya'),
              say(
                ['这', '是', '她', '第', '一', '份', '正式', '的', '工作'],
                "It's her first proper job",
                'Ini pekerjaan resmi pertamanya',
              ),
            ],
            answer: 3,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: AIRPORT,
          question: {
            prompt: say(
              ['最后', '李明', '对', '丽娜', '说', '了', '什么', '？'],
              'What does Li Ming say to Rina at the end?',
              'Apa yang dikatakan Li Ming kepada Rina di akhir?',
            ),
            options: [
              say(['一路顺风'], 'Have a good trip', 'Selamat jalan'),
              say(['生日', '快乐'], 'Happy birthday', 'Selamat ulang tahun'),
              say(['欢迎', '回来'], 'Welcome back', 'Selamat datang kembali'),
              say(['明天', '见'], 'See you tomorrow', 'Sampai besok'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['丽娜', '在', '北京', '学习', '了', '两', '年', '。'],
              'Rina studied in Beijing for two years.',
              'Rina belajar di Beijing selama dua tahun.',
            ),
            say(
              ['公司', '给', '了', '她', '一', '个', '回', '雅加达', '工作', '的', '机会', '。'],
              'The company offered her a job back in Jakarta.',
              'Perusahaan menawarinya pekerjaan di Jakarta.',
            ),
            say(
              ['她', '犹豫', '了', '很', '久', '，', '最后', '下', '了', '决心', '。'],
              'She hesitated for a long time, then made up her mind.',
              'Dia ragu lama, lalu akhirnya bertekad.',
            ),
            say(
              ['她', '跟', '公司', '签', '了', '合同', '。'],
              'She signed the contract with the company.',
              'Dia menandatangani kontrak dengan perusahaan.',
            ),
            say(
              ['朋友', '们', '到', '机场', '送', '她', '。'],
              'Her friends saw her off at the airport.',
              'Teman-temannya mengantarnya ke bandara.',
            ),
          ],
          hint: { en: 'Put Rina’s story in order.', id: 'Urutkan cerita Rina.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '两', '年', '，', '我', '真', '的', '很', '幸运', '。'],
            "These two years, I've been really lucky.",
            'Dua tahun ini aku benar-benar beruntung.',
          ),
        },
      ],
    },
    {
      id: 'hsk5-u1-l7',
      title: { en: 'Writing: my big choice', id: 'Menulis: pilihan besarku' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['丽娜', '即将', '回', '雅加达', '工作', '。'],
              'Rina is about to go back to Jakarta to work.',
              'Rina akan segera kembali bekerja di Jakarta.',
            ),
            say(
              ['刚', '听', '到', '这个', '消息', '的', '时候', '，', '她', '有点儿', '犹豫', '。'],
              'When she first heard the news, she hesitated a little.',
              'Saat pertama mendengar kabar itu, dia agak ragu.',
            ),
            say(
              ['她', '舍不得', '北京', '的', '朋友', '，', '也', '担心', '自己', '做', '不', '好', '。'],
              "She hated to leave her friends in Beijing and worried she wouldn't do well.",
              'Dia berat hati meninggalkan teman-temannya dan khawatir tidak bisa bekerja dengan baik.',
            ),
            say(
              ['李明', '劝', '她', '要', '有', '勇气', '，', '不要', '怕', '挑战', '。'],
              'Li Ming urged her to be brave and not fear the challenge.',
              'Li Ming membujuknya agar berani dan tidak takut tantangan.',
            ),
            say(
              ['妈妈', '也', '很', '希望', '她', '回', '家', '。'],
              'Her mum also really hoped she would come home.',
              'Ibunya juga sangat berharap dia pulang.',
            ),
            say(
              ['最后', '，', '她', '下', '了', '决心', '。'],
              'In the end, she made up her mind.',
              'Akhirnya, dia bertekad.',
            ),
          ],
          removed: [1, 3],
          extra: [
            say(
              ['北京', '的', '冬天', '比', '雅加达', '冷', '多', '了', '。'],
              "Beijing's winter is much colder than Jakarta's.",
              'Musim dingin Beijing jauh lebih dingin daripada Jakarta.',
            ),
          ],
        },
        { kind: K.Retell, passage: DECISION, keywords: ['犹豫', '挑战', '决心', '合同', '告别'] },
        {
          kind: K.Compose,
          word: '珍惜',
          model: say(
            ['我', '很', '珍惜', '和', '朋友', '在', '一起', '的', '时间', '。'],
            'I treasure my time with friends.',
            'Aku menghargai waktu bersama teman-teman.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write about a big choice you once made: what was it, why did you hesitate, and how do you feel about it now? Write at least 100 characters.',
            id: 'Tulis tentang pilihan besar yang pernah kamu buat: apa pilihannya, mengapa kamu ragu, dan bagaimana perasaanmu sekarang? Tulis minimal 100 karakter.',
          },
          minChars: 100,
          targets: ['犹豫', '决心', '毕竟'],
          checklist: [
            { en: 'I said what the choice was and when.', id: 'Aku menyebutkan pilihannya dan kapan.' },
            { en: 'I explained why I hesitated.', id: 'Aku menjelaskan mengapa aku ragu.' },
            { en: 'I said how I feel about it now (如今…).', id: 'Aku menyebutkan perasaanku sekarang (如今…).' },
            {
              en: 'I used at least one time adverb (曾经, 渐渐, 始终…).',
              id: 'Aku memakai minimal satu kata keterangan waktu (曾经, 渐渐, 始终…).',
            },
          ],
          model: [
            say(
              ['两', '年', '前', '，', '我', '曾经', '面对', '一', '个', '很', '大', '的', '选择', '。'],
              'Two years ago I faced a big choice.',
              'Dua tahun lalu aku pernah menghadapi pilihan besar.',
            ),
            say(
              ['当时', '，', '我', '有', '机会', '去', '北京', '留学', '，', '但是', '我', '很', '犹豫', '。'],
              'I had a chance to study in Beijing, but I hesitated.',
              'Saat itu aku punya kesempatan kuliah di Beijing, tapi aku ragu.',
            ),
            say(
              [
                '我',
                '舍不得',
                '离开',
                '家',
                '，',
                '也',
                '怕',
                '自己',
                '适应',
                '不',
                '了_liao',
                '陌生',
                '的',
                '环境',
                '。',
              ],
              "I hated to leave home and was afraid I couldn't get used to a strange place.",
              'Aku berat hati meninggalkan rumah dan takut tidak bisa beradaptasi di tempat asing.',
            ),
            say(
              [
                '爸爸',
                '妈妈',
                '劝',
                '我',
                '，',
                '毕竟',
                '这样',
                '的',
                '机会',
                '不',
                '多',
                '，',
                '应该',
                '好好',
                '把握',
                '。',
              ],
              'My parents urged me: after all, chances like this are rare and I should seize it.',
              'Orang tuaku membujukku: bagaimanapun kesempatan seperti ini jarang, harus diraih.',
            ),
            say(
              ['最后', '，', '我', '下', '了', '决心', '去', '北京', '。'],
              'In the end I made up my mind to go to Beijing.',
              'Akhirnya aku bertekad pergi ke Beijing.',
            ),
            say(
              ['如今', '，', '我', '觉得', '这个', '决定', '是', '对', '的', '。'],
              'Now I think the decision was right.',
              'Kini aku merasa keputusan itu benar.',
            ),
            say(
              ['我', '不但', '学', '好', '了', '中文', '，', '而且', '成长', '了', '很', '多', '。'],
              'I not only learned Chinese well but also grew up a lot.',
              'Aku tidak hanya belajar bahasa Mandarin dengan baik, tetapi juga jauh lebih dewasa.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk5-u1-l8',
      title: { en: 'Review: a new start', id: 'Ulasan: awal yang baru' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '前途', options: ['前途', '未来', '勇气'] },
        { kind: K.Listen, word: '期待', options: ['期待', '期间', '待遇'] },
        {
          kind: K.Collocate,
          pairs: [
            ['签', '合同'],
            ['把握', '机会'],
            ['珍惜', '友谊'],
            ['接受', '挑战'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['曾经', '已经'],
          note: {
            en: '曾经 means something happened at some time in the past and is usually over now, often with 过. 已经 means something is already done or true by now, often with 了.',
            id: '曾经 berarti sesuatu pernah terjadi di masa lalu dan biasanya sudah selesai, sering dengan 过. 已经 berarti sesuatu sudah selesai atau sudah benar sekarang, sering dengan 了.',
          },
          sentence: say(['我', '已经', '吃', '过_guo', '饭', '了', '。'], "I've already eaten.", 'Aku sudah makan.'),
        },
        {
          kind: K.Compose,
          word: '期待',
          model: say(
            ['我', '很', '期待', '下', '个', '星期', '的', '旅行', '。'],
            "I'm really looking forward to next week's trip.",
            'Aku sangat menantikan perjalanan minggu depan.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '始终', '珍惜', '在', '北京', '的', '生活', '。'],
            'She has always treasured her life in Beijing.',
            'Dia selalu menghargai kehidupannya di Beijing.',
          ),
          distractors: ['渐渐', '签'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '什么', '时候', '去', '新', '公司', '？'],
            'When are you going to the new company?',
            'Kapan kamu ke perusahaan baru?',
          ),
          options: [
            say(
              ['昨天', '，', '我', '去', '过_guo', '很', '多', '次', '。'],
              "Yesterday. I've been many times.",
              'Kemarin. Aku sudah sering ke sana.',
            ),
            say(
              ['下', '个', '月', '，', '我', '已经', '签', '了', '合同', '。'],
              "Next month. I've already signed the contract.",
              'Bulan depan. Aku sudah menandatangani kontrak.',
            ),
            say(
              ['在', '北京', '，', '那儿', '很', '冷', '。'],
              "In Beijing. It's cold there.",
              'Di Beijing. Di sana dingin.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['犹豫', '舍不得', '早已', '果然'] },
        { kind: K.Listen, word: '遗憾', options: ['遗憾', '一路顺风', '亲人'] },
        { kind: K.Match, words: ['即将', '曾经', '始终', '尽快'] },
      ],
    },
  ],
};
