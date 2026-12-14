import {
  Character,
  ExerciseKind as K,
  MaterialKind,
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

/** VISIT is Mr Lin's programme for Friday, as Dewi prints it for the team. */
const VISIT: Material = {
  kind: MaterialKind.Notice,
  title: say(['林总', '的', '日程'], "Mr Lin's schedule", 'Jadwal Pak Lin'),
  rows: [
    { words: say(['到', '机场'], 'Lands at the airport', 'Tiba di bandara'), side: '11:00' },
    { words: say(['一起', '吃', '午饭'], 'Lunch together', 'Makan siang bersama'), side: '12:30' },
    { words: say(['去', '展厅'], 'Visit the showroom', 'Ke ruang pamer'), side: '14:00' },
    { words: say(['回', '宾馆', '休息'], 'Back to the hotel to rest', 'Kembali ke hotel untuk istirahat'), side: '16:00' },
  ],
};

const ARE_YOU_HERE = say(['你们', '好', '！', '你们', '是', '来', '接', '我', '的', '吗', '？'], 'Hello! Have you come to meet me?', 'Halo! Kalian datang menjemput saya?');
const WELCOME = say(['是', '的', '，', '林总', '您', '好', '！', '欢迎', '您', '来', '雅加达', '！'], 'Yes. Hello, Mr Lin! Welcome to Jakarta!', 'Ya. Selamat siang, Pak Lin! Selamat datang di Jakarta!');
const LATE_FLIGHT = say(
  ['飞机', '晚点', '了', '，', '让', '你们', '等', '了', '很', '长', '时间', '。'],
  'The flight was late. I kept you waiting a long time.',
  'Pesawatnya terlambat. Kalian jadi menunggu lama.',
);
const NOT_AT_ALL = say(['没关系', '。', '林总', '，', '路', '上', '累', '不', '累', '？'], "That's fine. Mr Lin, was the journey tiring?", 'Tidak apa-apa. Pak Lin, perjalanannya melelahkan?');
const HOT = say(['雅加达', '今天', '真', '热', '啊', '！'], "Jakarta's really hot today!", 'Jakarta panas sekali hari ini!');
const SHOW_HIM = say(['黛薇', '，', '你', '带', '林总', '去', '展厅', '看', '看', '。'], 'Dewi, take Mr Lin to see the showroom.', 'Dewi, ajak Pak Lin melihat ruang pamer.');
const THIS_WAY = say(['好', '的', '。', '林总', '，', '这边', '请', '。'], 'Of course. Mr Lin, this way please.', 'Baik. Pak Lin, silakan lewat sini.');
const ELECTRIC = say(['这些', '汽车', '都', '是', '用', '电', '的', '吗', '？'], 'Do all these cars run on electricity?', 'Semua mobil ini pakai listrik?');
const YES_ELECTRIC = say(
  ['对', '，', '都', '是', '用', '电', '的', '，', '在', '雅加达', '很', '多', '人', '买', '。'],
  'Yes, they are all electric. Lots of people in Jakarta buy them.',
  'Ya, semuanya listrik. Banyak orang di Jakarta membelinya.',
);

/**
 * WORK_1F_CLIENT is floor 1, unit 7 of the work line and its first challenge. On Friday a client,
 * Mr Lin, flies in from China. Dewi meets him at the airport, looks after him on the way, shows
 * him the showroom, sees him off, and Manager Zhang asks whether she would like to work here for
 * good, which leads into the job hunt on floor 2. Scene word: 展厅; name: 林总. All text is original.
 */
export const WORK_1F_CLIENT: Unit = {
  id: 'work-1f-client',
  level: 3,
  title: { en: 'Challenge: a visiting client', id: 'Tantangan: tamu klien' },
  scene: {
    en: 'A client flies in from China: Dewi meets him at the airport, shows him the showroom and sees him off',
    id: 'Seorang klien datang dari Tiongkok: Dewi menjemputnya di bandara, menunjukkan ruang pamer, dan mengantarnya pulang',
  },
  goal: {
    en: 'I can welcome a Chinese client, look after them on the way and show them round in simple Chinese.',
    id: 'Saya bisa menyambut klien Tionghoa, melayaninya di perjalanan, dan mengajaknya berkeliling dengan bahasa Mandarin sederhana.',
  },
  emblem: '客',
  lessons: [
    {
      id: 'work-1f-client-l1',
      title: { en: 'The visitor arrives', id: 'Tamu datang' },
      teaches: ['林总', '展厅'],
      exercises: [
        {
          kind: K.NewWord,
          word: '林总',
          example: say(['林总', '是', '我们', '的', '客人', '，', '他', '从', '中国', '来', '。'], 'Mr Lin is our visitor. He is coming from China.', 'Pak Lin tamu kami. Dia datang dari Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '展厅',
          example: say(['我们', '的', '展厅', '在', '一', '楼', '，', '里面', '有', '很', '多', '汽车', '。'], 'Our showroom is on the ground floor, with lots of cars inside.', 'Ruang pamer kami di lantai satu, di dalamnya banyak mobil.'),
        },
        { kind: K.ChooseMeaning, word: '展厅', options: ['展厅', '办公室', '宾馆'] },
        { kind: K.Listen, word: '林总', options: ['林总', '小陈', '经理'] },
        {
          kind: K.Spot,
          material: VISIT,
          question: say(['几', '点', '去', '展厅', '？'], 'What time is the showroom visit?', 'Jam berapa ke ruang pamer?'),
          answer: 2,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Colleague,
          audio: say(
            ['黛薇', '，', '林总', '出来', '了', '，', '他', '穿', '黑色', '的', '衣服', '，', '我们', '去', '门口', '接', '他', '。'],
            "Dewi, Mr Lin is coming out. He's wearing black. Let's meet him at the door.",
            'Dewi, Pak Lin sudah keluar. Dia memakai baju hitam. Ayo kita jemput di pintu.',
          ),
          question: { en: 'How will they find Mr Lin?', id: 'Bagaimana mereka mengenali Pak Lin?' },
          options: [
            { en: "He's wearing black; meet him at the door", id: 'Dia memakai baju hitam; jemput di pintu' },
            { en: "He's waiting at the hotel in black", id: 'Dia menunggu di hotel dengan baju hitam' },
            { en: "He's carrying a black bag at the car park", id: 'Dia membawa tas hitam di parkiran' },
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'work-1f-client-l2',
      title: { en: 'Welcome at the airport', id: 'Sambutan di bandara' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [],
          prompt: ARE_YOU_HERE,
          options: [
            { reply: WELCOME },
            {
              reply: say(['不', '是', '，', '我们', '来', '坐', '飞机', '。'], "No, we're here to catch a flight.", 'Bukan, kami mau naik pesawat.'),
              reaction: say(['啊', '？', '那', '你们', '为什么', '拿', '着', '我', '的', '名字', '？'], 'Oh? Then why are you holding my name?', 'Lho? Lalu kenapa kalian memegang nama saya?'),
            },
            {
              reply: say(['你', '是', '谁', '？'], 'Who are you?', 'Kamu siapa?'),
              reaction: say(['我', '是', '林总', '，', '你们', '公司', '的', '客人', '。'], "I'm Mr Lin, your company's visitor.", 'Saya Pak Lin, tamu perusahaan kalian.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [they(ARE_YOU_HERE), me(WELCOME)],
          prompt: LATE_FLIGHT,
          options: [
            { reply: NOT_AT_ALL },
            {
              reply: say(['你', '为什么', '晚点', '？'], 'Why are you late?', 'Kenapa Bapak terlambat?'),
              reaction: say(['不', '是', '我', '晚点', '，', '是', '飞机', '晚点', '。'], "It wasn't me who was late, it was the plane.", 'Bukan saya yang terlambat, pesawatnya yang terlambat.'),
            },
            {
              reply: say(['是', '的', '，', '我们', '等', '了', '两', '个', '小时', '。'], 'Yes, we waited two hours.', 'Ya, kami menunggu dua jam.'),
              reaction: say(['真', '不好意思', '。'], "I'm really sorry.", 'Saya benar-benar minta maaf.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [they(LATE_FLIGHT), me(NOT_AT_ALL)],
          prompt: HOT,
          options: [
            { reply: say(['是', '啊', '。', '车', '上', '有', '空调', '，', '我', '帮', '您', '拿', '行李', '。'], "It is. The car has air conditioning. Let me take your luggage.", 'Iya. Di mobil ada AC. Saya bawakan kopernya.') },
            {
              reply: say(['我', '不', '热', '。'], "I'm not hot.", 'Saya tidak kepanasan.'),
              reaction: say(['你', '习惯', '了', '，', '我', '还', '不', '习惯', '。'], "You're used to it. I'm not yet.", 'Kamu sudah terbiasa, saya belum.'),
            },
            {
              reply: say(['北京', '更', '热', '。'], "Beijing's hotter.", 'Beijing lebih panas.'),
              reaction: say(['现在', '北京', '是', '冬天', '，', '一点儿', '也', '不', '热', '。'], "It's winter in Beijing now. It's not hot at all.", 'Sekarang di Beijing musim dingin, sama sekali tidak panas.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Looking after a Chinese client', id: 'Melayani klien Tionghoa' },
            body: {
              en: 'Address the client by surname and title (林总), greet them first and offer to take their luggage: 我帮您拿行李. Small talk about the journey, the weather and the food is expected; business can wait until the office. Hand over and receive business cards with both hands and look at the card before putting it away. When praised, be modest about yourself (还要多学习) but speak proudly of your company. At meals the guest of honour usually sits facing the door, with the host beside them.',
              id: 'Panggil klien dengan marga dan jabatan (林总), sapa lebih dulu dan tawarkan membawa barangnya: 我帮您拿行李. Obrolan ringan tentang perjalanan, cuaca, dan makanan sudah biasa; urusan bisnis bisa menunggu sampai di kantor. Serahkan dan terima kartu nama dengan dua tangan, dan lihat kartunya sebelum disimpan. Kalau dipuji, rendah hatilah tentang dirimu (还要多学习), tetapi bicaralah dengan bangga tentang perusahaanmu. Saat makan, tamu kehormatan biasanya duduk menghadap pintu, dengan tuan rumah di sebelahnya.',
            },
            example: say(['林总', '，', '我', '帮', '您', '拿', '行李', '。'], 'Mr Lin, let me take your luggage.', 'Pak Lin, saya bawakan kopernya.'),
          },
        },
        { kind: K.Speak, sentence: WELCOME },
      ],
    },
    {
      id: 'work-1f-client-l3',
      title: { en: 'Show the showroom', id: 'Tunjukkan ruang pamer' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: SHOW_HIM,
          options: [
            { reply: THIS_WAY },
            {
              reply: say(['展厅', '在', '哪儿', '？'], "Where's the showroom?", 'Ruang pamernya di mana?'),
              reaction: say(['你', '不', '是', '去', '过_guo', '吗', '？', '在', '一', '楼', '。'], "Haven't you been there? It's on the ground floor.", 'Bukankah kamu sudah pernah ke sana? Di lantai satu.'),
            },
            {
              reply: say(['我', '很', '忙', '，', '小陈', '去', '吧', '。'], "I'm busy. Let Xiao Chen go.", 'Saya sibuk, biar Xiao Chen saja.'),
              reaction: say(['小陈', '在', '开会', '，', '你', '去', '吧', '。'], "Xiao Chen is in a meeting. You go.", 'Xiao Chen sedang rapat. Kamu saja.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [they(SHOW_HIM), me(THIS_WAY)],
          prompt: ELECTRIC,
          options: [
            { reply: YES_ELECTRIC },
            {
              reply: say(['这', '是', '我', '的', '汽车', '。'], 'This is my car.', 'Ini mobil saya.'),
              reaction: say(['是', '吗', '？', '你', '的', '汽车', '也', '在', '展厅', '里', '？'], 'Really? Your car is in the showroom too?', 'Oh ya? Mobilmu juga ada di ruang pamer?'),
            },
            {
              reply: say(['我', '不', '喜欢', '汽车', '。'], "I don't like cars.", 'Saya tidak suka mobil.'),
              reaction: say(['我', '是', '问', '你', '，', '这些', '汽车', '用', '不', '用', '电', '。'], "I'm asking whether these cars run on electricity.", 'Saya tanya, apakah mobil-mobil ini pakai listrik.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [they(ELECTRIC), me(YES_ELECTRIC)],
          prompt: say(['你', '的', '中文', '说', '得', '很', '好', '，', '在', '哪儿', '学', '的', '？'], 'Your Chinese is very good. Where did you learn it?', 'Bahasa Mandarinmu bagus sekali. Belajar di mana?'),
          options: [
            { reply: say(['谢谢', '林总', '，', '我', '在', '大学', '学', '了', '三', '年', '，', '还', '要', '多', '学习', '。'], "Thank you, Mr Lin. Three years at university, and I still have a lot to learn.", 'Terima kasih, Pak Lin. Saya belajar tiga tahun di kampus, masih harus banyak belajar.') },
            {
              reply: say(['是', '的', '，', '我', '的', '中文', '很', '好', '。'], 'Yes, my Chinese is very good.', 'Ya, bahasa Mandarin saya sangat bagus.'),
              reaction: say(['你', '很', '有意思', '。'], 'You are funny.', 'Kamu lucu.'),
            },
            {
              reply: say(['在', '饭馆', '学', '的', '。'], 'At a restaurant.', 'Di restoran.'),
              reaction: say(['在', '饭馆', '？', '真', '的', '吗', '？'], 'At a restaurant? Really?', 'Di restoran? Sungguh?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Client,
          prompt: say(['你们', '的', '展厅', '很', '漂亮', '，', '我', '很', '满意', '。'], 'Your showroom is beautiful. I am very pleased.', 'Ruang pamer kalian bagus sekali. Saya sangat puas.'),
          options: [
            say(['谢谢', '林总', '，', '欢迎', '您', '以后', '常', '来', '。'], 'Thank you, Mr Lin. Please come often.', 'Terima kasih, Pak Lin. Silakan sering datang.'),
            say(['我', '也', '很', '漂亮', '。'], "I'm beautiful too.", 'Saya juga cantik.'),
            say(['展厅', '在', '一', '楼', '。'], 'The showroom is on the ground floor.', 'Ruang pamer di lantai satu.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: YES_ELECTRIC },
      ],
    },
    {
      id: 'work-1f-client-l4',
      title: { en: 'Challenge: see the client off', id: 'Tantangan: mengantar klien' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: VISIT,
          question: say(['林总', '几', '点', '回', '宾馆', '？'], 'What time does Mr Lin go back to the hotel?', 'Jam berapa Pak Lin kembali ke hotel?'),
          answer: 3,
        },
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [],
          prompt: say(['下午', '我', '想', '回', '宾馆', '休息', '一下', '，', '可以', '吗', '？'], "I'd like to go back to the hotel for a rest this afternoon. Is that all right?", 'Sore ini saya ingin kembali ke hotel untuk istirahat. Boleh?'),
          options: [
            { reply: say(['当然', '可以', '。', '四', '点', '我们', '送', '您', '回', '宾馆', '。'], "Of course. We'll take you back to the hotel at four.", 'Tentu saja. Jam empat kami antar Bapak ke hotel.') },
            {
              reply: say(['不', '可以', '，', '您', '要', '工作', '。'], 'No, you have to work.', 'Tidak boleh, Bapak harus bekerja.'),
              reaction: say(['我', '是', '客人', '啊', '！'], "But I'm the visitor!", 'Tapi saya kan tamu!'),
            },
            {
              reply: say(['宾馆', '很', '远', '。'], 'The hotel is far.', 'Hotelnya jauh.'),
              reaction: say(['远', '吗', '？', '那', '几', '点', '回', '去', '比较', '好', '？'], 'Is it? Then what time would be best to go back?', 'Jauh? Jadi sebaiknya kembali jam berapa?'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['黛薇', '，', '林总', '明天', '上午', '十', '点', '的', '飞机', '，', '你', '八', '点', '去', '宾馆', '接', '他', '。'],
            "Dewi, Mr Lin flies at ten tomorrow morning. Pick him up at the hotel at eight.",
            'Dewi, pesawat Pak Lin besok jam sepuluh pagi. Jemput dia di hotel jam delapan.',
          ),
          question: { en: 'What does Dewi do tomorrow?', id: 'Apa yang Dewi lakukan besok?' },
          options: [
            { en: 'Pick Mr Lin up at the hotel at 8', id: 'Menjemput Pak Lin di hotel jam 8' },
            { en: 'Meet Mr Lin at the airport at 10', id: 'Bertemu Pak Lin di bandara jam 10' },
            { en: 'Show Mr Lin the showroom at 8', id: 'Menunjukkan ruang pamer kepada Pak Lin jam 8' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Client,
          history: [],
          prompt: say(['这', '两', '天', '谢谢', '你们', '的', '照顾', '！'], 'Thank you for looking after me these two days!', 'Terima kasih sudah melayani saya dua hari ini!'),
          options: [
            { reply: say(['不客气', '，', '欢迎', '您', '下', '次', '再', '来', '！'], "You're welcome. Please come again!", 'Sama-sama. Silakan datang lagi!') },
            {
              reply: say(['是', '的', '，', '我们', '很', '累', '。'], 'Yes, we are very tired.', 'Ya, kami capek sekali.'),
              reaction: say(['真', '不好意思', '，', '让', '你们', '累', '了', '。'], "I'm so sorry I tired you out.", 'Maaf sekali, saya membuat kalian lelah.'),
            },
            {
              reply: say(['照顾', '是', '什么', '意思', '？'], 'What does 照顾 mean?', 'Apa arti 照顾?'),
              reaction: say(['就', '是', '你们', '帮', '了', '我', '很', '多', '。'], 'It means you helped me a lot.', 'Artinya kalian banyak membantu saya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(
            ['黛薇', '，', '今天', '你', '做', '得', '很', '好', '。', '以后', '想', '不', '想', '来', '我们', '公司', '工作', '？'],
            'Dewi, you did very well today. Would you like to work for our company for good?',
            'Dewi, hari ini kerjamu bagus sekali. Mau bekerja di perusahaan kami nanti?',
          ),
          options: [
            { reply: say(['想', '！', '谢谢', '张经理', '，', '我', '会', '努力', '的', '。'], "Yes! Thank you, Manager Zhang. I'll work hard.", 'Mau! Terima kasih, Pak Zhang. Saya akan berusaha keras.') },
            {
              reply: say(['我', '想', '做', '经理', '。'], 'I want to be the manager.', 'Saya mau jadi manajer.'),
              reaction: say(['先', '从', '助理', '做', '起', '吧', '。'], 'Start as an assistant first.', 'Mulai dari asisten dulu.'),
            },
            {
              reply: say(['不', '想', '，', '我', '想', '回', '家', '。'], 'No, I want to go home.', 'Tidak, saya mau pulang.'),
              reaction: say(['好', '吧', '，', '你', '回', '家', '想', '一', '想', '。'], 'All right, go home and think it over.', 'Baiklah, pulang dan pikirkan dulu.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['欢迎', '您', '下', '次', '再', '来', '！'], 'Please come again!', 'Silakan datang lagi!'),
          distractors: ['展厅', '宾馆'],
        },
        { kind: K.Speak, sentence: say(['谢谢', '张经理', '，', '我', '会', '努力', '的', '。'], "Thank you, Manager Zhang. I'll work hard.", 'Terima kasih, Pak Zhang. Saya akan berusaha keras.') },
      ],
    },
  ],
};
