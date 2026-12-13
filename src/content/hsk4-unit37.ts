import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT37 teaches how to describe people with 2025 level-1 to level-3
 * words and this unit's level-4 words only. Grammar: 〔四级 321〕尽管……，但是/可是…….
 * Story: near the end of her job in Beijing, Rina shows her family photos of
 * her friends and colleagues and describes them. All text is original.
 */
export const HSK4_UNIT37: Unit = {
  id: 'hsk4-u37',
  level: 4,
  title: { en: 'Describing people', id: 'Menggambarkan orang' },
  scene: {
    en: 'Rina shows her family photos of her Beijing friends and colleagues',
    id: 'Rina menunjukkan foto teman dan rekan kerjanya di Beijing kepada keluarga',
  },
  emblem: '样子',
  lessons: [
    {
      id: 'hsk4-u37-l1',
      title: { en: 'Glasses and hats', id: 'Kacamata dan topi' },
      teaches: ['样子', '戴', '眼镜', '帽子', '镜子'],
      exercises: [
        {
          kind: K.NewWord,
          word: '样子',
          example: say(
            ['照片', '里', '李明', '的', '样子', '很', '可爱', '。'],
            'Li Ming looks cute in the photo.',
            'Di foto itu Li Ming terlihat lucu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '戴',
          example: say(['经理', '每', '天', '都', '戴', '着', '眼镜', '。'], 'The manager wears glasses every day.', 'Manajer setiap hari memakai kacamata.'),
        },
        {
          kind: K.NewWord,
          word: '眼镜',
          example: say(['王', '老师', '也', '戴', '眼镜', '。'], 'Teacher Wang wears glasses too.', 'Guru Wang juga memakai kacamata.'),
        },
        { kind: K.ChooseMeaning, word: '戴', options: ['戴', '穿', '带'] },
        {
          kind: K.NewWord,
          word: '帽子',
          example: say(['冬天', '李明', '喜欢', '戴', '帽子', '。'], 'Li Ming likes to wear a hat in winter.', 'Li Ming suka memakai topi di musim dingin.'),
        },
        { kind: K.Listen, word: '帽子', options: ['帽子', '镜子', '样子'] },
        {
          kind: K.NewWord,
          word: '镜子',
          example: say(
            ['丽娜', '在', '镜子', '里', '看', '自己', '的', '样子', '。'],
            'Rina looks at herself in the mirror.',
            'Rina melihat dirinya di cermin.',
          ),
        },
        { kind: K.ChooseHanzi, word: '眼镜', options: ['眼镜', '眼睛', '镜子'] },
        {
          kind: K.Build,
          sentence: say(
            ['经理', '戴', '着', '眼镜', '，', '样子', '很', '认真', '。'],
            'The manager wears glasses and looks very serious.',
            'Manajer memakai kacamata dan terlihat sangat serius.',
          ),
          distractors: ['穿', '镜子'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '戴', '眼镜', '吗', '？'], 'Do you wear glasses?', 'Apakah kamu memakai kacamata?'),
          options: [
            say(['我', '在', '公司', '工作', '。'], 'I work at a company.', 'Saya bekerja di perusahaan.'),
            say(['不', '戴', '，', '我', '的', '眼睛', '很', '好', '。'], "No, my eyes are fine.", 'Tidak, mata saya baik.'),
            say(['这', '是', '一', '个', '镜子', '。'], 'This is a mirror.', 'Ini sebuah cermin.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '戴', options: ['dāi', 'dài', 'dǎi'] },
        {
          kind: K.Speak,
          sentence: say(['冬天', '我', '喜欢', '戴', '帽子', '。'], 'I like to wear a hat in winter.', 'Saya suka memakai topi di musim dingin.'),
        },
        { kind: K.Write, word: '眼镜', char: '镜' },
        { kind: K.Match, words: ['样子', '戴', '眼镜', '帽子', '镜子'] },
      ],
    },
    {
      id: 'hsk4-u37-l2',
      title: { en: 'Winter clothes', id: 'Pakaian musim dingin' },
      teaches: ['毛衣', '外套', '袜子', '皮鞋', '脱'],
      exercises: [
        {
          kind: K.NewWord,
          word: '毛衣',
          example: say(['妈妈', '给', '丽娜', '买', '了', '一', '件', '毛衣', '。'], 'Mum bought Rina a sweater.', 'Ibu membelikan Rina sebuah sweter.'),
        },
        {
          kind: K.NewWord,
          word: '外套',
          example: say(['北京', '的', '冬天', '很', '冷', '，', '要', '穿', '外套', '。'], 'Winter in Beijing is cold; you need a coat.', 'Musim dingin di Beijing dingin, harus memakai jaket.'),
        },
        { kind: K.Listen, word: '外套', options: ['外套', '外国', '毛衣'] },
        {
          kind: K.NewWord,
          word: '袜子',
          example: say(['这', '双', '袜子', '是', '新', '的', '。'], 'This pair of socks is new.', 'Sepasang kaus kaki ini baru.'),
        },
        {
          kind: K.NewWord,
          word: '皮鞋',
          example: say(['经理', '上班', '穿', '黑色', '的', '皮鞋', '。'], 'The manager wears black leather shoes to work.', 'Manajer memakai sepatu kulit hitam ke kantor.'),
        },
        { kind: K.ChooseMeaning, word: '皮鞋', options: ['皮鞋', '袜子', '帽子'] },
        {
          kind: K.NewWord,
          word: '脱',
          example: say(['进', '房间', '以后', '，', '请', '脱', '外套', '。'], 'Please take off your coat after you come into the room.', 'Setelah masuk kamar, silakan lepas jaket.'),
        },
        { kind: K.ChooseMeaning, word: '脱', options: ['脱', '穿', '戴'] },
        {
          kind: K.Build,
          sentence: say(
            ['外边', '很', '冷', '，', '丽娜', '穿', '了', '毛衣', '和', '外套', '。'],
            "It's cold outside, so Rina put on a sweater and a coat.",
            'Di luar dingin, Rina memakai sweter dan jaket.',
          ),
          distractors: ['戴', '脱'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['房间', '里', '很', '热', '，', '你', '怎么', '不', '脱', '外套', '？'], "It's hot in the room. Why don't you take off your coat?", 'Di kamar panas, kenapa kamu tidak melepas jaket?'),
          options: [
            say(['好', '，', '我', '现在', '就', '脱', '。'], "OK, I'll take it off now.", 'Baik, saya lepas sekarang.'),
            say(['我', '的', '皮鞋', '是', '黑色', '的', '。'], 'My leather shoes are black.', 'Sepatu kulit saya hitam.'),
            say(['我', '很', '喜欢', '吃', '饺子', '。'], 'I really like dumplings.', 'Saya sangat suka pangsit.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '脱', options: ['tuō', 'tuó', 'tuò'] },
        {
          kind: K.Speak,
          sentence: say(['进', '房间', '以后', '，', '请', '脱', '外套', '。'], 'Please take off your coat after you come into the room.', 'Setelah masuk kamar, silakan lepas jaket.'),
        },
        { kind: K.Write, word: '毛衣', char: '毛' },
        { kind: K.Match, words: ['毛衣', '外套', '袜子', '皮鞋', '脱'] },
      ],
    },
    {
      id: 'hsk4-u37-l3',
      title: { en: 'Thick, thin and light', id: 'Tebal, tipis, dan ringan' },
      teaches: ['厚', '轻', '深', '粗', '细'],
      exercises: [
        {
          kind: K.NewWord,
          word: '厚',
          example: say(['这', '件', '外套', '很', '厚', '。'], 'This coat is very thick.', 'Jaket ini sangat tebal.'),
        },
        {
          kind: K.NewWord,
          word: '轻',
          example: say(['外套', '虽然', '很', '厚', '，', '但是', '很', '轻', '。'], 'The coat is thick but very light.', 'Jaketnya tebal, tetapi sangat ringan.'),
        },
        { kind: K.ChooseMeaning, word: '轻', options: ['轻', '厚', '细'] },
        {
          kind: K.NewWord,
          word: '深',
          example: say(['经理', '喜欢', '穿', '颜色', '深', '的', '衣服', '。'], 'The manager likes to wear dark-coloured clothes.', 'Manajer suka memakai baju berwarna gelap.'),
        },
        {
          kind: K.NewWord,
          word: '粗',
          example: say(['学校', '门口', '的', '树', '很', '粗', '。'], 'The tree at the school gate is very thick.', 'Pohon di depan gerbang sekolah sangat besar.'),
        },
        {
          kind: K.NewWord,
          word: '细',
          example: say(['她', '的', '头发', '又', '长', '又', '细', '。'], 'Her hair is long and fine.', 'Rambutnya panjang dan halus.'),
        },
        { kind: K.Listen, word: '细', options: ['细', '洗', '粗'] },
        {
          kind: K.Build,
          sentence: say(
            ['这', '件', '毛衣', '颜色', '很', '深', '，', '也', '很', '轻', '。'],
            'This sweater is a dark colour and very light too.',
            'Sweter ini warnanya gelap dan juga sangat ringan.',
          ),
          distractors: ['厚', '粗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '的', '书包', '轻', '不', '轻', '？'], 'Is your schoolbag light?', 'Apakah tasmu ringan?'),
          options: [
            say(['很', '轻', '，', '里面', '只', '有', '一', '本', '书', '。'], "Very light, there's only one book in it.", 'Ringan sekali, isinya cuma satu buku.'),
            say(['我', '的', '头发', '很', '细', '。'], 'My hair is fine.', 'Rambut saya halus.'),
            say(['我', '穿', '了', '外套', '。'], 'I put on a coat.', 'Saya memakai jaket.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '厚', options: ['hōu', 'hóu', 'hòu'] },
        {
          kind: K.Speak,
          sentence: say(['外套', '虽然', '很', '厚', '，', '但是', '很', '轻', '。'], 'The coat is thick but very light.', 'Jaketnya tebal, tetapi sangat ringan.'),
        },
        { kind: K.Write, word: '细', char: '细' },
        { kind: K.Match, words: ['厚', '轻', '深', '粗', '细'] },
      ],
    },
    {
      id: 'hsk4-u37-l4',
      title: { en: 'Nods and haircuts', id: 'Mengangguk dan potong rambut' },
      teaches: ['抬', '抬头', '点头', '动作', '理发'],
      exercises: [
        {
          kind: K.NewWord,
          word: '抬',
          example: say(['我们', '一起', '抬', '桌子', '吧', '。'], "Let's lift the table together.", 'Ayo kita angkat meja bersama.'),
        },
        {
          kind: K.NewWord,
          word: '抬头',
          example: say(['上课', '的', '时候', '，', '要', '抬头', '看', '老师', '。'], 'In class, look up at the teacher.', 'Saat pelajaran, angkat kepala dan lihat guru.'),
        },
        {
          kind: K.NewWord,
          word: '点头',
          example: say(
            ['老师', '问', '他', '懂', '不', '懂', '，', '他', '点头', '了', '。'],
            'The teacher asked if he understood, and he nodded.',
            'Guru bertanya apakah dia mengerti, dan dia mengangguk.',
          ),
        },
        { kind: K.ChooseMeaning, word: '点头', options: ['点头', '抬头', '理发'] },
        {
          kind: K.NewWord,
          word: '动作',
          example: say(['李明', '跳舞', '的', '动作', '很', '好看', '。'], "Li Ming's dance moves look great.", 'Gerakan dansa Li Ming bagus sekali.'),
        },
        { kind: K.Listen, word: '动作', options: ['动作', '工作', '运动'] },
        {
          kind: K.NewWord,
          word: '理发',
          example: say(
            ['理发', '以后', '，', '李明', '看', '起来', '更', '年轻', '了', '。'],
            'After his haircut, Li Ming looks even younger.',
            'Setelah potong rambut, Li Ming terlihat lebih muda.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['老师', '问', '我们', '懂', '不', '懂', '，', '大家', '都', '点头', '了', '。'],
            'The teacher asked if we understood, and everyone nodded.',
            'Guru bertanya apakah kami mengerti, dan semua mengangguk.',
          ),
          distractors: ['抬', '动作'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '什么', '时候', '去', '理发', '？'], 'When are you getting a haircut?', 'Kapan kamu potong rambut?'),
          options: [
            say(['我', '的', '头发', '很', '细', '。'], 'My hair is fine.', 'Rambut saya halus.'),
            say(['这', '个', '周末', '去', '。'], 'This weekend.', 'Akhir pekan ini.'),
            say(['我', '不', '戴', '帽子', '。'], "I don't wear a hat.", 'Saya tidak memakai topi.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '抬', options: ['tāi', 'tái', 'tài'] },
        {
          kind: K.Speak,
          sentence: say(['上课', '的', '时候', '，', '要', '抬头', '看', '老师', '。'], 'In class, look up at the teacher.', 'Saat pelajaran, angkat kepala dan lihat guru.'),
        },
        { kind: K.Write, word: '抬', char: '抬' },
        { kind: K.Match, words: ['抬', '抬头', '点头', '动作', '理发'] },
      ],
    },
    {
      id: 'hsk4-u37-l5',
      title: { en: 'Even though…', id: 'Meskipun…' },
      teaches: ['著名', '有着', '熟', '强', '尽管'],
      exercises: [
        {
          kind: K.NewWord,
          word: '著名',
          example: say(['北京', '有', '很', '多', '著名', '的', '地方', '。'], 'Beijing has many famous places.', 'Beijing punya banyak tempat terkenal.'),
        },
        {
          kind: K.NewWord,
          word: '有着',
          example: say(['北京', '有着', '很', '长', '的', '历史', '。'], 'Beijing has a long history.', 'Beijing memiliki sejarah yang panjang.'),
        },
        { kind: K.ChooseMeaning, word: '著名', options: ['著名', '年轻', '安静'] },
        {
          kind: K.NewWord,
          word: '熟',
          example: say(['我', '和', '同事', '们', '已经', '很', '熟', '了', '。'], "My colleagues and I know each other well now.", 'Saya dan rekan-rekan kerja sudah sangat akrab.'),
        },
        {
          kind: K.NewWord,
          word: '强',
          example: say(['丽娜', '的', '汉语', '比', '去年', '强', '多', '了', '。'], "Rina's Chinese is much better than last year.", 'Bahasa Mandarin Rina jauh lebih baik daripada tahun lalu.'),
        },
        { kind: K.Listen, word: '强', options: ['强', '熟', '尽管'] },
        {
          kind: K.NewWord,
          word: '尽管',
          example: say(
            ['尽管', '外边', '很', '冷', '，', '但是', '李明', '还是', '去', '跑步', '了', '。'],
            'Even though it was cold outside, Li Ming still went running.',
            'Meskipun di luar dingin, Li Ming tetap pergi lari.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 321〕 尽管……，但是/可是……', id: '〔四级 321〕 尽管……，但是/可是……' },
            pattern: '尽管 A，但是 / 可是 B',
            rule: {
              en: '尽管 means "even though": A is a true fact, and B happens anyway. The second part starts with 但是 or 可是, and often has 还是 or 也. It is a little more formal than 虽然.',
              id: '尽管 berarti "meskipun": A adalah fakta, dan B tetap terjadi. Bagian kedua diawali 但是 atau 可是, sering dengan 还是 atau 也. Sedikit lebih formal daripada 虽然.',
            },
            examples: [
              say(
                ['尽管', '经理', '很', '忙', '，', '但是', '每', '天', '都', '来', '帮', '我', '。'],
                'Even though the manager is busy, they come to help me every day.',
                'Meskipun manajer sibuk, setiap hari tetap datang membantu saya.',
              ),
              say(
                ['尽管', '我们', '认识', '不', '久', '，', '可是', '已经', '很', '熟', '了', '。'],
                "Even though we haven't known each other long, we're already close.",
                'Meskipun kami belum lama kenal, kami sudah akrab.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['尽管', '工作', '很', '忙', '，', '但是', '丽娜', '很', '开心', '。'],
            'Even though work is busy, Rina is very happy.',
            'Meskipun pekerjaan sibuk, Rina sangat senang.',
          ),
          distractors: ['因为', '所以'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '和', '同事', '们', '熟', '不', '熟', '？'], 'Do you know your colleagues well?', 'Apakah kamu akrab dengan rekan-rekan kerjamu?'),
          options: [
            say(['我', '戴', '眼镜', '。'], 'I wear glasses.', 'Saya memakai kacamata.'),
            say(['北京', '有着', '很', '长', '的', '历史', '。'], 'Beijing has a long history.', 'Beijing memiliki sejarah yang panjang.'),
            say(['很', '熟', '，', '我们', '经常', '一起', '吃', '午饭', '。'], 'Yes, we often have lunch together.', 'Akrab, kami sering makan siang bersama.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '熟', options: ['shū', 'shú', 'shù'] },
        {
          kind: K.Speak,
          sentence: say(
            ['尽管', '工作', '很', '忙', '，', '但是', '丽娜', '很', '开心', '。'],
            'Even though work is busy, Rina is very happy.',
            'Meskipun pekerjaan sibuk, Rina sangat senang.',
          ),
        },
        { kind: K.Write, word: '著名', char: '著' },
        { kind: K.Match, words: ['著名', '有着', '熟', '强', '尽管'] },
      ],
    },
    {
      id: 'hsk4-u37-review',
      title: { en: 'Review: describing people', id: 'Ulasan: menggambarkan orang' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '镜子', options: ['镜子', '帽子', '袜子'] },
        { kind: K.Listen, word: '皮鞋', options: ['皮鞋', '毛衣', '外套'] },
        { kind: K.ChooseMeaning, word: '厚', options: ['厚', '轻', '深'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '这', '是', '我们', '公司', '的', '经理', '。', '经理', '戴', '着', '眼镜', '，', '经常', '穿', '颜色', '深', '的', '外套', '。',
              '尽管', '工作', '很', '忙', '，', '但是', '经理', '每', '天', '都', '来', '问', '我', '有', '没有', '问题', '。',
              '现在', '我们', '已经', '很', '熟', '了', '。', '经理', '经常', '穿', '什么', '？',
            ],
            "This is our company's manager. The manager wears glasses and often wears a dark coat. Even though work is busy, the manager comes every day to ask if I have any problems. Now we know each other well. What does the manager often wear?",
            'Ini manajer perusahaan kami. Manajer memakai kacamata dan sering memakai jaket berwarna gelap. Meskipun pekerjaan sibuk, manajer setiap hari datang menanyakan apakah saya punya masalah. Sekarang kami sudah akrab. Manajer sering memakai apa?',
          ),
          options: [
            say(['帽子', '和', '袜子', '。'], 'A hat and socks.', 'Topi dan kaus kaki.'),
            say(['颜色', '深', '的', '外套', '。'], 'A dark coat.', 'Jaket berwarna gelap.'),
            say(['很', '厚', '的', '毛衣', '。'], 'A thick sweater.', 'Sweter yang tebal.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['进', '房间', '以后', '，', '李明', '脱', '了', '帽子', '和', '外套', '。'],
            'After coming into the room, Li Ming took off his hat and coat.',
            'Setelah masuk kamar, Li Ming melepas topi dan jaketnya.',
          ),
          distractors: ['戴', '皮鞋'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '最', '熟', '的', '朋友', '是', '什么', '样子', '的', '？'], 'What does your closest friend look like?', 'Teman terdekatmu seperti apa?'),
          options: [
            say(['她', '个子', '很', '高', '，', '戴', '眼镜', '，', '很', '爱', '笑', '。'], 'She is tall, wears glasses and smiles a lot.', 'Dia tinggi, memakai kacamata, dan suka tersenyum.'),
            say(['我', '明天', '去', '理发', '。'], "I'm getting a haircut tomorrow.", 'Besok saya potong rambut.'),
            say(['北京', '有', '很', '多', '著名', '的', '地方', '。'], 'Beijing has many famous places.', 'Beijing punya banyak tempat terkenal.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '深', options: ['shēn', 'shén', 'shèn'] },
        {
          kind: K.Speak,
          sentence: say(['王', '老师', '戴', '着', '眼镜', '，', '样子', '很', '认真', '。'], 'Teacher Wang wears glasses and looks serious.', 'Guru Wang memakai kacamata dan terlihat serius.'),
        },
        { kind: K.Write, word: '皮鞋', char: '鞋' },
        { kind: K.Match, words: ['粗', '细', '抬头', '点头', '脱'] },
      ],
    },
  ],
};
