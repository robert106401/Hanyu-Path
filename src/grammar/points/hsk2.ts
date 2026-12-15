import { mistake as m, point as p, type PointText } from '../define';

/** HSK2_POINTS is the grammar book's text for 二级 points 71–148. */
export const HSK2_POINTS: readonly PointText[] = [
  p(71, ['Front, back, inside: —面', 'Depan, belakang, dalam: —面'], '前 / 后 / 里 / 外 / 上 / 下 + 面', [
    '面 works like 边 after a position word: 前面 and 前边 both mean "in front".',
    '面 berfungsi seperti 边 setelah kata posisi: 前面 dan 前边 sama-sama berarti "di depan".',
  ]),
  p(72, ['Left and right', 'Kiri dan kanan'], '左边 / 右边 · 往左 / 往右', [
    '左 is left and 右 is right; add 边 for "on the left side" and use 往 for "turn to".',
    '左 berarti kiri dan 右 kanan; tambahkan 边 untuk "di sebelah kiri" dan pakai 往 untuk "belok ke".',
  ]),
  p(73, ['Doubled verbs: 看看, 说一说', 'Kata kerja ganda: 看看, 说一说'], 'verb + verb · verb + 一 + verb · verb + 了 + verb', [
    'Saying a verb twice makes it short and casual, like "have a quick look": 看看, 尝了尝.',
    'Mengulang kata kerja membuatnya singkat dan santai, seperti "lihat-lihat sebentar": 看看, 尝了尝.',
  ], m('我看看了那本书。', '我看了看那本书。', 'In the past, 了 goes between the two verbs.', 'Untuk lampau, 了 ditaruh di antara kedua kata kerja.')),
  p(74, ['Maybe: 可能', 'Mungkin: 可能'], 'subject + 可能 + verb', [
    '可能 before a verb says something is possible or likely.',
    '可能 sebelum kata kerja menyatakan sesuatu mungkin terjadi.',
  ]),
  p(75, ['More split verbs: 帮忙, 游泳, 跳舞, 跑步', 'Kata kerja terpisah lagi: 帮忙, 游泳, 跳舞, 跑步'], '帮 + person + 的 + 忙 · 游游泳', [
    '帮忙, 游泳, 跳舞 and 跑步 are verb + object, so the person goes in the middle and doubling repeats only the first part.',
    '帮忙, 游泳, 跳舞 dan 跑步 terdiri dari kata kerja + objek, jadi orangnya masuk di tengah dan pengulangan hanya bagian pertama.',
  ], m('你能帮忙我吗？', '你能帮我一个忙吗？', '帮忙 cannot take a person after it; use 帮 + person.', '帮忙 tidak bisa diikuti orang; pakai 帮 + orang.')),
  p(76, ['Why: 为什么', 'Mengapa: 为什么'], 'subject + 为什么 + verb？', [
    '为什么 usually goes after the subject and before the verb.',
    '为什么 biasanya ditaruh setelah subjek dan sebelum kata kerja.',
  ]),
  p(77, ['By yourself: 自己', 'Sendiri: 自己'], 'subject + 自己 + verb', [
    '自己 means "oneself": before a verb it says nobody else does it for you.',
    '自己 berarti "diri sendiri": sebelum kata kerja menyatakan tidak ada orang lain yang membantu.',
  ]),
  p(78, ['So, like this, every', 'Begitu, seperti ini, setiap'], '这么 / 那么 + adjective · 这样 / 那样 · 每 + measure + noun', [
    '这么 and 那么 mean "so", 这样 and 那样 mean "like this / like that", and 每 means "every" and usually comes with 都.',
    '这么 dan 那么 berarti "begitu", 这样 dan 那样 "seperti ini / itu", dan 每 berarti "setiap" dan biasanya dengan 都.',
  ], m('每天我去学校。', '我每天都去学校。', 'Sentences with 每 usually need 都 before the verb.', 'Kalimat dengan 每 biasanya perlu 都 sebelum kata kerja.')),
  p(79, ['Doubled adjectives: 高高的', 'Kata sifat ganda: 高高的'], 'AA + 的 · AABB + 地', [
    'Doubling an adjective makes a lively description; doubled adjectives do not take 很.',
    'Mengulang kata sifat membuat gambaran lebih hidup; kata sifat ganda tidak memakai 很.',
  ], m('很高高的个子', '高高的个子', 'A doubled adjective already sounds strong, so drop 很.', 'Kata sifat ganda sudah kuat, jadi hilangkan 很.')),
  p(80, ['Ten thousand, many, more than', 'Sepuluh ribu, banyak, lebih dari'], 'number + 万 · 好多 + noun · number + 多', [
    '万 is ten thousand, 好多 means "a lot of", and 多 after a round number means "more than".',
    '万 berarti sepuluh ribu, 好多 berarti "banyak", dan 多 setelah angka bulat berarti "lebih dari".',
  ], m('十千', '一万', 'Chinese counts in 万 (10,000), not "ten thousand".', 'Bahasa Cina menghitung dengan 万 (10.000), bukan "sepuluh ribu".')),
  p(81, ['Measure words: 条, 位, 间, 名', 'Kata penggolong: 条, 位, 间, 名'], 'number + 条 / 位 / 间 / 名 + noun', [
    '条 is for long things, 位 for people politely, 间 for rooms and 名 for people in a group or job.',
    '条 untuk benda panjang, 位 untuk orang secara sopan, 间 untuk ruangan dan 名 untuk orang dalam kelompok atau pekerjaan.',
  ]),
  p(82, ['A bag of: 包', 'Sebungkus: 包'], 'number + 包 + thing', [
    '包 is a bag used as a measure word: 一包书 is "a bag of books".',
    '包 adalah tas atau bungkus yang dipakai sebagai kata penggolong: 一包书 berarti "satu tas buku".',
  ]),
  p(83, ['How many times: 次', 'Berapa kali: 次'], 'verb + number + 次', [
    '次 counts how many times an action happens, and it goes after the verb.',
    '次 menghitung berapa kali suatu tindakan terjadi, dan ditaruh setelah kata kerja.',
  ], m('我两次去过北京。', '我去过两次北京。', 'The number of times goes after the verb.', 'Jumlah kali ditaruh setelah kata kerja.')),
  p(84, ['So, very, the most: 多, 好, 最', 'Betapa, sangat, paling: 多, 好, 最'], '多 / 好 + adjective + 啊 · 最 + adjective', [
    '多 and 好 before an adjective make an exclamation, and 最 means "the most".',
    '多 dan 好 sebelum kata sifat membuat seruan, dan 最 berarti "paling".',
  ]),
  p(85, ['Together: 一起', 'Bersama: 一起'], 'subject + (和 + person) + 一起 + verb', [
    '一起 goes before the verb, after the people who do it together.',
    '一起 ditaruh sebelum kata kerja, setelah orang-orang yang melakukannya bersama.',
  ], m('我们吃饭一起吧。', '我们一起吃饭吧。', '一起 goes before the verb, not at the end.', '一起 ditaruh sebelum kata kerja, bukan di akhir.')),
  p(86, ['Still, already, sometimes, soon', 'Masih, sudah, kadang, segera'], '还 / 已经 / 有时候 / 快(要) + verb', [
    '还 is "still", 已经 is "already", 有时候 is "sometimes" and 快要 is "about to"; all go before the verb.',
    '还 berarti "masih", 已经 "sudah", 有时候 "kadang-kadang" dan 快要 "hampir"; semuanya sebelum kata kerja.',
  ]),
  p(87, ['Often: 常 and 经常', 'Sering: 常 dan 经常'], 'subject + (不)常 / 经常 + verb', [
    '常 and 经常 mean "often"; for "not often" say 不常 or 不经常.',
    '常 dan 经常 berarti "sering"; untuk "jarang" katakan 不常 atau 不经常.',
  ]),
  p(88, ['Don\'t: 别', 'Jangan: 别'], '别 + verb', [
    '别 tells someone not to do something; it is a shorter, more casual 不要.',
    '别 melarang seseorang melakukan sesuatu; ini bentuk 不要 yang lebih pendek dan santai.',
  ]),
  p(89, ['Then: 再 and 就', 'Lalu: 再 dan 就'], 'A + 再 + B · … 就 + verb', [
    '先 A 再 B says B happens after A, and 就 shows something follows soon or naturally.',
    '先 A 再 B menyatakan B terjadi setelah A, dan 就 menunjukkan sesuatu menyusul cepat atau wajar.',
  ]),
  p(90, ['Already, just, had better', 'Sudah, persis, sebaiknya'], '都 + time + 了 · 就 + verb · 还是 + verb + 吧', [
    '都…了 means "already" with feeling, 就 stresses "exactly this", and 还是…吧 suggests the better choice.',
    '都…了 berarti "sudah" dengan perasaan, 就 menegaskan "persis ini", dan 还是…吧 menyarankan pilihan yang lebih baik.',
  ]),
  p(91, ['From: 从', 'Dari: 从'], '从 + place / time + (到 + place / time)', [
    '从 marks where or when something starts, often paired with 到 for the end.',
    '从 menandai tempat atau waktu awal, sering berpasangan dengan 到 untuk akhirnya.',
  ]),
  p(92, ['Towards: 往', 'Ke arah: 往'], '往 + direction + verb', [
    '往 + a direction comes before the verb: 往前走 "go straight ahead".',
    '往 + arah ditaruh sebelum kata kerja: 往前走 "jalan lurus".',
  ], m('你走往前。', '你往前走。', '往 + direction goes before the verb.', '往 + arah ditaruh sebelum kata kerja.')),
  p(93, ['Through, by way of: 从', 'Lewat: 从'], '从 + route + verb', [
    '从 can also mark the way you pass through: 从后门进去 "go in by the back door".',
    '从 juga menandai jalan yang dilewati: 从后门进去 "masuk lewat pintu belakang".',
  ]),
  p(94, ['For someone, to someone: 给', 'Untuk, kepada: 给'], 'subject + 给 + person + verb', [
    '给 + person before the verb says who the action is for or goes to: 给妈妈打电话.',
    '给 + orang sebelum kata kerja menyatakan untuk siapa tindakan itu: 给妈妈打电话.',
  ], m('我打电话给妈妈每天。', '我每天给妈妈打电话。', '给 + person goes before the verb, and time before that.', '给 + orang sebelum kata kerja, dan waktu di depannya.')),
  p(95, ['Than: 比', 'Daripada: 比'], 'A + 比 + B + adjective', [
    '比 compares two things, and the adjective comes last with no 很.',
    '比 membandingkan dua hal, dan kata sifat ditaruh di akhir tanpa 很.',
  ], m('今天比昨天很热。', '今天比昨天热。', 'Do not use 很 in a 比 sentence.', 'Jangan pakai 很 dalam kalimat 比.')),
  p(96, ['With: 跟', 'Dengan: 跟'], '跟 + person + verb', [
    '跟 + person before the verb means "with" or "to" that person.',
    '跟 + orang sebelum kata kerja berarti "dengan" atau "kepada" orang itu.',
  ]),
  p(97, ['Because of: 因为 + thing', 'Karena: 因为 + hal'], '因为 + noun，result', [
    '因为 can come before a thing, not only a clause, to give the reason.',
    '因为 bisa diikuti suatu hal, tidak hanya klausa, untuk memberi alasan.',
  ]),
  p(98, ['And (people): 跟', 'Dan (orang): 跟'], 'A + 跟 + B + 都 …', [
    '跟 can join two people like 和: 爸爸跟妈妈都不在家.',
    '跟 bisa menggabungkan dua orang seperti 和: 爸爸跟妈妈都不在家.',
  ]),
  p(99, ['But, so, because, or', 'Tetapi, jadi, karena, atau'], '但是 · 所以 · 因为 · 虽然 · 还是 · 那', [
    'These words join clauses: 但是 "but", 所以 "so", 因为 "because", 虽然 "although", 还是 "or" in questions, 那 "then".',
    'Kata-kata ini menghubungkan klausa: 但是 "tetapi", 所以 "jadi", 因为 "karena", 虽然 "walaupun", 还是 "atau" dalam pertanyaan, 那 "kalau begitu".',
  ]),
  p(100, ['How it is done: 得 and 地', 'Bagaimana dilakukan: 得 dan 地'], 'verb + 得 + adjective · adjective + 地 + verb', [
    '得 after a verb says how well it is done, and 地 after an adjective says how the action is done.',
    '得 setelah kata kerja menyatakan seberapa baik dilakukan, dan 地 setelah kata sifat menyatakan cara melakukan.',
  ], m('他说汉语很好得。', '他汉语说得很好。', 'The verb comes right before 得.', 'Kata kerja harus tepat sebelum 得.')),
  p(101, ['Have you ever: verb + 过', 'Pernah: kata kerja + 过'], 'verb + 过 · 没 + verb + 过', [
    '过 after a verb says you have had this experience at some time; the negative is 没…过.',
    '过 setelah kata kerja menyatakan pernah mengalaminya; bentuk negatifnya 没…过.',
  ], m('我不去过北京。', '我没去过北京。', 'With 过, use 没 for the negative.', 'Dengan 过, pakai 没 untuk menyangkal.')),
  p(102, ['Wearing, open, standing: verb + 着', 'Memakai, terbuka, berdiri: kata kerja + 着'], 'verb + 着', [
    '着 after a verb shows a state that lasts, like a door that stays open: 门开着.',
    '着 setelah kata kerja menunjukkan keadaan yang berlangsung, seperti pintu yang tetap terbuka: 门开着.',
  ]),
  p(103, ['End words: 呢, 吧, 的, 啊', 'Partikel akhir: 呢, 吧, 的, 啊'], 'question + 呢 · … + 吧？ · … + 的 · … + 啊', [
    '呢 softens a question, 吧？ checks a guess, 的 sounds sure, and 啊 adds feeling.',
    '呢 melunakkan pertanyaan, 吧？ memastikan tebakan, 的 terdengar yakin, dan 啊 menambah perasaan.',
  ]),
  p(104, ['Verb + result or direction', 'Kata kerja + hasil atau arah'], 'verb + 懂 / 完 / 来 / 去', [
    'A verb and a short word after it make one phrase that says the result or direction: 听懂, 回去.',
    'Kata kerja dan kata pendek setelahnya membentuk satu frasa yang menyatakan hasil atau arah: 听懂, 回去.',
  ]),
  p(105, ['的 standing in for a noun', '的 menggantikan kata benda'], 'describer + 的', [
    'When the noun is clear, drop it and keep 的: 白色的 "the white one".',
    'Kalau kata bendanya sudah jelas, hilangkan dan pertahankan 的: 白色的 "yang putih".',
  ]),
  p(106, ['Two actions in a row', 'Dua tindakan berurutan'], 'verb + place + verb', [
    'Two verb phrases can follow each other, the first for how or where, the second for what: 坐地铁去学校.',
    'Dua frasa kata kerja bisa berurutan, yang pertama untuk cara atau tempat, yang kedua untuk tujuannya: 坐地铁去学校.',
  ]),
  p(107, ['Ask someone to do something', 'Meminta seseorang melakukan sesuatu'], '请 / 叫 / 让 + person + verb', [
    'The person after 请, 叫 or 让 is also the one who does the next verb: 请他来.',
    'Orang setelah 请, 叫 atau 让 sekaligus pelaku kata kerja berikutnya: 请他来.',
  ]),
  p(108, ['Noun phrases', 'Frasa benda'], 'describer + noun', [
    'A noun phrase works like one noun: 新电脑, 老师的书, 一个男孩.',
    'Frasa benda berfungsi seperti satu kata benda: 新电脑, 老师的书, 一个男孩.',
  ]),
  p(109, ['Verb phrases', 'Frasa kerja'], 'adverb + verb + object / result', [
    'A verb phrase works like one verb: 写汉字, 经常上网, 可以进去.',
    'Frasa kerja berfungsi seperti satu kata kerja: 写汉字, 经常上网, 可以进去.',
  ]),
  p(110, ['Adjective phrases', 'Frasa sifat'], '很 / 非常 + adjective · adjective + 一点儿', [
    'An adjective with a degree word works like one adjective: 很累, 慢一点儿.',
    'Kata sifat dengan kata derajat berfungsi seperti satu kata sifat: 很累, 慢一点儿.',
  ]),
  p(111, ['And so on: 什么的', 'Dan lain-lain: 什么的'], 'A、B + 什么的', [
    'Put 什么的 after a short list to mean "and things like that".',
    'Taruh 什么的 setelah daftar pendek untuk arti "dan sebagainya".',
  ]),
  p(112, ['You\'d better: 还是…吧', 'Sebaiknya: 还是…吧'], '还是 + verb + 吧', [
    '还是…吧 suggests what is the better thing to do after thinking it over.',
    '还是…吧 menyarankan apa yang lebih baik dilakukan setelah dipikirkan.',
  ]),
  p(113, ['About to: (快)要…了', 'Hampir: (快)要…了'], '要 / 快要 / 就要 + verb + 了', [
    '要…了 says something will happen very soon; 就要 can take a time word before it, 快要 cannot.',
    '要…了 menyatakan sesuatu akan segera terjadi; 就要 bisa didahului kata waktu, 快要 tidak.',
  ], m('下星期快要考试了。', '下星期就要考试了。', 'With a time word in front, use 就要, not 快要.', 'Kalau ada kata waktu di depan, pakai 就要, bukan 快要.')),
  p(114, ['It\'s already…: 都…了', 'Sudah…: 都…了'], '都 + time + 了', [
    '都…了 says "it\'s already…" and often pushes someone to act.',
    '都…了 berarti "sudah…" dan sering mendorong seseorang untuk bertindak.',
  ]),
  p(115, ['The thing first', 'Bendanya di depan'], 'thing + (都) + verb + result + 了', [
    'The thing that receives the action can open the sentence with no word for "by": 水果都吃完了.',
    'Benda yang dikenai tindakan bisa di awal kalimat tanpa kata "oleh": 水果都吃完了.',
  ]),
  p(116, ['Describing without a verb', 'Menggambarkan tanpa kata kerja'], 'person + describer + noun', [
    'A noun phrase can describe someone directly: 她大眼睛 "she has big eyes".',
    'Frasa benda bisa langsung menggambarkan seseorang: 她大眼睛 "matanya besar".',
  ]),
  p(117, ['"The one who…": verb phrase + 的', '"Yang…": frasa kerja + 的'], 'verb phrase + 的 + noun', [
    'A whole action can describe a noun when 的 links them: 唱歌的女孩儿 "the girl who is singing".',
    'Seluruh tindakan bisa menjelaskan kata benda bila dihubungkan dengan 的: 唱歌的女孩儿 "gadis yang bernyanyi".',
  ], m('女孩儿唱歌的', '唱歌的女孩儿', 'The describing action and 的 go before the noun.', 'Tindakan penjelas dan 的 ditaruh sebelum kata benda.')),
  p(118, ['Verb + result: 懂, 完, 错', 'Kata kerja + hasil: 懂, 完, 错'], 'verb + 错 / 懂 / 好 / 会 / 完', [
    'A result word right after the verb says how the action ended: 听懂 "understand by listening".',
    'Kata hasil tepat setelah kata kerja menyatakan akhir tindakan: 听懂 "paham setelah mendengar".',
  ], m('我不听懂。', '我没听懂。', 'A verb + result is usually negated with 没.', 'Kata kerja + hasil biasanya disangkal dengan 没.')),
  p(119, ['Come and go after a verb', 'Datang dan pergi setelah kata kerja'], 'verb + 来 / 去', [
    '来 after a verb means towards the speaker, and 去 means away from them.',
    '来 setelah kata kerja berarti menuju pembicara, dan 去 berarti menjauh darinya.',
  ]),
  p(120, ['Up, down, in, out after a verb', 'Naik, turun, masuk, keluar setelah kata kerja'], 'verb + 上 / 下 / 进 / 出 / 过 / 回', [
    'These words after a verb show the direction of the movement: 跑下楼, 走进教室.',
    'Kata-kata ini setelah kata kerja menunjukkan arah gerakan: 跑下楼, 走进教室.',
  ]),
  p(121, ['Two-part directions: 下来, 回去', 'Arah dua bagian: 下来, 回去'], 'verb + 上 / 下 / 进 / 出 / 回 + 来 / 去', [
    'Add 来 or 去 after 上, 下, 进, 出 or 回 to show both the direction and whether it is towards you.',
    'Tambahkan 来 atau 去 setelah 上, 下, 进, 出 atau 回 untuk menunjukkan arah sekaligus mendekat atau menjauh.',
  ], m('他走进来教室。', '他走进教室来。', 'A place goes before 来 / 去.', 'Tempat ditaruh sebelum 来 / 去.')),
  p(122, ['How well: verb + 得', 'Seberapa baik: kata kerja + 得'], 'verb + 得 + 很 + adjective', [
    'Verb + 得 + adjective comments on how well or how something is done.',
    'Kata kerja + 得 + kata sifat menilai seberapa baik atau bagaimana sesuatu dilakukan.',
  ], m('他打篮球得很好。', '他篮球打得很好。', 'If there is an object, say it first, then repeat or move the verb before 得.', 'Kalau ada objek, sebut dulu, lalu ulang atau pindahkan kata kerja sebelum 得.')),
  p(123, ['How long you did it', 'Berapa lama melakukannya'], 'verb + 了 + length of time', [
    'The length of time goes after the verb: 我等了她一个小时.',
    'Lamanya waktu ditaruh setelah kata kerja: 我等了她一个小时.',
  ], m('我两年学了中文。', '我学了两年中文。', 'How long goes after the verb, not before it.', 'Berapa lama ditaruh setelah kata kerja, bukan sebelumnya.')),
  p(124, ['How much more: adjective + amount', 'Seberapa lebih: kata sifat + jumlah'], 'adjective + 一点儿 / 一些 / number', [
    'After an adjective, an amount says how much more: 大两岁, 快一些.',
    'Setelah kata sifat, jumlah menyatakan seberapa lebih: 大两岁, 快一些.',
  ]),
  p(125, ['A topic, then a description', 'Topik, lalu keterangan'], 'person + part + adjective', [
    'Name the person first, then the part you describe: 她个子很高 "she is tall".',
    'Sebutkan orangnya dulu, lalu bagian yang dijelaskan: 她个子很高 "dia tinggi".',
  ]),
  p(126, ['A or B? 还是', 'A atau B? 还是'], '(是) A，还是 B？', [
    'Use 还是 to offer a choice in a question; it never takes 吗.',
    'Pakai 还是 untuk menawarkan pilihan dalam pertanyaan; tidak pernah memakai 吗.',
  ]),
  p(127, ['Don\'t…: 别', 'Jangan…: 别'], '别 + verb (+ 了)', [
    '别 starts a request not to do something; 别…了 asks someone to stop.',
    '别 memulai larangan; 别…了 meminta seseorang berhenti.',
  ]),
  p(128, ['It is…: 是 + describer + 的', 'Itu…: 是 + penjelas + 的'], 'thing + 是 + adjective + 的', [
    '是…的 can describe what something is like: 那件衣服是新的.',
    '是…的 bisa menjelaskan keadaan sesuatu: 那件衣服是新的.',
  ]),
  p(129, ['As much as: 有', 'Sebanyak: 有'], 'A + 有 + number / amount + 吗？', [
    '有 can ask or say whether something reaches an amount: 他有三十岁吗？',
    '有 bisa menanyakan atau menyatakan apakah sesuatu mencapai jumlah tertentu: 他有三十岁吗？',
  ]),
  p(130, ['Place + verb + 着 + who', 'Tempat + kata kerja + 着 + siapa'], 'place + verb + 着 + number + thing', [
    'Start with the place to describe how people or things are there: 门口站着一个人.',
    'Mulai dengan tempat untuk menggambarkan orang atau benda di sana: 门口站着一个人.',
  ]),
  p(131, ['A is more … than B', 'A lebih … daripada B'], 'A + 比 + B + adjective', [
    'A 比 B + adjective says A is more so than B.',
    'A 比 B + kata sifat menyatakan A lebih daripada B.',
  ], m('我比他不高。', '我没有他高。', 'Do not put 不 in a 比 sentence; use 没有.', 'Jangan taruh 不 dalam kalimat 比; pakai 没有.')),
  p(132, ['A is a bit / much more than B', 'A sedikit / jauh lebih daripada B'], 'A + 比 + B + adjective + 一点儿 / 多了 / number', [
    'Put the amount after the adjective: 哥哥比我大两岁.',
    'Taruh jumlahnya setelah kata sifat: 哥哥比我大两岁.',
  ], m('哥哥比我两岁大。', '哥哥比我大两岁。', 'The difference goes after the adjective.', 'Selisihnya ditaruh setelah kata sifat.')),
  p(133, ['A is not as … as B', 'A tidak se… B'], 'A + 没有 + B + (那么) + adjective', [
    'A 没有 B + adjective says A does not reach B.',
    'A 没有 B + kata sifat menyatakan A tidak mencapai B.',
  ]),
  p(134, ['Comparing how well', 'Membandingkan seberapa baik'], 'A + 比 + B + verb + 得 + adjective', [
    'Put 比 B either before the verb or after 得: 她比我说得好 / 她说得比我好.',
    'Taruh 比 B sebelum kata kerja atau setelah 得: 她比我说得好 / 她说得比我好.',
  ]),
  p(135, ['It was then / there that…: 是…的', 'Waktu / di sana…: 是…的'], '是 + time / place / way + verb + 的', [
    'For something already done, 是…的 puts the spotlight on when, where, how or who.',
    'Untuk hal yang sudah terjadi, 是…的 menyorot kapan, di mana, bagaimana atau siapa.',
  ]),
  p(136, ['Ask or tell someone to do something', 'Meminta atau menyuruh orang melakukan sesuatu'], 'subject + 请 / 叫 / 让 + person + verb', [
    'The person after 请, 叫 or 让 does the next action: 妈妈叫我去超市.',
    'Orang setelah 请, 叫 atau 让 melakukan tindakan berikutnya: 妈妈叫我去超市.',
  ]),
  p(137, ['Give to someone: verb + 给', 'Memberi kepada: kata kerja + 给'], 'subject + verb + 给 + person + thing', [
    '送, 卖, 借 and similar verbs take 给 + person, then the thing.',
    '送, 卖, 借 dan kata kerja serupa memakai 给 + orang, lalu bendanya.',
  ]),
  p(138, ['This or that?', 'Ini atau itu?'], '(是) A，还是 B？', [
    'Give two choices joined by 还是 and the listener picks one.',
    'Berikan dua pilihan yang digabung dengan 还是 dan pendengar memilih satu.',
  ]),
  p(139, ['Although…, but…', 'Walaupun…, tetapi…'], '虽然 A，但是 B', [
    '虽然 and 但是 often come as a pair, unlike English where you use only one.',
    '虽然 dan 但是 sering dipakai berpasangan, tidak seperti bahasa Inggris yang hanya satu.',
  ]),
  p(140, ['Because…, so…', 'Karena…, maka…'], '因为 + reason，所以 + result', [
    '因为 and 所以 often come as a pair: the reason first, the result second.',
    '因为 dan 所以 sering berpasangan: alasan dulu, akibat kemudian.',
  ]),
  p(141, ['As soon as: 一…就…', 'Begitu…langsung: 一…就…'], 'subject + 一 + A，就 + B', [
    '一 A 就 B says B happens right after A.',
    '一 A 就 B menyatakan B terjadi segera setelah A.',
  ], m('他就下课一去打球。', '他一下课就去打球。', '一 goes before the first action and 就 before the second.', '一 sebelum tindakan pertama dan 就 sebelum yang kedua.')),
  p(142, ['A state that lasts: 着', 'Keadaan yang berlangsung: 着'], 'verb + 着', [
    'Verb + 着 describes a state left by an action: 门开着 "the door is open".',
    'Kata kerja + 着 menggambarkan keadaan akibat tindakan: 门开着 "pintunya terbuka".',
  ]),
  p(143, ['An action going on: 着', 'Tindakan yang sedang berlangsung: 着'], '正 + verb + 着 + object + 呢', [
    'With 正…呢, verb + 着 shows the action is going on: 他们正吃着饭呢.',
    'Dengan 正…呢, kata kerja + 着 menunjukkan tindakan sedang berlangsung: 他们正吃着饭呢.',
  ]),
  p(144, ['Experience: 过', 'Pengalaman: 过'], 'verb + 过 · 没 + verb + 过', [
    '过 marks something you have experienced at least once.',
    '过 menandai sesuatu yang pernah dialami setidaknya sekali.',
  ]),
  p(145, ['Number + measure as an order', 'Angka + penggolong sebagai urutan'], 'number + 楼 / 路 / 号 / 班', [
    'A number before 楼, 路 or 号 names which one: 三楼 "the third floor", 304路 "bus 304".',
    'Angka sebelum 楼, 路 atau 号 menyebut yang mana: 三楼 "lantai tiga", 304路 "bus 304".',
  ]),
  p(146, ['A few: 几', 'Beberapa: 几'], '几 + measure + noun · 几 + 十 / 百', [
    'In a statement, 几 means "a few" or "several": 几百名学生.',
    'Dalam kalimat berita, 几 berarti "beberapa": 几百名学生.',
  ]),
  p(147, ['Over twenty: number + 多 + measure', 'Dua puluhan lebih: angka + 多 + penggolong'], 'round number + 多 + measure + noun', [
    'After a round number like 二十 or 五千, 多 comes before the measure word: 二十多个.',
    'Setelah angka bulat seperti 二十 atau 五千, 多 ditaruh sebelum kata penggolong: 二十多个.',
  ], m('二十个多学生', '二十多个学生', 'After 十, 百 or 千, 多 goes before the measure word.', 'Setelah 十, 百 atau 千, 多 ditaruh sebelum kata penggolong.')),
  p(148, ['A bit over: number + measure + 多', 'Lebih sedikit: angka + penggolong + 多'], 'number + measure + 多', [
    'After a single-digit number, 多 comes after the measure word: 三年多, 六岁多.',
    'Setelah angka satu digit, 多 ditaruh setelah kata penggolong: 三年多, 六岁多.',
  ]),
];
