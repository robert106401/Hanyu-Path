/**
 * MATHS_SAMPLE_EXPLAINED holds our worked solution to each question of the official maths
 * sample, in order, as [Chinese, English]. CSC publishes only the answer key; these are ours.
 */
export const MATHS_SAMPLE_EXPLAINED: readonly (readonly [string, string])[] = [
  [
    '由 y = 3x − 2 解出 x = \\frac{y + 2}{3}，再把 x、y 互换，得反函数 y = \\frac{x + 2}{3}，选 D。',
    'Solve y = 3x − 2 for x: x = \\frac{y + 2}{3}. Swap x and y to get the inverse y = \\frac{x + 2}{3}. Answer D.',
  ],
  [
    '分式 ≥ 0 等价于 (x − 3)(x + 1) ≥ 0 且 x + 1 ≠ 0。分子可以为 0，所以 x = 3 能取到；分母不能为 0，所以 x = −1 取不到。解集为 (−∞, −1) ∪ [3, +∞)，选 B。',
    'The fraction is ≥ 0 when (x − 3)(x + 1) ≥ 0 and x + 1 ≠ 0. The numerator may be 0, so x = 3 is included; the denominator may not, so x = −1 is excluded. The solution set is (−∞, −1) ∪ [3, +∞). Answer B.',
  ],
  [
    '两点间距离 |PQ| = \\sqrt{(2 − (−1))^2 + (3 − 2)^2} = \\sqrt{9 + 1} = \\sqrt{10}，选 D。',
    'Distance formula: |PQ| = \\sqrt{(2 − (−1))^2 + (3 − 2)^2} = \\sqrt{9 + 1} = \\sqrt{10}. Answer D.',
  ],
  [
    'y = x^3 在 R 上单调递增，所以由 c < d 一定得到 c^3 < d^3，D 正确。其余可举反例：A 取 a = −2，b = 1，则 a^2 > b^2；B 取 a = 0，b = 1，c = 0，d = 5，则 a − c = 0 > b − d = −4；C 取 a = −2，b = −1，c = −2，d = −1，则 ac = 4 > bd = 1。选 D。',
    'y = x^3 is increasing on all real numbers, so c < d always gives c^3 < d^3: D is correct. The others have counterexamples. A: a = −2, b = 1 gives a^2 > b^2. B: a = 0, b = 1, c = 0, d = 5 gives a − c = 0 > b − d = −4. C: a = −2, b = −1, c = −2, d = −1 gives ac = 4 > bd = 1. Answer D.',
  ],
  [
    '二倍角公式 cos 2α = 2cos^2 α − 1 = 2 × \\frac{1}{16} − 1 = −\\frac{7}{8}，选 A。',
    'Double-angle formula: cos 2α = 2cos^2 α − 1 = 2 × \\frac{1}{16} − 1 = −\\frac{7}{8}. Answer A.',
  ],
  [
    'a^2 = 4，b^2 = 5，双曲线有 c^2 = a^2 + b^2 = 9，c = 3。x^2 项为正，焦点在 x 轴上，坐标为 (±3, 0)，选 B。',
    'Here a^2 = 4 and b^2 = 5. For a hyperbola c^2 = a^2 + b^2 = 9, so c = 3. The x^2 term is positive, so the foci are on the x-axis: (±3, 0). Answer B.',
  ],
  [
    'a_{10} = S_{10} − S_9 = (100 + 1) − (81 + 1) = 19，选 B。',
    'a_{10} = S_{10} − S_9 = (100 + 1) − (81 + 1) = 19. Answer B.',
  ],
  [
    '直线 3x − y + 1 = 0 的斜率是 3。C 化为 y = 3x − \\frac{3}{2}，斜率也是 3，截距不同，所以平行。A、B、D 的斜率分别是 \\frac{1}{3}、−\\frac{1}{3}、−3。选 C。',
    'The line 3x − y + 1 = 0 has slope 3. C becomes y = 3x − \\frac{3}{2}: also slope 3 with a different intercept, so it is parallel. A, B and D have slopes \\frac{1}{3}, −\\frac{1}{3} and −3. Answer C.',
  ],
  [
    '由 π < α < \\frac{3π}{2} 得 \\frac{π}{2} < \\frac{α}{2} < \\frac{3π}{4}，所以 sin \\frac{α}{2} > 0。半角公式 sin^2 \\frac{α}{2} = \\frac{1 − cos α}{2} = \\frac{3}{4}，所以 sin \\frac{α}{2} = \\frac{\\sqrt{3}}{2}，选 A。',
    'From π < α < \\frac{3π}{2} we get \\frac{π}{2} < \\frac{α}{2} < \\frac{3π}{4}, so sin \\frac{α}{2} > 0. Half-angle formula: sin^2 \\frac{α}{2} = \\frac{1 − cos α}{2} = \\frac{3}{4}, so sin \\frac{α}{2} = \\frac{\\sqrt{3}}{2}. Answer A.',
  ],
  [
    'tan t 在 t = kπ + \\frac{π}{2} 处没有定义。令 x − \\frac{π}{4} ≠ kπ + \\frac{π}{2}，得 x ≠ kπ + \\frac{3π}{4}（k ∈ Z）。正切的周期是 π，不是 2π，所以选 A。',
    'tan t is undefined at t = kπ + \\frac{π}{2}. Setting x − \\frac{π}{4} ≠ kπ + \\frac{π}{2} gives x ≠ kπ + \\frac{3π}{4} (k ∈ Z). The period of tangent is π, not 2π. Answer A.',
  ],
  [
    '逐项计算：a_2 = 1 + \\frac{1}{2} = \\frac{3}{2}，a_3 = 1 + \\frac{2}{3} = \\frac{5}{3}，a_4 = 1 + \\frac{3}{5} = \\frac{8}{5}，选 C。',
    'Work term by term: a_2 = 1 + \\frac{1}{2} = \\frac{3}{2}, a_3 = 1 + \\frac{2}{3} = \\frac{5}{3}, a_4 = 1 + \\frac{3}{5} = \\frac{8}{5}. Answer C.',
  ],
  [
    'log_2 t < 0 等价于 0 < t < 1（真数必须大于 0）。由 0 < 3 − x < 1 得 2 < x < 3，选 D。',
    'log_2 t < 0 means 0 < t < 1 (the argument must be positive). From 0 < 3 − x < 1 we get 2 < x < 3. Answer D.',
  ],
  [
    '令 2x + 1 = −3，得 x = −2，所以 f(−3) = −2 − 3 = −5，选 D。',
    'Set 2x + 1 = −3, so x = −2. Then f(−3) = −2 − 3 = −5. Answer D.',
  ],
  [
    'B：幂函数 y = x^{0.12} 在 (0, +∞) 上递增，2.1 < 2.2，所以 B 正确。A：y = x^{−2.1} 在 (0, +∞) 上递减，0.3 > 0.2，应为 (0.3)^{−2.1} < (0.2)^{−2.1}。C：y = 3.2^x 递增，−1.1 < −0.9，应为“<”。D：y = 0.25^x 递减，1.5 > 1.4，应为“<”。选 B。',
    'B: the power function y = x^{0.12} is increasing on (0, +∞) and 2.1 < 2.2, so B is correct. A: y = x^{−2.1} is decreasing on (0, +∞) and 0.3 > 0.2, so (0.3)^{−2.1} < (0.2)^{−2.1}. C: y = 3.2^x is increasing and −1.1 < −0.9, so the sign should be <. D: y = 0.25^x is decreasing and 1.5 > 1.4, so the sign should be <. Answer B.',
  ],
  [
    '2\\vec{a} = (−2, 4)，2\\vec{a} + \\vec{b} = (−2 + 2, 4 − 1) = (0, 3)。向量相加的结果仍是向量，不是数，所以 C 不对。选 B。',
    '2\\vec{a} = (−2, 4), so 2\\vec{a} + \\vec{b} = (−2 + 2, 4 − 1) = (0, 3). A sum of vectors is a vector, not a number, so C cannot be right. Answer B.',
  ],
  [
    '从 5 个球中任取 2 个，共有 C_5^2 = 10 种取法。两个都是黑球有 C_3^2 = 3 种，两个都是红球有 C_2^2 = 1 种，同色共 4 种。概率 = \\frac{4}{10} = \\frac{2}{5}，选 B。',
    'There are C_5^2 = 10 ways to draw 2 of the 5 balls. Both black: C_3^2 = 3 ways; both red: C_2^2 = 1 way; 4 ways in all. Probability = \\frac{4}{10} = \\frac{2}{5}. Answer B.',
  ],
  [
    '焦点在 x 轴上，设方程为 \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1（a > b > 0）。顶点 (0, 1) 在 y 轴上，所以 b = 1。由 e = \\frac{c}{a} = \\frac{2\\sqrt{5}}{5} 得 c^2 = \\frac{4}{5}a^2，代入 a^2 − c^2 = b^2 = 1，得 \\frac{1}{5}a^2 = 1，a^2 = 5。方程为 \\frac{x^2}{5} + y^2 = 1，选 D。',
    'The foci are on the x-axis, so write \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 with a > b > 0. The vertex (0, 1) is on the y-axis, so b = 1. From e = \\frac{c}{a} = \\frac{2\\sqrt{5}}{5}, c^2 = \\frac{4}{5}a^2. Then a^2 − c^2 = b^2 = 1 gives \\frac{1}{5}a^2 = 1, so a^2 = 5. The equation is \\frac{x^2}{5} + y^2 = 1. Answer D.',
  ],
  [
    '(1 − i)^2 = 1 − 2i + i^2 = −2i，所以 z = \\frac{3 + 2i}{−2i}。分子分母同乘 i：z = \\frac{(3 + 2i)i}{−2i^2} = \\frac{3i − 2}{2} = −1 + \\frac{3}{2}i，选 D。',
    '(1 − i)^2 = 1 − 2i + i^2 = −2i, so z = \\frac{3 + 2i}{−2i}. Multiply top and bottom by i: z = \\frac{(3 + 2i)i}{−2i^2} = \\frac{3i − 2}{2} = −1 + \\frac{3}{2}i. Answer D.',
  ],
  [
    'f′(x) = 6x^2 − 6x − 36 = 6(x + 2)(x − 3)，驻点 x = −2 和 x = 3 都在区间内。比较驻点和端点的函数值：f(−3) = 28，f(−2) = 45，f(3) = −80，f(4) = −63。最大值是 45，选 D。',
    'f′(x) = 6x^2 − 6x − 36 = 6(x + 2)(x − 3), with stationary points x = −2 and x = 3, both in the interval. Compare them with the endpoints: f(−3) = 28, f(−2) = 45, f(3) = −80, f(4) = −63. The maximum is 45. Answer D.',
  ],
  [
    '两平面的法向量为 \\vec{n}_1 = (1, −2, 1)，\\vec{n}_2 = (2, 1, −1)。\\vec{n}_1 · \\vec{n}_2 = 2 − 2 − 1 = −1，|\\vec{n}_1| = |\\vec{n}_2| = \\sqrt{6}。两平面的夹角 θ ∈ [0, \\frac{π}{2}]，cos θ = \\frac{|−1|}{6} = \\frac{1}{6}，所以 θ = arccos \\frac{1}{6}，选 C。D 是两法向量的夹角，大于 \\frac{π}{2}，不是平面的夹角。',
    'The normal vectors are \\vec{n}_1 = (1, −2, 1) and \\vec{n}_2 = (2, 1, −1). \\vec{n}_1 · \\vec{n}_2 = 2 − 2 − 1 = −1, and |\\vec{n}_1| = |\\vec{n}_2| = \\sqrt{6}. The angle θ between two planes lies in [0, \\frac{π}{2}], so cos θ = \\frac{|−1|}{6} = \\frac{1}{6} and θ = arccos \\frac{1}{6}. Answer C. D is the angle between the normals, which is over \\frac{π}{2}, not the angle between the planes.',
  ],
];
