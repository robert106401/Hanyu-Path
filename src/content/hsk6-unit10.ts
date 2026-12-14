import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** ARTICLE is Rina's commentary on two generations' views of marriage and children, the unit's main reading text. */
const ARTICLE: Passage = {
  title: { en: 'Two generations, one wedding', id: 'Dua generasi, satu pernikahan' },
  lines: [
    {
      sentence: say(
        [
          '上',
          '个',
          '月',
          '，',
          '我',
          '的',
          '一',
          '位',
          '中国',
          '同学',
          '订婚',
          '了',
          '，',
          '这',
          '本来',
          '是',
          '一',
          '件',
          '喜事',
          '。',
        ],
        'Last month a Chinese classmate of mine got engaged, which should have been a happy occasion.',
        'Bulan lalu seorang teman kuliahku dari Tiongkok bertunangan, seharusnya ini peristiwa bahagia.',
      ),
    },
    {
      sentence: say(
        [
          '可是',
          '她',
          '告诉',
          '我',
          '，',
          '为了',
          '婚礼',
          '的',
          '事',
          '，',
          '她',
          '和',
          '妈妈',
          '争吵',
          '了',
          '好',
          '几',
          '次',
          '。',
        ],
        'But she told me she had argued with her mum several times over the wedding.',
        'Tapi dia bercerita bahwa dia sudah beberapa kali berselisih dengan ibunya soal pernikahan.',
      ),
    },
    {
      sentence: say(
        ['妈妈', '要', '请', '所有', '的', '亲属', '和', '长辈', '，', '酒水', '也', '要', '最好', '的', '。'],
        'Her mum wants to invite every relative and elder, and the drinks must be the best.',
        'Ibunya ingin mengundang semua kerabat dan orang tua, dan minumannya harus yang terbaik.',
      ),
    },
    {
      sentence: say(
        ['她', '却', '觉得', '婚礼', '简单', '一点儿', '就', '好', '，', '钱', '应该', '留', '着', '以后', '用', '。'],
        'She thinks a simpler wedding is fine and the money should be saved for later.',
        'Dia justru merasa pernikahan sederhana saja sudah cukup, uangnya sebaiknya disimpan untuk nanti.',
      ),
    },
    {
      sentence: say(
        ['妈妈', '嫌', '她', '不', '在意', '面', '子', '，', '她', '也', '觉得', '很', '委屈', '。'],
        'Her mum complains that she doesn’t care about face, and she feels wronged.',
        'Ibunya mencela dia tidak peduli gengsi, dan dia merasa diperlakukan tidak adil.',
      ),
    },
    {
      sentence: say(
        [
          '在',
          '很',
          '多',
          '老人',
          '看来',
          '，',
          '女',
          '孩子',
          '早',
          '一点儿',
          '嫁',
          '人',
          '，',
          '早',
          '一点儿',
          '生',
          '孩子',
          '，',
          '才',
          '是',
          '幸福',
          '。',
        ],
        'In many older people’s eyes, a girl is happy only if she marries early and has children early.',
        'Menurut banyak orang tua, perempuan baru bahagia kalau cepat menikah dan cepat punya anak.',
      ),
    },
    {
      sentence: say(
        [
          '年轻',
          '人',
          '却',
          '认为',
          '，',
          '婚姻',
          '是',
          '自己',
          '的',
          '事',
          '，',
          '到',
          '了',
          '法定',
          '年龄',
          '也',
          '不',
          '一定',
          '要',
          '马上',
          '结婚',
          '。',
        ],
        'Young people, though, see marriage as their own business; reaching the legal age doesn’t mean marrying at once.',
        'Anak muda justru berpendapat perkawinan urusan sendiri; sudah cukup umur menurut hukum pun tidak harus segera menikah.',
      ),
    },
    {
      sentence: say(
        [
          '有的',
          '父母',
          '甚至',
          '逼',
          '孩子',
          '去',
          '见面',
          '，',
          '可是',
          '见',
          '了',
          '以后',
          '，',
          '这',
          '也',
          '不',
          '满意',
          '，',
          '那',
          '也',
          '不',
          '喜欢',
          '。',
        ],
        'Some parents even push their children to meet people, but afterwards they are never satisfied with anyone.',
        'Ada orang tua yang bahkan mendesak anaknya bertemu calon, tapi setelah bertemu, ini tidak puas, itu tidak suka.',
      ),
    },
    {
      sentence: say(
        [
          '生',
          '孩子',
          '也',
          '是',
          '这样',
          '，',
          '长辈',
          '希望',
          '早',
          '一点儿',
          '抱',
          '孙子',
          '，',
          '年轻',
          '人',
          '却',
          '担心',
          '工作',
          '和',
          '压力',
          '。',
        ],
        'It is the same with children: elders want grandchildren soon, while young people worry about work and stress.',
        'Soal anak juga begitu: orang tua ingin segera menimang cucu, anak muda justru khawatir soal pekerjaan dan tekanan.',
      ),
    },
    {
      sentence: say(
        ['我', '觉得', '，', '父母', '心疼', '孩子', '，', '这', '一', '点', '不', '会', '错', '。'],
        'I believe parents love their children dearly; that much is certain.',
        'Menurutku, orang tua sayang pada anaknya, itu pasti.',
      ),
    },
    {
      sentence: say(
        ['可是', '，', '孩子', '的', '路', '应该', '由', '孩子', '自己', '走', '。'],
        'But children should walk their own road.',
        'Tapi jalan anak sebaiknya ditempuh anak sendiri.',
      ),
    },
    {
      sentence: say(
        [
          '两',
          '代',
          '人',
          '多',
          '听',
          '一',
          '听',
          '对方',
          '的',
          '想法',
          '，',
          '少',
          '一点儿',
          '强迫',
          '，',
          '家',
          '里',
          '就',
          '会',
          '少',
          '很',
          '多',
          '争吵',
          '。',
        ],
        'If both generations listen to each other more and force each other less, there will be far fewer arguments at home.',
        'Kalau dua generasi lebih banyak mendengar pendapat satu sama lain dan lebih sedikit memaksa, pertengkaran di rumah akan jauh berkurang.',
      ),
    },
  ],
};

