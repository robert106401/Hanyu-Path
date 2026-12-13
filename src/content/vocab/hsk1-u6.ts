import type { WordEntry } from '../types';

/** HSK1_U6_WORDS is the vocabulary of HSK 1 unit 6: transport, directions and asking the way. */
export const HSK1_U6_WORDS = {
  车: { hanzi: '车', pinyin: 'chē', level: 1, gloss: { en: 'vehicle; car', id: 'kendaraan; mobil' } },
  汽车: { hanzi: '汽车', pinyin: 'qìchē', level: 1, gloss: { en: 'car', id: 'mobil' } },
  火车: { hanzi: '火车', pinyin: 'huǒchē', level: 1, gloss: { en: 'train', id: 'kereta api' } },
  飞机: { hanzi: '飞机', pinyin: 'fēijī', level: 1, gloss: { en: 'plane', id: 'pesawat' } },
  坐: { hanzi: '坐', pinyin: 'zuò', level: 1, gloss: { en: 'to sit; to travel by', id: 'duduk; naik (kendaraan)' } },

  从: { hanzi: '从', pinyin: 'cóng', level: 1, gloss: { en: 'from', id: 'dari' } },
  到: { hanzi: '到', pinyin: 'dào', level: 1, gloss: { en: 'to; to arrive', id: 'ke; sampai' } },
  来: { hanzi: '来', pinyin: 'lái', level: 1, gloss: { en: 'to come', id: 'datang' } },
  开车: { hanzi: '开车', pinyin: 'kāi chē', level: 1, gloss: { en: 'to drive', id: 'menyetir mobil' } },
  打车: { hanzi: '打车', pinyin: 'dǎ chē', level: 1, gloss: { en: 'to take a taxi', id: 'naik taksi' } },
  机场: { hanzi: '机场', pinyin: 'jīchǎng', level: 1, gloss: { en: 'airport', id: 'bandara' } },

  怎么: { hanzi: '怎么', pinyin: 'zěnme', level: 1, gloss: { en: 'how', id: 'bagaimana' } },
  走: { hanzi: '走', pinyin: 'zǒu', level: 1, gloss: { en: 'to walk; to go', id: 'berjalan; pergi' } },
  走路: { hanzi: '走路', pinyin: 'zǒu lù', level: 1, gloss: { en: 'to walk; on foot', id: 'berjalan kaki' } },
  路: { hanzi: '路', pinyin: 'lù', level: 1, gloss: { en: 'road; way', id: 'jalan' } },
  车站: { hanzi: '车站', pinyin: 'chēzhàn', level: 1, gloss: { en: 'station; bus stop', id: 'stasiun; halte' } },
  站: { hanzi: '站', pinyin: 'zhàn', level: 1, gloss: { en: 'station; stop', id: 'stasiun; perhentian' } },

  车票: { hanzi: '车票', pinyin: 'chēpiào', level: 1, gloss: { en: 'ticket (train, bus)', id: 'tiket (kereta, bus)' } },
  上车: { hanzi: '上车', pinyin: 'shàng chē', level: 1, gloss: { en: 'to get on', id: 'naik (ke kendaraan)' } },
  下车: { hanzi: '下车', pinyin: 'xià chē', level: 1, gloss: { en: 'to get off', id: 'turun (dari kendaraan)' } },
  车上: { hanzi: '车上', pinyin: 'chē shang', level: 1, gloss: { en: 'on the train, bus or car', id: 'di dalam kendaraan' } },
  路上: { hanzi: '路上', pinyin: 'lù shang', level: 1, gloss: { en: 'on the way', id: 'di jalan' } },

  地图: { hanzi: '地图', pinyin: 'dìtú', level: 1, gloss: { en: 'map', id: 'peta' } },
  前边: { hanzi: '前边', pinyin: 'qiánbian', level: 1, gloss: { en: 'in front; ahead', id: 'depan' } },
  后边: { hanzi: '后边', pinyin: 'hòubian', level: 1, gloss: { en: 'behind', id: 'belakang' } },
  左边: { hanzi: '左边', pinyin: 'zuǒbian', level: 1, gloss: { en: 'left side', id: 'sebelah kiri' } },
  右边: { hanzi: '右边', pinyin: 'yòubian', level: 1, gloss: { en: 'right side', id: 'sebelah kanan' } },

  旁边: { hanzi: '旁边', pinyin: 'pángbiān', level: 1, gloss: { en: 'beside; next to', id: 'samping; sebelah' } },
  路口: { hanzi: '路口', pinyin: 'lùkǒu', level: 1, gloss: { en: 'crossroads', id: 'persimpangan' } },
  马路: { hanzi: '马路', pinyin: 'mǎlù', level: 1, gloss: { en: 'street', id: 'jalan raya' } },
  远: { hanzi: '远', pinyin: 'yuǎn', level: 1, gloss: { en: 'far', id: 'jauh' } },
} as const satisfies Record<string, WordEntry>;
