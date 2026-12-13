import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT19 has Rina telling Li Ming about her family and her childhood in
 * Jakarta: her parents, the dream of studying in China, pocket money, chores,
 * praise and scolding. It uses 2025 levels 1–3, level-4 words of earlier HSK 4
 * units (夜 and 散步 from unit 14) and this unit's level-4 words. Grammar:
 * 〔四级 270〕无A无B, 〔四级 301〕把 + verb + 动量/时量补语 and 〔四级 304〕
 * 表扬/批评 + someone + verb. All text is original.
 */
export const HSK4_UNIT19: Unit = {
  id: 'hsk4-u19',
  level: 4,
  title: { en: 'Family & childhood', id: 'Keluarga & masa kecil' },
  scene: {
    en: 'Rina tells Li Ming about her family, her childhood dream and growing up in Jakarta',
    id: 'Rina bercerita kepada Li Ming tentang keluarganya, mimpi masa kecilnya, dan tumbuh besar di Jakarta',
  },
  emblem: '童年',
  lessons: [
    {
      id: 'hsk4-u19-l1',
      title: { en: 'Rina’s parents', id: 'Orang tua Rina' },
      teaches: ['家庭', '父母', '父亲', '母亲', '家长', '俩'],
      exercises: [
        {
          kind: K.NewWord,
          word: '家庭',
          example: say(['丽娜', '的', '家庭', '有', '五', '口', '人', '。'], "Rina's family has five people.", 'Keluarga Rina ada lima orang.'),
        },
        {
          kind: K.NewWord,
          word: '父母',
          example: say(['丽娜', '的', '父母', '都', '在', '雅加达', '。'], "Rina's parents are both in Jakarta.", 'Orang tua Rina dua-duanya di Jakarta.'),
        },
        { kind: K.ChooseMeaning, word: '父母', options: ['父母', '家庭', '家长'] },
        {
          kind: K.NewWord,
          word: '父亲',
          example: say(['她', '的', '父亲', '在', '公司', '工作', '。'], 'Her father works at a company.', 'Ayahnya bekerja di sebuah perusahaan.'),
        },
        {
          kind: K.NewWord,
          word: '母亲',
          example: say(['她', '的', '母亲', '是', '医生', '。'], 'Her mother is a doctor.', 'Ibunya seorang dokter.'),
        },
        { kind: K.Listen, word: '母亲', options: ['母亲', '父亲', '父母'] },
        {
          kind: K.NewWord,
          word: '家长',
          example: say(
            ['弟弟', '的', '学校', '请', '家长', '去', '一', '次', '。'],
            "Her little brother's school asked the parents to come in once.",
            'Sekolah adiknya meminta orang tua murid datang sekali.',
          ),
        },
        {
          kind: K.NewWord,
          word: '俩',
          example: say(['他们', '俩', '是', '好', '朋友', '。'], 'The two of them are good friends.', 'Mereka berdua bersahabat.'),
        },
        {
          kind: K.Build,
          sentence: say(['她', '的', '母亲', '是', '医生', '。'], 'Her mother is a doctor.', 'Ibunya seorang dokter.'),
          distractors: ['父亲', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '的', '家庭', '有', '几', '口', '人', '？'], 'How many people are in your family?', 'Keluargamu ada berapa orang?'),
          options: [
            say(['他们', '俩', '是', '好', '朋友', '。'], 'The two of them are good friends.', 'Mereka berdua bersahabat.'),
            say(['我', '的', '父母', '在', '家', '。'], 'My parents are at home.', 'Orang tua saya di rumah.'),
            say(
              ['四', '口', '人', '，', '父母', '，', '哥哥', '和', '我', '。'],
              'Four: my parents, my older brother and me.',
              'Empat orang: orang tua, kakak laki-laki, dan saya.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '家庭', options: ['jiātíng', 'jiātǐng', 'jiàtíng'] },
        {
          kind: K.Speak,
          sentence: say(['丽娜', '的', '父母', '都', '在', '雅加达', '。'], "Rina's parents are both in Jakarta.", 'Orang tua Rina dua-duanya di Jakarta.'),
        },
        { kind: K.Write, word: '父亲', char: '父' },
        { kind: K.Match, words: ['家庭', '父母', '父亲', '母亲', '家长'] },
      ],
    },
    {
      id: 'hsk4-u19-l2',
      title: { en: 'Parents and children', id: 'Orang tua dan anak' },
      teaches: ['父女', '父子', '母女', '母子', '生', '儿童'],
      exercises: [
        {
          kind: K.NewWord,
          word: '父女',
          example: say(['这', '是', '一', '张', '父女', '的', '照片', '。'], 'This is a photo of a father and his daughter.', 'Ini foto ayah dan anak perempuannya.'),
        },
        {
          kind: K.NewWord,
          word: '父子',
          example: say(
            ['李明', '和', '爸爸', '是', '父子', '，', '他们', '都', '喜欢', '踢', '足球', '。'],
            'Li Ming and his dad, father and son, both love football.',
            'Li Ming dan ayahnya, ayah dan anak, sama-sama suka sepak bola.',
          ),
        },
        { kind: K.ChooseMeaning, word: '父子', options: ['父子', '父女', '母子'] },
        {
          kind: K.NewWord,
          word: '母女',
          example: say(
            ['丽娜', '和', '妈妈', '是', '母女', '，', '她们', '常常', '一起', '做饭', '。'],
            'Rina and her mum, mother and daughter, often cook together.',
            'Rina dan ibunya, ibu dan anak, sering memasak bersama.',
          ),
        },
        {
          kind: K.NewWord,
          word: '母子',
          example: say(['母子', '俩', '在', '公园', '里', '散步', '。'], 'Mother and son are taking a walk in the park.', 'Ibu dan anak laki-lakinya berjalan-jalan di taman.'),
        },
        { kind: K.ChooseMeaning, word: '母女', options: ['母女', '母子', '父女'] },
        {
          kind: K.NewWord,
          word: '生',
          example: say(['丽娜', '是', '八', '月', '十', '七', '号', '生', '的', '。'], 'Rina was born on 17 August.', 'Rina lahir tanggal 17 Agustus.'),
        },
        {
          kind: K.NewWord,
          word: '儿童',
          example: say(['这', '本', '书', '是', '给', '儿童', '看', '的', '。'], 'This book is for children.', 'Buku ini untuk anak-anak.'),
        },
        { kind: K.Listen, word: '儿童', options: ['儿童', '儿子', '同学'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 301〕 把 + verb + how many times / how long', id: '〔四级 301〕 把 + kata kerja + berapa kali / berapa lama' },
            pattern: 'A + 把 + B + verb + 了 + 两遍 / 好几天 …',
            rule: {
              en: 'After 把 + object, the verb can end with how many times (两遍) or how long (好几天) the action happened to that object.',
              id: 'Setelah 把 + objek, kata kerja bisa diakhiri dengan berapa kali (两遍) atau berapa lama (好几天) tindakan itu terjadi pada objek tersebut.',
            },
            examples: [
              say(
                ['妈妈', '把', '这', '张', '父女', '的', '照片', '看', '了', '好', '几', '遍', '。'],
                'Mum looked at the father-and-daughter photo several times.',
                'Ibu melihat foto ayah dan anak perempuan itu beberapa kali.',
              ),
              say(
                ['他', '把', '这', '个', '问题', '想', '了', '好', '几', '天', '。'],
                'He thought about this question for several days.',
                'Dia memikirkan masalah ini selama beberapa hari.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['丽娜', '把', '课文', '读', '了', '两', '遍', '。'],
            'Rina read the text twice.',
            'Rina membaca teks itu dua kali.',
          ),
          distractors: ['吗', '次'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这', '个', '鸡蛋', '能', '吃', '吗', '？'], 'Can I eat this egg?', 'Telur ini boleh dimakan?'),
          options: [
            say(['不', '能', '，', '它', '还是', '生', '的', '。'], "No, it's still raw.", 'Jangan, telurnya masih mentah.'),
            say(['我', '是', '八', '月', '生', '的', '。'], 'I was born in August.', 'Saya lahir bulan Agustus.'),
            say(['他们', '是', '母子', '。'], "They're mother and son.", 'Mereka ibu dan anak laki-laki.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '儿童', options: ['értóng', 'ěrtóng', 'értǒng'] },
        {
          kind: K.Speak,
          sentence: say(['丽娜', '是', '八', '月', '十', '七', '号', '生', '的', '。'], 'Rina was born on 17 August.', 'Rina lahir tanggal 17 Agustus.'),
        },
        { kind: K.Write, word: '母女', char: '母' },
        { kind: K.Match, words: ['父女', '父子', '母女', '母子', '儿童'] },
      ],
    },
    {
      id: 'hsk4-u19-l3',
      title: { en: 'A childhood dream', id: 'Mimpi masa kecil' },
      teaches: ['童年', '梦', '做梦', '当时', '从此', '无'],
      exercises: [
        {
          kind: K.NewWord,
          word: '童年',
          example: say(['丽娜', '的', '童年', '是', '在', '雅加达', '过', '的', '。'], 'Rina spent her childhood in Jakarta.', 'Rina menghabiskan masa kecilnya di Jakarta.'),
        },
        {
          kind: K.NewWord,
          word: '梦',
          example: say(
            ['去', '中国', '留学', '是', '丽娜', '小时候', '的', '梦', '。'],
            'Studying in China was Rina’s childhood dream.',
            'Kuliah di Tiongkok adalah mimpi masa kecil Rina.',
          ),
        },
        {
          kind: K.NewWord,
          word: '做梦',
          example: say(
            ['她', '常常', '做梦', '，', '梦', '见', '自己', '在', '北京', '。'],
            'She often dreamed that she was in Beijing.',
            'Dia sering bermimpi dirinya ada di Beijing.',
          ),
        },
        { kind: K.ChooseMeaning, word: '童年', options: ['童年', '梦', '当时'] },
        {
          kind: K.NewWord,
          word: '当时',
          example: say(['当时', '她', '只', '有', '十', '岁', '。'], 'She was only ten at the time.', 'Waktu itu dia baru sepuluh tahun.'),
        },
        {
          kind: K.NewWord,
          word: '从此',
          example: say(
            ['她', '看', '了', '一', '个', '中国', '电影', '，', '从此', '喜欢', '上', '了', '中文', '。'],
            'She watched a Chinese film, and from then on she loved Chinese.',
            'Dia menonton sebuah film Tiongkok, dan sejak itu dia jatuh cinta pada bahasa Mandarin.',
          ),
        },
        { kind: K.Listen, word: '从此', options: ['从此', '聪明', '错'] },
        {
          kind: K.NewWord,
          word: '无',
          example: say(
            ['弟弟', '生病', '了', '，', '妈妈', '无', '日', '无', '夜', '地', '照顾', '他', '。'],
            'Her little brother was ill, and Mum looked after him day and night.',
            'Adiknya sakit, dan Ibu merawatnya siang dan malam.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 270〕 无A无B: without any A or B', id: '〔四级 270〕 无A无B: tanpa A dan tanpa B' },
            pattern: '无 + A + 无 + B',
            rule: {
              en: 'Put 无 "without" before two related one-syllable words to stress "none at all": 无日无夜 "without day or night", i.e. all the time, day and night. It is a fixed, slightly formal four-character phrase.',
              id: 'Letakkan 无 "tanpa" di depan dua kata satu suku kata yang berhubungan untuk menekankan "sama sekali tidak": 无日无夜 "tanpa siang tanpa malam", artinya terus-menerus, siang dan malam. Ini frasa empat karakter yang tetap dan agak formal.',
            },
            examples: [
              say(
                ['妈妈', '无', '日', '无', '夜', '地', '照顾', '生病', '的', '弟弟', '。'],
                'Mum looked after her sick son day and night.',
                'Ibu merawat adik yang sakit siang dan malam.',
              ),
              say(
                ['考试', '前', '，', '他', '无', '日', '无', '夜', '地', '学习', '。'],
                'Before the exam he studied day and night.',
                'Sebelum ujian, dia belajar siang dan malam.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['当时', '她', '只', '有', '十', '岁', '。'],
            'She was only ten at the time.',
            'Waktu itu dia baru sepuluh tahun.',
          ),
          distractors: ['从此', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '小时候', '的', '梦', '是', '什么', '？'], 'What was your childhood dream?', 'Apa mimpimu waktu kecil?'),
          options: [
            say(['我', '十', '岁', '。'], "I'm ten.", 'Saya sepuluh tahun.'),
            say(['我', '想', '做', '医生', '，', '帮助', '别人', '。'], 'I wanted to be a doctor and help people.', 'Saya ingin jadi dokter dan membantu orang lain.'),
            say(['我', '昨天', '没有', '做梦', '。'], "I didn't dream last night.", 'Kemarin saya tidak bermimpi.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '童年', options: ['tóngnián', 'tōngnián', 'tóngniǎn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['去', '中国', '留学', '是', '丽娜', '小时候', '的', '梦', '。'],
            'Studying in China was Rina’s childhood dream.',
            'Kuliah di Tiongkok adalah mimpi masa kecil Rina.',
          ),
        },
        { kind: K.Write, word: '梦', char: '梦' },
        { kind: K.Match, words: ['童年', '梦', '做梦', '当时', '从此'] },
      ],
    },
    {
      id: 'hsk4-u19-l4',
      title: { en: 'Every age of life', id: 'Setiap tahap usia' },
      teaches: ['年龄', '少年', '青年', '中年', '老年', '日子'],
      exercises: [
        {
          kind: K.NewWord,
          word: '年龄',
          example: say(['请', '写', '上', '你', '的', '年龄', '。'], 'Please write your age.', 'Silakan tulis umurmu.'),
        },
        {
          kind: K.NewWord,
          word: '少年',
          example: say(['弟弟', '已经', '是', '一', '个', '少年', '了', '。'], 'Her little brother is already a teenager.', 'Adiknya sudah remaja.'),
        },
        {
          kind: K.NewWord,
          word: '青年',
          example: say(['很', '多', '青年', '来', '北京', '工作', '。'], 'Many young people come to Beijing to work.', 'Banyak pemuda datang ke Beijing untuk bekerja.'),
        },
        { kind: K.ChooseMeaning, word: '青年', options: ['青年', '少年', '老年'] },
        {
          kind: K.NewWord,
          word: '中年',
          example: say(['王', '老师', '已经', '是', '中年', '人', '了', '。'], 'Teacher Wang is already middle-aged.', 'Guru Wang sudah paruh baya.'),
        },
        {
          kind: K.NewWord,
          word: '老年',
          example: say(
            ['很', '多', '老年', '人', '早上', '在', '公园', '里', '运动', '。'],
            'Many elderly people exercise in the park in the morning.',
            'Banyak orang lanjut usia berolahraga di taman pagi-pagi.',
          ),
        },
        { kind: K.Listen, word: '中年', options: ['中年', '中文', '中间'] },
        {
          kind: K.NewWord,
          word: '日子',
          example: say(['在', '北京', '的', '日子', '很', '快乐', '。'], 'Life in Beijing is happy.', 'Hari-hari di Beijing sangat menyenangkan.'),
        },
        {
          kind: K.Build,
          sentence: say(['在', '北京', '的', '日子', '很', '快乐', '。'], 'Life in Beijing is happy.', 'Hari-hari di Beijing sangat menyenangkan.'),
          distractors: ['年龄', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '弟弟', '多', '大', '了', '？'], 'How old is your little brother?', 'Adikmu umur berapa?'),
          options: [
            say(['他', '十', '四', '岁', '，', '是', '一', '个', '少年', '了', '。'], "He's fourteen, a teenager now.", 'Dia empat belas tahun, sudah remaja.'),
            say(['他', '在', '公园', '里', '。'], "He's in the park.", 'Dia di taman.'),
            say(['日子', '很', '快乐', '。'], 'Life is happy.', 'Hidup ini menyenangkan.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '年龄', options: ['niánlíng', 'niánlǐng', 'niānlíng'] },
        {
          kind: K.Speak,
          sentence: say(['很', '多', '青年', '来', '北京', '工作', '。'], 'Many young people come to Beijing to work.', 'Banyak pemuda datang ke Beijing untuk bekerja.'),
        },
        { kind: K.Write, word: '少年', char: '少' },
        { kind: K.Match, words: ['年龄', '少年', '青年', '中年', '老年'] },
      ],
    },
    {
      id: 'hsk4-u19-l5',
      title: { en: 'Pocket money and chores', id: 'Uang jajan dan pekerjaan rumah' },
      teaches: ['零花钱', '干活儿', '懒', '笨', '批评', '表扬'],
      exercises: [
        {
          kind: K.NewWord,
          word: '零花钱',
          example: say(
            ['小时候', '爸爸', '每', '个', '星期', '给', '丽娜', '零花钱', '。'],
            'When Rina was little, Dad gave her pocket money every week.',
            'Waktu Rina kecil, Ayah memberinya uang jajan setiap minggu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '干活儿',
          example: say(['丽娜', '常常', '帮', '妈妈', '干活儿', '。'], 'Rina often helped Mum with the chores.', 'Rina sering membantu Ibu mengerjakan pekerjaan rumah.'),
        },
        { kind: K.ChooseMeaning, word: '零花钱', options: ['零花钱', '干活儿', '红色'] },
        {
          kind: K.NewWord,
          word: '懒',
          example: say(['弟弟', '有点儿', '懒', '，', '早上', '不', '想', '起床', '。'], "Her little brother is a bit lazy and doesn't want to get up in the morning.", 'Adiknya agak malas, pagi-pagi tidak mau bangun.'),
        },
        {
          kind: K.NewWord,
          word: '笨',
          example: say(['我', '太', '笨', '了', '，', '这', '个', '字', '又', '写', '错', '了', '。'], "I'm so slow! I wrote this character wrong again.", 'Saya bodoh sekali, huruf ini salah tulis lagi.'),
        },
        { kind: K.ChooseMeaning, word: '懒', options: ['懒', '笨', '累'] },
        {
          kind: K.NewWord,
          word: '批评',
          example: say(['妈妈', '批评', '弟弟', '不', '做', '作业', '。'], 'Mum scolded her little brother for not doing his homework.', 'Ibu menegur adik karena tidak mengerjakan PR.'),
        },
        {
          kind: K.NewWord,
          word: '表扬',
          example: say(['老师', '表扬', '丽娜', '帮助', '了', '同学', '。'], 'The teacher praised Rina for helping a classmate.', 'Guru memuji Rina karena membantu teman sekelas.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 304〕 表扬 / 批评 + someone + what they did', id: '〔四级 304〕 表扬 / 批评 + seseorang + apa yang dilakukan' },
            pattern: 'A + 表扬/批评 + B + verb phrase',
            rule: {
              en: 'After 表扬 "praise" or 批评 "criticise", name the person, then say what that person did: 老师表扬丽娜帮助了同学 "The teacher praised Rina for helping a classmate."',
              id: 'Setelah 表扬 "memuji" atau 批评 "menegur", sebutkan orangnya, lalu apa yang dia lakukan: 老师表扬丽娜帮助了同学 "Guru memuji Rina karena membantu teman sekelas."',
            },
            examples: [
              say(['老师', '表扬', '我', '作业', '写', '得', '很', '认真', '。'], 'The teacher praised me for doing my homework carefully.', 'Guru memuji saya karena mengerjakan PR dengan teliti.'),
              say(['妈妈', '总是', '批评', '我', '起床', '太', '晚', '。'], 'Mum always tells me off for getting up too late.', 'Ibu selalu menegur saya karena bangun terlalu siang.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['老师', '表扬', '丽娜', '帮助', '了', '同学', '。'], 'The teacher praised Rina for helping a classmate.', 'Guru memuji Rina karena membantu teman sekelas.'),
          distractors: ['批评', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '小时候', '有', '零花钱', '吗', '？'], 'Did you get pocket money as a child?', 'Waktu kecil kamu dapat uang jajan?'),
          options: [
            say(['我', '太', '笨', '了', '。'], "I'm so slow.", 'Saya bodoh sekali.'),
            say(['老师', '批评', '我', '了', '。'], 'The teacher told me off.', 'Guru menegur saya.'),
            say(
              ['有', '，', '我', '帮', '妈妈', '干活儿', '，', '她', '就', '给', '我', '零花钱', '。'],
              'Yes. When I helped Mum with chores, she gave me pocket money.',
              'Ada. Kalau saya membantu Ibu, dia memberi saya uang jajan.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '批评', options: ['pīpíng', 'pípíng', 'pīpǐng'] },
        {
          kind: K.Speak,
          sentence: say(['丽娜', '常常', '帮', '妈妈', '干活儿', '。'], 'Rina often helped Mum with the chores.', 'Rina sering membantu Ibu mengerjakan pekerjaan rumah.'),
        },
        { kind: K.Write, word: '表扬', char: '表' },
        { kind: K.Match, words: ['零花钱', '干活儿', '懒', '批评', '表扬'] },
      ],
    },
    {
      id: 'hsk4-u19-review',
      title: { en: 'Review: growing up', id: 'Ulasan: tumbuh besar' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '童年', options: ['童年', '儿童', '青年'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            [
              '丽娜', '的', '童年', '是', '在', '雅加达', '过', '的', '。',
              '当时', '她', '常常', '帮', '母亲', '干活儿', '，', '父亲', '每', '个', '星期', '给', '她', '零花钱', '。',
              '十', '岁', '那', '年', '，', '她', '看', '了', '一', '个', '中国', '电影', '，', '从此', '有', '了', '一', '个', '梦', '。',
              '现在', '她', '在', '北京', '留学', '，', '那', '个', '梦', '是', '什么', '？',
            ],
            "Rina spent her childhood in Jakarta. Back then she often helped her mother with chores, and her father gave her pocket money every week. When she was ten she watched a Chinese film, and from then on she had a dream. Now she is studying in Beijing. What was that dream?",
            'Rina menghabiskan masa kecilnya di Jakarta. Waktu itu dia sering membantu ibunya, dan ayahnya memberinya uang jajan setiap minggu. Saat umur sepuluh tahun dia menonton film Tiongkok, dan sejak itu dia punya sebuah mimpi. Sekarang dia kuliah di Beijing. Apa mimpi itu?',
          ),
          options: [
            say(['去', '中国', '留学', '。'], 'To study in China.', 'Kuliah di Tiongkok.'),
            say(['做', '医生', '。'], 'To be a doctor.', 'Menjadi dokter.'),
            say(['有', '很', '多', '零花钱', '。'], 'To have lots of pocket money.', 'Punya banyak uang jajan.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '小时候', '妈妈', '批评', '过', '你', '吗', '？'], 'Did your mum ever tell you off when you were little?', 'Waktu kecil, ibumu pernah menegurmu?'),
          options: [
            say(['他们', '是', '父子', '。'], "They're father and son.", 'Mereka ayah dan anak laki-laki.'),
            say(['批评', '过', '，', '她', '批评', '我', '太', '懒', '。'], 'Yes, she told me off for being too lazy.', 'Pernah, dia menegur saya karena terlalu malas.'),
            say(['我', '是', '八', '月', '生', '的', '。'], 'I was born in August.', 'Saya lahir bulan Agustus.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['母子', '俩', '在', '公园', '里', '散步', '。'], 'Mother and son are taking a walk in the park.', 'Ibu dan anak laki-lakinya berjalan-jalan di taman.'),
          distractors: ['父女', '吗'],
        },
        { kind: K.Listen, word: '笨', options: ['笨', '本', '门'] },
        { kind: K.Tone, word: '表扬', options: ['biǎoyáng', 'biāoyáng', 'biǎoyǎng'] },
        {
          kind: K.Speak,
          sentence: say(['丽娜', '的', '童年', '是', '在', '雅加达', '过', '的', '。'], 'Rina spent her childhood in Jakarta.', 'Rina menghabiskan masa kecilnya di Jakarta.'),
        },
        { kind: K.Write, word: '家庭', char: '庭' },
        { kind: K.Match, words: ['家长', '俩', '生', '无', '笨'] },
      ],
    },
  ],
};
