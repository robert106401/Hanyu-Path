import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** NOTICE — Notice: training for new staff. */
const NOTICE: Passage = {
  title: { en: 'Notice: training for new staff', id: 'Pengumuman: pelatihan karyawan baru' },
  lines: [
    { sentence: say(['各位', '员工', '，', '为了', '提升', '新人', '的', '工作', '技能', '，', '人力', '部门', '将', '在', '下', '周', '举行', '新', '员工', '培训', '。'], 'Dear staff, to raise newcomers’ work skills, the HR department will hold training for new employees next week.', 'Kepada seluruh karyawan, untuk meningkatkan keterampilan kerja orang baru, bagian SDM akan mengadakan pelatihan karyawan baru minggu depan.') },
    { sentence: say(['今年', '公司', '从', '不同', '的', '行业', '聘请', '了', '十', '二', '位', '新', '同事', '，', '他们', '都', '具备', '良好', '的', '学历', '和', '专业', '证书', '。'], 'This year the company has hired twelve new colleagues from different industries, all with good education and professional certificates.', 'Tahun ini perusahaan merekrut dua belas rekan baru dari berbagai bidang, semuanya memiliki latar pendidikan yang baik dan sertifikat profesional.') },
    { sentence: say(['培训', '一共', '五', '天', '，', '内容', '有', '公司', '的', '历史', '、', '各个', '部门', '的', '工作', '，', '还', '有', '职场', '上', '的', '交流', '方法', '。'], 'The training lasts five days and covers the company’s history, the work of each department and ways of communicating at work.', 'Pelatihan berlangsung lima hari, isinya meliputi sejarah perusahaan, pekerjaan tiap bagian, dan cara berkomunikasi di dunia kerja.') },
    { sentence: say(['第', '一', '天', '上午', '，', '总', '经理', '将', '亲自', '来', '跟', '大家', '见面', '。'], 'On the morning of the first day, the general manager will come to meet everyone in person.', 'Pada pagi hari pertama, direktur utama akan datang sendiri menemui semua orang.') },
    { sentence: say(['每', '位', '新人', '都', '会', '由', '一', '位', '能干', '的', '老', '员工', '带', '着', '工作', '。'], 'Each newcomer will work under a capable experienced employee.', 'Setiap orang baru akan didampingi seorang karyawan lama yang cakap.') },
    { sentence: say(['请', '大家', '尽量', '提前', '十', '分钟', '到', '，', '要', '不然', '会', '影响', '培训', '的', '安排', '。'], 'Please try to arrive ten minutes early, otherwise it will disrupt the training schedule.', 'Mohon sebisa mungkin datang sepuluh menit lebih awal, kalau tidak akan mengganggu jadwal pelatihan.') },
    { sentence: say(['培训', '结束', '以后', '有', '一', '次', '考试', '，', '考试', '合格', '的', '员工', '可以', '领', '到', '培训', '证书', '。'], 'There is an exam after the training; employees who pass can collect a training certificate.', 'Setelah pelatihan ada ujian; karyawan yang lulus bisa menerima sertifikat pelatihan.') },
    { sentence: say(['没有', '参加', '考试', '的', '员工', '，', '以后', '要', '凭', '工作', '证', '再', '报名', '参加', '下', '一', '次', '培训', '。'], 'Employees who miss the exam must sign up for the next training later with their staff card.', 'Karyawan yang tidak ikut ujian nanti harus mendaftar pelatihan berikutnya dengan menunjukkan kartu karyawan.') },
    { sentence: say(['公司', '希望', '大家', '多', '用', '自己', '的', '长处', '，', '慢', '慢', '改', '正', '自己', '的', '短处', '。'], 'The company hopes everyone will make good use of their strengths and slowly correct their weaknesses.', 'Perusahaan berharap semua orang memanfaatkan kelebihannya dan perlahan memperbaiki kekurangannya.') },
    { sentence: say(['根据', '每', '个', '人', '的', '情况', '，', '公司', '可能', '会', '把', '个别', '新人', '调', '到', '别的', '部门', '。'], 'Depending on each person, the company may transfer a newcomer to another department.', 'Sesuai keadaan tiap orang, perusahaan mungkin memindahkan orang baru ke bagian lain.') },
    { sentence: say(['表现', '突出', '的', '新人', '，', '以后', '还', '有', '机会', '担任', '更', '重要', '的', '工作', '。'], 'Newcomers who stand out will have the chance to take on more important work later.', 'Orang baru yang menonjol nanti berkesempatan memegang pekerjaan yang lebih penting.') },
    { sentence: say(['如果', '有', '问题', '，', '请', '给', '人力', '部门', '的', '秘书', '发', '邮件', '。'], 'If you have questions, please email the HR department’s secretary.', 'Jika ada pertanyaan, silakan kirim surel kepada sekretaris bagian SDM.') },
  ],
};

