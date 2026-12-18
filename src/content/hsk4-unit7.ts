import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U7_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U7_TEXT: Passage = {
  title: { en: 'Our class dinner', id: 'Makan malam kelas kami' },
  lines: [
    { sentence: say(['期中', '考试', '结束', '了', '，', '李明', '邀请', '班', '上', '的', '同学', '周末', '聚餐', '。'], 'Midterms were over, and Li Ming invited everyone to a dinner at the weekend.', 'Ujian tengah semester selesai, Li Ming mengundang semua teman sekelas makan bersama akhir pekan.') },
    { sentence: say(['大家', '很', '久', '没有', '聚', '了', '，', '都', '很', '高兴', '。'], 'We hadn\'t got together for ages, so everyone was happy.', 'Sudah lama kami tidak berkumpul, jadi semua senang.') },
    { sentence: say(['去', '哪儿', '吃', '呢', '？', '有', '人', '说', '去', '学校', '食堂', '，', '有', '人', '说', '去', '外面', '的', '餐厅', '。'], 'Where to eat? Some said the school canteen, others a restaurant outside.', 'Makan di mana? Ada yang bilang kantin sekolah, ada yang bilang restoran di luar.') },
    { sentence: say(['最后', '刘', '老师', '出', '了', '一', '个', '好', '主意', '，', '去', '一', '家', '北京', '菜', '餐厅', '。'], 'In the end Teacher Liu had a good idea: a Beijing restaurant.', 'Akhirnya Guru Liu punya ide bagus: restoran masakan Beijing.') },
    { sentence: say(['那', '天', '晚上', '，', '餐厅', '里', '非常', '热闹', '，', '菜', '放', '了', '一', '桌子', '。'], 'That evening the restaurant was very lively, and the table was covered with dishes.', 'Malam itu restoran sangat ramai, meja penuh dengan masakan.') },
    { sentence: say(['大家', '一起', '干杯', '，', '有的', '喝', '葡萄酒', '，', '有的', '喝', '果汁', '。'], 'We all raised our glasses, some with wine and some with juice.', 'Kami bersulang bersama, ada yang minum anggur, ada yang minum jus.') },
    { sentence: say(['我', '不', '喝', '酒', '，', '李明', '就', '给', '我', '倒', '了', '满', '满', '一', '杯', '果汁', '。'], 'I don\'t drink alcohol, so Li Ming poured me a full glass of juice.', 'Aku tidak minum alkohol, jadi Li Ming menuangkan segelas penuh jus untukku.') },
    { sentence: say(['这', '顿', '饭', '的', '菜', '太', '多', '了', '，', '我们', '八', '个', '人', '吃', '不', '了_liao', '。'], 'There was too much food at this meal for the eight of us to finish.', 'Masakannya terlalu banyak, kami berdelapan tidak sanggup menghabiskannya.') },
    { sentence: say(['刘', '老师', '说', '，', '不', '能', '浪费', '，', '要', '节约', '。'], 'Teacher Liu said we mustn\'t waste food; we should be thrifty.', 'Guru Liu bilang tidak boleh membuang makanan, harus hemat.') },
    { sentence: say(['所以', '我们', '用', '盒子', '把', '没有', '吃', '完', '的', '菜', '带', '回', '了', '家', '。'], 'So we took the leftovers home in boxes.', 'Jadi kami membawa pulang sisa makanan dengan kotak.') },
  ],
};

