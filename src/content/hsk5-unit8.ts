import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/** CITIES is the text "Getting around two cities". */
const CITIES: Passage = {
  title: { en: 'Getting around two cities', id: 'Bepergian di dua kota' },
  lines: [
    {
      sentence: say(
        [
          '在',
          '北京',
          '和',
          '雅加达',
          '都',
          '生活',
          '过_guo',
          '以后',
          '，',
          '我',
          '发现',
          '两',
          '个',
          '城市',
          '的',
          '出行',
          '很',
          '不',
          '一样',
          '。',
        ],
        'Having lived in both Beijing and Jakarta, I found getting around the two cities very different.',
        'Setelah tinggal di Beijing dan Jakarta, aku sadar cara bepergian di dua kota itu sangat berbeda.',
      ),
    },
    {
      sentence: say(
        ['北京', '的', '地铁', '早', '雅加达', '几', '十', '年', '，', '路线', '又', '多', '又', '方便', '。'],
        "Beijing's metro is decades older than Jakarta's, with many convenient lines.",
        'MRT Beijing beberapa puluh tahun lebih awal daripada Jakarta, jalurnya banyak dan praktis.',
      ),
    },
    {
      sentence: say(
        ['在', '北京', '，', '很', '多', '人', '坐', '地铁', '上班', '，', '车厢', '里', '常常', '很', '挤', '。'],
        'In Beijing many people take the metro to work, and the carriages are often crowded.',
        'Di Beijing banyak orang naik MRT ke kantor, dan gerbongnya sering penuh sesak.',
      ),
    },
    {
      sentence: say(
        ['在', '雅加达', '，', '很', '多', '人', '开车', '或者', '骑', '电动车', '。'],
        'In Jakarta many people drive or ride electric scooters.',
        'Di Jakarta banyak orang menyetir atau naik motor listrik.',
      ),
    },
    {
      sentence: say(
        ['雅加达', '的', '路', '常常', '堵', '，', '开', '着', '开', '着', '车', '就', '停', '下来', '了', '。'],
        "Jakarta's roads are often jammed; you're driving along and then you stop.",
        'Jalanan Jakarta sering macet; sedang menyetir, tiba-tiba berhenti.',
      ),
    },
    {
      sentence: say(
        ['为了', '不', '堵车', '，', '有的', '司机', '会', '绕', '很', '远', '的', '路', '。'],
        'To avoid traffic, some drivers take a long way round.',
        'Supaya tidak macet, ada sopir yang memutar jauh.',
      ),
    },
    {
      sentence: say(
        [
          '两',
          '个',
          '城市',
          '的',
          '交通',
          '规定',
          '也',
          '不',
          '一样',
          '，',
          '北京',
          '的',
          '车',
          '在',
          '右边',
          '行驶',
          '，',
          '雅加达',
          '的',
          '车',
          '在',
          '左边',
          '行驶',
          '。',
        ],
        'Traffic rules differ too: in Beijing cars drive on the right, in Jakarta on the left.',
        'Aturan lalu lintas juga berbeda: di Beijing mobil berjalan di kanan, di Jakarta di kiri.',
      ),
    },
    {
      sentence: say(
        ['不管', '在', '哪儿', '，', '开车', '都', '要', '用', '好', '安全带', '，', '不', '能', '超速', '。'],
        'Wherever you are, you must wear a seat belt and not speed.',
        'Di mana pun, menyetir harus memakai sabuk pengaman dan tidak boleh ngebut.',
      ),
    },
    {
      sentence: say(
        ['违反', '交通', '规定', '不但', '会', '被', '罚款', '，', '还', '可能', '发生', '事故', '。'],
        'Breaking traffic rules can get you fined and can cause accidents.',
        'Melanggar aturan lalu lintas bisa didenda dan bisa menyebabkan kecelakaan.',
      ),
    },
    {
      sentence: say(
        [
          '如果',
          '要',
          '去',
          '别的',
          '城市',
          '，',
          '北京',
          '人',
          '常常',
          '坐',
          '火车',
          '，',
          '雅加达',
          '人',
          '常常',
          '坐',
          '飞机',
          '。',
        ],
        'To go to another city, people in Beijing often take the train, people in Jakarta often fly.',
        'Untuk ke kota lain, orang Beijing sering naik kereta, orang Jakarta sering naik pesawat.',
      ),
    },
    {
      sentence: say(
        ['印度尼西亚', '很', '多', '城市', '之间', '隔', '着', '海', '，', '坐', '飞机', '最', '快', '。'],
        'Many Indonesian cities are separated by sea, so flying is fastest.',
        'Banyak kota di Indonesia dipisahkan laut, jadi naik pesawat paling cepat.',
      ),
    },
    {
      sentence: say(
        [
          '我',
          '觉得',
          '，',
          '每',
          '个',
          '城市',
          '都',
          '有',
          '自己',
          '的',
          '出行',
          '方式',
          '，',
          '没有',
          '哪个',
          '更',
          '好',
          '。',
        ],
        'I think every city has its own way of getting around, and neither is better.',
        'Menurutku setiap kota punya cara bepergiannya sendiri, tidak ada yang lebih baik.',
      ),
    },
  ],
};

/** AGENCY is the text "At the travel agency". */
const AGENCY: Passage = {
  title: { en: 'At the travel agency', id: 'Di agen perjalanan' },
  lines: [
    {
      speaker: Character.Staff,
      sentence: say(
        ['您', '好', '，', '欢迎', '来', '我们', '旅行社', '。', '您', '想', '去', '哪儿', '？'],
        'Hello, welcome to our travel agency. Where would you like to go?',
        'Halo, selamat datang di agen perjalanan kami. Mau ke mana?',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['我', '想', '下', '个', '月', '去', '北京', '，', '往返', '的', '机票', '还', '有', '吗', '？'],
        "I'd like to go to Beijing next month. Are there still return tickets?",
        'Saya ingin ke Beijing bulan depan. Masih ada tiket pulang-pergi?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['有', '，', '上午', '的', '飞机', '八', '点', '出发', '，', '飞行', '时间', '七', '个', '小时', '。'],
        'Yes. The morning flight leaves at eight and the flight takes seven hours.',
        'Ada. Pesawat pagi berangkat jam delapan, lama terbang tujuh jam.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['好', '，', '我', '预订', '两', '张', '。', '我们', '打算', '在', '那儿', '停留', '四', '天', '。'],
        "Good, I'll book two. We plan to stay there four days.",
        'Baik, saya pesan dua. Kami berencana tinggal di sana empat hari.',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['这', '是', '我们', '安排', '的', '行程', '，', '第', '一', '天', '到达', '以后', '先', '去', '长城', '。'],
        "Here's the itinerary: on the first day, after you arrive, you go to the Great Wall.",
        'Ini rencana perjalanannya: hari pertama setelah tiba langsung ke Tembok Besar.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['酒店', '距', '天安门', '远', '吗', '？'],
        'Is the hotel far from Tiananmen?',
        'Hotelnya jauh dari Tiananmen?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        ['不', '远', '，', '步行', '十', '分钟', '就', '到', '了', '。'],
        "No, it's a ten-minute walk.",
        'Tidak, jalan kaki sepuluh menit.',
      ),
    },
    {
      speaker: Character.Rina,
      sentence: say(
        ['太', '好', '了', '！', '最后', '一', '天', '几', '点', '返回', '？'],
        'Great! What time do we fly back on the last day?',
        'Bagus! Hari terakhir pulang jam berapa?',
      ),
    },
    {
      speaker: Character.Staff,
      sentence: say(
        [
          '晚上',
          '七',
          '点',
          '的',
          '飞机',
          '，',
          '随后',
          '有',
          '车',
          '送',
          '您',
          '回',
          '家',
          '。',
          '祝',
          '您',
          '一路顺风',
          '！',
        ],
        'The flight is at seven in the evening, and then a car takes you home. Have a good trip!',
        'Pesawat jam tujuh malam, lalu ada mobil yang mengantar pulang. Selamat jalan!',
      ),
    },
  ],
};

