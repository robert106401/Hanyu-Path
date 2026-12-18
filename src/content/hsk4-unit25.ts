import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** U25_TEXT is the short text of the unit's reading & writing lesson. */
const U25_TEXT: Passage = {
  title: { en: 'Our class survey', id: 'Survei kelas kami' },
  lines: [
    { sentence: say(['上', '个', '星期', '，', '刘', '老师', '让', '我们', '做', '一', '个', '小', '调查', '，', '研究', '手机', '对', '学生', '生活', '的', '影响', '。'], 'Last week Teacher Liu had us do a small survey on how phones affect students\' lives.', 'Minggu lalu Pak Liu menyuruh kami membuat survei kecil tentang pengaruh ponsel pada kehidupan siswa.') },
    { sentence: say(['我们', '一共', '问', '了', '四', '十', '个', '同学', '。'], 'We asked forty classmates in total.', 'Kami bertanya kepada empat puluh teman.') },
    { sentence: say(['调查', '发现', '，', '大家', '每', '天', '用', '手机', '的', '时间', '差不多', '是', '五', '个', '小时', '，', '是', '十', '年', '前', '的', '两', '倍', '。'], 'The survey found that everyone uses their phone about five hours a day, twice as much as ten years ago.', 'Survei menemukan orang memakai ponsel sekitar lima jam sehari, dua kali lipat dibanding sepuluh tahun lalu.') },
    { sentence: say(['很', '多', '同学', '说', '，', '手机', '不仅', '可以', '用来', '学习', '，', '还', '便于', '和', '家人', '在', '网上', '见面', '聊', '天', '。'], 'Many classmates said phones are not only useful for studying but also make it easy to video chat with family.', 'Banyak teman bilang ponsel tidak hanya bisa dipakai belajar, tetapi juga memudahkan mengobrol dengan keluarga lewat video.') },
    { sentence: say(['有', '了', '手机', '，', '获取', '新', '知识', '也', '大大', '加快', '了', '。'], 'With phones, getting new knowledge has also become much faster.', 'Dengan ponsel, memperoleh pengetahuan baru juga jauh lebih cepat.') },
    { sentence: say(['然而', '，', '手机', '也', '产生', '了', '一些', '新', '问题', '。'], 'However, phones have also brought some new problems.', 'Namun, ponsel juga memunculkan beberapa masalah baru.') },
    { sentence: say(['有', '百', '分', '之', '六', '十', '的', '同学', '说', '，', '晚上', '用', '手机', '以后', '睡', '不', '好', '。'], 'Sixty per cent of classmates said they sleep badly after using their phone at night.', 'Enam puluh persen teman bilang tidurnya tidak nyenyak setelah memakai ponsel malam hari.') },
    { sentence: say(['还', '有的', '同学', '说', '，', '上课', '的', '时候', '常常', '想', '看', '手机', '。'], 'Some also said they often want to look at their phone in class.', 'Ada juga yang bilang sering ingin melihat ponsel saat pelajaran.') },
    { sentence: say(['最后', '我们', '发现', '，', '科技', '对', '生活', '的', '作用', '很', '大', '，', '可是', '要', '看', '我们', '怎么', '使用', '它', '。'], 'In the end we found that technology does a lot for our lives, but it depends on how we use it.', 'Akhirnya kami menyadari teknologi sangat berperan dalam hidup, tapi tergantung cara kita memakainya.') },
  ],
};

/** U25_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U25_TALK: Passage = {
  title: { en: 'After class', id: 'Sepulang kelas' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '觉得', '手机', '对', '我们', '的', '作用', '大', '吗', '？'], 'Rina, do you think phones do a lot for us?', 'Rina, menurutmu ponsel besar perannya bagi kita?') },
    { speaker: Character.Rina, sentence: say(['很', '大', '。', '我', '每', '天', '都', '用', '手机', '学习', '中文', '，', '效果', '很', '好', '。'], 'A lot. I use mine to study Chinese every day, and it works well.', 'Besar. Aku belajar bahasa Mandarin dengan ponsel setiap hari, hasilnya bagus.') },
    { speaker: Character.Li, sentence: say(['可是', '我', '晚上', '一', '看', '手机', '就', '睡', '不', '着_zhao2', '。'], 'But whenever I look at my phone at night, I can\'t sleep.', 'Tapi setiap kali aku melihat ponsel malam hari, aku tidak bisa tidur.') },
    { speaker: Character.Rina, sentence: say(['我', '以前', '也', '是', '这样', '。', '现在', '我', '十', '点', '以后', '就', '不用', '手机', '了', '。'], 'I used to be the same. Now I don\'t use my phone after ten.', 'Dulu aku juga begitu. Sekarang aku tidak memakai ponsel setelah jam sepuluh.') },
    { speaker: Character.Li, sentence: say(['这个', '办法', '有效', '吗', '？'], 'Does that work?', 'Cara itu manjur?') },
    { speaker: Character.Rina, sentence: say(['非常', '有效', '，', '实际上', '我', '现在', '睡', '得', '比', '以前', '好多', '了', '。'], 'Very much. Actually I sleep much better than before now.', 'Sangat manjur. Sebenarnya sekarang tidurku jauh lebih nyenyak.') },
  ],
};
/**
 * HSK4_UNIT25 is the science-and-technology unit: in class Rina and her
 * classmates talk about how technology changes life and what new problems it
 * brings, then run a small survey with numbers and multiples. It uses 2025
 * level 1–3 words and this unit's level-4 words only.
 * Grammar: 〔四级 317〕不仅/不光……，还/而且……, 〔四级 322〕……，然而……,
 * 〔四级 339〕decimals and multiples. Syllabus task: 介绍一项科技. All text is original.
 */
