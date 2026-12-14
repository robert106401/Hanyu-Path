import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { WORK_WORDS } from '../../content/vocab/work';
import { COLORS, FONT } from '../../theme';
import { Cup, INK, Sparkle } from '../sceneKit';
import { Backdrop } from './hsk4-work-kit';

/** NAVY is the work line's colour, used for suits, headers and the office's accents. */
const NAVY = '#3D5A99';
const SKIN = '#E2A97E';

/** Bust draws a calm office figure from the chest up: suit and tie, shirt, glasses or grey hair as asked. */
function Bust(props: {
  x: number;
  y: number;
  shirt: string;
  suit?: string;
  tie?: string;
  glasses?: boolean;
  grey?: boolean;
  scale?: number;
}) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M-28 58 q0 -34 28 -34 q28 0 28 34 Z" fill={props.suit ?? props.shirt} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {props.suit && <Path d="M-9 25 l9 16 l9 -16 Z" fill={props.shirt} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />}
      {props.tie && <Path d="M-3 30 h6 l2 18 l-5 6 l-5 -6 Z" fill={props.tie} stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />}
      <Circle cx={0} cy={4} r={14} fill={SKIN} stroke={INK} strokeWidth={2} />
      <Path d="M-14 2 q1 -17 14 -17 q13 0 14 17 q-4 -9 -14 -9 q-10 0 -14 9 Z" fill={props.grey ? '#9AA3AE' : INK} />
      {props.glasses ? (
        <G>
          <Rect x={-10} y={1} width={8} height={6} rx={2} fill="none" stroke={INK} strokeWidth={1.4} />
          <Rect x={2} y={1} width={8} height={6} rx={2} fill="none" stroke={INK} strokeWidth={1.4} />
          <Path d="M-2 4 h4" stroke={INK} strokeWidth={1.4} />
        </G>
      ) : (
        <G>
          <Circle cx={-5} cy={4} r={1.5} fill={INK} />
          <Circle cx={5} cy={4} r={1.5} fill={INK} />
        </G>
      )}
      <Path d="M-4 11 q4 2.5 8 0" stroke={INK} strokeWidth={1.5} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** NamePlate draws a desk name plate carrying one or two hanzi. */
function NamePlate(props: { x: number; y: number; text: string; w?: number }) {
  const w = props.w ?? 40;
  return (
    <G>
      <Path d={`M${props.x} ${props.y + 16} l4 -16 h${w - 8} l4 16 Z`} fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <SvgText x={props.x + w / 2} y={props.y + 12} fontSize={11} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        {props.text}
      </SvgText>
    </G>
  );
}

/** Crescent draws a crescent moon facing right. */
function Crescent(props: { x: number; y: number; r: number; color?: string }) {
  const { x, y, r } = props;
  return (
    <Path
      d={`M${x} ${y - r} a${r} ${r} 0 1 0 ${r * 0.9} ${r * 1.55} a${r * 0.8} ${r * 0.8} 0 1 1 ${-r * 0.9} ${-r * 1.55} Z`}
      fill={props.color ?? COLORS.gold}
      stroke={INK}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
  );
}

