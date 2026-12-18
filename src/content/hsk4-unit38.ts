import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** U38_TEXT is the short text of the unit's reading & writing lesson. */
const U38_TEXT: Passage = {
  title: { en: 'A year to remember', id: 'Setahun yang berkesan' },
  lines: [
    { sentence: say(['在', '海天', '公司', '的', '工作', '结束', '了', '，', '丽娜', '回忆', '起', '这', '一', '年', '的', '生活', '。'], 'Her job at Haitian is over, and Rina looks back on her year.', 'Pekerjaannya di Haitian sudah selesai, dan Rina mengenang setahun terakhir.') },
    { sentence: say(['她', '本来', '以为', '打工', '很', '简单', '，', '没有', '想', '到', '有', '这么', '多', '困难', '。'], 'She had thought part-time work would be simple and never expected so many difficulties.', 'Awalnya dia mengira kerja paruh waktu itu mudah, tak menyangka banyak kesulitan.') },
    { sentence: say(['刚', '开始', '的', '时候', '，', '她', '往往', '听', '不', '懂', '同事', '们', '在', '说', '什么', '。'], 'At first she often couldn\'t understand what her colleagues were saying.', 'Awalnya dia sering tidak mengerti apa yang dibicarakan rekan-rekannya.') },
    { sentence: say(['那', '时候', '她', '每', '天', '早晨', '七', '点', '左右', '就', '出门', '，', '晚上', '很', '晚', '才', '回', '家', '。'], 'Back then she left home around seven every morning and got home late at night.', 'Waktu itu setiap pagi dia berangkat sekitar jam tujuh dan pulang larut malam.') },
    { sentence: say(['她', '偶尔', '也', '会', '想', '家', '，', '可是', '她', '从来', '没有', '想', '过', '放弃', '。'], 'Sometimes she missed home, but she never once thought of giving up.', 'Kadang dia rindu rumah, tapi tidak pernah terpikir untuk menyerah.') },
    { sentence: say(['随着', '时间', '一', '天', '天', '过去', '，', '她', '的', '中文', '越', '来', '越', '好', '，', '工作', '也', '越', '来', '越', '熟悉', '。'], 'As the days went by, her Chinese got better and better and the work more and more familiar.', 'Seiring waktu berlalu, bahasa Mandarinnya makin bagus dan pekerjaannya makin dikuasai.') },
    { sentence: say(['同事', '们', '老是', '说', '，', '丽娜', '已经', '像', '一', '个', '中国', '人', '了', '。'], 'Her colleagues kept saying Rina was already like a Chinese person.', 'Rekan-rekannya selalu bilang Rina sudah seperti orang Tiongkok.') },
    { sentence: say(['最后', '一', '天', '，', '大家', '给', '她', '写', '了', '一', '张', '卡', '片', '，', '她', '非常', '感动', '。'], 'On her last day everyone wrote her a card, and she was deeply moved.', 'Pada hari terakhir semua orang menulis kartu untuknya, dan dia sangat terharu.') },
    { sentence: say(['整个', '一', '年', '，', '她', '感受', '最', '深', '的', '是', '，', '只要', '努力', '，', '就', '一定', '会', '有', '进', '步', '。'], 'What she felt most deeply all year was that if you work hard, you will always make progress.', 'Yang paling dia rasakan sepanjang tahun adalah asal berusaha, pasti ada hasilnya.') },
    { sentence: say(['等到', '以后', '回', '到', '雅加达', '，', '她', '仍然', '会', '记得', '这里', '的', '朋友', '和', '生活', '。'], 'When she goes back to Jakarta one day, she will still remember her friends and life here.', 'Nanti kalau kembali ke Jakarta, dia akan tetap mengingat teman-teman dan kehidupannya di sini.') },
  ],
};

