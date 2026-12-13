import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK1_U11_WORDS } from '../../content/vocab/hsk1-u11';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Bowl, Bubble, Cup, Hand, INK, Place, Pointer, Sparkle } from '../sceneKit';

/** Chair draws a simple wooden chair seen from the side, seat at y+30. */
function Chair(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M4 0 v56 M30 30 v26 M4 30 h28" stroke="#8B5A2B" strokeWidth={5} strokeLinecap="round" />
      <Rect x={0} y={26} width={36} height={8} rx={3} fill="#C98A4B" stroke={INK} strokeWidth={1.8} />
      <Rect x={0} y={-2} width={8} height={30} rx={3} fill="#C98A4B" stroke={INK} strokeWidth={1.8} />
    </G>
  );
}

/** Door draws an open front door in its frame, with the room light spilling out. */
function Door(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={54} height={96} fill="#FFE9B8" stroke={INK} strokeWidth={2} />
      <Path d="M0 0 L-18 10 V104 L0 96 Z" fill="#D9A066" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={-12} cy={56} r={3} fill={INK} />
    </G>
  );
}

/** Bun draws one pleated steamed bun. */
function Bun(props: { x: number; y: number; s?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.s ?? 1})`}>
      <Path d="M-22 10 q0 -26 22 -26 q22 0 22 26 Z" fill="#FFFDF7" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M0 -16 q-2 8 -8 12 M0 -16 q2 8 8 12 M0 -16 v10" stroke={COLORS.lineEdge} strokeWidth={1.8} fill="none" />
      <Circle cx={0} cy={-16} r={2.4} fill={COLORS.lineEdge} />
    </G>
  );
}

/** Egg draws a whole egg. */
function Egg(props: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.s ?? 1})`}>
      <Path
        d="M0 -20 q16 2 16 24 q0 14 -16 14 q-16 0 -16 -14 q0 -22 16 -24 Z"
        fill={props.fill ?? '#FFF8EC'}
        stroke={INK}
        strokeWidth={2}
      />
      <Path d="M-8 -6 q2 -6 6 -8" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Plate draws a round plate seen from above at an angle. */
function Plate(props: { x: number; y: number; rx?: number }) {
  const rx = props.rx ?? 34;
  return (
    <G>
      <Ellipse cx={props.x} cy={props.y} rx={rx} ry={rx * 0.42} fill="#fff" stroke={INK} strokeWidth={2} />
      <Ellipse cx={props.x} cy={props.y} rx={rx * 0.72} ry={rx * 0.28} fill="#F4E9D8" />
    </G>
  );
}

/** Table draws a table top edge across the bottom of a scene. */
function Table() {
  return <Path d="M0 98 h160 v8 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#C98A4B" />;
}