/** HSK4_U7_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U7_TALK: Passage = {
  title: { en: 'Who\'s paying?', id: 'Siapa yang bayar?' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '今天', '的', '晚餐', '我', '来', '安排', '吧', '。'], 'Rina, let me take care of dinner today.', 'Rina, makan malam hari ini biar aku yang atur.') },
    { speaker: Character.Rina, sentence: say(['好', '啊', '，', '吃', '什么', '都', '可以', '，', '你', '随便', '点', '吧', '。'], 'Sure. Anything is fine; order whatever you like.', 'Boleh, makan apa saja boleh, pesan saja sesukamu.') },
    { speaker: Character.Li, sentence: say(['这', '家', '餐厅', '的', '厨师', '很', '有名', '，', '我们', '点', '两', '份', '烤', '羊肉', '吧', '。'], 'This restaurant\'s chef is famous. Let\'s order two portions of roast lamb.', 'Koki restoran ini terkenal. Kita pesan dua porsi sate kambing panggang, ya.') },
    { speaker: Character.Rina, sentence: say(['两', '份', '太', '多', '了', '，', '我们', '吃', '不', '了_liao', '。'], 'Two portions is too much; we can\'t finish it.', 'Dua porsi terlalu banyak, kita tidak bisa menghabiskannya.') },
    { speaker: Character.Li, sentence: say(['那', '就', '点', '一', '份', '，', '再', '要', '一', '个', '汤', '。'], 'Then let\'s order one, and a soup as well.', 'Kalau begitu pesan satu porsi, tambah satu sup.') },
    { speaker: Character.Rina, sentence: say(['今天', '我', '请', '你', '吧', '，', '上', '次', '是', '你', '付', '的', '钱', '。'], 'Let me treat you today. You paid last time.', 'Hari ini aku traktir, terakhir kali kamu yang bayar.') },
    { speaker: Character.Li, sentence: say(['别', '客气', '，', '你', '吃', '你', '的', '吧', '，', '我', '已经', '付', '了', '。'], 'Don\'t be polite. Just eat; I\'ve already paid.', 'Jangan sungkan, makan saja, aku sudah bayar.') },
  ],
};

/**
 * HSK4_UNIT7 teaches eating out together: inviting, planning, ordering,
 * toasting and taking leftovers home.
 * Story: Rina's class in Beijing holds a dinner. They pick a restaurant, order
 * a whole table of dishes, raise a toast, box up what they cannot finish so
 * nothing is wasted, and take turns treating each other.
 * Grammar: 四级 248, 268, 290, 296. Syllabus tasks: ordering and paying,
 * describing a dinner. All text is original.
 */
