import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** FLU is a news report on the winter flu season, the unit's main reading text. */
const FLU: Passage = {
  title: { en: 'Flu season: what the doctors say', id: 'Musim flu: kata dokter' },
  lines: [
    {
      sentence: say(
        [
          '据',
          '北京',
          '卫生',
          '部门',
          '介绍',
          '，',
          '进入',
          '冬天',
          '以后',
          '，',
          '流感',
          '患者',
          '明显',
          '增加',
          '。',
        ],
        'According to Beijing’s health department, flu patients have risen sharply since winter began.',
        'Menurut dinas kesehatan Beijing, pasien flu meningkat tajam sejak musim dingin.',
      ),
    },
    {
      sentence: say(
        ['很', '多', '医院', '的', '内科', '和', '儿科', '每', '天', '都', '有', '很', '多', '病人', '。'],
        'Internal medicine and paediatrics at many hospitals are busy every day.',
        'Bagian penyakit dalam dan anak di banyak rumah sakit ramai setiap hari.',
      ),
    },
    {
      sentence: say(
        [
          '专家',
          '表示',
          '，',
          '流感',
          '是',
          '由',
          '病毒',
          '引起',
          '的',
          '传染病',
          '，',
          '主要',
          '通过',
          '空气',
          '传播',
          '。',
        ],
        'Experts say flu is an infectious disease caused by a virus and spread mainly through the air.',
        'Para ahli menyatakan flu adalah penyakit menular akibat virus yang menyebar terutama lewat udara.',
      ),
    },
    {
      sentence: say(
        [
          '它',
          '常见',
          '的',
          '症状',
          '有',
          '发烧',
          '，',
          '嗓子',
          '疼',
          '和',
          '身体',
          '不适',
          '，',
          '有的',
          '人',
          '还',
          '会',
          '恶心',
          '。',
        ],
        'Common symptoms are fever, a sore throat and feeling unwell; some people also feel sick.',
        'Gejala umumnya demam, sakit tenggorokan dan tidak enak badan; sebagian orang juga mual.',
      ),
    },
    {
      sentence: say(
        ['老人', '和', '孩子', '的', '免疫', '能力', '比较', '差', '，', '发病', '以后', '容易', '引起', '肺炎', '。'],
        'Older people and children have weaker immunity and can develop pneumonia.',
        'Orang tua dan anak-anak kekebalannya lebih lemah dan mudah terkena radang paru-paru.',
      ),
    },
    {
      sentence: say(
        ['专家', '提醒', '，', '除非', '症状', '特别', '严重', '，', '才', '需要', '去', '大', '医院', '。'],
        'Experts advise going to a big hospital only if symptoms are very serious.',
        'Para ahli mengingatkan, hanya jika gejalanya sangat berat baru perlu ke rumah sakit besar.',
      ),
    },
    {
      sentence: say(
        [
          '一般',
          '情况',
          '下',
          '，',
          '可以',
          '先',
          '去',
          '社区',
          '医院',
          '看病',
          '，',
          '这样',
          '又',
          '快',
          '又',
          '方便',
          '。',
        ],
        'Usually you can go to a community clinic first, which is quick and convenient.',
        'Biasanya cukup ke klinik lingkungan dulu, lebih cepat dan praktis.',
      ),
    },
    {
      sentence: say(
        ['医生', '开', '的', '药', '要', '按照', '说明书', '服用', '，', '不要', '自己', '随便', '吃', '药', '。'],
        'Take prescribed medicine as the leaflet says; don’t take drugs as you please.',
        'Minum obat dari dokter sesuai petunjuk; jangan sembarangan minum obat sendiri.',
      ),
    },
    {
      sentence: say(
        ['除非', '医生', '同意', '，', '否则', '不要', '自己', '停', '药', '。'],
        'Don’t stop taking medicine unless the doctor agrees.',
        'Jangan berhenti minum obat kecuali dokter setuju.',
      ),
    },
    {
      sentence: say(
        ['另外', '，', '要', '经常', '洗', '手', '，', '常用', '的', '东西', '可以', '用', '酒精', '消毒', '。'],
        'Also, wash your hands often and disinfect everyday things with alcohol.',
        'Selain itu, sering cuci tangan dan disinfeksi barang yang sering dipakai dengan alkohol.',
      ),
    },
    {
      sentence: say(
        [
          '坚持',
          '锻炼',
          '，',
          '好好',
          '休息',
          '，',
          '身心',
          '健康',
          '，',
          '才',
          '能',
          '更',
          '好',
          '地_di',
          '防止',
          '感染',
          '。',
        ],
        'Keep exercising and rest well; a healthy body and mind are the best guard against infection.',
        'Tetap berolahraga dan istirahat cukup; jiwa raga yang sehat paling ampuh mencegah infeksi.',
      ),
    },
    {
      sentence: say(
        ['卫生', '部门', '表示', '，', '今年', '会', '继续', '做', '好', '流感', '的', '防治', '工作', '。'],
        'The health department says it will keep up its flu prevention and treatment work this year.',
        'Dinas kesehatan menyatakan akan terus menjalankan upaya pencegahan dan pengobatan flu tahun ini.',
      ),
    },
  ],
};

