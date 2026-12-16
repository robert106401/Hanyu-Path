import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WordId } from '../../content/words';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Bowl, Clock, Cup, INK, Place, Sparkle } from '../sceneKit';

/** Card fills a scene with a soft rounded background. */
function Card(props: { color: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color} />;
}

/** Word writes short bold text such as a number or symbol. */
function Word(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 16} fontWeight="900" fill={props.color ?? INK} textAnchor="middle" fontFamily={FONT.ui}>
      {props.text}
    </SvgText>
  );
}

/** Table draws a round dinner table seen from the side, with dishes on top. */
function Table(props: { x: number; y: number; w?: number; dishes?: number }) {
  const w = props.w ?? 120;
  const n = props.dishes ?? 3;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Ellipse cx={w / 2} cy={0} rx={w / 2} ry={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d={`M${w / 2 - 6} 10 v26 M${w / 2 - 20} 36 h40`} stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
      {Array.from({ length: n }, (_, i) => {
        const cx = (w / (n + 1)) * (i + 1);
        const colors = [COLORS.red, COLORS.jade, COLORS.gold, COLORS.flame, COLORS.sky];
        return <Path key={i} d={`M${cx - 12} -2 q12 -14 24 0 Z`} fill={colors[i % colors.length]} stroke={INK} strokeWidth={1.4} />;
      })}
    </G>
  );
}

/** WineGlass draws a stemmed glass, optionally filled. */
function WineGlass(props: { x: number; y: number; color?: string; rotate?: number; fill?: number }) {
  const level = props.fill ?? 0.6;
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Path d={`M-12 ${-30 + 30 * (1 - level)} h24 q0 ${16 * level} -12 ${16 * level + 2} q-12 ${-2} -12 ${-16 * level} Z`} fill={props.color ?? '#B23A48'} />
      <Path d="M-14 -32 h28 q0 20 -14 22 q-14 -2 -14 -22 Z" fill="none" stroke={INK} strokeWidth={2} />
      <Path d="M0 -10 v18 M-9 8 h18" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  );
}

/** Bottle draws a drinks bottle with a label. */
function Bottle(props: { x: number; y: number; color: string; label?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M8 0 h12 v16 q10 6 10 18 v40 h-32 v-40 q0 -12 10 -18 Z" fill={props.color} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={0} y={42} width={28} height={18} fill="#fff" stroke={INK} strokeWidth={1.4} />
      {props.label && <Word x={14} y={56} text={props.label} size={11} />}
    </G>
  );
}

