import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { TRACK_WORDS } from '../../content/vocab/tracks';
import { COLORS, FONT } from '../../theme';
import { Bowl, INK, Sparkle } from '../sceneKit';

/** Box fills the picture with one background colour. */
export function Box(props: { fill: string }) {
  return <Rect x={0} y={0} width={160} height={120} rx={14} fill={props.fill} />;
}

/** HalalMark draws a round green halal badge with 清真 written on it. */
export function HalalMark(props: { x: number; y: number; r: number }) {
  return (
    <G>
      <Circle cx={props.x} cy={props.y} r={props.r} fill="#1E9E5A" stroke={INK} strokeWidth={2} />
      <Circle cx={props.x} cy={props.y} r={props.r - 5} fill="none" stroke="#fff" strokeWidth={1.6} />
      <SvgText
        x={props.x}
        y={props.y + props.r * 0.28}
        fontSize={props.r * 0.72}
        fontWeight="900"
        fill="#fff"
        textAnchor="middle"
        fontFamily={FONT.hanzi}
      >
        清真
      </SvgText>
    </G>
  );
}

/** Meat draws a cut of meat in the given colour, with a bone when asked. */
function Meat(props: { x: number; y: number; fill: string; bone?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {props.bone && <Path d="M44 10 l22 -14 a6 6 0 1 1 6 8 a6 6 0 1 1 -4 8 l-20 12" fill="#fff" stroke={INK} strokeWidth={2} />}
      <Path d="M0 24 q4 -26 30 -24 q26 2 22 26 q-4 22 -28 20 q-26 -2 -24 -22 Z" fill={props.fill} stroke={INK} strokeWidth={2} />
      <Path d="M12 20 q14 -10 28 2" stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} strokeLinecap="round" />
    </G>
  );
}

/** Animal draws a small round head of a farm animal beside the meat it gives. */
function Animal(props: { x: number; y: number; kind: 'cow' | 'chicken' | 'pig' | 'sheep' }) {
  const face = { cow: '#F4EDE4', chicken: '#FFFFFF', pig: '#F7B6C2', sheep: '#F4EDE4' }[props.kind];
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      {props.kind === 'cow' && <Path d="M-16 -14 l-8 -8 M16 -14 l8 -8" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
      {props.kind === 'chicken' && <Path d="M-6 -18 q6 -10 12 0 q4 -8 8 2" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />}
      {props.kind === 'sheep' && <Circle cx={0} cy={-14} r={12} fill="#fff" stroke={INK} strokeWidth={1.6} />}
      {props.kind === 'pig' && <Path d="M-16 -12 l-4 -10 l10 4 M16 -12 l4 -10 l-10 4" fill={face} stroke={INK} strokeWidth={1.6} />}
      <Circle cx={0} cy={0} r={18} fill={face} stroke={INK} strokeWidth={2} />
      <Circle cx={-6} cy={-3} r={2} fill={INK} />
      <Circle cx={6} cy={-3} r={2} fill={INK} />
      {props.kind === 'pig' && <Rect x={-7} y={3} width={14} height={9} rx={4} fill="#EE8FA2" stroke={INK} strokeWidth={1.4} />}
      {props.kind === 'chicken' && <Path d="M-4 4 l4 6 l4 -6 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.2} />}
      {(props.kind === 'cow' || props.kind === 'sheep') && <Path d="M-5 8 q5 4 10 0" stroke={INK} strokeWidth={1.6} fill="none" />}
    </G>
  );
}

/** Worker draws a person from the chest up, with an optional headscarf, cap or apron. */
export function Worker(props: { x: number; y: number; shirt: string; scarf?: string; peci?: boolean; apron?: boolean; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-26 56 q0 -32 26 -32 q26 0 26 32 Z" fill={props.shirt} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {props.apron && <Path d="M-12 30 h24 v26 h-24 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />}
      {props.scarf && <Path d="M-18 6 q0 -26 18 -26 q18 0 18 26 q0 18 -18 22 q-18 -4 -18 -22 Z" fill={props.scarf} stroke={INK} strokeWidth={2} />}
      <Circle cx={0} cy={4} r={13} fill="#E2A97E" stroke={INK} strokeWidth={2} />
      {!props.scarf && !props.peci && <Path d="M-13 2 q2 -15 13 -15 q11 0 13 15 q-6 -7 -13 -7 q-7 0 -13 7 Z" fill={INK} />}
      {props.peci && <Rect x={-12} y={-14} width={24} height={10} rx={3} fill="#2B2A35" />}
      <Circle cx={-4.5} cy={5} r={1.5} fill={INK} />
      <Circle cx={4.5} cy={5} r={1.5} fill={INK} />
      <Path d="M-3.5 10 q3.5 3 7 0" stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** TRACK_SCENES draws every word the life and work lines teach. */
export const TRACK_SCENES: Record<keyof typeof TRACK_WORDS, () => ReactNode> = {
  牛肉: () => (
    <G>
      <Box fill="#FCEBDD" />
      <Animal x={42} y={52} kind="cow" />
      <Meat x={80} y={44} fill="#C8463C" />
    </G>
  ),
  鸡肉: () => (
    <G>
      <Box fill="#FFF4D6" />
      <Animal x={42} y={56} kind="chicken" />
      <Meat x={80} y={46} fill="#F2B880" bone />
    </G>
  ),
  羊肉: () => (
    <G>
      <Box fill="#EEF4E6" />
      <Animal x={42} y={56} kind="sheep" />
      <Meat x={80} y={46} fill="#B9473F" bone />
    </G>
  ),
  清真: () => (
    <G>
      <Box fill="#E2F5EA" />
      <Rect x={28} y={18} width={104} height={86} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M28 40 h104" stroke={INK} strokeWidth={2} />
      <Path d="M50 30 h60" stroke="#1E9E5A" strokeWidth={6} strokeLinecap="round" />
      <HalalMark x={80} y={72} r={24} />
      <Sparkle x={128} y={20} r={7} />
    </G>
  ),
  猪肉: () => (
    <G>
      <Box fill="#FDE8EC" />
      <Animal x={42} y={56} kind="pig" />
      <Meat x={80} y={44} fill="#F29AA8" />
    </G>
  ),
  穆斯林: () => (
    <G>
      <Box fill="#E6F1FB" />
      <Path d="M114 30 a14 14 0 1 0 10 22 a11 11 0 1 1 -10 -22 Z" fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Worker x={56} y={56} shirt="#2E86DE" peci />
      <Worker x={102} y={60} shirt="#E5534B" scarf="#2DB36B" scale={0.9} />
    </G>
  ),
  服务员: () => (
    <G>
      <Box fill="#FFF1E0" />
      <Worker x={64} y={58} shirt="#D9822B" apron />
      <Bowl x={92} y={46} chopsticks />
      <Path d="M88 70 h72" stroke={INK} strokeWidth={0} />
    </G>
  ),
  助理: () => (
    <G>
      <Box fill="#EAF0FA" />
      <Worker x={58} y={58} shirt="#3C4A6B" scarf="#7A5AC8" />
      <Rect x={88} y={40} width={44} height={56} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M96 54 h28 M96 64 h28 M96 74 h18" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
      <Path d="M100 84 l6 6 l12 -12" stroke="#1E9E5A" strokeWidth={3.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  黛薇: () => (
    <G>
      <Box fill="#F1EAFB" />
      <Worker x={80} y={58} shirt="#3C4A6B" scarf="#7A5AC8" scale={1.1} />
      <Rect x={60} y={96} width={40} height={14} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <SvgText x={80} y={107} fontSize={10} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        黛薇
      </SvgText>
    </G>
  ),
};
