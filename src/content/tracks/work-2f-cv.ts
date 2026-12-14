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

/** FORM is the company's own application form, as Dewi fills it in. */
const FORM: Material = {
  kind: MaterialKind.Notice,
  title: say(['应聘', '表'], 'Application form', 'Formulir lamaran'),
  rows: [
    { words: say(['姓名', '黛薇'], 'Name: Dewi', 'Nama: Dewi'), side: 'Dewi' },
    { words: say(['出生', '日期'], 'Date of birth', 'Tanggal lahir'), side: '2003.05.18' },
    { words: say(['本科', '专业', '经济'], "Bachelor's degree: economics", 'S1 jurusan ekonomi'), side: '2026.07' },
    { words: say(['语言', '中文', '英文', '印尼文'], 'Languages: Chinese, English, Indonesian', 'Bahasa: Mandarin, Inggris, Indonesia'), side: 'HSK 4' },
    { words: say(['工作', '经验', '经理', '助理', '一', '个', '月'], "Experience: manager's assistant, one month", 'Pengalaman: asisten manajer, satu bulan'), side: '2026.11' },
    { words: say(['邮编'], 'Postcode', 'Kode pos'), side: '10110' },
  ],
};

const EXPERIENCE = say(
  ['工作', '经验', '你', '写', '什么', '？', '你', '是', '应届生', '，', '可能', '没有', '吧', '？'],
  "What are you writing for experience? You're a new graduate, so maybe none?",
  'Pengalaman kerja kamu tulis apa? Kamu fresh graduate, mungkin belum ada?',
);
const MY_MONTH = say(
  ['我', '写', '在', '我们', '公司', '做', '了', '一', '个', '月', '经理', '助理', '。'],
  "I'm writing that I was a manager's assistant here for a month.",
  'Saya tulis bahwa saya sebulan jadi asisten manajer di perusahaan kita.',
);
const LANGUAGES = say(['语言', '你', '写', '了', '吗', '？'], 'Have you filled in languages?', 'Bagian bahasa sudah kamu isi?');
const WROTE_ALL = say(
  ['写', '了', '。', '中文', '和', '英文', '都', '写', '了', '，', '还', '有', '印尼文', '。'],
  'Yes. Chinese and English, plus Indonesian.',
  'Sudah. Mandarin dan Inggris, juga bahasa Indonesia.',
);
const NO_POSTCODE = say(
  ['黛薇', '，', '你', '的', '材料', '我', '收到', '了', '。', '你', '的', '邮编', '没有', '写', '，', '是', '多少', '？'],
  "Dewi, I've received your papers. You left out your postcode. What is it?",
  'Dewi, berkasmu sudah saya terima. Kode posmu belum ditulis. Berapa?',
);
const POSTCODE = say(['不好意思', '，', '是', '一', '零', '一', '一', '零', '。'], "Sorry about that. It's 10110.", 'Maaf, kode posnya 10110.');

/**
 * WORK_2F_CV is floor 2, unit 2 of the work line. 简历 (CV) is an HSK 5 word, so this unit
 * teaches the company's own application form, which Chinese firms ask for alongside a CV:
 * Dewi fills it in with Xiao Chen's help (her one month here counts as experience), lists her
 * languages, emails it to Ms Zhou and supplies the postcode she forgot.
 * Scene words: 邮编, 印尼文. All text is original.
 */
