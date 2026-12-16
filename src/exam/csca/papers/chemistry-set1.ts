import { question as q } from '../build';
import { CscaSource, CscaSubject, type CscaPaper } from '../types';

/**
 * CHEMISTRY_SET1 is our first original CSCA chemistry practice paper: 20 questions covering
 * the four parts of the 2025 syllabus (basic concepts and calculation, properties and
 * reactions, theory, experiments and industry), written to the sample's level without
 * reusing its questions. It needs no figures.
 */
export const CHEMISTRY_SET1: CscaPaper = {
  id: 'csca-chemistry-set1',
  subject: CscaSubject.Chemistry,
  source: CscaSource.Original,
  minutes: 25,
  note: { zh: '原子量：C: 12　O: 16　Na: 23　Cl: 35.5', en: 'Atomic mass: C: 12　O: 16　Na: 23　Cl: 35.5' },
  questions: [
    q(
      '下列物质属于纯净物的是(　　).',
      'Which of the following is a pure substance? (　　).',
      [
        ['空气', 'Air'],
        ['盐酸', 'Hydrochloric acid'],
        ['冰水混合物', 'A mixture of ice and water'],
        ['石灰水', 'Limewater'],
      ],
      'C',
    ),
    q('4.4 g CO_2 的物质的量是(　　).', 'The amount of substance in 4.4 g of CO_2 is (　　).', ['0.2 mol', '0.1 mol', '1 mol', '4.4 mol'], 'B'),
    q('标准状况下，11.2 L O_2 的质量是(　　).', 'At standard conditions, the mass of 11.2 L of O_2 is (　　).', ['32 g', '8 g', '11.2 g', '16 g'], 'D'),
    q(
      '配制 500 mL 0.2 mol·L^{−1} 的 NaCl 溶液，需要 NaCl 的质量是(　　).',
      'To prepare 500 mL of 0.2 mol·L^{−1} NaCl solution, the mass of NaCl needed is (　　).',
      ['5.85 g', '11.7 g', '2.925 g', '58.5 g'],
      'A',
    ),
    q('常温下，将 pH = 3 的盐酸稀释 10 倍，所得溶液的 pH 是(　　).', 'At room temperature, hydrochloric acid with pH = 3 is diluted 10 times. The pH of the diluted solution is (　　).', ['2', '3', '4', '7'], 'C'),
    q(
      '同温同压下，相同体积的 H_2 和 O_2 的质量之比是(　　).',
      'At the same temperature and pressure, the mass ratio of equal volumes of H_2 and O_2 is (　　).',
      ['1 : 16', '1 : 8', '1 : 1', '16 : 1'],
      'A',
    ),
    q(
      '下列化学方程式书写正确的是(　　).',
      'Which of the following chemical equations is written correctly? (　　).',
      ['Fe + CuSO_4 = FeSO_4 + Cu', '2Fe + 6HCl = 2FeCl_3 + 3H_2↑', 'Cu + 2HCl = CuCl_2 + H_2↑', 'Na + H_2O = NaOH + H_2↑'],
      'A',
    ),
    q('下列气体中，能使湿润的红色石蕊试纸变蓝的是(　　).', 'Which of the following gases turns moist red litmus paper blue? (　　).', ['HCl', 'NH_3', 'CO_2', 'Cl_2'], 'B'),
    q(
      '下列物质中，既能与盐酸反应，又能与氢氧化钠溶液反应的是(　　).',
      'Which of the following reacts with both hydrochloric acid and sodium hydroxide solution? (　　).',
      ['MgO', 'Fe_2O_3', 'CuO', 'Al_2O_3'],
      'D',
    ),
    q(
      '甲烷与氯气在光照条件下发生的反应属于(　　).',
      'The reaction between methane and chlorine under light is (　　).',
      [
        ['加成反应', 'an addition reaction'],
        ['取代反应', 'a substitution reaction'],
        ['氧化反应', 'an oxidation reaction'],
        ['聚合反应', 'a polymerization reaction'],
      ],
      'B',
    ),
    q(
      '下列实验操作正确的是(　　).',
      'Which of the following laboratory operations is correct? (　　).',
      [
        ['用燃着的酒精灯去点燃另一盏酒精灯', 'Lighting one alcohol lamp with another burning alcohol lamp'],
        ['把鼻孔凑到试剂瓶口闻气体的气味', 'Putting your nose right at the mouth of a reagent bottle to smell a gas'],
        ['稀释浓硫酸时，把浓硫酸沿器壁慢慢注入水中，并不断搅拌', 'Diluting concentrated sulfuric acid by pouring it slowly down the wall of the container into water while stirring'],
        ['用手直接拿取天平的砝码', 'Picking up the weights of a balance with bare hands'],
      ],
      'C',
    ),
    q(
      '在反应 Cl_2 + 2KI = 2KCl + I_2 中，氧化剂是(　　).',
      'In the reaction Cl_2 + 2KI = 2KCl + I_2, the oxidizing agent is (　　).',
      ['Cl_2', 'KI', 'KCl', 'I_2'],
      'A',
    ),
    q(
      '下列离子方程式书写正确的是(　　).',
      'Which of the following ionic equations is written correctly? (　　).',
      [
        ['碳酸钙与盐酸反应：CO_3^{2−} + 2H^+ = CO_2↑ + H_2O', 'Calcium carbonate with hydrochloric acid: CO_3^{2−} + 2H^+ = CO_2↑ + H_2O'],
        ['铁与稀硫酸反应：2Fe + 6H^+ = 2Fe^{3+} + 3H_2↑', 'Iron with dilute sulfuric acid: 2Fe + 6H^+ = 2Fe^{3+} + 3H_2↑'],
        ['氢氧化钠溶液与盐酸反应：OH^− + H^+ = H_2O', 'Sodium hydroxide solution with hydrochloric acid: OH^− + H^+ = H_2O'],
        ['铜与硝酸银溶液反应：Cu + Ag^+ = Cu^{2+} + Ag', 'Copper with silver nitrate solution: Cu + Ag^+ = Cu^{2+} + Ag'],
      ],
      'C',
    ),
    q(
      '检验某溶液中是否含有 Cl^−，应选用的试剂是(　　).',
      'To test a solution for Cl^−, the reagents to use are (　　).',
      [
        ['BaCl_2 溶液', 'BaCl_2 solution'],
        ['稀硝酸和 AgNO_3 溶液', 'Dilute nitric acid and AgNO_3 solution'],
        ['NaOH 溶液', 'NaOH solution'],
        ['KSCN 溶液', 'KSCN solution'],
      ],
      'B',
    ),
    q(
      '某氯原子的质子数为 17，质量数为 37，则它的中子数是(　　).',
      'A chlorine atom has 17 protons and a mass number of 37. Its number of neutrons is (　　).',
      ['17', '37', '20', '54'],
      'C',
    ),
    q('下列元素中，非金属性最强的是(　　).', 'Which of the following elements is the most non-metallic? (　　).', ['N', 'O', 'Cl', 'F'], 'D'),
    q('下列物质中，只含有离子键的是(　　).', 'Which of the following contains only ionic bonds? (　　).', ['NaCl', 'NaOH', 'HCl', 'H_2O'], 'A'),
    q(
      '下列措施中，一定能加快化学反应速率的是(　　).',
      'Which of the following always speeds up a chemical reaction? (　　).',
      [
        ['增加固体反应物的用量', 'Adding more of a solid reactant'],
        ['降低反应物的浓度', 'Lowering the concentration of a reactant'],
        ['增大压强', 'Raising the pressure'],
        ['升高温度', 'Raising the temperature'],
      ],
      'D',
    ),
    q(
      '工业合成氨的反应为 N_2 + 3H_2 ⇌ 2NH_3，正反应是放热反应。下列说法正确的是(　　).',
      'Ammonia is made industrially by N_2 + 3H_2 ⇌ 2NH_3, where the forward reaction gives out heat. Which of the following statements is correct? (　　).',
      [
        ['使用催化剂可以提高 NH_3 的平衡产率', 'A catalyst raises the equilibrium yield of NH_3'],
        ['增大压强，平衡向正反应方向移动', 'Raising the pressure shifts the equilibrium in the forward direction'],
        ['升高温度，平衡向正反应方向移动', 'Raising the temperature shifts the equilibrium in the forward direction'],
        ['达到平衡时，N_2 和 H_2 全部转化为 NH_3', 'At equilibrium, all the N_2 and H_2 has turned into NH_3'],
      ],
      'B',
    ),
    q('下列物质属于强电解质的是(　　).', 'Which of the following is a strong electrolyte? (　　).', ['CH_3COOH', 'NH_3·H_2O', 'H_2O', 'NaCl'], 'D'),
  ],
};
