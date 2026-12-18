import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U8_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U8_TEXT: Passage = {
  title: { en: 'A bad cold', id: 'Flu berat' },
  lines: [
    { sentence: say(['上', '个', '星期', '北京', '突然', '变', '冷', '了', '，', '我', '感冒', '了', '。'], 'Last week Beijing suddenly turned cold and I caught a cold.', 'Minggu lalu Beijing tiba-tiba menjadi dingin dan aku masuk angin.') },
    { sentence: say(['一', '开始', '我', '只是', '有点儿', '咳嗽', '，', '没有', '注意', '。'], 'At first I just had a bit of a cough and didn\'t pay attention.', 'Awalnya aku cuma sedikit batuk dan tidak memperhatikannya.') },
    { sentence: say(['后来', '我', '头痛', '得', '厉害', '，', '晚上', '躺', '在', '床', '上', '，', '怎么', '也', '睡', '不', '着_zhao2', '。'], 'Later my head ached terribly, and at night I lay in bed and couldn\'t get to sleep at all.', 'Lalu kepalaku sakit sekali, malam hari aku berbaring di tempat tidur dan sama sekali tidak bisa tidur.') },
    { sentence: say(['第', '二', '天', '早上', '醒', '来', '，', '我', '觉得', '全身', '都', '难受', '。'], 'When I woke up the next morning, my whole body felt awful.', 'Esok paginya waktu bangun, seluruh badanku terasa tidak enak.') },
    { sentence: say(['李明', '看', '我', '病', '得', '这么', '严重', '，', '马上', '带', '我', '去', '了', '医院', '。'], 'Seeing how ill I was, Li Ming took me to hospital straight away.', 'Melihat sakitku begitu parah, Li Ming langsung membawaku ke rumah sakit.') },
    { sentence: say(['护士', '先', '看', '了', '我', '的', '体温', '，', '比', '正常', '的', '高', '很', '多', '。'], 'The nurse checked my temperature first; it was much higher than normal.', 'Perawat memeriksa suhu badanku dulu; jauh lebih tinggi dari normal.') },
    { sentence: say(['大夫', '说', '我', '发烧', '了', '，', '还', '好', '来', '得', '及时', '，', '不用', '打针', '。'], 'The doctor said I had a fever, but luckily I came in time, so I didn\'t need an injection.', 'Dokter bilang aku demam, untung datang tepat waktu, jadi tidak perlu disuntik.') },
    { sentence: say(['他', '让', '我', '回', '家', '多', '喝', '水', '，', '多', '休息', '，', '每', '天', '吃', '药', '。'], 'He told me to go home, drink plenty of water, rest and take my medicine every day.', 'Dia menyuruhku pulang, banyak minum air, banyak istirahat, dan minum obat setiap hari.') },
    { sentence: say(['在', '家', '休息', '了', '三', '天', '，', '我', '的', '病', '就', '好', '了', '。'], 'After three days\' rest at home I was better.', 'Setelah istirahat tiga hari di rumah, aku sembuh.') },
    { sentence: say(['妈妈', '是', '医生', '，', '她', '在', '电话', '里', '说', '，', '身体', '不', '舒服', '的', '时候', '一定', '要', '及时', '看病', '。'], 'My mum is a doctor, and she said on the phone that when you feel unwell you must see a doctor in time.', 'Ibuku dokter, dia bilang di telepon bahwa kalau badan tidak enak harus segera berobat.') },
  ],
};