export const WORK_2F_CV: Unit = {
  id: 'work-2f-cv',
  level: 4,
  title: { en: 'Fill in the application form', id: 'Mengisi formulir lamaran' },
  scene: {
    en: "Dewi fills in Haixing Tech's application form, sends it to Ms Zhou and answers her follow-up call",
    id: 'Dewi mengisi formulir lamaran Haixing Tech, mengirimnya ke Bu Zhou, dan menjawab telepon susulannya',
  },
  goal: {
    en: 'I can fill in a Chinese application form truthfully and answer questions about what I wrote.',
    id: 'Saya bisa mengisi formulir lamaran berbahasa Mandarin dengan jujur dan menjawab pertanyaan tentang isinya.',
  },
  emblem: '表',
  lessons: [
    {
      id: 'work-2f-cv-l1',
      title: { en: 'The application form', id: 'Formulir lamaran' },
      teaches: ['邮编', '印尼文'],
      exercises: [
        {
          kind: K.NewWord,
          word: '邮编',
          example: say(['应聘', '表', '上', '要', '写', '地址', '和', '邮编', '。'], 'The application form needs your address and postcode.', 'Di formulir lamaran harus ditulis alamat dan kode pos.'),
        },
        {
          kind: K.NewWord,
          word: '印尼文',
          example: say(['我', '会', '说', '印尼文', '，', '也', '会', '说', '中文', '。'], 'I speak Indonesian, and I speak Chinese too.', 'Saya bisa bahasa Indonesia, juga bisa bahasa Mandarin.'),
        },
        { kind: K.ChooseMeaning, word: '邮编', options: ['邮编', '地址', '姓名'] },
        { kind: K.Listen, word: '印尼文', options: ['印尼文', '英文', '邮编'] },
        {
          kind: K.Spot,
          material: FORM,
          question: say(['黛薇', '会', '说', '哪些', '语言', '？'], 'Which languages does Dewi speak?', 'Bahasa apa saja yang dikuasai Dewi?'),
          answer: 3,
        },
        {
          kind: K.Spot,
          material: FORM,
          question: say(['黛薇', '的', '邮编', '写', '在', '哪儿', '？'], "Where is Dewi's postcode?", 'Kode pos Dewi ditulis di mana?'),
          answer: 5,
        },
      ],
    },
    {
      id: 'work-2f-cv-l2',
      title: { en: 'Filling it in', id: 'Mengisi formulir' },
      teaches: [],
      exercises: [
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [],
          prompt: EXPERIENCE,
          options: [
            { reply: MY_MONTH },
            {
              reply: say(['我', '写', '没有', '。'], "I'm writing 'none'.", "Saya tulis 'tidak ada'."),
              reaction: say(['你', '在', '这儿', '工作', '了', '一', '个', '月', '，', '这', '也', '是', '经验', '啊', '！'], "You've worked here for a month. That counts as experience!", 'Kamu sudah sebulan kerja di sini. Itu juga pengalaman!'),
            },
            {
              reply: say(['我', '写', '我', '做', '过_guo', '经理', '。'], "I'm writing that I've been a manager.", 'Saya tulis bahwa saya pernah jadi manajer.'),
              reaction: say(['不', '能', '写', '不', '是', '真', '的', '事', '，', '周经理', '会', '问', '张经理', '的', '。'], "You can't write things that aren't true. Ms Zhou will ask Manager Zhang.", 'Tidak boleh menulis yang tidak benar. Bu Zhou akan bertanya ke Manajer Zhang.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Colleague,
          history: [they(EXPERIENCE), me(MY_MONTH)],
          prompt: LANGUAGES,
          options: [
            { reply: WROTE_ALL },
            {
              reply: say(['印尼文', '不', '用', '写', '，', '大家', '都', '会', '。'], "No need to write Indonesian. Everyone speaks it.", 'Bahasa Indonesia tidak perlu ditulis. Semua orang bisa.'),
              reaction: say(['周经理', '是', '中国', '人', '，', '你', '要', '写', '清楚', '。'], 'Ms Zhou is Chinese. Spell it out.', 'Bu Zhou orang Tiongkok. Tulis dengan jelas.'),
            },
            {
              reply: say(['我', '的', '英文', '不', '好', '，', '我', '写', '很', '好', '。'], "My English isn't good, so I'll write 'very good'.", "Bahasa Inggris saya tidak bagus, jadi saya tulis 'sangat bagus'."),
              reaction: say(['面试', '的', '时候', '会', '用', '英文', '问', '你', '的', '！'], "They'll ask you questions in English at the interview!", 'Saat wawancara mereka akan bertanya dalam bahasa Inggris!'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Spot,
          material: FORM,
          question: say(['黛薇', '有', '什么', '工作', '经验', '？'], 'What work experience does Dewi have?', 'Pengalaman kerja apa yang dimiliki Dewi?'),
          answer: 4,
        },
        {
          kind: K.Culture,
          card: {
            title: { en: 'Chinese application forms and CVs', id: 'Formulir lamaran dan CV ala Tiongkok' },
            body: {
              en: 'Chinese companies often ask for a CV (简历, HSK 5) and their own form (应聘表). Both usually include a passport-style photo, date of birth and contact details, and both should be true: Chinese employers do call your last manager. Put your HSK level next to Chinese (中文 HSK 4) and list English and Indonesian too: to a Chinese manager, your Indonesian is a skill. Short work spells count. Keep a CV to one page. When you email it, write a clear subject line such as 应聘经理助理 + your name, and name the file the same way.',
              id: 'Perusahaan Tiongkok sering meminta CV (简历, HSK 5) dan formulir mereka sendiri (应聘表). Keduanya biasanya memuat pasfoto, tanggal lahir, dan kontak, dan keduanya harus jujur: atasan Tiongkok memang menelepon atasanmu sebelumnya. Tulis level HSK di samping bahasa Mandarin (中文 HSK 4) dan cantumkan juga bahasa Inggris dan Indonesia: bagi manajer Tiongkok, bahasa Indonesiamu adalah keahlian. Pengalaman kerja singkat juga dihitung. CV cukup satu halaman. Saat mengirim email, tulis subjek yang jelas seperti 应聘经理助理 + namamu, dan beri nama file yang sama.',
            },
            example: say(['除了', '印尼文', '，', '我', '还', '会', '说', '中文', '和', '英文', '。'], 'Besides Indonesian, I speak Chinese and English.', 'Selain bahasa Indonesia, saya juga bisa bahasa Mandarin dan Inggris.'),
          },
        },
        { kind: K.Speak, sentence: MY_MONTH },
      ],
    },
    {
      id: 'work-2f-cv-l3',
      title: { en: 'A call from Ms Zhou', id: 'Telepon dari Bu Zhou' },
      teaches: [],
      exercises: [
        {
          kind: K.Build,
          sentence: say(['周经理', '您', '好', '，', '我', '的', '应聘', '表', '在', '邮件', '里', '。'], 'Hello Ms Zhou, my application form is in this email.', 'Halo Bu Zhou, formulir lamaran saya ada di email ini.'),
          distractors: ['邮编', '电话'],
        },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [],
          prompt: NO_POSTCODE,
          options: [
            { reply: POSTCODE },
            {
              reply: say(['邮编', '不', '重要', '吧', '？'], "The postcode isn't important, is it?", 'Kode pos tidak penting, kan?'),
              reaction: say(['表', '上', '的', '都', '要', '写', '，', '这', '是', '公司', '的', '规定', '。'], 'Everything on the form must be filled in. Company rules.', 'Semua di formulir harus diisi. Itu aturan perusahaan.'),
            },
            {
              reply: say(['我', '不', '知道', '我', '的', '邮编', '。'], "I don't know my postcode.", 'Saya tidak tahu kode pos saya.'),
              reaction: say(['那', '你', '问', '一下', '家', '里', '，', '再', '发', '给', '我', '。'], 'Then ask at home and send it to me.', 'Kalau begitu tanya di rumah, lalu kirim ke saya.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Chat,
          speaker: Character.Recruiter,
          history: [they(NO_POSTCODE), me(POSTCODE)],
          prompt: say(['好', '的', '。', '你', '的', '中文', '考试', '成绩', '很', '好', '，', '可以', '带', '来', '给', '我', '看', '看', '吗', '？'], 'Good. Your Chinese test result is strong. Could you bring it for me to see?', 'Baik. Nilai ujian Mandarinmu bagus. Bisa dibawa untuk saya lihat?'),
          options: [
            { reply: say(['可以', '，', '面试', '的', '时候', '我', '带', '给', '您', '看', '。'], "Of course. I'll bring it to show you at the interview.", 'Bisa, saat wawancara saya bawa untuk Ibu lihat.') },
            {
              reply: say(['我', '的', '中文', '不', '用', '考试', '。'], "My Chinese doesn't need a test.", 'Bahasa Mandarin saya tidak perlu ujian.'),
              reaction: say(['表', '上', '写', '了', '成绩', '，', '我们', '要', '看', '一下', '。'], 'Your form gives a result, so we need to see it.', 'Di formulir kamu menulis nilai, jadi kami perlu melihatnya.'),
            },
            {
              reply: say(['成绩', '在', '家', '里', '，', '不', '能', '带', '。'], "The result is at home. I can't bring it.", 'Nilainya di rumah, tidak bisa dibawa.'),
              reaction: say(['那', '你', '用', '手机', '发', '给', '我', '也', '可以', '。'], 'Then you can send it to me by phone.', 'Kalau begitu kirim lewat HP juga boleh.'),
            },
          ],
          answer: 0,
        },
        {
          kind: K.Overhear,
          setting: OverhearSetting.VoiceMessage,
          speaker: Character.Recruiter,
          audio: say(
            ['黛薇', '，', '请', '你', '下', '星期', '二', '上午', '十', '点', '来', '面试', '，', '在', '三', '楼', '会议', '室', '。'],
            'Dewi, please come for an interview next Tuesday at 10 a.m., in the third-floor meeting room.',
            'Dewi, silakan datang wawancara Selasa depan jam 10 pagi, di ruang rapat lantai tiga.',
          ),
          question: { en: 'When and where is the interview?', id: 'Kapan dan di mana wawancaranya?' },
          options: [
            { en: 'Next Tuesday, 10 a.m., third-floor meeting room', id: 'Selasa depan, jam 10 pagi, ruang rapat lantai tiga' },
            { en: 'This Tuesday, 10 a.m., Ms Zhou\'s office', id: 'Selasa ini, jam 10 pagi, kantor Bu Zhou' },
            { en: 'Next Thursday, 2 p.m., third-floor meeting room', id: 'Kamis depan, jam 2 siang, ruang rapat lantai tiga' },
          ],
          answer: 0,
        },
      ],
    },
    {
      id: 'work-2f-cv-l4',
      title: { en: 'Challenge: check your form', id: 'Tantangan: periksa formulirmu' },
      teaches: [],
      exercises: [
        {
          kind: K.Spot,
          material: FORM,
          question: say(['黛薇', '是', '什么', '时候', '出生', '的', '？'], 'When was Dewi born?', 'Kapan Dewi lahir?'),
          answer: 1,
        },
        {
          kind: K.Spot,
          material: FORM,
          question: say(['黛薇', '的', '专业', '是', '什么', '？'], "What did Dewi study?", 'Apa jurusan Dewi?'),
          answer: 2,
        },
        {
          kind: K.Respond,
          speaker: Character.Recruiter,
          prompt: say(['你', '会', '说', '几', '种', '语言', '？'], 'How many languages do you speak?', 'Kamu bisa berapa bahasa?'),
          options: [
            say(['三', '种', '。', '除了', '印尼文', '，', '我', '还', '会', '说', '中文', '和', '英文', '。'], 'Three. Besides Indonesian, I speak Chinese and English.', 'Tiga. Selain bahasa Indonesia, saya juga bisa bahasa Mandarin dan Inggris.'),
            say(['我', '会', '说', '很', '多', '。'], 'I speak a lot.', 'Saya bisa bicara banyak.'),
            say(['我', '的', '邮编', '是', '一', '零', '一', '一', '零', '。'], 'My postcode is 10110.', 'Kode pos saya 10110.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['除了', '印尼文', '，', '我', '还', '会', '说', '中文', '和', '英文', '。'], 'Besides Indonesian, I speak Chinese and English.', 'Selain bahasa Indonesia, saya juga bisa bahasa Mandarin dan Inggris.'),
          distractors: ['邮编', '也'],
        },
        { kind: K.Match, words: ['邮编', '印尼文', '姓名', '经验', '专业'] },
        { kind: K.Speak, sentence: WROTE_ALL },
      ],
    },
  ],
};
