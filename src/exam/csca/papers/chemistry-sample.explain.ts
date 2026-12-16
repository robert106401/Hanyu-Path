/**
 * CHEMISTRY_SAMPLE_EXPLAINED holds our worked solution to each question of the official
 * chemistry sample, in order, as [Chinese, English]. CSC publishes only the answer key; these are ours.
 */
export const CHEMISTRY_SAMPLE_EXPLAINED: readonly (readonly [string, string])[] = [
  [
    'pH = 4 的溶液呈酸性。乙酸是弱酸，溶于水显酸性。NaOH 溶液呈碱性，蔗糖和食盐的水溶液呈中性。选 B。',
    'A solution with pH 4 is acidic. Acetic acid is a weak acid and gives an acidic solution. NaOH gives a basic solution; sucrose and salt give neutral ones. Answer B.',
  ],
  [
    'A：CaC_2 + 2H_2O = Ca(OH)_2 + C_2H_2↑，是实验室制乙炔的方法，正确。B：单独加热 MnO_2 不能制氧气，MnO_2 在制氧中只作催化剂。C：浓硫酸有强氧化性，与锌反应生成 SO_2，不生成 H_2。D：CO_2 能溶于水，不能用排水法收集。选 A。',
    'A: CaC_2 + 2H_2O = Ca(OH)_2 + C_2H_2↑ is the lab method for acetylene, so A is correct. B: heating MnO_2 on its own gives no oxygen; MnO_2 is only a catalyst when making oxygen. C: concentrated sulfuric acid is strongly oxidizing and gives SO_2 with zinc, not H_2. D: CO_2 dissolves in water, so it cannot be collected over water. Answer A.',
  ],
  [
    '加水后，溶剂增多，同温度下能溶解更多 KNO_3，溶液变成不饱和溶液。蒸发溶剂和降温都会析出晶体，溶液仍饱和；饱和溶液里再加 KNO_3 也不会溶解。选 C。',
    'Adding water gives more solvent, which can dissolve more KNO_3 at the same temperature, so the solution becomes unsaturated. Evaporating solvent or cooling makes crystals come out and the solution stays saturated; extra KNO_3 will not dissolve in a saturated solution. Answer C.',
  ],
  [
    '原溶液中 KCl 的质量为 90 g × 10% = 9 g。加入 10 g 后，溶质为 19 g，溶液为 100 g，质量分数 = \\frac{19}{100} = 19%，选 C。',
    'The original solution holds 90 g × 10% = 9 g of KCl. After adding 10 g there are 19 g of solute in 100 g of solution, a mass fraction of \\frac{19}{100} = 19%. Answer C.',
  ],
  [
    '同系物结构相似，分子组成相差一个或若干个 CH_2。C_2H_4 是乙烯（烯烃），C_3H_6 也可能是环丙烷，本题按丙烯理解，比乙烯多一个 CH_2，是它的同系物。C_2H_6、C_3H_8 是烷烃，C_2H_2 是炔烃。选 C。',
    'Homologues have the same kind of structure and differ by one or more CH_2 groups. C_2H_4 is ethene, an alkene; C_3H_6 could also be cyclopropane, but read here as propene, has one more CH_2 and is its homologue. C_2H_6 and C_3H_8 are alkanes, and C_2H_2 is an alkyne. Answer C.',
  ],
  [
    'CO + CuO → Cu + CO_2（加热）。6.4 g Cu 是 \\frac{6.4}{64} = 0.1 mol，生成 0.1 mol CO_2，标准状况下体积为 0.1 × 22.4 L = 2.24 L，选 D。',
    'CO + CuO → Cu + CO_2 (heated). 6.4 g of Cu is \\frac{6.4}{64} = 0.1 mol, which goes with 0.1 mol of CO_2. At standard conditions that is 0.1 × 22.4 L = 2.24 L. Answer D.',
  ],
  [
    '同素异形体是同一种元素形成的不同单质。金刚石和石墨都是碳的单质，选 B。A 是两种化合物（同系物），C 是两种化合物，D 是同一元素的不同原子（同位素）。',
    'Allotropes are different elemental forms of the same element. Diamond and graphite are both forms of carbon. Answer B. A is two compounds (homologues), C is two compounds, and D is two atoms of one element (isotopes).',
  ],
  [
    '题中的 A 元素就是 Y（原卷前后字母不一致）。Y^{2-} 是 Y 原子得到 2 个电子形成的，所以质子数 = x − 2。质量数近似等于相对原子质量 m，中子数 = m − (x − 2) = m − x + 2，选 A。',
    'Element A in the question is Y (the paper changes the letter). Y^{2-} is a Y atom that has gained 2 electrons, so its proton number is x − 2. The mass number is about the relative atomic mass m, so the number of neutrons is m − (x − 2) = m − x + 2. Answer A.',
  ],
  [
    'H_2SO_4 是二元强酸，完全电离：c(H^+) = 2 × 0.05 = 0.1 mol·L^{-1}，pH = −lg 0.1 = 1。溶液体积不影响浓度。选 B。',
    'H_2SO_4 is a strong acid with two H^+ per molecule and ionizes fully: c(H^+) = 2 × 0.05 = 0.1 mol·L^{-1}, so pH = −lg 0.1 = 1. The volume does not change the concentration. Answer B.',
  ],
  [
    '正反应吸热，降温使平衡向放热的逆反应方向移动。正反应气体分子数由 1 变为 2（C 是固体，不计），增压使平衡向气体分子数少的逆反应方向移动。所以降温、增压都使平衡逆向移动，选 D。',
    'The forward reaction takes in heat, so cooling shifts the equilibrium towards the heat-releasing reverse reaction. Going forward, the gas molecules go from 1 to 2 (C is a solid and does not count), so raising the pressure shifts it towards fewer gas molecules, also the reverse reaction. Answer D.',
  ],
  [
    '6.9 g Na 是 \\frac{6.9}{23} = 0.3 mol。钠在空气中充分燃烧生成 Na_2O_2，共 0.15 mol。2Na_2O_2 + 2H_2O = 4NaOH + O_2↑，生成 O_2 0.075 mol，质量 0.075 × 32 g = 2.4 g，选 C。',
    '6.9 g of Na is \\frac{6.9}{23} = 0.3 mol. Sodium burning fully in air gives Na_2O_2: 0.15 mol. With water, 2Na_2O_2 + 2H_2O = 4NaOH + O_2↑ gives 0.075 mol of O_2, which is 0.075 × 32 g = 2.4 g. Answer C.',
  ],
  [
    '乙烯含碳碳双键，与 Br_2 发生加成反应生成 1,2-二溴乙烷，使溴水褪色，选 A。B 是氧化反应；C 苯酚与溴水生成三溴苯酚，是取代反应；D 苯的磺化也是取代反应。',
    'Ethene has a C=C double bond and adds Br_2 to give 1,2-dibromoethane, which removes the colour of bromine water. Answer A. B is an oxidation; C, phenol with bromine water giving tribromophenol, is a substitution; D, the sulfonation of benzene, is also a substitution.',
  ],
  [
    'D 正确：Na 有 11 个电子，基态排布 1s^2 2s^2 2p^6 3s^1。A：基态碳的价电子是 2s^2 2p^2，2s 轨道应有 2 个电子，图中是激发态。B：Cl^- 的核电荷数是 +17，图中 +18 是氩原子。C：KCl 是离子化合物，形成过程应写成 K^+ 和带方括号、带负电荷的 Cl^-，图中写成了共用电子对。选 D。',
    'D is correct: Na has 11 electrons, and its ground state is 1s^2 2s^2 2p^6 3s^1. A: ground-state carbon has valence electrons 2s^2 2p^2, so the 2s box needs 2 electrons; the picture shows an excited state. B: Cl^- has a nuclear charge of +17; +18 is an argon atom. C: KCl is ionic, so its formation should show K^+ and a bracketed, negatively charged Cl^-; the picture shows a shared pair instead. Answer D.',
  ],
  [
    '溶液无色且呈酸性（含大量 H^+）。A：Cu^{2+} 呈蓝色。B：CO_3^{2-} 与 H^+ 反应生成 CO_2 和水。D：Ba^{2+} 与 SO_4^{2-} 生成 BaSO_4 沉淀。C 中四种离子无色，彼此不反应，也不与 H^+ 反应，选 C。',
    'The solution is colourless and acidic (much H^+). A: Cu^{2+} is blue. B: CO_3^{2-} reacts with H^+ to give CO_2 and water. D: Ba^{2+} and SO_4^{2-} form a BaSO_4 precipitate. The four ions in C are colourless and react neither with each other nor with H^+. Answer C.',
  ],
  [
    'C 图是直接用手去拿正在加热的蒸发皿，会烫伤，应该用坩埚钳。A 读数时视线与液体凹液面最低处相平，B 用手轻轻扇动使少量气体飘进鼻孔，D 胶头滴管垂直悬空在试管口上方滴加，都是正确操作。选 C。',
    'Picture C shows taking a hot evaporating dish off the heat with a bare hand, which burns; crucible tongs should be used. A reads the scale with the eye level with the bottom of the meniscus, B wafts a little gas towards the nose, and D holds the dropper upright above the mouth of the tube: all correct. Answer C.',
  ],
  [
    '这套装置不加热，生成的气体再经浓硫酸干燥。B：H_2O_2 在 MnO_2 催化下常温分解生成 O_2，O_2 可用浓硫酸干燥，能实现。A：H_2S 有还原性，会被浓硫酸氧化，不能用浓硫酸干燥。C：常温下铁遇浓硝酸钝化，得不到 NO_2。D：稀盐酸与 MnO_2 不反应，制 Cl_2 要用浓盐酸并加热。选 B。',
    'This set-up has no heating, and the gas is dried by concentrated sulfuric acid. B: H_2O_2 decomposes at room temperature with MnO_2 as catalyst to give O_2, which concentrated sulfuric acid can dry. A: H_2S is a reducing agent and is oxidized by concentrated sulfuric acid, so it cannot be dried this way. C: iron is passivated by concentrated nitric acid at room temperature, so no NO_2 forms. D: dilute hydrochloric acid does not react with MnO_2; making Cl_2 needs concentrated HCl and heat. Answer B.',
  ],
  [
    'BaCl_2 除 SO_4^{2-}，NaOH 除 Mg^{2+}，Na_2CO_3 除 Ca^{2+} 和过量的 Ba^{2+}，所以 Na_2CO_3 必须加在 BaCl_2 之后；过滤后最后加盐酸，除去过量的 CO_3^{2-} 和 OH^-。A 的顺序符合要求。B 中 BaCl_2 在 Na_2CO_3 之后，过量 Ba^{2+} 除不掉，且盐酸不是最后加；C、D 没有 BaCl_2，除不掉 SO_4^{2-}。选 A。',
    'BaCl_2 removes SO_4^{2-}, NaOH removes Mg^{2+}, and Na_2CO_3 removes Ca^{2+} and the extra Ba^{2+}, so Na_2CO_3 must come after BaCl_2. After filtering, hydrochloric acid goes in last to remove the extra CO_3^{2-} and OH^-. A follows this order. In B, BaCl_2 comes after Na_2CO_3, so extra Ba^{2+} stays, and HCl is not last; C and D have no BaCl_2, so SO_4^{2-} stays. Answer A.',
  ],
  [
    '铜与热浓硫酸反应：Cu + 2H_2SO_4(浓) → CuSO_4 + SO_2↑ + 2H_2O（加热）。A：SO_2 与水生成亚硫酸，使紫色石蕊变红，说明 SO_2 是酸性氧化物，正确。B：品红褪色说明 SO_2 有漂白性，不是氧化性。C：酸性 KMnO_4 褪色是因为 SO_2 有还原性，不是漂白性。D：浓硫酸在反应中既表现酸性，又表现强氧化性。选 A。',
    'Copper with hot concentrated sulfuric acid: Cu + 2H_2SO_4 (conc.) → CuSO_4 + SO_2↑ + 2H_2O (heated). A: SO_2 and water form sulfurous acid, which turns purple litmus red, so SO_2 is an acidic oxide: correct. B: magenta losing its colour shows that SO_2 bleaches, not that it oxidizes. C: acidic KMnO_4 loses its colour because SO_2 is a reducing agent, not because it bleaches. D: the concentrated acid acts both as an acid and as a strong oxidizing agent. Answer A.',
  ],
  [
    '这是电解精炼锌：粗锌作阳极，纯锌作阴极。阳极 Zn − 2e^- = Zn^{2+}（Cu 不如 Zn 活泼，不溶解），阴极 Zn^{2+} + 2e^- = Zn。A 写的是阳极反应；B 阳极被氧化的是锌，不是氯离子；C 粗锌应作阳极。阳极溶解多少 Zn^{2+}，阴极就析出多少锌，所以 ZnCl_2 浓度不变，选 D。',
    'This is the electrolytic refining of zinc: crude zinc is the anode and pure zinc the cathode. At the anode Zn − 2e^- = Zn^{2+} (Cu is less reactive than Zn and does not dissolve); at the cathode Zn^{2+} + 2e^- = Zn. A gives the anode reaction; B is wrong because zinc, not chloride, is oxidized at the anode; C is wrong because crude zinc is the anode. As much Zn^{2+} goes into solution at the anode as is deposited at the cathode, so the ZnCl_2 concentration stays the same. Answer D.',
  ],
  [
    '无色气体 XY 与 Y_2 常温反应生成棕色 XY_2，是 2NO + O_2 = 2NO_2，所以 X 为 N，Y 为 O。Z 在 O 之后、同周期原子半径最大，是 Na；Na 与 H_2O 反应生成 H_2，所以 W 为 H。B 错误：钠的焰色是黄色，紫色是钾的焰色。A：3NO_2 + H_2O = 2HNO_3 + NO，正确。C：O_3 和 O_2 互为同素异形体，正确。D：NH_3 能使湿润的红色石蕊试纸变蓝，正确。本题选说法错误的，选 B。',
    'The colourless gas XY reacting with Y_2 at room temperature to give brown XY_2 is 2NO + O_2 = 2NO_2, so X is N and Y is O. Z comes after O and has the largest atomic radius in its period, so it is Na; Na reacts with H_2O to give H_2, so W is H. B is wrong: sodium’s flame is yellow, and purple is potassium’s. A: 3NO_2 + H_2O = 2HNO_3 + NO, correct. C: O_3 and O_2 are allotropes, correct. D: NH_3 turns moist red litmus paper blue, correct. The question asks for the incorrect statement. Answer B.',
  ],
];
