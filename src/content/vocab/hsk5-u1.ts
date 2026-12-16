import type { WordEntry } from '../types';

/**
 * HSK5_U1_WORDS are the 40 level-5 words of HSK 5 unit 1 (Rina takes the
 * Jakarta job), the sample unit of the text-centred HSK 5 format. Levels follow
 * the 2025 syllabus as listed in data/hsk-levels-2025.json.
 */
export const HSK5_U1_WORDS = {
  即将: { hanzi: '即将', pinyin: 'jíjiāng', level: 5, gloss: { en: 'about to; soon', id: 'akan segera' } },
  犹豫: { hanzi: '犹豫', pinyin: 'yóuyù', level: 5, gloss: { en: 'to hesitate', id: 'ragu-ragu' } },
  决心: { hanzi: '决心', pinyin: 'juéxīn', level: 5, gloss: { en: 'determination; to resolve', id: 'tekad; bertekad' } },
  前途: { hanzi: '前途', pinyin: 'qiántú', level: 5, gloss: { en: 'prospects; future (career)', id: 'masa depan (karier)' } },
  未来: { hanzi: '未来', pinyin: 'wèilái', level: 5, gloss: { en: 'the future', id: 'masa depan' } },
  挑战: { hanzi: '挑战', pinyin: 'tiǎozhàn', level: 5, gloss: { en: 'challenge; to challenge', id: 'tantangan; menantang' } },
  把握: { hanzi: '把握', pinyin: 'bǎwò', level: 5, gloss: { en: 'to seize; confidence of success', id: 'meraih; keyakinan berhasil' } },
  劝: { hanzi: '劝', pinyin: 'quàn', level: 5, gloss: { en: 'to urge; to advise', id: 'membujuk; menasihati' } },
  毕竟: { hanzi: '毕竟', pinyin: 'bìjìng', level: 5, gloss: { en: 'after all', id: 'bagaimanapun juga' } },
  勇气: { hanzi: '勇气', pinyin: 'yǒngqì', level: 5, gloss: { en: 'courage', id: 'keberanian' } },
  总部: { hanzi: '总部', pinyin: 'zǒngbù', level: 5, gloss: { en: 'headquarters', id: 'kantor pusat' } },
  合同: { hanzi: '合同', pinyin: 'hétóng', level: 5, gloss: { en: 'contract', id: 'kontrak' } },
  签: { hanzi: '签', pinyin: 'qiān', level: 5, gloss: { en: 'to sign', id: 'menandatangani' } },
  待遇: { hanzi: '待遇', pinyin: 'dàiyù', level: 5, gloss: { en: 'pay and benefits', id: 'gaji dan tunjangan' } },
  期待: { hanzi: '期待', pinyin: 'qīdài', level: 5, gloss: { en: 'to look forward to', id: 'menantikan' } },
  幸运: { hanzi: '幸运', pinyin: 'xìngyùn', level: 5, gloss: { en: 'lucky', id: 'beruntung' } },
  果然: { hanzi: '果然', pinyin: 'guǒrán', level: 5, gloss: { en: 'just as expected', id: 'ternyata benar' } },
  如今: { hanzi: '如今', pinyin: 'rújīn', level: 5, gloss: { en: 'nowadays; now', id: 'kini; sekarang' } },
  当年: { hanzi: '当年', pinyin: 'dāngnián', level: 5, gloss: { en: 'in those years; back then', id: 'dulu; pada tahun itu' } },
  曾经: { hanzi: '曾经', pinyin: 'céngjīng', level: 5, gloss: { en: 'once; at one time', id: 'pernah' } },
  告别: { hanzi: '告别', pinyin: 'gàobié', level: 5, gloss: { en: 'to say goodbye to', id: 'berpamitan' } },
  舍不得: { hanzi: '舍不得', pinyin: 'shěbude', level: 5, gloss: { en: 'to hate to part with', id: 'berat hati meninggalkan' } },
  珍惜: { hanzi: '珍惜', pinyin: 'zhēnxī', level: 5, gloss: { en: 'to treasure', id: 'menghargai' } },
  期间: { hanzi: '期间', pinyin: 'qījiān', level: 5, gloss: { en: 'period; during', id: 'selama; masa' } },
  收获: { hanzi: '收获', pinyin: 'shōuhuò', level: 5, gloss: { en: 'gains; to gain', id: 'hasil; memperoleh' } },
  成长: { hanzi: '成长', pinyin: 'chéngzhǎng', level: 5, gloss: { en: 'to grow up', id: 'tumbuh dewasa' } },
  渐渐: { hanzi: '渐渐', pinyin: 'jiànjiàn', level: 5, gloss: { en: 'gradually', id: 'perlahan-lahan' } },
  以来: { hanzi: '以来', pinyin: 'yǐlái', level: 5, gloss: { en: 'since', id: 'sejak' } },
  始终: { hanzi: '始终', pinyin: 'shǐzhōng', level: 5, gloss: { en: 'all along; always', id: 'selalu; sejak awal' } },
  记录: { hanzi: '记录', pinyin: 'jìlù', level: 5, gloss: { en: 'to record; record', id: 'mencatat; catatan' } },
  打包: { hanzi: '打包', pinyin: 'dǎbāo', level: 5, gloss: { en: 'to pack', id: 'berkemas' } },
  陌生: { hanzi: '陌生', pinyin: 'mòshēng', level: 5, gloss: { en: 'unfamiliar; strange', id: 'asing' } },
  故乡: { hanzi: '故乡', pinyin: 'gùxiāng', level: 5, gloss: { en: 'hometown', id: 'kampung halaman' } },
  亲人: { hanzi: '亲人', pinyin: 'qīnrén', level: 5, gloss: { en: 'family; loved ones', id: 'keluarga; orang terkasih' } },
  早已: { hanzi: '早已', pinyin: 'zǎoyǐ', level: 5, gloss: { en: 'long since', id: 'sudah lama' } },
  尽快: { hanzi: '尽快', pinyin: 'jǐnkuài', level: 5, gloss: { en: 'as soon as possible', id: 'secepatnya' } },
  立刻: { hanzi: '立刻', pinyin: 'lìkè', level: 5, gloss: { en: 'at once', id: 'segera' } },
  平静: { hanzi: '平静', pinyin: 'píngjìng', level: 5, gloss: { en: 'calm', id: 'tenang' } },
  遗憾: { hanzi: '遗憾', pinyin: 'yíhàn', level: 5, gloss: { en: 'regret; a pity', id: 'sayang sekali; penyesalan' } },
  一路顺风: { hanzi: '一路顺风', pinyin: 'yí lù shùn fēng', level: 5, gloss: { en: 'have a good trip', id: 'selamat jalan' } },
} as const satisfies Record<string, WordEntry>;
