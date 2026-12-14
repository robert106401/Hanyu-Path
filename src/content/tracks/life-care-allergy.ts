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

/** NOODLE_MENU is the made-up menu of a small restaurant near campus. */
const NOODLE_MENU: Material = {
  kind: MaterialKind.Menu,
  title: say(['饭馆'], 'Restaurant', 'Restoran'),
  rows: [
    { words: say(['牛肉', '面'], 'Beef noodles', 'Mi daging sapi'), side: '¥22' },
    { words: say(['虾', '炒饭'], 'Shrimp fried rice', 'Nasi goreng udang'), side: '¥26' },
    { words: say(['鸡蛋', '炒饭'], 'Egg fried rice', 'Nasi goreng telur'), side: '¥16' },
    { words: say(['鸡肉', '饺子'], 'Chicken dumplings', 'Pangsit ayam'), side: '¥18' },
  ],
};

/** KIT_NOTICE is the made-up card stuck on the lid of the first-aid kit in a shared office kitchen. */
const KIT_NOTICE: Material = {
  kind: MaterialKind.Notice,
  title: say(['药箱'], 'First-aid kit', 'Kotak P3K'),
  rows: [
    { words: say(['里面', '有', '创可贴', '和', '感冒', '药'], 'Inside: plasters and cold medicine', 'Isi: plester luka dan obat flu'), side: '1' },
    { words: say(['手', '破', '了', '，', '先', '用', '水', '洗', '干净'], 'Cut your hand? Rinse it clean first', 'Tangan terluka? Bilas dulu sampai bersih'), side: '2' },
    { words: say(['严重', '的话', '，', '马上', '打', '电话'], 'If it is serious, phone at once', 'Kalau parah, segera telepon'), side: '120' },
    { words: say(['用', '完', '了', '请', '告诉', '办公室'], 'Used something up? Tell the office', 'Kalau habis, beri tahu kantor'), side: '!' },
  ],
};

// The kitchen scene in lesson 3, line by line, so later turns can show what was said before.
const OUCH = say(['啊', '！', '我', '的', '手', '破', '了', '，', '流', '血', '了', '。'], "Ouch! I've cut my hand. It's bleeding.", 'Aduh! Tanganku luka, berdarah.');
const DONT_MOVE = say(['别', '着急', '，', '先', '用', '水', '洗', '一下', '。'], "Don't panic. Rinse it with water first.", 'Jangan panik, bilas dulu dengan air.');
const WHERE_KIT = say(['洗', '好', '了', '。', '我们', '的', '药箱', '在', '哪儿', '？'], "Done. Where's our first-aid kit?", 'Sudah. Kotak P3K kita di mana?');
const IN_KITCHEN = say(['在', '厨房', '，', '我', '去', '拿', '。'], "In the kitchen. I'll get it.", 'Di dapur, saya ambilkan.');
const HERE_PLASTER = say(['给', '你', '创可贴', '。', '疼', '不', '疼', '？'], 'Here, a plaster. Does it hurt?', 'Ini plester lukanya. Sakit tidak?');
const A_BIT = say(['有点儿', '疼', '，', '不', '严重', '。', '谢谢', '你', '！'], "A bit, but it's not serious. Thank you!", 'Agak sakit, tapi tidak parah. Terima kasih!');

/**
 * LIFE_CARE_ALLERGY is the life line's allergy and first-aid scene: warning a restaurant about a food
 * allergy, helping a friend with a small cut, reading a first-aid kit and phoning for help. HSK 4 because
 * the core words 受伤, 血, 严重 and 皮肤 are level 4; scene words 虾, 创可贴 and 药箱 are not in the syllabus.
 * Language practice only: it gives no medical advice beyond what any first-aid card says.
 */
