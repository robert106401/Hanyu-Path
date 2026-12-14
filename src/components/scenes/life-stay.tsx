import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { LIFE_STAY_WORDS } from '../../content/vocab/life-stay';
import { COLORS, FONT } from '../../theme';
import { INK } from '../sceneKit';
import { Box } from './tracks';

/** Label writes a short line of hanzi or digits inside a picture. */
function Label(props: { x: number; y: number; text: string; size?: number; fill?: string }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 14} fontWeight="900" fill={props.fill ?? INK} textAnchor="middle" fontFamily={FONT.hanzi}>
      {props.text}
    </SvgText>
  );
}

/** Wrench draws a plain spanner lying at an angle, the sign for "repair". */
function Wrench(props: { x: number; y: number; rotate: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) rotate(${props.rotate})`}>
      <Rect x={-4} y={-2} width={8} height={40} rx={3} fill="#8A94A6" stroke={INK} strokeWidth={2} />
      <Path d="M-11 -12 a12 12 0 1 0 22 0 l-5 -2 v8 h-12 v-8 Z" fill="#8A94A6" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    </G>
  );
}

/** LIFE_STAY_SCENES draws the scene words of the stay district's repair, rent and neighbour scenes. */
export const LIFE_STAY_SCENES: Record<keyof typeof LIFE_STAY_WORDS, () => ReactNode> = {
  报修: () => (
    <G>
      <Box fill="#EAF0F7" />
      <Rect x={30} y={12} width={58} height={96} rx={10} fill="#1E2430" stroke={INK} strokeWidth={2} />
      <Rect x={35} y={22} width={48} height={76} rx={4} fill="#F4F6F9" />
      <Rect x={35} y={22} width={48} height={16} rx={4} fill="#2E6DB4" />
      <Label x={59} y={35} text="报修" size={11} fill="#fff" />
      <Path d="M41 50 h36 M41 60 h36 M41 70 h22" stroke="#B8C2D0" strokeWidth={3} strokeLinecap="round" />
      <Rect x={41} y={80} width={36} height={11} rx={5} fill={COLORS.red} />
      <Wrench x={116} y={50} rotate={35} />
    </G>
  ),
  看房: () => (
    <G>
      <Box fill="#F3EFE7" />
      <Rect x={20} y={20} width={80} height={86} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={30} y={30} width={28} height={24} fill="#C9E2F2" stroke={INK} strokeWidth={1.6} />
      <Path d="M44 30 v24 M30 42 h28" stroke={INK} strokeWidth={1.4} />
      <Rect x={66} y={66} width={24} height={40} fill="#B98A5A" stroke={INK} strokeWidth={1.6} />
      <Rect x={28} y={78} width={30} height={14} rx={3} fill="#7C8FA8" stroke={INK} strokeWidth={1.6} />
      <Circle cx={124} cy={58} r={16} fill="none" stroke={INK} strokeWidth={5} />
      <Circle cx={124} cy={58} r={16} fill="#fff" opacity={0.35} />
      <Path d="M112 70 l-14 14" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </G>
  ),
  押一付三: () => (
    <G>
      <Box fill="#F2EEF7" />
      <Rect x={14} y={30} width={30} height={34} rx={4} fill="#5B4B8A" stroke={INK} strokeWidth={2} />
      <Label x={29} y={53} text="1" size={18} fill="#fff" />
      <Label x={29} y={82} text="押" size={14} />
      <Path d="M52 47 h10" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M57 42 v10" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Rect x={70 + i * 28} y={30} width={24} height={34} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
          <Rect x={70 + i * 28} y={30} width={24} height={9} rx={3} fill={COLORS.red} />
          <Label x={82 + i * 28} y={58} text={`${i + 1}`} size={13} />
        </G>
      ))}
      <Label x={110} y={82} text="付" size={14} />
      <Path d="M70 94 h80" stroke="#1E9E5A" strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
};
