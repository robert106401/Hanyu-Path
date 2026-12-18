import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** EVENING — Column: a Chinese evening on campus. */
const EVENING: Passage = {
  title: { en: 'Column: a Chinese evening on campus', id: 'Kolom: malam Mandarin di kampus' },
  lines: [
    { sentence: say(['上', '个', '星期', '，', '王', '老师', '请', '我', '去', '一', '所', '大学', '，', '参加', '学生', '们', '的', '中文', '晚会', '。'], 'Last week Teacher Wang invited me to a university for the students’ Chinese evening.', 'Minggu lalu Guru Wang mengajakku ke sebuah universitas untuk menghadiri malam Mandarin para mahasiswa.') },
    { sentence: say(['这个', '晚会', '是', '学生', '们', '自己', '组织', '的', '，', '每', '个', '学年', '开展', '一', '次', '。'], 'The evening is organized by the students themselves and held once every school year.', 'Acara ini diorganisasi sendiri oleh mahasiswa dan diadakan setiap tahun ajaran.') },
    { sentence: say(['下午', '四', '点', '，', '参加', '表演', '的', '学生', '在', '宿舍', '楼', '下', '集合', '，', '然后', '一起', '去', '了', '大厅', '。'], 'At four in the afternoon, the performers gathered outside the dormitory and then went to the hall together.', 'Jam empat sore, para pengisi acara berkumpul di bawah gedung asrama, lalu bersama-sama pergi ke aula.') },
    { sentence: say(['晚会', '开始', '以前', '，', '系', '主任', '走', '上', '舞台', '讲话', '，', '欢迎', '大家', '参与', '。'], 'Before the evening began, the head of department went on stage and welcomed everyone.', 'Sebelum acara dimulai, ketua jurusan naik ke panggung memberi sambutan dan menyambut semua yang hadir.') },
    { sentence: say(['第', '一', '个', '节目', '是', '集体', '舞蹈', '，', '二', '十', '个', '学生', '穿', '着', '五颜六色', '的', '衣服', '，', '在', '鼓', '声', '中', '跳', '了', '起来', '。'], 'The first item was a group dance: twenty students in colourful clothes started dancing to the drums.', 'Acara pertama adalah tarian bersama: dua puluh mahasiswa berpakaian warna-warni mulai menari diiringi gendang.') },
    { sentence: say(['接着', '，', '一', '个', '女', '学生', '用', '中文', '演讲', '，', '讲', '她', '学', '中文', '的', '经历', '。'], 'Next, a young woman gave a speech in Chinese about her experience learning it.', 'Lalu seorang mahasiswi berpidato dalam bahasa Mandarin tentang pengalamannya belajar bahasa itu.') },
    { sentence: say(['为了', '这', '次', '演讲', '，', '她', '每', '天', '晚上', '一', '个', '人', '在', '宿舍', '认真', '地', '练习', '一', '个', '小时', '。'], 'For this speech she practised carefully alone in her dormitory for an hour every night.', 'Untuk pidato ini dia berlatih sungguh-sungguh sendirian di asrama satu jam setiap malam.') },
    { sentence: say(['她', '讲', '完', '以后', '，', '大家', '便', '一起', '鼓掌', '，', '掌声', '很', '久', '都', '没有', '停', '。'], 'When she finished, everyone applauded, and the applause went on for a long time.', 'Setelah dia selesai, semua orang bertepuk tangan, dan tepuk tangannya lama tidak berhenti.') },
    { sentence: say(['大厅', '的', '一边', '还', '有', '书法', '和', '美术', '作品', '，', '都', '是', '学生', '们', '自己', '写', '的', '字', '和', '画', '的', '图画', '。'], 'On one side of the hall were calligraphy and artworks, all written and drawn by the students.', 'Di satu sisi aula ada karya kaligrafi dan seni rupa, semuanya tulisan dan gambar mahasiswa sendiri.') },
    { sentence: say(['我', '在', '一', '张', '画', '前', '站', '了', '很', '久', '，', '画', '的', '是', '雅加达', '的', '老', '城', '，', '非常', '美', '。'], 'I stood a long time in front of one painting of old Jakarta; it was beautiful.', 'Aku lama berdiri di depan satu lukisan kota tua Jakarta; indah sekali.') },
    { sentence: say(['休息', '的', '时候', '，', '有', '几', '个', '学生', '走', '过来', '向', '我', '提问', '，', '问', '我', '在', '北京', '生活', '的', '事情', '。'], 'During the break, some students came over and asked me about life in Beijing.', 'Saat istirahat, beberapa mahasiswa menghampiriku dan bertanya tentang kehidupanku di Beijing.') },
    { sentence: say(['晚会', '的', '活动', '丰富多彩', '，', '大家', '都', '玩', '得', '很', '开心', '。'], 'The evening’s activities were rich and varied, and everyone had a great time.', 'Acara malam itu beraneka ragam dan meriah, semua orang bersenang-senang.') },
    { sentence: say(['最后', '，', '大家', '在', '舞台', '前', '合影', '，', '还', '请', '我', '站', '在', '中间', '。'], 'Finally everyone took a group photo in front of the stage and asked me to stand in the middle.', 'Terakhir semua berfoto bersama di depan panggung dan memintaku berdiri di tengah.') },
  ],
};

