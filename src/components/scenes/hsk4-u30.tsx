import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS } from '../../theme';
import { RinaArt } from '../characters';
import { Bubble, INK, Place, Sparkle } from '../sceneKit';
import { Arrow, Backdrop, Clipboard, Label, Person } from '../workKit';

/** MeetingTable draws an oval meeting table seen from the front. */
function MeetingTable() {
  return <Path d="M14 92 Q14 78 80 78 Q146 78 146 92 Q146 104 80 104 Q14 104 14 92 Z" fill="#C98B4E" stroke={INK} strokeWidth={2} />;
}

/** Bulb draws a light bulb, the sign of an idea. */
function Bulb(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={11} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Rect x={-5} y={10} width={10} height={7} rx={2} fill="#9C97A6" stroke={INK} strokeWidth={1.4} />
      <Path d="M-18 -4 h-6 M18 -4 h6 M-13 -15 l-4 -4 M13 -15 l4 -4" stroke={COLORS.flame} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  );
}

/** Key draws a big gold key lying on its side. */
function Key(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={18} fill={COLORS.gold} stroke={INK} strokeWidth={2.4} />
      <Circle cx={0} cy={0} r={7} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M18 -5 H76 V5 H66 V16 H56 V5 H48 V12 H38 V5 H18 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
    </G>
  );
}

