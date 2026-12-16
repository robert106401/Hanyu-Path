import { question as q } from '../build';
import { CscaSource, CscaSubject, type CscaPaper } from '../types';

/**
 * MATHS_SAMPLE is CSC's official CSCA maths sample (docs/csca/official/sample-maths.pdf),
 * every question and the answer key word for word in both its Chinese and English
 * versions. Hui chose (12-16) to offer it as a mock labelled 官方样题原题.
 */
export const MATHS_SAMPLE: CscaPaper = {
  id: 'csca-maths-sample',
  subject: CscaSubject.Maths,
  source: CscaSource.OfficialSample,
  minutes: 25,
  questions: [
    q('函数 y = 3x − 2 的反函数是(　　).', 'The inverse function of y = 3x − 2 is (　　).', ['y = \\frac{x + 3}{2}', 'y = \\frac{x − 3}{2}', 'y = \\frac{x − 2}{3}', 'y = \\frac{x + 2}{3}'], 'D'),
    q('不等式 \\frac{x − 3}{x + 1} ≥ 0 的解集是(　　).', 'The solution set of the inequality \\frac{x − 3}{x + 1} ≥ 0 is (　　).', ['(−∞, −1] ∪ [3, +∞)', '(−∞, −1) ∪ [3, +∞)', '(−∞, −3] ∪ [1, +∞)', '(−∞, −3] ∪ (1, +∞)'], 'B'),
    q('点 P(−1, 2) 到点 Q(2, 3) 的距离是(　　).', 'The distance from a point P(−1, 2) to another point Q(2, 3) is (　　).', ['3', '4', '\\sqrt{26}', '\\sqrt{10}'], 'D'),
    q('若 a < b，c < d，则下列式子正确的是(　　).', 'If a < b, c < d, which of the following is correct? (　　).', ['a^2 < b^2', 'a − c < b − d', 'ac < bd', 'c^3 < d^3'], 'D'),
    q('若 cos α = −\\frac{1}{4}，则 cos 2α = (　　).', 'If cos α = −\\frac{1}{4}, then cos 2α = (　　).', ['−\\frac{7}{8}', '−\\frac{3}{16}', '−\\frac{1}{2}', '\\frac{3}{4}'], 'A'),
    q('双曲线 \\frac{x^2}{4} − \\frac{y^2}{5} = 1 的焦点坐标是(　　).', 'The foci of the hyperbola \\frac{x^2}{4} − \\frac{y^2}{5} = 1 have coordinates (　　).', ['(0, ±3)', '(±3, 0)', '(0, ±1)', '(±1, 0)'], 'B'),
    q('若数列 {a_n} 的前 n 项部分和 S_n = n^2 + 1，则 a_{10} = (　　).', 'If the sum of the first n terms of the sequence {a_n} is given by S_n = n^2 + 1, then a_{10} = (　　).', ['18', '19', '20', '21'], 'B'),
    q('下列直线与直线 3x − y + 1 = 0 平行的是(　　).', 'Which of the following lines is parallel to 3x − y + 1 = 0? (　　).', ['x − 3y + 2 = 0', 'x + 3y − 2 = 0', '6x − 2y − 3 = 0', '6x + 2y + 1 = 0'], 'C'),
    q('若 cos α = −\\frac{1}{2}，π < α < \\frac{3π}{2}，则 sin \\frac{α}{2} = (　　).', 'If cos α = −\\frac{1}{2}, π < α < \\frac{3π}{2}, then sin \\frac{α}{2} = (　　).', ['\\frac{\\sqrt{3}}{2}', '−\\frac{\\sqrt{3}}{2}', '±\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}'], 'A'),
    q('函数 y = 5tan(x − \\frac{π}{4}) 的定义域是(　　).', 'The domain of the function y = 5tan(x − \\frac{π}{4}) is (　　).', ['{x | x ≠ kπ + \\frac{3π}{4}, k ∈ Z}', '{x | x ≠ kπ + \\frac{π}{4}, k ∈ Z}', '{x | x ≠ 2kπ + \\frac{3π}{4}, k ∈ Z}', '{x | x ≠ 2kπ + \\frac{π}{4}, k ∈ Z}'], 'A'),
    q('数列 {a_n} 满足 a_1 = 2，a_n = 1 + \\frac{1}{a_{n−1}} (n ≥ 2)，则 a_4 = (　　).', 'A sequence {a_n} has a_1 = 2, a_n = 1 + \\frac{1}{a_{n−1}} (n ≥ 2). Then a_4 = (　　).', ['\\frac{3}{2}', '\\frac{5}{3}', '\\frac{8}{5}', '\\frac{13}{8}'], 'C'),
    q('不等式 log_2(3 − x) < 0 的解集是(　　).', 'The solution set of the inequality log_2(3 − x) < 0 is (　　).', ['(1, 3)', '(−∞, 3)', '(2, +∞)', '(2, 3)'], 'D'),
    q('若函数 f(2x + 1) = x − 3，则 f(−3) = (　　).', 'If a function satisfies f(2x + 1) = x − 3, then f(−3) = (　　).', ['−3', '0', '−6', '−5'], 'D'),
    q('下列式子正确的是(　　).', 'Which of the following is correct? (　　).', ['(0.3)^{−2.1} > (0.2)^{−2.1}', '(2.1)^{0.12} < (2.2)^{0.12}', '(3.2)^{−1.1} > (3.2)^{−0.9}', '(0.25)^{1.5} > (0.25)^{1.4}'], 'B'),
    q('若向量 \\vec{a} = (−1, 2)，\\vec{b} = (2, −1)，则 2\\vec{a} + \\vec{b} = (　　).', 'Let \\vec{a} = (−1, 2), \\vec{b} = (2, −1) be two vectors. Then 2\\vec{a} + \\vec{b} = (　　).', ['(1, 1)', '(0, 3)', '−4', '(−2, −2)'], 'B'),
    q(
      '一个袋中有 5 个大小相同的球，其中有 3 个黑球和 2 个红球，如果从中任取两个球，则恰好取到两个同色球的概率是(　　).',
      'A bag contains five equal sized balls. Three of them are black and two of them are red. Two balls are drawn randomly from the bag. The probability that the balls have the same color is (　　).',
      ['\\frac{1}{5}', '\\frac{2}{5}', '\\frac{3}{5}', '\\frac{4}{5}'],
      'B',
    ),
    q(
      '若椭圆 C 的中心在原点，焦点在 x 轴上，它的一个顶点是 (0, 1)，离心率为 \\frac{2\\sqrt{5}}{5}，则 C 的方程是(　　).',
      'Suppose that the center of an ellipse C is at the origin, and the foci are on the x-axis. Suppose also that it has a vertex at (0, 1), and an eccentricity of \\frac{2\\sqrt{5}}{5}. The equation of C is (　　).',
      ['\\frac{x^2}{20} + \\frac{y^2}{4} = 1', '\\frac{x^2}{4} + \\frac{y^2}{20} = 1', 'x^2 + \\frac{y^2}{5} = 1', '\\frac{x^2}{5} + y^2 = 1'],
      'D',
    ),
    q(
      '若复数 z 满足 (1 − i)^2 z = 3 + 2i，其中 i 是虚数单位，则 z = (　　).',
      'Suppose that a complex number z satisfies (1 − i)^2 z = 3 + 2i, where i is the unit imaginary number. Then z = (　　).',
      ['−\\frac{3}{2} + i', '−\\frac{3}{2} − i', '−1 − \\frac{3}{2}i', '−1 + \\frac{3}{2}i'],
      'D',
    ),
    q('函数 f(x) = 2x^3 − 3x^2 − 36x + 1 在区间 [−3, 4] 上的最大值是(　　).', 'The maximum value of the function f(x) = 2x^3 − 3x^2 − 36x + 1 over the interval [−3, 4] is (　　).', ['−63', '1', '28', '45'], 'D'),
    q('平面 x − 2y + z − 1 = 0 与平面 2x + y − z + 3 = 0 的夹角是(　　).', 'The angle between the planes x − 2y + z − 1 = 0 and 2x + y − z + 3 = 0 is (　　).', ['\\frac{π}{3}', '\\frac{2π}{3}', 'arccos \\frac{1}{6}', 'π − arccos \\frac{1}{6}'], 'C'),
  ],
};
