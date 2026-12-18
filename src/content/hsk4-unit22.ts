import { Character, ExerciseKind as K, type Sentence, type Token, type Unit, type Passage } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** U22_TEXT is the short text of the unit's reading & writing lesson. */
const U22_TEXT: Passage = {
  title: { en: 'A purse comes back', id: 'Dompet yang kembali' },
  lines: [
    { sentence: say(['星期天', '下午', '，', '丽娜', '坐', '公共', '汽车', '去', '朋友', '家', '。'], 'On Sunday afternoon Rina took the bus to a friend\'s home.', 'Minggu sore Rina naik bus ke rumah temannya.') },
    { sentence: say(['车', '上', '人', '很', '多', '，', '她', '一直', '站_stand', '着', '看', '手机', '。'], 'The bus was crowded, and she stood looking at her phone the whole way.', 'Busnya penuh, dan dia terus berdiri sambil melihat ponsel.') },
    { sentence: say(['下', '车', '以后', '，', '她', '忽然', '发现', '自己', '的', '钱', '包', '不见', '了', '。'], 'After getting off, she suddenly found her purse was gone.', 'Setelah turun, dia tiba-tiba sadar dompetnya hilang.') },
    { sentence: say(['钱', '包', '里', '有', '她', '的', '银行卡', '和', '护照', '，', '她', '吃惊', '得', '差点儿', '哭', '了', '。'], 'Her bank card and passport were in it. She was so shocked she nearly cried.', 'Di dalamnya ada kartu bank dan paspornya. Dia kaget sampai hampir menangis.') },
    { sentence: say(['她', '怀疑', '钱', '包', '是', '在', '车', '上', '被', '人', '拿', '走', '的', '，', '恐怕', '找', '不', '回来', '了', '。'], 'She suspected someone had taken it on the bus and feared she would never get it back.', 'Dia curiga dompetnya diambil orang di bus dan khawatir tidak akan kembali.') },
    { sentence: say(['她', '很', '后悔', '，', '在', '车', '上', '应该', '把', '钱', '包', '放', '好', '。'], 'She regretted it: she should have put her purse away safely on the bus.', 'Dia menyesal, seharusnya dompetnya disimpan baik-baik di bus.') },
    { sentence: say(['后来', '她', '让', '自己', '冷静', '下来', '，', '给', '警察', '打', '了', '电话', '。'], 'Then she made herself calm down and phoned the police.', 'Lalu dia menenangkan diri dan menelepon polisi.') },
    { sentence: say(['警察', '问', '了', '她', '很', '多', '情况', '，', '让', '她', '别', '着急', '。'], 'The police officer asked her a lot about what happened and told her not to worry.', 'Polisi bertanya banyak tentang kejadiannya dan menyuruhnya tidak panik.') },
    { sentence: say(['一', '个', '小时', '以后', '，', '警察', '打', '来', '电话', '，', '说', '她', '的', '钱', '包', '找', '到', '了', '。'], 'An hour later the police called to say her purse had been found.', 'Satu jam kemudian polisi menelepon, bilang dompetnya sudah ditemukan.') },
    { sentence: say(['原来', '钱', '包', '掉', '在', '了', '车', '上', '，', '一', '个', '坐', '车', '的', '人', '把', '它', '给', '了', '司机', '。'], 'It turned out the purse had dropped on the bus, and a passenger had handed it to the driver.', 'Ternyata dompet itu jatuh di bus, dan seorang penumpang menyerahkannya ke sopir.') },
    { sentence: say(['丽娜', '没有', '想', '到', '事情', '竟然', '这么', '巧', '，', '她', '觉得', '北京', '的', '人', '真', '好', '。'], 'Rina never expected things to turn out so luckily. She thought people in Beijing were really kind.', 'Rina tak menyangka kebetulannya begitu pas. Dia merasa orang Beijing sangat baik.') },
  ],
};

