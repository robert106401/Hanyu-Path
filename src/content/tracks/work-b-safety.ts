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
const me = (sentence: Sentence): ChatLine => ({ mine: true, sentence });

/** SIGNS is the board of safety signs at the factory gate that Adi passes every morning. */
const SIGNS: Material = {
  kind: MaterialKind.Notice,
  title: say(['安全', '提醒'], 'Safety notice', 'Peringatan keselamatan'),
  rows: [
    { words: say(['危险', '！', '禁止', '进入'], 'Danger! No entry', 'Bahaya! Dilarang masuk') },
    { words: say(['禁止', '吸', '烟'], 'No smoking', 'Dilarang merokok') },
    { words: say(['必须', '戴', '安全帽', '和', '护目镜'], 'Safety helmet and goggles required', 'Wajib memakai helm dan kacamata pelindung') },
    { words: say(['必须', '穿', '劳保鞋'], 'Safety shoes required', 'Wajib memakai sepatu keselamatan') },
    { words: say(['出口', '在', '右边'], 'Exit on the right', 'Pintu keluar di sebelah kanan') },
  ],
};

const GOGGLES_Q = say(
  ['阿迪', '，', '你', '的', '护目镜', '呢', '？'],
  'Adi, where are your goggles?',
  'Adi, kacamata pelindungmu mana?',
);
const FETCH = say(
  ['对不起', '，', '我', '马上', '去', '拿', '，', '戴', '好', '再', '进来', '。'],
  "Sorry, I'll go and get them now, and come back in once they're on.",
  'Maaf, saya ambil sekarang, setelah dipakai baru masuk lagi.',
);
const FIRE_Q = say(
  ['如果', '着火', '了', '，', '你', '先', '做', '什么', '？'],
  'If there is a fire, what do you do first?',
  'Kalau terjadi kebakaran, apa yang kamu lakukan dulu?',
);
const FIRE = say(
  ['先', '喊', '大家', '，', '然后', '从', '最', '近', '的', '出口', '出去', '，', '再', '打', '电话', '。'],
  'First shout to everyone, then get out by the nearest exit, then phone.',
  'Pertama teriakkan ke semua orang, lalu keluar lewat pintu terdekat, baru menelepon.',
);
const SAFE = say(
  ['习惯', '了', '。', '规定', '很', '严格', '，', '只要', '戴', '好', '安全帽', '，', '就', '很', '安全', '。'],
  "I'm used to it. The rules are strict; as long as you wear your helmet properly, it's very safe.",
  'Sudah terbiasa. Aturannya ketat; asal helmnya dipakai dengan benar, aman sekali.',
);

/**
 * WORK_B_SAFETY is unit 1 of the work line's industrial-park pack. Adi, a technician at the
 * company's factory in a Sulawesi industrial park, reads the safety signs at the gate, hears the
 * drill announcement, is caught without his goggles by the foreman 刘师傅, and tells Dewi on a
 * video call that the place is safe as long as you follow the rules. Scene words: 护目镜, 劳保鞋,
 * 警报; names: 阿迪, 刘师傅. All text is original.
 */
