import type { ReactNode } from 'react';
import { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK3_U6_WORDS } from '../../content/vocab/hsk3-u6';
import { COLORS, FONT } from '../../theme';
import { FamilyArt, FamilyMember, RinaArt } from '../characters';
import { House, INK, Place, Sparkle } from '../sceneKit';

const SKIN = '#E2AA80';
const WOOD = '#B07A45';

/** Backdrop fills the 160×120 picture frame with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.goldSoft} />;
}

/** Label writes short Latin text or digits. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 14} fontWeight="900" fontFamily={FONT.ui} fill={props.color ?? INK} textAnchor="middle">
      {props.text}
    </SvgText>
  );
}

/** Tower draws a block of flats with rows of windows; lit marks one window. */
function Tower(props: { x: number; y: number; w: number; h: number; floors: number; color?: string; lit?: number }) {
  const rowH = props.h / props.floors;
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={props.h} fill={props.color ?? '#F4E3C8'} stroke={INK} strokeWidth={1.8} />
      {Array.from({ length: props.floors }, (_, r) =>
        [0, 1, 2].map((c) => (
          <Rect
            key={`${r}-${c}`}
            x={props.x + 5 + c * ((props.w - 10) / 3)}
            y={props.y + 3 + r * rowH}
            width={(props.w - 10) / 3 - 4}
            height={rowH - 6}
            rx={1.5}
            fill={props.lit === r ? COLORS.gold : COLORS.skySoft}
            stroke={INK}
            strokeWidth={0.8}
          />
        )),
      )}
    </G>
  );
}

/** Box draws a cardboard moving box. */
function Box(props: { x: number; y: number; w?: number; h?: number }) {
  const w = props.w ?? 30;
  const h = props.h ?? 24;
  return (
    <G>
      <Rect x={props.x} y={props.y} width={w} height={h} fill="#D9A86C" stroke={INK} strokeWidth={1.6} />
      <Path d={`M${props.x} ${props.y + 6} h${w} M${props.x + w / 2 - 4} ${props.y} v${h}`} stroke="#B98A4E" strokeWidth={2} />
    </G>
  );
}

/** Sofa draws a two-seat sofa. */
function Sofa(props: { x: number; y: number; scale?: number; color?: string }) {
  const color = props.color ?? COLORS.red;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={6} y={0} width={88} height={30} rx={8} fill={color} stroke={INK} strokeWidth={1.8} />
      <Rect x={0} y={20} width={100} height={22} rx={8} fill={color} stroke={INK} strokeWidth={1.8} />
      <Line x1={50} y1={22} x2={50} y2={40} stroke={INK} strokeWidth={1.2} />
      <Path d="M8 42 v8 M92 42 v8" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </G>
  );
}

/** Fridge draws a tall two-door fridge. */
function Fridge(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Rect x={0} y={0} width={44} height={84} rx={6} fill="#EEF4F8" stroke={INK} strokeWidth={2} />
      <Line x1={0} y1={30} x2={44} y2={30} stroke={INK} strokeWidth={1.6} />
      <Path d="M36 10 v12 M36 40 v20" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

/** AirCon draws a wall air conditioner blowing cool air. */
function AirCon(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={80} height={26} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M8 20 h64" stroke={COLORS.lineEdge} strokeWidth={2} />
      <Circle cx={70} cy={8} r={2.4} fill={COLORS.jade} />
      {[14, 34, 54].map((x) => (
        <Path key={x} d={`M${x} 32 q-4 8 0 16 q4 8 0 16`} stroke={COLORS.sky} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      ))}
    </G>
  );
}

