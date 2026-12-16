import { bi, question as q } from '../build';
import { fig } from '../figures';
import { CscaSource, CscaSubject, type CscaPaper } from '../types';

/**
 * CHEMISTRY_SAMPLE is CSC's official CSCA chemistry sample (docs/csca/official/sample-chemistry.pdf),
 * every question, figure and the answer key word for word in both its Chinese and English
 * versions, slips included (question 8 names element Y, then A). Hui chose (12-16) to offer
 * it as a mock labelled 官方样题原题.
 */
export const CHEMISTRY_SAMPLE: CscaPaper = {
  id: 'csca-chemistry-sample',
  subject: CscaSubject.Chemistry,
  source: CscaSource.OfficialSample,
  minutes: 25,
  note: { zh: '原子量：O: 16　Na: 23　Cu: 64', en: 'Atomic mass: O: 16　Na: 23　Cu: 64' },
  questions: [
    q('下列物质加入水中，所得溶液 pH 可能为 4 的是(　　).', 'Which of the following substances, when added to water, may result in a solution with a pH of 4? (　　).', ['NaOH', ['乙酸', 'Acetic acid'], ['蔗糖', 'Sucrose'], ['食盐', 'Salt']], 'B'),
    q(
      '实验室制备下列气体时，所用方法正确的是(　　).',
      'What is the correct method used for preparing the following gases in the laboratory? (　　).',
      [
        ['使用电石 CaC_2 与水反应制备乙炔气体', 'Preparation of acetylene gas by reacting calcium carbide CaC_2 with water'],
        ['加热 MnO_2 反应制备氧气', 'Preparation of Oxygen by Heating MnO_2 Reaction'],
        ['使用锌与浓硫酸反应制备氢气', 'Preparation of hydrogen gas by reacting zinc with concentrated sulfuric acid'],
        ['制二氧化碳时，用排水法或向上排空气法收集气体', 'When producing carbon dioxide, gas is collected using drainage or upward air discharge methods'],
      ],
      'A',
    ),
    q(
      '已知 KNO_3 的溶解度随着温度升高而变大，下列方法可以使 KNO_3 饱和溶液变成不饱和溶液的是(　　).',
      'It is known that the solubility of KNO_3 increases with temperature. Which of the following methods can make a saturated solution of KNO_3 become an unsaturated solution? (　　).',
      [['蒸发溶剂', 'Evaporative solvent'], ['降温', 'Cooling down'], ['加水', 'Adding water'], ['加硝酸钾', 'Adding potassium nitrate']],
      'C',
    ),
    q(
      '10% 的 KCl 溶液 90 克，加入 10 克 KCl 完全溶解后得到的溶液中溶质的质量分数是(　　).',
      'What is the mass fraction of solute in the solution obtained by adding 90 grams of 10% KCl solution and completely dissolving 10 grams of KCl? (　　).',
      ['10%', '20%', '19%', '21.1%'],
      'C',
    ),
    q('下列是 C_2H_4 的同系物的是(　　).', 'Which of the following are homologues of C_2H_4? (　　).', ['C_2H_6', 'C_2H_2', 'C_3H_6', 'C_3H_8'], 'C'),
    q(
      '使用 CO 与氧化铜反应，得到 6.4 克铜，生成气体的体积在标准状况下为(　　).',
      'Using CO to react with copper oxide, 6.4 grams of copper were obtained, and the volume of gas generated under standard conditions is (　　).',
      ['22.4 L', '1 L', '11.2 L', '2.24 L'],
      'D',
    ),
    q(
      '下列各组中，互为同素异形体的是(　　).',
      'Which of the following groups consists of allotropes of the same element? (　　).',
      [['CH_4 与 C_3H_8', 'CH_4 and C_3H_8'], ['金刚石与石墨', 'Diamond and graphite'], ['CO 与 CO_2', 'CO and CO_2'], ['^{12}C 与 ^{14}C', '^{12}C and ^{14}C']],
      'B',
    ),
    q(
      'Y^{2-} 的核外有 x 个电子，相对原子质量是 m，那么 A 元素原子核外中的中子数是(　　).',
      'There are x electrons outside the nucleus of Y^{2-}, with a relative atomic mass of m, so the number of neutrons in the nucleus of element A is (　　).',
      ['m-x+2', 'm-x-2', 'm+x+2', 'm+x-2'],
      'A',
    ),
    q('常温下，100 mL 0.05 mol·L^{-1} 的 H_2SO_4 溶液 pH 是(　　).', 'At room temperature, the pH of a 100 mL 0.05 mol·L^{-1} H_2SO_4 solution is (　　).', ['3', '1', '0.1', '0.05'], 'B'),
    q(
      '对于吸热反应 C(s) + H_2O(g) ⇌ CO(g) + H_2(g)，能使平衡逆向移动的是(　　).',
      'For the endothermic reaction C(s) + H_2O(g) ⇌ CO(g) + H_2(g), what can cause the equilibrium to shift in the opposite direction? (　　).',
      [
        ['升温　降压', 'Increase temperature, decrease pressure'],
        ['升温　增压', 'Increase temperature, increase pressure'],
        ['降温　降压', 'Decrease temperature, decrease pressure'],
        ['降温　增压', 'Decrease temperature, increase pressure'],
      ],
      'D',
    ),
    q(
      '6.9 g 金属钠在空气中充分燃烧，将燃烧产物投入足量的水中，反应后放出的气体的质量是(　　).',
      '6.9 g of metallic sodium is fully burned in air, and the combustion product is added to sufficient water. The mass of the gas released after the reaction is (　　).',
      ['23.4 g', '11.7 g', '2.4 g', '4.8 g'],
      'C',
    ),
    q(
      '下列反应属于加成反应的是(　　).',
      'Which of the following reactions belongs to addition reactions? (　　).',
      [
        ['乙烯使溴水褪色', 'Ethylene causes fading of bromine water'],
        ['乙炔使酸性高锰酸钾褪色', 'Acetylene causes the fading of acidic potassium permanganate'],
        ['苯酚与溴水反应', 'Phenol reacts with bromine water'],
        ['苯和浓硫酸加热条件下反应', 'Reaction between benzene and concentrated sulfuric acid under heating conditions'],
      ],
      'A',
    ),
    q(
      '下列说法正确的是(　　).',
      'Which of the following statements is correct? (　　).',
      [
        { text: bi(['基态 _6C 原子价电子排布图：', 'Ground state _6C atomic valence electron arrangement diagram:']), figure: fig('chemistry-q13a') },
        { text: bi(['_{17}Cl^{-} 结构示意图：', 'Structure diagram of _{17}Cl^{-}:']), figure: fig('chemistry-q13b') },
        { text: bi(['KCl 形成过程：', 'The formation of KCl:']), figure: fig('chemistry-q13c') },
        ['基态 _{11}Na 原子的核外电子排布式：1s^2 2s^2 2p^6 3s^1', 'The arrangement of extranuclear electrons in the ground state _{11}Na atom: 1s^2 2s^2 2p^6 3s^1'],
      ],
      'D',
    ),
    q(
      '在无色透明的酸性溶液中，下列离子能大量共存的是(　　).',
      'In a colorless and transparent acidic solution, which of the following ions can coexist in large quantities? (　　).',
      ['K^+、Cu^{2+}、NO_3^-、SO_4^{2-}', 'CO_3^{2-}、Na^+、Cl^-、SO_4^{2-}', 'K^+、Cl^-、NO_3^-、Mg^{2+}', 'Na^+、Ba^{2+}、NO_3^-、SO_4^{2-}'],
      'C',
    ),
    q(
      '下列有关操作错误的是(　　).',
      'Which of the following operations is wrong? (　　).',
      [
        { text: bi(['读', 'Read']), figure: fig('chemistry-q15a') },
        { text: bi(['闻', 'Smell']), figure: fig('chemistry-q15b') },
        { text: bi(['拿', 'Take']), figure: fig('chemistry-q15c') },
        { text: bi(['滴', 'Drip']), figure: fig('chemistry-q15d') },
      ],
      'C',
    ),
    q(
      '用如图装置制取干燥的气体（a、b 表示加入的试剂），能实现的是(　　).',
      'Using the device shown in the figure, which of the following dry gases can be produced? (　　). (a and b represent the added reagents)',
      [
        ['气体：H_2S；a：稀 H_2SO_4；b：FeS', 'Gas: H_2S; a: dilute H_2SO_4; b: FeS'],
        ['气体：O_2；a：H_2O_2 溶液；b：MnO_2', 'Gas: O_2; a: H_2O_2 solution; b: MnO_2'],
        ['气体：NO_2；a：浓 HNO_3；b：铁片', 'Gas: NO_2; a: concentrated HNO_3; b: iron sheets'],
        ['气体：Cl_2；a：稀盐酸；b：MnO_2', 'Gas: Cl_2; a: dilute hydrochloric acid; b: MnO_2'],
      ],
      'B',
      fig('chemistry-q16', 'chemistry-q16-en'),
    ),
    q(
      '实验室进行粗盐提纯时，需除去 Ca^{2+}、Mg^{2+} 和 SO_4^{2-}，所用试剂及添加顺序为(　　).',
      'When performing crude salt purification in the laboratory, it is necessary to remove Ca^{2+}, Mg^{2+}, and SO_4^{2-}. The reagents used and the order of addition are (　　).',
      ['BaCl_2, Na_2CO_3, NaOH, HCl', 'Na_2CO_3, BaCl_2, HCl, NaOH', 'NaOH, Na_2CO_3, HCl', 'Na_2CO_3, NaOH, HCl'],
      'A',
    ),
    q(
      '若将铜丝插入热浓硫酸中进行如图所示的探究实验（a-d 均为浸有相应试液的棉花），下列分析正确的是(　　).',
      'If a copper wire is inserted into hot concentrated sulfuric acid for the exploration experiment shown in the figure (a-d are cotton soaked in the corresponding test solution), which of the following analyses is correct? (　　).',
      [
        ['a 处变红，说明 SO_2 是酸性氧化物', 'Turning red at point a indicates that SO_2 is an acidic oxide'],
        ['b 处褪色，均说明 SO_2 具有氧化性', 'Fading at point b indicates that SO_2 has oxidizing properties'],
        ['c 褪色，均说明 SO_2 具有漂白性', 'c fading indicates that SO_2 has bleaching properties'],
        ['Cu 与浓硫酸反应，只体现 H_2SO_4 的酸性', 'The reaction between Cu and concentrated sulfuric acid only reflects the acidity of H_2SO_4'],
      ],
      'A',
      fig('chemistry-q18', 'chemistry-q18-en'),
    ),
    q(
      '以氯化锌溶液为电解液，以含 Cu 的粗锌废料做为电极进行电解，得到纯度高的锌。该过程中正确的是(　　).',
      'Using zinc chloride solution as electrolyte and crude zinc waste containing Cu as electrode for electrolysis, high-purity zinc is obtained. What is correct in this process? (　　).',
      [
        ['阴极发生的反应为 Zn-2e^-=Zn^{2+}', 'The reaction that occurs at the cathode is Zn-2e^-=Zn^{2+}'],
        ['阳极上氯离子被氧化', 'Chlorine ions on the anode are oxidized'],
        ['粗锌作为阴极', 'Coarse zinc as cathode'],
        ['氯化锌的浓度不变', 'The concentration of zinc chloride remains unchanged'],
      ],
      'D',
    ),
    q(
      'W、X、Y、Z 为四种短周期主族元素，原子序数依次增大。XY 是一种无色的气体，与 Y_2 在常温下反应可以得到棕色气体 XY_2。Z 原子在同周期中原子半径最大，Z 的单质与 W_2Y 反应可得气体 W_2。下列说法错误的是(　　).',
      "W, X, Y, and Z are four short period main group elements, with increasing atomic numbers in sequence. XY is a colorless gas that can react with Y_2 at room temperature to obtain brown gas XY_2. Z atom has the largest atomic radius in the same period, and the reaction of Z's elemental with W_2Y yields gas W_2. Which of the following statements is incorrect? (　　).",
      [
        ['XY_2 与 W_2Y 反应可得到 XY', 'XY_2 reacts with W_2Y to obtain XY'],
        ['Z 的焰色反应是紫色', 'The flame color reaction of Z is purple'],
        ['Y_3 和 Y_2 是同素异形体', 'Y_3 and Y_2 are allotropes'],
        ['XW_3 可使湿润的红色石蕊试试纸变蓝', 'XW_3 can turn wet red litmus test paper blue'],
      ],
      'B',
    ),
  ],
};