/** WEDDING is Li Ming telling Rina about his cousin's wedding, the unit's listening dialogue. */
const WEDDING: Passage = {
  title: { en: 'A cousin’s wedding', id: 'Pernikahan sepupu' },
  lines: [
    {
      speaker: Character.Li,
      sentence: say(
        ['丽娜', '，', '这个', '周末', '我', '要', '去', '参加', '姑姑', '女儿', '的', '婚礼', '。'],
        'Rina, this weekend I’m going to my aunt’s daughter’s wedding.',
        'Rina, akhir pekan ini aku akan ke pernikahan anak perempuan bibiku.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['真', '是', '喜事', '！', '他们', '订婚', '很', '久', '了', '吗', '？'],
        'What happy news! Have they been engaged long?',
        'Kabar bahagia! Mereka sudah lama bertunangan?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '去年',
          '订婚',
          '的',
          '，',
          '男朋友',
          '求婚',
          '的',
          '时候',
          '，',
          '在',
          '饭店',
          '里',
          '准备',
          '了',
          '一',
          '个',
          '戒指',
          '。',
        ],
        'Since last year. When her boyfriend proposed, he had a ring ready at a restaurant.',
        'Sejak tahun lalu. Waktu pacarnya melamar, dia menyiapkan cincin di restoran.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['真', '浪漫', '！', '你', '姑姑', '一定', '很', '高兴', '吧', '？'],
        'How romantic! Your aunt must be very happy.',
        'Romantis sekali! Bibimu pasti senang, ya?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '一',
          '开始',
          '不',
          '太',
          '高兴',
          '，',
          '姑姑',
          '嫌',
          '他',
          '工资',
          '不',
          '高',
          '，',
          '和',
          '女儿',
          '争吵',
          '了',
          '好',
          '几',
          '次',
          '。',
        ],
        'Not at first. My aunt didn’t like that his pay was low and argued with her daughter several times.',
        'Awalnya tidak. Bibiku tidak suka gajinya kecil dan beberapa kali berselisih dengan putrinya.',
      ),
    },
    { speaker: Character.Rina, sentence: say(['后来', '呢', '？'], 'And then?', 'Lalu?') },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '后来',
          '姑姑',
          '发现',
          '他',
          '对',
          '人',
          '温柔',
          '，',
          '大方',
          '，',
          '就',
          '慢',
          '慢',
          '有',
          '了',
          '好感',
          '。',
        ],
        'Later she found he was gentle and generous with people, and slowly came to like him.',
        'Kemudian bibiku melihat dia lembut dan murah hati, lalu perlahan suka padanya.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['看来', '父母', '和', '孩子', '多', '沟通', '，', '问题', '就', '能', '解决', '。'],
        'So when parents and children talk more, problems can be solved.',
        'Ternyata kalau orang tua dan anak banyak berkomunikasi, masalah bisa selesai.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '是',
          '啊',
          '，',
          '姑姑',
          '现在',
          '说',
          '，',
          '钱',
          '不',
          '是',
          '最',
          '重要',
          '的',
          '，',
          '人',
          '好',
          '才',
          '最',
          '重要',
          '。',
        ],
        'Yes. Now my aunt says money isn’t what matters most; being a good person is.',
        'Iya. Sekarang bibiku bilang uang bukan yang terpenting, yang penting orangnya baik.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['请', '你', '祝', '他们', '婚姻', '幸福', '！'],
        'Please wish them a happy marriage from me!',
        'Tolong sampaikan semoga pernikahan mereka bahagia!',
      ),
    },
  ],
};

/** NEPHEW is the short story learners retell aloud. */
const NEPHEW: Passage = {
  title: { en: 'A little nephew', id: 'Keponakan kecil' },
  lines: [
    {
      sentence: say(
        ['李明', '的', '舅舅', '家', '有', '一', '个', '三', '岁', '的', '娃娃', '。'],
        'Li Ming’s uncle has a three-year-old little boy.',
        'Paman Li Ming punya anak kecil berumur tiga tahun.',
      ),
    },
    {
      sentence: say(
        ['他', '很', '淘气', '，', '常常', '把', '东西', '弄', '乱', '。'],
        'He is naughty and often makes a mess.',
        'Dia nakal dan sering membuat berantakan.',
      ),
    },
    {
      sentence: say(
        ['可是', '他', '也', '很', '天真', '，', '非常', '可爱', '。'],
        'But he is also innocent and very cute.',
        'Tapi dia juga polos dan sangat lucu.',
      ),
    },
    {
      sentence: say(
        ['他', '听话', '的', '时候', '，', '舅舅', '就', '夸奖', '他', '。'],
        'When he behaves, his dad praises him.',
        'Kalau dia menurut, pamannya memujinya.',
      ),
    },
    {
      sentence: say(
        ['舅舅', '虽然', '很', '累', '，', '但是', '很', '心疼', '他', '。'],
        'Though tired, his dad loves him dearly.',
        'Meski lelah, pamannya sangat menyayanginya.',
      ),
    },
  ],
};

/**
 * HSK6_UNIT10 is Rina's commentary on how parents and children see marriage
 * and having children. It uses 2025 levels 1–5, HSK 6 unit 1 and this unit's
 * level-6 words only.
 * Grammar: 〔六级 446〕 这也不X，那也不Y. 〔六级 447〕 X归X，Y归Y waits until 归 (HSK 6 unit 33)
 * is taught. All text is original.
 */
