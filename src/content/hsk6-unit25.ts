import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** INTERVIEW is Rina's column on a young research team, the unit's main reading text. */
const INTERVIEW: Passage = {
  title: { en: 'Rice that fears no salt', id: 'Padi yang tidak takut garam' },
  lines: [
    {
      sentence: say(
        [
          '这',
          '周',
          '，',
          '我',
          '走',
          '进',
          '了',
          '北京',
          '一',
          '所',
          '大学',
          '的',
          '实验室',
          '，',
          '采访',
          '了',
          '一',
          '个',
          '年轻',
          '的',
          '科研',
          '团队',
          '。',
        ],
        'This week I walked into a lab at a Beijing university and interviewed a young research team.',
        'Minggu ini aku masuk ke laboratorium sebuah universitas di Beijing dan mewawancarai sebuah tim peneliti muda.',
      ),
    },
    {
      sentence: say(
        ['他们', '所', '研究', '的', '，', '是', '一', '种', '不', '怕', '盐', '的', '大米', '。'],
        "What they research is a kind of rice that doesn't fear salt.",
        'Yang mereka teliti adalah sejenis padi yang tidak takut garam.',
      ),
    },
    {
      sentence: say(
        [
          '海',
          '边',
          '有',
          '很',
          '多',
          '土地',
          '，',
          '因为',
          '水',
          '里',
          '的',
          '盐',
          '太',
          '多',
          '，',
          '种',
          '不',
          '了_liao',
          '粮食',
          '。',
        ],
        "There's a lot of land by the sea where grain can't be grown because there's too much salt in the water.",
        'Ada banyak lahan di tepi laut yang tidak bisa ditanami bahan pangan karena airnya terlalu asin.',
      ),
    },
    {
      sentence: say(
        [
          '团队',
          '的',
          '负责人',
          '告诉',
          '我',
          '，',
          '十',
          '年',
          '前',
          '，',
          '大家',
          '都',
          '认为',
          '这个',
          '设想',
          '不',
          '可行',
          '。',
        ],
        "The team's leader told me that ten years ago everyone thought the idea wasn't feasible.",
        'Ketua tim mengatakan bahwa sepuluh tahun lalu semua orang menganggap gagasan ini tidak layak.',
      ),
    },
    {
      sentence: say(
        [
          '他们',
          '先',
          '提出',
          '了',
          '一',
          '个',
          '假设',
          '，',
          '有些',
          '大米',
          '的',
          '基因',
          '里',
          '，',
          '可能',
          '藏',
          '着',
          '不',
          '怕',
          '盐',
          '的',
          '秘密',
          '。',
        ],
        'They first put forward a hypothesis that the genes of some rice might hide the secret of salt tolerance.',
        'Mereka lebih dulu mengajukan hipotesis bahwa di dalam gen beberapa jenis padi mungkin tersembunyi rahasia tahan garam.',
      ),
    },
    {
      sentence: say(
        [
          '前期',
          '的',
          '工作',
          '非常',
          '辛苦',
          '，',
          '他们',
          '到',
          '海',
          '边',
          '考察',
          '，',
          '采集',
          '了',
          '上',
          '千',
          '种',
          '大米',
          '。',
        ],
        'The early work was very hard: they did field trips to the coast and collected over a thousand kinds of rice.',
        'Pekerjaan tahap awal sangat berat; mereka meninjau ke tepi laut dan mengumpulkan lebih dari seribu jenis padi.',
      ),
    },
    {
      sentence: say(
        ['然后', '一', '步', '一', '步', '地', '验证', '，', '失败', '了', '一', '次', '又', '一', '次', '。'],
        'Then they tested step by step and failed again and again.',
        'Lalu mereka menguji selangkah demi selangkah, gagal berkali-kali.',
      ),
    },
    {
      sentence: say(
        ['直到', '五', '年', '前', '，', '研究', '才', '有', '了', '初步', '的', '突破', '。'],
        'Only five years ago did the research make its first breakthrough.',
        'Baru lima tahun lalu penelitian itu mendapat terobosan awal.',
      ),
    },
    {
      sentence: say(
        [
          '如今',
          '，',
          '他们',
          '所',
          '培育',
          '的',
          '新',
          '大米',
          '已经',
          '在',
          '海',
          '边',
          '的',
          '基地',
          '种',
          '了',
          '三',
          '年',
          '，',
          '产量',
          '的',
          '提高',
          '非常',
          '显著',
          '。',
        ],
        'Now the new rice they bred has been grown at the coastal base for three years, and the yield has risen remarkably.',
        'Kini padi baru yang mereka biakkan sudah ditanam di pangkalan tepi laut selama tiga tahun, dan hasil panennya meningkat dengan nyata.',
      ),
    },
    {
      sentence: say(
        ['这', '项', '成果', '已经', '申请', '了', '专利', '，', '很', '多', '人', '都', '觉得', '很', '惊人', '。'],
        'The result has been patented, and many people find it amazing.',
        'Hasil ini sudah diajukan patennya, dan banyak orang merasa takjub.',
      ),
    },
    {
      sentence: say(
        [
          '当然',
          '，',
          '也',
          '有',
          '人',
          '质疑',
          '新',
          '大米',
          '的',
          '味道',
          '，',
          '团队',
          '正在',
          '继续',
          '改进',
          '。',
        ],
        "Of course, some people question the new rice's taste, and the team is still improving it.",
        'Tentu ada juga yang mempertanyakan rasa padi baru itu, dan tim terus memperbaikinya.',
      ),
    },
    {
      sentence: say(
        [
          '离开',
          '实验室',
          '的',
          '时候',
          '，',
          '我',
          '想',
          '，',
          '科学',
          '的',
          '进步',
          '，',
          '无疑',
          '来自',
          '这样',
          '一',
          '次',
          '又',
          '一',
          '次',
          '的',
          '坚持',
          '。',
        ],
        'As I left the lab, I thought that scientific progress undoubtedly comes from persisting like this again and again.',
        'Saat meninggalkan laboratorium, aku berpikir kemajuan ilmu pengetahuan tidak diragukan lagi berasal dari ketekunan yang terus-menerus seperti ini.',
      ),
    },
  ],
};

