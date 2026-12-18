import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** HSK4_U15_TEXT is the unit's reading text for the listen-read-write lesson. */
const HSK4_U15_TEXT: Passage = {
  title: { en: 'From heatwave to cool change', id: 'Dari gelombang panas ke udara sejuk' },
  lines: [
    { sentence: say(['我们', '到', '云南', '的', '前', '两', '天', '，', '天气', '非常', '热', '，', '气温', '高于', '三', '十', '五', '摄氏度', '。'], 'Our first two days in Yunnan were very hot, with temperatures above thirty-five degrees.', 'Dua hari pertama kami di Yunnan sangat panas, suhunya di atas tiga puluh lima derajat.') },
    { sentence: say(['导游', '说', '，', '这样', '的', '高温', '在', '这里', '很', '少', '有', '。'], 'The guide said heat like this is rare here.', 'Pemandu bilang suhu setinggi ini jarang terjadi di sini.') },
    { sentence: say(['第', '三', '天', '下', '了', '一', '场', '大', '雨', '，', '温度', '一下', '子', '下降', '了', '十', '摄氏度', '。'], 'On the third day it poured with rain, and the temperature dropped ten degrees all at once.', 'Hari ketiga turun hujan deras, suhu langsung turun sepuluh derajat.') },
    { sentence: say(['晚上', '风', '吹', '在', '身', '上', '，', '有点儿', '凉', '，', '我们', '都', '多', '穿', '了', '一', '件', '衣服', '。'], 'In the evening the wind felt a bit cool, so we all put on another layer.', 'Malam harinya angin terasa agak dingin, kami semua menambah pakaian.') },
    { sentence: say(['李明', '说', '，', '现在', '全球', '的', '气候', '变化', '越', '来', '越', '大', '。'], 'Li Ming said the world\'s climate is changing more and more.', 'Li Ming bilang iklim seluruh dunia makin banyak berubah.') },
    { sentence: say(['很', '多', '城市', '夏天', '越', '来', '越', '热', '，', '可是', '冬天', '不', '怎么', '冷', '了', '。'], 'Many cities are getting hotter in summer but are hardly cold in winter any more.', 'Banyak kota makin panas di musim panas, tapi musim dinginnya tidak begitu dingin lagi.') },
    { sentence: say(['空气', '污染', '也', '是', '一', '个', '大', '问题', '，', '汽车', '的', '烟', '让', '空气', '变', '得', '很', '差', '。'], 'Air pollution is a big problem too; exhaust from cars makes the air very bad.', 'Polusi udara juga masalah besar; asap mobil membuat udara sangat buruk.') },
    { sentence: say(['在', '云南', '，', '我们', '闻', '到', '的', '空气', '是', '甜', '的', '，', '跟', '城市', '里', '很', '不', '一样', '。'], 'In Yunnan the air we breathed smelled sweet, very different from the city.', 'Di Yunnan udara yang kami hirup terasa manis, sangat berbeda dengan di kota.') },
    { sentence: say(['我', '觉得', '保护', '地球', '是', '每', '个', '人', '的', '事', '。'], 'I think protecting the Earth is everyone\'s business.', 'Menurutku menjaga bumi adalah urusan setiap orang.') },
    { sentence: say(['我们', '可以', '少', '开车', '，', '多', '走路', '，', '把', '垃圾', '放', '在', '应该', '放', '的', '地方', '。'], 'We can drive less, walk more, and put rubbish where it belongs.', 'Kita bisa lebih sedikit menyetir, lebih banyak jalan kaki, dan menaruh sampah di tempatnya.') },
  ],
};

/** HSK4_U15_TALK is the unit's listening dialogue for the listen-read-write lesson. */
const HSK4_U15_TALK: Passage = {
  title: { en: 'No smoking', id: 'Dilarang merokok' },
  lines: [
    { speaker: Character.Rina, sentence: say(['李明', '，', '你', '看', '，', '那个', '人', '在', '森林', '旁边', '吸', '烟', '。'], 'Li Ming, look, that man is smoking next to the forest.', 'Li Ming, lihat, orang itu merokok di dekat hutan.') },
    { speaker: Character.Li, sentence: say(['这里', '禁止', '吸', '烟', '，', '天气', '这么', '干_gan1', '，', '很', '不', '安全', '。'], 'Smoking is banned here. It\'s so dry, it isn\'t safe.', 'Di sini dilarang merokok. Cuacanya kering begini, tidak aman.') },
    { speaker: Character.Rina, sentence: say(['我们', '去', '告诉', '他', '吧', '。'], 'Let\'s go and tell him.', 'Ayo kita beri tahu dia.') },
    { speaker: Character.Li, sentence: say(['先生', '，', '对不起', '，', '这里', '不', '能', '吸', '烟', '。'], 'Excuse me, sir, you can\'t smoke here.', 'Maaf, Pak, di sini tidak boleh merokok.') },
    { speaker: Character.Rina, sentence: say(['他', '停止', '吸', '烟', '了', '，', '还', '说', '谢谢', '我们', '。'], 'He\'s stopped smoking, and he thanked us too.', 'Dia berhenti merokok, dan berterima kasih kepada kami.') },
    { speaker: Character.Li, sentence: say(['大家', '都', '应该', '注意', '环保', '，', '注意', '安全', '。'], 'Everyone should think about the environment and stay safe.', 'Semua orang harus peduli lingkungan dan menjaga keselamatan.') },
    { speaker: Character.Rina, sentence: say(['对', '，', '保护', '森林', '也', '是', '保护', '我们', '自己', '。'], 'Right. Protecting the forest is protecting ourselves too.', 'Betul, menjaga hutan berarti menjaga diri kita sendiri.') },
  ],
};