export const LIFE_CARE_ALLERGY: Unit = {
  id: 'life-care-allergy',
  level: 4,
  title: { en: 'Allergies and first aid', id: 'Alergi dan P3K' },
  scene: {
    en: 'Warn a restaurant about an allergy, help a friend with a cut and call for help',
    id: 'Memberi tahu restoran soal alergi, menolong teman yang terluka, dan meminta bantuan',
  },
  goal: {
    en: 'I can explain a food allergy, deal with a small injury and ask for help in Chinese.',
    id: 'Saya bisa menjelaskan alergi makanan, menangani luka kecil, dan meminta bantuan dalam bahasa Mandarin.',
  },
  emblem: '安',
  lessons: [
    {
      id: 'life-care-allergy-l1',
      title: { en: 'Allergy and first-aid words', id: 'Kata-kata alergi dan P3K' },
      teaches: ['虾', '创可贴', '药箱'],
      exercises: [
        {
          kind: K.NewWord,
          word: '虾',
          example: say(['我', '对', '虾', '过敏', '。'], "I'm allergic to shrimp.", 'Saya alergi udang.'),
        },
        { kind: K.ChooseMeaning, word: '虾', options: ['虾', '牛肉', '鸡蛋'] },
        {
          kind: K.NewWord,
          word: '创可贴',
          example: say(['你', '有', '创可贴', '吗', '？'], 'Do you have a plaster?', 'Kamu punya plester luka?'),
        },
        {
          kind: K.NewWord,
          word: '药箱',
          example: say(['药箱', '在', '厨房', '。'], 'The first-aid kit is in the kitchen.', 'Kotak P3K ada di dapur.'),
        },
        { kind: K.Listen, word: '创可贴', options: ['创可贴', '药箱', '虾'] },
        { kind: K.Match, words: ['虾', '创可贴', '药箱', '过敏', '受伤'] },
        { kind: K.ChooseHanzi, word: '药箱', options: ['药箱', '创可贴', '虾'] },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Allergies and emergencies in China', id: 'Alergi dan keadaan darurat di Tiongkok' },
            body: {
              en: 'Food allergies are less talked about in China, so say it clearly and early: 我对虾过敏 (I\'m allergic to shrimp). Many people carry a card with the sentence written on it. Small cuts are handled with a 创可贴 from the 药箱 that most homes and offices keep. The ambulance number is 120 and the police is 110. This unit practises language only; for any real health problem, see a doctor.',
              id: 'Alergi makanan jarang dibicarakan di Tiongkok, jadi sampaikan dengan jelas sejak awal: 我对虾过敏 (saya alergi udang). Banyak orang membawa kartu bertuliskan kalimat itu. Luka kecil ditangani dengan 创可贴 dari 药箱 yang ada di kebanyakan rumah dan kantor. Nomor ambulans 120, polisi 110. Unit ini hanya untuk latihan bahasa; untuk masalah kesehatan sungguhan, temui dokter.',
            },
            example: say(['我', '对', '虾', '过敏', '，', '请', '不要', '放', '虾', '。'], "I'm allergic to shrimp. Please don't add any.", 'Saya alergi udang, tolong jangan pakai udang.'),
          },
        },
      ],
    },
    {
      id: 'life-care-allergy-l2',
      title: { en: 'Order safely', id: 'Memesan dengan aman' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: NOODLE_MENU,
          question: say(['你', '对', '虾', '过敏', '。', '哪', '个', '菜', '不', '能', '吃', '？'], "You're allergic to shrimp. Which dish can't you eat?", 'Kamu alergi udang. Menu mana yang tidak boleh kamu makan?'),
          answer: 1,
        },
        {
          kind: K.Respond,
          speaker: Character.Waiter,
          prompt: say(['你', '好', '，', '想', '吃', '什么', '？'], 'Hello, what would you like?', 'Halo, mau makan apa?'),
          options: [
            say(['一', '个', '鸡蛋', '炒饭', '。', '我', '对', '虾', '过敏', '。'], "Egg fried rice. I'm allergic to shrimp.", 'Satu nasi goreng telur. Saya alergi udang.'),
            say(['我', '的', '手', '破', '了', '。'], "I've cut my hand.", 'Tangan saya luka.'),
            say(['药箱', '在', '哪儿', '？'], "Where's the first-aid kit?", 'Kotak P3K di mana?'),
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Waiter,
          history: [],
          prompt: say(['鸡蛋', '炒饭', '里', '没有', '虾', '，', '你', '放心', '。'], "There's no shrimp in the egg fried rice, don't worry.", 'Nasi goreng telur tidak ada udangnya, tenang saja.'),
          options: [
            { reply: say(['好', '的', '，', '谢谢', '！', '请', '告诉', '厨师', '。'], 'Great, thanks! Please tell the cook.', 'Baik, terima kasih! Tolong beri tahu juru masaknya.') },
            { reply: say(['那', '我', '要', '虾', '炒饭', '。'], "Then I'll have the shrimp fried rice.", 'Kalau begitu saya pesan nasi goreng udang.'), reaction: say(['你', '不', '是', '对', '虾', '过敏', '吗', '？'], "Aren't you allergic to shrimp?", 'Bukannya kamu alergi udang?') },
            { reply: say(['我', '不', '饿', '。'], "I'm not hungry.", 'Saya tidak lapar.'), reaction: say(['那', '你', '想', '喝', '什么', '？'], 'Then would you like something to drink?', 'Kalau begitu mau minum apa?') },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '对', '虾', '过敏', '，', '请', '不要', '放', '虾', '。'], "I'm allergic to shrimp. Please don't add any.", 'Saya alergi udang, tolong jangan pakai udang.'),
          distractors: ['创可贴', '药箱'],
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Friend,
          audio: say(
            ['我', '刚才', '吃', '了', '虾', '，', '现在', '皮肤', '上', '有', '很', '多', '红色', '的', '点', '，', '很', '难受', '。'],
            "I've just eaten shrimp, and now there are lots of red spots on my skin. I feel awful.",
            'Aku barusan makan udang, sekarang kulitku banyak bintik merah. Rasanya tidak enak sekali.',
          ),
          question: { en: "What's happened to your friend?", id: 'Apa yang terjadi pada temanmu?' },
          options: [
            { en: 'Red spots on the skin after eating shrimp', id: 'Bintik merah di kulit setelah makan udang' },
            { en: 'A cut hand from the kitchen', id: 'Tangan teriris di dapur' },
            { en: 'A cold with a sore throat', id: 'Flu dan sakit tenggorokan' },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Friend,
          prompt: say(['我', '很', '难受', '，', '怎么', '办', '？'], 'I feel awful. What should I do?', 'Aku merasa tidak enak. Harus bagaimana?'),
          options: [
            say(['别', '着急', '，', '我们', '马上', '去', '医院', '。'], "Don't panic. Let's go to the hospital right now.", 'Jangan panik, kita segera ke rumah sakit.'),
            say(['你', '再', '吃', '一些', '虾', '吧', '。'], 'Have some more shrimp.', 'Makan udang lagi saja.'),
            say(['我', '不', '饿', '。'], "I'm not hungry.", 'Saya tidak lapar.'),
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'life-care-allergy-l3',
      title: { en: 'A cut in the kitchen', id: 'Luka di dapur' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: OUCH,
          options: [
            { reply: say(['我们', '吃', '饭', '吧', '。'], "Let's eat.", 'Ayo makan.'), reaction: say(['我', '的', '手', '在', '流', '血', '！'], 'My hand is bleeding!', 'Tanganku berdarah!') },
            { reply: DONT_MOVE },
            { reply: say(['我', '对', '虾', '过敏', '。'], "I'm allergic to shrimp.", 'Saya alergi udang.'), reaction: say(['我', '是', '说', '，', '我', '受伤', '了', '！'], "I'm saying I've hurt myself!", 'Maksudku, aku terluka!') },
          ],
          answer: 1,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(OUCH), me(DONT_MOVE)],
          prompt: WHERE_KIT,
          options: [
            { reply: IN_KITCHEN },
            { reply: say(['在', '医院', '二', '楼', '。'], 'On the second floor of the hospital.', 'Di lantai dua rumah sakit.'), reaction: say(['不', '是', '，', '我们', '家', '的', '药箱', '！'], 'No, the first-aid kit at home!', 'Bukan, kotak P3K di rumah kita!') },
            { reply: say(['我', '不', '知道', '药箱', '是', '什么', '。'], "I don't know what a first-aid kit is.", 'Saya tidak tahu apa itu kotak P3K.'), reaction: say(['就', '是', '有', '创可贴', '的', '那', '个', '箱子', '。'], "It's the box with the plasters in it.", 'Itu kotak yang ada plester lukanya.') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(WHERE_KIT), me(IN_KITCHEN)],
          prompt: say(['谢谢', '。', '里面', '有', '创可贴', '吗', '？'], 'Thanks. Are there plasters in it?', 'Terima kasih. Ada plester luka di dalamnya?'),
          options: [
            { reply: say(['有', '感冒', '药', '。'], "There's cold medicine.", 'Ada obat flu.'), reaction: say(['我', '不', '是', '感冒', '，', '是', '手', '破', '了', '。'], "I don't have a cold, I've cut my hand.", 'Aku bukan flu, tanganku luka.') },
            { reply: say(['你', '自己', '去', '买', '吧', '。'], 'Go and buy some yourself.', 'Beli sendiri saja.'), reaction: say(['我', '的', '手', '还', '在', '流', '血', '呢', '！'], 'My hand is still bleeding!', 'Tanganku masih berdarah!') },
            { reply: HERE_PLASTER },
          ],
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [they(OUCH), me(HERE_PLASTER)],
          prompt: A_BIT,
          options: [
            { reply: say(['不', '客气', '。', '以后', '做', '饭', '要', '小心', '。'], "You're welcome. Be careful when cooking from now on.", 'Sama-sama. Lain kali hati-hati kalau masak.') },
            { reply: say(['我们', '去', '吃', '虾', '吧', '。'], "Let's go and eat shrimp.", 'Ayo makan udang.'), reaction: say(['你', '不', '是', '对', '虾', '过敏', '吗', '？'], "Aren't you allergic to shrimp?", 'Bukannya kamu alergi udang?') },
            { reply: say(['严重', '的话', '要', '去', '医院', '。'], 'If it gets serious, go to the hospital.', 'Kalau parah harus ke rumah sakit.'), reaction: say(['好', '，', '不过', '现在', '不', '疼', '了', '。'], "OK, but it doesn't hurt now.", 'Oke, tapi sekarang sudah tidak sakit.') },
          ],
          answer: 0,
        },
        {
          kind: K.Speak,
          sentence: say(['我', '对', '虾', '过敏', '。'], "I'm allergic to shrimp.", 'Saya alergi udang.'),
        },
      ],
    },
    {
      id: 'life-care-allergy-l4',
      title: { en: 'Challenge: get help', id: 'Tantangan: minta bantuan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: KIT_NOTICE,
          question: say(['同事', '的', '手', '破', '了', '，', '先', '做', '什么', '？'], 'A colleague has cut their hand. What do you do first?', 'Tangan rekan kerja terluka. Apa yang dilakukan pertama kali?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: KIT_NOTICE,
          question: say(['受伤', '很', '严重', '，', '怎么', '办', '？'], 'The injury is serious. What do you do?', 'Lukanya parah. Harus bagaimana?'),
          answer: 2,
        },
        {
          kind: K.Chat,
          speaker: Character.Staff,
          history: [],
          prompt: say(['你', '好', '，', '请问', '病人', '在', '哪儿', '？'], 'Hello, where is the patient?', 'Halo, pasiennya di mana?'),
          options: [
            { reply: say(['在', '学校', '对面', '的', '饭馆', '。', '我', '朋友', '过敏', '了', '，', '很', '严重', '。'], "At the restaurant opposite the school. My friend is having an allergic reaction. It's serious.", 'Di restoran seberang sekolah. Teman saya alergi, parah sekali.') },
            { reply: say(['我', '想', '要', '创可贴', '。'], "I'd like a plaster.", 'Saya mau plester luka.'), reaction: say(['请', '先', '告诉', '我', '地址', '。'], 'Please tell me the address first.', 'Tolong beri tahu alamatnya dulu.') },
            { reply: say(['我', '在', '吃', '饭', '。'], "I'm eating.", 'Saya sedang makan.'), reaction: say(['病人', '在', '哪儿', '？', '请', '告诉', '我', '地址', '。'], 'Where is the patient? Please give me the address.', 'Pasiennya di mana? Tolong beri tahu alamatnya.') },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Staff,
          audio: say(
            ['别', '着急', '，', '我们', '十', '分钟', '以后', '到', '。', '请', '在', '门口', '等', '我们', '。'],
            "Don't panic, we'll be there in ten minutes. Please wait for us at the door.",
            'Jangan panik, kami tiba sepuluh menit lagi. Tolong tunggu kami di depan pintu.',
          ),
          question: { en: 'What should you do now?', id: 'Apa yang harus kamu lakukan sekarang?' },
          options: [
            { en: 'Wait at the door; they arrive in ten minutes', id: 'Tunggu di depan pintu; mereka tiba sepuluh menit lagi' },
            { en: 'Take your friend to the hospital yourself', id: 'Bawa sendiri temanmu ke rumah sakit' },
            { en: 'Call again in an hour', id: 'Telepon lagi satu jam kemudian' },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['我', '朋友', '受伤', '了', '，', '请', '快', '来', '！'], 'My friend is hurt. Please come quickly!', 'Teman saya terluka, tolong cepat datang!'),
          distractors: ['虾', '创可贴'],
        },
        {
          kind: K.Speak,
          sentence: say(['我', '朋友', '受伤', '了', '，', '请', '快', '来', '！'], 'My friend is hurt. Please come quickly!', 'Teman saya terluka, tolong cepat datang!'),
        },
      ],
    },
  ],
};