/** HSK4_U8_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U8_TALK: Passage = {
  title: { en: 'At the clinic', id: 'Di klinik' },
  lines: [
    { speaker: Character.Liu, sentence: say(['丽娜', '，', '你', '哪儿', '不', '舒服', '？'], 'Rina, where does it hurt?', 'Rina, bagian mana yang sakit?') },
    { speaker: Character.Rina, sentence: say(['刘', '老师', '，', '我', '今天', '早上', '踢', '球', '的', '时候', '受伤', '了', '。'], 'Teacher Liu, I got hurt playing football this morning.', 'Guru Liu, aku cedera waktu main bola tadi pagi.') },
    { speaker: Character.Liu, sentence: say(['让', '我', '看', '看', '。', '你', '的', '胳膊', '流', '血', '了', '！'], 'Let me see. Your arm is bleeding!', 'Coba kulihat. Lenganmu berdarah!') },
    { speaker: Character.Rina, sentence: say(['不', '太', '痛', '，', '只是', '流', '了', '一点儿', '血', '。'], 'It doesn\'t hurt much; it\'s just bleeding a little.', 'Tidak terlalu sakit, cuma sedikit berdarah.') },
    { speaker: Character.Liu, sentence: say(['还是', '去', '医院', '看', '看', '吧', '，', '要', '注意', '卫生', '。'], 'You\'d better have it looked at in hospital. You must keep it clean.', 'Sebaiknya diperiksa di rumah sakit, harus dijaga kebersihannya.') },
    { speaker: Character.Rina, sentence: say(['好', '的', '，', '我', '下', '了', '课', '就', '去', '。'], 'OK, I\'ll go after class.', 'Baik, aku pergi sesudah kelas.') },
    { speaker: Character.Liu, sentence: say(['别', '等', '了', '，', '现在', '就', '去', '吧', '，', '我', '和', '你', '一起', '去', '。'], 'Don\'t wait. Go now; I\'ll go with you.', 'Jangan tunggu, pergi sekarang saja, aku temani.') },
  ],
};

/**
 * HSK4_UNIT8 teaches symptoms, seeing a doctor and a check-up.
 * Story: Rina has a cough and cannot sleep, so she goes to a Beijing hospital:
 * the nurse checks her temperature, the doctor gives her an injection and
 * tells her to rest; later she has a check-up and everything is normal.
 * Grammar: 四级 295. Syllabus tasks: describing symptoms, reading a doctor's
 * instructions. All text is original.
 */
