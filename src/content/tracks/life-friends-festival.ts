import {
  Character,
  ExerciseKind as K,
  MaterialKind,
  MaterialTag,
  OverhearSetting,
  type ChatLine,
  type Material,
  type Sentence,
  type Token,
  type Unit,
} from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });
const they = (sentence: Sentence): ChatLine => ({ mine: false, sentence });
const me = (sentence: Sentence): ChatLine => ({ mine: true, sentence });

/** WISHES is a made-up WeChat chat list on New Year's Eve, newest first, with the time of each message. */
const WISHES: Material = {
  kind: MaterialKind.Screen,
  title: say(['微信'], 'WeChat', 'WeChat'),
  rows: [
    { words: say(['小', '王', '，', '红包'], 'Xiao Wang: red packet', 'Xiao Wang: angpao'), side: '00:02' },
    { words: say(['小', '王', '，', '春节', '快乐', '！', '祝', '你', '万事如意', '！'], 'Xiao Wang: Happy Spring Festival! May everything go your way!', 'Xiao Wang: Selamat Tahun Baru Imlek! Semoga semua lancar!'), side: '00:01' },
    { words: say(['老师', '，', '祝', '大家', '新年', '快乐', '，', '身体', '健康', '！'], 'Teacher: Happy New Year to you all, and good health!', 'Guru: Selamat Tahun Baru untuk semua, sehat selalu!'), side: '21:30' },
    { words: say(['妈妈', '，', '你', '那里', '几', '点', '了', '？', '我们', '视频', '吧', '。'], "Mum: What time is it there? Let's video call.", 'Ibu: Di sana jam berapa? Kita video call yuk.'), side: '20:05' },
  ],
};

/** HOLIDAY is a made-up holiday notice on the noticeboard of the learner's building. */
const HOLIDAY: Material = {
  kind: MaterialKind.Notice,
  title: say(['春节', '放假', '通知'], 'Spring Festival holiday notice', 'Pengumuman libur Imlek'),
  rows: [
    { words: say(['放假', '时间'], 'Holiday', 'Waktu libur'), side: '2.16 – 2.22' },
    { words: say(['上班', '时间'], 'Back to work', 'Mulai kerja lagi'), side: '2.23' },
    { words: say(['超市', '每', '天', '开', '到', '下午', '五', '点'], 'The supermarket is open daily until 5 pm', 'Supermarket buka setiap hari sampai jam 5 sore'), side: '10:00 – 17:00' },
    { words: say(['清真', '食堂', '春节', '不', '休息'], 'The halal canteen stays open over the holiday', 'Kantin halal tetap buka saat Imlek'), tag: MaterialTag.Halal },
  ],
};

// The role-play in lesson 3, line by line, so later turns can show what was said before.
const DO_YOU = say(['你们', '印度尼西亚', '人', '过', '春节', '吗', '？'], 'Do Indonesians celebrate the Spring Festival?', 'Orang Indonesia merayakan Imlek?');
const SOME = say(['有', '的', '人', '过', '。', '我们', '最', '大', '的', '节日', '不', '是', '春节', '。'], "Some do. Our biggest festival isn't the Spring Festival.", 'Sebagian merayakan. Hari raya terbesar kami bukan Imlek.');
const WHICH = say(['那', '是', '什么', '节日', '？', '你们', '怎么', '过', '？'], 'Which one is it, then? How do you celebrate it?', 'Lalu hari raya apa? Bagaimana kalian merayakannya?');
const FAST = say(
  ['我们', '一', '个', '月', '白天', '不', '吃', '东西', '，', '以后', '就', '是', '我们', '的', '大', '节日', '。'],
  "For a month we don't eat during the day, and after that comes our big festival.",
  'Sebulan kami tidak makan di siang hari, setelah itu tiba hari raya besar kami.',
);
const WHAT_DO = say(['过', '节', '的', '时候', '你们', '做', '什么', '？'], 'What do you do at the festival?', 'Apa yang kalian lakukan saat hari raya?');
const SORRY = say(
  ['大家', '回', '家', '看', '父母', '，', '还', '互相', '说', '对不起', '，', '请', '对方', '原谅', '。'],
  'Everyone goes home to see their parents, and people say sorry to each other and ask forgiveness.',
  'Semua pulang menemui orang tua, lalu saling minta maaf.',
);
const NICE = say(['真', '好', '！', '那', '到', '时候', '我', '给', '你', '发', '红包', '！'], "Lovely! Then I'll send you a red packet when it comes!", 'Bagus sekali! Nanti aku kirim angpao untukmu!');

