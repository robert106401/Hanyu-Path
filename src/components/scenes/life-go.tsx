import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { LIFE_GO_WORDS } from '../../content/vocab/life-go';
import { COLORS, FONT } from '../../theme';
import { INK } from '../sceneKit';
import { Box } from './tracks';

/** Label writes a short line of hanzi, letters or digits inside a picture. */
function Label(props: { x: number; y: number; text: string; size?: number; fill?: string }) {
  return (
    <SvgText
      x={props.x}
      y={props.y}
      fontSize={props.size ?? 14}
      fontWeight="900"
      fill={props.fill ?? INK}
      textAnchor="middle"
      fontFamily={FONT.hanzi}
    >
      {props.text}
    </SvgText>
  );
}

type Words = typeof LIFE_GO_WORDS;
/** SceneWord keeps only the scene words; the plain compounds in the same file are never taught, so need no picture. */
type SceneWord = { [W in keyof Words]: Words[W] extends { scene: true } ? W : never }[keyof Words];

/** LIFE_GO_SCENES draws the scene words of the life line's "Go" district (taxi, train, airport). */
export const LIFE_GO_SCENES: Record<SceneWord, () => ReactNode> = {
  尾号: () => (
    <G>
      <Box fill="#EEF1F5" />
      <Rect x={18} y={34} width={124} height={52} rx={8} fill="#2E5FA8" stroke={INK} strokeWidth={2.4} />
      <Rect x={24} y={40} width={112} height={40} rx={5} fill="none" stroke="#fff" strokeWidth={1.6} />
      <Label x={52} y={68} text="A·3K" size={18} fill="#fff" />
      <Rect x={84} y={44} width={48} height={32} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={2} />
      <Label x={108} y={68} text="586" size={18} />
      <Path d="M108 98 v-14 M102 90 l6 -6 l6 6" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </G>
  ),
  导航: () => (
    <G>
      <Box fill="#E6F0EC" />
      <Rect x={46} y={10} width={68} height={100} rx={10} fill="#1E2430" stroke={INK} strokeWidth={2} />
      <Rect x={51} y={20} width={58} height={80} rx={4} fill="#F4F6F9" />
      <Path d="M51 50 h58 M70 20 v80 M51 80 h58" stroke="#D5DBE3" strokeWidth={5} />
      <Path d="M70 96 v-46 h28 v-22" stroke="#2E6DB4" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M64 92 l6 -12 l6 12 l-6 -4 Z" fill={INK} />
      <Circle cx={98} cy={28} r={6} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  候车室: () => (
    <G>
      <Box fill="#EEF0F4" />
      <Rect x={14} y={14} width={132} height={26} rx={4} fill="#1E2430" stroke={INK} strokeWidth={2} />
      <Label x={46} y={32} text="G102" size={12} fill={COLORS.gold} />
      <Label x={86} y={32} text="08:30" size={12} fill="#fff" />
      <Label x={124} y={32} text="A6" size={12} fill="#6FD08C" />
      {[24, 62, 100].map((x) => (
        <G key={x}>
          <Rect x={x} y={70} width={34} height={14} rx={3} fill="#5C7FA8" stroke={INK} strokeWidth={1.8} />
          <Rect x={x} y={56} width={34} height={14} rx={3} fill="#6E91BA" stroke={INK} strokeWidth={1.8} />
          <Path d={`M${x + 4} 84 v14 M${x + 30} 84 v14`} stroke={INK} strokeWidth={2.4} />
        </G>
      ))}
      <Path d="M8 104 h144" stroke={INK} strokeWidth={2} />
    </G>
  ),
  边检: () => (
    <G>
      <Box fill="#EAEFF5" />
      <Rect x={20} y={56} width={64} height={48} rx={3} fill="#C9D3DF" stroke={INK} strokeWidth={2} />
      <Rect x={20} y={48} width={64} height={10} rx={2} fill="#8796A8" stroke={INK} strokeWidth={2} />
      <Circle cx={52} cy={34} r={11} fill="#E2A97E" stroke={INK} strokeWidth={2} />
      <Path d="M40 30 q12 -16 24 0 Z" fill="#23324A" stroke={INK} strokeWidth={1.6} />
      <Rect x={98} y={36} width={40} height={54} rx={4} fill="#7A1F2B" stroke={INK} strokeWidth={2} transform="rotate(10 118 63)" />
      <Circle cx={118} cy={58} r={9} fill="none" stroke={COLORS.gold} strokeWidth={2} transform="rotate(10 118 63)" />
      <Path d="M108 78 h20" stroke={COLORS.gold} strokeWidth={2} transform="rotate(10 118 63)" />
    </G>
  ),
  指纹: () => (
    <G>
      <Box fill="#EEF2F6" />
      <Rect x={38} y={74} width={84} height={30} rx={6} fill="#2B3240" stroke={INK} strokeWidth={2} />
      <Rect x={56} y={80} width={48} height={18} rx={3} fill="#6FD08C" opacity={0.85} />
      <G stroke="#4A5366" strokeWidth={2.2} fill="none" strokeLinecap="round">
        <Path d="M66 54 a14 16 0 0 1 28 0" />
        <Path d="M70 58 a10 12 0 0 1 20 0 v6" />
        <Path d="M74 62 a6 8 0 0 1 12 0 v4" />
        <Path d="M62 62 a18 20 0 0 1 36 -8" />
        <Path d="M80 62 v6" />
      </G>
      <Path d="M64 70 q-2 -40 16 -46 q18 6 16 46" fill="none" stroke={INK} strokeWidth={2.4} />
    </G>
  ),
};