/** PLAN — Listening: an invitation from Teacher Wang. */
const PLAN: Passage = {
  title: { en: 'Listening: an invitation from Teacher Wang', id: 'Mendengar: undangan dari Guru Wang' },
  lines: [
    { speaker: Character.Wang, sentence: say(['丽娜', '，', '下', '个', '月', '学生', '们', '要', '组织', '中文', '晚会', '，', '你', '能', '来', '参加', '吗', '？'], 'Rina, next month the students are organizing a Chinese evening. Can you come?', 'Rina, bulan depan mahasiswa akan mengadakan malam Mandarin. Kamu bisa datang?') },
    { speaker: Character.Rina, sentence: say(['当然', '可以', '！', '需要', '我', '做', '什么', '？'], 'Of course! What do you need me to do?', 'Tentu bisa! Aku perlu melakukan apa?') },
    { speaker: Character.Wang, sentence: say(['学生', '们', '想', '请', '你', '做', '一', '个', '小', '讲座', '，', '讲', '讲', '你', '在', '北京', '的', '生活', '。'], 'The students would like you to give a short talk about your life in Beijing.', 'Para mahasiswa ingin kamu memberi ceramah singkat tentang kehidupanmu di Beijing.') },
    { speaker: Character.Rina, sentence: say(['好', '啊', '。', '讲座', '大概', '多', '长', '时间', '？'], 'Sure. About how long is the talk?', 'Boleh. Ceramahnya kira-kira berapa lama?') },
    { speaker: Character.Wang, sentence: say(['二', '十', '分钟', '左右', '，', '讲', '完', '以后', '学生', '们', '还', '会', '向', '你', '提问', '。'], 'About twenty minutes; afterwards the students will ask you questions.', 'Sekitar dua puluh menit, setelah itu mahasiswa akan bertanya.') },
    { speaker: Character.Rina, sentence: say(['没有', '问题', '。', '晚会', '还', '有', '什么', '节目', '？'], 'No problem. What else is on the programme?', 'Tidak masalah. Ada acara apa lagi?') },
    { speaker: Character.Wang, sentence: say(['有', '集体', '舞蹈', '、', '书法', '表演', '，', '还', '有', '学生', '的', '中文', '演讲', '。'], 'There’s a group dance, calligraphy and students’ Chinese speeches.', 'Ada tarian bersama, pertunjukan kaligrafi, dan pidato bahasa Mandarin mahasiswa.') },
    { speaker: Character.Rina, sentence: say(['听', '起来', '丰富多彩', '呀', '，', '我', '一定', '早', '一点儿', '到', '。'], 'Sounds rich and varied! I’ll be sure to come early.', 'Kedengarannya meriah sekali, aku pasti datang lebih awal.') },
    { speaker: Character.Wang, sentence: say(['好', '，', '那', '天', '下午', '四', '点', '在', '学校', '门口', '集合', '，', '我们', '一起', '进去', '。'], 'Good. We’ll meet at the school gate at four that afternoon and go in together.', 'Baik, hari itu jam empat sore kita berkumpul di gerbang kampus dan masuk bersama.') },
  ],
};

/** STORY — Her first speech. */
const STORY: Passage = {
  title: { en: 'Her first speech', id: 'Pidato pertamanya' },
  lines: [
    { sentence: say(['那个', '女', '学生', '第', '一', '次', '参加', '演讲', '比赛', '，', '非常', '紧张', '。'], 'The young woman was taking part in a speech contest for the first time and was very nervous.', 'Mahasiswi itu pertama kali ikut lomba pidato dan sangat gugup.') },
    { sentence: say(['为了', '准备', '，', '她', '每', '天', '晚上', '在', '宿舍', '认真', '地', '练习', '。'], 'To prepare, she practised carefully in her dormitory every night.', 'Untuk bersiap, setiap malam dia berlatih sungguh-sungguh di asrama.') },
    { sentence: say(['走', '上', '舞台', '以后', '，', '她', '看', '到', '下面', '有', '很', '多', '人', '，', '便', '有点儿', '害怕', '。'], 'On stage she saw how many people were below and felt a little scared.', 'Setelah naik panggung, dia melihat banyak orang di bawah, lalu agak takut.') },
    { sentence: say(['可是', '她', '一', '开始', '讲', '，', '心里', '就', '慢', '慢', '平静', '了', '。'], 'But as soon as she began, she slowly calmed down.', 'Tapi begitu mulai bicara, hatinya perlahan tenang.') },
    { sentence: say(['她', '讲', '完', '以后', '，', '大家', '都', '为', '她', '鼓掌', '，', '老师', '也', '称赞', '了', '她', '。'], 'When she finished, everyone clapped for her, and the teacher praised her too.', 'Setelah selesai, semua bertepuk tangan, dan guru pun memujinya.') },
  ],
};

/**
 * HSK5_UNIT14 — Rina is invited by Teacher Wang to a Jakarta university's Chinese evening and writes up the dances, speeches and calligraphy for her column.
 * Uses 2025 levels 1–4, HSK 5 words of earlier units and this unit's level-5 words only.
 * Grammar: 〔五级 381〕 multiple adverbials (多项状语) and 〔五级 395〕 ……，便……. All text is original.
 */
