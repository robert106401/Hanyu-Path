/** PHYSICS_SET1_EXPLAINED holds the worked solution to each question of PHYSICS_SET1, in order, as [Chinese, English]. */
export const PHYSICS_SET1_EXPLAINED: readonly (readonly [string, string])[] = [
  [
    '先求刹车时间：t = \\frac{v_0}{a} = \\frac{10}{2} s = 5 s，汽车 5 s 末已经停下，后 1 s 不动。所以位移 x = \\frac{v_0^2}{2a} = \\frac{100}{4} m = 25 m，选 B。直接把 t = 6 s 代入公式会得到 24 m，是错的。',
    'First find the stopping time: t = \\frac{v_0}{a} = \\frac{10}{2} s = 5 s, so the car has stopped by 5 s and does not move in the last second. The displacement is x = \\frac{v_0^2}{2a} = \\frac{100}{4} m = 25 m. Answer B. Putting t = 6 s straight into the formula gives the wrong 24 m.',
  ],
  ['a = \\frac{F}{m} = 3 m/s^2，从静止开始，x = \\frac{1}{2}at^2 = \\frac{1}{2} × 3 × 4^2 m = 24 m，选 C。', 'a = \\frac{F}{m} = 3 m/s^2. Starting from rest, x = \\frac{1}{2}at^2 = \\frac{1}{2} × 3 × 4^2 m = 24 m. Answer C.'],
  [
    '对人：N − mg = ma，N = m(g + a) = 50 × 12 N = 600 N。由牛顿第三定律，人对体重计的压力也是 600 N（超重），选 A。',
    'For the person: N − mg = ma, so N = m(g + a) = 50 × 12 N = 600 N. By Newton’s third law the person pushes on the scale with 600 N too (they feel heavier). Answer A.',
  ],
  ['动量守恒：2 × 3 = (2 + 1)v，v = 2 m/s，选 C。', 'Momentum is conserved: 2 × 3 = (2 + 1)v, so v = 2 m/s. Answer C.'],
  [
    '取原速度方向为正：Δp = m(v′ − v) = 0.5 × (−4 − 4) kg·m/s = −4 kg·m/s，大小为 4 kg·m/s，选 A。动量是矢量，速度大小不变，动量变化不为 0。',
    'Take the first direction as positive: Δp = m(v′ − v) = 0.5 × (−4 − 4) kg·m/s = −4 kg·m/s, so its magnitude is 4 kg·m/s. Answer A. Momentum is a vector, so it changes even though the speed does not.',
  ],
  ['曲面光滑，机械能守恒：mgh = \\frac{1}{2}mv^2，v = \\sqrt{2gh} = \\sqrt{2 × 10 × 0.8} m/s = 4 m/s，选 B。', 'The surface is smooth, so mechanical energy is conserved: mgh = \\frac{1}{2}mv^2, v = \\sqrt{2gh} = \\sqrt{2 × 10 × 0.8} m/s = 4 m/s. Answer B.'],
  [
    '匀速提升，拉力 F = mg = 5000 N，做功 W = Fh = 5000 × 4 J = 20000 J，功率 P = \\frac{W}{t} = 2000 W，选 D。',
    'At constant speed the pull is F = mg = 5000 N. Work W = Fh = 5000 × 4 J = 20000 J, so the power is P = \\frac{W}{t} = 2000 W. Answer D.',
  ],
  [
    '万有引力提供重力：g = \\frac{GM}{R^2}。离地面高 R 处，到地心的距离是 2R，g′ = \\frac{GM}{(2R)^2} = \\frac{g}{4}，选 B。',
    'Gravity gives g = \\frac{GM}{R^2}. At a height R the distance to the Earth’s center is 2R, so g′ = \\frac{GM}{(2R)^2} = \\frac{g}{4}. Answer B.',
  ],
  ['频率是单位时间内完成全振动的次数：f = \\frac{20}{10 s} = 2 Hz，选 D。0.5 s 是周期。', 'Frequency is the number of full oscillations per second: f = \\frac{20}{10 s} = 2 Hz. Answer D. 0.5 s is the period.'],
  [
    '库仑定律 F = k\\frac{q_1q_2}{r^2}。电荷量变为 2 倍，F 变为 2 倍；距离变为 2 倍，F 变为 \\frac{1}{4}。合起来变为 \\frac{2}{4} = \\frac{1}{2}，即 \\frac{F}{2}，选 A。',
    "Coulomb's law: F = k\\frac{q_1q_2}{r^2}. Doubling one charge doubles F; doubling the distance divides F by 4. Together F becomes \\frac{2}{4} = \\frac{1}{2} of its value, \\frac{F}{2}. Answer A.",
  ],
  [
    'U_{AB} = \\frac{W_{AB}}{q} = \\frac{4 × 10^{−6}}{2 × 10^{−8}} V = 200 V。电场力做正功，正电荷从高电势移到低电势，U_{AB} 为正，选 C。',
    'U_{AB} = \\frac{W_{AB}}{q} = \\frac{4 × 10^{−6}}{2 × 10^{−8}} V = 200 V. The field does positive work on a positive charge, so it moves from higher to lower potential and U_{AB} is positive. Answer C.',
  ],
  [
    '闭合电路欧姆定律：I = \\frac{E}{R + r} = \\frac{6}{5 + 1} A = 1 A。路端电压 U = IR = 5 V（或 U = E − Ir = 5 V），选 A。',
    'Ohm’s law for the whole circuit: I = \\frac{E}{R + r} = \\frac{6}{5 + 1} A = 1 A. The terminal voltage is U = IR = 5 V (or U = E − Ir = 5 V). Answer A.',
  ],
  ['串联电路电流相同，由 P = I^2R，P_1 : P_2 = R_1 : R_2 = 4 : 6 = 2 : 3，选 D。', 'In series the current is the same, so by P = I^2R, P_1 : P_2 = R_1 : R_2 = 4 : 6 = 2 : 3. Answer D.'],
  ['导线与磁场垂直，安培力 F = BIL = 0.4 × 2 × 0.5 N = 0.4 N，选 A。', 'The wire is perpendicular to the field, so the Ampère force is F = BIL = 0.4 × 2 × 0.5 N = 0.4 N. Answer A.'],
  [
    '洛伦兹力始终与速度垂直，只改变速度方向，不改变速度大小，而且大小 qvB 不变，所以粒子做匀速圆周运动，选 C。',
    'The Lorentz force is always perpendicular to the velocity, so it changes only the direction of motion, not the speed, and its size qvB stays the same. The particle moves in uniform circular motion. Answer C.',
  ],
  [
    '法拉第电磁感应定律：E = n\\frac{ΔΦ}{Δt} = 100 × \\frac{0.06 − 0.02}{0.2} V = 20 V，选 D。',
    "Faraday's law: E = n\\frac{ΔΦ}{Δt} = 100 × \\frac{0.06 − 0.02}{0.2} V = 20 V. Answer D.",
  ],
  [
    '体积不变时，\\frac{p}{T} 不变，T 必须用热力学温度：T_1 = 300 K，T_2 = 400 K。p_2 = \\frac{T_2}{T_1}p_1 = \\frac{4}{3}p_1，选 B。直接用摄氏度算出 \\frac{127}{27} 是错的。',
    'At constant volume \\frac{p}{T} stays the same, with T in kelvin: T_1 = 300 K and T_2 = 400 K. So p_2 = \\frac{T_2}{T_1}p_1 = \\frac{4}{3}p_1. Answer B. Using degrees Celsius to get \\frac{127}{27} is wrong.',
  ],
  [
    '热力学第一定律 ΔU = Q + W。吸热 Q = +300 J，对外做功 W = −100 J，ΔU = 200 J，内能增加 200 J，选 C。',
    'First law of thermodynamics: ΔU = Q + W. Heat taken in is Q = +300 J and work done on the surroundings is W = −100 J, so ΔU = 200 J: the internal energy increases by 200 J. Answer C.',
  ],
  [
    '折射定律 n = \\frac{sin i}{sin r}，sin r = \\frac{sin 45°}{\\sqrt{2}} = \\frac{\\sqrt{2}/2}{\\sqrt{2}} = \\frac{1}{2}，所以 r = 30°，选 D。',
    'Law of refraction: n = \\frac{sin i}{sin r}, so sin r = \\frac{sin 45°}{\\sqrt{2}} = \\frac{\\sqrt{2}/2}{\\sqrt{2}} = \\frac{1}{2} and r = 30°. Answer D.',
  ],
  [
    '光电效应方程 E_k = hν − W_0：入射光频率越高，光电子的最大初动能越大，选 B。A：光强只影响光电子的数目。C：入射光频率低于截止频率时，照射多久都不会发生光电效应。D：E_k 随 ν 线性增大，但有 −W_0 这一项，不成正比。',
    "Einstein's equation E_k = hν − W_0: the higher the frequency, the larger the maximum kinetic energy. Answer B. A: intensity changes only the number of photoelectrons. C: below the threshold frequency there is no effect however long the light shines. D: E_k rises linearly with ν, but the −W_0 term means it is not proportional.",
  ],
];