/** HSK4_U30_SCENES draws every word taught in HSK 4 unit 30 (meetings & planning). */
export const HSK4_U30_SCENES = {
  商量: () => (
    <G>
      <Backdrop />
      <Person x={44} y={42} shirt={COLORS.jade} />
      <Person x={116} y={42} shirt={COLORS.sky} tie />
      <MeetingTable />
      <Bubble x={14} y={6} w={40} label="…?" />
      <Bubble x={104} y={6} w={40} label="…!" />
    </G>
  ),
  建议: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Person x={50} y={52} tie shirt="#3A3542" />
      <Bulb x={92} y={34} />
      <Arrow x1={104} y1={52} x2={130} y2={72} color={COLORS.jade} />
      <Clipboard x={112} y={70} rows={2} done={0} scale={0.6} />
    </G>
  ),
  提: () => (
    <G>
      <Backdrop />
      <Person x={80} y={50} shirt={COLORS.jade} />
      <Path d="M96 72 L112 36" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <Circle cx={113} cy={32} r={7} fill="#F1C9A5" stroke={INK} strokeWidth={2} />
      <Bubble x={14} y={14} w={44} label="!" />
    </G>
  ),
  提出: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <MeetingTable />
      <Place x={14} y={20} size={70}>
        <RinaArt />
      </Place>
      <Bulb x={100} y={36} />
      <Arrow x1={70} y1={52} x2={86} y2={42} color={COLORS.jade} />
      <Person x={130} y={56} scale={0.7} shirt={COLORS.sky} />
    </G>
  ),
  提到: () => (
    <G>
      <Backdrop />
      <Person x={44} y={50} tie shirt="#3A3542" />
      <Rect x={74} y={14} width={76} height={48} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M82 60 l-8 12 l16 -10" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={84} y={24} width={56} height={14} fill={COLORS.red} />
      <Rect x={84} y={38} width={56} height={14} fill="#fff" stroke={INK} strokeWidth={1} />
      <Path d="M70 92 h80" stroke="#9C97A6" strokeWidth={3} strokeDasharray="4 6" />
    </G>
  ),
  项: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Clipboard x={52} y={18} rows={4} done={0} scale={1.2} />
      <Rect x={60} y={52} width={46} height={16} rx={4} fill="none" stroke={COLORS.red} strokeWidth={3} />
      <Label x={128} y={66} text="1" size={22} color={COLORS.red} />
    </G>
  ),
  重点: () => (
    <G>
      <Backdrop />
      <Rect x={22} y={16} width={84} height={92} rx={5} fill="#fff" stroke={INK} strokeWidth={2} />
      {[32, 48, 64, 80, 96].map((y) => (
        <Path key={y} d={`M32 ${y} h64`} stroke="#9C97A6" strokeWidth={3} strokeLinecap="round" />
      ))}
      <Rect x={28} y={58} width={72} height={12} fill={COLORS.gold} opacity={0.6} />
      <Path d="M122 40 l14 -14 l8 8 l-14 14 Z M118 52 l4 -8 l4 4 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    </G>
  ),
  关键: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Key x={40} y={60} />
      <Sparkle x={132} y={30} r={8} />
    </G>
  ),
  重视: () => (
    <G>
      <Backdrop />
      <Person x={44} y={48} shirt={COLORS.sky} tie />
      <Circle cx={108} cy={60} r={26} fill="#fff" stroke={INK} strokeWidth={3} />
      <Path d="M127 79 L146 100" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <Path d="M100 52 l8 -8 l8 8 l-8 18 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  进行: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={18} y={52} width={124} height={20} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={20} y={54} width={74} height={16} rx={8} fill={COLORS.jade} />
      <Arrow x1={98} y1={40} x2={124} y2={40} color={COLORS.jade} />
      <Label x={80} y={98} text="60%" size={16} />
    </G>
  ),
  由: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Clipboard x={20} y={30} rows={3} done={0} />
      <Arrow x1={76} y1={62} x2={98} y2={62} />
      <Place x={96} y={24} size={64}>
        <RinaArt />
      </Place>
    </G>
  ),
  共同: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Person x={40} y={50} shirt={COLORS.jade} />
      <Person x={120} y={50} shirt={COLORS.sky} />
      <Rect x={58} y={70} width={44} height={30} rx={4} fill="#C98B4E" stroke={INK} strokeWidth={2} />
      <Path d="M56 80 L40 92 M104 80 L120 92" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  同时: () => (
    <G>
      <Backdrop />
      <Person x={80} y={44} shirt={COLORS.jade} />
      <Rect x={18} y={60} width={34} height={44} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={108} y={70} width={34} height={22} rx={4} fill="#3A3542" stroke={INK} strokeWidth={2} />
      <Path d="M62 76 L46 72 M98 76 L112 80" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Label x={80} y={20} text="1 + 1" size={14} color={COLORS.red} />
    </G>
  ),
  过程: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      {[0, 1, 2, 3].map((i) => (
        <Circle key={i} cx={24 + i * 38} cy={62} r={12} fill={i < 3 ? COLORS.sky : '#fff'} stroke={INK} strokeWidth={2} />
      ))}
      <Path d="M36 62 h14 M74 62 h14 M112 62 h14" stroke={INK} strokeWidth={3} strokeDasharray="4 3" />
      <Path d="M14 90 Q80 112 146 90" stroke={COLORS.red} strokeWidth={3} fill="none" />
      <Path d="M140 84 l8 6 l-9 4" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  总结: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[18, 40, 62].map((y) => (
        <Rect key={y} x={14} y={y} width={44} height={14} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
      ))}
      <Path d="M62 25 Q80 25 84 50 M62 47 H84 M62 69 Q80 69 84 50" stroke={INK} strokeWidth={2} fill="none" />
      <Arrow x1={86} y1={50} x2={104} y2={50} />
      <Rect x={108} y={34} width={40} height={32} rx={5} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Path d="M116 50 l6 6 l12 -12" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  此外: () => (
    <G>
      <Backdrop />
      <Rect x={18} y={40} width={44} height={44} rx={8} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      <Label x={86} y={70} text="+" size={30} color={COLORS.red} />
      <Rect x={104} y={40} width={44} height={44} rx={8} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
    </G>
  ),
  另外: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Clipboard x={20} y={26} rows={3} done={3} />
      <Label x={94} y={70} text="+" size={30} color={COLORS.red} />
      <Rect x={110} y={44} width={34} height={34} rx={6} fill="#fff" stroke={INK} strokeWidth={2} strokeDasharray="5 4" />
    </G>
  ),
  另: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[0, 1, 2].map((i) => (
        <Rect key={i} x={20 + i * 44} y={36} width={32} height={48} rx={6} fill={i === 2 ? COLORS.red : '#fff'} stroke={INK} strokeWidth={2} />
      ))}
      <Arrow x1={120} y1={104} x2={120} y2={90} />
    </G>
  ),
  而: () => (
    <G>
      <Backdrop />
      <Person x={80} y={44} shirt={COLORS.jade} />
      <Path d="M30 30 q-6 -10 2 -12 q8 -2 8 8 q0 -10 8 -8 q8 2 2 12 l-10 10 Z" fill={COLORS.red} />
      <Clipboard x={112} y={22} rows={2} done={2} scale={0.6} />
      <Label x={80} y={112} text="+" size={18} color={COLORS.red} />
    </G>
  ),
  并: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Person x={80} y={44} tie shirt="#3A3542" />
      <Circle cx={28} cy={44} r={16} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M20 44 l6 6 l10 -12" stroke="#fff" strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <Path d="M122 40 q8 -10 16 0 q8 10 0 20 l-8 10 l-8 -10 q-8 -10 0 -20 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Label x={130} y={56} text="+" size={14} />
    </G>
  ),
} satisfies Partial<Record<WordId, () => ReactNode>>;
