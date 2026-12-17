import {
  Character,
  ExerciseKind as K,
  MaterialKind,
  MaterialTag,
  OverhearSetting,
  type Material,
  type Sentence,
  type Token,
  type Unit,
} from '../types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * MENU is today's board for the park canteens. Canteen no. 2 is the halal one; the pork dumplings
 * come from canteen no. 1, because a canteen that serves pork cannot be halal (Hui, 12-17).
 */
const MENU: Material = {
  kind: MaterialKind.Menu,
  title: say(['食堂'], 'Canteens', 'Kantin'),
  rows: [
    { words: say(['沙爹', '鸡肉'], 'Chicken satay', 'Sate ayam'), side: 'No. 2 · Rp 15.000', tag: MaterialTag.Halal },
    { words: say(['牛肉', '汤'], 'Beef soup', 'Sup daging sapi'), side: 'No. 2 · Rp 18.000', tag: MaterialTag.Halal },
    { words: say(['米饭'], 'Rice', 'Nasi'), side: 'No. 2 · Rp 3.000', tag: MaterialTag.Halal },
    { words: say(['猪肉', '饺子'], 'Pork dumplings', 'Pangsit babi'), side: 'No. 1 · Rp 20.000', tag: MaterialTag.Pork },
  ],
};

/** LIFE is the park's notice of everyday arrangements, pinned up in the entrance of the staff building. */
const LIFE: Material = {
  kind: MaterialKind.Notice,
  title: say(['生活', '安排'], 'Daily arrangements', 'Pengaturan sehari-hari'),
  rows: [
    { words: say(['上班', '的', '大巴'], 'Shuttle bus to work', 'Bus antar-jemput kerja'), side: '6:40 · 18:40' },
    { words: say(['食堂'], 'Canteens', 'Kantin'), side: '6:00–21:00' },
    { words: say(['星期', '五', '中午', '做', '礼拜'], 'Friday midday prayers', 'Salat Jumat'), side: '11:45–13:15' },
    { words: say(['每', '个', '月', '十', '号', '发', '工资'], 'Payday: the 10th of every month', 'Gajian: tanggal 10 setiap bulan') },
  ],
};

const DUMPLINGS = say(
  ['谢谢', '刘师傅', '！', '不过', '我', '只_zhi', '吃', '清真', '的', '，', '我们', '去', '二', '号', '食堂', '，', '好', '吗', '？'],
  "Thanks, Master Liu! But I only eat halal. Shall we go to canteen no. 2?",
  'Terima kasih, Pak Liu! Tapi saya cuma makan yang halal. Kita ke kantin no. 2, mau?',
);
const BACK_BY = say(
  ['对', '，', '十', '二', '点', '去', '，', '一', '点', '一', '刻', '以前', '回来', '，', '不', '会', '影响', '工作', '。'],
  "Yes, I'll go at twelve and be back before a quarter past one. It won't affect work.",
  'Ya, berangkat jam dua belas, sebelum jam satu lewat seperempat sudah kembali. Tidak mengganggu kerja.',
);
const ROOM = say(
  ['住', '在', '公司', '的', '楼', '里', '，', '两', '个', '人', '一', '个', '房间', '，', '有', '空调', '，', '离', '工厂', '很', '近', '。'],
  "I live in the company building, two to a room. It has air conditioning and it's close to the factory.",
  'Saya tinggal di gedung perusahaan, satu kamar dua orang, ada AC, dekat dengan pabrik.',
);
const FRIDAY = say(
  ['星期', '五', '中午', '我', '去', '做', '礼拜', '，', '一', '点', '回来', '。'],
  "On Friday at noon I go to prayers, and I'm back at one.",
  'Jumat siang saya salat Jumat, jam satu kembali.',
);

/**
 * WORK_B_LIFE is unit 4 of the work line's industrial-park pack. Off the factory floor, Adi
 * lives in the park: the halal canteen, the shuttle bus, payday, Friday prayers, a video call
 * home, and swapping festivals with his Chinese foreman. Scene words: 春节, 沙爹. All text is original.
 */
