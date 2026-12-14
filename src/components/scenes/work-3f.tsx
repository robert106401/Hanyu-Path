import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WORK_3F_WORDS } from '../../content/vocab/work-3f';
import { COLORS, FONT } from '../../theme';
import { INK } from '../sceneKit';
import { Backdrop } from './hsk4-work-kit';

/** NAVY is the work line's colour, used for headers and the office's accents. */
const NAVY = '#3D5A99';
const SKIN = '#D9A27A';
const SAFETY = '#F2B33D';
const HIVIS = '#F07A2B';

/** Figure draws a calm person from the chest up; a helmet or a batik pattern marks who it is. */
function Figure(props: { x: number; y: number; shirt: string; helmet?: boolean; batik?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M-28 58 q0 -34 28 -34 q28 0 28 34 Z" fill={props.shirt} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {props.batik &&
        [-14, 0, 14].map((dx) => (
          <G key={dx}>
            <Circle cx={dx} cy={42} r={4} fill="none" stroke="#F3E2B8" strokeWidth={1.6} />
            <Circle cx={dx} cy={42} r={1.2} fill="#F3E2B8" />
          </G>
        ))}
      <Path d="M-7 25 l7 8 l7 -8" fill="none" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <Circle cx={0} cy={4} r={14} fill={SKIN} stroke={INK} strokeWidth={2} />
      {props.helmet ? (
        <G>
          <Path d="M-17 0 q0 -19 17 -19 q17 0 17 19 Z" fill={SAFETY} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          <Path d="M-20 0 h40" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
          <Path d="M0 -19 v8" stroke={INK} strokeWidth={1.4} />
        </G>
      ) : (
        <Path d="M-14 2 q1 -17 14 -17 q13 0 14 17 q-4 -9 -14 -9 q-10 0 -14 9 Z" fill={INK} />
      )}
      <Circle cx={-5} cy={5} r={1.5} fill={INK} />
      <Circle cx={5} cy={5} r={1.5} fill={INK} />
      <Path d="M-4 11 q4 2.5 8 0" stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** Helmet draws a hard hat on its own, brim to the front. */
function Helmet(props: { x: number; y: number; s?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.s ?? 1})`}>
      <Path d="M-34 10 q0 -40 34 -40 q34 0 34 40 Z" fill={SAFETY} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Path d="M-8 -29 q8 -3 16 0 v24 h-16 Z" fill="#F8C95E" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M-44 12 h88" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <Path d="M-44 12 h88" stroke={SAFETY} strokeWidth={2.4} strokeLinecap="round" />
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

/** Car draws a side view of the company's compact electric car. */
function Car(props: { x: number; y: number; s?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.s ?? 1})`}>
      <Path d="M0 24 q2 -14 18 -15 l10 -9 h26 l12 9 q14 1 16 15 Z" fill={props.color ?? NAVY} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M30 3 h22 l8 7 h-36 Z" fill="#CFE0F5" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <Circle cx={20} cy={25} r={7} fill="#2B2F3A" stroke={INK} strokeWidth={1.6} />
      <Circle cx={62} cy={25} r={7} fill="#2B2F3A" stroke={INK} strokeWidth={1.6} />
      <Circle cx={20} cy={25} r={2.5} fill="#9AA3AE" />
      <Circle cx={62} cy={25} r={2.5} fill="#9AA3AE" />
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

/** Sheet draws a document with a coloured header bar and text lines. */
function Sheet(props: { x: number; y: number; w: number; h: number; head?: string; lines?: number }) {
  const lines = props.lines ?? 4;
  return (
    <G>
      <Rect x={props.x} y={props.y} width={props.w} height={props.h} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={props.x} y={props.y} width={props.w} height={12} rx={4} fill={props.head ?? NAVY} />
      {Array.from({ length: lines }, (_, i) => (
        <Path key={i} d={`M${props.x + 8} ${props.y + 24 + i * 11} h${props.w - (i === lines - 1 ? 30 : 16)}`} stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      ))}
    </G>
  );
}

