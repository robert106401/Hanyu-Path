import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import type { HSK3_U18_WORDS } from '../../content/vocab/hsk3-u18';
import { COLORS } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Ground draws a strip along the bottom of the picture box. */
function Ground(props: { color?: string; y?: number }) {
  const y = props.y ?? 100;
  return <Path d={`M0 ${y} h160 v${106 - y} a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z`} fill={props.color ?? '#9BCB8B'} />;
}

/** GiantPanda draws a sitting giant panda, about 60 units tall at scale 1. */
function GiantPanda(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Ellipse cx={0} cy={14} rx={24} ry={20} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M-22 6 q-8 14 2 20 M22 6 q8 14 -2 20" stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none" />
      <Ellipse cx={-12} cy={32} rx={8} ry={6} fill={INK} />
      <Ellipse cx={12} cy={32} rx={8} ry={6} fill={INK} />
      <Circle cx={-14} cy={-28} r={7} fill={INK} />
      <Circle cx={14} cy={-28} r={7} fill={INK} />
      <Circle cx={0} cy={-14} r={18} fill="#fff" stroke={INK} strokeWidth={2} />
      <Ellipse cx={-7} cy={-15} rx={5} ry={6} fill={INK} transform="rotate(-20 -7 -15)" />
      <Ellipse cx={7} cy={-15} rx={5} ry={6} fill={INK} transform="rotate(20 7 -15)" />
      <Circle cx={-6} cy={-15} r={1.8} fill="#fff" />
      <Circle cx={6} cy={-15} r={1.8} fill="#fff" />
      <Ellipse cx={0} cy={-7} rx={3} ry={2} fill={INK} />
    </G>
  );
}

/** Horse draws a brown horse side-on, facing right. */
function Horse(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-20 10 v22 M-12 10 v22 M14 10 v22 M22 10 v22" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Rect x={-26} y={-6} width={54} height={22} rx={11} fill="#B07040" stroke={INK} strokeWidth={2} />
      <Path d="M20 -2 l8 -24 l12 0 q6 4 4 10 l-12 4 l-4 14 Z" fill="#B07040" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M28 -26 q-6 8 -10 20" stroke="#5A3418" strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M-26 0 q-12 4 -10 18" stroke="#5A3418" strokeWidth={4} fill="none" strokeLinecap="round" />
      <Circle cx={36} cy={-20} r={1.8} fill={INK} />
    </G>
  );
}

/** Cow draws a black-and-white cow side-on, facing left. */
function Cow(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-18 10 v20 M-10 10 v20 M12 10 v20 M20 10 v20" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Rect x={-24} y={-8} width={52} height={24} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M-6 -8 q8 10 0 18 q14 2 14 -18 Z" fill={INK} />
      <Rect x={-42} y={-14} width={22} height={20} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Ellipse cx={-38} cy={2} rx={7} ry={5} fill="#F7C6D0" stroke={INK} strokeWidth={1.4} />
      <Path d="M-38 -14 l-4 -8 M-24 -14 l4 -8" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Circle cx={-33} cy={-7} r={1.8} fill={INK} />
    </G>
  );
}

/** Sheep draws a fluffy white sheep, facing right. */
function Sheep(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-12 8 v14 M-4 8 v14 M6 8 v14 M14 8 v14" stroke={INK} strokeWidth={3.4} strokeLinecap="round" />
      {[-14, -4, 6, 14].map((cx) => (
        <Circle key={cx} cx={cx} cy={-2} r={10} fill="#fff" stroke={INK} strokeWidth={1.6} />
      ))}
      <Circle cx={0} cy={6} r={12} fill="#fff" />
      <Ellipse cx={24} cy={-4} rx={8} ry={10} fill="#4A4552" />
      <Circle cx={27} cy={-6} r={1.6} fill="#fff" />
    </G>
  );
}

