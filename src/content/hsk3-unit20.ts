import { HSK3_U20_TEXT } from './hsk3-text/u20';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT20 teaches news and modern life in China with 2025 level-1 and
 * level-2 words, the level-3 words planned for HSK 3 units 1–19 and this unit's
 * own. Grammar: 〔三级 172〕关于, 〔三级 190〕一般来说, 〔三级 176〕根据,
 * 〔三级 194〕对……来说. Story: Rina reads the news, pays by phone and card,
 * takes the high-speed train and sees how fast Beijing has changed. All text is original.
 */
export const HSK3_UNIT20: Unit = {
  id: 'hsk3-u20',
  level: 3,
  title: { en: 'News & modern life', id: 'Berita & kehidupan modern' },
  scene: {
    en: 'Rina follows the news, pays by phone and card, and rides the high-speed train',
    id: 'Rina mengikuti berita, membayar dengan ponsel dan kartu, dan naik kereta cepat',
  },
  goal: {
    en: 'I can talk about the news, paying by phone or card and travelling by high-speed train.',
    id: 'Saya bisa membicarakan berita, membayar dengan ponsel atau kartu, dan naik kereta cepat.',
  },
  emblem: '新闻',
  lessons: [
    {
      id: 'hsk3-u20-l1',
      title: { en: 'In the news', id: 'Di berita' },
      teaches: ['新闻', '报纸', '网站', '电子书', '关注'],
      exercises: [
        {
          kind: K.NewWord,
          word: '新闻',
          example: say(['我', '每', '天', '早上', '看', '新闻', '。'], 'I read the news every morning.', 'Saya membaca berita setiap pagi.'),
        },
        { kind: K.Listen, word: '新闻', options: ['新闻', '问题', '新'] },
        {
          kind: K.NewWord,
          word: '报纸',
          example: say(['爷爷', '喜欢', '看', '报纸', '。'], 'Grandpa likes reading the newspaper.', 'Kakek suka membaca koran.'),
        },
        {
          kind: K.NewWord,
          word: '网站',
          example: say(
            ['这个', '网站', '有', '很', '多', '中文', '新闻', '。'],
            'This website has lots of news in Chinese.',
            'Situs ini punya banyak berita berbahasa Mandarin.',
          ),
        },
        { kind: K.ChooseMeaning, word: '报纸', options: ['报纸', '电子书', '网站'] },
        {
          kind: K.NewWord,
          word: '电子书',
          example: say(['我', '在', '手机', '上', '看', '电子书', '。'], 'I read e-books on my phone.', 'Saya membaca buku elektronik di ponsel.'),
        },
        {
          kind: K.NewWord,
          word: '关注',
          example: say(['丽娜', '很', '关注', '北京', '的', '新闻', '。'], 'Rina follows the Beijing news closely.', 'Rina sangat mengikuti berita Beijing.'),
        },
        {
          kind: K.Build,
          sentence: say(['我', '每', '天', '早上', '看', '新闻', '。'], 'I read the news every morning.', 'Saya membaca berita setiap pagi.'),
          distractors: ['吗', '过'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '在', '哪儿', '看', '新闻', '？'], 'Where do you read the news?', 'Kamu membaca berita di mana?'),
          options: [
            say(['我', '在', '网站', '上', '看', '新闻', '。'], 'I read the news on websites.', 'Saya membaca berita di situs web.'),
            say(['爷爷', '喜欢', '看', '报纸', '。'], 'Grandpa likes reading the newspaper.', 'Kakek suka membaca koran.'),
            say(['我', '会', '用', '筷子', '。'], 'I can use chopsticks.', 'Saya bisa pakai sumpit.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '报纸', options: ['bàozhǐ', 'bāozhǐ', 'bàozhí'] },
        { kind: K.Speak, sentence: say(['丽娜', '很', '关注', '北京', '的', '新闻', '。'], 'Rina follows the Beijing news closely.', 'Rina sangat mengikuti berita Beijing.') },
        { kind: K.Write, word: '报纸', char: '报' },
        { kind: K.Match, words: ['新闻', '报纸', '网站', '电子书', '关注'] },
      ],
    },
    {
      id: 'hsk3-u20-l2',
      title: { en: 'A story about Beijing', id: 'Cerita tentang Beijing' },
      teaches: ['关于', '有关', '主要', '受到', '影响'],
      exercises: [
        {
          kind: K.NewWord,
          word: '关于',
          example: say(['这', '是', '一', '条', '关于', '北京', '的', '新闻', '。'], 'This is a news story about Beijing.', 'Ini berita tentang Beijing.'),
        },
        {
          kind: K.NewWord,
          word: '有关',
          example: say(['我', '想', '看', '和', '中国', '历史', '有关', '的', '书', '。'], 'I want to read books to do with Chinese history.', 'Saya ingin membaca buku yang berkaitan dengan sejarah Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '主要',
          example: say(['我', '主要', '在', '网上', '看', '新闻', '。'], 'I mainly read the news online.', 'Saya terutama membaca berita di internet.'),
        },
        { kind: K.Listen, word: '主要', options: ['主要', '只要', '重要'] },
        {
          kind: K.NewWord,
          word: '受到',
          example: say(['丽娜', '在', '北京', '受到', '了', '很', '多', '帮助', '。'], 'Rina has been given lots of help in Beijing.', 'Rina mendapat banyak bantuan di Beijing.'),
        },
        {
          kind: K.NewWord,
          word: '影响',
          example: say(['手机', '影响', '了', '我们', '的', '生活', '。'], 'Phones have changed the way we live.', 'Ponsel memengaruhi kehidupan kita.'),
        },
        { kind: K.ChooseMeaning, word: '影响', options: ['影响', '关注', '受到'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 172〕 关于 + topic', id: '〔三级 172〕 关于 + topik' },
            pattern: '关于 + topic + 的 + noun；关于 + topic，……',
            rule: {
              en: '关于 means "about" a topic. Put 关于 and the topic before 的 and a noun: 关于北京的新闻 "news about Beijing". It can also open a sentence to name the topic first: 关于北京的历史，……',
              id: '关于 berarti "tentang" suatu topik. Letakkan 关于 dan topiknya sebelum 的 dan kata benda: 关于北京的新闻 "berita tentang Beijing". Bisa juga di awal kalimat untuk menyebut topiknya dulu: 关于北京的历史，……',
            },
            examples: [
              say(['我', '看', '了', '一', '本', '关于', '中国', '文化', '的', '书', '。'], 'I read a book about Chinese culture.', 'Saya membaca sebuah buku tentang budaya Tiongkok.'),
              say(['关于', '北京', '的', '历史', '，', '我', '知道', '得', '不', '多', '。'], "I don't know much about the history of Beijing.", 'Tentang sejarah Beijing, saya tidak tahu banyak.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '看', '了', '一', '本', '关于', '中国', '文化', '的', '书', '。'], 'I read a book about Chinese culture.', 'Saya membaca sebuah buku tentang budaya Tiongkok.'),
          distractors: ['有关', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '主要', '在', '哪儿', '看', '新闻', '？'], 'Where do you mainly read the news?', 'Kamu terutama membaca berita di mana?'),
          options: [
            say(['手机', '影响', '了', '我们', '的', '生活', '。'], 'Phones have changed the way we live.', 'Ponsel memengaruhi kehidupan kita.'),
            say(['我', '主要', '在', '网上', '看', '新闻', '。'], 'I mainly read the news online.', 'Saya terutama membaca berita di internet.'),
            say(['丽娜', '在', '北京', '受到', '了', '很', '多', '帮助', '。'], 'Rina has been given lots of help in Beijing.', 'Rina mendapat banyak bantuan di Beijing.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '影响', options: ['yǐngxiǎng', 'yíngxiǎng', 'yǐngxiàng'] },
        { kind: K.Speak, sentence: say(['手机', '影响', '了', '我们', '的', '生活', '。'], 'Phones have changed the way we live.', 'Ponsel memengaruhi kehidupan kita.') },
        { kind: K.Write, word: '关于', char: '关' },
        { kind: K.Match, words: ['关于', '有关', '主要', '受到', '影响'] },
      ],
    },
    {
      id: 'hsk3-u20-l3',
      title: { en: 'Paying by card', id: 'Bayar pakai kartu' },
      teaches: ['银行', '银行卡', '信用卡', '卡', '一般', '来说'],
      exercises: [
        {
          kind: K.NewWord,
          word: '银行',
          example: say(['银行', '在', '学校', '旁边', '。'], 'The bank is next to the school.', 'Bank ada di sebelah sekolah.'),
        },
        { kind: K.Listen, word: '银行', options: ['银行', '一般', '新闻'] },
        {
          kind: K.NewWord,
          word: '银行卡',
          example: say(['我', '有', '一', '张', '银行卡', '。'], 'I have a bank card.', 'Saya punya satu kartu bank.'),
        },
        {
          kind: K.NewWord,
          word: '信用卡',
          example: say(['你', '可以', '用', '信用卡', '。'], 'You can use a credit card.', 'Kamu bisa pakai kartu kredit.'),
        },
        { kind: K.ChooseMeaning, word: '信用卡', options: ['信用卡', '银行卡', '电子书'] },
        {
          kind: K.NewWord,
          word: '卡',
          example: say(['我', '的', '卡', '呢', '？'], "Where's my card?", 'Kartu saya mana?'),
        },
        {
          kind: K.NewWord,
          word: '一般',
          example: say(['我', '一般', '晚上', '看', '新闻', '。'], 'I usually read the news in the evening.', 'Saya biasanya membaca berita malam hari.'),
        },
        {
          kind: K.NewWord,
          word: '来说',
          example: say(['一般', '来说', '，', '北京', '人', '用', '手机', '买', '东西', '。'], 'Generally speaking, people in Beijing shop with their phones.', 'Pada umumnya, orang Beijing berbelanja dengan ponsel.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 190〕 一般来说', id: '〔三级 190〕 一般来说' },
            pattern: '一般来说，……',
            rule: {
              en: '一般来说 "generally speaking" opens a sentence that says what is usually true. Put it first and add a comma: 一般来说，在中国用手机比用卡方便。 On its own, 一般 before a verb means "usually": 我一般晚上看新闻。',
              id: '一般来说 "pada umumnya" membuka kalimat yang menyatakan hal yang biasanya benar. Letakkan di depan dan beri koma: 一般来说，在中国用手机比用卡方便。 Sendirian, 一般 sebelum kata kerja berarti "biasanya": 我一般晚上看新闻。',
            },
            examples: [
              say(['一般', '来说', '，', '在', '中国', '用', '手机', '比', '用', '卡', '方便', '。'], 'Generally speaking, in China a phone is handier than a card.', 'Pada umumnya, di Tiongkok pakai ponsel lebih praktis daripada pakai kartu.'),
              say(['一般', '来说', '，', '学习', '外语', '需要', '多', '练', '。'], 'Generally speaking, learning a foreign language takes lots of practice.', 'Pada umumnya, belajar bahasa asing perlu banyak latihan.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['一般', '来说', '，', '在', '中国', '用', '手机', '比', '用', '卡', '方便', '。'], 'Generally speaking, in China a phone is handier than a card.', 'Pada umumnya, di Tiongkok pakai ponsel lebih praktis daripada pakai kartu.'),
          distractors: ['关于', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '用', '银行卡', '还是', '用', '手机', '？'], 'Do you use a bank card or your phone?', 'Kamu pakai kartu bank atau ponsel?'),
          options: [
            say(['我', '一般', '用', '手机', '。'], 'I usually use my phone.', 'Saya biasanya pakai ponsel.'),
            say(['银行', '在', '学校', '旁边', '。'], 'The bank is next to the school.', 'Bank ada di sebelah sekolah.'),
            say(['我', '的', '卡', '呢', '？'], "Where's my card?", 'Kartu saya mana?'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '银行', options: ['yínháng', 'yínhang', 'yìnháng'] },
        { kind: K.Speak, sentence: say(['我', '一般', '晚上', '看', '新闻', '。'], 'I usually read the news in the evening.', 'Saya biasanya membaca berita malam hari.') },
        { kind: K.Write, word: '卡', char: '卡' },
        { kind: K.Match, words: ['银行', '银行卡', '信用卡', '卡', '一般'] },
      ],
    },
    {
      id: 'hsk3-u20-l4',
      title: { en: 'High-speed rail', id: 'Kereta cepat' },
      teaches: ['高铁', '根据', '几乎', '国家', '世界'],
      exercises: [
        {
          kind: K.NewWord,
          word: '高铁',
          example: say(['我们', '坐', '高铁', '去', '外地', '。'], 'We take the high-speed train out of town.', 'Kami naik kereta cepat ke luar kota.'),
        },
        {
          kind: K.NewWord,
          word: '根据',
          example: say(['根据', '新闻', '，', '明天', '会', '下雨', '。'], 'According to the news, it will rain tomorrow.', 'Menurut berita, besok akan hujan.'),
        },
        {
          kind: K.NewWord,
          word: '几乎',
          example: say(['我', '几乎', '每', '天', '都', '坐', '地铁', '。'], 'I take the subway almost every day.', 'Saya naik kereta bawah tanah hampir setiap hari.'),
        },
        { kind: K.Listen, word: '几乎', options: ['几乎', '几', '机场'] },
        {
          kind: K.NewWord,
          word: '国家',
          example: say(['中国', '是', '一', '个', '很', '大', '的', '国家', '。'], 'China is a very big country.', 'Tiongkok adalah negara yang sangat besar.'),
        },
        {
          kind: K.NewWord,
          word: '世界',
          example: say(['中国', '的', '高铁', '在', '世界', '上', '很', '有名', '。'], "China's high-speed trains are famous around the world.", 'Kereta cepat Tiongkok terkenal di dunia.'),
        },
        { kind: K.ChooseMeaning, word: '国家', options: ['国家', '世界', '城市'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 176〕 根据 + source', id: '〔三级 176〕 根据 + sumber' },
            pattern: '根据 + source，……',
            rule: {
              en: '根据 "according to" names where your information or reason comes from. Put 根据 and the source first, then a comma: 根据新闻，…… "according to the news, …".',
              id: '根据 "menurut; berdasarkan" menyebut dari mana informasi atau alasanmu berasal. Letakkan 根据 dan sumbernya di depan, lalu koma: 根据新闻，…… "menurut berita, …".',
            },
            examples: [
              say(['根据', '新闻', '，', '明天', '会', '下雨', '。'], 'According to the news, it will rain tomorrow.', 'Menurut berita, besok akan hujan.'),
              say(['根据', '地图', '，', '银行', '在', '前面', '。'], 'According to the map, the bank is up ahead.', 'Menurut peta, bank ada di depan.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我们', '坐', '高铁', '去', '外地', '。'], 'We take the high-speed train out of town.', 'Kami naik kereta cepat ke luar kota.'),
          distractors: ['吗', '了'],
        },
        {
          kind: K.Build,
          sentence: say(['根据', '地图', '，', '银行', '在', '前面', '。'], 'According to the map, the bank is up ahead.', 'Menurut peta, bank ada di depan.'),
          distractors: ['关于', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['明天', '天气', '怎么样', '？'], "What's the weather like tomorrow?", 'Bagaimana cuaca besok?'),
          options: [
            say(['我们', '坐', '高铁', '去', '外地', '。'], 'We take the high-speed train out of town.', 'Kami naik kereta cepat ke luar kota.'),
            say(['中国', '是', '一', '个', '很', '大', '的', '国家', '。'], 'China is a very big country.', 'Tiongkok adalah negara yang sangat besar.'),
            say(['根据', '新闻', '，', '明天', '会', '下雨', '。'], 'According to the news, it will rain tomorrow.', 'Menurut berita, besok akan hujan.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '世界', options: ['shìjiè', 'shíjiè', 'shìjié'] },
        { kind: K.Speak, sentence: say(['中国', '的', '高铁', '在', '世界', '上', '很', '有名', '。'], "China's high-speed trains are famous around the world.", 'Kereta cepat Tiongkok terkenal di dunia.') },
        { kind: K.Write, word: '世界', char: '世' },
        { kind: K.Match, words: ['高铁', '根据', '几乎', '国家', '世界'] },
      ],
    },
    {
      id: 'hsk3-u20-l5',
      title: { en: 'Then and now', id: 'Dulu dan sekarang' },
      teaches: ['过去_past', '变化', '发展'],
      exercises: [
        {
          kind: K.NewWord,
          word: '过去_past',
          example: say(['过去_past', '北京', '没有', '高铁', '。'], 'In the past, Beijing had no high-speed trains.', 'Dulu Beijing tidak punya kereta cepat.'),
        },
        {
          kind: K.NewWord,
          word: '变化',
          example: say(['北京', '的', '变化', '很', '大', '。'], 'Beijing has changed a lot.', 'Perubahan Beijing sangat besar.'),
        },
        { kind: K.Listen, word: '变化', options: ['变化', '文化', '电话'] },
        {
          kind: K.NewWord,
          word: '发展',
          example: say(['北京', '发展', '得', '很', '快', '。'], 'Beijing is developing fast.', 'Beijing berkembang dengan cepat.'),
        },
        { kind: K.ChooseMeaning, word: '发展', options: ['发展', '变化', '影响'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 194〕 对……来说', id: '〔三级 194〕 对……来说' },
            pattern: '对 + person + 来说，……',
            rule: {
              en: '对……来说 "for someone; as far as someone is concerned" says whose point of view the sentence takes. Put the person between 对 and 来说 and open the sentence with it: 对我来说，…… "for me, …".',
              id: '对……来说 "bagi seseorang" menyatakan sudut pandang siapa yang dipakai dalam kalimat. Letakkan orangnya di antara 对 dan 来说, di awal kalimat: 对我来说，…… "bagi saya, …".',
            },
            examples: [
              say(['对', '我', '来说', '，', '北京', '的', '变化', '很', '大', '。'], 'For me, Beijing has changed a lot.', 'Bagi saya, perubahan Beijing sangat besar.'),
              say(['对', '丽娜', '来说', '，', '用', '手机', '买', '东西', '很', '方便', '。'], 'For Rina, shopping by phone is very handy.', 'Bagi Rina, berbelanja dengan ponsel sangat praktis.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['对', '我', '来说', '，', '北京', '的', '变化', '很', '大', '。'], 'For me, Beijing has changed a lot.', 'Bagi saya, perubahan Beijing sangat besar.'),
          distractors: ['关于', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '觉得', '北京', '和', '过去_past', '一样', '吗', '？'], 'Do you think Beijing is the same as it used to be?', 'Menurutmu Beijing sama seperti dulu?'),
          options: [
            say(['不', '一样', '，', '北京', '发展', '得', '很', '快', '。'], 'No, Beijing is developing fast.', 'Tidak sama, Beijing berkembang dengan cepat.'),
            say(['我', '几乎', '每', '天', '都', '坐', '地铁', '。'], 'I take the subway almost every day.', 'Saya naik kereta bawah tanah hampir setiap hari.'),
            say(['银行', '在', '学校', '旁边', '。'], 'The bank is next to the school.', 'Bank ada di sebelah sekolah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['对', '你', '来说', '，', '什么', '最', '重要', '？'], 'What matters most to you?', 'Bagi kamu, apa yang paling penting?'),
          options: [
            say(['我', '一般', '晚上', '看', '新闻', '。'], 'I usually read the news in the evening.', 'Saya biasanya membaca berita malam hari.'),
            say(['北京', '的', '变化', '很', '大', '。'], 'Beijing has changed a lot.', 'Perubahan Beijing sangat besar.'),
            say(['对', '我', '来说', '，', '学习', '最', '重要', '。'], 'For me, studying matters most.', 'Bagi saya, belajar paling penting.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '发展', options: ['fāzhǎn', 'fázhǎn', 'fāzhàn'] },
        { kind: K.Speak, sentence: say(['北京', '发展', '得', '很', '快', '。'], 'Beijing is developing fast.', 'Beijing berkembang dengan cepat.') },
        { kind: K.Write, word: '发展', char: '发' },
        { kind: K.Match, words: ['过去_past', '变化', '发展', '来说', '世界'] },
      ],
    },
    HSK3_U20_TEXT,
    {
      id: 'hsk3-u20-review',
      title: { en: 'Review: modern life', id: 'Ulasan: kehidupan modern' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '报纸', options: ['报纸', '网站', '银行'] },
        { kind: K.Listen, word: '关注', options: ['关注', '关于', '主要'] },
        { kind: K.ChooseMeaning, word: '高铁', options: ['高铁', '地铁', '火车'] },
        {
          kind: K.Build,
          sentence: say(['根据', '新闻', '，', '北京', '发展', '得', '很', '快', '。'], 'According to the news, Beijing is developing fast.', 'Menurut berita, Beijing berkembang dengan cepat.'),
          distractors: ['关于', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['在', '中国', '，', '你', '一般', '用', '什么', '买', '东西', '？'], 'In China, what do you usually pay with?', 'Di Tiongkok, kamu biasanya berbelanja pakai apa?'),
          options: [
            say(['我', '几乎', '每', '天', '都', '坐', '地铁', '。'], 'I take the subway almost every day.', 'Saya naik kereta bawah tanah hampir setiap hari.'),
            say(['我', '一般', '用', '手机', '。'], 'I usually use my phone.', 'Saya biasanya pakai ponsel.'),
            say(['中国', '是', '一', '个', '很', '大', '的', '国家', '。'], 'China is a very big country.', 'Tiongkok adalah negara yang sangat besar.'),
          ],
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '看', '了', '什么', '新闻', '？'], 'What news did you read?', 'Kamu membaca berita apa?'),
          options: [
            say(['我', '看', '了', '一', '条', '关于', '高铁', '的', '新闻', '。'], 'I read a story about high-speed trains.', 'Saya membaca berita tentang kereta cepat.'),
            say(['我', '有', '一', '张', '银行卡', '。'], 'I have a bank card.', 'Saya punya satu kartu bank.'),
            say(['你', '可以', '用', '信用卡', '。'], 'You can use a credit card.', 'Kamu bisa pakai kartu kredit.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '新闻', options: ['xīnwén', 'xīnwèn', 'xìnwén'] },
        { kind: K.Speak, sentence: say(['对', '我', '来说', '，', '北京', '的', '变化', '很', '大', '。'], 'For me, Beijing has changed a lot.', 'Bagi saya, perubahan Beijing sangat besar.') },
        { kind: K.Write, word: '银行', char: '银' },
        { kind: K.Match, words: ['卡', '国家', '几乎', '有关', '影响'] },
      ],
    },
  ],
};
