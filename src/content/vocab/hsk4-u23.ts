import type { WordEntry } from '../types';

/** HSK4_U23_WORDS is the vocabulary of HSK 4 unit 23 (a Chinese contest); every word is 2025 level 4. */
export const HSK4_U23_WORDS = {
  举办: { hanzi: '举办', pinyin: 'jǔbàn', level: 4, gloss: { en: 'to hold; to organise (an event)', id: 'menyelenggarakan' } },
  举行: { hanzi: '举行', pinyin: 'jǔxíng', level: 4, gloss: { en: 'to be held; to take place', id: 'diadakan; berlangsung' } },
  活动: { hanzi: '活动', pinyin: 'huódòng', level: 4, gloss: { en: 'activity; event', id: 'kegiatan; acara' } },
  报名: { hanzi: '报名', pinyin: 'bàomíng', level: 4, gloss: { en: 'to sign up; to register', id: 'mendaftar' } },
  期: { hanzi: '期', pinyin: 'qī', level: 4, gloss: { en: 'period; session; issue (of a magazine)', id: 'periode; angkatan; edisi (majalah)' } },
  举: { hanzi: '举', pinyin: 'jǔ', level: 4, gloss: { en: 'to raise; to lift (举手 raise your hand)', id: 'mengangkat (举手 angkat tangan)' } },
  为_wei2: { hanzi: '为', pinyin: 'wéi', level: 4, gloss: { en: 'as; to be (选……为…… choose … as …)', id: 'sebagai; menjadi (选……为…… memilih … sebagai …)' } },
  优秀: { hanzi: '优秀', pinyin: 'yōuxiù', level: 4, gloss: { en: 'excellent; outstanding', id: 'unggul; sangat baik' } },
  多数: { hanzi: '多数', pinyin: 'duōshù', level: 4, gloss: { en: 'majority; most', id: 'sebagian besar; mayoritas' } },
  少数: { hanzi: '少数', pinyin: 'shǎoshù', level: 4, gloss: { en: 'minority; a few', id: 'sebagian kecil; minoritas' } },
  加入: { hanzi: '加入', pinyin: 'jiārù', level: 4, gloss: { en: 'to join', id: 'bergabung' } },
  人数: { hanzi: '人数', pinyin: 'rénshù', level: 4, gloss: { en: 'number of people', id: 'jumlah orang' } },
  全部: { hanzi: '全部', pinyin: 'quánbù', level: 4, gloss: { en: 'all; whole; entirely', id: 'semua; seluruhnya' } },
  所有: { hanzi: '所有', pinyin: 'suǒyǒu', level: 4, gloss: { en: 'all; every', id: 'semua; segala' } },
  丰富: { hanzi: '丰富', pinyin: 'fēngfù', level: 4, gloss: { en: 'rich; varied; plentiful', id: 'kaya; beragam; melimpah' } },
  进入: { hanzi: '进入', pinyin: 'jìnrù', level: 4, gloss: { en: 'to enter; to get into', id: 'masuk; memasuki' } },
  入: { hanzi: '入', pinyin: 'rù', level: 4, gloss: { en: 'to enter; to go in', id: 'masuk' } },
  表现: { hanzi: '表现', pinyin: 'biǎoxiàn', level: 4, gloss: { en: 'to perform; to do (well or badly); performance', id: 'tampil; penampilan' } },
  不管: { hanzi: '不管', pinyin: 'bùguǎn', level: 4, gloss: { en: 'no matter (what, how …)', id: 'tidak peduli; apa pun' } },
  得意: { hanzi: '得意', pinyin: 'déyì', level: 4, gloss: { en: 'pleased with oneself; proud', id: 'bangga diri; puas' } },
  获得: { hanzi: '获得', pinyin: 'huòdé', level: 4, gloss: { en: 'to win; to obtain', id: 'memperoleh; meraih' } },
  取得: { hanzi: '取得', pinyin: 'qǔdé', level: 4, gloss: { en: 'to achieve; to gain', id: 'mencapai; meraih' } },
  成功: { hanzi: '成功', pinyin: 'chénggōng', level: 4, gloss: { en: 'success; successful', id: 'sukses; berhasil' } },
  成为: { hanzi: '成为', pinyin: 'chéngwéi', level: 4, gloss: { en: 'to become', id: 'menjadi' } },
} as const satisfies Record<string, WordEntry>;