export const HSK6_UNIT10: Unit = {
  id: 'hsk6-u10',
  level: 6,
  title: { en: 'Two generations', id: 'Dua generasi' },
  scene: {
    en: 'Rina writes about how parents and children see marriage',
    id: 'Rina menulis tentang pandangan orang tua dan anak soal pernikahan',
  },
  emblem: '婚姻',
  lessons: [
    {
      id: 'hsk6-u10-l1',
      title: { en: 'Aunts, uncles and nephews', id: 'Bibi, paman dan keponakan' },
      teaches: ['姑姑', '舅舅', '姨', '外甥', '侄子', '亲属', '长辈', '媳妇', '母', '喜事'],
      exercises: [
        {
          kind: K.NewWord,
          word: '姑姑',
          example: say(
            ['姑姑', '是', '爸爸', '的', '妹妹', '。'],
            'My aunt is my dad’s younger sister.',
            'Bibiku adalah adik perempuan ayah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '舅舅',
          example: say(
            ['舅舅', '是', '妈妈', '的', '哥哥', '。'],
            'My uncle is my mum’s older brother.',
            'Pamanku adalah kakak laki-laki ibu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '姨',
          example: say(
            ['我', '小', '姨', '在', '上', '海', '工作', '。'],
            'My youngest aunt on my mum’s side works in Shanghai.',
            'Bibi bungsuku dari pihak ibu bekerja di Shanghai.',
          ),
        },
        { kind: K.ChooseMeaning, word: '舅舅', options: ['舅舅', '姑姑', '姨'] },
        {
          kind: K.NewWord,
          word: '外甥',
          example: say(
            ['姐姐', '的', '儿子', '是', '我', '的', '外甥', '。'],
            'My older sister’s son is my nephew.',
            'Anak laki-laki kakak perempuanku adalah keponakanku.',
          ),
        },
        {
          kind: K.NewWord,
          word: '侄子',
          example: say(
            ['哥哥', '的', '儿子', '是', '我', '的', '侄子', '。'],
            'My older brother’s son is my nephew.',
            'Anak laki-laki kakak laki-lakiku adalah keponakanku.',
          ),
        },
        { kind: K.Listen, word: '侄子', options: ['侄子', '只是', '日子'] },
        {
          kind: K.NewWord,
          word: '亲属',
          example: say(
            ['过年', '的', '时候', '，', '很', '多', '亲属', '都', '来', '我', '家', '。'],
            'At New Year, lots of relatives come to the house.',
            'Saat tahun baru, banyak kerabat datang ke rumahku.',
          ),
        },
        {
          kind: K.NewWord,
          word: '长辈',
          example: say(
            ['见', '到', '长辈', '，', '要', '先', '打招呼', '。'],
            'When you meet an elder, greet them first.',
            'Bertemu orang yang lebih tua, harus menyapa lebih dulu.',
          ),
          collocations: [say(['尊重', '长辈'], 'respect one’s elders', 'menghormati orang tua')],
        },
        {
          kind: K.NewWord,
          word: '媳妇',
          example: say(
            ['奶奶', '对', '新', '来', '的', '孙子', '媳妇', '很', '满意', '。'],
            'Grandma is very happy with her grandson’s new wife.',
            'Nenek sangat puas dengan istri cucunya yang baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '母',
          example: say(
            ['母亲', '节', '那', '天', '，', '她', '给', '妈妈', '送', '了', '花', '。'],
            'On Mother’s Day she gave her mum flowers.',
            'Pada Hari Ibu, dia memberi ibunya bunga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '喜事',
          example: say(
            ['哥哥', '要', '结婚', '了', '，', '家', '里', '有', '喜事', '。'],
            'My brother is getting married; there’s a happy event in the family.',
            'Kakakku akan menikah, keluarga sedang punya hajat bahagia.',
          ),
        },
        { kind: K.ChooseMeaning, word: '喜事', options: ['喜事', '事情', '故事'] },
        { kind: K.Listen, word: '亲属', options: ['亲属', '清楚', '轻松'] },
        {
          kind: K.Collocate,
          pairs: [
            ['尊重', '长辈'],
            ['办', '喜事'],
            ['看望', '亲属'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['过年', '的', '时候', '，', '亲属', '和', '长辈', '都', '来', '了', '。'],
            'At New Year, relatives and elders all came.',
            'Saat tahun baru, kerabat dan orang tua semua datang.',
          ),
          distractors: ['外甥', '喜事'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '的', '外甥', '和', '侄子', '都', '上', '小学', '了', '。'],
            'My nephews are both at primary school now.',
            'Keponakan-keponakanku sudah masuk SD.',
          ),
          distractors: ['姑姑', '媳妇'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '舅舅', '是', '你', '妈妈', '的', '哥哥', '还是', '弟弟', '？'],
            'Is your uncle your mum’s older or younger brother?',
            'Pamanmu kakak atau adik ibumu?',
          ),
          options: [
            say(
              ['是', '她', '的', '哥哥', '，', '比', '她', '大', '五', '岁', '。'],
              'Her older brother, five years older than her.',
              'Kakaknya, lima tahun lebih tua.',
            ),
            say(['他', '喜欢', '喝', '咖啡', '。'], 'He likes coffee.', 'Dia suka minum kopi.'),
            say(['是', '我', '爸爸', '的', '姐姐', '。'], 'He’s my dad’s older sister.', 'Dia kakak perempuan ayahku.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['姑姑', '姨', '外甥', '长辈'] },
      ],
    },
    {
      id: 'hsk6-u10-l2',
      title: { en: 'Proposal and engagement', id: 'Lamaran dan pertunangan' },
      teaches: ['好感', '亲密', '心爱', '温柔', '大方', '求婚', '戒指', '订婚', '嫁', '娶'],
      exercises: [
        {
          kind: K.NewWord,
          word: '好感',
          example: say(
            ['第', '一', '次', '见面', '，', '她', '就', '对', '他', '有', '了', '好感', '。'],
            'She liked him from their first meeting.',
            'Sejak pertemuan pertama, dia sudah punya kesan baik padanya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '亲密',
          example: say(
            ['他们', '是', '关系', '很', '亲密', '的', '朋友', '。'],
            'They are very close friends.',
            'Mereka teman yang sangat akrab.',
          ),
        },
        {
          kind: K.NewWord,
          word: '心爱',
          example: say(
            ['这', '是', '她', '最', '心爱', '的', '一', '本', '书', '。'],
            'This is her most treasured book.',
            'Ini buku yang paling dia sayangi.',
          ),
        },
        { kind: K.ChooseMeaning, word: '亲密', options: ['亲密', '心爱', '大方'] },
        {
          kind: K.NewWord,
          word: '温柔',
          example: say(
            ['她', '说话', '很', '温柔', '，', '大家', '都', '喜欢', '她', '。'],
            'She speaks gently, and everyone likes her.',
            'Dia bicara dengan lembut, semua orang menyukainya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '大方',
          example: say(
            ['他', '对', '朋友', '很', '大方', '，', '常常', '请', '大家', '吃', '饭', '。'],
            'He is generous with friends and often treats everyone to meals.',
            'Dia murah hati pada teman, sering mentraktir makan.',
          ),
        },
        { kind: K.Listen, word: '温柔', options: ['温柔', '问题', '文化'] },
        {
          kind: K.NewWord,
          word: '求婚',
          example: say(
            ['他', '在', '海', '边', '向', '女朋友', '求婚', '。'],
            'He proposed to his girlfriend by the sea.',
            'Dia melamar pacarnya di tepi pantai.',
          ),
          collocations: [say(['向', '她', '求婚'], 'propose to her', 'melamarnya')],
        },
        {
          kind: K.NewWord,
          word: '戒指',
          example: say(
            ['求婚', '的', '时候', '，', '他', '拿', '出', '了', '一', '个', '戒指', '。'],
            'When he proposed, he took out a ring.',
            'Saat melamar, dia mengeluarkan sebuah cincin.',
          ),
          collocations: [say(['戴', '戒指'], 'wear a ring', 'memakai cincin')],
        },
        {
          kind: K.NewWord,
          word: '订婚',
          example: say(
            ['他们', '去年', '订婚', '，', '今年', '结婚', '。'],
            'They got engaged last year and are marrying this year.',
            'Mereka bertunangan tahun lalu dan menikah tahun ini.',
          ),
        },
        { kind: K.Listen, word: '订婚', options: ['订婚', '定期', '登记'] },
        {
          kind: K.NewWord,
          word: '嫁',
          example: say(
            ['姑姑', '三', '十', '岁', '的', '时候', '嫁', '到', '了', '上', '海', '。'],
            'My aunt married and moved to Shanghai at thirty.',
            'Bibiku menikah dan pindah ke Shanghai pada umur tiga puluh.',
          ),
          collocations: [say(['嫁', '给', '他'], 'marry him', 'menikah dengannya')],
        },
        {
          kind: K.NewWord,
          word: '娶',
          example: say(
            ['舅舅', '娶', '了', '一', '位', '很', '温柔', '的', '媳妇', '。'],
            'My uncle married a very gentle woman.',
            'Pamanku memperistri seorang wanita yang sangat lembut.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['嫁', '娶'],
          note: {
            en: 'In traditional wording a woman 嫁 (marries into a family: 嫁给他) and a man 娶 (takes a wife: 娶她). 结婚 is neutral for both.',
            id: 'Dalam ungkapan tradisional perempuan 嫁 (menikah masuk keluarga suami: 嫁给他) dan laki-laki 娶 (memperistri: 娶她). 结婚 netral untuk keduanya.',
          },
          sentence: say(
            ['她', '嫁', '给', '了', '一', '位', '医生', '。'],
            'She married a doctor.',
            'Dia menikah dengan seorang dokter.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['他', '拿', '着', '戒指', '向', '她', '求婚', '。'],
            'He proposed to her holding a ring.',
            'Dia melamarnya sambil memegang cincin.',
          ),
          distractors: ['订婚', '心爱'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '对', '这个', '温柔', '大方', '的', '人', '很', '有', '好感', '。'],
            'She likes this gentle, generous man.',
            'Dia punya kesan baik pada orang yang lembut dan murah hati ini.',
          ),
          distractors: ['亲密', '娶'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '哥哥', '什么', '时候', '结婚', '？'],
            'When is your brother getting married?',
            'Kapan kakakmu menikah?',
          ),
          options: [
            say(['他', '很', '喜欢', '踢', '足球', '。'], 'He loves football.', 'Dia suka main sepak bola.'),
            say(['他', '昨天', '去', '过_guo', '银行', '。'], 'He went to the bank yesterday.', 'Dia ke bank kemarin.'),
            say(
              ['他们', '上', '个', '月', '刚', '订婚', '，', '明年', '结婚', '。'],
              'They just got engaged last month and marry next year.',
              'Mereka baru bertunangan bulan lalu, menikah tahun depan.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['好感', '心爱', '戒指', '求婚'] },
      ],
    },
    {
      id: 'hsk6-u10-l3',
      title: { en: 'When generations disagree', id: 'Saat generasi berbeda pendapat' },
      teaches: ['婚姻', '法定', '酒水', '逼', '强迫', '嫌', '在意', '吵架', '争吵', '认错', '委屈'],
      exercises: [
        {
          kind: K.NewWord,
          word: '婚姻',
          example: say(
            ['幸福', '的', '婚姻', '需要', '两', '个人', '一起', '努力', '。'],
            'A happy marriage needs effort from both people.',
            'Perkawinan yang bahagia butuh usaha berdua.',
          ),
        },
        {
          kind: K.NewWord,
          word: '法定',
          example: say(
            ['到', '了', '法定', '年龄', '才', '能', '结婚', '。'],
            'You can only marry once you reach the legal age.',
            'Baru boleh menikah setelah mencapai usia menurut hukum.',
          ),
          collocations: [say(['法定', '年龄'], 'legal age', 'usia menurut hukum')],
        },
        {
          kind: K.NewWord,
          word: '酒水',
          example: say(
            ['婚礼', '的', '酒水', '和', '饭', '菜', '都', '准备', '好', '了', '。'],
            'The drinks and dishes for the wedding are ready.',
            'Minuman dan hidangan pernikahan sudah siap.',
          ),
        },
        { kind: K.ChooseMeaning, word: '法定', options: ['法定', '规定', '决定'] },
        {
          kind: K.NewWord,
          word: '逼',
          example: say(
            ['妈妈', '总是', '逼', '他', '早', '一点儿', '结婚', '。'],
            'His mum keeps pushing him to marry soon.',
            'Ibunya selalu mendesaknya cepat menikah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '强迫',
          example: say(
            ['父母', '不', '应该', '强迫', '孩子', '做', '不', '喜欢', '的', '事', '。'],
            'Parents shouldn’t force children to do things they don’t like.',
            'Orang tua tidak seharusnya memaksa anak melakukan hal yang tidak disukai.',
          ),
        },
        {
          kind: K.NewWord,
          word: '嫌',
          example: say(
            ['奶奶', '嫌', '这个', '菜', '太', '咸', '。'],
            'Grandma complains this dish is too salty.',
            'Nenek mencela masakan ini terlalu asin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '在意',
          example: say(
            ['别', '太', '在意', '别人', '怎么', '说', '。'],
            'Don’t care too much about what others say.',
            'Jangan terlalu memedulikan omongan orang.',
          ),
        },
        { kind: K.Listen, word: '在意', options: ['在意', '再见', '自己'] },
        {
          kind: K.NewWord,
          word: '吵架',
          example: say(
            ['他们', '因为', '一点儿', '小', '事', '吵架', '了', '。'],
            'They had a row over a little thing.',
            'Mereka bertengkar karena hal kecil.',
          ),
        },
        {
          kind: K.NewWord,
          word: '争吵',
          example: say(
            ['两', '代', '人', '常常', '为', '婚姻', '的', '事', '发生', '争吵', '。'],
            'The two generations often argue about marriage.',
            'Dua generasi sering berselisih soal perkawinan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '认错',
          example: say(
            ['他', '知道', '自己', '错', '了', '，', '就', '向', '妈妈', '认错', '。'],
            'He knew he was wrong and admitted it to his mum.',
            'Dia tahu dirinya salah, lalu mengaku salah pada ibunya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '委屈',
          example: say(
            ['没有', '人', '相信', '她', '，', '她', '觉得', '很', '委屈', '。'],
            'Nobody believed her, and she felt wronged.',
            'Tak ada yang percaya padanya, dia merasa diperlakukan tidak adil.',
          ),
        },
        { kind: K.Listen, word: '委屈', options: ['委屈', '危险', '位置'] },
        {
          kind: K.Contrast,
          words: ['逼', '劝'],
          note: {
            en: '逼 means to push someone hard, against their will. 劝 means to advise or urge kindly, leaving the choice to them.',
            id: '逼 berarti mendesak keras, bertentangan dengan kemauan orang itu. 劝 berarti menasihati dengan baik, pilihan tetap di tangan orang itu.',
          },
          sentence: say(
            ['朋友', '劝', '他', '早', '一点儿', '休息', '。'],
            'A friend urged him to rest early.',
            'Temannya menasihatinya agar beristirahat lebih awal.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['父母', '不', '应该', '强迫', '孩子', '结婚', '。'],
            'Parents shouldn’t force their children to marry.',
            'Orang tua tidak seharusnya memaksa anaknya menikah.',
          ),
          distractors: ['在意', '酒水'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['吵架', '以后', '，', '他', '主动', '向', '妻子', '认错', '。'],
            'After the row, he admitted his mistake to his wife first.',
            'Setelah bertengkar, dia lebih dulu mengaku salah pada istrinya.',
          ),
          distractors: ['委屈', '法定'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '怎么', '不', '高兴', '？'], 'Why are you unhappy?', 'Kenapa kamu tidak senang?'),
          options: [
            say(['明天', '是', '星期', '六', '。'], 'Tomorrow is Saturday.', 'Besok hari Sabtu.'),
            say(
              ['我', '和', '妈妈', '吵架', '了', '，', '心里', '很', '委屈', '。'],
              'I had a row with my mum and I feel wronged.',
              'Aku bertengkar dengan ibu dan merasa diperlakukan tidak adil.',
            ),
            say(['我', '喜欢', '这', '本', '书', '。'], 'I like this book.', 'Aku suka buku ini.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['婚姻', '嫌', '争吵', '认错'] },
      ],
    },
    {
      id: 'hsk6-u10-l4',
      title: { en: 'Babies and little ones', id: 'Bayi dan anak kecil' },
      teaches: ['怀孕', '婴儿', '奶粉', '发育', '娃娃', '淘气', '天真', '听话', '夸奖', '心疼'],
      exercises: [
        {
          kind: K.NewWord,
          word: '怀孕',
          example: say(
            ['姐姐', '怀孕', '了', '，', '全', '家人', '都', '很', '高兴', '。'],
            'My sister is pregnant, and the whole family is happy.',
            'Kakakku hamil, seluruh keluarga senang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '婴儿',
          example: say(
            ['婴儿', '每', '天', '要', '睡', '很', '长', '时间', '。'],
            'Babies sleep a long time every day.',
            'Bayi tidur lama setiap hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '奶粉',
          example: say(
            ['她', '去', '超市', '给', '孩子', '买', '奶粉', '。'],
            'She went to the supermarket to buy formula for the baby.',
            'Dia ke supermarket membeli susu bubuk untuk anaknya.',
          ),
        },
        { kind: K.ChooseMeaning, word: '奶粉', options: ['奶粉', '牛奶', '婴儿'] },
        {
          kind: K.NewWord,
          word: '发育',
          example: say(
            ['孩子', '发育', '得', '很', '好', '，', '比', '别的', '孩子', '都', '高', '。'],
            'The child is developing well and is taller than the other children.',
            'Anak itu tumbuh dengan baik, lebih tinggi dari anak-anak lain.',
          ),
        },
        {
          kind: K.NewWord,
          word: '娃娃',
          example: say(
            ['邻居', '家', '的', '娃娃', '刚', '会', '走路', '。'],
            'The neighbours’ little one has just learned to walk.',
            'Anak kecil tetangga baru bisa berjalan.',
          ),
        },
        { kind: K.Listen, word: '娃娃', options: ['娃娃', '爸爸', '妈妈'] },
        {
          kind: K.NewWord,
          word: '淘气',
          example: say(
            ['这个', '孩子', '很', '淘气', '，', '总是', '把', '房间', '弄', '乱', '。'],
            'This child is naughty and always makes a mess of the room.',
            'Anak ini nakal, selalu membuat kamar berantakan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '天真',
          example: say(
            ['孩子', '天真', '的', '问题', '常常', '让', '大人', '笑', '起来', '。'],
            'Children’s innocent questions often make adults laugh.',
            'Pertanyaan polos anak-anak sering membuat orang dewasa tertawa.',
          ),
        },
        {
          kind: K.NewWord,
          word: '听话',
          example: say(
            ['他', '小时候', '很', '听话', '，', '从来', '不', '让', '父母', '担心', '。'],
            'He was obedient as a child and never worried his parents.',
            'Waktu kecil dia sangat penurut, tak pernah membuat orang tua khawatir.',
          ),
        },
        { kind: K.ChooseMeaning, word: '淘气', options: ['淘气', '听话', '天真'] },
        {
          kind: K.NewWord,
          word: '夸奖',
          example: say(
            ['老师', '夸奖', '他', '作业', '写', '得', '好', '。'],
            'The teacher praised his homework.',
            'Guru memuji PR-nya bagus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '心疼',
          example: say(
            ['看', '到', '孩子', '生病', '，', '妈妈', '很', '心疼', '。'],
            'Seeing her child ill, the mother’s heart ached.',
            'Melihat anaknya sakit, sang ibu merasa sangat iba.',
          ),
        },
        { kind: K.Listen, word: '心疼', options: ['心疼', '辛苦', '新闻'] },
        {
          kind: K.Collocate,
          pairs: [
            ['买', '奶粉'],
            ['夸奖', '孩子'],
            ['发育', '健康'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这个', '娃娃', '又', '天真', '又', '可爱', '。'],
            'This little one is innocent and adorable.',
            'Anak kecil ini polos dan menggemaskan.',
          ),
          distractors: ['淘气', '怀孕'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['孩子', '听话', '的', '时候', '，', '要', '多', '夸奖', '他', '。'],
            'When the child behaves, praise him more.',
            'Kalau anak menurut, pujilah dia lebih sering.',
          ),
          distractors: ['心疼', '婴儿'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你', '外甥', '现在', '怎么样', '？'],
            'How is your nephew now?',
            'Bagaimana keponakanmu sekarang?',
          ),
          options: [
            say(['他', '昨天', '下雨', '了', '。'], 'He rained yesterday.', 'Dia hujan kemarin.'),
            say(
              ['他', '两', '岁', '了', '，', '发育', '得', '很', '好', '，', '就是', '有点儿', '淘气', '。'],
              'He’s two and growing well, just a bit naughty.',
              'Dia dua tahun, tumbuh dengan baik, hanya agak nakal.',
            ),
            say(
              ['我', '外甥', '在', '银行', '旁边', '。'],
              'My nephew is next to the bank.',
              'Keponakanku di sebelah bank.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['怀孕', '婴儿', '天真', '心疼'] },
      ],
    },
    {
      id: 'hsk6-u10-l5',
      title: { en: 'Reading: two generations, one wedding', id: 'Membaca: dua generasi, satu pernikahan' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: ARTICLE },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔六级 446〕 这也不X，那也不Y: nothing is ever good enough',
              id: '〔六级 446〕 这也不X，那也不Y: tak ada yang cukup baik',
            },
            pattern: '这也不 + X，那也不 + Y',
            rule: {
              en: 'This frame complains that someone rejects everything: “not happy with this, not keen on that”. X and Y are verbs or adjectives with similar meanings.',
              id: 'Pola ini mengeluhkan seseorang yang menolak segalanya: “ini tidak puas, itu tidak suka”. X dan Y adalah kata kerja atau kata sifat yang maknanya mirip.',
            },
            examples: [
              say(
                ['见', '了', '以后', '，', '父母', '这', '也', '不', '满意', '，', '那', '也', '不', '喜欢', '。'],
                'After meeting, the parents were never satisfied with anyone.',
                'Setelah bertemu, orang tua ini tidak puas, itu tidak suka.',
              ),
              say(
                ['他', '这', '也', '不', '吃', '，', '那', '也', '不', '喝', '，', '妈妈', '很', '着急', '。'],
                'He won’t eat this or drink that, and his mum is worried.',
                'Dia ini tidak mau makan, itu tidak mau minum, ibunya cemas.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: ARTICLE,
          question: {
            prompt: say(
              ['丽娜', '的', '同学', '和', '妈妈', '为什么', '争吵', '？'],
              'Why did Rina’s classmate argue with her mum?',
              'Mengapa teman Rina berselisih dengan ibunya?',
            ),
            options: [
              say(['为了', '婚礼', '的', '事'], 'Over the wedding', 'Soal pernikahan'),
              say(['为了', '找', '工作'], 'Over finding a job', 'Soal mencari kerja'),
              say(['为了', '买', '房子'], 'Over buying a flat', 'Soal membeli rumah'),
              say(['为了', '出国', '留学'], 'Over studying abroad', 'Soal kuliah di luar negeri'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: ARTICLE,
          question: {
            prompt: say(
              ['同学', '觉得', '婚礼', '应该', '怎么办', '？'],
              'How does the classmate think the wedding should be?',
              'Menurut teman itu, pernikahan sebaiknya bagaimana?',
            ),
            options: [
              say(['请', '所有', '的', '亲属'], 'Invite every relative', 'Mengundang semua kerabat'),
              say(['酒水', '要', '最好', '的'], 'Have the best drinks', 'Minumannya yang terbaik'),
              say(['简单', '一点儿'], 'Keep it simpler', 'Lebih sederhana'),
              say(['在', '国', '外', '举行'], 'Hold it abroad', 'Diadakan di luar negeri'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: ARTICLE,
          question: {
            prompt: say(
              ['很', '多', '年轻', '人', '怎么', '看', '婚姻', '？'],
              'How do many young people see marriage?',
              'Bagaimana banyak anak muda memandang perkawinan?',
            ),
            options: [
              say(['越', '早', '越', '好'], 'The earlier the better', 'Makin cepat makin baik'),
              say(['应该', '听', '父母', '的'], 'They should obey their parents', 'Harus menurut orang tua'),
              say(['不', '需要', '婚礼'], 'No wedding is needed', 'Tidak perlu pesta'),
              say(['是', '自己', '的', '事'], 'It’s their own business', 'Urusan sendiri'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: ARTICLE,
          question: {
            prompt: say(['丽娜', '的', '看法', '是', '什么', '？'], 'What is Rina’s view?', 'Apa pendapat Rina?'),
            options: [
              say(['父母', '不', '爱', '孩子'], 'Parents don’t love their children', 'Orang tua tidak sayang anak'),
              say(
                ['两', '代', '人', '应该', '多', '听', '对方', '的', '想法'],
                'The generations should listen to each other more',
                'Dua generasi harus lebih banyak saling mendengar',
              ),
              say(['年轻', '人', '不', '应该', '结婚'], 'Young people shouldn’t marry', 'Anak muda tidak usah menikah'),
              say(['孩子', '要', '听', '长辈', '的'], 'Children must obey elders', 'Anak harus menurut orang tua'),
            ],
            answer: 1,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              ['妈妈', '要', '请', '所有', '的', '亲属', '，', '酒水', '也', '要', '最好', '的', '。'],
              'Mum wants to invite every relative, and the drinks must be the best.',
              'Ibu ingin mengundang semua kerabat, dan minumannya harus yang terbaik.',
            ),
            say(
              ['妈妈', '嫌', '她', '不', '懂', '，', '她', '也', '觉得', '很', '委屈', '。'],
              'Her mum complains she doesn’t understand, and she feels wronged.',
              'Ibunya mencela dia tidak mengerti, dan dia merasa diperlakukan tidak adil.',
            ),
          ],
          gaps: [
            { line: 0, index: 5, options: ['亲属', '娃娃', '戒指', '奶粉'] },
            { line: 0, index: 7, options: ['酒水', '婚姻', '好感', '喜事'] },
            { line: 1, index: 1, options: ['嫌', '娶', '逼', '夸奖'] },
            { line: 1, index: 10, options: ['委屈', '淘气', '天真', '大方'] },
          ],
        },
      ],
    },
    {
      id: 'hsk6-u10-l6',
      title: { en: 'Listening: a cousin’s wedding', id: 'Mendengar: pernikahan sepupu' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: WEDDING,
          question: {
            prompt: say(
              ['李明', '这个', '周末', '要', '去', '做', '什么', '？'],
              'What is Li Ming doing this weekend?',
              'Apa yang akan dilakukan Li Ming akhir pekan ini?',
            ),
            options: [
              say(['去', '旅行'], 'Travelling', 'Bepergian'),
              say(['参加', '婚礼'], 'Going to a wedding', 'Menghadiri pernikahan'),
              say(['去', '求婚'], 'Proposing', 'Melamar'),
              say(['买', '戒指'], 'Buying a ring', 'Membeli cincin'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: WEDDING,
          question: {
            prompt: say(
              ['姑姑', '一', '开始', '为什么', '不', '高兴', '？'],
              'Why was the aunt unhappy at first?',
              'Mengapa bibi itu awalnya tidak senang?',
            ),
            options: [
              say(
                ['她', '嫌', '男朋友', '工资', '不', '高'],
                'She thought his pay was too low',
                'Dia mencela gaji pacarnya kecil',
              ),
              say(['男朋友', '不', '温柔'], 'He wasn’t gentle', 'Pacarnya tidak lembut'),
              say(['戒指', '太', '小', '了'], 'The ring was too small', 'Cincinnya terlalu kecil'),
              say(['女儿', '要', '出国'], 'Her daughter was going abroad', 'Putrinya mau ke luar negeri'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: WEDDING,
          question: {
            prompt: say(
              ['姑姑', '现在', '觉得', '什么', '最', '重要', '？'],
              'What does the aunt think matters most now?',
              'Menurut bibi itu sekarang apa yang paling penting?',
            ),
            options: [
              say(['钱', '多'], 'Lots of money', 'Banyak uang'),
              say(['房子', '大'], 'A big flat', 'Rumah besar'),
              say(['婚礼', '热闹'], 'A lively wedding', 'Pesta yang meriah'),
              say(['人', '好'], 'Being a good person', 'Orangnya baik'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['男朋友', '在', '饭店', '里', '向', '她', '求婚', '。'],
              'Her boyfriend proposed at a restaurant.',
              'Pacarnya melamarnya di restoran.',
            ),
            say(['他们', '去年', '订婚', '了', '。'], 'They got engaged last year.', 'Mereka bertunangan tahun lalu.'),
            say(
              ['姑姑', '嫌', '他', '工资', '不', '高', '，', '和', '女儿', '争吵', '。'],
              'The aunt disliked his low pay and argued with her daughter.',
              'Bibi mencela gajinya kecil dan berselisih dengan putrinya.',
            ),
            say(
              ['姑姑', '慢', '慢', '对', '他', '有', '了', '好感', '。'],
              'The aunt slowly came to like him.',
              'Bibi perlahan suka padanya.',
            ),
            say(
              ['这个', '周末', '他们', '举行', '婚礼', '。'],
              'They hold the wedding this weekend.',
              'Akhir pekan ini mereka mengadakan pernikahan.',
            ),
          ],
          hint: { en: 'Put the couple’s story in order.', id: 'Urutkan kisah pasangan itu.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['父母', '和', '孩子', '多', '沟通', '，', '问题', '就', '能', '解决', '。'],
            'When parents and children talk more, problems can be solved.',
            'Kalau orang tua dan anak banyak berkomunikasi, masalah bisa selesai.',
          ),
        },
      ],
    },
    {
      id: 'hsk6-u10-l7',
      title: { en: 'Writing: parents and choices', id: 'Menulis: orang tua dan pilihan' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['我', '的', '同学', '订婚', '了', '，', '这', '是', '一', '件', '喜事', '。'],
              'My classmate got engaged, a happy event.',
              'Teman kuliahku bertunangan, ini peristiwa bahagia.',
            ),
            say(
              ['可是', '她', '和', '妈妈', '为了', '婚礼', '争吵', '了', '好', '几', '次', '。'],
              'But she and her mum argued several times over the wedding.',
              'Tapi dia dan ibunya berselisih beberapa kali soal pernikahan.',
            ),
            say(
              ['妈妈', '想', '请', '很', '多', '亲属', '，', '她', '却', '想', '简单', '一点儿', '。'],
              'Her mum wants to invite many relatives; she wants something simpler.',
              'Ibunya ingin mengundang banyak kerabat, dia justru ingin lebih sederhana.',
            ),
            say(
              ['后来', '两', '个人', '坐', '下来', '好好', '聊', '了', '一', '次', '。'],
              'Later the two of them sat down and talked it through.',
              'Kemudian mereka berdua duduk dan bicara baik-baik.',
            ),
            say(
              ['妈妈', '明白', '了', '女儿', '的', '想法', '，', '女儿', '也', '向', '妈妈', '认错', '。'],
              'Mum understood her daughter, and the daughter apologised to her mum.',
              'Ibu memahami putrinya, dan putrinya mengaku salah pada ibu.',
            ),
            say(
              ['现在', '她们', '一起', '准备', '婚礼', '。'],
              'Now they are preparing the wedding together.',
              'Sekarang mereka menyiapkan pernikahan bersama.',
            ),
          ],
          removed: [2, 4],
          extra: [
            say(
              ['北京', '的', '冬天', '常常', '下', '雪', '。'],
              'It often snows in Beijing in winter.',
              'Di Beijing sering turun salju saat musim dingin.',
            ),
          ],
        },
        { kind: K.Retell, passage: NEPHEW, keywords: ['舅舅', '淘气', '天真', '听话', '夸奖'] },
        {
          kind: K.Compose,
          word: '在意',
          model: say(
            ['他', '很', '在意', '别人', '对', '他', '的', '看法', '。'],
            'He cares a lot about what others think of him.',
            'Dia sangat memedulikan pandangan orang tentang dirinya.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'In your country, do parents and young people see marriage and having children differently? Describe the two views and give your own. Write at least 150 characters.',
            id: 'Di negaramu, apakah orang tua dan anak muda berbeda pandangan soal pernikahan dan punya anak? Jelaskan kedua pandangan itu dan pendapatmu. Tulis minimal 150 karakter.',
          },
          minChars: 150,
          targets: ['婚姻', '长辈', '强迫'],
          checklist: [
            { en: 'I described what the older generation thinks.', id: 'Aku menjelaskan pandangan generasi tua.' },
            { en: 'I described what young people think.', id: 'Aku menjelaskan pandangan anak muda.' },
            { en: 'I used 这也不X，那也不Y.', id: 'Aku memakai 这也不X，那也不Y.' },
            { en: 'I gave my own view with a reason.', id: 'Aku memberi pendapatku sendiri dengan alasan.' },
          ],
          model: [
            say(
              ['在', '我', '的', '国家', '，', '两', '代', '人', '对', '婚姻', '的', '看法', '很', '不', '一样', '。'],
              'In my country, the two generations see marriage very differently.',
              'Di negaraku, dua generasi memandang perkawinan dengan sangat berbeda.',
            ),
            say(
              [
                '很',
                '多',
                '长辈',
                '觉得',
                '，',
                '女',
                '孩子',
                '二',
                '十',
                '五',
                '岁',
                '以前',
                '就',
                '应该',
                '结婚',
                '。',
              ],
              'Many elders feel a girl should marry before twenty-five.',
              'Banyak orang tua merasa perempuan harus menikah sebelum dua puluh lima tahun.',
            ),
            say(
              [
                '他们',
                '希望',
                '家',
                '里',
                '早',
                '一点儿',
                '有',
                '喜事',
                '，',
                '也',
                '希望',
                '早',
                '一点儿',
                '抱',
                '孙子',
                '。',
              ],
              'They hope for a happy event soon, and for grandchildren soon.',
              'Mereka berharap keluarga segera punya hajat bahagia dan segera menimang cucu.',
            ),
            say(
              ['可是', '现在', '的', '年轻', '人', '更', '在意', '自己', '的', '工作', '和', '理想', '。'],
              'But young people today care more about their work and dreams.',
              'Tapi anak muda sekarang lebih memedulikan pekerjaan dan cita-cita.',
            ),
            say(
              ['他们', '认为', '，', '婚姻', '是', '一生', '的', '事', '，', '不', '能', '太', '急', '。'],
              'They believe marriage is for life and shouldn’t be rushed.',
              'Mereka berpendapat perkawinan untuk seumur hidup, tidak boleh terburu-buru.',
            ),
            say(
              [
                '我',
                '觉得',
                '，',
                '父母',
                '的',
                '担心',
                '是',
                '因为',
                '爱',
                '，',
                '可是',
                '选择',
                '应该',
                '由',
                '孩子',
                '自己',
                '做',
                '。',
              ],
              'I think parents worry out of love, but the choice should be the child’s own.',
              'Menurutku, kekhawatiran orang tua karena sayang, tapi pilihannya sebaiknya dibuat anak sendiri.',
            ),
            say(
              [
                '有的',
                '父母',
                '给',
                '孩子',
                '介绍',
                '了',
                '很',
                '多',
                '人',
                '，',
                '可是',
                '这',
                '也',
                '不',
                '满意',
                '，',
                '那',
                '也',
                '不',
                '喜欢',
                '，',
                '最后',
                '大家',
                '都',
                '很',
                '累',
                '。',
              ],
              'Some parents introduce many people to their children but are never satisfied, and in the end everyone is worn out.',
              'Ada orang tua yang mengenalkan banyak calon pada anaknya, tapi ini tidak puas, itu tidak suka, akhirnya semua lelah.',
            ),
            say(
              [
                '父母',
                '可以',
                '给',
                '孩子',
                '意见',
                '，',
                '可是',
                '不',
                '应该',
                '强迫',
                '孩子',
                '，',
                '孩子',
                '也',
                '应该',
                '多',
                '和',
                '父母',
                '沟通',
                '。',
              ],
              'Parents can advise their children but shouldn’t force them, and children should talk with their parents more.',
              'Orang tua boleh memberi nasihat tapi tidak boleh memaksa, dan anak juga harus lebih banyak berkomunikasi dengan orang tua.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk6-u10-l8',
      title: { en: 'Review: two generations', id: 'Ulasan: dua generasi' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '委屈', options: ['委屈', '在意', '温柔'] },
        { kind: K.Listen, word: '婚姻', options: ['婚姻', '欢迎', '回忆'] },
        {
          kind: K.Collocate,
          pairs: [
            ['尊重', '长辈'],
            ['法定', '年龄'],
            ['戴', '戒指'],
            ['买', '奶粉'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['嫁', '娶'],
          note: {
            en: 'In traditional wording a woman 嫁 (marries into a family: 嫁给他) and a man 娶 (takes a wife: 娶她). 结婚 is neutral for both.',
            id: 'Dalam ungkapan tradisional perempuan 嫁 (menikah masuk keluarga suami: 嫁给他) dan laki-laki 娶 (memperistri: 娶她). 结婚 netral untuk keduanya.',
          },
          sentence: say(
            ['他', '明年', '要', '娶', '她', '。'],
            'He will marry her next year.',
            'Dia akan memperistrinya tahun depan.',
          ),
        },
        {
          kind: K.Compose,
          word: '心疼',
          model: say(
            ['看', '到', '妈妈', '这么', '累', '，', '我', '很', '心疼', '。'],
            'Seeing my mum so tired, my heart aches for her.',
            'Melihat ibu begitu lelah, aku merasa sangat iba.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['父母', '不', '应该', '逼', '孩子', '早', '一点儿', '结婚', '。'],
            'Parents shouldn’t push their children to marry early.',
            'Orang tua tidak seharusnya mendesak anak cepat menikah.',
          ),
          distractors: ['订婚', '亲密'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '弟弟', '吃', '饭', '怎么样', '？'],
            'How is your little brother with food?',
            'Bagaimana adikmu kalau makan?',
          ),
          options: [
            say(
              ['他', '这', '也', '不', '吃', '，', '那', '也', '不', '吃', '，', '妈妈', '很', '着急', '。'],
              'He won’t eat this or that, and Mum is worried.',
              'Dia ini tidak mau, itu tidak mau, ibu cemas.',
            ),
            say(['他', '在', '图书馆', '。'], 'He’s in the library.', 'Dia di perpustakaan.'),
            say(['他', '明天', '坐', '飞机', '。'], 'He flies tomorrow.', 'Dia naik pesawat besok.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['舅舅', '侄子', '亲属', '喜事'] },
        { kind: K.Listen, word: '强迫', options: ['强迫', '墙', '抢'] },
        { kind: K.Match, words: ['温柔', '大方', '吵架', '淘气', '夸奖'] },
      ],
    },
  ],
};