/** U22_TALK is the dialogue learners only hear in the reading & writing lesson. */
const U22_TALK: Passage = {
  title: { en: 'Telling Li Ming', id: 'Bercerita kepada Li Ming' },
  lines: [
    { speaker: Character.Li, sentence: say(['丽娜', '，', '听说', '你', '昨天', '把', '钱', '包', '弄', '丢', '了', '？'], 'Rina, I heard you lost your purse yesterday?', 'Rina, katanya kemarin dompetmu hilang?') },
    { speaker: Character.Rina, sentence: say(['是', '啊', '，', '我', '当时', '吃惊', '极', '了', '，', '怎么', '都', '找', '不', '到', '。'], 'Yes. I was terribly shocked; I couldn\'t find it anywhere.', 'Iya. Waktu itu aku kaget sekali, dicari ke mana pun tidak ketemu.') },
    { speaker: Character.Li, sentence: say(['你', '怎么', '没有', '给', '我', '打电话', '？'], 'Why didn\'t you call me?', 'Kenapa tidak meneleponku?') },
    { speaker: Character.Rina, sentence: say(['我', '太', '着急', '了', '，', '只好', '先', '给', '警察', '打电话', '。'], 'I was too worried, so the only thing I could do was call the police first.', 'Aku terlalu panik, jadi terpaksa menelepon polisi dulu.') },
    { speaker: Character.Li, sentence: say(['后来', '呢', '？'], 'And then?', 'Lalu?') },
    { speaker: Character.Rina, sentence: say(['后来', '警察', '告诉', '我', '，', '有', '人', '把', '钱', '包', '给', '了', '司机', '。'], 'Then the police told me someone had handed my purse to the driver.', 'Lalu polisi bilang ada orang yang menyerahkan dompetku ke sopir.') },
    { speaker: Character.Li, sentence: say(['太', '好', '了', '！', '钱', '包', '里', '的', '东西', '都', '在', '吗', '？'], 'Great! Was everything in your purse still there?', 'Bagus! Isinya masih lengkap?') },
    { speaker: Character.Rina, sentence: say(['都', '在', '，', '一点儿', '都', '没有', '少', '。', '下', '次', '我', '一定', '把', '钱', '包', '放', '好', '。'], 'All there, nothing missing. Next time I\'ll definitely put my purse away safely.', 'Lengkap, tidak ada yang kurang. Lain kali aku pasti menyimpannya baik-baik.') },
  ],
};
/**
 * HSK4_UNIT22 teaches mishaps and asking for help with 2025 level 1–3 words,
 * level-4 words planned for units 1–21 and this unit's level-4 words.
 * Grammar: 〔四级 300〕主语+把+宾语+动词+了, 〔四级 303〕主语+叫/让+宾语+动词+其他成分,
 * 〔四级 256〕也许、恐怕, 〔四级 255〕却, 〔四级 282〕怎么都/也+不/没…….
 * Story: Rina loses her purse on the bus and nearly cries; a police officer helps
 * and it turns out a passenger handed it in. All text is original.
 */
