import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** ESSAY — Column: translation is not swapping words. */
const ESSAY: Passage = {
  title: { en: 'Column: translation is not swapping words', id: 'Kolom: menerjemahkan bukan mengganti kata' },
  lines: [
    { sentence: say(['我', '的', '每', '一', '篇', '文章', '都', '要', '用', '两', '种', '语言', '来', '写', '，', '一', '种', '是', '中文', '，', '一', '种', '是', '印度尼西亚', '的', '语言', '，', '所以', '我', '常常', '要', '自己', '翻译', '。'], 'Each of my articles has to appear in Chinese and Indonesian, so I often translate them myself.', 'Setiap tulisanku harus ditulis dalam bahasa Mandarin dan bahasa Indonesia, jadi aku sering menerjemahkannya sendiri.') },
    { sentence: say(['刚', '开始', '的', '时候', '，', '我', '以为', '翻译', '就是', '一', '个', '词', '换', '一', '个', '词', '。'], 'At first I thought translation meant replacing one word with another.', 'Awalnya kukira menerjemahkan berarti mengganti satu kata dengan kata lain.') },
    { sentence: say(['后来', '我', '发现', '，', '翻译', '的', '关键', '在于', '理解', '，', '而', '不', '在于', '掌握', '了', '多少', '词汇', '。'], 'Later I found the key to translation lies in understanding, not in how much vocabulary you know.', 'Belakangan aku sadar kunci menerjemahkan terletak pada pemahaman, bukan pada seberapa banyak kosakata yang dikuasai.') },
    { sentence: say(['两', '种', '语言', '的', '思维', '方式', '不', '一样', '，', '句子', '里', '词', '的', '排列', '也', '不', '一样', '。'], 'The two languages think differently, and words are arranged differently in sentences.', 'Cara berpikir kedua bahasa berbeda, susunan kata dalam kalimat pun berbeda.') },
    { sentence: say(['比如', '中文', '喜欢', '用', '比喻', '，', '形容', '一', '个', '人', '跑', '得', '快', '，', '会', '说', '他', '跑', '得', '像', '风', '一样', '。'], 'Chinese likes metaphors: to describe someone running fast, you say he runs like the wind.', 'Misalnya bahasa Mandarin suka kiasan: untuk melukiskan orang yang larinya cepat, dikatakan dia berlari seperti angin.') },
    { sentence: say(['这样', '的', '句子', '如果', '直接', '翻译', '，', '读者', '可能', '会', '觉得', '很', '奇怪', '。'], 'If you translate a sentence like that directly, readers may find it odd.', 'Kalimat seperti itu kalau diterjemahkan langsung, pembaca mungkin merasa aneh.') },
    { sentence: say(['还', '有', '，', '中文', '很', '讲究', '语气', '，', '一样', '的', '句子', '，', '语气', '不同', '，', '意思', '也', '不同', '。'], 'Chinese also cares a lot about tone: the same sentence means different things in different tones.', 'Selain itu bahasa Mandarin sangat memperhatikan nada: kalimat yang sama, nadanya beda, artinya pun beda.') },
    { sentence: say(['有时', '两', '个', '词', '看', '起来', '很', '相似', '，', '用法', '却', '完全', '不同', '。'], 'Sometimes two words look very similar but are used completely differently.', 'Kadang dua kata tampak sangat mirip, tetapi cara pemakaiannya sama sekali berbeda.') },
    { sentence: say(['每', '一', '个', '句子', '里头', '，', '都', '有', '作者', '的', '感情', '和', '文化', '。'], 'Inside every sentence are the writer’s feelings and culture.', 'Di dalam setiap kalimat ada perasaan dan budaya penulisnya.') },
    { sentence: say(['所以', '翻译', '的', '时候', '，', '我', '先', '把', '情景', '想', '清楚', '，', '再', '用', '读者', '习惯', '的', '方式', '来', '描述', '。'], 'So when I translate, I first picture the situation clearly, then describe it the way readers are used to.', 'Jadi saat menerjemahkan, aku membayangkan situasinya dulu dengan jelas, lalu menguraikannya dengan cara yang biasa bagi pembaca.') },
    { sentence: say(['王', '老师', '说', '，', '好', '的', '翻译', '要', '以', '读者', '的', '习惯', '为_wei2', '标准', '，', '不', '能', '只_zhi', '看', '字典', '，', '一', '个', '字', '一', '个', '字', '地', '翻', '。'], 'Teacher Wang says a good translation takes readers’ habits as its standard; you can’t just follow the dictionary word by word.', 'Guru Wang bilang terjemahan yang baik menjadikan kebiasaan pembaca sebagai patokan; tidak boleh hanya mengikuti kamus kata demi kata.') },
    { sentence: say(['现在', '我', '明白', '了', '，', '翻译', '急', '不', '得_get', '，', '要', '多', '读', '，', '多', '想', '，', '多', '运用', '。'], 'Now I understand: translation can’t be rushed; you have to read, think and use the language a lot.', 'Sekarang aku mengerti, menerjemahkan tidak bisa terburu-buru; harus banyak membaca, banyak berpikir, banyak menggunakan.') },
  ],
};

