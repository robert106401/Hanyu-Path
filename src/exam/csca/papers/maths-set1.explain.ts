/** MATHS_SET1_EXPLAINED holds the worked solution to each question of MATHS_SET1, in order, as [Chinese, English]. */
export const MATHS_SET1_EXPLAINED: readonly (readonly [string, string])[] = [
  [
    'x^2 − 3x − 4 < 0 即 (x − 4)(x + 1) < 0，得 −1 < x < 4，所以 A = (−1, 4)。与 B = (2, +∞) 取交集，得 (2, 4)，选 B。',
    'x^2 − 3x − 4 < 0 means (x − 4)(x + 1) < 0, so −1 < x < 4 and A = (−1, 4). Intersecting with B = (2, +∞) gives (2, 4). Answer B.',
  ],
  ['|2x − 1| < 3 等价于 −3 < 2x − 1 < 3，各加 1 再除以 2，得 −1 < x < 2，选 A。', '|2x − 1| < 3 means −3 < 2x − 1 < 3. Add 1 and divide by 2: −1 < x < 2. Answer A.'],
  [
    '由基本不等式 ab ≤ (\\frac{a + b}{2})^2 = 4，当且仅当 a = b = 2 时取等号，所以 ab 的最大值是 4，选 D。',
    'By the AM–GM inequality, ab ≤ (\\frac{a + b}{2})^2 = 4, with equality exactly when a = b = 2. So the maximum of ab is 4. Answer D.',
  ],
  [
    '根号下要求 x − 1 ≥ 0，即 x ≥ 1；分母要求 x − 3 ≠ 0，即 x ≠ 3。定义域为 [1, 3) ∪ (3, +∞)，选 C。',
    'The square root needs x − 1 ≥ 0, so x ≥ 1; the denominator needs x − 3 ≠ 0, so x ≠ 3. The domain is [1, 3) ∪ (3, +∞). Answer C.',
  ],
  [
    'y = x^3 满足 (−x)^3 = −x^3，是奇函数，且在 R 上递增，选 D。y = x^2 是偶函数；y = \\frac{1}{x} 是奇函数，但在 (0, +∞) 上递减；y = 2^x 既不是奇函数也不是偶函数。',
    'y = x^3 has (−x)^3 = −x^3, so it is odd, and it is increasing everywhere. Answer D. y = x^2 is even; y = \\frac{1}{x} is odd but decreasing on (0, +∞); y = 2^x is neither odd nor even.',
  ],
  ['log_2 8 = 3，log_3 \\frac{1}{9} = log_3 3^{−2} = −2，和为 1，选 D。', 'log_2 8 = 3 and log_3 \\frac{1}{9} = log_3 3^{−2} = −2, so the sum is 1. Answer D.'],
  [
    '分子分母同除以 cos α（tan α = 2，所以 cos α ≠ 0）：原式 = \\frac{tan α + 1}{tan α − 1} = \\frac{2 + 1}{2 − 1} = 3，选 A。',
    'Divide top and bottom by cos α (cos α ≠ 0 because tan α = 2): \\frac{tan α + 1}{tan α − 1} = \\frac{2 + 1}{2 − 1} = 3. Answer A.',
  ],
  ['a_7 − a_3 = 4d = 8，所以公差 d = 2。a_{10} = a_7 + 3d = 13 + 6 = 19，选 C。', 'a_7 − a_3 = 4d = 8, so the common difference is d = 2. a_{10} = a_7 + 3d = 13 + 6 = 19. Answer C.'],
  [
    '等比数列求和 S_n = \\frac{a_1(1 − q^n)}{1 − q}，S_6 = \\frac{1 − 2^6}{1 − 2} = 63，选 A。',
    'Geometric series: S_n = \\frac{a_1(1 − q^n)}{1 − q}, so S_6 = \\frac{1 − 2^6}{1 − 2} = 63. Answer A.',
  ],
  [
    'y′ = 2x − 2，在 x = 3 处切线斜率为 4。切线方程 y − 3 = 4(x − 3)，即 y = 4x − 9，选 C。',
    'y′ = 2x − 2, so the slope at x = 3 is 4. The tangent is y − 3 = 4(x − 3), that is y = 4x − 9. Answer C.',
  ],
  [
    'f′(x) = 3x^2 − 3 = 3(x + 1)(x − 1)。x < −1 时递增，−1 < x < 1 时递减，x > 1 时递增，所以 x = 1 处取极小值 f(1) = 1 − 3 = −2，选 B。2 是 x = −1 处的极大值。',
    'f′(x) = 3x^2 − 3 = 3(x + 1)(x − 1). f increases for x < −1, decreases on (−1, 1) and increases for x > 1, so the local minimum is at x = 1: f(1) = 1 − 3 = −2. Answer B. The value 2 is the local maximum at x = −1.',
  ],
  [
    '配方：(x^2 − 4x + 4) + (y^2 + 6y + 9) = 13，即 (x − 2)^2 + (y + 3)^2 = 13。圆心 (2, −3)，半径 \\sqrt{13}，选 C。',
    'Complete the squares: (x^2 − 4x + 4) + (y^2 + 6y + 9) = 13, that is (x − 2)^2 + (y + 3)^2 = 13. Center (2, −3), radius \\sqrt{13}. Answer C.',
  ],
  ['抛物线 y^2 = 2px 的焦点是 (\\frac{p}{2}, 0)。这里 2p = 8，p = 4，焦点 (2, 0)，选 C。', 'The parabola y^2 = 2px has focus (\\frac{p}{2}, 0). Here 2p = 8, so p = 4 and the focus is (2, 0). Answer C.'],
  [
    '圆心 (0, 0) 到直线的距离 d = \\frac{|−5|}{\\sqrt{3^2 + 4^2}} = 1，恰好等于半径 1，所以直线与圆相切，选 B。',
    'The distance from the center (0, 0) to the line is d = \\frac{|−5|}{\\sqrt{3^2 + 4^2}} = 1, exactly the radius, so the line is tangent to the circle. Answer B.',
  ],
  ['两向量垂直，数量积为 0：\\vec{a} · \\vec{b} = x + 2 × (−1) = 0，得 x = 2，选 D。', 'Perpendicular vectors have a dot product of 0: \\vec{a} · \\vec{b} = x + 2 × (−1) = 0, so x = 2. Answer D.'],
  [
    '分子分母同乘 1 + i：\\frac{(2 + i)(1 + i)}{(1 − i)(1 + i)} = \\frac{2 + 3i + i^2}{2} = \\frac{1 + 3i}{2} = \\frac{1}{2} + \\frac{3}{2}i，选 A。',
    'Multiply top and bottom by 1 + i: \\frac{(2 + i)(1 + i)}{(1 − i)(1 + i)} = \\frac{2 + 3i + i^2}{2} = \\frac{1 + 3i}{2} = \\frac{1}{2} + \\frac{3}{2}i. Answer A.',
  ],
  [
    '球的直径等于正方体的体对角线：2\\sqrt{3}，所以半径 R = \\sqrt{3}。表面积 S = 4πR^2 = 12π，选 D。',
    'The sphere’s diameter is the cube’s space diagonal, 2\\sqrt{3}, so the radius is R = \\sqrt{3}. Surface area S = 4πR^2 = 12π. Answer D.',
  ],
  [
    '共有 C_5^2 = 10 种取法。和为偶数要两个都是奇数或两个都是偶数：奇数 1, 3, 5 中取 2 个有 3 种，偶数 2, 4 中取 2 个有 1 种，共 4 种。概率 = \\frac{4}{10} = \\frac{2}{5}，选 B。',
    'There are C_5^2 = 10 ways in all. The sum is even when both numbers are odd or both are even: 3 ways from the odd 1, 3, 5 and 1 way from the even 2, 4, so 4 ways. Probability = \\frac{4}{10} = \\frac{2}{5}. Answer B.',
  ],
  [
    '平均数为 6。方差 = \\frac{(2 − 6)^2 + (4 − 6)^2 + 0 + (8 − 6)^2 + (10 − 6)^2}{5} = \\frac{40}{5} = 8，选 A。2\\sqrt{2} 是标准差。',
    'The mean is 6. Variance = \\frac{(2 − 6)^2 + (4 − 6)^2 + 0 + (8 − 6)^2 + (10 − 6)^2}{5} = \\frac{40}{5} = 8. Answer A. 2\\sqrt{2} is the standard deviation.',
  ],
  [
    '正态曲线关于 x = 2 对称，P(X < 2) = 0.5，所以 P(2 < X < 4) = 0.8 − 0.5 = 0.3。由对称性，P(0 < X < 2) = P(2 < X < 4) = 0.3，选 B。',
    'The normal curve is symmetric about x = 2, so P(X < 2) = 0.5 and P(2 < X < 4) = 0.8 − 0.5 = 0.3. By symmetry, P(0 < X < 2) = P(2 < X < 4) = 0.3. Answer B.',
  ],
];
