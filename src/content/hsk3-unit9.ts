import { HSK3_U9_TEXT } from './hsk3-text/u9';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT9 teaches seeing a doctor: colds and fevers, check-ups, the
 * doctor's advice, a hospital stay and staying healthy and safe. Story: Rina
 * catches a cold and her mum, a doctor, examines her; Grandpa spends a few
 * days in hospital and comes home. Only 2025 HSK level 1–2 words, level 3
 * words planned for units 1–8 and this unit's level 3 words and the sense
 * 得 děi appear; grammar cards name their 2025 syllabus numbers (152, 196,
 * 200, 210, 242). All text is original.
 */
export const HSK3_UNIT9: Unit = {
  id: 'hsk3-u9',
  level: 3,
  title: { en: 'Seeing a doctor', id: 'Berobat' },
  scene: {
    en: 'Say what hurts, follow the doctor’s advice and visit Grandpa in hospital',
    id: 'Menyebut bagian yang sakit, mengikuti saran dokter, dan menjenguk Kakek di rumah sakit',
  },
  goal: {
    en: 'I can tell a doctor what hurts and follow simple medical advice.',
    id: 'Saya bisa memberi tahu dokter bagian yang sakit dan mengikuti saran medis yang sederhana.',
  },
  emblem: '病',
  lessons: [
    {
      id: 'hsk3-u9-l1',
      title: { en: 'Rina catches a cold', id: 'Rina masuk angin' },
      teaches: ['感冒', '发烧', '最近', '前天', '刚才'],
      exercises: [
        {
          kind: K.NewWord,
          word: '感冒',
          example: say(['丽娜', '感冒', '了', '。'], 'Rina has caught a cold.', 'Rina masuk angin.'),
        },
        {
          kind: K.NewWord,
          word: '发烧',
          example: say(['她', '有点儿', '发烧', '。'], 'She has a slight fever.', 'Dia agak demam.'),
        },
        { kind: K.Listen, word: '感冒', options: ['感冒', '发烧', '看病'] },
        {
          kind: K.NewWord,
          word: '最近',
          example: say(['最近', '很', '多', '同学', '感冒', '了', '。'], 'Lately a lot of classmates have caught colds.', 'Akhir-akhir ini banyak teman sekelas masuk angin.'),
        },
        {
          kind: K.NewWord,
          word: '前天',
          example: say(['前天', '我', '去', '了', '医院', '。'], 'I went to the hospital the day before yesterday.', 'Kemarin lusa saya pergi ke rumah sakit.'),
        },
        {
          kind: K.NewWord,
          word: '刚才',
          example: say(['刚才', '妈妈', '给', '我', '打电话', '了', '。'], 'Mum called me just now.', 'Barusan Ibu menelepon saya.'),
        },
        { kind: K.ChooseMeaning, word: '前天', options: ['前天', '刚才', '最近'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 242〕……了……（就）…… "as soon as"', id: '〔三级 242〕……了……（就）…… "begitu … langsung …"' },
            pattern: 'verb 1 + 了 + (object)，(就) + verb 2',
            rule: {
              en: 'Put 了 after the first action and 就 before the second to say the second happens right after the first.',
              id: 'Letakkan 了 setelah tindakan pertama dan 就 sebelum tindakan kedua untuk berkata tindakan kedua terjadi segera sesudahnya.',
            },
            examples: [
              say(['我', '下', '了', '课', '就', '回', '家', '。'], 'I go home as soon as class is over.', 'Begitu pelajaran selesai saya langsung pulang.'),
              say(['她', '吃', '了', '药', '就', '睡觉', '了', '。'], 'She went to sleep right after taking the medicine.', 'Setelah minum obat dia langsung tidur.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['前天', '丽娜', '下', '了', '课', '就', '回', '家', '睡觉', '了', '。'],
            'The day before yesterday Rina went home to sleep right after class.',
            'Kemarin lusa Rina langsung pulang tidur setelah pelajaran selesai.',
          ),
          distractors: ['吗', '才'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '怎么', '了', '？'], "What's wrong?", 'Kamu kenapa?'),
          options: [
            say(['我', '感冒', '了', '，', '还', '有点儿', '发烧', '。'], "I've caught a cold and have a bit of a fever.", 'Saya masuk angin dan agak demam.'),
            say(['我', '叫', '丽娜', '。'], 'My name is Rina.', 'Nama saya Rina.'),
            say(['今天', '星期', '三', '。'], 'Today is Wednesday.', 'Hari ini hari Rabu.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '什么', '时候', '开始', '发烧', '的', '？'], 'When did your fever start?', 'Kapan kamu mulai demam?'),
          options: [
            say(['前天', '晚上', '。'], 'The night before last.', 'Kemarin lusa malam.'),
            say(['我', '不', '喜欢', '鱼', '。'], "I don't like fish.", 'Saya tidak suka ikan.'),
            say(['医院', '很', '远', '。'], 'The hospital is far.', 'Rumah sakitnya jauh.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '感冒', options: ['gānmào', 'gǎnmào', 'gǎnmáo'] },
        {
          kind: K.Speak,
          sentence: say(['我', '感冒', '了', '，', '还', '有点儿', '发烧', '。'], "I've caught a cold and have a bit of a fever.", 'Saya masuk angin dan agak demam.'),
        },
        { kind: K.Write, word: '感冒', char: '冒' },
        { kind: K.Match, words: ['感冒', '发烧', '最近', '前天', '刚才'] },
      ],
    },
    {
      id: 'hsk3-u9-l2',
      title: { en: 'Mum the doctor', id: 'Ibu sang dokter' },
      teaches: ['检查', '病人', '腿', '牙', '常见'],
      exercises: [
        {
          kind: K.NewWord,
          word: '检查',
          example: say(['妈妈', '给', '丽娜', '检查', '身体', '。'], 'Mum gives Rina a check-up.', 'Ibu memeriksa badan Rina.'),
        },
        {
          kind: K.NewWord,
          word: '病人',
          example: say(['医院', '里', '有', '很', '多', '病人', '。'], 'There are many patients in the hospital.', 'Di rumah sakit ada banyak pasien.'),
        },
        { kind: K.ChooseHanzi, word: '病人', options: ['病人', '生病', '看病'] },
        {
          kind: K.NewWord,
          word: '腿',
          example: say(['弟弟', '的', '腿', '很', '疼', '。'], "My little brother's leg hurts a lot.", 'Kaki adik laki-laki sakit sekali.'),
        },
        {
          kind: K.NewWord,
          word: '牙',
          example: say(['我', '牙', '疼', '。'], 'I have a toothache.', 'Gigi saya sakit.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 210〕adjective + 得很 "very"', id: '〔三级 210〕kata sifat + 得很 "sangat"' },
            pattern: 'adjective + 得很',
            rule: {
              en: 'Put 得很 after an adjective to make it strong, like "really". It is common in speech.',
              id: 'Letakkan 得很 setelah kata sifat untuk menguatkannya, seperti "sekali". Sering dipakai dalam percakapan.',
            },
            examples: [
              say(['我', '的', '头', '疼', '得', '很', '。'], 'My head really hurts.', 'Kepala saya sakit sekali.'),
              say(['妈妈', '最近', '忙', '得', '很', '。'], 'Mum has been really busy lately.', 'Akhir-akhir ini Ibu sibuk sekali.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '常见',
          example: say(['感冒', '是', '常见', '的', '病', '。'], 'A cold is a common illness.', 'Masuk angin adalah penyakit yang umum.'),
        },
        { kind: K.Listen, word: '牙', options: ['牙', '腿', '药'] },
        {
          kind: K.Build,
          sentence: say(['我', '的', '牙', '疼', '得', '很', '。'], 'My tooth really hurts.', 'Gigi saya sakit sekali.'),
          distractors: ['吗', '地'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '哪儿', '不', '舒服', '？'], 'Where does it feel bad?', 'Bagian mana yang tidak enak?'),
          options: [
            say(['我', '头', '疼', '得', '很', '，', '腿', '也', '疼', '。'], 'My head really hurts, and my legs hurt too.', 'Kepala saya sakit sekali, kaki juga sakit.'),
            say(['我', '有', '一', '个', '妹妹', '。'], 'I have a younger sister.', 'Saya punya seorang adik perempuan.'),
            say(['我', '喜欢', '红色', '。'], 'I like red.', 'Saya suka merah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['感冒', '常见', '吗', '？'], 'Are colds common?', 'Apakah masuk angin umum?'),
          options: [
            say(['很', '常见', '，', '最近', '很', '多', '人', '感冒', '了', '。'], 'Very common. Lots of people have had colds lately.', 'Sangat umum, akhir-akhir ini banyak orang masuk angin.'),
            say(['我', '去', '商店', '。'], "I'm going to the shop.", 'Saya pergi ke toko.'),
            say(['他', '是', '老师', '。'], 'He is a teacher.', 'Dia guru.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '腿', options: ['tuī', 'tuí', 'tuǐ'] },
        {
          kind: K.Speak,
          sentence: say(['妈妈', '给', '丽娜', '检查', '身体', '。'], 'Mum gives Rina a check-up.', 'Ibu memeriksa badan Rina.'),
        },
        { kind: K.Write, word: '牙', char: '牙' },
        { kind: K.Match, words: ['检查', '病人', '腿', '牙', '常见'] },
      ],
    },
    {
      id: 'hsk3-u9-l3',
      title: { en: "You'd better rest", id: 'Sebaiknya kamu istirahat' },
      teaches: ['需要', '应该', '得_dei', '该', '最好'],
      exercises: [
        {
          kind: K.NewWord,
          word: '需要',
          example: say(['你', '需要', '休息', '。'], 'You need to rest.', 'Kamu perlu istirahat.'),
        },
        {
          kind: K.NewWord,
          word: '应该',
          example: say(['你', '应该', '多', '喝', '水', '。'], 'You should drink more water.', 'Kamu seharusnya banyak minum air.'),
        },
        {
          kind: K.NewWord,
          word: '得_dei',
          example: say(['你', '得_dei', '去', '医院', '。'], 'You have to go to the hospital.', 'Kamu harus pergi ke rumah sakit.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 152〕需要、应该、该、得 (děi)', id: '〔三级 152〕需要、应该、该、得 (děi)' },
            pattern: '需要 / 应该 / 该 / 得 + verb',
            rule: {
              en: '应该 and 该 = should; 需要 = need to; 得 (read děi) = must, have to, mostly in speech. Its negative is 不用, not 不得.',
              id: '应该 dan 该 = seharusnya; 需要 = perlu; 得 (dibaca děi) = harus, terutama dalam percakapan. Bentuk negatifnya 不用, bukan 不得.',
            },
            examples: [
              say(['你', '得_dei', '多', '休息', '。'], 'You must rest more.', 'Kamu harus banyak istirahat.'),
              say(['病人', '需要', '吃', '药', '。'], 'The patient needs to take medicine.', 'Pasien perlu minum obat.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '该',
          example: say(['你', '该', '吃', '药', '了', '。'], "It's time for your medicine.", 'Sudah waktunya kamu minum obat.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 200〕该……了 "it’s time to …"', id: '〔三级 200〕该……了 "sudah waktunya …"' },
            pattern: '（subject +）该 + verb + 了',
            rule: {
              en: '该 + verb + 了 says it is now time to do something.',
              id: '该 + kata kerja + 了 berarti sudah waktunya melakukan sesuatu.',
            },
            examples: [
              say(['十', '点', '了', '，', '该', '睡觉', '了', '。'], "It's ten o'clock. Time for bed.", 'Sudah jam sepuluh, waktunya tidur.'),
              say(['该', '吃', '药', '了', '。'], "It's time to take the medicine.", 'Sudah waktunya minum obat.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '最好',
          example: say(['你', '最好', '在', '家', '休息', '。'], "You'd better rest at home.", 'Sebaiknya kamu istirahat di rumah.'),
        },
        { kind: K.ChooseMeaning, word: '最好', options: ['最好', '需要', '应该'] },
        {
          kind: K.Build,
          sentence: say(['你', '应该', '多', '喝', '水', '，', '多', '休息', '。'], 'You should drink more water and rest more.', 'Kamu seharusnya banyak minum air dan banyak istirahat.'),
          distractors: ['吗', '得'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['医生', '说', '什么', '了', '？'], 'What did the doctor say?', 'Dokter bilang apa?'),
          options: [
            say(['医生', '说', '我', '得_dei', '多', '休息', '，', '多', '喝', '水', '。'], 'The doctor said I must rest and drink lots of water.', 'Dokter bilang saya harus banyak istirahat dan banyak minum air.'),
            say(['我', '今天', '很', '高兴', '。'], "I'm very happy today.", 'Hari ini saya senang sekali.'),
            say(['我', '买', '了', '一', '件', '衬衫', '。'], 'I bought a shirt.', 'Saya membeli sebuah kemeja.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我', '有点儿', '发烧', '，', '应该', '怎么', '做', '？'], "I've got a bit of a fever. What should I do?", 'Saya agak demam, sebaiknya bagaimana?'),
          options: [
            say(['你', '最好', '在', '家', '休息', '。'], "You'd better rest at home.", 'Sebaiknya kamu istirahat di rumah.'),
            say(['我', '是', '医生', '。'], "I'm a doctor.", 'Saya dokter.'),
            say(['我', '吃', '饱', '了', '。'], "I'm full.", 'Saya sudah kenyang.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '该', options: ['gāi', 'gǎi', 'gài'] },
        {
          kind: K.Speak,
          sentence: say(['十', '点', '了', '，', '该', '睡觉', '了', '。'], "It's ten o'clock. Time for bed.", 'Sudah jam sepuluh, waktunya tidur.'),
        },
        { kind: K.Write, word: '该', char: '该' },
        { kind: K.Match, words: ['需要', '应该', '得_dei', '该', '最好'] },
      ],
    },
    {
      id: 'hsk3-u9-l4',
      title: { en: 'Grandpa in hospital', id: 'Kakek di rumah sakit' },
      teaches: ['住院', '只能', '不行', '差不多', '出院'],
      exercises: [
        {
          kind: K.NewWord,
          word: '住院',
          example: say(['爷爷', '生病', '了', '，', '住院', '了', '。'], 'Grandpa is ill and in hospital.', 'Kakek sakit dan dirawat di rumah sakit.'),
        },
        {
          kind: K.NewWord,
          word: '只能',
          example: say(['爷爷', '只能', '在', '医院', '休息', '。'], 'Grandpa can only rest in the hospital.', 'Kakek hanya bisa istirahat di rumah sakit.'),
        },
        {
          kind: K.NewWord,
          word: '不行',
          example: say(['发烧', '了', '还', '去', '学校', '？', '不行', '！'], "Going to school with a fever? No way!", 'Demam masih mau ke sekolah? Tidak boleh!'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 196〕一点儿也不 "not at all"', id: '〔三级 196〕一点儿也不 "sama sekali tidak"' },
            pattern: '一点儿 + 也 + 不 + adjective / verb',
            rule: {
              en: '一点儿也不 before an adjective or verb means "not … at all".',
              id: '一点儿也不 sebelum kata sifat atau kata kerja berarti "sama sekali tidak …".',
            },
            examples: [
              say(['爷爷', '一点儿', '也', '不', '累', '。'], "Grandpa isn't tired at all.", 'Kakek sama sekali tidak lelah.'),
              say(['这', '个', '药', '一点儿', '也', '不', '好吃', '。'], "This medicine doesn't taste good at all.", 'Obat ini sama sekali tidak enak.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '差不多',
          example: say(['爷爷', '的', '病', '差不多', '好', '了', '。'], "Grandpa's illness is almost better.", 'Sakit Kakek hampir sembuh.'),
        },
        {
          kind: K.NewWord,
          word: '出院',
          example: say(['爷爷', '明天', '出院', '。'], 'Grandpa leaves hospital tomorrow.', 'Kakek keluar dari rumah sakit besok.'),
        },
        { kind: K.ChooseHanzi, word: '出院', options: ['出院', '住院', '医院'] },
        {
          kind: K.Build,
          sentence: say(
            ['爷爷', '的', '病', '差不多', '好', '了', '，', '明天', '出院', '。'],
            "Grandpa is almost better; he leaves hospital tomorrow.",
            'Kakek hampir sembuh, besok keluar dari rumah sakit.',
          ),
          distractors: ['吗', '不行'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['爷爷', '身体', '怎么样', '了', '？'], 'How is Grandpa doing now?', 'Bagaimana kesehatan Kakek sekarang?'),
          options: [
            say(['差不多', '好', '了', '，', '他', '一点儿', '也', '不', '累', '。'], "He's almost better, and not tired at all.", 'Hampir sembuh, dia sama sekali tidak lelah.'),
            say(['我', '买', '了', '一', '双', '鞋', '。'], 'I bought a pair of shoes.', 'Saya membeli sepasang sepatu.'),
            say(['我', '在', '学校', '。'], "I'm at school.", 'Saya di sekolah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我', '发烧', '了', '，', '可以', '去', '学校', '吗', '？'], "I have a fever. Can I go to school?", 'Saya demam, boleh ke sekolah?'),
          options: [
            say(['不行', '，', '你', '只能', '在', '家', '休息', '。'], 'No, you can only rest at home.', 'Tidak boleh, kamu hanya bisa istirahat di rumah.'),
            say(['我', '叫', '李明', '。'], 'My name is Li Ming.', 'Nama saya Li Ming.'),
            say(['我', '喜欢', '吃', '鱼', '。'], 'I like eating fish.', 'Saya suka makan ikan.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '出院', options: ['chūyuàn', 'chúyuàn', 'chūyuǎn'] },
        {
          kind: K.Speak,
          sentence: say(['爷爷', '的', '病', '差不多', '好', '了', '。'], "Grandpa's illness is almost better.", 'Sakit Kakek hampir sembuh.'),
        },
        { kind: K.Write, word: '住院', char: '院' },
        { kind: K.Match, words: ['住院', '只能', '不行', '差不多', '出院'] },
      ],
    },
    {
      id: 'hsk3-u9-l5',
      title: { en: 'Stay healthy, stay safe', id: 'Tetap sehat, tetap aman' },
      teaches: ['健康', '注意', '小心', '安全'],
      exercises: [
        {
          kind: K.NewWord,
          word: '健康',
          example: say(['运动', '对', '健康', '很', '好', '。'], 'Exercise is good for your health.', 'Olahraga baik untuk kesehatan.'),
        },
        {
          kind: K.NewWord,
          word: '注意',
          example: say(['你', '要', '注意', '身体', '。'], 'Take care of your health.', 'Kamu harus menjaga kesehatan.'),
        },
        {
          kind: K.NewWord,
          word: '小心',
          example: say(['小心', '！', '路上', '车', '很', '多', '。'], 'Be careful! There are lots of cars on the road.', 'Hati-hati! Di jalan banyak mobil.'),
        },
        {
          kind: K.NewWord,
          word: '安全',
          example: say(['晚上', '一', '个', '人', '出去', '不', '安全', '。'], "Going out alone at night isn't safe.", 'Keluar sendirian malam hari tidak aman.'),
        },
        { kind: K.ChooseMeaning, word: '安全', options: ['安全', '健康', '小心'] },
        { kind: K.Listen, word: '注意', options: ['注意', '小心', '健康'] },
        {
          kind: K.Build,
          sentence: say(['你', '要', '注意', '身体', '健康', '。'], 'You should look after your health.', 'Kamu harus menjaga kesehatan badan.'),
          distractors: ['吗', '得'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['怎么样', '才', '能', '身体', '健康', '？'], 'How can you stay healthy?', 'Bagaimana supaya badan sehat?'),
          options: [
            say(['多', '运动', '，', '早', '睡觉', '，', '少', '吃', '糖', '。'], 'Exercise more, go to bed early, and eat less sugar.', 'Banyak olahraga, tidur cepat, sedikit makan gula.'),
            say(['我', '是', '印度尼西亚', '人', '。'], "I'm Indonesian.", 'Saya orang Indonesia.'),
            say(['医院', '在', '前面', '。'], 'The hospital is ahead.', 'Rumah sakitnya di depan.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我', '去', '医院', '看', '爷爷', '。'], "I'm going to the hospital to see Grandpa.", 'Saya mau ke rumah sakit menjenguk Kakek.'),
          options: [
            say(['路上', '小心', '！'], 'Take care on the way!', 'Hati-hati di jalan!'),
            say(['我', '不', '喝', '咖啡', '。'], "I don't drink coffee.", 'Saya tidak minum kopi.'),
            say(['今天', '是', '我', '的', '生日', '。'], "Today is my birthday.", 'Hari ini ulang tahun saya.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '健康', options: ['jiànkāng', 'jiānkāng', 'jiànkàng'] },
        {
          kind: K.Speak,
          sentence: say(['路上', '小心', '，', '注意', '安全', '！'], 'Take care on the way and stay safe!', 'Hati-hati di jalan, jaga keselamatan!'),
        },
        { kind: K.Write, word: '安全', char: '全' },
        { kind: K.Match, words: ['健康', '注意', '小心', '安全', '病人'] },
      ],
    },
    HSK3_U9_TEXT,
    {
      id: 'hsk3-u9-l6',
      title: { en: 'Review: seeing a doctor', id: 'Ulangan: berobat' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '发烧', options: ['发烧', '感冒', '检查'] },
        { kind: K.Listen, word: '最近', options: ['最近', '最好', '刚才'] },
        { kind: K.ChooseHanzi, word: '腿', options: ['腿', '牙', '手'] },
        {
          kind: K.Build,
          sentence: say(
            ['一', '天', '吃', '三', '次', '药', '，', '多', '喝', '水', '。'],
            'Take the medicine three times a day and drink lots of water.',
            'Minum obat tiga kali sehari dan banyak minum air.',
          ),
          distractors: ['双', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['医生', '让', '你', '一', '天', '吃', '几', '次', '药', '？'], 'How many times a day did the doctor tell you to take the medicine?', 'Dokter menyuruhmu minum obat berapa kali sehari?'),
          options: [
            say(['三', '次', '，', '吃', '了', '饭', '就', '吃', '药', '。'], 'Three times, right after meals.', 'Tiga kali, langsung setelah makan.'),
            say(['我', '前天', '去', '了', '商场', '。'], 'I went to the mall the day before yesterday.', 'Kemarin lusa saya pergi ke mal.'),
            say(['我', '的', '腿', '很', '长', '。'], 'My legs are long.', 'Kaki saya panjang.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '差不多', options: ['差不多', '不行', '只能'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['刚才', '你', '去', '哪儿', '了', '？'], 'Where did you go just now?', 'Barusan kamu ke mana?'),
          options: [
            say(['我', '去', '医院', '看', '病人', '了', '。'], 'I went to the hospital to visit a patient.', 'Saya ke rumah sakit menjenguk orang sakit.'),
            say(['我', '最', '喜欢', '香蕉', '。'], 'I like bananas best.', 'Saya paling suka pisang.'),
            say(['我', '妈妈', '是', '医生', '。'], 'My mum is a doctor.', 'Ibu saya dokter.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['爷爷', '住', '了', '五', '天', '医院', '，', '今天', '出院', '了', '。'], 'Grandpa stayed in hospital for five days and left today.', 'Kakek dirawat lima hari di rumah sakit dan hari ini keluar.'),
          distractors: ['吗', '该'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['妈妈', '，', '我', '的', '牙', '疼', '得', '很', '。'], 'Mum, my tooth really hurts.', 'Bu, gigi saya sakit sekali.'),
          options: [
            say(['我', '给', '你', '检查', '一下', '。'], "Let me have a look.", 'Ibu periksa sebentar.'),
            say(['我', '一点儿', '也', '不', '累', '。'], "I'm not tired at all.", 'Saya sama sekali tidak lelah.'),
            say(['今天', '天气', '很', '好', '。'], 'The weather is nice today.', 'Cuaca hari ini bagus.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '常见', options: ['常见', '看见', '再见'] },
        { kind: K.Tone, word: '牙', options: ['yā', 'yá', 'yǎ'] },
        {
          kind: K.Speak,
          sentence: say(['你', '得_dei', '多', '休息', '，', '最好', '别', '出去', '。'], "You must rest more, and you'd better not go out.", 'Kamu harus banyak istirahat, sebaiknya jangan keluar.'),
        },
        { kind: K.Write, word: '检查', char: '查' },
        { kind: K.Match, words: ['感冒', '需要', '应该', '住院', '小心'] },
      ],
    },
  ],
};
