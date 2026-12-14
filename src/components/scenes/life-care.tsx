import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { LIFE_CARE_WORDS } from '../../content/vocab/life-care';
import { COLORS, FONT } from '../../theme';
import { INK } from '../sceneKit';
import { Box, Worker } from './tracks';

/** Label writes a short line of hanzi or digits inside a picture. */
function Label(props: { x: number; y: number; text: string; size?: number; fill?: string }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 14}
      fontWeight="900"
      fill={props.fill ?? INK}
      textAnchor="middle"
      fontFamily={FONT.hanzi}
    >
      {props.text}
    </SvgText>
  );
}

/** Capsule draws a two-tone capsule lying at an angle around its centre. */
function Capsule(props: { cx: number; cy: number; rotate: number; tint: string }) {
  return (
    <G transform={`rotate(${props.rotate} ${props.cx} ${props.cy})`}>
      <Rect x={props.cx - 24} y={props.cy - 9} width={48} height={18} rx={9} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d={`M${props.cx - 15} ${props.cy - 9} h15 v18 h-15 a9 9 0 0 1 0 -18 Z`} fill={props.tint} />
      <Rect x={props.cx - 24} y={props.cy - 9} width={48} height={18} rx={9} fill="none" stroke={INK} strokeWidth={2} />
      <Path d={`M${props.cx} ${props.cy - 9} v18`} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Cross draws a plain medical cross centred on a point. */
function Cross(props: { cx: number; cy: number; size: number; fill: string }) {
  const s = props.size;
  return (
    <Path
      d={`M${props.cx - s / 6} ${props.cy - s / 2} h${s / 3} v${s / 3} h${s / 3} v${s / 3} h${-s / 3} v${s / 3} h${-s / 3} v${-s / 3} h${-s / 3} v${-s / 3} h${s / 3} Z`}
      fill={props.fill}
    />
  );
}

/** LIFE_CARE_SCENES draws every scene word of the Health district after the pharmacy. */
export const LIFE_CARE_SCENES: Record<Exclude<keyof typeof LIFE_CARE_WORDS, '有效期'>, () => ReactNode> = {
  缴费: () => (
    <G>
      <Box fill="#EAF0F7" />
      <Rect x={22} y={18} width={116} height={30} rx={4} fill="#2E6DB4" stroke={INK} strokeWidth={2} />
      <Label x={80} y={39} text="缴费" size={17} fill="#fff" />
      <Rect x={30} y={48} width={100} height={56} fill="#F4F6F9" stroke={INK} strokeWidth={2} />
      <Rect x={44} y={58} width={72} height={26} rx={3} fill="#fff" stroke={COLORS.muted} strokeWidth={1.6} />
      <Label x={80} y={77} text="¥86.00" size={13} />
      <Path d="M30 104 h100" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  化验: () => (
    <G>
      <Box fill="#EEF3F8" />
      <Rect x={26} y={88} width={108} height={12} rx={3} fill="#8A97AB" stroke={INK} strokeWidth={2} />
      {[46, 70, 94].map((x, i) => (
        <G key={x}>
          <Rect x={x} y={30} width={16} height={58} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
          <Rect x={x + 2} y={54 + i * 6} width={12} height={32 - i * 6} rx={6} fill={['#E5534B', '#F4C95D', '#5AA9E6'][i]} />
          <Rect x={x - 2} y={26} width={20} height={8} rx={2} fill="#4A5366" />
        </G>
      ))}
      <Rect x={118} y={36} width={22} height={30} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M122 44 h14 M122 51 h14 M122 58 h9" stroke={COLORS.muted} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  药房: () => (
    <G>
      <Box fill="#E9F5EE" />
      <Rect x={20} y={16} width={120} height={88} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      {[34, 58, 82].map((y) => (
        <Path key={y} d={`M20 ${y + 14} h120`} stroke={INK} strokeWidth={2} />
      ))}
      {[30, 52, 74, 96, 118].map((x, i) => (
        <Rect key={x} x={x} y={30} width={14} height={18} rx={2} fill={['#5AA9E6', '#E5534B', '#F4C95D', '#7BC67E', '#B38BD9'][i]} stroke={INK} strokeWidth={1.4} />
      ))}
      {[34, 60, 88, 112].map((x, i) => (
        <Rect key={x} x={x} y={56} width={16} height={16} rx={2} fill={['#F4C95D', '#7BC67E', '#5AA9E6', '#E5534B'][i]} stroke={INK} strokeWidth={1.4} />
      ))}
      <Rect x={20} y={82} width={120} height={22} fill="#1E9E5A" stroke={INK} strokeWidth={2} />
      <Cross cx={80} cy={93} size={16} fill="#fff" />
    </G>
  ),
  虾: () => (
    <G>
      <Box fill="#FFF1E8" />
      <Path
        d="M44 76 q-6 -36 30 -44 q34 -6 46 22 q-12 -10 -28 -6 q-22 6 -20 30 q-14 4 -28 -2 Z"
        fill="#F0855E"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M62 44 q4 12 0 26 M78 36 q6 14 2 30 M94 38 q4 10 0 20" stroke={INK} strokeWidth={1.6} fill="none" />
      <Path d="M44 76 l-14 8 l6 -14 Z" fill="#F0855E" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={110} cy={48} r={2.4} fill={INK} />
      <Path d="M118 46 q16 -12 26 -6 M116 52 q18 -4 24 6" stroke={INK} strokeWidth={1.6} fill="none" strokeLinecap="round" />
    </G>
  ),
  创可贴: () => (
    <G>
      <Box fill="#F3EEE8" />
      <G transform="rotate(-18 80 60)">
        <Rect x={28} y={44} width={104} height={32} rx={16} fill="#E8B98C" stroke={INK} strokeWidth={2} />
        <Rect x={62} y={46} width={36} height={28} rx={4} fill="#F7E3CC" stroke={INK} strokeWidth={1.6} />
        {[40, 48, 112, 120].map((x) => (
          <G key={x}>
            <Circle cx={x} cy={54} r={1.6} fill={INK} opacity={0.5} />
            <Circle cx={x} cy={66} r={1.6} fill={INK} opacity={0.5} />
          </G>
        ))}
      </G>
    </G>
  ),
  药箱: () => (
    <G>
      <Box fill="#EEF2F6" />
      <Path d="M62 34 v-10 h36 v10" stroke={INK} strokeWidth={3} fill="none" />
      <Rect x={28} y={34} width={104} height={70} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={28} y={34} width={104} height={14} rx={6} fill="#D9DEE6" stroke={INK} strokeWidth={2} />
      <Cross cx={80} cy={76} size={34} fill={COLORS.red} />
    </G>
  ),
  胶囊: () => (
    <G>
      <Box fill="#EAF2FB" />
      <Capsule cx={56} cy={52} rotate={-24} tint="#2E6DB4" />
      <Capsule cx={104} cy={72} rotate={16} tint="#E5534B" />
      <Capsule cx={70} cy={92} rotate={-6} tint="#F4C95D" />
    </G>
  ),
  温水: () => (
    <G>
      <Box fill="#EDF4F8" />
      <Path d="M52 38 h56 l-6 66 h-44 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M55 58 h50 l-4 46 h-42 Z" fill="#BFE0F2" />
      <Path d="M52 38 h56 l-6 66 h-44 Z" fill="none" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M68 30 q-6 -8 0 -14 q6 -6 0 -12 M82 30 q-6 -8 0 -14 q6 -6 0 -12 M96 30 q-6 -8 0 -14 q6 -6 0 -12" stroke="#E0A458" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Rect x={118} y={44} width={12} height={46} rx={6} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={121} y={66} width={6} height={22} rx={3} fill="#E0A458" />
      <Circle cx={124} cy={92} r={6} fill="#E0A458" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  孕妇: () => (
    <G>
      <Box fill="#F4EEF6" />
      <Circle cx={74} cy={26} r={12} fill="#E2A97E" stroke={INK} strokeWidth={2} />
      <Path d="M62 24 q2 -14 14 -14 q10 0 12 10 q-8 -4 -14 2 q-6 -6 -12 2 Z" fill={INK} />
      <Circle cx={62} cy={20} r={6} fill={INK} />
      <Path
        d="M62 40 q12 -4 22 0 q4 10 6 20 q22 8 18 28 q-2 10 -10 12 h-36 q-6 -30 0 -60 Z"
        fill="#9C7BB8"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M70 54 q14 10 26 14" stroke="#E2A97E" strokeWidth={6} strokeLinecap="round" fill="none" />
      <Path d="M66 100 v10 M86 100 v10" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
};