/** Mountain draws a green peak with a snowy top. */
function Mountain(props: { x: number; y: number; w: number; h: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d={`M${-props.w / 2} 0 L0 ${-props.h} L${props.w / 2} 0 Z`} fill={props.color ?? '#7FB77E'} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d={`M${-props.w * 0.12} ${-props.h * 0.76} L0 ${-props.h} L${props.w * 0.12} ${-props.h * 0.76} l-5 5 l-5 -5 Z`} fill="#fff" />
    </G>
  );
}

/** GreatWall draws a crenellated wall winding over hills, with a watchtower. */
function GreatWall() {
  return (
    <G>
      <Path d="M0 96 Q30 50 64 74 T120 44 T160 54 V120 H0 Z" fill="#7FB77E" />
      <Path d="M-4 92 Q30 46 64 70 T120 40 T164 50" stroke="#C9A97A" strokeWidth={14} fill="none" />
      <Path d="M-4 92 Q30 46 64 70 T120 40 T164 50" stroke={INK} strokeWidth={2} strokeDasharray="5 5" fill="none" transform="translate(0 -8)" />
      <Rect x={108} y={20} width={24} height={22} fill="#C9A97A" stroke={INK} strokeWidth={2} />
      <Path d="M108 20 v-5 h5 v5 h4 v-5 h6 v5 h4 v-5 h5 v5" fill="#C9A97A" stroke={INK} strokeWidth={1.6} />
      <Path d="M116 42 v-8 a4 4 0 0 1 8 0 v8 Z" fill={INK} />
    </G>
  );
}

