import { mistake as m, point as p, type PointText } from '../define';

/** HSK1_POINTS is the grammar book's text for 一级 points 1–70. */
export const HSK1_POINTS: readonly PointText[] = [
  p(1, ['Little 小 and ordinal 第', '小 di depan nama dan 第 untuk urutan'], '小 + name · 第 + number', [
    'Put 小 before a family name to call a younger friend in a friendly way, and put 第 before a number to say "the first, the second…".',
    'Taruh 小 di depan nama keluarga untuk memanggil teman yang lebih muda dengan akrab, dan taruh 第 di depan angka untuk "yang pertama, kedua…".',
  ]),
  p(2, ['More than one person, and sides', 'Lebih dari satu orang, dan sisi'], 'person + 们 · 里 / 外 / 前 / 后 + 边', [
    'Add 们 to a word for people to make it plural, and add 边 to a position word to name a side or area.',
    'Tambahkan 们 pada kata orang untuk bentuk jamak, dan tambahkan 边 pada kata posisi untuk menyebut sisi atau area.',
  ], m('三个学生们', '三个学生', 'Do not use 们 after a number: the number already says "more than one".', 'Jangan pakai 们 setelah angka: angkanya sudah menunjukkan jamak.')),
  p(3, ['On, under, in, out, in front, behind', 'Di atas, bawah, dalam, luar, depan, belakang'], 'noun + 上 / 下 / 里 / 外 / 前 / 后', [
    'Position words come after the thing they describe: 桌子上 is "on the table".',
    'Kata posisi diletakkan setelah bendanya: 桌子上 berarti "di atas meja".',
  ], m('我的书在上桌子。', '我的书在桌子上。', 'The position word goes after the noun, not before it.', 'Kata posisi ditaruh setelah kata benda, bukan sebelumnya.')),
  p(4, ['Can: 会 and 能', 'Bisa: 会 dan 能'], 'subject + 会 / 能 + verb', [
    'Use 会 for a skill you have learned and 能 for being able to do something right now.',
    'Pakai 会 untuk keterampilan yang sudah dipelajari dan 能 untuk sanggup melakukan sesuatu saat ini.',
  ]),
  p(5, ['Want to: 想 and 要', 'Ingin: 想 dan 要'], 'subject + 想 / 要 + verb', [
    'Use 想 for "would like to" and 要 for a firmer "want to" or "am going to".',
    'Pakai 想 untuk "ingin" dan 要 untuk keinginan yang lebih tegas atau "akan".',
  ]),
  p(6, ['May I? 可以', 'Boleh: 可以'], 'subject + 可以 + verb', [
    '可以 asks for or gives permission; say 不可以 for "not allowed".',
    '可以 dipakai untuk meminta atau memberi izin; katakan 不可以 untuk "tidak boleh".',
  ]),
  p(7, ['Verbs that split: 睡觉, 上课…', 'Kata kerja yang bisa dipisah: 睡觉, 上课…'], 'verb part + (了 / 一) + object part', [
    'Words like 睡觉 and 上课 are a verb plus its object, so 了 or other words can go between the two parts.',
    'Kata seperti 睡觉 dan 上课 terdiri dari kata kerja dan objeknya, jadi 了 atau kata lain bisa masuk di tengahnya.',
  ]),
  p(8, ['Question words', 'Kata tanya'], '什么 · 谁 · 哪儿 · 几 · 多少 · 怎么', [
    'Put the question word where the answer would go; the word order stays the same as a statement.',
    'Taruh kata tanya di tempat jawabannya nanti; urutan kata sama dengan kalimat biasa.',
  ], m('哪儿你去？', '你去哪儿？', 'Do not move the question word to the front.', 'Jangan pindahkan kata tanya ke depan.')),
  p(9, ['I, you, he, she, it, we', 'Aku, kamu, dia, kami'], '我 · 你 / 您 · 他 / 她 / 它 + 们', [
    'Add 们 to make a pronoun plural, and use 您 for "you" when you want to be polite.',
    'Tambahkan 们 untuk bentuk jamak, dan pakai 您 untuk "Anda" saat ingin sopan.',
  ]),
  p(10, ['This and that', 'Ini dan itu'], '这 / 那 + (number) + measure + noun', [
    '这 is "this" and 那 is "that"; before a noun they need a measure word, as in 这个人.',
    '这 berarti "ini" dan 那 berarti "itu"; di depan kata benda perlu kata penggolong, seperti 这个人.',
  ], m('这书是我的。', '这本书是我的。', 'Put a measure word between 这/那 and the noun.', 'Taruh kata penggolong di antara 这/那 dan kata benda.')),
  p(11, ['Numbers', 'Angka'], '十 · 百 · 千 · 两 + measure', [
    'Numbers are built like maths (二十 = 2 × 10), and before a measure word "two" is 两, not 二.',
    'Angka disusun seperti hitungan (二十 = 2 × 10), dan di depan kata penggolong "dua" memakai 两, bukan 二.',
  ], m('二个人', '两个人', 'Before a measure word, use 两 for "two".', 'Di depan kata penggolong, pakai 两 untuk "dua".')),
  p(12, ['Measure words: 个, 本, 家…', 'Kata penggolong: 个, 本, 家…'], 'number + measure + noun', [
    'Between a number and a noun you always need a measure word: 一本书, 三个人.',
    'Di antara angka dan kata benda selalu perlu kata penggolong: 一本书, 三个人.',
  ], m('我有三书。', '我有三本书。', 'A number cannot go straight before a noun.', 'Angka tidak bisa langsung di depan kata benda.')),
  p(13, ['A cup of: 杯', 'Secangkir: 杯'], 'number + 杯 + drink', [
    '杯 is a cup used as a measure word, so 一杯茶 is "a cup of tea".',
    '杯 adalah cangkir yang dipakai sebagai kata penggolong, jadi 一杯茶 berarti "secangkir teh".',
  ]),
  p(14, ['Time words: 年, 日, 号, 天, 点, 分, 岁', 'Kata waktu: 年, 日, 号, 天, 点, 分, 岁'], 'number + 年 / 日 / 号 / 天 / 点 / 分 / 岁', [
    'These words count time directly after a number, with no 个: 三天, 八点, 二十岁.',
    'Kata-kata ini langsung menghitung waktu setelah angka, tanpa 个: 三天, 八点, 二十岁.',
  ], m('我学了三个天。', '我学了三天。', '天 and 年 count directly, without 个.', '天 dan 年 langsung dihitung, tanpa 个.')),
  p(15, ['Very, too, a bit', 'Sangat, terlalu, agak'], '很 / 非常 / 太 / 真 / 有点儿 + adjective', [
    'Degree words go before the adjective; 有点儿 usually means "a bit too", for something you do not like.',
    'Kata derajat ditaruh sebelum kata sifat; 有点儿 biasanya berarti "agak terlalu" untuk hal yang kurang disukai.',
  ], m('今天冷有点儿。', '今天有点儿冷。', 'The degree word comes before the adjective.', 'Kata derajat ditaruh sebelum kata sifat.')),
  p(16, ['All: 都', 'Semua: 都'], 'people / things + 都 + verb', [
    '都 goes before the verb and refers back to everyone or everything named before it.',
    '都 ditaruh sebelum kata kerja dan merujuk ke semua orang atau benda yang disebut sebelumnya.',
  ], m('都我们是学生。', '我们都是学生。', '都 comes after the people it covers, right before the verb.', '都 ditaruh setelah orang yang dicakup, tepat sebelum kata kerja.')),
  p(17, ['Doing it now: 在 / 正在', 'Sedang: 在 / 正在'], 'subject + (正)在 + verb', [
    'Put 在 or 正在 before a verb to say the action is going on right now.',
    'Taruh 在 atau 正在 sebelum kata kerja untuk mengatakan tindakan sedang berlangsung.',
  ]),
  p(18, ['Again (next time): 再', 'Lagi (nanti): 再'], 'subject + 再 + verb', [
    '再 before a verb means doing something again, or one more time, in the future.',
    '再 sebelum kata kerja berarti melakukan sesuatu lagi atau sekali lagi di masa depan.',
  ]),
  p(19, ['Also: 也 and 还', 'Juga: 也 dan 还'], 'A + verb，B + 也 + verb · …，还 + verb', [
    '也 says another person or thing is the same, and 还 adds one more action or fact; both go before the verb.',
    '也 menyatakan orang atau hal lain juga sama, dan 还 menambah satu tindakan atau fakta lagi; keduanya sebelum kata kerja.',
  ], m('我是学生，也我弟弟是学生。', '我是学生，我弟弟也是学生。', '也 must go after the subject, before the verb.', '也 harus setelah subjek, sebelum kata kerja.')),
  p(20, ['Saying no: 不, 没, 不要', 'Menyangkal: 不, 没, 不要'], '不 + verb · 没(有) + verb · 不要 + verb', [
    'Use 不 for now, habits and the future, 没 for something that did not happen, and 不要 for "don\'t".',
    'Pakai 不 untuk sekarang, kebiasaan dan nanti, 没 untuk yang tidak terjadi, dan 不要 untuk "jangan".',
  ], m('我昨天不看电视。', '我昨天没看电视。', 'For something that did not happen in the past, use 没.', 'Untuk hal yang tidak terjadi di masa lalu, pakai 没.')),
  p(21, ['Where it happens: 在 + place', 'Di mana: 在 + tempat'], 'subject + 在 + place + verb', [
    'The place with 在 comes before the action, not after it as in English.',
    'Tempat dengan 在 ditaruh sebelum tindakan, tidak di akhir seperti dalam bahasa Inggris.',
  ], m('我学习中文在学校。', '我在学校学习中文。', '在 + place goes before the verb.', '在 + tempat ditaruh sebelum kata kerja.')),
  p(22, ['With someone, to someone: 和, 对', 'Dengan, kepada: 和, 对'], '和 + person + (一起) + verb · 对 + person + 说', [
    'The person you are with or talking to comes before the verb, after 和 or 对.',
    'Orang yang bersamamu atau yang diajak bicara ditaruh sebelum kata kerja, setelah 和 atau 对.',
  ], m('我说谢谢对老师。', '我对老师说谢谢。', '对 + person goes before 说.', '对 + orang ditaruh sebelum 说.')),
  p(23, ['And: 和', 'Dan: 和'], 'A + 和 + B', [
    '和 joins two nouns or people; it does not join two sentences or two actions.',
    '和 menggabungkan dua kata benda atau orang; tidak dipakai untuk menggabungkan dua kalimat atau dua tindakan.',
  ], m('我吃饭和喝茶。', '我吃饭，也喝茶。', '和 joins things, not actions.', '和 menggabungkan benda, bukan tindakan.')),
  p(24, ['Whose: 的', 'Milik: 的'], 'owner + 的 + thing', [
    '的 links an owner or describer to the noun after it: 我的书 is "my book".',
    '的 menghubungkan pemilik atau penjelas dengan kata benda setelahnya: 我的书 berarti "bukuku".',
  ], m('书的我', '我的书', 'The owner comes first, then 的, then the thing.', 'Pemilik di depan, lalu 的, lalu bendanya.')),
  p(25, ['Done: verb + 了', 'Sudah dilakukan: kata kerja + 了'], 'verb + 了 + number + measure + thing', [
    '了 right after a verb says the action was completed, usually with an amount after it.',
    '了 tepat setelah kata kerja menyatakan tindakan sudah selesai, biasanya diikuti jumlah.',
  ], m('我没买了苹果。', '我没买苹果。', 'Do not use 了 with 没: 没 already says it did not happen.', 'Jangan pakai 了 dengan 没: 没 sudah menyatakan tidak terjadi.')),
  p(26, ['End words: 吗, 呢, 吧, 了', 'Partikel akhir: 吗, 呢, 吧, 了'], 'sentence + 吗 / 呢 / 吧 / 了', [
    '吗 makes a yes–no question, 呢 asks "and you?" or shows something is going on, 吧 makes a suggestion, and 了 shows a change.',
    '吗 membuat pertanyaan ya–tidak, 呢 bertanya "kalau kamu?" atau menunjukkan sedang terjadi, 吧 untuk ajakan, dan 了 menunjukkan perubahan.',
  ], m('你去哪儿吗？', '你去哪儿？', 'A question with a question word does not take 吗.', 'Pertanyaan dengan kata tanya tidak memakai 吗.')),
  p(27, ['Hello on the phone: 喂', 'Halo di telepon: 喂'], '喂，+ greeting / question', [
    '喂 opens a phone call or calls for attention, like "hello?".',
    '喂 dipakai membuka telepon atau memanggil perhatian, seperti "halo?".',
  ]),
  p(28, ['Two words side by side', 'Dua kata berdampingan'], 'A + B · A + 和 + B', [
    'Two words of the same kind can stand side by side, with or without 和: 哥哥姐姐, 今天和明天.',
    'Dua kata sejenis bisa berdampingan, dengan atau tanpa 和: 哥哥姐姐, 今天和明天.',
  ]),
  p(29, ['A describer before the word', 'Penjelas di depan kata'], 'describer + (的) + noun · adverb + verb', [
    'In Chinese the describing word always comes first: 好朋友, 我的书包, 很喜欢.',
    'Dalam bahasa Cina, kata penjelas selalu di depan: 好朋友, 我的书包, 很喜欢.',
  ], m('朋友好', '好朋友', 'The describer goes before the noun, the opposite of Indonesian.', 'Penjelas ditaruh sebelum kata benda, kebalikan dari bahasa Indonesia.')),
  p(30, ['Verb + object', 'Kata kerja + objek'], 'verb + object', [
    'The object comes right after the verb: 买东西, 回学校.',
    'Objek langsung setelah kata kerja: 买东西, 回学校.',
  ]),
  p(31, ['Who + what they do', 'Siapa + apa yang dilakukan'], 'subject + verb / adjective', [
    'A subject and what it does or is like can form a phrase on their own: 房间很大.',
    'Subjek dan apa yang dilakukannya atau keadaannya bisa membentuk frasa sendiri: 房间很大.',
  ]),
  p(32, ['Number + measure word', 'Angka + kata penggolong'], 'number + measure', [
    'A number and a measure word make one unit, like 一杯 or 两个, which can then go before a noun.',
    'Angka dan kata penggolong menjadi satu kesatuan, seperti 一杯 atau 两个, lalu bisa ditaruh sebelum kata benda.',
  ]),
  p(33, ['Preposition phrases', 'Frasa kata depan'], '在 / 对 / 和 + noun + verb', [
    'A preposition and its noun, like 在学校 or 对老师, form one block that goes before the verb.',
    'Kata depan dan kata bendanya, seperti 在学校 atau 对老师, menjadi satu blok yang ditaruh sebelum kata kerja.',
  ]),
  p(34, ['Place phrases: 桌子上', 'Frasa tempat: 桌子上'], 'noun + 上 / 下 / 里 / 下边', [
    'A noun plus a position word names a place: 桌子上, 饭店里, 椅子下边.',
    'Kata benda ditambah kata posisi menyebut tempat: 桌子上, 饭店里, 椅子下边.',
  ]),
  p(35, ['Who or what the sentence is about', 'Tentang siapa atau apa kalimatnya'], 'subject + …', [
    'The subject is a noun, a pronoun or a noun phrase, and it comes first: 这本书多少钱？',
    'Subjek adalah kata benda, kata ganti atau frasa benda, dan berada di depan: 这本书多少钱？',
  ]),
  p(36, ['Sentences with no verb: 明天星期三', 'Kalimat tanpa kata kerja: 明天星期三'], 'subject + date / age / price', [
    'Dates, ages and prices can follow the subject directly with no 是: 我今年十二。',
    'Tanggal, umur dan harga bisa langsung setelah subjek tanpa 是: 我今年十二。',
  ]),
  p(37, ['Saying what someone does or is like', 'Menyatakan tindakan atau keadaan'], 'subject + verb · subject + 很 + adjective', [
    'After the subject comes a verb or an adjective; an adjective does not need 是.',
    'Setelah subjek ada kata kerja atau kata sifat; kata sifat tidak perlu 是.',
  ], m('我的房间是大。', '我的房间很大。', 'Adjectives take 很, not 是.', 'Kata sifat memakai 很, bukan 是.')),
  p(38, ['What the action is done to', 'Sasaran tindakan'], 'verb + object', [
    'The object is a noun, pronoun or noun phrase after the verb: 我吃了二十个饺子。',
    'Objek adalah kata benda, kata ganti atau frasa benda setelah kata kerja: 我吃了二十个饺子。',
  ]),
  p(39, ['Describing a noun', 'Menjelaskan kata benda'], 'describer + (的) + noun', [
    'Anything that describes a noun goes before it, often with 的: 便宜的手机.',
    'Semua penjelas kata benda ditaruh di depannya, sering dengan 的: 便宜的手机.',
  ], m('手机便宜的', '便宜的手机', 'The describer and 的 come before the noun.', 'Penjelas dan 的 ditaruh sebelum kata benda.')),
  p(40, ['How it is done: words before the verb', 'Bagaimana dilakukan: kata sebelum kata kerja'], 'adverb / adjective + verb', [
    'Words that say how, how much or when go before the verb: 多吃一点儿, 都去.',
    'Kata yang menyatakan bagaimana, berapa banyak atau kapan ditaruh sebelum kata kerja: 多吃一点儿, 都去.',
  ]),
  p(41, ['Just for a moment: verb + 一下', 'Sebentar: kata kerja + 一下'], 'verb + 一下', [
    '一下 after a verb makes the action short and the request softer: 请等一下.',
    '一下 setelah kata kerja membuat tindakan singkat dan permintaan lebih halus: 请等一下.',
  ]),
  p(42, ['Sentences built on a verb', 'Kalimat dengan kata kerja'], 'subject + verb + object', [
    'The basic sentence is subject, verb, object: 我买了一个面包。',
    'Kalimat dasar adalah subjek, kata kerja, objek: 我买了一个面包。',
  ]),
  p(43, ['Sentences built on an adjective', 'Kalimat dengan kata sifat'], 'subject + 很 / 真 + adjective', [
    'An adjective can be the whole predicate, usually with 很 or another degree word, never with 是.',
    'Kata sifat bisa menjadi predikat, biasanya dengan 很 atau kata derajat lain, tidak pernah dengan 是.',
  ], m('今天天气是热。', '今天天气很热。', 'Do not put 是 before an adjective.', 'Jangan taruh 是 sebelum kata sifat.')),
  p(44, ['Sentences built on a noun', 'Kalimat dengan kata benda'], 'subject + day / time / age', [
    'Days, times and ages can follow the subject with no verb: 今天星期一。',
    'Hari, jam dan umur bisa langsung setelah subjek tanpa kata kerja: 今天星期一。',
  ]),
  p(45, ['Sentences with no subject', 'Kalimat tanpa subjek'], '下雨了 · 谢谢！ · 对不起！', [
    'Weather, greetings and short replies often have no subject at all.',
    'Cuaca, salam dan jawaban pendek sering tidak punya subjek sama sekali.',
  ]),
  p(46, ['Statements', 'Kalimat berita'], 'subject + verb / adjective + 。', [
    'A statement tells a fact in subject–verb–object order and ends with 。.',
    'Kalimat berita menyampaikan fakta dengan urutan subjek–kata kerja–objek dan diakhiri 。.',
  ]),
  p(47, ['Yes–no questions with 吗', 'Pertanyaan ya–tidak dengan 吗'], 'statement + 吗？', [
    'Add 吗 to the end of a statement to make it a yes–no question; nothing else moves.',
    'Tambahkan 吗 di akhir kalimat berita untuk pertanyaan ya–tidak; urutan lain tidak berubah.',
  ]),
  p(48, ['Questions with a question word', 'Pertanyaan dengan kata tanya'], 'subject + verb + 什么 / 哪儿 / 谁？', [
    'Ask about one piece of information by putting a question word in its place.',
    'Tanyakan satu informasi dengan menaruh kata tanya di tempatnya.',
  ]),
  p(49, ['Asking "A not A"', 'Bertanya "A tidak A"'], 'verb / adjective + 不 + verb / adjective？', [
    'Say the verb or adjective twice with 不 between to ask yes or no: 你去不去？ (no 吗).',
    'Ucapkan kata kerja atau sifat dua kali dengan 不 di tengah untuk bertanya ya atau tidak: 你去不去？ (tanpa 吗).',
  ], m('你去不去吗？', '你去不去？', 'An "A not A" question never takes 吗.', 'Pertanyaan "A tidak A" tidak memakai 吗.')),
  p(50, ['Asking and telling people to do things', 'Meminta dan menyuruh'], '请 + verb · verb + 吧 · 不要 + verb', [
    'Use 请 to ask politely, 吧 to suggest, and 不要 to tell someone not to do something.',
    'Pakai 请 untuk meminta dengan sopan, 吧 untuk mengajak, dan 不要 untuk melarang.',
  ]),
  p(51, ['Exclamations', 'Kalimat seru'], '真 + adjective + 啊！ · 太 + adjective + 了！', [
    'Use 真…啊 or 太…了 to show strong feeling: 太贵了！',
    'Pakai 真…啊 atau 太…了 untuk perasaan kuat: 太贵了！',
  ]),
  p(52, ['A is B: 是', 'A adalah B: 是'], 'A + 是 + B', [
    '是 links two nouns to say what or who something is; its negative is 不是.',
    '是 menghubungkan dua kata benda untuk menyatakan apa atau siapa sesuatu; bentuk negatifnya 不是.',
  ], m('我没是老师。', '我不是老师。', '是 is always negated with 不, never 没.', '是 selalu disangkal dengan 不, tidak dengan 没.')),
  p(53, ['To have: 有', 'Punya: 有'], 'subject + 有 / 没有 + thing', [
    '有 means "to have"; its negative is always 没有, never 不有.',
    '有 berarti "punya"; bentuk negatifnya selalu 没有, tidak pernah 不有.',
  ], m('我不有姐姐。', '我没有姐姐。', 'The negative of 有 is 没有.', 'Negatif dari 有 adalah 没有.')),
  p(54, ['What is in a place: place + 是', 'Apa yang ada di suatu tempat: tempat + 是'], 'place + 是 + thing', [
    'Start with the place and use 是 to say exactly what is there: 超市后边是一家饭店。',
    'Mulai dengan tempat dan pakai 是 untuk menyebut apa yang ada di sana: 超市后边是一家饭店。',
  ]),
  p(55, ['There is: place + 有', 'Ada: tempat + 有'], 'place + 有 + number + measure + thing', [
    'Start with the place, then 有 and what is there: 桌子上有一本书。',
    'Mulai dengan tempat, lalu 有 dan apa yang ada: 桌子上有一本书。',
  ], m('有一本书在桌子上。', '桌子上有一本书。', 'To say "there is", the place comes first.', 'Untuk "ada", tempat ditaruh di depan.')),
  p(56, ['Go somewhere to do something', 'Pergi ke suatu tempat untuk melakukan sesuatu'], 'subject + 去 / 来 + place + verb', [
    'The first action takes you there and the second is why you go: 我去商店买东西。',
    'Tindakan pertama membawamu ke sana dan yang kedua adalah tujuannya: 我去商店买东西。',
  ], m('我买东西去商店。', '我去商店买东西。', 'Going comes first, the purpose comes after.', 'Pergi ditaruh dulu, tujuannya setelahnya.')),
  p(57, ['How you get there: 坐 + vehicle + 去', 'Cara pergi: 坐 + kendaraan + 去'], 'subject + 坐 + vehicle + 去 + place', [
    'The way you go comes first, then the going: 我坐飞机去上海。',
    'Cara pergi ditaruh dulu, baru perginya: 我坐飞机去上海。',
  ], m('我去上海坐飞机。', '我坐飞机去上海。', 'Say how you travel before where you go.', 'Sebutkan cara bepergian sebelum tujuannya.')),
  p(58, ['Give someone something', 'Memberi seseorang sesuatu'], 'subject + 给 / 问 + person + thing', [
    'With 给 and 问, the person comes first and the thing second: 老师给我一本书。',
    'Dengan 给 dan 问, orangnya di depan dan bendanya di belakang: 老师给我一本书。',
  ], m('老师给一本书我。', '老师给我一本书。', 'Put the person before the thing.', 'Taruh orangnya sebelum bendanya.')),
  p(59, ['Two clauses, no joining word', 'Dua klausa tanpa kata sambung'], 'clause，clause', [
    'Two short clauses can sit side by side with only a comma; the meaning shows how they connect.',
    'Dua klausa pendek bisa berdampingan hanya dengan koma; maknanya menunjukkan hubungannya.',
  ]),
  p(60, ['…, and B too: 也', '…, B juga: 也'], 'A + verb …，B + 也 + verb …', [
    'The second clause repeats the idea for someone or something else, with 也 before its verb.',
    'Klausa kedua mengulang gagasan untuk orang atau hal lain, dengan 也 sebelum kata kerjanya.',
  ]),
  p(61, ['…, and also: 还', '…, dan juga: 还'], '…，还 + verb / adjective …', [
    '还 adds a second action or quality to the same person or thing: 这个房间很大，还很漂亮。',
    '还 menambah tindakan atau sifat kedua pada orang atau benda yang sama: 这个房间很大，还很漂亮。',
  ]),
  p(62, ['Finished actions with 了', 'Tindakan selesai dengan 了'], 'verb + 了 + amount + thing', [
    '了 after the verb marks a completed action; it does not simply mean "past".',
    '了 setelah kata kerja menandai tindakan yang selesai; bukan sekadar penanda "lampau".',
  ]),
  p(63, ['Something has changed: 了 at the end', 'Ada perubahan: 了 di akhir'], 'sentence + 了', [
    '了 at the end of a sentence says a new situation has started: 八点了 "it\'s eight now".',
    '了 di akhir kalimat menyatakan keadaan baru sudah mulai: 八点了 "sudah jam delapan".',
  ]),
  p(64, ['In progress: 在 / 正在', 'Sedang berlangsung: 在 / 正在'], 'subject + 在 / 正在 + verb', [
    '在 or 正在 before the verb shows the action is happening at that moment.',
    '在 atau 正在 sebelum kata kerja menunjukkan tindakan sedang terjadi saat itu.',
  ]),
  p(65, ['In progress with 呢', 'Sedang berlangsung dengan 呢'], 'subject + 在 / 正在 + verb + 呢', [
    'Adding 呢 at the end makes "in the middle of doing it" sound more natural in speech.',
    'Menambah 呢 di akhir membuat "sedang melakukan" terdengar lebih alami dalam percakapan.',
  ]),
  p(66, ['Busy doing it: … 呢', 'Sedang sibuk: … 呢'], 'subject + verb + 呢', [
    'In speech, 呢 alone after a verb can show someone is busy doing it: 我学习呢。',
    'Dalam percakapan, 呢 saja setelah kata kerja bisa menunjukkan sedang sibuk: 我学习呢。',
  ]),
  p(67, ['Saying prices', 'Menyebut harga'], 'thing + number + 块（钱） · number + 块 + 一 + measure', [
    'Say the price straight after the thing with 块, and 钱 can be left out: 包子三块一个。',
    'Sebut harga langsung setelah barangnya dengan 块, dan 钱 boleh dihilangkan: 包子三块一个。',
  ]),
  p(68, ['First, second: 第', 'Pertama, kedua: 第'], '第 + number + measure + noun', [
    '第 before a number turns it into an order: 第一课, 第二本.',
    '第 sebelum angka mengubahnya menjadi urutan: 第一课, 第二本.',
  ]),
  p(69, ['Dates and days of the week', 'Tanggal dan nama hari'], 'year + 年 + month + 月 + day + 日 / 号 · 星期 + number', [
    'Dates go from big to small: year, month, day; days of the week are 星期 + a number, except Sunday 星期天.',
    'Tanggal disusun dari besar ke kecil: tahun, bulan, hari; nama hari adalah 星期 + angka, kecuali Minggu 星期天.',
  ], m('十五号九月', '九月十五号', 'The month comes before the day.', 'Bulan ditaruh sebelum tanggal.')),
  p(70, ['Telling the time', 'Menyebut jam'], 'number + 点 + number + (分) · 点 + 半', [
    'Hours take 点 and minutes take 分; 半 is "half past": 九点半.',
    'Jam memakai 点 dan menit memakai 分; 半 berarti "setengah lewat": 九点半.',
  ]),
];
