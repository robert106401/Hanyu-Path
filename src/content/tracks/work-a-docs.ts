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

const OFFICE = say(['雅加达', '办公室'], 'Jakarta office', 'Kantor Jakarta');

/** NOTE is the note Manager Zhang leaves on Dewi's desk before Mr Lin's visit. */
const NOTE: Material = {
  kind: MaterialKind.Notice,
  title: say(['张经理', '的', '要求'], "Manager Zhang's requests", 'Permintaan Manajer Zhang'),
  rows: [
    { words: say(['会议', '材料', '打印', '二', '十', '份'], 'Print 20 copies of the meeting papers', 'Cetak 20 rangkap bahan rapat'), side: '20' },
    { words: say(['林总', '的', '日程', '复印', '五', '份'], "Copy Mr Lin's schedule, 5 copies", 'Fotokopi jadwal Pak Lin, 5 rangkap'), side: '5' },
    { words: say(['九', '点', '半', '以前', '放', '在', '会议', '室'], 'Put them in the meeting room before 9:30', 'Taruh di ruang rapat sebelum jam 9.30'), side: '9:30' },
    { words: say(['终稿', '发', '到', '微信群', '里'], 'Send the final version to the WeChat group', 'Kirim versi final ke grup WeChat'), side: '✓' },
  ],
};

/** FILES is the list of files on the office computer that Dewi has to pick from. */
const FILES: Material = {
  kind: MaterialKind.Screen,
  title: say(['办公室', '电脑', '里', '的', '文件'], 'Files on the office computer', 'Berkas di komputer kantor'),
  rows: [
    { words: say(['会议', '材料', '草稿'], 'Meeting papers, draft', 'Bahan rapat, draf'), side: '12/10' },
    { words: say(['会议', '材料', '终稿'], 'Meeting papers, final version', 'Bahan rapat, versi final'), side: '12/13' },
    { words: say(['林总', '的', '日程'], "Mr Lin's schedule", 'Jadwal Pak Lin'), side: '12/12' },
    { words: say(['工厂', '的', '照片'], 'Photos of the factory', 'Foto-foto pabrik'), side: '24' },
  ],
};

const PRINT = say(
  ['黛薇', '，', '会议', '材料', '打印', '二', '十', '份', '，', '九', '点', '半', '以前', '放', '在', '会议', '室', '。'],
  'Dewi, print twenty copies of the meeting papers and put them in the meeting room before half past nine.',
  'Dewi, cetak dua puluh rangkap bahan rapat, taruh di ruang rapat sebelum jam setengah sepuluh.',
);
const REPEAT_BACK = say(
  ['好', '的', '，', '二', '十', '份', '，', '九', '点', '半', '以前', '放', '好', '。'],
  'Sure: twenty copies, in place before half past nine.',
  'Baik, dua puluh rangkap, sudah siap sebelum jam setengah sepuluh.',
);
const BROKEN = say(
  ['复印机', '怎么', '不', '动', '了', '？', '十', '点', '就', '要', '开会', '了', '。'],
  "Why has the photocopier stopped? The meeting is at ten.",
  'Kenapa mesin fotokopinya mati? Jam sepuluh sudah mulai rapat.',
);
const PLAN_B = say(
  ['这', '台', '坏', '了', '，', '我', '去', '三', '楼', '打印', '，', '二', '十', '分钟', '以内', '送', '到', '。'],
  "This one is broken. I'll print upstairs on the third floor and bring them within twenty minutes.",
  'Yang ini rusak. Saya cetak di lantai tiga, dalam dua puluh menit sudah saya antar.',
);
const WRONG_ONE = say(
  ['你', '发', '给', '我', '的', '是', '草稿', '吧', '？', '价格', '还是', '旧', '的', '。'],
  "What you sent me is the draft, isn't it? The prices are still the old ones.",
  'Yang kamu kirim itu draf, ya? Harganya masih yang lama.',
);
const SORRY = say(
  ['对不起', '，', '我', '发', '错', '了', '，', '马上', '把', '终稿', '发', '给', '您', '。'],
  "Sorry, I sent the wrong one. I'll send you the final version right away.",
  'Maaf, saya salah kirim. Segera saya kirim versi finalnya ke Bapak.',
);

/**
 * WORK_A_DOCS is unit 1 of the work line's role pack A (Office & interpreting). Before Mr Lin
 * visits, Manager Zhang leaves Dewi a note: print, copy, put the papers out, send the final
 * version. She repeats numbers and times back, has a plan when the copier breaks, owns up when
 * she has sent the draft, and finds a file fast. Scene words: 复印机, 草稿, 终稿. All text is original.
 */
