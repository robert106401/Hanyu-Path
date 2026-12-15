import { mistake as m, point as p, type PointText } from '../define';

/** HSK3_POINTS is the grammar book's text for 三级 points 149–244. */
export const HSK3_POINTS: readonly PointText[] = [
  p(149, ['Old 老 before a surname', '老 di depan nama keluarga'], '老 + surname', [
    '老 before a family name is a warm way to address a friend or colleague of your age or older.',
    '老 di depan nama keluarga adalah sapaan akrab untuk teman atau rekan seusia atau lebih tua.',
  ]),
  p(150, ['Word endings: —家, —子, —员', 'Akhiran: —家, —子, —员'], 'word + 家 / 子 / 员', [
    '家 marks an expert (画家), 员 a person in a job (服务员), and 子 is a common noun ending (屋子).',
    '家 menandai ahli (画家), 员 orang dalam pekerjaan (服务员), dan 子 akhiran kata benda (屋子).',
  ]),
  p(151, ['North, south, east, west', 'Utara, selatan, timur, barat'], '东 / 南 / 西 / 北 + 边 / 方 · 中间', [
    'Compass words name directions or regions (北方 "the north"), and 中间 means "in the middle".',
    'Kata mata angin menyebut arah atau wilayah (北方 "utara"), dan 中间 berarti "di tengah".',
  ]),
  p(152, ['Need to, should, must', 'Perlu, sebaiknya, harus'], '需要 / 应该 / 该 / 愿意 / 得 + verb', [
    '需要 is "need to", 应该 and 该 "should", 愿意 "be willing to", and 得 (děi) "have to".',
    '需要 berarti "perlu", 应该 dan 该 "seharusnya", 愿意 "bersedia", dan 得 (děi) "harus".',
  ], m('你不得去。', '你不用去。', 'The negative of 得 (děi) is 不用.', 'Negatif dari 得 (děi) adalah 不用.')),
  p(153, ['Split verbs: 见面, 结婚, 放假, 洗澡', 'Kata kerja terpisah: 见面, 结婚, 放假, 洗澡'], 'A + 跟 + B + 见面 / 结婚 · 放了假', [
    '见面, 结婚, 放假 and 洗澡 already have an object inside, so the other person comes before with 跟.',
    '见面, 结婚, 放假 dan 洗澡 sudah berisi objek, jadi orang lainnya ditaruh di depan dengan 跟.',
  ], m('我明天见面他。', '我明天跟他见面。', '见面 cannot take a person after it.', '见面 tidak bisa diikuti orang.')),
  p(154, ['Split verbs: 打开, 看见, 离开, 完成, 分开', 'Kata kerja terpisah: 打开, 看见, 离开, 完成, 分开'], '打 + 得 / 不 + 开 · 看 + 不 + 见', [
    'In verbs like 打开 and 看见, 得 or 不 can go in the middle to say "can" or "can\'t".',
    'Dalam kata kerja seperti 打开 dan 看见, 得 atau 不 bisa masuk di tengah untuk "bisa" atau "tidak bisa".',
  ]),
  p(155, ['How: 怎样', 'Bagaimana: 怎样'], '怎样 + verb', [
    '怎样 asks how something is done or what something is like; it is a little more formal than 怎么.',
    '怎样 menanyakan cara atau keadaan; sedikit lebih formal daripada 怎么.',
  ]),
  p(156, ['Anyone, anywhere: question word + 都', 'Siapa saja, di mana saja: kata tanya + 都'], '谁 / 什么 / 哪儿 + 都 / 也 + verb', [
    'A question word followed by 都 or 也 means "every" or, with a negative, "none".',
    'Kata tanya diikuti 都 atau 也 berarti "semua", atau dengan negatif, "tidak ada".',
  ], m('我都什么不想吃。', '我什么都不想吃。', 'The question word comes before 都.', 'Kata tanya ditaruh sebelum 都.')),
  p(157, ['Somewhere, something', 'Suatu tempat, sesuatu'], '哪儿 = somewhere · 什么 = something', [
    'In a statement, a question word can mean "some": 我好像在哪儿见过她.',
    'Dalam kalimat berita, kata tanya bisa berarti "suatu": 我好像在哪儿见过她.',
  ]),
  p(158, ['We (you and me), other people', 'Kita, orang lain'], '咱们 · 别人', [
    '咱们 is "we" including the listener, and 别人 means "other people".',
    '咱们 berarti "kita" termasuk pendengar, dan 别人 berarti "orang lain".',
  ]),
  p(159, ['Other: 别的, 其他', 'Lain: 别的, 其他'], '别的 + noun · 其他 + (的) + noun', [
    '别的 and 其他 both mean "other"; 其他 also means "the rest".',
    '别的 dan 其他 sama-sama berarti "lain"; 其他 juga berarti "sisanya".',
  ]),
  p(160, ['More measure words', 'Kata penggolong lain'], 'number + 张 / 双 / 把 / 辆 / 种 + noun', [
    'Each measure word fits a kind of thing: 张 for flat things, 双 for pairs, 把 for things with a handle, 辆 for vehicles.',
    'Setiap kata penggolong cocok untuk jenis benda: 张 untuk benda datar, 双 untuk pasangan, 把 untuk benda bergagang, 辆 untuk kendaraan.',
  ], m('一个车', '一辆车', 'Vehicles take 辆.', 'Kendaraan memakai 辆.')),
  p(161, ['A bowl of, a plate of', 'Semangkuk, sepiring'], 'number + 碗 / 盘 + food', [
    '碗 and 盘 are containers used as measure words: 一碗米饭, 一盘饺子.',
    '碗 dan 盘 adalah wadah yang dipakai sebagai kata penggolong: 一碗米饭, 一盘饺子.',
  ]),
  p(162, ['Times and sips: 遍, 回, 口, 声', 'Kali dan teguk: 遍, 回, 口, 声'], 'verb + number + 遍 / 回 / 口 / 声', [
    '遍 counts a full time through, 回 a time, 口 a mouthful and 声 a sound.',
    '遍 menghitung sekali dari awal sampai akhir, 回 sekali, 口 seteguk dan 声 suara.',
  ]),
  p(163, ['Every single one: 个个, 张张', 'Setiap satu: 个个, 张张'], 'measure + measure + 都', [
    'A doubled measure word means "every one of them", usually with 都.',
    'Kata penggolong ganda berarti "setiap satu", biasanya dengan 都.',
  ]),
  p(164, ['Quite, even more, especially', 'Cukup, lebih lagi, sangat'], '比较 / 更 / 特别 / 挺 / 有些 / 越 + adjective', [
    '比较 is "fairly", 更 "even more", 特别 "especially", 挺 "quite" and 有些 "somewhat".',
    '比较 berarti "cukup", 更 "lebih lagi", 特别 "sangat", 挺 "lumayan" dan 有些 "agak".',
  ]),
  p(165, ['Only, altogether, everywhere', 'Hanya, semuanya, di mana-mana'], '只 / 就 / 一共 / 到处 / 一块儿 + verb', [
    '只 and 就 mean "only", 一共 "in total", 到处 "everywhere" and 一块儿 "together".',
    '只 dan 就 berarti "hanya", 一共 "seluruhnya", 到处 "di mana-mana" dan 一块儿 "bersama".',
  ], m('我有只十块钱。', '我只有十块钱。', '只 goes before the verb.', '只 ditaruh sebelum kata kerja.')),
  p(166, ['Just, right away, first, all along', 'Baru, segera, dulu, terus'], '才 / 刚 / 马上 / 先 / 一直 + verb', [
    '刚 and 才 mean "just now", 马上 "right away", 先 "first", 一会儿 "in a moment" and 一直 "all along".',
    '刚 dan 才 berarti "baru saja", 马上 "segera", 先 "dulu", 一会儿 "sebentar lagi" dan 一直 "terus".',
  ]),
  p(167, ['Always, again, often', 'Selalu, lagi, sering'], '总(是) / 又 / 常常 + verb', [
    '总是 means "always", 常常 "often", and 又 "again" for something that has already happened.',
    '总是 berarti "selalu", 常常 "sering", dan 又 "lagi" untuk hal yang sudah terjadi.',
  ], m('他昨天来了，今天再来了。', '他昨天来了，今天又来了。', 'For a repeat that already happened, use 又, not 再.', 'Untuk pengulangan yang sudah terjadi, pakai 又, bukan 再.')),
  p(168, ['While: 一边…一边…', 'Sambil: 一边…一边…'], '一边 + verb，一边 + verb', [
    '一边 A 一边 B says the same person does two things at the same time.',
    '一边 A 一边 B menyatakan orang yang sama melakukan dua hal sekaligus.',
  ]),
  p(169, ['Probably, must, almost', 'Mungkin, harus, hampir'], '大概 / 必须 / 一定 / 好像 / 几乎 + verb', [
    '大概 is "probably", 必须 "must", 一定 "surely", 好像 "seem" and 几乎 "almost".',
    '大概 berarti "mungkin", 必须 "harus", 一定 "pasti", 好像 "sepertinya" dan 几乎 "hampir".',
  ], m('你不必须去。', '你不用去。', 'The negative of 必须 is 不用 or 不必.', 'Negatif dari 必须 adalah 不用 atau 不必.')),
  p(170, ['Of course, actually, finally', 'Tentu, sebenarnya, akhirnya'], '当然 / 其实 / 终于 / 才 / 就 + …', [
    '当然 is "of course", 其实 "actually", 终于 "at last", and 才 / 就 show something is later or sooner than expected.',
    '当然 berarti "tentu", 其实 "sebenarnya", 终于 "akhirnya", dan 才 / 就 menunjukkan lebih lambat atau lebih cepat dari dugaan.',
  ]),
  p(171, ['No need to: 不用, 不必', 'Tidak perlu: 不用, 不必'], '不用 / 不必 + verb', [
    '不用 and 不必 mean "there\'s no need to".',
    '不用 dan 不必 berarti "tidak perlu".',
  ]),
  p(172, ['For, to, about: 为, 向, 关于', 'Untuk, kepada, tentang: 为, 向, 关于'], '为 / 向 + person + verb · 关于 + topic', [
    '为 + person is "for someone", 向 + person is "to someone", and 关于 introduces a topic.',
    '为 + orang berarti "untuk seseorang", 向 + orang "kepada seseorang", dan 关于 mengantar topik.',
  ]),
  p(173, ['Towards: 向', 'Ke arah: 向'], '向 + direction / place + verb', [
    '向 + a direction or place before the verb says which way someone moves.',
    '向 + arah atau tempat sebelum kata kerja menyatakan ke mana seseorang bergerak.',
  ]),
  p(174, ['In order to: 为了', 'Supaya: 为了'], '为了 + goal，action', [
    '为了 + the goal usually comes first, then what you do for it.',
    '为了 + tujuan biasanya di depan, lalu apa yang dilakukan untuk itu.',
  ], m('我每天跑步，因为了健康。', '为了健康，我每天跑步。', 'For a goal use 为了, not 因为.', 'Untuk tujuan pakai 为了, bukan 因为.')),
  p(175, ['Doing something to a thing: 把 and 被', 'Melakukan sesuatu pada benda: 把 dan 被'], '把 + thing + verb + … · thing + 被 + person + verb + …', [
    '把 moves the thing before the verb to say what you do to it, and 被 says what was done to it.',
    '把 memindahkan benda sebelum kata kerja untuk menyatakan apa yang dilakukan padanya, dan 被 menyatakan apa yang terjadi padanya.',
  ]),
  p(176, ['According to: 根据', 'Berdasarkan: 根据'], '根据 + source，…', [
    '根据 + a source or rule says what something is based on.',
    '根据 + sumber atau aturan menyatakan dasar sesuatu.',
  ]),
  p(177, ['Or: 或者', 'Atau: 或者'], 'A + 或者 / 或 + B', [
    '或者 is "or" in statements; in questions use 还是.',
    '或者 berarti "atau" dalam kalimat berita; dalam pertanyaan pakai 还是.',
  ], m('你喝茶或者咖啡？', '你喝茶还是咖啡？', 'In a question, "or" is 还是.', 'Dalam pertanyaan, "atau" memakai 还是.')),
  p(178, ['Only if, as long as, not only, if, then', 'Hanya jika, asalkan, bukan hanya, jika, lalu'], '只有 · 只要 · 不但 · 而且 · 如果 · 可是 · 然后', [
    'These words link clauses: 只有 "only if", 只要 "as long as", 不但…而且 "not only… but also", 如果 "if", 可是 "but", 然后 "then".',
    'Kata-kata ini menghubungkan klausa: 只有 "hanya jika", 只要 "asalkan", 不但…而且 "bukan hanya… tetapi juga", 如果 "jika", 可是 "tetapi", 然后 "lalu".',
  ]),
  p(179, ['If: …的话', 'Kalau: …的话'], '(如果) + condition + 的话', [
    '的话 at the end of a condition means "if", alone or with 如果.',
    '的话 di akhir syarat berarti "kalau", sendiri atau dengan 如果.',
  ]),
  p(180, ['Two names for the same thing', 'Dua sebutan untuk hal yang sama'], '我们 + 学生 · 首都 + 北京', [
    'Two words naming the same person or thing can stand side by side: 我们学生 "we students".',
    'Dua kata yang menyebut orang atau hal yang sama bisa berdampingan: 我们学生 "kami para siswa".',
  ]),
  p(181, ['Verb or adjective + result phrase', 'Kata kerja atau sifat + frasa hasil'], 'adjective + 极了 · verb + 不 + result', [
    'A short word after a verb or adjective can add degree or possibility: 漂亮极了, 看不懂.',
    'Kata pendek setelah kata kerja atau sifat bisa menambah derajat atau kemungkinan: 漂亮极了, 看不懂.',
  ]),
  p(182, ['One by one: 一句一句', 'Satu per satu: 一句一句'], '一 + measure + 一 + measure + 地 + verb', [
    'Repeat "one + measure" to say something happens one at a time.',
    'Ulangi "satu + penggolong" untuk menyatakan sesuatu terjadi satu per satu.',
  ]),
  p(183, ['Neither A nor B: 不A不B', 'Tidak A tidak B: 不A不B'], '不 + A + 不 + B', [
    'With two opposite adjectives, 不A不B means "just right": 不大不小.',
    'Dengan dua kata sifat berlawanan, 不A不B berarti "pas": 不大不小.',
  ]),
  p(184, ['Before long: 不一会儿', 'Tak lama kemudian: 不一会儿'], '不一会儿，… 就 + verb + 了', [
    '不一会儿 means "very soon after", often followed by 就.',
    '不一会儿 berarti "tak lama kemudian", sering diikuti 就.',
  ]),
  p(185, ['It seems: 看来', 'Tampaknya: 看来'], 'what you see，看来 + what you guess', [
    '看来 gives a guess based on what you have just seen or heard.',
    '看来 memberi dugaan berdasarkan apa yang baru dilihat atau didengar.',
  ]),
  p(186, ['In someone\'s view: 在…看来', 'Menurut seseorang: 在…看来'], '在 + person + 看来，…', [
    '在 + person + 看来 introduces that person\'s opinion.',
    '在 + orang + 看来 mengantar pendapat orang itu.',
  ]),
  p(187, ['More and more: 越来越', 'Makin lama makin: 越来越'], '越来越 + adjective', [
    '越来越 + adjective says something keeps changing; do not add 很.',
    '越来越 + kata sifat menyatakan sesuatu terus berubah; jangan tambahkan 很.',
  ], m('天气越来越很冷。', '天气越来越冷。', 'Do not put 很 after 越来越.', 'Jangan taruh 很 setelah 越来越.')),
  p(188, ['Looks…: 看起来', 'Kelihatannya: 看起来'], 'thing + 看起来 + adjective', [
    '看起来 says how something looks from the outside.',
    '看起来 menyatakan bagaimana sesuatu terlihat dari luar.',
  ]),
  p(189, ['Looks…: 看上去', 'Kelihatannya: 看上去'], 'thing + 看上去 + adjective', [
    '看上去 means the same as 看起来: "looks…".',
    '看上去 sama artinya dengan 看起来: "kelihatannya…".',
  ]),
  p(190, ['Generally speaking', 'Pada umumnya'], '一般来说，…', [
    '一般来说 opens a sentence about what is usually true.',
    '一般来说 membuka kalimat tentang hal yang biasanya benar.',
  ]),
  p(191, ['Not much good: 不怎么样', 'Kurang bagus: 不怎么样'], 'thing + 不怎么样', [
    '不怎么样 politely says something is not very good.',
    '不怎么样 dengan halus menyatakan sesuatu kurang bagus.',
  ]),
  p(192, ['Besides, except: 除了…以外', 'Selain, kecuali: 除了…以外'], '除了 A (以外)，B + 还 / 也 / 都 …', [
    'With 还 or 也, 除了 means "besides A, also B"; with 都 it means "everything except A".',
    'Dengan 还 atau 也, 除了 berarti "selain A, juga B"; dengan 都 berarti "semua kecuali A".',
  ]),
  p(193, ['From then on: 从…起', 'Sejak itu: 从…起'], '从 + time + 起，…', [
    '从 + a time + 起 says something starts then and carries on.',
    '从 + waktu + 起 menyatakan sesuatu mulai saat itu dan terus berlanjut.',
  ]),
  p(194, ['For someone: 对…来说', 'Bagi seseorang: 对…来说'], '对 + person + 来说，…', [
    '对…来说 gives a judgement from that person\'s point of view.',
    '对…来说 memberi penilaian dari sudut pandang orang itu.',
  ], m('对我说，汉语很有意思。', '对我来说，汉语很有意思。', 'Do not drop 来: 对…说 means "say to".', 'Jangan hilangkan 来: 对…说 berarti "berkata kepada".')),
  p(195, ['Not a single one: 一…也不', 'Satu pun tidak: 一…也不'], '一 + measure + (noun) + 也 / 都 + 不 / 没 + verb', [
    '一 + measure word + 也/都 + negative means "not even one".',
    '一 + penggolong + 也/都 + negatif berarti "satu pun tidak".',
  ]),
  p(196, ['Not at all: 一点儿也不', 'Sama sekali tidak: 一点儿也不'], '一点儿 + 也 / 都 + 不 + adjective', [
    '一点儿也不 + adjective means "not … at all".',
    '一点儿也不 + kata sifat berarti "sama sekali tidak …".',
  ], m('今天不一点儿冷。', '今天一点儿也不冷。', '一点儿也 comes before 不.', '一点儿也 ditaruh sebelum 不.')),
  p(197, ['The more…, the more…', 'Makin…, makin…'], '越 + A + 越 + B', [
    '越 A 越 B says B grows as A grows.',
    '越 A 越 B menyatakan B bertambah seiring A bertambah.',
  ]),
  p(198, ['Before and after', 'Sebelum dan sesudah'], '(在) + event + 以前 / 以后 / 前 / 后', [
    'In Chinese "before" and "after" come at the end of the event: 吃饭以后 "after eating".',
    'Dalam bahasa Cina "sebelum" dan "sesudah" ditaruh di akhir peristiwa: 吃饭以后 "sesudah makan".',
  ], m('以后吃饭，我们去公园。', '吃饭以后，我们去公园。', '以后 goes after the event.', '以后 ditaruh setelah peristiwanya.')),
  p(199, ['What do you mean, X? X什么', 'X apanya? X什么'], 'word + 什么 (啊)', [
    'Putting 什么 after a word you just heard disagrees with it: 方便什么啊 "convenient? hardly".',
    'Menaruh 什么 setelah kata yang baru didengar berarti tidak setuju: 方便什么啊 "praktis apanya".',
  ]),
  p(200, ['Time to…: 该…了', 'Sudah waktunya: 该…了'], '(subject) + 该 + verb + 了', [
    '该…了 says it is time to do something now.',
    '该…了 menyatakan sudah waktunya melakukan sesuatu.',
  ]),
  p(201, ['In terms of: 在…上 / 下 / 中', 'Dalam hal: 在…上 / 下 / 中'], '在 + topic + 上 / 下 / 中，…', [
    '在…上 means "in terms of", 在…下 "under (an influence)", and 在…中 "during, among".',
    '在…上 berarti "dalam hal", 在…下 "di bawah (pengaruh)", dan 在…中 "selama, di antara".',
  ]),
  p(202, ['An action as the subject', 'Tindakan sebagai subjek'], 'verb phrase + 很 + adjective', [
    'A verb or adjective phrase can be the subject on its own: 哭没有用 "crying doesn\'t help".',
    'Frasa kerja atau sifat bisa menjadi subjek sendiri: 哭没有用 "menangis tidak ada gunanya".',
  ]),
  p(203, ['A whole clause as the subject', 'Satu klausa sebagai subjek'], '[subject + verb] + 很重要 / 也可以', [
    'A short clause can be the subject: 身体健康最重要 "being healthy is what matters most".',
    'Klausa pendek bisa menjadi subjek: 身体健康最重要 "badan sehat paling penting".',
  ]),
  p(204, ['Several describers before a noun', 'Beberapa penjelas sebelum kata benda'], 'whose + 这 / 那 + measure + describer + 的 + noun', [
    'With several describers, the order is usually: whose, this/that + measure, then the description with 的.',
    'Dengan beberapa penjelas, urutannya biasanya: milik siapa, ini/itu + penggolong, lalu keterangan dengan 的.',
  ]),
  p(205, ['Verb + 到, 住, 走, 上', 'Kata kerja + 到, 住, 走, 上'], 'verb + 到 / 住 / 走 / 上', [
    '到 says you got it, 住 that it stays fixed, 走 that it is taken away, and 上 that it is closed or attached.',
    '到 menyatakan berhasil, 住 tetap melekat, 走 terbawa pergi, dan 上 tertutup atau menempel.',
  ]),
  p(206, ['Verb + 出, 起, 下 as a result', 'Kata kerja + 出, 起, 下 sebagai hasil'], 'verb + 出(来) / 起(来) / 下', [
    '想出 is "come up with", 想起来 "remember", and 写下 "write down": the direction word shows the result.',
    '想出 berarti "menemukan ide", 想起来 "teringat", dan 写下 "mencatat": kata arah menunjukkan hasilnya.',
  ]),
  p(207, ['Starting: verb + 起来 / 上', 'Mulai: kata kerja + 起来 / 上'], 'verb + 起来 · verb + 上', [
    '起来 after a verb says an action starts, and 上 can say you have started to like or have something.',
    '起来 setelah kata kerja menyatakan tindakan mulai, dan 上 bisa menyatakan mulai menyukai atau mendapat sesuatu.',
  ]),
  p(208, ['Keep going: verb + 下去 / 下来', 'Terus: kata kerja + 下去 / 下来'], 'verb + 下去 · verb + 下来', [
    '下去 means "carry on from now", and 下来 means "kept up until now".',
    '下去 berarti "terus dari sekarang", dan 下来 berarti "bertahan sampai sekarang".',
  ]),
  p(209, ['Can or can\'t: verb + 得 / 不 + result', 'Bisa atau tidak: kata kerja + 得 / 不 + hasil'], 'verb + 得 / 不 + result', [
    'Put 得 or 不 between a verb and its result to say whether it is possible: 听得懂, 看不清楚.',
    'Taruh 得 atau 不 di antara kata kerja dan hasilnya untuk menyatakan bisa atau tidak: 听得懂, 看不清楚.',
  ], m('我不能听懂。', '我听不懂。', 'For "can\'t understand", use 听不懂.', 'Untuk "tidak bisa paham", pakai 听不懂.')),
  p(210, ['Very: adjective + 得很', 'Sangat: kata sifat + 得很'], 'adjective + 得很', [
    '得很 after an adjective means "very" and sounds natural in speech.',
    '得很 setelah kata sifat berarti "sangat" dan terdengar alami dalam percakapan.',
  ]),
  p(211, ['Extremely: 极了, 坏了', 'Sekali: 极了, 坏了'], 'adjective + 极了 · adjective + 坏了', [
    '极了 after an adjective means "extremely", and 坏了 means "terribly" for bad feelings.',
    '极了 setelah kata sifat berarti "sekali", dan 坏了 berarti "sangat" untuk perasaan buruk.',
  ], m('我很高兴极了。', '我高兴极了。', 'Do not use 很 with 极了.', 'Jangan pakai 很 bersama 极了.')),
  p(212, ['It has been…since', 'Sudah… sejak'], 'event + 已经 + length of time + 了', [
    'Put the length of time after the event to say how long ago it happened: 开学已经两个星期了.',
    'Taruh lamanya waktu setelah peristiwa untuk menyatakan sudah berapa lama: 开学已经两个星期了.',
  ]),
  p(213, ['How to: 怎样 + verb', 'Bagaimana caranya: 怎样 + kata kerja'], '怎样 + verb？', [
    '怎样 + verb asks for the way to do something.',
    '怎样 + kata kerja menanyakan cara melakukan sesuatu.',
  ]),
  p(214, ['Isn\'t it…? 不是…吗', 'Bukankah…? 不是…吗'], '不是 + … + 吗？', [
    '不是…吗 is not a real question: it reminds the listener of something you think is true.',
    '不是…吗 bukan pertanyaan sungguhan: mengingatkan pendengar akan sesuatu yang dianggap benar.',
  ]),
  p(215, ['Say where you put something', 'Bilang di mana kamu menaruh sesuatu'], 'subject + 把 + thing + verb + 在 / 到 + place', [
    'Use 把 when you move or put a specific thing: the thing comes right after 把, and the place comes last, after 在 or 到.',
    'Pakai 把 saat memindahkan atau menaruh benda tertentu: bendanya tepat setelah 把, dan tempatnya di akhir, setelah 在 atau 到.',
  ], m('我放沙发在这儿。', '我把沙发放在这儿。', 'With 在 / 到 + place, the thing moves in front of the verb with 把.', 'Dengan 在 / 到 + tempat, bendanya pindah ke depan kata kerja dengan 把.')),
  p(216, ['Give something to someone', 'Memberi sesuatu kepada seseorang'], 'subject + 把 + thing + verb + 给 + person', [
    'With 把, the thing comes first and the person goes last after 给.',
    'Dengan 把, bendanya di depan dan orangnya di akhir setelah 给.',
  ]),
  p(217, ['Say how the thing ends up', 'Bilang hasil akhirnya'], 'subject + 把 + thing + verb + result', [
    'A 把 sentence needs something after the verb, such as a result or direction: 把晚饭准备好.',
    'Kalimat 把 perlu sesuatu setelah kata kerja, seperti hasil atau arah: 把晚饭准备好.',
  ], m('我把作业写。', '我把作业写完了。', 'The verb in a 把 sentence cannot stand alone.', 'Kata kerja dalam kalimat 把 tidak bisa berdiri sendiri.')),
  p(218, ['Passive with 被', 'Pasif dengan 被'], 'thing + 被 + person + verb + result', [
    '被 says what happened to the thing and who did it, often for something unwelcome.',
    '被 menyatakan apa yang terjadi pada benda dan siapa pelakunya, sering untuk hal yang tidak diinginkan.',
  ], m('我的词典被朋友借。', '我的词典被朋友借走了。', 'The verb after 被 needs a result or 了.', 'Kata kerja setelah 被 perlu hasil atau 了.')),
  p(219, ['Passive without the doer', 'Pasif tanpa pelaku'], 'thing + 被 + verb + result', [
    'You can leave out who did it: 作业被拿走了 "the homework was taken".',
    'Pelakunya boleh dihilangkan: 作业被拿走了 "PR-nya diambil".',
  ]),
  p(220, ['Doing one thing while doing another: 着', 'Melakukan sambil: 着'], 'verb 1 + 着 + verb 2', [
    'Verb + 着 before a second verb says how the second action is done: 笑着说.',
    'Kata kerja + 着 sebelum kata kerja kedua menyatakan cara tindakan kedua: 笑着说.',
  ]),
  p(221, ['Even more than', 'Lebih … lagi daripada'], 'A + 比 + B + 更 / 还 + adjective', [
    'Add 更 or 还 before the adjective in a 比 sentence for "even more", never 很.',
    'Tambahkan 更 atau 还 sebelum kata sifat dalam kalimat 比 untuk "lebih lagi", jangan 很.',
  ]),
  p(222, ['The same as', 'Sama dengan'], 'A + 跟 + B + 一样', [
    'A 跟 B 一样 says A and B are the same.',
    'A 跟 B 一样 menyatakan A dan B sama.',
  ]),
  p(223, ['As … as', 'Sama … nya'], 'A + 跟 + B + 一样 + adjective', [
    'Put the adjective after 一样: 这个跟那个一样大.',
    'Taruh kata sifat setelah 一样: 这个跟那个一样大.',
  ], m('这个跟那个大一样。', '这个跟那个一样大。', 'The adjective comes after 一样.', 'Kata sifat ditaruh setelah 一样.')),
  p(224, ['Not more … than', 'Tidak lebih … daripada'], 'A + 不比 + B + adjective', [
    'A 不比 B means A is not more so than B, often to disagree.',
    'A 不比 B berarti A tidak lebih daripada B, sering untuk membantah.',
  ]),
  p(225, ['Earlier, later, more, less by…', 'Lebih awal, lambat, banyak, sedikit…'], 'A + 比 + B + 早 / 晚 / 多 / 少 + verb + amount', [
    'Put 早, 晚, 多 or 少 before the verb and the amount after it: 我比他早到十分钟.',
    'Taruh 早, 晚, 多 atau 少 sebelum kata kerja dan jumlahnya setelahnya: 我比他早到十分钟.',
  ]),
  p(226, ['Someone appears in a place', 'Seseorang muncul di suatu tempat'], 'place + verb + 来 + 了 + number + person / thing', [
    'Start with the place to say someone or something new has turned up there.',
    'Mulai dengan tempat untuk menyatakan seseorang atau sesuatu baru muncul di sana.',
  ]),
  p(227, ['Something leaves a place', 'Sesuatu pergi dari suatu tempat'], 'place + verb + 走 + 了 + number + person / thing', [
    'Start with the place to say someone or something has gone from it.',
    'Mulai dengan tempat untuk menyatakan seseorang atau sesuatu sudah pergi dari sana.',
  ]),
  p(228, ['Giving your view: 是…的', 'Menyatakan pendapat: 是…的'], 'subject + 是 + (很) + adjective + 的', [
    '是…的 around an opinion makes it sound sure and firm.',
    '是…的 mengapit pendapat agar terdengar yakin dan tegas.',
  ]),
  p(229, ['Repeat the verb: 打球打了一个下午', 'Ulang kata kerja: 打球打了一个下午'], 'subject + verb + object + verb + 了 + time / 得 …', [
    'When a verb has an object and also a time or 得, say the verb again before the time.',
    'Jika kata kerja punya objek dan juga keterangan waktu atau 得, ulangi kata kerjanya sebelum keterangan itu.',
  ], m('我打篮球了一个下午。', '我打篮球打了一个下午。', 'Repeat the verb before the length of time.', 'Ulangi kata kerja sebelum lamanya waktu.')),
  p(230, ['First…, then…', 'Dulu…, lalu…'], '先 + action，再 / 然后 + action', [
    '先 marks the first step, and 再 or 然后 the next one.',
    '先 menandai langkah pertama, dan 再 atau 然后 langkah berikutnya.',
  ]),
  p(231, ['Either… or…', 'Entah… atau…'], '或者 A，或者 B', [
    '或者…或者… lists choices that are all possible.',
    '或者…或者… menyebut pilihan yang semuanya mungkin.',
  ]),
  p(232, ['One moment…, the next…', 'Sebentar…, sebentar…'], '一会儿 + A，一会儿 + B', [
    '一会儿 A 一会儿 B says things keep switching back and forth.',
    '一会儿 A 一会儿 B menyatakan keadaan terus berganti-ganti.',
  ]),
  p(233, ['Both… and…: 又…又…', 'Sudah… juga…: 又…又…'], '又 + adjective + 又 + adjective', [
    '又 A 又 B describes two qualities of the same thing at once.',
    '又 A 又 B menggambarkan dua sifat benda yang sama sekaligus.',
  ]),
  p(234, ['At the same time: 一边…一边…', 'Sambil: 一边…一边…'], '一边 + verb，一边 + verb', [
    'Two actions done by one person at the same time.',
    'Dua tindakan yang dilakukan satu orang secara bersamaan.',
  ]),
  p(235, ['Not only… but also…', 'Bukan hanya… tetapi juga…'], '不但 A，而且 B', [
    '不但…而且… adds a second, stronger point; if the subjects differ, put 不但 before the first subject.',
    '不但…而且… menambah poin kedua yang lebih kuat; jika subjeknya berbeda, taruh 不但 sebelum subjek pertama.',
  ]),
  p(236, ['Although…, but…', 'Walaupun…, tetapi…'], '虽然 A，可是 B', [
    '虽然…可是… is the same as 虽然…但是…: say both halves.',
    '虽然…可是… sama dengan 虽然…但是…: sebutkan kedua bagiannya.',
  ]),
  p(237, ['If…, then…', 'Jika…, maka…'], '如果 + condition，(subject) + 就 + result', [
    '就 goes before the verb of the result, after its subject.',
    '就 ditaruh sebelum kata kerja hasilnya, setelah subjeknya.',
  ], m('如果下雨，就我们不去。', '如果下雨，我们就不去。', '就 goes after the subject.', '就 ditaruh setelah subjek.')),
  p(238, ['If…, then… with 的话', 'Kalau…, maka… dengan 的话'], 'condition + 的话，就 + result', [
    '的话 closes the condition; 如果 at the front is optional.',
    '的话 menutup syaratnya; 如果 di depan boleh ada boleh tidak.',
  ]),
  p(239, ['Only if…', 'Hanya jika…'], '只有 + condition，才 + result', [
    '只有 pairs with 才: this is the one condition that works.',
    '只有 berpasangan dengan 才: inilah satu-satunya syarat.',
  ], m('只有努力，就能学好。', '只有努力，才能学好。', '只有 pairs with 才, not 就.', '只有 berpasangan dengan 才, bukan 就.')),
  p(240, ['As long as…', 'Asalkan…'], '只要 + condition，就 + result', [
    '只要 pairs with 就: this condition is enough.',
    '只要 berpasangan dengan 就: syarat ini sudah cukup.',
  ]),
  p(241, ['In order to…', 'Supaya…'], '为了 + goal，action', [
    'Say the goal with 为了 first, then what you do.',
    'Sebutkan tujuan dengan 为了 dulu, lalu apa yang dilakukan.',
  ]),
  p(242, ['As soon as: …了…就…', 'Setelah…langsung: …了…就…'], 'verb 1 + 了 (+ object)，(就) + verb 2', [
    'Verb + 了 in the first part marks when the second action begins.',
    'Kata kerja + 了 di bagian pertama menandai kapan tindakan kedua mulai.',
  ]),
  p(243, ['About, probably: 大概', 'Kira-kira: 大概'], '大概 + number · 大概 + verb', [
    '大概 before a number means "about", and before a verb "probably".',
    '大概 sebelum angka berarti "kira-kira", dan sebelum kata kerja "mungkin".',
  ]),
  p(244, ['Two numbers: 七八个', 'Dua angka: 七八个'], 'n + (n + 1) + measure', [
    'Two neighbouring numbers together give a rough amount: 七八个 "seven or eight".',
    'Dua angka berurutan memberi jumlah perkiraan: 七八个 "tujuh atau delapan".',
  ]),
];
