import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK4_U25_WORDS } from '../../content/vocab/hsk4-u25';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Apple, Hand, INK, Place, Sparkle } from '../sceneKit';

/** Backdrop fills the 160×120 picture box with a soft colour. */
function Backdrop(props: { color?: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.color ?? COLORS.skySoft} />;
}

/** Phone draws a smartphone 30 wide and 52 tall; the screen colour can carry a little picture. */
function Phone(props: { x: number; y: number; screen?: string; children?: ReactNode }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={30} height={52} rx={6} fill={INK} />
      <Rect x={3} y={6} width={24} height={38} rx={2} fill={props.screen ?? COLORS.skySoft} />
      <Circle cx={15} cy={48} r={1.8} fill="#fff" />
      {props.children}
    </G>
  );
}

/** Gear draws a cog wheel of radius r. */
function Gear(props: { x: number; y: number; r: number; color: string }) {
  const teeth = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {teeth.map((a) => (
        <Rect
          key={a}
          x={-props.r * 0.22}
          y={-props.r * 1.25}
          width={props.r * 0.44}
          height={props.r * 0.5}
          rx={2}
          fill={props.color}
          stroke={INK}
          strokeWidth={1.6}
          transform={`rotate(${a})`}
        />
      ))}
      <Circle cx={0} cy={0} r={props.r} fill={props.color} stroke={INK} strokeWidth={2} />
      <Circle cx={0} cy={0} r={props.r * 0.38} fill="#fff" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Flask draws a round-bottomed lab flask with coloured liquid and bubbles. */
function Flask(props: { x: number; y: number; liquid: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-6 -30 h12 v18 l16 26 q4 12 -10 12 h-24 q-14 0 -10 -12 l16 -26 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M-13 2 h26 l5 10 q3 8 -8 8 h-20 q-11 0 -8 -8 Z" fill={props.liquid} />
      <Circle cx={-3} cy={8} r={2.4} fill="#fff" />
      <Circle cx={5} cy={4} r={1.6} fill="#fff" />
      <Rect x={-8} y={-34} width={16} height={5} rx={2} fill={COLORS.lineEdge} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Fish draws a small fish facing right. */
function Fish(props: { x: number; y: number; color: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-22 0 q18 -18 36 0 q-18 18 -36 0 Z" fill={props.color} stroke={INK} strokeWidth={2} />
      <Path d="M-22 0 l-12 -10 v20 Z" fill={props.color} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={6} cy={-3} r={2.4} fill={INK} />
      <Path d="M-6 -8 q4 8 0 16" stroke={INK} strokeWidth={1.4} fill="none" />
    </G>
  );
}

/** SoundWaves draws curved lines spreading to the right of x,y. */
function SoundWaves(props: { x: number; y: number }) {
  return (
    <G stroke={COLORS.flame} strokeWidth={3} fill="none" strokeLinecap="round">
      <Path d={`M${props.x} ${props.y - 8} q6 8 0 16`} />
      <Path d={`M${props.x + 8} ${props.y - 15} q10 15 0 30`} />
      <Path d={`M${props.x + 16} ${props.y - 22} q14 22 0 44`} />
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

/** Check draws a green tick in a circle. */
function Check(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 12;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={r} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path
        d={`M${-r * 0.45} 0 l${r * 0.3} ${r * 0.35} l${r * 0.6} ${-r * 0.7}`}
        stroke="#fff"
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
  );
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

/** Sprout draws a young plant in a pot; size scales it. */
function Sprout(props: { x: number; y: number; size?: number }) {
  const s = props.size ?? 1;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${s})`}>
      <Path d="M-14 0 h28 l-4 18 h-20 Z" fill="#C8763A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M0 0 v-22" stroke={COLORS.jadeEdge} strokeWidth={3} />
      <Path d="M0 -14 q-16 -2 -16 -16 q14 0 16 16 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path d="M0 -20 q14 -4 16 -18 q-14 2 -16 18 Z" fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Train draws the nose of a white high-speed train heading right. */
function Train(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 h70 q30 0 40 24 h-110 Z" fill="#fff" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Rect x={0} y={24} width={110} height={10} fill={COLORS.sky} stroke={INK} strokeWidth={2} />
      {[10, 30, 50].map((x) => (
        <Rect key={x} x={x} y={6} width={14} height={10} rx={2} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
      ))}
      <Path d="M76 6 q16 2 22 14 h-22 Z" fill={COLORS.skySoft} stroke={INK} strokeWidth={1.4} />
    </G>
  );
}

/** Pill bottle draws a medicine bottle with a red cross. */
function Medicine(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={-16} y={-34} width={32} height={10} rx={3} fill={COLORS.red} stroke={INK} strokeWidth={1.8} />
      <Rect x={-20} y={-24} width={40} height={50} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M-4 -10 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8 Z" fill={COLORS.red} />
    </G>
  );
}

/** HSK4_U25_SCENES draws every word of HSK 4 unit 25 (science and technology). */
export const HSK4_U25_SCENES: Record<keyof typeof HSK4_U25_WORDS, () => ReactNode> = {
  科学: () => (
    <G>
      <Backdrop />
      <Flask x={52} y={70} liquid={COLORS.jade} />
      <G transform="translate(112 52)">
        <Ellipse cx={0} cy={0} rx={28} ry={10} stroke={COLORS.sky} strokeWidth={3} fill="none" />
        <Ellipse cx={0} cy={0} rx={28} ry={10} stroke={COLORS.red} strokeWidth={3} fill="none" transform="rotate(60)" />
        <Ellipse cx={0} cy={0} rx={28} ry={10} stroke={COLORS.flame} strokeWidth={3} fill="none" transform="rotate(-60)" />
        <Circle cx={0} cy={0} r={6} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      </G>
      <Sparkle x={30} y={24} />
      <Sparkle x={140} y={100} r={5} color={COLORS.sky} />
    </G>
  ),
  研究: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Path d="M30 96 q20 -50 50 -46 q-4 34 -50 46 Z" fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M30 96 q20 -24 46 -42" stroke={INK} strokeWidth={1.6} fill="none" />
      <Circle cx={88} cy={52} r={24} fill="#fff" fillOpacity={0.6} stroke={INK} strokeWidth={4} />
      <Line x1={105} y1={69} x2={130} y2={96} stroke="#8B5A2B" strokeWidth={9} strokeLinecap="round" />
      <Line x1={105} y1={69} x2={130} y2={96} stroke={INK} strokeWidth={1.4} strokeLinecap="round" />
      <Path d="M80 46 q8 -6 14 2" stroke={INK} strokeWidth={2} fill="none" />
    </G>
  ),
  技术: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Gear x={62} y={62} r={24} color={COLORS.sky} />
      <Gear x={108} y={44} r={15} color={COLORS.flame} />
      <G transform="translate(112 86) rotate(-40)">
        <Rect x={-4} y={-6} width={8} height={34} rx={3} fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
        <Path d="M-11 -18 a11 11 0 1 0 22 0 l-5 0 v6 h-12 v-6 Z" fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
      </G>
    </G>
  ),
  科技: () => (
    <G>
      <Backdrop />
      <Phone x={30} y={36} screen={COLORS.skySoft}>
        <Gear x={15} y={25} r={7} color={COLORS.sky} />
      </Phone>
      <Train x={70} y={66} />
      <G stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round">
        <Path d="M38 26 q7 -7 14 0" />
        <Path d="M33 20 q12 -12 24 0" />
      </G>
      <Sparkle x={130} y={30} />
    </G>
  ),
  世纪: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Line x1={14} y1={74} x2={146} y2={74} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Rect x={80} y={66} width={60} height={16} rx={6} fill={COLORS.red} opacity={0.85} />
      {[20, 80, 140].map((x) => (
        <Line key={x} x1={x} y1={64} x2={x} y2={84} stroke={INK} strokeWidth={3} />
      ))}
      <Label x={20} y={102} text="1900" size={13} />
      <Label x={80} y={102} text="2000" size={13} />
      <Label x={140} y={102} text="2100" size={13} />
      <Label x={110} y={50} text="100" size={22} color={COLORS.red} />
      <Path d="M82 56 q28 -18 56 0" stroke={COLORS.red} strokeWidth={2.4} fill="none" />
    </G>
  ),
  出现: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={44} y={28} width={72} height={48} rx={5} fill={INK} />
      <Rect x={49} y={33} width={62} height={38} rx={2} fill={COLORS.skySoft} />
      <Path d="M70 76 h20 l4 12 h-28 Z" fill={COLORS.muted} stroke={INK} strokeWidth={1.6} />
      <Rect x={54} y={88} width={52} height={6} rx={3} fill={COLORS.muted} stroke={INK} strokeWidth={1.4} />
      <Sparkle x={30} y={30} r={9} />
      <Sparkle x={134} y={36} r={7} color={COLORS.flame} />
      <Sparkle x={128} y={92} r={8} />
      <Sparkle x={28} y={88} r={6} color={COLORS.sky} />
    </G>
  ),
  产生: () => (
    <G>
      <Backdrop />
      <Phone x={36} y={46} />
      <Path d="M70 64 q14 -20 30 -20" stroke={INK} strokeWidth={2} strokeDasharray="4 4" fill="none" />
      <Circle cx={116} cy={42} r={22} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={116} y={52} text="?" size={30} color={COLORS.red} />
      <Sparkle x={140} y={86} r={6} />
    </G>
  ),
  生命: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Sprout x={80} y={82} size={1.6} />
      <Path
        d="M120 30 c-6 -8 -18 -2 -12 8 l12 12 l12 -12 c6 -10 -6 -16 -12 -8 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Path d="M24 40 q8 -8 16 0 q8 8 16 0" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  活: () => (
    <G>
      <Backdrop />
      <Path d="M0 30 q20 -8 40 0 t40 0 t40 0 t40 0 v80 q0 10 -14 10 h-132 q-14 0 -14 -10 Z" fill={COLORS.sky} opacity={0.35} />
      <Fish x={80} y={72} color={COLORS.flame} />
      <Circle cx={104} cy={52} r={4} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Circle cx={112} cy={40} r={3} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Path d="M30 72 q-8 -4 -14 0 M34 84 q-8 -4 -14 0" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  ),
  发出: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Phone x={48} y={34} screen="#fff">
        <Path d="M10 18 l6 0 l6 -6 v24 l-6 -6 h-6 Z" fill={COLORS.flame} />
      </Phone>
      <SoundWaves x={88} y={60} />
    </G>
  ),
  用来: () => (
    <G>
      <Backdrop />
      <Phone x={24} y={34} />
      <Arrow x1={62} x2={94} y={60} />
      <G transform="translate(102 42)">
        <Rect x={0} y={6} width={44} height={30} rx={6} fill={INK} />
        <Rect x={10} y={0} width={14} height={8} rx={2} fill={INK} />
        <Circle cx={22} cy={21} r={10} fill={COLORS.sky} stroke="#fff" strokeWidth={3} />
      </G>
    </G>
  ),
  用于: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Rect x={30} y={34} width={100} height={70} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M74 14 h12 v10 h10 v12 h-10 v10 h-12 v-10 h-10 v-12 h10 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={44} y={52} width={44} height={30} rx={3} fill={INK} />
      <Path d="M48 68 h8 l4 -8 l6 16 l4 -8 h14" stroke={COLORS.jade} strokeWidth={2.4} fill="none" />
      <Rect x={98} y={74} width={20} height={30} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  使用: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Phone x={64} y={22} screen="#fff">
        <Rect x={6} y={10} width={8} height={8} rx={2} fill={COLORS.red} />
        <Rect x={16} y={10} width={8} height={8} rx={2} fill={COLORS.sky} />
        <Rect x={6} y={22} width={8} height={8} rx={2} fill={COLORS.gold} />
        <Rect x={16} y={22} width={8} height={8} rx={2} fill={COLORS.jade} />
      </Phone>
      <Hand x={82} y={86} rotate={-10} />
      <Circle cx={84} cy={50} r={6} fill="none" stroke={COLORS.flame} strokeWidth={2} />
    </G>
  ),
  作用: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Sprout x={38} y={84} size={0.8} />
      <Arrow x1={60} x2={96} y={70} color={COLORS.jade} />
      <Sprout x={122} y={78} size={1.5} />
      <Sparkle x={140} y={22} />
    </G>
  ),
  起到: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={14} y={30} size={80}>
        <RinaArt />
      </Place>
      <G transform="translate(100 70)">
        <Rect x={-26} y={-4} width={52} height={8} rx={3} fill={COLORS.muted} stroke={INK} strokeWidth={1.4} />
        <Rect x={-34} y={-14} width={10} height={28} rx={3} fill={INK} />
        <Rect x={24} y={-14} width={10} height={28} rx={3} fill={INK} />
      </G>
      <Path
        d="M128 30 c-5 -7 -15 -2 -10 7 l10 10 l10 -10 c5 -9 -5 -14 -10 -7 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.4}
      />
      <Path d="M108 40 v-16 m-5 5 l5 -5 l5 5" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  效果: () => (
    <G>
      <Backdrop />
      <Line x1={28} y1={100} x2={136} y2={100} stroke={INK} strokeWidth={2.4} />
      <Rect x={40} y={78} width={26} height={22} fill={COLORS.lineEdge} stroke={INK} strokeWidth={1.6} />
      <Rect x={96} y={36} width={26} height={64} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path d="M58 70 q20 -36 40 -40" stroke={COLORS.red} strokeWidth={2.4} fill="none" strokeDasharray="5 4" />
      <Check x={136} y={28} />
    </G>
  ),
  有效: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Medicine x={56} y={66} />
      <G transform="translate(112 60)">
        <Circle cx={0} cy={0} r={22} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
        <Circle cx={-7} cy={-4} r={2.6} fill={INK} />
        <Circle cx={7} cy={-4} r={2.6} fill={INK} />
        <Path d="M-9 6 q9 9 18 0" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      </G>
      <Check x={134} y={34} r={10} />
    </G>
  ),
  加快: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <G transform="translate(20 46)">
        <Path d="M0 0 l18 14 l-18 14 Z M20 0 l18 14 l-18 14 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      </G>
      <Place x={70} y={22} size={70}>
        <LiArt />
      </Place>
      <G stroke={INK} strokeWidth={3} strokeLinecap="round">
        <Line x1={64} y1={96} x2={40} y2={96} />
        <Line x1={68} y1={84} x2={50} y2={84} />
        <Line x1={146} y1={96} x2={128} y2={96} />
      </G>
    </G>
  ),
  大大: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={22} y={74} width={18} height={18} rx={3} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Arrow x1={48} x2={80} y={70} color={COLORS.jade} />
      <Rect x={90} y={30} width={56} height={62} rx={6} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Sparkle x={140} y={22} color={COLORS.flame} />
    </G>
  ),
  便于: () => (
    <G>
      <Backdrop />
      <G transform="translate(62 46)">
        <Path d="M8 0 q10 -16 20 0" stroke={INK} strokeWidth={3} fill="none" />
        <Rect x={0} y={0} width={36} height={40} rx={8} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
        <Rect x={8} y={14} width={20} height={12} rx={3} fill={COLORS.jadeSoft} stroke={INK} strokeWidth={1.4} />
      </G>
      <Hand x={80} y={38} rotate={180} />
      <Check x={124} y={34} r={10} />
    </G>
  ),
  不光: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Phone x={18} y={34} />
      <Label x={64} y={66} text="=" size={26} />
      <Circle cx={92} cy={60} r={14} fill={COLORS.jade} stroke={INK} strokeWidth={1.6} />
      <Path d="M86 54 q2 10 12 12 l3 -3 l-4 -4 l-3 2 q-3 -2 -5 -5 l2 -3 l-4 -4 Z" fill="#fff" />
      <Label x={114} y={66} text="+" size={24} color={COLORS.red} />
      <G transform="translate(126 48)">
        <Rect x={0} y={4} width={26} height={18} rx={4} fill={INK} />
        <Circle cx={13} cy={13} r={6} fill={COLORS.sky} stroke="#fff" strokeWidth={2} />
      </G>
    </G>
  ),
  不仅: () => (
    <G>
      <Backdrop />
      <Train x={10} y={44} />
      <G stroke={INK} strokeWidth={3} strokeLinecap="round">
        <Line x1={4} y1={54} x2={0} y2={54} />
      </G>
      <Label x={136} y={52} text="+" size={24} color={COLORS.red} />
      <Path d="M126 96 h22 v-14 q0 -6 -6 -6 h-10 q-6 0 -6 6 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Sparkle x={140} y={70} r={5} />
    </G>
  ),
  实际: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Rect
        x={14}
        y={30}
        width={54}
        height={50}
        rx={3}
        fill={COLORS.skySoft}
        stroke={COLORS.sky}
        strokeWidth={2}
        strokeDasharray="4 3"
      />
      <Path d="M24 60 l17 -16 l17 16 v14 h-34 Z" fill="none" stroke={COLORS.sky} strokeWidth={2} />
      <Arrow x1={72} x2={94} y={60} />
      <Path d="M100 64 l24 -22 l24 22" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={104} y={64} width={40} height={30} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={118} y={76} width={12} height={18} fill="#8B5A2B" />
      <Line x1={92} y1={94} x2={156} y2={94} stroke={COLORS.jadeEdge} strokeWidth={4} />
    </G>
  ),
  实际上: () => (
    <G>
      <Backdrop />
      <Rect x={0} y={50} width={160} height={70} rx={0} fill={COLORS.sky} opacity={0.4} />
      <Path d="M66 50 l14 -24 l14 24 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path
        d="M34 50 h92 l-14 50 l-30 10 l-36 -16 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={2}
        strokeDasharray="5 4"
        strokeLinejoin="round"
      />
      <Line x1={0} y1={50} x2={160} y2={50} stroke={COLORS.skyEdge} strokeWidth={2.4} />
    </G>
  ),
  然而: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Circle cx={36} cy={50} r={16} fill={COLORS.gold} stroke={INK} strokeWidth={1.8} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <Line key={a} x1={36} y1={26} x2={36} y2={20} stroke={COLORS.goldEdge} strokeWidth={3} transform={`rotate(${a} 36 50)`} />
      ))}
      <Path d="M60 50 q20 -24 40 0" stroke={COLORS.red} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M94 44 l8 8 l2 -12 Z" fill={COLORS.red} />
      <Path
        d="M108 56 q0 -16 16 -16 q4 -12 18 -6 q14 0 12 14 q6 8 -4 10 h-36 q-8 0 -6 -2 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={1.8}
      />
      <G stroke={COLORS.sky} strokeWidth={3} strokeLinecap="round">
        <Line x1={118} y1={72} x2={114} y2={84} />
        <Line x1={132} y1={72} x2={128} y2={84} />
        <Line x1={146} y1={72} x2={142} y2={84} />
      </G>
    </G>
  ),
  调查: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={44} y={18} width={64} height={88} rx={6} fill="#C8763A" stroke={INK} strokeWidth={2} />
      <Rect x={50} y={28} width={52} height={72} rx={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Rect x={64} y={12} width={24} height={12} rx={3} fill={COLORS.muted} stroke={INK} strokeWidth={1.4} />
      {[40, 58, 76].map((y, i) => (
        <G key={y}>
          <Rect x={56} y={y} width={10} height={10} rx={2} fill="#fff" stroke={INK} strokeWidth={1.4} />
          {i < 2 && <Path d={`M58 ${y + 5} l3 3 l5 -7`} stroke={COLORS.jade} strokeWidth={2.4} fill="none" />}
          <Line x1={72} y1={y + 5} x2={96} y2={y + 5} stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
        </G>
      ))}
      <G transform="translate(124 84) rotate(30)">
        <Rect x={-4} y={-34} width={8} height={34} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
        <Path d="M-4 0 l4 8 l4 -8 Z" fill={INK} />
      </G>
    </G>
  ),
  倍: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Apple x={24} y={60} r={10} />
      <Apple x={46} y={60} r={10} />
      <Label x={72} y={66} text="×2" size={18} color={COLORS.red} />
      <Apple x={102} y={48} r={10} />
      <Apple x={126} y={48} r={10} />
      <Apple x={102} y={76} r={10} />
      <Apple x={126} y={76} r={10} />
    </G>
  ),
  量: () => (
    <G>
      <Backdrop />
      <Path d="M56 24 h48 l-4 80 h-40 Z" fill="#fff" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <Path d="M58 58 h44 l-2 46 h-40 Z" fill={COLORS.sky} opacity={0.6} />
      {[40, 58, 76, 94].map((y) => (
        <Line key={y} x1={104} y1={y} x2={92} y2={y} stroke={INK} strokeWidth={2} />
      ))}
      <Path d="M114 58 h16" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Path d="M116 52 l-6 6 l6 6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  获取: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <G transform="translate(18 34)">
        <Rect x={0} y={0} width={50} height={40} rx={3} fill="#fff" stroke={INK} strokeWidth={1.8} />
        <Rect x={6} y={6} width={18} height={14} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.2} />
        {[8, 14, 20].map((y) => (
          <Line key={y} x1={28} y1={y} x2={44} y2={y} stroke={COLORS.lineEdge} strokeWidth={2.4} />
        ))}
        <Line x1={6} y1={28} x2={44} y2={28} stroke={COLORS.lineEdge} strokeWidth={2.4} />
        <Line x1={6} y1={34} x2={36} y2={34} stroke={COLORS.lineEdge} strokeWidth={2.4} />
      </G>
      <Arrow x1={74} x2={100} y={54} color={COLORS.jade} />
      <Phone x={108} y={30} screen="#fff">
        <Path d="M15 14 v14 m-6 -6 l6 6 l6 -6" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
      </Phone>
    </G>
  ),
};
