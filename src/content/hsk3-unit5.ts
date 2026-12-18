import { HSK3_U5_TEXT } from './hsk3-text/u5';
import { Character, ExerciseKind as K, type Sentence, type Token, type Unit } from './types';

const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

const cleanRoom = say(['我', '把', '房间', '打扫', '干净', '了', '。'], "I've cleaned my room.", 'Saya sudah membersihkan kamar.');
const intoMachine = say(
  ['把', '脏', '衣服', '放', '在', '洗衣机', '里', '。'],
  'Put the dirty clothes in the washing machine.',
  'Taruh baju kotor di mesin cuci.',
);
const alwaysPhone = say(
  ['弟弟', '放学', '回', '家', '总是', '玩', '手机', '。'],
  'My brother always plays on his phone when he gets home from school.',
  'Adik selalu main ponsel setelah pulang sekolah.',
);
const watchGift = say(['爸爸', '把', '手表', '送', '给', '叔叔', '了', '。'], 'Dad gave the watch to my uncle.', 'Ayah memberikan jam tangan itu kepada paman.');
const uncleMarried = say(['叔叔', '结婚', '了', '！'], 'My uncle got married!', 'Paman sudah menikah!');

/**
 * HSK3_UNIT5 teaches housework, daily habits and family words, and the 把
 * sentence. Story: a Saturday clean-up at Rina's home in Jakarta, her little
 * brother's habits, and her uncle's wedding. Grammar: 三级 153 (结婚、洗澡),
 * 167 (总、总是、常常、又), 175/215, 216 and 217 (把 sentences), 220 (V1 着 V2).
 * Uses 2025 level 1–2 words, level-3 words planned for HSK 3 units 1–4 and
 * this unit's words. All text is original.
 */
