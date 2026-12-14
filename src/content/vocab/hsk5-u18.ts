import type { WordEntry } from '../types';

/**
 * HSK5_U18_WORDS are the level-5 words of HSK 5 unit 18 (Import and export).
 * Levels follow the 2025 syllabus as listed in data/hsk-levels-2025.json.
 * Also defines 替, 同 and 较 (HSK 5 units 3 and 5) for grammar 353 until hsk5-all.ts lands.
 */
export const HSK5_U18_WORDS = {
  进口: { hanzi: '进口', pinyin: 'jìnkǒu', level: 5, gloss: { en: 'to import', id: 'mengimpor' } },
  买卖: { hanzi: '买卖', pinyin: 'mǎimai', level: 5, gloss: { en: 'business; buying and selling', id: 'jual beli; dagang' } },
  交易: { hanzi: '交易', pinyin: 'jiāoyì', level: 5, gloss: { en: 'deal; to trade', id: 'transaksi; bertransaksi' } },
  商人: { hanzi: '商人', pinyin: 'shāngrén', level: 5, gloss: { en: 'merchant; businessperson', id: 'pedagang; pebisnis' } },
  商务: { hanzi: '商务', pinyin: 'shāngwù', level: 5, gloss: { en: 'business affairs', id: 'urusan bisnis' } },
  客户: { hanzi: '客户', pinyin: 'kèhù', level: 5, gloss: { en: 'client; customer', id: 'klien; pelanggan' } },
  业务: { hanzi: '业务', pinyin: 'yèwù', level: 5, gloss: { en: 'line of business; work', id: 'bidang usaha; urusan kerja' } },
  中介: { hanzi: '中介', pinyin: 'zhōngjiè', level: 5, gloss: { en: 'agent; agency', id: 'perantara; agen' } },
  货物: { hanzi: '货物', pinyin: 'huòwù', level: 5, gloss: { en: 'goods', id: 'barang' } },
  生产: { hanzi: '生产', pinyin: 'shēngchǎn', level: 5, gloss: { en: 'to produce', id: 'memproduksi' } },
  产: { hanzi: '产', pinyin: 'chǎn', level: 5, gloss: { en: 'to produce (of a place)', id: 'menghasilkan (dari suatu daerah)' } },
  产量: { hanzi: '产量', pinyin: 'chǎnliàng', level: 5, gloss: { en: 'output; yield', id: 'hasil produksi' } },
  产业: { hanzi: '产业', pinyin: 'chǎnyè', level: 5, gloss: { en: 'industry', id: 'sektor industri' } },
  工业: { hanzi: '工业', pinyin: 'gōngyè', level: 5, gloss: { en: 'industry (manufacturing)', id: 'industri (manufaktur)' } },
  加工: { hanzi: '加工', pinyin: 'jiāgōng', level: 5, gloss: { en: 'to process', id: 'mengolah' } },
  大批: { hanzi: '大批', pinyin: 'dàpī', level: 5, gloss: { en: 'a large quantity of', id: 'sejumlah besar' } },
  吨: { hanzi: '吨', pinyin: 'dūn', level: 5, gloss: { en: 'ton', id: 'ton' } },
  单一: { hanzi: '单一', pinyin: 'dānyī', level: 5, gloss: { en: 'single; sole', id: 'tunggal; satu jenis' } },
  成本: { hanzi: '成本', pinyin: 'chéngběn', level: 5, gloss: { en: 'cost', id: 'biaya produksi; modal' } },
  售价: { hanzi: '售价', pinyin: 'shòujià', level: 5, gloss: { en: 'selling price', id: 'harga jual' } },
  税: { hanzi: '税', pinyin: 'shuì', level: 5, gloss: { en: 'tax', id: 'pajak' } },
  汇率: { hanzi: '汇率', pinyin: 'huìlǜ', level: 5, gloss: { en: 'exchange rate', id: 'nilai tukar' } },
  人民币: { hanzi: '人民币', pinyin: 'rénmínbì', level: 5, gloss: { en: 'renminbi (RMB)', id: 'renminbi' } },
  黄金: { hanzi: '黄金', pinyin: 'huángjīn', level: 5, gloss: { en: 'gold', id: 'emas' } },
  存款: { hanzi: '存款', pinyin: 'cúnkuǎn', level: 5, gloss: { en: 'savings; bank deposit', id: 'tabungan; simpanan' } },
  账户: { hanzi: '账户', pinyin: 'zhànghù', level: 5, gloss: { en: 'account', id: 'rekening' } },
  库: { hanzi: '库', pinyin: 'kù', level: 5, gloss: { en: 'storehouse', id: 'gudang' } },
  运: { hanzi: '运', pinyin: 'yùn', level: 5, gloss: { en: 'to transport', id: 'mengangkut' } },
  运输: { hanzi: '运输', pinyin: 'yùnshū', level: 5, gloss: { en: 'transport', id: 'transportasi; pengangkutan' } },
  海关: { hanzi: '海关', pinyin: 'hǎiguān', level: 5, gloss: { en: 'customs', id: 'bea cukai' } },
  欧洲: { hanzi: '欧洲', pinyin: 'Ōuzhōu', level: 5, gloss: { en: 'Europe', id: 'Eropa' } },
  需求: { hanzi: '需求', pinyin: 'xūqiú', level: 5, gloss: { en: 'demand', id: 'permintaan' } },
  形势: { hanzi: '形势', pinyin: 'xíngshì', level: 5, gloss: { en: 'situation', id: 'situasi' } },
  优势: { hanzi: '优势', pinyin: 'yōushì', level: 5, gloss: { en: 'advantage', id: 'keunggulan' } },
  引进: { hanzi: '引进', pinyin: 'yǐnjìn', level: 5, gloss: { en: 'to bring in; to introduce', id: 'mendatangkan' } },
  繁荣: { hanzi: '繁荣', pinyin: 'fánróng', level: 5, gloss: { en: 'prosperous', id: 'makmur' } },
  据: { hanzi: '据', pinyin: 'jù', level: 5, gloss: { en: 'according to', id: 'menurut' } },
  替: { hanzi: '替', pinyin: 'tì', level: 5, gloss: { en: 'for; on behalf of', id: 'untuk; menggantikan' } },
  同: { hanzi: '同', pinyin: 'tóng', level: 5, gloss: { en: 'with; and', id: 'dengan; dan' } },
  较: { hanzi: '较', pinyin: 'jiào', level: 5, gloss: { en: 'compared with; relatively', id: 'dibanding; relatif' } },
} satisfies Record<string, WordEntry>;