export const WORK_B_SAFETY: Unit = {
  id: 'work-b-safety',
  level: 4,
  title: { en: 'Safety signs', id: 'Rambu keselamatan' },
  scene: {
    en: "Adi starts at the Sulawesi factory: safety signs at the gate, a fire drill and a foreman who misses nothing",
    id: 'Adi mulai bekerja di pabrik Sulawesi: rambu keselamatan di gerbang, latihan kebakaran, dan mandor yang teliti',
  },
  goal: {
    en: "I can read an industrial park's safety signs and rules, follow a safety briefing, and put things right at once when I'm reminded.",
    id: 'Saya bisa membaca rambu dan aturan keselamatan kawasan industri, mengikuti pengarahan keselamatan, dan langsung memperbaiki kesalahan saat diingatkan.',
  },
  emblem: '危',
  lessons: [
    {
      id: 'work-b-safety-l1',
      title: { en: 'Gear up at the gate', id: 'Perlengkapan di gerbang' },
      teaches: ['阿迪', '刘师傅', '护目镜', '劳保鞋', '警报'],
      exercises: [
        {
          kind: K.NewWord,
          word: '阿迪',
          example: say(['我', '叫', '阿迪', '，', '在', '苏拉威西', '的', '工厂', '工作', '。'], "I'm Adi. I work at the factory in Sulawesi.", 'Saya Adi, bekerja di pabrik di Sulawesi.'),
        },
        {
          kind: K.NewWord,
          word: '刘师傅',
          example: say(['刘师傅', '是', '我们', '的', '负责人', '，', '他', '说话', '很', '直接', '。'], "Master Liu is our foreman. He's very direct.", 'Pak Liu mandor kami, bicaranya sangat terus terang.'),
        },
        {
          kind: K.NewWord,
          word: '护目镜',
          example: say(['在', '这儿', '工作', '要', '戴', '护目镜', '，', '保护', '眼睛', '。'], 'Working here you wear goggles to protect your eyes.', 'Bekerja di sini harus memakai kacamata pelindung untuk melindungi mata.'),
        },
        {
          kind: K.NewWord,
          word: '劳保鞋',
          example: say(['进', '工厂', '要', '穿', '劳保鞋', '，', '保护', '脚', '。'], 'In the factory you wear safety shoes to protect your feet.', 'Masuk pabrik harus memakai sepatu keselamatan untuk melindungi kaki.'),
        },
        {
          kind: K.NewWord,
          word: '警报',
          example: say(['听', '到', '警报', '，', '大家', '马上', '从', '出口', '出去', '。'], 'When you hear the alarm, everyone leaves by the exits at once.', 'Begitu mendengar alarm, semua segera keluar lewat pintu keluar.'),
        },
        { kind: K.ChooseMeaning, word: '护目镜', options: ['护目镜', '眼镜', '安全帽'] },
        { kind: K.Listen, word: '劳保鞋', options: ['劳保鞋', '护目镜', '警报'] },
        { kind: K.Match, words: ['护目镜', '劳保鞋', '警报', '反光衣', '灭火器'] },
        {
          kind: K.Build,
          sentence: say(['进', '工厂', '要', '穿', '劳保鞋', '，', '戴', '护目镜', '。'], 'In the factory, wear safety shoes and goggles.', 'Di pabrik harus memakai sepatu keselamatan dan kacamata pelindung.'),
          distractors: ['反光衣', '脚'],
        },
      ],
    },
    {
      id: 'work-b-safety-l2',
      title: { en: 'Signs and drills', id: 'Rambu dan latihan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: SIGNS,
          question: say(['哪个', '地方', '不', '能', '进去', '？'], 'Which place must you not go into?', 'Tempat mana yang tidak boleh dimasuki?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: SIGNS,
          question: say(['脚', '上', '要', '穿', '什么', '？'], 'What must you wear on your feet?', 'Kaki harus memakai apa?'),
          answer: 3,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.Announcement,
          speaker: Character.Staff,
          audio: say(
            ['各位', '同事', '请', '注意', '，', '今天', '下午', '三', '点', '有', '安全', '练习', '，', '听', '到', '警报', '以后', '，', '大家', '从', '最', '近', '的', '出口', '出去', '。'],
            'Attention all staff: there is a safety drill at three this afternoon. When you hear the alarm, leave by the nearest exit.',
            'Perhatian semua rekan: sore ini jam tiga ada latihan keselamatan. Setelah mendengar alarm, keluar lewat pintu terdekat.',
          ),
          question: { en: 'What should you do at three o\'clock?', id: 'Apa yang harus dilakukan jam tiga?' },
          options: [
            { en: 'Leave by the nearest exit when the alarm sounds', id: 'Keluar lewat pintu terdekat saat alarm berbunyi' },
            { en: 'Stay at your machine and wait for the foreman', id: 'Tetap di mesin dan menunggu mandor' },
            { en: 'Go to the canteen for a safety talk', id: 'Ke kantin untuk pengarahan keselamatan' },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Foreman,
          audio: say(
            ['阿迪', '，', '明天', '早上', '七', '点', '半', '开', '安全', '会', '，', '新', '来', '的', '工人', '你', '帮', '我', '翻译', '一下', '。'],
            "Adi, there's a safety meeting at seven thirty tomorrow morning. Translate for the new workers for me.",
            'Adi, besok pagi jam setengah delapan ada rapat keselamatan. Tolong terjemahkan untuk pekerja baru.',
          ),
          question: { en: 'What does Master Liu ask Adi to do?', id: 'Pak Liu minta Adi melakukan apa?' },
          options: [
            { en: 'Interpret for new workers at tomorrow\'s 7:30 safety meeting', id: 'Menerjemahkan untuk pekerja baru di rapat keselamatan besok jam 07.30' },
            { en: 'Bring new helmets for the workers at 7:30', id: 'Membawa helm baru untuk pekerja jam 07.30' },
            { en: 'Start work half an hour early tomorrow', id: 'Mulai kerja setengah jam lebih awal besok' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Safety in a Chinese-run industrial park', id: 'Keselamatan di kawasan industri milik Tiongkok' },
            body: {
              en: 'Signs in the big Sulawesi parks are usually in three languages: Chinese, Indonesian and English. Most shifts start with a few minutes of safety talk, and going in without a helmet or goggles can cost you a fine. If someone reminds you, just fix it at once; arguing looks worse than the mistake. 刘师傅 is how you address an experienced worker or foreman: surname + 师傅.',
              id: 'Rambu di kawasan industri besar di Sulawesi biasanya tiga bahasa: Mandarin, Indonesia, dan Inggris. Kebanyakan sif dimulai dengan pengarahan keselamatan beberapa menit, dan masuk tanpa helm atau kacamata pelindung bisa kena denda. Kalau diingatkan, langsung perbaiki; membantah terlihat lebih buruk daripada kesalahannya. 刘师傅 adalah sapaan untuk pekerja senior atau mandor: marga + 师傅.',
            },
            example: say(['刘师傅', '，', '对不起', '，', '我', '马上', '戴', '好', '。'], "Sorry, Master Liu, I'll put it on right away.", 'Maaf, Pak Liu, segera saya pakai.'),
          },
        },
      ],
    },
    {
      id: 'work-b-safety-l3',
      title: { en: 'Caught without goggles', id: 'Ketahuan tanpa kacamata' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Foreman,
          history: [],
          prompt: GOGGLES_Q,
          options: [
            { reply: FETCH },
            {
              reply: say(['我', '只', '进去', '一', '分钟', '，', '没关系', '吧', '？'], "I'm only going in for a minute, that's fine, right?", 'Saya cuma masuk semenit, tidak apa-apa kan?'),
              reaction: say(['一', '分钟', '也', '不', '行', '！', '眼睛', '坏', '了', '怎么', '办', '？'], "Not even for a minute! What if you hurt your eyes?", 'Semenit pun tidak boleh! Kalau matamu rusak bagaimana?'),
            },
            {
              reply: say(['护目镜', '太', '热', '了', '，', '我', '不', '想', '戴', '。'], "Goggles are too hot, I don't want to wear them.", 'Kacamatanya terlalu panas, saya tidak mau pakai.'),
              reaction: say(['热', '也', '要', '戴', '，', '这', '是', '规定', '。'], "Hot or not, you wear them. That's the rule.", 'Panas pun harus dipakai, itu aturannya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Foreman,
          history: [me(FETCH)],
          prompt: FIRE_Q,
          options: [
            { reply: FIRE },
            {
              reply: say(['先', '回去', '拿', '我', '的', '手机', '。'], 'First go back for my phone.', 'Kembali dulu mengambil HP saya.'),
              reaction: say(['手机', '比', '你', '的', '安全', '重要', '吗', '？'], 'Is your phone more important than your safety?', 'HP lebih penting daripada keselamatanmu?'),
            },
            {
              reply: say(['坐', '电梯', '下', '楼', '，', '比较', '快', '。'], "Take the lift down, it's quicker.", 'Naik lift ke bawah, lebih cepat.'),
              reaction: say(['着火', '的', '时候', '千万', '别', '坐', '电梯', '，', '走', '楼梯', '。'], 'Never take the lift in a fire. Use the stairs.', 'Saat kebakaran jangan sekali-kali naik lift, pakai tangga.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Friend,
          history: [],
          prompt: say(['阿迪', '，', '你', '在', '工厂', '习惯', '吗', '？', '那边', '危险', '不', '危险', '？'], "Adi, are you used to the factory? Is it dangerous there?", 'Adi, sudah terbiasa di pabrik? Di sana berbahaya tidak?'),
          options: [
            { reply: SAFE },
            {
              reply: say(['很', '危险', '，', '每', '天', '都', '有', '人', '受伤', '。'], "Very dangerous. Someone gets hurt every day.", 'Bahaya sekali, setiap hari ada yang terluka.'),
              reaction: say(['每', '天', '？', '你', '上', '个', '星期', '还', '说', '很', '安全', '呢', '。'], 'Every day? Last week you said it was very safe.', 'Setiap hari? Minggu lalu kamu bilang aman sekali.'),
            },
            {
              reply: say(['我', '没有', '看', '规定', '，', '不', '太', '清楚', '。'], "I haven't read the rules, I'm not sure.", 'Saya belum baca aturannya, kurang tahu.'),
              reaction: say(['规定', '一定', '要', '看', '啊', '，', '安全', '最', '重要', '。'], 'You have to read the rules! Safety comes first.', 'Aturannya harus dibaca dong, keselamatan paling penting.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Foreman,
          prompt: say(['新', '工人', '都', '听', '懂', '了', '吗', '？'], 'Did the new workers all understand?', 'Pekerja baru sudah paham semua?'),
          options: [
            say(['听', '懂', '了', '。', '有', '两', '个', '人', '问', '吸', '烟', '的', '地方', '在', '哪儿', '。'], 'Yes. Two of them asked where the smoking area is.', 'Sudah paham. Ada dua orang yang tanya tempat merokok di mana.'),
            say(['他们', '都', '不', '想', '听', '。'], "None of them wanted to listen.", 'Mereka semua tidak mau dengar.'),
            say(['灭火器', '是', '红色', '的', '。'], 'Fire extinguishers are red.', 'Alat pemadam api warnanya merah.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: FIRE },
      ],
    },
    {
      id: 'work-b-safety-l4',
      title: { en: 'Challenge: safety walk', id: 'Tantangan: keliling keselamatan' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: say(['安全', '小组'], 'Safety team', 'Tim keselamatan'),
          messages: [
            {
              from: Character.Foreman,
              sentence: say(['明天', '检查', '安全', '，', '大家', '都', '要', '戴', '好', '安全帽', '和', '护目镜', '。'], 'Safety check tomorrow. Everyone wears helmet and goggles.', 'Besok cek keselamatan, semua wajib memakai helm dan kacamata pelindung.'),
            },
          ],
          reply: say(['收到', '，', '我', '告诉', '新', '工人', '。'], "Got it, I'll tell the new workers.", 'Siap, saya kabari pekerja baru.'),
          distractors: ['劳保鞋', '吸'],
        },
        {
          kind: K.Chat,
          speaker: Character.Foreman,
          history: [],
          prompt: say(['阿迪', '，', '那边', '有', '人', '在', '吸', '烟', '，', '你', '去', '说', '一下', '。'], "Adi, someone's smoking over there. Go and say something.", 'Adi, ada yang merokok di sana, tolong tegur.'),
          options: [
            { reply: say(['好', '，', '我', '马上', '去', '告诉', '他', '，', '这里', '禁止', '吸', '烟', '，', '要', '去', '外面', '。'], "OK, I'll tell him now: no smoking here, he has to go outside.", 'Baik, segera saya bilang: di sini dilarang merokok, harus ke luar.') },
            {
              reply: say(['他', '是', '我', '的', '朋友', '，', '不', '用', '说', '了', '吧', '。'], "He's my friend, no need to say anything, is there?", 'Dia teman saya, tidak usah ditegur, ya?'),
              reaction: say(['朋友', '也', '要', '安全', '！', '着火', '了', '谁', '负责', '？'], 'Friends need to be safe too! Who answers for it if there is a fire?', 'Teman juga harus aman! Kalau terbakar siapa yang tanggung jawab?'),
            },
            {
              reply: say(['我', '也', '想', '吸', '一下', '。'], "I fancy a smoke too.", 'Saya juga mau merokok.'),
              reaction: say(['你', '开玩笑', '吗', '？', '这里', '禁止', '吸', '烟', '！'], 'Are you joking? No smoking here!', 'Kamu bercanda? Di sini dilarang merokok!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: SIGNS,
          question: say(['出口', '在', '哪儿', '？'], 'Where is the exit?', 'Pintu keluar di mana?'),
          answer: 4,
        },
        {
          kind: K.Build,
          sentence: say(['这里', '很', '危险', '，', '没有', '戴', '安全帽', '的', '人', '禁止', '进入', '。'], "It's dangerous here: no entry without a safety helmet.", 'Di sini berbahaya, yang tidak memakai helm dilarang masuk.'),
          distractors: ['出口', '护目镜'],
        },
        { kind: K.Speak, sentence: SAFE },
      ],
    },
  ],
};