export const WORK_A_DOCS: Unit = {
  id: 'work-a-docs',
  level: 4,
  title: { en: 'Files and documents', id: 'Berkas dan dokumen' },
  scene: {
    en: "Before a client's visit Dewi prints, copies and sends the right papers, draft or final",
    id: 'Sebelum klien datang, Dewi mencetak, memfotokopi dan mengirim berkas yang benar, draf atau final',
  },
  goal: {
    en: 'I can print, copy, sort and send documents as asked, tell a draft from the final version, and find the file I need fast.',
    id: 'Saya bisa mencetak, memfotokopi, merapikan dan mengirim dokumen sesuai permintaan, membedakan draf dan versi final, dan cepat menemukan berkas yang dibutuhkan.',
  },
  emblem: '印',
  lessons: [
    {
      id: 'work-a-docs-l1',
      title: { en: 'Copier, draft, final', id: 'Fotokopi, draf, final' },
      teaches: ['复印机', '草稿', '终稿'],
      exercises: [
        {
          kind: K.NewWord,
          word: '复印机',
          example: say(['复印机', '在', '会议', '室', '旁边', '，', '谁', '都', '可以', '用', '。'], 'The photocopier is next to the meeting room; anyone can use it.', 'Mesin fotokopi ada di sebelah ruang rapat, siapa pun boleh pakai.'),
        },
        {
          kind: K.NewWord,
          word: '草稿',
          example: say(['这', '是', '草稿', '，', '您', '看', '一下', '，', '有', '问题', '我', '再', '改', '。'], "This is the draft. Please have a look; if anything's wrong I'll change it.", 'Ini drafnya, silakan Bapak lihat, kalau ada masalah saya perbaiki.'),
        },
        {
          kind: K.NewWord,
          word: '终稿',
          example: say(['张经理', '同意', '了', '，', '这', '就是', '终稿', '。'], 'Manager Zhang has approved it, so this is the final version.', 'Manajer Zhang sudah setuju, jadi ini versi finalnya.'),
        },
        { kind: K.ChooseMeaning, word: '终稿', options: ['终稿', '草稿', '文件'] },
        { kind: K.Listen, word: '复印机', options: ['复印机', '打印', '草稿'] },
        { kind: K.Match, words: ['复印机', '草稿', '终稿', '复印', '材料'] },
        {
          kind: K.Build,
          sentence: say(['我', '把', '终稿', '打印', '二', '十', '份', '。'], "I'll print twenty copies of the final version.", 'Saya cetak dua puluh rangkap versi finalnya.'),
          distractors: ['草稿', '复印机'],
        },
      ],
    },
    {
      id: 'work-a-docs-l2',
      title: { en: "The manager's note", id: 'Catatan manajer' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: NOTE,
          question: say(['会议', '材料', '要', '打印', '几', '份', '？'], 'How many copies of the meeting papers?', 'Bahan rapat dicetak berapa rangkap?'),
          answer: 0,
        },
        {
          kind: K.Spot,
          material: NOTE,
          question: say(['材料', '要', '什么', '时候', '以前', '放', '好', '？'], 'By when must the papers be in place?', 'Bahannya harus siap paling lambat kapan?'),
          answer: 2,
        },
        {
          kind: K.Spot,
          material: FILES,
          question: say(['哪', '个', '文件', '可以', '发', '给', '林总', '？'], 'Which file can go to Mr Lin?', 'Berkas mana yang boleh dikirim ke Pak Lin?'),
          answer: 1,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Colleague,
          audio: say(
            ['黛薇', '，', '二', '楼', '的', '复印机', '坏', '了', '，', '已经', '叫', '人', '来', '修', '了', '，', '你', '先', '用', '三', '楼', '的', '吧', '。'],
            "Dewi, the copier on the second floor is broken. Someone's been called to fix it; use the one on the third floor for now.",
            'Dewi, mesin fotokopi di lantai dua rusak. Sudah dipanggilkan tukang, sementara pakai yang di lantai tiga dulu.',
          ),
          question: { en: 'What does Xiao Chen tell Dewi?', id: 'Apa yang dikatakan Xiao Chen kepada Dewi?' },
          options: [
            { en: 'The 2nd-floor copier is broken; use the 3rd-floor one for now', id: 'Fotokopi lantai 2 rusak; sementara pakai yang di lantai 3' },
            { en: 'The copier is fixed; she can copy on the 2nd floor', id: 'Fotokopinya sudah diperbaiki; bisa fotokopi di lantai 2' },
            { en: 'Print nothing until the repair person comes', id: 'Jangan mencetak apa pun sampai tukang datang' },
          ],
          answer: 0,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Papers in a Chinese office in Indonesia', id: 'Urusan berkas di kantor Tionghoa di Indonesia' },
            body: {
              en: 'Name files so anyone can find them: date + content + draft/final, e.g. 1214 会议材料 终稿, never 最新最新版2. Show anything going outside to your manager first. Paper size trips people up: many Indonesian offices and agencies use F4 (folio), while Chinese colleagues expect A4, so ask before printing 20 copies. Formal papers usually carry the company chop (盖章), and important Indonesian documents also need a meterai duty stamp, so check which one a document needs.',
              id: 'Beri nama berkas supaya siapa pun bisa menemukannya: tanggal + isi + draf/final, misalnya 1214 会议材料 终稿, jangan 最新最新版2. Tunjukkan dulu ke atasan apa pun yang akan dikirim keluar. Ukuran kertas sering bikin salah: banyak kantor dan instansi Indonesia memakai F4 (folio), sedangkan rekan Tionghoa terbiasa A4, jadi tanyakan dulu sebelum mencetak 20 rangkap. Dokumen resmi biasanya diberi cap perusahaan (盖章), dan dokumen penting di Indonesia juga perlu meterai, jadi cek mana yang dibutuhkan.',
            },
            example: say(['张经理', '，', '这', '个', '文件', '可以', '发', '给', '林总', '吗', '？'], 'Manager Zhang, can this file go to Mr Lin?', 'Manajer Zhang, berkas ini boleh dikirim ke Pak Lin?'),
          },
        },
      ],
    },
    {
      id: 'work-a-docs-l3',
      title: { en: 'Repeat it back', id: 'Ulangi untuk memastikan' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: PRINT,
          options: [
            { reply: REPEAT_BACK },
            {
              reply: say(['好', '，', '差不多', '二', '十', '份', '吧', '。'], 'OK, about twenty or so.', 'Oke, kira-kira dua puluh lah.'),
              reaction: say(['不', '是', '差不多', '，', '是', '二', '十', '份', '，', '一', '个', '人', '一', '份', '。'], 'Not about twenty: twenty exactly, one per person.', 'Bukan kira-kira, dua puluh rangkap, satu orang satu.'),
            },
            {
              reply: say(['我', '下午', '再', '打印', '，', '可以', '吗', '？'], 'Can I print them this afternoon?', 'Boleh saya cetak sore nanti?'),
              reaction: say(['下午', '？', '会议', '是', '十', '点', '开始', '啊', '。'], "This afternoon? The meeting starts at ten.", 'Sore? Rapatnya mulai jam sepuluh.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [they(PRINT), me(REPEAT_BACK)],
          prompt: BROKEN,
          options: [
            { reply: PLAN_B },
            {
              reply: say(['复印机', '坏', '了', '，', '我', '也', '没有', '办法', '。'], "The copier's broken; there's nothing I can do.", 'Fotokopinya rusak, saya juga tidak bisa apa-apa.'),
              reaction: say(['三', '楼', '还', '有', '一', '台', '，', '你', '快', '去', '吧', '。'], "There's another one on the third floor. Go, quickly.", 'Di lantai tiga masih ada satu, cepat ke sana.'),
            },
            {
              reply: say(['那', '会议', '就', '不', '用', '材料', '了', '。'], "Then the meeting can do without papers.", 'Kalau begitu rapatnya tidak usah pakai bahan.'),
              reaction: say(['那', '可', '不', '行', '，', '林总', '要', '看', '的', '。'], "No way, Mr Lin wants to see them.", 'Tidak bisa, Pak Lin mau melihatnya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: WRONG_ONE,
          options: [
            { reply: SORRY },
            {
              reply: say(['草稿', '和', '终稿', '差不多', '，', '没关系', '。'], "The draft and the final are about the same; it doesn't matter.", 'Draf dan final kurang lebih sama, tidak apa-apa.'),
              reaction: say(['价格', '不', '一样', '，', '怎么', '会', '没关系', '？'], "The prices are different. How can it not matter?", 'Harganya beda, bagaimana bisa tidak apa-apa?'),
            },
            {
              reply: say(['是', '小陈', '给', '我', '的', '文件', '。'], 'Xiao Chen gave me that file.', 'Itu berkas dari Xiao Chen.'),
              reaction: say(['是', '谁', '的', '不', '重要', '，', '先', '把', '对', '的', '发', '给', '我', '。'], "Whose it was doesn't matter. Send me the right one first.", 'Punya siapa tidak penting, kirim dulu yang benar.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Client,
          prompt: say(['黛薇', '，', '上', '个', '月', '的', '报表', '能', '再', '发', '我', '一', '份', '吗', '？'], 'Dewi, could you send me last month\'s figures again?', 'Dewi, laporan angka bulan lalu bisa dikirim lagi ke saya?'),
          options: [
            say(['好', '的', '，', '林总', '，', '我', '马上', '找', '，', '五', '分钟', '以内', '发', '给', '您', '。'], "Certainly, Mr Lin. I'll find it now and send it within five minutes.", 'Baik, Pak Lin, segera saya cari, dalam lima menit saya kirim.'),
            say(['电脑', '里', '文件', '太', '多', '了', '，', '我', '找', '不', '到', '。'], "There are too many files on the computer; I can't find it.", 'Berkas di komputer terlalu banyak, saya tidak bisa menemukannya.'),
            say(['复印机', '在', '三', '楼', '。'], 'The photocopier is on the third floor.', 'Mesin fotokopi ada di lantai tiga.'),
          ],
          answer: 0,
        },
        { kind: K.Speak, sentence: SORRY },
      ],
    },
    {
      id: 'work-a-docs-l4',
      title: { en: 'Challenge: the morning rush', id: 'Tantangan: pagi yang sibuk' },
      teaches: [],
      exercises: [
        {
          kind: K.GroupReply,
          group: OFFICE,
          messages: [
            {
              from: Character.Manager,
              sentence: say(['黛薇', '，', '会议', '材料', '的', '终稿', '发', '到', '微信群', '里', '。'], 'Dewi, send the final version of the meeting papers to the group.', 'Dewi, kirim versi final bahan rapat ke grup.'),
            },
          ],
          reply: say(['收到', '，', '我', '马上', '发', '。'], "Got it, I'll send it now.", 'Siap, segera saya kirim.'),
          distractors: ['草稿', '明天'],
        },
        {
          kind: K.Spot,
          material: FILES,
          question: say(['哪', '个', '文件', '不', '能', '发', '给', '客人', '？'], "Which file must not go to a guest?", 'Berkas mana yang tidak boleh dikirim ke tamu?'),
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Manager,
          history: [],
          prompt: say(['工厂', '的', '照片', '太', '多', '了', '，', '林总', '只', '要', '五', '张', '。'], 'There are too many factory photos; Mr Lin only wants five.', 'Foto pabriknya terlalu banyak, Pak Lin cuma perlu lima.'),
          options: [
            { reply: say(['明白', '，', '我', '选', '五', '张', '最', '清楚', '的', '，', '先', '给', '您', '看', '一下', '。'], "Understood. I'll pick the five clearest and show you first.", 'Mengerti, saya pilih lima yang paling jelas, saya tunjukkan dulu ke Bapak.') },
            {
              reply: say(['我', '都', '发', '给', '他', '吧', '，', '他', '自己', '选', '。'], "I'll send him all of them; he can choose.", 'Saya kirim semuanya saja, biar dia pilih sendiri.'),
              reaction: say(['二', '十', '四', '张', '？', '林总', '没有', '时间', '一', '张', '一', '张', '看', '。'], 'Twenty-four? Mr Lin has no time to go through them one by one.', 'Dua puluh empat? Pak Lin tidak punya waktu melihat satu per satu.'),
            },
            {
              reply: say(['照片', '是', '小陈', '拍', '的', '，', '您', '问', '他', '吧', '。'], 'Xiao Chen took the photos; ask him.', 'Fotonya diambil Xiao Chen, tanya dia saja.'),
              reaction: say(['我', '是', '让', '你', '选', '，', '不', '是', '问', '谁', '拍', '的', '。'], "I'm asking you to choose, not who took them.", 'Saya minta kamu yang pilih, bukan tanya siapa yang memotret.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['文件', '的', '名字', '要', '写', '清楚', '日期', '。'], 'A file name should show the date clearly.', 'Nama berkas harus mencantumkan tanggal dengan jelas.'),
          distractors: ['草稿', '照片'],
        },
        { kind: K.Speak, sentence: PLAN_B },
      ],
    },
  ],
};
