import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** EMAIL is the text "Rina\". */
const EMAIL: Passage = {
  title: { en: "Rina's email to Li Ming", id: 'Email Rina untuk Li Ming' },
  lines: [
    {
      sentence: say(
        ['李明', '，', '你好', '！', '我', '来', '新', '公司', '已经', '两', '个', '星期', '了', '。'],
        "Hi Li Ming! I've been at the new company for two weeks.",
        'Halo Li Ming! Aku sudah dua minggu di perusahaan baru.',
      ),
    },
    {
      sentence: say(
        [
          '我们',
          '部门',
          '的',
          '团队',
          '由',
          '八',
          '个',
          '成员',
          '组成',
          '，',
          '四',
          '个',
          '中国',
          '人',
          '，',
          '四',
          '个',
          '印度尼西亚',
          '人',
          '。',
        ],
        'Our team is made up of eight members: four Chinese and four Indonesians.',
        'Tim kami terdiri dari delapan anggota: empat orang Tiongkok dan empat orang Indonesia.',
      ),
    },
    {
      sentence: say(
        [
          '经理',
          '给',
          '每',
          '个',
          '人',
          '分配',
          '了',
          '具体',
          '的',
          '任务',
          '，',
          '大家',
          '各自',
          '负责',
          '一',
          '部分',
          '工作',
          '。',
        ],
        'The manager gave everyone a specific task, and each of us is in charge of one part.',
        'Manajer membagikan tugas yang jelas kepada setiap orang, dan masing-masing bertanggung jawab atas satu bagian.',
      ),
    },
    {
      sentence: say(
        ['我', '负责', '写', '文章', '，', '以及', '翻译', '中文', '材料', '。'],
        'I write articles and translate Chinese material.',
        'Aku bertugas menulis artikel serta menerjemahkan bahan berbahasa Mandarin.',
      ),
    },
    {
      sentence: say(
        ['每', '个', '星期', '一', '上午', '，', '全体', '成员', '都', '要', '开会', '。'],
        'Every Monday morning the whole team has a meeting.',
        'Setiap Senin pagi semua anggota harus rapat.',
      ),
    },
    {
      sentence: say(
        [
          '开会',
          '的',
          '时候',
          '，',
          '经理',
          '希望',
          '大家',
          '主动',
          '发言',
          '，',
          '说',
          '出',
          '自己',
          '的',
          '想法',
          '。',
        ],
        'At meetings the manager wants everyone to speak up and share their ideas.',
        'Saat rapat, manajer ingin semua orang aktif berbicara dan menyampaikan pendapat.',
      ),
    },
    {
      sentence: say(
        ['刚', '开始', '，', '我', '不', '太', '习惯', '，', '怕', '说', '得', '不', '对', '。'],
        "At first I wasn't used to it and was afraid of saying the wrong thing.",
        'Awalnya aku belum terbiasa dan takut salah bicara.',
      ),
    },
    {
      sentence: say(
        [
          '后来',
          '我',
          '发现',
          '，',
          '同事',
          '们',
          '都',
          '很',
          '善于',
          '沟通',
          '，',
          '从来',
          '不',
          '随便',
          '打断',
          '别人',
          '。',
        ],
        'Then I found my colleagues are all good at communicating and never cut people off.',
        'Lalu aku sadar rekan-rekanku pandai berkomunikasi dan tidak pernah memotong pembicaraan orang.',
      ),
    },
    {
      sentence: say(
        [
          '有',
          '不同',
          '的',
          '意见',
          '，',
          '大家',
          '会',
          '说明',
          '理由',
          '，',
          '然后',
          '一起',
          '确定',
          '最好',
          '的',
          '办法',
          '。',
        ],
        'When opinions differ, people explain their reasons and agree on the best way together.',
        'Kalau ada perbedaan pendapat, mereka menjelaskan alasannya lalu bersama-sama menentukan cara terbaik.',
      ),
    },
    {
      sentence: say(
        [
          '上',
          '个',
          '星期',
          '我们',
          '的',
          '任务',
          '很',
          '急',
          '，',
          '大家',
          '配合',
          '得',
          '非常',
          '好',
          '，',
          '提前',
          '完成',
          '了',
          '。',
        ],
        'Last week we had an urgent task; everyone worked together well and finished early.',
        'Minggu lalu tugas kami mendesak; semua bekerja sama dengan baik dan selesai lebih awal.',
      ),
    },
    {
      sentence: say(
        [
          '我',
          '觉得',
          '，',
          '一',
          '个',
          '高效',
          '的',
          '团队',
          '，',
          '最',
          '重要',
          '的',
          '是',
          '成员',
          '之间',
          '彼此',
          '信任',
          '。',
        ],
        'I think the most important thing in an efficient team is that members trust each other.',
        'Menurutku, hal terpenting dalam tim yang efisien adalah anggota saling percaya.',
      ),
    },
    {
      sentence: say(
        ['现在', '他们', '已经', '是', '我', '的', '好', '伙伴', '了', '。'],
        'Now they are already my good partners.',
        'Sekarang mereka sudah menjadi rekan baikku.',
      ),
    },
    {
      sentence: say(
        ['工作', '虽然', '忙碌', '，', '但是', '我', '很', '开心', '。', '改天', '再', '给', '你', '写', '信', '！'],
        "Work is busy, but I'm happy. I'll write again another day!",
        'Pekerjaan memang sibuk, tapi aku senang. Lain kali aku tulis lagi!',
      ),
    },
  ],
};

