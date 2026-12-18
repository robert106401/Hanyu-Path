import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U14_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U14_TEXT: Passage = {
  title: { en: 'Rina\'s travel diary', id: 'Catatan perjalanan Rina' },
  lines: [
    { sentence: say(['到', '云南', '的', '第', '一', '天', '，', '我', '就', '被', '这里', '的', '风景', '吸引', '了', '。'], 'On our first day in Yunnan I was won over by the scenery.', 'Pada hari pertama di Yunnan aku langsung terpikat pemandangannya.') },
    { sentence: say(['天', '特别', '蓝', '，', '白色', '的', '云', '好像', '离', '我们', '很', '近', '。'], 'The sky was really blue, and the white clouds seemed very close to us.', 'Langitnya sangat biru, awan putihnya seolah sangat dekat dengan kami.') },
    { sentence: say(['第', '二', '天', '，', '导游', '带', '我们', '去', '了', '一', '片', '大', '森林', '。'], 'On the second day the guide took us to a big forest.', 'Hari kedua pemandu membawa kami ke hutan yang luas.') },
    { sentence: say(['森林', '里', '有', '很', '多', '我', '没有', '见', '过_guo', '的', '植物', '，', '有的', '叶子', '比', '我', '的', '头', '还', '大', '。'], 'There were many plants I\'d never seen in the forest; some leaves were bigger than my head.', 'Di hutan ada banyak tumbuhan yang belum pernah kulihat, ada daun yang lebih besar dari kepalaku.') },
    { sentence: say(['导游', '说', '，', '以前', '这里', '还', '有', '老虎', '和', '熊', '，', '现在', '很', '少', '了', '。'], 'The guide said there used to be tigers and bears here, but now there are very few.', 'Pemandu bilang dulu di sini ada harimau dan beruang, sekarang sudah jarang.') },
    { sentence: say(['下午', '我们', '在', '江', '边', '散步', '，', '阳光', '照', '在', '水', '上', '，', '美', '极', '了', '。'], 'In the afternoon we strolled by the river; the sunlight on the water was beautiful.', 'Sore harinya kami berjalan di tepi sungai; sinar matahari di atas air sangat indah.') },
    { sentence: say(['晚上', '，', '我们', '躺', '在', '草地', '上', '看', '星星', '。'], 'In the evening we lay on the grass looking at the stars.', 'Malam harinya kami berbaring di rumput melihat bintang.') },
    { sentence: say(['在', '城市', '里', '很', '难看', '到', '这么', '多', '星星', '，', '大自然', '是', '多么', '美丽', '啊', '！'], 'It\'s hard to see so many stars in the city. How beautiful nature is!', 'Di kota sulit melihat bintang sebanyak ini. Betapa indahnya alam!') },
    { sentence: say(['这', '一', '个', '星期', '，', '我', '拍', '了', '三', '百', '多', '张', '照片', '。'], 'This week I took over three hundred photos.', 'Minggu ini aku mengambil lebih dari tiga ratus foto.') },
    { sentence: say(['看', '着', '这些', '照片', '，', '我', '知道', '云南', '的', '美景', '我', '一定', '忘', '不', '了_liao', '。'], 'Looking at these photos, I know I\'ll never forget Yunnan\'s beauty.', 'Melihat foto-foto ini, aku tahu keindahan Yunnan tidak akan pernah kulupakan.') },
  ],
};

/** HSK4_U14_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U14_TALK: Passage = {
  title: { en: 'Planting a tree', id: 'Menanam pohon' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '看', '，', '那边', '有', '人', '在', '种_zhong4', '树', '。'], 'Rina, look, people are planting trees over there.', 'Rina, lihat, di sana ada orang menanam pohon.') },
    { speaker: Character.Rina, sentence: say(['我们', '也', '可以', '去', '种_zhong4', '一', '棵', '吗', '？'], 'Can we go and plant one too?', 'Kita juga boleh menanam satu?') },
    { speaker: Character.Li, sentence: say(['可以', '，', '导游', '说', '游客', '都', '可以', '参加', '。'], 'Yes. The guide said all visitors can take part.', 'Boleh, pemandu bilang semua wisatawan boleh ikut.') },
    { speaker: Character.Rina, sentence: say(['太', '好', '了', '！', '种_zhong4', '树', '对', '大自然', '很', '好', '。'], 'Great! Planting trees is good for nature.', 'Bagus! Menanam pohon baik untuk alam.') },
    { speaker: Character.Li, sentence: say(['是', '啊', '，', '以后', '这里', '会', '变成', '一', '片', '树林', '。'], 'Yes, and one day this will become a wood.', 'Iya, nanti di sini akan menjadi hutan kecil.') },
    { speaker: Character.Rina, sentence: say(['我们', '拍', '一', '张', '照片', '吧', '，', '明年', '再', '来', '看', '看', '它', '。'], 'Let\'s take a photo and come back to see it next year.', 'Ayo kita foto, tahun depan kita lihat lagi.') },
    { speaker: Character.Li, sentence: say(['好', '主意', '！'], 'Good idea!', 'Ide bagus!') },
  ],
};

/**
 * HSK4_UNIT14 takes the friends to Yunnan on their summer trip: forests,
 * rivers, stars and a lot of photos. It uses 2025 levels 1–3, the level-4
 * words planned for units 1–13 and this unit's words. Grammar: 〔四级 306〕
 * 主语 + 使/让 + 人称代词 + 动词短语. All text is original.
 */
