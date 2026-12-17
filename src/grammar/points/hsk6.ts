import { mistake as m, point as p, type PointText } from '../define';

/** HSK6_POINTS is the grammar book's text for 六级 points 410–459. */
export const HSK6_POINTS: readonly PointText[] = [
  p(410, ['Word starts: 超—, 多—, 反—, 无—, 亚—, 准—', 'Awalan: 超—, 多—, 反—, 无—, 亚—, 准—'], '超 / 多 / 反 / 无 / 亚 / 准 + word', [
    '超 is "super-", 多 "multi-", 反 "anti-", 无 "without", 亚 "sub- / second" and 准 "nearly / future".',
    '超 berarti "super-", 多 "multi-", 反 "anti-", 无 "tanpa", 亚 "sub- / kedua" dan 准 "calon / hampir".',
  ]),
  p(411, ['Word endings: —化, —式, —型, —性', 'Akhiran: —化, —式, —型, —性'], 'word + 化 / 式 / 型 / 性', [
    '化 means "-ise / become", 式 "style", 型 "type" and 性 "-ness / nature".',
    '化 berarti "menjadi / -isasi", 式 "gaya", 型 "tipe" dan 性 "sifat".',
  ]),
  p(412, ['Other people: 人家', 'Orang lain: 人家'], '人家 = 别人 / that person', [
    '人家 means "other people" or a specific "they", and in speech can even mean "me".',
    '人家 berarti "orang lain" atau "dia" tertentu, dan dalam percakapan bisa berarti "aku".',
  ]),
  p(413, ['Measure words: 串, 滴, 枝, 扇, 卷', 'Kata penggolong: 串, 滴, 枝, 扇, 卷'], 'number + 串 / 滴 / 枝 / 扇 / 卷 + noun', [
    '串 is for strings of things, 滴 drops, 枝 stems, 扇 doors or windows, and 卷 rolls or volumes.',
    '串 untuk untaian, 滴 tetesan, 枝 tangkai, 扇 pintu atau jendela, dan 卷 gulungan atau jilid.',
  ]),
  p(414, ['A round of: 一番', 'Serangkaian: 一番'], '经过 + 一番 + 努力 / 讨论', [
    '一番 counts a whole round of effort, talk or thought.',
    '一番 menghitung serangkaian usaha, pembicaraan atau pemikiran.',
  ]),
  p(415, ['Very, unusually, rather', 'Sangat, luar biasa, agak'], '特 / 异常 / 较为 + adjective', [
    '特 is a spoken "very", 异常 "unusually", and 较为 a formal "rather".',
    '特 berarti "sangat" dalam percakapan, 异常 "luar biasa", dan 较为 "agak" yang formal.',
  ]),
  p(416, ['Only, together, mostly', 'Melulu, bersama, kebanyakan'], '净 / 一同 / 大都 + verb', [
    '净 means "nothing but", 一同 "together", and 大都 "mostly".',
    '净 berarti "melulu", 一同 "bersama", dan 大都 "kebanyakan".',
  ]),
  p(417, ['For a moment, from time to time, still', 'Sesaat, sesekali, tetap'], '一时 / 不时 / 仍旧 / 依旧 / 一向 + verb', [
    '一时 is "for a moment", 不时 "now and then", 仍旧 and 依旧 "still" and 一向 "always (so far)".',
    '一时 berarti "sesaat", 不时 "sesekali", 仍旧 dan 依旧 "tetap" dan 一向 "selama ini selalu".',
  ]),
  p(418, ['Again and again: 一再, 再三', 'Berulang kali: 一再, 再三'], 'subject + 一再 / 再三 + verb', [
    '一再 and 再三 mean "repeatedly".',
    '一再 dan 再三 berarti "berulang kali".',
  ]),
  p(419, ['Can\'t help, hurry, specially, secretly', 'Tak tahan, buru-buru, khusus, diam-diam'], '不禁 / 赶忙 / 特地 / 特意 / 偷偷 + verb', [
    '不禁 "can\'t help", 赶忙 "hurriedly", 特地 / 特意 "specially" and 偷偷 "secretly".',
    '不禁 "tak bisa menahan", 赶忙 "buru-buru", 特地 / 特意 "sengaja khusus" dan 偷偷 "diam-diam".',
  ]),
  p(420, ['Not necessarily: 未必', 'Belum tentu: 未必'], 'subject + 未必 + verb / adjective', [
    '未必 means "not necessarily".',
    '未必 berarti "belum tentu".',
  ]),
  p(421, ['Just, rather, simply, finally', 'Kebetulan, justru, sekalian, akhirnya'], '恰好 / 倒是 / 干脆 / 明明 / 总算 + …', [
    '恰好 "just right", 倒是 "actually (contrary)", 干脆 "simply / might as well", 明明 "clearly" and 总算 "finally".',
    '恰好 "kebetulan", 倒是 "justru", 干脆 "sekalian saja", 明明 "jelas-jelas" dan 总算 "akhirnya".',
  ]),
  p(422, ['At, in (formal): 于', 'Pada, di (formal): 于'], 'verb + 于 + time / place · 于 + time + verb', [
    '于 is a written "at / in / on" for times and places.',
    '于 adalah "pada / di" dalam tulisan untuk waktu dan tempat.',
  ]),
  p(423, ['As for: 至于', 'Adapun: 至于'], 'A…，至于 B，…', [
    '至于 moves to a related topic: "as for…".',
    '至于 beralih ke topik terkait: "adapun…".',
  ]),
  p(424, ['Because of (formal): 因', 'Karena (formal): 因'], '因 + reason，result · 因 + reason + 而 + result', [
    '因 is a short, formal "because of".',
    '因 adalah "karena" yang singkat dan formal.',
  ]),
  p(425, ['Except: 除…外', 'Kecuali: 除…外'], '除 + noun + (以)外，…', [
    '除…外 is a written 除了…以外.',
    '除…外 adalah 除了…以外 dalam tulisan.',
  ]),
  p(426, ['Unexpectedly: 不料', 'Tak disangka: 不料'], '(本来)…，不料 + surprise', [
    '不料 introduces something nobody expected.',
    '不料 mengantar hal yang tidak disangka.',
  ]),
  p(427, ['What someone …s: 所', 'Yang di…: 所'], 'person + 所 + verb + 的 + (noun)', [
    '所 before a verb in a 的 phrase marks "the thing that someone does": 我所知道的.',
    '所 sebelum kata kerja dalam frasa 的 menandai "hal yang dilakukan": 我所知道的.',
  ]),
  p(428, ['End words: 啦, 嘛', 'Partikel akhir: 啦, 嘛'], 'sentence + 啦！ · sentence + 嘛', [
    '啦 adds lively feeling (了 + 啊), and 嘛 says "it\'s obvious".',
    '啦 menambah perasaan hidup (了 + 啊), dan 嘛 berarti "sudah jelas kan".',
  ]),
  p(429, ['Whether … or …: 也好', 'Baik … maupun …: 也好'], 'A + 也好，B + 也好，都… · … + 也好', [
    'A也好 B也好 means "whether A or B"; …也好 alone means "just as well".',
    'A也好 B也好 berarti "baik A maupun B"; …也好 sendiri berarti "ada baiknya juga".',
  ]),
  p(430, ['This and that: A这A那', 'Ini itu: A这A那'], 'verb + 这 + verb + 那', [
    'A这A那 says someone does A about all sorts of things: 问这问那.',
    'A这A那 menyatakan melakukan A soal macam-macam hal: 问这问那.',
  ]),
  p(431, ['Back and forth: 左A右B', 'Bolak-balik: 左A右B'], '左 + verb + 右 + verb', [
    '左A右B says something is done again and again: 左思右想.',
    '左A右B menyatakan sesuatu dilakukan berulang-ulang: 左思右想.',
  ]),
  p(432, ['Only with great effort', 'Dengan susah payah'], '好不容易 / 好容易 + 才 + verb', [
    '好不容易 and 好容易 both mean "with great difficulty".',
    '好不容易 dan 好容易 sama-sama berarti "dengan susah payah".',
  ]),
  p(433, ['That\'s true: 那倒是', 'Benar juga: 那倒是'], 'A: … B: 那倒(也)是', [
    '那倒是 agrees with a point you had not thought of.',
    '那倒是 menyetujui poin yang belum terpikirkan.',
  ]),
  p(434, ['Forget it: 算了', 'Sudahlah: 算了'], '算了，… · … + 算了', [
    '算了 drops a plan or ends the matter.',
    '算了 membatalkan rencana atau mengakhiri urusan.',
  ]),
  p(435, ['Enough!: 得了', 'Sudah!: 得了'], '得了，… · … + 就 + verb + 得了', [
    '得了 stops someone, or at the end means "just do it and be done".',
    '得了 menghentikan seseorang, atau di akhir berarti "lakukan saja, selesai".',
  ]),
  p(436, ['One after another: 你一句，我一句', 'Bergantian: 你一句，我一句'], 'A + 一 + measure，B + 一 + measure', [
    'This shows people taking turns quickly.',
    'Ini menunjukkan orang bergantian dengan cepat.',
  ]),
  p(437, ['Here and there: 东一A，西一A', 'Di sana sini: 东一A，西一A'], '东 + 一 + measure，西 + 一 + measure', [
    'This describes things scattered all over.',
    'Ini menggambarkan benda yang berserakan.',
  ]),
  p(438, ['Up to: 到…为止', 'Sampai: 到…为止'], '到 + time / point + 为止，…', [
    '到…为止 marks where something ends.',
    '到…为止 menandai titik akhir sesuatu.',
  ]),
  p(439, ['It comes round to me', 'Sampai mengenai aku'], 'subject + verb + 到 + person + 头上来了', [
    'This complains that something bad has now reached someone unexpected.',
    'Ini mengeluh bahwa hal buruk kini mengenai orang yang tak disangka.',
  ]),
  p(440, ['You won\'t know until you try', 'Tak tahu sebelum mencoba'], '不 + verb + 不知道，一 + verb + …', [
    'This says you only find out once you do it.',
    'Ini menyatakan baru tahu setelah melakukannya.',
  ]),
  p(441, ['Well, look at you!: 好你个X', 'Wah, kamu ini!: 好你个X'], '好你个 + name，…！', [
    '好你个X scolds or teases someone you have just caught out.',
    '好你个X memarahi atau menggoda orang yang baru ketahuan.',
  ]),
  p(442, ['Of all the times', 'Kenapa harus sekarang'], '早(也)不 + verb，晚(也)不 + verb，…', [
    'This complains that something happened at the worst moment.',
    'Ini mengeluh sesuatu terjadi pada saat yang paling tidak tepat.',
  ]),
  p(443, ['Look how … they are!', 'Lihat betapa…!'], '看 / 瞧 + 把 + person + adjective + 得', [
    '看把他高兴得 means "look how happy he is!".',
    '看把他高兴得 berarti "lihat betapa senangnya dia!".',
  ]),
  p(444, ['Leave X unused', 'Membiarkan X tak dipakai'], '放着 + thing + 不 + verb，(却)…', [
    'This criticises not using what you have and doing something else.',
    'Ini mengkritik tidak memakai yang ada dan malah melakukan hal lain.',
  ]),
  p(445, ['What\'s done is done', 'Yang sudah ya sudah'], 'verb + 了 + 就 + verb + 了，(没)有…', [
    'This says there is no point worrying about it now.',
    'Ini menyatakan tidak ada gunanya mencemaskannya sekarang.',
  ]),
  p(446, ['Nothing is good enough', 'Semuanya tidak cocok'], '这也不 + X，那也不 + Y', [
    'This complains that someone rejects everything.',
    'Ini mengeluh seseorang menolak semuanya.',
  ]),
  p(447, ['X is one thing, Y another', 'X ya X, Y ya Y'], 'X + 归 + X，Y + 归 + Y', [
    'This keeps two matters separate.',
    'Ini memisahkan dua urusan.',
  ]),
  p(448, ['Look at you…!', 'Lihat dirimu…!'], '看 + 你 / 他 + adjective / verb + 的！', [
    'This comments, often teasing, on how someone looks or acts.',
    'Ini mengomentari, sering menggoda, penampilan atau tingkah seseorang.',
  ]),
  p(449, ['Utterly: 透了', 'Sepenuhnya: 透了'], 'verb / adjective + 透 + 了', [
    '透了 means "completely, through and through", often for bad things.',
    '透了 berarti "sepenuhnya, habis-habisan", sering untuk hal buruk.',
  ]),
  p(450, ['A thing as the subject of 把', 'Benda sebagai subjek 把'], 'thing + 把 + object + verb + result', [
    'The subject of 把 can be a thing or event: 阳光把房间照得很亮.',
    'Subjek 把 bisa berupa benda atau peristiwa: 阳光把房间照得很亮.',
  ]),
  p(451, ['把 + the person who reacts', '把 + orang yang bereaksi'], 'subject + 把 + person + verb + result', [
    'After 把 can come the person who ends up feeling something: 孩子把妈妈气哭了.',
    'Setelah 把 bisa ada orang yang akhirnya merasakan sesuatu: 孩子把妈妈气哭了.',
  ]),
  p(452, ['Now…, now…: 一时…一时…', 'Kadang…, kadang…: 一时…一时…'], '一时 + A，一时 + B', [
    '一时…一时… says things keep changing.',
    '一时…一时… menyatakan keadaan terus berubah.',
  ]),
  p(453, ['Either… or…: 要么', 'Kalau tidak… ya…: 要么'], '要么 + A，要么 + B', [
    '要么…要么… gives two options, one of which must be chosen.',
    '要么…要么… memberi dua pilihan, salah satunya harus dipilih.',
  ]),
  p(454, ['Although (formal): 虽…但…', 'Meski (formal): 虽…但…'], 'subject + 虽 + …，但 / 却 / 也 + …', [
    '虽 is a written 虽然 and comes after the subject.',
    '虽 adalah 虽然 dalam tulisan dan ditaruh setelah subjek.',
  ]),
  p(455, ['Every … without exception: 凡是', 'Semua … tanpa kecuali: 凡是'], '凡是 + noun phrase，(subject) + 都 + …', [
    '凡是…都… says it applies to every case.',
    '凡是…都… menyatakan berlaku untuk setiap kasus.',
  ]),
  p(456, ['Only if: 除非…才…', 'Hanya jika: 除非…才…'], '除非 + only condition，(subject) + 才 + result', [
    '除非…才… says this is the only way it will happen.',
    '除非…才… menyatakan hanya dengan cara ini hal itu terjadi.',
  ]),
  p(457, ['Unless…, otherwise…', 'Kecuali…, kalau tidak…'], '除非 + condition，否则 / 不然 + bad result', [
    '除非…否则… says what happens if the condition is not met.',
    '除非…否则… menyatakan akibatnya bila syarat tidak terpenuhi.',
  ]),
  p(458, ['Even if: 就算…也…', 'Sekalipun: 就算…也…'], '就算 + case，(subject) + 也 + …', [
    '就算 is a spoken 即使.',
    '就算 adalah 即使 dalam percakapan.',
  ]),
  p(459, ['So that: 以便', 'Agar: 以便'], 'action，以便 + purpose', [
    '以便 introduces the purpose in formal writing.',
    '以便 mengantar tujuan dalam tulisan formal.',
  ], m('以便日后联系，请留下电话。', '请留下电话，以便日后联系。', '以便 starts the second clause, not the first.', '以便 membuka klausa kedua, bukan pertama.')),
];
