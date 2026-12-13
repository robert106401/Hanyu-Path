import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { HSK2_U7_WORDS } from '../../content/vocab/hsk2-u7';
import { COLORS, FONT } from '../../theme';
import { LiArt, RinaArt } from '../characters';
import { Bowl, Bubble, INK, Place, Sparkle } from '../sceneKit';

/** Plate draws an oval dinner plate seen from the side, centred on x. */
function Plate(props: { x: number; y: number; w?: number }) {
  const w = props.w ?? 90;
  return (
    <G>
      <Ellipse cx={props.x} cy={props.y} rx={w / 2} ry={w / 7} fill="#fff" stroke={INK} strokeWidth={2} />
      <Ellipse cx={props.x} cy={props.y - 1} rx={w / 2 - 10} ry={w / 7 - 5} fill="none" stroke={COLORS.line} strokeWidth={2} />
    </G>
  );
}

/** Fish draws a cooked fish lying on its side, facing left. */
function Fish(props: { x: number; y: number; scale?: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M44 0 l18 -12 v24 Z" fill={props.color ?? '#F6A04D'} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Ellipse cx={20} cy={0} rx={28} ry={14} fill={props.color ?? '#F6A04D'} stroke={INK} strokeWidth={2} />
      <Path d="M14 -10 q6 10 0 20 M24 -11 q6 11 0 22" stroke={INK} strokeWidth={1.4} fill="none" opacity={0.5} />
      <Circle cx={2} cy={-3} r={2.6} fill={INK} />
    </G>
  );
}

/** Steak draws a piece of grilled meat with grill marks. */
function Steak(props: { x: number; y: number; scale?: number }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      <Path d="M0 8 q4 -22 30 -18 q30 -2 32 16 q0 14 -30 14 q-34 2 -32 -12 Z" fill="#B5523B" stroke={INK} strokeWidth={2} />
      <Path d="M8 2 q20 -10 46 0" stroke="#F3D3C4" strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M18 -4 l-6 16 M32 -6 l-6 18 M46 -4 l-6 16" stroke="#6E2E20" strokeWidth={2.4} strokeLinecap="round" />
    </G>
  );
}

/** Mug draws a cup with a handle, a drink of the given colour and rising steam. */
function Mug(props: { x: number; y: number; drink: string; scale?: number; steam?: boolean }) {
  return (
    <G transform={`translate(${props.x} ${props.y}) scale(${props.scale ?? 1})`}>
      {props.steam !== false && (
        <Path
          d="M12 -6 q-6 -8 0 -16 M24 -6 q-6 -8 0 -16"
          stroke={COLORS.muted}
          strokeWidth={2.4}
          fill="none"
          strokeLinecap="round"
        />
      )}
      <Path d="M38 10 a10 10 0 0 1 0 22" stroke={INK} strokeWidth={3.4} fill="none" />
      <Path d="M0 2 h42 v28 a12 12 0 0 1 -12 12 h-18 a12 12 0 0 1 -12 -12 Z" fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M3 8 h36" stroke={props.drink} strokeWidth={7} />
    </G>
  );
}

/** TeaLeaf draws a single tea leaf, used to mark tea drinks. */
function TeaLeaf(props: { x: number; y: number; color?: string }) {
  return (
    <G transform={`translate(${props.x} ${props.y})`}>
      <Path d="M0 0 q14 -12 26 0 q-12 12 -26 0 Z" fill={props.color ?? COLORS.jade} stroke={INK} strokeWidth={1.4} />
      <Path d="M2 0 h20" stroke={INK} strokeWidth={1} opacity={0.6} />
    </G>
  );
}

