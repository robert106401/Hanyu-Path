import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { HSK4_U29_WORDS } from '../../content/vocab/hsk4-u29';
import { COLORS } from '../../theme';
import { RinaArt } from '../characters';
import { Clock, INK, Place, Sparkle } from '../sceneKit';
import { Arrow, Backdrop, Clipboard, Desk, Factory, Label, Person, Timeline, Tower } from '../workKit';

/** HSK4_U29_SCENES draws every word taught in HSK 4 unit 29 (first day at work). */
export const HSK4_U29_SCENES: Record<keyof typeof HSK4_U29_WORDS, () => ReactNode> = {
  海天: () => (
    <G>
      <Backdrop />
      <Tower x={52} y={30} w={56} h={84} />
      <Rect x={44} y={10} width={72} height={22} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Label x={80} y={26} text="海天" color="#fff" />
      <Path d="M18 104 q8 -6 16 0 t16 0" stroke={COLORS.sky} strokeWidth={3} fill="none" />
      <Path d="M112 104 q8 -6 16 0 t16 0" stroke={COLORS.sky} strokeWidth={3} fill="none" />
    </G>
  ),
  参观: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Factory x={88} y={40} scale={0.8} />
      <Person x={60} y={58} tie shirt="#3A3542" />
      <Arrow x1={74} y1={64} x2={90} y2={56} />
      <Place x={4} y={52} size={60}>
        <RinaArt />
      </Place>
    </G>
  ),
  座: () => (
    <G>
      <Backdrop />
      <Path d="M0 104 L30 60 L54 90 L80 44 L118 104 Z" fill="#9FD3A8" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Tower x={108} y={22} w={36} h={86} />
      <Label x={126} y={16} text="一座" color={COLORS.red} />
      <Label x={70} y={36} text="一座" color={COLORS.red} />
    </G>
  ),
  工厂: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Factory x={36} y={40} smoke />
      <Path d="M8 110 H152" stroke={INK} strokeWidth={2} />
    </G>
  ),
  厂: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Factory x={60} y={46} scale={0.8} smoke />
      <Rect x={14} y={70} width={8} height={40} fill="#9C97A6" stroke={INK} strokeWidth={1.6} />
      <Rect x={44} y={70} width={8} height={40} fill="#9C97A6" stroke={INK} strokeWidth={1.6} />
      <Rect x={8} y={56} width={50} height={20} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={33} y={72} text="厂" color={COLORS.red} size={16} />
    </G>
  ),
  工人: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={80} y={52} scale={1.3} hat shirt={COLORS.flame} />
      <Path d="M112 78 l14 -14 m-4 -6 l10 10" stroke="#6B6575" strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  部: () => (
    <G>
      <Backdrop />
      <Rect x={14} y={18} width={132} height={88} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M58 18 V106 M102 18 V106" stroke={INK} strokeWidth={2} />
      <Rect x={60} y={20} width={40} height={84} fill={COLORS.goldSoft} />
      <Label x={36} y={66} text="A" />
      <Label x={80} y={66} text="B" color={COLORS.red} size={18} />
      <Label x={124} y={66} text="C" />
    </G>
  ),
  组: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Circle cx={80} cy={74} r={22} fill="#C98B4E" stroke={INK} strokeWidth={2} />
      <Person x={80} y={16} scale={0.7} shirt={COLORS.jade} />
      <Person x={40} y={56} scale={0.7} shirt={COLORS.jade} />
      <Person x={120} y={56} scale={0.7} shirt={COLORS.jade} />
    </G>
  ),
  部分: () => (
    <G>
      <Backdrop />
      <Circle cx={72} cy={62} r={38} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Path d="M72 62 L72 24 A38 38 0 0 1 108 50 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={2} />
      <Path d="M84 52 L84 14 A38 38 0 0 1 120 40 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} />
    </G>
  ),
  办公: () => (
    <G>
      <Backdrop />
      <Person x={44} y={42} shirt={COLORS.jade} />
      <Desk x={70} y={46} screen={<Path d="M22 10 h26 M22 16 h20 M22 22 h24" stroke={INK} strokeWidth={2} />} />
    </G>
  ),
  内: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={40} y={24} width={80} height={76} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
      <Circle cx={80} cy={62} r={12} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Arrow x1={8} y1={62} x2={58} y2={62} color={COLORS.jade} />
    </G>
  ),
  周围: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Circle cx={80} cy={62} r={46} fill="none" stroke={COLORS.red} strokeWidth={2.4} strokeDasharray="6 6" />
      <Tower x={66} y={40} w={28} h={44} />
      {[
        [28, 48],
        [132, 48],
        [80, 108],
        [44, 96],
        [116, 96],
      ].map(([x, y]) => (
        <G key={`${x}-${y}`}>
          <Rect x={x - 2} y={y - 4} width={4} height={10} fill="#8B5A2B" />
          <Circle cx={x} cy={y - 9} r={8} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
        </G>
      ))}
    </G>
  ),
  负责: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={56} y={46} shirt={COLORS.sky} />
      <Clipboard x={86} y={36} rows={3} done={3} />
      <Sparkle x={140} y={28} r={8} />
    </G>
  ),
  负责人: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={36} y={62} scale={0.8} shirt={COLORS.jade} />
      <Person x={124} y={62} scale={0.8} shirt={COLORS.jade} />
      <Person x={80} y={44} tie badge shirt="#3A3542" />
      <Path d="M68 14 l6 8 l6 -10 l6 10 l6 -8 v12 h-24 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  管: () => (
    <G>
      <Backdrop />
      <Person x={30} y={46} tie shirt="#3A3542" />
      {[60, 82, 104].map((y, i) => (
        <G key={y}>
          <Arrow x1={52} y1={66} x2={92} y2={y - 26} color={COLORS.sky} />
          <Rect x={98} y={y - 38} width={40} height={20} rx={4} fill={[COLORS.gold, COLORS.jade, COLORS.red][i]} stroke={INK} strokeWidth={1.6} />
        </G>
      ))}
    </G>
  ),
  管理: () => (
    <G>
      <Backdrop />
      <Path d="M80 34 V50 M36 50 H124 M36 50 V64 M80 50 V64 M124 50 V64" stroke={INK} strokeWidth={2} fill="none" />
      <Rect x={62} y={12} width={36} height={22} rx={5} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      {[36, 80, 124].map((x) => (
        <G key={x}>
          <Rect x={x - 16} y={64} width={32} height={20} rx={5} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
          <Path d={`M${x} 84 V96 M${x - 10} 96 H${x + 10} M${x - 10} 96 V104 M${x + 10} 96 V104`} stroke={INK} strokeWidth={1.6} fill="none" />
          <Circle cx={x - 10} cy={108} r={4} fill={COLORS.jade} />
          <Circle cx={x + 10} cy={108} r={4} fill={COLORS.jade} />
        </G>
      ))}
    </G>
  ),
  任务: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Clipboard x={52} y={20} rows={4} done={1} scale={1.2} />
    </G>
  ),
  作为: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Place x={14} y={20} size={90}>
        <RinaArt />
      </Place>
      <Rect x={96} y={50} width={52} height={34} rx={5} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={96} y={50} width={52} height={10} rx={3} fill={COLORS.red} />
      <Label x={122} y={78} text="新同事" size={12} />
      <Path d="M58 92 Q90 100 100 84" stroke={INK} strokeWidth={1.4} fill="none" strokeDasharray="3 3" />
    </G>
  ),
  按: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Clock hour={3} minute={0} part="none" cx={50} cy={60} r={32} />
      <Arrow x1={88} y1={60} x2={104} y2={60} />
      <Circle cx={128} cy={60} r={18} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Label x={128} y={66} text="¥" size={18} />
    </G>
  ),
  按照: () => (
    <G>
      <Backdrop />
      <Rect x={10} y={20} width={44} height={80} rx={5} fill="#fff" stroke={INK} strokeWidth={2} />
      {['1', '2', '3'].map((n, i) => (
        <G key={n}>
          <Label x={22} y={42 + i * 22} text={n} size={13} color={COLORS.red} />
          <Path d={`M30 ${38 + i * 22} h18`} stroke="#9C97A6" strokeWidth={2.4} strokeLinecap="round" />
          <Circle cx={80 + i * 30} cy={84 - i * 20} r={11} fill={i < 2 ? COLORS.jade : '#fff'} stroke={INK} strokeWidth={2} />
          <Label x={80 + i * 30} y={89 - i * 20} text={n} size={12} color={i < 2 ? '#fff' : INK} />
        </G>
      ))}
      <Path d="M88 78 L102 70 M118 58 L132 50" stroke={INK} strokeWidth={2} strokeDasharray="3 3" />
    </G>
  ),
  提醒: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={56} y={14} width={48} height={92} rx={8} fill="#3A3542" stroke={INK} strokeWidth={2} />
      <Rect x={60} y={22} width={40} height={74} rx={3} fill="#fff" />
      <Path d="M70 54 q0 -14 10 -14 q10 0 10 14 v6 l4 4 h-28 l4 -4 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.8} />
      <Circle cx={80} cy={68} r={3} fill={INK} />
      <Path d="M44 40 l-8 -4 M44 54 h-10 M44 68 l-8 4 M116 40 l8 -4 M116 54 h10 M116 68 l8 4" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  指: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path
        d="M20 70 h44 a5 5 0 0 0 0 -10 h-30 l6 -8 q-6 -6 -12 0 l-14 16 q-6 8 -2 16 q4 8 14 8 h30 a5 5 0 0 0 0 -10 a5 5 0 0 0 0 -10"
        fill="#F1C9A5"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Arrow x1={72} y1={65} x2={96} y2={65} />
      <Factory x={100} y={48} scale={0.6} />
    </G>
  ),
  指出: () => (
    <G>
      <Backdrop />
      <Rect x={20} y={14} width={78} height={94} rx={5} fill="#fff" stroke={INK} strokeWidth={2} />
      {[30, 46, 62, 78, 94].map((y) => (
        <Path key={y} d={`M30 ${y} h58`} stroke="#9C97A6" strokeWidth={3} strokeLinecap="round" />
      ))}
      <Circle cx={64} cy={62} r={14} fill="none" stroke={COLORS.red} strokeWidth={3} />
      <Path d="M140 30 L80 58" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Path d="M86 50 L78 59 L90 60" stroke={COLORS.red} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  接着: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Rect x={10 + i * 52} y={44} width={36} height={36} rx={8} fill={i < 2 ? COLORS.jade : COLORS.gold} stroke={INK} strokeWidth={2} />
          <Label x={28 + i * 52} y={68} text={String(i + 1)} size={18} color="#fff" />
        </G>
      ))}
      <Arrow x1={48} y1={62} x2={60} y2={62} color={INK} />
      <Arrow x1={100} y1={62} x2={112} y2={62} />
    </G>
  ),
  熟悉: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Tower x={88} y={30} w={56} h={80} />
      <Place x={6} y={30} size={80}>
        <RinaArt />
      </Place>
      <Path d="M70 30 q-4 -8 2 -10 q6 -2 6 6 q0 -8 6 -6 q6 2 2 10 l-8 8 Z" fill={COLORS.red} />
    </G>
  ),
  适应: () => (
    <G>
      <Backdrop />
      <Person x={36} y={50} mood="sad" shirt={COLORS.sky} />
      <Arrow x1={62} y1={70} x2={96} y2={70} color={COLORS.jade} />
      <Person x={124} y={50} mood="smile" shirt={COLORS.sky} />
      <Sparkle x={146} y={36} r={7} />
    </G>
  ),
  之前: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Timeline markX={34} event="上班" />
    </G>
  ),
  之后: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Timeline markX={126} event="下班" />
    </G>
  ),
  之间: () => (
    <G>
      <Backdrop />
      <Tower x={8} y={36} w={40} h={74} />
      <Tower x={112} y={36} w={40} h={74} color="#F4D9B0" />
      <Rect x={76} y={84} width={8} height={24} fill="#8B5A2B" />
      <Circle cx={80} cy={74} r={16} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M54 50 H106" stroke={COLORS.red} strokeWidth={3} />
      <Path d="M54 44 V56 M106 44 V56" stroke={COLORS.red} strokeWidth={3} />
    </G>
  ),
  之中: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      {[
        [40, 40],
        [80, 30],
        [120, 40],
        [40, 84],
        [80, 94],
        [120, 84],
      ].map(([x, y]) => (
        <Person key={`${x}-${y}`} x={x} y={y - 18} scale={0.55} shirt="#9C97A6" mood="flat" />
      ))}
      <Person x={80} y={46} scale={0.7} shirt={COLORS.red} />
    </G>
  ),
};
