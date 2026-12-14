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

/** DIRECTORY is the floor sign in the lobby of the (made-up) company's Jakarta office. */
const DIRECTORY: Material = {
  kind: MaterialKind.Directory,
  title: say(['公司', '办公室'], 'Company offices', 'Kantor perusahaan'),
  rows: [
    { words: say(['经理', '办公室'], "Manager's office", 'Ruang manajer'), side: '5F' },
    { words: say(['会议', '室'], 'Meeting room', 'Ruang rapat'), side: '3F' },
    { words: say(['办公室'], 'Main office', 'Kantor utama'), side: '2F' },
    { words: say(['洗手间'], 'Restrooms', 'Toilet'), side: '1F' },
  ],
};

// Dewi's first conversation with the manager, line by line, so later turns show what came before.
const NEW_ASSISTANT = say(['你', '好', '！', '你', '是', '新', '来', '的', '助理', '吧', '？'], "Hello! You're the new assistant, right?", 'Halo! Kamu asisten yang baru, ya?');
const I_AM_DEWI = say(
  ['是', '，', '我', '叫', '黛薇', '。', '很', '高兴', '认识', '您', '！'],
  "Yes, I'm Dewi. Very nice to meet you!",
  'Ya, saya Dewi. Senang sekali berkenalan dengan Bapak!',
);
const HOW_LONG = say(
  ['欢迎', '！', '你', '会', '说', '中文', '，', '太', '好', '了', '。', '你', '学', '了', '多', '长', '时间', '？'],
  'Welcome! You speak Chinese, wonderful. How long have you been learning?',
  'Selamat datang! Kamu bisa berbahasa Mandarin, bagus sekali. Sudah belajar berapa lama?',
);
const THREE_YEARS = say(['我', '学', '了', '三', '年', '。'], "I've been learning for three years.", 'Saya sudah belajar tiga tahun.');
const THIS_COLLEAGUE = say(
  ['这', '是', '我们', '的', '同事', '。', '有', '问题', '可以', '问', '他', '。'],
  'This is our colleague. If you have questions you can ask him.',
  'Ini rekan kerja kita. Kalau ada pertanyaan, kamu bisa tanya dia.',
);
const PLEASE_HELP = say(['你', '好', '！', '以后', '请', '你', '多', '帮助', '我', '。'], 'Hi! Please help me out from now on.', 'Halo! Mohon bantuannya ke depannya.');
const YOUR_DESK = say(['你', '的', '桌子', '在', '这儿', '，', '电脑', '也', '在', '这儿', '。'], 'Your desk is here, and the computer too.', 'Mejamu di sini, komputernya juga di sini.');
const THANKS = say(['好', '，', '谢谢', '你', '！'], 'Great, thank you!', 'Baik, terima kasih!');
const PARDON = say(['对不起', '，', '我', '不', '明白', '。'], "Sorry, I don't understand.", 'Maaf, saya tidak mengerti.');

/**
 * WORK_FIRST_DAY is the work line's sample unit (floor 1, unit 1). Dewi, 23, from Jakarta, starts
 * a month as a temporary assistant in the Jakarta office of a Chinese company: she meets the
 * manager and a colleague, finds her way round the office and catches her first meeting time.
 * The learner speaks as Dewi. HSK 3 words throughout plus one scene word (助理) and one name (黛薇).
 * All text is original.
 */
