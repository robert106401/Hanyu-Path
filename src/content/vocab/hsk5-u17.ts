import type { WordEntry } from '../types';

/**
 * HSK5_U17_WORDS are the level-5 words of HSK 5 unit 17 (Hiring and training).
 * Levels follow the 2025 syllabus as listed in data/hsk-levels-2025.json.
 * Also defines 尽量 and 不然 (HSK 5 units 11 and 10) for grammar 347 and 400 until hsk5-all.ts lands.
 */
export const HSK5_U17_WORDS = {
  人才: { hanzi: '人才', pinyin: 'réncái', level: 5, gloss: { en: 'talent; talented person', id: 'orang berbakat; talenta' } },
  人力: { hanzi: '人力', pinyin: 'rénlì', level: 5, gloss: { en: 'manpower; human resources', id: 'tenaga kerja; SDM' } },
  聘请: { hanzi: '聘请', pinyin: 'pìnqǐng', level: 5, gloss: { en: 'to engage; to hire', id: 'merekrut; mengangkat' } },
  学历: { hanzi: '学历', pinyin: 'xuélì', level: 5, gloss: { en: 'education background', id: 'latar pendidikan' } },
  证书: { hanzi: '证书', pinyin: 'zhèngshū', level: 5, gloss: { en: 'certificate', id: 'sertifikat' } },
  资格: { hanzi: '资格', pinyin: 'zīgé', level: 5, gloss: { en: 'qualification', id: 'kualifikasi; syarat' } },
  具备: { hanzi: '具备', pinyin: 'jùbèi', level: 5, gloss: { en: 'to possess; to have', id: 'memiliki' } },
  简历: { hanzi: '简历', pinyin: 'jiǎnlì', level: 5, gloss: { en: 'résumé; CV', id: 'daftar riwayat hidup' } },
  职场: { hanzi: '职场', pinyin: 'zhíchǎng', level: 5, gloss: { en: 'the workplace', id: 'dunia kerja' } },
  本领: { hanzi: '本领', pinyin: 'běnlǐng', level: 5, gloss: { en: 'skill; ability', id: 'kemampuan' } },
  技能: { hanzi: '技能', pinyin: 'jìnéng', level: 5, gloss: { en: 'technical skill', id: 'keterampilan' } },
  熟练: { hanzi: '熟练', pinyin: 'shúliàn', level: 5, gloss: { en: 'skilled; practised', id: 'mahir; terampil' } },
  能干: { hanzi: '能干', pinyin: 'nénggàn', level: 5, gloss: { en: 'capable', id: 'cakap' } },
  出色: { hanzi: '出色', pinyin: 'chūsè', level: 5, gloss: { en: 'outstanding', id: 'cemerlang' } },
  突出: { hanzi: '突出', pinyin: 'tūchū', level: 5, gloss: { en: 'prominent; to stand out', id: 'menonjol' } },
  灵活: { hanzi: '灵活', pinyin: 'línghuó', level: 5, gloss: { en: 'flexible', id: 'fleksibel; luwes' } },
  长处: { hanzi: '长处', pinyin: 'chángchù', level: 5, gloss: { en: 'strong point', id: 'kelebihan' } },
  短处: { hanzi: '短处', pinyin: 'duǎnchù', level: 5, gloss: { en: 'weak point', id: 'kekurangan' } },
  员工: { hanzi: '员工', pinyin: 'yuángōng', level: 5, gloss: { en: 'employee', id: 'karyawan' } },
  职工: { hanzi: '职工', pinyin: 'zhígōng', level: 5, gloss: { en: 'staff; workers', id: 'pegawai; pekerja' } },
  新人: { hanzi: '新人', pinyin: 'xīnrén', level: 5, gloss: { en: 'newcomer', id: 'orang baru' } },
  秘书: { hanzi: '秘书', pinyin: 'mìshū', level: 5, gloss: { en: 'secretary', id: 'sekretaris' } },
  领导: { hanzi: '领导', pinyin: 'lǐngdǎo', level: 5, gloss: { en: 'leader; to lead', id: 'pemimpin; memimpin' } },
  副: { hanzi: '副', pinyin: 'fù', level: 5, gloss: { en: '(measure word for a pair or set)', id: '(kata penggolong untuk pasang/set)' } },
  担任: { hanzi: '担任', pinyin: 'dānrèn', level: 5, gloss: { en: 'to hold (a post)', id: 'menjabat' } },
  从事: { hanzi: '从事', pinyin: 'cóngshì', level: 5, gloss: { en: 'to be engaged in', id: 'bergerak di; menekuni' } },
  行业: { hanzi: '行业', pinyin: 'hángyè', level: 5, gloss: { en: 'industry; trade', id: 'bidang usaha; industri' } },
  培训: { hanzi: '培训', pinyin: 'péixùn', level: 5, gloss: { en: 'to train; training', id: 'melatih; pelatihan' } },
  提升: { hanzi: '提升', pinyin: 'tíshēng', level: 5, gloss: { en: 'to promote; to raise', id: 'mempromosikan; meningkatkan' } },
  领: { hanzi: '领', pinyin: 'lǐng', level: 5, gloss: { en: 'to receive; to collect', id: 'menerima; mengambil' } },
  凭: { hanzi: '凭', pinyin: 'píng', level: 5, gloss: { en: 'by; on the basis of', id: 'dengan (menunjukkan); berdasarkan' } },
  调: { hanzi: '调', pinyin: 'diào', level: 5, gloss: { en: 'to transfer (to another post)', id: 'memindahkan (tugas)' } },
  变动: { hanzi: '变动', pinyin: 'biàndòng', level: 5, gloss: { en: 'change', id: 'perubahan' } },
  辞职: { hanzi: '辞职', pinyin: 'cízhí', level: 5, gloss: { en: 'to resign', id: 'mengundurkan diri' } },
  离职: { hanzi: '离职', pinyin: 'lízhí', level: 5, gloss: { en: 'to leave one\'s job', id: 'keluar dari pekerjaan' } },
  尽量: { hanzi: '尽量', pinyin: 'jǐnliàng', level: 5, gloss: { en: 'as far as possible', id: 'sebisa mungkin' } },
  不然: { hanzi: '不然', pinyin: 'bùrán', level: 5, gloss: { en: 'otherwise', id: 'kalau tidak' } },
} satisfies Record<string, WordEntry>;
