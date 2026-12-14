import type { ReactNode } from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import type { LIFE_FRIENDS_WORDS } from '../../content/vocab/life-friends';
import { INK } from '../sceneKit';
import { Box } from './tracks';

const RED = '#B83A2E';
const GOLD = '#D9A441';

/** Burst draws one firework: short rays around a centre. */
function Burst(props: { x: number; y: number; r: number; color: string }) {
  const rays = Array.from({ length: 10 }, (_, i) => (i * Math.PI) / 5);
  return (
    <G>
      {rays.map((a) => (
        <Path
          key={a}
          d={`M${props.x + Math.cos(a) * props.r * 0.35} ${props.y + Math.sin(a) * props.r * 0.35} L${props.x + Math.cos(a) * props.r} ${props.y + Math.sin(a) * props.r}`}
          stroke={props.color}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
      ))}
      <Circle cx={props.x} cy={props.y} r={2.4} fill={props.color} />
    </G>
  );
}

/** Scroll draws a vertical red couplet strip with gold marks standing in for the written lines. */
function Scroll(props: { x: number; y: number; h: number }) {
  const marks = Array.from({ length: Math.floor(props.h / 14) }, (_, i) => props.y + 10 + i * 14);
  return (
    <G>
      <Rect x={props.x} y={props.y} width={14} height={props.h} fill={RED} stroke={INK} strokeWidth={1.6} />
      {marks.map((y) => (
        <Rect key={y} x={props.x + 4} y={y - 3} width={6} height={6} rx={1} fill={GOLD} />
      ))}
    </G>
  );
}

/** LIFE_FRIENDS_SCENES draws the scene words of the life line's Friends district. */
export const LIFE_FRIENDS_SCENES: Record<keyof typeof LIFE_FRIENDS_WORDS, () => ReactNode> = {
  春节: () => (
    <G>
      <Box fill="#1F2A44" />
      <Burst x={46} y={34} r={18} color={GOLD} />
      <Burst x={112} y={26} r={14} color="#E8705F" />
      <Burst x={128} y={56} r={10} color={GOLD} />
      <Path d="M0 106 V86 h18 v-14 h16 v20 h14 v-30 h20 v30 h12 v-18 h22 v24 h14 v-34 h18 v24 h14 v14 h12 V106 q0 14 -14 14 H14 q-14 0 -14 -14 Z" fill="#11182B" />
      {[
        [24, 80],
        [54, 70],
        [60, 82],
        [96, 94],
        [120, 76],
        [124, 90],
        [146, 98],
      ].map(([x, y]) => (
        <Rect key={`${x}-${y}`} x={x} y={y} width={4} height={4} fill={GOLD} opacity={0.8} />
      ))}
    </G>
  ),
  春联: () => (
    <G>
      <Box fill="#F1ECE4" />
      <Rect x={40} y={10} width={80} height={110} fill="#6B4A33" stroke={INK} strokeWidth={2} />
      <Rect x={56} y={30} width={48} height={90} fill="#8A5E3F" stroke={INK} strokeWidth={1.6} />
      <Path d="M80 30 V120" stroke={INK} strokeWidth={1.6} />
      <Circle cx={74} cy={78} r={2.6} fill={GOLD} />
      <Circle cx={86} cy={78} r={2.6} fill={GOLD} />
      <Rect x={52} y={12} width={56} height={14} fill={RED} stroke={INK} strokeWidth={1.6} />
      {[62, 74, 86, 98].map((x) => (
        <Rect key={x} x={x - 3} y={16} width={6} height={6} rx={1} fill={GOLD} />
      ))}
      <Scroll x={24} y={28} h={86} />
      <Scroll x={122} y={28} h={86} />
    </G>
  ),
  万事如意: () => (
    <G>
      <Box fill="#F6EEE6" />
      <Rect x={30} y={18} width={100} height={84} rx={6} fill={RED} stroke={INK} strokeWidth={2} />
      <Rect x={37} y={25} width={86} height={70} rx={3} fill="none" stroke={GOLD} strokeWidth={1.6} />
      <Path d="M48 82 C64 80 70 60 82 58 S102 50 110 34" stroke={GOLD} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M100 34 h10 v10" stroke={GOLD} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={52} cy={44} r={7} fill="none" stroke={GOLD} strokeWidth={2} />
      <Circle cx={52} cy={44} r={2.4} fill={GOLD} />
    </G>
  ),
  失物招领: () => (
    <G>
      <Box fill="#E9EDF2" />
      <Rect x={20} y={20} width={120} height={86} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M20 62 h120" stroke={INK} strokeWidth={2} />
      <Rect x={32} y={30} width={18} height={28} rx={3} fill="#2B2F38" stroke={INK} strokeWidth={1.4} />
      <Path d="M62 46 a16 12 0 0 1 32 0 Z" fill="#4A6FA5" stroke={INK} strokeWidth={1.6} />
      <Path d="M78 46 v10 q0 4 -4 4" stroke={INK} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      <Rect x={104} y={36} width={26} height={22} rx={4} fill="#A86B3C" stroke={INK} strokeWidth={1.6} />
      <Path d="M110 36 v-5 h14 v5" stroke={INK} strokeWidth={1.6} fill="none" />
      <Rect x={34} y={74} width={22} height={16} rx={2} fill="#2E4A7A" stroke={INK} strokeWidth={1.4} />
      <Path d="M66 82 h60" stroke="#9AA4B2" strokeWidth={3} strokeLinecap="round" />
      <Path d="M66 94 h40" stroke="#9AA4B2" strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  手机壳: () => (
    <G>
      <Box fill="#ECEFF3" />
      <Rect x={34} y={16} width={50} height={90} rx={9} fill="#1E2430" stroke={INK} strokeWidth={2} />
      <Rect x={39} y={24} width={40} height={74} rx={3} fill="#DCE3EA" />
      <Rect x={84} y={18} width={52} height={92} rx={11} fill="#3C3F46" stroke={INK} strokeWidth={2} transform="rotate(8 110 64)" />
      <G transform="rotate(8 110 64)">
        <Rect x={92} y={26} width={16} height={16} rx={4} fill="#1E2430" stroke="#6B7280" strokeWidth={1.2} />
        <Path d="M100 86 q0 -16 12 -16 q12 0 12 16 Z" fill="#E8E2D6" />
        <Path d="M103 74 l3 -8 l4 6 M121 74 l-3 -8 l-4 6" fill="#E8E2D6" stroke="#E8E2D6" strokeWidth={2} strokeLinejoin="round" />
        <Circle cx={108} cy={78} r={1.4} fill={INK} />
        <Circle cx={116} cy={78} r={1.4} fill={INK} />
      </G>
    </G>
  ),
};