/** CALL — Listening: new people in Rina’s department. */
const CALL: Passage = {
  title: { en: 'Listening: new people in Rina’s department', id: 'Mendengar: orang baru di bagian Rina' },
  lines: [
    { speaker: Character.Li, sentence: say(['听说', '你们', '部门', '来', '了', '两', '个', '新人', '？'], 'I hear two new people have joined your department?', 'Katanya ada dua orang baru di bagianmu?') },
    { speaker: Character.Rina, sentence: say(['是', '呀', '，', '一', '位', '以前', '从事', '广告', '工作', '，', '一', '位', '刚', '大学', '毕业', '。'], 'Yes, one used to work in advertising and one has just graduated.', 'Iya, satu dulu bekerja di periklanan, satu lagi baru lulus kuliah.') },
    { speaker: Character.Li, sentence: say(['他们', '怎么样', '？', '能干', '吗', '？'], 'How are they? Are they capable?', 'Bagaimana mereka? Cakap tidak?') },
    { speaker: Character.Rina, sentence: say(['都', '很', '能干', '。', '经理', '让', '我', '负责', '带', '他们', '熟悉', '工作', '。'], 'Both are capable. The manager has put me in charge of helping them learn the job.', 'Dua-duanya cakap. Manajer menugaskanku mendampingi mereka mengenal pekerjaan.') },
    { speaker: Character.Li, sentence: say(['你', '才', '工作', '一', '年', '，', '就', '要', '带', '新人', '了', '，', '真', '不错', '。'], 'You’ve only worked a year and you’re already training newcomers. Not bad.', 'Kamu baru bekerja setahun sudah mendampingi orang baru, hebat.') },
    { speaker: Character.Rina, sentence: say(['我', '也', '有点儿', '紧张', '，', '所以', '尽量', '把', '每', '件', '事', '都', '讲', '清楚', '。'], 'I’m a bit nervous too, so I try to explain everything clearly.', 'Aku juga agak gugup, jadi sebisa mungkin menjelaskan semuanya dengan jelas.') },
    { speaker: Character.Li, sentence: say(['他们', '要', '参加', '培训', '吗', '？'], 'Do they have to do the training?', 'Apakah mereka harus ikut pelatihan?') },
    { speaker: Character.Rina, sentence: say(['要', '，', '下', '个', '星期', '一', '开始', '，', '一共', '五', '天', '，', '结束', '以后', '还', '要', '考试', '。'], 'Yes, starting next Monday, five days in all, with an exam at the end.', 'Harus, mulai Senin depan, total lima hari, setelah selesai ada ujian.') },
    { speaker: Character.Li, sentence: say(['好好', '教', '他们', '吧', '，', '不然', '以后', '你', '的', '工作', '会', '更', '多', '。'], 'Teach them well, otherwise you’ll have even more work later.', 'Ajari mereka baik-baik, kalau tidak nanti pekerjaanmu malah makin banyak.') },
    { speaker: Character.Rina, sentence: say(['你', '说', '得', '对', '。'], 'You’re right.', 'Kamu benar.') },
  ],
};

/** STORY — A new employee. */
const STORY: Passage = {
  title: { en: 'A new employee', id: 'Seorang karyawan baru' },
  lines: [
    { sentence: say(['她', '刚', '大学', '毕业', '，', '就', '被', '一', '家', '大', '公司', '聘请', '了', '。'], 'She had just graduated when a big company hired her.', 'Dia baru lulus kuliah ketika sebuah perusahaan besar merekrutnya.') },
    { sentence: say(['刚', '开始', '，', '她', '对', '工作', '还', '不', '熟练', '，', '常常', '做', '错', '。'], 'At first she wasn’t practised at the job and often made mistakes.', 'Awalnya dia belum mahir dan sering salah.') },
    { sentence: say(['公司', '给', '新人', '安排', '了', '一', '个', '月', '的', '培训', '。'], 'The company arranged a month of training for newcomers.', 'Perusahaan mengatur pelatihan sebulan untuk orang baru.') },
    { sentence: say(['她', '认真', '学习', '，', '很', '快', '提升', '了', '自己', '的', '技能', '。'], 'She studied hard and quickly raised her skills.', 'Dia belajar dengan sungguh-sungguh dan cepat meningkatkan keterampilannya.') },
    { sentence: say(['半', '年', '以后', '，', '她', '因为', '表现', '出色', '，', '担任', '了', '经理', '的', '秘书', '。'], 'Six months later, thanks to her outstanding work, she became the manager’s secretary.', 'Setengah tahun kemudian, karena kinerjanya cemerlang, dia menjabat sebagai sekretaris manajer.') },
  ],
};

/**
 * HSK5_UNIT17 — Rina's company hires twelve new staff; the unit's main text is the HR department's training notice, and Rina helps train two newcomers in her department.
 * Uses 2025 levels 1–4, HSK 5 words of earlier units and this unit's level-5 words only.
 * Grammar: 〔五级 347〕 尽量、亲自 and 〔五级 400〕 ……，要不然/不然……. All text is original.
 */