/** HSK1_U11_SCENES draws every word taught in HSK 1 unit 11. */
export const HSK1_U11_SCENES: Record<keyof typeof HSK1_U11_WORDS, () => ReactNode> = {
  饿: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <Place x={4} y={20} size={88}>
        <LiArt />
      </Place>
      <Bowl x={88} y={60} />
      <Path
        d="M58 96 q4 -4 8 0 q4 4 8 0 M56 104 q4 -4 8 0 q4 4 8 0"
        stroke={COLORS.flame}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
      <Bubble x={100} y={14} w={44} label="?" color={COLORS.flame} />
    </G>
  ),
  渴: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill="#FFE3C2" />
      <Circle cx={136} cy={24} r={14} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Place x={4} y={22} size={90}>
        <RinaArt />
      </Place>
      <Path d="M30 40 q-6 10 0 14 q6 -4 0 -14 Z" fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
      <G transform="translate(98 50)">
        <Path d="M0 0 h36 l-4 50 h-28 Z" fill="#E6F4FF" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Path d="M4.6 44 h26.8 l-0.5 6 h-25.8 Z" fill={COLORS.sky} opacity={0.7} />
      </G>
    </G>
  ),
  饭: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Plate x={112} y={84} rx={30} />
      <Path
        d="M98 82 q8 -10 16 -2 q-8 8 -16 2 Z M114 78 q10 -6 14 4 q-8 4 -14 -4 Z"
        fill={COLORS.jade}
        stroke={INK}
        strokeWidth={1.2}
      />
      <Bowl x={24} y={46} rice chopsticks />
      <Path
        d="M44 30 q-6 -8 0 -16 M58 30 q-6 -8 0 -16"
        stroke={COLORS.muted}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  吃饭: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={-4} y={22} size={82}>
        <RinaArt />
      </Place>
      <Place x={82} y={22} size={82}>
        <LiArt />
      </Place>
      <Table />
      <G transform="translate(24 76) scale(0.55)">
        <Bowl x={0} y={0} rice chopsticks />
      </G>
      <G transform="translate(102 76) scale(0.55)">
        <Bowl x={0} y={0} rice chopsticks />
      </G>
      <Plate x={80} y={94} rx={18} />
    </G>
  ),
  吧: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Place x={4} y={24} size={88}>
        <RinaArt />
      </Place>
      <Bubble x={74} y={14} w={76} label="Let's go!" color={COLORS.jade} />
      <Pointer x={92} y={74} />
      <Sparkle x={142} y={64} />
    </G>
  ),
  面包: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <Path d="M28 82 q-6 -36 34 -40 h36 q40 4 34 40 Z" fill="#E0A256" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <Path d="M58 52 l-8 18 M80 48 l-8 20 M102 50 l-8 20" stroke="#B8752F" strokeWidth={3} strokeLinecap="round" />
      <Path d="M22 84 h116" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Sparkle x={130} y={30} />
    </G>
  ),

  一起: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Place x={8} y={24} size={84}>
        <RinaArt />
      </Place>
      <Place x={68} y={24} size={84}>
        <LiArt />
      </Place>
      <Path
        d="M80 24 c-7 -9 -19 -2 -12 7 l12 11 l12 -11 c7 -9 -5 -16 -12 -7 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Path d="M30 112 h100" stroke={COLORS.jade} strokeWidth={4} strokeLinecap="round" />
      <Path
        d="M122 104 l10 8 l-10 8"
        stroke={COLORS.jade}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),
  请问: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Rect x={104} y={18} width={46} height={102} fill="#D9A066" stroke={INK} strokeWidth={2} />
      <Circle cx={112} cy={70} r={3} fill={INK} />
      <Place x={14} y={30} size={90}>
        <WangArt />
      </Place>
      <Bubble x={18} y={6} w={40} label="?" color={COLORS.sky} />
      <Hand x={100} y={56} rotate={-80} color="#E8B48E" />
    </G>
  ),
  请: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Place x={0} y={22} size={88}>
        <RinaArt />
      </Place>
      <Path d="M76 84 q20 -6 36 2" stroke="#E9B48C" strokeWidth={8} fill="none" strokeLinecap="round" />
      <Ellipse cx={120} cy={88} rx={26} ry={6} fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Cup x={104} y={44} drink="tea" scale={0.8} />
      <Sparkle x={146} y={34} />
    </G>
  ),
  请进: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Door x={98} y={16} />
      <Place x={4} y={26} size={92}>
        <RinaArt />
      </Place>
      <Path d="M80 70 h22" stroke={COLORS.jade} strokeWidth={4} strokeLinecap="round" />
      <Path d="M96 63 l8 7 l-8 7" stroke={COLORS.jade} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  请坐: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Place x={0} y={26} size={92}>
        <RinaArt />
      </Place>
      <Chair x={104} y={52} />
      <Hand x={88} y={66} rotate={70} color="#E9B48C" />
      <Sparkle x={140} y={34} />
    </G>
  ),
  坐下: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Chair x={46} y={52} />
      <Place x={30} y={30} size={66}>
        <LiArt />
      </Place>
      <Path d="M120 22 v42" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" />
      <Path
        d="M110 54 l10 12 l10 -12"
        stroke={COLORS.red}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  ),

  好吃: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Place x={4} y={22} size={88}>
        <LiArt />
      </Place>
      <Bowl x={78} y={64} rice chopsticks />
      <Path d="M108 28 c-6 -8 -16 -2 -10 6 l10 9 l10 -9 c6 -8 -4 -14 -10 -6 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Path d="M136 40 c-4 -5 -11 -1 -7 4 l7 6 l7 -6 c4 -5 -3 -9 -7 -4 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
      <Sparkle x={86} y={40} r={5} />
    </G>
  ),
  面条儿: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <G transform="translate(48 50)">
        <Path d="M4 20 q28 -12 56 0 Z" fill="#F7D98B" stroke={INK} strokeWidth={1.8} />
        <Path d="M0 20 h64 q-4 30 -32 30 q-28 0 -32 -30 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} />
        <Path d="M6 30 h52" stroke="#fff" strokeWidth={3} opacity={0.6} />
      </G>
      <Path
        d="M72 64 q-4 -14 2 -26 q6 -12 2 -22 M80 64 q-4 -14 2 -26 q6 -12 2 -22 M88 64 q-4 -14 2 -26 q6 -12 2 -22"
        stroke="#E9B949"
        strokeWidth={3.4}
        fill="none"
        strokeLinecap="round"
      />
      <Path d="M64 12 L96 20 M64 20 L98 26" stroke="#8B5A2B" strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  鸡蛋: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Egg x={58} y={64} s={1.5} />
      <Egg x={104} y={74} s={1.1} fill="#F2D2AE" />
      <Sparkle x={124} y={36} />
    </G>
  ),
  肉: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Plate x={80} y={82} rx={50} />
      <Path
        d="M44 80 q-4 -26 26 -30 q30 -4 44 10 q12 14 -4 24 q-30 12 -66 -4 Z"
        fill="#C0543A"
        stroke={INK}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <Path d="M58 70 q20 -14 46 -6" stroke="#F3D3C4" strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path
        d="M70 30 q-6 -8 0 -16 M90 30 q-6 -8 0 -16"
        stroke={COLORS.muted}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),
  包子: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Ellipse cx={80} cy={88} rx={58} ry={14} fill="#D9B27A" stroke={INK} strokeWidth={2} />
      <Bun x={56} y={78} s={1.1} />
      <Bun x={104} y={78} s={1.1} />
      <Bun x={80} y={62} s={1.2} />
      <Path
        d="M60 26 q-6 -8 0 -16 M80 22 q-6 -8 0 -16 M100 26 q-6 -8 0 -16"
        stroke={COLORS.muted}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
    </G>
  ),

  帮: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Place x={-6} y={24} size={88}>
        <RinaArt />
      </Place>
      <Place x={76} y={24} size={88}>
        <LiArt />
      </Place>
      <Rect x={58} y={70} width={44} height={16} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Hand x={62} y={70} rotate={-90} color="#E9B48C" />
      <Hand x={98} y={70} rotate={90} color="#F3CFAE" />
    </G>
  ),
  帮忙: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={-4} y={26} size={84}>
        <LiArt />
      </Place>
      <Place x={80} y={26} size={84}>
        <RinaArt />
      </Place>
      <Path d="M52 74 h56 l-6 30 h-44 Z" fill={COLORS.sky} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Path d="M46 76 h10 M104 76 h10" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Path
        d="M70 66 q-6 -8 0 -14 M90 66 q-6 -8 0 -14"
        stroke={COLORS.muted}
        strokeWidth={2.4}
        fill="none"
        strokeLinecap="round"
      />
      <Sparkle x={80} y={22} />
    </G>
  ),
  一下儿: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Rect x={74} y={8} width={12} height={10} rx={2} fill={COLORS.ink} />
      <Circle cx={80} cy={62} r={38} fill="#fff" stroke={INK} strokeWidth={3} />
      <Path d="M80 62 V30 A32 32 0 0 1 96 34.3 Z" fill={COLORS.jade} opacity={0.85} />
      <Path d="M80 62 V30" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={80} cy={62} r={4} fill={INK} />
      <SvgText x={80} y={88} fontSize={14} fontWeight="900" fill={COLORS.muted} textAnchor="middle" fontFamily={FONT.ui}>
        1′
      </SvgText>
    </G>
  ),
  杯子: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <G transform="translate(30 40)">
        <Path d="M36 12 a10 10 0 0 1 0 20" stroke={INK} strokeWidth={3.4} fill="none" />
        <Path d="M0 4 h40 v26 a12 12 0 0 1 -12 12 h-16 a12 12 0 0 1 -12 -12 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} />
        <Path d="M6 14 h28" stroke="#fff" strokeWidth={3} opacity={0.6} />
      </G>
      <G transform="translate(94 32)">
        <Path d="M0 0 h36 l-4 50 h-28 Z" fill="#E6F4FF" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Path d="M8 10 v16" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      </G>
      <Path d="M14 96 h132" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  牛奶: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Path d="M36 40 l12 -16 h28 l12 16 v62 h-52 Z" fill="#fff" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Path d="M36 40 h52" stroke={INK} strokeWidth={2} />
      <Path d="M36 60 h52 v24 h-52 Z" fill={COLORS.sky} />
      <Ellipse cx={52} cy={70} rx={6} ry={4} fill={INK} />
      <Ellipse cx={72} cy={76} rx={5} ry={3} fill={INK} />
      <G transform="translate(100 52)">
        <Path d="M0 0 h32 l-4 48 h-24 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Path d="M1.6 10 h28.8" stroke={COLORS.lineEdge} strokeWidth={1.6} />
      </G>
    </G>
  ),
};
