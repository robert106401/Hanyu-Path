import { HSK3_U18_TEXT } from './hsk3-text/u18';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT18 takes Rina to the zoo, a park and the Great Wall, with 2025
 * level-1 and level-2 words, level-3 words planned for units 1–17 and this
 * unit's level-3 words. Grammar: 〔三级 165〕一块儿、到处,
 * 〔三级 208〕动词 + 下去/下来, 〔三级 186〕在……看来. Also teaches the
 * level-3 sense 地 dì (ground) and the place name 长城. All text is original.
 */
export const HSK3_UNIT18: Unit = {
  id: 'hsk3-u18',
  level: 3,
  title: { en: 'Pandas & the Great Wall', id: 'Panda & Tembok Besar' },
  scene: {
    en: 'At the weekend Rina sees giant pandas at the zoo and climbs the Great Wall',
    id: 'Akhir pekan Rina melihat panda raksasa di kebun binatang dan mendaki Tembok Besar',
  },
  goal: {
    en: 'I can talk about a weekend out: animals at the zoo, a boat in the park and the Great Wall.',
    id: 'Saya bisa bercerita tentang akhir pekan: hewan di kebun binatang, naik perahu di taman, dan Tembok Besar.',
  },
  emblem: '长城',
  lessons: [
    {
      id: 'hsk3-u18-l1',
      title: { en: 'A weekend at the zoo', id: 'Akhir pekan di kebun binatang' },
      teaches: ['周末', '一块儿', '动物园', '动物', '大熊猫', '园'],
      exercises: [
        {
          kind: K.NewWord,
          word: '周末',
          example: say(['这', '个', '周末', '你', '有', '时间', '吗', '？'], 'Are you free this weekend?', 'Akhir pekan ini kamu ada waktu?'),
        },
        {
          kind: K.NewWord,
          word: '一块儿',
          example: say(['咱们', '一块儿', '去', '吧', '！'], "Let's go together!", 'Ayo kita pergi bersama!'),
        },
        {
          kind: K.NewWord,
          word: '动物园',
          example: say(['北京', '动物园', '很', '有名', '。'], 'Beijing Zoo is famous.', 'Kebun Binatang Beijing terkenal.'),
        },
        {
          kind: K.NewWord,
          word: '动物',
          example: say(['你', '喜欢', '什么', '动物', '？'], 'What animals do you like?', 'Kamu suka binatang apa?'),
        },
        { kind: K.Listen, word: '动物', options: ['动物', '东西', '运动'] },
        {
          kind: K.NewWord,
          word: '大熊猫',
          example: say(['大熊猫', '非常', '可爱', '。'], 'Giant pandas are very cute.', 'Panda raksasa sangat lucu.'),
        },
        {
          kind: K.NewWord,
          word: '园',
          example: say(['大熊猫', '住', '在', '这', '个', '园', '里', '。'], 'The giant pandas live in this enclosure.', 'Panda raksasa tinggal di kandang ini.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 165〕 一块儿: together', id: '〔三级 165〕 一块儿: bersama-sama' },
            pattern: '(跟 / 和 + person +) 一块儿 + verb',
            rule: {
              en: '一块儿 means "together", like 一起, and is very common in everyday speech. It goes before the verb; say who you do it with first, using 跟 or 和: 我跟同学一块儿去 "I\'m going with my classmates".',
              id: '一块儿 berarti "bersama-sama", seperti 一起, dan sering dipakai dalam percakapan. Diletakkan sebelum kata kerja; sebut dulu dengan siapa memakai 跟 atau 和: 我跟同学一块儿去 "Saya pergi bersama teman sekelas".',
            },
            examples: [
              say(['我', '跟', '同学', '一块儿', '去', '动物园', '。'], "I'm going to the zoo with my classmates.", 'Saya pergi ke kebun binatang bersama teman sekelas.'),
              say(['周末', '咱们', '一块儿', '去', '照相', '吧', '。'], "Let's go and take photos together at the weekend.", 'Akhir pekan ayo kita berfoto bersama.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '动物园', options: ['动物园', '动物', '花园'] },
        {
          kind: K.Build,
          sentence: say(['周末', '我们', '一块儿', '去', '动物园', '。'], "We're going to the zoo together at the weekend.", 'Akhir pekan kami pergi ke kebun binatang bersama.'),
          distractors: ['园', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '个', '周末', '你', '想', '去', '哪儿', '？'], 'Where do you want to go this weekend?', 'Akhir pekan ini kamu mau ke mana?'),
          options: [
            say(['大熊猫', '很', '可爱', '。'], 'Giant pandas are cute.', 'Panda raksasa lucu.'),
            say(['我', '想', '去', '动物园', '看', '大熊猫', '。'], 'I want to go to the zoo to see the giant pandas.', 'Saya mau ke kebun binatang melihat panda raksasa.'),
            say(['我', '喜欢', '周末', '。'], 'I like weekends.', 'Saya suka akhir pekan.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '周末', options: ['zhōumò', 'zhòumò', 'zhōumó'] },
        {
          kind: K.Speak,
          sentence: say(['大熊猫', '非常', '可爱', '！'], 'Giant pandas are so cute!', 'Panda raksasa lucu sekali!'),
        },
        { kind: K.Write, word: '动物', char: '物' },
        { kind: K.Match, words: ['周末', '一块儿', '动物园', '大熊猫', '园'] },
      ],
    },
    {
      id: 'hsk3-u18-l2',
      title: { en: 'Horses, cows and sheep', id: 'Kuda, sapi, dan domba' },
      teaches: ['马', '牛', '羊', '好多', '养'],
      exercises: [
        {
          kind: K.NewWord,
          word: '马',
          example: say(['马', '跑', '得', '很', '快', '。'], 'Horses run fast.', 'Kuda berlari cepat.'),
        },
        {
          kind: K.NewWord,
          word: '牛',
          example: say(['牛', '在', '草地', '上', '。'], 'The cows are on the grass.', 'Sapi-sapi ada di padang rumput.'),
        },
        {
          kind: K.NewWord,
          word: '羊',
          example: say(['小', '羊', '很', '可爱', '。'], 'The little sheep are cute.', 'Domba kecil itu lucu.'),
        },
        { kind: K.ChooseMeaning, word: '马', options: ['马', '牛', '羊'] },
        {
          kind: K.NewWord,
          word: '好多',
          example: say(['动物园', '里', '有', '好多', '动物', '。'], 'There are lots of animals in the zoo.', 'Di kebun binatang ada banyak sekali binatang.'),
        },
        {
          kind: K.NewWord,
          word: '养',
          example: say(['爷爷', '家', '养', '了', '好多', '羊', '。'], "Grandpa's family keeps lots of sheep.", 'Keluarga kakek memelihara banyak domba.'),
        },
        { kind: K.Listen, word: '羊', options: ['羊', '养', '牛'] },
        {
          kind: K.Build,
          sentence: say(['爷爷', '家', '养', '了', '好多', '牛', '。'], "Grandpa's family keeps lots of cows.", 'Keluarga kakek memelihara banyak sapi.'),
          distractors: ['马', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '家', '养', '动物', '吗', '？'], 'Does your family keep any animals?', 'Keluargamu memelihara binatang?'),
          options: [
            say(['马', '跑', '得', '很', '快', '。'], 'Horses run fast.', 'Kuda berlari cepat.'),
            say(['我', '喜欢', '周末', '。'], 'I like weekends.', 'Saya suka akhir pekan.'),
            say(['养', '，', '我', '家', '养', '了', '一', '只', '猫', '。'], 'Yes, we have a cat.', 'Ya, keluarga saya memelihara seekor kucing.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '养', options: ['yǎng', 'yáng', 'yàng'] },
        {
          kind: K.Speak,
          sentence: say(['动物园', '里', '有', '好多', '动物', '。'], 'There are lots of animals in the zoo.', 'Di kebun binatang ada banyak sekali binatang.'),
        },
        { kind: K.Write, word: '马', char: '马' },
        { kind: K.Match, words: ['马', '牛', '羊', '好多', '养'] },
      ],
    },
    {
      id: 'hsk3-u18-l3',
      title: { en: 'Boats in the park', id: 'Perahu di taman' },
      teaches: ['公园', '船', '冰激凌', '到处', '地_di'],
      exercises: [
        {
          kind: K.NewWord,
          word: '公园',
          example: say(['动物园', '旁边', '有', '一', '个', '公园', '。'], 'There is a park next to the zoo.', 'Di sebelah kebun binatang ada taman.'),
        },
        {
          kind: K.NewWord,
          word: '船',
          example: say(['我们', '在', '公园', '里', '坐', '船', '。'], 'We go on a boat in the park.', 'Kami naik perahu di taman.'),
        },
        { kind: K.Listen, word: '船', options: ['船', '床', '穿'] },
        {
          kind: K.NewWord,
          word: '冰激凌',
          example: say(['天气', '很', '热', '，', '我们', '吃', '冰激凌', '吧', '。'], "It's hot; let's have ice cream.", 'Cuacanya panas, ayo kita makan es krim.'),
        },
        {
          kind: K.NewWord,
          word: '到处',
          example: say(['公园', '里', '到处', '都', '是', '人', '。'], 'There are people everywhere in the park.', 'Di taman ada orang di mana-mana.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 165〕 到处: everywhere', id: '〔三级 165〕 到处: di mana-mana' },
            pattern: '(place +) 到处 (+ 都) + verb / 是 + noun',
            rule: {
              en: '到处 means "everywhere" or "all over". It goes before the verb, often with 都: 到处都是人 "there are people everywhere". It can also describe moving around a place: 到处照相 "take photos all over the place".',
              id: '到处 berarti "di mana-mana". Diletakkan sebelum kata kerja, sering dengan 都: 到处都是人 "ada orang di mana-mana". Bisa juga untuk bergerak ke sana kemari: 到处照相 "berfoto ke sana kemari".',
            },
            examples: [
              say(['周末', '动物园', '里', '到处', '都', '是', '人', '。'], 'At the weekend there are people all over the zoo.', 'Akhir pekan di kebun binatang ada orang di mana-mana.'),
              say(['丽娜', '到处', '照相', '。'], 'Rina takes photos all over the place.', 'Rina berfoto ke sana kemari.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '地_di',
          example: say(['冰激凌', '在', '地_di', '上', '。'], 'The ice cream is on the ground.', 'Es krimnya ada di tanah.'),
        },
        { kind: K.ChooseMeaning, word: '到处', options: ['到处', '一块儿', '好多'] },
        {
          kind: K.Build,
          sentence: say(['公园', '里', '到处', '都', '是', '人', '。'], 'There are people everywhere in the park.', 'Di taman ada orang di mana-mana.'),
          distractors: ['船', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你们', '在', '公园', '里', '做', '什么', '了', '？'], 'What did you do in the park?', 'Kalian melakukan apa di taman?'),
          options: [
            say(['我', '是', '留学生', '。'], 'I am an international student.', 'Saya mahasiswa asing.'),
            say(['我们', '坐', '了', '船', '，', '还', '吃', '了', '冰激凌', '。'], 'We went on a boat and had ice cream too.', 'Kami naik perahu dan juga makan es krim.'),
            say(['地_di', '上', '有', '水', '。'], 'There is water on the ground.', 'Ada air di tanah.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '冰激凌', options: ['bīngjīlíng', 'bīngjílíng', 'bìngjīlíng'] },
        {
          kind: K.Speak,
          sentence: say(['天气', '很', '热', '，', '我们', '吃', '冰激凌', '吧', '。'], "It's hot; let's have ice cream.", 'Cuacanya panas, ayo kita makan es krim.'),
        },
        { kind: K.Write, word: '船', char: '船' },
        { kind: K.Match, words: ['公园', '船', '冰激凌', '到处', '地_di'] },
      ],
    },
    {
      id: 'hsk3-u18-l4',
      title: { en: 'Up the Great Wall', id: 'Mendaki Tembok Besar' },
      teaches: ['长城', '山', '爬', '害怕', '怕', '拍照'],
      exercises: [
        {
          kind: K.NewWord,
          word: '长城',
          example: say(['长城', '非常', '有名', '。'], 'The Great Wall is very famous.', 'Tembok Besar sangat terkenal.'),
        },
        {
          kind: K.NewWord,
          word: '山',
          example: say(['长城', '在', '山', '上', '。'], 'The Great Wall is up in the mountains.', 'Tembok Besar ada di atas gunung.'),
        },
        {
          kind: K.NewWord,
          word: '爬',
          example: say(['我们', '去', '爬', '长城', '吧', '！'], "Let's go and climb the Great Wall!", 'Ayo kita mendaki Tembok Besar!'),
        },
        { kind: K.Listen, word: '爬', options: ['爬', '八', '跑'] },
        {
          kind: K.NewWord,
          word: '害怕',
          example: say(['长城', '很', '高', '，', '丽娜', '有点儿', '害怕', '。'], 'The Great Wall is high, and Rina is a bit scared.', 'Tembok Besar tinggi, Rina agak takut.'),
        },
        {
          kind: K.NewWord,
          word: '怕',
          example: say(['我', '不', '怕', '冷', '。'], "I'm not afraid of the cold.", 'Saya tidak takut dingin.'),
        },
        {
          kind: K.NewWord,
          word: '拍照',
          example: say(['李明', '在', '长城', '上', '给', '丽娜', '拍照', '。'], 'Li Ming takes a picture of Rina on the Great Wall.', 'Li Ming memotret Rina di Tembok Besar.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 208〕 Verb + 下去 / 下来: keep going', id: '〔三级 208〕 Kata kerja + 下去 / 下来: terus berlanjut' },
            pattern: 'verb + 下去 (from now on)；verb + 下来 (up to now)',
            rule: {
              en: 'After a verb, 下去 means "keep on doing it from now on": 爬下去 "keep climbing". 下来 means something has been kept up until now: 坚持下来了 "kept it up (and made it)". Here they are not about going down.',
              id: 'Setelah kata kerja, 下去 berarti "terus melakukannya mulai sekarang": 爬下去 "terus mendaki". 下来 berarti sesuatu sudah dipertahankan sampai sekarang: 坚持下来了 "bertahan (dan berhasil)". Di sini bukan berarti turun.',
            },
            examples: [
              say(['很', '累', '，', '可是', '我们', '要', '爬', '下去', '。'], "It's tiring, but we're going to keep climbing.", 'Capek, tapi kami mau terus mendaki.'),
              say(['丽娜', '坚持', '下来', '了', '，', '终于', '爬', '到', '了', '最', '高', '的', '地方', '。'], 'Rina kept it up and finally climbed to the highest point.', 'Rina bertahan dan akhirnya sampai di tempat paling tinggi.'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: "〔三级 186〕 在……看来: in someone's view", id: '〔三级 186〕 在……看来: menurut pandangan seseorang' },
            pattern: '在 + person + 看来，……',
            rule: {
              en: '在……看来 puts a person between 在 and 看来 to say whose opinion follows: 在我看来 "in my view", 在李明看来 "as Li Ming sees it". It comes at the start of the sentence, followed by a comma.',
              id: '在……看来 menempatkan orang di antara 在 dan 看来 untuk menyatakan pendapat siapa: 在我看来 "menurut saya", 在李明看来 "menurut Li Ming". Diletakkan di awal kalimat, lalu koma.',
            },
            examples: [
              say(['在', '我', '看来', '，', '长城', '是', '北京', '最', '有名', '的', '地方', '。'], 'In my view, the Great Wall is the most famous place in Beijing.', 'Menurut saya, Tembok Besar adalah tempat paling terkenal di Beijing.'),
              say(['在', '李明', '看来', '，', '爬', '山', '一点儿', '也', '不', '累', '。'], "As Li Ming sees it, climbing mountains isn't tiring at all.", 'Menurut Li Ming, mendaki gunung sama sekali tidak capek.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '害怕', options: ['害怕', '爬', '拍照'] },
        {
          kind: K.Build,
          sentence: say(['很', '累', '，', '可是', '我们', '要', '爬', '下去', '。'], "It's tiring, but we're going to keep climbing.", 'Capek, tapi kami mau terus mendaki.'),
          distractors: ['怕', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '害怕', '吗', '？'], 'Are you scared?', 'Kamu takut?'),
          options: [
            say(['有点儿', '害怕', '，', '可是', '我', '要', '爬', '下去', '。'], "A bit, but I'm going to keep climbing.", 'Agak takut, tapi saya mau terus mendaki.'),
            say(['长城', '在', '山', '上', '。'], 'The Great Wall is in the mountains.', 'Tembok Besar ada di gunung.'),
            say(['我', '在', '拍照', '。'], "I'm taking a picture.", 'Saya sedang memotret.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '觉得', '长城', '怎么样', '？'], 'What did you think of the Great Wall?', 'Menurutmu Tembok Besar bagaimana?'),
          options: [
            say(['我', '不', '怕', '冷', '。'], "I'm not afraid of the cold.", 'Saya tidak takut dingin.'),
            say(['我们', '坐', '了', '船', '。'], 'We went on a boat.', 'Kami naik perahu.'),
            say(['在', '我', '看来', '，', '长城', '是', '北京', '最', '有名', '的', '地方', '。'], 'In my view, it is the most famous place in Beijing.', 'Menurut saya, itu tempat paling terkenal di Beijing.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '害怕', options: ['hàipà', 'hàipá', 'háipà'] },
        {
          kind: K.Speak,
          sentence: say(['咱们', '一块儿', '去', '爬', '长城', '吧', '！'], "Let's go and climb the Great Wall together!", 'Ayo kita mendaki Tembok Besar bersama!'),
        },
        { kind: K.Write, word: '山', char: '山' },
        { kind: K.Match, words: ['长城', '山', '爬', '害怕', '拍照'] },
      ],
    },
    HSK3_U18_TEXT,
    {
      id: 'hsk3-u18-review',
      title: { en: 'Review: pandas & the Great Wall', id: 'Ulasan: panda & Tembok Besar' },
      teaches: [],
      exercises: [
        { kind: K.ChooseHanzi, word: '大熊猫', options: ['大熊猫', '动物园', '冰激凌'] },
        { kind: K.Listen, word: '牛', options: ['牛', '六', '楼'] },
        { kind: K.ChooseMeaning, word: '好多', options: ['好多', '到处', '一块儿'] },
        {
          kind: K.Build,
          sentence: say(['在', '我', '看来', '，', '大熊猫', '是', '最', '可爱', '的', '动物', '。'], 'In my view, giant pandas are the cutest animals.', 'Menurut saya, panda raksasa binatang paling lucu.'),
          distractors: ['怕', '吗'],
        },
        {
          kind: K.Build,
          sentence: say(['公园', '里', '有', '好多', '船', '。'], 'There are lots of boats in the park.', 'Di taman ada banyak sekali perahu.'),
          distractors: ['山', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['周末', '你', '做', '什么', '了', '？'], 'What did you do at the weekend?', 'Akhir pekan kamu melakukan apa?'),
          options: [
            say(['我', '和', '同学', '一块儿', '去', '爬', '山', '了', '。'], 'I went climbing in the hills with my classmates.', 'Saya mendaki gunung bersama teman sekelas.'),
            say(['我', '怕', '马', '。'], "I'm afraid of horses.", 'Saya takut kuda.'),
            say(['地_di', '上', '有', '冰激凌', '。'], 'There is ice cream on the ground.', 'Ada es krim di tanah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '怕', '什么', '动物', '？'], 'What animals are you afraid of?', 'Kamu takut binatang apa?'),
          options: [
            say(['我', '喜欢', '拍照', '。'], 'I like taking pictures.', 'Saya suka memotret.'),
            say(['公园', '很', '大', '。'], 'The park is big.', 'Tamannya besar.'),
            say(['我', '有点儿', '怕', '马', '。'], "I'm a bit afraid of horses.", 'Saya agak takut kuda.'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '拍照', options: ['pāizhào', 'páizhào', 'pāizhāo'] },
        {
          kind: K.Speak,
          sentence: say(['长城', '上', '到处', '都', '是', '游客', '。'], 'There are tourists all over the Great Wall.', 'Di Tembok Besar ada wisatawan di mana-mana.'),
        },
        { kind: K.Write, word: '羊', char: '羊' },
        { kind: K.Match, words: ['动物', '园', '养', '怕', '地_di'] },
      ],
    },
  ],
};
