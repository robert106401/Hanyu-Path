import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT1 opens the second term: a new classroom and class, asking and
 * giving surnames, describing how people look and addressing older people
 * politely. Story: on the first day of term Rina meets a new classmate, 小高,
 * and his grandma. Uses only 2025 HSK level-1 words plus the level-2 words
 * assigned to this unit; grammar points are numbered as in the syllabus.
 * All text is original.
 */
export const HSK2_UNIT1: Unit = {
  id: 'hsk2-u1',
  level: 2,
  title: { en: 'New term & names', id: 'Semester baru & nama' },
  scene: {
    en: 'Meet new classmates, ask surnames and describe people',
    id: 'Berkenalan dengan teman baru, menanyakan marga, dan menggambarkan orang',
  },
  goal: {
    en: "I can ask someone's surname and describe what people look like.",
    id: 'Saya bisa menanyakan nama keluarga seseorang dan menggambarkan penampilan orang.',
  },
  emblem: '开学',
  lessons: [
    {
      id: 'hsk2-u1-l1',
      title: { en: 'First day of term', id: 'Hari pertama semester' },
      teaches: ['开学', '教室', '班', '间', '位'],
      exercises: [
        {
          kind: K.NewWord,
          word: '开学',
          example: say(['今天', '开学', '了', '。'], 'School starts today.', 'Hari ini mulai sekolah.'),
        },
        {
          kind: K.NewWord,
          word: '教室',
          example: say(['我们', '的', '教室', '很', '大', '。'], 'Our classroom is big.', 'Ruang kelas kami besar.'),
        },
        { kind: K.Listen, word: '教室', options: ['教室', '开学', '老师'] },
        {
          kind: K.NewWord,
          word: '班',
          example: say(['我', '是', '二', '班', '的', '学生', '。'], 'I am a student in Class 2.', 'Saya murid kelas 2.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔二级 145〕 Number + measure word as an order',
              id: '〔二级 145〕 Angka + kata satuan sebagai urutan',
            },
            pattern: '二班 · 三号',
            rule: {
              en: 'A number straight before 班 or 号 names which one, not how many: 二班 is "Class 2", 三号 is "number 3". No 第 is needed.',
              id: 'Angka langsung di depan 班 atau 号 menyebut yang ke berapa, bukan jumlah: 二班 berarti "Kelas 2", 三号 berarti "nomor 3". Tidak perlu 第.',
            },
            examples: [
              say(['我', '在', '二', '班', '。'], 'I am in Class 2.', 'Saya di kelas 2.'),
              say(
                ['我们', '在', '三', '号', '教室', '上课', '。'],
                'We have class in Room 3.',
                'Kami belajar di ruang kelas nomor 3.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '间',
          example: say(['这', '是', '一', '间', '教室', '。'], 'This is a classroom.', 'Ini sebuah ruang kelas.'),
        },
        {
          kind: K.NewWord,
          word: '位',
          example: say(['这', '位', '是', '我们', '的', '老师', '。'], 'This is our teacher.', 'Beliau guru kami.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 81〕 Measure words 间 and 位', id: '〔二级 81〕 Kata bilangan 间 dan 位' },
            pattern: '一间教室 · 一位老师',
            rule: {
              en: 'Rooms are counted with 间. 位 counts people politely, so use it for teachers, guests and older people; 个 is the everyday word.',
              id: 'Ruangan dihitung dengan 间. 位 menghitung orang dengan sopan, jadi pakai untuk guru, tamu, dan orang yang lebih tua; 个 untuk sehari-hari.',
            },
            examples: [
              say(
                ['学校', '有', '十', '间', '教室', '。'],
                'The school has ten classrooms.',
                'Sekolah itu punya sepuluh ruang kelas.',
              ),
              say(['那', '位', '老师', '是', '中国', '人', '。'], 'That teacher is Chinese.', 'Guru itu orang Tiongkok.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '间', options: ['间', '位', '班'] },
        {
          kind: K.Build,
          sentence: say(['这', '间', '教室', '很', '大', '。'], 'This classroom is big.', 'Ruang kelas ini besar.'),
          distractors: ['位', '班'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '是', '几', '班', '的', '学生', '？'], 'Which class are you in?', 'Kamu murid kelas berapa?'),
          options: [
            say(['我', '是', '二', '班', '的', '学生', '。'], 'I am in Class 2.', 'Saya murid kelas 2.'),
            say(['我们', '的', '教室', '很', '大', '。'], 'Our classroom is big.', 'Ruang kelas kami besar.'),
            say(['今天', '开学', '了', '。'], 'School starts today.', 'Hari ini mulai sekolah.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '班', options: ['bān', 'bán', 'bàn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['今天', '开学', '了', '，', '我们', '的', '教室', '很', '大', '。'],
            'School starts today, and our classroom is big.',
            'Hari ini mulai sekolah, dan ruang kelas kami besar.',
          ),
        },
        { kind: K.Write, word: '间', char: '间' },
        { kind: K.Match, words: ['开学', '教室', '班', '间', '位'] },
      ],
    },
    {
      id: 'hsk2-u1-l2',
      title: { en: 'What is your surname?', id: 'Siapa margamu?' },
      teaches: ['高', '姓', '王', '姓名', '名', '介绍'],
      exercises: [
        { kind: K.NewWord, word: '高', example: say(['他', '很', '高', '。'], 'He is tall.', 'Dia tinggi.') },
        {
          kind: K.NewWord,
          word: '姓',
          example: say(['新', '同学', '姓', '高', '。'], 'The new classmate’s surname is Gao.', 'Teman baru itu bermarga Gao.'),
        },
        {
          kind: K.NewWord,
          word: '王',
          example: say(
            ['我们', '的', '老师', '姓', '王', '，', '是', '王', '老师', '。'],
            'Our teacher’s surname is Wang: Teacher Wang.',
            'Guru kami bermarga Wang: Guru Wang.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔一级 1〕 Surnames and 小 + surname', id: '〔一级 1〕 Marga dan 小 + marga' },
            pattern: '你姓什么？ · 小高 · 王老师',
            rule: {
              en: 'Ask a surname with 姓什么 and answer 姓 + surname. Classmates call a young person 小 + surname (小高); for a teacher or an older person say surname + title (王老师, 高奶奶). 高 also means "tall".',
              id: 'Tanyakan marga dengan 姓什么, jawab dengan 姓 + marga. Teman sekelas memanggil orang muda dengan 小 + marga (小高); untuk guru atau orang yang lebih tua pakai marga + sebutan (王老师, 高奶奶). 高 juga berarti "tinggi".',
            },
            examples: [
              say(['您', '姓', '什么', '？'], 'What is your surname?', 'Marga Anda apa?'),
              say(
                ['他', '姓', '高', '，', '我们', '叫', '他', '小', '高', '。'],
                'His surname is Gao; we call him Xiao Gao.',
                'Marganya Gao; kami memanggilnya Xiao Gao.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['新', '同学', '姓', '高', '，', '我们', '叫', '他', '小', '高', '。'],
            'The new classmate is surnamed Gao; we call him Xiao Gao.',
            'Teman baru itu bermarga Gao; kami memanggilnya Xiao Gao.',
          ),
          distractors: ['名', '是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['新', '同学', '姓', '什么', '？'], 'What is the new classmate’s surname?', 'Teman baru itu marganya apa?'),
          options: [
            say(['他', '是', '二', '班', '的', '。'], 'He is in Class 2.', 'Dia di kelas 2.'),
            say(['他', '姓', '高', '。'], 'His surname is Gao.', 'Marganya Gao.'),
            say(['他', '很', '高兴', '。'], 'He is very happy.', 'Dia sangat senang.'),
          ],
          answer: 1,
        },
        {
          kind: K.NewWord,
          word: '姓名',
          example: say(['请', '写', '你', '的', '姓名', '。'], 'Please write your full name.', 'Silakan tulis nama lengkapmu.'),
        },
        {
          kind: K.NewWord,
          word: '名',
          example: say(
            ['我们', '班', '有', '十', '名', '学生', '。'],
            'Our class has ten students.',
            'Kelas kami punya sepuluh murid.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 81〕 名 for members of a group', id: '〔二级 81〕 名 untuk anggota kelompok' },
            pattern: '一名学生 · 一名医生',
            rule: {
              en: '名 counts people by their role: students, doctors, members. It sounds a little formal, like on a list or a form; in chat 个 is fine.',
              id: '名 menghitung orang menurut perannya: murid, dokter, anggota. Kedengarannya agak resmi, seperti di daftar atau formulir; dalam obrolan 个 juga boleh.',
            },
            examples: [
              say(['她', '是', '一', '名', '医生', '。'], 'She is a doctor.', 'Dia seorang dokter.'),
              say(
                ['二', '班', '有', '二', '十', '名', '学生', '。'],
                'Class 2 has twenty students.',
                'Kelas 2 punya dua puluh murid.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '姓名', options: ['姓名', '名字', '姓'] },
        {
          kind: K.NewWord,
          word: '介绍',
          example: say(
            ['我', '介绍', '一下', '，', '这', '是', '李明', '。'],
            'Let me introduce: this is Li Ming.',
            'Saya perkenalkan, ini Li Ming.',
          ),
        },
        { kind: K.ChooseHanzi, word: '介绍', options: ['介绍', '姓名', '认识'] },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['请', '你', '介绍', '一下', '你', '的', '朋友', '。'],
            'Please introduce your friend.',
            'Silakan perkenalkan temanmu.',
          ),
          options: [
            say(['我们', '的', '教室', '很', '大', '。'], 'Our classroom is big.', 'Ruang kelas kami besar.'),
            say(['我', '是', '二', '班', '的', '。'], 'I am in Class 2.', 'Saya di kelas 2.'),
            say(
              ['这', '是', '李明', '，', '他', '是', '中国', '人', '。'],
              'This is Li Ming. He is Chinese.',
              'Ini Li Ming. Dia orang Tiongkok.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '姓', options: ['xīng', 'xíng', 'xìng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '介绍', '一下', '，', '这', '是', '新', '同学', '小', '高', '。'],
            'Let me introduce our new classmate, Xiao Gao.',
            'Saya perkenalkan teman baru kita, Xiao Gao.',
          ),
        },
        { kind: K.Write, word: '名', char: '名' },
        { kind: K.Match, words: ['高', '姓', '王', '姓名', '介绍'] },
      ],
    },
    {
      id: 'hsk2-u1-l3',
      title: { en: 'What do they look like?', id: 'Seperti apa rupanya?' },
      teaches: ['个子', '眼睛', '头', '长'],
      exercises: [
        {
          kind: K.NewWord,
          word: '个子',
          example: say(['小', '高', '个子', '很', '高', '。'], 'Xiao Gao is tall.', 'Xiao Gao badannya tinggi.'),
        },
        {
          kind: K.NewWord,
          word: '眼睛',
          example: say(['她', '的', '眼睛', '很', '大', '。'], 'Her eyes are big.', 'Matanya besar.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 125〕 Person + body part + adjective', id: '〔二级 125〕 Orang + bagian tubuh + sifat' },
            pattern: '他 + 个子 + 很高',
            rule: {
              en: 'To describe someone, name the person, then the part, then what it is like: 他个子很高 "he is tall", literally "he, height very tall". No 的 is needed.',
              id: 'Untuk menggambarkan orang, sebut orangnya, lalu bagiannya, lalu sifatnya: 他个子很高 "dia tinggi", harfiah "dia, badan sangat tinggi". Tidak perlu 的.',
            },
            examples: [
              say(['小', '高', '个子', '很', '高', '。'], 'Xiao Gao is tall.', 'Xiao Gao badannya tinggi.'),
              say(['丽娜', '眼睛', '很', '大', '。'], 'Rina has big eyes.', 'Mata Rina besar.'),
            ],
          },
        },
        { kind: K.Listen, word: '个子', options: ['个子', '孩子', '名字'] },
        {
          kind: K.NewWord,
          word: '头',
          example: say(
            ['小', '猫', '的', '头', '很', '小', '。'],
            'The kitten’s head is small.',
            'Kepala anak kucing itu kecil.',
          ),
        },
        {
          kind: K.NewWord,
          word: '长',
          example: say(['她', '的', '名字', '很', '长', '。'], 'Her name is long.', 'Namanya panjang.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 79〕 Doubled adjectives', id: '〔二级 79〕 Kata sifat berulang' },
            pattern: '高高的 · 大大的',
            rule: {
              en: 'Say an adjective twice and add 的 to paint a lively picture: 大大的眼睛 "big, big eyes". A doubled adjective never takes 很.',
              id: 'Ucapkan kata sifat dua kali lalu tambahkan 的 agar gambarannya hidup: 大大的眼睛 "mata yang besar sekali". Kata sifat berulang tidak memakai 很.',
            },
            examples: [
              say(['他', '高', '高', '的', '个子', '。'], 'He is nice and tall.', 'Badannya tinggi sekali.'),
              say(
                ['她', '大', '大', '的', '眼睛', '，', '很', '漂亮', '。'],
                'She has big, big eyes and is very pretty.',
                'Matanya besar sekali, dia sangat cantik.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 116〕 Descriptions without a verb', id: '〔二级 116〕 Deskripsi tanpa kata kerja' },
            pattern: '她 + 大眼睛',
            rule: {
              en: 'A short description can follow the person directly, with no 是 or 有: 她大眼睛 "she has big eyes". It is common when you list how someone looks.',
              id: 'Deskripsi pendek bisa langsung mengikuti orangnya, tanpa 是 atau 有: 她大眼睛 "matanya besar". Ini sering dipakai saat menyebut rupa seseorang.',
            },
            examples: [
              say(['他', '高', '个子', '，', '大', '眼睛', '。'], 'He is tall, with big eyes.', 'Dia tinggi, matanya besar.'),
              say(
                ['小', '高', '中国', '人', '，', '十', '九', '岁', '。'],
                'Xiao Gao is Chinese, nineteen.',
                'Xiao Gao orang Tiongkok, sembilan belas tahun.',
              ),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '眼睛', options: ['眼睛', '头', '个子'] },
        {
          kind: K.Build,
          sentence: say(
            ['小', '高', '个子', '很', '高', '，', '眼睛', '很', '大', '。'],
            'Xiao Gao is tall and has big eyes.',
            'Xiao Gao tinggi dan matanya besar.',
          ),
          distractors: ['长', '的'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['新', '同学', '个子', '高', '吗', '？'], 'Is the new classmate tall?', 'Apakah teman baru itu tinggi?'),
          options: [
            say(['他', '叫', '小', '高', '。'], 'He is called Xiao Gao.', 'Dia dipanggil Xiao Gao.'),
            say(['他', '个子', '很', '高', '。'], 'Yes, he is very tall.', 'Ya, dia sangat tinggi.'),
            say(['他', '在', '二', '班', '。'], 'He is in Class 2.', 'Dia di kelas 2.'),
          ],
          answer: 1,
        },
        { kind: K.ChooseHanzi, word: '头', options: ['头', '长', '高'] },
        { kind: K.Tone, word: '长', options: ['chāng', 'cháng', 'zhǎng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['她', '大', '大', '的', '眼睛', '，', '很', '漂亮', '。'],
            'She has big, big eyes and is very pretty.',
            'Matanya besar sekali, dia sangat cantik.',
          ),
        },
        { kind: K.Write, word: '长', char: '长' },
        { kind: K.Match, words: ['个子', '眼睛', '头', '长', '高'] },
      ],
    },
    {
      id: 'hsk2-u1-l4',
      title: { en: 'Grandpa, grandma and the kids', id: 'Kakek, nenek, dan anak-anak' },
      teaches: ['爷爷', '奶奶', '男孩儿', '女孩儿', '小孩儿'],
      exercises: [
        {
          kind: K.NewWord,
          word: '爷爷',
          example: say(
            ['丽娜', '的', '爷爷', '八', '十', '岁', '了', '。'],
            'Rina’s grandpa is eighty.',
            'Kakek Rina sudah delapan puluh tahun.',
          ),
        },
        {
          kind: K.NewWord,
          word: '奶奶',
          example: say(
            ['她', '是', '小', '高', '的', '奶奶', '，', '我们', '叫', '她', '高', '奶奶', '。'],
            'She is Xiao Gao’s grandma; we call her Grandma Gao.',
            'Beliau nenek Xiao Gao; kami memanggilnya Nenek Gao.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 129〕 有 for "as much as"', id: '〔二级 129〕 有 untuk "sampai"' },
            pattern: 'A + 有 + number ？',
            rule: {
              en: '有 before an age, price or amount asks whether something reaches it: 爷爷有八十岁吗？ "Is grandpa as old as eighty?" Answer 有 or 没有.',
              id: '有 di depan umur, harga, atau jumlah menanyakan apakah sudah mencapainya: 爷爷有八十岁吗？ "Apakah kakek sudah sampai delapan puluh tahun?" Jawab 有 atau 没有.',
            },
            examples: [
              say(
                ['高', '奶奶', '有', '七', '十', '岁', '吗', '？'],
                'Is Grandma Gao seventy?',
                'Apakah Nenek Gao sudah tujuh puluh tahun?',
              ),
              say(
                ['这', '些', '水果', '有', '一', '百', '块', '钱', '吗', '？'],
                'Does this fruit come to 100 yuan?',
                'Apakah buah ini sampai 100 yuan?',
              ),
            ],
          },
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '爷爷', '有', '八', '十', '岁', '吗', '？'],
            'Is your grandpa eighty?',
            'Apakah kakekmu sudah delapan puluh tahun?',
          ),
          options: [
            say(['没有', '，', '他', '七', '十', '岁', '。'], 'No, he is seventy.', 'Belum, dia tujuh puluh tahun.'),
            say(['他', '个子', '很', '高', '。'], 'He is tall.', 'Dia tinggi.'),
            say(['他', '是', '我', '的', '爷爷', '。'], 'He is my grandpa.', 'Dia kakek saya.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseMeaning, word: '奶奶', options: ['奶奶', '爷爷', '妈妈'] },
        {
          kind: K.NewWord,
          word: '男孩儿',
          example: say(
            ['那', '个', '男孩儿', '是', '丽娜', '的', '弟弟', '。'],
            'That boy is Rina’s younger brother.',
            'Anak laki-laki itu adik Rina.',
          ),
        },
        {
          kind: K.NewWord,
          word: '女孩儿',
          example: say(
            ['那', '个', '写', '字', '的', '女孩儿', '是', '丽娜', '。'],
            'The girl writing characters is Rina.',
            'Anak perempuan yang sedang menulis itu Rina.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔二级 117〕 "The one who …": verb phrase + 的 + noun',
              id: '〔二级 117〕 "Yang sedang …": frasa kerja + 的 + benda',
            },
            pattern: '写字 + 的 + 女孩儿',
            rule: {
              en: 'Put what someone is doing before 的 to pick them out: 写字的女孩儿 "the girl who is writing". The description always comes before the noun.',
              id: 'Letakkan kegiatan seseorang sebelum 的 untuk menunjuk orang itu: 写字的女孩儿 "anak perempuan yang sedang menulis". Keterangan selalu di depan bendanya.',
            },
            examples: [
              say(
                ['那', '个', '写', '字', '的', '女孩儿', '是', '谁', '？'],
                'Who is the girl writing characters?',
                'Siapa anak perempuan yang sedang menulis itu?',
              ),
              say(
                ['坐', '在', '那儿', '的', '男孩儿', '是', '小', '高', '。'],
                'The boy sitting there is Xiao Gao.',
                'Anak laki-laki yang duduk di sana Xiao Gao.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '小孩儿',
          example: say(['那', '个', '小孩儿', '五', '岁', '。'], 'That child is five.', 'Anak kecil itu lima tahun.'),
        },
        { kind: K.Listen, word: '女孩儿', options: ['女孩儿', '男孩儿', '小孩儿'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 105〕 的 standing in for a noun', id: '〔二级 105〕 的 menggantikan benda' },
            pattern: '大的 · 小高的 · 写字的',
            rule: {
              en: 'When everyone knows what you mean, drop the noun after 的: 大的 "the big one", 小高的 "Xiao Gao’s".',
              id: 'Jika semua sudah tahu maksudnya, bendanya boleh dihilangkan setelah 的: 大的 "yang besar", 小高的 "punya Xiao Gao".',
            },
            examples: [
              say(
                ['大', '的', '是', '我', '的', '，', '小', '的', '是', '弟弟', '的', '。'],
                'The big one is mine; the small one is my brother’s.',
                'Yang besar punya saya, yang kecil punya adik.',
              ),
              say(['这', '个', '手机', '是', '小', '高', '的', '。'], 'This phone is Xiao Gao’s.', 'Ponsel ini punya Xiao Gao.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['那', '个', '写', '字', '的', '女孩儿', '是', '谁', '？'],
            'Who is the girl writing characters?',
            'Siapa anak perempuan yang sedang menulis itu?',
          ),
          distractors: ['男孩儿', '个子'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['那', '个', '看', '书', '的', '男孩儿', '是', '谁', '？'],
            'Who is the boy reading?',
            'Siapa anak laki-laki yang sedang membaca itu?',
          ),
          options: [
            say(['我', '喜欢', '看', '书', '。'], 'I like reading.', 'Saya suka membaca.'),
            say(['他', '是', '小', '高', '的', '弟弟', '。'], 'He is Xiao Gao’s younger brother.', 'Dia adik Xiao Gao.'),
            say(['那', '是', '一', '本', '书', '。'], 'That is a book.', 'Itu sebuah buku.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '爷爷', options: ['yéye', 'yěye', 'yèye'] },
        {
          kind: K.Speak,
          sentence: say(
            ['她', '是', '小', '高', '的', '奶奶', '，', '我们', '叫', '她', '高', '奶奶', '。'],
            'She is Xiao Gao’s grandma; we call her Grandma Gao.',
            'Beliau nenek Xiao Gao; kami memanggilnya Nenek Gao.',
          ),
        },
        { kind: K.Write, word: '男孩儿', char: '男' },
        { kind: K.Match, words: ['爷爷', '奶奶', '男孩儿', '女孩儿', '小孩儿'] },
      ],
    },
    {
      id: 'hsk2-u1-review',
      title: { en: 'New term review', id: 'Ulasan semester baru' },
      teaches: [],
      exercises: [
        { kind: K.Listen, word: '开学', options: ['开学', '教室', '介绍'] },
        {
          kind: K.Build,
          sentence: say(
            ['请', '在', '这', '里', '写', '你', '的', '姓名', '。'],
            'Please write your full name here.',
            'Silakan tulis nama lengkapmu di sini.',
          ),
          distractors: ['名', '班'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '里', '写', '什么', '？'], 'What do I write here?', 'Di sini ditulis apa?'),
          options: [
            say(['写', '你', '的', '姓名', '和', '班', '。'], 'Your full name and class.', 'Nama lengkap dan kelasmu.'),
            say(['我', '个子', '很', '高', '。'], 'I am tall.', 'Saya tinggi.'),
            say(['今天', '开学', '了', '。'], 'School starts today.', 'Hari ini mulai sekolah.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '眼睛', options: ['眼睛', '个子', '小孩儿'] },
        {
          kind: K.Build,
          sentence: say(
            ['她', '高', '个子', '，', '大', '眼睛', '。'],
            'She is tall, with big eyes.',
            'Dia tinggi, matanya besar.',
          ),
          distractors: ['很', '长'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['那', '两', '位', '是', '谁', '？'], 'Who are those two (polite)?', 'Kedua beliau itu siapa?'),
          options: [
            say(['他们', '在', '二', '班', '。'], 'They are in Class 2.', 'Mereka di kelas 2.'),
            say(
              ['王', '老师', '和', '小', '高', '的', '奶奶', '。'],
              'Teacher Wang and Xiao Gao’s grandma.',
              'Guru Wang dan nenek Xiao Gao.',
            ),
            say(['他们', '的', '名字', '很', '长', '。'], 'Their names are long.', 'Nama mereka panjang.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '名', options: ['mīng', 'míng', 'mǐng'] },
        { kind: K.ChooseMeaning, word: '头', options: ['头', '眼睛', '长'] },
        { kind: K.Listen, word: '爷爷', options: ['爷爷', '奶奶', '姐姐'] },
        {
          kind: K.Build,
          sentence: say(
            ['这', '位', '是', '我们', '班', '的', '新', '同学', '。'],
            'This is the new classmate in our class.',
            'Ini teman baru di kelas kami.',
          ),
          distractors: ['间', '名'],
        },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '介绍', '一下', '，', '这', '位', '是', '高', '爷爷', '。'],
            'Let me introduce Grandpa Gao.',
            'Saya perkenalkan, beliau Kakek Gao.',
          ),
        },
        { kind: K.Write, word: '开学', char: '学' },
        { kind: K.Match, words: ['位', '姓名', '个子', '女孩儿', '奶奶'] },
      ],
    },
  ],
};
