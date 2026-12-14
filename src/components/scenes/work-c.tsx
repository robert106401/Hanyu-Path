import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WORK_C_WORDS } from '../../content/vocab/work-c';
import { COLORS, FONT } from '../../theme';
import { INK } from '../sceneKit';
import { Backdrop } from './hsk4-work-kit';

/** TEAL is the hotel's uniform colour; SAND and SEA are the Bali coast. */
const TEAL = '#1F7A6B';
const SKIN = '#C98E64';
const SAND = '#EBD9B0';
const SEA = '#7FB6D6';
const SILVER = '#C3C9D1';
const BATIK = '#8A5A2B';

/** Figure draws a calm person from the chest up; a flower behind the ear marks Putu. */
function Figure(props: { x: number; y: number; shirt: string; flower?: boolean; bun?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-28 58 q0 -34 28 -34 q28 0 28 34 Z" fill={props.shirt} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M-7 25 l7 8 l7 -8" fill="none" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      {props.bun && <Circle cx={0} cy={-14} r={7} fill={INK} />}
      <Circle cx={0} cy={4} r={14} fill={SKIN} stroke={INK} strokeWidth={2} />
      <Path d="M-14 2 q1 -17 14 -17 q13 0 14 17 q-4 -9 -14 -9 q-10 0 -14 9 Z" fill={INK} />
      {props.flower && (
        <G transform="translate(13 -6)">
          {[0, 72, 144, 216, 288].map((a) => (
            <Ellipse key={a} cx={0} cy={-4} rx={2.6} ry={4} fill="#fff" stroke={INK} strokeWidth={0.8} transform={`rotate(${a})`} />
          ))}
          <Circle cx={0} cy={0} r={1.8} fill={COLORS.gold} />
        </G>
      )}
      <Circle cx={-5} cy={5} r={1.5} fill={INK} />
      <Circle cx={5} cy={5} r={1.5} fill={INK} />
      <Path d="M-4 11 q4 2.5 8 0" stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Label draws small Latin text, for numbers on signs and tags. */
function Label(props: { x: number; y: number; text: string; size?: number; color?: string }) {
  return (
    <SvgText x={props.x} y={props.y} fontSize={props.size ?? 11} fontWeight="800" fill={props.color ?? INK} textAnchor="middle" fontFamily={FONT.ui}>
      {props.text}
    </SvgText>
  );
}

/** Shrine draws a Balinese split gate (candi bentar) with steps, the sign of a temple. */
function Shrine(props: { x: number; y: number; s?: number }) {
  const half = (dx: number, flip: number) => (
    <Path
      d={`M${dx} 60 v-16 h${6 * flip} v-12 h${4 * flip} v-12 h${4 * flip} v-10 h${3 * flip} v-10 h${3 * flip} V60 Z`}
      fill="#8C6F5A"
      stroke={INK}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  );
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.s ?? 1})`}>
      {half(-44, 1)}
      {half(44, -1)}
      <Rect x={-50} y={60} width={100} height={6} fill="#A08773" stroke={INK} strokeWidth={1.6} />
      <Rect x={-40} y={66} width={80} height={6} fill="#B49C88" stroke={INK} strokeWidth={1.6} />
    </G>
  );
}

/** Sarong draws a folded patterned cloth with a sash across it. */
function SarongCloth(props: { x: number; y: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-30 -36 h60 l6 72 h-72 Z" fill="#3F6F8F" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {[-22, -6, 10].map((dy) =>
        [-18, 0, 18].map((dx) => <Path key={`${dx}${dy}`} d={`M${dx - 5} ${dy} l5 -5 l5 5 l-5 5 Z`} fill="none" stroke="#CFE0EC" strokeWidth={1.4} />),
      )}
      <Path d="M-33 -12 h66" stroke={COLORS.gold} strokeWidth={7} />
      <Path d="M-33 -12 h66" stroke={INK} strokeWidth={0.8} opacity={0.4} />
    </G>
  );
}

/** WORK_C_SCENES draws every word the work line's role pack C teaches. */
export const WORK_C_SCENES: Record<keyof typeof WORK_C_WORDS, () => ReactNode> = {
  普图: () => (
    <G>
      <Backdrop color="#E3F1EE" />
      <Rect x={0} y={86} width={160} height={34} rx={0} fill="#C9B79A" />
      <Path d="M0 86 h160" stroke={INK} strokeWidth={2} />
      <Figure x={80} y={32} shirt={TEAL} flower bun />
      <Rect x={88} y={70} width={16} height={7} rx={1.5} fill="#fff" stroke={INK} strokeWidth={1} />
      <Rect x={18} y={74} width={30} height={12} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Circle cx={128} cy={78} r={6} fill={COLORS.gold} stroke={INK} strokeWidth={1.4} />
      <Path d="M122 84 h12" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  巴厘岛: () => (
    <G>
      <Backdrop color="#DCEBF5" />
      <Path
        d="M30 52 q10 -18 34 -16 q20 -8 40 0 q18 2 30 14 q8 10 -2 18 q-12 6 -20 16 q-8 10 -22 8 q-14 -2 -24 -12 q-12 -4 -26 -6 q-14 -6 -10 -22 Z"
        fill="#9CC48A"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M86 92 q4 8 -2 14 q-6 -6 2 -14 Z" fill="#9CC48A" stroke={INK} strokeWidth={1.4} />
      <Path d="M62 44 l8 -12 l8 12 Z" fill="#7FA36C" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <G transform="translate(96 74)">
        <Path d="M0 0 q-8 -9 -8 -15 a8 8 0 0 1 16 0 q0 6 -8 15 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
        <Circle cx={0} cy={-15} r={3} fill="#fff" />
      </G>
      <Path d="M10 110 q20 -6 40 0 t40 0 t40 0" stroke="#A9C9E2" strokeWidth={2} fill="none" />
    </G>
  ),
  海神庙: () => (
    <G>
      <Backdrop color="#F7DCC4" />
      <Circle cx={124} cy={46} r={16} fill="#F4A259" />
      <Rect x={0} y={84} width={160} height={36} fill={SEA} />
      <Path d="M28 86 q8 -26 30 -30 q22 4 30 30 Z" fill="#7A6A5A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M46 58 l12 -24 l12 24 Z M50 50 h16 M48 56 h20" fill="#4E4038" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M54 66 q4 -6 8 0 q4 6 -4 8 q-6 -2 -4 -8 Z" fill="#6E9A5E" />
      <Path d="M10 100 q12 -4 24 0 t24 0 M96 104 q12 -4 24 0 t24 0" stroke="#fff" strokeWidth={2} fill="none" opacity={0.8} />
    </G>
  ),
  海景房: () => (
    <G>
      <Backdrop color="#EEF0F4" />
      <Rect x={22} y={12} width={116} height={64} rx={4} fill="#CFE6F4" stroke={INK} strokeWidth={2} />
      <Rect x={24} y={52} width={112} height={22} fill={SEA} />
      <Path d="M24 52 h112" stroke="#5E95B8" strokeWidth={1.4} />
      <Circle cx={110} cy={34} r={8} fill={COLORS.gold} />
      <Path d="M80 12 v64" stroke={INK} strokeWidth={2} />
      <Rect x={30} y={84} width={100} height={20} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={34} y={78} width={26} height={10} rx={4} fill="#E9EEF4" stroke={INK} strokeWidth={1.4} />
      <Rect x={100} y={78} width={26} height={10} rx={4} fill="#E9EEF4" stroke={INK} strokeWidth={1.4} />
      <Path d="M30 104 v8 M130 104 v8" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  泳池: () => (
    <G>
      <Backdrop color="#E6F2EC" />
      <Rect x={16} y={44} width={128} height={56} rx={10} fill="#8FD0E6" stroke={INK} strokeWidth={2} />
      <Path d="M28 62 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 M28 80 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0" stroke="#fff" strokeWidth={2} fill="none" />
      <Path d="M118 48 v-30 M132 48 v-30 M118 26 h14 M118 36 h14" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M30 40 v-24 M30 16 q-12 2 -16 10 M30 16 q12 0 18 8 M30 16 q-4 -10 -14 -10 M30 16 q6 -10 16 -8" stroke="#3E7A4A" strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  ),
  寺庙: () => (
    <G>
      <Backdrop color="#EEF0E4" />
      <Shrine x={80} y={24} />
      <Path d="M80 30 l-10 14 h20 Z M74 44 h12 v14 h-12 Z" fill="#6E5A4A" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <Path d="M24 104 h112" stroke="#C9CDB8" strokeWidth={2} />
    </G>
  ),
  纱笼: () => (
    <G>
      <Backdrop color="#EAF0F6" />
      <SarongCloth x={80} y={62} />
    </G>
  ),
  蜡染: () => (
    <G>
      <Backdrop color="#F6EEE2" />
      <Rect x={26} y={16} width={108} height={88} rx={4} fill={BATIK} stroke={INK} strokeWidth={2} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <G key={`${r}${c}`} transform={`translate(${42 + c * 26} ${34 + r * 26})`}>
            <Circle cx={0} cy={0} r={8} fill="none" stroke="#F3E2B8" strokeWidth={1.6} />
            <Path d="M-8 0 h16 M0 -8 v16" stroke="#F3E2B8" strokeWidth={1} />
            <Circle cx={0} cy={0} r={2} fill="#F3E2B8" />
          </G>
        )),
      )}
      <Path d="M138 30 l10 -12 l4 4 l-10 12 Z" fill="#D9B26A" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  银饰: () => (
    <G>
      <Backdrop color="#ECEFF5" />
      <Rect x={20} y={70} width={120} height={34} rx={6} fill="#3A3F4B" stroke={INK} strokeWidth={2} />
      <Ellipse cx={56} cy={60} rx={24} ry={20} fill="none" stroke={SILVER} strokeWidth={7} />
      <Ellipse cx={56} cy={60} rx={24} ry={20} fill="none" stroke={INK} strokeWidth={0.8} />
      <Circle cx={110} cy={66} r={10} fill="none" stroke={SILVER} strokeWidth={4} />
      <Path d="M106 56 l4 -8 l4 8" fill={SILVER} stroke={INK} strokeWidth={1} />
      <Path d="M44 46 l3 -3 M120 44 l3 -3" stroke="#fff" strokeWidth={2} strokeLinecap="round" />
    </G>
  ),
  讲价: () => (
    <G>
      <Backdrop color="#F4EFE6" />
      <Rect x={50} y={14} width={60} height={34} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={80} y={36} text="Rp 450" size={12} />
      <Path d="M20 96 q14 -26 44 -24" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Path d="M140 96 q-14 -26 -44 -24" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Path d="M58 66 l10 6 l-10 6 M102 66 l-10 6 l10 6" stroke={COLORS.red} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x={26} y={52} width={30} height={18} rx={3} fill="#E9F4E4" stroke={INK} strokeWidth={1.4} />
      <Label x={41} y={65} text="300" size={10} />
      <Rect x={104} y={52} width={30} height={18} rx={3} fill="#FDEBD9" stroke={INK} strokeWidth={1.4} />
      <Label x={119} y={65} text="450" size={10} />
    </G>
  ),
  客房部: () => (
    <G>
      <Backdrop color="#EEF2F0" />
      <Rect x={46} y={92} width={70} height={8} rx={2} fill="#9AA3AE" stroke={INK} strokeWidth={1.6} />
      <Rect x={50} y={36} width={62} height={56} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={56} y={44} width={50} height={12} rx={2} fill="#F3F6FB" stroke={INK} strokeWidth={1.2} />
      <Rect x={56} y={60} width={50} height={12} rx={2} fill="#E2EEF7" stroke={INK} strokeWidth={1.2} />
      <Rect x={56} y={76} width={50} height={10} rx={2} fill="#F3F6FB" stroke={INK} strokeWidth={1.2} />
      <Circle cx={56} cy={106} r={6} fill="#2B2F3A" />
      <Circle cx={106} cy={106} r={6} fill="#2B2F3A" />
      <Path d="M112 40 h18 v-18" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Rect x={18} y={60} width={22} height={32} rx={3} fill={TEAL} stroke={INK} strokeWidth={1.6} />
      <Path d="M24 60 v-8 h10 v8" stroke={INK} strokeWidth={1.6} fill="none" />
    </G>
  ),
};