export const HSK4_UNIT25: Unit = {
  id: 'hsk4-u25',
  level: 4,
  title: { en: 'Science and technology', id: 'Ilmu pengetahuan dan teknologi' },
  scene: {
    en: 'A class talk about technology: what it changes, what problems it brings, and a survey with numbers',
    id: 'Diskusi kelas tentang teknologi: apa yang diubahnya, masalah yang ditimbulkannya, dan survei dengan angka',
  },
  goal: {
    en: 'I can talk about how technology changes life and describe the results of a simple survey.',
    id: 'Saya bisa membicarakan bagaimana teknologi mengubah hidup dan menjelaskan hasil survei sederhana.',
  },
  emblem: '科技',
  lessons: [
    {
      id: 'hsk4-u25-l1',
      title: { en: 'Science class', id: 'Pelajaran sains' },
      teaches: ['科学', '研究', '技术', '科技', '世纪'],
      exercises: [
        {
          kind: K.NewWord,
          word: '科学',
          example: say(
            ['丽娜', '很', '喜欢', '科学', '课', '。'],
            'Rina really likes science class.',
            'Rina sangat suka pelajaran sains.',
          ),
        },
        { kind: K.ChooseMeaning, word: '科学', options: ['科学', '数学', '历史'] },
        {
          kind: K.NewWord,
          word: '研究',
          example: say(
            ['这', '位', '老师', '在', '大学', '里', '研究', '动物', '。'],
            'This teacher researches animals at the university.',
            'Guru ini meneliti hewan di universitas.',
          ),
        },
        { kind: K.ChooseMeaning, word: '研究', options: ['研究', '学习', '休息'] },
        {
          kind: K.NewWord,
          word: '技术',
          example: say(['这', '种', '技术', '很', '新', '。'], 'This technology is very new.', 'Teknologi ini sangat baru.'),
        },
        {
          kind: K.NewWord,
          word: '科技',
          example: say(
            ['科技', '让', '我们', '的', '生活', '更', '方便', '了', '。'],
            'Technology has made our lives more convenient.',
            'Teknologi membuat hidup kita lebih praktis.',
          ),
        },
        {
          kind: K.NewWord,
          word: '世纪',
          example: say(['现在', '是', '二', '十', '一', '世纪', '。'], 'It is the 21st century now.', 'Sekarang abad ke-21.'),
        },
        { kind: K.Listen, word: '技术', options: ['技术', '世纪', '科学'] },
        {
          kind: K.Build,
          sentence: say(
            ['我', '对', '科技', '很', '感兴趣', '。'],
            "I'm very interested in technology.",
            'Saya sangat tertarik pada teknologi.',
          ),
          distractors: ['研究', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '最', '喜欢', '什么', '课', '？'],
            'Which class do you like best?',
            'Pelajaran apa yang paling kamu suka?',
          ),
          options: [
            say(['现在', '是', '二', '十', '一', '世纪', '。'], 'It is the 21st century now.', 'Sekarang abad ke-21.'),
            say(['我', '最', '喜欢', '科学', '课', '。'], 'I like science class best.', 'Saya paling suka pelajaran sains.'),
            say(['这', '种', '技术', '很', '新', '。'], 'This technology is very new.', 'Teknologi ini sangat baru.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '科技', options: ['kējì', 'kéjì', 'kējí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['科技', '让', '生活', '更', '方便', '了', '。'],
            'Technology has made life more convenient.',
            'Teknologi membuat hidup lebih praktis.',
          ),
        },
        { kind: K.Write, word: '科学', char: '科' },
        { kind: K.Match, words: ['科学', '研究', '技术', '科技', '世纪'] },
      ],
    },
    {
      id: 'hsk4-u25-l2',
      title: { en: 'New things appear', id: 'Hal-hal baru muncul' },
      teaches: ['出现', '产生', '生命', '活', '发出'],
      exercises: [
        {
          kind: K.NewWord,
          word: '出现',
          example: say(
            ['二', '十', '世纪', '出现', '了', '电脑', '。'],
            'Computers appeared in the 20th century.',
            'Komputer muncul pada abad ke-20.',
          ),
        },
        { kind: K.Listen, word: '出现', options: ['出现', '出来', '世纪'] },
        {
          kind: K.NewWord,
          word: '产生',
          example: say(
            ['科技', '也', '会', '产生', '新', '的', '问题', '。'],
            'Technology can also bring new problems.',
            'Teknologi juga bisa menimbulkan masalah baru.',
          ),
        },
        {
          kind: K.NewWord,
          word: '生命',
          example: say(
            ['水', '对', '生命', '很', '重要', '。'],
            'Water is very important for life.',
            'Air sangat penting bagi kehidupan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '生命', options: ['生命', '生活', '身体'] },
        {
          kind: K.NewWord,
          word: '活',
          example: say(['这', '条', '鱼', '还', '活', '着', '。'], 'This fish is still alive.', 'Ikan ini masih hidup.'),
        },
        {
          kind: K.NewWord,
          word: '发出',
          example: say(['手机', '发出', '了', '声音', '。'], 'The phone made a sound.', 'Ponselnya mengeluarkan suara.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['电脑', '出现', '以后', '，', '我们', '的', '生活', '变化', '很', '大', '。'],
            'After computers appeared, our lives changed a lot.',
            'Setelah komputer muncul, hidup kita banyak berubah.',
          ),
          distractors: ['以前', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['这', '条', '鱼', '还', '活', '着', '吗', '？'],
            'Is this fish still alive?',
            'Apakah ikan ini masih hidup?',
          ),
          options: [
            say(['手机', '发出', '了', '声音', '。'], 'The phone made a sound.', 'Ponselnya mengeluarkan suara.'),
            say(['二', '十', '世纪', '。'], 'The 20th century.', 'Abad ke-20.'),
            say(
              ['还', '活', '着', '，', '它', '在', '游', '呢', '。'],
              "It's still alive; it's swimming.",
              'Masih hidup, ia sedang berenang.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '生命', options: ['shēngmìng', 'shēngmíng', 'shěngmìng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['科技', '也', '会', '产生', '新', '的', '问题', '。'],
            'Technology can also bring new problems.',
            'Teknologi juga bisa menimbulkan masalah baru.',
          ),
        },
        { kind: K.Write, word: '生命', char: '命' },
        { kind: K.Match, words: ['出现', '产生', '生命', '活', '发出'] },
      ],
    },
    {
      id: 'hsk4-u25-l3',
      title: { en: 'What is it used for?', id: 'Dipakai untuk apa?' },
      teaches: ['用来', '用于', '使用', '作用', '起到'],
      exercises: [
        {
          kind: K.NewWord,
          word: '用来',
          example: say(
            ['手机', '可以', '用来', '拍照', '。'],
            'A phone can be used to take photos.',
            'Ponsel bisa dipakai untuk memotret.',
          ),
        },
        {
          kind: K.NewWord,
          word: '用于',
          example: say(
            ['这', '种', '技术', '用于', '医院', '。'],
            'This technology is used in hospitals.',
            'Teknologi ini digunakan di rumah sakit.',
          ),
        },
        {
          kind: K.NewWord,
          word: '使用',
          example: say(
            ['请', '不要', '在', '这儿', '使用', '手机', '。'],
            'Please do not use your phone here.',
            'Tolong jangan menggunakan ponsel di sini.',
          ),
        },
        { kind: K.Listen, word: '使用', options: ['使用', '世纪', '时候'] },
        {
          kind: K.NewWord,
          word: '作用',
          example: say(['电脑', '的', '作用', '很', '大', '。'], 'Computers play a big role.', 'Peran komputer sangat besar.'),
        },
        { kind: K.ChooseMeaning, word: '作用', options: ['作用', '工作', '有用'] },
        {
          kind: K.NewWord,
          word: '起到',
          example: say(
            ['运动', '对', '健康', '起到', '了', '很', '好', '的', '作用', '。'],
            'Exercise has had a very good effect on health.',
            'Olahraga memberi pengaruh yang sangat baik bagi kesehatan.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['电脑', '可以', '用来', '学习', '中文', '。'],
            'A computer can be used to learn Chinese.',
            'Komputer bisa dipakai untuk belajar bahasa Mandarin.',
          ),
          distractors: ['用于', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['手机', '有', '什么', '作用', '？'], 'What is a phone good for?', 'Apa fungsi ponsel?'),
          options: [
            say(
              ['手机', '可以', '用来', '打电话', '和', '拍照', '。'],
              'A phone can be used to make calls and take photos.',
              'Ponsel bisa dipakai untuk menelepon dan memotret.',
            ),
            say(
              ['电脑', '是', '二', '十', '世纪', '出现', '的', '。'],
              'Computers appeared in the 20th century.',
              'Komputer muncul pada abad ke-20.',
            ),
            say(['这', '条', '鱼', '还', '活', '着', '。'], 'This fish is still alive.', 'Ikan ini masih hidup.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '作用', options: ['zuòyòng', 'zuóyòng', 'zuòyóng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['科技', '对', '生活', '起到', '了', '很', '大', '的', '作用', '。'],
            'Technology has played a big role in our lives.',
            'Teknologi memainkan peran besar dalam hidup kita.',
          ),
        },
        { kind: K.Write, word: '使用', char: '使' },
        { kind: K.Match, words: ['用来', '用于', '使用', '作用', '起到'] },
      ],
    },
    {
      id: 'hsk4-u25-l4',
      title: { en: 'Does it work?', id: 'Apakah manjur?' },
      teaches: ['效果', '有效', '加快', '大大', '便于'],
      exercises: [
        {
          kind: K.NewWord,
          word: '效果',
          example: say(
            ['这', '个', '方法', '的', '效果', '很', '好', '。'],
            'This method works very well.',
            'Hasil metode ini sangat bagus.',
          ),
        },
        { kind: K.ChooseMeaning, word: '效果', options: ['效果', '水果', '办法'] },
        {
          kind: K.NewWord,
          word: '有效',
          example: say(['这', '种', '药', '很', '有效', '。'], 'This medicine is very effective.', 'Obat ini sangat manjur.'),
        },
        { kind: K.Listen, word: '有效', options: ['有效', '有用', '学校'] },
        {
          kind: K.NewWord,
          word: '加快',
          example: say(['我们', '要', '加快', '一点儿', '。'], 'We need to speed up a bit.', 'Kita harus sedikit lebih cepat.'),
        },
        {
          kind: K.NewWord,
          word: '大大',
          example: say(
            ['手机', '大大', '方便', '了', '我们', '的', '生活', '。'],
            'Phones have made our lives much more convenient.',
            'Ponsel sangat memudahkan hidup kita.',
          ),
        },
        {
          kind: K.NewWord,
          word: '便于',
          example: say(
            ['这', '个', '书包', '很', '小', '，', '便于', '带', '。'],
            'This schoolbag is small and easy to carry.',
            'Tas sekolah ini kecil, mudah dibawa.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '个', '药', '的', '效果', '非常', '好', '。'],
            'This medicine works really well.',
            'Obat ini hasilnya sangat bagus.',
          ),
          distractors: ['有效', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['这', '个', '学习', '方法', '有效', '吗', '？'],
            'Is this way of studying effective?',
            'Apakah cara belajar ini efektif?',
          ),
          options: [
            say(['我们', '要', '加快', '一点儿', '。'], 'We need to speed up a bit.', 'Kita harus sedikit lebih cepat.'),
            say(
              ['很', '有效', '，', '我', '的', '成绩', '提高', '了', '。'],
              'Very effective: my grades went up.',
              'Sangat efektif, nilai saya naik.',
            ),
            say(['这', '个', '书包', '便于', '带', '。'], 'This schoolbag is easy to carry.', 'Tas sekolah ini mudah dibawa.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '加快', options: ['jiākuài', 'jiákuài', 'jiākuāi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['手机', '大大', '方便', '了', '我们', '的', '生活', '。'],
            'Phones have made our lives much more convenient.',
            'Ponsel sangat memudahkan hidup kita.',
          ),
        },
        { kind: K.Write, word: '效果', char: '效' },
        { kind: K.Match, words: ['效果', '有效', '加快', '大大', '便于'] },
      ],
    },
    {
      id: 'hsk4-u25-l5',
      title: { en: 'Not only… but also', id: 'Tidak hanya… tetapi juga' },
      teaches: ['不仅', '不光', '实际', '实际上', '然而'],
      exercises: [
        {
          kind: K.NewWord,
          word: '不仅',
          example: say(
            ['手机', '不仅', '能', '打电话', '，', '而且', '能', '上网', '。'],
            'A phone can not only make calls but also go online.',
            'Ponsel tidak hanya bisa menelepon, tetapi juga bisa internetan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '不光',
          example: say(
            ['高铁', '不光', '快', '，', '还', '很', '舒服', '。'],
            'The high-speed train is not only fast but also comfortable.',
            'Kereta cepat tidak hanya cepat, tetapi juga nyaman.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 317〕 不仅 / 不光……，还 / 而且……: not only… but also',
              id: '〔四级 317〕 不仅 / 不光……，还 / 而且……: tidak hanya… tetapi juga',
            },
            pattern: '不仅 / 不光 + A，还 / 而且 + B',
            rule: {
              en: 'Say one point after 不仅 or 不光, then add a further point after 还 or 而且. 不光 is more spoken. If both parts share the subject, put it before 不仅: 手机不仅能打电话，而且能上网.',
              id: 'Sebutkan satu hal setelah 不仅 atau 不光, lalu tambahkan hal lain setelah 还 atau 而且. 不光 lebih lisan. Jika subjeknya sama, letakkan sebelum 不仅: 手机不仅能打电话，而且能上网.',
            },
            examples: [
              say(
                ['科技', '不仅', '让', '生活', '更', '方便', '，', '而且', '产生', '了', '新', '的', '问题', '。'],
                'Technology not only makes life easier but has also brought new problems.',
                'Teknologi tidak hanya membuat hidup lebih mudah, tetapi juga menimbulkan masalah baru.',
              ),
              say(
                ['这', '个', '书包', '不光', '便于', '带', '，', '还', '很', '便宜', '。'],
                'This bag is not only easy to carry but also cheap.',
                'Tas ini tidak hanya mudah dibawa, tetapi juga murah.',
              ),
            ],
          },
        },
        { kind: K.Listen, word: '不仅', options: ['不仅', '不久', '不同'] },
        {
          kind: K.NewWord,
          word: '实际',
          example: say(
            ['这', '个', '办法', '不', '太', '实际', '。'],
            "This idea isn't very practical.",
            'Cara ini kurang praktis.',
          ),
        },
        {
          kind: K.NewWord,
          word: '实际上',
          example: say(
            ['他', '看', '起来', '很', '年轻', '，', '实际上', '已经', '五', '十', '岁', '了', '。'],
            'He looks young, but in fact he is already fifty.',
            'Ia terlihat muda, sebenarnya sudah berumur lima puluh tahun.',
          ),
        },
        { kind: K.ChooseMeaning, word: '实际上', options: ['实际上', '马上', '晚上'] },
        {
          kind: K.NewWord,
          word: '然而',
          example: say(
            ['这', '种', '技术', '很', '有用', '，', '然而', '很', '贵', '。'],
            'This technology is very useful; however, it is expensive.',
            'Teknologi ini sangat berguna, namun mahal.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 322〕 ……，然而……: however', id: '〔四级 322〕 ……，然而……: namun' },
            pattern: 'A，然而 + B',
            rule: {
              en: '然而 starts the second part and turns against what the first part leads you to expect. It means the same as 但是 but sounds more formal, so it is common in writing and talks.',
              id: '然而 memulai bagian kedua dan berlawanan dengan yang diharapkan dari bagian pertama. Artinya sama dengan 但是 tetapi lebih formal, jadi sering dipakai dalam tulisan dan pidato.',
            },
            examples: [
              say(
                ['我', '很', '想', '去', '，', '然而', '没有', '时间', '。'],
                'I really want to go; however, I have no time.',
                'Saya sangat ingin pergi, namun tidak punya waktu.',
              ),
              say(
                ['大家', '都', '觉得', '很', '容易', '，', '然而', '实际上', '很', '难', '。'],
                'Everyone thought it was easy; in fact, however, it was hard.',
                'Semua orang mengira mudah, namun sebenarnya sulit.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['手机', '不仅', '能', '拍照', '，', '而且', '能', '上网', '。'],
            'A phone can not only take photos but also go online.',
            'Ponsel tidak hanya bisa memotret, tetapi juga bisa internetan.',
          ),
          distractors: ['然而', '但是'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '觉得', '高铁', '怎么样', '？'],
            'What do you think of the high-speed train?',
            'Menurutmu kereta cepat bagaimana?',
          ),
          options: [
            say(
              ['高铁', '不光', '快', '，', '还', '很', '舒服', '。'],
              "It's not only fast but also comfortable.",
              'Tidak hanya cepat, tetapi juga nyaman.',
            ),
            say(['他', '已经', '五', '十', '岁', '了', '。'], 'He is already fifty.', 'Ia sudah berumur lima puluh tahun.'),
            say(['这', '种', '药', '很', '有效', '。'], 'This medicine is effective.', 'Obat ini manjur.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '然而', options: ["rán'ér", "rǎn'ér", "rán'ěr"] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '种', '技术', '很', '有用', '，', '然而', '很', '贵', '。'],
            'This technology is very useful; however, it is expensive.',
            'Teknologi ini sangat berguna, namun mahal.',
          ),
        },
        { kind: K.Write, word: '实际', char: '实' },
        { kind: K.Match, words: ['不仅', '不光', '实际', '实际上', '然而'] },
      ],
    },
    {
      id: 'hsk4-u25-l6',
      title: { en: 'Our class survey', id: 'Survei kelas kami' },
      teaches: ['调查', '获取', '量', '倍'],
      exercises: [
        {
          kind: K.NewWord,
          word: '调查',
          example: say(
            ['老师', '让', '我们', '做', '一', '个', '调查', '。'],
            'The teacher asked us to do a survey.',
            'Guru menyuruh kami membuat survei.',
          ),
        },
        { kind: K.Listen, word: '调查', options: ['调查', '检查', '超市'] },
        {
          kind: K.NewWord,
          word: '获取',
          example: say(
            ['现在', '很', '多', '人', '用', '手机', '获取', '新闻', '。'],
            'Nowadays many people get the news on their phones.',
            'Sekarang banyak orang memperoleh berita lewat ponsel.',
          ),
        },
        { kind: K.ChooseMeaning, word: '获取', options: ['获取', '告诉', '休息'] },
        {
          kind: K.NewWord,
          word: '量',
          example: say(
            ['今天', '的', '作业', '量', '很', '大', '。'],
            'There is a lot of homework today.',
            'Jumlah PR hari ini banyak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '倍',
          example: say(
            ['我们', '班', '的', '人', '是', '他们', '班', '的', '两', '倍', '。'],
            'Our class has twice as many people as theirs.',
            'Jumlah orang di kelas kami dua kali kelas mereka.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 339〕 Decimals, fractions, percentages and multiples',
              id: '〔四级 339〕 Desimal, pecahan, persen dan kelipatan',
            },
            pattern: '三点五 (3.5) · 三分之一 (1/3) · 百分之二十 (20%) · A 是 B 的 N 倍',
            rule: {
              en: 'Read a decimal point as 点 and the digits after it one by one: 3.5 is 三点五. A fraction names the bottom number first: 三分之一 is 1/3. A percentage is 百分之 + number: 百分之二十 is 20%. For a multiple say A 是 B 的 N 倍 "A is N times B".',
              id: 'Titik desimal dibaca 点 dan angka di belakangnya dibaca satu per satu: 3,5 adalah 三点五. Pecahan menyebut penyebut lebih dulu: 三分之一 adalah 1/3. Persen adalah 百分之 + angka: 百分之二十 adalah 20%. Untuk kelipatan katakan A 是 B 的 N 倍 "A adalah N kali B".',
            },
            examples: [
              say(
                ['用', '手机', '学习', '的', '人', '是', '去年', '的', '三', '倍', '。'],
                'Three times as many people study on their phones as last year.',
                'Orang yang belajar lewat ponsel tiga kali lipat tahun lalu.',
              ),
              say(
                ['这', '个', '西瓜', '三', '点', '五', '公斤', '。'],
                'This watermelon weighs 3.5 kilos.',
                'Semangka ini beratnya 3,5 kilo.',
              ),
              say(
                ['我们', '班', '三', '分', '之', '一', '的', '同学', '喜欢', '科学', '。'],
                'A third of our class likes science.',
                'Sepertiga teman sekelas kami suka sains.',
              ),
              say(
                ['百', '分', '之', '二', '十', '的', '人', '用', '电脑', '获取', '新闻', '。'],
                'Twenty per cent of people get the news on a computer.',
                'Dua puluh persen orang memperoleh berita lewat komputer.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['用', '手机', '获取', '新闻', '很', '方便', '。'],
            'Getting the news on a phone is convenient.',
            'Memperoleh berita lewat ponsel sangat praktis.',
          ),
          distractors: ['调查', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            ['你们', '的', '调查', '有', '什么', '发现', '？'],
            'What did your survey find?',
            'Apa temuan survei kalian?',
          ),
          options: [
            say(
              ['这', '个', '西瓜', '三', '点', '五', '公斤', '。'],
              'This watermelon weighs 3.5 kilos.',
              'Semangka ini beratnya 3,5 kilo.',
            ),
            say(['我们', '要', '加快', '一点儿', '。'], 'We need to speed up a bit.', 'Kita harus sedikit lebih cepat.'),
            say(
              ['用', '手机', '学习', '的', '人', '是', '去年', '的', '两', '倍', '。'],
              'Twice as many people study on their phones as last year.',
              'Orang yang belajar lewat ponsel dua kali lipat tahun lalu.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '调查', options: ['diàochá', 'diāochá', 'diàochā'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '班', '的', '人', '是', '他们', '班', '的', '两', '倍', '。'],
            'Our class has twice as many people as theirs.',
            'Jumlah orang di kelas kami dua kali kelas mereka.',
          ),
        },
        { kind: K.Write, word: '倍', char: '倍' },
        { kind: K.Match, words: ['调查', '获取', '量', '倍'] },
      ],
    },
    {
      id: 'hsk4-u25-text',
      title: { en: 'Reading & writing: phones and us', id: 'Membaca & menulis: ponsel dan kita' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U25_TEXT },
        { kind: K.ReadPassage, passage: U25_TEXT, question: { prompt: say(['这个', '调查', '研究', '的', '是', '什么', '？'], 'What was the survey about?', 'Survei ini meneliti apa?'), options: [say(['学生', '喜欢', '什么', '课'], 'Which classes students like', 'Pelajaran yang disukai siswa'),
          say(['手机', '对', '学生', '生活', '的', '影响'], 'How phones affect students\' lives', 'Pengaruh ponsel pada kehidupan siswa'),
          say(['学生', '的', '家人'], 'Students\' families', 'Keluarga siswa'),
          say(['学生', '的', '考试', '成绩'], 'Students\' exam results', 'Nilai ujian siswa')], answer: 1 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U25_TEXT, question: { prompt: say(['现在', '大家', '每', '天', '用', '手机', '多', '长', '时间', '？'], 'How long does everyone use their phone a day now?', 'Berapa lama orang memakai ponsel sehari sekarang?'), options: [say(['两', '个', '小时'], 'Two hours', 'Dua jam'),
          say(['十', '个', '小时'], 'Ten hours', 'Sepuluh jam'),
          say(['五', '个', '小时'], 'Five hours', 'Lima jam'),
          say(['四', '十', '分钟'], 'Forty minutes', 'Empat puluh menit')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U25_TEXT, question: { prompt: say(['根据', '调查', '，', '手机', '产生', '了', '什么', '问题', '？'], 'According to the survey, what problem have phones brought?', 'Menurut survei, masalah apa yang muncul karena ponsel?'), options: [say(['不', '能', '和', '家人', '在', '网上', '见面', '聊', '天'], 'You can\'t video chat with family', 'Tidak bisa mengobrol dengan keluarga lewat video'),
          say(['学习', '更', '快', '了'], 'Studying got faster', 'Belajar jadi lebih cepat'),
          say(['不', '能', '获取', '新', '知识'], 'You can\'t get new knowledge', 'Tidak bisa memperoleh pengetahuan baru'),
          say(['晚上', '用', '手机', '以后', '睡', '不', '好'], 'Sleeping badly after using it at night', 'Tidur tidak nyenyak setelah memakainya malam hari')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U25_TALK, question: { prompt: say(['丽娜', '每', '天', '用', '手机', '做', '什么', '？'], 'What does Rina use her phone for every day?', 'Untuk apa Rina memakai ponsel setiap hari?'), options: [say(['学习', '中文'], 'Studying Chinese', 'Belajar bahasa Mandarin'),
          say(['看', '电影'], 'Watching films', 'Menonton film'),
          say(['给', '妈妈', '打电话'], 'Calling her mum', 'Menelepon ibunya'),
          say(['玩', '游戏'], 'Playing games', 'Bermain gim')], answer: 0 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U25_TALK, question: { prompt: say(['丽娜', '现在', '为什么', '睡', '得', '比', '以前', '好', '？'], 'Why does Rina sleep better now?', 'Kenapa tidur Rina sekarang lebih nyenyak?'), options: [say(['她', '每', '天', '跑步'], 'She runs every day', 'Dia lari setiap hari'),
          say(['她', '换', '了', '新', '手机'], 'She got a new phone', 'Dia ganti ponsel baru'),
          say(['她', '十', '点', '以后', '不用', '手机', '了'], 'She stopped using her phone after ten', 'Dia tidak memakai ponsel setelah jam sepuluh'),
          say(['她', '晚上', '不', '学习', '了'], 'She stopped studying at night', 'Dia berhenti belajar malam hari')], answer: 2 }, part: { index: 2, of: 2 } },
        { kind: K.Order, items: [say(['刘', '老师', '让', '我们', '做', '一', '个', '小', '调查', '。'], 'Teacher Liu had us do a small survey.', 'Pak Liu menyuruh kami membuat survei kecil.'),
          say(['我们', '一共', '问', '了', '四', '十', '个', '同学', '。'], 'We asked forty classmates in total.', 'Kami bertanya kepada empat puluh teman.'),
          say(['很', '多', '同学', '说', '手机', '便于', '和', '家人', '在', '网上', '见面', '聊', '天', '。'], 'Many said phones make it easy to video chat with family.', 'Banyak yang bilang ponsel memudahkan mengobrol dengan keluarga lewat video.'),
          say(['然而', '，', '手机', '也', '产生', '了', '一些', '新', '问题', '。'], 'However, phones have also brought some new problems.', 'Namun, ponsel juga memunculkan masalah baru.'),
          say(['最后', '我们', '发现', '，', '要', '看', '我们', '怎么', '使用', '它', '。'], 'In the end we found it depends on how we use it.', 'Akhirnya kami menyadari semua tergantung cara kita memakainya.')], hint: { en: 'Put the survey report in order.', id: 'Urutkan laporan survei ini.' } },
        { kind: K.Compose, word: '不仅', model: say(['这个', '办法', '不仅', '简单', '，', '而且', '很', '有效', '。'], 'This method is not only simple but also effective.', 'Cara ini tidak hanya mudah, tetapi juga manjur.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Introduce one piece of technology you use: what is it used for, how has it changed your life, and what problems does it bring? Write at least 80 characters.', id: 'Perkenalkan satu teknologi yang kamu pakai: untuk apa, bagaimana ia mengubah hidupmu, dan masalah apa yang ditimbulkannya? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['科技', '不仅', '然而'], checklist: [{ en: 'I said what it is and what it is used for.', id: 'Aku menyebutkan teknologinya dan kegunaannya.' }, { en: 'I said how it changed my life (不仅……，还……).', id: 'Aku menyebutkan bagaimana ia mengubah hidupku (不仅……，还……).' }, { en: 'I gave one problem (然而……).', id: 'Aku menyebutkan satu masalah (然而……).' }], model: [say(['我', '想', '介绍', '一', '种', '科技', '，', '就是', '网上', '地图', '。'], 'I\'d like to introduce a technology: online maps.', 'Aku ingin memperkenalkan satu teknologi, yaitu peta daring.'),
          say(['网上', '地图', '不仅', '可以', '用来', '找', '路', '，', '还', '能', '告诉', '我们', '坐', '哪', '路', '公共', '汽车', '。'], 'Online maps can not only be used to find the way but also tell us which bus to take.', 'Peta daring tidak hanya bisa dipakai mencari jalan, tetapi juga memberi tahu bus nomor berapa yang harus dinaiki.'),
          say(['我', '刚', '来', '北京', '的', '时候', '，', '每', '天', '都', '用', '它', '，', '它', '对', '我', '的', '作用', '很', '大', '。'], 'When I first came to Beijing I used it every day; it helped me a lot.', 'Waktu baru datang ke Beijing aku memakainya setiap hari; sangat membantu.'),
          say(['然而', '，', '它', '也', '有', '问题', '。'], 'However, it has problems too.', 'Namun, ia juga punya masalah.'),
          say(['有', '了', '它', '以后', '，', '我', '自己', '就', '不', '太', '记', '路', '了', '，', '没有', '手机', '的', '时候', '常常', '找', '不', '到', '地方', '。'], 'Since having it, I hardly remember routes myself, and without my phone I often can\'t find places.', 'Sejak ada itu, aku jarang mengingat jalan sendiri, dan tanpa ponsel aku sering tidak menemukan tempat.')] },
      ],
    },
    {
      id: 'hsk4-u25-l7',
      title: { en: 'Review: technology and life', id: 'Ulasan: teknologi dan kehidupan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '科技', options: ['科技', '技术', '科学'] },
        { kind: K.Listen, word: '然而', options: ['然而', '不仅', '实际'] },
        { kind: K.ChooseMeaning, word: '便于', options: ['便于', '加快', '有效'] },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            [
              '我们',
              '班',
              '做',
              '了',
              '一',
              '个',
              '调查',
              '。',
              '用',
              '手机',
              '学习',
              '中文',
              '的',
              '同学',
              '是',
              '去年',
              '的',
              '两',
              '倍',
              '。',
              '手机',
              '不仅',
              '便于',
              '带',
              '，',
              '而且',
              '能',
              '用来',
              '听',
              '课文',
              '。',
              '然而',
              '，',
              '也',
              '有',
              '同学',
              '觉得',
              '看',
              '手机',
              '的',
              '时间',
              '太',
              '长',
              '了',
              '。',
              '用',
              '手机',
              '学习',
              '的',
              '同学',
              '变',
              '多',
              '了',
              '吗',
              '？',
            ],
            'Our class did a survey. Twice as many classmates study Chinese on their phones as last year. Phones are not only easy to carry but can also be used to listen to the texts. However, some classmates feel they spend too long looking at their phones. Have more classmates started studying on their phones?',
            'Kelas kami membuat survei. Teman sekelas yang belajar bahasa Mandarin lewat ponsel dua kali lipat tahun lalu. Ponsel tidak hanya mudah dibawa, tetapi juga bisa dipakai untuk mendengarkan teks. Namun, ada juga teman yang merasa terlalu lama melihat ponsel. Apakah teman yang belajar lewat ponsel bertambah?',
          ),
          options: [
            say(['变', '少', '了', '，', '少', '了', '一半', '。'], 'Fewer; half as many.', 'Berkurang, tinggal setengah.'),
            say(
              ['变', '多', '了', '，', '是', '去年', '的', '两', '倍', '。'],
              'More: twice as many as last year.',
              'Bertambah, dua kali lipat tahun lalu.',
            ),
            say(['没有', '变化', '。'], 'No change.', 'Tidak ada perubahan.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['科技', '对', '生活', '起到', '了', '很', '大', '的', '作用', '。'],
            'Technology has played a big role in our lives.',
            'Teknologi memainkan peran besar dalam hidup kita.',
          ),
          distractors: ['产生', '然而'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['请', '你', '介绍', '一', '种', '科技', '。'],
            'Please introduce a piece of technology.',
            'Tolong perkenalkan satu teknologi.',
          ),
          options: [
            say(['这', '条', '鱼', '还', '活', '着', '。'], 'This fish is still alive.', 'Ikan ini masih hidup.'),
            say(
              ['高铁', '不仅', '快', '，', '而且', '很', '舒服', '，', '大大', '方便', '了', '我们', '的', '生活', '。'],
              'The high-speed train is not only fast but also comfortable; it makes our lives much easier.',
              'Kereta cepat tidak hanya cepat, tetapi juga nyaman, sangat memudahkan hidup kita.',
            ),
            say(
              ['今天', '的', '作业', '量', '很', '大', '。'],
              'There is a lot of homework today.',
              'Jumlah PR hari ini banyak.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '研究', options: ['yánjiū', 'yánjiù', 'yǎnjiū'] },
        {
          kind: K.Speak,
          sentence: say(
            ['科技', '很', '方便', '，', '然而', '也', '产生', '了', '新', '的', '问题', '。'],
            'Technology is convenient; however, it has also brought new problems.',
            'Teknologi memang praktis, namun juga menimbulkan masalah baru.',
          ),
        },
        { kind: K.Write, word: '技术', char: '技' },
        { kind: K.Match, words: ['出现', '使用', '效果', '调查', '世纪'] },
      ],
    },
  ],
};