/** LOST is the text "Lost on the way". */
const LOST: Passage = {
  title: { en: 'Lost on the way', id: 'Tersesat di jalan' },
  lines: [
    {
      sentence: say(
        ['上', '个', '周末', '，', '丽娜', '开车', '前往', '一', '个', '朋友', '家', '。'],
        'Last weekend Rina drove to a friend’s home.',
        'Akhir pekan lalu Rina menyetir ke rumah seorang teman.',
      ),
    },
    {
      sentence: say(
        ['路上', '非常', '堵', '，', '她', '只好', '换', '了', '一', '条', '路线', '。'],
        'The road was very jammed, so she had to change route.',
        'Jalanan sangat macet, jadi dia terpaksa ganti rute.',
      ),
    },
    {
      sentence: say(
        ['开', '着', '开', '着', '，', '她', '发现', '自己', '迷路', '了', '。'],
        'As she drove along, she realised she was lost.',
        'Sedang menyetir, dia sadar dirinya tersesat.',
      ),
    },
    {
      sentence: say(
        ['她', '把', '车', '停', '在', '路边', '，', '问', '了', '一', '个', '行人', '。'],
        'She pulled over and asked a passer-by.',
        'Dia menepikan mobil dan bertanya kepada pejalan kaki.',
      ),
    },
    {
      sentence: say(
        ['行人', '告诉', '她', '一直', '往', '前', '开', '，', '到', '了', '路口', '往', '右', '弯', '。'],
        'The passer-by told her to drive straight on and turn right at the junction.',
        'Pejalan kaki itu bilang lurus terus, sampai persimpangan belok kanan.',
      ),
    },
  ],
};

/**
 * HSK5_UNIT8 compares getting around Beijing and Jakarta: metro, traffic jams,
 * electric scooters, road rules and trips by train and plane. The main text is a
 * comparison essay for Rina's column; it uses 2025 levels 1–4, HSK 5 units 1–7
 * and this unit's level-5 words only.
 * Grammar: 〔五级 361〕 A着A着 and 〔五级 393〕 A + 形容词 + B + 数量补语. All text is original.
 */