export const HSK3_UNIT5: Unit = {
  id: 'hsk3-u5',
  level: 3,
  title: { en: 'Chores and family', id: 'Pekerjaan rumah dan keluarga' },
  scene: {
    en: 'Clean the house, talk about habits and family, and say who looks after whom',
    id: 'Membersihkan rumah, membicarakan kebiasaan dan keluarga, dan siapa merawat siapa',
  },
  goal: {
    en: 'I can talk about housework, habits and how family members look after each other.',
    id: 'Saya bisa membicarakan pekerjaan rumah, kebiasaan, dan bagaimana anggota keluarga saling menjaga.',
  },
  emblem: '家',
  lessons: [
    {
      id: 'hsk3-u5-l1',
      title: { en: 'Cleaning day', id: 'Hari bersih-bersih' },
      teaches: ['打扫', '扫', '干净', '脏', '洗衣机', '放'],
      exercises: [
        {
          kind: K.NewWord,
          word: '打扫',
          example: say(['星期', '六', '我们', '一起', '打扫', '房间', '。'], 'On Saturday we clean the rooms together.', 'Hari Sabtu kami membersihkan kamar bersama.'),
        },
        { kind: K.NewWord, word: '扫', example: say(['姐姐', '在', '扫', '门口', '。'], 'My sister is sweeping the doorway.', 'Kakak sedang menyapu depan pintu.') },
        { kind: K.NewWord, word: '干净', example: say(['房间', '很', '干净', '。'], 'The room is very clean.', 'Kamarnya bersih sekali.') },
        { kind: K.NewWord, word: '脏', example: say(['弟弟', '的', '衣服', '很', '脏', '。'], "My little brother's clothes are dirty.", 'Baju adik kotor sekali.') },
        { kind: K.ChooseMeaning, word: '脏', options: ['脏', '干净', '扫'] },
        {
          kind: K.NewWord,
          word: '洗衣机',
          example: say(['妈妈', '用', '洗衣机', '洗', '衣服', '。'], 'Mum washes clothes in the washing machine.', 'Ibu mencuci baju dengan mesin cuci.'),
        },
        { kind: K.NewWord, word: '放', example: say(['书', '放', '在', '桌子', '上', '。'], 'The books go on the desk.', 'Buku ditaruh di atas meja.') },
        { kind: K.Listen, word: '打扫', options: ['打扫', '洗衣机', '干净'] },
        {
          kind: K.Build,
          sentence: say(['我们', '一起', '打扫', '房间', '吧', '。'], "Let's clean the room together.", 'Ayo kita bersihkan kamar bersama.'),
          distractors: ['脏', '放'],
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '的', '房间', '干净', '吗', '？'], 'Is your room clean?', 'Kamarmu bersih?'),
          options: [
            say(['很', '干净', '，', '我', '昨天', '打扫', '了', '。'], 'Very clean. I cleaned it yesterday.', 'Bersih sekali, saya membersihkannya kemarin.'),
            say(['妈妈', '用', '洗衣机', '。'], 'Mum uses the washing machine.', 'Ibu memakai mesin cuci.'),
            say(['姐姐', '在', '扫', '门口', '。'], 'My sister is sweeping the doorway.', 'Kakak sedang menyapu depan pintu.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '干净', options: ['干净', '打扫', '洗衣机'] },
        { kind: K.Tone, word: '扫', options: ['sāo', 'sáo', 'sǎo'] },
        { kind: K.Speak, sentence: say(['星期', '六', '我们', '一起', '打扫', '房间', '。'], 'On Saturday we clean the rooms together.', 'Hari Sabtu kami membersihkan kamar bersama.') },
        { kind: K.Write, word: '扫', char: '扫' },
        { kind: K.Match, words: ['打扫', '扫', '干净', '脏', '洗衣机'] },
      ],
    },
    {
      id: 'hsk3-u5-l2',
      title: { en: 'Put it in the machine', id: 'Masukkan ke mesin' },
      teaches: ['把', '刷', '牙刷', '洗澡', '大人'],
      exercises: [
        { kind: K.NewWord, word: '把', example: intoMachine },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 175、215〕把 + thing + verb + 在 / 到 + place', id: '〔三级 175、215〕把 + benda + kata kerja + 在 / 到 + tempat' },
            pattern: '把 + thing + 放 + 在 / 到 + place',
            rule: {
              en: 'Use 把 to say where you move something. The thing comes right after 把, then the verb, then 在 or 到 and the place.',
              id: 'Pakai 把 untuk mengatakan ke mana sesuatu dipindahkan. Bendanya langsung setelah 把, lalu kata kerja, lalu 在 atau 到 dan tempatnya.',
            },
            examples: [
              intoMachine,
              say(['我', '把', '书', '放', '到', '书包', '里', '了', '。'], "I've put the book into my school bag.", 'Saya sudah memasukkan buku ke dalam tas sekolah.'),
            ],
          },
        },
        { kind: K.NewWord, word: '刷', example: say(['爸爸', '在', '刷', '杯子', '。'], 'Dad is scrubbing the cups.', 'Ayah sedang menyikat cangkir.') },
        { kind: K.NewWord, word: '牙刷', example: say(['这', '是', '我', '的', '新', '牙刷', '。'], 'This is my new toothbrush.', 'Ini sikat gigi baruku.') },
        { kind: K.ChooseMeaning, word: '牙刷', options: ['牙刷', '刷', '洗衣机'] },
        { kind: K.NewWord, word: '洗澡', example: say(['弟弟', '在', '洗澡', '。'], 'My little brother is having a bath.', 'Adik sedang mandi.') },
        {
          kind: K.NewWord,
          word: '大人',
          example: say(['大人', '在', '打扫', '，', '孩子', '在', '玩', '。'], 'The grown-ups are cleaning and the kids are playing.', 'Orang dewasa sedang bersih-bersih, anak-anak sedang bermain.'),
        },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 217〕把 + thing + verb + result', id: '〔三级 217〕把 + benda + kata kerja + hasil' },
            pattern: '把 + thing + 打扫 / 刷 / 拿 + 干净 / 出去 …',
            rule: {
              en: 'After 把 and the thing, the verb needs something after it that says what happened to the thing: 干净 (clean), 出去 (out), 得很干净 (very clean).',
              id: 'Setelah 把 dan bendanya, kata kerja perlu diikuti hasilnya: 干净 (bersih), 出去 (keluar), 得很干净 (bersih sekali).',
            },
            examples: [
              cleanRoom,
              say(['爸爸', '把', '杯子', '刷', '得', '很', '干净', '。'], 'Dad scrubbed the cups really clean.', 'Ayah menyikat cangkir sampai bersih sekali.'),
            ],
          },
        },
        { kind: K.Listen, word: '洗澡', options: ['洗澡', '大人', '牙刷'] },
        { kind: K.Build, sentence: cleanRoom, distractors: ['脏', '刷'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['脏', '衣服', '呢', '？'], 'Where are the dirty clothes?', 'Baju kotornya di mana?'),
          options: [
            say(['我', '把', '脏', '衣服', '放', '在', '洗衣机', '里', '了', '。'], "I've put them in the washing machine.", 'Sudah saya taruh di mesin cuci.'),
            say(['这', '是', '我', '的', '新', '牙刷', '。'], 'This is my new toothbrush.', 'Ini sikat gigi baruku.'),
            say(['弟弟', '在', '洗澡', '。'], 'My little brother is having a bath.', 'Adik sedang mandi.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '大人', options: ['大人', '大家', '大学'] },
        { kind: K.Tone, word: '刷', options: ['shuā', 'shuá', 'shuà'] },
        { kind: K.Speak, sentence: intoMachine },
        { kind: K.Write, word: '大人', char: '大' },
        { kind: K.Match, words: ['把', '刷', '牙刷', '洗澡', '大人'] },
      ],
    },
    {
      id: 'hsk3-u5-l3',
      title: { en: 'Little brother’s habits', id: 'Kebiasaan adik' },
      teaches: ['平时', '常常', '总是', '总', '放学', '哭'],
      exercises: [
        { kind: K.NewWord, word: '平时', example: say(['平时', '我', '七', '点', '起床', '。'], 'I usually get up at seven.', 'Biasanya saya bangun jam tujuh.') },
        { kind: K.NewWord, word: '常常', example: say(['弟弟', '常常', '玩', '手机', '。'], 'My brother often plays on his phone.', 'Adik sering main ponsel.') },
        { kind: K.NewWord, word: '放学', example: say(['弟弟', '四', '点', '放学', '。'], 'My brother finishes school at four.', 'Adik pulang sekolah jam empat.') },
        { kind: K.NewWord, word: '总是', example: alwaysPhone },
        { kind: K.NewWord, word: '总', example: say(['他', '总', '不', '打扫', '房间', '。'], 'He never cleans his room.', 'Dia tidak pernah membersihkan kamarnya.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 167〕常常 · 总是 · 总 · 又', id: '〔三级 167〕常常 · 总是 · 总 · 又' },
            pattern: 'subject + 常常 / 总是 / 又 + verb',
            rule: {
              en: '常常 is "often" and 总是 (or short 总) is "always"; 总不 means "never". 又 says something happened again. All go before the verb.',
              id: '常常 berarti "sering", 总是 (atau 总) berarti "selalu"; 总不 berarti "tidak pernah". 又 berarti terjadi lagi. Semuanya sebelum kata kerja.',
            },
            examples: [alwaysPhone, say(['他', '又', '忘', '了', '打扫', '房间', '。'], 'He forgot to clean his room again.', 'Dia lupa membersihkan kamar lagi.')],
          },
        },
        { kind: K.ChooseMeaning, word: '平时', options: ['平时', '常常', '放学'] },
        { kind: K.NewWord, word: '哭', example: say(['孩子', '哭', '了', '。'], 'The child started crying.', 'Anak itu menangis.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 220〕verb + 着 + verb: doing two things at once', id: '〔三级 220〕kata kerja + 着 + kata kerja: dua hal sekaligus' },
            pattern: '坐着看 · 哭着说 · 笑着说',
            rule: {
              en: 'Verb + 着 tells how the second action is done: 哭着说 is "say while crying", 坐着看 is "watch sitting down".',
              id: 'Kata kerja + 着 menunjukkan cara tindakan kedua dilakukan: 哭着说 berarti "berkata sambil menangis", 坐着看 berarti "menonton sambil duduk".',
            },
            examples: [
              say(['弟弟', '哭', '着', '说', '，', '我', '不', '想', '洗澡', '。'], 'My brother said, crying, "I don\'t want a bath."', 'Adik berkata sambil menangis, "Saya tidak mau mandi."'),
              say(['爷爷', '坐', '着', '看', '电视', '。'], 'Grandpa is sitting watching TV.', 'Kakek menonton TV sambil duduk.'),
            ],
          },
        },
        { kind: K.Listen, word: '总是', options: ['总是', '常常', '哭'] },
        { kind: K.Build, sentence: alwaysPhone, distractors: ['平时', '哭'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '平时', '几', '点', '睡觉', '？'], 'What time do you usually go to bed?', 'Biasanya kamu tidur jam berapa?'),
          options: [
            say(['我', '平时', '十', '一', '点', '睡觉', '。'], 'I usually go to bed at eleven.', 'Biasanya saya tidur jam sebelas.'),
            say(['孩子', '哭', '了', '。'], 'The child started crying.', 'Anak itu menangis.'),
            say(['他', '总', '不', '打扫', '房间', '。'], 'He never cleans his room.', 'Dia tidak pernah membersihkan kamarnya.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '放学', options: ['放学', '上学', '放'] },
        { kind: K.Tone, word: '哭', options: ['kū', 'kú', 'kù'] },
        { kind: K.Speak, sentence: say(['爷爷', '坐', '着', '看', '电视', '。'], 'Grandpa is sitting watching TV.', 'Kakek menonton TV sambil duduk.') },
        { kind: K.Write, word: '哭', char: '哭' },
        { kind: K.Match, words: ['平时', '常常', '总是', '放学', '哭'] },
      ],
    },
    {
      id: 'hsk3-u5-l4',
      title: { en: 'Uncle’s wedding', id: 'Pernikahan paman' },
      teaches: ['叔叔', '结婚', '爱人', '夫妻', '姐妹'],
      exercises: [
        { kind: K.NewWord, word: '叔叔', example: say(['这', '是', '我', '叔叔', '。'], 'This is my uncle.', 'Ini paman saya.') },
        { kind: K.NewWord, word: '结婚', example: uncleMarried },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 153〕结婚 and 洗澡 take no object', id: '〔三级 153〕结婚 dan 洗澡 tanpa objek' },
            pattern: 'A 跟 / 和 B 结婚 · 在 + place + 洗澡',
            rule: {
              en: '结婚 and 洗澡 already contain their object, so nothing goes after them. Say who you marry with 跟 or 和: 叔叔跟她结婚了, never 结婚她.',
              id: '结婚 dan 洗澡 sudah mengandung objeknya, jadi tidak ada kata benda setelahnya. Sebutkan dengan siapa menikah memakai 跟 atau 和: 叔叔跟她结婚了, bukan 结婚她.',
            },
            examples: [
              say(['叔叔', '跟', '她', '结婚', '了', '。'], 'My uncle married her.', 'Paman menikah dengannya.'),
              say(['弟弟', '每', '天', '晚上', '洗澡', '。'], 'My little brother has a bath every evening.', 'Adik mandi setiap malam.'),
            ],
          },
        },
        { kind: K.NewWord, word: '爱人', example: say(['叔叔', '的', '爱人', '是', '老师', '。'], "My uncle's wife is a teacher.", 'Istri paman seorang guru.') },
        { kind: K.ChooseMeaning, word: '爱人', options: ['爱人', '叔叔', '大人'] },
        { kind: K.NewWord, word: '夫妻', example: say(['他们', '是', '夫妻', '。'], "They're husband and wife.", 'Mereka suami istri.') },
        { kind: K.NewWord, word: '姐妹', example: say(['丽娜', '和', '姐姐', '是', '姐妹', '。'], 'Rina and her older sister are sisters.', 'Rina dan kakaknya bersaudara.') },
        { kind: K.Listen, word: '夫妻', options: ['夫妻', '姐妹', '叔叔'] },
        {
          kind: K.Build,
          sentence: say(['叔叔', '和', '他', '爱人', '来', '我', '家', '了', '。'], 'My uncle and his wife came to our home.', 'Paman dan istrinya datang ke rumah kami.'),
          distractors: ['夫妻', '姐妹'],
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['她', '是', '你', '的', '姐姐', '吗', '？'], 'Is she your older sister?', 'Dia kakakmu?'),
          options: [
            say(['是', '，', '我们', '是', '姐妹', '。'], "Yes, we're sisters.", 'Ya, kami bersaudara.'),
            say(['叔叔', '结婚', '了', '！'], 'My uncle got married!', 'Paman sudah menikah!'),
            say(['他们', '是', '夫妻', '。'], "They're husband and wife.", 'Mereka suami istri.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['你', '叔叔', '什么', '时候', '结婚', '？'], 'When is your uncle getting married?', 'Kapan pamanmu menikah?'),
          options: [
            say(['他', '下', '个', '月', '结婚', '。'], "He's getting married next month.", 'Dia menikah bulan depan.'),
            say(['这', '是', '我', '叔叔', '。'], 'This is my uncle.', 'Ini paman saya.'),
            say(['我们', '是', '姐妹', '。'], "We're sisters.", 'Kami bersaudara.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '叔叔', options: ['叔叔', '爷爷', '哥哥'] },
        { kind: K.Tone, word: '夫妻', options: ['fūqī', 'fúqí', 'fùqì'] },
        { kind: K.Speak, sentence: uncleMarried },
        { kind: K.Write, word: '夫妻', char: '夫' },
        { kind: K.Match, words: ['叔叔', '结婚', '爱人', '夫妻', '姐妹'] },
      ],
    },
    {
      id: 'hsk3-u5-l5',
      title: { en: 'Looking after each other', id: 'Saling menjaga' },
      teaches: ['关心', '照顾', '关系', '生气', '懂得'],
      exercises: [
        { kind: K.NewWord, word: '关心', example: say(['妈妈', '很', '关心', '我们', '。'], 'Mum really cares about us.', 'Ibu sangat peduli pada kami.') },
        { kind: K.NewWord, word: '照顾', example: say(['姐姐', '照顾', '弟弟', '。'], 'My older sister looks after our little brother.', 'Kakak menjaga adik.') },
        { kind: K.ChooseMeaning, word: '照顾', options: ['照顾', '关心', '生气'] },
        { kind: K.NewWord, word: '关系', example: say(['我们', '姐妹', '的', '关系', '很', '好', '。'], 'We sisters get on really well.', 'Hubungan kami kakak-adik sangat baik.') },
        {
          kind: K.NewWord,
          word: '生气',
          example: say(['弟弟', '不', '写', '作业', '，', '妈妈', '生气', '了', '。'], "My brother didn't do his homework, so Mum got angry.", 'Adik tidak mengerjakan PR, ibu jadi marah.'),
        },
        { kind: K.NewWord, word: '懂得', example: say(['弟弟', '懂得', '照顾', '家人', '了', '。'], 'My brother now knows how to look after the family.', 'Adik sekarang sudah tahu cara menjaga keluarga.') },
        {
          kind: K.Grammar,
          card: {
            title: { en: '〔三级 216〕把 + thing + verb (+ 给) + person', id: '〔三级 216〕把 + benda + kata kerja (+ 给) + orang' },
            pattern: '把 + thing + 送 / 给 / 拿 + 给 + person',
            rule: {
              en: 'Use 把 to say you hand something to someone: 把 + the thing, then 送给 / 拿给 / 给 + the person.',
              id: 'Pakai 把 untuk mengatakan memberikan sesuatu kepada seseorang: 把 + bendanya, lalu 送给 / 拿给 / 给 + orangnya.',
            },
            examples: [watchGift, say(['请', '把', '牙刷', '给', '弟弟', '。'], 'Please give the toothbrush to my brother.', 'Tolong berikan sikat gigi itu kepada adik.')],
          },
        },
        { kind: K.Listen, word: '关心', options: ['关心', '关系', '懂得'] },
        { kind: K.Build, sentence: watchGift, distractors: ['关系', '生气'] },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['妈妈', '为什么', '生气', '了', '？'], 'Why is Mum angry?', 'Kenapa ibu marah?'),
          options: [
            say(['弟弟', '又', '没有', '写', '作业', '。'], "My brother didn't do his homework again.", 'Adik tidak mengerjakan PR lagi.'),
            say(['我们', '的', '关系', '很', '好', '。'], 'We get on really well.', 'Hubungan kami sangat baik.'),
            say(['叔叔', '结婚', '了', '。'], 'My uncle got married.', 'Paman sudah menikah.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Wang,
          prompt: say(['你', '家', '谁', '照顾', '弟弟', '？'], 'Who looks after your little brother at home?', 'Di rumahmu siapa yang menjaga adik?'),
          options: [
            say(['平时', '是', '姐姐', '照顾', '他', '。'], 'Usually my older sister looks after him.', 'Biasanya kakak yang menjaganya.'),
            say(['妈妈', '生气', '了', '。'], 'Mum is angry.', 'Ibu marah.'),
            say(['这', '是', '我', '的', '新', '牙刷', '。'], 'This is my new toothbrush.', 'Ini sikat gigi baruku.'),
          ],
          answer: 0,
        },
        { kind: K.ChooseHanzi, word: '关系', options: ['关系', '关心', '照顾'] },
        { kind: K.Tone, word: '照顾', options: ['zhāogù', 'zhàogù', 'zhǎogù'] },
        { kind: K.Speak, sentence: say(['妈妈', '很', '关心', '我们', '。'], 'Mum really cares about us.', 'Ibu sangat peduli pada kami.') },
        { kind: K.Write, word: '关心', char: '心' },
        { kind: K.Match, words: ['关心', '照顾', '关系', '生气', '懂得'] },
      ],
    },
    HSK3_U5_TEXT,
    {
      id: 'hsk3-u5-l6',
      title: { en: 'Review: home and family', id: 'Ulasan: rumah dan keluarga' },
      teaches: [],
      exercises: [
        { kind: K.ChooseMeaning, word: '洗衣机', options: ['洗衣机', '牙刷', '房间'] },
        {
          kind: K.Build,
          sentence: say(['妈妈', '把', '衣服', '洗', '得', '很', '干净', '。'], 'Mum washed the clothes really clean.', 'Ibu mencuci baju sampai bersih sekali.'),
          distractors: ['脏', '放'],
        },
        { kind: K.Listen, word: '照顾', options: ['照顾', '打扫', '叔叔'] },
        {
          kind: K.Respond,
          speaker: Character.Li,
          prompt: say(['星期', '六', '你', '在', '家', '做', '什么', '？'], 'What do you do at home on Saturdays?', 'Hari Sabtu kamu melakukan apa di rumah?'),
          options: [
            say(['我', '帮', '妈妈', '打扫', '房间', '。'], 'I help Mum clean the rooms.', 'Saya membantu ibu membersihkan kamar.'),
            say(['他们', '是', '夫妻', '。'], "They're husband and wife.", 'Mereka suami istri.'),
            say(['孩子', '哭', '了', '。'], 'The child started crying.', 'Anak itu menangis.'),
          ],
          answer: 0,
        },
        {
          kind: K.Respond,
          speaker: Character.Rina,
          prompt: say(['你', '弟弟', '平时', '放学', '回', '家', '做', '什么', '？'], 'What does your brother usually do after school?', 'Biasanya adikmu melakukan apa setelah pulang sekolah?'),
          options: [
            say(['他', '常常', '玩', '手机', '，', '妈妈', '总是', '生气', '。'], 'He often plays on his phone, and Mum is always cross.', 'Dia sering main ponsel, ibu selalu marah.'),
            say(['叔叔', '的', '爱人', '是', '老师', '。'], "My uncle's wife is a teacher.", 'Istri paman seorang guru.'),
            say(['这', '是', '洗衣机', '。'], "That's the washing machine.", 'Itu mesin cuci.'),
          ],
          answer: 0,
        },
        {
          kind: K.Build,
          sentence: say(['大人', '要', '关心', '孩子', '。'], 'Grown-ups should care about children.', 'Orang dewasa harus peduli pada anak-anak.'),
          distractors: ['照顾', '姐妹'],
        },
        { kind: K.ChooseHanzi, word: '牙刷', options: ['牙刷', '刷', '洗澡'] },
        {
          kind: K.Speak,
          sentence: say(['我', '把', '脏', '衣服', '放', '到', '洗衣机', '里', '了', '。'], "I've put the dirty clothes into the washing machine.", 'Saya sudah memasukkan baju kotor ke mesin cuci.'),
        },
        { kind: K.Write, word: '干净', char: '干' },
        { kind: K.Match, words: ['把', '总', '结婚', '懂得', '洗澡'] },
      ],
    },
  ],
};
