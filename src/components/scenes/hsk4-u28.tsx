import type { ReactNode } from 'react';
import { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK4_U28_WORDS } from '../../content/vocab/hsk4-u28';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt, WangArt } from '../characters';
import { Hand, INK, Place, Sparkle } from '../sceneKit';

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

/** Cross draws a red X in a circle. */
function Cross(props: { x: number; y: number; r?: number }) {
  const r = props.r ?? 12;
  const d = r * 0.4;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={r} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Path d={`M${-d} ${-d} L${d} ${d} M${d} ${-d} L${-d} ${d}`} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    </G>
  );
}

/** Desk draws a table top across the lower part of the picture. */
function Desk() {
  return <Rect x={6} y={92} width={148} height={12} rx={3} fill="#8B5A2B" stroke={INK} strokeWidth={1.8} />;
}

/** Face draws a round face; mood picks the expression. */
function Face(props: { x: number; y: number; mood: 'happy' | 'nervous' }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Circle cx={0} cy={0} r={30} fill={COLORS.gold} stroke={INK} strokeWidth={2.4} />
      <Circle cx={-10} cy={-6} r={3.4} fill={INK} />
      <Circle cx={10} cy={-6} r={3.4} fill={INK} />
      {props.mood === 'happy' ? (
        <Path d="M-12 8 q12 12 24 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      ) : (
        <Path d="M-12 12 q4 -4 8 0 q4 4 8 0 q4 -4 8 0" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      )}
    </G>
  );
}

/** Paper draws a sheet with text lines. */
function Paper(props: { x: number; y: number; w?: number; h?: number }) {
  const w = props.w ?? 56;
  const h = props.h ?? 70;
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={w} height={h} rx={3} fill="#fff" stroke={INK} strokeWidth={1.8} />
      {Array.from({ length: Math.floor((h - 10) / 12) }, (_, i) => (
        <Line
          key={i}
          x1={8}
          y1={12 + i * 12}
          x2={w - 8 - (i % 2) * 10}
          y2={12 + i * 12}
          stroke={COLORS.lineEdge}
          strokeWidth={2.6}
        />
      ))}
    </G>
  );
}

/** Star draws a five-pointed star, filled or outlined. */
function Star(props: { x: number; y: number; filled: boolean }) {
  return (
    <Path
      d={`M${props.x} ${props.y - 11} l3.4 7 l7.6 1 l-5.6 5.3 l1.4 7.6 l-6.8 -3.6 l-6.8 3.6 l1.4 -7.6 l-5.6 -5.3 l7.6 -1 Z`}
      fill={props.filled ? COLORS.gold : '#fff'}
      stroke={INK}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
  );
}

