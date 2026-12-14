import type { WordEntry } from '../types';

/**
 * HSK6_U42_WORDS are the 31 level-6 words of HSK 6 unit 42 (dynasties and relics),
 * as data/hsk6-units-2025.json assigns them. Levels follow the 2025 syllabus
 * in data/hsk-levels-2025.json.
 */
export const HSK6_U42_WORDS = {
  朝代: { hanzi: '朝代', pinyin: 'cháodài', level: 6, gloss: { en: 'dynasty', id: 'dinasti' } },
  称作: { hanzi: '称作', pinyin: 'chēngzuò', level: 6, gloss: { en: 'to be called', id: 'disebut' } },
  瓷器: { hanzi: '瓷器', pinyin: 'cíqì', level: 6, gloss: { en: 'porcelain', id: 'porselen' } },
  公: { hanzi: '公', pinyin: 'gōng', level: 6, gloss: { en: 'public; male (animal)', id: 'umum; jantan' } },
  公元: { hanzi: '公元', pinyin: 'gōngyuán', level: 6, gloss: { en: 'AD; Common Era', id: 'Masehi' } },
  贵重: { hanzi: '贵重', pinyin: 'guìzhòng', level: 6, gloss: { en: 'valuable', id: 'berharga' } },
  国宝: { hanzi: '国宝', pinyin: 'guóbǎo', level: 6, gloss: { en: 'national treasure', id: 'pusaka nasional' } },
  痕迹: { hanzi: '痕迹', pinyin: 'hénjì', level: 6, gloss: { en: 'trace; mark', id: 'jejak; bekas' } },
  壶: { hanzi: '壶', pinyin: 'hú', level: 6, gloss: { en: 'pot; kettle', id: 'teko; ceret' } },
  还原: { hanzi: '还原', pinyin: 'huányuán', level: 6, gloss: { en: 'to restore (to an original state)', id: 'mengembalikan ke bentuk asli' } },
  剑: { hanzi: '剑', pinyin: 'jiàn', level: 6, gloss: { en: 'sword', id: 'pedang' } },
  鉴定: { hanzi: '鉴定', pinyin: 'jiàndìng', level: 6, gloss: { en: 'to appraise; to authenticate', id: 'menilai keaslian' } },
  箭: { hanzi: '箭', pinyin: 'jiàn', level: 6, gloss: { en: 'arrow', id: 'anak panah' } },
  精美: { hanzi: '精美', pinyin: 'jīngměi', level: 6, gloss: { en: 'exquisite', id: 'indah dan halus' } },
  考古: { hanzi: '考古', pinyin: 'kǎogǔ', level: 6, gloss: { en: 'archaeology', id: 'arkeologi' } },
  立: { hanzi: '立', pinyin: 'lì', level: 6, gloss: { en: 'to stand; to set up', id: 'berdiri; mendirikan' } },
  埋: { hanzi: '埋', pinyin: 'mái', level: 6, gloss: { en: 'to bury', id: 'mengubur' } },
  清: { hanzi: '清', pinyin: 'qīng', level: 6, gloss: { en: 'clear; Qing (dynasty)', id: 'jernih; (Dinasti) Qing' } },
  射: { hanzi: '射', pinyin: 'shè', level: 6, gloss: { en: 'to shoot', id: 'menembak; memanah' } },
  收藏: { hanzi: '收藏', pinyin: 'shōucáng', level: 6, gloss: { en: 'to collect; collection', id: 'mengoleksi; koleksi' } },
  铜: { hanzi: '铜', pinyin: 'tóng', level: 6, gloss: { en: 'copper; bronze', id: 'tembaga; perunggu' } },
  挖: { hanzi: '挖', pinyin: 'wā', level: 6, gloss: { en: 'to dig', id: 'menggali' } },
  文物: { hanzi: '文物', pinyin: 'wénwù', level: 6, gloss: { en: 'cultural relic', id: 'benda bersejarah' } },
  现存: { hanzi: '现存', pinyin: 'xiàncún', level: 6, gloss: { en: 'extant', id: 'yang masih ada' } },
  修复: { hanzi: '修复', pinyin: 'xiūfù', level: 6, gloss: { en: 'to restore; to repair', id: 'memulihkan; merestorasi' } },
  遗产: { hanzi: '遗产', pinyin: 'yíchǎn', level: 6, gloss: { en: 'heritage; inheritance', id: 'warisan' } },
  遗址: { hanzi: '遗址', pinyin: 'yízhǐ', level: 6, gloss: { en: 'ruins; site', id: 'situs reruntuhan' } },
  银: { hanzi: '银', pinyin: 'yín', level: 6, gloss: { en: 'silver', id: 'perak' } },
  珍珠: { hanzi: '珍珠', pinyin: 'zhēnzhū', level: 6, gloss: { en: 'pearl', id: 'mutiara' } },
  制: { hanzi: '制', pinyin: 'zhì', level: 6, gloss: { en: 'to make', id: 'membuat' } },
  珠宝: { hanzi: '珠宝', pinyin: 'zhūbǎo', level: 6, gloss: { en: 'jewellery', id: 'perhiasan' } },
} as const satisfies Record<string, WordEntry>;