/** LAB is Rina asking a researcher friend about their lab work (Li Ming works in an office, so not him), the unit's listening dialogue. */
const LAB: Passage = {
  title: { en: "A friend's lab", id: 'Laboratorium seorang teman' },
  lines: [
    {
      speaker: Character.Rina,
      sentence: say(
        ['你', '每', '天', '在', '实验室', '里', '都', '做', '些', '什么', '？'],
        'What do you do in the lab every day?',
        'Apa saja yang kamu lakukan di laboratorium setiap hari?',
      ),
    },
    {
      speaker: Character.Friend,
      sentence: say(
        ['我们', '在', '研究', '细胞', '，', '想', '知道', '一', '种', '蛋白质', '是', '怎么', '合成', '的', '。'],
        'We study cells. We want to know how a certain protein is synthesised.',
        'Kami meneliti sel, ingin tahu bagaimana sejenis protein disintesis.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['听', '起来', '很', '难', '，', '你们', '是', '怎么', '研究', '的', '？'],
        'Sounds hard. How do you study it?',
        'Kedengarannya sulit. Bagaimana cara kalian menelitinya?',
      ),
    },
    {
      speaker: Character.Friend,
      sentence: say(
        [
          '先',
          '从',
          '细胞',
          '里',
          '提取',
          '蛋白质',
          '，',
          '再',
          '用',
          '机器',
          '把',
          '图像',
          '放大',
          '几',
          '千',
          '倍',
          '来',
          '看',
          '。',
        ],
        'First we extract the protein from the cells, then use a machine to magnify the image thousands of times.',
        'Pertama kami mengekstrak protein dari sel, lalu memakai mesin untuk memperbesar gambarnya ribuan kali.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['现在', '有', '什么', '进展', '吗', '？'],
        'Have you made any progress?',
        'Sekarang ada kemajuan?',
      ),
    },
    {
      speaker: Character.Friend,
      sentence: say(
        [
          '上',
          '个',
          '月',
          '我们',
          '的',
          '推测',
          '得到',
          '了',
          '证实',
          '，',
          '我们',
          '的',
          '教授',
          '非常',
          '高兴',
          '。',
        ],
        'Last month our guess was confirmed, and my supervisor was very happy.',
        'Bulan lalu dugaan kami terbukti, dan pembimbingku sangat senang.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['太', '好', '了', '！', '这', '项', '研究', '以后', '有', '什么', '用', '处', '？'],
        'Great! What will this research be useful for?',
        'Bagus sekali! Penelitian ini nanti berguna untuk apa?',
      ),
    },
    {
      speaker: Character.Friend,
      sentence: say(
        ['如果', '成功', '了', '，', '有些', '遗传', '的', '疾病', '可能', '得以', '更', '早', '地', '发现', '。'],
        'If it succeeds, some inherited diseases may be detected earlier.',
        'Kalau berhasil, beberapa penyakit keturunan mungkin bisa ditemukan lebih awal.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '一定', '要', '把', '你', '写', '进', '我', '下', '周', '的', '文章', '里', '。'],
        "I've got to put you in next week's article.",
        'Aku harus menuliskanmu di artikelku minggu depan.',
      ),
    },
  ],
};

/** FOSSIL is the short story learners retell aloud. */
const FOSSIL: Passage = {
  title: { en: 'A new fossil', id: 'Fosil baru' },
  lines: [
    {
      sentence: say(
        ['一', '个', '考察', '团队', '去', '山', '里', '考察', '。'],
        'A survey team went into the mountains on a field trip.',
        'Sebuah tim peninjau pergi meninjau ke pegunungan.',
      ),
    },
    {
      sentence: say(
        ['他们', '在', '石头', '里', '发现', '了', '一', '块', '很', '小', '的', '化石', '。'],
        'They found a very small fossil in the rocks.',
        'Mereka menemukan sebuah fosil yang sangat kecil di dalam batu.',
      ),
    },
    {
      sentence: say(
        ['专家', '推测', '，', '这', '是', '一', '种', '以前', '没有', '人', '见', '过_guo', '的', '动物', '。'],
        'Experts guessed it was an animal nobody had seen before.',
        'Para ahli menduga ini sejenis hewan yang belum pernah dilihat orang.',
      ),
    },
    {
      sentence: say(
        ['经过', '一', '年', '的', '研究', '，', '他们', '证实', '了', '这个', '推测', '。'],
        'After a year of research, they confirmed the guess.',
        'Setelah setahun penelitian, mereka membuktikan dugaan itu.',
      ),
    },
    {
      sentence: say(
        ['最后', '，', '他们', '用', '发现', '化石', '的', '地方', '给', '这', '种', '动物', '命名', '。'],
        'In the end they named the animal after the place where the fossil was found.',
        'Akhirnya mereka menamai hewan itu dengan nama tempat fosil itu ditemukan.',
      ),
    },
  ],
};

/**
 * HSK6_UNIT25 visits a Beijing laboratory: Rina interviews a team of young
 * scientists breeding a new kind of rice, and a researcher friend explains their lab work.
 * It uses 2025 levels 1–5 plus the level-6 words of units 23–25 only.
 * Grammar: 〔六级 427〕 所. All text is original.
 */