export const WORK_FIRST_DAY: Unit = {
  id: 'work-first-day',
  level: 3,
  title: { en: 'First day at work', id: 'Hari pertama kerja' },
  scene: {
    en: "Dewi's first day as an assistant: meet the manager, introduce herself and find the meeting room",
    id: 'Hari pertama Dewi sebagai asisten: bertemu manajer, memperkenalkan diri, dan mencari ruang rapat',
  },
  goal: {
    en: 'I can introduce myself to a Chinese manager and colleague and follow simple first-day instructions.',
    id: 'Saya bisa memperkenalkan diri kepada manajer dan rekan kerja Tionghoa dan mengikuti arahan sederhana di hari pertama.',
  },
  emblem: '班',
  lessons: [
    {
      id: 'work-first-day-l1',
      title: { en: 'Meet your new team', id: 'Kenalan dengan tim baru' },
      teaches: ['黛薇', '助理'],
      exercises: [
        {
          kind: K.NewWord,
          word: '黛薇',
          example: say(['我', '叫', '黛薇', '，', '我', '是', '雅加达', '人', '。'], "I'm Dewi, I'm from Jakarta.", 'Nama saya Dewi, saya orang Jakarta.'),
        },
        {
          kind: K.NewWord,
          word: '助理',
          example: say(['我', '是', '新', '来', '的', '助理', '。'], "I'm the new assistant.", 'Saya asisten yang baru.'),
        },
        {
          kind: K.NewWord,
          word: '经理',
          example: say(['经理', '是', '中国', '人', '。'], 'The manager is Chinese.', 'Manajernya orang Tiongkok.'),
        },
        {
          kind: K.NewWord,
          word: '同事',
          example: say(['他', '是', '我', '的', '同事', '。'], 'He is my colleague.', 'Dia rekan kerja saya.'),
        },
        { kind: K.ChooseMeaning, word: '助理', options: ['助理', '经理', '同事'] },
        { kind: K.Match, words: ['经理', '同事', '助理', '公司', '办公室'] },
        { kind: K.Listen, word: '助理', options: ['助理', '经理', '欢迎'] },
        {
          kind: K.Build,
          sentence: say(['我', '是', '新', '来', '的', '助理', '。'], "I'm the new assistant.", 'Saya asisten yang baru.'),
          distractors: ['经理', '同事'],
        },
      ],
    },
    {
      id: 'work-first-day-l2',
      title: { en: 'Find your way', id: 'Mencari jalan' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: DIRECTORY,
          question: say(['经理', '办公室', '在', '几', '楼', '？'], "Which floor is the manager's office on?", 'Ruang manajer di lantai berapa?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: DIRECTORY,
          question: say(['在', '哪儿', '开会', '？'], 'Where are meetings held?', 'Di mana rapat diadakan?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Manager,
          audio: say(
            ['黛薇', '，', '下午', '三', '点', '在', '会议', '室', '开会', '，', '别', '忘', '了', '。'],
            "Dewi, there's a meeting at three this afternoon in the meeting room. Don't forget.",
            'Dewi, jam tiga sore ada rapat di ruang rapat. Jangan lupa.',
          ),
          question: { en: 'When is the meeting?', id: 'Kapan rapatnya?' },
          options: [
            { en: '3 pm today', id: 'Jam 3 sore ini' },
            { en: '3 am tomorrow', id: 'Jam 3 pagi besok' },
            { en: '10 am today', id: 'Jam 10 pagi ini' },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: DIRECTORY,
          question: say(['下午', '三', '点', '，', '黛薇', '要', '去', '几', '楼', '？'], 'At three this afternoon, which floor does Dewi go to?', 'Jam tiga sore, Dewi harus ke lantai berapa?'),
          answer: 1,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'How to address your manager', id: 'Cara memanggil atasan' },
            body: {
              en: 'Chinese colleagues call a manager by surname plus title, such as 张经理, and the top boss 张总. First names are not used for bosses. When a manager says 马上 (right away), they usually mean today, often within the hour, so say when you will be done.',
              id: 'Rekan kerja Tionghoa memanggil manajer dengan marga ditambah jabatan, misalnya 张经理, dan bos tertinggi 张总. Nama depan tidak dipakai untuk atasan. Kalau manajer bilang 马上 (segera), biasanya maksudnya hari ini, sering dalam satu jam, jadi sampaikan kapan pekerjaanmu selesai.',
            },
            example: say(['经理', '，', '我', '马上', '去', '。'], "Manager, I'll go right away.", 'Pak Manajer, saya segera ke sana.'),
          },
        },
      ],
    },
    {
      id: 'work-first-day-l3',
      title: { en: 'Introduce yourself', id: 'Perkenalkan dirimu' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: NEW_ASSISTANT,
          options: [
            { reply: I_AM_DEWI },
            { reply: say(['我', '不', '是', '经理', '。'], "I'm not the manager.", 'Saya bukan manajer.'), reaction: say(['我', '知道', '。', '你', '是', '黛薇', '吗', '？'], 'I know. Are you Dewi?', 'Saya tahu. Kamu Dewi?') },
            { reply: say(['你', '好', '，', '我', '在', '雅加达', '。'], "Hello, I'm in Jakarta.", 'Halo, saya di Jakarta.'), reaction: say(['对', '，', '我们', '都', '在', '雅加达', '。', '你', '叫', '什么', '名字', '？'], "Yes, we're all in Jakarta. What's your name?", 'Ya, kita semua di Jakarta. Siapa namamu?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(NEW_ASSISTANT), me(I_AM_DEWI)],
          prompt: HOW_LONG,
          options: [
            { reply: THREE_YEARS },
            { reply: say(['我', '是', '印度尼西亚', '人', '。'], "I'm Indonesian.", 'Saya orang Indonesia.'), reaction: say(['我', '知道', '。', '我', '问', '你', '学', '了', '多', '长', '时间', '。'], 'I know. I asked how long you have been learning.', 'Saya tahu. Saya tanya sudah belajar berapa lama.') },
            { reply: say(['我', '学', '了', '很', '多', '。'], "I've learned a lot.", 'Saya sudah belajar banyak.'), reaction: say(['很', '好', '！', '一', '年', '？', '两', '年', '？'], 'Great! One year? Two?', 'Bagus! Satu tahun? Dua tahun?') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [they(HOW_LONG), me(THREE_YEARS)],
          prompt: THIS_COLLEAGUE,
          options: [
            { reply: PLEASE_HELP },
            { reply: say(['好', '，', '我', '不', '问', '。'], "OK, I won't ask.", 'Oke, saya tidak akan tanya.'), reaction: say(['有', '问题', '一定', '要', '问', '！'], 'If you have questions you must ask!', 'Kalau ada pertanyaan, harus tanya!') },
            { reply: say(['他', '是', '经理', '吗', '？'], 'Is he the manager?', 'Dia manajernya?'), reaction: say(['不', '是', '，', '他', '是', '你', '的', '同事', '。'], "No, he's your colleague.", 'Bukan, dia rekan kerjamu.') },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [they(THIS_COLLEAGUE), me(PLEASE_HELP)],
          prompt: YOUR_DESK,
          options: [
            { reply: THANKS },
            { reply: say(['我', '不', '要', '电脑', '。'], "I don't want a computer.", 'Saya tidak mau komputer.'), reaction: say(['上班', '要', '用', '电脑', '。'], 'You need a computer for work.', 'Kerja perlu pakai komputer.') },
            { reply: say(['这', '是', '我', '的', '家', '吗', '？'], 'Is this my home?', 'Ini rumah saya?'), reaction: say(['这', '不', '是', '家', '，', '这', '是', '办公室', '。'], "This isn't home, this is the office.", 'Ini bukan rumah, ini kantor.') },
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: say(['很', '高兴', '认识', '您', '，', '我', '是', '新', '来', '的', '助理', '。'], "Very nice to meet you, I'm the new assistant.", 'Senang berkenalan dengan Bapak, saya asisten yang baru.') },
      ],
    },
    {
      id: 'work-first-day-l4',
      title: { en: 'Challenge: day one', id: 'Tantangan: hari pertama' },
      teaches: [],
      exercises: [
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Colleague,
          audio: say(
            ['黛薇', '，', '会议', '室', '在', '三', '楼', '，', '经理', '办公室', '在', '五', '楼', '。'],
            "Dewi, the meeting room is on the third floor and the manager's office is on the fifth.",
            'Dewi, ruang rapat di lantai tiga, ruang manajer di lantai lima.',
          ),
          question: { en: 'Where is the meeting room?', id: 'Di mana ruang rapat?' },
          options: [
            { en: 'Third floor', id: 'Lantai tiga' },
            { en: 'Fifth floor', id: 'Lantai lima' },
            { en: 'Second floor', id: 'Lantai dua' },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['黛薇', '，', '下午', '三', '点', '开会', '，', '你', '也', '来', '。'], 'Dewi, meeting at three this afternoon. You come too.', 'Dewi, jam tiga sore rapat, kamu ikut juga.'),
          options: [
            { reply: say(['好', '，', '在', '会议', '室', '吗', '？'], 'OK, in the meeting room?', 'Baik, di ruang rapat?') },
            { reply: say(['我', '下午', '不', '上班', '。'], "I don't work in the afternoon.", 'Saya sore tidak masuk kerja.'), reaction: say(['你', '上班', '的', '时间', '是', '九', '点', '到', '五', '点', '。'], 'Your hours are nine to five.', 'Jam kerjamu jam sembilan sampai jam lima.') },
            { reply: PARDON, reaction: say(['下午', '三', '点', '，', '开会', '。', '明白', '吗', '？'], 'Three this afternoon, meeting. Got it?', 'Jam tiga sore, rapat. Mengerti?') },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Colleague,
          prompt: say(['你', '是', '新', '来', '的', '吗', '？'], 'Are you new here?', 'Kamu orang baru?'),
          options: [
            say(['是', '，', '我', '是', '新', '来', '的', '助理', '。'], "Yes, I'm the new assistant.", 'Ya, saya asisten yang baru.'),
            say(['不', '，', '我', '是', '经理', '。'], "No, I'm the manager.", 'Bukan, saya manajernya.'),
            say(['我', '在', '五', '楼', '。'], "I'm on the fifth floor.", 'Saya di lantai lima.'),
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: DIRECTORY,
          question: say(['黛薇', '的', '桌子', '在', '办公室', '。', '办公室', '在', '几', '楼', '？'], "Dewi's desk is in the main office. Which floor is that?", 'Meja Dewi ada di kantor utama. Itu lantai berapa?'),
          answer: 2,
        },
        {
          kind: K.Build,
          sentence: say(['很', '高兴', '认识', '您', '。'], 'Very nice to meet you.', 'Senang berkenalan dengan Anda.'),
          distractors: ['同事', '欢迎'],
        },
        { kind: K.Speak, sentence: say(['以后', '请', '你', '多', '帮助', '我', '。'], 'Please help me out from now on.', 'Mohon bantuannya ke depannya.') },
      ],
    },
  ],
};
