import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK4_U26_WORDS } from '../../content/vocab/hsk4-u26';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Apple, Bowl, Cup, House, INK, MapPin, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Label writes short Latin text, such as a number, in the picture. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 14}
      fontWeight="900"
      textAnchor="middle"
      fill={props.color ?? INK}
      fontFamily={FONT.ui}
    >
      {props.text}
    </SvgText>
  );
}

/** Person draws a small round-headed figure in one colour. */
function Person(props: { x: number; y: number; color: string; scale?: number }) {
  const s = props.scale ?? 1;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Path d="M-11 22 q0 -16 11 -16 q11 0 11 16 Z" fill={props.color} stroke={INK} strokeWidth={1.6} />
      <Circle cx={0} cy={0} r={8} fill="#F1C9A5" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Tower draws a city block of height h with rows of windows. */
function Tower(props: { x: number; y: number; w: number; h: number; color: string }) {
  const rows = Math.floor((props.h - 8) / 12);
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={props.h} fill={props.color} stroke={INK} strokeWidth={1.8} />
      {Array.from({ length: rows }, (_, r) => (
        <G key={r}>
          <Rect x={props.x + 4} y={props.y + 6 + r * 12} width={5} height={6} fill="#fff" opacity={0.85} />
          <Rect x={props.x + props.w - 9} y={props.y + 6 + r * 12} width={5} height={6} fill="#fff" opacity={0.85} />
        </G>
      ))}
    </G>
  );
}

