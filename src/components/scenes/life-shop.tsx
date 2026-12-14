import type { ReactNode } from 'react';
import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { LIFE_SHOP_WORDS } from '../../content/vocab/life-shop';
import { COLORS, FONT } from '../../theme';
import { INK } from '../sceneKit';
import { Box } from './tracks';

/** Label writes a short line of hanzi or digits inside a picture. */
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

/** Carton draws a closed brown shipping box with taped flaps. */
function Carton(props: { x: number; y: number; w: number; h: number }) {
  const { x, y, w, h } = props;
  return (
    <G>
      <Rect x={x} y={y} width={w} height={h} rx={3} fill="#C9935A" stroke={INK} strokeWidth={2} />
      <Path d={`M${x} ${y + h * 0.28} h${w}`} stroke={INK} strokeWidth={1.4} opacity={0.5} />
      <Rect x={x + w / 2 - 7} y={y} width={14} height={h} fill="#E9D3A8" opacity={0.85} />
    </G>
  );
}

/** LIFE_SHOP_SCENES draws every scene word of the life line's shopping district. */
export const LIFE_SHOP_SCENES: Record<keyof typeof LIFE_SHOP_WORDS, () => ReactNode> = {
  瓶: () => (
    <G>
      <Box fill="#E6F0FA" />
      {[42, 80, 118].map((x, i) => (
        <G key={x}>
          <Rect x={x - 6} y={18} width={12} height={10} rx={2} fill={i === 1 ? COLORS.red : '#2E6DB4'} stroke={INK} strokeWidth={1.6} />
          <Path
            d={`M${x - 6} 28 q-12 8 -12 20 v52 q0 6 6 6 h24 q6 0 6 -6 v-52 q0 -12 -12 -20 Z`}
            fill="#DCEFFB"
            stroke={INK}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <Rect x={x - 18} y={58} width={36} height={18} fill={i === 1 ? '#F3D9D6' : '#BFD9F2'} />
          <Path d={`M${x - 10} 40 v14`} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
        </G>
      ))}
    </G>
  ),
  尺码: () => (
    <G>
      <Box fill="#EEF1F6" />
      <Path d="M18 88 q0 -22 18 -26 l26 -6 q10 -14 26 -14 h10 v34 q30 4 34 18 v6 h-114 Z" fill="#3E4A5E" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M18 94 h114" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <Rect x={104} y={14} width={42} height={30} rx={6} fill="#fff" stroke={INK} strokeWidth={2} />
      <Label x={125} y={36} text="42" size={18} />
      <Path d="M58 40 l-4 18 M70 36 l-2 18" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.6} />
    </G>
  ),
  标签: () => (
    <G>
      <Box fill="#F3EEE6" />
      <Path d="M20 30 h60 l20 30 v48 h-80 Z" fill="#7A8FA6" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Path d="M40 30 q10 12 20 0" stroke={INK} strokeWidth={2} fill="none" />
      <Path d="M86 48 q14 -2 26 8" stroke={INK} strokeWidth={1.6} fill="none" strokeDasharray="3 3" />
      <G transform="rotate(14 128 72)">
        <Path d="M112 52 h28 v44 h-28 Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
        <Circle cx={126} cy={60} r={3} fill="none" stroke={INK} strokeWidth={1.6} />
        <Path d="M118 72 h16 M118 80 h10" stroke={COLORS.muted} strokeWidth={2.4} strokeLinecap="round" />
        <Label x={126} y={92} text="¥" size={10} fill={COLORS.red} />
      </G>
    </G>
  ),
  易碎: () => (
    <G>
      <Box fill="#FFF4E0" />
      <Carton x={22} y={30} w={116} h={76} />
      <Rect x={44} y={42} width={44} height={52} rx={3} fill="#fff" stroke={COLORS.red} strokeWidth={2.4} />
      <Path d="M56 50 h20 l-3 16 q-7 6 -14 0 Z" fill="none" stroke={COLORS.red} strokeWidth={2.4} strokeLinejoin="round" />
      <Path d="M66 70 v14 M58 86 h16" stroke={COLORS.red} strokeWidth={2.4} strokeLinecap="round" />
      <Path d="M64 52 l4 6 l-3 4" stroke={COLORS.red} strokeWidth={1.6} fill="none" />
      <Path d="M108 84 v-28 M100 64 l8 -8 l8 8" stroke={INK} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  物流: () => (
    <G>
      <Box fill="#E6F0FA" />
      <Path d="M30 30 v64" stroke="#BCC6D2" strokeWidth={3} />
      {[30, 52, 74].map((y) => (
        <G key={y}>
          <Circle cx={30} cy={y} r={6} fill="#1E9E5A" stroke={INK} strokeWidth={1.6} />
          <Rect x={46} y={y - 5} width={y === 30 ? 64 : 48} height={10} rx={5} fill={y === 30 ? '#1E9E5A' : '#C7D3E0'} />
        </G>
      ))}
      <Circle cx={30} cy={94} r={6} fill="#fff" stroke={INK} strokeWidth={1.6} />
      <Rect x={46} y={89} width={40} height={10} rx={5} fill="#E1E7EE" />
      <G transform="translate(112 78)">
        <Rect x={0} y={0} width={26} height={18} rx={2} fill={COLORS.gold} stroke={INK} strokeWidth={1.6} />
        <Path d="M26 6 h8 l4 6 v6 h-12 Z" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
        <Circle cx={7} cy={20} r={4} fill={INK} />
        <Circle cx={31} cy={20} r={4} fill={INK} />
      </G>
    </G>
  ),
};
