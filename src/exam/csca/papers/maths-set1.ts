import { question as q } from '../build';
import { CscaSource, CscaSubject, type CscaPaper } from '../types';

/**
 * MATHS_SET1 is our first original CSCA maths practice paper: 20 questions spread over the
 * four modules of the 2025 syllabus (sets and inequalities, functions, geometry and algebra,
 * probability and statistics), written to the sample's level without reusing its questions.
 */
export const MATHS_SET1: CscaPaper = {
  id: 'csca-maths-set1',
  subject: CscaSubject.Maths,
  source: CscaSource.Original,
  minutes: 25,
  questions: [
    q(
      '已知集合 A = {x | x^2 − 3x − 4 < 0}，B = {x | x > 2}，则 A ∩ B = (　　).',
      'Let A = {x | x^2 − 3x − 4 < 0} and B = {x | x > 2}. Then A ∩ B = (　　).',
      ['(−1, 2)', '(2, 4)', '(−1, 4)', '(4, +∞)'],
      'B',
    ),
    q('不等式 |2x − 1| < 3 的解集是(　　).', 'The solution set of the inequality |2x − 1| < 3 is (　　).', ['(−1, 2)', '(−2, 1)', '(−∞, −1) ∪ (2, +∞)', '(1, 2)'], 'A'),
    q('若 a > 0，b > 0，且 a + b = 4，则 ab 的最大值是(　　).', 'If a > 0, b > 0 and a + b = 4, the maximum value of ab is (　　).', ['8', '16', '2', '4'], 'D'),
    q(
      '函数 f(x) = \\sqrt{x − 1} + \\frac{1}{x − 3} 的定义域是(　　).',
      'The domain of the function f(x) = \\sqrt{x − 1} + \\frac{1}{x − 3} is (　　).',
      ['[1, +∞)', '(1, 3) ∪ (3, +∞)', '[1, 3) ∪ (3, +∞)', '(3, +∞)'],
      'C',
    ),
    q(
      '下列函数中，既是奇函数又在 (0, +∞) 上单调递增的是(　　).',
      'Which of the following functions is odd and increasing on (0, +∞)? (　　).',
      ['y = x^2', 'y = \\frac{1}{x}', 'y = 2^x', 'y = x^3'],
      'D',
    ),
    q('log_2 8 + log_3 \\frac{1}{9} = (　　).', 'log_2 8 + log_3 \\frac{1}{9} = (　　).', ['5', '−1', '6', '1'], 'D'),
    q(
      '若 tan α = 2，则 \\frac{sin α + cos α}{sin α − cos α} = (　　).',
      'If tan α = 2, then \\frac{sin α + cos α}{sin α − cos α} = (　　).',
      ['3', '\\frac{1}{3}', '−3', '2'],
      'A',
    ),
    q('在等差数列 {a_n} 中，a_3 = 5，a_7 = 13，则 a_{10} = (　　).', 'In an arithmetic sequence {a_n}, a_3 = 5 and a_7 = 13. Then a_{10} = (　　).', ['21', '23', '19', '17'], 'C'),
    q(
      '在等比数列 {a_n} 中，a_1 = 1，公比 q = 2，则前 6 项和 S_6 = (　　).',
      'In a geometric sequence {a_n}, a_1 = 1 and the common ratio is q = 2. The sum of the first 6 terms is S_6 = (　　).',
      ['63', '31', '127', '64'],
      'A',
    ),
    q(
      '曲线 y = x^2 − 2x 在点 (3, 3) 处的切线方程是(　　).',
      'The tangent line to the curve y = x^2 − 2x at the point (3, 3) is (　　).',
      ['y = 2x − 3', 'y = 4x + 9', 'y = 4x − 9', 'y = −4x + 15'],
      'C',
    ),
    q('函数 f(x) = x^3 − 3x 的极小值是(　　).', 'The local minimum value of the function f(x) = x^3 − 3x is (　　).', ['2', '−2', '0', '−1'], 'B'),
    q(
      '圆 x^2 + y^2 − 4x + 6y = 0 的圆心和半径分别是(　　).',
      'The center and radius of the circle x^2 + y^2 − 4x + 6y = 0 are (　　).',
      [
        ['圆心 (−2, 3)，半径 \\sqrt{13}', 'center (−2, 3), radius \\sqrt{13}'],
        ['圆心 (2, −3)，半径 13', 'center (2, −3), radius 13'],
        ['圆心 (2, −3)，半径 \\sqrt{13}', 'center (2, −3), radius \\sqrt{13}'],
        ['圆心 (−2, 3)，半径 13', 'center (−2, 3), radius 13'],
      ],
      'C',
    ),
    q('抛物线 y^2 = 8x 的焦点坐标是(　　).', 'The focus of the parabola y^2 = 8x is (　　).', ['(4, 0)', '(0, 2)', '(2, 0)', '(−2, 0)'], 'C'),
    q(
      '直线 3x + 4y − 5 = 0 与圆 x^2 + y^2 = 1 的位置关系是(　　).',
      'What is the positional relationship between the line 3x + 4y − 5 = 0 and the circle x^2 + y^2 = 1? (　　).',
      [
        ['相交', 'They intersect at two points'],
        ['相切', 'They are tangent'],
        ['相离', 'They do not meet'],
        ['无法确定', 'It cannot be determined'],
      ],
      'B',
    ),
    q(
      '已知向量 \\vec{a} = (1, 2)，\\vec{b} = (x, −1)，若 \\vec{a} ⊥ \\vec{b}，则 x = (　　).',
      'Let \\vec{a} = (1, 2) and \\vec{b} = (x, −1). If \\vec{a} ⊥ \\vec{b}, then x = (　　).',
      ['−\\frac{1}{2}', '−2', '\\frac{1}{2}', '2'],
      'D',
    ),
    q(
      '复数 \\frac{2 + i}{1 − i} = (　　)（i 是虚数单位）.',
      '\\frac{2 + i}{1 − i} = (　　), where i is the imaginary unit.',
      ['\\frac{1}{2} + \\frac{3}{2}i', '\\frac{3}{2} + \\frac{1}{2}i', '\\frac{1}{2} − \\frac{3}{2}i', '\\frac{3}{2} − \\frac{3}{2}i'],
      'A',
    ),
    q(
      '棱长为 2 的正方体的八个顶点都在同一个球面上，则这个球的表面积是(　　).',
      'All eight vertices of a cube with edge length 2 lie on one sphere. The surface area of the sphere is (　　).',
      ['4π', '16π', '8π', '12π'],
      'D',
    ),
    q(
      '从 1, 2, 3, 4, 5 中任取两个不同的数，则这两个数之和为偶数的概率是(　　).',
      'Two different numbers are drawn at random from 1, 2, 3, 4, 5. The probability that their sum is even is (　　).',
      ['\\frac{1}{5}', '\\frac{2}{5}', '\\frac{3}{5}', '\\frac{1}{2}'],
      'B',
    ),
    q('数据 2, 4, 6, 8, 10 的方差是(　　).', 'The variance of the data 2, 4, 6, 8, 10 is (　　).', ['8', '4', '6', '2\\sqrt{2}'], 'A'),
    q(
      '若随机变量 X ~ N(2, σ^2)，且 P(X < 4) = 0.8，则 P(0 < X < 2) = (　　).',
      'A random variable X ~ N(2, σ^2) has P(X < 4) = 0.8. Then P(0 < X < 2) = (　　).',
      ['0.2', '0.3', '0.4', '0.6'],
      'B',
    ),
  ],
};
