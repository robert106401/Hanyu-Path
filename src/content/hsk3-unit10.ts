import { HSK3_U10_TEXT } from './hsk3-text/u10';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT10 teaches seasons, weather and nature: the four seasons, wind,
 * ice and rain gear, the sun, moon, sea, rivers, trees and gardens, and
 * talking about what happens if. Story: Li Ming tells Rina what the four
 * seasons are like in Beijing and what to wear if she goes there in winter,
 * while Jakarta is hot all year with a rainy season. Only 2025 HSK level 1
 * and 2 words and the level 3 words assigned to this unit appear; grammar
 * cards name their 2025 syllabus numbers. All text is original.
 */
export const HSK3_UNIT10: Unit = {
  id: 'hsk3-u10',
  level: 3,
  title: { en: 'Seasons & nature', id: 'Musim & alam' },
  scene: {
    en: 'Describe the four seasons, the weather and nature, and say what to do if it rains or turns cold',
    id: 'Menggambarkan empat musim, cuaca dan alam, serta mengatakan apa yang dilakukan kalau hujan atau dingin',
  },
  goal: {
    en: 'I can describe the four seasons and the weather, and say what to do if it rains or turns cold.',
    id: 'Saya bisa menggambarkan empat musim dan cuaca, serta apa yang harus dilakukan kalau hujan atau dingin.',
  },
  emblem: '季',
  lessons: [
    {
      id: 'hsk3-u10-l1',
      title: { en: 'Four seasons in Beijing', id: 'Empat musim di Beijing' },
      teaches: ['四季', '季节', '春天', '夏天', '秋天', '冬天'],
      exercises: [
        {
          kind: K.NewWord,
          word: '四季',
          example: say(['北京', '有', '四季', '。'], 'Beijing has four seasons.', 'Beijing punya empat musim.'),
        },
        {
          kind: K.NewWord,
          word: '季节',
          example: say(['你', '喜欢', '哪个', '季节', '？'], 'Which season do you like?', 'Kamu suka musim apa?'),
        },
        { kind: K.ChooseMeaning, word: '季节', options: ['季节', '天气', '时间'] },
        {
          kind: K.NewWord,
          word: '春天',
          example: say(
            ['北京', '的', '春天', '不', '冷', '也', '不', '热', '。'],
            'Spring in Beijing is neither cold nor hot.',
            'Musim semi di Beijing tidak dingin dan tidak panas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '夏天',
          example: say(['北京', '的', '夏天', '很', '热', '。'], 'Summer in Beijing is hot.', 'Musim panas di Beijing panas.'),
        },
        { kind: K.Listen, word: '夏天', options: ['夏天', '春天', '下午'] },
        {
          kind: K.NewWord,
          word: '秋天',
          example: say(
            ['秋天', '是', '北京', '最', '好', '的', '季节', '。'],
            'Autumn is the best season in Beijing.',
            'Musim gugur adalah musim terbaik di Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '冬天',
          example: say(
            ['北京', '的', '冬天', '非常', '冷', '，', '还', '下', '雪', '。'],
            'Winter in Beijing is very cold, and it snows too.',
            'Musim dingin di Beijing sangat dingin, dan juga turun salju.',
          ),
        },
        { kind: K.ChooseHanzi, word: '冬天', options: ['冬天', '秋天', '夏天'] },
        {
          kind: K.Build,
          sentence: say(
            ['雅加达', '没有', '四季', '，', '每', '天', '都', '很', '热', '。'],
            'Jakarta has no four seasons; it is hot every day.',
            'Jakarta tidak punya empat musim, setiap hari panas.',
          ),
          distractors: ['冷', '冬天'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '最', '喜欢', '哪个', '季节', '？'], 'Which season do you like best?', 'Kamu paling suka musim apa?'),
          options: [
            say(
              ['我', '最', '喜欢', '秋天', '，', '不', '冷', '也', '不', '热', '。'],
              'I like autumn best: neither cold nor hot.',
              'Saya paling suka musim gugur, tidak dingin dan tidak panas.',
            ),
            say(['我', '今天', '很', '忙', '。'], 'I am busy today.', 'Hari ini saya sibuk.'),
            say(['北京', '有', '四季', '吗', '？'], 'Does Beijing have four seasons?', 'Apakah Beijing punya empat musim?'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['北京', '的', '冬天', '冷', '吗', '？'], 'Is winter in Beijing cold?', 'Apakah musim dingin di Beijing dingin?'),
          options: [
            say(['很', '冷', '，', '还', '会', '下', '雪', '。'], 'Very cold, and it snows too.', 'Dingin sekali, dan bisa turun salju.'),
            say(['很', '热', '，', '我们', '去', '游泳', '吧', '。'], "Very hot. Let's go swimming.", 'Panas sekali, ayo kita berenang.'),
            say(['我', '不', '知道', '他', '的', '名字', '。'], "I don't know his name.", 'Saya tidak tahu namanya.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '春天', options: ['chūntiān', 'chúntiān', 'chǔntiān'] },
        {
          kind: K.Speak,
          sentence: say(['北京', '有', '四季', '，', '秋天', '最', '好', '。'], 'Beijing has four seasons; autumn is the best.', 'Beijing punya empat musim, musim gugur yang terbaik.'),
        },
        { kind: K.Write, word: '冬天', char: '冬' },
        { kind: K.Match, words: ['四季', '季节', '春天', '夏天', '冬天'] },
      ],
    },
    {
      id: 'hsk3-u10-l2',
      title: { en: 'Wind, ice and rain gear', id: 'Angin, es, dan perlengkapan hujan' },
      teaches: ['风', '刮', '凉快', '冰', '伞', '雨衣'],
      exercises: [
        {
          kind: K.NewWord,
          word: '风',
          example: say(['今天', '风', '很', '大', '。'], 'The wind is strong today.', 'Hari ini anginnya kencang.'),
        },
        {
          kind: K.NewWord,
          word: '刮',
          example: say(
            ['北京', '的', '春天', '经常', '刮', '风', '。'],
            'It is often windy in Beijing in spring.',
            'Di Beijing pada musim semi sering berangin.',
          ),
        },
        { kind: K.ChooseMeaning, word: '风', options: ['风', '雨', '雪'] },
        {
          kind: K.NewWord,
          word: '凉快',
          example: say(['北京', '的', '秋天', '很', '凉快', '。'], 'Autumn in Beijing is pleasantly cool.', 'Musim gugur di Beijing sejuk.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 232〕一会儿……，一会儿…… "one moment …, the next …"', id: '〔三级 232〕一会儿……，一会儿…… "sebentar …, sebentar …"' },
            pattern: '一会儿 + A，一会儿 + B',
            rule: {
              en: 'Put 一会儿 before each of two things that keep taking turns, such as changing weather.',
              id: 'Letakkan 一会儿 sebelum dua hal yang terus bergantian, misalnya cuaca yang berubah-ubah.',
            },
            examples: [
              say(
                ['北京', '的', '春天', '一会儿', '冷', '，', '一会儿', '热', '。'],
                'Spring in Beijing is cold one moment and hot the next.',
                'Musim semi di Beijing sebentar dingin, sebentar panas.',
              ),
              say(
                ['今天', '一会儿', '刮', '风', '，', '一会儿', '下雨', '。'],
                'Today it is windy one moment and raining the next.',
                'Hari ini sebentar berangin, sebentar hujan.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '冰',
          example: say(
            ['北京', '的', '冬天', '很', '冷', '，', '外边', '有', '冰', '。'],
            'Winter in Beijing is cold; there is ice outside.',
            'Musim dingin di Beijing dingin, di luar ada es.',
          ),
        },
        {
          kind: K.NewWord,
          word: '伞',
          example: say(['下雨', '了', '，', '你', '有', '伞', '吗', '？'], 'It is raining. Do you have an umbrella?', 'Hujan turun. Kamu punya payung?'),
        },
        {
          kind: K.NewWord,
          word: '雨衣',
          example: say(
            ['弟弟', '穿', '着', '雨衣', '去', '学校', '。'],
            'My younger brother goes to school in a raincoat.',
            'Adik laki-laki pergi ke sekolah memakai jas hujan.',
          ),
        },
        { kind: K.Listen, word: '雨衣', options: ['雨衣', '一起', '意思'] },
        {
          kind: K.Build,
          sentence: say(
            ['今天', '一会儿', '下雨', '，', '一会儿', '刮', '风', '。'],
            'Today it rains one moment and is windy the next.',
            'Hari ini sebentar hujan, sebentar berangin.',
          ),
          distractors: ['冰', '伞'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['外边', '下雨', '了', '。'], 'It has started raining outside.', 'Di luar mulai hujan.'),
          options: [
            say(['没关系', '，', '我', '有', '伞', '。'], "It's fine, I have an umbrella.", 'Tidak apa-apa, saya punya payung.'),
            say(['我', '喜欢', '吃', '苹果', '。'], 'I like eating apples.', 'Saya suka makan apel.'),
            say(['这', '是', '我', '的', '老师', '。'], 'This is my teacher.', 'Ini guru saya.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['北京', '的', '秋天', '热', '吗', '？'], 'Is autumn in Beijing hot?', 'Apakah musim gugur di Beijing panas?'),
          options: [
            say(['不', '热', '，', '很', '凉快', '。'], 'Not hot. It is pleasantly cool.', 'Tidak panas, sejuk.'),
            say(['他', '是', '我', '的', '同学', '。'], 'He is my classmate.', 'Dia teman sekelas saya.'),
            say(['我', '坐', '出租车', '去', '。'], "I'll go by taxi.", 'Saya naik taksi ke sana.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '伞', options: ['sān', 'sǎn', 'sàn'] },
        {
          kind: K.Speak,
          sentence: say(['下雨', '了', '，', '你', '有', '伞', '吗', '？'], 'It is raining. Do you have an umbrella?', 'Hujan turun. Kamu punya payung?'),
        },
        { kind: K.Write, word: '风', char: '风' },
        { kind: K.Match, words: ['风', '凉快', '冰', '伞', '雨衣'] },
      ],
    },
    {
      id: 'hsk3-u10-l3',
      title: { en: 'Sun, moon, sea and river', id: 'Matahari, bulan, laut, dan sungai' },
      teaches: ['太阳', '月亮', '海', '河', '树', '草'],
      exercises: [
        {
          kind: K.NewWord,
          word: '太阳',
          example: say(['今天', '太阳', '很', '大', '。'], 'The sun is strong today.', 'Hari ini mataharinya terik.'),
        },
        {
          kind: K.NewWord,
          word: '月亮',
          example: say(['晚上', '的', '月亮', '很', '漂亮', '。'], 'The moon is beautiful tonight.', 'Bulan malam ini indah.'),
        },
        { kind: K.ChooseMeaning, word: '月亮', options: ['月亮', '太阳', '雪'] },
        {
          kind: K.NewWord,
          word: '海',
          example: say(['雅加达', '在', '海', '边', '。'], 'Jakarta is by the sea.', 'Jakarta ada di tepi laut.'),
        },
        {
          kind: K.NewWord,
          word: '河',
          example: say(
            ['冬天', '，', '北京', '的', '河', '里', '有', '冰', '。'],
            'In winter there is ice on the rivers in Beijing.',
            'Pada musim dingin ada es di sungai-sungai Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '树',
          example: say(['学校', '前面', '有', '很', '多', '树', '。'], 'There are lots of trees in front of the school.', 'Di depan sekolah ada banyak pohon.'),
        },
        {
          kind: K.NewWord,
          word: '草',
          example: say(['夏天', '，', '草', '是', '绿色', '的', '。'], 'In summer the grass is green.', 'Pada musim panas rumputnya hijau.'),
        },
        { kind: K.ChooseHanzi, word: '河', options: ['河', '海', '树'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 206〕Verb + 出 / 起 / 下 (result)', id: '〔三级 206〕Kata kerja + 出 / 起 / 下 (hasil)' },
            pattern: '想起来 · 看出来 · 写下',
            rule: {
              en: 'After a verb, 起(来) means something comes back to mind, 出(来) means you work it out or see it, and 下 means it is kept or written down.',
              id: 'Setelah kata kerja, 起(来) berarti sesuatu teringat kembali, 出(来) berarti berhasil mengetahui atau melihatnya, dan 下 berarti dicatat atau disimpan.',
            },
            examples: [
              say(['我', '想', '起来', '了', '，', '他', '叫', '李明', '。'], 'Now I remember: he is called Li Ming.', 'Saya ingat sekarang, namanya Li Ming.'),
              say(['你', '看', '出来', '了', '吗', '？', '这', '是', '月亮', '。'], 'Can you tell? This is the moon.', 'Kamu bisa lihat? Ini bulan.'),
              say(['请', '写', '下', '你', '的', '名字', '。'], 'Please write down your name.', 'Silakan tulis namamu.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['晚上', '有', '月亮', '，', '白天', '有', '太阳', '。'],
            'At night there is the moon; in the daytime there is the sun.',
            'Malam hari ada bulan, siang hari ada matahari.',
          ),
          distractors: ['海', '河'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['雅加达', '在', '海', '边', '吗', '？'], 'Is Jakarta by the sea?', 'Apakah Jakarta di tepi laut?'),
          options: [
            say(['对', '，', '雅加达', '在', '海', '边', '。'], 'Yes, Jakarta is by the sea.', 'Ya, Jakarta di tepi laut.'),
            say(['我', '想', '喝', '水', '。'], 'I want to drink some water.', 'Saya mau minum air.'),
            say(['他', '是', '医生', '。'], 'He is a doctor.', 'Dia dokter.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '想', '起来', '他', '的', '名字', '了', '吗', '？'], 'Have you remembered his name?', 'Kamu sudah ingat namanya?'),
          options: [
            say(['想', '起来', '了', '，', '他', '叫', '李明', '。'], 'Yes, he is called Li Ming.', 'Sudah ingat, namanya Li Ming.'),
            say(['外边', '刮', '风', '了', '。'], 'It is windy outside now.', 'Di luar mulai berangin.'),
            say(['我', '有', '伞', '。'], 'I have an umbrella.', 'Saya punya payung.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '树', options: ['shū', 'shú', 'shù'] },
        {
          kind: K.Speak,
          sentence: say(['晚上', '的', '月亮', '很', '漂亮', '。'], 'The moon is beautiful tonight.', 'Bulan malam ini indah.'),
        },
        { kind: K.Write, word: '河', char: '河' },
        { kind: K.Match, words: ['太阳', '月亮', '海', '树', '草'] },
      ],
    },
    {
      id: 'hsk3-u10-l4',
      title: { en: 'Gardens in bloom', id: 'Taman yang bermekaran' },
      teaches: ['花园', '开花', '草地', '黄色', '蓝', '季'],
      exercises: [
        {
          kind: K.NewWord,
          word: '花园',
          example: say(['我', '家', '旁边', '有', '一', '个', '花园', '。'], 'There is a garden next to my home.', 'Di sebelah rumah saya ada taman bunga.'),
        },
        {
          kind: K.NewWord,
          word: '开花',
          example: say(['春天', '来', '了', '，', '树', '开花', '了', '。'], 'Spring has come and the trees are in bloom.', 'Musim semi datang, pohon-pohon berbunga.'),
        },
        { kind: K.ChooseMeaning, word: '开花', options: ['开花', '花园', '开车'] },
        {
          kind: K.NewWord,
          word: '草地',
          example: say(['小朋友', '在', '草地', '上', '玩', '。'], 'The children are playing on the lawn.', 'Anak-anak bermain di padang rumput.'),
        },
        {
          kind: K.NewWord,
          word: '黄色',
          example: say(
            ['秋天', '，', '北京', '的', '树', '是', '黄色', '的', '。'],
            'In autumn the trees in Beijing are yellow.',
            'Pada musim gugur pohon-pohon di Beijing berwarna kuning.',
          ),
        },
        { kind: K.ChooseMeaning, word: '黄色', options: ['黄色', '红色', '白色'] },
        {
          kind: K.NewWord,
          word: '蓝',
          example: say(['今天', '天', '很', '蓝', '。'], 'The sky is very blue today.', 'Hari ini langit biru sekali.'),
        },
        { kind: K.Listen, word: '蓝', options: ['蓝', '男', '来'] },
        {
          kind: K.NewWord,
          word: '季',
          example: say(
            ['现在', '是', '雅加达', '的', '雨', '季', '，', '每', '天', '都', '下雨', '。'],
            "It is Jakarta's rainy season now; it rains every day.",
            'Sekarang musim hujan di Jakarta, setiap hari hujan.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['春天', '，', '花园', '里', '的', '树', '都', '开花', '了', '。'],
            'In spring, the trees in the garden are all in bloom.',
            'Pada musim semi, pohon-pohon di taman semuanya berbunga.',
          ),
          distractors: ['草地', '蓝'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['北京', '的', '秋天', '，', '树', '是', '什么', '颜色', '的', '？'],
            'What colour are the trees in Beijing in autumn?',
            'Pada musim gugur di Beijing, pohon-pohon berwarna apa?',
          ),
          options: [
            say(['很', '多', '树', '是', '黄色', '的', '。'], 'Many trees are yellow.', 'Banyak pohon berwarna kuning.'),
            say(['我', '在', '花园', '里', '。'], 'I am in the garden.', 'Saya di taman.'),
            say(['我', '喜欢', '冬天', '。'], 'I like winter.', 'Saya suka musim dingin.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['现在', '是', '雨', '季', '吗', '？'], 'Is it the rainy season now?', 'Apakah sekarang musim hujan?'),
          options: [
            say(['是', '，', '每', '天', '都', '下雨', '。'], 'Yes, it rains every day.', 'Ya, setiap hari hujan.'),
            say(['我', '家', '有', '四', '口', '人', '。'], 'There are four people in my family.', 'Keluarga saya ada empat orang.'),
            say(['他', '叫', '李明', '。'], 'He is called Li Ming.', 'Namanya Li Ming.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '黄色', options: ['huāngsè', 'huángsè', 'huǎngsè'] },
        {
          kind: K.Speak,
          sentence: say(['今天', '天', '很', '蓝', '，', '太阳', '很', '大', '。'], 'The sky is blue today and the sun is strong.', 'Hari ini langit biru dan matahari terik.'),
        },
        { kind: K.Write, word: '花园', char: '园' },
        { kind: K.Match, words: ['花园', '开花', '草地', '黄色', '季'] },
      ],
    },
    {
      id: 'hsk3-u10-l5',
      title: { en: 'If you go in winter', id: 'Kalau pergi musim dingin' },
      teaches: ['如果', '的话', '看来', '变', '变成'],
      exercises: [
        {
          kind: K.NewWord,
          word: '如果',
          example: say(
            ['如果', '明天', '下雨', '，', '我们', '就', '不', '去', '海', '边', '了', '。'],
            "If it rains tomorrow, we won't go to the beach.",
            'Kalau besok hujan, kami tidak jadi ke pantai.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 178、237〕如果……，就…… "if …, then …"', id: '〔三级 178、237〕如果……，就…… "jika …, maka …"' },
            pattern: '如果 + condition，(subject +) 就 + result',
            rule: {
              en: '如果 opens the condition. In the second part, 就 goes after the subject and before the verb.',
              id: '如果 membuka syarat. Di bagian kedua, 就 diletakkan setelah subjek dan sebelum kata kerja.',
            },
            examples: [
              say(
                ['如果', '明天', '下雨', '，', '我们', '就', '不', '去', '海', '边', '了', '。'],
                "If it rains tomorrow, we won't go to the beach.",
                'Kalau besok hujan, kami tidak jadi ke pantai.',
              ),
              say(
                ['如果', '你', '冬天', '去', '北京', '，', '就', '能', '看见', '雪', '。'],
                'If you go to Beijing in winter, you can see snow.',
                'Kalau kamu ke Beijing pada musim dingin, kamu bisa melihat salju.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '的话',
          example: say(
            ['你', '冷', '的话', '，', '就', '穿', '这', '件', '衣服', '吧', '。'],
            "If you're cold, put on this piece of clothing.",
            'Kalau kamu kedinginan, pakai baju ini saja.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 179、238〕……的话，就…… "if …, then …"', id: '〔三级 179、238〕……的话，就…… "kalau …, maka …"' },
            pattern: '(如果 +) condition + 的话，就 + result',
            rule: {
              en: '的话 closes the condition. You can use it alone or together with 如果 at the start.',
              id: '的话 menutup syarat. Bisa dipakai sendiri atau bersama 如果 di awal kalimat.',
            },
            examples: [
              say(
                ['明天', '不', '下雨', '的话', '，', '我们', '就', '去', '草地', '上', '玩', '。'],
                "If it doesn't rain tomorrow, we'll go and play on the lawn.",
                'Kalau besok tidak hujan, kita main di padang rumput.',
              ),
              say(
                ['如果', '你', '有', '时间', '的话', '，', '就', '来', '北京', '看', '看', '吧', '。'],
                'If you have time, come and see Beijing.',
                'Kalau kamu ada waktu, datanglah melihat Beijing.',
              ),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '如果', options: ['如果', '因为', '所以'] },
        {
          kind: K.NewWord,
          word: '看来',
          example: say(
            ['外边', '刮', '风', '了', '，', '看来', '要', '下雨', '了', '。'],
            "It's getting windy outside. Looks like it's going to rain.",
            'Di luar mulai berangin, tampaknya akan hujan.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 185〕看来 "it seems"', id: '〔三级 185〕看来 "tampaknya"' },
            pattern: 'what you see，看来 + what you guess',
            rule: {
              en: 'First say what you can see, then use 看来 to give the guess you make from it.',
              id: 'Pertama katakan apa yang kamu lihat, lalu pakai 看来 untuk dugaan yang kamu buat dari situ.',
            },
            examples: [
              say(['天', '阴', '了', '，', '看来', '要', '下雨', '了', '。'], "The sky has clouded over. Looks like rain.", 'Langit mendung, tampaknya akan hujan.'),
              say(
                ['李明', '还', '没有', '来', '，', '看来', '他', '今天', '很', '忙', '。'],
                "Li Ming hasn't come yet. It seems he is busy today.",
                'Li Ming belum datang, tampaknya hari ini dia sibuk.',
              ),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '变',
          example: say(['十', '月', '，', '北京', '的', '天气', '变', '冷', '了', '。'], 'In October the weather in Beijing turns cold.', 'Pada bulan Oktober cuaca di Beijing menjadi dingin.'),
        },
        {
          kind: K.NewWord,
          word: '变成',
          example: say(
            ['冬天', '，', '河', '里', '的', '水', '变成', '了', '冰', '。'],
            'In winter the water in the river turns into ice.',
            'Pada musim dingin air di sungai berubah menjadi es.',
          ),
        },
        { kind: K.Listen, word: '变成', options: ['变成', '变', '冰'] },
        {
          kind: K.Build,
          sentence: say(
            ['如果', '你', '冬天', '去', '北京', '，', '就', '能', '看见', '雪', '。'],
            'If you go to Beijing in winter, you can see snow.',
            'Kalau kamu ke Beijing pada musim dingin, kamu bisa melihat salju.',
          ),
          distractors: ['的话', '夏天'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['我', '想', '冬天', '去', '北京', '。'], 'I want to go to Beijing in winter.', 'Saya mau ke Beijing pada musim dingin.'),
          options: [
            say(
              ['冬天', '去', '的话', '，', '就', '要', '穿', '很', '多', '衣服', '。'],
              "If you go in winter, you'll need to wear lots of clothes.",
              'Kalau pergi musim dingin, harus pakai banyak baju.',
            ),
            say(['雅加达', '在', '海', '边', '。'], 'Jakarta is by the sea.', 'Jakarta di tepi laut.'),
            say(['我', '不', '认识', '他', '。'], "I don't know him.", 'Saya tidak kenal dia.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['天', '阴', '了', '，', '风', '也', '大', '了', '。'], 'The sky has clouded over and the wind is picking up.', 'Langit mendung dan angin makin kencang.'),
          options: [
            say(['看来', '要', '下雨', '了', '，', '我们', '回', '家', '吧', '。'], "Looks like rain. Let's go home.", 'Tampaknya akan hujan, ayo kita pulang.'),
            say(['太阳', '很', '大', '，', '我们', '去', '海', '边', '吧', '。'], "The sun is strong. Let's go to the beach.", 'Matahari terik, ayo kita ke pantai.'),
            say(['这', '是', '我', '的', '雨衣', '。'], 'This is my raincoat.', 'Ini jas hujan saya.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '变', options: ['biān', 'biǎn', 'biàn'] },
        {
          kind: K.Speak,
          sentence: say(
            ['如果', '明天', '不', '下雨', '，', '我们', '就', '去', '海', '边', '。'],
            "If it doesn't rain tomorrow, we'll go to the beach.",
            'Kalau besok tidak hujan, kita ke pantai.',
          ),
        },
        { kind: K.Write, word: '如果', char: '如' },
        { kind: K.Match, words: ['如果', '的话', '看来', '变', '变成'] },
      ],
    },
    HSK3_U10_TEXT,
    {
      id: 'hsk3-u10-l6',
      title: { en: 'Review: seasons and nature', id: 'Ulangan: musim dan alam' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '秋天', options: ['秋天', '春天', '冬天'] },
        { kind: K.Listen, word: '凉快', options: ['凉快', '太阳', '草地'] },
        { kind: K.ChooseHanzi, word: '伞', options: ['伞', '冰', '风'] },
        {
          kind: K.Build,
          sentence: say(
            ['北京', '的', '春天', '一会儿', '冷', '，', '一会儿', '热', '，', '还', '经常', '刮', '风', '。'],
            'Spring in Beijing is cold one moment and hot the next, and often windy too.',
            'Musim semi di Beijing sebentar dingin, sebentar panas, dan sering berangin.',
          ),
          distractors: ['如果', '河'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['雅加达', '有', '四季', '吗', '？'], 'Does Jakarta have four seasons?', 'Apakah Jakarta punya empat musim?'),
          options: [
            say(['没有', '，', '雅加达', '一', '年', '四季', '都', '很', '热', '。'], 'No, Jakarta is hot all year round.', 'Tidak, Jakarta panas sepanjang tahun.'),
            say(['我', '在', '花园', '里', '。'], 'I am in the garden.', 'Saya di taman.'),
            say(['他', '想', '起来', '了', '。'], 'He has remembered.', 'Dia sudah ingat.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['北京', '的', '冬天', '怎么样', '？'], 'What is winter like in Beijing?', 'Bagaimana musim dingin di Beijing?'),
          options: [
            say(
              ['很', '冷', '，', '河', '里', '的', '水', '会', '变成', '冰', '。'],
              'Very cold. The water in the rivers turns into ice.',
              'Dingin sekali, air di sungai berubah menjadi es.',
            ),
            say(['很', '热', '，', '每', '天', '都', '下雨', '。'], 'Very hot, and it rains every day.', 'Panas sekali, setiap hari hujan.'),
            say(['我', '喜欢', '黄色', '。'], 'I like yellow.', 'Saya suka warna kuning.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['请', '写', '下', '你', '喜欢', '的', '季节', '。'], 'Please write down the season you like.', 'Silakan tulis musim yang kamu suka.'),
          distractors: ['太阳', '变'],
        },
        { kind: K.Tone, word: '季节', options: ['jījié', 'jìjié', 'jǐjié'] },
        {
          kind: K.Speak,
          sentence: say(
            ['如果', '你', '喜欢', '雪', '的话', '，', '就', '冬天', '去', '北京', '吧', '。'],
            'If you like snow, go to Beijing in winter.',
            'Kalau kamu suka salju, pergilah ke Beijing pada musim dingin.',
          ),
        },
        { kind: K.Write, word: '春天', char: '春' },
        { kind: K.Match, words: ['四季', '太阳', '月亮', '海', '花园'] },
      ],
    },
  ],
};
