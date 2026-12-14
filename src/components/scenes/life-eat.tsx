import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { LIFE_EAT_WORDS } from '../../content/vocab/life-eat';
import { COLORS, FONT } from '../../theme';
import { INK } from '../sceneKit';
import { Box } from './tracks';

/** Label writes a short line of hanzi or digits inside a picture. */
function Label(props: { x: number; y: number; text: string; size?: number; fill?: string }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 13}
      fontWeight="900"
      fill={props.fill ?? INK}
      textAnchor="middle"
      fontFamily={FONT.hanzi}
    >
      {props.text}
    </SvgText>
  );
}

/** Cup draws a clear takeaway cup with a straw; fill is the drink colour and level its top edge. */
function Cup(props: { fill: string; level: number; children?: ReactNode }) {
  return (
    <G>
      <Path d={`M54 ${props.level} h52 l-5 ${104 - props.level} h-42 Z`} fill={props.fill} />
      {props.children}
      <Path d="M50 30 h60 l-8 76 h-44 Z" fill="none" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={46} y={22} width={68} height={10} rx={4} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M88 4 l-8 54" stroke={COLORS.red} strokeWidth={6} strokeLinecap="round" />
    </G>
  );
}

/** Phone draws a phone held upright whose screen the caller fills. */
function Phone(props: { children?: ReactNode }) {
  return (
    <G>
      <Rect x={50} y={8} width={60} height={104} rx={10} fill="#1E2430" stroke={INK} strokeWidth={2} />
      <Rect x={55} y={18} width={50} height={84} rx={4} fill="#F4F6F9" />
      {props.children}
    </G>
  );
}

/** LIFE_EAT_SCENES draws the words of the eat district's milk-tea and delivery scenes. */
export const LIFE_EAT_SCENES: Record<keyof typeof LIFE_EAT_WORDS, () => ReactNode> = {
  椰果: () => (
    <G>
      <Box fill="#EEF6EA" />
      <Cup fill="#D9B48F" level={44}>
        {[[62, 94], [76, 98], [90, 94], [68, 82], [84, 84], [96, 80]].map(([x, y]) => (
          <Rect key={`${x}-${y}`} x={x - 5} y={y - 5} width={10} height={10} rx={2} fill="#F7F3E6" stroke={INK} strokeWidth={1.2} />
        ))}
      </Cup>
    </G>
  ),
  布丁: () => (
    <G>
      <Box fill="#FFF4DC" />
      <Path d="M50 92 l10 -52 h40 l10 52 Z" fill="#F6C766" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M60 40 h40 l2 10 q-22 8 -44 0 Z" fill="#9A5B2A" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M36 96 h88" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </G>
  ),
  备注: () => (
    <G>
      <Box fill="#FFF7DA" />
      <Rect x={34} y={20} width={92} height={80} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M44 40 h72 M44 56 h60 M44 72 h66" stroke={COLORS.muted} strokeWidth={3} strokeLinecap="round" />
      <Path d="M112 84 l26 -26 l8 8 l-26 26 l-10 2 Z" fill={COLORS.gold} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    </G>
  ),
  微辣: () => (
    <G>
      <Box fill="#FDECEA" />
      <Path d="M48 70 q24 -40 60 -34 q4 10 -6 16 q-28 6 -44 30 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M108 36 q8 -10 18 -8" stroke="#3C8D3C" strokeWidth={4} strokeLinecap="round" fill="none" />
      <Circle cx={58} cy={96} r={7} fill={COLORS.red} stroke={INK} strokeWidth={2} />
      <Circle cx={80} cy={96} r={7} fill="#fff" stroke={INK} strokeWidth={2} />
      <Circle cx={102} cy={96} r={7} fill="#fff" stroke={INK} strokeWidth={2} />
    </G>
  ),
  餐具: () => (
    <G>
      <Box fill="#EEF2F6" />
      <Rect x={40} y={20} width={80} height={86} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M62 32 l6 66 M74 32 l2 66" stroke="#B07A45" strokeWidth={4} strokeLinecap="round" />
      <Path d="M100 34 q10 0 10 16 q0 12 -10 12 q-10 0 -10 -12 q0 -16 10 -16 Z M100 62 v36" fill="#DDE6EE" stroke={INK} strokeWidth={2} />
    </G>
  ),
  香菜: () => (
    <G>
      <Box fill="#E8F5E4" />
      <Path d="M80 108 v-50 M80 70 l-22 -22 M80 64 l22 -24" stroke="#3C8D3C" strokeWidth={3} strokeLinecap="round" />
      {[[58, 46], [102, 38], [80, 46], [66, 30], [94, 22]].map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={10} fill="#5BB85B" stroke={INK} strokeWidth={1.6} />
      ))}
    </G>
  ),
  骑手: () => (
    <G>
      <Box fill="#E9F0F8" />
      <Circle cx={46} cy={92} r={14} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Circle cx={118} cy={92} r={14} fill="#fff" stroke={INK} strokeWidth={2.4} />
      <Path d="M46 92 h30 l14 -26 h22 l6 26" fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <Rect x={34} y={46} width={36} height={30} rx={4} fill="#F2A33A" stroke={INK} strokeWidth={2} />
      <Circle cx={96} cy={30} r={11} fill="#F4C95D" stroke={INK} strokeWidth={2} />
      <Path d="M96 42 l-6 24" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
};
