import { mistake as m, point as p, type PointText } from '../define';

/** HSK4_POINTS is the grammar book's text for 四级 points 245–339. */
export const HSK4_POINTS: readonly PointText[] = [
  p(245, ['Dare to: 敢', 'Berani: 敢'], '敢 / 不敢 + verb', [
    '敢 before a verb means "dare to"; 不敢 is "don\'t dare".',
    '敢 sebelum kata kerja berarti "berani"; 不敢 berarti "tidak berani".',
  ]),
  p(246, ['Each, every kind, any, this', 'Masing-masing, berbagai, apa pun, ini'], '各 + noun · 各种 + noun · 任何 + noun + 都 · 此', [
    '各 means "each", 各种 "all kinds of", 任何 "any" (usually with 都), and 此 is a formal "this".',
    '各 berarti "masing-masing", 各种 "berbagai", 任何 "apa pun" (biasanya dengan 都), dan 此 "ini" yang formal.',
  ]),
  p(247, ['Measure words: 打, 袋, 棵, 台, 幅', 'Kata penggolong: 打, 袋, 棵, 台, 幅'], 'number + 打 / 袋 / 棵 / 台 / 幅 + noun', [
    '打 is a dozen, 袋 a bag, 棵 a tree or plant, 台 a machine and 幅 a picture.',
    '打 berarti selusin, 袋 sekantong, 棵 untuk pohon atau tanaman, 台 untuk mesin dan 幅 untuk lukisan.',
  ]),
  p(248, ['A whole table of: 一桌子, 一脸…', 'Satu meja penuh: 一桌子, 一脸…'], '一 + 桌子 / 屋子 / 脸 / 手 + (的) + noun', [
    'A noun like 桌子 or 脸 after 一 means "a whole … full of": 一桌子饭菜.',
    'Kata benda seperti 桌子 atau 脸 setelah 一 berarti "satu … penuh": 一桌子饭菜.',
  ]),
  p(249, ['A show, a meal, a trip: 场, 顿, 趟', 'Pertunjukan, makan, perjalanan: 场, 顿, 趟'], 'verb + number + 场 / 顿 / 趟', [
    '场 counts events, 顿 meals and 趟 round trips.',
    '场 menghitung acara, 顿 makan dan 趟 perjalanan pulang-pergi.',
  ]),
  p(250, ['Very, even more, slightly, especially', 'Sangat, makin, sedikit, terutama'], '十分 / 更加 / 稍微 / 尤其 / 多么 + adjective', [
    '十分 is "very", 更加 "even more", 稍(微) "slightly", 尤其 "especially" and 多么 "how (very)!".',
    '十分 berarti "sangat", 更加 "makin", 稍(微) "sedikit", 尤其 "terutama" dan 多么 "betapa".',
  ]),
  p(251, ['In total, all, only, at least', 'Seluruhnya, semua, hanya, setidaknya'], '共 / 全 / 光 / 仅 / 至少 + …', [
    '共 means "in total", 全 "all", 光 and 仅 "only", and 至少 "at least".',
    '共 berarti "seluruhnya", 全 "semua", 光 dan 仅 "hanya", dan 至少 "setidaknya".',
  ]),
  p(252, ['On time, never, quickly, suddenly', 'Tepat waktu, tidak pernah, segera, tiba-tiba'], '按时 / 从来 / 赶紧 / 忽然 / 将 / 本来 + …', [
    '按时 is "on time", 从来不/没 "never", 赶紧 "hurry", 忽然 "suddenly", 将 "will" and 本来 "originally".',
    '按时 berarti "tepat waktu", 从来不/没 "tidak pernah", 赶紧 "segera", 忽然 "tiba-tiba", 将 "akan" dan 本来 "semula".',
  ], m('我从来去过北京。', '我从来没去过北京。', '从来 needs a negative after it.', '从来 harus diikuti negatif.')),
  p(253, ['Again, often, now and then', 'Lagi, sering, sesekali'], '重新 / 往往 / 偶尔 / 再次 / 老 + verb', [
    '重新 is "again from the start", 往往 "usually", 偶尔 "now and then", 再次 "once more" and 老 "always".',
    '重新 berarti "mengulang dari awal", 往往 "biasanya", 偶尔 "sesekali", 再次 "sekali lagi" dan 老 "selalu".',
  ]),
  p(254, ['On purpose, each other', 'Sengaja, saling'], '故意 / 互相 / 相互 + verb', [
    '故意 means "on purpose", and 互相 or 相互 mean "each other".',
    '故意 berarti "sengaja", dan 互相 atau 相互 berarti "saling".',
  ]),
  p(255, ['Yet: 却', 'Namun: 却'], 'clause 1，subject + 却 + verb', [
    '却 goes after the subject of the second clause to show a surprising contrast.',
    '却 ditaruh setelah subjek klausa kedua untuk menunjukkan perlawanan yang mengejutkan.',
  ], m('她很累，却她还在工作。', '她很累，却还在工作。', '却 goes after the subject, never before it.', '却 ditaruh setelah subjek, tidak pernah sebelumnya.')),
  p(256, ['Maybe, I\'m afraid', 'Mungkin, khawatir'], '也许 / 恐怕 + guess', [
    '也许 means "maybe", and 恐怕 means "I\'m afraid" for a guess you do not like.',
    '也许 berarti "mungkin", dan 恐怕 berarti "jangan-jangan" untuk dugaan yang tidak menyenangkan.',
  ]),
  p(257, ['Mood words: 竟然, 到底, 千万…', 'Kata suasana: 竟然, 到底, 千万…'], '竟然 / 到底 / 难道 / 千万 / 确实 / 只好 / 差点儿 + …', [
    '竟然 shows surprise, 到底 and 究竟 press a question, 千万 means "be sure to", 只好 "have no choice but" and 差点儿 "almost".',
    '竟然 menunjukkan heran, 到底 dan 究竟 menekan pertanyaan, 千万 berarti "jangan sampai / harus", 只好 "terpaksa" dan 差点儿 "hampir".',
  ]),
  p(258, ['Since, when, along with, until', 'Sejak, ketika, seiring, sampai'], '自 · 当…的时候 · 随着 · 等', [
    '自 means "since / from", 当…时 "when", 随着 "along with", and 等 "once / when".',
    '自 berarti "sejak / dari", 当…时 "ketika", 随着 "seiring", dan 等 "setelah / begitu".',
  ]),
  p(259, ['Who does it, to what: 将, 由, 叫, 让', 'Pelaku dan sasaran: 将, 由, 叫, 让'], '将 + thing + verb · 由 / 叫 / 让 + doer + verb', [
    '将 works like a written 把 and brings in the thing acted on; 由 names who is responsible; 叫 and 让 work like a spoken 被 and bring in the doer.',
    '将 berfungsi seperti 把 dalam tulisan dan menyebut sasaran; 由 menyebut siapa yang bertanggung jawab; 叫 dan 让 berfungsi seperti 被 dalam percakapan dan menyebut pelakunya.',
  ]),
  p(260, ['Because of: 由于', 'Karena: 由于'], '由于 + reason，result', [
    '由于 is a more formal "because of".',
    '由于 adalah "karena" yang lebih formal.',
  ]),
  p(261, ['Regarding, with: 对于, 与', 'Mengenai, dengan: 对于, 与'], '对于 + topic，… · A + 与 + B', [
    '对于 introduces a topic, and 与 is a formal "with" or "and".',
    '对于 mengantar topik, dan 与 adalah "dengan" atau "dan" yang formal.',
  ]),
  p(262, ['As, according to: 作为, 按照', 'Sebagai, menurut: 作为, 按照'], '作为 + role · 按(照) + rule + verb', [
    '作为 means "as (in the role of)", and 按 / 按照 mean "according to".',
    '作为 berarti "sebagai", dan 按 / 按照 berarti "menurut / sesuai".',
  ]),
  p(263, ['And (formal): 并, 而, 与', 'Dan (formal): 并, 而, 与'], 'verb + 并 + verb · adjective + 而 + adjective · noun + 与 + noun', [
    '并 joins verbs, 而 joins adjectives, and 与 joins nouns in formal Chinese.',
    '并 menggabungkan kata kerja, 而 kata sifat, dan 与 kata benda dalam bahasa formal.',
  ]),
  p(264, ['Besides, since, even, but', 'Selain itu, karena, bahkan, tetapi'], '此外 · 而 · 既然 · 甚至 · 不过 · 并且', [
    '此外 "besides", 而 "whereas", 既然 "since", 甚至 "even", 不过 "but" and 并且 "and also" join clauses.',
    '此外 "selain itu", 而 "sedangkan", 既然 "karena sudah", 甚至 "bahkan", 不过 "tetapi" dan 并且 "dan juga" menghubungkan klausa.',
  ]),
  p(265, ['Not only, in addition, if, so', 'Bukan hanya, selain itu, jika, maka'], '不光 · 不仅 · 另外 · 要是 · 因此 · 由于 · 加上', [
    '不光 / 不仅 "not only", 另外 "in addition", 要是 "if", 因此 "so", 加上 "on top of that".',
    '不光 / 不仅 "bukan hanya", 另外 "selain itu", 要是 "jika", 因此 "maka", 加上 "ditambah lagi".',
  ]),
  p(266, ['And so on, those who, of', 'Dan lain-lain, orang yang, dari'], 'A、B + 等 · verb + 者 · …之一 · … + 就是了', [
    '等 ends a list, 者 means "one who", 之 is a written 的, and 就是了 means "that\'s all".',
    '等 menutup daftar, 者 berarti "orang yang", 之 adalah 的 dalam tulisan, dan 就是了 berarti "begitu saja".',
  ]),
  p(267, ['Ah! and Mm', 'Ah! dan Hmm'], '啊，… · 嗯，…', [
    '啊 shows surprise or realising something, and 嗯 means "yes, mm".',
    '啊 menunjukkan heran atau baru sadar, dan 嗯 berarti "ya, hmm".',
  ]),
  p(268, ['A big box of: 一大盒', 'Sekotak besar: 一大盒'], 'number + 大 / 小 + measure + noun', [
    '大 or 小 can go between the number and the measure word: 两大包茶.',
    '大 atau 小 bisa masuk di antara angka dan kata penggolong: 两大包茶.',
  ]),
  p(269, ['一A一B', '一A一B'], '一 + A + 一 + B', [
    '一A一B describes something done carefully piece by piece, or very small amounts: 一字一句.',
    '一A一B menggambarkan sesuatu yang dilakukan teliti sedikit demi sedikit: 一字一句.',
  ]),
  p(270, ['Without any: 无A无B', 'Tanpa: 无A无B'], '无 + A + 无 + B', [
    '无A无B means having neither A nor B: 无日无夜 "day and night without stop".',
    '无A无B berarti tidak ada A maupun B: 无日无夜 "siang malam tanpa henti".',
  ]),
  p(271, ['Full of: 有A有B', 'Penuh dengan: 有A有B'], '有 + A + 有 + B', [
    '有A有B describes something lively and rich: 有说有笑.',
    '有A有B menggambarkan sesuatu yang hidup dan lengkap: 有说有笑.',
  ]),
  p(272, ['In time or too late', 'Sempat atau terlambat'], '来得及 / 来不及 + verb', [
    '来得及 means there is still time, and 来不及 means it is too late.',
    '来得及 berarti masih sempat, dan 来不及 berarti sudah tidak sempat.',
  ]),
  p(273, ['Plenty of: 有的是', 'Banyak sekali: 有的是'], 'thing + 有的是', [
    '有的是 means there is plenty, so no need to worry.',
    '有的是 berarti ada banyak, jadi tidak perlu khawatir.',
  ]),
  p(274, ['Maybe: 说不定', 'Bisa jadi: 说不定'], '说不定 + guess', [
    '说不定 means "perhaps", or "not certain yet" at the end of a sentence.',
    '说不定 berarti "bisa jadi", atau "belum pasti" di akhir kalimat.',
  ]),
  p(275, ['Not very: 不怎么', 'Tidak begitu: 不怎么'], '不怎么 + adjective / verb', [
    '不怎么 softens a negative: 不怎么好 "not very good".',
    '不怎么 melunakkan negatif: 不怎么好 "tidak begitu baik".',
  ]),
  p(276, ['In other words: 就是说', 'Artinya: 就是说'], 'sentence，(这)就是说，…', [
    '就是说 explains what the sentence before really means.',
    '就是说 menjelaskan maksud kalimat sebelumnya.',
  ]),
  p(277, ['Better each time: 一天比一天', 'Makin hari makin: 一天比一天'], '一 + measure + 比 + 一 + measure + adjective', [
    '一天比一天 + adjective says something keeps getting more so.',
    '一天比一天 + kata sifat menyatakan sesuatu terus bertambah.',
  ]),
  p(278, ['In terms of: 在…方面', 'Dalam hal: 在…方面'], '在 + topic + 方面，…', [
    '在…方面 limits what you say to one area.',
    '在…方面 membatasi pembicaraan pada satu bidang.',
  ]),
  p(279, ['Really quite: 够…的', 'Cukup sekali: 够…的'], '(真) + 够 + adjective + 的', [
    '够…的 says something is really very so, often with feeling.',
    '够…的 menyatakan sesuatu benar-benar sangat, sering dengan perasaan.',
  ]),
  p(280, ['Take … for example: 拿…来说', 'Misalnya: 拿…来说'], 'general point，拿 + example + 来说，…', [
    '拿…来说 brings in an example to back up what you said.',
    '拿…来说 membawa contoh untuk mendukung yang sudah dikatakan.',
  ]),
  p(281, ['Never again: 再也不 / 没', 'Tidak pernah lagi: 再也不 / 没'], '再也 + 不 / 没 + verb', [
    '再也不 means "never again from now", and 再也没 "never again since then".',
    '再也不 berarti "tidak akan lagi", dan 再也没 "tidak pernah lagi sejak itu".',
  ]),
  p(282, ['No matter how: 怎么也不', 'Bagaimanapun tidak: 怎么也不'], '怎么 + 都 / 也 + 不 / 没 + verb', [
    '怎么也不/没 says that however hard you try, it does not work.',
    '怎么也不/没 menyatakan bagaimanapun dicoba, tetap tidak berhasil.',
  ]),
  p(283, ['For a purpose: 为了…而…', 'Demi tujuan: 为了…而…'], '为了 + purpose + 而 + action', [
    '为了…而… links a goal to the action taken for it, in a formal style.',
    '为了…而… menghubungkan tujuan dengan tindakannya, dengan gaya formal.',
  ]),
  p(284, ['Every bit counts: verb + 一X是一X', 'Sedikit pun berarti: kata kerja + 一X是一X'], 'verb + 一 + X + 是 + 一 + X', [
    'This pattern means "make the most of each one", or "just get through each one".',
    'Pola ini berarti "manfaatkan setiap satu", atau "jalani satu demi satu saja".',
  ]),
  p(285, ['Nothing to … about', 'Tidak ada yang perlu di…'], '有什么(好) + X + 的 · 没什么(好) + X + 的', [
    'This says there is no reason to feel or do X: 有什么好害怕的？',
    'Ini menyatakan tidak ada alasan untuk merasa atau melakukan X: 有什么好害怕的？',
  ]),
  p(286, ['X is X, Y is Y', 'X ya X, Y ya Y'], 'X 是 X，Y 是 Y', [
    'This keeps two things apart: they are different and should not be mixed.',
    'Ini memisahkan dua hal: keduanya berbeda dan jangan dicampur.',
  ]),
  p(287, ['Like it or not', 'Mau tidak mau'], 'X 也得 X，不 X 也得 X', [
    'This says you must do X whether you want to or not.',
    'Ini menyatakan X harus dilakukan, mau atau tidak.',
  ]),
  p(288, ['Just do it: X就是了', 'Lakukan saja: X就是了'], 'verb phrase + 就是了', [
    '就是了 at the end means "just do this, no problem".',
    '就是了 di akhir berarti "lakukan saja, tidak masalah".',
  ]),
  p(289, ['And you call it X! 还X呢', 'Katanya X! 还X呢'], '还 + noun + 呢，complaint', [
    '还X呢 mocks someone or something for not living up to X.',
    '还X呢 menyindir seseorang atau sesuatu yang tidak sesuai dengan X.',
  ]),
  p(290, ['Go ahead: 你X你的吧', 'Silakan lanjut: 你X你的吧'], '你 + verb + 你的 + 吧', [
    '你X你的吧 tells someone to carry on and not mind you.',
    '你X你的吧 menyuruh orang lanjut saja dan tidak usah memedulikanmu.',
  ]),
  p(291, ['Just do as you\'re told', 'Lakukan saja yang disuruh'], '让 / 叫 + 你 + X，你就 + X', [
    'This urges someone to do what they were asked without arguing.',
    'Ini mendesak orang untuk melakukan yang diminta tanpa membantah.',
  ]),
  p(292, ['Whatever happens, I must', 'Apa pun yang terjadi, harus'], '说什么 / 怎么(着) + 也得 + verb', [
    'This shows strong determination: no matter what, it must be done.',
    'Ini menunjukkan tekad kuat: apa pun yang terjadi, harus dilakukan.',
  ]),
  p(293, ['So be it: X就X吧', 'Biarlah: X就X吧'], 'X + 就 + X + (点儿) + 吧', [
    'This accepts a small drawback: 慢就慢点儿吧 "slow is fine".',
    'Ini menerima kekurangan kecil: 慢就慢点儿吧 "lambat ya tidak apa-apa".',
  ]),
  p(294, ['X, sure, but…: X是X', 'Memang X, tapi…: X是X'], 'verb / adjective + 是 + verb / adjective，可是 …', [
    'Repeating a word around 是 admits it, then a "but" follows.',
    'Mengulang kata di sekitar 是 berarti mengakuinya, lalu diikuti "tetapi".',
  ]),
  p(295, ['Terribly: 死了, 得厉害', 'Sangat sekali: 死了, 得厉害'], 'adjective + 死了 · adjective + 得厉害', [
    '死了 and 得厉害 after an adjective or feeling verb mean "terribly", in speech.',
    '死了 dan 得厉害 setelah kata sifat atau perasaan berarti "luar biasa", dalam percakapan.',
  ]),
  p(296, ['Can / can\'t manage: 得了, 不了', 'Sanggup / tidak: 得了, 不了'], 'verb + 得 / 不 + 了 (liǎo)', [
    'Verb + 得了 / 不了 says whether you can manage or finish it: 吃不了.',
    'Kata kerja + 得了 / 不了 menyatakan sanggup atau tidak menyelesaikannya: 吃不了.',
  ]),
  p(297, ['Surely not…? 难道…吗', 'Masa…? 难道…吗'], '难道 + statement + 吗？', [
    '难道…吗 is a rhetorical question that strongly suggests the opposite.',
    '难道…吗 adalah pertanyaan retoris yang kuat menyatakan kebalikannya.',
  ]),
  p(298, ['Rhetorical questions with 谁, 哪儿', 'Pertanyaan retoris dengan 谁, 哪儿'], '谁不…？ · 哪儿…啊？ · 怎么会…呢？', [
    'A question word can make a rhetorical question: 谁不认识他？ "everybody knows him".',
    'Kata tanya bisa membuat pertanyaan retoris: 谁不认识他？ "semua orang kenal dia".',
  ]),
  p(299, ['把 with a doubled verb', '把 dengan kata kerja ganda'], 'subject + 把 + thing + verb + (一 / 了) + verb', [
    'A doubled verb after 把 makes the action light: 把衣服洗一洗.',
    'Kata kerja ganda setelah 把 membuat tindakan terasa ringan: 把衣服洗一洗.',
  ]),
  p(300, ['把 + verb + 了', '把 + kata kerja + 了'], 'subject + 把 + thing + verb + 了', [
    'Verbs like 忘 or 卖 can end a 把 sentence with just 了: 我把密码忘了.',
    'Kata kerja seperti 忘 atau 卖 bisa menutup kalimat 把 hanya dengan 了: 我把密码忘了.',
  ]),
  p(301, ['把 + how many times or how long', '把 + berapa kali atau berapa lama'], 'subject + 把 + thing + verb + 了 + times / time', [
    'After a 把 verb you can say how many times or how long: 把课文读了两遍.',
    'Setelah kata kerja 把 bisa disebut berapa kali atau berapa lama: 把课文读了两遍.',
  ]),
  p(302, ['把 + how or where + verb', '把 + cara atau arah + kata kerja'], 'subject + 把 + thing + 往… / adverb + verb', [
    'Words for how or where go between the thing and the verb: 别把垃圾往地上扔.',
    'Kata cara atau arah ditaruh di antara benda dan kata kerja: 别把垃圾往地上扔.',
  ], m('别往地上把垃圾扔。', '别把垃圾往地上扔。', '往 + place comes after 把 + thing.', '往 + tempat ditaruh setelah 把 + benda.')),
  p(303, ['Passive with 叫 and 让', 'Pasif dengan 叫 dan 让'], 'thing + 叫 / 让 + person + verb + result', [
    'In speech, 叫 and 让 can work like 被, but the doer must be named.',
    'Dalam percakapan, 叫 dan 让 bisa berfungsi seperti 被, tetapi pelakunya harus disebut.',
  ], m('我的自行车让借走了。', '我的自行车让朋友借走了。', 'After 叫 / 让 the doer cannot be left out.', 'Setelah 叫 / 让 pelakunya tidak boleh dihilangkan.')),
  p(304, ['Praise or blame someone for…', 'Memuji atau menegur seseorang karena…'], 'A + 表扬 / 批评 + B + verb phrase', [
    'After 表扬 or 批评 + person, say what that person did.',
    'Setelah 表扬 atau 批评 + orang, sebutkan apa yang dilakukan orang itu.',
  ]),
  p(305, ['Choose someone as…', 'Memilih seseorang sebagai…'], 'subject + 选 / 收 + person + 做 / 当 / 为 + role', [
    'The person chosen comes after 选 or 收, and the role after 做, 当 or 为.',
    'Orang yang dipilih ditaruh setelah 选 atau 收, dan perannya setelah 做, 当 atau 为.',
  ]),
  p(306, ['Make someone…: 使, 让', 'Membuat seseorang…: 使, 让'], 'thing + 使 / 让 + person + feeling / action', [
    '使 or 让 + person says what an event made them feel or do.',
    '使 atau 让 + orang menyatakan apa yang dirasakan atau dilakukan karena suatu peristiwa.',
  ]),
  p(307, ['A is not as good as B: 不如', 'A tidak sebaik B: 不如'], 'A + 不如 + B (+ adjective)', [
    'A 不如 B says B is better, or more so if an adjective follows.',
    'A 不如 B menyatakan B lebih baik, atau lebih bila diikuti kata sifat.',
  ]),
  p(308, ['Compared with: 跟…相比', 'Dibandingkan dengan: 跟…相比'], '跟 + A + 相比，B + (更) + adjective', [
    '跟…相比 sets up the thing you compare against.',
    '跟…相比 menyiapkan hal yang dijadikan pembanding.',
  ]),
  p(309, ['Two negatives for a strong yes', 'Dua negatif untuk ya yang kuat'], '没有 + 人 + 不 + verb · 不能不 + verb', [
    'Two negatives make a strong positive: 没有学生不喜欢放假 "every student loves holidays".',
    'Dua negatif menjadi positif yang kuat: 没有学生不喜欢放假 "semua siswa suka libur".',
  ]),
  p(310, ['Not A, but B', 'Bukan A, melainkan B'], '不是 + A，而是 + B', [
    '不是…而是… corrects an idea: it is not A, it is really B.',
    '不是…而是… meluruskan gagasan: bukan A, tetapi sebenarnya B.',
  ]),
  p(311, ['Both … and …: 既…又…', 'Baik … maupun …: 既…又…'], '既 + A，又 / 也 + B', [
    '既…又… describes two qualities together, a little more formal than 又…又….',
    '既…又… menggambarkan dua sifat bersamaan, sedikit lebih formal daripada 又…又….',
  ]),
  p(312, ['On the one hand… on the other', 'Di satu sisi… di sisi lain'], '一方面 + A，另一方面 + B', [
    'This gives two sides or two reasons of the same matter.',
    'Ini memberi dua sisi atau dua alasan dari hal yang sama.',
  ]),
  p(313, ['First…, second…', 'Pertama…, kedua…'], '首先 + A，其次 + B', [
    '首先 and 其次 order the points you make.',
    '首先 dan 其次 mengurutkan poin yang disampaikan.',
  ]),
  p(314, ['First…, then…', 'Pertama…, lalu…'], '首先 + step 1，然后 + step 2', [
    '首先…然后… gives the steps of a process in order.',
    '首先…然后… menyebut langkah-langkah suatu proses secara berurutan.',
  ]),
  p(315, ['So then: 于是', 'Maka: 于是'], 'event 1，于是 + event 2', [
    '于是 says the second event followed because of the first.',
    '于是 menyatakan peristiwa kedua terjadi sebagai akibat yang pertama.',
  ]),
  p(316, ['Even: 甚至', 'Bahkan: 甚至'], 'A，甚至 + B', [
    '甚至 adds a point that goes further than the one before.',
    '甚至 menambah poin yang lebih jauh dari sebelumnya.',
  ]),
  p(317, ['Not only… but also: 不仅', 'Bukan hanya… tetapi juga: 不仅'], '不仅 / 不光 + A，还 / 而且 + B', [
    '不仅 and 不光 work like 不但, pairing with 还 or 而且.',
    '不仅 dan 不光 berfungsi seperti 不但, berpasangan dengan 还 atau 而且.',
  ]),
  p(318, ['And also: 并且', 'Dan juga: 并且'], 'A，并且 + B', [
    '并且 adds one more action or fact, in a slightly formal style.',
    '并且 menambah satu tindakan atau fakta lagi, dengan gaya agak formal.',
  ]),
  p(319, ['Even…, let alone…', 'Bahkan…, apalagi…'], '连 + X + 也 / 都 + verb，Y + 更 + …', [
    '连…也/都 picks an extreme case, and 更 shows the other case is even more so.',
    '连…也/都 memilih contoh ekstrem, dan 更 menunjukkan kasus lain lebih lagi.',
  ], m('我连他的名字不知道。', '我连他的名字也不知道。', '连 needs 也 or 都 after the thing.', '连 perlu 也 atau 都 setelah bendanya.')),
  p(320, ['If not A, then B', 'Kalau bukan A, ya B'], '不是 + A，就是 + B', [
    '不是…就是… says it is always one of the two.',
    '不是…就是… menyatakan selalu salah satu dari keduanya.',
  ]),
  p(321, ['Even though: 尽管', 'Meskipun: 尽管'], '尽管 + A，但是 / 可是 + B', [
    '尽管 works like 虽然 and pairs with 但是 or 可是.',
    '尽管 berfungsi seperti 虽然 dan berpasangan dengan 但是 atau 可是.',
  ]),
  p(322, ['However: 然而', 'Namun: 然而'], 'A，然而 + B', [
    '然而 is a formal "however".',
    '然而 adalah "namun" yang formal.',
  ]),
  p(323, ['But: 不过', 'Tapi: 不过'], 'statement，不过 + other side', [
    '不过 is a soft "but" that adds the other side.',
    '不过 adalah "tapi" yang lembut untuk menambah sisi lain.',
  ]),
  p(324, ['X all right, but…', 'Memang X, cuma…'], 'adjective + 是 + adjective，就是 / 不过 + …', [
    'Admit the good point with X是X, then give the drawback with 就是 or 不过.',
    'Akui kelebihannya dengan X是X, lalu sebutkan kekurangannya dengan 就是 atau 不过.',
  ]),
  p(325, ['Otherwise: 否则', 'Kalau tidak: 否则'], 'what to do，否则 + what happens if not', [
    '否则 means "otherwise" and tells what happens if you do not do it.',
    '否则 berarti "kalau tidak" dan menyatakan akibatnya bila tidak dilakukan.',
  ]),
  p(326, ['If…, then…: 要是', 'Kalau…, maka…: 要是'], '要是 + condition，(subject) + 就 + result', [
    '要是 is a spoken "if", paired with 就.',
    '要是 adalah "kalau" dalam percakapan, berpasangan dengan 就.',
  ]),
  p(327, ['If…, then…, otherwise…', 'Kalau…, maka…, kalau tidak…'], '要是 + condition，(就) + plan，否则 + result', [
    'This gives a condition, what to do, and what happens if you do not.',
    'Ini memberi syarat, apa yang harus dilakukan, dan akibatnya bila tidak.',
  ]),
  p(328, ['No matter: 不管', 'Tidak peduli: 不管'], '不管 + question word / A 还是 B，都 / 也 + …', [
    'After 不管 put a question word or "A 还是 B", then 都 or 也.',
    'Setelah 不管 taruh kata tanya atau "A 还是 B", lalu 都 atau 也.',
  ], m('不管天气很冷，他都去跑步。', '不管天气冷不冷，他都去跑步。', '不管 needs an open choice, not a plain statement.', '不管 perlu pilihan terbuka, bukan pernyataan biasa.')),
  p(329, ['No matter: 无论', 'Bagaimanapun: 无论'], '无论 + question word / A 还是 B，都 / 也 + …', [
    '无论 is a more formal 不管 and follows the same pattern.',
    '无论 adalah 不管 yang lebih formal dan polanya sama.',
  ]),
  p(330, ['Since…, then…: 既然', 'Karena sudah…, maka…: 既然'], '既然 + known fact，(subject) + 就 + conclusion', [
    '既然 starts from a fact both people accept and draws a conclusion.',
    '既然 berangkat dari fakta yang sudah diterima dan menarik kesimpulan.',
  ]),
  p(331, ['Therefore: 因此', 'Oleh karena itu: 因此'], '(由于) + reason，因此 + result', [
    '因此 introduces the result in a formal style, often after 由于.',
    '因此 mengantar akibat dengan gaya formal, sering setelah 由于.',
  ], m('因为天气不好，因此我们不去了。', '由于天气不好，因此我们不去了。', '因此 pairs with 由于, not 因为.', '因此 berpasangan dengan 由于, bukan 因为.')),
  p(332, ['So that: 好', 'Supaya: 好'], 'what you do，好 + what it makes possible', [
    '好 at the start of the second clause means "so that".',
    '好 di awal klausa kedua berarti "supaya".',
  ]),
  p(333, ['Even if: 即使…也…', 'Sekalipun: 即使…也…'], '即使 + condition，(subject) + 也 + result', [
    '即使…也… says the result stays the same even in that case.',
    '即使…也… menyatakan hasilnya tetap sama walau dalam keadaan itu.',
  ]),
  p(334, ['Even if: 就是…也…', 'Sekalipun: 就是…也…'], '就是 + A，也 + B', [
    '就是…也… is a spoken 即使…也….',
    '就是…也… adalah bentuk lisan dari 即使…也….',
  ]),
  p(335, ['Short sentences with no linking word', 'Kalimat pendek tanpa kata sambung'], 'A + B', [
    'Two short parts can join with no linking word; the meaning tells the link: 站得高看得远.',
    'Dua bagian pendek bisa digabung tanpa kata sambung; maknanya menunjukkan hubungan: 站得高看得远.',
  ]),
  p(336, ['Even without…, still…', 'Walau tidak…, tetap…'], '不 + A + 也 + 要 / 得 + B', [
    '不A也B says you will do B even if it means not doing A.',
    '不A也B menyatakan B tetap dilakukan walau harus tidak melakukan A.',
  ]),
  p(337, ['About: number + 来', 'Sekitar: angka + 来'], '十 / 二十 / 三百 + 来 + measure', [
    '来 after a round number means "about" or "a little under or over".',
    '来 setelah angka bulat berarti "sekitar".',
  ]),
  p(338, ['About: 大约, 左右, 前后', 'Sekitar: 大约, 左右, 前后'], '大约 + number · number + 左右 · time + 前后', [
    '大约 goes before a number, 左右 after it, and 前后 after a time.',
    '大约 ditaruh sebelum angka, 左右 setelahnya, dan 前后 setelah waktu.',
  ], m('大约三点左右', '三点左右', 'Use either 大约 or 左右, not both.', 'Pakai 大约 atau 左右 saja, jangan keduanya.')),
  p(339, ['Decimals, fractions, per cent', 'Desimal, pecahan, persen'], '三点五 · 三分之一 · 百分之二十 · A + 是 + B + 的 + 两倍', [
    'Fractions and per cent say the whole first: 三分之一 is "one of three parts", 百分之二十 is 20%.',
    'Pecahan dan persen menyebut keseluruhan dulu: 三分之一 berarti "satu dari tiga bagian", 百分之二十 berarti 20%.',
  ], m('二十百分之', '百分之二十', 'Say 百分之 first, then the number.', 'Sebut 百分之 dulu, baru angkanya.')),
];