/** Boat draws a small rowing boat. */
function Boat(props: { x: number; y: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-30 0 h60 l-10 14 h-40 Z" fill={props.color ?? COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M-14 0 l-16 -12 M14 0 l16 -12" stroke="#8B5A2B" strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

/** IceCream draws an ice-cream cone with two scoops. */
function IceCream(props: { x: number; y: number; scale?: number; rotate?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate ?? 0}) scale(${props.scale ?? 1})`}>
      <Path d="M-12 0 L0 34 L12 0 Z" fill="#E0A458" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M-8 6 l12 12 M-4 2 l10 10 M8 4 l-10 12" stroke="#B5763A" strokeWidth={1.4} />
      <Circle cx={0} cy={-4} r={12} fill="#F7A6C4" stroke={INK} strokeWidth={2} />
      <Circle cx={0} cy={-18} r={10} fill="#FFF3D1" stroke={INK} strokeWidth={2} />
    </G>
  );
}

/** Tree draws a round green tree. */
function Tree(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 14;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={-3} y={r * 0.6} width={6} height={r * 1.2} fill="#8B5A2B" />
      <Circle cx={0} cy={0} r={r} fill={COLORS.jade} stroke={INK} strokeWidth={1.8} />
    </G>
  );
}

/** Fence draws a wooden enclosure fence along y from x1 to x2. */
function Fence(props: { x1: number; x2: number; y: number }) {
  const posts = Math.floor((props.x2 - props.x1) / 12) + 1;
  return (
    <G>
      <Path d={`M${props.x1} ${props.y - 14} H${props.x2} M${props.x1} ${props.y - 4} H${props.x2}`} stroke="#8B5A2B" strokeWidth={3} />
      {Array.from({ length: posts }, (_, i) => (
        <Rect key={i} x={props.x1 + i * 12 - 2} y={props.y - 22} width={4} height={22} rx={1} fill="#B07040" stroke={INK} strokeWidth={1} />
      ))}
    </G>
  );
}

/** Dot draws a small person seen from afar, as a coloured head and body. */
function Dot(props: { x: number; y: number; tint: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-5 12 q0 -10 5 -10 q5 0 5 10 Z" fill={props.tint} stroke={INK} strokeWidth={1} />
      <Circle cx={0} cy={-2} r={4} fill="#F1C9A5" stroke={INK} strokeWidth={1} />
    </G>
  );
}

const CROWD: readonly (readonly [number, number, string])[] = [
  [18, 40, COLORS.red], [40, 30, COLORS.sky], [62, 46, COLORS.jade], [86, 34, COLORS.flame], [110, 44, '#C77DDB'],
  [134, 32, COLORS.gold], [28, 70, COLORS.jade], [52, 82, COLORS.gold], [76, 68, COLORS.red], [100, 80, COLORS.sky],
  [124, 66, COLORS.flame], [146, 80, COLORS.red],
];

/** HSK3_U18_SCENES draws every word taught in HSK 3 unit 18 (the zoo and the Great Wall). */
export const HSK3_U18_SCENES: Record<keyof typeof HSK3_U18_WORDS, () => ReactNode> = {
  周末: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect x={14} y={24} width={132} height={64} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={14} y={24} width={132} height={14} rx={7} fill={COLORS.red} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <Rect
          key={i}
          x={20 + i * 18}
          y={46}
          width={14}
          height={34}
          rx={3}
          fill={i >= 5 ? COLORS.gold : COLORS.line}
          stroke={i >= 5 ? INK : 'none'}
          strokeWidth={1.4}
        />
      ))}
      <Sparkle x={119} y={18} r={6} />
      <Sparkle x={137} y={14} r={5} />
    </G>
  ),
  一块儿: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={14} y={38} size={64}>
        <RinaArt />
      </Place>
      <Place x={82} y={38} size={64}>
        <LiArt />
      </Place>
      <Path d="M30 30 q50 -26 100 0" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M80 12 l4 8 l-8 0 Z" fill={COLORS.red} />
      <Ground />
    </G>
  ),
  动物: () => (
    <G>
      <Backdrop />
      <Horse x={40} y={60} scale={0.7} />
      <Sheep x={118} y={50} scale={0.8} />
      <GiantPanda x={84} y={82} scale={0.55} />
      <Ground />
    </G>
  ),
  动物园: () => (
    <G>
      <Backdrop />
      <Rect x={24} y={38} width={10} height={66} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Rect x={126} y={38} width={10} height={66} fill="#8B5A2B" stroke={INK} strokeWidth={1.6} />
      <Path d="M16 40 Q80 4 144 40 v12 Q80 18 16 52 Z" fill={COLORS.jade} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <GiantPanda x={58} y={74} scale={0.5} />
      <Sheep x={102} y={82} scale={0.6} />
      <Ground />
    </G>
  ),
  园: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Tree x={30} y={46} r={16} />
      <Tree x={130} y={42} r={14} />
      <GiantPanda x={80} y={62} scale={0.6} />
      <Ground />
      <Fence x1={8} x2={152} y={110} />
    </G>
  ),
  大熊猫: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M120 104 L132 18 M126 60 l10 -8 M124 80 l-10 -6" stroke={COLORS.jade} strokeWidth={4} strokeLinecap="round" />
      <GiantPanda x={70} y={66} scale={1.1} />
      <Ground />
    </G>
  ),
  马: () => (
    <G>
      <Backdrop />
      <Horse x={74} y={62} scale={1.2} />
      <Ground />
    </G>
  ),
  牛: () => (
    <G>
      <Backdrop />
      <Cow x={92} y={64} scale={1.2} />
      <Ground />
    </G>
  ),
  羊: () => (
    <G>
      <Backdrop />
      <Sheep x={74} y={66} scale={1.5} />
      <Ground />
    </G>
  ),
  养: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={40} size={66}>
        <RinaArt />
      </Place>
      <Path d="M62 76 q10 -6 18 0" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Rect x={74} y={84} width={18} height={10} rx={3} fill="#C46A3A" stroke={INK} strokeWidth={1.4} />
      <Path d="M77 84 q6 -10 12 0" fill={COLORS.jade} />
      <Sheep x={124} y={74} scale={0.9} />
      <Path d="M110 40 c-5 -7 -14 -1 -8 6 l8 8 l8 -8 c6 -7 -3 -13 -8 -6 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
      <Ground />
    </G>
  ),
  好多: () => (
    <G>
      <Backdrop />
      <Sheep x={30} y={50} scale={0.6} />
      <Sheep x={64} y={44} scale={0.6} />
      <Sheep x={100} y={50} scale={0.6} />
      <Sheep x={134} y={44} scale={0.6} />
      <Sheep x={46} y={80} scale={0.6} />
      <Sheep x={84} y={84} scale={0.6} />
      <Sheep x={122} y={80} scale={0.6} />
      <Ground y={104} />
    </G>
  ),
  公园: () => (
    <G>
      <Backdrop />
      <Tree x={24} y={50} r={18} />
      <Tree x={136} y={46} r={16} />
      <Ground />
      <Path d="M54 100 q26 -14 52 0" fill="#E6D8BE" />
      <Rect x={62} y={62} width={36} height={6} rx={2} fill="#B07040" stroke={INK} strokeWidth={1.4} />
      <Rect x={62} y={72} width={36} height={6} rx={2} fill="#B07040" stroke={INK} strokeWidth={1.4} />
      <Path d="M66 78 v12 M94 78 v12" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={80} cy={20} r={10} fill={COLORS.gold} />
    </G>
  ),
  船: () => (
    <G>
      <Backdrop />
      <Path d="M0 70 h160 v36 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#8CC8EE" />
      <Path d="M20 86 q10 -6 20 0 M110 96 q10 -6 20 0" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Boat x={80} y={68} />
    </G>
  ),
  冰激凌: () => (
    <G>
      <Backdrop color="#FFE6EE" />
      <IceCream x={80} y={58} scale={1.4} />
      <Sparkle x={118} y={30} r={6} />
    </G>
  ),
  到处: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      {CROWD.map(([x, y, tint]) => (
        <Dot key={`${x}-${y}`} x={x} y={y} tint={tint} />
      ))}
    </G>
  ),
  地_di: () => (
    <G>
      <Backdrop />
      <Path d="M0 74 h160 v32 a14 14 0 0 1 -14 14 h-132 a14 14 0 0 1 -14 -14 Z" fill="#C9A97A" />
      <IceCream x={80} y={84} scale={0.8} rotate={100} />
      <Path d="M126 52 v18 M118 62 l8 10 l8 -10" stroke={COLORS.red} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  长城: () => (
    <G>
      <Backdrop />
      <GreatWall />
    </G>
  ),
  山: () => (
    <G>
      <Backdrop />
      <Mountain x={56} y={100} w={90} h={70} />
      <Mountain x={112} y={100} w={80} h={54} color="#9BCB8B" />
      <Ground y={100} />
      <Circle cx={134} cy={24} r={10} fill={COLORS.gold} />
    </G>
  ),
  爬: () => (
    <G>
      <Backdrop />
      <Path d="M10 110 L140 20" stroke="#C9A97A" strokeWidth={20} strokeLinecap="round" />
      <Place x={60} y={30} size={56}>
        <RinaArt />
      </Place>
      <Path d="M112 44 l18 -14 l0 10 M130 30 l-10 0" stroke={COLORS.red} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  害怕: () => (
    <G>
      <Backdrop color="#E9E4F7" />
      <Place x={34} y={30} size={80}>
        <RinaArt />
      </Place>
      <Path d="M28 42 q-6 8 0 16 M134 42 q6 8 0 16" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M116 34 q4 8 0 12 q-4 -4 0 -12 Z" fill={COLORS.sky} />
      <Path d="M20 30 l4 -10 M140 30 l-4 -10" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  怕: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={40} size={66} flip>
        <RinaArt />
      </Place>
      <Path d="M70 50 l4 -10 M76 58 l10 -4" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Horse x={118} y={64} scale={0.8} />
      <Ground />
    </G>
  ),
  拍照: () => (
    <G>
      <Backdrop />
      <GreatWall />
      <G transform="translate(48 52)">
        <Rect x={-26} y={-20} width={52} height={40} rx={8} fill={INK} />
        <Rect x={-22} y={-16} width={44} height={32} rx={4} fill={COLORS.skySoft} />
        <Place x={-14} y={-14} size={28}>
          <RinaArt />
        </Place>
      </G>
      <Path d="M30 20 l4 6 M66 20 l-4 6 M48 14 v8" stroke={COLORS.gold} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
};
