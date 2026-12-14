import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WORK_A_WORDS } from '../../content/vocab/work-a';
import { COLORS, FONT } from '../../theme';
import { INK } from '../sceneKit';
import { Backdrop } from './hsk4-work-kit';

/** NAVY is the work line's colour, used for headers and the office's accents. */
const NAVY = '#3D5A99';
const SKIN = '#D9A27A';

/** Label draws small Latin text, for numbers and marks on papers and screens. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 11} fontWeight="800" fill={props.color ?? INK} textAnchor={props.anchor ?? 'middle'} fontFamily={FONT.ui}>
      {props.text}
    </SvgText>
  );
}

/** Lines draws grey text lines inside a sheet, the last one shorter. */
function Lines(props: { x: number; y: number; w: number; n: number; gap?: number; color?: string }) {
  const gap = props.gap ?? 10;
  return (
    <G>
      {Array.from({ length: props.n }, (_, i) => (
        <Path key={i} d={`M${props.x} ${props.y + i * gap} h${i === props.n - 1 ? props.w * 0.6 : props.w}`} stroke={props.color ?? COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      ))}
    </G>
  );
}

/** Letter draws an email or letter page with a navy header bar; closing lines are drawn by the caller. */
function Letter(props: { children?: ReactNode }) {
  return (
    <G>
      <Rect x={30} y={8} width={100} height={104} rx={5} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={30} y={8} width={100} height={14} rx={5} fill={NAVY} />
      <Circle cx={38} cy={15} r={2} fill="#fff" />
      <Circle cx={45} cy={15} r={2} fill="#fff" />
      <Lines x={40} y={34} w={80} n={3} />
      {props.children}
    </G>
  );
}

/** Bubble draws a speech bubble whose tail points left or right. */
function Bubble(props: { x: number; y: number; w: number; tail: 'left' | 'right'; color: string }) {
  const { x, y, w } = props;
  const tail = props.tail === 'left' ? `M${x + 12} ${y + 30} l-8 12 l18 -12` : `M${x + w - 12} ${y + 30} l8 12 l-18 -12`;
  return (
    <G>
      <Path d={tail} fill="#fff" stroke={props.color} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={x} y={y} width={w} height={32} rx={10} fill="#fff" stroke={props.color} strokeWidth={2} />
    </G>
  );
}

/** WORK_A_SCENES draws every word the work line's role pack A teaches. */
export const WORK_A_SCENES: Record<keyof typeof WORK_A_WORDS, () => ReactNode> = {
  复印机: () => (
    <G>
      <Backdrop color="#ECEFF4" />
      <Rect x={30} y={22} width={100} height={14} rx={3} fill="#C9CFD9" stroke={INK} strokeWidth={2} />
      <Rect x={26} y={36} width={108} height={50} rx={5} fill="#E6E9EF" stroke={INK} strokeWidth={2} />
      <Rect x={96} y={44} width={28} height={12} rx={2} fill="#CFE8C5" stroke={INK} strokeWidth={1.2} />
      <Label x={110} y={53} text="20" size={9} />
      <Circle cx={104} cy={68} r={4} fill="#1E9E5A" stroke={INK} strokeWidth={1.2} />
      <Circle cx={116} cy={68} r={4} fill="#fff" stroke={INK} strokeWidth={1.2} />
      <Rect x={34} y={58} width={52} height={8} rx={2} fill="#B5BCC8" stroke={INK} strokeWidth={1.2} />
      <Rect x={40} y={46} width={40} height={18} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M46 52 h28 M46 58 h20" stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
      <Rect x={30} y={86} width={100} height={20} rx={3} fill="#C9CFD9" stroke={INK} strokeWidth={2} />
      <Path d="M30 96 h100" stroke={INK} strokeWidth={1} opacity={0.4} />
    </G>
  ),
  草稿: () => (
    <G>
      <Backdrop color="#F4F1EA" />
      <Rect x={36} y={10} width={88} height={100} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Lines x={46} y={28} w={68} n={6} gap={12} />
      <Path d="M58 40 q10 -4 20 0 M50 64 l40 0" stroke={COLORS.red} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Path d="M92 50 q8 -6 14 2 q-4 8 -12 4" stroke={COLORS.red} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      <G transform="rotate(35 116 92)">
        <Rect x={110} y={66} width={10} height={40} rx={2} fill="#F2B33D" stroke={INK} strokeWidth={1.6} />
        <Path d="M110 106 l5 10 l5 -10 Z" fill={SKIN} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      </G>
    </G>
  ),
  终稿: () => (
    <G>
      <Backdrop color="#E6F2EC" />
      <Rect x={40} y={14} width={80} height={96} rx={4} fill="#EEF0F4" stroke={INK} strokeWidth={1.6} transform="rotate(-6 80 62)" />
      <Rect x={36} y={10} width={88} height={100} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={36} y={10} width={88} height={14} rx={4} fill={NAVY} />
      <Lines x={46} y={36} w={68} n={5} gap={11} />
      <Circle cx={108} cy={92} r={14} fill="#1E9E5A" stroke={INK} strokeWidth={2} />
      <Path d="M101 92 l5 5 l9 -10" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  纪要: () => (
    <G>
      <Backdrop color="#EAF0FA" />
      <Rect x={28} y={10} width={104} height={100} rx={5} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={28} y={10} width={104} height={14} rx={5} fill={NAVY} />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Circle cx={42} cy={40 + i * 24} r={7} fill={['#9DB5DF', '#F2B33D', '#1E9E5A'][i]} stroke={INK} strokeWidth={1.4} />
          <Path d={`M54 ${40 + i * 24} h40`} stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
          <Rect x={100} y={34 + i * 24} width={24} height={12} rx={3} fill="#F3F6FB" stroke={INK} strokeWidth={1.2} />
          <Label x={112} y={43 + i * 24} text={['Wed', 'Thu', 'Fri'][i]} size={7} />
        </G>
      ))}
    </G>
  ),
  此致: () => (
    <G>
      <Backdrop color="#EEF1F6" />
      <Letter>
        <Rect x={50} y={68} width={34} height={12} rx={3} fill="#FFF1C9" stroke={COLORS.gold} strokeWidth={1.6} />
        <Path d="M56 74 h22" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
        <Path d="M40 92 h24" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
        <Path d="M90 102 h30" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      </Letter>
    </G>
  ),
  敬礼: () => (
    <G>
      <Backdrop color="#EEF1F6" />
      <Letter>
        <Path d="M56 74 h22" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
        <Rect x={34} y={86} width={34} height={12} rx={3} fill="#FFF1C9" stroke={COLORS.gold} strokeWidth={1.6} />
        <Path d="M40 92 h22" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
        <Path d="M90 104 h30" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      </Letter>
    </G>
  ),
  原话: () => (
    <G>
      <Backdrop color="#F1EEF6" />
      <Bubble x={10} y={14} w={66} tail="left" color={NAVY} />
      <Path d="M20 26 h44 M20 34 h30" stroke={NAVY} strokeWidth={2.4} strokeLinecap="round" />
      <Bubble x={84} y={62} w={66} tail="right" color="#1E9E5A" />
      <Path d="M94 74 h44 M94 82 h30" stroke="#1E9E5A" strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M70 58 h20 M70 66 h20" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <Path d="M20 100 h40 M100 30 h40" stroke="#D6CCE0" strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  报价: () => (
    <G>
      <Backdrop color="#EEF3EA" />
      <Rect x={30} y={10} width={100} height={100} rx={5} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={30} y={10} width={100} height={14} rx={5} fill={NAVY} />
      {['200', '4/30', '30%'].map((t, i) => (
        <G key={t}>
          <Path d={`M40 ${42 + i * 20} h44`} stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
          <Label x={120} y={46 + i * 20} text={t} size={10} anchor="end" />
        </G>
      ))}
      <Path d="M40 98 h80" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
};