export const HSK4_UNIT8: Unit = {
  id: 'hsk4-u8',
  level: 4,
  title: { en: 'Seeing a doctor', id: 'Berobat ke dokter' },
  scene: {
    en: 'Describe how you feel, see a doctor and a nurse, and follow their advice',
    id: 'Jelaskan keluhanmu, temui dokter dan perawat, lalu ikuti saran mereka',
  },
  goal: {
    en: 'I can describe how I feel to a doctor or nurse and follow their advice.',
    id: 'Saya bisa menjelaskan keluhan saya kepada dokter atau perawat dan mengikuti saran mereka.',
  },
  emblem: '大夫',
  lessons: [
    {
      id: 'hsk4-u8-l1',
      title: { en: "I don't feel well", id: 'Badanku tidak enak' },
      teaches: ['难受', '咳嗽', '咳', '头痛', '痛'],
      exercises: [
        { kind: K.NewWord, word: '难受', example: say(['丽娜', '今天', '很', '难受', '。'], 'Rina feels awful today.', 'Rina merasa tidak enak badan hari ini.') },
        { kind: K.NewWord, word: '咳嗽', example: say(['她', '感冒', '了', '，', '一直', '咳嗽', '。'], 'She has a cold and keeps coughing.', 'Dia flu dan terus batuk.') },
        { kind: K.ChooseMeaning, word: '咳嗽', options: ['咳嗽', '难受', '头痛'] },
        { kind: K.NewWord, word: '咳', example: say(['她', '咳', '了', '一', '晚上', '。'], 'She coughed all night.', 'Dia batuk semalaman.') },
        { kind: K.NewWord, word: '头痛', example: say(['我', '有点儿', '头痛', '，', '想', '休息', '。'], "I've got a bit of a headache and want to rest.", 'Saya agak sakit kepala, ingin istirahat.') },
        { kind: K.NewWord, word: '痛', example: say(['你', '哪儿', '痛', '？'], 'Where does it hurt?', 'Bagian mana yang sakit?') },
        { kind: K.Listen, word: '头痛', options: ['头痛', '咳嗽', '难受'] },
        {
          kind: K.Build,
          sentence: say(['她', '感冒', '了', '，', '一直', '咳嗽', '。'], 'She has a cold and keeps coughing.', 'Dia flu dan terus batuk.'),
          distractors: ['痛', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '怎么', '了', '？', '哪儿', '难受', '？'], "What's wrong? Where do you feel bad?", 'Kamu kenapa? Bagian mana yang tidak enak?'),
          options: [
            say(['我', '头痛', '，', '还', '咳嗽', '。'], "I've got a headache and a cough.", 'Saya sakit kepala dan batuk.'),
            say(['我', '在', '医院', '工作', '。'], 'I work at a hospital.', 'Saya bekerja di rumah sakit.'),
            say(['我', '喜欢', '运动', '。'], 'I like sport.', 'Saya suka olahraga.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '难受', options: ['难受', '头痛', '咳'] },
        { kind: K.Tone, word: '痛', options: ['tòng', 'tōng', 'tóng'] },
        { kind: K.Speak, sentence: say(['我', '有点儿', '头痛', '。'], "I've got a bit of a headache.", 'Saya agak sakit kepala.') },
        { kind: K.Write, word: '痛', char: '痛' },
        { kind: K.Match, words: ['难受', '咳嗽', '咳', '头痛', '痛'] },
      ],
    },
    {
      id: 'hsk4-u8-l2',
      title: { en: "Can't get to sleep", id: 'Tidak bisa tidur' },
      teaches: ['躺', '着_zhao2', '醒', '困', '死'],
      exercises: [
        { kind: K.NewWord, word: '躺', example: say(['丽娜', '躺', '在', '床', '上', '。'], 'Rina is lying in bed.', 'Rina berbaring di tempat tidur.') },
        {
          kind: K.NewWord,
          word: '着_zhao2',
          example: say(['她', '咳嗽', '，', '睡', '不', '着_zhao2', '。'], "She's coughing and can't get to sleep.", 'Dia batuk, tidak bisa tidur.'),
        },
        { kind: K.ChooseMeaning, word: '躺', options: ['躺', '醒', '困'] },
        { kind: K.NewWord, word: '醒', example: say(['我', '早上', '五', '点', '就', '醒', '了', '。'], 'I woke up at five this morning.', 'Saya sudah bangun jam lima pagi.') },
        { kind: K.NewWord, word: '困', example: say(['昨天', '睡', '得', '不', '好', '，', '今天', '很', '困', '。'], "I didn't sleep well yesterday, so I'm sleepy today.", 'Kemarin tidak tidur nyenyak, hari ini mengantuk.') },
        {
          kind: K.NewWord,
          word: '死',
          example: say(['这', '条', '鱼', '死', '了', '。'], 'This fish is dead.', 'Ikan ini sudah mati.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 295〕……死了 / ……得厉害: terribly …', id: '〔四级 295〕……死了 / ……得厉害: … sekali' },
            pattern: 'adjective + 死了　·　adjective / verb + 得厉害',
            rule: {
              en: 'After an adjective, 死了 or 得厉害 means "terribly, extremely": 困死了 is "dead tired", 咳得厉害 is "coughing badly". Use them for strong, usually unpleasant feelings.',
              id: 'Setelah kata sifat, 死了 atau 得厉害 berarti "sangat sekali": 困死了 artinya "ngantuk sekali", 咳得厉害 artinya "batuk parah". Dipakai untuk perasaan yang kuat, biasanya tidak enak.',
            },
            examples: [
              say(['我', '一', '晚上', '睡', '不', '着_zhao2', '，', '困', '死', '了', '。'], "I couldn't sleep all night. I'm dead tired.", 'Semalaman saya tidak bisa tidur, ngantuk sekali.'),
              say(['今天', '太', '热', '了', '，', '热', '死', '了', '！'], "It's so hot today, I'm boiling!", 'Hari ini panas sekali, gerah sekali!'),
            ],
          },
        },
        { kind: K.Listen, word: '醒', options: ['醒', '躺', '死'] },
        {
          kind: K.Build,
          sentence: say(['我', '一', '晚上', '睡', '不', '着_zhao2', '，', '困', '死', '了', '。'], "I couldn't sleep all night. I'm dead tired.", 'Semalaman saya tidak bisa tidur, ngantuk sekali.'),
          distractors: ['醒', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '昨天', '晚上', '睡', '得', '好', '吗', '？'], 'Did you sleep well last night?', 'Tadi malam tidurmu nyenyak?'),
          options: [
            say(['不', '好', '，', '我', '咳嗽', '，', '睡', '不', '着_zhao2', '。'], "Not well. I was coughing and couldn't sleep.", 'Tidak, saya batuk dan tidak bisa tidur.'),
            say(['我', '躺', '在', '学校', '。'], "I'm lying at school.", 'Saya berbaring di sekolah.'),
            say(['鱼', '死', '了', '。'], 'The fish died.', 'Ikannya mati.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '困', options: ['困', '醒', '躺'] },
        { kind: K.Tone, word: '躺', options: ['tǎng', 'táng', 'tàng'] },
        { kind: K.Speak, sentence: say(['她', '咳嗽', '，', '睡', '不', '着_zhao2', '。'], "She's coughing and can't get to sleep.", 'Dia batuk, tidak bisa tidur.') },
        { kind: K.Write, word: '醒', char: '醒' },
        { kind: K.Match, words: ['躺', '着_zhao2', '醒', '困', '死'] },
      ],
    },
    {
      id: 'hsk4-u8-l3',
      title: { en: 'Doctor and nurse', id: 'Dokter dan perawat' },
      teaches: ['大夫', '护士', '体温', '打针', '厉害'],
      exercises: [
        { kind: K.NewWord, word: '大夫', example: say(['大夫', '，', '我', '咳嗽', '。'], "Doctor, I've got a cough.", 'Dokter, saya batuk.') },
        { kind: K.NewWord, word: '护士', example: say(['护士', '很', '热情', '。'], 'The nurse is very kind.', 'Perawatnya sangat ramah.') },
        { kind: K.ChooseMeaning, word: '护士', options: ['护士', '大夫', '体温'] },
        { kind: K.NewWord, word: '体温', example: say(['护士', '说', '我', '的', '体温', '有点儿', '高', '。'], 'The nurse says my temperature is a bit high.', 'Perawat bilang suhu badan saya agak tinggi.') },
        { kind: K.NewWord, word: '打针', example: say(['弟弟', '很', '怕', '打针', '。'], 'My little brother is scared of injections.', 'Adik sangat takut disuntik.') },
        { kind: K.NewWord, word: '厉害', example: say(['她', '咳嗽', '咳', '得', '很', '厉害', '。'], 'She is coughing very badly.', 'Batuknya parah sekali.') },
        { kind: K.Listen, word: '打针', options: ['打针', '大夫', '护士'] },
        {
          kind: K.Build,
          sentence: say(['护士', '说', '我', '的', '体温', '有点儿', '高', '。'], 'The nurse says my temperature is a bit high.', 'Perawat bilang suhu badan saya agak tinggi.'),
          distractors: ['打针', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '咳嗽', '多', '久', '了', '？', '厉害', '吗', '？'], 'How long have you been coughing? Is it bad?', 'Sudah berapa lama batuk? Parah?'),
          options: [
            say(['三', '天', '了', '，', '晚上', '咳', '得', '很', '厉害', '。'], "Three days. It's very bad at night.", 'Sudah tiga hari, malam hari batuknya parah.'),
            say(['我', '不', '怕', '打针', '。'], "I'm not scared of injections.", 'Saya tidak takut disuntik.'),
            say(['护士', '在', '那儿', '。'], 'The nurse is over there.', 'Perawatnya di sana.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '体温', options: ['体温', '打针', '厉害'] },
        { kind: K.Tone, word: '大夫', options: ['dàifu', 'dàfu', 'dāifu'] },
        { kind: K.Speak, sentence: say(['大夫', '，', '我', '咳', '得', '很', '厉害', '。'], "Doctor, I'm coughing really badly.", 'Dokter, batuk saya parah sekali.') },
        { kind: K.Write, word: '打针', char: '针' },
        { kind: K.Match, words: ['大夫', '护士', '体温', '打针', '厉害'] },
      ],
    },
    {
      id: 'hsk4-u8-l4',
      title: { en: 'A full check-up', id: 'Pemeriksaan lengkap' },
      teaches: ['体检', '体重', '全身', '身', '正常'],
      exercises: [
        { kind: K.NewWord, word: '体检', example: say(['学校', '让', '留学生', '去', '体检', '。'], 'The university has international students get a check-up.', 'Kampus meminta mahasiswa asing memeriksakan kesehatan.') },
        { kind: K.NewWord, word: '体重', example: say(['我', '的', '体重', '是', '五', '十', '公斤', '。'], 'I weigh fifty kilograms.', 'Berat badan saya lima puluh kilogram.') },
        { kind: K.ChooseMeaning, word: '体重', options: ['体重', '体检', '全身'] },
        { kind: K.NewWord, word: '全身', example: say(['发烧', '的', '时候', '，', '全身', '都', '难受', '。'], 'When you have a fever, your whole body feels awful.', 'Saat demam, seluruh badan terasa tidak enak.') },
        { kind: K.NewWord, word: '身', example: say(['他', '穿', '了', '一', '身', '新', '衣服', '。'], 'He is wearing a whole new outfit.', 'Dia memakai setelan baju baru.') },
        { kind: K.NewWord, word: '正常', example: say(['大夫', '说', '我', '的', '体温', '正常', '。'], 'The doctor says my temperature is normal.', 'Dokter bilang suhu badan saya normal.') },
        { kind: K.Listen, word: '正常', options: ['正常', '体重', '全身'] },
        {
          kind: K.Build,
          sentence: say(['大夫', '说', '我', '的', '体检', '结果', '都', '正常', '。'], 'The doctor says my check-up results are all normal.', 'Dokter bilang hasil pemeriksaan saya normal semua.'),
          distractors: ['体重', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['体检', '的', '结果', '怎么样', '？'], 'How did the check-up go?', 'Bagaimana hasil pemeriksaannya?'),
          options: [
            say(['都', '很', '正常', '，', '我', '很', '健康', '。'], "Everything's normal. I'm healthy.", 'Semuanya normal, saya sehat.'),
            say(['我', '全身', '是', '护士', '。'], 'My whole body is a nurse.', 'Seluruh badan saya perawat.'),
            say(['体重', '在', '医院', '。'], 'Weight is at the hospital.', 'Berat badan ada di rumah sakit.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '全身', options: ['全身', '身', '体检'] },
        { kind: K.Tone, word: '体检', options: ['tǐjiǎn', 'tíjiǎn', 'tǐjiàn'] },
        { kind: K.Speak, sentence: say(['大夫', '说', '我', '的', '体温', '正常', '。'], 'The doctor says my temperature is normal.', 'Dokter bilang suhu badan saya normal.') },
        { kind: K.Write, word: '体重', char: '重' },
        { kind: K.Match, words: ['体检', '体重', '全身', '身', '正常'] },
      ],
    },
    {
      id: 'hsk4-u8-l5',
      title: { en: 'Bumps and bruises', id: 'Benjol dan memar' },
      teaches: ['受伤', '胳膊', '肚子', '鼻子', '皮肤'],
      exercises: [
        { kind: K.NewWord, word: '受伤', example: say(['李明', '打', '篮球', '的', '时候', '受伤', '了', '。'], 'Li Ming got hurt playing basketball.', 'Li Ming terluka saat main basket.') },
        { kind: K.NewWord, word: '胳膊', example: say(['他', '的', '胳膊', '很', '痛', '。'], 'His arm hurts a lot.', 'Lengannya sangat sakit.') },
        { kind: K.ChooseMeaning, word: '受伤', options: ['受伤', '胳膊', '皮肤'] },
        { kind: K.NewWord, word: '肚子', example: say(['我', '肚子', '痛', '，', '不', '想', '吃', '饭', '。'], "I've got a stomach ache and don't want to eat.", 'Perut saya sakit, tidak mau makan.') },
        { kind: K.NewWord, word: '鼻子', example: say(['感冒', '了', '，', '鼻子', '很', '难受', '。'], "I've got a cold and my nose feels awful.", 'Lagi flu, hidung terasa tidak enak.') },
        { kind: K.NewWord, word: '皮肤', example: say(['她', '的', '皮肤', '很', '好', '。'], 'Her skin is lovely.', 'Kulitnya bagus sekali.') },
        { kind: K.Listen, word: '肚子', options: ['肚子', '鼻子', '胳膊'] },
        {
          kind: K.Build,
          sentence: say(['李明', '打', '篮球', '的', '时候', '受伤', '了', '。'], 'Li Ming got hurt playing basketball.', 'Li Ming terluka saat main basket.'),
          distractors: ['皮肤', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我', '的', '胳膊', '痛', '死', '了', '！'], 'My arm hurts like crazy!', 'Lenganku sakit sekali!'),
          options: [
            say(['你', '受伤', '了', '？', '我们', '去', '医院', '吧', '。'], "Are you hurt? Let's go to the hospital.", 'Kamu terluka? Ayo ke rumah sakit.'),
            say(['我', '的', '鼻子', '很', '大', '。'], 'My nose is big.', 'Hidung saya besar.'),
            say(['我', '吃', '饱', '了', '。'], "I'm full.", 'Saya sudah kenyang.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '鼻子', options: ['鼻子', '肚子', '皮肤'] },
        { kind: K.Tone, word: '胳膊', options: ['gēbo', 'gébo', 'gēbó'] },
        { kind: K.Speak, sentence: say(['我', '肚子', '痛', '。'], "I've got a stomach ache.", 'Perut saya sakit.') },
        { kind: K.Write, word: '鼻子', char: '鼻' },
        { kind: K.Match, words: ['受伤', '胳膊', '肚子', '鼻子', '皮肤'] },
      ],
    },
    {
      id: 'hsk4-u8-l6',
      title: { en: 'Is it serious?', id: 'Apakah parah?' },
      teaches: ['血', '流', '严重', '及时', '卫生'],
      exercises: [
        { kind: K.NewWord, word: '血', example: say(['大夫', '要', '检查', '我', '的', '血', '。'], 'The doctor wants to test my blood.', 'Dokter mau memeriksa darah saya.') },
        { kind: K.NewWord, word: '流', example: say(['他', '的', '鼻子', '流', '血', '了', '。'], 'His nose is bleeding.', 'Hidungnya berdarah.') },
        { kind: K.ChooseMeaning, word: '血', options: ['血', '流', '卫生'] },
        { kind: K.NewWord, word: '严重', example: say(['别', '担心', '，', '你', '的', '病', '不', '严重', '。'], "Don't worry, your illness isn't serious.", 'Jangan khawatir, penyakitmu tidak parah.') },
        { kind: K.NewWord, word: '及时', example: say(['生病', '了', '要', '及时', '去', '医院', '。'], "When you're ill, go to the hospital promptly.", 'Kalau sakit harus segera ke rumah sakit.') },
        { kind: K.NewWord, word: '卫生', example: say(['吃', '饭', '前', '洗', '手', '，', '注意', '卫生', '。'], 'Wash your hands before eating; mind your hygiene.', 'Cuci tangan sebelum makan, jaga kebersihan.') },
        { kind: K.Listen, word: '严重', options: ['严重', '及时', '卫生'] },
        {
          kind: K.Build,
          sentence: say(['生病', '了', '要', '及时', '去', '医院', '。'], "When you're ill, go to the hospital promptly.", 'Kalau sakit harus segera ke rumah sakit.'),
          distractors: ['血', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['大夫', '，', '我', '的', '病', '严重', '吗', '？'], 'Doctor, is my illness serious?', 'Dokter, penyakit saya parah?'),
          options: [
            say(['不', '严重', '，', '多', '喝', '水', '，', '多', '休息', '。'], "It's not serious. Drink lots of water and rest.", 'Tidak parah, banyak minum air dan istirahat.'),
            say(['我', '流', '血', '了', '。'], "I'm bleeding.", 'Saya berdarah.'),
            say(['卫生间', '在', '那儿', '。'], 'The toilet is over there.', 'Toiletnya di sana.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '及时', options: ['及时', '严重', '流'] },
        { kind: K.Tone, word: '血', options: ['xiě', 'xiē', 'xié'] },
        { kind: K.Speak, sentence: say(['别', '担心', '，', '你', '的', '病', '不', '严重', '。'], "Don't worry, your illness isn't serious.", 'Jangan khawatir, penyakitmu tidak parah.') },
        { kind: K.Write, word: '卫生', char: '卫' },
        { kind: K.Match, words: ['血', '流', '严重', '及时', '卫生'] },
      ],
    },
    {
      id: 'hsk4-u8-text',
      title: { en: 'Reading & writing: a trip to the doctor', id: 'Membaca & menulis: pergi ke dokter' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U8_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U8_TEXT,
          question: {
            prompt: say(['丽娜', '晚上', '为什么', '睡', '不', '着_zhao2', '？'], 'Why couldn\'t Rina sleep at night?', 'Mengapa Rina tidak bisa tidur malam hari?'),
            options: [
              say(['她', '太', '饿', '了'], 'She was too hungry', 'Dia terlalu lapar'),
              say(['她', '头痛', '得', '厉害'], 'Her head ached terribly', 'Kepalanya sakit sekali'),
              say(['外面', '太', '热闹', '了'], 'It was too noisy outside', 'Di luar terlalu ramai'),
              say(['她', '在', '准备', '考试'], 'She was preparing for an exam', 'Dia sedang belajar untuk ujian'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U8_TEXT,
          question: {
            prompt: say(['大夫', '让', '丽娜', '做', '什么', '？'], 'What did the doctor tell Rina to do?', 'Apa yang disuruh dokter kepada Rina?'),
            options: [
              say(['马上', '打针'], 'Have an injection at once', 'Langsung disuntik'),
              say(['在', '医院', '住', '几', '天'], 'Stay in hospital a few days', 'Dirawat beberapa hari'),
              say(['多', '喝', '水', '，', '多', '休息'], 'Drink water and rest', 'Banyak minum dan istirahat'),
              say(['多', '运动'], 'Exercise more', 'Banyak olahraga'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U8_TEXT,
          question: {
            prompt: say(['丽娜', '的', '妈妈', '说', '了', '什么', '？'], 'What did Rina\'s mum say?', 'Apa yang dikatakan ibu Rina?'),
            options: [
              say(['不', '舒服', '的', '时候', '要', '及时', '看病'], 'See a doctor in time when you\'re unwell', 'Kalau tidak enak badan harus segera berobat'),
              say(['感冒', '了', '不用', '吃', '药'], 'You don\'t need medicine for a cold', 'Flu tidak perlu obat'),
              say(['应该', '马上', '回', '家'], 'You should come home at once', 'Harus segera pulang'),
              say(['北京', '太', '冷', '了'], 'Beijing is too cold', 'Beijing terlalu dingin'),
            ],
            answer: 0,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U8_TALK,
          question: {
            prompt: say(['丽娜', '哪儿', '受伤', '了', '？'], 'Where is Rina hurt?', 'Bagian mana Rina cedera?'),
            options: [
              say(['头'], 'Her head', 'Kepala'),
              say(['肚子'], 'Her stomach', 'Perut'),
              say(['胳膊'], 'Her arm', 'Lengan'),
              say(['鼻子'], 'Her nose', 'Hidung'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U8_TALK,
          question: {
            prompt: say(['刘', '老师', '让', '丽娜', '什么', '时候', '去', '医院', '？'], 'When does Teacher Liu tell Rina to go to hospital?', 'Kapan Guru Liu menyuruh Rina ke rumah sakit?'),
            options: [
              say(['下课', '以后'], 'After class', 'Sesudah kelas'),
              say(['明天'], 'Tomorrow', 'Besok'),
              say(['晚上'], 'In the evening', 'Malam hari'),
              say(['现在'], 'Now', 'Sekarang'),
            ],
            answer: 3,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Order,
          items: [
            say(['天气', '变', '冷', '了', '，', '丽娜', '感冒', '了', '。'], 'It turned cold and Rina caught a cold.', 'Cuaca jadi dingin dan Rina masuk angin.'),
            say(['晚上', '她', '头痛', '得', '厉害', '，', '睡', '不', '着_zhao2', '。'], 'At night her head ached terribly and she couldn\'t sleep.', 'Malam hari kepalanya sakit sekali, tidak bisa tidur.'),
            say(['李明', '带', '她', '去', '了', '医院', '。'], 'Li Ming took her to hospital.', 'Li Ming membawanya ke rumah sakit.'),
            say(['大夫', '让', '她', '多', '休息', '，', '每', '天', '吃', '药', '。'], 'The doctor told her to rest and take medicine every day.', 'Dokter menyuruhnya istirahat dan minum obat setiap hari.'),
            say(['三', '天', '以后', '，', '她', '的', '病', '好', '了', '。'], 'Three days later she was better.', 'Tiga hari kemudian dia sembuh.'),
          ],
          hint: { en: 'Put Rina\'s illness in order.', id: 'Urutkan cerita sakit Rina.' },
        },
        {
          kind: K.Compose,
          word: '及时',
          model: say(['身体', '不', '舒服', '的', '时候', '，', '要', '及时', '去', '医院', '。'], 'When you feel unwell, go to hospital in time.', 'Kalau tidak enak badan, harus segera ke rumah sakit.'),
          minChars: 8,
        },
      ],
    },
    {
      id: 'hsk4-u8-l7',
      title: { en: "Review: the doctor's advice", id: 'Ulasan: saran dokter' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '难受', options: ['难受', '正常', '厉害'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '大夫', '说', '，', '我', '感冒', '了', '，', '不', '严重', '。', '这', '个', '药', '一', '天', '吃', '三', '次', '。',
              '要', '多', '喝', '水', '，', '多', '休息', '。', '如果', '体温', '还', '高', '，', '要', '及时', '来', '医院', '。',
              '这', '个', '药', '一', '天', '吃', '几', '次', '？',
            ],
            "The doctor says I have a cold and it isn't serious. Take this medicine three times a day. Drink lots of water and rest. If my temperature is still high, I should go back to the hospital promptly. How many times a day should the medicine be taken?",
            'Dokter bilang saya flu, tidak parah. Obat ini diminum tiga kali sehari. Banyak minum air dan istirahat. Kalau suhu badan masih tinggi, saya harus segera kembali ke rumah sakit. Obat ini diminum berapa kali sehari?',
          ),
          options: [
            say(['三', '次', '。'], 'Three times.', 'Tiga kali.'),
            say(['一', '次', '。'], 'Once.', 'Satu kali.'),
            say(['两', '次', '。'], 'Twice.', 'Dua kali.'),
          ],
          answer: 0,
        },
        { kind: K.Listen, word: '咳嗽', options: ['咳嗽', '体检', '受伤'] },
        {
          kind: K.Build,
          sentence: say(['丽娜', '咳', '得', '很', '厉害', '。'], 'Rina is coughing badly.', 'Rina batuk parah.'),
          distractors: ['正常', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '现在', '怎么样', '了', '？'], 'How are you feeling now?', 'Bagaimana keadaanmu sekarang?'),
          options: [
            say(['不', '咳嗽', '了', '，', '体温', '也', '正常', '了', '。'], "I've stopped coughing and my temperature is normal again.", 'Sudah tidak batuk, suhu badan juga sudah normal.'),
            say(['我', '要', '打针', '。'], 'I want an injection.', 'Saya mau disuntik.'),
            say(['护士', '很', '困', '。'], 'The nurse is sleepy.', 'Perawatnya mengantuk.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '护士', options: ['护士', '大夫', '卫生'] },
        { kind: K.Speak, sentence: say(['要', '多', '喝', '水', '，', '多', '休息', '。'], 'Drink lots of water and rest.', 'Banyak minum air dan istirahat.') },
        { kind: K.Write, word: '肚子', char: '肚' },
        { kind: K.Match, words: ['大夫', '咳嗽', '困', '体重', '严重'] },
      ],
    },
  ],
};