/** U38_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U38_TALK: Passage = {
  title: { en: 'Memories', id: 'Kenangan' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '你', '还', '记得', '你', '刚', '来', '北京', '的', '时候', '吗', '？'], 'Rina, do you remember when you first came to Beijing?', 'Rina, masih ingat waktu pertama datang ke Beijing?') },
    { speaker: Character.Rina, sentence: say(['当然', '记得', '。', '那', '时候', '我', '老是', '坐', '错', '地铁', '。'], 'Of course. Back then I kept taking the wrong underground line.', 'Tentu ingat. Waktu itu aku selalu salah naik kereta bawah tanah.') },
    { speaker: Character.Li, sentence: say(['现在', '你', '已经', '比', '我', '还', '熟悉', '北京', '了', '。'], 'Now you know Beijing even better than me.', 'Sekarang kamu bahkan lebih kenal Beijing daripada aku.') },
    { speaker: Character.Rina, sentence: say(['哪里', '！', '不过', '这', '两', '年', '我', '的', '感觉', '确实', '不', '一样', '了', '。'], 'Not at all! But these two years I really do feel different.', 'Ah, tidak juga! Tapi dua tahun ini aku memang merasa berbeda.') },
    { speaker: Character.Li, sentence: say(['有', '什么', '不', '一样', '？'], 'Different how?', 'Berbeda bagaimana?') },
    { speaker: Character.Rina, sentence: say(['以前', '我', '觉得', '北京', '很', '远', '，', '现在', '北京', '像', '我', '的', '第', '二', '个', '家', '。'], 'Before, Beijing felt far away. Now it\'s like my second home.', 'Dulu Beijing terasa jauh. Sekarang Beijing seperti rumah keduaku.') },
  ],
};
/**
 * HSK4_UNIT38 teaches talking about past experiences and feelings with 2025
 * level-1 to level-3 words, level-4 words planned for earlier units and this
 * unit's level-4 words. Grammar: 〔四级 252〕从来、本来、已, 〔四级 253〕往往、偶尔、老,
 * 〔四级 258〕自、当、随着、等, 〔四级 338〕大约、左右、前后.
 * Story: her job in Beijing is over, and Rina looks back on her year there. All text is original.
 */