export const HSK5_UNIT14: Unit = {
  id: 'hsk5-u14',
  level: 5,
  title: { en: 'Campus life', id: 'Kehidupan kampus' },
  scene: { en: 'Rina joins a university’s Chinese evening and writes about it', id: 'Rina menghadiri malam budaya Mandarin di kampus dan menuliskannya' },
  goal: {
    en: 'I can talk about clubs, performances and events on campus.',
    id: 'Saya bisa membicarakan klub, pertunjukan, dan acara di kampus.',
  },
  emblem: '舞台',
  lessons: [
    {
      id: 'hsk5-u14-l1',
      title: { en: 'Student clubs', id: 'Kegiatan mahasiswa' },
      teaches: ['组织', '开展', '参与', '集体', '集合', '宿舍', '学年', '讲座'],
      exercises: [
        { kind: K.NewWord, word: '组织', example: say(['这', '次', '活动', '是', '学生', '们', '自己', '组织', '的', '。'], 'This event was organized by the students themselves.', 'Kegiatan ini diorganisasi sendiri oleh para mahasiswa.'), collocations: [say(['组织', '活动'], 'organize an event', 'mengadakan kegiatan')] },
        { kind: K.NewWord, word: '开展', example: say(['学校', '每', '年', '都', '开展', '很', '多', '文化', '活动', '。'], 'The school runs many cultural activities every year.', 'Setiap tahun sekolah menyelenggarakan banyak kegiatan budaya.') },
        { kind: K.ChooseMeaning, word: '开展', options: ['开展', '参与', '集合'] },
        { kind: K.NewWord, word: '参与', example: say(['欢迎', '大家', '积极', '参与', '。'], 'Everyone is welcome to take an active part.', 'Semua orang dipersilakan ikut serta secara aktif.') },
        { kind: K.Listen, word: '参与', options: ['参与', '参加', '餐厅'] },
        { kind: K.NewWord, word: '集体', example: say(['我们', '班', '是', '一', '个', '很', '好', '的', '集体', '。'], 'Our class is a great group.', 'Kelas kami adalah kelompok yang sangat baik.') },
        { kind: K.NewWord, word: '集合', example: say(['明天', '早上', '八', '点', '在', '学校', '门口', '集合', '。'], 'We’ll gather at the school gate at eight tomorrow morning.', 'Besok jam delapan pagi kita berkumpul di gerbang sekolah.') },
        { kind: K.ChooseMeaning, word: '集合', options: ['集合', '集体', '组织'] },
        { kind: K.NewWord, word: '宿舍', example: say(['她', '和', '三', '个', '同学', '住', '在', '一', '个', '宿舍', '。'], 'She shares a dormitory room with three classmates.', 'Dia tinggal sekamar asrama dengan tiga teman.') },
        { kind: K.NewWord, word: '学年', example: say(['新', '的', '学年', '九', '月', '开始', '。'], 'The new school year starts in September.', 'Tahun ajaran baru dimulai bulan September.') },
        { kind: K.Listen, word: '学年', options: ['学年', '学院', '新年'] },
        { kind: K.NewWord, word: '讲座', example: say(['下午', '有', '一', '个', '关于', '中国', '文化', '的', '讲座', '。'], 'There’s a lecture on Chinese culture this afternoon.', 'Sore ini ada ceramah tentang budaya Tiongkok.') },
        { kind: K.Listen, word: '讲座', options: ['讲座', '教室', '将来'] },
        { kind: K.Collocate, pairs: [['组织', '活动'], ['积极', '参与'], ['集体', '生活'], ['开展', '工作']] },
        { kind: K.Build, sentence: say(['学生', '们', '在', '宿舍', '楼', '下', '集合', '。'], 'The students gather outside the dormitory.', 'Para mahasiswa berkumpul di bawah gedung asrama.'), distractors: ['讲座', '开展'] },
        { kind: K.Build, sentence: say(['这个', '学年', '我们', '组织', '了', '三', '次', '讲座', '。'], 'This school year we organized three lectures.', 'Tahun ajaran ini kami mengadakan tiga kali ceramah.'), distractors: ['集体', '参与'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你', '想', '参与', '这', '次', '活动', '吗', '？'], 'Would you like to take part in this event?', 'Kamu mau ikut kegiatan ini?'), options: [say(['想', '，', '我', '可以', '帮忙', '组织', '。'], 'Yes, I can help organize it.', 'Mau, aku bisa bantu mengorganisasi.'), say(['宿舍', '里', '有', '四', '张', '床', '。'], 'There are four beds in the dorm.', 'Di asrama ada empat tempat tidur.'), say(['我', '不', '喜欢', '喝', '牛奶', '。'], 'I don’t like milk.', 'Aku tidak suka susu.')], answer: 0 },
        { kind: K.Match, words: ['组织', '宿舍', '学年', '讲座'] },
      ],
    },
    {
      id: 'hsk5-u14-l2',
      title: { en: 'Dances and speeches on stage', id: 'Tarian dan pidato di panggung' },
      teaches: ['舞台', '舞蹈', '演讲', '讲话', '掌声', '鼓掌', '鼓', '称赞'],
      exercises: [
        { kind: K.NewWord, word: '舞台', example: say(['演员', '们', '走', '上', '了', '舞台', '。'], 'The performers walked onto the stage.', 'Para pemain naik ke panggung.') },
        { kind: K.NewWord, word: '舞蹈', example: say(['她', '从小', '就', '学习', '舞蹈', '。'], 'She has studied dance since she was little.', 'Dia belajar menari sejak kecil.') },
        { kind: K.ChooseMeaning, word: '舞蹈', options: ['舞蹈', '舞台', '演讲'] },
        { kind: K.NewWord, word: '演讲', example: say(['他', '用', '中文', '做', '了', '一', '个', '演讲', '。'], 'He gave a speech in Chinese.', 'Dia berpidato dalam bahasa Mandarin.'), collocations: [say(['演讲', '比赛'], 'speech contest', 'lomba pidato')] },
        { kind: K.NewWord, word: '讲话', example: say(['校长', '在', '大', '会', '上', '讲话', '。'], 'The head teacher spoke at the assembly.', 'Kepala sekolah memberi sambutan di acara besar.') },
        { kind: K.Contrast, words: ['演讲', '讲话'], note: { en: '演讲 is a prepared speech on a topic, often in a contest or lecture. 讲话 is any talk given to a group, such as a leader’s welcome words.', id: '演讲 adalah pidato yang disiapkan tentang suatu topik, sering dalam lomba atau ceramah. 讲话 adalah ucapan di depan orang banyak, misalnya sambutan pimpinan.' }, sentence: say(['她', '参加', '了', '学校', '的', '演讲', '比赛', '。'], 'She took part in the school speech contest.', 'Dia ikut lomba pidato sekolah.') },
        { kind: K.NewWord, word: '掌声', example: say(['台', '下', '响', '起', '了', '很', '大', '的', '掌声', '。'], 'Loud applause rang out from the audience.', 'Tepuk tangan meriah terdengar dari penonton.') },
        { kind: K.Listen, word: '掌声', options: ['掌声', '长城', '生日'] },
        { kind: K.NewWord, word: '鼓掌', example: say(['大家', '都', '为', '他', '鼓掌', '。'], 'Everyone applauded him.', 'Semua orang bertepuk tangan untuknya.') },
        { kind: K.NewWord, word: '鼓', example: say(['晚会', '上', '有', '人', '打', '鼓', '。'], 'Someone played the drums at the evening.', 'Di acara malam itu ada yang memainkan gendang.') },
        { kind: K.Listen, word: '鼓', options: ['鼓', '五', '苦'] },
        { kind: K.NewWord, word: '称赞', example: say(['老师', '称赞', '她', '的', '中文', '说', '得', '很', '好', '。'], 'The teacher praised her for speaking Chinese well.', 'Guru memuji bahasa Mandarinnya yang bagus.') },
        { kind: K.Listen, word: '称赞', options: ['称赞', '城市', '成长'] },
        { kind: K.Build, sentence: say(['演讲', '结束', '以后', '，', '大家', '都', '开心', '地', '鼓掌', '。'], 'After the speech, everyone applauded happily.', 'Setelah pidato selesai, semua bertepuk tangan.'), distractors: ['舞台', '称赞'] },
        { kind: K.Build, sentence: say(['她', '在', '舞台', '上', '跳', '了', '一', '个', '舞蹈', '。'], 'She performed a dance on stage.', 'Dia menari di atas panggung.'), distractors: ['掌声', '鼓'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['你', '的', '演讲', '准备', '得', '怎么样', '了', '？'], 'How’s your speech preparation going?', 'Bagaimana persiapan pidatomu?'), options: [say(['差不多', '了', '，', '我', '每', '天', '都', '在', '练习', '。'], 'Nearly there; I practise every day.', 'Hampir selesai, aku berlatih setiap hari.'), say(['舞台', '很', '大', '，', '也', '很', '漂亮', '。'], 'The stage is big and beautiful.', 'Panggungnya besar dan indah.'), say(['我', '昨天', '买', '了', '一', '个', '鼓', '。'], 'I bought a drum yesterday.', 'Kemarin aku membeli gendang.')], answer: 0 },
        { kind: K.Match, words: ['舞蹈', '掌声', '鼓掌', '称赞'] },
      ],
    },
    {
      id: 'hsk5-u14-l3',
      title: { en: 'Art and calligraphy', id: 'Seni rupa dan kaligrafi' },
      teaches: ['美术', '书法', '图画', '五颜六色', '丰富多彩', '气球', '评', '剪刀'],
      exercises: [
        { kind: K.NewWord, word: '美术', example: say(['我', '弟弟', '的', '美术', '很', '好', '，', '他', '画', '的', '画', '特别', '好看', '。'], 'My brother is good at art; his drawings are lovely.', 'Adikku pandai seni rupa, gambarnya bagus sekali.') },
        { kind: K.NewWord, word: '书法', example: say(['他', '每', '个', '周末', '都', '练习', '书法', '。'], 'He practises calligraphy every weekend.', 'Dia berlatih kaligrafi setiap akhir pekan.') },
        { kind: K.ChooseMeaning, word: '书法', options: ['书法', '美术', '舞蹈'] },
        { kind: K.NewWord, word: '图画', example: say(['教室', '里', '有', '很', '多', '孩子', '们', '画', '的', '图画', '。'], 'There are many pictures drawn by children in the classroom.', 'Di kelas ada banyak gambar buatan anak-anak.') },
        { kind: K.NewWord, word: '五颜六色', example: say(['花园', '里', '开', '满', '了', '五颜六色', '的', '花', '。'], 'The garden is full of flowers in every colour.', 'Taman itu penuh bunga warna-warni.') },
        { kind: K.Listen, word: '五颜六色', options: ['五颜六色', '丰富多彩', '一路顺风'] },
        { kind: K.NewWord, word: '丰富多彩', example: say(['大学', '的', '生活', '丰富多彩', '。'], 'University life is rich and varied.', 'Kehidupan kampus beraneka ragam dan meriah.') },
        { kind: K.NewWord, word: '气球', example: say(['大厅', '里', '挂', '满', '了', '气球', '。'], 'The hall is hung with balloons.', 'Aula dipenuhi balon.') },
        { kind: K.ChooseMeaning, word: '气球', options: ['气球', '剪刀', '图画'] },
        { kind: K.NewWord, word: '评', example: say(['老师', '们', '一起', '评', '谁', '的', '作品', '最好', '。'], 'The teachers judge together whose work is best.', 'Para guru bersama-sama menilai karya siapa yang terbaik.') },
        { kind: K.NewWord, word: '剪刀', example: say(['请', '把', '剪刀', '给', '我', '。'], 'Please pass me the scissors.', 'Tolong ambilkan gunting itu.') },
        { kind: K.Listen, word: '剪刀', options: ['剪刀', '简单', '健康'] },
        { kind: K.Collocate, pairs: [['练习', '书法'], ['五颜六色', '气球'], ['丰富多彩', '生活'], ['美术', '作品']] },
        { kind: K.Build, sentence: say(['孩子', '们', '用', '剪刀', '做', '了', '很', '多', '纸', '花', '。'], 'The children made lots of paper flowers with scissors.', 'Anak-anak membuat banyak bunga kertas dengan gunting.'), distractors: ['书法', '评'] },
        { kind: K.Build, sentence: say(['大厅', '里', '有', '很', '多', '五颜六色', '的', '气球', '。'], 'There are lots of colourful balloons in the hall.', 'Di aula ada banyak balon warna-warni.'), distractors: ['美术', '图画'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['这些', '书法', '作品', '是', '谁', '写', '的', '？'], 'Who wrote these pieces of calligraphy?', 'Siapa yang menulis karya kaligrafi ini?'), options: [say(['都', '是', '学生', '们', '自己', '写', '的', '。'], 'The students wrote them all themselves.', 'Semuanya ditulis sendiri oleh mahasiswa.'), say(['剪刀', '在', '桌子', '上', '。'], 'The scissors are on the table.', 'Guntingnya di atas meja.'), say(['我', '今天', '很', '忙', '。'], 'I’m busy today.', 'Hari ini aku sibuk.')], answer: 0 },
        { kind: K.Match, words: ['美术', '书法', '气球', '剪刀'] },
      ],
    },
    {
      id: 'hsk5-u14-l4',
      title: { en: 'Rulers, bells and questions', id: 'Penggaris, bel, dan pertanyaan' },
      teaches: ['尺子', '橡皮', '铃', '提问', '合影', '国庆', '哈'],
      exercises: [
        { kind: K.NewWord, word: '尺子', example: say(['画', '图', '的', '时候', '可以', '用', '尺子', '。'], 'You can use a ruler when you draw.', 'Saat menggambar boleh memakai penggaris.') },
        { kind: K.NewWord, word: '橡皮', example: say(['写', '错', '了', '可以', '用', '橡皮', '擦', '掉', '。'], 'If you write something wrong, you can rub it out with an eraser.', 'Kalau salah tulis, bisa dihapus dengan penghapus.') },
        { kind: K.ChooseMeaning, word: '橡皮', options: ['橡皮', '尺子', '铃'] },
        { kind: K.NewWord, word: '铃', example: say(['上课', '铃', '响', '了', '，', '同学', '们', '快', '回', '教室', '。'], 'The bell has rung; everyone back to class.', 'Bel masuk sudah berbunyi, semua cepat kembali ke kelas.') },
        { kind: K.Listen, word: '铃', options: ['铃', '冷', '您'] },
        { kind: K.NewWord, word: '提问', example: say(['讲座', '结束', '以后', '，', '学生', '们', '开始', '提问', '。'], 'After the lecture, the students began asking questions.', 'Setelah ceramah selesai, para mahasiswa mulai bertanya.') },
        { kind: K.NewWord, word: '合影', example: say(['毕业', '那', '天', '，', '全', '班', '同学', '一起', '合影', '。'], 'On graduation day, the whole class took a photo together.', 'Pada hari wisuda, seluruh kelas berfoto bersama.') },
        { kind: K.ChooseMeaning, word: '合影', options: ['合影', '提问', '国庆'] },
        { kind: K.NewWord, word: '国庆', example: say(['国庆', '的', '时候', '，', '学校', '放假', '三', '天', '。'], 'The school has three days off for National Day.', 'Saat Hari Nasional sekolah libur tiga hari.') },
        { kind: K.Listen, word: '国庆', options: ['国庆', '过去', '高兴'] },
        { kind: K.NewWord, word: '哈', example: say(['哈', '哈', '，', '你', '说', '得', '太', '有意思', '了', '！'], 'Haha, what you said is so funny!', 'Haha, ucapanmu lucu sekali!') },
        { kind: K.Collocate, pairs: [['上课', '铃'], ['一起', '合影'], ['回答', '提问'], ['国庆', '放假']] },
        { kind: K.Build, sentence: say(['铃', '响', '了', '以后', '，', '老师', '便', '开始', '上课', '。'], 'Once the bell rang, the teacher started the class.', 'Begitu bel berbunyi, guru langsung memulai pelajaran.'), distractors: ['尺子', '国庆'] },
        { kind: K.Build, sentence: say(['毕业', '的', '时候', '我们', '在', '学校', '门口', '合影', '。'], 'At graduation we took a group photo at the school gate.', 'Saat lulus kami berfoto bersama di gerbang sekolah.'), distractors: ['橡皮', '提问'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你们', '有', '什么', '问题', '，', '可以', '提问', '。'], 'If you have any questions, you can ask.', 'Kalau ada pertanyaan, silakan bertanya.'), options: [say(['老师', '，', '我', '想', '问', '一', '个', '问题', '。'], 'Teacher, I’d like to ask a question.', 'Guru, saya ingin bertanya satu hal.'), say(['我', '的', '橡皮', '是', '白色', '的', '。'], 'My eraser is white.', 'Penghapusku berwarna putih.'), say(['国庆', '的', '时候', '我', '去', '旅行', '了', '。'], 'I went travelling for National Day.', 'Saat Hari Nasional aku pergi berlibur.')], answer: 0 },
        { kind: K.Match, words: ['尺子', '橡皮', '铃', '国庆'] },
      ],
    },
    {
      id: 'hsk5-u14-l5',
      title: { en: 'Reading: a Chinese evening on campus', id: 'Membaca: malam Mandarin di kampus' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: EVENING },
        { kind: K.Grammar, card: { title: { en: '〔五级 381〕 Several adverbials in a row', id: '〔五级 381〕 Beberapa keterangan berurutan' }, pattern: '主语 + 时间 + 方式 / 对象 + 地点 + 状态 + 动词 + 补语', rule: { en: 'When several adverbials come before one verb, the usual order is: time (每天晚上), who with or how (一个人), place (在宿舍), then manner (认真地). How long the action lasts goes after the verb.', id: 'Jika ada beberapa keterangan sebelum satu kata kerja, urutan biasanya: waktu (每天晚上), dengan siapa atau bagaimana (一个人), tempat (在宿舍), lalu cara (认真地). Lama kegiatan diletakkan sesudah kata kerja.' }, examples: [say(['为了', '这', '次', '演讲', '，', '她', '每', '天', '晚上', '一', '个', '人', '在', '宿舍', '认真', '地', '练习', '一', '个', '小时', '。'], 'For this speech she practised carefully alone in her dormitory for an hour every night.', 'Untuk pidato ini dia berlatih sungguh-sungguh sendirian di asrama satu jam setiap malam.'), say(['他', '昨天', '晚上', '一', '个', '人', '在', '图书馆', '认真', '地', '复习', '了', '三', '个', '小时', '。'], 'Last night he revised carefully alone in the library for three hours.', 'Tadi malam dia belajar sungguh-sungguh sendirian di perpustakaan selama tiga jam.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 395〕 ……，便……: then, right away', id: '〔五级 395〕 ……，便……: lalu, langsung' }, pattern: '（主语）+ 动作1 / 情况，（主语）+ 便 + 动作2', rule: { en: '便 links two events: the second follows the first naturally or right away. It means the same as 就 but sounds more written, so it suits stories and articles.', id: '便 menghubungkan dua kejadian: yang kedua terjadi secara wajar atau segera setelah yang pertama. Artinya sama dengan 就 tetapi lebih tertulis, cocok untuk cerita dan artikel.' }, examples: [say(['她', '讲', '完', '以后', '，', '大家', '便', '一起', '鼓掌', '。'], 'When she finished, everyone applauded.', 'Setelah dia selesai, semua orang langsung bertepuk tangan.'), say(['他', '看', '我', '心情', '不', '好', '，', '便', '陪', '我', '聊', '了', '很', '久', '。'], 'Seeing I was feeling low, he stayed and talked with me for a long time.', 'Melihat suasana hatiku buruk, dia lalu menemaniku mengobrol lama.')] } },
        { kind: K.ReadPassage, passage: EVENING, question: { prompt: say(['这个', '中文', '晚会', '是', '谁', '组织', '的', '？'], 'Who organized the Chinese evening?', 'Siapa yang mengorganisasi malam Mandarin ini?'), options: [say(['王', '老师'], 'Teacher Wang', 'Guru Wang'), say(['学生', '们', '自己'], 'The students themselves', 'Mahasiswa sendiri'), say(['系', '主任'], 'The head of department', 'Ketua jurusan'), say(['丽娜'], 'Rina', 'Rina')], answer: 1 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: EVENING, question: { prompt: say(['第', '一', '个', '节目', '是', '什么', '？'], 'What was the first item?', 'Apa acara pertama?'), options: [say(['集体', '舞蹈'], 'A group dance', 'Tarian bersama'), say(['中文', '演讲'], 'A Chinese speech', 'Pidato bahasa Mandarin'), say(['书法', '表演'], 'Calligraphy', 'Pertunjukan kaligrafi'), say(['系', '主任', '讲话'], 'The head of department’s talk', 'Sambutan ketua jurusan')], answer: 0 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: EVENING, question: { prompt: say(['那个', '女', '学生', '是', '怎么', '准备', '演讲', '的', '？'], 'How did the young woman prepare her speech?', 'Bagaimana mahasiswi itu menyiapkan pidatonya?'), options: [say(['请', '王', '老师', '帮', '她'], 'She asked Teacher Wang for help', 'Meminta bantuan Guru Wang'), say(['跟', '同学', '一起', '在', '大厅', '练习'], 'She practised with classmates in the hall', 'Berlatih bersama teman di aula'), say(['每', '天', '晚上', '在', '宿舍', '认真', '练习'], 'She practised carefully in her dormitory every night', 'Berlatih sungguh-sungguh di asrama setiap malam'), say(['她', '没有', '准备'], 'She didn’t prepare', 'Dia tidak bersiap')], answer: 2 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: EVENING, question: { prompt: say(['根据', '文章', '，', '下面', '哪个', '是', '对', '的', '？'], 'According to the text, which is true?', 'Menurut teks, mana yang benar?'), options: [say(['晚会', '每', '个', '月', '开展', '一', '次'], 'The evening is held every month', 'Acara diadakan setiap bulan'), say(['丽娜', '做', '了', '一', '个', '讲座'], 'Rina gave a lecture', 'Rina memberi ceramah'), say(['那', '张', '画', '画', '的', '是', '北京'], 'The painting showed Beijing', 'Lukisan itu menggambarkan Beijing'), say(['最后', '大家', '在', '舞台', '前', '合影'], 'Finally everyone took a photo in front of the stage', 'Terakhir semua berfoto bersama di depan panggung')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['这个', '晚会', '是', '学生', '们', '自己', '组织', '的', '，', '活动', '丰富多彩', '。'], 'The evening was organized by the students themselves, and the activities were rich and varied.', 'Acara ini diorganisasi sendiri oleh mahasiswa, kegiatannya beraneka ragam dan meriah.'), say(['她', '讲', '完', '以后', '，', '大家', '便', '一起', '鼓掌', '，', '最后', '一起', '合影', '。'], 'When she finished, everyone applauded, and in the end they took a photo together.', 'Setelah dia selesai, semua bertepuk tangan, lalu berfoto bersama.')], gaps: [{ line: 0, index: 6, options: ['组织', '集合', '提问', '评'] }, { line: 0, index: 10, options: ['丰富多彩', '五颜六色', '一路顺风', '集体'] }, { line: 1, index: 8, options: ['鼓掌', '称赞', '讲话', '参与'] }, { line: 1, index: 12, options: ['合影', '舞蹈', '讲座', '开展'] }] },
      ],
    },
    {
      id: 'hsk5-u14-l6',
      title: { en: 'Listening: an invitation from Teacher Wang', id: 'Mendengar: undangan dari Guru Wang' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: PLAN, question: { prompt: say(['学生', '们', '想', '请', '丽娜', '做', '什么', '？'], 'What do the students want Rina to do?', 'Apa yang diminta mahasiswa dari Rina?'), options: [say(['跳舞'], 'Dance', 'Menari'), say(['做', '一', '个', '小', '讲座'], 'Give a short talk', 'Memberi ceramah singkat'), say(['写', '书法'], 'Write calligraphy', 'Menulis kaligrafi'), say(['组织', '晚会'], 'Organize the evening', 'Mengorganisasi acara')], answer: 1 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: PLAN, question: { prompt: say(['讲座', '以后', '会', '有', '什么', '？'], 'What happens after the talk?', 'Apa yang terjadi setelah ceramah?'), options: [say(['学生', '们', '向', '丽娜', '提问'], 'Students ask Rina questions', 'Mahasiswa bertanya kepada Rina'), say(['大家', '一起', '吃', '饭'], 'Everyone eats together', 'Semua makan bersama'), say(['王', '老师', '讲话'], 'Teacher Wang speaks', 'Guru Wang memberi sambutan'), say(['大家', '去', '宿舍', '休息'], 'Everyone rests in the dorms', 'Semua istirahat di asrama')], answer: 0 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: PLAN, question: { prompt: say(['那', '天', '他们', '在', '哪儿', '集合', '？'], 'Where will they meet that day?', 'Hari itu mereka berkumpul di mana?'), options: [say(['宿舍', '楼', '下'], 'Outside the dormitory', 'Di bawah gedung asrama'), say(['舞台', '前面'], 'In front of the stage', 'Di depan panggung'), say(['王', '老师', '家'], 'At Teacher Wang’s home', 'Di rumah Guru Wang'), say(['学校', '门口'], 'At the school gate', 'Di gerbang kampus')], answer: 3 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['王', '老师', '请', '丽娜', '参加', '中文', '晚会', '。'], 'Teacher Wang invites Rina to the Chinese evening.', 'Guru Wang mengundang Rina ke malam Mandarin.'), say(['学生', '们', '想', '请', '她', '做', '一', '个', '小', '讲座', '。'], 'The students want her to give a short talk.', 'Mahasiswa ingin dia memberi ceramah singkat.'), say(['讲', '完', '以后', '学生', '们', '会', '向', '她', '提问', '。'], 'After the talk the students will ask her questions.', 'Setelah ceramah mahasiswa akan bertanya.'), say(['王', '老师', '介绍', '了', '晚会', '的', '节目', '。'], 'Teacher Wang describes the programme.', 'Guru Wang menjelaskan acara-acaranya.'), say(['她们', '约', '好', '下午', '四', '点', '在', '学校', '门口', '集合', '。'], 'They agree to meet at the school gate at four.', 'Mereka sepakat berkumpul di gerbang kampus jam empat sore.')], hint: { en: 'Put the conversation in order.', id: 'Urutkan percakapannya.' } },
        { kind: K.Speak, sentence: say(['听', '起来', '丰富多彩', '呀', '，', '我', '一定', '早', '一点儿', '到', '。'], 'Sounds rich and varied! I’ll be sure to come early.', 'Kedengarannya meriah sekali, aku pasti datang lebih awal.') },
      ],
    },
    {
      id: 'hsk5-u14-l7',
      title: { en: 'Writing: an event I remember', id: 'Menulis: acara yang kuingat' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['上', '大学', '的', '时候', '，', '我', '参与', '组织', '过_guo', '一', '次', '国庆', '晚会', '。'], 'At university I once helped organize a National Day evening.', 'Waktu kuliah aku pernah ikut mengorganisasi acara malam Hari Nasional.'), say(['我们', '提前', '一', '个', '月', '便', '开始', '准备', '了', '。'], 'We started preparing a month ahead.', 'Kami sudah mulai bersiap sebulan sebelumnya.'), say(['我', '负责', '买', '气球', '，', '还', '要', '把', '大厅', '打扫', '干净', '。'], 'I was in charge of buying balloons and cleaning the hall.', 'Aku bertugas membeli balon dan membersihkan aula.'), say(['晚会', '那', '天', '，', '大厅', '里', '到处', '都', '是', '五颜六色', '的', '气球', '。'], 'On the night, the hall was full of colourful balloons.', 'Pada malam itu, aula penuh balon warna-warni.'), say(['同学', '们', '的', '节目', '很', '精彩', '，', '掌声', '一', '次', '比', '一', '次', '大', '。'], 'My classmates’ performances were great, and each round of applause was louder than the last.', 'Penampilan teman-teman sangat bagus, tepuk tangan makin lama makin meriah.'), say(['那', '天', '晚上', '，', '我', '觉得', '特别', '幸福', '。'], 'That night I felt especially happy.', 'Malam itu aku merasa sangat bahagia.')], removed: [1, 4], extra: [say(['我', '的', '宿舍', '有', '四', '个', '人', '。'], 'There are four people in my dorm room.', 'Kamar asramaku dihuni empat orang.')] },
        { kind: K.Retell, passage: STORY, keywords: ['演讲', '宿舍', '舞台', '鼓掌', '称赞'] },
        { kind: K.Compose, word: '参与', model: say(['我', '很', '愿意', '参与', '学校', '的', '活动', '。'], 'I’m very willing to take part in school activities.', 'Aku senang ikut serta dalam kegiatan sekolah.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Describe a school or university event you took part in: what happened, what you did, and how you felt. Write at least 100 characters.', id: 'Ceritakan acara sekolah atau kampus yang pernah kamu ikuti: apa yang terjadi, apa yang kamu lakukan, dan bagaimana perasaanmu. Tulis minimal 100 karakter.' }, minChars: 100, targets: ['组织', '舞台', '鼓掌'], checklist: [{ en: 'I said when and where the event was.', id: 'Aku menyebutkan kapan dan di mana acaranya.' }, { en: 'I described at least two things that happened.', id: 'Aku menceritakan minimal dua hal yang terjadi.' }, { en: 'I said how I felt.', id: 'Aku menyebutkan perasaanku.' }, { en: 'I used 便, or several adverbials before one verb.', id: 'Aku memakai 便, atau beberapa keterangan sebelum satu kata kerja.' }], model: [say(['高中', '最后', '一', '个', '学年', '，', '我们', '班', '组织', '了', '一', '次', '毕业', '晚会', '。'], 'In my last year of high school, our class organized a graduation evening.', 'Pada tahun ajaran terakhir SMA, kelas kami mengadakan acara malam perpisahan.'), say(['我', '和', '三', '个', '同学', '一起', '跳', '了', '一', '个', '集体', '舞蹈', '。'], 'I did a group dance with three classmates.', 'Aku menari bersama tiga teman.'), say(['为了', '这个', '节目', '，', '我们', '每', '天', '下课', '以后', '在', '教室', '里', '认真', '地', '练习', '。'], 'For this item we practised hard in the classroom every day after class.', 'Untuk acara ini kami berlatih sungguh-sungguh di kelas setiap hari sepulang sekolah.'), say(['晚会', '那', '天', '，', '我', '第', '一', '次', '走', '上', '舞台', '，', '心里', '非常', '紧张', '。'], 'On the night I went on stage for the first time and was very nervous.', 'Pada malam itu aku pertama kali naik panggung dan sangat gugup.'), say(['音乐', '一', '开始', '，', '我', '便', '忘', '了', '紧张', '，', '跳', '得', '很', '开心', '。'], 'As soon as the music started I forgot my nerves and danced happily.', 'Begitu musik mulai, aku lupa gugup dan menari dengan gembira.'), say(['我们', '跳', '完', '以后', '，', '大家', '都', '站', '起来', '鼓掌', '。'], 'When we finished, everyone stood up and applauded.', 'Setelah kami selesai, semua bertepuk tangan.'), say(['那', '是', '我', '高中', '生活', '最', '难忘', '的', '一', '个', '晚上', '。'], 'It was the most unforgettable night of my high-school life.', 'Itu malam paling tak terlupakan dalam masa SMA-ku.')] },
      ],
    },
    {
      id: 'hsk5-u14-l8',
      title: { en: 'Review: campus life', id: 'Ulasan: kehidupan kampus' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '组织', options: ['组织', '合影', '尺子'] },
        { kind: K.Listen, word: '演讲', options: ['演讲', '眼睛', '研究'] },
        { kind: K.Collocate, pairs: [['组织', '活动'], ['积极', '参与'], ['练习', '书法'], ['一起', '合影']] },
        { kind: K.Contrast, words: ['演讲', '讲话'], note: { en: '演讲 is a prepared speech on a topic, often in a contest or lecture. 讲话 is any talk given to a group, such as a leader’s welcome words.', id: '演讲 adalah pidato yang disiapkan tentang suatu topik, sering dalam lomba atau ceramah. 讲话 adalah ucapan di depan orang banyak, misalnya sambutan pimpinan.' }, sentence: say(['晚会', '开始', '以前', '，', '主任', '先', '讲话', '。'], 'Before the evening began, the director spoke first.', 'Sebelum acara dimulai, kepala memberi sambutan lebih dulu.') },
        { kind: K.Compose, word: '称赞', model: say(['老师', '称赞', '我', '的', '作业', '写', '得', '很', '认真', '。'], 'The teacher praised me for doing my homework carefully.', 'Guru memuji PR-ku yang dikerjakan dengan teliti.'), minChars: 8 },
        { kind: K.Build, sentence: say(['大家', '在', '舞台', '前面', '一起', '合影', '。'], 'Everyone took a group photo in front of the stage.', 'Semua berfoto bersama di depan panggung.'), distractors: ['橡皮', '讲座'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['昨天', '的', '晚会', '怎么样', '？'], 'How was yesterday’s evening?', 'Bagaimana acara kemarin malam?'), options: [say(['丰富多彩', '，', '大家', '都', '很', '开心', '。'], 'Rich and varied; everyone enjoyed it.', 'Meriah sekali, semua senang.'), say(['我', '的', '尺子', '找', '不', '到', '了', '。'], 'I can’t find my ruler.', 'Penggarisku hilang.'), say(['我', '明天', '要', '去', '宿舍', '。'], 'I’m going to the dorm tomorrow.', 'Besok aku mau ke asrama.')], answer: 0 },
        { kind: K.Match, words: ['集合', '舞台', '图画', '提问'] },
        { kind: K.Listen, word: '宿舍', options: ['宿舍', '速度', '叔叔'] },
        { kind: K.Match, words: ['掌声', '五颜六色', '评', '哈'] },
      ],
    },
  ],
};