/** CALL is the text "A video call about the team". */
const CALL: Passage = {
  title: { en: 'A video call about the team', id: 'Panggilan video tentang tim' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '新', '同事', '们', '好', '相处', '吗', '？'],
        'Rina, are your new colleagues easy to get along with?',
        'Rina, rekan-rekan barumu mudah diajak bergaul?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['都', '很', '好', '相处', '，', '大家', '都', '很', '热心', '。'],
        "They're all easy to get along with and very helpful.",
        'Semuanya mudah bergaul dan sangat suka menolong.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['你们', '部门', '的', '工作', '是', '怎么', '分配', '的', '？'],
        'How is the work divided in your department?',
        'Bagaimana pembagian kerja di departemenmu?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '经理',
          '会',
          '给',
          '每',
          '个',
          '人',
          '派',
          '具体',
          '的',
          '任务',
          '，',
          '比如',
          '我',
          '负责',
          '写',
          '文章',
          '。',
        ],
        'The manager gives everyone specific tasks; for example, I write articles.',
        'Manajer memberi setiap orang tugas yang jelas, misalnya aku menulis artikel.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['开会', '的', '时候', '你', '会', '发言', '吗', '？'],
        'Do you speak up at meetings?',
        'Kamu berbicara saat rapat?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        [
          '会',
          '，',
          '上',
          '次',
          '我',
          '提',
          '了',
          '一',
          '个',
          '想法',
          '，',
          '经理',
          '和',
          '其余',
          '的',
          '同事',
          '都',
          '赞成',
          '。',
        ],
        'Yes. Last time I suggested an idea, and the manager and the others all agreed.',
        'Ya. Terakhir kali aku mengusulkan ide, dan manajer serta rekan lainnya setuju.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['太', '好', '了', '！', '有', '没有', '什么', '不', '习惯', '的', '？'],
        'Great! Is there anything you are not used to?',
        'Bagus! Ada yang belum terbiasa?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['有', '时候', '会议', '时间', '不', '固定', '，', '临时', '通知', '，', '我', '得_dei', '抓紧', '准备', '。'],
        "Sometimes meeting times aren't fixed and we're told at short notice, so I have to hurry to prepare.",
        'Kadang jadwal rapat tidak tetap dan diberitahu mendadak, jadi aku harus cepat bersiap.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['别', '着急', '，', '慢', '慢', '就', '习惯', '了', '。', '改天', '再', '聊', '吧', '！'],
        "Don't worry, you'll get used to it. Let's chat another day!",
        'Jangan khawatir, nanti terbiasa. Lain kali kita ngobrol lagi!',
      ),
    },
  ],
};

/** MEETING is the text "The first meeting". */
const MEETING: Passage = {
  title: { en: 'The first meeting', id: 'Rapat pertama' },
  lines: [
    {
      sentence: say(
        ['星期', '一', '上午', '，', '团队', '的', '全体', '成员', '都', '来', '开会', '了', '。'],
        'On Monday morning the whole team came to the meeting.',
        'Senin pagi semua anggota tim datang rapat.',
      ),
    },
    {
      sentence: say(
        ['经理', '介绍', '了', '新', '的', '任务', '，', '然后', '给', '大家', '分配', '工作', '。'],
        'The manager introduced the new task and then divided up the work.',
        'Manajer memperkenalkan tugas baru lalu membagi pekerjaan.',
      ),
    },
    {
      sentence: say(
        ['丽娜', '有点儿', '紧张', '，', '但是', '她', '还是', '主动', '发言', '了', '。'],
        'Rina was a bit nervous, but she still spoke up.',
        'Rina agak gugup, tapi dia tetap aktif berbicara.',
      ),
    },
    {
      sentence: say(
        [
          '她',
          '把',
          '自己',
          '的',
          '理由',
          '说',
          '得',
          '很',
          '清楚',
          '，',
          '大家',
          '都',
          '赞成',
          '她',
          '的',
          '想法',
          '。',
        ],
        'She explained her reasons clearly, and everyone agreed with her idea.',
        'Dia menjelaskan alasannya dengan jelas, dan semua setuju dengan idenya.',
      ),
    },
    {
      sentence: say(
        ['会', '后', '，', '同事', '们', '说', '她', '是', '一', '个', '很', '好', '的', '伙伴', '。'],
        'After the meeting, her colleagues said she was a great partner.',
        'Setelah rapat, rekan-rekannya bilang dia rekan kerja yang baik.',
      ),
    },
  ],
};

/**
 * HSK5_UNIT3 is Rina's first weeks in her team at the Jakarta office: who is in
 * the team, how work is shared out and how meetings run. The main text is her
 * email to Li Ming; it uses 2025 levels 1–4, HSK 5 units 1–2 and this unit's
 * level-5 words only.
 * Grammar: 〔五级 369〕 由……组成 and 〔五级 357〕 以及、同. All text is original.
 */