export const HSK4_UNIT14: Unit = {
  id: 'hsk4-u14',
  level: 4,
  title: { en: 'Scenery and nature', id: 'Pemandangan dan alam' },
  scene: {
    en: 'In Yunnan the friends walk through forests, watch the stars by the river and take lots of photos',
    id: 'Di Yunnan mereka berjalan di hutan, melihat bintang di tepi sungai, dan banyak memotret',
  },
  goal: {
    en: 'I can describe scenery and nature on a trip.',
    id: 'Saya bisa menggambarkan pemandangan dan alam saat bepergian.',
  },
  emblem: '风景',
  lessons: [
    {
      id: 'hsk4-u14-l1',
      title: { en: 'Hello, Yunnan', id: 'Halo, Yunnan' },
      teaches: ['云南', '美', '风景', '景色', '美景', '美丽'],
      exercises: [
        {
          kind: K.NewWord,
          word: '云南',
          example: say(
            ['暑假', '我们', '去', '云南', '旅行', '。'],
            'In the summer holidays we travel to Yunnan.',
            'Liburan musim panas kami jalan-jalan ke Yunnan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '美',
          example: say(['这里', '真', '美', '！'], 'It’s so beautiful here!', 'Di sini indah sekali!'),
        },
        {
          kind: K.NewWord,
          word: '风景',
          example: say(
            ['云南', '的', '风景', '非常', '好看', '。'],
            'The scenery in Yunnan is really lovely.',
            'Pemandangan di Yunnan sangat bagus.',
          ),
        },
        { kind: K.Listen, word: '风景', options: ['风景', '风', '景色'] },
        {
          kind: K.NewWord,
          word: '景色',
          example: say(
            ['山', '上', '的', '景色', '很', '美', '。'],
            'The view from the mountain is beautiful.',
            'Panorama di atas gunung indah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '美景',
          example: say(
            ['云南', '有', '很', '多', '美景', '。'],
            'Yunnan has many beautiful views.',
            'Yunnan punya banyak pemandangan indah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '美丽',
          example: say(
            ['云南', '是', '一', '个', '美丽', '的', '地方', '。'],
            'Yunnan is a beautiful place.',
            'Yunnan adalah tempat yang indah.',
          ),
        },
        { kind: K.ChooseMeaning, word: '景色', options: ['景色', '美丽', '云南'] },
        {
          kind: K.Build,
          sentence: say(
            ['云南', '的', '风景', '非常', '美丽', '。'],
            'The scenery in Yunnan is very beautiful.',
            'Pemandangan di Yunnan sangat indah.',
          ),
          distractors: ['吗', '景色'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '觉得', '云南', '怎么样', '？'],
            'What do you think of Yunnan?',
            'Menurutmu Yunnan bagaimana?',
          ),
          options: [
            say(['我', '是', '坐', '飞机', '来', '的', '。'], 'I came by plane.', 'Saya datang naik pesawat.'),
            say(
              ['风景', '很', '美', '，', '我', '很', '喜欢', '。'],
              'The scenery is beautiful. I love it.',
              'Pemandangannya indah, saya suka sekali.',
            ),
            say(['我', '的', '背包', '很', '重', '。'], 'My backpack is heavy.', 'Ransel saya berat.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '美丽', options: ['měilì', 'méilì', 'měilí'] },
        {
          kind: K.Speak,
          sentence: say(
            ['云南', '是', '一', '个', '美丽', '的', '地方', '。'],
            'Yunnan is a beautiful place.',
            'Yunnan adalah tempat yang indah.',
          ),
        },
        { kind: K.Write, word: '美', char: '美' },
        { kind: K.Match, words: ['云南', '风景', '景色', '美景', '美丽'] },
      ],
    },
    {
      id: 'hsk4-u14-l2',
      title: { en: 'Into the forest', id: 'Masuk ke hutan' },
      teaches: ['大自然', '森林', '树林', '植物', '叶子'],
      exercises: [
        {
          kind: K.NewWord,
          word: '大自然',
          example: say(['我', '很', '喜欢', '大自然', '。'], 'I really like nature.', 'Saya sangat suka alam.'),
        },
        {
          kind: K.NewWord,
          word: '森林',
          example: say(
            ['森林', '里', '有', '很', '多', '树', '。'],
            'There are many trees in the forest.',
            'Di hutan ada banyak pohon.',
          ),
        },
        {
          kind: K.NewWord,
          word: '树林',
          example: say(
            ['我们', '在', '小', '树林', '里', '走', '了', '一会儿', '。'],
            'We walked in the little wood for a while.',
            'Kami berjalan sebentar di hutan kecil.',
          ),
        },
        { kind: K.ChooseHanzi, word: '森林', options: ['森林', '树林', '大自然'] },
        {
          kind: K.NewWord,
          word: '植物',
          example: say(
            ['很', '多', '植物', '我', '以前', '没有', '见', '过_guo', '。'],
            'I had never seen many of these plants before.',
            'Banyak tumbuhan yang belum pernah saya lihat sebelumnya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '叶子',
          example: say(
            ['秋天', '，', '叶子', '变成', '了', '黄色', '。'],
            'In autumn the leaves turn yellow.',
            'Di musim gugur daun-daun berubah kuning.',
          ),
        },
        { kind: K.Listen, word: '叶子', options: ['叶子', '椅子', '鞋'] },
        {
          kind: K.Build,
          sentence: say(
            ['森林', '里', '有', '很', '多', '植物', '。'],
            'There are many plants in the forest.',
            'Di hutan ada banyak tumbuhan.',
          ),
          distractors: ['叶子', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['明天', '你', '想', '去', '哪儿', '玩', '？'],
            'Where do you want to go tomorrow?',
            'Besok kamu mau main ke mana?',
          ),
          options: [
            say(
              ['我', '想', '去', '森林', '，', '我', '爱', '大自然', '。'],
              'I want to go to the forest. I love nature.',
              'Saya mau ke hutan, saya cinta alam.',
            ),
            say(['叶子', '是', '绿色', '的', '。'], 'The leaves are green.', 'Daunnya hijau.'),
            say(['我', '已经', '吃', '饭', '了', '。'], 'I have already eaten.', 'Saya sudah makan.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '森林', options: ['sēnlín', 'sěnlín', 'sēnlǐn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['秋天', '，', '叶子', '变成', '了', '黄色', '。'],
            'In autumn the leaves turn yellow.',
            'Di musim gugur daun-daun berubah kuning.',
          ),
        },
        { kind: K.Write, word: '森林', char: '林' },
        { kind: K.Match, words: ['大自然', '森林', '树林', '植物', '叶子'] },
      ],
    },
    {
      id: 'hsk4-u14-l3',
      title: { en: 'Tigers, bears and flowers', id: 'Harimau, beruang, dan bunga' },
      teaches: ['老虎', '熊', '鲜花', '棵', '种_zhong4'],
      exercises: [
        {
          kind: K.NewWord,
          word: '老虎',
          example: say(
            ['动物园', '里', '有', '老虎', '。'],
            'There are tigers at the zoo.',
            'Di kebun binatang ada harimau.',
          ),
        },
        {
          kind: K.NewWord,
          word: '熊',
          example: say(
            ['森林', '里', '有', '熊', '吗', '？'],
            'Are there bears in the forest?',
            'Apakah di hutan ada beruang?',
          ),
        },
        { kind: K.ChooseMeaning, word: '熊', options: ['熊', '老虎', '鲜花'] },
        {
          kind: K.NewWord,
          word: '鲜花',
          example: say(
            ['路边', '有', '很', '多', '鲜花', '。'],
            'There are lots of flowers by the road.',
            'Di pinggir jalan ada banyak bunga.',
          ),
        },
        {
          kind: K.NewWord,
          word: '棵',
          example: say(['这', '棵', '树', '很', '高', '。'], 'This tree is very tall.', 'Pohon ini sangat tinggi.'),
        },
        {
          kind: K.NewWord,
          word: '种_zhong4',
          example: say(
            ['我们', '在', '山', '上', '种_zhong4', '了', '一', '棵', '树', '。'],
            'We planted a tree on the mountain.',
            'Kami menanam sebatang pohon di gunung.',
          ),
        },
        { kind: K.Listen, word: '棵', options: ['棵', '课', '渴'] },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '种_zhong4', '了', '一', '棵', '树', '。'],
            'We planted a tree.',
            'Kami menanam sebatang pohon.',
          ),
          distractors: ['个', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '害怕', '老虎', '吗', '？'], 'Are you afraid of tigers?', 'Kamu takut harimau?'),
          options: [
            say(['有', '一点儿', '害怕', '。'], 'A little.', 'Agak takut.'),
            say(['这', '棵', '树', '很', '高', '。'], 'This tree is tall.', 'Pohon ini tinggi.'),
            say(['我', '喜欢', '鲜花', '。'], 'I like flowers.', 'Saya suka bunga.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '老虎', options: ['lǎohǔ', 'láohǔ', 'lǎohū'] },
        {
          kind: K.Speak,
          sentence: say(
            ['路边', '有', '很', '多', '鲜花', '。'],
            'There are lots of flowers by the road.',
            'Di pinggir jalan ada banyak bunga.',
          ),
        },
        { kind: K.Write, word: '鲜花', char: '鲜' },
        { kind: K.Match, words: ['老虎', '熊', '鲜花', '棵', '种_zhong4'] },
      ],
    },
    {
      id: 'hsk4-u14-l4',
      title: { en: 'Clouds and sunshine', id: 'Awan dan sinar matahari' },
      teaches: ['云', '阳光', '片', '江', '海洋'],
      exercises: [
        {
          kind: K.NewWord,
          word: '云',
          example: say(
            ['山', '上', '有', '很', '多', '云', '。'],
            'There are lots of clouds on the mountain.',
            'Di atas gunung ada banyak awan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '阳光',
          example: say(
            ['今天', '阳光', '很', '好', '，', '我们', '出去', '玩', '吧', '。'],
            'It’s sunny today. Let’s go out.',
            'Hari ini cerah, ayo keluar main.',
          ),
        },
        {
          kind: K.NewWord,
          word: '片',
          example: say(
            ['那', '是', '一', '片', '很', '大', '的', '森林', '。'],
            'That is a big stretch of forest.',
            'Itu hamparan hutan yang besar.',
          ),
        },
        { kind: K.ChooseHanzi, word: '阳光', options: ['阳光', '云', '江'] },
        {
          kind: K.NewWord,
          word: '江',
          example: say(['这', '条', '江', '很', '长', '。'], 'This river is very long.', 'Sungai ini sangat panjang.'),
        },
        {
          kind: K.NewWord,
          word: '海洋',
          example: say(
            ['海洋', '里', '有', '很', '多', '鱼', '。'],
            'There are many fish in the ocean.',
            'Di samudra ada banyak ikan.',
          ),
        },
        { kind: K.Listen, word: '江', options: ['江', '讲', '见'] },
        {
          kind: K.Build,
          sentence: say(
            ['江', '边', '有', '一', '片', '树林', '。'],
            'There is a wood by the river.',
            'Di tepi sungai ada hutan kecil.',
          ),
          distractors: ['棵', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['今天', '天气', '怎么样', '？'], 'What’s the weather like today?', 'Cuaca hari ini bagaimana?'),
          options: [
            say(['这', '条', '江', '很', '长', '。'], 'This river is long.', 'Sungai ini panjang.'),
            say(['我', '要', '去', '海', '边', '。'], 'I’m going to the seaside.', 'Saya mau ke pantai.'),
            say(
              ['阳光', '很', '好', '，', '不', '冷', '也', '不', '热', '。'],
              'Lovely sunshine, not cold and not hot.',
              'Cerah, tidak dingin dan tidak panas.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '海洋', options: ['hǎiyáng', 'hàiyáng', 'hǎiyǎng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['今天', '阳光', '很', '好', '，', '我们', '出去', '玩', '吧', '。'],
            'It’s sunny today. Let’s go out.',
            'Hari ini cerah, ayo keluar main.',
          ),
        },
        { kind: K.Write, word: '云', char: '云' },
        { kind: K.Match, words: ['云', '阳光', '片', '江', '海洋'] },
      ],
    },
    {
      id: 'hsk4-u14-l5',
      title: { en: 'Under the stars', id: 'Di bawah bintang' },
      teaches: ['星星', '夜', '夜晚', '多么', '散步'],
      exercises: [
        {
          kind: K.NewWord,
          word: '星星',
          example: say(
            ['晚上', '天', '上', '有', '很', '多', '星星', '。'],
            'At night there are lots of stars in the sky.',
            'Malam hari di langit ada banyak bintang.',
          ),
        },
        {
          kind: K.NewWord,
          word: '夜',
          example: say(
            ['夜', '里', '山', '上', '很', '冷', '。'],
            'It’s cold on the mountain at night.',
            'Malam hari di gunung dingin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '夜晚',
          example: say(
            ['云南', '的', '夜晚', '很', '安静', '。'],
            'Nights in Yunnan are very quiet.',
            'Malam di Yunnan sangat tenang.',
          ),
        },
        { kind: K.Listen, word: '夜晚', options: ['夜晚', '晚上', '晚饭'] },
        {
          kind: K.NewWord,
          word: '多么',
          example: say(
            ['星星', '多么', '美', '啊', '！'],
            'How beautiful the stars are!',
            'Betapa indahnya bintang-bintang!',
          ),
        },
        {
          kind: K.NewWord,
          word: '散步',
          example: say(
            ['晚饭', '后', '，', '我们', '在', '江', '边', '散步', '。'],
            'After dinner we take a walk by the river.',
            'Setelah makan malam kami jalan-jalan di tepi sungai.',
          ),
        },
        { kind: K.ChooseMeaning, word: '散步', options: ['散步', '夜', '星星'] },
        {
          kind: K.Build,
          sentence: say(
            ['云南', '的', '夜晚', '多么', '安静', '啊', '！'],
            'How quiet nights in Yunnan are!',
            'Betapa tenangnya malam di Yunnan!',
          ),
          distractors: ['吗', '夜'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['吃', '完', '晚饭', '做', '什么', '？'],
            'What shall we do after dinner?',
            'Habis makan malam mau ngapain?',
          ),
          options: [
            say(
              ['我们', '去', '江', '边', '散步', '吧', '。'],
              'Let’s take a walk by the river.',
              'Ayo jalan-jalan di tepi sungai.',
            ),
            say(['星星', '是', '白天', '的', '。'], 'Stars belong to the daytime.', 'Bintang itu milik siang hari.'),
            say(['我', '去', '过_guo', '海', '边', '。'], 'I’ve been to the seaside.', 'Saya pernah ke pantai.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '星星', options: ['xīngxing', 'xíngxing', 'xǐngxing'] },
        {
          kind: K.Speak,
          sentence: say(
            ['星星', '多么', '美', '啊', '！'],
            'How beautiful the stars are!',
            'Betapa indahnya bintang-bintang!',
          ),
        },
        { kind: K.Write, word: '夜', char: '夜' },
        { kind: K.Match, words: ['星星', '夜', '夜晚', '多么', '散步'] },
      ],
    },
    {
      id: 'hsk4-u14-l6',
      title: { en: 'Photos that say it all', id: 'Foto yang bercerita' },
      teaches: ['拍', '吸引', '落', '使', '自然'],
      exercises: [
        {
          kind: K.NewWord,
          word: '拍',
          example: say(
            ['我', '拍', '了', '很', '多', '照片', '。'],
            'I took lots of photos.',
            'Saya memotret banyak foto.',
          ),
        },
        {
          kind: K.NewWord,
          word: '吸引',
          example: say(
            ['美丽', '的', '风景', '吸引', '了', '很', '多', '游客', '。'],
            'The beautiful scenery attracts many tourists.',
            'Pemandangan yang indah menarik banyak wisatawan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '落',
          example: say(
            ['叶子', '从', '树', '上', '落', '下来', '了', '。'],
            'A leaf fell from the tree.',
            'Daun jatuh dari pohon.',
          ),
        },
        { kind: K.Listen, word: '落', options: ['落', '路', '绿色'] },
        {
          kind: K.NewWord,
          word: '自然',
          example: say(
            ['照片', '上', '的', '你', '笑', '得', '很', '自然', '。'],
            'You look natural smiling in the photo.',
            'Di foto kamu tersenyum dengan wajar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '使',
          example: say(
            ['这里', '的', '美景', '使', '我', '很', '开心', '。'],
            'The views here make me very happy.',
            'Pemandangan indah di sini membuat saya senang.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 306〕 使 / 让 + person + verb: to make someone…',
              id: '〔四级 306〕 使 / 让 + orang + kata kerja: membuat seseorang…',
            },
            pattern: 'thing + 使 / 让 + 我 / 他 / 我们… + feeling or action',
            rule: {
              en: 'Use 使 or 让 to say what something makes a person feel or do: 美景使我很开心 "the view makes me happy". The cause comes first, then 使/让, then the person, then the result. 使 sounds more written; 让 is everyday speech.',
              id: 'Pakai 使 atau 让 untuk mengatakan sesuatu membuat seseorang merasa atau melakukan apa: 美景使我很开心 "pemandangan itu membuat saya senang". Penyebab di depan, lalu 使/让, lalu orangnya, lalu hasilnya. 使 lebih formal; 让 dipakai sehari-hari.',
            },
            examples: [
              say(
                ['这', '次', '旅行', '使', '我', '更', '喜欢', '大自然', '了', '。'],
                'This trip made me love nature even more.',
                'Perjalanan ini membuat saya makin suka alam.',
              ),
              say(
                ['美丽', '的', '星星', '让', '我', '想', '家', '了', '。'],
                'The beautiful stars made me miss home.',
                'Bintang yang indah membuat saya rindu rumah.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这里', '的', '美景', '使', '我', '很', '开心', '。'],
            'The views here make me very happy.',
            'Pemandangan indah di sini membuat saya senang.',
          ),
          distractors: ['吗', '拍'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这', '次', '旅行', '怎么样', '？'], 'How was this trip?', 'Perjalanan kali ini bagaimana?'),
          options: [
            say(['我', '还', '没有', '去', '。'], 'I haven’t gone yet.', 'Saya belum pergi.'),
            say(
              ['太', '好', '了', '，', '美丽', '的', '风景', '使', '我', '很', '开心', '。'],
              'Wonderful, the beautiful scenery made me very happy.',
              'Bagus sekali, pemandangan yang indah membuat saya senang.',
            ),
            say(['叶子', '落', '下来', '了', '。'], 'The leaves fell.', 'Daunnya jatuh.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '吸引', options: ['xīyǐn', 'xíyǐn', 'xīyìn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['美丽', '的', '风景', '吸引', '了', '很', '多', '游客', '。'],
            'The beautiful scenery attracts many tourists.',
            'Pemandangan yang indah menarik banyak wisatawan.',
          ),
        },
        { kind: K.Write, word: '拍', char: '拍' },
        { kind: K.Match, words: ['拍', '吸引', '落', '使', '自然'] },
      ],
    },
    {
      id: 'hsk4-u14-text',
      title: { en: 'Reading & writing: a week in Yunnan', id: 'Membaca & menulis: seminggu di Yunnan' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U14_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U14_TEXT,
          question: {
            prompt: say(['云南', '的', '云', '怎么样', '？'], 'What were the clouds like in Yunnan?', 'Awan di Yunnan bagaimana?'),
            options: [
              say(['好像', '离', '人', '很', '近'], 'They seemed very close', 'Seolah sangat dekat'),
              say(['非常', '少'], 'Very few', 'Sangat sedikit'),
              say(['很', '高', '很', '远'], 'High and far', 'Tinggi dan jauh'),
              say(['没有', '云'], 'There were none', 'Tidak ada awan'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U14_TEXT,
          question: {
            prompt: say(['导游', '说', '森林', '里', '的', '老虎', '和', '熊', '怎么样', '？'], 'What did the guide say about tigers and bears in the forest?', 'Apa kata pemandu tentang harimau dan beruang di hutan?'),
            options: [
              say(['现在', '很', '多'], 'There are many now', 'Sekarang banyak'),
              say(['晚上', '会', '出来'], 'They come out at night', 'Keluar di malam hari'),
              say(['现在', '很', '少', '了'], 'There are very few now', 'Sekarang sudah jarang'),
              say(['在', '江', '边'], 'They\'re by the river', 'Di tepi sungai'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U14_TEXT,
          question: {
            prompt: say(['晚上', '他们', '做', '了', '什么', '？'], 'What did they do in the evening?', 'Apa yang mereka lakukan malam hari?'),
            options: [
              say(['拍照', '片'], 'Took photos', 'Mengambil foto'),
              say(['在', '江', '边', '散步'], 'Walked by the river', 'Berjalan di tepi sungai'),
              say(['去', '森林'], 'Went to the forest', 'Pergi ke hutan'),
              say(['看', '星星'], 'Looked at the stars', 'Melihat bintang'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U14_TALK,
          question: {
            prompt: say(['他们', '看', '到', '有', '人', '在', '做', '什么', '？'], 'What did they see people doing?', 'Apa yang mereka lihat orang lakukan?'),
            options: [
              say(['拍照', '片'], 'Taking photos', 'Mengambil foto'),
              say(['种_zhong4', '树'], 'Planting trees', 'Menanam pohon'),
              say(['散步'], 'Taking a walk', 'Berjalan-jalan'),
              say(['看', '星星'], 'Looking at stars', 'Melihat bintang'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U14_TALK,
          question: {
            prompt: say(['他们', '明年', '想', '做', '什么', '？'], 'What do they want to do next year?', 'Apa yang ingin mereka lakukan tahun depan?'),
            options: [
              say(['再', '来', '看', '看', '那', '棵', '树'], 'Come back to see the tree', 'Datang lagi melihat pohon itu'),
              say(['去', '别的', '地方', '旅行'], 'Travel somewhere else', 'Jalan-jalan ke tempat lain'),
              say(['做', '导游'], 'Be guides', 'Menjadi pemandu'),
              say(['在', '云南', '工作'], 'Work in Yunnan', 'Bekerja di Yunnan'),
            ],
            answer: 0,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Order,
          items: [
            say(['第', '一', '天', '，', '丽娜', '被', '云南', '的', '风景', '吸引', '了', '。'], 'On day one Rina was won over by Yunnan\'s scenery.', 'Hari pertama Rina terpikat pemandangan Yunnan.'),
            say(['第', '二', '天', '，', '导游', '带', '他们', '去', '了', '森林', '。'], 'On day two the guide took them to the forest.', 'Hari kedua pemandu membawa mereka ke hutan.'),
            say(['下午', '，', '他们', '在', '江', '边', '散步', '。'], 'In the afternoon they walked by the river.', 'Sore harinya mereka berjalan di tepi sungai.'),
            say(['晚上', '，', '他们', '躺', '在', '草地', '上', '看', '星星', '。'], 'In the evening they lay on the grass and looked at the stars.', 'Malam harinya mereka berbaring di rumput melihat bintang.'),
          ],
          hint: { en: 'Put Rina\'s week in Yunnan in order.', id: 'Urutkan minggu Rina di Yunnan.' },
        },
        {
          kind: K.Compose,
          word: '吸引',
          model: say(['这里', '美丽', '的', '风景', '吸引', '了', '很', '多', '游客', '。'], 'The beautiful scenery here attracts lots of visitors.', 'Pemandangan indah di sini menarik banyak wisatawan.'),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: { en: 'Describe the most beautiful place you have been to: what you saw, what you did, and how it made you feel. Write at least 80 characters.', id: 'Ceritakan tempat terindah yang pernah kamu kunjungi: apa yang kamu lihat, lakukan, dan rasakan. Tulis minimal 80 karakter.' },
          minChars: 80,
          targets: ['风景', '吸引', '使'],
          checklist: [
            { en: 'I said where the place is and when I went.', id: 'Aku menyebutkan di mana tempatnya dan kapan aku pergi.' },
            { en: 'I described at least two things I saw.', id: 'Aku menggambarkan minimal dua hal yang kulihat.' },
            { en: 'I said how the place made me feel.', id: 'Aku menyebutkan perasaanku tentang tempat itu.' },
            { en: 'I used 使 / 让 + person + verb or 多么……啊.', id: 'Aku memakai 使 / 让 + orang + kata kerja atau 多么……啊.' },
          ],
          model: [
            say(['我', '去', '过', '最', '美', '的', '地方', '是', '印度尼西亚', '的', '一', '个', '海', '边', '。'], 'The most beautiful place I\'ve been to is a beach in Indonesia.', 'Tempat terindah yang pernah kukunjungi adalah sebuah pantai di Indonesia.'),
            say(['那里', '的', '风景', '非常', '吸引', '人', '，', '海', '水', '又', '蓝', '又', '干净', '。'], 'The scenery there is very attractive, and the sea is blue and clean.', 'Pemandangan di sana sangat menarik, air lautnya biru dan bersih.'),
            say(['早上', '，', '我们', '在', '海', '边', '散步', '，', '看', '太阳', '从', '海', '上', '出来', '。'], 'In the morning we walked by the sea and watched the sun rise over the water.', 'Pagi hari kami berjalan di tepi laut dan melihat matahari terbit.'),
            say(['晚上', '，', '天', '上', '有', '很', '多', '星星', '，', '四', '周', '非常', '安静', '。'], 'At night there were lots of stars in the sky, and it was very quiet all around.', 'Malam hari ada banyak bintang di langit, sekelilingnya sangat sepi.'),
            say(['那', '几', '天', '的', '生活', '使', '我', '忘', '了', '城市', '里', '的', '忙', '和', '累', '。'], 'Those few days made me forget the stress and tiredness of the city.', 'Beberapa hari itu membuatku lupa sibuk dan lelahnya kota.'),
            say(['大自然', '是', '多么', '美丽', '啊', '！', '我', '还', '想', '再', '去', '一', '次', '。'], 'How beautiful nature is! I want to go again.', 'Betapa indahnya alam! Aku ingin pergi lagi.'),
          ],
        },
      ],
    },
    {
      id: 'hsk4-u14-review',
      title: { en: 'Review: a week in Yunnan', id: 'Ulasan: seminggu di Yunnan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '风景', options: ['风景', '森林', '星星'] },
        { kind: K.Listen, word: '植物', options: ['植物', '动物', '只是'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '我们',
              '在',
              '云南',
              '玩',
              '了',
              '五',
              '天',
              '。',
              '白天',
              '我们',
              '去',
              '森林',
              '和',
              '江',
              '边',
              '，',
              '拍',
              '了',
              '很',
              '多',
              '照片',
              '。',
              '晚上',
              '我们',
              '在',
              '江',
              '边',
              '散步',
              '，',
              '看',
              '星星',
              '。',
              '这',
              '次',
              '旅行',
              '使',
              '我',
              '更',
              '爱',
              '大自然',
              '了',
              '。',
              '我们',
              '晚上',
              '做',
              '什么',
              '？',
            ],
            'We spent five days in Yunnan. In the daytime we went to the forest and the river and took lots of photos. In the evenings we walked by the river and looked at the stars. This trip made me love nature even more. What did we do in the evenings?',
            'Kami lima hari di Yunnan. Siang hari kami ke hutan dan tepi sungai, memotret banyak foto. Malam hari kami jalan-jalan di tepi sungai dan melihat bintang. Perjalanan ini membuat saya makin cinta alam. Apa yang kami lakukan malam hari?',
          ),
          options: [
            say(['去', '森林', '拍', '照片', '。'], 'Went to the forest to take photos.', 'Ke hutan memotret.'),
            say(
              ['在', '江', '边', '散步', '，', '看', '星星', '。'],
              'Walked by the river and looked at the stars.',
              'Jalan-jalan di tepi sungai dan melihat bintang.',
            ),
            say(['坐', '飞机', '回', '北京', '。'], 'Flew back to Beijing.', 'Naik pesawat pulang ke Beijing.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(
            ['美丽', '的', '星星', '让', '我', '想', '家', '了', '。'],
            'The beautiful stars made me miss home.',
            'Bintang yang indah membuat saya rindu rumah.',
          ),
          distractors: ['使', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '在', '云南', '看', '见', '老虎', '了', '吗', '？'],
            'Did you see any tigers in Yunnan?',
            'Kamu melihat harimau di Yunnan?',
          ),
          options: [
            say(
              ['没有', '，', '不过', '我', '看', '见', '了', '很', '多', '鲜花', '。'],
              'No, but I saw lots of flowers.',
              'Tidak, tapi saya melihat banyak bunga.',
            ),
            say(['我', '种_zhong4', '了', '一', '棵', '树', '。'], 'I planted a tree.', 'Saya menanam sebatang pohon.'),
            say(['夜', '里', '很', '冷', '。'], 'It’s cold at night.', 'Malam hari dingin.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '风景', options: ['fēngjǐng', 'fèngjǐng', 'fēngjìng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '次', '旅行', '使', '我', '更', '喜欢', '大自然', '了', '。'],
            'This trip made me love nature even more.',
            'Perjalanan ini membuat saya makin suka alam.',
          ),
        },
        { kind: K.Write, word: '风景', char: '景' },
        { kind: K.Match, words: ['美', '多么', '熊', '云', '叶子'] },
      ],
    },
  ],
};