export const HSK4_UNIT7: Unit = {
  id: 'hsk4-u7',
  level: 4,
  title: { en: 'Eating together', id: 'Makan bersama' },
  scene: {
    en: 'Plan a class dinner, order for the table, raise a toast, and waste nothing',
    id: 'Merencanakan makan bersama kelas, memesan untuk semeja, bersulang, dan tidak membuang makanan',
  },
  goal: {
    en: 'I can invite people to a meal, order for the table and make a toast.',
    id: 'Saya bisa mengundang orang makan, memesan untuk satu meja, dan bersulang.',
  },
  emblem: '聚餐',
  lessons: [
    {
      id: 'hsk4-u7-l1',
      title: { en: 'An invitation to dinner', id: 'Undangan makan malam' },
      teaches: ['聚餐', '聚会', '聚', '邀请', '约'],
      exercises: [
        {
          kind: K.NewWord,
          word: '聚餐',
          example: say(['周末', '我们', '班', '聚餐', '。'], 'Our class is having a dinner together at the weekend.', 'Akhir pekan kelas kami makan bersama.'),
        },
        {
          kind: K.NewWord,
          word: '聚会',
          example: say(['新年', '聚会', '很', '有意思', '。'], 'The New Year party was great fun.', 'Pesta Tahun Baru sangat seru.'),
        },
        { kind: K.ChooseMeaning, word: '聚餐', options: ['聚餐', '聚会', '邀请'] },
        {
          kind: K.NewWord,
          word: '聚',
          example: say(['大家', '很', '久', '没有', '聚', '了', '。'], "We haven't got together for a long time.", 'Sudah lama kita tidak berkumpul.'),
        },
        {
          kind: K.NewWord,
          word: '邀请',
          example: say(['李明', '邀请', '丽娜', '参加', '聚会', '。'], 'Li Ming invites Rina to the party.', 'Li Ming mengundang Rina ke pesta.'),
        },
        {
          kind: K.NewWord,
          word: '约',
          example: say(['我', '约', '了', '同学', '晚上', '见面', '。'], "I've arranged to meet a classmate this evening.", 'Saya sudah janji bertemu teman sekelas malam ini.'),
        },
        { kind: K.Listen, word: '邀请', options: ['邀请', '聚会', '约'] },
        {
          kind: K.Build,
          sentence: say(['我们', '约', '了', '周末', '一起', '聚餐', '。'], "We've arranged to eat together at the weekend.", 'Kami sudah janji makan bersama akhir pekan.'),
          distractors: ['聚会', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['周末', '我们', '班', '聚餐', '，', '你', '来', '吗', '？'], "Our class is eating together at the weekend. Are you coming?", 'Akhir pekan kelas kita makan bersama, kamu ikut?'),
          options: [
            say(['谢谢', '你', '的', '邀请', '，', '我', '一定', '去', '！'], "Thanks for the invitation, I'll definitely come!", 'Terima kasih undangannya, saya pasti datang!'),
            say(['我', '在', '学校', '。'], "I'm at school.", 'Saya di sekolah.'),
            say(['聚会', '是', '昨天', '。'], 'The party was yesterday.', 'Pestanya kemarin.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '聚', options: ['聚', '约', '邀请'] },
        { kind: K.Tone, word: '聚餐', options: ['jùcān', 'jūcān', 'jùcán'] },
        { kind: K.Speak, sentence: say(['李明', '邀请', '丽娜', '参加', '聚会', '。'], 'Li Ming invites Rina to the party.', 'Li Ming mengundang Rina ke pesta.') },
        { kind: K.Write, word: '聚会', char: '聚' },
        { kind: K.Match, words: ['聚餐', '聚会', '聚', '邀请', '约'] },
      ],
    },
    {
      id: 'hsk4-u7-l2',
      title: { en: 'Where shall we eat?', id: 'Makan di mana kita?' },
      teaches: ['安排', '主意', '随便', '餐厅', '食堂'],
      exercises: [
        {
          kind: K.NewWord,
          word: '安排',
          example: say(['这', '次', '聚餐', '我', '来', '安排', '。'], "I'll organise this dinner.", 'Makan bersama kali ini saya yang atur.'),
        },
        { kind: K.NewWord, word: '主意', example: say(['这', '是', '个', '好', '主意', '！'], "That's a good idea!", 'Itu ide bagus!') },
        { kind: K.ChooseMeaning, word: '主意', options: ['主意', '安排', '餐厅'] },
        {
          kind: K.NewWord,
          word: '随便',
          example: say(['吃', '什么', '都', '行', '，', '随便', '。'], "Anything is fine, whatever you like.", 'Makan apa saja boleh, terserah.'),
        },
        {
          kind: K.NewWord,
          word: '餐厅',
          example: say(['学校', '附近', '有', '一', '家', '餐厅', '。'], 'There is a restaurant near the school.', 'Ada sebuah restoran di dekat sekolah.'),
        },
        {
          kind: K.NewWord,
          word: '食堂',
          example: say(['食堂', '的', '饭', '又', '便宜', '又', '好吃', '。'], 'The canteen food is cheap and tasty.', 'Makanan kantin murah dan enak.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 290〕你X你的吧: go ahead with your X', id: '〔四级 290〕你X你的吧: silakan lanjutkan X-mu' },
            pattern: '你 + verb + 你的 + 吧',
            rule: {
              en: 'Tell someone to carry on with what they are doing and not worry about you: 你忙你的吧 is "you get on with your work".',
              id: 'Minta seseorang melanjutkan kegiatannya tanpa memikirkanmu: 你忙你的吧 artinya "lanjutkan saja kesibukanmu".',
            },
            examples: [
              say(['你', '忙', '你', '的', '吧', '，', '我', '来', '安排', '。'], "You get on with your work; I'll organise it.", 'Lanjutkan saja kesibukanmu, biar saya yang atur.'),
              say(['你', '吃', '你', '的', '吧', '，', '不用', '等', '我', '。'], "Go ahead and eat; don't wait for me.", 'Silakan makan saja, tidak usah menunggu saya.'),
            ],
          },
        },
        { kind: K.Listen, word: '食堂', options: ['食堂', '餐厅', '随便'] },
        {
          kind: K.Build,
          sentence: say(['你', '忙', '你', '的', '吧', '，', '我', '来', '安排', '。'], "You get on with your work; I'll organise it.", 'Lanjutkan saja kesibukanmu, biar saya yang atur.'),
          distractors: ['主意', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我们', '去', '食堂', '还是', '去', '餐厅', '？'], 'Shall we go to the canteen or a restaurant?', 'Kita ke kantin atau ke restoran?'),
          options: [
            say(['去', '餐厅', '吧', '，', '大家', '可以', '一起', '聊天儿', '。'], "Let's go to a restaurant so everyone can chat.", 'Ke restoran saja, semua bisa mengobrol bersama.'),
            say(['我', '的', '主意', '在', '家', '。'], 'My idea is at home.', 'Ide saya ada di rumah.'),
            say(['食堂', '是', '学生', '。'], 'The canteen is a student.', 'Kantinnya seorang mahasiswa.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '餐厅', options: ['餐厅', '食堂', '安排'] },
        { kind: K.Tone, word: '随便', options: ['suíbiàn', 'suībiàn', 'suíbiān'] },
        { kind: K.Speak, sentence: say(['这', '是', '个', '好', '主意', '！'], "That's a good idea!", 'Itu ide bagus!') },
        { kind: K.Write, word: '安排', char: '排' },
        { kind: K.Match, words: ['安排', '主意', '随便', '餐厅', '食堂'] },
      ],
    },
    {
      id: 'hsk4-u7-l3',
      title: { en: 'Three meals a day', id: 'Tiga kali makan sehari' },
      teaches: ['早餐', '午餐', '晚餐', '顿', '厨师', '份'],
      exercises: [
        { kind: K.NewWord, word: '早餐', example: say(['我', '早上', '七', '点', '吃', '早餐', '。'], 'I have breakfast at seven in the morning.', 'Saya sarapan jam tujuh pagi.') },
        { kind: K.NewWord, word: '午餐', example: say(['我们', '在', '食堂', '吃', '午餐', '。'], 'We have lunch in the canteen.', 'Kami makan siang di kantin.') },
        { kind: K.NewWord, word: '晚餐', example: say(['今天', '的', '晚餐', '是', '烤', '鱼', '。'], "Tonight's dinner is grilled fish.", 'Makan malam hari ini ikan panggang.') },
        { kind: K.ChooseMeaning, word: '午餐', options: ['午餐', '早餐', '晚餐'] },
        { kind: K.NewWord, word: '顿', example: say(['一', '天', '吃', '三', '顿', '饭', '。'], 'Eat three meals a day.', 'Makan tiga kali sehari.') },
        {
          kind: K.NewWord,
          word: '厨师',
          example: say(['这', '家', '餐厅', '的', '厨师', '是', '北京', '人', '。'], "This restaurant's chef is from Beijing.", 'Koki restoran ini orang Beijing.'),
        },
        { kind: K.NewWord, word: '份', example: say(['我', '要', '一', '份', '饺子', '。'], "I'd like a portion of dumplings.", 'Saya mau seporsi pangsit.') },
        { kind: K.Listen, word: '厨师', options: ['厨师', '早餐', '顿'] },
        {
          kind: K.Build,
          sentence: say(['我', '要', '一', '份', '饺子', '和', '一', '碗', '汤', '。'], "I'd like a portion of dumplings and a bowl of soup.", 'Saya mau seporsi pangsit dan semangkuk sup.'),
          distractors: ['顿', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你们', '想', '吃', '什么', '？', '这', '是', '菜单', '。'], 'What would you like? Here is the menu.', 'Mau makan apa? Ini menunya.'),
          options: [
            say(['我们', '要', '两', '份', '饺子', '，', '一', '份', '烤', '鱼', '。'], "Two portions of dumplings and one grilled fish, please.", 'Kami mau dua porsi pangsit dan satu ikan panggang.'),
            say(['我', '是', '厨师', '。'], "I'm a chef.", 'Saya koki.'),
            say(['早餐', '在', '七', '点', '。'], 'Breakfast is at seven.', 'Sarapannya jam tujuh.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '一', '天', '吃', '几', '顿', '饭', '？'], 'How many meals do you eat a day?', 'Sehari kamu makan berapa kali?'),
          options: [
            say(['三', '顿', '，', '早餐', '、', '午餐', '和', '晚餐', '。'], 'Three: breakfast, lunch and dinner.', 'Tiga kali: sarapan, makan siang, dan makan malam.'),
            say(['我', '要', '一', '份', '。'], "I'd like one portion.", 'Saya mau satu porsi.'),
            say(['厨师', '很', '忙', '。'], 'The chef is very busy.', 'Kokinya sangat sibuk.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '晚餐', options: ['晚餐', '午餐', '份'] },
        { kind: K.Tone, word: '厨师', options: ['chúshī', 'chūshī', 'chúshí'] },
        { kind: K.Speak, sentence: say(['我', '要', '一', '份', '饺子', '。'], "I'd like a portion of dumplings.", 'Saya mau seporsi pangsit.') },
        { kind: K.Write, word: '早餐', char: '早' },
        { kind: K.Match, words: ['早餐', '午餐', '晚餐', '厨师', '份'] },
      ],
    },
    {
      id: 'hsk4-u7-l4',
      title: { en: 'Cheers, everyone!', id: 'Bersulang, semuanya!' },
      teaches: ['干杯', '葡萄酒', '白酒', '倒', '满', '热闹'],
      exercises: [
        { kind: K.NewWord, word: '干杯', example: say(['来', '，', '大家', '干杯', '！'], 'Come on, cheers, everyone!', 'Ayo, semuanya bersulang!') },
        { kind: K.NewWord, word: '葡萄酒', example: say(['我', '只_zhi', '喝', '一点儿', '葡萄酒', '。'], "I'll only have a little wine.", 'Saya hanya minum sedikit anggur.') },
        { kind: K.NewWord, word: '白酒', example: say(['白酒', '很', '辣', '，', '我', '不', '喝', '。'], "Baijiu burns, so I don't drink it.", 'Arak putih sangat keras, saya tidak minum.') },
        { kind: K.ChooseMeaning, word: '干杯', options: ['干杯', '白酒', '热闹'] },
        { kind: K.NewWord, word: '倒', example: say(['我', '给', '你', '倒', '一', '杯', '茶', '。'], "I'll pour you a cup of tea.", 'Saya tuangkan kamu secangkir teh.') },
        { kind: K.NewWord, word: '满', example: say(['杯子', '满', '了', '，', '别', '倒', '了', '。'], "The cup is full; stop pouring.", 'Gelasnya sudah penuh, jangan dituang lagi.') },
        {
          kind: K.NewWord,
          word: '热闹',
          example: say(['今天', '晚上', '的', '聚餐', '很', '热闹', '。'], "Tonight's dinner is very lively.", 'Makan bersama malam ini sangat meriah.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 248〕一桌子、一屋子: a whole table of …', id: '〔四级 248〕一桌子、一屋子: satu meja penuh …' },
            pattern: '一 + 桌子 / 屋子 / 脸 + (的) + noun',
            rule: {
              en: 'A noun such as 桌子 or 屋子 can work as a measure word meaning "a whole … full": 一桌子菜 is "a whole table of dishes".',
              id: 'Kata benda seperti 桌子 atau 屋子 bisa dipakai sebagai kata satuan yang berarti "satu … penuh": 一桌子菜 artinya "satu meja penuh masakan".',
            },
            examples: [
              say(['我们', '点', '了', '一', '桌子', '菜', '。'], 'We ordered a whole table of dishes.', 'Kami memesan satu meja penuh masakan.'),
              say(['一', '屋子', '的', '人', '都', '很', '开心', '。'], 'The whole roomful of people was happy.', 'Seisi ruangan senang semua.'),
            ],
          },
        },
        { kind: K.Listen, word: '热闹', options: ['热闹', '白酒', '干杯'] },
        {
          kind: K.Build,
          sentence: say(['我们', '点', '了', '一', '桌子', '菜', '。'], 'We ordered a whole table of dishes.', 'Kami memesan satu meja penuh masakan.'),
          distractors: ['满', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喝', '白酒', '吗', '？'], 'Do you drink baijiu?', 'Kamu minum arak putih?'),
          options: [
            say(['我', '不', '喝', '酒', '，', '给', '我', '倒', '一点儿', '果汁', '吧', '。'], "I don't drink alcohol; pour me a little juice, please.", 'Saya tidak minum alkohol, tuangkan saya sedikit jus saja.'),
            say(['杯子', '在', '桌子', '上', '。'], 'The glass is on the table.', 'Gelasnya di atas meja.'),
            say(['餐厅', '很', '热闹', '。'], 'The restaurant is lively.', 'Restorannya meriah.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '葡萄酒', options: ['葡萄酒', '白酒', '干杯'] },
        { kind: K.Tone, word: '满', options: ['mǎn', 'mán', 'màn'] },
        { kind: K.Speak, sentence: say(['来', '，', '大家', '干杯', '！'], 'Come on, cheers, everyone!', 'Ayo, semuanya bersulang!') },
        { kind: K.Write, word: '倒', char: '倒' },
        { kind: K.Match, words: ['干杯', '葡萄酒', '白酒', '倒', '热闹'] },
      ],
    },
    {
      id: 'hsk4-u7-l5',
      title: { en: 'Too much to finish', id: 'Terlalu banyak untuk dihabiskan' },
      teaches: ['盒子', '盒', '了_liao', '袋子', '塑料', '刀'],
      exercises: [
        { kind: K.NewWord, word: '盒子', example: say(['这', '个', '盒子', '里', '是', '什么', '？'], "What's in this box?", 'Apa isi kotak ini?') },
        { kind: K.NewWord, word: '盒', example: say(['我', '买', '了', '一', '盒', '巧克力', '。'], 'I bought a box of chocolates.', 'Saya membeli sekotak cokelat.') },
        { kind: K.ChooseMeaning, word: '盒子', options: ['盒子', '袋子', '刀'] },
        { kind: K.NewWord, word: '了_liao', example: say(['一', '盒', '巧克力', '，', '我', '一', '个', '人', '吃', '不', '了_liao', '。'], "I can't finish a whole box of chocolates by myself.", 'Sekotak cokelat, aku tidak sanggup menghabiskannya sendirian.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 296〕吃得了 / 吃不了: can / cannot finish', id: '〔四级 296〕吃得了 / 吃不了: sanggup / tidak sanggup menghabiskan' },
            pattern: 'verb + 得 / 不 + 了 (liǎo)',
            rule: {
              en: 'After a verb, 得了 means you can manage it and 不了 means you cannot: 吃不了 is "can\'t eat it all". Here 了 is read liǎo.',
              id: 'Setelah kata kerja, 得了 berarti sanggup dan 不了 berarti tidak sanggup: 吃不了 artinya "tidak sanggup menghabiskan". Di sini 了 dibaca liǎo.',
            },
            examples: [
              say(['菜', '太', '多', '了', '，', '我们', '吃', '不', '了_liao', '。'], "There's too much food; we can't finish it.", 'Makanannya terlalu banyak, kami tidak sanggup menghabiskan.'),
              say(['这么', '多', '菜', '，', '两', '个', '人', '吃', '得', '了_liao', '吗', '？'], 'So many dishes; can two people finish them?', 'Masakan sebanyak ini, dua orang sanggup menghabiskan?'),
            ],
          },
        },
        { kind: K.NewWord, word: '袋子', example: say(['请', '给', '我', '一', '个', '袋子', '。'], 'Please give me a bag.', 'Tolong beri saya sebuah kantong.') },
        { kind: K.NewWord, word: '塑料', example: say(['我们', '要', '少', '用', '塑料', '袋子', '。'], 'We should use fewer plastic bags.', 'Kita harus mengurangi kantong plastik.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 268〕一大盒、一小碗: number + adjective + measure', id: '〔四级 268〕一大盒、一小碗: angka + sifat + kata satuan' },
            pattern: 'number + 大 / 小 + measure word + noun',
            rule: {
              en: 'Put 大 or 小 between the number and the measure word to say how big the amount is: 一大盒饼干 is "a big box of biscuits".',
              id: 'Taruh 大 atau 小 di antara angka dan kata satuan untuk menyebut besar jumlahnya: 一大盒饼干 artinya "sekotak besar biskuit".',
            },
            examples: [
              say(['我', '买', '了', '一', '大', '盒', '饼干', '。'], 'I bought a big box of biscuits.', 'Saya membeli sekotak besar biskuit.'),
              say(['给', '我', '一', '小', '碗', '米饭', '。'], 'Give me a small bowl of rice.', 'Beri saya semangkuk kecil nasi.'),
            ],
          },
        },
        { kind: K.NewWord, word: '刀', example: say(['用', '刀', '要', '小心', '。'], 'Be careful with knives.', 'Hati-hati memakai pisau.') },
        { kind: K.Listen, word: '袋子', options: ['袋子', '盒子', '塑料'] },
        {
          kind: K.Build,
          sentence: say(['菜', '太', '多', '了', '，', '我们', '吃', '不', '了_liao', '。'], "There's too much food; we can't finish it.", 'Makanannya terlalu banyak, kami tidak sanggup menghabiskan.'),
          distractors: ['盒', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这么', '多', '菜', '，', '我们', '吃', '得', '了_liao', '吗', '？'], 'So many dishes. Can we finish them?', 'Masakan sebanyak ini, kita sanggup menghabiskan?'),
          options: [
            say(['吃', '不', '了_liao', '，', '我们', '用', '盒子', '带', '走', '吧', '。'], "We can't. Let's take the rest away in boxes.", 'Tidak sanggup, kita bawa pulang pakai kotak saja.'),
            say(['刀', '在', '这儿', '。'], 'The knife is here.', 'Pisaunya di sini.'),
            say(['我', '有', '一', '个', '袋子', '。'], 'I have a bag.', 'Saya punya sebuah kantong.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '塑料', options: ['塑料', '盒子', '袋子'] },
        { kind: K.Tone, word: '刀', options: ['dāo', 'dáo', 'dào'] },
        { kind: K.Speak, sentence: say(['给', '我', '一', '小', '碗', '米饭', '。'], 'Give me a small bowl of rice.', 'Beri saya semangkuk kecil nasi.') },
        { kind: K.Write, word: '盒子', char: '盒' },
        { kind: K.Match, words: ['盒子', '盒', '袋子', '塑料', '刀'] },
      ],
    },
    {
      id: 'hsk4-u7-l6',
      title: { en: 'No waste, no fuss', id: 'Tidak boros, tidak sungkan' },
      teaches: ['浪费', '节约', '客气', '桶'],
      exercises: [
        {
          kind: K.NewWord,
          word: '浪费',
          example: say(['吃', '不', '了_liao', '的', '菜', '带', '走', '，', '不', '浪费', '。'], "Take away what you can't finish; don't waste it.", 'Makanan yang tidak habis dibawa pulang, jangan dibuang.'),
        },
        { kind: K.NewWord, word: '节约', example: say(['我们', '要', '节约', '用', '水', '。'], 'We should save water.', 'Kita harus menghemat air.') },
        { kind: K.ChooseMeaning, word: '浪费', options: ['浪费', '节约', '客气'] },
        { kind: K.NewWord, word: '客气', example: say(['别', '客气', '，', '多', '吃', '一点儿', '！'], "Don't be shy, have some more!", 'Jangan sungkan, makan lebih banyak!') },
        { kind: K.NewWord, word: '桶', example: say(['我', '买', '了', '一', '桶', '水', '。'], 'I bought a bucket of water.', 'Saya membeli seember air.') },
        { kind: K.Listen, word: '节约', options: ['节约', '浪费', '桶'] },
        {
          kind: K.Build,
          sentence: say(['我们', '要', '节约', '，', '不', '要', '浪费', '。'], 'We should save and not waste.', 'Kita harus berhemat, jangan boros.'),
          distractors: ['客气', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '次', '我', '请客', '，', '你', '别', '客气', '！'], "This time it's my treat, don't stand on ceremony!", 'Kali ini saya traktir, jangan sungkan!'),
          options: [
            say(['谢谢', '！', '下', '次', '我', '请', '你', '。'], "Thanks! Next time I'll treat you.", 'Terima kasih! Lain kali saya yang traktir.'),
            say(['我', '买', '了', '一', '桶', '水', '。'], 'I bought a bucket of water.', 'Saya membeli seember air.'),
            say(['我', '很', '浪费', '。'], "I'm very wasteful.", 'Saya sangat boros.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '客气', options: ['客气', '节约', '浪费'] },
        { kind: K.Tone, word: '浪费', options: ['làngfèi', 'lángfèi', 'làngfēi'] },
        { kind: K.Speak, sentence: say(['别', '客气', '，', '多', '吃', '一点儿', '！'], "Don't be shy, have some more!", 'Jangan sungkan, makan lebih banyak!') },
        { kind: K.Write, word: '节约', char: '约' },
        { kind: K.Match, words: ['浪费', '节约', '客气', '桶', '刀'] },
      ],
    },
    {
      id: 'hsk4-u7-text',
      title: { en: 'Reading & writing: the class dinner', id: 'Membaca & menulis: makan malam kelas' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U7_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U7_TEXT,
          question: {
            prompt: say(['最后', '大家', '去', '哪儿', '聚餐', '了', '？'], 'Where did everyone eat in the end?', 'Akhirnya semua makan di mana?'),
            options: [
              say(['学校', '食堂'], 'The school canteen', 'Kantin sekolah'),
              say(['一', '家', '北京', '菜', '餐厅'], 'A Beijing restaurant', 'Restoran masakan Beijing'),
              say(['刘', '老师', '家'], 'Teacher Liu\'s home', 'Rumah Guru Liu'),
              say(['李明', '家'], 'Li Ming\'s home', 'Rumah Li Ming'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U7_TEXT,
          question: {
            prompt: say(['丽娜', '那', '天', '晚上', '喝', '了', '什么', '？'], 'What did Rina drink that evening?', 'Apa yang diminum Rina malam itu?'),
            options: [
              say(['葡萄酒'], 'Wine', 'Anggur'),
              say(['白酒'], 'Baijiu', 'Baijiu'),
              say(['果汁'], 'Juice', 'Jus'),
              say(['茶'], 'Tea', 'Teh'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U7_TEXT,
          question: {
            prompt: say(['没有', '吃', '完', '的', '菜', '，', '大家', '是', '怎么', '做', '的', '？'], 'What did everyone do with the leftovers?', 'Apa yang dilakukan semua dengan sisa makanan?'),
            options: [
              say(['给', '了', '餐厅'], 'Gave them to the restaurant', 'Memberikannya ke restoran'),
              say(['给', '了', '李明'], 'Gave them to Li Ming', 'Memberikannya ke Li Ming'),
              say(['给', '了', '刘', '老师'], 'Gave them to Teacher Liu', 'Memberikannya ke Guru Liu'),
              say(['用', '盒子', '带', '回', '家', '了'], 'Took them home in boxes', 'Membawanya pulang dengan kotak'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U7_TALK,
          question: {
            prompt: say(['丽娜', '为什么', '觉得', '两', '份', '烤', '羊肉', '太', '多', '？'], 'Why does Rina think two portions of lamb is too much?', 'Mengapa Rina merasa dua porsi kambing terlalu banyak?'),
            options: [
              say(['他们', '吃', '不', '了_liao'], 'They can\'t finish it', 'Mereka tidak bisa menghabiskannya'),
              say(['太', '贵', '了'], 'It\'s too expensive', 'Terlalu mahal'),
              say(['她', '不', '喜欢', '烤', '羊肉'], 'She doesn\'t like roast lamb', 'Dia tidak suka sate kambing panggang'),
              say(['她', '已经', '吃', '饭', '了'], 'She has already eaten', 'Dia sudah makan'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U7_TALK,
          question: {
            prompt: say(['今天', '的', '饭', '钱', '是', '谁', '付', '的', '？'], 'Who paid for the meal today?', 'Siapa yang membayar makanan hari ini?'),
            options: [
              say(['丽娜'], 'Rina', 'Rina'),
              say(['李明'], 'Li Ming', 'Li Ming'),
              say(['他们', '一', '人', '一半'], 'They split it', 'Dibagi dua'),
              say(['刘', '老师'], 'Teacher Liu', 'Guru Liu'),
            ],
            answer: 1,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Order,
          items: [
            say(['李明', '邀请', '班', '上', '的', '同学', '周末', '聚餐', '。'], 'Li Ming invited the whole class to a weekend dinner.', 'Li Ming mengundang teman sekelas makan bersama akhir pekan.'),
            say(['刘', '老师', '出', '了', '一', '个', '好', '主意', '。'], 'Teacher Liu had a good idea.', 'Guru Liu punya ide bagus.'),
            say(['大家', '在', '餐厅', '里', '一起', '干杯', '。'], 'Everyone raised their glasses in the restaurant.', 'Semua bersulang di restoran.'),
            say(['菜', '太', '多', '了', '，', '大家', '吃', '不', '了_liao', '。'], 'There was too much food to finish.', 'Masakannya terlalu banyak, tidak habis.'),
            say(['他们', '把', '没有', '吃', '完', '的', '菜', '带', '回', '了', '家', '。'], 'They took the leftovers home.', 'Mereka membawa pulang sisa makanan.'),
          ],
          hint: { en: 'Put the class dinner in order.', id: 'Urutkan cerita makan malam kelas.' },
        },
        {
          kind: K.Compose,
          word: '浪费',
          model: say(['吃', '饭', '的', '时候', '，', '我们', '不', '应该', '浪费', '。'], 'We shouldn\'t waste food when we eat.', 'Saat makan, kita tidak boleh membuang-buang makanan.'),
          minChars: 8,
        },
      ],
    },
    {
      id: 'hsk4-u7-l7',
      title: { en: 'Review: our class dinner', id: 'Ulasan: makan bersama kelas kami' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '热闹', options: ['热闹', '随便', '主意'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '昨天', '晚上', '我们', '班', '在', '学校', '附近', '的', '餐厅', '聚餐', '。',
              '我们', '点', '了', '一', '桌子', '菜', '，', '大家', '都', '吃', '得', '很', '开心', '。',
              '吃', '不', '了_liao', '的', '菜', '，', '我们', '用', '盒子', '带', '走', '了', '。',
              '吃', '不', '了_liao', '的', '菜', '，', '他们', '怎么', '做', '的', '？',
            ],
            'Last night our class had dinner at a restaurant near the school. We ordered a whole table of dishes and everyone enjoyed themselves. We took what we couldn\'t finish away in boxes. What did they do with the food they couldn\'t finish?',
            'Tadi malam kelas kami makan bersama di restoran dekat sekolah. Kami memesan satu meja penuh masakan dan semua senang. Makanan yang tidak habis kami bawa pulang pakai kotak. Apa yang mereka lakukan dengan makanan yang tidak habis?',
          ),
          options: [
            say(['用', '盒子', '带', '走', '了', '。'], 'They took it away in boxes.', 'Dibawa pulang pakai kotak.'),
            say(['给', '了', '厨师', '。'], 'They gave it to the chef.', 'Diberikan kepada koki.'),
            say(['都', '吃', '完', '了', '。'], 'They ate it all.', 'Dihabiskan semua.'),
          ],
          answer: 0,
        },
        { kind: K.Listen, word: '晚餐', options: ['晚餐', '盒子', '邀请'] },
        {
          kind: K.Build,
          sentence: say(['你', '吃', '你', '的', '吧', '，', '不用', '等', '我', '。'], "Go ahead and eat; don't wait for me.", 'Silakan makan saja, tidak usah menunggu saya.'),
          distractors: ['顿', '满'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['吃', '完', '了', '，', '我们', '结账', '吧', '。'], "We've finished. Let's pay.", 'Sudah selesai, ayo kita bayar.'),
          options: [
            say(['好', '，', '这', '次', '我', '来', '付', '。'], "OK, I'll pay this time.", 'Baik, kali ini saya yang bayar.'),
            say(['我', '要', '一', '份', '饺子', '。'], "I'd like a portion of dumplings.", 'Saya mau seporsi pangsit.'),
            say(['大家', '干杯', '！'], 'Cheers, everyone!', 'Semuanya bersulang!'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '聚会', options: ['聚会', '聚餐', '餐厅'] },
        { kind: K.Speak, sentence: say(['我们', '点', '了', '一', '桌子', '菜', '。'], 'We ordered a whole table of dishes.', 'Kami memesan satu meja penuh masakan.') },
        { kind: K.Write, word: '餐厅', char: '厅' },
        { kind: K.Match, words: ['聚餐', '安排', '顿', '干杯', '浪费'] },
      ],
    },
  ],
};