/** HSK2_U7_SCENES draws every word taught in HSK 2 unit 7 (eating out). */
export const HSK2_U7_SCENES: Record<keyof typeof HSK2_U7_WORDS, () => ReactNode> = {
  饭馆: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={26} y={40} width={108} height={70} fill="#FFF8EC" stroke={INK} strokeWidth={2} />
      <Path d="M18 40 h124 l-12 -16 h-100 Z" fill={COLORS.red} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={56} y={8} width={48} height={20} rx={4} fill={COLORS.gold} stroke={INK} strokeWidth={1.8} />
      <SvgText x={80} y={23} fontSize={14} fontWeight="900" fill={INK} textAnchor="middle" fontFamily={FONT.hanzi}>
        饭馆
      </SvgText>
      <Rect x={36} y={56} width={40} height={30} fill={COLORS.skySoft} stroke={INK} strokeWidth={1.6} />
      <G transform="translate(42 70) scale(0.45)">
        <Bowl x={0} y={0} rice chopsticks />
      </G>
      <Rect x={92} y={60} width={28} height={50} fill="#C9884A" stroke={INK} strokeWidth={1.8} />
      <Circle cx={114} cy={86} r={2} fill={INK} />
      <Ellipse cx={22} cy={56} rx={8} ry={10} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
      <Ellipse cx={138} cy={56} rx={8} ry={10} fill={COLORS.red} stroke={INK} strokeWidth={1.6} />
    </G>
  ),
  一起: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Place x={14} y={14} size={72}>
        <RinaArt />
      </Place>
      <Place x={74} y={14} size={72} flip>
        <LiArt />
      </Place>
      <Rect x={14} y={92} width={132} height={12} rx={4} fill="#C9884A" stroke={INK} strokeWidth={1.8} />
      <G transform="translate(36 82) scale(0.5)">
        <Bowl x={0} y={0} rice />
      </G>
      <G transform="translate(92 82) scale(0.5)">
        <Bowl x={0} y={0} rice />
      </G>
      <Path d="M80 14 c-6 -8 -16 -2 -8 6 l8 8 l8 -8 c8 -8 -2 -14 -8 -6 Z" fill={COLORS.red} stroke={INK} strokeWidth={1.4} />
    </G>
  ),
  鱼: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.skySoft} />
      <Plate x={80} y={80} w={120} />
      <Fish x={42} y={70} scale={1.15} />
    </G>
  ),
  肉: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Plate x={80} y={84} w={120} />
      <Steak x={44} y={70} scale={1.15} />
    </G>
  ),
  啊: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Place x={8} y={34} size={86}>
        <RinaArt />
      </Place>
      <Bubble x={76} y={14} w={60} label="啊！" hanzi />
      <Plate x={112} y={98} w={70} />
      <Fish x={92} y={92} scale={0.6} />
      <Sparkle x={146} y={60} r={8} />
      <Sparkle x={86} y={66} r={5} />
    </G>
  ),
  咖啡: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.goldSoft} />
      <Mug x={52} y={44} drink="#6B3E1F" scale={1.3} />
      <Ellipse cx={38} cy={98} rx={7} ry={5} fill="#6B3E1F" stroke={INK} strokeWidth={1.2} />
      <Ellipse cx={124} cy={96} rx={7} ry={5} fill="#6B3E1F" stroke={INK} strokeWidth={1.2} />
      <Path d="M32 98 h12 M118 96 h12" stroke="#E7C9A5" strokeWidth={1.4} />
    </G>
  ),
  奶茶: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Path d="M86 4 l-8 30" stroke={COLORS.red} strokeWidth={6} strokeLinecap="round" />
      <Path d="M56 30 h48 l-6 76 h-36 Z" fill="#E9C9A2" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <Rect x={52} y={24} width={56} height={8} rx={3} fill="#fff" stroke={INK} strokeWidth={1.8} />
      {[66, 78, 90, 72, 84].map((cx, i) => (
        <Circle key={i} cx={cx} cy={i < 3 ? 98 : 90} r={4} fill="#3B2418" />
      ))}
    </G>
  ),
  红茶: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.redSoft} />
      <Mug x={50} y={46} drink="#B0452C" scale={1.3} />
      <TeaLeaf x={110} y={36} color="#8C3A26" />
    </G>
  ),
  绿茶: () => (
    <G>
      <Circle cx={80} cy={60} r={52} fill={COLORS.jadeSoft} />
      <Mug x={50} y={46} drink="#8CC63F" scale={1.3} />
      <TeaLeaf x={110} y={36} />
    </G>
  ),
  完: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.jadeSoft} />
      <Plate x={56} y={84} w={90} />
      <G transform="translate(100 62) scale(0.7)">
        <Bowl x={0} y={0} chopsticks />
      </G>
      <Circle cx={128} cy={30} r={18} fill={COLORS.jade} stroke={INK} strokeWidth={2} />
      <Path d="M119 30 l6 6 l12 -12" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  ),
  每: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      {Array.from({ length: 7 }, (_, i) => (
        <G key={i}>
          <Rect x={12 + i * 20} y={40} width={16} height={44} rx={4} fill="#fff" stroke={INK} strokeWidth={1.6} />
          <Rect x={12 + i * 20} y={40} width={16} height={10} rx={4} fill={COLORS.red} />
          <Path d={`M${15 + i * 20} 66 l4 4 l7 -9`} stroke={COLORS.jade} strokeWidth={3} fill="none" strokeLinecap="round" />
        </G>
      ))}
      <Mug x={64} y={94} drink="#B5832C" scale={0.5} steam={false} />
    </G>
  ),
  洗: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.skySoft} />
      <Path d="M70 8 h30 v12 h-10 v10 h-10 v-10 h-10 Z" fill="#B8C2CC" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M85 32 v26" stroke={COLORS.sky} strokeWidth={6} strokeLinecap="round" />
      <Mug x={62} y={60} drink={COLORS.sky} steam={false} />
      <Rect x={24} y={100} width={112} height={10} rx={4} fill="#fff" stroke={INK} strokeWidth={1.8} />
      {[
        [40, 70, 7],
        [128, 64, 9],
        [120, 90, 5],
        [34, 92, 5],
      ].map(([cx, cy, r], i) => (
        <Circle key={i} cx={cx} cy={cy} r={r} fill="#fff" stroke={COLORS.sky} strokeWidth={2} />
      ))}
    </G>
  ),
  洗手间: () => (
    <G>
      <Rect x={0} y={0} width={160} height={120} rx={14} fill={COLORS.goldSoft} />
      <Rect x={30} y={18} width={100} height={84} rx={10} fill="#fff" stroke={INK} strokeWidth={2} />
      <Path d="M80 26 v68" stroke={COLORS.line} strokeWidth={3} />
      <Circle cx={55} cy={40} r={8} fill={COLORS.sky} />
      <Rect x={46} y={52} width={18} height={24} rx={5} fill={COLORS.sky} />
      <Path d="M50 76 v14 M60 76 v14" stroke={COLORS.sky} strokeWidth={5} strokeLinecap="round" />
      <Circle cx={105} cy={40} r={8} fill={COLORS.red} />
      <Path d="M105 50 l-14 30 h28 Z" fill={COLORS.red} />
      <Path d="M100 80 v10 M110 80 v10" stroke={COLORS.red} strokeWidth={5} strokeLinecap="round" />
    </G>
  ),
};