/** Star draws a five-point star. */
function Star(props: { x: number; y: number; r: number; on: boolean }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const r = i % 2 === 0 ? props.r : props.r * 0.45;
    return `${props.x + r * Math.cos(a)},${props.y + r * Math.sin(a)}`;
  }).join(' ');
  return <Path d={`M${pts} Z`} fill={props.on ? COLORS.gold : '#E3E6EC'} stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />;
}

/** WORK_3F_SCENES draws every word the work line's third floor teaches. */
export const WORK_3F_SCENES: Record<keyof typeof WORK_3F_WORDS, () => ReactNode> = {
  王工: () => (
    <G>
      <Backdrop color="#EEF0E4" />
      <Path d="M0 96 h160" stroke="#C9CDB8" strokeWidth={2} />
      <Rect x={110} y={44} width={30} height={58} fill="#B7BFA4" stroke={INK} strokeWidth={1.6} />
      <Path d="M110 58 h30 M110 72 h30 M110 86 h30" stroke={INK} strokeWidth={1} opacity={0.4} />
      <Figure x={66} y={40} shirt="#4F6B2E" helmet />
      <Rect x={84} y={74} width={20} height={26} rx={2} fill="#fff" stroke={INK} strokeWidth={1.6} transform="rotate(-10 94 87)" />
    </G>
  ),
  布迪: () => (
    <G>
      <Backdrop color="#E3F1EE" />
      <Figure x={66} y={38} shirt="#1F7A6B" batik />
      <Rect x={98} y={74} width={44} height={28} rx={3} fill="#3A3F4B" stroke={INK} strokeWidth={1.8} />
      <Rect x={102} y={78} width={36} height={20} rx={2} fill="#D7E6F7" />
      <Path d="M94 102 h52" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  苏拉威西: () => (
    <G>
      <Backdrop color="#DCEBF5" />
      <Path
        d="M138 14 q6 2 4 8 L80 34 q-6 2 -6 8 v2 L110 46 q6 2 4 8 L84 60 L104 94 q2 6 -4 8 L78 76 L70 106 q-2 6 -10 2 L56 66 q-4 -12 -6 -26 q0 -14 10 -18 Z"
        fill="#9CC48A"
        stroke={INK}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Path d="M20 40 q8 -4 14 0 q-4 6 -14 0 M128 90 q8 -3 14 1 q-6 5 -14 -1" fill="#9CC48A" stroke={INK} strokeWidth={1.4} />
      <G transform="translate(70 66)">
        <Path d="M0 0 q-9 -10 -9 -17 a9 9 0 0 1 18 0 q0 7 -9 17 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
        <Circle cx={0} cy={-17} r={3.5} fill="#fff" />
      </G>
      <Path d="M10 108 q20 -6 40 0 t40 0 t40 0" stroke="#A9C9E2" strokeWidth={2} fill="none" />
    </G>
  ),
  周报: () => (
    <G>
      <Backdrop color="#EAF0FA" />
      <Sheet x={30} y={10} w={100} h={100} lines={1} />
      {['M', 'T', 'W', 'T', 'F'].map((d, i) => (
        <G key={i}>
          <Label x={46 + i * 17} y={44} text={d} size={10} color={COLORS.muted} />
          <Rect x={39 + i * 17} y={50} width={14} height={14} rx={3} fill={i < 4 ? '#D7F0E2' : '#fff'} stroke={i < 4 ? '#1E9E5A' : COLORS.lineEdge} strokeWidth={1.4} />
          {i < 4 && <Path d={`M${42 + i * 17} 57 l3 3 l6 -7`} stroke="#1E9E5A" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        </G>
      ))}
      <Path d="M40 80 h80 M40 92 h56" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  截图: () => (
    <G>
      <Backdrop color="#ECEFF5" />
      <Rect x={50} y={8} width={60} height={104} rx={10} fill="#2B2F3A" stroke={INK} strokeWidth={2} />
      <Rect x={55} y={16} width={50} height={88} rx={4} fill="#F3F6FB" />
      {[0, 1, 2].map((i) => (
        <Rect key={i} x={62 + i * 13} y={66 - (i + 1) * 10} width={9} height={(i + 1) * 10} fill={[COLORS.sky, '#7A5AC8', '#1E9E5A'][i]} />
      ))}
      <Path d="M62 78 h36 M62 86 h26" stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
      <Path d="M58 30 v-8 h8 M102 30 v-8 h-8 M58 92 v8 h8 M102 92 v8 h-8" stroke={COLORS.red} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <Path d="M58 30 v62 M102 30 v62" stroke={COLORS.red} strokeWidth={1.2} strokeDasharray="3 3" />
    </G>
  ),
  分机: () => (
    <G>
      <Backdrop color="#ECEFF4" />
      <Path d="M24 98 l10 -46 h92 l10 46 Z" fill="#4A5160" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M30 50 q0 -14 16 -14 h68 q16 0 16 14 v6 h-20 v-6 h-60 v6 h-20 Z" fill="#2B2F3A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={44} y={62} width={40} height={14} rx={2} fill="#CFE8C5" stroke={INK} strokeWidth={1.2} />
      <Label x={64} y={73} text="806" size={11} />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <Rect key={`${r}${c}`} x={92 + c * 10} y={62 + r * 9} width={7} height={6} rx={1.5} fill="#fff" />))}
    </G>
  ),
  充电桩: () => (
    <G>
      <Backdrop color="#E6F2EC" />
      <Path d="M0 100 h160" stroke="#BFD3C8" strokeWidth={2} />
      <Rect x={18} y={20} width={30} height={80} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={23} y={28} width={20} height={16} rx={2} fill="#1E9E5A" />
      <Bolt x={33} y={52} />
      <Path d="M48 70 q20 0 24 14 q4 12 18 8" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Car x={74} y={70} s={0.95} />
    </G>
  ),
  试驾: () => (
    <G>
      <Backdrop color="#E8EDF7" />
      <Circle cx={66} cy={62} r={38} fill="none" stroke="#2B2F3A" strokeWidth={9} />
      <Circle cx={66} cy={62} r={10} fill="#3A3F4B" stroke={INK} strokeWidth={1.6} />
      <Path d="M30 62 h26 M76 62 h26 M66 72 v26" stroke="#2B2F3A" strokeWidth={8} strokeLinecap="round" />
      <G transform="rotate(-25 128 36)">
        <Rect x={116} y={24} width={22} height={30} rx={8} fill={NAVY} stroke={INK} strokeWidth={1.6} />
        <Circle cx={127} cy={34} r={3} fill="#fff" />
        <Rect x={124} y={54} width={6} height={18} fill="#9AA3AE" stroke={INK} strokeWidth={1.2} />
      </G>
    </G>
  ),
  续航: () => (
    <G>
      <Backdrop color="#EEF1F6" />
      <Path d="M20 112 L66 40 h28 L140 112 Z" fill="#8E96A3" />
      <Path d="M80 108 v-10 M80 88 v-10 M80 70 v-8 M80 56 v-6" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <Car x={52} y={82} s={0.7} />
      <Rect x={108} y={10} width={44} height={22} rx={4} fill="#1E9E5A" stroke={INK} strokeWidth={1.6} />
      <Label x={130} y={25} text="400 km" size={10} color="#fff" />
      <Rect x={10} y={14} width={34} height={16} rx={3} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={44} y={19} width={3} height={6} fill={INK} />
      <Rect x={13} y={17} width={24} height={10} rx={1.5} fill="#1E9E5A" />
    </G>
  ),
  镍: () => (
    <G>
      <Backdrop color="#ECEDEF" />
      <Path d="M26 100 l10 -26 l18 -8 l16 10 l4 24 Z" fill="#7C838E" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M62 102 l8 -34 l22 -12 l22 14 l6 32 Z" fill="#A4ABB5" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M76 70 l14 -6 M96 66 l10 8" stroke="#E7EBF0" strokeWidth={2.4} strokeLinecap="round" />
      <Rect x={108} y={12} width={38} height={42} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={114} y={24} text="28" size={8} color={COLORS.muted} anchor="start" />
      <Label x={127} y={44} text="Ni" size={18} />
    </G>
  ),
  报销: () => (
    <G>
      <Backdrop color="#EEF3EA" />
      <Path d="M28 12 h56 v92 l-7 -5 l-7 5 l-7 -5 l-7 5 l-7 -5 l-7 5 l-7 -5 l-7 5 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M36 28 h40 M36 40 h40 M36 52 h28" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M36 76 h40" stroke={INK} strokeWidth={2} />
      <Label x={76} y={90} text="Rp" size={10} anchor="end" />
      <Path d="M92 60 q22 -26 44 -6" stroke="#1E9E5A" strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M132 44 l5 11 l-12 1" stroke="#1E9E5A" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Ellipse cx={120} cy={92} rx={20} ry={7} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
      <Ellipse cx={120} cy={84} rx={20} ry={7} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  审批: () => (
    <G>
      <Backdrop color="#EAF0FA" />
      <Sheet x={26} y={10} w={84} h={100} />
      <Path d="M38 92 q8 -10 14 -2 q6 8 12 -4 q4 -6 10 2" stroke={NAVY} strokeWidth={2} fill="none" strokeLinecap="round" />
      <Circle cx={112} cy={70} r={24} fill="none" stroke={COLORS.red} strokeWidth={3} />
      <Path d="M100 70 l8 8 l16 -18" stroke={COLORS.red} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  安全帽: () => (
    <G>
      <Backdrop color="#F6F0E0" />
      <Helmet x={80} y={70} s={1.2} />
      <Path d="M30 104 h100" stroke="#D8CDB0" strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  反光衣: () => (
    <G>
      <Backdrop color="#EEF0F4" />
      <Path d="M52 14 l-26 18 l8 76 h28 v-60 l-4 -34 Z" fill={HIVIS} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M108 14 l26 18 l-8 76 h-28 v-60 l4 -34 Z" fill={HIVIS} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M30 66 h32 M98 66 h32 M32 86 h30 M98 86 h30" stroke="#E9EEF4" strokeWidth={7} />
      <Path d="M30 66 h32 M98 66 h32 M32 86 h30 M98 86 h30" stroke="#B9C2CC" strokeWidth={1} />
    </G>
  ),
  灭火器: () => (
    <G>
      <Backdrop color="#F5ECEA" />
      <Rect x={58} y={34} width={40} height={76} rx={14} fill="#C9372C" stroke={INK} strokeWidth={2.2} />
      <Rect x={64} y={56} width={28} height={30} rx={3} fill="#fff" stroke={INK} strokeWidth={1.4} />
      <Path d="M70 64 h16 M70 72 h16 M70 80 h10" stroke={COLORS.lineEdge} strokeWidth={2} strokeLinecap="round" />
      <Rect x={70} y={22} width={16} height={14} fill="#3A3F4B" stroke={INK} strokeWidth={1.6} />
      <Path d="M86 26 h18 l6 -8" stroke="#3A3F4B" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M70 28 q-22 4 -24 30 q-1 14 6 22" stroke="#2B2F3A" strokeWidth={4} fill="none" strokeLinecap="round" />
    </G>
  ),
  售后: () => (
    <G>
      <Backdrop color="#E8EDF7" />
      <Path d="M30 60 a30 30 0 0 1 60 0" fill="none" stroke="#2B2F3A" strokeWidth={6} />
      <Rect x={24} y={56} width={14} height={24} rx={6} fill={NAVY} stroke={INK} strokeWidth={1.6} />
      <Rect x={82} y={56} width={14} height={24} rx={6} fill={NAVY} stroke={INK} strokeWidth={1.6} />
      <Path d="M89 80 q0 14 -18 14" stroke="#2B2F3A" strokeWidth={2.4} fill="none" />
      <Circle cx={68} cy={94} r={4} fill="#2B2F3A" />
      <G transform="rotate(40 124 64)">
        <Rect x={119} y={44} width={10} height={50} rx={4} fill="#9AA3AE" stroke={INK} strokeWidth={1.6} />
        <Path d="M114 44 a14 14 0 1 1 20 0 l-5 -8 h-10 Z" fill="#9AA3AE" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      </G>
    </G>
  ),
  质保: () => (
    <G>
      <Backdrop color="#E6F2EC" />
      <Path d="M80 12 l40 14 v28 q0 34 -40 52 q-40 -18 -40 -52 v-28 Z" fill="#1E9E5A" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <Path d="M80 22 l30 10 v22 q0 26 -30 40 q-30 -14 -30 -40 v-22 Z" fill="none" stroke="#BDE5CD" strokeWidth={1.6} />
      <Path d="M64 58 l11 11 l22 -24" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x={118} y={84} width={34} height={22} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Label x={135} y={99} text="3 yr" size={10} />
    </G>
  ),
  委婉: () => (
    <G>
      <Backdrop color="#F3EEF6" />
      <Path d="M14 22 l14 6 l8 -12 l8 12 l14 -6 l-2 16 l12 8 l-14 6 l4 14 l-14 -6 l-8 12 l-6 -12 l-14 4 l4 -14 l-12 -8 l12 -6 Z" fill="#fff" stroke="#B5523B" strokeWidth={1.8} strokeLinejoin="round" opacity={0.55} />
      <Path d="M16 16 l52 56" stroke={COLORS.bad} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      <Path d="M80 40 q0 -22 32 -22 q32 0 32 22 q0 22 -32 22 q-6 0 -12 -2 l-14 10 l4 -14 q-10 -6 -10 -16 Z" fill="#fff" stroke={NAVY} strokeWidth={2.2} strokeLinejoin="round" />
      <Path d="M96 40 q8 -6 16 0 t16 0" stroke={NAVY} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Path d="M30 104 q50 -16 100 0" stroke="#D6CCE0" strokeWidth={2} fill="none" />
    </G>
  ),
  绩效: () => (
    <G>
      <Backdrop color="#EAF0FA" />
      <Path d="M24 98 h112 M24 98 v-80" stroke={INK} strokeWidth={2} strokeLinecap="round" />
      {[34, 52, 44, 70].map((h, i) => (
        <Rect key={i} x={34 + i * 24} y={98 - h} width={16} height={h} rx={2} fill={i === 3 ? '#1E9E5A' : '#9DB5DF'} stroke={INK} strokeWidth={1.4} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} x={44 + i * 16} y={14} r={6} on={i < 4} />
      ))}
    </G>
  ),
  升职: () => (
    <G>
      <Backdrop color="#E8EDF7" />
      <Path d="M18 106 h28 v-20 h28 v-20 h28 v-20 h28 v-20 h14 v80 Z" fill="#C8D3E8" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M138 26 v-20" stroke={INK} strokeWidth={2} />
      <Path d="M138 6 h16 l-4 6 l4 6 h-16 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <Path d="M30 78 q30 -10 44 -30 q12 -16 40 -24" stroke="#1E9E5A" strokeWidth={3} fill="none" strokeLinecap="round" strokeDasharray="5 5" />
      <Circle cx={112} cy={30} r={6} fill={NAVY} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  加薪: () => (
    <G>
      <Backdrop color="#EEF3EA" />
      <Rect x={18} y={44} width={86} height={48} rx={5} fill="#D9EBD0" stroke={INK} strokeWidth={2} />
      <Circle cx={61} cy={68} r={14} fill="none" stroke="#5E8A3A" strokeWidth={2} />
      <Label x={61} y={72} text="Rp" size={11} color="#3E6A24" />
      <Rect x={24} y={50} width={74} height={36} rx={3} fill="none" stroke="#5E8A3A" strokeWidth={1} />
      <Path d="M130 98 v-60" stroke="#1E9E5A" strokeWidth={8} strokeLinecap="round" />
      <Path d="M114 52 l16 -20 l16 20 Z" fill="#1E9E5A" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
    </G>
  ),
};