export const HSK5_UNIT17: Unit = {
  id: 'hsk5-u17',
  level: 5,
  title: { en: 'Hiring and training', id: 'Rekrutmen dan pelatihan' },
  scene: { en: 'The company hires new staff and Rina helps train them', id: 'Perusahaan merekrut karyawan baru dan Rina membantu melatih mereka' },
  goal: {
    en: 'I can talk about hiring, training and what makes a good employee.',
    id: 'Saya bisa membicarakan perekrutan, pelatihan, dan ciri karyawan yang baik.',
  },
  emblem: '人才',
  lessons: [
    {
      id: 'hsk5-u17-l1',
      title: { en: 'People and posts', id: 'Orang dan jabatan' },
      teaches: ['员工', '职工', '新人', '秘书', '领导', '副', '担任', '从事', '行业'],
      exercises: [
        { kind: K.NewWord, word: '员工', example: say(['这', '家', '公司', '有', '五', '百', '多', '名', '员工', '。'], 'This company has over five hundred employees.', 'Perusahaan ini punya lebih dari lima ratus karyawan.') },
        { kind: K.NewWord, word: '职工', example: say(['工厂', '给', '职工', '准备', '了', '午饭', '。'], 'The factory provides lunch for its workers.', 'Pabrik menyediakan makan siang untuk para pekerja.') },
        { kind: K.ChooseMeaning, word: '职工', options: ['职工', '新人', '秘书'] },
        { kind: K.NewWord, word: '新人', example: say(['每', '年', '夏天', '，', '公司', '都', '会', '来', '很', '多', '新人', '。'], 'Every summer, many newcomers join the company.', 'Setiap musim panas banyak orang baru masuk perusahaan.') },
        { kind: K.NewWord, word: '秘书', example: say(['经理', '的', '秘书', '正在', '安排', '明天', '的', '会议', '。'], 'The manager’s secretary is arranging tomorrow’s meeting.', 'Sekretaris manajer sedang mengatur rapat besok.') },
        { kind: K.Listen, word: '秘书', options: ['秘书', '面包', '面试'] },
        { kind: K.NewWord, word: '领导', example: say(['他', '是', '我们', '部门', '的', '领导', '。'], 'He is the head of our department.', 'Dia pemimpin bagian kami.') },
        { kind: K.NewWord, word: '副', example: say(['秘书', '戴', '着', '一', '副', '眼镜', '。'], 'The secretary wears a pair of glasses.', 'Sekretaris itu memakai sebuah kacamata.') },
        { kind: K.NewWord, word: '担任', example: say(['她', '在', '公司', '担任', '经理', '。'], 'She is a manager at the company.', 'Dia menjabat sebagai manajer di perusahaan.'), collocations: [say(['担任', '经理'], 'serve as manager', 'menjabat sebagai manajer')] },
        { kind: K.Listen, word: '担任', options: ['担任', '当然', '但是'] },
        { kind: K.NewWord, word: '从事', example: say(['他', '从事', '广告', '工作', '已经', '十', '年', '了', '。'], 'He has worked in advertising for ten years.', 'Dia sudah sepuluh tahun bekerja di bidang periklanan.') },
        { kind: K.NewWord, word: '行业', example: say(['咖啡', '行业', '这', '几', '年', '发展', '得', '很', '快', '。'], 'The coffee industry has grown fast in recent years.', 'Industri kopi berkembang pesat beberapa tahun ini.') },
        { kind: K.ChooseMeaning, word: '行业', options: ['行业', '领导', '员工'] },
        { kind: K.Collocate, pairs: [['担任', '经理'], ['从事', '工作'], ['副', '眼镜'], ['公司', '员工']] },
        { kind: K.Build, sentence: say(['她', '在', '这个', '行业', '从事', '翻译', '工作', '。'], 'She works as a translator in this industry.', 'Dia bekerja sebagai penerjemah di industri ini.'), distractors: ['担任', '领导'] },
        { kind: K.Build, sentence: say(['新人', '要', '尽快', '熟悉', '公司', '的', '领导', '和', '同事', '。'], 'Newcomers should get to know the company’s leaders and colleagues quickly.', 'Orang baru harus secepatnya mengenal pemimpin dan rekan di perusahaan.'), distractors: ['秘书', '副'] },
        { kind: K.Respond, speaker: Character.Rina, prompt: say(['你', '以前', '从事', '什么', '工作', '？'], 'What did you do before?', 'Dulu kamu bekerja di bidang apa?'), options: [say(['我', '以前', '在', '一', '家', '广告', '公司', '工作', '。'], 'I used to work at an advertising company.', 'Dulu aku bekerja di perusahaan periklanan.'), say(['我们', '的', '领导', '很', '年轻', '。'], 'Our boss is young.', 'Pemimpin kami masih muda.'), say(['明天', '我', '休息', '。'], 'I’m off tomorrow.', 'Besok aku libur.')], answer: 0 },
        { kind: K.Match, words: ['员工', '秘书', '担任', '从事'] },
      ],
    },
    {
      id: 'hsk5-u17-l2',
      title: { en: 'Training and changes', id: 'Pelatihan dan perubahan' },
      teaches: ['培训', '提升', '领', '凭', '调', '变动', '辞职', '离职'],
      exercises: [
        { kind: K.NewWord, word: '培训', example: say(['新', '员工', '要', '先', '参加', '一', '个', '星期', '的', '培训', '。'], 'New staff must first do a week of training.', 'Karyawan baru harus mengikuti pelatihan seminggu dulu.'), collocations: [say(['参加', '培训'], 'attend training', 'mengikuti pelatihan')] },
        { kind: K.NewWord, word: '提升', example: say(['他', '工作', '很', '努力', '，', '很', '快', '就', '被', '提升', '了', '。'], 'He worked hard and was soon promoted.', 'Dia bekerja keras, jadi cepat dipromosikan.') },
        { kind: K.ChooseMeaning, word: '提升', options: ['提升', '培训', '变动'] },
        { kind: K.NewWord, word: '领', example: say(['公司', '每', '个', '月', '十', '号', '领', '工资', '。'], 'At the company, wages are collected on the tenth of each month.', 'Di perusahaan, gaji diambil setiap tanggal sepuluh.') },
        { kind: K.NewWord, word: '凭', example: say(['凭', '这', '张', '卡', '可以', '进', '公司', '大', '楼', '。'], 'With this card you can enter the company building.', 'Dengan kartu ini kamu bisa masuk gedung perusahaan.') },
        { kind: K.Listen, word: '凭', options: ['凭', '瓶子', '苹果'] },
        { kind: K.NewWord, word: '调', example: say(['他', '被', '调', '到', '分', '公司', '了', '。'], 'He has been transferred to the branch office.', 'Dia dipindahkan ke kantor cabang.') },
        { kind: K.NewWord, word: '变动', example: say(['公司', '下', '个', '月', '会', '有', '一些', '工作', '变动', '。'], 'There will be some job changes at the company next month.', 'Bulan depan akan ada beberapa perubahan personel di perusahaan.') },
        { kind: K.Listen, word: '变动', options: ['变动', '办公', '活动'] },
        { kind: K.NewWord, word: '辞职', example: say(['他', '因为', '身体', '不', '好', '辞职', '了', '。'], 'He resigned because of poor health.', 'Dia mengundurkan diri karena kesehatannya kurang baik.') },
        { kind: K.NewWord, word: '离职', example: say(['离职', '以前', '要', '把', '工作', '交', '给', '新', '同事', '。'], 'Before leaving, hand your work over to a new colleague.', 'Sebelum keluar, serahkan pekerjaanmu kepada rekan baru.') },
        { kind: K.Contrast, words: ['辞职', '离职'], note: { en: '辞职 is to resign: you decide to give up your job yourself. 离职 is more general and formal: leaving a job for any reason, including retirement or being transferred.', id: '辞职 berarti mengundurkan diri atas keputusan sendiri. 离职 lebih umum dan formal: meninggalkan pekerjaan karena alasan apa pun, termasuk pensiun atau dipindahkan.' }, sentence: say(['她', '觉得', '工作', '压力', '太', '大', '，', '决定', '辞职', '。'], 'She felt the work was too stressful and decided to resign.', 'Dia merasa pekerjaannya terlalu menekan dan memutuskan mengundurkan diri.') },
        { kind: K.Collocate, pairs: [['参加', '培训'], ['提升', '能力'], ['领', '工资'], ['工作', '变动']] },
        { kind: K.Build, sentence: say(['他', '凭', '自己', '的', '能力', '被', '提升', '为_wei2', '经理', '。'], 'He was promoted to manager on his own merits.', 'Dia dipromosikan menjadi manajer berkat kemampuannya sendiri.'), distractors: ['辞职', '调'] },
        { kind: K.Build, sentence: say(['公司', '把', '她', '调', '到', '了', '别的', '部门', '。'], 'The company transferred her to another department.', 'Perusahaan memindahkannya ke bagian lain.'), distractors: ['领', '培训'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['听说', '你', '的', '同事', '辞职', '了', '？'], 'I hear your colleague resigned?', 'Katanya rekanmu mengundurkan diri?'), options: [say(['是', '呀', '，', '他', '想', '自己', '创业', '。'], 'Yes, he wants to start his own business.', 'Iya, dia ingin merintis usaha sendiri.'), say(['他', '昨天', '领', '了', '工资', '，', '今天', '还', '要', '领', '。'], 'He got paid yesterday and will be paid again today.', 'Kemarin dia sudah gajian, hari ini mau gajian lagi.'), say(['培训', '的', '地点', '在', '三', '楼', '。'], 'The training is on the third floor.', 'Pelatihannya di lantai tiga.')], answer: 0 },
        { kind: K.Match, words: ['培训', '提升', '变动', '离职'] },
      ],
    },
    {
      id: 'hsk5-u17-l3',
      title: { en: 'Looking for talent', id: 'Mencari orang berbakat' },
      teaches: ['人才', '人力', '聘请', '学历', '证书', '资格', '具备', '简历', '职场'],
      exercises: [
        { kind: K.NewWord, word: '人才', example: say(['公司', '的', '发展', '需要', '更', '多', '的', '人才', '。'], 'The company’s growth needs more talented people.', 'Perkembangan perusahaan membutuhkan lebih banyak orang berbakat.') },
        { kind: K.NewWord, word: '人力', example: say(['人力', '部门', '负责', '招聘', '新', '员工', '。'], 'The HR department is responsible for hiring new staff.', 'Bagian SDM bertanggung jawab merekrut karyawan baru.'), collocations: [say(['人力', '部门'], 'HR department', 'bagian SDM')] },
        { kind: K.Listen, word: '人力', options: ['人力', '能力', '努力'] },
        { kind: K.NewWord, word: '聘请', example: say(['公司', '聘请', '了', '一', '位', '有', '经验', '的', '经理', '。'], 'The company has hired an experienced manager.', 'Perusahaan merekrut seorang manajer berpengalaman.') },
        { kind: K.NewWord, word: '学历', example: say(['这个', '工作', '对', '学历', '的', '要求', '很', '高', '。'], 'This job has high requirements for education.', 'Pekerjaan ini menuntut latar pendidikan yang tinggi.') },
        { kind: K.ChooseMeaning, word: '学历', options: ['学历', '经验', '证书'] },
        { kind: K.NewWord, word: '证书', example: say(['她', '考试', '合格', '，', '领', '到', '了', '证书', '。'], 'She passed the exam and received her certificate.', 'Dia lulus ujian dan menerima sertifikatnya.') },
        { kind: K.NewWord, word: '资格', example: say(['他', '还', '没有', '参加', '比赛', '的', '资格', '。'], 'He doesn’t yet qualify to take part in the competition.', 'Dia belum memenuhi syarat untuk ikut lomba.') },
        { kind: K.Listen, word: '资格', options: ['资格', '价格', '自己'] },
        { kind: K.NewWord, word: '具备', example: say(['一', '个', '好', '翻译', '要', '具备', '哪些', '能力', '？'], 'What abilities should a good translator have?', 'Kemampuan apa yang harus dimiliki seorang penerjemah yang baik?') },
        { kind: K.NewWord, word: '简历', example: say(['人力', '部门', '每', '天', '收到', '很', '多', '简历', '。'], 'HR receives many CVs every day.', 'Bagian SDM menerima banyak daftar riwayat hidup setiap hari.') },
        { kind: K.NewWord, word: '职场', example: say(['刚', '进入', '职场', '的', '年轻', '人', '要', '学', '的', '东西', '很', '多', '。'], 'Young people who have just entered the workplace have a lot to learn.', 'Anak muda yang baru masuk dunia kerja harus belajar banyak hal.') },
        { kind: K.ChooseMeaning, word: '职场', options: ['职场', '市场', '人才'] },
        { kind: K.Collocate, pairs: [['聘请', '人才'], ['具备', '条件'], ['获得', '证书'], ['人力', '部门']] },
        { kind: K.Build, sentence: say(['他', '具备', '这个', '工作', '需要', '的', '资格', '。'], 'He has the qualifications this job requires.', 'Dia memiliki kualifikasi yang dibutuhkan pekerjaan ini.'), distractors: ['简历', '人力'] },
        { kind: K.Build, sentence: say(['公司', '今年', '聘请', '了', '很', '多', '年轻', '人才', '。'], 'The company has hired many young talents this year.', 'Tahun ini perusahaan merekrut banyak talenta muda.'), distractors: ['学历', '职场'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['你们', '公司', '今年', '聘请', '新', '员工', '吗', '？'], 'Is your company hiring new staff this year?', 'Apakah perusahaanmu merekrut karyawan baru tahun ini?'), options: [say(['聘请', '了', '十', '二', '位', '，', '下', '周', '开始', '培训', '。'], 'Twelve, and training starts next week.', 'Dua belas orang, pelatihannya mulai minggu depan.'), say(['我', '的', '简历', '上', '有', '照片', '。'], 'My CV has a photo on it.', 'Daftar riwayat hidupku ada fotonya.'), say(['我们', '公司', '离', '这儿', '不', '远', '。'], 'Our company isn’t far from here.', 'Perusahaan kami tidak jauh dari sini.')], answer: 0 },
        { kind: K.Match, words: ['人才', '学历', '资格', '简历'] },
      ],
    },
    {
      id: 'hsk5-u17-l4',
      title: { en: 'What makes a good employee', id: 'Karyawan yang baik' },
      teaches: ['本领', '技能', '熟练', '能干', '出色', '突出', '灵活', '长处', '短处'],
      exercises: [
        { kind: K.NewWord, word: '本领', example: say(['他', '学', '会', '了', '很', '多', '新', '本领', '。'], 'He has learned many new skills.', 'Dia sudah menguasai banyak kemampuan baru.') },
        { kind: K.NewWord, word: '技能', example: say(['这', '次', '培训', '可以', '提高', '大家', '的', '电脑', '技能', '。'], 'This training can improve everyone’s computer skills.', 'Pelatihan ini bisa meningkatkan keterampilan komputer semua orang.') },
        { kind: K.Contrast, words: ['本领', '技能'], note: { en: '技能 is a specific, learnable technical skill (电脑技能, 工作技能). 本领 is a broader, more everyday word for what someone is able to do (他的本领很大).', id: '技能 adalah keterampilan teknis tertentu yang bisa dipelajari (电脑技能, 工作技能). 本领 lebih umum dan sehari-hari untuk kemampuan seseorang (他的本领很大).' }, sentence: say(['新', '员工', '都', '要', '学习', '工作', '技能', '。'], 'All new staff must learn work skills.', 'Semua karyawan baru harus mempelajari keterampilan kerja.') },
        { kind: K.NewWord, word: '熟练', example: say(['她', '开车', '已经', '很', '熟练', '了', '。'], 'She’s already a skilled driver.', 'Dia sudah sangat mahir menyetir.') },
        { kind: K.Listen, word: '熟练', options: ['熟练', '数量', '树林'] },
        { kind: K.NewWord, word: '能干', example: say(['这个', '新人', '又', '年轻', '又', '能干', '。'], 'This newcomer is young and capable.', 'Orang baru ini muda dan cakap.') },
        { kind: K.NewWord, word: '出色', example: say(['她', '的', '工作', '完成', '得', '很', '出色', '。'], 'She did her work outstandingly.', 'Dia menyelesaikan pekerjaannya dengan cemerlang.') },
        { kind: K.ChooseMeaning, word: '出色', options: ['出色', '灵活', '熟练'] },
        { kind: K.NewWord, word: '突出', example: say(['他', '在', '新人', '中', '表现', '很', '突出', '。'], 'He stands out among the newcomers.', 'Dia sangat menonjol di antara orang-orang baru.') },
        { kind: K.NewWord, word: '灵活', example: say(['遇到', '问题', '要', '灵活', '一点儿', '，', '不要', '只_zhi', '用', '一', '种', '方法', '。'], 'When problems come up, be flexible and don’t stick to one method.', 'Saat menghadapi masalah harus luwes, jangan hanya memakai satu cara.') },
        { kind: K.Listen, word: '灵活', options: ['灵活', '零钱', '生活'] },
        { kind: K.NewWord, word: '长处', example: say(['每', '个', '人', '都', '有', '自己', '的', '长处', '。'], 'Everyone has their own strengths.', 'Setiap orang punya kelebihannya sendiri.') },
        { kind: K.NewWord, word: '短处', example: say(['他', '的', '短处', '是', '说话', '太', '快', '。'], 'His weak point is speaking too fast.', 'Kekurangannya adalah bicara terlalu cepat.') },
        { kind: K.ChooseMeaning, word: '短处', options: ['短处', '长处', '本领'] },
        { kind: K.Build, sentence: say(['她', '做', '事', '又', '快', '又', '灵活', '，', '表现', '很', '出色', '。'], 'She works quickly and flexibly, and her performance is outstanding.', 'Dia bekerja cepat dan luwes, kinerjanya cemerlang.'), distractors: ['短处', '熟练'] },
        { kind: K.Build, sentence: say(['我们', '要', '多', '用', '自己', '的', '长处', '。'], 'We should make good use of our strengths.', 'Kita harus memanfaatkan kelebihan kita.'), distractors: ['技能', '突出'] },
        { kind: K.Respond, speaker: Character.Li, prompt: say(['新', '来', '的', '同事', '怎么样', '？'], 'How is the new colleague?', 'Bagaimana rekan yang baru datang?'), options: [say(['很', '能干', '，', '学', '东西', '很', '快', '。'], 'Very capable, learns fast.', 'Sangat cakap, cepat belajar.'), say(['他', '住', '在', '二', '楼', '。'], 'He lives on the second floor.', 'Dia tinggal di lantai dua.'), say(['我', '想', '喝', '一', '杯', '咖啡', '。'], 'I’d like a cup of coffee.', 'Aku mau secangkir kopi.')], answer: 0 },
        { kind: K.Match, words: ['技能', '能干', '突出', '灵活'] },
      ],
    },
    {
      id: 'hsk5-u17-l5',
      title: { en: 'Reading: a training notice', id: 'Membaca: pengumuman pelatihan' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: NOTICE },
        { kind: K.Grammar, card: { title: { en: '〔五级 347〕 尽量、亲自: as far as possible; in person', id: '〔五级 347〕 尽量、亲自: sebisa mungkin; secara langsung' }, pattern: '尽量 + 动词 / 亲自 + 动词', rule: { en: 'Both are adverbs of manner placed before the verb. 尽量 means "do your best to, as much as possible". 亲自 means "in person, oneself", stressing that someone important does it personally rather than sending others.', id: 'Keduanya kata keterangan cara di depan kata kerja. 尽量 berarti "berusaha sebisa mungkin". 亲自 berarti "sendiri, secara langsung", menekankan bahwa orang penting melakukannya sendiri, tidak menyuruh orang lain.' }, examples: [say(['请', '大家', '尽量', '提前', '十', '分钟', '到', '。'], 'Please try to arrive ten minutes early.', 'Mohon sebisa mungkin datang sepuluh menit lebih awal.'), say(['第', '一', '天', '上午', '，', '总', '经理', '将', '亲自', '来', '跟', '大家', '见面', '。'], 'On the first morning, the general manager will come to meet everyone in person.', 'Pada pagi hari pertama, direktur utama akan datang sendiri menemui semua orang.')] } },
        { kind: K.Grammar, card: { title: { en: '〔五级 400〕 ……，要不然 / 不然……: otherwise', id: '〔五级 400〕 ……，要不然 / 不然……: kalau tidak' }, pattern: '做法 / 要求，要不然 / 不然 + 不好的结果', rule: { en: 'The first clause says what should be done; 要不然 or 不然 introduces the bad result if it is not done. 要不然 sounds a little more spoken.', id: 'Klausa pertama menyatakan apa yang harus dilakukan; 要不然 atau 不然 memperkenalkan akibat buruk kalau tidak dilakukan. 要不然 sedikit lebih lisan.' }, examples: [say(['请', '大家', '尽量', '提前', '十', '分钟', '到', '，', '要', '不然', '会', '影响', '培训', '的', '安排', '。'], 'Please try to arrive ten minutes early, otherwise it will disrupt the schedule.', 'Mohon sebisa mungkin datang sepuluh menit lebih awal, kalau tidak akan mengganggu jadwal.'), say(['好好', '教', '他们', '吧', '，', '不然', '以后', '你', '的', '工作', '会', '更', '多', '。'], 'Teach them well, otherwise you’ll have more work later.', 'Ajari mereka baik-baik, kalau tidak nanti pekerjaanmu makin banyak.')] } },
        { kind: K.ReadPassage, passage: NOTICE, question: { prompt: say(['这', '次', '培训', '是', '谁', '举行', '的', '？'], 'Who is holding the training?', 'Siapa yang mengadakan pelatihan ini?'), options: [say(['总', '经理'], 'The general manager', 'Direktur utama'), say(['人力', '部门'], 'The HR department', 'Bagian SDM'), say(['新', '员工'], 'The new staff', 'Karyawan baru'), say(['秘书'], 'The secretary', 'Sekretaris')], answer: 1 }, part: { index: 1, of: 4 } },
        { kind: K.ReadPassage, passage: NOTICE, question: { prompt: say(['为什么', '请', '大家', '提前', '十', '分钟', '到', '？'], 'Why are people asked to come ten minutes early?', 'Mengapa semua orang diminta datang sepuluh menit lebih awal?'), options: [say(['要', '先', '吃', '早饭'], 'To have breakfast first', 'Untuk sarapan dulu'), say(['要', '先', '考试'], 'To take an exam first', 'Untuk ujian dulu'), say(['要', '不然', '会', '影响', '培训', '的', '安排'], 'Otherwise it disrupts the schedule', 'Kalau tidak akan mengganggu jadwal'), say(['总', '经理', '要', '来', '检查'], 'The manager will check', 'Direktur akan memeriksa')], answer: 2 }, part: { index: 2, of: 4 } },
        { kind: K.ReadPassage, passage: NOTICE, question: { prompt: say(['哪些', '员工', '可以', '领', '到', '证书', '？'], 'Which employees can collect a certificate?', 'Karyawan mana yang bisa menerima sertifikat?'), options: [say(['考试', '合格', '的'], 'Those who pass the exam', 'Yang lulus ujian'), say(['学历', '最', '高', '的'], 'Those with the highest degree', 'Yang pendidikannya paling tinggi'), say(['工作', '最', '久', '的'], 'Those who have worked longest', 'Yang paling lama bekerja'), say(['每', '天', '最', '早', '到', '的'], 'Those who arrive first every day', 'Yang setiap hari datang paling awal')], answer: 0 }, part: { index: 3, of: 4 } },
        { kind: K.ReadPassage, passage: NOTICE, question: { prompt: say(['根据', '通知', '，', '下面', '哪个', '是', '对', '的', '？'], 'According to the notice, which is true?', 'Menurut pengumuman, mana yang benar?'), options: [say(['培训', '一共', '十', '天'], 'The training lasts ten days', 'Pelatihan berlangsung sepuluh hari'), say(['新人', '都', '不', '能', '调', '到', '别的', '部门'], 'No newcomer can be transferred', 'Orang baru tidak bisa dipindahkan'), say(['今年', '公司', '没有', '聘请', '新人'], 'The company hired no one this year', 'Tahun ini perusahaan tidak merekrut'), say(['表现', '突出', '的', '新人', '以后', '有', '机会', '担任', '更', '重要', '的', '工作'], 'Newcomers who stand out may get more important work', 'Orang baru yang menonjol bisa mendapat pekerjaan lebih penting')], answer: 3 }, part: { index: 4, of: 4 } },
        { kind: K.Cloze, lines: [say(['今年', '公司', '聘请', '了', '十', '二', '位', '新', '同事', '，', '他们', '都', '具备', '良好', '的', '学历', '。'], 'This year the company hired twelve new colleagues, all with a good education.', 'Tahun ini perusahaan merekrut dua belas rekan baru, semuanya berpendidikan baik.'), say(['培训', '结束', '以后', '，', '考试', '合格', '的', '员工', '可以', '领', '到', '证书', '。'], 'After the training, employees who pass the exam can collect a certificate.', 'Setelah pelatihan, karyawan yang lulus ujian bisa menerima sertifikat.')], gaps: [{ line: 0, index: 2, options: ['聘请', '辞职', '担任', '提升'] }, { line: 0, index: 12, options: ['具备', '从事', '凭', '调'] }, { line: 1, index: 0, options: ['培训', '行业', '职场', '变动'] }, { line: 1, index: 11, options: ['证书', '简历', '资格', '人才'] }] },
      ],
    },
    {
      id: 'hsk5-u17-l6',
      title: { en: 'Listening: training two newcomers', id: 'Mendengar: mendampingi dua orang baru' },
      teaches: [],
      exercises: [
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['丽娜', '的', '部门', '来', '了', '几', '个', '新人', '？'], 'How many newcomers have joined Rina’s department?', 'Berapa orang baru di bagian Rina?'), options: [say(['一', '个'], 'One', 'Satu'), say(['两', '个'], 'Two', 'Dua'), say(['五', '个'], 'Five', 'Lima'), say(['十', '二', '个'], 'Twelve', 'Dua belas')], answer: 1 }, part: { index: 1, of: 3 } },
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['经理', '让', '丽娜', '做', '什么', '？'], 'What has the manager asked Rina to do?', 'Apa yang diminta manajer kepada Rina?'), options: [say(['带', '新人', '熟悉', '工作'], 'Help the newcomers learn the job', 'Mendampingi orang baru mengenal pekerjaan'), say(['去', '北京', '出差'], 'Go on a trip to Beijing', 'Dinas ke Beijing'), say(['写', '一', '个', '通知'], 'Write a notice', 'Menulis pengumuman'), say(['参加', '考试'], 'Take an exam', 'Ikut ujian')], answer: 0 }, part: { index: 2, of: 3 } },
        { kind: K.ListenPassage, passage: CALL, question: { prompt: say(['李明', '为什么', '说', '要', '好好', '教', '他们', '？'], 'Why does Li Ming say to teach them well?', 'Mengapa Li Ming bilang harus mengajari mereka baik-baik?'), options: [say(['他们', '是', '丽娜', '的', '朋友'], 'They’re Rina’s friends', 'Mereka teman Rina'), say(['经理', '会', '检查'], 'The manager will check', 'Manajer akan memeriksa'), say(['不然', '以后', '丽娜', '的', '工作', '会', '更', '多'], 'Otherwise Rina will have more work later', 'Kalau tidak, pekerjaan Rina nanti makin banyak'), say(['他们', '要', '辞职'], 'They want to resign', 'Mereka mau mengundurkan diri')], answer: 2 }, part: { index: 3, of: 3 } },
        { kind: K.Order, items: [say(['丽娜', '的', '部门', '来', '了', '两', '个', '新人', '。'], 'Two newcomers joined Rina’s department.', 'Dua orang baru masuk bagian Rina.'), say(['经理', '让', '丽娜', '带', '他们', '熟悉', '工作', '。'], 'The manager asked Rina to help them learn the job.', 'Manajer meminta Rina mendampingi mereka.'), say(['丽娜', '有点儿', '紧张', '，', '尽量', '把', '每', '件', '事', '都', '讲', '清楚', '。'], 'Rina was a bit nervous and tried to explain everything clearly.', 'Rina agak gugup dan sebisa mungkin menjelaskan semuanya.'), say(['新人', '下', '个', '星期', '一', '开始', '参加', '培训', '。'], 'The newcomers start training next Monday.', 'Orang baru mulai pelatihan Senin depan.'), say(['培训', '结束', '以后', '，', '他们', '还', '要', '考试', '。'], 'After the training they also have an exam.', 'Setelah pelatihan mereka masih harus ujian.')], hint: { en: 'Put the events in order.', id: 'Urutkan kejadiannya.' } },
        { kind: K.Speak, sentence: say(['好好', '教', '他们', '吧', '，', '不然', '以后', '你', '的', '工作', '会', '更', '多', '。'], 'Teach them well, otherwise you’ll have more work later.', 'Ajari mereka baik-baik, kalau tidak nanti pekerjaanmu makin banyak.') },
      ],
    },
    {
      id: 'hsk5-u17-l7',
      title: { en: 'Writing: a capable colleague', id: 'Menulis: rekan yang cakap' },
      teaches: [],
      exercises: [
        { kind: K.Insert, lines: [say(['我们', '部门', '去年', '来', '了', '一', '位', '新人', '。'], 'A newcomer joined our department last year.', 'Tahun lalu seorang orang baru masuk bagian kami.'), say(['她', '以前', '从事', '翻译', '工作', '，', '中文', '非常', '好', '。'], 'She used to work as a translator and is good at Chinese.', 'Dulu dia bekerja sebagai penerjemah, bahasa Mandarinnya sangat bagus.'), say(['刚', '开始', '，', '她', '对', '我们', '的', '工作', '还', '不', '熟练', '。'], 'At first she wasn’t practised at our work.', 'Awalnya dia belum mahir dengan pekerjaan kami.'), say(['可是', '她', '每', '天', '都', '尽量', '早', '来', '晚', '走', '，', '向', '老', '员工', '学习', '。'], 'But every day she tried to come early and leave late, learning from senior staff.', 'Tetapi setiap hari dia sebisa mungkin datang awal dan pulang larut, belajar dari karyawan lama.'), say(['半', '年', '以后', '，', '她', '的', '表现', '已经', '非常', '突出', '了', '。'], 'Six months later her performance already stood out.', 'Setengah tahun kemudian kinerjanya sudah sangat menonjol.'), say(['今年', '，', '公司', '提升', '她', '担任', '经理', '的', '秘书', '。'], 'This year the company promoted her to be the manager’s secretary.', 'Tahun ini perusahaan mempromosikannya menjadi sekretaris manajer.')], removed: [2, 4], extra: [say(['公司', '的', '大', '楼', '一共', '有', '二', '十', '层', '。'], 'The company building has twenty floors.', 'Gedung perusahaan ada dua puluh lantai.')] },
        { kind: K.Retell, passage: STORY, keywords: ['聘请', '熟练', '培训', '技能', '出色'] },
        { kind: K.Compose, word: '尽量', model: say(['我', '每', '天', '尽量', '早', '一点儿', '睡觉', '。'], 'I try to go to bed a bit earlier every day.', 'Setiap hari aku sebisa mungkin tidur lebih awal.'), minChars: 8 },
        { kind: K.Essay, prompt: { en: 'Write about a capable colleague or classmate: what are their strengths and weaknesses, and what can you learn from them? Write at least 100 characters.', id: 'Tulis tentang rekan kerja atau teman sekelas yang cakap: apa kelebihan dan kekurangannya, dan apa yang bisa kamu pelajari darinya? Tulis minimal 100 karakter.' }, minChars: 100, targets: ['能干', '长处', '尽量'], checklist: [{ en: 'I said who the person is and what they do.', id: 'Aku menyebutkan siapa orangnya dan apa pekerjaannya.' }, { en: 'I described their strengths with an example.', id: 'Aku menggambarkan kelebihannya dengan contoh.' }, { en: 'I mentioned a weakness too.', id: 'Aku juga menyebutkan satu kekurangan.' }, { en: 'I used 尽量, 亲自 or 不然.', id: 'Aku memakai 尽量, 亲自 atau 不然.' }], model: [say(['我们', '部门', '有', '一', '位', '同事', '，', '大家', '都', '说', '她', '非常', '能干', '。'], 'There’s a colleague in our department whom everyone calls very capable.', 'Di bagian kami ada seorang rekan yang menurut semua orang sangat cakap.'), say(['她', '的', '长处', '是', '做', '事', '又', '快', '又', '灵活', '，', '遇到', '问题', '总', '能', '想', '出', '好', '办法', '。'], 'Her strength is working fast and flexibly; she always finds a good solution.', 'Kelebihannya adalah bekerja cepat dan luwes, selalu menemukan cara yang bagus saat ada masalah.'), say(['有', '一', '次', '，', '顾客', '要', '的', '东西', '第', '二', '天', '就', '要', '送', '到', '。'], 'Once a customer needed goods delivered the next day.', 'Suatu kali pelanggan membutuhkan barang dikirim keesokan harinya.'), say(['她', '亲自', '给', '工厂', '打电话', '，', '最后', '按时', '完成', '了', '。'], 'She called the factory herself and in the end it was done on time.', 'Dia sendiri menelepon pabrik, dan akhirnya selesai tepat waktu.'), say(['她', '的', '短处', '是', '有时', '太', '着急', '，', '说话', '太', '快', '。'], 'Her weak point is that she’s sometimes too impatient and talks too fast.', 'Kekurangannya adalah kadang terlalu terburu-buru dan bicara terlalu cepat.'), say(['我', '想', '向', '她', '学习', '，', '以后', '遇到', '困难', '尽量', '自己', '想', '办法', '。'], 'I want to learn from her and try to solve problems myself in future.', 'Aku ingin belajar darinya dan sebisa mungkin mencari jalan keluar sendiri saat ada kesulitan.'), say(['不然', '，', '我', '永远', '都', '是', '一', '个', '新人', '。'], 'Otherwise I’ll always be a newcomer.', 'Kalau tidak, aku selamanya akan jadi orang baru.')] },
      ],
    },
    {
      id: 'hsk5-u17-l8',
      title: { en: 'Review: hiring and training', id: 'Ulasan: rekrutmen dan pelatihan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '具备', options: ['具备', '辞职', '凭'] },
        { kind: K.Listen, word: '培训', options: ['培训', '皮鞋', '比较'] },
        { kind: K.Collocate, pairs: [['聘请', '人才'], ['参加', '培训'], ['担任', '经理'], ['提升', '技能']] },
        { kind: K.Contrast, words: ['辞职', '离职'], note: { en: '辞职 is to resign: you decide to give up your job yourself. 离职 is more general and formal: leaving a job for any reason, including retirement or being transferred.', id: '辞职 berarti mengundurkan diri atas keputusan sendiri. 离职 lebih umum dan formal: meninggalkan pekerjaan karena alasan apa pun, termasuk pensiun atau dipindahkan.' }, sentence: say(['员工', '离职', '以前', '，', '要', '把', '工作', '交', '给', '别人', '。'], 'Before leaving, an employee must hand the work to someone else.', 'Sebelum keluar, karyawan harus menyerahkan pekerjaan kepada orang lain.') },
        { kind: K.Compose, word: '出色', model: say(['她', '的', '中文', '说', '得', '非常', '出色', '。'], 'She speaks outstanding Chinese.', 'Bahasa Mandarinnya sangat cemerlang.'), minChars: 8 },
        { kind: K.Build, sentence: say(['这', '位', '新人', '的', '技能', '很', '熟练', '。'], 'This newcomer’s skills are well practised.', 'Keterampilan orang baru ini sangat mahir.'), distractors: ['短处', '行业'] },
        { kind: K.Respond, speaker: Character.Wang, prompt: say(['新', '员工', '培训', '要', '多', '长', '时间', '？'], 'How long is the new staff training?', 'Berapa lama pelatihan karyawan baru?'), options: [say(['一共', '五', '天', '，', '下', '周', '一', '开始', '。'], 'Five days, starting next Monday.', 'Total lima hari, mulai Senin depan.'), say(['他', '已经', '辞职', '了', '。'], 'He has already resigned.', 'Dia sudah mengundurkan diri.'), say(['我', '的', '简历', '写', '好', '了', '。'], 'My CV is done.', 'Daftar riwayat hidupku sudah jadi.')], answer: 0 },
        { kind: K.Match, words: ['本领', '长处', '职工', '领导'] },
        { kind: K.Listen, word: '证书', options: ['证书', '正确', '整理'] },
        { kind: K.Match, words: ['新人', '职场', '人力', '出色'] },
      ],
    },
  ],
};