/** SICK is Rina taking a feverish Li Ming to hospital, the unit's listening dialogue. */
const SICK: Passage = {
  title: { en: 'Li Ming has a fever', id: 'Li Ming demam' },
  lines: [
    {
      speaker: Character.Rina,
      sentence: say(
        ['李明', '，', '你', '脸色', '很', '不', '好', '，', '怎么', '了', '？'],
        'Li Ming, you look awful. What’s wrong?',
        'Li Ming, wajahmu pucat sekali. Kenapa?',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        [
          '我',
          '从',
          '昨天',
          '晚上',
          '开始',
          '发烧',
          '，',
          '嗓子',
          '也',
          '肿',
          '了',
          '，',
          '还',
          '有点儿',
          '恶心',
          '。',
        ],
        'I’ve had a fever since last night, my throat is swollen and I feel a bit sick.',
        'Aku demam sejak semalam, tenggorokanku bengkak dan agak mual.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(['你', '量', '体温', '了', '吗', '？'], 'Did you take your temperature?', 'Sudah ukur suhu badan?'),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['量', '了', '，', '三', '十', '九', '度', '，', '头', '也', '很', '晕', '。'],
        'Yes, thirty-nine degrees, and my head is spinning.',
        'Sudah, tiga puluh sembilan derajat, kepalaku juga pusing.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['这么', '高', '！', '除非', '马上', '去', '医院', '，', '不然', '会', '越', '来', '越', '严重', '。'],
        'That high! Unless you go to hospital now, it’ll get worse.',
        'Tinggi sekali! Kalau tidak segera ke rumah sakit, bisa makin parah.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['好', '吧', '，', '你', '能', '陪', '我', '去', '吗', '？'],
        'All right. Can you come with me?',
        'Baiklah, kamu bisa menemaniku?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['当然', '。', '我们', '去', '学校', '旁边', '的', '医院', '，', '先', '看', '内科', '。'],
        'Of course. Let’s go to the hospital next to campus, to internal medicine first.',
        'Tentu. Kita ke rumah sakit dekat kampus, ke bagian penyakit dalam dulu.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['医生', '会', '不', '会', '让', '我', '打针', '？', '我', '特别', '怕', '打针', '。'],
        'Will the doctor give me an injection? I really hate injections.',
        'Apakah dokter akan menyuntikku? Aku sangat takut disuntik.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['别', '怕', '，', '听', '医生', '的', '，', '早', '一点儿', '看病', '，', '早', '一点儿', '康复', '。'],
        'Don’t be scared. Do what the doctor says; the sooner you go, the sooner you’ll recover.',
        'Jangan takut. Ikuti dokter; makin cepat berobat, makin cepat pulih.',
      ),
    },
    {
      speaker: Character.Li,
      sentence: say(
        ['谢谢', '你', '，', '丽娜', '，', '你', '真', '是', '我', '的', '好', '朋友', '。'],
        'Thank you, Rina. You’re a real friend.',
        'Terima kasih, Rina. Kamu benar-benar sahabatku.',
      ),
    },
  ],
};

/** CLINIC is the short story learners retell aloud. */
const CLINIC: Passage = {
  title: { en: 'A trip to the clinic', id: 'Ke klinik' },
  lines: [
    {
      sentence: say(
        ['李明', '发烧', '了', '，', '还', '有', '很', '多', '别的', '症状', '。'],
        'Li Ming had a fever and many other symptoms.',
        'Li Ming demam dan punya banyak gejala lain.',
      ),
    },
    {
      sentence: say(
        ['他', '嗓子', '疼', '，', '头', '也', '很', '晕', '。'],
        'His throat hurt and his head was spinning.',
        'Tenggorokannya sakit dan kepalanya pusing.',
      ),
    },
    {
      sentence: say(
        ['丽娜', '陪', '他', '去', '医院', '看', '了', '内科', '。'],
        'Rina took him to the internal medicine department.',
        'Rina menemaninya ke bagian penyakit dalam.',
      ),
    },
    {
      sentence: say(
        ['医生', '给', '他', '开', '了', '药', '，', '让', '他', '按时', '服用', '。'],
        'The doctor prescribed medicine and told him to take it on time.',
        'Dokter memberinya obat dan menyuruhnya meminumnya tepat waktu.',
      ),
    },
    {
      sentence: say(
        ['休息', '了', '几', '天', '，', '李明', '很', '快', '就', '康复', '了', '。'],
        'After a few days’ rest, Li Ming soon recovered.',
        'Setelah istirahat beberapa hari, Li Ming cepat pulih.',
      ),
    },
  ],
};

/**
 * HSK6_UNIT8 is about seeing a doctor and public health: a news report on the
 * flu season, and Rina taking Li Ming to hospital. It uses 2025 levels 1–5,
 * HSK 6 unit 1 and this unit's level-6 words only.
 * Grammar: 〔六级 456〕 除非……，才…… and 〔六级 457〕 除非……，否则/不然……. All text is original.
 */
