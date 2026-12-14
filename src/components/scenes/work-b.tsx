import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WORK_B_WORDS } from '../../content/vocab/work-b';
import { COLORS, FONT } from '../../theme';
import { INK } from '../sceneKit';
import { Backdrop } from './hsk4-work-kit';

const SKIN = '#C98E66';
const SKIN_LIGHT = '#E0AE88';
const SAFETY = '#F2B33D';
const HIVIS = '#F07A2B';
const STEEL = '#8E96A3';

/** Figure draws a calm worker from the chest up; a helmet and a hi-vis stripe mark the factory floor. */
function Figure(props: { x: number; y: number; shirt: string; skin?: string; helmet?: string; vest?: boolean; grey?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-28 58 q0 -34 28 -34 q28 0 28 34 Z" fill={props.shirt} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {props.vest && <Path d="M-22 44 h44 M-24 52 h48" stroke={HIVIS} strokeWidth={3} />}
      <Path d="M-7 25 l7 8 l7 -8" fill="none" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <Circle cx={0} cy={4} r={14} fill={props.skin ?? SKIN} stroke={INK} strokeWidth={2} />
      {props.helmet ? (
        <G>
          <Path d="M-17 0 q0 -19 17 -19 q17 0 17 19 Z" fill={props.helmet} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          <Path d="M-20 0 h40" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
        </G>
      ) : (
        <Path d="M-14 2 q1 -17 14 -17 q13 0 14 17 q-4 -9 -14 -9 q-10 0 -14 9 Z" fill={props.grey ? '#8A8F98' : INK} />
      )}
      <Circle cx={-5} cy={5} r={1.5} fill={INK} />
      <Circle cx={5} cy={5} r={1.5} fill={INK} />
      <Path d="M-4 11 q4 2.5 8 0" stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Label draws small Latin text, for numbers on signs and screens. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 11} fontWeight="800" fill={props.color ?? INK} textAnchor={props.anchor ?? 'middle'} fontFamily={FONT.ui}>
      {props.text}
    </SvgText>
  );
}