export const HSK4_UNIT38: Unit = {
  id: 'hsk4-u38',
  level: 4,
  title: { en: 'Looking back', id: 'Mengenang kembali' },
  scene: {
    en: 'Her job is over, and Rina looks back on her year in Beijing',
    id: 'Pekerjaannya selesai, dan Rina mengenang setahun di Beijing',
  },
  goal: {
    en: 'I can look back on a year and talk about my memories and feelings.',
    id: 'Saya bisa mengenang satu tahun dan membicarakan kenangan serta perasaan saya.',
  },
  emblem: '回忆',
  lessons: [
    {
      id: 'hsk4-u38-l1',
      title: { en: 'Memories and feelings', id: 'Kenangan dan perasaan' },
      teaches: ['回忆', '感觉', '感受', '感', '感动'],
      exercises: [
        {
          kind: K.NewWord,
          word: '回忆',
          example: say(
            ['丽娜', '常常', '回忆', '刚', '来', '北京', '的', '时候', '。'],
            'Rina often thinks back to when she first came to Beijing.',
            'Rina sering mengenang saat pertama kali datang ke Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '感觉',
          example: say(
            ['刚', '来', '的', '时候', '，', '我', '感觉', '北京', '很', '冷', '。'],
            'When I first came, I felt Beijing was very cold.',
            'Waktu baru datang, saya merasa Beijing sangat dingin.',
          ),
        },
        { kind: K.Listen, word: '感觉', options: ['感觉', '睡觉', '回忆'] },
        {
          kind: K.NewWord,
          word: '感受',
          example: say(['这', '一', '年', '我', '有', '很', '多', '新', '的', '感受', '。'], 'This year I have had many new feelings.', 'Tahun ini saya punya banyak perasaan baru.'),
        },
        {
          kind: K.NewWord,
          word: '感',
          example: say(['丽娜', '对', '中国', '文化', '很', '感', '兴趣', '。'], 'Rina is very interested in Chinese culture.', 'Rina sangat tertarik pada budaya Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '感动',
          example: say(
            ['同事', '们', '给', '我', '过', '生日', '，', '我', '很', '感动', '。'],
            'My colleagues celebrated my birthday, and I was very touched.',
            'Rekan-rekan kerja merayakan ulang tahun saya, saya sangat terharu.',
          ),
        },
        { kind: K.ChooseMeaning, word: '感动', options: ['感动', '感觉', '回忆'] },
        {
          kind: K.Build,
          sentence: say(['我', '对', '北京', '的', '历史', '很', '感', '兴趣', '。'], "I'm very interested in Beijing's history.", 'Saya sangat tertarik pada sejarah Beijing.'),
          distractors: ['感动', '感受'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '在', '北京', '最', '大', '的', '感受', '是', '什么', '？'], 'What is your biggest impression of Beijing?', 'Apa kesan terbesarmu tentang Beijing?'),
          options: [
            say(['我', '早上', '七', '点', '起床', '。'], 'I get up at seven.', 'Saya bangun jam tujuh.'),
            say(['大家', '都', '很', '热情', '，', '我', '很', '感动', '。'], 'Everyone is so warm; I am very touched.', 'Semua orang sangat ramah, saya sangat terharu.'),
            say(['我', '感觉', '有点儿', '累', '。'], 'I feel a bit tired.', 'Saya merasa agak lelah.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '感', options: ['gān', 'gǎn', 'gàn'] },
        {
          kind: K.Speak,
          sentence: say(['这', '一', '年', '我', '有', '很', '多', '新', '的', '感受', '。'], 'This year I have had many new feelings.', 'Tahun ini saya punya banyak perasaan baru.'),
        },
        { kind: K.Write, word: '感', char: '感' },
        { kind: K.Match, words: ['回忆', '感觉', '感受', '感', '感动'] },
      ],
    },
    {
      id: 'hsk4-u38-l2',
      title: { en: 'Never thought so', id: 'Tak pernah menyangka' },
      teaches: ['从来', '本来', '已', '仍', '仍然'],
      exercises: [
        {
          kind: K.NewWord,
          word: '从来',
          example: say(
            ['以前', '我', '从来', '没有', '见', '过_guo', '雪', '。'],
            'I had never seen snow before.',
            'Dulu saya belum pernah melihat salju.',
          ),
        },
        {
          kind: K.NewWord,
          word: '本来',
          example: say(
            ['我', '本来', '不', '会', '用', '筷子', '，', '现在', '用', '得', '很', '好', '。'],
            "I couldn't use chopsticks at first; now I use them well.",
            'Awalnya saya tidak bisa pakai sumpit, sekarang sudah mahir.',
          ),
        },
        { kind: K.ChooseMeaning, word: '本来', options: ['本来', '从来', '后来'] },
        {
          kind: K.NewWord,
          word: '已',
          example: say(['丽娜', '的', '打工', '已', '结束', '了', '。'], "Rina's job has already ended.", 'Pekerjaan Rina sudah berakhir.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 252〕 从来、本来、已', id: '〔四级 252〕 从来、本来、已' },
            pattern: '从来 + 没（有）/ 不 …；本来 …，现在 / 后来 …；已 + verb',
            rule: {
              en: '从来 means "ever" and is almost always negative: 从来没（有）…过 "have never…", 从来不… "never (as a habit)". 本来 means "at first; originally" and is often followed by a change. 已 is the written form of 已经 "already".',
              id: '从来 berarti "pernah" dan hampir selalu negatif: 从来没（有）…过 "belum pernah…", 从来不… "tidak pernah (kebiasaan)". 本来 berarti "awalnya", biasanya diikuti perubahan. 已 adalah bentuk tulis dari 已经 "sudah".',
            },
            examples: [
              say(['李明', '从来', '不', '喝', '咖啡', '。'], 'Li Ming never drinks coffee.', 'Li Ming tidak pernah minum kopi.'),
              say(
                ['我', '本来', '想', '学', '一', '年', '，', '后来', '又', '在', '公司', '工作', '了', '。'],
                'At first I planned to study for a year; later I also worked at a company.',
                'Awalnya saya mau belajar setahun, lalu saya juga bekerja di perusahaan.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '仍',
          example: say(
            ['尽管', '工作', '结束', '了', '，', '我们', '仍', '是', '好', '朋友', '。'],
            "Even though the job is over, we're still good friends.",
            'Meskipun pekerjaan sudah selesai, kami tetap sahabat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '仍然',
          example: say(['到', '了', '冬天', '，', '李明', '仍然', '每', '天', '跑步', '。'], 'Even in winter, Li Ming still runs every day.', 'Bahkan saat musim dingin, Li Ming tetap lari setiap hari.'),
        },
        { kind: K.Listen, word: '仍然', options: ['仍然', '当然', '突然'] },
        {
          kind: K.Build,
          sentence: say(['我', '从来', '没有', '喝', '过_guo', '这么', '好', '喝', '的', '茶', '。'], "I've never had such good tea.", 'Saya belum pernah minum teh seenak ini.'),
          distractors: ['本来', '已'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '去', '过_guo', '雅加达', '吗', '？'], 'Have you been to Jakarta?', 'Apakah kamu pernah ke Jakarta?'),
          options: [
            say(['没有', '，', '我', '从来', '没有', '去', '过_guo', '。'], "No, I've never been.", 'Belum, saya belum pernah ke sana.'),
            say(['我', '本来', '是', '学生', '。'], 'I was originally a student.', 'Awalnya saya pelajar.'),
            say(['雅加达', '仍然', '很', '热', '。'], 'Jakarta is still hot.', 'Jakarta tetap panas.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '仍', options: ['rēng', 'réng', 'rèng'] },
        {
          kind: K.Speak,
          sentence: say(['以前', '我', '从来', '没有', '见', '过_guo', '雪', '。'], 'I had never seen snow before.', 'Dulu saya belum pernah melihat salju.'),
        },
        { kind: K.Write, word: '仍', char: '仍' },
        { kind: K.Match, words: ['从来', '本来', '已', '仍', '仍然'] },
      ],
    },
    {
      id: 'hsk4-u38-l3',
      title: { en: 'Often, sometimes, always', id: 'Sering, kadang, selalu' },
      teaches: ['往往', '偶尔', '老是', '早晨', '整', '整个'],
      exercises: [
        {
          kind: K.NewWord,
          word: '往往',
          example: say(
            ['星期', '五', '晚上', '，', '饭馆', '里', '往往', '人', '很', '多', '。'],
            'On Friday evenings, restaurants are usually crowded.',
            'Pada Jumat malam, restoran biasanya ramai.',
          ),
        },
        {
          kind: K.NewWord,
          word: '偶尔',
          example: say(['我', '偶尔', '喝', '咖啡', '，', '平时', '喝', '茶', '。'], 'I drink coffee now and then; usually I drink tea.', 'Saya kadang-kadang minum kopi, biasanya minum teh.'),
        },
        {
          kind: K.NewWord,
          word: '老是',
          example: say(['刚', '来', '的', '时候', '，', '我', '老是', '说', '错', '。'], 'When I first came, I was always making mistakes.', 'Waktu baru datang, saya selalu salah bicara.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 253〕 往往、偶尔、老', id: '〔四级 253〕 往往、偶尔、老' },
            pattern: '往往 / 偶尔 / 老（是）+ verb',
            rule: {
              en: '往往 says something usually happens in a certain situation, so a time or condition often comes first. 偶尔 means "now and then". 老 or 老是 means "always" and often sounds like a complaint.',
              id: '往往 menyatakan sesuatu biasanya terjadi dalam situasi tertentu, jadi waktu atau kondisinya sering disebut dulu. 偶尔 berarti "kadang-kadang". 老 atau 老是 berarti "selalu" dan sering terdengar seperti keluhan.',
            },
            examples: [
              say(['下雨', '的', '时候', '，', '路上', '往往', '车', '很', '多', '。'], 'When it rains, the roads are usually busy.', 'Saat hujan, jalan biasanya padat.'),
              say(['弟弟', '老是', '忘', '带', '书包', '。'], 'My younger brother always forgets his schoolbag.', 'Adik saya selalu lupa membawa tas sekolah.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '偶尔', options: ['偶尔', '往往', '老是'] },
        {
          kind: K.NewWord,
          word: '早晨',
          example: say(['早晨', '的', '北京', '很', '安静', '。'], 'Beijing is very quiet in the early morning.', 'Beijing sangat tenang di pagi hari.'),
        },
        {
          kind: K.NewWord,
          word: '整',
          example: say(['昨天', '我', '整', '天', '都', '在', '公司', '。'], 'I was at the company the whole day yesterday.', 'Kemarin saya seharian di kantor.'),
        },
        {
          kind: K.NewWord,
          word: '整个',
          example: say(['整个', '冬天', '我', '都', '穿', '着', '外套', '。'], 'I wore a coat the whole winter.', 'Sepanjang musim dingin saya memakai jaket.'),
        },
        { kind: K.Listen, word: '早晨', options: ['早晨', '早上', '整个'] },
        {
          kind: K.Build,
          sentence: say(['我', '偶尔', '早晨', '去', '公园', '跑步', '。'], 'Now and then I go running in the park in the early morning.', 'Kadang-kadang saya lari di taman pada pagi hari.'),
          distractors: ['老是', '整'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '经常', '喝', '咖啡', '吗', '？'], 'Do you often drink coffee?', 'Apakah kamu sering minum kopi?'),
          options: [
            say(['我', '整', '天', '都', '在', '家', '。'], 'I was home all day.', 'Saya seharian di rumah.'),
            say(['早晨', '很', '安静', '。'], 'The early morning is quiet.', 'Pagi hari tenang.'),
            say(['不', '经常', '，', '偶尔', '喝', '一', '杯', '。'], 'Not often, just a cup now and then.', 'Tidak sering, kadang-kadang satu cangkir.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '整', options: ['zhēng', 'zhěng', 'zhèng'] },
        {
          kind: K.Speak,
          sentence: say(['刚', '来', '的', '时候', '，', '我', '老是', '说', '错', '。'], 'When I first came, I was always making mistakes.', 'Waktu baru datang, saya selalu salah bicara.'),
        },
        { kind: K.Write, word: '早晨', char: '晨' },
        { kind: K.Match, words: ['往往', '偶尔', '老是', '早晨', '整个'] },
      ],
    },
    {
      id: 'hsk4-u38-l4',
      title: { en: 'As time goes by', id: 'Seiring waktu' },
      teaches: ['随着', '当', '等到', '自', '前后'],
      exercises: [
        {
          kind: K.NewWord,
          word: '随着',
          example: say(
            ['随着', '时间', '过去', '，', '丽娜', '的', '汉语', '越', '来', '越', '好', '。'],
            "As time went by, Rina's Chinese got better and better.",
            'Seiring waktu, bahasa Mandarin Rina makin baik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '当',
          example: say(
            ['当', '我', '难过', '的', '时候', '，', '朋友', '们', '都', '来', '帮', '我', '。'],
            'When I was sad, my friends all came to help me.',
            'Ketika saya sedih, teman-teman semua datang membantu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '等到',
          example: say(
            ['等到', '工作', '结束', '，', '我', '就', '要', '离开', '北京', '了', '。'],
            "When the job is over, I'll be leaving Beijing.",
            'Setelah pekerjaan selesai, saya akan meninggalkan Beijing.',
          ),
        },
        { kind: K.ChooseMeaning, word: '随着', options: ['随着', '等到', '当'] },
        {
          kind: K.NewWord,
          word: '自',
          example: say(['我们', '班', '的', '同学', '来', '自', '不同', '的', '国家', '。'], 'The students in our class come from different countries.', 'Teman sekelas kami berasal dari berbagai negara.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 258〕 自、当、随着、等', id: '〔四级 258〕 自、当、随着、等' },
            pattern: '来自 + place；当 … 的时候；随着 + change；等（到）…，就 …',
            rule: {
              en: '自 means "from" in written Chinese, as in 来自 "come from". 当……的时候 means "when…". 随着 means "along with; as": the change in the first part brings the change in the second. 等到 or 等 means "by the time; once": 等到 A，就 B.',
              id: '自 berarti "dari" dalam bahasa tulis, seperti 来自 "berasal dari". 当……的时候 berarti "ketika…". 随着 berarti "seiring": perubahan di bagian pertama membawa perubahan di bagian kedua. 等到 atau 等 berarti "setelah; begitu": 等到 A，就 B.',
            },
            examples: [
              say(['当', '我', '第', '一', '次', '看', '见', '雪', '的', '时候', '，', '我', '很', '开心', '。'], 'When I saw snow for the first time, I was very happy.', 'Ketika pertama kali melihat salju, saya sangat senang.'),
              say(['等到', '春天', '来', '了', '，', '天气', '就', '不', '冷', '了', '。'], "Once spring comes, it won't be cold any more.", 'Begitu musim semi tiba, cuaca tidak dingin lagi.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '前后',
          example: say(['新年', '前后', '，', '公司', '特别', '忙', '。'], 'Around New Year, the company is especially busy.', 'Sekitar tahun baru, perusahaan sangat sibuk.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 338〕 大约、左右、前后', id: '〔四级 338〕 大约、左右、前后' },
            pattern: '大约 + number；number + 左右；time + 前后',
            rule: {
              en: 'Three ways to say "about": 大约 goes before a number, 左右 goes after a number, and 前后 goes after a point in time such as a festival or a date.',
              id: 'Tiga cara mengatakan "sekitar": 大约 di depan angka, 左右 di belakang angka, dan 前后 di belakang waktu tertentu seperti hari raya atau tanggal.',
            },
            examples: [
              say(['我', '在', '公司', '工作', '了', '大约', '三', '个', '月', '。'], 'I worked at the company for about three months.', 'Saya bekerja di perusahaan sekitar tiga bulan.'),
              say(['我', '十', '二', '月', '前后', '回', '雅加达', '。'], "I'm going back to Jakarta around December.", 'Saya kembali ke Jakarta sekitar bulan Desember.'),
            ],
          },
        },
        { kind: K.Listen, word: '前后', options: ['前后', '前面', '以后'] },
        {
          kind: K.Build,
          sentence: say(
            ['随着', '时间', '过去', '，', '我', '越', '来', '越', '喜欢', '北京', '了', '。'],
            'As time went by, I liked Beijing more and more.',
            'Seiring waktu, saya makin suka Beijing.',
          ),
          distractors: ['等到', '自'],
        },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(['你', '班', '里', '的', '同学', '都', '是', '中国', '人', '吗', '？'], 'Are all your classmates Chinese?', 'Apakah semua teman sekelasmu orang Tiongkok?'),
          options: [
            say(['新年', '前后', '很', '忙', '。'], "It's busy around New Year.", 'Sekitar tahun baru sibuk.'),
            say(['不', '是', '，', '他们', '来', '自', '不同', '的', '国家', '。'], 'No, they come from different countries.', 'Bukan, mereka berasal dari berbagai negara.'),
            say(['我', '已', '结束', '了', '。'], "I've finished.", 'Saya sudah selesai.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '随着', options: ['suízhe', 'suìzhe', 'suīzhe'] },
        {
          kind: K.Speak,
          sentence: say(['新年', '前后', '，', '公司', '特别', '忙', '。'], 'Around New Year, the company is especially busy.', 'Sekitar tahun baru, perusahaan sangat sibuk.'),
        },
        { kind: K.Write, word: '随着', char: '随' },
        { kind: K.Match, words: ['随着', '当', '等到', '自', '前后'] },
      ],
    },
    {
      id: 'hsk4-u38-text',
      title: { en: 'Reading & writing: looking back', id: 'Membaca & menulis: mengenang kembali' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U38_TEXT },
        { kind: K.ReadPassage, passage: U38_TEXT, question: { prompt: say(['刚', '开始', '打工', '的', '时候', '，', '丽娜', '遇到', '了', '什么', '困难', '？'], 'What difficulty did Rina face when she started?', 'Kesulitan apa yang dihadapi Rina waktu mulai bekerja?'), options: [say(['往往', '听', '不', '懂', '同事', '们', '在', '说', '什么'], 'She often couldn\'t understand her colleagues', 'Sering tidak mengerti rekan-rekannya'),
          say(['找', '不', '到', '公司'], 'She couldn\'t find the company', 'Tidak menemukan kantornya'),
          say(['同事', '们', '不', '友好'], 'Her colleagues weren\'t friendly', 'Rekan-rekannya tidak ramah'),
          say(['工资', '太', '少'], 'The pay was too low', 'Gajinya terlalu kecil')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U38_TEXT, question: { prompt: say(['丽娜', '想', '过', '放弃', '吗', '？'], 'Did Rina ever think of giving up?', 'Apakah Rina pernah berpikir untuk menyerah?'), options: [say(['常常', '想', '放弃'], 'Often', 'Sering'),
          say(['想', '过', '一', '次'], 'Once', 'Sekali'),
          say(['从来', '没有', '想', '过'], 'Never', 'Tidak pernah'),
          say(['已经', '放弃', '了'], 'She already has', 'Sudah menyerah')], answer: 2 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U38_TEXT, question: { prompt: say(['最后', '一', '天', '发生', '了', '什么', '？'], 'What happened on the last day?', 'Apa yang terjadi pada hari terakhir?'), options: [say(['丽娜', '迟到', '了'], 'Rina was late', 'Rina terlambat'),
          say(['大家', '给', '她', '写', '了', '一', '张', '卡', '片'], 'Everyone wrote her a card', 'Semua orang menulis kartu untuknya'),
          say(['经理', '请', '她', '吃', '饭'], 'The manager took her to dinner', 'Manajer mentraktirnya makan'),
          say(['她', '回', '雅加达', '了'], 'She went back to Jakarta', 'Dia pulang ke Jakarta')], answer: 1 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U38_TALK, question: { prompt: say(['丽娜', '刚', '来', '北京', '的', '时候', '常常', '怎么样', '？'], 'What often happened when Rina first came to Beijing?', 'Apa yang sering terjadi waktu Rina baru datang ke Beijing?'), options: [say(['找', '不', '到', '路'], 'She got lost', 'Tersesat'),
          say(['坐', '错', '地铁'], 'She took the wrong underground line', 'Salah naik kereta bawah tanah'),
          say(['生病'], 'She got ill', 'Sakit'),
          say(['想', '家', '哭'], 'She cried from homesickness', 'Menangis karena rindu rumah')], answer: 1 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U38_TALK, question: { prompt: say(['现在', '丽娜', '觉得', '北京', '怎么样', '？'], 'How does Rina feel about Beijing now?', 'Bagaimana perasaan Rina tentang Beijing sekarang?'), options: [say(['很', '远'], 'Far away', 'Jauh'),
          say(['太', '冷', '了'], 'Too cold', 'Terlalu dingin'),
          say(['像', '第', '二', '个', '家'], 'Like a second home', 'Seperti rumah kedua'),
          say(['不', '太', '熟悉'], 'Not very familiar', 'Kurang dikenal')], answer: 2 }, part: { index: 2, of: 2 } },
        { kind: K.Order, items: [say(['丽娜', '开始', '在', '海天', '公司', '打工', '。'], 'Rina started working part-time at Haitian.', 'Rina mulai bekerja paruh waktu di Haitian.'),
          say(['刚', '开始', '她', '往往', '听', '不', '懂', '同事', '们', '在', '说', '什么', '。'], 'At first she often couldn\'t understand her colleagues.', 'Awalnya dia sering tidak mengerti rekan-rekannya.'),
          say(['随着', '时间', '过去', '，', '她', '的', '中文', '越', '来', '越', '好', '。'], 'As time passed, her Chinese got better.', 'Seiring waktu, bahasa Mandarinnya makin bagus.'),
          say(['最后', '一', '天', '，', '大家', '给', '她', '写', '了', '一', '张', '卡', '片', '。'], 'On the last day everyone wrote her a card.', 'Pada hari terakhir semua menulis kartu untuknya.')], hint: { en: 'Put Rina\'s year in order.', id: 'Urutkan setahun Rina.' } },
        { kind: K.Compose, word: '从来', model: say(['我', '从来', '没有', '去', '过_guo', '这么', '漂亮', '的', '地方', '。'], 'I\'ve never been anywhere so beautiful.', 'Aku belum pernah ke tempat seindah ini.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Look back on a year or a period of your life: what did you expect at first, what happened, and how did you change? Write at least 80 characters.', id: 'Kenang kembali satu tahun atau masa dalam hidupmu: awalnya kamu mengira apa, apa yang terjadi, dan bagaimana kamu berubah? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['回忆', '本来', '随着'], checklist: [{ en: 'I said what I expected at first (本来……).', id: 'Aku menyebutkan dugaanku di awal (本来……).' }, { en: 'I said what really happened.', id: 'Aku menyebutkan apa yang benar-benar terjadi.' }, { en: 'I said how I changed (随着……).', id: 'Aku menyebutkan bagaimana aku berubah (随着……).' }], model: [say(['回忆', '起', '大学', '第', '一', '年', '，', '我', '有', '很', '多', '感受', '。'], 'Looking back on my first year at university, I have many feelings.', 'Mengenang tahun pertama kuliah, aku punya banyak perasaan.'),
          say(['我', '本来', '以为', '大学生', '活', '很', '轻松', '，', '没有', '想', '到', '每', '天', '都', '很', '忙', '。'], 'I had thought university life would be easy, but I was busy every day.', 'Awalnya kukira kehidupan kampus santai, ternyata setiap hari sibuk.'),
          say(['刚', '开始', '的', '时候', '，', '我', '偶尔', '会', '想', '家', '，', '往往', '一', '个', '人', '在', '房间', '里', '不', '说话', '。'], 'At first I sometimes missed home and would often sit alone in my room without talking.', 'Awalnya aku kadang rindu rumah, dan sering diam sendirian.'),
          say(['随着', '时间', '过去', '，', '我', '认识', '了', '很', '多', '朋友', '，', '也', '习惯', '了', '这里', '的', '生活', '。'], 'As time went by, I made many friends and got used to life here.', 'Seiring waktu, aku punya banyak teman dan terbiasa dengan kehidupan di sini.'),
          say(['现在', '我', '觉得', '，', '那', '一', '年', '让', '我', '长', '大', '了', '很', '多', '。'], 'Now I feel that year made me grow up a lot.', 'Sekarang aku merasa tahun itu membuatku jauh lebih dewasa.')] },
      ],
    },
    {
      id: 'hsk4-u38-review',
      title: { en: 'Review: looking back', id: 'Ulasan: mengenang kembali' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '仍然', options: ['仍然', '当然', '已'] },
        { kind: K.Listen, word: '感受', options: ['感受', '感动', '回忆'] },
        { kind: K.ChooseMeaning, word: '整个', options: ['整个', '前后', '早晨'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '刚', '来', '北京', '的', '时候', '，', '我', '老是', '说', '错', '，', '也', '不', '习惯', '这里', '的', '冬天', '。',
              '随着', '时间', '过去', '，', '我', '的', '汉语', '越', '来', '越', '好', '。',
              '我', '本来', '只_zhi', '想', '学习', '汉语', '，', '后来', '又', '在', '公司', '打工', '。',
              '现在', '回忆', '这', '一', '年', '，', '我', '很', '感动', '。',
              '刚', '来', '的', '时候', '，', '丽娜', '怎么样', '？',
            ],
            'When I first came to Beijing, I was always making mistakes and was not used to the winter here. As time went by, my Chinese got better and better. At first I only wanted to study Chinese; later I also worked at a company. Looking back on this year, I am very moved. What was Rina like when she first came?',
            'Waktu baru datang ke Beijing, saya selalu salah bicara dan belum terbiasa dengan musim dingin di sini. Seiring waktu, bahasa Mandarin saya makin baik. Awalnya saya hanya ingin belajar bahasa Mandarin, lalu saya juga bekerja di perusahaan. Mengenang tahun ini, saya sangat terharu. Bagaimana Rina waktu baru datang?',
          ),
          options: [
            say(['她', '的', '汉语', '已', '很', '好', '了', '。'], 'Her Chinese was already very good.', 'Bahasa Mandarinnya sudah sangat baik.'),
            say(['她', '在', '公司', '打工', '。'], 'She worked at a company.', 'Dia bekerja di perusahaan.'),
            say(['她', '老是', '说', '错', '。'], 'She was always making mistakes.', 'Dia selalu salah bicara.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['等到', '冬天', '结束', '，', '我', '就', '回', '雅加达', '。'], "Once winter is over, I'll go back to Jakarta.", 'Begitu musim dingin selesai, saya kembali ke Jakarta.'),
          distractors: ['当', '随着'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '一', '年', '，', '什么', '事', '让', '你', '最', '感动', '？'], 'This year, what moved you the most?', 'Tahun ini, apa yang paling membuatmu terharu?'),
          options: [
            say(['同事', '们', '给', '我', '过', '生日', '，', '我', '很', '感动', '。'], 'My colleagues celebrated my birthday; I was very touched.', 'Rekan-rekan kerja merayakan ulang tahun saya, saya sangat terharu.'),
            say(['我', '偶尔', '喝', '咖啡', '。'], 'I drink coffee now and then.', 'Saya kadang-kadang minum kopi.'),
            say(['早晨', '七', '点', '前后', '。'], 'Around seven in the morning.', 'Sekitar jam tujuh pagi.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '早晨', options: ['zǎochen', 'zàochen', 'zǎochén'] },
        {
          kind: K.Speak,
          sentence: say(['尽管', '工作', '结束', '了', '，', '我们', '仍', '是', '好', '朋友', '。'], "Even though the job is over, we're still good friends.", 'Meskipun pekerjaan sudah selesai, kami tetap sahabat.'),
        },
        { kind: K.Write, word: '回忆', char: '忆' },
        { kind: K.Match, words: ['从来', '往往', '偶尔', '老是', '整'] },
      ],
    },
  ],
};
