import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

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