export const HSK4_UNIT22: Unit = {
  id: 'hsk4-u22',
  level: 4,
  title: { en: 'Mishaps & asking for help', id: 'Musibah & minta tolong' },
  scene: {
    en: 'Rina loses her purse on the bus and asks the police for help',
    id: 'Rina kehilangan dompet di bus dan minta tolong polisi',
  },
  goal: {
    en: 'I can report something lost to the police and ask for help.',
    id: 'Saya bisa melaporkan barang hilang ke polisi dan meminta bantuan.',
  },
  emblem: '警察',
  lessons: [
    {
      id: 'hsk4-u22-l1',
      title: { en: 'Where did my purse go?', id: 'Dompetku ke mana?' },
      teaches: ['掉', '弄', '忽然', '原来', '竟然', '吃惊'],
      exercises: [
        {
          kind: K.NewWord,
          word: '忽然',
          example: say(
            ['在', '公交车', '上', '，', '丽娜', '忽然', '发现', '包', '开', '了', '。'],
            'On the bus, Rina suddenly noticed her bag was open.',
            'Di bus, Rina tiba-tiba sadar tasnya terbuka.',
          ),
        },
        {
          kind: K.NewWord,
          word: '掉',
          example: say(['你', '的', '手机', '掉', '在', '地_di', '上', '了', '。'], 'Your phone has fallen on the ground.', 'Ponselmu jatuh ke lantai.'),
        },
        { kind: K.Listen, word: '掉', options: ['掉', '到', '跳'] },
        {
          kind: K.NewWord,
          word: '弄',
          example: say(['我', '把', '钱', '包', '弄', '丢', '了', '！'], 'I have lost my purse!', 'Dompet saya hilang!'),
        },
        {
          kind: K.NewWord,
          word: '竟然',
          example: say(
            ['钱', '包', '里', '的', '钱', '竟然', '都', '没有', '了', '。'],
            'To her surprise, all the money in the purse was gone.',
            'Ternyata semua uang di dompet sudah tidak ada.',
          ),
        },
        {
          kind: K.NewWord,
          word: '吃惊',
          example: say(['听', '到', '这个', '消息', '，', '大家', '都', '很', '吃惊', '。'], 'Everyone was shocked to hear the news.', 'Semua orang kaget mendengar berita ini.'),
        },
        { kind: K.ChooseMeaning, word: '吃惊', options: ['吃惊', '忽然', '着急'] },
        {
          kind: K.NewWord,
          word: '原来',
          example: say(
            ['原来', '钱', '包', '掉', '在', '车', '上', '了', '。'],
            'So it turns out the purse had dropped in the bus.',
            'Ternyata dompetnya jatuh di dalam bus.',
          ),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 300〕 把 + object + verb + 了', id: '〔四级 300〕 把 + objek + kata kerja + 了' },
            pattern: 'subject + 把 + object + verb (+ result) + 了',
            rule: {
              en: 'Use 把 to put the object before the verb and say what happened to it; 了 at the end shows it has already happened: 我把钱包弄丢了 "I have lost my purse", 他把手机忘了 "he forgot his phone".',
              id: 'Pakai 把 untuk menaruh objek sebelum kata kerja dan menyatakan apa yang terjadi padanya; 了 di akhir menunjukkan sudah terjadi: 我把钱包弄丢了 "dompet saya hilang", 他把手机忘了 "dia lupa ponselnya".',
            },
            examples: [
              say(['我', '把', '银行卡', '弄', '丢', '了', '。'], 'I have lost my bank card.', 'Kartu bank saya hilang.'),
              say(['李明', '把', '护照', '忘', '了', '。'], 'Li Ming forgot his passport.', 'Li Ming lupa paspornya.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['丽娜', '把', '钱', '包', '弄', '丢', '了', '。'], 'Rina has lost her purse.', 'Dompet Rina hilang.'),
          distractors: ['被', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['我', '的', '钱', '包', '呢', '？'], 'Where is my purse?', 'Dompet saya mana?'),
          options: [
            say(['原来', '它', '掉', '在', '座位', '下面', '了', '。'], 'Look, it has fallen under the seat.', 'Ternyata jatuh di bawah kursi.'),
            say(['我', '喜欢', '这', '本', '书', '。'], 'I like this book.', 'Saya suka buku ini.'),
            say(['今天', '很', '热', '。'], 'It is hot today.', 'Hari ini panas.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '忽然', options: ['hūrán', 'húrán', 'hūràn'] },
        {
          kind: K.Speak,
          sentence: say(['我', '把', '钱', '包', '弄', '丢', '了', '！'], 'I have lost my purse!', 'Dompet saya hilang!'),
        },
        { kind: K.Write, word: '掉', char: '掉' },
        { kind: K.Match, words: ['掉', '弄', '忽然', '竟然', '原来'] },
      ],
    },
    {
      id: 'hsk4-u22-l2',
      title: { en: 'Calling the police', id: 'Memanggil polisi' },
      teaches: ['警察', '喊', '冷静', '情况', '只好'],
      exercises: [
        {
          kind: K.NewWord,
          word: '喊',
          example: say(['丽娜', '大', '声', '喊', '，', '我', '的', '钱', '包', '呢', '？'], 'Rina shouted, "Where is my purse?"', 'Rina berteriak, "Dompet saya mana?"'),
        },
        {
          kind: K.NewWord,
          word: '警察',
          example: say(['有', '问题', '可以', '找', '警察', '。'], 'If there is a problem, you can go to the police.', 'Kalau ada masalah, bisa cari polisi.'),
        },
        { kind: K.ChooseMeaning, word: '警察', options: ['警察', '司机', '医生'] },
        {
          kind: K.NewWord,
          word: '冷静',
          example: say(['你', '先', '冷静', '一下', '，', '别', '着急', '。'], 'Calm down first, don’t panic.', 'Tenangkan dirimu dulu, jangan panik.'),
        },
        {
          kind: K.NewWord,
          word: '情况',
          example: say(['请', '你', '说', '一下', '当时', '的', '情况', '。'], 'Please tell me what happened at the time.', 'Tolong ceritakan keadaan waktu itu.'),
        },
        { kind: K.Listen, word: '情况', options: ['情况', '请客', '经过'] },
        {
          kind: K.NewWord,
          word: '只好',
          example: say(['手机', '也', '没有', '电', '了', '，', '她', '只好', '去', '找', '警察', '。'], 'Her phone was dead too, so she had no choice but to find a police officer.', 'Ponselnya juga habis baterai, jadi dia terpaksa mencari polisi.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 303〕 叫 / 让 in passive sentences', id: '〔四级 303〕 叫 / 让 dalam kalimat pasif' },
            pattern: 'thing + 叫 / 让 + doer + verb + more',
            rule: {
              en: 'Like 被, 叫 and 让 can mark the doer in a passive sentence, mostly in speech. The verb needs something after it, such as 走了 or 坏了: 我的钱包让人拿走了 "my purse was taken by someone".',
              id: 'Seperti 被, 叫 dan 让 bisa menandai pelaku dalam kalimat pasif, terutama dalam percakapan. Kata kerjanya perlu tambahan di belakang, seperti 走了 atau 坏了: 我的钱包让人拿走了 "dompet saya diambil orang".',
            },
            examples: [
              say(['我', '的', '钱', '包', '让', '人', '拿', '走', '了', '。'], 'My purse was taken by someone.', 'Dompet saya diambil orang.'),
              say(['自行车', '叫', '弟弟', '骑', '坏', '了', '。'], 'The bike was broken by my younger brother riding it.', 'Sepedanya rusak dipakai adik.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '的', '钱', '包', '让', '人', '拿', '走', '了', '。'], 'My purse was taken by someone.', 'Dompet saya diambil orang.'),
          distractors: ['把', '吧'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['警察', '问', '你', '什么', '了', '？'], 'What did the police officer ask you?', 'Polisi tanya apa ke kamu?'),
          options: [
            say(['我', '今天', '很', '高兴', '。'], 'I am very happy today.', 'Hari ini saya senang.'),
            say(['警察', '让', '我', '冷静', '，', '再', '说', '一下', '情况', '。'], 'The officer told me to calm down and then explain what happened.', 'Polisi menyuruh saya tenang, lalu menceritakan keadaannya.'),
            say(['我', '想', '吃', '饺子', '。'], 'I want to eat dumplings.', 'Saya mau makan pangsit.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '警察', options: ['jǐngchá', 'jīngchá', 'jǐngchà'] },
        {
          kind: K.Speak,
          sentence: say(['你', '先', '冷静', '一下', '，', '别', '着急', '。'], 'Calm down first, don’t panic.', 'Tenangkan dirimu dulu, jangan panik.'),
        },
        { kind: K.Write, word: '喊', char: '喊' },
        { kind: K.Match, words: ['警察', '喊', '冷静', '情况', '只好'] },
      ],
    },
    {
      id: 'hsk4-u22-l3',
      title: { en: 'Maybe it was stolen', id: 'Mungkin dicuri' },
      teaches: ['也许', '恐怕', '怀疑', '无法', '差点儿'],
      exercises: [
        {
          kind: K.NewWord,
          word: '也许',
          example: say(['也许', '钱', '包', '还', '在', '车', '上', '。'], 'Maybe the purse is still on the bus.', 'Mungkin dompetnya masih di bus.'),
        },
        {
          kind: K.NewWord,
          word: '恐怕',
          example: say(['恐怕', '钱', '包', '让', '人', '拿', '走', '了', '。'], 'I am afraid someone has taken the purse.', 'Jangan-jangan dompetnya diambil orang.'),
        },
        { kind: K.ChooseMeaning, word: '也许', options: ['也许', '恐怕', '只好'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 256〕 也许 / 恐怕 "maybe / I’m afraid"', id: '〔四级 256〕 也许 / 恐怕 "mungkin / jangan-jangan"' },
            pattern: '也许 / 恐怕 + guess',
            rule: {
              en: 'Both words make a guess. 也许 is neutral: "maybe, perhaps". 恐怕 adds worry: "I am afraid (that)…", for something you do not want to happen. Put them before the verb or at the start of the sentence.',
              id: 'Keduanya untuk menduga. 也许 netral: "mungkin". 恐怕 menambah rasa khawatir: "jangan-jangan…", untuk hal yang tidak diinginkan. Taruh sebelum kata kerja atau di awal kalimat.',
            },
            examples: [
              say(['他', '也许', '还', '在', '路上', '。'], 'Maybe he is still on the way.', 'Mungkin dia masih di jalan.'),
              say(['下', '大', '雨', '了', '，', '我', '恐怕', '要', '迟到', '了', '。'], 'It’s pouring; I’m afraid I am going to be late.', 'Hujan deras, jangan-jangan saya akan terlambat.'),
            ],
          },
        },
        {
          kind: K.NewWord,
          word: '怀疑',
          example: say(['我', '怀疑', '是', '旁边', '的', '人', '拿', '的', '。'], 'I suspect it was the person next to me who took it.', 'Saya curiga orang di sebelah saya yang mengambilnya.'),
        },
        {
          kind: K.NewWord,
          word: '无法',
          example: say(['没有', '银行卡', '，', '她', '无法', '取', '钱', '。'], 'Without her bank card she cannot withdraw money.', 'Tanpa kartu bank, dia tidak bisa menarik uang.'),
        },
        {
          kind: K.NewWord,
          word: '差点儿',
          example: say(['丽娜', '着急', '得', '差点儿', '哭', '了', '。'], 'Rina was so upset she almost cried.', 'Rina begitu cemas sampai hampir menangis.'),
        },
        { kind: K.Listen, word: '无法', options: ['无法', '五', '方法'] },
        {
          kind: K.Build,
          sentence: say(['恐怕', '钱', '包', '让', '人', '拿', '走', '了', '。'], 'I am afraid someone has taken the purse.', 'Jangan-jangan dompetnya diambil orang.'),
          distractors: ['也许', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '的', '钱', '包', '在', '哪儿', '？'], 'Where is your purse?', 'Dompetmu di mana?'),
          options: [
            say(['我', '是', '印度尼西亚', '人', '。'], 'I am Indonesian.', 'Saya orang Indonesia.'),
            say(['我', '不', '知道', '，', '也许', '掉', '在', '车', '上', '了', '。'], 'I don’t know; maybe it fell on the bus.', 'Saya tidak tahu, mungkin jatuh di bus.'),
            say(['我', '有', '两', '个', '姐姐', '。'], 'I have two older sisters.', 'Saya punya dua kakak perempuan.'),
          ],
          answer: 1,
        },
        { kind: K.Tone, word: '怀疑', options: ['huáiyí', 'huàiyí', 'huáiyì'] },
        {
          kind: K.Speak,
          sentence: say(['也许', '钱', '包', '还', '在', '车', '上', '。'], 'Maybe the purse is still on the bus.', 'Mungkin dompetnya masih di bus.'),
        },
        { kind: K.Write, word: '无法', char: '法' },
        { kind: K.Match, words: ['也许', '恐怕', '怀疑', '无法', '差点儿'] },
      ],
    },
    {
      id: 'hsk4-u22-l4',
      title: { en: 'Found it!', id: 'Ketemu!' },
      teaches: ['巧', '却', '破', '可惜', '后悔'],
      exercises: [
        {
          kind: K.NewWord,
          word: '巧',
          example: say(['真', '巧', '，', '司机', '也', '在', '这儿', '！'], 'What a coincidence, the driver is here too!', 'Kebetulan sekali, sopirnya juga di sini!'),
        },
        {
          kind: K.NewWord,
          word: '却',
          example: say(['钱', '包', '找', '到', '了', '，', '里面', '的', '钱', '却', '少', '了', '。'], 'The purse was found, but some of the money was missing.', 'Dompetnya ketemu, tapi uangnya malah berkurang.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 255〕 却 "but, yet"', id: '〔四级 255〕 却 "namun, malah"' },
            pattern: 'clause 1，subject + 却 + verb / adjective',
            rule: {
              en: '却 shows that the second part goes against what the first part leads you to expect. Unlike 但是, it goes after the subject, right before the verb or adjective: 钱包找到了，钱却少了.',
              id: '却 menunjukkan bagian kedua berlawanan dengan yang diharapkan dari bagian pertama. Berbeda dengan 但是, 却 diletakkan setelah subjek, tepat sebelum kata kerja atau kata sifat: 钱包找到了，钱却少了.',
            },
            examples: [
              say(['外面', '很', '冷', '，', '房间', '里', '却', '很', '热', '。'], 'It is cold outside, but hot in the room.', 'Di luar dingin, tapi di dalam kamar malah panas.'),
              say(['他', '说', '他', '会', '来', '，', '后来', '却', '没有', '来', '。'], 'He said he would come, but in the end he didn’t.', 'Dia bilang akan datang, tapi akhirnya malah tidak datang.'),
            ],
          },
        },
        { kind: K.ChooseMeaning, word: '巧', options: ['巧', '却', '早'] },
        {
          kind: K.NewWord,
          word: '破',
          example: say(['钱', '包', '破', '了', '，', '银行卡', '也', '没有', '了', '。'], 'The purse is torn, and the bank card is gone too.', 'Dompetnya sobek, kartu banknya juga hilang.'),
        },
        {
          kind: K.NewWord,
          word: '可惜',
          example: say(['真', '可惜', '，', '那', '张', '照片', '找', '不', '到', '了', '。'], 'What a pity, that photo can’t be found.', 'Sayang sekali, foto itu tidak ketemu.'),
        },
        {
          kind: K.NewWord,
          word: '后悔',
          example: say(['我', '很', '后悔', '没有', '把', '包', '关', '好', '。'], 'I really regret not closing my bag properly.', 'Saya sangat menyesal tidak menutup tas dengan benar.'),
        },
        { kind: K.Listen, word: '后悔', options: ['后悔', '后来', '会'] },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔四级 282〕 怎么都 / 也 + 不 / 没 "no matter how"', id: '〔四级 282〕 怎么都 / 也 + 不 / 没 "bagaimanapun tidak"' },
            pattern: '怎么 + 都 / 也 + 不 / 没 + verb',
            rule: {
              en: 'This pattern says that whatever you try, it does not work: 怎么也找不到 "can’t find it no matter how hard I look". Use 没 for the past and 不 for ability or will.',
              id: 'Pola ini menyatakan bahwa apa pun yang dicoba, tetap tidak berhasil: 怎么也找不到 "dicari bagaimanapun tidak ketemu". Pakai 没 untuk masa lalu dan 不 untuk kemampuan atau kemauan.',
            },
            examples: [
              say(['那', '张', '银行卡', '我', '怎么', '也', '找', '不', '到', '。'], 'I can’t find that bank card no matter how hard I look.', 'Kartu bank itu saya cari bagaimanapun tidak ketemu.'),
              say(['她', '怎么', '都', '没有', '想', '到', '钱', '包', '会', '回来', '。'], 'She never imagined the purse would come back.', 'Dia sama sekali tidak menyangka dompetnya akan kembali.'),
            ],
          },
        },
        {
          kind: K.Build,
          sentence: say(['我', '怎么', '也', '找', '不', '到', '我', '的', '手机', '。'], 'I can’t find my phone no matter what.', 'Ponsel saya dicari bagaimanapun tidak ketemu.'),
          distractors: ['却', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['钱', '包', '找', '到', '了', '，', '可是', '破', '了', '。'], 'I found the purse, but it is torn.', 'Dompetnya ketemu, tapi sobek.'),
          options: [
            say(['真', '可惜', '！', '不过', '找', '到', '就', '好', '。'], 'What a pity! But it’s good that you found it.', 'Sayang sekali! Tapi untung ketemu.'),
            say(['我', '是', '老师', '。'], 'I am a teacher.', 'Saya guru.'),
            say(['我', '去', '图书馆', '。'], 'I am going to the library.', 'Saya ke perpustakaan.'),
          ],
          answer: 0,
        },
        { kind: K.Tone, word: '可惜', options: ['kěxī', 'kèxī', 'kěxí'] },
        {
          kind: K.Speak,
          sentence: say(['外面', '很', '冷', '，', '房间', '里', '却', '很', '热', '。'], 'It is cold outside, but hot in the room.', 'Di luar dingin, tapi di dalam kamar malah panas.'),
        },
        { kind: K.Write, word: '破', char: '破' },
        { kind: K.Match, words: ['巧', '却', '破', '可惜', '后悔'] },
      ],
    },
    {
      id: 'hsk4-u22-l5',
      title: { en: 'Danger on the road', id: 'Bahaya di jalan' },
      teaches: ['交警', '车速', '危险', '火', '着火'],
      exercises: [
        {
          kind: K.NewWord,
          word: '交警',
          example: say(['路口', '有', '一', '个', '交警', '。'], 'There is a traffic police officer at the crossing.', 'Ada polisi lalu lintas di persimpangan.'),
        },
        {
          kind: K.NewWord,
          word: '车速',
          example: say(['这', '条', '路', '上', '车速', '不', '能', '太', '快', '。'], 'Cars must not go too fast on this road.', 'Di jalan ini kecepatan kendaraan tidak boleh terlalu tinggi.'),
        },
        {
          kind: K.NewWord,
          word: '危险',
          example: say(['开车', '的', '时候', '看', '手机', '很', '危险', '。'], 'Looking at your phone while driving is dangerous.', 'Melihat ponsel saat menyetir itu berbahaya.'),
        },
        { kind: K.ChooseMeaning, word: '危险', options: ['危险', '安全', '小心'] },
        {
          kind: K.NewWord,
          word: '火',
          example: say(['做', '饭', '以后', '要', '关', '火', '。'], 'After cooking you must turn off the fire.', 'Setelah memasak harus mematikan api.'),
        },
        {
          kind: K.NewWord,
          word: '着火',
          example: say(['前面', '的', '车', '着火', '了', '，', '交警', '让', '大家', '走', '开', '。'], 'The car ahead caught fire, and the traffic police told everyone to move away.', 'Mobil di depan terbakar, polisi lalu lintas menyuruh semua orang menjauh.'),
        },
        { kind: K.Listen, word: '火', options: ['火', '和', '喝'] },
        {
          kind: K.Respond,
          speaker: Character.Liu,
          prompt: say(
            [
              '昨天', '晚上', '，', '马路', '上', '一', '辆', '车', '着火', '了', '。', '交警', '说', '，', '司机', '的', '车速', '太', '快', '了', '。',
              '还', '好', '，', '没有', '人', '受伤', '。', '交警', '说', '什么', '？',
            ],
            'Last night a car caught fire on the road. The traffic police said the driver was going too fast. Luckily, nobody was hurt. What did the traffic police say?',
            'Tadi malam sebuah mobil terbakar di jalan. Polisi lalu lintas bilang kecepatan sopirnya terlalu tinggi. Untung tidak ada yang terluka. Polisi lalu lintas bilang apa?',
          ),
          options: [
            say(['司机', '的', '车速', '太', '快', '了', '。'], 'The driver was going too fast.', 'Kecepatan sopirnya terlalu tinggi.'),
            say(['交警', '受伤', '了', '。'], 'The traffic police officer was hurt.', 'Polisi lalu lintasnya terluka.'),
            say(['路上', '下', '雨', '了', '。'], 'It was raining on the road.', 'Di jalan sedang hujan.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['开车', '的', '时候', '车速', '太', '快', '很', '危险', '。'], 'Driving too fast is dangerous.', 'Menyetir terlalu cepat itu berbahaya.'),
          distractors: ['着火', '吗'],
        },
        { kind: K.Tone, word: '危险', options: ['wēixiǎn', 'wéixiǎn', 'wēixián'] },
        {
          kind: K.Speak,
          sentence: say(['开车', '的', '时候', '看', '手机', '很', '危险', '。'], 'Looking at your phone while driving is dangerous.', 'Melihat ponsel saat menyetir itu berbahaya.'),
        },
        { kind: K.Write, word: '火', char: '火' },
        { kind: K.Match, words: ['交警', '车速', '危险', '火', '着火'] },
      ],
    },
    {
      id: 'hsk4-u22-text',
      title: { en: 'Reading & writing: the lost purse', id: 'Membaca & menulis: dompet yang hilang' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: U22_TEXT },
        { kind: K.ReadPassage, passage: U22_TEXT, question: { prompt: say(['丽娜', '什么', '时候', '发现', '钱', '包', '不见', '了', '？'], 'When did Rina find her purse was gone?', 'Kapan Rina sadar dompetnya hilang?'), options: [say(['上', '车', '以前'], 'Before she got on', 'Sebelum naik'),
          say(['在', '朋友', '家'], 'At her friend\'s home', 'Di rumah temannya'),
          say(['下', '车', '以后'], 'After she got off', 'Setelah turun'),
          say(['回', '到', '家', '以后'], 'After she got home', 'Setelah sampai di rumah')], answer: 2 }, part: { index: 1, of: 3 } },
        { kind: K.ReadPassage, passage: U22_TEXT, question: { prompt: say(['丽娜', '为什么', '后悔', '？'], 'Why did Rina regret it?', 'Kenapa Rina menyesal?'), options: [say(['她', '在', '车', '上', '没有', '把', '钱', '包', '放', '好'], 'She didn\'t put her purse away safely', 'Dia tidak menyimpan dompetnya baik-baik'),
          say(['她', '没有', '给', '警察', '打电话'], 'She didn\'t call the police', 'Dia tidak menelepon polisi'),
          say(['她', '坐', '错', '了', '车'], 'She took the wrong bus', 'Dia salah naik bus'),
          say(['她', '把', '护照', '忘', '在', '家', '里', '了'], 'She left her passport at home', 'Paspornya tertinggal di rumah')], answer: 0 }, part: { index: 2, of: 3 } },
        { kind: K.ReadPassage, passage: U22_TEXT, question: { prompt: say(['钱', '包', '最后', '是', '怎么', '找', '到', '的', '？'], 'How was the purse found in the end?', 'Bagaimana dompet itu akhirnya ditemukan?'), options: [say(['丽娜', '自己', '在', '车', '上', '找', '到', '的'], 'Rina found it on the bus herself', 'Rina sendiri menemukannya di bus'),
          say(['朋友', '在', '家', '里', '找', '到', '的'], 'Her friend found it at home', 'Temannya menemukannya di rumah'),
          say(['警察', '在', '路上', '找', '到', '的'], 'The police found it in the street', 'Polisi menemukannya di jalan'),
          say(['一', '个', '坐', '车', '的', '人', '把', '它', '给', '了', '司机'], 'A passenger handed it to the driver', 'Seorang penumpang menyerahkannya ke sopir')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.ListenPassage, passage: U22_TALK, question: { prompt: say(['丽娜', '为什么', '先', '给', '警察', '打电话', '？'], 'Why did Rina call the police first?', 'Kenapa Rina menelepon polisi dulu?'), options: [say(['李明', '让', '她', '打', '的'], 'Li Ming told her to', 'Li Ming menyuruhnya'),
          say(['她', '太', '着急', '了'], 'She was too worried', 'Dia terlalu panik'),
          say(['她', '没有', '李明', '的', '电话'], 'She didn\'t have Li Ming\'s number', 'Dia tidak punya nomor Li Ming'),
          say(['警察', '是', '她', '的', '朋友'], 'The officer was her friend', 'Polisinya temannya')], answer: 1 }, part: { index: 1, of: 2 } },
        { kind: K.ListenPassage, passage: U22_TALK, question: { prompt: say(['钱', '包', '里', '的', '东西', '怎么样', '？'], 'What about the things in the purse?', 'Bagaimana isi dompet itu?'), options: [say(['少', '了', '很', '多', '钱'], 'A lot of money was missing', 'Banyak uang hilang'),
          say(['护照', '不见', '了'], 'The passport was gone', 'Paspornya hilang'),
          say(['都', '在', '，', '没有', '少'], 'All there, nothing missing', 'Lengkap, tidak ada yang kurang'),
          say(['银行卡', '破', '了'], 'The bank card was broken', 'Kartu banknya rusak')], answer: 2 }, part: { index: 2, of: 2 } },
        { kind: K.Insert, lines: [say(['丽娜', '坐', '公共', '汽车', '去', '朋友', '家', '。'], 'Rina took the bus to a friend\'s home.', 'Rina naik bus ke rumah temannya.'),
          say(['下', '车', '以后', '，', '她', '忽然', '发现', '钱', '包', '不见', '了', '。'], 'After getting off, she suddenly found her purse was gone.', 'Setelah turun, dia tiba-tiba sadar dompetnya hilang.'),
          say(['她', '很', '着急', '，', '差点儿', '哭', '了', '。'], 'She was very worried and nearly cried.', 'Dia sangat panik dan hampir menangis.'),
          say(['后来', '她', '冷静', '下来', '，', '给', '警察', '打', '了', '电话', '。'], 'Then she calmed down and phoned the police.', 'Lalu dia tenang dan menelepon polisi.'),
          say(['原来', '钱', '包', '掉', '在', '了', '车', '上', '，', '有', '人', '把', '它', '给', '了', '司机', '。'], 'It turned out it had dropped on the bus and someone handed it to the driver.', 'Ternyata dompet itu jatuh di bus dan ada yang menyerahkannya ke sopir.')], removed: [1, 3], extra: [say(['她', '的', '朋友', '很', '喜欢', '喝', '咖啡', '。'], 'Her friend likes coffee a lot.', 'Temannya sangat suka minum kopi.')] },
        { kind: K.Compose, word: '差点儿', model: say(['我', '今天', '起', '晚', '了', '，', '差点儿', '没有', '赶上', '公共', '汽车', '。'], 'I got up late today and nearly missed the bus.', 'Hari ini aku bangun kesiangan dan hampir ketinggalan bus.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write about a time you lost something: what was it, how did you feel, and did you find it? Write at least 80 characters.', id: 'Tulis tentang saat kamu kehilangan sesuatu: barang apa, bagaimana perasaanmu, dan apakah ketemu? Tulis minimal 80 karakter.' }, minChars: 80, targets: ['忽然', '着急', '原来'], checklist: [{ en: 'I said what I lost and where.', id: 'Aku menyebutkan barang apa yang hilang dan di mana.' }, { en: 'I said how I felt (着急, 后悔…).', id: 'Aku menyebutkan perasaanku (着急, 后悔…).' }, { en: 'I said how it ended (原来……).', id: 'Aku menyebutkan akhirnya (原来……).' }], model: [say(['去年', '冬天', '，', '我', '在', '地铁', '上', '看', '书', '。'], 'Last winter I was reading on the underground.', 'Musim dingin lalu aku membaca buku di kereta bawah tanah.'),
          say(['下', '车', '的', '时候', '，', '我', '忽然', '发现', '自己', '的', '手机', '不见', '了', '。'], 'When I got off, I suddenly found my phone was gone.', 'Waktu turun, aku tiba-tiba sadar ponselku hilang.'),
          say(['我', '很', '着急', '，', '因为', '手机', '里', '有', '很', '多', '照片', '。'], 'I was very worried because there were lots of photos on it.', 'Aku sangat panik karena di ponsel ada banyak foto.'),
          say(['我', '回', '到', '车站', '去', '问', '，', '可是', '怎么', '都', '找', '不', '到', '。'], 'I went back to the station to ask, but couldn\'t find it anywhere.', 'Aku kembali ke stasiun untuk bertanya, tapi tidak ketemu juga.'),
          say(['回', '到', '家', '以后', '，', '我', '才', '发现', '，', '原来', '手机', '在', '我', '的', '书包', '里', '。'], 'Back home, I found that the phone had been in my schoolbag all along.', 'Sampai di rumah, baru aku sadar ternyata ponselnya ada di tasku.'),
          say(['我', '又', '高兴', '又', '不好意思', '，', '以后', '我', '一定', '要', '冷静', '一点儿', '。'], 'I was happy and embarrassed. From now on I\'ll stay calmer.', 'Aku senang sekaligus malu. Lain kali aku harus lebih tenang.')] },
      ],
    },
    {
      id: 'hsk4-u22-l6',
      title: { en: 'Mishaps review', id: 'Ulasan musibah' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '竟然', options: ['竟然', '原来', '忽然'] },
        { kind: K.ChooseHanzi, word: '情况', options: ['情况', '怀疑', '后悔'] },
        { kind: K.Listen, word: '差点儿', options: ['差点儿', '吃惊', '冷静'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            [
              '丽娜', '在', '公交车', '上', '把', '钱', '包', '弄', '丢', '了', '。', '她', '差点儿', '哭', '了', '，', '只好', '去', '找', '警察', '。',
              '原来', '，', '一', '个', '人', '把', '钱', '包', '给', '了', '司机', '。', '钱', '包', '是', '谁', '找', '到', '的', '？',
            ],
            'Rina lost her purse on the bus. She nearly cried and had no choice but to find a police officer. It turned out someone had given the purse to the driver. Who found the purse?',
            'Rina kehilangan dompet di bus. Dia hampir menangis dan terpaksa mencari polisi. Ternyata seseorang sudah memberikan dompet itu kepada sopir. Siapa yang menemukan dompetnya?',
          ),
          options: [
            say(['是', '丽娜', '自己', '找', '到', '的', '。'], 'Rina found it herself.', 'Rina sendiri yang menemukannya.'),
            say(['是', '一', '个', '人', '找', '到', '的', '，', '他', '给', '了', '司机', '。'], 'Someone found it and gave it to the driver.', 'Seseorang yang menemukannya, lalu memberikannya kepada sopir.'),
            say(['是', '交警', '找', '到', '的', '。'], 'The traffic police found it.', 'Polisi lalu lintas yang menemukannya.'),
          ],
          answer: 1,
        },
        {
          kind: K.Build,
          sentence: say(['也许', '他', '还', '在', '路上', '。'], 'Maybe he is still on the way.', 'Mungkin dia masih di jalan.'),
          distractors: ['却', '吗'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '怎么', '了', '？', '你', '很', '吃惊', '。'], 'What’s wrong? You look shocked.', 'Kamu kenapa? Kamu kelihatan kaget.'),
          options: [
            say(['我', '喜欢', '喝', '茶', '。'], 'I like drinking tea.', 'Saya suka minum teh.'),
            say(['我', '家', '有', '五', '口', '人', '。'], 'There are five people in my family.', 'Keluarga saya ada lima orang.'),
            say(['我', '的', '自行车', '让', '人', '骑', '走', '了', '！'], 'Someone has ridden off on my bike!', 'Sepeda saya dibawa pergi orang!'),
          ],
          answer: 2,
        },
        { kind: K.Tone, word: '冷静', options: ['lěngjìng', 'léngjìng', 'lěngjīng'] },
        {
          kind: K.Speak,
          sentence: say(['真', '可惜', '！', '不过', '找', '到', '就', '好', '。'], 'What a pity! But it’s good that you found it.', 'Sayang sekali! Tapi untung ketemu.'),
        },
        { kind: K.Write, word: '警察', char: '警' },
        { kind: K.Match, words: ['怀疑', '只好', '吃惊', '原来', '交警'] },
      ],
    },
  ],
};
