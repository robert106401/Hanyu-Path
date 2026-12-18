import { HSK3_U8_TEXT } from './hsk3-text/u8';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * HSK3_UNIT8 teaches clothes shopping: trying things on, size and fit,
 * comparing, swapping, shoes and coats, paying, and weights and small money
 * at the fruit market. Story: Rina and her sister go to the mall and then
 * buy fruit. Only 2025 HSK level 1–2 words, level 3 words planned for units
 * 1–7 and this unit's level 3 words appear; grammar cards name their 2025
 * syllabus numbers (160, 164, 183, 199, 221–225). All text is original.
 */
export const HSK3_UNIT8: Unit = {
  id: 'hsk3-u8',
  level: 3,
  title: { en: 'Clothes shopping', id: 'Belanja pakaian' },
  scene: {
    en: 'Try on clothes, compare sizes and prices, and pay at the shop and the market',
    id: 'Mencoba pakaian, membandingkan ukuran dan harga, lalu membayar di toko dan pasar',
  },
  goal: {
    en: 'I can try on clothes, compare sizes and prices, and pay in a shop or market.',
    id: 'Saya bisa mencoba pakaian, membandingkan ukuran dan harga, dan membayar di toko atau pasar.',
  },
  emblem: '衣',
  lessons: [
    {
      id: 'hsk3-u8-l1',
      title: { en: 'Trying on a shirt', id: 'Mencoba kemeja' },
      teaches: ['衬衫', '裙子', '上衣', '试', '大小', '合适'],
      exercises: [
        {
          kind: K.NewWord,
          word: '衬衫',
          example: say(['这', '件', '衬衫', '很', '漂亮', '。'], 'This shirt is very nice.', 'Kemeja ini bagus sekali.'),
        },
        {
          kind: K.NewWord,
          word: '裙子',
          example: say(['姐姐', '想', '买', '一', '条', '裙子', '。'], 'My sister wants to buy a skirt.', 'Kakak perempuan ingin membeli rok.'),
        },
        {
          kind: K.NewWord,
          word: '上衣',
          example: say(['丽娜', '穿', '红色', '的', '上衣', '。'], 'Rina is wearing a red top.', 'Rina memakai atasan merah.'),
        },
        { kind: K.ChooseMeaning, word: '裙子', options: ['裙子', '衬衫', '裤子'] },
        {
          kind: K.NewWord,
          word: '试',
          example: say(['我', '可以', '试', '一下', '吗', '？'], 'May I try it on?', 'Boleh saya coba?'),
        },
        { kind: K.Listen, word: '试', options: ['试', '十', '字'] },
        {
          kind: K.NewWord,
          word: '大小',
          example: say(['这', '件', '衬衫', '大小', '怎么样', '？'], 'How is the size of this shirt?', 'Bagaimana ukuran kemeja ini?'),
        },
        {
          kind: K.NewWord,
          word: '合适',
          example: say(['这', '条', '裙子', '很', '合适', '。'], 'This skirt fits well.', 'Rok ini sangat pas.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 183〕不 A 不 B "neither A nor B"', id: '〔三级 183〕不 A 不 B "tidak A tidak B"' },
            pattern: '不 + A + 不 + B',
            rule: {
              en: 'With two opposite adjectives, 不A不B means "neither too A nor too B", in other words just right.',
              id: 'Dengan dua kata sifat yang berlawanan, 不A不B berarti "tidak terlalu A dan tidak terlalu B", yaitu pas.',
            },
            examples: [
              say(
                ['这', '件', '上衣', '不', '大', '不', '小', '，', '很', '合适', '。'],
                "This top is neither big nor small. It fits well.",
                'Atasan ini tidak besar tidak kecil, pas sekali.',
              ),
              say(['今天', '不', '冷', '不', '热', '。'], "Today it's neither cold nor hot.", 'Hari ini tidak dingin tidak panas.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(
            ['这', '条', '裙子', '不', '大', '不', '小', '。'],
            'This skirt is neither big nor small.',
            'Rok ini tidak besar tidak kecil.',
          ),
          distractors: ['很', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['大小', '合适', '吗', '？'], 'Does the size fit?', 'Ukurannya pas?'),
          options: [
            say(['很', '合适', '，', '不', '大', '不', '小', '。'], "It fits well, neither big nor small.", 'Pas sekali, tidak besar tidak kecil.'),
            say(['我', '在', '学校', '。'], "I'm at school.", 'Saya di sekolah.'),
            say(['他', '是', '医生', '。'], 'He is a doctor.', 'Dia dokter.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '想', '试', '哪', '件', '？'], 'Which one do you want to try on?', 'Kamu mau coba yang mana?'),
          options: [
            say(['我', '想', '试', '这', '件', '衬衫', '。'], "I'd like to try this shirt.", 'Saya mau coba kemeja ini.'),
            say(['我', '吃', '饭', '了', '。'], "I've eaten.", 'Saya sudah makan.'),
            say(['明天', '星期', '五', '。'], 'Tomorrow is Friday.', 'Besok hari Jumat.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '试', options: ['shī', 'shí', 'shì'] },
        {
          kind: K.Speak,
          sentence: say(
            ['这', '件', '上衣', '不', '大', '不', '小', '，', '很', '合适', '。'],
            'This top is neither big nor small. It fits well.',
            'Atasan ini tidak besar tidak kecil, pas sekali.',
          ),
        },
        { kind: K.Write, word: '上衣', char: '衣' },
        { kind: K.Match, words: ['衬衫', '裙子', '上衣', '试', '合适'] },
      ],
    },
    {
      id: 'hsk3-u8-l2',
      title: { en: 'Which looks better?', id: 'Mana yang lebih bagus?' },
      teaches: ['比较', '更', '挺', '短', '难看', '选'],
      exercises: [
        {
          kind: K.NewWord,
          word: '比较',
          example: say(['这', '件', '比较', '贵', '。'], 'This one is rather expensive.', 'Yang ini agak mahal.'),
        },
        {
          kind: K.NewWord,
          word: '更',
          example: say(['那', '件', '更', '漂亮', '。'], 'That one is even prettier.', 'Yang itu lebih cantik.'),
        },
        {
          kind: K.NewWord,
          word: '挺',
          example: say(['这', '条', '裙子', '挺', '好看', '的', '。'], 'This skirt looks pretty good.', 'Rok ini lumayan bagus.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 164〕比较、更、挺、有些、还', id: '〔三级 164〕比较、更、挺、有些、还' },
            pattern: '比较 / 挺 / 有些 / 更 / 还 + adjective',
            rule: {
              en: '比较 = rather; 挺……的 = quite (spoken); 有些 = a little, like 有点儿; 更 and 还 = even more, used when comparing.',
              id: '比较 = agak; 挺……的 = lumayan (lisan); 有些 = sedikit, seperti 有点儿; 更 dan 还 = lebih lagi, dipakai saat membandingkan.',
            },
            examples: [
              say(['这', '件', '衬衫', '挺', '好看', '的', '。'], 'This shirt looks quite good.', 'Kemeja ini lumayan bagus.'),
              say(['那', '件', '比较', '贵', '，', '也', '有些', '大', '。'], 'That one is rather expensive and a bit big too.', 'Yang itu agak mahal, juga sedikit besar.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '更', options: ['更', '挺', '比较'] },
        {
          kind: K.NewWord,
          word: '短',
          example: say(['这', '条', '裙子', '有点儿', '短', '。'], 'This skirt is a bit short.', 'Rok ini agak pendek.'),
        },
        {
          kind: K.NewWord,
          word: '难看',
          example: say(['这', '个', '颜色', '有点儿', '难看', '。'], "This colour doesn't look nice.", 'Warna ini agak jelek.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 221〕A 比 B + 更/还 + adjective', id: '〔三级 221〕A 比 B + 更/还 + kata sifat' },
            pattern: 'A + 比 + B + 更 / 还 + adjective',
            rule: {
              en: 'Add 更 or 还 before the adjective to say A is "even more" so than B. Never put 很 there.',
              id: 'Tambahkan 更 atau 还 sebelum kata sifat untuk berkata A "lebih … lagi" daripada B. Jangan pakai 很 di situ.',
            },
            examples: [
              say(['红色', '的', '比', '白色', '的', '更', '好看', '。'], 'The red one looks even better than the white one.', 'Yang merah lebih bagus daripada yang putih.'),
              say(['这', '条', '裙子', '比', '那', '条', '还', '短', '。'], 'This skirt is even shorter than that one.', 'Rok ini lebih pendek lagi daripada yang itu.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '选',
          example: say(['你', '选', '哪', '件', '？'], 'Which one do you pick?', 'Kamu pilih yang mana?'),
        },
        {
          kind: K.Build,
          sentence: say(['这', '件', '比', '那', '件', '更', '好看', '。'], 'This one looks even better than that one.', 'Yang ini lebih bagus daripada yang itu.'),
          distractors: ['很', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['红色', '的', '和', '白色', '的', '，', '你', '选', '哪', '个', '？'],
            'The red one or the white one, which do you pick?',
            'Yang merah dan yang putih, kamu pilih yang mana?',
          ),
          options: [
            say(['我', '选', '红色', '的', '，', '红色', '的', '更', '好看', '。'], 'I pick the red one. It looks even better.', 'Saya pilih yang merah, lebih bagus.'),
            say(['我', '去', '学校', '。'], "I'm going to school.", 'Saya pergi ke sekolah.'),
            say(['今天', '星期', '一', '。'], 'Today is Monday.', 'Hari ini hari Senin.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '条', '裙子', '怎么样', '？'], 'How is this skirt?', 'Bagaimana rok ini?'),
          options: [
            say(['挺', '好看', '的', '，', '但是', '有点儿', '短', '。'], "It looks quite good, but it's a bit short.", 'Lumayan bagus, tapi agak pendek.'),
            say(['我', '叫', '丽娜', '。'], 'My name is Rina.', 'Nama saya Rina.'),
            say(['我', '家', '有', '五', '口', '人', '。'], 'There are five people in my family.', 'Keluarga saya ada lima orang.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '短', options: ['duān', 'duǎn', 'duàn'] },
        {
          kind: K.Speak,
          sentence: say(['红色', '的', '比', '白色', '的', '更', '好看', '。'], 'The red one looks even better than the white one.', 'Yang merah lebih bagus daripada yang putih.'),
        },
        { kind: K.Write, word: '更', char: '更' },
        { kind: K.Match, words: ['比较', '更', '挺', '短', '难看'] },
      ],
    },
    {
      id: 'hsk3-u8-l3',
      title: { en: 'Just the same as yours', id: 'Sama dengan punyamu' },
      teaches: ['一样', '旧', '换', '别的', '短裤', '选择'],
      exercises: [
        {
          kind: K.NewWord,
          word: '一样',
          example: say(['我', '的', '衬衫', '和', '你', '的', '一样', '。'], 'My shirt is the same as yours.', 'Kemeja saya sama dengan punyamu.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 222、223〕A 跟 B 一样（+ adjective）', id: '〔三级 222、223〕A 跟 B 一样（+ kata sifat）' },
            pattern: 'A + 跟 / 和 + B + 一样（+ adjective）',
            rule: {
              en: 'A跟B一样 says A and B are the same. Add an adjective after 一样 to say in what way.',
              id: 'A跟B一样 berarti A dan B sama. Tambahkan kata sifat setelah 一样 untuk menyebut samanya dalam hal apa.',
            },
            examples: [
              say(['这', '件', '跟', '那', '件', '一样', '。'], 'This one is the same as that one.', 'Yang ini sama dengan yang itu.'),
              say(['姐姐', '跟', '妈妈', '一样', '高', '。'], 'My sister is as tall as Mum.', 'Kakak perempuan sama tinggi dengan Ibu.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '旧',
          example: say(['我', '的', '上衣', '有点儿', '旧', '了', '。'], 'My top is getting a bit old.', 'Atasan saya sudah agak usang.'),
        },
        {
          kind: K.NewWord,
          word: '换',
          example: say(['我', '想', '换', '一', '件', '。'], "I'd like to change it for another.", 'Saya mau tukar dengan yang lain.'),
        },
        {
          kind: K.NewWord,
          word: '别的',
          example: say(['有', '别的', '颜色', '吗', '？'], 'Do you have other colours?', 'Ada warna lain?'),
        },
        { kind: K.ChooseHanzi, word: '别的', options: ['别的', '一样', '换'] },
        {
          kind: K.NewWord,
          word: '短裤',
          example: say(['弟弟', '喜欢', '穿', '短裤', '。'], 'My little brother likes wearing shorts.', 'Adik laki-laki suka memakai celana pendek.'),
        },
        {
          kind: K.NewWord,
          word: '选择',
          example: say(['你', '选择', '哪', '个', '颜色', '？'], 'Which colour do you choose?', 'Kamu memilih warna apa?'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 224〕A 不比 B + adjective', id: '〔三级 224〕A 不比 B + kata sifat' },
            pattern: 'A + 不比 + B + adjective',
            rule: {
              en: 'A不比B贵 means A is not more expensive than B: about the same, or less. It often answers what someone else just said.',
              id: 'A不比B贵 berarti A tidak lebih mahal daripada B: kira-kira sama atau lebih murah. Sering dipakai untuk menjawab ucapan orang lain.',
            },
            examples: [
              say(['这', '件', '不', '比', '那', '件', '贵', '。'], "This one isn't more expensive than that one.", 'Yang ini tidak lebih mahal daripada yang itu.'),
              say(['我', '的', '衬衫', '不', '比', '你', '的', '旧', '。'], "My shirt isn't older than yours.", 'Kemeja saya tidak lebih usang daripada punyamu.'),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 199〕X 什么（啊）"what do you mean, X?"', id: '〔三级 199〕X 什么（啊）"X apanya?"' },
            pattern: 'word + 什么（啊）',
            rule: {
              en: "Repeat the other person's word and add 什么啊 to disagree with it in a friendly, lively way.",
              id: 'Ulangi kata lawan bicara lalu tambahkan 什么啊 untuk membantahnya dengan santai.',
            },
            examples: [
              say(['旧', '什么', '啊', '，', '这', '是', '新', '的', '！'], "What do you mean old? It's new!", 'Usang apanya, ini baru!'),
              say(['贵', '什么', '啊', '，', '很', '便宜', '！'], "Expensive? It's cheap!", 'Mahal apanya, murah sekali!'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '的', '短裤', '跟', '哥哥', '的', '一样', '。'], 'My shorts are the same as my brother’s.', 'Celana pendek saya sama dengan punya kakak.'),
          distractors: ['比', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '的', '衬衫', '旧', '了', '吧', '？'], 'Your shirt is old, isn’t it?', 'Kemejamu sudah usang, ya?'),
          options: [
            say(['旧', '什么', '啊', '，', '这', '是', '新', '的', '！'], "What do you mean old? It's new!", 'Usang apanya, ini baru!'),
            say(['我', '想', '喝', '水', '。'], "I'd like some water.", 'Saya mau minum air.'),
            say(['他', '在', '家', '。'], 'He is at home.', 'Dia di rumah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['有', '别的', '颜色', '吗', '？'], 'Are there other colours?', 'Ada warna lain?'),
          options: [
            say(['有', '，', '还', '有', '白色', '和', '黑色', '。'], 'Yes, there are also white and black.', 'Ada, masih ada putih dan hitam.'),
            say(['我', '不', '认识', '他', '。'], "I don't know him.", 'Saya tidak kenal dia.'),
            say(['明天', '下雨', '。'], 'It will rain tomorrow.', 'Besok hujan.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '旧', options: ['jiū', 'jiú', 'jiù'] },
        {
          kind: K.Speak,
          sentence: say(['这', '件', '跟', '那', '件', '一样', '。'], 'This one is the same as that one.', 'Yang ini sama dengan yang itu.'),
        },
        { kind: K.Write, word: '旧', char: '旧' },
        { kind: K.Match, words: ['一样', '旧', '换', '别的', '短裤'] },
      ],
    },
    {
      id: 'hsk3-u8-l4',
      title: { en: 'New shoes, warm coat', id: 'Sepatu baru, mantel hangat' },
      teaches: ['鞋', '双', '大衣', '一共', '满意'],
      exercises: [
        {
          kind: K.NewWord,
          word: '鞋',
          example: say(['我', '的', '鞋', '旧', '了', '。'], 'My shoes are worn out.', 'Sepatu saya sudah usang.'),
        },
        {
          kind: K.NewWord,
          word: '双',
          example: say(['我', '想', '买', '一', '双', '鞋', '。'], 'I want to buy a pair of shoes.', 'Saya ingin membeli sepasang sepatu.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 160〕Measure word 双 "pair"', id: '〔三级 160〕Kata satuan 双 "pasang"' },
            pattern: 'number + 双 + noun',
            rule: {
              en: '双 counts things that come in twos, like shoes.',
              id: '双 menghitung benda yang berpasangan, seperti sepatu.',
            },
            examples: [
              say(['妈妈', '给', '我', '买', '了', '一', '双', '鞋', '。'], 'Mum bought me a pair of shoes.', 'Ibu membelikan saya sepasang sepatu.'),
              say(['这', '双', '鞋', '多少', '钱', '？'], 'How much is this pair of shoes?', 'Sepasang sepatu ini berapa?'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '大衣',
          example: say(['北京', '很', '冷', '，', '要', '穿', '大衣', '。'], 'Beijing is cold; you need a coat.', 'Beijing dingin, harus pakai mantel.'),
        },
        { kind: K.Listen, word: '大衣', options: ['大衣', '大家', '大学'] },
        {
          kind: K.NewWord,
          word: '一共',
          example: say(['一共', '多少', '钱', '？'], 'How much altogether?', 'Semuanya berapa?'),
        },
        {
          kind: K.NewWord,
          word: '满意',
          example: say(['姐姐', '对', '这', '件', '大衣', '很', '满意', '。'], 'My sister is pleased with this coat.', 'Kakak perempuan puas dengan mantel ini.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 225〕A 比 B + 多/少/早/晚 + verb + amount', id: '〔三级 225〕A 比 B + 多/少/早/晚 + kata kerja + jumlah' },
            pattern: 'A + 比 + B + 多 / 少 / 早 / 晚 + verb + amount',
            rule: {
              en: 'Put 多, 少, 早 or 晚 before the verb and the amount after it to say by how much A differs from B.',
              id: 'Letakkan 多, 少, 早, atau 晚 sebelum kata kerja dan jumlahnya sesudahnya untuk menyebut selisih A dan B.',
            },
            examples: [
              say(['姐姐', '比', '我', '多', '买', '了', '两', '件', '。'], 'My sister bought two more than me.', 'Kakak membeli dua potong lebih banyak dari saya.'),
              say(['我', '比', '丽娜', '早', '来', '了', '十', '分钟', '。'], 'I came ten minutes earlier than Rina.', 'Saya datang sepuluh menit lebih awal dari Rina.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['姐姐', '比', '我', '多', '买', '了', '一', '双', '鞋', '。'], 'My sister bought one more pair of shoes than me.', 'Kakak membeli sepasang sepatu lebih banyak dari saya.'),
          distractors: ['更', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['一共', '多少', '钱', '？'], 'How much is it altogether?', 'Semuanya berapa?'),
          options: [
            say(['一共', '三', '百', '五', '十', '块', '。'], '350 yuan altogether.', 'Semuanya 350 yuan.'),
            say(['我', '穿', '大衣', '。'], "I'm wearing a coat.", 'Saya memakai mantel.'),
            say(['鞋', '在', '门口', '。'], 'The shoes are by the door.', 'Sepatunya di depan pintu.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '对', '新', '鞋', '满意', '吗', '？'], 'Are you happy with your new shoes?', 'Kamu puas dengan sepatu baru?'),
          options: [
            say(['很', '满意', '，', '大小', '很', '合适', '。'], 'Very happy, the size fits well.', 'Puas sekali, ukurannya pas.'),
            say(['我', '是', '学生', '。'], 'I am a student.', 'Saya pelajar.'),
            say(['明天', '见', '！'], 'See you tomorrow!', 'Sampai besok!'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '鞋', options: ['xiē', 'xié', 'xiě'] },
        {
          kind: K.Speak,
          sentence: say(['我', '想', '买', '一', '双', '鞋', '。'], 'I want to buy a pair of shoes.', 'Saya ingin membeli sepasang sepatu.'),
        },
        { kind: K.Write, word: '双', char: '双' },
        { kind: K.Match, words: ['鞋', '双', '大衣', '一共', '满意'] },
      ],
    },
    {
      id: 'hsk3-u8-l5',
      title: { en: 'At the fruit market', id: 'Di pasar buah' },
      teaches: ['斤', '公斤', '毛', '角'],
      exercises: [
        {
          kind: K.NewWord,
          word: '斤',
          example: say(['苹果', '多少', '钱', '一', '斤', '？'], 'How much is a jin of apples?', 'Apel berapa per jin?'),
        },
        {
          kind: K.NewWord,
          word: '公斤',
          example: say(['一', '公斤', '是', '两', '斤', '。'], 'One kilogram is two jin.', 'Satu kilogram sama dengan dua jin.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 160〕Measure words 斤、公斤', id: '〔三级 160〕Kata satuan 斤、公斤' },
            pattern: 'number + 斤 / 公斤 (+ noun)',
            rule: {
              en: 'In Chinese markets fruit and vegetables are sold by the 斤 (500 g). 公斤 is a kilogram, also used for body weight.',
              id: 'Di pasar Tiongkok buah dan sayur dijual per 斤 (500 g). 公斤 adalah kilogram, juga dipakai untuk berat badan.',
            },
            examples: [
              say(['我', '买', '两', '斤', '苹果', '。'], "I'll buy two jin of apples.", 'Saya beli dua jin apel.'),
              say(['弟弟', '有', '四', '十', '公斤', '。'], 'My little brother weighs 40 kilograms.', 'Berat adik laki-laki 40 kilogram.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '斤', options: ['斤', '公斤', '块'] },
        {
          kind: K.NewWord,
          word: '毛',
          example: say(['一', '块', '是', '十', '毛', '。'], 'One kuai is ten mao.', 'Satu kuai sama dengan sepuluh mao.'),
        },
        {
          kind: K.NewWord,
          word: '角',
          example: say(['一', '元', '是', '十', '角', '。'], 'One yuan is ten jiao.', 'Satu yuan sama dengan sepuluh jiao.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 160〕Money: 块/元、毛/角', id: '〔三级 160〕Uang: 块/元、毛/角' },
            pattern: 'number + 块 + number + 毛',
            rule: {
              en: 'People say 块 and 毛; prices are written with 元 and 角. One 块 = ten 毛.',
              id: 'Dalam percakapan orang memakai 块 dan 毛; harga tertulis memakai 元 dan 角. Satu 块 = sepuluh 毛.',
            },
            examples: [
              say(['苹果', '六', '块', '五', '毛', '一', '斤', '。'], 'Apples are 6.50 a jin.', 'Apel 6,50 per jin.'),
              say(['写', '的', '时候', '写', '角', '，', '说', '的', '时候', '说', '毛', '。'], 'Write 角 when writing; say 毛 when speaking.', 'Saat menulis pakai 角, saat bicara pakai 毛.'),
            ],
          },
        },
        { kind: K.Listen, word: '毛', options: ['毛', '猫', '面'] },
        {
          kind: K.Build,
          sentence: say(['苹果', '六', '块', '五', '毛', '一', '斤', '。'], 'Apples are 6.50 a jin.', 'Apel 6,50 per jin.'),
          distractors: ['双', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['苹果', '八', '块', '一', '斤', '。'], 'Apples are 8 kuai a jin.', 'Apel 8 kuai per jin.'),
          options: [
            say(['太', '贵', '了', '，', '七', '块', '可以', '吗', '？'], "That's too expensive. Is 7 OK?", 'Terlalu mahal, 7 kuai boleh?'),
            say(['我', '不', '喜欢', '红色', '。'], "I don't like red.", 'Saya tidak suka merah.'),
            say(['我', '的', '鞋', '旧', '了', '。'], 'My shoes are worn out.', 'Sepatu saya sudah usang.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '买', '了', '几', '斤', '？'], 'How many jin did you buy?', 'Kamu beli berapa jin?'),
          options: [
            say(['我', '买', '了', '三', '斤', '苹果', '。'], 'I bought three jin of apples.', 'Saya beli tiga jin apel.'),
            say(['他', '是', '我', '朋友', '。'], 'He is my friend.', 'Dia teman saya.'),
            say(['我', '在', '家', '。'], "I'm at home.", 'Saya di rumah.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '角', options: ['jiāo', 'jiǎo', 'jiào'] },
        {
          kind: K.Speak,
          sentence: say(['我', '买', '两', '斤', '苹果', '。'], "I'll buy two jin of apples.", 'Saya beli dua jin apel.'),
        },
        { kind: K.Write, word: '斤', char: '斤' },
        { kind: K.Match, words: ['斤', '公斤', '毛', '角', '苹果'] },
      ],
    },
    HSK3_U8_TEXT,
    {
      id: 'hsk3-u8-l6',
      title: { en: 'Review: clothes shopping', id: 'Ulangan: belanja pakaian' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '大小', options: ['大小', '合适', '一样'] },
        { kind: K.Listen, word: '衬衫', options: ['衬衫', '裙子', '上衣'] },
        { kind: K.ChooseHanzi, word: '选择', options: ['选择', '选', '别的'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['这', '件', '大衣', '有点儿', '大', '。'], 'This coat is a bit big.', 'Mantel ini agak besar.'),
          options: [
            say(['我们', '换', '一', '件', '小', '的', '吧', '。'], "Let's change it for a smaller one.", 'Ayo kita tukar dengan yang lebih kecil.'),
            say(['苹果', '八', '块', '一', '斤', '。'], 'Apples are 8 kuai a jin.', 'Apel 8 kuai per jin.'),
            say(['我', '喜欢', '喝', '茶', '。'], 'I like tea.', 'Saya suka minum teh.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(
            ['昨天', '我', '和', '姐姐', '去', '商场', '买', '了', '一', '件', '大衣', '。'],
            'Yesterday my sister and I went to the mall and bought a coat.',
            'Kemarin saya dan kakak pergi ke mal dan membeli sebuah mantel.',
          ),
          distractors: ['双', '吗'],
        },
        { kind: K.ChooseMeaning, word: '挺', options: ['挺', '难看', '旧'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['这', '两', '件', '衬衫', '，', '哪', '件', '贵', '？'], 'Of these two shirts, which one is more expensive?', 'Dua kemeja ini, mana yang lebih mahal?'),
          options: [
            say(['白色', '的', '不', '比', '红色', '的', '贵', '，', '一样', '贵', '。'], "The white one isn't more expensive than the red one; they cost the same.", 'Yang putih tidak lebih mahal dari yang merah, harganya sama.'),
            say(['我', '买', '了', '一', '双', '鞋', '。'], 'I bought a pair of shoes.', 'Saya membeli sepasang sepatu.'),
            say(['他', '在', '商场', '。'], 'He is at the mall.', 'Dia di mal.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['这', '条', '短裤', '比', '那', '条', '还', '短', '。'], 'These shorts are even shorter than those.', 'Celana pendek ini lebih pendek lagi daripada yang itu.'),
          distractors: ['很', '一样'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '对', '这', '条', '裙子', '满意', '吗', '？'], 'Are you happy with this skirt?', 'Kamu puas dengan rok ini?'),
          options: [
            say(['不', '太', '满意', '，', '颜色', '有点儿', '难看', '。'], "Not really; the colour doesn't look nice.", 'Kurang puas, warnanya agak jelek.'),
            say(['一', '公斤', '是', '两', '斤', '。'], 'One kilogram is two jin.', 'Satu kilogram sama dengan dua jin.'),
            say(['我', '叫', '李明', '。'], 'My name is Li Ming.', 'Nama saya Li Ming.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '一共', options: ['一共', '一样', '一起'] },
        { kind: K.Tone, word: '换', options: ['huān', 'huán', 'huàn'] },
        {
          kind: K.Speak,
          sentence: say(['我', '可以', '试', '一下', '这', '双', '鞋', '吗', '？'], 'May I try on this pair of shoes?', 'Boleh saya coba sepasang sepatu ini?'),
        },
        { kind: K.Write, word: '鞋', char: '鞋' },
        { kind: K.Match, words: ['衬衫', '裙子', '鞋', '大衣', '短裤'] },
      ],
    },
  ],
};