/** HSK4_U28_SCENES draws every word of HSK 4 unit 28 (the job interview). */
export const HSK4_U28_SCENES: Record<keyof typeof HSK4_U28_WORDS, () => ReactNode> = {
  面试: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={6} y={22} size={76}>
        <RinaArt />
      </Place>
      <Place x={80} y={20} size={76} flip>
        <WangArt />
      </Place>
      <Desk />
      <Rect x={64} y={82} width={28} height={12} rx={2} fill="#fff" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  对方: () => (
    <G>
      <Backdrop />
      <Place x={4} y={30} size={70}>
        <RinaArt />
      </Place>
      <Place x={86} y={30} size={70} flip>
        <LiArt />
      </Place>
      <Path d="M64 52 h32" stroke={COLORS.red} strokeWidth={3} strokeDasharray="5 4" />
      <Path d="M92 46 l8 6 l-8 6 Z" fill={COLORS.red} />
      <Path d="M68 46 l-8 6 l8 6 Z" fill={COLORS.red} />
    </G>
  ),
  谈: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={40} size={66}>
        <WangArt />
      </Place>
      <Place x={90} y={40} size={66} flip>
        <RinaArt />
      </Place>
      <Path
        d="M20 14 h50 q8 0 8 8 v12 q0 8 -8 8 h-30 l-10 8 v-8 h-10 q-8 0 -8 -8 v-12 q0 -8 8 -8 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={1.6}
      />
      <Path
        d="M90 22 h50 q8 0 8 8 v12 q0 8 -8 8 h-10 v8 l-10 -8 h-30 q-8 0 -8 -8 v-12 q0 -8 8 -8 Z"
        fill={COLORS.sky}
        stroke={INK}
        strokeWidth={1.6}
      />
      <Path d="M28 28 h34 M98 36 h34" stroke={COLORS.lineEdge} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  准: () => (
    <G>
      <Backdrop />
      <Rect x={68} y={10} width={24} height={100} rx={8} fill={COLORS.muted} stroke={INK} strokeWidth={1.8} />
      <Circle cx={80} cy={60} r={30} fill="#fff" stroke={INK} strokeWidth={3} />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
        <Line
          key={a}
          x1={80}
          y1={34}
          x2={80}
          y2={a % 90 === 0 ? 40 : 37}
          stroke={INK}
          strokeWidth={2}
          transform={`rotate(${a} 80 60)`}
        />
      ))}
      <Path d="M80 60 v-20 M80 60 l14 0" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Check x={124} y={30} r={11} />
    </G>
  ),
  估计: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={6} y={34} size={78}>
        <LiArt />
      </Place>
      <Circle cx={86} cy={42} r={4} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M94 40 q-6 -26 22 -26 q26 -2 30 18 q4 20 -20 20 q-26 4 -32 -12 Z" fill="#fff" stroke={INK} strokeWidth={1.8} />
      <Label x={120} y={38} text="≈ 1h" size={16} color={COLORS.sky} />
    </G>
  ),
  仔细: () => (
    <G>
      <Backdrop />
      <Paper x={30} y={20} w={64} h={80} />
      <Circle cx={92} cy={56} r={22} fill="#fff" fillOpacity={0.5} stroke={INK} strokeWidth={4} />
      <Line x1={108} y1={72} x2={132} y2={98} stroke="#8B5A2B" strokeWidth={9} strokeLinecap="round" />
      <Path d="M80 56 h24" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  细心: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={4} y={32} size={80}>
        <RinaArt />
      </Place>
      <Paper x={88} y={20} w={56} h={76} />
      <Check x={136} y={30} r={9} />
      <Check x={136} y={56} r={9} />
      <Check x={136} y={82} r={9} />
    </G>
  ),
  粗心: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Paper x={40} y={18} w={64} h={84} />
      <Cross x={110} y={34} r={10} />
      <Cross x={110} y={72} r={10} />
      <Path d="M40 96 q-14 10 -4 18 q14 4 24 -6 Z" fill={COLORS.sky} opacity={0.8} />
      <Path d="M48 30 l40 50" stroke={COLORS.red} strokeWidth={2.4} />
    </G>
  ),
  真正: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={4} y={34} size={72}>
        <RinaArt />
      </Place>
      <Place x={84} y={34} size={72} flip>
        <LiArt />
      </Place>
      <Path
        d="M80 40 c-8 -11 -24 -3 -16 11 l16 16 l16 -16 c8 -14 -8 -22 -16 -11 Z"
        fill={COLORS.red}
        stroke={INK}
        strokeWidth={1.8}
      />
      <Sparkle x={58} y={22} />
      <Sparkle x={104} y={20} r={5} />
    </G>
  ),
  肯定: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Check x={58} y={58} r={32} />
      <G transform="translate(118 62)">
        <Rect x={-18} y={-4} width={26} height={30} rx={6} fill="#F1C9A5" stroke={INK} strokeWidth={1.8} />
        <Rect x={-8} y={-30} width={10} height={30} rx={5} fill="#F1C9A5" stroke={INK} strokeWidth={1.8} />
        <Rect x={8} y={0} width={10} height={24} rx={3} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      </G>
    </G>
  ),
  确实: () => (
    <G>
      <Backdrop />
      <Paper x={34} y={16} w={70} h={88} />
      <G transform="translate(106 76) rotate(-12)">
        <Circle cx={0} cy={0} r={22} fill="none" stroke={COLORS.red} strokeWidth={4} />
        <Circle cx={0} cy={0} r={15} fill="none" stroke={COLORS.red} strokeWidth={2} />
        <Label x={0} y={5} text="OK" size={13} color={COLORS.red} />
      </G>
    </G>
  ),
  实在: () => (
    <G>
      <Backdrop color={COLORS.skySoft} />
      <Face x={72} y={62} mood="nervous" />
      <Path
        d="M108 36 q6 10 0 14 q-6 -4 0 -14 Z M118 54 q5 8 0 11 q-5 -3 0 -11 Z"
        fill={COLORS.sky}
        stroke={INK}
        strokeWidth={1.2}
      />
      <Path d="M30 30 l6 6 M26 44 l8 2 M40 22 l2 8" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  完全: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={28} y={36} width={96} height={48} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
      <Rect x={124} y={50} width={8} height={20} rx={2} fill={INK} />
      {[0, 1, 2, 3].map((i) => (
        <Rect key={i} x={34 + i * 22} y={42} width={18} height={36} rx={3} fill={COLORS.jade} />
      ))}
      <Label x={78} y={106} text="100%" size={16} color={COLORS.jadeEdge} />
    </G>
  ),
  十分: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      {[24, 52, 80, 108, 136].map((x) => (
        <Star key={x} x={x} y={56} filled />
      ))}
      <Face x={80} y={98} mood="happy" />
    </G>
  ),
  稍: () => (
    <G>
      <Backdrop />
      <Hand x={56} y={66} rotate={90} />
      <Hand x={104} y={66} rotate={-90} />
      <Path d="M72 44 h16" stroke={COLORS.red} strokeWidth={3} strokeLinecap="round" />
      <Path d="M72 38 v12 M88 38 v12" stroke={COLORS.red} strokeWidth={2.4} />
    </G>
  ),
  稍微: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Rect x={20} y={56} width={120} height={8} rx={4} fill={COLORS.lineEdge} stroke={INK} strokeWidth={1.4} />
      <Rect x={20} y={56} width={52} height={8} rx={4} fill={COLORS.sky} />
      <Circle cx={56} cy={60} r={9} fill="#fff" stroke={INK} strokeWidth={1.6} opacity={0.5} />
      <Circle cx={72} cy={60} r={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M54 40 h14 M64 34 l6 6 l-6 6" stroke={COLORS.red} strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </G>
  ),
  更加: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Line x1={22} y1={104} x2={138} y2={104} stroke={INK} strokeWidth={2.4} />
      <Rect x={34} y={64} width={28} height={40} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Rect x={96} y={24} width={28} height={80} fill={COLORS.sky} stroke={INK} strokeWidth={1.6} />
      <Label x={79} y={56} text="+" size={28} color={COLORS.red} />
      <Path d="M110 18 v-10 m-5 5 l5 -5 l5 5" stroke={COLORS.red} strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </G>
  ),
  是否: () => (
    <G>
      <Backdrop />
      <Check x={50} y={62} r={22} />
      <Label x={80} y={72} text="/" size={30} />
      <Cross x={110} y={62} r={22} />
      <Label x={80} y={30} text="?" size={26} color={COLORS.flame} />
    </G>
  ),
  能否: () => (
    <G>
      <Backdrop color={COLORS.goldSoft} />
      <Place x={20} y={30} size={80}>
        <RinaArt />
      </Place>
      <Hand x={104} y={46} rotate={-10} />
      <Label x={128} y={44} text="?" size={30} color={COLORS.sky} />
    </G>
  ),
  答应: () => (
    <G>
      <Backdrop color={COLORS.jadeSoft} />
      <Place x={10} y={30} size={80}>
        <WangArt />
      </Place>
      <Path
        d="M92 20 h48 q8 0 8 8 v16 q0 8 -8 8 h-30 l-12 10 v-10 h-6 q-8 0 -8 -8 v-16 q0 -8 8 -8 Z"
        fill="#fff"
        stroke={INK}
        strokeWidth={1.6}
      />
      <Label x={118} y={43} text="OK" size={18} color={COLORS.jadeEdge} />
      <Path d="M48 100 q8 -6 0 -12" stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  拒绝: () => (
    <G>
      <Backdrop color={COLORS.redSoft} />
      <Place x={8} y={30} size={80}>
        <LiArt />
      </Place>
      <G transform="translate(116 58) scale(1.8)">
        <Hand x={0} y={0} />
      </G>
      <Cross x={134} y={24} r={11} />
    </G>
  ),
};