/** Tree draws a round tree. */
function Tree(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 12;
  return (
    <G>
      <Rect x={props.x - 2.5} y={props.y} width={5} height={r} fill="#8B5A2B" />
      <Circle cx={props.x} cy={props.y - r * 0.3} r={r} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Arrow draws a thick right-pointing arrow from x1 to x2 at height y. */
function Arrow(props: { x1: number; x2: number; y: number; color?: string }) {
  const c = props.color ?? COLORS.red;
  return (
    <G>
      <Line x1={props.x1} y1={props.y} x2={props.x2 - 8} y2={props.y} stroke={c} strokeWidth={5} strokeLinecap="round" />
      <Path d={`M${props.x2 - 10} ${props.y - 9} L${props.x2} ${props.y} L${props.x2 - 10} ${props.y + 9} Z`} fill={c} />
    </G>
  );
}

/** Newspaper draws a folded page with a picture box and text lines. */
function Newspaper(props: { x: number; y: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0})`}>
      <Rect x={0} y={0} width={40} height={30} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={4} y={4} width={14} height={10} fill={COLORS.skySoft} stroke={INK} strokeWidth={1} />
      <Line x1={22} y1={7} x2={36} y2={7} stroke={COLORS.lineEdge} strokeWidth={2.4} />
      <Line x1={22} y1={12} x2={36} y2={12} stroke={COLORS.lineEdge} strokeWidth={2.4} />
      <Line x1={4} y1={20} x2={36} y2={20} stroke={COLORS.lineEdge} strokeWidth={2.4} />
      <Line x1={4} y1={25} x2={28} y2={25} stroke={COLORS.lineEdge} strokeWidth={2.4} />
    </G>
  );
}

/** HSK4_U26_SCENES draws every word of HSK 4 unit 26 (society and news). */
export const HSK4_U26_SCENES: Record<keyof typeof HSK4_U26_WORDS, () => ReactNode> = {
  社会: () => (
    <G>
      <Backdrop />
      <Tower x={14} y={30} w={24} h={60} color={COLORS.sky} />
      <Tower x={122} y={22} w={26} h={68} color={COLORS.flame} />
      <Person x={46} y={74} color={COLORS.red} />
      <Person x={68} y={68} color={COLORS.jade} />
      <Person x={90} y={74} color={COLORS.gold} />
      <Person x={112} y={70} color={COLORS.sky} />
      <Person x={58} y={88} color={COLORS.flame} scale={0.9} />
      <Person x={100} y={88} color="#8E6BD8" scale={0.9} />
      <Line x1={10} y1={110} x2={150} y2={110} stroke={INK} strokeWidth={2} />
    </G>
  ),
  记者: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={20} y={22} size={86}>
        <LiArt />
      </Place>
      <G transform="translate(104 60) rotate(-30)">
        <Rect x={-3} y={0} width={6} height={30} rx={2} fill={INK} />
        <Ellipse cx={0} cy={-4} rx={8} ry={10} fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
      </G>
      <G transform="translate(118 20)">
        <Rect x={0} y={6} width={30} height={22} rx={4} fill={INK} />
        <Circle cx={15} cy={17} r={7} fill={COLORS.sky} stroke="#fff" strokeWidth={2} />
        <Rect x={4} y={0} width={9} height={7} rx={2} fill={INK} />
      </G>
    </G>
  ),
  广告: () => (
    <G>
      <Backdrop />
      <Rect x={22} y={14} width={116} height={64} rx={6} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Rect x={30} y={22} width={34} height={48} rx={4} fill={INK} />
      <Rect x={33} y={27} width={28} height={36} rx={2} fill={COLORS.skySoft} />
      <Label x={102} y={48} text="NEW!" size={20} color={COLORS.red} />
      <Sparkle x={128} y={64} r={6} />
      <Line x1={50} y1={78} x2={50} y2={108} stroke={INK} strokeWidth={4} />
      <Line x1={110} y1={78} x2={110} y2={108} stroke={INK} strokeWidth={4} />
    </G>
  ),
  推出: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Path d="M20 96 h120 l-10 14 h-100 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Rect x={64} y={36} width={32} height={56} rx={6} fill={INK} />
      <Rect x={67} y={42} width={26} height={42} rx={2} fill={COLORS.skySoft} />
      <Path d="M22 20 q20 30 38 30 M138 20 q-20 30 -38 30" stroke={COLORS.gold} strokeWidth={4} fill="none" opacity={0.8} />
      <Sparkle x={40} y={70} r={8} />
      <Sparkle x={122} y={66} r={7} color={COLORS.flame} />
    </G>
  ),
  提供: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M24 80 h112 q-4 10 -14 10 h-84 q-10 0 -14 -10 Z" fill={COLORS.muted} stroke={INK} strokeWidth={2} />
      <Cup x={52} y={48} drink="tea" scale={0.8} />
      <Bowl x={100} y={66} rice />
      <Path d="M18 92 q-6 8 4 12 h30 q6 -2 2 -10 Z" fill="#F1C9A5" stroke={INK} strokeWidth={1.6} />
      <Path d="M142 92 q6 8 -4 12 h-30 q-6 -2 -2 -10 Z" fill="#F1C9A5" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  城: () => (
    <G>
      <Backdrop />
      <Rect x={14} y={58} width={132} height={50} fill="#B9A58A" stroke={INK} strokeWidth={2} />
      {[14, 34, 54, 94, 114, 134].map((x) => (
        <Rect key={x} x={x} y={50} width={12} height={10} fill="#B9A58A" stroke={INK} strokeWidth={1.6} />
      ))}
      <Path d="M64 108 v-24 a16 16 0 0 1 32 0 v24 Z" fill={INK} />
      <Path d="M52 40 h56 l-8 -14 h-40 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Rect x={58} y={40} width={44} height={18} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Path d="M46 26 q34 -14 68 0" stroke={INK} strokeWidth={3} fill="none" />
    </G>
  ),
  区: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M16 30 l40 -14 l50 10 l38 -4 l2 70 l-44 12 l-46 -6 l-40 6 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path
        d="M56 16 l-4 46 l-36 8 M52 62 l54 6 l0 -42 M106 68 l40 -4 M106 68 l-4 42"
        stroke={COLORS.lineEdge}
        strokeWidth={2.4}
        fill="none"
      />
      <Path
        d="M52 62 l54 6 l0 -42 l-50 -10 Z"
        fill={COLORS.gold}
        opacity={0.6}
        stroke={COLORS.red}
        strokeWidth={3}
        strokeDasharray="6 4"
      />
      <MapPin x={80} y={44} />
    </G>
  ),
  市区: () => (
    <G>
      <Backdrop />
      <Tower x={12} y={40} w={24} h={62} color={COLORS.sky} />
      <Tower x={38} y={20} w={28} h={82} color={COLORS.flame} />
      <Tower x={68} y={34} w={24} h={68} color="#8E6BD8" />
      <Tower x={94} y={14} w={30} h={88} color={COLORS.jade} />
      <Tower x={126} y={44} w={22} h={58} color={COLORS.red} />
      <Rect x={8} y={102} width={144} height={10} fill={COLORS.muted} />
      <Rect x={30} y={98} width={18} height={8} rx={3} fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />
      <Rect x={100} y={98} width={18} height={8} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  郊区: () => (
    <G>
      <Backdrop />
      <G opacity={0.45}>
        <Rect x={96} y={30} width={12} height={34} fill={COLORS.muted} />
        <Rect x={110} y={20} width={14} height={44} fill={COLORS.muted} />
        <Rect x={126} y={34} width={12} height={30} fill={COLORS.muted} />
      </G>
      <Path d="M0 64 q80 -12 160 0 v46 q0 10 -14 10 h-132 q-14 0 -14 -10 Z" fill={COLORS.jade} opacity={0.5} />
      <House x={24} y={60} scale={0.6} />
      <House x={66} y={66} scale={0.55} />
      <Tree x={112} y={84} r={11} />
      <Tree x={136} y={88} r={9} />
    </G>
  ),
  国际: () => (
    <G>
      <Backdrop />
      <Circle cx={80} cy={60} r={40} fill={COLORS.sky} stroke={INK} strokeWidth={2.4} />
      <Path
        d="M52 38 q10 -6 18 2 q4 10 -6 14 q-10 2 -12 -16 Z M84 30 q16 -2 22 10 q-4 12 -18 8 Z M66 70 q14 -4 18 8 q-2 14 -14 12 q-8 -6 -4 -20 Z M98 64 q10 0 12 10 q-6 8 -12 2 Z"
        fill={COLORS.jade}
      />
      <Ellipse cx={80} cy={60} rx={40} ry={14} stroke="#fff" strokeWidth={1.4} fill="none" opacity={0.7} />
      <Line x1={80} y1={20} x2={80} y2={100} stroke="#fff" strokeWidth={1.4} opacity={0.7} />
      <G transform="translate(126 18)">
        <Line x1={0} y1={0} x2={0} y2={26} stroke={INK} strokeWidth={2} />
        <Rect x={0} y={0} width={18} height={6} fill={COLORS.red} />
        <Rect x={0} y={6} width={18} height={6} fill="#fff" stroke={INK} strokeWidth={0.8} />
      </G>
      <G transform="translate(18 72)">
        <Line x1={0} y1={0} x2={0} y2={26} stroke={INK} strokeWidth={2} />
        <Rect x={0} y={0} width={18} height={12} fill={COLORS.red} />
        <Circle cx={5} cy={4} r={2} fill={COLORS.gold} />
      </G>
    </G>
  ),
  农村: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M0 70 h160 v40 q0 10 -14 10 h-132 q-14 0 -14 -10 Z" fill={COLORS.jade} opacity={0.55} />
      {[78, 88, 98, 108].map((y) => (
        <Path key={y} d={`M80 ${y} q40 -2 80 4`} stroke={COLORS.jadeEdge} strokeWidth={2} fill="none" />
      ))}
      <House x={18} y={44} scale={0.7} />
      <Tree x={96} y={56} r={12} />
      <Circle cx={134} cy={26} r={12} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  村: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <House x={14} y={50} scale={0.5} />
      <House x={56} y={40} scale={0.55} />
      <House x={98} y={52} scale={0.5} />
      <Path d="M20 108 q60 -20 120 0" stroke="#C8A27A" strokeWidth={8} fill="none" />
      <G transform="translate(128 74)">
        <Line x1={0} y1={0} x2={0} y2={30} stroke="#8B5A2B" strokeWidth={4} />
        <Rect x={-16} y={-12} width={32} height={14} rx={3} fill="#C8763A" stroke={INK} strokeWidth={1.6} />
      </G>
    </G>
  ),
  土: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M20 100 q30 -50 60 -50 q30 0 60 50 Z" fill="#A86B3C" stroke={INK} strokeWidth={2} />
      {[
        [56, 80],
        [80, 68],
        [100, 86],
        [72, 92],
      ].map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={2.4} fill="#7A4A26" />
      ))}
      <G transform="translate(118 30) rotate(30)">
        <Rect x={-3} y={0} width={6} height={44} fill="#8B5A2B" stroke={INK} strokeWidth={1.4} />
        <Path d="M-10 44 h20 l-4 18 h-12 Z" fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
      </G>
    </G>
  ),
  普通: () => (
    <G>
      <Backdrop />
      {[24, 60, 96, 132].map((x) => (
        <G key={x}>
          <Path
            d="M-14 0 q0 -22 14 -22 q14 0 14 22 Z"
            transform={`translate(${x} 92)`}
            fill={COLORS.muted}
            stroke={INK}
            strokeWidth={1.6}
          />
          <Circle cx={x} cy={58} r={11} fill="#F1C9A5" stroke={INK} strokeWidth={1.6} />
          <Path d={`M${x - 4} 62 h8`} stroke={INK} strokeWidth={1.6} />
        </G>
      ))}
      <Line x1={8} y1={94} x2={152} y2={94} stroke={INK} strokeWidth={2} />
    </G>
  ),
  增加: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Line x1={22} y1={104} x2={140} y2={104} stroke={INK} strokeWidth={2.4} />
      {[
        [30, 20],
        [58, 36],
        [86, 54],
        [114, 76],
      ].map(([x, h]) => (
        <Rect key={x} x={x} y={104 - h} width={20} height={h} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      ))}
      <Path d="M30 70 l80 -54" stroke={COLORS.red} strokeWidth={4} strokeLinecap="round" />
      <Path d="M112 10 l4 14 l-14 -2 Z" fill={COLORS.red} />
    </G>
  ),
  平常: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[0, 1, 2, 3, 4].map((i) => (
        <G key={i}>
          <Rect x={12 + i * 28} y={62} width={24} height={30} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Rect x={12 + i * 28} y={62} width={24} height={8} rx={3} fill={COLORS.red} />
          <Circle cx={24 + i * 28} cy={82} r={5} fill={COLORS.sky} />
        </G>
      ))}
      <G transform="translate(80 32)">
        <Circle cx={0} cy={0} r={20} fill="#fff" stroke={INK} strokeWidth={2.4} />
        <Path d="M0 0 v-13 M0 0 l-9 6" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      </G>
    </G>
  ),
  日常: () => (
    <G>
      <Backdrop />
      <G transform="translate(36 40)">
        <Rect x={-10} y={10} width={20} height={34} rx={4} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
        <Rect x={-2} y={-14} width={4} height={30} rx={2} fill={COLORS.red} stroke={INK} strokeWidth={1.2} />
        <Rect x={-4} y={-20} width={8} height={8} rx={2} fill="#fff" stroke={INK} strokeWidth={1.2} />
      </G>
      <Bowl x={80} y={70} rice chopsticks />
      <G transform="translate(126 50)">
        <Circle cx={0} cy={0} r={18} fill="#fff" stroke={INK} strokeWidth={2} />
        <Path d="M0 0 v-11 M0 0 l8 4" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      </G>
      <Line x1={12} y1={96} x2={148} y2={96} stroke={INK} strokeWidth={2} />
    </G>
  ),
  普遍: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      {[22, 52, 82, 112, 142].map((x, i) => (
        <G key={x}>
          <Person
            x={x}
            y={i % 2 ? 62 : 70}
            color={[COLORS.red, COLORS.sky, COLORS.gold, COLORS.jade, COLORS.flame][i]}
            scale={1.2}
          />
          <Rect x={x + 6} y={(i % 2 ? 62 : 70) + 6} width={8} height={13} rx={2} fill={INK} />
        </G>
      ))}
      <Line x1={8} y1={100} x2={152} y2={100} stroke={INK} strokeWidth={2} />
    </G>
  ),
  少见: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Path d="M20 86 q60 -10 120 0" stroke="#8B5A2B" strokeWidth={5} fill="none" />
      <G transform="translate(80 66)">
        <Ellipse cx={0} cy={0} rx={18} ry={13} fill="#8E6BD8" stroke={INK} strokeWidth={1.8} />
        <Circle cx={14} cy={-12} r={9} fill="#8E6BD8" stroke={INK} strokeWidth={1.8} />
        <Path d="M22 -12 l8 3 l-8 3 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1} />
        <Circle cx={16} cy={-14} r={1.8} fill={INK} />
        <Path d="M-16 -2 q-16 -20 -4 -28 q4 14 10 18 Z" fill={COLORS.flame} stroke={INK} strokeWidth={1.4} />
        <Path d="M8 -20 q2 -10 8 -12 M14 -21 q4 -8 10 -8" stroke={COLORS.red} strokeWidth={2} fill="none" />
      </G>
      <Sparkle x={40} y={34} r={8} />
      <Sparkle x={124} y={30} r={7} />
      <Sparkle x={130} y={70} r={5} color={COLORS.flame} />
    </G>
  ),
  现有: () => (
    <G>
      <Backdrop />
      {[30, 92].map((x) => (
        <G key={x}>
          <Path d={`M${x} 52 l20 -16 l20 16`} fill={COLORS.red} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
          <Rect x={x + 2} y={52} width={36} height={40} fill="#fff" stroke={INK} strokeWidth={1.8} />
          <Rect x={x + 14} y={72} width={12} height={20} fill={COLORS.sky} stroke={INK} strokeWidth={1.4} />
          <Line x1={x + 20} y1={36} x2={x + 20} y2={22} stroke={INK} strokeWidth={1.6} />
          <Rect x={x + 20} y={22} width={12} height={8} fill={COLORS.red} />
        </G>
      ))}
      <Label x={80} y={110} text="2" size={18} color={COLORS.red} />
      <Line x1={14} y1={92} x2={146} y2={92} stroke={INK} strokeWidth={2} />
    </G>
  ),
  许多: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      {Array.from({ length: 15 }, (_, i) => (
        <Person
          key={i}
          x={22 + (i % 5) * 29}
          y={26 + Math.floor(i / 5) * 30}
          color={[COLORS.red, COLORS.sky, COLORS.gold, COLORS.jade, COLORS.flame][(i * 2) % 5]}
          scale={0.85}
        />
      ))}
    </G>
  ),
  大量: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Newspaper x={30} y={70} rotate={-8} />
      <Newspaper x={66} y={74} rotate={6} />
      <Newspaper x={96} y={70} rotate={-4} />
      <Newspaper x={46} y={48} rotate={10} />
      <Newspaper x={82} y={46} rotate={-6} />
      <Newspaper x={62} y={24} rotate={4} />
    </G>
  ),
  少量: () => (
    <G>
      <Backdrop />
      <G transform="translate(36 54) rotate(-10)">
        <Ellipse cx={0} cy={0} rx={22} ry={10} fill="#fff" stroke={INK} strokeWidth={2} />
        <Ellipse cx={0} cy={-2} rx={8} ry={3} fill="#fff" stroke={COLORS.muted} strokeWidth={1.2} />
        <Rect x={20} y={-3} width={70} height={6} rx={3} fill="#fff" stroke={INK} strokeWidth={1.8} />
      </G>
      <Circle cx={34} cy={52} r={1.6} fill={COLORS.muted} />
      <Circle cx={38} cy={51} r={1.6} fill={COLORS.muted} />
      <Circle cx={36} cy={49} r={1.6} fill={COLORS.muted} />
      <Path d="M70 70 h50 l-6 36 h-38 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={2} />
      <Path d="M40 62 q10 20 34 24" stroke={COLORS.muted} strokeWidth={1.6} strokeDasharray="3 3" fill="none" />
    </G>
  ),
  其中: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={14} y={14} width={132} height={92} rx={14} fill="none" stroke={INK} strokeWidth={2} strokeDasharray="6 4" />
      {Array.from({ length: 20 }, (_, i) => (
        <Circle
          key={i}
          cx={32 + (i % 5) * 24}
          cy={30 + Math.floor(i / 5) * 20}
          r={8}
          fill={i % 4 === 1 ? COLORS.red : '#fff'}
          stroke={INK}
          strokeWidth={1.6}
        />
      ))}
    </G>
  ),
  各地: () => (
    <G>
      <Backdrop />
      <Path
        d="M18 50 q20 -34 70 -32 q40 2 54 26 q8 22 -10 38 q-20 22 -56 22 q-40 0 -56 -22 q-10 -16 -2 -32 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
      />
      <G transform="translate(52 44)">
        <Path d="M-8 0 h16 l-2 -6 q-6 -8 -12 0 Z" fill="#fff" stroke={INK} strokeWidth={1.4} />
        <Path d="M-4 4 l-2 4 M2 4 l-2 4" stroke={COLORS.sky} strokeWidth={2} />
      </G>
      <Circle cx={108} cy={42} r={9} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <G transform="translate(70 80)">
        <Path d="M0 -8 l2 6 l6 0 l-5 4 l2 6 l-5 -4 l-5 4 l2 -6 l-5 -4 l6 0 Z" fill="#fff" stroke={COLORS.sky} strokeWidth={1.4} />
      </G>
      <MapPin x={118} y={78} />
      <MapPin x={36} y={70} />
    </G>
  ),
  各种: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Apple x={34} y={64} r={16} />
      <Path d="M62 56 q20 40 48 4" stroke={COLORS.goldEdge} strokeWidth={12} fill="none" strokeLinecap="round" />
      <Path d="M62 56 q20 40 48 4" stroke={COLORS.gold} strokeWidth={8} fill="none" strokeLinecap="round" />
      {[
        [124, 50],
        [134, 58],
        [120, 62],
        [130, 70],
        [140, 46],
      ].map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={6} fill="#8E6BD8" stroke={INK} strokeWidth={1.2} />
      ))}
      <Ellipse cx={80} cy={96} rx={20} ry={10} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path d="M64 96 h32" stroke={COLORS.jadeEdge} strokeWidth={1.6} />
      <Ellipse cx={32} cy={96} rx={10} ry={8} fill={COLORS.flame} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  多样: () => (
    <G>
      <Backdrop />
      <Circle cx={36} cy={44} r={16} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Rect x={64} y={28} width={30} height={30} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.8} />
      <Path d="M124 26 l18 32 h-36 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path
        d="M36 74 l6 12 l13 2 l-10 9 l3 13 l-12 -7 l-12 7 l3 -13 l-10 -9 l13 -2 Z"
        fill={COLORS.sky}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Ellipse cx={80} cy={92} rx={20} ry={12} fill="#8E6BD8" stroke={INK} strokeWidth={1.8} />
      <Path d="M114 104 q0 -24 24 -24 q0 24 -24 24 Z" fill={COLORS.flame} stroke={INK} strokeWidth={1.8} />
    </G>
  ),
  甚至: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={8} y={30} size={74}>
        <RinaArt />
      </Place>
      <Newspaper x={46} y={74} rotate={-6} />
      <Person x={118} y={70} color={COLORS.sky} scale={0.85} />
      <Newspaper x={104} y={88} rotate={4} />
      <Label x={126} y={44} text="!" size={28} color={COLORS.red} />
      <Sparkle x={140} y={30} />
    </G>
  ),
};
