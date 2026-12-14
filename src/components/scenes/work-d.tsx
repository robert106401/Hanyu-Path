import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WORK_D_WORDS } from '../../content/vocab/work-d';
import { COLORS, FONT } from '../../theme';
import { INK } from '../sceneKit';
import { Backdrop } from './hsk4-work-kit';

/** NAVY is the work line's colour, used for the showroom's accents. */
const NAVY = '#3D5A99';
const SKIN = '#D9A27A';

/** Figure draws a calm person from the chest up in a plain shirt. */
function Figure(props: { x: number; y: number; shirt: string; tie?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-28 58 q0 -34 28 -34 q28 0 28 34 Z" fill={props.shirt} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M-7 25 l7 8 l7 -8" fill="none" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      {props.tie && <Path d="M0 33 l-3 6 l3 14 l3 -14 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />}
      <Circle cx={0} cy={4} r={14} fill={SKIN} stroke={INK} strokeWidth={2} />
      <Path d="M-14 2 q1 -17 14 -17 q13 0 14 17 q-4 -9 -14 -9 q-10 0 -14 9 Z" fill={INK} />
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

/** Car draws a side view of the company's electric car; long stretches it into the seven-seater. */
function Car(props: { x: number; y: number; s?: number; color?: string; long?: boolean }) {
  const d = props.long ? 16 : 0;
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.s ?? 1})`}>
      <Path d={`M0 24 q2 -14 18 -15 l10 -9 h${26 + d} l12 9 q14 1 16 15 Z`} fill={props.color ?? NAVY} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d={`M30 3 h${22 + d} l8 7 h-${36 + d} Z`} fill="#CFE0F5" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <Circle cx={20} cy={25} r={7} fill="#2B2F3A" stroke={INK} strokeWidth={1.6} />
      <Circle cx={62 + d} cy={25} r={7} fill="#2B2F3A" stroke={INK} strokeWidth={1.6} />
      <Circle cx={20} cy={25} r={2.5} fill="#9AA3AE" />
      <Circle cx={62 + d} cy={25} r={2.5} fill="#9AA3AE" />
    </G>
  );
}

/** Bolt draws a small lightning bolt, the sign for electricity. */
function Bolt(props: { x: number; y: number; color?: string }) {
  return (
    <Path
      d={`M${props.x + 3} ${props.y} l-7 11 h6 l-4 10 l10 -13 h-6 l4 -8 Z`}
      fill={props.color ?? '#FFD45C'}
      stroke={INK}
      strokeWidth={1.4}
      strokeLinejoin="round"
    />
  );
}

/** WORK_D_SCENES draws every word the work line's role pack D teaches. */
export const WORK_D_SCENES: Record<keyof typeof WORK_D_WORDS, () => ReactNode> = {
  高先生: () => (
    <G>
      <Backdrop color="#EEF0F5" />
      <Path d="M0 100 h160" stroke="#C9CFDB" strokeWidth={2} />
      <Car x={92} y={70} s={0.75} color="#E9ECF1" long />
      <Figure x={58} y={38} shirt="#5B6472" tie />
      <Rect x={22} y={84} width={18} height={14} rx={2} fill="#7A5A3A" stroke={INK} strokeWidth={1.4} />
      <Path d="M27 84 v-4 h8 v4" fill="none" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  车型: () => (
    <G>
      <Backdrop color="#E8EDF7" />
      <Path d="M0 98 h160" stroke="#C3CDE0" strokeWidth={2} />
      <Car x={8} y={62} s={0.78} color="#E9ECF1" />
      <Car x={78} y={56} s={0.86} color={NAVY} long />
      <Rect x={18} y={20} width={30} height={16} rx={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Label x={33} y={32} text="5" size={11} />
      <Rect x={104} y={14} width={30} height={16} rx={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Label x={119} y={26} text="7" size={11} />
    </G>
  ),
  预算: () => (
    <G>
      <Backdrop color="#EEF3EA" />
      <Rect x={22} y={14} width={64} height={92} rx={8} fill="#3A3F4B" stroke={INK} strokeWidth={2} />
      <Rect x={28} y={20} width={52} height={22} rx={3} fill="#D9EBD0" />
      <Label x={76} y={36} text="Rp" size={11} color="#3E6A24" anchor="end" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => <Rect key={`${r}${c}`} x={30 + c * 17} y={50 + r * 17} width={13} height={12} rx={2} fill="#E3E6EC" />),
      )}
      <Rect x={98} y={40} width={46} height={30} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M104 50 h34 M104 60 h22" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M100 88 h42" stroke="#1E9E5A" strokeWidth={3} strokeLinecap="round" />
      <Path d="M100 82 v12 M142 82 v12" stroke="#1E9E5A" strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  后备箱: () => (
    <G>
      <Backdrop color="#ECEFF4" />
      <Path d="M24 96 v-40 q0 -10 10 -10 h60 l20 -24 l18 10 l-14 24 h8 q10 0 10 10 v30 Z" fill={NAVY} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={70} y={56} width={60} height={34} rx={3} fill="#2B2F3A" stroke={INK} strokeWidth={1.6} />
      <Rect x={76} y={62} width={22} height={26} rx={3} fill="#C98A4B" stroke={INK} strokeWidth={1.4} />
      <Rect x={102} y={68} width={24} height={20} rx={3} fill="#E9ECF1" stroke={INK} strokeWidth={1.4} />
      <Circle cx={44} cy={98} r={9} fill="#2B2F3A" stroke={INK} strokeWidth={1.6} />
      <Circle cx={44} cy={98} r={3} fill="#9AA3AE" />
    </G>
  ),
  快充: () => (
    <G>
      <Backdrop color="#E6F2EC" />
      <Rect x={20} y={18} width={34} height={84} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={25} y={26} width={24} height={16} rx={2} fill="#1E9E5A" />
      <Bolt x={34} y={50} />
      <Bolt x={42} y={50} />
      <Circle cx={112} cy={60} r={34} fill="#fff" stroke={INK} strokeWidth={2.2} />
      <Path d="M112 60 v-24" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <Path d="M112 60 l14 10" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <Path d="M112 26 a34 34 0 0 1 34 34 h-34 Z" fill="#1E9E5A" opacity={0.35} />
      <Label x={112} y={112} text="30 min" size={10} />
    </G>
  ),
  定金: () => (
    <G>
      <Backdrop color="#F4EFE4" />
      <Rect x={20} y={16} width={70} height={90} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={20} y={16} width={70} height={12} rx={4} fill={NAVY} />
      <Path d="M28 40 h54 M28 52 h40 M28 64 h48" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M30 90 q8 -10 14 -2 q6 8 12 -4" stroke={NAVY} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Rect x={98} y={56} width={50} height={30} rx={4} fill="#D9EBD0" stroke={INK} strokeWidth={1.8} />
      <Label x={123} y={75} text="Rp" size={11} color="#3E6A24" />
      <Path d="M110 48 l13 -14 l13 14" fill="none" stroke="#1E9E5A" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  导航: () => (
    <G>
      <Backdrop color="#E8EDF7" />
      <Rect x={22} y={18} width={116} height={78} rx={8} fill="#2B2F3A" stroke={INK} strokeWidth={2} />
      <Rect x={28} y={24} width={104} height={66} rx={4} fill="#E9F0E4" />
      <Path d="M28 70 q30 -6 46 -24 t58 -10" stroke="#fff" strokeWidth={8} fill="none" />
      <Path d="M28 70 q30 -6 46 -24 t58 -10" stroke={COLORS.sky} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M60 84 l8 -18 l8 18 l-8 -5 Z" fill={NAVY} stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />
      <G transform="translate(118 46)">
        <Path d="M0 0 q-8 -9 -8 -15 a8 8 0 0 1 16 0 q0 6 -8 15 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
        <Circle cx={0} cy={-15} r={3} fill="#fff" />
      </G>
      <Path d="M70 96 v10 h20 v-10" fill="#3A3F4B" stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  划痕: () => (
    <G>
      <Backdrop color="#ECEFF4" />
      <Rect x={14} y={24} width={132} height={72} rx={10} fill={NAVY} stroke={INK} strokeWidth={2} />
      <Path d="M80 24 v72" stroke={INK} strokeWidth={1.4} opacity={0.6} />
      <Rect x={60} y={50} width={14} height={5} rx={2.5} fill="#C8D3E8" stroke={INK} strokeWidth={1} />
      <Path d="M92 70 l34 -12" stroke="#F3F5F8" strokeWidth={2.6} strokeLinecap="round" />
      <Path d="M96 74 l20 -7" stroke="#DCE2EC" strokeWidth={1.4} strokeLinecap="round" />
      <Circle cx={110} cy={64} r={22} fill="none" stroke={COLORS.red} strokeWidth={2.4} strokeDasharray="5 4" />
    </G>
  ),
  回访: () => (
    <G>
      <Backdrop color="#EAF0FA" />
      <Rect x={22} y={10} width={56} height={100} rx={10} fill="#2B2F3A" stroke={INK} strokeWidth={2} />
      <Rect x={27} y={18} width={46} height={84} rx={4} fill="#F3F6FB" />
      <Circle cx={50} cy={44} r={11} fill={SKIN} stroke={INK} strokeWidth={1.4} />
      <Path d="M36 78 h28" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      <Circle cx={50} cy={92} r={6} fill="#1E9E5A" />
      <Rect x={92} y={26} width={54} height={28} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Path d="M100 36 h36 M100 45 h24" stroke={COLORS.lineEdge} strokeWidth={2.2} strokeLinecap="round" />
      <Rect x={92} y={66} width={54} height={36} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <Rect key={i} x={96 + i * 7} y={80} width={5} height={5} rx={1} fill={i === 6 ? '#1E9E5A' : '#E3E6EC'} />
      ))}
      <Rect x={92} y={66} width={54} height={8} rx={4} fill={NAVY} />
    </G>
  ),
};
