import type { WordEntry } from './types';

/**
 * WORDS is the vocabulary used by the prototype, keyed by the word itself.
 * Levels follow the HSK 3.0 syllabus (2025); a teaching researcher should
 * confirm each tag against the official word list before release.
 */
export const WORDS = {
  你好: { hanzi: '你好', pinyin: 'nǐ hǎo', level: 1, gloss: { en: 'hello', id: 'halo' } },
  您: { hanzi: '您', pinyin: 'nín', level: 1, gloss: { en: 'you (polite)', id: 'Anda (sopan)' } },
  好: { hanzi: '好', pinyin: 'hǎo', level: 1, gloss: { en: 'good; well', id: 'baik' } },
  老师: { hanzi: '老师', pinyin: 'lǎoshī', level: 1, gloss: { en: 'teacher', id: 'guru' } },
  再见: { hanzi: '再见', pinyin: 'zàijiàn', level: 1, gloss: { en: 'goodbye', id: 'sampai jumpa' } },

  谢谢: { hanzi: '谢谢', pinyin: 'xièxie', level: 1, gloss: { en: 'thank you', id: 'terima kasih' } },
  不客气: { hanzi: '不客气', pinyin: 'bú kèqi', level: 1, gloss: { en: "you're welcome", id: 'sama-sama' } },
  对不起: { hanzi: '对不起', pinyin: 'duìbuqǐ', level: 1, gloss: { en: 'sorry', id: 'maaf' } },
  没关系: { hanzi: '没关系', pinyin: 'méi guānxi', level: 1, gloss: { en: "it's OK", id: 'tidak apa-apa' } },

  我: { hanzi: '我', pinyin: 'wǒ', level: 1, gloss: { en: 'I; me', id: 'saya' } },
  你: { hanzi: '你', pinyin: 'nǐ', level: 1, gloss: { en: 'you', id: 'kamu' } },
  叫: { hanzi: '叫', pinyin: 'jiào', level: 1, gloss: { en: 'to be called', id: 'bernama' } },
  什么: { hanzi: '什么', pinyin: 'shénme', level: 1, gloss: { en: 'what', id: 'apa' } },
  名字: { hanzi: '名字', pinyin: 'míngzi', level: 1, gloss: { en: 'name', id: 'nama' } },
  是: { hanzi: '是', pinyin: 'shì', level: 1, gloss: { en: 'to be (am/is/are)', id: 'adalah' } },
  吗: { hanzi: '吗', pinyin: 'ma', level: 1, gloss: { en: '(yes/no question)', id: '(partikel tanya)' } },
  呢: { hanzi: '呢', pinyin: 'ne', level: 1, gloss: { en: 'and …? (follow-up)', id: 'bagaimana dengan …?' } },

  学生: { hanzi: '学生', pinyin: 'xuésheng', level: 1, gloss: { en: 'student', id: 'pelajar' } },
  人: { hanzi: '人', pinyin: 'rén', level: 1, gloss: { en: 'person', id: 'orang' } },
  中国: { hanzi: '中国', pinyin: 'Zhōngguó', level: 1, gloss: { en: 'China', id: 'Tiongkok' } },
  不: { hanzi: '不', pinyin: 'bù', level: 1, gloss: { en: 'not', id: 'tidak' } },
  也: { hanzi: '也', pinyin: 'yě', level: 1, gloss: { en: 'also; too', id: 'juga' } },
  很: { hanzi: '很', pinyin: 'hěn', level: 1, gloss: { en: 'very', id: 'sangat' } },
  高兴: { hanzi: '高兴', pinyin: 'gāoxìng', level: 1, gloss: { en: 'glad; happy', id: 'senang' } },
  认识: { hanzi: '认识', pinyin: 'rènshi', level: 1, gloss: { en: 'to get to know', id: 'kenal' } },

  一: { hanzi: '一', pinyin: 'yī', level: 1, gloss: { en: 'one', id: 'satu' } },
  二: { hanzi: '二', pinyin: 'èr', level: 1, gloss: { en: 'two', id: 'dua' } },
  三: { hanzi: '三', pinyin: 'sān', level: 1, gloss: { en: 'three', id: 'tiga' } },
  四: { hanzi: '四', pinyin: 'sì', level: 1, gloss: { en: 'four', id: 'empat' } },
  五: { hanzi: '五', pinyin: 'wǔ', level: 1, gloss: { en: 'five', id: 'lima' } },
  六: { hanzi: '六', pinyin: 'liù', level: 1, gloss: { en: 'six', id: 'enam' } },
  七: { hanzi: '七', pinyin: 'qī', level: 1, gloss: { en: 'seven', id: 'tujuh' } },
  八: { hanzi: '八', pinyin: 'bā', level: 1, gloss: { en: 'eight', id: 'delapan' } },
  九: { hanzi: '九', pinyin: 'jiǔ', level: 1, gloss: { en: 'nine', id: 'sembilan' } },
  十: { hanzi: '十', pinyin: 'shí', level: 1, gloss: { en: 'ten', id: 'sepuluh' } },
  几: { hanzi: '几', pinyin: 'jǐ', level: 1, gloss: { en: 'how many (small number)', id: 'berapa' } },
  岁: { hanzi: '岁', pinyin: 'suì', level: 1, gloss: { en: 'years old', id: 'tahun (umur)' } },
  今年: { hanzi: '今年', pinyin: 'jīnnián', level: 1, gloss: { en: 'this year', id: 'tahun ini' } },
  多大: { hanzi: '多大', pinyin: 'duō dà', level: 1, gloss: { en: 'how old', id: 'umur berapa' } },
  他: { hanzi: '他', pinyin: 'tā', level: 1, gloss: { en: 'he; him', id: 'dia (laki-laki)' } },
  她: { hanzi: '她', pinyin: 'tā', level: 1, gloss: { en: 'she; her', id: 'dia (perempuan)' } },
  有: { hanzi: '有', pinyin: 'yǒu', level: 1, gloss: { en: 'to have', id: 'punya' } },
  没有: { hanzi: '没有', pinyin: 'méiyǒu', level: 1, gloss: { en: 'to not have', id: 'tidak punya' } },
  个: { hanzi: '个', pinyin: 'gè', level: 1, gloss: { en: '(measure word)', id: '(kata bilangan)' } },
  两: { hanzi: '两', pinyin: 'liǎng', level: 1, gloss: { en: 'two (before a measure word)', id: 'dua (sebelum kata bilangan)' } },
  哥哥: { hanzi: '哥哥', pinyin: 'gēge', level: 1, gloss: { en: 'older brother', id: 'kakak laki-laki' } },
  妹妹: { hanzi: '妹妹', pinyin: 'mèimei', level: 1, gloss: { en: 'younger sister', id: 'adik perempuan' } },

  月: { hanzi: '月', pinyin: 'yuè', level: 1, gloss: { en: 'month', id: 'bulan' } },
  号: { hanzi: '号', pinyin: 'hào', level: 1, gloss: { en: 'day of the month', id: 'tanggal' } },
  今天: { hanzi: '今天', pinyin: 'jīntiān', level: 1, gloss: { en: 'today', id: 'hari ini' } },
  明天: { hanzi: '明天', pinyin: 'míngtiān', level: 1, gloss: { en: 'tomorrow', id: 'besok' } },
  昨天: { hanzi: '昨天', pinyin: 'zuótiān', level: 1, gloss: { en: 'yesterday', id: 'kemarin' } },
  星期: { hanzi: '星期', pinyin: 'xīngqī', level: 1, gloss: { en: 'week', id: 'minggu (pekan)' } },
  星期天: { hanzi: '星期天', pinyin: 'xīngqītiān', level: 1, gloss: { en: 'Sunday', id: 'hari Minggu' } },
  的: { hanzi: '的', pinyin: 'de', level: 1, gloss: { en: "'s (belonging to)", id: '(penanda milik)' } },
  生日: { hanzi: '生日', pinyin: 'shēngrì', level: 1, gloss: { en: 'birthday', id: 'ulang tahun' } },
  现在: { hanzi: '现在', pinyin: 'xiànzài', level: 1, gloss: { en: 'now', id: 'sekarang' } },
  点: { hanzi: '点', pinyin: 'diǎn', level: 1, gloss: { en: "o'clock", id: 'pukul' } },
  半: { hanzi: '半', pinyin: 'bàn', level: 1, gloss: { en: 'half', id: 'setengah' } },
  分: { hanzi: '分', pinyin: 'fēn', level: 1, gloss: { en: 'minute', id: 'menit' } },
  上午: { hanzi: '上午', pinyin: 'shàngwǔ', level: 1, gloss: { en: 'morning (a.m.)', id: 'pagi' } },
  下午: { hanzi: '下午', pinyin: 'xiàwǔ', level: 1, gloss: { en: 'afternoon', id: 'siang; sore' } },
  去: { hanzi: '去', pinyin: 'qù', level: 1, gloss: { en: 'to go', id: 'pergi' } },
  学校: { hanzi: '学校', pinyin: 'xuéxiào', level: 1, gloss: { en: 'school', id: 'sekolah' } },
  上课: { hanzi: '上课', pinyin: 'shàng kè', level: 1, gloss: { en: 'to have class', id: 'mengikuti pelajaran' } },

  家: { hanzi: '家', pinyin: 'jiā', level: 1, gloss: { en: 'home; family', id: 'rumah; keluarga' } },
  爸爸: { hanzi: '爸爸', pinyin: 'bàba', level: 1, gloss: { en: 'dad', id: 'ayah' } },
  妈妈: { hanzi: '妈妈', pinyin: 'māma', level: 1, gloss: { en: 'mum', id: 'ibu' } },
  和: { hanzi: '和', pinyin: 'hé', level: 1, gloss: { en: 'and', id: 'dan' } },
  口: {
    hanzi: '口',
    pinyin: 'kǒu',
    level: 1,
    gloss: { en: '(measure word for family members)', id: '(kata bilangan anggota keluarga)' },
  },
  姐姐: { hanzi: '姐姐', pinyin: 'jiějie', level: 1, gloss: { en: 'older sister', id: 'kakak perempuan' } },
  弟弟: { hanzi: '弟弟', pinyin: 'dìdi', level: 1, gloss: { en: 'younger brother', id: 'adik laki-laki' } },
  都: { hanzi: '都', pinyin: 'dōu', level: 1, gloss: { en: 'all; both', id: 'semua' } },
  大: { hanzi: '大', pinyin: 'dà', level: 1, gloss: { en: 'big; older', id: 'besar' } },
  小: { hanzi: '小', pinyin: 'xiǎo', level: 1, gloss: { en: 'small; young', id: 'kecil' } },
  住: { hanzi: '住', pinyin: 'zhù', level: 1, gloss: { en: 'to live (somewhere)', id: 'tinggal' } },
  在: { hanzi: '在', pinyin: 'zài', level: 1, gloss: { en: 'in; at', id: 'di' } },
  哪儿: { hanzi: '哪儿', pinyin: 'nǎr', level: 1, gloss: { en: 'where', id: 'di mana' } },
  这: { hanzi: '这', pinyin: 'zhè', level: 1, gloss: { en: 'this', id: 'ini' } },
  那: { hanzi: '那', pinyin: 'nà', level: 1, gloss: { en: 'that', id: 'itu' } },
  工作: { hanzi: '工作', pinyin: 'gōngzuò', level: 1, gloss: { en: 'job; to work', id: 'pekerjaan; bekerja' } },
  做: { hanzi: '做', pinyin: 'zuò', level: 1, gloss: { en: 'to do', id: 'melakukan' } },
  医生: { hanzi: '医生', pinyin: 'yīshēng', level: 1, gloss: { en: 'doctor', id: 'dokter' } },
  朋友: { hanzi: '朋友', pinyin: 'péngyou', level: 1, gloss: { en: 'friend', id: 'teman' } },

  雅加达: { hanzi: '雅加达', pinyin: 'Yǎjiādá', level: 1, proper: true, gloss: { en: 'Jakarta', id: 'Jakarta' } },
  印度尼西亚: {
    hanzi: '印度尼西亚',
    pinyin: 'Yìndùníxīyà',
    level: 1,
    proper: true,
    gloss: { en: 'Indonesia', id: 'Indonesia' },
  },
  丽娜: { hanzi: '丽娜', pinyin: 'Lìnà', level: 1, proper: true, gloss: { en: 'Rina (name)', id: 'Rina (nama)' } },
  李明: { hanzi: '李明', pinyin: 'Lǐ Míng', level: 1, proper: true, gloss: { en: 'Li Ming (name)', id: 'Li Ming (nama)' } },
} as const satisfies Record<string, WordEntry>;

/** WordId is any key of the vocabulary list, checked at compile time. */
export type WordId = keyof typeof WORDS;

/** getWord returns a word entry widened to the shared WordEntry shape. */
export const getWord = (id: WordId): WordEntry => WORDS[id];