export const HSK6_UNIT25: Unit = {
  id: 'hsk6-u25',
  level: 6,
  title: { en: 'Young scientists', id: 'Ilmuwan muda' },
  scene: {
    en: 'Rina interviews young scientists in a Beijing lab',
    id: 'Rina mewawancarai ilmuwan muda di sebuah laboratorium di Beijing',
  },
  goal: {
    en: 'I can talk about scientific research, from an idea to a breakthrough.',
    id: 'Saya bisa membicarakan penelitian ilmiah, dari ide sampai terobosan.',
  },
  emblem: '探索',
  lessons: [
    {
      id: 'hsk6-u25-l1',
      title: { en: 'From idea to proof', id: 'Dari gagasan ke bukti' },
      teaches: ['假设', '设想', '试图', '步骤', '前期', '初步', '可行', '验证', '证实', '推测'],
      exercises: [
        {
          kind: K.NewWord,
          word: '假设',
          example: say(
            ['科学', '家', '先', '提出', '一', '个', '假设', '，', '再', '去', '验证', '它', '。'],
            'Scientists first put forward a hypothesis and then test it.',
            'Ilmuwan lebih dulu mengajukan hipotesis, lalu mengujinya.',
          ),
          collocations: [say(['提出', '假设'], 'put forward a hypothesis', 'mengajukan hipotesis')],
        },
        {
          kind: K.NewWord,
          word: '设想',
          example: say(
            ['他', '设想', '以后', '建', '一', '个', '更', '大', '的', '实验室', '。'],
            'He imagines building a bigger lab one day.',
            'Dia membayangkan suatu hari membangun laboratorium yang lebih besar.',
          ),
        },
        { kind: K.ChooseMeaning, word: '设想', options: ['设想', '假设', '设计'] },
        {
          kind: K.NewWord,
          word: '试图',
          example: say(
            ['他', '试图', '说服', '大家', '，', '可是', '没有', '成功', '。'],
            "He tried to persuade everyone, but didn't succeed.",
            'Dia berusaha meyakinkan semua orang, tapi tidak berhasil.',
          ),
        },
        {
          kind: K.NewWord,
          word: '步骤',
          example: say(
            ['做', '实验', '要', '按照', '步骤', '，', '一', '步', '也', '不', '能', '少', '。'],
            "Experiments must follow the steps; you can't skip a single one.",
            'Eksperimen harus mengikuti langkah-langkahnya, tidak boleh ada yang terlewat.',
          ),
        },
        { kind: K.Listen, word: '步骤', options: ['步骤', '不足', '部分'] },
        {
          kind: K.NewWord,
          word: '前期',
          example: say(
            ['前期', '的', '准备', '工作', '花', '了', '半', '年', '。'],
            'The preliminary preparation took half a year.',
            'Persiapan tahap awal memakan waktu setengah tahun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '初步',
          example: say(
            ['研究', '有', '了', '初步', '的', '结果', '。'],
            'The research has some initial results.',
            'Penelitian itu sudah mendapat hasil awal.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['初步', '前期'],
          note: {
            en: '初步 describes how far something has got: first, not yet complete (初步的结果, 初步了解). 前期 names a time: the early stage of a project (前期工作).',
            id: '初步 menyatakan sejauh mana sesuatu berjalan: awal, belum lengkap (初步的结果, 初步了解). 前期 menyebut waktu: tahap awal suatu proyek (前期工作).',
          },
          sentence: say(
            ['我们', '对', '情况', '有', '了', '初步', '的', '了解', '。'],
            'We have a preliminary understanding of the situation.',
            'Kami punya pemahaman awal tentang situasinya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '可行',
          example: say(
            ['专家', '们', '认为', '这个', '方案', '是', '可行', '的', '。'],
            'The experts think this plan is feasible.',
            'Para ahli menganggap rencana ini layak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '验证',
          example: say(
            ['这个', '想法', '还', '需要', '验证', '。'],
            'This idea still needs to be tested.',
            'Gagasan ini masih perlu diuji.',
          ),
        },
        {
          kind: K.NewWord,
          word: '证实',
          example: say(
            ['新', '的', '研究', '证实', '了', '他', '的', '看法', '。'],
            'New research has confirmed his view.',
            'Penelitian baru membuktikan pandangannya.',
          ),
        },
        { kind: K.Listen, word: '证实', options: ['证实', '真实', '正式'] },
        {
          kind: K.NewWord,
          word: '推测',
          example: say(
            ['专家', '推测', '明年', '的', '产量', '会', '增加', '。'],
            "Experts infer that next year's output will rise.",
            'Para ahli memperkirakan hasil produksi tahun depan akan naik.',
          ),
        },
        {
          kind: K.Collocate,
          pairs: [
            ['提出', '假设'],
            ['按照', '步骤'],
            ['初步', '结果'],
            ['验证', '想法'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这个', '设想', '现在', '看来', '是', '可行', '的', '。'],
            'This idea now looks feasible.',
            'Gagasan ini sekarang tampak layak.',
          ),
          distractors: ['步骤', '推测'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['实验', '证实', '了', '他们', '的', '假设', '。'],
            'The experiment confirmed their hypothesis.',
            'Eksperimen itu membuktikan hipotesis mereka.',
          ),
          distractors: ['试图', '前期'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['你们', '的', '方案', '可行', '吗', '？'],
            'Is your plan feasible?',
            'Apakah rencana kalian layak?',
          ),
          options: [
            say(['我们', '喜欢', '喝', '茶', '。'], 'We like tea.', 'Kami suka teh.'),
            say(
              ['实验室', '在', '三', '楼', '。'],
              'The lab is on the third floor.',
              'Laboratoriumnya di lantai tiga.',
            ),
            say(
              ['初步', '看', '是', '可行', '的', '，', '还', '要', '再', '验证', '。'],
              'It looks feasible for now, but it still needs testing.',
              'Untuk sementara tampak layak, tapi masih perlu diuji.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['假设', '试图', '步骤', '推测'] },
      ],
    },
    {
      id: 'hsk6-u25-l2',
      title: { en: 'Inside a cell', id: 'Di dalam sel' },
      teaches: ['细胞', '基因', '遗传', '进化', '蛋白质', '维生素', '脂肪', '合成', '提取', '培育'],
      exercises: [
        {
          kind: K.NewWord,
          word: '细胞',
          example: say(
            ['人', '的', '身体', '是', '由', '很', '多', '细胞', '组成', '的', '。'],
            'The human body is made up of many cells.',
            'Tubuh manusia terdiri dari banyak sel.',
          ),
        },
        {
          kind: K.NewWord,
          word: '基因',
          example: say(
            ['长', '得', '高', '不', '高', '，', '跟', '基因', '有', '很', '大', '的', '关系', '。'],
            "Whether you're tall has a lot to do with your genes.",
            'Tinggi atau tidaknya seseorang sangat berkaitan dengan gen.',
          ),
        },
        {
          kind: K.NewWord,
          word: '遗传',
          example: say(
            ['他', '的', '眼睛', '像', '妈妈', '，', '是', '遗传', '的', '。'],
            "His eyes are like his mother's; it's inherited.",
            'Matanya mirip ibunya, itu keturunan.',
          ),
        },
        { kind: K.Listen, word: '遗传', options: ['遗传', '一起', '以前'] },
        {
          kind: K.NewWord,
          word: '进化',
          example: say(
            ['动物', '会', '慢', '慢', '进化', '，', '适应', '新', '的', '环境', '。'],
            'Animals slowly evolve to adapt to new environments.',
            'Hewan perlahan berevolusi untuk menyesuaikan diri dengan lingkungan baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '蛋白质',
          example: say(
            ['鸡蛋', '和', '牛奶', '里', '有', '很', '多', '蛋白质', '。'],
            'Eggs and milk have lots of protein.',
            'Telur dan susu mengandung banyak protein.',
          ),
        },
        {
          kind: K.NewWord,
          word: '维生素',
          example: say(
            ['多', '吃', '水果', '可以', '补充', '维生素', '。'],
            'Eating more fruit gives you more vitamins.',
            'Banyak makan buah bisa menambah vitamin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '脂肪',
          example: say(
            ['油', '炸', '的', '东西', '脂肪', '太', '多', '，', '少', '吃', '一点儿', '。'],
            'Fried food has too much fat; eat less of it.',
            'Makanan gorengan terlalu banyak lemak, kurangi sedikit.',
          ),
        },
        { kind: K.ChooseMeaning, word: '脂肪', options: ['脂肪', '维生素', '蛋白质'] },
        {
          kind: K.NewWord,
          word: '合成',
          example: say(
            ['植物', '可以', '利用', '阳光', '合成', '营养', '。'],
            'Plants can use sunlight to make nutrients.',
            'Tumbuhan bisa memanfaatkan sinar matahari untuk membuat zat gizi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '提取',
          example: say(
            ['科学', '家', '从', '植物', '里', '提取', '了', '一', '种', '药物', '。'],
            'Scientists extracted a drug from a plant.',
            'Ilmuwan mengekstrak sejenis obat dari tumbuhan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '培育',
          example: say(
            ['这个', '团队', '培育', '出', '了', '一', '种', '新', '的', '大米', '。'],
            'This team has bred a new kind of rice.',
            'Tim ini berhasil membiakkan jenis padi baru.',
          ),
          collocations: [say(['培育', '新', '品种'], 'breed a new variety', 'membiakkan varietas baru')],
        },
        { kind: K.Listen, word: '培育', options: ['培育', '陪伴', '配合'] },
        {
          kind: K.Collocate,
          pairs: [
            ['补充', '维生素'],
            ['培育', '品种'],
            ['提取', '药物'],
            ['遗传', '疾病'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '种', '病', '和', '基因', '有', '关系', '吗', '？'],
            'Is this illness related to genes?',
            'Apakah penyakit ini berkaitan dengan gen?',
          ),
          distractors: ['脂肪', '合成'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['他们', '从', '细胞', '里', '提取', '蛋白质', '。'],
            'They extract protein from cells.',
            'Mereka mengekstrak protein dari sel.',
          ),
          distractors: ['进化', '培育'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['最近', '我', '总是', '觉得', '很', '累', '。'],
            'I always feel tired lately.',
            'Akhir-akhir ini aku selalu merasa lelah.',
          ),
          options: [
            say(
              ['你', '多', '吃', '一点儿', '蔬菜', '水果', '，', '补充', '一下', '维生素', '吧', '。'],
              'Eat more fruit and vegetables and get some vitamins.',
              'Makanlah lebih banyak sayur dan buah, tambah vitamin.',
            ),
            say(
              ['细胞', '很', '小', '，', '看', '不见', '。'],
              "Cells are tiny; you can't see them.",
              'Sel sangat kecil, tidak kelihatan.',
            ),
            say(['我', '的', '电脑', '坏', '了', '。'], 'My computer is broken.', 'Komputerku rusak.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['细胞', '遗传', '进化', '合成'] },
      ],
    },
    {
      id: 'hsk6-u25-l3',
      title: { en: 'Exploring far and wide', id: 'Menjelajah jauh dan luas' },
      teaches: ['太空', '月球', '探索', '考察', '采集', '化石', '基地', '命名', '诞生', '模型'],
      exercises: [
        {
          kind: K.NewWord,
          word: '太空',
          example: say(
            ['人类', '一直', '想', '知道', '太空', '里', '有', '什么', '。'],
            "Humans have always wanted to know what's in outer space.",
            'Manusia selalu ingin tahu apa yang ada di luar angkasa.',
          ),
        },
        {
          kind: K.NewWord,
          word: '月球',
          example: say(
            ['月球', '离', '地球', '大约', '三', '十', '八', '万', '公里', '。'],
            'The moon is about 380,000 kilometres from Earth.',
            'Bulan berjarak sekitar 380.000 kilometer dari Bumi.',
          ),
        },
        { kind: K.ChooseMeaning, word: '月球', options: ['月球', '太空', '地球'] },
        {
          kind: K.NewWord,
          word: '探索',
          example: say(
            ['科学', '家', '们', '不断', '探索', '大自然', '的', '秘密', '。'],
            'Scientists keep exploring the secrets of nature.',
            'Para ilmuwan terus menjelajahi rahasia alam.',
          ),
        },
        { kind: K.Listen, word: '探索', options: ['探索', '讨论', '态度'] },
        {
          kind: K.NewWord,
          word: '考察',
          example: say(
            ['他们', '去', '海', '边', '考察', '了', '两', '个', '星期', '。'],
            'They spent two weeks on a field trip by the sea.',
            'Mereka meninjau ke tepi laut selama dua minggu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '采集',
          example: say(
            ['学生', '们', '在', '山', '上', '采集', '了', '很', '多', '植物', '。'],
            'The students collected lots of plants on the mountain.',
            'Para siswa mengumpulkan banyak tumbuhan di gunung.',
          ),
        },
        {
          kind: K.NewWord,
          word: '化石',
          example: say(
            ['博物馆', '里', '有', '很', '多', '动物', '的', '化石', '。'],
            'There are many animal fossils in the museum.',
            'Ada banyak fosil hewan di museum.',
          ),
        },
        {
          kind: K.NewWord,
          word: '基地',
          example: say(
            ['学校', '在', '乡村', '建', '了', '一', '个', '科研', '基地', '。'],
            'The university built a research base in the countryside.',
            'Universitas membangun pangkalan penelitian di pedesaan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '命名',
          example: say(
            ['这', '颗', '星星', '是', '用', '一', '位', '科学', '家', '的', '名字', '命名', '的', '。'],
            'This star was named after a scientist.',
            'Bintang ini dinamai dengan nama seorang ilmuwan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '诞生',
          example: say(
            ['很', '多', '伟大', '的', '发明', '都', '诞生', '在', '小', '小', '的', '实验室', '里', '。'],
            'Many great inventions were born in small labs.',
            'Banyak penemuan hebat lahir di laboratorium kecil.',
          ),
        },
        { kind: K.Listen, word: '诞生', options: ['诞生', '担心', '当时'] },
        {
          kind: K.NewWord,
          word: '模型',
          example: say(
            ['孩子', '们', '用', '纸', '做', '了', '一', '个', '月球', '的', '模型', '。'],
            'The children made a model of the moon out of paper.',
            'Anak-anak membuat model bulan dari kertas.',
          ),
        },
        {
          kind: K.Collocate,
          pairs: [
            ['探索', '太空'],
            ['采集', '植物'],
            ['科研', '基地'],
            ['做', '模型'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['他们', '到', '山', '里', '采集', '化石', '。'],
            'They went into the mountains to collect fossils.',
            'Mereka pergi ke pegunungan untuk mengumpulkan fosil.',
          ),
          distractors: ['诞生', '月球'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['人类', '一直', '在', '探索', '太空', '。'],
            'Humanity has always been exploring space.',
            'Manusia terus menjelajahi luar angkasa.',
          ),
          distractors: ['命名', '基地'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['这', '块', '化石', '是', '在', '哪儿', '发现', '的', '？'],
            'Where was this fossil found?',
            'Di mana fosil ini ditemukan?',
          ),
          options: [
            say(
              ['是', '一', '个', '考察', '团队', '在', '山', '里', '发现', '的', '。'],
              'A survey team found it in the mountains.',
              'Ditemukan oleh tim peninjau di pegunungan.',
            ),
            say(['我', '明天', '要', '去', '上课', '。'], 'I have class tomorrow.', 'Besok aku ada kuliah.'),
            say(['它', '很', '好吃', '。'], "It's delicious.", 'Rasanya enak.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['太空', '考察', '命名', '模型'] },
      ],
    },
    {
      id: 'hsk6-u25-l4',
      title: { en: 'A breakthrough', id: 'Sebuah terobosan' },
      teaches: ['突破', '进展', '惊人', '显著', '无疑', '得以', '认定', '质疑', '专利', '高新技术', '放大'],
      exercises: [
        {
          kind: K.NewWord,
          word: '突破',
          example: say(
            ['这', '项', '研究', '终于', '有', '了', '重大', '的', '突破', '。'],
            'This research has finally made a major breakthrough.',
            'Penelitian ini akhirnya mendapat terobosan besar.',
          ),
          collocations: [say(['取得', '突破'], 'make a breakthrough', 'meraih terobosan')],
        },
        {
          kind: K.NewWord,
          word: '进展',
          example: say(
            ['实验', '进展', '得', '很', '顺利', '。'],
            'The experiment is going very smoothly.',
            'Eksperimen berjalan dengan lancar.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['进展', '进步'],
          note: {
            en: '进展 is how a piece of work or an event moves forward (工作的进展, 进展顺利). 进步 is a person or society getting better (他的中文进步了).',
            id: '进展 adalah perkembangan suatu pekerjaan atau peristiwa (工作的进展, 进展顺利). 进步 adalah orang atau masyarakat menjadi lebih baik (他的中文进步了).',
          },
          sentence: say(
            ['这个', '月', '，', '研究', '有', '了', '新', '的', '进展', '。'],
            'This month the research has made new progress.',
            'Bulan ini penelitian mengalami kemajuan baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '惊人',
          example: say(
            ['这', '台', '机器', '的', '速度', '非常', '惊人', '。'],
            "This machine's speed is astonishing.",
            'Kecepatan mesin ini sangat mengejutkan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '显著',
          example: say(
            ['用', '了', '新', '方法', '以后', '，', '效果', '很', '显著', '。'],
            'After using the new method, the effect was remarkable.',
            'Setelah memakai cara baru, hasilnya sangat nyata.',
          ),
        },
        { kind: K.Listen, word: '显著', options: ['显著', '现在', '先生'] },
        {
          kind: K.NewWord,
          word: '无疑',
          example: say(
            ['这', '无疑', '是', '今年', '最', '重要', '的', '发现', '。'],
            'This is undoubtedly the most important discovery this year.',
            'Ini tidak diragukan lagi penemuan paling penting tahun ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '得以',
          example: say(
            ['有', '了', '大家', '的', '帮助', '，', '这个', '项目', '才', '得以', '完成', '。'],
            "Only with everyone's help could the project be finished.",
            'Berkat bantuan semua orang, proyek ini baru bisa selesai.',
          ),
        },
        {
          kind: K.NewWord,
          word: '认定',
          example: say(
            ['他', '认定', '自己', '的', '方向', '是', '对', '的', '。'],
            'He firmly believes his direction is right.',
            'Dia yakin arahnya benar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '质疑',
          example: say(
            ['有的', '专家', '质疑', '这个', '结论', '。'],
            'Some experts question this conclusion.',
            'Beberapa ahli mempertanyakan kesimpulan ini.',
          ),
        },
        { kind: K.ChooseMeaning, word: '质疑', options: ['质疑', '认定', '证实'] },
        {
          kind: K.NewWord,
          word: '专利',
          example: say(
            ['这个', '发明', '已经', '申请', '了', '专利', '。'],
            'A patent has been applied for this invention.',
            'Penemuan ini sudah diajukan patennya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '高新技术',
          example: say(
            ['这', '座', '城市', '在', '大力', '发展', '高新技术', '。'],
            'This city is vigorously developing high technology.',
            'Kota ini gencar mengembangkan teknologi tinggi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '放大',
          example: say(
            ['把', '照片', '放大', '一点儿', '，', '就', '能', '看', '清楚', '了', '。'],
            'Enlarge the photo a bit and you can see clearly.',
            'Perbesar sedikit fotonya, maka akan terlihat jelas.',
          ),
        },
        {
          kind: K.Collocate,
          pairs: [
            ['取得', '突破'],
            ['申请', '专利'],
            ['效果', '显著'],
            ['放大', '照片'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '无疑', '是', '一', '个', '惊人', '的', '突破', '。'],
            'This is undoubtedly an astonishing breakthrough.',
            'Ini tidak diragukan lagi terobosan yang mengejutkan.',
          ),
          distractors: ['质疑', '专利'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['研究', '最近', '有', '什么', '进展', '？'],
            'What progress has the research made recently?',
            'Kemajuan apa yang dicapai penelitian akhir-akhir ini?',
          ),
          distractors: ['显著', '认定'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['有', '人', '质疑', '你们', '的', '结果', '，', '你', '怎么', '看', '？'],
            'Some people question your results. What do you think?',
            'Ada yang mempertanyakan hasil kalian, bagaimana pendapatmu?',
          ),
          options: [
            say(
              ['我', '觉得', '这', '件', '衣服', '很', '好看', '。'],
              'I think this outfit looks nice.',
              'Menurutku baju ini bagus.',
            ),
            say(
              ['质疑', '很', '正常', '，', '我们', '会', '再', '验证', '一', '次', '。'],
              "Questions are normal; we'll test it again.",
              'Pertanyaan itu wajar, kami akan mengujinya sekali lagi.',
            ),
            say(
              ['实验室', '离', '我', '家', '很', '远', '。'],
              'The lab is far from my home.',
              'Laboratoriumnya jauh dari rumahku.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['惊人', '无疑', '得以', '高新技术'] },
      ],
    },
    {
      id: 'hsk6-u25-l5',
      title: { en: 'Reading: rice that fears no salt', id: 'Membaca: padi yang tidak takut garam' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: INTERVIEW },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔六级 427〕 所 + verb: what someone …s', id: '〔六级 427〕 所 + kata kerja: apa yang …' },
            pattern: '名词 / 代词 + 所 + 动词 + 的（+ 名词）',
            rule: {
              en: "所 goes before a verb in a 的 phrase to mark the thing that is the verb's object: 他们所研究的 “what they research”, 人们所熟悉的故事 “the story people know”. Leaving 所 out keeps the meaning; 所 makes the sentence more formal and is common in writing.",
              id: '所 diletakkan sebelum kata kerja dalam frasa 的 untuk menandai hal yang menjadi objek kata kerja itu: 他们所研究的 “yang mereka teliti”, 人们所熟悉的故事 “cerita yang dikenal orang”. Tanpa 所 artinya sama; 所 membuat kalimat lebih formal dan sering dipakai dalam tulisan.',
            },
            examples: [
              say(
                ['他们', '所', '研究', '的', '，', '是', '一', '种', '不', '怕', '盐', '的', '大米', '。'],
                "What they research is a kind of rice that doesn't fear salt.",
                'Yang mereka teliti adalah sejenis padi yang tidak takut garam.',
              ),
              say(
                ['这', '是', '我们', '所', '知道', '的', '全部', '情况', '。'],
                'This is everything we know.',
                'Ini seluruh keadaan yang kami ketahui.',
              ),
              say(
                ['你', '所', '看', '到', '的', '只是', '一', '部分', '。'],
                'What you see is only a part.',
                'Yang kamu lihat hanya sebagian.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: INTERVIEW,
          question: {
            prompt: say(
              ['这个', '团队', '研究', '的', '是', '什么', '？'],
              'What does this team research?',
              'Apa yang diteliti tim ini?',
            ),
            options: [
              say(['太空', '里', '的', '植物'], 'Plants in space', 'Tumbuhan di luar angkasa'),
              say(['不', '怕', '盐', '的', '大米'], "Rice that doesn't fear salt", 'Padi yang tidak takut garam'),
              say(['海', '里', '的', '动物'], 'Sea animals', 'Hewan laut'),
              say(['新', '的', '维生素'], 'A new vitamin', 'Vitamin baru'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: INTERVIEW,
          question: {
            prompt: say(
              ['十', '年', '前', '，', '大家', '怎么', '看', '他们', '的', '设想', '？'],
              'Ten years ago, what did people think of their idea?',
              'Sepuluh tahun lalu, bagaimana orang memandang gagasan mereka?',
            ),
            options: [
              say(['认为', '不', '可行'], "They thought it wasn't feasible", 'Menganggapnya tidak layak'),
              say(['非常', '支持'], 'They strongly supported it', 'Sangat mendukung'),
              say(['觉得', '很', '惊人'], 'They found it amazing', 'Merasa takjub'),
              say(['没有', '人', '知道'], 'Nobody knew about it', 'Tidak ada yang tahu'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: INTERVIEW,
          question: {
            prompt: say(
              ['前期', '的', '工作', '是', '怎样', '的', '？'],
              'What was the early work like?',
              'Seperti apa pekerjaan tahap awalnya?',
            ),
            options: [
              say(['很', '轻松'], 'Very easy', 'Sangat santai'),
              say(['只_zhi', '在', '实验室', '里', '做'], 'Done only in the lab', 'Hanya dikerjakan di laboratorium'),
              say(
                ['去', '海', '边', '考察', '，', '采集', '大米'],
                'Field trips to the coast collecting rice',
                'Meninjau ke tepi laut dan mengumpulkan padi',
              ),
              say(['花', '了', '一', '个', '月'], 'It took a month', 'Memakan waktu sebulan'),
            ],
            answer: 2,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: INTERVIEW,
          question: {
            prompt: say(
              ['根据', '文章', '，', '下面', '哪个', '是', '对', '的', '？'],
              'According to the text, which is correct?',
              'Menurut teks, mana yang benar?',
            ),
            options: [
              say(
                ['新', '大米', '还', '没有', '种', '过_guo'],
                'The new rice has never been planted',
                'Padi baru belum pernah ditanam',
              ),
              say(
                ['大家', '都', '喜欢', '新', '大米', '的', '味道'],
                "Everyone likes the new rice's taste",
                'Semua orang suka rasa padi baru itu',
              ),
              say(
                ['研究', '一', '开始', '就', '成功', '了'],
                'The research succeeded from the start',
                'Penelitian berhasil sejak awal',
              ),
              say(
                ['新', '大米', '的', '产量', '提高', '得', '很', '显著'],
                "The new rice's yield has risen remarkably",
                'Hasil panen padi baru meningkat dengan nyata',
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
                '他们',
                '先',
                '提出',
                '了',
                '一',
                '个',
                '假设',
                '，',
                '然后',
                '一',
                '步',
                '一',
                '步',
                '地',
                '验证',
                '。',
              ],
              'They first put forward a hypothesis and then tested it step by step.',
              'Mereka lebih dulu mengajukan hipotesis, lalu mengujinya selangkah demi selangkah.',
            ),
            say(
              [
                '五',
                '年',
                '前',
                '，',
                '研究',
                '有',
                '了',
                '突破',
                '，',
                '这',
                '项',
                '成果',
                '无疑',
                '非常',
                '重要',
                '。',
              ],
              'Five years ago the research made a breakthrough; the result is undoubtedly very important.',
              'Lima tahun lalu penelitian itu mendapat terobosan; hasil ini tidak diragukan lagi sangat penting.',
            ),
          ],
          gaps: [
            { line: 0, index: 6, options: ['假设', '模型', '专利', '基地'] },
            { line: 0, index: 14, options: ['验证', '命名', '遗传', '放大'] },
            { line: 1, index: 7, options: ['突破', '化石', '细胞', '步骤'] },
            { line: 1, index: 12, options: ['无疑', '初步', '惊人', '前期'] },
          ],
        },
      ],
    },
    {
      id: 'hsk6-u25-l6',
      title: { en: "Listening: a friend's lab", id: 'Mendengar: laboratorium seorang teman' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: LAB,
          question: {
            prompt: say(
              ['丽娜', '的', '朋友', '在', '实验室', '里', '研究', '什么', '？'],
              "What does Rina's friend research in the lab?",
              'Apa yang diteliti teman Rina di laboratorium?',
            ),
            options: [
              say(['化石'], 'Fossils', 'Fosil'),
              say(['太空'], 'Outer space', 'Luar angkasa'),
              say(['细胞', '和', '蛋白质'], 'Cells and proteins', 'Sel dan protein'),
              say(['大米'], 'Rice', 'Padi'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: LAB,
          question: {
            prompt: say(
              ['上', '个', '月', '发生', '了', '什么', '？'],
              'What happened last month?',
              'Apa yang terjadi bulan lalu?',
            ),
            options: [
              say(['他们', '的', '推测', '得到', '了', '证实'], 'Their guess was confirmed', 'Dugaan mereka terbukti'),
              say(['实验', '失败', '了'], 'The experiment failed', 'Eksperimennya gagal'),
              say(['朋友', '换', '了', '教授'], 'The friend changed supervisors', 'Temannya berganti pembimbing'),
              say(['机器', '坏', '了'], 'The machine broke', 'Mesinnya rusak'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: LAB,
          question: {
            prompt: say(
              ['这', '项', '研究', '以后', '有', '什么', '用', '处', '？'],
              'What will the research be useful for?',
              'Penelitian ini nanti berguna untuk apa?',
            ),
            options: [
              say(['培育', '新', '的', '大米'], 'Breeding new rice', 'Membiakkan padi baru'),
              say(
                ['更', '早', '发现', '一些', '遗传', '的', '疾病'],
                'Detecting some inherited diseases earlier',
                'Menemukan beberapa penyakit keturunan lebih awal',
              ),
              say(
                ['让', '人', '们', '去', '月球', '生活'],
                'Letting people live on the moon',
                'Membuat orang tinggal di bulan',
              ),
              say(['做', '更', '好吃', '的', '饭'], 'Making tastier food', 'Membuat makanan lebih enak'),
            ],
            answer: 1,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['一', '个', '团队', '想', '培育', '不', '怕', '盐', '的', '大米', '。'],
              "A team wanted to breed rice that doesn't fear salt.",
              'Sebuah tim ingin membiakkan padi yang tidak takut garam.',
            ),
            say(
              ['他们', '先', '提出', '了', '一', '个', '假设', '。'],
              'First they put forward a hypothesis.',
              'Mereka lebih dulu mengajukan hipotesis.',
            ),
            say(
              ['他们', '到', '海', '边', '考察', '，', '采集', '了', '很', '多', '大米', '。'],
              'They went to the coast and collected lots of rice.',
              'Mereka meninjau ke tepi laut dan mengumpulkan banyak padi.',
            ),
            say(
              ['失败', '了', '很', '多', '次', '以后', '，', '研究', '有', '了', '突破', '。'],
              'After many failures, the research made a breakthrough.',
              'Setelah gagal berkali-kali, penelitian mendapat terobosan.',
            ),
            say(
              ['新', '大米', '在', '海', '边', '的', '基地', '种', '了', '三', '年', '。'],
              'The new rice was grown at the coastal base for three years.',
              'Padi baru ditanam di pangkalan tepi laut selama tiga tahun.',
            ),
          ],
          hint: { en: 'Put the research story in order.', id: 'Urutkan cerita penelitian itu.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['科学', '的', '进步', '来自', '一', '次', '又', '一', '次', '的', '坚持', '。'],
            'Scientific progress comes from persisting again and again.',
            'Kemajuan ilmu pengetahuan berasal dari ketekunan yang terus-menerus.',
          ),
        },
      ],
    },
    {
      id: 'hsk6-u25-l7',
      title: { en: 'Writing: a discovery I admire', id: 'Menulis: penemuan yang kukagumi' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['很', '多', '伟大', '的', '发明', '都', '诞生', '在', '小', '小', '的', '实验室', '里', '。'],
              'Many great inventions were born in small labs.',
              'Banyak penemuan hebat lahir di laboratorium kecil.',
            ),
            say(
              [
                '科学',
                '家',
                '们',
                '常常',
                '要',
                '失败',
                '很',
                '多',
                '次',
                '，',
                '才',
                '能',
                '有',
                '一点儿',
                '进展',
                '。',
              ],
              'Scientists often fail many times before making a little progress.',
              'Ilmuwan sering harus gagal berkali-kali baru mendapat sedikit kemajuan.',
            ),
            say(
              ['有', '时候', '，', '别人', '还', '会', '质疑', '他们', '的', '想法', '。'],
              'Sometimes others question their ideas.',
              'Kadang orang lain juga mempertanyakan gagasan mereka.',
            ),
            say(
              ['可是', '他们', '没有', '放弃', '，', '一直', '坚持', '做', '实验', '。'],
              "But they don't give up and keep doing experiments.",
              'Tetapi mereka tidak menyerah dan terus melakukan eksperimen.',
            ),
            say(
              ['最后', '，', '他们', '的', '假设', '得到', '了', '证实', '。'],
              'In the end their hypothesis is confirmed.',
              'Akhirnya hipotesis mereka terbukti.',
            ),
            say(
              ['我们', '今天', '的', '生活', '，', '无疑', '离', '不', '开', '他们', '的', '努力', '。'],
              'Our lives today undoubtedly depend on their efforts.',
              'Kehidupan kita hari ini tidak diragukan lagi tak lepas dari usaha mereka.',
            ),
          ],
          removed: [2, 3],
          extra: [
            say(
              ['鸡蛋', '和', '牛奶', '里', '有', '很', '多', '蛋白质', '。'],
              'Eggs and milk have lots of protein.',
              'Telur dan susu mengandung banyak protein.',
            ),
          ],
        },
        { kind: K.Retell, passage: FOSSIL, keywords: ['考察', '化石', '推测', '证实', '命名'] },
        {
          kind: K.Compose,
          word: '探索',
          model: say(
            ['我', '很', '想', '去', '太空', '探索', '新', '的', '世界', '。'],
            'I really want to explore new worlds in space.',
            'Aku sangat ingin menjelajahi dunia baru di luar angkasa.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write about a scientific discovery or invention you admire: what it is, how it came about, and how it has changed life. Write at least 150 characters.',
            id: 'Tulis tentang penemuan ilmiah atau penciptaan yang kamu kagumi: apa itu, bagaimana asal-usulnya, dan bagaimana ia mengubah kehidupan. Tulis minimal 150 karakter.',
          },
          minChars: 150,
          targets: ['突破', '证实', '无疑'],
          checklist: [
            {
              en: 'I named the discovery and said what it is.',
              id: 'Aku menyebutkan penemuannya dan menjelaskan apa itu.',
            },
            {
              en: 'I described how it came about (先… 然后… 最后…).',
              id: 'Aku menjelaskan asal-usulnya (先… 然后… 最后…).',
            },
            {
              en: "I said how it has changed people's lives.",
              id: 'Aku menyebutkan bagaimana ia mengubah kehidupan orang.',
            },
            { en: 'I used 所 at least once.', id: 'Aku memakai 所 minimal sekali.' },
          ],
          model: [
            say(
              [
                '我',
                '最',
                '欣赏',
                '的',
                '科学',
                '发现',
                '，',
                '是',
                '一',
                '种',
                '从',
                '植物',
                '里',
                '提取',
                '的',
                '药',
                '。',
              ],
              'The scientific discovery I admire most is a medicine extracted from a plant.',
              'Penemuan ilmiah yang paling kukagumi adalah obat yang diekstrak dari tumbuhan.',
            ),
            say(
              [
                '很',
                '久',
                '以前',
                '，',
                '人',
                '们',
                '就',
                '发现',
                '有',
                '一',
                '种',
                '植物',
                '可以',
                '治疗',
                '一',
                '种',
                '很',
                '严重',
                '的',
                '疾病',
                '。',
              ],
              'Long ago people found that a certain plant could treat a serious disease.',
              'Sejak dulu orang menemukan bahwa sejenis tumbuhan bisa mengobati penyakit yang sangat serius.',
            ),
            say(
              [
                '科学',
                '家',
                '根据',
                '这个',
                '现象',
                '提出',
                '了',
                '一',
                '个',
                '假设',
                '，',
                '这',
                '种',
                '植物',
                '里',
                '可能',
                '有',
                '一',
                '种',
                '特别',
                '的',
                '成分',
                '。',
              ],
              'Scientists put forward a hypothesis from this: the plant might contain a special ingredient.',
              'Ilmuwan mengajukan hipotesis berdasarkan fenomena ini, bahwa tumbuhan itu mungkin mengandung zat khusus.',
            ),
            say(
              [
                '他们',
                '试',
                '了',
                '很',
                '多',
                '方法',
                '，',
                '终于',
                '把',
                '这',
                '种',
                '成分',
                '提取',
                '了',
                '出来',
                '，',
                '假设',
                '得到',
                '了',
                '证实',
                '。',
              ],
              'They tried many methods, finally extracted the ingredient, and the hypothesis was confirmed.',
              'Mereka mencoba banyak cara, akhirnya berhasil mengekstrak zat itu, dan hipotesisnya terbukti.',
            ),
            say(
              [
                '这',
                '是',
                '医学',
                '上',
                '一',
                '次',
                '重大',
                '的',
                '突破',
                '，',
                '很',
                '多',
                '病人',
                '的',
                '生命',
                '得以',
                '保护',
                '。',
              ],
              "It was a major breakthrough in medicine, and many patients' lives were protected.",
              'Itu terobosan besar di bidang kedokteran, dan nyawa banyak pasien bisa terlindungi.',
            ),
            say(
              [
                '我们',
                '今天',
                '所',
                '享受',
                '的',
                '健康',
                '生活',
                '，',
                '无疑',
                '和',
                '这些',
                '科学',
                '家',
                '有',
                '很',
                '大',
                '的',
                '关系',
                '。',
              ],
              'The healthy lives we enjoy today undoubtedly owe a great deal to these scientists.',
              'Kehidupan sehat yang kita nikmati hari ini tidak diragukan lagi sangat berkaitan dengan para ilmuwan itu.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk6-u25-l8',
      title: { en: 'Review: young scientists', id: 'Ulasan: ilmuwan muda' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '突破', options: ['突破', '进展', '专利'] },
        { kind: K.Listen, word: '基因', options: ['基因', '机会', '经济'] },
        {
          kind: K.Collocate,
          pairs: [
            ['提出', '假设'],
            ['补充', '维生素'],
            ['探索', '太空'],
            ['申请', '专利'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['进展', '进步'],
          note: {
            en: '进展 is how a piece of work or an event moves forward (工作的进展, 进展顺利). 进步 is a person or society getting better (他的中文进步了).',
            id: '进展 adalah perkembangan suatu pekerjaan atau peristiwa (工作的进展, 进展顺利). 进步 adalah orang atau masyarakat menjadi lebih baik (他的中文进步了).',
          },
          sentence: say(
            ['一', '年', '来', '，', '她', '的', '中文', '进步', '了', '很', '多', '。'],
            'Over the year, her Chinese has improved a lot.',
            'Selama setahun, bahasa Mandarinnya banyak berkembang.',
          ),
        },
        {
          kind: K.Compose,
          word: '可行',
          model: say(
            ['我', '觉得', '这个', '计划', '是', '可行', '的', '。'],
            'I think this plan is feasible.',
            'Menurutku rencana ini layak.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '是', '我们', '所', '知道', '的', '全部', '情况', '。'],
            'This is everything we know.',
            'Ini seluruh keadaan yang kami ketahui.',
          ),
          distractors: ['显著', '采集'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你们', '的', '研究', '有', '什么', '进展', '吗', '？'],
            'Has your research made any progress?',
            'Apakah penelitian kalian ada kemajuan?',
          ),
          options: [
            say(['我们', '的', '实验室', '很', '大', '。'], 'Our lab is big.', 'Laboratorium kami besar.'),
            say(
              ['我', '不', '喜欢', '吃', '脂肪', '多', '的', '东西', '。'],
              "I don't like fatty food.",
              'Aku tidak suka makanan berlemak.',
            ),
            say(
              ['有', '，', '我们', '有', '了', '初步', '的', '结果', '。'],
              'Yes, we have some preliminary results.',
              'Ada, kami sudah mendapat hasil awal.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['蛋白质', '维生素', '月球', '化石'] },
        { kind: K.Listen, word: '提取', options: ['提取', '培育', '设想'] },
        { kind: K.Match, words: ['前期', '可行', '基地', '诞生'] },
      ],
    },
  ],
};