/** Ketupat draws the woven diamond rice parcel hung up for Eid in Indonesia. */
function Ketupat(props: { x: number; y: number; s?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.s ?? 1})`}>
      <Path d="M0 -18 v-10" stroke="#5E8A3A" strokeWidth={2} />
      <Path d="M0 -18 l18 18 l-18 18 l-18 -18 Z" fill="#9CC765" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M-9 -9 l18 18 M9 -9 l-18 18 M-4.5 -13.5 l18 18 M4.5 -13.5 l-18 18" stroke="#5E8A3A" strokeWidth={1.4} />
      <Path d="M0 18 q-6 8 -2 14 M0 18 q6 8 2 14" stroke="#5E8A3A" strokeWidth={2} fill="none" strokeLinecap="round" />
    </G>
  );
}

/** GroupPhone draws a phone with a group chat on screen: a header and a few bubbles from different people. */
function GroupPhone(props: { x: number; y: number }) {
  const bubbles = [
    { y: 26, w: 34, color: '#7A5AC8', mine: false },
    { y: 42, w: 26, color: NAVY, mine: false },
    { y: 58, w: 30, color: '#1E9E5A', mine: true },
  ];
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Rect x={0} y={0} width={56} height={92} rx={9} fill="#2B2F3A" stroke={INK} strokeWidth={2} />
      <Rect x={4} y={8} width={48} height={76} rx={4} fill="#F3F6FB" />
      <Rect x={4} y={8} width={48} height={11} fill={NAVY} />
      {bubbles.map((b, i) =>
        b.mine ? (
          <Rect key={i} x={48 - b.w} y={b.y} width={b.w} height={10} rx={5} fill="#D7F0E2" stroke={b.color} strokeWidth={1.2} />
        ) : (
          <G key={i}>
            <Circle cx={11} cy={b.y + 5} r={4} fill={b.color} />
            <Rect x={17} y={b.y} width={b.w} height={10} rx={5} fill="#fff" stroke={COLORS.lineEdge} strokeWidth={1.2} />
          </G>
        ),
      )}
    </G>
  );
}

/** WORK_SCENES draws every word the work line's first floor teaches. */
export const WORK_SCENES: Record<keyof typeof WORK_WORDS, () => ReactNode> = {
  张经理: () => (
    <G>
      <Backdrop color="#E8EDF7" />
      <Rect x={18} y={92} width={124} height={28} fill="#C9B79C" stroke={INK} strokeWidth={2} />
      <Bust x={80} y={36} shirt="#fff" suit="#2E3A55" tie="#B23A48" glasses />
      <NamePlate x={96} y={76} text="经理" />
    </G>
  ),
  小陈: () => (
    <G>
      <Backdrop color="#EEEAF8" />
      <Bust x={70} y={38} shirt="#8FB8E8" />
      <Rect x={98} y={62} width={18} height={30} rx={4} fill="#2B2F3A" stroke={INK} strokeWidth={1.6} />
      <Rect x={101} y={66} width={12} height={20} rx={2} fill="#D7E6F7" />
      <Path d="M112 52 q10 -8 20 0" stroke={NAVY} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Path d="M116 44 q8 -6 16 0" stroke={NAVY} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.6} />
    </G>
  ),
  林总: () => (
    <G>
      <Backdrop color="#F3ECE3" />
      <Bust x={66} y={36} shirt="#fff" suit="#4A3B2E" tie={NAVY} grey />
      <Rect x={102} y={72} width={36} height={30} rx={4} fill="#6B4E36" stroke={INK} strokeWidth={2} />
      <Path d="M112 72 v-6 h16 v6" stroke={INK} strokeWidth={2} fill="none" />
      <Path d="M102 84 h36" stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  报表: () => (
    <G>
      <Backdrop color="#EAF0FA" />
      <Rect x={26} y={14} width={78} height={94} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={26} y={14} width={78} height={14} rx={4} fill={NAVY} />
      {[0, 1, 2].map((i) => (
        <Rect key={i} x={36 + i * 20} y={74 - (i + 1) * 12} width={12} height={(i + 1) * 12} fill={[COLORS.sky, '#7A5AC8', '#1E9E5A'][i]} stroke={INK} strokeWidth={1.2} />
      ))}
      <Path d="M34 82 h62 M34 92 h62 M34 100 h40" stroke={COLORS.lineEdge} strokeWidth={2.4} strokeLinecap="round" />
      <Rect x={108} y={56} width={34} height={46} rx={5} fill="#3A3F4B" stroke={INK} strokeWidth={2} />
      <Rect x={113} y={61} width={24} height={9} rx={2} fill="#CFE8C5" />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <Rect key={`${r}${c}`} x={113 + c * 9} y={74 + r * 9} width={6} height={6} rx={1.5} fill="#fff" />))}
    </G>
  ),
  日程: () => (
    <G>
      <Backdrop color="#EAF0FA" />
      <Rect x={30} y={10} width={100} height={102} rx={8} fill="#fff" stroke={INK} strokeWidth={2} />
      <Rect x={30} y={10} width={100} height={18} rx={8} fill={NAVY} />
      <Rect x={30} y={20} width={100} height={8} fill={NAVY} />
      {['9:00', '11:00', '15:00'].map((t, i) => (
        <G key={t}>
          <SvgText x={40} y={46 + i * 26} fontSize={10} fontWeight="800" fill={COLORS.muted} fontFamily={FONT.ui}>
            {t}
          </SvgText>
          <Rect x={72} y={36 + i * 26} width={48} height={14} rx={4} fill={['#D7E6F7', '#EDE4FA', '#D7F0E2'][i]} stroke={[NAVY, '#7A5AC8', '#1E9E5A'][i]} strokeWidth={1.4} />
        </G>
      ))}
    </G>
  ),
  投影仪: () => (
    <G>
      <Backdrop color="#E9ECF2" />
      <Rect x={84} y={12} width={64} height={46} rx={3} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M92 46 l12 -12 l10 8 l14 -16 l12 10" stroke={NAVY} strokeWidth={2.4} fill="none" strokeLinejoin="round" />
      <Path d="M40 80 L84 14 L84 58 Z" fill="#FFF3B8" opacity={0.7} />
      <Rect x={14} y={72} width={44} height={22} rx={5} fill="#5B6475" stroke={INK} strokeWidth={2} />
      <Circle cx={42} cy={83} r={7} fill="#CFE0F5" stroke={INK} strokeWidth={1.8} />
      <Circle cx={22} cy={78} r={2} fill="#7CD992" />
      <Path d="M22 94 v10 M50 94 v10" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </G>
  ),
  白板: () => (
    <G>
      <Backdrop color="#EEF1F5" />
      <Rect x={22} y={12} width={116} height={74} rx={4} fill="#fff" stroke="#8E99A8" strokeWidth={4} />
      <Path d="M34 30 h50 M34 44 h70 M34 58 h40" stroke={NAVY} strokeWidth={3} strokeLinecap="round" />
      <Path d="M100 56 l8 8 l16 -18" stroke="#1E9E5A" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M50 86 l-12 28 M110 86 l12 28" stroke="#8E99A8" strokeWidth={4} strokeLinecap="round" />
      <Rect x={70} y={88} width={24} height={6} rx={3} fill="#B23A48" stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  礼拜: () => (
    <G>
      <Backdrop color="#E2F1EA" />
      <Path d="M36 112 L48 30 h64 L124 112 Z" fill="#2F7D5B" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M56 102 v-40 q0 -16 24 -24 q24 8 24 24 v40 Z" fill="#E9D8A6" stroke={INK} strokeWidth={1.6} />
      <Path d="M66 102 v-34 q0 -10 14 -16 q14 6 14 16 v34" fill="none" stroke="#2F7D5B" strokeWidth={1.6} />
      <Path d="M44 108 h72" stroke="#E9D8A6" strokeWidth={2} strokeDasharray="4 3" />
      <Crescent x={80} y={16} r={8} />
    </G>
  ),
  斋月: () => (
    <G>
      <Backdrop color="#2C3A5E" />
      <Path d="M0 96 q40 -10 80 -2 q40 8 80 -2 v28 h-160 Z" fill="#1E2944" />
      <Crescent x={52} y={34} r={18} />
      <Sparkle x={104} y={26} r={5} color="#FFE39A" />
      <Sparkle x={126} y={48} r={4} color="#FFE39A" />
      <Sparkle x={90} y={56} r={3} color="#FFE39A" />
      <Path d="M118 64 v10" stroke="#C9A55A" strokeWidth={1.6} />
      <Path d="M108 78 h20 l-3 22 h-14 Z" fill="#F2B84B" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M106 74 h24 v4 h-24 Z M106 100 h24 v4 h-24 Z" fill="#B5832C" stroke={INK} strokeWidth={1.2} />
    </G>
  ),
  开斋节: () => (
    <G>
      <Backdrop color="#EAF5E1" />
      <Path d="M0 0 h160" stroke="#5E8A3A" strokeWidth={4} />
      <Ketupat x={46} y={50} />
      <Ketupat x={116} y={56} s={0.85} />
      <Crescent x={82} y={22} r={9} />
      <Rect x={50} y={92} width={60} height={18} rx={9} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <SvgText x={80} y={105} fontSize={11} fontWeight="900" fill="#2F7D5B" textAnchor="middle" fontFamily={FONT.ui}>
        Lebaran
      </SvgText>
    </G>
  ),
  微信群: () => (
    <G>
      <Backdrop color="#E8EDF7" />
      <GroupPhone x={52} y={14} />
      <Circle cx={28} cy={44} r={9} fill="#7A5AC8" stroke={INK} strokeWidth={1.6} />
      <Circle cx={22} cy={70} r={9} fill={NAVY} stroke={INK} strokeWidth={1.6} />
      <Circle cx={134} cy={58} r={9} fill="#1E9E5A" stroke={INK} strokeWidth={1.6} />
      <Path d="M37 46 l14 4 M31 68 l20 -2 M125 60 l-16 2" stroke={COLORS.lineEdge} strokeWidth={1.6} strokeDasharray="3 3" />
    </G>
  ),
  敬: () => (
    <G>
      <Backdrop color="#F6EEE4" />
      <G transform="rotate(-12 50 70)">
        <Cup x={28} y={40} drink="tea" scale={1.05} />
      </G>
      <G transform="rotate(10 112 56)">
        <Path d="M96 30 h30 l-4 50 h-22 Z" fill="#FBE7B4" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Path d="M98 42 h26" stroke="#E0B34E" strokeWidth={5} />
      </G>
      <Sparkle x={86} y={32} r={7} />
      <Path d="M30 104 h40 M92 96 h40" stroke={COLORS.muted} strokeWidth={2} strokeLinecap="round" strokeDasharray="2 4" />
    </G>
  ),
  展厅: () => (
    <G>
      <Backdrop color="#ECEFF4" />
      <Path d="M30 0 L52 70 M80 0 L80 70 M130 0 L108 70" stroke="#FFF3B8" strokeWidth={10} opacity={0.8} />
      <Ellipse cx={80} cy={96} rx={62} ry={12} fill="#D3D9E3" stroke={INK} strokeWidth={1.8} />
      <Path d="M34 88 q4 -22 26 -24 h40 q22 2 26 24 Z" fill={NAVY} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M58 66 l8 -12 h28 l8 12 Z" fill="#CFE0F5" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <Circle cx={54} cy={90} r={8} fill="#2B2F3A" stroke={INK} strokeWidth={1.6} />
      <Circle cx={106} cy={90} r={8} fill="#2B2F3A" stroke={INK} strokeWidth={1.6} />
      <Path d="M80 72 l-5 9 h6 l-4 8" stroke="#FFE39A" strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
};