/** Machine draws a squat machine tool with a work window and a red stop button. */
function Machine(props: { x: number; y: number; s?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.s ?? 1})`}>
      <Rect x={0} y={0} width={80} height={56} rx={5} fill="#D5DCE4" stroke={INK} strokeWidth={2} />
      <Rect x={8} y={8} width={42} height={30} rx={3} fill="#9FB4C8" stroke={INK} strokeWidth={1.6} />
      <Path d="M16 30 l10 -14 l10 14" stroke="#E7EEF5" strokeWidth={2} fill="none" />
      <Rect x={58} y={8} width={16} height={12} rx={2} fill="#2B2F3A" />
      <Circle cx={66} cy={32} r={6} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={-4} y={56} width={88} height={8} rx={2} fill={STEEL} stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** WORK_B_SCENES draws every word the work line's role pack B teaches. */
export const WORK_B_SCENES: Record<keyof typeof WORK_B_WORDS, () => ReactNode> = {
  阿迪: () => (
    <G>
      <Backdrop color="#E2EEF5" />
      <Path d="M0 98 h160" stroke="#BFD0DC" strokeWidth={2} />
      <Rect x={106} y={46} width={40} height={52} fill="#C9D3DD" stroke={INK} strokeWidth={1.6} />
      <Path d="M106 46 l10 -10 h20 l10 10" fill="#AEB9C5" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Rect x={136} y={14} width={6} height={30} fill={STEEL} stroke={INK} strokeWidth={1.4} />
      <Figure x={62} y={40} shirt="#2D6A8F" helmet="#FFFFFF" vest />
    </G>
  ),
  刘师傅: () => (
    <G>
      <Backdrop color="#EFEBDF" />
      <Path d="M0 98 h160" stroke="#D5CDB6" strokeWidth={2} />
      <Figure x={70} y={40} shirt="#6B5B2E" skin={SKIN_LIGHT} helmet={COLORS.red} />
      <Rect x={104} y={58} width={26} height={34} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={110} y={54} width={14} height={6} rx={2} fill={STEEL} stroke={INK} strokeWidth={1.2} />
      <Path d="M109 70 h16 M109 77 h16 M109 84 h10" stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  护目镜: () => (
    <G>
      <Backdrop color="#E6EEF3" />
      <Path d="M20 62 q-6 -2 -10 6 M140 62 q6 -2 10 6" stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none" />
      <Path d="M20 50 q0 -12 14 -12 h92 q14 0 14 12 v22 q0 14 -16 14 h-24 q-10 0 -14 -10 q-6 -8 -12 0 q-4 10 -14 10 h-24 q-16 0 -16 -14 Z" fill="#CFE6F3" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Path d="M36 50 q10 -6 22 -4 M100 50 q10 -6 22 -4" stroke="#fff" strokeWidth={3} strokeLinecap="round" fill="none" />
      <Path d="M20 50 q0 -12 14 -12 h92 q14 0 14 12" stroke="#3A3F4B" strokeWidth={5} fill="none" />
    </G>
  ),
  劳保鞋: () => (
    <G>
      <Backdrop color="#EFEDE6" />
      <Path d="M0 100 h160" stroke="#D8D3C6" strokeWidth={2} />
      <Path d="M30 96 v-38 q0 -10 10 -10 h22 q6 0 6 8 v10 q22 2 44 10 q20 8 20 20 Z" fill="#3E3A36" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Path d="M28 96 h106" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <Path d="M102 76 q18 4 26 14" stroke={SAFETY} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Path d="M44 58 h18 M44 66 h18 M44 74 h18" stroke="#C9C2B4" strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  警报: () => (
    <G>
      <Backdrop color="#F5EAE6" />
      <Rect x={68} y={84} width={24} height={12} rx={2} fill="#3A3F4B" stroke={INK} strokeWidth={1.6} />
      <Path d="M58 84 v-24 a22 22 0 0 1 44 0 v24 Z" fill={COLORS.red} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Path d="M68 60 a12 12 0 0 1 10 -12" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
      <Path d="M40 50 q-8 14 0 28 M28 42 q-14 22 0 44 M120 50 q8 14 0 28 M132 42 q14 22 0 44" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M50 100 h60" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  工单: () => (
    <G>
      <Backdrop color="#ECEFF4" />
      <Rect x={44} y={10} width={72} height={100} rx={5} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={64} y={6} width={32} height={10} rx={3} fill={STEEL} stroke={INK} strokeWidth={1.4} />
      <Label x={56} y={32} text="No. 0315" size={9} color={COLORS.muted} anchor="start" />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Rect x={54} y={44 + i * 18} width={10} height={10} rx={2} fill={i < 2 ? '#D7F0E2' : '#fff'} stroke={i < 2 ? '#1E9E5A' : COLORS.lineEdge} strokeWidth={1.4} />
          {i < 2 && <Path d={`M56 ${49 + i * 18} l2.5 2.5 l4.5 -5`} stroke="#1E9E5A" strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          <Path d={`M70 ${49 + i * 18} h36`} stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
        </G>
      ))}
      <Path d="M54 100 h30" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  巡检: () => (
    <G>
      <Backdrop color="#1F2A44" />
      <Circle cx={134} cy={22} r={9} fill="#F3E2B8" />
      <Path d="M0 100 h160" stroke="#3B4766" strokeWidth={2} />
      <Rect x={10} y={50} width={36} height={50} fill="#3B4766" stroke={INK} strokeWidth={1.6} />
      <Path d="M72 66 L150 44 L150 96 Z" fill="#F3E2B8" opacity={0.35} />
      <Figure x={56} y={40} shirt="#2D6A8F" helmet="#FFFFFF" vest />
      <Rect x={70} y={60} width={10} height={14} rx={2} fill="#3A3F4B" stroke={INK} strokeWidth={1.4} />
      <Path d="M110 96 v-12 h16 v12" stroke="#F3E2B8" strokeWidth={2} fill="none" />
    </G>
  ),
  机床: () => (
    <G>
      <Backdrop color="#E9EDF1" />
      <Path d="M0 104 h160" stroke="#C7CFD8" strokeWidth={2} />
      <Machine x={40} y={30} />
    </G>
  ),
  按钮: () => (
    <G>
      <Backdrop color="#F0EDE8" />
      <Rect x={44} y={24} width={72} height={72} rx={8} fill={SAFETY} stroke={INK} strokeWidth={2} />
      <Circle cx={80} cy={60} r={26} fill="#3A3F4B" stroke={INK} strokeWidth={1.8} />
      <Circle cx={80} cy={60} r={20} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Ellipse cx={74} cy={53} rx={7} ry={4} fill="#fff" opacity={0.45} />
    </G>
  ),
  报修: () => (
    <G>
      <Backdrop color="#EEF0F4" />
      <Machine x={14} y={44} s={0.7} />
      <Path d="M48 34 q2 -8 8 -6 M58 30 q4 -10 10 -6" stroke={COLORS.red} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Rect x={96} y={20} width={44} height={80} rx={8} fill="#2B2F3A" stroke={INK} strokeWidth={2} />
      <Rect x={100} y={28} width={36} height={60} rx={3} fill="#F3F6FB" />
      <Rect x={104} y={34} width={24} height={12} rx={4} fill="#D7F0E2" />
      <Rect x={108} y={52} width={24} height={12} rx={4} fill="#DCE6F5" />
      <Path d="M108 74 l6 6 l12 -12" stroke="#1E9E5A" strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  春节: () => (
    <G>
      <Backdrop color="#F7E9E4" />
      <Path d="M80 8 v14" stroke={INK} strokeWidth={1.6} />
      <Ellipse cx={80} cy={46} rx={32} ry={24} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Path d="M58 46 h44 M80 22 v48" stroke="#B83A2E" strokeWidth={1.4} />
      <Rect x={70} y={18} width={20} height={6} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Rect x={70} y={68} width={20} height={6} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Path d="M76 74 v22 M80 74 v26 M84 74 v22" stroke={COLORS.gold} strokeWidth={2} strokeLinecap="round" />
      <Rect x={18} y={30} width={14} height={60} rx={2} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Rect x={128} y={30} width={14} height={60} rx={2} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  沙爹: () => (
    <G>
      <Backdrop color="#F4EEE2" />
      <Ellipse cx={80} cy={86} rx={58} ry={14} fill="#fff" stroke={INK} strokeWidth={2} />
      {[0, 1, 2].map((i) => (
        <G key={i} transform={`rotate(-14 80 ${70 + i * 8})`}>
          <Path d={`M26 ${70 + i * 8} h110`} stroke="#C9A36B" strokeWidth={2.4} strokeLinecap="round" />
          {[0, 1, 2, 3].map((j) => (
            <Rect key={j} x={46 + j * 17} y={64 + i * 8} width={14} height={11} rx={4} fill="#9C5A2E" stroke={INK} strokeWidth={1.2} />
          ))}
        </G>
      ))}
      <Ellipse cx={126} cy={94} rx={12} ry={5} fill="#7A3E1E" stroke={INK} strokeWidth={1.2} />
    </G>
  ),
};