export const HSK6_UNIT8: Unit = {
  id: 'hsk6-u8',
  level: 6,
  title: { en: 'Health matters', id: 'Urusan kesehatan' },
  scene: {
    en: 'Flu season in Beijing, and Rina takes Li Ming to hospital',
    id: 'Musim flu di Beijing, dan Rina mengantar Li Ming ke rumah sakit',
  },
  goal: {
    en: 'I can describe symptoms, find the right hospital department and talk about public health.',
    id: 'Saya bisa menjelaskan gejala, menemukan bagian rumah sakit yang tepat, dan membicarakan kesehatan masyarakat.',
  },
  emblem: '康复',
  lessons: [
    {
      id: 'hsk6-u8-l1',
      title: { en: 'The body', id: 'Tubuh' },
      teaches: ['脖子', '肩膀', '胸', '骨头', '心脏', '舌头', '口腔', '面部', '部位', '嗓子', '血型', '血压'],
      exercises: [
        {
          kind: K.NewWord,
          word: '脖子',
          example: say(
            ['天', '冷', '了', '，', '出门', '要', '把', '脖子', '包', '好', '。'],
            'It’s cold; wrap up your neck when you go out.',
            'Cuaca dingin, tutup lehermu saat keluar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '肩膀',
          example: say(
            ['一直', '看', '电脑', '，', '肩膀', '很', '不', '舒服', '。'],
            'Staring at the computer all day makes my shoulders ache.',
            'Terus menatap komputer membuat bahuku tidak nyaman.',
          ),
        },
        {
          kind: K.NewWord,
          word: '胸',
          example: say(
            ['跑', '完', '步', '，', '他', '觉得', '胸', '有点儿', '疼', '。'],
            'After running, his chest hurt a little.',
            'Setelah berlari, dadanya agak sakit.',
          ),
        },
        { kind: K.ChooseMeaning, word: '肩膀', options: ['肩膀', '脖子', '胸'] },
        {
          kind: K.NewWord,
          word: '骨头',
          example: say(
            ['他', '摔', '了', '一下', '，', '还', '好', '骨头', '没有', '问题', '。'],
            'He fell, but luckily his bones were fine.',
            'Dia jatuh, untung tulangnya tidak apa-apa.',
          ),
        },
        {
          kind: K.NewWord,
          word: '心脏',
          example: say(
            ['经常', '运动', '对', '心脏', '有', '好处', '。'],
            'Regular exercise is good for the heart.',
            'Rutin berolahraga baik untuk jantung.',
          ),
        },
        { kind: K.Listen, word: '心脏', options: ['心脏', '新闻', '辛苦'] },
        {
          kind: K.NewWord,
          word: '舌头',
          example: say(
            ['医生', '让', '我', '把', '舌头', '伸', '出来', '看', '看', '。'],
            'The doctor asked me to stick out my tongue.',
            'Dokter memintaku menjulurkan lidah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '口腔',
          example: say(
            ['每', '年', '最好', '检查', '一', '次', '口腔', '。'],
            'It’s best to have your mouth checked once a year.',
            'Sebaiknya periksa rongga mulut setahun sekali.',
          ),
        },
        {
          kind: K.NewWord,
          word: '面部',
          example: say(
            ['这', '种', '药', '不', '能', '用', '在', '面部', '。'],
            'This medicine must not be used on the face.',
            'Obat ini tidak boleh dipakai di wajah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '部位',
          example: say(['你', '哪个', '部位', '疼', '？'], 'Which part hurts?', 'Bagian mana yang sakit?'),
        },
        {
          kind: K.NewWord,
          word: '嗓子',
          example: say(
            ['我', '感冒', '了', '，', '嗓子', '很', '疼', '。'],
            'I have a cold and a very sore throat.',
            'Aku flu, tenggorokanku sakit sekali.',
          ),
        },
        {
          kind: K.NewWord,
          word: '血型',
          example: say(
            ['你', '知道', '自己', '的', '血型', '吗', '？'],
            'Do you know your blood type?',
            'Kamu tahu golongan darahmu?',
          ),
        },
        {
          kind: K.NewWord,
          word: '血压',
          example: say(
            ['爷爷', '每', '天', '早上', '量', '一', '次', '血压', '。'],
            'Grandpa takes his blood pressure every morning.',
            'Kakek mengukur tekanan darah setiap pagi.',
          ),
          collocations: [say(['量', '血压'], 'take blood pressure', 'mengukur tekanan darah')],
        },
        { kind: K.Listen, word: '血压', options: ['血压', '学校', '学习'] },
        { kind: K.ChooseMeaning, word: '部位', options: ['部位', '面部', '口腔'] },
        {
          kind: K.Build,
          sentence: say(
            ['经常', '运动', '对', '心脏', '有', '好处', '。'],
            'Regular exercise is good for the heart.',
            'Rutin berolahraga baik untuk jantung.',
          ),
          distractors: ['骨头', '血型'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['医生', '给', '奶奶', '量', '了', '血压', '。'],
            'The doctor took Grandma’s blood pressure.',
            'Dokter mengukur tekanan darah nenek.',
          ),
          distractors: ['舌头', '胸'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '哪个', '部位', '不', '舒服', '？'],
            'Where does it hurt?',
            'Bagian mana yang tidak nyaman?',
          ),
          options: [
            say(['我', '知道', '自己', '的', '血型', '。'], 'I know my blood type.', 'Aku tahu golongan darahku.'),
            say(
              ['脖子', '和', '肩膀', '，', '可能', '是', '坐', '得', '太', '久', '了', '。'],
              'My neck and shoulders. Maybe I sat too long.',
              'Leher dan bahu, mungkin terlalu lama duduk.',
            ),
            say(['我', '喜欢', '运动', '。'], 'I like sport.', 'Aku suka olahraga.'),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['骨头', '舌头', '面部', '嗓子'] },
      ],
    },
    {
      id: 'hsk6-u8-l2',
      title: { en: 'Symptoms', id: 'Gejala' },
      teaches: ['症状', '不适', '恶心', '吐', '晕', '痒', '肿', '发炎', '炎症', '肺炎', '剧烈', '发病'],
      exercises: [
        {
          kind: K.NewWord,
          word: '症状',
          example: say(
            ['感冒', '的', '症状', '有', '发烧', '和', '咳嗽', '。'],
            'Cold symptoms include fever and coughing.',
            'Gejala flu antara lain demam dan batuk.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不适',
          example: say(
            ['如果', '吃', '药', '以后', '身体', '不适', '，', '要', '马上', '告诉', '医生', '。'],
            'If you feel unwell after taking medicine, tell the doctor at once.',
            'Kalau tidak enak badan setelah minum obat, segera beri tahu dokter.',
          ),
        },
        {
          kind: K.NewWord,
          word: '恶心',
          example: say(
            ['我', '坐', '车', '坐', '久', '了', '会', '恶心', '。'],
            'I feel sick after a long time in a car.',
            'Aku mual kalau naik mobil terlalu lama.',
          ),
        },
        {
          kind: K.NewWord,
          word: '吐',
          example: say(
            ['他', '吃', '坏', '了', '肚子', '，', '一', '晚上', '吐', '了', '好', '几', '次', '。'],
            'He ate something bad and threw up several times in the night.',
            'Dia salah makan dan muntah beberapa kali semalaman.',
          ),
        },
        { kind: K.Listen, word: '恶心', options: ['恶心', '耳朵', '而且'] },
        {
          kind: K.NewWord,
          word: '晕',
          example: say(
            ['她', '站_stand', '起来', '的', '时候', '突然', '觉得', '头', '晕', '。'],
            'When she stood up, she suddenly felt dizzy.',
            'Saat berdiri dia tiba-tiba merasa pusing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '痒',
          example: say(
            ['被', '虫子', '咬', '了', '以后', '，', '皮肤', '很', '痒', '。'],
            'After the insect bite, my skin is very itchy.',
            'Setelah digigit serangga, kulitku gatal sekali.',
          ),
        },
        {
          kind: K.NewWord,
          word: '肿',
          example: say(
            ['他', '的', '脚', '肿', '得', '很', '厉害', '。'],
            'His foot is badly swollen.',
            'Kakinya bengkak parah.',
          ),
        },
        { kind: K.ChooseMeaning, word: '痒', options: ['痒', '肿', '晕'] },
        {
          kind: K.NewWord,
          word: '发炎',
          example: say(
            ['他', '的', '嗓子', '发炎', '了', '，', '说话', '很', '疼', '。'],
            'His throat is inflamed and it hurts to talk.',
            'Tenggorokannya meradang, sakit saat bicara.',
          ),
        },
        {
          kind: K.NewWord,
          word: '炎症',
          example: say(
            ['医生', '说', '他', '的', '嗓子', '有', '炎症', '。'],
            'The doctor said his throat is inflamed.',
            'Dokter bilang tenggorokannya meradang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '肺炎',
          example: say(
            ['老人', '感冒', '以后', '容易', '得', '肺炎', '。'],
            'Older people can get pneumonia after a cold.',
            'Orang tua mudah terkena radang paru-paru setelah flu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '剧烈',
          example: say(
            ['饭', '后', '不宜', '做', '剧烈', '运动', '。'],
            'Avoid hard exercise straight after a meal.',
            'Sebaiknya tidak berolahraga berat setelah makan.',
          ),
          collocations: [say(['剧烈', '运动'], 'hard exercise', 'olahraga berat')],
        },
        {
          kind: K.NewWord,
          word: '发病',
          example: say(
            ['这', '种', '病', '冬天', '发病', '的', '人', '比较', '多', '。'],
            'More people fall ill with this in winter.',
            'Lebih banyak orang terkena penyakit ini di musim dingin.',
          ),
        },
        { kind: K.Listen, word: '剧烈', options: ['剧烈', '距离', '继续'] },
        {
          kind: K.Contrast,
          words: ['发炎', '炎症'],
          note: {
            en: '发炎 is a verb: something becomes inflamed (伤口发炎了). 炎症 is a noun: an inflammation (有炎症).',
            id: '发炎 adalah kata kerja: sesuatu menjadi meradang (伤口发炎了). 炎症 adalah kata benda: peradangan (有炎症).',
          },
          sentence: say(['他', '的', '眼睛', '发炎', '了', '。'], 'His eye is inflamed.', 'Matanya meradang.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['感冒', '的', '症状', '有', '发烧', '和', '嗓子', '疼', '。'],
            'Cold symptoms include fever and a sore throat.',
            'Gejala flu antara lain demam dan sakit tenggorokan.',
          ),
          distractors: ['痒', '肺炎'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['她', '头', '很', '晕', '，', '还', '有点儿', '恶心', '。'],
            'Her head is spinning and she feels a bit sick.',
            'Kepalanya pusing dan agak mual.',
          ),
          distractors: ['吐', '不适'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '有', '什么', '症状', '？'], 'What are your symptoms?', 'Apa gejalamu?'),
          options: [
            say(['我', '的', '骨头', '很', '好', '。'], 'My bones are fine.', 'Tulangku baik-baik saja.'),
            say(
              ['我', '有', '一点儿', '发烧', '，', '嗓子', '也', '肿', '了', '。'],
              'A slight fever, and my throat is swollen.',
              'Agak demam, tenggorokanku juga bengkak.',
            ),
            say(
              ['医院', '在', '学校', '旁边', '。'],
              'The hospital is next to the school.',
              'Rumah sakitnya di sebelah sekolah.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['症状', '吐', '肿', '发病'] },
      ],
    },
    {
      id: 'hsk6-u8-l3',
      title: { en: 'Hospital departments', id: 'Bagian-bagian rumah sakit' },
      teaches: ['内科', '外科', '儿科', '急救', '患者', '家属', '患', '伤口', '消毒', '酒精', '服', '服用', '医药'],
      exercises: [
        {
          kind: K.NewWord,
          word: '内科',
          example: say(
            ['发烧', '要', '去', '内科', '看病', '。'],
            'For a fever, go to internal medicine.',
            'Kalau demam, ke bagian penyakit dalam.',
          ),
        },
        {
          kind: K.NewWord,
          word: '外科',
          example: say(
            ['他', '的', '腿', '受伤', '了', '，', '要', '看', '外科', '。'],
            'His leg is injured; he needs the surgery department.',
            'Kakinya terluka, harus ke bagian bedah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '儿科',
          example: say(
            ['冬天', '儿科', '的', '病人', '特别', '多', '。'],
            'Paediatrics is very busy in winter.',
            'Bagian anak sangat ramai di musim dingin.',
          ),
        },
        { kind: K.ChooseMeaning, word: '外科', options: ['外科', '内科', '儿科'] },
        {
          kind: K.NewWord,
          word: '急救',
          example: say(
            ['大家', '都', '应该', '学', '一点儿', '急救', '知识', '。'],
            'Everyone should learn some first aid.',
            'Semua orang sebaiknya belajar sedikit pertolongan pertama.',
          ),
        },
        {
          kind: K.NewWord,
          word: '患者',
          example: say(
            ['医生', '每', '天', '要', '看', '几', '十', '个', '患者', '。'],
            'The doctor sees dozens of patients a day.',
            'Dokter memeriksa puluhan pasien setiap hari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '家属',
          example: say(
            ['请', '患者', '家属', '在', '外面', '等', '一下', '。'],
            'Would the patient’s family please wait outside.',
            'Keluarga pasien mohon menunggu di luar.',
          ),
        },
        { kind: K.Listen, word: '家属', options: ['家属', '家乡', '加油'] },
        {
          kind: K.NewWord,
          word: '患',
          example: say(
            ['他', '患', '了', '很', '严重', '的', '肺炎', '。'],
            'He has a serious case of pneumonia.',
            'Dia menderita radang paru-paru yang parah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '伤口',
          example: say(
            ['伤口', '不要', '碰', '水', '。'],
            'Keep the wound away from water.',
            'Jangan sampai lukanya kena air.',
          ),
        },
        {
          kind: K.NewWord,
          word: '消毒',
          example: say(
            ['护士', '先', '给', '伤口', '消毒', '。'],
            'The nurse disinfected the wound first.',
            'Perawat mendisinfeksi lukanya dulu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '酒精',
          example: say(
            ['可以', '用', '酒精', '给', '手机', '消毒', '。'],
            'You can clean your phone with alcohol.',
            'Ponsel bisa didisinfeksi dengan alkohol.',
          ),
        },
        { kind: K.Listen, word: '酒精', options: ['酒精', '已经', '经济'] },
        {
          kind: K.NewWord,
          word: '服',
          example: say(
            ['这', '种', '药', '每', '天', '服', '三', '次', '。'],
            'Take this medicine three times a day.',
            'Obat ini diminum tiga kali sehari.',
          ),
        },
        {
          kind: K.NewWord,
          word: '服用',
          example: say(
            ['请', '按照', '说明书', '服用', '。'],
            'Please take as directed on the leaflet.',
            'Harap diminum sesuai petunjuk.',
          ),
        },
        {
          kind: K.NewWord,
          word: '医药',
          example: say(
            ['这', '家', '医药', '公司', '很', '有名', '。'],
            'This pharmaceutical company is well known.',
            'Perusahaan obat ini sangat terkenal.',
          ),
        },
        {
          kind: K.Collocate,
          pairs: [
            ['伤口', '发炎'],
            ['按时', '服用'],
            ['患者', '家属'],
            ['急救', '知识'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['护士', '用', '酒精', '给', '伤口', '消毒', '。'],
            'The nurse cleaned the wound with alcohol.',
            'Perawat mendisinfeksi luka dengan alkohol.',
          ),
          distractors: ['服', '患'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '种', '药', '要', '按时', '服用', '。'],
            'This medicine must be taken on time.',
            'Obat ini harus diminum tepat waktu.',
          ),
          distractors: ['医药', '外科'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['孩子', '发烧', '了', '，', '应该', '去', '哪儿', '看病', '？'],
            'My child has a fever. Which department?',
            'Anakku demam. Harus ke bagian mana?',
          ),
          options: [
            say(['去', '儿科', '吧', '。'], 'Paediatrics.', 'Ke bagian anak.'),
            say(['我', '已经', '消毒', '了', '。'], 'I’ve disinfected it.', 'Sudah kudisinfeksi.'),
            say(['酒精', '在', '桌子', '上', '。'], 'The alcohol is on the table.', 'Alkoholnya di meja.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['急救', '患者', '家属', '医药'] },
      ],
    },
    {
      id: 'hsk6-u8-l4',
      title: { en: 'Public health', id: 'Kesehatan masyarakat' },
      teaches: [
        '病毒',
        '传染',
        '传染病',
        '感染',
        '免疫',
        '防治',
        '消灭',
        '抑制',
        '保健',
        '常规',
        '康复',
        '身心',
        '除非',
      ],
      exercises: [
        {
          kind: K.NewWord,
          word: '病毒',
          example: say(
            ['流感', '是', '由', '病毒', '引起', '的', '。'],
            'Flu is caused by a virus.',
            'Flu disebabkan oleh virus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '传染',
          example: say(
            ['感冒', '会', '传染', '，', '你', '最好', '在', '家', '休息', '。'],
            'Colds are catching; you’d better rest at home.',
            'Flu bisa menular, sebaiknya istirahat di rumah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '传染病',
          example: say(
            ['流感', '是', '一', '种', '常见', '的', '传染病', '。'],
            'Flu is a common infectious disease.',
            'Flu adalah penyakit menular yang umum.',
          ),
        },
        {
          kind: K.NewWord,
          word: '感染',
          example: say(
            ['伤口', '要', '保持', '干净', '，', '以', '防', '感染', '。'],
            'Keep the wound clean to prevent infection.',
            'Jaga luka tetap bersih agar tidak infeksi.',
          ),
        },
        { kind: K.ChooseMeaning, word: '感染', options: ['感染', '传染', '病毒'] },
        {
          kind: K.NewWord,
          word: '免疫',
          example: say(
            ['经常', '锻炼', '可以', '提高', '免疫', '能力', '。'],
            'Regular exercise can boost your immunity.',
            'Rutin berolahraga bisa meningkatkan kekebalan tubuh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '防治',
          example: say(
            ['社区', '医院', '负责', '传染病', '的', '防治', '。'],
            'Community clinics handle the prevention and treatment of infectious diseases.',
            'Klinik lingkungan menangani pencegahan dan pengobatan penyakit menular.',
          ),
        },
        { kind: K.Listen, word: '防治', options: ['防治', '方法', '方式'] },
        {
          kind: K.NewWord,
          word: '消灭',
          example: say(
            ['这', '种', '药', '可以', '消灭', '细', '小', '的', '病毒', '。'],
            'This drug can wipe out tiny viruses.',
            'Obat ini bisa memberantas virus kecil.',
          ),
        },
        {
          kind: K.NewWord,
          word: '抑制',
          example: say(
            ['这', '种', '药', '能', '抑制', '炎症', '。'],
            'This medicine can keep inflammation down.',
            'Obat ini bisa menekan peradangan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '保健',
          example: say(
            ['老年', '人', '越', '来', '越', '重视', '保健', '。'],
            'Older people care more and more about keeping healthy.',
            'Orang tua makin memperhatikan perawatan kesehatan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '常规',
          example: say(
            ['体检', '的', '时候', '先', '做', '常规', '检查', '。'],
            'A health check starts with routine tests.',
            'Pemeriksaan kesehatan dimulai dengan tes rutin.',
          ),
          collocations: [say(['常规', '检查'], 'routine check-up', 'pemeriksaan rutin')],
        },
        {
          kind: K.NewWord,
          word: '康复',
          example: say(['祝', '你', '早', '日', '康复', '！'], 'Get well soon!', 'Semoga lekas sembuh!'),
        },
        { kind: K.Listen, word: '康复', options: ['康复', '幸福', '衣服'] },
        {
          kind: K.NewWord,
          word: '身心',
          example: say(
            ['运动', '对', '身心', '都', '有', '好处', '。'],
            'Exercise is good for body and mind.',
            'Olahraga baik untuk jiwa dan raga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '除非',
          example: say(
            ['除非', '下', '大', '雨', '，', '否则', '我们', '明天', '去', '爬', '山', '。'],
            'Unless it pours, we’re going hiking tomorrow.',
            'Kecuali hujan deras, besok kita mendaki gunung.',
          ),
        },
        {
          kind: K.Contrast,
          words: ['传染', '感染'],
          note: {
            en: '传染 is about a disease passing from one person to another (感冒会传染). 感染 is about a person or a wound catching germs (伤口感染了).',
            id: '传染 tentang penyakit yang menular dari satu orang ke orang lain (感冒会传染). 感染 tentang orang atau luka yang terkena kuman (伤口感染了).',
          },
          sentence: say(
            ['这', '种', '病', '不', '会', '传染', '。'],
            'This illness isn’t catching.',
            'Penyakit ini tidak menular.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['经常', '锻炼', '可以', '提高', '免疫', '能力', '。'],
            'Regular exercise can boost your immunity.',
            'Rutin berolahraga bisa meningkatkan kekebalan.',
          ),
          distractors: ['消灭', '常规'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['除非', '你', '去', '，', '否则', '我', '也', '不', '去', '。'],
            'I won’t go unless you go.',
            'Aku tidak pergi kecuali kamu pergi.',
          ),
          distractors: ['抑制', '保健'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['听说', '你', '病', '了', '，', '现在', '好', '一点儿', '了', '吗', '？'],
            'I heard you were ill. Are you better?',
            'Saya dengar kamu sakit. Sudah lebih baik?',
          ),
          options: [
            say(
              ['好多', '了', '，', '医生', '说', '我', '很', '快', '就', '能', '康复', '。'],
              'Much better. The doctor says I’ll recover soon.',
              'Jauh lebih baik. Dokter bilang aku segera pulih.',
            ),
            say(['病毒', '很', '小', '。'], 'Viruses are tiny.', 'Virus sangat kecil.'),
            say(
              ['我', '在', '做', '常规', '检查', '。'],
              'I’m having a routine check.',
              'Aku sedang pemeriksaan rutin.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['病毒', '传染病', '免疫', '身心'] },
      ],
    },
    {
      id: 'hsk6-u8-l5',
      title: { en: 'Reading: flu season', id: 'Membaca: musim flu' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: FLU },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔六级 456〕 除非……，才……: only if…', id: '〔六级 456〕 除非……，才……: hanya jika…' },
            pattern: '除非 + 唯一的条件，（主语）+ 才 + 结果',
            rule: {
              en: '除非……，才…… says the result happens only under this one condition. It stresses that the condition is necessary, like 只有……才…… but stronger.',
              id: '除非……，才…… menyatakan hasil hanya terjadi dengan satu syarat ini. Menekankan bahwa syarat itu mutlak, seperti 只有……才…… tetapi lebih kuat.',
            },
            examples: [
              say(
                ['专家', '提醒', '，', '除非', '症状', '特别', '严重', '，', '才', '需要', '去', '大', '医院', '。'],
                'Experts advise going to a big hospital only if symptoms are very serious.',
                'Para ahli mengingatkan, hanya jika gejalanya sangat berat baru perlu ke rumah sakit besar.',
              ),
              say(
                ['除非', '医生', '同意', '，', '他', '才', '能', '出院', '。'],
                'He can leave hospital only if the doctor agrees.',
                'Dia baru boleh keluar rumah sakit jika dokter setuju.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔六级 457〕 除非……，否则 / 不然……: unless…, otherwise…',
              id: '〔六级 457〕 除非……，否则 / 不然……: kecuali…, kalau tidak…',
            },
            pattern: '除非 + 条件，否则 / 不然 + 不好的结果',
            rule: {
              en: '除非 A，否则 B means “unless A, B (will happen)”. B says what happens if the condition is not met. 不然 is more spoken than 否则.',
              id: '除非 A，否则 B berarti “kecuali A, maka B (terjadi)”. B menyatakan akibat jika syarat tidak terpenuhi. 不然 lebih lisan daripada 否则.',
            },
            examples: [
              say(
                ['除非', '医生', '同意', '，', '否则', '不要', '自己', '停', '药', '。'],
                'Don’t stop taking medicine unless the doctor agrees.',
                'Jangan berhenti minum obat kecuali dokter setuju.',
              ),
              say(
                ['除非', '马上', '去', '医院', '，', '不然', '会', '越', '来', '越', '严重', '。'],
                'Unless you go to hospital now, it’ll get worse.',
                'Kalau tidak segera ke rumah sakit, bisa makin parah.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: FLU,
          question: {
            prompt: say(
              ['流感', '主要', '通过', '什么', '传播', '？'],
              'How does flu mainly spread?',
              'Flu terutama menyebar lewat apa?',
            ),
            options: [
              say(['食物'], 'Food', 'Makanan'),
              say(['空气'], 'The air', 'Udara'),
              say(['水'], 'Water', 'Air'),
              say(['动物'], 'Animals', 'Hewan'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: FLU,
          question: {
            prompt: say(
              ['为什么', '老人', '和', '孩子', '更', '要', '注意', '？'],
              'Why must older people and children be especially careful?',
              'Mengapa orang tua dan anak-anak harus lebih berhati-hati?',
            ),
            options: [
              say(['他们', '不', '喜欢', '吃', '药'], 'They don’t like medicine', 'Mereka tidak suka obat'),
              say(
                ['他们', '常', '去', '大', '医院'],
                'They often go to big hospitals',
                'Mereka sering ke rumah sakit besar',
              ),
              say(
                ['他们', '的', '免疫', '能力', '比较', '差'],
                'Their immunity is weaker',
                'Kekebalan mereka lebih lemah',
              ),
              say(['他们', '不', '洗', '手'], 'They don’t wash their hands', 'Mereka tidak cuci tangan'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: FLU,
          question: {
            prompt: say(
              ['专家', '建议', '一般', '情况', '下', '先', '去', '哪儿', '看病', '？'],
              'Where do experts suggest going first in most cases?',
              'Ke mana para ahli menyarankan berobat dulu biasanya?',
            ),
            options: [
              say(['社区', '医院'], 'A community clinic', 'Klinik lingkungan'),
              say(['大', '医院', '的', '急救', '中心'], 'A big hospital’s emergency room', 'UGD rumah sakit besar'),
              say(['药店'], 'A pharmacy', 'Apotek'),
              say(['学校'], 'School', 'Sekolah'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: FLU,
          question: {
            prompt: say(
              ['根据', '新闻', '，', '下面', '哪个', '是', '对', '的', '？'],
              'According to the report, which is true?',
              'Menurut berita itu, mana yang benar?',
            ),
            options: [
              say(
                ['可以', '自己', '随便', '停', '药'],
                'You can stop medicine whenever you like',
                'Boleh berhenti minum obat sesuka hati',
              ),
              say(
                ['冬天', '流感', '患者', '减少', '了'],
                'Flu cases fall in winter',
                'Pasien flu berkurang di musim dingin',
              ),
              say(['流感', '不', '是', '传染病'], 'Flu isn’t infectious', 'Flu bukan penyakit menular'),
              say(
                ['可以', '用', '酒精', '给', '常用', '的', '东西', '消毒'],
                'You can disinfect everyday things with alcohol',
                'Barang sehari-hari bisa didisinfeksi dengan alkohol',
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
                '流感',
                '是',
                '由',
                '病毒',
                '引起',
                '的',
                '传染病',
                '，',
                '常见',
                '的',
                '症状',
                '有',
                '发烧',
                '和',
                '嗓子',
                '疼',
                '。',
              ],
              'Flu is an infectious disease caused by a virus; common symptoms are fever and a sore throat.',
              'Flu adalah penyakit menular akibat virus; gejala umumnya demam dan sakit tenggorokan.',
            ),
            say(
              ['医生', '开', '的', '药', '要', '按时', '服用', '，', '才', '能', '早', '日', '康复', '。'],
              'Take prescribed medicine on time to recover soon.',
              'Minum obat dari dokter tepat waktu agar cepat pulih.',
            ),
          ],
          gaps: [
            { line: 0, index: 3, options: ['病毒', '血型', '酒精', '部位'] },
            { line: 0, index: 6, options: ['传染病', '保健', '炎症', '医药'] },
            { line: 1, index: 6, options: ['服用', '消毒', '抑制', '患'] },
            { line: 1, index: 12, options: ['康复', '感染', '发病', '急救'] },
          ],
        },
      ],
    },
    {
      id: 'hsk6-u8-l6',
      title: { en: 'Listening: Li Ming has a fever', id: 'Mendengar: Li Ming demam' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: SICK,
          question: {
            prompt: say(
              ['李明', '有', '哪些', '症状', '？'],
              'What symptoms does Li Ming have?',
              'Apa saja gejala Li Ming?',
            ),
            options: [
              say(['脚', '肿', '了', '，', '很', '痒'], 'A swollen, itchy foot', 'Kaki bengkak dan gatal'),
              say(
                ['发烧', '，', '嗓子', '肿', '，', '恶心'],
                'Fever, swollen throat, nausea',
                'Demam, tenggorokan bengkak, mual',
              ),
              say(['肩膀', '疼'], 'Shoulder pain', 'Bahu sakit'),
              say(['伤口', '发炎', '了'], 'An inflamed wound', 'Luka meradang'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: SICK,
          question: {
            prompt: say(
              ['他们', '要', '去', '医院', '的', '哪个', '部门', '？'],
              'Which department are they going to?',
              'Ke bagian mana mereka pergi?',
            ),
            options: [
              say(['外科'], 'Surgery', 'Bedah'),
              say(['儿科'], 'Paediatrics', 'Anak'),
              say(['内科'], 'Internal medicine', 'Penyakit dalam'),
              say(['口腔'], 'Dentistry', 'Gigi dan mulut'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: SICK,
          question: {
            prompt: say(
              ['李明', '最', '怕', '什么', '？'],
              'What is Li Ming most afraid of?',
              'Apa yang paling ditakuti Li Ming?',
            ),
            options: [
              say(['打针'], 'Injections', 'Disuntik'),
              say(['吃', '药'], 'Taking medicine', 'Minum obat'),
              say(['量', '体温'], 'Taking his temperature', 'Diukur suhu badan'),
              say(['一', '个人', '在', '家'], 'Being home alone', 'Sendirian di rumah'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['李明', '从', '晚上', '开始', '发烧', '。'],
              'Li Ming’s fever started in the evening.',
              'Li Ming mulai demam sejak malam.',
            ),
            say(
              ['第', '二', '天', '他', '嗓子', '肿', '了', '，', '头', '也', '很', '晕', '。'],
              'The next day his throat was swollen and his head was spinning.',
              'Keesokan harinya tenggorokannya bengkak dan kepalanya pusing.',
            ),
            say(
              ['丽娜', '让', '他', '马上', '去', '医院', '。'],
              'Rina told him to go to hospital at once.',
              'Rina menyuruhnya segera ke rumah sakit.',
            ),
            say(
              ['丽娜', '陪', '他', '去', '看', '了', '内科', '。'],
              'Rina went with him to internal medicine.',
              'Rina menemaninya ke bagian penyakit dalam.',
            ),
            say(
              ['休息', '了', '几', '天', '以后', '，', '他', '康复', '了', '。'],
              'After a few days’ rest, he recovered.',
              'Setelah istirahat beberapa hari, dia pulih.',
            ),
          ],
          hint: { en: 'Put Li Ming’s illness in order.', id: 'Urutkan sakitnya Li Ming.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['早', '一点儿', '看病', '，', '早', '一点儿', '康复', '。'],
            'The sooner you see a doctor, the sooner you’ll recover.',
            'Makin cepat berobat, makin cepat pulih.',
          ),
        },
      ],
    },
    {
      id: 'hsk6-u8-l7',
      title: { en: 'Writing: when I was ill', id: 'Menulis: saat aku sakit' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['冬天', '到', '了', '，', '感冒', '的', '人', '越', '来', '越', '多', '。'],
              'Winter has come, and more and more people have colds.',
              'Musim dingin tiba, makin banyak orang terkena flu.',
            ),
            say(
              ['感冒', '是', '由', '病毒', '引起', '的', '，', '很', '容易', '传染', '。'],
              'Colds are caused by viruses and spread easily.',
              'Flu disebabkan virus dan mudah menular.',
            ),
            say(
              ['所以', '我们', '要', '经常', '洗', '手', '，', '多', '喝', '水', '。'],
              'So we should wash our hands often and drink plenty of water.',
              'Jadi kita harus sering cuci tangan dan banyak minum air.',
            ),
            say(
              ['如果', '发烧', '了', '，', '最好', '在', '家', '休息', '。'],
              'If you have a fever, it’s best to rest at home.',
              'Kalau demam, sebaiknya istirahat di rumah.',
            ),
            say(
              ['医生', '开', '的', '药', '要', '按时', '服用', '。'],
              'Take prescribed medicine on time.',
              'Minum obat dari dokter tepat waktu.',
            ),
            say(
              ['这样', '，', '身体', '才', '能', '很', '快', '康复', '。'],
              'That way, you’ll recover quickly.',
              'Dengan begitu, tubuh bisa cepat pulih.',
            ),
          ],
          removed: [1, 4],
          extra: [
            say(
              ['我', '最', '喜欢', '的', '季节', '是', '秋天', '。'],
              'My favourite season is autumn.',
              'Musim favoritku musim gugur.',
            ),
          ],
        },
        { kind: K.Retell, passage: CLINIC, keywords: ['症状', '晕', '内科', '服用', '康复'] },
        {
          kind: K.Compose,
          word: '除非',
          model: say(
            ['除非', '天气', '不', '好', '，', '否则', '我', '每', '天', '都', '去', '跑步', '。'],
            'Unless the weather is bad, I go running every day.',
            'Kecuali cuaca buruk, aku lari setiap hari.',
          ),
          minChars: 10,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Write about a time you or someone you know was ill: the symptoms, what the doctor said, and what you learned about staying healthy. Write at least 150 characters.',
            id: 'Tulis tentang saat kamu atau kenalanmu sakit: gejalanya, kata dokter, dan apa yang kamu pelajari tentang menjaga kesehatan. Tulis minimal 150 karakter.',
          },
          minChars: 150,
          targets: ['症状', '服用', '康复'],
          checklist: [
            { en: 'I described the symptoms.', id: 'Aku menjelaskan gejalanya.' },
            {
              en: 'I said what the doctor did or said.',
              id: 'Aku menyebutkan apa yang dilakukan atau dikatakan dokter.',
            },
            { en: 'I used 除非……，否则…… or 除非……，才…….', id: 'Aku memakai 除非……，否则…… atau 除非……，才…….' },
            { en: 'I ended with a health tip.', id: 'Aku menutup dengan tips kesehatan.' },
          ],
          model: [
            say(
              ['去年', '冬天', '，', '我', '得', '了', '一', '次', '很', '严重', '的', '感冒', '。'],
              'Last winter I had a really bad cold.',
              'Musim dingin lalu aku terkena flu yang parah.',
            ),
            say(
              ['一', '开始', '只是', '嗓子', '疼', '，', '后来', '又', '发烧', '，', '头', '也', '很', '晕', '。'],
              'At first it was just a sore throat; then a fever came and my head spun.',
              'Awalnya hanya sakit tenggorokan, lalu demam dan kepalaku pusing.',
            ),
            say(
              [
                '我',
                '以为',
                '自己',
                '吃',
                '一点儿',
                '药',
                '就',
                '好',
                '了',
                '，',
                '可是',
                '症状',
                '越',
                '来',
                '越',
                '严重',
                '。',
              ],
              'I thought a few pills would fix it, but the symptoms got worse.',
              'Kukira minum obat sedikit akan sembuh, tapi gejalanya makin parah.',
            ),
            say(
              ['朋友', '说', '，', '除非', '马上', '去', '医院', '，', '不然', '可能', '会', '引起', '肺炎', '。'],
              'A friend said unless I went to hospital, it might turn into pneumonia.',
              'Temanku bilang kalau tidak segera ke rumah sakit, bisa jadi radang paru-paru.',
            ),
            say(
              [
                '医生',
                '给',
                '我',
                '做',
                '了',
                '检查',
                '，',
                '开',
                '了',
                '药',
                '，',
                '让',
                '我',
                '按时',
                '服用',
                '，',
                '多',
                '休息',
                '。',
              ],
              'The doctor examined me, prescribed medicine and told me to take it on time and rest.',
              'Dokter memeriksaku, memberi obat, dan menyuruhku meminumnya tepat waktu dan banyak istirahat.',
            ),
            say(
              ['除非', '症状', '都', '没有', '了', '，', '否则', '不', '能', '自己', '停', '药', '。'],
              'Unless all the symptoms were gone, I wasn’t to stop the medicine.',
              'Kecuali semua gejala hilang, aku tidak boleh berhenti minum obat.',
            ),
            say(
              [
                '那',
                '几',
                '天',
                '我',
                '吃',
                '不',
                '下',
                '饭',
                '，',
                '一直',
                '躺',
                '在',
                '床',
                '上',
                '，',
                '觉得',
                '身心',
                '都',
                '很',
                '累',
                '。',
              ],
              'For those few days I couldn’t eat and lay in bed, worn out in body and mind.',
              'Beberapa hari itu aku tidak bisa makan, terus berbaring, merasa lelah jiwa raga.',
            ),
            say(
              ['一', '个', '星期', '以后', '，', '我', '终于', '康复', '了', '。'],
              'A week later I finally recovered.',
              'Seminggu kemudian aku akhirnya pulih.',
            ),
            say(
              [
                '从',
                '那',
                '以后',
                '，',
                '我',
                '每',
                '天',
                '都',
                '锻炼',
                '，',
                '冬天',
                '出门',
                '也',
                '会',
                '多',
                '穿',
                '一点儿',
                '。',
              ],
              'Since then I exercise every day and wrap up warm when I go out in winter.',
              'Sejak itu aku berolahraga setiap hari dan berpakaian lebih tebal saat keluar di musim dingin.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk6-u8-l8',
      title: { en: 'Review: health matters', id: 'Ulasan: urusan kesehatan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '患者', options: ['患者', '家属', '医药'] },
        { kind: K.Listen, word: '病毒', options: ['病毒', '并且', '比较'] },
        {
          kind: K.Collocate,
          pairs: [
            ['量', '血压'],
            ['剧烈', '运动'],
            ['常规', '检查'],
            ['身心', '健康'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['传染', '感染'],
          note: {
            en: '传染 is about a disease passing from one person to another (感冒会传染). 感染 is about a person or a wound catching germs (伤口感染了).',
            id: '传染 tentang penyakit yang menular dari satu orang ke orang lain (感冒会传染). 感染 tentang orang atau luka yang terkena kuman (伤口感染了).',
          },
          sentence: say(
            ['伤口', '感染', '了', '，', '要', '去', '外科', '看', '看', '。'],
            'The wound is infected; get it seen at surgery.',
            'Lukanya terinfeksi, harus diperiksa ke bagian bedah.',
          ),
        },
        {
          kind: K.Compose,
          word: '症状',
          model: say(
            ['他', '感冒', '的', '症状', '是', '发烧', '和', '咳嗽', '。'],
            'His cold symptoms are fever and a cough.',
            'Gejala flunya demam dan batuk.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['除非', '医生', '同意', '，', '否则', '不要', '停', '药', '。'],
            'Don’t stop the medicine unless the doctor agrees.',
            'Jangan berhenti minum obat kecuali dokter setuju.',
          ),
          distractors: ['服', '抑制'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['我', '的', '手', '被', '划', '破', '了', '，', '怎么办', '？'],
            'I’ve cut my hand. What should I do?',
            'Tanganku tergores. Bagaimana ini?',
          ),
          options: [
            say(
              ['先', '用', '酒精', '消毒', '，', '再', '去', '医院', '看', '看', '。'],
              'Disinfect it with alcohol first, then see a doctor.',
              'Disinfeksi dulu dengan alkohol, lalu ke rumah sakit.',
            ),
            say(
              ['我', '不', '知道', '自己', '的', '血型', '。'],
              'I don’t know my blood type.',
              'Aku tidak tahu golongan darahku.',
            ),
            say(['今天', '很', '冷', '。'], 'It’s cold today.', 'Hari ini dingin.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['脖子', '心脏', '恶心', '伤口'] },
        { kind: K.Listen, word: '消毒', options: ['消毒', '小时', '笑话'] },
        { kind: K.Match, words: ['胸', '痒', '炎症', '防治'] },
      ],
    },
  ],
};