/** Envelope draws a closed envelope, for invitations. */
function Envelope(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={70} height={46} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M0 2 l35 24 l35 -24" fill="none" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={35} cy={26} r={7} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Bag draws a carrier bag with handles. */
function Bag(props: { x: number; y: number; color: string; clear?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 16 h44 l-4 46 h-36 Z" fill={props.color} opacity={props.clear ? 0.55 : 1} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M10 16 q12 -24 24 0" fill="none" stroke={INK} strokeWidth={2.4} />
    </G>
  );
}

/** HSK4_U7_SCENES draws every word taught in HSK 4 unit 7 (eating together). */
export const HSK4_U7_SCENES: Partial<Record<WordId, () => ReactNode>> = {
  聚餐: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Place x={16} y={8} size={66}>
        <RinaArt />
      </Place>
      <Place x={78} y={8} size={66}>
        <LiArt />
      </Place>
      <Table x={20} y={82} dishes={4} />
    </G>
  ),
  聚会: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Path d="M8 14 q38 18 72 0 q34 18 72 0" fill="none" stroke={INK} strokeWidth={1.4} />
      {[20, 44, 68, 92, 116, 140].map((x, i) => (
        <Path key={x} d={`M${x - 6} ${18 + (i % 2) * 4} l6 12 l6 -12 Z`} fill={[COLORS.red, COLORS.gold, COLORS.sky][i % 3]} stroke={INK} strokeWidth={1} />
      ))}
      <Place x={6} y={34} size={78}>
        <RinaArt />
      </Place>
      <Place x={76} y={34} size={78}>
        <LiArt />
      </Place>
      <Sparkle x={80} y={50} r={7} />
    </G>
  ),
  聚: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Circle cx={80} cy={60} r={14} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      {[
        [26, 26], [134, 26], [26, 94], [134, 94],
      ].map(([x, y]) => (
        <G key={`${x}-${y}`}>
          <Circle cx={x} cy={y} r={11} fill={COLORS.sky} stroke={INK} strokeWidth={1.8} />
          <Path d={`M${x + (80 - x) * 0.3} ${y + (60 - y) * 0.3} L${x + (80 - x) * 0.66} ${y + (60 - y) * 0.66}`} stroke={COLORS.jade} strokeWidth={4} strokeLinecap="round" />
        </G>
      ))}
    </G>
  ),
  邀请: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Place x={0} y={20} size={88}>
        <LiArt />
      </Place>
      <Envelope x={82} y={44} />
      <Sparkle x={146} y={34} r={7} />
    </G>
  ),
  约: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Rect x={22} y={24} width={68} height={74} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={22} y={24} width={68} height={18} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Word x={56} y={82} text="6" size={32} />
      <Clock hour={7} minute={0} part="none" cx={118} cy={60} r={26} />
    </G>
  ),
  安排: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Rect x={36} y={16} width={88} height={90} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={60} y={10} width={40} height={12} rx={4} fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
      {[38, 58, 78].map((y, i) => (
        <G key={y}>
          <Rect x={46} y={y - 7} width={12} height={12} rx={2} fill={i < 2 ? COLORS.jade : '#fff'} stroke={INK} strokeWidth={1.4} />
          {i < 2 && <Path d={`M48 ${y - 1} l3 3 l6 -6`} stroke="#fff" strokeWidth={2} fill="none" />}
          <Path d={`M66 ${y} h46`} stroke={COLORS.lineEdge} strokeWidth={4} strokeLinecap="round" />
        </G>
      ))}
    </G>
  ),
  主意: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Place x={4} y={22} size={88}>
        <RinaArt />
      </Place>
      <Circle cx={118} cy={40} r={20} fill="#FFE27A" stroke={INK} strokeWidth={2} />
      <Rect x={110} y={58} width={16} height={10} fill={COLORS.muted} stroke={INK} strokeWidth={1.4} />
      <Path d="M118 10 v-6 M92 20 l-5 -4 M144 20 l5 -4" stroke={COLORS.goldEdge} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  随便: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Place x={30} y={20} size={88}>
        <LiArt />
      </Place>
      <Path d="M24 60 q-10 -10 0 -20 M136 60 q10 -10 0 -20" stroke={COLORS.sky} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Word x={18} y={34} text="?" size={18} color={COLORS.muted} />
      <Word x={142} y={34} text="OK" size={14} color={COLORS.jade} />
    </G>
  ),
  餐厅: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Rect x={20} y={36} width={120} height={70} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M14 36 h132 l-10 -18 h-112 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={32} y={52} width={36} height={28} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      <Rect x={96} y={58} width={28} height={48} fill={COLORS.goldSoft} stroke={INK} strokeWidth={1.6} />
      <Path d="M44 90 v-8 M50 90 v-8 M56 90 v-8 M50 82 v18" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  食堂: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Rect x={10} y={30} width={140} height={20} fill="#D9A867" stroke={INK} strokeWidth={2} />
      {[30, 64, 98, 132].map((x) => (
        <Ellipse key={x} cx={x} cy={30} rx={14} ry={5} fill={[COLORS.red, COLORS.jade, COLORS.gold, COLORS.flame][(x / 34) | 0]} stroke={INK} strokeWidth={1.4} />
      ))}
      <Rect x={44} y={74} width={72} height={30} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Bowl x={50} y={70} rice />
    </G>
  ),
  早餐: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Circle cx={128} cy={30} r={14} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Ellipse cx={70} cy={84} rx={46} ry={12} fill="#fff" stroke={INK} strokeWidth={2} />
      <Ellipse cx={60} cy={78} rx={20} ry={10} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={60} cy={78} r={6} fill={COLORS.gold} />
      <Cup x={100} y={56} drink="water" />
    </G>
  ),
  午餐: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Circle cx={80} cy={22} r={13} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Rect x={30} y={50} width={100} height={52} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M80 50 v52 M30 76 h50" stroke={INK} strokeWidth={1.6} />
      <Ellipse cx={55} cy={63} rx={18} ry={6} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Path d="M40 90 q15 -10 30 0" stroke={COLORS.jade} strokeWidth={6} strokeLinecap="round" />
      <Path d="M90 70 q15 -14 30 0 v20 h-30 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  晚餐: () => (
    <G>
      <Card color="#E6E1F5" />
      <Path d="M128 20 a12 12 0 1 0 10 18 a10 10 0 1 1 -10 -18 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Ellipse cx={74} cy={84} rx={54} ry={14} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M36 82 q16 -20 34 -8 l14 -8 v20 l-14 -6 q-18 10 -34 2 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M24 56 v-20 M24 46 h6 M120 58 v-22" stroke={COLORS.flame} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  顿: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Bowl x={8 + i * 50} y={46} rice />
          <Word x={30 + i * 50} y={108} text={String(i + 1)} size={16} color={COLORS.red} />
        </G>
      ))}
    </G>
  ),
  厨师: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Place x={20} y={30} size={84}>
        <LiArt />
      </Place>
      <Path d="M40 34 q-8 -18 10 -20 q8 -12 22 -2 q16 -6 16 12 q0 8 -8 10 h-32 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M110 72 h36 q-2 18 -18 18 q-16 0 -18 -18 Z" fill={INK} />
      <Path d="M146 76 h10" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Path d="M120 64 q-4 -8 0 -14 M130 64 q-4 -8 0 -14" stroke={COLORS.muted} strokeWidth={2} fill="none" />
    </G>
  ),
  份: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Ellipse cx={80} cy={76} rx={52} ry={16} fill="#fff" stroke={INK} strokeWidth={2} />
      {[52, 70, 88, 106].map((x) => (
        <Path key={x} d={`M${x - 9} 76 q9 -16 18 0 Z`} fill="#FFFDF5" stroke={INK} strokeWidth={1.4} />
      ))}
      <Word x={80} y={34} text="×1" size={22} color={COLORS.jade} />
    </G>
  ),
  干杯: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <WineGlass x={62} y={72} rotate={18} />
      <WineGlass x={98} y={72} rotate={-18} color={COLORS.gold} />
      <Sparkle x={80} y={30} r={9} />
      <Sparkle x={58} y={24} r={5} />
      <Sparkle x={104} y={24} r={5} />
    </G>
  ),
  葡萄酒: () => (
    <G>
      <Card color="#F3E3EE" />
      <Bottle x={34} y={26} color="#6B1E35" />
      <WineGlass x={108} y={84} />
      {[
        [120, 30], [130, 30], [125, 39],
      ].map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={5} fill="#8E5BC7" stroke={INK} strokeWidth={1} />
      ))}
    </G>
  ),
  白酒: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Path d="M44 30 h24 v10 q14 8 14 24 v36 h-52 v-36 q0 -16 14 -24 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={40} y={20} width={32} height={10} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={38} y={64} width={36} height={22} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M108 74 h20 l-3 22 h-14 Z" fill="#fff" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </G>
  ),
  倒: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <G transform="translate(40 30) rotate(50)">
        <Path d="M0 0 h40 q0 26 -20 26 q-20 0 -20 -26 Z" fill="#fff" stroke={INK} strokeWidth={2} />
        <Path d="M40 6 q12 0 12 10 q0 8 -12 8" fill="none" stroke={INK} strokeWidth={2} />
      </G>
      <Path d="M56 58 q4 10 4 26" stroke={COLORS.goldEdge} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Cup x={46} y={78} drink="tea" />
    </G>
  ),
  满: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Path d="M54 28 h52 l-6 72 h-40 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M54 30 h52 l-6 70 h-40 Z" fill={COLORS.sky} opacity={0.7} />
      <Path d="M58 30 q-6 10 -2 18 M104 30 q6 10 2 18" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M30 22 h18 M112 22 h18" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  热闹: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Place x={10} y={30} size={74}>
        <RinaArt />
      </Place>
      <Place x={78} y={30} size={74}>
        <LiArt />
      </Place>
      <Path d="M20 22 q4 -8 8 0 M70 14 q4 -8 8 0 M124 20 q4 -8 8 0" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Word x={50} y={24} text="♪" size={18} color={COLORS.sky} />
      <Word x={108} y={18} text="♪" size={18} color={COLORS.jade} />
    </G>
  ),
  盒子: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Path d="M40 54 l40 -16 l40 16 v40 l-40 14 l-40 -14 Z" fill="#E7B76A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M40 54 l40 14 l40 -14 M80 68 v40" stroke={INK} strokeWidth={2} fill="none" />
      <Path d="M40 54 l-8 -14 l40 -16 l8 14 M120 54 l8 -14 l-40 -16" fill="#F2CC8A" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </G>
  ),
  盒: () => (
    <G>
      <Card color={COLORS.redSoft} />
      <Rect x={30} y={40} width={100} height={56} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={30} y={40} width={100} height={14} rx={6} fill={COLORS.redEdge} stroke={INK} strokeWidth={2} />
      <Path d="M80 40 v56" stroke={COLORS.gold} strokeWidth={6} />
      <Path d="M80 40 q-14 -16 -20 -4 q6 8 20 4 q14 -16 20 -4 q-6 8 -20 4" fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Word x={80} y={112} text="1" size={14} color={COLORS.red} />
    </G>
  ),
  // 吃不了: more bowls than one person can finish.
  了_liao: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      {[0, 1, 2].map((i) => (
        <Bowl key={i} x={8 + i * 50} y={58} rice />
      ))}
      <Bowl x={33} y={30} rice />
      <Bowl x={83} y={30} rice />
      <Path d="M118 14 l24 24 M142 14 l-24 24" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
  袋子: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Bag x={34} y={36} color={COLORS.gold} />
      <Bag x={84} y={44} color={COLORS.sky} />
    </G>
  ),
  塑料: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Bag x={24} y={40} color="#fff" clear />
      <Path d="M90 40 h20 v10 q10 6 10 18 v32 h-40 v-32 q0 -12 10 -18 Z" fill={COLORS.sky} opacity={0.45} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={88} y={32} width={24} height={8} rx={2} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  刀: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <G transform="translate(80 60) rotate(-30)">
        <Path d="M-50 -10 h60 q14 0 20 10 h-80 Z" fill="#DDE3E8" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Rect x={-80} y={-8} width={32} height={14} rx={4} fill="#8B5A2B" stroke={INK} strokeWidth={2} />
      </G>
    </G>
  ),
  浪费: () => (
    <G>
      <Card color={COLORS.badSoft} />
      <Path d="M70 50 h50 l-6 54 h-38 Z" fill={COLORS.muted} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={66} y={42} width={58} height={10} rx={3} fill={COLORS.lockedEdge} stroke={INK} strokeWidth={1.6} />
      <Bowl x={14} y={30} rice />
      <Path d="M54 50 q14 -2 20 4" stroke={COLORS.bad} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Circle cx={128} cy={26} r={12} fill="#fff" stroke={COLORS.bad} strokeWidth={3} />
      <Path d="M120 18 l16 16" stroke={COLORS.bad} strokeWidth={3} />
    </G>
  ),
  节约: () => (
    <G>
      <Card color={COLORS.jadeSoft} />
      <Path d="M30 30 h40 v14 h-20 v10" stroke={COLORS.muted} strokeWidth={8} fill="none" strokeLinejoin="round" />
      <Path d="M50 62 q-4 8 0 10 q4 -2 0 -10 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.2} />
      <Path d="M90 70 q0 -26 26 -26 q26 0 26 26 q0 24 -26 24 h-14 l-6 8 v-12 q-6 -6 -6 -20 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Rect x={108} y={48} width={16} height={4} rx={2} fill={INK} />
      <Circle cx={116} cy={30} r={8} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  客气: () => (
    <G>
      <Card color={COLORS.goldSoft} />
      <Place x={0} y={24} size={84}>
        <RinaArt />
      </Place>
      <Place x={76} y={24} size={84}>
        <LiArt />
      </Place>
      <Bowl x={56} y={70} rice />
      <Sparkle x={80} y={22} r={7} />
    </G>
  ),
  桶: () => (
    <G>
      <Card color={COLORS.skySoft} />
      <Path d="M44 40 h72 l-8 62 h-56 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Ellipse cx={80} cy={40} rx={36} ry={8} fill="#BFE3FB" stroke={INK} strokeWidth={2} />
      <Path d="M46 42 q34 -50 68 0" fill="none" stroke={INK} strokeWidth={2.4} />
      <Path d="M48 64 h64 M50 84 h60" stroke={COLORS.skyEdge} strokeWidth={2} />
    </G>
  ),
};