/** RECORDING — Listening: checking the recording. */
const RECORDING: Passage = {
  title: { en: 'Listening: checking the recording', id: 'Mendengar: memeriksa rekaman' },
  lines: [
    { speaker: Character.Rina, sentence: say(['李明', '，', '我', '给', '这', '篇', '文章', '做', '了', '录音', '，', '你', '能', '帮', '我', '听', '听', '发音', '吗', '？'], 'Li Ming, I’ve recorded this article. Could you listen to my pronunciation?', 'Li Ming, aku sudah merekam tulisan ini. Bisa bantu dengar pelafalanku?') },
    { speaker: Character.Li, sentence: say(['好', '啊', '，', '你', '发', '给', '我', '吧', '。'], 'Sure, send it over.', 'Boleh, kirim saja.') },
    { speaker: Character.Li, sentence: say(['你', '念', '得', '很', '清楚', '，', '就是', '有', '几', '个', '字', '的', '读音', '不', '太', '对', '。'], 'You read it very clearly; just a few characters are pronounced wrongly.', 'Bacaanmu sangat jelas, hanya ada beberapa huruf yang lafalnya kurang tepat.') },
    { speaker: Character.Rina, sentence: say(['是', '哪', '几', '个', '字', '？'], 'Which characters?', 'Huruf yang mana saja?') },
    { speaker: Character.Li, sentence: say(['有的', '字', '有', '两', '个', '读音', '，', '在', '不同', '的', '词', '里', '读音', '不', '一样', '。'], 'Some characters have two readings, and they’re read differently in different words.', 'Ada huruf yang punya dua lafal, dalam kata yang berbeda lafalnya pun berbeda.') },
    { speaker: Character.Rina, sentence: say(['原来', '是', '这样', '！', '我', '以前', '只_zhi', '记', '住', '了', '一', '个', '。'], 'So that’s it! I only remembered one before.', 'Oh begitu! Dulu aku cuma ingat satu.') },
    { speaker: Character.Li, sentence: say(['还', '有', '，', '最后', '一', '句', '的', '语气', '有点儿', '重', '，', '听', '起来', '像', '在', '生气', '。'], 'Also, the tone of the last sentence is a bit heavy; it sounds angry.', 'Lalu, nada kalimat terakhir agak berat, terdengar seperti marah.') },
    { speaker: Character.Rina, sentence: say(['我', '明白', '了', '，', '我', '再', '做', '一', '次', '录音', '，', '把', '语气', '改', '得', '轻', '一点儿', '。'], 'I see. I’ll record it again and make the tone lighter.', 'Aku mengerti, aku rekam ulang dan buat nadanya lebih ringan.') },
    { speaker: Character.Li, sentence: say(['不用', '着急', '，', '这', '种', '事', '急', '不', '得_get', '，', '慢', '慢', '来', '。'], 'No hurry; this kind of thing can’t be rushed. Take your time.', 'Tidak usah buru-buru, hal begini tidak bisa terburu-buru, pelan-pelan saja.') },
    { speaker: Character.Rina, sentence: say(['谢谢', '你', '！', '你', '真', '是', '我', '的', '好', '老师', '。'], 'Thank you! You’re a really good teacher to me.', 'Terima kasih! Kamu benar-benar guru yang baik bagiku.') },
  ],
};

/** STORY — Learning to translate. */
const STORY: Passage = {
  title: { en: 'Learning to translate', id: 'Belajar menerjemahkan' },
  lines: [
    { sentence: say(['丽娜', '刚', '开始', '翻译', '的', '时候', '，', '只_zhi', '会', '一', '个', '词', '一', '个', '词', '地', '翻', '。'], 'When Rina started translating, she could only go word by word.', 'Saat mulai menerjemahkan, Rina hanya bisa menerjemahkan kata demi kata.') },
    { sentence: say(['她', '的', '词汇', '不', '少', '，', '可是', '翻', '出来', '的', '句子', '读', '起来', '很', '奇怪', '。'], 'She knew plenty of words, but her translated sentences read oddly.', 'Kosakatanya tidak sedikit, tapi kalimat terjemahannya terasa aneh dibaca.') },
    { sentence: say(['王', '老师', '告诉', '她', '，', '要', '先', '想', '清楚', '句子', '的', '情景', '。'], 'Teacher Wang told her to picture the situation of the sentence first.', 'Guru Wang memberitahunya agar membayangkan situasi kalimat itu dulu.') },
    { sentence: say(['然后', '再', '用', '读者', '习惯', '的', '方式', '表达', '出来', '。'], 'Then express it the way readers are used to.', 'Lalu mengungkapkannya dengan cara yang biasa bagi pembaca.') },
    { sentence: say(['慢', '慢', '地', '，', '她', '掌握', '了', '翻译', '的', '方法', '。'], 'Slowly she mastered how to translate.', 'Perlahan-lahan dia menguasai cara menerjemahkan.') },
  ],
};

/**
 * HSK5_UNIT15 — Rina translates her own column between Chinese and Indonesian and finds that translation is about thinking and tone, not swapping words; Li Ming checks the recording of her column.
 * Uses 2025 levels 1–4, HSK 5 words of earlier units and this unit's level-5 words only.
 * Grammar: 〔五级 382〕 V+得/不得 and 〔五级 340〕 the suffix —头. All text is original.
 */
