import { question as q } from '../build';
import { CscaSource, CscaSubject, type CscaPaper } from '../types';

/**
 * PHYSICS_SET1 is our first original CSCA physics practice paper: 20 questions covering all
 * five parts of the 2025 syllabus (mechanics, electromagnetism, heat, optics, modern physics),
 * written to the sample's level without reusing its questions. It needs no figures.
 */
export const PHYSICS_SET1: CscaPaper = {
  id: 'csca-physics-set1',
  subject: CscaSubject.Physics,
  source: CscaSource.Original,
  minutes: 25,
  questions: [
    q(
      '汽车以 10 m/s 的速度行驶，刹车后做匀减速直线运动，加速度大小为 2 m/s^2，则刹车后 6 s 内汽车的位移大小是(　　).',
      'A car moving at 10 m/s brakes and then slows down uniformly with an acceleration of magnitude 2 m/s^2. Its displacement in the 6 s after braking is (　　).',
      ['24 m', '25 m', '30 m', '36 m'],
      'B',
    ),
    q(
      '质量为 2 kg 的物体静止在光滑水平面上，受到 6 N 的水平拉力作用，则物体在前 4 s 内的位移大小是(　　).',
      'An object of mass 2 kg rests on a smooth horizontal surface. A horizontal pull of 6 N acts on it. Its displacement in the first 4 s is (　　).',
      ['12 m', '48 m', '24 m', '6 m'],
      'C',
    ),
    q(
      '质量为 50 kg 的人站在电梯内的体重计上，电梯以 2 m/s^2 的加速度竖直向上加速运动，g = 10 m/s^2，则体重计受到的压力大小是(　　).',
      'A person of mass 50 kg stands on a scale in a lift. The lift accelerates upward at 2 m/s^2, and g = 10 m/s^2. The force on the scale is (　　).',
      ['600 N', '500 N', '400 N', '100 N'],
      'A',
    ),
    q(
      '在光滑水平面上，质量为 2 kg 的小球 A 以 3 m/s 的速度与静止的质量为 1 kg 的小球 B 正碰，碰后两球粘在一起，则它们共同的速度大小是(　　).',
      'On a smooth horizontal surface, ball A (2 kg) moving at 3 m/s hits ball B (1 kg) head-on while B is at rest. The balls stick together. Their common speed is (　　).',
      ['1 m/s', '1.5 m/s', '2 m/s', '3 m/s'],
      'C',
    ),
    q(
      '质量为 0.5 kg 的小球以 4 m/s 的速度水平撞向竖直墙壁，以 4 m/s 的速度大小反向弹回，则小球动量变化量的大小是(　　).',
      'A ball of mass 0.5 kg hits a vertical wall horizontally at 4 m/s and bounces straight back at 4 m/s. The magnitude of the change in its momentum is (　　).',
      ['4 kg·m/s', '0', '2 kg·m/s', '8 kg·m/s'],
      'A',
    ),
    q(
      '小物块从高 0.8 m 的光滑曲面顶端由静止滑下，g = 10 m/s^2，则它滑到底端时的速度大小是(　　).',
      'A small block slides from rest down a smooth curved surface 0.8 m high, and g = 10 m/s^2. Its speed at the bottom is (　　).',
      ['2 m/s', '4 m/s', '8 m/s', '16 m/s'],
      'B',
    ),
    q(
      '起重机在 10 s 内把质量为 500 kg 的货物匀速提升 4 m，g = 10 m/s^2，则起重机对货物做功的功率是(　　).',
      'A crane lifts a 500 kg load at constant speed through 4 m in 10 s, and g = 10 m/s^2. The power the crane delivers to the load is (　　).',
      ['200 W', '500 W', '20000 W', '2000 W'],
      'D',
    ),
    q(
      '地球表面的重力加速度为 g，地球半径为 R，则在离地面高度为 R 处的重力加速度大小是(　　).',
      'The gravitational acceleration at the Earth’s surface is g and the Earth’s radius is R. At a height R above the surface, the gravitational acceleration is (　　).',
      ['\\frac{g}{2}', '\\frac{g}{4}', '2g', 'g'],
      'B',
    ),
    q(
      '一个弹簧振子在 10 s 内完成了 20 次全振动，则它的振动频率是(　　).',
      'A spring oscillator completes 20 full oscillations in 10 s. Its frequency is (　　).',
      ['0.5 Hz', '10 Hz', '200 Hz', '2 Hz'],
      'D',
    ),
    q(
      '真空中两个点电荷之间的库仑力为 F。若其中一个电荷的电荷量变为原来的 2 倍，同时它们之间的距离也变为原来的 2 倍，则库仑力变为(　　).',
      'The Coulomb force between two point charges in a vacuum is F. If one charge is doubled and the distance between them is also doubled, the force becomes (　　).',
      ['\\frac{F}{2}', 'F', '2F', '4F'],
      'A',
    ),
    q(
      '把电荷量为 2 × 10^{−8} C 的正电荷从电场中的 A 点移到 B 点，电场力做功 4 × 10^{−6} J，则 A、B 两点间的电势差 U_{AB} 是(　　).',
      'A positive charge of 2 × 10^{−8} C is moved from point A to point B in an electric field, and the field does 4 × 10^{−6} J of work. The potential difference U_{AB} is (　　).',
      ['−200 V', '5 × 10^{−3} V', '200 V', '8 × 10^{−14} V'],
      'C',
    ),
    q(
      '电源的电动势 E = 6 V，内阻 r = 1 Ω，外电路接一个 R = 5 Ω 的电阻，则路端电压是(　　).',
      'A source has emf E = 6 V and internal resistance r = 1 Ω. It is connected to an external resistor R = 5 Ω. The terminal voltage is (　　).',
      ['5 V', '1 V', '6 V', '1.2 V'],
      'A',
    ),
    q(
      '电阻 R_1 = 4 Ω 和 R_2 = 6 Ω 串联在电路中，则它们消耗的电功率之比 P_1 : P_2 是(　　).',
      'Resistors R_1 = 4 Ω and R_2 = 6 Ω are connected in series. The ratio of their powers P_1 : P_2 is (　　).',
      ['1 : 1', '3 : 2', '4 : 9', '2 : 3'],
      'D',
    ),
    q(
      '长 0.5 m 的直导线垂直于磁场方向放在 B = 0.4 T 的匀强磁场中，导线中的电流为 2 A，则导线受到的安培力大小是(　　).',
      'A straight wire 0.5 m long lies perpendicular to a uniform magnetic field of B = 0.4 T and carries a current of 2 A. The Ampère force on the wire is (　　).',
      ['0.4 N', '0.8 N', '0.1 N', '1.6 N'],
      'A',
    ),
    q(
      '带电粒子以一定速度垂直于磁场方向射入匀强磁场，若粒子只受洛伦兹力作用，则粒子做(　　).',
      'A charged particle enters a uniform magnetic field with its velocity perpendicular to the field. If only the Lorentz force acts on it, the particle moves in (　　).',
      [
        ['匀速直线运动', 'uniform straight-line motion'],
        ['匀加速直线运动', 'uniformly accelerated straight-line motion'],
        ['匀速圆周运动', 'uniform circular motion'],
        ['平抛运动', 'projectile motion'],
      ],
      'C',
    ),
    q(
      '一个 100 匝的线圈，穿过它的磁通量在 0.2 s 内从 0.02 Wb 均匀增加到 0.06 Wb，则线圈中的感应电动势是(　　).',
      'The magnetic flux through a 100-turn coil increases uniformly from 0.02 Wb to 0.06 Wb in 0.2 s. The induced emf in the coil is (　　).',
      ['0.2 V', '2 V', '40 V', '20 V'],
      'D',
    ),
    q(
      '一定质量的理想气体，体积保持不变，温度从 27 °C 升高到 127 °C，则它的压强变为原来的(　　).',
      'A fixed mass of ideal gas is kept at constant volume while its temperature rises from 27 °C to 127 °C. Its pressure becomes (　　) times the original.',
      ['\\frac{127}{27}', '\\frac{4}{3}', '\\frac{3}{4}', '2'],
      'B',
    ),
    q(
      '一定质量的气体从外界吸收了 300 J 的热量，同时对外做功 100 J，则气体的内能(　　).',
      'A gas absorbs 300 J of heat from its surroundings and at the same time does 100 J of work on them. Its internal energy (　　).',
      [
        ['减少 200 J', 'decreases by 200 J'],
        ['增加 400 J', 'increases by 400 J'],
        ['增加 200 J', 'increases by 200 J'],
        ['减少 400 J', 'decreases by 400 J'],
      ],
      'C',
    ),
    q(
      '一束光从空气射入折射率为 \\sqrt{2} 的玻璃中，入射角为 45°，则折射角是(　　).',
      'A ray of light passes from air into glass with refractive index \\sqrt{2}. The angle of incidence is 45°. The angle of refraction is (　　).',
      ['15°', '45°', '60°', '30°'],
      'D',
    ),
    q(
      '用某种频率的光照射一种金属时能发生光电效应，下列说法正确的是(　　).',
      'Light of a certain frequency causes the photoelectric effect in a metal. Which of the following statements is correct? (　　).',
      [
        ['增大入射光的强度，光电子的最大初动能增大', 'If the light is made more intense, the maximum kinetic energy of the photoelectrons increases'],
        ['增大入射光的频率，光电子的最大初动能增大', 'If the light’s frequency is raised, the maximum kinetic energy of the photoelectrons increases'],
        ['只要照射时间足够长，任何频率的光都能使该金属发生光电效应', 'Light of any frequency causes the effect in this metal if it shines long enough'],
        ['光电子的最大初动能与入射光的频率成正比', 'The maximum kinetic energy of the photoelectrons is proportional to the light’s frequency'],
      ],
      'B',
    ),
  ],
};
