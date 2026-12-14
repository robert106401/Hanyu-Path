import type { WordEntry } from '../types';

/**
 * HSK6_U24_WORDS are the 39 level-6 words of HSK 6 unit 24 (artificial
 * intelligence, the internet and data). Levels follow the 2025 syllabus as
 * listed in data/hsk-levels-2025.json.
 */
export const HSK6_U24_WORDS = {
  人工智能: {
    hanzi: '人工智能',
    pinyin: 'réngōng zhìnéng',
    level: 6,
    gloss: { en: 'artificial intelligence (AI)', id: 'kecerdasan buatan (AI)' },
  },
  智力: {
    hanzi: '智力',
    pinyin: 'zhìlì',
    level: 6,
    gloss: { en: 'intelligence; intellect', id: 'kecerdasan; daya pikir' },
  },
  识别: { hanzi: '识别', pinyin: 'shíbié', level: 6, gloss: { en: 'to recognise; to identify', id: 'mengenali' } },
  生成: {
    hanzi: '生成',
    pinyin: 'shēngchéng',
    level: 6,
    gloss: { en: 'to generate; to produce', id: 'menghasilkan; membuat' },
  },
  图像: { hanzi: '图像', pinyin: 'túxiàng', level: 6, gloss: { en: 'image; picture', id: 'gambar; citra' } },
  模拟: {
    hanzi: '模拟',
    pinyin: 'mónǐ',
    level: 6,
    gloss: { en: 'to simulate; to imitate', id: 'meniru; menyimulasikan' },
  },
  取代: {
    hanzi: '取代',
    pinyin: 'qǔdài',
    level: 6,
    gloss: { en: 'to replace; to take the place of', id: 'menggantikan' },
  },
  辅助: { hanzi: '辅助', pinyin: 'fǔzhù', level: 6, gloss: { en: 'to assist; auxiliary', id: 'membantu; pendukung' } },
  依赖: { hanzi: '依赖', pinyin: 'yīlài', level: 6, gloss: { en: 'to depend on; to rely on', id: 'bergantung pada' } },
  高手: { hanzi: '高手', pinyin: 'gāoshǒu', level: 6, gloss: { en: 'expert; master', id: 'ahli; jagoan' } },
  联网: {
    hanzi: '联网',
    pinyin: 'liánwǎng',
    level: 6,
    gloss: { en: 'to connect to the internet', id: 'terhubung ke internet' },
  },
  网: { hanzi: '网', pinyin: 'wǎng', level: 6, gloss: { en: 'net; web; the internet', id: 'jaring; internet' } },
  浏览器: { hanzi: '浏览器', pinyin: 'liúlǎnqì', level: 6, gloss: { en: 'web browser', id: 'peramban (browser)' } },
  链接: { hanzi: '链接', pinyin: 'liànjiē', level: 6, gloss: { en: 'link; to link', id: 'tautan; menautkan' } },
  点击: { hanzi: '点击', pinyin: 'diǎnjī', level: 6, gloss: { en: 'to click', id: 'mengeklik' } },
  流量: {
    hanzi: '流量',
    pinyin: 'liúliàng',
    level: 6,
    gloss: { en: 'data usage; traffic; flow', id: 'kuota data; lalu lintas' },
  },
  下线: {
    hanzi: '下线',
    pinyin: 'xiàxiàn',
    level: 6,
    gloss: { en: 'to go offline', id: 'luring; keluar dari jaringan' },
  },
  启动: {
    hanzi: '启动',
    pinyin: 'qǐdòng',
    level: 6,
    gloss: { en: 'to start; to launch', id: 'menyalakan; meluncurkan' },
  },
  开启: { hanzi: '开启', pinyin: 'kāiqǐ', level: 6, gloss: { en: 'to turn on; to open', id: 'menyalakan; membuka' } },
  提示: {
    hanzi: '提示',
    pinyin: 'tíshì',
    level: 6,
    gloss: { en: 'to prompt; hint; reminder', id: 'memberi petunjuk; petunjuk' },
  },
  传输: {
    hanzi: '传输',
    pinyin: 'chuánshū',
    level: 6,
    gloss: { en: 'to transmit; to transfer', id: 'mengirimkan; mentransfer' },
  },
  存储: { hanzi: '存储', pinyin: 'cúnchǔ', level: 6, gloss: { en: 'to store; storage', id: 'menyimpan; penyimpanan' } },
  输出: {
    hanzi: '输出',
    pinyin: 'shūchū',
    level: 6,
    gloss: { en: 'to output; to export', id: 'mengeluarkan; output' },
  },
  扫描: { hanzi: '扫描', pinyin: 'sǎomiáo', level: 6, gloss: { en: 'to scan', id: 'memindai' } },
  摄像头: {
    hanzi: '摄像头',
    pinyin: 'shèxiàngtóu',
    level: 6,
    gloss: { en: 'camera (on a phone or computer)', id: 'kamera (ponsel atau komputer)' },
  },
  实时: { hanzi: '实时', pinyin: 'shíshí', level: 6, gloss: { en: 'real-time', id: 'waktu nyata; langsung' } },
  远程: { hanzi: '远程', pinyin: 'yuǎnchéng', level: 6, gloss: { en: 'remote; long-distance', id: 'jarak jauh' } },
  通信: {
    hanzi: '通信',
    pinyin: 'tōngxìn',
    level: 6,
    gloss: { en: 'communication; to communicate', id: 'komunikasi; berkomunikasi' },
  },
  通讯: {
    hanzi: '通讯',
    pinyin: 'tōngxùn',
    level: 6,
    gloss: { en: 'communications; news report', id: 'komunikasi; kabar' },
  },
  通用: {
    hanzi: '通用',
    pinyin: 'tōngyòng',
    level: 6,
    gloss: { en: 'general; in common use', id: 'umum; dipakai secara luas' },
  },
  隐私: { hanzi: '隐私', pinyin: 'yǐnsī', level: 6, gloss: { en: 'privacy', id: 'privasi' } },
  漏洞: { hanzi: '漏洞', pinyin: 'lòudòng', level: 6, gloss: { en: 'loophole; bug (in software)', id: 'celah; bug' } },
  干扰: {
    hanzi: '干扰',
    pinyin: 'gānrǎo',
    level: 6,
    gloss: { en: 'to disturb; interference', id: 'mengganggu; gangguan' },
  },
  跟踪: { hanzi: '跟踪', pinyin: 'gēnzōng', level: 6, gloss: { en: 'to follow; to track', id: 'mengikuti; melacak' } },
  精准: { hanzi: '精准', pinyin: 'jīngzhǔn', level: 6, gloss: { en: 'accurate; precise', id: 'akurat; tepat' } },
  借助: {
    hanzi: '借助',
    pinyin: 'jièzhù',
    level: 6,
    gloss: { en: 'with the help of; to draw support from', id: 'dengan bantuan' },
  },
  扩展: { hanzi: '扩展', pinyin: 'kuòzhǎn', level: 6, gloss: { en: 'to expand; to extend', id: 'memperluas' } },
  数字化: {
    hanzi: '数字化',
    pinyin: 'shùzìhuà',
    level: 6,
    gloss: { en: 'digital; to digitise', id: 'digital; digitalisasi' },
  },
  得了: {
    hanzi: '得了',
    pinyin: 'déle',
    level: 6,
    gloss: { en: "that's enough; just … and be done", id: 'sudahlah; … saja' },
  },
} as const satisfies Record<string, WordEntry>;