export const HSK5_UNIT15: Unit = {
  id: 'hsk5-u15',
  level: 5,
  title: { en: 'The art of translation', id: 'Seni menerjemahkan' },
  scene: { en: 'Rina learns that translating her column is more than swapping words', id: 'Rina belajar bahwa menerjemahkan kolomnya bukan sekadar mengganti kata' },
  goal: {
    en: 'I can talk about how languages differ and why translation is more than swapping words.',
    id: 'Saya bisa membicarakan perbedaan bahasa dan mengapa menerjemahkan bukan sekadar mengganti kata.',
  },
  emblem: '表达',
  lessons: [
    {
      id: 'hsk5-u15-l1',
      title: { en: 'Sounds and letters', id: 'Bunyi dan huruf' },
      teaches: ['拼音', '字母', '读音', '发音', '念', '拼', '录音', '认'],
      exercises: [
        { kind: K.NewWord, word: '拼音', example: say(['刚', '开始', '学', '中文', '的', '时候', '，', '我', '先', '学', '拼音', '。'], 'When I started learning Chinese, I learned pinyin first.', 'Waktu mulai belajar bahasa Mandarin, aku belajar pinyin dulu.') },
        { kind: K.NewWord, word: '字母', example: say(['印度尼西亚', '的', '语言', '也', '用', '这', '二', '十', '六', '个', '字母', '。'], 'Indonesian also uses these twenty-six letters.', 'Bahasa Indonesia juga memakai dua puluh enam huruf ini.') },
        { kind: K.ChooseMeaning, word: '字母', options: ['字母', '拼音', '录音'] },
        { kind: K.NewWord, word: '读音', example: say(['这个', '字', '有', '两', '个', '读音', '。'], 'This character has two readings.', 'Huruf ini punya dua lafal.') },
        { kind: K.NewWord, word: '发音', example: say(['她', '的', '发音', '很', '标准', '。'], 'Her pronunciation is very standard.', 'Pelafalannya sangat baku.'), collocations: [say(['发音', '标准'], 'standard pronunciation', 'pelafalan yang baku')] },
        { kind: K.Contrast, words: ['读音', '发音'], note: { en: '读音 is how a particular character or word is read (这个字的读音). 发音 is how a person pronounces sounds in general (她的发音很好).', id: '读音 adalah cara membaca huruf atau kata tertentu (这个字的读音). 发音 adalah cara seseorang melafalkan bunyi secara umum (她的发音很好).' }, sentence: say(['他', '的', '发音', '进', '步', '了', '很', '多', '。'], 'His pronunciation has improved a lot.', 'Pelafalannya sudah jauh lebih baik.') },
        { kind: K.Listen, word: '发音', options: ['发音', '方法', '法律'] },
        { kind: K.NewWord, word: '念', example: say(['请', '你', '把', '这个', '句子', '念', '一', '遍', '。'], 'Please read this sentence aloud once.', 'Tolong bacakan kalimat ini sekali.') },
        { kind: K.NewWord, word: '拼', example: say(['你', '能', '用', '拼音', '把', '这个', '词', '拼', '出来', '吗', '？'], 'Can you spell this word out in pinyin?', 'Bisakah kamu mengeja kata ini dengan pinyin?') },
        { kind: K.Listen, word: '拼', options: ['拼', '跑', '便宜'] },
        { kind: K.NewWord, word: '录音', example: say(['我', '每', '天', '听', '老师', '的', '录音', '练习', '发音', '。'], 'I practise pronunciation every day with the teacher’s recordings.', 'Setiap hari aku berlatih pelafalan dengan rekaman guru.') },
        { kind: K.NewWord, word: '认', example: say(['这个', '字', '我', '认', '不', '出来', '。'], 'I can’t recognize this character.', 'Aku tidak bisa mengenali huruf ini.') },
        { kind: K.Listen, word: '认', options: ['认', '人', '让'] },
        { kind: K.Collocate, pairs: [['发音', '标准'], ['认', '字'], ['念', '课文'], ['听', '录音']] },
        { kind: K.Build, sentence: say(['请', '你', '把', '这个', '词', '的', '读音', '念', '一', '遍', '。'], 'Please read out how this word is pronounced.', 'Tolong bacakan lafal kata ini sekali.'), distractors: ['字母', '认'] },
        { kind: K.Build, sentence: say(['她', '每', '天', '听', '录音', '练习', '发音', '。'], 'She practises pronunciation with recordings every day.', 'Dia berlatih pelafalan dengan rekaman setiap hari.'), distractors: ['拼', '拼音'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '认识', '这个', '字', '吗', '？'], 'Do you know this character?', 'Kamu kenal huruf ini?'), options: [say(['认识', '，', '可是', '我', '不', '知道', '怎么', '念', '。'], 'Yes, but I don’t know how to read it.', 'Kenal, tapi aku tidak tahu cara membacanya.'), say(['我', '昨天', '去', '了', '超市', '。'], 'I went to the supermarket yesterday.', 'Kemarin aku ke supermarket.'), say(['这个', '字母', '很', '大', '。'], 'This letter is big.', 'Huruf ini besar.')], answer: 0 },
        { kind: K.Match, words: ['拼音', '字母', '念', '录音'] },
      ],
    },
    {
      id: 'hsk5-u15-l2',
      title: { en: 'Words and how to use them', id: 'Kata dan cara memakainya' },
      teaches: ['词汇', '用法', '运用', '掌握', '教材', '排列', '相似', '疑问'],
      exercises: [
        { kind: K.NewWord, word: '词汇', example: say(['学', '语言', '要', '不断', '地', '积累', '词汇', '。'], 'To learn a language you must keep building your vocabulary.', 'Belajar bahasa harus terus menambah kosakata.') },
        { kind: K.NewWord, word: '用法', example: say(['这', '两', '个', '词', '的', '用法', '不', '一样', '。'], 'These two words are used differently.', 'Cara pemakaian kedua kata ini berbeda.') },
        { kind: K.ChooseMeaning, word: '用法', options: ['用法', '词汇', '教材'] },
        { kind: K.NewWord, word: '运用', example: say(['学', '了', '新', '词', '以后', '，', '要', '多', '运用', '。'], 'After learning new words, use them a lot.', 'Setelah belajar kata baru, harus sering digunakan.') },
        { kind: K.NewWord, word: '掌握', example: say(['她', '已经', '掌握', '了', '三', '千', '多', '个', '词', '。'], 'She has already mastered over three thousand words.', 'Dia sudah menguasai lebih dari tiga ribu kata.'), collocations: [say(['掌握', '方法'], 'master a method', 'menguasai cara')] },
        { kind: K.Listen, word: '掌握', options: ['掌握', '长城', '张'] },
        { kind: K.NewWord, word: '教材', example: say(['这', '本', '教材', '很', '适合', '成人', '学习', '。'], 'This textbook suits adult learners.', 'Buku pelajaran ini cocok untuk orang dewasa.') },
        { kind: K.NewWord, word: '排列', example: say(['中文', '句子', '里', '词', '的', '排列', '很', '重要', '。'], 'Word order matters a lot in Chinese sentences.', 'Susunan kata dalam kalimat bahasa Mandarin sangat penting.') },
        { kind: K.ChooseMeaning, word: '排列', options: ['排列', '运用', '掌握'] },
        { kind: K.NewWord, word: '相似', example: say(['这', '两', '个', '字', '看', '起来', '很', '相似', '。'], 'These two characters look very similar.', 'Kedua huruf ini tampak sangat mirip.') },
        { kind: K.NewWord, word: '疑问', example: say(['你', '还', '有', '什么', '疑问', '吗', '？'], 'Do you have any other questions?', 'Masih ada pertanyaan?') },
        { kind: K.Listen, word: '疑问', options: ['疑问', '一会儿', '医院'] },
        { kind: K.Collocate, pairs: [['运用', '词汇'], ['掌握', '方法'], ['有', '疑问'], ['新', '教材']] },
        { kind: K.Build, sentence: say(['这', '两', '个', '词', '意思', '相似', '，', '可是', '用法', '不同', '。'], 'These two words mean similar things but are used differently.', 'Kedua kata ini artinya mirip, tetapi cara pemakaiannya berbeda.'), distractors: ['教材', '排列'] },
        { kind: K.Build, sentence: say(['学', '过_guo', '的', '词汇', '要', '多', '运用', '。'], 'Use the vocabulary you’ve learned as much as you can.', 'Kosakata yang sudah dipelajari harus sering digunakan.'), distractors: ['疑问', '相似'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['这', '两', '个', '词', '有', '什么', '不同', '？'], 'What’s the difference between these two words?', 'Apa bedanya kedua kata ini?'), options: [say(['意思', '差不多', '，', '可是', '用法', '不', '一样', '。'], 'They mean about the same but are used differently.', 'Artinya hampir sama, tapi cara pakainya berbeda.'), say(['这', '本', '教材', '很', '贵', '。'], 'This textbook is expensive.', 'Buku pelajaran ini mahal.'), say(['我', '已经', '吃', '饭', '了', '。'], 'I’ve eaten already.', 'Aku sudah makan.')], answer: 0 },
        { kind: K.Match, words: ['词汇', '教材', '相似', '疑问'] },
      ],
    },
    {
      id: 'hsk5-u15-l3',
      title: { en: 'Describing and expressing', id: 'Menggambarkan dan mengungkapkan' },
      teaches: ['比喻', '形容', '描述', '表达', '语气', '情景', '当作', '称'],
      exercises: [
        { kind: K.NewWord, word: '比喻', example: say(['很', '多', '人', '说', '时间', '就是', '钱', '，', '这', '是', '一', '个', '常见', '的', '比喻', '。'], 'Many people say time is money; it’s a common metaphor.', 'Banyak orang bilang waktu adalah uang; ini kiasan yang umum.') },
        { kind: K.NewWord, word: '形容', example: say(['我', '不', '知道', '怎么', '形容', '那', '天', '的', '心情', '。'], 'I don’t know how to describe how I felt that day.', 'Aku tidak tahu bagaimana melukiskan perasaanku hari itu.') },
        { kind: K.NewWord, word: '描述', example: say(['请', '你', '描述', '一下', '当时', '的', '情况', '。'], 'Please describe what happened at the time.', 'Tolong uraikan keadaan waktu itu.') },
        { kind: K.Contrast, words: ['形容', '描述'], note: { en: '形容 means describing what something is like, usually with adjectives or a comparison (形容一个人很高). 描述 means telling in detail what happened or what something looks like (描述当时的情况).', id: '形容 berarti melukiskan sifat sesuatu, biasanya dengan kata sifat atau perbandingan (形容一个人很高). 描述 berarti menguraikan secara rinci apa yang terjadi atau rupa sesuatu (描述当时的情况).' }, sentence: say(['他', '描述', '了', '那', '天', '晚上', '发生', '的', '事情', '。'], 'He described what happened that night.', 'Dia menguraikan kejadian malam itu.') },
        { kind: K.NewWord, word: '表达', example: say(['用', '外语', '表达', '自己', '的', '想法', '不', '容易', '。'], 'Expressing your ideas in a foreign language isn’t easy.', 'Mengungkapkan pikiran dalam bahasa asing tidak mudah.'), collocations: [say(['表达', '想法'], 'express your ideas', 'mengungkapkan pikiran')] },
        { kind: K.Listen, word: '表达', options: ['表达', '表演', '打算'] },
        { kind: K.NewWord, word: '语气', example: say(['他', '说话', '的', '语气', '很', '客气', '。'], 'He speaks in a polite tone.', 'Nada bicaranya sangat sopan.') },
        { kind: K.NewWord, word: '情景', example: say(['我', '还', '记得', '第', '一', '次', '见面', '的', '情景', '。'], 'I still remember the scene of our first meeting.', 'Aku masih ingat suasana pertemuan pertama kami.') },
        { kind: K.ChooseMeaning, word: '情景', options: ['情景', '语气', '比喻'] },
        { kind: K.NewWord, word: '当作', example: say(['她', '把', '王', '老师', '当作', '自己', '的', '亲人', '。'], 'She regards Teacher Wang as family.', 'Dia menganggap Guru Wang seperti keluarganya sendiri.') },
        { kind: K.NewWord, word: '称', example: say(['大家', '称', '这个', '地方', '为_wei2', '老', '城', '。'], 'People call this place the Old Town.', 'Orang menyebut tempat ini Kota Tua.') },
        { kind: K.Listen, word: '称', options: ['称', '城', '长城'] },
        { kind: K.Collocate, pairs: [['表达', '想法'], ['描述', '情况'], ['客气', '语气'], ['常见', '比喻']] },
        { kind: K.Build, sentence: say(['这个', '比喻', '用', '得', '非常', '好', '。'], 'This metaphor is used very well.', 'Kiasan ini dipakai dengan sangat baik.'), distractors: ['称', '语气'] },
        { kind: K.Build, sentence: say(['请', '用', '简单', '的', '句子', '描述', '当时', '的', '情景', '。'], 'Describe the scene at the time in simple sentences.', 'Uraikan situasi waktu itu dengan kalimat sederhana.'), distractors: ['当作', '表达'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['你', '觉得', '他', '说话', '的', '语气', '怎么样', '？'], 'What do you think of his tone?', 'Bagaimana menurutmu nada bicaranya?'), options: [say(['有点儿', '重', '，', '听', '起来', '不', '太', '客气', '。'], 'A bit heavy; it doesn’t sound very polite.', 'Agak berat, terdengar kurang sopan.'), say(['他', '是', '一', '名', '工程师', '。'], 'He’s an engineer.', 'Dia seorang insinyur.'), say(['今天', '天气', '很', '好', '。'], 'The weather is nice today.', 'Cuaca hari ini bagus.')], answer: 0 },
        { kind: K.Match, words: ['比喻', '形容', '语气', '当作'] },
      ],
    },
    {
      id: 'hsk5-u15-l4',
      title: { en: 'Ways of thinking', id: 'Cara berpikir' },
      teaches: ['逻辑', '思维', '讲究', '在于', '翻', '以'],
      exercises: [
        { kind: K.NewWord, word: '逻辑', example: say(['这', '篇', '文章', '的', '逻辑', '很', '清楚', '。'], 'The logic of this article is very clear.', 'Logika tulisan ini sangat jelas.') },
        { kind: K.NewWord, word: '思维', example: say(['学', '一', '种', '语言', '，', '也', '是', '学', '一', '种', '思维', '方式', '。'], 'Learning a language is also learning a way of thinking.', 'Belajar bahasa juga berarti belajar cara berpikir.'), collocations: [say(['思维', '方式'], 'way of thinking', 'cara berpikir')] },
        { kind: K.ChooseMeaning, word: '思维', options: ['思维', '逻辑', '在于'] },
        { kind: K.NewWord, word: '讲究', example: say(['中国', '人', '吃', '饭', '很', '讲究', '。'], 'Chinese people are particular about food.', 'Orang Tiongkok sangat memperhatikan soal makanan.') },
        { kind: K.Listen, word: '讲究', options: ['讲究', '将来', '解决'] },
        { kind: K.NewWord, word: '在于', example: say(['学', '好', '外语', '的', '关键', '在于', '多', '练习', '。'], 'The key to learning a foreign language well lies in practice.', 'Kunci menguasai bahasa asing terletak pada banyak berlatih.') },
        { kind: K.NewWord, word: '翻', example: say(['他', '翻', '了', '几', '页', '书', '，', '又', '放', '下', '了', '。'], 'He turned a few pages and put the book down again.', 'Dia membalik beberapa halaman, lalu meletakkannya lagi.') },
        { kind: K.ChooseMeaning, word: '翻', options: ['翻', '念', '认'] },
        { kind: K.NewWord, word: '以', example: say(['这', '家', '公司', '以', '服务', '好', '出', '名', '。'], 'This company is known for its good service.', 'Perusahaan ini terkenal dengan layanannya yang baik.') },
        { kind: K.Listen, word: '以', options: ['以', '一', '意思'] },
        { kind: K.Collocate, pairs: [['思维', '方式'], ['讲究', '方法'], ['逻辑', '清楚'], ['翻', '书']] },
        { kind: K.Build, sentence: say(['成功', '的', '关键', '在于', '坚持', '。'], 'The key to success lies in persistence.', 'Kunci keberhasilan terletak pada ketekunan.'), distractors: ['逻辑', '翻'] },
        { kind: K.Build, sentence: say(['他', '写', '文章', '很', '讲究', '逻辑', '。'], 'He’s particular about logic when he writes.', 'Dia sangat memperhatikan logika saat menulis.'), distractors: ['以', '思维'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '觉得', '学', '外语', '最', '难', '的', '是', '什么', '？'], 'What do you think is hardest about learning a foreign language?', 'Menurutmu apa yang paling sulit dalam belajar bahasa asing?'), options: [say(['是', '换', '一', '种', '思维', '方式', '。'], 'Switching to another way of thinking.', 'Mengganti cara berpikir.'), say(['是', '坐', '飞机', '去', '北京', '。'], 'Flying to Beijing.', 'Naik pesawat ke Beijing.'), say(['是', '吃', '早饭', '。'], 'Eating breakfast.', 'Sarapan.')], answer: 0 },
        { kind: K.Match, words: ['逻辑', '思维', '讲究', '在于'] },
      ],
    },
    {
      id: 'hsk5-u15-l5',
      title: { en: 'Reading: translation is not swapping words', id: 'Membaca: menerjemahkan bukan mengganti kata' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: ESSAY },
        { kind: K.Grammar, card: { title: { en: '〔五级 382〕 V + 得 / 不得: can or must not be done', id: '〔五级 382〕 V + 得 / 不得: boleh atau tidak boleh dilakukan' }, pattern: '动词 + 得 / 动词 + 不得', rule: { en: 'V不得 says something must not or cannot be done, because it would be harmful or wrong: 急不[得_get] "can’t be rushed", 吃不得 "mustn’t be eaten". V得 is the yes form, often in questions with V得V不得. 得 is read dé here.', id: 'V不得 menyatakan sesuatu tidak boleh atau tidak bisa dilakukan karena berbahaya atau salah: 急不[得_get] "tidak bisa terburu-buru", 吃不得 "tidak boleh dimakan". V得 adalah bentuk positifnya, sering dalam pertanyaan V得V不得. 得 dibaca dé di sini.' }, examples: [say(['翻译', '急', '不', '得_get', '，', '要', '多', '读', '，', '多', '想', '，', '多', '运用', '。'], 'Translation can’t be rushed; read, think and use the language a lot.', 'Menerjemahkan tidak bisa terburu-buru; harus banyak membaca, berpikir, dan menggunakan.'), say(['这', '种', '水', '喝', '不', '得_get', '，', '会', '生病', '的', '。'], 'This water mustn’t be drunk; it will make you ill.', 'Air ini tidak boleh diminum, nanti sakit.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 340〕 The suffix —头', id: '〔五级 340〕 Akhiran —头' }, pattern: '方位 / 名词 + 头（读轻声）', rule: { en: '头 can be a suffix with no meaning of "head", read in the neutral tone. After place words it gives 里头 "inside" (also 外头, 前头); after some nouns it makes everyday words such as 石头 "stone" and 木头 "wood".', id: '头 bisa menjadi akhiran tanpa arti "kepala", dibaca nada netral. Setelah kata tempat menjadi 里头 "di dalam" (juga 外头, 前头); setelah beberapa kata benda membentuk kata sehari-hari seperti 石头 "batu" dan 木头 "kayu".' }, examples: [say(['每', '一', '个', '句子', '里头', '，', '都', '有', '作者', '的', '感情', '和', '文化', '。'], 'Inside every sentence are the writer’s feelings and culture.', 'Di dalam setiap kalimat ada perasaan dan budaya penulisnya.'), say(['那', '本', '书', '里头', '是', '不', '是', '有', '一', '封', '信', '？'], 'Is there a letter inside that book?', 'Apakah di dalam buku itu ada sepucuk surat?')] } },
        { kind: K.ReadPassage, passage: ESSAY, question: { prompt: say(['丽娜', '为什么', '常常', '要', '自己', '翻译', '？'], 'Why does Rina often translate by herself?', 'Mengapa Rina sering menerjemahkan sendiri?'), options: [say(['她', '的', '文章', '要', '用', '两', '种', '语言', '来', '写'], 'Her articles appear in two languages', 'Tulisannya harus ditulis dalam dua bahasa'), say(['公司', '没有', '翻译'], 'The company has no translator', 'Perusahaan tidak punya penerjemah'), say(['王', '老师', '让', '她', '翻译'], 'Teacher Wang told her to', 'Guru Wang menyuruhnya'), say(['她', '想', '练习', '发音'], 'She wants to practise pronunciation', 'Dia ingin berlatih pelafalan')], answer: 0 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: ESSAY, question: { prompt: say(['丽娜', '后来', '发现', '，', '翻译', '的', '关键', '在于', '什么', '？'], 'What did Rina later find the key to translation is?', 'Apa yang belakangan Rina sadari sebagai kunci menerjemahkan?'), options: [say(['词汇', '多'], 'Knowing many words', 'Banyak kosakata'), say(['字典', '好'], 'A good dictionary', 'Kamus yang bagus'), say(['理解'], 'Understanding', 'Pemahaman'), say(['写', '得', '快'], 'Writing fast', 'Menulis dengan cepat')], answer: 2 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: ESSAY, question: { prompt: say(['为什么', '中文', '的', '比喻', '不', '能', '直接', '翻译', '？'], 'Why can’t Chinese metaphors be translated directly?', 'Mengapa kiasan bahasa Mandarin tidak bisa diterjemahkan langsung?'), options: [say(['比喻', '太', '长', '了'], 'Metaphors are too long', 'Kiasannya terlalu panjang'), say(['读者', '可能', '会', '觉得', '奇怪'], 'Readers may find them odd', 'Pembaca mungkin merasa aneh'), say(['印度尼西亚', '的', '语言', '没有', '比喻'], 'Indonesian has no metaphors', 'Bahasa Indonesia tidak punya kiasan'), say(['王', '老师', '不', '同意'], 'Teacher Wang disagrees', 'Guru Wang tidak setuju')], answer: 1 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: ESSAY, question: { prompt: say(['根据', '文章', '，', '好', '的', '翻译', '应该', '怎么', '做', '？'], 'According to the text, what should a good translation do?', 'Menurut teks, apa yang harus dilakukan terjemahan yang baik?'), options: [say(['一', '个', '字', '一', '个', '字', '地', '翻'], 'Go word by word', 'Menerjemahkan kata demi kata'), say(['多', '用', '比喻'], 'Use more metaphors', 'Lebih banyak memakai kiasan'), say(['只_zhi', '看', '字典'], 'Just follow the dictionary', 'Hanya mengikuti kamus'), say(['以', '读者', '的', '习惯', '为_wei2', '标准'], 'Take readers’ habits as the standard', 'Menjadikan kebiasaan pembaca sebagai patokan')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['两', '种', '语言', '的', '思维', '方式', '不', '一样', '，', '词', '的', '排列', '也', '不', '一样', '。'], 'The two languages think differently, and word order differs too.', 'Cara berpikir kedua bahasa berbeda, susunan katanya pun berbeda.'), say(['中文', '很', '讲究', '语气', '，', '翻译', '的', '关键', '在于', '理解', '。'], 'Chinese cares a lot about tone; the key to translation lies in understanding.', 'Bahasa Mandarin sangat memperhatikan nada; kunci menerjemahkan terletak pada pemahaman.')], gaps: [{ line: 0, index: 4, options: ['思维', '逻辑', '词汇', '情景'] }, { line: 0, index: 11, options: ['排列', '用法', '发音', '比喻'] }, { line: 1, index: 2, options: ['讲究', '掌握', '运用', '描述'] }, { line: 1, index: 8, options: ['在于', '当作', '相似', '表达'] }] },
      ],
    },
    {
      id: 'hsk5-u15-l6',
      title: { en: 'Listening: checking the recording', id: 'Mendengar: memeriksa rekaman' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: RECORDING, question: { prompt: say(['丽娜', '请', '李明', '帮', '她', '做', '什么', '？'], 'What does Rina ask Li Ming to help with?', 'Apa yang diminta Rina dari Li Ming?'), options: [say(['听', '听', '她', '的', '发音'], 'Listen to her pronunciation', 'Mendengarkan pelafalannya'), say(['翻译', '一', '篇', '文章'], 'Translate an article', 'Menerjemahkan tulisan'), say(['买', '一', '本', '教材'], 'Buy a textbook', 'Membeli buku pelajaran'), say(['写', '一', '个', '比喻'], 'Write a metaphor', 'Menulis kiasan')], answer: 0 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: RECORDING, question: { prompt: say(['为什么', '有', '几', '个', '字', '丽娜', '念', '得', '不', '对', '？'], 'Why did Rina read a few characters wrongly?', 'Mengapa Rina salah membaca beberapa huruf?'), options: [say(['她', '不', '认识', '这些', '字'], 'She didn’t know them', 'Dia tidak kenal huruf itu'), say(['这些', '字', '有', '两', '个', '读音'], 'They have two readings', 'Huruf itu punya dua lafal'), say(['录音', '的', '声音', '太', '小'], 'The recording was too quiet', 'Suara rekamannya terlalu kecil'), say(['她', '念', '得', '太', '快'], 'She read too fast', 'Dia membaca terlalu cepat')], answer: 1 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: RECORDING, question: { prompt: say(['最后', '一', '句', '有', '什么', '问题', '？'], 'What’s wrong with the last sentence?', 'Apa masalah kalimat terakhir?'), options: [say(['太', '长', '了'], 'It’s too long', 'Terlalu panjang'), say(['录音', '没有', '做', '好'], 'It wasn’t recorded properly', 'Tidak terekam dengan baik'), say(['用法', '不', '对'], 'The usage is wrong', 'Cara pakainya salah'), say(['语气', '有点儿', '重'], 'The tone is a bit heavy', 'Nadanya agak berat')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['丽娜', '给', '文章', '做', '了', '录音', '。'], 'Rina recorded the article.', 'Rina merekam tulisannya.'), say(['她', '请', '李明', '帮', '她', '听', '发音', '。'], 'She asked Li Ming to check her pronunciation.', 'Dia meminta Li Ming mendengarkan pelafalannya.'), say(['李明', '说', '有', '几', '个', '字', '的', '读音', '不', '对', '。'], 'Li Ming said a few characters were mispronounced.', 'Li Ming bilang ada beberapa huruf yang lafalnya salah.'), say(['李明', '还', '说', '最后', '一', '句', '的', '语气', '有点儿', '重', '。'], 'Li Ming also said the last sentence’s tone was a bit heavy.', 'Li Ming juga bilang nada kalimat terakhir agak berat.'), say(['丽娜', '决定', '再', '做', '一', '次', '录音', '。'], 'Rina decided to record it again.', 'Rina memutuskan merekam ulang.')], hint: { en: 'Put the conversation in order.', id: 'Urutkan percakapannya.' } },
        { kind: K.Speak, sentence: say(['这', '种', '事', '急', '不', '得_get', '，', '慢', '慢', '来', '。'], 'This kind of thing can’t be rushed; take your time.', 'Hal begini tidak bisa terburu-buru, pelan-pelan saja.') },
      ],
    },
    {
      id: 'hsk5-u15-l7',
      title: { en: 'Writing: a word that was hard to translate', id: 'Menulis: kata yang sulit diterjemahkan' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['学', '中文', '的', '时候', '，', '我', '常常', '遇到', '很', '难', '翻译', '的', '词', '。'], 'Learning Chinese, I often came across words that were hard to translate.', 'Saat belajar bahasa Mandarin, aku sering menemukan kata yang sulit diterjemahkan.'), say(['有的', '词', '在', '印度尼西亚', '的', '语言', '里', '没有', '相似', '的', '说法', '。'], 'Some words have no similar expression in Indonesian.', 'Ada kata yang tidak punya padanan yang mirip dalam bahasa Indonesia.'), say(['一', '开始', '，', '我', '总是', '查', '字典', '，', '可是', '常常', '越', '查', '越', '不', '明白', '。'], 'At first I always looked them up, but the more I looked, the more confused I got.', 'Awalnya aku selalu mencari di kamus, tapi sering makin dicari makin bingung.'), say(['后来', '，', '王', '老师', '让', '我', '先', '想', '一', '想', '这个', '词', '用', '在', '什么', '情景', '里', '。'], 'Later Teacher Wang had me think first about what situation the word is used in.', 'Kemudian Guru Wang menyuruhku memikirkan dulu kata itu dipakai dalam situasi apa.'), say(['这样', '，', '我', '慢', '慢', '掌握', '了', '很', '多', '词', '的', '用法', '。'], 'That way I slowly mastered how to use many words.', 'Dengan begitu aku perlahan menguasai cara pemakaian banyak kata.'), say(['现在', '，', '我', '翻译', '的', '时候', '不', '再', '那么', '紧张', '了', '。'], 'Now I’m not so nervous when I translate.', 'Sekarang aku tidak lagi terlalu tegang saat menerjemahkan.')], removed: [2, 4], extra: [say(['我', '的', '宿舍', '离', '学校', '很', '近', '。'], 'My dorm is close to the school.', 'Asramaku dekat dengan sekolah.')] },
        { kind: K.Retell, passage: STORY, keywords: ['翻', '词汇', '情景', '表达', '掌握'] },
        { kind: K.Compose, word: '表达', model: say(['我', '想', '用', '中文', '表达', '我', '的', '感谢', '。'], 'I want to express my thanks in Chinese.', 'Aku ingin mengungkapkan terima kasihku dalam bahasa Mandarin.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write about a word or expression in your language that is hard to translate into Chinese. What does it mean, and how would you explain it? Write at least 100 characters.', id: 'Tulislah tentang satu kata atau ungkapan dalam bahasamu yang sulit diterjemahkan ke bahasa Mandarin. Apa artinya, dan bagaimana kamu menjelaskannya? Tulis minimal 100 karakter.' }, minChars: 100, targets: ['表达', '情景', '相似'], checklist: [{ en: 'I named the word and said what it means.', id: 'Aku menyebutkan katanya dan artinya.' }, { en: 'I described a situation where people use it.', id: 'Aku menguraikan situasi orang memakainya.' }, { en: 'I explained why it is hard to translate.', id: 'Aku menjelaskan mengapa sulit diterjemahkan.' }, { en: 'I used V不得 or 在于.', id: 'Aku memakai V不得 atau 在于.' }], model: [say(['印度尼西亚', '的', '语言', '里', '有', '一', '个', '词', '，', '我', '觉得', '很', '难', '用', '中文', '翻译', '出来', '。'], 'There’s an Indonesian word I find very hard to translate into Chinese.', 'Ada satu kata dalam bahasa Indonesia yang menurutku sangat sulit diterjemahkan ke bahasa Mandarin.'), say(['它', '的', '意思', '是', '大家', '一起', '做', '一', '件', '事', '，', '互相', '帮助', '。'], 'It means everyone doing something together and helping each other.', 'Artinya semua orang mengerjakan sesuatu bersama dan saling membantu.'), say(['比如', '，', '邻居', '家', '要', '搬家', '，', '整', '条', '街', '的', '人', '都', '会', '来', '帮忙', '。'], 'For example, when a neighbour moves house, the whole street comes to help.', 'Misalnya, kalau tetangga pindah rumah, orang sejalan semua datang membantu.'), say(['中文', '里', '有', '一些', '相似', '的', '词', '，', '可是', '表达', '的', '感情', '不', '完全', '一样', '。'], 'Chinese has some similar words, but the feeling they express isn’t quite the same.', 'Bahasa Mandarin punya beberapa kata yang mirip, tetapi perasaan yang diungkapkan tidak sepenuhnya sama.'), say(['我', '觉得', '难', '的', '地方', '在于', '，', '这个', '词', '里头', '有', '我们', '的', '文化', '。'], 'I think the difficulty lies in the fact that our culture is inside this word.', 'Menurutku kesulitannya terletak pada budaya kami yang ada di dalam kata ini.'), say(['所以', '翻译', '的', '时候', '，', '我', '会', '先', '描述', '这个', '情景', '，', '再', '解释', '它', '的', '意思', '。'], 'So when I translate it, I describe the situation first and then explain the meaning.', 'Jadi saat menerjemahkan, aku menguraikan situasinya dulu, lalu menjelaskan artinya.')] },
      ],
    },
    {
      id: 'hsk5-u15-l8',
      title: { en: 'Review: the art of translation', id: 'Ulasan: seni menerjemahkan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '描述', options: ['描述', '拼音', '以'] },
        { kind: K.Listen, word: '词汇', options: ['词汇', '次', '机会'] },
        { kind: K.Collocate, pairs: [['表达', '想法'], ['运用', '词汇'], ['思维', '方式'], ['听', '录音']] },
        { kind: K.Contrast, words: ['读音', '发音'], note: { en: '读音 is how a particular character or word is read (这个字的读音). 发音 is how a person pronounces sounds in general (她的发音很好).', id: '读音 adalah cara membaca huruf atau kata tertentu (这个字的读音). 发音 adalah cara seseorang melafalkan bunyi secara umum (她的发音很好).' }, sentence: say(['这个', '字', '的', '读音', '我', '总是', '记', '不', '住', '。'], 'I can never remember how this character is read.', 'Aku selalu lupa lafal huruf ini.') },
        { kind: K.Compose, word: '掌握', model: say(['我', '想', '在', '一', '年', '里', '掌握', '两', '千', '个', '词', '。'], 'I want to master two thousand words in a year.', 'Aku ingin menguasai dua ribu kata dalam setahun.'), minChars: 8 },
        { kind: K.Build, sentence: say(['他', '把', '王', '老师', '当作', '自己', '的', '好', '朋友', '。'], 'He regards Teacher Wang as a good friend.', 'Dia menganggap Guru Wang sebagai sahabatnya.'), distractors: ['逻辑', '字母'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['你', '还', '有', '什么', '疑问', '吗', '？'], 'Do you have any other questions?', 'Masih ada pertanyaan?'), options: [say(['没有', '了', '，', '我', '都', '明白', '了', '。'], 'No, I understand it all.', 'Tidak ada, aku sudah mengerti semua.'), say(['我', '的', '发音', '很', '好吃', '。'], 'My pronunciation is delicious.', 'Pelafalanku enak.'), say(['他', '在', '宿舍', '睡觉', '。'], 'He’s sleeping in the dorm.', 'Dia tidur di asrama.')], answer: 0 },
        { kind: K.Match, words: ['读音', '用法', '排列', '称'] },
        { kind: K.Listen, word: '语气', options: ['语气', '于是', '一起'] },
        { kind: K.Match, words: ['认', '翻', '情景', '表达'] },
      ],
    },
  ],
};