export const WORK_B_LIFE: Unit = {
  id: 'work-b-life',
  level: 4,
  title: { en: 'Life in the park', id: 'Hidup di kawasan industri' },
  scene: {
    en: 'Canteens, shuttle buses, payday and Friday prayers: Adi\'s life in the industrial park alongside Chinese colleagues',
    id: 'Kantin, bus antar-jemput, gajian, dan salat Jumat: hidup Adi di kawasan industri bersama rekan Tionghoa',
  },
  goal: {
    en: 'I can sort out daily life in an industrial park (halal food, the shuttle bus, payday, Friday prayers) and talk about festivals with Chinese colleagues.',
    id: 'Saya bisa mengatur hidup sehari-hari di kawasan industri (makanan halal, bus antar-jemput, gajian, salat Jumat) dan bercerita tentang hari raya dengan rekan Tionghoa.',
  },
  emblem: '家',
  lessons: [
    {
      id: 'work-b-life-l1',
      title: { en: 'Satay and New Year', id: 'Sate dan Imlek' },
      teaches: ['沙爹'],
      exercises: [
        {
          kind: K.NewWord,
          word: '沙爹',
          example: say(['二', '号', '食堂', '的', '沙爹', '是', '清真', '的', '，', '很', '好吃', '。'], 'The satay at canteen no. 2 is halal and very good.', 'Sate di kantin no. 2 halal dan enak sekali.'),
        },
        {
          kind: K.NewWord,
          word: '春节',
          example: say(['春节', '的', '时候', '，', '很', '多', '中国', '同事', '回', '国', '。'], 'At Spring Festival a lot of Chinese colleagues go home to China.', 'Saat Imlek, banyak rekan Tionghoa pulang ke negaranya.'),
        },
        { kind: K.ChooseMeaning, word: '春节', options: ['春节', '开斋节', '周末'] },
        { kind: K.Listen, word: '沙爹', options: ['沙爹', '食堂', '春节'] },
        { kind: K.Match, words: ['沙爹', '春节', '清真', '食堂', '工资'] },
        {
          kind: K.Build,
          sentence: say(['我', '在', '食堂', '吃', '了', '清真', '的', '沙爹', '。'], 'I had halal satay in the canteen.', 'Saya makan sate halal di kantin.'),
          distractors: ['猪肉', '春节'],
        },
      ],
    },
    {
      id: 'work-b-life-l2',
      title: { en: 'Canteen, bus and payday', id: 'Kantin, bus, dan gajian' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: MENU,
          question: say(['哪个', '菜', '不', '是', '清真', '的', '？'], 'Which dish is not halal?', 'Menu mana yang tidak halal?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: LIFE,
          question: say(['每', '个', '月', '几', '号', '发', '工资', '？'], 'What day of the month is payday?', 'Gajian tanggal berapa setiap bulan?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['各位', '同事', '，', '今天', '是', '星期', '五', '，', '十', '一', '点', '四', '十', '五', '分', '有', '大巴', '送', '大家', '去', '做', '礼拜', '。'],
            "Attention all staff: it's Friday. At 11:45 a bus will take everyone to Friday prayers.",
            'Perhatian semua: hari ini Jumat. Jam 11.45 ada bus yang mengantar semua ke salat Jumat.',
          ),
          question: { en: 'What happens at 11:45?', id: 'Ada apa jam 11.45?' },
          options: [
            { en: 'A bus takes people to Friday prayers', id: 'Bus mengantar orang ke salat Jumat' },
            { en: 'The canteen closes for prayers', id: 'Kantin tutup untuk salat' },
            { en: 'Wages are paid at the office', id: 'Gaji dibayar di kantor' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['阿迪', '，', '你', '妈妈', '说', '你', '很', '久', '没有', '给', '家', '里', '打', '电话', '了', '，', '这个', '周末', '给', '她', '打', '个', '视频', '吧', '。'],
            "Adi, your mum says you haven't called home in ages. Give her a video call this weekend.",
            'Adi, ibumu bilang kamu sudah lama tidak menelepon ke rumah. Akhir pekan ini video call dia, ya.',
          ),
          question: { en: 'What does Dewi tell Adi?', id: 'Apa kata Dewi kepada Adi?' },
          options: [
            { en: 'Video-call his mum this weekend; she has not heard from him for a long time', id: 'Video call ibunya akhir pekan ini; sudah lama tidak ada kabar' },
            { en: 'His mum is coming to visit him this weekend', id: 'Ibunya akan menjenguknya akhir pekan ini' },
            { en: 'He should send money home this weekend', id: 'Dia harus kirim uang ke rumah akhir pekan ini' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Living side by side in the park', id: 'Hidup berdampingan di kawasan industri' },
            body: {
              en: "In the big Sulawesi parks thousands of Chinese and Indonesian staff live and work together. Canteens are split into halal and non-halal, there are places to pray, and Friday midday has a break for prayers. Many Indonesian workers send part of their wages home every month. Chinese colleagues go home for 春节, Indonesians for Lebaran (开斋节). Inviting each other to eat, learning a few words of the other's language and explaining your own customs plainly (\"I only eat halal\") prevents most misunderstandings.",
              id: 'Di kawasan industri besar di Sulawesi, ribuan pekerja Tionghoa dan Indonesia tinggal dan bekerja bersama. Kantin dibagi halal dan non-halal, ada tempat salat, dan Jumat siang ada jeda untuk salat Jumat. Banyak pekerja Indonesia mengirim sebagian gaji ke rumah setiap bulan. Rekan Tionghoa pulang saat 春节, orang Indonesia saat Lebaran (开斋节). Saling mengajak makan, belajar beberapa kata bahasa pihak lain, dan menjelaskan kebiasaan sendiri dengan terus terang ("saya cuma makan yang halal") mencegah kebanyakan salah paham.',
            },
            example: say(['春节', '快乐', '！', '开斋节', '见', '！'], 'Happy Spring Festival! See you at Lebaran!', 'Selamat Imlek! Sampai jumpa saat Lebaran!'),
          },
        },
      ],
    },
    {
      id: 'work-b-life-l3',
      title: { en: 'Dinner with the foreman', id: 'Makan dengan mandor' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Foreman,
          history: [],
          prompt: say(['阿迪', '，', '晚上', '一起', '去', '吃', '饺子', '吧', '，', '我', '请客', '。'], "Adi, let's go for dumplings tonight. My treat.", 'Adi, nanti malam makan pangsit bareng yuk, saya traktir.'),
          options: [
            { reply: DUMPLINGS },
            {
              reply: say(['不', '去', '，', '你们', '的', '菜', '不', '好吃', '。'], "No, your food isn't good.", 'Tidak, makanan kalian tidak enak.'),
              reaction: say(['这么', '说', '，', '我', '有点儿', '不', '舒服', '啊', '。'], "Put like that, it's a bit hurtful.", 'Kalau bilang begitu, saya agak tersinggung.'),
            },
            {
              reply: say(['好', '啊', '，', '什么', '肉', '都', '可以', '。'], 'Sure, any meat is fine.', 'Boleh, daging apa saja bisa.'),
              reaction: say(['你', '不', '是', '只_zhi', '吃', '清真', '的', '吗', '？', '饺子', '里', '有', '猪肉', '啊', '。'], "Don't you only eat halal? The dumplings have pork in them.", 'Bukannya kamu cuma makan yang halal? Pangsitnya isi babi lho.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Foreman,
          history: [],
          prompt: say(['星期', '五', '中午', '你', '要', '去', '做', '礼拜', '吧', '？', '几', '点', '回来', '？'], "You're going to prayers on Friday at noon, right? When will you be back?", 'Jumat siang kamu salat Jumat, kan? Jam berapa kembali?'),
          options: [
            { reply: BACK_BY },
            {
              reply: say(['不', '知道', '，', '做', '完', '再', '说', '吧', '。'], "Don't know. We'll see when it's done.", 'Tidak tahu, nanti saja setelah selesai.'),
              reaction: say(['我', '要', '安排', '人', '，', '你', '得_dei', '告诉', '我', '时间', '。'], 'I have to plan the staffing. You need to tell me a time.', 'Saya harus atur orang, kamu harus kasih tahu jamnya.'),
            },
            {
              reply: say(['我', '下午', '都', '不', '回来', '了', '。'], "I won't be back all afternoon.", 'Sore ini saya tidak kembali.'),
              reaction: say(['下午', '还', '要', '上班', '呢', '，', '做', '完', '礼拜', '就', '回来', '吧', '。'], "There's still work this afternoon. Come back after prayers.", 'Sore masih kerja, selesai salat langsung kembali ya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: say(['你', '住', '的', '地方', '怎么样', '？'], "What's your place like?", 'Tempat tinggalmu bagaimana?'),
          options: [
            { reply: ROOM },
            {
              reply: say(['很', '好', '，', '我', '一', '个', '人', '住', '一', '层', '楼', '。'], 'Great, I have a whole floor to myself.', 'Bagus, saya tinggal sendiri satu lantai.'),
              reaction: say(['一', '层', '楼', '？', '你', '是', '经理', '吗', '？'], 'A whole floor? Are you the manager?', 'Satu lantai? Memangnya kamu manajer?'),
            },
            {
              reply: say(['我', '每', '天', '都', '住', '在', '工厂', '里', '。'], 'I live in the factory every day.', 'Setiap hari saya tinggal di dalam pabrik.'),
              reaction: say(['工厂', '里', '能', '睡觉', '吗', '？', '你', '别', '太', '累', '了', '。'], "You can sleep in the factory? Don't wear yourself out.", 'Di pabrik bisa tidur? Jangan terlalu capek.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Foreman,
          prompt: say(['春节', '我', '回', '中国', '。', '你', '开斋节', '回', '家', '吗', '？'], "I'm going back to China for Spring Festival. Are you going home for Lebaran?", 'Saat Imlek saya pulang ke Tiongkok. Kamu pulang saat Lebaran?'),
          options: [
            say(['回', '，', '机票', '买', '好', '了', '。', '春节', '快乐', '！'], "Yes, ticket's bought. Happy Spring Festival!", 'Pulang, tiket sudah dibeli. Selamat Imlek!'),
            say(['春节', '是', '我们', '的', '节日', '。'], 'Spring Festival is our festival.', 'Imlek itu hari raya kami.'),
            say(['沙爹', '很', '便宜', '。'], 'Satay is cheap.', 'Sate murah.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: DUMPLINGS },
      ],
    },
    {
      id: 'work-b-life-l4',
      title: { en: 'Challenge: festival invitations', id: 'Tantangan: undangan hari raya' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: say(['工厂', '生活'], 'Factory life', 'Hidup di pabrik'),
          messages: [
            {
              from: Character.Foreman,
              sentence: say(['明天', '发', '工资', '，', '大家', '看', '一下', '银行卡', '。'], 'Wages go out tomorrow. Everyone check your bank card.', 'Besok gajian, semua cek kartu bank masing-masing.'),
            },
          ],
          reply: say(['好', '的', '，', '谢谢', '刘师傅', '！'], 'OK, thanks, Master Liu!', 'Baik, terima kasih, Pak Liu!'),
          distractors: ['大巴', '春节'],
        },
        {
          kind: K.Chat,
          speaker: Character.Foreman,
          history: [],
          prompt: say(['开斋节', '的', '时候', '，', '我们', '中国', '同事', '可以', '去', '你', '家', '看', '一下', '吗', '？'], 'At Lebaran, could we Chinese colleagues come and visit your family?', 'Saat Lebaran, kami rekan Tionghoa boleh berkunjung ke rumahmu?'),
          options: [
            { reply: say(['当然', '可以', '！', '欢迎', '你们', '来', '，', '我', '妈妈', '会', '做', '很', '多', '好吃', '的', '。'], "Of course! You're welcome. My mum will cook lots of good food.", 'Tentu boleh! Silakan datang, ibu saya akan masak banyak makanan enak.') },
            {
              reply: say(['不', '行', '，', '那', '是', '我们', '的', '节日', '。'], "No, that's our festival.", 'Tidak bisa, itu hari raya kami.'),
              reaction: say(['啊', '，', '对不起', '，', '我', '还', '以为', '可以', '去', '。'], 'Ah, sorry. I thought we could come.', 'Oh, maaf, saya kira boleh datang.'),
            },
            {
              reply: say(['我', '家', '太', '远', '了', '，', '你们', '找', '不', '到', '。'], "My home is too far, you'd never find it.", 'Rumah saya terlalu jauh, kalian tidak akan ketemu.'),
              reaction: say(['远', '没关系', '，', '我们', '可以', '坐', '车', '去', '。', '你', '不', '欢迎', '吗', '？'], "Far doesn't matter, we can drive. Aren't we welcome?", 'Jauh tidak apa-apa, kami bisa naik mobil. Kamu tidak menyambut kami?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: LIFE,
          question: say(['上班', '的', '大巴', '早上', '几', '点', '？'], 'What time is the morning shuttle bus?', 'Bus antar-jemput pagi jam berapa?'),
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: FRIDAY,
          distractors: ['下午', '春节'],
        },
        { kind: K.Speak, sentence: ROOM },
      ],
    },
  ],
};
