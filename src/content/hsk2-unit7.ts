import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK2_UNIT7 teaches eating out: restaurants, fish and meat, coffee and
 * teas, finishing a meal and everyday eating habits. Story: Rina, Li Ming
 * and friends eat together at a restaurant and compare Indonesian milk tea
 * with Chinese tea. Only 2025 HSK level 1 words and this unit's level 2
 * words appear; grammar cards name their 2025 syllabus numbers. All text is
 * original.
 */
export const HSK2_UNIT7: Unit = {
  id: 'hsk2-u7',
  level: 2,
  title: { en: 'Eating out', id: 'Makan di luar' },
  scene: {
    en: 'Order fish and meat, talk about tea and coffee, and finish a meal together',
    id: 'Memesan ikan dan daging, membicarakan teh dan kopi, dan menghabiskan makanan bersama',
  },
  goal: {
    en: 'I can order fish and meat in a restaurant and talk about tea and coffee.',
    id: 'Saya bisa memesan ikan dan daging di restoran serta membicarakan teh dan kopi.',
  },
  emblem: '饭馆',
  lessons: [
    {
      id: 'hsk2-u7-l1',
      title: { en: 'Ordering at a restaurant', id: 'Memesan di rumah makan' },
      teaches: ['饭馆', '一起', '鱼', '肉', '啊'],
      exercises: [
        {
          kind: K.NewWord,
          word: '饭馆',
          example: say(
            ['我们', '去', '饭馆', '吃', '饭', '。'],
            'We are going to a restaurant to eat.',
            'Kami pergi ke rumah makan untuk makan.',
          ),
        },
        { kind: K.Listen, word: '饭馆', options: ['饭馆', '饭店', '商店'] },
        {
          kind: K.NewWord,
          word: '一起',
          example: say(['我们', '一起', '去', '吧', '！'], "Let's go together!", 'Ayo kita pergi bersama!'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 85〕一起 "together"', id: '〔二级 85〕一起 "bersama"' },
            pattern: 'Subject + 一起 + verb',
            rule: {
              en: '一起 goes after the people and before the verb. Add 吧 at the end to suggest doing something together.',
              id: '一起 diletakkan setelah orangnya dan sebelum kata kerja. Tambahkan 吧 di akhir untuk mengajak melakukan sesuatu bersama.',
            },
            examples: [
              say(
                ['晚上', '我们', '一起', '吃', '饭', '吧', '。'],
                "Let's eat together this evening.",
                'Malam ini ayo kita makan bersama.',
              ),
              say(
                ['丽娜', '和', '李明', '一起', '去', '饭馆', '。'],
                'Rina and Li Ming go to the restaurant together.',
                'Rina dan Li Ming pergi ke rumah makan bersama.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['明天', '我们', '一起', '去', '饭馆', '，', '怎么样', '？'],
            "Let's go to a restaurant together tomorrow. How about it?",
            'Besok kita pergi ke rumah makan bersama, bagaimana?',
          ),
          distractors: ['都', '吗'],
        },
        {
          kind: K.NewWord,
          word: '鱼',
          example: say(['我', '喜欢', '吃', '鱼', '。'], 'I like eating fish.', 'Saya suka makan ikan.'),
        },
        {
          kind: K.NewWord,
          word: '肉',
          example: say(['李明', '想', '吃', '肉', '。'], 'Li Ming wants to eat meat.', 'Li Ming ingin makan daging.'),
        },
        { kind: K.ChooseMeaning, word: '鱼', options: ['鱼', '肉', '菜'] },
        {
          kind: K.NewWord,
          word: '啊',
          example: say(
            ['饭馆', '的', '人', '好', '多', '啊', '！'],
            'So many people in the restaurant!',
            'Orang di rumah makan banyak sekali!',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 84〕好 / 多 + adjective + 啊！', id: '〔二级 84〕好 / 多 + kata sifat + 啊！' },
            pattern: '好 / 多 + adjective + 啊！',
            rule: {
              en: 'Put 好 or 多 before an adjective and 啊 at the end to say "so …!" with feeling. This 多 means "how", not "many".',
              id: 'Letakkan 好 atau 多 sebelum kata sifat dan 啊 di akhir untuk berseru "… sekali!". 多 di sini berarti "betapa", bukan "banyak".',
            },
            examples: [
              say(['这', '家', '饭馆', '好', '大', '啊', '！'], 'This restaurant is so big!', 'Rumah makan ini besar sekali!'),
              say(['鱼', '多', '好吃', '啊', '！'], 'How tasty the fish is!', 'Ikannya enak sekali!'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '家', '饭馆', '好', '大', '啊', '！'],
            'This restaurant is so big!',
            'Rumah makan ini besar sekali!',
          ),
          distractors: ['吗', '很'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喜欢', '吃', '鱼', '吗', '？'], 'Do you like eating fish?', 'Kamu suka makan ikan?'),
          options: [
            say(['喜欢', '，', '鱼', '多', '好吃', '啊', '！'], 'Yes, fish is so tasty!', 'Suka, ikan enak sekali!'),
            say(['我', '不', '是', '老师', '。'], 'I am not a teacher.', 'Saya bukan guru.'),
            say(['饭馆', '在', '那儿', '。'], 'The restaurant is over there.', 'Rumah makannya di sana.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['鱼', '多少', '钱', '？'],
            'How much is the fish? (looking at the menu)',
            'Ikannya berapa? (melihat menu)',
          ),
          options: [
            say(
              ['鱼', '六', '十', '块', '，', '肉', '五', '十', '块', '。'],
              'Fish is 60 yuan, meat is 50 yuan.',
              'Ikan 60 yuan, daging 50 yuan.',
            ),
            say(['我', '喜欢', '吃', '肉', '。'], 'I like eating meat.', 'Saya suka makan daging.'),
            say(['我们', '一起', '去', '吧', '。'], "Let's go together.", 'Ayo kita pergi bersama.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '肉', options: ['róu', 'rǒu', 'ròu'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '家', '饭馆', '好', '大', '啊', '！'],
            'This restaurant is so big!',
            'Rumah makan ini besar sekali!',
          ),
        },
        { kind: K.Write, word: '肉', char: '肉' },
        { kind: K.Match, words: ['饭馆', '一起', '鱼', '肉', '啊'] },
      ],
    },
    {
      id: 'hsk2-u7-l2',
      title: { en: 'Tea or coffee', id: 'Teh atau kopi' },
      teaches: ['咖啡', '奶茶', '红茶', '绿茶'],
      exercises: [
        {
          kind: K.NewWord,
          word: '咖啡',
          example: say(['我', '想', '喝', '咖啡', '。'], 'I would like coffee.', 'Saya ingin minum kopi.'),
        },
        {
          kind: K.NewWord,
          word: '奶茶',
          example: say(['丽娜', '喜欢', '喝', '奶茶', '。'], 'Rina likes drinking milk tea.', 'Rina suka minum teh susu.'),
        },
        { kind: K.ChooseHanzi, word: '奶茶', options: ['奶茶', '牛奶', '咖啡'] },
        {
          kind: K.NewWord,
          word: '红茶',
          example: say(['老师', '喜欢', '喝', '红茶', '。'], 'The teacher likes black tea.', 'Guru suka minum teh hitam.'),
        },
        {
          kind: K.NewWord,
          word: '绿茶',
          example: say(
            ['很', '多', '中国', '人', '喝', '绿茶', '。'],
            'Many Chinese people drink green tea.',
            'Banyak orang Tiongkok minum teh hijau.',
          ),
        },
        { kind: K.Listen, word: '绿茶', options: ['绿茶', '红茶', '奶茶'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 111〕什么的 "and so on"', id: '〔二级 111〕什么的 "dan sebagainya"' },
            pattern: 'A，B + 什么的',
            rule: {
              en: 'After listing one or more examples, add 什么的 to mean "and things like that". It ends the list.',
              id: 'Setelah menyebut satu atau beberapa contoh, tambahkan 什么的 untuk berarti "dan sebagainya". Kata ini menutup daftar.',
            },
            examples: [
              say(
                ['我', '喜欢', '喝', '红茶', '、', '绿茶', '什么', '的', '。'],
                'I like black tea, green tea and so on.',
                'Saya suka minum teh hitam, teh hijau, dan sebagainya.',
              ),
              say(
                ['饭馆', '有', '咖啡', '、', '奶茶', '什么', '的', '。'],
                'The restaurant has coffee, milk tea and so on.',
                'Rumah makan itu punya kopi, teh susu, dan sebagainya.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '喜欢', '喝', '奶茶', '、', '咖啡', '什么', '的', '。'],
            'I like milk tea, coffee and so on.',
            'Saya suka minum teh susu, kopi, dan sebagainya.',
          ),
          distractors: ['吗', '了'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['印度尼西亚', '人', '喜欢', '喝', '什么', '？'],
            'What do Indonesians like to drink?',
            'Orang Indonesia suka minum apa?',
          ),
          options: [
            say(
              ['我们', '喜欢', '喝', '奶茶', '、', '咖啡', '什么', '的', '。'],
              'We like milk tea, coffee and so on.',
              'Kami suka minum teh susu, kopi, dan sebagainya.',
            ),
            say(['我们', '在', '雅加达', '。'], 'We are in Jakarta.', 'Kami di Jakarta.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '想', '喝', '什么', '？'], 'What would you like to drink?', 'Kamu mau minum apa?'),
          options: [
            say(['一', '杯', '绿茶', '，', '谢谢', '！'], 'A cup of green tea, thanks!', 'Secangkir teh hijau, terima kasih!'),
            say(['我', '很', '好', '。'], 'I am fine.', 'Saya baik.'),
            say(['我', '想', '去', '饭馆', '。'], 'I want to go to a restaurant.', 'Saya ingin pergi ke rumah makan.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '咖啡', options: ['kǎfēi', 'kāfēi', 'kāfèi'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '喜欢', '喝', '红茶', '、', '绿茶', '什么', '的', '。'],
            'I like black tea, green tea and so on.',
            'Saya suka minum teh hitam, teh hijau, dan sebagainya.',
          ),
        },
        { kind: K.Write, word: '红茶', char: '茶' },
        { kind: K.Match, words: ['咖啡', '奶茶', '红茶', '绿茶', '牛奶'] },
      ],
    },
    {
      id: 'hsk2-u7-l3',
      title: { en: 'All finished', id: 'Sudah habis' },
      teaches: ['完', '每', '洗', '洗手间'],
      exercises: [
        {
          kind: K.NewWord,
          word: '完',
          example: say(['菜', '都', '吃', '完', '了', '。'], 'The dishes are all eaten up.', 'Makanannya sudah habis dimakan.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 118〕Verb + 完 / 好', id: '〔二级 118〕Kata kerja + 完 / 好' },
            pattern: 'Verb + 完 / 好 + 了',
            rule: {
              en: 'Put 完 after a verb to say the action is finished, and 好 to say it is done and ready. 了 shows it has happened.',
              id: 'Letakkan 完 setelah kata kerja untuk mengatakan kegiatan sudah selesai, dan 好 untuk mengatakan sudah beres dan siap. 了 menunjukkan hal itu sudah terjadi.',
            },
            examples: [
              say(['我', '吃', '完', '了', '。'], 'I have finished eating.', 'Saya sudah selesai makan.'),
              say(['饭', '做', '好', '了', '。'], 'The meal is ready.', 'Makanannya sudah siap.'),
              say(['你', '喝', '完', '了', '吗', '？'], 'Have you finished your drink?', 'Kamu sudah selesai minum?'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 115〕The thing comes first', id: '〔二级 115〕Bendanya di depan' },
            pattern: 'Thing + (都) + verb + 完 + 了',
            rule: {
              en: 'When everyone knows what you are talking about, the thing can open the sentence and the doer can be left out: 鱼都吃完了 "the fish is all eaten".',
              id: 'Jika semua orang tahu apa yang dibicarakan, bendanya bisa di awal kalimat dan pelakunya boleh tidak disebut: 鱼都吃完了 "ikannya sudah habis dimakan".',
            },
            examples: [
              say(['鱼', '都', '吃', '完', '了', '。'], 'The fish is all eaten.', 'Ikannya sudah habis dimakan.'),
              say(
                ['奶茶', '我', '喝', '完', '了', '。'],
                'The milk tea, I have finished it.',
                'Teh susunya sudah saya habiskan.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['肉', '都', '吃', '完', '了', '。'], 'The meat is all eaten.', 'Dagingnya sudah habis dimakan.'),
          distractors: ['在', '很'],
        },
        {
          kind: K.NewWord,
          word: '每',
          example: say(['我', '每', '天', '喝', '茶', '。'], 'I drink tea every day.', 'Saya minum teh setiap hari.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔二级 78〕每 "every"', id: '〔二级 78〕每 "setiap"' },
            pattern: '每 + (measure word) + noun + 都 + verb',
            rule: {
              en: '每 means "every". 天 and 年 follow it directly; most other nouns need a measure word: 每个星期. 都 often comes before the verb.',
              id: '每 berarti "setiap". 天 dan 年 langsung mengikutinya; kebanyakan kata benda lain perlu kata penggolong: 每个星期. 都 sering diletakkan sebelum kata kerja.',
            },
            examples: [
              say(
                ['李明', '每', '天', '都', '喝', '咖啡', '。'],
                'Li Ming drinks coffee every day.',
                'Li Ming minum kopi setiap hari.',
              ),
              say(
                ['丽娜', '每', '个', '星期', '都', '去', '饭馆', '。'],
                'Rina goes to a restaurant every week.',
                'Rina pergi ke rumah makan setiap minggu.',
              ),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['我', '每', '天', '都', '喝', '一', '杯', '咖啡', '。'],
            'I drink a cup of coffee every day.',
            'Saya minum secangkir kopi setiap hari.',
          ),
          distractors: ['完', '个'],
        },
        {
          kind: K.NewWord,
          word: '洗',
          example: say(['我', '去', '洗', '杯子', '。'], "I'll go and wash the cups.", 'Saya akan mencuci cangkir.'),
        },
        {
          kind: K.NewWord,
          word: '洗手间',
          example: say(['洗手间', '在', '哪儿', '？'], 'Where is the restroom?', 'Toiletnya di mana?'),
        },
        { kind: K.ChooseMeaning, word: '洗手间', options: ['洗手间', '饭馆', '房间'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['请问', '，', '洗手间', '在', '哪儿', '？'],
            'Excuse me, where is the restroom?',
            'Permisi, toiletnya di mana?',
          ),
          options: [
            say(['在', '那边', '。'], 'Over there.', 'Di sebelah sana.'),
            say(['我', '吃', '完', '了', '。'], 'I have finished eating.', 'Saya sudah selesai makan.'),
            say(['我', '每', '天', '喝', '茶', '。'], 'I drink tea every day.', 'Saya minum teh setiap hari.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '每', '天', '都', '喝', '什么', '？'],
            'What do you drink every day?',
            'Kamu minum apa setiap hari?',
          ),
          options: [
            say(['我', '每', '天', '都', '喝', '茶', '。'], 'I drink tea every day.', 'Saya minum teh setiap hari.'),
            say(['我', '去', '洗手间', '。'], "I'm going to the restroom.", 'Saya mau ke toilet.'),
            say(['菜', '都', '吃', '完', '了', '。'], 'The dishes are all eaten up.', 'Makanannya sudah habis dimakan.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '洗', options: ['xī', 'xí', 'xǐ'] },
        {
          kind: K.Speak,
          sentence: say(
            ['菜', '都', '吃', '完', '了', '，', '我们', '回', '家', '吧', '。'],
            "The food is all gone. Let's go home.",
            'Makanannya sudah habis, ayo kita pulang.',
          ),
        },
        { kind: K.Write, word: '完', char: '完' },
        { kind: K.Match, words: ['完', '每', '洗', '洗手间', '杯子'] },
      ],
    },
    {
      id: 'hsk2-u7-l4',
      title: { en: 'Review: eating out', id: 'Ulangan: makan di luar' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '饭馆', options: ['饭馆', '洗手间', '商店'] },
        { kind: K.Listen, word: '咖啡', options: ['咖啡', '奶茶', '红茶'] },
        { kind: K.ChooseHanzi, word: '肉', options: ['肉', '鱼', '菜'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['肉', '多少', '钱', '？'],
            'How much is the meat? (looking at the menu)',
            'Dagingnya berapa? (melihat menu)',
          ),
          options: [
            say(
              ['肉', '五', '十', '块', '，', '鱼', '六', '十', '块', '。'],
              'Meat is 50 yuan, fish is 60 yuan.',
              'Daging 50 yuan, ikan 60 yuan.',
            ),
            say(['我', '喝', '完', '了', '。'], 'I have finished my drink.', 'Saya sudah selesai minum.'),
            say(['洗手间', '在', '那边', '。'], 'The restroom is over there.', 'Toiletnya di sebelah sana.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '家', '饭馆', '的', '鱼', '好', '好吃', '啊', '！'],
            'The fish at this restaurant is so tasty!',
            'Ikan di rumah makan ini enak sekali!',
          ),
          distractors: ['吗', '每'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '喜欢', '中国', '菜', '吗', '？'], 'Do you like Chinese food?', 'Kamu suka masakan Tiongkok?'),
          options: [
            say(
              ['喜欢', '，', '中国', '菜', '多', '好吃', '啊', '！'],
              'Yes, Chinese food is so tasty!',
              'Suka, masakan Tiongkok enak sekali!',
            ),
            say(['我', '去', '洗', '杯子', '。'], "I'll go and wash the cups.", 'Saya akan mencuci cangkir.'),
            say(['我', '每', '天', '都', '去', '学校', '。'], 'I go to school every day.', 'Saya pergi ke sekolah setiap hari.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['饭', '吃', '完', '了', '，', '我们', '一起', '回', '家', '吧', '。'],
            "We've finished eating. Let's go home together.",
            'Kita sudah selesai makan, ayo pulang bersama.',
          ),
          distractors: ['每', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['你', '每', '天', '都', '喝', '咖啡', '吗', '？'],
            'Do you drink coffee every day?',
            'Kamu minum kopi setiap hari?',
          ),
          options: [
            say(
              ['不', '，', '我', '喜欢', '喝', '红茶', '、', '绿茶', '什么', '的', '。'],
              'No, I like black tea, green tea and so on.',
              'Tidak, saya suka minum teh hitam, teh hijau, dan sebagainya.',
            ),
            say(['鱼', '都', '吃', '完', '了', '。'], 'The fish is all eaten.', 'Ikannya sudah habis dimakan.'),
            say(['我', '去', '洗手间', '。'], "I'm going to the restroom.", 'Saya mau ke toilet.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '鱼', options: ['yū', 'yú', 'yù'] },
        {
          kind: K.Speak,
          sentence: say(
            ['我们', '一起', '去', '饭馆', '吃', '鱼', '吧', '。'],
            "Let's go to a restaurant together and eat fish.",
            'Ayo kita pergi ke rumah makan bersama dan makan ikan.',
          ),
        },
        { kind: K.Write, word: '鱼', char: '鱼' },
        { kind: K.Match, words: ['鱼', '肉', '咖啡', '奶茶', '洗手间'] },
      ],
    },
  ],
};