/**
 * LIFE_FRIENDS_FESTIVAL is the life line's festival scene: Spring Festival wishes and red packets on
 * WeChat, a holiday notice, and telling a Chinese friend how Indonesians celebrate Eid. HSK 4, because
 * 祝 and 红包 carry the scene. Scene words: 春节, 春联, 万事如意. Eid is named in the culture note only:
 * 开斋节 and 斋月 are taught later by the work line, so this unit writes around them.
 */
export const LIFE_FRIENDS_FESTIVAL: Unit = {
  id: 'life-friends-festival',
  level: 4,
  title: { en: 'Festival greetings', id: 'Ucapan hari raya' },
  scene: {
    en: 'Spring Festival in China: send wishes, receive a red packet, read the holiday notice and share how you celebrate Eid',
    id: 'Imlek di Tiongkok: kirim ucapan, terima angpao, baca pengumuman libur, dan ceritakan cara kamu merayakan Lebaran',
  },
  goal: {
    en: 'I can send New Year wishes, thank someone for a red packet and explain how my family celebrates Eid.',
    id: 'Saya bisa mengirim ucapan Tahun Baru, berterima kasih atas angpao, dan menjelaskan cara keluarga saya merayakan Lebaran.',
  },
  emblem: '节',
  lessons: [
    {
      id: 'life-friends-festival-l1',
      title: { en: 'Spring Festival words', id: 'Kata-kata Imlek' },
      teaches: ['春节', '春联', '万事如意'],
      exercises: [
        {
          kind: K.NewWord,
          word: '春节',
          example: say(['春节', '的', '时候', '，', '很', '多', '人', '回', '家', '看', '父母', '。'], 'At the Spring Festival, many people go home to see their parents.', 'Saat Imlek, banyak orang pulang menemui orang tua.'),
        },
        {
          kind: K.NewWord,
          word: '春联',
          example: say(['春节', '前', '，', '大家', '在', '门', '旁边', '放', '上', '红色', '的', '春联', '。'], 'Before the Spring Festival, people put red couplets beside their doors.', 'Menjelang Imlek, orang memasang kuplet merah di samping pintu.'),
        },
        { kind: K.ChooseMeaning, word: '春联', options: ['春联', '春节', '红包'] },
        {
          kind: K.NewWord,
          word: '红包',
          example: say(['老人', '给', '孩子', '发', '红包', '。'], 'Older people give children red packets.', 'Orang tua memberi anak-anak angpao.'),
        },
        {
          kind: K.NewWord,
          word: '万事如意',
          example: say(['祝', '你', '新年', '快乐', '，', '万事如意', '！'], 'Happy New Year, and may everything go your way!', 'Selamat Tahun Baru, semoga semua lancar!'),
        },
        { kind: K.Listen, word: '万事如意', options: ['万事如意', '春节', '春联'] },
        { kind: K.Match, words: ['春节', '春联', '红包', '万事如意', '节日'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Red packets and two new years', id: 'Angpao dan dua tahun baru' },
            body: {
              en: 'The Spring Festival follows the lunar calendar, usually between late January and mid-February, and most of China stops for a week. Elders and married people give red packets to children; between friends, small WeChat red packets with lucky amounts such as 6.66 or 8.88 are a game. Open it, say thank you and send a wish back. Chinese Muslims call Eid 开斋节 (Kāizhāi Jié), but most of your friends will simply say 节日快乐 to you.',
              id: 'Imlek mengikuti kalender lunar, biasanya antara akhir Januari dan pertengahan Februari, dan hampir seluruh Tiongkok libur seminggu. Orang tua dan yang sudah menikah memberi angpao kepada anak-anak; di antara teman, angpao WeChat kecil dengan angka keberuntungan seperti 6,66 atau 8,88 jadi permainan. Buka, ucapkan terima kasih, dan balas dengan ucapan. Muslim Tiongkok menyebut Lebaran 开斋节 (Kāizhāi Jié), tetapi kebanyakan temanmu akan cukup mengucapkan 节日快乐.',
            },
            example: say(['谢谢', '你', '的', '红包', '！', '祝', '你', '万事如意', '！'], 'Thanks for the red packet! May everything go your way!', 'Terima kasih angpaonya! Semoga semua lancar!'),
          },
        },
      ],
    },
    {
      id: 'life-friends-festival-l2',
      title: { en: 'Holiday notice and wishes', id: 'Pengumuman libur dan ucapan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: HOLIDAY,
          question: say(['什么', '时候', '开始', '上班', '？'], 'When does work start again?', 'Kapan mulai kerja lagi?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: HOLIDAY,
          question: say(['春节', '的', '时候', '，', '我', '可以', '在', '哪儿', '吃', '饭', '？'], 'Where can I eat during the Spring Festival?', 'Di mana saya bisa makan saat Imlek?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: WISHES,
          question: say(['谁', '给', '我', '发', '了', '红包', '？'], 'Who sent me a red packet?', 'Siapa yang mengirimiku angpao?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: WISHES,
          question: say(['妈妈', '想', '做', '什么', '？'], 'What does Mum want to do?', 'Ibu mau apa?'),
          answer: 3,
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['春节', '快乐', '！', '祝', '你', '新年', '身体', '健康', '！'], 'Happy Spring Festival! Wishing you good health in the new year!', 'Selamat Imlek! Semoga sehat di tahun baru!'),
          options: [
            say(['谢谢', '！', '也', '祝', '你', '万事如意', '！'], 'Thank you! May everything go your way too!', 'Terima kasih! Semoga semua lancar juga untukmu!'),
            say(['不', '客气', '！'], "You're welcome!", 'Sama-sama!'),
            say(['我', '的', '身体', '不', '太', '好', '。'], "I'm not feeling well.", 'Badanku kurang sehat.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['祝', '你', '新年', '快乐', '，', '万事如意', '！'], 'Happy New Year, and may everything go your way!', 'Selamat Tahun Baru, semoga semua lancar!'),
          distractors: ['春联', '红包'],
        },
      ],
    },
    {
      id: 'life-friends-festival-l3',
      title: { en: 'Our biggest festival', id: 'Hari raya terbesar kami' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: DO_YOU,
          options: [
            { reply: say(['春节', '快乐', '！'], 'Happy Spring Festival!', 'Selamat Imlek!'), reaction: say(['谢谢', '！', '我', '是', '问', '，', '你们', '过', '春节', '吗', '？'], 'Thanks! I was asking whether you celebrate it.', 'Terima kasih! Maksudku, kalian merayakannya?') },
            { reply: say(['我', '不', '喜欢', '红色', '。'], "I don't like red.", 'Aku tidak suka merah.'), reaction: say(['我', '问', '的', '是', '春节', '。'], 'I asked about the Spring Festival.', 'Yang kutanya soal Imlek.') },
            { reply: SOME },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(DO_YOU), me(SOME)],
          prompt: WHICH,
          options: [
            { reply: FAST },
            { reply: say(['我们', '每', '天', '都', '过', '。'], 'We celebrate it every day.', 'Kami merayakannya setiap hari.'), reaction: say(['每', '天', '？', '我', '不', '太', '明白', '。'], "Every day? I don't quite follow.", 'Setiap hari? Aku kurang paham.') },
            { reply: say(['在', '超市', '。'], 'At the supermarket.', 'Di supermarket.'), reaction: say(['我', '问', '的', '是', '什么', '节日', '。'], 'I asked which festival.', 'Yang kutanya hari raya apa.') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(WHICH), me(FAST)],
          prompt: WHAT_DO,
          options: [
            { reply: say(['我们', '不', '吃', '东西', '。'], "We don't eat.", 'Kami tidak makan.'), reaction: say(['过', '节', '也', '不', '吃', '吗', '？'], "Not even at the festival?", 'Saat hari raya juga tidak?') },
            { reply: SORRY },
            { reply: say(['我们', '发', '春联', '。'], 'We send couplets.', 'Kami mengirim kuplet.'), reaction: say(['春联', '是', '春节', '的', '，', '你们', '呢', '？'], 'Couplets are for the Spring Festival. What about yours?', 'Kuplet itu untuk Imlek. Kalau kalian?') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(WHAT_DO), me(SORRY)],
          prompt: NICE,
          options: [
            { reply: say(['太', '好', '了', '！', '我', '也', '请', '你', '吃', '印度尼西亚', '菜', '。'], "Great! And I'll treat you to Indonesian food.", 'Asyik! Aku juga traktir kamu masakan Indonesia.') },
            { reply: say(['红包', '多少', '钱', '？'], 'How much is the red packet?', 'Angpaonya berapa?'), reaction: say(['这', '个', '不', '能', '问', '！'], "You can't ask that!", 'Itu tidak boleh ditanya!') },
            { reply: say(['不用', '，', '我', '不', '过', '节', '。'], "No need, I don't celebrate.", 'Tidak usah, aku tidak merayakan.'), reaction: say(['你', '不', '是', '说', '那', '是', '你们', '最', '大', '的', '节日', '吗', '？'], "Didn't you say it's your biggest festival?", 'Bukannya kamu bilang itu hari raya terbesar kalian?') },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['大家', '互相', '说', '对不起', '，', '请', '对方', '原谅', '。'], 'People say sorry to each other and ask forgiveness.', 'Orang saling minta maaf dan memohon dimaafkan.'),
          distractors: ['春联', '红包'],
        },
        {
          kind: K.Speak,
          sentence: say(['我们', '最', '大', '的', '节日', '不', '是', '春节', '。'], "Our biggest festival isn't the Spring Festival.", 'Hari raya terbesar kami bukan Imlek.'),
        },
      ],
    },
    {
      id: 'life-friends-festival-l4',
      title: { en: 'Challenge: wishes both ways', id: 'Tantangan: saling mengucapkan selamat' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['春节', '前', '一', '天', '晚上', '来', '我', '家', '吃', '饺子', '吧', '，', '我', '妈妈', '给', '你', '做', '牛肉', '的', '。'],
            "Come to my place for dumplings on the night before the Spring Festival. Mum will make beef ones for you.",
            'Datang makan pangsit ke rumahku malam sebelum Imlek ya. Ibu akan buatkan isi daging sapi untukmu.',
          ),
          question: { en: 'What is Xiao Wang inviting you to?', id: 'Xiao Wang mengundangmu untuk apa?' },
          options: [
            { en: "Beef dumplings at their home the night before the festival", id: 'Makan pangsit daging sapi di rumahnya malam sebelum Imlek' },
            { en: 'A trip to their hometown by train', id: 'Pergi ke kampung halamannya naik kereta' },
            { en: 'Lunch at the halal canteen', id: 'Makan siang di kantin halal' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: say(['给', '你', '发', '了', '一', '个', '红包', '，', '春节', '快乐', '！'], "I've sent you a red packet. Happy Spring Festival!", 'Aku kirim angpao untukmu. Selamat Imlek!'),
          options: [
            { reply: say(['不', '要', '，', '不', '要', '。'], "No, I don't want it.", 'Tidak mau, tidak mau.'), reaction: say(['只_zhi', '是', '一', '个', '小', '红包', '，', '快', '打开', '！'], "It's just a small one. Open it!", 'Cuma angpao kecil, ayo buka!') },
            { reply: say(['谢谢', '！', '祝', '你', '和', '家人', '新年', '快乐', '，', '万事如意', '！'], 'Thank you! Happy New Year to you and your family, may everything go your way!', 'Terima kasih! Selamat Tahun Baru untukmu dan keluarga, semoga semua lancar!') },
            { reply: say(['红包', '里', '有', '多少', '钱', '？'], 'How much is in it?', 'Isinya berapa?'), reaction: say(['你', '打开', '看', '一下', '就', '知道', '了', '！'], 'Open it and you will see!', 'Buka saja, nanti tahu!') },
          ],
          answer: 1,
        },
        {
          kind: K.Spot,
          material: WISHES,
          question: say(['谁', '祝', '大家', '身体', '健康', '？'], 'Who wished everyone good health?', 'Siapa yang mendoakan semua sehat?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['听说', '今天', '是', '你们', '最', '大', '的', '节日', '，', '节日', '快乐', '！', '晚上', '一起', '吃', '饭', '吧', '，', '我', '请客', '。'],
            "I hear today is your biggest festival. Happy holiday! Let's have dinner tonight, my treat.",
            'Kudengar hari ini hari raya terbesar kalian. Selamat hari raya! Malam ini makan bareng yuk, aku yang traktir.',
          ),
          question: { en: 'What does Xiao Wang say on Eid?', id: 'Apa kata Xiao Wang saat Lebaran?' },
          options: [
            { en: 'Happy holiday, and dinner tonight is on them', id: 'Selamat hari raya, dan malam ini dia yang traktir makan' },
            { en: 'They are going home to see their parents', id: 'Dia pulang menemui orang tuanya' },
            { en: 'The canteen is closed today', id: 'Kantin hari ini tutup' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['谢谢', '你', '的', '红包', '，', '祝', '你', '万事如意', '！'], 'Thanks for the red packet, may everything go your way!', 'Terima kasih angpaonya, semoga semua lancar!'),
          distractors: [],
        },
        {
          kind: K.Speak,
          sentence: say(['祝', '你', '和', '家人', '春节', '快乐', '！'], 'Happy Spring Festival to you and your family!', 'Selamat Imlek untukmu dan keluarga!'),
        },
      ],
    },
  ],
};