/** Lamp draws a hanging ceiling lamp, glowing when on. */
function Lamp(props: { x: number; on: boolean }) {
  return (
    <G>
      <Line x1={props.x} y1={0} x2={props.x} y2={28} stroke={INK} strokeWidth={2} />
      {props.on && <Path d={`M${props.x - 22} 46 L${props.x - 44} 110 H${props.x + 44} L${props.x + 22} 46 Z`} fill={COLORS.gold} opacity={0.35} />}
      <Path d={`M${props.x - 22} 46 Q${props.x} 18 ${props.x + 22} 46 Z`} fill={props.on ? COLORS.gold : COLORS.locked} stroke={INK} strokeWidth={1.8} />
      <Circle cx={props.x} cy={48} r={6} fill={props.on ? '#FFF6C9' : '#fff'} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Switch draws a light switch, its toggle up for on and down for off. */
function Switch(props: { x: number; y: number; on: boolean }) {
  return (
    <G>
      <Rect x={props.x} y={props.y} width={24} height={34} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={props.x + 7} y={props.on ? props.y + 5 : props.y + 17} width={10} height={12} rx={2} fill={props.on ? COLORS.jade : COLORS.red} stroke={INK} strokeWidth={1.2} />
    </G>
  );
}

/** Bolt draws a lightning bolt for electricity. */
function Bolt(props: { x: number; y: number; scale?: number }) {
  return (
    <Path
      d="M8 -24 L-8 2 H2 L-4 24 L12 -4 H2 Z"
      transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}
      fill={COLORS.gold}
      stroke={INK}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  );
}

/** Neighbour draws the auntie next door: short grey-streaked hair and a purple top. */
function Auntie() {
  return (
    <G>
      <Path d="M16 100 Q18 74 50 72 Q82 74 84 100 Z" fill="#8E5DB8" />
      <Path d="M26 50 Q24 22 50 22 Q76 22 74 50 Q74 64 68 66 L32 66 Q26 64 26 50 Z" fill="#4A4552" />
      <Circle cx={50} cy={52} r={19} fill={SKIN} />
      <Path d="M32 44 Q36 30 50 30 Q64 30 68 44 Q58 36 46 38 Q38 40 32 44 Z" fill="#4A4552" />
      <Path d="M58 30 q6 2 8 8" stroke="#B9B4C2" strokeWidth={3} fill="none" strokeLinecap="round" />
      <Circle cx={43} cy={52} r={2.4} fill={INK} />
      <Circle cx={57} cy={52} r={2.4} fill={INK} />
      <Path d="M43 60 Q50 66 57 60" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Circle cx={36} cy={58} r={3.4} fill="#F08A7E" opacity={0.5} />
      <Circle cx={64} cy={58} r={3.4} fill="#F08A7E" opacity={0.5} />
    </G>
  );
}

/** Tree draws a round tree. */
function Tree(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 14;
  return (
    <G>
      <Rect x={props.x - 2.5} y={props.y} width={5} height={r} fill={WOOD} />
      <Circle cx={props.x} cy={props.y - r * 0.4} r={r} fill={COLORS.jade} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** HSK3_U6_SCENES draws every word taught in HSK 3 unit 6 (moving house). */
export const HSK3_U6_SCENES: Record<keyof typeof HSK3_U6_WORDS, () => ReactNode> = {
  搬家: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={0} y={96} width={160} height={24} fill={COLORS.lineEdge} />
      <Rect x={8} y={44} width={92} height={52} rx={6} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M100 58 h26 l18 20 v18 h-44 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M106 62 h18 l12 14 h-30 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      <Box x={16} y={26} />
      <Box x={50} y={30} w={26} h={20} />
      <Circle cx={36} cy={98} r={10} fill={INK} />
      <Circle cx={124} cy={98} r={10} fill={INK} />
      <Circle cx={36} cy={98} r={4} fill="#fff" />
      <Circle cx={124} cy={98} r={4} fill="#fff" />
      <House x={20} y={52} scale={0.5} heart />
    </G>
  ),
  搬: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={0} y={100} width={160} height={20} fill="#E8C9A0" />
      <Place x={30} y={10} size={90}>
        <FamilyArt member={FamilyMember.Dad} />
      </Place>
      <Box x={44} y={70} w={62} h={40} />
      <Path d="M44 84 q-8 -4 -6 -16 M106 84 q8 -4 6 -16" stroke={SKIN} strokeWidth={7} strokeLinecap="round" fill="none" />
      <Path d="M122 40 q4 6 0 9 q-4 -3 0 -9 Z" fill={COLORS.sky} />
    </G>
  ),
  房子: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <House x={44} y={14} scale={1.6} heart />
      <Tree x={24} y={86} />
      <Tree x={138} y={84} r={12} />
      <Rect x={0} y={100} width={160} height={20} fill="#7CCB7A" />
    </G>
  ),
  小区: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Tower x={10} y={28} w={36} h={72} floors={6} />
      <Tower x={62} y={14} w={36} h={86} floors={7} color="#E6EEF7" />
      <Tower x={114} y={34} w={36} h={66} floors={5} color="#F9DCD3" />
      <Rect x={0} y={100} width={160} height={20} fill="#7CCB7A" />
      <Tree x={54} y={102} r={8} />
      <Tree x={106} y={102} r={8} />
      <Path d="M0 112 H160" stroke={COLORS.lineEdge} strokeWidth={4} />
    </G>
  ),
  附近: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Circle cx={80} cy={62} r={46} fill="#fff" stroke={COLORS.jade} strokeWidth={2.4} strokeDasharray="6 6" />
      <House x={62} y={36} scale={0.9} heart />
      <Rect x={10} y={22} width={34} height={26} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M18 34 h18 M22 40 h10" stroke="#fff" strokeWidth={2.4} />
      <Rect x={118} y={78} width={30} height={24} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <Path d="M124 90 h18" stroke="#fff" strokeWidth={2.4} />
      <Path d="M44 40 L64 52 M116 86 L98 76" stroke={COLORS.jade} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  方便: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <House x={58} y={30} scale={0.9} heart />
      {[
        [26, 26, COLORS.red],
        [134, 26, COLORS.sky],
        [26, 96, COLORS.jade],
        [134, 96, COLORS.flame],
      ].map(([x, y, c], i) => (
        <G key={i}>
          <Path d={`M80 64 L${x} ${y}`} stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
          <Circle cx={x as number} cy={y as number} r={13} fill={c as string} stroke={INK} strokeWidth={1.4} />
        </G>
      ))}
      <Path d="M20 26 h12 M26 20 v12" stroke="#fff" strokeWidth={3} />
      <Path d="M128 26 h12" stroke="#fff" strokeWidth={3} />
      <Path d="M21 96 l4 4 l7 -8" stroke="#fff" strokeWidth={3} fill="none" />
      <Sparkle x={134} y={96} r={7} color="#fff" />
    </G>
  ),
  层: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Tower x={48} y={8} w={64} h={104} floors={8} lit={2} />
      <Path d="M118 30 h20" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Path d="M124 24 l-6 6 l6 6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Label x={146} y={36} text="12" size={14} color={COLORS.red} />
    </G>
  ),
  电梯: () => (
    <G>
      <Backdrop color="#E9ECF1" />
      <Rect x={36} y={12} width={88} height={100} rx={4} fill="#C9D2DE" stroke={INK} strokeWidth={2} />
      <Rect x={42} y={26} width={36} height={86} fill="#DDE4ED" stroke={INK} strokeWidth={1.6} />
      <Rect x={82} y={26} width={36} height={86} fill="#DDE4ED" stroke={INK} strokeWidth={1.6} />
      <Rect x={66} y={14} width={28} height={10} rx={2} fill={INK} />
      <Label x={80} y={23} text="12" size={9} color={COLORS.gold} />
      <Circle cx={138} cy={56} r={7} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M134 58 l4 -5 l4 5" stroke={INK} strokeWidth={1.6} fill="none" />
      <Circle cx={138} cy={74} r={7} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M134 72 l4 5 l4 -5" stroke={INK} strokeWidth={1.6} fill="none" />
    </G>
  ),
  楼梯: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M10 112 h28 v-16 h24 v-16 h24 v-16 h24 v-16 h24 v-16 h16 V112 Z" fill="#E8D7B9" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M30 84 L130 20" stroke={WOOD} strokeWidth={4} strokeLinecap="round" />
      {[44, 68, 92, 116].map((x, i) => (
        <Line key={x} x1={x} y1={75 - i * 15} x2={x} y2={92 - i * 16} stroke={WOOD} strokeWidth={2.4} />
      ))}
      <Place x={70} y={30} size={44}>
        <FamilyArt member={FamilyMember.Brother} />
      </Place>
    </G>
  ),
  室: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={14} y={14} width={132} height={92} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Path d="M58 14 V70 M102 14 V70 M14 70 H146" stroke={INK} strokeWidth={2.4} />
      {[36, 80, 124].map((x) => (
        <G key={x}>
          <Rect x={x - 14} y={30} width={28} height={20} rx={4} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.2} />
          <Rect x={x - 14} y={30} width={10} height={20} rx={3} fill="#fff" stroke={INK} strokeWidth={1} />
        </G>
      ))}
      <Label x={36} y={66} text="1" size={11} color={COLORS.red} />
      <Label x={80} y={66} text="2" size={11} color={COLORS.red} />
      <Label x={124} y={66} text="3" size={11} color={COLORS.red} />
      <Sofa x={50} y={80} scale={0.5} />
    </G>
  ),
  卫生间: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={0} y={96} width={160} height={24} fill="#DDE4ED" />
      <Path d="M30 52 h36 v8 q0 22 -18 22 q-18 0 -18 -22 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={28} y={26} width={40} height={26} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={40} y={82} width={16} height={14} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={96} y={20} width={40} height={30} rx={6} fill={COLORS.skySoft} stroke={INK} strokeWidth={2} />
      <Path d="M92 66 h48 v8 q0 10 -24 10 q-24 0 -24 -10 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M116 84 v12" stroke={INK} strokeWidth={5} />
      <Path d="M116 58 v8 M110 58 h12" stroke={INK} strokeWidth={2.4} />
    </G>
  ),
  屋子: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={10} y={10} width={140} height={100} rx={4} fill="#FFF8EC" stroke={INK} strokeWidth={2} />
      <Rect x={10} y={84} width={140} height={26} fill="#E8C9A0" />
      <Rect x={96} y={22} width={38} height={30} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      <Path d="M115 22 v30 M96 37 h38" stroke={INK} strokeWidth={1.2} />
      <Rect x={20} y={58} width={50} height={30} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Rect x={20} y={52} width={14} height={14} rx={3} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Rect x={92} y={68} width={40} height={6} fill={WOOD} stroke={INK} strokeWidth={1.2} />
      <Path d="M96 74 v14 M128 74 v14" stroke={INK} strokeWidth={2.4} />
      <Sparkle x={58} y={30} r={6} />
    </G>
  ),
  沙发: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={0} y={100} width={160} height={20} fill="#E8C9A0" />
      <Sofa x={20} y={46} scale={1.2} />
      <Rect x={34} y={42} width={22} height={18} rx={5} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  冰箱: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Rect x={0} y={104} width={160} height={16} fill="#DDE4ED" />
      <Fridge x={58} y={14} scale={1.06} />
      <Path d="M30 40 l8 -8 M30 32 l8 8 M34 28 v16 M26 36 h16" stroke={COLORS.sky} strokeWidth={2} strokeLinecap="round" />
      <Path d="M122 70 l8 -8 M122 62 l8 8 M126 58 v16 M118 66 h16" stroke={COLORS.sky} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  空调: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <AirCon x={40} y={12} />
      <Place x={50} y={60} size={56}>
        <RinaArt />
      </Place>
      <Path d="M126 70 l6 -6 M126 64 l6 6" stroke={COLORS.sky} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  灯: () => (
    <G>
      <Backdrop color="#2F3550" />
      <Lamp x={80} on />
      <Sparkle x={36} y={30} r={5} color="#fff" />
      <Sparkle x={126} y={24} r={4} color="#fff" />
    </G>
  ),
  电: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={50} y={30} width={60} height={60} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={68} cy={60} r={6} fill={INK} />
      <Circle cx={92} cy={60} r={6} fill={INK} />
      <Path d="M10 100 q30 -30 40 -20" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Bolt x={128} y={52} scale={1.4} />
      <Bolt x={30} y={36} scale={0.8} />
    </G>
  ),
  关: () => (
    <G>
      <Backdrop color="#3A3F5C" />
      <Lamp x={56} on={false} />
      <Switch x={118} y={46} on={false} />
      <Path d="M130 30 v-14" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M124 96 l6 -12 l6 12" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Path d="M130 84 v-10" stroke="#fff" strokeWidth={2.4} />
    </G>
  ),
  邻居: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <House x={4} y={30} scale={0.9} />
      <House x={92} y={30} scale={0.9} heart />
      <Rect x={0} y={96} width={160} height={24} fill="#7CCB7A" />
      <Place x={26} y={56} size={44}>
        <Auntie />
      </Place>
      <Place x={92} y={56} size={44}>
        <RinaArt />
      </Place>
      <Path d="M72 70 q8 -8 16 0" stroke={COLORS.red} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  阿姨: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Place x={26} y={12} size={104}>
        <Auntie />
      </Place>
      <Sparkle x={130} y={30} r={7} />
    </G>
  ),
  做客: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={96} y={14} width={50} height={90} fill="#9C6B3F" stroke={INK} strokeWidth={2} />
      <Rect x={102} y={20} width={38} height={84} fill="#fff" opacity={0.25} />
      <Circle cx={104} cy={62} r={3} fill={COLORS.gold} />
      <Place x={92} y={30} size={66}>
        <Auntie />
      </Place>
      <Place x={4} y={34} size={60}>
        <FamilyArt member={FamilyMember.Mum} />
      </Place>
      <Place x={46} y={50} size={50}>
        <RinaArt />
      </Place>
      <Rect x={58} y={84} width={24} height={18} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M70 84 v18" stroke={COLORS.gold} strokeWidth={3} />
    </G>
  ),
  安静: () => (
    <G>
      <Backdrop color="#E6EEF7" />
      <Tower x={22} y={30} w={40} h={70} floors={5} />
      <Tree x={90} y={88} r={16} />
      <Tree x={130} y={92} r={12} />
      <Rect x={0} y={100} width={160} height={20} fill="#7CCB7A" />
      <Circle cx={126} cy={30} r={16} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M118 30 h16" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M80 26 q4 -4 8 0 M94 18 q4 -4 8 0" stroke={COLORS.muted} strokeWidth={1.6} fill="none" />
    </G>
  ),
  环境: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Circle cx={134} cy={24} r={12} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Tower x={56} y={30} w={44} h={70} floors={5} />
      <Tree x={24} y={84} r={16} />
      <Tree x={124} y={86} r={14} />
      <Rect x={0} y={100} width={160} height={20} fill="#7CCB7A" />
      <Path d="M8 112 q40 -10 80 0 t72 0" stroke={COLORS.sky} strokeWidth={5} fill="none" />
      {[20, 46, 110, 146].map((x, i) => (
        <Circle key={x} cx={x} cy={104 + (i % 2) * 2} r={2.4} fill={i % 2 ? COLORS.red : COLORS.gold} />
      ))}
    </G>
  ),
  子: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={10} y={56} width={52} height={8} fill={WOOD} stroke={INK} strokeWidth={1.4} />
      <Path d="M16 64 v28 M56 64 v28" stroke={INK} strokeWidth={3.4} />
      <Path d="M72 40 v52 M72 62 h26 v30 M72 62 v-22" stroke={INK} strokeWidth={3.4} fill="none" />
      <Rect x={70} y={58} width={30} height={6} fill={WOOD} stroke={INK} strokeWidth={1.2} />
      <Path d="M112 70 h30 l-4 22 h-22 Z" fill="#fff" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M142 74 q10 2 6 10 q-2 4 -8 4" stroke={INK} strokeWidth={1.8} fill="none" />
      <Rect x={44} y={10} width={72} height={30} rx={8} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <SvgText x={80} y={32} fontSize={20} fontWeight="900" fontFamily={FONT.hanzi} fill={COLORS.red} textAnchor="middle">
        …子
      </SvgText>
      <Rect x={0} y={100} width={160} height={20} fill="#E8C9A0" />
    </G>
  ),
};
