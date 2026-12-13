import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK4_UNIT11: getting around Beijing — subway or taxi, coaches and bullet
 * trains, e-bikes and parking, asking the way at a crossroads. It uses 2025
 * level 1–3 words, level-4 words planned for HSK 4 units 1–10 and this unit's
 * level-4 words. Grammar: 〔四级 307〕A 不如 B (+ adjective). All text is original.
 */
export const HSK4_UNIT11: Unit = {
  id: 'hsk4-u11',
  level: 4,
  title: { en: 'Getting around Beijing', id: 'Berkeliling Beijing' },
  scene: {
    en: 'Subway or taxi? Rina learns how Beijing gets around: traffic jams, bullet trains, e-bikes and asking the way',
    id: 'Kereta bawah tanah atau taksi? Rina belajar cara berkeliling Beijing: macet, kereta cepat, sepeda listrik, dan bertanya jalan',
  },
  emblem: '路',
  lessons: [
    {
      id: 'hsk4-u11-l1',
      title: { en: 'Beijing traffic', id: 'Lalu lintas Beijing' },
      teaches: ['交通', '堵车', '出行', '公共', '乘坐', '乘'],
      exercises: [
        {
          kind: K.NewWord,
          word: '交通',
          example: say(
            ['这里', '的', '交通', '不', '太', '好', '。'],
            "The traffic here isn't great.",
            'Lalu lintas di sini kurang bagus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '堵车',
          example: say(
            ['早上', '和', '晚上', '常常', '堵车', '。'],
            'There are often traffic jams in the morning and evening.',
            'Pagi dan malam sering macet.',
          ),
        },
        { kind: K.ChooseMeaning, word: '堵车', options: ['堵车', '交通', '出行'] },
        {
          kind: K.NewWord,
          word: '出行',
          example: say(
            ['很', '多', '人', '坐', '地铁', '出行', '。'],
            'Lots of people get around by subway.',
            'Banyak orang bepergian dengan kereta bawah tanah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '公共',
          example: say(
            ['北京', '的', '公共', '交通', '很', '方便', '。'],
            "Beijing's public transport is very convenient.",
            'Transportasi umum di Beijing sangat praktis.',
          ),
        },
        {
          kind: K.NewWord,
          word: '乘坐',
          example: say(
            ['我们', '乘坐', '地铁', '去', '学校', '。'],
            'We take the subway to school.',
            'Kami naik kereta bawah tanah ke kampus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '乘',
          example: say(
            ['乘', '地铁', '比', '打车', '便宜', '。'],
            'Riding the subway is cheaper than taking a taxi.',
            'Naik kereta bawah tanah lebih murah daripada naik taksi.',
          ),
        },
        { kind: K.Listen, word: '乘', options: ['乘', '车', '茶'] },
        {
          kind: K.Build,
          sentence: say(
            ['早上', '去', '学校', '常常', '堵车', '。'],
            'There are often jams on the way to school in the morning.',
            'Pagi hari ke kampus sering macet.',
          ),
          distractors: ['吗', '把'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '怎么', '去', '学校', '？'], 'How do you get to school?', 'Kamu ke kampus naik apa?'),
          options: [
            say(['我', '喜欢', '吃', '饺子', '。'], 'I like dumplings.', 'Saya suka pangsit.'),
            say(['我', '乘坐', '地铁', '去', '。'], 'I take the subway.', 'Saya naik kereta bawah tanah.'),
            say(['明天', '是', '星期', '六', '。'], 'Tomorrow is Saturday.', 'Besok hari Sabtu.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '交通', options: ['jiāotōng', 'jiàotōng', 'jiāotóng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['北京', '的', '公共', '交通', '很', '方便', '。'],
            "Beijing's public transport is very convenient.",
            'Transportasi umum di Beijing sangat praktis.',
          ),
        },
        { kind: K.Write, word: '乘', char: '乘' },
        { kind: K.Match, words: ['交通', '堵车', '出行', '公共', '乘坐'] },
      ],
    },
    {
      id: 'hsk4-u11-l2',
      title: { en: 'Subway or taxi?', id: 'Kereta atau taksi?' },
      teaches: ['不如', '距离', '公里', '大约', '左右'],
      exercises: [
        {
          kind: K.NewWord,
          word: '距离',
          example: say(
            ['学校', '和', '家', '的', '距离', '不', '远', '。'],
            "The distance between school and home isn't far.",
            'Jarak antara kampus dan rumah tidak jauh.',
          ),
        },
        {
          kind: K.NewWord,
          word: '公里',
          example: say(
            ['从', '家', '到', '学校', '有', '五', '公里', '。'],
            "It's five kilometres from home to school.",
            'Dari rumah ke kampus lima kilometer.',
          ),
        },
        { kind: K.Listen, word: '公里', options: ['公里', '公司', '工作'] },
        {
          kind: K.NewWord,
          word: '大约',
          example: say(
            ['坐', '地铁', '大约', '要', '半', '个', '小时', '。'],
            'By subway it takes about half an hour.',
            'Naik kereta bawah tanah kira-kira setengah jam.',
          ),
        },
        {
          kind: K.NewWord,
          word: '左右',
          example: say(
            ['打车', '要', '四', '十', '分钟', '左右', '。'],
            'A taxi takes forty minutes or so.',
            'Naik taksi sekitar empat puluh menit.',
          ),
        },
        { kind: K.ChooseMeaning, word: '距离', options: ['距离', '公里', '左右'] },
        {
          kind: K.NewWord,
          word: '不如',
          example: say(
            ['打车', '不如', '坐', '地铁', '快', '。'],
            "A taxi isn't as fast as the subway.",
            'Naik taksi tidak secepat kereta bawah tanah.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 307〕 A 不如 B: A is not as … as B', id: '〔四级 307〕 A 不如 B: A tidak se… B' },
            pattern: 'A + 不如 + B (+ adjective)',
            rule: {
              en: 'A 不如 B means A is not as good as B; add an adjective after B to say in what way: 打车不如坐地铁快 "a taxi is not as fast as the subway". B is the better one.',
              id: 'A 不如 B berarti A tidak sebaik B; tambahkan kata sifat setelah B untuk menyebut halnya: 打车不如坐地铁快 "taksi tidak secepat kereta". B yang lebih baik.',
            },
            examples: [
              say(
                ['打车', '不如', '坐', '地铁', '快', '。'],
                "A taxi isn't as fast as the subway.",
                'Naik taksi tidak secepat kereta bawah tanah.',
              ),
              say(
                ['骑', '自行车', '不如', '坐', '公交车', '舒服', '。'],
                "Cycling isn't as comfortable as the bus.",
                'Naik sepeda tidak senyaman naik bus.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['坐', '公交车', '不如', '坐', '地铁', '快', '。'],
            "The bus isn't as fast as the subway.",
            'Naik bus tidak secepat naik kereta bawah tanah.',
          ),
          distractors: ['比', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我们', '打车', '去', '吧', '？'], 'Shall we take a taxi?', 'Kita naik taksi saja?'),
          options: [
            say(
              ['现在', '堵车', '，', '打车', '不如', '坐', '地铁', '快', '。'],
              "There's a jam now; a taxi won't be as fast as the subway.",
              'Sekarang macet, taksi tidak secepat kereta bawah tanah.',
            ),
            say(['我', '喜欢', '唱', '歌', '。'], 'I like singing.', 'Saya suka bernyanyi.'),
            say(['距离', '是', '公里', '。'], 'Distance is kilometres.', 'Jarak itu kilometer.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '大约', options: ['dàyuē', 'dàyuè', 'dāyuē'] },
        {
          kind: K.Speak,
          sentence: say(
            ['打车', '不如', '坐', '地铁', '快', '。'],
            "A taxi isn't as fast as the subway.",
            'Naik taksi tidak secepat kereta bawah tanah.',
          ),
        },
        { kind: K.Write, word: '大约', char: '约' },
        { kind: K.Match, words: ['不如', '距离', '公里', '大约', '左右'] },
      ],
    },
    {
      id: 'hsk4-u11-l3',
      title: { en: 'Out of the city', id: 'Ke luar kota' },
      teaches: ['道路', '公路', '高速', '大巴', '动车', '加油站'],
      exercises: [
        {
          kind: K.NewWord,
          word: '道路',
          example: say(
            ['下雨', '以后', '，', '道路', '不', '好', '走', '。'],
            'After rain the roads are hard going.',
            'Setelah hujan, jalan sulit dilewati.',
          ),
        },
        {
          kind: K.NewWord,
          word: '公路',
          example: say(['这', '条', '公路', '很', '长', '。'], 'This highway is very long.', 'Jalan raya ini sangat panjang.'),
        },
        { kind: K.Listen, word: '公路', options: ['公路', '公里', '路'] },
        {
          kind: K.NewWord,
          word: '高速',
          example: say(
            ['我们', '坐', '车', '走', '高速', '，', '很', '快', '。'],
            "We take the expressway; it's quick.",
            'Kami lewat jalan tol, cepat sekali.',
          ),
        },
        {
          kind: K.NewWord,
          word: '大巴',
          example: say(
            ['我们', '坐', '大巴', '去', '外地', '。'],
            'We take a coach out of town.',
            'Kami naik bus besar ke luar kota.',
          ),
        },
        {
          kind: K.NewWord,
          word: '动车',
          example: say(
            ['动车', '比', '大巴', '快', '多', '了', '。'],
            'The bullet train is much faster than the coach.',
            'Kereta cepat jauh lebih cepat daripada bus besar.',
          ),
        },
        { kind: K.ChooseMeaning, word: '动车', options: ['动车', '大巴', '加油站'] },
        {
          kind: K.NewWord,
          word: '加油站',
          example: say(['前面', '有', '一', '个', '加油站', '。'], "There's a petrol station ahead.", 'Di depan ada pom bensin.'),
        },
        {
          kind: K.Build,
          sentence: say(
            ['动车', '比', '大巴', '快', '多', '了', '。'],
            'The bullet train is much faster than the coach.',
            'Kereta cepat jauh lebih cepat daripada bus besar.',
          ),
          distractors: ['不如', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['坐', '大巴', '去', '还是', '坐', '动车', '去', '？'],
            'Shall we go by coach or by bullet train?',
            'Naik bus besar atau kereta cepat?',
          ),
          options: [
            say(['前面', '有', '加油站', '。'], "There's a petrol station ahead.", 'Di depan ada pom bensin.'),
            say(['我', '不', '想', '做饭', '。'], "I don't want to cook.", 'Saya tidak mau masak.'),
            say(
              ['坐', '动车', '吧', '，', '大巴', '不如', '动车', '快', '。'],
              "Bullet train — the coach isn't as fast.",
              'Kereta cepat saja, bus tidak secepat itu.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '高速', options: ['gāosù', 'gàosù', 'gāosú'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '坐', '大巴', '走', '高速', '去', '外地', '。'],
            'We take a coach on the expressway out of town.',
            'Kami naik bus besar lewat jalan tol ke luar kota.',
          ),
        },
        { kind: K.Write, word: '道路', char: '道' },
        { kind: K.Match, words: ['道路', '公路', '高速', '大巴', '加油站'] },
      ],
    },
    {
      id: 'hsk4-u11-l4',
      title: { en: 'E-bikes and parking', id: 'Sepeda listrik dan parkir' },
      teaches: ['电动车', '停车', '车位', '停', '桥'],
      exercises: [
        {
          kind: K.NewWord,
          word: '电动车',
          example: say(
            ['很', '多', '人', '骑', '电动车', '上班', '。'],
            'Lots of people ride e-bikes to work.',
            'Banyak orang naik sepeda listrik ke kantor.',
          ),
        },
        {
          kind: K.NewWord,
          word: '停车',
          example: say(
            ['学校', '里', '不', '能', '停车', '。'],
            "You can't park inside the school.",
            'Tidak boleh parkir di dalam kampus.',
          ),
        },
        {
          kind: K.NewWord,
          word: '车位',
          example: say(
            ['楼', '下', '没有', '车位', '了', '。'],
            'There are no parking spaces left downstairs.',
            'Di bawah sudah tidak ada tempat parkir.',
          ),
        },
        { kind: K.ChooseMeaning, word: '车位', options: ['车位', '停车', '桥'] },
        {
          kind: K.NewWord,
          word: '停',
          example: say(
            ['请', '在', '这儿', '停', '一下', '。'],
            'Please stop here for a moment.',
            'Tolong berhenti di sini sebentar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '桥',
          example: say(
            ['过', '了', '桥', '就', '到', '了', '。'],
            "Once you cross the bridge, you're there.",
            'Setelah lewat jembatan, sudah sampai.',
          ),
        },
        { kind: K.Listen, word: '桥', options: ['桥', '小', '叫'] },
        {
          kind: K.Build,
          sentence: say(
            ['楼', '下', '没有', '车位', '了', '。'],
            'There are no parking spaces left downstairs.',
            'Di bawah sudah tidak ada tempat parkir.',
          ),
          distractors: ['吗', '把'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['学校', '里', '可以', '停车', '吗', '？'],
            'Can you park inside the school?',
            'Boleh parkir di dalam kampus?',
          ),
          options: [
            say(
              ['不', '能', '，', '学校', '里', '没有', '车位', '。'],
              'No, there are no parking spaces in the school.',
              'Tidak, di kampus tidak ada tempat parkir.',
            ),
            say(
              ['过', '了', '桥', '就', '到', '了', '。'],
              "Once you cross the bridge, you're there.",
              'Setelah lewat jembatan, sudah sampai.',
            ),
            say(['我', '喜欢', '唱', '歌', '。'], 'I like singing.', 'Saya suka bernyanyi.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '电动车', options: ['diàndòngchē', 'diāndòngchē', 'diàndōngchē'] },
        {
          kind: K.Speak,
          sentence: say(
            ['很', '多', '人', '骑', '电动车', '上班', '。'],
            'Lots of people ride e-bikes to work.',
            'Banyak orang naik sepeda listrik ke kantor.',
          ),
        },
        { kind: K.Write, word: '桥', char: '桥' },
        { kind: K.Match, words: ['电动车', '停车', '车位', '停', '桥'] },
      ],
    },
    {
      id: 'hsk4-u11-l5',
      title: { en: 'Which way at the crossroads?', id: 'Ke mana di perempatan?' },
      teaches: ['十字路口', '前方', '转', '对面', '街道', '路过'],
      exercises: [
        {
          kind: K.NewWord,
          word: '十字路口',
          example: say(['前面', '就', '是', '十字路口', '。'], 'The crossroads is just ahead.', 'Perempatan ada di depan.'),
        },
        {
          kind: K.NewWord,
          word: '前方',
          example: say(
            ['前方', '两', '百', '米', '有', '一', '个', '银行', '。'],
            "There's a bank two hundred metres ahead.",
            'Dua ratus meter di depan ada bank.',
          ),
        },
        {
          kind: K.NewWord,
          word: '转',
          example: say(
            ['到', '了', '十字路口', '往', '左', '转', '。'],
            'Turn left at the crossroads.',
            'Di perempatan belok kiri.',
          ),
        },
        { kind: K.Listen, word: '转', options: ['转', '站', '找'] },
        {
          kind: K.NewWord,
          word: '对面',
          example: say(['银行', '在', '学校', '对面', '。'], 'The bank is opposite the school.', 'Bank ada di seberang kampus.'),
        },
        { kind: K.ChooseMeaning, word: '对面', options: ['对面', '前方', '街道'] },
        {
          kind: K.NewWord,
          word: '街道',
          example: say(['这', '条', '街道', '很', '干净', '。'], 'This street is very clean.', 'Jalan ini sangat bersih.'),
        },
        {
          kind: K.NewWord,
          word: '路过',
          example: say(
            ['我', '每', '天', '都', '路过', '这', '个', '商店', '。'],
            'I pass this shop every day.',
            'Saya lewat toko ini setiap hari.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['到', '了', '十字路口', '往', '右', '转', '。'],
            'Turn right at the crossroads.',
            'Di perempatan belok kanan.',
          ),
          distractors: ['不如', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['请问', '，', '银行', '怎么', '走', '？'],
            'Excuse me, how do I get to the bank?',
            'Permisi, ke bank lewat mana?',
          ),
          options: [
            say(['我', '每', '天', '都', '路过', '。'], 'I pass by every day.', 'Saya lewat setiap hari.'),
            say(
              ['一直', '往', '前', '走', '，', '到', '了', '十字路口', '往', '左', '转', '。'],
              'Go straight on and turn left at the crossroads.',
              'Jalan lurus, di perempatan belok kiri.',
            ),
            say(['堵车', '了', '。'], "There's a jam.", 'Macet.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '十字路口', options: ['shízìlùkǒu', 'shízìlùkōu', 'shīzìlùkǒu'] },
        {
          kind: K.Speak,
          sentence: say(['银行', '在', '学校', '对面', '。'], 'The bank is opposite the school.', 'Bank ada di seberang kampus.'),
        },
        { kind: K.Write, word: '转', char: '转' },
        { kind: K.Match, words: ['十字路口', '前方', '对面', '街道', '路过'] },
      ],
    },
    {
      id: 'hsk4-u11-review',
      title: { en: 'Review: getting around', id: 'Ulasan: berkeliling kota' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '堵车', options: ['堵车', '停车', '动车'] },
        { kind: K.Listen, word: '大巴', options: ['大巴', '爸爸', '大'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '从',
              '我',
              '家',
              '到',
              '学校',
              '大约',
              '十',
              '公里',
              '。',
              '打车',
              '要',
              '四',
              '十',
              '分钟',
              '左右',
              '，',
              '坐',
              '地铁',
              '二',
              '十',
              '分钟',
              '就',
              '到',
              '了',
              '。',
              '早上',
              '常常',
              '堵车',
              '，',
              '所以',
              '我',
              '每',
              '天',
              '坐',
              '地铁',
              '。',
              '李明',
              '为什么',
              '每',
              '天',
              '坐',
              '地铁',
              '？',
            ],
            "It's about ten kilometres from my home to school. A taxi takes forty minutes or so, but the subway gets there in twenty. There are often jams in the morning, so I take the subway every day. Why does Li Ming take the subway every day?",
            'Dari rumah saya ke kampus kira-kira sepuluh kilometer. Naik taksi sekitar empat puluh menit, naik kereta bawah tanah dua puluh menit sudah sampai. Pagi sering macet, jadi saya naik kereta setiap hari. Kenapa Li Ming naik kereta setiap hari?',
          ),
          options: [
            say(['因为', '地铁', '很', '贵', '。'], 'Because the subway is expensive.', 'Karena keretanya mahal.'),
            say(
              ['因为', '打车', '不如', '坐', '地铁', '快', '。'],
              "Because a taxi isn't as fast as the subway.",
              'Karena taksi tidak secepat kereta bawah tanah.',
            ),
            say(
              ['因为', '他', '家', '没有', '车位', '。'],
              'Because his home has no parking space.',
              'Karena rumahnya tidak punya tempat parkir.',
            ),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['学校', '离', '这儿', '大约', '三', '公里', '。'],
            'The school is about three kilometres from here.',
            'Kampus kira-kira tiga kilometer dari sini.',
          ),
          distractors: ['不如', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['请问', '，', '加油站', '在', '哪儿', '？'],
            'Excuse me, where is the petrol station?',
            'Permisi, pom bensin di mana?',
          ),
          options: [
            say(
              ['过', '了', '桥', '就', '是', '，', '在', '银行', '对面', '。'],
              'Just over the bridge, opposite the bank.',
              'Setelah jembatan, di seberang bank.',
            ),
            say(['我', '骑', '电动车', '。'], 'I ride an e-bike.', 'Saya naik sepeda listrik.'),
            say(['动车', '很', '快', '。'], 'The bullet train is fast.', 'Kereta cepat itu cepat.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '距离', options: ['jùlí', 'jūlí', 'jùlǐ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['坐', '动车', '大约', '要', '两', '个', '小时', '。'],
            'The bullet train takes about two hours.',
            'Naik kereta cepat kira-kira dua jam.',
          ),
        },
        { kind: K.Write, word: '停', char: '停' },
        { kind: K.Match, words: ['交通', '乘', '高速', '电动车', '转'] },
      ],
    },
  ],
};