export const HSK5_UNIT3: Unit = {
  id: 'hsk5-u3',
  level: 5,
  title: { en: 'A new team', id: 'Tim baru' },
  scene: {
    en: 'Rina joins her team at the Jakarta office and learns how they work together',
    id: 'Rina bergabung dengan timnya di kantor Jakarta dan belajar cara mereka bekerja sama',
  },
  goal: {
    en: 'I can talk about my team, speak up in meetings and describe how we work together.',
    id: 'Saya bisa membicarakan tim saya, menyampaikan pendapat dalam rapat, dan menjelaskan cara kami bekerja sama.',
  },
  emblem: '团队',
  lessons: [
    {
      id: 'hsk5-u3-l1',
      title: { en: 'Who is on the team', id: 'Siapa saja anggota tim' },
      teaches: ['团队', '团', '成员', '组成', '全体', '其余', '各自', '伙伴', '伙', '整体', '内部', '外部'],
      exercises: [
        {
          kind: K.NewWord,
          word: '团队',
          example: say(
            ['丽娜', '很', '喜欢', '她', '的', '新', '团队', '。'],
            'Rina really likes her new team.',
            'Rina sangat menyukai tim barunya.',
          ),
          collocations: [say(['我们', '的', '团队'], 'our team', 'tim kami')],
        },
        {
          kind: K.NewWord,
          word: '团',
          example: say(
            ['他们', '是', '一', '个', '旅行', '团', '。'],
            'They are a tour group.',
            'Mereka satu rombongan wisata.',
          ),
        },
        {
          kind: K.NewWord,
          word: '成员',
          example: say(
            ['团队', '里', '每', '个', '成员', '都', '很', '认真', '。'],
            'Every member of the team is conscientious.',
            'Setiap anggota tim sangat serius.',
          ),
        },
        { kind: K.ChooseMeaning, word: '成员', options: ['同事', '经理', '成员'] },
        {
          kind: K.NewWord,
          word: '组成',
          example: say(
            ['八', '个', '人', '组成', '了', '一', '个', '团队', '。'],
            'Eight people formed a team.',
            'Delapan orang membentuk satu tim.',
          ),
        },
        {
          kind: K.NewWord,
          word: '全体',
          example: say(
            ['全体', '同事', '都', '来', '参加', '会议', '了', '。'],
            'All the colleagues came to the meeting.',
            'Seluruh rekan kerja datang ke rapat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '其余',
          example: say(
            ['两', '个', '人', '去', '机场', '，', '其余', '的', '人', '留', '在', '公司', '。'],
            'Two people go to the airport, and the rest stay in the office.',
            'Dua orang ke bandara, sisanya tetap di kantor.',
          ),
        },
        { kind: K.Listen, word: '其余', options: ['其实', '其余', '其他'] },
        {
          kind: K.NewWord,
          word: '各自',
          example: say(
            ['下班', '以后', '，', '大家', '各自', '回', '家', '。'],
            'After work everyone goes home on their own.',
            'Setelah kerja, semua pulang masing-masing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '伙伴',
          example: say(
            ['同事', '们', '都', '是', '她', '的', '好', '伙伴', '。'],
            'Her colleagues are all good partners to her.',
            'Rekan-rekannya semua rekan yang baik baginya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '伙',
          example: say(
            ['那', '一', '伙', '年轻', '人', '是', '新', '来', '的', '。'],
            'That group of young people are new.',
            'Kelompok anak muda itu orang baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '整体',
          example: say(
            ['这', '篇', '文章', '整体', '写', '得', '不错', '。'],
            'As a whole this article is well written.',
            'Secara keseluruhan artikel ini ditulis dengan baik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '内部',
          example: say(
            ['这', '是', '公司', '内部', '的', '会议', '。'],
            'This is an internal company meeting.',
            'Ini rapat internal perusahaan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '外部',
          example: say(
            ['我们', '也', '要', '听', '听', '外部', '的', '意见', '。'],
            'We should also listen to outside opinions.',
            'Kita juga perlu mendengar pendapat dari luar.',
          ),
        },
        { kind: K.ChooseMeaning, word: '内部', options: ['内部', '外部', '整体'] },
        { kind: K.Listen, word: '伙伴', options: ['护照', '伙伴', '火车'] },
        {
          kind: K.Collocate,
          pairs: [
            ['组成', '团队'],
            ['全体', '成员'],
            ['公司', '内部'],
            ['外部', '意见'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '的', '团队', '由', '八', '个', '成员', '组成', '。'],
            'Our team is made up of eight members.',
            'Tim kami terdiri dari delapan anggota.',
          ),
          distractors: ['全体', '各自'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['其余', '的', '同事', '明天', '再', '来', '。'],
            'The other colleagues will come tomorrow.',
            'Rekan-rekan lainnya besok baru datang.',
          ),
          distractors: ['伙伴', '内部'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你们', '团队', '有', '几', '个', '人', '？'],
            'How many people are on your team?',
            'Timmu berapa orang?',
          ),
          options: [
            say(['我们', '团队', '在', '北京', '。'], 'Our team is in Beijing.', 'Tim kami di Beijing.'),
            say(
              ['八', '个', '，', '四', '个', '中国', '人', '，', '四', '个', '印度尼西亚', '人', '。'],
              'Eight: four Chinese and four Indonesians.',
              'Delapan, empat orang Tiongkok dan empat orang Indonesia.',
            ),
            say(
              ['八', '点', '，', '我们', '在', '公司', '见面', '。'],
              "Eight o'clock, we meet at the office.",
              'Jam delapan, kita bertemu di kantor.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['团', '伙', '整体', '各自'] },
      ],
    },
    {
      id: 'hsk5-u3-l2',
      title: { en: 'Speaking up in meetings', id: 'Berbicara dalam rapat' },
      teaches: ['发言', '话题', '打断', '赞成', '理由', '具体', '明确', '确定', '抱怨', '哦', '同一', '上下'],
      exercises: [
        {
          kind: K.NewWord,
          word: '发言',
          example: say(
            ['开会', '的', '时候', '，', '她', '第', '一', '个', '发言', '。'],
            'At the meeting she spoke first.',
            'Saat rapat, dia yang pertama berbicara.',
          ),
        },
        {
          kind: K.NewWord,
          word: '话题',
          example: say(
            ['今天', '会议', '的话', '题', '是', '新年', '活动', '。'],
            "Today's meeting topic is the New Year event.",
            'Topik rapat hari ini acara tahun baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '打断',
          example: say(
            ['别人', '说话', '的', '时候', '，', '不要', '打断', '。'],
            "Don't interrupt when someone else is talking.",
            'Jangan memotong saat orang lain berbicara.',
          ),
        },
        { kind: K.ChooseMeaning, word: '打断', options: ['打断', '打扫', '打扰'] },
        {
          kind: K.NewWord,
          word: '赞成',
          example: say(
            ['大家', '都', '赞成', '这个', '办法', '。'],
            'Everyone agrees with this approach.',
            'Semua setuju dengan cara ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '理由',
          example: say(
            ['你', '不', '同意', '的', '理由', '是', '什么', '？'],
            'What is your reason for disagreeing?',
            'Apa alasanmu tidak setuju?',
          ),
        },
        {
          kind: K.NewWord,
          word: '具体',
          example: say(
            ['请', '你', '说', '得', '具体', '一点儿', '。'],
            'Please be a bit more specific.',
            'Tolong jelaskan lebih spesifik.',
          ),
        },
        { kind: K.Listen, word: '理由', options: ['历史', '理由', '旅游'] },
        {
          kind: K.NewWord,
          word: '明确',
          example: say(
            ['经理', '的', '要求', '非常', '明确', '。'],
            "The manager's requirements are very clear.",
            'Permintaan manajer sangat jelas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '确定',
          example: say(
            ['会议', '时间', '还', '没有', '确定', '。'],
            "The meeting time hasn't been decided yet.",
            'Waktu rapat belum ditetapkan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '抱怨',
          example: say(
            ['他', '总是', '抱怨', '工作', '太', '多', '。'],
            'He always complains about having too much work.',
            'Dia selalu mengeluh pekerjaannya terlalu banyak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '哦',
          example: say(['哦', '，', '原来', '是', '这样', '。'], 'Oh, so that is how it is.', 'Oh, ternyata begitu.'),
        },
        {
          kind: K.NewWord,
          word: '同一',
          example: say(
            ['我们', '在', '同一', '个', '部门', '工作', '。'],
            'We work in the same department.',
            'Kami bekerja di departemen yang sama.',
          ),
        },
        {
          kind: K.NewWord,
          word: '上下',
          example: say(
            ['公司', '上下', '都', '很', '忙', '。'],
            'Everyone in the company, top to bottom, is busy.',
            'Seluruh perusahaan, dari atas sampai bawah, sibuk.',
          ),
        },
        { kind: K.ChooseMeaning, word: '赞成', options: ['抱怨', '确定', '赞成'] },
        { kind: K.Listen, word: '确定', options: ['决定', '一定', '确定'] },
        {
          kind: K.Contrast,
          words: ['明确', '清楚'],
          note: {
            en: '清楚 is everyday "clear, easy to see or hear" (写得很清楚). 明确 is "clear and definite", for goals, requirements or attitudes (目标明确), and can be a verb: 明确任务 "make the task clear".',
            id: '清楚 berarti "jelas, mudah dilihat atau didengar" (写得很清楚). 明确 berarti "jelas dan tegas", untuk tujuan, permintaan atau sikap (目标明确), dan bisa menjadi kata kerja: 明确任务 "memperjelas tugas".',
          },
          sentence: say(
            ['这', '次', '会议', '的', '目标', '很', '明确', '。'],
            'The goal of this meeting is very clear.',
            'Tujuan rapat ini sangat jelas.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '你', '说', '一下', '具体', '的', '理由', '。'],
            'Please give your specific reasons.',
            'Tolong sebutkan alasan yang spesifik.',
          ),
          distractors: ['打断', '赞成'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['大家', '都', '赞成', '她', '的', '想法', '。'],
            'Everyone agrees with her idea.',
            'Semua setuju dengan idenya.',
          ),
          distractors: ['抱怨', '话题'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '赞成', '这个', '办法', '吗', '？'],
            'Do you agree with this approach?',
            'Kamu setuju dengan cara ini?',
          ),
          options: [
            say(
              ['赞成', '，', '我', '的', '理由', '很', '简单', '。'],
              'Yes, and my reason is simple.',
              'Setuju, alasanku sederhana.',
            ),
            say(
              ['赞成', '，', '我', '昨天', '去', '了', '超市', '。'],
              'Yes, I went to the supermarket yesterday.',
              'Setuju, kemarin aku ke supermarket.',
            ),
            say(
              ['不', '，', '我', '不', '认识', '这个', '字', '。'],
              "No, I don't know this character.",
              'Tidak, aku tidak tahu huruf ini.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['发言', '话题', '哦', '同一'] },
      ],
    },
    {
      id: 'hsk5-u3-l3',
      title: { en: 'Working well together', id: 'Bekerja sama dengan baik' },
      teaches: ['沟通', '配合', '分配', '主动', '善于', '相处', '人际', '信任', '高效', '替', '转告', '递'],
      exercises: [
        {
          kind: K.NewWord,
          word: '沟通',
          example: say(
            ['同事', '之间', '要', '多', '沟通', '。'],
            'Colleagues should communicate more.',
            'Rekan kerja harus sering berkomunikasi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '配合',
          example: say(
            ['大家', '配合', '得', '很', '好', '。'],
            'Everyone worked together well.',
            'Semua bekerja sama dengan baik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '分配',
          example: say(
            ['经理', '给', '每', '个', '人', '分配', '了', '任务', '。'],
            'The manager gave everyone a task.',
            'Manajer membagikan tugas kepada setiap orang.',
          ),
          collocations: [say(['分配', '任务'], 'assign tasks', 'membagikan tugas')],
        },
        { kind: K.ChooseMeaning, word: '分配', options: ['分配', '配合', '沟通'] },
        {
          kind: K.NewWord,
          word: '主动',
          example: say(
            ['她', '总是', '主动', '帮助', '新', '同事', '。'],
            'She always takes the initiative to help new colleagues.',
            'Dia selalu berinisiatif membantu rekan baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '善于',
          example: say(
            ['他', '很', '善于', '跟', '别人', '沟通', '。'],
            'He is very good at communicating with others.',
            'Dia pandai berkomunikasi dengan orang lain.',
          ),
        },
        {
          kind: K.NewWord,
          word: '相处',
          example: say(
            ['她', '跟', '同事', '们', '相处', '得', '很', '好', '。'],
            'She gets along well with her colleagues.',
            'Dia bergaul dengan baik dengan rekan-rekannya.',
          ),
        },
        { kind: K.Listen, word: '相处', options: ['相处', '相信', '香蕉'] },
        {
          kind: K.NewWord,
          word: '人际',
          example: say(
            ['在', '公司', '里', '，', '人际', '关系', '很', '重要', '。'],
            'Relationships at work are important.',
            'Di kantor, hubungan antarpribadi itu penting.',
          ),
          collocations: [say(['人际', '关系'], 'relationships between people', 'hubungan antarpribadi')],
        },
        {
          kind: K.NewWord,
          word: '信任',
          example: say(
            ['团队', '成员', '要', '彼此', '信任', '。'],
            'Team members must trust each other.',
            'Anggota tim harus saling percaya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '高效',
          example: say(
            ['这', '是', '一', '个', '高效', '的', '团队', '。'],
            'This is an efficient team.',
            'Ini tim yang efisien.',
          ),
        },
        { kind: K.ChooseMeaning, word: '信任', options: ['高效', '信任', '主动'] },
        {
          kind: K.NewWord,
          word: '替',
          example: say(
            ['你', '忙', '的话', '，', '我', '替', '你', '去', '开会', '。'],
            "If you're busy, I'll go to the meeting for you.",
            'Kalau kamu sibuk, aku menggantikanmu rapat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '转告',
          example: say(
            ['请', '你', '转告', '经理', '，', '我', '明天', '不', '能', '来', '。'],
            "Please tell the manager I can't come tomorrow.",
            'Tolong sampaikan ke manajer bahwa besok aku tidak bisa datang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '递',
          example: say(
            ['请', '把', '那', '本', '书', '递', '给', '我', '。'],
            'Please hand me that book.',
            'Tolong berikan buku itu kepadaku.',
          ),
        },
        { kind: K.Listen, word: '转告', options: ['专业', '转告', '准备'] },
        {
          kind: K.Collocate,
          pairs: [
            ['分配', '任务'],
            ['彼此', '信任'],
            ['人际', '关系'],
            ['主动', '发言'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '善于', '跟', '不同', '的', '人', '相处', '。'],
            'She is good at getting along with different people.',
            'Dia pandai bergaul dengan berbagai orang.',
          ),
          distractors: ['配合', '替'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['请', '你', '替', '我', '转告', '经理', '。'],
            'Please pass this on to the manager for me.',
            'Tolong sampaikan ke manajer untukku.',
          ),
          distractors: ['递', '沟通'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '跟', '新', '同事', '相处', '得', '怎么样', '？'],
            'How are you getting on with your new colleagues?',
            'Bagaimana pergaulanmu dengan rekan baru?',
          ),
          options: [
            say(
              ['很', '好', '，', '我', '住', '在', '三', '楼', '。'],
              'Fine, I live on the third floor.',
              'Baik, aku tinggal di lantai tiga.',
            ),
            say(['我', '还', '没有', '吃', '早饭', '。'], "I haven't had breakfast yet.", 'Aku belum sarapan.'),
            say(
              ['很', '好', '，', '我们', '配合', '得', '不错', '。'],
              'Fine, we work well together.',
              'Baik, kerja sama kami lumayan.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['沟通', '善于', '高效', '递'] },
      ],
    },
    {
      id: 'hsk5-u3-l4',
      title: { en: 'A busy schedule', id: 'Jadwal yang padat' },
      teaches: ['改天', '固定', '临时', '忙碌', '抓紧', '派', '齐', '合', '同', '以及'],
      exercises: [
        {
          kind: K.NewWord,
          word: '改天',
          example: say(
            ['今天', '太', '忙', '了', '，', '我们', '改天', '再', '聊', '吧', '。'],
            "Today is too busy; let's chat another day.",
            'Hari ini terlalu sibuk, kita ngobrol lain hari saja.',
          ),
        },
        {
          kind: K.NewWord,
          word: '固定',
          example: say(
            ['我们', '每', '个', '星期', '开会', '的', '时间', '是', '固定', '的', '。'],
            'Our weekly meeting time is fixed.',
            'Waktu rapat mingguan kami tetap.',
          ),
        },
        {
          kind: K.NewWord,
          word: '临时',
          example: say(
            ['会议', '临时', '改', '到', '了', '下午', '。'],
            'The meeting was moved to the afternoon at short notice.',
            'Rapat mendadak dipindah ke sore.',
          ),
        },
        { kind: K.ChooseMeaning, word: '临时', options: ['临时', '固定', '马上'] },
        {
          kind: K.NewWord,
          word: '忙碌',
          example: say(
            ['忙碌', '了', '一', '天', '，', '她', '觉得', '很', '累', '。'],
            'After a busy day she felt tired.',
            'Setelah sehari sibuk, dia merasa lelah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '抓紧',
          example: say(
            ['时间', '不', '多', '了', '，', '我们', '要', '抓紧', '。'],
            "There isn't much time; we have to hurry.",
            'Waktunya tidak banyak, kita harus bergegas.',
          ),
          collocations: [say(['抓紧', '时间'], 'make the most of the time', 'memanfaatkan waktu')],
        },
        {
          kind: K.NewWord,
          word: '派',
          example: say(
            ['公司', '派', '她', '去', '雅加达', '工作', '。'],
            'The company sent her to work in Jakarta.',
            'Perusahaan menugaskannya bekerja di Jakarta.',
          ),
        },
        { kind: K.Listen, word: '派', options: ['怕', '牌', '派'] },
        {
          kind: K.NewWord,
          word: '齐',
          example: say(
            ['人', '都', '到', '齐', '了', '，', '我们', '开始', '吧', '。'],
            "Everyone's here; let's begin.",
            'Semua sudah hadir, mari kita mulai.',
          ),
        },
        {
          kind: K.NewWord,
          word: '合',
          example: say(
            ['她', '把', '书', '合', '上', '，', '开始', '发言', '。'],
            'She closed the book and began to speak.',
            'Dia menutup bukunya dan mulai berbicara.',
          ),
        },
        {
          kind: K.NewWord,
          word: '同',
          example: say(
            ['我', '同', '新', '同事', '一起', '去', '吃', '午饭', '。'],
            'I went to lunch with the new colleague.',
            'Aku makan siang bersama rekan baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '以及',
          example: say(
            ['会议', '介绍', '了', '任务', '以及', '时间', '。'],
            'The meeting covered the task as well as the timing.',
            'Rapat menjelaskan tugas serta waktunya.',
          ),
        },
        { kind: K.Listen, word: '以及', options: ['意见', '以及', '已经'] },
        {
          kind: K.Contrast,
          words: ['以及', '和'],
          note: {
            en: '和 joins words in everyday speech. 以及 is more formal, often joins the last item of a list, and can join longer phrases: 任务、时间以及要求.',
            id: '和 menggabungkan kata dalam bahasa sehari-hari. 以及 lebih formal, sering menghubungkan butir terakhir daftar, dan bisa menghubungkan frasa yang lebih panjang: 任务、时间以及要求.',
          },
          sentence: say(
            ['请', '准备', '好', '材料', '以及', '会议', '的话', '题', '。'],
            'Please prepare the materials as well as the meeting topics.',
            'Tolong siapkan bahan serta topik rapat.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['人', '到', '齐', '了', '，', '会议', '马上', '开始', '。'],
            "Everyone's here; the meeting starts now.",
            'Semua sudah hadir, rapat segera dimulai.',
          ),
          distractors: ['合', '临时'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '要', '抓紧', '时间', '完成', '任务', '。'],
            'We must make the most of our time to finish the task.',
            'Kita harus memanfaatkan waktu untuk menyelesaikan tugas.',
          ),
          distractors: ['固定', '派'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['今天', '晚上', '一起', '吃', '饭', '吧', '？'],
            'Shall we have dinner together tonight?',
            'Malam ini makan bersama yuk?',
          ),
          options: [
            say(
              ['饭店', '在', '公司', '旁边', '。'],
              'The restaurant is beside the office.',
              'Restorannya di samping kantor.',
            ),
            say(
              ['今天', '太', '忙碌', '了', '，', '改天', '吧', '。'],
              "Today's too busy; another day.",
              'Hari ini terlalu sibuk, lain hari saja.',
            ),
            say(['今天', '是', '星期', '三', '。'], "Today's Wednesday.", 'Hari ini Rabu.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['改天', '忙碌', '派', '同'] },
      ],
    },
    {
      id: 'hsk5-u3-l5',
      title: { en: 'Reading: an email about the team', id: 'Membaca: email tentang tim' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: EMAIL },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔五级 369〕 由……组成: be made up of', id: '〔五级 369〕 由……组成: terdiri dari' },
            pattern: '整体 + 由 + 部分 + 组成',
            rule: {
              en: '由……组成 says what parts or members make up a whole. The whole comes first, the parts go between 由 and 组成.',
              id: '由……组成 menyatakan bagian atau anggota yang membentuk suatu keseluruhan. Keseluruhan disebut dulu, bagiannya diletakkan di antara 由 dan 组成.',
            },
            examples: [
              say(
                ['我们', '部门', '的', '团队', '由', '八', '个', '成员', '组成', '。'],
                'Our team is made up of eight members.',
                'Tim departemen kami terdiri dari delapan anggota.',
              ),
              say(
                ['这', '次', '考试', '由', '听力', '和', '阅读', '两', '部分', '组成', '。'],
                'This exam is made up of two parts, listening and reading.',
                'Ujian ini terdiri dari dua bagian, mendengar dan membaca.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔五级 357〕 以及, 同: and, with', id: '〔五级 357〕 以及, 同: serta, dengan' },
            pattern: 'A、B 以及 C；A 同 B + 一起 + 动词',
            rule: {
              en: '以及 means "and, as well as" and is used in formal speech and writing, often before the last item. 同 works like 跟 "with": 我同她一起去. It sounds more formal.',
              id: '以及 berarti "serta, dan juga", dipakai dalam bahasa resmi, sering sebelum butir terakhir. 同 berfungsi seperti 跟 "dengan": 我同她一起去. Terdengar lebih formal.',
            },
            examples: [
              say(
                ['我', '负责', '写', '文章', '，', '以及', '翻译', '中文', '材料', '。'],
                'I write articles and translate Chinese material.',
                'Aku bertugas menulis artikel serta menerjemahkan bahan berbahasa Mandarin.',
              ),
              say(
                ['你', '同', '新', '同事', '一起', '去', '吧', '。'],
                'Go together with the new colleague.',
                'Pergilah bersama rekan baru.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: EMAIL,
          question: {
            prompt: say(
              ['丽娜', '的', '团队', '有', '多少', '成员', '？'],
              "How many members are in Rina's team?",
              'Berapa anggota tim Rina?',
            ),
            options: [
              say(['两', '个'], 'Two', 'Dua'),
              say(['八', '个'], 'Eight', 'Delapan'),
              say(['四', '个'], 'Four', 'Empat'),
              say(['十', '个'], 'Ten', 'Sepuluh'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: EMAIL,
          question: {
            prompt: say(
              ['经理', '希望', '大家', '开会', '的', '时候', '怎么样', '？'],
              'What does the manager want people to do at meetings?',
              'Apa yang diinginkan manajer saat rapat?',
            ),
            options: [
              say(['主动', '发言'], 'Speak up', 'Aktif berbicara'),
              say(['不要', '发言'], 'Not speak', 'Tidak berbicara'),
              say(['多', '抱怨'], 'Complain more', 'Lebih banyak mengeluh'),
              say(['早', '一点儿', '下班'], 'Leave work earlier', 'Pulang kerja lebih awal'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: EMAIL,
          question: {
            prompt: say(
              ['有', '不同', '意见', '的', '时候', '，', '同事', '们', '会', '怎么', '做', '？'],
              'What do colleagues do when they disagree?',
              'Apa yang dilakukan rekan kerja saat berbeda pendapat?',
            ),
            options: [
              say(['去', '找', '经理', '抱怨'], 'Complain to the manager', 'Mengeluh ke manajer'),
              say(['改天', '再说'], 'Leave it for another day', 'Dibicarakan lain hari'),
              say(
                ['说明', '理由', '，', '一起', '确定', '办法'],
                'Explain their reasons and agree on a way together',
                'Menjelaskan alasan dan bersama menentukan cara',
              ),
              say(['打断', '别人'], 'Interrupt others', 'Memotong orang lain'),
            ],
            answer: 2,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: EMAIL,
          question: {
            prompt: say(
              ['丽娜', '觉得', '高效', '的', '团队', '最', '重要', '的', '是', '什么', '？'],
              'What does Rina think matters most in an efficient team?',
              'Menurut Rina, apa yang paling penting dalam tim yang efisien?',
            ),
            options: [
              say(['成员', '都', '是', '中国', '人'], 'All members are Chinese', 'Semua anggota orang Tiongkok'),
              say(['成员', '彼此', '信任'], 'Members trust each other', 'Anggota saling percaya'),
              say(['工作', '时间', '固定'], 'Fixed working hours', 'Jam kerja tetap'),
              say(['经理', '很', '严格'], 'A strict manager', 'Manajer yang tegas'),
            ],
            answer: 1,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              [
                '我们',
                '的',
                '团队',
                '由',
                '八',
                '个',
                '成员',
                '组成',
                '，',
                '经理',
                '给',
                '每',
                '个',
                '人',
                '分配',
                '了',
                '任务',
                '。',
              ],
              'Our team is made up of eight members, and the manager gave everyone a task.',
              'Tim kami terdiri dari delapan anggota, dan manajer membagikan tugas kepada setiap orang.',
            ),
            say(
              ['大家', '善于', '沟通', '，', '配合', '得', '非常', '好', '。'],
              'Everyone is good at communicating and works together very well.',
              'Semua pandai berkomunikasi dan bekerja sama dengan sangat baik.',
            ),
          ],
          gaps: [
            { line: 0, index: 7, options: ['确定', '配合', '组成', '合'] },
            { line: 0, index: 14, options: ['派', '替', '递', '分配'] },
            { line: 1, index: 1, options: ['固定', '善于', '主动', '明确'] },
            { line: 1, index: 4, options: ['打断', '抱怨', '转告', '配合'] },
          ],
        },
      ],
    },
    {
      id: 'hsk5-u3-l6',
      title: { en: 'Listening: how is the new team?', id: 'Mendengar: bagaimana tim barunya?' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: CALL,
          question: {
            prompt: say(
              ['丽娜', '觉得', '新', '同事', '怎么样', '？'],
              'What does Rina think of her new colleagues?',
              'Apa pendapat Rina tentang rekan barunya?',
            ),
            options: [
              say(['还', '不', '认识'], "She doesn't know them yet", 'Belum kenal'),
              say(['很', '好', '相处'], 'Easy to get along with', 'Mudah bergaul'),
              say(['不', '太', '热心'], 'Not very helpful', 'Kurang suka menolong'),
              say(['经常', '抱怨'], 'They often complain', 'Sering mengeluh'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: CALL,
          question: {
            prompt: say(
              ['丽娜', '上', '次', '开会', '提', '了', '想法', '以后', '，', '怎么样', '了', '？'],
              'What happened after Rina suggested her idea last time?',
              'Apa yang terjadi setelah Rina mengusulkan idenya terakhir kali?',
            ),
            options: [
              say(['会议', '临时', '结束', '了'], 'The meeting suddenly ended', 'Rapat mendadak selesai'),
              say(['大家', '都', '赞成'], 'Everyone agreed', 'Semua setuju'),
              say(['经理', '不', '同意'], "The manager didn't agree", 'Manajer tidak setuju'),
              say(['同事', '打断', '了', '她'], 'A colleague interrupted her', 'Seorang rekan memotongnya'),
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
              ['丽娜', '有', '什么', '不', '习惯', '的', '？'],
              'What is Rina not used to?',
              'Apa yang belum biasa bagi Rina?',
            ),
            options: [
              say(['任务', '不', '具体'], 'Tasks are not specific', 'Tugas tidak spesifik'),
              say(['公司', '太', '远'], 'The office is too far', 'Kantornya terlalu jauh'),
              say(['会议', '时间', '不', '固定'], 'Meeting times are not fixed', 'Waktu rapat tidak tetap'),
              say(['同事', '说话', '太', '快'], 'Colleagues speak too fast', 'Rekan bicara terlalu cepat'),
            ],
            answer: 2,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['星期', '一', '上午', '，', '全体', '成员', '都', '来', '了', '。'],
              'On Monday morning all the members came.',
              'Senin pagi semua anggota datang.',
            ),
            say(
              ['经理', '介绍', '了', '新', '的', '任务', '。'],
              'The manager introduced the new task.',
              'Manajer memperkenalkan tugas baru.',
            ),
            say(
              ['经理', '给', '大家', '分配', '了', '工作', '。'],
              'The manager divided up the work.',
              'Manajer membagi pekerjaan.',
            ),
            say(
              ['丽娜', '主动', '发言', '，', '说', '了', '自己', '的', '想法', '。'],
              'Rina spoke up and shared her idea.',
              'Rina aktif berbicara dan menyampaikan idenya.',
            ),
            say(
              ['大家', '都', '赞成', '她', '的', '想法', '。'],
              'Everyone agreed with her idea.',
              'Semua setuju dengan idenya.',
            ),
          ],
          hint: { en: "Put Rina's first meeting in order.", id: 'Urutkan rapat pertama Rina.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['经理', '会', '给', '每', '个', '人', '派', '具体', '的', '任务', '。'],
            'The manager gives everyone specific tasks.',
            'Manajer memberi setiap orang tugas yang jelas.',
          ),
        },
      ],
    },
    {
      id: 'hsk5-u3-l7',
      title: { en: 'Writing: a good team', id: 'Menulis: tim yang baik' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['我们', '的', '团队', '有', '八', '个', '成员', '。'],
              'Our team has eight members.',
              'Tim kami punya delapan anggota.',
            ),
            say(
              ['每', '个', '星期', '一', '，', '全体', '成员', '都', '要', '开会', '。'],
              'Every Monday the whole team has a meeting.',
              'Setiap Senin semua anggota harus rapat.',
            ),
            say(
              ['开会', '的', '时候', '，', '经理', '给', '大家', '分配', '任务', '。'],
              'At the meeting, the manager hands out tasks.',
              'Saat rapat, manajer membagikan tugas.',
            ),
            say(
              ['有', '不同', '的', '意见', '，', '大家', '会', '说明', '理由', '。'],
              'When opinions differ, people explain their reasons.',
              'Kalau berbeda pendapat, semua menjelaskan alasannya.',
            ),
            say(
              ['最后', '，', '我们', '一起', '确定', '最好', '的', '办法', '。'],
              'Finally we agree on the best way together.',
              'Akhirnya kami bersama menentukan cara terbaik.',
            ),
            say(
              ['所以', '我们', '的', '工作', '非常', '高效', '。'],
              'So our work is very efficient.',
              'Karena itu pekerjaan kami sangat efisien.',
            ),
          ],
          removed: [2, 4],
          extra: [
            say(
              ['雅加达', '今天', '下', '了', '很', '大', '的', '雨', '。'],
              'It rained heavily in Jakarta today.',
              'Hari ini di Jakarta hujan sangat deras.',
            ),
          ],
        },
        { kind: K.Retell, passage: MEETING, keywords: ['全体', '分配', '主动', '理由', '赞成'] },
        {
          kind: K.Compose,
          word: '善于',
          model: say(
            ['我', '的', '朋友', '很', '善于', '跟', '别人', '沟通', '。'],
            'My friend is very good at communicating with people.',
            'Temanku sangat pandai berkomunikasi dengan orang lain.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write about a team you have been in (at school, at work or in a club): who was in it, how you worked together, and what makes a good team. Write at least 100 characters.',
            id: 'Tulis tentang tim yang pernah kamu ikuti (di sekolah, kantor, atau klub): siapa anggotanya, bagaimana kalian bekerja sama, dan apa yang membuat tim baik. Tulis minimal 100 karakter.',
          },
          minChars: 100,
          targets: ['团队', '配合', '信任'],
          checklist: [
            { en: 'I said who was in the team (由……组成).', id: 'Aku menyebutkan anggota tim (由……组成).' },
            { en: 'I described how we shared out the work.', id: 'Aku menjelaskan cara kami membagi pekerjaan.' },
            { en: 'I gave one example of working together.', id: 'Aku memberi satu contoh kerja sama.' },
            {
              en: 'I said what I think makes a good team.',
              id: 'Aku menyebutkan apa yang membuat tim baik menurutku.',
            },
          ],
          model: [
            say(
              [
                '上',
                '大学',
                '的',
                '时候',
                '，',
                '我',
                '参加',
                '过_guo',
                '一',
                '个',
                '中文',
                '比赛',
                '的',
                '团队',
                '。',
              ],
              'At university I was on a team for a Chinese competition.',
              'Waktu kuliah, aku pernah ikut tim lomba bahasa Mandarin.',
            ),
            say(
              [
                '我们',
                '的',
                '团队',
                '由',
                '五',
                '个',
                '同学',
                '组成',
                '，',
                '每',
                '个',
                '人',
                '各自',
                '负责',
                '一',
                '部分',
                '。',
              ],
              'Our team was made up of five classmates, each in charge of one part.',
              'Tim kami terdiri dari lima teman kuliah, masing-masing bertanggung jawab atas satu bagian.',
            ),
            say(
              [
                '有的',
                '人',
                '写',
                '文章',
                '，',
                '有的',
                '人',
                '准备',
                '节目',
                '，',
                '我',
                '负责',
                '跟',
                '老师',
                '沟通',
                '。',
              ],
              'Some wrote, some prepared the show, and I communicated with the teacher.',
              'Ada yang menulis, ada yang menyiapkan acara, dan aku berkomunikasi dengan guru.',
            ),
            say(
              [
                '比赛',
                '以前',
                '，',
                '有',
                '一',
                '个',
                '同学',
                '临时',
                '生病',
                '了',
                '，',
                '其余',
                '的',
                '人',
                '主动',
                '替',
                '他',
                '完成',
                '了',
                '任务',
                '。',
              ],
              'Before the contest one classmate suddenly fell ill, and the rest finished his part for him.',
              'Sebelum lomba, seorang teman mendadak sakit, dan yang lain berinisiatif menyelesaikan tugasnya.',
            ),
            say(
              ['大家', '配合', '得', '非常', '好', '，', '最后', '得_get', '了', '第', '二', '名', '。'],
              'We worked together very well and came second.',
              'Kami bekerja sama dengan sangat baik dan akhirnya meraih juara kedua.',
            ),
            say(
              [
                '我',
                '觉得',
                '，',
                '一',
                '个',
                '好',
                '的',
                '团队',
                '，',
                '成员',
                '之间',
                '一定',
                '要',
                '彼此',
                '信任',
                '，',
                '也',
                '要',
                '多',
                '沟通',
                '。',
              ],
              'I think in a good team members must trust each other and communicate a lot.',
              'Menurutku, dalam tim yang baik anggota harus saling percaya dan sering berkomunikasi.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk5-u3-l8',
      title: { en: 'Review: a new team', id: 'Ulasan: tim baru' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '沟通', options: ['沟通', '赞成', '抱怨'] },
        { kind: K.Listen, word: '团队', options: ['团队', '图书馆', '态度'] },
        {
          kind: K.Collocate,
          pairs: [
            ['抓紧', '时间'],
            ['分配', '工作'],
            ['说明', '理由'],
            ['主动', '发言'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['明确', '清楚'],
          note: {
            en: '清楚 is everyday "clear, easy to see or hear" (写得很清楚). 明确 is "clear and definite", for goals, requirements or attitudes (目标明确), and can be a verb: 明确任务 "make the task clear".',
            id: '清楚 berarti "jelas, mudah dilihat atau didengar" (写得很清楚). 明确 berarti "jelas dan tegas", untuk tujuan, permintaan atau sikap (目标明确), dan bisa menjadi kata kerja: 明确任务 "memperjelas tugas".',
          },
          sentence: say(
            ['老师', '写', '的', '字', '很', '清楚', '。'],
            "The teacher's writing is very clear.",
            'Tulisan guru sangat jelas.',
          ),
        },
        {
          kind: K.Compose,
          word: '主动',
          model: say(
            ['上课', '的', '时候', '，', '我', '会', '主动', '回答', '问题', '。'],
            'In class I take the initiative to answer questions.',
            'Di kelas aku berinisiatif menjawab pertanyaan.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '的', '会议', '时间', '不', '太', '固定', '。'],
            "Our meeting times aren't very fixed.",
            'Waktu rapat kami tidak terlalu tetap.',
          ),
          distractors: ['临时', '抓紧'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['经理', '在', '吗', '？', '我', '有', '一', '件', '事', '想', '跟', '他', '说', '。'],
            "Is the manager in? I'd like to tell him something.",
            'Manajer ada? Ada yang ingin kusampaikan.',
          ),
          options: [
            say(
              ['会议', '由', '八', '个', '人', '组成', '。'],
              'The meeting is made up of eight people.',
              'Rapat itu terdiri dari delapan orang.',
            ),
            say(
              ['他', '出去', '了', '，', '我', '可以', '替', '你', '转告', '。'],
              "He's out; I can pass it on for you.",
              'Dia sedang keluar, aku bisa menyampaikannya untukmu.',
            ),
            say(['他', '是', '我们', '的', '经理', '。'], "He's our manager.", 'Dia manajer kami.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['成员', '其余', '具体', '信任'] },
        { kind: K.Listen, word: '相处', options: ['小组', '相处', '香蕉'] },
        { kind: K.Match, words: ['全体', '临时', '递', '以及'] },
      ],
    },
  ],
};
