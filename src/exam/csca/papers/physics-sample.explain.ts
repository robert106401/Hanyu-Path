/**
 * PHYSICS_SAMPLE_EXPLAINED holds our worked solution to each question of the official physics
 * sample, in order, as [Chinese, English]. CSC publishes only the answer key; these are ours.
 */
export const PHYSICS_SAMPLE_EXPLAINED: readonly (readonly [string, string])[] = [
  [
    '力是物体对物体的作用，一个力一定同时有施力物体和受力物体，所以 D 正确，B 错误。A：物体受平衡力时，运动状态不变。C：力的作用效果还和力的方向、作用点有关，不只看大小。选 D。',
    'A force is an action of one object on another, so every force has an object exerting it and an object receiving it: D is correct and B is wrong. A: balanced forces leave the state of motion unchanged. C: the effect of a force also depends on its direction and point of application, not only its size. Answer D.',
  ],
  ['胡克定律 F = kx = 200 N/m × 0.2 m = 40 N，选 C。', "Hooke's law: F = kx = 200 N/m × 0.2 m = 40 N. Answer C."],
  [
    '物体对桌面的压力 N = mg = 60 N，滑动摩擦力 f = μN = 0.2 × 60 N = 12 N。拉力 10 N 小于 12 N，拉不动物体（最大静摩擦力按滑动摩擦力估算），物体仍然静止，受静摩擦力 10 N，与拉力平衡，合力为 0，选 B。',
    'The normal force is N = mg = 60 N, so sliding friction is f = μN = 0.2 × 60 N = 12 N. The 10 N pull is less than 12 N (taking the maximum static friction as equal to sliding friction), so the object stays at rest. Static friction of 10 N balances the pull, and the resultant force is 0. Answer B.',
  ],
  [
    '三个力同向时合力最大：3 + 4 + 5 = 12 N。3 N 和 4 N 的合力可以在 1 N 到 7 N 之间取值，包含 5 N，可以与第三个力抵消，所以最小值为 0，选 C。',
    'The resultant is largest when all three point the same way: 3 + 4 + 5 = 12 N. The resultant of 3 N and 4 N can be anything from 1 N to 7 N, which includes 5 N, so it can cancel the third force and the minimum is 0. Answer C.',
  ],
  [
    '位移—时间图象的斜率表示速度。图中位移在 x_0 和 −x_0 之间反复增大、减小，斜率的正负交替变化，说明速度方向不断改变，物体在做来回运动，选 C。',
    'On a displacement–time graph the slope is the velocity. Here the displacement rises and falls between x_0 and −x_0, and the slope keeps changing sign, so the velocity keeps reversing: the object moves back and forth. Answer C.',
  ],
  ['自由落体 v = gt = 10 m/s^2 × 5 s = 50 m/s，选 D。', 'Free fall: v = gt = 10 m/s^2 × 5 s = 50 m/s. Answer D.'],
  ['周期 T = \\frac{2πR}{v} = \\frac{2π × 1}{4} s = 0.5π s，选 D。', 'Period T = \\frac{2πR}{v} = \\frac{2π × 1}{4} s = 0.5π s. Answer D.'],
  ['由 v = λf 得 f = \\frac{v}{λ} = \\frac{120}{4} Hz = 30 Hz，选 A。', 'From v = λf, f = \\frac{v}{λ} = \\frac{120}{4} Hz = 30 Hz. Answer A.'],
  [
    '水平面光滑，没有摩擦力；重力和支持力竖直方向，不做功。只有拉力做功 W = Fs = 35 N × 10 m = 350 J。由动能定理，动能增加 350 J，选 A。',
    'The surface is smooth, so there is no friction, and gravity and the normal force are vertical and do no work. Only the pull does work: W = Fs = 35 N × 10 m = 350 J. By the work–energy theorem the kinetic energy increases by 350 J. Answer A.',
  ],
  [
    '并联电路 \\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}，即 \\frac{1}{30} = \\frac{1}{60} + \\frac{1}{R_2}，得 \\frac{1}{R_2} = \\frac{1}{60}，R_2 = 60 Ω，选 C。',
    'For resistors in parallel, \\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}, so \\frac{1}{30} = \\frac{1}{60} + \\frac{1}{R_2}. Then \\frac{1}{R_2} = \\frac{1}{60} and R_2 = 60 Ω. Answer C.',
  ],
  [
    '正电荷受电场力 F = qE，方向沿电场线；电荷沿电场线方向移动距离 d，力与位移同向，电场力做功 W = Fd = qEd，选 C。',
    'The positive charge feels the field force F = qE along the field lines. It moves a distance d in that same direction, so the work done is W = Fd = qEd. Answer C.',
  ],
  [
    '用 v^2 − v_0^2 = 2ax：AB 段 2^2 − 0 = 2a · AB，BC 段 4^2 − 2^2 = 2a · BC，所以 AB : BC = 4 : 12 = 1 : 3，选 C。',
    'Use v^2 − v_0^2 = 2ax. AB: 2^2 − 0 = 2a · AB. BC: 4^2 − 2^2 = 2a · BC. So AB : BC = 4 : 12 = 1 : 3. Answer C.',
  ],
  [
    '冲量 I = Ft，与力的方向无关地等于“力 × 时间”。A：重力的冲量是 mgt。B：拉力的冲量是 Ft，不是 Ft cos θ。C：F 有向上的分量，支持力 N = mg − F sin θ，冲量是 (mg − F sin θ)t。D：竖直方向合力为 0，合力是 F cos θ，水平向右，所以合力的冲量水平向右。选 D。',
    'The impulse of a force is I = Ft, force times time, whatever its direction. A: the impulse of gravity is mgt. B: the impulse of the pull is Ft, not Ft cos θ. C: F has an upward part, so the normal force is N = mg − F sin θ and its impulse is (mg − F sin θ)t. D: the vertical forces cancel, so the resultant is F cos θ to the right, and so is its impulse. Answer D.',
  ],
  [
    'I-U 图像的斜率等于 \\frac{1}{R}，斜率越大电阻越小。直线 1 比直线 2 陡，所以 R_1 < R_2。串联后总电阻比 R_2 还大，图线比直线 2 更平，在区域Ⅲ；并联后总电阻比 R_1 还小，图线比直线 1 更陡，在区域Ⅰ。选 C。',
    'On an I-U graph the slope is \\frac{1}{R}: the steeper the line, the smaller the resistance. Line 1 is steeper than line 2, so R_1 < R_2. In series the total resistance is larger than R_2, so its line is flatter than line 2: Region Ⅲ. In parallel it is smaller than R_1, so its line is steeper than line 1: Region Ⅰ. Answer C.',
  ],
  [
    '电动机不是纯电阻，发热功率只能用 P = I^2R = 3^2 × 2 W = 18 W 计算。UI = 300 W 是输入的总功率，其中大部分变成机械能。选 A。',
    'A motor is not a pure resistor, so the heating power must be found from P = I^2R = 3^2 × 2 W = 18 W. UI = 300 W is the total power going in, most of which becomes mechanical work. Answer A.',
  ],
  [
    '电容器与电源断开，电荷量 Q 不变。两板间场强 E = \\frac{4πkQ}{εS}，与板间距离无关，所以 E 不变。正极板下移，板间距离 d 变小，U = Ed 变小。负极板接地，电势为 0，P 点电势等于 E 乘以 P 到负极板的距离，这个距离不变，所以电势不变，E_P 也不变。选 B。',
    'Once disconnected, the charge Q on the capacitor stays the same. The field between the plates, E = \\frac{4πkQ}{εS}, does not depend on their separation, so E is unchanged. Moving the positive plate down makes the separation d smaller, so U = Ed decreases. The negative plate is earthed at potential 0; the potential at P is E times the distance from P to that plate, which does not change, so E_P is unchanged too. Answer B.',
  ],
  [
    '磁场垂直纸面向里，正电荷向左运动，由左手定则，洛伦兹力竖直向下，大小 qvB = 1 × 10 × 2 N = 20 N。重力 10 N 也向下，支持力为 30 N，竖直方向平衡。水平面光滑，没有摩擦；洛伦兹力始终与速度垂直，不改变速度大小。所以物体做匀速直线运动，合力为 0，选 D。',
    'The field points into the page and the positive charge moves left, so by the left-hand rule the Lorentz force points straight down, with size qvB = 1 × 10 × 2 N = 20 N. Gravity (10 N) also points down, and the normal force of 30 N balances both. The surface is smooth, so there is no friction, and the Lorentz force is always perpendicular to the velocity, so the speed does not change. The object moves uniformly in a straight line, and the resultant force is 0. Answer D.',
  ],
  [
    'ab 切割磁感线，回路中产生感应电流，ab 受到的安培力阻碍它运动，所以 A 正确。匀速运动时拉力等于安培力 F = \\frac{B^2L^2v}{R}：速度越大拉力越大（B 错）；R 越大拉力越小（C 错）。撤去外力后，安培力使 ab 减速，不能维持匀速（D 错）。选 A。',
    'As ab cuts the field lines, a current is induced and ab feels an Ampère force that opposes its motion, so A is correct. At constant speed the pull equals that force, F = \\frac{B^2L^2v}{R}: more speed needs more pull (B is wrong), and a larger R needs less pull (C is wrong). Without the pull, the Ampère force slows ab down, so it cannot keep a constant speed (D is wrong). Answer A.',
  ],
  [
    '磁铁靠近，穿过回路的磁通量增大。由楞次定律，感应电流的效果要阻碍磁通量增大：p、q 互相靠近，使回路面积变小（A、B 错）；同时回路对磁铁产生向上的阻碍作用力，所以磁铁下落的加速度小于 g。选 D。',
    'As the magnet approaches, the flux through the loop increases. By Lenz’s law the induced current opposes that increase: p and q move towards each other to shrink the loop (so A and B are wrong), and the loop pushes up on the magnet, so the magnet falls with an acceleration less than g. Answer D.',
  ],
  [
    '感应电动势 E = \\frac{ΔΦ}{Δt}，等于图线的斜率（线框按一匝计算）。0–2 s 内斜率为 1 Wb/s，所以第 1 s 末、第 1 s 内、第 2 s 内的电动势都是 1 V：A 错，B 对。2–4 s 磁通量不变，电动势为 0（C 错）。4–5 s 斜率为 −2 Wb/s，电动势 2 V 比最初大，但磁通量由增大变为减小，方向相反（D 错）。选 B。',
    'The induced emf E = \\frac{ΔΦ}{Δt} equals the slope of the graph (counting the frame as one turn). From 0 to 2 s the slope is 1 Wb/s, so the emf at the end of 1 s, in the 1st second and in the 2nd second is 1 V: A is wrong and B is right. From 2 to 4 s the flux is constant, so the emf is 0 (C is wrong). From 4 to 5 s the slope is −2 Wb/s: the emf of 2 V is larger, but the flux is now decreasing instead of increasing, so the direction is opposite (D is wrong). Answer B.',
  ],
];
