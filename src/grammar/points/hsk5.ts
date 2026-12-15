import { mistake as m, point as p, type PointText } from '../define';

/** HSK5_POINTS is the grammar book's text for 五级 points 340–409. */
export const HSK5_POINTS: readonly PointText[] = [
  p(340, ['The ending —头', 'Akhiran —头'], 'noun / position + 头', [
    '头 (light tone) ends some nouns and position words: 石头, 里头, 外头.',
    '头 (nada ringan) mengakhiri beberapa kata benda dan kata posisi: 石头, 里头, 外头.',
  ]),
  p(341, ['Each other, so, this: 彼此, 如此, 本', 'Saling, begitu, ini: 彼此, 如此, 本'], '彼此 · 如此 + adjective · 本 + noun', [
    '彼此 means "each other", 如此 "so / like this", and 本 a formal "this (one of ours)".',
    '彼此 berarti "satu sama lain", 如此 "begitu", dan 本 "ini" yang formal.',
  ]),
  p(342, ['More measure words: 根, 颗, 束, 批…', 'Kata penggolong lain: 根, 颗, 束, 批…'], 'number + 根 / 颗 / 束 / 批 / 群 + noun', [
    '根 is for thin long things, 颗 for small round ones, 束 for bunches, 批 for batches and 群 for groups.',
    '根 untuk benda panjang tipis, 颗 benda kecil bulat, 束 ikatan, 批 gelombang/kelompok barang dan 群 kerumunan.',
  ]),
  p(343, ['A glance: 一眼', 'Sekilas: 一眼'], 'verb + 了 + 一眼 (+ object)', [
    '眼 counts looks: 看了一眼 "took a glance".',
    '眼 menghitung pandangan: 看了一眼 "melirik sekali".',
  ]),
  p(344, ['Too, quite, especially, extremely', 'Terlalu, cukup, luar biasa, amat'], '过于 / 相当 / 较 / 格外 / 极其 + adjective', [
    '过于 is "too", 相当 "quite", 较 "rather", 格外 "unusually" and 极其 "extremely"; 可 in speech adds strong feeling.',
    '过于 berarti "terlalu", 相当 "cukup", 较 "agak", 格外 "luar biasa" dan 极其 "amat"; 可 dalam percakapan menambah perasaan kuat.',
  ]),
  p(345, ['Once, at once, soon, gradually', 'Pernah, segera, akan, perlahan'], '曾经 / 立刻 / 即将 / 始终 / 渐渐 / 尽快 + verb', [
    '曾经 is "once (in the past)", 立刻 "at once", 即将 "about to", 始终 "all along", 渐渐 "gradually" and 尽快 "as soon as possible".',
    '曾经 berarti "pernah", 立刻 "segera", 即将 "akan segera", 始终 "sejak awal sampai akhir", 渐渐 "perlahan" dan 尽快 "secepatnya".',
  ]),
  p(346, ['Usually, often, always', 'Biasanya, sering, selalu'], '通常 / 时常 / 老是 + verb', [
    '通常 is "usually", 时常 "often", and 老是 "always", often as a complaint.',
    '通常 berarti "biasanya", 时常 "sering", dan 老是 "selalu", sering sebagai keluhan.',
  ]),
  p(347, ['As far as possible, in person', 'Sebisa mungkin, secara langsung'], '尽量 / 亲自 + verb', [
    '尽量 means "as much as you can", and 亲自 means "personally".',
    '尽量 berarti "sebisa mungkin", dan 亲自 berarti "secara pribadi / langsung".',
  ]),
  p(348, ['Then, once: 便, 一旦', 'Lalu, begitu: 便, 一旦'], '一…，便… · 一旦…，就…', [
    '便 is a written 就, and 一旦 means "once (this happens)".',
    '便 adalah 就 dalam tulisan, dan 一旦 berarti "begitu (hal ini terjadi)".',
  ]),
  p(349, ['It seems, as if: 似乎, 仿佛', 'Tampaknya, seolah: 似乎, 仿佛'], 'subject + 似乎 / 仿佛 + verb / adjective', [
    '似乎 means "it seems", and 仿佛 "as if", often with 似的.',
    '似乎 berarti "tampaknya", dan 仿佛 "seolah-olah", sering dengan 似的.',
  ]),
  p(350, ['After all, actually, anyway', 'Bagaimanapun, ternyata, toh'], '毕竟 / 居然 / 反正 / 根本 / 果然 / 简直 / 反而 + …', [
    '毕竟 "after all", 居然 "to my surprise", 反正 "anyway", 根本 "at all", 果然 "sure enough", 简直 "simply" and 反而 "instead".',
    '毕竟 "bagaimanapun", 居然 "ternyata", 反正 "toh", 根本 "sama sekali", 果然 "benar saja", 简直 "benar-benar" dan 反而 "malah".',
  ], m('他根本会来。', '他根本不会来。', '根本 is used with a negative.', '根本 dipakai bersama negatif.')),
  p(351, ['Ever since: 自从', 'Sejak: 自从'], '自从 + event / time (+ 以后 / 以来)，…', [
    '自从 marks a past point from which things changed.',
    '自从 menandai titik di masa lalu sejak keadaan berubah.',
  ], m('自从明天起，我要早起。', '从明天起，我要早起。', '自从 is only for the past.', '自从 hanya untuk masa lalu.')),
  p(352, ['Towards, along: 朝, 沿着', 'Ke arah, menyusuri: 朝, 沿着'], '朝 + direction + verb · 沿(着) + route + verb', [
    '朝 means "facing / towards", and 沿着 "along".',
    '朝 berarti "menghadap / ke arah", dan 沿着 "menyusuri".',
  ]),
  p(353, ['For, with, compared with: 替, 同, 较', 'Menggantikan, dengan, dibanding: 替, 同, 较'], '替 + person + verb · 同 + person · A + 较 + B + adjective', [
    '替 is "for / in place of", 同 a formal "with", and 较 a formal "compared with".',
    '替 berarti "untuk / menggantikan", 同 "dengan" yang formal, dan 较 "dibanding" yang formal.',
  ]),
  p(354, ['By, on the strength of: 凭', 'Berkat, dengan: 凭'], '凭 + noun，result', [
    '凭 says what lets you do or get something.',
    '凭 menyatakan apa yang memungkinkan melakukan atau mendapat sesuatu.',
  ]),
  p(355, ['According to: 据', 'Menurut: 据'], '据 + source (+ 说 / 了解)，…', [
    '据 introduces where information comes from: 据我了解.',
    '据 mengantar sumber informasi: 据我了解.',
  ]),
  p(356, ['Based on: 依据', 'Berdasarkan: 依据'], '依据 + rule / need + verb', [
    '依据 is a formal "on the basis of".',
    '依据 adalah "berdasarkan" yang formal.',
  ]),
  p(357, ['As well as: 以及, 同', 'Serta: 以及, 同'], 'A、B + 以及 + C · A + 同 + B', [
    '以及 joins the last item of a formal list, and 同 links two people or things.',
    '以及 menggabungkan butir terakhir daftar formal, dan 同 menghubungkan dua orang atau hal.',
  ]),
  p(358, ['Thus, so, if, in short', 'Dengan demikian, terlihat, jika, pendeknya'], '从而 · 可见 · 假如 · 总之', [
    '从而 "thereby", 可见 "which shows", 假如 "if" and 总之 "in short" link ideas in writing.',
    '从而 "dengan demikian", 可见 "terlihat bahwa", 假如 "jika" dan 总之 "singkatnya" menghubungkan gagasan dalam tulisan.',
  ]),
  p(359, ['As if: 像…似的', 'Seperti: 像…似的'], '像 + noun / verb phrase + 似的', [
    '像…似的 compares something to what it looks or feels like.',
    '像…似的 membandingkan sesuatu dengan kesannya.',
  ]),
  p(360, ['Over and over: A来A去', 'Bolak-balik: A来A去'], 'verb + 来 + verb + 去', [
    'A来A去 says an action is repeated many times.',
    'A来A去 menyatakan tindakan diulang berkali-kali.',
  ]),
  p(361, ['While doing it…: A着A着', 'Sedang asyik…: A着A着'], 'verb + 着 + verb + 着，…', [
    'A着A着 says something happened while you kept doing A.',
    'A着A着 menyatakan sesuatu terjadi saat sedang terus melakukan A.',
  ]),
  p(362, ['Without A or B: 没A没B', 'Tanpa A atau B: 没A没B'], '没 + A + 没 + B', [
    '没A没B means lacking both: 没日没夜 "day and night".',
    '没A没B berarti tanpa keduanya: 没日没夜 "siang malam".',
  ]),
  p(363, ['As soon as said: 说A就A', 'Langsung begitu bilang: 说A就A'], '说 + verb + 就 + verb', [
    '说A就A means doing it the moment you decide.',
    '说A就A berarti langsung melakukannya begitu memutuskan.',
  ]),
  p(364, ['Terribly, oh no: 不得了', 'Bukan main: 不得了'], 'adjective + 得 + 不得了 · 不得了了！', [
    '不得了 after 得 means "extremely"; alone it means "oh no!".',
    '不得了 setelah 得 berarti "bukan main"; sendiri berarti "gawat!".',
  ]),
  p(365, ['No need: 用不着', 'Tidak perlu: 用不着'], '用不着 + verb / noun', [
    '用不着 means it is not necessary.',
    '用不着 berarti tidak perlu.',
  ]),
  p(366, ['Judging from: 从…来看', 'Dilihat dari: 从…来看'], '从 + angle / fact + 来看，…', [
    '从…来看 gives the basis for your judgement.',
    '从…来看 memberi dasar penilaianmu.',
  ]),
  p(367, ['Some A, some B: A的A，B的B', 'Ada yang A, ada yang B: A的A，B的B'], 'A + 的 + A，B + 的 + B', [
    'This describes a group where some do A and some do B.',
    'Ini menggambarkan kelompok yang sebagian melakukan A dan sebagian B.',
  ]),
  p(368, ['Since: (自)…以来', 'Sejak: (自)…以来'], '(自) + time / event + 以来，…', [
    '以来 marks the time from a past point up to now.',
    '以来 menandai waktu dari titik lampau sampai sekarang.',
  ]),
  p(369, ['Made up of: 由…组成', 'Terdiri dari: 由…组成'], 'whole + 由 + parts + 组成', [
    '由…组成 says what parts something is made of.',
    '由…组成 menyatakan bagian-bagian penyusun sesuatu.',
  ]),
  p(370, ['Neither feels right', 'Serba salah'], 'verb 1 + 也不是，verb 2 + 也不是', [
    'This says none of the choices feels right: 坐也不是，站也不是.',
    'Ini menyatakan tidak ada pilihan yang terasa benar: 坐也不是，站也不是.',
  ]),
  p(371, ['Can\'t do this, can\'t do that', 'Tidak bisa begini, tidak bisa begitu'], 'X 也 X 不得，Y 也 Y 不得', [
    'This says every way of dealing with it is ruled out.',
    'Ini menyatakan setiap cara menanganinya tidak bisa dipakai.',
  ]),
  p(372, ['It is both X and Y', 'Baik X maupun Y'], 'X 是它，Y 也是它', [
    'This says the same thing brings both results.',
    'Ini menyatakan hal yang sama membawa kedua hasil.',
  ]),
  p(373, ['It\'s idle anyway', 'Toh menganggur'], 'verb + 着也是 + verb + 着，…', [
    'This says since it is sitting idle anyway, you might as well use it.',
    'Ini menyatakan karena toh menganggur, lebih baik dimanfaatkan.',
  ]),
  p(374, ['Anyway: 不管怎么说', 'Bagaimanapun: 不管怎么说'], '不管怎么说，+ conclusion', [
    '不管怎么说 leads to the point that matters in the end.',
    '不管怎么说 mengantar ke hal yang penting pada akhirnya.',
  ]),
  p(375, ['Well done you! 真有你的', 'Hebat kamu! 真有你的'], '真有 + 你 / 他 / 她 + 的！', [
    '真有你的 praises someone, sometimes with surprise or teasing.',
    '真有你的 memuji seseorang, kadang dengan heran atau menggoda.',
  ]),
  p(376, ['Stop doing X: X什么X', 'Jangan X lagi: X什么X'], 'verb + 什么 + verb', [
    'X什么X tells someone off for doing X.',
    'X什么X menegur seseorang yang melakukan X.',
  ]),
  p(377, ['No need to talk about X', 'Tidak usah bicara soal X'], '什么 + X + 不 + X + (的)', [
    'This brushes aside a polite word: 什么谢不谢的.',
    'Ini menepis kata sopan: 什么谢不谢的.',
  ]),
  p(378, ['Silly not to: 不X白不X', 'Rugi kalau tidak: 不X白不X'], '不 + verb + 白 + 不 + verb', [
    'This says you would lose out if you missed the chance.',
    'Ini menyatakan rugi bila melewatkan kesempatan itu.',
  ]),
  p(379, ['However often, it\'s still…', 'Berkali-kali, tetap saja…'], 'verb + 来 + verb + 去，都是 / 就是 + …', [
    'After trying again and again, the result is always the same.',
    'Setelah dicoba berkali-kali, hasilnya selalu sama.',
  ]),
  p(380, ['Whatever … goes', 'Apa pun yang…, itu yang jadi'], 'subject + verb + 什么 + (就)是什么', [
    'This says what one person says or chooses is final.',
    'Ini menyatakan apa yang dikatakan atau dipilih seseorang menjadi keputusan.',
  ]),
  p(381, ['Several words before the verb', 'Beberapa keterangan sebelum kata kerja'], 'subject + time + purpose / manner + place + verb', [
    'When several adverbials stack up, time usually comes first and the place last before the verb.',
    'Bila beberapa keterangan bertumpuk, waktu biasanya paling depan dan tempat paling akhir sebelum kata kerja.',
  ], m('他在公园里每天早上跑步。', '他每天早上在公园里跑步。', 'Time goes before place.', 'Waktu ditaruh sebelum tempat.')),
  p(382, ['Must not: verb + 不得', 'Tidak boleh: kata kerja + 不得'], 'verb + 得 / 不得', [
    'Verb + 不得 means it must not or cannot be done: 开不得.',
    'Kata kerja + 不得 berarti tidak boleh atau tidak bisa dilakukan: 开不得.',
  ]),
  p(383, ['Extremely: 得不得了', 'Bukan main: 得不得了'], 'adjective / feeling verb + 得 + 不得了', [
    '得不得了 after an adjective or feeling means "extremely".',
    '得不得了 setelah kata sifat atau perasaan berarti "bukan main".',
  ]),
  p(384, ['Changes of state: 下来, 起来', 'Perubahan keadaan: 下来, 起来'], 'verb / adjective + 下来 / 下去 / 起来 / 过来', [
    '起来 shows something starting, 下来 calming or staying, 下去 continuing, and 过来 coming back to normal.',
    '起来 menunjukkan mulai, 下来 menjadi tenang atau tetap, 下去 berlanjut, dan 过来 kembali normal.',
  ]),
  p(385, ['So … that: 得 + verb phrase', 'Begitu … sampai: 得 + frasa kerja'], 'verb / adjective + 得 + verb phrase', [
    'A verb phrase after 得 shows the result of how much: 玩儿得忘了时间.',
    'Frasa kerja setelah 得 menunjukkan akibatnya: 玩儿得忘了时间.',
  ]),
  p(386, ['So … that: 得 + clause', 'Begitu … sampai: 得 + klausa'], 'verb / adjective + 得 + subject + predicate', [
    'A whole clause after 得 describes the result: 跑得全身是汗.',
    'Klausa lengkap setelah 得 menggambarkan akibatnya: 跑得全身是汗.',
  ]),
  p(387, ['So … that: 得 + set phrase', 'Begitu … sampai: 得 + ungkapan'], 'verb / adjective + 得 + set phrase', [
    'A four-character phrase after 得 paints a vivid result: 跑得上气不接下气.',
    'Ungkapan empat aksara setelah 得 melukiskan akibat dengan hidup: 跑得上气不接下气.',
  ]),
  p(388, ['To have (formal): 有着', 'Memiliki (formal): 有着'], 'subject + 有着 + abstract object', [
    '有着 is a written "to have", used with abstract things like history or meaning.',
    '有着 adalah "memiliki" dalam tulisan, untuk hal abstrak seperti sejarah atau makna.',
  ]),
  p(389, ['Written on, hung with: verb + 有', 'Tertulis, tergantung: kata kerja + 有'], 'place / thing + 写 / 挂 / 刻 + 有 + object', [
    'Verb + 有 says something is attached to or written on a place.',
    'Kata kerja + 有 menyatakan sesuatu melekat atau tertulis di suatu tempat.',
  ]),
  p(390, ['把 + 一 + verb', '把 + 一 + kata kerja'], 'subject + 把 + thing + 一 + verb，(就)…', [
    '一 before the verb in a 把 sentence shows a sudden quick action.',
    '一 sebelum kata kerja dalam kalimat 把 menunjukkan tindakan cepat dan tiba-tiba.',
  ]),
  p(391, ['把 + thing + verb + another object', '把 + benda + kata kerja + objek lain'], 'subject + 把 + thing 1 + verb + thing 2', [
    'This says what thing 1 was turned into or used for: 把存款都买车了.',
    'Ini menyatakan benda 1 diubah atau dipakai untuk apa: 把存款都买车了.',
  ]),
  p(392, ['Two verbs: cause, contrast, condition', 'Dua kata kerja: sebab, lawan, syarat'], 'subject + verb phrase 1 + verb phrase 2', [
    'Two verb phrases side by side can mean "because", "but" or "if", shown only by sense.',
    'Dua frasa kerja berdampingan bisa berarti "karena", "tetapi" atau "jika", hanya dari maknanya.',
  ]),
  p(393, ['Taller than me by a head', 'Lebih tinggi satu kepala'], 'A + adjective + B + amount', [
    'Without 比, the adjective can sit between A and B, followed by the amount: 他高我一头.',
    'Tanpa 比, kata sifat bisa di antara A dan B, diikuti jumlahnya: 他高我一头.',
  ]),
  p(394, ['Passive with 给', 'Pasif dengan 给'], 'thing + 被 / 叫 / 让 + person + 给 + verb + result', [
    '给 before the verb in a passive sentence adds a spoken, often unhappy tone.',
    '给 sebelum kata kerja dalam kalimat pasif menambah nada lisan, sering tidak senang.',
  ]),
  p(395, ['Then right away: 便', 'Lalu langsung: 便'], 'action 1，(subject) + 便 + action 2', [
    '便 links a second action that follows straight away, in writing.',
    '便 menghubungkan tindakan kedua yang langsung menyusul, dalam tulisan.',
  ]),
  p(396, ['Either… or…: 或是', 'Entah… atau…: 或是'], '或是 + A，或是 + B', [
    '或是…或是… lists alternatives, a little more formal than 或者.',
    '或是…或是… menyebut pilihan, sedikit lebih formal daripada 或者.',
  ]),
  p(397, ['Once…, then…: 一旦', 'Begitu…, maka…: 一旦'], '一旦 + condition，(subject) + 就 + result', [
    '一旦 says that once something happens, the result follows.',
    '一旦 menyatakan begitu sesuatu terjadi, akibatnya menyusul.',
  ]),
  p(398, ['If: 假如', 'Seandainya: 假如'], '假如 + condition，(就) + result', [
    '假如 is a formal "if".',
    '假如 adalah "jika" yang formal.',
  ]),
  p(399, ['In case: 万一', 'Kalau-kalau: 万一'], '万一 + bad case，(就) + plan', [
    '万一 talks about an unlikely, unwelcome case.',
    '万一 membicarakan kemungkinan kecil yang tidak diinginkan.',
  ]),
  p(400, ['Otherwise: 要不然', 'Kalau tidak: 要不然'], 'what to do，要不然 / 不然 + bad result', [
    '要不然 and 不然 are spoken "otherwise".',
    '要不然 dan 不然 adalah "kalau tidak" dalam percakapan.',
  ]),
  p(401, ['Therefore: 因而', 'Oleh sebab itu: 因而'], 'reason，因而 + result', [
    '因而 is a written "therefore".',
    '因而 adalah "oleh sebab itu" dalam tulisan.',
  ]),
  p(402, ['Which shows: 可见', 'Terlihat bahwa: 可见'], 'fact，可见 + conclusion', [
    '可见 draws a conclusion from the fact just given.',
    '可见 menarik kesimpulan dari fakta yang baru disebut.',
  ]),
  p(403, ['Even if: 哪怕', 'Biarpun: 哪怕'], '哪怕 + case，(subject) + 也 + result', [
    '哪怕…也… stresses you will still do it even in the hardest case.',
    '哪怕…也… menekankan tetap dilakukan walau dalam keadaan paling sulit.',
  ]),
  p(404, ['Far from…, instead…', 'Bukannya…, malah…'], 'subject + 不但不 / 不但没 + A，反而 + B', [
    '不但不…反而… says the opposite of what you expected happened.',
    '不但不…反而… menyatakan yang terjadi malah kebalikan dari harapan.',
  ]),
  p(405, ['It\'s not just…, you also…', 'Tidak cukup…, juga harus…'], '不是 + (光) + A + 就…，还 + B', [
    'This says A alone is not enough; B is needed too.',
    'Ini menyatakan A saja tidak cukup; B juga diperlukan.',
  ]),
  p(406, ['The reason is to…: 为的是', 'Tujuannya: 为的是'], 'action，为的是 + purpose', [
    '为的是 gives the purpose after the action.',
    '为的是 menyebut tujuan setelah tindakannya.',
  ]),
  p(407, ['Without A, no B', 'Tanpa A, tak ada B'], '没有 + A，(就) + 没有 + B', [
    'This says B depends completely on A.',
    'Ini menyatakan B sepenuhnya bergantung pada A.',
  ]),
  p(408, ['Not unless: 不…不…', 'Tidak akan… kalau tidak: 不…不…'], '不 + verb + 不 + result', [
    '不A不B means you will not get B without doing A: 不尝不知道.',
    '不A不B berarti tidak akan B tanpa melakukan A: 不尝不知道.',
  ]),
  p(409, ['However much…, still…', 'Seberapa pun…, tetap…'], '再 + adjective / verb…，也 + …', [
    '再…也… says the result does not change however far it goes.',
    '再…也… menyatakan hasilnya tidak berubah seberapa jauh pun.',
  ]),
];