export const HSK5_UNIT8: Unit = {
  id: 'hsk5-u8',
  level: 5,
  title: { en: 'Getting around', id: 'Bepergian' },
  scene: {
    en: 'Rina compares getting around Beijing and Jakarta and plans a trip',
    id: 'Rina membandingkan cara bepergian di Beijing dan Jakarta serta merencanakan perjalanan',
  },
  goal: {
    en: 'I can compare ways of getting around, talk about road rules and plan a trip.',
    id: 'Saya bisa membandingkan cara bepergian, membicarakan aturan lalu lintas, dan merencanakan perjalanan.',
  },
  emblem: '行程',
  lessons: [
    {
      id: 'hsk5-u8-l1',
      title: { en: 'On the road', id: 'Di jalan raya' },
      teaches: ['驾驶', '驾照', '车主', '汽油', '电动', '堵', '挤', '绕', '弯', '直', '顺', '安全带'],
      exercises: [
        {
          kind: K.NewWord,
          word: '驾驶',
          example: say(
            ['开车', '的', '时候', '要', '注意', '安全', '驾驶', '。'],
            'When you drive, you must drive safely.',
            'Saat menyetir harus mengemudi dengan aman.',
          ),
        },
        {
          kind: K.NewWord,
          word: '驾照',
          example: say(
            ['她', '去年', '考', '了', '驾照', '。'],
            'She got her driving licence last year.',
            'Dia mendapat SIM tahun lalu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '车主',
          example: say(
            ['这', '辆', '车', '的', '车主', '是', '我', '的', '同事', '。'],
            'The owner of this car is my colleague.',
            'Pemilik mobil ini rekanku.',
          ),
        },
        { kind: K.ChooseMeaning, word: '驾照', options: ['护照', '地图', '驾照'] },
        {
          kind: K.NewWord,
          word: '汽油',
          example: say(
            ['最近', '汽油', '又', '涨价', '了', '。'],
            'Petrol has gone up again recently.',
            'Harga bensin naik lagi akhir-akhir ini.',
          ),
        },
        {
          kind: K.NewWord,
          word: '电动',
          example: say(
            ['很', '多', '年轻', '人', '骑', '电动车', '上班', '。'],
            'Many young people ride electric scooters to work.',
            'Banyak anak muda naik motor listrik ke kantor.',
          ),
          collocations: [say(['电动车'], 'electric scooter; e-bike', 'motor listrik')],
        },
        {
          kind: K.NewWord,
          word: '堵',
          example: say(
            ['早上', '八', '点', '的', '时候', '，', '路上', '特别', '堵', '。'],
            'At eight in the morning the roads are especially jammed.',
            'Jam delapan pagi jalanan sangat macet.',
          ),
          collocations: [say(['堵车'], 'traffic jam', 'macet')],
        },
        { kind: K.Listen, word: '堵', options: ['堵', '读', '大'] },
        {
          kind: K.NewWord,
          word: '挤',
          example: say(
            ['地铁', '里', '的', '人', '太', '多', '了', '，', '非常', '挤', '。'],
            'There are too many people on the metro; it is very crowded.',
            'Di MRT terlalu banyak orang, sangat penuh sesak.',
          ),
        },
        {
          kind: K.NewWord,
          word: '绕',
          example: say(
            ['前面', '堵车', '，', '我们', '绕', '一下', '吧', '。'],
            "There's a jam ahead; let's go round.",
            'Di depan macet, kita memutar saja.',
          ),
        },
        {
          kind: K.NewWord,
          word: '弯',
          example: say(
            ['到', '了', '路口', '往', '左', '弯', '。'],
            'Turn left at the junction.',
            'Sampai persimpangan belok kiri.',
          ),
        },
        { kind: K.ChooseMeaning, word: '绕', options: ['挤', '绕', '弯'] },
        {
          kind: K.NewWord,
          word: '直',
          example: say(
            ['这', '条', '路', '很', '直', '，', '开车', '很', '方便', '。'],
            'This road is straight and easy to drive.',
            'Jalan ini lurus dan mudah dilalui.',
          ),
        },
        {
          kind: K.NewWord,
          word: '顺',
          example: say(
            ['今天', '路上', '很', '顺', '，', '一点儿', '也', '不', '堵', '。'],
            'The road was smooth today, not jammed at all.',
            'Hari ini jalanan lancar, sama sekali tidak macet.',
          ),
        },
        {
          kind: K.NewWord,
          word: '安全带',
          example: say(
            ['坐', '车', '的', '时候', '不要', '忘', '了', '安全带', '。'],
            "Don't forget your seat belt in the car.",
            'Saat naik mobil jangan lupa sabuk pengaman.',
          ),
        },
        { kind: K.Listen, word: '汽油', options: ['汽油', '其他', '起来'] },
        {
          kind: K.Collocate,
          pairs: [
            ['考', '驾照'],
            ['骑', '电动车'],
            ['路上', '堵'],
            ['加', '汽油'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['早上', '路上', '很', '堵', '，', '我们', '绕', '一下', '吧', '。'],
            "The roads are jammed this morning; let's go round.",
            'Pagi ini macet, kita memutar saja.',
          ),
          distractors: ['挤', '直'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['开车', '的', '时候', '不要', '忘', '了', '安全带', '。'],
            "Don't forget your seat belt when you drive.",
            'Saat menyetir jangan lupa sabuk pengaman.',
          ),
          distractors: ['驾照', '弯'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(
            ['今天', '上班', '路上', '堵', '吗', '？'],
            'Was the road to work jammed today?',
            'Hari ini jalan ke kantor macet?',
          ),
          options: [
            say(['不', '，', '我', '没有', '驾照', '。'], "No, I don't have a licence.", 'Tidak, aku tidak punya SIM.'),
            say(['我', '喜欢', '骑', '车', '。'], 'I like cycling.', 'Aku suka bersepeda.'),
            say(['不', '堵', '，', '今天', '很', '顺', '。'], 'No, it was smooth today.', 'Tidak, hari ini lancar.'),
          ],
          answer: 2,
        },
        { kind: K.Match, words: ['驾驶', '车主', '电动', '顺'] },
      ],
    },
    {
      id: 'hsk5-u8-l2',
      title: { en: 'Road rules and accidents', id: 'Aturan jalan dan kecelakaan' },
      teaches: ['事故', '车祸', '撞', '碰', '意外', '超速', '违反', '罚', '罚款', '赔', '挡', '行人'],
      exercises: [
        {
          kind: K.NewWord,
          word: '事故',
          example: say(
            ['这', '条', '路上', '经常', '发生', '事故', '。'],
            'Accidents often happen on this road.',
            'Di jalan ini sering terjadi kecelakaan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '车祸',
          example: say(
            ['他', '在', '一', '次', '车祸', '里', '受伤', '了', '。'],
            'He was hurt in a car crash.',
            'Dia terluka dalam kecelakaan mobil.',
          ),
        },
        {
          kind: K.NewWord,
          word: '撞',
          example: say(
            ['一', '辆', '车', '撞', '到', '了', '路边', '的', '树', '。'],
            'A car crashed into a tree by the road.',
            'Sebuah mobil menabrak pohon di pinggir jalan.',
          ),
        },
        { kind: K.ChooseMeaning, word: '车祸', options: ['安全带', '车祸', '堵车'] },
        {
          kind: K.NewWord,
          word: '碰',
          example: say(
            ['他', '的', '车', '碰', '了', '一下', '前面', '的', '车', '。'],
            'His car bumped the car in front.',
            'Mobilnya membentur mobil di depan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '意外',
          example: say(
            ['出门', '在', '外', '要', '小心', '意外', '。'],
            "When you're out, watch out for accidents.",
            'Saat bepergian harus waspada terhadap musibah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '超速',
          example: say(
            ['开车', '不', '能', '超速', '。'],
            "You mustn't speed when you drive.",
            'Menyetir tidak boleh melebihi batas kecepatan.',
          ),
        },
        { kind: K.Listen, word: '超速', options: ['超速', '超市', '照顾'] },
        {
          kind: K.NewWord,
          word: '违反',
          example: say(
            ['违反', '交通', '规定', '是', '很', '危险', '的', '。'],
            'Breaking traffic rules is very dangerous.',
            'Melanggar aturan lalu lintas sangat berbahaya.',
          ),
        },
        {
          kind: K.NewWord,
          word: '罚',
          example: say(
            ['他', '因为', '超速', '被', '罚', '了', '。'],
            'He was fined for speeding.',
            'Dia didenda karena ngebut.',
          ),
        },
        {
          kind: K.NewWord,
          word: '罚款',
          example: say(
            ['违反', '交通', '规定', '要', '交', '罚款', '。'],
            'You pay a fine for breaking traffic rules.',
            'Melanggar aturan lalu lintas harus bayar denda.',
          ),
        },
        {
          kind: K.NewWord,
          word: '赔',
          example: say(
            ['车', '撞', '坏', '了', '，', '他', '要', '赔', '钱', '。'],
            'He crashed the car, so he has to pay for it.',
            'Mobilnya rusak karena ditabrak, dia harus ganti rugi.',
          ),
        },
        { kind: K.ChooseMeaning, word: '赔', options: ['撞', '赔', '罚'] },
        {
          kind: K.NewWord,
          word: '挡',
          example: say(
            ['你', '的', '车', '挡', '住', '了', '我', '的', '路', '。'],
            'Your car is blocking my way.',
            'Mobilmu menghalangi jalanku.',
          ),
        },
        {
          kind: K.NewWord,
          word: '行人',
          example: say(
            ['开车', '要', '让', '行人', '先', '走', '。'],
            'Drivers must let pedestrians go first.',
            'Pengemudi harus mendahulukan pejalan kaki.',
          ),
        },
        { kind: K.Listen, word: '行人', options: ['行人', '信任', '星期'] },
        {
          kind: K.Contrast,
          words: ['撞', '碰'],
          note: {
            en: '碰 is a light touch or bump (碰了一下). 撞 is a hard, fast hit, often causing damage (车撞到了树).',
            id: '碰 berarti sentuhan atau benturan ringan (碰了一下). 撞 berarti tabrakan keras dan cepat, sering menimbulkan kerusakan (车撞到了树).',
          },
          sentence: say(
            ['他', '不', '小心', '碰', '了', '一下', '我', '的', '手', '。'],
            'He accidentally brushed my hand.',
            'Dia tidak sengaja menyentuh tanganku.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['他', '因为', '超速', '被', '罚', '了', '两', '百', '块', '。'],
            'He was fined two hundred for speeding.',
            'Dia didenda dua ratus karena ngebut.',
          ),
          distractors: ['赔', '违反'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['开车', '的', '时候', '要', '注意', '行人', '。'],
            'Watch out for pedestrians when you drive.',
            'Saat menyetir perhatikan pejalan kaki.',
          ),
          distractors: ['挡', '事故'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(
            ['听说', '你', '的', '车', '被', '撞', '了', '？'],
            'I hear your car got hit?',
            'Katanya mobilmu ditabrak?',
          ),
          options: [
            say(['不', '，', '我', '没有', '罚款', '。'], "No, I don't have a fine.", 'Tidak, aku tidak punya denda.'),
            say(
              ['是', '的', '，', '不过', '人', '没事', '，', '对方', '会', '赔', '。'],
              "Yes, but nobody's hurt, and the other side will pay.",
              'Iya, tapi orangnya tidak apa-apa, pihak lain akan ganti rugi.',
            ),
            say(
              ['是', '的', '，', '我', '今天', '去', '超市', '了', '。'],
              'Yes, I went to the supermarket today.',
              'Iya, hari ini aku ke supermarket.',
            ),
          ],
          answer: 1,
        },
        { kind: K.Match, words: ['事故', '意外', '罚款', '挡'] },
      ],
    },
    {
      id: 'hsk5-u8-l3',
      title: { en: 'Planning a trip', id: 'Merencanakan perjalanan' },
      teaches: ['旅行社', '行程', '路线', '预订', '往返', '长途', '前往', '到达', '返回', '停留', '随后', '迷路'],
      exercises: [
        {
          kind: K.NewWord,
          word: '旅行社',
          example: say(
            ['这', '家', '旅行社', '的', '服务', '很', '好', '。'],
            "This travel agency's service is very good.",
            'Layanan agen perjalanan ini sangat baik.',
          ),
        },
        {
          kind: K.NewWord,
          word: '行程',
          example: say(
            ['旅行社', '给', '我们', '安排', '了', '三', '天', '的', '行程', '。'],
            'The agency planned a three-day itinerary for us.',
            'Agen perjalanan menyusun rencana perjalanan tiga hari untuk kami.',
          ),
        },
        {
          kind: K.NewWord,
          word: '路线',
          example: say(
            ['我们', '换', '一', '条', '路线', '吧', '，', '这', '条', '太', '堵', '了', '。'],
            "Let's take another route; this one is too jammed.",
            'Kita ganti rute saja, yang ini terlalu macet.',
          ),
        },
        { kind: K.ChooseMeaning, word: '行程', options: ['路线', '旅行社', '行程'] },
        {
          kind: K.NewWord,
          word: '预订',
          example: say(
            ['我', '已经', '预订', '了', '酒店', '。'],
            "I've already booked the hotel.",
            'Aku sudah memesan hotel.',
          ),
        },
        {
          kind: K.NewWord,
          word: '往返',
          example: say(
            ['往返', '的', '机票', '比较', '便宜', '。'],
            'Return tickets are cheaper.',
            'Tiket pulang-pergi lebih murah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '长途',
          example: say(
            ['坐', '长途', '汽车', '要', '十', '个', '小时', '。'],
            'The long-distance bus takes ten hours.',
            'Naik bus jarak jauh butuh sepuluh jam.',
          ),
        },
        { kind: K.Listen, word: '长途', options: ['常常', '场', '长途'] },
        {
          kind: K.NewWord,
          word: '前往',
          example: say(
            ['明天', '早上', '我们', '前往', '北京', '。'],
            'Tomorrow morning we head for Beijing.',
            'Besok pagi kami menuju Beijing.',
          ),
        },
        {
          kind: K.NewWord,
          word: '到达',
          example: say(
            ['飞机', '下午', '三', '点', '到达', '北京', '。'],
            'The plane arrives in Beijing at three in the afternoon.',
            'Pesawat tiba di Beijing jam tiga sore.',
          ),
        },
        {
          kind: K.NewWord,
          word: '返回',
          example: say(
            ['会议', '结束', '以后', '，', '她', '返回', '了', '雅加达', '。'],
            'After the meeting she returned to Jakarta.',
            'Setelah rapat selesai, dia kembali ke Jakarta.',
          ),
        },
        {
          kind: K.NewWord,
          word: '停留',
          example: say(
            ['我们', '在', '上', '海', '停留', '了', '两', '天', '。'],
            'We stayed in Shanghai for two days.',
            'Kami singgah di Shanghai dua hari.',
          ),
        },
        { kind: K.ChooseMeaning, word: '到达', options: ['返回', '停留', '到达'] },
        {
          kind: K.NewWord,
          word: '随后',
          example: say(
            ['她', '先', '去', '了', '北京', '，', '随后', '又', '去', '了', '上', '海', '。'],
            'She went to Beijing first, then to Shanghai.',
            'Dia ke Beijing dulu, lalu ke Shanghai.',
          ),
        },
        {
          kind: K.NewWord,
          word: '迷路',
          example: say(
            ['第', '一', '次', '来', '这里', '，', '我', '迷路', '了', '。'],
            'It was my first time here and I got lost.',
            'Pertama kali ke sini, aku tersesat.',
          ),
        },
        { kind: K.Listen, word: '迷路', options: ['米饭', '迷路', '马路'] },
        {
          kind: K.Collocate,
          pairs: [
            ['预订', '酒店'],
            ['往返', '机票'],
            ['安排', '行程'],
            ['换', '路线'],
          ],
        },
        {
          kind: K.Build,
          sentence: say(
            ['我们', '在', '北京', '停留', '了', '三', '天', '。'],
            'We stayed in Beijing for three days.',
            'Kami singgah di Beijing tiga hari.',
          ),
          distractors: ['到达', '前往'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['旅行社', '帮', '我们', '预订', '了', '往返', '机票', '。'],
            'The agency booked return tickets for us.',
            'Agen perjalanan memesankan tiket pulang-pergi untuk kami.',
          ),
          distractors: ['行程', '长途'],
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你们', '几', '点', '到达', '？'], 'What time do you arrive?', 'Kalian tiba jam berapa?'),
          options: [
            say(
              ['下午', '四', '点', '，', '随后', '去', '酒店', '。'],
              'Four in the afternoon, then to the hotel.',
              'Jam empat sore, lalu ke hotel.',
            ),
            say(['我们', '预订', '了', '两', '个', '房间', '。'], 'We booked two rooms.', 'Kami memesan dua kamar.'),
            say(['我', '昨天', '迷路', '了', '。'], 'I got lost yesterday.', 'Kemarin aku tersesat.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['旅行社', '长途', '前往', '随后'] },
      ],
    },
    {
      id: 'hsk5-u8-l4',
      title: { en: 'Trains and planes', id: 'Kereta dan pesawat' },
      teaches: ['车厢', '乘务员', '飞行', '架', '距', '夜间', '行驶', '行走', '步行', '等待', '便', '一路', '拖鞋'],
      exercises: [
        {
          kind: K.NewWord,
          word: '车厢',
          example: say(
            ['火车', '的', '车厢', '里', '很', '干净', '。'],
            'The train carriage is very clean.',
            'Gerbong kereta sangat bersih.',
          ),
        },
        {
          kind: K.NewWord,
          word: '乘务员',
          example: say(
            ['乘务员', '给', '我们', '送', '来', '了', '水', '。'],
            'The attendant brought us water.',
            'Petugas membawakan kami air.',
          ),
        },
        {
          kind: K.NewWord,
          word: '飞行',
          example: say(
            ['从', '雅加达', '到', '北京', '要', '飞行', '七', '个', '小时', '。'],
            'The flight from Jakarta to Beijing takes seven hours.',
            'Penerbangan dari Jakarta ke Beijing butuh tujuh jam.',
          ),
        },
        { kind: K.ChooseMeaning, word: '乘务员', options: ['司机', '乘务员', '服务员'] },
        {
          kind: K.NewWord,
          word: '架',
          example: say(
            ['一', '架', '飞机', '从', '头', '上', '飞', '过_guo', '。'],
            'A plane flew overhead.',
            'Sebuah pesawat terbang melintas di atas.',
          ),
        },
        {
          kind: K.NewWord,
          word: '距',
          example: say(
            ['酒店', '距', '机场', '只有', '十', '公里', '。'],
            'The hotel is only ten kilometres from the airport.',
            'Hotel itu hanya sepuluh kilometer dari bandara.',
          ),
        },
        {
          kind: K.NewWord,
          word: '夜间',
          example: say(
            ['夜间', '开车', '要', '特别', '小心', '。'],
            'Be extra careful driving at night.',
            'Menyetir malam hari harus ekstra hati-hati.',
          ),
        },
        { kind: K.Listen, word: '夜间', options: ['一起', '意见', '夜间'] },
        {
          kind: K.NewWord,
          word: '行驶',
          example: say(
            ['车', '要', '在', '路', '的', '右边', '行驶', '。'],
            'Vehicles must drive on the right.',
            'Kendaraan harus melaju di sebelah kanan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '行走',
          example: say(
            ['行人', '请', '在', '路边', '行走', '。'],
            'Pedestrians please walk at the side of the road.',
            'Pejalan kaki harap berjalan di pinggir jalan.',
          ),
        },
        {
          kind: K.NewWord,
          word: '步行',
          example: say(
            ['从', '这儿', '步行', '到', '地铁', '站', '要', '五', '分钟', '。'],
            "It's a five-minute walk from here to the metro.",
            'Dari sini jalan kaki ke stasiun MRT lima menit.',
          ),
        },
        {
          kind: K.NewWord,
          word: '等待',
          example: say(['请', '在', '这里', '等待', '。'], 'Please wait here.', 'Silakan menunggu di sini.'),
        },
        { kind: K.ChooseMeaning, word: '步行', options: ['步行', '行驶', '飞行'] },
        {
          kind: K.NewWord,
          word: '便',
          example: say(
            ['到', '了', '酒店', '，', '她', '便', '给', '妈妈', '打', '了', '电话', '。'],
            'As soon as she got to the hotel, she called Mum.',
            'Begitu tiba di hotel, dia langsung menelepon ibu.',
          ),
        },
        {
          kind: K.NewWord,
          word: '一路',
          example: say(
            ['一路', '上', '我们', '看', '到', '了', '很', '多', '美丽', '的', '风景', '。'],
            'We saw lots of beautiful scenery all the way.',
            'Sepanjang jalan kami melihat banyak pemandangan indah.',
          ),
        },
        {
          kind: K.NewWord,
          word: '拖鞋',
          example: say(
            ['到', '了', '酒店', '，', '她', '换', '上', '了', '拖鞋', '。'],
            'At the hotel she put on slippers.',
            'Sampai di hotel, dia memakai sandal.',
          ),
        },
        { kind: K.Listen, word: '拖鞋', options: ['同学', '图书馆', '拖鞋'] },
        {
          kind: K.Contrast,
          words: ['行驶', '行走'],
          note: {
            en: '行驶 is for vehicles moving along (汽车行驶). 行走 is for people walking and is more formal than 走 (在路边行走).',
            id: '行驶 dipakai untuk kendaraan yang melaju (汽车行驶). 行走 dipakai untuk orang yang berjalan dan lebih formal daripada 走 (在路边行走).',
          },
          sentence: say(
            ['火车', '在', '夜间', '行驶', '。'],
            'The train runs at night.',
            'Kereta melaju di malam hari.',
          ),
        },
        {
          kind: K.Build,
          sentence: say(
            ['酒店', '距', '地铁', '站', '只有', '五', '分钟', '。'],
            'The hotel is only five minutes from the metro.',
            'Hotel itu hanya lima menit dari stasiun MRT.',
          ),
          distractors: ['步行', '夜间'],
        },
        {
          kind: K.Build,
          sentence: say(
            ['乘务员', '请', '大家', '在', '车厢', '里', '等待', '。'],
            'The attendant asked everyone to wait in the carriage.',
            'Petugas meminta semua orang menunggu di gerbong.',
          ),
          distractors: ['架', '一路'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(
            ['从', '酒店', '到', '地铁', '站', '远', '吗', '？'],
            'Is it far from the hotel to the metro?',
            'Dari hotel ke stasiun MRT jauh?',
          ),
          options: [
            say(
              ['不', '远', '，', '步行', '十', '分钟', '。'],
              'No, a ten-minute walk.',
              'Tidak, jalan kaki sepuluh menit.',
            ),
            say(['不', '远', '，', '我', '有', '拖鞋', '。'], 'No, I have slippers.', 'Tidak, aku punya sandal.'),
            say(['飞机', '已经', '到达', '了', '。'], 'The plane has arrived.', 'Pesawat sudah tiba.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['车厢', '架', '行走', '便'] },
      ],
    },
    {
      id: 'hsk5-u8-l5',
      title: { en: 'Reading: two ways to get around', id: 'Membaca: dua cara bepergian' },
      teaches: [],
      exercises: [
        { kind: K.Study, passage: CITIES },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔五级 361〕 A着A着: while doing A…', id: '〔五级 361〕 A着A着: sedang A…' },
            pattern: '动词 + 着 + 动词 + 着，……',
            rule: {
              en: 'Repeating a verb with 着 (走着走着, 开着开着) means "while doing it for a while". The next clause says what happened unexpectedly during that time.',
              id: 'Mengulang kata kerja dengan 着 (走着走着, 开着开着) berarti "sedang melakukannya beberapa saat". Klausa berikutnya menyatakan apa yang tiba-tiba terjadi selama itu.',
            },
            examples: [
              say(
                ['开', '着', '开', '着', '，', '车', '就', '停', '下来', '了', '。'],
                'You drive along, and then the car stops.',
                'Sedang menyetir, mobilnya berhenti.',
              ),
              say(
                ['她', '走', '着', '走', '着', '，', '发现', '自己', '迷路', '了', '。'],
                'She walked along and realised she was lost.',
                'Sedang berjalan, dia sadar dirinya tersesat.',
              ),
            ],
          },
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔五级 393〕 A + adjective + B + amount', id: '〔五级 393〕 A + kata sifat + B + jumlah' },
            pattern: 'A + 形容词 + B + 数量',
            rule: {
              en: "A short way to compare: A + adjective + B + how much. 北京的地铁早雅加达几十年 means Beijing's metro is decades earlier than Jakarta's. It is the same as A 比 B + adjective + amount.",
              id: 'Cara singkat membandingkan: A + kata sifat + B + berapa banyak. 北京的地铁早雅加达几十年 berarti MRT Beijing beberapa puluh tahun lebih awal daripada Jakarta. Sama dengan A 比 B + kata sifat + jumlah.',
            },
            examples: [
              say(
                ['北京', '的', '地铁', '早', '雅加达', '几', '十', '年', '。'],
                "Beijing's metro is decades older than Jakarta's.",
                'MRT Beijing beberapa puluh tahun lebih awal daripada Jakarta.',
              ),
              say(
                ['哥哥', '大', '我', '三', '岁', '。'],
                'My brother is three years older than me.',
                'Kakakku tiga tahun lebih tua dariku.',
              ),
              say(
                ['坐', '飞机', '快', '坐', '火车', '十', '个', '小时', '。'],
                'Flying is ten hours faster than the train.',
                'Naik pesawat sepuluh jam lebih cepat daripada kereta.',
              ),
            ],
          },
        },
        {
          kind: K.ReadPassage,
          passage: CITIES,
          question: {
            prompt: say(
              ['在', '北京', '，', '很', '多', '人', '怎么', '上班', '？'],
              'How do many people get to work in Beijing?',
              'Bagaimana banyak orang ke kantor di Beijing?',
            ),
            options: [
              say(['骑', '电动车'], 'By electric scooter', 'Naik motor listrik'),
              say(['步行'], 'On foot', 'Jalan kaki'),
              say(['坐', '飞机'], 'By plane', 'Naik pesawat'),
              say(['坐', '地铁'], 'By metro', 'Naik MRT'),
            ],
            answer: 3,
          },
          part: { index: 1, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: CITIES,
          question: {
            prompt: say(
              ['雅加达', '的', '路', '有', '什么', '问题', '？'],
              "What problem do Jakarta's roads have?",
              'Apa masalah jalanan Jakarta?',
            ),
            options: [
              say(['没有', '路线'], 'There are no routes', 'Tidak ada rute'),
              say(['车厢', '太', '挤'], 'The carriages are too crowded', 'Gerbongnya terlalu sesak'),
              say(['常常', '堵车'], 'Frequent traffic jams', 'Sering macet'),
              say(['路', '太', '直', '了'], 'The roads are too straight', 'Jalannya terlalu lurus'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: CITIES,
          question: {
            prompt: say(
              ['雅加达', '的', '车', '在', '哪', '边', '行驶', '？'],
              'Which side do cars drive on in Jakarta?',
              'Di sisi mana mobil melaju di Jakarta?',
            ),
            options: [
              say(['右边'], 'The right', 'Kanan'),
              say(['中间'], 'The middle', 'Tengah'),
              say(['哪', '边', '都', '可以'], 'Either side', 'Sisi mana pun'),
              say(['左边'], 'The left', 'Kiri'),
            ],
            answer: 3,
          },
          part: { index: 3, of: 4 },
        },
        {
          kind: K.ReadPassage,
          passage: CITIES,
          question: {
            prompt: say(
              ['为什么', '在', '印度尼西亚', '坐', '飞机', '最', '快', '？'],
              'Why is flying fastest in Indonesia?',
              'Mengapa naik pesawat paling cepat di Indonesia?',
            ),
            options: [
              say(['因为', '汽油', '便宜'], 'Because petrol is cheap', 'Karena bensin murah'),
              say(
                ['因为', '很', '多', '城市', '之间', '隔', '着', '海'],
                'Because many cities are separated by sea',
                'Karena banyak kota dipisahkan laut',
              ),
              say(['因为', '火车', '太', '贵'], 'Because trains are too expensive', 'Karena kereta terlalu mahal'),
              say(['因为', '路', '很', '直'], 'Because the roads are straight', 'Karena jalannya lurus'),
            ],
            answer: 1,
          },
          part: { index: 4, of: 4 },
        },
        {
          kind: K.Cloze,
          lines: [
            say(
              [
                '雅加达',
                '的',
                '路',
                '常常',
                '很',
                '堵',
                '，',
                '有的',
                '司机',
                '会',
                '绕',
                '很',
                '远',
                '的',
                '路',
                '。',
              ],
              "Jakarta's roads are often jammed, and some drivers take a long way round.",
              'Jalanan Jakarta sering macet, dan ada sopir yang memutar jauh.',
            ),
            say(
              ['开车', '要', '用', '好', '安全带', '，', '违反', '规定', '会', '被', '罚款', '。'],
              'Wear a seat belt when you drive; break the rules and you get fined.',
              'Menyetir harus memakai sabuk pengaman; melanggar aturan didenda.',
            ),
          ],
          gaps: [
            { line: 0, index: 5, options: ['堵', '挤', '直', '顺'] },
            { line: 0, index: 10, options: ['绕', '弯', '撞', '挡'] },
            { line: 1, index: 6, options: ['超速', '到达', '返回', '违反'] },
            { line: 1, index: 10, options: ['罚款', '事故', '行程', '路线'] },
          ],
        },
      ],
    },
    {
      id: 'hsk5-u8-l6',
      title: { en: 'Listening: booking a trip to Beijing', id: 'Mendengar: memesan perjalanan ke Beijing' },
      teaches: [],
      exercises: [
        {
          kind: K.ListenPassage,
          passage: AGENCY,
          question: {
            prompt: say(
              ['从', '雅加达', '到', '北京', '要', '飞行', '多', '长', '时间', '？'],
              'How long is the flight from Jakarta to Beijing?',
              'Berapa lama penerbangan dari Jakarta ke Beijing?',
            ),
            options: [
              say(['四', '天'], 'Four days', 'Empat hari'),
              say(['十', '分钟'], 'Ten minutes', 'Sepuluh menit'),
              say(['七', '个', '小时'], 'Seven hours', 'Tujuh jam'),
              say(['八', '个', '小时'], 'Eight hours', 'Delapan jam'),
            ],
            answer: 2,
          },
          part: { index: 1, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: AGENCY,
          question: {
            prompt: say(
              ['丽娜', '打算', '在', '北京', '停留', '几', '天', '？'],
              'How many days will Rina stay in Beijing?',
              'Berapa hari Rina akan tinggal di Beijing?',
            ),
            options: [
              say(['七', '天'], 'Seven days', 'Tujuh hari'),
              say(['一', '个', '月'], 'A month', 'Sebulan'),
              say(['四', '天'], 'Four days', 'Empat hari'),
              say(['两', '天'], 'Two days', 'Dua hari'),
            ],
            answer: 2,
          },
          part: { index: 2, of: 3 },
        },
        {
          kind: K.ListenPassage,
          passage: AGENCY,
          question: {
            prompt: say(
              ['从', '酒店', '到', '天安门', '怎么样', '？'],
              'What is it like from the hotel to Tiananmen?',
              'Bagaimana dari hotel ke Tiananmen?',
            ),
            options: [
              say(['要', '坐', '飞机'], 'You need to fly', 'Harus naik pesawat'),
              say(['步行', '十', '分钟', '就', '到'], "It's a ten-minute walk", 'Jalan kaki sepuluh menit'),
              say(['要', '坐', '长途', '汽车'], 'You need a long-distance bus', 'Harus naik bus jarak jauh'),
              say(['很', '远', '，', '要', '开车'], "It's far; you need to drive", 'Jauh, harus menyetir'),
            ],
            answer: 1,
          },
          part: { index: 3, of: 3 },
        },
        {
          kind: K.Order,
          items: [
            say(
              ['丽娜', '去', '旅行社', '问', '机票', '。'],
              'Rina asked about tickets at the travel agency.',
              'Rina bertanya soal tiket di agen perjalanan.',
            ),
            say(
              ['她', '预订', '了', '两', '张', '往返', '机票', '。'],
              'She booked two return tickets.',
              'Dia memesan dua tiket pulang-pergi.',
            ),
            say(
              ['早上', '八', '点', '，', '飞机', '出发', '了', '。'],
              'At eight in the morning the plane took off.',
              'Jam delapan pagi pesawat berangkat.',
            ),
            say(
              ['到达', '以后', '，', '她们', '先', '去', '了', '长城', '。'],
              'After arriving they went to the Great Wall first.',
              'Setelah tiba, mereka ke Tembok Besar dulu.',
            ),
            say(
              ['最后', '一', '天', '晚上', '，', '她们', '返回', '了', '雅加达', '。'],
              'On the last evening they returned to Jakarta.',
              'Malam terakhir mereka kembali ke Jakarta.',
            ),
          ],
          hint: { en: "Put Rina's trip in order.", id: 'Urutkan perjalanan Rina.' },
        },
        {
          kind: K.Speak,
          sentence: say(
            ['我', '想', '预订', '两', '张', '往返', '的', '机票', '。'],
            "I'd like to book two return tickets.",
            'Saya ingin memesan dua tiket pulang-pergi.',
          ),
        },
      ],
    },
    {
      id: 'hsk5-u8-l7',
      title: { en: 'Writing: how I get around', id: 'Menulis: caraku bepergian' },
      teaches: [],
      exercises: [
        {
          kind: K.Insert,
          lines: [
            say(
              ['丽娜', '每', '天', '开车', '上班', '。'],
              'Rina drives to work every day.',
              'Rina menyetir ke kantor setiap hari.',
            ),
            say(
              ['早上', '八', '点', '的', '时候', '，', '路上', '特别', '堵', '。'],
              'At eight in the morning the roads are especially jammed.',
              'Jam delapan pagi jalanan sangat macet.',
            ),
            say(
              ['有', '一', '次', '，', '她', '因为', '着急', '超速', '了', '。'],
              'Once she sped because she was in a hurry.',
              'Sekali waktu dia ngebut karena terburu-buru.',
            ),
            say(
              ['结果', '，', '她', '被', '罚', '了', '两', '百', '块', '。'],
              'As a result she was fined two hundred.',
              'Akibatnya dia didenda dua ratus.',
            ),
            say(
              ['从', '那', '以后', '，', '她', '早', '半', '个', '小时', '出门', '。'],
              'Since then she leaves half an hour earlier.',
              'Sejak itu dia berangkat setengah jam lebih awal.',
            ),
            say(
              ['现在', '她', '每', '天', '都', '很', '顺利', '地', '到达', '公司', '。'],
              'Now she gets to the office smoothly every day.',
              'Sekarang dia tiba di kantor dengan lancar setiap hari.',
            ),
          ],
          removed: [1, 3],
          extra: [
            say(
              ['她', '的', '围巾', '是', '在', '网上', '买', '的', '。'],
              'She bought her scarf online.',
              'Dia membeli syalnya secara daring.',
            ),
          ],
        },
        { kind: K.Retell, passage: LOST, keywords: ['前往', '路线', '迷路', '行人', '弯'] },
        {
          kind: K.Compose,
          word: '迷路',
          model: say(
            ['第', '一', '次', '去', '北京', '的', '时候', '，', '我', '在', '地铁', '站', '迷路', '了', '。'],
            'The first time I went to Beijing I got lost in a metro station.',
            'Pertama kali ke Beijing aku tersesat di stasiun MRT.',
          ),
          minChars: 8,
        },
        {
          kind: K.Essay,
          prompt: {
            en: 'Compare how people get around in your city and another city you know: what they use, what problems there are, and which you prefer. Write at least 100 characters.',
            id: 'Bandingkan cara orang bepergian di kotamu dan kota lain yang kamu kenal: apa yang dipakai, masalah apa yang ada, dan mana yang kamu sukai. Tulis minimal 100 karakter.',
          },
          minChars: 100,
          targets: ['堵', '步行', '路线'],
          checklist: [
            { en: 'I named the two cities.', id: 'Aku menyebutkan dua kota.' },
            {
              en: 'I said how people get around in each.',
              id: 'Aku menyebutkan cara bepergian di masing-masing kota.',
            },
            { en: 'I described one problem (堵车, 挤…).', id: 'Aku menggambarkan satu masalah (堵车, 挤…).' },
            {
              en: 'I used A着A着 or A + adjective + B + amount once.',
              id: 'Aku memakai A着A着 atau A + kata sifat + B + jumlah sekali.',
            },
          ],
          model: [
            say(
              ['我', '住', '在', '雅加达', '，', '以前', '在', '北京', '上', '过_guo', '两', '年', '学', '。'],
              'I live in Jakarta and studied in Beijing for two years.',
              'Aku tinggal di Jakarta dan pernah kuliah dua tahun di Beijing.',
            ),
            say(
              [
                '在',
                '北京',
                '，',
                '我',
                '每',
                '天',
                '坐',
                '地铁',
                '，',
                '地铁',
                '路线',
                '多',
                '，',
                '也',
                '很',
                '少',
                '晚',
                '。',
              ],
              'In Beijing I took the metro every day; there are many lines and it is rarely late.',
              'Di Beijing aku naik MRT setiap hari; jalurnya banyak dan jarang terlambat.',
            ),
            say(
              [
                '不过',
                '，',
                '早上',
                '车厢',
                '里',
                '非常',
                '挤',
                '，',
                '有',
                '时候',
                '连',
                '站',
                '的',
                '地方',
                '也',
                '没有',
                '。',
              ],
              'But the carriages are very crowded in the morning; sometimes there is nowhere even to stand.',
              'Tapi pagi hari gerbongnya sangat sesak, kadang tidak ada tempat untuk berdiri.',
            ),
            say(
              [
                '在',
                '雅加达',
                '，',
                '我',
                '开车',
                '上班',
                '，',
                '路上',
                '常常',
                '堵',
                '，',
                '开',
                '着',
                '开',
                '着',
                '就',
                '停',
                '下来',
                '了',
                '。',
              ],
              'In Jakarta I drive to work; the roads are often jammed, and I keep stopping.',
              'Di Jakarta aku menyetir ke kantor; jalanan sering macet, sedang menyetir lalu berhenti.',
            ),
            say(
              [
                '同样',
                '的',
                '距离',
                '，',
                '在',
                '雅加达',
                '开车',
                '慢',
                '在',
                '北京',
                '坐',
                '地铁',
                '半',
                '个',
                '小时',
                '。',
              ],
              'For the same distance, driving in Jakarta is half an hour slower than the metro in Beijing.',
              'Untuk jarak yang sama, menyetir di Jakarta setengah jam lebih lambat daripada naik MRT di Beijing.',
            ),
            say(
              [
                '所以',
                '，',
                '现在',
                '我',
                '更',
                '喜欢',
                '住',
                '得',
                '离',
                '公司',
                '近',
                '一点儿',
                '，',
                '每',
                '天',
                '步行',
                '上班',
                '。',
              ],
              'So now I prefer to live closer to the office and walk to work every day.',
              'Karena itu sekarang aku lebih suka tinggal dekat kantor dan jalan kaki setiap hari.',
            ),
          ],
        },
      ],
    },
    {
      id: 'hsk5-u8-l8',
      title: { en: 'Review: on the move', id: 'Ulasan: di perjalanan' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '事故', options: ['意外', '行程', '事故'] },
        { kind: K.Listen, word: '驾照', options: ['加油', '驾照', '假期'] },
        {
          kind: K.Collocate,
          pairs: [
            ['违反', '规定'],
            ['交', '罚款'],
            ['用', '安全带'],
            ['预订', '机票'],
          ],
        },
        {
          kind: K.Contrast,
          words: ['撞', '碰'],
          note: {
            en: '碰 is a light touch or bump (碰了一下). 撞 is a hard, fast hit, often causing damage (车撞到了树).',
            id: '碰 berarti sentuhan atau benturan ringan (碰了一下). 撞 berarti tabrakan keras dan cepat, sering menimbulkan kerusakan (车撞到了树).',
          },
          sentence: say(
            ['一', '辆', '电动车', '撞', '到', '了', '行人', '。'],
            'An electric scooter hit a pedestrian.',
            'Sebuah motor listrik menabrak pejalan kaki.',
          ),
        },
        {
          kind: K.Compose,
          word: '停留',
          model: say(
            ['去年', '我们', '在', '上', '海', '停留', '了', '一', '个', '星期', '。'],
            'Last year we stayed in Shanghai for a week.',
            'Tahun lalu kami singgah di Shanghai seminggu.',
          ),
          minChars: 8,
        },
        {
          kind: K.Build,
          sentence: say(
            ['前面', '路口', '往', '右', '弯', '就', '到', '了', '。'],
            'Turn right at the next junction and you are there.',
            'Belok kanan di persimpangan depan, sampai.',
          ),
          distractors: ['直', '绕'],
        },
        {
          kind: K.Respond,
          speaker: Character.Staff,
          prompt: say(
            ['请问', '您', '要', '往返', '的', '票', '吗', '？'],
            'Would you like a return ticket?',
            'Mau tiket pulang-pergi?',
          ),
          options: [
            say(
              ['对', '，', '要', '往返', '的', '，', '谢谢', '。'],
              'Yes, a return, thanks.',
              'Ya, pulang-pergi, terima kasih.',
            ),
            say(['我', '坐', '过_guo', '飞机', '。'], "I've flown before.", 'Aku pernah naik pesawat.'),
            say(['拖鞋', '在', '门口', '。'], 'The slippers are at the door.', 'Sandalnya di depan pintu.'),
          ],
          answer: 0,
        },
        { kind: K.Match, words: ['汽油', '车祸', '乘务员', '夜间'] },
        { kind: K.Listen, word: '等待', options: ['等待', '大概', '灯'] },
        { kind: K.Match, words: ['挤', '赔', '返回', '拖鞋'] },
      ],
    },
  ],
};