/**
 * HSK4_UNIT15 follows the summer trip through a heatwave and a sudden cool
 * change, then turns to air pollution and looking after the planet. It uses
 * 2025 levels 1–3, the level-4 words planned for units 1–14 and this unit's
 * words. Grammar: 〔四级 302〕主语 + 把 + 宾语 + 状语 + 动词. All text is original.
 */
export const HSK4_UNIT15: Unit = {
  id: 'hsk4-u15',
  level: 4,
  title: { en: 'Weather and the environment', id: 'Cuaca dan lingkungan' },
  scene: {
    en: 'A heatwave, then a sudden cool change on the trip; the friends talk about clean air and protecting the Earth',
    id: 'Gelombang panas lalu suhu tiba-tiba turun; mereka mengobrol soal udara bersih dan menjaga bumi',
  },
  goal: {
    en: 'I can talk about the climate and temperature, and about clean air and protecting the environment.',
    id: 'Saya bisa membicarakan iklim dan suhu, serta udara bersih dan menjaga lingkungan.',
  },
  emblem: '气候',
  lessons: [
    {
      id: 'hsk4-u15-l1',
      title: { en: 'What’s the climate like?', id: 'Iklimnya seperti apa?' },
      teaches: ['气候', '摄氏度', '气温', '温度', '零下', '暖和'],
      exercises: [
        {
          kind: K.NewWord,
          word: '气候',
          example: say(
            ['这里', '的', '气候', '很', '好', '，', '不', '冷', '也', '不', '热', '。'],
            'The climate here is good: not cold and not hot.',
            'Iklim di sini bagus, tidak dingin dan tidak panas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '摄氏度',
          example: say(
            ['今天', '二', '十', '五', '摄氏度', '。'],
            'It’s 25 degrees Celsius today.',
            'Hari ini 25 derajat Celsius.',
          ),
        },
        {
          kind: K.NewWord,
          word: '气温',
          example: say(
            ['今天', '的', '气温', '比', '昨天', '高', '。'],
            'Today’s temperature is higher than yesterday’s.',
            'Suhu hari ini lebih tinggi dari kemarin.',
          ),
        },
        { kind: K.Listen, word: '气温', options: ['气温', '气候', '温度'] },
        {
          kind: K.NewWord,
          word: '温度',
          example: say(
            ['房间', '里', '的', '温度', '有点儿', '高', '。'],
            'The temperature in the room is a bit high.',
            'Suhu di dalam kamar agak tinggi.',
          ),
        },
        {
          kind: K.NewWord,
          word: '零下',
          example: say(
            ['北京', '的', '冬天', '有时', '零下', '十', '摄氏度', '。'],
            'Beijing winters sometimes drop to minus ten degrees.',
            'Musim dingin di Beijing kadang minus sepuluh derajat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '暖和',
          example: say(
            ['春天', '来', '了', '，', '天气', '暖和', '了', '。'],
            'Spring is here and the weather has turned warm.',
            'Musim semi datang, cuacanya jadi hangat.',
          ),
        },
        { kind: K.ChooseMeaning, word: '零下', options: ['零下', '暖和', '摄氏度'] },
        {
          kind: K.Build,
          sentence: say(
            ['今天', '的', '气温', '是', '二', '十', '五', '摄氏度', '。'],
            'Today’s temperature is 25 degrees Celsius.',
            'Suhu hari ini 25 derajat Celsius.',
          ),
          distractors: ['零下', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['雅加达', '的', '气候', '怎么样', '？'],
            'What’s the climate like in Jakarta?',
            'Iklim di Jakarta bagaimana?',
          ),
          options: [
            say(
              ['雅加达', '一直', '很', '热', '，', '没有', '冬天', '。'],
              'Jakarta is always hot; there is no winter.',
              'Jakarta selalu panas, tidak ada musim dingin.',
            ),
            say(['我', '坐', '飞机', '去', '雅加达', '。'], 'I fly to Jakarta.', 'Saya naik pesawat ke Jakarta.'),
            say(['北京', '有', '很', '多', '人', '。'], 'Beijing has lots of people.', 'Beijing punya banyak orang.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '暖和', options: ['nuǎnhuo', 'nuánhuo', 'nuǎnhuò'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这里', '的', '气候', '很', '好', '，', '不', '冷', '也', '不', '热', '。'],
            'The climate here is good: not cold and not hot.',
            'Iklim di sini bagus, tidak dingin dan tidak panas.',
          ),
        },
        { kind: K.Write, word: '气温', char: '温' },
        { kind: K.Match, words: ['气候', '摄氏度', '温度', '零下', '暖和'] },
      ],
    },
    {
      id: 'hsk4-u15-l2',
      title: { en: 'Hot days, cool nights', id: 'Siang panas, malam sejuk' },
      teaches: ['高温', '低温', '寒冷', '凉', '干_gan1'],
      exercises: [
        {
          kind: K.NewWord,
          word: '高温',
          example: say(
            ['这', '几', '天', '都', '是', '高温', '，', '三', '十', '八', '摄氏度', '。'],
            'It has been a heatwave these days, 38 degrees.',
            'Beberapa hari ini suhu tinggi, 38 derajat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '低温',
          example: say(
            ['夜', '里', '是', '低温', '，', '要', '多', '穿', '衣服', '。'],
            'It gets cold at night, so wear more clothes.',
            'Malam suhunya rendah, harus pakai baju lebih banyak.',
          ),
        },
        { kind: K.ChooseHanzi, word: '低温', options: ['低温', '高温', '寒冷'] },
        {
          kind: K.NewWord,
          word: '寒冷',
          example: say(
            ['北京', '的', '冬天', '很', '寒冷', '。'],
            'Winters in Beijing are very cold.',
            'Musim dingin di Beijing sangat dingin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '凉',
          example: say(['晚上', '有点儿', '凉', '。'], 'It’s a bit cool in the evening.', 'Malam agak sejuk.'),
        },
        {
          kind: K.NewWord,
          word: '干_gan1',
          example: say(
            ['北京', '的', '冬天', '很', '干', '，', '要', '多', '喝', '水', '。'],
            'Beijing winters are very dry; drink lots of water.',
            'Musim dingin di Beijing sangat kering, harus banyak minum.',
          ),
        },
        { kind: K.Listen, word: '凉', options: ['凉', '两', '零'] },
        {
          kind: K.Build,
          sentence: say(
            ['北京', '的', '冬天', '又', '寒冷', '又', '干', '。'],
            'Beijing winters are cold and dry.',
            'Musim dingin di Beijing dingin dan kering.',
          ),
          distractors: ['凉', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['晚上', '山', '上', '冷', '吗', '？'],
            'Is it cold on the mountain at night?',
            'Malam di gunung dingin tidak?',
          ),
          options: [
            say(['我', '不', '喜欢', '高温', '。'], 'I don’t like heatwaves.', 'Saya tidak suka suhu tinggi.'),
            say(
              ['有点儿', '凉', '，', '带', '件', '衣服', '吧', '。'],
              'A bit cool, bring a jacket.',
              'Agak sejuk, bawa baju ya.',
            ),
            say(['今天', '是', '星期', '五', '。'], 'Today is Friday.', 'Hari ini hari Jumat.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '寒冷', options: ['hánlěng', 'hànlěng', 'hánléng'] },
        {
          kind: K.Speak,
          sentence: say(
            ['夜', '里', '是', '低温', '，', '要', '多', '穿', '衣服', '。'],
            'It gets cold at night, so wear more clothes.',
            'Malam suhunya rendah, harus pakai baju lebih banyak.',
          ),
        },
        { kind: K.Write, word: '凉', char: '凉' },
        { kind: K.Match, words: ['高温', '低温', '寒冷', '凉', '干_gan1'] },
      ],
    },
    {
      id: 'hsk4-u15-l3',
      title: { en: 'The temperature drops', id: 'Suhu turun' },
      teaches: ['降温', '下降', '降', '低', '低于', '高于'],
      exercises: [
        {
          kind: K.NewWord,
          word: '降温',
          example: say(['明天', '要', '降温', '了', '。'], 'It will get colder tomorrow.', 'Besok suhu akan turun.'),
        },
        {
          kind: K.NewWord,
          word: '下降',
          example: say(
            ['昨天', '晚上', '气温', '下降', '了', '十', '摄氏度', '。'],
            'Last night the temperature dropped ten degrees.',
            'Tadi malam suhu turun sepuluh derajat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '降',
          example: say(
            ['晚上', '温度', '会', '降', '到', '十', '五', '摄氏度', '。'],
            'At night the temperature will fall to 15 degrees.',
            'Malam suhunya akan turun sampai 15 derajat.',
          ),
        },
        { kind: K.ChooseMeaning, word: '下降', options: ['下降', '低于', '高于'] },
        {
          kind: K.NewWord,
          word: '低',
          example: say(
            ['今天', '的', '气温', '很', '低', '。'],
            'The temperature is low today.',
            'Suhu hari ini rendah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '低于',
          example: say(
            ['今天', '的', '气温', '低于', '零', '摄氏度', '。'],
            'Today’s temperature is below zero.',
            'Suhu hari ini di bawah nol derajat.',
          ),
        },
        {
          kind: K.NewWord,
          word: '高于',
          example: say(
            ['今天', '的', '气温', '高于', '昨天', '。'],
            'Today’s temperature is higher than yesterday’s.',
            'Suhu hari ini lebih tinggi dari kemarin.',
          ),
        },
        { kind: K.Listen, word: '低', options: ['低', '第', '弟弟'] },
        {
          kind: K.Build,
          sentence: say(
            ['明天', '气温', '会', '下降', '五', '摄氏度', '。'],
            'Tomorrow the temperature will drop five degrees.',
            'Besok suhu akan turun lima derajat.',
          ),
          distractors: ['高于', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['明天', '天气', '怎么样', '？'],
            'What will the weather be like tomorrow?',
            'Cuaca besok bagaimana?',
          ),
          options: [
            say(['我', '明天', '去', '上课', '。'], 'I’m going to class tomorrow.', 'Besok saya masuk kelas.'),
            say(['我', '的', '房间', '很', '大', '。'], 'My room is big.', 'Kamar saya besar.'),
            say(
              ['明天', '要', '降温', '，', '多', '穿', '一点儿', '衣服', '。'],
              'It’s getting colder tomorrow; wear a bit more.',
              'Besok suhu turun, pakai baju lebih banyak.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '降温', options: ['jiàngwēn', 'jiāngwēn', 'jiàngwěn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['昨天', '晚上', '气温', '下降', '了', '十', '摄氏度', '。'],
            'Last night the temperature dropped ten degrees.',
            'Tadi malam suhu turun sepuluh derajat.',
          ),
        },
        { kind: K.Write, word: '低', char: '低' },
        { kind: K.Match, words: ['降温', '降', '低', '低于', '高于'] },
      ],
    },
    {
      id: 'hsk4-u15-l4',
      title: { en: 'Clean air, dirty air', id: 'Udara bersih, udara kotor' },
      teaches: ['空气', '污染', '吹', '烟', '闻', '吸'],
      exercises: [
        {
          kind: K.NewWord,
          word: '空气',
          example: say(
            ['森林', '里', '的', '空气', '很', '好', '。'],
            'The air in the forest is very fresh.',
            'Udara di hutan sangat segar.',
          ),
        },
        {
          kind: K.NewWord,
          word: '污染',
          example: say(
            ['城市', '里', '的', '空气', '污染', '很', '严重', '。'],
            'Air pollution in the city is serious.',
            'Polusi udara di kota sangat parah.',
          ),
        },
        { kind: K.ChooseHanzi, word: '污染', options: ['污染', '空气', '烟'] },
        {
          kind: K.NewWord,
          word: '吹',
          example: say(
            ['风', '吹', '进来', '了', '，', '有点儿', '冷', '。'],
            'The wind is blowing in; it’s a bit cold.',
            'Angin bertiup masuk, agak dingin.',
          ),
        },
        {
          kind: K.NewWord,
          word: '烟',
          example: say(
            ['那边', '有', '很', '多', '烟', '。'],
            'There is a lot of smoke over there.',
            'Di sana banyak asap.',
          ),
        },
        {
          kind: K.NewWord,
          word: '闻',
          example: say(
            ['你', '闻', '，', '这', '是', '什么', '味道', '？'],
            'Smell this. What is that smell?',
            'Coba cium, ini bau apa?',
          ),
        },
        {
          kind: K.NewWord,
          word: '吸',
          example: say(
            ['在', '这里', '不', '能', '吸', '烟', '。'],
            'You can’t smoke here.',
            'Di sini tidak boleh merokok.',
          ),
        },
        { kind: K.Listen, word: '闻', options: ['闻', '问', '晚'] },
        {
          kind: K.Build,
          sentence: say(
            ['城市', '里', '的', '空气', '污染', '很', '严重', '。'],
            'Air pollution in the city is serious.',
            'Polusi udara di kota sangat parah.',
          ),
          distractors: ['烟', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['北京', '的', '空气', '怎么样', '？'],
            'What’s the air like in Beijing?',
            'Udara di Beijing bagaimana?',
          ),
          options: [
            say(['我', '喜欢', '吃', '北京', '菜', '。'], 'I like Beijing food.', 'Saya suka masakan Beijing.'),
            say(
              ['有时', '有', '污染', '，', '不过', '现在', '好', '多', '了', '。'],
              'Sometimes it’s polluted, but it’s much better now.',
              'Kadang ada polusi, tapi sekarang jauh lebih baik.',
            ),
            say(['我', '吸', '了', '一', '口', '水', '。'], 'I took a sip of water.', 'Saya menyesap seteguk air.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '污染', options: ['wūrǎn', 'wúrǎn', 'wūràn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['森林', '里', '的', '空气', '很', '好', '。'],
            'The air in the forest is very fresh.',
            'Udara di hutan sangat segar.',
          ),
        },
        { kind: K.Write, word: '吹', char: '吹' },
        { kind: K.Match, words: ['空气', '污染', '吹', '烟', '闻'] },
      ],
    },
    {
      id: 'hsk4-u15-l5',
      title: { en: 'No smoking here', id: 'Dilarang merokok di sini' },
      teaches: ['禁止', '停止', '远离', '减少'],
      exercises: [
        {
          kind: K.NewWord,
          word: '禁止',
          example: say(['这里', '禁止', '吸', '烟', '。'], 'Smoking is forbidden here.', 'Di sini dilarang merokok.'),
        },
        {
          kind: K.NewWord,
          word: '停止',
          example: say(
            ['下', '了', '一', '天', '的', '雨', '，', '终于', '停止', '了', '。'],
            'After raining all day, it finally stopped.',
            'Hujan seharian akhirnya berhenti.',
          ),
        },
        { kind: K.ChooseMeaning, word: '禁止', options: ['禁止', '停止', '减少'] },
        {
          kind: K.NewWord,
          word: '远离',
          example: say(
            ['生病', '的', '时候', '，', '要', '远离', '吸', '烟', '的', '人', '。'],
            'When you are ill, keep away from people who smoke.',
            'Waktu sakit, jauhi orang yang merokok.',
          ),
        },
        {
          kind: K.NewWord,
          word: '减少',
          example: say(
            ['我们', '要', '减少', '用', '塑料', '袋子', '。'],
            'We should use fewer plastic bags.',
            'Kita harus mengurangi pemakaian kantong plastik.',
          ),
        },
        { kind: K.Listen, word: '减少', options: ['减少', '介绍', '见面'] },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '要', '减少', '用', '塑料', '袋子', '。'],
            'We should use fewer plastic bags.',
            'Kita harus mengurangi pemakaian kantong plastik.',
          ),
          distractors: ['禁止', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这里', '可以', '吸', '烟', '吗', '？'], 'Can I smoke here?', 'Di sini boleh merokok?'),
          options: [
            say(
              ['不', '可以', '，', '这里', '禁止', '吸', '烟', '。'],
              'No, smoking is forbidden here.',
              'Tidak boleh, di sini dilarang merokok.',
            ),
            say(['雨', '停止', '了', '。'], 'The rain has stopped.', 'Hujannya sudah berhenti.'),
            say(
              ['我', '很', '喜欢', '这里', '的', '气候', '。'],
              'I like the climate here.',
              'Saya suka iklim di sini.',
            ),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '禁止', options: ['jìnzhǐ', 'jīnzhǐ', 'jìnzhì'] },
        {
          kind: K.Speak,
          sentence: say(['这里', '禁止', '吸', '烟', '。'], 'Smoking is forbidden here.', 'Di sini dilarang merokok.'),
        },
        { kind: K.Write, word: '停止', char: '止' },
        { kind: K.Match, words: ['禁止', '停止', '远离', '减少'] },
      ],
    },
    {
      id: 'hsk4-u15-l6',
      title: { en: 'Looking after the Earth', id: 'Menjaga bumi' },
      teaches: ['环保', '保护', '地球', '全球'],
      exercises: [
        {
          kind: K.NewWord,
          word: '环保',
          example: say(
            ['骑', '自行车', '很', '环保', '。'],
            'Cycling is good for the environment.',
            'Naik sepeda itu ramah lingkungan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '保护',
          example: say(
            ['我们', '要', '保护', '大自然', '。'],
            'We should protect nature.',
            'Kita harus melindungi alam.',
          ),
        },
        {
          kind: K.NewWord,
          word: '地球',
          example: say(['地球', '是', '我们', '的', '家', '。'], 'The Earth is our home.', 'Bumi adalah rumah kita.'),
        },
        {
          kind: K.NewWord,
          word: '全球',
          example: say(
            ['现在', '全球', '都', '很', '关心', '环保', '。'],
            'Now the whole world cares about the environment.',
            'Sekarang seluruh dunia peduli lingkungan.',
          ),
        },
        { kind: K.ChooseHanzi, word: '地球', options: ['地球', '全球', '环保'] },
        {
          kind: K.Grammar,
          card: {
            title: {
              en: '〔四级 302〕 把 + thing + how / where + verb',
              id: '〔四级 302〕 把 + benda + bagaimana / ke mana + kata kerja',
            },
            pattern: 'subject + 把 + object + 往… / adverb + verb',
            rule: {
              en: 'In a 把 sentence you can put a word saying where or how right before the verb: 别把垃圾往江里扔 "don’t throw rubbish into the river". The order is 把 + the thing + 往 + place (or an adverb) + verb.',
              id: 'Dalam kalimat 把 kamu bisa menaruh kata yang menunjukkan ke mana atau bagaimana tepat sebelum kata kerja: 别把垃圾往江里扔 "jangan buang sampah ke sungai". Urutannya 把 + benda + 往 + tempat (atau kata keterangan) + kata kerja.',
            },
            examples: [
              say(
                ['别', '把', '烟', '往', '别人', '那边', '吹', '。'],
                'Don’t blow smoke towards other people.',
                'Jangan tiupkan asap ke arah orang lain.',
              ),
              say(
                ['请', '大家', '把', '垃圾', '往', '这里', '扔', '。'],
                'Everyone, please throw your rubbish in here.',
                'Semua, silakan buang sampah ke sini.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['别', '把', '垃圾', '往', '江', '里', '扔', '。'],
            'Don’t throw rubbish into the river.',
            'Jangan buang sampah ke sungai.',
          ),
          distractors: ['被', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['我们', '可以', '为', '地球', '做', '什么', '？'],
            'What can we do for the Earth?',
            'Apa yang bisa kita lakukan untuk bumi?',
          ),
          options: [
            say(['地球', '很', '大', '。'], 'The Earth is big.', 'Bumi itu besar.'),
            say(['我', '想', '去', '旅行', '。'], 'I want to travel.', 'Saya ingin jalan-jalan.'),
            say(
              ['少', '开车', '，', '多', '骑', '自行车', '。'],
              'Drive less and cycle more.',
              'Kurangi menyetir, lebih banyak naik sepeda.',
            ),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '保护', options: ['bǎohù', 'bàohù', 'bǎohú'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '要', '保护', '大自然', '。'],
            'We should protect nature.',
            'Kita harus melindungi alam.',
          ),
        },
        { kind: K.Write, word: '地球', char: '球' },
        { kind: K.Match, words: ['环保', '保护', '地球', '全球'] },
      ],
    },
    {
      id: 'hsk4-u15-text',
      title: { en: 'Reading & writing: protecting the Earth', id: 'Membaca & menulis: menjaga bumi' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: HSK4_U15_TEXT },
        {
          kind: K.ReadPassage,
          passage: HSK4_U15_TEXT,
          question: {
            prompt: say(['前', '两', '天', '的', '天气', '怎么样', '？'], 'What was the weather like on the first two days?', 'Bagaimana cuaca dua hari pertama?'),
            options: [
              say(['非常', '热'], 'Very hot', 'Sangat panas'),
              say(['非常', '冷'], 'Very cold', 'Sangat dingin'),
              say(['一直', '下雨'], 'Rain all the time', 'Hujan terus'),
              say(['很', '凉快'], 'Nice and cool', 'Sejuk'),
            ],
            answer: 0,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U15_TEXT,
          question: {
            prompt: say(['第', '三', '天', '发生', '了', '什么', '？'], 'What happened on the third day?', 'Apa yang terjadi pada hari ketiga?'),
            options: [
              say(['气温', '高于', '三', '十', '五', '摄氏度'], 'It went above thirty-five degrees', 'Suhu di atas tiga puluh lima derajat'),
              say(['下', '了', '大', '雨', '，', '温度', '下降', '了'], 'It rained hard and the temperature dropped', 'Hujan deras dan suhu turun'),
              say(['他们', '回', '北京', '了'], 'They went back to Beijing', 'Mereka kembali ke Beijing'),
              say(['李明', '病', '了'], 'Li Ming fell ill', 'Li Ming sakit'),
            ],
            answer: 1,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ReadPassage,
          passage: HSK4_U15_TEXT,
          question: {
            prompt: say(['丽娜', '觉得', '我们', '可以', '怎么', '保护', '地球', '？'], 'How does Rina think we can protect the Earth?', 'Menurut Rina bagaimana kita bisa menjaga bumi?'),
            options: [
              say(['多', '开车'], 'Drive more', 'Lebih banyak menyetir'),
              say(['去', '云南', '旅行'], 'Travel to Yunnan', 'Jalan-jalan ke Yunnan'),
              say(['多', '买', '东西'], 'Buy more things', 'Lebih banyak belanja'),
              say(['少', '开车', '，', '多', '走路'], 'Drive less, walk more', 'Kurangi menyetir, lebih banyak jalan kaki'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U15_TALK,
          question: {
            prompt: say(['为什么', '那里', '禁止', '吸', '烟', '？'], 'Why is smoking banned there?', 'Mengapa di sana dilarang merokok?'),
            options: [
              say(['人', '太', '多', '了'], 'There are too many people', 'Terlalu banyak orang'),
              say(['天气', '很', '干_gan1', '，', '不', '安全'], 'It\'s dry and unsafe', 'Cuacanya kering dan tidak aman'),
              say(['那里', '是', '学校'], 'It\'s a school', 'Itu sekolah'),
              say(['空气', '不', '好'], 'The air is bad', 'Udaranya buruk'),
            ],
            answer: 1,
          },
          part: { index: 1, of: 2 },
        },
        {
          kind: K.ListenPassage,
          passage: HSK4_U15_TALK,
          question: {
            prompt: say(['那个', '人', '听', '了', '以后', '怎么样', '？'], 'What did the man do after hearing them?', 'Apa yang dilakukan orang itu setelah mendengar mereka?'),
            options: [
              say(['很', '生气'], 'Got angry', 'Marah'),
              say(['走', '了'], 'Left', 'Pergi'),
              say(['停止', '吸', '烟', '了'], 'Stopped smoking', 'Berhenti merokok'),
              say(['没有', '说话'], 'Said nothing', 'Diam saja'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 2 },
        },
        {
          kind: K.Insert,
          lines: [
            say(['前', '两', '天', '，', '天气', '非常', '热', '。'], 'The first two days were very hot.', 'Dua hari pertama sangat panas.'),
            say(['第', '三', '天', '下', '了', '一', '场', '大', '雨', '。'], 'On the third day it poured with rain.', 'Hari ketiga turun hujan deras.'),
            say(['温度', '一下', '子', '下降', '了', '十', '摄氏度', '。'], 'The temperature dropped ten degrees all at once.', 'Suhu langsung turun sepuluh derajat.'),
            say(['晚上', '有点儿', '凉', '，', '大家', '都', '多', '穿', '了', '一', '件', '衣服', '。'], 'The evening was a bit cool, so everyone put on another layer.', 'Malam agak dingin, semua menambah pakaian.'),
            say(['李明', '说', '全球', '的', '气候', '变化', '越', '来', '越', '大', '。'], 'Li Ming said the world\'s climate is changing more and more.', 'Li Ming bilang iklim dunia makin banyak berubah.'),
          ],
          removed: [1,4],
          extra: [
            say(['雅加达', '一', '年', '四季', '都', '很', '热', '。'], 'Jakarta is hot all year round.', 'Jakarta panas sepanjang tahun.'),
          ],
        },
        {
          kind: K.Compose,
          word: '保护',
          model: say(['我们', '应该', '保护', '身边', '的', '环境', '。'], 'We should protect the environment around us.', 'Kita harus menjaga lingkungan di sekitar kita.'),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: { en: 'What is the weather and environment like where you live? What can people do to protect it? Write at least 80 characters.', id: 'Bagaimana cuaca dan lingkungan di tempat tinggalmu? Apa yang bisa dilakukan untuk menjaganya? Tulis minimal 80 karakter.' },
          minChars: 80,
          targets: ['气候', '污染', '保护'],
          checklist: [
            { en: 'I described the climate where I live.', id: 'Aku menggambarkan iklim di tempat tinggalku.' },
            { en: 'I named one environmental problem.', id: 'Aku menyebutkan satu masalah lingkungan.' },
            { en: 'I suggested at least two things people can do.', id: 'Aku menyarankan minimal dua hal yang bisa dilakukan.' },
            { en: 'I used 把 + thing + where + verb at least once.', id: 'Aku memakai 把 + benda + tempat + kata kerja minimal sekali.' },
          ],
          model: [
            say(['雅加达', '的', '气候', '很', '热', '，', '一', '年', '四季', '的', '气温', '都', '在', '三', '十', '摄氏度', '左右', '。'], 'Jakarta\'s climate is hot; it\'s around thirty degrees all year.', 'Iklim Jakarta panas, suhunya sekitar tiga puluh derajat sepanjang tahun.'),
            say(['这', '几', '年', '，', '城市', '里', '的', '汽车', '越', '来', '越', '多', '，', '空气', '污染', '也', '越', '来', '越', '严重', '。'], 'In recent years there have been more and more cars, and air pollution has got worse and worse.', 'Beberapa tahun ini mobil makin banyak dan polusi udara makin parah.'),
            say(['我', '觉得', '我们', '每', '个', '人', '都', '应该', '保护', '环境', '。'], 'I think each of us should protect the environment.', 'Menurutku setiap orang harus menjaga lingkungan.'),
            say(['首先', '，', '我们', '可以', '多', '坐', '地铁', '，', '少', '开车', '。'], 'First, we can take the subway more and drive less.', 'Pertama, kita bisa lebih sering naik kereta dan mengurangi menyetir.'),
            say(['其次', '，', '我们', '要', '把', '垃圾', '扔', '进', '垃圾', '桶', '，', '不要', '扔', '在', '路上', '。'], 'Second, we should throw rubbish into the bin, not on the road.', 'Kedua, kita harus membuang sampah ke tempat sampah, bukan di jalan.'),
            say(['要是', '大家', '都', '这样', '做', '，', '我们', '的', '城市', '一定', '会', '越', '来', '越', '美', '。'], 'If everyone does this, our city will definitely get more and more beautiful.', 'Kalau semua melakukannya, kota kita pasti makin indah.'),
          ],
        },
      ],
    },
    {
      id: 'hsk4-u15-review',
      title: { en: 'Review: from heatwave to cool change', id: 'Ulasan: dari panas ke sejuk' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '气候', options: ['气候', '气温', '空气'] },
        { kind: K.Listen, word: '高于', options: ['高于', '低于', '高温'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            [
              '前',
              '几',
              '天',
              '都',
              '是',
              '高温',
              '，',
              '白天',
              '三',
              '十',
              '六',
              '摄氏度',
              '。',
              '昨天',
              '晚上',
              '下',
              '了',
              '一',
              '场',
              '大',
              '雨',
              '。',
              '今天',
              '降温',
              '了',
              '，',
              '只有',
              '二',
              '十',
              '六',
              '摄氏度',
              '。',
              '风',
              '吹',
              '在',
              '身',
              '上',
              '很',
              '舒服',
              '。',
              '今天',
              '的',
              '气温',
              '是',
              '多少',
              '？',
            ],
            'The last few days were a heatwave, 36 degrees in the daytime. Last night there was heavy rain. Today it has cooled down to only 26 degrees, and the wind feels lovely. What is today’s temperature?',
            'Beberapa hari lalu suhu tinggi, siang 36 derajat. Tadi malam hujan deras. Hari ini suhu turun, hanya 26 derajat. Angin terasa nyaman. Berapa suhu hari ini?',
          ),
          options: [
            say(['三', '十', '六', '摄氏度', '。'], '36 degrees.', '36 derajat.'),
            say(['零下', '六', '摄氏度', '。'], 'Minus six degrees.', 'Minus enam derajat.'),
            say(['二', '十', '六', '摄氏度', '。'], '26 degrees.', '26 derajat.'),
          ],
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(
            ['别', '把', '烟', '往', '别人', '那边', '吹', '。'],
            'Don’t blow smoke towards other people.',
            'Jangan tiupkan asap ke arah orang lain.',
          ),
          distractors: ['禁止', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['你', '觉得', '怎么', '能', '减少', '污染', '？'],
            'How do you think we can reduce pollution?',
            'Menurutmu bagaimana mengurangi polusi?',
          ),
          options: [
            say(
              ['多', '坐', '公共', '汽车', '，', '少', '开车', '。'],
              'Take the bus more and drive less.',
              'Lebih sering naik bus umum, kurangi menyetir.',
            ),
            say(['今天', '很', '暖和', '。'], 'It’s warm today.', 'Hari ini hangat.'),
            say(['我', '闻', '到', '了', '烟', '。'], 'I smell smoke.', 'Saya mencium asap.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '气候', options: ['qìhòu', 'qīhòu', 'qìhóu'] },
        {
          kind: K.Speak,
          sentence: say(
            ['地球', '是', '我们', '的', '家', '，', '我们', '要', '保护', '它', '。'],
            'The Earth is our home; we must protect it.',
            'Bumi adalah rumah kita, kita harus menjaganya.',
          ),
        },
        { kind: K.Write, word: '气候', char: '候' },
        { kind: K.Match, words: ['降温', '下降', '吸', '远离', '空气'] },
      ],
    },
  ],
};
